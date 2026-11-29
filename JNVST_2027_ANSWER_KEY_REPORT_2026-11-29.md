# JNVST 2027 answer key: what was built, checked and deployed (29 Nov 2026)

For the site owner. Labels: VERIFIED (checked at the source), IMPLEMENTED, TESTED, DEPLOYED, NOT BUILT (with the reason),
RECOMMENDED, BLOCKED. No ranking, traffic or indexing result is estimated. A page is called indexed only when Search
Console says so.

## 1. Summary

1. **Live:** https://schooldhundo.in/exams/jnvst/answer-key-2027, an unofficial answer key to the Class 6 test of
   28 Nov 2026 (booklet Set F, Hindi). DEPLOYED on 29 Nov at the owner's "push and deploy" (commit d4a1094).
2. **Answers:** 80 of 80 solved independently and checked twice. None is disputed (§2).
3. **The NVS booklet is not reproduced.** We have no permission to publish it, so the brief's own fallback applies: our
   own solutions, and a link to the NVS portal (§3).
4. **Home page:** the update is pinned first until 6 Dec, then it goes by itself (§5).
5. **Indexing:** Google's live test says the page can be indexed, and indexing was requested once. IndexNow accepted the
   address. **The page is not indexed yet:** on 29 Nov Google still said "URL is unknown to Google" (§8).

## 2. Questions and answers

| Questions | How they were checked | Count |
|---|---|---|
| 1–4 (grids), 41–60 (Arithmetic) | Worked out step by step | 24 |
| 5–20 (figures) | Compared with the scanned figures, magnified | 16 |
| 21–35 (EVS) | General-knowledge facts | 15 |
| 36–40 (EVS passage), 61–80 (Language) | Read in the Hindi passages | 25 |

- **Key:** 1–20 `BBBDDCADCCBBCDBDCDAB` · 21–40 `BACBCDBADBDCCBCCBBDA` · 41–60 `ACABBAAACCBBAABCBCBB` ·
  61–80 `CDACDCCACBACBACCCBCD`. Two tests fail if any answer changes by accident.
- **Unresolved or disputed: none.** Our answers also agree with the marks on the supplied scan, which were not relied on.
- Every question has its answer, an explanation in English and Hindi, and how it was checked.
- **Marking** (NVS prospectus, VERIFIED): 1.25 marks for a correct answer, nothing taken off. Qualifying marks: 14 in
  Section 1 (Mental Ability + EVS), 7 in Arithmetic, 7 in Language.
- **NOT BUILT:** an "under review" status that the calculator leaves out. No question needs it. A corrected answer goes in
  the page's dated corrections list. If a question ever becomes doubtful, build this before marking it.

## 3. The question paper and the PDF

NVS owns the paper, and the file supplied was a third party's scan. So the page and the PDF describe each question in our
own words. They do not print the original Hindi questions, the four options or the figures. They say that NVS publishes
the booklet and that this key is not from NVS.

**The PDF** (DEPLOYED): `/downloads/jnvst-2027-class-6-answer-key-set-f.pdf`, 13 pages, 536 KB. It has the key, the marking,
the subject-wise analysis, all 80 explanations (English and Hindi side by side), the NVS status and the sources. It also
has SchoolDhundo branding, a light watermark, page numbers, clickable links, and title, author, subject and keywords. It
is printed from the same content as the page, so the two cannot differ. Pages 1–3, 12 and 13 of the final file were viewed,
and the live file is byte-for-byte the one checked.

**NOT BUILT:**
- **The bilingual question paper, and a paper with solutions:** no permission (BLOCKED).
- **A separate answer-key PDF:** the one file holds the key and the solutions.
- **A QR code:** the project has no QR library, and none was added. The PDF has clickable links instead.

## 4. The page

- The facts, the key at a glance, and explanations that open on a tap, with filters by subject and a question-number search.
- A Hindi/English switch, "80 / 80 answers checked", and the real time of the last text change (29 Nov 2026, 9:45 am).
- **Marks calculator:** runs in the browser, with no sign-in and no personal details. It gives the total, the marks for
  each subject and the qualifying marks, lists the answers that differ from the key, and can be cleared. It shows the
  exact disclaimer from the brief. Choices are saved only in the visitor's own browser.
- A subject-wise analysis taken from the 80 questions, with no guesses about difficulty.
- What NVS has published (no key, no 2027 paper on 28 Nov; result expected in March 2027, date not confirmed), 10 FAQs,
  sources, "report an answer", and sharing by WhatsApp or link.
- **Latest JNVST updates:** filled by the existing 6 a.m. check of official sites, through a new optional `topic`
  filter on the updates feed (§9).
- **Address:** `/exams/jnvst/answer-key-2027`, not the suggested `2027-question-paper-answer-key`, because the paper is
  not there.

## 5. Home page and other pages

**Home page** (migration V53, one added row; checked live in Chrome): the update shows in **Live updates, Latest School &
Exam Updates and Trending Now**, pinned first. It expires after 6 Dec, and the "New" label goes after seven days.

**Links to the answer key** (DEPLOYED):
- the JNVST preparation page and the JNVST guide, each with a card;
- the Mental Ability page;
- the result screen after JNVST practice and mock tests.

**NOT BUILT:**
- **A large home-page card with the suggested headline and buttons:** that wording offers the question paper, which we do
  not publish. The update uses the existing design, so there are no repeated banners.
- **A practice test made from these 80 questions:** the same permission problem. With no new test there is nothing to add
  to `/exams/practice/progress`, so that page is unchanged.
- **Links from the practice and mock-test lists:** only the result screen has one.

**Also fixed:** the main heading on four existing pages (JNVST, AISSEE and Netarhat preparation, and Mental Ability) was
dark on dark blue and hard to read. It is now white.

## 6. SEO, AEO and GEO

All VERIFIED on the live site unless marked otherwise.

| Item | Result |
|---|---|
| Title and description | 54 and 136 characters; both say or show what the page is, and the description starts with "Unofficial" |
| Canonical, robots | Canonical is the page itself; no `noindex`; robots.txt allows the page and the PDF |
| Structured data | BreadcrumbList, Article (with WebPage, and Organization as author and publisher) and FAQPage all parse; `dateModified` is the real change time. Google's live test: breadcrumbs valid |
| HTML for crawlers | All 80 answers, in English and Hindi, without running any script; they match the verified key |
| Link previews | 1200 × 630 picture (64 KB), `og:type` article, large card. Not tried inside WhatsApp itself |
| Sitemap | In `sitemaps/exams.xml` (now 145 addresses), dated 2026-11-29. The date changes only when the text does |
| PDF | Names the page as its canonical copy and is revalidated on every visit, so corrections reach people at once |
| Answers for AI search | The FAQ covers the exam date, where the paper is, whether the key is official, question count, marks, qualifying marks, result date, other sets, and how to report a mistake |

FAQ data does not normally give this kind of site a special Google result. It is there because it is accurate and other
search and answer engines can read it. **Keywords:** Google suggestions through Ubersuggest (28 Nov), such as "navodaya
answer key 2027 class 6" and "navodaya ka answer key kab aayega". They show what people search for, not how often.

## 7. Analytics

IMPLEMENTED with the existing GA4/Tag Manager set-up, and only after a visitor accepts cookies:
- `jnvst_answer_key_view`, `jnvst_answer_key_print` and `jnvst_pdf_download`;
- `jnvst_solution_view`, sent once per question per visit;
- `jnvst_score_calculated`, with only the **number of questions filled in**;
- `jnvst_whatsapp_share`, for WhatsApp or a copied link (`via` says which).

**A child's marks and chosen answers are never sent.** The score event did include the estimated marks in an earlier draft;
that was removed before release. The PDF's own link is the only download counted, so opening the file directly is not.

**Not verified:** that these events arrive in GA4. Check them in GA4's Realtime report from a browser that has accepted
cookies; the owner's own visits may be filtered out as internal traffic.

**NOT BUILT:** `jnvst_question_paper_view` (no paper is published) and `jnvst_practice_started` / `_completed` (no new
practice test; `quiz_complete` already covers finished JNVST practice).

## 8. Indexing: what was done and the real status

| Step (29 Nov) | Result |
|---|---|
| Search Console, URL inspection | **"URL is not on Google": "URL is unknown to Google".** Normal for a new page |
| Search Console, live test (11:09 am) | **"URL is available to Google"**; the page can be indexed; breadcrumbs valid |
| Search Console, request indexing | **"Indexing requested"**, once. This is a queue, not a promise |
| IndexNow (Bing and others) | One address sent; **HTTP 200**. Received, not indexed. The daily 7:30 a.m. run may send it again while its date is recent (two days) |
| Google's Indexing API | Not used; it is not meant for this kind of page |
| Bing Webmaster Tools | Not opened this time |

There are no impressions or clicks to report yet.

## 9. Automatic updates

- The existing 6 a.m. check already reads NVS's notices. Any with "JNVST" in the title get the topic `jnvst`, and current
  ones appear on the page. The page shows up to five, so an answer-key or result notice should appear if NVS posts it
  there and it passes the existing checks.
- **A limit:** the check reads the NVS headquarters website. **It does not read the NVS admission portal**, where papers
  and results are published. Check the portal by hand for the paper, a key or the result.
- The answers are never changed automatically. A correction means editing one file, running
  `node tools/practice/jnvst/answer-key-2027.mjs` (which also rebuilds the PDF), adding it to `changes`, and deploying.
- Nothing is updated just to look new.

## 10. Ready for advertising

Two places use the site's existing ad component: after the calculator and after the FAQ, never between questions. They
stay empty until AdSense is approved and its settings are filled in, and then need the visitor's consent. Because this
page is for children, review Google's rules on child-directed content before turning ads on here.

## 11. Tests

| Test | Result |
|---|---|
| Backend, full run on the deployed code | **87 suites, 502 tests, 0 failures** |
| Frontend, full run | **63 files, 281 tests, all pass**; type check clean; production build OK |
| Local site in Chrome | Calculator (3 right and 1 wrong = 3.75), Hindi switch, reset, home page and links work. At 390 px wide, nothing on the answer key page runs off the side |
| Live checks after the deploy | **45 pass, and one gap noted.** They cover the page, search data, all 80 answers, PDF, share picture, sitemap, feed, 15 existing pages and the earlier `?tab=` redirect. The gap is a link missing from the Mental Ability page's crawler HTML (§14, item 4) |
| Live page in Chrome | All 80 answers, the calculator, notices and white heading; no console errors seen |

- **Correction:** an earlier message gave a backend total of "90 suites, 504 tests". That was too high, almost certainly
  because it counted old report files. The final run started with them cleared, and its 87 suites match the 87 test classes.
- **First live run:** one check failed. nginx was still serving its saved copy of the home-page feed for a short
  time after the deploy. It passed once that copy was replaced. The crawler version of the home page updated the same way.
- **Found and fixed while testing:** the dark heading; a screen-reader label missing a space; a repeated paragraph; the
  disclaimer's wording; and tests failing on a busy PC because the test database had only 10 seconds to start (now 60).
- The phone layout was checked on the local site, not the live one, which does not allow itself to be framed.

## 12. Deployment

- `develop` was pushed (291eaac → d4a1094), and `deploy/oracle-micro-deploy.ps1` finished with exit code 0. The server's
  nginx and backend health checks passed, and the site answered HTTP 200.
- The only database change is the V53 row. Nothing existing was changed or deleted.
- The deploy script restores the old nginx settings if the new ones are rejected, but it does not roll back the backend.

## 13. Files

- **New page:** `JnvstAnswerKeyPage.tsx`, `jnvstAnswerKey2027.ts` and `.json` (frontend); `JnvstAnswerKeyPage.java`,
  `jnvst-answer-key-2027.json` and `V53__jnvst_2027_answer_key_update.sql` (backend).
- **PDF, picture and content tools:** the PDF in `public/downloads`, the picture in `public/images/og`, and
  `answer-key-2027.mjs` and `answer-key-files.mjs` in `tools/practice/jnvst`.
- **Changed, backend:** `SeoHeadService`, `SeoBodyService`, `SitemapController`, `UpdateController` and
  `UpdateFeedService`.
- **Changed, frontend:** `nginx.conf`, `App.tsx`, `AdSlot`, `ShareLinkButtons`, `ExamPages`, `ExamPrepPage`,
  `MentalAbilityPage`, `PracticePages`, `examPrep.ts`, `jnvstLinks.ts`, `jnvstPrep.ts`, `publicApi.ts` and
  `analytics.ts`.
- **Tests:** three new test files, plus changes to `SeoBodyIT`, `UpdatesIT` and `TestDatabase`.

## 14. Blockers and what to do next

1. **BLOCKED, the question paper:** get written permission from NVS before publishing the paper, its PDFs or a practice
   test made from it. If NVS posts the 2027 paper, link to it.
2. **RECOMMENDED, watch the NVS admission portal** for the 2027 paper, an official key and the result (§9). If an official
   key appears, compare all 80 answers the same day, and log any change on the page.
3. **RECOMMENDED, check again in a few days:** whether Google has indexed the page, and its first impressions and clicks.
4. **RECOMMENDED, next deploy:** the Mental Ability page shows visitors a link to the answer key, but the HTML sent to
   crawlers does not include it. Crawlers can still find the page through the sitemap, the home page, the JNVST
   preparation page and the guide.
5. **RECOMMENDED, next deploy (owner to decide):** the subject-card titles on the preparation pages are dark on coloured
   banners. Contrast at the left edge, where the titles start (4.5 is the target): purple 3.3 and blue 2.8 now, or 5.7 and
   6.6 in white. Green (4.9) and orange (5.0) are fine now and would be worse in white (3.8 and 3.7). Change only purple
   and blue. Netarhat's teal card has not been measured.
6. **RECOMMENDED:** check the new events in GA4's Realtime report, then mark `jnvst_pdf_download` and
   `jnvst_score_calculated` as key events if they are useful.
7. **RECOMMENDED:** share the page yourself in groups you belong to. Nothing has been posted or messaged on your behalf.
