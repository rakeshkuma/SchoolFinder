# JNVST Class VI question bank builder

Builds the JNVST (Jawahar Navodaya Vidyalaya Selection Test, Class VI) practice sets — original, bilingual questions in
the structure of the official 2027 test — and writes them into `backend/src/main/resources/seed/practice.json`.

```
node tools/practice/jnvst/build.mjs backend/src/main/resources/seed/practice.json
```

## What it builds

| Sets | Content |
|---|---|
| `jnvst-mock-1`, `jnvst-mock-2` | Full papers: 80 questions, 100 marks, 120 minutes, in the official order — Mental Ability 1–20, EVS 21–40 (15 MCQs + a passage), Arithmetic 41–60, Language 61–80 (four passages) |
| `jnvst-mat-1..5` | 20 figure questions each, four per official part (pattern completion, figure series, geometrical figure completion, mirror/water image, embedded figure) |
| `jnvst-evs-1..4` | 15 MCQs + one passage with 5 questions, over the four EVS areas in the prospectus |
| `jnvst-arithmetic-1..5` | 20 questions over the nine official Arithmetic topics, answers worked out |
| `jnvst-language-1..3` | Four passages × five questions |
| `jnvst-mat-6` | Top-up (11 Dec 2026): 12 number and letter pattern questions ("Including Alphabetical and number patterns", Part I of the prospectus) and 8 water images |
| `jnvst-arithmetic-6` | Top-up (11 Dec 2026): factors and multiples 7, simplification 7, data handling 6 |
| `jnvst-arithmetic-7` | Harder problems (11 Dec 2026): two-step questions from `HARD_GENERATORS` (LCM, HCF with remainder, path area, equal perimeters, averages, place values, clock at half past, pictographs with half symbols) |
| `jnvst-mat-7` | Harder Mental Ability (11 Dec 2026): 10 number and letter patterns with a growing step (`alphaNumHardQuestion`), 10 figure series with two rules at once (`twoRuleSeriesQuestion`) |
| `jnvst-arithmetic-8` | Harder problems 2 (11 Dec 2026): 20 more from `HARD_GENERATORS` |
| `jnvst-mock-3..5` | Full papers 3–5 (11 Dec 2026), same pattern as mocks 1–2. EVS: the 9 rows no earlier set used plus 36 new rows and 3 new passages from `extra.mjs`, dealt so each mock covers all four areas; Language: the one unused passage plus 11 new ones from `extra.mjs` |
| `jnvst-mock-6..10` | Full papers 6–10 (11 Dec 2026). All EVS and Language content new: 75 EVS rows and 5 EVS passages (`extra2-evs.mjs`), 20 Language passages (`extra2-language-a.mjs`, `-b.mjs`); each passage's inference question is HARD. Mental Ability uses `matSet(…, avoid, harder = true)`, which falls back to `twoRuleSeriesQuestion` and `completeHardQuestion` when the usual figure-series and completion questions run out |
| `jnvst-arithmetic-9`, `-10`, `jnvst-mat-8`, `jnvst-evs-5`, `jnvst-language-4` | Harder practice sets (11 Dec 2026), every question HARD, bringing the bank to about 20% hard. Arithmetic 9–10 use `HARD_GENERATORS_2` (eight new kinds: two-step fractions, time across noon, workers and days, directions after turns, ages, digits with 0, order of operations, common multiples); Mental Ability 8 uses `completeHardQuestion` and `twoRuleSeriesQuestion`; EVS 5 and Language 4 are hand-written in `extra3-hard.mjs` |
| `jnvst-mat-9..13`, `jnvst-arithmetic-11..16` | Medium-level sets (12 Dec 2026), 16 MEDIUM and 4 HARD questions each, bringing the bank to 30% easy, 50% medium, 20% hard. Mental Ability: number and letter patterns, mirror and water images, embedded figures, then four `alphaNumHardQuestion`; Arithmetic: `mediumArithmeticSet` (the main generators that can make a MEDIUM question, taking turns; one that runs out passes its turn), then four from `HARD_GENERATORS` / `HARD_GENERATORS_2` |

Marks: 1.25 per correct answer, no negative marking (prospectus section 6).

## How the questions are made

- `arithmetic.mjs` and `mat.mjs` generate questions from rules with a seeded random generator, so the bank is the same on
  every run and every answer is computed, never typed. MAT questions are figure data (shapes on a 100 × 100 grid) drawn
  by the site as SVG.
- `evs.mjs` and `language.mjs` hold hand-written questions and passages. Edit them there and re-run the build.
- Number and letter patterns use the `text` shape: at most three capital letters or digits, which the server's import
  checks, so a figure can never carry words or markup.
- **Add sets only at the end of `build.mjs`.** Every set draws from one seeded generator in order, so a set inserted
  earlier would change the questions (and answers) of every set after it, and with them students' saved progress. After
  a change, compare the earlier sets with the last build: they must be byte-identical.
- Every question has an English and a Hindi version with the options in the same order, so one answer key serves both.
- Re-running replaces every set whose `examSlug` is `jnvst`. If a slug is no longer produced, the build prints it; on a
  live server unpublish it from the admin practice page, since the admin import only adds and updates.

## Checking the bank

```
node tools/practice/jnvst/validate.mjs backend/src/main/resources/seed/practice.json
```

prints the unique questions per official topic and the difficulty mix, and fails if a topic has fewer than 10 unique
questions, a question repeats (same words, options, figures and passage), an option repeats, an answer index or Hindi
version is missing, a figure is invalid, or a mock leaves the 20 + 20 + 20 + 20 pattern. `frontend/src/content/jnvstPrep.test.ts`
runs the same checks in the frontend tests, and also checks that every topic chip on /exams/jnvst has questions.

## Source and originality

The structure follows the NVS *Prospectus cum Notification* for JNVST 2027 (Class VI), sections 5–7
(https://cbseitms.rcil.gov.in/nvs/assets/pdf/Final_Prospectus_2027.pdf). All questions are written by SchoolDhundo; they
are not official, previous-year or coaching-institute questions and must never be labelled as such. Official previous
papers are linked from the exam guide, not reproduced.

## Loading

Load into a running server with the admin practice import (`POST /api/v1/admin/practice-sets/import`, used by
`tools/seed/import-to-server.js`-style tooling or the admin page) or, locally, with `LocalPracticeImport`.

## The Mental Ability page

```
node tools/practice/jnvst/mental-ability-page.mjs
```

builds the content of `/exams/jnvst/mental-ability` (the five parts, worked examples, official papers, questions parents
ask) and writes the same JSON to `frontend/src/content/jnvstMentalAbility.json` and
`backend/src/main/resources/content/jnvst-mental-ability.json`; `MentalAbilityPageTest` fails if they differ. Its worked
examples come from the rules in `mat.mjs` with their own seed, and the builder refuses any whose figures match a figure
question anywhere in `practice.json`, because the page shows the answer. When the next prospectus changes the pattern,
edit the text in the builder, set `checkedOn`, and re-run it.
