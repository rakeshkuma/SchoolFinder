// Helpers for the expand10 question banks. Banks are written as compact text tables, one question per line, fields
// separated by "|" and wrong options by ";". The correct option is written first; `q` moves it to a seeded position.
import { shuffleFixed } from '../netarhat/core.mjs';

export const E = 'EASY', M = 'MEDIUM', H = 'HARD';

/** Lines of a table: trimmed, blank lines and "#" comments dropped, split on "|". */
export const rows = (text) => text.split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#'))
  .map((l) => l.split('|').map((x) => x.trim()));
/** Wrong options written as "a; b; c". */
export const wrongs = (s) => s.split(';').map((x) => x.trim()).filter(Boolean);

/**
 * One bank question. `k` is the bank's kind (mapped to each exam's chapter or topic by the builder), `fact` the word or
 * thing the question is about (used to skip near-repeats of questions already in an exam).
 */
export function q(r, { k, chapter, d, prompt, correct, wrong, why, hi, fact, lv }) {
  if (wrong.length !== 3) throw new Error(`${prompt}: needs 3 wrong options, has ${wrong.length}`);
  const base = { id: 'x', k, chapter, difficulty: d, prompt, options: [String(correct), ...wrong.map(String)], answer: 0, explanation: why };
  if (hi) base.hi = { prompt: hi.prompt, options: [String(hi.correct), ...hi.wrong.map(String)], explanation: hi.why };
  const out = shuffleFixed(r, base);
  if (fact) out.fact = fact;
  if (lv) out.lv = lv;
  return out;
}

/** Seeded pick of `n` values from `pool` that differ from `not` and from each other. */
export function others(r, pool, not, n = 3) {
  const seen = new Set([not]);
  const out = [];
  const idx = pool.map((_, i) => i);
  for (let i = idx.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  for (const i of idx) {
    if (seen.has(pool[i])) continue;
    seen.add(pool[i]);
    out.push(pool[i]);
    if (out.length === n) return out;
  }
  throw new Error(`not enough options besides ${not}`);
}

/**
 * A bilingual two-column table: rows "aEn|aHi|bEn|bHi[|D]". Asks for b given a; the wrong options are other rows' b.
 * `spec`: { k, d, en(a), hi(aHi), whyEn(a, b), whyHi(aHi, bHi), rms, aissee }.
 */
export function biTable(r, text, spec) {
  const list = rows(text);
  return list.map(([a, aHi, b, bHi, d]) => {
    const wrongEn = others(r, list.map((x) => x[2]), b);
    const wrongHi = wrongEn.map((w) => list.find((x) => x[2] === w)[3]);
    const out = q(r, { k: spec.k, d: d || spec.d || M, prompt: spec.en(a), correct: b, wrong: wrongEn, why: spec.whyEn(a, b),
      hi: { prompt: spec.hi(aHi), correct: bHi, wrong: wrongHi, why: spec.whyHi(aHi, bHi) }, fact: a });
    out.rms = spec.rms;
    out.aissee = spec.aissee;
    return out;
  });
}
