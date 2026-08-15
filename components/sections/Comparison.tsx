import { BorderGlow } from "@/components/ui/BorderGlow";
import { ShinyText } from "@/components/ui/ShinyText";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import {
  ScrollReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/ui/Animations";

export function Comparison() {
  const features = [
    {
      name: "Auth & Security",
      vibe: "OAuth + MFA + PKCE + RLS.",
      build: "10-14 days.",
      other: "Basic OAuth only.",
    },
    {
      name: "Payment Providers",
      vibe: "5 providers, swappable.",
      build: "16-21 days.",
      other: "Max 2 providers.",
    },
    {
      name: "AI Agents & RAG",
      vibe: "4-provider + RAG + Voice.",
      build: "7-10 days.",
      other: "Basic or absent.",
    },
    {
      name: "Super-Admin Panel",
      vibe: "17 modules, ready.",
      build: "14-18 days.",
      other: "Basic CRUD panel.",
    },
    {
      name: "Multi-Tenancy & RBAC",
      vibe: "Complete with RLS.",
      build: "10-14 days.",
      other: "Partial or missing.",
    },
    {
      name: "Enterprise Security",
      vibe: "OWASP 2025 compliant.",
      build: "7-14 days.",
      other: "Rarely audited.",
    },
    {
      name: "Email & Notifications",
      vibe: "4 providers + i18n.",
      build: "7-10 days.",
      other: "1 provider, basic.",
    },
    {
      name: "UI & Component Library",
      vibe: "55+ Shadcn + Dark Mode.",
      build: "7-10 days.",
      other: "Minimal starter UI.",
    },
    {
      name: "Test Coverage",
      vibe: "900+ unit tests included.",
      build: "Ongoing (your backlog).",
      other: "Minimal or none.",
    },
    {
      name: "Analytics Providers",
      vibe: "9 providers, swappable.",
      build: "7-10 days.",
      other: "Basic GA4 only.",
    },
    {
      name: "Background Jobs & Queues",
      vibe: "Trigger.dev or QStash.",
      build: "3-4 days.",
      other: "Manual setup or not at all.",
    },
  ];

  return (
    <section
      id="comparison"
      className="relative py-8 md:py-12 px-2 md:px-28 max-w-8xl mx-auto overflow-hidden"
    >
      <div className="text-center mb-6 md:mb-8 mx-auto">
        <p className="text-xs md:text-sm font-heading text-muted mb-2 md:mb-3 tracking-widest uppercase flex items-center justify-center gap-2">
          <span className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-orange-600 dark:bg-orange-400 animate-pulse shadow-[0_0_8px_rgba(249,115,22,0.5)]" />
          THE OLD WAY VS. VIBE44
        </p>
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-heading mb-2 leading-[1.05] font-semibold px-4">
          <ShinyText
            text="Forget the Inefficient Legacy Grind."
            className="text-foreground"
          />{" "}
          <span className="hidden sm:inline">
            <br />
          </span>{" "}
          <span className="text-gradient">
            Welcome to the New Agent-Native Era.
          </span>
        </h2>
        <p className="text-muted text-sm leading-snug md:text-lg font-body mx-auto max-w-full sm:max-w-2xl md:max-w-5xl sm:px-8 md:px-4">
          Why build from scratch when you can launch at scale? Compare the
          traditional friction of wrestling with auth, cobbling together
          disjointed libraries, and fighting configuration drift against the
          production-ready architecture of Vibe44.
        </p>
      </div>

      <div className="mx-auto pb-4 px-0.5 md:px-0">
        <ScrollReveal yOffset={40} className="w-full">
          <BorderGlow borderRadius={24}>
            <SpotlightCard
              spotlightColor="rgba(255, 255, 255, 0.05)"
              className="rounded-[inherit] overflow-hidden"
            >
              <div className="bg-foreground/2">
                <div className="hidden md:grid grid-cols-4 dark:bg-[#121926] bg-background border-b border-border/50 p-6 pb-5">
                  <div className="font-medium text-muted uppercase tracking-wider text-sm">
                    Feature Name
                  </div>
                  <div className="font-bold text-accent uppercase tracking-wider text-sm flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />{" "}
                    Vibe44
                  </div>
                  <div className="font-medium text-muted uppercase tracking-wider text-sm">
                    Build yourself
                  </div>
                  <div className="font-medium text-muted uppercase tracking-wider text-sm">
                    Other boilerplates
                  </div>
                </div>

                <StaggerGroup
                  staggerDelay={0.08}
                  className="divide-y divide-border/50"
                >
                  {features.map((f, i) => (
                    <StaggerItem
                      key={i}
                      className="card-glass grid grid-cols-1 md:grid-cols-4 p-4 md:p-6 hover:bg-foreground/2 transition-colors items-start md:items-center gap-4 md:gap-0 group"
                    >
                      <div className="text-foreground underline underline-offset-2 md:no-underline text-center md:text-left font-heading font-semibold md:font-medium md:col-span-1 group-hover:text-accent transition-colors text-lg md:text-base mb-0">
                        {f.name}
                      </div>

                      {/* Desktop Layout */}
                      <div className="hidden md:contents text-base">
                        <div className="text-accent font-heading font-medium bg-accent/10 px-4 py-2 rounded-lg inline-block w-max col-span-1 group-hover:scale-105 group-hover:bg-accent/20 transition-all origin-left">
                          {f.vibe}
                        </div>
                        <div className="text-muted col-span-1 font-body">
                          {f.build}
                        </div>
                        <div className="text-muted col-span-1 font-body">
                          {f.other}
                        </div>
                      </div>

                      {/* Mobile Layout */}
                      <div className="md:hidden flex flex-col gap-2 w-full">
                        <div className="flex items-center justify-between p-3.5 rounded-xl bg-accent/10 border border-accent/20 shadow-sm shadow-accent/5">
                          <span className="text-xs font-heading font-bold text-accent uppercase tracking-wider flex items-center gap-1.5">
                            <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                            Vibe44
                          </span>
                          <span className="text-sm font-heading font-bold text-accent">
                            {f.vibe}
                          </span>
                        </div>
                        <div className="flex items-center justify-between p-3.5 rounded-xl bg-foreground/2 border border-border/40 font-body">
                          <span className="text-[10px] font-semibold text-muted uppercase tracking-wider">
                            Build yourself
                          </span>
                          <span className="text-xs font-medium text-muted">
                            {f.build}
                          </span>
                        </div>
                        <div className="flex items-center justify-between p-3.5 rounded-xl bg-foreground/2 border border-border/40 font-body">
                          <span className="text-[10px] font-semibold text-muted uppercase tracking-wider">
                            Other boilerplates
                          </span>
                          <span className="text-xs font-medium text-muted">
                            {f.other}
                          </span>
                        </div>
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerGroup>
              </div>
            </SpotlightCard>
          </BorderGlow>
        </ScrollReveal>
      </div>
    </section>
  );
}
