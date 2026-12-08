# Ten of everything: RMS CET and AISSEE practice sets

`build.mjs` brings RMS CET (Class 6 and Class 9) and AISSEE (Class 6 and Class 9) up to **10 full mock tests and 10
practice sets per subject** each. It adds only the missing numbered sets and never changes an existing one, so attempts,
progress and question IDs of the published sets stay valid.

```
DRY=1 node tools/practice/expand10/build.mjs backend/src/main/resources/seed/practice.json   # pool sizes against need
node tools/practice/expand10/build.mjs backend/src/main/resources/seed/practice.json          # write the sets
```

Run it again and it rebuilds the same sets: the generator is seeded, and every set numbered above the old last one in
`BASE` is replaced. Live, the sets reach the site through Admin → Practice → Import practice JSON. `practice.json`
seeds only an empty database.

## The sets (patterns from the NTA bulletins; see `../rms/README.md` for the source register)

| Exam and class | Mock pattern | Practice sets (10 each) |
|---|---|---|
| RMS CET Class VI | English 50 (with a passage), Intelligence 50, Mathematics 50, GK 50; 150 min | English, Intelligence, Mathematics, GK |
| RMS CET Class IX | Paper I: English 50, Hindi 20, Social Science 30; Paper II: Mathematics 50, Science 50 | English, Hindi, Social Science, Mathematics, Science |
| AISSEE Class VI | Language 25 (English or Hindi medium, in turn), Mathematics 50 (3 marks), Intelligence 25, GK 25 | Maths, Intelligence, GK, English, Hindi |
| AISSEE Class IX | Mathematics 50 (4 marks), Intelligence 25, English 25, General Science 25, Social Science 25; 180 min | Maths, English, Science, Social, Intelligence |

**Languages.** Class VI questions have Hindi versions, except the English section. Class IX stays in English: both
bulletins set an English-medium Class IX paper, and `build9.mjs` already enforced this.

## Where the questions come from

- Mathematics and Intelligence: the existing generators (`../aissee`, `../rms`). The generators are seeded and know
  every question the class already has.
- English (`english5.mjs`, `english8.mjs`), Hindi (`hindi.mjs`), GK (`gk5.mjs`, bilingual), Science (`science8.mjs`),
  Social Science (`social8.mjs`) and reading passages (`passages.mjs`) are new, original banks. Each row maps to the
  exam's own chapter or topic names.
- Questions of the other exam at the same level are reused, as `build9.mjs` already did. A question may appear in both
  exams, but never twice in one exam and class.

## No repeats

A question is skipped when its class already has it, old sets included. A question counts as already there if any of
these match:

- the same prompt and options, or the same prompt and options with case and punctuation ignored;
- the same word asked with the same answer (`fact`);
- the same answer, the same numbers in the prompt, and at least 60% of the prompt's words. This catches a reworded
  question such as "Who founded Sikhism?".

One repeat was already in the published sets: AISSEE Class VI mock 4 has a spelling question from Hindi practice 2. It is
left as it is, because changing a published set would break its attempts.
