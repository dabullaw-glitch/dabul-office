// birkaton-api: the only door to Birkaton data (bk_* tables and the private bucket 'bk'). It never reads office tables, except the
// Morning clearing keys (app_secrets) and the clearing plugin id, needed to open a payment page.
// Three separate unguessable codes per book: slug = write a greeting, show_key = open the finished book, manage key = organizer (only its hash is stored).
import { createClient } from 'npm:@supabase/supabase-js@2.45.4';
// deno-lint-ignore no-explicit-any
type Any = any;
const db: Any = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } });
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const ORIGINS = ['https://dabullaw-glitch.github.io', 'https://birkaton.co.il', 'https://www.birkaton.co.il', 'http://localhost:4399'];
const OCC = ['birthday', 'farewell', 'retire', 'teacher', 'army', 'baby', 'wedding', 'mitzva', 'thanks', 'other'];
const THEMES = ['party', 'garden', 'night', 'paper'];
const AB = 'abcdefghjkmnpqrstuvwxyz23456789';
const code = (n: number) => { let s = ''; while (s.length < n) { const a = crypto.getRandomValues(new Uint8Array(n * 2)); for (const x of a) if (x < 248 && s.length < n) s += AB[x % 31]; } return s; };
const sha = async (s: string) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map((b) => b.toString(16).padStart(2, '0')).join('');
const same = (a: string, b: string) => { if (a.length !== b.length) return false; let x = 0; for (let i = 0; i < a.length; i++) x |= a.charCodeAt(i) ^ b.charCodeAt(i); return x === 0; };
// one-line and multi-line text: control and direction characters out, length capped
const line = (s: unknown, n: number) => String(s ?? '').replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
const text = (s: unknown, n: number) => String(s ?? '').replace(/\r/g, '').replace(/[\u0000-\u0009\u000b-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g, '').replace(/\n{4,}/g, '\n\n\n').trim().slice(0, n);
class Bad extends Error { constructor(public status: number, public code: string) { super(code); } }
const must = (r: Any) => { if (r.error) throw new Error(r.error.message); return r.data; };

let S: Any = null, Sat = 0;
async function settings() {
  if (S && Date.now() - Sat < 30e3) return S;
  const rows = must(await db.from('bk_settings').select('k,v')); S = {}; rows.forEach((r: Any) => { S[r.k] = r.v; }); Sat = Date.now(); return S;
}
async function ipHash(req: Request) {
  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'none';
  return (await sha(ip + new Date().toISOString().slice(0, 10) + Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!.slice(-20))).slice(0, 24);
}
async function limit(table: string, ip: string, minutes: number, max: number, extra: Any = {}) {
  let q = db.from(table).select('id', { count: 'exact', head: true }).eq('ip_hash', ip).gte(table === 'bk_events' ? 'at' : 'created_at', new Date(Date.now() - minutes * 60e3).toISOString());
  for (const k in extra) q = q.eq(k, extra[k]);
  const { count } = await q; if ((count || 0) >= max) throw new Bad(429, 'rate');
}
const alive = (b: Any) => b && new Date(b.expires_at) > new Date();
async function bySlug(slug: unknown) {
  const s = String(slug || ''); if (!/^[a-z0-9]{10}$/.test(s)) throw new Bad(404, 'no_book');
  const b = must(await db.from('bk_books').select('*').eq('slug', s).maybeSingle()); if (!alive(b)) throw new Bad(404, 'no_book'); return b;
}
async function owned(b0: Any) {
  const b = await bySlug(b0.slug); const k = String(b0.key || '');
  if (!/^[a-z0-9]{24}$/.test(k) || !same(await sha(k), b.key_hash)) throw new Bad(403, 'no_key'); return b;
}
const pub = (b: Any) => ({ slug: b.slug, recipient: b.recipient, occasion: b.occasion, headline: b.headline, signed_by: b.signed_by, ask: b.ask, organizer: b.organizer, theme: b.theme, deadline: b.deadline, open: isOpen(b) });
// a deadline day is open until its end in Israel
const today = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Jerusalem' });
const isOpen = (b: Any) => b.open && (!b.deadline || b.deadline >= today());
async function withPhotos(posts: Any[]) {
  const paths = posts.filter((p) => p.photo).map((p) => p.photo); const map: Any = {};
  if (paths.length) { const d = must(await db.storage.from('bk').createSignedUrls(paths, 6 * 3600)); d.forEach((x: Any) => { if (x.signedUrl) map[x.path] = x.signedUrl; }); }
  return posts.map((p) => ({ id: p.id, name: p.name, body: p.body, color: p.color, hidden: p.hidden, photo: p.photo ? map[p.photo] || null : null }));
}
const count = async (id: string) => (await db.from('bk_posts').select('id', { count: 'exact', head: true }).eq('book_id', id)).count || 0;
function checkFields(b: Any) {
  const f: Any = {};
  if ('recipient' in b) { f.recipient = line(b.recipient, 40); if (!f.recipient) throw new Bad(400, 'recipient'); }
  if ('occasion' in b) { if (!OCC.includes(b.occasion)) throw new Bad(400, 'occasion'); f.occasion = b.occasion; }
  if ('theme' in b) { if (!THEMES.includes(b.theme)) throw new Bad(400, 'theme'); f.theme = b.theme; }
  if ('headline' in b) f.headline = line(b.headline, 80);
  if ('signed_by' in b) f.signed_by = line(b.signed_by, 60);
  if ('organizer' in b) f.organizer = line(b.organizer, 40);
  if ('ask' in b) f.ask = text(b.ask, 300);
  if ('deadline' in b) { const d = String(b.deadline || ''); if (d && (!/^\d{4}-\d{2}-\d{2}$/.test(d) || isNaN(+new Date(d)))) throw new Bad(400, 'deadline'); f.deadline = d || null; }
  if ('open' in b) f.open = b.open === true;
  return f;
}
async function photoOk(book: Any, path: unknown) {
  if (!path) return null; const p = String(path);
  if (!new RegExp(`^${book.id}/[a-z0-9]{20}\\.jpg$`).test(p)) throw new Bad(400, 'photo');
  const d = must(await db.storage.from('bk').list(book.id, { search: p.split('/')[1], limit: 1 })); if (!d.length) throw new Bad(400, 'photo');
  const { count: used } = await db.from('bk_posts').select('id', { count: 'exact', head: true }).eq('photo', p); if (used) throw new Bad(400, 'photo');
  return p;
}
const drop = async (paths: string[]) => { if (paths.length) await db.storage.from('bk').remove(paths); };

// ---- payment page (Morning, the clearing already connected to the business) ----
async function morning(path: string, body?: Any) {
  const keys = must(await db.from('app_secrets').select('k,v').in('k', ['MORNING_API_ID', 'MORNING_API_SECRET'])); const K: Any = {}; keys.forEach((r: Any) => { K[r.k] = r.v; });
  const t = await fetch('https://api.morning.co/idp/v1/oauth/token', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ client_id: K.MORNING_API_ID, client_secret: K.MORNING_API_SECRET, grant_type: 'client_credentials' }) }).then((r) => r.json()).catch(() => ({}));
  const tok = t.accessToken || t.access_token || t.token; if (!tok) return {};
  return await fetch('https://api.greeninvoice.co.il/api/v1' + path, { method: body ? 'POST' : 'GET', headers: { authorization: `Bearer ${tok}`, 'content-type': 'application/json' }, body: body ? JSON.stringify(body) : undefined }).then((r) => r.json()).catch(() => ({}));
}

const A: Record<string, (b: Any, ip: string) => Promise<Any>> = {
  async config() { const s = await settings(); return { price: s.pay.price, free_limit: s.pay.free_limit, live: s.pay.live === true }; },
  async event(b, ip) {
    if (!['view', 'copy', 'share', 'start'].includes(b.kind)) throw new Bad(400, 'kind'); await limit('bk_events', ip, 60, 200);
    must(await db.from('bk_events').insert({ kind: b.kind, page: line(b.page, 80), src: line(b.src, 40), ip_hash: ip })); return { ok: true };
  },
  async create(b, ip) {
    await limit('bk_books', ip, 60, 10);
    const f = checkFields({ recipient: b.recipient, occasion: b.occasion, theme: b.theme || 'party', headline: b.headline, signed_by: b.signed_by, organizer: b.organizer, ask: b.ask, deadline: b.deadline });
    if (f.deadline && f.deadline < today()) throw new Bad(400, 'deadline');
    const key = code(24);
    const r = must(await db.from('bk_books').insert({ ...f, slug: code(10), show_key: code(16), key_hash: await sha(key), src: line(b.src, 40), is_test: b.test === true, ip_hash: ip }).select('slug').single());
    return { slug: r.slug, key };
  },
  async book(b) { const k = await bySlug(b.slug); return { ...pub(k), count: await count(k.id) }; },
  async upload(b, ip) {
    const k = await bySlug(b.slug); if (!isOpen(k)) throw new Bad(409, 'closed');
    const n = (must(await db.storage.from('bk').list(k.id, { limit: 1000 }))).length; if (n >= 600) throw new Bad(409, 'full');
    await limit('bk_events', ip, 60, 40, { kind: 'upload' }); must(await db.from('bk_events').insert({ kind: 'upload', ip_hash: ip }));
    const path = `${k.id}/${code(20)}.jpg`; const d = must(await db.storage.from('bk').createSignedUploadUrl(path)); return { path, url: d.signedUrl };
  },
  async post(b, ip) {
    if (b.website) return { ok: true }; // a hidden field only robots fill in
    const k = await bySlug(b.slug); if (!isOpen(k)) throw new Bad(409, 'closed');
    await limit('bk_posts', ip, 60, 60); if (await count(k.id) >= 500) throw new Bad(409, 'full');
    const name = line(b.name, 40), body = text(b.body, 1500); if (!name) throw new Bad(400, 'name');
    const photo = await photoOk(k, b.photo); if (!body && !photo) throw new Bad(400, 'empty');
    const color = Number.isInteger(b.color) && b.color >= 0 && b.color <= 5 ? b.color : 0; const edit = code(24);
    const r = must(await db.from('bk_posts').insert({ book_id: k.id, name, body, color, photo, edit_hash: await sha(edit), ip_hash: ip }).select('id').single());
    return { id: r.id, edit };
  },
  // the writer changes or removes their own greeting
  async mine(b) {
    const k = await bySlug(b.slug); if (!UUID.test(String(b.id))) throw new Bad(404, 'no_post');
    const p = must(await db.from('bk_posts').select('*').eq('id', b.id).eq('book_id', k.id).maybeSingle());
    if (!p || !same(await sha(String(b.edit || '')), p.edit_hash)) throw new Bad(404, 'no_post');
    if (b.do === 'get') return { name: p.name, body: p.body, color: p.color, has_photo: !!p.photo };
    if (b.do === 'delete') { must(await db.from('bk_posts').delete().eq('id', p.id)); if (p.photo) await drop([p.photo]); return { ok: true }; }
    if (!isOpen(k)) throw new Bad(409, 'closed');
    const body = text(b.body, 1500), name = line(b.name, 40); if (!name) throw new Bad(400, 'name'); if (!body && !p.photo) throw new Bad(400, 'empty');
    must(await db.from('bk_posts').update({ name, body, color: Number.isInteger(b.color) && b.color >= 0 && b.color <= 5 ? b.color : p.color }).eq('id', p.id)); return { ok: true };
  },
  async manage(b) {
    const k = await owned(b); const s = await settings();
    const posts = must(await db.from('bk_posts').select('*').eq('book_id', k.id).order('pos')); 
    return { ...pub(k), open_flag: k.open, show_key: k.show_key, plan: k.plan, views: k.views, shown: !!k.first_shown_at, expires: k.expires_at.slice(0, 10), price: s.pay.price, free_limit: s.pay.free_limit, live: s.pay.live === true, posts: await withPhotos(posts) };
  },
  async update(b) { const k = await owned(b); const f = checkFields(b.set || {}); if (Object.keys(f).length) must(await db.from('bk_books').update(f).eq('id', k.id)); return { ok: true }; },
  async order(b) {
    const k = await owned(b); if (!UUID.test(String(b.id)) || !['up', 'down', 'hide', 'unhide', 'delete'].includes(b.do)) throw new Bad(400, 'do');
    const L = must(await db.from('bk_posts').select('id,pos,photo').eq('book_id', k.id).order('pos')); const i = L.findIndex((x: Any) => x.id === b.id); if (i < 0) throw new Bad(404, 'no_post');
    if (b.do === 'delete') { must(await db.from('bk_posts').delete().eq('id', b.id)); if (L[i].photo) await drop([L[i].photo]); return { ok: true }; }
    if (b.do === 'hide' || b.do === 'unhide') { must(await db.from('bk_posts').update({ hidden: b.do === 'hide' }).eq('id', b.id)); return { ok: true }; }
    const j = b.do === 'up' ? i - 1 : i + 1; if (j < 0 || j >= L.length) return { ok: true };
    must(await db.from('bk_posts').update({ pos: L[j].pos }).eq('id', L[i].id)); must(await db.from('bk_posts').update({ pos: L[i].pos }).eq('id', L[j].id)); return { ok: true };
  },
  async remove(b) {
    const k = await owned(b); const files = must(await db.storage.from('bk').list(k.id, { limit: 1000 }));
    await drop(files.map((f: Any) => `${k.id}/${f.name}`)); must(await db.from('bk_books').delete().eq('id', k.id)); return { ok: true };
  },
  async show(b) {
    const key = String(b.show || ''); if (!/^[a-z0-9]{16}$/.test(key)) throw new Bad(404, 'no_book');
    const k = must(await db.from('bk_books').select('*').eq('show_key', key).maybeSingle()); if (!alive(k)) throw new Bad(404, 'no_book');
    const s = await settings(); let posts = must(await db.from('bk_posts').select('*').eq('book_id', k.id).eq('hidden', false).order('pos'));
    const total = posts.length; if (k.plan !== 'full') posts = posts.slice(0, s.pay.free_limit);
    if (b.preview !== true) must(await db.rpc('bk_view', { p_id: k.id }));
    const { ask: _a, slug: _s, organizer: _o, ...p } = pub(k); return { ...p, plan: k.plan, total, posts: await withPhotos(posts) };
  },
  async checkout(b) {
    const s = await settings(); const k = await owned(b); if (k.plan === 'full') throw new Bad(409, 'has_full');
    if (s.pay.live !== true) throw new Bad(409, 'not_live');
    const email = line(b.email, 120); if (!/^[^@\s<>"]+@[^@\s<>"]+\.[a-z]{2,}$/i.test(email)) throw new Bad(400, 'email');
    const { count: c } = await db.from('bk_orders').select('id', { count: 'exact', head: true }).eq('book_id', k.id).gte('created_at', new Date(Date.now() - 3600e3).toISOString()); if ((c || 0) >= 8) throw new Bad(429, 'rate');
    const pk = code(40); const o = must(await db.from('bk_orders').insert({ book_id: k.id, amount: s.pay.price, email, pay_key_hash: await sha(pk) }).select('id,amount').single());
    const pay = must(await db.from('docs').select('data->morning->>pluginId').match({ coll: 'settings', id: 'pay' }).maybeSingle());
    // the organizer key is never sent out: the return page finds it in the same browser
    const j = await morning('/payments/form', {
      description: `ספר ברכות מלא, ברכתון`, type: 320, lang: 'he', currency: 'ILS', vatType: 0, amount: Number(o.amount), maxPayments: 1, pluginId: pay && pay.pluginId,
      client: { name: k.organizer || email, emails: [email], add: true }, successUrl: `${s.site.base}m/?paid=1&b=${k.slug}`, failureUrl: `${s.site.base}m/?failed=1&b=${k.slug}`,
      notifyUrl: `${Deno.env.get('SUPABASE_URL')}/functions/v1/birkaton-api?paid=${o.id}&k=${pk}`, custom: o.id, remarks: `ברכתון, הזמנה ${o.id}` });
    const url = typeof j.url === 'string' ? j.url : (j.url && (j.url.he || j.url.origin)) || '';
    if (!/^https:\/\//.test(url)) { must(await db.from('bk_orders').update({ status: 'failed' }).eq('id', o.id)); throw new Bad(502, 'pay_unavailable'); }
    return { url };
  },
};

async function paid(u: URL, req: Request) {
  const id = String(u.searchParams.get('paid')), k = String(u.searchParams.get('k') || ''); if (!UUID.test(id) || !/^[a-z0-9]{40}$/.test(k)) return 404;
  const o = must(await db.from('bk_orders').select('pay_key_hash').eq('id', id).maybeSingle()); if (!o || !same(await sha(k), o.pay_key_hash)) return 404;
  const p: Any = await req.json().catch(() => ({})); const amt = Number(p && p.amount); const ref = line(p && (p.transactionId || p.documentId || p.id), 120);
  must(await db.rpc('bk_pay_grant', { p_order: id, p_amount: Number.isFinite(amt) ? amt : null, p_ref: ref })); return 200;
}

Deno.serve(async (req) => {
  const o = req.headers.get('origin') || '';
  const h: Any = { 'access-control-allow-origin': ORIGINS.includes(o) ? o : ORIGINS[1], 'access-control-allow-headers': 'content-type', 'access-control-allow-methods': 'POST, OPTIONS', vary: 'Origin', 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' };
  const out = (s: number, b: unknown) => new Response(JSON.stringify(b), { status: s, headers: h });
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: h });
  if (req.method !== 'POST') return out(405, { error: 'method' });
  try {
    const u = new URL(req.url); if (u.searchParams.has('paid')) { const s = await paid(u, req); return out(s, { ok: s === 200 }); }
    const raw = await req.text(); if (raw.length > 12000) return out(413, { error: 'big' });
    let b: Any; try { b = JSON.parse(raw); } catch { return out(400, { error: 'json' }); }
    if (!b || typeof b !== 'object' || !Object.hasOwn(A, b.a)) return out(400, { error: 'action' });
    return out(200, await A[b.a](b, await ipHash(req)));
  } catch (e) { if (e instanceof Bad) return out(e.status, { error: e.code }); console.error(e); return out(500, { error: 'server' }); }
});
