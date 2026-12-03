import { act, useRef, useState } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { render, type Rendered } from '../../test/render';
import type { SearchSuggestions } from '../../types/api';
import { highlight, UniversalSearchInput } from './UniversalSearch';

const answer: SearchSuggestions = {
  query: 'netrahat mock', correctedTo: 'netarhat mock', terms: ['netarhat', 'mock', 'netrahat'],
  hits: [
    { category: 'PRACTICE', title: 'Netarhat Paper 1 full mock test 3', detail: 'Full mock test · 100 questions', path: '/exams/practice/netarhat-paper1-mock-3' },
    { category: 'EXAM', title: 'Netarhat Entrance Examination', detail: 'Entrance exam', path: '/exams/netarhat' },
    { category: 'SCHOOL', title: 'Netarhat Awasiya Vidyalaya', detail: 'Latehar', path: '/schools/netarhat-awasiya-vidyalaya' },
  ],
  enterPath: '/exams/practice/netarhat-paper1-mock-3', allSchoolsPath: '/schools?q=netarhat#directory',
};
const suggest = vi.fn(async (q: string) => (q === 'zzqx' ? { ...answer, query: 'zzqx', correctedTo: null, hits: [] } : answer));
vi.mock('../../services/publicApi', () => ({ searchService: { suggest: (q: string) => suggest(q) } }));

function Box({ initial }: { initial: string }) {
  const [q, setQ] = useState(initial);
  const latest = useRef<SearchSuggestions | null>(null);
  return <UniversalSearchInput id="t" value={q} onChange={setQ} latest={latest} placeholder="Search" />;
}

async function open(text: string): Promise<Rendered> {
  vi.useFakeTimers();
  const view = render(<Box initial={text} />);
  const input = view.container.querySelector('input')!;
  act(() => input.focus());
  await act(async () => { vi.advanceTimersByTime(300); });
  await act(async () => { await Promise.resolve(); });
  vi.useRealTimers();
  return view;
}

describe('highlight', () => {
  it('bolds the matching words, longest first, case-insensitively', () => {
    expect(renderToStaticMarkup(<>{highlight('Netarhat Paper 1 full mock test', ['mock', 'netarhat'])}</>))
      .toBe('<strong class="font-bold text-navy">Netarhat</strong> Paper 1 full <strong class="font-bold text-navy">mock</strong> test');
  });

  it('treats the terms as words, never as patterns or markup', () => {
    expect(renderToStaticMarkup(<>{highlight('A (b) <i>', ['(b)', '<i>', '.*'])}</>)).toBe('A (b) &lt;i&gt;');
  });
});

describe('UniversalSearchInput', () => {
  let view: Rendered | undefined;
  afterEach(() => view?.unmount());

  it('groups suggestions by kind, says what was corrected and offers all school results', async () => {
    view = await open('netrahat mock');
    const text = view.container.textContent ?? '';
    expect(text).toContain('Showing results for netarhat mock');
    expect(text).toContain('Mock Tests & Practice');
    expect(text).toContain('Entrance Exams');
    expect(text).toContain('Schools');
    expect(text).toContain('View all school results for “netrahat mock”');
    expect(view.container.querySelectorAll('[role="option"]')).toHaveLength(4);
    expect(view.container.querySelector('input')!.getAttribute('aria-expanded')).toBe('true');
  });

  it('moves through suggestions with the arrow keys and closes with Escape', async () => {
    view = await open('netrahat mock');
    const input = view.container.querySelector('input')!;
    act(() => { input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true })); });
    expect(input.getAttribute('aria-activedescendant')).toBe('t-list-h0');
    act(() => { input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); });
    expect(input.getAttribute('aria-expanded')).toBe('false');
  });

  it('says plainly when nothing matches', async () => {
    view = await open('zzqx');
    expect(view.container.textContent).toContain('No matches for “zzqx”');
    expect(view.container.querySelectorAll('[role="option"]')).toHaveLength(0);
  });
});
