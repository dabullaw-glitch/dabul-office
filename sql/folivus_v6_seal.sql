-- "אתר מומלץ" seal (7.12.2026, owner's decision): only firms with a paid package may use it.
-- Paid = an active fol_placements row, or a paid order of a kit, rank or card plan within that plan's period.
-- PUBLIC, read at build time with the public key: the slugs of published firms whose seal is valid. The firm profile
-- shows "החותם בתוקף לשנת <year>" only for these; any other profile opened from a seal link (?seal=1) says it is not valid.
create or replace function public.fol_public_seal(p_test boolean default false)
returns jsonb language sql stable security definer set search_path = public as $$
  with tm as (select coalesce((public.fol_setting('test_mode'))::text::boolean, false) on_)
  select coalesce(jsonb_agg(f.slug order by f.slug), '[]'::jsonb) from public.fol_firms f
  where f.status = 'published' and (
    exists (select 1 from public.fol_placements p where p.firm_id = f.id and p.status = 'active' and p.ends_at > now()
            and (not p.is_test or (p_test and (select on_ from tm))))
    or exists (select 1 from public.fol_orders o join public.fol_plans pl on pl.id = o.plan_id
            where o.firm_id = f.id and o.status = 'paid'
              and (pl.kind = 'rank' or pl.id like 'kit%' or coalesce((pl.limits->>'card')::boolean, false))
              and coalesce(o.paid_at, o.updated_at) > now() - make_interval(months => greatest(1, coalesce(pl.period_months, 12)))
              and (not o.is_test or (p_test and (select on_ from tm)))))
$$;
revoke all on function public.fol_public_seal(boolean) from public;
grant execute on function public.fol_public_seal(boolean) to anon, authenticated;
