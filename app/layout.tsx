import type { Metadata } from "next";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { DeferredGlobals } from "@/components/layout/DeferredGlobals";
import { Preloader } from "@/components/ui/Preloader";
import * as Tooltip from "@radix-ui/react-tooltip";

import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";

const fontHeading = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const fontBody = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vibe44.com"),
  title: "Ship Your AI SaaS in Days - Vibe44",
  description:
    "Stop building the same boring infra! Build the features that pay & ship in a weekend. Vibe44 is the 100% agent-native Next.js boilerplate that gives you everything you need to ship high-performance SaaS & AI-powered products fast.",
  keywords: [
    "Next.js boilerplate",
    "SaaS starter kit",
    "AI SaaS boilerplate",
    "React SaaS template",
    "Vibe44",
    "SaaS boilerplates",
    "AaaS boilerplate",
    "Next.js SaaS boilerplate",
    "AaaS starter kit",
    "AI SaaS starter kit",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://vibe44.com",
    title: "Vibe44 - The agent-native Next.js SaaS Boilerplate",
    description:
      "Ship your AI SaaS in days, not months. The ultimate agent-native Next.js boilerplate.",
    siteName: "Vibe44",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vibe44 - The agent-native Next.js Boilerplate",
    description:
      "Ship your AI SaaS in days, not months. The ultimate agent-native Next.js boilerplate.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Vibe44",
    url: "https://vibe44.com",
    logo: "https://vibe44.com/logo-light.png",
  };

  return (
    <html
      lang="en"
      className={`${fontHeading.variable} ${fontBody.variable} relative`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (!localStorage.getItem("theme")) {
                  var isMobile = window.innerWidth < 768;
                  localStorage.setItem("theme", isMobile ? "light" : "dark");
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body
        className="bg-background text-foreground font-body antialiased selection:bg-blue-500/30 overflow-x-clip relative"
        suppressHydrationWarning
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
        >
          <SmoothScrollProvider>
            <Tooltip.Provider delayDuration={0}>
              <Preloader />
              {children}
              <DeferredGlobals />
            </Tooltip.Provider>
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
