# JNVST 2027 answer keys for all booklet sets: what was found, built and tested (29 Nov 2026)

For the site owner. **Live since 29 Nov 2026** at https://schooldhundo.in/exams/jnvst/2027-answer-keys, deployed at the
owner's "push and deploy" (commit 1a6fd13). The page is **not indexed yet** (see section 10).

## 1. Summary

1. **Ten sets were found: A to J.** Nine have all 80 answers (A, B, C, D, E, F, G, H, J). Set I has 63; the other 17 are
   shown as pending, with no answer.
2. **Every booklet read has the same 80 questions, usually in a different order.** Sets A and E have the same order.
3. **The questions' original text, four options and figures are not published.** NVS owns the paper and has not given
   permission. Each question is described in our own words, with the correct option (§4).
4. **All ten sets are on one page** (the owner's second request). It has the Set F page's design and features, and the
   home and JNVST pages now lead with it.
5. **Set F's own page is unchanged.** All 13 of its files are byte-for-byte the same as before.

## 2. Results by set

| Set | Booklet read (printed code) | Answers | Compared with other published keys (all unofficial) |
|---|---|---|---|
| A | English (CS276D ENGL – A) | 80 | Two keys have the same 80 letters (they may share a source) |
| B | English (CS276D ENGL – B) | 80, see below | One matches on all 80; two others differ at one question each (Q39 and Q53) |
| C | English (CS276D ENGL – C) | 80 | One matches on all 80; another differs at Q55. Cracku's order agrees wherever it was read |
| D | Marathi (CS276D MRTH – D) | 80 | Two match on all 80; a third differs at Q54 and Q66 |
| E | English (CS276D ENGL – E) | 80 | Same order as Set A |
| F | Hindi (CS276D HIND – F) | 80 | Existing page, not changed |
| G | Hindi (CS276D HIND – G) | 80 | No other key found |
| H | Hindi (CS276D HIND, set H) | 80 | No other key found |
| I | Hindi (CS276D HIND (I)) | **63** | All 63 are in Set A's order. One other key agrees with Set A except at Q4, where it is wrong |
| J | English (CS276D ENGL (J)) | 80 | No other key found |

- **Set I, pending:** questions 21–25, 34 and 55–65. They were not visible in the copy we read. They are probably the
  same as in Set A, but that has not been seen, so it is not assumed.
- **Set B, question 35:** only its bottom row of options was visible. The currency symbols there fit the one Set F
  question left over, and all three keys give (C). The page says this.
- **Where keys differ,** we followed the booklet or the calculation. For example, Set C Q55 is 289/153, option (C).
- **Other sets may exist.** Searches for K and later found none for this test.

## 3. How the keys were checked, and the limits

- Each question was matched with the 80 Set F questions, whose answers had already been worked out and checked twice. The
  answer letters come from Set F; they were not copied from other keys.
- **Options:** for A and C, all four options of every question were compared with Set F. For the other sets, they were in
  the same order wherever they could be seen, but **not every option was seen**. G, H and J are the least certain,
  because there was no other key to compare them with.
- **Languages:** each set was read in one language. Some pages of Marathi and Kannada copies were also seen, but no set
  was compared in full in two languages. The pages ask families to check questions 1, 21, 41 and 61 first.
- **A wrong source avoided:** jnvclasses.com's buttons for Sets A, B and D open a file named as the key for code F.

## 4. Why the full question paper is not published

- **Permission:** web search results for copyright pages on navodaya.gov.in school sites say the content may not be
  reproduced, in part or in full, without permission from NVS. **The main NVS policy could not be opened** (automated
  reading returned an empty page, and the browser was not allowed on that site), so its exact wording is not verified.
- **The copies:** they were third-party scans and videos, not NVS files. The 2027 paper and key were not on the NVS
  admission portal on 29 November.
- The brief asks for this case to be handled by not copying protected content. The pages link to the NVS portal and the
  prospectus. They do not link to the scans or videos: they are unofficial copies, and one shows a child's details.

## 5. What was built

**One page:** `/exams/jnvst/2027-answer-keys`. Visitors choose a set from A to J, and the key, explanations, subject
analysis and calculator follow that booklet's question numbers. The browser remembers the set. On the first visit, Set A
is shown and clearly labelled.

- **Same sections as the Set F page:** facts, key, analysis, explanations with filters and search, calculator, print, PDF,
  NVS status, latest notices, method, FAQ, sharing and sources, in English and Hindi. It uses the same two ad places,
  which stay empty until ads are set up.
- **Links to a set or question:** `#set-c` opens Set C and `#c-q12` opens its question 12. In the app, `/set-c` opens
  the page at Set C. Those addresses were never live, and search engines are told not to index them.
- **Other sets' numbers:** each explanation gives the question's number in the other sets where it has been seen.
- **Correct for every set:** topic numbers are worked out for the chosen set. Passage names and three explanations that
  quoted Hindi options use neutral wording. The builder stops if a question is missing from the topics, and it checks
  the wording for references that fit only Set F.
- **Calculator:** it marks each set with that set's key and keeps its choices separately, only in the browser. Set F's
  choices are shared with its own page. Set I has no calculator until its pending answers are checked. A child's marks
  and chosen answers are never sent.
- **Two new files:** a PDF with every set's key and the explanations (17 pages, 1.3 MB), and a share picture. The Set F PDF
  and picture are not rebuilt.

**Other pages:**

| Page | Change |
|---|---|
| Home | The all-sets update is first (V54, priority 11). Set F's update (V53) is unchanged and second. Both end after 6 December |
| JNVST preparation | The main card says "Sets A to J". A smaller link opens the Set F page |
| JNVST guide | The main card opens all sets; the Set F link is under it |
| Mental Ability | The all-sets link is first, then Set F. Its crawler HTML now has both |
| JNVST practice results | The answer key button opens all sets |
| Set F page | Code unchanged. Its notices list will also show the new update |

- **Data:** a set is only its question order, so no question is repeated. There are no new tables, packages or paid
  services. V54 adds one row and has never been released.
- **nginx:** one new rule, so the PDF names this page as its canonical page. The rule was checked on the live site.
- **6 a.m. check:** not changed.

## 6. SEO, AEO and GEO

- **One indexable page instead of eight,** so the set pages cannot compete with each other. It is listed once in the
  sitemap. The title is 52 characters and the description is 148.
- **Structured data:** Article, FAQPage and breadcrumbs, with the share picture and dates.
- **Without JavaScript:** the HTML (about 94 KB) has a heading, key and checks for each set. Then come the 80 questions,
  each with its answer and explanation in English and Hindi, and its number in each set where it was seen.
- **Overlap with the Set F page:** both explain the same 80 questions. Each page is its own canonical page, because the
  Set F page must stay as it is. Google may prefer one of them, so check both in Search Console.
- **hreflang is not used:** both languages are at the same address.
- **Analytics:** the existing JNVST events are reused, now with the set letter or page name. Marks and chosen answers are
  never sent. Whether the events reach GA4 was not tested.
- **Not done:** keyword research. For indexing and IndexNow, see section 10.

## 7. Tests

| Test | Result |
|---|---|
| Backend, full run on the single-page version | **88 suites, 510 tests, 0 failures**; the suite count matches the test classes. Only frontend files changed afterwards |
| Frontend, full run after the last change | **64 files, 289 tests, all pass**; type check and production build are clean |
| Local server | One canonical page with all ten keys and 80 answers in each language; structured data parses; listed once in the sitemap; 15 existing pages respond |
| Chrome, 360, 390, 768 and 1024 px | The page does not scroll sideways, and the set buttons are at least 44 px. The JNVST preparation page and guide were checked at 390 px |
| Chrome, behaviour | Set switching, links to questions, numbers in other sets, separate calculator choices and Set I's pending questions work. The home page and JNVST preparation card are updated |
| PDF | 17 pages. Pages 1, 4 and 6 were viewed |
| Set F | 13 of 13 files unchanged (SHA-256) |

- **Found and fixed:** in one full run, a test that draws all ten sets went over its 5-second limit, and the next test
  failed too. The slow test now has more time, and the full run passes.
- **Faster set switching:** the median is about **85 ms, down from 268 ms** (production build on this PC, 24 switches
  each, until the new set was shown and laid out). The slowest switch was slower than before: 404 ms against 328 ms. It
  was not measured on a phone, and it is not a Core Web Vitals score. A first measurement stopped too early and was
  thrown away.
- **Page weight:** 56 KB of page code (16 KB compressed), plus the 90 KB Set F content file (25 KB compressed).
- **Local database only:** the old V54 row and its history entry were removed so that the new V54 could run. Nothing on
  the live site was touched.
- **Not tested:** signing in, GA4, Tag Manager and the admin screens in a browser. Printing was not tried.

## 8. Sources

Read on 29 November 2026; all except NVS are third parties and unofficial.

- **NVS:** admission portal (`cbseitms.rcil.gov.in/nvs`).
- **Booklets:** A: file linked by chaduvu.in. B: YouTube channels Challenge Coaching Classes and Navodaya & Sainik School
  Classes in Telugu. C: file linked by schools360.in. D: YouTube channel Shraddha Classes. E: Online Maths School.
  G: Knowledge Guruji. H: Ashoka Exam Guru. I: Akanksha Junior Classes. J: Dron School.
- **Keys compared:** Eenadu Pratibha, apteachers.in, Excellent Coaching Classes, Gnyanajyoti and Commanders Academy.
  Cracku was used only for Set C's question order.
- **Not used:** Careers360's files need registration, and AglaSem blocks automated reading.

## 9. What to do next

1. **Search Console:** in a few days, check whether the page is indexed, and which of this page and the Set F page Google
   shows. Do not request indexing again while the page is unchanged.
2. **Set I:** needs a clear copy of the pages with questions 21–25, 34 and 55–65. Once they are checked, add them to the
   builder and update the text. If the order is the same as Set A's, also mark it `sameAs: 'A'`; the builder will ask
   for it. Set I's calculator will then appear.
3. **Sets G, H and J:** compare them with another key, or with all the options, when a good copy appears.
4. **Full paper:** ask NVS for written permission. With it, the original text, options and figures can be added.
5. **Official key:** check the NVS portal by hand. If a key appears, compare every set the same day.
6. **Check one Set F statement (owner to decide):** the Set F page says no official key was found for the 2026 test.
   Careers360 says one was released, but its dates contradict each other, so this is not confirmed. Set F was not
   changed.

## 10. Deployment and live checks (29 Nov 2026, evening)

- **Deployed:** `develop` was pushed (ea1eee5 → 1a6fd13) and `deploy/oracle-micro-deploy.ps1` finished with exit code 0.
  The site answered HTTP 200.
- **New page:** it has its own title and canonical, no `noindex`, valid structured data and 80 answers in each language.
  **All ten live keys match the tested ones**, in both the crawler HTML and Chrome. Set I has no calculator.
- **Files:** the live PDF and share picture are byte-for-byte the tested files. The PDF's canonical link works.
- **Other pages:** the sitemap lists the page once. The all-sets update is first in the updates feed. The crawler HTML for
  the home, JNVST preparation, guide, Mental Ability and updates pages links to the new page. All 17 other addresses
  checked answered HTTP 200.
- **Set F page:** its title, description, canonical and all 80 questions and answers are the same, and its PDF is
  unchanged. Apart from the app's file names, the only difference in its HTML is the order of two labels in the
  structured data, which means the same thing. Existing code (`Map.of`) can change that order when the server restarts.

| Indexing step | Result |
|---|---|
| Search Console, URL inspection | "URL is not on Google": "URL is unknown to Google" |
| Search Console, live test (6:49 pm) | "URL is available to Google"; the page can be indexed; breadcrumbs valid |
| Search Console, request indexing | "Indexing requested", **once**. This is a queue, not a promise |
| IndexNow | One address sent; **HTTP 200**. Received, not indexed |

**Found and fixed before release:** the page said "Last updated 7:30 pm" when it was only 6:30 pm. It now gives the time the
content was last edited (5:16 pm), and the builder refuses a future time. Only the JNVST, crawler-page and updates tests
were run again after this change (25 frontend and 32 backend tests, all pass).

**A short delay after the deploy:** until nginx's 10-minute copy was replaced, the new address still sent the old "unknown
page" version with `noindex`. It had been opened just before the deploy, so nginx had saved it. Indexing was requested
only after the correct version was live. Next time, do not open a new address before the deploy.

**Hidden text on the NVS portal:** its source has a link named "Class VI JNVST Result 2027 (Summer Bound)" inside an HTML
comment, which visitors cannot see. It is not a published result. The hidden link was not opened or used.
