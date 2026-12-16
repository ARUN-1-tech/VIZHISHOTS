"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { HERO_MEDIA, STUDIO_INFO } from "@/data/studioData";
import { LiquidButton } from "@/components/ui/LiquidButton";

interface HeroSectionProps {
  onBookDate: () => void;
}

export function HeroSection({ onBookDate }: HeroSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="home"
      className="relative min-h-[92vh] sm:min-h-screen w-full flex flex-col justify-end overflow-hidden pt-28 pb-10 sm:pb-14 lg:pb-16 px-5 sm:px-8 lg:px-12"
    >
      {/* Unobstructed Full-Bleed Moving Wedding Video Background */}
      <motion.div
        initial={prefersReduced ? undefined : { opacity: 0, scale: 1.06 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 z-0"
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={HERO_MEDIA.posterUrl}
          className="w-full h-full object-cover"
        >
          <source src={HERO_MEDIA.videoUrl} type="video/mp4" />
        </video>

        {/* Subtle Editorial Scrim — Keeps Moving Video Clear & Readable */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(18, 10, 5, 0.38) 0%, rgba(18, 10, 5, 0.14) 45%, rgba(18, 10, 5, 0.86) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 18% 85%, rgba(18, 10, 5, 0.72) 0%, transparent 55%)",
          }}
        />
      </motion.div>

      {/* Editorial Asymmetric Bottom Lockup */}
      <div className="relative z-20 max-w-7xl mx-auto w-full flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        {/* Left: Studio Wordmark & Statement */}
        <div className="max-w-2xl">
          <motion.div
            initial={prefersReduced ? undefined : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-baseline gap-x-4"
          >
            <h1 className="font-display text-6xl sm:text-8xl lg:text-[7.5rem] tracking-[0.06em] text-[#FAF0DC] leading-[0.86] drop-shadow-[0_12px_32px_rgba(0,0,0,0.65)]">
              {STUDIO_INFO.brandName}
            </h1>
            <span className="font-script text-4xl sm:text-5xl lg:text-6xl text-[#F0B354] leading-none drop-shadow-[0_4px_18px_rgba(240,179,84,0.3)]">
              {STUDIO_INFO.brandSubtitle}
            </span>
          </motion.div>

          <motion.div
            initial={prefersReduced ? undefined : { scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.85, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "left" }}
            className="mt-5 mb-4 w-20 h-px bg-[#F0B354]/70"
          />

          <motion.p
            initial={prefersReduced ? undefined : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-md text-sm sm:text-base text-[#FAF0DC]/85 font-light leading-relaxed"
          >
            {STUDIO_INFO.tagline}
          </motion.p>
        </div>

        {/* Right: Minimalist Editorial Actions & Disciplines */}
        <motion.div
          initial={prefersReduced ? undefined : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row lg:flex-col lg:items-end justify-between gap-5"
        >
          <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-[#FAF0DC]/65">
            Weddings &middot; Films &middot; Editorial Portraits
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href="#portfolio"
              className="group inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[#FAF0DC]/90 hover:text-[#F0B354] transition-colors py-2 border-b border-[#FAF0DC]/30 hover:border-[#F0B354]"
            >
              <span>View Works</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <LiquidButton onClick={onBookDate}>Book Your Date</LiquidButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
