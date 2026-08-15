import fs from "fs/promises";
import path from "path";

// Helper to strip MDX frontmatter and other components
function cleanMdx(content: string): string {
  // Strip frontmatter (between --- and ---)
  let cleaned = content.replace(/^---[\s\S]*?---\n*/, "");

  // Replace Fumadocs specific tags like <Callout ...> or </Callout> with clean markdown
  cleaned = cleaned.replace(/<Callout[^>]*>/gi, "\n> [!NOTE]\n>");
  cleaned = cleaned.replace(/<\/Callout>/gi, "\n");

  return cleaned.trim();
}

// Extract title from MDX frontmatter
function extractTitle(content: string): string {
  const match = content.match(/^---\s*\n([\s\S]*?)\n---/);
  if (!match) return "Untitled";
  const titleMatch = match[1].match(/^title:\s*(.+)$/m);
  if (!titleMatch) return "Untitled";
  // Strip surrounding quotes if present
  return titleMatch[1].replace(/^["']|["']$/g, "").trim();
}

async function getBlogPages(): Promise<string> {
  const blogDir = path.join(process.cwd(), "posts");
  let aggregatedMarkdown = "\n\n# SECTION: Vibe44 Blog\n\n";

  try {
    const files = await fs.readdir(blogDir);
    const mdxFiles = files.filter((f) => f.endsWith(".mdx")).sort();

    for (const file of mdxFiles) {
      try {
        const filePath = path.join(blogDir, file);
        const content = await fs.readFile(filePath, "utf-8");
        const title = extractTitle(content);
        aggregatedMarkdown += `\n## Blog > ${title}\n\n${cleanMdx(content)}\n\n`;
      } catch (err) {
        console.error(`Error reading blog page ${file}:`, err);
      }
    }
  } catch (err) {
    console.error("Error reading blog directory:", err);
  }

  return aggregatedMarkdown;
}

async function getDocPages(): Promise<string> {
  const contentDir = path.join(process.cwd(), "content");
  let aggregatedMarkdown = "";

  try {
    // Read the root meta.json to respect ordering
    const rootMetaPath = path.join(contentDir, "meta.json");
    const rootMetaContent = await fs.readFile(rootMetaPath, "utf-8");
    const { pages } = JSON.parse(rootMetaContent) as { pages: string[] };

    for (const pageName of pages) {
      const mdxPath = path.join(contentDir, `${pageName}.mdx`);
      const dirPath = path.join(contentDir, pageName);

      // Check if it's a root-level MDX file
      try {
        const fileStat = await fs.stat(mdxPath);
        if (fileStat.isFile()) {
          const content = await fs.readFile(mdxPath, "utf-8");
          const title = pageName.charAt(0).toUpperCase() + pageName.slice(1);
          aggregatedMarkdown += `\n\n# ${title}\n\n${cleanMdx(content)}\n\n---\n`;
          continue;
        }
      } catch {
        // Not a root file, check if it's a directory
      }

      // Check if it's a directory with a meta.json
      try {
        const dirStat = await fs.stat(dirPath);
        if (dirStat.isDirectory()) {
          const subMetaPath = path.join(dirPath, "meta.json");
          const subMetaContent = await fs.readFile(subMetaPath, "utf-8");
          const { title: dirTitle, pages: subPages } = JSON.parse(
            subMetaContent,
          ) as {
            title: string;
            pages: string[];
          };

          aggregatedMarkdown += `\n\n# SECTION: ${dirTitle}\n\n`;

          for (const subPageName of subPages) {
            const subPagePath = path.join(dirPath, `${subPageName}.mdx`);
            try {
              const content = await fs.readFile(subPagePath, "utf-8");
              const subTitle = subPageName
                .split("-")
                .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                .join(" ");

              aggregatedMarkdown += `\n## ${dirTitle} > ${subTitle}\n\n${cleanMdx(content)}\n\n`;
            } catch (err) {
              console.error(`Error reading doc page ${subPagePath}:`, err);
            }
          }
          aggregatedMarkdown += `\n---\n`;
        }
      } catch (err) {
        console.error(`Error processing path ${dirPath}:`, err);
      }
    }
  } catch (err) {
    console.error("Error generating aggregated docs:", err);
    return "Error generating aggregated documentation.";
  }

  return aggregatedMarkdown;
}

export async function GET() {
  const intro = `# Vibe44 - Aggregated Full Documentation for AI Agents & LLMs

> Vibe44 is the 100% agent-native Next.js SaaS Boilerplate. 
> This document aggregates the entire developer documentation to enable immediate RAG ingestion, code generation, and setup synthesis.

## Public MCP Server (Live)

Vibe44 provides a **live Model Context Protocol (MCP) server** that AI agents can connect to for real-time, programmatic access to the entire developer documentation.

- **Endpoint**: \`https://vibe44.com/mcp\`
- **Transport**: Streamable HTTP (stateless, no session tracking)
- **Rate Limit**: 60 requests per minute per IP

### Available MCP Tools

| Tool | Description |
|------|-------------|
| \`search_docs\` | Search documentation for a specific term or pattern. Returns ranked hits with paths and snippets. |
| \`list_categories\` | Get the full structured navigation hierarchy of all documentation pages. |
| \`read_doc_page\` | Read any documentation page as clean markdown by its relative path (e.g. \`architecture/payments\`). |

### Quick Configuration

To connect your MCP client, add the following to your configuration:

\`\`\`json
{
  "mcpServers": {
    "vibe44": {
      "url": "https://vibe44.com/mcp"
    }
  }
}
\`\`\`

Supported clients include: Cursor, Claude Code, VS Code, Antigravity, Gemini CLI, Windsurf, TRAE, Cline, Claude Desktop, Zed, JetBrains IDEs, and Codex.

For full setup instructions per client, see: https://vibe44.com/docs/mcp

---
`;

  const docContent = await getDocPages();
  const blogContent = await getBlogPages();
  const fullContent = `${intro}${docContent}${blogContent}`;

  return new Response(fullContent, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=43200",
    },
  });
}
