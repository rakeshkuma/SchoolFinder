import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { JnvstAnswerKeyPage } from './JnvstAnswerKeyPage';

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

// The exam record supplies the result date and the feed the latest JNVST notices (one of them this page's own homepage
// item); the rest of the page needs no data from the server.
const feed = vi.hoisted(() => ({ calls: [] as unknown[] }));
vi.mock('../services/publicApi', () => ({
  examService: {
    get: () => Promise.resolve({
      exam: { slug: 'jnvst' },
      dates: [{ cycle: 'JNVST-2027', kind: 'RESULT', label: 'Result', startsOn: '2027-03-01', endsOn: null, precision: 'MONTH', confirmed: false }],
    }),
  },
  updateService: {
    list: (params: unknown) => {
      feed.calls.push(params);
      return Promise.resolve({
        content: [
          { id: 'editorial:1', title: 'JNVST 2027 answer key: Class 6, Set F (28 Nov 2026), with solutions', publishedOn: '2026-11-29',
            linkPath: '/exams/jnvst/answer-key-2027', sourceUrl: 'https://cbseitms.rcil.gov.in/nvs/', sourceName: 'NVS admission portal' },
          { id: 'official:2', title: 'Fixture NVS notice about JNVST', publishedOn: '2026-12-01', linkPath: null,
            sourceUrl: 'https://navodaya.gov.in/fixture-notice', sourceName: 'Navodaya Vidyalaya Samiti' },
        ],
        page: 0, size: 6, totalElements: 2, totalPages: 1, first: true, last: true,
      });
    },
  },
}));

let root: Root;
let container: HTMLDivElement;

beforeEach(() => {
  localStorage.clear();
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
    root.render(<MemoryRouter initialEntries={['/exams/jnvst/answer-key-2027']}><JnvstAnswerKeyPage /></MemoryRouter>);
  });
}

const radio = (n: number, letter: string) => container.querySelector<HTMLInputElement>(`input[name="ak-q${n}"][value="${letter}"]`)!;
const button = (text: string) => [...container.querySelectorAll('button')].find((b) => b.textContent?.includes(text))!;

describe('JnvstAnswerKeyPage', () => {
  it('shows the unofficial key: all 80 answers at a glance and 80 explained questions', async () => {
    await render();
    expect(container.querySelector('h1')?.textContent).toContain('JNVST 2027 answer key');
    expect(container.textContent).toContain('Unofficial answer key');
    expect(container.querySelectorAll('#key a[href^="#q"]')).toHaveLength(80);
    expect(container.querySelectorAll('details[id^="q"]')).toHaveLength(80);
    expect(container.querySelector('#q12')?.textContent).toContain('B');
    // The result date comes from the exam record, marked as not confirmed.
    expect(container.textContent).toContain('not confirmed yet');
  });

  it('estimates marks from the options marked: 1.25 for a match, nothing off for a difference', async () => {
    await render();
    await act(async () => { radio(1, 'B').click(); }); // the key's answer
    await act(async () => { radio(2, 'A').click(); }); // the key says B
    expect(container.textContent).toContain('2 / 80');
    await act(async () => { button('Show my estimated marks').click(); });
    expect(container.textContent).toContain('1.25');
    expect(container.textContent).toContain('1 correct');
    expect(container.textContent).toContain('2: your answer A · key B');
    // The choices stay in this browser only.
    expect(JSON.parse(localStorage.getItem('sd.jnvst2027.marked')!)).toEqual({ 1: 'B', 2: 'A' });
    await act(async () => { button('Clear all').click(); });
    expect(container.textContent).toContain('0 / 80');
  });

  it('switches the page to Hindi', async () => {
    await render();
    await act(async () => { button('हिन्दी').click(); });
    expect(container.querySelector('h1')?.textContent).toContain('उत्तर-कुंजी');
    expect(container.querySelector('#q1')?.textContent).toContain('हर पंक्ति');
  });

  it('offers the PDF, says what each part asked and lists the latest JNVST notices but not its own', async () => {
    await render();
    const pdf = container.querySelector<HTMLAnchorElement>('a[href="/downloads/jnvst-2027-class-6-answer-key-set-f.pdf"]');
    expect(pdf?.hasAttribute('download')).toBe(true);
    expect(pdf?.textContent).toMatch(/Download PDF \(\d+ pages, \d+ KB\)/);
    expect(container.querySelectorAll('#analysis h3')).toHaveLength(4);
    expect(container.querySelector('#analysis')?.textContent).toContain('embedded figures (17–20)');
    // Only JNVST notices are asked for; this page's own homepage item is left out.
    expect(feed.calls).toContainEqual({ topic: 'jnvst', size: 6 });
    const latest = container.querySelector('section[aria-labelledby="latest-h"]')!;
    expect(latest.querySelector('a[href="https://navodaya.gov.in/fixture-notice"]')?.textContent).toContain('Fixture NVS notice about JNVST');
    expect(latest.textContent).not.toContain('with solutions');
  });
});
