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
  Plane,
  ArrowRight,
  ArrowDown,
  MessageCircle,
  Sparkles,
  Navigation,
  ShieldCheck,
} from "lucide-react";

const WHATSAPP_PRIMARY = "94717156616";
const WHATSAPP_SECONDARY = "94761122133";
const EASE_PREMIUM = [0.22, 1, 0.36, 1] as const;

type TransferCategory = "all" | "airport" | "hills" | "coast";
type AccentKey = "amber" | "cyan" | "emerald" | "fuchsia";

interface TransferRoute {
  id: string;
  from: string;
  to: string;
  label: string;
  category: Exclude<TransferCategory, "all">;
  accent: AccentKey;
}

const TRANSFER_ROUTES: TransferRoute[] = [
  {
    id: "bia-kandy",
    from: "Colombo Airport",
    to: "Kandy",
    label: "BIA Arrival / Drop",
    category: "airport",
    accent: "amber",
  },
  {
    id: "bia-ella",
    from: "Colombo Airport",
    to: "Ella",
    label: "Direct Long Transfer",
    category: "airport",
    accent: "cyan",
  },
  {
    id: "kandy-sigiriya",
    from: "Kandy",
    to: "Sigiriya",
    label: "Cultural Triangle",
    category: "hills",
    accent: "emerald",
  },
  {
    id: "kandy-nuwara-eliya",
    from: "Kandy",
    to: "Nuwara Eliya",
    label: "Tea Country Drive",
    category: "hills",
    accent: "fuchsia",
  },
  {
    id: "kandy-ella",
    from: "Kandy",
    to: "Ella",
    label: "Scenic Highlands",
    category: "hills",
    accent: "amber",
  },
  {
    id: "kandy-mirissa",
    from: "Kandy",
    to: "Mirissa",
    label: "South Coast Run",
    category: "coast",
    accent: "cyan",
  },
  {
    id: "ella-yala",
    from: "Ella",
    to: "Yala",
    label: "Safari Gateway",
    category: "coast",
    accent: "emerald",
  },
  {
    id: "colombo-galle",
    from: "Colombo",
    to: "Galle",
    label: "Southern Expressway",
    category: "coast",
    accent: "fuchsia",
  },
];

const ACCENT_MAP: Record<
  AccentKey,
  {
    rgb: string;
    badge: string;
    borderHover: string;
    arrowText: string;
    topLine: string;
  }
> = {
  amber: {
    rgb: "251, 191, 36",
    badge: "bg-amber-400/15 text-amber-300 border-amber-400/35",
    borderHover: "hover:border-amber-400/55",
    arrowText: "text-amber-300",
    topLine: "from-amber-400 via-orange-400 to-transparent",
  },
  cyan: {
    rgb: "34, 211, 238",
    badge: "bg-cyan-400/15 text-cyan-300 border-cyan-400/35",
    borderHover: "hover:border-cyan-400/55",
    arrowText: "text-cyan-300",
    topLine: "from-cyan-300 via-sky-400 to-transparent",
  },
  emerald: {
    rgb: "52, 211, 153",
    badge: "bg-emerald-400/15 text-emerald-300 border-emerald-400/35",
    borderHover: "hover:border-emerald-400/55",
    arrowText: "text-emerald-300",
    topLine: "from-emerald-400 via-teal-300 to-transparent",
  },
  fuchsia: {
    rgb: "232, 121, 249",
    badge: "bg-fuchsia-400/15 text-fuchsia-300 border-fuchsia-400/35",
    borderHover: "hover:border-fuchsia-400/55",
    arrowText: "text-fuchsia-300",
    topLine: "from-fuchsia-400 via-purple-400 to-transparent",
  },
};

function TransferRouteCard({
  route,
  index,
  waUrl,
}: {
  route: TransferRoute;
  index: number;
  waUrl: string;
}) {
  const cardRef = useRef<HTMLAnchorElement | null>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 280, damping: 28 });
  const smoothY = useSpring(mouseY, { stiffness: 280, damping: 28 });

  const style = ACCENT_MAP[route.accent];
  const spotlight = useMotionTemplate`radial-gradient(260px circle at ${smoothX}px ${smoothY}px, rgba(${style.rgb}, 0.2), transparent 75%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <motion.a
      ref={cardRef}
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.5,
        delay: index * 0.05,
        ease: EASE_PREMIUM,
      }}
      whileHover={{ y: -4 }}
      className={`group relative rounded-2xl bg-slate-950/85 backdrop-blur-xl border border-white/10 ${style.borderHover} p-5 flex flex-col justify-between gap-4 overflow-hidden transition-colors duration-300 shadow-[0_14px_38px_rgba(0,0,0,0.55)]`}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 left-5 right-5 h-[2px] opacity-55 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r ${style.topLine}`}
      />

      <motion.div
        aria-hidden="true"
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      />

      <div className="relative z-10 flex items-center justify-between gap-2">
        <span
          className={`inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${style.badge}`}
        >
          {route.category === "airport" ? (
            <Plane size={11} />
          ) : (
            <Navigation size={11} />
          )}
          {route.label}
        </span>
      </div>

      <div className="relative z-10 space-y-1">
        <div className="text-sm sm:text-base font-extrabold text-white group-hover:text-amber-100 transition-colors leading-snug">
          {route.from}
        </div>
        <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400">
          <ArrowDown
            size={13}
            className={`${style.arrowText} shrink-0 transition-transform duration-200 group-hover:translate-y-0.5`}
          />
          <span className="text-sm sm:text-base font-extrabold text-white group-hover:text-amber-100 transition-colors leading-snug">
            {route.to}
          </span>
        </div>
        <p className="text-[11px] text-slate-400 pt-1">
          Private AC car or van • Fixed rate
        </p>
      </div>

      <div className="relative z-10 pt-3 border-t border-white/[0.08] flex items-center justify-between">
        <span
          className={`inline-flex items-center gap-1 text-xs font-extrabold ${style.arrowText}`}
        >
          <span>Get a price</span>
          <ArrowRight
            size={14}
            className="transition-transform duration-200 group-hover:translate-x-1"
          />
        </span>
      </div>
    </motion.a>
  );
}

const FILTER_TABS: { key: TransferCategory; label: string }[] = [
  { key: "all", label: "All Transfers" },
  { key: "airport", label: "Airport (BIA)" },
  { key: "hills", label: "Hills & Cultural" },
  { key: "coast", label: "Coast & Safari" },
];

export default function AirportCityTransfersSection() {
  const [waLine, setWaLine] = useState<string>(WHATSAPP_PRIMARY);
  const [activeTab, setActiveTab] = useState<TransferCategory>("all");

  const visibleRoutes =
    activeTab === "all"
      ? TRANSFER_ROUTES
      : TRANSFER_ROUTES.filter((r) => r.category === activeTab);

  const getRouteWaUrl = (route: TransferRoute) => {
    const msg = `Hello TAXI 4 YOU! I'd like a fixed transfer price for "${route.from} -> ${route.to}" (${route.label}).`;
    return `https://wa.me/${waLine}?text=${encodeURIComponent(msg)}`;
  };

  const customRouteWaUrl = `https://wa.me/${waLine}?text=${encodeURIComponent(
    "Hello TAXI 4 YOU! I'd like a fixed price for a custom airport or city-to-city transfer in Sri Lanka."
  )}`;

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="transfers"
        aria-labelledby="transfers-heading"
        className="relative py-20 lg:py-24 px-4 sm:px-6 bg-[#050811] text-white overflow-hidden"
      >
        <div className="absolute inset-0 z-0 pointer-events-none">
          <motion.div
            animate={{ opacity: [0.1, 0.18, 0.1], scale: [1, 1.06, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-12 left-1/4 w-[26rem] h-[26rem] bg-cyan-400/15 rounded-full blur-[150px]"
          />
          <motion.div
            animate={{ opacity: [0.1, 0.18, 0.1], scale: [1.05, 1, 1.05] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-10 right-1/4 w-[26rem] h-[26rem] bg-amber-400/15 rounded-full blur-[150px]"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/25 text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
                <Sparkles size={13} />
                <span>Direct Connections</span>
              </div>
              <h2
                id="transfers-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.1]"
              >
                Airport and{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-cyan-300 to-fuchsia-300">
                  city-to-city transfers
                </span>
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

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {FILTER_TABS.map((tab) => {
                const active = activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveTab(tab.key)}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                      active
                        ? "bg-gradient-to-r from-amber-300 via-amber-400 to-cyan-300 text-slate-950 border-transparent shadow-[0_0_20px_rgba(251,191,36,0.25)]"
                        : "bg-slate-950/80 text-slate-300 border-white/10 hover:border-white/25 hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-emerald-400 shrink-0" />
                Door-to-door private ride
              </span>
              <a
                href={customRouteWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-bold text-amber-300 hover:text-amber-200 transition-colors"
              >
                <MessageCircle size={14} />
                <span>Need another route?</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {visibleRoutes.map((route, idx) => (
              <TransferRouteCard
                key={route.id}
                route={route}
                index={idx}
                waUrl={getRouteWaUrl(route)}
              />
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}