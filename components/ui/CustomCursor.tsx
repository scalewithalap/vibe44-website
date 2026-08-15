'use client';

import { useEffect, useRef } from 'react';

export function CustomCursor() {
  const innerRef = useRef<HTMLDivElement>(null);
  const outerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Skip on mobile/touch devices
    if (typeof window === 'undefined' || window.matchMedia('(max-width: 768px)').matches) {
      return;
    }

    const inner = innerRef.current;
    const outer = outerRef.current;
    if (!inner || !outer) return;

    let rafId: number;

    const updateMousePosition = (e: MouseEvent) => {
      if (rafId) cancelAnimationFrame(rafId);

      rafId = requestAnimationFrame(() => {
        // Inner dot follows precisely (fast transition handled by CSS)
        inner.style.transform = `translate(${e.clientX - 8}px, ${e.clientY - 8}px) translateZ(0)`;
        // Outer ring follows with CSS transition delay for trailing effect
        outer.style.transform = `translate(${e.clientX - 16}px, ${e.clientY - 16}px) translateZ(0)`;
      });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive =
        target.tagName.toLowerCase() === 'a' ||
        target.tagName.toLowerCase() === 'button' ||
        target.closest('a') ||
        target.closest('button') ||
        target.classList.contains('cursor-pointer');

      if (isInteractive) {
        inner.classList.add('cursor-hovering');
        outer.classList.add('cursor-hovering');
      } else {
        inner.classList.remove('cursor-hovering');
        outer.classList.remove('cursor-hovering');
      }
    };

    window.addEventListener('mousemove', updateMousePosition, { passive: true });
    window.addEventListener('mouseover', handleMouseOver, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <>
      <div
        ref={innerRef}
        className="custom-cursor-inner fixed top-0 left-0 w-3.5 h-3.5 bg-accent/80 rounded-full pointer-events-none z-9999 will-change-transform hidden md:block"
        style={{ transform: "translate3d(-100px, -100px, 0)" }}
        aria-hidden="true"
      />
      <div
        ref={outerRef}
        className="custom-cursor-outer fixed top-0 left-0 w-7 h-7 border border-accent/40 rounded-full pointer-events-none z-9998 will-change-transform transition-transform duration-75 ease-out hidden md:block"
        style={{ transform: "translate3d(-100px, -100px, 0)" }}
        aria-hidden="true"
      />
    </>
  );
}
