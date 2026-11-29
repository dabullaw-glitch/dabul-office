// gbpreviews (29.11.2026): READ ONLY. Returns the office's Google reviews with their text (name, stars, text, date),
// for the testimonials page (Yakir asked for 40 reviews with their text on the page). Changes nothing on Google.
// POST {max?:number} with x-cron-secret -> {total, avg, items:[{name, star, text, at, photo}]}
import { createClient } from 'npm:@supabase/supabase-js@2';
// deno-lint-ignore no-explicit-any
type Any = any;
const S: Record<string, string> = {};
const env = (k: string) => Deno.env.get(k) || S[k] || '';
let _a: Any = null;
const admin = () => _a || (_a = createClient(env('SUPABASE_URL'), env('SUPABASE_SERVICE_ROLE_KEY'), { auth: { persistSession: false } }));
const json = (d: unknown, s = 200) => new Response(JSON.stringify(d), { status: s, headers: { 'content-type': 'application/json; charset=utf-8' } });
const STARS: Record<string, number> = { ONE: 1, TWO: 2, THREE: 3, FOUR: 4, FIVE: 5 };
// Google adds "(Translated by Google) ... (Original) ..." to some comments: keep the original words only
const original = (c: string) => { const i = c.indexOf('(Original)'); if (i >= 0) return c.slice(i + 10).trim(); return c.replace(/\(Translated by Google\)[\s\S]*$/, '').trim(); };
Deno.serve(async (req) => {
  const { data } = await admin().from('app_secrets').select('k,v'); (data || []).forEach((r: Any) => { S[r.k] = r.v; });
  if (!env('CRON_SECRET') || req.headers.get('x-cron-secret') !== env('CRON_SECRET')) return json({ error: 'unauthorized' }, 401);
  const b = await req.json().catch(() => ({}));
  const max = Math.min(200, Math.max(1, Number(b.max) || 100));
  const r0 = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ client_id: env('GBP_CLIENT_ID'), client_secret: env('GBP_CLIENT_SECRET'), refresh_token: env('GBP_REFRESH_TOKEN'), grant_type: 'refresh_token' }) });
  const tk = await r0.json(); if (!tk.access_token) return json({ error: 'token ' + r0.status }, 502);
  const { data: st } = await admin().from('docs').select('data').match({ coll: 'settings', id: 'gbp' }).maybeSingle();
  const acc = String(st?.data?.api?.accountId || '').replace(/^accounts\//, ''), loc = String(st?.data?.api?.locationId || '').replace(/^locations\//, '');
  const items: Any[] = []; let page = '', total = 0, avg = 0;
  for (let i = 0; i < 6 && items.length < max; i++) {
    const r = await fetch(`https://mybusiness.googleapis.com/v4/accounts/${acc}/locations/${loc}/reviews?pageSize=50&orderBy=updateTime%20desc${page ? '&pageToken=' + page : ''}`, { headers: { authorization: 'Bearer ' + tk.access_token } });
    const j = await r.json().catch(() => ({})); if (!r.ok) return json({ error: 'reviews ' + r.status }, 502);
    total = j.totalReviewCount || total; avg = j.averageRating || avg;
    for (const x of (j.reviews || [])) items.push({ name: x.reviewer?.displayName || '', photo: x.reviewer?.profilePhotoUrl || '', star: STARS[x.starRating] || 0, text: original(String(x.comment || '')), at: String(x.createTime || '').slice(0, 10) });
    page = j.nextPageToken || ''; if (!page) break;
  }
  return json({ total, avg, items: items.slice(0, max) });
});
