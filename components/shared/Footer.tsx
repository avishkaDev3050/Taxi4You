"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useSpring,
  useMotionTemplate,
  MotionConfig,
} from "framer-motion";
import {
  CarFront,
  Mail,
  Phone,
  MapPin,
  Share2,
  MessageCircle,
  Globe,
  ArrowUpRight,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";

const WHATSAPP_PRIMARY = "94717156616";
const WHATSAPP_SECONDARY = "94761122133";
const EASE_PREMIUM = [0.22, 1, 0.36, 1] as const;
const ADDRESS = "14/B/29/1 Upper Tank Road, Hanthana Housing Scheme, Kandy";
const EMAIL = "bookings@taxi4you.lk";

export default function Footer() {
  const [currentYear, setCurrentYear] = useState<number>(2026);
  const [waLine, setWaLine] = useState<string>(WHATSAPP_PRIMARY);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  const deckRef = useRef<HTMLDivElement | null>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 250, damping: 28 });
  const smoothY = useSpring(mouseY, { stiffness: 250, damping: 28 });

  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${smoothX}px ${smoothY}px, rgba(34, 211, 238, 0.14), rgba(251, 191, 36, 0.08) 45%, transparent 75%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = deckRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const activeWaUrl = `https://wa.me/${waLine}?text=${encodeURIComponent(
    "Hello TAXI 4 YOU! I'd like to lock in a fixed quote for my trip in Sri Lanka."
  )}`;
  const primaryWaUrl = `https://wa.me/${WHATSAPP_PRIMARY}?text=${encodeURIComponent(
    "Hello TAXI 4 YOU! I'd like to book a ride from Kandy."
  )}`;
  const secondaryWaUrl = `https://wa.me/${WHATSAPP_SECONDARY}?text=${encodeURIComponent(
    "Hello TAXI 4 YOU! I'd like to book a ride from Kandy."
  )}`;

  return (
    <MotionConfig reducedMotion="user">
      <footer className="relative bg-[#050811] border-t border-white/10 pt-20 pb-10 px-4 sm:px-6 text-white overflow-hidden z-10">
        <div className="pointer-events-none absolute inset-0 z-0">
          <motion.div
            animate={{ opacity: [0.12, 0.22, 0.12], scale: [1, 1.07, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-20 left-1/5 w-[28rem] h-[28rem] bg-amber-400/15 rounded-full blur-[160px]"
          />
          <motion.div
            animate={{ opacity: [0.12, 0.22, 0.12], scale: [1.05, 1, 1.05] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-0 right-1/5 w-[30rem] h-[30rem] bg-cyan-400/15 rounded-full blur-[165px]"
          />
          <motion.div
            animate={{ opacity: [0.09, 0.17, 0.09] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[26rem] h-[26rem] bg-fuchsia-500/12 rounded-full blur-[160px]"
          />
        </div>

        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-8 right-8 h-[2px] bg-gradient-to-r from-amber-400 via-cyan-300 to-fuchsia-400 opacity-80"
        />

        <div className="relative z-10 max-w-7xl mx-auto space-y-14">
          <motion.div
            ref={deckRef}
            onMouseMove={handleMouseMove}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: EASE_PREMIUM }}
            className="group relative rounded-[2.25rem] bg-gradient-to-br from-slate-900/95 via-slate-950/95 to-[#081224]/95 backdrop-blur-2xl border border-white/15 p-6 sm:p-10 shadow-[0_28px_85px_rgba(0,0,0,0.75)] overflow-hidden"
          >
            <motion.div
              aria-hidden="true"
              style={{ background: spotlight }}
              className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-3">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-400/12 border border-emerald-400/30 text-[11px] font-extrabold uppercase tracking-[0.2em] text-emerald-300">
                  <ShieldCheck size={14} />
                  <span>24/7 Kandy & Islandwide Dispatch</span>
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.08]">
                  Ready to launch your{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-cyan-300 to-fuchsia-300">
                    Sri Lanka ride?
                  </span>
                </h2>

                <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
                  Zero advance deposit. Pick your WhatsApp line, send your route
                  or stops, and get a transparent fixed fare before you roll.
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2 px-4 py-2.5 rounded-2xl bg-white/[0.04] border border-white/10 text-xs">
                  <span className="inline-flex items-center gap-1.5 text-slate-300 font-semibold">
                    <Zap size={13} className="text-amber-300" />
                    Active Line:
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

                <a
                  href={activeWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-6 rounded-2xl font-black text-sm text-slate-950 bg-gradient-to-r from-amber-300 via-cyan-300 to-emerald-300 hover:brightness-105 shadow-[0_0_30px_rgba(34,211,238,0.28)] flex items-center justify-center gap-2 transition-all"
                >
                  <MessageCircle size={18} strokeWidth={2.4} />
                  <span>
                    WhatsApp{" "}
                    {waLine === WHATSAPP_PRIMARY
                      ? "071 715 6616"
                      : "076 112 2133"}
                  </span>
                  <ArrowUpRight size={18} strokeWidth={2.5} />
                </a>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            <div className="flex flex-col gap-5">
              <Link href="/" className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-300 via-amber-400 to-orange-500 flex items-center justify-center shadow-[0_0_24px_rgba(251,191,36,0.35)]">
                  <CarFront
                    className="text-slate-950"
                    size={23}
                    strokeWidth={2.4}
                  />
                </div>
                <div className="flex flex-col">
                  <span className="text-xl font-black tracking-tight text-white uppercase leading-none">
                    TAXI<span className="text-amber-400">4</span>YOU
                  </span>
                  <span className="text-[10px] font-bold tracking-[0.24em] text-cyan-300 uppercase mt-1">
                    Private Fleet • Kandy
                  </span>
                </div>
              </Link>

              <p className="text-slate-400 text-sm leading-relaxed">
                Private air-conditioned cars, vans, BIA airport transfers, and
                dedicated English-speaking local chauffeurs across Sri Lanka.
              </p>

              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-fuchsia-500/10 border border-fuchsia-400/25 text-xs font-semibold text-fuchsia-200 w-fit">
                <Sparkles size={13} className="text-fuchsia-300" />
                <span>Fixed Quotes • Zero Meter Shock</span>
              </div>

              <div className="flex items-center gap-3 pt-1">
                <a
                  href="#"
                  aria-label="Share TAXI 4 YOU"
                  className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-slate-400 hover:text-amber-300 hover:border-amber-400/40 transition-all"
                >
                  <Share2 size={17} />
                </a>
                <a
                  href={activeWaUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp TAXI 4 YOU"
                  className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-slate-400 hover:text-emerald-300 hover:border-emerald-400/40 transition-all"
                >
                  <MessageCircle size={17} />
                </a>
                <a
                  href="#"
                  aria-label="TAXI 4 YOU Web"
                  className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-slate-400 hover:text-cyan-300 hover:border-cyan-400/40 transition-all"
                >
                  <Globe size={17} />
                </a>
              </div>
            </div>

            <div className="rounded-3xl bg-slate-950/75 border border-white/10 p-6">
              <h4 className="text-amber-300 font-extrabold text-xs uppercase tracking-[0.2em] mb-5">
                Quick Navigation
              </h4>
              <ul className="flex flex-col gap-3 text-sm font-medium text-slate-300">
                <li>
                  <Link
                    href="/"
                    className="hover:text-amber-300 transition-colors"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#routes"
                    className="hover:text-amber-300 transition-colors"
                  >
                    Day-Trip Rates
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#transfers"
                    className="hover:text-cyan-300 transition-colors"
                  >
                    Airport & City Transfers
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#fleet"
                    className="hover:text-emerald-300 transition-colors"
                  >
                    Car + Driver Fleet
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#reviews"
                    className="hover:text-fuchsia-300 transition-colors"
                  >
                    Traveler Reviews
                  </Link>
                </li>
              </ul>
            </div>

            <div className="rounded-3xl bg-slate-950/75 border border-white/10 p-6">
              <h4 className="text-cyan-300 font-extrabold text-xs uppercase tracking-[0.2em] mb-5">
                Dispatch Services
              </h4>
              <ul className="flex flex-col gap-3 text-sm font-medium text-slate-300">
                <li className="text-slate-300">Colombo Airport (BIA) Runs</li>
                <li className="text-slate-300">Kandy & Hill-Country Tours</li>
                <li className="text-slate-300">Multi-Day Island Chauffeur</li>
                <li className="text-slate-300">Complimentary Waiting Buffer</li>
                <li className="text-slate-300">24/7 WhatsApp Trip Support</li>
              </ul>
            </div>

            <div className="rounded-3xl bg-slate-950/75 border border-white/10 p-6">
              <h4 className="text-emerald-300 font-extrabold text-xs uppercase tracking-[0.2em] mb-5">
                Kandy Base & Lines
              </h4>
              <ul className="flex flex-col gap-4 text-sm font-medium text-slate-300">
                <li className="flex items-start gap-3">
                  <MapPin size={18} className="text-amber-400 shrink-0 mt-0.5" />
                  <span className="leading-snug">{ADDRESS}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Phone
                    size={18}
                    className="text-emerald-400 shrink-0 mt-0.5"
                  />
                  <div className="flex flex-col gap-1">
                    <a
                      href={primaryWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-emerald-300 transition-colors"
                    >
                      +94 71 715 6616
                    </a>
                    <a
                      href={secondaryWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-cyan-300 transition-colors"
                    >
                      +94 76 112 2133
                    </a>
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <Mail size={18} className="text-cyan-400 shrink-0" />
                  <a
                    href={`mailto:${EMAIL}`}
                    className="hover:text-cyan-300 transition-colors break-all"
                  >
                    {EMAIL}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-400 font-medium">
            <p>© {currentYear} TAXI 4 YOU. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <Link
                href="/privacy"
                className="hover:text-amber-300 transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="hover:text-cyan-300 transition-colors"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </MotionConfig>
  );
}