import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { Link, MemoryRouter, Route, Routes } from 'react-router-dom';
import { expect, it, vi } from 'vitest';
import { track } from '../../utils/analytics';
import { changedFilters, RankingAnalytics } from './RankingAnalytics';

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
vi.mock('../../utils/analytics', () => ({ track: vi.fn() }));

it('names the filters that changed, never their values, and ignores paging', () => {
  expect(changedFilters('?state=DL&page=2', '?state=HR&q=private+name')).toEqual(['q', 'state']);
  expect(changedFilters('?state=DL', '?state=DL&page=3')).toEqual([]);
});

it('sends each ranking event once, and nothing from other pages', async () => {
  const page = (
    <>
      <Link to="/rankings?q=typed+words&state=DL">filter</Link>
      <Link to="/rankings?q=typed+words&state=DL&page=2">next</Link>
      <Link to="/rankings/boards">boards</Link>
      <Link to="/schools/fixture-school">school</Link>
    </>
  );
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  await act(async () => {
    root.render(
      <MemoryRouter initialEntries={['/rankings']}>
        <Routes>
          <Route element={<RankingAnalytics />}>
            <Route path="/rankings" element={page} />
            <Route path="/rankings/boards" element={page} />
          </Route>
          <Route path="/schools/:slug" element={<Link to="/rankings">back</Link>} />
        </Routes>
      </MemoryRouter>,
    );
  });
  const sent = () => vi.mocked(track).mock.calls.splice(0);
  const click = (text: string) => act(async () => {
    [...container.querySelectorAll('a')].find((a) => a.textContent === text)!.click();
  });
  expect(sent()).toEqual([['ranking_view', { ranking_page: '/rankings' }]]);
  await click('filter');
  expect(sent()).toEqual([['ranking_filter_apply', { ranking_page: '/rankings', filters: 'q,state' }]]);
  await click('next');
  expect(sent()).toEqual([]);
  await click('boards');
  expect(sent()).toEqual([
    ['ranking_category_select', { category: '/rankings/boards', ranking_page: '/rankings' }],
    ['ranking_view', { ranking_page: '/rankings/boards' }],
  ]);
  await click('school');
  expect(sent()).toEqual([['ranking_school_click', { school_slug: 'fixture-school', ranking_page: '/rankings/boards' }]]);
  await click('back');
  expect(sent()).toEqual([['ranking_view', { ranking_page: '/rankings' }]]);
  act(() => root.unmount());
  container.remove();
});
