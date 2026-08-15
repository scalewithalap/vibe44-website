import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/checkout", "/api/webhook", "/payment-failed", "/thank-you"],
      },
      {
        userAgent: [
          "GPTBot",
          "ChatGPT-User",
          "ClaudeBot",
          "Claude-Web",
          "PerplexityBot",
          "Google-Extended",
          "Applebot-Extended",
          "CCBot",
        ],
        allow: ["/", "/docs", "/blog", "/llms.txt", "/llms-full.txt", "/mcp"],
      },
    ],
    sitemap: "https://vibe44.com/sitemap.xml",
    host: "https://vibe44.com",
  };
}
