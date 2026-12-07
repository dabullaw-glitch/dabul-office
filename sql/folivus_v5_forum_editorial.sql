-- Forums: editorial common questions ("שאלה נפוצה"). APPLIED 7.12.2026 (migration fol_forum_editorial_source).
-- 513 common questions with one general answer each were seeded in the 40 forums (11 to 20 per forum), source = 'editorial'.
-- They are written by the site's editors, never presented as a visitor's question or as a lawyer's answer:
--   topic page: labelled "שאלה נפוצה", no QAPage; answer signed "מערכת <brand> · מידע כללי"; firm answers always shown first.
--   forum page: listed as an FAQ with the answers visible, marked up as FAQPage.
-- Real questions (source 'member') and firm answers (source 'firm') are unaffected. To replace the editorial rows later:
--   delete from fol_forum_topics where source = 'editorial' and forum_slug = '<forum>';  (answers cascade)
-- Backup of the forum rows before the seed: public.docs coll 'sitebak', id 'fol-forums-before-editorial-seed-20261207'.

alter table public.fol_forum_topics add column if not exists source text not null default 'member';
alter table public.fol_forum_topics drop constraint if exists fol_forum_topics_source_check;
alter table public.fol_forum_topics add constraint fol_forum_topics_source_check check (source in ('member','editorial'));
alter table public.fol_forum_topics add column if not exists seo_title text;
alter table public.fol_forum_topics add column if not exists seo_description text;
alter table public.fol_forum_topics drop constraint if exists fol_forum_topics_seo_check;
alter table public.fol_forum_topics add constraint fol_forum_topics_seo_check check ((seo_title is null or char_length(seo_title) between 10 and 70) and (seo_description is null or char_length(seo_description) between 50 and 170));

alter table public.fol_forum_answers add column if not exists source text not null default 'firm';
alter table public.fol_forum_answers drop constraint if exists fol_forum_answers_source_check;
alter table public.fol_forum_answers add constraint fol_forum_answers_source_check check (source in ('firm','editorial'));
alter table public.fol_forum_answers alter column firm_id drop not null;
alter table public.fol_forum_answers drop constraint if exists fol_forum_answers_firm_source_check;
alter table public.fol_forum_answers add constraint fol_forum_answers_firm_source_check check ((source = 'firm' and firm_id is not null) or (source = 'editorial' and firm_id is null));

create index if not exists fol_forum_topics_source_idx on public.fol_forum_topics (forum_slug, source);
create index if not exists fol_forum_answers_source_idx on public.fol_forum_answers (topic_id, source);

grant select (source, seo_title, seo_description) on public.fol_forum_topics to anon, authenticated;
grant select (source) on public.fol_forum_answers to anon, authenticated;

-- The seed used a temporary helper public.fol_seed_editorial(text, jsonb); it was retired (now only raises) because
-- dropping it needs a manual confirmation. Safe to drop: drop function if exists public.fol_seed_editorial(text, jsonb);
