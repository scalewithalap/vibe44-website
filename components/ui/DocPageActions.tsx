"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Copy, Check, ChevronDown, ExternalLink } from "lucide-react";
import { OpenAI, Claude, Cursor, Perplexity } from "@lobehub/icons";

interface DocPageActionsProps {
  rawMdx: string;
  pageUrl: string;
}

export function DocPageActions({ rawMdx, pageUrl }: DocPageActionsProps) {
  const [copied, setCopied] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(rawMdx);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy markdown: ", err);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const absolutePageUrl = `https://vibe44.com${pageUrl}`;
  const encodedUrl = encodeURIComponent(absolutePageUrl);

  const openOptions = [
    {
      name: "Open in ChatGPT",
      icon: <OpenAI size={16} className="shrink-0" />,
      url: `https://chatgpt.com/?q=Read+${encodedUrl}`,
    },
    {
      name: "Open in Claude",
      icon: <Claude size={16} className="shrink-0" />,
      url: `https://claude.ai/new?q=Read+${encodedUrl}`,
    },
    {
      name: "Open in Cursor",
      icon: <Cursor size={16} className="shrink-0" />,
      url: `https://cursor.com/link/prompt?text=Read+${encodedUrl}`,
    },
    {
      name: "Open in Perplexity",
      icon: <Perplexity size={16} className="shrink-0" />,
      url: `https://www.perplexity.ai/?q=Read+${encodedUrl}`,
    },
    {
      name: "Open in Scira AI",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-4 h-4 shrink-0 text-cyan-400/90"
        >
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
          <path d="M19 3v4M21 5h-4" />
        </svg>
      ),
      url: `https://scira.app/?q=Read+${encodedUrl}`,
    },
    {
      name: "Open in T3 Chat",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-4 h-4 shrink-0 text-violet-400/90"
        >
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      ),
      url: `https://t3.chat/?q=Read+${encodedUrl}`,
    },
  ];

  return (
    <div className="flex flex-wrap items-center gap-3 mb-6 not-prose">
      {/* Copy Markdown Button */}
      <button
        onClick={handleCopy}
        className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-muted hover:text-foreground bg-white/5 border border-border rounded-xl hover:bg-white/10 dark:bg-black/20 dark:hover:bg-black/40 transition-all duration-200 active:scale-[0.98] cursor-pointer"
      >
        {copied ? (
          <>
            <Check className="w-4 h-4 text-emerald-500" />
            <span>Copied!</span>
          </>
        ) : (
          <>
            <Copy className="w-4 h-4" />
            <span>Copy markdown</span>
          </>
        )}
      </button>

      {/* Open In Dropdown */}
      <div className="relative" ref={dropdownRef}>
        <button
          onClick={() => setDropdownOpen(!dropdownOpen)}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-muted hover:text-foreground bg-white/5 border border-border rounded-xl hover:bg-white/10 dark:bg-black/20 dark:hover:bg-black/40 transition-all duration-200 active:scale-[0.98] cursor-pointer"
        >
          <span>Open in</span>
          <ChevronDown
            className={`w-3.5 h-3.5 transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`}
          />
        </button>

        <AnimatePresence>
          {dropdownOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={{ duration: 0.15 }}
              className="absolute left-0 mt-2 w-60 rounded-2xl bg-background/95 backdrop-blur-xl border border-border shadow-2xl z-50 overflow-hidden dark:bg-[#0f141f]/95 dark:border-white/5"
            >
              <div className="py-1.5">
                {openOptions.map((opt) => (
                  <a
                    key={opt.name}
                    href={opt.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setDropdownOpen(false)}
                    className="group flex items-center justify-between px-4 py-2.5 text-sm text-muted hover:text-foreground hover:bg-white/5 dark:hover:bg-white/5 transition-all duration-150"
                  >
                    <div className="flex items-center gap-3">
                      {opt.icon}
                      <span className="font-medium">{opt.name}</span>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-muted-foreground/30 group-hover:text-foreground transition-colors duration-150" />
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
