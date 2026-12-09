"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowLeft, FolderOpen, Grid2X2, Images, Maximize2 } from "lucide-react";
import { PORTFOLIO_ALBUMS, type PortfolioAlbum } from "@/data/studioData";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FullscreenLightbox } from "@/components/sections/FullscreenLightbox";
import { TiltCard } from "@/components/ui/TiltCard";

export function PortfolioSection() {
  const [showAllAlbums, setShowAllAlbums] = useState(false);
  const [selectedAlbum, setSelectedAlbum] = useState<PortfolioAlbum | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const prefersReduced = useReducedMotion();

  const aspectClass = (aspect: "portrait" | "landscape" | "square") => {
    if (aspect === "portrait") return "aspect-[3/4]";
    if (aspect === "square") return "aspect-square";
    return "aspect-[4/3]";
  };

  const renderAlbumFolder = (album: PortfolioAlbum, idx: number) => {
    const backFileLeft = album.photos[1] ?? album.photos[0];
    const backFileRight = album.photos[2] ?? album.photos[0];
    const staggerOffset =
      idx % 2 === 0 ? "lg:-translate-y-12" : "lg:translate-y-20";

    return (
      <motion.div
        key={album.id}
        initial={prefersReduced ? undefined : { opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{
          duration: 0.85,
          delay: idx * 0.14,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={staggerOffset}
      >
        <TiltCard maxTilt={5} className="rounded-2xl sm:rounded-3xl">
          <button
            type="button"
            data-cursor="view"
            onClick={() => setSelectedAlbum(album)}
            className="group relative w-full text-left focus:outline-none cursor-pointer pt-5 sm:pt-7"
          >
            {/* LAYER 1: Liquid-Glass Back Plate & Folder Tab */}
            <div className="absolute inset-x-1.5 sm:inset-x-2 top-0 bottom-3 sm:bottom-4 rounded-2xl sm:rounded-3xl liquid-glass-folder-back z-0 transition-transform duration-500 group-hover:-translate-y-1">
              <div className="absolute -top-3 sm:-top-4 left-3 sm:left-5 w-20 sm:w-28 h-4 sm:h-5 rounded-t-xl sm:rounded-t-2xl liquid-glass-folder-back border-b-0 flex items-center px-2 sm:px-3 transition-all duration-300 group-hover:w-24 sm:group-hover:w-32">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F0B354]/80 mr-1.5 sm:mr-2" />
                <span className="text-[8px] sm:text-[9px] uppercase tracking-[0.18em] text-[#FAF0DC]/70 truncate">
                  Album 0{idx + 1}
                </span>
              </div>
            </div>

            {/* LAYER 2: Stacked Photo Files Arranged at the Back */}
            <div
              aria-hidden="true"
              className="absolute inset-x-3 sm:inset-x-5 top-1.5 sm:top-2 h-24 sm:h-36 z-10 pointer-events-none"
            >
              <div className="absolute left-0.5 sm:left-1 top-1 w-[56%] aspect-[4/3] rounded-xl sm:rounded-2xl overflow-hidden border border-[#FAF0DC]/25 shadow-[0_12px_30px_rgba(0,0,0,0.55)] -rotate-6 origin-bottom-left transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-5 group-hover:-translate-x-2 group-hover:-rotate-10">
                <Image
                  src={backFileLeft.src}
                  alt=""
                  fill
                  sizes="220px"
                  className="object-cover brightness-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#120A05]/60 to-transparent" />
              </div>

              <div className="absolute right-0.5 sm:right-1 top-0 w-[56%] aspect-[4/3] rounded-xl sm:rounded-2xl overflow-hidden border border-[#F0B354]/35 shadow-[0_14px_34px_rgba(0,0,0,0.6)] rotate-5 origin-bottom-right transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-7 group-hover:translate-x-2 group-hover:rotate-9">
                <Image
                  src={backFileRight.src}
                  alt=""
                  fill
                  sizes="220px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#120A05]/55 to-transparent" />
              </div>
            </div>

            {/* LAYER 3: Front Liquid-Glass Folder Pocket */}
            <div className="relative z-20 mt-5 sm:mt-8 liquid-glass-folder liquid-sheen-hover rounded-2xl sm:rounded-3xl overflow-hidden p-2 sm:p-3 transition-all duration-500 group-hover:border-[#F0B354]/60 group-hover:shadow-[0_28px_65px_rgba(0,0,0,0.6),0_0_38px_rgba(240, 179, 84,0.22)]">
              <div className="absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-[#FAF0DC]/45 to-transparent" />

              <div className="relative aspect-[4/3] w-full rounded-xl sm:rounded-2xl overflow-hidden border border-[#F0B354]/20">
                <Image
                  src={album.coverImage}
                  alt={album.title}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#120A05]/90 via-[#120A05]/25 to-transparent" />

                <div className="absolute top-2 right-2 sm:top-2.5 sm:right-2.5 inline-flex items-center gap-1 px-2 sm:px-2.5 py-0.5 rounded-full bg-[#120A05]/75 backdrop-blur-md border border-[#F0B354]/35 text-[9px] sm:text-[10px] text-[#FAF0DC]">
                  <Images className="w-3 h-3 text-[#F0B354]" />
                  <span>{album.photoCount}</span>
                </div>

                <div className="absolute bottom-2 left-2.5 right-2.5 sm:bottom-3 sm:left-3.5 sm:right-3.5 flex items-end justify-between gap-1.5">
                  <div className="min-w-0">
                    <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.16em] text-[#F0B354] truncate">
                      {album.category}
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl tracking-wider text-[#FAF0DC] leading-tight truncate">
                      {album.title}
                    </h3>
                  </div>
                  <span className="hidden sm:flex w-8 h-8 rounded-full bg-[#331E0F]/85 border border-[#F0B354]/45 items-center justify-center text-[#FAF0DC] group-hover:bg-[#B87A28] group-hover:scale-110 transition-all duration-300 shrink-0">
                    <FolderOpen className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>

              <p className="hidden sm:block px-1.5 pt-2.5 pb-1 text-[11px] text-[#FAF0DC]/80 font-light truncate">
                {album.subtitle}
              </p>
            </div>
          </button>
        </TiltCard>
      </motion.div>
    );
  };

  const featuredAlbums = PORTFOLIO_ALBUMS.slice(0, 3);
  const remainingAlbums = PORTFOLIO_ALBUMS.slice(3);

  return (
    <section id="portfolio" className="relative z-10 py-16 sm:py-24 lg:py-32 px-4 sm:px-6">
      <div id="albums" className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Public Portfolio & Albums"
          title="Curated Galleries"
          scriptAccent="Moments Preserved"
          description="Select any liquid-glass album folder below to explore the stacked photography files inside the masonry showcase and fullscreen lightbox."
        />

        <AnimatePresence mode="wait">
          {!selectedAlbum && !showAllAlbums ? (
            /* STAGE 1: 4 Folders (3 Featured + 1 "All Albums" Folder) */
            <motion.div
              key="featured-4-folders"
              initial={prefersReduced ? undefined : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -18 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-2 lg:grid-cols-4 gap-x-3.5 sm:gap-x-6 gap-y-6 sm:gap-y-10 pt-4 lg:pt-14 lg:pb-24"
            >
              {featuredAlbums.map((album, idx) => renderAlbumFolder(album, idx))}

              {/* 4th Folder: "All Albums" Opener (Down half-step on desktop) */}
              <motion.div
                initial={prefersReduced ? undefined : { opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.85,
                  delay: 0.42,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="lg:translate-y-20"
              >
                <TiltCard maxTilt={5} className="rounded-2xl sm:rounded-3xl">
                  <button
                    type="button"
                    data-cursor="view"
                    onClick={() => setShowAllAlbums(true)}
                    className="group relative w-full text-left focus:outline-none cursor-pointer pt-5 sm:pt-7"
                  >
                    {/* Back Folder Tab */}
                    <div className="absolute inset-x-1.5 sm:inset-x-2 top-0 bottom-3 sm:bottom-4 rounded-2xl sm:rounded-3xl liquid-glass-folder-back z-0 transition-transform duration-500 group-hover:-translate-y-1">
                      <div className="absolute -top-3 sm:-top-4 left-3 sm:left-5 w-24 sm:w-32 h-4 sm:h-5 rounded-t-xl sm:rounded-t-2xl liquid-glass-folder-back border-b-0 flex items-center px-2 sm:px-3 transition-all duration-300 group-hover:w-28 sm:group-hover:w-36">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#F0B354] mr-1.5 sm:mr-2 animate-pulse" />
                        <span className="text-[8px] sm:text-[9px] uppercase tracking-[0.18em] text-[#F0B354] truncate">
                          {PORTFOLIO_ALBUMS.length} Collections
                        </span>
                      </div>
                    </div>

                    {/* Stacked Files from Remaining Albums */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-3 sm:inset-x-5 top-1.5 sm:top-2 h-24 sm:h-36 z-10 pointer-events-none"
                    >
                      <div className="absolute left-0.5 sm:left-1 top-1 w-[56%] aspect-[4/3] rounded-xl sm:rounded-2xl overflow-hidden border border-[#FAF0DC]/25 shadow-[0_12px_30px_rgba(0,0,0,0.55)] -rotate-6 origin-bottom-left transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-5 group-hover:-translate-x-2 group-hover:-rotate-10">
                        <Image
                          src={remainingAlbums[0]?.coverImage ?? PORTFOLIO_ALBUMS[0].coverImage}
                          alt=""
                          fill
                          sizes="220px"
                          className="object-cover brightness-90"
                        />
                      </div>
                      <div className="absolute right-0.5 sm:right-1 top-0 w-[56%] aspect-[4/3] rounded-xl sm:rounded-2xl overflow-hidden border border-[#F0B354]/35 shadow-[0_14px_34px_rgba(0,0,0,0.6)] rotate-5 origin-bottom-right transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-7 group-hover:translate-x-2 group-hover:rotate-9">
                        <Image
                          src={remainingAlbums[1]?.coverImage ?? PORTFOLIO_ALBUMS[1].coverImage}
                          alt=""
                          fill
                          sizes="220px"
                          className="object-cover"
                        />
                      </div>
                    </div>

                    {/* Front Liquid-Glass "All Albums" Folder */}
                    <div className="relative z-20 mt-5 sm:mt-8 liquid-glass-folder liquid-sheen-hover rounded-2xl sm:rounded-3xl overflow-hidden p-2 sm:p-3 transition-all duration-500 border-[#F0B354]/45 group-hover:border-[#F0B354]/80 group-hover:shadow-[0_28px_65px_rgba(0,0,0,0.6),0_0_38px_rgba(240, 179, 84,0.28)]">
                      <div className="absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-[#FAF0DC]/55 to-transparent" />

                      <div className="relative aspect-[4/3] w-full rounded-xl sm:rounded-2xl overflow-hidden border border-[#F0B354]/30 bg-[#120A05]">
                        <Image
                          src={remainingAlbums[2]?.coverImage ?? PORTFOLIO_ALBUMS[2].coverImage}
                          alt="All Albums"
                          fill
                          sizes="(max-width: 768px) 50vw, 25vw"
                          className="object-cover opacity-55 transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#120A05]/95 via-[#1F1209]/55 to-[#120A05]/40" />

                        <div className="absolute top-2 right-2 sm:top-2.5 sm:right-2.5 inline-flex items-center gap-1 px-2 sm:px-2.5 py-0.5 rounded-full bg-[#120A05]/80 backdrop-blur-md border border-[#F0B354]/45 text-[9px] sm:text-[10px] text-[#F0B354]">
                          <Grid2X2 className="w-3 h-3" />
                          <span>All {PORTFOLIO_ALBUMS.length}</span>
                        </div>

                        <div className="absolute inset-x-2.5 bottom-2.5 sm:inset-x-3.5 sm:bottom-3 flex items-end justify-between gap-1.5">
                          <div className="min-w-0">
                            <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.16em] text-[#F0B354]">
                              Enter To View
                            </p>
                            <h3 className="font-display text-xl sm:text-2xl tracking-wider text-[#FAF0DC] leading-tight">
                              All Albums
                            </h3>
                          </div>
                          <span className="hidden sm:flex w-8 h-8 rounded-full bg-[#B87A28] border border-[#F0B354] items-center justify-center text-[#FAF0DC] group-hover:scale-110 transition-transform">
                            <Grid2X2 className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>

                      <p className="hidden sm:block px-1.5 pt-2.5 pb-1 text-[11px] text-[#FAF0DC]/80 font-light truncate">
                        Browse every public photography collection
                      </p>
                    </div>
                  </button>
                </TiltCard>
              </motion.div>
            </motion.div>
          ) : !selectedAlbum && showAllAlbums ? (
            /* STAGE 1B: Expanded All 6 Albums View */
            <motion.div
              key="all-albums-grid"
              initial={prefersReduced ? undefined : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -18 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-6"
            >
              <div className="glass-panel rounded-3xl p-4 sm:px-6 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setShowAllAlbums(false)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#331E0F]/75 border border-[#F0B354]/40 text-xs uppercase tracking-[0.16em] text-[#FAF0DC] hover:border-[#F0B354] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5 text-[#F0B354]" />
                  <span>Back</span>
                </button>
                <p className="text-xs uppercase tracking-[0.2em] text-[#F0B354]">
                  All {PORTFOLIO_ALBUMS.length} Public Albums
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-3.5 sm:gap-x-7 gap-y-6 sm:gap-y-12 pt-2">
                {PORTFOLIO_ALBUMS.map((album, idx) => renderAlbumFolder(album, idx))}
              </div>
            </motion.div>
          ) : (
            /* STAGE 2: Immersive Masonry Gallery */
            <motion.div
              key={`gallery-${selectedAlbum?.id}`}
              initial={prefersReduced ? undefined : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -16 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-8"
            >
              {/* Gallery Header & Quick Album Switcher */}
              <div className="glass-panel rounded-3xl p-4 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setSelectedAlbum(null)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#331E0F]/75 border border-[#F0B354]/40 text-xs uppercase tracking-[0.16em] text-[#FAF0DC] hover:border-[#F0B354] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5 text-[#F0B354]" />
                    <span>Albums</span>
                  </button>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#F0B354]">
                      {selectedAlbum?.category}
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl tracking-wider text-[#FAF0DC]">
                      {selectedAlbum?.title}
                    </h3>
                  </div>
                </div>

                {/* Quick Switch Pills */}
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 lg:pb-0">
                  {PORTFOLIO_ALBUMS.map((alb) => (
                    <button
                      key={alb.id}
                      type="button"
                      onClick={() => setSelectedAlbum(alb)}
                      className={`px-3.5 py-1.5 rounded-full text-xs whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                        alb.id === selectedAlbum?.id
                          ? "bg-[#B87A28] text-[#FAF0DC] border border-[#F0B354]"
                          : "bg-[#120A05]/60 text-[#FAF0DC]/70 border border-[#F0B354]/20 hover:border-[#F0B354]/50"
                      }`}
                    >
                      {alb.title}
                    </button>
                  ))}
                </div>
              </div>

              {/* Masonry Grid */}
              <div className="columns-2 lg:columns-3 gap-3 sm:gap-5 space-y-3 sm:space-y-5">
                {selectedAlbum?.photos.map((photo, index) => (
                  <motion.button
                    key={photo.id}
                    type="button"
                    data-cursor="view"
                    onClick={() => setLightboxIndex(index)}
                    initial={prefersReduced ? undefined : { opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    className="group relative block w-full break-inside-avoid rounded-2xl overflow-hidden border border-[#F0B354]/25 hover:border-[#F0B354]/70 shadow-[0_14px_40px_rgba(0,0,0,0.45)] hover:shadow-[0_20px_50px_rgba(240, 179, 84,0.18)] transition-all duration-500 cursor-zoom-in text-left"
                  >
                    <div className={`relative w-full ${aspectClass(photo.aspect)}`}>
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>

                    {/* Hover Information Reveal */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#120A05]/90 via-[#120A05]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4">
                      <div className="self-end w-9 h-9 rounded-full bg-[#1F1209]/80 border border-[#F0B354]/50 flex items-center justify-center text-[#FAF0DC]">
                        <Maximize2 className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="font-display text-2xl tracking-wider text-[#FAF0DC]">
                          {photo.title}
                        </p>
                        <p className="text-xs text-[#F0B354]">{photo.location}</p>
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Fullscreen Lightbox */}
      <FullscreenLightbox
        photos={selectedAlbum?.photos ?? []}
        currentIndex={lightboxIndex}
        albumTitle={selectedAlbum?.title ?? ""}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
}
