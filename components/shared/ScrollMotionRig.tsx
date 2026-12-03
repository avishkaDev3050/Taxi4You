"use client";

import React from "react";
import { motion, useScroll, useSpring, MotionConfig } from "framer-motion";

const SECTION_STOPS = [
  { id: "routes", label: "Routes" },
  { id: "transfers", label: "Transfers" },
  { id: "fleet", label: "Fleet" },
  { id: "how-it-works", label: "3-Step" },
  { id: "about", label: "About" },
];

export default function ScrollMotionRig() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  const handleJump = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[3px] z-50 pointer-events-none bg-white/[0.04]"
      >
        <motion.div
          style={{ scaleX: smoothProgress, transformOrigin: "0% 50%" }}
          className="h-full w-full bg-gradient-to-r from-amber-300 via-cyan-300 to-fuchsia-400 shadow-[0_0_16px_rgba(34,211,238,0.65)]"
        />
      </div>

      <nav
        aria-label="Section quick jump"
        className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col gap-2 rounded-2xl bg-slate-950/85 backdrop-blur-2xl border border-white/15 p-2 shadow-[0_18px_48px_rgba(0,0,0,0.7)]"
      >
        {SECTION_STOPS.map((stop) => (
          <a
            key={stop.id}
            href={`#${stop.id}`}
            onClick={(e) => handleJump(e, stop.id)}
            className="px-2.5 py-1.5 rounded-xl text-[11px] font-extrabold uppercase tracking-wider text-slate-300 hover:text-slate-950 hover:bg-gradient-to-r hover:from-amber-300 hover:to-cyan-300 transition-all"
          >
            {stop.label}
          </a>
        ))}
      </nav>
    </MotionConfig>
  );
}