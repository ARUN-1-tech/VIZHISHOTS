"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  Copy,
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
  const [copied, setCopied] = useState(false);

  const { emailSubject, emailBody, mailtoHref, gmailHref } = useMemo(() => {
    const subject = `VIZHISHOTS Enquiry — ${eventType} (${name || "Client"})`;
    const body = [
      `From: ${name} <${email}>`,
      `Phone: ${phone}`,
      `Event Type: ${eventType}`,
      `Event Date: ${eventDate || "Not specified"}`,
      `Event Location: ${eventLocation || "Not specified"}`,
      "",
      "Message:",
      message,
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
  }, [name, email, phone, eventType, eventDate, eventLocation, message]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim() || !message.trim()) {
      setError("Please fill in your name, phone, email, and message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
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

  const whatsappHref = `https://wa.me/${STUDIO_INFO.contact.whatsappNumber}?text=${encodeURIComponent(
    "Hello VIZHISHOTS PHOTOGRAPHY (Demo Enquiry), I would like to check availability for an upcoming event."
  )}`;

  const instagramHref = "https://www.instagram.com/vizhishots.demo/";

  return (
    <section id="contact" className="relative z-10 py-16 sm:py-24 lg:py-32 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Get in Touch · Demo Contact"
          title="Let's Connect"
          scriptAccent="Begin Your Story"
          description="Share your celebration details below to send an email directly from your mail app, or reach out via WhatsApp and Instagram."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Demo Studio Details, WhatsApp & Instagram Cards */}
          <motion.div
            initial={prefersReduced ? undefined : { opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex flex-col justify-between gap-5"
          >
            <div className="glass-panel rounded-3xl p-7 sm:p-8 space-y-6 flex-1">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#F0B354]">
                  Studio Information (Demo)
                </p>
                <h3 className="font-display text-3xl tracking-wider text-[#FAF0DC] mt-1">
                  VIZHISHOTS Studio
                </h3>
                <p className="mt-2 text-xs text-[#FAF0DC]/65 leading-relaxed">
                  {STUDIO_INFO.demoNotice}
                </p>
              </div>

              <div className="space-y-4 pt-2 border-t border-[#F0B354]/15">
                <div className="flex items-start gap-3.5">
                  <span className="w-9 h-9 rounded-full bg-[#331E0F]/75 border border-[#F0B354]/35 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-[#F0B354]" />
                  </span>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#FAF0DC]/55">
                      Phone
                    </p>
                    <p className="text-sm text-[#FAF0DC]">
                      {STUDIO_INFO.contact.phone}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="w-9 h-9 rounded-full bg-[#331E0F]/75 border border-[#F0B354]/35 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-[#F0B354]" />
                  </span>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#FAF0DC]/55">
                      Email
                    </p>
                    <p className="text-sm text-[#FAF0DC]">
                      {STUDIO_INFO.contact.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="w-9 h-9 rounded-full bg-[#331E0F]/75 border border-[#F0B354]/35 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-[#F0B354]" />
                  </span>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#FAF0DC]/55">
                      Studio Address
                    </p>
                    <p className="text-sm text-[#FAF0DC]">
                      {STUDIO_INFO.contact.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="w-9 h-9 rounded-full bg-[#331E0F]/75 border border-[#F0B354]/35 flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4 text-[#F0B354]" />
                  </span>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#FAF0DC]/55">
                      Hours
                    </p>
                    <p className="text-sm text-[#FAF0DC]">
                      {STUDIO_INFO.contact.hours}
                    </p>
                  </div>
                </div>
              </div>

              {/* Compact WhatsApp & Instagram Inside Studio Info */}
              <div className="pt-4 border-t border-[#F0B354]/15 grid grid-cols-2 gap-2.5">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-2xl liquid-btn text-xs font-medium text-[#FAF0DC]"
                >
                  <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-2xl liquid-btn-ghost text-xs font-medium text-[#FAF0DC]"
                >
                  <svg
                    className="w-3.5 h-3.5 shrink-0"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                  <span>Instagram</span>
                </a>
              </div>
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
                <CheckCircle2 className="w-16 h-16 text-[#F0B354]" />
                <h3 className="font-display text-4xl tracking-wider text-[#FAF0DC]">
                  Email Draft Ready
                </h3>
                <p className="text-sm text-[#FAF0DC]/80 max-w-md">
                  Thank you, <span className="text-[#F0B354]">{name}</span>. Your
                  email client has been opened to send this{" "}
                  <span className="text-[#F0B354]">{eventType}</span> enquiry
                  from <span className="text-[#F0B354]">{email}</span> to{" "}
                  <span className="text-[#FAF0DC]">{STUDIO_INFO.contact.email}</span>.
                </p>
                <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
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
                    className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full glass-panel text-xs text-[#F0B354] hover:border-[#F0B354] cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{copied ? "Copied!" : "Copy Details"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setEmail("");
                      setPhone("");
                      setEventDate("");
                      setEventLocation("");
                      setMessage("");
                    }}
                    className="px-4 py-3 text-xs text-[#FAF0DC]/70 hover:text-[#FAF0DC] cursor-pointer"
                  >
                    New Enquiry
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#F0B354]">
                    Enquiry Form
                  </p>
                  <h3 className="font-display text-3xl tracking-wider text-[#FAF0DC] mt-1">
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
                      className="rounded-xl bg-[#1F1209] border border-[#F0B354]/50 px-4 py-2.5 text-xs text-[#FAF0DC]"
                    >
                      {error}
                    </motion.p>
                  )}
                </AnimatePresence>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-[#FAF0DC]/75 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl bg-[#120A05]/75 border border-[#F0B354]/25 px-4 py-3 text-sm text-[#FAF0DC] placeholder:text-[#FAF0DC]/40 focus:outline-none focus:border-[#F0B354]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#FAF0DC]/75 mb-1.5">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 00000 00000"
                      className="w-full rounded-xl bg-[#120A05]/75 border border-[#F0B354]/25 px-4 py-3 text-sm text-[#FAF0DC] placeholder:text-[#FAF0DC]/40 focus:outline-none focus:border-[#F0B354]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-[#FAF0DC]/75 mb-1.5">
                      Your Email Address (From) *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl bg-[#120A05]/75 border border-[#F0B354]/25 px-4 py-3 text-sm text-[#FAF0DC] placeholder:text-[#FAF0DC]/40 focus:outline-none focus:border-[#F0B354]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#FAF0DC]/75 mb-1.5">
                      Event Type
                    </label>
                    <select
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value)}
                      className="w-full rounded-xl bg-[#120A05]/90 border border-[#F0B354]/25 px-4 py-3 text-sm text-[#FAF0DC] focus:outline-none focus:border-[#F0B354]"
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
                    <label className="block text-xs text-[#FAF0DC]/75 mb-1.5">
                      Event Date
                    </label>
                    <input
                      type="date"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="w-full rounded-xl bg-[#120A05]/75 border border-[#F0B354]/25 px-4 py-3 text-sm text-[#FAF0DC] focus:outline-none focus:border-[#F0B354]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#FAF0DC]/75 mb-1.5">
                      Event Location
                    </label>
                    <input
                      type="text"
                      value={eventLocation}
                      onChange={(e) => setEventLocation(e.target.value)}
                      placeholder="City or venue"
                      className="w-full rounded-xl bg-[#120A05]/75 border border-[#F0B354]/25 px-4 py-3 text-sm text-[#FAF0DC] placeholder:text-[#FAF0DC]/40 focus:outline-none focus:border-[#F0B354]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-[#FAF0DC]/75 mb-1.5">
                    Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your event schedule, preferred style, or questions..."
                    className="w-full rounded-xl bg-[#120A05]/75 border border-[#F0B354]/25 px-4 py-3 text-sm text-[#FAF0DC] placeholder:text-[#FAF0DC]/40 focus:outline-none focus:border-[#F0B354]"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-[11px] text-[#FAF0DC]/55">
                    Opens your email app to send to {STUDIO_INFO.contact.email}.
                  </p>
                  <LiquidButton type="submit">Send Email Enquiry</LiquidButton>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
