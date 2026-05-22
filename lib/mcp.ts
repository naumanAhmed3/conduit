import { z } from 'zod';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { ResourceTemplate } from '@modelcontextprotocol/sdk/server/mcp.js';
import { search } from './search';
import { getDocument, listCategories, listDocuments } from './repo';
import type { SearchMode } from './types';

// ─────────────────────────────────────────────────────────────
// Conduit — the MCP server. Registers the tools, resources and
// prompts that expose Sift's pgvector retrieval engine over the
// Model Context Protocol.
// ─────────────────────────────────────────────────────────────

export function setupServer(server: McpServer): void {
  // ── Tool: search_knowledge_base ──────────────────────────
  server.registerTool(
    'search_knowledge_base',
    {
      title: 'Search the knowledge base',
      description:
        "Search Sift's software-engineering knowledge base and return the " +
        'most relevant documents. Use mode "hybrid" (the default) for the ' +
        'best results, "vector" for purely semantic matching, or "keyword" ' +
        'for exact terms and identifiers.',
      inputSchema: {
        query: z
          .string()
          .min(1)
          .describe('The search query — a natural-language question or keywords.'),
        mode: z
          .enum(['vector', 'keyword', 'hybrid'])
          .default('hybrid')
          .describe('Retrieval mode.'),
        category: z
          .string()
          .optional()
          .describe('Optional category filter, e.g. "Databases".'),
      },
    },
    async ({ query, mode, category }) => {
      const res = await search(query, (mode ?? 'hybrid') as SearchMode, {
        category: category ?? null,
        minYear: null,
      });
      if (res.hits.length === 0) {
        return {
          content: [
            { type: 'text', text: `No documents matched "${query}".` },
          ],
        };
      }
      const body = res.hits
        .map(
          (h, i) =>
            `${i + 1}. ${h.title}  [id: ${h.id} · ${h.category} · ${h.year}]\n` +
            `   ${h.content}`,
        )
        .join('\n\n');
      return {
        content: [
          {
            type: 'text',
            text:
              `${res.hits.length} results for "${query}" ` +
              `(${mode} retrieval, ${res.timings.queryMs.toFixed(0)}ms):\n\n${body}`,
          },
        ],
      };
    },
  );

  // ── Tool: get_document ───────────────────────────────────
  server.registerTool(
    'get_document',
    {
      title: 'Get a document',
      description: 'Fetch the full text of one document by its id.',
      inputSchema: {
        id: z.string().describe('The document id, e.g. "db-hnsw".'),
      },
    },
    async ({ id }) => {
      const doc = await getDocument(id);
      if (!doc) {
        return {
          content: [{ type: 'text', text: `No document with id "${id}".` }],
          isError: true,
        };
      }
      return {
        content: [
          {
            type: 'text',
            text:
              `# ${doc.title}\n\n` +
              `Category: ${doc.category} · Year: ${doc.year} · ` +
              `Tags: ${doc.tags.join(', ')}\n\n${doc.content}`,
          },
        ],
      };
    },
  );

  // ── Tool: list_categories ────────────────────────────────
  server.registerTool(
    'list_categories',
    {
      title: 'List categories',
      description:
        'List every category in the knowledge base with its document count.',
      inputSchema: {},
    },
    async () => {
      const cats = await listCategories();
      const text = cats.map((c) => `- ${c.category} (${c.count})`).join('\n');
      return {
        content: [{ type: 'text', text: `Knowledge-base categories:\n${text}` }],
      };
    },
  );

  // ── Resource: documents (templated, browsable) ───────────
  server.registerResource(
    'document',
    new ResourceTemplate('sift://doc/{id}', {
      list: async () => {
        const docs = await listDocuments();
        return {
          resources: docs.map((d) => ({
            uri: `sift://doc/${d.id}`,
            name: d.title,
            description: `${d.category} — ${d.title}`,
            mimeType: 'text/markdown',
          })),
        };
      },
    }),
    {
      title: 'Knowledge-base document',
      description: 'A single document from the corpus, addressable by id.',
    },
    async (uri, variables) => {
      const id = String(variables.id);
      const doc = await getDocument(id);
      if (!doc) throw new Error(`No document with id "${id}"`);
      return {
        contents: [
          {
            uri: uri.href,
            mimeType: 'text/markdown',
            text: `# ${doc.title}\n\n_${doc.category} · ${doc.year}_\n\n${doc.content}`,
          },
        ],
      };
    },
  );

  // ── Prompt: research ─────────────────────────────────────
  server.registerPrompt(
    'research',
    {
      title: 'Research a topic',
      description:
        'Research a topic against the knowledge base and synthesize a grounded answer.',
      argsSchema: {
        topic: z.string().describe('The topic or question to research.'),
      },
    },
    ({ topic }) => ({
      messages: [
        {
          role: 'user',
          content: {
            type: 'text',
            text:
              `Research the topic: "${topic}".\n\n` +
              'Use the search_knowledge_base tool with two or three different ' +
              'queries, read the most relevant results (fetch full documents ' +
              'with get_document where useful), then write a concise, ' +
              'well-grounded summary that cites the document titles it draws on.',
          },
        },
      ],
    }),
  );
}
