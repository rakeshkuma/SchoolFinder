// Builds the AISSEE Class IX mock tests and practice sets — original questions in the Class IX pattern of the NTA
// AISSEE-2027 information bulletin (para 4.4.3.2; topics in Appendix III) — and writes them into practice.json:
//   Mathematics 50 (4 marks each), Intelligence 25, English 25, General Science 25, Social Science 25 (2 marks each):
//   150 questions, 400 marks, 180 minutes, English only, no negative marking.
// Mocks 3–5 (6 Dec 2026) are built after every earlier set, so those come out exactly as before.
// Replaces only the sets it makes (aissee-class9-mock-N and the subject practice sets numbered from 2); the five
// earlier Class IX quizzes (aissee-class9-*-1) and every Class VI set are not touched.
// Pools: see class9.mjs and maths9extra.mjs. English and most General Science questions are the RMS Class IX bank's
// (the same NCERT Class VIII level), so a child taking both tests will meet some of them twice.
// Usage: node tools/practice/aissee/build9.mjs backend/src/main/resources/seed/practice.json
import { readFileSync, writeFileSync } from 'node:fs';
import { check, rng } from '../netarhat/core.mjs';
import { english9 } from '../rms/english.mjs';
import { maths9Set } from '../rms/maths9.mjs';
import { assertUnique, interleave } from '../rms/util.mjs';
import { aisseeScience9, aisseeSocial9, intelligenceChapter } from './class9.mjs';
import { aisseeFamily9More, aisseePassages9More, aisseeSocial9More } from './class9more.mjs';
import { intelligenceSet } from './intelligence.mjs';
import { aisseeMathsExtra } from './maths9extra.mjs';

const file = process.argv[2];
if (!file) throw new Error('usage: node build9.mjs <path/to/practice.json>');
const data = JSON.parse(readFileSync(file, 'utf8'));
const REVIEWED = '2026-12-05';
const PREFIX = 'aissee-class9-';
const LEVEL = 'Class VIII';
const r = rng(20270131);
const ORIGINAL = 'Written by SchoolDhundo for practice; these are not official or previous-year questions.';
const MOCKS = 2;

// The JNVST Mental Ability page's worked examples must never be bank questions (MentalAbilityPageTest).
const figureKey = (q) => JSON.stringify([q.figure.map((f) => f.shapes), q.optionFigures.map((f) => JSON.stringify(f.shapes)).sort()]);
const pageExamples = new Set(JSON.parse(readFileSync(new URL('../../../backend/src/main/resources/content/jnvst-mental-ability.json', import.meta.url), 'utf8'))
  .examples.map(figureKey));

const take = (pool, n, label) => {
  if (pool.length < n) throw new Error(`${label}: only ${pool.length} of ${n} questions left`);
  return pool.splice(0, n);
};
const repeat = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const english = (() => {
  const { questions, passages } = english9(r);
  const id = (p) => p.replace(/^rms9-/, 'aissee9-');
  return {
    singles: interleave(r, questions.filter((q) => !q.passageId)),
    passages: passages.map((p) => ({ passage: { ...p.passage, id: id(p.passage.id) }, questions: p.questions.map((q) => ({ ...q, passageId: id(q.passageId) })) })),
  };
})();
const withPassage = (singles, label) => {
  const p = english.passages.shift();
  if (!p) throw new Error(`${label}: no passage left`);
  return { passages: [p.passage], questions: [...p.questions, ...take(english.singles, singles, label)] };
};

// Pools. Mathematics: the RMS Class IX rules whose chapter Appendix III lists, and the AISSEE-only rules.
const NOT_IN_APPENDIX_III = new Set(['Distance', 'Roman Numerals', 'Temperature °C/°F', 'Symmetry', 'Practical Geometry', 'Integers', 'Unitary Method']);
const seenM = new Set(), seenX = new Set(), seenI = new Set();
const pool = {
  maths: interleave(r, [
    ...repeat(9, (i) => maths9Set(r, 500 + i, seenM, 25)).flat().filter((q) => !NOT_IN_APPENDIX_III.has(q.chapter)),
    ...repeat(4, (i) => aisseeMathsExtra(r, 500 + i, seenX, 25)).flat(),
  ]),
  intelligence: interleave(r, repeat(6, (i) => intelligenceSet(r, 500 + i, seenI, 25, 'x')).flat()
    .filter((q) => !(q.figure && q.optionFigures && pageExamples.has(figureKey(q))))
    .map(({ hi, ...q }) => intelligenceChapter(q))),
  science: interleave(r, aisseeScience9(r)),
  social: interleave(r, aisseeSocial9(r)),
};

const sets = [];
const add = (slug, kind, title, description, order, content, minutes, sectionMarks) => {
  content.questions = content.questions.map((q, i) => {
    const { id, hi, ...rest } = q;
    return { id: `q${i + 1}`, ...rest };
  });
  content.questions.forEach(check);
  assertUnique(content.questions, slug);
  if (sectionMarks) content.sectionMarks = sectionMarks;
  sets.push({ slug: PREFIX + slug, examSlug: 'aissee', category: 'ENTRANCE', kind, level: LEVEL, title, description, durationMinutes: minutes,
    marksPerQuestion: 2, negativeMarks: 0, displayOrder: order, published: true, reviewedOn: REVIEWED, content });
};

// ---- Mocks, in the bulletin's section order: A Mathematics, B Intelligence, C English, D General Science, E Social Science ----
const mock = (n) => {
  const eng = withPassage(20, `mock ${n} English`);
  add(`mock-${n}`, 'MOCK', `AISSEE Class IX full mock test ${n}`,
    `A full-length paper in the AISSEE-2027 Class IX pattern of the NTA information bulletin: 150 questions, 400 marks, 180 minutes — Mathematics 50 (4 marks each), Intelligence 25, English 25, General Science 25 and Social Science 25 (2 marks each). English only, no negative marking, topics from Appendix III of the bulletin. ${ORIGINAL}`,
    300 + n, { passages: eng.passages, questions: [...take(pool.maths, 50, 'maths'), ...take(pool.intelligence, 25, 'intelligence'), ...eng.questions, ...take(pool.science, 25, 'science'), ...take(pool.social, 25, 'social')] },
    180, { Mathematics: 4 });
};
for (let n = 1; n <= MOCKS; n++) mock(n);

// ---- Subject practice sets (numbered from 2: each subject already has a short quiz 1) ----
const chapters = (qs) => [...new Set(qs.map((q) => q.chapter))].slice(0, 6).join(', ');
const practice = (key, subject, slugPart, order, count, note, marks) => {
  for (let k = 0; k < count; k++) {
    const n = k + 2, qs = take(pool[key], 25, `${subject} practice`);
    add(`${slugPart}-${n}`, 'QUIZ', `AISSEE Class IX ${subject} practice ${n}`,
      `25 questions on ${chapters(qs)} and more, from the AISSEE-2027 Class IX ${subject} topics in Appendix III of the NTA bulletin. ${note} Every answer is explained. ${ORIGINAL}`,
      order + n, { passages: [], questions: qs }, 25, marks);
  }
};
practice('maths', 'Mathematics', 'maths', 310, 3, '4 marks a question in the real test.', { Mathematics: 4 });
practice('intelligence', 'Intelligence', 'intelligence', 320, 2, 'Verbal and figure questions.');
{
  const first = withPassage(20, 'English practice');
  add('english-2', 'QUIZ', 'AISSEE Class IX English practice 2',
    `A reading passage with 5 questions and 20 more on the AISSEE-2027 Class IX English topics in Appendix III of the NTA bulletin. Every answer is explained. ${ORIGINAL}`, 332, first, 25);
  const qs = take(english.singles, 25, 'English practice 3');
  add('english-3', 'QUIZ', 'AISSEE Class IX English practice 3',
    `25 questions on ${chapters(qs)} and more, from the AISSEE-2027 Class IX English topics in Appendix III of the NTA bulletin. Every answer is explained. ${ORIGINAL}`, 333, { passages: [], questions: qs }, 25);
}
practice('science', 'General Science', 'science', 340, 3, 'Class VIII standard.');
practice('social', 'Social Science', 'social', 350, 2, 'History, geography, civics and economics from NCERT Classes 6 to 8.');

// ---- Full mocks 3–5 (6 Dec 2026): what the pools have left, topped up from fresh draws that skip every question used ----
// They also skip every question of the other AISSEE sets in the file (Class VI and the Class IX quizzes numbered 1),
// which the earlier mocks did not check.
const qKey = (q) => (q.figure && q.optionFigures ? figureKey(q) : `${q.prompt}|${[...q.options].sort().join('|')}`);
const made = new Set([...sets.map((s) => s.slug), ...[3, 4, 5].map((n) => `${PREFIX}mock-${n}`)]);
const elsewhere = new Set(data.sets.filter((s) => s.examSlug === 'aissee' && !made.has(s.slug)).flatMap((s) => s.content.questions.map(qKey)));
const fresh = {
  maths: interleave(r, [
    ...repeat(3, (i) => maths9Set(r, 600 + i, seenM, 25)).flat().filter((q) => !NOT_IN_APPENDIX_III.has(q.chapter)),
    ...repeat(2, (i) => aisseeMathsExtra(r, 600 + i, seenX, 25)).flat(),
  ]),
  intelligence: interleave(r, repeat(10, (i) => intelligenceSet(r, 600 + i, seenI, 25, 'x')).flat()
    .filter((q) => !(q.figure && q.optionFigures && pageExamples.has(figureKey(q))))
    .map(({ hi, ...q }) => intelligenceChapter(q))),
};
for (const key of ['maths', 'intelligence']) pool[key] = interleave(r, [...pool[key], ...fresh[key]]);
pool.intelligence = interleave(r, [...pool.intelligence, ...aisseeFamily9More(r)]);
pool.social = interleave(r, [...pool.social, ...aisseeSocial9More(r)]);
for (const key of Object.keys(pool)) pool[key] = pool[key].filter((q) => !elsewhere.has(qKey(q)));
english.singles = english.singles.filter((q) => !elsewhere.has(qKey(q)));
english.passages.push(...aisseePassages9More(r));
for (let n = MOCKS + 1; n <= 5; n++) mock(n);

// ---- Checks ----
const MOCK_SECTIONS = { Mathematics: 50, Intelligence: 25, English: 25, 'General Science': 25, 'Social Science': 25 };
for (const s of sets) {
  for (const q of s.content.questions) {
    if (!q.chapter) throw new Error(`${s.slug}/${q.id}: no chapter`);
    if (q.hi) throw new Error(`${s.slug}/${q.id}: Class IX is English only`);
    if (q.passageId && !s.content.passages.some((p) => p.id === q.passageId)) throw new Error(`${s.slug}/${q.id}: unknown passage`);
  }
  if (s.kind === 'MOCK') {
    const count = {};
    for (const q of s.content.questions) count[q.section] = (count[q.section] ?? 0) + 1;
    if (JSON.stringify(count) !== JSON.stringify(MOCK_SECTIONS)) throw new Error(`${s.slug}: sections ${JSON.stringify(count)}`);
    const marks = s.content.questions.reduce((t, q) => t + (q.section === 'Mathematics' ? 4 : 2), 0);
    if (marks !== 400) throw new Error(`${s.slug}: ${marks} marks`);
  }
}
const prompts = new Map();
for (const s of sets) for (const q of s.content.questions) {
  const k = qKey(q);
  if (prompts.has(k)) throw new Error(`repeated question in ${prompts.get(k)} and ${s.slug}: ${q.prompt.slice(0, 60)}`);
  prompts.set(k, s.slug);
}

const mine = new Set(sets.map((s) => s.slug));
const kept = data.sets.filter((s) => !mine.has(s.slug));
data.sets = [...kept, ...sets];
writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
const byChapter = (key) => Object.entries(sets.flatMap((s) => s.content.questions).filter((q) => q.section === key)
  .reduce((m, q) => ({ ...m, [q.chapter]: (m[q.chapter] ?? 0) + 1 }), {})).length;
console.log(`AISSEE Class IX: ${sets.length} sets, ${sets.reduce((n, s) => n + s.content.questions.length, 0)} questions; chapters used — `
  + Object.keys(MOCK_SECTIONS).map((k) => `${k} ${byChapter(k)}`).join(', '));
for (const s of sets) console.log(`  ${s.slug} ${s.content.questions.length}`);
