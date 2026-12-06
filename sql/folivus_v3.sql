-- Lawyers directory (working name, temporary brand), layer 3 (6.12.2026): forums, legal news, article queue,
-- yearly ranking ("נבחרי השנה") with automatic scan, outreach consent log.
-- Rules as before: prefix fol_, RLS on every table, anon reads only published rows and listed columns,
-- every write goes through the fol-api edge function (service role). public.docs is not touched.

-- ---------- forums ----------
create table if not exists public.fol_forums (
  slug text primary key check (slug ~ '^[a-z0-9-]{2,60}$'),
  area_slug text not null,
  name text not null,
  intro text,
  moderator_firm_id uuid references public.fol_firms(id) on delete set null,
  moderator_until date,
  sort int not null default 100,
  published boolean not null default true
);

create table if not exists public.fol_forum_topics (
  id uuid primary key default gen_random_uuid(),
  forum_slug text not null references public.fol_forums(slug),
  slug text not null unique check (slug ~ '^[a-z0-9-]{2,90}$'),
  title text not null check (char_length(title) between 8 and 140),
  body text not null check (char_length(body) between 20 and 4000),
  city_slug text,
  email_hash text,
  ip_hash text,
  status text not null default 'pending' check (status in ('pending','published','hidden','rejected')),
  moderation jsonb not null default '{}'::jsonb,
  answers_count int not null default 0,
  views int not null default 0,
  is_test boolean not null default false,
  created_at timestamptz not null default now(),
  published_at timestamptz,
  last_answer_at timestamptz
);
create index if not exists fol_forum_topics_forum on public.fol_forum_topics(forum_slug, published_at desc);

create table if not exists public.fol_forum_answers (
  id uuid primary key default gen_random_uuid(),
  topic_id uuid not null references public.fol_forum_topics(id) on delete cascade,
  firm_id uuid not null references public.fol_firms(id) on delete cascade,
  user_id uuid,
  body text not null check (char_length(body) between 40 and 5000),
  status text not null default 'published' check (status in ('pending','published','hidden')),
  moderation jsonb not null default '{}'::jsonb,
  helpful int not null default 0,
  is_test boolean not null default false,
  created_at timestamptz not null default now(),
  published_at timestamptz
);
create index if not exists fol_forum_answers_topic on public.fol_forum_answers(topic_id);
create index if not exists fol_forum_answers_firm on public.fol_forum_answers(firm_id, published_at);

create table if not exists public.fol_forum_votes (
  answer_id uuid not null references public.fol_forum_answers(id) on delete cascade,
  voter_hash text not null,
  created_at timestamptz not null default now(),
  primary key (answer_id, voter_hash)
);

-- ---------- legal news (official sources only, own words, link to the source) ----------
create table if not exists public.fol_news (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]{2,90}$'),
  kind text not null default 'news' check (kind in ('news','ruling','law','regulation','procedure')),
  title text not null,
  summary text not null,
  body_md text,
  source_name text not null,
  source_url text not null check (source_url ~ '^https://'),
  area_slugs text[] not null default '{}',
  status text not null default 'draft' check (status in ('draft','published','hidden')),
  is_test boolean not null default false,
  created_at timestamptz not null default now(),
  published_at timestamptz
);
create unique index if not exists fol_news_source on public.fol_news(source_url);

-- ---------- articles: the queue the writers take from (3 a week) + optional link to a firm author ----------
create table if not exists public.fol_article_queue (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  keyword text,
  area_slug text,
  angle text,
  prio int not null default 3,
  status text not null default 'queued' check (status in ('queued','writing','done','skipped')),
  article_slug text,
  source text not null default 'plan',
  created_at timestamptz not null default now(),
  done_at timestamptz
);
alter table public.fol_articles add column if not exists firm_id uuid references public.fol_firms(id) on delete set null;
alter table public.fol_articles add column if not exists is_test boolean not null default false;

-- ---------- yearly ranking ----------
create table if not exists public.fol_rank_cycles (
  year int primary key check (year between 2026 and 2100),
  phase text not null default 'closed' check (phase in ('closed','applications','scanning','review','approved','published')),
  opens date, closes date, publish_on date,
  min_reviews int not null default 5,
  weights jsonb not null default '{"reviews":40,"forum":15,"tenure":15,"articles":10,"profile":10,"application":10}'::jsonb,
  tiers jsonb not null default '{"1":80,"2":65}'::jsonb,
  scanned_at timestamptz,
  report jsonb,
  approved_at timestamptz,
  published_at timestamptz
);

create table if not exists public.fol_rank_applications (
  id uuid primary key default gen_random_uuid(),
  year int not null references public.fol_rank_cycles(year),
  firm_id uuid not null references public.fol_firms(id) on delete cascade,
  area_slug text not null,
  summary text not null check (char_length(summary) between 50 and 3000),
  cases jsonb not null default '[]'::jsonb,
  status text not null default 'submitted' check (status in ('submitted','accepted','rejected')),
  is_test boolean not null default false,
  created_at timestamptz not null default now(),
  unique (year, firm_id, area_slug)
);

create table if not exists public.fol_rank_entries (
  year int not null references public.fol_rank_cycles(year),
  firm_id uuid not null references public.fol_firms(id) on delete cascade,
  area_slug text not null,
  region text,
  score numeric(5,2) not null,
  parts jsonb not null,
  tier smallint,
  selected boolean not null default false,
  flags jsonb not null default '[]'::jsonb,
  excluded_reason text,
  is_test boolean not null default false,
  computed_at timestamptz not null default now(),
  primary key (year, firm_id, area_slug)
);

-- ---------- outreach: who may get an email from the site, and opt-outs ----------
-- Israeli anti-spam law (Communications Law section 30A): an advertising email needs prior consent. Ranking
-- notices go only to firms that claimed their profile (they gave an address and agreed to updates), the wording
-- is informational, and every message carries an opt-out link. Nothing here is sent in test mode.
create table if not exists public.fol_optout (
  email_hash text primary key,
  at timestamptz not null default now()
);
create table if not exists public.fol_outreach (
  id uuid primary key default gen_random_uuid(),
  year int,
  firm_id uuid not null references public.fol_firms(id) on delete cascade,
  kind text not null check (kind in ('rank_selected','rank_report')),
  email_masked text,
  status text not null default 'queued' check (status in ('queued','sent','outbox','skipped','opted_out','failed')),
  basis text not null default 'claimed_owner',
  created_at timestamptz not null default now(),
  sent_at timestamptz,
  unique (year, firm_id, kind)
);

-- ---------- RLS ----------
alter table public.fol_forums enable row level security;
alter table public.fol_forum_topics enable row level security;
alter table public.fol_forum_answers enable row level security;
alter table public.fol_forum_votes enable row level security;
alter table public.fol_news enable row level security;
alter table public.fol_article_queue enable row level security;
alter table public.fol_rank_cycles enable row level security;
alter table public.fol_rank_applications enable row level security;
alter table public.fol_rank_entries enable row level security;
alter table public.fol_optout enable row level security;
alter table public.fol_outreach enable row level security;

revoke all on public.fol_forums, public.fol_forum_topics, public.fol_forum_answers, public.fol_forum_votes, public.fol_news,
  public.fol_article_queue, public.fol_rank_cycles, public.fol_rank_applications, public.fol_rank_entries,
  public.fol_optout, public.fol_outreach from anon, authenticated;

drop policy if exists fol_read on public.fol_forums;
create policy fol_read on public.fol_forums for select to anon, authenticated using (published);
grant select (slug, area_slug, name, intro, moderator_firm_id, moderator_until, sort) on public.fol_forums to anon, authenticated;

drop policy if exists fol_read on public.fol_forum_topics;
create policy fol_read on public.fol_forum_topics for select to anon, authenticated using (status = 'published' and not is_test);
grant select (id, forum_slug, slug, title, body, city_slug, answers_count, views, published_at, last_answer_at) on public.fol_forum_topics to anon, authenticated;

drop policy if exists fol_read on public.fol_forum_answers;
create policy fol_read on public.fol_forum_answers for select to anon, authenticated using (status = 'published' and not is_test);
grant select (id, topic_id, firm_id, body, helpful, published_at) on public.fol_forum_answers to anon, authenticated;

drop policy if exists fol_read on public.fol_news;
create policy fol_read on public.fol_news for select to anon, authenticated using (status = 'published' and not is_test and published_at <= now());
grant select (id, slug, kind, title, summary, body_md, source_name, source_url, area_slugs, published_at) on public.fol_news to anon, authenticated;

drop policy if exists fol_read on public.fol_rank_cycles;
create policy fol_read on public.fol_rank_cycles for select to anon, authenticated using (true);
grant select (year, phase, opens, closes, publish_on, min_reviews, weights, tiers, published_at) on public.fol_rank_cycles to anon, authenticated;

drop policy if exists fol_read on public.fol_rank_entries;
create policy fol_read on public.fol_rank_entries for select to anon, authenticated
  using (selected and not is_test and exists (select 1 from public.fol_rank_cycles c where c.year = fol_rank_entries.year and c.phase = 'published'));
grant select (year, firm_id, area_slug, region, tier, selected) on public.fol_rank_entries to anon, authenticated;
-- applications, votes, queue, outreach, opt-outs: service role only (no policy = no access for anon/authenticated)

-- ---------- the scan: one score per firm per area, from data collected on the site ----------
-- Parts (default weights; the cycle can change them):
--  reviews 40     verified, published reviews in the last 3 years for the area (or with no area): Bayesian average
--                 (3 votes of 4.0, the same prior as the public score) -> 30 points, volume up to 30 reviews -> 10 points
--  forum 15       published answers in the area's forums in the last 12 months (up to 40 -> 9) + "helpful" votes (up to 100 -> 6)
--  tenure 15      years since founding (extended.founded, up to 20 years -> 10) + focus (areas listed: up to 3 -> 5, up to 6 -> 3, else 1)
--  articles 10    reviewed articles signed by the firm in the area in the last 12 months (up to 4)
--  profile 10     claimed 4, website answers 2, address 1, hours 1, phone 1, description 1
--  application 10 an accepted application for the area 6 + described cases (up to 3) 4
-- Entry rule: at least min_reviews counted reviews. Payment is not an input anywhere.
-- Flags for a human look (never automatic exclusion): many reviews from one network, a burst of reviews in 30 days.
create or replace function public.fol_rank_scan(p_year int, p_test boolean default false) returns jsonb
language plpgsql security definer set search_path = public as $$
declare c record; w jsonb; t1 numeric; t2 numeric; n_all int := 0; n_sel int := 0;
begin
  select * into c from fol_rank_cycles where year = p_year;
  if not found then return jsonb_build_object('error','no_cycle'); end if;
  w := c.weights; t1 := (c.tiers->>'1')::numeric; t2 := (c.tiers->>'2')::numeric;
  delete from fol_rank_entries where year = p_year and is_test = p_test;

  insert into fol_rank_entries (year, firm_id, area_slug, region, score, parts, tier, selected, flags, is_test)
  select p_year, x.firm_id, x.area, x.region,
         round(x.total, 2), x.parts,
         case when x.n >= c.min_reviews and x.total >= t1 then 1 when x.n >= c.min_reviews and x.total >= t2 then 2 end,
         x.n >= c.min_reviews and x.total >= t2,
         x.flags, p_test
  from (
    select f.id firm_id, a.area, ci.region, r.n,
      jsonb_build_object(
        'reviews', round(r.pts, 2), 'forum', round(fo.pts, 2), 'tenure', round(te.pts, 2),
        'articles', round(ar.pts, 2), 'profile', round(pr.pts, 2), 'application', round(ap.pts, 2),
        'review_count', r.n, 'review_score', round(r.bayes, 2), 'answers', fo.n, 'helpful', fo.h) parts,
      (r.pts + fo.pts + te.pts + ar.pts + pr.pts + ap.pts) total,
      to_jsonb(array_remove(array[
        case when r.net_share > 0.3 and r.n >= 5 then 'many_reviews_one_network' end,
        case when r.burst > 0.5 and r.n >= 5 then 'review_burst_30_days' end], null)) flags
    from fol_firms f
    cross join lateral unnest(f.areas) a(area)
    left join fol_cities ci on ci.slug = f.city_slug
    cross join lateral (
      select count(*) n,
             (3 * 4.0 + coalesce(sum(rv.rating), 0)) / (3 + count(*)) bayes,
             case when count(*) = 0 then 0 else
               least(greatest(((3 * 4.0 + coalesce(sum(rv.rating), 0)) / (3 + count(*)) - 3) / 2, 0), 1) * (w->>'reviews')::numeric * 0.75
               + least(count(*), 30) / 30.0 * (w->>'reviews')::numeric * 0.25 end pts,
             coalesce(max(cnt_ip)::numeric / nullif(count(*), 0), 0) net_share,
             coalesce(count(*) filter (where rv.published_at > now() - interval '30 days')::numeric / nullif(count(*), 0), 0) burst
      from fol_reviews rv
      left join lateral (select count(*) cnt_ip from fol_reviews r2 where r2.firm_id = f.id and r2.ip_hash = rv.ip_hash and rv.ip_hash is not null) ipc on true
      where rv.firm_id = f.id and rv.status = 'published' and rv.verified_at is not null and rv.is_test = p_test
        and (rv.area_slug is null or rv.area_slug = a.area)
        and coalesce(rv.published_at, rv.created_at) > now() - interval '3 years') r
    cross join lateral (
      select count(*) n, coalesce(sum(an.helpful), 0) h,
             least(count(*), 40) / 40.0 * (w->>'forum')::numeric * 0.6 + least(coalesce(sum(an.helpful), 0), 100) / 100.0 * (w->>'forum')::numeric * 0.4 pts
      from fol_forum_answers an join fol_forum_topics tp on tp.id = an.topic_id join fol_forums fm on fm.slug = tp.forum_slug
      where an.firm_id = f.id and an.status = 'published' and an.is_test = p_test and fm.area_slug = a.area
        and an.published_at > now() - interval '12 months') fo
    cross join lateral (
      select (least(greatest(p_year - coalesce(nullif(f.extended->>'founded', '')::int, p_year), 0), 20) / 20.0 * (w->>'tenure')::numeric * 2 / 3
             + case when cardinality(f.areas) <= 3 then 1 when cardinality(f.areas) <= 6 then 0.6 else 0.2 end * (w->>'tenure')::numeric / 3) pts) te
    cross join lateral (
      select least(count(*), 4) / 4.0 * (w->>'articles')::numeric pts
      from fol_articles at where at.firm_id = f.id and at.status = 'published' and at.area_slug = a.area and at.is_test = p_test
        and at.published_at > now() - interval '12 months') ar
    cross join lateral (
      select ((case when f.claimed then 4 else 0 end) + (case when f.site_ok then 2 else 0 end)
             + (case when coalesce(f.address, '') <> '' then 1 else 0 end) + (case when f.hours is not null then 1 else 0 end)
             + (case when coalesce(f.phone, '') <> '' then 1 else 0 end) + (case when coalesce(f.extended->>'about', '') <> '' then 1 else 0 end))
             / 10.0 * (w->>'profile')::numeric pts) pr
    cross join lateral (
      select coalesce(max(case when ra.status = 'accepted' then 0.6 + least(jsonb_array_length(ra.cases), 3) / 3.0 * 0.4 else 0 end), 0)
             * (w->>'application')::numeric pts
      from fol_rank_applications ra where ra.year = p_year and ra.firm_id = f.id and ra.area_slug = a.area and ra.is_test = p_test) ap
    where f.status = 'published' and f.is_test = p_test and not f.is_sample
  ) x;

  get diagnostics n_all = row_count;
  select count(*) into n_sel from fol_rank_entries where year = p_year and selected and is_test = p_test;
  if not p_test then update fol_rank_cycles set scanned_at = now(), phase = case when phase in ('closed','applications','scanning') then 'review' else phase end where year = p_year; end if;
  return jsonb_build_object('year', p_year, 'scored', n_all, 'selected', n_sel);
end $$;

-- the report the scan sends: totals, the selected list per area and tier, the flagged rows, near misses
create or replace function public.fol_rank_report(p_year int, p_test boolean default false) returns jsonb
language sql security definer set search_path = public as $$
  select jsonb_build_object(
    'year', p_year,
    'scored', (select count(*) from fol_rank_entries where year = p_year and is_test = p_test),
    'firms', (select count(distinct firm_id) from fol_rank_entries where year = p_year and is_test = p_test),
    'selected', (select count(*) from fol_rank_entries where year = p_year and is_test = p_test and selected),
    'by_area', coalesce((select jsonb_agg(jsonb_build_object('area', area_slug, 'tier1', t1, 'tier2', t2) order by area_slug) from (
        select area_slug, count(*) filter (where tier = 1) t1, count(*) filter (where tier = 2) t2
        from fol_rank_entries where year = p_year and is_test = p_test and selected group by area_slug) s), '[]'::jsonb),
    'list', coalesce((select jsonb_agg(jsonb_build_object('firm', f.name, 'slug', f.slug, 'area', e.area_slug, 'region', e.region,
        'tier', e.tier, 'score', e.score, 'parts', e.parts, 'flags', e.flags, 'claimed', f.claimed) order by e.area_slug, e.tier, e.score desc)
        from fol_rank_entries e join fol_firms f on f.id = e.firm_id where e.year = p_year and e.is_test = p_test and e.selected), '[]'::jsonb),
    'flagged', coalesce((select jsonb_agg(jsonb_build_object('firm', f.name, 'area', e.area_slug, 'flags', e.flags, 'score', e.score))
        from fol_rank_entries e join fol_firms f on f.id = e.firm_id where e.year = p_year and e.is_test = p_test and jsonb_array_length(e.flags) > 0), '[]'::jsonb),
    'near', coalesce((select jsonb_agg(x) from (select jsonb_build_object('firm', f.name, 'area', e.area_slug, 'score', e.score,
        'reviews', e.parts->'review_count') x from fol_rank_entries e join fol_firms f on f.id = e.firm_id
        where e.year = p_year and e.is_test = p_test and not e.selected order by e.score desc limit 20) n), '[]'::jsonb))
$$;

-- forum counters (called by the server after an answer or a vote)
create or replace function public.fol_forum_refresh(p_topic uuid) returns void
language sql security definer set search_path = public as $$
  update fol_forum_topics t set answers_count = (select count(*) from fol_forum_answers a where a.topic_id = t.id and a.status = 'published'),
    last_answer_at = (select max(published_at) from fol_forum_answers a where a.topic_id = t.id and a.status = 'published')
  where t.id = p_topic;
$$;
create or replace function public.fol_forum_view(p_slug text) returns void
language sql security definer set search_path = public as $$
  update fol_forum_topics set views = views + 1 where slug = p_slug and status = 'published';
$$;

revoke all on function public.fol_rank_scan(int, boolean), public.fol_rank_report(int, boolean), public.fol_forum_refresh(uuid) from public, anon, authenticated;
revoke all on function public.fol_forum_view(text) from public;
grant execute on function public.fol_forum_view(text) to anon, authenticated;
