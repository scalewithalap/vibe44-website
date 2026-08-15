import {
  RevealLine,
  FadeInRight,
  ScaleIn,
  StaggerGroup,
  StaggerItem,
  ScrollReveal,
} from "@/components/ui/Animations";
import { BorderGlow } from "@/components/ui/BorderGlow";
import { ShinyText } from "@/components/ui/ShinyText";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { DollarSign } from "lucide-react";

export function Pain() {
  const timeline = [
    {
      week: "Week 1–2",
      task: "Auth & Security — OAuth, MFA, PKCE, session management, RLS policies.",
    },
    {
      week: "Week 3–4",
      task: "Database & Architecture — Schema design, API routes, middleware, caching.",
    },
    {
      week: "Week 5–7",
      task: "Payments — Stripe webhooks, subscription lifecycle, plan gating, invoicing.",
    },
    {
      week: "Week 8–9",
      task: "Admin Panel — User management, impersonation, audit logging, CMS & many more.",
    },
    {
      week: "Week 10–11",
      task: "AI & Email — Adapters, prompt engineering, vector DB, transactional emails.",
    },
    {
      week: "Week 12",
      task: "UI & Polish — Component library, landing page, responsive design, testing.",
    },
  ];

  const costBreakdown = [
    { title: "Auth & Security (65 hrs)", cost: "~$5,000" },
    { title: "Database & Architecture (55 hrs)", cost: "~$4,000" },
    { title: "Payments & Billing (80 hrs)", cost: "~$6,000" },
    { title: "Admin & User Management (55 hrs)", cost: "~$4,000" },
    { title: "AI Integration (45 hrs)", cost: "~$3,500" },
    { title: "Email & Notifications (30 hrs)", cost: "~$2,000" },
    { title: "DevOps & CI/CD (40 hrs)", cost: "~$3,000" },
    { title: "SEO & Analytics (20 hrs)", cost: "~$1,500" },
    { title: "UI, Landing & Testing (90 hrs)", cost: "~$7,000" },
  ];

  return (
    <section className="relative py-8 md:py-12 px-2 md:px-28 max-w-8xl mx-auto overflow-hidden">
      <div className="text-center mb-6 md:mb-8 mx-auto">
        <h3 className="text-xs md:text-sm font-heading text-muted mb-2 md:mb-3 tracking-widest uppercase flex items-center justify-center gap-2">
          <span className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-orange-600 dark:bg-orange-400 animate-pulse shadow-[0_0_8px_rgba(249,115,22,0.5)]" />
          THE REAL COST
        </h3>
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-heading mb-2 leading-[1.05] font-semibold max-w-full mx-auto px-4">
          <ShinyText
            text="12 Weeks of Grunt Work!"
            className="text-foreground"
          />{" "}
          <span className="hidden sm:inline md:hidden">
            <br />
          </span>{" "}
          <span className="text-gradient">Skip it. Ship what Matters.</span>
        </h2>
        <p className="text-muted text-sm leading-snug md:text-lg font-body mx-auto max-w-full sm:max-w-lg md:max-w-full px-0 md:px-6">
          Stop wasting time setting up authentication, databases, and billing
          logic from scratch. Vibe44 provides the complete production-ready
          boilerplate so you can launch your SaaS in days, not months.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4 sm:gap-8 md:gap-12 items-center">
        <div className="relative">
          <RevealLine className="absolute left-4 top-4 bottom-4 w-px bg-border/80" />
          <div className="space-y-4 md:space-y-8 relative z-10">
            {timeline.map((item, i) => (
              <FadeInRight
                key={i}
                delay={i * 0.1}
                className="flex items-center gap-4"
              >
                <div className="w-8 h-8 rounded-full bg-background border border-border flex items-center justify-center shrink-0 shadow-sm relative">
                  <div className="w-3 h-3 rounded-full bg-orange-600 dark:bg-orange-400 shadow-[0_0_10px_rgba(249,115,22,0.4)] dark:shadow-[0_0_15px_rgba(249,115,22,0.6)]" />
                </div>
                <div className="py-3 px-4 md:p-5 rounded-2xl bg-foreground/2 border border-border/80 flex-1 hover:bg-foreground/4 transition-colors">
                  <span className="text-sm font-heading text-accent mb-1 block font-semibold">
                    {item.week}
                  </span>
                  <span className="text-foreground/80 font-medium font-body">
                    {item.task}
                  </span>
                </div>
              </FadeInRight>
            ))}
          </div>
        </div>

        <ScaleIn className="h-full">
          <BorderGlow
            borderRadius={24}
            glowColor="24 85% 45%"
            className="h-full"
          >
            <SpotlightCard
              spotlightColor="rgba(249, 115, 22, 0.1)"
              className="h-full rounded-[inherit] overflow-hidden"
            >
              <div className="py-6 px-1 md:px-4 md:py-8 h-full bg-linear-to-br from-orange-600/10 dark:from-orange-400/10 via-foreground/2 to-transparent relative flex flex-col">
                <div className="absolute top-0 right-0 w-64 h-64 bg-orange-600/5 dark:bg-orange-400/10 rounded-full blur-[100px]" />
                <div className="flex items-start gap-1.5 md:gap-3">
                  <DollarSign
                    className="ml-2 md:-ml-2 w-8 h-8 md:w-32 md:h-32 text-orange-600 dark:text-orange-400 shrink-0"
                    aria-hidden="true"
                  />
                  <div className="w-full mb-0 md:mb-6">
                    <h4 className="text-2xl md:text-3xl font-heading font-semibold text-accent md:mb-2">
                      The Opportunity Cost
                    </h4>
                    <p className="text-muted text-lg leading-relaxed hidden md:inline font-body">
                      At $75/hr (mid-senior US rate), 12 weeks burns{" "}
                      <strong className="text-foreground font-heading">
                        $36,000
                      </strong>{" "}
                      of engineering capital. None of these differentiate your
                      product or generate revenue.
                    </p>
                  </div>
                </div>
                <p className="md:hidden w-full mt-2 mb-6 px-4 text-muted text-md leading-normal font-body">
                  At $75/hr (mid-senior US rate), 12 weeks burns{" "}
                  <strong className="text-foreground font-heading">
                    $36,000
                  </strong>{" "}
                  of engineering capital. None of these differentiate your
                  product or generate revenue.
                </p>

                <StaggerGroup
                  delayChildren={0.3}
                  staggerDelay={0.1}
                  className="space-y-3 md:space-y-4.5 font-body mb-2 px-4"
                >
                  {costBreakdown.map((item, index) => (
                    <StaggerItem
                      key={index}
                      className={
                        index === costBreakdown.length - 1
                          ? "flex justify-between items-center text-sm md:text-md border-t border-muted/10 py-5 gap-3"
                          : "flex justify-between items-center text-sm md:text-md border-t border-muted/10 pt-5 gap-3"
                      }
                    >
                      <span className="text-foreground">{item.title}</span>
                      <span className="text-red-700 dark:text-red-400 font-semibold font-heading">
                        {item.cost}
                      </span>
                    </StaggerItem>
                  ))}
                </StaggerGroup>

                <ScrollReveal
                  delay={0.25}
                  yOffset={20}
                  className="p-4 md:p-6 mx-3 rounded-2xl bg-background/50 border border-border backdrop-blur-sm"
                >
                  <p className="text-foreground text-md md:text-lg font-medium flex items-start md:items-center gap-2 md:gap-3 font-heading">
                    <span className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-accent animate-pulse shrink-0 mt-2 md:mt-0" />
                    <span>
                      Skip all these costs & save 480 hours for just{" "}
                      <span className="text-gradient font-bold font-heading">
                        $197
                      </span>
                      .
                    </span>
                  </p>
                </ScrollReveal>
              </div>
            </SpotlightCard>
          </BorderGlow>
        </ScaleIn>
      </div>
    </section>
  );
}
