import { BorderGlow } from "@/components/ui/BorderGlow";
import { ShinyText } from "@/components/ui/ShinyText";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import {
  ScrollReveal,
  StaggerGroup,
  StaggerItem,
  StaggerItemScale,
} from "@/components/ui/Animations";
import {
  Zap,
  ShieldCheck,
  Code2,
  Cpu,
  Globe,
  Rocket,
  CheckCircle,
} from "lucide-react";

const USPS = [
  {
    icon: Zap,
    title: "Zero-to-Production",
    desc: "Go from git clone to a deployed, revenue-ready SaaS in a weekend. Auth, payments, AI, emails, database — everything already wired.",
    glowColor: "rgba(143, 0, 255, 0.15)",
    iconBg:
      "bg-purple-500/10 border-purple-500/20 text-purple-600 dark:text-purple-400 border",
  },
  {
    icon: Code2,
    title: "Extensible Architecture",
    desc: "Strategy patterns, universal adapters, and clean separation of concerns. Swap providers with a single env variable, not a rewrite.",
    glowColor: "rgba(59, 130, 246, 0.15)",
    iconBg:
      "bg-blue-500/10 border-blue-500/20 text-blue-600 dark:text-blue-400 border",
  },
  {
    icon: ShieldCheck,
    title: "Security-First by Default",
    desc: "OWASP 2025 compliant out of the box. Edge rate limiting, circuit breakers, MFA, PKCE, and an append-only audit log ship standard.",
    glowColor: "rgba(16, 185, 129, 0.15)",
    iconBg:
      "bg-emerald-500/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-400 border",
  },
  {
    icon: Cpu,
    title: "Full TypeScript Coverage",
    desc: "End-to-end type safety from DB schema to API response. 900+ tests ensure nothing breaks when you extend. No more 'any' types.",
    glowColor: "rgba(6, 182, 212, 0.15)",
    iconBg:
      "bg-cyan-500/10 border-cyan-500/20 text-cyan-600 dark:text-cyan-400 border",
  },
  {
    icon: Globe,
    title: "SEO & Performance",
    desc: "Next.js App Router with SSR, proper metadata, auto-generated sitemaps, and OpenGraph tags. Lighthouse-optimized from day one.",
    glowColor: "rgba(245, 158, 11, 0.15)",
    iconBg:
      "bg-amber-500/10 border-amber-500/20 text-amber-600 dark:text-amber-400 border",
  },
  {
    icon: Rocket,
    title: "Live MCP Server",
    desc: "Vibe44 offers a live MCP server. Let your AI agents query and navigate the entire documentation library with zero friction.",
    glowColor: "rgba(236, 72, 153, 0.15)",
    iconBg:
      "bg-pink-500/10 border-pink-500/20 text-pink-600 dark:text-pink-400 border",
  },
];

const MANIFEST_CATEGORIES = [
  {
    category: "Core Infrastructure",
    items: [
      "Next.js 16 App Router",
      "Supabase Auth + RLS",
      "Drizzle ORM + Migrations",
      "32 pre-built DB tables",
      "Universal Background Jobs",
      "Edge Middleware (proxy.ts)",
      "Server Actions lifecycle",
    ],
  },
  {
    category: "Payments & Billing",
    items: [
      "5 payment providers",
      "Subscription lifecycle",
      "Plan gating & quotas",
      "Webhook handlers",
      "Invoice generation",
      "Free trial support",
    ],
  },
  {
    category: "AI & Intelligence",
    items: [
      "Live MCP Server",
      "4-provider AI adapter",
      "RAG pipeline (pgvector)",
      "Chat + streaming UI",
      "Multilingual voice TTS/STT",
      "Graphify Knowledge Graph",
    ],
  },
  {
    category: "Security & Admin",
    items: [
      "OWASP 2025 compliance",
      "17-module admin panel",
      "Multi-tenancy + RBAC",
      "Edge rate limiting",
      "Circuit breakers",
      "Security event log",
    ],
  },
  {
    category: "Communication",
    items: [
      "4 email providers",
      "13 React Email templates",
      "i18n-ready emails",
      "Transactional workflows",
      "Support ticket system",
      "AI auto-responders",
    ],
  },
  {
    category: "DX & Quality",
    items: [
      "900 automated tests",
      "CI/CD pipeline",
      "55+ Shadcn components",
      "Dark mode ready",
      "Full documentation",
      "Landing page template",
    ],
  },
];

export function WhyVibe44() {
  return (
    <section className="relative py-8 md:py-12 px-2 md:px-28 max-w-8xl mx-auto overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="text-center mb-6 md:mb-8 mx-auto flex flex-col items-center">
        <h3 className="text-xs md:text-sm font-heading text-muted mb-2 md:mb-3 tracking-widest uppercase flex items-center justify-center gap-2">
          <span className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-orange-600 dark:bg-orange-400 animate-pulse shadow-[0_0_8px_rgba(249,115,22,0.5)]" />
          THE VIBE44 ADVANTAGE
        </h3>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading mb-2 leading-[1.05] font-semibold px-2">
          <ShinyText text="Built for Builders." className="text-foreground" />{" "}
          <span className="md:hidden inline">
            <br />
          </span>{" "}
          <span className="text-gradient">Engineered for Speed.</span>
        </h2>
        <p className="text-muted text-sm leading-snug md:text-lg font-body mx-auto max-w-full sm:max-w-md md:max-w-5xl px-0 md:px-6">
          Every module, adapter, and integration is production ready & wired
          together. No glue code. No config drift. Just clone, configure, add
          your unique features, and ship it.
        </p>
      </div>

      {/* USP Feature Grid */}
      <StaggerGroup
        staggerDelay={0.12}
        delayChildren={0.1}
        className="mb-4 sm:mb-8 md:mb-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-4 md:gap-6"
      >
        {USPS.map((usp, i) => {
          const Icon = usp.icon;
          return (
            <StaggerItemScale key={i} className="h-full">
              <BorderGlow borderRadius={24} className="h-full group">
                <SpotlightCard
                  className="p-5 md:px-8 md:py-6 h-full card-glass rounded-[inherit] flex flex-col items-start transition-all duration-300 hover:shadow-xl hover:shadow-foreground/5 cursor-default"
                  spotlightColor={usp.glowColor}
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3 md:mb-4 shadow-sm group-hover:scale-110 transition-transform duration-300 ${usp.iconBg}`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <h4 className="text-xl font-heading font-semibold mb-1.5 md:mb-3 text-foreground">
                    {usp.title}
                  </h4>
                  <p className="text-muted text-md font-body leading-relaxed">
                    {usp.desc}
                  </p>
                </SpotlightCard>
              </BorderGlow>
            </StaggerItemScale>
          );
        })}
      </StaggerGroup>

      {/* What Ships With Every License — Manifest Card */}
      <ScrollReveal yOffset={40} duration={0.8} className="w-full">
        <SpotlightCard
          spotlightColor="rgba(143, 0, 255, 0.08)"
          className="relative rounded-3xl overflow-hidden card-glass shadow-xl shadow-foreground/5 border-foreground/10"
        >
          <div className="px-6 md:px-16 py-6 md:py-8 bg-accent/5 relative overflow-hidden">
            {/* Decorative blurs */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-accent/8 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/8 rounded-full blur-[100px] pointer-events-none" />

            {/* Manifest Header */}
            <div className="text-center mb-4 md:mb-8 relative z-10 mt-2 md:mt-4">
              <h4 className="text-3xl sm:text-4xl md:text-5xl font-heading font-semibold mb-2 px-4 md:px-2">
                Everything Ships on{" "}
                <span className="text-gradient">Day One.</span>
              </h4>
              <p className="text-muted text-sm leading-snug md:text-lg font-body mx-auto max-w-full sm:max-w-xl md:max-w-3xl">
                One license. One codebase. Every module listed below is
                included, tested & production ready — no add-ons, no upsells.
              </p>
            </div>

            {/* Manifest Grid */}
            <StaggerGroup
              staggerDelay={0.06}
              delayChildren={0.2}
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-10 relative z-10"
            >
              {MANIFEST_CATEGORIES.map((cat, catIndex) => (
                <StaggerItem
                  key={catIndex}
                  className="space-y-2.5 md:space-y-4"
                >
                  <h5 className="text-sm font-heading font-semibold text-accent uppercase tracking-wider pb-2 md:pb-3 border-b border-muted/15">
                    {cat.category}
                  </h5>
                  <ul className="space-y-2 md:space-y-3">
                    {cat.items.map((item, itemIndex) => (
                      <li
                        key={itemIndex}
                        className="flex items-center gap-2 md:gap-3 text-md font-body text-foreground/80 group/item"
                      >
                        <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400 shrink-0 group-hover/item:scale-110 transition-transform" />
                        <span className="group-hover/item:text-foreground transition-colors">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </StaggerItem>
              ))}
            </StaggerGroup>

            {/* Manifest Footer */}
            <ScrollReveal
              yOffset={20}
              delay={0.25}
              className="mt-6 md:mt-8 pt-5.5 md:pt-7 border-t border-muted/15 text-center relative z-10"
            >
              <p className="text-foreground font-body font-semibold text-md sm:text-lg leading-relaxed">
                <ShinyText>Everything above can be yours forever.</ShinyText>{" "}
                <span className="text-gradient">
                  Pay once & enjoy for life. No hidden charges.
                  <span className="sm:hidden inline"> </span>
                </span>
                🔥
              </p>
            </ScrollReveal>
          </div>
        </SpotlightCard>
      </ScrollReveal>
    </section>
  );
}
