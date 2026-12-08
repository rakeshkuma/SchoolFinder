// @ts-expect-error The browser app has no Node types; Vitest runs this file in Node. The seed files are outside the Vite root.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { RMS_PREP_6, RMS_PREP_9, rmsPattern } from './rmsPrep';

type Q = { id: string; section: string; chapter?: string; topic: string; prompt: string; options: string[]; answer: number; explanation: string; hi?: { prompt: string; options: string[] }; passageId?: string };
type Set = { slug: string; examSlug: string; kind: string; level: string; durationMinutes: number; marksPerQuestion: number; negativeMarks: number; published: boolean; description: string; reviewedOn: string; content: { passages: { id: string }[]; questions: Q[] } };

const here = import.meta.url; // a variable, so Vite does not turn the URL below into an asset import
const seed = (name: string) => JSON.parse(readFileSync(new URL('../../../backend/src/main/resources/seed/' + name, here), 'utf8'));
const all: Set[] = seed('practice.json').sets;
const rms = all.filter((s) => s.examSlug === 'rms-cet');
const ORIGINAL = 'not official or previous-year questions';

describe.each([
  ['Class VI', RMS_PREP_6, ['English', 'Intelligence', 'Mathematics', 'General Knowledge'], [50, 50, 50, 50]],
  ['Class IX', RMS_PREP_9, ['English', 'Hindi', 'Social Science', 'Mathematics', 'Science'], [50, 20, 30, 50, 50]],
] as const)('RMS CET %s preparation page', (_, c, order, counts) => {
  const sets = rms.filter((s) => s.slug.startsWith(c.setPrefix!));
  const questions = sets.flatMap((s) => s.content.questions);

  it('has every bank question under a section and a bulletin topic chip of the page, and every chip has questions', () => {
    expect(sets.every((s) => s.level === c.level)).toBe(true);
    expect(c.sections.map((s) => s.section)).toEqual(order);
    for (const s of c.sections) {
      const bank = new Set(questions.filter((q) => q.section === s.section).map((q) => q.chapter));
      expect(new Set(s.topics.map((t) => t.topic)), s.section).toEqual(bank);
    }
  });

  it('has ten full mock tests in the bulletin pattern: 200 questions in section order, 150 minutes, 1 mark, no negative marking', () => {
    const mocks = sets.filter((s) => s.kind === 'MOCK');
    expect(mocks).toHaveLength(10);
    expect(mocks[0].slug).toBe(c.firstMock);
    for (const m of mocks) {
      expect([m.durationMinutes, m.marksPerQuestion, m.negativeMarks]).toEqual([150, 1, 0]);
      const sections = m.content.questions.map((q) => q.section);
      expect(sections).toHaveLength(200);
      let at = 0;
      order.forEach((name, i) => {
        expect(sections.slice(at, at + counts[i]).every((x) => x === name), `${m.slug} ${name}`).toBe(true);
        at += counts[i];
      });
    }
    expect(c.sections.map((s) => s.questions)).toEqual(counts);
  });

  it('never repeats a question within the class and keeps every set valid', () => {
    const keys = questions.map((q) => `${q.prompt}|${[...q.options].sort().join('|')}|${JSON.stringify((q as { figure?: unknown }).figure ?? null)}|${JSON.stringify((q as { optionFigures?: unknown }).optionFigures ?? null)}`);
    expect(new Set(keys).size).toBe(keys.length);
    for (const s of sets) {
      expect(s.published).toBe(true);
      expect(s.reviewedOn <= new Date().toISOString().slice(0, 10)).toBe(true);
      expect(s.description).toContain(ORIGINAL);
      expect(s.content.questions.length).toBeLessThanOrEqual(200);
      expect(new Set(s.content.questions.map((q) => q.id)).size).toBe(s.content.questions.length);
      for (const q of s.content.questions) {
        expect(q.answer >= 0 && q.answer < q.options.length, q.id).toBe(true);
        expect(new Set(q.options).size, `${s.slug}/${q.id}`).toBe(q.options.length);
        expect(q.explanation.length).toBeGreaterThan(0);
        expect(q.chapter, `${s.slug}/${q.id}`).toBeTruthy();
        if (q.hi) expect(q.hi.options).toHaveLength(q.options.length);
        if (q.passageId) expect(s.content.passages.some((p) => p.id === q.passageId)).toBe(true);
      }
    }
  });

  it('has a pattern table that adds up to 200 questions and 200 marks', () => {
    const cls = c === RMS_PREP_6 ? 6 : 9;
    const { rows, total } = rmsPattern(cls, 'en');
    expect(rows.map((r) => r.questions)).toEqual(counts);
    expect(rows.reduce((n, r) => n + Number(r.marks), 0)).toBe(200);
    expect(total).toEqual({ questions: 200, marks: 200, minutes: '150 min' });
    expect(rmsPattern(cls, 'hi').rows[0].label.startsWith('1. ')).toBe(true);
  });
});

describe('RMS CET practice bank', () => {
  it('is bilingual for Class VI except English, and English-only for Class IX', () => {
    const six = rms.filter((s) => s.level === RMS_PREP_6.level).flatMap((s) => s.content.questions);
    expect(six.filter((q) => q.section !== 'English').every((q) => q.hi)).toBe(true);
    expect(six.filter((q) => q.section === 'English').some((q) => q.hi)).toBe(false);
    const nine = rms.filter((s) => s.level === RMS_PREP_9.level).flatMap((s) => s.content.questions);
    expect(nine.some((q) => q.hi)).toBe(false);
  });

  it('does not change any other exam\'s sets', () => {
    expect(all.filter((s) => s.slug.startsWith('rms-cet-')).every((s) => s.examSlug === 'rms-cet')).toBe(true);
    expect(all.filter((s) => s.examSlug !== 'rms-cet').some((s) => s.slug.startsWith('rms-'))).toBe(false);
  });
});
