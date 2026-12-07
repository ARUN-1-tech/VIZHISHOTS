"use client";

import React, { useState } from "react";
import { AmbientBackground } from "@/components/layout/AmbientBackground";
import { PageLoader } from "@/components/layout/PageLoader";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Navbar } from "@/components/layout/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { FilmsSection } from "@/components/sections/FilmsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { PackagesSection } from "@/components/sections/PackagesSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/layout/Footer";
import { PackageEnquiryModal } from "@/components/sections/PackageEnquiryModal";
import { SectionTransition } from "@/components/ui/SectionTransition";

export default function HomePage() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<string>("");
  const [selectedService, setSelectedService] = useState<string>("");

  const openBookingModal = () => {
    setSelectedPackage("");
    setSelectedService("");
    setEnquiryOpen(true);
  };

  const openForService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    setEnquiryOpen(true);
  };

  const openForPackage = (packageName: string) => {
    setSelectedPackage(packageName);
    setEnquiryOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-[#071D16] text-[#D6F7E8]">
      <CustomCursor />
      <SmoothScroll />
      <PageLoader />
      <AmbientBackground />
      <Navbar onBookDate={openBookingModal} />

      <main className="relative z-10">
        <HeroSection onBookDate={openBookingModal} />
        <SectionTransition />
        <AboutSection />
        <SectionTransition />
        <ServicesSection onEnquireService={openForService} />
        <SectionTransition />
        <PortfolioSection />
        <SectionTransition />
        <FilmsSection />
        <SectionTransition />
        <TestimonialsSection />
        <SectionTransition />
        <PackagesSection onSelectPackage={openForPackage} />
        <SectionTransition />
        <ContactSection />
      </main>

      <Footer />

      <PackageEnquiryModal
        key={`${selectedPackage}-${selectedService}-${enquiryOpen}`}
        isOpen={enquiryOpen}
        initialPackage={selectedPackage}
        initialService={selectedService}
        onClose={() => setEnquiryOpen(false)}
      />
    </div>
  );
}
