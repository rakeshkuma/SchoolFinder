import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { NETARHAT_KEY, estimate } from '../content/netarhatAnswerKey2026';
import { NetarhatAnswerKeyPage } from './NetarhatAnswerKeyPage';

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

// The feed supplies the latest Netarhat notices (one of them this page's own homepage item, which the page leaves out).
const feed = vi.hoisted(() => ({ calls: [] as unknown[] }));
vi.mock('../services/publicApi', () => ({
  updateService: {
    list: (params: unknown) => {
      feed.calls.push(params);
      return Promise.resolve({
        content: [
          { id: 'editorial:1', title: 'Netarhat entrance exam 2026-27 (6 Dec): answer key status', publishedOn: '2026-12-13',
            linkPath: '/exams/netarhat/2026-27-answer-key', sourceUrl: 'https://www.netarhatvidyalaya.com/', sourceName: 'Netarhat Vidyalaya' },
          { id: 'official:2', title: 'Fixture Netarhat notice', publishedOn: '2026-12-03', linkPath: null,
            sourceUrl: 'https://www.netarhatvidyalaya.com/fixture.pdf', sourceName: 'Netarhat Vidyalaya' },
        ],
        page: 0, size: 6, totalElements: 2, totalPages: 1, first: true, last: true,
      });
    },
  },
}));
const events = vi.hoisted(() => [] as [string, unknown][]);
vi.mock('../utils/analytics', () => ({ track: (e: string, p: unknown) => events.push([e, p]) }));

let root: Root;
let container: HTMLDivElement;

beforeEach(() => {
  localStorage.clear();
  events.length = 0;
  container = document.createElement('div');
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

async function render() {
  await act(async () => {
    root.render(<MemoryRouter initialEntries={['/exams/netarhat/2026-27-answer-key']}><NetarhatAnswerKeyPage /></MemoryRouter>);
  });
}

const button = (text: string) => [...container.querySelectorAll('button')].find((b) => b.textContent?.includes(text))!;

function type(input: HTMLInputElement, value: string) {
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!;
  act(() => {
    setter.call(input, value);
    input.dispatchEvent(new Event('input', { bubbles: true }));
  });
}

describe('estimate', () => {
  const paper1 = NETARHAT_KEY.papers[0];

  it('gives 1 mark per correct answer and takes nothing for wrong ones', () => {
    const r = estimate(paper1, [{ correct: 15, wrong: 5 }, { correct: 12, wrong: 0 }, { correct: 18, wrong: 2 }, { correct: 10, wrong: 10 }, { correct: 0, wrong: 0 }]);
    expect(r.marks).toBe(55);
    expect(r.outOf).toBe(100);
    expect(r.percent).toBe(55);
    expect([r.correct, r.wrong, r.blank]).toEqual([55, 17, 28]);
    expect(r.subjects.map((s) => s.blank)).toEqual([0, 8, 0, 0, 20]);
  });

  it('never counts more than a subject holds', () => {
    const r = estimate(paper1, [{ correct: 25, wrong: 9 }, { correct: -3, wrong: 30 }, { correct: Number.NaN, wrong: 1.7 }]);
    expect(r.subjects[0]).toEqual({ marks: 20, outOf: 20, blank: 0 });
    expect(r.subjects[1]).toEqual({ marks: 0, outOf: 20, blank: 0 });
    expect(r.subjects[2].marks).toBe(0);
    expect(r.marks).toBe(20);
  });
});

describe('NetarhatAnswerKeyPage', () => {
  it('states the official status and verifies no answers it does not have', async () => {
    await render();
    const text = container.textContent ?? '';
    expect(container.querySelector('h1')?.textContent).toBe(NETARHAT_KEY.heading.en);
    expect(text).toContain('Official answer key: not published');
    expect(text).toContain('0 / 100 questions verified');
    expect(text).toContain('0 / 4 subjects verified');
    expect(text).not.toMatch(/answer key (is )?(released|out now)/i);
    expect(events).toContainEqual(['netarhat_answer_key_view', { cycle: 'Netarhat 2026-27' }]);
    // The latest notices without this page's own item.
    expect(feed.calls).toContainEqual({ topic: 'netarhat', size: 6 });
    expect(text).toContain('Fixture Netarhat notice');
    expect(container.querySelectorAll('a[href="/exams/netarhat/2026-27-answer-key"]')).toHaveLength(0);
    // Every FAQ once: the first four as quick answers, the rest below.
    for (const f of NETARHAT_KEY.faq) expect(text.split(f.q.en)).toHaveLength(2);
  });

  it('estimates Paper 1 marks in the browser and reports only how many subjects were filled', async () => {
    await render();
    const inputs = [...container.querySelectorAll<HTMLInputElement>('#calculator input[type="number"]')];
    expect(inputs).toHaveLength(10);
    expect(button('Show my estimate').disabled).toBe(true);
    type(inputs[0], '15');
    type(inputs[1], '3');
    type(inputs[4], '18');
    act(() => button('Show my estimate').click());
    const text = container.textContent ?? '';
    expect(text).toContain('Estimated Paper 1 marks');
    expect(text).toContain('33 out of 100 (33%)');
    expect(text).toContain('33 Correct · 3 Wrong · 64 Not attempted');
    expect(text).toContain('not an official score');
    expect(events).toContainEqual(['netarhat_marks_calculator_used', { subjects: 2 }]);
    act(() => button('Clear').click());
    expect(container.textContent).not.toContain('Estimated Paper 1 marks');
  });

  it('leads to the four mock tests and switches to Hindi', async () => {
    await render();
    for (const n of [1, 2, 3, 4]) {
      expect(container.querySelector(`a[href="/exams/practice/netarhat-paper1-mock-${n}"]`)).not.toBeNull();
    }
    act(() => container.querySelector<HTMLAnchorElement>('a[href="/exams/practice/netarhat-paper1-mock-2"]')!.click());
    expect(events).toContainEqual(['netarhat_mock_test_clicked', { from: 'answer_key', mock: 2 }]);
    act(() => container.querySelector<HTMLAnchorElement>('a[href="/contact?topic=CORRECTION"]')!.click());
    expect(events).toContainEqual(['netarhat_answer_reported', { cycle: 'Netarhat 2026-27' }]);
    act(() => button('हिन्दी').click());
    expect(container.querySelector('h1')?.textContent).toBe(NETARHAT_KEY.heading.hi);
    expect(container.textContent).toContain('पेपर 1 अंक-गणक');
  });
});
