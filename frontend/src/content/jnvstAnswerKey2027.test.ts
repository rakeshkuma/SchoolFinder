import { describe, expect, it } from 'vitest';
// The deployed nginx file itself, read through Vite (as utils/sectionAddress.nginx.test.ts does).
import conf from '../../nginx.conf?raw';
import { ANSWER_KEY as c, formatMarks, score, type Letter, type Marked } from './jnvstAnswerKey2027';

/**
 * The key as checked against the Set F (Hindi) booklet on 28 Nov 2026, question 1 to 80. A change to any answer must be
 * deliberate: update the builder (tools/practice/jnvst/answer-key-2027.mjs), this line and the page's "changes" note.
 */
const VERIFIED_KEY = 'BBBDDCADCCBBCDBDCDAB' + 'BACBCDBADBDCCBCCBBDA' + 'ACABBAAACCBBAABCBCBB' + 'CDACDCCACBACBACCCBCD';

const all = (pick: (n: number, answer: Letter) => Letter | null): Marked => {
  const m: Marked = {};
  c.questions.forEach((q) => { const l = pick(q.n, q.answer); if (l) m[q.n] = l; });
  return m;
};
const other = (l: Letter): Letter => (l === 'A' ? 'B' : 'A');

describe('the JNVST 2027 answer key content', () => {
  it('has all 80 questions, numbered in order, in four parts of 20, with the verified answers', () => {
    expect(c.questions).toHaveLength(80);
    expect(c.questions.map((q) => q.n)).toEqual(Array.from({ length: 80 }, (_, i) => i + 1));
    expect(c.sections.map((s) => [s.id, s.first, s.last])).toEqual([['mat', 1, 20], ['evs', 21, 40], ['arith', 41, 60], ['lang', 61, 80]]);
    for (const s of c.sections) expect(c.questions.filter((q) => q.section === s.id)).toHaveLength(20);
    expect(c.questions.map((q) => q.answer).join('')).toBe(VERIFIED_KEY);
  });

  it('explains every question in English and Hindi and says how it was checked', () => {
    for (const q of c.questions) {
      for (const text of [q.asks, q.answerText, q.why]) {
        expect(text.en.trim(), `question ${q.n}`).not.toBe('');
        expect(text.hi.trim(), `question ${q.n}`).not.toBe('');
      }
      expect(Object.keys(c.checks)).toContain(q.check);
    }
    // Every figure question (5–20) was compared with the printed figures.
    expect(c.questions.filter((q) => q.n >= 5 && q.n <= 20).every((q) => q.check === 'figure')).toBe(true);
  });

  it('fits the search result and never calls itself official', () => {
    expect(c.title.length).toBeLessThanOrEqual(60);
    expect(c.description.length).toBeLessThanOrEqual(160);
    expect(c.description).toMatch(/Unofficial/);
    expect(`${c.title} ${c.description} ${c.heading.en}`).not.toMatch(/official answer key/i);
  });

  it('says what each part asked, in both languages, and describes the printed PDF', () => {
    for (const s of c.sections) {
      expect(s.analysis.en.trim(), s.id).not.toBe('');
      expect(s.analysis.hi.trim(), s.id).not.toBe('');
    }
    expect(c.pdf.path).toMatch(/^\/downloads\/[a-z0-9-]+\.pdf$/);
    expect(c.pdf.pages).toBeGreaterThan(5);
    expect(c.pdf.kb).toBeGreaterThan(50);
  });

  it('is served by nginx revalidated, naming the page as the canonical copy (frontend/nginx.conf)', () => {
    const block = conf.slice(conf.indexOf(`location = ${c.pdf.path} {`), conf.indexOf('}', conf.indexOf(`location = ${c.pdf.path} {`)));
    expect(block).toContain('add_header Cache-Control "no-cache" always;');
    expect(block).toContain(`add_header Link "<https://$host${c.path}>; rel=\\"canonical\\"" always;`);
    expect(block).toContain('include /etc/nginx/snippets/security-headers.conf;');
  });
});

describe('score: estimated marks from the options marked', () => {
  it('gives 100 when every answer matches, with every qualifying mark met', () => {
    const r = score(all((_, a) => a));
    expect([r.correct, r.wrong, r.blank, r.marks]).toEqual([80, 0, 0, 100]);
    expect(r.sections.map((s) => s.marks)).toEqual([25, 25, 25, 25]);
    expect(r.qualifying.every((q) => q.met)).toBe(true);
  });

  it('gives nothing for blank answers and takes nothing off for wrong ones', () => {
    expect(score({}).marks).toBe(0);
    expect(score({}).blank).toBe(80);
    const wrong = score(all((_, a) => other(a)));
    expect([wrong.correct, wrong.wrong, wrong.marks]).toEqual([0, 80, 0]);
    expect(wrong.wrongNumbers).toHaveLength(80);
  });

  it('counts 1.25 a correct answer per part and checks 14 in Section 1, 7 in Arithmetic and 7 in Language', () => {
    // Questions 1–40 right, 41–60 wrong, 61–80 blank.
    const r = score(all((n, a) => (n <= 40 ? a : n <= 60 ? other(a) : null)));
    expect(r.marks).toBe(50);
    expect(r.sections.map((s) => [s.id, s.correct, s.wrong, s.blank, s.marks]))
      .toEqual([['mat', 20, 0, 0, 25], ['evs', 20, 0, 0, 25], ['arith', 0, 20, 0, 0], ['lang', 0, 0, 20, 0]]);
    expect(r.qualifying.map((q) => [q.min, q.marks, q.met])).toEqual([[14, 50, true], [7, 0, false], [7, 0, false]]);
    expect(r.wrongNumbers[0]).toBe(41);
  });

  it('meets a qualifying mark exactly at its minimum', () => {
    // 6 right in Arithmetic is 7.5 marks (≥ 7); 5 right is 6.25 (< 7).
    const six = score(all((n, a) => (n >= 41 && n <= 46 ? a : null)));
    const five = score(all((n, a) => (n >= 41 && n <= 45 ? a : null)));
    expect(six.qualifying[1]).toMatchObject({ marks: 7.5, met: true });
    expect(five.qualifying[1]).toMatchObject({ marks: 6.25, met: false });
  });

  it('prints marks the way the exam does', () => {
    expect(formatMarks(100)).toBe('100');
    expect(formatMarks(47.5)).toBe('47.5');
    expect(formatMarks(48.75)).toBe('48.75');
    expect(formatMarks(1.25)).toBe('1.25');
  });
});
