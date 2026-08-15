"use client";

import { ArrowRight } from "lucide-react";
import { CheckoutLink } from "@/components/ui/CheckoutLink";

export function DocSidebarCTA() {
  return (
    <div className="relative mt-8 p-5 rounded-2xl border border-accent/10 bg-accent/5 backdrop-blur-sm overflow-hidden group shadow-[0_0_20px_rgba(var(--accent-rgb),0.02)] hover:shadow-[0_0_25px_rgba(var(--accent-rgb),0.08)] transition-all duration-300">
      {/* Light glow effect */}
      <div className="absolute -top-12 -right-12 w-24 h-24 rounded-full bg-accent/20 blur-2xl group-hover:bg-accent/30 transition-all duration-300 pointer-events-none" />

      <div className="relative z-10 flex flex-col gap-3">
        <h4 className="text-xl font-heading dark:font-medium font-semibold text-foreground leading-tight">
          Skip the Boring Stuff. Ship your SaaS this Week with Vibe44.
        </h4>

        <CheckoutLink
          productId={process.env.NEXT_PUBLIC_CREEM_PRODUCT_ID_STARTER!}
        >
          <button className="flex items-center justify-between w-full mt-2 py-2.5 px-4 text-md font-heading font-semibold bg-accent text-background rounded-xl leading-none hover:bg-foreground hover:text-background transition-all duration-200 active:scale-[0.98] group/btn cursor-pointer">
            <span className="cursor-pointer leading-none">Get Started</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
          </button>
        </CheckoutLink>
      </div>
    </div>
  );
}
