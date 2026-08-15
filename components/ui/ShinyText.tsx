"use client";

import { CSSProperties } from "react";

interface ShinyTextProps {
  text?: string;
  children?: React.ReactNode;
  disabled?: boolean;
  speed?: number;
  className?: string;
}

export function ShinyText({
  text,
  children,
  disabled = false,
  speed = 3,
  className = "",
}: ShinyTextProps) {
  const animationDuration = `${speed}s`;

  if (disabled) {
    return <span className={className}>{text || children}</span>;
  }

  return (
    <span
      className={`bg-clip-text inline animate-shine ${className}`}
      style={
        {
          backgroundImage:
            "linear-gradient(120deg, color-mix(in srgb, var(--shiny-color) 70%, transparent) 40%, var(--shiny-color) 50%, color-mix(in srgb, var(--shiny-color) 70%, transparent) 60%)",
          backgroundSize: "200% 100%",
          WebkitBackgroundClip: "text",
          color: "transparent",
          WebkitTextFillColor: "transparent",
          animationDuration: animationDuration,
        } as CSSProperties
      }
    >
      {text || children}
    </span>
  );
}
