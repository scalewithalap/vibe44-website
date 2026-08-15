"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";

interface TooltipProps {
  children: React.ReactNode;
  content: string;
  side?: "top" | "right" | "bottom" | "left";
  sideOffset?: number;
}

export function Tooltip({ children, content, side = "top", sideOffset = 4 }: TooltipProps) {
  const [open, setOpen] = useState(false);

  return (
    <TooltipPrimitive.Provider delayDuration={200}>
      <TooltipPrimitive.Root open={open} onOpenChange={setOpen}>
        <TooltipPrimitive.Trigger asChild>
          {children}
        </TooltipPrimitive.Trigger>
        <TooltipPrimitive.Portal forceMount>
          <AnimatePresence>
            {open && (
              <TooltipPrimitive.Content
                side={side}
                sideOffset={sideOffset}
                collisionPadding={8}
                forceMount
                className="z-100"
              >
                <motion.div
                  initial={{ opacity: 0, y: 5, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 5, scale: 0.95 }}
                  transition={{ duration: 0.15, ease: "easeOut" }}
                  className="px-3 py-1.5 bg-foreground text-background text-xs font-heading font-semibold rounded-lg whitespace-nowrap pointer-events-none shadow-xl border border-border/50"
                >
                  {content}
                  <TooltipPrimitive.Arrow className="fill-foreground" width={10} height={5} />
                </motion.div>
              </TooltipPrimitive.Content>
            )}
          </AnimatePresence>
        </TooltipPrimitive.Portal>
      </TooltipPrimitive.Root>
    </TooltipPrimitive.Provider>
  );
}
