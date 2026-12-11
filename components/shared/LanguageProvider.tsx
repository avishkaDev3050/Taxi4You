"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
} from "react";

export type SupportedLang = "en" | "si" | "de" | "es" | "fr" | "ko" | "ja";

export interface LanguageItem {
  code: SupportedLang;
  shortLabel: string;
  nativeLabel: string;
  htmlLang: string;
}

export const LANGUAGES: LanguageItem[] = [
  { code: "en", shortLabel: "EN", nativeLabel: "English", htmlLang: "en" },
  { code: "si", shortLabel: "SI", nativeLabel: "සිංහල", htmlLang: "si" },
  { code: "de", shortLabel: "DE", nativeLabel: "Deutsch", htmlLang: "de" },
  { code: "es", shortLabel: "ES", nativeLabel: "Español", htmlLang: "es" },
  { code: "fr", shortLabel: "FR", nativeLabel: "Français", htmlLang: "fr" },
  { code: "ko", shortLabel: "KO", nativeLabel: "한국어", htmlLang: "ko" },
  { code: "ja", shortLabel: "JA", nativeLabel: "日本語", htmlLang: "ja" },
];

const IGNORED_TAGS = new Set([
  "SCRIPT",
  "STYLE",
  "NOSCRIPT",
  "CODE",
  "PRE",
  "TEXTAREA",
  "INPUT",
  "OPTION",
  "SELECT",
]);

const originalTextStore = new WeakMap<Node, string>();
const originalPlaceholderStore = new WeakMap<Element, string>();
const translationCacheStore = new Map<string, string>();

function isTranslatableString(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed || trimmed.length < 2) return false;
  if (/^[\d\s.,$/+=:•|–—()-]+$/.test(trimmed)) return false;
  if (/^\+?\d[\d\s-]{6,}$/.test(trimmed)) return false;
  if (trimmed.includes("@") && trimmed.includes(".")) return false;
  return /[a-zA-Z]/.test(trimmed);
}

interface LanguageContextValue {
  lang: SupportedLang;
  setLang: (next: SupportedLang) => void;
  isTranslatingSite: boolean;
  languages: LanguageItem[];
}

const FALLBACK_LANGUAGE_CONTEXT: LanguageContextValue = {
  lang: "en",
  setLang: () => {},
  isTranslatingSite: false,
  languages: LANGUAGES,
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<SupportedLang>("en");
  const [isTranslatingSite, setIsTranslatingSite] = useState(false);

  const debounceTimerRef = useRef<number | null>(null);
  const isApplyingRef = useRef<boolean>(false);

  const runDomTranslation = useCallback(async (targetLang: SupportedLang) => {
    if (typeof document === "undefined") return;
    const root = document.body;
    if (!root || isApplyingRef.current) return;

    isApplyingRef.current = true;

    try {
      const textNodes: Text[] = [];
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
          const parent = node.parentElement;
          if (!parent) return NodeFilter.FILTER_REJECT;
          if (IGNORED_TAGS.has(parent.tagName)) return NodeFilter.FILTER_REJECT;
          if (parent.closest("[data-no-translate='true']")) {
            return NodeFilter.FILTER_REJECT;
          }
          if (!originalTextStore.has(node)) {
            const currentVal = node.nodeValue ?? "";
            if (!isTranslatableString(currentVal)) {
              return NodeFilter.FILTER_REJECT;
            }
            originalTextStore.set(node, currentVal);
          }
          return NodeFilter.FILTER_ACCEPT;
        },
      });

      let currentNode = walker.nextNode();
      while (currentNode) {
        textNodes.push(currentNode as Text);
        currentNode = walker.nextNode();
      }

      const inputElements = Array.from(
        root.querySelectorAll("input[placeholder], textarea[placeholder]")
      );
      for (const el of inputElements) {
        if (!originalPlaceholderStore.has(el)) {
          const ph = el.getAttribute("placeholder") ?? "";
          if (isTranslatableString(ph)) {
            originalPlaceholderStore.set(el, ph);
          }
        }
      }

      if (targetLang === "en") {
        for (const node of textNodes) {
          const orig = originalTextStore.get(node);
          if (orig !== undefined && node.nodeValue !== orig) {
            node.nodeValue = orig;
          }
        }
        for (const el of inputElements) {
          const origPh = originalPlaceholderStore.get(el);
          if (origPh !== undefined && el.getAttribute("placeholder") !== origPh) {
            el.setAttribute("placeholder", origPh);
          }
        }
        setIsTranslatingSite(false);
        return;
      }

      const uniqueToFetch: string[] = [];
      const seenBatch = new Set<string>();

      for (const node of textNodes) {
        const orig = originalTextStore.get(node) ?? "";
        const key = `${targetLang}::${orig.trim()}`;
        if (translationCacheStore.has(key)) {
          const cached = translationCacheStore.get(key)!;
          const leading = orig.match(/^\s*/)?.[0] ?? "";
          const trailing = orig.match(/\s*$/)?.[0] ?? "";
          const nextVal = `${leading}${cached}${trailing}`;
          if (node.nodeValue !== nextVal) {
            node.nodeValue = nextVal;
          }
        } else if (!seenBatch.has(orig.trim())) {
          seenBatch.add(orig.trim());
          uniqueToFetch.push(orig.trim());
        }
      }

      for (const el of inputElements) {
        const origPh = originalPlaceholderStore.get(el) ?? "";
        const key = `${targetLang}::${origPh.trim()}`;
        if (translationCacheStore.has(key)) {
          const cached = translationCacheStore.get(key)!;
          if (el.getAttribute("placeholder") !== cached) {
            el.setAttribute("placeholder", cached);
          }
        } else if (!seenBatch.has(origPh.trim())) {
          seenBatch.add(origPh.trim());
          uniqueToFetch.push(origPh.trim());
        }
      }

      if (uniqueToFetch.length === 0) {
        setIsTranslatingSite(false);
        return;
      }

      setIsTranslatingSite(true);

      for (let i = 0; i < uniqueToFetch.length; i += 25) {
        const chunk = uniqueToFetch.slice(i, i + 25);
        try {
          const res = await fetch("/api/translate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ texts: chunk, targetLang }),
          });
          if (!res.ok) continue;
          const data = await res.json();
          const translatedList: string[] = Array.isArray(data?.translations)
            ? data.translations
            : [];

          chunk.forEach((sourceStr, idx) => {
            const out = translatedList[idx];
            if (typeof out === "string" && out.trim()) {
              translationCacheStore.set(`${targetLang}::${sourceStr}`, out);
            }
          });
        } catch {
          // ignore single chunk error
        }
      }

      for (const node of textNodes) {
        const orig = originalTextStore.get(node) ?? "";
        const cached = translationCacheStore.get(`${targetLang}::${orig.trim()}`);
        if (cached) {
          const leading = orig.match(/^\s*/)?.[0] ?? "";
          const trailing = orig.match(/\s*$/)?.[0] ?? "";
          const nextVal = `${leading}${cached}${trailing}`;
          if (node.nodeValue !== nextVal) {
            node.nodeValue = nextVal;
          }
        }
      }

      for (const el of inputElements) {
        const origPh = originalPlaceholderStore.get(el) ?? "";
        const cached = translationCacheStore.get(
          `${targetLang}::${origPh.trim()}`
        );
        if (cached && el.getAttribute("placeholder") !== cached) {
          el.setAttribute("placeholder", cached);
        }
      }
    } finally {
      setIsTranslatingSite(false);
      window.setTimeout(() => {
        isApplyingRef.current = false;
      }, 60);
    }
  }, []);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(
        "taxi4you_lang"
      ) as SupportedLang | null;
      if (saved && LANGUAGES.some((item) => item.code === saved)) {
        setLangState(saved);
      }
    } catch {
      // ignore storage issues
    }
  }, []);

  useEffect(() => {
    const matched = LANGUAGES.find((item) => item.code === lang) ?? LANGUAGES[0];
    document.documentElement.lang = matched.htmlLang;
    document.documentElement.dir = "ltr";
    try {
      window.localStorage.setItem("taxi4you_lang", lang);
    } catch {
      // ignore storage issues
    }

    const initialTimer = window.setTimeout(() => {
      void runDomTranslation(lang);
    }, 80);

    const observer = new MutationObserver(() => {
      if (isApplyingRef.current || lang === "en") return;
      if (debounceTimerRef.current) {
        window.clearTimeout(debounceTimerRef.current);
      }
      debounceTimerRef.current = window.setTimeout(() => {
        void runDomTranslation(lang);
      }, 300);
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      window.clearTimeout(initialTimer);
      if (debounceTimerRef.current) {
        window.clearTimeout(debounceTimerRef.current);
      }
      observer.disconnect();
    };
  }, [lang, runDomTranslation]);

  const setLang = useCallback((next: SupportedLang) => {
    setLangState(next);
  }, []);

  return (
    <LanguageContext.Provider
      value={{ lang, setLang, isTranslatingSite, languages: LANGUAGES }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  return ctx ?? FALLBACK_LANGUAGE_CONTEXT;
}