"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useSpring,
  useMotionTemplate,
  MotionConfig,
} from "framer-motion";
import {
  MessageCircle,
  UserCheck,
  Star,
  ArrowUpRight,
  Sparkles,
  ShieldCheck,
  Camera,
  CarFront,
  Waves,
} from "lucide-react";

const WHATSAPP_PRIMARY = "94717156616";
const WHATSAPP_SECONDARY = "94761122133";
const EASE_PREMIUM = [0.22, 1, 0.36, 1] as const;

const LAKE_DRIVER_IMAGE = "/images/driver/driver-lake.jpg";

export default function DriverFleetSection() {
  const [waLine, setWaLine] = useState<string>(WHATSAPP_PRIMARY);

  const sectionCardRef = useRef<HTMLDivElement | null>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 260, damping: 28 });
  const smoothY = useSpring(mouseY, { stiffness: 260, damping: 28 });

  const spotlight = useMotionTemplate`radial-gradient(400px circle at ${smoothX}px ${smoothY}px, rgba(34, 211, 238, 0.14), rgba(251, 191, 36, 0.08) 45%, transparent 75%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = sectionCardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const whatsappQuoteUrl = `https://wa.me/${waLine}?text=${encodeURIComponent(
    "Hello TAXI 4 YOU! I'd like to get a fixed quote with a dedicated local driver and clean AC vehicle for my Sri Lanka trip."
  )}`;

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="driver-fleet"
        aria-labelledby="driver-fleet-heading"
        className="relative py-20 lg:py-28 px-4 sm:px-6 bg-[#050811] text-white overflow-hidden"
      >
        {/* Multi-Accent Neon Backdrop */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <motion.div
            animate={{ opacity: [0.13, 0.22, 0.13], scale: [1, 1.07, 1] }}
            transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-24 left-1/4 w-[28rem] h-[28rem] bg-cyan-400/15 rounded-full blur-[150px]"
          />
          <motion.div
            animate={{ opacity: [0.12, 0.22, 0.12], scale: [1.06, 1, 1.06] }}
            transition={{ duration: 8.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-0 right-1/4 w-[30rem] h-[30rem] bg-amber-400/15 rounded-full blur-[160px]"
          />
          <motion.div
            animate={{ opacity: [0.09, 0.17, 0.09] }}
            transition={{ duration: 9.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[26rem] h-[26rem] bg-fuchsia-500/12 rounded-full blur-[160px]"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <motion.div
            ref={sectionCardRef}
            onMouseMove={handleMouseMove}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: EASE_PREMIUM }}
            className="group relative rounded-[2.25rem] bg-gradient-to-br from-slate-900/90 via-slate-950/95 to-[#081224]/95 backdrop-blur-2xl border border-white/15 p-6 sm:p-8 lg:p-10 shadow-[0_28px_85px_rgba(0,0,0,0.75)] overflow-hidden"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-10 right-10 h-[2px] bg-gradient-to-r from-cyan-300 via-amber-300 to-fuchsia-400 opacity-75"
            />

            <motion.div
              aria-hidden="true"
              style={{ background: spotlight }}
              className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* LEFT: SINGLE LAKE DRIVER & CAR SHOWCASE */}
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, ease: EASE_PREMIUM }}
                className="lg:col-span-5 relative aspect-[4/5] rounded-[1.75rem] overflow-hidden border border-cyan-400/35 shadow-[0_24px_65px_rgba(0,0,0,0.75)]"
              >
                <img
                  src={LAKE_DRIVER_IMAGE}
                  alt="TAXI 4 YOU driver beside an air-conditioned car overlooking the lake"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#050811] via-[#050811]/25 to-transparent" />

                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-cyan-400/20 text-cyan-200 border border-cyan-400/40 backdrop-blur-md">
                    <Waves size={12} />
                    <span>Kandy Lakefront</span>
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-slate-950/85 backdrop-blur-md border border-white/15 p-4">
                  <p className="text-xs font-extrabold text-amber-300 uppercase tracking-wider mb-0.5">
                    Your Chauffeur & Private Car
                  </p>
                  <p className="text-xs sm:text-sm text-slate-200 leading-snug">
                    Clean air-conditioned cabin, polite local driver, and steady
                    guidance from pickup to drop-off.
                  </p>
                </div>
              </motion.div>

              {/* RIGHT: EDITORIAL COPY, PERKS & ACTION BUTTONS */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-amber-400/15 via-cyan-400/15 to-fuchsia-400/15 border border-amber-400/30 text-xs font-extrabold uppercase tracking-[0.2em] text-amber-300">
                  <CarFront size={14} className="text-cyan-300" />
                  <span>Same Chauffeur All The Way</span>
                </div>

                <h2
                  id="driver-fleet-heading"
                  className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.08]"
                >
                  One reliable{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-amber-300 to-fuchsia-300">
                    local driver,
                  </span>{" "}
                  every mile of the journey.
                </h2>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                  Every booking pairs you with a friendly, English-speaking Sri
                  Lankan driver and a neat, air-conditioned vehicle. They know
                  the island roads, highlight great viewpoint stops, and stay
                  with you from start to finish.
                </p>

                <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-400/12 border border-emerald-400/30 text-emerald-300">
                    <ShieldCheck size={14} />
                    Clean AC Car
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-400/12 border border-amber-400/30 text-amber-300">
                    <Camera size={14} />
                    Best Photo Stops
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-fuchsia-400/12 border border-fuchsia-400/30 text-fuchsia-300">
                    <Sparkles size={14} />
                    Start-to-Finish Care
                  </span>
                </div>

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

                {/* CTA Buttons */}
                <div className="pt-1 flex flex-wrap items-center gap-3">
                  <a
                    href={whatsappQuoteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 py-3.5 px-6 rounded-full font-black text-sm text-slate-950 bg-gradient-to-r from-cyan-300 via-emerald-300 to-amber-300 hover:brightness-105 shadow-[0_0_30px_rgba(34,211,238,0.28)] transition-all"
                  >
                    <MessageCircle size={17} strokeWidth={2.4} />
                    <span>Get a price on WhatsApp</span>
                    <ArrowUpRight size={17} strokeWidth={2.5} />
                  </a>

                  <Link
                    href="/car-driver"
                    className="inline-flex items-center gap-2 py-3.5 px-5 rounded-full font-bold text-sm text-white bg-cyan-400/12 hover:bg-cyan-400/20 border border-cyan-400/35 transition-all"
                  >
                    <UserCheck size={16} className="text-cyan-300" />
                    <span>Meet your driver</span>
                  </Link>

                  <Link
                    href="/reviews"
                    className="inline-flex items-center gap-2 py-3.5 px-5 rounded-full font-bold text-sm text-amber-200 bg-fuchsia-500/12 hover:bg-fuchsia-500/20 border border-fuchsia-400/35 transition-all"
                  >
                    <Star size={15} className="text-amber-300 fill-amber-300" />
                    <span>Read traveler reviews</span>
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}