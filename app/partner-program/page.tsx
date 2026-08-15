"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { TopBar } from "@/components/layout/TopBar";
import { ClientOverlays } from "@/components/layout/ClientOverlays";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { BorderGlow } from "@/components/ui/BorderGlow";
import { ShinyText } from "@/components/ui/ShinyText";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { FAQList } from "@/components/ui/FAQList";
import { TestimonialMarquee } from "@/components/sections/TestimonialMarquee";
import { PartnerApplicationModal } from "@/components/sections/PartnerApplicationModal";
import {
  StaggerGroup,
  StaggerItemScale,
  ScrollReveal,
} from "@/components/ui/Animations";
import {
  UserPlus,
  Minus,
  Plus,
  Trophy,
  DollarSign,
  ShieldCheck,
  ExternalLink,
  Rocket,
  Zap,
  Users,
  Briefcase,
  GraduationCap,
  Globe,
  Cpu,
  Megaphone,
  MessageSquare,
  Star,
} from "lucide-react";
import { LogoMarquee } from "@/components/sections/LogoMarquee";
import Image from "next/image";

// Prices matching Vibe44 licenses
const STARTER_PRICE = 197;
const GROWTH_PRICE = 497;
const AGENCY_PRICE = 997;

// 44% Commission rate
const COMMISSION_RATE = 0.44;

const STARTER_COMMISSION = Math.round(STARTER_PRICE * COMMISSION_RATE); // $87
const GROWTH_COMMISSION = Math.round(GROWTH_PRICE * COMMISSION_RATE); // $219
const AGENCY_COMMISSION = Math.round(AGENCY_PRICE * COMMISSION_RATE); // $439

export default function AffiliatePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  // Calculator States
  const [starterSales, setStarterSales] = useState(10);
  const [growthSales, setGrowthSales] = useState(5);
  const [agencySales, setAgencySales] = useState(5);

  // Calculated totals
  const monthlyStarter = starterSales * STARTER_COMMISSION;
  const monthlyGrowth = growthSales * GROWTH_COMMISSION;
  const monthlyAgency = agencySales * AGENCY_COMMISSION;
  const totalMonthlyEarnings = monthlyStarter + monthlyGrowth + monthlyAgency;
  const totalAnnualEarnings = totalMonthlyEarnings * 12;

  const faqs = [
    {
      question: "How is the Vibe44 Partner Program managed?",
      answer:
        "The Vibe44 Partner Program runs on Creem's enterprise-grade partner platform — the same infrastructure trusted by hundreds of SaaS companies. Once accepted, you get instant access to your own partner portal at affiliates.creem.io with a dedicated dashboard showing real-time clicks, referrals, conversions, and earnings. Everything from tracking to payouts is fully automated — zero manual invoicing, zero chasing payments.",
    },
    {
      question: "When and how do I receive my commission payouts?",
      answer:
        "Creem processes payouts on the 1st and 15th of every month — giving you two reliable paydays. Commissions go through a short 7–12 day hold period (required by Creem's payment partners for risk assessment), then become available in your balance. Once your available balance reaches the $50 USD/EUR minimum threshold, simply click 'Withdraw' and your payout is queued for the next window. You can receive payouts via bank transfer (SEPA or international via Paysway) or cryptocurrency (USDC on Polygon via Mural).",
    },
    {
      question:
        "What is the cookie duration and how does referral tracking work?",
      answer:
        "We offer a generous 180-day cookie window — one of the longest in the SaaS boilerplate space. When someone clicks your unique referral link, a secure tracking cookie is stored in their browser. If they purchase any Vibe44 license within those 180 days, you automatically earn your 44% commission — even if they leave, compare alternatives, and return days or weeks later through a direct visit. The attribution is handled entirely by Creem's cookie-based tracking system.",
    },
    {
      question: "Is self-referral allowed?",
      answer:
        "No. Using your own referral link to purchase Vibe44 licenses is strictly prohibited. The Partner Program exists to reward genuine promotion and audience referrals. Any attempt at self-referral, using fake accounts, or employing deceptive attribution methods will result in immediate termination of your partner account and permanent forfeiture of all accumulated unpaid commissions.",
    },
    {
      question: "Where and how should I promote Vibe44?",
      answer:
        "The highest-converting partners promote Vibe44 through authentic, value-driven content — think YouTube tutorials showing a full SaaS build in under an hour, X/Twitter threads breaking down the tech stack, LinkedIn posts about shipping speed, blog articles comparing boilerplates, newsletter recommendations, or genuine endorsements in developer communities like Indie Hackers, Reddit, or Discord servers. We encourage any organic promotion where you're adding real value to your audience. However, paid advertising that directly bids on brand terms like 'Vibe44' via Google Ads or similar PPC platforms is strictly prohibited.",
    },
    {
      question: "Do I need to complete identity verification (KYC)?",
      answer:
        "Yes. Before you can request your first payout, Creem requires a one-time identity verification through their partner Sumsub. This involves submitting a government-issued ID and a quick selfie — it typically completes within 24 hours. This is a standard compliance measure that protects both you and the program. Once verified, you never have to do it again and all future payouts are seamless.",
    },
    {
      question: "What are the payout fees?",
      answer:
        "Payout fees depend on your chosen method: SEPA bank transfers (EU) have no additional fee. International bank transfers carry a fee of $7 USD/EUR or 1% of the payout amount, whichever is higher. Cryptocurrency payouts (USDC via Polygon) have a 2% fee on the payout volume. If your bank account currency differs from the commission currency, your payment provider may apply a small conversion fee outside of Creem's control.",
    },
    {
      question: "Is there a cap on how much I can earn?",
      answer:
        "Absolutely not. There is no ceiling on your commissions — ever. Whether you refer 5 sales or 500, you earn 44% on every single one. Some of our top partners earn thousands of dollars per month because Vibe44's high ticket prices ($197–$997) mean each referral is genuinely lucrative. The more strategically you promote, the more you earn. Period.",
    },
    {
      question: "Can I promote other products alongside Vibe44?",
      answer:
        "Yes! Many of our most successful partners also promote complementary tools and services. Creem's partner portal even supports multiple program memberships — you can manage several partner programs from a single dashboard using the built-in membership switcher. There are no exclusivity requirements. We only ask that you promote Vibe44 honestly and don't misrepresent its features.",
    },
    {
      question: "What happens if a customer requests a refund?",
      answer:
        "If a referred customer receives a refund, the associated commission is reversed from your balance. This is why Creem holds commissions for 7–12 days before making them available — it provides a buffer to handle any disputes or refund requests. Once a commission clears the hold period and enters your available balance, it's yours to withdraw. This system ensures you only earn on legitimate, completed sales.",
    },
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <main className="min-h-screen relative overflow-clip">
      <ClientOverlays />

      {/* Premium Atmospheric Background Gradients */}
      <div className="fixed inset-0 z-[-1] pointer-events-none contain-strict">
        <div
          className="absolute top-[-10%] left-[-10%] w-[45%] h-[45%] rounded-full bg-blue-900/10 dark:bg-blue-900/8 blur-[90px]"
          style={{ transform: "translateZ(0)" }}
        />
        <div
          className="absolute bottom-[-10%] right-[-10%] w-[45%] h-[45%] rounded-full bg-violet-900/8 dark:bg-violet-900/5 blur-[90px]"
          style={{ transform: "translateZ(0)" }}
        />
        <div
          className="absolute top-[35%] left-[55%] w-[35%] h-[35%] rounded-full bg-cyan-900/8 dark:bg-cyan-900/4 blur-[90px]"
          style={{ transform: "translateZ(0)" }}
        />
      </div>

      <TopBar />
      <Header />

      {/* HERO SECTION */}
      <section className="max-w-8xl relative min-h-screen flex flex-col items-center justify-center pb-8 pt-24 md:pt-32 px-2 md:px-4">
        <div className="relative z-10 w-full mx-auto text-center mb-2">
          {/* Glowing badge matching Hero.tsx */}
          <div className="text-muted-foreground/80 hover:text-muted-foreground flex items-center font-medium animate-fade-in-up mb-7 sm:mb-9 md:mb-11 max-w-fit mx-auto">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 23 37"
              className="-mr-2 size-10 stroke-1 md:-mr-3 md:size-13"
            >
              <path
                fill="#B6B7BA"
                d="M17.047 36.286c4.22 1.634 5.936.086 5.936-.891-1.495-.126-5.067-.331-5.936.891M11.69 34.95a5.485 5.485 0 0 0 7.083-.497c-1.44-.4-5.372-.874-7.083.497m7.139-3.176c-.16 2.033 1.922 3.176 4.17 3.341-.41-2.045-2.509-2.958-4.17-3.341M14.798 29.9c-.238.869.089 3.228 3.323 4.164-.139-1.593-.986-3.667-3.323-4.164m-6.413 2.365a5.005 5.005 0 0 0 6.385.571c-1.296-.668-4.408-1.57-6.385-.571m3.417-4.706c-.443.856-.537 3.295 2.326 4.763.166-1.57-.465-4.255-2.326-4.763m-7.083.948a4.4 4.4 0 0 0 2.657 2.217 4.24 4.24 0 0 0 3.39-.44c-1.805-1.697-4.685-2.348-6.047-1.777m4.28-4.547c-1.284 2.24.073 4.798 1.485 5.849.628-2.082.052-4.351-1.484-5.849zm-6.662-.097c-.155 3.479 3.478 3.29 5.184 3.313-.537-.731-3.522-3.381-5.184-3.313m4.48-3.25c-.675.743-1.688 3.599.555 5.929.703-1.685.857-4.272-.555-5.929M.433 19.071c-.116 2.81 2.249 4.232 4.53 4.21-.686-1.354-2.52-3.964-4.53-4.21m4.785-1.936c-1.512.89-1.34 3.764-.448 5.26 1.002-1.393 1.75-3.124.448-5.26M.333 14.502c-.748 2.559 1.45 4.29 2.769 4.438-.338-1.222-.781-3.387-2.77-4.438zm4.607-.851c-1.667.835-2.457 2.832-1.833 4.632 1.163-.937 2.564-2.919 1.833-4.632M.255 10.555c-1.03 3.113 1.335 4.13 2.215 4.38-.105-1.324-.947-3.963-2.215-4.38m4.619-.817c-.676.195-2.603 1.777-2.254 4.61 1.268-.714 2.808-2.074 2.254-4.61m-3.921-3.9c-1.152 3.826.77 5.397 1.401 5.71.1-1.21.222-4.037-1.401-5.71m4.264.096c-1.207.337-2.73 2.553-2.658 4.684 1.196-.548 2.985-2.827 2.658-4.684M4.857 0C2.055 2.896 1.662 5.18 2.481 7.996 3.75 6.854 4.763 3.427 4.857 0"
              />
            </svg>
            <h3 className="text-sm leading-tight md:leading-6 md:text-2xl">
              <ShinyText>Apply to Join the Vibe44</ShinyText>
              <br />
              <span className="text-gradient">Partner Program.</span>
            </h3>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 23 37"
              className="-ml-2 size-10 stroke-1 md:-mr-3 md:size-13"
            >
              <path
                fill="#B6B7BA"
                d="M5.953 36.286c-4.22 1.634-5.936.086-5.936-.891 1.495-.126 5.067-.331 5.936.891m5.356-1.336a5.485 5.485 0 0 1-7.083-.497c1.44-.4 5.372-.874 7.083.497M4.17 31.774c.16 2.033-1.922 3.176-4.17 3.341.41-2.045 2.509-2.958 4.17-3.341M8.202 29.9c.238.869-.089 3.228-3.323 4.164.139-1.593.986-3.667 3.323-4.164m6.413 2.365a5.005 5.005 0 0 1-6.385.571c1.296-.668 4.408-1.57 6.385-.571m-3.417-4.706c.443.856.537 3.295-2.326 4.763-.166-1.57.465-4.255 2.326-4.763m7.083.948a4.39 4.39 0 0 1-2.657 2.217 4.24 4.24 0 0 1-3.39-.44c1.805-1.697 4.685-2.348 6.047-1.777m-4.28-4.547c1.284 2.24-.073 4.798-1.485 5.849-.628-2.082-.051-4.351 1.485-5.849m6.662-.097c.155 3.479-3.478 3.29-5.184 3.313.537-.731 3.522-3.381 5.184-3.313m-4.48-3.25c.675.743 1.688 3.599-.555 5.929-.703-1.685-.857-4.272.555-5.929m6.385-1.542c.116 2.81-2.249 4.232-4.53 4.21.686-1.354 2.52-3.964 4.53-4.21m-4.785-1.936c1.512.89 1.34 3.764.448 5.26-1.002-1.393-1.75-3.124-.448-5.26m4.884-2.633c.748 2.559-1.45 4.29-2.769 4.438.338-1.222.78-3.387 2.769-4.438m-4.607-.851c1.667.835 2.457 2.832 1.833 4.632-1.163-.937-2.564-2.919-1.833-4.632m4.685-3.096c1.03 3.113-1.335 4.13-2.215 4.38.105-1.324.947-3.963 2.215-4.38m-4.619-.817c.676.195 2.603 1.777 2.254 4.61-1.268-.714-2.808-2.074-2.254-4.61m3.921-3.9c1.152 3.826-.77 5.397-1.401 5.71-.1-1.21-.222-4.037 1.401-5.71m-4.264.096c1.207.337 2.73 2.553 2.658 4.684-1.196-.548-2.985-2.827-2.658-4.684M18.143 0c2.802 2.896 3.195 5.18 2.376 7.996C19.25 6.854 18.237 3.427 18.143 0"
              />
            </svg>
          </div>

          {/* H1 Heading */}
          <h1 className="animate-fade-in-up animation-delay-100 relative mx-auto text-3xl sm:text-6xl md:text-7xl font-heading font-semibold tracking-tight leading-[1.05] mb-2 md:mb-4">
            <span className="text-foreground">
              {/* Desktop / Tablet Heading */}
              <span className="hidden sm:block">
                <ShinyText>Your Audience Wants to Ship Faster.</ShinyText>
                <br />
                <span className="text-gradient">
                  You Earn 44% when They Actually Do!
                </span>
              </span>
              {/* Mobile Heading */}
              <span className="block sm:hidden">
                <ShinyText>Promote Fast Shipping.</ShinyText>
                <br />
                <span className="text-gradient">Earn 44% on Every Sale!</span>
              </span>
            </span>
          </h1>

          {/* Subheadline */}
          <div className="animate-fade-in-up animation-delay-200 text-base md:text-xl text-muted mx-auto mb-4 md:mb-6 leading-relaxed font-body md:px-20">
            <p className="text-foreground hidden sm:inline mx-auto font-body">
              Join the Vibe44 Partner Program and earn up to{" "}
              <strong className="text-foreground">$439 per referral</strong>{" "}
              promoting the only 100% AI-agents-native Next.js boilerplate. Your
              followers skip 480+ hours of setup & launch production AI SaaS
              apps in a weekend — and you'll be paid automatically via Creem.
            </p>
            <p className="text-foreground sm:hidden font-body mx-auto leading-normal">
              Join the Vibe44 Partner Program and earn up to{" "}
              <strong className="text-foreground">$439 per referral</strong>.
              Your audience will thank you when they'll ship their AI SaaS in a
              weekend, and you'll be paid automatically.
            </p>
          </div>

          {/* Call to Actions matching Hero.tsx */}
          <div className="animate-fade-in-up animation-delay-300 flex flex-wrap items-center justify-center gap-3 mb-4">
            <MagneticButton>
              <button
                onClick={() => setIsModalOpen(true)}
                className="group text-lg relative bg-linear-to-r from-accent to-[#a855f7] dark:to-[#00e0ff]/80 text-background px-5 py-2.5 md:px-7 md:py-3.5 font-heading font-semibold rounded-xl leading-none overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:shadow-[0_0_30px_rgba(143,0,255,0.45)] dark:hover:shadow-[0_0_30px_rgba(0,224,255,0.45)] block cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background w-full sm:w-auto text-center"
              >
                {/* Animated Sheen Overlay */}
                <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent translate-x-[-150%] group-hover:translate-x-[150%] transition-transform duration-1000 ease-in-out" />
                <span className="relative z-10 flex items-center justify-center gap-2 cursor-pointer leading-none">
                  <span className="block md:hidden relative z-10 leading-none">
                    Apply Now — It's Free🔥
                  </span>
                  <span className="hidden md:block cursor-pointer relative z-10 leading-none">
                    Apply Now — It's Free 🔥
                  </span>
                </span>
              </button>
            </MagneticButton>
            <MagneticButton>
              <a
                href="#calculator"
                className="group relative text-sm md:text-base px-5 py-2.5 md:px-7 md:py-3.5 font-heading font-semibold rounded-xl leading-none cursor-pointer overflow-hidden flex items-center justify-center gap-2 transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:shadow-xl hover:shadow-foreground/10 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background border border-foreground/15 dark:border-white/15 bg-slate-100/80 dark:bg-zinc-950/45 hover:bg-slate-100/95 dark:hover:bg-zinc-950/80 hover:border-accent/40 dark:hover:border-accent/40 backdrop-blur-xl text-foreground w-full sm:w-auto"
              >
                {/* Shine effect */}
                <div className="absolute inset-0 bg-linear-to-r from-transparent via-foreground/5 to-transparent translate-x-[-150%] group-hover:translate-x-[150%] transition-transform duration-1500 ease-in-out" />
                <span className="relative flex items-center gap-2 cursor-pointer group-hover:text-accent transition-all duration-100 leading-none">
                  <DollarSign className="w-4.5 h-4.5" />
                  See What You Could Earn
                </span>
              </a>
            </MagneticButton>
          </div>

          <div className="animate-fade-in-up animation-delay-300 text-center mb-4 md:mb-10 text-muted/80 text-xs sm:text-sm font-heading font-medium">
            Already approved as a partner?{" "}
            <a
              href="https://affiliates.creem.io/sign-in"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline font-semibold cursor-pointer"
            >
              Login to Dashboard →
            </a>
          </div>

          {/* Trusted Tech Stack matching Hero.tsx */}
          <div className="animate-fade-in-up animation-delay-300 w-full text-left mx-auto">
            {/* Avatars & Social Proof */}
            <div className="animate-fade-in-up animation-delay-300 flex items-center justify-center gap-2 md:gap-3 mb-4">
              {/* Avatar Group */}
              <div className="flex -space-x-3">
                {[
                  "/testimonials/1.webp",
                  "/testimonials/6.webp",
                  "/testimonials/3.webp",
                  "/testimonials/4.webp",
                  "/testimonials/7.webp",
                ].map((src, i) => (
                  <div
                    key={i}
                    className="relative w-12 h-12 rounded-full border-2 border-background overflow-hidden shrink-0"
                  >
                    <Image
                      src={src}
                      alt={`Avatar ${i + 1}`}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>

              {/* Stars & Text */}
              <div className="flex flex-col items-start">
                {/* Stars */}
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 text-amber-400 fill-amber-400"
                    />
                  ))}
                </div>
                {/* Text */}
                <div className="text-xs sm:text-sm md:text-lg font-heading font-medium tracking-wide">
                  <ShinyText>Loved by</ShinyText>{" "}
                  <span className="text-gradient">Developers.</span>
                </div>
              </div>
            </div>
            {/* TESTIMONIALS MARQUEE */}
            <TestimonialMarquee />
          </div>
        </div>
      </section>

      {/* WHY PARTNER WITH US */}
      <SectionWrapper
        id="benefits"
        className="relative py-8 md:py-12 px-2 md:px-28 max-w-8xl mx-auto overflow-hidden"
      >
        <div className="max-w-8xl mx-auto">
          <div className="text-center mb-6 md:mb-8 mx-auto">
            <h3 className="text-xs md:text-sm font-heading text-muted mb-2 md:mb-3 tracking-widest uppercase flex items-center justify-center gap-2">
              <span className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-orange-600 dark:bg-orange-400 animate-pulse shadow-[0_0_8px_rgba(249,115,22,0.5)]" />
              PARTNER ADVANTAGES
            </h3>
            <h2 className="text-3xl sm:text-5xl font-heading mb-2 leading-[1.05] font-semibold max-w-full mx-auto px-4">
              <ShinyText text="Three Reasons Why" className="text-foreground" />{" "}
              <span className="md:hidden inline">
                <br />
              </span>
              <span className="text-gradient">You'll Print Money!</span>
            </h2>
            <p className="text-muted text-sm leading-snug md:text-lg font-body mx-auto max-w-full sm:max-w-xl md:max-w-5xl px-0 md:px-8">
              High-ticket product. Industry-leading commission rate. Bulletproof
              tracking. This program is engineered for serious affiliate income
              — it isn't another 10%-cookie-for-7-days program.
            </p>
          </div>

          <StaggerGroup
            delayChildren={0.1}
            staggerDelay={0.15}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-4 md:gap-6 px-0.5 sm:px-1 md:px-0"
          >
            {/* Card 1 */}
            <StaggerItemScale className="h-full">
              <BorderGlow
                backgroundColor="var(--background)"
                glowColor="220 100% 60%"
                borderRadius={24}
                className="h-full"
              >
                <SpotlightCard
                  spotlightColor="rgba(255, 255, 255, 0.05)"
                  className="h-full card-glass rounded-[inherit] overflow-hidden group hover:shadow-2xl hover:shadow-accent/20 hover:scale-[1.02] transition-all duration-500 ease-out"
                >
                  <SpotlightCard
                    className="p-4 md:px-8 md:py-6 h-full bg-foreground/2 rounded-[inherit] flex flex-col items-start transition-colors duration-500 group-hover:bg-foreground/3"
                    spotlightColor="rgba(255, 255, 255, 0.05)"
                  >
                    <div className="w-12 h-12 rounded-xl bg-background border md:border-border flex items-center justify-center mb-3 md:mb-4 shadow-sm group-hover:scale-110 md:group-hover:border-accent/30 border-accent/30 shadow-accent/20 md:group-hover:shadow-accent/20 transition-all duration-250">
                      <Rocket className="w-6 h-6 text-accent md:text-foreground md:group-hover:text-accent md:transition-colors md:duration-250" />
                    </div>
                    <h4 className="text-xl font-heading font-semibold mb-1.5 md:mb-3 text-accent">
                      A Product that Sells Itself.
                    </h4>
                    <p className="text-muted text-md font-body leading-relaxed">
                      Every developer who wants to ship their SaaS or AI tool is
                      a potential buyer. Vibe44 skips 480+ hours of repetitive
                      setup — that pain point doesn't need explaining. You just
                      need to put the link in front of the right audience.
                    </p>
                  </SpotlightCard>
                </SpotlightCard>
              </BorderGlow>
            </StaggerItemScale>

            {/* Card 2 */}
            <StaggerItemScale className="h-full">
              <BorderGlow
                backgroundColor="var(--background)"
                glowColor="180 100% 50%"
                borderRadius={24}
                className="h-full"
              >
                <SpotlightCard
                  spotlightColor="rgba(255, 255, 255, 0.05)"
                  className="card-glass h-full rounded-[inherit] overflow-hidden group hover:shadow-2xl hover:shadow-accent/20 hover:scale-[1.02] transition-all duration-500 ease-out"
                >
                  <SpotlightCard
                    className="p-4 md:px-8 md:py-6 h-full bg-foreground/2 rounded-[inherit] flex flex-col items-start transition-colors duration-500 group-hover:bg-foreground/3"
                    spotlightColor="rgba(255, 255, 255, 0.05)"
                  >
                    <div className="w-12 h-12 rounded-xl bg-background border md:border-border flex items-center justify-center mb-3 md:mb-4 shadow-sm group-hover:scale-110 md:group-hover:border-accent/30 border-accent/30 shadow-accent/20 md:group-hover:shadow-accent/20 transition-all duration-250">
                      <ShieldCheck className="w-6 h-6 text-accent md:text-foreground md:group-hover:text-accent md:transition-colors md:duration-250" />
                    </div>
                    <h4 className="text-xl font-heading font-semibold mb-1.5 md:mb-3 text-accent">
                      180-Day Cookies. Zero Headache.
                    </h4>
                    <p className="text-muted text-md font-body leading-relaxed">
                      Powered by Creem's AffiliateHub — the same system used by
                      hundreds of businesses. 180-day cookie attribution,
                      real-time conversion tracking, and automated bi-monthly
                      payouts on the 1st & 15th. You never chase a payment.
                    </p>
                  </SpotlightCard>
                </SpotlightCard>
              </BorderGlow>
            </StaggerItemScale>

            {/* Card 3 */}
            <StaggerItemScale className="h-full sm:col-span-2 md:col-span-1">
              <BorderGlow
                backgroundColor="var(--background)"
                glowColor="280 100% 60%"
                borderRadius={24}
                className="h-full"
              >
                <SpotlightCard
                  spotlightColor="rgba(255, 255, 255, 0.05)"
                  className="h-full card-glass rounded-[inherit] overflow-hidden group hover:shadow-2xl hover:shadow-accent/20 hover:scale-[1.02] transition-all duration-500 ease-out"
                >
                  <SpotlightCard
                    className="p-4 md:px-8 md:py-6 h-full bg-foreground/2 rounded-[inherit] flex flex-col items-start transition-colors duration-500 group-hover:bg-foreground/3"
                    spotlightColor="rgba(255, 255, 255, 0.05)"
                  >
                    <div className="w-12 h-12 rounded-xl bg-background border md:border-border flex items-center justify-center mb-3 md:mb-4 shadow-sm group-hover:scale-110 md:group-hover:border-accent/30 border-accent/30 shadow-accent/20 md:group-hover:shadow-accent/20 transition-all duration-250">
                      <DollarSign className="w-6 h-6 text-accent md:text-foreground md:group-hover:text-accent md:transition-colors md:duration-250" />
                    </div>
                    <h4 className="text-xl font-heading font-semibold mb-1.5 md:mb-3 text-accent">
                      $87 to $439 Per Sale. Seriously.
                    </h4>
                    <p className="text-muted text-md font-body leading-relaxed">
                      At 44% commission on products priced $197–$997, a single
                      Agency referral earns you $439. Most partner programs pay
                      pocket change — ours pays rent. No recurring billing
                      complexity, no churn risk. One sale, one big payout.
                    </p>
                  </SpotlightCard>
                </SpotlightCard>
              </BorderGlow>
            </StaggerItemScale>
          </StaggerGroup>
        </div>
      </SectionWrapper>

      {/* TARGET PARTNER SEGMENTS SECTION */}
      <SectionWrapper
        id="partner-profiles"
        className="relative py-8 md:py-12 px-2 md:px-28 max-w-8xl mx-auto overflow-hidden border-t border-border/20"
      >
        <div className="max-w-8xl mx-auto">
          <div className="text-center mb-6 md:mb-8 mx-auto">
            <h3 className="text-xs md:text-sm font-heading text-muted mb-2 md:mb-3 tracking-widest uppercase flex items-center justify-center gap-2">
              <span className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
              IDEAL PARTNERS
            </h3>
            <h2 className="text-3xl sm:text-5xl font-heading mb-2 leading-[1.05] font-semibold max-w-full mx-auto">
              <ShinyText
                text="Built for Creators who"
                className="text-foreground"
              />{" "}
              <span className="md:hidden inline">
                <br />
              </span>
              <span className="text-gradient">Already Have Audience.</span>
            </h2>
            <p className="text-muted text-sm leading-snug md:text-lg font-body mx-auto max-w-full md:max-w-6xl px-0 sm:px-4">
              The program is open to all qualified applicants — but these six
              partner profiles consistently achieve the highest conversion
              rates, the shortest time-to-first-commission, and the largest
              payout checks. If any of these sound like you, you're sitting on
              untapped revenue.
            </p>
          </div>

          <StaggerGroup
            delayChildren={0.1}
            staggerDelay={0.15}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 items-stretch"
          >
            {/* Segment 1 */}
            <StaggerItemScale className="h-full">
              <BorderGlow
                backgroundColor="var(--background)"
                glowColor="220 100% 60%"
                borderRadius={24}
                className="h-full"
              >
                <SpotlightCard
                  spotlightColor="rgba(255, 255, 255, 0.05)"
                  className="card-glass h-full rounded-[inherit] overflow-hidden group hover:shadow-2xl hover:shadow-blue-500/20 hover:scale-[1.02] transition-all duration-500 ease-out"
                >
                  <SpotlightCard
                    className="p-5 sm:p-6 h-full bg-foreground/2 rounded-[inherit] flex flex-col items-start transition-colors duration-500 group-hover:bg-foreground/3"
                    spotlightColor="rgba(255, 255, 255, 0.05)"
                  >
                    <div className="flex flex-col gap-2 md:gap-4 items-start w-full h-full">
                      <div className="w-12 h-12 rounded-xl bg-background border md:border-border flex items-center justify-center mb-1 shadow-sm group-hover:scale-110 md:group-hover:border-blue-500/30 border-blue-500/30 shadow-blue-500/20 md:group-hover:shadow-blue-500/20 transition-all duration-250">
                        <Briefcase className="w-6 h-6 text-blue-500" />
                      </div>
                      <div>
                        <span className="text-[10px] font-heading font-extrabold text-blue-500 uppercase tracking-widest bg-blue-500/10 border border-blue-500/15 px-2.5 py-0.5 rounded-full">
                          Top Earner
                        </span>
                        <h4 className="text-md sm:text-lg font-heading font-bold text-foreground mt-3 leading-snug">
                          SaaS Agencies & Fractional CTOs
                        </h4>
                      </div>
                      <p className="text-muted text-xs sm:text-sm font-body leading-relaxed">
                        You recommend stacks to 5–10 clients per quarter. One
                        Agency referral ={" "}
                        <strong className="text-foreground">
                          $439 in your pocket.
                        </strong>{" "}
                        Just 3 client recommendations per month generates
                        $1,317+ — passive income on top of your consulting fees.
                        Your clients ship MVPs in days, you get paid for
                        pointing them to the right tool.
                      </p>
                    </div>
                  </SpotlightCard>
                </SpotlightCard>
              </BorderGlow>
            </StaggerItemScale>

            {/* Segment 2 */}
            <StaggerItemScale className="h-full">
              <BorderGlow
                backgroundColor="var(--background)"
                glowColor="280 100% 60%"
                borderRadius={24}
                className="h-full"
              >
                <SpotlightCard
                  spotlightColor="rgba(255, 255, 255, 0.05)"
                  className="card-glass h-full rounded-[inherit] overflow-hidden group hover:shadow-2xl hover:shadow-purple-500/20 hover:scale-[1.02] transition-all duration-500 ease-out"
                >
                  <SpotlightCard
                    className="p-5 sm:p-6 h-full bg-foreground/2 rounded-[inherit] flex flex-col items-start transition-colors duration-500 group-hover:bg-foreground/3"
                    spotlightColor="rgba(255, 255, 255, 0.05)"
                  >
                    <div className="flex flex-col gap-2 md:gap-4 items-start w-full h-full">
                      <div className="w-12 h-12 rounded-xl bg-background border md:border-border flex items-center justify-center mb-1 shadow-sm group-hover:scale-110 md:group-hover:border-purple-500/30 border-purple-500/30 shadow-purple-500/20 md:group-hover:shadow-purple-500/20 transition-all duration-250">
                        <GraduationCap className="w-6 h-6 text-purple-500" />
                      </div>
                      <div>
                        <span className="text-[10px] font-heading font-extrabold text-purple-500 uppercase tracking-widest bg-purple-500/10 border border-purple-500/15 px-2.5 py-0.5 rounded-full">
                          High Conversion
                        </span>
                        <h4 className="text-md sm:text-lg font-heading font-bold text-foreground mt-3 leading-snug">
                          Next.js & AI Course Creators
                        </h4>
                      </div>
                      <p className="text-muted text-xs sm:text-sm font-body leading-relaxed">
                        Your students pay you to learn how to build — then hit a
                        wall at infrastructure. Drop your referral link in
                        course descriptions, pinned comments, and resource
                        pages. A single cohort of 100 students converting at
                        just 5% is{" "}
                        <strong className="text-foreground">
                          $630–$2,610 per launch.
                        </strong>{" "}
                        Your courses become an evergreen commission engine.
                      </p>
                    </div>
                  </SpotlightCard>
                </SpotlightCard>
              </BorderGlow>
            </StaggerItemScale>

            {/* Segment 3 */}
            <StaggerItemScale className="h-full">
              <BorderGlow
                backgroundColor="var(--background)"
                glowColor="180 100% 50%"
                borderRadius={24}
                className="h-full"
              >
                <SpotlightCard
                  spotlightColor="rgba(255, 255, 255, 0.05)"
                  className="card-glass h-full rounded-[inherit] overflow-hidden group hover:shadow-2xl hover:shadow-cyan-500/20 hover:scale-[1.02] transition-all duration-500 ease-out"
                >
                  <SpotlightCard
                    className="p-5 sm:p-6 h-full bg-foreground/2 rounded-[inherit] flex flex-col items-start transition-colors duration-500 group-hover:bg-foreground/3"
                    spotlightColor="rgba(255, 255, 255, 0.05)"
                  >
                    <div className="flex flex-col gap-2 md:gap-4 items-start w-full h-full">
                      <div className="w-12 h-12 rounded-xl bg-background border md:border-border flex items-center justify-center mb-1 shadow-sm group-hover:scale-110 md:group-hover:border-cyan-500/30 border-cyan-500/30 shadow-cyan-500/20 md:group-hover:shadow-cyan-500/20 transition-all duration-250">
                        <Globe className="w-6 h-6 text-cyan-500" />
                      </div>
                      <div>
                        <span className="text-[10px] font-heading font-extrabold text-cyan-500 uppercase tracking-widest bg-cyan-500/10 border border-cyan-500/15 px-2.5 py-0.5 rounded-full">
                          Scale Play
                        </span>
                        <h4 className="text-md sm:text-lg font-heading font-bold text-foreground mt-3 leading-snug">
                          Indie Hacker & Startup Community Leaders
                        </h4>
                      </div>
                      <p className="text-muted text-xs sm:text-sm font-body leading-relaxed">
                        Your Discord, subreddit, or Slack community is full of
                        builders who want to launch yesterday. They're already
                        googling "best Next.js SaaS starter" — with 180-day
                        cookies, you get credited even when they buy weeks after
                        clicking. A community of 1,000 builders converting at 1%
                        is{" "}
                        <strong className="text-foreground">
                          $870–$4,390.
                        </strong>{" "}
                        Repeatedly.
                      </p>
                    </div>
                  </SpotlightCard>
                </SpotlightCard>
              </BorderGlow>
            </StaggerItemScale>

            {/* Segment 4 */}
            <StaggerItemScale className="h-full">
              <BorderGlow
                backgroundColor="var(--background)"
                glowColor="340 100% 60%"
                borderRadius={24}
                className="h-full"
              >
                <SpotlightCard
                  spotlightColor="rgba(255, 255, 255, 0.05)"
                  className="card-glass h-full rounded-[inherit] overflow-hidden group hover:shadow-2xl hover:shadow-rose-500/20 hover:scale-[1.02] transition-all duration-500 ease-out"
                >
                  <SpotlightCard
                    className="p-5 sm:p-6 h-full bg-foreground/2 rounded-[inherit] flex flex-col items-start transition-colors duration-500 group-hover:bg-foreground/3"
                    spotlightColor="rgba(255, 255, 255, 0.05)"
                  >
                    <div className="flex flex-col gap-2 md:gap-4 items-start w-full h-full">
                      <div className="w-12 h-12 rounded-xl bg-background border md:border-border flex items-center justify-center mb-1 shadow-sm group-hover:scale-110 md:group-hover:border-rose-500/30 border-rose-500/30 shadow-rose-500/20 md:group-hover:shadow-rose-500/20 transition-all duration-250">
                        <Cpu className="w-6 h-6 text-rose-500" />
                      </div>
                      <div>
                        <span className="text-[10px] font-heading font-extrabold text-rose-500 uppercase tracking-widest bg-rose-500/10 border border-rose-500/15 px-2.5 py-0.5 rounded-full">
                          Viral Potential
                        </span>
                        <h4 className="text-md sm:text-lg font-heading font-bold text-foreground mt-3 leading-snug">
                          AI Vibe Coding Content Creators
                        </h4>
                      </div>
                      <p className="text-muted text-xs sm:text-sm font-body leading-relaxed">
                        "I built a full SaaS in 47 minutes" videos are
                        dominating YouTube and X right now. Vibe44 is
                        AI-agents-native. It's literally designed for AI agents
                        like Cursor, Claude Code, Codex, etc. One viral video
                        with 50K views converting at 0.2% is{" "}
                        <strong className="text-foreground">
                          100 sales & $8,700+
                        </strong>{" "}
                        in commissions. Your content is the demo. Vibe44 is the
                        punchline.
                      </p>
                    </div>
                  </SpotlightCard>
                </SpotlightCard>
              </BorderGlow>
            </StaggerItemScale>

            {/* Segment 5 */}
            <StaggerItemScale className="h-full">
              <BorderGlow
                backgroundColor="var(--background)"
                glowColor="160 100% 45%"
                borderRadius={24}
                className="h-full"
              >
                <SpotlightCard
                  spotlightColor="rgba(255, 255, 255, 0.05)"
                  className="card-glass h-full rounded-[inherit] overflow-hidden group hover:shadow-2xl hover:shadow-emerald-500/20 hover:scale-[1.02] transition-all duration-500 ease-out"
                >
                  <SpotlightCard
                    className="p-5 sm:p-6 h-full bg-foreground/2 rounded-[inherit] flex flex-col items-start transition-colors duration-500 group-hover:bg-foreground/3"
                    spotlightColor="rgba(255, 255, 255, 0.05)"
                  >
                    <div className="flex flex-col gap-2 md:gap-4 items-start w-full h-full">
                      <div className="w-12 h-12 rounded-xl bg-background border md:border-border flex items-center justify-center mb-1 shadow-sm group-hover:scale-110 md:group-hover:border-emerald-500/30 border-emerald-500/30 shadow-emerald-500/20 md:group-hover:shadow-emerald-500/20 transition-all duration-250">
                        <Megaphone className="w-6 h-6 text-emerald-500" />
                      </div>
                      <div>
                        <span className="text-[10px] font-heading font-extrabold text-emerald-500 uppercase tracking-widest bg-emerald-500/10 border border-emerald-500/15 px-2.5 py-0.5 rounded-full">
                          Passive Income
                        </span>
                        <h4 className="text-md sm:text-lg font-heading font-bold text-foreground mt-3 leading-snug">
                          Dev Newsletter & Blog Operators
                        </h4>
                      </div>
                      <p className="text-muted text-xs sm:text-sm font-body leading-relaxed">
                        You already write weekly about developer tools, AI, and
                        shipping fast. One sponsored mention or "tools I
                        recommend" section with your referral link converts
                        silently in the background. A 5,000-subscriber
                        newsletter with 2% CTR and 3% conversion is{" "}
                        <strong className="text-foreground">
                          $261–$1,317 per send.
                        </strong>{" "}
                        Set it, forget it, get paid bi-monthly.
                      </p>
                    </div>
                  </SpotlightCard>
                </SpotlightCard>
              </BorderGlow>
            </StaggerItemScale>

            {/* Segment 6 */}
            <StaggerItemScale className="h-full">
              <BorderGlow
                backgroundColor="var(--background)"
                glowColor="260 80% 55%"
                borderRadius={24}
                className="h-full"
              >
                <SpotlightCard
                  spotlightColor="rgba(255, 255, 255, 0.05)"
                  className="card-glass h-full rounded-[inherit] overflow-hidden group hover:shadow-2xl hover:shadow-indigo-500/20 hover:scale-[1.02] transition-all duration-500 ease-out"
                >
                  <SpotlightCard
                    className="p-5 sm:p-6 h-full bg-foreground/2 rounded-[inherit] flex flex-col items-start transition-colors duration-500 group-hover:bg-foreground/3"
                    spotlightColor="rgba(255, 255, 255, 0.05)"
                  >
                    <div className="flex flex-col gap-2 md:gap-4 items-start w-full h-full">
                      <div className="w-12 h-12 rounded-xl bg-background border md:border-border flex items-center justify-center mb-1 shadow-sm group-hover:scale-110 md:group-hover:border-indigo-500/30 border-indigo-500/30 shadow-indigo-500/20 md:group-hover:shadow-indigo-500/20 transition-all duration-250">
                        <MessageSquare className="w-6 h-6 text-indigo-500" />
                      </div>
                      <div>
                        <span className="text-[10px] font-heading font-extrabold text-indigo-500 uppercase tracking-widest bg-indigo-500/10 border border-indigo-500/15 px-2.5 py-0.5 rounded-full">
                          Trusted Voice
                        </span>
                        <h4 className="text-md sm:text-lg font-heading font-bold text-foreground mt-3 leading-snug">
                          X/Twitter & LinkedIn Tech Influencers
                        </h4>
                      </div>
                      <p className="text-muted text-xs sm:text-sm font-body leading-relaxed">
                        Your threads and posts reach thousands of developers
                        daily. One authentic "here's what I used to ship my
                        SaaS" post with your affiliate link can generate dozens
                        of clicks that convert over 180 days. A single
                        well-crafted thread with 100K impressions is{" "}
                        <strong className="text-foreground">
                          ~$2,175+ in commissions.
                        </strong>{" "}
                        Your influence is the asset. Vibe44 monetizes it.
                      </p>
                    </div>
                  </SpotlightCard>
                </SpotlightCard>
              </BorderGlow>
            </StaggerItemScale>
          </StaggerGroup>
        </div>
      </SectionWrapper>

      {/* CALCULATOR SECTION */}
      <SectionWrapper
        id="calculator"
        className="relative py-12 md:py-20 px-2 md:px-28 max-w-8xl mx-auto overflow-hidden"
      >
        <div className="max-w-8xl mx-auto relative z-10">
          {/* Atmospheric subtle glow inside calculator */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

          <div className="text-center mb-6 md:mb-8 mx-auto">
            <h3 className="text-xs md:text-sm font-heading text-muted mb-2 md:mb-3 tracking-widest uppercase flex items-center justify-center gap-2">
              <span className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-cyan-500 dark:bg-cyan-400 animate-pulse shadow-[0_0_8px_rgba(0,224,255,0.5)]" />
              EARNINGS ESTIMATOR
            </h3>
            <h2 className="text-3xl sm:text-5xl font-heading mb-2 leading-[1.05] font-semibold max-w-full mx-auto">
              <ShinyText text="See How Much Your" className="text-foreground" />{" "}
              <span className="md:hidden inline">
                <br />
              </span>
              <span className="text-gradient">Referrals are Worth!</span>
            </h2>
            <p className="text-muted text-sm leading-snug md:text-lg font-body mx-auto max-w-full sm:max-w-xl md:max-w-5xl px-2 sm:px-4">
              Drag the sliders below to model your monthly referral volume.
              Watch the numbers — even a handful of sales per month adds up to
              serious annual income.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Column: Visual Sliders & Clickers (7 Cols) */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              {/* Starter Pack Card */}
              <div className="glass-panel border border-border/50 rounded-2xl p-5 sm:p-6 shadow-sm shadow-black/5 hover:border-accent/35 transition-colors relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full blur-xl pointer-events-none" />

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                      <Rocket className="w-5 h-5 text-blue-500" />
                    </div>
                    <div>
                      <h4 className="font-heading font-bold text-foreground text-md sm:text-lg">
                        Starter License
                      </h4>
                      <p className="text-xs text-muted font-body">
                        Solo developers & side projects (${STARTER_PRICE})
                      </p>
                    </div>
                  </div>

                  {/* Highlighting Payout */}
                  <span className="self-start sm:self-auto text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm shadow-emerald-500/5 font-heading">
                    + ${STARTER_COMMISSION}/sale
                  </span>
                </div>

                <div className="flex items-center gap-4 mt-4">
                  {/* Slider Control */}
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={starterSales}
                    onChange={(e) => setStarterSales(parseInt(e.target.value))}
                    className="w-full h-1.5 accent-accent bg-border rounded-lg cursor-pointer transition-all hover:bg-border/80"
                  />

                  {/* Manual Clickers */}
                  <div className="flex items-center bg-foreground/4 border border-border/80 rounded-xl p-1 shadow-inner shrink-0">
                    <button
                      onClick={() =>
                        setStarterSales(Math.max(0, starterSales - 1))
                      }
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-muted hover:text-foreground hover:bg-foreground/5 transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
                      aria-label="Decrease Starter sales"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-10 text-center font-heading font-bold text-foreground text-sm">
                      {starterSales}
                    </span>
                    <button
                      onClick={() =>
                        setStarterSales(Math.min(100, starterSales + 1))
                      }
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-muted hover:text-foreground hover:bg-foreground/5 transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
                      aria-label="Increase Starter sales"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Growth Pack Card */}
              <div className="glass-panel border border-border/50 rounded-2xl p-5 sm:p-6 shadow-sm shadow-black/5 hover:border-accent/35 transition-colors relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 rounded-full blur-xl pointer-events-none" />

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
                      <Zap className="w-5 h-5 text-purple-500" />
                    </div>
                    <div>
                      <h4 className="font-heading font-bold text-foreground text-md sm:text-lg">
                        Growth License
                      </h4>
                      <p className="text-xs text-muted font-body">
                        Teams & scaling startups (${GROWTH_PRICE})
                      </p>
                    </div>
                  </div>

                  {/* Highlighting Payout */}
                  <span className="self-start sm:self-auto text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm shadow-emerald-500/5 font-heading">
                    + ${GROWTH_COMMISSION}/sale
                  </span>
                </div>

                <div className="flex items-center gap-4 mt-4">
                  {/* Slider Control */}
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={growthSales}
                    onChange={(e) => setGrowthSales(parseInt(e.target.value))}
                    className="w-full h-1.5 accent-accent bg-border rounded-lg cursor-pointer transition-all hover:bg-border/80"
                  />

                  {/* Manual Clickers */}
                  <div className="flex items-center bg-foreground/4 border border-border/80 rounded-xl p-1 shadow-inner shrink-0">
                    <button
                      onClick={() =>
                        setGrowthSales(Math.max(0, growthSales - 1))
                      }
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-muted hover:text-foreground hover:bg-foreground/5 transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
                      aria-label="Decrease Growth sales"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-10 text-center font-heading font-bold text-foreground text-sm">
                      {growthSales}
                    </span>
                    <button
                      onClick={() =>
                        setGrowthSales(Math.min(100, growthSales + 1))
                      }
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-muted hover:text-foreground hover:bg-foreground/5 transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
                      aria-label="Increase Growth sales"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Agency Pack Card */}
              <div className="glass-panel border border-border/50 rounded-2xl p-5 sm:p-6 shadow-sm shadow-black/5 hover:border-accent/35 transition-colors relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/5 rounded-full blur-xl pointer-events-none" />

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
                      <Users className="w-5 h-5 text-cyan-500" />
                    </div>
                    <div>
                      <h4 className="font-heading font-bold text-foreground text-md sm:text-lg">
                        Agency License
                      </h4>
                      <p className="text-xs text-muted font-body">
                        Unlimited client builds (${AGENCY_PRICE})
                      </p>
                    </div>
                  </div>

                  {/* Highlighting Payout */}
                  <span className="self-start sm:self-auto text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm shadow-emerald-500/5 font-heading">
                    + ${AGENCY_COMMISSION}/sale
                  </span>
                </div>

                <div className="flex items-center gap-4 mt-4">
                  {/* Slider Control */}
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={agencySales}
                    onChange={(e) => setAgencySales(parseInt(e.target.value))}
                    className="w-full h-1.5 accent-accent bg-border rounded-lg cursor-pointer transition-all hover:bg-border/80"
                  />
                  {/* Manual Clickers */}
                  <div className="flex items-center bg-foreground/4 border border-border/80 rounded-xl p-1 shadow-inner shrink-0">
                    <button
                      onClick={() =>
                        setAgencySales(Math.max(0, agencySales - 1))
                      }
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-muted hover:text-foreground hover:bg-foreground/5 transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
                      aria-label="Decrease Agency sales"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-10 text-center font-heading font-bold text-foreground text-sm">
                      {agencySales}
                    </span>
                    <button
                      onClick={() =>
                        setAgencySales(Math.min(100, agencySales + 1))
                      }
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-muted hover:text-foreground hover:bg-foreground/5 transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
                      aria-label="Increase Agency sales"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Earnings Outputs & Gamification (5 Cols) */}
            <div className="lg:col-span-5 h-full">
              <BorderGlow
                backgroundColor="var(--background)"
                glowColor="280 100% 60%"
                borderRadius={32}
                className="h-full shadow-2xl shadow-accent/15"
              >
                <div className="card-glass p-6 sm:p-8 flex flex-col justify-between h-full bg-linear-to-br from-accent/5 via-foreground/2 to-transparent border border-accent/20 rounded-[inherit] overflow-hidden relative">
                  {/* Inner glow accent */}
                  <div className="absolute inset-0 bg-accent/2 mix-blend-soft-light opacity-50 blur-lg pointer-events-none" />

                  {/* Output Header */}
                  <div className="flex flex-col gap-6 relative z-10">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-heading font-extrabold text-accent uppercase tracking-widest bg-accent/8 border border-accent/15 px-3 py-1 rounded-full">
                        Your Projected Commissions
                      </span>
                      <DollarSign className="w-5 h-5 text-accent animate-pulse" />
                    </div>

                    {/* Passive Earnings Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Monthly Passive */}
                      <div className="p-4 rounded-xl bg-foreground/3 border border-border/60 text-center flex flex-col items-center gap-1.5 shadow-sm">
                        <span className="text-[11px] font-heading font-bold text-muted uppercase tracking-wider">
                          Monthly Income
                        </span>
                        <span className="text-3xl sm:text-4xl font-heading font-extrabold text-gradient tracking-tight">
                          ${totalMonthlyEarnings.toLocaleString()}
                        </span>
                      </div>

                      {/* Annual Passive */}
                      <div className="p-4 rounded-xl bg-foreground/3 border border-border/60 text-center flex flex-col items-center gap-1.5 shadow-sm">
                        <span className="text-[11px] font-heading font-bold text-muted uppercase tracking-wider">
                          Annual Income
                        </span>
                        <span className="text-3xl sm:text-4xl font-heading font-extrabold text-foreground tracking-tight">
                          ${totalAnnualEarnings.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Gamified Levels Progress */}
                  <div className="mt-8 border-t border-muted/15 pt-6 relative z-10 flex flex-col gap-3">
                    {(() => {
                      const totalSales =
                        starterSales + growthSales + agencySales;
                      let tierName = "Bronze Partner";
                      let tierColor =
                        "text-orange-500 border-orange-500/20 bg-orange-500/5";
                      let progressPercent = 0;
                      let nextMilestone = "";

                      if (totalSales >= 25) {
                        tierName = "Vibe44 Elite Partner 👑";
                        tierColor =
                          "text-amber-500 border-amber-500/20 bg-amber-500/5";
                        progressPercent = 100;
                        nextMilestone =
                          "You've reached the top. Elite status unlocked — maximum recognition.";
                      } else if (totalSales >= 12) {
                        tierName = "Gold Partner 🌟";
                        tierColor =
                          "text-yellow-500 border-yellow-500/20 bg-yellow-500/5";
                        progressPercent = 70;
                        nextMilestone = `${25 - totalSales} more referrals to unlock Vibe44 Elite status!`;
                      } else if (totalSales >= 5) {
                        tierName = "Silver Partner 🥈";
                        tierColor =
                          "text-slate-400 border-slate-400/20 bg-slate-400/5";
                        progressPercent = 40;
                        nextMilestone = `${12 - totalSales} more referrals to reach Gold Partner!`;
                      } else {
                        tierName = "Bronze Partner 🥉";
                        tierColor =
                          "text-orange-600 dark:text-orange-400 border-orange-500/20 bg-orange-500/5";
                        progressPercent = 15;
                        nextMilestone = `${5 - totalSales} more referrals to unlock Silver Partner!`;
                      }

                      return (
                        <>
                          <div className="flex items-center justify-between font-heading text-xs sm:text-sm font-semibold">
                            <span className="text-foreground">
                              Partner Tier:
                            </span>
                            <span
                              className={`px-2.5 py-0.5 rounded border ${tierColor}`}
                            >
                              {tierName}
                            </span>
                          </div>

                          {/* Progress bar visual */}
                          <div className="w-full h-2 rounded-full bg-foreground/5 border border-border/50 relative overflow-hidden shadow-inner">
                            <div
                              className="h-full bg-linear-to-r from-accent to-[#a855f7] rounded-full transition-all duration-500 ease-out shadow-[0_0_8px_rgba(143,0,255,0.4)]"
                              style={{ width: `${progressPercent}%` }}
                            />
                          </div>

                          <span className="text-sm flex items-center justify-center gap-1.5 text-muted font-body text-center mt-1 tracking-wide font-medium">
                            <DollarSign className="w-4 h-4 text-accent" />{" "}
                            {nextMilestone}
                          </span>
                        </>
                      );
                    })()}
                  </div>

                  {/* Wide Interactive Milestone Box */}
                  <div className="mt-6 pt-5 border-t border-muted/15 relative z-10">
                    <div className="flex gap-1.5 p-3.5 rounded-xl border border-accent/15 bg-accent/5 backdrop-blur-md shadow-sm items-start text-xs text-muted font-body leading-relaxed max-w-full">
                      <Trophy className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                      <div>
                        Just <strong>{growthSales || 1} Growth</strong> +{" "}
                        <strong>{agencySales || 1} Agency</strong> referral
                        {(growthSales || 1) + (agencySales || 1) > 2
                          ? "s"
                          : ""}{" "}
                        per month is{" "}
                        <strong>
                          $
                          {(
                            (growthSales || 1) * GROWTH_COMMISSION +
                            (agencySales || 1) * AGENCY_COMMISSION
                          ).toLocaleString()}
                          /mo
                        </strong>{" "}
                        deposited directly into your bank account. That's real
                        money for recommending an awesome product that
                        developers already want.
                      </div>
                    </div>
                  </div>
                </div>
              </BorderGlow>
            </div>
          </div>
          {/* Legal Payout Disclaimer */}
          <div className="mt-8 text-center relative z-10 mx-auto px-4">
            <p className="text-xs text-muted/75 font-body leading-relaxed">
              <strong>Earnings Disclaimer:</strong> Revenue projections above
              are for illustrative purposes only. Actual earnings depend on your
              referral volume, conversion rates, and compliance with program
              terms. Commissions are subject to standard 7–12 day hold period, a
              $50 USD/EUR minimum payout threshold, and identity verification
              (KYC) before first withdrawal. Payouts are processed on the 1st
              and 15th of each month per Creem's Partner Network Terms of
              Service.
            </p>
          </div>
        </div>
      </SectionWrapper>

      {/* HOW IT WORKS SECTION */}
      <SectionWrapper
        id="how-it-works"
        className="relative py-8 md:py-12 px-2 md:px-28 max-w-8xl mx-auto overflow-hidden"
      >
        <div className="text-center mb-6 md:mb-8 mx-auto">
          <h3 className="text-xs md:text-sm font-heading text-muted mb-2 md:mb-3 tracking-widest uppercase flex items-center justify-center gap-2">
            <span className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-purple-500 dark:bg-purple-400 animate-pulse shadow-[0_0_8px_rgba(143,0,255,0.5)]" />
            PARTNER FLOW
          </h3>
          <h2 className="text-3xl sm:text-5xl font-heading mb-2 leading-[1.05] font-semibold max-w-full mx-auto">
            <ShinyText
              text="From Sign-up to Payday in"
              className="text-foreground"
            />{" "}
            <span className="text-gradient">Just 3 Simple Steps.</span>
          </h2>
          <p className="text-muted text-sm leading-snug md:text-lg font-body mx-auto max-w-full md:max-w-6xl">
            Apply today to secure your partner spot. We manually verify and
            approve applications within 48 hours to maintain the highest quality
            standards for our partner network.
          </p>
        </div>

        <div className="max-w-8xl w-full mx-auto relative z-10">
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {/* Step 1 Card */}
            <ScrollReveal
              yOffset={20}
              duration={0.5}
              delay={0}
              className="h-full"
            >
              <BorderGlow borderRadius={24} className="h-full group">
                <SpotlightCard
                  className="card-glass p-8 h-full bg-foreground/2 rounded-[inherit] flex flex-col items-start justify-between transition-colors duration-500 group-hover:bg-foreground/3 relative overflow-hidden"
                  spotlightColor="rgba(255, 255, 255, 0.05)"
                >
                  {/* Step Number Background */}
                  <div className="absolute -top-4.5 -right-2 text-9xl font-bold text-foreground/5 dark:text-foreground/5 select-none pointer-events-none font-heading transition-transform duration-500 group-hover:scale-110 group-hover:text-foreground/2 dark:group-hover:text-foreground/2">
                    01
                  </div>

                  <div className="flex flex-col items-start gap-4 w-full relative z-10">
                    <div className="w-12 h-12 rounded-xl bg-background border border-border/50 flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 group-hover:border-accent/30 group-hover:shadow-accent/20 transition-all duration-500 relative z-10">
                      <UserPlus className="w-6 h-6 text-foreground group-hover:text-accent transition-colors duration-500 animate-pulse" />
                    </div>

                    <h3 className="text-2xl font-heading font-semibold text-accent relative z-10">
                      Apply as a Partner
                    </h3>
                    <p className="text-muted leading-relaxed text-md font-body relative z-10">
                      Click the "Apply Now" button and fill out the quick
                      partner application form. Share details about your brand,
                      company name, target audience, and marketing channels.
                    </p>
                  </div>
                </SpotlightCard>
              </BorderGlow>
            </ScrollReveal>

            {/* Step 2 Card */}
            <ScrollReveal
              yOffset={20}
              duration={0.5}
              delay={0.1}
              className="h-full"
            >
              <BorderGlow borderRadius={24} className="h-full group">
                <SpotlightCard
                  className="card-glass p-8 h-full bg-foreground/2 rounded-[inherit] flex flex-col items-start justify-between transition-colors duration-500 group-hover:bg-foreground/3 relative overflow-hidden"
                  spotlightColor="rgba(255, 255, 255, 0.05)"
                >
                  {/* Step Number Background */}
                  <div className="absolute -top-4.5 -right-2 text-9xl font-bold text-foreground/5 dark:text-foreground/5 select-none pointer-events-none font-heading transition-transform duration-500 group-hover:scale-110 group-hover:text-foreground/2 dark:group-hover:text-foreground/2">
                    02
                  </div>
                  <div className="flex flex-col items-start gap-4 w-full relative z-10">
                    <div className="w-12 h-12 rounded-xl bg-background border border-border/50 flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 group-hover:border-accent/30 group-hover:shadow-accent/20 transition-all duration-500 relative z-10">
                      <ShieldCheck className="w-6 h-6 text-foreground group-hover:text-accent transition-colors duration-500 animate-pulse" />
                    </div>
                    <h3 className="text-2xl font-heading font-semibold text-accent relative z-10">
                      Wait until Approved
                    </h3>
                    <p className="text-muted leading-relaxed text-md font-body relative z-10">
                      I review every application very carefully to ensure the
                      best fit between the partners and Vibe44 ecosystem. Once
                      approved, you'll receive an invitation to join the
                      program.
                    </p>
                  </div>
                </SpotlightCard>
              </BorderGlow>
            </ScrollReveal>

            {/* Step 3 Card */}
            <ScrollReveal
              yOffset={20}
              duration={0.5}
              delay={0.2}
              className="h-full sm:col-span-2 md:col-span-1"
            >
              <BorderGlow borderRadius={24} className="h-full group">
                <SpotlightCard
                  className="card-glass p-8 h-full bg-foreground/2 rounded-[inherit] flex flex-col items-start justify-between transition-colors duration-500 group-hover:bg-foreground/3 relative overflow-hidden"
                  spotlightColor="rgba(255, 255, 255, 0.05)"
                >
                  {/* Step Number Background */}
                  <div className="absolute -top-4.5 -right-2 text-9xl font-bold text-foreground/5 dark:text-foreground/5 select-none pointer-events-none font-heading transition-transform duration-500 group-hover:scale-110 group-hover:text-foreground/2 dark:group-hover:text-foreground/2">
                    03
                  </div>

                  <div className="flex flex-col items-start gap-4 w-full relative z-10">
                    <div className="w-12 h-12 rounded-xl bg-background border border-border/50 flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 group-hover:border-accent/30 group-hover:shadow-accent/20 transition-all duration-500 relative z-10">
                      <DollarSign className="w-6 h-6 text-foreground group-hover:text-accent transition-colors duration-500 animate-pulse" />
                    </div>

                    <h3 className="text-2xl font-heading font-semibold text-accent relative z-10">
                      Start Earning 44%
                    </h3>
                    <p className="text-muted leading-relaxed text-md font-body relative z-10">
                      Accept the invite, sign in, and immediately fetch your
                      tracking links from the dashboard. Track conversions in
                      real-time and get automated monthly payout direct
                      deposits.
                    </p>
                  </div>
                </SpotlightCard>
              </BorderGlow>
            </ScrollReveal>
          </div>
        </div>
      </SectionWrapper>

      {/* FAQ SECTION */}
      <SectionWrapper className="relative pt-8 md:pt-12 px-2 md:px-28 max-w-8xl mx-auto overflow-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
        <div className="max-w-8xl mx-auto">
          <div className="text-center mb-6 md:mb-8 mx-auto">
            <h3 className="text-xs md:text-sm font-heading text-muted mb-2 tracking-widest uppercase flex items-center justify-center gap-2">
              <span className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-orange-600 dark:bg-orange-400 animate-pulse shadow-[0_0_8px_rgba(249,115,22,0.5)]" />
              FAQ
            </h3>
            <h2 className="text-3xl md:text-5xl font-heading mb-2 leading-[1.05] font-semibold">
              <ShinyText text="No Secrets Kept." className="text-foreground" />{" "}
              <span className="text-gradient">Just Crystal Clear Answers.</span>
            </h2>
            <p className="text-muted text-sm leading-snug md:text-lg font-body mx-auto max-w-full md:max-w-6xl md:px-8">
              Everything you need to know about the Vibe44 Partner Program,
              tracking details, payout cycles, and guidelines to help you start
              earning passive income seamlessly.
            </p>
          </div>

          <div className="max-w-8xl w-full mx-auto relative border border-muted/20 rounded-3xl overflow-hidden shadow-2xl shadow-accent/5 group px-0.5 md:px-0 z-10">
            <div className="absolute inset-0 bg-accent/5 rounded-3xl blur-2xl transition-colors duration-500" />
            <SpotlightCard
              spotlightColor="rgba(255, 255, 255, 0.05)"
              className="card-glass py-3.5 px-2 md:p-6"
            >
              <FAQList faqs={faqs} />
            </SpotlightCard>
          </div>

          {/* Community CTA */}
          <div className="mt-3 md:mt-6 text-center px-1 relative z-10">
            <p className="text-muted font-body text-sm md:text-lg">
              Still got questions? Hop into the official{" "}
              <Link
                href="https://discord.gg/gG5ahdbtG"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline font-medium"
              >
                Vibe44 Discord Community
              </Link>{" "}
              & chat with me directly. Don't worry, it's FREE to join!
            </p>
          </div>
        </div>
      </SectionWrapper>

      {/* FINAL CALL TO ACTION */}
      <SectionWrapper className="relative py-8 md:py-12 px-2 md:px-28 max-w-8xl mx-auto z-10">
        <BorderGlow
          backgroundColor="var(--background)"
          glowColor="280 100% 60%"
          borderRadius={32}
          className="shadow-2xl shadow-accent/10"
        >
          <SpotlightCard
            className="px-2 sm:px-4 md:px-16 py-6 sm:py-8 md:py-12 bg-linear-to-br from-accent/5 via-foreground/2 to-transparent rounded-[inherit] relative overflow-hidden border border-accent/20"
            spotlightColor="290 100% 60%"
          >
            {/* Decorative background elements */}
            <div className="absolute top-0 right-0 w-125 h-125 bg-accent/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-125 h-125 bg-accent/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2 pointer-events-none" />

            <div className="relative z-10">
              {/* Two-column layout: Copy left, Action right */}
              <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-6 items-center">
                {/* Left: Headline + Copy */}
                <div className="md:text-left text-center flex flex-col items-center md:items-start max-w-full md:max-w-3xl ">
                  <div className="hidden justify-center sm:flex w-fit items-center whitespace-nowrap leading-none flex-wrap px-4 py-2 rounded-full bg-foreground/5 border border-border/50 text-sm md:text-md font-semibold font-heading text-muted sm:mb-2 md:mb-4 backdrop-blur-md">
                    <span className="relative flex h-2 w-2 mr-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                    </span>
                    Applications Open —
                    <span className="text-gradient ml-1">
                      Limited Partner Spots.
                    </span>
                    🔥
                  </div>

                  <div className="flex sm:hidden w-fit font-semibold items-center whitespace-nowrap leading-none gap-2 px-4 py-2 rounded-full bg-foreground/5 border border-border/50 text-xs sm:text-md font-heading text-muted mb-2 backdrop-blur-md">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                    </span>
                    <p>
                      Applications Open —{" "}
                      <span className="text-gradient">Limited Spots.</span> 🔥
                    </p>
                  </div>

                  <h2 className="text-3xl sm:text-6xl md:text-7xl font-heading font-bold tracking-tight leading-[1.05] mb-2 md:mb-4">
                    <ShinyText
                      text="Turn Your Reach into"
                      className="text-foreground"
                    />
                    <br />
                    <span className="text-gradient">Free Passive Income.</span>
                  </h2>

                  <p className="text-muted text-md md:text-xl leading-snug font-body max-w-full">
                    Every developer in your audience who's about to rebuild
                    auth, payments, database, email, and more from scratch is a{" "}
                    <b>$87</b> to <b>$439</b> commission you're missing. Sign up
                    in 60 seconds, get approved, drop your link, and let us
                    handle the rest.
                  </p>
                </div>

                {/* Right: CTA Action Area */}
                <div className="flex flex-col items-center gap-2 md:gap-4 md:min-w-62.5 mt-0 md:mt-10">
                  <MagneticButton>
                    <button
                      onClick={() => setIsModalOpen(true)}
                      className="group w-full md:w-auto px-6 py-3 md:px-8 md:py-4 bg-accent text-background font-heading font-semibold text-md md:text-lg rounded-xl leading-none hover:bg-accent/90 active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-md md:shadow-xl shadow-accent/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
                    >
                      Start Earning 44% Today
                      <ExternalLink className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </MagneticButton>
                  <div className="flex items-center gap-1 text-muted font-heading font-medium text-sm md:text-base">
                    <Link
                      href="https://affiliates.creem.io/sign-in"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted hover:text-accent font-heading font-medium transition-colors mt-0.5 cursor-pointer"
                    >
                      Already approved? Log in →
                    </Link>
                  </div>
                </div>
              </div>

              {/* Bottom: Wide trust strip */}
              <div className="mt-10 pt-10 border-t justify-center border-muted/15 hidden md:flex flex-wrap items-center gap-x-8 text-md font-heading text-muted/90">
                {[
                  { color: "bg-green-500", label: "44% Commission Rate" },
                  { color: "bg-accent", label: "180-Day Cookie Window" },
                  { color: "bg-green-500", label: "Bi-Monthly Payouts" },
                  { color: "bg-accent", label: "Real-Time Dashboard" },
                  { color: "bg-green-500", label: "No Earning Cap" },
                ].map((stat, i) => (
                  <span key={i} className="flex items-center gap-2">
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${stat.color}`}
                    />
                    {stat.label}
                  </span>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </BorderGlow>
      </SectionWrapper>
      <LogoMarquee />
      <Footer />

      <PartnerApplicationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </main>
  );
}
