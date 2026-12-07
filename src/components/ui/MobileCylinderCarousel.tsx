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
  const currentOffsetsRef = useRef<number[]>([]);
  const rafRef = useRef<number>(0);

  const dragState = useRef({
    active: false,
    startX: 0,
    scrollLeft: 0,
    moved: false,
  });

  const applyTransform = useCallback(
    (el: HTMLDivElement, offset: number) => {
      const abs = Math.abs(offset);

      if (variant === "arc") {
        const scale = 1 - Math.min(abs, 1.3) * 0.16;
        const translateY = Math.pow(abs, 1.4) * 22;
        const rotateZ = offset * 4.5;
        const rotateX = abs * 6;
        const opacity = 1 - Math.min(abs, 1.25) * 0.34;

        el.style.transform = `perspective(1200px) translateY(${translateY.toFixed(
          2
        )}px) rotateX(${rotateX.toFixed(2)}deg) rotateZ(${rotateZ.toFixed(
          2
        )}deg) scale(${scale.toFixed(4)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(Math.round((1.8 - abs) * 10));
      } else {
        const scale = 1 - Math.min(abs, 1.3) * 0.17;
        const rotateY = -offset * 22;
        const translateZ = -abs * 46;
        const translateX = -offset * 10;
        const opacity = 1 - Math.min(abs, 1.25) * 0.34;

        el.style.transform = `perspective(1100px) translateX(${translateX.toFixed(
          2
        )}px) translateZ(${translateZ.toFixed(2)}px) rotateY(${rotateY.toFixed(
          2
        )}deg) scale(${scale.toFixed(4)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(Math.round((1.8 - abs) * 10));
      }
    },
    [variant]
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let running = true;

    const tick = () => {
      if (!running) return;
      const trackRect = track.getBoundingClientRect();
      const trackCenter = trackRect.left + trackRect.width / 2;

      itemRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const itemCenter = rect.left + rect.width / 2;
        const rawOffset = (itemCenter - trackCenter) / (rect.width * 0.92);
        const target = Math.max(-1.6, Math.min(1.6, rawOffset));

        const prev =
          currentOffsetsRef.current[idx] !== undefined
            ? currentOffsetsRef.current[idx]
            : target;
        const next = prev + (target - prev) * 0.12;
        currentOffsetsRef.current[idx] = next;

        applyTransform(el, next);
      });

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      running = false;
      cancelAnimationFrame(rafRef.current);
    };
  }, [applyTransform, children.length]);

  const smoothScrollBy = (delta: number) => {
    const track = trackRef.current;
    if (!track) return;
    const start = track.scrollLeft;
    const duration = 700;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = Math.min(1, (now - startTime) / duration);
      const eased =
        elapsed < 0.5
          ? 4 * elapsed * elapsed * elapsed
          : 1 - Math.pow(-2 * elapsed + 2, 3) / 2;
      track.scrollLeft = start + delta * eased;
      if (elapsed < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  };

  const scrollByStep = (dir: -1 | 1) => {
    const firstItem = itemRefs.current[0];
    const step = firstItem ? firstItem.getBoundingClientRect().width + 8 : 340;
    smoothScrollBy(dir * step);
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track) return;
    dragState.current = {
      active: true,
      startX: e.pageX - track.offsetLeft,
      scrollLeft: track.scrollLeft,
      moved: false,
    };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track || !dragState.current.active) return;
    const x = e.pageX - track.offsetLeft;
    const walk = (x - dragState.current.startX) * 1.25;
    if (Math.abs(walk) > 6) dragState.current.moved = true;
    track.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const handleMouseUpOrLeave = () => {
    dragState.current.active = false;
  };

  return (
    <div className="relative group/carousel">
      {showDesktopArrows && (
        <>
          <button
            type="button"
            onClick={() => scrollByStep(-1)}
            aria-label="Scroll previous"
            className="hidden lg:flex absolute left-2 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full glass-panel items-center justify-center text-[#D6F7E8] hover:border-[#5EBE97] hover:scale-105 transition-all cursor-pointer shadow-xl"
          >
            <ChevronLeft className="w-5 h-5 text-[#5EBE97]" />
          </button>
          <button
            type="button"
            onClick={() => scrollByStep(1)}
            aria-label="Scroll next"
            className="hidden lg:flex absolute right-2 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full glass-panel items-center justify-center text-[#D6F7E8] hover:border-[#5EBE97] hover:scale-105 transition-all cursor-pointer shadow-xl"
          >
            <ChevronRight className="w-5 h-5 text-[#5EBE97]" />
          </button>
        </>
      )}

      <div
        ref={trackRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUpOrLeave}
        onMouseLeave={handleMouseUpOrLeave}
        className={`flex items-stretch overflow-x-auto snap-x snap-mandatory gap-1 sm:gap-2 pb-6 pt-4 -mx-4 px-[18vw] sm:px-[27vw] lg:mx-0 lg:px-[35.5vw] no-scrollbar select-none ${className}`}
        style={{ perspective: "1200px" }}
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
