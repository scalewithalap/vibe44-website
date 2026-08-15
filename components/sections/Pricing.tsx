import { BorderGlow } from "@/components/ui/BorderGlow";
import { MagneticButton } from "../ui/MagneticButton";
import { ShinyText } from "@/components/ui/ShinyText";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { PricingBanner } from "@/components/ui/PricingBanner";
import {
  Brain,
  MessageSquare,
  Wrench,
  LayoutTemplate,
  RefreshCw,
  User,
  Zap,
  Briefcase,
  LifeBuoy,
  Crown,
  Rocket,
  TrendingUp,
  Building2,
  Users,
  Mail,
  StarsIcon,
  CodeXml,
  Copyright,
  PhoneCall,
  ShieldCheck,
  CheckCircle,
} from "lucide-react";
import { CheckoutLink } from "@/components/ui/CheckoutLink";

const COMPARISON_FEATURES = [
  {
    feature: "Developer Seats",
    starter: "1",
    growth: "6",
    agency: "12",
    custom: "Unlimited",
    highlight: true,
  },
  {
    feature: "Initial Cost",
    starter: "$197",
    growth: "$497",
    agency: "$997",
    custom: "$30,000+ or 4-6 weeks",
  },
  {
    feature: "Time to Market",
    starter: "Days",
    growth: "Days",
    agency: "Days",
    custom: "Months sometimes Years",
    highlight: true,
  },
  {
    feature: "Project Deployments",
    starter: "Unlimited",
    growth: "Unlimited",
    agency: "Unlimited",
    custom: "Unlimited",
  },
  {
    feature: "Support Level",
    starter: "Standard (6 months)",
    growth: "Priority Email (9 months)",
    agency: "Priority Email (12 months)",
    custom: "None (Self-maintained)",
    highlight: true,
  },
  {
    feature: "White-Label & Client Delivery",
    starter: "—",
    growth: "—",
    agency: "Yes",
    custom: "Yes (100% Custom)",
  },
  {
    feature: "Lifetime Updates",
    starter: "Yes",
    growth: "Yes",
    agency: "Yes",
    custom: "No (Your responsibility)",
    highlight: true,
  },
  {
    feature: "Custom Feature Development",
    starter: "—",
    growth: "—",
    agency: "Available (Chargeable)",
    custom: "Yes (100% Custom)",
  },
  {
    feature: "Architecture Consultation",
    starter: "—",
    growth: "30-min Onboarding",
    agency: "30-min Onboarding",
    custom: "—",
    highlight: true,
  },
];

export function Pricing() {
  return (
    <section className="relative py-8 md:py-12 px-2 md:px-28 max-w-8xl mx-auto overflow-hidden">
      {/* Section Header */}
      <div className="text-center mb-4 md:mb-16 mx-auto">
        <p className="text-xs md:text-sm font-heading text-muted mb-2 md:mb-3 tracking-widest uppercase flex items-center justify-center gap-2">
          <span className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-orange-600 dark:bg-orange-400 animate-pulse shadow-[0_0_8px_rgba(249,115,22,0.5)]" />
          SIMPLE PRICING
        </p>
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-heading mb-2 leading-[1.05] font-semibold px-2">
          <ShinyText text="Pay Once." className="text-foreground" />{" "}
          <span className="text-gradient">
            Build Unlimited Projects, Forever.
          </span>
        </h2>
        <p className="text-muted text-sm leading-snug md:text-lg font-body mx-auto max-w-full md:max-w-6xl px-2 md:px-8">
          Licensing is simple - developer seats govern repository access, not
          your ambition. Launch unlimited projects and scale to millions of
          users without ever paying me a subscription fee. You only pay for the
          third-party services your stack requires.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-8xl mx-auto items-stretch">
        {/* Starter */}
        <div className="h-fit">
          <div className="h-full flex flex-col transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-foreground/5 hover:z-20 relative rounded-3xl group">
            <div className="absolute inset-0 bg-linear-to-b from-foreground/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none" />
            <BorderGlow
              backgroundColor="var(--background)"
              glowColor="220 100% 60%"
              borderRadius={24}
              className="h-full flex-1"
            >
              <SpotlightCard
                className="card-glass h-full p-6 pb-4 sm:p-8 sm:pb-8 flex flex-col bg-background/40 backdrop-blur-xl border border-border/50 ring-1 ring-white/5 rounded-[inherit] shadow-inner shadow-white/5"
                spotlightColor="rgba(255, 255, 255, 0.05)"
              >
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-foreground/5 border border-border/50 flex items-center justify-center shadow-sm shadow-black/5 ring-1 ring-white/5">
                    <Rocket className="w-6 h-6 text-foreground/70" />
                  </div>
                  <div>
                    <div className="text-lg font-heading font-bold text-foreground tracking-tight">
                      Starter
                    </div>
                    <div className="text-xs text-muted font-body">
                      Perfect for solo builders.
                    </div>
                  </div>
                </div>

                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-5xl font-heading text-foreground font-extrabold tracking-tighter">
                    $197
                  </span>
                  <span className="text-2xl text-muted line-through font-heading font-medium decoration-red-700">
                    $329
                  </span>
                </div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full">
                    Save 40%
                  </span>
                  <span className="text-xs text-muted font-body">
                    One-time payment
                  </span>
                </div>

                <div className="h-px w-full bg-linear-to-r from-transparent via-border/80 to-transparent mb-2 mt-1" />

                <ul className="space-y-2 text-sm text-foreground/80 font-body relative z-10">
                  {[
                    {
                      icon: User,
                      text: "1 Developer Seat (GitHub Access)",
                      highlight: true,
                    },
                    {
                      icon: Zap,
                      text: "Unlimited Personal Projects",
                      highlight: true,
                    },
                    {
                      icon: Copyright,
                      text: "Commercial Use Allowed",
                      highlight: true,
                    },
                    {
                      icon: CodeXml,
                      text: "Full Source Code Ownership",
                      highlight: true,
                    },
                    {
                      icon: RefreshCw,
                      text: "Lifetime Updates & Free Upgrades",
                      highlight: true,
                    },
                    {
                      icon: Crown,
                      text: "Private Discord Support Channel",
                      highlight: true,
                    },
                    {
                      icon: LifeBuoy,
                      text: "Standard Email Support — 6 months",
                      highlight: true,
                    },
                  ].map((item, i) => (
                    <li
                      key={i}
                      className="flex gap-3 items-start py-2.25 px-2 -mx-2 rounded-xl hover:bg-accent/4 transition-all duration-200 group/item cursor-default"
                    >
                      <div
                        className={`shrink-0 w-6.5 h-6.5 rounded-lg flex items-center justify-center transition-all duration-200 ${item.highlight ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 ring-1 ring-emerald-500/20 group-hover/item:bg-emerald-500/15" : "bg-foreground/4 text-muted group-hover/item:text-foreground group-hover/item:bg-foreground/8 ring-1 ring-white/5"}`}
                      >
                        <item.icon className="w-3.5 h-3.5" aria-hidden="true" />
                      </div>
                      <span className="group-hover/item:text-foreground transition-colors mt-1 font-medium text-foreground">
                        {item.text}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-4">
                  <CheckoutLink
                    productId={
                      process.env.NEXT_PUBLIC_CREEM_PRODUCT_ID_STARTER!
                    }
                  >
                    <button
                      aria-label="Get Starter plan for $197"
                      className="w-full py-3 rounded-xl leading-none border border-border bg-foreground/5 hover:bg-foreground/10 active:scale-[0.98] transition-all text-foreground font-heading font-bold text-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent shadow-sm shadow-black/5 flex items-center justify-center gap-2 group/btn"
                    >
                      Start Building Today
                      <span className="group-hover/btn:translate-x-2 transition-transform">
                        →
                      </span>
                    </button>
                  </CheckoutLink>
                  <p className="text-[10px] text-muted/70 text-center mt-3 font-medium tracking-widest uppercase">
                    Pay once, access forever.
                  </p>
                </div>
              </SpotlightCard>
            </BorderGlow>
          </div>
        </div>

        {/* Growth */}
        <div className="h-full">
          <div className="h-full flex flex-col relative z-20 transition-all duration-500 md:-translate-y-8 hover:scale-[1.01] hover:shadow-2xl hover:shadow-accent/20 group rounded-3xl">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-30">
              <div className="absolute inset-0 bg-linear-to-r from-accent to-purple-500 blur-md opacity-40 rounded-full" />
              <div className="relative bg-linear-to-r from-accent to-purple-500 text-background text-xs font-heading font-extrabold px-4 py-1.5 rounded-full uppercase tracking-widest flex items-center gap-1.5 shadow-xl shadow-black/20">
                <StarsIcon className="animate-pulse w-3 h-3" /> BEST SELLER
              </div>
            </div>
            <div className="absolute inset-0 bg-linear-to-b from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none" />
            <BorderGlow
              backgroundColor="var(--background)"
              glowColor="280 100% 60%"
              borderRadius={24}
              className="h-full flex-1 shadow-2xl shadow-accent/10"
            >
              <SpotlightCard
                className="card-glass h-full p-6 pb-4 sm:p-8 sm:pb-8 flex flex-col bg-background/60 backdrop-blur-2xl border-2 border-accent/20 ring-1 ring-white/10 rounded-[inherit] shadow-inner relative overflow-hidden"
                spotlightColor="rgba(168, 85, 247, 0.15)"
              >
                <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />

                <div className="flex items-center gap-3.5 mb-2 relative z-10">
                  <div className="w-12 h-12 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center shadow-sm shadow-accent/10 ring-1 ring-accent/10">
                    <TrendingUp className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <div className="text-lg font-heading font-bold text-foreground tracking-tight">
                      Growth
                    </div>
                    <div className="text-xs text-accent font-body font-medium">
                      Scale faster as a team.
                    </div>
                  </div>
                </div>
                <div className="flex items-baseline gap-2 mb-2 mt-4 relative z-10">
                  <span className="text-6xl font-heading text-foreground font-extrabold tracking-tighter">
                    $497
                  </span>
                  <span className="text-2xl text-muted line-through font-heading font-medium decoration-red-700">
                    $929
                  </span>
                </div>
                <div className="flex items-center gap-2 mb-4 relative z-10">
                  <span className="text-xs font-bold text-background bg-linear-to-r from-accent to-purple-500 px-2.5 py-1 rounded-full shadow-sm shadow-accent/30">
                    Save 46.5%
                  </span>
                  <span className="text-xs text-muted font-body">
                    One-time payment
                  </span>
                </div>

                <div className="h-px w-full bg-linear-to-r from-transparent via-accent/30 to-transparent mt-1 mb-2 relative z-10" />

                <ul className="space-y-2 text-sm text-foreground/80 font-body relative z-10">
                  {[
                    {
                      icon: Users,
                      text: "Up to 6 Developer Seats → ~$83/dev",
                      highlight: true,
                    },
                    {
                      icon: Briefcase,
                      text: "Unlimited Team & Client Projects",
                      highlight: true,
                    },
                    {
                      icon: Copyright,
                      text: "Commercial Use Allowed",
                      highlight: true,
                    },
                    {
                      icon: CodeXml,
                      text: "Full Source Code Ownership",
                      highlight: true,
                    },
                    {
                      icon: RefreshCw,
                      text: "Lifetime Updates & Free Upgrades",
                      highlight: true,
                    },
                    {
                      icon: Crown,
                      text: "Private Discord Support Channel",
                      highlight: true,
                    },
                    {
                      icon: Mail,
                      text: "Priority Email Support — 9 months",
                      highlight: true,
                    },
                    {
                      icon: PhoneCall,
                      text: "30-min Onboarding Consultation Call",
                      highlight: true,
                      bonus: true,
                    },
                  ].map((item, i) => (
                    <li
                      key={i}
                      className={`flex gap-3 items-start py-2 px-2 -mx-2 rounded-xl hover:bg-accent/4 transition-all duration-200 group/item cursor-default`}
                    >
                      <div
                        className={`shrink-0 w-6.5 h-6.5 rounded-lg flex items-center justify-center transition-all duration-200 ${item.bonus ? "bg-amber-500/10 text-amber-600 dark:text-amber-400 ring-1 ring-amber-500/20 group-hover/item:bg-amber-500/15" : item.highlight ? "bg-accent/15 text-accent ring-1 ring-accent/20 group-hover/item:bg-accent/20" : "bg-foreground/4 text-muted group-hover/item:text-foreground group-hover/item:bg-foreground/8 ring-1 ring-white/5"}`}
                      >
                        <item.icon className="w-3.5 h-3.5" aria-hidden="true" />
                      </div>
                      <span
                        className={`transition-colors mt-1 ${item.bonus ? "text-amber-600 dark:text-amber-400 font-medium" : item.highlight ? "font-medium text-foreground" : "group-hover/item:text-foreground"}`}
                      >
                        {item.text}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4">
                  <CheckoutLink
                    productId={process.env.NEXT_PUBLIC_CREEM_PRODUCT_ID_GROWTH!}
                  >
                    <MagneticButton>
                      <button
                        aria-label="Get Growth plan for $497"
                        className="w-full py-3 rounded-xl leading-none border font-bold border-border bg-linear-to-r from-accent to-purple-600 active:scale-[0.98] transition-all text-background font-heading text-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent shadow-sm shadow-black/5 flex items-center justify-center gap-2 group/btn"
                      >
                        Scale Fast — Get Growth
                        <span className="group-hover/btn:translate-x-2 transition-transform">
                          →
                        </span>
                      </button>
                    </MagneticButton>
                  </CheckoutLink>
                  <p className="text-[10px] text-muted/70 text-center mt-3 font-medium tracking-widest uppercase">
                    Pay once, access forever.
                  </p>
                </div>
              </SpotlightCard>
            </BorderGlow>
          </div>
        </div>

        {/* Agency */}
        <div className="h-fit">
          <div className="h-full flex flex-col transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-foreground/5 hover:z-20 relative rounded-3xl group">
            <div className="absolute inset-0 bg-linear-to-b from-foreground/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none" />
            <BorderGlow
              backgroundColor="var(--background)"
              glowColor="220 100% 60%"
              borderRadius={24}
              className="h-full flex-1"
            >
              <SpotlightCard
                className="card-glass h-full p-6 pb-4 sm:p-8 sm:pb-8 flex flex-col bg-background/40 backdrop-blur-xl border border-border/50 ring-1 ring-white/5 rounded-[inherit] shadow-inner shadow-white/5"
                spotlightColor="rgba(255, 255, 255, 0.05)"
              >
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shadow-sm shadow-amber-500/10 ring-1 ring-amber-500/10">
                    <Building2 className="w-6 h-6 text-amber-500" />
                  </div>
                  <div>
                    <div className="text-lg font-heading font-bold text-foreground tracking-tight">
                      Agency
                    </div>
                    <div className="text-xs text-amber-500 font-body font-medium">
                      The Infinite Agency Launchpad.
                    </div>
                  </div>
                </div>

                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-5xl font-heading text-foreground font-extrabold tracking-tighter">
                    $997
                  </span>
                  <span className="text-2xl text-muted line-through font-heading font-medium decoration-red-700">
                    $2,035
                  </span>
                </div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full">
                    Save 51%
                  </span>
                  <span className="text-xs text-muted font-body">
                    One-time payment
                  </span>
                </div>

                <div className="h-px w-full bg-linear-to-r from-transparent via-border/80 to-transparent mb-2 mt-1" />

                <ul className="space-y-2 text-sm text-foreground/80 font-body">
                  {[
                    {
                      icon: Users,
                      text: "Up to 12 Developer Seats → ~$83/dev",
                      highlight: true,
                    },
                    {
                      icon: Briefcase,
                      text: "Unlimited White-label Client Projects",
                      highlight: true,
                    },
                    {
                      icon: CodeXml,
                      text: "Full Source Code Ownership",
                      highlight: true,
                    },
                    {
                      icon: RefreshCw,
                      text: "Lifetime Updates & Free Upgrades",
                      highlight: true,
                    },
                    {
                      icon: Crown,
                      text: "Private Discord Support Channel",
                      highlight: true,
                    },
                    {
                      icon: Mail,
                      text: "Priority Email Support — 12 months",
                      highlight: true,
                    },
                    {
                      icon: PhoneCall,
                      text: "30-min Onboarding Consultation Call",
                      highlight: true,
                      bonus: true,
                    },
                  ].map((item, i) => (
                    <li
                      key={i}
                      className="flex gap-3 items-start py-2.25 px-2 -mx-2 rounded-xl hover:bg-foreground/3 transition-all duration-200 group/item cursor-default"
                    >
                      <div
                        className={`shrink-0 w-6.5 h-6.5 rounded-lg flex items-center justify-center transition-all duration-200 ${item.bonus ? "bg-amber-500/10 text-amber-600 dark:text-amber-400 ring-1 ring-amber-500/20 group-hover/item:bg-amber-500/15" : item.highlight ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 ring-1 ring-emerald-500/20 group-hover/item:bg-emerald-500/15" : "bg-foreground/4 text-muted group-hover/item:text-foreground group-hover/item:bg-foreground/8 ring-1 ring-white/5"}`}
                      >
                        <item.icon className="w-3.5 h-3.5" aria-hidden="true" />
                      </div>
                      <span
                        className={`transition-colors mt-1 font-medium ${item.bonus ? "text-amber-600 dark:text-amber-400" : item.highlight ? "text-foreground font-medium" : "group-hover/item:text-foreground"}`}
                      >
                        {item.text}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-4">
                  <CheckoutLink
                    productId={process.env.NEXT_PUBLIC_CREEM_PRODUCT_ID_AGENCY!}
                  >
                    <button
                      aria-label="Get Agency plan for $997"
                      className="w-full py-3 rounded-xl leading-none border border-border/50 bg-foreground/5 hover:bg-foreground/10 active:scale-[0.98] transition-all text-foreground font-heading font-bold text-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent shadow-sm shadow-black/5 flex items-center justify-center gap-2 group/btn"
                    >
                      Empower Your Team
                      <span className="group-hover/btn:translate-x-2 transition-transform">
                        →
                      </span>
                    </button>
                  </CheckoutLink>
                  <p className="text-[10px] text-muted/70 text-center mt-3 font-medium tracking-widest uppercase">
                    Pay once, access forever.
                  </p>
                </div>
              </SpotlightCard>
            </BorderGlow>
          </div>
        </div>
      </div>

      {/* Pricing Banner */}
      <PricingBanner className="mt-6 md:mt-2" />

      {/* Expert Consulting Section */}
      <div className="mt-6 md:mt-10 max-w-8xl mx-auto relative">
        <SpotlightCard
          spotlightColor="rgba(255, 255, 255, 0.05)"
          className="relative rounded-3xl overflow-hidden w-full border border-muted/25 bg-background md:backdrop-blur-xl shadow-xl shadow-foreground/15"
        >
          <div className="bg-accent/5 relative overflow-hidden">
            {/* Decorative blurs */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-accent/8 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/8 rounded-full blur-[100px] pointer-events-none" />

            <div className="relative z-10 px-4 py-8 sm:py-12 flex flex-col items-center text-center gap-6">
              {/* Badge */}
              <div className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-accent/8 border border-accent/15 ring-1 ring-accent/5 -mb-2">
                <Brain className="w-4 h-4 text-accent" />
                <span className="text-[11px] font-heading font-bold text-accent uppercase tracking-[0.15em]">
                  Expert Consulting
                </span>
              </div>

              {/* Headline */}
              <div className="text-center mx-auto">
                <h2 className="text-2xl sm:text-4xl md:text-5xl font-heading mb-2 leading-[1.05] font-semibold px-2">
                  <ShinyText
                    text="Need Personalized Guidance?"
                    className="text-foreground"
                  />{" "}
                  <span className="hidden sm:inline">
                    <br />
                  </span>
                  <span className="text-gradient">
                    Book a Direct 1-On-1 Session.
                  </span>
                </h2>
                <p className="text-muted text-sm md:text-lg font-body leading-relaxed max-w-full md:max-w-3xl mx-auto">
                  Whether you're launching your first project or scaling an
                  existing one — get dedicated, 1-on-1 expert guidance with
                  architecture, setup, debugging, or scaling — tailored to your
                  unique project.
                </p>
              </div>

              {/* Price + Features Row */}
              <div className="w-full sm:max-w-xl sm:mx-auto md:max-w-4xl md:px-12">
                <div className="flex flex-col sm:flex-row items-center sm:justify-center mx-auto gap-6 sm:gap-10 py-4 md:py-8 px-4 sm:px-10 rounded-2xl bg-foreground/2 border border-border ring-1 ring-white/5">
                  {/* Price block */}
                  <div className="flex flex-col items-center md:items-start gap-1 shrink-0 md:border-r md:border-border/30 md:pr-10">
                    <span className="text-5xl sm:text-6xl font-heading font-extrabold text-gradient md:text-foreground tracking-tighter">
                      $101
                    </span>
                    <span className="text-sm font-body font-medium md:text-xs text-muted">
                      One-time · 45 min session
                    </span>
                  </div>

                  {/* Feature list */}
                  <div className="grid grid-cols-1 md:grid-cols-2 md:gap-x-8 md:gap-y-4 gap-y-2 text-left flex-1">
                    {[
                      { icon: MessageSquare, text: "Technical deep-dive" },
                      { icon: LayoutTemplate, text: "Architecture planning" },
                      { icon: Wrench, text: "Hands-on setup guidance" },
                      { icon: PhoneCall, text: "Private 1-on-1 video call" },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-2.5">
                        <item.icon className="w-4 h-4 text-accent shrink-0" />
                        <span className="text-md text-foreground/80 font-body font-medium">
                          {item.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="flex flex-col items-center gap-4 w-full">
                <CheckoutLink
                  productId={
                    process.env.NEXT_PUBLIC_CREEM_PRODUCT_ID_CONSULTATION_PLAN!
                  }
                >
                  <MagneticButton>
                    <button
                      aria-label="Book consulting call for $101"
                      className="w-full px-6 py-3 rounded-xl leading-none border border-border bg-linear-to-r from-accent to-purple-600 active:scale-[0.98] transition-all text-background font-heading font-bold text-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent shadow-sm shadow-black/5 flex items-center justify-center gap-2 group/btn"
                    >
                      <span className="flex items-center gap-1.5 leading-none cursor-pointer">
                        Book Your Call <PhoneCall className="w-4 h-4" />
                      </span>
                    </button>
                  </MagneticButton>
                </CheckoutLink>
                <div className="flex justify-center items-center gap-2 md:gap-4 text-sm font-medium md:text-md text-muted font-body">
                  <span className="flex items-center text-start gap-1 md:gap-1.5">
                    <CheckCircle className="w-3 h-3 md:w-3.5 md:h-3.5 text-emerald-500 dark:text-emerald-400" />
                    No subscription
                  </span>
                  <span className="w-px h-3 bg-border/80" />
                  <span className="flex items-center text-start gap-1 md:gap-1.5">
                    <ShieldCheck className="w-3 h-3 md:w-3.5 md:h-3.5 text-emerald-500 dark:text-emerald-400" />
                    Secure checkout
                  </span>
                </div>
              </div>
            </div>
          </div>
        </SpotlightCard>
      </div>

      <div className="mt-10 md:mt-16 max-w-8xl mx-auto overflow-x-auto scrollbar-hide relative">
        <div className="sticky left-0 w-full shrink-0 px-4">
          <div className="flex items-center justify-center gap-2 mb-4 md:hidden text-muted text-xs animate-pulse">
            <span>← Scroll to compare →</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-heading text-foreground font-semibold text-center mb-3 underline underline-offset-2 md:mb-6">
            Compare Plans & Custom Builds
          </h3>
        </div>
        <table className="w-full text-left border-collapse min-w-200">
          <thead>
            <tr>
              <th className="p-4 border-b border-border/50 text-muted font-medium w-1/4">
                Features
              </th>
              <th className="p-4 border-b border-border/50 text-foreground font-semibold w-[18%]">
                Starter
              </th>
              <th className="flex items-center gap-1 md:gap-2 p-4 border-b border-border/50 text-accent font-semibold w-[18%] relative">
                Growth
                <div className="border border-accent/30 text-[8px] md:text-[10px] bg-accent text-background px-2 py-0.5 rounded-full font-heading">
                  Popular
                </div>
              </th>
              <th className="p-4 border-b border-border/50 text-foreground font-semibold w-[18%]">
                Agency
              </th>
              <th className="p-4 border-b border-border/50 text-muted font-medium w-[21%]">
                Custom Build
              </th>
            </tr>
          </thead>
          <tbody className="text-sm font-body">
            {COMPARISON_FEATURES.map((row, i) => (
              <tr
                key={i}
                className={`group transition-colors cursor-default ${row.highlight ? "bg-accent/5" : ""}`}
              >
                <td
                  className={`p-4 border-b border-border/50 text-foreground group-hover:bg-foreground/4 transition-colors ${row.highlight ? "font-medium text-accent" : ""}`}
                >
                  {row.feature}
                </td>
                <td className="p-4 border-b border-border/50 text-muted group-hover:bg-foreground/4 group-hover:text-foreground transition-colors">
                  {row.starter}
                </td>
                <td className="p-4 border-b border-border/50 text-accent font-medium group-hover:bg-accent/10 transition-colors">
                  {row.growth}
                </td>
                <td className="p-4 border-b border-border/50 text-muted group-hover:bg-foreground/4 group-hover:text-foreground transition-colors">
                  {row.agency}
                </td>
                <td className="p-4 border-b border-border/50 text-muted group-hover:bg-red-500/10 group-hover:text-red-400 transition-colors relative overflow-hidden">
                  <div className="absolute inset-0 bg-linear-to-r from-transparent via-red-500/5 to-transparent -translate-x-full group-hover:animate-shimmer" />
                  <span className="relative z-10">{row.custom}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
