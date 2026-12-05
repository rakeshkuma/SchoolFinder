# RMS CET practice bank

Original practice questions for the Rashtriya Military Schools Common Entrance Test (RMS CET), Class VI and Class IX,
shown on `/exams/rms`. The questions are written for SchoolDhundo. None is an official or previous-year question,
and none is labelled as one.

## Build

```
node tools/practice/rms/build.mjs backend/src/main/resources/seed/practice.json
```

The builder replaces only the `rms-cet-*` sets in `practice.json`. Seeded output is fixed, so a rebuild gives the same
sets. A live server receives new sets only through Admin → Practice → "Import practice JSON": `practice.json` is seeded
into an empty database only. The builder does these checks:

- every question passes `check` (in `netarhat/core.mjs`);
- no question repeats within a class;
- each mock has the bulletin's section counts;
- passage references are valid;
- chapter and topic names fit the schema.

| File | What it makes |
| --- | --- |
| `english.mjs` | Class VI and Class IX English: grammar, vocabulary and five passages each (English only) |
| `gk6.mjs` | Class VI General Knowledge from tables of stable facts, in English and Hindi; no current affairs |
| `reasoning6.mjs` | Class VI Intelligence generators in English and Hindi. It also maps the reused AISSEE reasoning items onto bulletin topics. |
| `maths6.mjs` | Class VI Mathematics generators in English and Hindi. It also maps the reused AISSEE maths items onto bulletin topics. |
| `maths9.mjs` | Class IX Mathematics (Class VII–VIII standard), every answer computed |
| `science9.mjs` | Class IX Science (NCERT Class VI–VIII facts) |
| `social9.mjs` | Class IX Social Science on the revised syllabus of NTA's corrigendum of 6 Nov 2026: the 15 chapters of NCERT "Exploring Society: India and Beyond", Parts 1 and 2 |
| `hindi9.mjs` | Class IX Hindi grammar and vocabulary. The alankar examples are lines by public-domain poets. |
| `build.mjs` | Pools, mocks (4 per class) and subject practice sets |

Each question's `chapter` is a syllabus topic named in the bulletin. The page's topic chips filter on it.

## Source register (checked 5 December 2026)

| Source | Used for |
| --- | --- |
| NTA, RMS CET-2026 Final Information Bulletin (23 Sep 2026 copy; the NTA page now links a 15 Oct 2026 upload, <https://cdnbbsr.s3waas.gov.in/s388a839f2f6f1427879fc33ee4acf4f66/uploads/2026/10/20261015369621797.pdf>): <https://cdnbbsr.s3waas.gov.in/s388a839f2f6f1427879fc33ee4acf4f66/uploads/2026/09/202609231286926518.pdf> | Pattern, marks, duration, qualifying marks, medium, syllabus topic lists (chapter 7) |
| NTA, RMS CET-2026 draft bulletin: <https://cdnbbsr.s3waas.gov.in/s388a839f2f6f1427879fc33ee4acf4f66/uploads/2026/09/20260922549468635.pdf> | Cross-check of the pattern and of interview marks |
| NTA, RMS CET-2026 FAQs: <https://cdnbbsr.s3waas.gov.in/s388a839f2f6f1427879fc33ee4acf4f66/uploads/2026/10/202610181525998791.pdf> | Cross-check of medium and pattern |
| NTA, corrigendum of 6 Nov 2026 (Class IX Social Science syllabus revised): <https://cdnbbsr.s3waas.gov.in/s388a839f2f6f1427879fc33ee4acf4f66/uploads/2026/11/202611071460576263.pdf> | Class IX Social Science chapters (`social9.mjs`); other classes and subjects unchanged |
| NTA, advance city intimation notice of 26 Nov 2026: <https://cdnbbsr.s3waas.gov.in/s388a839f2f6f1427879fc33ee4acf4f66/uploads/2026/11/20261126721409967.pdf> | Test date 13 December 2026 (Sunday), admission session 2027-28; admit cards "in due course" |
| NTA RMS CET website: <https://exams.nta.nic.in/rmscet/> | Official notices; NTA displays the question papers and provisional answer keys here after the test |

Facts from the bulletin:

- The test is on 13 December 2026. It is an OMR test of 150 minutes, with one mark a question and no negative marking.
- Class VI has English 50 (qualifying, 35%), Intelligence 50, Mathematics 50 and General Knowledge 50 (40% each). The
  paper is bilingual except the English section. The interview carries 20 marks.
- Class IX has two papers. Paper I is English 50, Hindi 20 and Social Science 30. Paper II is Mathematics 50 and
  Science 50. A candidate needs 50% in each paper. The paper is in English only, and the interview carries 50 marks.

## Previous-year papers

We found no RMS CET previous-year question paper on an official site. Two official sources could not be checked: the
Rashtriya Military Schools website refused automated access (HTTP 403), and the NIELIT pages for earlier cycles could
not be opened. No previous year could be verified, so none is used, reproduced or linked as a paper. After the 2026 test, NTA will display the question
papers and answer keys for challenge on its website. The page links to that official site and copies nothing from it.
Third-party "previous year paper" PDFs are not used.
