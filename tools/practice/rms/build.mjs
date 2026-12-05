// Builds the Rashtriya Military Schools CET (RMS CET) question bank — original practice sets in the pattern of the NTA
// RMS CET-2026 Final Information Bulletin — and writes them into practice.json. Replaces only the "rms-cet-*" sets.
//   Class VI (bilingual paper): English 50 (qualifying), Intelligence 50, Mathematics 50, General Knowledge 50 —
//     200 questions, 200 marks, 150 minutes, no negative marking.
//   Class IX (English-only paper, Class VIII standard): Paper I English 50, Hindi 20, Social Science 30; Paper II
//     Mathematics 50, Science 50 — 200 questions, 200 marks, 150 minutes, no negative marking.
// Each subject's questions form one pool; the pool is spread so every slice covers the syllabus evenly. The four
// mocks of a class take the first slices, the subject practice sets take the rest, so no question repeats in a class.
// Usage: node tools/practice/rms/build.mjs backend/src/main/resources/seed/practice.json
import { readFileSync, writeFileSync } from 'node:fs';
import { check, rng } from '../netarhat/core.mjs';
import { intelligenceSet } from '../aissee/intelligence.mjs';
import { mathsSet } from '../aissee/maths.mjs';
import { english6, english9 } from './english.mjs';
import { gk6 } from './gk6.mjs';
import { hindi9 } from './hindi9.mjs';
import { mapAisseeMaths, maths6Set } from './maths6.mjs';
import { maths9Set } from './maths9.mjs';
import { mapAisseeIntelligence, reasoningSet } from './reasoning6.mjs';
import { science9 } from './science9.mjs';
import { social9 } from './social9.mjs';
import { assertUnique, interleave } from './util.mjs';

const file = process.argv[2];
if (!file) throw new Error('usage: node build.mjs <path/to/practice.json>');
const data = JSON.parse(readFileSync(file, 'utf8'));
const REVIEWED = '2026-12-05';
const PREFIX = 'rms-cet-';
const r = rng(20261213);
const ORIGINAL = 'Written by SchoolDhundo for practice; these are not official or previous-year questions.';
const MOCKS = 4;

/** Takes questions from the front of a pool. */
const take = (pool, n, label) => {
  if (pool.length < n) throw new Error(`${label}: only ${pool.length} of ${n} questions left`);
  return pool.splice(0, n);
};
/** English pool: passages (each with 5 questions) kept whole, plus single questions. */
const englishPool = ({ questions, passages }) => ({ singles: interleave(r, questions), passages: [...passages] });
const withPassage = (pool, singles, label) => {
  const p = pool.passages.shift();
  if (!p) throw new Error(`${label}: no passage left`);
  return { passages: [p.passage], questions: [...p.questions, ...take(pool.singles, singles, label)] };
};
const repeat = (n, f) => Array.from({ length: n }, (_, i) => f(i));

// ---- Class VI pools ----
const seen6m = new Set(), seen6a = new Set(), seen6i = new Set(), seen6r = new Set();
const pool6 = {
  english: englishPool(english6(r)),
  intelligence: interleave(r, [
    ...repeat(6, (i) => intelligenceSet(r, 300 + i, seen6i, 25, 'x').map(mapAisseeIntelligence)),
    ...repeat(7, (i) => reasoningSet(r, 300 + i, seen6r, 25)),
  ].flat()),
  maths: interleave(r, [
    // Reused AISSEE items whose options run to three or more decimal places (₹1,828.125) are left out.
    ...repeat(6, (i) => mathsSet(r, 300 + i, seen6a, 25, 'x').filter((q) => !q.options.some((o) => /.d{3,}/.test(o))).map(mapAisseeMaths)),
    ...repeat(7, (i) => maths6Set(r, 300 + i, seen6m, 25)),
  ].flat()),
  gk: interleave(r, gk6(r)),
};
// ---- Class IX pools ----
const seen9m = new Set();
const pool9 = {
  english: englishPool(english9(r)),
  hindi: interleave(r, hindi9(r)),
  social: interleave(r, social9(r)),
  maths: interleave(r, repeat(12, (i) => maths9Set(r, 300 + i, seen9m, 25)).flat()),
  science: interleave(r, science9(r)),
};

const sets = [];
const add = (slug, kind, level, title, description, order, content, minutes) => {
  content.questions = content.questions.map((q, i) => {
    const { id, ...rest } = q;
    const out = { id: `q${i + 1}`, ...rest };
    if (out.hi === undefined) delete out.hi;
    return out;
  });
  content.questions.forEach(check);
  assertUnique(content.questions, slug);
  sets.push({ slug: PREFIX + slug, examSlug: 'rms-cet', category: 'ENTRANCE', kind, level, title, description, durationMinutes: minutes,
    marksPerQuestion: 1, negativeMarks: 0, displayOrder: order, published: true, reviewedOn: REVIEWED, content });
};

// ---- Class VI mocks: English (1–50), Intelligence (51–100), Mathematics (101–150), General Knowledge (151–200) ----
const L6 = 'Class V', L9 = 'Class VIII';
for (let n = 1; n <= MOCKS; n++) {
  const eng = withPassage(pool6.english, 45, `VI mock ${n} English`);
  add(`class6-mock-${n}`, 'MOCK', L6, `RMS CET Class VI full mock test ${n} (पूर्ण मॉक टेस्ट ${n})`,
    `A full-length paper in the RMS CET Class VI pattern of the NTA bulletin: 200 questions, 200 marks, 150 minutes — English 50, Intelligence 50, Mathematics 50 and General Knowledge 50, one mark each, no negative marking. English is a qualifying section (35% needed); the other three need 40% each. Intelligence, Mathematics and General Knowledge can be read in English or Hindi; English is in English only. ${ORIGINAL}`,
    100 + n, { passages: eng.passages, questions: [...eng.questions, ...take(pool6.intelligence, 50, 'VI int'), ...take(pool6.maths, 50, 'VI maths'), ...take(pool6.gk, 50, 'VI gk')] }, 150);
}
// ---- Class IX mocks: Paper I English (1–50), Hindi (51–70), Social Science (71–100); Paper II Mathematics (101–150), Science (151–200) ----
for (let n = 1; n <= MOCKS; n++) {
  const eng = withPassage(pool9.english, 45, `IX mock ${n} English`);
  add(`class9-mock-${n}`, 'MOCK', L9, `RMS CET Class IX full mock test ${n} (Paper I and Paper II)`,
    `A full-length test in the RMS CET Class IX pattern of the NTA bulletin: 200 questions, 200 marks, 150 minutes, one mark each, no negative marking. Paper I: English 50, Hindi 20, Social Science 30 (100 marks). Paper II: Mathematics 50, Science 50 (100 marks). 50% is needed in each paper. Class VIII standard; in English, with the Hindi section in Hindi. ${ORIGINAL}`,
    200 + n, { passages: eng.passages, questions: [...eng.questions, ...take(pool9.hindi, 20, 'IX hindi'), ...take(pool9.social, 30, 'IX social'), ...take(pool9.maths, 50, 'IX maths'), ...take(pool9.science, 50, 'IX science')] }, 150);
}

/** Practice sets from what is left of a pool: sets of `size`, keeping a smaller last set if it has at least `min`. */
const practice = (pool, size, min, make) => {
  let n = 0;
  while (pool.length >= min) make(++n, take(pool, Math.min(size, pool.length), 'practice'));
};
const chapters = (qs) => [...new Set(qs.map((q) => q.chapter))].slice(0, 8).join(', ');
const quiz = (cls, level, order, subject, hiName, note) => (n, qs) =>
  add(`class${cls}-${subject.toLowerCase().replace(/ /g, '-')}-${n}`, 'QUIZ', level, `RMS CET Class ${cls === 6 ? 'VI' : 'IX'} ${subject} practice ${n}${hiName ? ` (${hiName} ${n})` : ''}`,
    `${qs.length} questions on ${chapters(qs)} and more, from the RMS CET Class ${cls === 6 ? 'VI' : 'IX'} ${subject} syllabus in the NTA bulletin. ${note} Every answer is explained. ${ORIGINAL}`,
    order + n, { passages: [], questions: qs }, Math.ceil(qs.length * 0.75));

// Class VI English practice: the first set has the last passage.
{
  const first = withPassage(pool6.english, 20, 'VI English practice');
  add('class6-english-1', 'QUIZ', L6, 'RMS CET Class VI English practice 1',
    `A reading passage with 5 questions and 20 more on the RMS CET Class VI English syllabus. English is a qualifying section (35% needed). ${ORIGINAL}`, 121, first, 20);
  practice(pool6.english.singles, 25, 15, (n, qs) => quiz(6, L6, 121, 'English', '', 'English is a qualifying section (35% needed).')(n + 1, qs));
}
practice(pool6.intelligence, 25, 15, quiz(6, L6, 140, 'Intelligence', 'बुद्धिमत्ता', 'In English and Hindi, with figure questions.'));
practice(pool6.maths, 25, 15, quiz(6, L6, 160, 'Mathematics', 'गणित', 'In English and Hindi, every answer worked out.'));
practice(pool6.gk, 25, 15, quiz(6, L6, 180, 'General Knowledge', 'सामान्य ज्ञान', 'In English and Hindi; current affairs must be read from the news.'));
{
  const first = withPassage(pool9.english, 20, 'IX English practice');
  add('class9-english-1', 'QUIZ', L9, 'RMS CET Class IX English practice 1',
    `A reading passage with 5 questions and 20 more on the RMS CET Class IX English syllabus (Paper I). ${ORIGINAL}`, 221, first, 20);
  practice(pool9.english.singles, 25, 15, (n, qs) => quiz(9, L9, 221, 'English', '', 'Paper I.')(n + 1, qs));
}
practice(pool9.hindi, 20, 15, quiz(9, L9, 240, 'Hindi', 'हिंदी', 'Paper I; questions in Hindi.'));
practice(pool9.social, 25, 15, quiz(9, L9, 260, 'Social Science', '', 'Paper I, on the revised syllabus in the NTA corrigendum of 6 November 2026.'));
practice(pool9.maths, 25, 15, quiz(9, L9, 280, 'Mathematics', '', 'Paper II, Class VIII standard, every answer worked out.'));
practice(pool9.science, 25, 15, quiz(9, L9, 300, 'Science', '', 'Paper II, Class VIII standard.'));

// ---- Checks ----
for (const s of sets) {
  if (s.content.questions.length > 200) throw new Error(`${s.slug}: more than 200 questions`);
  for (const q of s.content.questions) {
    if (q.passageId && !s.content.passages.some((p) => p.id === q.passageId)) throw new Error(`${s.slug}/${q.id}: unknown passage`);
    if (!q.chapter) throw new Error(`${s.slug}/${q.id}: no chapter`);
    if (q.chapter.length > 80 || (q.topic ?? '').length > 80) throw new Error(`${s.slug}/${q.id}: chapter or topic too long`);
  }
}
for (const cls of ['class6', 'class9']) {
  const all = sets.filter((s) => s.slug.startsWith(`${PREFIX}${cls}-`)).flatMap((s) => s.content.questions);
  assertUnique(all.map((q) => ({ ...q, passageId: undefined })), cls);
}
const mockSections = (slug) => {
  const m = {};
  for (const q of sets.find((s) => s.slug === slug).content.questions) m[q.section] = (m[q.section] ?? 0) + 1;
  return JSON.stringify(m);
};
for (let n = 1; n <= MOCKS; n++) {
  const six = mockSections(`${PREFIX}class6-mock-${n}`), nine = mockSections(`${PREFIX}class9-mock-${n}`);
  if (six !== '{"English":50,"Intelligence":50,"Mathematics":50,"General Knowledge":50}') throw new Error(`VI mock ${n}: ${six}`);
  if (nine !== '{"English":50,"Hindi":20,"Social Science":30,"Mathematics":50,"Science":50}') throw new Error(`IX mock ${n}: ${nine}`);
}

const before = data.sets.filter((s) => s.slug.startsWith(PREFIX)).map((s) => s.slug);
data.sets = [...data.sets.filter((s) => !s.slug.startsWith(PREFIX)), ...sets];
writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
const count = (lvl) => sets.filter((s) => s.level === lvl).reduce((n, s) => n + s.content.questions.length, 0);
console.log(`${sets.length} RMS CET sets (${sets.filter((s) => s.kind === 'MOCK').length} mocks); Class VI ${count(L6)} questions, Class IX ${count(L9)} questions; practice.json now has ${data.sets.length} sets`);
for (const s of sets) console.log(`  ${s.slug}: ${s.content.questions.length}`);
const gone = before.filter((slug) => !sets.some((s) => s.slug === slug));
if (gone.length) console.log(`No longer built (unpublish on a live server): ${gone.join(', ')}`);
