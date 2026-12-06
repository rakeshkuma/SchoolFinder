// RMS CET Class VI Mathematics: rule-generated questions in English and Hindi for the bulletin topics that the
// existing AISSEE maths generators do not cover (money, time, weight and capacity, data handling, mental arithmetic,
// patterns, the number system, solid shapes, operations on numbers). Every answer is computed. The AISSEE generators
// are reused by the builder with their topics mapped to the bulletin's names (see mapAisseeMaths).
import { inr, int, pick, unique } from '../netarhat/core.mjs';
import { E, H, M, make } from './util.mjs';

const S = 'Mathematics';
const rs = (n) => `₹${inr(n)}`;
const pad = (n) => String(n).padStart(2, '0');
const NAMES = [['Ravi', 'रवि'], ['Kavya', 'काव्या'], ['Arjun', 'अर्जुन'], ['Sana', 'सना'], ['Vikram', 'विक्रम'], ['Neha', 'नेहा']];
const ITEMS = [['notebooks', 'कॉपियाँ'], ['pens', 'पेन'], ['geometry boxes', 'ज्यामिति बॉक्स'], ['story books', 'कहानी की किताबें']];
const hm = (min) => `${Math.floor(min / 60)} h ${min % 60} min`;
const hmHi = (min) => `${Math.floor(min / 60)} घंटे ${min % 60} मिनट`;
const clock12 = (min) => { const h = Math.floor(min / 60), m = min % 60; return `${((h + 11) % 12) + 1}:${pad(m)} ${h < 12 ? 'a.m.' : 'p.m.'}`; };
const PLACE = ['ones', 'tens', 'hundreds', 'thousands', 'ten thousands', 'lakhs', 'ten lakhs'];
const PLACE_HI = ['इकाई', 'दहाई', 'सैकड़ा', 'हज़ार', 'दस हज़ार', 'लाख', 'दस लाख'];
const SOLIDS = [
  ['cube', 'घन', 6, 12, 8], ['cuboid', 'घनाभ', 6, 12, 8], ['square pyramid', 'वर्गाकार पिरामिड', 5, 8, 5],
  ['triangular pyramid', 'त्रिभुजाकार पिरामिड', 4, 6, 4], ['triangular prism', 'त्रिभुजाकार प्रिज़्म', 5, 9, 6],
];

const G = [
  // Money: change from a note
  (r) => {
    const [n, nh] = pick(r, NAMES), [it, ih] = pick(r, ITEMS), k = int(r, 2, 6), p = int(r, 12, 85), pen = int(r, 10, 60), total = k * p + pen;
    const note = total < 200 ? 200 : total < 500 ? 500 : 2000, ch = note - total;
    return { chapter: 'Money', topic: 'Bills and change', difficulty: M, correct: ch, wrong: [ch + 10, ch - 10, note - k * p, ch + p], fmt: rs,
      en: [`${n} bought ${k} ${it} at ${rs(p)} each and a bag for ${rs(pen)}. ${n} paid with a ${rs(note)} note. How much money was returned?`, `Cost = ${k} × ${p} + ${pen} = ${rs(total)}. Change = ${note} − ${total} = ${rs(ch)}.`],
      hi: [`${nh} ने ${rs(p)} प्रति नग के भाव से ${k} ${ih} और ${rs(pen)} का एक बैग ख़रीदा। ${nh} ने ${rs(note)} का नोट दिया। कितने रुपये वापस मिले?`, `कुल = ${k} × ${p} + ${pen} = ${rs(total)}। वापसी = ${note} − ${total} = ${rs(ch)}।`] };
  },
  // Money: rupees to paise
  (r) => {
    const rupees = int(r, 3, 95), paise = pick(r, [5, 25, 40, 50, 75, 80]), v = rupees * 100 + paise;
    return { chapter: 'Money', topic: 'Rupees and paise', difficulty: E, correct: v, wrong: [rupees * 10 + paise, rupees * 100 + paise * 10, rupees + paise, v + 100], fmt: (x) => `${inr(x)} paise`, hiFmt: (x) => `${inr(x)} पैसे`,
      en: [`How many paise are there in ₹${rupees}.${pad(paise)}?`, `₹1 = 100 paise, so ₹${rupees}.${pad(paise)} = ${rupees} × 100 + ${paise} = ${inr(v)} paise.`],
      hi: [`₹${rupees}.${pad(paise)} में कितने पैसे होते हैं?`, `₹1 = 100 पैसे, इसलिए ₹${rupees}.${pad(paise)} = ${rupees} × 100 + ${paise} = ${inr(v)} पैसे।`] };
  },
  // Time: duration a.m. to p.m.
  (r) => {
    const start = int(r, 6 * 4, 11 * 4) * 15, dur = int(r, 2 * 12, 7 * 12) * 5, end = start + dur;
    return { chapter: 'Time', topic: 'Duration', difficulty: M, correct: dur, wrong: [dur + 60, dur - 60, dur + 10, dur - 15], fmt: hm, hiFmt: hmHi,
      en: [`A bus leaves at ${clock12(start)} and reaches at ${clock12(end)} the same day. How long is the journey?`, `From ${clock12(start)} to ${clock12(end)} is ${hm(dur)}.`],
      hi: [`एक बस ${clock12(start)} चलकर उसी दिन ${clock12(end)} पहुँचती है। यात्रा कितनी लंबी है?`, `${clock12(start)} से ${clock12(end)} तक ${hmHi(dur)} होते हैं।`] };
  },
  // Time: 24-hour clock
  (r) => {
    const h = int(r, 13, 23), m = pick(r, [0, 10, 15, 20, 30, 45, 50]), ans = `${h}:${pad(m)}`;
    return { chapter: 'Time', topic: '24-hour clock', difficulty: E, correct: ans, wrong: [`${h - 12}:${pad(m)}`, `${h + 1}:${pad(m)}`, `${h - 2}:${pad(m)}`, `${h}:${pad((m + 30) % 60)}`],
      en: [`How is ${h - 12}:${pad(m)} p.m. written in the 24-hour clock?`, `Add 12 to the hour for p.m. times: ${h - 12} + 12 = ${h}, so ${ans}.`],
      hi: [`अपराह्न (p.m.) ${h - 12}:${pad(m)} को 24-घंटे की घड़ी में कैसे लिखेंगे?`, `p.m. के समय में घंटे में 12 जोड़ें: ${h - 12} + 12 = ${h}, इसलिए ${ans}।`] };
  },
  // Weight: adding kg and g
  (r) => {
    const a = int(r, 1500, 9500), b = int(r, 1200, 8800), t = a + b;
    const kg = (x) => `${Math.floor(x / 1000)} kg ${x % 1000} g`, kgHi = (x) => `${Math.floor(x / 1000)} किग्रा ${x % 1000} ग्रा`;
    return { chapter: 'Weight', topic: 'Adding weights', difficulty: M, correct: t, wrong: [t - 1000, t + 100, t + 1000, t - 100], fmt: kg, hiFmt: kgHi,
      en: [`One bag holds ${kg(a)} of rice and another ${kg(b)}. What is the total weight?`, `${kg(a)} + ${kg(b)} = ${inr(a)} g + ${inr(b)} g = ${inr(t)} g = ${kg(t)}.`],
      hi: [`एक थैले में ${kgHi(a)} चावल है और दूसरे में ${kgHi(b)}। कुल भार कितना है?`, `${kgHi(a)} + ${kgHi(b)} = ${inr(a)} ग्रा + ${inr(b)} ग्रा = ${inr(t)} ग्रा = ${kgHi(t)}।`] };
  },
  // Capacity: litres and millilitres
  (r) => {
    const l = int(r, 1, 3), ml = pick(r, [125, 250, 400, 500, 750]), n = int(r, 3, 8), v = (l * 1000 + ml) * n;
    return { chapter: 'Capacity', topic: 'Litres and millilitres', difficulty: M, correct: v, wrong: [(l * 100 + ml) * n, v + 1000, v - ml, (l + ml) * n], fmt: (x) => `${inr(x)} mL`, hiFmt: (x) => `${inr(x)} मिली`,
      en: [`A jug holds ${l} L ${ml} mL of water. How many millilitres of water do ${n} such jugs hold?`, `${l} L ${ml} mL = ${l * 1000 + ml} mL; × ${n} = ${inr(v)} mL.`],
      hi: [`एक जग में ${l} लीटर ${ml} मिलीलीटर पानी आता है। ऐसे ${n} जगों में कितने मिलीलीटर पानी आएगा?`, `${l} लीटर ${ml} मिली = ${l * 1000 + ml} मिली; × ${n} = ${inr(v)} मिली।`] };
  },
  // Data handling: pictograph
  (r) => {
    const per = pick(r, [4, 5, 6, 8, 10, 20]), full = int(r, 3, 9), half = r() < 0.5, v = full * per + (half ? per / 2 : 0);
    if (!Number.isInteger(v)) return null;
    const pic = '■ '.repeat(full).trim() + (half ? ' ◧ (half)' : '');
    return { chapter: 'Data Handling', topic: 'Pictographs', difficulty: E, correct: v, wrong: [full * per, v + per, (full + 1) * per + (half ? 0 : per / 2), full + per, v - per].filter((x) => x !== v && Number.isInteger(x)),
      en: [`In a pictograph, each ■ stands for ${per} books given to the library. One row shows: ${pic}. How many books does the row show?`, `${full} full symbols × ${per}${half ? ` + half of ${per}` : ''} = ${v}.`],
      hi: [`एक चित्रालेख में हर ■ पुस्तकालय को दी गई ${per} किताबें दर्शाता है। एक पंक्ति में है: ${pic.replace('(half)', '(आधा)')}। यह पंक्ति कितनी किताबें दर्शाती है?`, `${full} पूरे चिह्न × ${per}${half ? ` + ${per} का आधा` : ''} = ${v}।`] };
  },
  // Data handling: reading a table
  (r) => {
    const days = [['Mon', 'सोम'], ['Tue', 'मंगल'], ['Wed', 'बुध'], ['Thu', 'गुरु'], ['Fri', 'शुक्र']], v = days.map(() => int(r, 12, 60));
    const hi = v.indexOf(Math.max(...v)), lo = v.indexOf(Math.min(...v));
    if (v.filter((x) => x === v[hi]).length > 1 || v.filter((x) => x === v[lo]).length > 1) return null;
    const d = v[hi] - v[lo], table = days.map(([e], i) => `${e} ${v[i]}`).join(', '), tableHi = days.map(([, h], i) => `${h} ${v[i]}`).join(', ');
    return { chapter: 'Data Handling', topic: 'Reading tables', difficulty: M, correct: d, wrong: [v[hi] + v[lo], d + 2, d - 3, v[hi]].filter((x) => x > 0),
      en: [`Students absent in a school over five days: ${table}. How many more students were absent on the day with the most absentees than on the day with the fewest?`, `Most: ${days[hi][0]} (${v[hi]}); fewest: ${days[lo][0]} (${v[lo]}). Difference ${v[hi]} − ${v[lo]} = ${d}.`],
      hi: [`पाँच दिनों में एक स्कूल में अनुपस्थित विद्यार्थी: ${tableHi}। सबसे अधिक अनुपस्थिति वाले दिन, सबसे कम वाले दिन से कितने अधिक विद्यार्थी अनुपस्थित थे?`, `सबसे अधिक: ${days[hi][1]} (${v[hi]}); सबसे कम: ${days[lo][1]} (${v[lo]})। अंतर ${v[hi]} − ${v[lo]} = ${d}।`] };
  },
  // Mental arithmetic: quick multiplication
  (r) => {
    const kind = pick(r, ['25', '99', '11', '50']), n = int(r, 12, 88);
    const [a, v, howEn, howHi] = kind === '25' ? [25, 25 * n, `25 × ${n} = ${n} × 100 ÷ 4`, `25 × ${n} = ${n} × 100 ÷ 4`]
      : kind === '99' ? [99, 99 * n, `99 × ${n} = 100 × ${n} − ${n}`, `99 × ${n} = 100 × ${n} − ${n}`]
        : kind === '50' ? [50, 50 * n, `50 × ${n} = ${n} × 100 ÷ 2`, `50 × ${n} = ${n} × 100 ÷ 2`]
          : [11, 11 * n, `11 × ${n} = ${n} × 10 + ${n}`, `11 × ${n} = ${n} × 10 + ${n}`];
    return { chapter: 'Mental Arithmetic', topic: 'Quick multiplication', difficulty: E, correct: v, wrong: [v + a, v - a, v + 10, v - 100].filter((x) => x > 0), fmt: inr,
      en: [`Work out in your head: ${a} × ${n} = ?`, `${howEn} = ${inr(v)}.`], hi: [`मन में हल कीजिए: ${a} × ${n} = ?`, `${howHi} = ${inr(v)}।`] };
  },
  // Pattern: sum of odd numbers
  (r) => {
    const n = int(r, 6, 15), last = 2 * n - 1, v = n * n;
    return { chapter: 'Pattern', topic: 'Number patterns', difficulty: H, correct: v, wrong: [v + n, v - 1, (n + 1) * (n + 1), n * (n + 1)],
      en: [`1 = 1², 1 + 3 = 2², 1 + 3 + 5 = 3², … Using this pattern, find 1 + 3 + 5 + … + ${last}.`, `There are ${n} odd numbers from 1 to ${last}, so the sum is ${n}² = ${v}.`],
      hi: [`1 = 1², 1 + 3 = 2², 1 + 3 + 5 = 3², … इस पैटर्न से 1 + 3 + 5 + … + ${last} ज्ञात कीजिए।`, `1 से ${last} तक ${n} विषम संख्याएँ हैं, इसलिए योग ${n}² = ${v}।`] };
  },
  // Pattern: repunit squares
  (r) => {
    const k = pick(r, [3, 4, 5]), sq = { 3: '12321', 4: '1234321', 5: '123454321' }[k], ones = '1'.repeat(k);
    return { chapter: 'Pattern', topic: 'Number patterns', difficulty: M, correct: sq, wrong: [{ 3: '12221', 4: '1234421', 5: '123444321' }[k], { 3: '11211', 4: '1233321', 5: '123456321' }[k], { 3: '12331', 4: '1243421', 5: '123453321' }[k]],
      en: [`11 × 11 = 121 and 111 × 111 = 12321. What is ${ones} × ${ones}?`, `The digits rise from 1 to ${k} and fall back: ${sq}.`],
      hi: [`11 × 11 = 121 और 111 × 111 = 12321। ${ones} × ${ones} कितना है?`, `अंक 1 से ${k} तक बढ़कर वापस घटते हैं: ${sq}।`] };
  },
  // Number system: place value
  (r) => {
    const digits = Array.from({ length: 7 }, (_, i) => (i === 0 ? int(r, 1, 9) : int(r, 0, 9)));
    const pos = int(r, 2, 5), d = digits[6 - pos]; if (d === 0 || digits.filter((x) => x === d).length > 1) return null;
    const n = Number(digits.join('')), v = d * 10 ** pos;
    return { chapter: 'Number System', topic: 'Place value', difficulty: M, correct: v, wrong: [d, d * 10 ** (pos - 1), d * 10 ** (pos + 1), v + d].filter((x) => x !== v), fmt: inr,
      en: [`What is the place value of ${d} in ${inr(n)}?`, `${d} is in the ${PLACE[pos]} place, so its place value is ${d} × ${inr(10 ** pos)} = ${inr(v)} (its face value is ${d}).`],
      hi: [`${inr(n)} में ${d} का स्थानीय मान क्या है?`, `${d} ${PLACE_HI[pos]} के स्थान पर है, इसलिए स्थानीय मान ${d} × ${inr(10 ** pos)} = ${inr(v)} (जातीय मान ${d})।`] };
  },
  // Number system: rounding
  (r) => {
    const n = int(r, 12000, 98000) + int(r, 1, 999), to = pick(r, [100, 1000]), v = Math.round(n / to) * to;
    if (n % to === to / 2) return null;
    return { chapter: 'Number System', topic: 'Rounding off', difficulty: E, correct: v, wrong: [v + to, v - to, Math.floor(n / 10) * 10, Math.floor(n / to) * to === v ? v + to * 2 : Math.floor(n / to) * to], fmt: inr,
      en: [`Round off ${inr(n)} to the nearest ${to === 100 ? 'hundred' : 'thousand'}.`, `Look at the ${to === 100 ? 'tens' : 'hundreds'} digit: ${inr(n)} is nearer to ${inr(v)}.`],
      hi: [`${inr(n)} को निकटतम ${to === 100 ? 'सैकड़े' : 'हज़ार'} में पूर्णांकित कीजिए।`, `${to === 100 ? 'दहाई' : 'सैकड़े'} का अंक देखिए: ${inr(n)} ${inr(v)} के अधिक निकट है।`] };
  },
  // Number system: Indian and international systems
  (r) => {
    const n = int(r, 1000000, 9999999), intl = n.toLocaleString('en-US');
    return { chapter: 'Number System', topic: 'Indian and international systems', difficulty: M, correct: intl, wrong: [inr(n), `${Math.floor(n / 1000)},${String(n % 1000).padStart(3, '0')}`, (n * 10).toLocaleString('en-US')],
      en: [`How is ${inr(n)} (Indian system) written with commas in the international system?`, `The international system groups digits in threes from the right: ${intl}.`],
      hi: [`भारतीय पद्धति की संख्या ${inr(n)} को अंतरराष्ट्रीय पद्धति में अल्पविराम लगाकर कैसे लिखेंगे?`, `अंतरराष्ट्रीय पद्धति में दाएँ से तीन-तीन अंकों के समूह बनते हैं: ${intl}।`] };
  },
  // Operation on numbers: greatest and smallest numbers
  (r) => {
    const ds = new Set(); while (ds.size < 4) ds.add(int(r, 0, 9)); const d = [...ds]; if (!d.some((x) => x)) return null;
    const big = Number([...d].sort((a, b) => b - a).join('')); const asc = [...d].sort((a, b) => a - b); if (asc[0] === 0) [asc[0], asc[1]] = [asc[1], asc[0]];
    const small = Number(asc.join('')), v = big + small;
    return { chapter: 'Operation on Numbers', topic: 'Forming numbers', difficulty: M, correct: v, wrong: [big - small, v + 9, v - 90, big + Number([...d].sort((a, b) => a - b).join(''))].filter((x) => x !== v), fmt: inr,
      en: [`Using each of the digits ${d.join(', ')} exactly once, find the sum of the greatest and the smallest 4-digit numbers.`, `Greatest ${inr(big)}, smallest ${inr(small)}${d.includes(0) ? ' (a number cannot begin with 0)' : ''}. Sum ${inr(v)}.`],
      hi: [`अंकों ${d.join(', ')} में से हर एक का ठीक एक बार प्रयोग करके बनी सबसे बड़ी और सबसे छोटी 4 अंकों की संख्याओं का योग ज्ञात कीजिए।`, `सबसे बड़ी ${inr(big)}, सबसे छोटी ${inr(small)}${d.includes(0) ? ' (संख्या 0 से शुरू नहीं होती)' : ''}। योग ${inr(v)}।`] };
  },
  // Operation on numbers: successor/predecessor
  (r) => {
    const base = pick(r, [10000, 100000, 1000000, 50000, 200000]), pred = r() < 0.5, v = pred ? base - 1 : base + 1;
    return { chapter: 'Operation on Numbers', topic: 'Successor and predecessor', difficulty: E, correct: v, wrong: [pred ? base + 1 : base - 1, base - 10, base * 10 - 1, base + 10], fmt: inr,
      en: [`What is the ${pred ? 'predecessor' : 'successor'} of ${inr(base)}?`, `The ${pred ? 'predecessor is 1 less' : 'successor is 1 more'}: ${inr(v)}.`],
      hi: [`${inr(base)} की ${pred ? 'पूर्ववर्ती' : 'परवर्ती'} संख्या क्या है?`, `${pred ? 'पूर्ववर्ती 1 कम' : 'परवर्ती 1 अधिक'} होती है: ${inr(v)}।`] };
  },
  // Geometry shapes: faces, edges, vertices
  (r) => {
    const [en, hi, f, e, v] = pick(r, SOLIDS), which = pick(r, [['faces', 'फलक', f], ['edges', 'किनारे', e], ['vertices', 'शीर्ष', v]]);
    return { chapter: 'Geometry Shapes', topic: 'Solid shapes', difficulty: M, correct: which[2], wrong: [f, e, v, which[2] + 1, which[2] + 2].filter((x) => x !== which[2]),
      en: [`How many ${which[0]} does a ${en} have?`, `A ${en} has ${f} faces, ${e} edges and ${v} vertices.`],
      hi: [`एक ${hi} में कितने ${which[1]} होते हैं?`, `${hi} में ${f} फलक, ${e} किनारे और ${v} शीर्ष होते हैं।`] };
  },
];

function build(r, spec) {
  if (!spec) return null;
  const fmt = spec.fmt ?? String, hfmt = spec.hiFmt ?? fmt;
  const seen = new Set([fmt(spec.correct)]), wrong = [];
  for (const w of spec.wrong) { const f = fmt(w); if (!seen.has(f)) { seen.add(f); wrong.push(w); } if (wrong.length === 3) break; }
  if (wrong.length < 3) return null;
  return make(r, { section: S, chapter: spec.chapter, topic: spec.topic, difficulty: spec.difficulty, prompt: spec.en[0], correct: fmt(spec.correct), wrong: wrong.map(fmt), explanation: spec.en[1],
    hi: { prompt: spec.hi[0], correct: hfmt(spec.correct), wrong: wrong.map(hfmt), explanation: spec.hi[1] } });
}

export function maths6Set(r, setNo, seen, count) {
  const out = [];
  let g = (setNo * 3) % G.length;
  for (let i = 0; i < count; i++) {
    let q = null;
    for (let tries = 0; !q && tries < G.length; tries++) {
      const gen = G[g++ % G.length];
      try { q = unique(seen, () => { let x = null; for (let t = 0; !x && t < 40; t++) x = build(r, gen(r)); if (!x) throw new Error('none'); return x; }, 12); } catch { q = null; }
    }
    if (!q) throw new Error('maths6: could not make a new question');
    out.push(q);
  }
  return out;
}

const CHAPTER = {
  'Natural numbers': 'Operation on Numbers', 'LCM and HCF': 'LCM & HCF', 'Unitary method': 'Unitary Method', Fractions: 'Fractions',
  'Arranging fractions': 'Fractional Numbers', Decimals: 'Fractional Numbers', 'Ratio and proportion': 'Ratio and Proportion', 'Profit and loss': 'Profit and Loss',
  Simplification: 'Simplification', Average: 'Average', Percentage: 'Percentage', 'Simple interest': 'Simple Interest', 'Area and perimeter': 'Measurement',
  'Lines and angles': 'Types of Angles', Circle: 'Circle', 'Conversion of units': 'Conversion of Units', 'Roman numerals': 'Roman Numerals',
  'Volume of cube and cuboid': 'Volume of Cube/Cuboid', 'Prime and composite numbers': 'Prime and Composite', 'Plane figures': 'Plane Figures',
  'Speed and time': 'Speed and Time', Temperature: 'Temperature',
};
/** Gives a question from the AISSEE maths generators the RMS bulletin's chapter name. */
export function mapAisseeMaths(q) {
  const chapter = CHAPTER[q.topic];
  if (!chapter) throw new Error(`no RMS chapter for maths topic ${q.topic}`);
  return { ...q, chapter };
}
