"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Aperture } from "lucide-react";

export function PageLoader() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(!prefersReduced);

  useEffect(() => {
    if (prefersReduced) {
      return;
    }
    const timer = setTimeout(() => {
      setVisible(false);
    }, 1350);
    return () => clearTimeout(timer);
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="vizhishots-loader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
          }}
          aria-hidden="true"
          className="fixed inset-0 z-[120] bg-[#120A05] flex flex-col items-center justify-center px-6 pointer-events-none select-none"
        >
          {/* Ambient Gold Radial */}
          <div
            className="absolute inset-0 opacity-60"
            style={{
              background:
                "radial-gradient(circle at 50% 50%, rgba(184, 122, 40, 0.28) 0%, rgba(18, 10, 5, 0.96) 60%)",
            }}
          />

          <div className="relative z-10 flex flex-col items-center text-center">
            <motion.div
              initial={{ scale: 0.75, opacity: 0, rotate: -30 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="w-14 h-14 rounded-full bg-[#1F1209]/90 border border-[#F0B354]/50 shadow-[0_0_32px_rgba(240,179,84,0.35)] flex items-center justify-center mb-5"
            >
              <Aperture className="w-7 h-7 text-[#F0B354]" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14, letterSpacing: "0.28em" }}
              animate={{ opacity: 1, y: 0, letterSpacing: "0.14em" }}
              transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-5xl sm:text-6xl text-[#FAF0DC] leading-none"
            >
              VIZHISHOTS
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="font-script text-3xl sm:text-4xl text-[#F0B354] -mt-1"
            >
              Photography
            </motion.p>

            {/* Gold Progress Line */}
            <div className="mt-6 w-40 h-[2px] rounded-full bg-[#1F1209] overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: "left" }}
                className="h-full w-full bg-gradient-to-r from-[#B87A28] via-[#F0B354] to-[#FAF0DC]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
