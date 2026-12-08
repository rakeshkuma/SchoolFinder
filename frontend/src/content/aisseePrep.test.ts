// @ts-expect-error The browser app has no Node types; Vitest runs this file in Node. The seed files are outside the Vite root.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { AISSEE_PREP, AISSEE_PREP_9 } from './aisseePrep';

type Q = { id: string; section: string; chapter?: string; prompt: string; options: string[]; answer: number; explanation: string; hi?: unknown; passageId?: string; figure?: unknown; optionFigures?: unknown };
type Set = { slug: string; examSlug: string; kind: string; level: string; durationMinutes: number; marksPerQuestion: number; negativeMarks: number; published: boolean; description: string; reviewedOn: string; content: { passages: { id: string }[]; questions: Q[]; sectionMarks?: Record<string, number> } };

const here = import.meta.url; // a variable, so Vite does not turn the URL below into an asset import
const all: Set[] = JSON.parse(readFileSync(new URL('../../../backend/src/main/resources/seed/practice.json', here), 'utf8')).sets;
// The sets tools/practice/aissee/build9.mjs and tools/practice/expand10/build.mjs make: the mocks and the practice
// sets numbered from 2 (quiz 1 of each subject is older and has no syllabus chapters).
const built = all.filter((s) => /^aissee-class9-(mock-\d+|[a-z]+-([2-9]|\d{2,}))$/.test(s.slug));
const questions = built.flatMap((s) => s.content.questions);
const ORDER = ['Mathematics', 'Intelligence', 'English', 'General Science', 'Social Science'];
const COUNTS = [50, 25, 25, 25, 25];

describe('AISSEE Class IX preparation page', () => {
  it('shows the Class IX sets only, at the Class VIII level, and Class VI keeps its own sets', () => {
    expect(AISSEE_PREP_9.setPrefix).toBe('aissee-class9-');
    expect(all.filter((s) => s.slug.startsWith('aissee-class9-')).every((s) => s.level === AISSEE_PREP_9.level)).toBe(true);
    expect(AISSEE_PREP.setPrefix).toBe('aissee-class6-');
  });

  it('has every bank question under a section and a topic chip of the page, and every chip has questions', () => {
    expect(AISSEE_PREP_9.sections.map((s) => s.section)).toEqual(ORDER);
    expect(AISSEE_PREP_9.sections.map((s) => s.questions)).toEqual(COUNTS);
    for (const s of AISSEE_PREP_9.sections) {
      const bank = new globalThis.Set(questions.filter((q) => q.section === s.section).map((q) => q.chapter));
      expect(new globalThis.Set(s.topics.map((t) => t.topic)), s.section).toEqual(bank);
    }
  });

  it('has ten full mock tests in the bulletin pattern: 150 questions in section order, 400 marks, 180 minutes, no negative marking', () => {
    const mocks = built.filter((s) => s.kind === 'MOCK');
    expect(mocks.map((m) => m.slug)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => `aissee-class9-mock-${n}`));
    expect(mocks[0].slug).toBe(AISSEE_PREP_9.firstMock);
    for (const m of mocks) {
      expect([m.durationMinutes, m.marksPerQuestion, m.negativeMarks]).toEqual([180, 2, 0]);
      expect(m.content.sectionMarks).toEqual({ Mathematics: 4 });
      const sections = m.content.questions.map((q) => q.section);
      expect(sections).toHaveLength(150);
      let at = 0;
      ORDER.forEach((name, i) => {
        expect(sections.slice(at, at + COUNTS[i]).every((x) => x === name), `${m.slug} ${name}`).toBe(true);
        at += COUNTS[i];
      });
      expect(sections.reduce((t, s) => t + (s === 'Mathematics' ? 4 : 2), 0)).toBe(400);
    }
  });

  it('never repeats a question, is in English only and keeps every set valid', () => {
    const keys = questions.map((q) => `${q.prompt}|${[...q.options].sort().join('|')}|${JSON.stringify(q.figure ?? null)}|${JSON.stringify(q.optionFigures ?? null)}`);
    expect(new globalThis.Set(keys).size).toBe(keys.length);
    for (const s of built) {
      expect(s.published).toBe(true);
      expect(s.description).toContain('not official or previous-year questions');
      expect(new globalThis.Set(s.content.questions.map((q) => q.id)).size).toBe(s.content.questions.length);
      for (const q of s.content.questions) {
        expect(q.hi, `${s.slug}/${q.id}`).toBeUndefined();
        expect(q.answer >= 0 && q.answer < q.options.length, q.id).toBe(true);
        expect(new globalThis.Set(q.options).size, `${s.slug}/${q.id}`).toBe(q.options.length);
        expect(q.explanation.length).toBeGreaterThan(0);
        if (q.passageId) expect(s.content.passages.some((p) => p.id === q.passageId)).toBe(true);
      }
    }
  });
});
