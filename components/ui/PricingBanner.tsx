"use client";

export function PricingBanner({ className = "" }: { className?: string }) {
  return (
    <div
      className={`w-fit max-w-full sm:max-w-xl md:max-w-6xl flex flex-wrap items-center justify-center text-md gap-2 text-sm md:text-lg font-heading font-medium mx-auto ${className}`}
    >
      <div className="text-center px-4 sm:px-6 py-2.5 md:py-3 rounded-2xl bg-accent/5 border border-accent/30 shadow-2xl">
        <p className="text-muted text-sm font-medium md:text-lg mb-1 md:mb-2 font-body">
          The Starter license is just{" "}
          <span className="font-heading text-accent">$197</span>. That's less
          than <span className="text-gradient font-heading">$16.42/app</span> if
          you ship 12 SaaS apps in a year!{" "}
          <span className="hidden sm:inline">
            <br />
          </span>{" "}
          <span className="text-foreground text-md md:text-xl md:tracking-wide dark:font-medium font-semibold font-heading leading-tight md:leading-none">
            That's cheaper than hiring a decent developer for even half a day!
          </span>
        </p>
      </div>
    </div>
  );
}
