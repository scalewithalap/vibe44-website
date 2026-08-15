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
  title: {
    default: "Vibe44 — The 100% Agent-Native Next.js SaaS Boilerplate",
    template: "%s | Vibe44",
  },
  description:
    "The 100% agent-native Next.js starter kit to launch your AI SaaS or Startup and hit your first revenue milestone faster. Built on Next.js 16, Supabase, Drizzle ORM, and a Universal Payment Core.",
  keywords: [
    "Next.js boilerplate",
    "AI SaaS boilerplate",
    "Next.js 16 starter kit",
    "Agent-native boilerplate",
    "SaaS starter kit",
    "React 19 boilerplate",
    "Vibe44",
    "AaaS boilerplate",
    "Universal Payment Adapter",
    "Graphify knowledge graph",
    "Supabase Auth RLS",
    "Drizzle ORM SaaS",
    "Model Context Protocol",
    "MCP server Next.js",
  ],
  authors: [{ name: "Alap Putatunda", url: "https://scalewithalap.com" }],
  creator: "Alap Putatunda",
  publisher: "Scale with Alap",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "https://vibe44.com",
    types: {
      "text/plain": "https://vibe44.com/llms.txt",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://vibe44.com",
    siteName: "Vibe44",
    title: "Vibe44 — The 100% Agent-Native Next.js SaaS Boilerplate",
    description:
      "Ship your AI SaaS this weekend. Stop building boring infra from scratch — Vibe44 provides production-ready Auth, Universal Payments, AI Chat + RAG, Voice, and a built-in MCP server.",
    images: [
      {
        url: "/og.webp",
        width: 1200,
        height: 630,
        alt: "Vibe44 — Ship Your SaaS this Weekend. 100% Agent-Native Next.js Boilerplate",
        type: "image/webp",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@scalewithalap",
    creator: "@scalewithalap",
    title: "Vibe44 — The 100% Agent-Native Next.js SaaS Boilerplate",
    description:
      "Ship your AI SaaS this weekend. Production-ready Auth, Universal Payments, AI Chat + RAG, Voice, and built-in MCP Server.",
    images: [
      {
        url: "/og.webp",
        alt: "Vibe44 — Ship Your SaaS this Weekend",
      },
    ],
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/logo-light.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/logo-light.png", sizes: "180x180", type: "image/png" }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Vibe44",
    legalName: "Scale with Alap",
    url: "https://vibe44.com",
    logo: "https://vibe44.com/logo-light.png",
    image: "https://vibe44.com/og.webp",
    founder: {
      "@type": "Person",
      name: "Alap Putatunda",
      url: "https://scalewithalap.com",
    },
    sameAs: [
      "https://x.com/scalewithalap",
      "https://github.com/scalewithalap",
      "https://www.linkedin.com/in/scalewithalap",
      "https://www.youtube.com/@scalewithalap",
    ],
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Vibe44",
    url: "https://vibe44.com",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://vibe44.com/docs?q={search_term_string}",
      "query-input": "required name=search_term_string",
    },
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
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([organizationJsonLd, websiteJsonLd]),
          }}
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
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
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
