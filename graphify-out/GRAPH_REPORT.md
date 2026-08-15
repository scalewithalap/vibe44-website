# Graph Report - vibe44-landing  (2026-08-16)

## Corpus Check
- 201 files · ~293,330 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 552 nodes · 915 edges · 33 communities (24 shown, 9 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 15 edges (avg confidence: 0.56)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Landing Page Core Sections
- Blog & Marketing Content
- External Packages & Dependencies
- Security & Rate Limiting API
- ESLint & Tooling Configuration
- Legal Pages & MDX Layouts
- Next.js Types & Build Artifacts
- Interactive Explorer & Tech Stack
- Global UI Overlays & Fonts
- Checkout & Webhook Pipeline
- Vibe44 MCP Server & Tools
- TypeScript Compiler Options
- Documentation Sidebar & TOC
- Client Interaction & Overlays
- Community 14
- MDX Documentation Scanner
- Documentation Search Handler
- Documentation MDX Actions
- Community 18
- Content Indexer & Title Parser
- Community 20
- Community 21
- Notion & Resend Newsletter Integration
- Typing Animation & Mobile Helpers
- Community 24
- Community 25
- Community 26
- Community 27
- Community 28

## God Nodes (most connected - your core abstractions)
1. `BorderGlow()` - 19 edges
2. `ShinyText()` - 17 edges
3. `SpotlightCard()` - 17 edges
4. `compilerOptions` - 16 edges
5. `next` - 12 edges
6. `createMcpServer()` - 12 edges
7. `compilerOptions` - 12 edges
8. `Footer()` - 9 edges
9. `Header()` - 9 edges
10. `TopBar()` - 9 edges

## Surprising Connections (you probably didn't know these)
- `POST` --calls--> `markCheckoutCompleted()`  [EXTRACTED]
  app/api/webhook/creem/route.ts → lib/checkout-store.ts
- `POST` --calls--> `inviteCollaborator()`  [EXTRACTED]
  app/api/webhook/creem/route.ts → lib/github.ts
- `POST()` --calls--> `createMcpServer()`  [EXTRACTED]
  app/mcp/route.ts → lib/mcp-server.ts
- `ThankYouContentProps` --references--> `ProductType`  [EXTRACTED]
  app/thank-you/ThankYouContent.tsx → lib/checkout-store.ts
- `ThankYouPage()` --calls--> `getCheckoutMetadata()`  [EXTRACTED]
  app/thank-you/page.tsx → lib/checkout-store.ts

## Import Cycles
- None detected.

## Communities (33 total, 9 thin omitted)

### Community 0 - "Landing Page Core Sections"
Cohesion: 0.07
Nodes (43): Comparison, FAQ, Features, FooterCta, HowItWorks, Pricing, ROI, WhatItIs (+35 more)

### Community 1 - "Blog & Marketing Content"
Cohesion: 0.06
Nodes (36): dynamic, metadata, metadata, ErrorProps, LogoMarquee, BlogIndex(), BlogIndexProps, BlogPost (+28 more)

### Community 2 - "External Packages & Dependencies"
Cohesion: 0.04
Nodes (49): autoprefixer, clsx, @creem_io/nextjs, fumadocs-core, fumadocs-mdx, fumadocs-ui, lenis, @lobehub/icons (+41 more)

### Community 3 - "Security & Rate Limiting API"
Cohesion: 0.06
Nodes (10): metadata, metadata, metadata, metadata, metadata, LegalPageLayout(), extends, nextConfig (+2 more)

### Community 4 - "ESLint & Tooling Configuration"
Cohesion: 0.11
Nodes (32): checkRateLimit(), CORS_HEADERS, DELETE(), dynamic, g, GET(), getClientIp(), guardRateLimit() (+24 more)

### Community 5 - "Legal Pages & MDX Layouts"
Cohesion: 0.06
Nodes (33): eslint, eslint-config-next, devDependencies, eslint, eslint-config-next, tailwindcss, @tailwindcss/postcss, @types/mdx (+25 more)

### Community 6 - "Next.js Types & Build Artifacts"
Cohesion: 0.06
Nodes (30): dom, dom.iterable, esnext, .next/dev/types/**/*.ts, next-env.d.ts, .next/types/**/*.ts, node_modules, ./.source/* (+22 more)

### Community 7 - "Interactive Explorer & Tech Stack"
Cohesion: 0.10
Nodes (13): fontBody, fontHeading, metadata, CookieNotice, DeferredGlobals(), IdleWindow, NotebookLMBonus, ScrollToTop (+5 more)

### Community 8 - "Global UI Overlays & Fonts"
Cohesion: 0.13
Nodes (14): Hero(), InteractiveTree, Testimonial, TestimonialMarquee, TESTIMONIALS, findFileByPath(), InteractiveTree(), InteractiveTreeProps (+6 more)

### Community 9 - "Checkout & Webhook Pipeline"
Cohesion: 0.09
Nodes (21): bin, vibe44-mcp, dependencies, @modelcontextprotocol/sdk, zod, description, devDependencies, @types/node (+13 more)

### Community 10 - "Vibe44 MCP Server & Tools"
Cohesion: 0.20
Nodes (14): POST, dynamic, ThankYouPage(), ThankYouContent(), ThankYouContentProps, CheckoutMetadata, getCheckoutMetadata(), getStore() (+6 more)

### Community 11 - "TypeScript Compiler Options"
Cohesion: 0.18
Nodes (9): ClientOverlays(), ExitIntent, IdleWindow, ScrollProgress, StickyCtaBar, useDeferredMount(), useFinePointer(), CheckoutLink() (+1 more)

### Community 12 - "Documentation Sidebar & TOC"
Cohesion: 0.12
Nodes (15): compilerOptions, declaration, esModuleInterop, forceConsistentCasingInFileNames, module, moduleResolution, outDir, rootDir (+7 more)

### Community 14 - "Community 14"
Cohesion: 0.25
Nodes (3): { GET: searchHandler }, docsLayoutOptions, docsSource

### Community 15 - "MDX Documentation Scanner"
Cohesion: 0.22
Nodes (5): dynamic, PageProps, BlogTOC(), BlogTOCProps, TOCItem

### Community 16 - "Documentation Search Handler"
Cohesion: 0.24
Nodes (6): getDeps(), Page(), DocPageActions(), DocPageActionsProps, DocSidebarCTA(), sharedMdxComponents

### Community 17 - "Documentation MDX Actions"
Cohesion: 0.33
Nodes (9): cleanMdx(), DocPage, getContentDir(), main(), registerDynamicResources(), scanDocs(), searchDocs(), SearchMatch (+1 more)

### Community 19 - "Content Indexer & Title Parser"
Cohesion: 0.67
Nodes (5): cleanMdx(), extractTitle(), GET(), getBlogPages(), getDocPages()

### Community 21 - "Community 21"
Cohesion: 0.83
Nodes (3): addToNotion(), addToResendAudience(), POST()

### Community 23 - "Typing Animation & Mobile Helpers"
Cohesion: 0.67
Nodes (3): TypingAnimation(), TypingAnimationProps, useIsMobile()

## Knowledge Gaps
- **174 isolated node(s):** `extends`, `GET`, `{ GET: searchHandler }`, `resend`, `dynamic` (+169 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `Security & Rate Limiting API` to `Blog & Marketing Content`, `Interactive Explorer & Tech Stack`, `Community 14`, `MDX Documentation Scanner`?**
  _High betweenness centrality (0.088) - this node is a cross-community bridge._
- **Why does `Github()` connect `Blog & Marketing Content` to `Landing Page Core Sections`, `Vibe44 MCP Server & Tools`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Why does `dependencies` connect `External Packages & Dependencies` to `Legal Pages & MDX Layouts`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `BorderGlow()` (e.g. with `easeInCubic()` and `easeOutCubic()`) actually correct?**
  _`BorderGlow()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `extends`, `GET`, `{ GET: searchHandler }` to the rest of the system?**
  _174 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Landing Page Core Sections` be split into smaller, more focused modules?**
  _Cohesion score 0.07263157894736842 - nodes in this community are weakly interconnected._
- **Should `Blog & Marketing Content` be split into smaller, more focused modules?**
  _Cohesion score 0.062146892655367235 - nodes in this community are weakly interconnected._