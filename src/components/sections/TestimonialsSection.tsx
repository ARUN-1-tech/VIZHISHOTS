"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  MessageSquarePlus,
  Quote,
  Star,
  User,
  X,
} from "lucide-react";
import {
  EVENT_TYPES,
  TESTIMONIALS,
  type TestimonialItem,
} from "@/data/studioData";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LiquidButton } from "@/components/ui/LiquidButton";

interface ReviewEntry {
  id: string;
  name: string;
  event: string;
  rating: number;
  avatar?: string;
  quote: string;
  isUserSubmitted?: boolean;
}

const slideVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? 36 : -36,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? -36 : 36,
  }),
};

export function TestimonialsSection() {
  const [reviews, setReviews] = useState<ReviewEntry[]>(() =>
    TESTIMONIALS.map((t: TestimonialItem) => ({
      id: t.id,
      name: t.name,
      event: t.event,
      rating: t.rating,
      avatar: t.avatar,
      quote: t.quote,
    }))
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const prefersReduced = useReducedMotion();

  // Interactive Rate & Review Form State
  const [formOpen, setFormOpen] = useState(false);
  const [reviewerName, setReviewerName] = useState("");
  const [reviewerEvent, setReviewerEvent] = useState(EVENT_TYPES[0]);
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [reviewText, setReviewText] = useState("");
  const [formError, setFormError] = useState("");
  const [justSubmitted, setJustSubmitted] = useState(false);

  const next = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  };

  const prev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewerName.trim() || !reviewText.trim()) {
      setFormError("Please enter your name and your review message.");
      return;
    }

    const newReview: ReviewEntry = {
      id: `user-review-${Date.now()}`,
      name: reviewerName.trim(),
      event: reviewerEvent,
      rating,
      quote: reviewText.trim(),
      isUserSubmitted: true,
    };

    setReviews((prevList) => [newReview, ...prevList]);
    setDirection(-1);
    setActiveIndex(0);
    setFormError("");
    setReviewerName("");
    setReviewText("");
    setRating(5);
    setJustSubmitted(true);
    setFormOpen(false);
  };

  const visibleIndices =
    reviews.length > 1
      ? [activeIndex, (activeIndex + 1) % reviews.length]
      : [activeIndex];

  const displayRating = hoverRating ?? rating;

  return (
    <section id="testimonials" className="relative z-10 py-16 sm:py-24 lg:py-32 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Client Words · Interactive Reviews"
          title="Kind Words"
          scriptAccent="From Our Couples"
          description="Existing entries are demonstration placeholders. Share your own star rating and review below to see it added live to the showcase."
        />

        {/* Rate & Review Trigger Bar */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
          <LiquidButton
            variant={formOpen ? "ghost" : "primary"}
            onClick={() => {
              setFormOpen((o) => !o);
              setJustSubmitted(false);
            }}
            showArrow={false}
          >
            <span className="inline-flex items-center gap-2">
              {formOpen ? (
                <>
                  <X className="w-4 h-4 text-[#F0B354]" />
                  <span>Close Review Form</span>
                </>
              ) : (
                <>
                  <MessageSquarePlus className="w-4 h-4 text-[#FAF0DC]" />
                  <span>Rate &amp; Write a Review</span>
                </>
              )}
            </span>
          </LiquidButton>

          <AnimatePresence>
            {justSubmitted && (
              <motion.span
                initial={{ opacity: 0, scale: 0.9, x: -8 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel text-xs text-[#F0B354]"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Your review is now featured first!</span>
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* Interactive Rate & Review Drawer */}
        <AnimatePresence>
          {formOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: -12 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0, y: -12 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden mb-12"
            >
              <form
                onSubmit={handleReviewSubmit}
                noValidate
                className="max-w-2xl mx-auto glass-panel rounded-3xl p-6 sm:p-8 border border-[#F0B354]/40 space-y-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#F0B354]/20">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#F0B354]">
                      Share Your Experience
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl tracking-wider text-[#FAF0DC]">
                      Leave a Rating &amp; Review
                    </h3>
                  </div>

                  {/* Interactive 1-5 Star Selector */}
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((starVal) => {
                      const active = starVal <= displayRating;
                      return (
                        <motion.button
                          key={starVal}
                          type="button"
                          whileHover={prefersReduced ? undefined : { scale: 1.18 }}
                          whileTap={prefersReduced ? undefined : { scale: 0.92 }}
                          onMouseEnter={() => setHoverRating(starVal)}
                          onMouseLeave={() => setHoverRating(null)}
                          onClick={() => setRating(starVal)}
                          aria-label={`Rate ${starVal} out of 5 stars`}
                          className="p-1 cursor-pointer focus:outline-none"
                        >
                          <Star
                            className={`w-6 h-6 transition-colors duration-200 ${
                              active
                                ? "text-[#F0B354] fill-[#F0B354] drop-shadow-[0_0_8px_rgba(240, 179, 84,0.5)]"
                                : "text-[#F0B354]/30"
                            }`}
                          />
                        </motion.button>
                      );
                    })}
                    <span className="ml-2 text-xs text-[#FAF0DC]/75">
                      {displayRating}/5
                    </span>
                  </div>
                </div>

                {formError && (
                  <p
                    role="alert"
                    className="rounded-xl bg-[#1F1209] border border-[#F0B354]/50 px-4 py-2 text-xs text-[#FAF0DC]"
                  >
                    {formError}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-[#FAF0DC]/75 mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={reviewerName}
                      onChange={(e) => setReviewerName(e.target.value)}
                      placeholder="e.g., Meera & Karthik"
                      className="w-full rounded-xl bg-[#120A05]/75 border border-[#F0B354]/30 px-4 py-2.5 text-sm text-[#FAF0DC] placeholder:text-[#FAF0DC]/40 focus:outline-none focus:border-[#F0B354]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#FAF0DC]/75 mb-1.5">
                      Event / Session Type
                    </label>
                    <select
                      value={reviewerEvent}
                      onChange={(e) => setReviewerEvent(e.target.value)}
                      className="w-full rounded-xl bg-[#120A05]/90 border border-[#F0B354]/30 px-4 py-2.5 text-sm text-[#FAF0DC] focus:outline-none focus:border-[#F0B354]"
                    >
                      {EVENT_TYPES.map((evt) => (
                        <option key={evt} value={evt}>
                          {evt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-[#FAF0DC]/75 mb-1.5">
                    Your Review *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    placeholder="Share what stood out about your experience..."
                    className="w-full rounded-xl bg-[#120A05]/75 border border-[#F0B354]/30 px-4 py-2.5 text-sm text-[#FAF0DC] placeholder:text-[#FAF0DC]/40 focus:outline-none focus:border-[#F0B354]"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setFormOpen(false)}
                    className="px-4 py-2 text-xs uppercase tracking-wider text-[#FAF0DC]/70 hover:text-[#FAF0DC] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <LiquidButton type="submit">Publish Review</LiquidButton>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Testimonials Carousel */}
        <div
          className="relative"
          onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchStartX === null) return;
            const diff = e.changedTouches[0].clientX - touchStartX;
            if (diff > 45) prev();
            if (diff < -45) next();
            setTouchStartX(null);
          }}
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={`${activeIndex}-${reviews.length}`}
              custom={direction}
              variants={prefersReduced ? undefined : slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {visibleIndices.map((idx, slot) => {
                const item = reviews[idx];
                return (
                  <motion.article
                    key={`${item.id}-${slot}`}
                    whileHover={prefersReduced ? undefined : { y: -4 }}
                    transition={{ duration: 0.3 }}
                    className={`glass-panel glass-panel-hover rounded-3xl p-6 sm:p-8 flex flex-col justify-between ${
                      slot === 1 ? "hidden md:flex" : "flex"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-5">
                        <div className="flex items-center gap-1">
                          {Array.from({ length: item.rating }).map((_, sIdx) => (
                            <Star
                              key={sIdx}
                              className="w-4 h-4 text-[#F0B354] fill-[#F0B354]"
                            />
                          ))}
                        </div>
                        <div className="flex items-center gap-2">
                          {item.isUserSubmitted && (
                            <span className="px-2.5 py-0.5 rounded-full bg-[#B87A28]/50 border border-[#F0B354]/50 text-[10px] uppercase tracking-widest text-[#FAF0DC]">
                              New Review
                            </span>
                          )}
                          <Quote className="w-7 h-7 text-[#F0B354]/35" />
                        </div>
                      </div>

                      <p className="text-sm sm:text-base text-[#FAF0DC]/85 leading-relaxed font-light italic">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                    </div>

                    <div className="mt-7 pt-5 border-t border-[#F0B354]/15 flex items-center gap-4">
                      {item.avatar ? (
                        <div className="relative w-12 h-12 rounded-full overflow-hidden border border-[#F0B354]/45 shrink-0">
                          <Image
                            src={item.avatar}
                            alt={item.name}
                            fill
                            sizes="48px"
                            className="object-cover"
                          />
                        </div>
                      ) : (
                        <div className="w-12 h-12 rounded-full bg-[#331E0F]/80 border border-[#F0B354]/45 flex items-center justify-center shrink-0">
                          <User className="w-5 h-5 text-[#F0B354]" />
                        </div>
                      )}
                      <div>
                        <h3 className="font-medium text-sm text-[#FAF0DC]">
                          {item.name}
                        </h3>
                        <p className="text-xs text-[#F0B354]">{item.event}</p>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          </AnimatePresence>

          {/* Carousel Controls */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-[#FAF0DC] hover:border-[#F0B354] hover:scale-105 transition-all cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2">
              {reviews.map((t, idx) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setDirection(idx > activeIndex ? 1 : -1);
                    setActiveIndex(idx);
                  }}
                  aria-label={`Go to testimonial ${idx + 1}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === activeIndex
                      ? "w-7 bg-[#F0B354]"
                      : "w-2 bg-[#F0B354]/30 hover:bg-[#F0B354]/60"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-[#FAF0DC] hover:border-[#F0B354] hover:scale-105 transition-all cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
