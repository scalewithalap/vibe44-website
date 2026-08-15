"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import { CheckoutLink } from "@/components/ui/CheckoutLink";
import { MagneticButton } from "../ui/MagneticButton";
import { ExternalLink, X, Star, Flame } from "lucide-react";

import dynamic from "next/dynamic";
import { TechStack } from "../ui/TechStack";
import { TestimonialMarquee } from "./TestimonialMarquee";
import { ShinyText } from "../ui/ShinyText";

const InteractiveTree = dynamic(
  () => import("../ui/InteractiveTree").then((m) => m.InteractiveTree),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-115 md:h-130 bg-background border border-muted/50 dark:border-muted/30 rounded-2xl animate-pulse flex items-center justify-center">
        <div className="text-muted text-sm font-heading">
          Loading Project Explorer...
        </div>
      </div>
    ),
  },
);

export function Hero() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  useEffect(() => {
    if (isVideoOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isVideoOpen]);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pb-8 pt-20 md:pt-25 px-2 md:px-4">
      <div className="relative z-10 w-full max-w-7xl mx-auto text-center">
        <CheckoutLink
          productId={process.env.NEXT_PUBLIC_CREEM_PRODUCT_ID_STARTER!}
          ariaLabel="The Next.js AI SaaS Starter Kit - For Committed Founders"
        >
          <div className="text-muted-foreground/80 hover:text-muted-foreground flex cursor-pointer items-center font-medium animate-fade-in-up mb-7 sm:mb-8 md:mb-9 max-w-fit mx-auto">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 23 37"
              className="-mr-2 size-10 stroke-1 md:-mr-3 md:size-13"
            >
              <path
                fill="#B6B7BA"
                d="M17.047 36.286c4.22 1.634 5.936.086 5.936-.891-1.495-.126-5.067-.331-5.936.891M11.69 34.95a5.485 5.485 0 0 0 7.083-.497c-1.44-.4-5.372-.874-7.083.497m7.139-3.176c-.16 2.033 1.922 3.176 4.17 3.341-.41-2.045-2.509-2.958-4.17-3.341M14.798 29.9c-.238.869.089 3.228 3.323 4.164-.139-1.593-.986-3.667-3.323-4.164m-6.413 2.365a5.005 5.005 0 0 0 6.385.571c-1.296-.668-4.408-1.57-6.385-.571m3.417-4.706c-.443.856-.537 3.295 2.326 4.763.166-1.57-.465-4.255-2.326-4.763m-7.083.948a4.4 4.4 0 0 0 2.657 2.217 4.24 4.24 0 0 0 3.39-.44c-1.805-1.697-4.685-2.348-6.047-1.777m4.28-4.547c-1.284 2.24.073 4.798 1.485 5.849.628-2.082.052-4.351-1.484-5.849zm-6.662-.097c-.155 3.479 3.478 3.29 5.184 3.313-.537-.731-3.522-3.381-5.184-3.313m4.48-3.25c-.675.743-1.688 3.599.555 5.929.703-1.685.857-4.272-.555-5.929M.433 19.071c-.116 2.81 2.249 4.232 4.53 4.21-.686-1.354-2.52-3.964-4.53-4.21m4.785-1.936c-1.512.89-1.34 3.764-.448 5.26 1.002-1.393 1.75-3.124.448-5.26M.333 14.502c-.748 2.559 1.45 4.29 2.769 4.438-.338-1.222-.781-3.387-2.77-4.438zm4.607-.851c-1.667.835-2.457 2.832-1.833 4.632 1.163-.937 2.564-2.919 1.833-4.632M.255 10.555c-1.03 3.113 1.335 4.13 2.215 4.38-.105-1.324-.947-3.963-2.215-4.38m4.619-.817c-.676.195-2.603 1.777-2.254 4.61 1.268-.714 2.808-2.074 2.254-4.61m-3.921-3.9c-1.152 3.826.77 5.397 1.401 5.71.1-1.21.222-4.037-1.401-5.71m4.264.096c-1.207.337-2.73 2.553-2.658 4.684 1.196-.548 2.985-2.827 2.658-4.684M4.857 0C2.055 2.896 1.662 5.18 2.481 7.996 3.75 6.854 4.763 3.427 4.857 0"
              />
            </svg>
            <p className="text-md leading-tight md:leading-7 md:text-2xl font-heading">
              <ShinyText className="cursor-pointer">
                The Next.js AI SaaS Starter Kit
              </ShinyText>
              <br />
              <span className="text-gradient cursor-pointer">
                For Committed Founders.
              </span>
            </p>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 23 37"
              className="-ml-2 size-10 stroke-1 md:-mr-3 md:size-13"
              aria-hidden="true"
            >
              <path
                fill="#B6B7BA"
                d="M5.953 36.286c-4.22 1.634-5.936.086-5.936-.891 1.495-.126 5.067-.331 5.936.891m5.356-1.336a5.485 5.485 0 0 1-7.083-.497c1.44-.4 5.372-.874 7.083.497M4.17 31.774c.16 2.033-1.922 3.176-4.17 3.341.41-2.045 2.509-2.958 4.17-3.341M8.202 29.9c.238.869-.089 3.228-3.323 4.164.139-1.593.986-3.667 3.323-4.164m6.413 2.365a5.005 5.005 0 0 1-6.385.571c1.296-.668 4.408-1.57 6.385-.571m-3.417-4.706c.443.856.537 3.295-2.326 4.763-.166-1.57.465-4.255 2.326-4.763m7.083.948a4.39 4.39 0 0 1-2.657 2.217 4.24 4.24 0 0 1-3.39-.44c1.805-1.697 4.685-2.348 6.047-1.777m-4.28-4.547c1.284 2.24-.073 4.798-1.485 5.849-.628-2.082-.051-4.351 1.485-5.849m6.662-.097c.155 3.479-3.478 3.29-5.184 3.313.537-.731 3.522-3.381 5.184-3.313m-4.48-3.25c.675.743 1.688 3.599-.555 5.929-.703-1.685-.857-4.272.555-5.929m6.385-1.542c.116 2.81-2.249 4.232-4.53 4.21.686-1.354 2.52-3.964 4.53-4.21m-4.785-1.936c1.512.89 1.34 3.764.448 5.26-1.002-1.393-1.75-3.124-.448-5.26m4.884-2.633c.748 2.559-1.45 4.29-2.769 4.438.338-1.222.78-3.387 2.769-4.438m-4.607-.851c1.667.835 2.457 2.832 1.833 4.632-1.163-.937-2.564-2.919-1.833-4.632m4.685-3.096c1.03 3.113-1.335 4.13-2.215 4.38.105-1.324.947-3.963 2.215-4.38m-4.619-.817c.676.195 2.603 1.777 2.254 4.61-1.268-.714-2.808-2.074-2.254-4.61m3.921-3.9c1.152 3.826-.77 5.397-1.401 5.71-.1-1.21-.222-4.037 1.401-5.71m-4.264.096c1.207.337 2.73 2.553 2.658 4.684-1.196-.548 2.985-2.827-2.658-4.684M18.143 0c2.802 2.896 3.195 5.18 2.376 7.996C19.25 6.854 18.237 3.427 18.143 0"
              />
            </svg>
          </div>
        </CheckoutLink>
        <h1 className="animate-fade-in-up animation-delay-100 relative mx-auto text-3xl sm:text-6xl md:text-7xl font-heading font-semibold tracking-tight leading-[1.05] mb-2 md:mb-4">
          <span className="text-foreground">
            {/* Desktop / Tablet Heading */}
            <span className="hidden sm:block">
              <ShinyText>Skip the Boring Stuff. Build what Pays.</ShinyText>
              <br />
              <span className="text-gradient">
                Ship Your Next AI SaaS this Weekend.
              </span>
            </span>
            {/* Mobile Heading */}
            <span className="block sm:hidden">
              <ShinyText>Ship Your Next AI SaaS.</ShinyText>
              <br />
              <span className="text-gradient">Build what Users Pay for.</span>
            </span>
          </span>
        </h1>
        <div className="w-full md:max-w-7xl animate-fade-in-up animation-delay-200 text-base md:text-2xl text-muted mx-auto mb-5 md:mb-7 leading-relaxed font-body">
          <p className="text-foreground hidden sm:inline mx-auto font-body">
            Skip 3+ months of tedious coding. The ultimate Next.js starter kit
            engineered specifically for AI agents. I've built the auth,
            payments, teams, dashboard, premium UI & many more to help you ship
            faster. Vibe44 offers an MCP server that lets your AI agents easily
            query the entire documentation while you build.
          </p>
          <p className="text-foreground sm:hidden font-body mx-auto leading-normal px-1">
            Skip 3+ months of tedious coding with the ultimate AI-native Next.js
            starter kit. Vibe44 also offers an MCP server to help you build with
            it. Pay once & ship unlimited apps.
          </p>
        </div>

        <div className="flex flex-col-reverse mb-2 md:mb-1 md:flex-col items-center justify-center">
          {/* Avatars & Social Proof */}
          <div className="animate-fade-in-up animation-delay-300 flex items-center justify-center gap-2 md:gap-3 mb-1.5 sm:mb-5">
            {/* Avatar Group */}
            <div className="flex -space-x-3">
              {[
                "/testimonials/1.webp",
                "/testimonials/6.webp",
                "/testimonials/3.webp",
                "/testimonials/4.webp",
                "/testimonials/7.webp",
              ].map((src, i) => (
                <div
                  key={i}
                  className="relative w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-background overflow-hidden shrink-0"
                >
                  <Image
                    src={src}
                    alt={`Avatar ${i + 1}`}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>

            {/* Stars & Text */}
            <div className="flex flex-col items-start justify-center gap-1.25">
              {/* Stars */}
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 md:w-5 md:h-5 text-amber-400 fill-amber-400"
                  />
                ))}
              </div>
              {/* Text */}
              <div className="text-xs sm:text-sm md:text-lg font-heading font-medium tracking-wide leading-none">
                <ShinyText>Trusted by</ShinyText>{" "}
                <span className="text-accent">Builders.</span>
              </div>
            </div>
          </div>

          <div className="animate-fade-in-up animation-delay-300 flex flex-wrap items-center justify-center gap-3 mb-4">
            <MagneticButton>
              <Link
                href="/#pricing"
                className="group rounded-xl flex items-center gap-1.5 leading-none text-md md:text-md relative bg-linear-to-r from-accent to-[#a855f7] text-background px-5 py-3 md:px-7 md:py-3.5 font-heading font-semibold overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:shadow-[0_0_30px_rgba(143,0,255,0.45)] dark:hover:shadow-[0_0_30px_rgba(0,224,255,0.45)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background w-full sm:w-auto text-center"
              >
                {/* Animated Sheen Overlay */}
                <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent translate-x-[-150%] group-hover:translate-x-[150%] transition-transform duration-1000 ease-in-out" />
                Get Lifetime Access <Flame className="w-4 h-4" />
              </Link>
            </MagneticButton>
            <MagneticButton>
              <Link
                href="https://demo.vibe44.com/"
                target="_blank"
                className="group relative text-sm md:text-base px-5 py-3 md:px-7 md:py-3.5 font-heading font-semibold rounded-xl cursor-pointer overflow-hidden flex items-center justify-center gap-2 transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:shadow-xl hover:shadow-foreground/10 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background border border-foreground/15 dark:border-white/25 bg-slate-100/80 dark:bg-zinc-950/45 hover:bg-slate-100/95 dark:hover:bg-zinc-950/80 hover:border-accent/40 dark:hover:border-accent/40 backdrop-blur-xl text-foreground w-full sm:w-auto"
              >
                {/* Shine effect */}
                <div className="absolute inset-0 bg-linear-to-r from-transparent via-foreground/5 to-transparent translate-x-[-150%] group-hover:translate-x-[150%] transition-transform duration-1500 ease-in-out" />

                <span className="relative flex items-center gap-1.5 leading-none cursor-pointer group-hover:text-accent transition-all duration-100">
                  Try the Live Demo
                  <ExternalLink className="w-4 h-4" />
                </span>
              </Link>
            </MagneticButton>
          </div>
        </div>
        <p className="hidden md:flex items-center justify-center animate-fade-in-up animation-delay-300 text-base text-md font-heading font-medium text-muted mx-auto -mt-1.5 mb-6 leading-relaxed">
          <span className="relative flex h-2 w-2 mr-2 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
          </span>
          <span>
            Pay Once. Ship <span className="text-gradient">Unlimited Apps</span>
            .
          </span>
        </p>
      </div>

      {/* Tech Stack Section */}
      <TechStack />

      <div className="relative z-10 w-full max-w-6xl mx-auto text-center mb-6 sm:mb-8">
        {/* Interactive Explorer Visual */}
        <div className="animate-fade-in-up animation-delay-500 w-full z-30 mx-auto">
          <InteractiveTree onWatchVideo={() => setIsVideoOpen(true)} />
        </div>
      </div>

      <TestimonialMarquee />

      {/* Video Popup */}
      <AnimatePresence>
        {isVideoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-100 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl aspect-video bg-background rounded-2xl overflow-hidden shadow-2xl border border-border/50"
            >
              <button
                onClick={() => setIsVideoOpen(false)}
                aria-label="Close video"
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-xl leading-none bg-background/50 backdrop-blur-md flex items-center justify-center text-foreground hover:bg-background transition-colors border border-border/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/kbNjlvwJ3cc?controls=0"
                title="Vibe44 Demo"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
