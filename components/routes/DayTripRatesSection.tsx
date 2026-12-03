"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import {
  Compass,
  ArrowUpRight,
  MessageCircle,
  Sparkles,
  Flame,
  Zap,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const WHATSAPP_PRIMARY = "94717156616";
const WHATSAPP_SECONDARY = "94761122133";
const EASE_PREMIUM = [0.22, 1, 0.36, 1] as const;

type AccentKey = "amber" | "cyan" | "emerald" | "fuchsia";

interface RouteRate {
  id: string;
  code: string;
  destination: string;
  highlights: string;
  price: string;
  anchorPrice: string;
  badge: string;
  image: string;
  accent: AccentKey;
  popular?: boolean;
}

const DAY_TRIP_RATES: RouteRate[] = [
  {
    id: "kandy-city",
    code: "R01",
    destination: "Kandy Heritage Loop",
    highlights: "Sacred tooth relic, lake drive, hill viewpoints",
    price: "$25",
    anchorPrice: "$35",
    badge: "Most Booked",
    image: "/images/routes/kandy.jpg",
    accent: "amber",
    popular: true,
  },
  {
    id: "pinnawala",
    code: "R02",
    destination: "Pinnawala Sanctuary",
    highlights: "Elephant herd river bath & scenic valley drive",
    price: "$35",
    anchorPrice: "$45",
    badge: "Easy Escape",
    image: "/images/routes/pinnawala.jpg",
    accent: "cyan",
  },
  {
    id: "kitulgala",
    code: "R03",
    destination: "Kitulgala Rapids & Forest",
    highlights: "Kelani river rafting & lush rainforest trails",
    price: "$45",
    anchorPrice: "$58",
    badge: "Adventure",
    image: "/images/routes/kitulgala.jpg",
    accent: "emerald",
  },
  {
    id: "nuwara-eliya",
    code: "R04",
    destination: "Nuwara Eliya Highlands",
    highlights: "Misty tea estates, waterfalls & cool mountain air",
    price: "$50",
    anchorPrice: "$65",
    badge: "Tea Country",
    image: "/images/routes/nuwara-eliya.jpg",
    accent: "fuchsia",
  },
  {
    id: "sigiriya",
    code: "R05",
    destination: "Sigiriya & Dambulla",
    highlights: "Ancient sky fortress & golden cave temples",
    price: "$60",
    anchorPrice: "$78",
    badge: "Cultural Icon",
    image: "/images/routes/sigiriya.jpg",
    accent: "amber",
  },
  {
    id: "polonnaruwa",
    code: "R06",
    destination: "Polonnaruwa Royal Ruins",
    highlights: "Medieval kingdom landmarks & tranquil reservoirs",
    price: "$80",
    anchorPrice: "$100",
    badge: "Full-Day Expedition",
    image: "/images/routes/polonnaruwa.jpg",
    accent: "cyan",
  },
];

const ACCENT_MAP: Record<
  AccentKey,
  {
    priceGradient: string;
    activeBorder: string;
    tagBg: string;
    ctaBg: string;
  }
> = {
  amber: {
    priceGradient: "from-amber-200 via-amber-400 to-orange-400",
    activeBorder: "border-amber-400/60 shadow-[0_0_35px_rgba(251,191,36,0.18)]",
    tagBg: "bg-amber-400/15 text-amber-300 border-amber-400/35",
    ctaBg: "from-amber-300 via-amber-400 to-orange-400",
  },
  cyan: {
    priceGradient: "from-cyan-200 via-cyan-400 to-sky-400",
    activeBorder: "border-cyan-400/60 shadow-[0_0_35px_rgba(34,211,238,0.18)]",
    tagBg: "bg-cyan-400/15 text-cyan-300 border-cyan-400/35",
    ctaBg: "from-cyan-300 via-sky-400 to-amber-300",
  },
  emerald: {
    priceGradient: "from-emerald-200 via-emerald-400 to-teal-300",
    activeBorder:
      "border-emerald-400/60 shadow-[0_0_35px_rgba(52,211,153,0.18)]",
    tagBg: "bg-emerald-400/15 text-emerald-300 border-emerald-400/35",
    ctaBg: "from-emerald-300 via-teal-300 to-cyan-300",
  },
  fuchsia: {
    priceGradient: "from-fuchsia-200 via-purple-300 to-amber-200",
    activeBorder:
      "border-fuchsia-400/60 shadow-[0_0_35px_rgba(232,121,249,0.18)]",
    tagBg: "bg-fuchsia-400/15 text-fuchsia-300 border-fuchsia-400/35",
    ctaBg: "from-fuchsia-300 via-purple-300 to-amber-300",
  },
};

export default function DayTripRatesSection() {
  const [selectedId, setSelectedId] = useState<string>(DAY_TRIP_RATES[0].id);
  const [waLine, setWaLine] = useState<string>(WHATSAPP_PRIMARY);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  const activeRoute =
    DAY_TRIP_RATES.find((r) => r.id === selectedId) ?? DAY_TRIP_RATES[0];
  const activeIndex = DAY_TRIP_RATES.findIndex((r) => r.id === activeRoute.id);
  const activeTheme = ACCENT_MAP[activeRoute.accent];

  const handleStep = (delta: number) => {
    const nextIdx =
      (activeIndex + delta + DAY_TRIP_RATES.length) % DAY_TRIP_RATES.length;
    setSelectedId(DAY_TRIP_RATES[nextIdx].id);
  };

  const selectedWaUrl = `https://wa.me/${waLine}?text=${encodeURIComponent(
    `Hello TAXI 4 YOU! I'd like to lock in a fixed quote for "${activeRoute.destination}" (guide fare from ${activeRoute.price} per vehicle).`
  )}`;

  const customTripUrl = `https://wa.me/${waLine}?text=${encodeURIComponent(
    "Hello TAXI 4 YOU! I'm planning a multi-stop day trip from Kandy and want a guaranteed fixed quote for my dates, stops, and vehicle."
  )}`;

  const slidingPlaces = [...DAY_TRIP_RATES, ...DAY_TRIP_RATES];

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="routes"
        aria-labelledby="routes-heading"
        className="relative py-20 lg:py-28 px-4 sm:px-6 bg-[#050811] text-white overflow-hidden"
      >
        <div className="absolute inset-0 z-0 pointer-events-none">
          <motion.div
            animate={{ opacity: [0.14, 0.24, 0.14], scale: [1, 1.08, 1] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-20 left-1/4 w-[28rem] h-[28rem] bg-amber-400/15 rounded-full blur-[150px]"
          />
          <motion.div
            animate={{ opacity: [0.12, 0.22, 0.12], scale: [1.06, 1, 1.06] }}
            transition={{ duration: 8.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-0 right-1/5 w-[30rem] h-[30rem] bg-cyan-400/15 rounded-full blur-[160px]"
          />
          <motion.div
            animate={{ opacity: [0.09, 0.18, 0.09] }}
            transition={{ duration: 9.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[26rem] h-[26rem] bg-fuchsia-500/15 rounded-full blur-[160px]"
          />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-400/12 border border-amber-400/30 text-xs font-extrabold uppercase tracking-[0.2em] text-amber-300">
                <Compass size={13} />
                <span>Kandy Departures</span>
              </div>
              <h2
                id="routes-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.08]"
              >
                Transparent{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-cyan-300 to-fuchsia-300">
                  day-trip rates
                </span>{" "}
                from Kandy.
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

              <div className="inline-flex items-center gap-1 ml-1">
                <button
                  type="button"
                  onClick={() => handleStep(-1)}
                  aria-label="Previous place"
                  className="w-8 h-8 rounded-full bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 flex items-center justify-center text-slate-200 transition-colors cursor-pointer"
                >
                  <ChevronLeft size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => handleStep(1)}
                  aria-label="Next place"
                  className="w-8 h-8 rounded-full bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 flex items-center justify-center text-slate-200 transition-colors cursor-pointer"
                >
                  <ChevronRight size={15} />
                </button>
              </div>
            </div>
          </div>

          {/* X-AXIS AUTO-SLIDING PLACE PILLS WITH CLEAR BACKDROP IMAGE */}
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="relative overflow-hidden py-1 [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]"
          >
            <motion.div
              animate={isPaused ? undefined : { x: ["0%", "-50%"] }}
              transition={{
                repeat: Infinity,
                repeatType: "loop",
                duration: 24,
                ease: "linear",
              }}
              className="flex w-max gap-3"
            >
              {slidingPlaces.map((route, idx) => {
                const isActive = route.id === activeRoute.id;
                const t = ACCENT_MAP[route.accent];

                return (
                  <motion.button
                    key={`${route.id}-${idx}`}
                    type="button"
                    onClick={() => setSelectedId(route.id)}
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.97 }}
                    className={`group relative w-[205px] sm:w-[225px] shrink-0 text-left rounded-2xl p-4 border backdrop-blur-xl transition-all duration-300 cursor-pointer overflow-hidden ${
                      isActive
                        ? `bg-slate-900/95 ${t.activeBorder}`
                        : "bg-slate-950/75 border-white/10 hover:border-white/25"
                    }`}
                  >
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 z-0 pointer-events-none"
                    >
                      <img
                        src={route.image}
                        alt=""
                        className="w-full h-full object-cover object-center opacity-55 group-hover:opacity-75 group-hover:scale-105 transition-all duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050811] via-[#050811]/65 to-[#050811]/35" />
                    </div>

                    <div className="relative z-10 flex items-center justify-between gap-1 mb-2">
                      <span className="text-[10px] font-mono font-bold text-slate-300">
                        {route.code}
                      </span>
                      {route.popular && (
                        <span className="inline-flex items-center gap-0.5 text-[9px] font-black uppercase px-1.5 py-0.5 rounded-full bg-amber-400/25 text-amber-200 border border-amber-400/35">
                          <Flame size={9} /> Hot
                        </span>
                      )}
                    </div>

                    <p className="relative z-10 text-xs sm:text-sm font-extrabold text-white line-clamp-1 mb-2">
                      {route.destination}
                    </p>

                    <div className="relative z-10 flex items-baseline justify-between gap-1">
                      <span className="text-[10px] line-through text-slate-400">
                        {route.anchorPrice}
                      </span>
                      <span
                        className={`text-lg font-black text-transparent bg-clip-text bg-gradient-to-r ${t.priceGradient}`}
                      >
                        {route.price}
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </motion.div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeRoute.id}
              initial={{ opacity: 0, x: 24, scale: 0.985 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -24, scale: 0.985 }}
              transition={{ duration: 0.35, ease: EASE_PREMIUM }}
              className={`relative rounded-[2rem] bg-slate-950 backdrop-blur-2xl border p-6 sm:p-8 overflow-hidden transition-colors ${activeTheme.activeBorder}`}
            >
              {/* Clear Destination Background Image + Readable Gradient Scrim */}
              <div
                aria-hidden="true"
                className="absolute inset-0 z-0 pointer-events-none"
              >
                <img
                  src={activeRoute.image}
                  alt={activeRoute.destination}
                  className="w-full h-full object-cover object-center opacity-60 scale-[1.01]"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#050811]/92 via-[#050811]/72 to-[#050811]/35" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050811]/85 via-transparent to-[#050811]/45" />
              </div>

              <motion.div
                initial={{ rotate: 4, scale: 0.92 }}
                animate={{ rotate: 3, scale: 1 }}
                className={`relative z-10 hidden sm:flex flex-col items-end justify-center px-5 py-3 rounded-2xl bg-gradient-to-r ${activeTheme.ctaBg} text-slate-950 shadow-[0_12px_35px_rgba(0,0,0,0.5)] sm:absolute sm:top-6 sm:right-6`}
              >
                <span className="text-[10px] font-black uppercase tracking-widest opacity-80">
                  From {activeRoute.anchorPrice} • Whole Vehicle
                </span>
                <span className="text-3xl font-black leading-none tracking-tight">
                  {activeRoute.price}
                </span>
              </motion.div>

              <div className="relative z-10 space-y-4 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider border backdrop-blur-md ${activeTheme.tagBg}`}
                  >
                    <Zap size={12} />
                    {activeRoute.badge}
                  </span>
                  <span className="text-xs font-mono text-slate-200">
                    {activeRoute.code} • USD per vehicle (not per seat)
                  </span>
                </div>

                <h3
                  className={`text-2xl sm:text-4xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r ${activeTheme.priceGradient}`}
                >
                  {activeRoute.destination}
                </h3>

                <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
                  {activeRoute.highlights}. Clear starting fares so you know what
                  to expect upfront—never a meter shock at drop-off. Visiting
                  multiple stops in one day? Send your route and get a confirmed
                  fare for your exact dates, stops, and vehicle.
                </p>

                <div className="sm:hidden flex items-baseline gap-2 pt-1">
                  <span className="text-xs line-through text-slate-400">
                    {activeRoute.anchorPrice}
                  </span>
                  <span
                    className={`text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r ${activeTheme.priceGradient}`}
                  >
                    {activeRoute.price}
                  </span>
                  <span className="text-xs text-slate-300">per vehicle</span>
                </div>

                <div className="pt-3 flex flex-wrap items-center gap-3">
                  <a
                    href={selectedWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 py-3.5 px-6 rounded-2xl font-black text-sm text-slate-950 bg-gradient-to-r ${activeTheme.ctaBg} hover:brightness-105 shadow-[0_0_28px_rgba(0,0,0,0.45)] transition-all`}
                  >
                    <MessageCircle size={17} strokeWidth={2.4} />
                    <span>Lock {activeRoute.price} Rate on WhatsApp</span>
                    <ArrowUpRight size={17} strokeWidth={2.5} />
                  </a>

                  <a
                    href={customTripUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 py-3.5 px-5 rounded-2xl font-bold text-sm text-white bg-slate-950/75 hover:bg-slate-900/90 backdrop-blur-md border border-white/20 transition-all"
                  >
                    <Sparkles size={16} className="text-amber-300" />
                    <span>Custom Multi-Stop Fare</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </MotionConfig>
  );
}