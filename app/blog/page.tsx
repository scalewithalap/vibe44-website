import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { TopBar } from "@/components/layout/TopBar";
import { ClientOverlays } from "@/components/layout/ClientOverlays";
import { blogSource } from "@/lib/blog/source";
import { BlogIndex } from "@/components/blog/BlogIndex";
import { ShinyText } from "@/components/ui/ShinyText";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "The Vibe44 Blog — Insights for SaaS & AI Builders",
  description:
    "Learn how to move fast, bypass standard infrastructure limitations, build agent-native applications, and ship your AI SaaS in a single weekend.",
  alternates: {
    canonical: "https://vibe44.com/blog",
  },
  openGraph: {
    title: "The Vibe44 Blog — Insights for SaaS & AI Builders",
    description:
      "Learn how to move fast, bypass standard infrastructure limitations, build agent-native applications, and ship your AI SaaS in a single weekend.",
    url: "https://vibe44.com/blog",
    type: "website",
    siteName: "Vibe44",
    images: [
      {
        url: "/og.webp",
        width: 1200,
        height: 630,
        alt: "The Vibe44 Blog — Insights for SaaS & AI Builders",
        type: "image/webp",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@scalewithalap",
    creator: "@scalewithalap",
    title: "The Vibe44 Blog — Insights for SaaS & AI Builders",
    description:
      "Learn how to move fast, bypass standard infrastructure limitations, build agent-native applications, and ship your AI SaaS in a single weekend.",
    images: ["/og.webp"],
  },
};

export default async function BlogPage() {
  // Fetch all posts using Fumadocs collections loader
  const rawPosts = blogSource.getPages();
  const todayStr = new Date().toLocaleDateString("sv");

  // Process and sort posts (latest first)
  const posts = rawPosts
    .map((page) => {
      return {
        slug: page.slugs.join("/"),
        url: page.url,
        title: page.data.title,
        description: page.data.description || "",
        author: page.data.author || "Alap Putatunda",
        date: page.data.date || "",
        excerpt: page.data.excerpt || page.data.description || "",
        coverImage: page.data.coverImage,
        coverImageAlt: page.data.coverImageAlt || "",
        tags: page.data.tags || [],
        category: page.data.category,
        featured: page.data.featured || false,
      };
    })
    .filter((post) => {
      return !post.date || post.date <= todayStr;
    })
    .sort((a, b) => {
      // Sort descending by date
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });

  return (
    <main className="min-h-screen relative overflow-clip bg-background">
      <ClientOverlays />

      {/* Decorative Grid Overlay & Ambient Glow */}
      <div className="absolute inset-0 z-[-1] pointer-events-none overflow-hidden contain-strict">
        {/* Animated Moving Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(128,128,128,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(128,128,128,0.06)_1px,transparent_1px)] bg-size-[14px_24px] mask-[radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        {/* Big soft color glows */}
        <div
          className="absolute top-[-5%] left-[-5%] w-[45%] h-[45%] rounded-full bg-blue-900/10 blur-[90px] dark:bg-blue-500/5"
          style={{ transform: "translateZ(0)" }}
        />
        <div
          className="absolute bottom-[-10%] right-[-10%] w-[45%] h-[45%] rounded-full bg-violet-900/5 blur-[90px] dark:bg-violet-500/5"
          style={{ transform: "translateZ(0)" }}
        />
        <div
          className="absolute top-[20%] left-[50%] -translate-x-1/2 w-150 h-75 rounded-full bg-accent/8 blur-[120px] pointer-events-none"
          style={{ transform: "translateZ(0)" }}
        />
      </div>

      <TopBar />
      <Header />

      {/* Main Container */}
      <div className="max-w-8xl mx-auto px-2 sm:px-4 md:px-8 pt-24 md:pt-32 pb-20 md:pb-28">
        <div className="md:px-22">
          {/* Header section with micro-animations */}
          <div className="text-center relative z-10 w-full max-w-7xl mx-auto mb-6 md:mb-18">
            <Link
              href="/#pricing"
              className="text-muted-foreground/80 hover:text-muted-foreground flex cursor-pointer items-center font-medium animate-fade-in-up mb-8 md:mb-12 max-w-fit mx-auto"
            >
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
              <h3 className="text-sm leading-tight md:leading-6 md:text-2xl">
                <ShinyText className="cursor-pointer">
                  Get Vibe44. Skip the hard part.
                </ShinyText>
                <br />
                <span className="text-gradient cursor-pointer">
                  And, Ship in a Weekend!
                </span>
              </h3>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 23 37"
                className="-ml-2 size-10 stroke-1 md:-mr-3 md:size-13"
              >
                <path
                  fill="#B6B7BA"
                  d="M5.953 36.286c-4.22 1.634-5.936.086-5.936-.891 1.495-.126 5.067-.331 5.936.891m5.356-1.336a5.485 5.485 0 0 1-7.083-.497c1.44-.4 5.372-.874 7.083.497M4.17 31.774c.16 2.033-1.922 3.176-4.17 3.341.41-2.045 2.509-2.958 4.17-3.341M8.202 29.9c.238.869-.089 3.228-3.323 4.164.139-1.593.986-3.667 3.323-4.164m6.413 2.365a5.005 5.005 0 0 1-6.385.571c1.296-.668 4.408-1.57 6.385-.571m-3.417-4.706c.443.856.537 3.295-2.326 4.763-.166-1.57.465-4.255 2.326-4.763m7.083.948a4.39 4.39 0 0 1-2.657 2.217 4.24 4.24 0 0 1-3.39-.44c1.805-1.697 4.685-2.348 6.047-1.777m-4.28-4.547c1.284 2.24-.073 4.798-1.485 5.849-.628-2.082-.051-4.351 1.485-5.849m6.662-.097c.155 3.479-3.478 3.29-5.184 3.313.537-.731 3.522-3.381 5.184-3.313m-4.48-3.25c.675.743 1.688 3.599-.555 5.929-.703-1.685-.857-4.272.555-5.929m6.385-1.542c.116 2.81-2.249 4.232-4.53 4.21.686-1.354 2.52-3.964 4.53-4.21m-4.785-1.936c1.512.89 1.34 3.764.448 5.26-1.002-1.393-1.75-3.124-.448-5.26m4.884-2.633c.748 2.559-1.45 4.29-2.769 4.438.338-1.222.78-3.387 2.769-4.438m-4.607-.851c1.667.835 2.457 2.832 1.833 4.632-1.163-.937-2.564-2.919-1.833-4.632m4.685-3.096c1.03 3.113-1.335 4.13-2.215 4.38.105-1.324.947-3.963 2.215-4.38m-4.619-.817c.676.195 2.603 1.777 2.254 4.61-1.268-.714-2.808-2.074-2.254-4.61m3.921-3.9c1.152 3.826-.77 5.397-1.401 5.71-.1-1.21-.222-4.037 1.401-5.71m-4.264.096c1.207.337 2.73 2.553 2.658 4.684-1.196-.548-2.985-2.827-2.658-4.684M18.143 0c2.802 2.896 3.195 5.18 2.376 7.996C19.25 6.854 18.237 3.427 18.143 0"
                />
              </svg>
            </Link>
            <h1 className="animate-fade-in-up animation-delay-100 relative mx-auto text-3xl sm:text-6xl md:text-7xl font-heading font-semibold tracking-tight leading-[1.05] mb-2">
              <span className="text-foreground">
                <ShinyText>Build Smart. Ship Faster.</ShinyText>
                <br />
                <span className="text-gradient hidden md:block">
                  Join the Vibe44 Community.
                </span>
                <span className="text-gradient md:hidden">
                  Join the Cool Founders.
                </span>
              </span>
            </h1>
            <div className="max-w-5xl animate-fade-in-up animation-delay-200 text-base md:text-xl text-muted mx-auto mb-4 md:mb-6 leading-relaxed font-body">
              <p className="text-foreground mx-auto font-body">
                Deep dives, guides, and strategic insights for independent
                founders, developers, and AI engineers looking to ship products,
                SaaS, and AI-powered applications.
              </p>
            </div>
          </div>

          {/* Interactive index grid & filtering */}
          <BlogIndex posts={posts} />
        </div>
      </div>

      <Footer />
    </main>
  );
}
