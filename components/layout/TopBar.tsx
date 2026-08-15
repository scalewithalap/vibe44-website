"use client";

import { ExternalLink } from "lucide-react";
import { motion } from "motion/react";
import { CheckoutLink } from "@/components/ui/CheckoutLink";

export function TopBar() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="relative w-full h-10 bg-accent/10 overflow-hidden flex items-center justify-center px-4"
    >
      {/* Subtle background animation */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,transparent,rgba(168,85,247,0.05),transparent)] animate-shimmer" />
      </div>

      {/* Desktop Version */}
      <div className="hidden md:flex relative z-10 items-center gap-2 text-sm font-heading font-medium tracking-wide">
        <span className="text-foreground/90 leading-tight">
          💸 <span className="text-accent font-bold">Launch Offer:</span> Save
          at least <span className="font-bold text-accent">$132</span> on all
          lifetime licenses. For the first 50 founders,{" "}
          <span className="text-accent font-bold">32 left</span>.
        </span>
        <CheckoutLink
          productId={process.env.NEXT_PUBLIC_CREEM_PRODUCT_ID_STARTER!}
        >
          <button className="group flex items-center gap-1 text-gradient hover:text-accent/80 transition-colors border-b border-accent/30 hover:border-accent whitespace-nowrap cursor-pointer">
            Claim Now
            <ExternalLink className="w-3 h-3" />
          </button>
        </CheckoutLink>
      </div>

      {/* Tablet Version */}
      <div className="hidden sm:flex md:hidden justify-center relative z-10 items-center gap-1.5 text-xs font-heading font-medium tracking-wide px-2">
        <span className="text-foreground leading-tight">
          💸 <span className="text-accent font-bold">Launch Offer:</span> Save{" "}
          <span className="font-bold text-accent">at least $132</span>. For the
          first 50 founders,{" "}
          <span className="text-accent font-bold">32 left</span>.
        </span>
        <CheckoutLink
          productId={process.env.NEXT_PUBLIC_CREEM_PRODUCT_ID_STARTER!}
        >
          <button className="group flex items-center gap-0.5 text-gradient hover:text-accent/80 transition-colors border-b border-accent/30 hover:border-accent whitespace-nowrap cursor-pointer">
            Claim Now
            <ExternalLink className="w-3 h-3" />
          </button>
        </CheckoutLink>
      </div>

      {/* Mobile Version */}
      <div className="flex sm:hidden justify-center relative z-10 items-center gap-0.5 text-[11px] font-heading font-semibold px-1">
        <span className="text-foreground leading-tight">
          💸 Launch Offer for the first 50 founders:{" "}
          <span className="font-bold text-accent">Save at least $132</span>.
        </span>
      </div>
    </motion.div>
  );
}
