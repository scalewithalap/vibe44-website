# Graph Report - vibe44-landing  (2026-08-15)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 543 nodes · 909 edges · 34 communities (25 shown, 9 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 15 edges (avg confidence: 0.56)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `67b8f72f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- app/page.tsx
- Header.tsx
- dependencies
- [slug]/page.tsx
- mcp-server.ts
- devDependencies
- next
- compilerOptions
- app/layout.tsx
- docs/layout.tsx
- checkout-store.ts
- mcp/package.json
- ClientOverlays.tsx
- compilerOptions
- index.ts
- InteractiveTree.tsx
- llms-full.txt/route.ts
- payment-failed/page.tsx
- contact/route.ts
- TypingAnimation.tsx
- newsletter/route.ts
- eslint.config.mjs
- postcss.config.mjs
- source.config.ts
- checkout/route.ts
- mdx-components.tsx
- [[...slug]]/page.tsx
- BlogShare.tsx
- sitemap.ts
- TestimonialMarquee.tsx

## God Nodes (most connected - your core abstractions)
1. `BorderGlow()` - 19 edges
2. `ShinyText()` - 17 edges
3. `SpotlightCard()` - 17 edges
4. `compilerOptions` - 16 edges
5. `createMcpServer()` - 12 edges
6. `compilerOptions` - 11 edges
7. `next` - 11 edges
8. `ScrollReveal()` - 9 edges
9. `Footer()` - 9 edges
10. `Header()` - 9 edges

## Surprising Connections (you probably didn't know these)
- `ThankYouContentProps` --references--> `ProductType`  [EXTRACTED]
  app/thank-you/ThankYouContent.tsx → lib/checkout-store.ts
- `ThemeToggle` --calls--> `cn()`  [EXTRACTED]
  components/ui/ThemeToggle.tsx → lib/utils.ts
- `ThankYouPage()` --calls--> `getCheckoutMetadata()`  [EXTRACTED]
  app/thank-you/page.tsx → lib/checkout-store.ts
- `ThankYouPage()` --calls--> `isCheckoutCompleted()`  [EXTRACTED]
  app/thank-you/page.tsx → lib/checkout-store.ts
- `POST` --calls--> `markCheckoutCompleted()`  [EXTRACTED]
  app/api/webhook/creem/route.ts → lib/checkout-store.ts

## Import Cycles
- None detected.

## Communities (34 total, 9 thin omitted)

### Community 0 - "app/page.tsx"
Cohesion: 0.07
Nodes (44): Comparison, FAQ, Features, FooterCta, HowItWorks, Pricing, ROI, WhatItIs (+36 more)

### Community 1 - "Header.tsx"
Cohesion: 0.06
Nodes (40): dynamic, metadata, metadata, ErrorProps, LogoMarquee, BlogIndex(), BlogIndexProps, BlogPost (+32 more)

### Community 2 - "dependencies"
Cohesion: 0.04
Nodes (47): autoprefixer, clsx, @creem_io/nextjs, fumadocs-core, fumadocs-mdx, fumadocs-ui, lenis, @lobehub/icons (+39 more)

### Community 3 - "[slug]/page.tsx"
Cohesion: 0.20
Nodes (6): dynamic, PageProps, BlogTOC(), BlogTOCProps, TOCItem, DocSidebarCTA()

### Community 4 - "mcp-server.ts"
Cohesion: 0.11
Nodes (32): checkRateLimit(), CORS_HEADERS, DELETE(), dynamic, g, GET(), getClientIp(), guardRateLimit() (+24 more)

### Community 5 - "devDependencies"
Cohesion: 0.06
Nodes (36): eslint, eslint-config-next, devDependencies, @types/node, typescript, devDependencies, eslint, eslint-config-next (+28 more)

### Community 6 - "next"
Cohesion: 0.06
Nodes (9): metadata, metadata, metadata, metadata, LegalPageLayout(), extends, nextConfig, withMDX (+1 more)

### Community 7 - "compilerOptions"
Cohesion: 0.06
Nodes (30): dom, dom.iterable, esnext, .next/dev/types/**/*.ts, next-env.d.ts, .next/types/**/*.ts, node_modules, ./.source/* (+22 more)

### Community 8 - "app/layout.tsx"
Cohesion: 0.10
Nodes (13): fontBody, fontHeading, metadata, CookieNotice, DeferredGlobals(), IdleWindow, NotebookLMBonus, ScrollToTop (+5 more)

### Community 9 - "docs/layout.tsx"
Cohesion: 0.31
Nodes (3): { GET: searchHandler }, docsLayoutOptions, docsSource

### Community 10 - "checkout-store.ts"
Cohesion: 0.20
Nodes (14): POST, dynamic, ThankYouPage(), ThankYouContent(), ThankYouContentProps, CheckoutMetadata, getCheckoutMetadata(), getStore() (+6 more)

### Community 11 - "mcp/package.json"
Cohesion: 0.11
Nodes (17): bin, vibe44-mcp, dependencies, @modelcontextprotocol/sdk, zod, description, zod, main (+9 more)

### Community 12 - "ClientOverlays.tsx"
Cohesion: 0.20
Nodes (7): ClientOverlays(), ExitIntent, IdleWindow, ScrollProgress, StickyCtaBar, useDeferredMount(), useFinePointer()

### Community 13 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, declaration, esModuleInterop, forceConsistentCasingInFileNames, module, moduleResolution, outDir, rootDir (+5 more)

### Community 14 - "index.ts"
Cohesion: 0.33
Nodes (9): cleanMdx(), DocPage, getContentDir(), main(), registerDynamicResources(), scanDocs(), searchDocs(), SearchMatch (+1 more)

### Community 15 - "InteractiveTree.tsx"
Cohesion: 0.33
Nodes (7): findFileByPath(), InteractiveTree(), InteractiveTreeProps, FileNode, FolderNode, PROJECT_TREE, TreeNode

### Community 16 - "llms-full.txt/route.ts"
Cohesion: 0.67
Nodes (5): cleanMdx(), extractTitle(), GET(), getBlogPages(), getDocPages()

### Community 18 - "contact/route.ts"
Cohesion: 0.83
Nodes (3): addToNotion(), addToResendAudience(), POST()

### Community 19 - "TypingAnimation.tsx"
Cohesion: 0.67
Nodes (3): TypingAnimation(), TypingAnimationProps, useIsMobile()

### Community 30 - "[[...slug]]/page.tsx"
Cohesion: 0.28
Nodes (5): getDeps(), Page(), DocPageActions(), DocPageActionsProps, sharedMdxComponents

### Community 33 - "TestimonialMarquee.tsx"
Cohesion: 0.33
Nodes (3): Testimonial, TestimonialMarquee, TESTIMONIALS

## Knowledge Gaps
- **166 isolated node(s):** `PartnerApplicationModalProps`, `AnimateOpts`, `BorderGlowProps`, `ShinyTextProps`, `ErrorProps` (+161 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `app/layout.tsx`, `Header.tsx`, `sitemap.ts`, `[slug]/page.tsx`?**
  _High betweenness centrality (0.085) - this node is a cross-community bridge._
- **Why does `dependencies` connect `dependencies` to `mcp/package.json`, `devDependencies`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **Why does `Github()` connect `Header.tsx` to `app/page.tsx`, `checkout-store.ts`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `BorderGlow()` (e.g. with `easeInCubic()` and `easeOutCubic()`) actually correct?**
  _`BorderGlow()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `PartnerApplicationModalProps`, `AnimateOpts`, `BorderGlowProps` to the rest of the system?**
  _166 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `app/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07263157894736842 - nodes in this community are weakly interconnected._
- **Should `Header.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0574400723654455 - nodes in this community are weakly interconnected._