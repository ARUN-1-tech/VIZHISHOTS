"use client";

import React, { useEffect, useMemo, useRef, useState, useCallback } from "react";
import Image from "next/image";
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
  Play,
  X,
} from "lucide-react";
import {
  FILMS_DATA,
  type FilmCategory,
  type FilmItem,
} from "@/data/studioData";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";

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
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hovered, setHovered] = useState(false);
  const prefersReduced = useReducedMotion();

  const handleMouseEnter = () => {
    setHovered(true);
    if (!prefersReduced && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    setHovered(false);
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  return (
    <motion.div
      layout
      initial={prefersReduced ? undefined : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
    >
      <TiltCard maxTilt={4} className="rounded-3xl">
        <button
          type="button"
          data-cursor="play"
          onClick={onPlay}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          className="group relative w-full text-left glass-panel glass-panel-hover rounded-3xl overflow-hidden p-3 cursor-pointer focus:outline-none"
        >
          {/* Filmstrip Top Perforations */}
          <div
            aria-hidden="true"
            className="flex items-center justify-between px-3 pb-2 opacity-40 group-hover:opacity-80 transition-opacity"
          >
            <div className="flex items-center gap-1.5">
              {Array.from({ length: 6 }).map((_, i) => (
                <span
                  key={i}
                  className="w-2.5 h-1 rounded-sm bg-[#5EBE97]/50"
                />
              ))}
            </div>
            <span className="text-[10px] font-mono tracking-widest text-[#5EBE97]">
              REEL 0{index + 1}
            </span>
          </div>

          {/* Widescreen 16:9 Cinema Frame with Hover Preview */}
          <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-[#5EBE97]/25 bg-[#071D16]">
            <Image
              src={film.posterUrl}
              alt={film.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className={`object-cover transition-all duration-700 ${
                hovered ? "opacity-0 scale-105" : "opacity-100 group-hover:scale-105"
              }`}
            />

            <video
              ref={videoRef}
              muted
              loop
              playsInline
              preload="none"
              poster={film.posterUrl}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                hovered ? "opacity-100" : "opacity-0"
              }`}
            >
              <source src={film.videoUrl} type="video/mp4" />
            </video>

            <div className="absolute inset-0 bg-gradient-to-t from-[#071D16]/90 via-[#071D16]/20 to-transparent" />

            {/* Top Badges */}
            <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
              <span className="px-2.5 py-1 rounded-full bg-[#071D16]/75 backdrop-blur-md border border-[#5EBE97]/35 text-[10px] uppercase tracking-[0.18em] text-[#5EBE97]">
                {film.category}
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#071D16]/75 backdrop-blur-md border border-[#5EBE97]/30 text-[11px] font-mono text-[#D6F7E8]">
                <Clock className="w-3 h-3 text-[#5EBE97]" />
                <span>{film.duration}</span>
              </span>
            </div>

            {/* Center Play Button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="w-12 h-12 rounded-full liquid-btn flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                <Play className="w-4 h-4 text-[#D6F7E8] fill-[#D6F7E8] ml-0.5" />
              </span>
            </div>
          </div>

          {/* Film Details Footer */}
          <div className="px-2 pt-3.5 pb-1.5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#5EBE97] truncate">
                {film.couple}
              </p>
              <span className="text-[11px] text-[#D6F7E8]/55 truncate">
                {film.location}
              </span>
            </div>
            <h4 className="font-display text-2xl sm:text-3xl tracking-wider text-[#D6F7E8] mt-1 group-hover:text-[#5EBE97] transition-colors">
              {film.title}
            </h4>
            <p className="mt-1 text-xs text-[#D6F7E8]/75 font-light line-clamp-2">
              {film.synopsis}
            </p>
          </div>
        </button>
      </TiltCard>
    </motion.div>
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
    <section id="films" className="relative z-10 py-24 sm:py-32 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Cinematic Motion · Video Gallery"
          title="Wedding Films"
          scriptAccent="In Motion & Sound"
          description="Hover any widescreen reel for a live preview, filter by film style, or launch the immersive emerald cinema player."
        />

        {/* Large Featured Cinema Stage */}
        <div
          ref={stageRef}
          data-cursor="play"
          className="group relative rounded-[2rem] overflow-hidden border border-[#5EBE97]/30 shadow-[0_30px_90px_rgba(0,0,0,0.65)] aspect-[16/9] max-h-[580px] w-full cursor-pointer"
          onClick={() => setActiveFilmId(featured.id)}
        >
          <Image
            src={featured.posterUrl}
            alt={featured.title}
            fill
            sizes="100vw"
            className="object-cover transition-transform duration-1000 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071D16] via-[#071D16]/35 to-[#071D16]/40" />

          {/* Top Meta */}
          <div className="absolute top-5 left-5 right-5 flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel text-[11px] uppercase tracking-[0.2em] text-[#5EBE97]">
              <Film className="w-3.5 h-3.5" />
              <span>Featured Sample Film</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-panel text-xs font-mono text-[#D6F7E8]">
              <Clock className="w-3.5 h-3.5 text-[#5EBE97]" />
              <span>{featured.duration}</span>
            </span>
          </div>

          {/* Center Custom Liquid-Glass Play Button */}
          <div className="absolute inset-0 flex items-center justify-center">
            <button
              type="button"
              aria-label={`Play ${featured.title}`}
              className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full liquid-btn flex items-center justify-center group-hover:scale-110 transition-transform duration-500 cursor-pointer"
            >
              <span className="absolute inset-0 rounded-full border border-[#5EBE97]/50 animate-ping opacity-30" />
              <Play className="w-8 h-8 sm:w-9 sm:h-9 text-[#D6F7E8] fill-[#D6F7E8] ml-1" />
            </button>
          </div>

          {/* Bottom Film Info */}
          <div className="absolute bottom-5 sm:bottom-8 left-5 sm:left-8 right-5 sm:right-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#5EBE97]">
                {featured.couple}
              </p>
              <h3 className="font-display text-3xl sm:text-5xl tracking-wider text-[#D6F7E8] mt-1">
                {featured.title}
              </h3>
              <p className="mt-1.5 max-w-xl text-xs sm:text-sm text-[#D6F7E8]/80 font-light hidden sm:block">
                {featured.synopsis}
              </p>
            </div>
            <div className="inline-flex items-center gap-1.5 text-xs text-[#D6F7E8]/80">
              <MapPin className="w-3.5 h-3.5 text-[#5EBE97]" />
              <span>{featured.location}</span>
            </div>
          </div>
        </div>

        {/* Widescreen Video Gallery Filter Bar */}
        <div className="mt-12 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-panel rounded-3xl p-4 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-full bg-[#174D38]/80 border border-[#5EBE97]/40 flex items-center justify-center">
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

          <div className="flex flex-wrap gap-2">
            {FILM_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`relative px-4 py-1.5 rounded-full text-xs transition-colors cursor-pointer ${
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

        {/* Widescreen Filmstrip Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredReels.map((reel, idx) => (
              <FilmstripCard
                key={reel.id}
                film={reel}
                index={idx}
                onPlay={() => setActiveFilmId(reel.id)}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Immersive Video Player Modal with Prev / Next Film Navigation */}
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
            className="fixed inset-0 z-[100] bg-[#071D16]/95 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-8"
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
              <div className="flex items-center justify-between px-5 py-4 border-b border-[#5EBE97]/20">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#5EBE97]">
                    {activeFilm.category} · {activeFilm.couple} ·{" "}
                    {activeFilmIndex + 1} / {allFilms.length}
                  </p>
                  <h3 className="font-display text-2xl tracking-wider text-[#D6F7E8]">
                    {activeFilm.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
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
