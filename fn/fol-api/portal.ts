// fol-api, layer 3 (6.12.2026): forums, legal news intake, article intake (3 a week), the yearly ranking
// ("נבחרי השנה": automatic scan, report email to the admin, approval, notices to selected firms, opt-out).
// Same rules as the rest of fol-api: every write here is validated on the server, rate limited, and runs with the
// service role; the public reads only published rows (RLS). TEST MODE: mail goes only to mail.test_to, else outbox.
import { Any, admin, clip, sha256, okEmail, emailHash, maskEmail, rate, audit, ipKey, sendMail, notifyAdmin, hmac, sameText, siteBase, brandName, esc, heDate } from './common.ts';
import { R, tplFor, userFrom } from './flows.ts';
import { adIssues, normText, reviewIssues, reviewBlocked } from './rules.ts';

const lower = (e: unknown) => String(e || '').trim().toLowerCase();
const UUIDRE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const isAdmin = async (uid: string) => (await admin().rpc('fol_is_admin', { uid })).data === true;
// a short, stable latin slug for Hebrew titles (the page path keeps the Hebrew title in the URL text of the site)
const slugOf = (prefix: string) => `${prefix}-${Date.now().toString(36)}${Math.floor(Math.random() * 1296).toString(36).padStart(2, '0')}`;

// ---------- codes (forum questions) ----------
async function newCode(purpose: string, ref: string) {
  const a = new Uint32Array(1); crypto.getRandomValues(a); const c = String(a[0] % 1_000_000).padStart(6, '0');
  await admin().from('fol_codes').insert({ purpose, ref_id: ref, code_hash: await sha256(c + ':' + ref), expires_at: new Date(Date.now() + 30 * 60e3).toISOString() });
  return c;
}
async function useCode(purpose: string, ref: string, c: string): Promise<string> {
  if (!UUIDRE.test(ref) || !/^\d{6}$/.test(String(c))) return 'code';
  const { data: rows } = await admin().from('fol_codes').select('*').eq('purpose', purpose).eq('ref_id', ref).is('used_at', null).order('created_at', { ascending: false }).limit(1);
  const r = rows && rows[0]; if (!r) return 'code';
  if (new Date(r.expires_at).getTime() < Date.now()) return 'expired';
  if (r.attempts >= 5) return 'attempts';
  const ok = sameText(await sha256(String(c) + ':' + ref), r.code_hash);
  await admin().from('fol_codes').update(ok ? { used_at: new Date().toISOString(), attempts: r.attempts + 1 } : { attempts: r.attempts + 1 }).eq('id', r.id);
  return ok ? '' : 'code';
}

// ---------- mail (Hebrew, simple, no dashes, no superlatives) ----------
function frame(S: Any, title: string, inner: string) {
  const brand = brandName(S), site = siteBase(S.launch);
  return `<!doctype html><html lang="he" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title></head>
<body style="margin:0;background:#E4E7E1;font-family:Arial,Helvetica,sans-serif;color:#16202A">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#E4E7E1"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;background:#FFFFFF">
<tr><td style="background:#1F4B40;color:#FFFFFF;padding:16px 24px;font-size:20px;font-weight:bold;text-align:right">${esc(brand)}</td></tr>
${S.test_mode ? `<tr><td style="background:#FFF4D6;color:#6B4E00;padding:8px 24px;font-size:13px;text-align:right">מצב בדיקה: ההודעה לא נשלחה לאף אחד מחוץ לרשימת הבדיקה.</td></tr>` : ''}
<tr><td style="padding:24px;font-size:15px;line-height:1.65;text-align:right">${inner}</td></tr>
<tr><td style="padding:14px 24px;border-top:1px solid #E4E7E1;font-size:12px;color:#5B6470;text-align:right">${esc(brand)} הוא מדריך משרדי עורכי דין ואתר מידע משפטי כללי.<br><a href="${esc(site)}" style="color:#1F4B40">${esc(site)}</a></td></tr>
</table></td></tr></table></body></html>`;
}
const M = (S: Any, template: string, subject: string, inner: string) => ({ template, subject: (S.test_mode ? '[בדיקה] ' : '') + subject, html: frame(S, subject, inner) });
const codeBox = (c: string) => `<p style="font-size:30px;letter-spacing:6px;font-weight:bold;margin:18px 0;direction:ltr;text-align:right">${esc(c)}</p>`;
const btn = (href: string, text: string) => `<p style="margin:20px 0"><a href="${esc(href)}" style="background:#1F4B40;color:#FFFFFF;text-decoration:none;padding:12px 22px;display:inline-block;font-weight:bold">${esc(text)}</a></p>`;
const page = (S: Any, path: string) => siteBase(S.launch) + encodeURI(path);

// ---------- forums ----------
export async function forumAsk(req: Request, b: Any, S: Any): Promise<R> {
  if (!S._selftest && !(await rate('forum_ask', await ipKey(req), 3))) return [429, { error: 'rate' }];
  if (b.website_hp) return [200, { ok: true }];
  const { data: fm } = await admin().from('fol_forums').select('slug,name,published').eq('slug', clip(b.forum, 60)).maybeSingle();
  if (!fm || !fm.published) return [404, { error: 'forum' }];
  const title = normText(b.title, 140), body = normText(b.body, 4000), e = lower(b.email);
  if (title.length < 8) return [400, { error: 'title_short' }];
  if (body.length < 20) return [400, { error: 'body_short' }];
  if (!okEmail(e)) return [400, { error: 'email' }];
  if (b.consent !== true) return [400, { error: 'consent' }];
  if (reviewBlocked(title, body)) return [400, { error: 'words' }];
  const issues = reviewIssues(title, body); // links, phones, emails, case numbers, abuse: a person looks before it goes up
  const { data: t, error } = await admin().from('fol_forum_topics').insert({
    forum_slug: fm.slug, slug: slugOf('q'), title, body, city_slug: clip(b.city, 60) || null,
    email_hash: await emailHash(e), ip_hash: await ipKey(req), status: 'pending', is_test: !!S._selftest,
    moderation: { verified: false, issues, notify: b.notify === true ? e : null },
  }).select('id').single();
  if (error) { console.error(error); return [500, { error: 'topic' }]; }
  const code = await newCode('forum', t.id);
  await sendMail(S, e, M(S, 'forum_code', 'קוד אימות לשאלה שלכם', `<p>שלום,</p><p>כדי שהשאלה "${esc(title)}" תעלה לפורום, הקלידו את הקוד:</p>${codeBox(code)}<p style="font-size:13px;color:#5B6470">הקוד תקף ל־30 דקות. כתובת המייל לא מתפרסמת.</p>`), t.id, !!S._selftest);
  return [200, { ok: true, id: t.id }];
}
export async function forumVerify(req: Request, b: Any, S: Any): Promise<R> {
  if (!S._selftest && !(await rate('forum_verify', await ipKey(req), 20))) return [429, { error: 'rate' }];
  const id = String(b.id || ''); const why = await useCode('forum', id, String(b.code || '')); if (why) return [400, { error: why }];
  const { data: t } = await admin().from('fol_forum_topics').select('*').eq('id', id).single();
  if (t.status !== 'pending' || t.moderation?.verified) return [200, { ok: true, status: t.status }];
  const held = Array.isArray(t.moderation?.issues) && t.moderation.issues.length > 0;
  const now = new Date().toISOString();
  await admin().from('fol_forum_topics').update({ status: held ? 'pending' : 'published', published_at: held ? null : now, moderation: { ...t.moderation, verified: true, verified_at: now } }).eq('id', id);
  if (!held) await notifyModerator(S, id);
  if (held) await notifyAdmin(S, M(S, 'admin', 'שאלה בפורום ממתינה לבדיקה', `<p>סיבות: ${esc(t.moderation.issues.join(', '))}</p><p>${esc(t.title)}</p>`), 'שאלה בפורום ממתינה לבדיקה', id, t.is_test);
  return [200, { ok: true, status: held ? 'pending' : 'published', slug: t.slug }];
}
// the forum's moderator firm (paid, "מנהל הפורום") gets one mail per new published question, to answer quickly
export async function notifyModerator(S: Any, topicId: string) {
  const { data: t } = await admin().from('fol_forum_topics').select('id,title,slug,forum_slug,is_test').eq('id', topicId).maybeSingle();
  if (!t) return 0;
  const { data: fm } = await admin().from('fol_forums').select('name,moderator_firm_id,moderator_until').eq('slug', t.forum_slug).maybeSingle();
  if (!fm?.moderator_firm_id || !fm.moderator_until || fm.moderator_until < new Date().toISOString().slice(0, 10)) return 0;
  const { data: us } = await admin().from('fol_firm_users').select('email').eq('firm_id', fm.moderator_firm_id);
  let n = 0;
  for (const u of us || []) if (okEmail(u.email)) {
    await sendMail(S, u.email, M(S, 'forum_moderator', `שאלה חדשה בפורום ${fm.name}`, `<p>שלום,</p><p>נשאלה שאלה חדשה בפורום שאתם מנהלים:</p><p><strong>${esc(t.title)}</strong></p>${btn(page(S, `שאלו-עורך-דין/שאלה/${t.slug}/`), 'לשאלה ולמתן תשובה')}<p style="font-size:13px;color:#5B6470">התשובה שלכם תסומן "מנהל הפורום".</p>`), t.id, t.is_test); n++;
  }
  return n;
}
// a lawyer answers: signed in, owner of a published, claimed firm; the answer follows the Bar's advertising rules
export async function forumAnswer(req: Request, b: Any, S: Any): Promise<R> {
  const u = await userFrom(req); if (!u) return [401, { error: 'login' }];
  const firmId = String(b.firm || ''); if (!UUIDRE.test(firmId)) return [400, { error: 'firm' }];
  const { data: own } = await admin().from('fol_firm_users').select('firm_id').eq('firm_id', firmId).eq('user_id', u.id).maybeSingle();
  if (!own) return [403, { error: 'not_owner' }];
  const { data: f } = await admin().from('fol_firms').select('id,status,claimed,is_test').eq('id', firmId).single();
  if (f.status !== 'published' || !f.claimed) return [403, { error: 'firm_not_active' }];
  if (!S._selftest && !(await rate('forum_answer', firmId, 30, 86400))) return [429, { error: 'rate' }];
  const { data: t } = await admin().from('fol_forum_topics').select('id,status,title,moderation,slug,is_test').eq('id', clip(b.topic, 40)).maybeSingle();
  if (!t || t.status !== 'published') return [404, { error: 'topic' }];
  const body = normText(b.body, 5000);
  if (body.length < 40) return [400, { error: 'body_short' }];
  const issues = adIssues(body);
  const contact = reviewIssues('', body).filter((x) => ['link', 'email', 'phone'].includes(x));
  if (contact.length) issues.push('בתשובה לא כותבים טלפון, מייל או קישור. פרטי הקשר מופיעים בכרטיס המשרד.');
  if (issues.length) return [400, { error: 'rules', issues }];
  const { count: twice } = await admin().from('fol_forum_answers').select('id', { count: 'exact', head: true }).eq('topic_id', t.id).eq('firm_id', firmId);
  if ((twice || 0) > 0) return [409, { error: 'already_answered' }];
  const now = new Date().toISOString();
  const { data: a, error } = await admin().from('fol_forum_answers').insert({ topic_id: t.id, firm_id: firmId, user_id: u.id, body, status: 'published', published_at: now, is_test: f.is_test || t.is_test }).select('id').single();
  if (error) { console.error(error); return [500, { error: 'answer' }]; }
  await admin().rpc('fol_forum_refresh', { p_topic: t.id });
  // the asker asked to be told: one note on the first answer, then the address is removed
  const to = t.moderation?.notify;
  if (to && okEmail(to)) {
    await sendMail(S, to, M(S, 'forum_answered', 'יש תשובה לשאלה שלכם', `<p>שלום,</p><p>עורך דין ענה על השאלה "${esc(t.title)}".</p>${btn(page(S, `שאלו-עורך-דין/שאלה/${t.slug}/`), 'לקריאת התשובה')}<p style="font-size:13px;color:#5B6470">זו ההודעה היחידה שתקבלו על השאלה הזו. הכתובת נמחקה מהמערכת.</p>`), t.id, t.is_test);
    await admin().from('fol_forum_topics').update({ moderation: { ...t.moderation, notify: null, notified_at: now } }).eq('id', t.id);
  }
  return [200, { ok: true, id: a.id }];
}
export async function forumVote(req: Request, b: Any, S: Any): Promise<R> {
  const id = String(b.answer || ''); if (!UUIDRE.test(id)) return [400, { error: 'answer' }];
  const voter = await sha256((await ipKey(req)) + ':vote:' + id);
  if (!S._selftest && !(await rate('forum_vote', await ipKey(req), 40))) return [429, { error: 'rate' }];
  const { data: a } = await admin().from('fol_forum_answers').select('id,status,helpful').eq('id', id).maybeSingle();
  if (!a || a.status !== 'published') return [404, { error: 'answer' }];
  const { error } = await admin().from('fol_forum_votes').insert({ answer_id: id, voter_hash: voter });
  if (error) return [200, { ok: true, again: true }];
  const { count } = await admin().from('fol_forum_votes').select('answer_id', { count: 'exact', head: true }).eq('answer_id', id);
  await admin().from('fol_forum_answers').update({ helpful: count || 0 }).eq('id', id);
  return [200, { ok: true, helpful: count || 0 }];
}

// ---------- news and articles, handed in by the scheduled writers (cron secret) ----------
// official sources only; the text is our own summary with a link to the source
// news sources (owner's decision 7.12.2026): official bodies plus reliable news and legal-information sites. Items are
// written in our own words, and every item shows the source name and a link to it (credit).
const NEWS_HOSTS = /(^|\.)(gov\.il|nevo\.co\.il|israelbar\.org\.il|boi\.org\.il|kolzchut\.org\.il|psakdin\.co\.il|globes\.co\.il|calcalist\.co\.il|themarker\.com|haaretz\.co\.il|ynet\.co\.il|mako\.co\.il|n12\.co\.il|kan\.org\.il|walla\.co\.il|maariv\.co\.il|israelhayom\.co\.il|davar1\.co\.il|bizportal\.co\.il|ice\.co\.il|news1\.co\.il|makorrishon\.co\.il)$/i;
const hostOf = (u: string) => { try { return new URL(u).hostname.toLowerCase(); } catch { return ''; } };
const DASH = /[–—]/;
function textIssues(...parts: string[]) {
  const t = parts.join(' ');
  const out = adIssues(t).filter((x) => !x.includes('מוביל')); // "leading" may appear in news text about others; superlatives, "expert" and promises may not
  if (DASH.test(t)) out.push('dash');
  return out;
}
export async function newsAdd(S: Any, b: Any): Promise<R> {
  const items: Any[] = Array.isArray(b.items) ? b.items.slice(0, 20) : [];
  const res: Any[] = [];
  for (const x of items) {
    const title = normText(x.title, 160), summary = normText(x.summary, 700), body = normText(x.body_md, 6000) || null;
    const url = String(x.source_url || ''); const host = hostOf(url);
    const kind = ['news', 'ruling', 'law', 'regulation', 'procedure'].includes(x.kind) ? x.kind : 'news';
    if (title.length < 10 || summary.length < 40) { res.push({ title, error: 'short' }); continue; }
    if (!url.startsWith('https://') || !NEWS_HOSTS.test(host)) { res.push({ title, error: 'source' }); continue; }
    const issues = textIssues(title, summary, body || '');
    const { data: areas } = await admin().from('fol_areas').select('slug').in('slug', (Array.isArray(x.area_slugs) ? x.area_slugs : []).slice(0, 4).map(String));
    const row = { slug: slugOf('n'), kind, title, summary, body_md: body, source_name: normText(x.source_name, 80) || host, source_url: url,
      area_slugs: (areas || []).map((a: Any) => a.slug), status: issues.length ? 'draft' : 'published', published_at: issues.length ? null : new Date().toISOString(), is_test: !!b.test };
    const { error } = await admin().from('fol_news').insert(row);
    res.push({ title, status: error ? 'duplicate_or_error' : row.status, issues });
  }
  return [200, { ok: true, items: res }];
}
export async function articleAdd(S: Any, b: Any): Promise<R> {
  const slug = String(b.slug || ''); if (!/^[a-z0-9-]{2,90}$/.test(slug)) return [400, { error: 'slug' }];
  const title = normText(b.title, 140), description = normText(b.description, 200), body = String(b.body_md || '').replace(/\r/g, '').slice(0, 60000);
  if (title.length < 10 || description.length < 50 || body.length < 2500) return [400, { error: 'short' }];
  const issues = textIssues(title, description, body);
  const sources = (Array.isArray(b.sources) ? b.sources : []).filter((s: Any) => s && /^https:\/\//.test(String(s.url))).slice(0, 12).map((s: Any) => ({ title: normText(s.title, 160), url: String(s.url).slice(0, 400) }));
  if (sources.length < 2) issues.push('sources');
  const { data: area } = await admin().from('fol_areas').select('slug').eq('slug', clip(b.area_slug, 60)).maybeSingle();
  if (!area) return [400, { error: 'area' }];
  const { data: au } = await admin().from('fol_authors').select('slug').eq('slug', clip(b.author_slug || 'editorial', 60)).maybeSingle();
  if (!au) return [400, { error: 'author' }];
  const when = b.published_at && !isNaN(Date.parse(b.published_at)) ? new Date(b.published_at).toISOString() : new Date().toISOString();
  const faq = (Array.isArray(b.faq) ? b.faq : []).slice(0, 8).map((q: Any) => ({ q: normText(q.q, 200), a: normText(q.a, 1200) })).filter((q: Any) => q.q && q.a);
  const { error } = await admin().from('fol_articles').insert({ slug, title, description, kind: b.kind === 'guide' ? 'guide' : 'article', area_slug: area.slug,
    author_slug: au.slug, reviewer_slug: null, body_md: body, sources, faq, status: issues.length ? 'draft' : 'published', published_at: when, is_test: !!b.test });
  if (error) return [409, { error: 'exists_or_invalid' }];
  if (b.queue_id && UUIDRE.test(String(b.queue_id))) await admin().from('fol_article_queue').update({ status: 'done', article_slug: slug, done_at: new Date().toISOString() }).eq('id', b.queue_id);
  return [200, { ok: true, status: issues.length ? 'draft' : 'published', issues }];
}

// ---------- the yearly ranking ----------
const AREA_NAMES: Record<string, string> = {};
async function areaName(slug: string) {
  if (!Object.keys(AREA_NAMES).length) ((await admin().from('fol_areas').select('slug,name')).data || []).forEach((a: Any) => { AREA_NAMES[a.slug] = a.name; });
  return AREA_NAMES[slug] || slug;
}
const optToken = (eh: string) => hmac('optout|' + eh);
export async function optout(b: Any): Promise<R> {
  const eh = String(b.e || ''); if (!/^[0-9a-f]{64}$/.test(eh)) return [400, { error: 'link' }];
  if (!sameText(String(b.t || ''), await optToken(eh))) return [400, { error: 'link' }];
  await admin().from('fol_optout').upsert({ email_hash: eh }, { onConflict: 'email_hash', ignoreDuplicates: true });
  return [200, { ok: true }];
}
const FLAG_HE: Record<string, string> = { many_reviews_one_network: 'הרבה חוות דעת מאותה רשת', review_burst_30_days: 'קפיצה בחוות דעת ב־30 הימים האחרונים' };
function reportHtml(S: Any, rep: Any, names: Record<string, string>) {
  const tr = (cells: string[], head = false) => `<tr>${cells.map((c) => `<${head ? 'th' : 'td'} style="padding:6px 8px;border-bottom:1px solid #E4E7E1;text-align:right;font-size:13px">${c}</${head ? 'th' : 'td'}>`).join('')}</tr>`;
  const tbl = (head: string[], rows: string[][]) => `<table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse;margin:8px 0 18px">${tr(head, true)}${rows.map((r) => tr(r)).join('')}</table>`;
  const p = (x: Any) => x.parts || {};
  return `<p style="font-size:20px;font-weight:bold;margin:0 0 10px">הסריקה של נבחרי השנה ${rep.year} הסתיימה</p>
<p>נבדקו ${rep.firms} משרדים ב־${rep.scored} צירופים של משרד ותחום. נבחרו ${rep.selected}. ${rep.flagged.length ? `${rep.flagged.length} דורשים בדיקה שלך לפני האישור.` : 'אין חריגים לבדיקה.'}</p>
<p style="font-weight:bold;margin-top:18px">לפי תחום</p>${tbl(['תחום', 'דרגה 1', 'דרגה 2'], rep.by_area.map((a: Any) => [esc(names[a.area] || a.area), String(a.tier1), String(a.tier2)]))}
${rep.flagged.length ? `<p style="font-weight:bold">לבדיקה לפני אישור</p>${tbl(['משרד', 'תחום', 'סיבה', 'ציון'], rep.flagged.map((x: Any) => [esc(x.firm), esc(names[x.area] || x.area), esc((x.flags || []).map((f: string) => FLAG_HE[f] || f).join(', ')), String(x.score)]))}` : ''}
<p style="font-weight:bold">הרשימה המלאה</p>${tbl(['משרד', 'תחום', 'אזור', 'דרגה', 'ציון', 'חוות דעת', 'פורום', 'ותק', 'מאמרים', 'פרופיל', 'מועמדות', 'בעלות מאושרת'],
    rep.list.map((x: Any) => [esc(x.firm), esc(names[x.area] || x.area), esc(x.region || ''), String(x.tier), String(x.score), `${p(x).reviews} (${p(x).review_count})`, String(p(x).forum), String(p(x).tenure), String(p(x).articles), String(p(x).profile), String(p(x).application), x.claimed ? 'כן' : 'לא']))}
${rep.near.length ? `<p style="font-weight:bold">קרובים לסף (לא נבחרו)</p>${tbl(['משרד', 'תחום', 'ציון', 'חוות דעת'], rep.near.map((x: Any) => [esc(x.firm), esc(names[x.area] || x.area), String(x.score), String(x.reviews)]))}` : ''}
<p style="font-size:13px;color:#5B6470">רק משרדים שאישרו בעלות על הפרופיל יקבלו הודעה, ורק אחרי האישור שלך. התשלום לא נכנס לחישוב.</p>
${btn(page(S, 'ניהול-האתר/') + '#rank', 'לאישור הרשימה בניהול האתר')}`;
}
export async function rankScan(S: Any, year: number, test = false): Promise<R> {
  const { data: scan, error } = await admin().rpc('fol_rank_scan', { p_year: year, p_test: test });
  if (error) { console.error(error); return [500, { error: 'scan' }]; }
  if (scan?.error) return [404, scan];
  const { data: rep } = await admin().rpc('fol_rank_report', { p_year: year, p_test: test });
  const names: Record<string, string> = {}; for (const x of [...(rep.by_area || []), ...(rep.list || []), ...(rep.flagged || []), ...(rep.near || [])]) names[x.area] = await areaName(x.area);
  if (!test) await admin().from('fol_rank_cycles').update({ report: rep }).eq('year', year);
  await notifyAdmin(S, M(S, 'rank_report', `נבחרי השנה ${year}: הסריקה הסתיימה, ${rep.selected} נבחרו`, reportHtml(S, rep, names)), `נבחרי השנה ${year}: ${rep.selected} נבחרו, ${rep.flagged.length} לבדיקה`, 'rank-' + year, test);
  await audit('rank_scan', { year, test, scan });
  return [200, { ok: true, scan, report: { selected: rep.selected, flagged: rep.flagged.length } }];
}
// after the admin approves: one notice per selected firm and area group, only to owners who claimed the profile
export async function rankNotify(S: Any, year: number, test = false): Promise<Any> {
  const { data: rows } = await admin().from('fol_rank_entries').select('firm_id,area_slug,tier,score,parts').eq('year', year).eq('selected', true).eq('is_test', test);
  const byFirm: Record<string, Any[]> = {}; (rows || []).forEach((r: Any) => { (byFirm[r.firm_id] ||= []).push(r); });
  let sent = 0, skipped = 0;
  for (const [firmId, list] of Object.entries(byFirm)) {
    const { data: f } = await admin().from('fol_firms').select('name,slug,claimed').eq('id', firmId).single();
    const { data: us } = await admin().from('fol_firm_users').select('email').eq('firm_id', firmId);
    const to: string[] = [...new Set<string>((us || []).map((u: Any) => lower(u.email)).filter(okEmail))];
    if (!f?.claimed || !to.length) { await admin().from('fol_outreach').upsert({ year, firm_id: firmId, kind: 'rank_selected', status: 'skipped', basis: 'not_claimed' }, { onConflict: 'year,firm_id,kind', ignoreDuplicates: true }); skipped++; continue; }
    const { data: prev } = await admin().from('fol_outreach').select('id').eq('year', year).eq('firm_id', firmId).eq('kind', 'rank_selected').maybeSingle();
    if (prev) continue; // once
    const lines: string[] = [];
    for (const r of list) lines.push(`<li><strong>${esc(await areaName(r.area_slug))}</strong>: דרגה ${r.tier === 1 ? 'ראשונה' : 'שנייה'}. ציון ${r.score} מתוך 100 (חוות דעת ${r.parts.reviews}, פורום ${r.parts.forum}, ותק ${r.parts.tenure}, מאמרים ${r.parts.articles}, פרופיל ${r.parts.profile}, מועמדות ${r.parts.application})</li>`);
    for (const e of to) {
      const eh = await emailHash(e);
      const { data: out } = await admin().from('fol_optout').select('email_hash').eq('email_hash', eh).maybeSingle();
      if (out) { await admin().from('fol_outreach').upsert({ year, firm_id: firmId, kind: 'rank_selected', status: 'opted_out', email_masked: maskEmail(e) }, { onConflict: 'year,firm_id,kind', ignoreDuplicates: true }); continue; }
      const stop = page(S, 'הסרה-מדיוור/') + `#e=${eh}&t=${await optToken(eh)}`;
      const status = await sendMail(S, e, M(S, 'rank_selected', `${f.name} נבחר לרשימת נבחרי השנה ${year}`, `<p>שלום,</p>
<p style="font-size:19px;font-weight:bold">${esc(f.name)} נבחר לרשימת נבחרי השנה ${year}</p>
<p>הבחירה נעשתה לפי שיטת הדירוג המפורסמת באתר. התחומים והציון:</p><ul>${lines.join('')}</ul>
<p>הרשימה תתפרסם באתר בתאריך שנקבע לשנה זו. אפשר להציג את הבחירה באתר המשרד עם החותם הרשמי ועמוד אימות. ערכת הנבחרים היא בחירה שלכם, והיא לא משפיעה על המיקום ברשימה.</p>
${btn(page(S, `נבחרי-השנה/${year}/ערכה/`), 'לערכת הנבחרים')}
<p style="font-size:12px;color:#5B6470">קיבלתם את ההודעה כי אישרתם בעלות על הפרופיל של המשרד באתר. <a href="${esc(stop)}" style="color:#5B6470">להפסקת הודעות כאלה</a></p>`), 'rank-' + year + '-' + firmId, test);
      await admin().from('fol_outreach').upsert({ year, firm_id: firmId, kind: 'rank_selected', status: status === 'sent' ? 'sent' : status === 'outbox' ? 'outbox' : 'failed', email_masked: maskEmail(e), sent_at: new Date().toISOString() }, { onConflict: 'year,firm_id,kind' });
      sent++;
    }
  }
  return { sent, skipped };
}
// moves each cycle along by its dates; called by the daily job
export async function rankDaily(S: Any, now = new Date()): Promise<Any> {
  const today = now.toISOString().slice(0, 10); const out: Any[] = [];
  const { data: cycles } = await admin().from('fol_rank_cycles').select('*').in('phase', ['closed', 'applications', 'scanning', 'approved']);
  for (const c of cycles || []) {
    const scanDay = c.closes ? new Date(new Date(c.closes).getTime() + 31 * 86400e3).toISOString().slice(0, 10) : null; // a month of checks after applications close
    if (c.phase === 'closed' && c.opens && today >= c.opens) { await admin().from('fol_rank_cycles').update({ phase: 'applications' }).eq('year', c.year); out.push({ year: c.year, to: 'applications' }); }
    else if (c.phase === 'applications' && c.closes && today > c.closes) { await admin().from('fol_rank_cycles').update({ phase: 'scanning' }).eq('year', c.year); out.push({ year: c.year, to: 'scanning' }); }
    else if (c.phase === 'scanning' && scanDay && today >= scanDay) { const [, r] = await rankScan(S, c.year); out.push({ year: c.year, scan: r }); }
    else if (c.phase === 'approved' && c.publish_on && today >= c.publish_on) {
      await admin().from('fol_rank_cycles').update({ phase: 'published', published_at: now.toISOString() }).eq('year', c.year);
      out.push({ year: c.year, to: 'published', notices: await rankNotify(S, c.year) });
    }
  }
  return out;
}
// an owner applies for an area during the applications window
export async function rankApply(req: Request, b: Any, S: Any): Promise<R> {
  const u = await userFrom(req); if (!u) return [401, { error: 'login' }];
  const firmId = String(b.firm || ''); if (!UUIDRE.test(firmId)) return [400, { error: 'firm' }];
  const { data: own } = await admin().from('fol_firm_users').select('firm_id').eq('firm_id', firmId).eq('user_id', u.id).maybeSingle();
  if (!own) return [403, { error: 'not_owner' }];
  const year = Number(b.year); const { data: c } = await admin().from('fol_rank_cycles').select('phase').eq('year', year).maybeSingle();
  if (!c || (c.phase !== 'applications' && !S._selftest)) return [409, { error: 'closed' }];
  const { data: f } = await admin().from('fol_firms').select('areas,is_test').eq('id', firmId).single();
  const area = clip(b.area, 60); if (!(f.areas || []).includes(area)) return [400, { error: 'area' }];
  const summary = normText(b.summary, 3000); if (summary.length < 50) return [400, { error: 'summary_short' }];
  const cases = (Array.isArray(b.cases) ? b.cases : []).slice(0, 3).map((x: Any) => ({ title: normText(x.title, 120), text: normText(x.text, 800) })).filter((x: Any) => x.title && x.text.length >= 30);
  const issues = adIssues([summary, ...cases.map((x: Any) => x.title + ' ' + x.text)].join(' '));
  if (issues.length) return [400, { error: 'rules', issues }];
  const { error } = await admin().from('fol_rank_applications').upsert({ year, firm_id: firmId, area_slug: area, summary, cases, status: 'submitted', is_test: f.is_test }, { onConflict: 'year,firm_id,area_slug' });
  if (error) return [500, { error: 'apply' }];
  return [200, { ok: true }];
}

// ---------- admin operations of this layer (admin role only) ----------
export async function adminPortal(req: Request, b: Any, S: Any, system = false): Promise<R> {
  const u: Any = system ? { id: null } : await userFrom(req); if (!u) return [401, { error: 'login' }];
  if (!system && !(await isAdmin(u.id))) return [403, { error: 'not_admin' }];
  const op = String(b.op || ''); const id = String(b.id || ''); const now = new Date().toISOString();
  switch (op) {
    case 'forums': { const { data } = await admin().from('fol_forums').select('slug,name,area_slug,moderator_firm_id,moderator_until').order('sort'); return [200, { rows: data || [] }]; }
    case 'forum_moderator_set': {
      const { data: fm } = await admin().from('fol_forums').select('slug').eq('slug', clip(b.forum, 60)).maybeSingle(); if (!fm) return [404, { error: 'forum' }];
      let firmId: string | null = null, until: string | null = null;
      if (b.firm_slug) {
        const { data: f } = await admin().from('fol_firms').select('id,status').eq('slug', clip(b.firm_slug, 80)).maybeSingle();
        if (!f || f.status !== 'published') return [404, { error: 'firm' }];
        until = /^\d{4}-\d{2}-\d{2}$/.test(String(b.until || '')) ? String(b.until) : null; if (!until) return [400, { error: 'until' }];
        firmId = f.id;
      }
      await admin().from('fol_forums').update({ moderator_firm_id: firmId, moderator_until: until }).eq('slug', fm.slug);
      await audit(op, { forum: fm.slug, firm: b.firm_slug || null, until }, u.id); return [200, { ok: true }];
    }
    case 'forum_pending': { const { data } = await admin().from('fol_forum_topics').select('id,forum_slug,title,body,moderation,created_at,is_test').eq('status', 'pending').order('created_at', { ascending: false }).limit(200);
      return [200, { rows: (data || []).map((r: Any) => ({ ...r, moderation: { ...r.moderation, notify: r.moderation?.notify ? maskEmail(r.moderation.notify) : null } })) }]; }
    case 'forum_publish': case 'forum_reject': case 'forum_hide': {
      if (!UUIDRE.test(id)) return [400, { error: 'id' }];
      const { data: t } = await admin().from('fol_forum_topics').select('moderation').eq('id', id).single();
      if (op === 'forum_publish' && !t.moderation?.verified) return [409, { error: 'not_verified' }];
      await admin().from('fol_forum_topics').update({ status: op === 'forum_publish' ? 'published' : op === 'forum_reject' ? 'rejected' : 'hidden', published_at: op === 'forum_publish' ? now : null }).eq('id', id);
      if (op === 'forum_publish') await notifyModerator(S, id);
      await audit(op, { topic: id }, u.id); return [200, { ok: true }];
    }
    case 'answer_hide': {
      if (!UUIDRE.test(id)) return [400, { error: 'id' }];
      const { data: a } = await admin().from('fol_forum_answers').update({ status: 'hidden' }).eq('id', id).select('topic_id').single();
      await admin().rpc('fol_forum_refresh', { p_topic: a.topic_id }); await audit(op, { answer: id }, u.id); return [200, { ok: true }];
    }
    case 'news_drafts': { const { data } = await admin().from('fol_news').select('*').eq('status', 'draft').order('created_at', { ascending: false }).limit(100); return [200, { rows: data || [] }]; }
    case 'news_publish': case 'news_hide':
      if (!UUIDRE.test(id)) return [400, { error: 'id' }];
      await admin().from('fol_news').update(op === 'news_publish' ? { status: 'published', published_at: now } : { status: 'hidden' }).eq('id', id); await audit(op, { news: id }, u.id); return [200, { ok: true }];
    case 'rank_cycles': { const { data } = await admin().from('fol_rank_cycles').select('*').order('year', { ascending: false }); return [200, { rows: data || [] }]; }
    case 'rank_cycle_set': {
      const year = Number(b.year); if (!(year >= 2026 && year <= 2100)) return [400, { error: 'year' }];
      const d = (x: unknown) => (typeof x === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(x) ? x : null);
      await admin().from('fol_rank_cycles').upsert({ year, opens: d(b.opens), closes: d(b.closes), publish_on: d(b.publish_on), min_reviews: Math.max(1, Math.min(50, Number(b.min_reviews) || 5)) }, { onConflict: 'year' });
      await audit(op, { year }, u.id); return [200, { ok: true }];
    }
    case 'rank_applications': { const { data } = await admin().from('fol_rank_applications').select('*').eq('year', Number(b.year)).order('created_at', { ascending: false }).limit(500); return [200, { rows: data || [] }]; }
    case 'rank_application_decide': {
      if (!UUIDRE.test(id)) return [400, { error: 'id' }];
      await admin().from('fol_rank_applications').update({ status: b.accept === true ? 'accepted' : 'rejected' }).eq('id', id); await audit(op, { application: id }, u.id); return [200, { ok: true }];
    }
    case 'rank_scan_now': return rankScan(S, Number(b.year));
    case 'rank_entries': {
      const { data } = await admin().from('fol_rank_entries').select('firm_id,area_slug,region,score,parts,tier,selected,flags,excluded_reason').eq('year', Number(b.year)).eq('is_test', false).order('score', { ascending: false }).limit(2000);
      return [200, { rows: data || [] }];
    }
    case 'rank_exclude': {
      if (!UUIDRE.test(String(b.firm))) return [400, { error: 'firm' }];
      await admin().from('fol_rank_entries').update({ selected: false, tier: null, excluded_reason: normText(b.reason, 300) || 'admin' }).eq('year', Number(b.year)).eq('firm_id', b.firm).eq('area_slug', clip(b.area, 60));
      await audit(op, { year: b.year, firm: b.firm, area: b.area }, u.id); return [200, { ok: true }];
    }
    case 'rank_approve': {
      const year = Number(b.year); const { data: c } = await admin().from('fol_rank_cycles').select('phase,publish_on').eq('year', year).maybeSingle();
      if (!c || c.phase !== 'review') return [409, { error: 'phase' }];
      await admin().from('fol_rank_cycles').update({ phase: 'approved', approved_at: now }).eq('year', year);
      await audit(op, { year }, u.id);
      return [200, { ok: true, publish_on: c.publish_on, note: c.publish_on ? `הרשימה תתפרסם וההודעות יישלחו ב־${heDate(c.publish_on)}` : 'אין תאריך פרסום' }];
    }
  }
  return [400, { error: 'op' }];
}
