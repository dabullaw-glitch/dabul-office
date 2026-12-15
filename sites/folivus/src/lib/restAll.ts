// 15.12.2026: the database answers at most 1,000 rows per request (owner saw 1,000 firms on the site while the database
// had 1,556). Every list the site builds from the database is read in pages of 1,000 until all rows are in.
// A limit= in the query is kept as the overall cap. Rows are ordered by the query's order plus id when the query
// selects id, so pages never skip or repeat a row.
const PAGE = 1000;
export async function restAll(base: string, key: string, q: string): Promise<{ ok: boolean; status: number; rows: any[] }> {
  const [table, qs = ''] = q.split('?');
  const params = new URLSearchParams(qs);
  const cap = Number(params.get('limit')) || Infinity; params.delete('limit'); params.delete('offset');
  const sel = params.get('select') || '';
  if (/(^|,)id(,|$)/.test(sel)) { const o = params.get('order'); if (!o) params.set('order', 'id'); else if (!/(^|,)id(\.|,|$)/.test(o)) params.set('order', o + ',id'); }
  const rows: any[] = [];
  for (let off = 0; off < cap; off += PAGE) {
    const n = Math.min(PAGE, cap - off);
    const r = await fetch(`${base}/rest/v1/${table}?${params.toString()}&limit=${n}&offset=${off}`, { headers: { apikey: key, Authorization: `Bearer ${key}` } });
    if (!r.ok) return { ok: false, status: r.status, rows };
    const page: any[] = await r.json();
    rows.push(...page);
    if (page.length < n) break;
  }
  return { ok: true, status: 200, rows };
}
