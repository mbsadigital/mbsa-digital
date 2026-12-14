"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Star,
  BarChart3,
  Heart,
  Trophy,
  QrCode,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  Loader2,
  AlertCircle,
  Send,
  Award,
  X,
  ZoomIn,
} from "lucide-react";

const PLATFORM_URLS = {
  gmb: "https://share.google/ZSlkW2BE9nfy9sBsn",
  instagram: "https://www.instagram.com/mbsadigitalsolutions?jplx=MXU3a2d5amlhYTc4cg%3D%3D",
  linkedin:
    "https://www.linkedin.com/in/muskan-shekh-a1b7371a0?utm_source=share_via&utm_content=profile&utm_medium=member_android",
};

function GoogleBadgeIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.13C3.26 21.36 7.33 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.27a7.22 7.22 0 0 1 0-4.54V6.6H1.25a11.98 11.98 0 0 0 0 10.8l4.03-3.13z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.6l4.03 3.13c.95-2.83 3.6-4.98 6.72-4.98z"
      />
    </svg>
  );
}

function InstagramBadgeIcon({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-xl bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white shadow-sm ${className}`}
    >
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
      </svg>
    </span>
  );
}

function LinkedInBadgeIcon({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-xl bg-[#0A66C2] text-white font-black text-base shadow-sm ${className}`}
    >
      in
    </span>
  );
}

export default function ReviewPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const [zoomedQr, setZoomedQr] = useState<{ src: string; title: string; url: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;

    setError(null);

    if (!name.trim() || !email.trim() || !description.trim()) {
      setError("Please fill in your name, email, star rating, and review description.");
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          rating,
          description: description.trim(),
        }),
      });

      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.success) {
        throw new Error(data?.error || "Could not submit your review. Please try again.");
      }

      setSubmitted(true);
      setTimeout(() => {
        router.push("/#testimonials");
      }, 1500);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const activeStars = hoverRating || rating;

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#EEF5FF] via-[#F8FAFC] to-[#E0F2FE] dark:from-[#060B16] dark:via-[#0B1220] dark:to-[#081A2B] text-[#0B1220] dark:text-white transition-colors duration-500 py-8 sm:py-14 lg:py-20">
      {/* Ambient decorative background glows */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#2563EB]/12 dark:bg-[#2563EB]/18 blur-3xl" />
        <div className="absolute top-1/3 -right-24 w-96 h-96 rounded-full bg-[#14B8A6]/12 dark:bg-[#14B8A6]/15 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 rounded-full bg-[#38BDF8]/10 dark:bg-[#38BDF8]/10 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10 lg:space-y-12">
        {/* =========================================================
            1. HERO SECTION (MATCHING REFERENCE UI)
        ========================================================= */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center">
          {/* Left Hero Copy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 space-y-5 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-white/10 border border-slate-200/90 dark:border-white/15 shadow-xs">
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                Customer Reviews
              </span>
            </div>

            <h1 className="text-[32px] min-[380px]:text-4xl sm:text-5xl lg:text-6xl xl:text-[64px] font-black tracking-tight leading-[1.08] text-[#0B1220] dark:text-white">
              Your Reviews
              <span className="block mt-1">
                <span className="text-[#2563EB] dark:text-[#3B82F6]">Help Us </span>
                <span className="relative inline-block text-[#0F766E] dark:text-[#14B8A6]">
                  Grow!
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 140 14"
                    className="absolute -bottom-1.5 left-0 w-full h-3 text-[#2563EB]/70 dark:text-[#14B8A6]/80"
                    fill="none"
                  >
                    <path
                      d="M3 10 C 40 2, 95 2, 137 8"
                      stroke="currentColor"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Share your experience and support our journey by submitting your review below or scanning a QR code for your favourite platform.
            </p>

            {/* 3 Mini Highlights Row */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6 pt-2 text-left">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200/80 dark:border-blue-500/25 flex items-center justify-center text-[#2563EB] dark:text-[#60A5FA]">
                  <BarChart3 className="w-4 h-4" />
                </span>
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200 leading-tight">
                  Help Others
                  <br />
                  Find Us
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-xl bg-sky-50 dark:bg-sky-950/60 border border-sky-200/80 dark:border-sky-500/25 flex items-center justify-center text-[#0284C7] dark:text-[#38BDF8]">
                  <Heart className="w-4 h-4 fill-current" />
                </span>
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200 leading-tight">
                  Support Our
                  <br />
                  Business
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-xl bg-teal-50 dark:bg-teal-950/60 border border-teal-200/80 dark:border-teal-500/25 flex items-center justify-center text-[#0F766E] dark:text-[#14B8A6]">
                  <Trophy className="w-4 h-4" />
                </span>
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200 leading-tight">
                  Grow
                  <br />
                  Together
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Hero Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[300px] sm:max-w-[380px] lg:max-w-[420px]">
              <div className="relative rounded-2xl sm:rounded-3xl p-[5px] sm:p-[6px] bg-[conic-gradient(from_45deg,#4285F4_0deg,#4285F4_90deg,#EA4335_90deg,#EA4335_180deg,#FBBC05_180deg,#FBBC05_270deg,#34A853_270deg,#34A853_360deg)] shadow-[0_24px_60px_-15px_rgba(66,133,244,0.35)]">
                <div className="relative overflow-hidden rounded-[11px] sm:rounded-[18px] bg-white dark:bg-[#0E1726]">
                  <Image
                    src="/Reviewimage.png"
                    alt="Customer Reviews — Rate Us on Google"
                    width={520}
                    height={520}
                    sizes="(max-width: 640px) 300px, (max-width: 1024px) 380px, 420px"
                    priority
                    loading="eager"
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* =========================================================
            2. DIRECT REVIEW SUBMISSION FORM (NAME, EMAIL, STAR, DESCRIPTION)
        ========================================================= */}
        <section
          id="write-review"
          className="rounded-2xl sm:rounded-3xl bg-white/95 dark:bg-[#0E1726]/95 border border-slate-200/90 dark:border-white/10 p-5 sm:p-8 lg:p-10 shadow-[0_20px_50px_-20px_rgba(37,99,235,0.2)] backdrop-blur-xl"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 mb-6 border-b border-slate-200/80 dark:border-white/10">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#2563EB] dark:text-[#14B8A6]">
                Submit Feedback
              </span>
              <h2 className="mt-1 text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-[#0B1220] dark:text-white">
                Leave a Client Review
              </h2>
            </div>
            <Link
              href="/#testimonials"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2563EB] dark:text-[#60A5FA] hover:underline"
            >
              <span>View Homepage Testimonials</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="review-success"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="py-10 text-center space-y-3"
              >
                <div className="w-16 h-16 rounded-full bg-teal-50 dark:bg-teal-950/60 border border-teal-500/30 text-[#14B8A6] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-[#0B1220] dark:text-white">
                  Thank You for Your Review!
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Your review is now live. Redirecting you to Testimonials on the home page...
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="review-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onSubmit={handleSubmit}
                autoComplete="off"
                className="space-y-5"
              >
                {error && (
                  <div className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-500/40 text-red-700 dark:text-red-300 text-xs sm:text-sm flex items-center gap-2 font-medium">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="review-name"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2"
                    >
                      Your Name *
                    </label>
                    <input
                      id="review-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Sarah Jenkins"
                      required
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#0B1220] border border-slate-200 dark:border-white/15 focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/15 text-sm text-[#0B1220] dark:text-white placeholder:text-slate-400 outline-none transition-all"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="review-email"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2"
                    >
                      Email Address *{" "}
                      <span className="normal-case font-medium text-slate-400">(kept private)</span>
                    </label>
                    <input
                      id="review-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      required
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#0B1220] border border-slate-200 dark:border-white/15 focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/15 text-sm text-[#0B1220] dark:text-white placeholder:text-slate-400 outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Star Rating */}
                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2">
                    Star Rating *
                  </span>
                  <div className="inline-flex flex-wrap items-center gap-1 sm:gap-2 rounded-2xl bg-slate-50 dark:bg-[#0B1220] border border-slate-200 dark:border-white/15 px-3 sm:px-4 py-2 sm:py-2.5">
                    {[1, 2, 3, 4, 5].map((starValue) => {
                      const filled = starValue <= activeStars;
                      return (
                        <button
                          key={starValue}
                          type="button"
                          onClick={() => setRating(starValue)}
                          onMouseEnter={() => setHoverRating(starValue)}
                          onMouseLeave={() => setHoverRating(0)}
                          aria-label={`Rate ${starValue} out of 5 stars`}
                          className="p-1 rounded-lg transition-transform hover:scale-115 active:scale-95 cursor-pointer focus-visible:outline-none"
                        >
                          <Star
                            className={`w-6 h-6 sm:w-7 sm:h-7 transition-colors ${
                              filled
                                ? "text-amber-400 fill-amber-400 drop-shadow-xs"
                                : "text-slate-300 dark:text-slate-600"
                            }`}
                          />
                        </button>
                      );
                    })}
                    <span className="ml-1.5 sm:ml-2 text-xs font-extrabold text-slate-700 dark:text-slate-200">
                      {rating} / 5 Stars
                    </span>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label
                    htmlFor="review-description"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2"
                  >
                    Your Review / Experience *
                  </label>
                  <textarea
                    id="review-description"
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Share how MBSA Digital helped your SEO, website, or digital growth..."
                    required
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#0B1220] border border-slate-200 dark:border-white/15 focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/15 text-sm text-[#0B1220] dark:text-white placeholder:text-slate-400 outline-none transition-all resize-y"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 pt-1">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Submitting publishes your review to our Homepage Testimonials section.
                  </p>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#2563EB] hover:bg-blue-700 text-white text-sm font-bold shadow-lg shadow-[#2563EB]/30 transition-all hover:-translate-y-0.5 cursor-pointer disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Submit Review</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </section>

        {/* =========================================================
            3. 3 QR SCANNER PLATFORM CARDS (LEFT CONTENT + RIGHT BIG QR)
        ========================================================= */}
        <section aria-label="Scan QR codes to review and follow">
          <div className="space-y-6">
            {[
              {
                key: "gmb",
                badge: "Verified Google Profile",
                title: "Google Business Profile (GMB)",
                subtitle: "Scan the QR code to leave a Google review",
                desc: "Loved working with MBSA Digital on SEO, AI search, paid ads, or your website? Scan this QR code with your phone camera to rate us on Google and help other businesses discover our work.",
                qrSrc: "/mbsagmbreview.png",
                qrAlt: "Scan Google Business Profile QR Code to Leave a Review",
                zoomTitle: "Google Business Profile (GMB) Review QR",
                url: PLATFORM_URLS.gmb,
                ctaLabel: "Scan & Review",
                ctaClass:
                  "bg-gradient-to-r from-[#0F2C6E] to-[#1D4ED8] hover:from-[#1D4ED8] hover:to-[#2563EB]",
                icon: <GoogleBadgeIcon className="w-9 h-9 shrink-0" />,
                showQrIcon: true,
              },
              {
                key: "instagram",
                badge: "@mbsadigitalsolutions",
                title: "Instagram",
                subtitle: "Scan the QR code to follow us on Instagram",
                desc: "Follow MBSA Digital on Instagram for actionable SEO tips, Google Search Console wins, website launches, and behind-the-scenes client growth breakdowns.",
                qrSrc: "/mbsainstgramreview.png",
                qrAlt: "Scan Instagram QR Code to Follow MBSA Digital",
                zoomTitle: "Instagram Follow QR (@mbsadigitalsolutions)",
                url: PLATFORM_URLS.instagram,
                ctaLabel: "Scan & Follow",
                ctaClass:
                  "bg-gradient-to-r from-[#F97316] via-[#EC4899] to-[#A855F7] hover:opacity-95",
                icon: <InstagramBadgeIcon className="w-9 h-9 shrink-0" />,
                showQrIcon: false,
              },
              {
                key: "linkedin",
                badge: "Founder & Agency Network",
                title: "LinkedIn",
                subtitle: "Scan the QR code to connect on LinkedIn",
                desc: "Connect directly with Muskan Shekh and MBSA Digital on LinkedIn for technical SEO insights, AEO/GEO updates, and partnership opportunities across the UK and India.",
                qrSrc: "/mbsalinkedinreview.png",
                qrAlt: "Scan LinkedIn QR Code to Connect",
                zoomTitle: "LinkedIn Connect & Review QR",
                url: PLATFORM_URLS.linkedin,
                ctaLabel: "Scan & Connect",
                ctaClass:
                  "bg-gradient-to-r from-[#0A66C2] to-[#1D4ED8] hover:from-[#1D4ED8] hover:to-[#2563EB]",
                icon: <LinkedInBadgeIcon className="w-9 h-9 shrink-0" />,
                showQrIcon: false,
              },
            ].map((item) => (
              <div
                key={item.key}
                className="flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8 lg:gap-10 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#0E1726] border border-slate-200/90 dark:border-white/10 p-5 sm:p-8 lg:p-10 shadow-md hover:shadow-lg transition-shadow"
              >
                {/* Left Side: Platform Content */}
                <div className="w-full md:flex-1 text-center md:text-left space-y-3 sm:space-y-3.5 max-w-xl mx-auto md:mx-0">
                  <span className="inline-block text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#2563EB] dark:text-[#14B8A6]">
                    {item.badge}
                  </span>

                  <div className="flex items-center justify-center md:justify-start gap-2.5 sm:gap-3">
                    {item.icon}
                    <h3 className="text-xl sm:text-2xl md:text-3xl font-black tracking-tight text-[#0B1220] dark:text-white">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-sm sm:text-base font-bold text-[#2563EB] dark:text-[#60A5FA]">
                    {item.subtitle}
                  </p>

                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.desc}
                  </p>

                  <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-3">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center justify-center gap-2 py-3 px-6 rounded-full ${item.ctaClass} text-white text-xs sm:text-sm font-bold shadow-md transition-all hover:-translate-y-0.5`}
                    >
                      {item.showQrIcon && <QrCode className="w-4 h-4" />}
                      <span>{item.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() =>
                        setZoomedQr({
                          src: item.qrSrc,
                          title: item.zoomTitle,
                          url: item.url,
                        })
                      }
                      className="inline-flex items-center gap-1.5 py-3 px-4 rounded-full border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-white/5 text-xs font-bold text-slate-700 dark:text-slate-200 hover:border-[#2563EB] cursor-pointer transition-colors"
                    >
                      <ZoomIn className="w-3.5 h-3.5" />
                      <span>Enlarge QR</span>
                    </button>
                  </div>
                </div>

                {/* Right Side: Big Scannable QR Code */}
                <button
                  type="button"
                  onClick={() =>
                    setZoomedQr({
                      src: item.qrSrc,
                      title: item.zoomTitle,
                      url: item.url,
                    })
                  }
                  className="group relative shrink-0 w-56 h-56 min-[380px]:w-64 min-[380px]:h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-2xl bg-white p-2 border border-slate-200 shadow-sm overflow-hidden cursor-pointer flex items-center justify-center"
                  title="Click to enlarge QR code"
                >
                  <Image
                    src={item.qrSrc}
                    alt={item.qrAlt}
                    fill
                    sizes="(max-width: 380px) 224px, (max-width: 640px) 256px, (max-width: 1024px) 288px, 320px"
                    className="object-contain p-1.5 transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute bottom-2.5 right-2.5 p-1.5 rounded-lg bg-slate-900/75 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="w-4 h-4" />
                  </span>
                </button>
              </div>
            ))}
          </div>

          <p className="mt-5 text-center text-xs font-bold tracking-wider text-slate-500 dark:text-slate-400">
            Stay Connected · Follow · Review · Grow
          </p>
        </section>

        {/* =========================================================
            4. BOTTOM 2-CARD BANNER (WHY YOUR REVIEW MATTERS + CTA)
        ========================================================= */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          {/* Left Card: Why Your Review Matters? */}
          <div className="lg:col-span-5 rounded-2xl sm:rounded-3xl bg-white/95 dark:bg-[#0E1726] border border-slate-200/90 dark:border-white/10 p-5 sm:p-7 shadow-sm flex flex-col sm:flex-row items-center text-center sm:text-left gap-4 sm:gap-5">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#38BDF8] text-white flex items-center justify-center shadow-lg shrink-0">
              <Award className="w-7 h-7 sm:w-8 sm:h-8" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-black text-[#0B1220] dark:text-white">
                Why Your Review Matters?
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Your feedback helps us improve, builds trust with new clients, and motivates our team to deliver even better results.
              </p>
              <span className="mt-3 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#1D4ED8] text-white text-xs font-bold shadow-sm">
                <span>Thank You!</span>
                <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400" />
              </span>
            </div>
          </div>

          {/* Right Banner: Together We Grow Stronger! */}
          <div className="lg:col-span-7 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#071B44] via-[#0B2A6B] to-[#0E3A8A] text-white p-5 sm:p-8 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-5 sm:gap-6">
            <div className="flex flex-col sm:flex-row items-center sm:items-center text-center sm:text-left gap-4 sm:gap-5">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center text-[#38BDF8] shrink-0">
                <BarChart3 className="w-7 h-7 sm:w-8 sm:h-8" />
              </div>
              <div>
                <h3 className="text-xl sm:text-3xl font-black tracking-tight leading-tight">
                  Together
                  <span className="block">
                    We Grow <span className="text-[#2DD4BF]">Stronger!</span>
                  </span>
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-blue-100/90">
                  Your support means a lot to us.
                </p>
              </div>
            </div>
            <span className="font-[family-name:var(--font-caveat)] text-3xl sm:text-4xl font-bold text-[#38BDF8] -rotate-3 shrink-0">
              Thank You!
            </span>
          </div>
        </section>
      </div>

      {/* QR Lightbox Modal */}
      <AnimatePresence>
        {zoomedQr && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomedQr(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-sm w-full rounded-3xl bg-white dark:bg-[#0E1726] p-6 text-center shadow-2xl border border-slate-200 dark:border-white/15"
            >
              <button
                type="button"
                onClick={() => setZoomedQr(null)}
                aria-label="Close QR preview"
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 hover:bg-slate-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <h3 className="text-base font-extrabold text-[#0B1220] dark:text-white pr-6">
                {zoomedQr.title}
              </h3>
              <div className="relative mx-auto mt-4 w-56 h-56 sm:w-64 sm:h-64 rounded-2xl bg-white p-3 border border-slate-200">
                <Image
                  src={zoomedQr.src}
                  alt={zoomedQr.title}
                  fill
                  sizes="(max-width: 640px) 224px, 256px"
                  className="object-contain p-2"
                />
              </div>
              <a
                href={zoomedQr.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-full bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-bold"
              >
                <span>Open Link Directly</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
