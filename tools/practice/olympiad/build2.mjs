// Builds the second (and later) class-wise Olympiad practice sets, olympiad-class{N}-{subject}-{2..9}, from the
// *2.mjs question files in this folder and writes them into practice.json. It owns only those slugs: every other set,
// including the "-1" sets that build.mjs owns, is left byte-for-byte unchanged (checked before and after writing).
//
// Usage: node tools/practice/olympiad/build2.mjs backend/src/main/resources/seed/practice.json [--import-file out.json]
//
// The checks are the same as build.mjs: import rules, a real explanation, chapter/topic/difficulty, Hindi in Devanagari,
// machine-recomputed answers where a row carries a verify function, and duplicates against every question in
// practice.json (all exams, the "-1" Olympiad sets included) and within this batch. Anything flagged is left out and
// reported, never imported. New sets go live through app.exams.practice-add-missing (see README.md).
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { rng } from '../netarhat/core.mjs';
import { alphaNumQuestion, completeQuestion, embeddedQuestion, mirrorQuestion, patternQuestion, seriesQuestion } from '../jnvst/mat.mjs';
import { MATHS2 } from './maths2.mjs';
import { SCIENCE2 } from './science2.mjs';
import { ENGLISH2 } from './english2.mjs';
import { REASONING2, FIGURES2 } from './reasoning2.mjs';
import { SCIENCE2B } from './science2b.mjs';
import { ENGLISH2B } from './english2b.mjs';
import { REASONING2B } from './reasoning2b.mjs';
import { MATHS2C, SCIENCE2C, ENGLISH2C, REASONING2C, FIGURES2C } from './set2c.mjs';
import { MATHS2D, ENGLISH2D, REASONING2D } from './set2d.mjs';
import { MATHS3 } from './set3.mjs';
import { SCIENCE3, ENGLISH3, REASONING3, FIGURES3 } from './set3b.mjs';
import { SCIENCE3C, ENGLISH3C, REASONING3C } from './set3c.mjs';
import { MATHS3D, SCIENCE3D } from './set3d.mjs';
import { ENGLISH3E, REASONING3E, FIGURES3E } from './set3e.mjs';
import { MATHS3F, SCIENCE3F, ENGLISH3F } from './set3f.mjs';
import { MATHS3G, SCIENCE3G } from './set3g.mjs';
import { ENGLISH3H, REASONING3H, FIGURES3H } from './set3h.mjs';
import { SCIENCE3I, ENGLISH3I, REASONING3I } from './set3i.mjs';

const args = process.argv.slice(2);
const file = args[0];
if (!file) throw new Error('usage: node build2.mjs <path/to/practice.json> [--import-file out.json]');
const importFile = args.includes('--import-file') ? args[args.indexOf('--import-file') + 1] : null;
const here = dirname(fileURLToPath(import.meta.url));

/** The slugs this builder owns: set 2 to 9 of the four main subjects. */
export const OWNED = /^olympiad-class\d{1,2}-(maths|science|english|reasoning)-[2-9]$/;
const REVIEWED = '2026-12-12';
const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
const DIFF = { E: 'EASY', M: 'MEDIUM', H: 'HARD' };
const ORIGINAL = 'Original Olympiad-style practice written by SchoolDhundo. Not taken from SOF, HBCSE or any Olympiad paper, and not official or previous-year questions.';
const r = rng(20261212);

const raw = readFileSync(file, 'utf8');
const data = JSON.parse(raw);
const others = data.sets.filter((s) => !OWNED.test(s.slug));
const othersBefore = JSON.stringify(others);

// --- duplicate detection (same rules as build.mjs) ------------------------------------------------------------------
const STOP = new Set(['the', 'a', 'an', 'of', 'is', 'are', 'in', 'to', 'and', 'what', 'which', 'how', 'many', 'for', 'it', 'its', 'on', 'at', 'by', 'with', 'from', 'this', 'that', 'these', 'be', 'does', 'do', 'there', 'has', 'have']);
const norm = (s) => s.toLowerCase().replace(/[‘’]/g, "'").replace(/[.,;:!?"'()[\]_—–\-/]+/g, ' ').replace(/\s+/g, ' ').trim();
const shape = (s) => norm(s).replace(/\d+/g, '#');
const wordCount = (s) => (s.match(/\p{L}{2,}/gu) ?? []).length;
const words = (s) => new Set(norm(s).split(' ').filter((w) => w && !STOP.has(w)));
const jaccard = (a, b) => { let i = 0; for (const w of a) if (b.has(w)) i++; return i / (a.size + b.size - i || 1); };
const figKey = (q) => (q.figure ? JSON.stringify([q.figure, (q.optionFigures ?? []).map((f) => JSON.stringify(f.shapes)).sort()]) : null);
const bank = [];
const remember = (where, q) => bank.push({ where, prompt: norm(q.prompt), shape: shape(q.prompt), words: words(q.prompt), options: new Set(q.options.map(norm)),
  key: norm(q.options[q.answer]), fig: figKey(q) });
for (const s of others) for (const q of s.content.questions) remember(`${s.slug}/${q.id}`, q);
const existingCount = bank.length;
// The worked examples on the JNVST Mental Ability guide must never be practice questions (MentalAbilityPageTest), so
// their figures count as used. Same key as that test: the problem figures, then the option figures in any order.
const exampleKey = (q) => JSON.stringify([q.figure.map((f) => JSON.stringify(f.shapes)), (q.optionFigures ?? []).map((f) => JSON.stringify(f.shapes)).sort()]);
const EXAMPLES = new Set(JSON.parse(readFileSync(join(here, '../../../backend/src/main/resources/content/jnvst-mental-ability.json'), 'utf8')).examples
  .filter((e) => e.figure && e.optionFigures).map(exampleKey));
if (EXAMPLES.size === 0) throw new Error('no Mental Ability examples found');
const common = (a, b) => [...a].filter((x) => b.has(x)).length;

function duplicateOf(q) {
  const f = figKey(q);
  if (f) return bank.find((b) => b.fig === f)?.where ?? null;
  const p = norm(q.prompt), sh = shape(q.prompt), w = words(q.prompt), o = new Set(q.options.map(norm)), key = norm(q.options[q.answer]);
  const stemWords = wordCount(sh.replace(/#/g, ''));
  const numbers = (sh.match(/#/g) ?? []).length;
  const numbersAreTheQuestion = numbers >= 3 && stemWords < 8;
  const wordyKey = key.length >= 4 && !/^[\d\s.,%₹#]+$/.test(key);
  for (const b of bank) {
    if (b.fig) continue;
    const sameAnswerOrOptions = b.key === key || common(b.options, o) >= 2;
    if (b.prompt === p && (stemWords >= 6 || sameAnswerOrOptions)) return `${b.where} (same question)`;
    if (stemWords >= 5 && !numbersAreTheQuestion && b.shape === sh && sh.includes('#')) return `${b.where} (same question with other numbers)`;
    const j = jaccard(w, b.words);
    if ((stemWords >= 6 && j >= 0.85) || (j >= 0.6 && (b.key === key || common(b.options, o) >= 3)) || (j >= 0.4 && wordyKey && b.key === key)) {
      return `${b.where} (${Math.round(j * 100)}% word overlap, similar answer)`;
    }
  }
  return null;
}

// --- checks (same as build.mjs) -------------------------------------------------------------------------------------
const DEVANAGARI = /[ऀ-ॿ]/;
const GENERIC = /^(option|answer)\s*[a-d]?\s*(is)?\s*(the)?\s*(correct|right)/i;
function check(q, where) {
  const fail = (m) => { throw new Error(`${where}: ${m}`); };
  if (q.options.length !== 4) fail('needs exactly 4 options');
  if (new Set(q.options.map((o) => o.trim().toLowerCase())).size !== 4) fail(`repeats an option: ${q.options}`);
  if (q.answer < 0 || q.answer > 3) fail('answer index');
  if (!q.prompt || q.prompt.length > 1000) fail('prompt length');
  if (!q.explanation || q.explanation.length < 25 || q.explanation.length > 1000 || GENERIC.test(q.explanation)) fail('explanation must explain, in 25–1000 characters');
  if (q.options.some((o) => !o.trim() || o.length > 300)) fail('option text');
  if (!q.topic || q.topic.length > 80 || !q.chapter || q.chapter.length > 80 || q.section.length > 60) fail('topic / chapter / section');
  if (!['EASY', 'MEDIUM', 'HARD'].includes(q.difficulty)) fail('difficulty');
  if (q.hi) {
    if (q.hi.options.length !== 4 || new Set(q.hi.options.map((o) => o.trim())).size !== 4) fail('Hindi options must be 4 and distinct');
    const hasWords = /[a-z]{4,}/.test(q.prompt);
    if ((hasWords && !DEVANAGARI.test(q.hi.prompt)) || !DEVANAGARI.test(q.hi.explanation)) fail('Hindi text is not in Hindi');
    if (q.hi.prompt.length > 1000 || q.hi.explanation.length > 1000 || q.hi.options.some((o) => o.length > 300)) fail('Hindi lengths');
  }
}

// --- building questions ---------------------------------------------------------------------------------------------
const stats = { verified: 0, rejected: [], figures: 0 };
function positions(count) {
  const out = [];
  while (out.length < count) {
    const block = [0, 1, 2, 3];
    for (let i = 3; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [block[i], block[j]] = [block[j], block[i]]; }
    out.push(...block);
  }
  return out.slice(0, count);
}
const move = (list, to) => { const out = [...list]; const [first] = out.splice(0, 1); out.splice(to, 0, first); return out; };

/** A row (correct option first) as a question with its answer moved to `to`. English rows have no Hindi. */
function fromRow(row, section, to, where, english = false) {
  const [chapter, topic, d, prompt, options, explanation, ...rest] = row;
  let hi = null, verify = null;
  if (english) verify = rest[0];
  else { const [hiPrompt, hiOptions, hiWhy, v] = rest; hi = { prompt: hiPrompt, options: hiOptions ?? options, explanation: hiWhy }; verify = v; }
  if (!DIFF[d]) throw new Error(`${where}: difficulty "${d}"`);
  if (typeof verify === 'function') {
    const got = String(verify());
    if (got !== options[0]) throw new Error(`${where}: computed answer "${got}" does not match the keyed answer "${options[0]}"`);
    stats.verified++;
  }
  const q = { section, chapter, topic, difficulty: DIFF[d], prompt, options: move(options, to), answer: to, explanation };
  if (hi) q.hi = { prompt: hi.prompt, options: move(hi.options, to), explanation: hi.explanation };
  return q;
}

const FIG_MAKERS = { series: seriesQuestion, mirror: mirrorQuestion, water: (x) => mirrorQuestion(x, true), pattern: patternQuestion,
  complete: completeQuestion, embedded: embeddedQuestion, alnum: alphaNumQuestion };
const FIG_CHAPTER = { 'Figure series': 'Figure patterns', 'Pattern completion': 'Figure patterns', 'Geometrical figure completion': 'Figure patterns',
  'Mirror image': 'Mirror and water images', 'Water image': 'Mirror and water images', 'Embedded figure': 'Embedded figures',
  'Number and letter patterns': 'Number and letter patterns' };
function figureQuestion(kind, where) {
  for (let tries = 0; tries < 80; tries++) {
    const g = FIG_MAKERS[kind](r);
    const q = { section: 'Logical Reasoning', chapter: FIG_CHAPTER[g.topic] ?? 'Figure patterns', topic: g.topic, difficulty: g.difficulty, prompt: g.prompt, options: g.options,
      answer: g.answer, explanation: g.explanation, figure: g.figure, figureAsksNext: g.figureAsksNext, optionFigures: g.optionFigures, hi: g.hi };
    if (!duplicateOf(q) && !EXAMPLES.has(exampleKey(q))) { stats.figures++; return q; }
  }
  throw new Error(`${where}: could not make a new ${kind} figure question`);
}

function accept(list, q, where) {
  check(q, where);
  const dup = duplicateOf(q);
  if (dup) { stats.rejected.push({ where, prompt: q.prompt, duplicateOf: dup }); return; }
  remember(where, q);
  list.push({ id: `q${list.length + 1}`, ...q });
}

const sets = [];
const lower = (s) => s.charAt(0).toLowerCase() + s.slice(1);
const listOf = (items) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`);
function addSet(set, n, subject, title, about, order, questions) {
  if (questions.length === 0) return;
  const slug = `olympiad-class${n}-${subject}-${set}`;
  if (!OWNED.test(slug) || slug.length > 80) throw new Error(`${slug}: not a slug this builder owns`);
  const chapters = [...new Set(questions.map((q) => q.chapter))];
  const hindi = questions.every((q) => q.hi);
  const hots = questions.filter((q) => q.difficulty === 'HARD').length;
  const description = `Set ${set}: ${questions.length} more questions for Class ${ROMAN[n]} on ${listOf(chapters.map(lower))}${hots ? `, including ${hots} higher-order thinking question${hots === 1 ? '' : 's'}` : ''}. ${about}${hindi ? ' In English and Hindi.' : ''} Every answer is explained. ${ORIGINAL}`;
  if (description.length > 1000) throw new Error(`${slug}: description too long (${description.length})`);
  sets.push({ slug, examSlug: null, category: 'OLYMPIAD', kind: 'QUIZ', level: `Class ${ROMAN[n]}`, title, description, durationMinutes: null,
    marksPerQuestion: 1, negativeMarks: 0, displayOrder: 600 + n * 10 + order, published: true, reviewedOn: REVIEWED, content: { passages: [], questions } });
}

const classesOf = (...maps) => [...new Set(maps.flatMap((m) => Object.keys(m).map(Number)))].sort((a, b) => a - b);
const rowsOf = (n, ...maps) => maps.flatMap((m) => m[n] ?? []);

/**
 * Builds one batch: for each class, a maths, science, English and reasoning set numbered `set`. Display order within a
 * class: set 2 uses 1, 3, 4, 5 and set 3 uses 6, 7, 8, 9 (set 1 keeps its own, lower numbers).
 */
function buildBatch(set, classes, src, orders) {
  for (const n of classes) {
    const R = ROMAN[n];
    const subject = (rows, section, key, english = false) => {
      const pos = positions(rows.length);
      const out = [];
      rows.forEach((row, i) => { const where = `set ${set} class ${n} ${key} ${i + 1}`; accept(out, fromRow(row, section, pos[i], where, english), where); });
      return out;
    };
    addSet(set, n, 'maths', `Olympiad Mathematics practice: Class ${R} (Set ${set})`, 'Mathematical reasoning and everyday mathematics in the style of school Olympiads.', orders[0],
      subject(rowsOf(n, ...src.maths), 'Mathematics', 'maths'));
    addSet(set, n, 'science', `Olympiad Science practice: Class ${R} (Set ${set})`, 'Concepts and everyday science, with reasoning-based questions.', orders[1],
      subject(rowsOf(n, ...src.science), 'Science', 'science'));
    addSet(set, n, 'english', `Olympiad English practice: Class ${R} (Set ${set})`, 'Word and structure knowledge and spoken and written expression. English only, because these questions test English itself.', orders[2],
      subject(rowsOf(n, ...src.english), 'English', 'english', true));
    const out = subject(rowsOf(n, ...src.reasoning), 'Logical Reasoning', 'reasoning');
    for (const kind of src.figures.map((f) => f[n]).find(Boolean) ?? []) {
      const where = `set ${set} class ${n} reasoning figure ${kind}`;
      const q = figureQuestion(kind, where);
      check(q, where);
      remember(where, q);
      out.push({ id: `q${out.length + 1}`, ...q });
    }
    addSet(set, n, 'reasoning', `Logical Reasoning practice: Class ${R} (Set ${set})`, 'Verbal and non-verbal reasoning as tested in the Logical Reasoning section of school Olympiads.', orders[3], out);
  }
}

// Deployed sets must come out byte-identical: the live database never changes a set once it holds it. Batches therefore
// run in the order they were first deployed, on one random stream and one growing duplicate bank, and a new batch only
// ever goes after the last one:
//   1. set 2, Classes III–VIII (d95c9d5);
//   2. set 2, Classes I, II, IX, X (set2c.mjs + set2d.mjs, 1ce6f30);
//   3. set 3, Classes III–V (set3.mjs + set3b.mjs, topped up by set3c.mjs; 53017fd);
//   4. set 3, Classes VI–VIII (set3d.mjs + set3e.mjs, topped up by set3f.mjs; 0a431cb);
//   5. set 3, Classes I, II, IX, X (set3g.mjs + set3h.mjs, topped up by set3i.mjs).
const FIRST = classesOf(MATHS2, SCIENCE2, ENGLISH2, REASONING2);
const LATER = classesOf(MATHS2C, SCIENCE2C, ENGLISH2C, REASONING2C);
if (LATER.some((n) => FIRST.includes(n))) throw new Error('set2c.mjs repeats a class that the first batch already builds');
const SET2 = { maths: [MATHS2, MATHS2C, MATHS2D], science: [SCIENCE2, SCIENCE2B, SCIENCE2C], english: [ENGLISH2, ENGLISH2B, ENGLISH2C, ENGLISH2D],
  reasoning: [REASONING2, REASONING2B, REASONING2C, REASONING2D], figures: [FIGURES2, FIGURES2C] };
buildBatch(2, FIRST, SET2, [1, 3, 4, 5]);
buildBatch(2, LATER, SET2, [1, 3, 4, 5]);
buildBatch(3, classesOf(MATHS3, SCIENCE3, ENGLISH3, REASONING3),
  { maths: [MATHS3], science: [SCIENCE3, SCIENCE3C], english: [ENGLISH3, ENGLISH3C], reasoning: [REASONING3, REASONING3C], figures: [FIGURES3] }, [6, 7, 8, 9]);
buildBatch(3, classesOf(MATHS3D, SCIENCE3D, ENGLISH3E, REASONING3E),
  { maths: [MATHS3D, MATHS3F], science: [SCIENCE3D, SCIENCE3F], english: [ENGLISH3E, ENGLISH3F], reasoning: [REASONING3E], figures: [FIGURES3E] }, [6, 7, 8, 9]);
buildBatch(3, classesOf(MATHS3G, SCIENCE3G, ENGLISH3H, REASONING3H),
  { maths: [MATHS3G], science: [SCIENCE3G, SCIENCE3I], english: [ENGLISH3H, ENGLISH3I], reasoning: [REASONING3H, REASONING3I], figures: [FIGURES3H] }, [6, 7, 8, 9]);
const CLASSES = [...new Set(sets.map((s) => ROMAN.indexOf(s.level.replace('Class ', ''))))];

// --- write ----------------------------------------------------------------------------------------------------------
for (const s of sets) {
  const ids = new Set();
  for (const q of s.content.questions) {
    if (ids.has(q.id)) throw new Error(`${s.slug}: duplicate id ${q.id}`);
    ids.add(q.id);
  }
}
if (JSON.stringify(data.sets.filter((s) => !OWNED.test(s.slug))) !== othersBefore) throw new Error('another set changed');
const before = data.sets.filter((s) => OWNED.test(s.slug)).map((s) => s.slug);
data.sets = [...others, ...sets];
// The first start-up on an empty database imports the whole file at once; one import holds at most 500 sets.
if (data.sets.length > 500) throw new Error(`practice.json would hold ${data.sets.length} sets; one import accepts at most 500`);
writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
if (JSON.stringify(JSON.parse(readFileSync(file, 'utf8')).sets.filter((s) => !OWNED.test(s.slug))) !== othersBefore) throw new Error('other sets were altered on write');
if (importFile) writeFileSync(importFile, JSON.stringify({ sets }, null, 2) + '\n');

// --- report ---------------------------------------------------------------------------------------------------------
const all = sets.flatMap((s) => s.content.questions.map((q) => ({ ...q, n: ROMAN.indexOf(s.level.replace('Class ', '')) })));
const tally = (key) => all.reduce((m, q) => ({ ...m, [key(q)]: (m[key(q)] ?? 0) + 1 }), {});
const answers = tally((q) => 'ABCD'[q.answer]);
const md = [
  '# Olympiad question bank, sets 2 and later: build report',
  '',
  `Generated by \`node tools/practice/olympiad/build2.mjs\`. Reviewed on ${REVIEWED}.`,
  '',
  `- New questions: **${all.length}** in **${sets.length}** sets (Classes ${[...CLASSES].sort((a, b) => a - b).map((c) => ROMAN[c]).join(', ')}); ${all.filter((q) => q.hi).length} also in Hindi.`,
  `- Answers recomputed by machine: ${stats.verified}; figure questions generated from rules: ${stats.figures}; the rest checked by hand.`,
  `- Compared against ${existingCount} questions already in practice.json; left out as duplicates: ${stats.rejected.length}.`,
  `- Correct answers by position: ${Object.entries(answers).sort().map(([k, v]) => `${k} ${v}`).join(', ')}.`,
  '',
  '## By class and subject',
  '',
  '| Class | Mathematics | Science | English | Logical Reasoning | Total |',
  '|---|---:|---:|---:|---:|---:|',
  ...[...CLASSES].sort((a, b) => a - b).map((n) => {
    const of = (pred) => all.filter((q) => q.n === n && pred(q)).length;
    return `| ${ROMAN[n]} | ${of((q) => q.section === 'Mathematics')} | ${of((q) => q.section === 'Science')} | ${of((q) => q.section === 'English')} | ${of((q) => q.section === 'Logical Reasoning')} | ${of(() => true)} |`;
  }),
  '',
  '## By difficulty',
  '',
  ...Object.entries(tally((q) => q.difficulty)).map(([k, v]) => `- ${k}: ${v}`),
  '',
  '## Sets',
  '',
  '| Slug | Title | Questions | Hindi |',
  '|---|---|---:|---|',
  ...sets.map((s) => `| \`${s.slug}\` | ${s.title} | ${s.content.questions.length} | ${s.content.questions.every((q) => q.hi) ? 'yes' : 'no'} |`),
  '',
  '## Left out as possible duplicates',
  '',
  ...(stats.rejected.length ? stats.rejected.map((x) => `- ${x.where}: "${x.prompt}" — repeats ${x.duplicateOf}`) : ['None.']),
  '',
];
writeFileSync(join(here, 'REPORT2.md'), md.join('\n'));
console.log(`${sets.length} Olympiad sets (set 2 and later), ${all.length} questions; ${stats.verified} answers machine-checked; ${stats.figures} figures; ${stats.rejected.length} left out as duplicates; practice.json now has ${data.sets.length} sets.`);
console.log(`slugs: ${sets.map((s) => s.slug).join(',')}`);
for (const x of stats.rejected) console.log(`  duplicate: ${x.where}: ${x.prompt.slice(0, 90)} — ${x.duplicateOf}`);
const gone = before.filter((slug) => !sets.some((s) => s.slug === slug));
if (gone.length) console.log(`No longer built (unpublish on a live server): ${gone.join(', ')}`);
