"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { PACKAGES } from "@/data/studioData";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LiquidButton } from "@/components/ui/LiquidButton";
import { TiltCard } from "@/components/ui/TiltCard";

interface PackagesSectionProps {
  onSelectPackage: (packageName: string) => void;
}

export function PackagesSection({ onSelectPackage }: PackagesSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section id="packages" className="relative z-10 py-24 sm:py-32 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Sample Tiers · No Online Payment"
          title="Packages &amp; Pricing"
          scriptAccent="Curated Investments"
          description="Sample photography and cinema packages for demonstration. Final tailored quotes are shared upon enquiry."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
          {PACKAGES.map((pkg, idx) => (
            <motion.div
              key={pkg.id}
              initial={prefersReduced ? undefined : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.65, delay: idx * 0.08 }}
              className="flex"
            >
              <TiltCard maxTilt={4} className="w-full rounded-3xl flex">
                <div
                  className={`relative w-full glass-panel glass-panel-hover rounded-3xl p-7 sm:p-8 flex flex-col justify-between ${
                    pkg.highlighted
                      ? "border-[#5EBE97]/60 shadow-[0_25px_70px_rgba(94,190,151,0.16)]"
                      : ""
                  }`}
                >
                  {pkg.highlighted && (
                    <div className="absolute -top-3.5 right-6 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#2E7D5B] border border-[#5EBE97] text-[11px] uppercase tracking-[0.18em] text-[#D6F7E8] shadow-lg">
                      <Sparkles className="w-3 h-3" />
                      <span>Recommended Sample</span>
                    </div>
                  )}

                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#5EBE97]">
                      {pkg.subtitle}
                    </p>
                    <h3 className="font-display text-3xl sm:text-4xl tracking-wider text-[#D6F7E8] mt-1">
                      {pkg.name}
                    </h3>
                    <p className="mt-3 font-display text-2xl sm:text-3xl text-[#5EBE97] tracking-wide">
                      {pkg.samplePrice}
                    </p>

                    <div className="mt-6 pt-6 border-t border-[#5EBE97]/20 space-y-3">
                      {pkg.inclusions.map((inc) => (
                        <div key={inc} className="flex items-start gap-3">
                          <span className="mt-0.5 w-5 h-5 rounded-full bg-[#174D38] border border-[#5EBE97]/40 flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3 text-[#5EBE97]" />
                          </span>
                          <span className="text-sm text-[#D6F7E8]/85 font-light">
                            {inc}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Included Services Tags */}
                    <div className="mt-6 flex flex-wrap gap-2">
                      {pkg.services.map((svc) => (
                        <span
                          key={svc}
                          className="px-2.5 py-1 rounded-full bg-[#071D16]/70 border border-[#5EBE97]/25 text-[11px] text-[#D6F7E8]/75"
                        >
                          {svc}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-[#5EBE97]/15">
                    <LiquidButton
                      variant={pkg.highlighted ? "primary" : "ghost"}
                      onClick={() => onSelectPackage(pkg.name)}
                      className="w-full justify-center"
                    >
                      Enquire Now
                    </LiquidButton>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
