import { createMcpServer } from "@/lib/mcp-server";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// ---------------------------------------------------------------------------
// Rate-limit configuration
// ---------------------------------------------------------------------------

const RATE_LIMIT_WINDOW_MS = 60_000; // 1 minute
const RATE_LIMIT_MAX_REQUESTS = 60; // per window per IP

const g = globalThis as unknown as {
  __mcpRateLimit?: Map<string, number[]>;
};
if (!g.__mcpRateLimit) {
  g.__mcpRateLimit = new Map();
}
const rateLimitStore = g.__mcpRateLimit;

// ---------------------------------------------------------------------------
// Response headers (CORS + Security)
// ---------------------------------------------------------------------------

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
  "Access-Control-Allow-Headers":
    "Content-Type, Accept, Mcp-Session-Id, MCP-Protocol-Version, Last-Event-ID",
  "Access-Control-Expose-Headers":
    "Mcp-Session-Id, Retry-After, X-RateLimit-Limit, X-RateLimit-Remaining, X-RateLimit-Reset",
};

const SECURITY_HEADERS: Record<string, string> = {
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
  "X-Content-Type-Options": "nosniff",
};

function mergedHeaders(extra?: Record<string, string>): Record<string, string> {
  return { ...CORS_HEADERS, ...SECURITY_HEADERS, ...extra };
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Standard JSON-RPC 2.0 error response */
function jsonRpcError(
  code: number,
  message: string,
  httpStatus: number,
  id: string | number | null = null,
) {
  return new Response(
    JSON.stringify({ jsonrpc: "2.0", error: { code, message }, id }),
    {
      status: httpStatus,
      headers: mergedHeaders({ "Content-Type": "application/json" }),
    },
  );
}

/** Extract client IP for rate-limiting */
function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? "unknown";
}

/** Sliding-window rate limiter */
function checkRateLimit(ip: string): {
  allowed: boolean;
  remaining: number;
  resetMs: number;
} {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;

  let timestamps = rateLimitStore.get(ip) ?? [];
  timestamps = timestamps.filter((t) => t > windowStart);

  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldestInWindow = timestamps[0];
    const resetMs = oldestInWindow + RATE_LIMIT_WINDOW_MS - now;
    rateLimitStore.set(ip, timestamps);
    return { allowed: false, remaining: 0, resetMs };
  }

  timestamps.push(now);
  rateLimitStore.set(ip, timestamps);
  return {
    allowed: true,
    remaining: RATE_LIMIT_MAX_REQUESTS - timestamps.length,
    resetMs: RATE_LIMIT_WINDOW_MS,
  };
}

/** Rate-limit headers */
function rateLimitHeaders(remaining: number): Record<string, string> {
  return {
    "X-RateLimit-Limit": String(RATE_LIMIT_MAX_REQUESTS),
    "X-RateLimit-Remaining": String(Math.max(0, remaining)),
    "X-RateLimit-Reset": String(
      Math.ceil((Date.now() + RATE_LIMIT_WINDOW_MS) / 1000),
    ),
  };
}

/** Rate-limit guard — returns a 429 response or null if allowed */
function guardRateLimit(request: Request): {
  blocked: Response | null;
  remaining: number;
} {
  const ip = getClientIp(request);
  const rl = checkRateLimit(ip);
  if (!rl.allowed) {
    return {
      blocked: new Response(
        JSON.stringify({
          jsonrpc: "2.0",
          error: {
            code: -32005,
            message: "Rate limit exceeded – try again later",
          },
          id: null,
        }),
        {
          status: 429,
          headers: mergedHeaders({
            "Content-Type": "application/json",
            "Retry-After": String(Math.ceil(rl.resetMs / 1000)),
            ...rateLimitHeaders(0),
          }),
        },
      ),
      remaining: 0,
    };
  }
  return { blocked: null, remaining: rl.remaining };
}

// ---------------------------------------------------------------------------
// Route handlers
// ---------------------------------------------------------------------------

/** CORS pre-flight */
export function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: mergedHeaders(),
  });
}

/**
 * POST – JSON-RPC messages (fully stateless)
 *
 * Each request creates a fresh McpServer + Transport pair. This is the
 * correct pattern for serverless (Vercel/Cloudflare) — no in-memory session
 * state is required and the SDK won't throw "already connected" errors.
 */
export async function POST(request: Request) {
  const { blocked, remaining } = guardRateLimit(request);
  if (blocked) return blocked;

  // Parse body first so we can return a clean JSON-RPC error on bad input
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonRpcError(-32700, "Parse error – invalid JSON", 400);
  }

  // Create a fresh server + transport for this single request
  const server = createMcpServer();
  const transport = new WebStandardStreamableHTTPServerTransport({
    sessionIdGenerator: undefined, // stateless — no session tracking
    enableJsonResponse: true,
  });

  try {
    await server.connect(transport);

    const response = await transport.handleRequest(request, {
      parsedBody: body,
    });

    // Merge our headers into the transport's response
    const headers = new Headers(response.headers);
    for (const [k, v] of Object.entries(
      mergedHeaders(rateLimitHeaders(remaining)),
    )) {
      headers.set(k, v);
    }

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  } catch (err) {
    console.error("[MCP] POST error:", err);
    return jsonRpcError(-32603, "Internal server error", 400);
  } finally {
    // Always clean up
    await transport.close().catch(() => {});
    await server.close().catch(() => {});
  }
}

/** GET – JSON server info for browsers / MCP inspectors, or method-not-allowed for SSE */
export async function GET(request: Request) {
  const accept = request.headers.get("accept") ?? "";

  // ── Browser visit — fancy landing page ──────────────────────────────────
  if (accept.includes("text/html")) {
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Vibe44 MCP Server</title>
  <meta name="description" content="Connect AI agents to Vibe44 developer documentation via the Model Context Protocol." />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --bg: #f8fafc; --fg: #1e293b; --muted: #64748b;
      --accent: #8f00ff; --accent-glow: rgba(143,0,255,0.15);
      --card-bg: rgba(255,255,255,0.85); --card-border: rgba(226,232,240,0.8);
      --code-bg: #f1f5f9; --code-fg: #334155;
      --badge-bg: rgba(143,0,255,0.08); --badge-fg: #7c3aed;
    }

    @media (prefers-color-scheme: dark) {
      :root {
        --bg: #0D121C; --fg: #ffffff; --muted: #94a3b8;
        --accent: #00e0ff; --accent-glow: rgba(0,224,255,0.12);
        --card-bg: rgba(15,20,30,0.7); --card-border: rgba(255,255,255,0.06);
        --code-bg: rgba(255,255,255,0.05); --code-fg: #e2e8f0;
        --badge-bg: rgba(0,224,255,0.1); --badge-fg: #22d3ee;
      }
    }

    body {
      font-family: 'Inter', system-ui, -apple-system, sans-serif;
      background: var(--bg); color: var(--fg);
      min-height: 100vh; display: flex; align-items: center; justify-content: center;
      padding: 24px; position: relative; overflow: hidden;
    }

    body::before {
      content: ''; position: absolute; inset: 0; z-index: 0;
      background-image:
        linear-gradient(var(--card-border) 1px, transparent 1px),
        linear-gradient(90deg, var(--card-border) 1px, transparent 1px);
      background-size: 60px 60px; opacity: 0.4;
    }

    body::after {
      content: ''; position: absolute; top: -120px; right: -80px;
      width: 400px; height: 400px; border-radius: 50%;
      background: radial-gradient(circle, var(--accent-glow) 0%, transparent 70%);
      z-index: 0; filter: blur(40px); animation: float 8s ease-in-out infinite;
    }

    @keyframes float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-20px); }
    }

    @keyframes fade-up {
      from { opacity: 0; transform: translateY(16px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .container {
      position: relative; z-index: 1; max-width: 560px; width: 100%;
      animation: fade-up 0.6s ease-out;
    }

    .card {
      background: var(--card-bg); border: 1px solid var(--card-border);
      border-radius: 20px; padding: 40px 36px;
      backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px);
      box-shadow: 0 4px 24px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04);
    }

    .icon-row { display: flex; align-items: center; gap: 12px; margin-bottom: 24px; }

    .pulse-dot {
      width: 10px; height: 10px; border-radius: 50%; background: #22c55e;
      box-shadow: 0 0 0 0 rgba(34,197,94,0.5);
      animation: pulse 2s ease-in-out infinite;
    }
    @keyframes pulse {
      0%, 100% { box-shadow: 0 0 0 0 rgba(34,197,94,0.4); }
      50% { box-shadow: 0 0 0 8px rgba(34,197,94,0); }
    }

    .badge {
      display: inline-flex; align-items: center; gap: 6px;
      background: var(--badge-bg); color: var(--badge-fg);
      font-size: 12px; font-weight: 600; letter-spacing: 0.04em;
      padding: 4px 12px; border-radius: 100px; text-transform: uppercase;
    }

    h1 {
      font-size: 28px; font-weight: 700; letter-spacing: -0.02em;
      line-height: 1.2; margin-bottom: 10px;
    }

    .accent { color: var(--accent); }

    .subtitle {
      color: var(--muted); font-size: 15px; line-height: 1.6; margin-bottom: 28px;
    }

    .endpoint-label {
      font-size: 11px; font-weight: 600; text-transform: uppercase;
      letter-spacing: 0.08em; color: var(--muted); margin-bottom: 8px;
    }

    .endpoint-box {
      background: var(--code-bg); border-radius: 10px; padding: 14px 16px;
      font-family: 'SF Mono', 'Fira Code', 'Consolas', monospace;
      font-size: 13px; color: var(--code-fg); word-break: break-all;
      border: 1px solid var(--card-border); margin-bottom: 28px;
      display: flex; align-items: center; justify-content: space-between; gap: 12px;
    }

    .copy-btn {
      background: none; border: 1px solid var(--card-border); border-radius: 6px;
      padding: 6px 8px; cursor: pointer; color: var(--muted); flex-shrink: 0;
      transition: all 0.2s ease;
    }
    .copy-btn:hover { color: var(--accent); border-color: var(--accent); }
    .copy-btn svg { width: 14px; height: 14px; }

    .features {
      display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 28px;
    }

    .feature {
      display: flex; align-items: center; gap: 8px;
      font-size: 13px; color: var(--muted); font-weight: 500;
    }
    .feature-dot {
      width: 6px; height: 6px; border-radius: 50%; background: var(--accent); flex-shrink: 0;
    }

    .divider { border: none; border-top: 1px solid var(--card-border); margin-bottom: 20px; }

    .footer {
      display: flex; align-items: center; justify-content: space-between;
      font-size: 13px; color: var(--muted);
    }

    .footer a {
      color: var(--accent); text-decoration: none; font-weight: 500;
      transition: opacity 0.2s;
    }
    .footer a:hover { opacity: 0.8; }
  </style>
</head>
<body>
  <div class="container">
    <div class="card">
      <div class="icon-row">
        <div class="pulse-dot"></div>
        <span class="badge">MCP Server · Online</span>
      </div>

      <h1>Vibe44 <span class="accent">MCP</span> Server</h1>
      <p class="subtitle">
        This endpoint speaks the
        <strong>Model Context Protocol</strong>. Connect any MCP-compatible
        AI agent to access Vibe44's developer documentation programmatically.
      </p>

      <div class="endpoint-label">Endpoint URL</div>
      <div class="endpoint-box">
        <span id="endpoint-url">${process.env.NEXT_PUBLIC_APP_URL || "https://vibe44.com"}/mcp</span>
        <button class="copy-btn" onclick="navigator.clipboard.writeText(document.getElementById('endpoint-url').textContent).then(()=>{this.innerHTML='✓';setTimeout(()=>{this.innerHTML='<svg viewBox=\\'0 0 24 24\\' fill=\\'none\\' stroke=\\'currentColor\\' stroke-width=\\'2\\'><rect x=\\'9\\' y=\\'9\\' width=\\'13\\' height=\\'13\\' rx=\\'2\\'/><path d=\\'M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1\\'/></svg>';},1500)})">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>
        </button>
      </div>

      <div class="features">
        <div class="feature"><div class="feature-dot"></div>Search docs</div>
        <div class="feature"><div class="feature-dot"></div>Read pages</div>
        <div class="feature"><div class="feature-dot"></div>List categories</div>
        <div class="feature"><div class="feature-dot"></div>Aggregated RAG</div>
        <div class="feature"><div class="feature-dot"></div>Blog posts</div>
        <div class="feature"><div class="feature-dot"></div>Search blog</div>
      </div>

      <hr class="divider" />

      <div class="footer">
        <span>Vibe44 &copy; ${new Date().getFullYear()}</span>
        <a href="/docs/mcp">Read the docs &rarr;</a>
      </div>
    </div>
  </div>
</body>
</html>`;

    return new Response(html, {
      status: 200,
      headers: mergedHeaders({ "Content-Type": "text/html; charset=utf-8" }),
    });
  }

  // ── Machine-readable JSON info (for MCP inspectors, curl, etc.) ─────────
  const info = {
    name: "vibe44-documentation-server",
    version: "1.0.0",
    transport: "streamable-http",
    endpoint: "/mcp",
    tools: [
      {
        name: "search_docs",
        description:
          "Search Vibe44 documentation for a specific term. Returns ranked hits with paths and snippets.",
      },
      {
        name: "list_categories",
        description:
          "Get the full navigation hierarchy of all documentation pages.",
      },
      {
        name: "read_doc_page",
        description:
          "Read a Vibe44 documentation page as clean markdown.",
      },
      {
        name: "list_blog_posts",
        description:
          "List all published blog posts with title, date, author, tags, and excerpt.",
      },
      {
        name: "search_blog_posts",
        description:
          "Search blog posts by keyword across title, content, description, and tags.",
      },
      {
        name: "read_blog_post",
        description:
          "Read the full markdown content of a blog post by its slug.",
      },
    ],
  };

  return new Response(JSON.stringify(info), {
    status: 200,
    headers: mergedHeaders({ "Content-Type": "application/json" }),
  });
}

/** DELETE – not supported in stateless mode */
export async function DELETE() {
  return jsonRpcError(
    -32601,
    "Session management is not supported. This server operates in stateless mode.",
    405,
  );
}
