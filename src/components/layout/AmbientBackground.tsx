"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

const PARTICLES = [
  { top: "14%", left: "10%", size: 4, duration: 14, delay: 0 },
  { top: "28%", left: "82%", size: 5, duration: 18, delay: 2 },
  { top: "48%", left: "18%", size: 3, duration: 16, delay: 1 },
  { top: "64%", left: "74%", size: 4, duration: 20, delay: 3 },
  { top: "78%", left: "32%", size: 5, duration: 15, delay: 1.5 },
  { top: "88%", left: "88%", size: 3, duration: 17, delay: 2.5 },
];

export function AmbientBackground() {
  const prefersReduced = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Deep Espresso Brown & Warm Amber Radial Base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 18% 12%, rgba(51, 30, 15, 0.42) 0%, transparent 45%), radial-gradient(circle at 82% 72%, rgba(184, 122, 40, 0.22) 0%, transparent 48%), #120A05",
        }}
      />

      {/* Slow Drifting Warm Amber Glow */}
      <motion.div
        animate={
          prefersReduced
            ? undefined
            : {
                x: [0, 40, -25, 0],
                y: [0, -30, 20, 0],
                opacity: [0.22, 0.34, 0.2, 0.22],
              }
        }
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-32 -left-24 w-[420px] h-[420px] rounded-full blur-[120px] bg-[#B87A28]/25"
      />

      <motion.div
        animate={
          prefersReduced
            ? undefined
            : {
                x: [0, -45, 25, 0],
                y: [0, 35, -20, 0],
                opacity: [0.16, 0.28, 0.14, 0.16],
              }
        }
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[45%] -right-32 w-[480px] h-[480px] rounded-full blur-[140px] bg-[#F0B354]/15"
      />

      {/* Subtle Gold Wave Line */}
      <svg
        className="absolute bottom-0 left-0 w-full h-64 opacity-[0.08]"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
      >
        <path
          fill="none"
          stroke="#F0B354"
          strokeWidth="1.5"
          d="M0,192L80,181.3C160,171,320,149,480,165.3C640,181,800,235,960,240C1120,245,1280,203,1360,181.3L1440,160"
        />
        <path
          fill="none"
          stroke="#B87A28"
          strokeWidth="1"
          d="M0,240L120,224C240,208,480,176,720,186.7C960,197,1200,251,1320,277.3L1440,304"
        />
      </svg>

      {/* Minimal Floating Gold Particles */}
      {!prefersReduced &&
        PARTICLES.map((p, idx) => (
          <motion.span
            key={idx}
            style={{
              top: p.top,
              left: p.left,
              width: p.size,
              height: p.size,
            }}
            animate={{
              y: [0, -24, 0],
              opacity: [0.15, 0.55, 0.15],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute rounded-full bg-[#F0B354] blur-[0.5px]"
          />
        ))}
    </div>
  );
}
