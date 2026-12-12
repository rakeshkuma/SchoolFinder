# Olympiad question bank builders (Classes I–X)

Builds the class-wise Olympiad practice sets shown at `/exams/practice?category=OLYMPIAD` and writes them into
`backend/src/main/resources/seed/practice.json`.

```
node tools/practice/olympiad/build.mjs backend/src/main/resources/seed/practice.json [--import-file olympiad-sets.json]
```

`--import-file` also writes just these sets, in the admin import format, for loading into a running server. Every run
writes `REPORT.md` (counts by class, subject, difficulty and topic, and anything left out as a duplicate).

## What it builds

One set per class and subject, slugs `olympiad-class{N}-{subject}-1`:

| Subject | Classes | Notes |
|---|---|---|
| `maths-1` | I–X | Mathematical reasoning and everyday mathematics |
| `science-1` | I–X | Classes IX–X split into Physics, Chemistry and Biology chapters |
| `english-1` | I–X | English only (a translation would give the answers away); a reading passage from Class III |
| `reasoning-1` | I–X | Includes generated figure questions (series, mirror images, pattern completion) in Classes III–VI |
| `ioqm-style-1` | VIII–X | Subject `IOQM-style Mathematics`, kept apart from school Mathematics so it is always optional; Class VIII is an introduction |

The class priorities of the brief were followed: about 43% of the questions are for Classes III–V, 31% for VI–VIII,
16% for IX–X and 10% for I–II. Classes XI–XII have no sets yet.

Mocks are not separate sets (that would repeat questions in the bank). The Olympiad page draws them from a class's
questions in the order and balance of the SOF Level 1 paper (Logical Reasoning first, harder questions last) and opens
them through the ordinary practice session.

## Question files

`maths.mjs`, `science.mjs`, `english.mjs` and `reasoning.mjs` hold hand-written rows. In every row the **first option is
the correct one**; the builder moves it to a balanced position (A–D equally often in each set). Rows with a `verify`
function have their answer recomputed by the builder, which stops if it does not match the keyed option.

The builder refuses a question that breaks an import rule (four distinct options, Hindi options one-to-one, lengths),
has no real explanation, topic, chapter or difficulty, or repeats a question already in practice.json — the same text,
the same question with other numbers, heavy word overlap with a similar answer, or the same figures. Anything flagged is
left out and listed in REPORT.md; replace it in the question file rather than forcing it in.

`build.mjs` owns only the `-1` sets and checks that every other set is byte-for-byte unchanged. It is frozen: the `-1` sets
are live with attempts, and later JNVST sets now use some of its generated figures, so a rerun stops at "could not make
a new … figure question" (true before set 2 was added too). Do not rerun it; add questions through `build2.mjs`.

## Set 2 and later (`build2.mjs`)

```
node tools/practice/olympiad/build2.mjs backend/src/main/resources/seed/practice.json [--import-file olympiad-set2.json]
```

Builds `olympiad-class{N}-{maths|science|english|reasoning}-2` for Classes I–X, plus generated figure questions, and
owns only slugs matching `^olympiad-class\d{1,2}-(maths|science|english|reasoning)-[2-9]$`. It uses the same checks and
duplicate rules as `build.mjs` (against every question in practice.json, the `-1` sets included) and writes `REPORT2.md`.

- Classes III–VIII: `maths2.mjs`, `science2.mjs` + `science2b.mjs`, `english2.mjs` + `english2b.mjs`, `reasoning2.mjs` +
  `reasoning2b.mjs` and `FIGURES2` (the `b` files were written after the first build left rows out as duplicates).
  Built and deployed 12 Dec 2026 (d95c9d5): 337 questions in 24 sets.
- Classes I, II, IX and X: `set2c.mjs` (rows and `FIGURES2C`) and its top-up `set2d.mjs`. Built and deployed 12 Dec
  2026 (1ce6f30): 160 questions in 16 sets.
- Set 3 (`olympiad-class{3,4,5}-{subject}-3`), Classes III–V: `set3.mjs` (maths), `set3b.mjs` (science, English,
  reasoning, `FIGURES3`) and the top-up `set3c.mjs`. Built and deployed 12 Dec 2026 (53017fd): 118 questions in 12 sets.
- Set 3, Classes VI–VIII: `set3d.mjs` (maths, science), `set3e.mjs` (English, reasoning, `FIGURES3E`) and the top-up
  `set3f.mjs`. Built and deployed 12 Dec 2026 (0a431cb): 108 questions in 12 sets.
- Set 3, Classes I, II, IX and X: `set3g.mjs` (maths, science), `set3h.mjs` (English, reasoning, `FIGURES3H`) and the
  top-up `set3i.mjs`. Built 12 Dec 2026: 176 questions in 16 sets. This completes set 3 for Classes I–X.

**Deployed sets must come out byte-identical.** The live database never changes a set it already holds, so a rerun has
to reproduce them exactly. The builder therefore runs its batches (`buildBatch`) in the order they were deployed, on one
random stream and one growing duplicate bank. Add a new batch only after the last one, never add rows to a deployed
batch, and compare the rebuilt seed with the previous one before committing: every existing set must be unchanged. The series and geometrical-figure-completion
makers have no unused figures left; use pattern, mirror, water, embedded or alnum.

## Sources and originality

Topics follow the class-wise syllabus that the Science Olympiad Foundation publishes for IMO, ISO and IEO
(sofworld.org syllabus pages, checked 16 Nov 2026). The IOQM-style problems follow the format printed on HBCSE's IOQM 2025
paper (30 questions, one- or two-digit answers, 2/3/5 marks, 3 hours, no negative marks) and the IOQM 2026 eligibility
notice (Classes VIII–XII). SOF material is marked "All Rights Reserved", so its sample papers were not copied or adapted;
HBCSE's past papers were used only for the instruction block. Every question, passage and explanation is written by
SchoolDhundo. They are not official, sample or previous-year questions and must never be labelled as such.

## Loading

On a database that already has sets, list new slugs in `app.exams.practice-add-missing`
(backend application.properties): at start-up the server adds those it lacks and never changes them afterwards.

The seed loader fills only an empty table. To add the sets to an existing database, use the admin import
(`POST /api/v1/admin/practice-sets/import` with the `--import-file` output) or, locally, `LocalPracticeImport` with that
file. Import replaces sets by slug, so loading the file again is safe and touches no other set, attempt or score.
