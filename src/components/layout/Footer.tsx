"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Aperture, Share2 } from "lucide-react";
import { HERO_MEDIA, STUDIO_INFO } from "@/data/studioData";

gsap.registerPlugin(ScrollTrigger);

const QUICK_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Films", href: "#films" },
  { label: "Packages", href: "#packages" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  const prefersReduced = useReducedMotion();
  const wordmarkRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (prefersReduced || !wordmarkRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordmarkRef.current,
        { y: 42, opacity: 0.15 },
        {
          y: 0,
          opacity: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: wordmarkRef.current,
            start: "top 95%",
            end: "top 65%",
            scrub: true,
          },
        }
      );
    });
    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <footer className="relative z-10 overflow-hidden border-t border-[#F0B354]/25 bg-[#120A05] pt-12 pb-6 px-4 sm:px-6">
      {/* Subtle Photographic Backdrop */}
      <div aria-hidden="true" className="absolute inset-0 z-0 opacity-20">
        <Image
          src={HERO_MEDIA.posterUrl}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#120A05] via-[#120A05]/85 to-[#120A05]" />
      </div>

      {/* Emerald Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 w-[540px] h-[180px] rounded-full blur-[120px] bg-[#B87A28]/35 z-0"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[#F0B354]/20">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-[#331E0F]/80 border border-[#F0B354]/40 flex items-center justify-center">
                <Aperture className="w-5 h-5 text-[#F0B354]" />
              </span>
              <div>
                <p className="font-display text-2xl tracking-[0.12em] text-[#FAF0DC]">
                  VIZHISHOTS PHOTOGRAPHY
                </p>
                <p className="font-script text-base text-[#F0B354] -mt-1">
                  Timeless Stories
                </p>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-[#FAF0DC]/75 font-light max-w-sm leading-relaxed">
              {STUDIO_INFO.tagline}
            </p>
            <div className="flex items-center gap-3 pt-1">
              <motion.a
                whileHover={prefersReduced ? undefined : { y: -3, scale: 1.06 }}
                href="#contact"
                aria-label="Instagram Demo"
                className="w-9 h-9 rounded-full glass-panel flex items-center justify-center text-[#FAF0DC] hover:border-[#F0B354] hover:text-[#F0B354] transition-colors"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </motion.a>
              <motion.a
                whileHover={prefersReduced ? undefined : { y: -3, scale: 1.06 }}
                href="#films"
                aria-label="YouTube Demo"
                className="w-9 h-9 rounded-full glass-panel flex items-center justify-center text-[#FAF0DC] hover:border-[#F0B354] hover:text-[#F0B354] transition-colors"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                  <path d="m10 15 5-3-5-3v6Z" />
                </svg>
              </motion.a>
              <motion.a
                whileHover={prefersReduced ? undefined : { y: -3, scale: 1.06 }}
                href="#portfolio"
                aria-label="Portfolio Share"
                className="w-9 h-9 rounded-full glass-panel flex items-center justify-center text-[#FAF0DC] hover:border-[#F0B354] hover:text-[#F0B354] transition-colors"
              >
                <Share2 className="w-4 h-4" />
              </motion.a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3 space-y-2.5">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#F0B354]">
              Navigation
            </p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-xs sm:text-sm text-[#FAF0DC]/75 hover:text-[#F0B354] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Demo Contact Info */}
          <div className="md:col-span-4 space-y-2">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#F0B354]">
              Studio Contact (Demo)
            </p>
            <p className="text-xs sm:text-sm text-[#FAF0DC]/80">
              {STUDIO_INFO.contact.address}
            </p>
            <p className="text-xs sm:text-sm text-[#FAF0DC]/80">
              {STUDIO_INFO.contact.phone}
            </p>
            <p className="text-xs sm:text-sm text-[#FAF0DC]/80">
              {STUDIO_INFO.contact.email}
            </p>
            <p className="text-[11px] text-[#FAF0DC]/50 pt-0.5">
              {STUDIO_INFO.contact.hours}
            </p>
          </div>
        </div>

        {/* Oversized Cinematic Typography */}
        <div className="py-4 sm:py-6 text-center select-none overflow-hidden">
          <p
            ref={wordmarkRef}
            className="font-display text-[15vw] sm:text-[12vw] lg:text-[9rem] leading-[0.84] tracking-[0.08em] text-transparent bg-clip-text bg-gradient-to-b from-[#FAF0DC]/35 via-[#F0B354]/25 to-[#1F1209]/20"
          >
            VIZHISHOTS
          </p>
        </div>

        {/* Copyright */}
        <div className="pt-4 border-t border-[#F0B354]/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#FAF0DC]/55">
          <p>&copy; 2026 VIZHISHOTS PHOTOGRAPHY. All rights reserved.</p>
          <p>Sample Portfolio &amp; Business Showcase (Demo Assets)</p>
        </div>
      </div>
    </footer>
  );
}
