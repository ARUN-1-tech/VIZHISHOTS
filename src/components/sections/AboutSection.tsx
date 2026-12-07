"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Award, Camera } from "lucide-react";
import { ABOUT_DATA } from "@/data/studioData";
import { SectionHeading } from "@/components/ui/SectionHeading";

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const primaryFrameRef = useRef<HTMLDivElement>(null);
  const secondaryFrameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (primaryFrameRef.current) {
        gsap.fromTo(
          primaryFrameRef.current,
          { clipPath: "inset(10% 0% 0% 0% round 24px)", scale: 0.96, opacity: 0.4 },
          {
            clipPath: "inset(0% 0% 0% 0% round 24px)",
            scale: 1,
            opacity: 1,
            duration: 1.35,
            ease: "power3.out",
            scrollTrigger: {
              trigger: primaryFrameRef.current,
              start: "top 80%",
              once: true,
            },
          }
        );
      }

      if (secondaryFrameRef.current) {
        gsap.to(secondaryFrameRef.current, {
          y: -26,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative z-10 py-16 sm:py-24 lg:py-32 px-4 sm:px-6"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow={ABOUT_DATA.eyebrow}
          title={ABOUT_DATA.heading}
          scriptAccent="Behind the Lens"
          align="left"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Interactive Layered Photography */}
          <div className="lg:col-span-6 relative">
            <div
              ref={primaryFrameRef}
              className="relative rounded-3xl overflow-hidden border border-[#5EBE97]/30 aspect-[4/5] shadow-[0_25px_70px_rgba(0,0,0,0.55)] group"
            >
              <Image
                src={ABOUT_DATA.primaryImage}
                alt="Photographer framing a shot in natural light"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071D16]/85 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                <div>
                  <p className="font-display text-2xl tracking-wider text-[#D6F7E8]">
                    {ABOUT_DATA.leadPhotographer}
                  </p>
                  <p className="text-xs text-[#5EBE97] tracking-widest uppercase">
                    {ABOUT_DATA.role}
                  </p>
                </div>
                <span className="w-10 h-10 rounded-full glass-panel flex items-center justify-center transition-transform duration-500 group-hover:rotate-12">
                  <Camera className="w-4 h-4 text-[#5EBE97]" />
                </span>
              </div>
            </div>

            {/* Overlapping Secondary Detail Frame with GSAP Parallax */}
            <div
              ref={secondaryFrameRef}
              className="hidden sm:block absolute -bottom-8 -right-4 lg:-right-8 w-48 md:w-56 aspect-[4/3] rounded-2xl overflow-hidden border border-[#5EBE97]/45 shadow-[0_20px_50px_rgba(0,0,0,0.7)] transition-transform duration-500 hover:scale-105"
            >
              <Image
                src={ABOUT_DATA.secondaryImage}
                alt="Studio camera lens and equipment"
                fill
                sizes="224px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-[#071D16]/25" />
            </div>
          </div>

          {/* Right: Emerald Glass Storytelling Panel & Demo Highlights */}
          <motion.div
            initial={prefersReduced ? undefined : { opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.95, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-8 md:p-10 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#5EBE97]">
                <Award className="w-4 h-4" />
                <span>Editorial Philosophy (Demo Copy)</span>
              </div>

              {ABOUT_DATA.storyParagraphs.map((paragraph, index) => (
                <motion.p
                  key={index}
                  initial={prefersReduced ? undefined : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.15 + index * 0.1 }}
                  className="text-sm sm:text-base text-[#D6F7E8]/85 leading-relaxed font-light"
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            {/* Studio Sample Achievements */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              {ABOUT_DATA.highlights.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={prefersReduced ? undefined : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.25 + idx * 0.12 }}
                  whileHover={prefersReduced ? undefined : { y: -4 }}
                  className="glass-panel glass-panel-hover rounded-2xl p-4 text-center"
                >
                  <p className="font-display text-3xl sm:text-4xl text-[#5EBE97] tracking-wider">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[11px] text-[#D6F7E8]/75 leading-snug">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
