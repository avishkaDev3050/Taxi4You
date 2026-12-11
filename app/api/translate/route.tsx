import { NextRequest, NextResponse } from "next/server";

const memoryCache = new Map<string, string>();

async function translateSingle(
  text: string,
  targetLang: string
): Promise<string> {
  const clean = text.trim();
  if (!clean || targetLang === "en") return text;

  const cacheKey = `${targetLang}::${clean}`;
  const cached = memoryCache.get(cacheKey);
  if (cached) return cached;

  try {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
      clean
    )}&langpair=en|${encodeURIComponent(targetLang)}`;
    const res = await fetch(url, { next: { revalidate: 86400 } });
    if (!res.ok) return text;

    const data = await res.json();
    const translated = data?.responseData?.translatedText;
    if (
      typeof translated === "string" &&
      translated.trim().length > 0 &&
      !translated.toUpperCase().includes("MYMEMORY WARNING")
    ) {
      memoryCache.set(cacheKey, translated);
      return translated;
    }
    return text;
  } catch {
    return text;
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const texts: unknown = body?.texts;
    const targetLang: unknown = body?.targetLang;

    if (
      !Array.isArray(texts) ||
      typeof targetLang !== "string" ||
      texts.length === 0
    ) {
      return NextResponse.json(
        { error: "Invalid translation payload" },
        { status: 400 }
      );
    }

    const limitedTexts = texts
      .slice(0, 60)
      .map((item) => (typeof item === "string" ? item : ""));

    const translations = await Promise.all(
      limitedTexts.map((item) => translateSingle(item, targetLang))
    );

    return NextResponse.json({ translations });
  } catch {
    return NextResponse.json(
      { error: "Failed to translate texts" },
      { status: 500 }
    );
  }
}