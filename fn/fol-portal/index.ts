// fol-portal: layer 3 of the lawyers directory (forums, legal news, articles intake, yearly ranking). 6.12.2026.
// Separate edge function so the commerce function (fol-api) is not redeployed. verify_jwt off: every action checks
// its own proof (owner session, one-time code, cron secret, signed opt-out link). Source: ../fol-api/portal.ts.
//  POST {action: forum_ask | forum_verify | forum_answer | forum_vote | rank_apply | optout | admin_portal, ...}
//  POST ?step=daily | news_add | article_add | rank_scan | admin | selftest (x-cron-secret)
import { Any, loadSecrets, env, settings, corsFor, sameText } from '../fol-api/common.ts';
import * as P from '../fol-api/portal.ts';
import { portalSelftest } from '../fol-api/portal_test.ts';

Deno.serve(async (req) => {
  let S: Any = { test_mode: true };
  try { S = await settings(); } catch { /* defaults: test mode */ }
  const cors = corsFor(req, S.launch);
  const out = (status: number, body: unknown) => new Response(JSON.stringify(body), { status, headers: { ...cors, 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (req.method !== 'POST') return out(405, { error: 'method' });
  try {
    await loadSecrets();
    const step = new URL(req.url).searchParams.get('step') || '';
    if (step) {
      const sec = req.headers.get('x-cron-secret') || '';
      if (!env('CRON_SECRET') || !sameText(sec, env('CRON_SECRET'))) return out(401, { error: 'auth' });
      const b: Any = await req.json().catch(() => ({}));
      if (step === 'daily') return out(200, { ok: true, rank: await P.rankDaily(S) });
      if (step === 'news_add') { const [s, r] = await P.newsAdd(S, b); return out(s, r); }
      if (step === 'article_add') { const [s, r] = await P.articleAdd(S, b); return out(s, r); }
      if (step === 'rank_scan') { const [s, r] = await P.rankScan(S, Number(b.year), b.test === true); return out(s, r); }
      if (step === 'selftest') { const [s, r] = await portalSelftest(S); return out(s, r); }
      // the owner's scheduled automation: forum, news and ranking queue ops (not the ranking calendar)
      if (step === 'admin') { if (['rank_cycle_set'].includes(String(b.op || ''))) return out(403, { error: 'not_admin' }); const [s, r] = await P.adminPortal(req, b, S, true); return out(s, r); }
      return out(404, { error: 'step' });
    }
    const b: Any = await req.json().catch(() => ({}));
    const A: Record<string, () => Promise<[number, Any]>> = {
      forum_ask: () => P.forumAsk(req, b, S),
      forum_verify: () => P.forumVerify(req, b, S),
      forum_answer: () => P.forumAnswer(req, b, S),
      forum_vote: () => P.forumVote(req, b, S),
      rank_apply: () => P.rankApply(req, b, S),
      optout: () => P.optout(b),
      admin_portal: () => P.adminPortal(req, b, S),
    };
    const fn = A[String(b.action || '')]; if (!fn) return out(400, { error: 'action' });
    const [s, r] = await fn(); return out(s, r);
  } catch (e) { console.error(e); return out(500, { error: 'server' }); }
});
