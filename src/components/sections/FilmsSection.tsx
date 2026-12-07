"use client";

import React, { useEffect, useMemo, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Clapperboard,
  Film,
  MapPin,
  X,
} from "lucide-react";
import {
  FILMS_DATA,
  type FilmCategory,
  type FilmItem,
} from "@/data/studioData";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MobileCylinderCarousel } from "@/components/ui/MobileCylinderCarousel";

gsap.registerPlugin(ScrollTrigger);

const FILM_CATEGORIES: Array<"All Films" | FilmCategory> = [
  "All Films",
  "Feature Films",
  "Teaser Reels",
  "Ceremony Stories",
];

function FilmstripCard({
  film,
  index,
  onPlay,
}: {
  film: FilmItem;
  index: number;
  onPlay: () => void;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <button
      type="button"
      data-cursor="play"
      onClick={onPlay}
      className="group relative w-full h-[320px] sm:h-[365px] text-left liquid-glass-card nav-sheen rounded-3xl overflow-hidden p-3 cursor-pointer focus:outline-none active:scale-[0.98] transition-all duration-500 hover:border-[#5EBE97]/65 flex flex-col justify-between"
    >
      {/* Specular Top Glass Rim */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-[#D6F7E8]/55 to-transparent z-20"
      />

      <div>
        {/* Filmstrip Top Perforations */}
        <div
          aria-hidden="true"
          className="flex items-center justify-between px-2.5 pb-2 opacity-50 group-hover:opacity-85 transition-opacity"
        >
          <div className="flex items-center gap-1.5">
            {Array.from({ length: 6 }).map((_, i) => (
              <span
                key={i}
                className="w-2 h-1 rounded-sm bg-[#5EBE97]/60"
              />
            ))}
          </div>
          <span className="text-[10px] font-mono tracking-widest text-[#5EBE97]">
            REEL 0{index + 1}
          </span>
        </div>

        {/* Widescreen 16:9 Cinema Frame — Plays Full Video Till End & Loops */}
        <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-[#5EBE97]/30 bg-[#071D16]">
          <video
            autoPlay={!prefersReduced}
            muted
            loop
            playsInline
            preload="metadata"
            poster={film.posterUrl}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          >
            <source src={film.videoUrl} type="video/mp4" />
          </video>

          <div className="absolute inset-0 bg-gradient-to-t from-[#071D16]/85 via-transparent to-[#071D16]/25" />

          {/* Top Badges */}
          <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-[#071D16]/75 backdrop-blur-md border border-[#5EBE97]/35 text-[9px] sm:text-[10px] uppercase tracking-[0.16em] text-[#5EBE97]">
              {film.category}
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#071D16]/75 backdrop-blur-md border border-[#5EBE97]/30 text-[10px] font-mono text-[#D6F7E8]">
              <Clock className="w-3 h-3 text-[#5EBE97]" />
              <span>{film.duration}</span>
            </span>
          </div>

          <span className="absolute bottom-2 right-2.5 px-2.5 py-0.5 rounded-full bg-[#071D16]/70 border border-[#5EBE97]/35 text-[9px] uppercase tracking-[0.16em] text-[#D6F7E8]/85 group-hover:border-[#5EBE97] group-hover:text-[#5EBE97] transition-colors">
            Watch Full
          </span>
        </div>
      </div>

      {/* Film Details Footer */}
      <div className="px-1.5 pt-3 pb-1">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[10px] uppercase tracking-[0.16em] text-[#5EBE97] truncate">
            {film.couple}
          </p>
          <span className="text-[10px] text-[#D6F7E8]/55 truncate shrink-0 max-w-[40%]">
            {film.location}
          </span>
        </div>
        <h4 className="font-display text-2xl sm:text-3xl tracking-wider text-[#D6F7E8] mt-0.5 group-hover:text-[#5EBE97] transition-colors truncate">
          {film.title}
        </h4>
        <p className="mt-1 text-xs text-[#D6F7E8]/75 font-light line-clamp-2 min-h-[2rem]">
          {film.synopsis}
        </p>
      </div>
    </button>
  );
}

export function FilmsSection() {
  const [selectedCategory, setSelectedCategory] = useState<"All Films" | FilmCategory>(
    "All Films"
  );
  const [activeFilmId, setActiveFilmId] = useState<string | null>(null);
  const prefersReduced = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);

  const { featured, reels } = FILMS_DATA;
  const allFilms = useMemo(() => [featured, ...reels], [featured, reels]);

  const filteredReels = useMemo(() => {
    if (selectedCategory === "All Films") return reels;
    return reels.filter((r) => r.category === selectedCategory);
  }, [reels, selectedCategory]);

  const activeFilmIndex = useMemo(() => {
    if (!activeFilmId) return -1;
    return allFilms.findIndex((f) => f.id === activeFilmId);
  }, [allFilms, activeFilmId]);

  const activeFilm = activeFilmIndex >= 0 ? allFilms[activeFilmIndex] : null;

  const goNextFilm = useCallback(() => {
    if (activeFilmIndex < 0) return;
    const nextIdx = (activeFilmIndex + 1) % allFilms.length;
    setActiveFilmId(allFilms[nextIdx].id);
  }, [activeFilmIndex, allFilms]);

  const goPrevFilm = useCallback(() => {
    if (activeFilmIndex < 0) return;
    const prevIdx = (activeFilmIndex - 1 + allFilms.length) % allFilms.length;
    setActiveFilmId(allFilms[prevIdx].id);
  }, [activeFilmIndex, allFilms]);

  useEffect(() => {
    if (prefersReduced || !stageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        stageRef.current,
        { scale: 0.94, opacity: 0.5 },
        {
          scale: 1,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: stageRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );
    });
    return () => ctx.revert();
  }, [prefersReduced]);

  useEffect(() => {
    if (!activeFilm) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveFilmId(null);
      if (e.key === "ArrowRight") goNextFilm();
      if (e.key === "ArrowLeft") goPrevFilm();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [activeFilm, goNextFilm, goPrevFilm]);

  return (
    <section id="films" className="relative z-10 py-16 sm:py-24 lg:py-32 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Cinematic Motion · Video Gallery"
          title="Wedding Films"
          scriptAccent="In Motion & Sound"
          description="Explore our full-length looping wedding films below and tap any reel to enter the cinema player."
        />

        {/* Large Featured Cinema Stage — Plays Full Video & Loops */}
        <div
          ref={stageRef}
          data-cursor="play"
          className="group relative rounded-[1.75rem] sm:rounded-[2rem] overflow-hidden border border-[#5EBE97]/30 shadow-[0_30px_90px_rgba(0,0,0,0.65)] aspect-[16/10] sm:aspect-[16/9] max-h-[580px] w-full cursor-pointer"
          onClick={() => setActiveFilmId(featured.id)}
        >
          <video
            autoPlay={!prefersReduced}
            muted
            loop
            playsInline
            preload="metadata"
            poster={featured.posterUrl}
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          >
            <source src={featured.videoUrl} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-t from-[#071D16] via-[#071D16]/25 to-[#071D16]/35" />

          {/* Top Meta */}
          <div className="absolute top-4 sm:top-5 left-4 sm:left-5 right-4 sm:right-5 flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#5EBE97]">
              <Film className="w-3.5 h-3.5" />
              <span>Featured Sample Film</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-panel text-xs font-mono text-[#D6F7E8]">
              <Clock className="w-3.5 h-3.5 text-[#5EBE97]" />
              <span>{featured.duration}</span>
            </span>
          </div>

          {/* Bottom Film Info */}
          <div className="absolute bottom-4 sm:bottom-8 left-4 sm:left-8 right-4 sm:right-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#5EBE97]">
                {featured.couple}
              </p>
              <h3 className="font-display text-3xl sm:text-5xl tracking-wider text-[#D6F7E8] mt-1">
                {featured.title}
              </h3>
              <p className="mt-1.5 max-w-xl text-xs sm:text-sm text-[#D6F7E8]/80 font-light hidden sm:block">
                {featured.synopsis}
              </p>
            </div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel text-[11px] text-[#D6F7E8]/90 self-start sm:self-auto">
              <MapPin className="w-3.5 h-3.5 text-[#5EBE97]" />
              <span>{featured.location}</span>
            </div>
          </div>
        </div>

        {/* Widescreen Video Gallery Filter Bar */}
        <div className="mt-10 sm:mt-12 mb-6 sm:mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-panel rounded-3xl p-4 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-full bg-[#174D38]/80 border border-[#5EBE97]/40 flex items-center justify-center shrink-0">
              <Clapperboard className="w-4 h-4 text-[#5EBE97]" />
            </span>
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#5EBE97]">
                Cinema Archive
              </p>
              <h3 className="font-display text-2xl tracking-wider text-[#D6F7E8]">
                Film Reels &amp; Stories
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
            {FILM_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`relative px-4 py-1.5 rounded-full text-xs whitespace-nowrap transition-colors cursor-pointer shrink-0 ${
                    active
                      ? "text-[#D6F7E8]"
                      : "text-[#D6F7E8]/70 hover:text-[#D6F7E8]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="film-category-pill"
                      transition={{ type: "spring", stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-[#2E7D5B] border border-[#5EBE97] -z-0"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Unified Cinema Arc 3D Carousel (Distinct Animation for Both Mobile & Desktop) */}
        <MobileCylinderCarousel
          key={selectedCategory}
          variant="arc"
          itemWidthClass="w-[64vw] sm:w-[46vw] lg:w-[30vw]"
        >
          {filteredReels.map((reel, idx) => (
            <FilmstripCard
              key={reel.id}
              film={reel}
              index={idx}
              onPlay={() => setActiveFilmId(reel.id)}
            />
          ))}
        </MobileCylinderCarousel>
      </div>

      {/* Immersive Video Player Modal — Plays Full Video Till End & Loops */}
      <AnimatePresence>
        {activeFilm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label={`Playing ${activeFilm.title}`}
            className="fixed inset-0 z-[100] bg-[#071D16]/95 backdrop-blur-2xl flex items-center justify-center p-3 sm:p-8"
            onClick={() => setActiveFilmId(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl glass-panel rounded-3xl overflow-hidden border border-[#5EBE97]/40 shadow-[0_30px_100px_rgba(0,0,0,0.8)]"
            >
              <div className="flex items-center justify-between px-4 sm:px-5 py-3.5 sm:py-4 border-b border-[#5EBE97]/20 gap-2">
                <div className="min-w-0">
                  <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#5EBE97] truncate">
                    {activeFilm.category} · {activeFilm.couple} ·{" "}
                    {activeFilmIndex + 1} / {allFilms.length}
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl tracking-wider text-[#D6F7E8] truncate">
                    {activeFilm.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={goPrevFilm}
                    aria-label="Previous film"
                    className="w-9 h-9 rounded-full bg-[#0E3B2E] border border-[#5EBE97]/35 flex items-center justify-center text-[#D6F7E8] hover:border-[#5EBE97] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={goNextFilm}
                    aria-label="Next film"
                    className="w-9 h-9 rounded-full bg-[#0E3B2E] border border-[#5EBE97]/35 flex items-center justify-center text-[#D6F7E8] hover:border-[#5EBE97] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveFilmId(null)}
                    aria-label="Close video player"
                    className="w-9 h-9 rounded-full bg-[#0E3B2E] border border-[#5EBE97]/40 flex items-center justify-center text-[#D6F7E8] hover:border-[#5EBE97] transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="relative aspect-video bg-black">
                <video
                  key={activeFilm.id}
                  controls
                  autoPlay
                  loop
                  playsInline
                  poster={activeFilm.posterUrl}
                  className="w-full h-full object-contain"
                >
                  <source src={activeFilm.videoUrl} type="video/mp4" />
                </video>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
