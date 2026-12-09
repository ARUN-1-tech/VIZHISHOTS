"use client";

import React from "react";
import Image from "next/image";
import { SERVICES } from "@/data/studioData";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MobileCylinderCarousel } from "@/components/ui/MobileCylinderCarousel";

export function ServicesSection() {
  return (
    <section id="services" className="relative z-10 py-16 sm:py-24 lg:py-32 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Our Offerings · Sample Categories"
          title="Signature Services"
          scriptAccent="Tailored for Every Chapter"
          description="Explore our core photography and cinema disciplines. All service descriptions and categories are sample placeholders ready to be customized."
        />

        {/* Unified 3D Liquid-Glass Cylinder Carousel (Mobile & Desktop) */}
        <MobileCylinderCarousel
          variant="cylinder"
          itemWidthClass="w-[62vw] sm:w-[44vw] lg:w-[29vw]"
        >
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="group relative w-full h-[320px] sm:h-[370px] liquid-glass-card nav-sheen rounded-3xl overflow-hidden p-3 flex flex-col justify-between transition-all duration-500 hover:border-[#F0B354]/65"
            >
              {/* Specular Top Rim */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-[#FAF0DC]/55 to-transparent z-20"
              />

              <div className="relative aspect-[16/11] w-full rounded-2xl overflow-hidden border border-[#F0B354]/30">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 768px) 62vw, 30vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#120A05]/85 via-transparent to-transparent" />
                <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#120A05]/75 backdrop-blur-md border border-[#F0B354]/40 text-[9px] sm:text-[10px] uppercase tracking-[0.16em] text-[#F0B354]">
                  {service.tagline}
                </span>
              </div>

              <div className="px-1.5 pt-3 pb-1.5 flex-1 flex flex-col justify-start">
                <h3 className="font-display text-2xl sm:text-3xl tracking-wider text-[#FAF0DC] leading-tight truncate group-hover:text-[#F0B354] transition-colors">
                  {service.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-[#FAF0DC]/75 font-light leading-relaxed line-clamp-3">
                  {service.description}
                </p>
              </div>
            </article>
          ))}
        </MobileCylinderCarousel>
      </div>
    </section>
  );
}
