// Builds the JNVST Class VI question bank — original, bilingual practice sets in the structure of the official
// 2027 selection test (NVS prospectus, section 5: Mental Ability 20 + EVS 20, Arithmetic 20, Language 20; 1.25 marks
// each, no negative marking) — and writes them into practice.json, replacing every earlier "jnvst" set.
// Usage: node tools/practice/jnvst/build.mjs backend/src/main/resources/seed/practice.json
import { readFileSync, writeFileSync } from 'node:fs';
import { check, fixed, rng, shuffleFixed } from '../netarhat/core.mjs';
import { arithmeticSet, hardArithmeticSet, hardArithmeticSet2, mediumArithmeticSet, topicArithmeticSet } from './arithmetic.mjs';
import { EVS, EVS_PASSAGES } from './evs.mjs';
import { EVS_EXTRA, EVS_PASSAGES_EXTRA, LANGUAGE_EXTRA } from './extra.mjs';
import { EVS_EXTRA2, EVS_PASSAGES_EXTRA2 } from './extra2-evs.mjs';
import { LANGUAGE_EXTRA2_A } from './extra2-language-a.mjs';
import { LANGUAGE_EXTRA2_B } from './extra2-language-b.mjs';
import { PASSAGES } from './language.mjs';
import { EVS_HARD, EVS_PASSAGE_HARD, LANGUAGE_HARD } from './extra3-hard.mjs';
import { alphaNumHardQuestion, alphaNumQuestion, completeHardQuestion, embeddedQuestion, matSet, mirrorQuestion, topicMatSet, twoRuleSeriesQuestion } from './mat.mjs';

const file = process.argv[2];
if (!file) throw new Error('usage: node build.mjs <path/to/practice.json>');
const data = JSON.parse(readFileSync(file, 'utf8'));
const REVIEWED = '2026-11-12';
const r = rng(20261128); // the 2027 exam date, so the bank is the same on every run
const seenArithmetic = new Set();
const seenMat = new Set();

const MAT_QUIZZES = 5, EVS_QUIZZES = 4, ARITHMETIC_QUIZZES = 5, LANGUAGE_QUIZZES = 3, MOCKS = 2;
const MARKS = 1.25;
const ORIGINAL = 'Written by SchoolDhundo for practice; these are not official or previous-year questions.';

// ── EVS: rows spread across the sets so every set covers all four areas; one passage per set ───────────────────
const evsRow = (row, id) => {
  const [topic, difficulty, en, enOpts, hi, hiOpts, answer, enWhy, hiWhy] = row;
  return shuffleFixed(r, fixed({ id, section: 'Environmental Studies', topic, difficulty, prompt: en, options: enOpts, answer, explanation: enWhy, hi: { prompt: hi, options: hiOpts, explanation: hiWhy } }));
};
const passageBlock = (p, section, topic, idOf) => {
  const [pid, title, text, hiTitle, hiText, qs] = p;
  const passage = { id: pid, title, text, hi: { title: hiTitle, text: hiText } };
  const questions = qs.map(([en, enOpts, hi, hiOpts, answer, enWhy, hiWhy], i) => ({
    ...shuffleFixed(r, fixed({ id: idOf(i), section, topic, difficulty: i < 3 ? 'EASY' : 'MEDIUM', prompt: en, options: enOpts, answer, explanation: enWhy, hi: { prompt: hi, options: hiOpts, explanation: hiWhy } })),
    passageId: pid,
  }));
  return { passage, questions };
};
const EVS_SETS = EVS_QUIZZES + MOCKS;
if (EVS.length < EVS_SETS * 15) throw new Error(`EVS needs ${EVS_SETS * 15} rows, has ${EVS.length}`);
if (EVS_PASSAGES.length < EVS_SETS) throw new Error(`EVS needs ${EVS_SETS} passages, has ${EVS_PASSAGES.length}`);
let evsUsed = 0;
function evsSet(setIndex, prefix = 'e') {
  const rows = EVS.filter((_, i) => i % EVS_SETS === setIndex).slice(0, 15);
  if (rows.length < 15) throw new Error(`EVS set ${setIndex}: only ${rows.length} rows`);
  evsUsed += rows.length;
  const mcqs = rows.map((row, i) => evsRow(row, `${prefix}${i + 1}`));
  const { passage, questions } = passageBlock(EVS_PASSAGES[setIndex], 'Environmental Studies', 'Reading passage (EVS)', (i) => `${prefix}${16 + i}`);
  return { questions: [...mcqs, ...questions], passages: [passage] };
}

// ── Language: four passages per set, five questions each ───────────────────────────────────────────────────────
const LANGUAGE_SETS = LANGUAGE_QUIZZES + MOCKS;
if (PASSAGES.length < LANGUAGE_SETS * 4) throw new Error(`Language needs ${LANGUAGE_SETS * 4} passages, has ${PASSAGES.length}`);
function languageSet(setIndex, prefix = 'l') {
  const passages = [], questions = [];
  PASSAGES.slice(setIndex * 4, setIndex * 4 + 4).forEach((p, k) => {
    const block = passageBlock(p, 'Language', 'Reading comprehension', (i) => `${prefix}${k * 5 + i + 1}`);
    passages.push(block.passage);
    questions.push(...block.questions);
  });
  return { questions, passages };
}

const sets = [];
const quiz = (slug, title, description, order, content, minutes = 30) => sets.push({
  slug, examSlug: 'jnvst', category: 'ENTRANCE', kind: 'QUIZ', level: 'Class V', title, description, durationMinutes: minutes,
  marksPerQuestion: MARKS, negativeMarks: 0, displayOrder: order, published: true, reviewedOn: REVIEWED, content,
});

// Full-length mocks first (built before the quizzes so their questions are drawn from the same seeded generators).
for (let n = 1; n <= MOCKS; n++) {
  const mat = matSet(r, seenMat, 'q');
  const evs = evsSet(EVS_QUIZZES + n - 1, 'q');
  const arithmetic = arithmeticSet(r, 100 + n, seenArithmetic, 'q');
  const language = languageSet(LANGUAGE_QUIZZES + n - 1, 'q');
  // Official order: Mental Ability (1–20), EVS (21–40), Arithmetic (41–60), Language (61–80).
  const ordered = [...mat, ...evs.questions, ...arithmetic, ...language.questions].map((q, i) => ({ ...q, id: `q${i + 1}` }));
  ordered.forEach(check);
  if (ordered.length !== 80) throw new Error(`jnvst-mock-${n}: ${ordered.length} questions`);
  sets.push({
    slug: `jnvst-mock-${n}`, examSlug: 'jnvst', category: 'ENTRANCE', kind: 'MOCK', level: 'Class V',
    title: `JNVST Class VI full mock test ${n} (पूर्ण मॉक टेस्ट ${n})`,
    description: `A full-length paper in the structure of the official JNVST 2027 Class VI test: 80 questions for 100 marks in 2 hours — Mental Ability (20, figure-based) and EVS (20, with a passage), Arithmetic (20) and Language (20, four passages). 1.25 marks per correct answer, no negative marking; the real test needs 14 marks in Section 1 and 7 each in the other two. In English and Hindi. ${ORIGINAL}`,
    durationMinutes: 120, marksPerQuestion: MARKS, negativeMarks: 0, displayOrder: 100 + n, published: true, reviewedOn: REVIEWED,
    content: { passages: [...evs.passages, ...language.passages], questions: ordered },
  });
}

for (let n = 1; n <= MAT_QUIZZES; n++) {
  const questions = matSet(r, seenMat, 'm');
  questions.forEach(check);
  quiz(`jnvst-mat-${n}`, `JNVST Mental Ability practice ${n} (मानसिक योग्यता ${n})`,
    `20 figure-based questions, four from each of the five parts of the official Mental Ability section: pattern completion, figure series, geometrical figure completion, mirror and water images and embedded figures. Section 1 of the real paper gives 60 minutes for 40 questions, so 30 minutes is the official pace. Instructions in English and Hindi. ${ORIGINAL}`,
    110 + n, { questions, passages: [] });
}
for (let n = 1; n <= EVS_QUIZZES; n++) {
  const { questions, passages } = evsSet(n - 1);
  questions.forEach(check);
  quiz(`jnvst-evs-${n}`, `JNVST Environmental Studies practice ${n} (पर्यावरण अध्ययन ${n})`,
    `15 multiple-choice questions and one passage with 5 questions, exactly as the official EVS part of Section 1 is set: the natural world, the human body, science in daily life and social surroundings. In English and Hindi. ${ORIGINAL}`,
    120 + n, { questions, passages });
}
for (let n = 1; n <= ARITHMETIC_QUIZZES; n++) {
  const questions = arithmeticSet(r, n, seenArithmetic);
  questions.forEach(check);
  quiz(`jnvst-arithmetic-${n}`, `JNVST Arithmetic practice ${n} (अंकगणित ${n})`,
    `20 questions over the nine topics the prospectus lists for the Arithmetic Test: numbers and place value, the four operations, factors and multiples, like fractions, measurement and units, simplification, perimeter and area, angles and directions, and data handling. The real section allows 30 minutes. In English and Hindi, every answer worked out. ${ORIGINAL}`,
    130 + n, { questions, passages: [] });
}
for (let n = 1; n <= LANGUAGE_QUIZZES; n++) {
  const { questions, passages } = languageSet(n - 1);
  questions.forEach(check);
  quiz(`jnvst-language-${n}`, `JNVST Language practice ${n} (भाषा ${n})`,
    `Four short passages with five questions each — comprehension, word meanings and opposites — as in the official Language Test, which allows 30 minutes. Each passage and question is written in both English and Hindi. ${ORIGINAL}`,
    140 + n, { questions, passages });
}

// ── Topic top-up sets (added 11 Dec 2026). They are built after every set above, so the seeded generators give the
// earlier sets exactly the questions they had: only append new sets below this line. ──────────────────────────────
{
  const patterns = topicMatSet(r, seenMat, alphaNumQuestion, 12, 'm');
  const water = topicMatSet(r, seenMat, (x) => mirrorQuestion(x, true), 8, 'm', 13);
  const questions = [...patterns, ...water];
  questions.forEach(check);
  quiz('jnvst-mat-6', 'JNVST Mental Ability practice 6: number and letter patterns, water images (संख्या-अक्षर पैटर्न, जल प्रतिबिंब)',
    `12 pattern-completion questions with numbers and capital letters (the prospectus includes alphabetical and number patterns in Part I), then 8 water-image questions. The same 2 × 2 square with one empty part as the figure questions; every answer follows one rule, explained step by step. Instructions in English and Hindi. ${ORIGINAL}`,
    116, { questions, passages: [] });
}
{
  const questions = topicArithmeticSet(r, [['Factors and multiples', 7], ['Simplification', 7], ['Data handling', 6]], seenArithmetic, 'a');
  questions.forEach(check);
  quiz('jnvst-arithmetic-6', 'JNVST Arithmetic practice 6: factors, simplification, data handling (गुणनखंड, सरलीकरण, आँकड़े)',
    `20 questions on three prospectus topics that students find hardest: factors and multiples (HCF, LCM, primes, divisibility), simplification with brackets and the order of operations, and reading bar graphs, tables and pictographs. The real section allows 30 minutes. In English and Hindi, every answer worked out. ${ORIGINAL}`,
    136, { questions, passages: [] });
}

{
  const questions = hardArithmeticSet(r, seenArithmetic, 20, 'a');
  questions.forEach(check);
  quiz('jnvst-arithmetic-7', 'JNVST Arithmetic practice 7: harder problems (कठिन प्रश्न)',
    `20 harder, two-step problems on the prospectus topics: bells ringing together (LCM), the largest divisor leaving a remainder (HCF), a path inside a garden, a square with a rectangle's perimeter, averages, place values, clock angles at half past and pictographs with half symbols. For students who already score well in practice sets 1 to 6; the real section allows 30 minutes. In English and Hindi, every answer worked out. ${ORIGINAL}`,
    137, { questions, passages: [] });
}

{
  const patterns = topicMatSet(r, seenMat, alphaNumHardQuestion, 10, 'm');
  const series = topicMatSet(r, seenMat, twoRuleSeriesQuestion, 10, 'm', 11);
  const questions = [...patterns, ...series];
  questions.forEach(check);
  quiz('jnvst-mat-7', 'JNVST Mental Ability practice 7: harder patterns and series (कठिन पैटर्न और श्रेणी)',
    `20 harder questions from Parts I and II: number and letter patterns whose step grows (3, 5, 8, 12; A, C, F, J; twice the last plus one), then figure series where two things change at once (an arrow turns while a dot moves or more dots are added). For students who already score well in practice sets 1 to 6. Instructions in English and Hindi. ${ORIGINAL}`,
    117, { questions, passages: [] });
}
{
  const questions = hardArithmeticSet(r, seenArithmetic, 20, 'a');
  questions.forEach(check);
  quiz('jnvst-arithmetic-8', 'JNVST Arithmetic practice 8: harder problems 2 (कठिन प्रश्न 2)',
    `20 more harder, two-step problems of the same eight kinds as practice set 7, with new numbers: LCM and HCF word problems, areas of paths and squares, averages, place values, clock angles and pictographs. The real section allows 30 minutes. In English and Hindi, every answer worked out. ${ORIGINAL}`,
    138, { questions, passages: [] });
}

// ── Full mocks 3–5 (added 11 Dec 2026), after every set above so those keep their questions. Mental Ability and
// Arithmetic come from the same generators; EVS uses the 9 rows no earlier set took plus the new rows in extra.mjs
// (dealt so each mock covers all four areas), one new EVS passage each, and four Language passages each: the one
// passage no earlier set took and the new ones in extra.mjs. ─────────────────────────────────────────────────────
{
  const taken = new Set();
  for (let k = 0; k < EVS_SETS; k++) EVS.filter((_, i) => i % EVS_SETS === k).slice(0, 15).forEach((row) => taken.add(row));
  const pool = [...EVS.filter((row) => !taken.has(row)), ...EVS_EXTRA];
  const dealt = [[], [], []];
  let k = 0;
  for (const area of ['Natural world', 'Human body', 'Science in daily life', 'Social surroundings']) {
    pool.filter((row) => row[0] === area).forEach((row) => dealt[k++ % 3].push(row));
  }
  const languagePool = [...PASSAGES.slice(LANGUAGE_SETS * 4), ...LANGUAGE_EXTRA];
  // The Mental Ability page's worked examples must never reappear as test questions (MentalAbilityPageTest).
  const figKey = (q) => `${(q.figure ?? []).map((x) => JSON.stringify(x.shapes)).join()}|${(q.optionFigures ?? []).map((x) => JSON.stringify(x.shapes)).sort().join()}`;
  const pageFile = new URL('../../../backend/src/main/resources/content/jnvst-mental-ability.json', import.meta.url);
  const onPage = new Set(JSON.parse(readFileSync(pageFile, 'utf8')).examples.filter((x) => x.optionFigures).map(figKey));
  if (k !== 45 || dealt.some((d) => d.length !== 15)) throw new Error(`mocks 3–5 need 45 EVS rows, have ${k}`);
  if (languagePool.length !== 12 || EVS_PASSAGES_EXTRA.length !== 3) throw new Error('mocks 3–5 need 12 Language and 3 EVS passages');
  for (let j = 0; j < 3; j++) {
    const n = MOCKS + 1 + j;
    const mat = matSet(r, seenMat, 'q', (q) => onPage.has(figKey(q)));
    const evsMcqs = dealt[j].map((row, i) => evsRow(row, `q${i + 1}`));
    const evsPassage = passageBlock(EVS_PASSAGES_EXTRA[j], 'Environmental Studies', 'Reading passage (EVS)', (i) => `q${16 + i}`);
    const arithmetic = arithmeticSet(r, 100 + n, seenArithmetic, 'q');
    const language = { passages: [], questions: [] };
    languagePool.slice(j * 4, j * 4 + 4).forEach((p, b) => {
      const block = passageBlock(p, 'Language', 'Reading comprehension', (i) => `q${b * 5 + i + 1}`);
      language.passages.push(block.passage);
      language.questions.push(...block.questions);
    });
    const ordered = [...mat, ...evsMcqs, ...evsPassage.questions, ...arithmetic, ...language.questions].map((q, i) => ({ ...q, id: `q${i + 1}` }));
    ordered.forEach(check);
    if (ordered.length !== 80) throw new Error(`jnvst-mock-${n}: ${ordered.length} questions`);
    sets.push({
      slug: `jnvst-mock-${n}`, examSlug: 'jnvst', category: 'ENTRANCE', kind: 'MOCK', level: 'Class V',
      title: `JNVST Class VI full mock test ${n} (पूर्ण मॉक टेस्ट ${n})`,
      description: `A full-length paper in the structure of the official JNVST 2027 Class VI test: 80 questions for 100 marks in 2 hours — Mental Ability (20, figure-based) and EVS (20, with a passage), Arithmetic (20) and Language (20, four passages). 1.25 marks per correct answer, no negative marking; the real test needs 14 marks in Section 1 and 7 each in the other two. In English and Hindi. ${ORIGINAL}`,
      durationMinutes: 120, marksPerQuestion: MARKS, negativeMarks: 0, displayOrder: 100 + n, published: true, reviewedOn: '2026-12-11',
      content: { passages: [evsPassage.passage, ...language.passages], questions: ordered },
    });
  }
}

// ── Full mocks 6–10 (added 11 Dec 2026), after mocks 3–5. All EVS and Language content is new (extra2-*.mjs); a
// passage question may carry its own difficulty (the inference questions are HARD). Mental Ability falls back to the
// harder figure-series and figure-completion makers once the usual ones have no new questions left. ───────────────
{
  const figKey = (q) => `${(q.figure ?? []).map((x) => JSON.stringify(x.shapes)).join()}|${(q.optionFigures ?? []).map((x) => JSON.stringify(x.shapes)).sort().join()}`;
  const pageFile = new URL('../../../backend/src/main/resources/content/jnvst-mental-ability.json', import.meta.url);
  const onPage = new Set(JSON.parse(readFileSync(pageFile, 'utf8')).examples.filter((x) => x.optionFigures).map(figKey));
  const block = (p, section, topic, idOf) => {
    const [pid, title, text, hiTitle, hiText, qs] = p;
    const questions = qs.map(([en, enOpts, hi, hiOpts, answer, enWhy, hiWhy, level], i) => ({
      ...shuffleFixed(r, fixed({ id: idOf(i), section, topic, difficulty: level ?? (i < 3 ? 'EASY' : 'MEDIUM'), prompt: en, options: enOpts, answer, explanation: enWhy, hi: { prompt: hi, options: hiOpts, explanation: hiWhy } })),
      passageId: pid,
    }));
    return { passage: { id: pid, title, text, hi: { title: hiTitle, text: hiText } }, questions };
  };
  const MORE = 5;
  const dealt = Array.from({ length: MORE }, () => []);
  let k = 0;
  for (const area of ['Natural world', 'Human body', 'Science in daily life', 'Social surroundings']) {
    EVS_EXTRA2.filter((row) => row[0] === area).forEach((row) => dealt[k++ % MORE].push(row));
  }
  const languagePool = [...LANGUAGE_EXTRA2_A, ...LANGUAGE_EXTRA2_B];
  if (k !== 75 || dealt.some((d) => d.length !== 15)) throw new Error(`mocks 6–10 need 75 EVS rows, have ${k}`);
  if (languagePool.length !== 20 || EVS_PASSAGES_EXTRA2.length !== MORE) throw new Error('mocks 6–10 need 20 Language and 5 EVS passages');
  for (let j = 0; j < MORE; j++) {
    const n = 6 + j;
    const mat = matSet(r, seenMat, 'q', (q) => onPage.has(figKey(q)), true);
    const evsMcqs = dealt[j].map((row, i) => evsRow(row, `q${i + 1}`));
    const evsPassage = block(EVS_PASSAGES_EXTRA2[j], 'Environmental Studies', 'Reading passage (EVS)', (i) => `q${16 + i}`);
    const arithmetic = arithmeticSet(r, 100 + n, seenArithmetic, 'q');
    const language = { passages: [], questions: [] };
    languagePool.slice(j * 4, j * 4 + 4).forEach((p, b) => {
      const x = block(p, 'Language', 'Reading comprehension', (i) => `q${b * 5 + i + 1}`);
      language.passages.push(x.passage);
      language.questions.push(...x.questions);
    });
    const ordered = [...mat, ...evsMcqs, ...evsPassage.questions, ...arithmetic, ...language.questions].map((q, i) => ({ ...q, id: `q${i + 1}` }));
    ordered.forEach(check);
    if (ordered.length !== 80) throw new Error(`jnvst-mock-${n}: ${ordered.length} questions`);
    sets.push({
      slug: `jnvst-mock-${n}`, examSlug: 'jnvst', category: 'ENTRANCE', kind: 'MOCK', level: 'Class V',
      title: `JNVST Class VI full mock test ${n} (पूर्ण मॉक टेस्ट ${n})`,
      description: `A full-length paper in the structure of the official JNVST 2027 Class VI test: 80 questions for 100 marks in 2 hours — Mental Ability (20, figure-based) and EVS (20, with a passage), Arithmetic (20) and Language (20, four passages). 1.25 marks per correct answer, no negative marking; the real test needs 14 marks in Section 1 and 7 each in the other two. In English and Hindi. ${ORIGINAL}`,
      durationMinutes: 120, marksPerQuestion: MARKS, negativeMarks: 0, displayOrder: 100 + n, published: true, reviewedOn: '2026-12-11',
      content: { passages: [evsPassage.passage, ...language.passages], questions: ordered },
    });
  }
}

// ── Harder practice sets (added 11 Dec 2026), after every set above: every question HARD, so that about a fifth of
// the bank is hard. New kinds of arithmetic problem (HARD_GENERATORS_2), the harder figure makers, and hand-written
// EVS and Language content (extra3-hard.mjs). ─────────────────────────────────────────────────────────────────────
{
  const HARD_REVIEWED = '2026-12-11';
  const hardQuiz = (...args) => { quiz(...args); sets.at(-1).reviewedOn = HARD_REVIEWED; };
  const block = (p, section, topic, idOf) => {
    const [pid, title, text, hiTitle, hiText, qs] = p;
    const questions = qs.map(([en, enOpts, hi, hiOpts, answer, enWhy, hiWhy, level], i) => ({
      ...shuffleFixed(r, fixed({ id: idOf(i), section, topic, difficulty: level, prompt: en, options: enOpts, answer, explanation: enWhy, hi: { prompt: hi, options: hiOpts, explanation: hiWhy } })),
      passageId: pid,
    }));
    return { passage: { id: pid, title, text, hi: { title: hiTitle, text: hiText } }, questions };
  };
  const hardOnly = (slug, qs) => { qs.forEach(check); if (qs.some((q) => q.difficulty !== 'HARD')) throw new Error(`${slug}: not all HARD`); return qs; };

  const arithmetic9 = hardOnly('jnvst-arithmetic-9', hardArithmeticSet2(r, seenArithmetic, 20, 'a'));
  hardQuiz('jnvst-arithmetic-9', 'JNVST Arithmetic practice 9: harder problems 3 (कठिन प्रश्न 3)',
    `20 harder problems of eight new kinds: a fraction of what is left, a journey that crosses noon, workers and days, finding your direction after two turns, ages from a sum and a difference, the greatest and smallest numbers when one digit is 0, the order of operations, and numbers divisible by two numbers at once. For students who already score well in practice sets 1 to 8; the real section allows 30 minutes. In English and Hindi, every answer worked out. ${ORIGINAL}`,
    139, { questions: arithmetic9, passages: [] });
  const arithmetic10 = hardOnly('jnvst-arithmetic-10', hardArithmeticSet2(r, seenArithmetic, 20, 'a'));
  hardQuiz('jnvst-arithmetic-10', 'JNVST Arithmetic practice 10: harder problems 4 (कठिन प्रश्न 4)',
    `20 more harder problems of the same eight kinds as practice set 9, with new numbers and names: fractions in two steps, time across noon, workers and days, directions, ages, numbers with 0, the order of operations and common multiples. The real section allows 30 minutes. In English and Hindi, every answer worked out. ${ORIGINAL}`,
    140, { questions: arithmetic10, passages: [] });

  const mat8 = hardOnly('jnvst-mat-8', [...topicMatSet(r, seenMat, completeHardQuestion, 10, 'm'), ...topicMatSet(r, seenMat, twoRuleSeriesQuestion, 10, 'm', 11)]);
  hardQuiz('jnvst-mat-8', 'JNVST Mental Ability practice 8: harder figure completion and series (कठिन आकृति पूर्ति और श्रेणी)',
    `20 harder questions from Parts II and III: figures with two parts missing (a side and an inner line), then figure series where two things change at once. For students who already score well in practice sets 1 to 7. Instructions in English and Hindi. ${ORIGINAL}`,
    118, { questions: mat8, passages: [] });

  const evsMcqs = EVS_HARD.map((row, i) => evsRow(row, `e${i + 1}`));
  const evsPassage = block(EVS_PASSAGE_HARD, 'Environmental Studies', 'Reading passage (EVS)', (i) => `e${16 + i}`);
  if (evsMcqs.length !== 15) throw new Error(`jnvst-evs-5 needs 15 rows, has ${evsMcqs.length}`);
  hardQuiz('jnvst-evs-5', 'JNVST Environmental Studies practice 5: harder thinking questions (कठिन प्रश्न)',
    `15 harder questions that ask why and what happens next — food chains, seeds, the body during exercise, vitamins, heat, condensation, separating mixtures, the panchayat and maps — and a passage on how water travels from a village pond to the clouds and back. For students who already score well in practice sets 1 to 4. In English and Hindi. ${ORIGINAL}`,
    125, { questions: hardOnly('jnvst-evs-5', [...evsMcqs, ...evsPassage.questions]), passages: [evsPassage.passage] });

  const language = { passages: [], questions: [] };
  LANGUAGE_HARD.forEach((p, b) => {
    const x = block(p, 'Language', 'Reading comprehension', (i) => `l${b * 5 + i + 1}`);
    language.passages.push(x.passage);
    language.questions.push(...x.questions);
  });
  if (language.questions.length !== 20) throw new Error('jnvst-language-4 needs 20 questions');
  hardQuiz('jnvst-language-4', 'JNVST Language practice 4: harder questions (कठिन प्रश्न)',
    `Four new passages with five harder questions each: why a character acts as they do, the best title or main idea, a word's meaning from the sentence around it, which statement is not true, and putting events in order. The official Language Test allows 30 minutes. Each passage and question is written in both English and Hindi. ${ORIGINAL}`,
    144, { questions: hardOnly('jnvst-language-4', language.questions), passages: language.passages });
}

// ── Medium-level practice sets (added 12 Dec 2026), after every set above: 16 MEDIUM and 4 HARD questions each, so the
// whole bank comes to about 30% easy, 50% medium and 20% hard (it was 35 / 45 / 20). ─────────────────────────────
{
  const MEDIUM_REVIEWED = '2026-12-12';
  const mediumQuiz = (...args) => { quiz(...args); sets.at(-1).reviewedOn = MEDIUM_REVIEWED; };
  const mix = (slug, qs, medium, hard) => {
    qs.forEach(check);
    const m = qs.filter((q) => q.difficulty === 'MEDIUM').length, h = qs.filter((q) => q.difficulty === 'HARD').length;
    if (qs.length !== 20 || m !== medium || h !== hard) throw new Error(`${slug}: ${qs.length} questions, ${m} medium, ${h} hard`);
    return qs;
  };
  const only = (make, level) => (x) => { let q; do q = make(x); while (q.difficulty !== level); return q; };
  // The Mental Ability page's worked examples must never reappear as test questions (MentalAbilityPageTest).
  const figKey = (q) => `${(q.figure ?? []).map((x) => JSON.stringify(x.shapes)).join()}|${(q.optionFigures ?? []).map((x) => JSON.stringify(x.shapes)).sort().join()}`;
  const pageFile = new URL('../../../backend/src/main/resources/content/jnvst-mental-ability.json', import.meta.url);
  const onPage = new Set(JSON.parse(readFileSync(pageFile, 'utf8')).examples.filter((x) => x.optionFigures).map(figKey));
  const onPageExample = (q) => onPage.has(figKey(q));

  // Mental Ability 9–13: number and letter patterns, mirror and water images, embedded figures; the last four harder.
  const MAT_ORDERS = [119, 120, 151, 152, 153];
  MAT_ORDERS.forEach((order, k) => {
    const n = 9 + k;
    const qs = [
      ...topicMatSet(r, seenMat, only(alphaNumQuestion, 'MEDIUM'), 5, 'm', 1, onPageExample),
      ...topicMatSet(r, seenMat, (x) => mirrorQuestion(x), 4, 'm', 6, onPageExample),
      ...topicMatSet(r, seenMat, (x) => mirrorQuestion(x, true), 4, 'm', 10, onPageExample),
      ...topicMatSet(r, seenMat, embeddedQuestion, 3, 'm', 14, onPageExample),
      ...topicMatSet(r, seenMat, alphaNumHardQuestion, 4, 'm', 17, onPageExample),
    ];
    mediumQuiz(`jnvst-mat-${n}`, `JNVST Mental Ability practice ${n}: medium level ${k + 1} (मध्यम स्तर ${k + 1})`,
      `20 medium-level questions: number and letter patterns, mirror images, water images and embedded figures, then four harder pattern questions to finish. A step up from practice sets 1 to 5, for students who get most of the easy questions right. Instructions in English and Hindi, every answer explained. ${ORIGINAL}`,
      order, { questions: mix(`jnvst-mat-${n}`, qs, 16, 4), passages: [] });
  });

  // Arithmetic 11–16: 16 medium questions across the topics, then 4 harder problems (both harder families take turns).
  const hardPool = [...hardArithmeticSet(r, seenArithmetic, 12, 'h'), ...hardArithmeticSet2(r, seenArithmetic, 12, 'h')];
  for (let k = 0; k < 6; k++) {
    const n = 11 + k;
    const qs = [...mediumArithmeticSet(r, seenArithmetic, 16, 'a'), ...hardPool.filter((_, i) => i % 6 === k)].map((q, i) => ({ ...q, id: `a${i + 1}` }));
    mediumQuiz(`jnvst-arithmetic-${n}`, `JNVST Arithmetic practice ${n}: medium level ${k + 1} (मध्यम स्तर ${k + 1})`,
      `20 medium-level problems on the prospectus topics — numbers and place value, the four operations, factors and multiples, fractions, measurement, money and time — then four harder two-step problems to finish. A step up from practice sets 1 to 5; the real section allows 30 minutes. In English and Hindi, every answer worked out. ${ORIGINAL}`,
      161 + k, { questions: mix(`jnvst-arithmetic-${n}`, qs, 16, 4), passages: [] });
  }
}

// Every set must be fully bilingual, and no bank id may repeat inside a set.
for (const s of sets) {
  const ids = new Set();
  for (const q of s.content.questions) {
    if (ids.has(q.id)) throw new Error(`${s.slug}: duplicate id ${q.id}`);
    ids.add(q.id);
    if (!q.hi) throw new Error(`${s.slug}/${q.id}: no Hindi version`);
    if (q.passageId && !s.content.passages.some((p) => p.id === q.passageId)) throw new Error(`${s.slug}/${q.id}: unknown passage`);
  }
  for (const p of s.content.passages) if (!p.hi) throw new Error(`${s.slug}/${p.id}: passage has no Hindi version`);
}

const before = data.sets.filter((s) => s.examSlug === 'jnvst').map((s) => s.slug);
// Rebuilt in place (where the first JNVST set was), so the seed file's diff shows only what changed.
const at = data.sets.findIndex((s) => s.examSlug === 'jnvst');
const rest = data.sets.filter((s) => s.examSlug !== 'jnvst');
data.sets = at < 0 ? [...rest, ...sets] : [...rest.slice(0, at), ...sets, ...rest.slice(at)];
writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
const total = sets.reduce((n, s) => n + s.content.questions.length, 0);
const bySection = {};
for (const s of sets) for (const q of s.content.questions) bySection[q.section] = (bySection[q.section] ?? 0) + 1;
console.log(`${sets.length} JNVST sets, ${total} questions (${Object.entries(bySection).map(([k, v]) => `${k} ${v}`).join(', ')}); EVS rows used ${evsUsed} of ${EVS.length}; practice.json now has ${data.sets.length} sets`);
const gone = before.filter((slug) => !sets.some((s) => s.slug === slug));
if (gone.length) console.log(`Removed earlier sets that are not rebuilt (unpublish them on a live server): ${gone.join(', ')}`);
