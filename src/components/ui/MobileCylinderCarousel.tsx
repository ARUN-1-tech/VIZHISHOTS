"use client";

import React, { useEffect, useRef, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface MobileCylinderCarouselProps {
  children: React.ReactNode[];
  className?: string;
  itemWidthClass?: string;
  variant?: "cylinder" | "arc";
  showDesktopArrows?: boolean;
}

export function MobileCylinderCarousel({
  children,
  className = "",
  itemWidthClass = "w-[64vw] sm:w-[46vw] lg:w-[29vw]",
  variant = "cylinder",
  showDesktopArrows = true,
}: MobileCylinderCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);
  const rafRef = useRef<number>(0);

  const updateTransforms = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const trackRect = track.getBoundingClientRect();
    const trackCenter = trackRect.left + trackRect.width / 2;

    itemRefs.current.forEach((el) => {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const itemCenter = rect.left + rect.width / 2;
      const rawOffset = (itemCenter - trackCenter) / (rect.width * 0.92);
      const clamped = Math.max(-1.5, Math.min(1.5, rawOffset));
      const abs = Math.abs(clamped);

      if (variant === "arc") {
        const scale = 1 - Math.min(abs, 1.25) * 0.14;
        const translateY = Math.pow(abs, 1.3) * 16;
        const rotateZ = clamped * 3.5;
        const opacity = 1 - Math.min(abs, 1.25) * 0.32;

        el.style.transform = `translate3d(0, ${translateY.toFixed(
          1
        )}px, 0) rotateZ(${rotateZ.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(Math.round((1.8 - abs) * 10));
      } else {
        const scale = 1 - Math.min(abs, 1.25) * 0.15;
        const rotateY = -clamped * 14;
        const opacity = 1 - Math.min(abs, 1.25) * 0.32;

        el.style.transform = `perspective(1000px) rotateY(${rotateY.toFixed(
          1
        )}deg) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(Math.round((1.8 - abs) * 10));
      }
    });
  }, [variant]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const onScroll = () => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(updateTransforms);
    };

    updateTransforms();
    track.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafRef.current);
      track.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [updateTransforms, children.length]);

  const scrollByStep = (dir: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const firstItem = itemRefs.current[0];
    const step = firstItem ? firstItem.getBoundingClientRect().width + 10 : 320;
    track.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <div className="relative group/carousel">
      {showDesktopArrows && (
        <>
          <button
            type="button"
            onClick={() => scrollByStep(-1)}
            aria-label="Scroll previous"
            className="hidden lg:flex absolute left-2 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full glass-panel items-center justify-center text-[#FAF0DC] hover:border-[#F0B354] hover:scale-105 transition-all cursor-pointer shadow-xl"
          >
            <ChevronLeft className="w-5 h-5 text-[#F0B354]" />
          </button>
          <button
            type="button"
            onClick={() => scrollByStep(1)}
            aria-label="Scroll next"
            className="hidden lg:flex absolute right-2 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full glass-panel items-center justify-center text-[#FAF0DC] hover:border-[#F0B354] hover:scale-105 transition-all cursor-pointer shadow-xl"
          >
            <ChevronRight className="w-5 h-5 text-[#F0B354]" />
          </button>
        </>
      )}

      <div
        ref={trackRef}
        className={`flex items-stretch overflow-x-auto snap-x snap-proximity touch-pan-x overscroll-x-contain gap-2 sm:gap-3 pb-6 pt-4 -mx-4 px-[18vw] sm:px-[27vw] lg:mx-0 lg:px-[35.5vw] no-scrollbar ${className}`}
      >
        {children.map((child, idx) => (
          <div
            key={idx}
            ref={(el) => {
              itemRefs.current[idx] = el;
            }}
            className={`${itemWidthClass} snap-center shrink-0 flex will-change-transform`}
          >
            {child}
          </div>
        ))}
      </div>
    </div>
  );
}
