// AISSEE Class IX Mathematics: rule-generated original questions for the Appendix III topics (AISSEE-2027 bulletin)
// that the RMS Class IX generator (rms/maths9.mjs) does not cover: discount, data handling and bar graphs, mean, median
// and mode, probability, divisibility tests, playing with numbers, visualising solid shapes and Euler's formula.
// Every answer is computed; `chapter` is the bulletin's topic name.
import { inr, int, pick, unique } from '../netarhat/core.mjs';
import { E, H, M, make } from '../rms/util.mjs';

const S = 'Mathematics';
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const fr = (n, d) => { const g = gcd(n, d) || 1; return d / g === 1 ? `${n / g}` : `${n / g}/${d / g}`; };
const rs = (n) => `₹${inr(n)}`;
const sum = (xs) => xs.reduce((a, b) => a + b, 0);
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const SOLIDS = [
  ['a cube', 6, 12, 8], ['a cuboid', 6, 12, 8], ['a triangular prism', 5, 9, 6], ['a square pyramid', 5, 8, 5],
  ['a triangular pyramid (tetrahedron)', 4, 6, 4], ['a pentagonal prism', 7, 15, 10], ['a hexagonal prism', 8, 18, 12], ['a pentagonal pyramid', 6, 10, 6],
];

const G = [
  // Discount
  (r) => { const mp = int(r, 8, 60) * 50, d = pick(r, [5, 10, 12, 15, 20, 25]), sp = mp * (100 - d) / 100; if (!Number.isInteger(sp)) return null;
    return { chapter: 'Discount', topic: 'Selling price after discount', difficulty: E, correct: rs(sp), wrong: [rs(mp * d / 100), rs(mp + mp * d / 100), rs(mp - d), rs(sp - 50)],
      en: [`A bag is marked ${rs(mp)}. The shop gives a discount of ${d}%. What does the buyer pay?`, `Discount = ${d}% of ${rs(mp)} = ${rs(mp * d / 100)}; price paid = ${rs(mp)} − ${rs(mp * d / 100)} = ${rs(sp)}.`] }; },
  (r) => { const mp = int(r, 4, 40) * 100, d = pick(r, [5, 8, 10, 15, 20, 25, 30]), off = mp * d / 100, sp = mp - off;
    return { chapter: 'Discount', topic: 'Rate of discount', difficulty: M, correct: `${d}%`, wrong: [`${d + 5}%`, `${Math.round((off / sp) * 100)}%`, `${100 - d}%`, `${d + 10}%`, `${d - 2}%`],
      en: [`A cycle marked ${rs(mp)} is sold for ${rs(sp)}. What is the rate of discount?`, `Discount = ${rs(mp)} − ${rs(sp)} = ${rs(off)}; rate = ${off}/${mp} × 100 = ${d}% (always on the marked price).`] }; },
  // Data handling: mean, median, mode, range
  (r) => { const n = pick(r, [5, 6, 8]), xs = Array.from({ length: n }, () => int(r, 20, 95)); const s = sum(xs); if (s % n) return null; const m = s / n;
    return { chapter: 'Mean, Median and Mode of Raw Data', topic: 'Mean', difficulty: E, correct: m, wrong: [m + 1, m - 2, Math.max(...xs) - Math.min(...xs), m + 5],
      en: [`The marks of ${n} students are ${xs.join(', ')}. What is their mean (average)?`, `Mean = sum ÷ number = ${s} ÷ ${n} = ${m}.`] }; },
  (r) => { const xs = Array.from({ length: pick(r, [7, 9]) }, () => int(r, 10, 60)); const s = [...xs].sort((a, b) => a - b), med = s[(s.length - 1) / 2];
    if (new Set(xs).size < xs.length) return null; const mean = sum(xs) / xs.length;
    return { chapter: 'Mean, Median and Mode of Raw Data', topic: 'Median', difficulty: M, correct: med, wrong: [xs[(xs.length - 1) / 2], s[(s.length - 1) / 2 + 1], s[(s.length - 1) / 2 - 1], Math.round(mean)],
      en: [`Find the median of ${xs.join(', ')}.`, `Arrange in order: ${s.join(', ')}. The middle (${(s.length + 1) / 2}th) value is ${med}.`] }; },
  (r) => { const base = Array.from({ length: 5 }, () => int(r, 1, 20)); if (new Set(base).size < 5) return null; const mode = base[0], xs = [...base, mode, mode, base[1]];
    const order = xs.map((x) => [r(), x]).sort((a, b) => a[0] - b[0]).map(([, x]) => x);
    return { chapter: 'Mean, Median and Mode of Raw Data', topic: 'Mode', difficulty: E, correct: mode, wrong: [base[1], base[2], base[3], base[4]],
      en: [`What is the mode of ${order.join(', ')}?`, `The mode is the value that occurs most often: ${mode} occurs 3 times.`] }; },
  (r) => { const xs = Array.from({ length: 7 }, () => int(r, 11, 99)); const hi = Math.max(...xs), lo = Math.min(...xs);
    return { chapter: 'Statistics', topic: 'Range', difficulty: E, correct: hi - lo, wrong: [hi + lo, hi, lo, hi - lo + 10],
      en: [`The heights (in cm) of seven plants are ${xs.join(', ')}. What is the range?`, `Range = highest − lowest = ${hi} − ${lo} = ${hi - lo}.`] }; },
  // Bar graph read as a table
  (r) => { const days = DAYS.slice(0, 5), v = days.map(() => int(r, 4, 30) * 5); if (new Set(v).size < 5) return null; const hi = Math.max(...v), lo = Math.min(...v);
    return { chapter: 'Bar Graph', topic: 'Reading a bar graph', difficulty: M, correct: hi - lo, wrong: [hi + lo, hi, sum(v) / 5 === Math.round(sum(v) / 5) ? sum(v) / 5 : hi - lo + 5, hi - lo - 5].filter((x) => x > 0),
      en: [`A bar graph shows the books sold in a week: ${days.map((d, i) => `${d} ${v[i]}`).join(', ')}. How many more books were sold on the best day than on the worst day?`, `Best day ${hi}, worst day ${lo}: ${hi} − ${lo} = ${hi - lo}.`] }; },
  (r) => { const days = DAYS.slice(0, 5), v = days.map(() => int(r, 2, 12) * 10); if (new Set(v).size < 5) return null; const i = v.indexOf(Math.max(...v));
    return { chapter: 'Data Handling', topic: 'Reading a table', difficulty: E, correct: days[i], wrong: days.filter((_, k) => k !== i),
      en: [`Rainfall (in mm) in a town: ${days.map((d, k) => `${d} ${v[k]}`).join(', ')}. On which day did it rain the most?`, `The largest value is ${v[i]} mm, on ${days[i]}.`] }; },
  (r) => { const parts = [int(r, 2, 6), int(r, 2, 6), int(r, 2, 6)], total = sum(parts) * 10, n = parts[0] * 10, c = 360 * n / total; if (!Number.isInteger(c)) return null;
    return { chapter: 'Data Handling', topic: 'Pie chart', difficulty: H, correct: `${c}°`, wrong: [`${c + 30}°`, `${n}°`, `${Math.round(100 * n / total)}°`, `${360 - c}°`],
      en: [`In a class of ${total} students, ${n} like cricket. In a pie chart of favourite games, what angle shows cricket?`, `Angle = ${n}/${total} × 360° = ${c}°.`] }; },
  // Probability
  (r) => { const a = int(r, 2, 9), b = int(r, 2, 9), c = int(r, 1, 6), t = a + b + c;
    return { chapter: 'Probability', topic: 'Drawing from a bag', difficulty: M, correct: fr(a, t), wrong: [fr(b, t), fr(a, b + c), fr(c, t), fr(a + 1, t)],
      en: [`A bag has ${a} red, ${b} blue and ${c} green balls. One ball is taken out without looking. What is the probability that it is red?`, `Favourable outcomes ${a}, total ${t}: probability = ${a}/${t}${fr(a, t) !== `${a}/${t}` ? ` = ${fr(a, t)}` : ''}.`] }; },
  (r) => { const ev = pick(r, [['an even number', [2, 4, 6]], ['a prime number', [2, 3, 5]], ['a number greater than 4', [5, 6]], ['a multiple of 3', [3, 6]], ['a number less than 3', [1, 2]]]);
    const k = ev[1].length;
    return { chapter: 'Probability', topic: 'Throwing a die', difficulty: E, correct: fr(k, 6), wrong: [fr(6 - k, 6), `${k}/5`, '1/6', '5/6', '1'],
      en: [`A die is thrown once. What is the probability of getting ${ev[0]}?`, `Favourable outcomes: ${ev[1].join(', ')} (${k} of 6), so the probability is ${k}/6${fr(k, 6) !== `${k}/6` ? ` = ${fr(k, 6)}` : ''}.`] }; },
  // Divisibility and playing with numbers
  (r) => { const d = pick(r, [3, 9]); const a = int(r, 1, 9), b = int(r, 0, 9), c = int(r, 0, 9); const s = a + b + c;
    const ys = [...Array(10).keys()].filter((y) => (s + y) % d === 0); if (ys.length !== 1) return null; const y = ys[0];
    return { chapter: 'Divisibility Tests', topic: `Divisibility by ${d}`, difficulty: M, correct: y, wrong: [...Array(10).keys()].filter((x) => x !== y).sort(() => r() - 0.5),
      en: [`The number ${a}${b}y${c} is divisible by ${d}. What is the digit y?`, `A number is divisible by ${d} when the sum of its digits is. ${a} + ${b} + ${c} = ${s}; ${s} + ${y} = ${s + y}, a multiple of ${d}.`] }; },
  (r) => { const n = int(r, 10000, 99999), by = pick(r, [4, 8]); const ok = n % by === 0; const opts = ok ? ['Yes', 'No'] : ['No', 'Yes'];
    const last = by === 4 ? n % 100 : n % 1000;
    return { chapter: 'Divisibility Tests', topic: `Divisibility by ${by}`, difficulty: M, correct: opts[0], wrong: [opts[1], 'Only if it is even', 'Cannot be decided'],
      en: [`Is ${n} divisible by ${by}?`, `Check the number formed by the last ${by === 4 ? 'two' : 'three'} digits: ${last} is ${ok ? '' : 'not '}divisible by ${by}, so ${n} is ${ok ? '' : 'not '}divisible by ${by}.`] }; },
  (r) => { const a = int(r, 1, 9), b = int(r, 1, 9); if (a === b) return null; const n = 10 * a + b, m = 10 * b + a;
    return { chapter: 'Playing with Numbers', topic: 'Reversing digits', difficulty: H, correct: 11, wrong: [9, 10, 2, 7], // 11(a + b) is not always a multiple of 2, 7, 9 or 10
      en: [`The sum of a two-digit number and the number formed by reversing its digits (for example ${n} + ${m} = ${n + m}) is always divisible by`, `(10a + b) + (10b + a) = 11(a + b), so the sum is always a multiple of 11: ${n + m} = 11 × ${a + b}.`] }; },
  (r) => { const a = int(r, 2, 9), b = int(r, 1, 9); if (a <= b) return null; const n = 10 * a + b, m = 10 * b + a;
    return { chapter: 'Playing with Numbers', topic: 'Reversing digits', difficulty: H, correct: 9, wrong: [11, 10, 2, 7], // not 3: 9(a − b) is always a multiple of 3 as well
      en: [`When the number formed by reversing the digits of a two-digit number is taken away from it (for example ${n} − ${m} = ${n - m}), the difference is always divisible by`, `(10a + b) − (10b + a) = 9(a − b), so the difference is a multiple of 9: ${n - m} = 9 × ${a - b}.`] }; },
  // Visualising solid shapes and Euler's formula
  (r) => { const [name, f, e, v] = pick(r, SOLIDS), ask = pick(r, ['faces', 'edges', 'vertices']); const val = { faces: f, edges: e, vertices: v }[ask];
    return { chapter: 'Visualising Solid Shapes', topic: 'Faces, edges and vertices', difficulty: E, correct: val, wrong: [f, e, v, val + 1, val + 2, val - 1].filter((x) => x !== val && x > 0),
      en: [`How many ${ask} does ${name} have?`, `${name[0].toUpperCase()}${name.slice(1)} has ${f} faces, ${e} edges and ${v} vertices.`] }; },
  (r) => { const [, f, e, v] = pick(r, SOLIDS), find = pick(r, ['faces', 'edges', 'vertices']);
    const given = { faces: f, edges: e, vertices: v }; const val = given[find]; const known = Object.entries(given).filter(([k]) => k !== find);
    return { chapter: "Euler's Formula", topic: 'F + V − E = 2', difficulty: M, correct: val, wrong: [val + 2, val - 2, val + 1, val + 4].filter((x) => x > 0),
      en: [`A polyhedron has ${known[0][1]} ${known[0][0]} and ${known[1][1]} ${known[1][0]}. Using Euler's formula, how many ${find} does it have?`, `Euler's formula: F + V − E = 2. With F = ${f}, V = ${v}, E = ${e}: ${f} + ${v} − ${e} = 2.`] }; },
];

function build(r, spec) {
  if (!spec) return null;
  const seen = new Set([String(spec.correct)]), wrong = [];
  for (const w of spec.wrong) { const f = String(w); if (!seen.has(f) && !/NaN|undefined|Infinity/.test(f)) { seen.add(f); wrong.push(w); } if (wrong.length === 3) break; }
  if (wrong.length < 3 || /NaN|undefined/.test(String(spec.correct))) return null;
  return make(r, { section: S, chapter: spec.chapter, topic: spec.topic, difficulty: spec.difficulty, prompt: spec.en[0], correct: spec.correct, wrong, explanation: spec.en[1] });
}

/** `count` new questions, cycling through the rules so every topic appears. */
export function aisseeMathsExtra(r, setNo, seen, count) {
  const out = [];
  let g = (setNo * 5) % G.length;
  for (let i = 0; i < count; i++) {
    let q = null;
    for (let tries = 0; !q && tries < G.length; tries++) {
      const gen = G[g++ % G.length];
      try { q = unique(seen, () => { let x = null; for (let t = 0; !x && t < 80; t++) x = build(r, gen(r)); if (!x) throw new Error('none'); return x; }, 12); } catch { q = null; }
    }
    if (!q) throw new Error('aissee maths extra: could not make a new question');
    out.push(q);
  }
  return out;
}
