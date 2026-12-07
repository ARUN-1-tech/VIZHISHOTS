"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { EVENT_TYPES, STUDIO_INFO } from "@/data/studioData";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LiquidButton } from "@/components/ui/LiquidButton";

export function ContactSection() {
  const prefersReduced = useReducedMotion();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [eventType, setEventType] = useState(EVENT_TYPES[0]);
  const [eventDate, setEventDate] = useState("");
  const [eventLocation, setEventLocation] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim() || !message.trim()) {
      setError("Please fill in your name, phone, email, and message.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  const whatsappHref = `https://wa.me/${STUDIO_INFO.contact.whatsappNumber}?text=${encodeURIComponent(
    "Hello VIZHISHOTS PHOTOGRAPHY (Demo Enquiry), I would like to check availability for an upcoming event."
  )}`;

  return (
    <section id="contact" className="relative z-10 py-24 sm:py-32 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Get in Touch · Demo Contact"
          title="Let's Connect"
          scriptAccent="Begin Your Story"
          description="Share your celebration details below or reach out via the demo WhatsApp launcher. All contact details shown are demonstration placeholders."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Demo Studio Details & WhatsApp Card */}
          <motion.div
            initial={prefersReduced ? undefined : { opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex flex-col justify-between gap-6"
          >
            <div className="glass-panel rounded-3xl p-7 sm:p-8 space-y-6 flex-1">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#5EBE97]">
                  Studio Information (Demo)
                </p>
                <h3 className="font-display text-3xl tracking-wider text-[#D6F7E8] mt-1">
                  VIZHISHOTS Studio
                </h3>
                <p className="mt-2 text-xs text-[#D6F7E8]/65 leading-relaxed">
                  {STUDIO_INFO.demoNotice}
                </p>
              </div>

              <div className="space-y-4 pt-2 border-t border-[#5EBE97]/15">
                <div className="flex items-start gap-3.5">
                  <span className="w-9 h-9 rounded-full bg-[#174D38]/75 border border-[#5EBE97]/35 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-[#5EBE97]" />
                  </span>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#D6F7E8]/55">
                      Phone
                    </p>
                    <p className="text-sm text-[#D6F7E8]">
                      {STUDIO_INFO.contact.phone}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="w-9 h-9 rounded-full bg-[#174D38]/75 border border-[#5EBE97]/35 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-[#5EBE97]" />
                  </span>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#D6F7E8]/55">
                      Email
                    </p>
                    <p className="text-sm text-[#D6F7E8]">
                      {STUDIO_INFO.contact.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="w-9 h-9 rounded-full bg-[#174D38]/75 border border-[#5EBE97]/35 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-[#5EBE97]" />
                  </span>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#D6F7E8]/55">
                      Studio Address
                    </p>
                    <p className="text-sm text-[#D6F7E8]">
                      {STUDIO_INFO.contact.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="w-9 h-9 rounded-full bg-[#174D38]/75 border border-[#5EBE97]/35 flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4 text-[#5EBE97]" />
                  </span>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#D6F7E8]/55">
                      Hours
                    </p>
                    <p className="text-sm text-[#D6F7E8]">
                      {STUDIO_INFO.contact.hours}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp Quick Contact Panel */}
            <div className="glass-panel glass-panel-hover rounded-3xl p-6 flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#5EBE97]">
                  Direct Chat (Demo)
                </p>
                <p className="font-display text-2xl tracking-wider text-[#D6F7E8]">
                  Chat on WhatsApp
                </p>
                <p className="text-xs text-[#D6F7E8]/70">
                  {STUDIO_INFO.contact.whatsappDisplay}
                </p>
              </div>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full liquid-btn text-xs font-medium text-[#D6F7E8] shrink-0"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Message</span>
              </a>
            </div>
          </motion.div>

          {/* Right: Large Emerald Glass Contact Form */}
          <motion.div
            initial={prefersReduced ? undefined : { opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="lg:col-span-7 glass-panel rounded-3xl p-7 sm:p-10"
          >
            {submitted ? (
              <motion.div
                initial={prefersReduced ? undefined : { opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4"
              >
                <CheckCircle2 className="w-16 h-16 text-[#5EBE97]" />
                <h3 className="font-display text-4xl tracking-wider text-[#D6F7E8]">
                  Demo Message Sent
                </h3>
                <p className="text-sm text-[#D6F7E8]/80 max-w-md">
                  Thank you, <span className="text-[#5EBE97]">{name}</span>. Your
                  demo enquiry for{" "}
                  <span className="text-[#5EBE97]">{eventType}</span> has been
                  validated and submitted locally.
                </p>
                <div className="pt-3">
                  <LiquidButton
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setEmail("");
                      setPhone("");
                      setEventDate("");
                      setEventLocation("");
                      setMessage("");
                    }}
                    showArrow={false}
                  >
                    Send Another Enquiry
                  </LiquidButton>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#5EBE97]">
                    Enquiry Form
                  </p>
                  <h3 className="font-display text-3xl tracking-wider text-[#D6F7E8] mt-1">
                    Tell Us About Your Day
                  </h3>
                </div>

                <AnimatePresence>
                  {error && (
                    <motion.p
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      role="alert"
                      className="rounded-xl bg-[#0E3B2E] border border-[#5EBE97]/50 px-4 py-2.5 text-xs text-[#D6F7E8]"
                    >
                      {error}
                    </motion.p>
                  )}
                </AnimatePresence>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-[#D6F7E8]/75 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl bg-[#071D16]/75 border border-[#5EBE97]/25 px-4 py-3 text-sm text-[#D6F7E8] placeholder:text-[#D6F7E8]/40 focus:outline-none focus:border-[#5EBE97]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#D6F7E8]/75 mb-1.5">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 00000 00000"
                      className="w-full rounded-xl bg-[#071D16]/75 border border-[#5EBE97]/25 px-4 py-3 text-sm text-[#D6F7E8] placeholder:text-[#D6F7E8]/40 focus:outline-none focus:border-[#5EBE97]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-[#D6F7E8]/75 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl bg-[#071D16]/75 border border-[#5EBE97]/25 px-4 py-3 text-sm text-[#D6F7E8] placeholder:text-[#D6F7E8]/40 focus:outline-none focus:border-[#5EBE97]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#D6F7E8]/75 mb-1.5">
                      Event Type
                    </label>
                    <select
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value)}
                      className="w-full rounded-xl bg-[#071D16]/90 border border-[#5EBE97]/25 px-4 py-3 text-sm text-[#D6F7E8] focus:outline-none focus:border-[#5EBE97]"
                    >
                      {EVENT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-[#D6F7E8]/75 mb-1.5">
                      Event Date
                    </label>
                    <input
                      type="date"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="w-full rounded-xl bg-[#071D16]/75 border border-[#5EBE97]/25 px-4 py-3 text-sm text-[#D6F7E8] focus:outline-none focus:border-[#5EBE97]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#D6F7E8]/75 mb-1.5">
                      Event Location
                    </label>
                    <input
                      type="text"
                      value={eventLocation}
                      onChange={(e) => setEventLocation(e.target.value)}
                      placeholder="City or venue"
                      className="w-full rounded-xl bg-[#071D16]/75 border border-[#5EBE97]/25 px-4 py-3 text-sm text-[#D6F7E8] placeholder:text-[#D6F7E8]/40 focus:outline-none focus:border-[#5EBE97]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-[#D6F7E8]/75 mb-1.5">
                    Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your event schedule, preferred style, or questions..."
                    className="w-full rounded-xl bg-[#071D16]/75 border border-[#5EBE97]/25 px-4 py-3 text-sm text-[#D6F7E8] placeholder:text-[#D6F7E8]/40 focus:outline-none focus:border-[#5EBE97]"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-[11px] text-[#D6F7E8]/55">
                    Demo submission — no personal data is stored externally.
                  </p>
                  <LiquidButton type="submit">Send Enquiry</LiquidButton>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
