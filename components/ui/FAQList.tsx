"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export function FAQList({ faqs }: { faqs: { question: string; answer: string }[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
      {faqs.map((faq, i) => (
        <div
          key={i}
          className={`border border-muted/15 rounded-2xl overflow-hidden transition-all duration-300 h-fit ${openIndex === i ? "bg-accent/3 shadow-md" : ""}`}
        >
          <button
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            className="w-full px-3.5 md:px-6 py-2.5 md:py-4 text-left grid grid-cols-[1fr_auto] hover:text-accent/80 gap-4 items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer group active:scale-[0.99] transition-transform rounded-xl leading-none"
            aria-expanded={openIndex === i}
            aria-controls={`faq-answer-${i}`}
          >
            <span
              className={`font-heading text-lg font-medium cursor-pointer leading-tight transition-colors hover:text-accent/80 ${openIndex === i ? "translate-y-1 text-accent" : "text-foreground"}`}
            >
              {faq.question}
            </span>
            <div
              className={`w-8 h-8 rounded-xl leading-none flex items-center justify-center border transition-all duration-300 ${openIndex === i ? "bg-accent/10 border-accent/30 text-accent rotate-180" : "border-border/50 text-muted"}`}
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>
          </button>
          <AnimatePresence>
            {openIndex === i && (
              <motion.div
                id={`faq-answer-${i}`}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="overflow-hidden"
              >
                <div className="px-6 pb-6 text-foreground dark:text-foreground/80 leading-relaxed border-t border-muted/15 pt-3 md:pt-4 mt-2 font-body">
                  {faq.answer}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
