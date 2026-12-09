"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, X } from "lucide-react";
import { EVENT_TYPES, PACKAGES, SERVICES, STUDIO_INFO } from "@/data/studioData";
import { LiquidButton } from "@/components/ui/LiquidButton";

interface PackageEnquiryModalProps {
  isOpen: boolean;
  initialPackage?: string;
  initialService?: string;
  onClose: () => void;
}

export function PackageEnquiryModal({
  isOpen,
  initialPackage = "",
  initialService = "",
  onClose,
}: PackageEnquiryModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [eventType, setEventType] = useState(EVENT_TYPES[0]);
  const [eventDate, setEventDate] = useState("");
  const [eventLocation, setEventLocation] = useState("");
  const [selectedPackage, setSelectedPackage] = useState(
    initialPackage || PACKAGES[1].name
  );
  const [requiredServices, setRequiredServices] = useState<string[]>(() =>
    initialService ? [initialService] : []
  );
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  const toggleService = (title: string) => {
    setRequiredServices((prev) =>
      prev.includes(title) ? prev.filter((s) => s !== title) : [...prev, title]
    );
  };

  const { emailSubject, emailBody, mailtoHref, gmailHref } = useMemo(() => {
    const subject = `VIZHISHOTS Booking — ${selectedPackage} (${name || "Client"})`;
    const body = [
      `From: ${name} <${email}>`,
      `Phone: ${phone}`,
      `Selected Package: ${selectedPackage}`,
      `Event Type: ${eventType}`,
      `Event Date: ${eventDate || "Not specified"}`,
      `Event Location: ${eventLocation || "Not specified"}`,
      `Required Services: ${
        requiredServices.length ? requiredServices.join(", ") : "None selected"
      }`,
      "",
      "Additional Message:",
      message || "No additional message.",
    ].join("\n");
    return {
      emailSubject: subject,
      emailBody: body,
      mailtoHref: `mailto:${STUDIO_INFO.contact.email}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`,
      gmailHref: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
        STUDIO_INFO.contact.email
      )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    };
  }, [
    name,
    email,
    phone,
    selectedPackage,
    eventType,
    eventDate,
    eventLocation,
    requiredServices,
    message,
  ]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const link = document.createElement("a");
    link.href = mailtoHref;
    link.click();
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(
        `To: ${STUDIO_INFO.contact.email}\nSubject: ${emailSubject}\n\n${emailBody}`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore clipboard errors
    }
  };

  const resetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label="Package & Date Enquiry"
          className="fixed inset-0 z-[100] bg-[#120A05]/85 backdrop-blur-xl flex items-center justify-center p-4 overflow-y-auto"
          onClick={resetAndClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl glass-panel rounded-3xl p-6 sm:p-8 border border-[#F0B354]/40 shadow-[0_30px_90px_rgba(0,0,0,0.75)] my-auto"
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#F0B354]/20">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#F0B354]">
                  Reserve Your Date · Demo Enquiry
                </p>
                <h3 className="font-display text-3xl tracking-wider text-[#FAF0DC] mt-1">
                  Package &amp; Booking Enquiry
                </h3>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Close enquiry modal"
                className="w-9 h-9 rounded-full bg-[#1F1209] border border-[#F0B354]/35 flex items-center justify-center text-[#FAF0DC] hover:border-[#F0B354] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <CheckCircle2 className="w-14 h-14 text-[#F0B354] mx-auto" />
                <h4 className="font-display text-3xl tracking-wider text-[#FAF0DC]">
                  Email Draft Ready
                </h4>
                <p className="text-sm text-[#FAF0DC]/80 max-w-md mx-auto">
                  Thank you, <span className="text-[#F0B354]">{name}</span>. Your
                  email client has been opened to send this{" "}
                  <span className="text-[#F0B354]">{selectedPackage}</span> (
                  {eventType}) enquiry from{" "}
                  <span className="text-[#F0B354]">{email}</span> to{" "}
                  <span className="text-[#FAF0DC]">{STUDIO_INFO.contact.email}</span>.
                </p>
                <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                  <LiquidButton href={mailtoHref} showArrow={false}>
                    Open Email App
                  </LiquidButton>
                  <a
                    href={gmailHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-5 py-3 rounded-full liquid-btn-ghost text-xs font-medium text-[#FAF0DC]"
                  >
                    Send via Gmail
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center justify-center px-4 py-3 rounded-full glass-panel text-xs text-[#F0B354] hover:border-[#F0B354] cursor-pointer"
                  >
                    {copied ? "Copied!" : "Copy Details"}
                  </button>
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="px-4 py-3 text-xs text-[#FAF0DC]/70 hover:text-[#FAF0DC] cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-[#FAF0DC]/75 mb-1.5">
                      Customer Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full rounded-xl bg-[#120A05]/75 border border-[#F0B354]/30 px-4 py-2.5 text-sm text-[#FAF0DC] placeholder:text-[#FAF0DC]/40 focus:outline-none focus:border-[#F0B354]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#FAF0DC]/75 mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 00000 00000"
                      className="w-full rounded-xl bg-[#120A05]/75 border border-[#F0B354]/30 px-4 py-2.5 text-sm text-[#FAF0DC] placeholder:text-[#FAF0DC]/40 focus:outline-none focus:border-[#F0B354]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-[#FAF0DC]/75 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl bg-[#120A05]/75 border border-[#F0B354]/30 px-4 py-2.5 text-sm text-[#FAF0DC] placeholder:text-[#FAF0DC]/40 focus:outline-none focus:border-[#F0B354]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#FAF0DC]/75 mb-1.5">
                      Selected Package
                    </label>
                    <select
                      value={selectedPackage}
                      onChange={(e) => setSelectedPackage(e.target.value)}
                      className="w-full rounded-xl bg-[#120A05]/90 border border-[#F0B354]/30 px-4 py-2.5 text-sm text-[#FAF0DC] focus:outline-none focus:border-[#F0B354]"
                    >
                      {PACKAGES.map((pkg) => (
                        <option key={pkg.id} value={pkg.name}>
                          {pkg.name} ({pkg.samplePrice})
                        </option>
                      ))}
                      <option value="Custom Bespoke Package">
                        Custom Bespoke Package
                      </option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs text-[#FAF0DC]/75 mb-1.5">
                      Event Type *
                    </label>
                    <select
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value)}
                      className="w-full rounded-xl bg-[#120A05]/90 border border-[#F0B354]/30 px-4 py-2.5 text-sm text-[#FAF0DC] focus:outline-none focus:border-[#F0B354]"
                    >
                      {EVENT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-[#FAF0DC]/75 mb-1.5">
                      Event Date *
                    </label>
                    <input
                      type="date"
                      required
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="w-full rounded-xl bg-[#120A05]/75 border border-[#F0B354]/30 px-4 py-2.5 text-sm text-[#FAF0DC] focus:outline-none focus:border-[#F0B354]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#FAF0DC]/75 mb-1.5">
                      Event Location *
                    </label>
                    <input
                      type="text"
                      required
                      value={eventLocation}
                      onChange={(e) => setEventLocation(e.target.value)}
                      placeholder="City / Venue"
                      className="w-full rounded-xl bg-[#120A05]/75 border border-[#F0B354]/30 px-4 py-2.5 text-sm text-[#FAF0DC] placeholder:text-[#FAF0DC]/40 focus:outline-none focus:border-[#F0B354]"
                    />
                  </div>
                </div>

                {/* Required Services Pills */}
                <div>
                  <label className="block text-xs text-[#FAF0DC]/75 mb-2">
                    Required Services
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {SERVICES.map((svc) => {
                      const active = requiredServices.includes(svc.title);
                      return (
                        <button
                          key={svc.id}
                          type="button"
                          onClick={() => toggleService(svc.title)}
                          className={`px-3 py-1.5 rounded-full text-xs transition-all cursor-pointer ${
                            active
                              ? "bg-[#B87A28] text-[#FAF0DC] border border-[#F0B354]"
                              : "bg-[#120A05]/70 text-[#FAF0DC]/75 border border-[#F0B354]/25 hover:border-[#F0B354]/55"
                          }`}
                        >
                          {svc.title}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-[#FAF0DC]/75 mb-1.5">
                    Additional Message
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your vision, schedule, or any special requests..."
                    className="w-full rounded-xl bg-[#120A05]/75 border border-[#F0B354]/30 px-4 py-2.5 text-sm text-[#FAF0DC] placeholder:text-[#FAF0DC]/40 focus:outline-none focus:border-[#F0B354]"
                  />
                </div>

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="px-5 py-2.5 rounded-full text-xs uppercase tracking-wider text-[#FAF0DC]/75 hover:text-[#FAF0DC] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <LiquidButton type="submit">Submit Enquiry</LiquidButton>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
