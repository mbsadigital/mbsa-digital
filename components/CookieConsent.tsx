
"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Cookie,
  ShieldCheck,
  ChevronRight,
  X,
  Settings2,
  Check,
} from "lucide-react";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const STORAGE_KEY = "mbsa_cookie_consent_v1";

interface CookiePreferences {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
}

const DEFAULT_PREFERENCES: CookiePreferences = {
  necessary: true,
  analytics: false,
  marketing: false,
};

function isValidPreferences(value: unknown): value is CookiePreferences {
  if (!value || typeof value !== "object") return false;

  const preferences = value as Record<string, unknown>;

  return (
    preferences.necessary === true &&
    typeof preferences.analytics === "boolean" &&
    typeof preferences.marketing === "boolean"
  );
}

export default function CookieConsent() {
  const [isOpen, setIsOpen] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [preferences, setPreferences] =
    useState<CookiePreferences>(DEFAULT_PREFERENCES);

  // Update Google Consent Mode
  const updateGtagConsent = useCallback(
    (analytics: boolean, marketing: boolean) => {
      if (typeof window !== "undefined" && window.gtag) {
        window.gtag("consent", "update", {
          analytics_storage: analytics ? "granted" : "denied",
          ad_storage: marketing ? "granted" : "denied",
          ad_user_data: marketing ? "granted" : "denied",
          ad_personalization: marketing ? "granted" : "denied",
        });
      }
    },
    []
  );

  // Load previously saved consent
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);

        if (!stored) {
          setIsOpen(true);
          return;
        }

        const parsed: unknown = JSON.parse(stored);

        if (!isValidPreferences(parsed)) {
          setIsOpen(true);
          return;
        }

        setPreferences(parsed);

        updateGtagConsent(
          parsed.analytics,
          parsed.marketing
        );
      } catch {
        setIsOpen(true);
      }
    }, 1200);

    return () => window.clearTimeout(timer);
  }, [updateGtagConsent]);

  // Open cookie settings from another part of the website
  useEffect(() => {
    const handleOpenBanner = () => {
      setShowPreferences(true);
      setIsOpen(true);
    };

    window.addEventListener(
      "open-cookie-banner",
      handleOpenBanner
    );

    return () => {
      window.removeEventListener(
        "open-cookie-banner",
        handleOpenBanner
      );
    };
  }, []);

  // Save consent preferences
  const saveConsent = useCallback(
    (consent: CookiePreferences) => {
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(consent)
        );
      } catch {
        // Storage may be unavailable.
      }

      setPreferences(consent);

      updateGtagConsent(
        consent.analytics,
        consent.marketing
      );

      setIsOpen(false);
      setShowPreferences(false);
    },
    [updateGtagConsent]
  );

  // Accept all cookies
  const handleAcceptAll = () => {
    saveConsent({
      necessary: true,
      analytics: true,
      marketing: true,
    });
  };

  // Reject all non-essential cookies
  const handleDecline = () => {
    saveConsent({
      necessary: true,
      analytics: false,
      marketing: false,
    });
  };

  // Save custom preferences
  const handleSavePreferences = () => {
    saveConsent({
      necessary: true,
      analytics: preferences.analytics,
      marketing: preferences.marketing,
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-x-0 bottom-3 sm:bottom-6 z-[9999] flex justify-center px-3 sm:px-4 pointer-events-none">
          <motion.aside
            initial={{
              opacity: 0,
              y: 40,
              scale: 0.96,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: 30,
              scale: 0.96,
            }}
            transition={{
              duration: 0.35,
              ease: "easeOut",
            }}
            aria-label="Cookie consent banner"
            className="w-full sm:max-w-xl md:max-w-2xl pointer-events-auto"
          >
            <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-stone-200/90 dark:border-white/10 bg-white/95 dark:bg-[#0B1220]/95 backdrop-blur-xl p-5 sm:p-6 text-stone-900 dark:text-white shadow-[0_20px_60px_-15px_rgba(0,0,0,0.35)] dark:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.7)]">

              {/* Brand Accent */}
              <div className="absolute -top-12 -right-12 w-44 h-44 rounded-full bg-[#2563EB]/10 dark:bg-[#2563EB]/20 blur-3xl pointer-events-none" />

              {/* Header */}
              <div className="relative z-10 flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-50 dark:bg-blue-950/50 text-[#2563EB] dark:text-[#60A5FA]">
                    <Cookie className="h-5 w-5" />
                  </div>

                  <div>
                    <h3 className="text-sm sm:text-base font-bold leading-tight text-stone-950 dark:text-white">
                      We Value Your Privacy
                    </h3>


                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleDecline}
                  aria-label="Reject non-essential cookies and close"
                  className="flex h-7 w-7 items-center justify-center rounded-full text-stone-400 transition-colors hover:bg-stone-100 hover:text-stone-700 dark:hover:bg-white/10 dark:hover:text-stone-200"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Main Content */}
              <div className="relative z-10 mt-3">
                <p className="text-xs sm:text-[13px] leading-relaxed text-stone-600 dark:text-stone-300">
                  At MBSA Digital, we use cookies to improve your
                  website experience, understand how visitors
                  interact with our digital marketing services,
                  measure SEO performance, and optimize advertising
                  campaigns. You can choose which cookies to allow
                  at any time.
                </p>
              </div>

              {/* Cookie Preferences */}
              <AnimatePresence>
                {showPreferences && (
                  <motion.div
                    initial={{
                      opacity: 0,
                      height: 0,
                    }}
                    animate={{
                      opacity: 1,
                      height: "auto",
                    }}
                    exit={{
                      opacity: 0,
                      height: 0,
                    }}
                    transition={{
                      duration: 0.25,
                    }}
                    className="relative z-10 mt-4 space-y-3 overflow-hidden border-t border-stone-200/80 pt-4 dark:border-white/10"
                  >
                    {/* Necessary Cookies */}
                    <div className="flex items-center justify-between rounded-xl border border-stone-200/60 bg-stone-50 p-2.5 dark:border-white/5 dark:bg-white/[0.04]">
                      <div className="pr-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-bold text-stone-900 dark:text-white">
                            Strictly Necessary
                          </span>

                          <span className="rounded bg-emerald-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400">
                            Always Active
                          </span>
                        </div>

                        <p className="mt-0.5 text-[11px] text-stone-500 dark:text-stone-400">
                          Required for website security,
                          navigation, and essential functionality.
                        </p>
                      </div>

                      <div
                        aria-label="Necessary cookies are always active"
                        className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#2563EB] text-white"
                      >
                        <Check className="h-3.5 w-3.5" />
                      </div>
                    </div>

                    {/* Analytics Cookies */}
                    <label className="flex cursor-pointer items-center justify-between rounded-xl border border-stone-200/60 bg-stone-50 p-2.5 transition-colors hover:border-blue-500/30 dark:border-white/5 dark:bg-white/[0.04]">
                      <div className="pr-3">
                        <span className="text-xs font-bold text-stone-900 dark:text-white">
                          Analytics & Performance
                        </span>

                        <p className="mt-0.5 text-[11px] text-stone-500 dark:text-stone-400">
                          Helps us understand website traffic,
                          visitor behavior, and SEO performance
                          through tools such as Google Analytics 4.
                        </p>
                      </div>

                      <input
                        type="checkbox"
                        checked={preferences.analytics}
                        onChange={(e) =>
                          setPreferences((prev) => ({
                            ...prev,
                            analytics: e.target.checked,
                          }))
                        }
                        className="h-4 w-4 shrink-0 cursor-pointer accent-[#2563EB] focus:ring-[#2563EB]"
                      />
                    </label>

                    {/* Marketing Cookies */}
                    <label className="flex cursor-pointer items-center justify-between rounded-xl border border-stone-200/60 bg-stone-50 p-2.5 transition-colors hover:border-blue-500/30 dark:border-white/5 dark:bg-white/[0.04]">
                      <div className="pr-3">
                        <span className="text-xs font-bold text-stone-900 dark:text-white">
                          Marketing & Advertising
                        </span>

                        <p className="mt-0.5 text-[11px] text-stone-500 dark:text-stone-400">
                          Helps measure campaign conversions,
                          advertising effectiveness, and
                          personalized marketing where applicable.
                        </p>
                      </div>

                      <input
                        type="checkbox"
                        checked={preferences.marketing}
                        onChange={(e) =>
                          setPreferences((prev) => ({
                            ...prev,
                            marketing: e.target.checked,
                          }))
                        }
                        className="h-4 w-4 shrink-0 cursor-pointer accent-[#2563EB] focus:ring-[#2563EB]"
                      />
                    </label>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Footer Actions */}
              <div className="relative z-10 mt-4 flex flex-col justify-between gap-3 border-t border-stone-200/80 pt-3 dark:border-white/10 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                  <Link
                    href="/cookies-policy"
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-stone-500 underline underline-offset-2 transition-colors hover:text-[#2563EB] dark:text-stone-400 dark:hover:text-[#60A5FA]"
                  >
                    Cookies Policy
                    <ChevronRight className="h-3 w-3" />
                  </Link>


                </div>

                <div className="flex items-center gap-2">
                  {showPreferences ? (
                    <button
                      type="button"
                      onClick={handleSavePreferences}
                      className="flex-1 rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-bold text-white shadow-md shadow-blue-500/25 transition-all hover:bg-blue-600 sm:flex-none"
                    >
                      Save Preferences
                    </button>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={handleDecline}
                        className="flex-1 rounded-xl bg-stone-100 px-3.5 py-2 text-xs font-bold text-stone-700 transition-all hover:bg-stone-200 dark:bg-white/10 dark:text-stone-200 dark:hover:bg-white/15 sm:flex-none"
                      >
                        Reject Non-Essential
                      </button>

                      <button
                        type="button"
                        onClick={handleAcceptAll}
                        className="flex-1 rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-bold text-white shadow-md shadow-blue-500/25 transition-all hover:bg-blue-600 sm:flex-none"
                      >
                        Accept All
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
