import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Contact } from "@/components/sections/Contact";
import { Founder } from "@/components/sections/Founder";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { TopBar } from "@/components/layout/TopBar";
import { FooterCta } from "@/components/sections/FooterCta";
import { LogoMarquee } from "@/components/sections/LogoMarquee";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

export const metadata = {
  title: "Contact & Support — Vibe44",
  description:
    "Get in touch with the Vibe44 team for licensing, enterprise inquiries, architecture advice, or custom feature assistance.",
  alternates: {
    canonical: "https://vibe44.com/contact",
  },
  openGraph: {
    title: "Contact & Support — Vibe44",
    description:
      "Get in touch with the Vibe44 team for licensing, architecture questions, or direct founder support.",
    url: "https://vibe44.com/contact",
    type: "website",
    siteName: "Vibe44",
    images: [
      {
        url: "/og.webp",
        width: 1200,
        height: 630,
        alt: "Contact & Support — Vibe44",
        type: "image/webp",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@scalewithalap",
    creator: "@scalewithalap",
    title: "Contact & Support — Vibe44",
    description: "Get in touch with the Vibe44 team.",
    images: ["/og.webp"],
  },
};

export default function ContactPage() {
  return (
    <main className="min-h-screen relative overflow-clip">
      <CustomCursor />
      {/* Atmospheric background gradients */}
      <div className="fixed inset-0 z-[-1] pointer-events-none contain-strict">
        <div
          className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-900/10 blur-[80px]"
          style={{ transform: "translateZ(0)" }}
        />
        <div
          className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-violet-900/5 blur-[80px]"
          style={{ transform: "translateZ(0)" }}
        />
        <div
          className="absolute top-[40%] left-[60%] w-[30%] h-[30%] rounded-full bg-cyan-900/5 blur-[80px]"
          style={{ transform: "translateZ(0)" }}
        />
      </div>

      <TopBar />
      <Header />
      <div className="pt-12 md:pt-16">
        <SectionWrapper>
          <Contact />
        </SectionWrapper>
      </div>
      <div className="border-t border-white/5 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-px bg-linear-to-r from-transparent via-accent/20 to-transparent" />
        <SectionWrapper>
          <Founder />
        </SectionWrapper>
      </div>
      <FooterCta />
      <LogoMarquee />
      <Footer />
    </main>
  );
}
