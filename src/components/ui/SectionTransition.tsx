"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

export function SectionTransition() {
  const lineRef = useRef<HTMLDivElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || !lineRef.current || !orbRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleX: 0.15, opacity: 0.2 },
        {
          scaleX: 1,
          opacity: 1,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: lineRef.current,
            start: "top 92%",
            end: "top 65%",
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        orbRef.current,
        { scale: 0.6, opacity: 0.1 },
        {
          scale: 1.15,
          opacity: 0.45,
          ease: "none",
          scrollTrigger: {
            trigger: lineRef.current,
            start: "top 90%",
            end: "top 40%",
            scrub: true,
          },
        }
      );
    });

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <div
      aria-hidden="true"
      className="relative z-10 w-full max-w-6xl mx-auto px-6 py-2 flex items-center justify-center overflow-hidden"
    >
      <div
        ref={orbRef}
        className="absolute w-72 h-14 rounded-full bg-[#F0B354]/15 blur-2xl pointer-events-none"
      />
      <div
        ref={lineRef}
        className="w-full h-px bg-gradient-to-r from-transparent via-[#F0B354]/55 to-transparent"
      />
    </div>
  );
}
