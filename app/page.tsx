import { headers } from 'next/headers';
import { Copy } from './copy';

export const dynamic = 'force-dynamic';

const TOOLS = [
  {
    name: 'search_knowledge_base',
    desc: 'Hybrid / vector / keyword search over the corpus, returning ranked documents.',
    params: 'query · mode · category?',
  },
  {
    name: 'get_document',
    desc: 'Fetch the full text of one document by its id.',
    params: 'id',
  },
  {
    name: 'list_categories',
    desc: 'List every category in the knowledge base with its document count.',
    params: '—',
  },
];

export default async function Home() {
  const h = await headers();
  const host = h.get('host') ?? 'conduit.vercel.app';
  const proto = host.startsWith('localhost') ? 'http' : 'https';
  const endpoint = `${proto}://${host}/mcp`;

  const claudeConfig = `{
  "mcpServers": {
    "conduit": {
      "url": "${endpoint}"
    }
  }
}`;

  return (
    <div className="min-h-screen">
      <div className="max-w-3xl mx-auto px-6 py-12">
        {/* Header */}
        <header className="flex items-center gap-3 cd-fade">
          <span className="grid place-items-center w-10 h-10 rounded-xl bg-brand/15 ring-1 ring-brand/30 text-brand">
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
              <rect x="3" y="8.5" width="7" height="7" rx="2" />
              <rect x="14" y="8.5" width="7" height="7" rx="2" />
              <path d="M10 12h4" strokeLinecap="round" />
            </svg>
          </span>
          <div>
            <h1 className="text-lg font-semibold tracking-tight">Conduit</h1>
            <p className="text-[12px] text-neutral-500">
              Model Context Protocol server
            </p>
          </div>
          <span className="ml-auto inline-flex items-center gap-1.5 text-[11px] font-mono text-ok bg-ok/10 ring-1 ring-ok/20 rounded-full px-2.5 py-1">
            <span className="w-1.5 h-1.5 rounded-full bg-ok" />
            live
          </span>
        </header>

        {/* Intro */}
        <p className="mt-6 text-[15px] text-neutral-300 leading-relaxed">
          Conduit is an <span className="text-brand">MCP server</span> that puts
          a real retrieval engine behind the Model Context Protocol. It exposes{' '}
          <a href="https://sift-orpin.vercel.app" target="_blank" rel="noreferrer" className="text-brand hover:underline">Sift</a>
          &apos;s pgvector hybrid search — vector, keyword and Reciprocal-Rank-Fusion
          retrieval over an 84-document knowledge base — as MCP{' '}
          <span className="text-neutral-100">tools</span>,{' '}
          <span className="text-neutral-100">resources</span> and{' '}
          <span className="text-neutral-100">prompts</span>, so any MCP client —
          Claude included — can search it.
        </p>

        {/* Endpoint */}
        <section className="mt-7">
          <h2 className="text-[11px] uppercase tracking-wide text-neutral-500 mb-2">
            Endpoint · Streamable HTTP
          </h2>
          <div className="flex items-center gap-2 rounded-xl bg-surface ring-1 ring-edge px-4 py-3">
            <code className="flex-1 text-[13px] font-mono text-brand break-all">
              {endpoint}
            </code>
            <Copy text={endpoint} />
          </div>
        </section>

        {/* Connect */}
        <section className="mt-7">
          <h2 className="text-sm font-semibold text-neutral-200 mb-2.5">
            Connect from Claude Desktop
          </h2>
          <p className="text-[13px] text-neutral-400 mb-2.5 leading-relaxed">
            Add this to <code className="font-mono text-neutral-300">claude_desktop_config.json</code>,
            or open the endpoint in any MCP client (try the companion{' '}
            <a href="https://probe-topaz.vercel.app" target="_blank" rel="noreferrer" className="text-brand hover:underline">MCP inspector</a>).
          </p>
          <div className="rounded-xl bg-surface ring-1 ring-edge overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2 border-b border-edge-soft">
              <span className="text-[11px] font-mono text-neutral-500">
                claude_desktop_config.json
              </span>
              <Copy text={claudeConfig} />
            </div>
            <pre className="px-4 py-3 text-[12px] font-mono text-neutral-300 overflow-x-auto leading-relaxed">
              {claudeConfig}
            </pre>
          </div>
        </section>

        {/* Tools */}
        <section className="mt-8">
          <h2 className="text-sm font-semibold text-neutral-200 mb-3">
            Tools
          </h2>
          <div className="space-y-2.5">
            {TOOLS.map((t) => (
              <div
                key={t.name}
                className="rounded-xl bg-surface ring-1 ring-edge px-4 py-3"
              >
                <div className="flex items-center gap-2 flex-wrap">
                  <code className="text-[13px] font-mono text-brand">
                    {t.name}
                  </code>
                  <span className="text-[10.5px] font-mono text-neutral-500 bg-surface-2 ring-1 ring-edge rounded px-1.5 py-0.5">
                    {t.params}
                  </span>
                </div>
                <p className="mt-1 text-[12.5px] text-neutral-400 leading-relaxed">
                  {t.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Resources + Prompts */}
        <section className="mt-6 grid sm:grid-cols-2 gap-3">
          <div className="rounded-xl bg-surface ring-1 ring-edge px-4 py-3">
            <h3 className="text-[13px] font-semibold text-neutral-200">
              Resources
            </h3>
            <p className="mt-1 text-[12.5px] text-neutral-400 leading-relaxed">
              Every document is a browsable MCP resource at{' '}
              <code className="font-mono text-neutral-300">sift://doc/&#123;id&#125;</code>
              {' '}— a templated resource with a live listing.
            </p>
          </div>
          <div className="rounded-xl bg-surface ring-1 ring-edge px-4 py-3">
            <h3 className="text-[13px] font-semibold text-neutral-200">
              Prompts
            </h3>
            <p className="mt-1 text-[12.5px] text-neutral-400 leading-relaxed">
              The <code className="font-mono text-neutral-300">research</code>{' '}
              prompt drives a grounded, multi-query investigation of any topic
              against the corpus.
            </p>
          </div>
        </section>

        {/* Architecture */}
        <section className="mt-8 rounded-xl bg-surface ring-1 ring-edge p-4">
          <h2 className="text-sm font-semibold text-neutral-200 mb-2">
            How it works
          </h2>
          <pre className="text-[11.5px] font-mono text-neutral-400 overflow-x-auto leading-relaxed">
{`  MCP client ──Streamable HTTP──▶  /mcp  (this server)
                                    │
                                    ├─ tools · resources · prompts
                                    └─ lib/search.ts
                                        │
                                        ▼
                            Postgres + pgvector (Neon)
                            HNSW · full-text · RRF fusion`}
          </pre>
          <p className="mt-2.5 text-[12px] text-neutral-500 leading-relaxed">
            Built with the official MCP TypeScript SDK and{' '}
            <code className="font-mono">mcp-handler</code> on Next.js. The
            transport is stateless Streamable HTTP — the current MCP standard —
            so the server runs as ordinary serverless functions.
          </p>
        </section>

        <footer className="mt-8 pt-5 border-t border-edge-soft text-[11px] text-neutral-600">
          Conduit · an MCP server over a pgvector retrieval engine.
        </footer>
      </div>
    </div>
  );
}
