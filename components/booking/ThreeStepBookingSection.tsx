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
  Send,
  FileCheck2,
  MapPinCheck,
  MessageCircle,
  ArrowUpRight,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

const WHATSAPP_PRIMARY = "94717156616";
const WHATSAPP_SECONDARY = "94761122133";
const EASE_PREMIUM = [0.22, 1, 0.36, 1] as const;

type StepId = "send" | "quote" | "meet";
type AccentKey = "cyan" | "amber" | "fuchsia";

interface BookingStepItem {
  id: StepId;
  stepNumber: string;
  title: string;
  shortSummary: string;
  description: string;
  highlights: [string, string, string];
  accent: AccentKey;
}

const BOOKING_STEPS: BookingStepItem[] = [
  {
    id: "send",
    stepNumber: "01",
    title: "Send your route",
    shortSummary: "Pickup, drop-off, date, crew, bags & stops",
    description:
      "Share your pickup spot, destination, travel date, passenger count, luggage load, and any sightseeing stops you want along the way.",
    highlights: [
      "Airport, hotel, or custom Sri Lanka route",
      "Tell us group size & luggage count",
      "Add optional stops or scenic detours",
    ],
    accent: "cyan",
  },
  {
    id: "quote",
    stepNumber: "02",
    title: "Get a clear quote",
    shortSummary: "Fixed price & right car matched fast",
    description:
      "Receive a transparent fixed fare and vehicle recommendation right on WhatsApp—so you know the exact cost before you travel.",
    highlights: [
      "Upfront price with zero meter shock",
      "Right sedan, comfort car, or van matched",
      "No advance deposit required to lock in",
    ],
    accent: "amber",
  },
  {
    id: "meet",
    stepNumber: "03",
    title: "Meet your driver",
    shortSummary: "Smooth arrival at terminal, hotel or station",
    description:
      "Your private, air-conditioned ride meets you at the airport, hotel, railway station, or agreed pickup point right on schedule.",
    highlights: [
      "Reliable pickup at BIA, hotel, or station",
      "Clean AC cabin with local driver",
      "Pay your driver directly as agreed",
    ],
    accent: "fuchsia",
  },
];

const ACCENT_MAP: Record<
  AccentKey,
  {
    rgb: string;
    gradientText: string;
    badge: string;
    activeRing: string;
    ctaGradient: string;
    topBar: string;
  }
> = {
  cyan: {
    rgb: "34, 211, 238",
    gradientText: "from-cyan-200 via-cyan-400 to-sky-300",
    badge: "bg-cyan-400/15 text-cyan-300 border-cyan-400/35",
    activeRing:
      "border-cyan-400/65 bg-gradient-to-b from-cyan-500/15 to-slate-950/95 shadow-[0_0_32px_rgba(34,211,238,0.18)]",
    ctaGradient: "from-cyan-300 via-sky-300 to-emerald-300",
    topBar: "from-cyan-300 via-sky-400 to-transparent",
  },
  amber: {
    rgb: "251, 191, 36",
    gradientText: "from-amber-200 via-amber-400 to-orange-300",
    badge: "bg-amber-400/15 text-amber-300 border-amber-400/35",
    activeRing:
      "border-amber-400/65 bg-gradient-to-b from-amber-500/15 to-slate-950/95 shadow-[0_0_32px_rgba(251,191,36,0.18)]",
    ctaGradient: "from-amber-300 via-amber-400 to-orange-300",
    topBar: "from-amber-400 via-orange-400 to-transparent",
  },
  fuchsia: {
    rgb: "232, 121, 249",
    gradientText: "from-fuchsia-200 via-purple-300 to-amber-200",
    badge: "bg-fuchsia-400/15 text-fuchsia-300 border-fuchsia-400/35",
    activeRing:
      "border-fuchsia-400/65 bg-gradient-to-b from-fuchsia-500/15 to-slate-950/95 shadow-[0_0_32px_rgba(232,121,249,0.18)]",
    ctaGradient: "from-fuchsia-300 via-purple-300 to-amber-300",
    topBar: "from-fuchsia-400 via-purple-400 to-transparent",
  },
};

export default function ThreeStepBookingSection() {
  const [selectedId, setSelectedId] = useState<StepId>("send");
  const [waLine, setWaLine] = useState<string>(WHATSAPP_PRIMARY);

  const cardRef = useRef<HTMLDivElement | null>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 260, damping: 28 });
  const smoothY = useSpring(mouseY, { stiffness: 260, damping: 28 });

  const activeStep =
    BOOKING_STEPS.find((s) => s.id === selectedId) ?? BOOKING_STEPS[0];
  const theme = ACCENT_MAP[activeStep.accent];

  const spotlight = useMotionTemplate`radial-gradient(380px circle at ${smoothX}px ${smoothY}px, rgba(${theme.rgb}, 0.16), transparent 75%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const waUrl = `https://wa.me/${waLine}?text=${encodeURIComponent(
    "Hello TAXI 4 YOU! I'd like to send my route details (pickup, drop-off, date, passengers, luggage, and stops) to get a clear fixed quote."
  )}`;

  const StepIcon =
    activeStep.id === "send"
      ? Send
      : activeStep.id === "quote"
      ? FileCheck2
      : MapPinCheck;

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="how-it-works"
        aria-labelledby="how-it-works-heading"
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

        <div className="relative z-10 max-w-7xl mx-auto space-y-8">
          {/* Header + WhatsApp Line Switcher */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-400/12 border border-amber-400/30 text-xs font-extrabold uppercase tracking-[0.2em] text-amber-300">
                <Sparkles size={13} />
                <span>3-Step Dispatch Flow</span>
              </div>

              <h2
                id="how-it-works-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.08]"
              >
                From route plan to{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-amber-300 to-fuchsia-300">
                  confirmed driver
                </span>{" "}
                in three steps.
              </h2>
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

          {/* HORIZONTAL 3-STAGE STEP TRACK */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {BOOKING_STEPS.map((step) => {
              const isSelected = step.id === activeStep.id;
              const t = ACCENT_MAP[step.accent];

              return (
                <motion.button
                  key={step.id}
                  type="button"
                  onClick={() => setSelectedId(step.id)}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.99 }}
                  className={`group relative text-left rounded-3xl p-5 sm:p-6 border backdrop-blur-xl transition-all duration-300 cursor-pointer overflow-hidden ${
                    isSelected
                      ? t.activeRing
                      : "bg-slate-950/80 border-white/10 hover:border-white/25"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`inline-flex items-center justify-center w-9 h-9 rounded-2xl text-xs font-black border ${t.badge}`}
                    >
                      {step.stepNumber}
                    </span>
                    <span className="text-[11px] font-mono font-bold tracking-widest text-slate-400">
                      {isSelected ? "ACTIVE" : "SELECT"}
                    </span>
                  </div>

                  <h3 className="text-xl font-extrabold text-white">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    {step.shortSummary}
                  </p>
                </motion.button>
              );
            })}
          </div>

          {/* EXPANDED ACTIVE STEP DETAIL CARD */}
          <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            className="group relative rounded-[2rem] bg-gradient-to-br from-slate-900/90 via-slate-950/95 to-[#081224]/95 backdrop-blur-2xl border border-white/15 p-6 sm:p-8 lg:p-10 shadow-[0_24px_75px_rgba(0,0,0,0.75)] overflow-hidden"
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
                key={activeStep.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: EASE_PREMIUM }}
                className="relative z-10 space-y-6"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1.5 max-w-2xl">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider border ${theme.badge}`}
                    >
                      <StepIcon size={13} />
                      <span>
                        Step {activeStep.stepNumber} • {activeStep.title}
                      </span>
                    </span>

                    <p className="text-sm sm:text-base text-slate-200 leading-relaxed pt-1">
                      {activeStep.description}
                    </p>
                  </div>

                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`shrink-0 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl font-black text-sm text-slate-950 bg-gradient-to-r ${theme.ctaGradient} hover:brightness-105 shadow-[0_0_28px_rgba(0,0,0,0.45)] transition-all`}
                  >
                    <MessageCircle size={17} strokeWidth={2.4} />
                    <span>Book on WhatsApp</span>
                    <ArrowUpRight size={17} strokeWidth={2.5} />
                  </a>
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-white/10">
                  {activeStep.highlights.map((item) => (
                    <li
                      key={item}
                      className="rounded-2xl bg-white/[0.04] border border-white/10 p-3.5 flex items-start gap-2.5 text-xs text-slate-200 leading-snug"
                    >
                      <CheckCircle2
                        size={15}
                        className="text-emerald-400 shrink-0 mt-0.5"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}