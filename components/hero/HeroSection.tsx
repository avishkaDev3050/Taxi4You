"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Star,
  MapPin,
  Calendar,
  Users,
  Briefcase,
  Waves,
  CarFront,
  MessageCircle,
  ArrowRight,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Film,
  Image as ImageIcon,
  Navigation,
  ChevronRight,
  Route,
  Loader2,
} from "lucide-react";

const WHATSAPP_PRIMARY = "94717156616";
const WHATSAPP_SECONDARY = "94761122133";
const LKR_PER_USD = 332.6;
const EASE_PREMIUM = [0.22, 1, 0.36, 1] as const;

const BACKGROUND_POSTER = "/images/hero-poster.jpg";
const SHOWCASE_VIDEO = "/videos/hero-drive.mp4";
const SHOWCASE_IMAGE = "/images/hero-poster.jpg";

interface VehicleOption {
  id: string;
  name: string;
  capacityLabel: string;
  maxPassengers: number;
  rateLkrPerKm: number;
}

const VEHICLES: VehicleOption[] = [
  {
    id: "mini-car",
    name: "Mini Car",
    capacityLabel: "Up to 3 pax",
    maxPassengers: 3,
    rateLkrPerKm: 155,
  },
  {
    id: "sedan",
    name: "Sedan",
    capacityLabel: "Up to 4 pax",
    maxPassengers: 4,
    rateLkrPerKm: 185,
  },
  {
    id: "suv",
    name: "SUV",
    capacityLabel: "Up to 4 pax",
    maxPassengers: 4,
    rateLkrPerKm: 230,
  },
  {
    id: "mini-van",
    name: "Mini Van",
    capacityLabel: "Up to 6 pax",
    maxPassengers: 6,
    rateLkrPerKm: 220,
  },
  {
    id: "mini-bus",
    name: "Mini Bus",
    capacityLabel: "Up to 9 pax",
    maxPassengers: 9,
    rateLkrPerKm: 270,
  },
  {
    id: "bus",
    name: "Bus",
    capacityLabel: "10+ pax",
    maxPassengers: 14,
    rateLkrPerKm: 290,
  },
  {
    id: "coach",
    name: "Coach",
    capacityLabel: "15+ pax",
    maxPassengers: 35,
    rateLkrPerKm: 340,
  },
];

interface RouteEstimate {
  km: number;
  durationText: string;
  resolvedOrigin: string;
  resolvedDestination: string;
}

function getRecommendedVehicleId(pax: number): string {
  if (pax <= 3) return "mini-car";
  if (pax <= 4) return "sedan";
  if (pax <= 6) return "mini-van";
  if (pax <= 9) return "mini-bus";
  if (pax <= 14) return "bus";
  return "coach";
}

export default function HeroSection() {
  const showcaseVideoRef = useRef<HTMLVideoElement | null>(null);

  const [tripType, setTripType] = useState<"one-way" | "round-trip">("one-way");
  const [currency, setCurrency] = useState<"USD" | "LKR">("USD");
  const [selectedVehicleId, setSelectedVehicleId] =
    useState<string>("mini-car");
  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");
  const [date, setDate] = useState("");
  const [passengers, setPassengers] = useState("2");
  const [bags, setBags] = useState("2");
  const [surfboards, setSurfboards] = useState("0");
  const [waLine, setWaLine] = useState<string>(WHATSAPP_PRIMARY);

  const [routeEstimate, setRouteEstimate] = useState<RouteEstimate | null>(
    null
  );
  const [isCalculating, setIsCalculating] = useState(false);
  const [routeError, setRouteError] = useState<string | null>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [showcaseMode, setShowcaseMode] = useState<"video" | "image">("video");

  const activeVehicle =
    VEHICLES.find((v) => v.id === selectedVehicleId) ?? VEHICLES[0];

  useEffect(() => {
    const cleanPickup = pickup.trim();
    const cleanDropoff = dropoff.trim();

    if (cleanPickup.length < 3 || cleanDropoff.length < 3) {
      setRouteEstimate(null);
      setRouteError(null);
      setIsCalculating(false);
      return;
    }

    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      try {
        setIsCalculating(true);
        setRouteError(null);

        const params = new URLSearchParams({
          pickup: cleanPickup,
          dropoff: cleanDropoff,
        });

        const res = await fetch(`/api/distance?${params.toString()}`, {
          signal: controller.signal,
        });
        const data = await res.json();

        if (!res.ok) {
          setRouteEstimate(null);
          setRouteError(data?.error ?? "Unable to calculate distance");
          return;
        }

        setRouteEstimate({
          km: data.km,
          durationText: data.durationText,
          resolvedOrigin: data.resolvedOrigin,
          resolvedDestination: data.resolvedDestination,
        });
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          setRouteEstimate(null);
          setRouteError("Could not calculate route distance");
        }
      } finally {
        setIsCalculating(false);
      }
    }, 650);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [pickup, dropoff]);

  const handlePassengersChange = (value: string) => {
    setPassengers(value);
    const parsed = Number(value);
    if (!Number.isNaN(parsed) && parsed >= 1) {
      const current =
        VEHICLES.find((v) => v.id === selectedVehicleId) ?? VEHICLES[0];
      if (parsed > current.maxPassengers) {
        setSelectedVehicleId(getRecommendedVehicleId(parsed));
      }
    }
  };

  const multiplier = tripType === "round-trip" ? 2 : 1;
  const totalKm = routeEstimate
    ? Number((routeEstimate.km * multiplier).toFixed(1))
    : null;

  const totalPriceLkr =
    totalKm !== null ? Math.round(totalKm * activeVehicle.rateLkrPerKm) : null;
  const totalPriceUsd =
    totalPriceLkr !== null ? Math.round(totalPriceLkr / LKR_PER_USD) : null;

  const ratePerKmDisplay =
    currency === "USD"
      ? `$${(activeVehicle.rateLkrPerKm / LKR_PER_USD).toFixed(2)}/km`
      : `LKR ${activeVehicle.rateLkrPerKm}/km`;

  const formattedTotalPrice =
    totalPriceLkr !== null && totalPriceUsd !== null
      ? currency === "USD"
        ? `$${totalPriceUsd.toLocaleString()}`
        : `LKR ${totalPriceLkr.toLocaleString()}`
      : null;

  const togglePlay = () => {
    const vid = showcaseVideoRef.current;
    if (!vid) return;
    if (vid.paused) {
      void vid.play();
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const vid = showcaseVideoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  const handleQuickQuote = (e: React.FormEvent) => {
    e.preventDefault();

    const priceLine =
      totalKm !== null &&
      totalPriceUsd !== null &&
      totalPriceLkr !== null &&
      formattedTotalPrice !== null
        ? `• Estimated Price: ${formattedTotalPrice} (${
            currency === "USD"
              ? `LKR ${totalPriceLkr.toLocaleString()}`
              : `$${totalPriceUsd.toLocaleString()}`
          } | ${totalKm} km @ LKR ${activeVehicle.rateLkrPerKm}/km${
            routeEstimate?.durationText ? `, ~${routeEstimate.durationText}` : ""
          })`
        : `• Rate: ${ratePerKmDisplay} (LKR ${activeVehicle.rateLkrPerKm}/km)`;

    const lines = [
      "Hello TAXI 4 YOU! I'd like to book this ride:",
      `• Vehicle: ${activeVehicle.name} (${activeVehicle.capacityLabel})`,
      `• Trip Type: ${tripType === "one-way" ? "One Way" : "Round Trip"}`,
      `• Pickup: ${pickup || "Not specified"}`,
      `• Drop-off: ${dropoff || "Not specified"}`,
      priceLine,
      `• Date: ${date || "Flexible"}`,
      `• Passengers: ${passengers}`,
      `• Bags: ${bags}`,
      `• Surfboards: ${surfboards}`,
    ];
    const url = `https://wa.me/${waLine}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="hero"
      aria-label="TAXI 4 YOU Hero"
      className="relative min-h-screen flex items-center pt-28 pb-16 lg:pt-32 lg:pb-24 px-4 sm:px-6 bg-[#050811] text-white overflow-hidden"
    >
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        <Image
          src={BACKGROUND_POSTER}
          alt="Luxury private SUV along Sri Lanka coastal road"
          fill
          priority
          quality={85}
          className="object-cover object-center opacity-50 scale-[1.015]"
          sizes="100vw"
        />
        <div className="absolute bottom-12 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[130px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE_PREMIUM }}
          className="lg:col-span-7 space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.06] border border-white/10 backdrop-blur-md text-xs sm:text-sm text-slate-200">
            <Star size={14} className="text-amber-400 fill-amber-400" />
            <span className="font-semibold text-white">5.0 Rating</span>
            <span className="text-slate-500">•</span>
            <span className="text-slate-300">
              Private Chauffeur & Airport Transfers in Sri Lanka
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.07]">
            Book a trusted{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-orange-400">
              private driver
            </span>{" "}
            in Sri Lanka.
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Your own air-conditioned vehicle and experienced driver at a{" "}
            <span className="text-white font-semibold">
              fixed price agreed on WhatsApp
            </span>{" "}
            before you travel. No advance deposit, free waiting time, and the
            same reliable driver for airport pickups, day trips, and multi-day
            tours.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={`https://wa.me/${WHATSAPP_PRIMARY}?text=${encodeURIComponent(
                "Hello TAXI 4 YOU! I'd like to get a price quote."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full font-bold text-sm text-slate-950 bg-gradient-to-r from-emerald-400 to-emerald-500 hover:from-emerald-300 hover:to-emerald-400 shadow-[0_0_28px_rgba(16,185,129,0.35)] transition-all"
            >
              <MessageCircle size={17} strokeWidth={2.4} />
              <span>WhatsApp 071 715 6616</span>
              <ArrowRight size={16} />
            </a>

            <a
              href={`https://wa.me/${WHATSAPP_SECONDARY}?text=${encodeURIComponent(
                "Hello TAXI 4 YOU! I'd like to get a price quote."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full font-bold text-sm text-emerald-300 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-400/30 backdrop-blur-md transition-all"
            >
              <MessageCircle size={17} />
              <span>076 112 2133</span>
            </a>

            <a
              href="#routes"
              className="inline-flex items-center gap-1.5 px-5 py-3.5 rounded-full font-semibold text-sm text-amber-300 bg-amber-400/10 hover:bg-amber-400/15 border border-amber-400/25 transition-all"
            >
              <span>See routes & rates</span>
              <ChevronRight size={16} />
            </a>
          </div>

          <div className="pt-2 max-w-xl">
            <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-slate-950/80 shadow-[0_18px_45px_rgba(0,0,0,0.65)]">
              <div className="aspect-[16/9] w-full relative">
                {showcaseMode === "video" ? (
                  <video
                    ref={showcaseVideoRef}
                    autoPlay
                    loop
                    muted={isMuted}
                    playsInline
                    preload="metadata"
                    poster={SHOWCASE_IMAGE}
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    className="w-full h-full object-cover"
                  >
                    <source src={SHOWCASE_VIDEO} type="video/mp4" />
                  </video>
                ) : (
                  <img
                    src={SHOWCASE_IMAGE}
                    alt="TAXI 4 YOU private chauffeur vehicle in Sri Lanka"
                    className="w-full h-full object-cover"
                  />
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />

                <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center p-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/15">
                    <button
                      type="button"
                      onClick={() => setShowcaseMode("video")}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                        showcaseMode === "video"
                          ? "bg-amber-400 text-slate-950"
                          : "text-slate-300 hover:text-white"
                      }`}
                    >
                      <Film size={12} />
                      <span>Video</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowcaseMode("image")}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                        showcaseMode === "image"
                          ? "bg-amber-400 text-slate-950"
                          : "text-slate-300 hover:text-white"
                      }`}
                    >
                      <ImageIcon size={12} />
                      <span>Image</span>
                    </button>
                  </div>

                  {showcaseMode === "video" && (
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={togglePlay}
                        aria-label={isPlaying ? "Pause video" : "Play video"}
                        className="w-8 h-8 rounded-full bg-slate-950/80 hover:bg-slate-900 backdrop-blur-md border border-white/15 flex items-center justify-center text-white transition-colors cursor-pointer"
                      >
                        {isPlaying ? <Pause size={13} /> : <Play size={13} />}
                      </button>
                      <button
                        type="button"
                        onClick={toggleMute}
                        aria-label={isMuted ? "Unmute video" : "Mute video"}
                        className="w-8 h-8 rounded-full bg-slate-950/80 hover:bg-slate-900 backdrop-blur-md border border-white/15 flex items-center justify-center text-white transition-colors cursor-pointer"
                      >
                        {isMuted ? <VolumeX size={13} /> : <Volume2 size={13} />}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.12, ease: EASE_PREMIUM }}
          className="lg:col-span-5"
        >
          <div className="rounded-3xl bg-slate-950/85 backdrop-blur-2xl border border-white/15 p-6 sm:p-7 shadow-[0_24px_70px_rgba(0,0,0,0.75)]">
            <div className="flex items-center justify-between gap-2 mb-4">
              <div>
                <h2 className="text-xl font-bold text-white">
                  Get a quick price
                </h2>
                <p className="text-xs text-slate-400">
                  {activeVehicle.name} • {ratePerKmDisplay}
                </p>
              </div>

              <div className="inline-flex items-center rounded-full bg-white/[0.05] border border-white/10 p-1 text-xs font-extrabold">
                <button
                  type="button"
                  onClick={() => setCurrency("USD")}
                  className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                    currency === "USD"
                      ? "bg-amber-400 text-slate-950 shadow-sm"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  USD
                </button>
                <button
                  type="button"
                  onClick={() => setCurrency("LKR")}
                  className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                    currency === "LKR"
                      ? "bg-cyan-400 text-slate-950 shadow-sm"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  LKR
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-white/[0.04] border border-white/10 mb-3.5">
              <button
                type="button"
                onClick={() => setTripType("one-way")}
                className={`py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  tripType === "one-way"
                    ? "bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 shadow-md"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                One way
              </button>
              <button
                type="button"
                onClick={() => setTripType("round-trip")}
                className={`py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  tripType === "round-trip"
                    ? "bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 shadow-md"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                Round trip
              </button>
            </div>

            <form onSubmit={handleQuickQuote} className="space-y-3">
              <div className="rounded-2xl bg-white/[0.04] border border-white/10 px-4 py-2.5 focus-within:border-amber-400/60 transition-colors">
                <label className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                  <span className="inline-flex items-center gap-1.5">
                    <CarFront size={12} className="text-amber-400" />
                    Select Vehicle
                  </span>
                  <span className="text-amber-300">{ratePerKmDisplay}</span>
                </label>
                <select
                  value={selectedVehicleId}
                  onChange={(e) => setSelectedVehicleId(e.target.value)}
                  className="w-full bg-transparent text-sm font-semibold text-white focus:outline-none cursor-pointer"
                >
                  {VEHICLES.map((v) => {
                    const rateLabel =
                      currency === "USD"
                        ? `$${(v.rateLkrPerKm / LKR_PER_USD).toFixed(2)}/km`
                        : `LKR ${v.rateLkrPerKm}/km`;
                    return (
                      <option key={v.id} value={v.id} className="bg-slate-900">
                        {v.name} ({v.capacityLabel}) — {rateLabel}
                      </option>
                    );
                  })}
                </select>
              </div>

              <div className="rounded-2xl bg-white/[0.04] border border-white/10 px-4 py-2.5 focus-within:border-amber-400/60 transition-colors">
                <label className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                  <MapPin size={12} className="text-amber-400" />
                  Pickup
                </label>
                <input
                  type="text"
                  required
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                  placeholder="Colombo Airport, Kandy hotel..."
                  className="w-full bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
                />
              </div>

              <div className="rounded-2xl bg-white/[0.04] border border-white/10 px-4 py-2.5 focus-within:border-amber-400/60 transition-colors">
                <label className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                  <Navigation size={12} className="text-cyan-400" />
                  Drop-off
                </label>
                <input
                  type="text"
                  required
                  value={dropoff}
                  onChange={(e) => setDropoff(e.target.value)}
                  placeholder="Ella, Sigiriya, Galle..."
                  className="w-full bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
                />
              </div>

              {(isCalculating || routeEstimate || routeError) && (
                <div className="rounded-2xl bg-gradient-to-r from-amber-400/12 via-cyan-400/10 to-emerald-400/12 border border-amber-400/30 px-4 py-3">
                  {isCalculating ? (
                    <div className="flex items-center gap-2 text-xs text-cyan-300 font-semibold">
                      <Loader2 size={14} className="animate-spin" />
                      <span>Calculating Sri Lanka road distance...</span>
                    </div>
                  ) : routeError ? (
                    <p className="text-xs text-amber-300">{routeError}</p>
                  ) : (
                    routeEstimate &&
                    totalKm !== null &&
                    formattedTotalPrice !== null && (
                      <div className="flex items-center justify-between gap-3">
                        <div className="space-y-0.5">
                          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-300">
                            <Route size={13} />
                            <span>
                              {totalKm} km{" "}
                              {tripType === "round-trip" ? "(Round trip)" : ""}
                            </span>
                            {routeEstimate.durationText && (
                              <span className="text-slate-400 font-normal">
                                • {routeEstimate.durationText}
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-slate-400">
                            {activeVehicle.name} • {ratePerKmDisplay}
                          </p>
                        </div>

                        <div className="text-right">
                          <span className="text-[10px] uppercase tracking-wider text-slate-400 block">
                            Estimated Fare
                          </span>
                          <span className="text-lg sm:text-xl font-black text-amber-300">
                            {formattedTotalPrice}
                          </span>
                        </div>
                      </div>
                    )
                  )}
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-white/[0.04] border border-white/10 px-4 py-2.5 focus-within:border-amber-400/60 transition-colors">
                  <label className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    <Calendar size={12} className="text-amber-400" />
                    Date
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-transparent text-sm text-white focus:outline-none [color-scheme:dark]"
                  />
                </div>

                <div className="rounded-2xl bg-white/[0.04] border border-white/10 px-4 py-2.5 focus-within:border-amber-400/60 transition-colors">
                  <label className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    <Users size={12} className="text-cyan-400" />
                    People
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={50}
                    value={passengers}
                    onChange={(e) => handlePassengersChange(e.target.value)}
                    className="w-full bg-transparent text-sm text-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-white/[0.04] border border-white/10 px-4 py-2.5 focus-within:border-amber-400/60 transition-colors">
                  <label className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    <Briefcase size={12} className="text-amber-400" />
                    How many bags
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={40}
                    value={bags}
                    onChange={(e) => setBags(e.target.value)}
                    className="w-full bg-transparent text-sm text-white focus:outline-none"
                  />
                </div>

                <div className="rounded-2xl bg-white/[0.04] border border-white/10 px-4 py-2.5 focus-within:border-cyan-400/60 transition-colors">
                  <label className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    <Waves size={12} className="text-cyan-400" />
                    How many surfboards
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={20}
                    value={surfboards}
                    onChange={(e) => setSurfboards(e.target.value)}
                    className="w-full bg-transparent text-sm text-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="rounded-2xl bg-white/[0.04] border border-white/10 px-4 py-2.5 flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-slate-400">
                  Send to WhatsApp:
                </span>
                <select
                  value={waLine}
                  onChange={(e) => setWaLine(e.target.value)}
                  className="bg-transparent text-xs font-bold text-emerald-300 focus:outline-none cursor-pointer"
                >
                  <option value={WHATSAPP_PRIMARY} className="bg-slate-900">
                    071 715 6616
                  </option>
                  <option value={WHATSAPP_SECONDARY} className="bg-slate-900">
                    076 112 2133
                  </option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full mt-1 py-3.5 px-5 rounded-2xl font-bold text-sm text-slate-950 bg-gradient-to-r from-emerald-400 to-emerald-500 hover:from-emerald-300 hover:to-emerald-400 shadow-[0_0_25px_rgba(16,185,129,0.35)] flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <MessageCircle size={17} strokeWidth={2.4} />
                <span>
                  {formattedTotalPrice !== null
                    ? `Book ${formattedTotalPrice} (${activeVehicle.name}) on WhatsApp`
                    : `Get ${activeVehicle.name} Price on WhatsApp`}
                </span>
                <ArrowRight size={16} />
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}