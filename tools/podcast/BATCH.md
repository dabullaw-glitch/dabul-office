# Podcast bulk batch: preparing each pre-recorded episode for its release

How the pre-recorded episodes ep12 to ep54 (13.1.2027 to 30.6.2027) are built and released. Built 25.12.2026. Yakir approved that
day in the chat, 12:28 "מאשר הכל, תריץ את כל הפרקים עד שיגמרו הקרדיטים לגמרי ואז אני אבטל את המנוי" and 12:36 "תריץ הכל מקצה לקצה
כולל כתיבה עריכה הקול שלי שמדבר והתזמון קדימה": writing, voice, editing and scheduling of ep12 onward need no further approval.
His private listening page (podlisten/) lets him approve or ask for a fix; a fix he asked for is always honoured.

The voice of every episode was recorded in one go before the ElevenLabs subscription ended (about 25.1.2027) and lies in private
storage: docs podcast/epNN.voice.parts [{h, path}] (bucket 'files'). After that date NOTHING can be voiced again: never call the
voice function, never write new sentences for an episode. The only possible edit is to leave out a whole section.

Infrastructure: Supabase project mgjmnvpnovkewvqevjmz (execute_sql). Table docs(coll,id,data): only INSERT or
`select docs_merge(coll,id,patch::jsonb)`. Never UPDATE or DELETE. Never print secrets or signed links.

## What is already done for every episode (25.12.2026)
- Text: docs podcast/epNN.script, checked by a second reader against the law.
- Voice: DB function podvoice_tick (queue table podvoice_queue, cron job podvoice-tick) through the voice function.
- Edit: media/podcast/batch/epNN.json starts the step "bulk batch" of podcast-mix.yml (tools/podcast/batch.py): covers, music, mp3, mp4.
  The big files wait in the DRAFT GitHub release "podcast-batch" (private), the manifest is media/podcast/release/epNN.json.
- Schedule: pub row pub-<date>T<1900|2000>-podcast-epNN (YouTube). podcast-release.yml brings the files to GitHub Pages a day before the
  release. DB function podvoice_finalize (cron job podvoice-finalize) set status 'final-approved', the chapters and epNN.hold.
- Feed (25.12.2026): the workflow .github/workflows/due.yml in the repo nadlan-podcast adds every released episode to feed.xml by itself
  (ep07 on), from DB function podcast_feed_due (final-approved, release time passed, pub row not cancelled, no open fix note). The DB
  cron job podcast-feed-sync marks the row 'published', sends Yakir the one line, alerts when an episode is 14 hours late, and stops an
  episode with an open fix note 20 hours before its release. Nobody adds an episode by hand; TASK.md 6b steps 0, a and b have
  nothing to do for these episodes.
- podcast-release.yml with the input verify=1 downloads every waiting file and compares it with its manifest (writes nothing). The mp4 leaves
  the site 21 days after the release (release.py tidy); its copy stays in the draft release.
- To change an edit (leave out a section, new cover): change media/podcast/batch/epNN.json (any change starts a new edit) and push it.

## Before each release: law check (3 to 6 days ahead)
1. Read epNN.script and epNN.recheckBeforeRelease. Check every period, sum, majority and rule against the current law and official pages,
   and the news of the last 6 months.
2. Nothing changed: log only. A detail changed in one section and the episode stands without it: leave that section out (see above) and add
   one line with the current rule to epNN.description and to the pub row's ytDesc.
3. The core is wrong now: docs_merge the pub row to status 'cancelled' and epNN to status 'batch-held' {heldWhy}, and tell Yakir in one
   simple Hebrew Telegram line which episode was stopped and why.
4. epNN.listen.status 'fix' (his note on the private listening page podlisten/) is always honoured before the release.
5. Check that the previous episodes are really out: pub row 'published' with a YouTube link, and the item is in the feed. Never add twice.
When the last one is out: docs_merge podcast/show.batch.active false and tell Yakir once that new episodes need a voice subscription.

Rules: Hebrew only, never em dash or en dash, never הכי, ביותר, מומחה, no promises, no prices. No 1-minute clips for this batch
(epNN.noClip true). Never spend money. Table docs only by INSERT or docs_merge.
