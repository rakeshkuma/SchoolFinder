import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ANSWER_KEY } from '../content/jnvstAnswerKey2027';
import { ANSWER_KEY_SETS, findSet, setKey, setRows, setTopics } from '../content/jnvstAnswerKeySets2027';
import { ANSWER_KEY_PATH, ANSWER_KEY_SETS_PATH } from '../content/jnvstLinks';
import { JnvstAnswerKeySetRedirect, JnvstAnswerKeySetsPage } from './JnvstAnswerKeySetsPage';

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

vi.mock('../services/publicApi', () => ({
  examService: { get: () => Promise.resolve({ exam: { slug: 'jnvst' }, dates: [] }) },
  updateService: {
    list: () => Promise.resolve({
      content: [
        { id: 'own', title: 'This page’s own update', publishedOn: '2026-11-29', linkPath: '/exams/jnvst/2027-answer-keys', sourceUrl: null, sourceName: null },
        { id: 'nvs', title: 'Fixture NVS notice', publishedOn: '2026-12-01', linkPath: null, sourceUrl: 'https://navodaya.gov.in/fixture', sourceName: 'NVS' },
      ],
      page: 0, size: 6, totalElements: 2, totalPages: 1, first: true, last: true,
    }),
  },
}));

/** Read from the booklets on 29 Nov 2026; JnvstAnswerKeySetsTest pins the same lines on the server. */
const KEYS: Record<string, string> = {
  A: 'BBDBDDCABCCBDCDBBCDACBDBCCBBAADCDCBBCABDCAAACBBBACBBCBAACABBCCACBCCBCDCDACDACBAC',
  B: 'DBBBDCADCBBCCDBDDABCBBCCBDDCDBABACCABCDBBACCAABBBCACCABBABABCCBCDACBACCCACBCDACD',
  C: 'BDBBADDCBBCCCDBDABCDDDDCBBABBCCBCACDBBACACCBAAABCBBBABCACBABACBACCDACDCCBCDCCACB',
  D: 'BBBDCADDCCBBDCDBCDABDBBBDDBCBCACCCABADCBACCABABABBCAACBCBBBACDACDCCACBACBACCCBCD',
  E: 'BBDBDDCABCCBDCDBBCDACBDBCCBBAADCDCBBCABDCAAACBBBACBBCBAACABBCCACBCCBCDCDACDACBAC',
  F: 'BBBDDCADCCBBCDBDCDABBACBCDBADBDCCBCCBBDAACABBAAACCBBAABCBCBBCDACDCCACBACBACCCBCD',
  G: 'DBBBADDCCBBCDCBDDABCCBBDCADCDCBBCBABDCBACBBAAACCAABABCBBBCBACCBCDACBACCCACBCDACD',
  H: 'BDBBCADDBBCCDCDBABCDBBACDCCBABCBDCDBDBCABABACABCBBACBBBACAACACBACCDACDCCBCDCCACB',
  I: 'BBDBDDCABCCBDCDBBCDACBDBCCBBAADCDCBBCABDCAAACBBBACBBCBAACABBCCACBCCBCDCDACDACBAC',
  J: 'BDBBDCADCCBBCDBDCDABBBCABDCBDBCCBBAADCDCAACABBCAAACBBBACBBCBACBACCCACBCCBCDCDACD',
};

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

async function render(path: string) {
  await act(async () => {
    root.render(
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route path="/exams/jnvst/2027-answer-keys" element={<JnvstAnswerKeySetsPage />} />
          <Route path="/exams/jnvst/2027-answer-keys/:set" element={<JnvstAnswerKeySetRedirect />} />
        </Routes>
      </MemoryRouter>,
    );
  });
}

const chooser = (set: string) => container.querySelectorAll<HTMLButtonElement>('#choose button')['ABCDEFGHIJ'.indexOf(set)];
const keyOnPage = () => [...container.querySelectorAll('#key li a')].map((a) => a.lastElementChild?.textContent).join('').replace(/–/g, '?');
const radio = (n: number, letter: string) => container.querySelector<HTMLInputElement>(`input[name="aks-q${n}"][value="${letter}"]`)!;
const button = (text: string) => [...container.querySelectorAll('button')].find((b) => b.textContent?.includes(text))!;

describe('JNVST 2027 answer keys, sets A to J', () => {
  it('gives every set the key read from its booklet, with all 80 answers', () => {
    expect(ANSWER_KEY_SETS.path).toBe(ANSWER_KEY_SETS_PATH);
    expect(Object.fromEntries(ANSWER_KEY_SETS.sets.map((s) =>
      [s.set, setRows(s).map((r) => (r.pending ? '?' : r.answer)).join('')]))).toEqual(KEYS);
    for (const s of ANSWER_KEY_SETS.sets) {
      for (const r of setRows(s)) {
        if (!r.pending) expect(r.answer).toBe(ANSWER_KEY.questions[r.setF - 1].answer);
      }
    }
  });

  it('gives the topics in each set’s own question numbers', () => {
    const numbers = (set: string, part: string) => setTopics(findSet(set)!, part).map((x) => x.numbers);
    expect(numbers('F', 'evs')).toEqual(['21–35', '36–40']);
    expect(numbers('J', 'evs')).toEqual(['21, 27–40', '22–26']);
    expect(numbers('A', 'lang')).toEqual(['71–75', '61–65', '76–80', '66–70']);
    expect(numbers('I', 'lang')).toEqual(['71–75', '61–65', '76–80', '66–70']); // the same order as Set A
  });

  it('shows all ten sets on one page and switches the key, explanations and calculator with the set', async () => {
    await render(ANSWER_KEY_SETS_PATH);
    expect(container.querySelector('h1')?.textContent).toBe(ANSWER_KEY_SETS.heading.en);
    expect([...container.querySelectorAll('#choose button')].map((b) => b.firstElementChild?.textContent).join('')).toBe('ABCDEFGHIJ');
    for (const set of 'ABCDEFGHIJ') {
      await act(async () => { chooser(set).click(); });
      expect(chooser(set).getAttribute('aria-pressed')).toBe('true');
      expect(container.querySelectorAll('#choose button[aria-pressed="true"]')).toHaveLength(1);
      expect(keyOnPage()).toBe(KEYS[set]);
      expect(container.querySelector('#key-h')?.textContent).toBe(`Answer key, Set ${set}`);
      const shown = [...container.querySelectorAll('[data-question]')];
      expect(shown).toHaveLength(80);
      expect(shown.map((e) => e.querySelector('summary .bg-brand-700')?.textContent ?? '?').join('')).toBe(KEYS[set]);
      expect(container.querySelector('#solutions')?.textContent).not.toMatch(/Passage \d/);
    }
    // The last set chosen is remembered in this browser.
    expect(localStorage.getItem('sd.jnvst2027.set')).toBe('J');
  }, 60_000); // ten full sets: more than the default 5 s on a busy computer

  it('keeps every set’s key on the page, whichever set is chosen, so search engines can read them all', async () => {
    await render(`${ANSWER_KEY_SETS_PATH}#set-c`);
    const cards = [...container.querySelectorAll('#all-keys .card')];
    expect(cards.map((e) => e.querySelector('h3')?.textContent)).toEqual([...'ABCDEFGHIJ'].map((s) => `Set ${s} answer key`));
    expect(Object.fromEntries(cards.map((e, i) => ['ABCDEFGHIJ'[i],
      [...e.querySelectorAll('dd')].map((d) => d.textContent?.replace(/ /g, '')).join('')]))).toEqual(KEYS);
  });

  it('has the Set F page’s sections, its own PDF, and a link to the Set F page', async () => {
    await render(ANSWER_KEY_SETS_PATH);
    for (const id of ['glance', 'key-h', 'analysis-h', 'solutions-h', 'calc-h', 'official-h', 'latest-h', 'how-h', 'faq-h', 'share-h', 'next-h', 'sources-h']) {
      expect(container.querySelector(`#${id}`), id).not.toBeNull();
    }
    expect(container.querySelector('a[download]')?.getAttribute('href')).toBe('/downloads/jnvst-2027-class-6-answer-key-sets-a-to-j.pdf');
    expect(container.querySelector(`a[href="${ANSWER_KEY_PATH}"]`)).not.toBeNull();
    expect(container.textContent).toContain('Fixture NVS notice');
    expect(container.textContent).not.toContain('This page’s own update');
  });

  it('marks each set by its own key, and keeps each set’s choices apart', async () => {
    await render(`${ANSWER_KEY_SETS_PATH}#set-d`);
    await act(async () => { radio(5, 'C').click(); }); // Set D says C (Set F says D)
    await act(async () => { radio(6, 'B').click(); }); // Set D says A
    await act(async () => { button('Show my estimated marks').click(); });
    const calculator = container.querySelector('#calculator')!;
    expect(calculator.textContent).toContain('1.25 out of 100');
    expect(calculator.textContent).toContain('6: your answer B · key A');
    expect(calculator.querySelector('a[href="#d-q6"]')).not.toBeNull();

    await act(async () => { chooser('F').click(); });
    expect(container.querySelector('#calculator')?.textContent).toContain('Set F: 0 / 80');
    await act(async () => { radio(5, 'D').click(); });
    expect(JSON.parse(localStorage.getItem('sd.jnvst2027.marked')!)).toEqual({ 5: 'D' }); // shared with the Set F page
    await act(async () => { chooser('D').click(); });
    expect(radio(5, 'C').checked).toBe(true);
    expect(container.querySelector('#calculator')?.textContent).toContain('Set D: 2 / 80');
  });

  it('opens Set I from its own address, complete, with a calculator that uses its key', async () => {
    await render(`${ANSWER_KEY_SETS_PATH}/set-i`); // an address for one set opens the page at that set
    expect(container.querySelector('#key-h')?.textContent).toBe('Answer key, Set I');
    expect(container.textContent).not.toContain('Pending verification');
    expect(container.querySelectorAll('#calculator input[type="radio"]')).toHaveLength(80 * 5); // A to D and "not answered"
    await act(async () => { radio(21, 'C').click(); }); // Set I says C (Set F says B)
    await act(async () => { radio(60, 'A').click(); }); // Set I says B
    await act(async () => { button('Show my estimated marks').click(); });
    expect(container.querySelector('#calculator')?.textContent).toContain('1.25 out of 100');
    expect(container.querySelector('#calculator')?.textContent).toContain('60: your answer A · key B');
  });

  it('gives a question not seen in its booklet no answer, and that set no calculator', async () => {
    const set = findSet('I')!;
    const real = { order: set.order, pending: set.pending };
    try {
      // No set has a pending question now, so six of Set I's are hidden for this test only.
      set.order = real.order.map((f, i) => (i === 20 || (i >= 60 && i < 65) ? 0 : f));
      set.pending = 6;
      expect(setKey(set)).toBeNull();
      expect(setTopics(set, 'lang').map((x) => x.numbers)).toEqual(['71–75', '76–80', '66–70']);
      await render(`${ANSWER_KEY_SETS_PATH}#set-i`);
      const pending = [...container.querySelectorAll('[data-question]')].filter((e) => e.textContent?.includes('Pending verification'));
      expect(pending.map((e) => Number((e as HTMLElement).dataset.question))).toEqual([21, 61, 62, 63, 64, 65]);
      expect(pending.every((e) => e.tagName !== 'DETAILS' && !e.querySelector('.bg-brand-700'))).toBe(true);
      expect(container.querySelectorAll('#calculator input')).toHaveLength(0);
      expect(container.querySelector('#calculator')?.textContent).toContain('pending answers are checked');
    } finally {
      Object.assign(set, real);
    }
  });

  it('opens a linked question of a set, with its number in the other sets', async () => {
    await render(`${ANSWER_KEY_SETS_PATH}#c-q12`);
    const q = container.querySelector<HTMLDetailsElement>('#c-q12')!;
    expect(q.open).toBe(true);
    expect(container.querySelectorAll('details[data-question][open]')).toHaveLength(1);
    // Set C question 12 is Set F question 10.
    expect(q.textContent).toContain(ANSWER_KEY.questions[9].why.en);
    expect(q.textContent).toMatch(/Same question in other sets: A \d+ · .*F 10/);
  });

  it('switches to Hindi, and shows "not found" for an unknown set', async () => {
    await render(`${ANSWER_KEY_SETS_PATH}#set-g`);
    await act(async () => { button('हिन्दी').click(); });
    expect(container.querySelector('h1')?.textContent).toBe(ANSWER_KEY_SETS.heading.hi);
    expect(container.querySelector('#key-h')?.textContent).toBe('उत्तर-कुंजी, सेट G');
    expect(container.querySelector('#solutions')?.textContent).not.toMatch(/अनुच्छेद \d/);
    act(() => root.unmount());
    root = createRoot(container);
    await render(`${ANSWER_KEY_SETS_PATH}/set-z`);
    expect(container.querySelector('#choose')).toBeNull();
    expect(container.textContent).toMatch(/not found|couldn.t find|could not find|404/i);
  });
});
