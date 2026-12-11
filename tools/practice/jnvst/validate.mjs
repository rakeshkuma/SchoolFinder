// Checks the JNVST question bank in practice.json and prints a report: per-topic unique counts, the difficulty mix
// and any rule a question breaks. Exits with code 1 if anything is wrong, so it can run before every import.
// Usage: node tools/practice/jnvst/validate.mjs backend/src/main/resources/seed/practice.json
import { readFileSync } from 'node:fs';

const MIN_PER_TOPIC = 10;
const SECTIONS = {
  'Mental Ability': ['Pattern completion', 'Number and letter patterns', 'Figure series', 'Geometrical figure completion', 'Mirror image', 'Water image', 'Embedded figure'],
  'Environmental Studies': ['Natural world', 'Human body', 'Science in daily life', 'Social surroundings', 'Reading passage (EVS)'],
  Arithmetic: ['Number system', 'Four operations', 'Factors and multiples', 'Fractions', 'Measurement', 'Simplification', 'Perimeter and area', 'Angles and directions', 'Data handling'],
  Language: ['Reading comprehension'],
};
const SHAPES = new Set(['circle', 'square', 'triangle', 'arrow', 'dot', 'line', 'text']);
const DEVANAGARI = /[ऀ-ॿ]/;

const file = process.argv[2] ?? 'backend/src/main/resources/seed/practice.json';
const sets = JSON.parse(readFileSync(file, 'utf8')).sets.filter((s) => s.examSlug === 'jnvst');
const errors = [];
const fail = (where, msg) => errors.push(`${where}: ${msg}`);

const shapeOk = (s) => SHAPES.has(s.kind) && [s.x, s.y, s.size, s.rotate].every(Number.isFinite)
  && (s.kind === 'text' ? /^[A-Z0-9]{1,3}$/.test(s.text ?? '') : s.text == null);
const figureOk = (f) => f && Array.isArray(f.shapes) && f.shapes.length > 0 && f.shapes.every(shapeOk);

const seen = new Map(); // identity of a question → where it first appeared
const perTopic = {}, difficulty = {};
let total = 0;
for (const set of sets) {
  const passages = new Map((set.content.passages ?? []).map((p) => [p.id, p]));
  for (const p of passages.values()) if (!p.hi || !DEVANAGARI.test(p.hi.text)) fail(`${set.slug}/${p.id}`, 'passage has no Hindi text');
  const ids = new Set();
  for (const q of set.content.questions) {
    const at = `${set.slug}/${q.id}`;
    total++;
    if (ids.has(q.id)) fail(at, 'id repeats in the set');
    ids.add(q.id);
    if (!SECTIONS[q.section]?.includes(q.topic)) fail(at, `topic "${q.topic}" is not an official ${q.section} topic`);
    if (!['EASY', 'MEDIUM', 'HARD'].includes(q.difficulty)) fail(at, `difficulty ${q.difficulty}`);
    if (q.options.length !== 4 || new Set(q.options).size !== 4) fail(at, 'needs four different options');
    if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) fail(at, 'answer index');
    if (!q.prompt?.trim() || !q.explanation?.trim()) fail(at, 'prompt or explanation missing');
    if (!q.hi || q.hi.options?.length !== 4 || new Set(q.hi.options).size !== 4 || !DEVANAGARI.test(q.hi.prompt + q.hi.explanation)) fail(at, 'Hindi version incomplete');
    if (q.passageId && !passages.has(q.passageId)) fail(at, 'unknown passage');
    if (q.figure && !q.figure.every(figureOk)) fail(at, 'bad problem figure');
    if (q.optionFigures && (q.optionFigures.length !== 4 || !q.optionFigures.every(figureOk))) fail(at, 'needs four valid option figures');
    if (q.section === 'Mental Ability' && !q.optionFigures) fail(at, 'Mental Ability questions are answered with figures');
    // A question is the same question if its words, options (in any order), figures and passage are the same.
    const identity = JSON.stringify([q.prompt, [...q.options].sort(), q.figure ?? null,
      (q.optionFigures ?? []).map((f) => JSON.stringify(f.shapes)).sort(), passages.get(q.passageId)?.text ?? null]);
    if (seen.has(identity)) { fail(at, `duplicate of ${seen.get(identity)}`); continue; }
    seen.set(identity, at);
    perTopic[q.topic] = (perTopic[q.topic] ?? 0) + 1;
    difficulty[q.difficulty] = (difficulty[q.difficulty] ?? 0) + 1;
  }
  if (set.kind === 'MOCK') {
    const order = set.content.questions.map((q) => q.section);
    const want = ['Mental Ability', 'Environmental Studies', 'Arithmetic', 'Language'].flatMap((s) => Array(20).fill(s));
    if (JSON.stringify(order) !== JSON.stringify(want)) fail(set.slug, 'a mock needs 20 + 20 + 20 + 20 questions in the official section order');
    if (set.durationMinutes !== 120 || set.marksPerQuestion !== 1.25 || set.negativeMarks !== 0) fail(set.slug, 'a mock is 120 minutes, 1.25 marks a question, no negative marking');
  }
}
for (const [section, topics] of Object.entries(SECTIONS)) for (const t of topics) {
  if ((perTopic[t] ?? 0) < MIN_PER_TOPIC) fail(`${section} › ${t}`, `only ${perTopic[t] ?? 0} unique questions (needs ${MIN_PER_TOPIC})`);
}

const unique = seen.size;
const pct = (n) => `${Math.round((100 * (n ?? 0)) / unique)}%`;
console.log(`${sets.length} JNVST sets, ${total} questions, ${unique} unique`);
console.log(`Difficulty: easy ${difficulty.EASY ?? 0} (${pct(difficulty.EASY)}), medium ${difficulty.MEDIUM ?? 0} (${pct(difficulty.MEDIUM)}), hard ${difficulty.HARD ?? 0} (${pct(difficulty.HARD)})`);
for (const [section, topics] of Object.entries(SECTIONS)) console.log(`  ${section}: ${topics.map((t) => `${t} ${perTopic[t] ?? 0}`).join(', ')}`);
if (errors.length) {
  console.error(`\n${errors.length} problem(s):\n${errors.slice(0, 50).join('\n')}`);
  process.exit(1);
}
console.log('All checks passed.');
