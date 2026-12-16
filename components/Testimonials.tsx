"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Star,
  ShieldCheck,
  Quote,
  ArrowUpRight,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const REVIEWS_API_URL = (process.env.NEXT_PUBLIC_REVIEWS_API_URL || "/api/reviews").replace(/\/+$/, "");

interface TestimonialCard {
  id: string;
  name: string;
  role: string;
  company: string;
  location: string;
  avatar?: string;
  metric: string;
  metricLabel: string;
  quote: string;
  projectSlug: string;
  rating?: number;
  actionLabel?: string;
}

function getInitials(name: string): string {
  // Strip common honorifics (Dr., Mr., Ms., Mrs., Prof.)
  const clean = name.replace(/^(dr\.|mr\.|ms\.|mrs\.|prof\.)\s+/i, "").trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return name.slice(0, 2).toUpperCase();
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function getClientGradient(id: string): string {
  switch (id) {
    case "harris-pharmacy":
      return "bg-gradient-to-br from-blue-600 via-indigo-600 to-cyan-500";
    case "maia-health":
      return "bg-gradient-to-br from-purple-600 via-pink-600 to-rose-500";
    case "drtungs-uk":
      return "bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-500";
    case "artists-brush":
      return "bg-gradient-to-br from-amber-500 via-orange-600 to-rose-500";
    default:
      return "bg-gradient-to-br from-[#2563EB] to-[#14B8A6]";
  }
}

export default function Testimonials() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [slideDirection, setSlideDirection] = useState<"normal" | "reverse">("normal");
  const [submittedReviews, setSubmittedReviews] = useState<TestimonialCard[]>([]);
  const [expandedCardKey, setExpandedCardKey] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch(REVIEWS_API_URL, { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !Array.isArray(data?.reviews)) return;
        const seenIds = new Set<string>();
        const seenContent = new Set<string>();
        const uniqueReviews = data.reviews.filter(
          (r: { id?: string; name?: string; description?: string }) => {
            if (!r?.id || seenIds.has(r.id)) return false;
            const contentKey = `${(r.name || "").trim().toLowerCase()}::${(r.description || "").trim().toLowerCase()}`;
            if (seenContent.has(contentKey)) return false;
            seenIds.add(r.id);
            seenContent.add(contentKey);
            return true;
          }
        );
        const mapped: TestimonialCard[] = uniqueReviews.map(
          (r: { id: string; name: string; rating?: number; description: string }) => {
            const stars = typeof r.rating === "number" ? Math.min(5, Math.max(1, r.rating)) : 5;
            return {
              id: r.id,
              name: r.name,
              role: "Verified Review",
              company: "MBSA Digital Client",
              location: "Client Feedback",
              metric: `${stars}.0 ★`,
              metricLabel: "Client Rating",
              quote: r.description,
              projectSlug: "/review",
              rating: stars,
              actionLabel: "Leave a Review",
            };
          }
        );
        setSubmittedReviews(mapped);
      })
      .catch(() => {
        // Keep static testimonials if API unavailable
      });

    return () => {
      active = false;
    };
  }, []);

  const allTestimonials = submittedReviews;

  return (
    <section
      id="testimonials"
      className="relative py-16 sm:py-20 lg:py-24 bg-white dark:bg-[#0B1220] text-stone-900 dark:text-white transition-colors duration-500 overflow-hidden"
      aria-label="Client Testimonials and Endorsements"
    >
      <style>{`
        @keyframes testimonials-slide {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }

        .testimonials-track {
          display: flex;
          width: max-content;
          will-change: transform;
          animation: testimonials-slide 32s linear infinite;
        }

        .testimonials-paused {
          animation-play-state: paused !important;
        }

        .testimonials-reverse {
          animation-direction: reverse;
        }
      `}</style>

      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] rounded-full bg-[#2563EB]/[0.06] dark:bg-[#2563EB]/[0.10] blur-[150px] pointer-events-none" />

      {/* Proper Grid Container matching the site's max-w-7xl and left/right padding */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#2563EB] dark:text-[#14B8A6] mb-2">
              <span className="w-5 h-px bg-[#2563EB] dark:bg-[#14B8A6]" />
              <span>CLIENT VALIDATION</span>
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-5xl font-black tracking-tight text-stone-900 dark:text-white leading-[1.12]">
              Trusted by Founders.<br />
              <span className="text-[#2563EB] dark:text-[#2f97ee]">
                Proven by Results.
              </span>
            </h2>
          </div>

          {/* Controls: Leave a Review CTA + Auto-Play Controls */}
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/review"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-bold shadow-sm shadow-[#2563EB]/25 transition-all"
            >
              <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
              <span>Write a Review</span>
            </Link>

            {allTestimonials.length >= 3 && (
              <>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/80 dark:bg-white/[0.05] border border-stone-200 dark:border-white/10 text-xs font-mono">
                  <span className="relative flex h-2 w-2">
                    <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${isPlaying ? "bg-emerald-400" : "bg-amber-400"} opacity-75`} />
                    <span className={`relative inline-flex rounded-full h-2 w-2 ${isPlaying ? "bg-emerald-500" : "bg-amber-500"}`} />
                  </span>
                  <span className="text-[11px] font-bold text-stone-600 dark:text-stone-300">
                    {isPlaying ? "Auto-Sliding" : "Paused on Hover"}
                  </span>
                </div>

                {/* Play/Pause & Direction Toggles */}
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSlideDirection((prev) => (prev === "normal" ? "reverse" : "normal"))}
                    aria-label="Reverse slide direction"
                    title="Change slide direction"
                    className="w-8 h-8 rounded-xl bg-white dark:bg-white/10 hover:bg-[#2563EB] hover:text-white border border-stone-200 dark:border-white/15 text-stone-700 dark:text-stone-200 flex items-center justify-center transition-all cursor-pointer shadow-sm active:scale-95"
                  >
                    {slideDirection === "normal" ? (
                      <ChevronLeft className="w-4 h-4" />
                    ) : (
                      <ChevronRight className="w-4 h-4" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsPlaying((prev) => !prev)}
                    aria-label={isPlaying ? "Pause auto slide" : "Resume auto slide"}
                    title={isPlaying ? "Pause auto slide" : "Resume auto slide"}
                    className="w-8 h-8 rounded-xl bg-white dark:bg-white/10 hover:bg-[#2563EB] hover:text-white border border-stone-200 dark:border-white/15 text-stone-700 dark:text-stone-200 flex items-center justify-center transition-all cursor-pointer shadow-sm active:scale-95"
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* ========================================================
            CLIENT REVIEWS DISPLAY (EMPTY STATE / GRID / MARQUEE)
        ======================================================== */}
        {allTestimonials.length === 0 ? (
          <div className="rounded-3xl bg-[#F8FAFC] dark:bg-[#111B2E] border border-stone-200/90 dark:border-white/10 p-10 text-center space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200/80 dark:border-blue-500/25 text-[#2563EB] dark:text-[#60A5FA] flex items-center justify-center mx-auto">
              <Star className="w-6 h-6 fill-amber-400 text-amber-400" />
            </div>
            <h3 className="text-lg sm:text-xl font-black text-stone-900 dark:text-white">
              No reviews yet
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 max-w-md mx-auto">
              Be the first to share your experience working with MBSA Digital.
            </p>
            <Link
              href="/review"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-bold shadow-sm transition-all"
            >
              <span>Write a Review</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        ) : allTestimonials.length < 3 ? (
          <div className="flex flex-wrap items-start justify-center gap-6">
            {allTestimonials.map((item, idx) => {
              const cardKey = `${item.id}-${idx}`;
              const isExpanded = expandedCardKey === cardKey;
              return (
                <div
                  key={cardKey}
                  className="group w-full sm:w-[380px] lg:w-[410px] rounded-2xl sm:rounded-3xl p-5 bg-[#F8FAFC] dark:bg-[#111B2E] border border-stone-200/90 dark:border-white/10 hover:border-[#2563EB]/60 dark:hover:border-blue-500/60 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#2563EB] via-[#38BDF8] to-[#14B8A6] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <Quote className="absolute top-3 right-3 w-14 h-14 text-stone-200/35 dark:text-white/[0.02] pointer-events-none" />
                  <div>
                    <div className="flex items-center gap-3.5 mb-3.5">
                      <div
                        className={`relative w-12 h-12 rounded-full flex items-center justify-center shrink-0 ring-2 ring-[#2563EB]/35 dark:ring-blue-500/30 shadow-md select-none ${getClientGradient(item.id)}`}
                        aria-label={item.name}
                      >
                        <span className="text-white font-black text-sm sm:text-base tracking-wider drop-shadow-xs">
                          {getInitials(item.name)}
                        </span>
                      </div>
                      <div className="min-w-0 flex flex-col justify-center space-y-1.5">
                        <div className="flex items-center gap-2">
                          <h4 className="font-extrabold text-base sm:text-lg text-stone-900 dark:text-white truncate leading-tight uppercase tracking-wide">
                            {item.name}
                          </h4>
                          <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                        </div>
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 sm:w-[18px] sm:h-[18px] ${i < (item.rating ?? 5)
                                  ? "text-amber-500 fill-amber-500"
                                  : "text-stone-300 dark:text-stone-600"
                                }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    <div
                      className={`mb-4 rounded-xl px-2.5 py-1.5 -mx-2.5 transition-all duration-300 group-hover:bg-white/75 dark:group-hover:bg-white/[0.04] ${isExpanded ? "bg-white/85 dark:bg-white/[0.05]" : ""
                        }`}
                    >
                      <p
                        className={`text-xs sm:text-[13px] leading-relaxed italic transition-colors duration-200 ${isExpanded
                            ? "line-clamp-none text-stone-900 dark:text-white"
                            : "line-clamp-4 text-stone-700 dark:text-stone-200 group-hover:text-stone-900 dark:group-hover:text-white"
                          }`}
                      >
                        &ldquo;{item.quote}&rdquo;
                      </p>
                    </div>
                  </div>
                  <div className="pt-3 border-t border-stone-200/70 dark:border-white/10 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-base sm:text-lg font-black text-[#2563EB] leading-none">
                        {item.metric}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                        {item.metricLabel}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setExpandedCardKey(isExpanded ? null : cardKey)}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-[#2563EB] hover:text-[#1D4ED8] group/link shrink-0 cursor-pointer"
                    >
                      <span>{isExpanded ? "Show Less" : "Read Review"}</span>
                      <ArrowUpRight
                        className={`w-3 h-3 transition-transform ${isExpanded
                            ? "rotate-180"
                            : "group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                          }`}
                      />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div
            className="relative overflow-hidden rounded-2xl sm:rounded-3xl py-2"
            onMouseEnter={() => setIsPlaying(false)}
            onMouseLeave={() => setIsPlaying(true)}
            onTouchStart={() => setIsPlaying(false)}
            onTouchEnd={() => setIsPlaying(true)}
          >
            <div
              className={`testimonials-track gap-4 sm:gap-6 ${!isPlaying ? "testimonials-paused" : ""
                } ${slideDirection === "reverse" ? "testimonials-reverse" : ""}`}
            >
              {[0, 1].map((setIdx) => (
                <div
                  key={setIdx}
                  className="flex items-start gap-4 sm:gap-6 shrink-0"
                  aria-hidden={setIdx === 1}
                >
                  {allTestimonials.map((item, idx) => {
                    const cardKey = `${setIdx}-${item.id}-${idx}`;
                    const isExpanded = expandedCardKey === cardKey;
                    return (
                      <div
                        key={cardKey}
                        className="
                      group
                      shrink-0 w-[280px] min-[360px]:w-[310px] sm:w-[360px] lg:w-[385px]
                      rounded-2xl sm:rounded-3xl p-4.5 sm:p-6
                      bg-[#F8FAFC] dark:bg-[#111B2E]
                      border border-stone-200/90 dark:border-white/10
                      hover:border-[#2563EB]/60 dark:hover:border-blue-500/60
                      hover:shadow-xl hover:shadow-blue-500/10
                      transition-all duration-300
                      flex flex-col justify-between
                      relative overflow-hidden
                    "
                      >
                        {/* Subtle Top Brand Glow Accent on Hover */}
                        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#2563EB] via-[#38BDF8] to-[#14B8A6] opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-sm" />

                        {/* Watermark Quote Icon */}
                        <Quote className="absolute top-3 right-3 w-14 h-14 text-stone-200/35 dark:text-white/[0.02] pointer-events-none" />

                        {/* Top Area: Headshot Photo + Client Info */}
                        <div>
                          <div className="flex items-center gap-3.5 mb-3.5">
                            {/* Client Initials Circle Avatar */}
                            <div
                              className={`relative w-12 h-12 rounded-full flex items-center justify-center shrink-0 ring-2 ring-[#2563EB]/35 dark:ring-blue-500/30 group-hover:ring-[#2563EB] shadow-md group-hover:scale-105 transition-all select-none ${getClientGradient(
                                item.id
                              )}`}
                              aria-label={item.name}
                            >
                              <span className="text-white font-black text-sm sm:text-base tracking-wider drop-shadow-xs">
                                {getInitials(item.name)}
                              </span>
                            </div>

                            <div className="min-w-0 flex flex-col justify-center space-y-1.5">
                              <div className="flex items-center gap-2">
                                <h4 className="font-extrabold text-base sm:text-lg text-stone-900 dark:text-white truncate leading-tight uppercase tracking-wide">
                                  {item.name}
                                </h4>
                                <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                              </div>

                              {/* Star Rating */}
                              <div className="flex items-center gap-1">
                                {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`w-4 h-4 sm:w-[18px] sm:h-[18px] ${i < (item.rating ?? 5)
                                        ? "text-amber-500 fill-amber-500"
                                        : "text-stone-300 dark:text-stone-600"
                                      }`}
                                  />
                                ))}
                              </div>
                            </div>
                          </div>

                          {/* Quote with lite hover & downward expansion on Read Review */}
                          <div
                            className={`mb-4 rounded-xl px-2.5 py-1.5 -mx-2.5 transition-all duration-300 group-hover:bg-white/75 dark:group-hover:bg-white/[0.04] ${isExpanded ? "bg-white/85 dark:bg-white/[0.05]" : ""
                              }`}
                          >
                            <p
                              className={`text-xs sm:text-[13px] leading-relaxed italic transition-colors duration-200 ${isExpanded
                                  ? "line-clamp-none text-stone-900 dark:text-white"
                                  : "line-clamp-3 text-stone-700 dark:text-stone-200 group-hover:text-stone-900 dark:group-hover:text-white"
                                }`}
                            >
                              &ldquo;{item.quote}&rdquo;
                            </p>
                          </div>
                        </div>

                        {/* Bottom Area: Measurable Outcome Pill + Inline Read Review Toggle */}
                        <div className="pt-3 border-t border-stone-200/70 dark:border-white/10 flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="text-base sm:text-lg font-black text-[#2563EB] leading-none">
                              {item.metric}
                            </span>
                            <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                              {item.metricLabel}
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              const next = isExpanded ? null : cardKey;
                              setExpandedCardKey(next);
                              if (next) setIsPlaying(false);
                            }}
                            className="inline-flex items-center gap-1 text-[11px] font-bold text-[#2563EB] hover:text-[#1D4ED8] group/link shrink-0 cursor-pointer"
                          >
                            <span>{isExpanded ? "Show Less" : "Read Review"}</span>
                            <ArrowUpRight
                              className={`w-3 h-3 transition-transform ${isExpanded
                                  ? "rotate-180"
                                  : "group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                                }`}
                            />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>

            {/* Side Fade Gradient Overlays directly at container edges */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-16 bg-gradient-to-r from-white dark:from-[#0B1220] to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-16 bg-gradient-to-l from-white dark:from-[#0B1220] to-transparent z-10" />
          </div>
        )}
      </div>
    </section>
  );
}
