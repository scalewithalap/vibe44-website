import { ShinyText } from "@/components/ui/ShinyText";
import { ScrollReveal } from "@/components/ui/Animations";
import { Mail, Terminal, Rocket } from "lucide-react";
import { BorderGlow } from "@/components/ui/BorderGlow";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import Link from "next/link";

const steps = [
  {
    icon: Mail,
    title: "Instant Access",
    description:
      "After successful payment, you'll receive an invitation link to the private GitHub repository via email.",
  },
  {
    icon: Terminal,
    title: "Clone & Setup",
    description: (
      <span>
        Clone the repo and run the setup wizard to configure your branding &
        credentials. Check{" "}
        <Link
          href="/docs/getting-started/getting-started#1-clone--install"
          target="_blank"
          className="text-accent hover:underline underline-offset-4"
        >
          this documentation
        </Link>{" "}
        to learn more.
      </span>
    ),
  },
  {
    icon: Rocket,
    title: "Start Building",
    description:
      "Your SaaS is ready to build. Start adding features your users will love & pay for. Then scale to millions.",
  },
];

export function HowItWorks() {
  return (
    <section className="relative py-8 md:py-12 px-2 md:px-28 max-w-8xl mx-auto overflow-hidden">
      <div className="text-center mb-6 md:mb-8 mx-auto">
        <h3 className="text-xs md:text-sm font-heading text-muted mb-2 md:mb-3 tracking-widest uppercase flex items-center justify-center gap-2">
          <span className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-orange-600 dark:bg-orange-400 animate-pulse shadow-[0_0_8px_rgba(249,115,22,0.5)]" />
          SEAMLESS ONBOARDING
        </h3>
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-heading mb-2 leading-[1.05] font-semibold">
          <ShinyText
            text="From Checkout to Code."
            className="text-foreground"
          />{" "}
          <span className="inline md:hidden">
            <br />
          </span>{" "}
          <span className="text-gradient">Start Building in 5 Minutes.</span>
        </h2>
        <p className="text-muted text-sm leading-snug md:text-lg font-body mx-auto max-w-full sm:max-w-lg md:max-w-full px-0 sm:px-2 md:px-4">
          Forget friction. After payment, you get instant access to the private
          repo. Just clone it and run the setup wizard to scaffold your entire
          SaaS in minutes. No sales calls. No hoop-jumping. Just start building.
        </p>
      </div>

      <div className="max-w-8xl w-full mx-auto">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <ScrollReveal
                key={step.title}
                yOffset={20}
                duration={0.5}
                delay={index * 0.1}
                className={`h-full ${index === 2 ? "sm:col-span-2 md:col-span-1" : ""}`}
              >
                <BorderGlow borderRadius={24} className="h-full group">
                  <SpotlightCard
                    className="card-glass p-8 h-full bg-foreground/2 rounded-[inherit] flex flex-col items-start transition-colors duration-500 group-hover:bg-foreground/3 relative overflow-hidden"
                    spotlightColor="rgba(255, 255, 255, 0.05)"
                  >
                    {/* Step Number Background */}
                    <div className="absolute -top-4.5 -right-2 text-9xl font-bold text-foreground/25 select-none pointer-events-none font-heading transition-transform duration-500 group-hover:scale-110 group-hover:text-foreground/5">
                      {index + 1}
                    </div>

                    <div className="w-12 h-12 rounded-xl bg-background border border-border/50 flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 group-hover:border-accent/30 group-hover:shadow-accent/20 transition-all duration-500 relative z-10">
                      <Icon className="w-6 h-6 text-foreground group-hover:text-accent transition-colors duration-500" />
                    </div>

                    <h3 className="text-2xl font-heading font-semibold text-accent mb-2 relative z-10">
                      {step.title}
                    </h3>

                    <p className="text-muted leading-relaxed text-md font-body relative z-10">
                      {step.description}
                    </p>
                  </SpotlightCard>
                </BorderGlow>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
