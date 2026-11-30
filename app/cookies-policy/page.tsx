import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { constructMetadata, getCookiesPolicyGraphJsonLd } from "@/lib/seo";
import { Cookie, ShieldCheck, ArrowLeft, Sliders, CheckCircle2 } from "lucide-react";
import ManageCookiesButton from "./ManageCookiesButton";

export const metadata: Metadata = constructMetadata({
  title: "Cookies Policy | MBSA Digital",
  description:
    "Learn how MBSA Digital uses cookies, telemetry, and Google Consent Mode v2 to provide secure website browsing and privacy-compliant analytics.",
  path: "/cookies-policy",
  keywords: [
    "MBSA Digital cookies policy",
    "cookie preferences",
    "Google Consent Mode v2",
    "UK GDPR cookies",
    "analytics cookies",
  ],
});

export default function CookiesPolicyPage() {
  const cookiesJsonLd = getCookiesPolicyGraphJsonLd();

  return (
    <main className="min-h-screen bg-stone-50 dark:bg-[#0B1220] py-16 sm:py-24 text-stone-900 dark:text-stone-100 transition-colors">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(cookiesJsonLd) }}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#2563EB] dark:text-[#60A5FA] mb-8 hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <div className="bg-white dark:bg-[#111B2E] rounded-3xl p-6 sm:p-10 md:p-12 border border-stone-200/80 dark:border-white/10 shadow-sm space-y-8">
          {/* Header */}
          <div className="space-y-3 border-b border-stone-100 dark:border-white/5 pb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/40 text-[#2563EB] dark:text-[#60A5FA] text-xs font-bold">
              <Cookie className="w-4 h-4" />
              <span>Cookie Governance &amp; Consent</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-stone-900 dark:text-white tracking-tight">
              Cookies Policy
            </h1>
            <p className="text-sm text-stone-500 dark:text-stone-400">
              Last updated: November 2026 · Complies with UK PECR, UK GDPR &amp; Google Consent Mode v2
            </p>
          </div>

          {/* Quick Consent Management Action Box */}
          <div className="p-5 sm:p-6 rounded-2xl bg-blue-50/70 dark:bg-blue-950/20 border border-blue-200/60 dark:border-blue-900/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-sm sm:text-base font-bold text-stone-900 dark:text-white flex items-center gap-2">
                <Sliders className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA]" />
                <span>Your Cookie Preferences</span>
              </h2>
              <p className="text-xs text-stone-600 dark:text-stone-400">
                You can review, modify, or revoke your consent choices at any time.
              </p>
            </div>
            <ManageCookiesButton />
          </div>

          <div className="prose dark:prose-invert max-w-none text-stone-600 dark:text-stone-300 text-sm sm:text-base leading-relaxed space-y-6 font-normal">
            <p>
              This Cookies Policy explains how <strong>MBSA Digital</strong> (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) uses cookies and similar telemetry technologies when you visit our website at <strong>mbsadigital.com</strong>. It outlines what these technologies are, why we use them, and your rights to manage or disable them.
            </p>

            <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-4">
              1. What Are Cookies?
            </h2>
            <p>
              Cookies are small data text files that are placed on your computer or mobile device when you visit a website. They are widely used by website owners to make their websites work efficiently, provide personalized experiences, protect against unauthorized access, and deliver analytics reporting.
            </p>

            <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-4">
              2. Categories of Cookies We Use
            </h2>
            <p>
              We categorize cookies into three tiers:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 not-prose">
              <div className="p-4 rounded-2xl bg-stone-50 dark:bg-white/[0.04] border border-stone-200/70 dark:border-white/10 space-y-2">
                <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-sm">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Strictly Necessary</span>
                </div>
                <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                  Required for site navigation, security verification, theme switching, and core stability. These cannot be disabled.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-stone-50 dark:bg-white/[0.04] border border-stone-200/70 dark:border-white/10 space-y-2">
                <div className="flex items-center gap-2 text-[#2563EB] dark:text-[#60A5FA] font-bold text-sm">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Performance &amp; Analytics</span>
                </div>
                <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                  Help us count visits, popular pages, load speeds, and bounce metrics anonymously via Google Analytics 4.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-stone-50 dark:bg-white/[0.04] border border-stone-200/70 dark:border-white/10 space-y-2">
                <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold text-sm">
                  <Cookie className="w-4 h-4" />
                  <span>Marketing Attribution</span>
                </div>
                <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                  Allow us to measure organic search conversion funnels and advertising campaign returns without invasive profiling.
                </p>
              </div>
            </div>

            <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-4">
              3. Specific Cookies Deployed on mbsadigital.com
            </h2>
            
            {/* Cookies Table */}
            <div className="overflow-x-auto not-prose">
              <table className="w-full text-left text-xs sm:text-sm border-collapse rounded-2xl overflow-hidden border border-stone-200 dark:border-white/10">
                <thead>
                  <tr className="bg-stone-100 dark:bg-white/[0.06] text-stone-900 dark:text-white border-b border-stone-200 dark:border-white/10">
                    <th className="p-3 font-bold">Cookie Name</th>
                    <th className="p-3 font-bold">Provider</th>
                    <th className="p-3 font-bold">Category</th>
                    <th className="p-3 font-bold">Duration</th>
                    <th className="p-3 font-bold">Purpose</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 dark:divide-white/5 text-stone-600 dark:text-stone-300">
                  <tr>
                    <td className="p-3 font-mono font-bold text-[#2563EB] dark:text-[#60A5FA]">mbsa_cookie_consent_v1</td>
                    <td className="p-3">mbsadigital.com</td>
                    <td className="p-3 font-semibold text-emerald-600 dark:text-emerald-400">Strictly Necessary</td>
                    <td className="p-3">12 Months</td>
                    <td className="p-3">Stores your consent choices and cookie preferences.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-mono font-bold text-[#2563EB] dark:text-[#60A5FA]">portfolio-theme</td>
                    <td className="p-3">mbsadigital.com</td>
                    <td className="p-3 font-semibold text-emerald-600 dark:text-emerald-400">Strictly Necessary</td>
                    <td className="p-3">Persistent</td>
                    <td className="p-3">Remembers your preferred Light or Dark visual theme.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-mono font-bold text-[#2563EB] dark:text-[#60A5FA]">_ga</td>
                    <td className="p-3">Google Analytics</td>
                    <td className="p-3 font-semibold text-blue-600 dark:text-blue-400">Analytics</td>
                    <td className="p-3">2 Years</td>
                    <td className="p-3">Used to distinguish unique visitors anonymously.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-mono font-bold text-[#2563EB] dark:text-[#60A5FA]">_ga_*</td>
                    <td className="p-3">Google Analytics</td>
                    <td className="p-3 font-semibold text-blue-600 dark:text-blue-400">Analytics</td>
                    <td className="p-3">2 Years</td>
                    <td className="p-3">Maintains anonymous session state across pages.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-4">
              4. Google Consent Mode v2
            </h2>
            <p>
              In full accordance with European Union guidelines and the UK Privacy and Electronic Communications Regulations (PECR), our website implements <strong>Google Consent Mode v2</strong>. By default, before you take any action on our banner, all non-essential storage keys (<code className="text-xs bg-stone-100 dark:bg-white/10 px-1 py-0.5 rounded">analytics_storage</code> and <code className="text-xs bg-stone-100 dark:bg-white/10 px-1 py-0.5 rounded">ad_storage</code>) are set to <strong>denied</strong>. They are only activated once you click &ldquo;Accept All&rdquo; or enable them in your granular preferences.
            </p>

            <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-4">
              5. How to Control Cookies in Your Browser
            </h2>
            <p>
              In addition to our on-site controls, most web browsers allow you to manage cookie settings directly:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Google Chrome:</strong> Settings &gt; Privacy and Security &gt; Third-party cookies</li>
              <li><strong>Apple Safari:</strong> Settings &gt; Safari &gt; Advanced &gt; Block All Cookies</li>
              <li><strong>Mozilla Firefox:</strong> Settings &gt; Privacy &amp; Security &gt; Cookies and Site Data</li>
              <li><strong>Microsoft Edge:</strong> Settings &gt; Cookies and site permissions &gt; Manage and delete cookies</li>
            </ul>

            <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-4">
              6. Contact Us
            </h2>
            <p>
              If you have any questions or feedback regarding our use of cookies or privacy practices, please contact us directly at:
            </p>
            <div className="p-4 rounded-xl bg-stone-50 dark:bg-white/[0.04] border border-stone-200/60 dark:border-white/5 space-y-1 text-xs sm:text-sm">
              <p className="font-bold text-stone-900 dark:text-white">MBSA Digital</p>
              <p className="text-stone-600 dark:text-stone-400">Email: <a href="mailto:contact@mbsadigital.com" className="text-[#2563EB] dark:text-[#60A5FA] underline">contact@mbsadigital.com</a></p>
              <p className="text-stone-600 dark:text-stone-400">Website: <Link href="/" className="text-[#2563EB] dark:text-[#60A5FA] underline">mbsadigital.com</Link></p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
