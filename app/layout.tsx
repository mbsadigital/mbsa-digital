import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CookieConsent from "@/components/CookieConsent";
import { SITE_CONFIG, SITE_URL } from "@/lib/seo";

const plusJakartaSans = localFont({
  src: "./fonts/plus-jakarta-sans-latin.woff2",
  variable: "--font-plus-jakarta-sans",
  weight: "200 800",
  display: "swap",
  preload: true,
  fallback: ["system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
});

const caveat = localFont({
  src: "./fonts/caveat-latin.woff2",
  variable: "--font-caveat",
  weight: "400 700",
  display: "swap",
  preload: false,
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#F8FAFC",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "SEO & AI Search Agency in UK & India | MBSA Digital",
    template: "%s | MBSA Digital",
  },
  description: "MBSA Digital is a search-led digital marketing agency for the UK and India. SEO, AI search visibility, ads and websites that turn visits into leads.",
  keywords: [
    "digital marketing agency",
    "SEO agency",
    "AI SEO agency",
    "SEO and digital marketing agency",
    "digital marketing agency India",
    "UK digital marketing agency",
    "Technical SEO",
    "Google Ads",
    "Meta Ads",
    "GA4 Analytics",
  ],
  authors: [{ name: SITE_CONFIG.name }],
  creator: SITE_CONFIG.name,
  publisher: SITE_CONFIG.name,
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  icons: {
    icon: [
      { url: "/favicon.ico?v=2", sizes: "any" },
      { url: "/icon.png?v=2", type: "image/png", sizes: "256x256" },
    ],
    shortcut: ["/favicon.ico?v=2"],
    apple: [{ url: "/apple-touch-icon.png?v=2", type: "image/png", sizes: "256x256" }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "SEO & AI Search Agency in UK & India | MBSA Digital",
    description: "MBSA Digital is a search-led digital marketing agency for the UK and India. SEO, AI search visibility, ads and websites that turn visits into leads. Free audit.",
    url: `${SITE_URL}/`,
    siteName: SITE_CONFIG.siteName,
    images: [
      {
        url: `${SITE_URL}${SITE_CONFIG.defaultOgImage}`,
        width: 1200,
        height: 630,
        alt: "SEO & AI Search Agency in UK & India | MBSA Digital",
      },
    ],
    locale: "en_GB",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${plusJakartaSans.variable} ${caveat.variable} light scroll-smooth overflow-x-hidden max-w-full`}
      suppressHydrationWarning
    >
      <head>
        {/* Anti-FOUC Theme Initializer - strictly defaults to light mode unless explicitly set to dark */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('portfolio-theme');
                  if (saved === 'dark') {
                    document.documentElement.classList.add('dark');
                    document.documentElement.classList.remove('light');
                    document.documentElement.setAttribute('data-theme', 'dark');
                    document.documentElement.style.colorScheme = 'dark';
                  } else {
                    document.documentElement.classList.add('light');
                    document.documentElement.classList.remove('dark');
                    document.documentElement.setAttribute('data-theme', 'light');
                    document.documentElement.style.colorScheme = 'light';
                  }
                } catch (e) {
                  document.documentElement.classList.add('light');
                  document.documentElement.setAttribute('data-theme', 'light');
                }
              })();
            `,
          }}
        />

        {/* Google Consent Mode v2 Default Setup */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              (function() {
                try {
                  var consent = localStorage.getItem('mbsa_cookie_consent_v1');
                  if (consent) {
                    var parsed = JSON.parse(consent);
                    gtag('consent', 'default', {
                      'analytics_storage': parsed.analytics ? 'granted' : 'denied',
                      'ad_storage': parsed.marketing ? 'granted' : 'denied',
                      'ad_user_data': parsed.marketing ? 'granted' : 'denied',
                      'ad_personalization': parsed.marketing ? 'granted' : 'denied',
                      'wait_for_update': 500
                    });
                    return;
                  }
                } catch(e) {}
                gtag('consent', 'default', {
                  'analytics_storage': 'denied',
                  'ad_storage': 'denied',
                  'ad_user_data': 'denied',
                  'ad_personalization': 'denied',
                  'wait_for_update': 500
                });
              })();
            `,
          }}
        />

        {/* Google Tag Manager (GTM-KH967JPZ) - Defer to idle time so initial FCP/LCP renders instantly */}
        <Script
          id="google-tag-manager"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-KH967JPZ');
            `,
          }}
        />

        {/* Google Analytics 4 (gtag.js) - G-69X8H55WJ6 */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-69X8H55WJ6"
          strategy="lazyOnload"
        />
        <Script
          id="google-analytics-init"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-69X8H55WJ6');
            `,
          }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[var(--background)] text-[var(--foreground)] antialiased font-sans flex flex-col w-full overflow-x-clip max-w-full"
      >
        {/* Google Tag Manager (noscript fallback) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-KH967JPZ"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <ThemeProvider>
          <Navbar />
          <div className="flex-1 flex flex-col min-w-0 w-full overflow-x-clip">
            {children}
          </div>
          <Footer />
          <CookieConsent />
        </ThemeProvider>
      </body>
    </html>
  );
}
