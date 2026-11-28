-- Team of One growth (28.11.2026, Yakir approved "תעשה הכל מקצה לקצה"):
--  1. "הזמינו חבר": every member gets a personal link (?ref=CODE). A friend who signs up through it and later pays a full
--     price (50 ₪ or more, so the 1 ₪ first month does not count) gives the member one free month of the subscription
--     (too_sub_extend, the same renewal setting the member already has, so the paid renewal simply moves one month later).
--     Limits: one inviter per new account, only accounts up to 14 days old can be linked, no self-invites, at most 12
--     free months per member in 365 days.
--  2. Free starter kit for an email (/matana/): too_lead_add keeps name, email, the marketing consent (separate box, not
--     ticked by default) and where it came from. No account. Mails go only to leads with consent=true.
--  3. too_growth_admin(): numbers for the admin retention pane (first month to second month, invites, leads).
-- Every table is closed (row level security on, no policies): reads and writes go only through these functions.

create table if not exists public.too_ref_codes (
  user_id uuid primary key references public.too_profiles(id) on delete cascade,
  code text not null unique check (code ~ '^[A-Z2-9]{6}$'),
  created_at timestamptz not null default now()
);
alter table public.too_ref_codes enable row level security;

create table if not exists public.too_referrals (
  id bigint generated always as identity primary key,
  referrer uuid not null references public.too_profiles(id) on delete cascade,
  referred uuid not null unique references public.too_profiles(id) on delete cascade,
  code text not null,
  status text not null default 'joined' check (status in ('joined', 'rewarded', 'capped', 'void')),
  created_at timestamptz not null default now(),
  rewarded_at timestamptz,
  order_id uuid,
  check (referrer <> referred)
);
create index if not exists too_referrals_referrer on public.too_referrals(referrer);
alter table public.too_referrals enable row level security;

create table if not exists public.too_leads (
  id bigint generated always as identity primary key,
  email text not null,
  name text,
  consent boolean not null default false,
  consent_at timestamptz,
  source text,
  ref text,
  created_at timestamptz not null default now(),
  last_at timestamptz not null default now(),
  hits int not null default 1,
  unsubscribed boolean not null default false,
  check (char_length(email) between 5 and 160 and email = lower(email)),
  check (name is null or char_length(name) <= 80)
);
create unique index if not exists too_leads_email on public.too_leads(email);
alter table public.too_leads enable row level security;

-- ---------- invite a friend ----------
create or replace function public.too_ref_me() returns jsonb language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); c text; abc text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; i int;
begin
  if uid is null then raise exception 'not_logged_in'; end if;
  if not exists (select 1 from public.too_profiles where id = uid and not blocked) then raise exception 'not_logged_in'; end if;
  select code into c from public.too_ref_codes where user_id = uid;
  while c is null loop
    c := '';
    for i in 1..6 loop c := c || substr(abc, 1 + floor(random() * length(abc))::int, 1); end loop;
    begin insert into public.too_ref_codes(user_id, code) values (uid, c);
    exception when unique_violation then c := null; end;
    select code into c from public.too_ref_codes where user_id = uid;
  end loop;
  return jsonb_build_object('code', c,
    'joined', (select count(*) from public.too_referrals where referrer = uid and status <> 'void'),
    'rewarded', (select count(*) from public.too_referrals where referrer = uid and status = 'rewarded'));
end $$;

create or replace function public.too_ref_claim(p_code text) returns jsonb language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); r uuid; joined timestamptz; c text := upper(trim(coalesce(p_code, '')));
begin
  if uid is null then return jsonb_build_object('ok', false, 'why', 'login'); end if;
  if c !~ '^[A-Z2-9]{6}$' then return jsonb_build_object('ok', false, 'why', 'code'); end if;
  select user_id into r from public.too_ref_codes where code = c;
  if r is null then return jsonb_build_object('ok', false, 'why', 'code'); end if;
  if r = uid then return jsonb_build_object('ok', false, 'why', 'self'); end if;
  if exists (select 1 from public.too_referrals where referred = uid) then return jsonb_build_object('ok', false, 'why', 'done'); end if;
  select created_at into joined from public.too_profiles where id = uid;
  if joined is null or joined < now() - interval '14 days' then return jsonb_build_object('ok', false, 'why', 'old'); end if;
  if exists (select 1 from public.too_profiles where id = r and blocked) then return jsonb_build_object('ok', false, 'why', 'code'); end if;
  insert into public.too_referrals(referrer, referred, code) values (r, uid, c) on conflict (referred) do nothing;
  insert into public.too_audit(actor, action, detail) values (uid, 'referral_joined', jsonb_build_object('code', c));
  return jsonb_build_object('ok', true);
end $$;

-- When a referred friend pays a full price for the first time, the inviter gets one free month.
create or replace function public.too_ref_on_paid() returns trigger language plpgsql security definer set search_path = public as $$
declare rf public.too_referrals; renew boolean; got int;
begin
  if new.status <> 'paid' or coalesce(new.amount_ils, 0) < 50 then return new; end if;
  if tg_op = 'UPDATE' and old.status = 'paid' then return new; end if;
  select * into rf from public.too_referrals where referred = new.user_id and status = 'joined' for update;
  if not found then return new; end if;
  select count(*) into got from public.too_referrals where referrer = rf.referrer and status = 'rewarded' and rewarded_at > now() - interval '365 days';
  if got >= 12 then
    update public.too_referrals set status = 'capped', order_id = new.id where id = rf.id;
    return new;
  end if;
  select coalesce(bool_or(auto_renew), false) into renew from public.too_access
   where user_id = rf.referrer and kind = 'subscription' and not revoked and ends_at > now();
  perform public.too_sub_extend(rf.referrer, 1, null, 'חודש במתנה: חבר שהזמנתם הצטרף', renew);
  update public.too_referrals set status = 'rewarded', rewarded_at = now(), order_id = new.id where id = rf.id;
  insert into public.too_audit(actor, action, detail) values (rf.referrer, 'referral_reward', jsonb_build_object('referral', rf.id, 'order', new.id));
  return new;
end $$;
drop trigger if exists too_ref_paid on public.too_orders;
create trigger too_ref_paid after insert or update of status on public.too_orders for each row execute function public.too_ref_on_paid();

-- ---------- free starter kit for an email ----------
create or replace function public.too_lead_add(p_name text, p_email text, p_consent boolean, p_source text, p_ref text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare e text := lower(trim(coalesce(p_email, ''))); n text := nullif(left(trim(coalesce(p_name, '')), 80), '');
begin
  if e !~ '^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$' or char_length(e) > 160 then raise exception 'email'; end if;
  -- simple brake against floods: at most 40 new or repeated sign-ups in 10 minutes, site-wide
  if (select count(*) from public.too_leads where last_at > now() - interval '10 minutes') >= 40 then raise exception 'rate'; end if;
  insert into public.too_leads(email, name, consent, consent_at, source, ref)
  values (e, n, coalesce(p_consent, false), case when p_consent then now() end, left(p_source, 40), left(upper(p_ref), 6))
  on conflict (email) do update set
    name = coalesce(excluded.name, public.too_leads.name),
    consent = public.too_leads.consent or excluded.consent,
    consent_at = case when excluded.consent and not public.too_leads.consent then now() else public.too_leads.consent_at end,
    unsubscribed = case when excluded.consent then false else public.too_leads.unsubscribed end,
    last_at = now(), hits = public.too_leads.hits + 1;
  return jsonb_build_object('ok', true);
end $$;

-- ---------- numbers for the admin ----------
create or replace function public.too_growth_admin() returns jsonb language plpgsql security definer set search_path = public as $$
declare base int; conv int;
begin
  perform public.too_admin_check();
  -- members whose first month started more than 30 days ago, and how many of them paid a full price after it
  with firsts as (
    select o.user_id, min(coalesce(o.paid_at, o.created_at)) at from public.too_orders o
     where o.status in ('paid', 'test') and o.plan_code = 'monthly' group by o.user_id)
  select count(*), count(*) filter (where exists (select 1 from public.too_orders p where p.user_id = f.user_id and p.status = 'paid' and p.amount_ils >= 50 and coalesce(p.paid_at, p.created_at) > f.at))
    into base, conv from firsts f where f.at < now() - interval '30 days';
  return jsonb_build_object(
    'first_base', base, 'first_conv', conv, 'first_rate', case when base > 0 then round(conv * 100.0 / base, 1) else null end,
    'ref_joined', (select count(*) from public.too_referrals where status <> 'void'),
    'ref_rewarded', (select count(*) from public.too_referrals where status = 'rewarded'),
    'ref_top', coalesce((select jsonb_agg(jsonb_build_object('name', p.full_name, 'email', p.email, 'n', x.n) order by x.n desc) from (
       select referrer, count(*) n from public.too_referrals where status <> 'void' group by referrer order by count(*) desc limit 5) x
       join public.too_profiles p on p.id = x.referrer), '[]'::jsonb),
    'leads', (select count(*) from public.too_leads),
    'leads_consent', (select count(*) from public.too_leads where consent and not unsubscribed),
    'leads_7', (select count(*) from public.too_leads where created_at > now() - interval '7 days'),
    'leads_list', coalesce((select jsonb_agg(jsonb_build_object('name', name, 'email', email, 'consent', consent and not unsubscribed, 'source', source, 'at', created_at) order by created_at desc) from (
       select * from public.too_leads order by created_at desc limit 200) l), '[]'::jsonb));
end $$;

revoke all on function public.too_ref_on_paid() from public, anon, authenticated;
revoke all on function public.too_ref_me(), public.too_ref_claim(text), public.too_growth_admin() from public, anon;
grant execute on function public.too_ref_me(), public.too_ref_claim(text), public.too_growth_admin() to authenticated;
revoke all on function public.too_lead_add(text, text, boolean, text, text) from public;
grant execute on function public.too_lead_add(text, text, boolean, text, text) to anon, authenticated;
