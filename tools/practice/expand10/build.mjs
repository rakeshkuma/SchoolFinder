// Brings RMS CET (Class VI and IX) and AISSEE (Class VI and IX) to 10 full mock tests and 10 practice sets per subject
// in every class. Every set that existed before (the "baseline" below) is left exactly as it is, so attempts, results
// and question ids stay valid; this builder only adds the missing numbers and, when run again, rebuilds those same
// sets the same way (seeded), so it is idempotent.
//
// Questions: Mathematics and Intelligence come from the existing generators, seeded with every question already in
// the class so none repeats. English, Hindi, GK, Science and Social Science come from the new banks in this folder,
// plus questions the other exam already has at the same level (RMS ↔ AISSEE share banks, as build9.mjs already did).
// No question appears twice within one exam and class (exact repeat, same text after normalising, or the same word
// asked with the same answer).
//
// Usage: node tools/practice/expand10/build.mjs backend/src/main/resources/seed/practice.json
import { readFileSync, writeFileSync } from 'node:fs';
import { check, rng } from '../netarhat/core.mjs';
import { intelligenceSet } from '../aissee/intelligence.mjs';
import { mathsSet } from '../aissee/maths.mjs';
import { aisseeMathsExtra } from '../aissee/maths9extra.mjs';
import { intelligenceChapter } from '../aissee/class9.mjs';
import { mapAisseeMaths, maths6Set } from '../rms/maths6.mjs';
import { maths9Set } from '../rms/maths9.mjs';
import { mapAisseeIntelligence, reasoningSet } from '../rms/reasoning6.mjs';
import { interleave } from '../rms/util.mjs';
import { englishV, EN_V } from './english5.mjs';
import { englishVIII, EN_VIII } from './english8.mjs';
import { hindiBank, HINDI, AISSEE_TO_RMS, RMS_TO_AISSEE } from './hindi.mjs';
import { gkV } from './gk5.mjs';
import { scienceVIII } from './science8.mjs';
import { socialVIII } from './social8.mjs';
import { passagesEnV, passagesEnVIII, passagesHi } from './passages.mjs';

const file = process.argv[2];
if (!file) throw new Error('usage: node build.mjs <path/to/practice.json>');
const data = JSON.parse(readFileSync(file, 'utf8'));
const REVIEWED = '2026-12-08';
const TARGET = 10;
const r = rng(20261208);

// The highest number each subject had before this builder (the sets it must never touch).
const BASE = {
  'rms-cet-class6-': { mock: 4, english: 4, intelligence: 5, mathematics: 5, 'general-knowledge': 5 },
  'rms-cet-class9-': { mock: 4, english: 2, hindi: 3, 'social-science': 3, mathematics: 4, science: 4 },
  'aissee-class6-': { mock: 5, maths: 4, intelligence: 3, gk: 2, english: 2, hindi: 2 },
  'aissee-class9-': { mock: 5, maths: 4, english: 3, science: 4, social: 3, intelligence: 3 },
};
const parse = (slug) => {
  for (const prefix of Object.keys(BASE)) {
    if (!slug.startsWith(prefix)) continue;
    const m = slug.slice(prefix.length).match(/^(.*)-(\d+)$/);
    if (m && BASE[prefix][m[1]] !== undefined) return { prefix, subject: m[1], n: Number(m[2]) };
  }
  return null;
};
const isNew = (slug) => { const p = parse(slug); return p !== null && p.n > BASE[p.prefix][p.subject]; };
const baseline = data.sets.filter((s) => !isNew(s.slug));
for (const [prefix, subjects] of Object.entries(BASE)) {
  for (const [subject, max] of Object.entries(subjects)) {
    for (let n = 1; n <= max; n++) {
      if (!baseline.some((s) => s.slug === `${prefix}${subject}-${n}`)) throw new Error(`baseline set missing: ${prefix}${subject}-${n}`);
    }
  }
}
const setsOf = (prefix) => baseline.filter((s) => s.slug.startsWith(prefix));
const template = (prefix, subject) => baseline.find((s) => s.slug === `${prefix}${subject}-${BASE[prefix][subject]}`);

// ---- Keys for repeats ----
const exact = (q) => (q.figure || q.optionFigures ? `F${JSON.stringify([q.figure, q.optionFigures])}` : `${q.prompt}|${[...q.options].sort().join('|')}`);
const norm = (s) => String(s).toLowerCase().normalize('NFC').replace(/[^\p{L}\p{N}]+/gu, '');
const loose = (q) => (q.figure || q.optionFigures ? exact(q) : `${norm(q.prompt)}|${q.options.map(norm).sort().join('|')}`);
const genKey = (q) => (q.figure && q.optionFigures ? JSON.stringify([q.figure, q.optionFigures.map((x) => JSON.stringify(x.shapes)).sort()]) : `${q.prompt}|${[...q.options].sort().join('|')}`);
// The JNVST Mental Ability page's worked examples must never be bank questions (MentalAbilityPageTest).
const figureKey = (q) => JSON.stringify([q.figure.map((f) => f.shapes), q.optionFigures.map((f) => JSON.stringify(f.shapes)).sort()]);
const pageExamples = new Set(JSON.parse(readFileSync(new URL('../../../backend/src/main/resources/content/jnvst-mental-ability.json', import.meta.url), 'utf8'))
  .examples.map(figureKey));
const notPageExample = (q) => !(q.figure && q.optionFigures && pageExamples.has(figureKey(q)));

const words = (s) => new Set(String(s).toLowerCase().normalize('NFC').split(/[^\p{L}\p{M}]+/u).filter((w) => w.length > 2));
const digits = (s) => (String(s).match(/\d+/g) ?? []).join(',');
const jaccard = (a, b) => { let i = 0; for (const x of a) if (b.has(x)) i++; return i / (a.size + b.size - i || 1); };
/** What a class already has, to keep new questions from repeating it. */
class Used {
  constructor(questions) {
    this.exact = new Set(); this.loose = new Set(); this.prompts = []; this.similar = []; this.passages = new Set();
    questions.forEach((q) => this.add(q));
  }
  add(q) {
    this.exact.add(exact(q)); this.loose.add(loose(q));
    this.prompts.push({ p: ` ${String(q.prompt).toLowerCase()} `, o: new Set(q.options.map(norm)), c: norm(q.options[q.answer]) });
    this.similar.push({ t: words(q.prompt), n: digits(q.prompt), c: norm(q.options[q.answer]) });
  }
  /** True when q (or the same word asked with the same answer) is already in the class. */
  has(q) {
    if (this.exact.has(exact(q)) || this.loose.has(loose(q))) return true;
    // The same question reworded: same answer, same numbers in the prompt, mostly the same words.
    if (!q.figure) {
      const t = words(q.prompt), n = digits(q.prompt), c = norm(q.options[q.answer]);
      if (t.size >= 2 && this.similar.some((x) => x.c === c && x.n === n && jaccard(t, x.t) >= 0.6)) return true;
    }
    if (!q.fact) return false;
    const f = String(q.fact).toLowerCase(), c = norm(q.options[q.answer]);
    const re = new RegExp(`[^\\p{L}]${f.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[^\\p{L}]`, 'u');
    return this.prompts.some((x) => x.o.has(c) && re.test(x.p));
  }
}

// ---- Exam-class definitions ----
const strip = ({ k, rms, aissee, fact, lv, chapter, topic, hi, ...q }) => ({ ...q, chapter, topic, hi });
const asRms6 = (section, chapter, topic) => (q) => ({ ...strip(q), section, chapter, topic: topic ?? q.topic ?? chapter });
const fail = (m) => { throw new Error(m); };

/** Language-section passages of the baseline sets, with their questions. */
const passagesIn = (sets, section) => {
  const out = [];
  for (const s of sets) for (const p of s.content.passages ?? []) {
    const qs = s.content.questions.filter((q) => q.passageId === p.id && q.section === section);
    if (qs.length && !out.some((x) => x.passage.text === p.text)) out.push({ passage: p, questions: qs });
  }
  return out;
};
const singlesIn = (sets, section) => sets.flatMap((s) => s.content.questions).filter((q) => q.section === section && !q.passageId);

const R6 = 'rms-cet-class6-', R9 = 'rms-cet-class9-', A6 = 'aissee-class6-', A9 = 'aissee-class9-';
const used = Object.fromEntries([R6, R9, A6, A9].map((p) => [p, new Used(setsOf(p).flatMap((s) => s.content.questions))]));
const usedPassages = Object.fromEntries([R6, R9, A6, A9].map((p) => [p, new Set(setsOf(p).flatMap((s) => (s.content.passages ?? []).map((x) => x.text)))]));

/** Filters a candidate list against what the class has and against itself, then spreads it by chapter. */
const pool = (prefix, list, label) => {
  const u = used[prefix], local = new Used([]), out = [];
  for (const q of list) {
    if (u.has(q) || local.has(q)) continue;
    local.add(q);
    out.push(q);
  }
  const spread = interleave(r, out);
  spread.label = label;
  return spread;
};
const take = (list, n) => (list.length < n ? fail(`${list.label}: only ${list.length} of ${n} questions left`) : list.splice(0, n));

// Generators: seeded with the class's existing questions so no question repeats.
const generate = (prefix, n, make) => {
  const seen = new Set(setsOf(prefix).flatMap((s) => s.content.questions).map(genKey));
  const out = [];
  for (let i = 0; out.length < n; i++) {
    if (i > 400) fail(`${prefix}: generators ran out at ${out.length} of ${n}`);
    out.push(...make(seen, 700 + i).filter(notPageExample));
  }
  return out;
};
const decimals3 = (q) => q.options.some((o) => /\.\d{3,}/.test(o));

// Bank material, built once (seeded).
const BANK = {
  enV: englishV(r), enVIII: englishVIII(r), hindi: hindiBank(r), gk: gkV(r), sci: scienceVIII(r), soc: socialVIII(r),
  pEnV: passagesEnV(r), pEnVIII: passagesEnVIII(r), pHi: passagesHi(r),
};

// ---- RMS Class VI ----
const missing = (prefix, subject) => TARGET - BASE[prefix][subject];

const rms6 = (() => {
  const a6 = setsOf(A6);
  const enChapter = Object.fromEntries(Object.entries(EN_V).filter(([, [rc, at]]) => rc && at).map(([, [rc, at]]) => [at, rc]));
  delete enChapter['Parts of speech'];
  const english = pool(R6, [
    ...BANK.enV.filter((q) => EN_V[q.k]?.[0]).map((q) => asRms6('English', EN_V[q.k][0], EN_V[q.k][2])(q)).map(({ hi, ...x }) => x),
    ...singlesIn(a6, 'Language (English)').filter((q) => enChapter[q.topic]).map(({ hi, ...q }) => ({ ...q, section: 'English', chapter: enChapter[q.topic] })),
  ], 'RMS VI English');
  const gkMap = { 'National symbols': 'National Symbols', 'India at a glance': 'Discover India', 'Art and culture': 'Literature, Art and Music',
    Awards: 'Indian Literary and Cultural Awards', Personalities: 'Discover India', 'Indian defence': 'Our Defence Forces', Sports: 'Sports and Games',
    Organisations: 'International Organisations', 'Solar system and earth': 'Shape of Earth and Gravitation', Mountains: 'Mountain Terrain',
    'Water cycle': 'Water Cycle', Energy: 'Fossil Fuels', 'Climate and natural calamities': 'Natural Calamities', 'Water in daily life': 'Water Experiments',
    'Digestion and food preservation': 'Taste and Digestion', Farming: 'Life of Farmers', 'Tribal communities and forests': 'Tribal Communities and Forest Produce',
    'Scientific devices': 'Scientific Devices', 'Water pollution and diseases': 'Water Pollution and Microbial Diseases', 'Humans, plants and animals': 'Animals and Humans' };
  const gk = pool(R6, [
    ...BANK.gk.filter((q) => q.rms).map((q) => ({ ...strip(q), section: 'General Knowledge', chapter: q.rms, topic: q.topic ?? q.rms })),
    ...singlesIn(a6, 'General Knowledge').map((q) => ({ ...q, chapter: gkMap[q.topic] ?? fail(`no RMS chapter for ${q.topic}`) })),
  ], 'RMS VI GK');
  const mocks = missing(R6, 'mock'), quizzes = (s) => missing(R6, s);
  const intelligence = pool(R6, generate(R6, Math.ceil((mocks * 50 + quizzes('intelligence') * 25) * 1.2), (seen, n) => [
    ...intelligenceSet(r, n, seen, 25, 'x').map(mapAisseeIntelligence), ...reasoningSet(r, n, seen, 25)]), 'RMS VI Intelligence');
  const maths = pool(R6, generate(R6, Math.ceil((mocks * 50 + quizzes('mathematics') * 25) * 1.2), (seen, n) => [
    ...mathsSet(r, n, seen, 25, 'x').filter((q) => !decimals3(q)).map(mapAisseeMaths), ...maths6Set(r, n, seen, 25)]), 'RMS VI Mathematics');
  const passages = [
    ...BANK.pEnV.map((p) => ({ passage: p.passage, questions: p.questions.map((q) => ({ ...q, section: 'English', chapter: 'Comprehension Passages', topic: 'Reading comprehension' })) })),
    ...passagesIn(a6, 'Language (English)').map((p) => ({ passage: p.passage, questions: p.questions.map(({ hi, ...q }) => ({ ...q, section: 'English', chapter: 'Comprehension Passages', topic: 'Reading comprehension' })) })),
  ].filter((p) => !usedPassages[R6].has(p.passage.text));
  return { english, gk, intelligence, maths, passages };
})();

// ---- RMS Class IX ----
const rms9 = (() => {
  const a9 = setsOf(A9), a6 = setsOf(A6);
  const chapters = (section) => new Set(singlesIn(setsOf(R9), section).map((q) => q.chapter));
  const sciCh = chapters('Science'), socCh = chapters('Social Science');
  const enCh = new Set(Object.values(EN_VIII));
  const english = pool(R9, [
    ...BANK.enVIII.map((q) => ({ ...strip(q), section: 'English', chapter: EN_VIII[q.k] ?? fail(`no chapter for ${q.k}`), topic: q.topic ?? EN_VIII[q.k], hi: undefined })),
    ...singlesIn(a9, 'English').filter((q) => enCh.has(q.chapter)),
  ], 'RMS IX English');
  const hiCh = AISSEE_TO_RMS;
  const hindi = pool(R9, [
    ...BANK.hindi.filter((q) => HINDI[q.k]?.[0]).map((q) => ({ ...strip(q), section: 'Hindi', chapter: HINDI[q.k][0], topic: q.topic ?? HINDI[q.k][0], hi: undefined })),
    ...singlesIn(a6, 'Language (Hindi)').filter((q) => hiCh[q.topic]).map(({ hi, ...q }) => ({ ...q, section: 'Hindi', chapter: hiCh[q.topic] })),
  ], 'RMS IX Hindi');
  const science = pool(R9, [
    ...BANK.sci.filter((q) => sciCh.has(q.chapter)).map((q) => ({ ...strip(q), section: 'Science', topic: q.topic ?? q.chapter, hi: undefined })),
    ...singlesIn(a9, 'General Science').filter((q) => sciCh.has(q.chapter)).map((q) => ({ ...q, section: 'Science' })),
  ], 'RMS IX Science');
  const social = pool(R9, [
    ...BANK.soc.filter((q) => socCh.has(q.chapter)).map((q) => ({ ...strip(q), section: 'Social Science', topic: q.topic ?? q.chapter, hi: undefined })),
    ...singlesIn(a9, 'Social Science').filter((q) => socCh.has(q.chapter)),
  ], 'RMS IX Social Science');
  const mocks = missing(R9, 'mock');
  const maths = pool(R9, generate(R9, Math.ceil((mocks * 50 + missing(R9, 'mathematics') * 25) * 1.2), (seen, n) => maths9Set(r, n, seen, 25)), 'RMS IX Mathematics');
  const passages = [
    ...BANK.pEnVIII.map((p) => ({ passage: p.passage, questions: p.questions.map((q) => ({ ...q, section: 'English', chapter: 'Comprehension Passages', topic: 'Reading comprehension' })) })),
    ...passagesIn(a9, 'English').map((p) => ({ passage: p.passage, questions: p.questions.map((q) => ({ ...q, chapter: 'Comprehension Passages' })) })),
  ].filter((p) => !usedPassages[R9].has(p.passage.text));
  return { english, hindi, social, science, maths, passages };
})();

// ---- AISSEE Class VI ----
const aissee6 = (() => {
  const r6 = setsOf(R6), r9 = setsOf(R9);
  const enTopic = Object.fromEntries(Object.values(EN_V).filter(([rc, at]) => rc && at).map(([rc, at]) => [rc, at]));
  enTopic['Affirmative/Interrogative'] = 'Types of sentences';
  const english = pool(A6, [
    ...BANK.enV.filter((q) => EN_V[q.k]?.[1]).map(({ hi, ...q }) => ({ ...strip(q), section: 'Language (English)', chapter: undefined, topic: EN_V[q.k][1], hi: undefined })),
    ...singlesIn(r6, 'English').filter((q) => enTopic[q.chapter]).map(({ chapter, hi, ...q }) => ({ ...q, section: 'Language (English)', topic: enTopic[chapter] })),
  ], 'AISSEE VI English');
  const hiTopic = RMS_TO_AISSEE;
  const hindiQ = (q) => ({ ...q, hi: { prompt: q.prompt, options: q.options, explanation: q.explanation } });
  const hindi = pool(A6, [
    ...BANK.hindi.filter((q) => HINDI[q.k]?.[1] && q.lv === 5).map((q) => hindiQ({ ...strip(q), section: 'Language (Hindi)', chapter: undefined, topic: HINDI[q.k][1], hi: undefined })),
    ...singlesIn(r9, 'Hindi').filter((q) => hiTopic[q.chapter] && q.difficulty !== 'HARD')
      .map(({ chapter, ...q }) => hindiQ({ ...q, section: 'Language (Hindi)', topic: hiTopic[chapter] })),
  ], 'AISSEE VI Hindi');
  const gkMap = { States: 'India at a glance', 'Historical Monuments': 'Art and culture', 'Cooking and Preserving': 'Digestion and food preservation',
    'Important Dates': 'India at a glance', 'Life of Farmers': 'Farming', 'Shape of Earth and Gravitation': 'Solar system and earth',
    'International Organisations': 'Organisations', 'Atomic Power Stations in India': 'Energy', 'Fossil Fuels': 'Energy', 'National Symbols': 'National symbols',
    'Natural Calamities': 'Climate and natural calamities', 'Mapping the World': 'Solar system and earth', 'Water Cycle': 'Water cycle', 'Mountain Terrain': 'Mountains',
    'Books and Authors': 'Art and culture', 'Taste and Digestion': 'Digestion and food preservation', Nature: 'Humans, plants and animals',
    'Animals and Humans': 'Humans, plants and animals', 'Super Senses': 'Humans, plants and animals', 'Functions of Body Parts': 'Humans, plants and animals',
    'Scientific World': 'Personalities', 'Germination and Seed Dispersal': 'Humans, plants and animals', 'Sports and Games': 'Sports',
    'Water Experiments': 'Water in daily life', 'Indian Literary and Cultural Awards': 'Awards', 'Discover India': 'India at a glance',
    'Literature, Art and Music': 'Art and culture', 'Food, Culture and Languages': 'Art and culture', UTs: 'India at a glance', 'Scientific Devices': 'Scientific devices',
    'Traditional Water Harvesting': 'Water in daily life', 'Our Defence Forces': 'Indian defence', 'Young Ones of Animals': 'Humans, plants and animals',
    'Water Pollution and Microbial Diseases': 'Water pollution and diseases', 'Major Religions': 'Art and culture', 'Tribal Communities and Forest Produce': 'Tribal communities and forests' };
  const gk = pool(A6, [
    ...BANK.gk.filter((q) => q.aissee).map((q) => ({ ...strip(q), section: 'General Knowledge', chapter: undefined, topic: q.aissee })),
    ...singlesIn(r6, 'General Knowledge').map(({ chapter, ...q }) => ({ ...q, topic: gkMap[chapter] ?? fail(`no AISSEE topic for ${chapter}`) })),
  ], 'AISSEE VI GK');
  const mocks = missing(A6, 'mock');
  const intelligence = pool(A6, generate(A6, Math.ceil((mocks * 25 + missing(A6, 'intelligence') * 25) * 1.2), (seen, n) => intelligenceSet(r, n, seen, 25, 'x')), 'AISSEE VI Intelligence');
  const maths = pool(A6, generate(A6, Math.ceil((mocks * 50 + missing(A6, 'maths') * 25) * 1.2), (seen, n) => mathsSet(r, n, seen, 25, 'x')), 'AISSEE VI Mathematics');
  const enPassages = [
    ...BANK.pEnV.map((p) => ({ passage: p.passage, questions: p.questions.map((q) => ({ ...q, section: 'Language (English)', topic: 'Comprehension' })) })),
    ...passagesIn(r6, 'English').map((p) => ({ passage: p.passage, questions: p.questions.map(({ chapter, hi, ...q }) => ({ ...q, section: 'Language (English)', topic: 'Comprehension' })) })),
  ].filter((p) => !usedPassages[A6].has(p.passage.text));
  const hiPassages = BANK.pHi.map((p) => ({ passage: { ...p.passage, hi: { title: p.passage.title, text: p.passage.text } },
    questions: p.questions.map((q) => hindiQ({ ...q, section: 'Language (Hindi)', topic: 'अपठित गद्यांश' })) }))
    .filter((p) => !usedPassages[A6].has(p.passage.text));
  return { english, hindi, gk, intelligence, maths, enPassages, hiPassages };
})();

// ---- AISSEE Class IX ----
const aissee9 = (() => {
  const r9 = setsOf(R9);
  // The chapters of the bulletin's Appendix III as the sets name them (quiz 1 used a few older short names once each).
  const chapters = (section) => {
    const n = {};
    for (const q of singlesIn(setsOf(A9), section)) n[q.chapter] = (n[q.chapter] ?? 0) + 1;
    return new Set(Object.keys(n).filter((c) => n[c] >= 5));
  };
  const sciCh = chapters('General Science'), socCh = chapters('Social Science');
  const enCh = new Set(Object.values(EN_VIII));
  const noHi = ({ hi, ...q }) => q;
  const english = pool(A9, [
    ...BANK.enVIII.map((q) => noHi({ ...strip(q), section: 'English', chapter: EN_VIII[q.k], topic: q.topic ?? EN_VIII[q.k] })),
    ...singlesIn(r9, 'English').filter((q) => enCh.has(q.chapter)),
  ], 'AISSEE IX English');
  const science = pool(A9, [
    ...BANK.sci.filter((q) => sciCh.has(q.chapter)).map((q) => noHi({ ...strip(q), section: 'General Science', topic: q.topic ?? q.chapter })),
    ...singlesIn(r9, 'Science').filter((q) => sciCh.has(q.chapter)).map((q) => ({ ...q, section: 'General Science' })),
  ], 'AISSEE IX General Science');
  const social = pool(A9, [
    ...BANK.soc.filter((q) => socCh.has(q.chapter)).map((q) => noHi({ ...strip(q), section: 'Social Science', topic: q.topic ?? q.chapter })),
    ...singlesIn(r9, 'Social Science').filter((q) => socCh.has(q.chapter)),
  ], 'AISSEE IX Social Science');
  const NOT_IN_APPENDIX_III = new Set(['Distance', 'Roman Numerals', 'Temperature °C/°F', 'Symmetry', 'Practical Geometry', 'Integers', 'Unitary Method']);
  const mocks = missing(A9, 'mock');
  const maths = pool(A9, generate(A9, Math.ceil((mocks * 50 + missing(A9, 'maths') * 25) * 1.2), (seen, n) => [
    ...maths9Set(r, n, seen, 25).filter((q) => !NOT_IN_APPENDIX_III.has(q.chapter)), ...aisseeMathsExtra(r, n, seen, 25)]), 'AISSEE IX Mathematics');
  const intelligence = pool(A9, generate(A9, Math.ceil((mocks * 25 + missing(A9, 'intelligence') * 25) * 1.2), (seen, n) =>
    intelligenceSet(r, n, seen, 25, 'x').map(({ hi, ...q }) => intelligenceChapter(q))), 'AISSEE IX Intelligence');
  const passages = [
    ...BANK.pEnVIII.map((p) => ({ passage: p.passage, questions: p.questions.map((q) => ({ ...q, section: 'English', chapter: 'Comprehension Passages', topic: 'Reading comprehension' })) })),
    ...passagesIn(r9, 'English'),
  ].filter((p) => !usedPassages[A9].has(p.passage.text));
  return { english, science, social, maths, intelligence, passages };
})();

if (process.env.DRY) {
  const need = { rms6: { english: 420, gk: 425, intelligence: 425, maths: 425, passages: 6 }, rms9: { english: 470, hindi: 260, social: 355, maths: 450, science: 450, passages: 6 },
    aissee6: { english: 200, hindi: 220, gk: 325, intelligence: 300, maths: 400, enPassages: 10, hiPassages: 11 },
    aissee9: { english: 275, science: 275, social: 300, maths: 400, intelligence: 300, passages: 5 } };
  for (const [name, pools] of Object.entries({ rms6, rms9, aissee6, aissee9 })) {
    console.log(name, Object.entries(pools).map(([k, v]) => `${k} ${v.length}/${need[name][k]}${v.length < need[name][k] ? ' SHORT ' + (need[name][k] - v.length) : ''}`).join(', '));
  }
  process.exit(0);
}

// ---- Set assembly ----
const sets = [];
const passageFrom = (list, label) => {
  const p = list.shift() ?? fail(`${label}: no passage left`);
  return p;
};
const chapterList = (qs, n = 8) => [...new Set(qs.map((q) => q.chapter ?? q.topic))].slice(0, n).join(', ');
const add = (prefix, subject, n, content, describe, t = template(prefix, subject)) => {
  const tn = Number(t.slug.split('-').pop());
  content.questions = content.questions.map((q, i) => {
    const { id, k, rms, aissee, fact, lv, ...rest } = q;
    const out = { id: `q${i + 1}`, ...rest };
    for (const f of ['hi', 'chapter', 'topic', 'passageId']) if (out[f] === undefined) delete out[f];
    return out;
  });
  content.questions.forEach(check);
  if (t.content.sectionMarks) content.sectionMarks = t.content.sectionMarks;
  const num = (s) => s.replace(new RegExp(`\\b${tn}\\b`, 'g'), String(n));
  sets.push({ ...t, slug: `${prefix}${subject}-${n}`, title: num(t.title), description: describe ? describe(t.description, content.questions) : t.description,
    durationMinutes: t.durationMinutes, displayOrder: t.displayOrder + (n - tn), reviewedOn: REVIEWED, content });
};
const onTopics = (desc, qs) => desc.replace(/^\d+ questions on .*? and more,/, `${qs.length} questions on ${chapterList(qs)} and more,`);
const range = (prefix, subject) => Array.from({ length: missing(prefix, subject) }, (_, i) => BASE[prefix][subject] + 1 + i);
const singlesQuiz = (prefix, subject, list, size) => range(prefix, subject).forEach((n) =>
  add(prefix, subject, n, { passages: [], questions: take(list, size) }, onTopics));

// RMS Class VI: mocks (English 1–50 with a passage, Intelligence, Mathematics, GK), then practice sets.
for (const n of range(R6, 'mock')) {
  const p = passageFrom(rms6.passages, `RMS VI mock ${n}`);
  add(R6, 'mock', n, { passages: [p.passage], questions: [...p.questions.map((q) => ({ ...q, passageId: p.passage.id })), ...take(rms6.english, 50 - p.questions.length),
    ...take(rms6.intelligence, 50), ...take(rms6.maths, 50), ...take(rms6.gk, 50)] });
}
singlesQuiz(R6, 'english', rms6.english, 25);
singlesQuiz(R6, 'intelligence', rms6.intelligence, 25);
singlesQuiz(R6, 'mathematics', rms6.maths, 25);
singlesQuiz(R6, 'general-knowledge', rms6.gk, 25);

// RMS Class IX: Paper I English 50 (with a passage), Hindi 20, Social Science 30; Paper II Mathematics 50, Science 50.
for (const n of range(R9, 'mock')) {
  const p = passageFrom(rms9.passages, `RMS IX mock ${n}`);
  add(R9, 'mock', n, { passages: [p.passage], questions: [...p.questions.map((q) => ({ ...q, passageId: p.passage.id })), ...take(rms9.english, 50 - p.questions.length),
    ...take(rms9.hindi, 20), ...take(rms9.social, 30), ...take(rms9.maths, 50), ...take(rms9.science, 50)] });
}
singlesQuiz(R9, 'english', rms9.english, 25);
singlesQuiz(R9, 'hindi', rms9.hindi, 20);
singlesQuiz(R9, 'social-science', rms9.social, 25);
singlesQuiz(R9, 'mathematics', rms9.maths, 25);
singlesQuiz(R9, 'science', rms9.science, 25);

// AISSEE Class VI: Language 25 (a passage and 20; Hindi and English media in turn), Mathematics 50, Intelligence 25, GK 25.
const A6_MOCK = { English: template(A6, 'mock'), Hindi: baseline.find((s) => s.slug === `${A6}mock-4`) };
for (const n of range(A6, 'mock')) {
  const medium = n % 2 === 0 ? 'Hindi' : 'English';
  const p = passageFrom(medium === 'Hindi' ? aissee6.hiPassages : aissee6.enPassages, `AISSEE VI mock ${n}`);
  const lang = [...p.questions.map((q) => ({ ...q, passageId: p.passage.id })), ...take(medium === 'Hindi' ? aissee6.hindi : aissee6.english, 25 - p.questions.length)];
  const content = { passages: [p.passage], questions: [...lang, ...take(aissee6.maths, 50), ...take(aissee6.intelligence, 25), ...take(aissee6.gk, 25)] };
  add(A6, 'mock', n, content, undefined, A6_MOCK[medium]); // the latest mock with the same language medium
}
singlesQuiz(A6, 'maths', aissee6.maths, 25);
singlesQuiz(A6, 'intelligence', aissee6.intelligence, 25);
singlesQuiz(A6, 'gk', aissee6.gk, 25);
for (const [subject, passages, list] of [['english', aissee6.enPassages, aissee6.english], ['hindi', aissee6.hiPassages, aissee6.hindi]]) {
  for (const n of range(A6, subject)) {
    const p = passageFrom(passages, `AISSEE VI ${subject} ${n}`);
    add(A6, subject, n, { passages: [p.passage], questions: [...p.questions.map((q) => ({ ...q, passageId: p.passage.id })), ...take(list, 25 - p.questions.length)] });
  }
}

// AISSEE Class IX: A Mathematics 50, B Intelligence 25, C English 25 (a passage and 20), D General Science 25, E Social Science 25.
for (const n of range(A9, 'mock')) {
  const p = passageFrom(aissee9.passages, `AISSEE IX mock ${n}`);
  add(A9, 'mock', n, { passages: [p.passage], questions: [...take(aissee9.maths, 50), ...take(aissee9.intelligence, 25),
    ...p.questions.map((q) => ({ ...q, passageId: p.passage.id })), ...take(aissee9.english, 25 - p.questions.length), ...take(aissee9.science, 25), ...take(aissee9.social, 25)] });
}
singlesQuiz(A9, 'maths', aissee9.maths, 25);
singlesQuiz(A9, 'english', aissee9.english, 25);
singlesQuiz(A9, 'science', aissee9.science, 25);
singlesQuiz(A9, 'social', aissee9.social, 25);
singlesQuiz(A9, 'intelligence', aissee9.intelligence, 25);

// ---- Checks ----
const MOCK = {
  [R6]: { English: 50, Intelligence: 50, Mathematics: 50, 'General Knowledge': 50 },
  [R9]: { English: 50, Hindi: 20, 'Social Science': 30, Mathematics: 50, Science: 50 },
  [A9]: { Mathematics: 50, Intelligence: 25, English: 25, 'General Science': 25, 'Social Science': 25 },
};
for (const s of sets) {
  const prefix = Object.keys(BASE).find((p) => s.slug.startsWith(p));
  for (const q of s.content.questions) {
    if (q.passageId && !s.content.passages.some((p) => p.id === q.passageId)) fail(`${s.slug}/${q.id}: unknown passage`);
    if (prefix !== A6 && !q.chapter) fail(`${s.slug}/${q.id}: no chapter`);
    if ((q.chapter ?? '').length > 80 || (q.topic ?? '').length > 80) fail(`${s.slug}/${q.id}: chapter or topic too long`);
    if ((prefix === R9 || prefix === A9) && q.hi) fail(`${s.slug}/${q.id}: Class IX is English only`);
    if (prefix === R6 && q.section !== 'English' && !q.hi) fail(`${s.slug}/${q.id}: no Hindi`);
    if (prefix === A6 && q.section !== 'Language (English)' && !q.hi) fail(`${s.slug}/${q.id}: no Hindi`);
    if (prefix === R6 && q.section === 'English' && q.hi) fail(`${s.slug}/${q.id}: English section has Hindi`);
  }
  if (s.kind === 'MOCK') {
    const count = {};
    for (const q of s.content.questions) count[q.section] = (count[q.section] ?? 0) + 1;
    const want = MOCK[prefix] ?? { [s.title.includes('Hindi') ? 'Language (Hindi)' : 'Language (English)']: 25, Mathematics: 50, Intelligence: 25, 'General Knowledge': 25 };
    if (JSON.stringify(count) !== JSON.stringify(want)) fail(`${s.slug}: sections ${JSON.stringify(count)}`);
  }
}
// No repeat inside an exam and class, across the old and the new sets.
for (const prefix of Object.keys(BASE)) {
  const all = new Used([]);
  for (const s of [...setsOf(prefix), ...sets.filter((x) => x.slug.startsWith(prefix))]) {
    for (const q of s.content.questions) {
      if (all.exact.has(exact(q)) && !q.passageId && sets.includes(s)) fail(`${s.slug}: repeated question "${q.prompt.slice(0, 70)}"`);
      all.add(q);
    }
  }
}

const mine = new Set(sets.map((s) => s.slug));
data.sets = [...baseline.filter((s) => !mine.has(s.slug)), ...sets];
writeFileSync(file, JSON.stringify(data, null, 2) + '\n');

const summary = {};
for (const prefix of Object.keys(BASE)) {
  const all = data.sets.filter((s) => s.slug.startsWith(prefix));
  const row = { sets: all.length, mocks: all.filter((s) => s.kind === 'MOCK').length, questions: all.reduce((t, s) => t + s.content.questions.length, 0) };
  for (const subject of Object.keys(BASE[prefix])) row[subject] = all.filter((s) => parse(s.slug)?.subject === subject).length;
  summary[prefix] = row;
}
console.log(`${sets.length} new sets, ${sets.reduce((t, s) => t + s.content.questions.length, 0)} questions; practice.json has ${data.sets.length} sets`);
console.table(summary);
const left = { rms6, rms9, aissee6, aissee9 };
for (const [name, pools] of Object.entries(left)) {
  console.log(name, Object.entries(pools).map(([k, v]) => `${k} ${v.length}`).join(', '));
}
