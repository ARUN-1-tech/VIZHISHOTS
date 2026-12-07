"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowLeft, FolderOpen, Images, Maximize2 } from "lucide-react";
import { PORTFOLIO_ALBUMS, type PortfolioAlbum } from "@/data/studioData";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FullscreenLightbox } from "@/components/sections/FullscreenLightbox";
import { TiltCard } from "@/components/ui/TiltCard";

export function PortfolioSection() {
  const [selectedAlbum, setSelectedAlbum] = useState<PortfolioAlbum | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const prefersReduced = useReducedMotion();

  const aspectClass = (aspect: "portrait" | "landscape" | "square") => {
    if (aspect === "portrait") return "aspect-[3/4]";
    if (aspect === "square") return "aspect-square";
    return "aspect-[4/3]";
  };

  return (
    <section id="portfolio" className="relative z-10 py-24 sm:py-32 px-4 sm:px-6">
      <div id="albums" className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Public Portfolio & Albums"
          title="Curated Galleries"
          scriptAccent="Moments Preserved"
          description="Select any liquid-glass album folder below to explore the stacked photography files inside the masonry showcase and fullscreen lightbox."
        />

        <AnimatePresence mode="wait">
          {!selectedAlbum ? (
            /* STAGE 1: Liquid-Glass Folders with Stacked Photo Files Arranged at the Back */
            <motion.div
              key="album-folders"
              initial={prefersReduced ? undefined : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -18 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12 pt-4"
            >
              {PORTFOLIO_ALBUMS.map((album, idx) => {
                const backFileLeft = album.photos[1] ?? album.photos[0];
                const backFileRight = album.photos[2] ?? album.photos[0];

                return (
                  <motion.div
                    key={album.id}
                    initial={prefersReduced ? undefined : { opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{
                      duration: 0.65,
                      delay: idx * 0.07,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <TiltCard maxTilt={5} className="rounded-3xl">
                      <button
                        type="button"
                        data-cursor="view"
                        onClick={() => setSelectedAlbum(album)}
                        className="group relative w-full text-left focus:outline-none cursor-pointer pt-7"
                      >
                        {/* LAYER 1: Liquid-Glass Back Plate & Folder Tab */}
                        <div className="absolute inset-x-2 top-0 bottom-4 rounded-3xl liquid-glass-folder-back z-0 transition-transform duration-500 group-hover:-translate-y-1">
                          {/* Folder Tab */}
                          <div className="absolute -top-4 left-5 w-32 h-5 rounded-t-2xl liquid-glass-folder-back border-b-0 flex items-center px-3.5 transition-all duration-300 group-hover:w-36">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#5EBE97]/80 mr-2" />
                            <span className="text-[9px] uppercase tracking-[0.22em] text-[#D6F7E8]/70 truncate">
                              Album 0{idx + 1}
                            </span>
                          </div>
                        </div>

                        {/* LAYER 2: Stacked Photo Files Arranged at the Back */}
                        <div
                          aria-hidden="true"
                          className="absolute inset-x-5 top-2 h-40 z-10 pointer-events-none"
                        >
                          {/* Back-Left File */}
                          <div className="absolute left-1 top-1 w-[58%] aspect-[4/3] rounded-2xl overflow-hidden border border-[#D6F7E8]/25 shadow-[0_12px_30px_rgba(0,0,0,0.55)] -rotate-6 origin-bottom-left transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-5 group-hover:-translate-x-2 group-hover:-rotate-10">
                            <Image
                              src={backFileLeft.src}
                              alt=""
                              fill
                              sizes="220px"
                              className="object-cover brightness-90"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#071D16]/60 to-transparent" />
                          </div>

                          {/* Back-Right File */}
                          <div className="absolute right-1 top-0 w-[58%] aspect-[4/3] rounded-2xl overflow-hidden border border-[#5EBE97]/35 shadow-[0_14px_34px_rgba(0,0,0,0.6)] rotate-5 origin-bottom-right transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-7 group-hover:translate-x-2 group-hover:rotate-9">
                            <Image
                              src={backFileRight.src}
                              alt=""
                              fill
                              sizes="220px"
                              className="object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#071D16]/55 to-transparent" />
                          </div>
                        </div>

                        {/* LAYER 3: Front Liquid-Glass Folder Pocket */}
                        <div className="relative z-20 mt-8 liquid-glass-folder liquid-sheen-hover rounded-3xl overflow-hidden p-3.5 transition-all duration-500 group-hover:border-[#5EBE97]/60 group-hover:shadow-[0_28px_65px_rgba(0,0,0,0.6),0_0_38px_rgba(94,190,151,0.22)]">
                          {/* Subtle top glass rim */}
                          <div className="absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-[#D6F7E8]/45 to-transparent" />

                          <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-[#5EBE97]/20">
                            <Image
                              src={album.coverImage}
                              alt={album.title}
                              fill
                              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#071D16]/90 via-[#071D16]/25 to-transparent" />

                            <div className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#071D16]/75 backdrop-blur-md border border-[#5EBE97]/35 text-[11px] text-[#D6F7E8]">
                              <Images className="w-3.5 h-3.5 text-[#5EBE97]" />
                              <span>{album.photoCount} Files</span>
                            </div>

                            <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-2">
                              <div>
                                <p className="text-[11px] uppercase tracking-[0.2em] text-[#5EBE97]">
                                  {album.category}
                                </p>
                                <h3 className="font-display text-3xl tracking-wider text-[#D6F7E8]">
                                  {album.title}
                                </h3>
                              </div>
                              <span className="w-10 h-10 rounded-full bg-[#174D38]/85 border border-[#5EBE97]/45 flex items-center justify-center text-[#D6F7E8] group-hover:bg-[#2E7D5B] group-hover:scale-110 transition-all duration-300 shadow-[0_0_16px_rgba(94,190,151,0.25)]">
                                <FolderOpen className="w-4 h-4" />
                              </span>
                            </div>
                          </div>

                          <p className="px-2 pt-3 pb-1 text-xs text-[#D6F7E8]/80 font-light">
                            {album.subtitle}
                          </p>
                        </div>
                      </button>
                    </TiltCard>
                  </motion.div>
                );
              })}
            </motion.div>
          ) : (
            /* STAGE 2: Immersive Masonry Gallery */
            <motion.div
              key={`gallery-${selectedAlbum.id}`}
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
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#174D38]/75 border border-[#5EBE97]/40 text-xs uppercase tracking-[0.16em] text-[#D6F7E8] hover:border-[#5EBE97] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5 text-[#5EBE97]" />
                    <span>All Albums</span>
                  </button>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#5EBE97]">
                      {selectedAlbum.category}
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl tracking-wider text-[#D6F7E8]">
                      {selectedAlbum.title}
                    </h3>
                  </div>
                </div>

                {/* Quick Switch Pills */}
                <div className="flex flex-wrap gap-2">
                  {PORTFOLIO_ALBUMS.map((alb) => (
                    <button
                      key={alb.id}
                      type="button"
                      onClick={() => setSelectedAlbum(alb)}
                      className={`px-3.5 py-1.5 rounded-full text-xs transition-all cursor-pointer ${
                        alb.id === selectedAlbum.id
                          ? "bg-[#2E7D5B] text-[#D6F7E8] border border-[#5EBE97]"
                          : "bg-[#071D16]/60 text-[#D6F7E8]/70 border border-[#5EBE97]/20 hover:border-[#5EBE97]/50"
                      }`}
                    >
                      {alb.title}
                    </button>
                  ))}
                </div>
              </div>

              {/* Masonry Grid */}
              <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
                {selectedAlbum.photos.map((photo, index) => (
                  <motion.button
                    key={photo.id}
                    type="button"
                    data-cursor="view"
                    onClick={() => setLightboxIndex(index)}
                    initial={prefersReduced ? undefined : { opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    className="group relative block w-full break-inside-avoid rounded-2xl overflow-hidden border border-[#5EBE97]/25 hover:border-[#5EBE97]/70 shadow-[0_14px_40px_rgba(0,0,0,0.45)] hover:shadow-[0_20px_50px_rgba(94,190,151,0.18)] transition-all duration-500 cursor-zoom-in text-left"
                  >
                    <div className={`relative w-full ${aspectClass(photo.aspect)}`}>
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>

                    {/* Hover Information Reveal */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071D16]/90 via-[#071D16]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4">
                      <div className="self-end w-9 h-9 rounded-full bg-[#0E3B2E]/80 border border-[#5EBE97]/50 flex items-center justify-center text-[#D6F7E8]">
                        <Maximize2 className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="font-display text-2xl tracking-wider text-[#D6F7E8]">
                          {photo.title}
                        </p>
                        <p className="text-xs text-[#5EBE97]">{photo.location}</p>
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
