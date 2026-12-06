# SchoolDhundo performance optimisation report — 5 Dec 2026

Scope: measured audit of schooldhundo.in, then safe changes to the backend, frontend and images. No content, SEO
metadata, URL, structured data, homepage design, Netarhat or JNVST answer-key change. **Deployed 5 Dec 2026 (commit 0462c98); live results in section 9.**

## 1. What was measured (baseline, live site)

| Item | Result | Verdict |
|---|---|---|
| HTML from server (nginx) | 40–80 ms; TLS + connect ~90 ms; HTTP/2, HTTP/3 offered | fine |
| Compression / caching | gzip on HTML, JS, CSS, JSON, SVG; `/assets/` immutable 1 y; images 7 d | fine |
| DNS | one 6.2 s lookup on the owner's PC came from the local router's resolver; the domain's own servers answer in ~170 ms, TTL 3600 | not a site problem |
| Public APIs, server time (uncached) | most under 40 ms; **`/api/v1/updates` ≈ 400–450 ms**, **`/api/v1/practice-sets` ≈ 400 ms**, `/api/v1/rankings/best` ≈ 160 ms | two hot spots |
| First page load in the browser | server-rendered copy → blank "Loading…" spinner for 1.1–1.9 s on a throttled phone → page | visible flash |
| Main JavaScript bundle | 194.8 KB (65.3 KB gzip), including admin-only code and the form library | avoidable bytes |
| Homepage images | 124 px thumbnail of `hero-campus` downloaded the 960 px file (66 KB): no smaller size existed | avoidable bytes |

PageSpeed Insights could not be used: Google's shared anonymous API quota was exhausted (HTTP 429). A local lab script
measured instead: headless Chrome over the DevTools protocol, Lighthouse-like mobile throttling (150 ms RTT,
1.6 Mbps, 4× CPU), cold cache, HTTP/2, the production build served with the live server-rendered head/body, analytics
blocked. Numbers are medians of 5 runs; this PC was heavily loaded (CPU ~80 %, < 1 GB free), so TBT varied between runs
and is not compared.

## 2. Root causes

1. **Backend CPU and memory per request.** `/api/v1/practice-sets` and the updates feed (`/api/v1/updates`, shown on the
   homepage) loaded every published practice set *with all its questions* (117 sets, 2,629 questions, megabytes of
   JSONB with answers, explanations and Hindi) only to count and summarise them. On the 1-OCPU server with a 400 MB
   SerialGC heap this was the bulk of those 400 ms and a large allocation churn on every cache refresh.
2. **First-load spinner.** React replaced the server-rendered copy of the page with a spinner until the page's code
   arrived.
3. **Admin code in every visitor's download.** `AdminLayout` and `AdminLoginPage` were imported statically (bringing
   react-hook-form), and `useAuth` imported the whole admin API module for one login call.

## 3. Changes

| File | Change |
|---|---|
| `backend/.../service/PracticeService.java` | `published()`: summaries of the published sets are kept and rebuilt only when `count(*)` or `max(updated_at)` of the published sets changes (publish, edit, withdraw or delete changes one of them). Bounded by the number of sets; no TTL needed. `list()` uses it. |
| `backend/.../repository/PracticeSetRepository.java` | `publishedSignature()`: one-row query for that check. |
| `backend/.../service/UpdateFeedService.java` | Practice items of the feed read the kept summaries instead of loading every set's questions. Output unchanged. |
| `backend/.../controller/PracticeApiIT.java` | New test: list follows rename, new set, withdrawal and a raw-SQL delete. |
| `frontend/src/components/layout/Layout.tsx` | While the first page's code downloads, the server-rendered content (the same DOM nodes, moved) stays on screen instead of the spinner. Later navigations keep the spinner. |
| `frontend/src/main.tsx` | React starts one frame after the server copy is painted (1 s fallback for background tabs), so the first paint is never delayed by React. |
| `frontend/src/App.tsx`, `frontend/src/hooks/useAuth.tsx` | Admin layout, admin login and the admin API module load on demand. |
| `frontend/src/content/homeImages.ts`, `frontend/public/images/home/hero-campus-{400,720}.webp` | Two smaller sizes of an existing image (made from the 1600 px original, WebP q0.8); the original files and URLs are unchanged. |

No file was deleted. No dependency was added. Database: no migration, no index change.

## 4. Before and after

**Backend** (same harness and PC, real 3.6 MB seed of 114 sets, 40 requests each, p50 / p95):

| Endpoint | Before | After |
|---|---|---|
| `GET /api/v1/practice-sets` | 67.5 / 91.9 ms | **12.8 / 14.6 ms** (5.3×) |
| `GET /api/v1/updates?size=12` | 70.6 / 97.8 ms | **25.7 / 39.2 ms** (2.7×) |
| Work removed per request (loading every set with its questions) | 72 / 108 ms | 2 ms signature query |

The live server is several times slower than this PC (≈400 ms for the same work), so the absolute saving there should
be larger; it is to be measured after deployment (section 7). nginx's 30 s stale-while-revalidate cache already hid
most of this from visitors; the gain is server CPU, GC pressure and the occasional uncached request.

**Frontend bundle:** main entry 194,841 → 157,357 bytes (65,277 → 52,800 gzip, **−19 %**). CSS byte-identical.

**Mobile lab, HTTP/2** (before: mean of 2 passes; after: mean of 2 passes; each pass the median of 5 runs):

| Page | FCP | LCP | CLS | Spinner shown |
|---|---|---|---|---|
| Home | 3.55 → 3.39 s | 3.56 → 3.45 s | 0.05 → 0.05 | 5/5 → 0/5 |
| /exams/netarhat | 2.84 → 3.00 s | 6.59 → 6.56 s | **0.181 → 0.004** | 5/5 → 0/5 |
| /exams/jnvst | 2.90 → 2.90 s | 6.42 → 5.92 s | **0.182 → 0.005** | 5/5 → 0/5 |
| /schools | 2.64 → 2.71 s | 4.22 → 4.48 s | 0.029 → 0.021 | 5/5 → 0/5 |

FCP/LCP differences are within run-to-run noise on this PC; CLS on the two exam pages and the spinner are the real
gains. Browser JS heap stayed 5–7 MB on every page, before and after.

**Image:** a `hero-campus` thumbnail now downloads 15 KB (400 px) instead of 66 KB (960 px).

## 5. Verification

- Frontend: `tsc` clean; Vitest **305/305** passed (68 files).
- Backend: see section 8.
- Rendered-page comparison, before vs final build (headless Chrome, desktop, after the page settled): identical title, meta description,
  canonical, robots, JSON-LD, headings, links and visible text, and no console errors, on `/`, `/exams/netarhat`,
  `/exams/jnvst`, `/exams/jnvst/2027-answer-keys`, `/exams/jnvst/answer-key-2027`, `/exams/aissee`,
  `/exams/practice`, `/exams/olympiad`, `/rankings`, `/schools`, `/admin/login` (11/11 identical).
- `index.html` identical apart from asset hashes (SSI head/body includes, consent defaults and GTM untouched); CSS file
  byte-identical; robots.txt, sitemaps, nginx config and all backend SEO services unchanged.
- Netarhat and JNVST: no file of theirs was edited; their pages are only affected by the shared first-load handover,
  verified above.

## 6. Findings not changed (and why)

- **The `.prerender` styles in `frontend/src/index.css` never reach production.** Tailwind drops them because no source
  file names those classes, so the server-rendered copy has always shown unstyled. Using them would restyle every page's
  first paint and fetch two more fonts before it (measured +0.35 s FCP), so they were left as they are. Decide whether to
  keep or delete those ~120 lines.
- `/api/v1/rankings/best` (≈160 ms, two GROUP BY aggregates) and the rest of `/api/v1/updates` (exam list of 200):
  shielded by nginx's stale-while-revalidate cache; not worth extra caching code now.
- The homepage downloads the full practice-set list (~10 KB gzip) only to show counts; a counts endpoint would save
  that but adds an API. Left.
- axios is ~13 KB gzip of the main bundle; replacing it with `fetch` is a wide refactor for a small gain. Left.
- Route-specific `modulepreload` (to fetch the page chunk in parallel with the main bundle) needs a build-time route
  map in nginx; left as the next frontend step if LCP on exam pages matters more.
- JVM, PostgreSQL statistics, server RAM/CPU and logs: **not inspected** — SSH to the server is not allowed in this
  session's mode. JVM flags in `deploy/oracle-micro-web.sh` (`-Xmx400m`, SerialGC, C1 only) were left unchanged
  without profiling evidence.

## 7. Deployment and rollback

Deploy with the usual script once approved: `deploy/oracle-micro-deploy.ps1`. After deploying:
1. Fetch each check twice (nginx caches API answers 30 s and page heads/bodies 10 min).
2. `/api/v1/practice-sets` and `/api/v1/updates` with a cache-busting query: expect well under 100 ms server time.
3. Open `/`, `/exams/netarhat`, `/exams/jnvst`, `/exams/jnvst/2027-answer-keys` on a phone: no spinner, same content.
4. Publish or edit a practice set in admin: it must appear in `/exams/practice` on the next request.

Rollback: revert the commit and redeploy (no database migration involved; the cache lives only in memory).

## 8. Backend test results

Every suite touching practice sets, the updates feed, search, SEO head/body, exams, points, challenges and the
leaderboard, plus the application context (embedded PostgreSQL): **102/102 passed, 0 failures, 0 errors** across 15
classes (ApplicationContextIT, ChallengeIT, ExamApiIT, LeaderboardIT, MemberPracticeIT, ParticipantPointsIT,
PracticeAdminIT, PracticeApiIT, SearchApiIT, SeoBodyIT, SeoHeadIT, UpdatesIT, NotificationSyncIT,
OpportunityNoticesIT, UpdateFeedServiceTest). The full backend suite (~500 tests, 7–40 min on this PC) was not run;
CI runs it on push.

## 9. Live results after deployment (5 Dec 2026)

Same method as the baseline: in the browser on schooldhundo.in, warm connection, a cache-busting query so nginx's
cache is bypassed, 7 requests each (median, range).

| Endpoint | Before | After |
|---|---|---|
| `GET /api/v1/practice-sets` | 430–490 ms | **57 ms** (54–84) |
| `GET /api/v1/updates` | 440–490 ms | **129 ms** (107–183) |
| `GET /api/v1/stats` (unchanged; control) | 40–48 ms | 52 ms (50–55) |
| `GET /api/v1/rankings/best` (unchanged; control) | ~205 ms | 198 ms (182–235) |

- New main bundle and `hero-campus-400.webp` (15,374 bytes) are served.
- The 11 pages of section 5 on the live site, compared with the pre-deploy capture: identical title, meta description,
  robots, JSON-LD, headings, links and visible text, no console errors; canonical tags unchanged
  (`https://schooldhundo.in/...`, checked in the raw HTML).
- Not yet checked live: a practice set published or edited in admin appearing on the next request (needs the owner's
  admin sign-in; covered by `PracticeApiIT.theListFollowsEveryChangeToThePublishedSets`).
