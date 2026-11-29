import { useEffect, useRef, type MouseEvent } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { track } from '../../utils/analytics';

/** Address parts that move through a list rather than filter it. */
const NOT_FILTERS = new Set(['page', 'tab']);

/** The names of the filters that differ between two addresses. Only names: a value can be what a visitor typed. */
export function changedFilters(before: string, after: string): string[] {
  const a = new URLSearchParams(before);
  const b = new URLSearchParams(after);
  return [...new Set([...a.keys(), ...b.keys()])].filter((k) => !NOT_FILTERS.has(k) && a.get(k) !== b.get(k)).sort();
}

/**
 * Wraps the ranking pages only and sends their four events: a page opened, filters changed, another ranking page chosen
 * and a school opened. track() sends nothing without the visitor's consent. `contents` keeps the layout as it was.
 */
export function RankingAnalytics() {
  const { pathname, search } = useLocation();
  const last = useRef<{ pathname: string; search: string } | null>(null);

  useEffect(() => {
    const before = last.current;
    last.current = { pathname, search };
    if (before?.pathname !== pathname) {
      track('ranking_view', { ranking_page: pathname });
    } else {
      const filters = changedFilters(before.search, search);
      if (filters.length > 0) track('ranking_filter_apply', { ranking_page: pathname, filters: filters.join(',') });
    }
  }, [pathname, search]);

  const onClick = (e: MouseEvent) => {
    const link = (e.target as Element).closest?.('a');
    if (!link || link.origin !== window.location.origin) return;
    const school = /^\/schools\/([a-z0-9-]+)$/.exec(link.pathname);
    if (school) {
      track('ranking_school_click', { school_slug: school[1], ranking_page: pathname });
    } else if (/^\/rankings(\/|$)/.test(link.pathname) && link.pathname !== pathname) {
      track('ranking_category_select', { category: link.pathname, ranking_page: pathname });
    }
  };

  return <div className="contents" onClickCapture={onClick}><Outlet /></div>;
}
