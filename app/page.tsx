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
  const softwareJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Vibe44",
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Any (macOS, Linux, Windows)",
    url: "https://vibe44.com",
    image: "https://vibe44.com/og.webp",
    screenshot: "https://vibe44.com/og.webp",
    description:
      "The 100% agent-native Next.js SaaS/AaaS Boilerplate. Ship your AI SaaS in days, not months.",
    author: {
      "@type": "Person",
      name: "Alap Putatunda",
      url: "https://scalewithalap.com",
    },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "USD",
      lowPrice: "197",
      highPrice: "997",
      offerCount: "3",
      offers: [
        {
          "@type": "Offer",
          name: "Starter License",
          price: "197",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
          url: "https://vibe44.com#pricing",
        },
        {
          "@type": "Offer",
          name: "Growth License",
          price: "497",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
          url: "https://vibe44.com#pricing",
        },
        {
          "@type": "Offer",
          name: "Agency License",
          price: "997",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
          url: "https://vibe44.com#pricing",
        },
      ],
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What exactly is Vibe44?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It is a production-ready Next.js SaaS boilerplate that skips the boring setup. Pre-built with authentication, payments, multi-tenancy, and a premium UI kit so you can go from idea to deployed in hours.",
        },
      },
      {
        "@type": "Question",
        name: "Is this just another generic boilerplate?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Vibe44 is the first boilerplate engineered specifically for the AI era. It is agent-native—meaning the codebase is structured so AI coding agents (Cursor, Claude Code, Antigravity, Codex, Copilot) understand it instantly, eliminating AI hallucinations.",
        },
      },
      {
        "@type": "Question",
        name: "Does Vibe44 offer an MCP server for its documentation?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Vibe44 offers a live Model Context Protocol (MCP) server at https://vibe44.com/mcp, allowing AI coding assistants to query Vibe44's documentation library directly in real time.",
        },
      },
      {
        "@type": "Question",
        name: "Is it a subscription or one-time payment?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "100% one-time payment. No hidden fees or recurring subscriptions. You pay once and own the launch engine forever.",
        },
      },
      {
        "@type": "Question",
        name: "How many projects can I build with one license?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Unlimited. Build your main startup, side projects, or client work. One license gives you the freedom to launch unlimited commercial projects.",
        },
      },
    ],
  };

  return (
    <main className="min-h-screen relative overflow-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([softwareJsonLd, faqJsonLd]),
        }}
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
