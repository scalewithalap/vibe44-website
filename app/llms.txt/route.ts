import { blogSource } from "@/lib/blog/source";

export async function GET() {
  const blogPosts = blogSource
    .getPages()
    .map((page) => {
      return `- [${page.data.title}](${page.url}): ${page.data.excerpt || page.data.description || ""}`;
    })
    .join("\n");

  const content = `# Vibe44 - The 100% agent-native Next.js SaaS Boilerplate

> Vibe44 is a full-stack SaaS/AaaS boilerplate infra designed for solo builders, teams, and agencies to ship high-performance AI-powered products in a weekend.

## Details
- **Tech Stack**: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Motion (Framer Motion), Radix UI.
- **Database & Auth**: Supabase Auth (SSR, MFA, Row-Level Security), Drizzle ORM / PostgreSQL.
- **AI Integration**: AI Chat, RAG Pipelines, ElevenLabs Voice capabilities, Google GenAI SDK.
- **Universal Payment Adapter**: Switch between Stripe, Polar, Lemon Squeezy, Creem, and Dodo Payments via one environment variable.
- **Affiliate & Growth**: Built-in affiliate tracking (44% commission system), RBAC, Multi-Tenancy.
- **Developer Tools**: Public MCP Server (\`/mcp\`), Graphify visual code topology, 900+ test suite, OWASP security hardening.

## Links
- [Full Documentation](/llms-full.txt): Complete, concatenated, single-page markdown reference of all documentation files for deep LLM scanning and context injection.
- [MCP Server](https://vibe44.com/mcp): Live Model Context Protocol server. Connect your AI agent (Cursor, Claude Code, VS Code, Antigravity, etc.) to \`https://vibe44.com/mcp\` for real-time, programmatic access to the entire documentation library. Tools: \`search_docs\`, \`list_categories\`, \`read_doc_page\`.
- [MCP Setup Guide](/docs/mcp): Detailed setup instructions for every supported MCP client.
- [Getting Started](/docs/getting-started): Setup and installation instructions (Node 20+, Supabase schema setup, setup-wizard details).
- [Architecture & DB](/docs/architecture/architecture): Details on database models, layout styling standards, theme customizer details.
- [AI Readiness](/docs/ai/ai-agent-readiness): How to prepare your codebase for automated agent codegen, styling rules, Claude integration.
- [Partner Program](/partner-program): Join the 44% recurring lifetime commission affiliate program.
- [Contact Support](/contact): Inquiries and direct developer support.

## Blog Articles
${blogPosts || "- No articles published yet."}

---

## Pricing Tiers (One-Time Payment)

### 1. Starter License ($197)
Targeted at Solo Builders.
- Includes 1 Developer Seat and unlimited project deployments.
- Full source code ownership with a commercial use license.
- Lifetime updates, free upgrades, and access to the private Discord community.
- Standard email support for 6 months.

### 2. Growth License ($497)
Targeted at Teams (Best Seller).
- Includes up to 6 Developer Seats (~$83 per developer).
- Unlimited team and client projects.
- Full source code ownership and commercial use license.
- Lifetime updates, private Discord access, and priority email support for 9 months.
- Bonus: 30-minute onboarding consultation call.

### 3. Agency License ($997)
Targeted at Agencies (The Infinite Agency Launchpad).
- Includes up to 12 Developer Seats (~$83 per developer).
- Unlimited White-Label Client Projects (Ship under any brand).
- Full source code ownership and commercial use license.
- Lifetime updates, private Discord access, and priority email support for 12 months.
- Bonus: 30-minute onboarding consultation call and custom feature development (chargeable) on request.

### 4. Expert Consultation ($101)
- Private 45-minute 1-on-1 video call.
- Hands-on setup guidance, architecture planning, and tailored debugging.
`;

  return new Response(content, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=43200",
    },
  });
}
