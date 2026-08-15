"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Cookie } from "lucide-react";
import Link from "next/link";

export function CookieNotice() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check local storage after mount to prevent hydration mismatch
    const hasConsented = localStorage.getItem("vibe44_cookie_consent");
    if (!hasConsented) {
      // Add a slight delay before showing the banner
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("vibe44_cookie_consent", "accepted");
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem("vibe44_cookie_consent", "declined");
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0, transition: { duration: 0.3 } }}
          transition={{
            duration: 0.5,
            type: "spring",
            damping: 25,
            stiffness: 200,
          }}
          className="fixed bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-auto z-100 sm:max-w-md"
        >
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-background/80 backdrop-blur-xl shadow-2xl p-6">
            {/* Subtle glow effect */}
            <div className="absolute inset-0 bg-linear-to-tr from-accent/10 to-violet-500/10 opacity-50 pointer-events-none" />

            <div className="relative z-10">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                    <Cookie className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="text-foreground font-semibold font-heading">
                    We value your privacy
                  </h3>
                </div>
              </div>

              <p className="text-muted text-sm leading-relaxed mb-6 font-body">
                We use cookies to enhance your browsing experience and remember
                your preferences. By clicking accept, you consent to our use of
                cookies. Read our{" "}
                <Link
                  href="/cookie-policy"
                  className="text-accent hover:underline"
                >
                  Cookie Policy
                </Link>{" "}
                for details.
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleAccept}
                  className="flex-1 px-4 py-2.5 bg-accent text-background font-semibold rounded-xl leading-none hover:bg-accent/90 transition-colors text-sm font-heading cursor-pointer"
                >
                  Accept All
                </button>
                <button
                  onClick={handleDecline}
                  className="flex-1 px-4 py-2.5 bg-white/5 text-foreground font-medium rounded-xl leading-none hover:bg-white/10 border border-white/10 transition-colors text-sm font-heading cursor-pointer"
                >
                  Essential Only
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
