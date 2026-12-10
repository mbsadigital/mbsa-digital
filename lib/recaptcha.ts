"use client";

declare global {
  interface Window {
    grecaptcha?: {
      ready: (cb: () => void) => void;
      execute: (siteKey: string, options: { action: string }) => Promise<string>;
    };
  }
}

const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || "";
const SCRIPT_ID = "google-recaptcha-v3-script";

let scriptPromise: Promise<void> | null = null;

/**
 * Loads the Google reCAPTCHA v3 script once on demand if NEXT_PUBLIC_RECAPTCHA_SITE_KEY is set.
 */
export function loadRecaptchaScript(): Promise<void> {
  if (typeof window === "undefined" || !RECAPTCHA_SITE_KEY) {
    return Promise.resolve();
  }

  if (window.grecaptcha) {
    return Promise.resolve();
  }

  if (scriptPromise) {
    return scriptPromise;
  }

  scriptPromise = new Promise<void>((resolve, reject) => {
    const existing = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null;
    if (existing) {
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener("error", () => reject(new Error("Failed to load reCAPTCHA script.")), { once: true });
      return;
    }

    const script = document.createElement("script");
    script.id = SCRIPT_ID;
    script.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(RECAPTCHA_SITE_KEY)}`;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => {
      scriptPromise = null;
      reject(new Error("Failed to load reCAPTCHA v3."));
    };
    document.head.appendChild(script);
  });

  return scriptPromise;
}

/**
 * Executes Google reCAPTCHA v3 for the given action and returns a verification token.
 * Returns null if NEXT_PUBLIC_RECAPTCHA_SITE_KEY is not configured or if the site key
 * is invalid/not authorized for the current domain (e.g. localhost), preventing runtime crashes.
 */
export async function executeRecaptchaV3(action: string): Promise<string | null> {
  if (typeof window === "undefined" || !RECAPTCHA_SITE_KEY) {
    return null;
  }

  try {
    await loadRecaptchaScript();
  } catch {
    return null;
  }

  return new Promise<string | null>((resolve) => {
    if (!window.grecaptcha || typeof window.grecaptcha.execute !== "function") {
      resolve(null);
      return;
    }

    try {
      window.grecaptcha.ready(() => {
        try {
          window.grecaptcha!
            .execute(RECAPTCHA_SITE_KEY, { action })
            .then((token) => resolve(token))
            .catch((err) => {
              console.warn("reCAPTCHA v3 execution skipped:", err?.message || err);
              resolve(null);
            });
        } catch (syncErr) {
          console.warn(
            "reCAPTCHA v3 site key invalid or not authorized for this domain:",
            syncErr instanceof Error ? syncErr.message : syncErr
          );
          resolve(null);
        }
      });
    } catch {
      resolve(null);
    }
  });
}
