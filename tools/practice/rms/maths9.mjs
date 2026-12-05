// RMS CET Class IX Mathematics (Class VIII standard; the Class IX paper is in English only): rule-generated original
// questions over the topics in chapter 7 of the NTA RMS CET-2026 bulletin. Every answer is computed; `chapter` is the
// bulletin's topic name.
import { inr, int, pick, unique } from '../netarhat/core.mjs';
import { E, H, M, make } from './util.mjs';

const S = 'Mathematics';
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const fr = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d) || 1; n /= g; d /= g; return d === 1 ? `${n}` : `${n}/${d}`; };
const rs = (n) => `₹${inr(n)}`;
const roman = (n) => [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]
  .reduce((s, [v, l]) => { while (n >= v) { s += l; n -= v; } return s; }, '');
const sq = (x) => `${inr(x)} cm²`, cu = (x) => `${inr(x)} cm³`;

const G = [
  // Rational numbers
  (r) => { const a = int(r, 1, 7), b = pick(r, [3, 4, 5, 6, 8]), c = int(r, 1, 7), d = pick(r, [3, 4, 6, 9, 12]); if (b === d || a % b === 0 || c % d === 0) return null;
    const n = -a * d + c * b, den = b * d;
    return { chapter: 'Rational Numbers', topic: 'Adding rational numbers', difficulty: M, correct: fr(n, den), wrong: [fr(-a + c, b + d), fr(a * d + c * b, den), fr(-n, den), fr(n + b, den)],
      en: [`Find (−${a}/${b}) + (${c}/${d}).`, `Use the common denominator ${den}: (−${a * d} + ${c * b})/${den} = ${n}/${den} = ${fr(n, den)}.`] }; },
  (r) => { const a = int(r, 2, 9), b = int(r, 2, 11); if (gcd(a, b) !== 1) return null; const inv = r() < 0.5;
    return { chapter: 'Rational Numbers', topic: 'Inverses', difficulty: E, correct: inv ? `${b}/${a}` : `${a}/${b}`, wrong: inv ? [`−${b}/${a}`, `−${a}/${b}`, `${a}/${b}`] : [`−${a}/${b}`, `${b}/${a}`, `−${b}/${a}`],
      en: [`What is the ${inv ? 'multiplicative' : 'additive'} inverse of −${a}/${b}?`, inv ? `The multiplicative inverse (reciprocal) gives a product of 1: (−${a}/${b}) × (−${b}/${a}) = 1, so it is −${b}/${a}.` : `The additive inverse gives a sum of 0: −${a}/${b} + ${a}/${b} = 0.`] }; },
  // Integers
  (r) => { const a = int(r, 4, 15), b = int(r, 3, 12), c = int(r, 10, 60), v = (-a) * (-b) - c;
    return { chapter: 'Integers', topic: 'Operations on integers', difficulty: E, correct: v, wrong: [-(a * b) - c, a * b + c, -(a * b) + c],
      en: [`Find the value of (−${a}) × (−${b}) − ${c}.`, `(−${a}) × (−${b}) = +${a * b}; ${a * b} − ${c} = ${v}.`] }; },
  // Exponents
  (r) => { const b = pick(r, [2, 3, 5]), m = int(r, 3, 9), n = int(r, 2, 6), p = int(r, 4, m + n - 1), e = m + n - p, v = b ** e;
    return { chapter: 'Exponents', topic: 'Laws of exponents', difficulty: M, correct: inr(v), wrong: [inr(b ** (e + 1)), inr(b ** Math.max(e - 1, 0)), inr(b ** (m * n - p) > 1e7 ? b * e : b ** (m * n - p)), inr(e * b)],
      en: [`Simplify: ${b}^${m} × ${b}^${n} ÷ ${b}^${p}`, `Add the powers when multiplying and subtract when dividing: ${b}^(${m} + ${n} − ${p}) = ${b}^${e} = ${inr(v)}.`] }; },
  (r) => { const b = pick(r, [2, 3, 4, 5, 10]), n = int(r, 1, 3);
    return { chapter: 'Exponents', topic: 'Negative exponents', difficulty: M, correct: `1/${b ** n}`, wrong: [`−${b ** n}`, `−${b * n}`, `1/${b * n}`],
      en: [`What is the value of ${b}^(−${n})?`, `a^(−n) = 1/aⁿ, so ${b}^(−${n}) = 1/${b}^${n} = 1/${b ** n}.`] }; },
  (r) => { const m = int(r, 11, 99) / 10, e = int(r, 4, 7), v = (m / 10 ** e).toFixed(e + 1).replace(/0+$/, '');
    return { chapter: 'Exponents', topic: 'Standard form', difficulty: H, correct: `${m} × 10^(−${e})`, wrong: [`${m} × 10^(−${e + 1})`, `${m} × 10^${e}`, `${Math.round(m * 10)} × 10^(−${e - 2})`],
      en: [`Write ${v} in standard form.`, `Move the decimal point ${e} places to the right to get ${m}, so ${v} = ${m} × 10^(−${e}).`] }; },
  // Squares and square roots
  (r) => { const n = int(r, 21, 99), s = n * n;
    return { chapter: 'Squares and Square Roots', topic: 'Square roots', difficulty: M, correct: n, wrong: [n + 1, n - 1, n + 10, n - 10].filter((x) => x * x !== s),
      en: [`Find √${inr(s)}.`, `${n} × ${n} = ${inr(s)}, so √${inr(s)} = ${n}.`] }; },
  (r) => { const k = pick(r, [2, 3, 5, 6, 7]), m = int(r, 3, 12), n = k * m * m; if (Number.isInteger(Math.sqrt(n))) return null;
    return { chapter: 'Squares and Square Roots', topic: 'Making a perfect square', difficulty: H, correct: k, wrong: [2, 3, 5, 6, 7, 10].filter((x) => x !== k),
      en: [`By what smallest number must ${inr(n)} be multiplied to get a perfect square?`, `${inr(n)} = ${k} × ${m}², so multiplying by ${k} gives ${k}² × ${m}² = (${k * m})² = ${inr(n * k)}.`] }; },
  // Cubes and cube roots
  (r) => { const n = int(r, 11, 30), c = n ** 3;
    return { chapter: 'Cubes and Cube Roots', topic: 'Cube roots', difficulty: M, correct: n, wrong: [n + 1, n - 1, n + 2, n * 3],
      en: [`Find the cube root of ${inr(c)}.`, `${n} × ${n} × ${n} = ${inr(c)}, so ∛${inr(c)} = ${n}.`] }; },
  (r) => { const k = pick(r, [2, 3, 5]), m = int(r, 2, 6), n = k * k * m ** 3;
    return { chapter: 'Cubes and Cube Roots', topic: 'Making a perfect cube', difficulty: H, correct: k, wrong: [k * k, 2, 3, 5, 4].filter((x) => x !== k),
      en: [`What is the smallest number by which ${inr(n)} must be multiplied to make it a perfect cube?`, `${inr(n)} = ${k}² × ${m}³. One more ${k} makes ${k}³ × ${m}³ = (${k * m})³ = ${inr(n * k)}.`] }; },
  // Algebraic identities
  (r) => { const a = pick(r, [100, 50, 200]), b = int(r, 1, 9), minus = r() < 0.5, x = minus ? a - b : a + b, v = x * x;
    return { chapter: 'Algebraic Expressions and Identities', topic: 'Using identities', difficulty: M, correct: inr(v), wrong: [inr(a * a + b * b), inr(v + 2 * a * b), inr(v - b * b)].concat(inr(a * a - b * b)),
      en: [`Using an identity, find ${x}².`, `${x}² = (${a} ${minus ? '−' : '+'} ${b})² = ${a}² ${minus ? '−' : '+'} 2 × ${a} × ${b} + ${b}² = ${inr(a * a)} ${minus ? '−' : '+'} ${inr(2 * a * b)} + ${b * b} = ${inr(v)}.`] }; },
  (r) => { const s = pick(r, [100, 200, 50]), a = int(r, Math.ceil(s / 2) + 3, s - 3), b = s - a, v = a * a - b * b;
    return { chapter: 'Algebraic Expressions and Identities', topic: 'a² − b²', difficulty: M, correct: inr(v), wrong: [inr((a - b) ** 2), inr(v + 100), inr(s * s)],
      en: [`Find ${a}² − ${b}² without squaring each number.`, `a² − b² = (a + b)(a − b) = ${s} × ${a - b} = ${inr(v)}.`] }; },
  (r) => { const x = int(r, 2, 6), a = int(r, 2, 5), b = int(r, 1, 9), c = int(r, 1, 9), v = a * x * x - b * x + c;
    return { chapter: 'Algebraic Expressions and Identities', topic: 'Value of an expression', difficulty: E, correct: v, wrong: [a * x * x + b * x + c, a * x - b * x + c, v + 2 * b * x, (a * x) ** 2 - b * x + c],
      en: [`Find the value of ${a}x² − ${b}x + ${c} when x = ${x}.`, `${a}(${x})² − ${b}(${x}) + ${c} = ${a * x * x} − ${b * x} + ${c} = ${v}.`] }; },
  // Factorisation
  (r) => { const p = int(r, 1, 9), q = int(r, 1, 9) * (r() < 0.5 ? -1 : 1); if (p === -q || p === q) return null;
    const b = p + q, c = p * q, t = (k) => (k < 0 ? `(x − ${-k})` : `(x + ${k})`), expr = `x² ${b < 0 ? '−' : '+'} ${Math.abs(b)}x ${c < 0 ? '−' : '+'} ${Math.abs(c)}`;
    if (b === 0) return null;
    return { chapter: 'Factorisation', topic: 'Factorising trinomials', difficulty: H, correct: `${t(p)}${t(q)}`, wrong: [`${t(-p)}${t(-q)}`, `${t(p)}${t(-q)}`, `${t(-p)}${t(q)}`],
      en: [`Factorise: ${expr}`, `Find two numbers with product ${c} and sum ${b}: ${p} and ${q}. So ${expr} = ${t(p)}${t(q)}.`] }; },
  // Linear equations
  (r) => { const x = int(r, -6, 12), a = int(r, 3, 9), c = int(r, 1, a - 1), b = int(r, -15, 20), d = (a - c) * x + b;
    return { chapter: 'Linear Equations', topic: 'Solving equations', difficulty: M, correct: x, wrong: [x + 1, -x || 2, x - 2, x + 3].filter((y) => y !== x),
      en: [`Solve: ${a}x ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${c}x ${d < 0 ? '−' : '+'} ${Math.abs(d)}`, `${a}x − ${c}x = ${d < 0 ? `(${d})` : d} ${b < 0 ? '+' : '−'} ${Math.abs(b)} → ${a - c}x = ${d - b} → x = ${x}.`] }; },
  (r) => { const n = int(r, 3, 4), first = int(r, 11, 60), step = pick(r, [1, 2]), sum = Array.from({ length: n }, (_, i) => first + i * step).reduce((s, x) => s + x, 0);
    const kind = step === 1 ? 'consecutive whole numbers' : first % 2 ? 'consecutive odd numbers' : 'consecutive even numbers';
    return { chapter: 'Linear Equations', topic: 'Word problems', difficulty: M, correct: first + (n - 1) * step, wrong: [first, first + step, first + n * step, first + (n - 1) * step + 1].filter((y) => y !== first + (n - 1) * step),
      en: [`The sum of ${n} ${kind} is ${sum}. What is the largest of them?`, `Let them be x, x + ${step}, …; ${n}x + ${(step * n * (n - 1)) / 2} = ${sum} → x = ${first}. The largest is ${first + (n - 1) * step}.`] }; },
  // Percentage, profit and loss, discount
  (r) => { const mp = int(r, 8, 60) * 50, d = pick(r, [5, 10, 15, 20, 25]), sp = mp * (100 - d) / 100; if (!Number.isInteger(sp)) return null;
    return { chapter: 'Profit and Loss', topic: 'Discount', difficulty: E, correct: sp, wrong: [mp - d, mp * d / 100, sp - 50, mp + mp * d / 100], fmt: rs,
      en: [`A school bag is marked ${rs(mp)}. A discount of ${d}% is given. What is the selling price?`, `Discount = ${d}% of ${mp} = ${rs(mp * d / 100)}; selling price = ${mp} − ${mp * d / 100} = ${rs(sp)}.`] }; },
  (r) => { const cp = int(r, 4, 40) * 25, p = pick(r, [8, 10, 12, 15, 20, 25]) * (r() < 0.7 ? 1 : -1), sp = cp + cp * p / 100; if (!Number.isInteger(sp)) return null;
    const pc = `${Math.abs(p)}% ${p > 0 ? 'profit' : 'loss'}`;
    return { chapter: 'Profit and Loss', topic: 'Profit and loss per cent', difficulty: M, correct: pc, wrong: [`${Math.abs(p)}% ${p > 0 ? 'loss' : 'profit'}`, `${Math.abs(p) + 5}% ${p > 0 ? 'profit' : 'loss'}`, `${Math.round(Math.abs(sp - cp) / sp * 1000) / 10}% ${p > 0 ? 'profit' : 'loss'}`],
      en: [`A cycle bought for ${rs(cp)} is sold for ${rs(sp)}. Find the profit or loss per cent.`, `${p > 0 ? 'Profit' : 'Loss'} = ${rs(Math.abs(sp - cp))}; per cent = ${Math.abs(sp - cp)} ÷ ${cp} × 100 = ${Math.abs(p)}% (always on the cost price).`] }; },
  (r) => { const base = int(r, 4, 20) * 50, p = pick(r, [10, 20, 25, 40, 50]), inc = r() < 0.5, v = inc ? base * (100 + p) / 100 : base * (100 - p) / 100;
    return { chapter: 'Percentage', topic: 'Percentage change', difficulty: E, correct: inr(v), wrong: [inr(inc ? base - base * p / 100 : base + base * p / 100), inr(base + p), inr(base * p / 100)],
      en: [`The number of students in a school was ${inr(base)}. It ${inc ? 'increased' : 'decreased'} by ${p}%. What is the new number?`, `${p}% of ${inr(base)} = ${inr(base * p / 100)}; ${inr(base)} ${inc ? '+' : '−'} ${inr(base * p / 100)} = ${inr(v)}.`] }; },
  // Simple and compound interest
  (r) => { const P = pick(r, [5000, 8000, 10000, 12000, 20000]), R = pick(r, [5, 10, 20]), A = P * (1 + R / 100) ** 2, CI = Math.round(A - P);
    return { chapter: 'SI and CI', topic: 'Compound interest', difficulty: H, correct: CI, wrong: [P * R * 2 / 100, CI + P * R / 100, Math.round(A), CI - 100], fmt: rs,
      en: [`Find the compound interest on ${rs(P)} for 2 years at ${R}% per annum, compounded annually.`, `Amount = ${P} × (1 + ${R}/100)² = ${rs(Math.round(A))}; CI = ${Math.round(A)} − ${P} = ${rs(CI)}. (Simple interest would be ${rs(P * R * 2 / 100)}.)`] }; },
  (r) => { const P = int(r, 4, 40) * 500, R = pick(r, [4, 5, 6, 8, 10, 12]), T = int(r, 2, 5), si = P * R * T / 100;
    return { chapter: 'SI and CI', topic: 'Simple interest', difficulty: E, correct: si, wrong: [si + P * R / 100, P * R / 100, si * 2, P + si], fmt: rs,
      en: [`Find the simple interest on ${rs(P)} at ${R}% per annum for ${T} years.`, `SI = P × R × T ÷ 100 = ${P} × ${R} × ${T} ÷ 100 = ${rs(si)}.`] }; },
  // Direct and inverse proportion
  (r) => { const [m1, d1, m2] = pick(r, [[12, 15, 20], [8, 9, 6], [10, 12, 15], [6, 20, 8], [15, 8, 12], [18, 10, 12], [24, 5, 20]]), d2 = m1 * d1 / m2;
    return { chapter: 'Direct and Inverse Proportion', topic: 'Inverse proportion', difficulty: M, correct: d2, wrong: [d1 * m2 / m1, d1 + m1 - m2, d2 + 2, d2 - 1].filter((x) => Number.isInteger(x) && x > 0), fmt: (x) => `${x} days`,
      en: [`${m1} workers can build a wall in ${d1} days. How many days will ${m2} workers take, working at the same rate?`, `More workers, fewer days (inverse proportion): ${m1} × ${d1} = ${m2} × d → d = ${d2}.`] }; },
  (r) => { const n1 = int(r, 3, 9), c1 = n1 * int(r, 12, 60), n2 = int(r, 10, 25), c2 = c1 / n1 * n2;
    return { chapter: 'Direct and Inverse Proportion', topic: 'Direct proportion', difficulty: E, correct: c2, wrong: [c2 + c1 / n1, c1 * n2, c2 - c1 / n1], fmt: rs,
      en: [`${n1} kg of sugar costs ${rs(c1)}. What will ${n2} kg cost?`, `Cost of 1 kg = ${c1} ÷ ${n1} = ${rs(c1 / n1)}; ${n2} kg = ${rs(c2)}.`] }; },
  // Time and work
  (r) => { const [a, b] = pick(r, [[6, 3], [12, 6], [10, 15], [20, 30], [12, 4], [24, 12], [18, 9], [30, 20], [40, 24], [36, 12]]), t = a * b / (a + b);
    return { chapter: 'Time and Work', topic: 'Working together', difficulty: H, correct: t, wrong: [(a + b) / 2, a + b, Math.abs(a - b), t + 1].filter((x) => x !== t && Number.isInteger(x)), fmt: (x) => `${x} days`,
      en: [`A can finish a piece of work in ${a} days and B in ${b} days. Working together, in how many days will they finish it?`, `In one day they do 1/${a} + 1/${b} = ${fr(a + b, a * b)} of the work, so together they need ${t} days.`] }; },
  // Distance, speed, time
  (r) => { const [s1, s2] = pick(r, [[40, 60], [30, 60], [20, 30], [60, 90], [45, 90], [36, 60]]), avg = 2 * s1 * s2 / (s1 + s2);
    return { chapter: 'Distance', topic: 'Average speed', difficulty: H, correct: avg, wrong: [(s1 + s2) / 2, s2 - s1, avg + 5], fmt: (x) => `${x} km/h`,
      en: [`A car goes from town P to town Q at ${s1} km/h and returns at ${s2} km/h. What is its average speed for the whole journey?`, `For equal distances, average speed = 2 × ${s1} × ${s2} ÷ (${s1} + ${s2}) = ${avg} km/h (not the simple average ${(s1 + s2) / 2}).`] }; },
  (r) => { const v = pick(r, [36, 54, 72, 90]), t = int(r, 2, 9) * 5, d = v * 5 / 18 * t;
    return { chapter: 'Distance', topic: 'Speed, distance and time', difficulty: M, correct: d, wrong: [v * t, d / 2, d + 100], fmt: (x) => `${inr(x)} m`,
      en: [`A scooter moves at ${v} km/h. How far does it go in ${t} seconds?`, `${v} km/h = ${v} × 5/18 = ${v * 5 / 18} m/s; distance = ${v * 5 / 18} × ${t} = ${inr(d)} m.`] }; },
  // Mensuration
  (r) => { const a = int(r, 6, 20), b = int(r, a + 2, 30), h = int(r, 4, 14), v = (a + b) * h / 2; if (!Number.isInteger(v)) return null;
    return { chapter: 'Mensuration', topic: 'Area of a trapezium', difficulty: M, correct: v, wrong: [(a + b) * h, a * b / 2, v + h, a * h + b], fmt: sq,
      en: [`The parallel sides of a trapezium are ${a} cm and ${b} cm, and the distance between them is ${h} cm. Find its area.`, `Area = ½ × (sum of parallel sides) × height = ½ × ${a + b} × ${h} = ${v} cm².`] }; },
  (r) => { const rad = pick(r, [7, 14, 21, 28, 35]), area = 22 * rad * rad / 7, c = 44 * rad / 7, ask = r() < 0.5;
    return { chapter: 'Area of Circle', topic: ask ? 'Area of a circle' : 'Circumference', difficulty: M, correct: ask ? area : c, wrong: ask ? [c, area / 2, 2 * area, area + rad] : [area, c / 2, c * 2, c + 7], fmt: ask ? sq : (x) => `${inr(x)} cm`,
      en: [`Find the ${ask ? 'area' : 'circumference'} of a circle of radius ${rad} cm. (Take π = 22/7.)`, ask ? `Area = πr² = 22/7 × ${rad} × ${rad} = ${inr(area)} cm².` : `Circumference = 2πr = 2 × 22/7 × ${rad} = ${inr(c)} cm.`] }; },
  (r) => { const rad = pick(r, [7, 14]), h = int(r, 5, 20), v = 22 * rad * rad * h / 7;
    return { chapter: 'Area/Volume', topic: 'Volume of a cylinder', difficulty: H, correct: v, wrong: [44 * rad * h / 7, v / 2, 22 * rad * h / 7, v + 154], fmt: cu,
      en: [`Find the volume of a cylinder of radius ${rad} cm and height ${h} cm. (Take π = 22/7.)`, `Volume = πr²h = 22/7 × ${rad} × ${rad} × ${h} = ${inr(v)} cm³.`] }; },
  (r) => { const l = int(r, 4, 15), b = int(r, 3, 12), h = int(r, 2, 10), sa = 2 * (l * b + b * h + h * l);
    return { chapter: 'Volume of Cube/Cuboid', topic: 'Surface area of a cuboid', difficulty: M, correct: sa, wrong: [l * b * h, l * b + b * h + h * l, 6 * l * b, sa + 2 * l], fmt: sq,
      en: [`Find the total surface area of a cuboid ${l} cm long, ${b} cm wide and ${h} cm high.`, `TSA = 2(lb + bh + hl) = 2(${l * b} + ${b * h} + ${h * l}) = ${sa} cm².`] }; },
  (r) => { const a = int(r, 3, 15), ask = r() < 0.5, v = ask ? a ** 3 : 6 * a * a;
    return { chapter: 'Volume of Cube/Cuboid', topic: ask ? 'Volume of a cube' : 'Surface area of a cube', difficulty: E, correct: v, wrong: ask ? [6 * a * a, 3 * a, a * a, a ** 3 + a] : [a ** 3, 4 * a * a, 12 * a, 6 * a], fmt: ask ? cu : sq,
      en: [`Find the ${ask ? 'volume' : 'total surface area'} of a cube of edge ${a} cm.`, ask ? `Volume = a³ = ${a}³ = ${a ** 3} cm³.` : `TSA = 6a² = 6 × ${a * a} = ${6 * a * a} cm².`] }; },
  (r) => { const kind = pick(r, ['litre', 'hectare', 'cm2']); const k = int(r, 2, 9);
    const [q, c, w, why] = kind === 'litre' ? [`How many litres of water will a tank of ${k} m³ hold?`, `${k * 1000} L`, [`${k * 100} L`, `${k * 10} L`, `${k * 10000} L`], `1 m³ = 1,000 L, so ${k} m³ = ${inr(k * 1000)} L.`]
      : kind === 'hectare' ? [`How many square metres are there in ${k} hectares?`, `${inr(k * 10000)} m²`, [`${inr(k * 1000)} m²`, `${inr(k * 100)} m²`, `${inr(k * 100000)} m²`], `1 hectare = 10,000 m², so ${k} hectares = ${inr(k * 10000)} m².`]
        : [`How many square centimetres are there in ${k} m²?`, `${inr(k * 10000)} cm²`, [`${inr(k * 100)} cm²`, `${inr(k * 1000)} cm²`, `${inr(k * 1000000)} cm²`], `1 m = 100 cm, so 1 m² = 100 × 100 = 10,000 cm²; ${k} m² = ${inr(k * 10000)} cm².`];
    return { chapter: 'Unit Conversion of Area/Volume', topic: 'Units of area and volume', difficulty: M, correct: c, wrong: w, en: [q, why] }; },
  // Lines and angles, parallel lines
  (r) => { const a = int(r, 20, 80), sup = r() < 0.5, v = (sup ? 180 : 90) - a;
    return { chapter: 'Lines and Angles', topic: sup ? 'Supplementary angles' : 'Complementary angles', difficulty: E, correct: v, wrong: [(sup ? 90 : 180) - a, 360 - a, v + 10].filter((x) => x > 0), fmt: (x) => `${x}°`,
      en: [`What is the ${sup ? 'supplement' : 'complement'} of ${a}°?`, `${sup ? 'Supplementary angles add up to 180°' : 'Complementary angles add up to 90°'}: ${sup ? 180 : 90} − ${a} = ${v}°.`] }; },
  (r) => { const a = int(r, 35, 140), kind = pick(r, ['alternate', 'co-interior', 'corresponding']), v = kind === 'co-interior' ? 180 - a : a; if (v === a && kind === 'co-interior') return null;
    return { chapter: 'Parallel Lines', topic: 'Angles made by a transversal', difficulty: M, correct: v, wrong: [kind === 'co-interior' ? a : 180 - a, 90 - Math.min(a, 89), 360 - a, v + 10].filter((x) => x > 0 && x !== v), fmt: (x) => `${x}°`,
      en: [`Two parallel lines are cut by a transversal. One of a pair of ${kind} angles is ${a}°. What is the other?`, kind === 'co-interior' ? `Co-interior angles on parallel lines add up to 180°: 180 − ${a} = ${v}°.` : `${kind[0].toUpperCase() + kind.slice(1)} angles on parallel lines are equal: ${v}°.`] }; },
  // Triangles
  (r) => { const a = int(r, 30, 80), b = int(r, 30, 80), c = 180 - a - b; if (c <= 10) return null; const ext = r() < 0.5;
    return { chapter: 'Triangle Properties', topic: ext ? 'Exterior angle property' : 'Angle sum property', difficulty: ext ? M : E, correct: ext ? a + b : c, wrong: ext ? [c, 180 - a, a + b + 10, 360 - a - b] : [a + b, 90 - (a > b ? b : a), c + 10, 360 - a - b], fmt: (x) => `${x}°`,
      en: ext ? [`Two interior angles of a triangle are ${a}° and ${b}°. What is the exterior angle at the third vertex?`, `An exterior angle equals the sum of the two interior opposite angles: ${a}° + ${b}° = ${a + b}°.`]
        : [`Two angles of a triangle are ${a}° and ${b}°. Find the third angle.`, `The angles of a triangle add up to 180°: 180 − ${a} − ${b} = ${c}°.`] }; },
  (r) => { const [a, b, c] = pick(r, [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 40, 41], [12, 16, 20]]), ask = pick(r, ['hyp', 'leg']);
    return { chapter: 'Triangle Properties', topic: 'Pythagoras property', difficulty: M, correct: ask === 'hyp' ? c : b, wrong: ask === 'hyp' ? [a + b, c + 1, b + 1, c - 1] : [c - a, b + 1, c + a, b - 1].filter((x) => x > 0), fmt: (x) => `${x} cm`,
      en: ask === 'hyp' ? [`The two shorter sides of a right-angled triangle are ${a} cm and ${b} cm. Find the longest side.`, `By Pythagoras, ${a}² + ${b}² = ${a * a + b * b} = ${c}², so the hypotenuse is ${c} cm.`]
        : [`The hypotenuse of a right-angled triangle is ${c} cm and one side is ${a} cm. Find the third side.`, `${c}² − ${a}² = ${c * c - a * a} = ${b}², so the third side is ${b} cm.`] }; },
  // Polygons and quadrilaterals
  (r) => { const n = pick(r, [5, 6, 8, 9, 10, 12]), ask = pick(r, ['interior', 'sum', 'diagonals']);
    const v = ask === 'interior' ? (n - 2) * 180 / n : ask === 'sum' ? (n - 2) * 180 : n * (n - 3) / 2;
    const w = ask === 'interior' ? [360 / n, (n - 1) * 180 / n, 180 - v + 10, v + 10, v - 15] : ask === 'sum' ? [n * 180, (n - 1) * 180, (n - 3) * 180, v + 90] : [n * (n - 1) / 2, n * (n - 3), n - 3, v + 2];
    const name = { 5: 'pentagon', 6: 'hexagon', 8: 'octagon', 9: 'nonagon', 10: 'decagon', 12: 'dodecagon (12 sides)' }[n];
    return { chapter: 'Polygons', topic: ask === 'diagonals' ? 'Diagonals' : 'Angles of polygons', difficulty: ask === 'diagonals' ? H : M, correct: v, wrong: w.filter((x) => Number.isInteger(x) && x > 0), fmt: ask === 'diagonals' ? String : (x) => `${x}°`,
      en: [ask === 'interior' ? `What is each interior angle of a regular ${name}?` : ask === 'sum' ? `What is the sum of the interior angles of a ${name}?` : `How many diagonals does a ${name} have?`,
        ask === 'interior' ? `Each interior angle = (n − 2) × 180° ÷ n = ${n - 2} × 180 ÷ ${n} = ${v}°.` : ask === 'sum' ? `Sum = (n − 2) × 180° = ${n - 2} × 180 = ${v}°.` : `Diagonals = n(n − 3)/2 = ${n} × ${n - 3} ÷ 2 = ${v}.`] }; },
  (r) => { const ext = pick(r, [20, 24, 30, 36, 40, 45, 60, 72]), n = 360 / ext;
    return { chapter: 'Polygons', topic: 'Exterior angles', difficulty: M, correct: n, wrong: [n + 1, n - 1, 180 / ext, n * 2].filter((x) => Number.isInteger(x) && x > 2),
      en: [`Each exterior angle of a regular polygon is ${ext}°. How many sides does it have?`, `The exterior angles of any polygon add up to 360°: 360 ÷ ${ext} = ${n} sides.`] }; },
  (r) => { const [p, q, s, t] = pick(r, [[1, 2, 3, 4], [2, 3, 4, 6], [3, 4, 5, 6], [1, 3, 5, 6], [2, 3, 5, 8], [4, 5, 6, 9]]), k = 360 / (p + q + s + t); if (!Number.isInteger(k)) return null;
    return { chapter: 'Quadrilaterals', topic: 'Angle sum of a quadrilateral', difficulty: M, correct: t * k, wrong: [p * k, t * k + 10, 180 / (p + q + s + t) * t, t * k - k].filter((x) => Number.isInteger(x)), fmt: (x) => `${x}°`,
      en: [`The angles of a quadrilateral are in the ratio ${p} : ${q} : ${s} : ${t}. Find the largest angle.`, `The angles add up to 360°; ${p + q + s + t} parts = 360°, 1 part = ${k}°; largest = ${t} × ${k} = ${t * k}°.`] }; },
  (r) => { const a = int(r, 50, 130); if (a === 90) return null;
    return { chapter: 'Quadrilaterals', topic: 'Parallelograms', difficulty: E, correct: 180 - a, wrong: [a, 360 - a, 90 - (a % 90)].filter((x) => x !== 180 - a), fmt: (x) => `${x}°`,
      en: [`One angle of a parallelogram is ${a}°. What is the angle next to it?`, `Adjacent angles of a parallelogram add up to 180°: 180 − ${a} = ${180 - a}°.`] }; },
  // Euler's formula, solid shapes
  (r) => { const [name, f, v, e] = pick(r, [['a hexagonal prism', 8, 12, 18], ['a pentagonal prism', 7, 10, 15], ['a square pyramid', 5, 5, 8], ['an octahedron', 8, 6, 12], ['a pentagonal pyramid', 6, 6, 10], ['a triangular prism', 5, 6, 9]]);
    const ask = pick(r, ['E', 'F', 'V']), ans = ask === 'E' ? e : ask === 'F' ? f : v;
    const given = ask === 'E' ? `${f} faces and ${v} vertices` : ask === 'F' ? `${v} vertices and ${e} edges` : `${f} faces and ${e} edges`;
    return { chapter: 'Euler\'s Formula', topic: 'F + V − E = 2', difficulty: M, correct: ans, wrong: [ans + 2, ans - 2, ans + 1, ans + 4].filter((x) => x > 0),
      en: [`A solid (${name}) has ${given}. How many ${{ E: 'edges', F: 'faces', V: 'vertices' }[ask]} does it have?`, `Euler's formula: F + V − E = 2 → ${f} + ${v} − ${e} = 2, so the answer is ${ans}.`] }; },
  // Probability
  (r) => { const red = int(r, 2, 9), blue = int(r, 2, 9), green = int(r, 1, 6), t = red + blue + green;
    return { chapter: 'Probability', topic: 'Probability of an event', difficulty: M, correct: fr(red, t), wrong: [fr(red, blue + green), fr(blue, t), `${red}/${t + 1}`, fr(red + 1, t)],
      en: [`A bag has ${red} red, ${blue} blue and ${green} green balls. One ball is drawn at random. What is the probability that it is red?`, `P(red) = red balls ÷ all balls = ${red}/${t}${fr(red, t) !== `${red}/${t}` ? ` = ${fr(red, t)}` : ''}.`] }; },
  (r) => { const [ev, n, why] = pick(r, [['a prime number', 3, 'The primes on a die are 2, 3 and 5.'], ['a number greater than 4', 2, 'Only 5 and 6 are greater than 4.'], ['an even number', 3, 'The even numbers are 2, 4 and 6.'], ['a multiple of 3', 2, 'The multiples of 3 are 3 and 6.'], ['a number less than 3', 2, 'Only 1 and 2 are less than 3.']]);
    return { chapter: 'Probability', topic: 'Throwing a die', difficulty: E, correct: fr(n, 6), wrong: [`${n}/5`, fr(6 - n, 6) === fr(n, 6) ? '1/6' : fr(6 - n, 6), fr(n + 1, 6), '1/6'].filter((x) => x !== fr(n, 6)),
      en: [`A fair die is thrown once. What is the probability of getting ${ev}?`, `${why} So the probability is ${n}/6${fr(n, 6) !== `${n}/6` ? ` = ${fr(n, 6)}` : ''}.`] }; },
  // Statistics, pie chart
  (r) => { const xs = Array.from({ length: 7 }, () => int(r, 10, 60)), sum = xs.reduce((s, x) => s + x, 0); if (sum % 7) return null; const mean = sum / 7;
    return { chapter: 'Average/Median/Mode', topic: 'Mean', difficulty: E, correct: mean, wrong: [mean + 1, mean - 2, [...xs].sort((a, b) => a - b)[3] === mean ? mean + 3 : [...xs].sort((a, b) => a - b)[3], sum / 6 % 1 ? mean + 4 : sum / 6],
      en: [`Find the mean of ${xs.join(', ')}.`, `Sum = ${sum}; mean = ${sum} ÷ 7 = ${mean}.`] }; },
  (r) => { const xs = Array.from({ length: 7 }, () => int(r, 10, 90)), s = [...xs].sort((a, b) => a - b), med = s[3]; if (new Set(xs).size < 7) return null;
    return { chapter: 'Average/Median/Mode', topic: 'Median', difficulty: M, correct: med, wrong: [xs[3], s[2], s[4], Math.round(xs.reduce((a, b) => a + b, 0) / 7)],
      en: [`Find the median of ${xs.join(', ')}.`, `In order: ${s.join(', ')}. The middle (4th) value is ${med}.`] }; },
  (r) => { const mode = int(r, 3, 9), xs = [mode, mode, mode, int(r, 1, 9), int(r, 1, 9), int(r, 1, 9), int(r, 1, 9)]; const c = (v) => xs.filter((x) => x === v).length; if (xs.some((x) => x !== mode && c(x) >= 3)) return null;
    const shown = xs.sort(() => r() - 0.5);
    return { chapter: 'Average/Median/Mode', topic: 'Mode', difficulty: E, correct: mode, wrong: [mode + 1, mode - 1, Math.max(...xs) === mode ? mode + 2 : Math.max(...xs), Math.min(...xs) === mode ? mode - 2 : Math.min(...xs)].filter((x) => x > 0),
      en: [`Find the mode of the goals scored in seven matches: ${shown.join(', ')}.`, `${mode} occurs most often (${c(mode)} times), so it is the mode.`] }; },
  (r) => { const total = pick(r, [120, 180, 240, 360, 720]), part = total / pick(r, [3, 4, 6, 8, 12]), angle = part / total * 360; if (!Number.isInteger(part)) return null;
    return { chapter: 'Pie Chart', topic: 'Central angle', difficulty: M, correct: angle, wrong: [angle * 2, part, angle + 30, 180 - angle].filter((x) => x > 0 && x !== angle), fmt: (x) => `${x}°`,
      en: [`In a survey of ${total} students, ${part} like hockey. What is the central angle for hockey in a pie chart?`, `Central angle = ${part}/${total} × 360° = ${angle}°.`] }; },
  // Data handling: class intervals
  (r) => { const lo = int(r, 1, 8) * 10, w = pick(r, [5, 10, 20]);
    return { chapter: 'Data Handling', topic: 'Class intervals', difficulty: E, correct: w, wrong: [lo, lo + w, w * 2, (lo + lo + w) / 2].filter((x) => x !== w),
      en: [`What is the size of the class interval ${lo}–${lo + w}?`, `Class size = upper limit − lower limit = ${lo + w} − ${lo} = ${w}.`] }; },
  // Divisibility
  (r) => { const a = int(r, 1, 9), b = int(r, 0, 9), c = int(r, 0, 9), s = a + b + c, x = (9 - (s % 9)) % 9; if (x === 0) return null;
    return { chapter: 'Divisibility', topic: 'Divisibility by 9', difficulty: M, correct: x, wrong: [(x + 3) % 9 || 9, (x + 1) % 10, (x + 5) % 10].filter((y) => y !== x),
      en: [`What smallest digit must replace * in ${a}${b}*${c} so that the number is divisible by 9?`, `The digit sum ${a} + ${b} + * + ${c} = ${s} + * must be a multiple of 9, so * = ${x}.`] }; },
  (r) => { const cands = shuffle4(r, int(r, 1000, 9999)), ok = cands.find((n) => n % 11 === 0); if (!ok || cands.filter((n) => n % 11 === 0).length !== 1) return null;
    return { chapter: 'Divisibility', topic: 'Divisibility by 11', difficulty: H, correct: ok, wrong: cands.filter((n) => n !== ok), fmt: String,
      en: ['Which of these numbers is divisible by 11?', `For ${ok}, the difference between the sums of alternate digits is a multiple of 11 (0 or 11), so it is divisible by 11.`] }; },
  // Temperature, Roman numerals, symmetry, practical geometry
  (r) => { const f = pick(r, [50, 59, 68, 77, 86, 95, 104, 113, 212, 32, 41]), c = (f - 32) * 5 / 9;
    return { chapter: 'Temperature °C/°F', topic: 'Celsius and Fahrenheit', difficulty: M, correct: c, wrong: [f - 32, (f - 32) * 9 / 5, c + 10, f / 2].filter((x) => Number.isInteger(x) && x !== c), fmt: (x) => `${x} °C`,
      en: [`Convert ${f} °F into degrees Celsius.`, `C = (F − 32) × 5/9 = (${f} − 32) × 5/9 = ${c} °C.`] }; },
  (r) => { const n = int(r, 1400, 2099), rn = roman(n);
    return { chapter: 'Roman Numerals', topic: 'Roman numerals', difficulty: M, correct: n, wrong: [n + 10, n - 100, n + 40, n - 9],
      en: [`Which number does the Roman numeral ${rn} stand for?`, `${rn} = ${n}.`] }; },
  (r) => { const [shape, n] = pick(r, [['a regular hexagon', 6], ['a square', 4], ['an equilateral triangle', 3], ['a rectangle (not a square)', 2], ['a regular pentagon', 5], ['a rhombus (not a square)', 2], ['a regular octagon', 8]]);
    return { chapter: 'Symmetry', topic: 'Lines of symmetry', difficulty: E, correct: n, wrong: [n + 1, n - 1 || n + 2, n * 2, 0].filter((x) => x !== n),
      en: [`How many lines of symmetry does ${shape} have?`, `${shape[0].toUpperCase() + shape.slice(1)} has ${n} lines of symmetry.`] }; },
  (r) => { const [q, a, w, why] = pick(r, [
    ['How many measurements are needed to construct a unique quadrilateral?', '5', ['3', '4', '6'], 'A quadrilateral has 10 parts (4 sides, 4 angles, 2 diagonals); 5 suitable measurements fix it.'],
    ['How many measurements are needed to construct a unique triangle?', '3', ['2', '4', '5'], 'Three suitable measurements (e.g. SSS, SAS, ASA) fix a triangle.'],
    ['Which of these sets of lengths CANNOT form a triangle?', '3 cm, 4 cm, 8 cm', ['5 cm, 6 cm, 7 cm', '3 cm, 4 cm, 5 cm', '6 cm, 6 cm, 6 cm'], 'The sum of any two sides must be more than the third; 3 + 4 < 8.'],
  ]);
    return { chapter: 'Practical Geometry', topic: 'Constructions', difficulty: M, correct: a, wrong: w, en: [q, why] }; },
  // Graphs
  (r) => { const x = int(r, 1, 9), axis = r() < 0.5;
    return { chapter: 'Graphs', topic: 'Points on axes', difficulty: E, correct: axis ? 'On the x-axis' : 'On the y-axis', wrong: axis ? ['On the y-axis', 'At the origin', 'Neither axis'] : ['On the x-axis', 'At the origin', 'Neither axis'],
      en: [`Where does the point ${axis ? `(${x}, 0)` : `(0, ${x})`} lie?`, `${axis ? 'Its y-coordinate is 0, so it lies on the x-axis.' : 'Its x-coordinate is 0, so it lies on the y-axis.'}`] }; },
  // Ratio and unitary method
  (r) => { const a = int(r, 2, 7), b = int(r, 2, 7); if (a === b) return null; const k = int(r, 20, 150) * 10, total = (a + b) * k;
    return { chapter: 'Ratio', topic: 'Dividing in a ratio', difficulty: E, correct: a * k, wrong: [b * k, total / 2, a * k + k, total / a], fmt: rs,
      en: [`Divide ${rs(total)} between Asha and Bina in the ratio ${a} : ${b}. How much does Asha get?`, `${a + b} parts = ${rs(total)}; 1 part = ${rs(k)}; Asha gets ${a} × ${k} = ${rs(a * k)}.`] }; },
  (r) => { const n = int(r, 4, 12), total = n * int(r, 15, 90), m = int(r, 13, 30), v = total / n * m;
    return { chapter: 'Unitary Method', topic: 'Unitary method', difficulty: E, correct: v, wrong: [v + total / n, total + m, v - total / n], fmt: rs,
      en: [`${n} pencil boxes cost ${rs(total)}. What is the cost of ${m} such boxes?`, `1 box = ${total} ÷ ${n} = ${rs(total / n)}; ${m} boxes = ${rs(v)}.`] }; },
];

function shuffle4(r, seed) {
  const base = seed - (seed % 11);
  const out = [base, base + int(r, 1, 10), base + 11 + int(r, 1, 10), base - int(r, 1, 10)];
  return out.sort(() => r() - 0.5);
}

function build(r, spec) {
  if (!spec) return null;
  const fmt = spec.fmt ?? String;
  const seen = new Set([fmt(spec.correct)]), wrong = [];
  for (const w of spec.wrong) { const f = fmt(w); if (!seen.has(f) && !/NaN|undefined|Infinity/.test(f)) { seen.add(f); wrong.push(w); } if (wrong.length === 3) break; }
  if (wrong.length < 3 || /NaN|undefined/.test(fmt(spec.correct))) return null;
  return make(r, { section: S, chapter: spec.chapter, topic: spec.topic, difficulty: spec.difficulty, prompt: spec.en[0], correct: fmt(spec.correct), wrong: wrong.map(fmt), explanation: spec.en[1] });
}

export function maths9Set(r, setNo, seen, count) {
  const out = [];
  let g = (setNo * 7) % G.length;
  for (let i = 0; i < count; i++) {
    let q = null;
    for (let tries = 0; !q && tries < G.length; tries++) {
      const gen = G[g++ % G.length];
      try { q = unique(seen, () => { let x = null; for (let t = 0; !x && t < 60; t++) x = build(r, gen(r)); if (!x) throw new Error('none'); return x; }, 12); } catch { q = null; }
    }
    if (!q) throw new Error('maths9: could not make a new question');
    out.push(q);
  }
  return out;
}
