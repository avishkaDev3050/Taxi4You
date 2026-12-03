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
  Clock,
  ShieldCheck,
  Sparkles,
  MessageCircle,
  ArrowUpRight,
  TrainFront,
  CheckCircle2,
} from "lucide-react";

const WHATSAPP_PRIMARY = "94717156616";
const WHATSAPP_SECONDARY = "94761122133";
const EASE_PREMIUM = [0.22, 1, 0.36, 1] as const;

const FEATURED_VISUAL = "/images/routes/ella-viaduct.jpg";

type AccentKey = "amber" | "cyan" | "emerald";

interface TrustPillar {
  id: string;
  code: string;
  title: string;
  description: string;
  accent: AccentKey;
}

const TRUST_PILLARS: TrustPillar[] = [
  {
    id: "waiting",
    code: "01",
    title: "Complimentary waiting buffer",
    description:
      "Flight held up or taking extra photos at a scenic lookout? Sensible waiting time is built in—never tacked on like a surprise meter.",
    accent: "amber",
  },
  {
    id: "safety",
    code: "02",
    title: "Registered & peace-of-mind travel",
    description:
      "An officially licensed transport service with dependable local chauffeurs—welcoming for solo explorers, women traveling, and families.",
    accent: "cyan",
  },
  {
    id: "drivers",
    code: "03",
    title: "Warm, road-smart local chauffeurs",
    description:
      "Conversational English-speaking drivers who know Sri Lanka's winding mountain passes, great food stops, and smarter ways around traffic.",
    accent: "emerald",
  },
];

const ACCENT_MAP: Record<
  AccentKey,
  {
    rgb: string;
    iconBox: string;
    borderHover: string;
    leftBar: string;
    codeText: string;
  }
> = {
  amber: {
    rgb: "251, 191, 36",
    iconBox: "bg-amber-400/15 border-amber-400/35 text-amber-300",
    borderHover: "hover:border-amber-400/55",
    leftBar: "from-amber-400 via-orange-400 to-transparent",
    codeText: "text-amber-300",
  },
  cyan: {
    rgb: "34, 211, 238",
    iconBox: "bg-cyan-400/15 border-cyan-400/35 text-cyan-300",
    borderHover: "hover:border-cyan-400/55",
    leftBar: "from-cyan-300 via-sky-400 to-transparent",
    codeText: "text-cyan-300",
  },
  emerald: {
    rgb: "52, 211, 153",
    iconBox: "bg-emerald-400/15 border-emerald-400/35 text-emerald-300",
    borderHover: "hover:border-emerald-400/55",
    leftBar: "from-emerald-400 via-teal-300 to-transparent",
    codeText: "text-emerald-300",
  },
};

function TrustPillarRow({
  pillar,
  index,
}: {
  pillar: TrustPillar;
  index: number;
}) {
  const rowRef = useRef<HTMLDivElement | null>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 280, damping: 28 });
  const smoothY = useSpring(mouseY, { stiffness: 280, damping: 28 });

  const style = ACCENT_MAP[pillar.accent];
  const spotlight = useMotionTemplate`radial-gradient(280px circle at ${smoothX}px ${smoothY}px, rgba(${style.rgb}, 0.18), transparent 75%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = rowRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const Icon =
    pillar.id === "waiting"
      ? Clock
      : pillar.id === "safety"
      ? ShieldCheck
      : Sparkles;

  return (
    <motion.div
      ref={rowRef}
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, x: -22 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.55,
        delay: index * 0.08,
        ease: EASE_PREMIUM,
      }}
      whileHover={{ x: 5 }}
      className={`group relative rounded-3xl bg-slate-950/85 backdrop-blur-2xl border border-white/10 ${style.borderHover} p-5 sm:p-6 overflow-hidden transition-colors duration-300 shadow-[0_16px_42px_rgba(0,0,0,0.55)]`}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-5 bottom-5 left-0 w-[3px] rounded-r-full opacity-65 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-b ${style.leftBar}`}
      />

      <motion.div
        aria-hidden="true"
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      />

      <div className="relative z-10 flex items-start gap-4 pl-2">
        <div
          className={`w-11 h-11 rounded-2xl border flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 ${style.iconBox}`}
        >
          <Icon size={20} strokeWidth={2.1} />
        </div>

        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className={`text-[11px] font-mono font-bold ${style.codeText}`}>
              {pillar.code}
            </span>
            <h3 className="text-base sm:text-lg font-extrabold text-white group-hover:text-amber-100 transition-colors">
              {pillar.title}
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {pillar.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function WhyTravelWithUsSection() {
  const [waLine, setWaLine] = useState<string>(WHATSAPP_PRIMARY);

  const chatUrl = `https://wa.me/${waLine}?text=${encodeURIComponent(
    "Hello TAXI 4 YOU! I'd like to chat about my upcoming trip—airport/hotel pickup, stops, luggage, and a fixed price with no deposit upfront."
  )}`;

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="why-us"
        aria-labelledby="why-us-heading"
        className="relative py-20 lg:py-28 px-4 sm:px-6 bg-[#050811] text-white overflow-hidden"
      >
        {/* Multi-Accent Ambient Glow */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <motion.div
            animate={{ opacity: [0.11, 0.2, 0.11], scale: [1, 1.06, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-24 right-1/4 w-[28rem] h-[28rem] bg-cyan-400/15 rounded-full blur-[150px]"
          />
          <motion.div
            animate={{ opacity: [0.1, 0.18, 0.1], scale: [1.05, 1, 1.05] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-0 left-1/4 w-[28rem] h-[28rem] bg-amber-400/15 rounded-full blur-[160px]"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto space-y-8">
          {/* TOP BENTO BAR: HEADLINE + ONE STRAIGHTFORWARD CHAT + LINE SWITCHER */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: EASE_PREMIUM }}
            className="rounded-3xl bg-gradient-to-br from-slate-900/90 via-slate-950/90 to-[#091324]/95 backdrop-blur-2xl border border-white/10 p-6 sm:p-8 shadow-[0_24px_70px_rgba(0,0,0,0.65)] grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
          >
            <div className="lg:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-400/10 border border-emerald-400/25 text-xs font-bold uppercase tracking-[0.18em] text-emerald-300">
                <CheckCircle2 size={13} />
                <span>Zero Advance Deposit</span>
              </div>

              <h2
                id="why-us-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.1]"
              >
                No deposit to reserve.{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-cyan-300 to-emerald-300">
                  Agree on WhatsApp
                </span>{" "}
                and pay your driver.
              </h2>

              <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
                One straightforward chat—airport pickup, hotel drop-off,
                sightseeing detours, bags, family schedule, and itinerary
                tweaks sorted out on WhatsApp before you set off.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2 px-4 py-2.5 rounded-2xl bg-white/[0.04] border border-white/10 text-xs">
                <span className="text-slate-400 font-medium">Chat line:</span>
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
                        ? "bg-emerald-400/20 text-emerald-300 border border-emerald-400/45"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    076 112 2133
                  </button>
                </div>
              </div>

              <a
                href={chatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-5 rounded-2xl font-extrabold text-sm text-slate-950 bg-gradient-to-r from-amber-300 via-amber-400 to-emerald-400 hover:brightness-105 shadow-[0_0_28px_rgba(251,191,36,0.28)] flex items-center justify-center gap-2 transition-all"
              >
                <MessageCircle size={17} strokeWidth={2.4} />
                <span>Start WhatsApp Chat</span>
                <ArrowUpRight size={17} strokeWidth={2.5} />
              </a>
            </div>
          </motion.div>

          {/* LOWER SPLIT: 3 PILLARS (LEFT) + SCENIC RAILWAY PHOTO CARD (RIGHT) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between gap-4">
              {TRUST_PILLARS.map((pillar, idx) => (
                <TrustPillarRow key={pillar.id} pillar={pillar} index={idx} />
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: EASE_PREMIUM }}
              className="lg:col-span-6 group relative min-h-[380px] sm:min-h-[430px] rounded-[2rem] overflow-hidden border border-white/15 bg-slate-950 shadow-[0_24px_70px_rgba(0,0,0,0.7)] flex flex-col justify-between p-6 sm:p-8"
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 z-0 pointer-events-none"
              >
                <img
                  src={FEATURED_VISUAL}
                  alt="Scenic Sri Lanka railway viaduct surrounded by lush greenery"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050811] via-[#050811]/35 to-transparent" />
              </div>

              <div className="relative z-10 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-slate-950/75 backdrop-blur-md border border-white/15 text-xs font-semibold text-amber-300">
                  <TrainFront size={13} />
                  <span>Highland & Islandwide Routes</span>
                </span>
              </div>

              <div className="relative z-10 rounded-2xl bg-slate-950/85 backdrop-blur-xl border border-white/15 p-5 space-y-1.5 shadow-[0_14px_40px_rgba(0,0,0,0.65)]">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">
                  One straightforward chat
                </p>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  Airport pickup, hotel drop-off, sightseeing detours, bags,
                  family timing, and route adjustments confirmed on WhatsApp
                  before you travel.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}