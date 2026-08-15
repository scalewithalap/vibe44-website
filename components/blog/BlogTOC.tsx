"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion } from "motion/react";

export interface TOCItem {
  title: React.ReactNode;
  url: string;
  depth: number;
}

interface BlogTOCProps {
  toc: TOCItem[];
}

export function BlogTOC({ toc }: BlogTOCProps) {
  // Filter H2 and H3 headings
  const items = toc.filter((item) => item.depth === 2 || item.depth === 3);
  const [activeId, setActiveId] = useState<string>("");
  const observer = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    if (items.length === 0) return;

    // Disconnect any existing observer
    if (observer.current) {
      observer.current.disconnect();
    }

    // Set up Intersection Observer to track which heading is currently in view
    const headingElements = items
      .map((item) => {
        const id = item.url.startsWith('#') ? item.url.slice(1) : item.url;
        return document.getElementById(id);
      })
      .filter((el): el is HTMLElement => el !== null);

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      // Find the first entry that is intersecting the viewport
      const visibleEntry = entries.find((entry) => entry.isIntersecting);
      if (visibleEntry) {
        setActiveId(visibleEntry.target.id);
      }
    };

    // We observe elements when they cross the 30% line from the top of the screen
    observer.current = new IntersectionObserver(handleIntersection, {
      rootMargin: "-120px 0px -70% 0px",
      threshold: 0,
    });

    headingElements.forEach((el) => observer.current?.observe(el));

    // Cleanup
    return () => {
      if (observer.current) {
        observer.current.disconnect();
      }
    };
  }, [items]);

  if (items.length === 0) return null;

  return (
    <div className="space-y-3">
      <p className="text-[10px] font-bold text-muted/60 uppercase font-heading tracking-[0.2em] px-1">
        On this page
      </p>
      
      <nav className="flex flex-col border-l border-border/30 font-heading text-[13px] relative">
        {items.map((item) => {
          const id = item.url.startsWith('#') ? item.url.slice(1) : item.url;
          const isActive = activeId === id;
          
          return (
            <a
              key={item.url}
              href={item.url}
              onClick={(e) => {
                e.preventDefault();
                const element = document.getElementById(id);
                if (element) {
                  // Scroll with a offset to account for sticky header height
                  const topBarHeight = document.querySelector(".bg-accent\\/10")?.clientHeight || 0;
                  const headerHeight = 80;
                  const offset = topBarHeight + headerHeight;
                  const elementPosition = element.getBoundingClientRect().top;
                  const targetPosition = elementPosition + window.scrollY - offset;
                  
                  window.scrollTo({
                    top: targetPosition,
                    behavior: "smooth",
                  });
                  
                  // Update URL hash manually
                  window.history.pushState(null, "", item.url);
                  setActiveId(id);
                }
              }}
              className={`block py-1.5 transition-all relative cursor-pointer no-underline ${
                item.depth === 3 ? "pl-5 text-[12px]" : "pl-3.5"
              } ${
                isActive
                  ? "text-accent font-semibold"
                  : "text-muted/70 hover:text-foreground"
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeTOCLine"
                  className="absolute left-0 top-0 bottom-0 w-[2px] bg-accent -ml-px shadow-[0_0_8px_var(--accent)]"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              <span className="cursor-pointer">{item.title}</span>
            </a>
          );
        })}
      </nav>
    </div>
  );
}
