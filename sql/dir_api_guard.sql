-- dir_api abuse guard (7.12.2026, security pass). The public wrapper public.dir_api now checks every write before it reaches
-- public.dir_api_impl (unchanged, see dir_api.sql). Backup of the previous wrapper and impl: docs sitebak/dir-api-before-abuse-guard-20261207.
-- Forms that use it (בלי חובות lawyer portal, sites/blihovot/src/lib/dirForms.ts): lead, review (after otp), join, claim, remove.
-- claim / remove / join / review never change the site by themselves: they become dir_req rows with status 'new' that only the
-- owner's approve link (one-time token sent to his Telegram) can act on ('decide'). Nothing scheduled reads dir_req.
-- Checks on writes: honeypot (website / website_hp), size limit on every field and on the whole payload, no HTML anywhere,
-- no links in names / firm / area / city, phone 9-15 digits, email shape, per-IP limits (5 an hour, 12 a day) and a global cap
-- (60 an hour). 'decide' is limited to 30 an hour per IP. Counters: public.dir_rate (hashed IP only, kept 2 days, no API access).

create table if not exists public.dir_rate (
  id bigserial primary key,
  at timestamptz not null default now(),
  iph text not null,
  a text not null
);
create index if not exists dir_rate_iph_at on public.dir_rate (iph, at);
create index if not exists dir_rate_at on public.dir_rate (at);
alter table public.dir_rate enable row level security;
revoke all on table public.dir_rate from public, anon, authenticated;
revoke all on sequence public.dir_rate_id_seq from public, anon, authenticated;

create or replace function public.dir_api(a text, p jsonb default '{}'::jsonb) returns jsonb
language plpgsql security definer set search_path = public, extensions, pg_temp as $$
declare
  hdr jsonb := coalesce(nullif(current_setting('request.headers', true), '')::jsonb, '{}'::jsonb);
  ip text := coalesce(nullif(hdr->>'cf-connecting-ip', ''), nullif(btrim(split_part(coalesce(hdr->>'x-forwarded-for', ''), ',', 1)), ''), 'none');
  v_iph text := encode(extensions.digest('dir:' || ip, 'sha256'), 'hex');
  lim jsonb := '{"name":80,"phone":30,"email":120,"firm":120,"siteUrl":200,"message":2000,"text":1500,"area":60,"city":60,
                 "page":200,"plan":20,"kind":20,"lawyerId":300,"licenseYear":4,"stars":1,"star":1,"site":20,"code":10}'::jsonb;
  k text; v jsonb; s text; n int;
  html text := '</?[a-z][a-z0-9-]*(\s[^<>]*)?/?>|<!|\[url|\[/url|javascript:';
  link text := 'https?://|www\.|://|\.(com|net|org|ru|cn|xyz|top|info|biz|io|co|me|online|site|shop|click|link)(/|\s|$)';
begin
  if a = 'export' then
    if coalesce(auth.role(), '') <> 'service_role' then return jsonb_build_object('ok', false, 'error', 'not_allowed'); end if;
    return public.dir_api_impl(a, p);
  end if;
  if a = 'otp' then return public.dir_api_impl(a, p); end if;
  if jsonb_typeof(coalesce(p, '{}'::jsonb)) <> 'object' then return jsonb_build_object('ok', false, 'error', 'bad'); end if;
  if length(coalesce(p, '{}'::jsonb)::text) > 8000 then return jsonb_build_object('ok', false, 'error', 'too_long'); end if;

  if a = 'decide' then
    select count(*) into n from public.dir_rate r where r.iph = v_iph and r.a = 'decide' and r.at > now() - interval '1 hour';
    if n >= 30 then return jsonb_build_object('ok', false, 'msg', 'יותר מדי ניסיונות. נסו שוב בעוד שעה.'); end if;
    insert into public.dir_rate (iph, a) values (v_iph, 'decide');
    return public.dir_api_impl(a, p);
  end if;

  if a not in ('lead', 'review', 'join', 'claim', 'remove') then return jsonb_build_object('ok', false, 'error', 'a?'); end if;
  -- bot trap: pretend it worked, store nothing
  if coalesce(p->>'website', '') <> '' or coalesce(p->>'website_hp', '') <> '' then return jsonb_build_object('ok', true); end if;

  -- size and content of every field
  for k, v in select * from jsonb_each(p) loop
    if jsonb_typeof(v) = 'array' then
      if k not in ('areas', 'area', 'cities', 'city') or jsonb_array_length(v) > 20 then return jsonb_build_object('ok', false, 'error', 'bad'); end if;
      for s in select x from jsonb_array_elements_text(v) x loop
        if length(s) > 60 or s ~* html or s ~* link then return jsonb_build_object('ok', false, 'error', 'bad'); end if;
      end loop;
      continue;
    end if;
    if jsonb_typeof(v) = 'object' then return jsonb_build_object('ok', false, 'error', 'bad'); end if;
    s := coalesce(v #>> '{}', '');
    if length(s) > coalesce((lim->>k)::int, 300) then return jsonb_build_object('ok', false, 'error', 'too_long'); end if;
    if s ~* html then return jsonb_build_object('ok', false, 'error', 'bad'); end if;
    if k in ('name', 'firm', 'area', 'city', 'plan', 'kind') and s ~* link then return jsonb_build_object('ok', false, 'error', 'bad'); end if;
    if k in ('message', 'text') and (select count(*) from regexp_matches(s, 'https?://|www\.', 'gi')) > 2 then return jsonb_build_object('ok', false, 'error', 'bad'); end if;
  end loop;
  if length(regexp_replace(coalesce(p->>'phone', ''), '\D', '', 'g')) not between 9 and 15 then return jsonb_build_object('ok', false, 'error', 'missing'); end if;
  if coalesce(p->>'email', '') <> '' and p->>'email' !~ '^[^@\s<>]+@[^@\s<>]+\.[^@\s<>]+$' then return jsonb_build_object('ok', false, 'error', 'email'); end if;
  if coalesce(p->>'siteUrl', '') ~ '[\s<>"]' then return jsonb_build_object('ok', false, 'error', 'bad'); end if;

  -- limits: per IP and in all
  select count(*) into n from public.dir_rate r where r.iph = v_iph and r.a <> 'decide' and r.at > now() - interval '1 hour';
  if n >= 5 then return jsonb_build_object('ok', false, 'error', 'rate'); end if;
  select count(*) into n from public.dir_rate r where r.iph = v_iph and r.a <> 'decide' and r.at > now() - interval '1 day';
  if n >= 12 then return jsonb_build_object('ok', false, 'error', 'rate'); end if;
  select count(*) into n from public.dir_rate r where r.a <> 'decide' and r.at > now() - interval '1 hour';
  if n >= 60 then return jsonb_build_object('ok', false, 'error', 'busy'); end if;
  insert into public.dir_rate (iph, a) values (v_iph, a);
  if random() < 0.05 then delete from public.dir_rate r where r.at < now() - interval '2 days'; end if;

  return public.dir_api_impl(a, p);
end $$;

revoke all on function public.dir_api(text, jsonb) from public;
grant execute on function public.dir_api(text, jsonb) to anon, authenticated;
