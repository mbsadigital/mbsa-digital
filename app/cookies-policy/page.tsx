import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { constructMetadata, getCookiesPolicyGraphJsonLd } from "@/lib/seo";
import { Cookie, ArrowLeft, Sliders } from "lucide-react";
import ManageCookiesButton from "./ManageCookiesButton";

export const metadata: Metadata = constructMetadata({
  title: "Cookies Policy | MBSA Digital",
  description:
    "Our cookies policy explains which cookies MBSA Digital uses, what they do, how long they last and how to accept, refuse or change your choices.",
  path: "/cookies-policy",
  keywords: [
    "cookies policy",
    "MBSA Digital cookies",
    "cookie settings",
    "Google Analytics cookies",
  ],
});

const COOKIE_INVENTORY = [
  {
    name: "mbsa_cookie_consent_v1",
    provider: "MBSA Digital",
    purpose: "Remembers your cookie choices",
    category: "Strictly necessary",
    duration: "Browser local storage, kept until cleared or updated",
  },
  {
    name: "portfolio-theme",
    provider: "MBSA Digital",
    purpose: "Remembers whether you chose the light or dark theme",
    category: "Functional",
    duration: "Browser local storage, until you clear it",
  },
  {
    name: "mbsa_contact_remember",
    provider: "MBSA Digital",
    purpose:
      "Remembers your contact details on this device if you tick the box on our contact form",
    category: "Functional",
    duration: "Browser local storage, until you clear it or untick the box",
  },
  {
    name: "_ga",
    provider: "Google (Google Analytics 4)",
    purpose: "Distinguishes one visitor from another so that we can count visits",
    category: "Analytics",
    duration: "2 years",
  },
  {
    name: "_ga_69X8H55WJ6",
    provider: "Google (Google Analytics 4)",
    purpose: "Keeps track of the current visit (session)",
    category: "Analytics",
    duration: "2 years",
  },
  {
    name: "_GRECAPTCHA",
    provider: "Google (reCAPTCHA)",
    purpose:
      "Helps tell people and automated programs apart to prevent spam on our contact form",
    category: "Strictly necessary",
    duration: "6 months",
  },
];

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
              Last updated: 16 December 2026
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
              This policy explains how MBSA Digital uses cookies and similar technologies on{" "}
              <strong>mbsadigital.com</strong>, and how you can control them. It should be read
              alongside our{" "}
              <Link href="/privacy-policy" className="text-[#2563EB] dark:text-[#60A5FA] font-semibold hover:underline">
                Privacy Policy
              </Link>
              , which explains how we handle personal data more generally.
            </p>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                1. What cookies are
              </h2>
              <p>
                Cookies are small text files that a website saves on your computer, phone or tablet
                when you visit. They let the site recognise your device and remember information
                about your visit.
              </p>
              <p>
                Websites can also use similar technologies, such as your browser&apos;s &ldquo;local
                storage&rdquo;, to save small pieces of information on your device. In this policy, we
                use &ldquo;cookies&rdquo; to mean both cookies and these similar technologies.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                2. Why websites use cookies
              </h2>
              <p>
                Cookies can make a website work properly, remember your settings, keep it secure and
                show the owner how people use it. Some are set by the website you are visiting
                (&ldquo;first-party cookies&rdquo;). Others are set by another company whose service
                the website uses (&ldquo;third-party cookies&rdquo;).
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                3. How we ask for your consent
              </h2>
              <p>
                When you first visit our website, a cookie banner asks for your choice. We only use
                cookies that are not strictly necessary after you have agreed to them. In
                particular:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>analytics cookies stay switched off until you choose to accept them;</li>
                <li>
                  you can accept all cookies, reject optional cookies or choose by category, and
                  rejecting is as easy as accepting;
                </li>
                <li>we do not treat simply continuing to browse the site as agreement; and</li>
                <li>
                  you can change your mind at any time using the cookie settings link in our website
                  footer.
                </li>
              </ul>
              <p>
                We use Google Consent Mode to pass your choices to Google&apos;s tags. Until you
                agree, Google Analytics is told not to store analytics cookies on your device.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                4. The types of cookies we use
              </h2>

              <div className="space-y-2">
                <h3 className="text-base sm:text-lg font-bold text-stone-900 dark:text-white">
                  4.1 Strictly necessary
                </h3>
                <p>
                  These are needed for the website to work and to keep it secure. Examples include
                  remembering your cookie choices and protecting our contact form from spam. They
                  cannot be switched off in our cookie settings, but you can block them in your
                  browser. If you do, some parts of the site may not work as expected.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-base sm:text-lg font-bold text-stone-900 dark:text-white">
                  4.2 Functional
                </h3>
                <p>
                  These remember choices you make so that the site works better for you. For example,
                  they remember whether you prefer the light or dark theme and, if you tick the box
                  on our contact form, your contact details for next time. They are not used to
                  track you on other websites.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-base sm:text-lg font-bold text-stone-900 dark:text-white">
                  4.3 Analytics and performance
                </h3>
                <p>
                  These help us understand how visitors use our website, such as which pages are
                  visited most and how people find us. We use Google Analytics 4 for this. Analytics
                  cookies are only set if you accept them.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-base sm:text-lg font-bold text-stone-900 dark:text-white">
                  4.4 Advertising and marketing
                </h3>
                <p>
                  We do not currently use advertising or marketing cookies on our website. Our
                  cookie settings include a marketing category so that we can ask for your permission
                  first if this changes. If we do add such cookies, we will update this policy before
                  using them.
                </p>
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                5. Third-party cookies
              </h2>
              <p>
                Some cookies on our website are set by Google, which provides our analytics (Google
                Analytics 4 and Google Tag Manager) and spam protection (Google reCAPTCHA).
                Google&apos;s own privacy policy explains how it uses this information.
              </p>
              <p>
                Our website also links to other services, such as LinkedIn, Instagram and WhatsApp.
                These services may set their own cookies once you visit them, but not on our site.
                Their cookie policies apply.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                6. The cookies we use
              </h2>
              <p>
                The table below lists the cookies and similar technologies used on our website. We
                review it regularly, and it may change as our website changes.
              </p>

              <div className="not-prose overflow-x-auto rounded-2xl border border-stone-200 dark:border-white/10">
                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="bg-stone-100 dark:bg-white/[0.06] text-stone-900 dark:text-white font-bold">
                      <th className="p-3 sm:p-3.5 border-b border-stone-200 dark:border-white/10">Name</th>
                      <th className="p-3 sm:p-3.5 border-b border-stone-200 dark:border-white/10">Provider</th>
                      <th className="p-3 sm:p-3.5 border-b border-stone-200 dark:border-white/10">Purpose</th>
                      <th className="p-3 sm:p-3.5 border-b border-stone-200 dark:border-white/10">Category</th>
                      <th className="p-3 sm:p-3.5 border-b border-stone-200 dark:border-white/10">Duration</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200/80 dark:divide-white/10">
                    {COOKIE_INVENTORY.map((row) => (
                      <tr key={row.name} className="hover:bg-stone-50/70 dark:hover:bg-white/[0.02]">
                        <td className="p-3 sm:p-3.5 font-mono text-xs text-stone-900 dark:text-white whitespace-nowrap">
                          {row.name}
                        </td>
                        <td className="p-3 sm:p-3.5 text-stone-700 dark:text-stone-300">{row.provider}</td>
                        <td className="p-3 sm:p-3.5 text-stone-600 dark:text-stone-300">{row.purpose}</td>
                        <td className="p-3 sm:p-3.5 text-stone-700 dark:text-stone-300 whitespace-nowrap">
                          {row.category}
                        </td>
                        <td className="p-3 sm:p-3.5 text-stone-600 dark:text-stone-300">{row.duration}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p>
                Google Tag Manager, which we use to load Google Analytics, does not set cookies of
                its own.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                7. How long cookies last
              </h2>
              <p>
                &ldquo;Session&rdquo; cookies are deleted when you close your browser.
                &ldquo;Persistent&rdquo; cookies stay on your device until they expire or you delete
                them. Items stored in your browser&apos;s local storage do not expire on their own.
                They remain until you clear your browser data or the website removes them.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                8. Managing your cookie preferences
              </h2>
              <p>
                You can change your choices at any time by clicking the cookie settings link in the
                footer of any page on our website (or the &ldquo;Manage Cookie Settings&rdquo;
                button above). From there you can switch each optional category on or off.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                9. Withdrawing your consent
              </h2>
              <p>
                If you previously accepted analytics cookies and want to withdraw your consent, open
                the cookie settings and switch analytics off. We will stop collecting analytics data
                from that point. To remove analytics cookies that are already on your device, delete
                them in your browser settings as described below.
              </p>
              <p>
                You can also install the Google Analytics Opt-out Browser Add-on from{" "}
                <a
                  href="https://tools.google.com/dlpage/gaoptout"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#2563EB] dark:text-[#60A5FA] font-semibold hover:underline"
                >
                  tools.google.com/dlpage/gaoptout
                </a>
                . It stops Google Analytics from collecting data on any website you visit.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                10. Managing cookies in your browser
              </h2>
              <p>
                Most browsers let you view, delete and block cookies. Clearing &ldquo;site
                data&rdquo; for mbsadigital.com also removes the information our site keeps in local
                storage. You can find instructions here:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  Google Chrome:{" "}
                  <a
                    href="https://support.google.com/chrome/answer/95647"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#2563EB] dark:text-[#60A5FA] hover:underline"
                  >
                    support.google.com/chrome/answer/95647
                  </a>
                </li>
                <li>
                  Safari:{" "}
                  <a
                    href="https://support.apple.com/guide/safari/manage-cookies-sfri11471"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#2563EB] dark:text-[#60A5FA] hover:underline"
                  >
                    support.apple.com/guide/safari/manage-cookies-sfri11471
                  </a>
                </li>
                <li>
                  Mozilla Firefox:{" "}
                  <a
                    href="https://support.mozilla.org/kb/clear-cookies-and-site-data-firefox"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#2563EB] dark:text-[#60A5FA] hover:underline"
                  >
                    support.mozilla.org/kb/clear-cookies-and-site-data-firefox
                  </a>
                </li>
                <li>
                  Microsoft Edge:{" "}
                  <a
                    href="https://support.microsoft.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#2563EB] dark:text-[#60A5FA] hover:underline"
                  >
                    support.microsoft.com
                  </a>{" "}
                  (search for &ldquo;delete cookies in Microsoft Edge&rdquo;)
                </li>
              </ul>
              <p>
                If you block all cookies, some parts of our website may not work properly, and we
                will not be able to remember your cookie choices.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                11. Changes to this policy
              </h2>
              <p>
                We will update this policy if we add, remove or change the cookies we use, or if the
                law changes. The date at the top of the page shows when it was last revised.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                12. Contact us
              </h2>
              <p>
                If you have any questions about our use of cookies, please email{" "}
                <a
                  href="mailto:mbsadigitalsolutions@gmail.com"
                  className="text-[#2563EB] dark:text-[#60A5FA] font-semibold hover:underline"
                >
                  mbsadigitalsolutions@gmail.com
                </a>{" "}
                or get in touch via our{" "}
                <Link href="/contact" className="text-[#2563EB] dark:text-[#60A5FA] font-semibold hover:underline">
                  contact page
                </Link>
                . You can find more about how we handle personal data in our{" "}
                <Link href="/privacy-policy" className="text-[#2563EB] dark:text-[#60A5FA] font-semibold hover:underline">
                  Privacy Policy
                </Link>{" "}
                and review our{" "}
                <Link href="/terms-and-conditions" className="text-[#2563EB] dark:text-[#60A5FA] font-semibold hover:underline">
                  Terms and Conditions
                </Link>
                .
              </p>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
