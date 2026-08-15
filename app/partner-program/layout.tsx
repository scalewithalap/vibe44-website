import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Partner & Affiliate Program (44% Commission) — Vibe44",
  description:
    "Join the Vibe44 Partner Program and earn 44% recurring lifetime commission on every Vibe44 AI SaaS starter kit license referral.",
  alternates: {
    canonical: "https://vibe44.com/partner-program",
  },
  openGraph: {
    title: "Partner & Affiliate Program (44% Commission) — Vibe44",
    description:
      "Earn 44% commission per sale ($87 to $439+ per referral) by recommending the #1 agent-native Next.js SaaS starter kit.",
    url: "https://vibe44.com/partner-program",
    type: "website",
    siteName: "Vibe44",
    images: [
      {
        url: "/og.webp",
        width: 1200,
        height: 630,
        alt: "Vibe44 Partner & Affiliate Program",
        type: "image/webp",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@scalewithalap",
    creator: "@scalewithalap",
    title: "Partner & Affiliate Program (44% Commission) — Vibe44",
    description:
      "Earn 44% commission per sale ($87 to $439+ per referral) with the Vibe44 Affiliate Program.",
    images: ["/og.webp"],
  },
};

export default function PartnerProgramLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
