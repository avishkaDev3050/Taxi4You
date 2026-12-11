"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import { Menu, X, Car, Phone, MessageCircle, Languages } from "lucide-react";
import { useLanguage, SupportedLang } from "@/components/shared/LanguageProvider";

const WHATSAPP_PRIMARY = "94717156616";
const WHATSAPP_SECONDARY = "94761122133";
const EASE_PREMIUM = [0.22, 1, 0.36, 1] as const;

export default function Navbar() {
  const { lang, setLang, isTranslatingSite, languages } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [waLine, setWaLine] = useState<string>(WHATSAPP_PRIMARY);
  const [logoOffset, setLogoOffset] = useState({ x: 0, y: 0 });
  const [readyToGlide, setReadyToGlide] = useState(false);

  const navRef = useRef<HTMLElement | null>(null);
  const logoSlotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const calculateCenterOffset = () => {
      const slotEl = logoSlotRef.current;
      if (!slotEl) return;

      const rect = slotEl.getBoundingClientRect();
      const slotCenterX = rect.left + rect.width / 2;
      const slotCenterY = rect.top + rect.height / 2;

      const viewportCenterX = window.innerWidth / 2;
      const viewportCenterY = Math.min(window.innerHeight * 0.44, 340);

      setLogoOffset({
        x: viewportCenterX - slotCenterX,
        y: viewportCenterY - slotCenterY,
      });
    };

    calculateCenterOffset();

    const glideTimer = window.setTimeout(() => {
      calculateCenterOffset();
      setReadyToGlide(true);
    }, 120);

    window.addEventListener("resize", calculateCenterOffset);
    return () => {
      window.clearTimeout(glideTimer);
      window.removeEventListener("resize", calculateCenterOffset);
    };
  }, []);

  const navLinks = [
    { name: "Home", href: "/#hero" },
    { name: "Day Trips", href: "/#routes" },
    { name: "Transfers", href: "/#transfers" },
    { name: "Car + Driver", href: "/#fleet" },
    { name: "Reviews", href: "/#reviews" },
  ];

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setIsOpen(false);
    const hashIndex = href.indexOf("#");
    if (hashIndex === -1) return;
    const id = href.slice(hashIndex + 1);
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const whatsappUrl = `https://wa.me/${waLine}?text=${encodeURIComponent(
    "Hello TAXI 4 YOU! I'd like to get a fixed quote for my trip in Sri Lanka."
  )}`;

  const activePhoneDisplay =
    waLine === WHATSAPP_PRIMARY ? "+94717156616" : "+94761122133";

  return (
    <MotionConfig reducedMotion="user">
      <header
        className={`fixed w-full z-50 transition-all duration-500 px-4 sm:px-6 ${
          scrolled ? "top-3" : "top-0 pt-3"
        }`}
      >
        <motion.nav
          ref={navRef}
          aria-label="Primary Navigation"
          initial={{
            opacity: 0.35,
            scale: 0.34,
            borderRadius: "9999px",
          }}
          animate={{
            opacity: 1,
            scale: 1,
            borderRadius: "9999px",
          }}
          transition={{
            duration: 3.0,
            ease: EASE_PREMIUM,
          }}
          className={`max-w-7xl mx-auto rounded-full transition-colors duration-500 border ${
            scrolled
              ? "bg-slate-950/85 backdrop-blur-2xl border-amber-400/25 shadow-[0_14px_45px_rgba(0,0,0,0.72)] px-4 sm:px-6 py-2.5"
              : "bg-slate-950/55 backdrop-blur-xl border-white/15 shadow-[0_10px_35px_rgba(0,0,0,0.45)] px-4 sm:px-6 py-3"
          }`}
        >
          <div className="flex justify-between items-center gap-3">
            <div ref={logoSlotRef} className="relative shrink-0">
              <motion.div
                initial={{
                  x: logoOffset.x,
                  y: logoOffset.y,
                  scale: 1.45,
                }}
                animate={
                  readyToGlide
                    ? {
                        x: 0,
                        y: 0,
                        scale: 1,
                      }
                    : {
                        x: logoOffset.x,
                        y: logoOffset.y,
                        scale: 1.45,
                      }
                }
                transition={{
                  duration: 2.88,
                  ease: EASE_PREMIUM,
                }}
                className="relative z-20 will-change-transform"
              >
                <Link
                  href="/#hero"
                  onClick={(e) => handleNavClick(e, "/#hero")}
                  className="flex items-center gap-3 group"
                >
                  <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 via-amber-500 to-orange-500 flex items-center justify-center shadow-[0_0_28px_rgba(245,158,11,0.5)] group-hover:scale-105 group-hover:rotate-3 transition-all duration-300">
                    <Car
                      className="text-slate-950"
                      size={21}
                      strokeWidth={2.4}
                    />
                    <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-cyan-300 ring-2 ring-slate-950" />
                  </div>
                  <div className="flex flex-col leading-none">
                    <span
                      data-no-translate="true"
                      className="text-lg sm:text-xl font-extrabold tracking-tight text-white"
                    >
                      TAXI<span className="text-amber-400">4</span>YOU
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400 group-hover:text-amber-300/90 transition-colors">
                      Private Fleet
                    </span>
                  </div>
                </Link>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 1.1,
                delay: 1.35,
                ease: EASE_PREMIUM,
              }}
              className="hidden lg:flex items-center gap-6"
            >
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.75,
                    delay: 1.4 + idx * 0.12,
                    ease: EASE_PREMIUM,
                  }}
                >
                  <Link
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-sm font-medium text-slate-300 hover:text-white transition-colors relative py-1 group block whitespace-nowrap"
                  >
                    {link.name}
                    <span className="absolute bottom-0 left-0 w-0 h-[2px] rounded-full bg-gradient-to-r from-amber-400 to-cyan-300 transition-all duration-300 group-hover:w-full" />
                  </Link>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 1.0,
                delay: 2.0,
                ease: EASE_PREMIUM,
              }}
              className="hidden md:flex items-center gap-2 shrink-0"
            >
              <div
                data-no-translate="true"
                className="inline-flex items-center gap-1 rounded-full bg-white/[0.05] border border-cyan-400/25 px-2.5 py-1.5 text-xs font-bold text-cyan-200"
              >
                <Languages
                  size={13}
                  className={`text-cyan-300 shrink-0 ${
                    isTranslatingSite ? "animate-spin" : ""
                  }`}
                />
                <select
                  aria-label="Select website language"
                  value={lang}
                  onChange={(e) => setLang(e.target.value as SupportedLang)}
                  className="bg-transparent text-xs font-bold text-white focus:outline-none cursor-pointer"
                >
                  {languages.map((item) => (
                    <option
                      key={item.code}
                      value={item.code}
                      className="bg-slate-950 text-white"
                    >
                      {item.shortLabel} • {item.nativeLabel}
                    </option>
                  ))}
                </select>
              </div>

              <div className="inline-flex items-center rounded-full bg-white/[0.04] border border-white/10 p-0.5 text-[11px] font-bold">
                <button
                  type="button"
                  onClick={() => setWaLine(WHATSAPP_PRIMARY)}
                  className={`px-2 py-1 rounded-full transition-all cursor-pointer ${
                    waLine === WHATSAPP_PRIMARY
                      ? "bg-amber-400/20 text-amber-300"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  071
                </button>
                <button
                  type="button"
                  onClick={() => setWaLine(WHATSAPP_SECONDARY)}
                  className={`px-2 py-1 rounded-full transition-all cursor-pointer ${
                    waLine === WHATSAPP_SECONDARY
                      ? "bg-cyan-400/20 text-cyan-300"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  076
                </button>
              </div>

              <a
                href={`tel:${activePhoneDisplay}`}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold text-slate-200 bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 transition-all"
              >
                <Phone size={14} className="text-amber-400" />
                <span>Call</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold text-slate-950 bg-gradient-to-r from-emerald-300 via-cyan-300 to-amber-300 hover:brightness-105 shadow-[0_0_20px_rgba(52,211,153,0.3)] transition-all"
              >
                <MessageCircle size={14} strokeWidth={2.4} />
                <span>WhatsApp</span>
              </a>
            </motion.div>

            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.9,
                delay: 1.9,
                ease: EASE_PREMIUM,
              }}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              className="md:hidden w-10 h-10 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center text-white hover:border-amber-400/40 transition-colors"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </motion.button>
          </div>

          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, y: -14, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.98 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="md:hidden mt-3 bg-slate-950/95 backdrop-blur-2xl border border-white/10 p-5 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
              >
                <div data-no-translate="true" className="flex flex-wrap gap-1.5 mb-4">
                  {languages.map((item) => (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => setLang(item.code)}
                      className={`px-2.5 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                        lang === item.code
                          ? "bg-gradient-to-r from-amber-300 to-cyan-300 text-slate-950"
                          : "bg-white/[0.05] text-slate-300 border border-white/10"
                      }`}
                    >
                      {item.shortLabel}
                    </button>
                  ))}
                </div>

                <div className="flex flex-col gap-2">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="px-4 py-2.5 rounded-2xl text-base font-medium text-slate-200 hover:text-amber-400 hover:bg-white/[0.05] transition-colors"
                      onClick={(e) => handleNavClick(e, link.href)}
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>

                <div className="my-4 border-t border-white/10" />

                <div className="flex items-center justify-between gap-2 mb-3 px-2 text-xs">
                  <span className="text-slate-400 font-medium">
                    WhatsApp Line:
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setWaLine(WHATSAPP_PRIMARY)}
                      className={`px-3 py-1 rounded-full font-bold transition-all cursor-pointer ${
                        waLine === WHATSAPP_PRIMARY
                          ? "bg-emerald-400/20 text-emerald-300 border border-emerald-400/45"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      071 715 6616
                    </button>
                    <button
                      type="button"
                      onClick={() => setWaLine(WHATSAPP_SECONDARY)}
                      className={`px-3 py-1 rounded-full font-bold transition-all cursor-pointer ${
                        waLine === WHATSAPP_SECONDARY
                          ? "bg-cyan-400/20 text-cyan-300 border border-cyan-400/45"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      076 112 2133
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={`tel:${activePhoneDisplay}`}
                    className="flex items-center justify-center gap-2 py-2.5 rounded-2xl text-sm font-semibold text-white bg-white/[0.06] border border-white/10"
                  >
                    <Phone size={15} className="text-amber-400" />
                    <span>Call</span>
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 py-2.5 rounded-2xl text-sm font-bold text-slate-950 bg-gradient-to-r from-emerald-300 via-cyan-300 to-amber-300"
                  >
                    <MessageCircle size={15} strokeWidth={2.4} />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.nav>
      </header>
    </MotionConfig>
  );
}