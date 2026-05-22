# Conduit — MCP Server

Conduit is a **Model Context Protocol server** that puts a real retrieval
engine behind MCP. It exposes [Sift](https://github.com/naumanAhmed3/sift)'s
pgvector hybrid search — vector, keyword, and Reciprocal-Rank-Fusion retrieval
over an 84-document knowledge base — as MCP **tools**, **resources** and
**prompts**, so any MCP client (Claude included) can search it.

**Live:** https://conduit-orpin.vercel.app · **Endpoint:** `https://conduit-orpin.vercel.app/mcp`

---

## Connect

Add Conduit to `claude_desktop_config.json` (or any MCP client):

```json
{
  "mcpServers": {
    "conduit": { "url": "https://conduit-orpin.vercel.app/mcp" }
  }
}
```

The transport is **stateless Streamable HTTP** — the current MCP standard —
served from ordinary serverless functions, no Redis or session store.

---

## What it exposes

### Tools

| Tool | Arguments | Does |
|---|---|---|
| `search_knowledge_base` | `query`, `mode`, `category?` | Hybrid / vector / keyword search, returns ranked documents |
| `get_document` | `id` | Returns the full text of one document |
| `list_categories` | — | Lists every category with its document count |

Each tool has a typed input schema (Zod), so MCP clients get validation and
auto-generated argument forms for free.

### Resources

Every document is a browsable MCP resource at `sift://doc/{id}` — a
**templated resource** with a live `list` callback, so a client can enumerate
all 84 documents and read any of them.

### Prompts

The `research` prompt drives a grounded, multi-query investigation of a
topic — it instructs the model to search with several queries, read the
strongest results, and synthesize a cited answer.

---

## Architecture

```
  MCP client ──Streamable HTTP──▶  /[transport]  (route → /mcp)
                                     │
                                     │  mcp-handler + @modelcontextprotocol/sdk
                                     ├─ tools · resources · prompts   (lib/mcp.ts)
                                     └─ lib/search.ts
                                         │
                                         ▼
                                 Postgres + pgvector (Neon)
                                 HNSW · full-text · RRF fusion
```

Conduit is intentionally thin: the protocol layer (`lib/mcp.ts`) maps MCP
primitives onto the retrieval layer (`lib/search.ts`). The same Neon database
that backs Sift backs Conduit — one corpus, two front doors.

---

## Tech stack

- **Next.js 16** + **TypeScript**
- **`@modelcontextprotocol/sdk`** + **`mcp-handler`** — MCP over Streamable HTTP
- **Zod** for tool input schemas
- **Postgres + pgvector** (Neon) · **OpenAI** embeddings
- **Vercel** hosting

---

## Project structure

```
conduit/
├── app/
│   ├── [transport]/route.ts   the MCP endpoint (createMcpHandler)
│   └── page.tsx               the documentation landing page
├── lib/
│   ├── mcp.ts                 tools · resources · prompts registration
│   ├── search.ts              the pgvector hybrid-search engine
│   ├── repo.ts                document lookups
│   └── db.ts · embed.ts · corpus.ts · types.ts
```

---

## Run it locally

```bash
pnpm install
cat > .env.local <<EOF
DATABASE_URL=postgres://…   # a Sift-seeded pgvector database
OPENAI_API_KEY=sk-…
EOF
pnpm dev
```

The MCP endpoint is then `http://localhost:3000/mcp`. Point the MCP Inspector
(`npx @modelcontextprotocol/inspector`) or any client at it.

---

## License

MIT
