"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ExternalLink,
  Calendar,
  Award,
  ZoomIn,
  X,
  Database,
  SearchCheck,
  Zap,
  TrendingUp,
  GraduationCap,
  Briefcase,
  ChevronDown,
  Search,
  Megaphone,
  MessageSquareText,
  Code2,
  BarChart3,
  Filter,
  Check,
  Mail,
  Phone,
} from "lucide-react";

/* =========================================================
   FLAG HELPERS
========================================================= */

function IndiaFlag({ className = "w-4 h-3" }: { className?: string }) {
  return (
    <span className={`inline-block rounded-xs overflow-hidden shadow-xs ring-1 ring-black/10 shrink-0 ${className}`}>
      <svg viewBox="0 0 640 480" className="w-full h-full block">
        <path fill="#FF9933" d="M0 0h640v160H0z" />
        <path fill="#FFFFFF" d="M0 160h640v160H0z" />
        <path fill="#128807" d="M0 320h640v160H0z" />
        <circle cx="320" cy="240" r="38" fill="#000080" />
        <circle cx="320" cy="240" r="30" fill="#FFFFFF" />
        <circle cx="320" cy="240" r="8" fill="#000080" />
      </svg>
    </span>
  );
}

function UKFlag({ className = "w-4 h-3" }: { className?: string }) {
  return (
    <span className={`inline-block rounded-xs overflow-hidden shadow-xs ring-1 ring-black/10 shrink-0 ${className}`}>
      <svg viewBox="0 0 60 30" className="w-full h-full block">
        <clipPath id="uk-flag-clip-about-mbsa">
          <path d="M0 0v30h60V0z" />
        </clipPath>
        <path d="M0 0v30h60V0z" fill="#012169" />
        <path d="M0 0l60 30m0-30L0 30" stroke="#FFFFFF" strokeWidth="6" />
        <path d="M0 0l60 30m0-30L0 30" clipPath="url(#uk-flag-clip-about-mbsa)" stroke="#C8102E" strokeWidth="4" />
        <path d="M30 0v30M0 15h60" stroke="#FFFFFF" strokeWidth="10" />
        <path d="M30 0v30M0 15h60" stroke="#C8102E" strokeWidth="6" />
      </svg>
    </span>
  );
}

/* =========================================================
   DATA DEFINITIONS
========================================================= */

const STORY_CHAPTERS = [
  {
    num: "01",
    title: "Engineering came first",
    body: "I didn’t arrive in marketing through advertising. I came through engineering. A diploma and then a degree in computer engineering taught me how websites, servers and code actually work. That grounding still shapes how I approach every search problem.",
  },
  {
    num: "02",
    title: "Finding my place in search",
    body: "When I moved into SEO and digital marketing, I found the place where technical detail meets human intent. A slow page, a broken redirect or a confusing site structure can quietly cost a business its customers, and fixing those things is deeply satisfying.",
  },
  {
    num: "03",
    title: "Learning from the UK market",
    body: "Studying for my MSc in Advanced Computer Science at the University of Essex and working with UK businesses showed me how differently people search across markets, and how much trust, clarity and local relevance matter in competitive sectors.",
  },
  {
    num: "04",
    title: "Keeping pace with AI search",
    body: "People now ask AI assistants as often as they type into Google. I’ve expanded my work into AI search optimisation, answer engine optimisation (AEO) and generative engine optimisation (GEO), backed by solid measurement in GA4 and Search Console.",
  },
];

const HANDS_ON_TOOLKIT = [
  "WordPress",
  "Shopify",
  "HTML",
  "CSS",
  "JavaScript",
  "Google Search Console",
  "Google Analytics 4",
  "Google Business Profile",
  "AI search platforms",
];

const EDUCATION_TRACK = [
  {
    level: "Diploma",
    title: "Diploma in Computer Engineering",
    institution: "Parul Polytechnic Institute, Gujarat, India",
    highlight: false,
  },
  {
    level: "Undergraduate",
    title: "Bachelor of Engineering (B.E.) in Computer Engineering",
    institution: "Neotech Institute of Technology, Gujarat, India",
    highlight: false,
  },
  {
    level: "Postgraduate",
    title: "MSc in Advanced Computer Science",
    institution: "University of Essex, United Kingdom",
    highlight: true,
  },
];

const CAREER_TRACK = [
  {
    num: "1",
    title: "Building a technical foundation",
    tag: "Computer engineering",
    isNow: false,
    body: "A diploma and a B.E. in computer engineering gave me a working understanding of programming, systems and how the web is built.",
  },
  {
    num: "2",
    title: "Starting out in SEO and digital marketing",
    tag: "First steps",
    isNow: false,
    body: "I began my professional journey in SEO and digital marketing, learning how search visibility turns into enquiries and sales.",
  },
  {
    num: "3",
    title: "Technical SEO, websites and digital strategy",
    tag: "Hands-on",
    isNow: false,
    body: "I developed practical experience in technical SEO, website optimisation and digital strategy, working directly with WordPress, Shopify, HTML, CSS and JavaScript.",
  },
  {
    num: "4",
    title: "Working with UK businesses",
    tag: "International search",
    isNow: false,
    body: "Working with UK businesses, including health and beauty brands, taught me how international search behaviour, local trust signals and competition differ between markets.",
  },
  {
    num: "5",
    title: "Expanding into AI search and analytics",
    tag: "AEO · GEO · GA4",
    isNow: false,
    body: "I expanded into AI search, answer engine optimisation (AEO), generative engine optimisation (GEO) and analytics, using Google Search Console, GA4 and Google Business Profile to measure real growth.",
  },
  {
    num: "6",
    title: "Building MBSA Digital",
    tag: "Now",
    isNow: true,
    body: "Today I combine my professional work at MaMo TechnoLabs with building MBSA Digital as an independent professional brand for the UK and India.",
    hasServicesLink: true,
  },
];

interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  issuedOn: string;
  badge: string;
  image: string;
  summary: string;
}

const CERTIFICATES: CertificateItem[] = [
  {
    id: "be10x-ai-tools",
    title: "AI Tools & Claude Workshop",
    issuer: "be10X",
    issuedOn: "September 27, 2026",
    badge: "Verified Credential",
    image: "/certificate1.png",
    summary:
      "Completed hands-on training in AI-assisted data analysis, rapid presentation creation, and AI-powered code debugging.",
  },
  {
    id: "be10x-unlocking-claude",
    title: "Unlocking Claude — Advanced AI Tools",
    issuer: "be10X",
    issuedOn: "September 29, 2026",
    badge: "Advanced Session",
    image: "/certificate2.png",
    summary:
      "Mastered advanced prompting techniques, custom AI workflows and assistants, research synthesis, and task automation with Claude.",
  },
];

const PHILOSOPHY_STAGES = [
  {
    num: "01",
    name: "Data",
    heading: "Data: understand the business first",
    desc: "We begin with meaningful information and performance signals, not assumptions: how people search for you, how your site performs, where enquiries come from and where they drop away.",
    signals: [
      "Google Search Console",
      "Google Analytics 4",
      "Ad account data",
      "Site speed and crawl data",
      "Competitor visibility",
    ],
    icon: Database,
  },
  {
    num: "02",
    name: "Insights",
    heading: "Insights: find what actually matters",
    desc: "We turn raw numbers into understanding: which pages, searches and channels bring real customers, which problems cost the most, and which opportunities are within reach.",
    signals: [
      "High-intent search gaps",
      "Conversion leaks",
      "Technical blockers",
      "Wasted ad spend",
      "AI search visibility",
    ],
    icon: SearchCheck,
  },
  {
    num: "03",
    name: "Action",
    heading: "Action: execute what moves the needle",
    desc: "We put practical strategies to work using technology, creativity and expertise, starting with the changes that carry the most value for the least effort.",
    signals: [
      "Technical fixes",
      "Content and pages",
      "Campaign restructuring",
      "Tracking setup",
      "Conversion improvements",
    ],
    icon: Zap,
  },
  {
    num: "04",
    name: "Growth",
    heading: "Growth: measure, improve, repeat",
    desc: "We measure outcomes in enquiries and sales, report in plain English and feed what we learn back into the next cycle, so progress compounds instead of stalling.",
    signals: [
      "Qualified enquiries",
      "Sales and revenue",
      "Search visibility",
      "Cost per lead",
      "Monthly next steps",
    ],
    icon: TrendingUp,
  },
];

const APPROACH_STEPS = [
  {
    num: "01",
    title: "Discover",
    desc: "We learn your business objectives, customers and challenges, and review your website, search visibility, analytics and ad accounts.",
    outcome: "a shared, clear picture of where you are today.",
  },
  {
    num: "02",
    title: "Analyse",
    desc: "We evaluate the data, the technology behind your site and your competitors to separate real opportunities from noise.",
    outcome: "prioritised findings, explained in plain English.",
  },
  {
    num: "03",
    title: "Strategise",
    desc: "We build a practical roadmap that ranks every recommendation by expected impact and effort.",
    outcome: "a written plan you can understand and challenge.",
  },
  {
    num: "04",
    title: "Execute",
    desc: "We implement the right solutions, fixing the highest-value issues first across search, website, content and campaigns.",
    outcome: "visible progress early, not months later.",
  },
  {
    num: "05",
    title: "Optimise",
    desc: "We measure changes in visibility, traffic, leads and sales, then improve and scale what works.",
    outcome: "a monthly report with clear next steps.",
  },
];

const DIFFERENCE_ROWS = [
  {
    principle: "Strategy before execution",
    common: "Starts with a fixed package of deliverables.",
    mbsa: "Starts with diagnosis, then fixes the highest-value problems first.",
  },
  {
    principle: "Data-led decisions",
    common: "Opinions and vanity metrics.",
    mbsa: "Evidence from your own search, analytics and ad data, judged by enquiries and sales.",
  },
  {
    principle: "Technology with a purpose",
    common: "New tools and builds for their own sake.",
    mbsa: "Every tool, build and integration tied to a clear business outcome.",
  },
  {
    principle: "Integrated digital thinking",
    common: "SEO, website and ads split across separate providers.",
    mbsa: "One joined-up approach connecting search, website and reporting.",
  },
  {
    principle: "Transparent communication",
    common: "Jargon-heavy reports and agency-owned accounts.",
    mbsa: "Plain English, and you own everything: accounts, data and content.",
  },
  {
    principle: "Continuous optimisation",
    common: "Guaranteed-ranking promises, then set and forget.",
    mbsa: "No guaranteed rankings, ethical methods only, and steady monthly improvement.",
  },
];

const SEO_AI_CHIPS = [
  "SEO Services",
  "SEO Audit",
  "Local SEO",
  "E-commerce SEO",
  "International SEO",
  "Link Building & Digital PR",
  "AEO & GEO",
];

const EXPERTISE_CARDS = [
  {
    href: "/services?cat=paid-media",
    count: "4 services",
    title: "Paid Media",
    desc: "Google, Meta, LinkedIn and YouTube advertising, managed against cost per lead, not clicks.",
    icon: Megaphone,
  },
  {
    href: "/services?cat=content-social",
    count: "6 services",
    title: "Content & Social",
    desc: "Keyword strategy, social, influencer, email and WhatsApp marketing, plus online reputation.",
    icon: MessageSquareText,
  },
  {
    href: "/services?cat=websites-creative",
    count: "4 services",
    title: "Websites & Creative",
    desc: "Fast, SEO-ready websites and online stores, branding and conversion-focused copy.",
    icon: Code2,
  },
  {
    href: "/services?cat=data-cro-automation",
    count: "3 services",
    title: "Data, CRO & Automation",
    desc: "GA4, Tag Manager and Looker Studio reporting, conversion optimisation and AI-assisted automation.",
    icon: BarChart3,
  },
];

const EVERYDAY_TOOLS = [
  "Google Search Console",
  "Google Analytics 4",
  "Google Tag Manager",
  "Looker Studio",
  "Google Ads",
  "Meta Ads",
  "Semrush",
  "Ahrefs",
  "Screaming Frog",
  "PageSpeed Insights",
  "WordPress",
  "Shopify",
  "Next.js",
];

const PRINCIPLES = [
  { num: "01", title: "Evidence before opinion" },
  { num: "02", title: "Impact before activity" },
  { num: "03", title: "Plain English" },
  { num: "04", title: "You own everything" },
  { num: "05", title: "No guaranteed rankings" },
  { num: "06", title: "Ethical methods only" },
];

const ABOUT_FAQS = [
  {
    q: "Who is MBSA Digital?",
    a: "MBSA Digital, registered as MBSA Digital Solutions, is a search-led digital marketing agency founded in 2021 by Muskan Shekh. It helps businesses grow through SEO, AI search visibility, paid media, websites and analytics.",
  },
  {
    q: "Who founded MBSA Digital?",
    a: "MBSA Digital was founded by Muskan Shekh, an SEO and digital marketing professional with a computer engineering background and an MSc in Advanced Computer Science from the University of Essex.",
    linkHref: "#founder",
    linkLabel: "Read her story.",
  },
  {
    q: "Where is MBSA Digital based?",
    a: "MBSA Digital works between London, UK and Vadodara, Gujarat, India, and serves clients in the UK, India and other English-speaking markets.",
  },
  {
    q: "What services does MBSA Digital offer?",
    a: "25 services across six disciplines: SEO & AI Search, Paid Media, Content & Social, Websites & Creative, Data, CRO & Automation, and Lead Generation.",
    linkHref: "/services",
    linkLabel: "See the full list on the services page.",
  },
  {
    q: "How does MBSA Digital work with clients?",
    a: "Every project moves through five stages: Discover, Analyse, Strategise, Execute and Optimise. Clients receive a written roadmap ranked by impact and effort, and a monthly report with clear next steps.",
  },
  {
    q: "Does MBSA Digital guarantee rankings?",
    a: "No. No honest agency can guarantee rankings. MBSA Digital uses ethical methods only and measures success by the enquiries and sales your digital channels produce.",
  },
];

const ECOSYSTEM_MODULES = [
  {
    id: "search-ai",
    label: "Search & AI",
    detail: "Technical SEO, AEO & GEO structured so Google and AI assistants cite your brand.",
  },
  {
    id: "measurement",
    label: "Measurement",
    detail: "GA4, Tag Manager & Looker Studio attribution tied to qualified enquiries.",
  },
  {
    id: "organic-growth",
    label: "Organic Growth",
    detail: "Compounding search impressions, rankings, and high-intent landing page traffic.",
  },
  {
    id: "automation",
    label: "Automation",
    detail: "AI-assisted content pipelines, CRM routing, and technical crawl monitoring.",
  },
  {
    id: "paid-media",
    label: "Paid Media",
    detail: "Google, Meta & LinkedIn campaigns optimised around cost per lead, not clicks.",
  },
  {
    id: "data-layer",
    label: "Data Layer",
    detail: "Clean event schemas and server-side tracking powering every growth decision.",
  },
];

/* =========================================================
   SECTION EYEBROW HELPER
========================================================= */

function SectionEyebrow({
  children,
  centered = false,
}: {
  children: React.ReactNode;
  centered?: boolean;
}) {
  return (
    <div className={`flex items-center gap-3 mb-3 ${centered ? "justify-center" : ""}`}>
      <span className="w-6 h-px bg-[#2563EB] dark:bg-[#14B8A6]" aria-hidden="true" />
      <span className="text-[11px] sm:text-xs font-black uppercase tracking-[0.22em] text-[#2563EB] dark:text-[#14B8A6]">
        {children}
      </span>
    </div>
  );
}

/* =========================================================
   REUSABLE SCROLL REVEAL WRAPPER (MATCHES HOME PAGE)
========================================================= */

function RevealBlock({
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
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* =========================================================
   MAIN ABOUT CLIENT COMPONENT
========================================================= */

export default function AboutClient() {
  const [selectedCertificate, setSelectedCertificate] = useState<CertificateItem | null>(null);
  const [activePhilosophyStep, setActivePhilosophyStep] = useState(0);
  const [philosophyPaused, setPhilosophyPaused] = useState(false);
  const [philosophyManual, setPhilosophyManual] = useState(false);
  const [openCareerIndex, setOpenCareerIndex] = useState<number>(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [activeApproachIdx, setActiveApproachIdx] = useState<number>(0);
  const [approachProgress, setApproachProgress] = useState<number>(0);
  const [activeEcoIdx, setActiveEcoIdx] = useState<number>(0);

  const philosophyRef = useRef<HTMLDivElement | null>(null);
  const approachTimelineRef = useRef<HTMLOListElement | null>(null);

  // Escape closes certificate lightbox
  useEffect(() => {
    if (!selectedCertificate) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedCertificate(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedCertificate]);

  // Gentle auto-cycle for Philosophy tabs when visible & not manually paused
  useEffect(() => {
    if (philosophyPaused || philosophyManual) return;
    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const el = philosophyRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    let timer: ReturnType<typeof setInterval> | null = null;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (!timer) {
              timer = setInterval(() => {
                setActivePhilosophyStep((prev) => (prev + 1) % PHILOSOPHY_STAGES.length);
              }, 4200);
            }
          } else if (timer) {
            clearInterval(timer);
            timer = null;
          }
        });
      },
      { threshold: 0.3 }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      if (timer) clearInterval(timer);
    };
  }, [philosophyPaused, philosophyManual]);

  // Scroll-linked Approach timeline progress
  useEffect(() => {
    const el = approachTimelineRef.current;
    if (!el) return;

    let rafId = 0;
    const updateProgress = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const mid = window.innerHeight * 0.55;
      const pct = Math.max(0, Math.min(1, (mid - rect.top) / Math.max(rect.height, 1)));
      setApproachProgress(pct);

      const items = el.querySelectorAll<HTMLLIElement>("[data-approach-item]");
      let active = 0;
      items.forEach((item, idx) => {
        if (item.getBoundingClientRect().top < mid) {
          active = idx;
        }
      });
      setActiveApproachIdx(active);
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateProgress);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    updateProgress();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const currentStage = PHILOSOPHY_STAGES[activePhilosophyStep];
  const philosophyFillPercent = (activePhilosophyStep / (PHILOSOPHY_STAGES.length - 1)) * 100;

  return (
    <div className="relative min-h-screen bg-[#F8FAFC] dark:bg-[#0B1220] text-[#0B1220] dark:text-[#F8FAFC] font-[family-name:var(--font-plus-jakarta-sans)] transition-colors duration-500 overflow-x-clip">
      {/* =========================================================
          1. HERO SECTION (LIGHT: #F8FAFC / DARK: #0B1220)
      ========================================================= */}
      <section className="relative overflow-hidden bg-white dark:bg-[#0B1220] text-[#0B1220] dark:text-white pt-24 sm:pt-32 pb-16 sm:pb-24 border-b border-slate-200/80 dark:border-white/10 transition-colors duration-300">
        {/* Ambient Website Glows & Grid */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute -top-32 right-[6%] w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.10)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(37,99,235,0.22)_0%,transparent_70%)]" />
          <div className="absolute -bottom-32 left-[12%] w-[460px] h-[460px] rounded-full bg-[radial-gradient(circle,rgba(20,184,166,0.09)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(20,184,166,0.16)_0%,transparent_70%)]" />
          <div
            className="absolute inset-0 opacity-[0.035] dark:opacity-[0.045]"
            style={{
              backgroundImage: "radial-gradient(#2563EB 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Hero Left Copy */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 space-y-6"
            >
              {/* Breadcrumb */}
              <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
                <Link href="/" className="hover:text-[#2563EB] dark:hover:text-white transition-colors">
                  Home
                </Link>
                <span className="text-slate-400 dark:text-slate-500">/</span>
                <span className="text-[#2563EB] dark:text-[#14B8A6] font-bold">About</span>
              </nav>



              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-black text-[#0B1220] dark:text-white tracking-tight leading-[1.05]">
                Turning Digital Complexity Into{" "}
                <span className="text-[#2563EB] dark:text-[#2f97ee]">
                  Bussiness Growth.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                MBSA Digital is a search-led digital growth agency working between London and Vadodara. We bring search, websites, data and strategy together as one system, so the businesses we work with get found, get chosen and grow, with every decision backed by evidence.
              </p>

              {/* Actions */}
              <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-bold shadow-lg shadow-[#2563EB]/25 hover:-translate-y-0.5 transition-all duration-300 min-h-[46px]"
                >
                  <span>Let&rsquo;s Talk</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>

                <a
                  href="#approach"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#F8FAFC] dark:bg-white/[0.04] hover:bg-slate-100 dark:hover:bg-white/[0.08] text-[#0B1220] dark:text-white text-sm font-semibold border border-slate-200 dark:border-white/20 hover:border-[#2563EB] dark:hover:border-[#14B8A6] transition-all duration-300 min-h-[46px]"
                >
                  <span>Explore Our Approach</span>
                </a>
              </div>
            </motion.div>
            {/* Hero Right Visual: MBSA Growth Model Card */}
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <figure className="relative rounded-3xl border border-slate-200 dark:border-white/15 bg-[#F8FAFC] dark:bg-[#0E1726] p-4 sm:p-5 shadow-xl shadow-blue-900/10 dark:shadow-black/50 overflow-hidden transition-colors duration-300">
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-200 dark:border-white/10 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-600 dark:text-slate-400">
                  <span>The MBSA growth model</span>
                  <span className="text-[#2563EB] dark:text-[#14B8A6]">Data → Growth</span>
                </div>
                <div className="rounded-2xl bg-white dark:bg-[#070D1A] border border-slate-200/80 dark:border-white/10 p-2 sm:p-3 overflow-hidden transition-colors duration-300">
                  <svg
                    viewBox="0 0 560 470"
                    className="w-full h-auto block"
                    role="img"
                    aria-label="Radial Strategy Ecosystem model of MBSA Digital: Data, Insights, Action, and Growth connected around a central strategy hub."
                  >
                    <defs>
                      <radialGradient id="ecoCenterAura" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.28" />
                        <stop offset="50%" stopColor="#2563EB" stopOpacity="0.12" />
                        <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
                      </radialGradient>
                      <radialGradient id="ecoNodeGlow" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.7" />
                        <stop offset="60%" stopColor="#14B8A6" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
                      </radialGradient>
                      <linearGradient id="ecoBeamGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#2563EB" stopOpacity="0.85" />
                        <stop offset="50%" stopColor="#0EA5E9" stopOpacity="0.75" />
                        <stop offset="100%" stopColor="#14B8A6" stopOpacity="0.85" />
                      </linearGradient>
                      <filter id="ecoGlowFilter" x="-30%" y="-30%" width="160%" height="160%">
                        <feGaussianBlur stdDeviation="3.5" result="blur" />
                        <feMerge>
                          <feMergeNode in="blur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                    </defs>

                    {/* Ambient Center Glow */}
                    <circle cx="280" cy="235" r="220" fill="url(#ecoCenterAura)" />

                    {/* Subtle Outer Orbital Rings */}
                    <circle cx="280" cy="235" r="215" fill="none" strokeWidth="1" className="stroke-[#2563EB]/15 dark:stroke-[#38BDF8]/10" />
                    <circle cx="280" cy="235" r="168" fill="none" strokeWidth="1" strokeDasharray="3 7" className="stroke-[#2563EB]/20 dark:stroke-[#2563EB]/20" />

                    {/* Radiating Ecosystem Light Rays */}
                    <g strokeLinecap="round" className="opacity-40 dark:opacity-55">
                      {[
                        [280, 235, 280, 14, "#38BDF8", 1.2],
                        [280, 235, 345, 22, "#2563EB", 1],
                        [280, 235, 420, 40, "#38BDF8", 1.5],
                        [280, 235, 518, 108, "#14B8A6", 1.2],
                        [280, 235, 546, 180, "#2563EB", 1],
                        [280, 235, 548, 235, "#38BDF8", 1.6],
                        [280, 235, 538, 305, "#2563EB", 1],
                        [280, 235, 514, 382, "#14B8A6", 1.4],
                        [280, 235, 420, 442, "#38BDF8", 1.2],
                        [280, 235, 340, 456, "#2563EB", 1],
                        [280, 235, 280, 456, "#38BDF8", 1.4],
                        [280, 235, 215, 456, "#2563EB", 1],
                        [280, 235, 132, 438, "#14B8A6", 1.2],
                        [280, 235, 46, 376, "#38BDF8", 1.5],
                        [280, 235, 18, 305, "#2563EB", 1],
                        [280, 235, 12, 235, "#38BDF8", 1.6],
                        [280, 235, 18, 165, "#2563EB", 1],
                        [280, 235, 44, 96, "#14B8A6", 1.3],
                        [280, 235, 145, 34, "#38BDF8", 1.2],
                        [280, 235, 220, 18, "#2563EB", 1],
                      ].map(([x1, y1, x2, y2, stroke, sw], idx) => (
                        <line
                          key={idx}
                          x1={x1}
                          y1={y1}
                          x2={x2}
                          y2={y2}
                          stroke={String(stroke)}
                          strokeWidth={Number(sw)}
                          strokeOpacity="0.35"
                        />
                      ))}
                    </g>

                    {/* Primary Connected Spokes + Traveling Signal Pulses */}
                    <g fill="none">
                      {[
                        { id: "ecoSpoke1", d: "M280 235 L104 92", dur: "2.8s" },
                        { id: "ecoSpoke2", d: "M280 235 L456 92", dur: "3.3s" },
                        { id: "ecoSpoke3", d: "M280 235 L104 378", dur: "3.6s" },
                        { id: "ecoSpoke4", d: "M280 235 L456 378", dur: "2.5s" },
                        { id: "ecoSpoke5", d: "M280 235 L280 56", dur: "3.1s" },
                        { id: "ecoSpoke6", d: "M280 235 L498 235", dur: "3.4s" },
                        { id: "ecoSpoke7", d: "M280 235 L280 414", dur: "3.8s" },
                        { id: "ecoSpoke8", d: "M280 235 L62 235", dur: "3.0s" },
                      ].map((spoke) => (
                        <g key={spoke.id}>
                          <path id={spoke.id} d={spoke.d} stroke="url(#ecoBeamGrad)" strokeWidth="1.8" strokeOpacity="0.65" />
                          <circle r="3" fill="#38BDF8" filter="url(#ecoGlowFilter)">
                            <animateMotion dur={spoke.dur} repeatCount="indefinite">
                              <mpath href={`#${spoke.id}`} />
                            </animateMotion>
                          </circle>
                        </g>
                      ))}
                    </g>

                    {/* Secondary Satellite Nodes */}
                    {[
                      { cx: 280, cy: 56, r: 16, c: "#0EA5E9" },
                      { cx: 498, cy: 235, r: 15, c: "#14B8A6" },
                      { cx: 280, cy: 414, r: 16, c: "#2563EB" },
                      { cx: 62, cy: 235, r: 15, c: "#0EA5E9" },
                      { cx: 196, cy: 62, r: 10, c: "#14B8A6" },
                      { cx: 364, cy: 62, r: 10, c: "#0EA5E9" },
                      { cx: 196, cy: 408, r: 10, c: "#2563EB" },
                      { cx: 364, cy: 408, r: 10, c: "#14B8A6" },
                      { cx: 46, cy: 152, r: 9, c: "#2563EB" },
                      { cx: 514, cy: 152, r: 9, c: "#0EA5E9" },
                      { cx: 46, cy: 318, r: 9, c: "#14B8A6" },
                      { cx: 514, cy: 318, r: 9, c: "#2563EB" },
                    ].map((node, i) => (
                      <g key={i}>
                        <circle cx={node.cx} cy={node.cy} r={node.r * 1.45} fill="url(#ecoNodeGlow)" className="opacity-35 dark:opacity-55" />
                        <circle
                          cx={node.cx}
                          cy={node.cy}
                          r={node.r}
                          className="fill-[#F8FAFC] dark:fill-[#0E1726]"
                          stroke={node.c}
                          strokeWidth="1.8"
                        />
                        <circle cx={node.cx} cy={node.cy} r={node.r * 0.42} fill={node.c} opacity="0.9" />
                      </g>
                    ))}

                    {/* Central Strategy Ecosystem Rotating Core */}
                    <g>
                      {/* Outer Dashed HUD Ring */}
                      <circle
                        cx="280"
                        cy="235"
                        r="94"
                        fill="none"
                        strokeWidth="1.5"
                        strokeDasharray="14 8 4 8"
                        className="stroke-[#2563EB]/45 dark:stroke-[#38BDF8]/45"
                      >
                        <animateTransform
                          attributeName="transform"
                          type="rotate"
                          from="0 280 235"
                          to="360 280 235"
                          dur="28s"
                          repeatCount="indefinite"
                        />
                      </circle>

                      {/* Counter-Rotating Segmented Ring */}
                      <circle
                        cx="280"
                        cy="235"
                        r="76"
                        fill="none"
                        stroke="#14B8A6"
                        strokeOpacity="0.7"
                        strokeWidth="2.5"
                        strokeDasharray="36 14 12 14"
                      >
                        <animateTransform
                          attributeName="transform"
                          type="rotate"
                          from="360 280 235"
                          to="0 280 235"
                          dur="20s"
                          repeatCount="indefinite"
                        />
                      </circle>

                      {/* Inner Luminous Ring */}
                      <circle
                        cx="280"
                        cy="235"
                        r="58"
                        className="fill-white dark:fill-[#0B1220]"
                        stroke="#2563EB"
                        strokeWidth="2.5"
                        filter="url(#ecoGlowFilter)"
                      />
                      <circle cx="280" cy="235" r="46" fill="none" stroke="#0EA5E9" strokeWidth="2.5" strokeOpacity="0.85" />
                      <circle cx="280" cy="235" r="35" className="fill-[#F8FAFC] dark:fill-[#070D1A]" stroke="#14B8A6" strokeWidth="1.2" strokeOpacity="0.65" />

                      <text x="280" y="231" textAnchor="middle" className="fill-[#0B1220] dark:fill-white" fontSize="14" fontWeight="800" letterSpacing="1.8">
                        MBSA
                      </text>

                    </g>

                    {/* 4 Primary Pillar Nodes: DATA, INSIGHTS, ACTION, GROWTH */}
                    {[
                      { cx: 104, cy: 92, label: "01 · DATA", color: "#2563EB" },
                      { cx: 456, cy: 92, label: "02 · INSIGHTS", color: "#0EA5E9" },
                      { cx: 104, cy: 378, label: "03 · ACTION", color: "#14B8A6" },
                      { cx: 456, cy: 378, label: "04 · GROWTH", color: "#2563EB" },
                    ].map((pillar) => (
                      <g key={pillar.label}>
                        <circle cx={pillar.cx} cy={pillar.cy} r="36" fill="url(#ecoNodeGlow)" className="opacity-35 dark:opacity-65" />
                        <circle
                          cx={pillar.cx}
                          cy={pillar.cy}
                          r="24"
                          className="fill-white dark:fill-[#0E1726]"
                          stroke={pillar.color}
                          strokeWidth="2.2"
                          filter="url(#ecoGlowFilter)"
                        />
                        <circle cx={pillar.cx} cy={pillar.cy} r="9" fill={pillar.color} />
                        <rect
                          x={pillar.cx - 48}
                          y={pillar.cy + 29}
                          width="96"
                          height="24"
                          rx="6"
                          className="fill-[#F8FAFC] dark:fill-[#0E1726] stroke-slate-200 dark:stroke-[#38BDF8]/30"
                          strokeWidth="1"
                        />
                        <text
                          x={pillar.cx}
                          y={pillar.cy + 44}
                          textAnchor="middle"
                          className="fill-[#0B1220] dark:fill-[#F8FAFC]"
                          fontSize="9.5"
                          fontWeight="800"
                          letterSpacing="0.9"
                        >
                          {pillar.label}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
                <figcaption className="sr-only">
                  Illustration of the MBSA Digital model: data becomes insight, insight becomes action, and action produces growth.
                </figcaption>
              </figure>
            </motion.div>
          </div>

          {/* Key Facts Strip (Full-Width Aligned After Hero Grid) */}
          <motion.dl
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 sm:mt-12 pt-8 border-t border-slate-200/90 dark:border-white/10 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6"
          >
            <div className="flex items-center justify-between md:justify-start gap-4 rounded-2xl bg-[#F8FAFC] dark:bg-[#0E1726] border border-slate-200/90 dark:border-white/10 px-5 py-4 shadow-xs hover:border-[#2563EB]/45 dark:hover:border-[#14B8A6]/45 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-500/20 flex items-center justify-center text-[#2563EB] dark:text-[#60A5FA] shrink-0">
                <Calendar className="w-4 h-4" />
              </div>
              <div>
                <dt className="text-[11px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                  Founded
                </dt>
                <dd className="mt-0.5 text-base font-extrabold text-[#0B1220] dark:text-white">
                  2026
                </dd>
              </div>
            </div>

            <div className="flex items-center justify-between md:justify-start gap-4 rounded-2xl bg-[#F8FAFC] dark:bg-[#0E1726] border border-slate-200/90 dark:border-white/10 px-5 py-4 shadow-xs hover:border-[#2563EB]/45 dark:hover:border-[#14B8A6]/45 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-teal-50 dark:bg-teal-950/40 border border-teal-500/20 flex items-center justify-center text-[#0F766E] dark:text-[#14B8A6] shrink-0">
                <TrendingUp className="w-4 h-4" />
              </div>
              <div>
                <dt className="text-[11px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                  Based in
                </dt>
                <dd className="mt-0.5 text-base font-extrabold text-[#0B1220] dark:text-white flex flex-wrap items-center gap-1.5">
                  <span>London</span>
                  <UKFlag className="w-4 h-2.5" />
                  <span className="text-[#2563EB] dark:text-[#14B8A6]">⇄</span>
                  <span>Guajarat</span>
                  <IndiaFlag className="w-4 h-2.5" />
                </dd>
              </div>
            </div>

            <div className="flex items-center justify-between md:justify-start gap-4 rounded-2xl bg-[#F8FAFC] dark:bg-[#0E1726] border border-slate-200/90 dark:border-white/10 px-5 py-4 shadow-xs hover:border-[#2563EB]/45 dark:hover:border-[#14B8A6]/45 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-500/20 flex items-center justify-center text-[#2563EB] dark:text-[#60A5FA] shrink-0">
                <Award className="w-4 h-4" />
              </div>
              <div>
                <dt className="text-[11px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                  Capabilities
                </dt>
                <dd className="mt-0.5 text-base font-extrabold text-[#0B1220] dark:text-white">
                  25 services, 6 disciplines
                </dd>
              </div>
            </div>
          </motion.dl>
        </div>
      </section>

      {/* =========================================================
          2. WHO WE ARE
      ========================================================= */}
      <section id="who-we-are" className="py-16 sm:py-24 bg-[#F8FAFC] dark:bg-[#070D1A] border-b border-slate-200/80 dark:border-white/10 transition-colors duration-300">
        <RevealBlock className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-6">
              <SectionEyebrow>Who we are</SectionEyebrow>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0B1220] dark:text-white tracking-tight leading-[1.1]">
                A Search-led Practice That Connects The Pieces{" "}
                <span className="text-[#2563EB] dark:text-[#2f97ee]">
                  Most Businesses </span> <span>Keep Separate.
                </span>
              </h2>
            </div>

            <div className="lg:col-span-6 space-y-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              <p>
                Many businesses have their SEO with one provider, their website with another and their advertising with a third. Each piece may work on its own, but nobody is responsible for how they work{" "}
                <strong className="font-bold text-[#2563EB] dark:text-[#60A5FA]">together</strong>, and that gap is where growth gets lost.
              </p>
              <p>
                MBSA Digital was set up in 2021 to close that gap. MBSA Digital is a founder-led digital marketing and technology practice that treats search, websites, paid media and measurement as one connected system. We start by diagnosing what is really holding growth back, fix the highest-value problems first and judge our work by the enquiries and sales it produces.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 items-stretch">
            {/* Highlight Sentence Card */}
            <motion.article
              whileHover={{ y: -3 }}
              transition={{ duration: 0.25 }}
              className="md:col-span-8 relative overflow-hidden rounded-2xl p-6 sm:p-8 bg-gradient-to-br from-white via-[#EFF6FF]/70 to-white dark:from-[#0E1726] dark:via-[#111B2E] dark:to-[#0E1726] text-[#0B1220] dark:text-white border border-[#2563EB]/25 dark:border-[#14B8A6]/35 shadow-sm hover:shadow-xl transition-shadow"
            >
              <div className="pointer-events-none absolute -top-16 -right-16 w-56 h-56 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.10)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(20,184,166,0.22)_0%,transparent_70%)]" />
              <p className="relative z-10 text-[11px] font-black uppercase tracking-[0.18em] text-[#2563EB] dark:text-[#14B8A6] mb-3">
                MBSA Digital in one sentence
              </p>
              <p className="relative z-10 text-lg sm:text-xl lg:text-2xl font-bold leading-snug text-[#0B1220] dark:text-white">
                MBSA Digital (MBSA Digital Solutions) is a founder-led, search-led digital marketing agency, founded by Muskan Shekh and working between London and Vadodara, that helps businesses get found on Google and AI search, turn visitors into enquiries, and measure what actually drives growth.
              </p>
            </motion.article>

            {/* What we do */}
            <motion.article
              whileHover={{ y: -3 }}
              transition={{ duration: 0.25 }}
              className="md:col-span-4 rounded-2xl p-6 sm:p-7 bg-white dark:bg-[#0E1726] border border-slate-200/90 dark:border-white/10 shadow-sm hover:border-[#2563EB]/50 dark:hover:border-[#14B8A6]/50 hover:shadow-lg transition-all"
            >
              <h3 className="text-lg font-extrabold text-[#0B1220] dark:text-white mb-2.5">What we do</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                SEO and AI search visibility, paid media, content, websites, analytics and conversion work, planned and delivered as one joined-up strategy.
              </p>
            </motion.article>

            {/* Whom we serve */}
            <motion.article
              whileHover={{ y: -3 }}
              transition={{ duration: 0.25 }}
              className="md:col-span-6 rounded-2xl p-6 sm:p-7 bg-white dark:bg-[#0E1726] border border-slate-200/90 dark:border-white/10 shadow-sm hover:border-[#2563EB]/50 dark:hover:border-[#14B8A6]/50 hover:shadow-lg transition-all"
            >
              <h3 className="text-lg font-extrabold text-[#0B1220] dark:text-white mb-2.5">Whom we serve</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Growth-minded businesses in the UK, India and other English-speaking markets, from local service providers to e-commerce brands.
              </p>
            </motion.article>

            {/* How we think */}
            <motion.article
              whileHover={{ y: -3 }}
              transition={{ duration: 0.25 }}
              className="md:col-span-6 rounded-2xl p-6 sm:p-7 bg-white dark:bg-[#0E1726] border border-slate-200/90 dark:border-white/10 shadow-sm hover:border-[#2563EB]/50 dark:hover:border-[#14B8A6]/50 hover:shadow-lg transition-all"
            >
              <h3 className="text-lg font-extrabold text-[#0B1220] dark:text-white mb-2.5">How we think</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Evidence before opinion. Impact before activity. Plain English, ethical methods, and you always own your accounts and data.
              </p>
            </motion.article>
          </div>
        </RevealBlock>
      </section>

      {/* =========================================================
          3. FOUNDER PROFILE
      ========================================================= */}
      <section id="founder" className="py-16 sm:py-24 bg-white dark:bg-[#0B1220] border-b border-stone-200/80 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Portrait Left */}
            <div className="lg:col-span-5 flex justify-center">
              <figure className="relative w-full max-w-[400px]">
                {/* Offset Brand Frame */}
                <div
                  className="hidden sm:block absolute inset-0 translate-x-4 translate-y-4 rounded-3xl border border-[#14B8A6]/50 pointer-events-none"
                  aria-hidden="true"
                />
                {/* Dot Pattern Accent */}
                <div
                  className="hidden sm:block absolute -top-6 -right-6 w-24 h-24 opacity-40 pointer-events-none"
                  style={{
                    backgroundImage: "radial-gradient(#2563EB 1.5px, transparent 1.5px)",
                    backgroundSize: "12px 12px",
                  }}
                  aria-hidden="true"
                />
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-stone-100 dark:bg-[#070D1A] border border-stone-200 dark:border-white/15 shadow-2xl shadow-blue-900/10">
                  <Image
                    src="/mbsaprofile1.jpg"
                    alt="Muskan Shekh - Founder, MBSA Digital"
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover object-top"
                  />
                  <div className="absolute left-4 bottom-4 inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0B1220]/90 backdrop-blur-md border border-white/15 text-white text-xs font-bold shadow-lg">
                    <span className="w-2 h-2 rounded-full bg-[#14B8A6]" aria-hidden="true" />
                    <span>Founder, MBSA Digital</span>
                  </div>
                </div>
              </figure>
            </div>

            {/* Founder Copy Right */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <SectionEyebrow>Meet the founder</SectionEyebrow>
                <h2 className="text-3xl sm:text-5xl font-black text-[#0B1220] dark:text-white tracking-tight">
                  Muskan{" "}
                  <span className="text-[#2563EB] dark:text-[#2f97ee]">Shekh</span>
                </h2>
                <p className="mt-2 text-base sm:text-lg font-bold text-stone-900 dark:text-stone-100">
                  Founder, MBSA Digital{" "}
                  <span className="mx-1.5 text-stone-300 dark:text-stone-600" aria-hidden="true">
                    ·
                  </span>{" "}
                  <span className="text-[#2563EB] dark:text-[#14B8A6]">
                    Digital Strategy &amp; Growth
                  </span>
                </p>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-stone-600 dark:text-slate-300 leading-relaxed">
                <p>
                  I’m an SEO and digital marketing professional with a background in computer engineering and more than five years of IT and digital experience. I founded MBSA Digital to help businesses in the UK and India get found, chosen and trusted online.
                </p>
                <p>
                  My work sits where engineering meets marketing. I’m as comfortable reading the code behind a website as I am reading a Search Console report, and I use both to find what is really holding growth back, whether that’s a technical SEO issue, a gap in content or visibility in AI search.
                </p>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 border-t border-stone-200/90 dark:border-white/10">
                <div className="py-4 sm:pr-4 border-b border-stone-200/90 dark:border-white/10">
                  <dt className="text-[11px] font-bold uppercase tracking-widest text-stone-500 dark:text-slate-400">
                    Focus
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-stone-900 dark:text-white">
                    Technical SEO, AI search (AEO &amp; GEO), international SEO, digital strategy
                  </dd>
                </div>
                <div className="py-4 sm:pl-4 border-b border-stone-200/90 dark:border-white/10">
                  <dt className="text-[11px] font-bold uppercase tracking-widest text-stone-500 dark:text-slate-400">
                    Experience
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-stone-900 dark:text-white">
                    5+ years in IT and digital
                  </dd>
                </div>
                <div className="py-4 sm:pr-4 border-b border-stone-200/90 dark:border-white/10">
                  <dt className="text-[11px] font-bold uppercase tracking-widest text-stone-500 dark:text-slate-400">
                    Education
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-stone-900 dark:text-white">
                    MSc Advanced Computer Science, University of Essex
                  </dd>
                </div>
                <div className="py-4 sm:pl-4 border-b border-stone-200/90 dark:border-white/10">
                  <dt className="text-[11px] font-bold uppercase tracking-widest text-stone-500 dark:text-slate-400">
                    Markets
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-stone-900 dark:text-white flex items-center gap-2">
                    <span>United Kingdom and India</span>
                    <UKFlag className="w-4 h-2.5" />
                    <IndiaFlag className="w-4 h-2.5" />
                  </dd>
                </div>
              </dl>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-bold shadow-md shadow-[#2563EB]/25 transition-all min-h-[44px]"
                >
                  <span>Work with me</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="https://www.linkedin.com/in/muskan-shekh-a1b7371a0/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white dark:bg-[#0E1726] text-stone-800 dark:text-white text-sm font-semibold border border-stone-200 dark:border-white/15 hover:border-[#2563EB] dark:hover:border-[#14B8A6] transition-all min-h-[44px]"
                >
                  <span>Connect on LinkedIn</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#14B8A6]" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          4. THE JOURNEY BEHIND MBSA DIGITAL
      ========================================================= */}
      <section id="journey" className="relative overflow-hidden py-16 sm:py-24 bg-[#F8FAFC] dark:bg-[#070D1A] text-[#0B1220] dark:text-white border-b border-slate-200/80 dark:border-white/10 transition-colors duration-300">
        <div
          className="pointer-events-none absolute -bottom-40 -left-32 w-[480px] h-[480px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.08)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(37,99,235,0.18)_0%,transparent_70%)]"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <header className="max-w-4xl space-y-4">
            <SectionEyebrow>My story</SectionEyebrow>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#0B1220] dark:text-white">
              The Journey Behind{" "}
              <span className="text-[#2563EB] dark:text-[#2f97ee]">MBSA Digital</span>
            </h2>
            <p className="text-base sm:text-xl text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
              From a foundation in computer engineering to working across digital marketing, technical SEO and international business environments, my journey has been shaped by continuous learning, practical experience and a curiosity about how technology drives business growth.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
            {STORY_CHAPTERS.map((chapter) => (
              <article
                key={chapter.num}
                className="relative py-7 sm:pl-16 border-t border-slate-200 dark:border-white/10"
              >
                <span className="sm:absolute sm:left-0 sm:top-7 inline-block mb-3 sm:mb-0 text-sm font-black tracking-wider text-[#0F766E] dark:text-[#14B8A6]">
                  {chapter.num}
                  <span className="hidden sm:block mt-1.5 w-7 h-px bg-[#14B8A6]/60" />
                </span>
                <h3 className="text-lg sm:text-xl font-extrabold text-[#0B1220] dark:text-white mb-2">
                  {chapter.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  {chapter.body}
                </p>
              </article>
            ))}

            {/* Pull Quote */}
            <blockquote className="md:col-span-2 my-4 py-8 sm:py-12 border-y border-slate-200 dark:border-white/10">
              <p className="text-2xl sm:text-3xl lg:text-4xl font-semibold leading-snug text-[#0B1220] dark:text-white max-w-3xl">
                “Good SEO starts with understanding how technology works, and ends with{" "}
                <span className="text-[#2563EB] dark:text-[#2f97ee]">
                  understanding what a business actually needs.
                </span>
                ”
              </p>
              <footer className="mt-4 text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-[#0F766E] dark:text-[#14B8A6]">
                Muskan Shekh
              </footer>
            </blockquote>

            {/* 05 Why I built MBSA Digital */}
            <article className="md:col-span-2 relative pt-4 sm:pl-16 max-w-3xl">
              <span className="sm:absolute sm:left-0 sm:top-4 inline-block mb-3 sm:mb-0 text-sm font-black tracking-wider text-[#0F766E] dark:text-[#14B8A6]">
                05
                <span className="hidden sm:block mt-1.5 w-7 h-px bg-[#14B8A6]/60" />
              </span>
              <h3 className="text-lg sm:text-xl font-extrabold text-[#0B1220] dark:text-white mb-2">
                Why I built MBSA Digital
              </h3>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Alongside my current role at MaMo TechnoLabs, I built MBSA Digital as my own professional brand for the UK and India: a place to bring engineering thinking, search strategy and honest measurement together for the businesses I work with.
              </p>
            </article>
          </div>

          {/* Hands-on Toolkit Strip */}
          <div className="pt-8 border-t border-slate-200 dark:border-white/10 grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
            <h3 className="md:col-span-3 text-xs font-bold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400 pt-1.5">
              Hands-on toolkit
            </h3>
            <ul className="md:col-span-9 flex flex-wrap gap-2">
              {HANDS_ON_TOOLKIT.map((tool) => (
                <li
                  key={tool}
                  className="px-3.5 py-2 rounded-lg border border-slate-200 dark:border-white/15 bg-white dark:bg-white/[0.03] text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 hover:border-[#2563EB]/50 dark:hover:border-[#14B8A6]/60 hover:text-[#2563EB] dark:hover:text-white transition-colors"
                >
                  {tool}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* =========================================================
          5. EDUCATIONAL & CAREER MILESTONES
      ========================================================= */}
      <section id="milestones" className="py-16 sm:py-24 bg-[#F8FAFC] dark:bg-[#0B1220] border-b border-stone-200/80 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl">
            <SectionEyebrow>Educational &amp; career milestones</SectionEyebrow>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0B1220] dark:text-white tracking-tight leading-[1.1]">
              A Technical Foundation,{" "}  Strengthened by {" "}
              <span className="text-[#2563EB] dark:text-[#2f97ee]">
                Real-world Search Work.
              </span>
            </h2>
          </div>

          <div className="space-y-12">
            {/* Education Track — 3 Equal-Width Cards in One Line */}
            <div>
              <div className="flex items-center justify-between gap-3 pb-3.5 mb-5 border-b-2 border-[#2563EB]">
                <h3 className="flex items-center gap-2.5 text-base font-extrabold text-[#2563EB] dark:text-[#60A5FA]">
                  <GraduationCap className="w-5 h-5" />
                  <span>Education</span>
                </h3>
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Academic Foundation
                </span>
              </div>

              <ol className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
                {EDUCATION_TRACK.map((edu, idx) => {
                  const eduStyles = [
                    {
                      border: "border-l-[#2563EB] hover:border-[#2563EB]/45 dark:hover:border-[#60A5FA]/45",
                      badge: "bg-blue-50 dark:bg-blue-950/60 text-[#2563EB] dark:text-[#60A5FA] border-blue-500/20",
                      glow: "from-[#2563EB]/10 via-transparent to-transparent",
                      hoverShadow: "hover:shadow-[0_14px_30px_-14px_rgba(37,99,235,0.3)]",
                    },
                    {
                      border: "border-l-[#0EA5E9] hover:border-[#0EA5E9]/45 dark:hover:border-[#38BDF8]/45",
                      badge: "bg-sky-50 dark:bg-sky-950/60 text-[#0284C7] dark:text-[#38BDF8] border-sky-500/20",
                      glow: "from-[#0EA5E9]/10 via-transparent to-transparent",
                      hoverShadow: "hover:shadow-[0_14px_30px_-14px_rgba(14,165,233,0.3)]",
                    },
                    {
                      border: "border-l-[#14B8A6] hover:border-[#14B8A6]/45 dark:hover:border-[#2DD4BF]/45",
                      badge: "bg-teal-50 dark:bg-teal-950/60 text-[#0F766E] dark:text-[#14B8A6] border-teal-500/25",
                      glow: "from-[#14B8A6]/12 via-transparent to-transparent",
                      hoverShadow: "hover:shadow-[0_14px_30px_-14px_rgba(20,184,166,0.32)]",
                    },
                  ][idx % 3];

                  return (
                    <motion.li
                      key={edu.title}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.45, delay: idx * 0.09, ease: [0.22, 1, 0.36, 1] }}
                      whileHover={{ y: -4 }}
                      className={`group relative overflow-hidden h-full flex flex-col justify-between rounded-xl bg-white dark:bg-[#0E1726] border border-stone-200/90 dark:border-white/10 border-l-4 p-5 sm:p-6 transition-all duration-300 shadow-xs ${eduStyles.border} ${eduStyles.hoverShadow}`}
                    >
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${eduStyles.glow} opacity-60 group-hover:opacity-100 transition-opacity duration-300`}
                      />
                      <div className="relative z-10">
                        <div className="flex items-center justify-between gap-2">
                          <span className={`inline-flex items-center gap-1.5 text-[10.5px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-md border ${eduStyles.badge}`}>
                            {edu.highlight && <span className="w-1.5 h-1.5 rounded-full bg-[#14B8A6] animate-pulse" />}
                            {edu.level}
                          </span>
                          <span className="text-[11px] font-extrabold text-slate-400 dark:text-slate-500">
                            0{idx + 1}
                          </span>
                        </div>
                        <h4 className="mt-3 text-base font-extrabold text-stone-950 dark:text-white leading-snug">
                          {edu.title}
                        </h4>
                      </div>
                      <p className="relative z-10 mt-3 text-sm text-stone-600 dark:text-slate-300">
                        {edu.institution}
                      </p>
                    </motion.li>
                  );
                })}
              </ol>
            </div>

            {/* Career Journey — 6-Node Alternating Semi-Circle Wave */}
            <div>
              <div className="flex items-center justify-between gap-3 pb-3.5 mb-8 border-b-2 border-[#14B8A6]">
                <h3 className="flex items-center gap-2.5 text-lg sm:text-xl font-extrabold text-[#0F766E] dark:text-[#14B8A6]">
                  <Briefcase className="w-5 h-5" />
                  <span>Career journey</span>
                </h3>
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <span className="w-2 h-2 rounded-full bg-[#06D6F2] animate-pulse" />
                  <span>01 → 06 Interactive Path</span>
                </span>
              </div>

              {/* Desktop (lg+): Exact Alternating Semi-Circle Wave Timeline */}
              <div className="hidden lg:block py-4">
                <div className="relative">
                  {/* Top Row: Even-numbered milestones (02, 04, 06) */}
                  <div className="grid grid-cols-6 gap-2 items-end pb-5">
                    {[0, 1, 2, 3, 4, 5].map((stageIdx) => {
                      const stage = CAREER_TRACK[stageIdx];
                      const isTop = stageIdx % 2 === 1;
                      const isActive = openCareerIndex === stageIdx;
                      const accentText =
                        stageIdx % 3 === 0
                          ? "text-[#0891B2] dark:text-[#22D3EE]"
                          : stageIdx % 3 === 1
                            ? "text-[#2563EB] dark:text-[#60A5FA]"
                            : "text-[#7C3AED] dark:text-[#A78BFA]";

                      if (!isTop) return <div key={`top-empty-${stage.num}`} />;

                      return (
                        <button
                          key={`top-${stage.num}`}
                          type="button"
                          onClick={() => setOpenCareerIndex(stageIdx)}
                          className="group text-center px-1.5 cursor-pointer focus-visible:outline-none"
                        >
                          <span className={`block text-xl font-black tracking-tight transition-colors ${isActive ? accentText : "text-[#0B1220] dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-[#38BDF8]"}`}>
                            {stage.num.padStart(2, "0")}
                          </span>
                          <span className="mt-1 block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            {stage.tag}
                          </span>
                          <p className="mt-1.5 text-sm font-bold text-slate-700 dark:text-slate-200 leading-snug line-clamp-3">
                            {stage.title}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  {/* Center Wave Ribbon: Alternating Semi-Circle Arcs + Elevated Icon Circles */}
                  <div className="relative">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 1200 200"
                      fill="none"
                      className="pointer-events-none w-full h-auto"
                    >
                      <defs>
                        <path
                          id="careerAlternatingPulsePath"
                          d="M 16 100 A 84 84 0 0 0 184 100 A 84 84 0 0 1 384 100 A 84 84 0 0 0 584 100 A 84 84 0 0 1 784 100 A 84 84 0 0 0 984 100 A 84 84 0 0 1 1184 100"
                        />
                      </defs>
                      {[0, 1, 2, 3, 4, 5].map((i) => {
                        const cx = 100 + i * 200;
                        const isTop = i % 2 === 1;
                        const color = i % 3 === 0 ? "#06D6F2" : i % 3 === 1 ? "#4F6BFF" : "#8B5CF6";
                        const d = isTop
                          ? `M ${cx - 100} 100 A 100 100 0 0 1 ${cx + 100} 100 L ${cx + 68} 100 A 68 68 0 0 0 ${cx - 68} 100 Z`
                          : `M ${cx - 100} 100 A 100 100 0 0 0 ${cx + 100} 100 L ${cx + 68} 100 A 68 68 0 0 1 ${cx - 68} 100 Z`;
                        return <path key={i} d={d} fill={color} />;
                      })}
                      {/* Traveling light pulse along the alternating semi-circle wave */}
                      <circle r="5" fill="#FFFFFF" fillOpacity="0.9">
                        <animateMotion dur="7s" repeatCount="indefinite" rotate="auto">
                          <mpath href="#careerAlternatingPulsePath" />
                        </animateMotion>
                      </circle>
                    </svg>

                    {/* 6 Interactive Circular Nodes Centered in Each Semi-Circle */}
                    <div className="absolute inset-0 grid grid-cols-6 items-center place-items-center">
                      {[
                        { stageIdx: 0, Icon: Code2, bg: "bg-[#06D6F2]", ring: "ring-[#06D6F2]/40" },
                        { stageIdx: 1, Icon: Search, bg: "bg-[#4F6BFF]", ring: "ring-[#4F6BFF]/40" },
                        { stageIdx: 2, Icon: Zap, bg: "bg-[#8B5CF6]", ring: "ring-[#8B5CF6]/40" },
                        { stageIdx: 3, Icon: TrendingUp, bg: "bg-[#06D6F2]", ring: "ring-[#06D6F2]/40" },
                        { stageIdx: 4, Icon: BarChart3, bg: "bg-[#4F6BFF]", ring: "ring-[#4F6BFF]/40" },
                        { stageIdx: 5, Icon: Briefcase, bg: "bg-[#8B5CF6]", ring: "ring-[#8B5CF6]/40" },
                      ].map(({ stageIdx, Icon, bg, ring }) => {
                        const stage = CAREER_TRACK[stageIdx];
                        const isActive = openCareerIndex === stageIdx;

                        return (
                          <motion.button
                            key={stage.num}
                            type="button"
                            onClick={() => setOpenCareerIndex(stageIdx)}
                            whileHover={{ scale: 1.07 }}
                            whileTap={{ scale: 0.96 }}
                            aria-pressed={isActive}
                            aria-label={`Stage ${stage.num}: ${stage.title}`}
                            className={`relative w-[104px] h-[104px] xl:w-[118px] xl:h-[118px] rounded-full bg-white dark:bg-[#0E1726] p-2.5 xl:p-3 shadow-[0_10px_26px_rgba(15,23,42,0.16)] dark:shadow-[0_10px_28px_rgba(2,6,23,0.75)] flex items-center justify-center cursor-pointer transition-all duration-300 focus-visible:outline-none ${isActive ? `scale-105 ring-4 ${ring}` : ""
                              }`}
                          >
                            <span className={`w-full h-full rounded-full ${bg} text-white flex items-center justify-center shadow-inner`}>
                              <Icon strokeWidth={1.85} className="w-6 h-6 xl:w-7 xl:h-7" />
                            </span>
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Bottom Row: Odd-numbered milestones (01, 03, 05) */}
                  <div className="grid grid-cols-6 gap-2 items-start pt-5">
                    {[0, 1, 2, 3, 4, 5].map((stageIdx) => {
                      const stage = CAREER_TRACK[stageIdx];
                      const isBottom = stageIdx % 2 === 0;
                      const isActive = openCareerIndex === stageIdx;
                      const accentText =
                        stageIdx % 3 === 0
                          ? "text-[#0891B2] dark:text-[#22D3EE]"
                          : stageIdx % 3 === 1
                            ? "text-[#2563EB] dark:text-[#60A5FA]"
                            : "text-[#7C3AED] dark:text-[#A78BFA]";

                      if (!isBottom) return <div key={`bot-empty-${stage.num}`} />;

                      return (
                        <button
                          key={`bot-${stage.num}`}
                          type="button"
                          onClick={() => setOpenCareerIndex(stageIdx)}
                          className="group text-center px-1.5 cursor-pointer focus-visible:outline-none"
                        >
                          <span className={`block text-xl font-black tracking-tight transition-colors ${isActive ? accentText : "text-[#0B1220] dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-[#38BDF8]"}`}>
                            {stage.num.padStart(2, "0")}
                          </span>
                          <span className="mt-1 block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            {stage.tag}
                          </span>
                          <p className="mt-1.5 text-sm font-bold text-slate-700 dark:text-slate-200 leading-snug line-clamp-3">
                            {stage.title}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Mobile / Tablet (< lg): Clean 2-Column Matching Circles */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:hidden">
                {[
                  { stageIdx: 0, Icon: Code2, bg: "bg-[#06D6F2]", border: "border-[#06D6F2]" },
                  { stageIdx: 1, Icon: Search, bg: "bg-[#4F6BFF]", border: "border-[#4F6BFF]" },
                  { stageIdx: 2, Icon: Zap, bg: "bg-[#8B5CF6]", border: "border-[#8B5CF6]" },
                  { stageIdx: 3, Icon: TrendingUp, bg: "bg-[#06D6F2]", border: "border-[#06D6F2]" },
                  { stageIdx: 4, Icon: BarChart3, bg: "bg-[#4F6BFF]", border: "border-[#4F6BFF]" },
                  { stageIdx: 5, Icon: Briefcase, bg: "bg-[#8B5CF6]", border: "border-[#8B5CF6]" },
                ].map(({ stageIdx, Icon, bg, border }) => {
                  const stage = CAREER_TRACK[stageIdx];
                  const isActive = openCareerIndex === stageIdx;

                  return (
                    <button
                      key={`mob-${stage.num}`}
                      type="button"
                      onClick={() => setOpenCareerIndex(stageIdx)}
                      className={`flex items-center gap-4 rounded-2xl p-4 text-left border transition-all cursor-pointer ${isActive
                        ? `${border} bg-white dark:bg-[#0E1726] shadow-sm`
                        : "border-slate-200 dark:border-white/10 bg-white/70 dark:bg-[#0E1726]/60"
                        }`}
                    >
                      <div className="w-16 h-16 rounded-full bg-white dark:bg-[#0B1220] p-1.5 shadow-md shrink-0 flex items-center justify-center">
                        <span className={`w-full h-full rounded-full ${bg} text-white flex items-center justify-center`}>
                          <Icon className="w-5 h-5" />
                        </span>
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-base font-black text-[#0B1220] dark:text-white">
                            {stage.num.padStart(2, "0")}
                          </span>
                          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            {stage.tag}
                          </span>
                        </div>
                        <p className="mt-1 text-base font-bold text-slate-800 dark:text-slate-100 leading-snug">
                          {stage.title}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active Milestone Full Story Readout */}
              {(() => {
                const activeIdx = openCareerIndex >= 0 && openCareerIndex < CAREER_TRACK.length ? openCareerIndex : 0;
                const activeStage = CAREER_TRACK[activeIdx];
                const progressPct = ((activeIdx + 1) / CAREER_TRACK.length) * 100;
                return (
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeStage.num}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="relative z-10 mt-8 overflow-hidden rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#0E1726] p-5 sm:p-6 shadow-xs"
                    >
                      <div className="absolute top-0 left-0 right-0 h-1 bg-slate-100 dark:bg-white/10">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${progressPct}%` }}
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                          className="h-full bg-gradient-to-r from-[#06D6F2] via-[#4F6BFF] to-[#8B5CF6]"
                        />
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2 pt-1">
                        <div className="flex items-center gap-2.5">
                          <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-gradient-to-br from-[#06D6F2] via-[#4F6BFF] to-[#8B5CF6] text-white text-xs font-black shadow-xs">
                            {activeStage.num.padStart(2, "0")}
                          </span>
                          <h4 className="text-base sm:text-lg font-extrabold text-[#0B1220] dark:text-white">
                            {activeStage.title}
                          </h4>
                        </div>
                        <span
                          className={`text-xs font-bold px-2.5 py-0.5 rounded-md ${activeStage.isNow
                            ? "bg-teal-50 dark:bg-teal-950/60 text-[#0F766E] dark:text-[#14B8A6] border border-teal-500/25"
                            : "bg-blue-50 dark:bg-blue-950/60 text-[#2563EB] dark:text-[#60A5FA] border border-blue-500/20"
                            }`}
                        >
                          {activeStage.tag}
                        </span>
                      </div>
                      <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                        {activeStage.body}{" "}
                        {activeStage.hasServicesLink && (
                          <Link
                            href="/services"
                            className="font-bold text-[#2563EB] dark:text-[#60A5FA] underline underline-offset-4 hover:text-[#1D4ED8]"
                          >
                            See what I offer
                          </Link>
                        )}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                );
              })()}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          6. CERTIFICATIONS & CONTINUOUS LEARNING
      ========================================================= */}
      <section id="certifications" className="py-16 sm:py-24 bg-white dark:bg-[#070D1A] border-b border-stone-200/80 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <SectionEyebrow>Professional development</SectionEyebrow>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0B1220] dark:text-white tracking-tight">
                Certifications &amp;{" "}
                <span className="text-[#2563EB] dark:text-[#2f97ee]">
                  Continuous Learning
                </span>
              </h2>
            </div>
            <p className="text-sm text-stone-600 dark:text-slate-300 max-w-md">
              Search changes constantly, so learning never stops. These are the courses and credentials I’ve completed, with more being added over time.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {CERTIFICATES.map((cert) => (
              <article
                key={cert.id}
                className="group flex flex-col rounded-2xl overflow-hidden bg-[#F8FAFC] dark:bg-[#0E1726] border border-stone-200/90 dark:border-white/10 shadow-xs hover:border-[#2563EB]/45 dark:hover:border-[#14B8A6]/45 hover:shadow-lg transition-all duration-300"
              >
                <button
                  type="button"
                  onClick={() => setSelectedCertificate(cert)}
                  aria-label={`Preview ${cert.title} certificate`}
                  className="relative w-full aspect-[16/11] bg-white dark:bg-[#070D1A] border-b border-stone-200/80 dark:border-white/10 overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                >
                  <Image
                    src={cert.image}
                    alt={`${cert.title} certificate awarded to Muskan Shekh by ${cert.issuer}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-contain p-3 sm:p-4 transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <div className="absolute inset-0 bg-stone-950/0 group-hover:bg-stone-950/15 dark:group-hover:bg-black/30 transition-colors duration-300 flex items-end justify-end p-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-white/95 dark:bg-[#0B1220]/95 text-stone-900 dark:text-white border border-stone-200 dark:border-white/15 shadow-sm opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300">
                      <ZoomIn className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#14B8A6]" />
                      View Full Size
                    </span>
                  </div>
                </button>

                <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/40 text-[#2563EB] dark:text-[#60A5FA] border border-blue-500/20">
                        <Award className="w-3 h-3" />
                        {cert.badge}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 dark:text-slate-400">
                        <Calendar className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#14B8A6]" />
                        {cert.issuedOn}
                      </span>
                    </div>

                    <h3 className="text-lg font-extrabold text-stone-950 dark:text-white">
                      {cert.title}
                    </h3>

                    <p className="text-xs font-bold uppercase tracking-wider text-[#0F766E] dark:text-[#14B8A6]">
                      Issued by {cert.issuer}
                    </p>

                    <p className="text-sm text-stone-600 dark:text-slate-300 leading-relaxed">
                      {cert.summary}
                    </p>
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setSelectedCertificate(cert)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-stone-300 dark:border-white/15 bg-white dark:bg-[#0B1220] text-xs font-bold text-stone-900 dark:text-white hover:border-[#2563EB] hover:text-[#2563EB] dark:hover:border-[#14B8A6] dark:hover:text-[#14B8A6] transition-colors cursor-pointer"
                    >
                      <ZoomIn className="w-3.5 h-3.5" />
                      <span>Inspect Certificate</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section >

      {/* =========================================================
          7. OUR PHILOSOPHY (INTERACTIVE DATA -> INSIGHTS -> ACTION -> GROWTH)
      ========================================================= */}
      <section id="philosophy" className="relative overflow-hidden py-16 sm:py-24 bg-[#F8FAFC] dark:bg-[#0B1220] text-[#0B1220] dark:text-white border-b border-slate-200/80 dark:border-white/10 transition-colors duration-300">
        <div
          className="pointer-events-none absolute top-6 left-1/2 -translate-x-1/2 w-[680px] h-[280px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.08)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(37,99,235,0.16)_0%,transparent_70%)]"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* <div className="text-center max-w-5xl mx-auto">
            <SectionEyebrow centered>Our philosophy</SectionEyebrow>
            <h2 className="text-[1.25rem] min-[400px]:text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-[#0B1220] dark:text-white whitespace-nowrap">
              Data <span className="text-slate-400 font-normal">→</span> Insights{" "}
              <span className="text-slate-400 font-normal">→</span> Action{" "}
              <span className="text-slate-400 font-normal">→</span>{" "}
              <span className="text-[#2563EB] dark:text-[#2f97ee]">
                Growth
              </span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              Every engagement follows the same chain of logic. Skip a link and the results stop being dependable.
            </p>
          </div> */}

          <div
            ref={philosophyRef}
            onMouseEnter={() => setPhilosophyPaused(true)}
            onMouseLeave={() => setPhilosophyPaused(false)}
            className="relative"
          >

            {/* Connected Metaball Circle Chain (Data -> Insights -> Action -> Growth) */}
            <div className="relative py-2 max-w-[880px] mx-auto" role="tablist" aria-label="Brand philosophy stages">
              {/* Unified Tangent Metaball SVG Backdrop (Desktop lg+) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 880 140"
                fill="none"
                className="pointer-events-none hidden lg:block w-full h-auto"
              >
                <defs>
                  <linearGradient id="philosophyBridge1" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#06E5FF" />
                    <stop offset="100%" stopColor="#0088FF" />
                  </linearGradient>
                  <linearGradient id="philosophyBridge2" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#0088FF" />
                    <stop offset="100%" stopColor="#B026FF" />
                  </linearGradient>
                  <linearGradient id="philosophyBridge3" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#B026FF" />
                    <stop offset="100%" stopColor="#FF2E63" />
                  </linearGradient>
                  <linearGradient id="philosophyRing0" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#06E5FF" />
                    <stop offset="100%" stopColor="#00B4D8" />
                  </linearGradient>
                  <linearGradient id="philosophyRing1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#0099FF" />
                    <stop offset="100%" stopColor="#1D4ED8" />
                  </linearGradient>
                  <linearGradient id="philosophyRing2" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#C026D3" />
                    <stop offset="100%" stopColor="#9333EA" />
                  </linearGradient>
                  <linearGradient id="philosophyRing3" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FB7185" />
                    <stop offset="100%" stopColor="#E11D48" />
                  </linearGradient>
                </defs>
                {/* Exact tangent concave liquid bridges between circles (R=64, cy=70, centers 110, 330, 550, 770) */}
                <path
                  d="M 154 23.5 C 198 46, 242 46, 286 23.5 L 286 116.5 C 242 94, 198 94, 154 116.5 Z"
                  fill="url(#philosophyBridge1)"
                />
                <path
                  d="M 374 23.5 C 418 46, 462 46, 506 23.5 L 506 116.5 C 462 94, 418 94, 374 116.5 Z"
                  fill="url(#philosophyBridge2)"
                />
                <path
                  d="M 594 23.5 C 638 46, 682 46, 726 23.5 L 726 116.5 C 682 94, 638 94, 594 116.5 Z"
                  fill="url(#philosophyBridge3)"
                />
                {/* 4 Outer Colored Circles */}
                <circle cx="110" cy="70" r="64" fill="url(#philosophyRing0)" />
                <circle cx="330" cy="70" r="64" fill="url(#philosophyRing1)" />
                <circle cx="550" cy="70" r="64" fill="url(#philosophyRing2)" />
                <circle cx="770" cy="70" r="64" fill="url(#philosophyRing3)" />
              </svg>

              {/* 4 Interactive White Discs + Labels Aligned Over the 4 Circles */}
              <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-4 lg:gap-x-0 lg:-mt-[118px] items-start">
                {PHILOSOPHY_STAGES.map((stage, idx) => {
                  const Icon = stage.icon;
                  const isActive = idx === activePhilosophyStep;
                  const ringStyles = [
                    {
                      gradient: "from-[#06E5FF] to-[#00B4D8]",
                      activeText: "text-[#0891B2] dark:text-[#22D3EE]",
                    },
                    {
                      gradient: "from-[#0099FF] to-[#1D4ED8]",
                      activeText: "text-[#0284C7] dark:text-[#38BDF8]",
                    },
                    {
                      gradient: "from-[#C026D3] to-[#9333EA]",
                      activeText: "text-[#9333EA] dark:text-[#C084FC]",
                    },
                    {
                      gradient: "from-[#FB7185] to-[#E11D48]",
                      activeText: "text-[#E11D48] dark:text-[#FB7185]",
                    },
                  ][idx % 4];

                  return (
                    <motion.button
                      key={stage.num}
                      type="button"
                      role="tab"
                      id={`tab-${stage.name.toLowerCase()}`}
                      aria-controls={`panel-${stage.name.toLowerCase()}`}
                      aria-selected={isActive}
                      onClick={() => {
                        setPhilosophyManual(true);
                        setActivePhilosophyStep(idx);
                      }}
                      whileHover={{ y: -3 }}
                      whileTap={{ scale: 0.97 }}
                      className="group relative flex flex-col items-center text-center px-2 cursor-pointer focus-visible:outline-none"
                    >
                      {/* Mobile/Tablet Gradient Ring + Desktop White Inner Disc */}
                      <div
                        className={`relative w-[112px] h-[112px] p-[14px] rounded-full bg-gradient-to-br ${ringStyles.gradient} lg:w-[94px] lg:h-[94px] lg:p-0 lg:bg-none flex items-center justify-center`}
                      >
                        {isActive && (
                          <motion.span
                            aria-hidden="true"
                            animate={{ scale: [1, 1.12, 1], opacity: [0.55, 0.15, 0.55] }}
                            transition={{ duration: 2.3, repeat: Infinity, ease: "easeInOut" }}
                            className={`pointer-events-none absolute inset-[-5px] rounded-full bg-gradient-to-br ${ringStyles.gradient} blur-xs`}
                          />
                        )}
                        <div
                          className={`relative z-10 w-full h-full rounded-full bg-white dark:bg-[#0E1726] shadow-[0_10px_24px_rgba(15,23,42,0.18)] dark:shadow-[0_10px_24px_rgba(2,6,23,0.65)] flex items-center justify-center transition-transform duration-300 ${isActive ? "scale-105" : "group-hover:scale-105"
                            }`}
                        >
                          <Icon
                            strokeWidth={1.75}
                            className={`w-6 h-6 sm:w-7 sm:h-7 transition-colors duration-200 ${isActive ? ringStyles.activeText : "text-[#0B1220] dark:text-white"
                              }`}
                          />
                        </div>
                      </div>

                      {/* Stage Title & Concise Subtitle */}
                      <h3
                        className={`mt-5 lg:mt-8 text-base sm:text-lg font-extrabold tracking-tight transition-colors ${isActive
                          ? ringStyles.activeText
                          : "text-[#0B1220] dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-[#38BDF8]"
                          }`}
                      >
                        {stage.name}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed max-w-[185px] line-clamp-2">
                        {stage.heading}
                      </p>
                      {isActive && (
                        <motion.span
                          layoutId="philosophy-active-underline"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                          className="mt-2.5 h-1 w-10 rounded-full bg-gradient-to-r from-[#06E5FF] via-[#B026FF] to-[#FF2E63]"
                        />
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Active Panel Readout */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStage.num}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                role="tabpanel"
                id={`panel-${currentStage.name.toLowerCase()}`}
                aria-labelledby={`tab-${currentStage.name.toLowerCase()}`}
                className="mt-8 pt-7 border-t border-slate-200 dark:border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
              >
                <div className="lg:col-span-7 space-y-3">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#0B1220] dark:text-white">
                    {currentStage.heading}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    {currentStage.desc}
                  </p>
                </div>
                <ul className="lg:col-span-5 flex flex-wrap gap-2">
                  {currentStage.signals.map((sig, sigIdx) => (
                    <motion.li
                      key={sig}
                      initial={{ opacity: 0, scale: 0.92, y: 6 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{
                        duration: 0.25,
                        delay: sigIdx * 0.045,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="px-3.5 py-2 rounded-lg border border-slate-200 dark:border-white/10 bg-[#F8FAFC] dark:bg-white/[0.04] text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200"
                    >
                      {sig}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* =========================================================
          8. OUR APPROACH (5-STAGE TIMELINE)
      ========================================================= */}
      <section id="approach" className="py-16 sm:py-24 bg-white dark:bg-[#070D1A] border-b border-slate-200/80 dark:border-white/10 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Sticky Left Heading */}
            <RevealBlock className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
              <SectionEyebrow>Our approach</SectionEyebrow>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0B1220] dark:text-white tracking-tight leading-[1.1]">
                Five stages.{" "}
                <span className="text-[#2563EB] dark:text-[#2f97ee]">
                  No guesswork
                </span>{" "}
                about what happens next.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                From the first conversation to ongoing optimisation, you always know where your project stands and why each step is happening.
              </p>
              <div className="pt-2">
                <Link
                  href="/how-we-work"
                  className="inline-flex items-center gap-2 font-bold text-sm text-[#2563EB] dark:text-[#60A5FA] border-b border-[#2563EB]/35 pb-0.5 hover:border-[#2563EB] transition-colors"
                >
                  <span>See how we work in detail</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </RevealBlock>

            {/* Right Timeline */}
            <ol ref={approachTimelineRef} className="lg:col-span-7 relative space-y-5">
              {/* Background Line */}
              <div
                className="hidden sm:block absolute left-[27px] top-7 bottom-7 w-0.5 bg-slate-200 dark:bg-white/10"
                aria-hidden="true"
              >
                <div
                  className="w-full h-full bg-gradient-to-b from-[#2563EB] to-[#14B8A6] origin-top transition-transform duration-150"
                  style={{ transform: `scaleY(${approachProgress})` }}
                />
              </div>

              {APPROACH_STEPS.map((step, idx) => {
                const isCurrent = idx === activeApproachIdx;
                const isPassed = idx < activeApproachIdx;
                return (
                  <motion.li
                    key={step.num}
                    data-approach-item
                    initial={{ opacity: 0, x: 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.5,
                      delay: idx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    onClick={() => setActiveApproachIdx(idx)}
                    className="relative grid grid-cols-1 sm:grid-cols-[56px_1fr] gap-4 sm:gap-6 items-start cursor-pointer"
                  >
                    <motion.span
                      animate={{ scale: isCurrent ? 1.08 : 1 }}
                      transition={{ type: "spring", stiffness: 320, damping: 24 }}
                      className={`relative z-10 w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center font-extrabold text-sm border transition-all duration-300 ${isCurrent
                        ? "bg-[#2563EB] text-white border-[#2563EB] shadow-[0_0_0_5px_rgba(37,99,235,0.18)]"
                        : isPassed
                          ? "bg-white dark:bg-[#0E1726] text-[#2563EB] dark:text-[#60A5FA] border-[#2563EB]/45"
                          : "bg-white dark:bg-[#0E1726] text-slate-500 dark:text-slate-400 border-slate-200 dark:border-white/15"
                        }`}
                    >
                      {isCurrent && (
                        <span
                          className="absolute inset-0 rounded-2xl border-2 border-[#2563EB]/40 animate-ping pointer-events-none"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10">{step.num}</span>
                    </motion.span>

                    <motion.div
                      whileHover={{ x: 4 }}
                      transition={{ type: "spring", stiffness: 340, damping: 26 }}
                      className={`rounded-2xl bg-[#F8FAFC] dark:bg-[#0E1726] border p-6 transition-all duration-300 ${isCurrent
                        ? "border-[#2563EB]/60 dark:border-[#14B8A6]/60 shadow-lg shadow-blue-900/10"
                        : "border-slate-200/90 dark:border-white/10 shadow-xs hover:border-[#2563EB]/40 dark:hover:border-[#14B8A6]/40"
                        }`}
                    >
                      <h3 className="text-lg sm:text-xl font-extrabold text-[#0B1220] dark:text-white">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {step.desc}
                      </p>
                      <p className="mt-4 pt-3 border-t border-dashed border-slate-200 dark:border-white/10 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                        <strong className="font-bold text-[#0B1220] dark:text-white">You get:</strong>{" "}
                        {step.outcome}
                      </p>
                    </motion.div>
                  </motion.li>
                );
              })}
            </ol>
          </div>
        </div>
      </section >

      {/* =========================================================
          9. WHAT MAKES US DIFFERENT
      ========================================================= */}
      <section id="difference" className="py-16 sm:py-24 bg-white dark:bg-[#0B1220] text-[#0B1220] dark:text-white border-b border-slate-200/80 dark:border-white/10 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div>
            <SectionEyebrow>What makes us different</SectionEyebrow>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0B1220] dark:text-white tracking-tight">
              Not more activity.{" "}
              <span className="text-[#2563EB] dark:text-[#2f97ee]">Better decisions.</span>
            </h2>
          </div>

          <div className="border-t border-slate-200 dark:border-white/10">
            <div className="hidden md:grid md:grid-cols-12 gap-6 py-4 text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-white/10">
              <span className="md:col-span-4">Principle</span>
              <span className="md:col-span-4">The common approach</span>
              <span className="md:col-span-4 text-[#0F766E] dark:text-[#14B8A6]">The MBSA approach</span>
            </div>

            {DIFFERENCE_ROWS.map((row) => (
              <div
                key={row.principle}
                className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 py-6 border-b border-slate-200/90 dark:border-white/10 items-center hover:bg-[#F8FAFC] dark:hover:bg-white/[0.03] px-2 sm:px-4 -mx-2 sm:-mx-4 rounded-xl transition-colors"
              >
                <h3 className="md:col-span-4 text-base sm:text-lg font-extrabold text-[#0B1220] dark:text-white">
                  {row.principle}
                </h3>
                <p className="md:col-span-4 text-sm text-slate-500 dark:text-slate-400 md:line-through md:decoration-slate-300 dark:md:decoration-slate-500">
                  <span className="md:hidden block text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-0.5">
                    Common approach
                  </span>
                  {row.common}
                </p>
                <p className="md:col-span-4 text-sm font-medium text-[#0B1220] dark:text-slate-100 flex items-start gap-2.5">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-teal-50 dark:bg-[#14B8A6]/15 border border-[#14B8A6]/40 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-[#0F766E] dark:text-[#14B8A6]" />
                  </span>
                  <span>
                    <span className="md:hidden block text-[10px] font-bold uppercase tracking-widest text-[#0F766E] dark:text-[#14B8A6] mb-0.5">
                      MBSA approach
                    </span>
                    {row.mbsa}
                  </span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section >

      {/* =========================================================
          10. OUR EXPERTISE
      ========================================================= */}
      <section id="expertise" className="py-16 sm:py-24 bg-[#F8FAFC] dark:bg-[#070D1A] border-b border-stone-200/80 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <SectionEyebrow>Our expertise</SectionEyebrow>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0B1220] dark:text-white tracking-tight">
                Six disciplines.{" "}
                <span className="text-[#2563EB] dark:text-[#2f97ee]">
                  One growth system.
                </span>
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs sm:text-sm font-bold shadow-md shadow-[#2563EB]/20 transition-all self-start sm:self-auto"
            >
              <span>View all 25 services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {/* Featured SEO & AI Search Card */}
            <Link
              href="/services?cat=seo-ai-search"
              className="group lg:row-span-2 relative flex flex-col justify-between rounded-2xl p-7 bg-gradient-to-br from-white via-[#EFF6FF]/75 to-white dark:from-[#0E1726] dark:via-[#111B2E] dark:to-[#0E1726] text-[#0B1220] dark:text-white border border-[#2563EB]/25 dark:border-[#14B8A6]/35 hover:border-[#2563EB] dark:hover:border-[#14B8A6] hover:-translate-y-1 transition-all duration-300 shadow-sm hover:shadow-xl overflow-hidden"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-white/[0.06] border border-blue-500/20 dark:border-white/15 flex items-center justify-center text-[#2563EB] dark:text-[#14B8A6]">
                    <Search className="w-6 h-6" />
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                    7 services
                  </span>
                </div>
                <h3 className="text-2xl font-black text-[#0B1220] dark:text-white">SEO &amp; AI Search</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Technical, local, e-commerce and international SEO, plus visibility in AI answers such as ChatGPT, Gemini and Google AI Overviews.
                </p>
                <ul className="flex flex-wrap gap-1.5 pt-2">
                  {SEO_AI_CHIPS.map((chip) => (
                    <li
                      key={chip}
                      className="text-xs px-2.5 py-1 rounded-md bg-white dark:bg-white/[0.06] border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 font-medium"
                    >
                      {chip}
                    </li>
                  ))}
                </ul>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#2563EB] dark:text-[#14B8A6] group-hover:translate-x-1.5 transition-transform">
                Explore discipline <ArrowRight className="w-4 h-4" />
              </span>
            </Link>

            {EXPERTISE_CARDS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group relative flex flex-col justify-between rounded-2xl p-6 sm:p-7 bg-white dark:bg-[#0E1726] border border-stone-200/90 dark:border-white/10 hover:border-[#2563EB]/50 dark:hover:border-[#14B8A6]/50 hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-500/20 flex items-center justify-center text-[#2563EB] dark:text-[#60A5FA]">
                        <Icon className="w-6 h-6" />
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-widest text-stone-500 dark:text-slate-400">
                        {item.count}
                      </span>
                    </div>
                    <h3 className="text-lg font-extrabold text-stone-950 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm text-stone-600 dark:text-slate-300 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-[#2563EB] dark:text-[#60A5FA] group-hover:translate-x-1.5 transition-transform">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              );
            })}

            {/* Wide Lead Generation Card */}
            <Link
              href="/services?cat=growth-solutions"
              className="group md:col-span-2 lg:col-span-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl p-6 sm:p-7 bg-white dark:bg-[#0E1726] border border-stone-200/90 dark:border-white/10 hover:border-[#2563EB]/50 dark:hover:border-[#14B8A6]/50 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <span className="w-12 h-12 rounded-xl bg-teal-50 dark:bg-teal-950/40 border border-teal-500/25 flex items-center justify-center text-[#0F766E] dark:text-[#14B8A6] shrink-0">
                  <Filter className="w-6 h-6" />
                </span>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#0F766E] dark:text-[#14B8A6]">
                    Growth Solutions
                  </span>
                  <h3 className="text-lg sm:text-xl font-extrabold text-stone-950 dark:text-white">
                    Lead Generation
                  </h3>
                  <p className="text-sm text-stone-600 dark:text-slate-300">
                    Full-funnel lead acquisition programmes that bring every discipline together around one goal: more qualified enquiries.
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2563EB] dark:text-[#60A5FA] group-hover:translate-x-1.5 transition-transform shrink-0">
                <span>View growth solutions</span>
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </div>
      </section >

      {/* =========================================================
          11. TECHNOLOGY & INNOVATION
      ========================================================= */}
      <section id="technology" className="relative overflow-hidden py-16 sm:py-24 bg-white dark:bg-[#0B1220] text-[#0B1220] dark:text-white border-b border-slate-200/80 dark:border-white/10 transition-colors duration-300">
        <div
          className="pointer-events-none absolute top-1/4 right-0 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.08)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(37,99,235,0.16)_0%,transparent_70%)]"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div>
                <SectionEyebrow>Technology and innovation</SectionEyebrow>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#0B1220] dark:text-white">
                  Built for the way{" "}
                  <span className="text-[#2563EB] dark:text-[#2f97ee]">
                    people search now.
                  </span>
                </h2>
                <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  Customers no longer only search on Google. They ask AI assistants, compare on maps and decide on mobile. We engineer your digital presence as a connected system, so every channel feeds clean data back into better decisions.
                </p>
              </div>

              <ul className="space-y-4">
                <li className="pl-5 border-l-2 border-[#14B8A6] text-sm text-slate-600 dark:text-slate-300">
                  <strong className="block font-bold text-[#0B1220] dark:text-white">AI search readiness.</strong>
                  Structured, clearly written content that search engines and AI assistants can understand, quote and recommend.
                </li>
                <li className="pl-5 border-l-2 border-[#14B8A6] text-sm text-slate-600 dark:text-slate-300">
                  <strong className="block font-bold text-[#0B1220] dark:text-white">Measurement you can trust.</strong>
                  Accurate tracking with GA4 and Tag Manager, so every report reflects reality.
                </li>
                <li className="pl-5 border-l-2 border-[#14B8A6] text-sm text-slate-600 dark:text-slate-300">
                  <strong className="block font-bold text-[#0B1220] dark:text-white">Modern, fast builds.</strong>
                  Websites on WordPress, Shopify and Next.js, built for speed and search from day one.
                </li>
              </ul>
            </div>

            {/* Living Strategy Ecosystem — Interactive Orbit Animation (Light & Dark Adaptive) */}
            <div className="lg:col-span-6">
              <figure className="rounded-3xl border border-slate-200 dark:border-white/10 bg-[#F8FAFC] dark:bg-[#070D1A] p-4 sm:p-5 shadow-xl shadow-blue-900/10 dark:shadow-black/50 transition-colors duration-300">
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-200 dark:border-white/10 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-600 dark:text-slate-400">
                  <span>Living Strategy Ecosystem</span>
                  <span className="inline-flex items-center gap-1.5 text-[#2563EB] dark:text-[#14B8A6]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#14B8A6] animate-pulse" />
                    Interactive Orbit
                  </span>
                </div>

                <div className="rounded-2xl bg-white dark:bg-[#0B1220] border border-slate-200/80 dark:border-white/10 p-2 sm:p-3 overflow-hidden">
                  <svg
                    viewBox="0 0 580 430"
                    className="w-full h-auto block select-none"
                    role="img"
                    aria-label="Living Strategy Ecosystem: interactive orbit connecting Search & AI, Measurement, Organic Growth, Automation, Paid Media, and Data Layer around the central MBSA Strategy core."
                  >
                    <defs>
                      <radialGradient id="livingOrbAura" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.65" />
                        <stop offset="55%" stopColor="#2563EB" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
                      </radialGradient>
                      <radialGradient id="livingSphereGrad" cx="38%" cy="32%" r="65%">
                        <stop offset="0%" stopColor="#7DD3FC" />
                        <stop offset="42%" stopColor="#0EA5E9" />
                        <stop offset="100%" stopColor="#1D4ED8" />
                      </radialGradient>
                      <linearGradient id="livingTraceGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#2563EB" />
                        <stop offset="50%" stopColor="#38BDF8" />
                        <stop offset="100%" stopColor="#14B8A6" />
                      </linearGradient>
                      <filter id="livingGlow" x="-30%" y="-30%" width="160%" height="160%">
                        <feGaussianBlur stdDeviation="4" result="blur" />
                        <feMerge>
                          <feMergeNode in="blur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                    </defs>

                    {/* Ambient Stage Glow */}
                    <ellipse cx="290" cy="225" rx="210" ry="110" fill="url(#livingOrbAura)" className="opacity-45 dark:opacity-75" />

                    {/* Perspective Concentric Orbit Rings */}
                    <g fill="none" transform="translate(290 225)">
                      <ellipse rx="210" ry="74" strokeWidth="1" strokeDasharray="3 6" className="stroke-[#2563EB]/25 dark:stroke-[#38BDF8]/25" />
                      <ellipse rx="164" ry="56" strokeWidth="1.4" strokeDasharray="18 8 4 8" className="stroke-[#0EA5E9]/40 dark:stroke-[#38BDF8]/45">
                        <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="40s" repeatCount="indefinite" />
                      </ellipse>
                      <ellipse rx="120" ry="40" strokeWidth="1.8" strokeDasharray="28 12" className="stroke-[#14B8A6]/55 dark:stroke-[#14B8A6]/65">
                        <animateTransform attributeName="transform" type="rotate" from="360" to="0" dur="28s" repeatCount="indefinite" />
                      </ellipse>
                      <ellipse rx="78" ry="25" strokeWidth="2" className="stroke-[#38BDF8]/65 dark:stroke-[#38BDF8]/75" />
                    </g>

                    {/* Circuit Traces Connecting Central Orb to 6 Floating Panels */}
                    {[
                      { d: "M290 225 C 235 205, 195 165, 145 112", idx: 0, dur: "2.8s" },
                      { d: "M290 225 C 350 205, 395 160, 442 108", idx: 1, dur: "3.2s" },
                      { d: "M290 225 C 220 240, 175 268, 128 296", idx: 2, dur: "3.0s" },
                      { d: "M290 225 C 365 240, 415 262, 468 272", idx: 3, dur: "3.4s" },
                      { d: "M290 225 C 260 278, 232 325, 200 364", idx: 4, dur: "2.7s" },
                      { d: "M290 225 C 325 276, 360 322, 392 358", idx: 5, dur: "3.1s" },
                    ].map((trace) => {
                      const isHot = activeEcoIdx === trace.idx;
                      return (
                        <g key={trace.idx} fill="none">
                          <path
                            id={`livingTrace${trace.idx}`}
                            d={trace.d}
                            stroke="url(#livingTraceGrad)"
                            strokeWidth={isHot ? "2.6" : "1.5"}
                            strokeOpacity={isHot ? "0.95" : "0.45"}
                            className="transition-all duration-300"
                          />
                          <circle r={isHot ? "4" : "2.8"} fill="#38BDF8" filter="url(#livingGlow)">
                            <animateMotion dur={trace.dur} repeatCount="indefinite">
                              <mpath href={`#livingTrace${trace.idx}`} />
                            </animateMotion>
                          </circle>
                        </g>
                      );
                    })}

                    {/* Central Luminous Network Orb */}
                    <g transform="translate(290 212)">
                      <circle cx="0" cy="0" r="64" fill="url(#livingOrbAura)" />
                      <circle cx="0" cy="0" r="46" fill="url(#livingSphereGrad)" filter="url(#livingGlow)" />
                      {/* Internal Wireframe Network Mesh */}
                      <g stroke="rgba(255,255,255,0.45)" strokeWidth="0.9" fill="none">
                        <ellipse rx="45" ry="18" />
                        <ellipse rx="18" ry="45" />
                        <path d="M-32 -20 L8 -28 L34 -10 L14 26 L-26 22 Z" />
                        <path d="M-32 -20 L14 26 M8 -28 L-26 22" />
                      </g>
                      <g fill="#FFFFFF">
                        <circle cx="-32" cy="-20" r="2.2" />
                        <circle cx="8" cy="-28" r="2.2" />
                        <circle cx="34" cy="-10" r="2.2" />
                        <circle cx="14" cy="26" r="2.2" />
                        <circle cx="-26" cy="22" r="2.2" />
                        <circle cx="-2" cy="0" r="2.6" />
                      </g>
                      <rect x="-34" y="52" width="68" height="20" rx="10" className="fill-[#0B1220] dark:fill-[#0E1726]" stroke="#38BDF8" strokeWidth="1" />
                      <text x="0" y="65" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="800" letterSpacing="1.2">
                        STRATEGY
                      </text>
                    </g>

                    {/* 1. Top-Left Card: Search & AI (Speech Bubble Icon) */}
                    <g
                      transform="translate(52 38)"
                      className="cursor-pointer"
                      onMouseEnter={() => setActiveEcoIdx(0)}
                      onClick={() => setActiveEcoIdx(0)}
                    >
                      <rect
                        width="136"
                        height="84"
                        rx="12"
                        className="fill-white dark:fill-[#0E1726] transition-colors"
                        stroke={activeEcoIdx === 0 ? "#2563EB" : "#38BDF8"}
                        strokeOpacity={activeEcoIdx === 0 ? "1" : "0.4"}
                        strokeWidth={activeEcoIdx === 0 ? "2" : "1.2"}
                      />
                      <rect x="14" y="16" width="52" height="36" rx="8" fill="#0EA5E9" />
                      <path d="M24 52 L20 60 L34 52 Z" fill="#0EA5E9" />
                      <circle cx="30" cy="34" r="2.5" fill="#FFFFFF" />
                      <circle cx="40" cy="34" r="2.5" fill="#FFFFFF" />
                      <circle cx="50" cy="34" r="2.5" fill="#FFFFFF" />
                      <rect x="78" y="20" width="42" height="6" rx="3" className="fill-slate-200 dark:fill-white/15" />
                      <rect x="78" y="32" width="32" height="5" rx="2.5" className="fill-[#2563EB]/30 dark:fill-[#38BDF8]/30" />
                      <text x="14" y="73" className="fill-[#0B1220] dark:fill-white" fontSize="10" fontWeight="800">
                        Search &amp; AI
                      </text>
                    </g>

                    {/* 2. Top-Right Card: Measurement (Pie Chart Icon) */}
                    <g
                      transform="translate(388 34)"
                      className="cursor-pointer"
                      onMouseEnter={() => setActiveEcoIdx(1)}
                      onClick={() => setActiveEcoIdx(1)}
                    >
                      <rect
                        width="142"
                        height="84"
                        rx="12"
                        className="fill-white dark:fill-[#0E1726] transition-colors"
                        stroke={activeEcoIdx === 1 ? "#2563EB" : "#38BDF8"}
                        strokeOpacity={activeEcoIdx === 1 ? "1" : "0.4"}
                        strokeWidth={activeEcoIdx === 1 ? "2" : "1.2"}
                      />
                      <rect x="14" y="18" width="46" height="5" rx="2.5" className="fill-slate-300 dark:fill-white/20" />
                      <rect x="14" y="29" width="34" height="5" rx="2.5" className="fill-[#2563EB]" />
                      <rect x="14" y="40" width="40" height="5" rx="2.5" className="fill-[#14B8A6]" />
                      {/* Pie Chart */}
                      <circle cx="106" cy="36" r="20" fill="#2563EB" />
                      <path d="M106 36 L106 16 A20 20 0 0 1 124 44 Z" fill="#38BDF8" />
                      <path d="M106 36 L124 44 A20 20 0 0 1 92 50 Z" fill="#14B8A6" />
                      <text x="14" y="73" className="fill-[#0B1220] dark:fill-white" fontSize="10" fontWeight="800">
                        Measurement
                      </text>
                    </g>

                    {/* 3. Mid-Left Card: Organic Growth (Rising Bar Chart) */}
                    <g
                      transform="translate(18 242)"
                      className="cursor-pointer"
                      onMouseEnter={() => setActiveEcoIdx(2)}
                      onClick={() => setActiveEcoIdx(2)}
                    >
                      <rect
                        width="138"
                        height="86"
                        rx="12"
                        className="fill-white dark:fill-[#0E1726] transition-colors"
                        stroke={activeEcoIdx === 2 ? "#2563EB" : "#38BDF8"}
                        strokeOpacity={activeEcoIdx === 2 ? "1" : "0.4"}
                        strokeWidth={activeEcoIdx === 2 ? "2" : "1.2"}
                      />
                      <rect x="18" y="42" width="10" height="16" rx="2" fill="#2563EB" fillOpacity="0.65" />
                      <rect x="34" y="34" width="10" height="24" rx="2" fill="#2563EB" fillOpacity="0.85" />
                      <rect x="50" y="26" width="10" height="32" rx="2" fill="#0EA5E9" />
                      <rect x="66" y="18" width="10" height="40" rx="2" fill="#14B8A6" />
                      <rect x="82" y="12" width="10" height="46" rx="2" fill="#38BDF8" />
                      <path d="M18 36 L44 26 L70 16 L98 10" fill="none" stroke="#14B8A6" strokeWidth="1.8" strokeLinecap="round" />
                      <text x="18" y="75" className="fill-[#0B1220] dark:fill-white" fontSize="10" fontWeight="800">
                        Organic Growth
                      </text>
                    </g>

                    {/* 4. Mid-Right Card: Automation (Gear Icon) */}
                    <g
                      transform="translate(422 224)"
                      className="cursor-pointer"
                      onMouseEnter={() => setActiveEcoIdx(3)}
                      onClick={() => setActiveEcoIdx(3)}
                    >
                      <rect
                        width="138"
                        height="86"
                        rx="12"
                        className="fill-white dark:fill-[#0E1726] transition-colors"
                        stroke={activeEcoIdx === 3 ? "#2563EB" : "#38BDF8"}
                        strokeOpacity={activeEcoIdx === 3 ? "1" : "0.4"}
                        strokeWidth={activeEcoIdx === 3 ? "2" : "1.2"}
                      />
                      <g transform="translate(42 36)">
                        <circle r="15" fill="none" stroke="#0EA5E9" strokeWidth="6" strokeDasharray="6 4">
                          <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="14s" repeatCount="indefinite" />
                        </circle>
                        <circle r="8" className="fill-white dark:fill-[#0E1726]" stroke="#14B8A6" strokeWidth="2" />
                      </g>
                      <rect x="76" y="22" width="44" height="6" rx="3" className="fill-[#2563EB]/30 dark:fill-[#38BDF8]/30" />
                      <rect x="76" y="34" width="32" height="5" rx="2.5" className="fill-slate-200 dark:fill-white/15" />
                      <circle cx="80" cy="48" r="2.5" fill="#14B8A6" />
                      <circle cx="90" cy="48" r="2.5" fill="#0EA5E9" />
                      <circle cx="100" cy="48" r="2.5" fill="#2563EB" />
                      <text x="16" y="75" className="fill-[#0B1220] dark:fill-white" fontSize="10" fontWeight="800">
                        Automation
                      </text>
                    </g>

                    {/* 5. Bottom-Left Card: Paid Media (Envelope / Lead Icon) */}
                    <g
                      transform="translate(128 338)"
                      className="cursor-pointer"
                      onMouseEnter={() => setActiveEcoIdx(4)}
                      onClick={() => setActiveEcoIdx(4)}
                    >
                      <rect
                        width="132"
                        height="78"
                        rx="12"
                        className="fill-white dark:fill-[#0E1726] transition-colors"
                        stroke={activeEcoIdx === 4 ? "#2563EB" : "#38BDF8"}
                        strokeOpacity={activeEcoIdx === 4 ? "1" : "0.4"}
                        strokeWidth={activeEcoIdx === 4 ? "2" : "1.2"}
                      />
                      <rect x="20" y="15" width="48" height="32" rx="6" fill="#2563EB" fillOpacity="0.18" stroke="#2563EB" strokeWidth="1.5" />
                      <path d="M22 18 L44 33 L66 18" fill="none" stroke="#0EA5E9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      <circle cx="68" cy="15" r="5" fill="#14B8A6" />
                      <text x="20" y="65" className="fill-[#0B1220] dark:fill-white" fontSize="10" fontWeight="800">
                        Paid Media
                      </text>
                    </g>

                    {/* 6. Bottom-Right Card: Data Layer (Database Stack) */}
                    <g
                      transform="translate(332 332)"
                      className="cursor-pointer"
                      onMouseEnter={() => setActiveEcoIdx(5)}
                      onClick={() => setActiveEcoIdx(5)}
                    >
                      <rect
                        width="132"
                        height="78"
                        rx="12"
                        className="fill-white dark:fill-[#0E1726] transition-colors"
                        stroke={activeEcoIdx === 5 ? "#2563EB" : "#38BDF8"}
                        strokeOpacity={activeEcoIdx === 5 ? "1" : "0.4"}
                        strokeWidth={activeEcoIdx === 5 ? "2" : "1.2"}
                      />
                      <g transform="translate(46 22)">
                        <path d="M-18 0 v20 c0 5 36 5 36 0 v-20" fill="#2563EB" fillOpacity="0.22" stroke="#0EA5E9" strokeWidth="1.5" />
                        <ellipse cx="0" cy="0" rx="18" ry="6" fill="#38BDF8" fillOpacity="0.85" />
                        <path d="M-18 10 c0 5 36 5 36 0" fill="none" stroke="#14B8A6" strokeWidth="1.5" />
                      </g>
                      <text x="18" y="65" className="fill-[#0B1220] dark:fill-white" fontSize="10" fontWeight="800">
                        Data Layer
                      </text>
                    </g>
                  </svg>
                </div>

                {/* Interactive Active Node Readout */}
                <div className="mt-3 rounded-xl bg-white dark:bg-[#0E1726] border border-slate-200 dark:border-white/10 px-4 py-2.5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-2 h-2 rounded-full bg-[#14B8A6] shrink-0" />
                    <p className="text-xs text-slate-600 dark:text-slate-300 truncate">
                      <strong className="font-bold text-[#0B1220] dark:text-white">
                        {ECOSYSTEM_MODULES[activeEcoIdx].label}:
                      </strong>{" "}
                      {ECOSYSTEM_MODULES[activeEcoIdx].detail}
                    </p>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-[#2563EB] dark:text-[#14B8A6] shrink-0">
                    0{activeEcoIdx + 1}/06
                  </span>
                </div>
              </figure>
            </div>
          </div>

          {/* Everyday Toolkit */}
          <div className="pt-8 border-t border-slate-200 dark:border-white/10 grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
            <p className="md:col-span-3 text-xs font-bold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400 pt-1.5">
              Tools we work with every day
            </p>
            <ul className="md:col-span-9 flex flex-wrap gap-2">
              {EVERYDAY_TOOLS.map((tool) => (
                <li
                  key={tool}
                  className="px-3.5 py-2 rounded-lg border border-slate-200 dark:border-white/15 bg-[#F8FAFC] dark:bg-white/[0.03] text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 hover:border-[#2563EB]/50 dark:hover:border-[#14B8A6]/60 hover:text-[#2563EB] dark:hover:text-white transition-colors"
                >
                  {tool}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section >

      {/* =========================================================
          12. MISSION, VISION & PRINCIPLES
      ========================================================= */}
      <section id="mission" className="py-16 sm:py-24 bg-white dark:bg-[#070D1A] border-b border-stone-200/80 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <h2 className="sr-only">Our mission and vision</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 border-y border-slate-200 dark:border-white/10">
            <article className="py-8 md:py-10 md:pr-10">
              <SectionEyebrow>Our mission</SectionEyebrow>
              <p className="text-lg sm:text-xl lg:text-2xl font-bold text-[#0B1220] dark:text-white leading-snug">
                To help businesses make clearer digital decisions, then act on them,{" "}
                <span className="text-[#2563EB] dark:text-[#2f97ee]">
                  with search, technology and data working as one system
                </span>{" "}
                and progress measured in enquiries and sales.
              </p>
            </article>
            <article className="py-8 md:py-10 md:pl-10 border-t md:border-t-0 md:border-l border-slate-200 dark:border-white/10">
              <SectionEyebrow>Our vision</SectionEyebrow>
              <p className="text-lg sm:text-xl lg:text-2xl font-bold text-[#0B1220] dark:text-white leading-snug">
                To be the partner growing businesses rely on to{" "}
                <span className="text-[#2563EB] dark:text-[#2f97ee]">
                  connect strategy, technology and measurable progress
                </span>
                , from London to Vadodara and beyond.
              </p>
            </article>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-3 md:pt-3.5">
              <h3 className="text-lg font-extrabold text-[#0B1220] dark:text-white">
                The principles we work by
              </h3>
            </div>
            <ol className="md:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 border-t border-slate-200 dark:border-white/10">
              {PRINCIPLES.map((p) => (
                <li
                  key={p.num}
                  className="flex items-baseline gap-3 py-4 border-b border-slate-200 dark:border-white/10 text-sm sm:text-base font-bold text-[#0B1220] dark:text-white transition-colors hover:text-[#2563EB] dark:hover:text-[#60A5FA]"
                >
                  <span className="text-xs font-mono font-bold text-[#2563EB] dark:text-[#14B8A6]">
                    {p.num}
                  </span>
                  <span>{p.title}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* =========================================================
          13. FAQ (AEO)
      ========================================================= */}
      <section id="faq" className="py-16 sm:py-24 bg-[#F8FAFC] dark:bg-[#0B1220] border-b border-stone-200/80 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <SectionEyebrow>Quick answers</SectionEyebrow>
              <h2 className="text-3xl sm:text-4xl font-black text-[#0B1220] dark:text-white tracking-tight">
                About MBSA Digital,{" "}
                <span className="text-[#2563EB] dark:text-[#2f97ee]">in brief.</span>
              </h2>
            </div>

            <div className="lg:col-span-8 border-t border-stone-200 dark:border-white/10">
              {ABOUT_FAQS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={item.q} className="border-b border-stone-200 dark:border-white/10">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                    >
                      <h3 className="text-base sm:text-lg font-bold text-stone-950 dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] transition-colors">
                        {item.q}
                      </h3>
                      <span
                        className={`w-8 h-8 rounded-lg border border-stone-200 dark:border-white/15 bg-white dark:bg-[#0E1726] flex items-center justify-center shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180 border-[#2563EB] text-[#2563EB]" : "text-stone-600 dark:text-slate-300"
                          }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="pb-5 pr-10 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                            <p>
                              {item.a}{" "}
                              {item.linkHref && item.linkLabel && (
                                <Link
                                  href={item.linkHref}
                                  className="font-bold text-[#2563EB] dark:text-[#60A5FA] underline underline-offset-4"
                                >
                                  {item.linkLabel}
                                </Link>
                              )}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section >

      {/* =========================================================
          14. FINAL CTA
      ========================================================= */}
      <section id="contact-cta" className="relative overflow-hidden py-20 sm:py-28 bg-white dark:bg-[#070D1A] text-[#0B1220] dark:text-white text-center transition-colors duration-300">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[340px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.09)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(20,184,166,0.18)_0%,transparent_70%)]" />
          <div
            className="absolute inset-0 opacity-[0.035] dark:opacity-[0.04]"
            style={{
              backgroundImage: "radial-gradient(#2563EB 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <SectionEyebrow centered>Let’s talk growth</SectionEyebrow>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#0B1220] dark:text-white leading-[1.06]">
            Your next stage of digital growth{" "}
            <span className="text-[#2563EB] dark:text-[#2f97ee]">
              starts here.
            </span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl mx-auto">
            Let’s bring clarity to your challenges, identify the right opportunities and turn your digital goals into meaningful action.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-bold shadow-lg shadow-[#2563EB]/25 transition-all"
            >
              <span>Start a Conversation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/services"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#F8FAFC] dark:bg-white/[0.04] hover:bg-slate-100 dark:hover:bg-white/[0.08] text-[#0B1220] dark:text-white text-sm font-semibold border border-slate-200 dark:border-white/20 hover:border-[#2563EB] dark:hover:border-[#14B8A6] transition-all"
            >
              <span>Explore Our Services</span>
            </Link>
          </div>

          <ul className="pt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            <li>
              <a
                href="mailto:mbsadigitalsolutions@gmail.com"
                className="inline-flex items-center gap-1.5 hover:text-[#2563EB] dark:hover:text-[#14B8A6] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#14B8A6]" />
                mbsadigitalsolutions@gmail.com
              </a>
            </li>
            <li>
              <a
                href="tel:+447393107859"
                className="inline-flex items-center gap-1.5 hover:text-[#2563EB] dark:hover:text-[#14B8A6] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#14B8A6]" />
                UK +44 7393 107859
              </a>
            </li>
            <li>
              <a
                href="tel:+919574696932"
                className="inline-flex items-center gap-1.5 hover:text-[#2563EB] dark:hover:text-[#14B8A6] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#14B8A6]" />
                India +91 95746 96932
              </a>
            </li>
          </ul>
        </div>
      </section >

      {/* Fullscreen Certificate Lightbox Modal */}
      <AnimatePresence>
        {
          selectedCertificate && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCertificate(null)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6"
              role="dialog"
              aria-modal="true"
              aria-label={selectedCertificate.title}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-4xl rounded-2xl bg-white dark:bg-[#0B1220] border border-stone-200 dark:border-white/15 shadow-2xl overflow-hidden"
              >
                <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-stone-200 dark:border-white/10">
                  <div>
                    <h3 className="text-sm sm:text-base font-black text-stone-950 dark:text-white">
                      {selectedCertificate.title}
                    </h3>
                    <p className="text-xs text-stone-500 dark:text-slate-400">
                      {selectedCertificate.issuer} • Issued {selectedCertificate.issuedOn}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedCertificate(null)}
                    aria-label="Close certificate preview"
                    className="p-2 rounded-full bg-stone-100 hover:bg-stone-200 dark:bg-white/10 dark:hover:bg-white/20 text-stone-700 dark:text-stone-200 transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="relative w-full aspect-[16/11] bg-stone-50 dark:bg-[#070D1A]">
                  <Image
                    src={selectedCertificate.image}
                    alt={selectedCertificate.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 896px"
                    className="object-contain p-3 sm:p-5"
                  />
                </div>
              </motion.div>
            </motion.div>
          )
        }
      </AnimatePresence >
    </div >
  );
}
