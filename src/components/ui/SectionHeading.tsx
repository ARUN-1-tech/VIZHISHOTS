"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  scriptAccent?: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  scriptAccent,
  description,
  align = "center",
}: SectionHeadingProps) {
  const prefersReduced = useReducedMotion();
  const isCenter = align === "center";

  return (
    <motion.div
      initial={prefersReduced ? undefined : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.95, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      className={`max-w-3xl ${isCenter ? "mx-auto text-center" : "text-left"} mb-12 md:mb-16`}
    >
      <div
        className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1F1209]/70 border border-[#F0B354]/30 text-[#F0B354] text-xs uppercase tracking-[0.22em] mb-4 ${
          isCenter ? "mx-auto" : ""
        }`}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#F0B354] animate-pulse" />
        <span>{eyebrow}</span>
      </div>

      <h2 className="font-display text-4xl sm:text-5xl md:text-6xl tracking-[0.06em] text-[#FAF0DC] leading-[0.98]">
        {title}
        {scriptAccent && (
          <span className="block font-script text-3xl sm:text-4xl md:text-5xl text-[#F0B354] tracking-normal mt-1 font-normal">
            {scriptAccent}
          </span>
        )}
      </h2>

      {description && (
        <p className="mt-4 text-sm sm:text-base text-[#FAF0DC]/75 leading-relaxed font-light">
          {description}
        </p>
      )}
    </motion.div>
  );
}
