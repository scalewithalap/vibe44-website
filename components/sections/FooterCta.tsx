import Link from "next/link";
import { MagneticButton } from "../ui/MagneticButton";
import { BorderGlow } from "@/components/ui/BorderGlow";
import { ShinyText } from "@/components/ui/ShinyText";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { ArrowRight, ShieldCheck } from "lucide-react";

export function FooterCta() {
  return (
    <section className="relative py-8 md:py-12 px-2 md:px-28 max-w-8xl mx-auto z-10">
      <BorderGlow
        backgroundColor="var(--background)"
        glowColor="280 100% 60%"
        borderRadius={32}
        className="shadow-2xl shadow-accent/10"
      >
        <SpotlightCard
          className="px-3 sm:px-6 md:px-12 py-6 sm:py-8 md:py-12 bg-linear-to-br from-accent/5 via-foreground/2 to-transparent rounded-[inherit] relative overflow-hidden border border-accent/20"
          spotlightColor="290 100% 60%"
        >
          {/* Decorative background elements */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2 pointer-events-none" />

          <div className="relative z-10">
            {/* Two-column layout: Copy left, Action right */}
            <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-6 items-center">
              {/* Left: Headline + Copy */}
              <div className="md:text-left text-center flex flex-col items-center md:items-start max-w-full md:max-w-2xl">
                <div className="hidden justify-center sm:flex w-fit items-center whitespace-nowrap leading-none flex-wrap gap-2 px-4 py-2 rounded-full bg-foreground/5 border border-border/50 text-sm md:text-md font-semibold font-heading text-muted sm:mb-2 md:mb-4 backdrop-blur-md">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                  </span>
                  Save at least $132 (32/50 left){" "}
                  <span className="text-gradient">— Launch Offer</span>🔥
                </div>

                <div className="flex sm:hidden w-fit font-semibold items-center whitespace-nowrap leading-none gap-2 px-4 py-2 rounded-full bg-foreground/5 border border-border/50 text-xs sm:text-md font-heading text-muted mb-2 backdrop-blur-md">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                  </span>
                  <p>
                    Starting at $197 Only —{" "}
                    <span className="text-gradient">Launch Offer</span>🔥
                  </p>
                </div>

                <h2 className="text-3xl sm:text-6xl font-heading font-bold tracking-tight leading-[1.05] mb-2 md:mb-4">
                  <ShinyText
                    text="Stop Rebuilding the"
                    className="text-foreground"
                  />
                  <br />
                  <span className="text-gradient">Same Boring Features.</span>
                </h2>

                <p className="text-muted text-md md:text-lg leading-snug font-body max-w-full">
                  Auth, payments, admin panels, AI, multi-tenancy — you've wired
                  it all before. Vibe44 ships it pre-built so you only write the
                  code that makes you money.
                </p>
              </div>

              {/* Right: CTA Action Area */}
              <div className="flex flex-col items-center gap-4 md:min-w-[250px] mt-0 md:mt-10">
                <MagneticButton>
                  <Link
                    href="/#pricing"
                    className="group w-full md:w-auto px-6 py-3 md:px-8 md:py-4 bg-accent text-background font-heading font-semibold text-md md:text-lg rounded-full hover:bg-accent/90 active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-md md:shadow-xl shadow-accent/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    Start Building with Vibe44
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </MagneticButton>
                <Link
                  href="/docs/security/owasp-2025"
                  target="_blank"
                  className="flex items-center gap-1 text-muted hover:text-foreground transition-colors font-heading font-medium text-md underline underline-offset-2 md:decoration-border hover:decoration-foreground"
                >
                  <ShieldCheck className="w-4 h-4" />
                  OWASP 2025 Security Audit
                </Link>
              </div>
            </div>

            {/* Bottom: Wide trust strip */}
            <div className="mt-10 pt-10 border-t justify-center border-muted/15 hidden md:flex flex-wrap items-center gap-x-8 text-md font-heading text-muted/90">
              {[
                { color: "bg-blue-500", label: "32 SQL Tables" },
                { color: "bg-accent", label: "5 Payment Providers" },
                { color: "bg-pink-500", label: "6 AI & Voice Providers" },
                { color: "bg-accent", label: "17 Admin Modules" },
                { color: "bg-green-500", label: "900 Passing Tests" },
                { color: "bg-accent", label: "9 Analytics Providers" },
              ].map((stat, i) => (
                <span key={i} className="flex items-center gap-2">
                  <span className={`w-1.5 h-1.5 rounded-full ${stat.color}`} />
                  {stat.label}
                </span>
              ))}
            </div>
          </div>
        </SpotlightCard>
      </BorderGlow>
    </section>
  );
}
