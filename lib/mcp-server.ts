import {
  McpServer,
  ResourceTemplate,
} from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

// ---------------------------------------------------------------------------
// Lazy Node.js built-in loaders
//
// Dynamic import() with turbopackIgnore prevents Turbopack's NFT static
// analyser from tracing the filesystem operations in this file. At runtime
// Node.js resolves the built-ins natively.
// ---------------------------------------------------------------------------

type FsPromises = typeof import("fs/promises");
type FsModule = typeof import("fs");
type PathModule = typeof import("path");

let _fp: FsPromises | undefined;
let _fs: FsModule | undefined;
let _path: PathModule | undefined;

async function nodeDeps() {
  if (_fp && _fs && _path) return { fp: _fp, fs: _fs, path: _path };
  const [fp, fs, p] = await Promise.all([
    import(/* turbopackIgnore: true */ "fs/promises"),
    import(/* turbopackIgnore: true */ "fs"),
    import(/* turbopackIgnore: true */ "path"),
  ]);
  _fp = fp;
  _fs = fs;
  _path = p;
  return { fp, fs, path: p };
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Strip MDX frontmatter and Fumadocs-specific components. */
function cleanMdx(content: string): string {
  let cleaned = content.replace(/^---[\s\S]*?---\n*/, "");
  cleaned = cleaned.replace(/<Callout[^>]*>/gi, "\n> [!NOTE]\n>");
  cleaned = cleaned.replace(/<\/Callout>/gi, "\n");
  return cleaned.trim();
}

/** Parse YAML frontmatter from MDX content. */
function parseFrontmatter(
  content: string,
): Record<string, string | string[]> {
  const match = content.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return {};
  const fm: Record<string, string | string[]> = {};
  for (const line of match[1].split("\n")) {
    const colonIdx = line.indexOf(":");
    if (colonIdx === -1) continue;
    const key = line.slice(0, colonIdx).trim();
    let value = line.slice(colonIdx + 1).trim();
    // Remove surrounding quotes
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    // Parse array syntax: ["a", "b"]
    if (value.startsWith("[") && value.endsWith("]")) {
      fm[key] = value
        .slice(1, -1)
        .split(",")
        .map((v) => v.trim().replace(/^["']|["']$/g, ""));
    } else {
      fm[key] = value;
    }
  }
  return fm;
}

/** Resolve the `content/` directory relative to the project root. */
async function getContentDir(): Promise<string> {
  const { path, fs } = await nodeDeps();
  if (process.env.CONTENT_DIR) {
    return path.resolve(process.env.CONTENT_DIR);
  }
  const cwd = process.cwd();
  const rootPath = path.join(cwd, "content");
  const siblingPath = path.resolve(cwd, "..", "content");
  const distPath = path.resolve(cwd, "..", "..", "content");

  if (fs.existsSync(rootPath)) return rootPath;
  if (fs.existsSync(siblingPath)) return siblingPath;
  if (fs.existsSync(distPath)) return distPath;
  return rootPath;
}

/** Resolve the `posts/` directory relative to the project root. */
async function getPostsDir(): Promise<string> {
  const { path, fs } = await nodeDeps();
  if (process.env.POSTS_DIR) {
    return path.resolve(process.env.POSTS_DIR);
  }
  const cwd = process.cwd();
  const rootPath = path.join(cwd, "posts");
  const siblingPath = path.resolve(cwd, "..", "posts");
  const distPath = path.resolve(cwd, "..", "..", "posts");

  if (fs.existsSync(rootPath)) return rootPath;
  if (fs.existsSync(siblingPath)) return siblingPath;
  if (fs.existsSync(distPath)) return distPath;
  return rootPath;
}

// ---------------------------------------------------------------------------
// Document scanning
// ---------------------------------------------------------------------------

interface DocPage {
  uri: string;
  path: string;
  filePath: string;
  title: string;
  section?: string;
}

async function scanDocs(): Promise<DocPage[]> {
  const { fp, fs, path } = await nodeDeps();
  const contentDir = await getContentDir();
  const pagesList: DocPage[] = [];

  try {
    const rootMetaPath = path.join(contentDir, "meta.json");
    if (!fs.existsSync(rootMetaPath)) return pagesList;

    const rootMetaContent = await fp.readFile(rootMetaPath, "utf-8");
    const { pages } = JSON.parse(rootMetaContent) as { pages: string[] };

    for (const pageName of pages) {
      const mdxPath = path.join(contentDir, `${pageName}.mdx`);
      const dirPath = path.join(contentDir, pageName);

      if (fs.existsSync(mdxPath)) {
        const title = pageName.charAt(0).toUpperCase() + pageName.slice(1);
        pagesList.push({
          uri: `docs://${pageName}`,
          path: pageName,
          filePath: mdxPath,
          title,
        });
        continue;
      }

      if (fs.existsSync(dirPath)) {
        const subMetaPath = path.join(dirPath, "meta.json");
        if (fs.existsSync(subMetaPath)) {
          const subMetaContent = await fp.readFile(subMetaPath, "utf-8");
          const { title: dirTitle, pages: subPages } = JSON.parse(
            subMetaContent,
          ) as { title: string; pages: string[] };

          for (const subPageName of subPages) {
            const subPagePath = path.join(dirPath, `${subPageName}.mdx`);
            if (fs.existsSync(subPagePath)) {
              const subTitle = subPageName
                .split("-")
                .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                .join(" ");

              pagesList.push({
                uri: `docs://${pageName}/${subPageName}`,
                path: `${pageName}/${subPageName}`,
                filePath: subPagePath,
                title: subTitle,
                section: dirTitle,
              });
            }
          }
        }
      }
    }
  } catch (err) {
    console.error("Error scanning docs:", err);
  }
  return pagesList;
}

// ---------------------------------------------------------------------------
// Blog post scanning
// ---------------------------------------------------------------------------

interface BlogPost {
  slug: string;
  filePath: string;
  title: string;
  description: string;
  author: string;
  date: string;
  excerpt: string;
  category: string;
  tags: string[];
}

async function scanPosts(): Promise<BlogPost[]> {
  const { fp, fs, path } = await nodeDeps();
  const postsDir = await getPostsDir();
  const postsList: BlogPost[] = [];
  const todayStr = new Date().toLocaleDateString("sv");

  try {
    if (!fs.existsSync(postsDir)) return postsList;

    const files = await fp.readdir(postsDir);
    for (const file of files) {
      if (!file.endsWith(".mdx")) continue;
      const filePath = path.join(postsDir, file);
      const content = await fp.readFile(filePath, "utf-8");
      const fm = parseFrontmatter(content);
      const date = (fm.date as string) || "";
      if (date && date > todayStr) continue;

      const slug = file.replace(/\.mdx$/, "");

      postsList.push({
        slug,
        filePath,
        title: (fm.title as string) || slug,
        description: (fm.description as string) || "",
        author: (fm.author as string) || "",
        date,
        excerpt: (fm.excerpt as string) || "",
        category: (fm.category as string) || "",
        tags: Array.isArray(fm.tags) ? fm.tags : [],
      });
    }

    // Sort by date descending (newest first)
    postsList.sort((a, b) => (b.date > a.date ? 1 : -1));
  } catch (err) {
    console.error("Error scanning posts:", err);
  }
  return postsList;
}

// ---------------------------------------------------------------------------
// Document search
// ---------------------------------------------------------------------------

interface SearchMatch {
  path: string;
  title: string;
  section?: string;
  snippet: string;
}

async function searchDocs(query: string): Promise<SearchMatch[]> {
  const { fp } = await nodeDeps();
  const pages = await scanDocs();
  const results: SearchMatch[] = [];
  const lowerQuery = query.toLowerCase();

  for (const page of pages) {
    try {
      const content = await fp.readFile(page.filePath, "utf-8");
      const cleaned = cleanMdx(content);

      if (
        cleaned.toLowerCase().includes(lowerQuery) ||
        page.title.toLowerCase().includes(lowerQuery) ||
        (page.section && page.section.toLowerCase().includes(lowerQuery))
      ) {
        let snippet = "";
        const index = cleaned.toLowerCase().indexOf(lowerQuery);
        if (index !== -1) {
          const start = Math.max(0, index - 100);
          const end = Math.min(cleaned.length, index + lowerQuery.length + 100);
          snippet =
            (start > 0 ? "..." : "") +
            cleaned.substring(start, end).replace(/\s+/g, " ") +
            (end < cleaned.length ? "..." : "");
        } else {
          snippet =
            cleaned.substring(0, 150).replace(/\s+/g, " ") +
            (cleaned.length > 150 ? "..." : "");
        }

        results.push({
          path: page.path,
          title: page.title,
          section: page.section,
          snippet,
        });
      }
    } catch (err) {
      console.error(`Error reading for search in ${page.filePath}:`, err);
    }
  }
  return results;
}

// ---------------------------------------------------------------------------
// Blog search
// ---------------------------------------------------------------------------

interface BlogSearchMatch {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  snippet: string;
}

async function searchPosts(query: string): Promise<BlogSearchMatch[]> {
  const { fp } = await nodeDeps();
  const posts = await scanPosts();
  const results: BlogSearchMatch[] = [];
  const lowerQuery = query.toLowerCase();

  for (const post of posts) {
    try {
      const content = await fp.readFile(post.filePath, "utf-8");
      const cleaned = cleanMdx(content);

      if (
        cleaned.toLowerCase().includes(lowerQuery) ||
        post.title.toLowerCase().includes(lowerQuery) ||
        post.description.toLowerCase().includes(lowerQuery) ||
        post.category.toLowerCase().includes(lowerQuery) ||
        post.tags.some((t) => t.toLowerCase().includes(lowerQuery))
      ) {
        let snippet = "";
        const index = cleaned.toLowerCase().indexOf(lowerQuery);
        if (index !== -1) {
          const start = Math.max(0, index - 100);
          const end = Math.min(cleaned.length, index + lowerQuery.length + 100);
          snippet =
            (start > 0 ? "..." : "") +
            cleaned.substring(start, end).replace(/\s+/g, " ") +
            (end < cleaned.length ? "..." : "");
        } else {
          snippet =
            cleaned.substring(0, 150).replace(/\s+/g, " ") +
            (cleaned.length > 150 ? "..." : "");
        }

        results.push({
          slug: post.slug,
          title: post.title,
          date: post.date,
          tags: post.tags,
          snippet,
        });
      }
    } catch (err) {
      console.error(`Error reading post ${post.filePath}:`, err);
    }
  }
  return results;
}

// ---------------------------------------------------------------------------
// Server factory — creates a fresh McpServer per request (stateless mode)
// ---------------------------------------------------------------------------

export function createMcpServer(): McpServer {
  const server = new McpServer({
    name: "vibe44-mcp",
    version: "1.0.0",
  });

  // ── Aggregated documentation resource ──────────────────────────────────
  server.registerResource(
    "Aggregated Documentation",
    "docs://all",
    {
      description:
        "The entire, aggregated Vibe44 developer documentation (RAG-ready)",
    },
    async (uri: URL) => {
      const { fp } = await nodeDeps();
      const pages = await scanDocs();
      let aggregatedMarkdown = `# Vibe44 Documentation (Aggregated)\n\n`;
      for (const page of pages) {
        try {
          const content = await fp.readFile(page.filePath, "utf-8");
          aggregatedMarkdown += `\n\n# ${page.section ? page.section + " > " : ""}${page.title}\n\n${cleanMdx(content)}\n\n---\n`;
        } catch (err) {
          console.error(`Error aggregating page ${page.filePath}:`, err);
        }
      }
      return {
        contents: [
          {
            uri: uri.href,
            mimeType: "text/markdown" as const,
            text: aggregatedMarkdown,
          },
        ],
      };
    },
  );

  // ── Dynamic resource templates ─────────────────────────────────────────
  server.registerResource(
    "Documentation Page",
    new ResourceTemplate("docs://page/{category}/{pageName}", {
      list: async () => {
        const pages = await scanDocs();
        return {
          resources: pages
            .filter((p) => p.section) // only sub-category pages
            .map((p) => ({
              uri: `docs://page/${p.path}`,
              name: `${p.section} > ${p.title}`,
            })),
        };
      },
    }),
    { description: "A single documentation page under a subcategory" },
    async (uri: URL, variables: Record<string, string | string[]>) => {
      const { fp, fs, path } = await nodeDeps();
      const category = variables.category;
      const pageName = variables.pageName;
      if (typeof category !== "string" || typeof pageName !== "string") {
        throw new Error("Invalid parameters");
      }
      const contentDir = await getContentDir();
      const filePath = path.join(contentDir, category, `${pageName}.mdx`);
      if (!fs.existsSync(filePath)) {
        throw new Error(`Document page not found: ${category}/${pageName}`);
      }
      const rawContent = await fp.readFile(filePath, "utf-8");
      return {
        contents: [
          {
            uri: uri.href,
            mimeType: "text/markdown" as const,
            text: cleanMdx(rawContent),
          },
        ],
      };
    },
  );

  server.registerResource(
    "Root Documentation Page",
    new ResourceTemplate("docs://page/{pageName}", {
      list: async () => {
        const pages = await scanDocs();
        return {
          resources: pages
            .filter((p) => !p.section) // only root-level pages
            .map((p) => ({
              uri: `docs://page/${p.path}`,
              name: p.title,
            })),
        };
      },
    }),
    { description: "A root level documentation page" },
    async (uri: URL, variables: Record<string, string | string[]>) => {
      const { fp, fs, path } = await nodeDeps();
      const pageName = variables.pageName;
      if (typeof pageName !== "string") {
        throw new Error("Invalid parameters");
      }
      const contentDir = await getContentDir();
      const filePath = path.join(contentDir, `${pageName}.mdx`);
      if (!fs.existsSync(filePath)) {
        throw new Error(`Document page not found: ${pageName}`);
      }
      const rawContent = await fp.readFile(filePath, "utf-8");
      return {
        contents: [
          {
            uri: uri.href,
            mimeType: "text/markdown" as const,
            text: cleanMdx(rawContent),
          },
        ],
      };
    },
  );

  // ── Tools ──────────────────────────────────────────────────────────────
  server.registerTool(
    "search_docs",
    {
      description:
        "Search the developer documentation for a specific term or match",
      inputSchema: {
        query: z.string().describe("Search term or pattern to look for"),
      },
    },
    async ({ query }) => {
      const matches = await searchDocs(query);
      return {
        content: [
          { type: "text" as const, text: JSON.stringify(matches, null, 2) },
        ],
      };
    },
  );

  server.registerTool(
    "list_categories",
    {
      description:
        "Get the structured navigation hierarchy of the documentation pages",
      inputSchema: {},
    },
    async () => {
      const pages = await scanDocs();
      const tree: Record<string, string[]> = {};
      for (const p of pages) {
        const key = p.section || "Root";
        if (!tree[key]) tree[key] = [];
        tree[key].push(p.path);
      }
      return {
        content: [
          { type: "text" as const, text: JSON.stringify(tree, null, 2) },
        ],
      };
    },
  );

  server.registerTool(
    "read_doc_page",
    {
      description:
        "Retrieve the clean markdown content of a specific documentation page by its relative path",
      inputSchema: {
        pagePath: z
          .string()
          .describe(
            "Relative path under content/ folder (e.g., 'introduction/why-vibe44' or 'index')",
          ),
      },
    },
    async ({ pagePath }: { pagePath: string }) => {
      const { fp, fs, path } = await nodeDeps();
      const contentDir = await getContentDir();
      const cleanPath = pagePath.replace(/\.mdx?$/, "");
      const filePath = path.join(contentDir, `${cleanPath}.mdx`);

      if (!fs.existsSync(filePath)) {
        throw new Error(`Document page not found: ${pagePath}`);
      }

      const rawContent = await fp.readFile(filePath, "utf-8");
      return {
        content: [{ type: "text" as const, text: cleanMdx(rawContent) }],
      };
    },
  );

  // ── Blog post resources ──────────────────────────────────────────────────
  server.registerResource(
    "Aggregated Blog Posts",
    "blog://all",
    {
      description:
        "All published Vibe44 blog posts aggregated into a single markdown document",
    },
    async (uri: URL) => {
      const { fp } = await nodeDeps();
      const posts = await scanPosts();
      let aggregated = `# Vibe44 Blog Posts (Aggregated)\n\n`;
      for (const post of posts) {
        try {
          const content = await fp.readFile(post.filePath, "utf-8");
          aggregated += `\n\n# ${post.title}\n`;
          aggregated += `**Date:** ${post.date} | **Author:** ${post.author} | **Tags:** ${post.tags.join(", ")}\n\n`;
          aggregated += `${cleanMdx(content)}\n\n---\n`;
        } catch (err) {
          console.error(`Error aggregating post ${post.filePath}:`, err);
        }
      }
      return {
        contents: [
          {
            uri: uri.href,
            mimeType: "text/markdown" as const,
            text: aggregated,
          },
        ],
      };
    },
  );

  server.registerResource(
    "Blog Post",
    new ResourceTemplate("blog://post/{slug}", {
      list: async () => {
        const posts = await scanPosts();
        return {
          resources: posts.map((p) => ({
            uri: `blog://post/${p.slug}`,
            name: `${p.title} (${p.date})`,
          })),
        };
      },
    }),
    { description: "A single blog post by slug" },
    async (uri: URL, variables: Record<string, string | string[]>) => {
      const { fp, fs, path } = await nodeDeps();
      const slug = variables.slug;
      if (typeof slug !== "string") {
        throw new Error("Invalid parameters");
      }
      const postsDir = await getPostsDir();
      const filePath = path.join(postsDir, `${slug}.mdx`);
      if (!fs.existsSync(filePath)) {
        throw new Error(`Blog post not found: ${slug}`);
      }
      const rawContent = await fp.readFile(filePath, "utf-8");
      const fm = parseFrontmatter(rawContent);
      const header = `# ${fm.title || slug}\n**Date:** ${fm.date || ""} | **Author:** ${fm.author || ""} | **Tags:** ${Array.isArray(fm.tags) ? fm.tags.join(", ") : ""}\n\n`;
      return {
        contents: [
          {
            uri: uri.href,
            mimeType: "text/markdown" as const,
            text: header + cleanMdx(rawContent),
          },
        ],
      };
    },
  );

  // ── Blog tools ──────────────────────────────────────────────────────────
  server.registerTool(
    "list_blog_posts",
    {
      description:
        "List all published blog posts with title, date, author, tags, and excerpt",
      inputSchema: {},
    },
    async () => {
      const posts = await scanPosts();
      const listing = posts.map((p) => ({
        slug: p.slug,
        title: p.title,
        date: p.date,
        author: p.author,
        category: p.category,
        tags: p.tags,
        excerpt: p.excerpt || p.description,
      }));
      return {
        content: [
          { type: "text" as const, text: JSON.stringify(listing, null, 2) },
        ],
      };
    },
  );

  server.registerTool(
    "search_blog_posts",
    {
      description:
        "Search blog posts by keyword across title, content, description, and tags",
      inputSchema: {
        query: z.string().describe("Search term or pattern to look for"),
      },
    },
    async ({ query }) => {
      const matches = await searchPosts(query);
      return {
        content: [
          { type: "text" as const, text: JSON.stringify(matches, null, 2) },
        ],
      };
    },
  );

  server.registerTool(
    "read_blog_post",
    {
      description:
        "Read the full markdown content of a blog post by its slug (filename without .mdx extension)",
      inputSchema: {
        slug: z
          .string()
          .describe(
            "Blog post slug (e.g., 'ssrf-hardening-nextjs' or 'drizzle-vs-prisma')",
          ),
      },
    },
    async ({ slug }: { slug: string }) => {
      const { fp, fs, path } = await nodeDeps();
      const postsDir = await getPostsDir();
      const cleanSlug = slug.replace(/\.mdx?$/, "");
      const filePath = path.join(postsDir, `${cleanSlug}.mdx`);

      if (!fs.existsSync(filePath)) {
        throw new Error(`Blog post not found: ${slug}`);
      }

      const rawContent = await fp.readFile(filePath, "utf-8");
      const fm = parseFrontmatter(rawContent);
      const header = `# ${fm.title || cleanSlug}\n**Date:** ${fm.date || ""} | **Author:** ${fm.author || ""} | **Tags:** ${Array.isArray(fm.tags) ? fm.tags.join(", ") : ""}\n\n`;
      return {
        content: [{ type: "text" as const, text: header + cleanMdx(rawContent) }],
      };
    },
  );

  return server;
}
