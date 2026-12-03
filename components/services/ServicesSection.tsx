"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useMotionTemplate,
  MotionConfig,
} from "framer-motion";
import {
  Plane,
  Route,
  Repeat,
  UserCheck,
  ArrowUpRight,
  MessageCircle,
  Sparkles,
  Radar,
  CheckCircle2,
} from "lucide-react";

const WHATSAPP_PRIMARY = "94717156616";
const WHATSAPP_SECONDARY = "94761122133";
const EASE_PREMIUM = [0.22, 1, 0.36, 1] as const;

type AccentKey = "amber" | "cyan" | "emerald" | "fuchsia";

interface ServiceNode {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  perks: [string, string, string];
  href: string;
  waMessage: string;
  accent: AccentKey;
}

const SERVICE_NODES: ServiceNode[] = [
  {
    id: "airport",
    code: "SVC // 01",
    title: "Airport pick-up & drop",
    subtitle: "BIA Touchdown to Doorstep",
    description:
      "Meet your driver at Colombo Airport and head straight to your hotel, coastal stay, wildlife lodge, or hill-country retreat without waiting around.",
    perks: [
      "Direct terminal meet & greet",
      "Flight-aware arrival timing",
      "Fixed fare agreed upfront",
    ],
    href: "/airport-transfers",
    waMessage:
      "Hello TAXI 4 YOU! I'd like details and a fixed quote for an Airport pick-up & drop transfer.",
    accent: "amber",
  },
  {
    id: "point-to-point",
    code: "SVC // 02",
    title: "Point-to-point transfers",
    subtitle: "Intercity Private Cabin",
    description:
      "Book a private AC car or van for routes like Kandy to Ella, Colombo to Galle, Kandy to Sigiriya, or Ella to Yala.",
    perks: [
      "Kandy, Ella, Sigiriya, Galle & Yala",
      "Car or van matched to luggage",
      "Smooth door-to-door routing",
    ],
    href: "/routes",
    waMessage:
      "Hello TAXI 4 YOU! I'd like a fixed price for a Point-to-point transfer in Sri Lanka.",
    accent: "cyan",
  },
  {
    id: "return-journey",
    code: "SVC // 03",
    title: "Return & day journeys",
    subtitle: "Out-and-Back With Same Driver",
    description:
      "Travel out and back with the same driver—for a full-day trip or a return to your hotel with stops woven naturally along the route.",
    perks: [
      "Same driver out & back",
      "Natural sightseeing stops",
      "Zero meter surprise at return",
    ],
    href: "/routes",
    waMessage:
      "Hello TAXI 4 YOU! I'd like to plan a Return & day journey with a fixed quote.",
    accent: "emerald",
  },
  {
    id: "chauffeur-hire",
    code: "SVC // 04",
    title: "Dedicated car & driver",
    subtitle: "Single-Day or Multi-Day Chauffeur",
    description:
      "Keep the same driver for a single day or a multi-day Sri Lanka route with flexible sightseeing stops along the way.",
    perks: [
      "Single-day or multi-day tour",
      "Flexible photo & food stops",
      "Private vehicle on call",
    ],
    href: "/car-driver",
    waMessage:
      "Hello TAXI 4 YOU! I'd like a quote for Dedicated car & driver hire.",
    accent: "fuchsia",
  },
];

const ACCENT_STYLES: Record<
  AccentKey,
  {
    rgb: string;
    gradientText: string;
    badge: string;
    iconBg: string;
    activeCard: string;
    ctaBtn: string;
    ringColor: string;
  }
> = {
  amber: {
    rgb: "251, 191, 36",
    gradientText: "from-amber-200 via-amber-400 to-orange-400",
    badge: "bg-amber-400/15 text-amber-300 border-amber-400/35",
    iconBg: "bg-amber-400/15 border-amber-400/40 text-amber-300",
    activeCard:
      "border-amber-400/60 bg-gradient-to-r from-amber-500/[0.14] via-slate-950/90 to-slate-950/95 shadow-[0_0_40px_rgba(251,191,36,0.16)]",
    ctaBtn: "from-amber-300 via-amber-400 to-orange-400",
    ringColor: "border-amber-400/35",
  },
  cyan: {
    rgb: "34, 211, 238",
    gradientText: "from-cyan-200 via-cyan-400 to-sky-400",
    badge: "bg-cyan-400/15 text-cyan-300 border-cyan-400/35",
    iconBg: "bg-cyan-400/15 border-cyan-400/40 text-cyan-300",
    activeCard:
      "border-cyan-400/60 bg-gradient-to-r from-cyan-500/[0.14] via-slate-950/90 to-slate-950/95 shadow-[0_0_40px_rgba(34,211,238,0.16)]",
    ctaBtn: "from-cyan-300 via-sky-400 to-amber-300",
    ringColor: "border-cyan-400/35",
  },
  emerald: {
    rgb: "52, 211, 153",
    gradientText: "from-emerald-200 via-emerald-400 to-teal-300",
    badge: "bg-emerald-400/15 text-emerald-300 border-emerald-400/35",
    iconBg: "bg-emerald-400/15 border-emerald-400/40 text-emerald-300",
    activeCard:
      "border-emerald-400/60 bg-gradient-to-r from-emerald-500/[0.14] via-slate-950/90 to-slate-950/95 shadow-[0_0_40px_rgba(52,211,153,0.16)]",
    ctaBtn: "from-emerald-300 via-teal-300 to-cyan-300",
    ringColor: "border-emerald-400/35",
  },
  fuchsia: {
    rgb: "232, 121, 249",
    gradientText: "from-fuchsia-200 via-purple-300 to-amber-200",
    badge: "bg-fuchsia-400/15 text-fuchsia-300 border-fuchsia-400/35",
    iconBg: "bg-fuchsia-400/15 border-fuchsia-400/40 text-fuchsia-300",
    activeCard:
      "border-fuchsia-400/60 bg-gradient-to-r from-fuchsia-500/[0.14] via-slate-950/90 to-slate-950/95 shadow-[0_0_40px_rgba(232,121,249,0.16)]",
    ctaBtn: "from-fuchsia-300 via-purple-300 to-amber-300",
    ringColor: "border-fuchsia-400/35",
  },
};

function getServiceIcon(id: string) {
  switch (id) {
    case "airport":
      return Plane;
    case "point-to-point":
      return Route;
    case "return-journey":
      return Repeat;
    default:
      return UserCheck;
  }
}

function ServiceMatrixTile({
  node,
  isSelected,
  onSelect,
}: {
  node: ServiceNode;
  isSelected: boolean;
  onSelect: () => void;
}) {
  const tileRef = useRef<HTMLButtonElement | null>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 280, damping: 26 });
  const smoothY = useSpring(mouseY, { stiffness: 280, damping: 26 });

  const style = ACCENT_STYLES[node.accent];
  const spotlight = useMotionTemplate`radial-gradient(280px circle at ${smoothX}px ${smoothY}px, rgba(${style.rgb}, 0.2), transparent 75%)`;
  const Icon = getServiceIcon(node.id);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = tileRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <motion.button
      ref={tileRef}
      type="button"
      onClick={onSelect}
      onMouseMove={handleMouseMove}
      whileHover={{ y: -3, scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      className={`group relative w-full text-left rounded-3xl p-5 sm:p-6 border backdrop-blur-2xl transition-all duration-300 overflow-hidden cursor-pointer ${
        isSelected
          ? style.activeCard
          : "bg-slate-950/80 border-white/10 hover:border-white/25"
      }`}
    >
      <motion.div
        aria-hidden="true"
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      />

      <div className="relative z-10 flex items-start justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div
            className={`w-11 h-11 rounded-2xl border flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:rotate-6 ${style.iconBg}`}
          >
            <Icon size={20} strokeWidth={2.2} />
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="text-[10px] font-mono font-bold tracking-widest text-slate-400">
                {node.code}
              </span>
              <span
                className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${style.badge}`}
              >
                {node.subtitle}
              </span>
            </div>

            <h3 className="text-lg sm:text-xl font-extrabold text-white group-hover:text-amber-100 transition-colors">
              {node.title}
            </h3>

            <p className="text-xs sm:text-sm text-slate-400 mt-1 line-clamp-2 leading-relaxed">
              {node.description}
            </p>
          </div>
        </div>

        <span
          aria-hidden="true"
          className={`w-7 h-7 rounded-full border flex items-center justify-center shrink-0 transition-all ${
            isSelected
              ? `${style.ringColor} bg-white/10 text-white`
              : "border-white/10 text-slate-500 group-hover:text-white"
          }`}
        >
          <ArrowUpRight size={14} />
        </span>
      </div>
    </motion.button>
  );
}

export default function ServicesSection() {
  const [selectedId, setSelectedId] = useState<string>(SERVICE_NODES[0].id);
  const [waLine, setWaLine] = useState<string>(WHATSAPP_PRIMARY);

  const activeNode =
    SERVICE_NODES.find((n) => n.id === selectedId) ?? SERVICE_NODES[0];
  const activeStyle = ACCENT_STYLES[activeNode.accent];
  const ActiveIcon = getServiceIcon(activeNode.id);

  const activeWaUrl = `https://wa.me/${waLine}?text=${encodeURIComponent(
    activeNode.waMessage
  )}`;

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="services"
        aria-labelledby="services-heading"
        className="relative py-20 lg:py-28 px-4 sm:px-6 bg-[#050811] text-white overflow-hidden"
      >
        {/* Cosmic Grid + Rotating Radar Aura */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <motion.div
            animate={{ opacity: [0.12, 0.22, 0.12], scale: [1, 1.08, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-24 left-1/4 w-[28rem] h-[28rem] bg-amber-500/15 rounded-full blur-[150px]"
          />
          <motion.div
            animate={{ opacity: [0.1, 0.2, 0.1], scale: [1.06, 1, 1.06] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-0 right-1/5 w-[30rem] h-[30rem] bg-cyan-400/15 rounded-full blur-[160px]"
          />
          <motion.div
            animate={{ opacity: [0.08, 0.16, 0.08] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[26rem] h-[26rem] bg-fuchsia-500/12 rounded-full blur-[160px]"
          />
          <div
            className="absolute inset-0 opacity-[0.045]"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.45) 1px, transparent 1px)",
              backgroundSize: "52px 52px",
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          {/* Header Row */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: EASE_PREMIUM }}
              className="space-y-2.5"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-400/10 border border-amber-400/25 text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
                <Radar size={13} className="animate-spin" style={{ animationDuration: "10s" }} />
                <span>Choose Your Service</span>
              </div>

              <h2
                id="services-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.08]"
              >
                Pick the ride that{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-cyan-300 to-fuchsia-300">
                  fits your trip.
                </span>
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: 0.08, ease: EASE_PREMIUM }}
              className="max-w-md space-y-3"
            >
              <p className="text-sm text-slate-300 leading-relaxed">
                Airport transfer, round trip, day tour, or driver hire. Pick
                the closest option, send your route, and get a clear price for
                the right car or van.
              </p>

              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs">
                <span className="text-slate-400 font-medium">WhatsApp:</span>
                <button
                  type="button"
                  onClick={() => setWaLine(WHATSAPP_PRIMARY)}
                  className={`px-2.5 py-0.5 rounded-full font-bold transition-all cursor-pointer ${
                    waLine === WHATSAPP_PRIMARY
                      ? "bg-emerald-400/20 text-emerald-300 border border-emerald-400/40"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  071 715 6616
                </button>
                <button
                  type="button"
                  onClick={() => setWaLine(WHATSAPP_SECONDARY)}
                  className={`px-2.5 py-0.5 rounded-full font-bold transition-all cursor-pointer ${
                    waLine === WHATSAPP_SECONDARY
                      ? "bg-emerald-400/20 text-emerald-300 border border-emerald-400/40"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  076 112 2133
                </button>
              </div>
            </motion.div>
          </div>

          {/* SPLIT ORBITAL DECK: INTERACTIVE STAGE (LEFT) + 4 SERVICE NODES (RIGHT) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* LEFT: ACTIVE SERVICE SPOTLIGHT STAGE */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: EASE_PREMIUM }}
              className="lg:col-span-5 lg:sticky lg:top-28"
            >
              <div className="relative rounded-[2rem] bg-gradient-to-br from-slate-900/95 via-slate-950/95 to-[#070f21]/95 backdrop-blur-2xl border border-white/15 p-6 sm:p-8 shadow-[0_28px_80px_rgba(0,0,0,0.75)] overflow-hidden">
                {/* Animated Orbital Rings Behind Stage */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 flex items-center justify-center"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
                    className={`w-64 h-64 rounded-full border border-dashed ${activeStyle.ringColor}`}
                  />
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
                    className="absolute w-44 h-44 rounded-full border border-white/10"
                  />
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeNode.id}
                    initial={{ opacity: 0, y: 14, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -12, scale: 0.98 }}
                    transition={{ duration: 0.32, ease: EASE_PREMIUM }}
                    className="relative z-10 space-y-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border ${activeStyle.badge}`}
                      >
                        <Sparkles size={12} />
                        {activeNode.code}
                      </span>

                      <div
                        className={`w-12 h-12 rounded-2xl border flex items-center justify-center ${activeStyle.iconBg}`}
                      >
                        <ActiveIcon size={22} strokeWidth={2.2} />
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400 mb-1">
                        {activeNode.subtitle}
                      </p>
                      <h3
                        className={`text-2xl sm:text-3xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r ${activeStyle.gradientText}`}
                      >
                        {activeNode.title}
                      </h3>
                    </div>

                    <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                      {activeNode.description}
                    </p>

                    <ul className="space-y-2.5 pt-1">
                      {activeNode.perks.map((perk) => (
                        <li
                          key={perk}
                          className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-200"
                        >
                          <CheckCircle2
                            size={15}
                            className="text-emerald-400 shrink-0"
                          />
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row gap-3">
                      <a
                        href={activeWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex-1 py-3.5 px-5 rounded-2xl font-extrabold text-sm text-slate-950 bg-gradient-to-r ${activeStyle.ctaBtn} hover:brightness-105 shadow-[0_0_25px_rgba(0,0,0,0.45)] flex items-center justify-center gap-2 transition-all`}
                      >
                        <MessageCircle size={17} strokeWidth={2.4} />
                        <span>Get details on WhatsApp</span>
                      </a>

                      <Link
                        href={activeNode.href}
                        className="py-3.5 px-4 rounded-2xl font-bold text-sm text-white bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 inline-flex items-center justify-center gap-1.5 transition-all"
                      >
                        <span>Details</span>
                        <ArrowUpRight size={16} />
                      </Link>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* RIGHT: 4 INTERACTIVE SERVICE NODES */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SERVICE_NODES.map((node) => (
                <ServiceMatrixTile
                  key={node.id}
                  node={node}
                  isSelected={node.id === activeNode.id}
                  onSelect={() => setSelectedId(node.id)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}