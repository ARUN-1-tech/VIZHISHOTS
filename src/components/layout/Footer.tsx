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
    <footer className="relative z-10 overflow-hidden border-t border-[#5EBE97]/25 bg-[#071D16] pt-20 pb-10 px-4 sm:px-6">
      {/* Subtle Photographic Backdrop */}
      <div aria-hidden="true" className="absolute inset-0 z-0 opacity-20">
        <Image
          src={HERO_MEDIA.posterUrl}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071D16] via-[#071D16]/85 to-[#071D16]" />
      </div>

      {/* Emerald Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 w-[540px] h-[220px] rounded-full blur-[120px] bg-[#2E7D5B]/35 z-0"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-[#5EBE97]/20">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-[#174D38]/80 border border-[#5EBE97]/40 flex items-center justify-center">
                <Aperture className="w-5 h-5 text-[#5EBE97]" />
              </span>
              <div>
                <p className="font-display text-2xl tracking-[0.12em] text-[#D6F7E8]">
                  VIZHISHOTS PHOTOGRAPHY
                </p>
                <p className="font-script text-base text-[#5EBE97] -mt-1">
                  Timeless Stories
                </p>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-[#D6F7E8]/75 font-light max-w-sm leading-relaxed">
              {STUDIO_INFO.tagline}
            </p>
            <div className="flex items-center gap-3 pt-1">
              <motion.a
                whileHover={prefersReduced ? undefined : { y: -3, scale: 1.06 }}
                href="#contact"
                aria-label="Instagram Demo"
                className="w-9 h-9 rounded-full glass-panel flex items-center justify-center text-[#D6F7E8] hover:border-[#5EBE97] hover:text-[#5EBE97] transition-colors"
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
                className="w-9 h-9 rounded-full glass-panel flex items-center justify-center text-[#D6F7E8] hover:border-[#5EBE97] hover:text-[#5EBE97] transition-colors"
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
                className="w-9 h-9 rounded-full glass-panel flex items-center justify-center text-[#D6F7E8] hover:border-[#5EBE97] hover:text-[#5EBE97] transition-colors"
              >
                <Share2 className="w-4 h-4" />
              </motion.a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#5EBE97]">
              Navigation
            </p>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-2">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-xs sm:text-sm text-[#D6F7E8]/75 hover:text-[#5EBE97] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Demo Contact Info */}
          <div className="md:col-span-4 space-y-3">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#5EBE97]">
              Studio Contact (Demo)
            </p>
            <p className="text-xs sm:text-sm text-[#D6F7E8]/80">
              {STUDIO_INFO.contact.address}
            </p>
            <p className="text-xs sm:text-sm text-[#D6F7E8]/80">
              {STUDIO_INFO.contact.phone}
            </p>
            <p className="text-xs sm:text-sm text-[#D6F7E8]/80">
              {STUDIO_INFO.contact.email}
            </p>
            <p className="text-[11px] text-[#D6F7E8]/50 pt-1">
              {STUDIO_INFO.contact.hours}
            </p>
          </div>
        </div>

        {/* Oversized Cinematic Typography */}
        <div className="py-8 sm:py-12 text-center select-none overflow-hidden">
          <p
            ref={wordmarkRef}
            className="font-display text-[17vw] sm:text-[14vw] lg:text-[11.5rem] leading-[0.84] tracking-[0.08em] text-transparent bg-clip-text bg-gradient-to-b from-[#D6F7E8]/35 via-[#5EBE97]/25 to-[#0E3B2E]/20"
          >
            VIZHISHOTS
          </p>
        </div>

        {/* Copyright */}
        <div className="pt-4 border-t border-[#5EBE97]/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#D6F7E8]/55">
          <p>&copy; 2026 VIZHISHOTS PHOTOGRAPHY. All rights reserved.</p>
          <p>Sample Portfolio &amp; Business Showcase (Demo Assets)</p>
        </div>
      </div>
    </footer>
  );
}
