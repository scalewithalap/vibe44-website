"use client";

import { useRef, useEffect, useCallback } from "react";
import React from "react";

export function SectionWrapper({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const handleIntersection = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("section-visible");
        }
      });
    },
    [],
  );

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Auto-mount if it's an AI crawler or search engine bot to ensure complete scrapability
    const isBot =
      /bot|google|baidu|bing|msn|duckduckbot|teoma|slurp|yandex|crawler|spider|lighthouse|chrome-lighthouse|gptbot|claudebot|perplexity|cohere|applebot|firecrawl/i.test(
        navigator.userAgent,
      );
    if (isBot) {
      el.classList.add("section-visible");
      return;
    }

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) {
      el.classList.add("section-visible");
      return;
    }

    const animObserver = new IntersectionObserver(handleIntersection, {
      rootMargin: "-10%",
      threshold: 0,
    });

    animObserver.observe(el);

    return () => {
      animObserver.disconnect();
    };
  }, [handleIntersection]);

  return (
    <div
      ref={ref}
      id={id}
      className={`py-4 md:py-8 section-contain section-animate section-deferred relative ${className}`}
    >
      {children}
    </div>
  );
}
