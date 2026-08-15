import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { TopBar } from "@/components/layout/TopBar";
import { FooterCta } from "../sections/FooterCta";
import { LogoMarquee } from "../sections/LogoMarquee";

interface LegalPageLayoutProps {
  title: string;
  lastUpdated: string;
  children: React.ReactNode;
}

export function LegalPageLayout({
  title,
  lastUpdated,
  children,
}: LegalPageLayoutProps) {
  return (
    <main className="min-h-screen relative overflow-clip">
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

      <article className="pt-22 md:pt-32 pb-2 px-4 sm:px-6">
        <div className="px-2 md:px-28 max-w-8xl mx-auto">
          {/* Page Header */}
          <header className="mb-4 md:mb-8 border-b border-border/50 pb-8 text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-foreground mb-3">
              {title} - Vibe44
            </h1>
            <p className="text-md text-muted font-body">
              Last updated: {lastUpdated}
            </p>
          </header>

          {/* Legal Content */}
          <div className="legal-prose font-body text-muted leading-relaxed space-y-10">
            {children}
          </div>
        </div>
      </article>

      <FooterCta />
      <LogoMarquee />
      <Footer />
    </main>
  );
}
