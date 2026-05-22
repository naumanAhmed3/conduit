import { db } from './db';
import type { Doc } from './types';

// ─────────────────────────────────────────────────────────────
// Document lookups used by the MCP tools and resources.
// ─────────────────────────────────────────────────────────────

/* eslint-disable @typescript-eslint/no-explicit-any */

function mapDoc(r: any): Doc {
  return {
    id: r.id,
    title: r.title,
    content: r.content,
    category: r.category,
    tags: r.tags,
    source: r.source,
    year: r.year,
  };
}

export async function getDocument(id: string): Promise<Doc | null> {
  const rows = await db()`
    select id, title, content, category, tags, source, year
    from documents where id = ${id}`;
  return rows.length ? mapDoc(rows[0]) : null;
}

export async function listDocuments(): Promise<
  { id: string; title: string; category: string }[]
> {
  const rows = await db()`
    select id, title, category from documents order by category, title`;
  return rows.map((r: any) => ({
    id: r.id,
    title: r.title,
    category: r.category,
  }));
}

export async function listCategories(): Promise<
  { category: string; count: number }[]
> {
  const rows = await db()`
    select category, count(*)::int as n
    from documents group by category order by category`;
  return rows.map((r: any) => ({ category: r.category, count: r.n }));
}
