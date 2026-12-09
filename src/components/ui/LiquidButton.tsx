"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface LiquidButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  className?: string;
  showArrow?: boolean;
  disabled?: boolean;
  ariaLabel?: string;
}

export function LiquidButton({
  children,
  variant = "primary",
  href,
  onClick,
  type = "button",
  className = "",
  showArrow = true,
  disabled = false,
  ariaLabel,
}: LiquidButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20 });
  const springY = useSpring(y, { stiffness: 260, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
    const relY = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
    x.set(relX);
    y.set(relY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const baseClasses =
    variant === "primary"
      ? "liquid-btn text-[#FAF0DC]"
      : "liquid-btn-ghost text-[#FAF0DC]";

  const content = (
    <span className="relative z-10 inline-flex items-center justify-center gap-2.5 font-medium tracking-wide text-sm">
      <span>{children}</span>
      {showArrow && (
        <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#FAF0DC]/15 border border-[#F0B354]/40 transition-transform duration-300 group-hover:translate-x-1">
          <ArrowRight className="w-3.5 h-3.5 text-[#FAF0DC]" />
        </span>
      )}
    </span>
  );

  return (
    <motion.div
      ref={ref}
      style={prefersReduced ? undefined : { x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={prefersReduced || disabled ? undefined : { y: -2 }}
      whileTap={prefersReduced || disabled ? undefined : { scale: 0.98 }}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          aria-label={ariaLabel}
          className={`group inline-flex items-center justify-center rounded-full px-6 py-3 cursor-pointer select-none ${baseClasses} ${className}`}
        >
          {content}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          aria-label={ariaLabel}
          className={`group inline-flex items-center justify-center rounded-full px-6 py-3 cursor-pointer select-none disabled:opacity-50 disabled:cursor-not-allowed ${baseClasses} ${className}`}
        >
          {content}
        </button>
      )}
    </motion.div>
  );
}
