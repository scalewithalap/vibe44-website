import { BorderGlow } from "@/components/ui/BorderGlow";
import { ShinyText } from "@/components/ui/ShinyText";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { ScrollReveal } from "@/components/ui/Animations";
import {
  CheckCircle,
  XCircle,
  User,
  Users,
  Briefcase,
  Zap,
  Ban,
} from "lucide-react";

export function WhoItsFor() {
  const builtFor = [
    {
      icon: User,
      title: "A Solo Founder",
      desc: "Need a real foundation on day one, not month three.",
    },
    {
      icon: Zap,
      title: "A Vibecoder",
      desc: "Ship multiple bets & refuse to rebuild the same infra.",
    },
    {
      icon: Users,
      title: "A Small Team (2–5)",
      desc: "Skip the infra sprint & go straight to product.",
    },
    {
      icon: Briefcase,
      title: "A Tech Agency",
      desc: "Build clients' SaaS with a ready-made base.",
    },
  ];

  const notFor = [
    "You measure progress by lines of code instead of MRR.",
    "You enjoy to waste your money on useless SaaS tools.",
    "You just want a basic landing page with nothing behind it.",
    "You believe that there are free templates for everything.",
    'You think "agent-native" is just a marketing buzzword.',
  ];

  return (
    <section className="relative py-8 md:py-12 px-2 md:px-28 max-w-8xl mx-auto overflow-hidden">
      <div className="text-center mb-6 md:mb-8 mx-auto">
        <h3 className="text-xs md:text-sm font-heading text-muted mb-2 md:mb-3 tracking-widest uppercase flex items-center justify-center gap-2">
          <span className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-orange-600 dark:bg-orange-400 animate-pulse shadow-[0_0_8px_rgba(249,115,22,0.5)]" />
          WHO IT'S FOR?
        </h3>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading mb-2 leading-[1.05] font-semibold px-4">
          <span className="text-gradient">Built for Builders.</span>{" "}
          <span className="sm:hidden inline">
            <br />
          </span>{" "}
          <ShinyText text="Not for Learners." className="text-foreground" />
        </h2>
        <p className="text-muted text-sm leading-snug md:text-lg font-body mx-auto max-w-full md:max-w-4xl px-2 sm:px-6">
          Vibe44 assumes you know how to code. I provide the robust architecture
          and integrations, so you can skip the boilerplate and immediately
          start writing your business logic.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
        <ScrollReveal yOffset={20} duration={0.8} className="h-full">
          <BorderGlow
            borderRadius={24}
            glowColor="210 100% 60%"
            className="h-full"
          >
            <SpotlightCard
              spotlightColor="rgba(59, 130, 246, 0.15)"
              className="h-full rounded-[inherit] overflow-hidden"
            >
              <div className="p-4 md:p-8 h-full bg-linear-to-br from-blue-500/10 via-foreground/2 to-transparent relative flex flex-col">
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[100px]" />
                <div className="flex items-center gap-2.5 mb-4 md:mb-6 ml-1">
                  <CheckCircle className="w-6 h-6 md:w-8 md:h-8 text-blue-500" />
                  <h3 className="text-xl md:text-2xl font-heading font-medium text-foreground">
                    Perfect for you if you're...
                  </h3>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  {builtFor.map((item, i) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={i}
                        className="p-3 sm:p-4 md:p-6 rounded-2xl bg-background/70 border border-border backdrop-blur-sm hover:border-blue-500/30 transition-colors"
                      >
                        <Icon className="w-5 h-5 md:w-6 md:h-6 text-blue-400 mb-4" />
                        <h4 className="text-foreground font-heading font-medium mb-2">
                          {item.title}
                        </h4>
                        <p className="text-sm text-muted leading-relaxed font-body">
                          {item.desc}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </SpotlightCard>
          </BorderGlow>
        </ScrollReveal>

        <ScrollReveal
          yOffset={20}
          duration={0.8}
          delay={0.1}
          className="h-full"
        >
          <BorderGlow
            borderRadius={24}
            glowColor="0 100% 60%"
            className="h-full"
          >
            <SpotlightCard
              spotlightColor="rgba(239, 68, 68, 0.15)"
              className="h-full rounded-[inherit] overflow-hidden"
            >
              <div className="p-4 md:p-8 h-full bg-linear-to-br from-red-500/5 via-foreground/2 to-transparent relative flex flex-col">
                <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/10 rounded-full blur-[100px]" />
                <div className="flex items-center gap-2.5 mb-4 md:mb-6 ml-1">
                  <Ban className="w-6 h-6 md:w-8 md:h-8 text-red-500" />
                  <h3 className="text-xl md:text-2xl font-heading font-medium text-foreground">
                    Not for you if...
                  </h3>
                </div>
                <div className="space-y-2.5 md:space-y-3.5">
                  {notFor.map((text, i) => (
                    <div
                      key={i}
                      className="flex md:items-center items-start gap-2 md:gap-3 p-3 md:p-4 rounded-xl bg-background/70 border border-border backdrop-blur-sm"
                    >
                      <XCircle className="w-4.5 h-4.5 md:w-5 md:h-5 text-red-400 shrink-0 mt-1 md:mt-0" />
                      <p className="text-muted leading-relaxed font-body">
                        {text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </BorderGlow>
        </ScrollReveal>
      </div>
    </section>
  );
}
