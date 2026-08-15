"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import { CheckoutLink } from "@/components/ui/CheckoutLink";

export function StickyCtaBar() {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (isDismissed) return;

      const heroEl = document.querySelector("section");
      const pricingEl = document.getElementById("pricing");
      const faqEl = document.getElementById("faq");

      if (!heroEl) return;

      const heroBottom = heroEl.getBoundingClientRect().bottom;
      const pricingVisible = pricingEl
        ? pricingEl.getBoundingClientRect().top < window.innerHeight &&
          pricingEl.getBoundingClientRect().bottom > 0
        : false;

      // Hide from FAQ section to the bottom of the page
      const pastFaq = faqEl
        ? faqEl.getBoundingClientRect().top < window.innerHeight
        : false;

      // Show after scrolling past hero, hide when pricing is visible or past FAQ
      setIsVisible(heroBottom < -650 && !pricingVisible && !pastFaq);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isDismissed]);

  return (
    <AnimatePresence>
      {isVisible && !isDismissed && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
          className="hidden md:flex fixed z-50 pointer-events-auto md:bottom-8 md:left-1/2 md:-translate-x-1/2 md:w-max items-center justify-between gap-6 px-6 py-3 rounded-2xl bg-background/80 dark:bg-background/60 backdrop-blur-2xl border border-muted/25 shadow-2xl shadow-black/10 dark:shadow-accent/5"
        >
          {/* Urgency text */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <span className="text-xs sm:text-base font-heading font-medium text-foreground truncate">
              <span className="hidden sm:inline">
                🔥 <span className="font-bold text-accent">Launch Offer:</span>{" "}
                Save at least $132 on all tiers (32/50 left)!
              </span>
              <span className="sm:hidden">
                🔥 <span className="font-bold text-accent">Launch Offer</span> —
                Starting at $197 (32 left)
              </span>
            </span>
          </div>

          {/* CTA button */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <CheckoutLink
              productId={process.env.NEXT_PUBLIC_CREEM_PRODUCT_ID_STARTER!}
            >
              <button className="px-3 sm:px-6 py-2 sm:py-2.5 bg-linear-to-r from-accent to-rose-600 dark:to-orange-500 text-background text-xs sm:text-base font-heading font-bold rounded-xl leading-none hover:scale-105 active:scale-95 transition-all shadow-lg shadow-orange-500/25 dark:shadow-cyan-500/25 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 dark:focus-visible:ring-cyan-400 cursor-pointer flex items-center justify-center group/btn">
                <span className="hidden sm:inline cursor-pointer leading-none">
                  Starting at $197 Only
                  <span className="group-hover/btn:translate-x-2 transition-transform inline-block ml-1 -mr-1.5">
                    →
                  </span>
                </span>
                <span className="sm:hidden flex items-center leading-none">
                  Buy Now
                  <span className="group-hover/btn:translate-x-2 transition-transform inline-block ml-1">
                    →
                  </span>
                </span>
              </button>
            </CheckoutLink>
            <button
              onClick={() => setIsDismissed(true)}
              className="p-1.5 text-muted hover:text-foreground transition-colors rounded-xl leading-none hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              aria-label="Dismiss sticky bar"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
