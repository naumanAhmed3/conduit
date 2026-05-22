import { headers } from 'next/headers';
import { Copy } from './copy';

export const dynamic = 'force-dynamic';

const TOOLS = [
  {
    name: 'search_knowledge_base',
    params: 'query · mode · category?',
    desc: 'Hybrid, vector, or keyword search over the corpus, returning ranked documents.',
  },
  {
    name: 'get_document',
    params: 'id',
    desc: 'Fetch the full text of one document by its identifier.',
  },
  {
    name: 'list_categories',
    params: '—',
    desc: 'List every category in the knowledge base with its document count.',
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
      {/* Masthead */}
      <header className="border-b border-line">
        <div className="max-w-3xl mx-auto px-7 h-16 flex items-baseline gap-4">
          <span className="font-display text-[26px] font-semibold tracking-[-0.02em] leading-none self-center">
            Conduit
          </span>
          <span className="hidden sm:block font-display italic text-[15px] text-muted self-center">
            a Model Context Protocol server
          </span>
          <span className="ml-auto self-center inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ok">
            <span className="w-1.5 h-1.5 rounded-full bg-ok pulse-dot" />
            live
          </span>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-7 pb-20">
        {/* Hero */}
        <section className="pt-14 pb-10 rise">
          <h1 className="font-display text-[40px] sm:text-[50px] leading-[1.06] tracking-[-0.025em] font-semibold">
            A retrieval engine,
            <br />
            spoken in <span className="italic text-accent">protocol</span>.
          </h1>
          <p className="mt-5 text-[15px] leading-relaxed text-muted max-w-xl">
            Conduit puts a real pgvector hybrid-search engine behind the Model
            Context Protocol — exposing{' '}
            <a
              href="https://sift-orpin.vercel.app"
              target="_blank"
              rel="noreferrer"
              className="text-ink underline decoration-line underline-offset-2 hover:decoration-accent"
            >
              Sift
            </a>
            &apos;s 84-document knowledge base as MCP tools, resources and
            prompts, so any client — Claude included — can search it.
          </p>
        </section>

        {/* Endpoint */}
        <section className="rise" style={{ animationDelay: '60ms' }}>
          <Label>Endpoint · Streamable HTTP</Label>
          <div className="mt-2 flex items-center gap-3 bg-card border border-line rounded-lg px-4 py-3">
            <code className="flex-1 font-mono text-[13.5px] text-accent break-all">
              {endpoint}
            </code>
            <Copy text={endpoint} />
          </div>
        </section>

        {/* Connect */}
        <section className="mt-10 rise" style={{ animationDelay: '120ms' }}>
          <h2 className="font-display text-[24px] tracking-[-0.015em]">
            Connect from Claude Desktop
          </h2>
          <p className="mt-1.5 text-[14px] text-muted leading-relaxed">
            Add this to <Code>claude_desktop_config.json</Code>, or open the
            endpoint in any MCP client — try the companion{' '}
            <a
              href="https://probe-topaz.vercel.app"
              target="_blank"
              rel="noreferrer"
              className="text-ink underline decoration-line underline-offset-2 hover:decoration-accent"
            >
              Probe inspector
            </a>
            .
          </p>
          <div className="mt-3 rounded-lg overflow-hidden bg-code">
            <div className="flex items-center justify-between px-4 py-2 border-b border-white/10">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/35">
                claude_desktop_config.json
              </span>
              <Copy text={claudeConfig} />
            </div>
            <pre className="px-4 py-3.5 font-mono text-[12.5px] leading-relaxed text-[#cdc8bd] overflow-x-auto">
              {claudeConfig}
            </pre>
          </div>
        </section>

        {/* Tools */}
        <section className="mt-11 rise" style={{ animationDelay: '180ms' }}>
          <h2 className="font-display text-[24px] tracking-[-0.015em] pb-2.5 border-b border-line">
            Tools
          </h2>
          <div>
            {TOOLS.map((t) => (
              <div
                key={t.name}
                className="py-4 border-b border-line-soft"
              >
                <div className="flex items-baseline gap-3 flex-wrap">
                  <code className="font-mono text-[14px] text-accent">
                    {t.name}
                  </code>
                  <span className="font-mono text-[11px] text-muted">
                    {t.params}
                  </span>
                </div>
                <p className="mt-1 text-[13.5px] text-ink/70 leading-relaxed">
                  {t.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Resources + Prompts */}
        <section className="mt-9 grid sm:grid-cols-2 gap-7 rise" style={{ animationDelay: '220ms' }}>
          <div>
            <h3 className="font-display text-[19px] tracking-[-0.01em]">
              Resources
            </h3>
            <p className="mt-1.5 text-[13.5px] text-ink/70 leading-relaxed">
              Every document is a browsable MCP resource at{' '}
              <Code>sift://doc/&#123;id&#125;</Code> — a templated resource with
              a live listing of all 84 entries.
            </p>
          </div>
          <div>
            <h3 className="font-display text-[19px] tracking-[-0.01em]">
              Prompts
            </h3>
            <p className="mt-1.5 text-[13.5px] text-ink/70 leading-relaxed">
              The <Code>research</Code> prompt drives a grounded, multi-query
              investigation of any topic against the corpus.
            </p>
          </div>
        </section>

        {/* How it works */}
        <section className="mt-11 rise" style={{ animationDelay: '260ms' }}>
          <h2 className="font-display text-[24px] tracking-[-0.015em]">
            How it works
          </h2>
          <div className="mt-3 rounded-lg bg-code px-5 py-4">
            <pre className="font-mono text-[11.5px] leading-relaxed text-[#cdc8bd] overflow-x-auto">
{`  MCP client ──Streamable HTTP──▶  /mcp
                                    │
                                    ├─ tools · resources · prompts
                                    └─ lib/search.ts
                                        │
                                        ▼
                            Postgres + pgvector (Neon)
                            HNSW · full-text · RRF fusion`}
            </pre>
          </div>
          <p className="mt-3 text-[13px] text-muted leading-relaxed">
            Built with the official MCP TypeScript SDK and{' '}
            <Code>mcp-handler</Code> on Next.js. The transport is stateless
            Streamable HTTP — the current MCP standard — so the server runs as
            ordinary serverless functions.
          </p>
        </section>

        <footer className="mt-12 pt-6 border-t border-line font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
          Conduit — an MCP server over a pgvector retrieval engine
        </footer>
      </main>
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">
      {children}
    </span>
  );
}

function Code({ children }: { children: React.ReactNode }) {
  return (
    <code className="font-mono text-[0.92em] text-accent">{children}</code>
  );
}
