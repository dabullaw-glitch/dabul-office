-- folivus v4 (7.12.2026, approved by the owner): three new purchase types.
--  forum : a firm manages one forum for a year ("מנהל הפורום"), one firm per forum.
--  rank  : the digital kit for a firm selected to "נבחרי השנה" (seal files, certificate, post); full kit adds a
--          sponsored profile article and the extended card for a year. Plans stay inactive until the owner sets prices.
--  article for advertisers who are not law firms (appraisers, mortgage advisers...): no firm row is created.

alter table public.fol_placements drop constraint if exists fol_placements_kind_check;
alter table public.fol_placements add constraint fol_placements_kind_check check (kind = any (array['listing','court','tool','article','provider','forum','rank']));
alter table public.fol_plans drop constraint if exists fol_plans_kind_check;
alter table public.fol_plans add constraint fol_plans_kind_check check (kind = any (array['free','listing','court','tool','article','provider','forum','rank']));

alter table public.fol_sponsored add column if not exists advertiser jsonb not null default '{}'::jsonb;
alter table public.fol_rank_entries add column if not exists kit text check (kit is null or kit in ('digital','full'));
grant select (kit) on public.fol_rank_entries to anon, authenticated;

insert into public.fol_plans (id, name, tier, price_year, price_note, features, is_final, sort, active, kind, unit, unit_price, period_months, limits) values
  ('forum-moderator', 'מנהל פורום', 0, 1900, 'לשנה, לפני מע"מ', '[]', true, 45, true, 'forum', 'year', 1900, 12, '{"per_target":1}'),
  ('rank-digital', 'ערכת נבחרים דיגיטלית', 0, 1490, 'לשנת הבחירה, לפני מע"מ', '[]', true, 80, false, 'rank', 'year', 1490, 12, '{"kit":"digital"}'),
  ('rank-full', 'ערכת נבחרים מלאה', 0, 3490, 'לשנת הבחירה, לפני מע"מ', '[]', true, 81, false, 'rank', 'year', 3490, 12, '{"kit":"full"}')
on conflict (id) do nothing;

create or replace function public.fol_slot_free(p_kind text, p_target text, p_area text, p_city text, p_home boolean, p_firm uuid)
 returns text language plpgsql stable security definer set search_path to 'public' as $function$
declare lim jsonb := coalesce(public.fol_setting('limits'), '{}'::jsonb); n int; cap int;
begin
  if p_kind = 'listing' then
    if p_firm is not null and exists (select 1 from public.fol_placements where status = 'active' and kind = 'listing' and firm_id = p_firm
        and area_slug = p_area and city_slug is not distinct from p_city) then return 'own'; end if;
    select count(*) into n from public.fol_placements where status = 'active' and kind = 'listing' and area_slug = p_area
      and city_slug is not distinct from p_city;
    cap := coalesce((lim->>'listing_per_page')::int, 6);
    if n >= cap then return 'full'; end if;
    if p_home then
      select count(*) into n from public.fol_placements where status = 'active' and kind = 'listing' and home;
      if n >= coalesce((lim->>'home_slots')::int, 6) then return 'full'; end if;
    end if;
    return '';
  elsif p_kind in ('court','provider','tool','forum') then
    if p_kind <> 'provider' and p_firm is not null and exists (select 1 from public.fol_placements where status = 'active' and kind = p_kind
        and target = p_target and firm_id = p_firm) then return 'own'; end if;
    select count(*) into n from public.fol_placements where status = 'active' and kind = p_kind and target = p_target;
    cap := case p_kind when 'court' then coalesce((lim->>'court_firms')::int, 3) when 'provider' then coalesce((lim->>'court_providers')::int, 4)
                       when 'forum' then coalesce((lim->>'forum_moderators')::int, 1)
                       else coalesce((lim->>'tool_sponsors')::int, 1) end;
    return case when n >= cap then 'full' else '' end;
  elsif p_kind = 'rank' then
    if p_firm is not null and exists (select 1 from public.fol_placements where status = 'active' and kind = 'rank' and target = p_target and firm_id = p_firm)
      then return 'own'; end if;
    return '';
  end if;
  return '';
end $function$;

create or replace function public.fol_fulfill(p_order uuid, p_amount numeric, p_ref text, p_doc text)
 returns jsonb language plpgsql security definer set search_path to 'public', 'extensions' as $function$
declare o public.fol_orders; pl public.fol_plans; fid uuid; f jsonb; st timestamptz; en timestamptz; mon int;
        s jsonb; why text; pid uuid; ids uuid[] := '{}'; prev public.fol_placements; sp uuid; isnat boolean;
        isadv boolean; v_kit text; top_area text;
begin
  select * into o from public.fol_orders where id = p_order for update;
  if not found then raise exception 'no_order'; end if;
  if o.status <> 'pending' then return jsonb_build_object('ok', true, 'again', true, 'status', o.status); end if;
  select * into pl from public.fol_plans where id = o.plan_id;
  if not found then raise exception 'no_plan'; end if;
  if p_amount is not null and p_amount + 0.009 < o.total_ils then
    update public.fol_orders set status = 'review', paid_amount = p_amount, provider_ref = left(p_ref, 120), provider_doc = left(p_doc, 120),
      note = coalesce(note || ' | ', '') || 'שולם סכום נמוך מהמחיר', updated_at = now() where id = o.id;
    insert into public.fol_audit(action, detail) values ('pay_amount_mismatch', jsonb_build_object('order', o.id, 'paid', p_amount, 'price', o.total_ils));
    return jsonb_build_object('ok', false, 'review', true, 'why', 'amount');
  end if;
  perform pg_advisory_xact_lock(hashtext('fol_slots'));
  mon := case when pl.unit = 'month' then greatest(1, coalesce(o.months, 1)) else pl.period_months end;
  isadv := pl.kind = 'article' and o.firm_id is null and coalesce(o.advertiser->>'name', '') <> '';

  if o.renewal_of is not null then
    select * into prev from public.fol_placements where id = o.renewal_of for update;
    if not found then raise exception 'no_placement'; end if;
    if prev.status <> 'active' then
      why := public.fol_slot_free(prev.kind, prev.target, prev.area_slug, prev.city_slug, prev.home, null);
      if why = 'full' then
        update public.fol_orders set status = 'review', note = coalesce(note || ' | ', '') || 'המקום כבר תפוס', paid_amount = p_amount,
          provider_ref = left(p_ref, 120), updated_at = now() where id = o.id;
        return jsonb_build_object('ok', false, 'review', true, 'why', 'full');
      end if;
    end if;
    st := greatest(now(), prev.ends_at); en := st + make_interval(months => mon);
    update public.fol_placements set ends_at = en, status = 'active', reminders = '{}'::jsonb, renew_token_hash = null, updated_at = now()
      where id = prev.id;
    update public.fol_sponsored set ends_at = en, status = case when status = 'expired' then 'published' else status end, updated_at = now()
      where placement_id = prev.id;
    if prev.kind = 'forum' then
      update public.fol_forums set moderator_firm_id = prev.firm_id, moderator_until = en::date where slug = prev.target;
    end if;
    fid := prev.firm_id; ids := array[prev.id];
  else
    fid := o.firm_id;
    if fid is null and pl.kind <> 'provider' and not isadv then
      f := coalesce(o.details->'firm', '{}'::jsonb);
      insert into public.fol_firms(slug, name, city_slug, address, phone, website, areas, source, claimed, claimed_at, status, is_test)
      values ('firm-' || substr(md5(gen_random_uuid()::text), 1, 10), coalesce(nullif(f->>'name', ''), o.firm_name),
              nullif(f->>'city', ''), nullif(f->>'address', ''), coalesce(nullif(f->>'phone', ''), o.phone), nullif(f->>'website', ''),
              coalesce(array(select jsonb_array_elements_text(coalesce(f->'areas', '[]'::jsonb))), '{}'),
              'self', true, now(), 'published', o.is_test)
      returning id into fid;
      update public.fol_orders set firm_id = fid where id = o.id;
    end if;
    st := now(); en := st + make_interval(months => mon);
    if coalesce((pl.limits->>'card')::boolean, false) then
      select id into pid from public.fol_placements where status = 'active' and kind = 'listing' and target = 'card' and firm_id = fid limit 1;
      if pid is not null then
        update public.fol_placements set ends_at = ends_at + make_interval(months => mon), auto_renew = o.auto_renew,
          auto_renew_consent_at = o.auto_renew_consent_at, updated_at = now() where id = pid;
      else
        insert into public.fol_placements(order_id, firm_id, plan_id, kind, target, starts_at, ends_at, is_test, auto_renew, auto_renew_consent_at)
        values (o.id, fid, pl.id, 'listing', 'card', st, en, o.is_test, o.auto_renew, o.auto_renew_consent_at) returning id into pid;
      end if;
      ids := array[pid];
    elsif pl.kind = 'listing' then
      isnat := coalesce(pl.limits->>'scope', '') = 'nationwide';
      for s in select * from jsonb_array_elements(o.slots) loop
        why := public.fol_slot_free('listing', null, s->>'area', case when isnat then null else s->>'city' end, isnat and coalesce((pl.limits->>'home')::boolean, false), fid);
        if why = 'full' then
          update public.fol_orders set status = 'review', note = coalesce(note || ' | ', '') || 'מקום נתפס לפני התשלום', paid_amount = p_amount,
            provider_ref = left(p_ref, 120), updated_at = now() where id = o.id;
          return jsonb_build_object('ok', false, 'review', true, 'why', 'full');
        end if;
      end loop;
      for s in select * from jsonb_array_elements(o.slots) loop
        select id into pid from public.fol_placements where status = 'active' and kind = 'listing' and firm_id = fid
          and area_slug = s->>'area' and city_slug is not distinct from (case when isnat then null else s->>'city' end) limit 1;
        if pid is not null then
          update public.fol_placements set ends_at = ends_at + make_interval(months => mon), plan_id = case when (select tier from public.fol_plans where id = plan_id) < pl.tier then pl.id else plan_id end,
            home = home or (isnat and coalesce((pl.limits->>'home')::boolean, false)), updated_at = now() where id = pid;
        else
          insert into public.fol_placements(order_id, firm_id, plan_id, kind, area_slug, city_slug, home, starts_at, ends_at, is_test)
          values (o.id, fid, pl.id, 'listing', s->>'area', case when isnat then null else s->>'city' end,
                  isnat and coalesce((pl.limits->>'home')::boolean, false), st, en, o.is_test) returning id into pid;
        end if;
        ids := ids || pid; pid := null;
      end loop;
    elsif pl.kind in ('court','tool','provider','forum') then
      why := public.fol_slot_free(pl.kind, o.target, null, null, false, case when pl.kind = 'provider' then null else fid end);
      if why = 'full' then
        update public.fol_orders set status = 'review', note = coalesce(note || ' | ', '') || 'המקום נתפס לפני התשלום', paid_amount = p_amount,
          provider_ref = left(p_ref, 120), updated_at = now() where id = o.id;
        return jsonb_build_object('ok', false, 'review', true, 'why', 'full');
      elsif why = 'own' then
        select id into pid from public.fol_placements where status = 'active' and kind = pl.kind and target = o.target and firm_id = fid limit 1;
        update public.fol_placements set ends_at = ends_at + make_interval(months => mon), auto_renew = o.auto_renew,
          auto_renew_consent_at = o.auto_renew_consent_at, updated_at = now() where id = pid returning ends_at into en;
      else
        insert into public.fol_placements(order_id, firm_id, plan_id, kind, target, advertiser, starts_at, ends_at, is_test, auto_renew, auto_renew_consent_at)
        values (o.id, case when pl.kind = 'provider' then null else fid end, pl.id, pl.kind, o.target,
                case when pl.kind = 'provider' then o.advertiser else '{}'::jsonb end, st, en, o.is_test, o.auto_renew, o.auto_renew_consent_at) returning id into pid;
      end if;
      if pl.kind = 'forum' then
        update public.fol_forums set moderator_firm_id = fid, moderator_until = en::date where slug = o.target;
      end if;
      ids := array[pid];
    elsif pl.kind = 'article' then
      insert into public.fol_placements(order_id, firm_id, plan_id, kind, target, advertiser, starts_at, ends_at, is_test)
      values (o.id, fid, pl.id, 'article', null, case when isadv then o.advertiser else '{}'::jsonb end, st, en, o.is_test) returning id into pid;
      insert into public.fol_sponsored(order_id, placement_id, firm_id, brief, advertiser, status, ends_at, is_test)
      values (o.id, pid, fid, o.brief, case when isadv then o.advertiser else '{}'::jsonb end, 'brief', en, o.is_test) returning id into sp;
      update public.fol_placements set target = sp::text where id = pid;
      ids := array[pid];
    elsif pl.kind = 'rank' then
      -- only a firm selected and published for that year can buy its kit
      if not exists (select 1 from public.fol_rank_entries e join public.fol_rank_cycles c on c.year = e.year
                     where e.year::text = o.target and e.firm_id = fid and e.selected and c.phase = 'published') then
        update public.fol_orders set status = 'review', note = coalesce(note || ' | ', '') || 'המשרד לא ברשימת הנבחרים של השנה', paid_amount = p_amount,
          provider_ref = left(p_ref, 120), updated_at = now() where id = o.id;
        return jsonb_build_object('ok', false, 'review', true, 'why', 'not_selected');
      end if;
      v_kit := coalesce(pl.limits->>'kit', 'digital');
      select id into pid from public.fol_placements where status = 'active' and kind = 'rank' and target = o.target and firm_id = fid limit 1;
      if pid is null then
        insert into public.fol_placements(order_id, firm_id, plan_id, kind, target, starts_at, ends_at, is_test)
        values (o.id, fid, pl.id, 'rank', o.target, st, en, o.is_test) returning id into pid;
      end if;
      update public.fol_rank_entries e set kit = case when e.kit = 'full' or v_kit = 'full' then 'full' else 'digital' end
        where e.year::text = o.target and e.firm_id = fid and e.selected;
      ids := array[pid];
      if v_kit = 'full' then
        -- the extended card for a year, and a sponsored profile article (drafted by the content team, approved by the firm)
        insert into public.fol_placements(order_id, firm_id, plan_id, kind, target, starts_at, ends_at, is_test)
        values (o.id, fid, pl.id, 'listing', 'card', st, en, o.is_test) returning id into pid;
        ids := ids || pid;
        select area_slug into top_area from public.fol_rank_entries where year::text = o.target and firm_id = fid and selected order by tier nulls last, score desc limit 1;
        insert into public.fol_placements(order_id, firm_id, plan_id, kind, target, starts_at, ends_at, is_test)
        values (o.id, fid, pl.id, 'article', null, st, en, o.is_test) returning id into pid;
        insert into public.fol_sponsored(order_id, placement_id, firm_id, brief, status, ends_at, is_test)
        values (o.id, pid, fid, jsonb_build_object('topic', 'כתבת פרופיל: נבחרי השנה ' || o.target, 'area', coalesce(top_area, ''), 'points', '', 'audience', ''), 'brief', en, o.is_test)
        returning id into sp;
        update public.fol_placements set target = sp::text where id = pid;
        ids := ids || pid;
      end if;
    end if;
  end if;

  update public.fol_orders set status = 'paid', paid_at = now(), paid_amount = coalesce(p_amount, o.total_ils),
    provider_ref = left(p_ref, 120), provider_doc = left(p_doc, 120),
    result = jsonb_build_object('placements', to_jsonb(ids), 'ends_at', en, 'firm', fid), updated_at = now() where id = o.id;
  if fid is not null then perform public.fol_firm_refresh(fid); end if;
  insert into public.fol_audit(action, detail) values ('order_paid', jsonb_build_object('order', o.id, 'plan', o.plan_id, 'amount', o.total_ils, 'test', o.is_test));
  return jsonb_build_object('ok', true, 'firm', fid, 'placements', to_jsonb(ids), 'ends_at', en, 'kind', pl.kind, 'sponsored', sp);
end $function$;

-- sponsored list: firm articles and advertiser articles (an advertiser has no firm row; its name and site come from the order)
create or replace function public.fol_public_sponsored(p_slug text default null, p_test boolean default false)
 returns jsonb language sql stable security definer set search_path to 'public' as $function$
  select coalesce(jsonb_agg(jsonb_build_object('slug', s.slug, 'title', s.title, 'body_md', case when p_slug is null then null else s.body_md end,
           'published_at', s.published_at, 'label', 'תוכן ממומן', 'test', s.is_test,
           'firm', case when f.id is not null then jsonb_build_object('slug', f.slug, 'name', f.name, 'phone', f.phone, 'website', f.website)
                        else jsonb_build_object('slug', null, 'name', s.advertiser->>'name', 'phone', s.advertiser->>'phone', 'website', s.advertiser->>'website',
                                                'category', s.advertiser->>'category') end) order by s.published_at desc), '[]'::jsonb)
  from public.fol_sponsored s left join public.fol_firms f on f.id = s.firm_id
  where s.status = 'published' and (s.ends_at is null or s.ends_at > now())
    and ((f.id is not null and f.status = 'published') or (s.firm_id is null and coalesce(s.advertiser->>'name', '') <> ''))
    and (p_slug is null or s.slug = p_slug)
    and (not s.is_test or (p_test and coalesce((public.fol_setting('test_mode'))::text::boolean, false))) $function$;
