"use client";

import { memo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import * as Tooltip from "@radix-ui/react-tooltip";

export const LogoWithTooltip = memo(function LogoWithTooltip({
  children,
  text,
}: {
  children: React.ReactNode;
  text: string;
  href?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <Tooltip.Root open={open} onOpenChange={setOpen}>
      <Tooltip.Trigger asChild>
        <div
          onClick={() => setOpen(!open)}
          className="relative flex items-center justify-center p-2 group/logo cursor-pointer transition-transform duration-300 hover:scale-110 active:scale-95 hover:z-50"
        >
          <div className="relative z-10 flex items-center justify-center pointer-events-none">
            {children}
          </div>
        </div>
      </Tooltip.Trigger>
      <Tooltip.Portal>
        <AnimatePresence>
          {open && (
            <Tooltip.Content
              side="top"
              sideOffset={4}
              collisionPadding={8}
              forceMount
              className="z-100"
            >
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="px-3 py-1.5 bg-foreground/90 backdrop-blur-sm text-background text-sm font-heading font-medium rounded-md whitespace-nowrap pointer-events-none shadow-xl"
              >
                {text}
                <Tooltip.Arrow
                  className="fill-foreground/90"
                  width={10}
                  height={5}
                />
              </motion.div>
            </Tooltip.Content>
          )}
        </AnimatePresence>
      </Tooltip.Portal>
    </Tooltip.Root>
  );
});
