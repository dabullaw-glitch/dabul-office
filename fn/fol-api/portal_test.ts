// Self test of layer 3 (TEST MODE ONLY): forum question -> code -> publish -> lawyer answer (rules) -> vote,
// news intake rules, article intake rules, ranking scan on throwaway firms + report email to the outbox, rank notice
// to a claimed owner (outbox), opt-out link. Everything it creates is removed at the end. No real mail leaves.
import { Any, admin, randKey, emailHash } from './common.ts';
import * as F from './flows.ts';
import * as P from './portal.ts';

export async function portalSelftest(S0: Any): Promise<F.R> {
  if (S0.test_mode !== true) return [409, { error: 'only_in_test_mode' }];
  const R: Any[] = []; const ok = (name: string, pass: boolean, extra: Any = '') => R.push({ name, pass: !!pass, extra: pass ? undefined : extra });
  const tag = 'pt' + randKey(3);
  const S: Any = { ...S0, test_mode: true, _selftest: true, quiet: true, noMail: true, notify: { telegram: false } };
  let n = 0; const anon = () => new Request('https://x', { method: 'POST', headers: { 'x-forwarded-for': `10.91.${++n % 250}.${Math.floor(Math.random() * 250)}` } });
  const auth = (tok: string) => new Request('https://x', { method: 'POST', headers: { authorization: 'Bearer ' + tok, 'x-forwarded-for': `10.92.0.${++n % 250}` } });
  const firmIds: string[] = []; const users: string[] = []; const topics: string[] = []; const year = 2099;
  const codeOf = async (ref: string) => { const { data } = await admin().from('fol_mail_log').select('html').eq('ref', ref).eq('template', 'forum_code').order('at', { ascending: false }).limit(1); const m = String(data?.[0]?.html || '').match(/letter-spacing:6px[^>]*>(\d{6})</); return m ? m[1] : ''; };
  try {
    // firms: A claimed with an owner, B not claimed
    const mk = async (k: string, extra: Any) => { const { data } = await admin().from('fol_firms').insert({ slug: `${tag}-${k}`, name: `בדיקה ${tag} ${k}`, city_slug: 'tel-aviv', areas: ['real-estate'], source: 'self', is_test: true, status: 'published', ...extra }).select('id').single(); firmIds.push(data.id); return data.id; };
    const A = await mk('a', { claimed: true, site_ok: true, address: 'רחוב 1', phone: '0312345678', hours: { sun: '9-17' }, extended: { founded: '2005', about: 'תיאור' } });
    const B = await mk('b', {});
    const email = `${tag}-owner@example.com`;
    const uid = await F.ensureUser(email); users.push(uid!);
    await admin().from('fol_firm_users').insert({ firm_id: A, user_id: uid, email, role: 'owner' });
    const sess = await F.sessionFor(email); ok('owner session', !!sess?.access_token);

    // forum: ask -> code -> publish
    const [a1, q1] = await P.forumAsk(anon(), { forum: 'real-estate', title: 'שאלה לבדיקה על מסירת דירה', body: 'המוכר לא מסר את הדירה במועד שנקבע בחוזה. מה אפשר לעשות?', email: `${tag}-asker@example.com`, consent: true, notify: true }, S);
    ok('forum question accepted (pending until code)', a1 === 200 && !!q1.id, q1); if (q1.id) topics.push(q1.id);
    const [bad] = await P.forumAsk(anon(), { forum: 'real-estate', title: 'קצר', body: 'קצר', email: 'x', consent: true }, S); ok('short / bad question refused', bad === 400);
    const [w] = await P.forumVerify(anon(), { id: q1.id, code: '000000' }, S); const code = await codeOf(q1.id);
    const [v1, vr] = await P.forumVerify(anon(), { id: q1.id, code }, S);
    ok('wrong code refused, right code publishes', w === 400 && v1 === 200 && vr.status === 'published', vr);
    const [h1, hq] = await P.forumAsk(anon(), { forum: 'real-estate', title: 'שאלה עם טלפון בגוף השאלה', body: 'תתקשרו אליי 050-1234567 בבקשה, יש לי שאלה על חוזה', email: `${tag}-a2@example.com`, consent: true }, S);
    if (hq.id) topics.push(hq.id);
    const [, hv] = await P.forumVerify(anon(), { id: hq.id, code: await codeOf(hq.id) }, S);
    ok('question with a phone number waits for a person', h1 === 200 && hv.status === 'pending', hv);

    // answers: rules, contact details, owner only, once
    const tok = sess?.access_token || '';
    const [r1, rr] = await P.forumAnswer(auth(tok), { firm: A, topic: q1.id, body: 'אנחנו המשרד הכי טוב ונבטיח לכם הצלחה בתיק הזה בלי שום ספק בכלל.' }, S);
    ok('answer with superlative / promise refused', r1 === 400 && rr.error === 'rules', rr);
    const [r2] = await P.forumAnswer(auth(tok), { firm: A, topic: q1.id, body: 'כדאי לבדוק את סעיף הפיצוי המוסכם בחוזה. התקשרו 03-1234567 לפרטים נוספים.' }, S);
    ok('answer with a phone number refused', r2 === 400);
    const [r3, ra] = await P.forumAnswer(auth(tok), { firm: A, topic: q1.id, body: 'כדאי לבדוק את סעיף הפיצוי המוסכם בחוזה ואת המועד שנקבע למסירה, ולשלוח דרישה בכתב.' }, S);
    ok('valid answer published', r3 === 200 && !!ra.id, ra);
    const [r4] = await P.forumAnswer(auth(tok), { firm: A, topic: q1.id, body: 'תשובה נוספת מאותו משרד לאותה שאלה, שאמורה להיחסם כי כבר ענינו.' }, S);
    ok('one answer per firm per question', r4 === 409);
    const [r5] = await P.forumAnswer(auth(tok), { firm: B, topic: q1.id, body: 'ניסיון לענות בשם משרד שאינו שלי, שאמור להיחסם על ידי השרת.' }, S);
    ok('cannot answer for another firm', r5 === 403);
    const { data: tp } = await admin().from('fol_forum_topics').select('answers_count,moderation').eq('id', q1.id).single();
    ok('answer count updated, asker notified once and address removed', tp.answers_count === 1 && !tp.moderation.notify && !!tp.moderation.notified_at, tp);
    const [, v] = await P.forumVote(anon(), { answer: ra.id }, S); const [, v2] = await P.forumVote(anon(), { answer: ra.id }, S);
    ok('helpful votes counted', v.helpful >= 1 && v2.helpful >= 1, [v, v2]);

    // news and articles intake
    const [, nw] = await P.newsAdd(S, { test: true, items: [
      { title: 'עדכון בדיקה מהרשות השופטת על נוהל חדש', summary: 'זהו סיכום בדיקה בשפה פשוטה של הודעה רשמית, עם קישור למקור. הסיכום נכתב במילים שלנו.', source_url: `https://www.gov.il/he/${tag}`, source_name: 'בדיקה', kind: 'procedure', area_slugs: ['real-estate'] },
      { title: 'ידיעה ממקור שאינו רשמי לבדיקה', summary: 'הסיכום הזה אמור להיחסם כי המקור אינו אתר רשמי של המדינה או של בתי המשפט.', source_url: 'https://example.com/x' },
      { title: 'ידיעה עם לשון הפלגה לבדיקה', summary: 'המשרד הטוב ביותר בארץ זכה בתיק, וזו ידיעה שאמורה להישמר כטיוטה בגלל הניסוח.', source_url: `https://www.gov.il/he/${tag}-2` }] });
    ok('news: official source published, other source refused, superlative kept as draft', nw.items[0].status === 'published' && nw.items[1].error === 'source' && nw.items[2].status === 'draft', nw.items);
    const [ar1] = await P.articleAdd(S, { test: true, slug: `${tag}-art`, title: 'מאמר בדיקה קצר', description: 'תיאור קצר', area_slug: 'real-estate', body_md: 'קצר' });
    ok('article too short refused', ar1 === 400);

    // ranking: 6 verified reviews for A, 2 for B, scan in test mode
    const rv = (firm: string, k: number, rating: number) => ({ firm_id: firm, rating, body: 'חוות דעת לבדיקה', author_display: 'בודק', area_slug: 'real-estate', verified_method: 'invite', verified_at: new Date().toISOString(), status: 'published', is_test: true, published_at: new Date(Date.now() - k * 40 * 86400e3).toISOString(), ip_hash: `${tag}-${firm}-${k}` });
    await admin().from('fol_reviews').insert([...[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((k) => rv(A, k, 5)), rv(B, 1, 4), rv(B, 2, 4)]);
    await admin().from('fol_rank_cycles').upsert({ year, phase: 'review', tiers: { 1: 80, 2: 40 } }, { onConflict: 'year' });
    await admin().from('fol_rank_applications').insert({ year, firm_id: A, area_slug: 'real-estate', summary: 'תיק מועמדות לבדיקה, עם תיאור של סוגי העסקאות שהמשרד מלווה ושל דרך העבודה.', cases: [{ title: 'עסקה', text: 'תיאור עסקה לבדיקה באורך מספיק כדי להיחשב' }], status: 'accepted', is_test: true });
    const [s1, sr] = await P.rankScan(S, year, true);
    const { data: ents } = await admin().from('fol_rank_entries').select('firm_id,selected,tier,score,parts').eq('year', year).eq('is_test', true);
    const ea = (ents || []).find((e: Any) => e.firm_id === A), eb = (ents || []).find((e: Any) => e.firm_id === B);
    ok('scan scores both firms; A selected, B below the review minimum', s1 === 200 && ea?.selected && !eb?.selected, { sr, ea, eb });
    ok('score parts: reviews, forum answer, tenure, profile, application', ea && ea.parts.forum > 0 && ea.parts.tenure > 0 && ea.parts.profile === 10 && ea.parts.application > 0, ea?.parts);
    const { count: rep } = await admin().from('fol_mail_log').select('id', { count: 'exact', head: true }).eq('template', 'rank_report').eq('ref', 'rank-' + year);
    ok('report email made (outbox in test mode)', (rep || 0) >= 1);
    const nt = await P.rankNotify(S, year, true);
    const { data: orow } = await admin().from('fol_outreach').select('firm_id,status,basis').eq('year', year);
    ok('notice only to the claimed owner (outbox), unclaimed firm skipped', nt.sent === 1 && (orow || []).some((o: Any) => o.firm_id === A && o.status === 'outbox'), { nt, orow });
    const [o1] = await P.optout({ e: await emailHash(email), t: 'bad' }); ok('opt-out link with a wrong token refused', o1 === 400);
  } catch (e) { ok('no exception', false, String(e)); }
  finally {
    await admin().from('fol_outreach').delete().eq('year', year);
    await admin().from('fol_rank_entries').delete().eq('year', year);
    await admin().from('fol_rank_applications').delete().eq('year', year);
    await admin().from('fol_rank_cycles').delete().eq('year', year);
    await admin().from('fol_news').delete().like('source_url', `%${tag}%`);
    await admin().from('fol_articles').delete().like('slug', `${tag}%`);
    if (topics.length) { await admin().from('fol_codes').delete().in('ref_id', topics); await admin().from('fol_forum_topics').delete().in('id', topics); }
    if (firmIds.length) await admin().from('fol_firms').delete().in('id', firmIds);
    for (const u of users) if (u) await admin().auth.admin.deleteUser(u).catch(() => null);
    await admin().from('fol_mail_log').delete().eq('is_test', true).in('template', ['forum_code', 'forum_answered', 'rank_report', 'rank_selected']).gte('at', new Date(Date.now() - 3600e3).toISOString());
  }
  const failed = R.filter((r) => !r.pass);
  return [200, { passed: R.length - failed.length, total: R.length, failed }];
}
