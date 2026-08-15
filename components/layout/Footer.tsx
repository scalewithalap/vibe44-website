import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Linkedin } from "@/components/ui/LinkedinIcon";
import { Github } from "@/components/ui/GithubIcon";
import Image from "next/image";
import { NewsletterForm } from "@/components/ui/NewsletterForm";

export function Footer() {
  return (
    <footer className="z-500 md:z-95 pt-12 md:pt-16 pb-6 md:pb-8 px-2 md:px-6 border-t border-border/50 bg-background relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-px bg-linear-to-r from-transparent via-accent/50 to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-xl h-[100px] bg-accent/10 blur-[100px] pointer-events-none" />

      <div className="md:px-24 px-1 max-w-8xl mx-auto grid grid-cols-2 sm:grid-cols-6 md:grid-cols-14 gap-4 md:gap-8 mb-6 md:mb-10 relative z-10">
        <div className="col-span-3 md:col-span-4 flex flex-col items-center sm:items-start mb-4 md:mb-0">
          <Link
            href="/"
            aria-label="Vibe44 Home"
            className="relative block w-full h-8 mb-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
          >
            <Image
              src="/logo-dark.png"
              alt="Vibe44 Logo"
              fill
              sizes="120px"
              className="object-contain object-center sm:object-left hidden dark:block"
            />
            <Image
              src="/logo-light.png"
              alt="Vibe44 Logo"
              fill
              sizes="120px"
              className="object-contain object-center sm:object-left block dark:hidden"
            />
          </Link>
          <p className="text-muted font-body leading-relaxed mb-4 max-w-full md:max-w-sm text-center sm:text-left">
            Skip 480+ hours of coding the boring features & save $36k+ in
            engineering costs. Buy the 100% agent-native Next.js infra & launch
            your AI SaaS in a fu*king weekend!
          </p>
          <div className="flex flex-wrap items-center gap-4 mt-auto">
            <Link
              href="https://x.com/scalewithalap"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
              className="w-10 h-10 rounded-full bg-foreground/3 border border-border/50 flex items-center justify-center text-muted hover:text-accent hover:border-accent/50 hover:bg-accent/5 transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span
                className="w-4 h-4 bg-current cursor-pointer"
                style={{
                  maskImage: "url(https://cdn.simpleicons.org/x)",
                  maskRepeat: "no-repeat",
                  maskPosition: "center",
                  maskSize: "contain",
                  WebkitMaskImage: "url(https://cdn.simpleicons.org/x)",
                  WebkitMaskRepeat: "no-repeat",
                  WebkitMaskPosition: "center",
                  WebkitMaskSize: "contain",
                }}
              />
            </Link>
            <Link
              href="https://www.linkedin.com/in/scalewithalap"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-10 h-10 rounded-full bg-foreground/3 border border-border/50 flex items-center justify-center text-muted hover:text-accent hover:border-accent/50 hover:bg-accent/5 transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Linkedin className="w-4 h-4 cursor-pointer" aria-hidden="true" />
            </Link>
            <Link
              href="https://github.com/scalewithalap/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-10 h-10 rounded-full bg-foreground/3 border border-border/50 flex items-center justify-center text-muted hover:text-accent hover:border-accent/50 hover:bg-accent/5 transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Github className="w-4 h-4 cursor-pointer" aria-hidden="true" />
            </Link>
            <Link
              href="https://www.instagram.com/scalewithalap"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-10 h-10 rounded-full bg-foreground/3 border border-border/50 flex items-center justify-center text-muted hover:text-accent hover:border-accent/50 hover:bg-accent/5 transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span
                className="w-4 h-4 bg-current cursor-pointer"
                style={{
                  maskImage: "url(https://cdn.simpleicons.org/instagram)",
                  maskRepeat: "no-repeat",
                  maskPosition: "center",
                  maskSize: "contain",
                  WebkitMaskImage: "url(https://cdn.simpleicons.org/instagram)",
                  WebkitMaskRepeat: "no-repeat",
                  WebkitMaskPosition: "center",
                  WebkitMaskSize: "contain",
                }}
              />
            </Link>
            <Link
              href="https://www.youtube.com/@scalewithalap"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="w-10 h-10 rounded-full bg-foreground/3 border border-border/50 flex items-center justify-center text-muted hover:text-accent hover:border-accent/50 hover:bg-accent/5 transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span
                className="w-4 h-4 bg-current cursor-pointer"
                style={{
                  maskImage: "url(https://cdn.simpleicons.org/youtube)",
                  maskRepeat: "no-repeat",
                  maskPosition: "center",
                  maskSize: "contain",
                  WebkitMaskImage: "url(https://cdn.simpleicons.org/youtube)",
                  WebkitMaskRepeat: "no-repeat",
                  WebkitMaskPosition: "center",
                  WebkitMaskSize: "contain",
                }}
              />
            </Link>
            <Link
              href="https://www.threads.com/@scalewithalap"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Threads"
              className="w-10 h-10 rounded-full bg-foreground/3 border border-border/50 flex items-center justify-center text-muted hover:text-accent hover:border-accent/50 hover:bg-accent/5 transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span
                className="w-4 h-4 bg-current cursor-pointer"
                style={{
                  maskImage: "url(https://cdn.simpleicons.org/threads)",
                  maskRepeat: "no-repeat",
                  maskPosition: "center",
                  maskSize: "contain",
                  WebkitMaskImage: "url(https://cdn.simpleicons.org/threads)",
                  WebkitMaskRepeat: "no-repeat",
                  WebkitMaskPosition: "center",
                  WebkitMaskSize: "contain",
                }}
              />
            </Link>
          </div>
          <div className="mt-5 md:mt-10 grid grid-cols-2 sm:grid-cols-3 md:flex md:flex-row md:flex-wrap md:items-center gap-2 md:gap-4 justify-items-center md:justify-center w-full md:w-max md:max-w-7xl relative z-20">
            <Link
              href="https://www.producthunt.com/products/vibe44-ship-your-ai-saas-this-weekend?embed=true&utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-vibe44"
              target="_blank"
              rel="dofollow noopener noreferrer"
              className="hover:scale-[1.02] transition-transform duration-200 shrink-0 cursor-pointer"
            >
              {/* Dark mode badge */}
              <Image
                alt="Vibe44 - The only 100% AI-Agent-Native Next.js Starter Kit. | Product Hunt"
                width={125}
                height={27}
                src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1162969&theme=dark&t=1780569070278"
                className="object-contain hidden dark:block"
                style={{ height: "40px", width: "auto" }}
              />
              {/* Light mode badge */}
              <Image
                alt="Vibe44 - The only 100% AI-Agent-Native Next.js Starter Kit. | Product Hunt"
                width={125}
                height={27}
                src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1162969&theme=light&t=1780569314341"
                className="object-contain block dark:hidden"
                style={{ height: "40px", width: "auto" }}
              />
            </Link>
            <Link
              href="https://peerlist.io/scalewithalap/project/vibe44--ship-your-ai-saas-in-days"
              target="_blank"
              rel="dofollow noopener noreferrer"
              className="hover:scale-[1.02] transition-transform duration-200 shrink-0 cursor-pointer"
            >
              {/* Dark mode badge */}
              <Image
                alt="Vibe44 - Ship Your AI SaaS in Days"
                width={245}
                height={72}
                src="/peerlist-dark.svg"
                className="object-contain hidden dark:block"
                style={{ height: "40px", width: "auto" }}
              />
              {/* Light mode badge */}
              <Image
                alt="Vibe44 - Ship Your AI SaaS in Days"
                width={245}
                height={72}
                src="/peerlist-light.svg"
                className="object-contain block dark:hidden"
                style={{ height: "40px", width: "auto" }}
              />
            </Link>
            <Link
              href="https://startupfa.me/s/vibe44?utm_source=vibe44.com"
              target="_blank"
              rel="dofollow noopener noreferrer"
              className="hover:scale-[1.02] transition-transform duration-200 shrink-0 cursor-pointer"
            >
              {/* Dark mode badge */}
              <Image
                alt="Vibe44 - Featured on Startup Fame"
                width={128}
                height={39}
                src="https://startupfa.me/badges/featured/dark.webp"
                className="object-contain hidden dark:block"
                style={{ height: "40px", width: "auto" }}
              />
              {/* Light mode badge */}
              <Image
                alt="Vibe44 - Featured on Startup Fame"
                width={128}
                height={39}
                src="https://startupfa.me/badges/featured/light.webp"
                className="object-contain block dark:hidden"
                style={{ height: "40px", width: "auto" }}
              />
            </Link>
            {/* Dark Tiny Startups */}
            <Link
              href="https://www.tinystartups.com/startup/vibe44"
              target="_blank"
              rel="dofollow noopener noreferrer"
              className="hover:scale-[1.02] transition-transform duration-200 shrink-0 cursor-pointer hidden dark:inline-flex"
              style={{
                alignItems: "center",
                gap: "7px",
                padding: "7px 11px 7px 9px",
                borderRadius: "7px",
                textDecoration: "none",
                fontFamily: "'Inter',system-ui,sans-serif",
                background:
                  "linear-gradient(#0E0B1F,#0E0B1F) padding-box,linear-gradient(90deg,#3525E6,#D81FE0,#22B8F0) border-box",
                border: "1px solid transparent",
                color: "#fff",
              }}
            >
              <svg width="26" height="26" viewBox="0 0 100 100">
                <defs>
                  <linearGradient id="tsg-dark" x1=".1" y1="0" x2=".9" y2="1">
                    <stop offset="0%" stopColor="#3525E6" />
                    <stop offset="55%" stopColor="#D81FE0" />
                    <stop offset="100%" stopColor="#22B8F0" />
                  </linearGradient>
                </defs>
                <path
                  d="M50 6C52 32 68 48 94 50C68 52 52 68 50 94C48 68 32 52 6 50C32 48 48 32 50 6Z"
                  fill="url(#tsg-dark)"
                />
              </svg>
              <span
                style={{
                  display: "flex",
                  flexDirection: "column",
                  lineHeight: "1.15",
                }}
              >
                <span
                  style={{
                    fontFamily: "monospace",
                    fontSize: "4.5px",
                    fontWeight: 600,
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.55)",
                  }}
                >
                  Launched on
                </span>
                <span
                  style={{
                    fontSize: "10.5px",
                    fontWeight: 800,
                    letterSpacing: "-0.025em",
                    color: "#fff",
                  }}
                >
                  Tiny Startups
                </span>
                <span
                  style={{
                    fontSize: "5px",
                    color: "rgba(255,255,255,0.55)",
                    marginTop: "2px",
                  }}
                >
                  tinystartups.com
                </span>
              </span>
            </Link>
            {/* Light Tiny Startups */}
            <Link
              href="https://www.tinystartups.com/startup/vibe44"
              target="_blank"
              rel="dofollow noopener noreferrer"
              className="hover:scale-[1.02] transition-transform duration-200 shrink-0 cursor-pointer inline-flex dark:hidden"
              style={{
                alignItems: "center",
                gap: "7px",
                padding: "7px 11px 7px 9px",
                borderRadius: "7px",
                textDecoration: "none",
                fontFamily: "'Inter',system-ui,sans-serif",
                background:
                  "linear-gradient(#fff,#fff) padding-box,linear-gradient(90deg,#3525E6,#D81FE0,#22B8F0) border-box",
                border: "1px solid transparent",
                color: "#0E0B1F",
              }}
            >
              <svg width="26" height="26" viewBox="0 0 100 100">
                <defs>
                  <linearGradient id="tsg-light" x1=".1" y1="0" x2=".9" y2="1">
                    <stop offset="0%" stopColor="#3525E6" />
                    <stop offset="55%" stopColor="#D81FE0" />
                    <stop offset="100%" stopColor="#22B8F0" />
                  </linearGradient>
                </defs>
                <path
                  d="M50 6C52 32 68 48 94 50C68 52 52 68 50 94C48 68 32 52 6 50C32 48 48 32 50 6Z"
                  fill="url(#tsg-light)"
                />
              </svg>
              <span
                style={{
                  display: "flex",
                  flexDirection: "column",
                  lineHeight: "1.15",
                }}
              >
                <span
                  style={{
                    fontFamily: "monospace",
                    fontSize: "4.5px",
                    fontWeight: 600,
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: "#6A6585",
                  }}
                >
                  Launched on
                </span>
                <span
                  style={{
                    fontSize: "10.5px",
                    fontWeight: 800,
                    letterSpacing: "-0.025em",
                  }}
                >
                  Tiny Startups
                </span>
                <span
                  style={{
                    fontSize: "5px",
                    color: "#6A6585",
                    marginTop: "2px",
                  }}
                >
                  tinystartups.com
                </span>
              </span>
            </Link>
            <Link
              href="https://dang.ai/tool/vibe44-ship-your-ai-saas-this-weekend-ai-saas-starter-kit"
              target="_blank"
              rel="dofollow noopener noreferrer"
              className="hover:scale-[1.02] transition-transform duration-200 shrink-0 cursor-pointer"
            >
              {/* Dark mode badge */}
              <Image
                alt="Verified on DANG!"
                width={128}
                height={46}
                src="https://assets.dang.ai/badges/dang-verified-dark.png"
                className="object-contain hidden dark:block"
                style={{ height: "40px", width: "auto" }}
              />
              {/* Light mode badge */}
              <Image
                alt="Verified on DANG!"
                width={128}
                height={46}
                src="https://assets.dang.ai/badges/dang-verified-light.png"
                className="object-contain block dark:hidden"
                style={{ height: "40px", width: "auto" }}
              />
            </Link>
            <Link
              href="https://findly.tools/vibe44?utm_source=vibe44"
              target="_blank"
              rel="dofollow noopener noreferrer"
              className="hover:scale-[1.02] transition-transform duration-200 shrink-0 cursor-pointer"
            >
              {/* Dark mode badge */}
              <Image
                alt="Featured on Findly.tools"
                width={69}
                height={22}
                src="https://findly.tools/badges/findly-tools-badge-dark.svg"
                className="object-contain hidden dark:block"
                style={{ height: "40px", width: "auto" }}
              />
              {/* Light mode badge */}
              <Image
                alt="Featured on Findly.tools"
                width={69}
                height={22}
                src="https://findly.tools/badges/findly-tools-badge-light.svg"
                className="object-contain block dark:hidden"
                style={{ height: "40px", width: "auto" }}
              />
            </Link>
            <Link
              href="https://turbo0.com/item/vibe44"
              target="_blank"
              rel="dofollow noopener noreferrer"
              className="hover:scale-[1.02] transition-transform duration-200 shrink-0 cursor-pointer"
            >
              <Image
                src="https://img.turbo0.com/badge-listed-light.svg"
                alt="Listed on Turbo0"
                width={150}
                height={50}
                className="object-contain block dark:hidden"
                style={{ height: "40px", width: "auto" }}
              />
              <Image
                src="https://img.turbo0.com/badge-listed-dark.svg"
                alt="Listed on Turbo0"
                width={150}
                height={50}
                className="object-contain hidden dark:block"
                style={{ height: "40px", width: "auto" }}
              />
            </Link>
            <Link
              href="https://twelve.tools"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:scale-[1.02] transition-transform duration-200 shrink-0 cursor-pointer"
            >
              {/* Dark mode badge */}
              <Image
                alt="Featured on Twelve Tools"
                width={100}
                height={27}
                src="https://twelve.tools/badge1-dark.svg"
                className="object-contain hidden dark:block"
                style={{ height: "40px", width: "auto" }}
              />
              {/* Light mode badge */}
              <Image
                alt="Featured on Twelve Tools"
                width={100}
                height={27}
                src="https://twelve.tools/badge1-white.svg"
                className="object-contain block dark:hidden"
                style={{ height: "40px", width: "auto" }}
              />
            </Link>
            <Link
              href="https://dododirectory.com"
              target="_blank"
              rel="dofollow noopener noreferrer"
              className="hover:scale-[1.02] transition-transform duration-200 shrink-0 cursor-pointer"
            >
              {/* Dark mode badge */}
              <Image
                alt="Featured on DodoDirectory"
                width={192}
                height={52}
                src="https://dododirectory.com/badge-dark.png"
                className="object-contain hidden dark:block"
                style={{ height: "40px", width: "auto" }}
              />
              {/* Light mode badge */}
              <Image
                alt="Featured on DodoDirectory"
                width={192}
                height={52}
                src="https://dododirectory.com/badge-light.png"
                className="object-contain block dark:hidden"
                style={{ height: "40px", width: "auto" }}
              />
            </Link>
            <Link
              href="https://dailypings.com/p/vibe44"
              target="_blank"
              rel="dofollow noopener noreferrer"
              title="Featured on DailyPings"
              className="hover:scale-[1.02] transition-transform duration-200 shrink-0 cursor-pointer"
            >
              {/* Dark mode badge */}
              <Image
                alt="Featured on DailyPings"
                src="/dailypings-dark.svg"
                className="object-contain hidden dark:block"
                width={89}
                height={16}
                style={{ height: "40px", width: "auto" }}
              />
              {/* Light mode badge */}
              <Image
                alt="Featured on DailyPings"
                src="/dailypings-light.svg"
                className="object-contain block dark:hidden"
                width={89}
                height={16}
                style={{ height: "40px", width: "auto" }}
              />
            </Link>
            <Link
              href="https://trylaunch.ai/launch/vibe44"
              target="_blank"
              rel="dofollow noopener noreferrer"
              className="hover:scale-[1.02] transition-transform duration-200 shrink-0 cursor-pointer"
            >
              {/* Dark mode badge */}
              <Image
                alt="Featured on Launch"
                width={128}
                height={34}
                src="https://trylaunch.ai/badges/badge-white.png"
                className="object-contain hidden dark:block"
                style={{ height: "40px", width: "auto" }}
              />
              {/* Light mode badge */}
              <Image
                alt="Featured on Launch"
                width={128}
                height={34}
                src="https://trylaunch.ai/badges/badge-color.png"
                className="object-contain block dark:hidden"
                style={{ height: "40px", width: "auto" }}
              />
            </Link>
            <Link
              href="https://boilerplates4saas.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:scale-[1.02] transition-transform duration-200 shrink-0 cursor-pointer"
            >
              <Image
                src="https://boilerplates4saas.com/featured.png"
                alt="Featured on Boilerplates 4 SaaS"
                width={192}
                height={63}
                className="rounded-lg object-contain"
                style={{ height: "40px", width: "auto" }}
              />
            </Link>
            <Link
              href="https://openhunts.com"
              target="_blank"
              title="OpenHunts Club"
              rel="noopener noreferrer"
              className="hover:scale-[1.02] transition-transform duration-200 shrink-0 cursor-pointer"
            >
              <Image
                alt="OpenHunts Club Member"
                width={192}
                height={41}
                src="https://cdn.openhunts.com/badges/club.webp"
                className="object-contain"
                style={{ height: "40px", width: "auto" }}
              />
            </Link>
            <Link
              href="https://www.foundrlist.com/product/vibe44shipyouraisaasthisweekend?utm_source=badge&amp;utm_medium=embed"
              target="_blank"
              rel="dofollow noopener noreferrer"
              className="hover:scale-[1.02] transition-transform duration-200 shrink-0 cursor-pointer"
            >
              <Image
                src="https://www.foundrlist.com/api/badge/vibe44shipyouraisaasthisweekend"
                alt="Featured on FoundrList"
                width={75}
                height={24}
                style={{ height: "40px", width: "auto" }}
              />
            </Link>
          </div>
        </div>

        <div className="col-span-1 md:col-span-2 sm:ml-2">
          <h4 className="font-heading font-medium text-sm md:text-base text-foreground mb-4 underline underline-offset-2">
            Product
          </h4>
          <ul className="space-y-4 text-sm md:text-base text-muted font-body">
            <li>
              <Link
                href="/#why-vibe44"
                className="hover:text-accent transition-colors flex items-center gap-1 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
              >
                <span className="cursor-pointer hidden md:inline">
                  Why Vibe44?
                </span>
                <span className="md:hidden inline">Why?</span>{" "}
                <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
              </Link>
            </li>
            <li>
              <Link
                href="/#roi"
                className="hover:text-accent transition-colors flex items-center gap-1 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
              >
                <span className="cursor-pointer hidden md:inline">
                  ROI Calculator
                </span>
                <span className="md:hidden inline">ROI</span>{" "}
                <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
              </Link>
            </li>
            <li>
              <Link
                href="/#how-it-works"
                className="hover:text-accent transition-colors flex items-center gap-1 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
              >
                <span className="cursor-pointer hidden md:inline">
                  How it Works?
                </span>
                <span className="md:hidden inline">Process</span>{" "}
                <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
              </Link>
            </li>
            <li>
              <Link
                href="/#pricing"
                className="hover:text-accent transition-colors flex items-center gap-1 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
              >
                Pricing{" "}
                <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
              </Link>
            </li>
          </ul>
        </div>

        <div className="col-span-1 md:col-span-2 sm:-ml-4 md:-ml-2">
          <h4 className="font-heading text-sm md:text-base font-medium text-foreground mb-4 underline underline-offset-2">
            Resources
          </h4>
          <ul className="space-y-4 text-sm md:text-base text-muted font-body">
            <li>
              <Link
                href="/docs"
                className="hover:text-accent transition-colors flex items-center gap-1 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
              >
                Docs{" "}
                <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
              </Link>
            </li>
            <li>
              <Link
                href="/blog"
                className="hover:text-accent transition-colors flex items-center gap-1 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
              >
                Blog{" "}
                <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
              </Link>
            </li>
            <li>
              <Link
                href="/#faq"
                className="hover:text-accent transition-colors flex items-center gap-1 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
              >
                FAQ{" "}
                <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
              </Link>
            </li>
            <li>
              <Link
                href="/partner-program"
                className="hover:text-accent transition-colors flex items-center gap-1 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
              >
                Partners{" "}
                <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
              </Link>
            </li>
          </ul>
        </div>

        <div className="col-span-1 md:col-span-2 sm:-ml-8">
          <h4 className="font-heading font-medium text-sm md:text-base text-foreground mb-4 underline underline-offset-2">
            Legal
          </h4>
          <ul className="space-y-4 text-sm md:text-base text-muted font-body">
            <li>
              <Link
                href="/privacy-policy"
                className="hover:text-accent transition-colors flex items-center gap-1 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
              >
                Privacy Policy{" "}
                <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
              </Link>
            </li>
            <li>
              <Link
                href="/terms-of-service"
                className="hover:text-accent transition-colors flex items-center gap-1 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
              >
                Terms of Service{" "}
                <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
              </Link>
            </li>
            <li>
              <Link
                href="/refund-policy"
                className="hover:text-accent transition-colors flex items-center gap-1 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
              >
                Refund Policy{" "}
                <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
              </Link>
            </li>
            <li>
              <Link
                href="/cookie-policy"
                className="hover:text-accent transition-colors flex items-center gap-1 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
              >
                Cookie Policy{" "}
                <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
              </Link>
            </li>
          </ul>
        </div>

        <div className="col-span-3 sm:col-span-6 md:col-span-4 mt-4 md:mt-0 w-full">
          <h4 className="font-heading font-medium text-foreground mb-2 md:mb-4 text-center md:text-left underline underline-offset-2">
            Subscribe to Vibe44 Newsletter
          </h4>
          <p className="text-sm text-muted font-body mb-2 md:mb-4 text-center md:text-left">
            Stay ahead of your competitors. Get product updates, exclusive
            discounts, and the latest AI news, tips & tricks delivered directly
            to your inbox.
          </p>
          <NewsletterForm />
        </div>
      </div>

      <div className="px-1 md:px-28 max-w-8xl mx-auto pt-4 md:pt-8 border-t border-border/50 flex flex-col items-center justify-between gap-2 relative z-10">
        <p className="text-sm md:text-lg text-muted font-body text-center w-full">
          Copyright © {new Date().getFullYear()} Vibe44. Built with ❤️ by{" "}
          <Link
            href="https://scalewithalap.com"
            className="text-accent transition-colors hover:underline"
            target="_blank"
          >
            a passionate builder
          </Link>
          , for builders who want to move fast. All rights reserved.
        </p>
        <div className="w-[50%] h-px bg-linear-to-r from-transparent md:hidden inline via-accent/30 to-transparent my-1" />
        <p className="w-full text-center text-xs md:text-sm text-muted font-body mt-0 md:mt-0.5">
          This website is vibecoded entirely with Google AI Studio, Antigravity,
          and most importantly —{" "}
          <span className="text-gradient font-medium">
            my skills, expertise & creativity
          </span>
          .
        </p>
      </div>
    </footer>
  );
}
