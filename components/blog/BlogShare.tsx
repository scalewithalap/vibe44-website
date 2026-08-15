"use client";

import React, { useState } from "react";
import { Share2, Link2, Check } from "lucide-react";

// Inline Icons (Monochrome styled to match X/Twitter and LinkedIn)
function TwitterIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16 16"
      fill="currentColor"
      className={className}
    >
      <path d="M12.6.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867-5.07-4.425 5.07H.316l5.733-6.57L0 .75h5.063l3.495 4.633L12.601.75Zm-.86 13.028h1.36L4.323 2.145H2.865z" />
    </svg>
  );
}

function LinkedinIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
  );
}

function HackerNewsIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12.4 12.1l4.9-9.1h-2.3l-3.7 7.1-3.7-7.1H5.3l4.9 9.1V21h2.2v-8.9z" />
    </svg>
  );
}

function RedditIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M24 11.5c0-1.65-1.35-3-3-3-.96 0-1.86.48-2.42 1.24-1.64-1-3.85-1.64-6.29-1.72l1.3-4.08 4.29 1c.02.94.8 1.7 1.77 1.7 1 0 1.8-.8 1.8-1.8s-.8-1.8-1.8-1.8c-.88 0-1.6.63-1.76 1.45l-4.7-1.1c-.18-.04-.37.04-.45.2L11 8.02c-2.48.06-4.73.7-6.39 1.72-.56-.76-1.46-1.24-2.42-1.24-1.65 0-3 1.35-3 3 0 1.07.57 2.01 1.43 2.54-.04.2-.07.4-.07.6 0 3.66 4.93 6.63 11 6.63s11-2.97 11-6.63c0-.2-.03-.4-.07-.6.86-.53 1.43-1.47 1.43-2.54zm-18 1c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5-.67 1.5-1.5 1.5-1.5-.67-1.5-1.5zm11 4.5c-1.83 1.83-5.3 1.83-7.13 0-.17-.17-.17-.44 0-.6.17-.17.44-.17.6 0 1.5 1.5 4.43 1.5 5.93 0 .17-.17.44-.17.6 0 .17.16.17.43 0 .6zm-.5-3c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
    </svg>
  );
}

function FacebookIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function WhatsAppIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.455 5.703 1.458h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

interface BlogShareProps {
  url: string;
  title: string;
}

export function BlogShare({ url, title }: BlogShareProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy link:", err);
    }
  };

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  const encodedShareText = encodeURIComponent(`${title} - ${url}`);

  const shareLinks = {
    x: `https://x.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    hn: `https://news.ycombinator.com/submitlink?u=${encodedUrl}&t=${encodedTitle}`,
    reddit: `https://www.reddit.com/submit?url=${encodedUrl}&title=${encodedTitle}`,
    whatsapp: `https://api.whatsapp.com/send?text=${encodedShareText}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 py-4 md:py-8 border-b border-muted/30">
      <span className="text-sm font-heading font-semibold text-foreground flex items-center gap-2">
        <Share2 className="w-4 h-4 text-accent" /> Share this article
      </span>
      <div className="flex flex-wrap items-center gap-3">
        {/* X */}
        <a
          href={shareLinks.x}
          target="_blank"
          rel="noopener noreferrer"
          className="w-9 h-9 rounded-xl leading-none bg-foreground/3 border border-border/50 flex items-center justify-center text-muted hover:text-accent hover:border-accent/40 hover:bg-accent/5 transition-all active:scale-95 cursor-pointer"
          aria-label="Share on X"
        >
          <TwitterIcon className="w-4 h-4 cursor-pointer" />
        </a>

        {/* LinkedIn */}
        <a
          href={shareLinks.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="w-9 h-9 rounded-xl leading-none bg-foreground/3 border border-border/50 flex items-center justify-center text-muted hover:text-accent hover:border-accent/40 hover:bg-accent/5 transition-all active:scale-95 cursor-pointer"
          aria-label="Share on LinkedIn"
        >
          <LinkedinIcon className="w-4 h-4 cursor-pointer" />
        </a>

        {/* Hacker News */}
        <a
          href={shareLinks.hn}
          target="_blank"
          rel="noopener noreferrer"
          className="w-9 h-9 rounded-xl leading-none bg-foreground/3 border border-border/50 flex items-center justify-center text-muted hover:text-accent hover:border-accent/40 hover:bg-accent/5 transition-all active:scale-95 cursor-pointer"
          aria-label="Share on Hacker News"
        >
          <HackerNewsIcon className="w-4.5 h-4.5 cursor-pointer" />
        </a>

        {/* Reddit */}
        <a
          href={shareLinks.reddit}
          target="_blank"
          rel="noopener noreferrer"
          className="w-9 h-9 rounded-xl leading-none bg-foreground/3 border border-border/50 flex items-center justify-center text-muted hover:text-accent hover:border-accent/40 hover:bg-accent/5 transition-all active:scale-95 cursor-pointer"
          aria-label="Share on Reddit"
        >
          <RedditIcon className="w-4 h-4 cursor-pointer" />
        </a>

        {/* Facebook */}
        <a
          href={shareLinks.facebook}
          target="_blank"
          rel="noopener noreferrer"
          className="w-9 h-9 rounded-xl leading-none bg-foreground/3 border border-border/50 flex items-center justify-center text-muted hover:text-accent hover:border-accent/40 hover:bg-accent/5 transition-all active:scale-95 cursor-pointer"
          aria-label="Share on Facebook"
        >
          <FacebookIcon className="w-4 h-4 cursor-pointer" />
        </a>

        {/* WhatsApp */}
        <a
          href={shareLinks.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="w-9 h-9 rounded-xl leading-none bg-foreground/3 border border-border/50 flex items-center justify-center text-muted hover:text-accent hover:border-accent/40 hover:bg-accent/5 transition-all active:scale-95 cursor-pointer"
          aria-label="Share on WhatsApp"
        >
          <WhatsAppIcon className="w-4 h-4 cursor-pointer" />
        </a>

        {/* Copy Link */}
        <button
          onClick={handleCopyLink}
          className="w-9 h-9 rounded-xl leading-none bg-foreground/3 border border-border/50 flex items-center justify-center text-muted hover:text-accent hover:border-accent/40 hover:bg-accent/5 transition-all active:scale-95 cursor-pointer relative"
          aria-label="Copy article link"
        >
          {copied ? (
            <Check className="w-4 h-4 text-emerald-500 transition-all scale-110" />
          ) : (
            <Link2 className="w-4 h-4 cursor-pointer" />
          )}
          {copied && (
            <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-emerald-500 text-white text-[10px] font-heading font-bold rounded shadow-md pointer-events-none animate-fade-in-up">
              Copied!
            </span>
          )}
        </button>
      </div>
    </div>
  );
}
