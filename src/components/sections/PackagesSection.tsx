"use client";

import React from "react";
import { Check, Sparkles } from "lucide-react";
import { PACKAGES } from "@/data/studioData";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MobileCylinderCarousel } from "@/components/ui/MobileCylinderCarousel";

export function PackagesSection() {
  return (
    <section id="packages" className="relative z-10 py-16 sm:py-24 lg:py-32 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Sample Tiers · No Online Payment"
          title="Packages &amp; Pricing"
          scriptAccent="Curated Investments"
          description="Sample photography and cinema packages for demonstration. Final tailored quotes are shared upon booking."
        />

        {/* Unified 3D Liquid-Glass Cylinder Carousel (Mobile & Desktop) */}
        <MobileCylinderCarousel
          variant="cylinder"
          itemWidthClass="w-[64vw] sm:w-[46vw] lg:w-[29vw]"
        >
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`relative w-full h-[415px] sm:h-[440px] liquid-glass-card nav-sheen rounded-3xl p-5 sm:p-7 flex flex-col justify-between overflow-hidden transition-all duration-500 hover:border-[#F0B354]/65 ${
                pkg.highlighted
                  ? "border-[#F0B354]/65 shadow-[0_25px_70px_rgba(240, 179, 84,0.2)]"
                  : ""
              }`}
            >
              {/* Specular Top Rim */}
              <div
                aria-hidden="true"
                className="absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-[#FAF0DC]/55 to-transparent"
              />

              {pkg.highlighted && (
                <div className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#B87A28]/90 border border-[#F0B354] text-[9px] sm:text-[10px] uppercase tracking-[0.16em] text-[#FAF0DC] shadow-lg">
                  <Sparkles className="w-3 h-3" />
                  <span>Popular</span>
                </div>
              )}

              <div>
                <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#F0B354] pr-16 truncate">
                  {pkg.subtitle}
                </p>
                <h3 className="font-display text-2xl sm:text-4xl tracking-wider text-[#FAF0DC] mt-1">
                  {pkg.name}
                </h3>
                <p className="mt-2 sm:mt-3 font-display text-xl sm:text-3xl text-[#F0B354] tracking-wide">
                  {pkg.samplePrice}
                </p>

                <div className="mt-4 sm:mt-5 pt-4 sm:pt-5 border-t border-[#F0B354]/20 space-y-2 sm:space-y-2.5">
                  {pkg.inclusions.slice(0, 4).map((inc) => (
                    <div key={inc} className="flex items-start gap-2.5">
                      <span className="mt-0.5 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#331E0F] border border-[#F0B354]/40 flex items-center justify-center shrink-0">
                        <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#F0B354]" />
                      </span>
                      <span className="text-[11px] sm:text-sm text-[#FAF0DC]/85 font-light leading-snug line-clamp-2">
                        {inc}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Included Services Tags */}
              <div className="mt-4 pt-3.5 border-t border-[#F0B354]/15 flex flex-wrap gap-1.5 sm:gap-2">
                {pkg.services.slice(0, 3).map((svc) => (
                  <span
                    key={svc}
                    className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-[#120A05]/75 border border-[#F0B354]/25 text-[10px] sm:text-[11px] text-[#FAF0DC]/75"
                  >
                    {svc}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </MobileCylinderCarousel>
      </div>
    </section>
  );
}
