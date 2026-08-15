import { StaggerGroup, StaggerItemScale } from "@/components/ui/Animations";
import { BorderGlow } from "@/components/ui/BorderGlow";
import { ShinyText } from "@/components/ui/ShinyText";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import {
  PencilRuler,
  SlidersHorizontal,
  Zap,
  BotMessageSquare,
  GitFork,
  ShieldCheck,
} from "lucide-react";

const features = [
  {
    icon: BotMessageSquare,
    title: "AI Agents & MCP Server",
    description:
      "Universal AI adapters plus a live Model Context Protocol (MCP) server. Let your AI agents (Cursor, Claude Code, etc.) query our entire documentation instantly.",
  },
  {
    icon: GitFork,
    title: "Universal Adapters",
    description:
      "Swap providers with a single environment variable. 5 payment providers, 4 email providers, and universal background jobs (QStash/Trigger.dev) supported out of the box.",
  },
  {
    icon: Zap,
    title: "Multi-Tenancy & RBAC",
    description:
      "Built-in organization management with granular role-based access control. Row-Level Security (RLS) enabled across all tables for enterprise data isolation.",
  },
  {
    icon: SlidersHorizontal,
    title: "Super-Admin Panel",
    description:
      "A 17-module back-office dashboard to manage users, subscriptions, blogs, settings, etc. No need to build internal tools from scratch or pay for Retool.",
  },
  {
    icon: ShieldCheck,
    title: "Enterprise Security",
    description:
      "OWASP Top 10 (2025) compliant out of the box. Includes edge rate limiting, automated circuit breaking, universal MFA, and an append-only security event log.",
  },
  {
    icon: PencilRuler,
    title: "Premium UI & Components",
    description:
      "Beautifully designed, accessible components using 55+ Shadcn primitives & Tailwind CSS. It features glassmorphism designs with dark mode ready.",
  },
];

export function Features() {
  return (
    <section className="relative py-8 md:py-12 px-2 md:px-28 max-w-8xl mx-auto overflow-hidden">
      <div className="text-center mb-6 md:mb-8 mx-auto">
        <h3 className="text-xs md:text-sm font-heading text-muted mb-2 md:mb-3 tracking-widest uppercase flex items-center justify-center gap-2">
          <span className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-orange-600 dark:bg-orange-400 animate-pulse shadow-[0_0_8px_rgba(249,115,22,0.5)]" />
          DISTINCT FEATURES
        </h3>
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-heading mb-2 leading-[1.05] font-semibold px-4">
          <ShinyText
            text="Ship Faster than Others."
            className="text-foreground"
          />{" "}
          <span className="md:hidden inline">
            <br />
          </span>{" "}
          <span className="text-gradient">Scale without Any Limits.</span>
        </h2>
        <p className="text-muted text-sm leading-snug md:text-lg font-body mx-auto max-w-full sm:max-w-lg md:max-w-full px-0 sm:px-4 md:px-10">
          A meticulously crafted set of features designed to get your app to
          market fast. No bloated packages, just the essential tools for a
          high-converting & scalable product.
        </p>
      </div>

      <StaggerGroup
        delayChildren={0.1}
        staggerDelay={0.15}
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-4 md:gap-6 px-0.5 sm:px-1 md:px-0"
      >
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <StaggerItemScale key={index} className="h-full">
              <BorderGlow borderRadius={24} className="h-full">
                <SpotlightCard
                  spotlightColor="rgba(255, 255, 255, 0.05)"
                  className="card-glass h-full rounded-[inherit] overflow-hidden group hover:shadow-2xl hover:shadow-accent/20 hover:scale-[1.02] transition-all duration-500 ease-out"
                >
                  <SpotlightCard
                    className="p-4 md:px-8 md:py-6 h-full bg-foreground/2 rounded-[inherit] flex flex-col items-start transition-colors duration-500 group-hover:bg-foreground/3"
                    spotlightColor="rgba(255, 255, 255, 0.05)"
                  >
                    <div className="w-12 h-12 rounded-xl bg-background border md:border-border flex items-center justify-center mb-3 md:mb-4 shadow-sm group-hover:scale-110 md:group-hover:border-accent/30 border-accent/30 shadow-accent/20 md:group-hover:shadow-accent/20 transition-all duration-250">
                      <Icon className="w-6 h-6 text-accent md:text-foreground md:group-hover:text-accent md:transition-colors md:duration-250" />
                    </div>
                    <h4 className="text-xl font-heading font-semibold mb-1.5 md:mb-3 text-accent">
                      {feature.title}
                    </h4>
                    <p className="text-muted text-md font-body">
                      {feature.description}
                    </p>
                  </SpotlightCard>
                </SpotlightCard>
              </BorderGlow>
            </StaggerItemScale>
          );
        })}
      </StaggerGroup>
    </section>
  );
}
