"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/studioData";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";

interface ServicesSectionProps {
  onEnquireService: (serviceTitle: string) => void;
}

export function ServicesSection({ onEnquireService }: ServicesSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section id="services" className="relative z-10 py-24 sm:py-32 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Our Offerings · Sample Categories"
          title="Signature Services"
          scriptAccent="Tailored for Every Chapter"
          description="Explore our core photography and cinema disciplines. All service descriptions and categories are sample placeholders ready to be customized."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={prefersReduced ? undefined : { opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.65,
                delay: idx * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex"
            >
              <TiltCard className="w-full rounded-3xl flex">
                <article className="group glass-panel glass-panel-hover rounded-3xl overflow-hidden flex flex-col w-full">
                  {/* Photography Image */}
                  <div className="relative aspect-[16/11] w-full overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071D16] via-[#071D16]/20 to-transparent" />
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#071D16]/75 backdrop-blur-md border border-[#5EBE97]/35 text-[11px] uppercase tracking-[0.18em] text-[#5EBE97] transition-transform duration-300 group-hover:translate-x-1">
                      {service.tagline}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-display text-2xl sm:text-3xl tracking-wider text-[#D6F7E8] group-hover:text-[#5EBE97] transition-colors">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-[#D6F7E8]/75 leading-relaxed font-light">
                        {service.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#5EBE97]/15 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => onEnquireService(service.title)}
                        className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-medium text-[#5EBE97] hover:text-[#D6F7E8] transition-colors cursor-pointer"
                      >
                        <span>Enquire Now</span>
                        <span className="w-7 h-7 rounded-full bg-[#174D38]/70 border border-[#5EBE97]/40 flex items-center justify-center transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5 group-hover:bg-[#2E7D5B]">
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </button>
                    </div>
                  </div>
                </article>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
