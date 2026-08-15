"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { ChevronDown, Menu, X, ExternalLink, LucideRocket } from "lucide-react";
import { Linkedin } from "@/components/ui/LinkedinIcon";
import { Github } from "@/components/ui/GithubIcon";
import { Tooltip } from "@/components/ui/Tooltip";
import { CheckoutLink } from "@/components/ui/CheckoutLink";

type SocialLink = {
  name: string;
  href: string;
  iconName?: string;
  iconType: "simpleicon" | "lucide";
  icon?: React.ComponentType<{ className?: string }>;
};

const socialLinks: SocialLink[] = [
  {
    name: "X (Twitter)",
    href: "https://x.com/scalewithalap",
    iconName: "x",
    iconType: "simpleicon",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/scalewithalap",
    icon: Linkedin,
    iconType: "lucide",
  },
  {
    name: "GitHub",
    href: "https://github.com/scalewithalap/",
    icon: Github,
    iconType: "lucide",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/scalewithalap",
    iconName: "instagram",
    iconType: "simpleicon",
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@scalewithalap",
    iconName: "youtube",
    iconType: "simpleicon",
  },
  {
    name: "Threads",
    href: "https://www.threads.com/@scalewithalap",
    iconName: "threads",
    iconType: "simpleicon",
  },
  {
    name: "Discord",
    href: "https://discord.gg/gG5ahdbtG",
    iconName: "discord",
    iconType: "simpleicon",
  },
];

const HOME_SECTION_IDS = [
  "pain-point",
  "why-vibe44",
  "what-it-is",
  "roi",
  "how-it-works",
  "pricing",
  "who-its-for",
  "features",
  "comparison",
  "faq",
];

export function Header() {
  const [activeSection, setActiveSection] = useState("");
  const [isClicking, setIsClicking] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isDocsOpen, setIsDocsOpen] = useState(false);
  const [isSocialsOpen, setIsSocialsOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentSocialIndex, setCurrentSocialIndex] = useState(0);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
        setIsDocsOpen(false);
      }
      if (
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target as Node)
      ) {
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (isSocialsOpen) {
      return;
    }

    const interval = setInterval(() => {
      setCurrentSocialIndex((prev) => (prev + 1) % socialLinks.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [isSocialsOpen]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    if (window.location.pathname !== "/") return; // Only prevent default if we're on home page

    e.preventDefault();
    // Update URL hash without jumping
    window.history.pushState(null, "", `/#${id}`);

    setActiveSection(id);
    setIsClicking(true);
    setIsDropdownOpen(false);
    setIsMobileMenuOpen(false);
    setTimeout(() => setIsClicking(false), 500);

    let lastPosition = -1;
    let scrollAttempts = 0;

    const trackAndScroll = () => {
      const element = document.getElementById(id);
      if (element) {
        const topBarHeight =
          document.querySelector(".bg-accent\\/10")?.clientHeight || 0;
        const headerHeight = 80; // approximate header height
        const offset = topBarHeight + headerHeight;

        const elementPosition = element.getBoundingClientRect().top;
        const currentTargetPosition = elementPosition + window.scrollY - offset;

        // Only trigger a new scroll if the position changed significantly (e.g. skeleton replaced by real content)
        if (
          Math.abs(currentTargetPosition - lastPosition) > 50 ||
          scrollAttempts === 0
        ) {
          window.scrollTo({
            top: currentTargetPosition,
            behavior: "smooth",
          });
          lastPosition = currentTargetPosition;
        }
      }

      scrollAttempts++;

      // Keep tracking for 2.5 seconds to account for lazy-loaded chunk layout shifts
      if (scrollAttempts < 25) {
        setTimeout(trackAndScroll, 100);
      }
    };

    trackAndScroll();
  };

  const pathname = usePathname();

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (ticking) {
        return;
      }

      ticking = true;
      window.requestAnimationFrame(() => {
        const nextScrolled = window.scrollY > 20;
        setIsScrolled((current) =>
          current === nextScrolled ? current : nextScrolled,
        );
        ticking = false;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/" || isClicking) {
      return;
    }

    const targets = HOME_SECTION_IDS.map((id) =>
      document.getElementById(id),
    ).filter((element): element is HTMLElement => Boolean(element));

    if (targets.length === 0) {
      setActiveSection("");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top - 180) -
              Math.abs(b.boundingClientRect.top - 180),
          )[0];

        if (visibleEntry) {
          setActiveSection((current) =>
            current === visibleEntry.target.id
              ? current
              : visibleEntry.target.id,
          );
        }
      },
      {
        rootMargin: "-180px 0px -55% 0px",
        threshold: 0,
      },
    );

    for (const target of targets) {
      observer.observe(target);
    }

    return () => observer.disconnect();
  }, [isClicking, pathname]);

  useEffect(() => {
    if (pathname === "/contact") {
      setActiveSection("contact");
    } else if (pathname === "/docs/mcp") {
      setActiveSection("mcp");
    } else if (pathname === "/docs" || pathname?.startsWith("/docs/")) {
      setActiveSection("docs");
    } else if (pathname === "/blog" || pathname?.startsWith("/blog/")) {
      setActiveSection("blog");
    } else if (pathname === "/partner-program") {
      setActiveSection("partner-program");
    }
  }, [pathname]);

  const navItems = [
    { id: "pain-point", label: "The Pain Point" },
    { id: "why-vibe44", label: "Why Vibe44?" },
    { id: "what-it-is", label: "What's Vibe44?" },
    { id: "roi", label: "Return on Investment" },
    { id: "how-it-works", label: "How it Works?" },
    { id: "who-its-for", label: "Who's it For?" },
    { id: "features", label: "Distinct Features" },
    { id: "comparison", label: "Vs. Alternatives" },
  ];

  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      style={{ top: isScrolled ? 0 : "var(--topbar-height, 40px)" }}
      className={`fixed left-0 right-0 z-100 px-4 sm:px-6 pointer-events-none transition-all py-1.5 sm:py-3 ${
        isMobileMenuOpen
          ? "bg-background backdrop-blur-none dark:bg-background/0 dark:backdrop-blur-lg"
          : "bg-background/0 backdrop-blur-lg"
      } ${isScrolled ? "shadow-sm" : ""}`}
    >
      <div className="md:px-22 max-w-8xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="w-auto md:w-40 pointer-events-auto flex items-center">
          <Link
            href={"/"}
            aria-label="Vibe44 Home"
            className="relative block w-24 md:w-32 h-10 md:h-12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
          >
            <Image
              src="/logo-dark.png"
              alt="Vibe44 Logo"
              fill
              sizes="(max-width: 768px) 96px, 128px"
              className="object-contain object-left hidden dark:block"
              priority
            />
            <Image
              src="/logo-light.png"
              alt="Vibe44 Logo"
              fill
              sizes="(max-width: 768px) 96px, 128px"
              className="object-contain object-left block dark:hidden"
              priority
            />
          </Link>
        </div>

        <nav
          aria-label="Main Navigation"
          className="relative hidden md:flex items-center gap-2 text-sm font-heading font-medium text-muted bg-background p-1.5 rounded-full border border-border/80 pointer-events-auto shadow-lg shadow-black/10 dark:shadow-black/40 cursor-pointer"
          ref={dropdownRef}
        >
          <div
            className="relative"
            onMouseEnter={() => setIsDropdownOpen(true)}
            onMouseLeave={() => setIsDropdownOpen(false)}
          >
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className={`group relative px-6 py-2 transition-all duration-200 z-10 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xl leading-none no-underline flex items-center gap-2 ${
                isDropdownOpen ||
                (activeSection &&
                  ![
                    "pricing",
                    "faq",
                    "footer-cta",
                    "contact",
                    "docs",
                    "blog",
                    "partner-program",
                    "demo",
                  ].includes(activeSection))
                  ? "text-foreground"
                  : "hover:text-foreground"
              }`}
            >
              {(isDropdownOpen ||
                (activeSection &&
                  ![
                    "pricing",
                    "faq",
                    "footer-cta",
                    "contact",
                    "docs",
                    "blog",
                    "partner-program",
                    "demo",
                  ].includes(activeSection))) && (
                <motion.div
                  layoutId="active-nav-pill"
                  className="absolute inset-0 bg-foreground/10 rounded-full -z-10 cursor-pointer"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              {!(
                isDropdownOpen ||
                (activeSection &&
                  !["pricing", "faq", "footer-cta", "contact", "docs"].includes(
                    activeSection,
                  ))
              ) && (
                <div className="absolute inset-0 bg-foreground/5 rounded-full -z-10 opacity-0 cursor-pointer group-hover:opacity-100 transition-opacity duration-200" />
              )}
              <span className="relative z-20 cursor-pointer">Home</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 -mr-2 ${isDropdownOpen ? "rotate-180" : ""}`}
              />
            </button>

            <AnimatePresence>
              {isDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-full left-0 mt-2 w-45 bg-background backdrop-blur-xl z-50 border border-muted/25 rounded-2xl shadow-2xl overflow-hidden max-h-[70vh] overflow-y-auto scrollbar-hide"
                >
                  {navItems.map((item) => (
                    <Link
                      key={item.id}
                      href={`/#${item.id}`}
                      onClick={(e) => scrollToSection(e, item.id)}
                      className={`block px-4 py-2.5 text-sm transition-colors ${
                        activeSection === item.id
                          ? "bg-accent/10 text-accent font-medium"
                          : "text-muted hover:bg-accent/5 hover:text-accent"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {[
            {
              id: "pricing",
              label: "Pricing",
              href: "/#pricing",
              badge: "SALE",
            },
          ].map((item) => (
            <Link
              key={item.id}
              href={item.href}
              onClick={(e) => {
                if (item.href.startsWith("/#")) {
                  const id = item.href.replace("/#", "");
                  scrollToSection(e, id);
                }
              }}
              className={`group relative inline-flex items-center gap-1.5 px-4 py-2 transition-all duration-200 z-10 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-full no-underline ${
                activeSection === item.id
                  ? "text-foreground"
                  : "hover:text-foreground"
              }`}
            >
              {activeSection === item.id && (
                <motion.div
                  layoutId="active-nav-pill"
                  className="absolute inset-0 bg-foreground/10 rounded-full -z-10 cursor-pointer"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              {activeSection !== item.id && (
                <div className="absolute inset-0 bg-foreground/5 rounded-full -z-10 opacity-0 cursor-pointer group-hover:opacity-100 transition-opacity duration-200" />
              )}
              <span className="relative z-20 cursor-pointer flex items-center gap-1.5">
                {item.badge && (
                  <span className="cursor-pointer px-1 py-0.5 text-[10px] font-extrabold uppercase rounded bg-green-700 dark:bg-green-300 text-background leading-none select-none">
                    {item.badge}
                  </span>
                )}
                {item.label}
              </span>
            </Link>
          ))}

          {/* Help Dropdown Pill Menu */}
          <div
            className="relative"
            onMouseEnter={() => setIsDocsOpen(true)}
            onMouseLeave={() => setIsDocsOpen(false)}
          >
            <button
              onClick={() => setIsDocsOpen(!isDocsOpen)}
              className={`group relative px-4 py-2 transition-all duration-200 z-10 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xl leading-none no-underline flex items-center gap-1.5 ${
                isDocsOpen ||
                (activeSection &&
                  ["docs", "faq", "mcp", "contact", "blog"].includes(
                    activeSection,
                  ))
                  ? "text-foreground"
                  : "hover:text-foreground"
              }`}
            >
              {(isDocsOpen ||
                (activeSection &&
                  ["docs", "faq", "mcp", "contact", "blog"].includes(
                    activeSection,
                  ))) && (
                <motion.div
                  layoutId="active-nav-pill"
                  className="absolute inset-0 bg-foreground/10 rounded-full -z-10 cursor-pointer"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              {!(
                isDocsOpen ||
                (activeSection &&
                  ["docs", "faq", "mcp", "contact"].includes(activeSection))
              ) && (
                <div className="absolute inset-0 bg-foreground/5 rounded-full -z-10 opacity-0 cursor-pointer group-hover:opacity-100 transition-opacity duration-200" />
              )}
              <span className="cursor-pointer relative px-1 py-0.5 text-[10px] font-extrabold uppercase rounded bg-accent text-background leading-none select-none">
                NEW
              </span>
              <span className="relative z-20 cursor-pointer">Help</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 -mr-1 ${isDocsOpen ? "rotate-180" : ""}`}
              />
            </button>

            <AnimatePresence>
              {isDocsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-full left-0 mt-2 w-40 bg-background backdrop-blur-xl z-50 border border-muted/25 rounded-2xl shadow-2xl overflow-hidden"
                >
                  {[
                    { id: "docs", label: "Docs", href: "/docs" },
                    { id: "blog", label: "Blog", href: "/blog", badge: "NEW" },
                    { id: "faq", label: "FAQ", href: "/#faq" },
                    {
                      id: "mcp",
                      label: "MCP",
                      href: "/docs/mcp",
                      badge: "NEW",
                    },
                    { id: "contact", label: "Contact", href: "/contact" },
                  ].map((subItem) => (
                    <Link
                      key={subItem.id}
                      href={subItem.href}
                      onClick={(e) => {
                        setIsDocsOpen(false);
                        if (subItem.href.startsWith("/#")) {
                          const id = subItem.href.replace("/#", "");
                          scrollToSection(e, id);
                        } else {
                          setActiveSection(subItem.id);
                        }
                      }}
                      className={`flex items-center justify-start gap-2 px-4 py-2.5 text-sm transition-colors ${
                        activeSection === subItem.id
                          ? "bg-accent/10 text-accent font-medium"
                          : "text-muted hover:bg-accent/5 hover:text-accent"
                      }`}
                    >
                      <span className="cursor-pointer">{subItem.label}</span>
                      {subItem.badge && (
                        <span className="cursor-pointer px-1 py-0.5 text-[10px] font-extrabold uppercase rounded bg-green-700 dark:bg-green-300 text-background leading-none select-none">
                          {subItem.badge}
                        </span>
                      )}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Be a Partner */}
          <Link
            href="/partner-program"
            className={`group relative inline-flex items-center gap-1.5 px-4 py-2 transition-all duration-200 z-10 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-full no-underline ${
              activeSection === "partner-program"
                ? "text-foreground"
                : "hover:text-foreground"
            }`}
          >
            {activeSection === "partner-program" && (
              <motion.div
                layoutId="active-nav-pill"
                className="absolute inset-0 bg-foreground/10 rounded-full -z-10 cursor-pointer"
                transition={{ type: "spring", stiffness: 350, damping: 30 }}
              />
            )}
            {activeSection !== "partner-program" && (
              <div className="absolute inset-0 bg-foreground/5 rounded-full -z-10 opacity-0 cursor-pointer group-hover:opacity-100 transition-opacity duration-200" />
            )}
            <span className="relative z-20 cursor-pointer">Be a Partner</span>
          </Link>

          {/* Try Demo */}
          <Link
            href="https://demo.vibe44.com/"
            target="_blank"
            className={`group relative inline-flex items-center gap-1.5 px-4 py-2 transition-all duration-200 z-10 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-full no-underline ${
              activeSection === "demo"
                ? "text-foreground"
                : "hover:text-foreground"
            }`}
          >
            {activeSection === "demo" && (
              <motion.div
                layoutId="active-nav-pill"
                className="absolute inset-0 bg-foreground/10 rounded-full -z-10 cursor-pointer"
                transition={{ type: "spring", stiffness: 350, damping: 30 }}
              />
            )}
            {activeSection !== "demo" && (
              <div className="absolute inset-0 bg-foreground/5 rounded-full -z-10 opacity-0 cursor-pointer group-hover:opacity-100 transition-opacity duration-200" />
            )}
            <span className="relative z-20 cursor-pointer flex items-center gap-1.5">
              Try Demo
              <ExternalLink className="w-3.5 h-3.5 text-muted" />
            </span>
          </Link>
        </nav>

        {/* CTA & Theme */}
        <div className="w-auto flex items-center justify-end gap-2 md:gap-4 pointer-events-auto">
          <CheckoutLink
            productId={process.env.NEXT_PUBLIC_CREEM_PRODUCT_ID_STARTER!}
            ariaLabel="Launch Your AI SaaS"
          >
            <span className="hidden sm:flex hover:scale-105 items-center justify-center gap-1 text-xs md:text-sm font-heading font-semibold bg-accent text-background rounded-xl leading-none px-4 md:px-6 py-2.5 md:py-3 hover:opacity-90 active:scale-95 transition-all shadow-lg shadow-foreground/10 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background">
              Launch Your AI SaaS
              <LucideRocket className="h-4 w-4" />
            </span>
          </CheckoutLink>
          <div
            className="relative hidden md:flex items-center"
            onMouseEnter={() => setIsSocialsOpen(true)}
            onMouseLeave={() => setIsSocialsOpen(false)}
          >
            <button
              className="relative inline-flex h-10.25 w-10.25 items-center justify-center rounded-full border border-border/80 bg-background text-muted hover:text-foreground hover:bg-foreground/5 active:scale-95 transition-all shadow-lg shadow-black/10 dark:shadow-black/40 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              aria-label="Social Networks"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSocialIndex}
                  initial={{ x: 10, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -10, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="flex items-center justify-center w-full h-full"
                >
                  {socialLinks[currentSocialIndex].iconType === "lucide" &&
                  socialLinks[currentSocialIndex].icon ? (
                    (() => {
                      const CurrentIcon = socialLinks[currentSocialIndex].icon!;
                      return <CurrentIcon className="w-4 h-4 cursor-pointer" />;
                    })()
                  ) : (
                    <span
                      className="w-4 h-4 bg-current cursor-pointer"
                      style={{
                        maskImage: `url(https://cdn.simpleicons.org/${socialLinks[currentSocialIndex].iconName})`,
                        maskRepeat: "no-repeat",
                        maskPosition: "center",
                        maskSize: "contain",
                        WebkitMaskImage: `url(https://cdn.simpleicons.org/${socialLinks[currentSocialIndex].iconName})`,
                        WebkitMaskRepeat: "no-repeat",
                        WebkitMaskPosition: "center",
                        WebkitMaskSize: "contain",
                      }}
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            </button>

            <AnimatePresence>
              {isSocialsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.1 }}
                  className="absolute top-full right-0 mt-2 w-48 bg-background backdrop-blur-xl z-50 border border-border/80 rounded-2xl shadow-2xl overflow-hidden p-2"
                >
                  <div className="flex flex-col gap-1">
                    {socialLinks.map((social) => (
                      <Link
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-muted hover:text-accent hover:bg-accent/5 transition-all group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-foreground/3 flex items-center justify-center group-hover:bg-accent/10 transition-colors">
                          {social.iconType === "lucide" && social.icon ? (
                            (() => {
                              const Icon = social.icon!;
                              return (
                                <Icon className="w-4 h-4 text-muted group-hover:text-accent transition-colors cursor-pointer" />
                              );
                            })()
                          ) : (
                            <span
                              className="w-4 h-4 bg-muted group-hover:bg-accent transition-colors cursor-pointer"
                              style={{
                                maskImage: `url(https://cdn.simpleicons.org/${social.iconName})`,
                                maskRepeat: "no-repeat",
                                maskPosition: "center",
                                maskSize: "contain",
                                WebkitMaskImage: `url(https://cdn.simpleicons.org/${social.iconName})`,
                                WebkitMaskRepeat: "no-repeat",
                                WebkitMaskPosition: "center",
                                WebkitMaskSize: "contain",
                              }}
                            />
                          )}
                        </div>
                        <span className="font-medium cursor-pointer">
                          {social.name}
                        </span>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="hidden md:flex items-center">
            <Tooltip content="Change Website Theme">
              <ThemeToggle />
            </Tooltip>
          </div>

          {/* Mobile Buy Now Button */}
          <Link
            href="/#pricing"
            onClick={(e) => scrollToSection(e, "pricing")}
            className="sm:hidden flex items-center gap-1.5 px-4 py-2 bg-accent text-background text-sm font-heading font-bold rounded-lg shadow-lg shadow-accent/20 active:scale-95 transition-all"
          >
            Get Started
            <LucideRocket className="w-3.5 h-3.5" />
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-muted hover:text-foreground transition-colors rounded-xl leading-none"
            aria-label="Toggle Mobile Menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{
              opacity: 1,
              height: isScrolled
                ? "100dvh"
                : "calc(100dvh - var(--topbar-height, 40px))",
            }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden absolute top-full left-0 right-0 bg-background backdrop-blur-xl border-b border-border/50 overflow-y-auto pointer-events-auto pb-32"
            ref={mobileMenuRef}
          >
            <nav className="p-6">
              <div className="grid grid-cols-2 gap-x-8 gap-y-10">
                {/* Home Column */}
                <div className="space-y-3">
                  <p className="text-[10px] font-bold text-muted font-heading uppercase tracking-[0.2em] px-2">
                    Home
                  </p>
                  <div className="flex flex-col gap-1 font-medium font-heading">
                    {navItems.map((item) => (
                      <Link
                        key={item.id}
                        href={`/#${item.id}`}
                        onClick={(e) => scrollToSection(e, item.id)}
                        className={`block px-2 py-1 rounded-lg text-base leading-tight transition-colors ${
                          activeSection === item.id
                            ? "text-accent font-semibold"
                            : "text-muted hover:text-accent"
                        }`}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Resources Column */}
                <div className="space-y-3">
                  <p className="text-[10px] font-bold text-muted uppercase font-heading tracking-[0.2em] px-2">
                    Resources
                  </p>
                  <div className="flex flex-col gap-1 font-medium font-heading">
                    {[
                      {
                        id: "pricing",
                        label: "Pricing",
                        href: "/#pricing",
                        badge: "SALE",
                      },
                      { id: "docs", label: "Docs", href: "/docs" },
                      {
                        id: "blog",
                        label: "Blog",
                        href: "/blog",
                        badge: "NEW",
                      },
                      { id: "faq", label: "FAQ", href: "/#faq" },
                      {
                        id: "mcp",
                        label: "MCP",
                        href: "/docs/mcp",
                        badge: "NEW",
                      },
                      { id: "contact", label: "Contact", href: "/contact" },
                      {
                        id: "partner-program",
                        label: "Be a Partner",
                        href: "/partner-program",
                      },
                      {
                        id: "demo",
                        label: "Try Demo",
                        href: "https://demo.vibe44.com/",
                        target: "_blank",
                      },
                    ].map((item) => (
                      <Link
                        key={item.id}
                        href={item.href}
                        target={item.target}
                        onClick={(e) => {
                          if (item.href.startsWith("/#")) {
                            const id = item.href.replace("/#", "");
                            scrollToSection(e, id);
                          } else {
                            setIsMobileMenuOpen(false);
                          }
                        }}
                        className="block px-2 py-1 rounded-lg text-base text-muted hover:text-foreground transition-colors"
                      >
                        <span className="flex items-center justify-start gap-1.5 w-full">
                          {item.badge && (
                            <span
                              className={`cursor-pointer px-1 py-0.5 text-[10px] font-extrabold uppercase rounded leading-none select-none ${
                                item.badge === "SALE"
                                  ? "bg-green-700 dark:bg-green-300 text-background"
                                  : "bg-accent text-background"
                              }`}
                            >
                              {item.badge}
                            </span>
                          )}
                          <span className="flex items-center gap-2">
                            {item.label}
                            {item.id === "demo" && (
                              <ExternalLink className="w-4 h-4 text-muted/50" />
                            )}
                          </span>
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-4 space-y-3">
                <CheckoutLink
                  productId={process.env.NEXT_PUBLIC_CREEM_PRODUCT_ID_STARTER!}
                  ariaLabel="Get Lifetime Access for only $197"
                >
                  <span className="group relative flex items-center text-center justify-center w-full px-2 py-3 bg-accent text-background font-heading font-bold rounded-xl leading-none overflow-hidden shadow-lg shadow-accent/15 transition-all cursor-pointer">
                    <span className="relative z-10 cursor-pointer font-heading">
                      Get Lifetime Access for only $197 🔥
                    </span>
                    <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </span>
                </CheckoutLink>
              </div>

              {/* Social Networks Section */}
              <div className="mt-4 space-y-3">
                <p className="text-[10px] font-bold text-muted uppercase font-heading tracking-[0.2em] px-2">
                  Connect with Me
                </p>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                  {socialLinks.map((social) => (
                    <Link
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-col items-center justify-center gap-2 p-3 rounded-2xl bg-foreground/3 border border-border/50 hover:border-accent/50 hover:bg-accent/5 transition-all group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-foreground/3 flex items-center justify-center group-hover:bg-accent/10 transition-colors">
                        {social.iconType === "lucide" && social.icon ? (
                          (() => {
                            const Icon = social.icon!;
                            return (
                              <Icon className="w-4 h-4 text-muted group-hover:text-accent transition-colors" />
                            );
                          })()
                        ) : (
                          <span
                            className="w-4 h-4 bg-muted group-hover:bg-accent transition-colors"
                            style={{
                              maskImage: `url(https://cdn.simpleicons.org/${social.iconName})`,
                              maskRepeat: "no-repeat",
                              maskPosition: "center",
                              maskSize: "contain",
                              WebkitMaskImage: `url(https://cdn.simpleicons.org/${social.iconName})`,
                              WebkitMaskRepeat: "no-repeat",
                              WebkitMaskPosition: "center",
                              WebkitMaskSize: "contain",
                            }}
                          />
                        )}
                      </div>
                      <span className="text-[9px] font-bold text-muted font-heading uppercase tracking-wider group-hover:text-accent transition-colors text-center truncate w-full">
                        {social.name}
                      </span>
                    </Link>
                  ))}
                </div>
                <div className="flex items-center justify-between px-4 py-2 rounded-2xl bg-foreground/3 border border-border/50">
                  <div className="flex flex-col">
                    <span className="text-sm font-heading font-semibold text-foreground">
                      Theme (Light or Dark)
                    </span>
                    <span className="text-xs font-body text-muted">
                      Tap on the icon to switch theme.
                    </span>
                  </div>
                  <ThemeToggle />
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
