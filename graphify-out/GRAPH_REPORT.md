# Graph Report - vibe44-landing  (2026-08-15)

## Corpus Check
- 196 files · ~120,000 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 544 nodes · 911 edges · 33 communities (24 shown, 9 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 15 edges (avg confidence: 0.56)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Landing Page Core Sections
- Blog & Marketing Content
- Documentation Sidebar & TOC
- Client Interaction & Overlays
- MDX Documentation Scanner
- Documentation MDX Actions
- Community 18
- Typing Animation & Mobile Helpers
- Security & Rate Limiting API
- Interactive Explorer & Tech Stack
- Global UI Overlays & Fonts
- Checkout & Webhook Pipeline
- Community 14
- Documentation Search Handler
- Content Indexer & Title Parser
- Community 20
- Community 21
- Notion & Resend Newsletter Integration
- Community 24
- Legal Pages & MDX Layouts
- Vibe44 MCP Server & Tools
- TypeScript Compiler Options
- External Packages & Dependencies
- Community 25
- Community 26
- Community 27
- Community 28
- ESLint & Tooling Configuration
- Next.js Types & Build Artifacts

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
- `cn()` --calls--> `ThemeToggle`  [EXTRACTED]
  lib/utils.ts → components/ui/ThemeToggle.tsx
- `POST()` --calls--> `createMcpServer()`  [EXTRACTED]
  app/mcp/route.ts → lib/mcp-server.ts
- `ThankYouPage()` --calls--> `isCheckoutCompleted()`  [EXTRACTED]
  app/thank-you/page.tsx → lib/checkout-store.ts
- `ThankYouPage()` --calls--> `getCheckoutMetadata()`  [EXTRACTED]
  app/thank-you/page.tsx → lib/checkout-store.ts

## Import Cycles
- None detected.

## Communities (33 total, 9 thin omitted)

### Community 0 - "Landing Page Core Sections"
Cohesion: 0.07
Nodes (43): PartnerApplicationModalProps, AnimateOpts, BorderGlowProps, ShinyTextProps, Features, Pain(), getPlaceholderForChannel(), PartnerApplicationModal() (+35 more)

### Community 1 - "Blog & Marketing Content"
Cohesion: 0.07
Nodes (32): ErrorProps, BlogIndexProps, BlogPost, SocialLink, LegalPageLayoutProps, ViewTransitionDocument, TooltipProps, BlogIndex() (+24 more)

### Community 12 - "Documentation Sidebar & TOC"
Cohesion: 0.20
Nodes (6): PageProps, BlogTOCProps, TOCItem, BlogTOC(), DocSidebarCTA(), dynamic

### Community 13 - "Client Interaction & Overlays"
Cohesion: 0.23
Nodes (7): IdleWindow, ClientOverlays(), useDeferredMount(), useFinePointer(), ExitIntent, ScrollProgress, StickyCtaBar

### Community 15 - "MDX Documentation Scanner"
Cohesion: 0.33
Nodes (9): DocPage, SearchMatch, cleanMdx(), getContentDir(), main(), registerDynamicResources(), scanDocs(), searchDocs() (+1 more)

### Community 17 - "Documentation MDX Actions"
Cohesion: 0.28
Nodes (5): DocPageActionsProps, getDeps(), Page(), DocPageActions(), sharedMdxComponents

### Community 23 - "Typing Animation & Mobile Helpers"
Cohesion: 0.67
Nodes (3): TypingAnimationProps, TypingAnimation(), useIsMobile()

### Community 3 - "Security & Rate Limiting API"
Cohesion: 0.11
Nodes (32): BlogPost, BlogSearchMatch, DocPage, FsModule, FsPromises, PathModule, SearchMatch, checkRateLimit() (+24 more)

### Community 7 - "Interactive Explorer & Tech Stack"
Cohesion: 0.09
Nodes (20): TechStackItem, InteractiveTreeProps, FileNode, FolderNode, TreeNode, Testimonial, Hero(), TechStack() (+12 more)

### Community 8 - "Global UI Overlays & Fonts"
Cohesion: 0.10
Nodes (13): IdleWindow, CountUpProps, DeferredGlobals(), SmoothScrollProvider(), ThemeProvider(), CountUp(), Preloader(), fontBody (+5 more)

### Community 9 - "Checkout & Webhook Pipeline"
Cohesion: 0.20
Nodes (14): ThankYouContentProps, CheckoutMetadata, ProductType, InviteResult, ThankYouPage(), ThankYouContent(), getCheckoutMetadata(), getStore() (+6 more)

### Community 16 - "Documentation Search Handler"
Cohesion: 0.31
Nodes (3): { GET: searchHandler }, docsLayoutOptions, docsSource

### Community 19 - "Content Indexer & Title Parser"
Cohesion: 0.67
Nodes (5): cleanMdx(), extractTitle(), GET(), getBlogPages(), getDocPages()

### Community 22 - "Notion & Resend Newsletter Integration"
Cohesion: 0.83
Nodes (3): addToNotion(), addToResendAudience(), POST()

### Community 5 - "Legal Pages & MDX Layouts"
Cohesion: 0.06
Nodes (9): LegalPageLayout(), metadata, metadata, metadata, metadata, extends, nextConfig, withMDX (+1 more)

### Community 10 - "Vibe44 MCP Server & Tools"
Cohesion: 0.11
Nodes (17): bin, vibe44-mcp, dependencies, @modelcontextprotocol/sdk, zod, description, main, name (+9 more)

### Community 11 - "TypeScript Compiler Options"
Cohesion: 0.14
Nodes (13): compilerOptions, declaration, esModuleInterop, forceConsistentCasingInFileNames, module, moduleResolution, outDir, rootDir (+5 more)

### Community 2 - "External Packages & Dependencies"
Cohesion: 0.04
Nodes (47): dependencies, autoprefixer, clsx, @creem_io/nextjs, fumadocs-core, fumadocs-mdx, fumadocs-ui, lenis (+39 more)

### Community 4 - "ESLint & Tooling Configuration"
Cohesion: 0.06
Nodes (36): devDependencies, @types/node, typescript, devDependencies, eslint, eslint-config-next, tailwindcss, @tailwindcss/postcss (+28 more)

### Community 6 - "Next.js Types & Build Artifacts"
Cohesion: 0.06
Nodes (30): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+22 more)

## Knowledge Gaps
- **166 isolated node(s):** `PartnerApplicationModalProps`, `AnimateOpts`, `BorderGlowProps`, `ShinyTextProps`, `ErrorProps` (+161 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `Legal Pages & MDX Layouts` to `Global UI Overlays & Fonts`, `Blog & Marketing Content`, `Documentation Sidebar & TOC`, `Community 20`?**
  _High betweenness centrality (0.084) - this node is a cross-community bridge._
- **Why does `dependencies` connect `External Packages & Dependencies` to `Vibe44 MCP Server & Tools`, `ESLint & Tooling Configuration`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **Why does `Github()` connect `Blog & Marketing Content` to `Checkout & Webhook Pipeline`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `BorderGlow()` (e.g. with `easeInCubic()` and `easeOutCubic()`) actually correct?**
  _`BorderGlow()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `PartnerApplicationModalProps`, `AnimateOpts`, `BorderGlowProps` to the rest of the system?**
  _166 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Landing Page Core Sections` be split into smaller, more focused modules?**
  _Cohesion score 0.07099099099099099 - nodes in this community are weakly interconnected._
- **Should `Blog & Marketing Content` be split into smaller, more focused modules?**
  _Cohesion score 0.07268170426065163 - nodes in this community are weakly interconnected._