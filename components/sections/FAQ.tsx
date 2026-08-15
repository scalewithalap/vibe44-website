import Link from "next/link";
import { ShinyText } from "@/components/ui/ShinyText";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { FAQList } from "@/components/ui/FAQList";

const FAQS = [
  {
    question: "What exactly is Vibe44?",
    answer:
      "It's a production-ready Next.js SaaS boilerplate that skips the boring setup. I've pre-built authentication, payments, multi-tenancy, and a premium UI kit. You get a complete, high-performance foundation so you can go from 'idea' to 'deployed' in hours, not months.",
  },
  {
    question: "Is this just another generic boilerplate?",
    answer:
      "Definitely not. Vibe44 is the first boilerplate engineered specifically for the AI era. It's 'agent-native'—meaning the codebase is structured so AI coding agents (like Cursor, Claude Code, Antigravity, Codex, Copilot, etc.) understand it instantly. This eliminates AI hallucinations and makes vibecoding incredibly fast & reliable.",
  },
  {
    question: "Does Vibe44 offer an MCP server for its documentation?",
    answer:
      "Yes. Vibe44 offers a live Model Context Protocol (MCP) server at https://vibe44.com/mcp. This allows your AI coding assistants (like Cursor, Claude Code, Codex, Antigravity, etc.) to easily communicate with and query Vibe44's entire documentation library, providing flawless workspace context automatically.",
  },
  {
    question: "Do I need to be a senior engineer to use this?",
    answer:
      "No. Whether you're a seasoned developer or a non-technical founder using AI to 'vibecode', Vibe44 works for you. The agent-friendly architecture means your AI coding agent actually understands the codebase, making adding complex features shockingly easy.",
  },
  {
    question: "What do I get with my purchase?",
    answer:
      "Everything you need to launch forever. You get full lifetime access to the source code, all future updates, detailed documentation, and entry into my private Discord. It's a single, one-time investment to build unlimited SaaS products.",
  },
  {
    question: "How is Vibe44 different from free templates?",
    answer:
      "Free templates give you a basic 'hello world' and leave you to build the hard stuff. Vibe44 gives you a complete, battle-tested business engine. I've already solved the brutal complexities: secure multi-tenancy, rock-solid payment webhooks, and a premium design system that builds trust instantly.",
  },
  {
    question: "Can I build an AI-powered SaaS with Vibe44?",
    answer:
      "Absolutely. Vibe44 was born for AI. It includes deep, pre-configured integrations for AI workflows, making it the perfect launchpad for your next LLM-powered SaaS wrapper or complex AI platform.",
  },
  {
    question: "Is it a subscription or one-time payment?",
    answer:
      "100% one-time payment. No hidden fees, no recurring subscriptions. You pay once and own the ultimate launch engine forever.",
  },
  {
    question: "How many projects can I build with one license?",
    answer:
      "Unlimited. Build your main startup, ten side hustles, or use it for client work. One license gives you the freedom to launch as many profitable commercial projects as you want. (Just don't resell the boilerplate code itself).",
  },
  {
    question: "How quickly can I actually launch?",
    answer:
      "Extremely fast. Most founders deploy their live, working app within 2 hours. I've eliminated weeks of tedious setup, so you can spend your time building your unique features and getting your first paying customers today.",
  },
  {
    question: "Will you keep Vibe44 updated?",
    answer:
      "Yes. I rely on Vibe44 to launch my own profitable products. Keeping the codebase sharp, incredibly secure, and completely up-to-date with the absolute latest Next.js features is my top priority.",
  },
  {
    question: "What kind of support is available?",
    answer:
      "Premium support comes directly from the creator - Alap. Buyers get exclusive access to a private Discord for 1-on-1 assistance. For everyone else, you're welcome to join our free public Discord community to connect and learn.",
  },
];

export function FAQ() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section className="relative pt-8 md:pt-12 px-2 md:px-28 max-w-8xl mx-auto overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="text-center mb-6 md:mb-8 mx-auto">
        <h3 className="text-xs md:text-sm font-heading text-muted mb-2 tracking-widest uppercase flex items-center justify-center gap-2">
          <span className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-orange-600 dark:bg-orange-400 animate-pulse shadow-[0_0_8px_rgba(249,115,22,0.5)]" />
          FAQ
        </h3>
        <h2 className="text-3xl md:text-5xl font-heading mb-2 leading-[1.05] font-semibold px-2">
          <ShinyText text="No Secrets Kept." className="text-foreground" />{" "}
          <span className="text-gradient">Just Crystal Clear Answers.</span>
        </h2>
        <p className="text-muted text-sm leading-snug md:text-lg font-body mx-auto max-w-full md:max-w-6xl md:px-8">
          Everything you need to know about Vibe44, our agent-native
          architecture, and the one-time payment model that helps you ship
          high-performance SaaS products without the monthly subscription tax.
        </p>
      </div>

      <div className="max-w-8xl w-full mx-auto relative border border-muted/20 rounded-3xl overflow-hidden shadow-2xl shadow-accent/5 group px-0.5 md:px-0">
        <div className="absolute inset-0 bg-accent/5 rounded-3xl blur-2xl transition-colors duration-500" />
        <SpotlightCard
          spotlightColor="rgba(255, 255, 255, 0.05)"
          className="py-3.5 px-2 md:p-6 card-glass"
        >
          <FAQList faqs={FAQS} />
        </SpotlightCard>
      </div>

      {/* Community CTA */}
      <div className="mt-2 md:mt-4 text-center px-1">
        <p className="text-muted font-body text-sm md:text-lg">
          Still got questions? Hop into the official{" "}
          <Link
            href="https://discord.gg/gG5ahdbtG"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:underline font-medium"
          >
            Vibe44 Discord Community
          </Link>{" "}
          & chat with me directly. Don't worry, it's FREE to join!
        </p>
      </div>
    </section>
  );
}
