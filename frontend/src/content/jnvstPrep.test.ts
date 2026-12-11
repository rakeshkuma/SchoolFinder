// @ts-expect-error The browser app has no Node types; Vitest runs this file in Node. The seed files are outside the Vite root.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { JNVST_PREP, JNVST_SECTIONS } from './jnvstPrep';

type Shape = { kind: string; text?: string | null };
type Fig = { shapes: Shape[] };
type Q = { id: string; section: string; topic: string; difficulty: string; prompt: string; options: string[]; answer: number; explanation: string; passageId?: string; figure?: Fig[]; optionFigures?: Fig[]; hi?: { prompt: string; options: string[]; explanation: string } };
type PSet = { slug: string; examSlug: string; kind: string; durationMinutes: number; marksPerQuestion: number; negativeMarks: number; content: { passages: { id: string; text: string }[]; questions: Q[] } };

const here = import.meta.url; // a variable, so Vite does not turn the URL below into an asset import
const sets: PSet[] = JSON.parse(readFileSync(new URL('../../../backend/src/main/resources/seed/practice.json', here), 'utf8')).sets
  .filter((s: PSet) => s.examSlug === 'jnvst');
const identity = (s: PSet, q: Q) => JSON.stringify([q.prompt, [...q.options].sort(), q.figure ?? null,
  (q.optionFigures ?? []).map((f) => JSON.stringify(f.shapes)).sort(), s.content.passages.find((p) => p.id === q.passageId)?.text ?? null]);

describe('JNVST question bank', () => {
  it('has no question twice, by its words, options, figures and passage', () => {
    const all = sets.flatMap((s) => s.content.questions.map((q) => identity(s, q)));
    expect(new Set(all).size).toBe(all.length);
  });

  it('has at least ten different questions for every topic chip on the page, and no question outside a chip', () => {
    const unique = new Map<string, Set<string>>();
    for (const s of sets) for (const q of s.content.questions) {
      const key = `${q.section} › ${q.topic}`;
      if (!unique.has(key)) unique.set(key, new Set());
      unique.get(key)!.add(identity(s, q));
    }
    const chips = JNVST_SECTIONS.flatMap((sec) => sec.topics.map((t) => `${sec.section} › ${t.topic}`));
    expect(new Set(unique.keys())).toEqual(new Set(chips));
    for (const chip of chips) expect(unique.get(chip)!.size, chip).toBeGreaterThanOrEqual(10);
  });

  it('gives every question four different options, a valid answer, an explanation and a full Hindi version', () => {
    for (const s of sets) for (const q of s.content.questions) {
      const at = `${s.slug}/${q.id}`;
      expect(q.options.length, at).toBe(4);
      expect(new Set(q.options).size, at).toBe(4);
      expect([0, 1, 2, 3], at).toContain(q.answer);
      expect(['EASY', 'MEDIUM', 'HARD'], at).toContain(q.difficulty);
      expect(q.explanation.trim().length, at).toBeGreaterThan(0);
      expect(q.hi?.options.length, at).toBe(4);
      expect(/[ऀ-ॿ]/.test(`${q.hi?.prompt}${q.hi?.explanation}`), at).toBe(true);
    }
  });

  it('draws Mental Ability answers as four figures; letters and numbers are at most three capitals or digits', () => {
    for (const s of sets) for (const q of s.content.questions.filter((x) => x.section === 'Mental Ability')) {
      expect(q.optionFigures?.length, `${s.slug}/${q.id}`).toBe(4);
      for (const f of [...(q.figure ?? []), ...(q.optionFigures ?? [])]) for (const sh of f.shapes) {
        if (sh.kind === 'text') expect(sh.text ?? '').toMatch(/^[A-Z0-9]{1,3}$/);
      }
    }
  });

  it('keeps every full mock in the official pattern: 20 + 20 + 20 + 20 in order, 2 hours, 1.25 marks, no negative marking', () => {
    const mocks = sets.filter((s) => s.kind === 'MOCK');
    expect(mocks.map((m) => m.slug)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => `jnvst-mock-${n}`));
    const order = ['Mental Ability', 'Environmental Studies', 'Arithmetic', 'Language'].flatMap((x) => Array(20).fill(x));
    for (const m of mocks) {
      expect(m.content.questions.map((q) => q.section)).toEqual(order);
      expect([m.durationMinutes, m.marksPerQuestion, m.negativeMarks]).toEqual([120, 1.25, 0]);
    }
  });
});

describe('JNVST preparation page FAQ', () => {
  it('is the same file the server renders for crawlers and as FAQPage, every answer in English and Hindi', () => {
    const app = readFileSync(new URL('./jnvstPrepFaq.json', here), 'utf8');
    const server = readFileSync(new URL('../../../backend/src/main/resources/content/jnvst-prep-faq.json', here), 'utf8');
    expect(server.replace(/\r\n/g, '\n')).toBe(app.replace(/\r\n/g, '\n'));
    expect(JNVST_PREP.faq?.length).toBeGreaterThanOrEqual(5);
    for (const f of JNVST_PREP.faq ?? []) {
      for (const text of [f.q.en, f.a.en]) expect(text.trim().length).toBeGreaterThan(0);
      for (const text of [f.q.hi, f.a.hi]) expect(text).toMatch(/[\u0900-\u097F]/);
    }
  });

  it('leads the page title with what parents search, within 60 characters and without a year', () => {
    expect(JNVST_PREP.docTitle.startsWith('Navodaya Mock Test Class 6')).toBe(true);
    expect(JNVST_PREP.docTitle.length).toBeLessThanOrEqual(60);
    expect(JNVST_PREP.docTitle).not.toMatch(/20\d\d/);
  });
});

describe('JNVST practice set titles', () => {
  it('match the server (SeoHeadTitleTest uses the same examples) and fit in 60 characters', async () => {
    const { jnvstSetTitle } = await import('./jnvstLinks');
    expect(jnvstSetTitle('jnvst-mock-1')).toBe('Free Navodaya Mock Test 1, Class 6 – नवोदय मॉक टेस्ट');
    expect(jnvstSetTitle('jnvst-mat-6')).toBe('Navodaya Mental Ability Test 6, Class 6 – मानसिक योग्यता');
    expect(jnvstSetTitle('jnvst-arithmetic-7')).toBe('Navodaya Maths Test 7, Class 6 (Arithmetic) – अंकगणित');
    expect(jnvstSetTitle('jnvst-evs-4')).toBe('Navodaya EVS Test 4, Class 6 – पर्यावरण अध्ययन');
    expect(jnvstSetTitle('jnvst-language-3')).toBe('Navodaya Language Test 3, Class 6 – भाषा');
    expect(jnvstSetTitle('jnvst-reading-1')).toBeNull();
    expect(jnvstSetTitle('aissee-class6-mock-1')).toBeNull();
    for (const s of sets) {
      const t = jnvstSetTitle(s.slug);
      if (t) expect(t.length, s.slug).toBeLessThanOrEqual(60);
    }
  });
});
