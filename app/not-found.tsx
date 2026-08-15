"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Home, HelpCircle } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { TopBar } from "@/components/layout/TopBar";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { MagneticButton } from "@/components/ui/MagneticButton";

export default function NotFound() {
  return (
    <main className="min-h-screen relative overflow-clip flex flex-col justify-between">
      <CustomCursor />

      {/* Atmospheric background gradients - GPU Optimized */}
      <div className="fixed inset-0 z-[-1] pointer-events-none contain-strict">
        <div
          className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-900/10 blur-[80px]"
          style={{ transform: "translateZ(0)" }}
        />
        <div
          className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-violet-900/5 blur-[80px]"
          style={{ transform: "translateZ(0)" }}
        />
        <div
          className="absolute top-[30%] left-[30%] w-[35%] h-[35%] rounded-full bg-accent/5 blur-[100px]"
          style={{ transform: "translateZ(0)" }}
        />
      </div>

      <div>
        <TopBar />
        <Header />

        {/* Core 404 Container */}
        <section className="relative z-10 flex flex-col items-center justify-center pt-32 pb-20 px-4 md:px-6 text-center max-w-3xl mx-auto">
          {/* Decorative Glowing Ring */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-accent/5 border border-accent/10 blur-xl pointer-events-none"
          />

          {/* Animated 404 Number */}
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-8xl sm:text-9xl md:text-[12rem] font-bold font-heading tracking-tighter leading-none mb-4 text-gradient select-none"
          >
            404
          </motion.h1>

          {/* Branded Subtitle */}
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-2xl sm:text-3xl font-bold font-heading text-foreground mb-4 tracking-tight"
          >
            Lost in Vibe44 Agent's Space!
          </motion.h2>

          {/* Informative Description */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-muted text-base sm:text-lg max-w-xl leading-relaxed mb-10"
          >
            Our AI agents scanned the entire codebase and documentation
            pipelines, but could not find the page you are looking for. It may
            have moved, or never existed.
          </motion.p>

          {/* Action Controls */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center gap-4 justify-center w-full sm:w-auto"
          >
            {/* Go Back Home */}
            <MagneticButton>
              <Link
                href="/"
                className="group text-sm md:text-base relative bg-accent border border-accent text-background px-6 py-3 font-heading font-semibold rounded-xl leading-none overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:shadow-xl hover:shadow-foreground/10 flex items-center justify-center gap-2 cursor-pointer w-full sm:w-auto"
              >
                <Home className="w-4 h-4" />
                Go Back Home
              </Link>
            </MagneticButton>

            {/* Read Documentation */}
            <MagneticButton>
              <Link
                href="/docs"
                className="group relative text-sm md:text-base px-6 py-3 font-heading font-semibold rounded-xl leading-none cursor-pointer overflow-hidden flex items-center justify-center gap-2 transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:shadow-xl hover:shadow-foreground/10 active:scale-95 border border-foreground/35 bg-background/5 hover:bg-background/50 hover:border-accent/80 backdrop-blur-xl text-foreground w-full sm:w-auto"
              >
                <HelpCircle className="w-4 h-4 group-hover:text-accent transition-colors duration-200" />
                Explore the Docs
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 group-hover:text-accent transition-all duration-200" />
              </Link>
            </MagneticButton>
          </motion.div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
