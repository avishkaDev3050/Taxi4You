"use client";

import React, { useState, useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useMotionTemplate,
  MotionConfig,
} from "framer-motion";
import {
  BadgeCheck,
  Star,
  MapPin,
  PhoneCall,
  MessageCircle,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";

const WHATSAPP_PRIMARY = "94717156616";
const WHATSAPP_SECONDARY = "94761122133";
const EASE_PREMIUM = [0.22, 1, 0.36, 1] as const;

type AccentKey = "amber" | "cyan" | "emerald" | "fuchsia";

interface CredentialRow {
  id: string;
  label: string;
  value: string;
  subtext: string;
  accent: AccentKey;
}

const CREDENTIALS: CredentialRow[] = [
  {
    id: "registration",
    label: "Government Registration",
    value: "CPC /KDS 5/ 2/ 8781",
    subtext: "Officially registered local dispatch credential",
    accent: "amber",
  },
  {
    id: "rating",
    label: "Traveler Rating",
    value: "5.0 from 480+ reviews",
    subtext: "Consistent ratings from solo, couple & family riders",
    accent: "cyan",
  },
  {
    id: "base",
    label: "Base",
    value: "Kandy, Sri Lanka",
    subtext: "Central hill-country hub for islandwide routes",
    accent: "emerald",
  },
  {
    id: "contact",
    label: "Fast Contact",
    value: "+94 71 715 6616 • +94 76 112 2133",
    subtext: "Direct WhatsApp response before you travel",
    accent: "fuchsia",
  },
];

const ACCENT_MAP: Record<
  AccentKey,
  {
    rgb: string;
    badge: string;
    borderHover: string;
    valueText: string;
    leftBar: string;
  }
> = {
  amber: {
    rgb: "251, 191, 36",
    badge: "bg-amber-400/15 text-amber-300 border-amber-400/35",
    borderHover: "hover:border-amber-400/55",
    valueText: "text-amber-200",
    leftBar: "from-amber-400 via-orange-400 to-transparent",
  },
  cyan: {
    rgb: "34, 211, 238",
    badge: "bg-cyan-400/15 text-cyan-300 border-cyan-400/35",
    borderHover: "hover:border-cyan-400/55",
    valueText: "text-cyan-200",
    leftBar: "from-cyan-300 via-sky-400 to-transparent",
  },
  emerald: {
    rgb: "52, 211, 153",
    badge: "bg-emerald-400/15 text-emerald-300 border-emerald-400/35",
    borderHover: "hover:border-emerald-400/55",
    valueText: "text-emerald-200",
    leftBar: "from-emerald-400 via-teal-300 to-transparent",
  },
  fuchsia: {
    rgb: "232, 121, 249",
    badge: "bg-fuchsia-400/15 text-fuchsia-300 border-fuchsia-400/35",
    borderHover: "hover:border-fuchsia-400/55",
    valueText: "text-fuchsia-200",
    leftBar: "from-fuchsia-400 via-purple-400 to-transparent",
  },
};

function CredentialLedgerRow({
  item,
  index,
}: {
  item: CredentialRow;
  index: number;
}) {
  const rowRef = useRef<HTMLDivElement | null>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 280, damping: 28 });
  const smoothY = useSpring(mouseY, { stiffness: 280, damping: 28 });

  const style = ACCENT_MAP[item.accent];
  const spotlight = useMotionTemplate`radial-gradient(280px circle at ${smoothX}px ${smoothY}px, rgba(${style.rgb}, 0.18), transparent 75%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = rowRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const Icon =
    item.id === "registration"
      ? BadgeCheck
      : item.id === "rating"
      ? Star
      : item.id === "base"
      ? MapPin
      : PhoneCall;

  return (
    <motion.div
      ref={rowRef}
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, x: 24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.55,
        delay: index * 0.07,
        ease: EASE_PREMIUM,
      }}
      whileHover={{ x: 4 }}
      className={`group relative rounded-2xl bg-slate-950/85 backdrop-blur-2xl border border-white/10 ${style.borderHover} p-4 sm:p-5 overflow-hidden transition-colors duration-300 shadow-[0_14px_38px_rgba(0,0,0,0.55)]`}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-3 bottom-3 left-0 w-[3px] rounded-r-full opacity-65 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-b ${style.leftBar}`}
      />

      <motion.div
        aria-hidden="true"
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      />

      <div className="relative z-10 flex items-center justify-between gap-4 pl-2">
        <div className="flex items-center gap-3.5 min-w-0">
          <div
            className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 ${style.badge}`}
          >
            <Icon size={18} strokeWidth={2.2} />
          </div>

          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
              {item.label}
            </p>
            <p
              className={`text-sm sm:text-base font-extrabold truncate ${style.valueText}`}
            >
              {item.value}
            </p>
            <p className="text-[11px] text-slate-400 truncate mt-0.5">
              {item.subtext}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function AboutVerifiableCrewSection() {
  const [waLine, setWaLine] = useState<string>(WHATSAPP_PRIMARY);

  const waUrl = `https://wa.me/${waLine}?text=${encodeURIComponent(
    "Hello TAXI 4 YOU! I'd like to book a private car, van, airport transfer, intercity ride, or driver hire in Sri Lanka."
  )}`;

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="about"
        aria-labelledby="about-heading"
        className="relative py-20 lg:py-28 px-4 sm:px-6 bg-[#050811] text-white overflow-hidden"
      >
        {/* Multi-Accent Neon Backdrop */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <motion.div
            animate={{ opacity: [0.12, 0.22, 0.12], scale: [1, 1.07, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-24 left-1/4 w-[28rem] h-[28rem] bg-amber-400/15 rounded-full blur-[150px]"
          />
          <motion.div
            animate={{ opacity: [0.12, 0.2, 0.12], scale: [1.05, 1, 1.05] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-0 right-1/4 w-[28rem] h-[28rem] bg-cyan-400/15 rounded-full blur-[160px]"
          />
          <motion.div
            animate={{ opacity: [0.09, 0.17, 0.09] }}
            transition={{ duration: 9.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[26rem] h-[26rem] bg-fuchsia-500/12 rounded-full blur-[160px]"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="rounded-[2.25rem] bg-gradient-to-br from-slate-900/90 via-slate-950/95 to-[#081224]/95 backdrop-blur-2xl border border-white/15 p-6 sm:p-10 lg:p-12 shadow-[0_28px_85px_rgba(0,0,0,0.75)] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* LEFT: VERIFIABLE LOCAL TEAM STORY + WHATSAPP SWITCHER */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-400/12 border border-emerald-400/30 text-xs font-extrabold uppercase tracking-[0.2em] text-emerald-300">
                <ShieldCheck size={14} />
                <span>About TAXI 4 YOU</span>
              </div>

              <h2
                id="about-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.08]"
              >
                A local Kandy{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-cyan-300 to-fuchsia-300">
                  driver crew
                </span>{" "}
                travelers can verify before booking.
              </h2>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                Rooted in Kandy, TAXI 4 YOU helps visitors arrange private
                cars, vans, airport pickups, intercity transfers, and dedicated
                chauffeur hire across Sri Lanka with clear details upfront.
              </p>

              {/* WhatsApp Line Toggle */}
              <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-2 rounded-2xl bg-white/[0.04] border border-white/10 text-xs">
                <span className="text-slate-400 font-medium">WhatsApp:</span>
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
                      ? "bg-emerald-400/20 text-emerald-300 border border-emerald-400/45"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  076 112 2133
                </button>
              </div>

              <div className="pt-1">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 py-3.5 px-6 rounded-2xl font-black text-sm text-slate-950 bg-gradient-to-r from-amber-300 via-cyan-300 to-emerald-300 hover:brightness-105 shadow-[0_0_28px_rgba(34,211,238,0.25)] transition-all"
                >
                  <MessageCircle size={17} strokeWidth={2.4} />
                  <span>Message TAXI 4 YOU on WhatsApp</span>
                  <ArrowUpRight size={17} strokeWidth={2.5} />
                </a>
              </div>
            </div>

            {/* RIGHT: 4 CREDENTIAL ROWS */}
            <div className="lg:col-span-6 flex flex-col gap-3.5">
              {CREDENTIALS.map((item, idx) => (
                <CredentialLedgerRow key={item.id} item={item} index={idx} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}