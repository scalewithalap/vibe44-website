# ⚡ Vibe44 — The Agent-Native AI SaaS Boilerplate

> **The 100% agent-native Next.js starter kit to launch your AI SaaS or Startup and hit your first revenue milestone faster.**

[Next.js 16.3](https://nextjs.org/) · [React 19](https://react.dev/) · [TypeScript 6](https://www.typescriptlang.org/) · [Tailwind CSS v4](https://tailwindcss.com/) · [MCP 1.30.0](https://modelcontextprotocol.io/) · [Fumadocs v16](https://fumadocs.vercel.app/)

---

## 📖 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [Architecture & Tech Stack](#-architecture--tech-stack)
- [Repository Structure](#-repository-structure)
- [Model Context Protocol (MCP) Server](#-model-context-protocol-mcp-server)
- [Knowledge Graph & System Topology](#-knowledge-graph--system-topology)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Available Scripts](#-available-scripts)
- [License & Credits](#-license--credits)

---

## 🌟 Overview

**Vibe44** is a production-grade, high-conversion landing platform and developer starter kit architected specifically for modern AI startups, Agent-as-a-Service (AaaS) platforms, and indie developers.

Built with **Next.js 16 App Router**, **React 19**, and **Tailwind CSS v4**, Vibe44 combines luxury dark-mode aesthetics, rich micro-animations, comprehensive MDX-powered documentation (Fumadocs), SEO-optimized technical blog, integrated payment pipelines, and a native **Model Context Protocol (MCP)** server.

---

## ✨ Key Features

- 🎨 **Luxury Glassmorphic Design System**: Custom gradient orbs, spotlight glow cards, magnetic buttons, custom cursor, smooth scrolling (Lenis), and theme switching (dark/light).
- 🤖 **Agent-Native Architecture**: Built-in MCP server (`vibe44-mcp`) and `/app/mcp` endpoints allowing AI agents (Claude Desktop, Cursor, Antigravity, Windsurf) to query docs, parse code structures, and run RAG lookups seamlessly.
- 📚 **Full Developer Documentation**: Powered by Fumadocs v16 & MDX with instant client-side full-text search, dynamic navigation trees, callouts, copy-to-clipboard code blocks, and dynamic breadcrumbs.
- 📝 **SEO-Engineered Technical Blog**: Pre-rendered, high-authority MDX blog with Table of Contents (TOC), reading-time estimators, social sharing, and automated sitemap generation.
- 💳 **Universal Payment & Webhook Pipeline**: Modular billing integration supporting Creem, Polar, Stripe, Lemon Squeezy, and Dodo Payments.
- 📬 **Newsletter & CRM Sync**: Real-time email capture with dual sync to **Resend Audiences** and **Notion Databases**.
- 🔒 **Enterprise-Grade Hardening**: Built-in sliding-window rate limiting, input schema validation via Zod, SSRF protection, strict security headers, and zero circular dependencies.

---

## 🛠 Architecture & Tech Stack

### Core Technologies

| Layer                    | Technologies                                                                                                                                                                     |
| :----------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Framework**            | [Next.js 16](https://nextjs.org/) (App Router, Server Actions, Dynamic Streaming)                                                                                                |
| **UI & Runtime**         | [React 19](https://react.dev/), [TypeScript](https://www.typescriptlang.org/)                                                                                                    |
| **Styling & FX**         | [Tailwind CSS v4](https://tailwindcss.com/), [Motion (Framer Motion v13)](https://motion.dev/), [Lucide React](https://lucide.dev/), [LobeHub Icons](https://icons.lobehub.com/) |
| **Smooth Motion**        | [Lenis](https://lenis.darkroom.engineering/) smooth scrolling with RAF normalization                                                                                             |
| **Content & Docs**       | [Fumadocs](https://fumadocs.vercel.app/) Core / UI / MDX, [Remark GFM](https://github.com/remarkjs/remark-gfm)                                                                   |
| **Validation**           | [Zod 4](https://zod.dev/) for robust runtime API schema validation                                                                                                               |
| **AI / Agent Protocols** | `@modelcontextprotocol/sdk` (Stdio & Streamable HTTP transports)                                                                                                                 |
| **Email & Delivery**     | [Resend](https://resend.com/) & [Notion API](https://developers.notion.com/)                                                                                                     |

---

## 📂 Repository Structure

```text
vibe44-landing/
├── app/                        # Next.js App Router
│   ├── api/                    # Backend API endpoints
│   │   ├── blog/               # Blog search & metadata API
│   │   ├── checkout/           # Checkout session initialization
│   │   ├── contact/            # Contact form submission handler
│   │   ├── docs/               # Documentation RAG search handler
│   │   ├── newsletter/         # Resend & Notion newsletter subscription
│   │   ├── partners/           # Partner program applications
│   │   └── webhook/            # Payment gateway webhook handlers
│   ├── blog/                   # Technical MDX blog & dynamic article routes
│   ├── docs/                   # Developer documentation powered by Fumadocs
│   ├── mcp/                    # Streamable HTTP MCP server route handler
│   ├── partner-program/        # Partner application portal
│   ├── thank-you/              # Post-purchase onboarding and confirmation
│   ├── globals.css             # Design tokens, keyframe animations & utilities
│   ├── layout.tsx              # Root HTML shell, fonts & global providers
│   ├── page.tsx                # Main high-conversion landing page
│   ├── robots.ts               # Automated search engine crawler directives
│   └── sitemap.ts              # Dynamic XML sitemap generator
├── components/                 # React UI component library
│   ├── blog/                   # Blog card, TOC, and pagination components
│   ├── layout/                 # Header, Footer, TopBar, ClientOverlays
│   ├── providers/              # Smooth scroll (Lenis) & theme providers
│   ├── sections/               # High-converting modular landing sections
│   │   ├── Hero.tsx            # Animated hero with typing demo & CTA
│   │   ├── Pain.tsx            # Founder pain-point comparison
│   │   ├── WhyVibe44.tsx       # Core architectural value proposition
│   │   ├── WhatItIs.tsx        # Interactive code/feature breakdown
│   │   ├── ROI.tsx             # Time & financial ROI metrics
│   │   ├── HowItWorks.tsx      # Step-by-step developer walkthrough
│   │   ├── Pricing.tsx         # Tiered pricing cards with billing switch
│   │   ├── Features.tsx        # Bento-grid feature showcase
│   │   ├── Comparison.tsx      # Feature comparison matrix vs alternatives
│   │   ├── FAQ.tsx             # Accordion-based FAQ section
│   │   └── Founder.tsx         # Founder signature note & story
│   └── ui/                     # Reusable design primitives (SpotlightCard, BorderGlow, etc.)
├── content/                    # MDX documentation library (Getting started, Architecture, AI, Security)
├── posts/                      # High-authority MDX blog posts
├── lib/                        # Server & client helpers
│   ├── blog/                   # MDX post loader, reading time, frontmatter parsers
│   ├── docs/                   # Fumadocs source configuration & doc indexing
│   ├── checkout-store.ts       # Secure checkout metadata validation & persistence
│   ├── github.ts               # GitHub API integration for stars & release stats
│   ├── mcp-server.ts           # Centralized MCP server logic for doc search & retrieval
│   ├── projectTreeData.ts      # Complete codebase taxonomy for interactive tree explorer
│   └── utils.ts                # Class merging helper (clsx + twMerge)
├── mcp/                        # Standalone TypeScript Model Context Protocol (MCP) server
│   ├── src/                    # MCP server source (Stdio & Streamable HTTP transports)
│   ├── package.json            # MCP server dependencies (@modelcontextprotocol/sdk v1.30.0)
│   └── tsconfig.json           # Isolated ESM build configuration
├── graphify-out/               # Knowledge Graph analysis & visualization artifacts
│   ├── graph.html              # Standalone interactive 2D/3D knowledge graph viewer
│   ├── graph.json              # Full node-edge GraphRAG topology database
│   └── GRAPH_REPORT.md         # Detailed community clustering & god node report
├── next.config.ts              # Next.js configuration (MDX plugins, headers, image hosts)
├── source.config.ts            # Fumadocs content collection schema definition
├── tsconfig.json               # Root TypeScript configuration
└── package.json                # Project dependencies and script declarations
```

---

## 🤖 Model Context Protocol (MCP) Server

Vibe44 comes with a built-in, production-ready **MCP Server** that exposes developer documentation and codebase architecture to AI coding assistants (Claude Desktop, Cursor, Antigravity, Windsurf).

### Exposed Tools & Resources

- **`search_docs`**: Fast semantic & keyword search across all `.mdx` documentation pages.
- **`list_categories`**: Returns structured navigation hierarchy and available doc modules.
- **`read_doc_page`**: Retrieves cleaned, token-efficient markdown for any specific doc topic.
- **`docs://all`**: Aggregated, RAG-ready documentation bundle.
- **`docs://page/{category}/{pageName}`**: Individual dynamic resource template.

### Running the MCP Server

```bash
# Navigate to the MCP package
cd mcp

# Build the TypeScript distribution
npm run build

# Mode 1: Stdio Transport (e.g. for Claude Desktop / Antigravity)
npm start

# Mode 2: Streamable HTTP / SSE Transport
PORT=3000 npm run start -- --sse
```

### Adding to Claude Desktop

Add this snippet to your `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "vibe44-docs": {
      "command": "node",
      "args": ["<PATH_TO_PROJECT>/mcp/dist/index.js"]
    }
  }
}
```

---

## 🕸 Knowledge Graph & System Topology

The project architecture has been fully extracted and clustered using **`graphify`**:

- **Topology**: **544 nodes**, **911 edges** mapped across **33 functional communities**.
- **Core Abstractions ("God Nodes")**: `BorderGlow`, `ShinyText`, `SpotlightCard`, `createMcpServer`, `ScrollReveal`, `Header`, `Footer`.
- **Modularity**: 0 circular import cycles detected across the entire codebase.
- **Visualization**: Open `graphify-out/graph.html` in any web browser to explore interactive visual relationships between UI components, API routes, and documentation nodes.

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: `v20.x` or higher (Node 22+ recommended)
- **Package Manager**: `npm`, `pnpm`, or `bun`

### Installation

1. **Clone the repository**:

   ```bash
   git clone https://github.com/scalewithalap/vibe44-website.git
   cd vibe44-website
   ```

2. **Install root dependencies**:

   ```bash
   npm install
   ```

3. **Install and build MCP server** (optional for local agent usage):

   ```bash
   cd mcp
   npm install
   npm run build
   cd ..
   ```

4. **Start the local development server**:
   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔑 Environment Variables

Create a `.env.local` file in the root directory:

```env
# General
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Resend Email Integration
RESEND_API_KEY=re_your_api_key_here
RESEND_AUDIENCE_ID=your_audience_id_here

# Notion CRM Integration
NOTION_API_KEY=secret_your_notion_key_here
NOTION_DATABASE_ID=your_database_id_here

# Payment & Billing (Creem / Stripe / Polar)
CREEM_API_KEY=your_creem_api_key
CREEM_WEBHOOK_SECRET=your_creem_webhook_secret

# Documentation Root Override (Optional)
CONTENT_DIR=./content
```

---

## 📜 Available Scripts

| Command         | Description                                                                     |
| :-------------- | :------------------------------------------------------------------------------ |
| `npm run dev`   | Starts the Next.js development server with Hot Module Replacement (HMR)         |
| `npm run build` | Compiles Fumadocs MDX content and creates an optimized Next.js production build |
| `npm run start` | Runs the Next.js production server                                              |
| `npm run lint`  | Runs ESLint to identify and fix code style & TypeScript errors                  |
| `npm run clean` | Cleans Next.js build cache and temporary artifacts                              |

---

## 🛡 License & Credits

- **Author**: Built with ❤️ by [Scale with Alap](https://scalewithalap.com) ([@alap](https://github.com/scalewithalap)).
- **License**: Custom Commercial License for Vibe44 Purchasers. All rights reserved.
