"use client";

import React, { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, MapPin, X, ZoomIn, ZoomOut } from "lucide-react";
import type { PhotoItem } from "@/data/studioData";

interface FullscreenLightboxProps {
  photos: PhotoItem[];
  currentIndex: number | null;
  albumTitle: string;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function FullscreenLightbox({
  photos,
  currentIndex,
  albumTitle,
  onClose,
  onChangeIndex,
}: FullscreenLightboxProps) {
  const [zoomed, setZoomed] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const isOpen = currentIndex !== null && photos[currentIndex] !== undefined;
  const activePhoto = isOpen ? photos[currentIndex] : null;

  const goNext = useCallback(() => {
    if (currentIndex === null) return;
    setZoomed(false);
    onChangeIndex((currentIndex + 1) % photos.length);
  }, [currentIndex, photos.length, onChangeIndex]);

  const goPrev = useCallback(() => {
    if (currentIndex === null) return;
    setZoomed(false);
    onChangeIndex((currentIndex - 1 + photos.length) % photos.length);
  }, [currentIndex, photos.length, onChangeIndex]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, onClose, goNext, goPrev]);

  return (
    <AnimatePresence>
      {isOpen && activePhoto && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          role="dialog"
          aria-modal="true"
          aria-label={`${albumTitle} photo viewer`}
          className="fixed inset-0 z-[100] bg-[#120A05]/95 backdrop-blur-2xl flex flex-col justify-between p-4 sm:p-6"
          onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchStartX === null) return;
            const diff = e.changedTouches[0].clientX - touchStartX;
            if (diff > 50) goPrev();
            if (diff < -50) goNext();
            setTouchStartX(null);
          }}
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between gap-4 z-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#F0B354]">
                {albumTitle} · {currentIndex + 1} / {photos.length}
              </p>
              <h3 className="font-display text-2xl sm:text-3xl tracking-wider text-[#FAF0DC]">
                {activePhoto.title}
              </h3>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                aria-label={zoomed ? "Zoom out" : "Zoom in"}
                className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-[#FAF0DC] hover:border-[#F0B354] transition-colors cursor-pointer"
              >
                {zoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={() => {
                  setZoomed(false);
                  onClose();
                }}
                aria-label="Close fullscreen viewer"
                className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-[#FAF0DC] hover:border-[#F0B354] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Main Image Stage */}
          <div className="relative flex-1 my-4 flex items-center justify-center overflow-hidden">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous photograph"
              className="hidden sm:flex absolute left-2 md:left-4 z-20 w-11 h-11 rounded-full glass-panel items-center justify-center text-[#FAF0DC] hover:border-[#F0B354] hover:scale-105 transition-all cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <AnimatePresence mode="wait">
              <motion.div
                key={activePhoto.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: zoomed ? 1.35 : 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setZoomed((z) => !z)}
                className={`relative w-full max-w-5xl h-[65vh] sm:h-[74vh] rounded-2xl overflow-hidden cursor-${
                  zoomed ? "zoom-out" : "zoom-in"
                }`}
              >
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fill
                  sizes="100vw"
                  className="object-contain"
                  priority
                />
              </motion.div>
            </AnimatePresence>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next photograph"
              className="hidden sm:flex absolute right-2 md:right-4 z-20 w-11 h-11 rounded-full glass-panel items-center justify-center text-[#FAF0DC] hover:border-[#F0B354] hover:scale-105 transition-all cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Bottom Caption & Mobile Controls */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 z-10">
            <div className="inline-flex items-center gap-2 text-xs text-[#FAF0DC]/80">
              <MapPin className="w-3.5 h-3.5 text-[#F0B354]" />
              <span>{activePhoto.location}</span>
            </div>

            <div className="flex sm:hidden items-center gap-4">
              <button
                type="button"
                onClick={goPrev}
                className="px-4 py-2 rounded-full glass-panel text-xs text-[#FAF0DC]"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={goNext}
                className="px-4 py-2 rounded-full glass-panel text-xs text-[#FAF0DC]"
              >
                Next
              </button>
            </div>

            <p className="hidden sm:block text-[11px] uppercase tracking-[0.2em] text-[#FAF0DC]/55">
              Use Arrow Keys or Swipe · Click Image to Zoom
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
