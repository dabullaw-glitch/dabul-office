// AI for the office app (contract reading, message rewording, content, assistant).
// Only the signed-in office owner can use it; the Anthropic key never leaves the server.
// 29.11.2026: requests that ask for JSON (the app adds "החזר JSON תקין בלבד" at the end, or sends json:true)
// now get the answer through a forced tool call, so the result is always a valid JSON object.
// Before this, Hebrew abbreviations with quote marks inside the text (ש"ח, ת"ז) broke the JSON and the app showed "bad_json".
import { createClient } from 'npm:@supabase/supabase-js@2';
import { loadSecrets, json, cors, env, admin, aiHeaders } from '../_shared/common.ts';

const MODELS: Record<string, string> = { quick: 'claude-haiku-4-5-20251001', default: 'claude-sonnet-5', complex: 'claude-opus-5-5' };
const JSON_TAIL = 'החזר JSON תקין בלבד, בלי שום טקסט לפני או אחרי.';

// 18.11.2026: a clear Hebrew message when the monthly spending limit of the account is used up
const limitMsg = (msg: string) => {
  const m = msg.match(/(\d{4})-(\d{2})-(\d{2})/);
  const d = m ? `${+m[3]}.${+m[2]}` : 'תחילת החודש הבא';
  return `המכסה החודשית של הקריאה החכמה נגמרה. היא תתחדש ב-${d}.`;
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  await loadSecrets().catch(() => {});
  const key = env('ANTHROPIC_API_KEY');
  // deno-lint-ignore no-explicit-any
  const body: any = await req.json().catch(() => ({}));
  if (body.ping) return json({ ok: !!key });
  if (!key) return json({ error: 'not_configured' }, 503);

  // who is calling?
  const jwt = (req.headers.get('authorization') || '').replace(/^Bearer /i, '');
  const sb = createClient(env('SUPABASE_URL'), env('SUPABASE_ANON_KEY'), { global: { headers: { Authorization: `Bearer ${jwt}` } }, auth: { persistSession: false } });
  const { data: u } = await sb.auth.getUser(jwt);
  if (!u?.user?.email) return json({ error: 'forbidden' }, 403);
  const { data: ok } = await admin().from('office_users').select('email').ilike('email', u.user.email).limit(1);
  if (!ok || !ok.length) return json({ error: 'forbidden' }, 403);

  const images: { data: string; type: string }[] = (body.images || []).slice(0, 8);
  const imgBlocks = images.map(i => ({ type: 'image', source: { type: 'base64', media_type: i.type || 'image/png', data: i.data } }));
  // deno-lint-ignore no-explicit-any
  let messages: any[];
  if (typeof body.input === 'string') messages = [{ role: 'user', content: [...imgBlocks, { type: 'text', text: body.input }] }];
  // deno-lint-ignore no-explicit-any
  else messages = (body.input || []).map((m: any, i: number, a: any[]) => ({ role: m.role, content: i === a.length - 1 && imgBlocks.length ? [...imgBlocks, { type: 'text', text: String(m.content) }] : String(m.content) }));
  if (!messages.length) return json({ error: 'empty' }, 400);

  const wantJson = !!body.json || (typeof body.input === 'string' && body.input.trim().endsWith(JSON_TAIL));
  const model = MODELS[body.tier] || MODELS.default;
  // deno-lint-ignore no-explicit-any
  const payload: any = { model, max_tokens: wantJson ? 16000 : 8000, messages };
  if (wantJson) {
    payload.tools = [{ name: 'result', description: 'Return the requested data as one JSON object, exactly in the structure the user asked for. Keep ID numbers, company numbers, phone numbers and other identifiers as strings, exactly as written, including leading zeros.', input_schema: { type: 'object', additionalProperties: true } }];
    payload.tool_choice = { type: 'tool', name: 'result' };
  }
  const t0 = Date.now();
  const r = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST', headers: aiHeaders(key), body: JSON.stringify(payload) });
  // deno-lint-ignore no-explicit-any
  const out: any = await r.json().catch(() => ({}));
  if (!r.ok) {
    console.error(out);
    const msg = String(out?.error?.message || '');
    const err = /usage limits/i.test(msg) ? limitMsg(msg) : r.status === 429 ? 'rate_limited' : /workspace/i.test(msg) ? 'key_needs_workspace' : r.status === 401 ? 'bad_key' : 'upstream';
    return json({ error: err, detail: msg }, r.status === 429 ? 429 : 502);
  }
  // deno-lint-ignore no-explicit-any
  const blocks: any[] = out.content || [];
  const tool = blocks.find((c) => c.type === 'tool_use' && c.name === 'result');
  // deno-lint-ignore no-explicit-any
  let text = blocks.filter((c: any) => c.type === 'text').map((c: any) => c.text).join('');
  if (wantJson && tool && tool.input && typeof tool.input === 'object') text = JSON.stringify(tool.input);
  // only sizes and timing go to the log, never the content (client names and ID numbers)
  console.log(JSON.stringify({ ai: 1, model, json: wantJson, tool: !!tool, images: images.length, stop: out.stop_reason, ms: Date.now() - t0, inTok: out.usage?.input_tokens, outTok: out.usage?.output_tokens, len: text.length }));
  return json({ text, truncated: out.stop_reason === 'max_tokens' });
});
