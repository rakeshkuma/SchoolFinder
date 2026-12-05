// Shared helpers for the RMS CET practice builder. Every question here is built from a table row or a rule: the correct
// option is written first and the wrong ones after it, then all options are moved to a seeded random order (the Hindi
// options, when present, move with them so one answer index fits both languages).
import { shuffleFixed } from '../netarhat/core.mjs';

export const E = 'EASY', M = 'MEDIUM', H = 'HARD';

/** Seeded Fisher–Yates shuffle (returns a new array). */
export function shuffle(r, list) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/**
 * One question: `correct` and `wrong` (2–4 wrong options) become the options in a seeded order. `hi` (optional) has
 * the Hindi prompt, correct option, wrong options in the same order, and explanation.
 */
export function make(r, { section, chapter, topic, difficulty, prompt, correct, wrong, explanation, hi, passageId }) {
  const q = { id: 'x', section, chapter, topic, difficulty, prompt, options: [String(correct), ...wrong.map(String)], answer: 0, explanation };
  if (hi) q.hi = { prompt: hi.prompt, options: [String(hi.correct), ...hi.wrong.map(String)], explanation: hi.explanation };
  const out = shuffleFixed(r, q);
  if (passageId) out.passageId = passageId;
  return out;
}

/** `k` indices of `pool` whose value (by `key`) differs from `not` and from each other, in a seeded order. */
export function drawIdx(r, pool, not, k = 3, key = (x) => x) {
  const seen = new Set([key(not)]);
  const out = [];
  for (const i of shuffle(r, pool.map((_, n) => n))) {
    const v = key(pool[i]);
    if (seen.has(v)) continue;
    seen.add(v);
    out.push(i);
    if (out.length === k) break;
  }
  if (out.length < k) throw new Error(`not enough distinct options besides ${key(not)}`);
  return out;
}

/**
 * Questions from a two-column table in English and Hindi: each row [[aEn, aHi], [bEn, bHi]] asks for b given a, the
 * wrong options being other rows' b. `spec` gives the section, chapter, topic, difficulty and the text builders.
 */
export function biPairs(r, rows, spec) {
  return rows.map((row) => {
    const [[a, aHi], [b, bHi], d] = row;
    const idx = drawIdx(r, rows.map((x) => x[1]), [b, bHi], 3, (x) => x[0]);
    return make(r, {
      section: spec.section, chapter: spec.chapter, topic: spec.topic, difficulty: d ?? spec.difficulty,
      prompt: spec.en(a), correct: b, wrong: idx.map((i) => rows[i][1][0]), explanation: spec.whyEn(a, b),
      hi: { prompt: spec.hi(aHi), correct: bHi, wrong: idx.map((i) => rows[i][1][1]), explanation: spec.whyHi(aHi, bHi) },
    });
  });
}

/** English-only version of biPairs: rows [a, b, difficulty?]. */
export function pairs(r, rows, spec) {
  return rows.map(([a, b, d]) => {
    const idx = drawIdx(r, rows.map((x) => x[1]), b);
    return make(r, { section: spec.section, chapter: spec.chapter, topic: spec.topic, difficulty: d ?? spec.difficulty,
      prompt: spec.en(a), correct: b, wrong: idx.map((i) => rows[i][1]), explanation: spec.why(a, b) });
  });
}

/**
 * Spreads questions so that consecutive slices cover the syllabus evenly: grouped by chapter, shuffled inside each
 * group, then taken one from each group in turn.
 */
export function interleave(r, questions) {
  const groups = new Map();
  for (const q of shuffle(r, questions)) {
    const k = q.chapter ?? q.topic;
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(q);
  }
  const lists = shuffle(r, [...groups.values()]);
  const out = [];
  while (lists.some((l) => l.length)) for (const l of lists) if (l.length) out.push(l.shift());
  return out;
}

/** Throws when two questions in the list share a prompt, the same options and the same figures. */
export function assertUnique(questions, label) {
  const seen = new Set();
  for (const q of questions) {
    const fig = q.figure || q.optionFigures ? JSON.stringify([q.figure, q.optionFigures]) : '';
    const k = `${q.passageId ?? ''}|${q.prompt}|${[...q.options].sort().join('|')}|${fig}`;
    if (seen.has(k)) throw new Error(`${label}: repeated question "${q.prompt}"`);
    seen.add(k);
  }
}
