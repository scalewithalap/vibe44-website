import {
  ScrollReveal,
  StaggerGroup,
  StaggerItem,
  FadeIn,
} from "@/components/ui/Animations";
import { ShinyText } from "@/components/ui/ShinyText";
import { BorderGlow } from "@/components/ui/BorderGlow";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import {
  CheckCircle2,
  Infinity,
  CodeXml,
  RefreshCw,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";

export function ROI() {
  const comparisonData = [
    {
      name: "Auth & User Management",
      alternative: "Clerk Pro",
      monthly: "$25/mo",
      annual: "$240/yr",
      vibe44: "Included (Supabase Auth)",
    },
    {
      name: "AI Chatbot & RAG",
      alternative: "Chatbase Standard",
      monthly: "$120/mo",
      annual: "$1,440/yr",
      vibe44: "Included (AI Agents)",
    },
    {
      name: "Support Ticketing & AI Res",
      alternative: "Intercom Advanced",
      monthly: "$99/mo",
      annual: "$1020/yr",
      vibe44: "Included (Support Module)",
    },
    {
      name: "Legal & Compliance",
      alternative: "Termly Pro+",
      monthly: "$20/mo",
      annual: "$180/yr",
      vibe44: "Included (AI Legal Gen)",
    },
    {
      name: "Admin Panel / Back-office",
      alternative: "Retool Team",
      monthly: "$19/mo",
      annual: "$180/yr",
      vibe44: "Included (Admin Panel)",
    },
  ];

  return (
    <section
      id="roi"
      className="relative py-8 md:py-12 px-2 md:px-28 max-w-8xl mx-auto overflow-hidden"
    >
      <div className="text-center mb-6 md:mb-8 mx-auto">
        <h3 className="text-xs md:text-sm font-heading text-muted mb-2 md:mb-3 tracking-widest uppercase flex items-center justify-center gap-2">
          <span className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-orange-600 dark:bg-orange-400 animate-pulse shadow-[0_0_8px_rgba(249,115,22,0.5)]" />
          ECONOMIC ADVANTAGE
        </h3>
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-heading mb-2 leading-[1.05] font-semibold px-4">
          <ShinyText
            text="Stop Renting Your Tech Stack!"
            className="text-foreground"
          />{" "}
          <span className="hidden sm:inline">
            <br />
          </span>{" "}
          <span className="text-gradient">
            Own Your Code, Boost Your Margin.
          </span>
        </h2>
        <p className="text-muted text-sm leading-snug md:text-lg font-body mx-auto max-w-full md:max-w-5xl px-2 md:px-16">
          Stop renting your infrastructure. Own your codebase, eliminate vendor
          lock-in, and save thousands in recurring SaaS fees with Vibe44’s
          production-ready stack.
        </p>
      </div>

      <div className="pb-6">
        {/* Main Comparison Table */}
        <ScrollReveal className="w-full">
          <BorderGlow borderRadius={24}>
            <SpotlightCard
              spotlightColor="rgba(255, 255, 255, 0.05)"
              className="rounded-[inherit] overflow-hidden"
            >
              <div className="bg-foreground/2">
                <div className="hidden md:grid grid-cols-4 dark:bg-[#121926] bg-background border-b border-border/50 p-6 pb-5">
                  <div className="font-medium text-muted uppercase tracking-wider text-sm">
                    SaaS Function
                  </div>
                  <div className="font-medium text-center text-muted uppercase tracking-wider text-sm">
                    3rd-Party Service
                  </div>
                  <div className="font-medium text-muted text-center uppercase tracking-wider text-sm">
                    Annual Cost
                  </div>
                  <div className="font-bold text-accent uppercase tracking-wider text-sm flex items-center gap-2">
                    Vibe44 Equivalent
                  </div>
                </div>

                <StaggerGroup className="divide-y divide-border/50 card-glass">
                  {comparisonData.map((item) => (
                    <StaggerItem
                      key={item.name}
                      className="grid grid-cols-1 md:grid-cols-4 px-6 py-4 hover:bg-foreground/2 transition-colors items-start md:items-center gap-4 md:gap-0 group"
                    >
                      <div className="text-foreground font-heading font-semibold md:font-medium md:col-span-1 group-hover:text-accent transition-colors text-lg md:text-base mb-2 md:mb-0">
                        {item.name}
                      </div>

                      {/* Desktop Layout */}
                      <div className="hidden md:contents text-base text-center">
                        <div className="text-muted col-span-1 font-body flex flex-col">
                          <span>{item.alternative}</span>
                          <span className="text-sm text-muted/80 tracking-tighter">
                            {item.monthly}
                          </span>
                        </div>
                        <div className="text-foreground col-span-1 font-body font-medium text-center">
                          {item.annual}
                        </div>
                        <div className="text-accent font-heading font-medium bg-accent/10 px-4 py-2 rounded-lg inline-block w-max col-span-1 group-hover:scale-105 group-hover:bg-accent/20 transition-all origin-left">
                          <div className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 shrink-0" />
                            <span>{item.vibe44}</span>
                          </div>
                        </div>
                      </div>

                      {/* Mobile Layout */}
                      <div className="md:hidden flex flex-col gap-4 w-full">
                        <div className="flex flex-col gap-1">
                          <span className="text-xs text-muted uppercase tracking-wider">
                            Alternative
                          </span>
                          <div className="flex items-center justify-between">
                            <span className="text-foreground">
                              {item.alternative}
                            </span>
                            <span className="text-xs font-body text-muted">
                              {item.annual}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between p-3.5 rounded-xl bg-accent/10 border border-accent/20 shadow-sm shadow-accent/5">
                          <span className="text-[10px] font-heading font-bold text-accent uppercase tracking-wider flex items-center gap-1.5">
                            <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                            Vibe44
                          </span>
                          <span className="text-sm font-heading font-semibold text-accent">
                            {item.vibe44}
                          </span>
                        </div>
                      </div>
                    </StaggerItem>
                  ))}

                  {/* Summary Row */}
                  <div className="grid grid-cols-1 md:grid-cols-4 py-4 px-6 bg-accent/10 items-center gap-4 md:gap-1 card-glass">
                    <div className="text-foreground font-heading font-bold text-center md:text-left text-xl md:text-2xl">
                      Total Cost vs. Vibe44
                    </div>
                    <div className="flex flex-row items-center justify-center gap-6 md:gap-0 md:contents">
                      <div className="text-xl md:text-2xl font-heading font-bold text-center text-foreground/80 decoration-red-500/80 line-through">
                        ~$283/mo
                      </div>
                      <div className="text-xl md:text-2xl font-heading font-bold text-center text-foreground/80 decoration-red-500/80 line-through">
                        ~$3,060/year
                      </div>
                    </div>
                    <div className="text-accent font-heading font-bold text-xl md:text-2xl md:px-4 w-full md:-ml-4 md:text-left text-center underline underline-offset-2">
                      One-time payment
                    </div>
                  </div>
                </StaggerGroup>
              </div>
            </SpotlightCard>
          </BorderGlow>
        </ScrollReveal>
      </div>
      {/* Trust Strip */}
      <FadeIn
        delay={0.5}
        className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs sm:text-sm md:text-lg text-muted font-heading"
      >
        <span className="flex items-center gap-1.5">
          <ShieldCheck className="w-4.5 h-4.5 text-green-500" />
          Secure checkout
        </span>
        <span className="inline w-1 h-1 md:w-1.5 md:h-1.5 rounded-full bg-muted/50" />
        <span className="flex items-center gap-1.5">
          <CodeXml className="w-4.5 h-4.5 text-accent" />
          Full source code
        </span>
        <span className="hidden sm:inline w-1.5 h-1.5 rounded-full bg-muted/50" />
        <span className="flex items-center gap-1.5">
          <Infinity className="w-4.5 h-4.5 text-purple-500" />
          Unlimited projects
        </span>
        <span className="inline w-1 h-1 md:w-1.5 md:h-1.5 rounded-full bg-muted/50" />
        <span className="flex items-center gap-1.5">
          <RefreshCw className="w-4.5 h-4.5 text-purple-500" />
          Lifetime updates
        </span>
        <span className="hidden md:inline w-1.5 h-1.5 rounded-full bg-muted/50" />
        <span className="items-center gap-1.5 hidden md:flex">
          <SlidersHorizontal className="w-4.5 h-4.5 text-purple-500" />
          Setup in 5 minutes
        </span>
      </FadeIn>
    </section>
  );
}
