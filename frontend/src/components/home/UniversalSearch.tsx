import { Fragment, useEffect, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent, type MutableRefObject, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { useDebounce } from '../../hooks/useDebounce';
import { recentSearches, rememberSearch, searchHistoryPaused, useLocalFlag, useLocalList } from '../../hooks/usePersonal';
import { searchService } from '../../services/publicApi';
import type { SearchCategory, SearchHit, SearchSuggestions } from '../../types/api';
import { Icon, type IconName } from '../common/Icon';

/** The groups of the dropdown, in the words visitors use; schools, places and school searches are one group. */
const GROUPS: Record<SearchCategory, { group: string; label: string; icon: IconName }> = {
  SCHOOL: { group: 'schools', label: 'Schools', icon: 'building' },
  PLACE: { group: 'schools', label: 'Schools', icon: 'pin' },
  SCHOOL_SEARCH: { group: 'schools', label: 'Schools', icon: 'search' },
  EXAM: { group: 'exams', label: 'Entrance Exams', icon: 'graduation' },
  PRACTICE: { group: 'practice', label: 'Mock Tests & Practice', icon: 'target' },
  STUDY: { group: 'study', label: 'Question Papers & Study Materials', icon: 'bookOpen' },
  ADMISSION: { group: 'admissions', label: 'Admissions', icon: 'file' },
  EXAM_UPDATE: { group: 'updates', label: 'Exam Updates', icon: 'megaphone' },
  RANKING: { group: 'rankings', label: 'Rankings', icon: 'trophy' },
  SCHOLARSHIP: { group: 'scholarships', label: 'Scholarships', icon: 'sparkle' },
  JOB: { group: 'jobs', label: 'Jobs', icon: 'users' },
};

interface Option { id: string; title: string; detail?: string | null; icon: IconName; href?: string; fill?: string; group?: string }

const MIN = 2;
const cache = new Map<string, SearchSuggestions>();

/** Fetches suggestions for a term, from this page's cache when it was asked before. */
export function fetchSuggestions(term: string, signal?: AbortSignal): Promise<SearchSuggestions> {
  const hit = cache.get(term.toLowerCase());
  if (hit) return Promise.resolve(hit);
  return searchService.suggest(term, signal).then((data) => {
    if (cache.size > 50) cache.clear();
    cache.set(term.toLowerCase(), data);
    return data;
  });
}

/** The words of `text` that match a search term, in bold; plain text, so nothing typed can become markup. */
export function highlight(text: string, terms: string[]): ReactNode {
  const words = terms.filter((t) => t.length >= 2 && /^[\p{L}\p{N}]+$/u.test(t)).sort((a, b) => b.length - a.length);
  if (!words.length) return text;
  const pattern = new RegExp(`(${words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'giu');
  return text.split(pattern).map((part, i) => (i % 2 === 1
    ? <strong key={i} className="font-bold text-navy">{part}</strong>
    : <Fragment key={i}>{part}</Fragment>));
}

/**
 * The home page's search box (WAI-ARIA combobox): one box for schools, places, entrance exams, mock tests, papers,
 * admissions, exam notices, rankings and jobs. Suggestions come from the site's own pages, grouped by kind; arrows move,
 * Enter opens the highlighted one (or, with none highlighted, submits the form), Escape closes. With an empty box it
 * offers the visitor's recent searches, kept only in this browser. `latest` always holds the answer for the text typed.
 */
export function UniversalSearchInput({ id, value, onChange, latest, placeholder }: {
  id: string;
  value: string;
  onChange: (value: string) => void;
  latest: MutableRefObject<SearchSuggestions | null>;
  placeholder: string;
}) {
  const navigate = useNavigate();
  const listId = `${id}-list`;
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [result, setResult] = useState<SearchSuggestions | null>(null);
  const [failed, setFailed] = useState(false);
  const wrapper = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [place, setPlace] = useState<{ top: number; left: number; width: number; maxHeight: number } | null>(null);
  const recent = useLocalList(recentSearches);
  const paused = useLocalFlag(searchHistoryPaused);
  const typed = value.trim();
  const term = useDebounce(typed, 250);

  useEffect(() => {
    if (term.length < MIN) return undefined;
    const controller = new AbortController();
    setFailed(false);
    fetchSuggestions(term, controller.signal)
      .then((data) => setResult(data))
      .catch(() => { if (!controller.signal.aborted) setFailed(true); });
    return () => controller.abort();
  }, [term]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const t = e.target as Node;
      if (wrapper.current && !wrapper.current.contains(t) && !panel.current?.contains(t)) setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const fresh = result && typed.length >= MIN && result.query.toLowerCase() === typed.slice(0, 100).toLowerCase() ? result : null;
  latest.current = fresh;
  const waiting = typed.length >= MIN && !fresh && !failed;
  // While a newer query loads, the last answer stays on screen (no flicker); Enter waits for the new one.
  const shown = fresh ?? (typed.length >= MIN && !failed ? result : null);

  const options = useMemo<Option[]>(() => {
    if (typed.length < MIN) {
      return recent.map((r, i) => ({ id: `r${i}`, title: r, icon: 'clock' as IconName, fill: r }));
    }
    const list: Option[] = (shown?.hits ?? []).map((h: SearchHit, i) => ({
      id: `h${i}`, title: h.title, detail: h.detail, icon: GROUPS[h.category].icon, href: h.path, group: GROUPS[h.category].group,
    }));
    const schoolHits = shown?.hits.some((h) => GROUPS[h.category].group === 'schools');
    if (shown?.allSchoolsPath && schoolHits) {
      list.push({ id: 'all', title: `View all school results for “${typed}”`, icon: 'arrowRight', href: shown.allSchoolsPath, group: 'all' });
    }
    return list;
  }, [typed, shown, recent]);

  const go = (o: Option) => {
    if (o.fill !== undefined) {
      onChange(o.fill);
      setActive(-1);
      input.current?.focus();
      return;
    }
    if (typed) rememberSearch(typed);
    setOpen(false);
    setActive(-1);
    if (o.href) navigate(o.href);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setOpen(true);
      setActive((i) => (options.length ? (i + 1) % options.length : -1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i) => (options.length ? (i <= 0 ? options.length - 1 : i - 1) : -1));
    } else if (e.key === 'Escape') {
      setOpen(false);
      setActive(-1);
    } else if (e.key === 'Enter' && open && active >= 0 && options[active]) {
      e.preventDefault(); // open the highlighted suggestion instead of submitting the form
      go(options[active]);
    } else if (e.key === 'Enter') {
      setOpen(false);
    }
  };

  const showList = open && (typed.length >= MIN || options.length > 0 || paused);

  // The list is drawn over the page (a portal, fixed under the box), so the clipped hero frame cannot cut it off.
  useLayoutEffect(() => {
    if (!showList) return undefined;
    const measure = () => {
      const r = wrapper.current?.getBoundingClientRect();
      if (r) setPlace({ top: r.bottom + 4, left: r.left, width: r.width, maxHeight: Math.max(160, window.innerHeight - r.bottom - 16) });
    };
    measure();
    window.addEventListener('resize', measure);
    window.addEventListener('scroll', measure, true);
    return () => {
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', measure, true);
    };
  }, [showList]);
  const groupLabel = (o: Option, i: number) => {
    if (!o.group || o.group === 'all' || (i > 0 && options[i - 1].group === o.group)) return null;
    const label = Object.values(GROUPS).find((g) => g.group === o.group)?.label;
    return <li role="presentation" className="px-4 pb-1 pt-2.5 text-[11px] font-bold uppercase tracking-wide text-slate-500">{label}</li>;
  };

  return (
    <div ref={wrapper} className="relative">
      <label htmlFor={id} className="sr-only">Search schools, exams, mock tests and admissions</label>
      <Icon name="search" className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
      <input
        ref={input}
        id={id}
        type="search"
        enterKeyHint="search"
        role="combobox"
        aria-expanded={showList}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={active >= 0 && options[active] ? `${listId}-${options[active].id}` : undefined}
        autoComplete="off"
        maxLength={100}
        value={value}
        onChange={(e) => { onChange(e.target.value); setOpen(true); setActive(-1); }}
        onFocus={() => setOpen(true)}
        onKeyDown={onKeyDown}
        placeholder={placeholder}
        className="input h-12 pl-11 pr-10 [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <button type="button" aria-label="Clear search" onClick={() => { onChange(''); setActive(-1); input.current?.focus(); }}
          className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-slate-500 hover:bg-slate-100 hover:text-ink">
          <Icon name="close" className="h-4 w-4" />
        </button>
      )}
      {showList && place && createPortal(
        <div ref={panel} style={{ position: 'fixed', top: place.top, left: place.left, width: place.width, maxHeight: place.maxHeight }}
          className="z-[600] flex flex-col overflow-hidden rounded-2xl bg-white text-left shadow-lift ring-1 ring-slate-200">
          {typed.length < MIN && (
            <div className="flex items-center justify-between border-b border-slate-100 px-4 py-2 text-xs text-slate-500">
              <span>{paused ? 'Search history is paused' : recent.length ? 'Recent searches (this device only)' : 'Type a school, city, exam or class'}</span>
              <span className="flex gap-3">
                {recent.length > 0 && (
                  <button type="button" className="font-semibold text-brand-700 hover:underline" onClick={() => recentSearches.clear()}>Clear</button>
                )}
                <button type="button" className="font-semibold text-brand-700 hover:underline" onClick={() => searchHistoryPaused.set(!paused)}>
                  {paused ? 'Resume' : 'Pause'}
                </button>
              </span>
            </div>
          )}
          {fresh?.correctedTo && (
            <p className="border-b border-slate-100 px-4 py-2 text-xs text-slate-600">
              Showing results for <strong className="font-semibold text-ink">{fresh.correctedTo}</strong>
            </p>
          )}
          <ul id={listId} role="listbox" aria-label="Search suggestions" className="max-h-[26rem] min-h-0 flex-1 overflow-y-auto py-1">
            {options.map((o, i) => (
              <Fragment key={o.id}>
                {groupLabel(o, i)}
                <li id={`${listId}-${o.id}`} role="option" aria-selected={i === active}
                  onMouseDown={(e) => e.preventDefault()} onClick={() => go(o)} onMouseEnter={() => setActive(i)}
                  className={`flex cursor-pointer items-center gap-3 px-4 py-2 text-sm ${i === active ? 'bg-brand-50' : ''} ${o.group === 'all' ? 'border-t border-slate-100 font-semibold text-brand-700' : ''}`}>
                  <Icon name={o.icon} className="h-4 w-4 shrink-0 text-slate-400" />
                  <span className="min-w-0 flex-1">
                    <span className={`block truncate ${o.group === 'all' ? '' : 'font-medium text-ink'}`}>
                      {o.group && o.group !== 'all' ? highlight(o.title, shown?.terms ?? []) : o.title}
                    </span>
                    {o.detail && <span className="block truncate text-xs text-slate-500">{o.detail}</span>}
                  </span>
                </li>
              </Fragment>
            ))}
          </ul>
          {waiting && !shown?.hits.length && (
            <p role="status" className="flex items-center gap-2 px-4 py-3 text-xs text-slate-500">
              <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-slate-300 border-t-royal-600" aria-hidden />
              Searching…
            </p>
          )}
          {fresh && fresh.hits.length === 0 && (
            <div role="status" className="px-4 py-3 text-sm text-slate-600">
              <p>No matches for “{typed}”. Try a school name, city, PIN code, exam or class.</p>
              <button type="button" className="mt-1 font-semibold text-brand-700 hover:underline"
                onClick={() => go({ id: 'q', title: '', icon: 'search', href: `/schools?q=${encodeURIComponent(typed)}#directory` })}>
                Search the school directory instead
              </button>
            </div>
          )}
          {failed && typed.length >= MIN && (
            <p className="border-t border-slate-100 px-4 py-2 text-xs text-slate-500">Suggestions are unavailable right now — press Search to see results.</p>
          )}
        </div>,
        document.body,
      )}
    </div>
  );
}
