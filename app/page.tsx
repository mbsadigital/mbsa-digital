import React from "react";
import dynamic from "next/dynamic";
import Hero from "@/components/Hero";
import Banner from "@/components/Banner";
import {
  RevealSection,
  ScrollProgressBar,
  ScrollToTopButton,
} from "@/components/HomeChrome";
import { getHomeGraphJsonLd } from "@/lib/seo";

// Code-split below-the-fold sections to maximize LCP and minimize initial JS execution
const Industries = dynamic(() => import("@/components/Industries"));
const Services = dynamic(() => import("@/components/Services"));
const Projects = dynamic(() => import("@/components/Projects"));
const Gsc = dynamic(() => import("@/components/Gsc"));
const About = dynamic(() => import("@/components/About"));
const Skills = dynamic(() => import("@/components/Skills"));
const Testimonials = dynamic(() => import("@/components/Testimonials"));
const Blog = dynamic(() => import("@/components/Blog"));
const Faq = dynamic(() => import("@/components/Faq"));
const Contact = dynamic(() => import("@/components/Contact"));

export default function Home() {
  const homeGraphJsonLd = getHomeGraphJsonLd();

  return (
    <div className="min-h-screen bg-white dark:bg-[#0B1220] text-stone-900 dark:text-stone-100 flex flex-col transition-colors duration-500 relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeGraphJsonLd) }}
      />
      {/* Top Global Scroll Progress Bar (Hardware-accelerated Framer Motion transform) */}
      <ScrollProgressBar />

      {/* Main Website Content Container */}
      <div className="flex-1 flex flex-col">
        <main className="flex-1 flex flex-col">
          {/* 1. Hero Section (Rendered immediately for optimal LCP & Core Web Vitals) */}
          <Hero />

          {/* 2. Tool Stack Marquee Ribbon (Preloaded without chunk pop-in layout shift) */}
          <Banner />

          {/* 3. Services / What I Do with Motion inView */}
          <RevealSection>
            <Services />
          </RevealSection>

          {/* 4. Featured Work / Projects with Motion inView */}
          <RevealSection>
            <Projects />
          </RevealSection>

          {/* 5. Live Google Search Console & Analytics Showcase */}
          <RevealSection>
            <Gsc />
          </RevealSection>

          {/* 6. About Profile Dossier with Motion inView */}
          <RevealSection>
            <About />
          </RevealSection>

          {/* 7. Tools Stack / Skills with Motion inView */}
          <RevealSection>
            <Skills />
          </RevealSection>

          {/* 8. Client Testimonials & Endorsements */}
          <RevealSection>
            <Testimonials />
          </RevealSection>

          <RevealSection>
            <Industries />
          </RevealSection>

          {/* 9. Blog Articles Section with Motion inView */}
          <RevealSection>
            <Blog />
          </RevealSection>

          {/* 10. Frequently Asked Questions (FAQ) Section with Motion inView */}
          <RevealSection>
            <Faq />
          </RevealSection>

          {/* 11. Pre-Footer CTA Banner & Contact Drawer with Motion inView */}
          <RevealSection>
            <Contact />
          </RevealSection>
        </main>
      </div>

      {/* Floating Scroll To Top Button with In-View & Progress */}
      <ScrollToTopButton />
    </div>
  );
}
