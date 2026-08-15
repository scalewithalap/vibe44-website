import { McpServer, ResourceTemplate, } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { z } from "zod";
import fs from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import http from "node:http";
import { randomUUID } from "node:crypto";
import process from "node:process";
// Helper to strip MDX frontmatter and other components
function cleanMdx(content) {
    // Strip frontmatter (between --- and ---)
    let cleaned = content.replace(/^---[\s\S]*?---\n*/, "");
    // Replace Fumadocs specific tags like <Callout ...> or </Callout> with clean markdown
    cleaned = cleaned.replace(/<Callout[^>]*>/gi, "\n> [!NOTE]\n>");
    cleaned = cleaned.replace(/<\/Callout>/gi, "\n");
    return cleaned.trim();
}
// Dynamically resolve the content directory
function getContentDir() {
    if (process.env.CONTENT_DIR) {
        return path.resolve(process.env.CONTENT_DIR);
    }
    // Check if content exists in process.cwd()/content (if started from project root)
    const rootPath = path.resolve(process.cwd(), "content");
    // Check if started from inside mcp directory
    const siblingPath = path.resolve(process.cwd(), "..", "content");
    // Check if started from dist/
    const distPath = path.resolve(process.cwd(), "..", "..", "content");
    if (existsSync(rootPath))
        return rootPath;
    if (existsSync(siblingPath))
        return siblingPath;
    if (existsSync(distPath))
        return distPath;
    return rootPath; // default fallback
}
// Recursive/ordered doc scanning using meta.json configurations
async function scanDocs() {
    const contentDir = getContentDir();
    const pagesList = [];
    try {
        const rootMetaPath = path.join(contentDir, "meta.json");
        if (!existsSync(rootMetaPath)) {
            return pagesList;
        }
        const rootMetaContent = await fs.readFile(rootMetaPath, "utf-8");
        const { pages } = JSON.parse(rootMetaContent);
        for (const pageName of pages) {
            const mdxPath = path.join(contentDir, `${pageName}.mdx`);
            const dirPath = path.join(contentDir, pageName);
            // Check if it's a root-level MDX file
            if (existsSync(mdxPath)) {
                const title = pageName.charAt(0).toUpperCase() + pageName.slice(1);
                pagesList.push({
                    uri: `docs://${pageName}`,
                    path: pageName,
                    filePath: mdxPath,
                    title,
                });
                continue;
            }
            // Check if it's a directory with a meta.json
            if (existsSync(dirPath)) {
                const subMetaPath = path.join(dirPath, "meta.json");
                if (existsSync(subMetaPath)) {
                    const subMetaContent = await fs.readFile(subMetaPath, "utf-8");
                    const { title: dirTitle, pages: subPages } = JSON.parse(subMetaContent);
                    for (const subPageName of subPages) {
                        const subPagePath = path.join(dirPath, `${subPageName}.mdx`);
                        if (existsSync(subPagePath)) {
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
    }
    catch (err) {
        console.error("Error scanning docs:", err);
    }
    return pagesList;
}
async function searchDocs(query) {
    const pages = await scanDocs();
    const results = [];
    const lowerQuery = query.toLowerCase();
    for (const page of pages) {
        try {
            const content = await fs.readFile(page.filePath, "utf-8");
            const cleaned = cleanMdx(content);
            if (cleaned.toLowerCase().includes(lowerQuery) ||
                page.title.toLowerCase().includes(lowerQuery) ||
                (page.section && page.section.toLowerCase().includes(lowerQuery))) {
                let snippet = "";
                const index = cleaned.toLowerCase().indexOf(lowerQuery);
                if (index !== -1) {
                    const start = Math.max(0, index - 100);
                    const end = Math.min(cleaned.length, index + lowerQuery.length + 100);
                    snippet =
                        (start > 0 ? "..." : "") +
                            cleaned.substring(start, end).replace(/\s+/g, " ") +
                            (end < cleaned.length ? "..." : "");
                }
                else {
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
        }
        catch (err) {
            console.error(`Error reading for search in ${page.filePath}:`, err);
        }
    }
    return results;
}
// Initialize the MCP Server
const server = new McpServer({
    name: "vibe44-documentation-server",
    version: "1.0.0",
});
// Register Aggregated Documentation Resource
server.registerResource("Aggregated Documentation", "docs://all", {
    description: "The entire, aggregated Vibe44 developer documentation (RAG-ready)",
}, async (uri) => {
    const pages = await scanDocs();
    let aggregatedMarkdown = `# Vibe44 Documentation (Aggregated)\n\n`;
    for (const page of pages) {
        try {
            const content = await fs.readFile(page.filePath, "utf-8");
            aggregatedMarkdown += `\n\n# ${page.section ? page.section + " > " : ""}${page.title}\n\n${cleanMdx(content)}\n\n---\n`;
        }
        catch (err) {
            console.error(`Error aggregating page ${page.filePath}:`, err);
        }
    }
    return {
        contents: [
            {
                uri: uri.href,
                mimeType: "text/markdown",
                text: aggregatedMarkdown,
            },
        ],
    };
});
// Register dynamic resource template for individual pages
server.registerResource("Documentation Page", new ResourceTemplate("docs://page/{category}/{pageName}", {
    list: undefined,
}), { description: "A single documentation page under a subcategory" }, async (uri, variables) => {
    const category = variables.category;
    const pageName = variables.pageName;
    if (typeof category !== "string" || typeof pageName !== "string") {
        throw new Error("Invalid parameters");
    }
    const contentDir = getContentDir();
    const filePath = path.join(contentDir, category, `${pageName}.mdx`);
    if (!existsSync(filePath)) {
        throw new Error(`Document page not found: ${category}/${pageName}`);
    }
    const rawContent = await fs.readFile(filePath, "utf-8");
    return {
        contents: [
            {
                uri: uri.href,
                mimeType: "text/markdown",
                text: cleanMdx(rawContent),
            },
        ],
    };
});
server.registerResource("Root Documentation Page", new ResourceTemplate("docs://page/{pageName}", { list: undefined }), { description: "A root level documentation page" }, async (uri, variables) => {
    const pageName = variables.pageName;
    if (typeof pageName !== "string") {
        throw new Error("Invalid parameters");
    }
    const contentDir = getContentDir();
    const filePath = path.join(contentDir, `${pageName}.mdx`);
    if (!existsSync(filePath)) {
        throw new Error(`Document page not found: ${pageName}`);
    }
    const rawContent = await fs.readFile(filePath, "utf-8");
    return {
        contents: [
            {
                uri: uri.href,
                mimeType: "text/markdown",
                text: cleanMdx(rawContent),
            },
        ],
    };
});
// Register dynamic resources at startup so the client immediately discovers them
async function registerDynamicResources() {
    const pages = await scanDocs();
    for (const page of pages) {
        server.registerResource(page.title, page.uri, {
            description: `Doc page: ${page.section ? page.section + " > " : ""}${page.title}`,
        }, async (uri) => {
            const content = await fs.readFile(page.filePath, "utf-8");
            return {
                contents: [
                    {
                        uri: uri.href,
                        mimeType: "text/markdown",
                        text: cleanMdx(content),
                    },
                ],
            };
        });
    }
}
// Tools
server.registerTool("search_docs", {
    description: "Search the developer documentation for a specific term or match",
    inputSchema: {
        query: z.string().describe("Search term or pattern to look for"),
    },
}, async ({ query }) => {
    const matches = await searchDocs(query);
    return {
        content: [
            {
                type: "text",
                text: JSON.stringify(matches, null, 2),
            },
        ],
    };
});
server.registerTool("list_categories", {
    description: "Get the structured navigation hierarchy of the documentation pages",
    inputSchema: {},
}, async () => {
    const pages = await scanDocs();
    const tree = {};
    for (const p of pages) {
        const key = p.section || "Root";
        if (!tree[key])
            tree[key] = [];
        tree[key].push(p.path);
    }
    return {
        content: [
            {
                type: "text",
                text: JSON.stringify(tree, null, 2),
            },
        ],
    };
});
server.registerTool("read_doc_page", {
    description: "Retrieve the clean markdown content of a specific documentation page by its relative path",
    inputSchema: {
        pagePath: z
            .string()
            .describe("Relative path under content/ folder (e.g., 'introduction/why-vibe44' or 'index')"),
    },
}, async ({ pagePath }) => {
    const contentDir = getContentDir();
    const cleanPath = pagePath.replace(/\.mdx?$/, "");
    const filePath = path.join(contentDir, `${cleanPath}.mdx`);
    if (!existsSync(filePath)) {
        throw new Error(`Document page not found: ${pagePath}`);
    }
    const rawContent = await fs.readFile(filePath, "utf-8");
    return {
        content: [
            {
                type: "text",
                text: cleanMdx(rawContent),
            },
        ],
    };
});
// Main execution block
async function main() {
    // Pre-register dynamic resources from scanning content/
    await registerDynamicResources().catch(console.error);
    const useSse = process.env.PORT || process.env.SSE || process.argv.includes("--sse");
    if (useSse) {
        const port = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;
        const transports = new Map();
        const serverHttp = http.createServer(async (req, res) => {
            // Add CORS headers for web/SSE deployment compatibility
            res.setHeader("Access-Control-Allow-Origin", "*");
            res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS, DELETE");
            res.setHeader("Access-Control-Allow-Headers", "Content-Type, Accept, Mcp-Session-Id, MCP-Protocol-Version, Last-Event-ID");
            if (req.method === "OPTIONS") {
                res.statusCode = 204;
                res.end();
                return;
            }
            const parsedUrl = new URL(req.url || "", `http://${req.headers.host}`);
            if (parsedUrl.pathname === "/mcp") {
                try {
                    const sessionId = req.headers["mcp-session-id"];
                    let transport;
                    if (sessionId && transports.has(sessionId)) {
                        transport = transports.get(sessionId);
                    }
                    else if (!sessionId && req.method === "POST") {
                        transport = new StreamableHTTPServerTransport({
                            sessionIdGenerator: () => randomUUID(),
                            onsessioninitialized: (id) => {
                                console.error(`StreamableHTTP session initialized with ID: ${id}`);
                                transports.set(id, transport);
                            },
                        });
                        transport.onclose = () => {
                            const id = transport.sessionId;
                            if (id) {
                                console.error(`Transport closed for session ${id}`);
                                transports.delete(id);
                            }
                        };
                        await server.connect(transport);
                    }
                    else {
                        res.statusCode = 400;
                        res.end(JSON.stringify({
                            jsonrpc: "2.0",
                            error: {
                                code: -32000,
                                message: "Bad Request: No valid session ID provided",
                            },
                            id: null,
                        }));
                        return;
                    }
                    if (req.method === "POST") {
                        let body = "";
                        req.on("data", (chunk) => {
                            body += chunk;
                        });
                        req.on("end", async () => {
                            try {
                                const parsedBody = body ? JSON.parse(body) : {};
                                await transport.handleRequest(req, res, parsedBody);
                            }
                            catch (err) {
                                console.error("Error handling Streamable HTTP POST:", err);
                                if (!res.headersSent) {
                                    res.statusCode = 500;
                                    res.end("Internal Server Error");
                                }
                            }
                        });
                    }
                    else {
                        await transport.handleRequest(req, res);
                    }
                }
                catch (err) {
                    console.error("Error in /mcp handler:", err);
                    if (!res.headersSent) {
                        res.statusCode = 500;
                        res.end("Internal Server Error");
                    }
                }
                return;
            }
            res.statusCode = 404;
            res.end("Not Found");
        });
        serverHttp.listen(port, () => {
            console.error(`Vibe44 Documentation MCP Server listening on Streamable HTTP transport at http://localhost:${port}.`);
        });
    }
    else {
        const transport = new StdioServerTransport();
        await server.connect(transport);
        console.error("Vibe44 Documentation MCP Server running on Stdio transport.");
    }
}
main().catch(console.error);
