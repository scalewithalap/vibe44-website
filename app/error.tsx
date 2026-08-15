"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { AlertCircle, RefreshCw, Home, ChevronDown, ChevronUp, Terminal } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { TopBar } from "@/components/layout/TopBar";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { MagneticButton } from "@/components/ui/MagneticButton";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorProps) {
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    // Log the error details to console for debugging
    console.error("Application error boundary triggered:", error);
  }, [error]);

  return (
    <main className="min-h-screen relative overflow-clip flex flex-col justify-between">
      <CustomCursor />

      {/* Atmospheric background gradients - GPU Optimized */}
      <div className="fixed inset-0 z-[-1] pointer-events-none contain-strict">
        <div
          className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-red-900/10 blur-[80px]"
          style={{ transform: "translateZ(0)" }}
        />
        <div
          className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-violet-900/5 blur-[80px]"
          style={{ transform: "translateZ(0)" }}
        />
        <div
          className="absolute top-[30%] left-[30%] w-[35%] h-[35%] rounded-full bg-red-600/5 blur-[100px]"
          style={{ transform: "translateZ(0)" }}
        />
      </div>

      <div>
        <TopBar />
        <Header />

        {/* Core Error Container */}
        <section className="relative z-10 flex flex-col items-center justify-center pt-32 pb-20 px-4 md:px-6 text-center max-w-3xl mx-auto">
          {/* Animated Warning Icon Glow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="w-20 h-20 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-8 relative"
          >
            <AlertCircle className="w-10 h-10 text-red-500" />
            <span className="absolute inset-0 rounded-full border border-red-500/30 animate-ping opacity-25" />
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold font-heading tracking-tight text-foreground mb-4"
          >
            Pipeline Interrupted
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-muted text-base sm:text-lg max-w-xl leading-relaxed mb-8 mx-auto"
          >
            An unexpected error occurred within our active AI SaaS segment. Our engineering agents have caught this boundary event and are analyzing the execution logs.
          </motion.p>

          {/* Action Controls */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4 justify-center w-full sm:w-auto mb-12"
          >
            {/* Try Reconnection (Reset) */}
            <MagneticButton>
              <button
                onClick={() => reset()}
                className="group text-sm md:text-base relative bg-accent border border-accent text-background px-6 py-3 font-heading font-semibold rounded-xl leading-none overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:shadow-xl hover:shadow-foreground/10 flex items-center justify-center gap-2 cursor-pointer w-full sm:w-auto"
              >
                <RefreshCw className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
                Try Reconnection
              </button>
            </MagneticButton>

            {/* Go Back Home */}
            <MagneticButton>
              <Link
                href="/"
                className="group relative text-sm md:text-base px-6 py-3 font-heading font-semibold rounded-xl leading-none cursor-pointer overflow-hidden flex items-center justify-center gap-2 transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:shadow-xl hover:shadow-foreground/10 active:scale-95 border border-foreground/35 bg-background/5 hover:bg-background/50 hover:border-accent/80 backdrop-blur-xl text-foreground w-full sm:w-auto"
              >
                <Home className="w-4 h-4 group-hover:text-accent transition-colors duration-200" />
                Return Home
              </Link>
            </MagneticButton>
          </motion.div>

          {/* Glass Collapsible Diagnostics */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="w-full max-w-xl mx-auto border border-border/40 bg-background/5 backdrop-blur-md rounded-2xl overflow-hidden shadow-2xl relative"
          >
            <button
              onClick={() => setShowDetails(!showDetails)}
              className="w-full flex items-center justify-between px-6 py-4 hover:bg-foreground/5 transition-all duration-200 font-medium text-foreground text-sm cursor-pointer select-none"
            >
              <span className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-red-400" />
                Diagnostic Trace Logs
              </span>
              {showDetails ? (
                <ChevronUp className="w-4 h-4 text-muted-foreground" />
              ) : (
                <ChevronDown className="w-4 h-4 text-muted-foreground" />
              )}
            </button>

            <AnimatePresence>
              {showDetails && (
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: "auto" }}
                  exit={{ height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden border-t border-border/30 bg-black/40 text-left"
                >
                  <div className="p-6 font-mono text-xs text-red-300/95 leading-relaxed space-y-3 overflow-x-auto max-h-60">
                    <p className="font-semibold text-red-400">
                      Error: {error.message || "An anonymous execution failure occurred."}
                    </p>
                    {error.digest && (
                      <p className="text-muted-foreground">
                        Digest: <span className="text-foreground">{error.digest}</span>
                      </p>
                    )}
                    <div className="pt-2 text-[10px] text-muted-foreground/80 border-t border-border/20">
                      Boundary Status: UI Segment Fault
                      <br />
                      Context Scope: App-Router Error Boundary
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
