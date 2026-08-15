# Vibe44 Documentation MCP Server

A custom Model Context Protocol (MCP) server that exposes Vibe44's MDX-based developer documentation as structured resources and rich search/navigation tools to AI clients and assistants.

The Vibe44 developer documentation is hosted live at [vibe44.com/docs](https://vibe44.com/docs).

## Features

- **Resource Directory**: Exposes all local document pages dynamically as read-only markdown resources under the `docs://` schema.
- **Aggregated Doc Ingestion (`docs://all`)**: Instantly retrieve the entire documentation suite aggregated in a single markdown block, perfect for prompt ingestion and RAG priming.
- **Dynamic Resource Templates**: Supports querying any individual file directly using `docs://page/{path}`.
- **Categorization Tool (`list_categories`)**: Exposes the complete layout structure parsed dynamically from the `meta.json` files.
- **Reader Tool (`read_doc_page`)**: Allows reading single clean markdown documents with all frontmatter and Fumadocs-specific tags parsed out.
- **Search Tool (`search_docs`)**: Instantly search all files for sub-strings and regex matches, returning highlighted text snippets.

---

## Production Client Integration

The MCP server is live and hosted at **`https://vibe44.com/mcp`** using the **Streamable HTTP** transport. You can connect your local AI clients directly without running any local process.

> **Note**: Most AI clients list the connection type as "SSE" in their UI. This is compatible — modern clients auto-negotiate the Streamable HTTP protocol over the same endpoint.

### 1. Claude Desktop App
To add this server to the Claude Desktop App, edit your configuration file located at `%APPDATA%\Claude\claude_desktop_config.json` (Windows) or `~/Library/Application Support/Claude/claude_desktop_config.json` (macOS), and add the following entry under `mcpServers`:

```json
{
  "mcpServers": {
    "vibe44-docs": {
      "type": "sse",
      "url": "https://vibe44.com/mcp"
    }
  }
}
```

### 2. Cursor Editor
1. Open Cursor settings by navigating to **Settings -> Features -> MCP**.
2. Click on **+ Add New MCP Server**.
3. Fill out the fields:
   - **Name**: `vibe44-docs`
   - **Type**: `SSE`
   - **URL**: `https://vibe44.com/mcp`
4. Click **Save**.

---

## Local Development (Stdio & Streamable HTTP Mode)

If you want to run or test the MCP server locally, you can do so in either Stdio (local process) or Streamable HTTP (local web server) mode.

### Installation & Build

1. Navigate to the `mcp` directory:
   ```bash
   cd mcp
   ```
2. Install the dependencies:
   ```bash
   npm install
   ```
3. Compile the TypeScript codebase:
   ```bash
   npm run build
   ```

### 1. Run in Stdio Mode (Default)
By default, running the server starts it over Stdio transport, which is perfect for local subprocess integration (like standard Cursor configuration):

- **Command**: `node c:/Users/alapp/Desktop/vibe44-landing/mcp/dist/index.js`

### 2. Run in Streamable HTTP Mode (Local Web Server)
If you define a `PORT` environment variable or pass `--sse` as an argument, the server boots up as a local HTTP web server hosting the Streamable HTTP endpoint:

```bash
# Starts local Streamable HTTP server on port 3000
PORT=3000 node dist/index.js
```

- **Streamable HTTP endpoint**: `http://localhost:3000/mcp`

### Environment Variables
- `CONTENT_DIR`: (Optional) The absolute path to the directory containing documentation MDX files. Defaults to searching parent and root directories automatically if not specified.
- `PORT`: (Optional) Starting port for local Streamable HTTP server.
