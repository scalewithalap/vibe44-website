"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Crown, ExternalLink, ShieldCheck } from "lucide-react";
import { CheckoutLink } from "@/components/ui/CheckoutLink";
import { BorderGlow } from "@/components/ui/BorderGlow";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export function ExitIntent() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasShown, setHasShown] = useState(false);

  useEffect(() => {
    // Check if we've already shown it in this session
    const shown = sessionStorage.getItem("exit_intent_shown");
    if (shown) {
      setHasShown(true);
      return;
    }

    const handleMouseLeave = (e: MouseEvent) => {
      // Only trigger if mouse moves toward the top (address bar area)
      if (e.clientY <= 0 && !hasShown) {
        setIsOpen(true);
        setHasShown(true);
        sessionStorage.setItem("exit_intent_shown", "true");
      }
    };

    document.addEventListener("mouseleave", handleMouseLeave);
    return () => document.removeEventListener("mouseleave", handleMouseLeave);
  }, [hasShown]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-100 flex items-center justify-center p-4 sm:p-6 pointer-events-none">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="absolute inset-0 bg-background/80 backdrop-blur-sm pointer-events-auto"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-xl pointer-events-auto"
          >
            <BorderGlow
              backgroundColor="var(--background)"
              glowColor="280 100% 60%"
              borderRadius={24}
            >
              <SpotlightCard
                className="p-6 sm:p-8 bg-linear-to-br from-foreground/5 to-transparent rounded-[inherit] overflow-hidden border border-border/50 shadow-2xl"
                spotlightColor="rgba(168, 85, 247, 0.1)"
              >
                <button
                  onClick={() => setIsOpen(false)}
                  className="absolute top-4 right-4 p-2 text-muted hover:text-foreground transition-colors rounded-full hover:bg-foreground/5"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="relative z-10 text-center">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-xs font-heading font-medium text-accent mb-6">
                    🔥 Wait! Don't miss the launch deal.
                  </div>

                  <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-4 text-foreground leading-tight">
                    Start Your AI SaaS{" "}
                    <span className="text-gradient">Today!</span>
                  </h2>

                  <p className="text-muted text-base sm:text-lg mb-6 font-body max-w-full mx-auto">
                    Join the first{" "}
                    <span className="text-accent font-bold">
                      50 builders (32 left)
                    </span>{" "}
                    and save{" "}
                    <span className="text-accent font-bold">at least $132</span>{" "}
                    on your Vibe44 license with our Launch offer. Everything you
                    need to ship is ready for you. Discount is automatically
                    applied at checkout.
                  </p>

                  <div className="flex flex-col gap-4">
                    <CheckoutLink
                      productId={
                        process.env.NEXT_PUBLIC_CREEM_PRODUCT_ID_STARTER!
                      }
                      onClick={() => setIsOpen(false)}
                    >
                      <button className="group flex items-center text-2xl justify-center gap-2 w-full p-4 bg-accent text-background font-heading font-bold rounded-xl leading-none shadow-xl shadow-accent/20 hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer">
                        Secure Launch Price — $197
                        <ExternalLink className="w-5 h-5" />
                      </button>
                    </CheckoutLink>

                    <div className="flex items-center justify-center gap-6 text-md text-muted font-heading">
                      <span className="flex items-center gap-1.5">
                        <ShieldCheck className="w-4.5 h-4.5 text-green-500" />
                        Secure checkout
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Crown className="w-4.5 h-4.5 text-accent" />
                        Lifetime access
                      </span>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </BorderGlow>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
