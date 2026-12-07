"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { Aperture, Menu, X } from "lucide-react";
import { LiquidButton } from "@/components/ui/LiquidButton";

interface NavbarProps {
  onBookDate: () => void;
}

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Films", href: "#films" },
  { label: "Albums", href: "#albums" },
  { label: "Contact", href: "#contact" },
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
      className="relative inline-block text-xs uppercase tracking-[0.16em] text-[#D6F7E8]/85 hover:text-[#5EBE97] transition-colors py-1.5 group"
    >
      <span>{label}</span>
      <span className="absolute left-0 bottom-0 w-full h-[1.5px] bg-[#5EBE97] origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100" />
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

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <motion.header
      initial={prefersReduced ? undefined : { opacity: 0, y: -22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4 transition-all duration-500"
    >
      <nav
        aria-label="Primary Navigation"
        className={`relative mx-auto max-w-7xl rounded-full px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between transition-all duration-500 nav-sheen overflow-hidden ${
          scrolled ? "glass-navbar-scrolled" : "glass-navbar"
        }`}
      >
        {/* Left: Brand Logo */}
        <a
          href="#home"
          className="relative z-10 flex items-center gap-2.5 group focus:outline-none"
        >
          <span className="flex items-center justify-center w-9 h-9 rounded-full bg-[#174D38]/80 border border-[#5EBE97]/40 shadow-[0_0_16px_rgba(94,190,151,0.25)] group-hover:border-[#5EBE97] transition-colors">
            <Aperture className="w-4 h-4 text-[#5EBE97] transition-transform duration-500 group-hover:rotate-90" />
          </span>
          <div className="leading-none">
            <span className="block font-display text-xl sm:text-2xl tracking-[0.12em] text-[#D6F7E8]">
              VIZHISHOTS
            </span>
            <span className="block font-script text-xs sm:text-sm text-[#5EBE97] -mt-1">
              Photography
            </span>
          </div>
        </a>

        {/* Centre: Desktop Navigation Links */}
        <ul className="hidden lg:flex items-center gap-7 relative z-10">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <MagneticNavLink label={link.label} href={link.href} />
            </li>
          ))}
        </ul>

        {/* Right: CTA + Mobile Toggle */}
        <div className="relative z-10 flex items-center gap-3">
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
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#0E3B2E]/70 border border-[#5EBE97]/35 text-[#D6F7E8] hover:border-[#5EBE97] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden mx-auto max-w-7xl mt-2.5 rounded-3xl glass-navbar-scrolled p-6 shadow-2xl"
          >
            <ul className="flex flex-col gap-2">
              {NAV_LINKS.map((link, idx) => (
                <motion.li
                  key={link.label}
                  initial={prefersReduced ? undefined : { opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04, duration: 0.25 }}
                >
                  <a
                    href={link.href}
                    onClick={handleLinkClick}
                    className="block py-2 px-3 rounded-xl text-sm uppercase tracking-[0.18em] text-[#D6F7E8] hover:bg-[#174D38]/55 hover:text-[#5EBE97] transition-colors"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="mt-5 pt-4 border-t border-[#5EBE97]/20">
              <LiquidButton
                onClick={() => {
                  setMobileOpen(false);
                  onBookDate();
                }}
                className="w-full justify-center"
              >
                Book Your Date
              </LiquidButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
