"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CountUp } from "./CountUp";

export function Preloader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if visited recently to bypass preloader completely
    if (typeof window !== "undefined" && window.sessionStorage) {
      if (sessionStorage.getItem("vibe44_visited") === "true") {
        setIsLoading(false);
        return;
      }
      sessionStorage.setItem("vibe44_visited", "true");
    }

    // We want the preloader to show for at least MIN_DISPLAY to prevent flashing
    // but never longer than MAX_DISPLAY
    const start = Date.now();
    const MIN_DISPLAY = 250;
    const MAX_DISPLAY = 500;

    const dismiss = () => {
      const elapsed = Date.now() - start;
      const remaining = Math.max(0, MIN_DISPLAY - elapsed);
      setTimeout(() => setIsLoading(false), remaining);
    };

    if (document.readyState === "complete") {
      dismiss();
    } else {
      window.addEventListener("load", dismiss, { once: true });
    }

    const maxTimer = setTimeout(() => setIsLoading(false), MAX_DISPLAY);

    return () => {
      clearTimeout(maxTimer);
      window.removeEventListener("load", dismiss);
    };
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="fixed inset-0 z-10000 flex flex-col items-center justify-center bg-background"
          role="status"
          aria-live="polite"
          aria-busy="true"
          aria-label="Loading"
        >
          {/*
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="relative w-32 h-32 mb-8"
          >
            <motion.div
              animate={{ 
                scale: [1, 1.05, 1],
                opacity: [1, 0.8, 1]
              }}
              transition={{ 
                duration: 1.5, 
                repeat: Infinity,
                ease: "easeInOut" 
              }}
              className="w-full h-full relative flex items-center justify-center"
            >
              <Image 
                src="/logo-dark.png" 
                alt="Logo" 
                fill 
                sizes="128px"
                className="object-contain hidden dark:block" 
                priority
              />
              <Image 
                src="/logo-light.png" 
                alt="Logo" 
                fill 
                sizes="128px"
                className="object-contain block dark:hidden" 
                priority
              />
            </motion.div>
          </motion.div>
          */}

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-4xl font-heading font-bold flex items-center"
          >
            <CountUp
              from={0}
              to={100}
              duration={0.3}
              className="text-gradient"
            />
            <span className="text-gradient">%</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
