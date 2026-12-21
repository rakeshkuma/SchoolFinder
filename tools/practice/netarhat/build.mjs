// Phase 7: builds the Netarhat question bank — 25 original practice sets of 20 questions (500 in all), five per
// subject of Paper 1 (Mental Ability, Hindi, Mathematics, Science, Social Studies) at Class 5 level — and writes them
// into practice.json. Usage: node build.mjs <path/to/practice.json>. Re-running replaces these sets, never duplicates.
import { readFileSync, writeFileSync } from 'node:fs';
import { check, fixed, int, mcq, pick, rng, shuffleFixed } from './core.mjs';
import { hindiSet } from './hindi.mjs';
import { GENERATORS as MATHS, mathsSet } from './maths.mjs';
import { GENERATORS as MENTAL, mentalSet } from './mental.mjs';
import { HINDI_MOCK_34, SCIENCE_MOCK, SCIENCE_MOCK_34, SOCIAL_MOCK, SOCIAL_MOCK_34, hindiMockSet } from './mock.mjs';
import { HINDI_MOCK_56, HINDI_MOCK_78, HINDI_MOCK_910, RELATIONS_LATE, SCIENCE_MOCK_56, SCIENCE_MOCK_78, SCIENCE_MOCK_910,
  SOCIAL_MOCK_56, SOCIAL_MOCK_78, SOCIAL_MOCK_910 } from './mock-late.mjs';
import { SCIENCE } from './science.mjs';
import { SOCIAL } from './social.mjs';

const file = process.argv[2];
const data = JSON.parse(readFileSync(file, 'utf8'));
const REVIEWED = '2026-10-30';
const r = rng(20261206); // the 2026-27 exam date, so the bank is the same on every run
const seen = new Set();

const fromRows = (rows, prefix, section, setNo) => rows
  .filter((_, i) => i % 5 === setNo - 1) // spread every topic across the five sets
  .map((row, i) => {
    const [topic, difficulty, en, enOpts, hi, hiOpts, answer, enWhy, hiWhy] = row;
    return shuffleFixed(r, fixed({ id: `${prefix}${setNo}-${String(i + 1).padStart(2, '0')}`, section, topic, difficulty,
      prompt: en, options: enOpts, answer, explanation: enWhy, hi: { prompt: hi, options: hiOpts, explanation: hiWhy } }));
  });

const SUBJECTS = [
  { key: 'mental-ability', name: 'Mental Ability', hindiName: 'मानसिक योग्यता', order: 300,
    about: 'number and letter series, coding, analogies, odd one out, directions, ranking, calendar and relations',
    make: (n) => ({ questions: mentalSet(r, n, seen), passages: [] }) },
  { key: 'hindi', name: 'Hindi', hindiName: 'हिंदी', order: 310,
    about: 'synonyms, antonyms, plurals, gender, idioms, one-word substitutes, spelling and a short passage, in Hindi',
    make: (n) => hindiSet(r, n) },
  { key: 'maths', name: 'Mathematics', hindiName: 'गणित', order: 320,
    about: 'place value, the four operations, LCM and HCF, fractions, decimals, measurement, time, money and word problems',
    make: (n) => ({ questions: mathsSet(r, n, seen), passages: [] }) },
  { key: 'science', name: 'Science', hindiName: 'विज्ञान', order: 330,
    about: 'plants, animals, the human body and health, materials, force and energy, light and sound, the Earth and space, and the environment',
    make: (n) => ({ questions: fromRows(SCIENCE, 'sc', 'Science', n), passages: [] }) },
  { key: 'social-studies', name: 'Social Studies', hindiName: 'सामाजिक अध्ययन', order: 340,
    about: 'Jharkhand, India\'s geography, history and government, maps and the globe, and our country\'s people and culture',
    make: (n) => ({ questions: fromRows(SOCIAL, 'ss', 'Social Studies', n), passages: [] }) },
];

const sets = [];
for (const s of SUBJECTS) {
  for (let n = 1; n <= 5; n++) {
    const content = s.make(n);
    content.questions.forEach(check);
    if (content.questions.length !== 20) throw new Error(`netarhat-${s.key}-${n}: ${content.questions.length} questions`);
    sets.push({
      slug: `netarhat-${s.key}-${n}`, examSlug: 'netarhat', category: 'ENTRANCE', kind: 'QUIZ', level: 'Class V',
      title: `Netarhat Paper 1 practice: ${s.name} ${n} (${s.hindiName})`,
      description: `20 original multiple-choice questions on ${s.about}, at the Class 5 level of the Netarhat entrance test`
        + `${s.key === 'hindi' ? '' : ', in English and Hindi'}. Paper 1 has 20 one-mark questions in each of five subjects in 2½ hours, so 30 minutes`
        + ' is a fair pace. Written by SchoolDhundo; these are not official questions, and the subjective Paper 2 is not covered here.',
      durationMinutes: 30, displayOrder: s.order + n, published: true, reviewedOn: REVIEWED, content,
    });
  }
}

// Ten full Paper 1 mock tests: 100 questions in the order of the 2026-27 advertisement (Mental Ability, Hindi,
// Mathematics, Science, Social Studies; 20 each, 1 mark, no negative marking), 2½ hours. Every question is new: the
// rule-based subjects skip anything already in a quiz (`seen`), and Hindi, Science and Social Studies come from
// mock.mjs. A separate seed keeps the quizzes above exactly as they were.
const rm = rng(20261207);
const fresh = (make) => {
  let topic;
  for (let i = 0; i < 400; i++) {
    let q;
    try { q = make(); } catch { continue; } // an unlucky draw without three distinct distractors
    topic = q.topic;
    const key = `${q.prompt}|${[...q.options].sort().join('|')}`;
    if (!seen.has(key)) {
      seen.add(key);
      return q;
    }
  }
  throw new Error(`mock: could not find a new question (${topic})`);
};
// The quizzes have used every square series that the Number series rule makes (2² to 10²), so mocks start at 7².
const bigSquares = () => {
  const s = int(rm, 7, 10), xs = [0, 1, 2, 3].map((i) => (s + i) ** 2), n = (s + 4) ** 2;
  return { topic: 'Number series', difficulty: 'MEDIUM', correct: n, wrong: [n - 1, n + 2, xs[3] + (xs[3] - xs[2]), (s + 4) * 2],
    en: [`What comes next? ${xs.join(', ')}, ?`, `These are squares: ${xs.map((x, i) => `${s + i}²`).join(', ')}; next is ${s + 4}² = ${n}.`],
    hi: [`आगे क्या आएगा? ${xs.join(', ')}, ?`, `ये वर्ग संख्याएँ हैं: ${xs.map((x, i) => `${s + i}²`).join(', ')}; अगली ${s + 4}² = ${n}।`] };
};
// The letter-value rule has only eight words and mocks 1 and 2 used the last new one, so mocks 3 and 4 use new words.
const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const letterValues = () => {
  const w = pick(rm, ['FAN', 'JAR', 'MAP', 'LOG', 'TOY', 'KEY', 'BUS', 'RAT']), v = w.split('').reduce((s, c) => s + A.indexOf(c) + 1, 0);
  const parts = w.split('').map((c) => `${c} = ${A.indexOf(c) + 1}`).join(', ');
  return { topic: 'Coding-decoding', difficulty: 'MEDIUM', correct: v, wrong: [v + 1, v - 2, v + 3, v + 10],
    en: [`If A = 1, B = 2, C = 3 and so on up to Z = 26, what is the total value of the letters of ${w}?`, `${parts}; total = ${v}.`],
    hi: [`यदि A = 1, B = 2, C = 3 … Z = 26 हो, तो ${w} के अक्षरों के मानों का योग क्या होगा?`, `${parts}; योग = ${v}।`] };
};
// Mocks 5–10 (setNo 10–15): the geometric and square series and the shared relations table are used up, so those three
// rules get their own questions: a "double it, then add" series, a series with alternating differences and RELATIONS_LATE.
const doublePlus = () => {
  const a = int(rm, 3, 9), c = pick(rm, [1, 2, 3]), xs = [a];
  while (xs.length < 4) xs.push(xs[xs.length - 1] * 2 + c);
  const n = xs[3] * 2 + c;
  return { topic: 'Number series', difficulty: 'MEDIUM', correct: n, wrong: [n + 1, n - c, 2 * xs[3] - xs[2], 2 * n],
    en: [`What comes next? ${xs.join(', ')}, ?`, `Each number is double the one before, plus ${c}: ${xs[3]} × 2 + ${c} = ${n}.`],
    hi: [`आगे क्या आएगा? ${xs.join(', ')}, ?`, `हर संख्या पिछली की दुगुनी जमा ${c} है: ${xs[3]} × 2 + ${c} = ${n}।`] };
};
const upDown = () => {
  const p = int(rm, 4, 9), q = int(rm, 1, 3), a = int(rm, 2, 20), xs = [a];
  while (xs.length < 6) xs.push(xs[xs.length - 1] + (xs.length % 2 ? p : -q));
  const n = xs[5] + p;
  return { topic: 'Number series', difficulty: 'MEDIUM', correct: n, wrong: [xs[5] - q, n + 1, n + 2, xs[5] + p - q],
    en: [`What comes next? ${xs.join(', ')}, ?`, `The numbers go up by ${p} and down by ${q} in turn; next is ${xs[5]} + ${p} = ${n}.`],
    hi: [`आगे क्या आएगा? ${xs.join(', ')}, ?`, `संख्याएँ बारी-बारी से ${p} बढ़ती और ${q} घटती हैं; अगली ${xs[5]} + ${p} = ${n}।`] };
};
const lateRelation = (setNo) => {
  const [en, hi, a, ah, w, wh, why, whyHi] = RELATIONS_LATE[setNo - 10];
  return { topic: 'Blood relations', difficulty: 'MEDIUM', correct: a, wrong: w, hiMap: Object.fromEntries([[a, ah], ...w.map((x, i) => [x, wh[i]])]),
    en: [en, why], hi: [hi, whyHi] };
};
const mockMental = (setNo) => MENTAL.map((g, i) => fresh(() => {
  const late = setNo >= 10;
  const x = late && i === 1 ? doublePlus() : late && i === 3 ? upDown() : late && i === 17 ? lateRelation(setNo)
    : i === 3 ? bigSquares() : i === 6 && setNo > 7 ? letterValues() : g(rm, setNo);
  const hiFmt = x.hiMap ? (v) => x.hiMap[v] ?? String(v) : undefined;
  return mcq(rm, { id: 'x', section: 'Mental Ability', topic: x.topic, difficulty: x.difficulty, prompt: x.en[0], correct: x.correct,
    wrong: x.wrong, explanation: x.en[1], hi: { prompt: x.hi[0], explanation: x.hi[1], fmt: hiFmt } });
}));
// The primes rule (index 18) has only eight ranges and mocks 1 and 2 used the last new one, so mocks 3 and 4 ask instead
// which of four numbers is prime; the three wrong options are odd numbers that are not prime.
const primeChoice = () => {
  const p = pick(rm, [23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97]);
  const wrong = [];
  while (wrong.length < 3) {
    const c = pick(rm, [21, 27, 33, 39, 49, 51, 57, 63, 69, 77, 81, 87, 91, 93]);
    if (!wrong.includes(c)) wrong.push(c);
  }
  const f = (n) => { for (let d = 3; ; d += 2) if (n % d === 0) return `${n} = ${d} × ${n / d}`; };
  return { topic: 'Prime numbers', difficulty: 'MEDIUM', correct: p, wrong,
    en: ['Which of these numbers is a prime number?', `${p} can be divided exactly only by 1 and itself. The others are not prime: ${wrong.map(f).join(', ')}.`],
    hi: ['इनमें से कौन-सी संख्या अभाज्य है?', `${p} केवल 1 और स्वयं से पूरी-पूरी विभाजित होती है। बाक़ी अभाज्य नहीं हैं: ${wrong.map(f).join(', ')}।`] };
};
const mockMaths = (late) => MATHS.map((g, i) => fresh(() => {
  const x = late && i === 18 ? primeChoice() : g(rm);
  return mcq(rm, { id: 'x', section: 'Mathematics', topic: x.topic, difficulty: x.difficulty, prompt: x.en[0], correct: x.correct,
    wrong: x.wrong, explanation: x.en[1], fmt: x.fmt, hi: { prompt: x.hi[0], explanation: x.hi[1], fmt: x.hiFmt ?? x.fmt } });
}));
const mockRows = (rows, section, k) => rows.filter((_, i) => i % 2 === k).map((row) => {
  const [topic, difficulty, en, enOpts, hi, hiOpts, answer, enWhy, hiWhy] = row;
  return shuffleFixed(rm, fixed({ id: 'x', section, topic, difficulty, prompt: en, options: enOpts, answer, explanation: enWhy,
    hi: { prompt: hi, options: hiOpts, explanation: hiWhy } }));
});
// Mocks 3 and 4 (added 3 Dec 2026) and 5 to 10 (added 21 Dec 2026) come after the earlier ones and each pair uses its
// own tables, so the earlier mocks stay exactly as they were.
const TABLES = {
  1: [undefined, SCIENCE_MOCK, SOCIAL_MOCK], 3: [HINDI_MOCK_34, SCIENCE_MOCK_34, SOCIAL_MOCK_34],
  5: [HINDI_MOCK_56, SCIENCE_MOCK_56, SOCIAL_MOCK_56], 7: [HINDI_MOCK_78, SCIENCE_MOCK_78, SOCIAL_MOCK_78],
  9: [HINDI_MOCK_910, SCIENCE_MOCK_910, SOCIAL_MOCK_910],
};
for (let n = 1; n <= 10; n++) {
  const late = n > 2, k = (n - 1) % 2, [hindiT, scienceT, socialT] = TABLES[n - k];
  const hindi = hindiMockSet(rm, k, hindiT);
  const parts = [mockMental(5 + n), hindi.questions, mockMaths(late), mockRows(scienceT, 'Science', k), mockRows(socialT, 'Social Studies', k)];
  parts.forEach((p, i) => { if (p.length !== 20) throw new Error(`mock ${n}, part ${i + 1}: ${p.length} questions`); });
  const questions = parts.flat().map((q, i) => check({ ...q, id: `q${i + 1}` }));
  sets.push({
    slug: `netarhat-paper1-mock-${n}`, examSlug: 'netarhat', category: 'ENTRANCE', kind: 'MOCK', level: 'Class V',
    title: `Netarhat Paper 1 full mock test ${n} (पूर्ण मॉक टेस्ट ${n})`,
    description: 'A full-length practice paper in the Paper 1 pattern of the 2026-27 advertisement: 100 objective questions, 1 mark each,'
      + ' in 2½ hours — Mental Ability 1–20, Hindi 21–40, Mathematics 41–60, Science 61–80 and Social Studies 81–100. No marks are taken'
      + ' off for wrong answers. Hindi is in Hindi; the other subjects can be read in English or Hindi. Paper 1 is qualifying; the written'
      + ' Paper 2 is not covered here. Written by SchoolDhundo for practice; these are not official or previous-year questions.',
    durationMinutes: 150, marksPerQuestion: 1, negativeMarks: 0, displayOrder: 290 + n, published: true, reviewedOn: n > 4 ? '2026-12-21' : late ? '2026-12-03' : '2026-11-15',
    content: { questions, passages: hindi.passages },
  });
}

// Sets keep their place in the file (a small diff); new ones go after the last Netarhat set.
const bySlug = new Map(sets.map((s) => [s.slug, s]));
const kept = data.sets.map((s) => bySlug.get(s.slug) ?? s);
const added = sets.filter((s) => !data.sets.some((x) => x.slug === s.slug));
const last = kept.findLastIndex((s) => s.examSlug === 'netarhat');
data.sets = last < 0 ? [...kept, ...added] : [...kept.slice(0, last + 1), ...added, ...kept.slice(last + 1)];
writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
const total = sets.reduce((n, s) => n + s.content.questions.length, 0);
console.log(`${sets.length} Netarhat sets, ${total} questions; practice.json now has ${data.sets.length} sets`);
