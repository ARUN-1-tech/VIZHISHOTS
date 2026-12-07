"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown } from "lucide-react";
import { HERO_MEDIA, STUDIO_INFO } from "@/data/studioData";
import { LiquidButton } from "@/components/ui/LiquidButton";

interface HeroSectionProps {
  onBookDate: () => void;
}

gsap.registerPlugin(ScrollTrigger);

export function HeroSection({ onBookDate }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const collageRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || !sectionRef.current || !collageRef.current) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".hero-float-card");
      cards.forEach((card, i) => {
        const depth = Number(card.dataset.depth || 1);
        gsap.to(card, {
          y: -40 * depth,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to(card, {
          yPercent: i % 2 === 0 ? -4 : 4,
          duration: 3.4 + i * 0.4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen w-full flex flex-col justify-center items-center overflow-hidden pt-24 pb-16 px-4 sm:px-6"
    >
      {/* Full-screen Wedding Video Background with Cinematic Reveal */}
      <motion.div
        initial={prefersReduced ? undefined : { opacity: 0, scale: 1.1 }}
        animate={{ opacity: 1, scale: 1.02 }}
        transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 z-0"
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={HERO_MEDIA.posterUrl}
          className="w-full h-full object-cover scale-105"
        >
          <source src={HERO_MEDIA.videoUrl} type="video/mp4" />
        </video>

        {/* Dark Emerald Cinematic Overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 42%, rgba(14, 59, 46, 0.56) 0%, rgba(7, 29, 22, 0.84) 68%, #071D16 100%)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#071D16]/70 via-transparent to-[#071D16]" />
      </motion.div>

      {/* Floating Surrounding Wedding Photographs (Desktop & Tablet) */}
      <div
        ref={collageRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 max-w-7xl mx-auto hidden md:block"
      >
        {/* Top-Left Card */}
        <div
          data-depth={HERO_MEDIA.floatingPhotos[0].depth}
          className="hero-float-card absolute top-[17%] left-[3%] lg:left-[5%] w-36 lg:w-44 aspect-[3/4] rounded-2xl overflow-hidden border border-[#5EBE97]/35 shadow-[0_20px_50px_rgba(0,0,0,0.6)] -rotate-6"
        >
          <Image
            src={HERO_MEDIA.floatingPhotos[0].src}
            alt={HERO_MEDIA.floatingPhotos[0].alt}
            fill
            sizes="180px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071D16]/70 via-transparent to-transparent" />
        </div>

        {/* Top-Right Card */}
        <div
          data-depth={HERO_MEDIA.floatingPhotos[1].depth}
          className="hero-float-card absolute top-[18%] right-[3%] lg:right-[5%] w-40 lg:w-48 aspect-[4/3] rounded-2xl overflow-hidden border border-[#5EBE97]/35 shadow-[0_20px_50px_rgba(0,0,0,0.6)] rotate-6"
        >
          <Image
            src={HERO_MEDIA.floatingPhotos[1].src}
            alt={HERO_MEDIA.floatingPhotos[1].alt}
            fill
            sizes="200px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071D16]/70 via-transparent to-transparent" />
        </div>

        {/* Bottom-Left Card */}
        <div
          data-depth={HERO_MEDIA.floatingPhotos[2].depth}
          className="hero-float-card absolute bottom-[16%] left-[5%] lg:left-[8%] w-40 lg:w-48 aspect-[4/3] rounded-2xl overflow-hidden border border-[#5EBE97]/30 shadow-[0_20px_50px_rgba(0,0,0,0.65)] rotate-3"
        >
          <Image
            src={HERO_MEDIA.floatingPhotos[2].src}
            alt={HERO_MEDIA.floatingPhotos[2].alt}
            fill
            sizes="200px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071D16]/75 via-transparent to-transparent" />
        </div>

        {/* Bottom-Right Card */}
        <div
          data-depth={HERO_MEDIA.floatingPhotos[3].depth}
          className="hero-float-card absolute bottom-[15%] right-[5%] lg:right-[8%] w-36 lg:w-44 aspect-[3/4] rounded-2xl overflow-hidden border border-[#5EBE97]/30 shadow-[0_20px_50px_rgba(0,0,0,0.65)] -rotate-6"
        >
          <Image
            src={HERO_MEDIA.floatingPhotos[3].src}
            alt={HERO_MEDIA.floatingPhotos[3].alt}
            fill
            sizes="180px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071D16]/75 via-transparent to-transparent" />
        </div>
      </div>

      {/* Central Typography & CTA */}
      <div className="relative z-20 max-w-4xl mx-auto text-center">
        <motion.div
          initial={prefersReduced ? undefined : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel text-[11px] sm:text-xs uppercase tracking-[0.26em] text-[#D6F7E8]/90 mb-6"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#5EBE97]" />
          <span>Fine-Art Weddings &amp; Cinema Studio</span>
        </motion.div>

        <motion.h1
          initial={prefersReduced ? undefined : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-6xl sm:text-8xl md:text-9xl tracking-[0.1em] text-[#D6F7E8] leading-[0.88] drop-shadow-[0_10px_35px_rgba(0,0,0,0.75)]"
        >
          {STUDIO_INFO.brandName}
        </motion.h1>

        <motion.p
          initial={prefersReduced ? undefined : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.56, ease: [0.22, 1, 0.36, 1] }}
          className="font-script text-4xl sm:text-5xl md:text-6xl text-[#5EBE97] -mt-2 sm:-mt-3 drop-shadow-[0_4px_20px_rgba(94,190,151,0.35)]"
        >
          {STUDIO_INFO.brandSubtitle}
        </motion.p>

        <motion.p
          initial={prefersReduced ? undefined : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.72, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 max-w-xl mx-auto text-sm sm:text-base text-[#D6F7E8]/85 font-light leading-relaxed"
        >
          {STUDIO_INFO.tagline}
        </motion.p>

        <motion.div
          initial={prefersReduced ? undefined : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.88, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <LiquidButton onClick={onBookDate}>Book Your Date</LiquidButton>
          <LiquidButton variant="ghost" href="#portfolio">
            Explore Portfolio
          </LiquidButton>
        </motion.div>

        {/* Mobile Fanned Editorial Photo Deck */}
        <div className="mt-10 flex items-center justify-center md:hidden">
          <div className="relative flex items-center justify-center w-72 h-40">
            <div className="absolute left-2 top-3 w-28 aspect-[3/4] rounded-2xl overflow-hidden border border-[#5EBE97]/35 shadow-[0_14px_30px_rgba(0,0,0,0.65)] -rotate-8">
              <Image
                src={HERO_MEDIA.floatingPhotos[0].src}
                alt={HERO_MEDIA.floatingPhotos[0].alt}
                fill
                sizes="120px"
                className="object-cover"
              />
            </div>
            <div className="relative z-10 w-32 aspect-[3/4] rounded-2xl overflow-hidden border border-[#5EBE97]/65 shadow-[0_18px_40px_rgba(0,0,0,0.8),0_0_24px_rgba(94,190,151,0.22)]">
              <Image
                src={HERO_MEDIA.floatingPhotos[1].src}
                alt={HERO_MEDIA.floatingPhotos[1].alt}
                fill
                sizes="140px"
                className="object-cover"
              />
            </div>
            <div className="absolute right-2 top-3 w-28 aspect-[3/4] rounded-2xl overflow-hidden border border-[#5EBE97]/35 shadow-[0_14px_30px_rgba(0,0,0,0.65)] rotate-8">
              <Image
                src={HERO_MEDIA.floatingPhotos[2].src}
                alt={HERO_MEDIA.floatingPhotos[2].alt}
                fill
                sizes="120px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Animated Scroll Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        animate={prefersReduced ? undefined : { y: [0, 8, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-20 mt-12 md:mt-16 inline-flex flex-col items-center gap-1.5 text-[11px] uppercase tracking-[0.25em] text-[#D6F7E8]/70 hover:text-[#5EBE97] transition-colors"
      >
        <span>Scroll</span>
        <span className="w-8 h-8 rounded-full border border-[#5EBE97]/35 bg-[#0E3B2E]/50 flex items-center justify-center">
          <ChevronDown className="w-4 h-4 text-[#5EBE97]" />
        </span>
      </motion.a>
    </section>
  );
}
