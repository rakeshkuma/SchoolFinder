// Builds the JNV Class IX lateral entry full mock tests (jnv-class-9-mock-1 to 3) in the pattern of the NVS Class IX
// prospectus 2027-28 and writes them into practice.json: 100 objective questions, 1 mark each, 2½ hours, no negative
// marking — English 1–15, Hindi 16–30, Mathematics 31–65, General Science 66–100.
// - Mathematics: the RMS Class IX generator (rms/maths9.mjs), kept to the chapters the prospectus lists, skipping every
//   question already in practice.json.
// - English, Hindi and General Science: original rows in language.mjs and science.mjs.
// English medium (Mathematics and General Science in English). Replaces only the sets it makes; the Class IX quiz
// jnv-class-9-maths-science-1 and every other set are not touched.
// Usage: node tools/practice/jnv9/build.mjs backend/src/main/resources/seed/practice.json
import { readFileSync, writeFileSync } from 'node:fs';
import { check, rng } from '../netarhat/core.mjs';
import { maths9Set } from '../rms/maths9.mjs';
import { make } from '../rms/util.mjs';
import { ENGLISH, ENGLISH_EXTRA, ENGLISH_PASSAGES, HINDI, HINDI_PASSAGES } from './language.mjs';
import { SCIENCE } from './science.mjs';

const file = process.argv[2];
if (!file) throw new Error('usage: node build.mjs <path/to/practice.json>');
const data = JSON.parse(readFileSync(file, 'utf8'));
const r = rng(20270410);
const MOCKS = 3;
const PREFIX = 'jnv-class-9-mock-';
const REVIEWED = '2026-12-22';

const qKey = (q) => `${q.prompt}|${[...q.options].sort().join('|')}`;
const others = data.sets.filter((s) => !s.slug.startsWith(PREFIX));
const bank = new Set(others.flatMap((s) => s.content.questions.map(qKey)));

// Mathematics: the prospectus chapters (NCERT Class VIII) only.
const SYLLABUS = new Set([
  'Rational Numbers', 'Squares and Square Roots', 'Cubes and Cube Roots', 'Exponents', 'Direct and Inverse Proportion',
  'Ratio', 'Percentage', 'Profit and Loss', 'SI and CI', 'Algebraic Expressions and Identities', 'Factorisation',
  'Linear Equations', 'Quadrilaterals', 'Polygons', 'Mensuration', 'Area/Volume', 'Volume of Cube/Cuboid',
  'Area of Circle', 'Unit Conversion of Area/Volume', 'Data Handling', 'Pie Chart', 'Probability',
]);
const seen = new Set(bank);
const byChapter = new Map([...SYLLABUS].map((c) => [c, []]));
// Enough sets that every chapter has questions for each mock (the generator cycles through its rules).
for (let setNo = 700; setNo < 760; setNo++) {
  for (const q of maths9Set(r, setNo, seen, 25)) if (SYLLABUS.has(q.chapter)) byChapter.get(q.chapter).push(q);
}
// Each pass gives every mock one question from each chapter in turn, so all three mocks get the same spread.
const perMock = Array.from({ length: MOCKS }, () => []);
for (let pass = 0; perMock.some((p) => p.length < 35); pass++) {
  if (pass > 20) throw new Error(`maths: ran out (${perMock.map((p) => p.length)})`);
  for (const list of byChapter.values()) {
    for (const target of perMock) if (target.length < 35 && list.length) target.push(list.shift());
  }
}
const mathsOrder = perMock.flat();

const row = (section, chapter, [topic, difficulty, prompt, correct, w1, w2, w3, explanation], passageId) =>
  make(r, { section, chapter, topic, difficulty, prompt, correct, wrong: [w1, w2, w3], explanation, passageId });
const passage = (section, p) => ({
  passage: { id: p.id, title: p.title, text: p.text },
  questions: p.questions.map((x) => row(section, section === 'English' ? 'Comprehension' : 'अपठित गद्यांश', x, p.id)),
});
const scienceRows = Object.entries(SCIENCE).flatMap(([chapter, rows]) => rows.map((x) => [chapter, x]));
if (scienceRows.length !== 35 * MOCKS) throw new Error(`science: ${scienceRows.length} rows`);

const sets = [];
for (let n = 1; n <= MOCKS; n++) {
  const k = n - 1;
  const eng = passage('English', ENGLISH_PASSAGES[k]);
  const [xc, ...xr] = ENGLISH_EXTRA[k];
  const english = [...eng.questions, ...Object.entries(ENGLISH).map(([c, rows]) => row('English', c, rows[k])), row('English', xc, xr)];
  const hin = passage('Hindi', HINDI_PASSAGES[k]);
  const hindi = [...hin.questions, ...Object.entries(HINDI).map(([c, rows]) => row('Hindi', c, rows[k]))];
  const mathsPart = mathsOrder.slice(35 * k, 35 * n).map(({ hi, ...q }) => q);
  const science = scienceRows.filter((_, i) => i % MOCKS === k).map(([c, x]) => row('General Science', c, x));
  const parts = { English: english, Hindi: hindi, Mathematics: mathsPart, 'General Science': science };
  const want = { English: 15, Hindi: 15, Mathematics: 35, 'General Science': 35 };
  for (const [s, qs] of Object.entries(parts)) if (qs.length !== want[s]) throw new Error(`mock ${n} ${s}: ${qs.length} questions`);
  const questions = Object.values(parts).flat().map((q, i) => check({ ...q, id: `q${i + 1}` }));
  sets.push({
    slug: `${PREFIX}${n}`, examSlug: 'jnv-class-9', category: 'ENTRANCE', kind: 'MOCK', level: 'Class VIII',
    title: `JNV Class IX lateral entry full mock test ${n}`,
    description: 'A full-length practice paper in the pattern of the NVS Class IX prospectus 2027-28: 100 objective questions,'
      + ' 1 mark each, in 2½ hours — English 1–15, Hindi 16–30, Mathematics 31–65 and General Science 66–100, on the Class VIII'
      + ' syllabus the prospectus lists. No marks are taken off for wrong answers. Mathematics and General Science are in English.'
      + ' Written by SchoolDhundo for practice; these are not official or previous-year questions.',
    durationMinutes: 150, marksPerQuestion: 1, negativeMarks: 0, displayOrder: 20 + n, published: true, reviewedOn: REVIEWED,
    content: { passages: [eng.passage, hin.passage], questions },
  });
}

// ---- Checks: no repeat inside the mocks or against any other set in the file; answer positions spread out ----
const mine = new Map();
for (const s of sets) for (const q of s.content.questions) {
  const key = qKey(q);
  if (bank.has(key)) throw new Error(`${s.slug}/${q.id} is already in the bank: ${q.prompt.slice(0, 70)}`);
  if (mine.has(key)) throw new Error(`${s.slug}/${q.id} repeats ${mine.get(key)}: ${q.prompt.slice(0, 70)}`);
  mine.set(key, `${s.slug}/${q.id}`);
  if (q.passageId && !s.content.passages.some((p) => p.id === q.passageId)) throw new Error(`${s.slug}/${q.id}: unknown passage`);
}
const positions = [0, 0, 0, 0];
for (const s of sets) for (const q of s.content.questions) positions[q.answer]++;

const made = new Set(sets.map((s) => s.slug));
const kept = data.sets.filter((s) => !made.has(s.slug));
const after = kept.findLastIndex((s) => s.examSlug === 'jnv-class-9');
data.sets = [...kept.slice(0, after + 1), ...sets, ...kept.slice(after + 1)];
writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
console.log(`JNV Class IX: ${sets.length} mocks, ${sets.reduce((t, s) => t + s.content.questions.length, 0)} questions; practice.json now has ${data.sets.length} sets`);
console.log(`answer positions A–D: ${positions.join('/')}`);
for (const s of sets) {
  const ch = {};
  for (const q of s.content.questions.filter((x) => x.section === 'Mathematics')) ch[q.chapter] = (ch[q.chapter] ?? 0) + 1;
  console.log(`  ${s.slug}: maths ${JSON.stringify(ch)}`);
}
