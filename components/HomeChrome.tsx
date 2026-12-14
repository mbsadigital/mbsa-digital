"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { ArrowUp } from "lucide-react";

/**
 * Scroll-reveal wrapper that defers offscreen paint with CSS content-visibility.
 */
export function RevealSection({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05, margin: "0px 0px -40px 0px" }}
      transition={{
        duration: 0.45,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`perf-section ${className}`.trim()}
    >
      {children}
    </motion.div>
  );
}

export function SectionLoader({ minHeight = 420 }: { minHeight?: number }) {
  return (
    <div
      style={{ minHeight }}
      className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 flex flex-col justify-center gap-5 animate-pulse"
      aria-hidden="true"
    >
      <div className="h-3 w-28 rounded-full bg-slate-200 dark:bg-white/10" />
      <div className="h-9 w-72 sm:w-96 rounded-xl bg-slate-200 dark:bg-white/10" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
        <div className="h-44 rounded-2xl bg-slate-100 dark:bg-white/[0.04]" />
        <div className="h-44 rounded-2xl bg-slate-100 dark:bg-white/[0.04] hidden md:block" />
        <div className="h-44 rounded-2xl bg-slate-100 dark:bg-white/[0.04] hidden md:block" />
      </div>
    </div>
  );
}

/**
 * Defers mounting of heavy below-the-fold sections until they approach the viewport,
 * keeping initial startup JS execution minimal while preserving layout height (0 CLS).
 */
export function LazySection({
  children,
  minHeight = 420,
  id,
}: {
  children: React.ReactNode;
  minHeight?: number;
  id?: string;
}) {
  const [mounted, setMounted] = useState(false);
  const hostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (mounted) return;
    // Mount immediately if navigating directly to a section hash (e.g. /#testimonials)
    if (typeof window !== "undefined" && window.location.hash) {
      setMounted(true);
      return;
    }
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setMounted(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setMounted(true);
          observer.disconnect();
        }
      },
      { rootMargin: "350px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [mounted]);

  return (
    <div ref={hostRef} id={id} className="perf-section">
      {mounted ? children : <SectionLoader minHeight={minHeight} />}
    </div>
  );
}

/**
 * Isolated scroll-to-top floating button; keeping scroll state local avoids re-rendering the page.
 */
export function ScrollToTopButton() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [scrollPercent, setScrollPercent] = useState(0);
  const { scrollY, scrollYProgress } = useScroll();

  useEffect(() => {
    const unsubscribeScroll = scrollY.on("change", (latest) => {
      const shouldShow = latest > 500;
      setShowScrollTop((prev) => (prev !== shouldShow ? shouldShow : prev));
    });
    const unsubscribeProgress = scrollYProgress.on("change", (latest) => {
      const nextPct = Math.round(latest * 100);
      setScrollPercent((prev) => (Math.abs(prev - nextPct) >= 2 ? nextPct : prev));
    });

    return () => {
      unsubscribeScroll();
      unsubscribeProgress();
    };
  }, [scrollY, scrollYProgress]);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <AnimatePresence>
      {showScrollTop && (
        <motion.button
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          whileHover={{ scale: 1.1, y: -2 }}
          whileTap={{ scale: 0.95 }}
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 p-2.5 sm:p-3 rounded-2xl bg-white/90 dark:bg-[#111B2E]/90 text-[#2563EB] border border-[#2563EB]/40 backdrop-blur-xl shadow-[0_4px_25px_rgba(37,99,235,0.25)] hover:border-[#2563EB] hover:shadow-[0_8px_35px_rgba(37,99,235,0.50)] transition-all duration-300 flex items-center gap-1.5 sm:gap-2 group cursor-pointer"
        >
          <ArrowUp className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#2563EB] transition-transform duration-300 group-hover:-translate-y-0.5" />
          <span className="text-[9px] sm:text-[10px] font-bold tracking-wider text-stone-700 dark:text-stone-300">
            {scrollPercent}%
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}

/**
 * Hardware-accelerated top global scroll progress indicator.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#2563EB] via-[#14B8A6] to-[#2563EB] origin-left z-[9999] shadow-[0_0_12px_rgba(37,99,235,0.85)] pointer-events-none"
      style={{ scaleX }}
    />
  );
}
