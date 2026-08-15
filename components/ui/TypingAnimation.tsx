"use client";

import { useEffect, useState, useMemo } from "react";
import { motion } from "motion/react";

// Hook to detect mobile/tablet screens (below md breakpoint)
function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${breakpoint - 1}px)`);
    setIsMobile(mql.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, [breakpoint]);

  return isMobile;
}

interface TypingAnimationProps {
  text: string | string[];
  mobileText?: string | string[];
  subtext?: React.ReactNode;
  mobileSubtext?: React.ReactNode;
  subtextClassName?: string;
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
  delay?: number;
  className?: string;
  showCursor?: boolean;
  cursorCharacter?: string;
  cursorBlinkDuration?: number;
}

export function TypingAnimation({
  text,
  mobileText,
  subtext,
  mobileSubtext,
  subtextClassName = "",
  typingSpeed = 30,
  deletingSpeed = 15,
  pauseDuration = 2000,
  delay = 50,
  className = "",
  showCursor = true,
  cursorCharacter = "|",
  cursorBlinkDuration = 1,
}: TypingAnimationProps) {
  const isMobile = useIsMobile();
  const activeText = isMobile && mobileText ? mobileText : text;
  const activeSubtext = isMobile && mobileSubtext ? mobileSubtext : subtext;
  const activeTextKey = Array.isArray(activeText)
    ? activeText.join("\u0000")
    : activeText;

  const texts = useMemo(
    () => (Array.isArray(activeText) ? activeText : [activeText]),
    [activeText],
  );
  const firstText = texts[0] || "";
  const [displayedText, setDisplayedText] = useState(firstText);
  const [textIndex, setTextIndex] = useState(0);
  const [phase, setPhase] = useState<"typing" | "pausing" | "deleting">(
    "pausing",
  );
  const [hasStarted, setHasStarted] = useState(false);
  const currentText = texts[textIndex % texts.length] || "";

  useEffect(() => {
    setDisplayedText(firstText);
    setTextIndex(0);
    setPhase("pausing");
    setHasStarted(false);
  }, [activeTextKey, firstText]);

  useEffect(() => {
    if (texts.length <= 1) {
      return;
    }

    let timeout: ReturnType<typeof setTimeout> | undefined;
    let idleHandle: number | undefined;
    const win = window as Window & {
      requestIdleCallback?: (
        callback: IdleRequestCallback,
        options?: IdleRequestOptions,
      ) => number;
      cancelIdleCallback?: (handle: number) => void;
    };

    const begin = () => {
      timeout = setTimeout(() => setHasStarted(true), delay);
    };

    if (win.requestIdleCallback) {
      idleHandle = win.requestIdleCallback(begin, { timeout: 1800 });
    } else {
      begin();
    }

    return () => {
      if (timeout) {
        clearTimeout(timeout);
      }
      if (idleHandle !== undefined) {
        win.cancelIdleCallback?.(idleHandle);
      }
    };
  }, [activeTextKey, delay, texts.length]);

  useEffect(() => {
    if (!hasStarted || texts.length <= 1) {
      return;
    }

    if (phase === "pausing") {
      const timeout = setTimeout(() => {
        setPhase("deleting");
      }, pauseDuration);
      return () => clearTimeout(timeout);
    }

    if (phase === "typing") {
      if (displayedText.length < currentText.length) {
        const timeout = setTimeout(() => {
          setDisplayedText(currentText.slice(0, displayedText.length + 1));
        }, typingSpeed);
        return () => clearTimeout(timeout);
      } else {
        setPhase("pausing");
      }
    }

    if (phase === "deleting") {
      if (displayedText.length > 0) {
        const timeout = setTimeout(() => {
          setDisplayedText(displayedText.slice(0, -1));
        }, deletingSpeed);
        return () => clearTimeout(timeout);
      } else {
        const timeout = setTimeout(() => {
          setTextIndex((prev) => (prev + 1) % texts.length);
          setPhase("typing");
        }, 500); // 500ms pause while empty
        return () => clearTimeout(timeout);
      }
    }
  }, [
    phase,
    hasStarted,
    displayedText,
    currentText,
    texts.length,
    typingSpeed,
    deletingSpeed,
    pauseDuration,
  ]);

  return (
    <>
      <span className={`relative inline-block text-center ${className}`}>
        {/* Invisible text sets the correct layout size and allows natural wrapping */}
        <span className="invisible">
          {currentText}
          {showCursor && (
            <span className="inline-block">{cursorCharacter}</span>
          )}
        </span>

        {/* Visible typing text positioned absolutely over the invisible placeholder */}
        <span className="absolute top-0 left-0 w-full h-full">
          {displayedText}
          {showCursor && (
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{
                duration: cursorBlinkDuration,
                repeat: Infinity,
                ease: "linear",
              }}
              className="inline-block text-muted"
            >
              {cursorCharacter}
            </motion.span>
          )}
        </span>
      </span>

      {activeSubtext && (
        <>
          <br />
          <span className={subtextClassName}>{activeSubtext}</span>
        </>
      )}
    </>
  );
}
