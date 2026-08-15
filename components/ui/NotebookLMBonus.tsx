"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageCircleQuestion, ExternalLink, X } from "lucide-react";
import Link from "next/link";

export function NotebookLMBonus() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed bottom-17 right-4 z-1000 w-[calc(100vw-2rem)] sm:w-80 p-6 rounded-2xl bg-background/80 backdrop-blur-2xl border border-muted/30 shadow-2xl"
          >
            <div className="relative">
              <h3 className="text-lg font-heading font-bold text-foreground mb-2 flex items-center gap-2">
                <MessageCircleQuestion className="w-5 h-5 text-accent" />
                Chat with Vibe44 Docs
              </h3>
              <p className="text-sm text-muted mb-4 leading-relaxed">
                If you want to chat with the Vibe44 documentation, then click on
                the below button to browse the official Vibe44 Notebook in
                Google NotebookLM.
              </p>

              <Link
                href="https://notebooklm.google.com/notebook/084ac97b-a905-43ec-bf1e-720e8738dce7"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3 px-4 bg-accent text-background rounded-xl leading-none font-heading font-semibold hover:bg-foreground transition-all active:scale-[0.98] group"
              >
                Explore Vibe44 Notebook
                <ExternalLink className="w-4 h-4" />
              </Link>

              <p className="mt-3 text-xs text-muted-foreground/80 text-center">
                Note: You'll need to be logged into your Google account to view
                the Notebook & chat with it.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-4 right-4 z-1000 p-2.5 rounded-xl leading-none shadow-lg transition-all active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
          isOpen
            ? "bg-background text-foreground border border-muted/90 md:p-2"
            : "bg-accent text-background md:py-2 md:px-4"
        }`}
        aria-label="Toggle NotebookLM Chat"
      >
        {isOpen ? (
          <X className="w-5 h-5 md:w-6 md:h-6" aria-hidden="true" />
        ) : (
          <>
            <div className="items-center gap-1 hidden md:flex">
              <MessageCircleQuestion className="w-6 h-6" aria-hidden="true" />
              <span className="text-lg font-semibold cursor-pointer">
                Ask AI
              </span>
            </div>
            <div className="block md:hidden">
              <MessageCircleQuestion
                className="w-5.5 h-5.5"
                aria-hidden="true"
              />
            </div>
          </>
        )}
      </motion.button>
    </>
  );
}
