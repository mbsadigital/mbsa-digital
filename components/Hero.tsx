"use client";

import React, { useState, useCallback, useTransition } from "react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import { ArrowRight, Search } from "lucide-react";

// Fast dynamic import of Three.js canvas to eliminate 1.1MB blocking JS on initial LCP
const HeroEarthCanvas = dynamic(() => import("./HeroEarthCanvas"), {
  ssr: false,
  loading: () => <HeroEarthStaticGlobe />,
});


/* =========================================================
   TYPES & MARKETING NODES DATA
========================================================= */

interface MarketingNodeData {
  id: string;
  name: string;
  subtitle: string;
  metric: string;
  badge: string;
  description: string;
  bullets: string[];
  techStack: string[];
  overlayPos: string;
  image: string;
}

const MARKETING_NODES: MarketingNodeData[] = [
  // ===================== LEFT SIDE (5 NODES) =====================
  {
    id: "gsc",
    name: "Google Search Console",
    subtitle: "Performance",
    metric: "185K Clicks",
    badge: "Organic SEO",
    description: "Dominate search engine results pages with organic indexing, keyword positioning, and crawl performance.",
    bullets: ["Technical SEO", "Keyword Research", "SERP Analysis"],
    techStack: ["Search Console", "Core Web Vitals", "XML Sitemaps"],
    overlayPos: "top-[2%] left-0 sm:left-[-3%] lg:left-[-2%] xl:left-[-4%] 2xl:left-[-6%]",
    image: "/banner/googlesearchconsole.png",
  },
  {
    id: "ahrefs",
    name: "Ahrefs",
    subtitle: "Backlinks & Keywords",
    metric: "10M+ Links",
    badge: "Backlink DR",
    description: "Industry-leading backlink analysis, domain rating intelligence, and comprehensive content gap exploration.",
    bullets: ["Backlink Profiles", "Keyword Explorer", "Domain Rating DR"],
    techStack: ["Ahrefs", "Site Explorer", "Content Explorer"],
    overlayPos: "top-[24%] left-0 sm:left-[-4%] lg:left-[-6%] xl:left-[-10%] 2xl:left-[-12%]",
    image: "/banner/ahref.jpeg",
  },
  {
    id: "screaming-frog",
    name: "Screaming Frog",
    subtitle: "Technical SEO",
    metric: "SEO Spider",
    badge: "Deep Crawler",
    description: "Technical SEO site audits, large-scale broken link identification, redirect chains, and structured data validation.",
    bullets: ["Site Crawls", "Redirect Audits", "Data Extraction"],
    techStack: ["Screaming Frog", "Log File Analyser", "SEO Spider"],
    overlayPos: "top-[47%] left-0 sm:left-[-5%] lg:left-[-8%] xl:left-[-12%] 2xl:left-[-15%]",
    image: "/banner/scramingfrog.png",
  },
  {
    id: "analytics",
    name: "Google Analytics",
    subtitle: "Track & Optimize",
    metric: "GA4 Pro",
    badge: "Intelligence",
    description: "Track user journeys, conversion events, and attribution modeling with enterprise real-time GA4 tracking.",
    bullets: ["Real-Time Tracking", "Conversion Funnels", "Custom Dashboards"],
    techStack: ["Google Analytics 4", "Google Tag Manager", "Looker Studio"],
    overlayPos: "top-[70%] left-0 sm:left-[-4%] lg:left-[-6%] xl:left-[-10%] 2xl:left-[-12%]",
    image: "/banner/googleanalytics.png",
  },
  {
    id: "gmb",
    name: "Google My Business",
    subtitle: "Local Visibility",
    metric: "Local 3-Pack",
    badge: "Local SEO",
    description: "Dominate local map pack rankings, Google Business profile optimization, review management, and local search presence.",
    bullets: ["Local Maps 3-Pack", "GMB Profile Audit", "Local Intent Leads"],
    techStack: ["Google Business Profile", "Google Maps", "Local Citations"],
    overlayPos: "top-[92%] left-0 sm:left-[-3%] lg:left-[-2%] xl:left-[-4%] 2xl:left-[-6%]",
    image: "/banner/googlebussiness.png",
  },

  // ===================== RIGHT SIDE (5 NODES) =====================
  {
    id: "semrush",
    name: "SEMrush",
    subtitle: "Competitor Analysis",
    metric: "+350% Rank",
    badge: "Keyword Pro",
    description: "All-in-one competitor intelligence, keyword magic indexing, search volume analytics, and domain position tracking.",
    bullets: ["Keyword Magic Tool", "Domain Overview", "Position Tracking"],
    techStack: ["SEMrush", "Organic Research", "Keyword Gap"],
    overlayPos: "top-[2%] right-0 sm:right-[-3%] lg:right-[-2%] xl:right-[-4%] 2xl:right-[-6%]",
    image: "/banner/semrush.png",
  },
  {
    id: "web",
    name: "Web Development",
    subtitle: "Brand Growth",
    metric: "99 Vitals",
    badge: "Brand Growth",
    description: "Social media reach, omnichannel audience acquisition, high-converting digital presence and web architecture.",
    bullets: ["Social Strategy", "Brand Reach", "Conversion Funnels"],
    techStack: ["Meta Business", "LinkedIn", "Next.js", "Analytics"],
    overlayPos: "top-[24%] right-0 sm:right-[-4%] lg:right-[-6%] xl:right-[-10%] 2xl:right-[-12%]",
    image: "/banner/webdevelopement.png",
  },
  {
    id: "ads",
    name: "Google Ads",
    subtitle: "Paid Campaigns",
    metric: "5.4x ROAS",
    badge: "PPC Scaling",
    description: "Drive high-intent traffic and maximum ROI conversions with tailored Google Ads & PPC advertising campaigns.",
    bullets: ["Search & Display", "Performance Max", "Targeted Retargeting"],
    techStack: ["Google Ads", "Meta Ads Manager", "Microsoft Ads"],
    overlayPos: "top-[47%] right-0 sm:right-[-5%] lg:right-[-8%] xl:right-[-12%] 2xl:right-[-15%]",
    image: "/banner/googleads.png",
  },
  {
    id: "ecom",
    name: "E-commerce",
    subtitle: "Sales Scaling",
    metric: "+240% Sales",
    badge: "E-Commerce",
    description: "Scale high-converting Shopify & WooCommerce storefronts with optimized checkout funnels and retention marketing.",
    bullets: ["Store Audits", "Checkout Optimization", "Conversion Rate CRO"],
    techStack: ["Shopify Plus", "WooCommerce", "Klaviyo", "Stripe"],
    overlayPos: "top-[70%] right-0 sm:right-[-4%] lg:right-[-6%] xl:right-[-10%] 2xl:right-[-12%]",
    image: "/banner/woocommerce.png",
  },
  {
    id: "ai",
    name: "AI & Content",
    subtitle: "Engage Audience",
    metric: "10x Speed",
    badge: "Workflow Auto",
    description: "Engaging editorial content, AI-accelerated copy, audience retention, and organic conversion pipelines.",
    bullets: ["Audience Engagement", "Content Pipelines", "Predictive Analytics"],
    techStack: ["Content Strategy", "ChatGPT", "Claude", "Zapier"],
    overlayPos: "top-[92%] right-0 sm:right-[-3%] lg:right-[-2%] xl:right-[-4%] 2xl:right-[-6%]",
    image: "/banner/aitools.png",
  },
];

/* =========================================================
   INSTANT STATIC GLOBE FALLBACK (Zero Buffering & Instant LCP)
========================================================= */

export function HeroEarthStaticGlobe() {
  return (
    <div className="relative w-full h-full flex items-center justify-center select-none pointer-events-none">
      <div className="relative w-[75%] h-[75%] rounded-full overflow-hidden flex items-center justify-center shadow-[0_0_60px_rgba(37,99,235,0.45)] border-2 border-cyan-400/40">
        {/* Photorealistic NASA Earth Map - High-Priority WebP Image for Instant LCP < 0.6s */}
        <Image
          src="/earth/earth_globe_static.webp"
          alt="Photorealistic Earth Map"
          fill
          preload
          loading="eager"
          fetchPriority="high"
          unoptimized
          sizes="(max-width: 640px) 240px, (max-width: 1024px) 360px, 420px"
          className="object-cover rounded-full"
        />

        {/* 3D Sphere volumetric lighting & shading */}
        <div
          className="absolute inset-0 rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 35% 32%, rgba(255,255,255,0.35) 0%, rgba(37,99,235,0.12) 35%, rgba(0,0,0,0.85) 85%, #000000 100%)",
            boxShadow:
              "inset -25px -25px 50px rgba(0, 0, 0, 0.95), inset 12px 12px 30px rgba(255, 255, 255, 0.35)",
          }}
        />

        {/* Cyan Atmospheric Rim Fresnel */}
        <div className="absolute inset-0 rounded-full shadow-[inset_0_0_30px_rgba(34,211,238,0.6)]" />
      </div>
    </div>
  );
}

/* =========================================================
   HERO 3D EARTH DASHBOARD CONTAINER (RIGHT SIDE)
========================================================= */

function Hero3DEarthDashboard() {
  const [activeNode, setActiveNode] = useState<MarketingNodeData | null>(null);
  const [load3D, setLoad3D] = useState(false);
  const [, startTransition] = useTransition();

  // Lazy activate 3D only when the user explicitly interacts (hover, touch, or click) with the globe
  // Wrapping in startTransition ensures it never interrupts typing, scrolling, or user clicks
  const activate3D = useCallback(() => {
    if (!load3D) {
      startTransition(() => {
        setLoad3D(true);
      });
    }
  }, [load3D]);

  return (
    <div className="w-full flex flex-col items-center">
      {/* 3D Earth Globe container */}
      <div
        onClick={activate3D}
        onMouseEnter={activate3D}
        onTouchStart={activate3D}
        className="
          relative
          w-full
          aspect-square
          max-w-[280px]
          min-[360px]:max-w-[320px]
          min-[400px]:max-w-[360px]
          min-[480px]:max-w-[400px]
          sm:max-w-[520px]
          md:max-w-[520px]
          lg:max-w-[390px]
          xl:max-w-[480px]
          2xl:max-w-[520px]
          mx-auto
          flex
          items-center
          justify-center
          select-none
        "
      >
        {/* Spherical Rounded Ambient Glow & Orbit Ring */}
        <div className="absolute inset-4 sm:inset-8 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.18)_0%,rgba(20,184,166,0.08)_45%,transparent_72%)] pointer-events-none" />
        <div className="absolute inset-4 sm:inset-6 rounded-full border border-[#2563EB]/20 dark:border-cyan-500/20 pointer-events-none" />

        {/* Dynamic Three.js 3D WebGL Canvas with instant static globe fallback */}
        <div className="absolute inset-0 flex items-center justify-center">
          {load3D ? <HeroEarthCanvas /> : <HeroEarthStaticGlobe />}
        </div>


        {/* Interactive Marketing Node Badges Overlay around Earth */}
        <div className="absolute inset-0 pointer-events-none z-20">
          {MARKETING_NODES.map((node) => {
            const isActive = activeNode?.id === node.id;

            return (
              <div
                key={node.id}
                tabIndex={0}
                role="button"
                aria-label={`View ${node.name} metrics`}
                aria-pressed={isActive}
                className={`absolute pointer-events-auto cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 rounded-xl sm:rounded-2xl transition-transform duration-200 hover:scale-105 hover:-translate-y-0.5 active:scale-95 ${node.overlayPos}`}
                onMouseEnter={() => {
                  if (typeof window !== "undefined" && window.matchMedia("(hover: hover)").matches) {
                    setActiveNode(node);
                  }
                }}
                onMouseLeave={() => {
                  if (typeof window !== "undefined" && window.matchMedia("(hover: hover)").matches) {
                    setActiveNode(null);
                  }
                }}
                onClick={() => setActiveNode((prev) => (prev?.id === node.id ? null : node))}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveNode((prev) => (prev?.id === node.id ? null : node));
                  }
                }}
              >
                <div
                  className={`
                    flex items-center gap-2 sm:gap-3 lg:gap-2.5 xl:gap-3.5 px-2 sm:px-3 lg:px-2.5 xl:px-3 py-1 sm:py-1.5 rounded-xl sm:rounded-2xl border transition-all duration-300 shadow-md sm:shadow-lg
                    ${isActive
                      ? "bg-white dark:bg-[#111B2E] border-[#2563EB] shadow-[0_10px_30px_rgba(37,99,235,0.40)] ring-2 ring-[#2563EB]/30 scale-105"
                      : "bg-white/95 dark:bg-[#121110]/95 text-stone-900 dark:text-white border-stone-200/90 dark:border-white/10 hover:border-[#2563EB]/70 hover:shadow-[0_10px_28px_rgba(37,99,235,0.22)]"
                    }
                  `}
                >
                  {/* Tool Icon */}
                  <div className="w-8 h-8 min-[380px]:w-6.5 min-[380px]:h-6.5 sm:w-7 sm:h-7 lg:w-6.5 lg:h-6.5 xl:w-7 xl:h-7 rounded-md sm:rounded-lg bg-stone-50 dark:bg-white/[0.06] border border-stone-200/80 dark:border-white/10 flex items-center justify-center shrink-0 overflow-hidden p-0.5 sm:p-1 shadow-xs">
                    <Image
                      src={node.image}
                      alt={node.name}
                      width={32}
                      height={32}
                      loading="eager"
                      className="w-full h-full object-contain"
                    />
                  </div>

                  {/* Title & Subtitle + 3-Bar Signal Chart Indicator */}
                  <div className="flex flex-col text-left pr-0.5 max-w-[85px] min-[380px]:max-w-[110px] sm:max-w-none">
                    <span className="text-[9.5px] min-[380px]:text-[11px] sm:text-[12px] lg:text-[11px] xl:text-[12px] 2xl:text-[12.5px] font-bold text-stone-900 dark:text-white leading-tight tracking-tight truncate sm:whitespace-nowrap">
                      {node.name}
                    </span>
                    <div className="hidden sm:flex items-center gap-1 sm:gap-1.5 mt-0.5">
                      <span className="text-[8px] min-[380px]:text-[9px] sm:text-[10px] lg:text-[9px] xl:text-[9.5px] 2xl:text-[10px] text-stone-500 dark:text-stone-400 font-medium whitespace-nowrap">
                        {node.subtitle}
                      </span>
                      {/* 3-Bar Signal / Growth Indicator */}
                      <span className="inline-flex items-end gap-[1.5px] h-2.5 sm:h-3 pb-0.5 shrink-0" aria-hidden="true">
                        <span className="w-[2px] h-1 sm:h-1.5 rounded-full bg-[#38BDF8]" />
                        <span className="w-[2px] h-1.5 sm:h-2.5 rounded-full bg-[#14B8A6]" />
                        <span className="w-[2px] h-2 sm:h-3 rounded-full bg-[#2563EB]" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>


      </div>



    </div>
  );
}

/* =========================================================
   HERO MAIN EXPORT
========================================================= */

export default function Hero() {
  return (
    <section
      id="hero"
      className="
        relative
        min-h-[85vh]
        lg:min-h-[calc(100dvh-68px)]
        overflow-hidden
        text-stone-900
        dark:text-white
        transition-colors
        duration-500
        pt-20
        sm:pt-24
        lg:pt-24
        xl:pt-28
        pb-10
        sm:pb-14
        lg:pb-10
        xl:pb-14
        flex
        items-center
      "
    >
      {/* Background Ambience & Lighting */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Deep Brand Blue Flare */}
        <div className="absolute left-[4%] top-[6%] h-[580px] w-[580px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.09)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(37,99,235,0.14)_0%,transparent_70%)]" />
        {/* Electric Cyan Flare */}
        <div className="absolute right-[2%] top-[14%] h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(6,182,212,0.09)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(6,182,212,0.14)_0%,transparent_70%)]" />
        {/* Subtle Grid */}
        <div className="absolute inset-0 opacity-[0.025] dark:opacity-[0.04] bg-[linear-gradient(rgba(37,99,235,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(37,99,235,0.5)_1px,transparent_1px)] bg-[size:60px_60px]" />
        {/* Top Gradient Divider */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#2563EB]/40 to-transparent" />
      </div>

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-6 xl:gap-10 items-center">

          {/* =================================================
              LEFT COLUMN: HERO COPY & PROPOSITION
          ================================================= */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            {/* Top Label Badge */}
            <div className="mb-2 sm:mb-2.5 flex flex-wrap items-center gap-3">
              <span
                className="
                  inline-flex
                  items-center
                  gap-1.5
                  px-3
                  py-1
                  bg-[#2563EB]
                  text-white
                  text-[9.5px]
                  sm:text-[11px]
                  font-black
                  uppercase
                  tracking-[0.16em]
                  -rotate-1
                  shadow-[3px_3px_0_rgba(194,65,12,0.30)]
                  rounded-sm
                "
              >
                <Search className="w-3 h-3" />
                SEO & DIGITAL MARKETING AGENCY
              </span>

            </div>

            {/* Main Headline - Semantic H1 for SEO and Instant LCP */}
            <div className="relative mb-2.5 sm:mb-3">
              <h1 className="relative select-none uppercase font-black leading-[0.92] tracking-[-0.035em]">
                {/* DIGITAL */}
                <span
                  className="
                    block
                    text-[2.5rem]
                    min-[360px]:text-[3.0rem]
                    min-[400px]:text-[3.5rem]
                    sm:text-[4.6rem]
                    md:text-[5.2rem]
                    lg:text-[3.6rem]
                    xl:text-[4.6rem]
                    2xl:text-[5.4rem]
                    text-[#1C1917]
                    dark:text-[#FFF7ED]
                    break-words
                  "
                >
                  DIGITAL
                </span>

                {/* MARKETING */}
                <span
                  className="
                    block
                    text-[2.0rem]
                    min-[360px]:text-[2.4rem]
                    min-[400px]:text-[2.9rem]
                    sm:text-[4.0rem]
                    md:text-[4.6rem]
                    lg:text-[3.1rem]
                    xl:text-[4.0rem]
                    2xl:text-[4.7rem]
                    text-transparent
                    [-webkit-text-stroke:1.5px_#2563EB]
                    sm:[-webkit-text-stroke:2.5px_#2563EB]
                    dark:[-webkit-text-stroke:1.5px_#14B8A6]
                    sm:dark:[-webkit-text-stroke:2.5px_#14B8A6]
                    break-words
                  "
                >
                  MARKETING
                </span>

                {/* GROWTH */}
                <span
                  className="
                    block
                    text-[2.5rem]
                    min-[360px]:text-[3.0rem]
                    min-[400px]:text-[3.5rem]
                    sm:text-[4.6rem]
                    md:text-[5.2rem]
                    lg:text-[3.6rem]
                    xl:text-[4.6rem]
                    2xl:text-[5.4rem]
                    text-[#1C1917]
                    dark:text-[#FFF7ED]
                    break-words
                  "
                >
                  GROWTH
                </span>
              </h1>

              {/* Bottom Tagline */}
              <div className="mt-2 sm:mt-2.5 flex items-center gap-3">
                <span
                  className="
                    inline-flex
                    px-2.5
                    py-1
                    bg-[#2563EB]
                    text-white
                    text-[9px]
                    sm:text-[10.5px]
                    font-black
                    uppercase
                    tracking-[0.14em]
                    -rotate-1
                    shadow-[3px_3px_0_rgba(37,99,235,0.25)]
                  "
                >
                  Explore Our Business Solutions
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="text-base sm:text-lg text-stone-700 dark:text-stone-300 leading-relaxed mb-6 sm:mb-8 max-w-lg lg:max-w-none">
              MBSA Digital is a search-led digital marketing agency. We fix what is holding your website back, make your expertise easy for search engines and AI assistants to understand, and build the pages, campaigns and reporting that turn visits into customers.
            </p>

            {/* Stats Bar Under the Earth */}
            <div className="mt-3 sm:mt-3.5 lg:mt-3 w-full max-w-[420px] grid grid-cols-3 gap-1.5 sm:gap-2.5 p-2 sm:p-2.5 rounded-2xl border border-stone-200/90 dark:border-white/10 shadow-sm text-center">
              <div className="px-1 sm:px-1.5">
                <div className="text-base sm:text-xl font-black text-stone-900 dark:text-white">
                  5<span className="text-[#2563EB]">+</span>
                </div>
                <div className="text-[9.5px] sm:text-[11px] font-semibold text-stone-500 dark:text-stone-400 mt-0.5 leading-tight">
                  Years Experience
                </div>
              </div>
              <div className="px-1 sm:px-1.5 border-x border-stone-200 dark:border-white/10">
                <div className="text-base sm:text-xl font-black text-stone-900 dark:text-white">
                  15<span className="text-[#2563EB]">+</span>
                </div>
                <div className="text-[9.5px] sm:text-[11px] font-semibold text-stone-500 dark:text-stone-400 mt-0.5 leading-tight">
                  Client Partners
                </div>
              </div>
              <div className="px-1 sm:px-1.5">
                <div className="text-base sm:text-xl font-black text-stone-900 dark:text-white">
                  15<span className="text-[#2563EB]">+</span>
                </div>
                <div className="text-[9.5px] sm:text-[11px] font-semibold text-stone-500 dark:text-stone-400 mt-0.5 leading-tight">
                  Growth Projects
                </div>
              </div>
            </div>

            {/* Action Buttons with clear priority - Stacks vertically on mobile */}
            <div
              className="mt-3.5 sm:mt-4 lg:mt-3.5 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 w-full"
            >
              {/* Primary Action: Book a Consultation */}
              <Link
                href="/contact"
                className="
                  group
                  inline-flex
                  items-center
                  justify-center
                  gap-2
                  w-full
                  sm:w-auto
                  px-5
                  sm:px-6
                  py-2.5
                  sm:py-3
                  rounded-full
                  bg-[#2563EB]
                  text-white
                  text-xs
                  sm:text-[13.5px]
                  font-bold
                  border

                  hover:border-blue-800
                  shadow-md
                  shadow-[#2563EB]
                  hover:shadow-[#2563EB]
                  hover:-translate-y-0.5
                  transition-all
                  duration-300
                  min-h-[42px]
                  sm:min-h-[44px]
                  touch-manipulation
                "
              >
                <span>Request a Free Search Audit</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              {/* Secondary Action: View Case Studies */}
              <Link
                href="/services"
                className="
    relative
    group/link
    inline-flex
    items-center
    justify-center
    gap-2
    w-full
    sm:w-auto
    px-5
    sm:px-6
    py-2.5
    sm:py-3
    rounded-full
    bg-white/90
    dark:bg-[#0f0f11]
    backdrop-blur-xl
    text-stone-800
    dark:text-white
    text-xs
    sm:text-[13.5px]
    font-semibold
    shadow-sm
    hover:bg-blue-500/[0.08]
    transition-all
    duration-300
    min-h-[42px]
    sm:min-h-[44px]
    touch-manipulation

    before:content-['']
    before:absolute
    before:inset-0
    before:rounded-full
    before:p-[1px]
    before:bg-gradient-to-r
    before:from-[#2563EB]
    before:via-[#38BDF8]
    before:to-[#14B8A6]
    before:opacity-0
    before:transition-opacity
    before:duration-300
    before:pointer-events-none
    hover:before:opacity-100

    after:content-['']
    after:absolute
    after:inset-[1px]
    after:rounded-full
    after:bg-white/90
    dark:after:bg-[#0f0f11]
    after:opacity-0
    after:transition-opacity
    after:duration-300
    after:pointer-events-none
    hover:after:opacity-100
  "
              >
                <span className="relative z-10">Explore Our Services</span>

                <ArrowRight
                  className="
      relative
      z-10
      w-3.5
      h-3.5
      text-stone-400
      group-hover/link:text-[#2563EB]
      group-hover/link:translate-x-1
      transition-all
      duration-300
    "
                />
              </Link>
            </div>
          </div>

          {/* =================================================
              RIGHT COLUMN: REAL PHOTOREALISTIC 3D EARTH
          ================================================= */}
          <div
            className="lg:col-span-6 flex flex-col items-center justify-center w-full mt-4 sm:mt-6 lg:mt-0 lg:translate-x-0 xl:translate-x-2 2xl:translate-x-4"
          >
            <Hero3DEarthDashboard />
          </div>

        </div>
      </div>
    </section>
  );
}