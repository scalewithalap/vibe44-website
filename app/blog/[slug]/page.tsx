import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { TopBar } from "@/components/layout/TopBar";
import { ClientOverlays } from "@/components/layout/ClientOverlays";
import { blogSource } from "@/lib/blog/source";
import { sharedMdxComponents } from "@/mdx-components";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { BlogTOC } from "@/components/blog/BlogTOC";
import { DocSidebarCTA } from "@/components/ui/DocSidebarCTA";
import { ArrowLeft, ArrowRight, Calendar } from "lucide-react";
import { BlogShare } from "@/components/blog/BlogShare";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const todayStr = new Date().toLocaleDateString("sv");
  return blogSource
    .generateParams()
    .filter((params) => {
      const page = blogSource.getPage(params.slug);
      return page && (!page.data.date || page.data.date <= todayStr);
    })
    .map((params) => ({
      slug: params.slug.join("/"),
    }));
}

export async function generateMetadata(props: PageProps): Promise<Metadata> {
  const params = await props.params;
  const page = blogSource.getPage([params.slug]);
  if (!page) return {};

  const ogImage = page.data.coverImage
    ? page.data.coverImage.startsWith("http")
      ? page.data.coverImage
      : `https://vibe44.com${page.data.coverImage}`
    : "https://vibe44.com/og.webp";

  return {
    title: `${page.data.title} — Vibe44 Blog`,
    description: page.data.description || page.data.excerpt,
    alternates: {
      canonical: `https://vibe44.com/blog/${params.slug}`,
    },
    openGraph: {
      title: `${page.data.title} — Vibe44 Blog`,
      description: page.data.description || page.data.excerpt,
      type: "article",
      url: `https://vibe44.com/blog/${params.slug}`,
      siteName: "Vibe44",
      publishedTime: page.data.date,
      authors: [page.data.author || "Alap Putatunda"],
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: page.data.coverImageAlt || page.data.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      site: "@scalewithalap",
      creator: "@scalewithalap",
      title: `${page.data.title} — Vibe44 Blog`,
      description: page.data.description || page.data.excerpt,
      images: [ogImage],
    },
  };
}

export default async function BlogPostPage(props: PageProps) {
  const params = await props.params;
  const page = blogSource.getPage([params.slug]);
  if (!page) notFound();

  const todayStr = new Date().toLocaleDateString("sv");
  if (page.data.date && page.data.date > todayStr) {
    notFound();
  }

  const MDXContent = page.data.body;

  // Format Date
  const formatDate = (dateStr: string) => {
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    } catch {
      return dateStr;
    }
  };

  // Fetch related articles (excluding the current one and future ones)
  const allPosts = blogSource.getPages();
  const relatedPosts = allPosts
    .filter(
      (post) =>
        post.slugs.join("/") !== params.slug &&
        (!post.data.date || post.data.date <= todayStr),
    )
    .sort((a, b) => {
      // Prioritize posts in the same category
      const aSameCat = a.data.category === page.data.category ? 1 : 0;
      const bSameCat = b.data.category === page.data.category ? 1 : 0;
      if (aSameCat !== bSameCat) return bSameCat - aSameCat;
      return new Date(b.data.date).getTime() - new Date(a.data.date).getTime();
    })
    .slice(0, 3)
    .map((post) => ({
      slug: post.slugs.join("/"),
      url: post.url,
      title: post.data.title,
      excerpt: post.data.excerpt || post.data.description || "",
      coverImage: post.data.coverImage,
      coverImageAlt: post.data.coverImageAlt,
      date: post.data.date || "",
      author: post.data.author || "Alap Putatunda",
      category: post.data.category,
    }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: page.data.title,
    description: page.data.excerpt || page.data.description,
    image: page.data.coverImage
      ? page.data.coverImage.startsWith("http")
        ? page.data.coverImage
        : `https://vibe44.com${page.data.coverImage}`
      : "https://vibe44.com/logo-light.png",
    datePublished: page.data.date,
    dateModified: page.data.date,
    author: {
      "@type": "Person",
      name: page.data.author || "Alap Putatunda",
    },
    publisher: {
      "@type": "Organization",
      name: "Vibe44",
      logo: {
        "@type": "ImageObject",
        url: "https://vibe44.com/logo-light.png",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://vibe44.com/blog/${params.slug}`,
    },
  };

  return (
    <main className="min-h-screen relative overflow-clip bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ClientOverlays />

      {/* Atmospheric background blurs */}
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

      <div className="max-w-8xl mx-auto px-2 sm:px-4 md:px-6 py-18 md:py-24">
        <div className="md:px-22">
          {/* Back Link */}
          <div className="mb-4 md:mb-8 relative z-20">
            <Link
              href="/blog"
              className="hover:underline decoration-accent underline-offset-2 inline-flex items-center gap-2 text-sm font-heading font-medium text-muted hover:text-foreground group transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 cursor-pointer" />
              Back to Posts
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start relative z-20">
            {/* Main Article Content */}
            <div className="lg:col-span-9 max-w-4xl w-full">
              {/* Article Header */}
              <header className="space-y-4 mb-6 md:mb-12 text-left">
                <div className="flex flex-wrap items-center gap-3">
                  {page.data.featured && (
                    <span className="px-2 py-0.5 md:px-3 md:py-1 text-[8px] md:text-[10px] font-heading font-extrabold uppercase tracking-widest rounded bg-amber-500/10 text-amber-500 border border-amber-500/20 flex items-center gap-1 shadow-[0_0_10px_rgba(245,158,11,0.05)]">
                      ★ Featured
                    </span>
                  )}
                  {page.data.category && (
                    <span className="px-2 py-0.5 md:px-3 md:py-1 text-[8px] md:text-[10px] font-heading font-extrabold uppercase tracking-widest rounded bg-accent/10 text-accent border border-accent/20 backdrop-blur-xs shadow-xs">
                      {page.data.category}
                    </span>
                  )}
                  {page.data.tags?.map((tag: string) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 md:px-3 md:py-1 text-[8px] md:text-[10px] font-heading font-semibold uppercase tracking-widest rounded bg-muted/10 text-muted border border-border/30 backdrop-blur-xs"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <h1 className="text-2xl sm:text-4xl md:text-5xl font-heading font-bold tracking-tight leading-[1.05] py-2 md:py-4 text-foreground">
                  {page.data.title}
                </h1>

                {/* Author Details */}
                <div className="flex flex-wrap items-center justify-between gap-4 py-2 md:py-4 border-y border-muted/30">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full overflow-hidden relative border border-muted/30 bg-accent/20">
                      <Image
                        src="/alap.webp"
                        alt={page.data.author || "Alap Putatunda"}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover object-[center_20%]"
                      />
                    </div>
                    <div>
                      <p className="text-xs text-muted/80">Written by AI &</p>
                      <p className="text-sm font-semibold text-foreground">
                        {page.data.author}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 text-sm text-muted/80">
                    <span className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      {formatDate(page.data.date)}
                    </span>
                  </div>
                </div>
              </header>

              {/* Cover Image Container with Halo Glow */}
              <div className="relative aspect-video rounded-3xl mb-6 md:mb-12 z-10">
                {/* Glow Backdrop Clone */}
                <div className="absolute inset-0 blur-3xl opacity-20 scale-105 select-none pointer-events-none -z-10">
                  {page.data.coverImage ? (
                    <Image
                      src={page.data.coverImage}
                      alt={page.data.coverImageAlt || ""}
                      fill
                      className="object-cover rounded-3xl"
                    />
                  ) : (
                    <>
                      <Image
                        src="/placeholder.webp"
                        alt={page.data.coverImageAlt || ""}
                        fill
                        className="object-cover rounded-3xl"
                      />
                    </>
                  )}
                </div>

                {/* Primary Image Frame */}
                <div className="relative w-full h-full rounded-3xl overflow-hidden border border-muted/30 shadow-xl bg-muted">
                  {page.data.coverImage ? (
                    <Image
                      src={page.data.coverImage}
                      alt={page.data.coverImageAlt || page.data.title}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 1024px"
                      className="object-cover"
                    />
                  ) : (
                    <>
                      <Image
                        src="/placeholder.webp"
                        alt={page.data.coverImageAlt || page.data.title}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 1024px"
                        className="object-cover"
                      />
                    </>
                  )}
                </div>
              </div>

              {/* Article Content */}
              <article className="prose prose-lg dark:prose-invert max-w-none text-foreground/95 font-body leading-relaxed md:text-lg border-b border-muted/30 pb-6 md:pb-12 prose-headings:font-heading prose-headings:font-black prose-headings:no-underline hover:prose-headings:no-underline prose-headings:prose-a:no-underline hover:prose-headings:prose-a:no-underline prose-h2:border-l-4 prose-h2:border-accent prose-h2:pl-4 prose-h3:text-foreground/95 prose-a:text-accent hover:prose-a:underline prose-blockquote:border-l-4 prose-blockquote:border-accent prose-blockquote:bg-accent/5 dark:prose-blockquote:bg-accent/2 prose-blockquote:py-2 prose-blockquote:pr-4 prose-blockquote:rounded-r-lg prose-pre:bg-background/40 dark:prose-pre:bg-black/45 prose-pre:border prose-pre:border-border/30 prose-code:text-accent prose-code:bg-accent/5 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:before:content-none prose-code:after:content-none">
                <MDXContent components={sharedMdxComponents} />
              </article>

              {/* Share Section */}
              <BlogShare
                url={`https://vibe44.com/blog/${params.slug}`}
                title={page.data.title}
              />
            </div>

            {/* Sidebar Table of Contents & CTA Card */}
            <aside className="lg:col-span-3 sticky top-32 hidden lg:block space-y-6 self-start">
              {page.data.toc && page.data.toc.length > 0 && (
                <div className="card-glass border border-border/45 rounded-2xl p-4 shadow-md relative overflow-hidden">
                  <BlogTOC toc={page.data.toc} />
                </div>
              )}
              <DocSidebarCTA />
            </aside>
          </div>

          {/* Related Articles Section */}
          {relatedPosts.length > 0 && (
            <section className="space-y-4 sm:space-y-8 relative z-20 pt-8 sm:pt-16 border-t border-border/20">
              <h3 className="text-3xl md:text-4xl text-center md:text-left font-heading font-bold tracking-tight text-foreground underline decoration-accent decoration-1 underline-offset-3">
                Explore More from the{" "}
                <span className="text-gradient">Vibe44 Blog</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
                {relatedPosts.map((post) => (
                  <SpotlightCard
                    key={post.slug}
                    className="group/card rounded-2xl border border-muted/30 hover:border-accent/40 hover:-translate-y-1.5 transition-all duration-500 card-glass overflow-hidden flex flex-col shadow-lg grow"
                  >
                    {post.coverImage && (
                      <div className="relative aspect-video w-full overflow-hidden bg-muted group/img">
                        <Link
                          href={post.url}
                          className="cursor-pointer block relative w-full h-full"
                        >
                          <Image
                            src={post.coverImage}
                            alt={post.coverImageAlt || post.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover group-hover/card:scale-[1.04] transition-transform duration-700 ease-out"
                          />
                        </Link>
                      </div>
                    )}
                    <div className="p-6 flex flex-col grow justify-between space-y-4">
                      <div className="space-y-2.5">
                        <div className="flex items-center gap-3.5 text-[11px] text-muted/70 font-medium">
                          {post.category && (
                            <span className="px-2 py-0.5 md:px-3 md:py-1 text-[8px] md:text-[10px] font-heading font-extrabold uppercase tracking-wider rounded bg-accent/8 text-accent border border-accent/15">
                              {post.category}
                            </span>
                          )}
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-muted/50" />
                            {formatDate(post.date)}
                          </span>
                        </div>
                        <Link href={post.url} className="cursor-pointer block">
                          <h4 className="text-lg font-heading font-bold text-foreground hover:text-accent group-hover/card:text-accent transition-colors duration-300 line-clamp-2 cursor-pointer">
                            {post.title}
                          </h4>
                        </Link>
                        <p className="text-muted/95 text-sm leading-relaxed line-clamp-2 font-body">
                          {post.excerpt}
                        </p>
                      </div>

                      <div className="pt-2 flex justify-end">
                        <Link
                          href={post.url}
                          className="inline-flex items-center gap-1 text-[11px] font-heading font-extrabold uppercase tracking-wider text-accent group/btn hover:opacity-85 cursor-pointer"
                        >
                          Read Post
                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/card:translate-x-1 duration-350" />
                        </Link>
                      </div>
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>

      <Footer />
    </main>
  );
}
