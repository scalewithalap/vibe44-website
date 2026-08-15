"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// Non-critical client-only overlays, lazy loaded after the first render path.
const CustomCursor = dynamic(
  () =>
    import("@/components/ui/CustomCursor").then((mod) => mod.CustomCursor),
  { ssr: false },
);
const ScrollProgress = dynamic(
  () =>
    import("@/components/ui/ScrollProgress").then(
      (mod) => mod.ScrollProgress,
    ),
  { ssr: false },
);
const StickyCtaBar = dynamic(
  () =>
    import("@/components/ui/StickyCtaBar").then((mod) => mod.StickyCtaBar),
  { ssr: false },
);
const ExitIntent = dynamic(
  () => import("@/components/ui/ExitIntent").then((mod) => mod.ExitIntent),
  { ssr: false },
);

type IdleWindow = Window & {
  requestIdleCallback?: (
    callback: IdleRequestCallback,
    options?: IdleRequestOptions,
  ) => number;
  cancelIdleCallback?: (handle: number) => void;
};

function useDeferredMount() {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const win = window as IdleWindow;

    if (win.requestIdleCallback) {
      const handle = win.requestIdleCallback(() => setIsReady(true), {
        timeout: 2200,
      });
      return () => win.cancelIdleCallback?.(handle);
    }

    const timeout = window.setTimeout(() => setIsReady(true), 1200);
    return () => window.clearTimeout(timeout);
  }, []);

  return isReady;
}

function useFinePointer(enabled: boolean) {
  const [hasFinePointer, setHasFinePointer] = useState(false);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const media = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (min-width: 768px)",
    );
    const update = () => setHasFinePointer(media.matches);

    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [enabled]);

  return hasFinePointer;
}

export function ClientOverlays() {
  const isReady = useDeferredMount();
  const hasFinePointer = useFinePointer(isReady);

  if (!isReady) {
    return null;
  }

  return (
    <>
      {hasFinePointer && <CustomCursor />}
      <ScrollProgress />
      <StickyCtaBar />
      <ExitIntent />
    </>
  );
}
