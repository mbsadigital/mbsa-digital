import React from "react";
import dynamic from "next/dynamic";
import Hero from "@/components/Hero";
import Banner from "@/components/Banner";
import {
  LazySection,
  RevealSection,
  ScrollProgressBar,
  ScrollToTopButton,
  SectionLoader,
} from "@/components/HomeChrome";
import { getHomeGraphJsonLd } from "@/lib/seo";

// Code-split below-the-fold sections with lightweight lazy loaders
const Industries = dynamic(() => import("@/components/Industries"), { loading: () => <SectionLoader minHeight={480} /> });
const Services = dynamic(() => import("@/components/Services"), { loading: () => <SectionLoader minHeight={520} /> });
const Projects = dynamic(() => import("@/components/Projects"), { loading: () => <SectionLoader minHeight={520} /> });
const Gsc = dynamic(() => import("@/components/Gsc"), { loading: () => <SectionLoader minHeight={520} /> });
const About = dynamic(() => import("@/components/About"), { loading: () => <SectionLoader minHeight={480} /> });
const Skills = dynamic(() => import("@/components/Skills"), { loading: () => <SectionLoader minHeight={480} /> });
const Testimonials = dynamic(() => import("@/components/Testimonials"), { loading: () => <SectionLoader minHeight={440} /> });
const Blog = dynamic(() => import("@/components/Blog"), { loading: () => <SectionLoader minHeight={480} /> });
const Faq = dynamic(() => import("@/components/Faq"), { loading: () => <SectionLoader minHeight={420} /> });
const Contact = dynamic(() => import("@/components/Contact"), { loading: () => <SectionLoader minHeight={520} /> });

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

          {/* 4. Featured Work / Projects (Lazy mounted on scroll) */}
          <LazySection minHeight={520}>
            <RevealSection>
              <Projects />
            </RevealSection>
          </LazySection>

          {/* 5. Live Google Search Console & Analytics Showcase */}
          <LazySection minHeight={520}>
            <RevealSection>
              <Gsc />
            </RevealSection>
          </LazySection>

          {/* 6. About Profile Dossier */}
          <LazySection minHeight={480}>
            <RevealSection>
              <About />
            </RevealSection>
          </LazySection>

          {/* 7. Tools Stack / Skills */}
          <LazySection minHeight={480}>
            <RevealSection>
              <Skills />
            </RevealSection>
          </LazySection>

          {/* 8. Client Testimonials & Endorsements */}
          <LazySection minHeight={440}>
            <RevealSection>
              <Testimonials />
            </RevealSection>
          </LazySection>

          <LazySection minHeight={480}>
            <RevealSection>
              <Industries />
            </RevealSection>
          </LazySection>

          {/* 9. Blog Articles Section */}
          <LazySection minHeight={480}>
            <RevealSection>
              <Blog />
            </RevealSection>
          </LazySection>

          {/* 10. Frequently Asked Questions (FAQ) Section */}
          <LazySection minHeight={420}>
            <RevealSection>
              <Faq />
            </RevealSection>
          </LazySection>

          {/* 11. Pre-Footer CTA Banner & Contact Form */}
          <LazySection minHeight={520}>
            <RevealSection>
              <Contact />
            </RevealSection>
          </LazySection>
        </main>
      </div>

      {/* Floating Scroll To Top Button with In-View & Progress */}
      <ScrollToTopButton />
    </div>
  );
}
