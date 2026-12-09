"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { Aperture, ArrowUpRight, Menu, X } from "lucide-react";
import { LiquidButton } from "@/components/ui/LiquidButton";
import { HERO_MEDIA, PORTFOLIO_ALBUMS, STUDIO_INFO } from "@/data/studioData";

interface NavbarProps {
  onBookDate: () => void;
}

const NAV_LINKS = [
  {
    label: "Home",
    href: "#home",
    tag: "Cinema Intro",
    thumb: HERO_MEDIA.posterUrl,
  },
  {
    label: "About",
    href: "#about",
    tag: "Our Story",
    thumb: HERO_MEDIA.floatingPhotos[0].src,
  },
  {
    label: "Services",
    href: "#services",
    tag: "Disciplines",
    thumb: HERO_MEDIA.floatingPhotos[1].src,
  },
  {
    label: "Portfolio",
    href: "#portfolio",
    tag: "Galleries",
    thumb: PORTFOLIO_ALBUMS[0].coverImage,
  },
  {
    label: "Films",
    href: "#films",
    tag: "4K Motion",
    thumb: PORTFOLIO_ALBUMS[1].coverImage,
  },
  {
    label: "Albums",
    href: "#albums",
    tag: "Collections",
    thumb: PORTFOLIO_ALBUMS[2].coverImage,
  },
  {
    label: "Contact",
    href: "#contact",
    tag: "Say Hello",
    thumb: HERO_MEDIA.floatingPhotos[3].src,
  },
];

function MagneticNavLink({
  label,
  href,
}: {
  label: string;
  href: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const prefersReduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 20 });
  const springY = useSpring(y, { stiffness: 300, damping: 20 });

  const handleMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * 0.22);
    y.set((e.clientY - (rect.top + rect.height / 2)) * 0.22);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      style={prefersReduced ? undefined : { x: springX, y: springY }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="relative inline-block text-xs uppercase tracking-[0.16em] text-[#FAF0DC]/85 hover:text-[#F0B354] transition-colors py-1.5 group"
    >
      <span>{label}</span>
      <span className="absolute left-0 bottom-0 w-full h-[1.5px] bg-[#F0B354] origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100" />
    </motion.a>
  );
}

export function Navbar({ onBookDate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <motion.header
        initial={prefersReduced ? undefined : { opacity: 0, y: -22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-[60] px-3 sm:px-6 pt-3 sm:pt-4 transition-all duration-500"
      >
        <nav
          aria-label="Primary Navigation"
          className={`relative mx-auto max-w-7xl rounded-full px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between transition-all duration-500 nav-sheen overflow-hidden ${
            scrolled || mobileOpen ? "glass-navbar-scrolled" : "glass-navbar"
          }`}
        >
          {/* Left: Brand Logo */}
          <a
            href="#home"
            onClick={() => setMobileOpen(false)}
            className="relative z-10 flex items-center gap-2.5 group focus:outline-none"
          >
            <span className="flex items-center justify-center w-9 h-9 rounded-full bg-[#331E0F]/80 border border-[#F0B354]/40 shadow-[0_0_16px_rgba(240, 179, 84,0.25)] group-hover:border-[#F0B354] transition-colors">
              <Aperture className="w-4 h-4 text-[#F0B354] transition-transform duration-500 group-hover:rotate-90" />
            </span>
            <div className="leading-none">
              <span className="block font-display text-xl sm:text-2xl tracking-[0.12em] text-[#FAF0DC]">
                VIZHISHOTS
              </span>
              <span className="block font-script text-xs sm:text-sm text-[#F0B354] -mt-1">
                Photography
              </span>
            </div>
          </a>

          {/* Centre: Desktop Navigation Links (Unchanged) */}
          <ul className="hidden lg:flex items-center gap-7 relative z-10">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <MagneticNavLink label={link.label} href={link.href} />
              </li>
            ))}
          </ul>

          {/* Right: CTA + Mobile Toggle */}
          <div className="relative z-10 flex items-center gap-2 sm:gap-3">
            <div className="hidden sm:block">
              <LiquidButton
                onClick={onBookDate}
                className="px-5 py-2 text-xs"
                ariaLabel="Book Your Date"
              >
                Book Your Date
              </LiquidButton>
            </div>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookDate();
              }}
              className="sm:hidden px-3.5 py-1.5 rounded-full liquid-btn text-[11px] font-medium tracking-wider text-[#FAF0DC] cursor-pointer"
            >
              Book
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#1F1209]/80 border border-[#F0B354]/45 text-[#FAF0DC] hover:border-[#F0B354] transition-all cursor-pointer active:scale-95"
            >
              {mobileOpen ? <X className="w-5 h-5 text-[#F0B354]" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Fullscreen Camera Viewfinder Menu Overlay (Mobile Only) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "circle(0% at 92% 4%)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at 92% 4%)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at 92% 4%)" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden fixed inset-0 z-50 bg-[#120A05]/96 backdrop-blur-2xl flex flex-col justify-between pt-24 pb-6 px-5 overflow-y-auto"
          >
            {/* Ambient Emerald Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 z-0"
              style={{
                background:
                  "radial-gradient(circle at 80% 18%, rgba(184, 122, 40, 0.25) 0%, transparent 45%), radial-gradient(circle at 18% 82%, rgba(240, 179, 84, 0.14) 0%, transparent 45%)",
              }}
            />

            {/* Viewfinder Frame Container */}
            <div className="relative z-10 flex-1 flex flex-col justify-between max-w-lg mx-auto w-full border border-[#F0B354]/20 rounded-3xl p-4 sm:p-6 bg-[#1F1209]/25">
              {/* Viewfinder Corner Brackets */}
              <span aria-hidden="true" className="absolute -top-px -left-px w-5 h-5 border-t-2 border-l-2 border-[#F0B354] rounded-tl-xl" />
              <span aria-hidden="true" className="absolute -top-px -right-px w-5 h-5 border-t-2 border-r-2 border-[#F0B354] rounded-tr-xl" />
              <span aria-hidden="true" className="absolute -bottom-px -left-px w-5 h-5 border-b-2 border-l-2 border-[#F0B354] rounded-bl-xl" />
              <span aria-hidden="true" className="absolute -bottom-px -right-px w-5 h-5 border-b-2 border-r-2 border-[#F0B354] rounded-br-xl" />

              {/* Camera Metadata Top Bar */}
              <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em] text-[#F0B354]/85 pb-3 border-b border-[#F0B354]/15">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F0B354] animate-pulse" />
                  <span>REC · MENU</span>
                </span>
                <span>ISO 100 · f/1.4 · 4K</span>
              </div>

              {/* Editorial Visual Navigation Links */}
              <ul className="my-4 space-y-2">
                {NAV_LINKS.map((link, idx) => (
                  <motion.li
                    key={link.label}
                    initial={prefersReduced ? undefined : { opacity: 0, x: -18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.12 + idx * 0.055,
                      duration: 0.4,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <a
                      href={link.href}
                      onClick={handleLinkClick}
                      className="group flex items-center justify-between gap-3 p-2 rounded-2xl hover:bg-[#331E0F]/55 active:scale-[0.98] transition-all border border-transparent hover:border-[#F0B354]/35"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        {/* Mini Preview Frame */}
                        <div className="relative w-12 h-9 rounded-xl overflow-hidden border border-[#F0B354]/35 shrink-0">
                          <Image
                            src={link.thumb}
                            alt=""
                            fill
                            sizes="48px"
                            className="object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                        </div>

                        <div className="min-w-0">
                          <div className="flex items-baseline gap-2">
                            <span className="text-[10px] font-mono text-[#F0B354]">
                              0{idx + 1}
                            </span>
                            <span className="font-display text-2xl tracking-[0.08em] text-[#FAF0DC] group-hover:text-[#F0B354] transition-colors">
                              {link.label}
                            </span>
                          </div>
                          <p className="text-[10px] uppercase tracking-[0.18em] text-[#FAF0DC]/55">
                            {link.tag}
                          </p>
                        </div>
                      </div>

                      <span className="w-8 h-8 rounded-full bg-[#120A05]/70 border border-[#F0B354]/30 flex items-center justify-center text-[#F0B354] group-hover:bg-[#B87A28] group-hover:text-[#FAF0DC] transition-colors shrink-0">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>

              {/* Viewfinder Bottom Studio Footer */}
              <div className="pt-3 border-t border-[#F0B354]/15 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-script text-lg text-[#F0B354] leading-none">
                    {STUDIO_INFO.brandSubtitle}
                  </p>
                  <p className="text-[10px] text-[#FAF0DC]/60 truncate mt-1">
                    {STUDIO_INFO.contact.email}
                  </p>
                </div>
                <LiquidButton
                  onClick={() => {
                    setMobileOpen(false);
                    onBookDate();
                  }}
                  className="px-4 py-2 text-xs shrink-0"
                >
                  Book Date
                </LiquidButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
