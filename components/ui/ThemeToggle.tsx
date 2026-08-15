"use client";

import * as React from "react";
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
>(({ className, onClick, ...props }, ref) => {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <button
        ref={ref}
        {...props}
        className={cn(
          "relative inline-flex h-10.25 w-10.25 items-center justify-center rounded-full border border-border/80 bg-background text-muted shadow-lg shadow-black/10 dark:shadow-black/40",
          className,
        )}
      />
    );
  }

  const theme = resolvedTheme;

  const handleToggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (onClick) {
      onClick(event);
    }

    const nextTheme = theme === "dark" ? "light" : "dark";

    // Fallback if browser doesn't support View Transitions or prefers reduced motion
    const doc = document as unknown as ViewTransitionDocument;
    if (
      !doc.startViewTransition ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setTheme(nextTheme);
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    const transition = doc.startViewTransition(() => {
      setTheme(nextTheme);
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
          duration: 500,
          easing: "ease-in-out",
          pseudoElement: "::view-transition-new(root)",
        },
      );
    });
  };

  return (
    <button
      ref={ref}
      {...props}
      onClick={handleToggle}
      className={cn(
        "relative inline-flex h-10.25 w-10.25 items-center justify-center rounded-full border border-border/80 bg-background text-muted hover:text-foreground hover:bg-foreground/5 active:scale-95 transition-all shadow-lg shadow-black/10 dark:shadow-black/40 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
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
