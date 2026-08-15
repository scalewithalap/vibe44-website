"use client";

import * as React from "react";
import { flushSync } from "react-dom";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

interface ViewTransitionDocument {
  startViewTransition?: (callback: () => void | Promise<void>) => {
    ready: Promise<void>;
  };
}

export const ThemeToggle = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className, onClick, ...props }, forwardedRef) => {
  const innerRef = React.useRef<HTMLButtonElement>(null);
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useImperativeHandle(
    forwardedRef,
    () => innerRef.current as HTMLButtonElement,
  );

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <button
        ref={innerRef}
        {...props}
        className={cn(
          "relative inline-flex h-10.25 w-10.25 items-center justify-center rounded-xl leading-none border border-border/80 bg-background text-muted shadow-lg shadow-black/10 dark:shadow-black/40",
          className,
        )}
      />
    );
  }

  const handleToggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (onClick) {
      onClick(event);
    }

    const nextTheme = resolvedTheme === "dark" ? "light" : "dark";

    // Fallback if browser doesn't support View Transitions or prefers reduced motion
    const doc = document as unknown as ViewTransitionDocument;
    if (
      !doc.startViewTransition ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setTheme(nextTheme);
      return;
    }

    // Strictly calculate origin from the exact center of the ThemeToggle button
    const button =
      innerRef.current || (event?.currentTarget as HTMLButtonElement);
    const rect = button.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    const transition = doc.startViewTransition(() => {
      // Synchronously flush DOM update before snapshot is captured
      flushSync(() => {
        setTheme(nextTheme);
      });
    });

    transition.ready.then(() => {
      const clipPath = [
        `circle(0px at ${x}px ${y}px)`,
        `circle(${endRadius}px at ${x}px ${y}px)`,
      ];

      document.documentElement.animate(
        {
          clipPath: clipPath,
        },
        {
          duration: 350,
          easing: "cubic-bezier(0.16, 1, 0.3, 1)",
          pseudoElement: "::view-transition-new(root)",
        },
      );
    });
  };

  return (
    <button
      ref={innerRef}
      {...props}
      onClick={handleToggle}
      className={cn(
        "relative inline-flex h-10.25 w-10.25 items-center justify-center rounded-full leading-none border border-border/80 bg-background text-muted hover:text-foreground hover:bg-foreground/5 active:scale-95 transition-all shadow-lg shadow-black/10 dark:shadow-black/40 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
        className,
      )}
      aria-label="Toggle theme"
    >
      <Sun
        className="h-[1.2rem] w-[1.2rem] hidden dark:block"
        aria-hidden="true"
      />
      <Moon
        className="h-[1.2rem] w-[1.2rem] block dark:hidden"
        aria-hidden="true"
      />
    </button>
  );
});

ThemeToggle.displayName = "ThemeToggle";

export default ThemeToggle;
