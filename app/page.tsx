"use client";

import dynamic from "next/dynamic";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { TopBar } from "@/components/layout/TopBar";
import { ClientOverlays } from "@/components/layout/ClientOverlays";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

import { Pain } from "@/components/sections/Pain";
import { Founder } from "@/components/sections/Founder";

// Dynamically import heavy below-the-fold components with SSR disabled for optimal loading
const WhyVibe44 = dynamic(
  () => import("@/components/sections/WhyVibe44").then((m) => m.WhyVibe44),
  { ssr: false },
);
const WhatItIs = dynamic(
  () => import("@/components/sections/WhatItIs").then((m) => m.WhatItIs),
  { ssr: false },
);
const ROI = dynamic(
  () => import("@/components/sections/ROI").then((m) => m.ROI),
  { ssr: false },
);
const HowItWorks = dynamic(
  () => import("@/components/sections/HowItWorks").then((m) => m.HowItWorks),
  { ssr: false },
);
const Pricing = dynamic(
  () => import("@/components/sections/Pricing").then((m) => m.Pricing),
  { ssr: false },
);
const WhoItsFor = dynamic(
  () => import("@/components/sections/WhoItsFor").then((m) => m.WhoItsFor),
  { ssr: false },
);
const Features = dynamic(
  () => import("@/components/sections/Features").then((m) => m.Features),
  { ssr: false },
);
const Comparison = dynamic(
  () => import("@/components/sections/Comparison").then((m) => m.Comparison),
  { ssr: false },
);
const FAQ = dynamic(
  () => import("@/components/sections/FAQ").then((m) => m.FAQ),
  { ssr: false },
);
const FooterCta = dynamic(
  () => import("@/components/sections/FooterCta").then((m) => m.FooterCta),
  { ssr: false },
);
const LogoMarquee = dynamic(
  () => import("@/components/sections/LogoMarquee").then((m) => m.LogoMarquee),
  { ssr: false },
);

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Vibe44",
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "USD",
      lowPrice: "287",
      highPrice: "1187",
      offerCount: "3",
    },
    description:
      "The 100% agent-native Next.js SaaS/AaaS Boilerplate. Ship your AI SaaS in days, not months.",
  };

  return (
    <main className="min-h-screen relative overflow-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ClientOverlays />
      {/* Atmospheric background gradients - Optimized for GPU */}
      <div className="fixed inset-0 z-[-1] pointer-events-none contain-strict">
        <div
          className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-900/10 blur-[80px]"
          style={{ transform: "translateZ(0)" }}
        />
        <div
          className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-violet-900/5 blur-[80px]"
          style={{ transform: "translateZ(0)" }}
        />
        <div
          className="absolute top-[40%] left-[60%] w-[30%] h-[30%] rounded-full bg-cyan-900/5 blur-[80px]"
          style={{ transform: "translateZ(0)" }}
        />
      </div>

      <TopBar />
      <Header />
      <Hero />

      <SectionWrapper id="pain-point">
        <Pain />
      </SectionWrapper>

      <SectionWrapper id="why-vibe44">
        <WhyVibe44 />
      </SectionWrapper>

      <SectionWrapper id="what-it-is">
        <WhatItIs />
      </SectionWrapper>

      <SectionWrapper id="roi">
        <ROI />
      </SectionWrapper>

      <SectionWrapper id="how-it-works">
        <HowItWorks />
      </SectionWrapper>

      <SectionWrapper id="pricing">
        <Pricing />
      </SectionWrapper>

      <SectionWrapper id="who-its-for">
        <WhoItsFor />
      </SectionWrapper>

      <SectionWrapper id="features">
        <Features />
      </SectionWrapper>

      <SectionWrapper id="comparison">
        <Comparison />
      </SectionWrapper>

      <SectionWrapper id="faq">
        <FAQ />
      </SectionWrapper>

      <SectionWrapper>
        <Founder />
      </SectionWrapper>

      <FooterCta />

      <LogoMarquee />

      <Footer />
    </main>
  );
}
