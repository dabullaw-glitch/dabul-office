-- Team of One security pass (7.12.2026): the no-charge test purchase (too_checkout_test) works only for the site's admins
-- (office users or Team of One admins, too_is_admin()). Before this, while too_settings.test_mode is true, any fresh account
-- (too-signup or Google sign-in) could call too_ensure_profile and then this function and get course access without paying.
-- A regular account now gets 'test_mode_off', which the site shows as "התשלום באתר ייפתח בקרוב". Real payments (too-pay) are
-- unchanged and still off while test_mode is on. Backup of the previous definition: docs sitebak/too-checkout-test-before-20261207.
-- Applied live with CREATE OR REPLACE; the body below is otherwise identical to sql/teamofone_single_courses.sql.

create or replace function public.too_checkout_test(p_plan text)
 returns jsonb
 language plpgsql
 security definer
 set search_path to 'public'
as $function$
declare uid uuid := auth.uid(); pl public.too_plans; oid uuid; tm boolean; amt int; intro int;
begin
  if uid is null then raise exception 'not_logged_in'; end if;
  -- 7.12.2026 security: the no-charge test purchase is for the site's admins (office users / Team of One admins) only.
  -- A regular account gets the same answer as when real payment is not open yet. Backup: docs sitebak/too-checkout-test-before-20261207.
  if not coalesce(public.too_is_admin(), false) then raise exception 'test_mode_off'; end if;
  if not exists (select 1 from public.too_profiles where id = uid and not blocked) then raise exception 'no_profile'; end if;
  select coalesce((value)::text::boolean, false) into tm from public.too_settings where key = 'test_mode';
  if not coalesce(tm, false) then raise exception 'test_mode_off'; end if;
  select * into pl from public.too_plans where code = p_plan and active;
  if not found then raise exception 'no_plan'; end if;
  if pl.kind = 'module' then
    if coalesce(pl.price_ils, 0) <= 0 then raise exception 'no_price'; end if;
    if not exists (select 1 from public.too_modules where id = pl.module_id and published) then raise exception 'not_open'; end if;
  end if;
  intro := public.too_intro_price(uid, pl.code);
  amt := coalesce(intro, pl.price_ils);
  insert into public.too_orders(user_id, plan_code, amount_ils, status, provider, note)
    values (uid, pl.code, amt, 'test', 'test', case when intro is not null then 'רכישת בדיקה, מבצע חודש ראשון, בלי חיוב' else 'רכישת בדיקה, בלי חיוב' end) returning id into oid;
  if pl.kind = 'one_time' then
    if not exists (select 1 from public.too_access where user_id = uid and kind = 'course' and not revoked and ends_at is null) then
      insert into public.too_access(user_id, kind, order_id, note) values (uid, 'course', oid, 'רכישת הקורס');
    end if;
    if pl.bonus_sub_months > 0 then perform public.too_sub_extend(uid, pl.bonus_sub_months, oid, 'חודשי מנוי במתנה עם הקורס', false); end if;
  elsif pl.kind = 'module' then
    if not exists (select 1 from public.too_access where user_id = uid and kind = 'module' and module_id = pl.module_id and not revoked and ends_at is null) then
      insert into public.too_access(user_id, kind, module_id, order_id, note) values (uid, 'module', pl.module_id, oid, 'רכישת קורס בודד');
    end if;
  else
    perform public.too_sub_extend(uid, 1, oid, case when intro is not null then 'מנוי חודשי, חודש ראשון במבצע' else 'מנוי חודשי' end, true);
  end if;
  perform public.too_log('checkout_test', jsonb_build_object('plan', pl.code, 'order', oid, 'amount', amt, 'intro', intro is not null));
  return jsonb_build_object('order', oid, 'plan', pl.code, 'amount', amt);
end $function$;
