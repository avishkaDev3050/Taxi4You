"use client";

import React, { useState, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useMotionTemplate,
  MotionConfig,
} from "framer-motion";
import {
  Car,
  Briefcase,
  Users,
  MessageCircle,
  ArrowUpRight,
  Sparkles,
  CheckCircle2,
  Luggage,
} from "lucide-react";

const WHATSAPP_PRIMARY = "94717156616";
const WHATSAPP_SECONDARY = "94761122133";
const EASE_PREMIUM = [0.22, 1, 0.36, 1] as const;

type FleetId = "sedan" | "comfort" | "van";
type AccentKey = "cyan" | "amber" | "fuchsia";

interface FleetTier {
  id: FleetId;
  code: string;
  name: string;
  seatsLabel: string;
  luggageTag: string;
  bestFor: string;
  description: string;
  specs: [string, string, string];
  accent: AccentKey;
}

const FLEET_TIERS: FleetTier[] = [
  {
    id: "sedan",
    code: "CAB // 01",
    name: "Private sedan",
    seatsLabel: "1–3 seats",
    luggageTag: "Light & standard bags",
    bestFor: "Solo travelers, couples & city runs",
    description:
      "Sleek, air-conditioned private sedan ideal for airport transfers, couples, solo riders, and quick intercity hops.",
    specs: [
      "Full climate-controlled AC cabin",
      "Smooth airport & city-to-city rides",
      "Nimble on scenic town streets",
    ],
    accent: "cyan",
  },
  {
    id: "comfort",
    code: "CAB // 02",
    name: "Comfort car",
    seatsLabel: "1–4 seats",
    luggageTag: "Extra luggage room",
    bestFor: "Longer routes, extra bags & hill roads",
    description:
      "Extra cabin breathing room and generous boot space for long-distance drives, bag-heavy airport arrivals, and winding mountain roads.",
    specs: [
      "Spacious trunk for extra suitcases",
      "Relaxed posture on multi-hour climbs",
      "Balanced for hills, tea estates & coast",
    ],
    accent: "amber",
  },
  {
    id: "van",
    code: "CAB // 03",
    name: "Family van",
    seatsLabel: "4–8 seats",
    luggageTag: "Heavy family & group gear",
    bestFor: "Families, friend groups & multi-day tours",
    description:
      "High-capacity private van built for families, groups, bulky luggage, and extended multi-day circuits across Sri Lanka.",
    specs: [
      "Room for 4–8 passengers plus gear",
      "Ideal for multi-day island itineraries",
      "Easy entry & panoramic road views",
    ],
    accent: "fuchsia",
  },
];

const ACCENT_MAP: Record<
  AccentKey,
  {
    rgb: string;
    gradientText: string;
    pill: string;
    activeTab: string;
    ctaGradient: string;
    topBar: string;
  }
> = {
  cyan: {
    rgb: "34, 211, 238",
    gradientText: "from-cyan-200 via-cyan-400 to-sky-300",
    pill: "bg-cyan-400/15 text-cyan-300 border-cyan-400/35",
    activeTab:
      "border-cyan-400/65 bg-gradient-to-r from-cyan-500/15 to-slate-950/95 shadow-[0_0_32px_rgba(34,211,238,0.18)]",
    ctaGradient: "from-cyan-300 via-sky-300 to-emerald-300",
    topBar: "from-cyan-300 via-sky-400 to-transparent",
  },
  amber: {
    rgb: "251, 191, 36",
    gradientText: "from-amber-200 via-amber-400 to-orange-300",
    pill: "bg-amber-400/15 text-amber-300 border-amber-400/35",
    activeTab:
      "border-amber-400/65 bg-gradient-to-r from-amber-500/15 to-slate-950/95 shadow-[0_0_32px_rgba(251,191,36,0.18)]",
    ctaGradient: "from-amber-300 via-amber-400 to-orange-300",
    topBar: "from-amber-400 via-orange-400 to-transparent",
  },
  fuchsia: {
    rgb: "232, 121, 249",
    gradientText: "from-fuchsia-200 via-purple-300 to-amber-200",
    pill: "bg-fuchsia-400/15 text-fuchsia-300 border-fuchsia-400/35",
    activeTab:
      "border-fuchsia-400/65 bg-gradient-to-r from-fuchsia-500/15 to-slate-950/95 shadow-[0_0_32px_rgba(232,121,249,0.18)]",
    ctaGradient: "from-fuchsia-300 via-purple-300 to-amber-300",
    topBar: "from-fuchsia-400 via-purple-400 to-transparent",
  },
};

export default function FleetMatcherSection() {
  const [selectedId, setSelectedId] = useState<FleetId>("comfort");
  const [waLine, setWaLine] = useState<string>(WHATSAPP_PRIMARY);

  const bayRef = useRef<HTMLDivElement | null>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 260, damping: 28 });
  const smoothY = useSpring(mouseY, { stiffness: 260, damping: 28 });

  const activeTier =
    FLEET_TIERS.find((t) => t.id === selectedId) ?? FLEET_TIERS[1];
  const theme = ACCENT_MAP[activeTier.accent];

  const spotlight = useMotionTemplate`radial-gradient(360px circle at ${smoothX}px ${smoothY}px, rgba(${theme.rgb}, 0.16), transparent 75%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = bayRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const waUrl = `https://wa.me/${waLine}?text=${encodeURIComponent(
    `Hello TAXI 4 YOU! I'd like a fixed quote for a "${activeTier.name}" (${activeTier.seatsLabel}, ${activeTier.luggageTag}) for my route in Sri Lanka.`
  )}`;

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="fleet"
        aria-labelledby="fleet-heading"
        className="relative py-20 lg:py-28 px-4 sm:px-6 bg-[#050811] text-white overflow-hidden"
      >
        {/* Multi-Accent Neon Backdrop */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <motion.div
            animate={{ opacity: [0.12, 0.22, 0.12], scale: [1, 1.07, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-24 left-1/4 w-[28rem] h-[28rem] bg-cyan-400/15 rounded-full blur-[150px]"
          />
          <motion.div
            animate={{ opacity: [0.12, 0.2, 0.12], scale: [1.05, 1, 1.05] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-0 right-1/4 w-[28rem] h-[28rem] bg-fuchsia-500/14 rounded-full blur-[160px]"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto space-y-10">
          {/* Header + WhatsApp Switcher */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-400/12 border border-amber-400/30 text-xs font-extrabold uppercase tracking-[0.2em] text-amber-300">
                <Car size={13} />
                <span>Fleet & Cabin Configurator</span>
              </div>

              <h2
                id="fleet-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.08]"
              >
                Size the cabin to your{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-amber-300 to-fuchsia-300">
                  crew and bags.
                </span>
              </h2>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Share how many people are riding and how much luggage you have—we
                pair your route with the right private vehicle.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-slate-400 font-medium">
                WhatsApp:
              </span>
              <button
                type="button"
                onClick={() => setWaLine(WHATSAPP_PRIMARY)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  waLine === WHATSAPP_PRIMARY
                    ? "bg-emerald-400/20 text-emerald-300 border border-emerald-400/45"
                    : "bg-white/[0.04] text-slate-400 border border-white/10 hover:text-white"
                }`}
              >
                071 715 6616
              </button>
              <button
                type="button"
                onClick={() => setWaLine(WHATSAPP_SECONDARY)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  waLine === WHATSAPP_SECONDARY
                    ? "bg-emerald-400/20 text-emerald-300 border border-emerald-400/45"
                    : "bg-white/[0.04] text-slate-400 border border-white/10 hover:text-white"
                }`}
              >
                076 112 2133
              </button>
            </div>
          </div>

          {/* SPLIT: 3 SELECTOR PADS (LEFT) + LIVE CABIN BAY (RIGHT) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between gap-4">
              {FLEET_TIERS.map((tier) => {
                const isSelected = tier.id === activeTier.id;
                const t = ACCENT_MAP[tier.accent];

                return (
                  <motion.button
                    key={tier.id}
                    type="button"
                    onClick={() => setSelectedId(tier.id)}
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.99 }}
                    className={`group relative w-full text-left rounded-3xl p-5 sm:p-6 border backdrop-blur-xl transition-all duration-300 cursor-pointer overflow-hidden ${
                      isSelected
                        ? t.activeTab
                        : "bg-slate-950/80 border-white/10 hover:border-white/25"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[11px] font-mono font-bold tracking-widest text-slate-400">
                        {tier.code}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border ${t.pill}`}
                      >
                        <Users size={11} />
                        {tier.seatsLabel}
                      </span>
                    </div>

                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-xl font-extrabold text-white">
                        {tier.name}
                      </h3>
                      <span className="text-xs font-semibold text-slate-300">
                        {tier.luggageTag}
                      </span>
                    </div>

                    <p className="text-xs text-slate-400 mt-1.5">
                      {tier.bestFor}
                    </p>
                  </motion.button>
                );
              })}
            </div>

            <div
              ref={bayRef}
              onMouseMove={handleMouseMove}
              className="lg:col-span-7 group relative rounded-[2rem] bg-gradient-to-br from-slate-900/90 via-slate-950/95 to-[#081224]/95 backdrop-blur-2xl border border-white/15 p-6 sm:p-8 lg:p-10 shadow-[0_24px_75px_rgba(0,0,0,0.75)] overflow-hidden flex flex-col justify-between"
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute top-0 left-8 right-8 h-[2px] opacity-80 bg-gradient-to-r ${theme.topBar}`}
              />

              <motion.div
                aria-hidden="true"
                style={{ background: spotlight }}
                className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTier.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3, ease: EASE_PREMIUM }}
                  className="relative z-10 space-y-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider border ${theme.pill}`}
                    >
                      <Luggage size={13} />
                      <span>{activeTier.luggageTag}</span>
                    </span>

                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold bg-white/[0.06] border border-white/10 text-slate-200">
                      <Users size={13} className="text-emerald-300" />
                      <span>{activeTier.seatsLabel}</span>
                    </span>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
                      {activeTier.bestFor}
                    </p>
                    <h3
                      className={`text-3xl sm:text-4xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r ${theme.gradientText}`}
                    >
                      {activeTier.name}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                      {activeTier.description}
                    </p>
                  </div>

                  <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                    {activeTier.specs.map((spec) => (
                      <li
                        key={spec}
                        className="rounded-2xl bg-white/[0.04] border border-white/10 p-3.5 flex items-start gap-2.5 text-xs text-slate-200 leading-snug"
                      >
                        <CheckCircle2
                          size={15}
                          className="text-emerald-400 shrink-0 mt-0.5"
                        />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="inline-flex items-center gap-1.5 text-xs text-slate-300">
                      <Sparkles size={14} className="text-amber-300 shrink-0" />
                      <span>Fixed quote matched to your passengers & bags</span>
                    </div>

                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl font-black text-sm text-slate-950 bg-gradient-to-r ${theme.ctaGradient} hover:brightness-105 shadow-[0_0_28px_rgba(0,0,0,0.45)] transition-all`}
                    >
                      <MessageCircle size={17} strokeWidth={2.4} />
                      <span>Quote {activeTier.name} on WhatsApp</span>
                      <ArrowUpRight size={17} strokeWidth={2.5} />
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}