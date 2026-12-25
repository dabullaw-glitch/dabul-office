# Podcast bulk batch: preparing each pre-recorded episode for its release

Read by the scheduled task "פודקאסט: הכנת הפרק הבא לעלייה" (Thursday and Sunday morning). Built 25.12.2026. Yakir approved that
day in the chat, 12:28 "מאשר הכל, תריץ את כל הפרקים עד שיגמרו הקרדיטים לגמרי ואז אני אבטל את המנוי" and 12:36 "תריץ הכל מקצה לקצה
כולל כתיבה עריכה הקול שלי שמדבר והתזמון קדימה": writing, voice, editing and scheduling of ep12 onward need no further approval.
His private listening page (podlisten/) lets him approve or ask for a fix; a fix he asked for is always honoured.

The voice of every episode was recorded in one go before the ElevenLabs subscription ended (about 25.1.2027) and lies in private
storage: docs podcast/epNN.voice.parts [{h, path}] (bucket 'files'). After that date NOTHING can be voiced again: never call the
voice function, never write new sentences for an episode. The only possible edit is to leave out a whole section.

Infrastructure: Supabase project mgjmnvpnovkewvqevjmz (execute_sql). Table docs(coll,id,data): only INSERT or
`select docs_merge(coll,id,patch::jsonb)`. Never UPDATE or DELETE. Never print secrets or signed links.

## Every run
1. Episodes: docs podcast rows with data->>'batch' set, status 'batch-ready', releaseDate between tomorrow and 6 days from today
   (Israel time). None: log and stop. Usually one episode a run.
2. Listening notes: if epNN.listen.status is 'fix', do not release it as it is. If the fix is only "leave out section X", do that in
   step 4. Otherwise tell Yakir in one Telegram line that this episode waits because of his note, set status 'batch-held', and use
   the slot for nothing else.
3. LAW CHECK: read epNN.script and epNN.recheckBeforeRelease. Check every period, sum, majority and rule in the script against the
   current text of the law and official pages (Wikisource through extensions.http in the database, gov.il and kolzchut through
   WebSearch and then WebFetch of a result). Also search the news of the last 6 months for a change on this topic.
   - Nothing changed: go on.
   - A small detail changed that one section carries and the episode stands without it: leave that section out (step 4) and add to
     the description one line with the current rule.
   - The core of the episode is wrong now: set status 'batch-held' {heldWhy}, move nothing else, docs_merge the pub row of that date
     to status 'cancelled', and send Yakir one simple Telegram line in Hebrew: which episode, what changed, and that it was stopped.
4. EDIT (free, no voice): exactly as tools/heygen-edit/TASK.md section 6b, status 'voiced': render the covers with
   tools/podcast/covers.py (cover = epNN.cover) and look at them, write media/podcast/src/epNN.json in the shape of ep11.json from
   epNN.voice.parts, commit only these files, push fast-forward only. The Action podcast-mix makes mp3, mp4 and json in 3 to 6
   minutes. Check duration (8 to 12 minutes), loudness about -16 LUFS, no error file. docs_merge epNN {mix:{...}} like ep11.mix.
5. SCHEDULE: the pub row `pub-<YYYYMMDD>T<1900|2000>-podcast-epNN` already exists (inserted 25.12.2026, status 'planned'). docs_merge
   its ytDesc: put the chapter times of mix.chapters after the first paragraph, as in pub-20270111T2000-podcast-ep11. Never insert a
   second row for the episode. docs_merge epNN {status 'final-approved', finalApprovedBy 'chat 25.12.2026', youtubePub}. From here
   the HeyGen task (TASK.md 6b, 'final-approved') holds the files until the release and adds the episode to the feed.
6. PREVIOUS EPISODES: check that every batch episode whose release passed is really out: pub row 'published' with a YouTube link, and
   the episode is in the feed (status 'published'). If the feed item is missing, add it now by TASK.md 6b step b, never twice.
7. Log: docs_merge('agents','podcast-batch-<YYYY-MM-DD>', {...}). No routine Telegram. Only when something is stuck or held: one
   simple Hebrew line, no English words, no dashes.
8. When the last batch episode is out: docs_merge podcast/show.batch.active false and tell Yakir once that the prepared episodes are
   finished and new ones need a voice subscription.

Rules: Hebrew only, never em dash or en dash, never הכי, ביותר, מומחה, no promises, no prices. No 1-minute clips for this batch
(epNN.noClip true). Never spend money.
