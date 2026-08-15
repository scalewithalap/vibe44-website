"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const CookieNotice = dynamic(
  () => import("@/components/ui/CookieNotice").then((mod) => mod.CookieNotice),
  { ssr: false },
);

const ScrollToTop = dynamic(
  () => import("@/components/ui/ScrollToTop").then((mod) => mod.ScrollToTop),
  { ssr: false },
);

const NotebookLMBonus = dynamic(
  () =>
    import("@/components/ui/NotebookLMBonus").then(
      (mod) => mod.NotebookLMBonus,
    ),
  { ssr: false },
);

type IdleWindow = Window & {
  requestIdleCallback?: (
    callback: IdleRequestCallback,
    options?: IdleRequestOptions,
  ) => number;
  cancelIdleCallback?: (handle: number) => void;
};

export function DeferredGlobals() {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const win = window as IdleWindow;

    if (win.requestIdleCallback) {
      const handle = win.requestIdleCallback(() => setIsReady(true), {
        timeout: 2500,
      });
      return () => win.cancelIdleCallback?.(handle);
    }

    const timeout = window.setTimeout(() => setIsReady(true), 1500);
    return () => window.clearTimeout(timeout);
  }, []);

  if (!isReady) {
    return null;
  }

  return (
    <>
      <CookieNotice />
      <ScrollToTop />
      <NotebookLMBonus />
    </>
  );
}
