import { createMcpHandler } from 'mcp-handler';
import { setupServer } from '@/lib/mcp';

// ─────────────────────────────────────────────────────────────
// The MCP endpoint. createMcpHandler derives /mcp (Streamable
// HTTP) from this [transport] route; SSE is disabled since it is
// no longer part of the MCP spec. Stateless — no Redis needed.
// ─────────────────────────────────────────────────────────────

export const runtime = 'nodejs';
export const maxDuration = 60;
export const dynamic = 'force-dynamic';

const handler = createMcpHandler(
  setupServer,
  { serverInfo: { name: 'conduit', version: '1.0.0' } },
  { disableSse: true, maxDuration: 60, verboseLogs: false },
);

export { handler as GET, handler as POST, handler as DELETE };
