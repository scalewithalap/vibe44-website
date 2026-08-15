"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import {
  Search,
  Calendar,
  ArrowRight,
  BookOpen,
  ArrowDownIcon,
} from "lucide-react";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

interface BlogPost {
  slug: string;
  url: string;
  title: string;
  description: string;
  author: string;
  date: string;
  excerpt: string;
  coverImage?: string;
  coverImageAlt?: string;
  category: string;
  tags?: string[];
  featured?: boolean;
}

interface BlogIndexProps {
  posts: BlogPost[];
}

const CATEGORIES = [
  "All",
  "AI & Agents",
  "Auth & Security",
  "Startups & Business",
  "SaaS Ideas",
  "SEO & AEO",
  "Payments & Production",
  "Architecture & Database",
];

export function BlogIndex({ posts }: BlogIndexProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(6);

  // Get categories that actually have at least one post
  const activeCategories = useMemo(() => {
    const categoriesWithPosts = new Set<string>();
    posts.forEach((post) => {
      if (post.category) {
        categoriesWithPosts.add(post.category);
      }
    });
    return CATEGORIES.filter(
      (category) => category === "All" || categoriesWithPosts.has(category),
    );
  }, [posts]);

  // Reset pagination when category or search changes
  useEffect(() => {
    setVisibleCount(6);
  }, [selectedCategory, searchQuery]);

  // Filter posts based on search query and selected category
  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesSearch =
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (post.tags &&
          post.tags.some((tag) =>
            tag.toLowerCase().includes(searchQuery.toLowerCase()),
          ));

      const matchesCategory =
        selectedCategory === "All" || post.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [posts, searchQuery, selectedCategory]);

  // Separate featured post (explicitly marked featured, falling back to latest if none) from the rest
  const [featuredPost, regularPosts] = useMemo(() => {
    if (filteredPosts.length === 0) return [null, []];

    let featured: BlogPost | null = null;
    let regulars: BlogPost[] = [];

    // If filters are active, don't pin a "featured" post, just show them all in the grid
    if (searchQuery !== "" || selectedCategory !== "All") {
      featured = null;
      regulars = [...filteredPosts];
    } else {
      // Find the first post marked as featured
      const foundFeatured = filteredPosts.find((post) => post.featured);

      if (foundFeatured) {
        featured = foundFeatured;
        regulars = filteredPosts.filter(
          (post) => post.slug !== foundFeatured.slug,
        );
      } else {
        // Fallback: Latest post is featured
        featured = filteredPosts[0];
        regulars = filteredPosts.slice(1);
      }
    }

    // Sort regulars so that any remaining featured posts are shown first in the grid
    regulars.sort((a, b) => {
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;
      return 0;
    });

    return [featured, regulars];
  }, [filteredPosts, searchQuery, selectedCategory]);

  // Formatting date helper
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

  return (
    <div className="w-full">
      {/* Search and Filters bar */}
      <div className="px-2 md:px-0 flex flex-col-reverse md:flex-row md:items-center justify-between gap-6 md:gap-12 mb-4 sm:mb-8 relative z-20">
        {/* Category filters - Slide animation using layoutId */}
        <div className="flex overflow-x-auto md:overflow-x-visible flex-nowrap md:flex-wrap items-center gap-2.5 justify-start md:justify-start w-full md:w-auto scrollbar-hide pb-2 md:pb-0 -mx-2 px-2 sm:-mx-4 sm:px-4 md:mx-0 md:px-0">
          {activeCategories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`relative px-2 py-1 md:px-4 md:py-2 text-xs md:text-sm border border-muted/30 hover:border-accent font-heading font-bold uppercase tracking-wider rounded-xl leading-none transition-all duration-300 active:scale-95 cursor-pointer shrink-0 ${
                  isActive
                    ? "text-background dark:text-background"
                    : "text-muted/90 hover:text-accent"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeCategory"
                    className="absolute inset-0 bg-accent rounded-xl -z-10 shadow-md shadow-accent/20"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Search bar - Focus glows and interactive icon */}
        <div className="relative w-full md:w-150 group">
          <input
            type="text"
            placeholder="Start typing to search blog posts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 font-heading text-sm backdrop-blur-xs border border-muted/30 rounded-full focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent text-muted/90 placeholder:text-muted/70 transition-all duration-300 shadow-sm focus:bg-background"
          />
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted/90 group-focus-within:text-accent transition-colors duration-300 pointer-events-none" />
        </div>
      </div>

      {/* Featured post (Pinned at top) */}
      <AnimatePresence mode="wait">
        {featuredPost && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="mb-6 md:mb-12"
          >
            <div className="group/card relative rounded-3xl overflow-hidden card-glass border border-muted/30 p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center hover:border-accent/30 transition-all duration-500 shadow-xl hover:shadow-[0_20px_50px_rgba(0,0,0,0.12)] hover:-translate-y-0.5">
              {/* Subtle accent glow backplate */}
              <div className="absolute inset-0 bg-linear-to-br from-accent/5 to-transparent pointer-events-none" />
              <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-accent/5 blur-3xl pointer-events-none group-hover/card:bg-accent/8 transition-all duration-500" />

              {/* Cover Image Container */}
              <Link
                href={featuredPost.url}
                className="lg:col-span-7 relative aspect-16/10 lg:aspect-auto lg:h-100 rounded-2xl overflow-hidden bg-muted cursor-pointer block group/img border border-muted/30"
              >
                {featuredPost.coverImage ? (
                  <Image
                    src={featuredPost.coverImage}
                    alt={featuredPost.coverImageAlt || featuredPost.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover group-hover/card:scale-[1.03] transition-transform duration-700 ease-out"
                  />
                ) : (
                  <>
                    <Image
                      src="/placeholder.webp"
                      alt={featuredPost.coverImageAlt || featuredPost.title}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover group-hover/card:scale-[1.03] transition-transform duration-700 ease-out"
                    />
                  </>
                )}
                <div className="absolute inset-0 bg-linear-to-t from-background/30 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </Link>

              {/* Content Details */}
              <div className="lg:col-span-5 flex flex-col justify-center h-full pt-2 space-y-4">
                <div className="flex flex-wrap gap-2.5 items-center">
                  <span className="px-2.5 py-0.5 text-[10px] font-heading font-extrabold uppercase tracking-wider rounded bg-amber-500/10 text-amber-500 border border-amber-500/20 flex items-center gap-1 shadow-[0_0_10px_rgba(245,158,11,0.05)]">
                    ★ Featured
                  </span>
                  {featuredPost.category && (
                    <span className="px-2.5 py-0.5 text-[10px] font-heading font-extrabold uppercase tracking-wider rounded bg-accent/8 text-accent border border-accent/15">
                      {featuredPost.category}
                    </span>
                  )}
                </div>

                <Link href={featuredPost.url} className="cursor-pointer block">
                  <h3 className="text-2xl md:text-3.5xl font-heading font-black text-foreground leading-tight group-hover/card:text-accent transition-colors duration-300 cursor-pointer">
                    {featuredPost.title}
                  </h3>
                </Link>

                <p className="text-muted/90 text-sm md:text-base leading-relaxed font-body">
                  {featuredPost.excerpt}
                </p>

                {/* Author and Date */}
                <div className="flex items-center justify-between pt-5 border-t border-muted/30">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full overflow-hidden relative border border-border/40 bg-accent/10">
                      <Image
                        src="/alap.webp"
                        alt={featuredPost.author}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover object-[center_20%]"
                      />
                    </div>
                    <div>
                      <p className="text-xs text-muted/70 font-semibold">
                        Written by AI &
                      </p>
                      <p className="text-sm font-bold text-foreground">
                        {featuredPost.author}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <span className="flex items-center gap-1 text-xs text-muted/70 font-medium">
                      <Calendar className="w-3.5 h-3.5 text-muted/50" />
                      {formatDate(featuredPost.date)}
                    </span>

                    <Link
                      href={featuredPost.url}
                      className="inline-flex items-center gap-1 text-[11px] font-heading font-extrabold uppercase tracking-wider text-accent group/btn hover:opacity-85 cursor-pointer"
                    >
                      Read Full Article
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/card:translate-x-1 duration-350" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Grid of posts */}
      {filteredPosts.length === 0 ? (
        <div className="text-center py-36 card-glass rounded-3xl border border-border/40 mx-auto">
          <BookOpen className="w-12 h-12 text-muted/80 mx-auto mb-4" />
          <h4 className="text-3xl font-heading font-bold text-foreground">
            No articles found!
          </h4>
          <p className="text-muted/80 text-sm mt-1 max-w-sm mx-auto px-2 md:px-6">
            Try adjusting your category filters or search query to find related
            posts.
          </p>
        </div>
      ) : (
        <div className="space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularPosts.slice(0, visibleCount).map((post, idx) => (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.5,
                  delay: Math.min(idx * 0.05, 0.25),
                }}
              >
                <SpotlightCard className="group/card h-full rounded-2xl border border-border/40 hover:border-accent/40 hover:-translate-y-2 hover:shadow-[0_15px_30px_rgba(0,0,0,0.1)] transition-all duration-500 card-glass overflow-hidden flex flex-col shadow-lg grow">
                  {/* Cover Image */}
                  <div className="relative aspect-video w-full overflow-hidden bg-muted group/img border-b border-border/30">
                    <Link
                      href={post.url}
                      className="cursor-pointer block relative w-full h-full"
                    >
                      {post.coverImage ? (
                        <Image
                          src={post.coverImage}
                          alt={post.coverImageAlt || post.title}
                          fill
                          loading="eager"
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover group-hover/card:scale-[1.04] transition-transform duration-700 ease-out"
                        />
                      ) : (
                        <>
                          <Image
                            src="/placeholder.webp"
                            alt={post.coverImageAlt || post.title}
                            fill
                            loading="eager"
                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="object-cover group-hover/card:scale-[1.04] transition-transform duration-700 ease-out"
                          />
                        </>
                      )}
                    </Link>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col grow justify-between space-y-5">
                    <div className="space-y-3">
                      <div className="flex items-center gap-1.5 z-10">
                        {post.featured && (
                          <span className="px-2.5 py-0.5 text-[10px] font-heading font-extrabold uppercase tracking-wider rounded bg-amber-500/10 text-amber-500 border border-amber-500/20 flex items-center gap-1 shadow-[0_0_10px_rgba(245,158,11,0.05)]">
                            ★ Featured
                          </span>
                        )}
                        {post.category && (
                          <span className="px-2.5 py-0.5 text-[10px] font-heading font-extrabold uppercase tracking-wider rounded bg-accent/8 text-accent border border-accent/15">
                            {post.category}
                          </span>
                        )}
                      </div>

                      <Link href={post.url} className="cursor-pointer block">
                        <h4 className="text-lg md:text-xl font-heading font-bold text-foreground leading-snug group-hover/card:text-accent transition-colors duration-300 line-clamp-2 cursor-pointer">
                          {post.title}
                        </h4>
                      </Link>

                      <p className="text-muted/95 text-sm leading-relaxed line-clamp-3 font-body">
                        {post.excerpt}
                      </p>
                    </div>

                    {/* Footer (Author) */}
                    <div className="pt-4 border-t border-muted/30 flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9.5 h-9.5 rounded-full overflow-hidden relative border border-muted/30 bg-accent/10">
                          <Image
                            src="/alap.webp"
                            alt={post.author}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            className="object-cover object-[center_20%]"
                          />
                        </div>
                        <div className="flex flex-col gap-0.5">
                          <p className="text-xs text-muted/70 font-medium">
                            Written by AI &
                          </p>
                          <p className="text-sm font-semibold text-foreground">
                            {post.author}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-col gap-1">
                        <span className="flex items-center gap-1 text-xs text-muted/70 font-medium">
                          <Calendar className="w-3.5 h-3.5 text-muted/50" />
                          {formatDate(post.date)}
                        </span>

                        <Link
                          href={post.url}
                          className="inline-flex items-center gap-1 text-[11px] font-heading font-extrabold uppercase tracking-wider text-accent group/btn hover:opacity-85 cursor-pointer"
                        >
                          Read Full Article
                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/card:translate-x-1 duration-350" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.article>
            ))}
          </div>

          {regularPosts.length > visibleCount && (
            <div className="flex justify-center pt-4">
              <button
                onClick={() => setVisibleCount((prev) => prev + 6)}
                className="group relative px-8 py-3.5 text-sm font-heading font-bold uppercase tracking-widest text-muted/90 hover:text-accent border border-muted/30 hover:border-accent rounded-xl leading-none transition-all duration-300 active:scale-95 cursor-pointer backdrop-blur-xs overflow-hidden shadow-sm"
              >
                <span className="relative z-10 flex items-center gap-2 cursor-pointer leading-none">
                  Load More Articles
                  <ArrowDownIcon className="w-4 h-4 transition-transform group-hover:translate-x-1 duration-300" />
                </span>
                <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
