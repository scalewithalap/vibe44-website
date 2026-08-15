import { BorderGlow } from "@/components/ui/BorderGlow";
import { ShinyText } from "@/components/ui/ShinyText";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { ScrollReveal } from "@/components/ui/Animations";
import {
  Database,
  Layout,
  CreditCard,
  Mail,
  ShieldCheck,
  Cpu,
  CheckCircle2,
  Clock,
} from "lucide-react";

export function WhatItIs() {
  return (
    <section className="relative py-8 md:py-12 px-2 md:px-28 max-w-8xl mx-auto overflow-hidden">
      <div className="text-center mb-6 md:mb-8 mx-auto">
        <h3 className="text-xs md:text-sm font-heading text-muted mb-2 md:mb-3 tracking-widest uppercase flex items-center justify-center gap-2">
          <span className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-orange-600 dark:bg-orange-400 animate-pulse shadow-[0_0_8px_rgba(249,115,22,0.5)]" />
          THE FOUNDATION
        </h3>
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-heading mb-2 leading-[1.05] font-semibold px-4">
          <ShinyText
            text="Enterprise-Grade Stack."
            className="text-foreground"
          />{" "}
          <span className="text-gradient">Engineered for Scale.</span>
        </h2>
        <p className="text-muted text-sm leading-snug md:text-lg font-body mx-auto max-w-full md:max-w-6xl px-2">
          Built on Next.js, Supabase, and Tailwind CSS. We've wired together the
          best tools in the ecosystem so you can build your MVP with maximum
          velocity and zero technical debt.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 auto-rows-[minmax(240px,auto)]">
        {/* Large Feature 1 */}
        <ScrollReveal
          yOffset={20}
          duration={0.8}
          className="sm:col-span-2 md:col-span-4 h-full"
        >
          <BorderGlow
            borderRadius={24}
            className="h-full"
            glowColor="210 100% 60%"
          >
            <SpotlightCard
              className="p-5 md:p-8 h-full rounded-[inherit] card-glass relative overflow-hidden flex flex-col md:flex-row justify-between items-start text-left gap-6 md:gap-8 transition-all duration-300 hover:shadow-xl hover:shadow-foreground/5 cursor-default"
              spotlightColor="rgba(59, 130, 246, 0.15)"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[100px]" />
              <div className="relative z-10 w-full md:w-1/2">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-4 shadow-sm">
                  <Layout className="w-6 h-6 text-blue-500" />
                </div>
                <h4 className="text-2xl font-medium text-foreground mb-3 font-heading">
                  Next.js 16+ App Router
                </h4>
                <p className="text-muted leading-relaxed max-w-full font-body">
                  Built on Next.js 16 (App Router) and strict TypeScript 6, the
                  app uses React Server Components to minimize client JavaScript
                  and future-proof your stack. Next.js Server Actions eliminate
                  traditional API boilerplate through a secure, four-step
                  execution lifecycle. Underneath it all, proxy.ts acts as an
                  enterprise-grade edge middleware, shielding requests before
                  they ever hit the router.
                </p>

                <ul className="mt-4 md:mt-6 space-y-3.5 md:space-y-4.5">
                  <li className="flex items-start gap-2 md:gap-3">
                    <CheckCircle2 className="w-4.5 h-4.5 text-blue-500 shrink-0" />
                    <span className="text-sm text-muted font-body">
                      <strong className="text-foreground font-medium">
                        Server-First Execution:
                      </strong>{" "}
                      Eliminate client-side data fetching waterfalls entirely.
                    </span>
                  </li>
                  <li className="flex items-start gap-2 md:gap-3">
                    <CheckCircle2 className="w-4.5 h-4.5 text-blue-500 shrink-0" />
                    <span className="text-sm text-muted font-body">
                      <strong className="text-foreground font-medium">
                        Type-Safe API Contracts:
                      </strong>{" "}
                      End-to-end type safety from database to UI.
                    </span>
                  </li>
                  <li className="flex items-start gap-2 md:gap-3">
                    <CheckCircle2 className="w-4.5 h-4.5 text-blue-500 shrink-0" />
                    <span className="text-sm text-muted font-body">
                      <strong className="text-foreground font-medium">
                        Edge Security:
                      </strong>{" "}
                      Rate limiting and CSRF protection handled in middleware.
                    </span>
                  </li>
                  <li className="flex items-start gap-2 md:gap-3">
                    <CheckCircle2 className="w-4.5 h-4.5 text-blue-500 shrink-0" />
                    <span className="text-sm text-muted font-body">
                      <strong className="text-foreground font-medium">
                        Zero-Boilerplate Mutations:
                      </strong>{" "}
                      Streamlined Drizzle + Zod validations out of the box.
                    </span>
                  </li>
                  <li className="flex items-start gap-2 md:gap-3">
                    <CheckCircle2 className="w-4.5 h-4.5 text-blue-500 shrink-0" />
                    <span className="text-sm text-muted font-body">
                      <strong className="text-foreground font-medium">
                        Streaming UI:
                      </strong>{" "}
                      Progressive rendering with React Suspense for instant load
                      times.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="w-full relative z-10 md:w-1/2">
                <div className="bg-[#1e1e1e] dark:bg-[#0f0f0f] text-slate-300 p-4 rounded-xl border border-zinc-800 font-body text-xs sm:text-sm shadow-inner overflow-x-auto whitespace-pre w-full leading-relaxed">
                  <span className="text-gray-500">
                    {"// 4-Step Server Action Pattern"}
                  </span>
                  <br />
                  <span className="text-purple-400">
                    export async function
                  </span>{" "}
                  <span className="text-blue-400">createResource</span>
                  (input: <span className="text-slate-100">z.infer&lt;</span>
                  <span className="text-purple-400">typeof</span>{" "}
                  <span className="text-slate-100">schema&gt;</span>) {"{"}
                  <br />
                  <br />
                  &nbsp;&nbsp;
                  <span className="text-gray-500">{"// 1. Auth check"}</span>
                  <br />
                  &nbsp;&nbsp;
                  <span className="text-purple-400">const</span>{" "}
                  <span className="text-slate-100">user = </span>
                  <span className="text-purple-400">await</span>{" "}
                  <span className="text-blue-400">requireUser</span>
                  ();
                  <br />
                  <br />
                  &nbsp;&nbsp;
                  <span className="text-gray-500">
                    {"// 2. Zod validation"}
                  </span>
                  <br />
                  &nbsp;&nbsp;
                  <span className="text-purple-400">const</span>{" "}
                  <span className="text-slate-100">parsed = schema.</span>
                  <span className="text-blue-400">safeParse</span>
                  (input);
                  <br />
                  &nbsp;&nbsp;
                  <span className="text-purple-400">if</span>{" "}
                  <span className="text-slate-100">(!parsed.success)</span>{" "}
                  <span className="text-purple-400">return</span>{" "}
                  <span className="text-slate-100">{"{ success: "}</span>
                  <span className="text-orange-400">false</span>
                  <span className="text-slate-100">{" }"}</span>
                  ;
                  <br />
                  <br />
                  &nbsp;&nbsp;
                  <span className="text-gray-500">
                    {"// 3. Drizzle operation"}
                  </span>
                  <br />
                  &nbsp;&nbsp;
                  <span className="text-purple-400">const</span>{" "}
                  <span className="text-slate-100">[result] = </span>
                  <span className="text-purple-400">await</span>{" "}
                  <span className="text-slate-100">db.</span>
                  <span className="text-blue-400">insert</span>
                  <span className="text-slate-100">(table).</span>
                  <span className="text-blue-400">values</span>
                  <span className="text-slate-100">
                    ({"{"} ...parsed.data, userId: user.id {"}"});
                  </span>
                  <br />
                  <br />
                  &nbsp;&nbsp;
                  <span className="text-gray-500">
                    {"// 4. Cache invalidation"}
                  </span>
                  <br />
                  &nbsp;&nbsp;
                  <span className="text-blue-400">revalidatePath</span>
                  <span className="text-slate-100">(</span>
                  <span className="text-green-400">"/dashboard"</span>
                  <span className="text-slate-100">);</span>
                  <br />
                  &nbsp;&nbsp;
                  <span className="text-purple-400">return</span>{" "}
                  <span className="text-slate-100">{"{ success: "}</span>
                  <span className="text-orange-400">true</span>
                  <span className="text-slate-100">, data: result {"}"}</span>
                  ;
                  <br />
                  <br />
                  {"}"}
                </div>
              </div>
            </SpotlightCard>
          </BorderGlow>
        </ScrollReveal>

        {/* Feature 2 */}
        <ScrollReveal
          yOffset={20}
          duration={0.8}
          delay={0.1}
          className="sm:col-span-2 h-full"
        >
          <BorderGlow
            borderRadius={24}
            className="h-full"
            glowColor="142 71% 45%"
          >
            <SpotlightCard
              className="p-8 h-full rounded-[inherit] card-glass relative overflow-hidden flex flex-col justify-start items-start text-left transition-all duration-300 hover:shadow-xl hover:shadow-foreground/5 cursor-default"
              spotlightColor="rgba(34, 197, 94, 0.15)"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 rounded-full blur-[50px]" />
              <div className="w-12 h-12 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center mb-4 relative z-10 shadow-sm">
                <Database className="w-6 h-6 text-green-500" />
              </div>
              <h4 className="text-xl font-medium text-foreground mb-3 relative z-10 font-heading">
                Supabase, Postgres, & Drizzle ORM
              </h4>
              <p className="text-muted leading-relaxed relative z-10 font-body">
                Fully typed PostgreSQL 15 database, Supabase Auth, and real-time
                subscriptions out of the box. It includes Row-Level Security
                (RLS) enabled across all 32 tables for enterprise-grade data
                isolation.
              </p>
            </SpotlightCard>
          </BorderGlow>
        </ScrollReveal>

        {/* Feature 3 */}
        <ScrollReveal
          yOffset={20}
          duration={0.8}
          delay={0.2}
          className="sm:col-span-1 h-full"
        >
          <BorderGlow
            borderRadius={24}
            className="h-full"
            glowColor="280 100% 60%"
          >
            <SpotlightCard
              className="p-8 h-full rounded-[inherit] card-glass relative overflow-hidden flex flex-col justify-start items-start text-left transition-all duration-300 hover:shadow-xl hover:shadow-foreground/5 cursor-default"
              spotlightColor="rgba(168, 85, 247, 0.15)"
            >
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center mb-4 relative z-10 shadow-sm">
                <CreditCard className="w-6 h-6 text-purple-500" />
              </div>
              <h4 className="text-lg font-medium text-foreground mb-3 relative z-10 font-heading">
                Universal Payments
              </h4>
              <p className="text-sm text-muted leading-relaxed relative z-10 font-body">
                Swappable with a single environment variable across 5 providers:
                Stripe, Lemon Squeezy, Polar, Dodo Payments, and Creem.
              </p>
            </SpotlightCard>
          </BorderGlow>
        </ScrollReveal>

        {/* Feature 4 */}
        <ScrollReveal
          yOffset={20}
          duration={0.8}
          delay={0.3}
          className="sm:col-span-1 h-full"
        >
          <BorderGlow
            borderRadius={24}
            className="h-full"
            glowColor="0 100% 60%"
          >
            <SpotlightCard
              className="p-8 h-full rounded-[inherit] card-glass relative overflow-hidden flex flex-col justify-start items-start text-left transition-all duration-300 hover:shadow-xl hover:shadow-foreground/5 cursor-default"
              spotlightColor="rgba(239, 68, 68, 0.15)"
            >
              <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-4 relative z-10 shadow-sm">
                <Mail className="w-6 h-6 text-red-500" />
              </div>
              <h4 className="text-lg font-medium text-foreground mb-3 relative z-10 font-heading">
                Universal Emails
              </h4>
              <p className="text-sm text-muted leading-relaxed relative z-10 font-body">
                13 fully designed, i18n-ready React Email templates that work
                seamlessly across 4 swappable providers including Resend.
              </p>
            </SpotlightCard>
          </BorderGlow>
        </ScrollReveal>

        {/* Feature 5 */}
        <ScrollReveal
          yOffset={20}
          duration={0.8}
          delay={0.25}
          className="sm:col-span-1 h-full"
        >
          <BorderGlow
            borderRadius={24}
            className="h-full"
            glowColor="45 100% 50%"
          >
            <SpotlightCard
              className="p-8 h-full rounded-[inherit] card-glass relative overflow-hidden flex flex-col justify-start items-start text-left transition-all duration-300 hover:shadow-xl hover:shadow-foreground/5 cursor-default"
              spotlightColor="rgba(234, 179, 8, 0.15)"
            >
              <div className="w-12 h-12 rounded-xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center mb-4 relative z-10 shadow-sm">
                <ShieldCheck className="w-6 h-6 text-yellow-500" />
              </div>
              <h4 className="text-lg font-medium text-foreground mb-3 relative z-10 font-heading">
                Secure Admin Panel
              </h4>
              <p className="text-sm text-muted leading-relaxed relative z-10 font-body">
                17-module super-admin panel and multi-tenancy RBAC. Fully OWASP
                2025 compliant with edge rate limiting and circuit breakers.
              </p>
            </SpotlightCard>
          </BorderGlow>
        </ScrollReveal>

        {/* Feature 6 */}
        <ScrollReveal
          yOffset={20}
          duration={0.8}
          delay={0.55}
          className="sm:col-span-1 h-full"
        >
          <BorderGlow
            borderRadius={24}
            className="h-full"
            glowColor="142 71% 45%"
          >
            <SpotlightCard
              className="p-8 h-full rounded-[inherit] card-glass relative overflow-hidden flex flex-col justify-start items-start text-left transition-all duration-300 hover:shadow-xl hover:shadow-foreground/5 cursor-default"
              spotlightColor="rgba(34, 197, 94, 0.15)"
            >
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-4 relative z-10 shadow-sm">
                <Clock className="w-6 h-6 text-emerald-500" />
              </div>
              <h4 className="text-lg font-medium text-foreground mb-3 relative z-10 font-heading">
                Universal Background Jobs
              </h4>
              <p className="text-sm text-muted leading-relaxed relative z-10 font-body">
                Decoupled transport logic into swappable Upstash QStash and
                Trigger.dev adapters with unified dependency health checks.
              </p>
            </SpotlightCard>
          </BorderGlow>
        </ScrollReveal>

        {/* Feature 7 */}
        <ScrollReveal
          yOffset={20}
          duration={0.8}
          delay={0.5}
          className="sm:col-span-2 h-full"
        >
          <BorderGlow
            borderRadius={24}
            className="h-full"
            glowColor="190 100% 50%"
          >
            <SpotlightCard
              className="p-8 h-full rounded-[inherit] card-glass relative overflow-hidden flex flex-col justify-start items-start text-left transition-all duration-300 hover:shadow-xl hover:shadow-foreground/5 cursor-default"
              spotlightColor="rgba(6, 182, 212, 0.15)"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-[50px]" />
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-4 relative z-10 shadow-sm">
                <Cpu className="w-6 h-6 text-cyan-500" />
              </div>
              <h4 className="text-xl font-medium text-foreground mb-3 relative z-10 font-heading">
                AI, Voice & Live MCP Docs
              </h4>
              <p className="text-muted leading-relaxed relative z-10 font-body">
                Universal AI adapter ready for major LLMs (like Claude, OpenAI,
                etc.), voice support (TTS/STT), and a live Model Context
                Protocol (MCP) server that lets your AI agents easily
                communicate with the entire Vibe44 documentation.
              </p>
            </SpotlightCard>
          </BorderGlow>
        </ScrollReveal>
      </div>
    </section>
  );
}
