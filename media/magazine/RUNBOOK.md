# מגזין הנדל״ן: the weekly run (every Wednesday)

Yakir approved (23.10.2026) a weekly carousel magazine (11 slides since 17.12.2026) about real estate law, tax, urban renewal and mortgages.
Wednesday: build the issue and ask Yakir to approve. Thursday 10:00: one WhatsApp message to the office group
(the PDF + main points + link). Friday 10:00: carousel on Facebook and LinkedIn (never Instagram: Yakir 6.11.2026) + the site page
https://dabullaw.co.il/magazine/ (page id 7776). NOTHING goes out without Yakir's approval tap in Telegram.

## Hard rules (Yakir)
- Hebrew only. No em dash and no en dash anywhere (a regular hyphen in dates/numbers is fine). Simple Hebrew.
- Israel Bar advertising rules: no "הכי", no "מומחה", no promises, no prices for services, no "חינם".
- Every fact from a page you actually opened this week; each story names its source (outlet + date) and the PDF/page link it.
- Do NOT write "עורך דין מקרקעין, נתניה" on the slides (removed 23.10.2026). The cover byline is just "עו״ד יקיר דבול".
- Keep the approved design: copy `template/issue.html` (navy #17253F, gold #C6A03C, Karantina headlines, Heebo body).
  Since 17.12.2026 (Yakir approved "מושג השבוע" and "סיפור מקרה") an issue has 11 slides:
  01 cover, 02 story-1 article, 03/04 story 2 opener+article, 05/06 story 3, 07 THE EXTRA PAGE (see below),
  08/09 story 4, 10 story 5 data slide (chart), 11 closing. Change only the texts, numbers, dates, issue number and sources.
  Page numbers in the footers are N/11.
- THE EXTRA PAGE (Yakir, 17.12.2026), one per issue, alternating week by week:
  * "מושג השבוע": one real estate term explained in simple Hebrew (examples he gave: הערת אזהרה, רישום משכנתא, שטר מכר).
    Layout = slide s1 of `template/extras.html`: the term, a one-sentence definition, a small real-looking element when it
    fits (e.g. how it appears in a נסח טאבו), "למה זה חשוב לכם", "מתי" and one "שימו לב" line. Facts only from an official
    or reliable source opened this week (the law and section on nevo.co.il / gov.il / kolzchut.org.il); the footer names
    the source. General information, no advice, no promises.
  * "סיפור מקרה מהמשרד": layout = slide s2 of `template/extras.html`. Source: the site's case stories page
    https://dabullaw.co.il/category/%d7%a1%d7%99%d7%a4%d7%95%d7%a8%d7%99-%d7%9e%d7%a7%d7%a8%d7%94/ (Yakir, 17.12.2026:
    "יש המון סיפורי מקרה"). The page itself holds about 57 short cases in groups (קניית דירה, מכירת דירה, קנייה מקבלן,
    מיסוי מקרקעין, ירושה מתנה ופירוק שיתוף, התחדשות עירונית, שכירות), each with its own text and a "להרחבה" link; only
    a few of them are also separate posts (WordPress category 119). Read the page through the database
    (select content from extensions.http_get('<that url>')) and take ONE case per issue. Skip the cases of the group
    "חובות והוצאה לפועל" (debts stay out of the magazine). Summarize in our own words: what happened, what was checked,
    what the reader can learn. Numbers ONLY as written in that case. Never names of clients. In the issue page link the
    case's "להרחבה" page (or the case stories page). Rotate between the groups. When every case has been used, use a
    term instead and tell Yakir in the approval message that new case stories are needed.
  * Which one this week and which were used: docs coll 'magazine', id 'extras' = {next: 'term'|'case', terms: [..],
    cases: [case titles exactly as on the page]}. Read it first; never repeat a term or a case story; after the issue is saved, docs_merge it with
    the item added and next flipped. A special edition (like the year-end issue) does not count and does not flip it.
  * The carousel (issue `slides` list, used for Facebook and LinkedIn) keeps at most 10 images: 01 to 09 and 11 (the data
    slide 10 stays in the PDF, the WhatsApp file and the site). LinkedIn keeps the first 8 and the last, so the extra page
    (07) is always in it. The PDF has all 11 slides (plus Roni at the end, step 2b).
- ONE-TIME EXCEPTION, week of 31.12.2026 (Yakir, 17.12.2026): there is NO regular issue that week. Do not build or send
  one on Wednesday 30.12.2026. The year-end special edition (issue #11, `template/annual-2026.html`, approved design) goes
  out instead on Thursday 31.12.2026 and is built by its own one-time reminder. From Wednesday 6.1.2027 the regular
  weekly issue continues as always (issue #12).

## Steps
1. Research the week's (Thu to Wed) real estate news in Israel: tax, interest/mortgages, contractors/new apartments,
   urban renewal, land registry, rulings, Netanya and the Sharon. Pick 5 stories that are new and useful to the public.
   Open each source page (WebFetch) and take numbers only from there.
2. Copy `template/issue.html` to `template/issue-NN.html` (it must sit in the template folder so fonts/ and img/
   resolve), edit the texts, render:
   `cd media/magazine/template && NODE_PATH=$(npm root -g) node render.js issue-NN.html ../issue-NN/out`
   (render.js uses /opt/pw-browsers/chromium_headless_shell-1194/chrome-linux/headless_shell). Look at every slide
   (no text overflow, footer visible, nothing cut). Fix and re-render until clean.
2b. RONI AS THE LAST PAGE OF THE PDF ONLY (Yakir, 18.11 and 19.11.2026: Roni is the last page of the magazine, but only
   in the issue that goes to the WhatsApp group and to the site, never in the Facebook/LinkedIn carousel, because the
   same comic already went out there as its own post). Read docs roni/series. Take the newest episode whose pub row
   (docs pub/<episodes[].pub>) is 'published', or 'planned' with `at` before this issue's Thursday 10:00, and that has no
   `mag` yet. If there is one, add `media/roni/epNN.jpg` (already 1080x1350) as the LAST page of the PDF, after the
   normal closing slide (the PDF then has 12 pages). The carousel never gets the comic: never put the
   comic in `slides/` or in the issue's `slides` list. After the issue is saved, merge the whole `episodes` array with
   `mag: <issue no>` on that episode (never the same episode in two issues). If there is no new episode, the PDF has
   the 11 normal pages.
3. Make: `issue-NN/slides/01.jpg..11.jpg` (quality 93), `web/real-estate-magazine-NN.pdf` (Pillow, title/author metadata;
   the 11 slides, plus the Roni page of step 2b at the end when there is one),
   `web/real-estate-magazine-NN-cover.jpg` (800x1000).
4. Add the issue at the TOP of `issues.json` (same fields as issue 1: dates, date, updated, title, blurb, heads, intro,
   slug "issue-N", page "https://dabullaw.co.il/magazine/issue-N/", seoTitle (max ~65 chars, ends "| עו״ד יקיר דבול"),
   seoDesc (max ~155 chars), stories [{h, what, means, sources [[name, url]], body: 3 paragraphs}], faq [[q, a]] x3).
   EVERY ISSUE HAS ITS OWN PAGE (Yakir, 23.10.2026, for Google): body = 3 paragraphs per story, about 600 to 900 words
   in the whole page, simple Hebrew, facts only from the opened sources.
   LINKS (Yakir, 23.10.2026): NEVER a link to an outside site on the pages. The source is shown by NAME only (the page
   builder prints "מקור: <name>" from sources). Internal links go inside the text as [anchor](https://dabullaw.co.il/...):
   at most 6 in the page, each to a real published page of the site (check it in docs siteindex or WP REST), varied anchors.
   No "להרחבה" lines. pdf/cover = the WordPress URLs (https://dabullaw.co.il/wp-content/uploads/YYYY/MM/<file>);
   fill them after step 6.
5. git add/commit/push (repo dabullaw-glitch/dabul-office). Wait for the Pages deploy (`gh run list -L 1`).
6. Upload the PDF and cover to WordPress: POST https://mgjmnvpnovkewvqevjmz.supabase.co/functions/v1/wpmedia with
   header x-cron-secret = (select v from app_secrets where k='CRON_SECRET') via net.http_post in SQL, body
   {items:[{url:<github pages url>, filename, title, alt}]}. Read the WordPress URLs from net._http_response.
7. Update issues.json with those URLs, then build BOTH pages:
   `python3 build_page.py issues.json > web/page.html` (the main page; its archive links to the issue pages) and
   `python3 build_page.py issues.json --issue N > web/issue-N.html`. Render both at 390px and 1280px and look at them.
   Write `web/page-body-NN.json` = {"content": "<!-- wp:html -->\n" + page.html + "\n<!-- /wp:html -->"} and
   `web/issue-N-body.json` = {"title": "מגזין הנדל״ן גיליון N", "slug": "issue-N", "status": "publish", "parent": 7776,
   "template": "elementor_header_footer", "content": "<!-- wp:html -->\n" + issue-N.html + "\n<!-- /wp:html -->"}.
   Commit, push, wait deploy. Do NOT post them to WordPress: the magazine function does it on Friday after approval.
8. Insert the issue (SQL INSERT into docs, coll 'magazine', id 'issue-NNN' zero-padded):
   {no, dates, title, pdf, cover, slides: [github pages URLs of slides 01..09 and 11 (10 images, see THE EXTRA PAGE)], waText, social,
    pageBody: github pages URL of web/page-body-NN.json, issueBody: github pages URL of web/issue-N-body.json,
    seoTitle, seoDesc, waAt: '<Thursday>T10:00', siteAt: '<Friday>T10:00',
    token: md5(random()::text), state: 'draft', sent: {}}
   waText = the approved WhatsApp format: "*מגזין הנדל״ן | גיליון #N*", "החדשות של השבוע, ומה הן אומרות לכם 👇",
   5 lines "🔹 *topic:* one or two sentences" and a 6th line for the extra page ("🔹 *מושג השבוע:* ..." or "🔹 *סיפור מקרה:* ..."), "📎 המגזין המלא בקובץ המצורף.", "כל הגיליונות: https://dabullaw.co.il/magazine/",
   "_המידע כללי ואינו ייעוץ משפטי._" (WhatsApp bold = *x*, italic = _x_). social = similar text for the networks.
9. Ask for approval: net.http_post to .../functions/v1/magazine body {action:'request', id:'issue-NNN'} with the
   x-cron-secret header. Yakir gets the cover + text + "✅ מאשר" button in Telegram. Cron "office-magazine" (every 10 min)
   does the rest after approval.
10. Update the site's own articles from the news (Yakir approved 23.10.2026): for each story that changes a fact in an
   existing article of the site (a rate, a tax step, a deadline, a new rule), INSERT one upq note item:
   id 'up-magN-<targetId>', {targetId, title, link, prio 1 or 2, status 'queued', source 'magazine', created, topQueries [],
   reason: what changed, the exact new fact with its date, "להוסיף קישור לעמוד הגיליון <page>", and the source URL for
   checking only (never linked on the site)}. Skip a target that already has a queued upq item from 'magazine'.
   The existing-pages task sends each update to Yakir for approval, as always. At most 2 a week.

## Opening web sources in an unattended run (9.11.2026, Yakir approved)
Never WebFetch a URL written from memory or built by hand: in a scheduled run such a call waits for an approval nobody gives, and fails (on 9.11.2026 the article task wrote nothing because of this). First run WebSearch, and WebFetch only URLs that appeared in its results in this run. If a page is still blocked or WebFetch fails, open it through the database instead (Supabase project mgjmnvpnovkewvqevjmz): `select r.status, r.content from extensions.http(('GET','<url>',ARRAY[extensions.http_header('User-Agent','Mozilla/5.0')],null,null)::extensions.http_request) r` and read the text from the HTML. Tested 9.11.2026: Wikisource, Wikipedia and Nevo work this way; kolzchut and gov.il refuse it (403), so open those only via WebSearch then WebFetch. Never stop a run only because one source is blocked: use another reliable source.
