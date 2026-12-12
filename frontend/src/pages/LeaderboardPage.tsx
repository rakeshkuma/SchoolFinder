import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Icon, type IconName } from '../components/common/Icon';
import { SignInOptions } from '../components/common/SignInOptions';
import { EmptyState, ErrorState } from '../components/common/States';
import { POINTS_RULES } from '../components/exam/LeaderboardJoin';
import { useApi } from '../hooks/useApi';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useMember } from '../hooks/useMember';
import {
  TRACKS, leaderboardService, useGuestToken, type LeaderboardPage as Board, type LeaderboardParams,
  type LeaderboardPeriod, type LeaderboardRow,
} from '../services/participantApi';
import { OLYMPIAD_PATH, olympiadClassPath } from '../content/olympiad';
import { examService, locationService, practiceService } from '../services/publicApi';
import type { PracticeSetSummary } from '../types/api';
import { track } from '../utils/analytics';

const PERIODS: [LeaderboardPeriod, string][] = [['TODAY', 'Today'], ['WEEK', 'This week'], ['MONTH', 'This month'], ['ALL', 'All time']];

/** What is ranked: every practice point, one exam, a category, or the daily quiz. Values are URL-safe keys. */
const SCOPES: { key: string; label: string; params: Partial<LeaderboardParams>; prep?: string }[] = [
  { key: '', label: 'All practice (All India)', params: {} },
  { key: 'jnvst', label: 'Navodaya entrance (JNVST)', params: { exam: 'jnvst' }, prep: '/exams/jnvst' },
  { key: 'aissee', label: 'Sainik School entrance (AISSEE)', params: { exam: 'aissee' }, prep: '/exams/aissee' },
  { key: 'rms-cet', label: 'Military School entrance (RMS CET)', params: { exam: 'rms-cet' }, prep: '/exams/rms' },
  { key: 'netarhat', label: 'Netarhat entrance (Class VI)', params: { exam: 'netarhat' }, prep: '/exams/netarhat' },
  { key: 'school', label: 'School subjects', params: { category: 'SCHOOL' } },
  { key: 'olympiad', label: 'Olympiads', params: { category: 'OLYMPIAD' } },
  { key: 'daily', label: 'Daily quiz', params: { daily: true } },
];

const SIZES = [10, 50, 100];
const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
/** The separate Olympiad leaderboard's own address; like every leaderboard it is kept out of search results. */
export const OLYMPIAD_LEADERBOARD_PATH = '/exams/leaderboard/olympiad';

/** ?class=5 on the Olympiad leaderboard: a class from 1 to 12, else 0 (all classes). */
export function olympiadClassParam(value: string | null): number {
  const n = Number(value);
  return Number.isInteger(n) && n >= 1 && n <= 12 && String(n) === value ? n : 0;
}

/** "Class V" to 5; 0 for anything else. */
export function classNumber(level: string | null | undefined): number {
  const m = /^Class ([IVX]+)$/.exec(level ?? '');
  return m ? Math.max(0, ROMAN.indexOf(m[1])) : 0;
}
/** Below this many students a percentile says more about chance than about the student, so it is not shown. */
export const PERCENTILE_MIN = 20;

/** The ranking chosen in the menu (?scope=), else the preset for an exam guide's ?exam= link, else everything. */
export function scopeFor(scopeParam: string | null, exam: string) {
  return SCOPES.find((s) => s.key === (scopeParam ?? exam)) ?? SCOPES[0];
}

/** "Top 4%": the share of ranked students at or above this rank, rounded up; null when too few are ranked. */
export function topPercent(rank: number, participants: number): number | null {
  if (participants < PERCENTILE_MIN || rank < 1) return null;
  return Math.max(1, Math.ceil((rank / participants) * 100));
}

/** What the student above has that this student lacks, in the view's own unit. */
export function gapToNext(me: LeaderboardRow, above: LeaderboardRow | null, testView: boolean): string | null {
  if (!above) return null;
  if (testView) {
    const gap = Number(((above.marks ?? 0) - (me.marks ?? 0)).toFixed(2));
    return gap > 0 ? `${gap} ${gap === 1 ? 'mark' : 'marks'} behind #${above.rank}` : `Level on marks with #${above.rank}: accuracy decides`;
  }
  const gap = above.points - me.points;
  return gap > 0 ? `${gap.toLocaleString('en-IN')} points behind #${above.rank}` : `Level on points with #${above.rank}: accuracy decides`;
}

/** "87.5 / 100" */
export function marksText(row: LeaderboardRow): string {
  return row.marks == null ? '–' : `${row.marks}${row.maxMarks != null ? ` / ${row.maxMarks}` : ''}`;
}

/** "1 h 12 min", "38 min", "45 s"; a dash when the attempt was not timed. */
export function durationText(seconds: number | null | undefined): string {
  if (seconds == null) return '–';
  if (seconds < 60) return `${seconds} s`;
  const m = Math.round(seconds / 60);
  return m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m} min`;
}

const testsWord = (n: number) => `${n} ${n === 1 ? 'test' : 'tests'}`;

/** Badge codes shown beside a name, with a short label; the full rules are on the badges page. */
export const BADGE_LABELS: Record<string, string> = {
  TOP_10: 'Top 10 performer', TOP_100: 'Top 100 performer', ACCURACY_CHAMPION: 'Accuracy champion',
  STREAK_30: '30-day streak', STREAK_7: 'Consistent learner', MATHEMATICS_MASTER: 'Mathematics master',
  MENTAL_ABILITY_CHAMPION: 'Mental ability champion', JNVST_CHAMPION: 'JNVST champion',
  AISSEE_CHAMPION: 'AISSEE champion', NETARHAT_CHAMPION: 'Netarhat champion', OLYMPIAD_PERFORMER: 'Olympiad performer',
  TESTS_50: '50 tests', TESTS_10: '10 tests',
};
/** Climbing this many places in a week earns the "Rising star" tag. */
export const RISING_STAR = 3;

/** "▲ 3", "▼ 1", "New", or null when there is nothing to say (no change, or movement not worked out). */
export function movementText(row: LeaderboardRow): { text: string; label: string; tone: 'up' | 'down' | 'new' } | null {
  if (row.newEntry) return { text: 'New', label: 'New in the ranking this week', tone: 'new' };
  const m = row.movement;
  if (m == null || m === 0) return null;
  const n = Math.abs(m);
  return m > 0
    ? { text: `▲ ${n}`, label: `Up ${n} ${n === 1 ? 'place' : 'places'} since last week`, tone: 'up' }
    : { text: `▼ ${n}`, label: `Down ${n} ${n === 1 ? 'place' : 'places'} since last week`, tone: 'down' };
}

/** The tags beside a name: "Rising star" for a big climb, then the student's notable badges. */
export function tagsFor(row: LeaderboardRow): string[] {
  const tags = (row.movement ?? 0) >= RISING_STAR ? ['Rising star'] : [];
  (row.badges ?? []).forEach((b) => { if (BADGE_LABELS[b]) tags.push(BADGE_LABELS[b]); });
  return tags;
}

/** How the latest score compares with the first of the recent ones, in percentage points; null with fewer than two. */
export function improvement(recent: number[] | undefined): number | null {
  if (!recent || recent.length < 2) return null;
  return recent[recent.length - 1] - recent[0];
}

/**
 * Students ranked by points from the practice already on the site, or one test ranked by each student's best complete
 * attempt. Every filter is in the address, so a view can be shared. Students who are not publicly listed keep their
 * place but show as "Private learner".
 */
export function LeaderboardPage({ olympiad = false }: { olympiad?: boolean } = {}) {
  useDocumentTitle(olympiad ? 'Olympiad leaderboard: class-wise practice ranks' : 'Practice leaderboard: free mock test ranks');
  const [sp, setSp] = useSearchParams();
  const { status } = useMember();
  const token = useGuestToken();
  const period = (PERIODS.some(([p]) => p === sp.get('period')) ? sp.get('period') : 'ALL') as LeaderboardPeriod;
  const exam = sp.get('exam') ?? '';
  const cls = olympiad ? olympiadClassParam(sp.get('class')) : 0;
  const level = cls ? `Class ${ROMAN[cls]}` : '';
  const scope = olympiad
    ? { ...scopeFor('olympiad', ''), prep: cls ? olympiadClassPath(cls) : OLYMPIAD_PATH }
    : scopeFor(sp.get('scope'), exam);
  const section = sp.get('section') ?? '';
  const state = sp.get('state') ?? '';
  const trackCode = sp.get('track') ?? '';
  const q = sp.get('q') ?? '';
  const test = sp.get('test') ?? '';
  const size = SIZES.includes(Number(sp.get('size'))) ? Number(sp.get('size')) : 50;
  const page = Math.max(0, Number(sp.get('page')) || 0);
  const [search, setSearch] = useState(q);
  // An exam outside the presets (from an exam guide's link) is ranked on its own and named in the menu.
  const otherExam = !olympiad && !!exam && !SCOPES.some((s) => s.key === exam) && !sp.get('scope');
  const exams = useApi(() => examService.all(), [], otherExam);
  const examName = exams.data?.find((e) => e.slug === exam)?.shortName;
  const examOfView = scope.params.exam ?? (otherExam ? exam : '');
  const sets = useApi(() => (examOfView ? practiceService.list(examOfView)
    : olympiad && level ? practiceService.list().then((all) => all.filter((s) => s.category === 'OLYMPIAD' && s.level === level))
      : Promise.resolve([] as PracticeSetSummary[])), [examOfView, olympiad, level]);
  const testSet = test ? sets.data?.find((s) => s.slug === test) : undefined;
  const testView = !!test;

  const params: LeaderboardParams = testView
    ? { period, test, state: state || undefined, track: trackCode || undefined, q: q || undefined, page, size }
    : {
      period, ...scope.params, ...(exam && !scope.params.exam && !scope.key ? { exam } : {}), level: level || undefined, section: section || undefined,
      state: state || undefined, track: trackCode || undefined, q: q || undefined, page, size,
    };
  const board = useApi(() => leaderboardService.get(params), [JSON.stringify(params), status, token]);
  const states = useApi(() => locationService.states(), []);
  const bank = useApi(() => practiceService.bank(), []);
  const stateName = useMemo(() => new Map((states.data ?? []).map((s) => [s.code, s.name])), [states.data]);
  const subjects = useMemo(() => {
    const counts = new Map<string, number>();
    (bank.data?.questions ?? []).filter((x) => (olympiad ? x.category === 'OLYMPIAD' && (!level || x.level === level) : !examOfView || x.examSlug === examOfView))
      .forEach((x) => counts.set(x.section, (counts.get(x.section) ?? 0) + 1));
    return [...counts.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  }, [bank.data, examOfView, olympiad, level]);
  /** Classes that have Olympiad questions, for the class menu (counted from the bank, never typed in). */
  const classes = useMemo(() => [...new Set((bank.data?.questions ?? []).filter((x) => x.category === 'OLYMPIAD')
    .map((x) => classNumber(x.level)).filter((n) => n > 0))].sort((a, b) => a - b), [bank.data]);
  const mocks = (sets.data ?? []).filter((s) => s.kind === 'MOCK');
  const quizzes = (sets.data ?? []).filter((s) => s.kind === 'QUIZ');

  const viewed = useRef(false);
  useEffect(() => {
    if (viewed.current) return;
    viewed.current = true;
    track('leaderboard_view', { scope: olympiad ? 'olympiad_page' : scope.key || 'all', test_view: testView, ...(olympiad ? { level: level || 'all' } : {}) });
  }, [scope.key, testView, olympiad, level]);

  const update = (changes: Record<string, string | null>, keepPage = false) => {
    const next = new URLSearchParams(sp);
    Object.entries(changes).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)));
    if (!keepPage) next.delete('page');
    const filters = Object.keys(changes).filter((k) => k !== 'page');
    if (filters.length) track('leaderboard_filter_use', { filter: filters.sort().join(',') });
    setSp(next, { replace: true });
  };
  const joined = status === 'signedIn' || !!token;
  const data = board.data;
  const showPodium = !!data && page === 0 && !q && data.rows.length > 0;
  const prep = scope.prep;

  return (
    <>
      <ArenaHero data={data} testView={testView} period={PERIODS.find(([p]) => p === period)?.[1] ?? 'All time'} olympiad={olympiad} level={level}>
        <div className="flex flex-wrap gap-2">
          {olympiad
            ? <Link to={scope.prep ?? OLYMPIAD_PATH} className="btn-accent">{level ? `Practise ${level} Olympiad` : 'Start Olympiad practice'}</Link>
            : <Link to="/exams/practice/session?mode=DAILY&timer=1" className="btn-accent">Take today’s quiz</Link>}
          {olympiad && <Link to="/exams/leaderboard" className="btn bg-white/10 text-white ring-1 ring-white/20 hover:bg-white/20">All-exam leaderboard</Link>}
          {!olympiad && prep && <Link to={prep} className="btn bg-white/10 text-white ring-1 ring-white/20 hover:bg-white/20">{scope.label.replace(/ \(.*\)$/, '')} mock tests</Link>}
          <Link to="/exams/achievements" className="btn bg-white/10 text-white ring-1 ring-white/20 hover:bg-white/20"><Icon name="trophy" className="h-4 w-4" /> Badges</Link>
          <Link to="/exams/practice" className="btn bg-white/10 text-white ring-1 ring-white/20 hover:bg-white/20">Practice centre</Link>
        </div>
      </ArenaHero>
      <div className="container-page space-y-6 py-8">
        <section className="card space-y-4 p-4 sm:p-5" aria-label="Leaderboard filters">
          <div className="flex flex-wrap gap-1 rounded-xl bg-slate-100 p-1" role="radiogroup" aria-label="Period">
            {PERIODS.map(([p, label]) => (
              <button key={p} type="button" role="radio" aria-checked={period === p} onClick={() => update({ period: p === 'ALL' ? null : p })}
                className={`flex-1 rounded-lg px-3 py-1.5 text-sm font-semibold transition ${period === p ? 'bg-white text-ink shadow-sm' : 'text-slate-600 hover:text-ink'}`}>
                {label}
              </button>
            ))}
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {olympiad ? (
              <label className="block text-sm">
                <span className="label">Class</span>
                <select className="input" value={cls ? String(cls) : ''} onChange={(e) => update({ class: e.target.value || null, test: null, section: null })}>
                  <option value="">All classes</option>
                  {classes.map((n) => <option key={n} value={n}>Class {ROMAN[n]}</option>)}
                  {cls > 0 && !classes.includes(cls) && <option value={cls}>Class {ROMAN[cls]}</option>}
                </select>
              </label>
            ) : (
            <label className="block text-sm">
              <span className="label">Ranking</span>
              <select className="input" value={otherExam ? `exam:${exam}` : scope.key}
                onChange={(e) => update(e.target.value.startsWith('exam:')
                  ? { scope: null, exam: e.target.value.slice(5), test: null, section: null }
                  : { scope: e.target.value || null, exam: null, test: null, section: null })}>
                {SCOPES.map((s) => <option key={s.key} value={s.key}>{s.label}</option>)}
                {otherExam && <option value={`exam:${exam}`}>{examName ?? exam} (this exam)</option>}
              </select>
            </label>
            )}
            {examOfView || (olympiad && level) ? (
              <label className="block text-sm">
                <span className="label">Test</span>
                <select className="input" value={test} onChange={(e) => update({ test: e.target.value || null, section: null })}>
                  <option value="">{olympiad ? 'All Olympiad tests (points)' : 'All tests (points)'}</option>
                  {mocks.length > 0 && (
                    <optgroup label="Full mock tests">
                      {mocks.map((s) => <option key={s.slug} value={s.slug}>{s.title}</option>)}
                    </optgroup>
                  )}
                  {quizzes.length > 0 && (
                    <optgroup label="Practice tests">
                      {quizzes.map((s) => <option key={s.slug} value={s.slug}>{s.title}</option>)}
                    </optgroup>
                  )}
                  {test && !testSet && <option value={test}>{test}</option>}
                </select>
              </label>
            ) : null}
            {!testView && (
              <label className="block text-sm">
                <span className="label">Subject</span>
                <select className="input" value={section} onChange={(e) => update({ section: e.target.value || null })}>
                  <option value="">All subjects</option>
                  {subjects.map(([s, n]) => <option key={s} value={s}>{s}{n < 20 ? ' (few questions yet)' : ''}</option>)}
                </select>
              </label>
            )}
            <label className="block text-sm">
              <span className="label">State</span>
              <select className="input" value={state} onChange={(e) => update({ state: e.target.value || null })}>
                <option value="">All India</option>
                {(states.data ?? []).map((s) => <option key={s.code} value={s.code}>{s.name}</option>)}
              </select>
            </label>
            <label className="block text-sm">
              <span className="label">Preparing for</span>
              <select className="input" value={trackCode} onChange={(e) => update({ track: e.target.value || null })}>
                <option value="">Everyone</option>
                {TRACKS.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
              </select>
            </label>
          </div>
          <div className="flex flex-wrap items-end gap-3">
            <form className="flex min-w-0 basis-full gap-2 sm:basis-0 sm:flex-1" role="search" onSubmit={(e) => { e.preventDefault(); update({ q: search.trim() || null }); }}>
              <label className="sr-only" htmlFor="lb-search">Search by nickname</label>
              <input id="lb-search" className="input" maxLength={24} placeholder="Search by nickname" value={search} onChange={(e) => setSearch(e.target.value)} />
              <button type="submit" className="btn-secondary"><Icon name="search" className="h-4 w-4" /><span className="sr-only">Search</span></button>
            </form>
            <div className="flex items-center gap-1 text-sm" role="group" aria-label="How many to show">
              {SIZES.map((n) => (
                <button key={n} type="button" aria-pressed={size === n} onClick={() => update({ size: n === 50 ? null : String(n) })}
                  className={`chip px-3 py-1 ${size === n ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}>Top {n}</button>
              ))}
            </div>
          </div>
          {!olympiad && scope.key === 'olympiad' && (
            <p className="text-xs text-slate-600">
              Want one class at a time? <Link to={OLYMPIAD_LEADERBOARD_PATH} className="link font-semibold">Open the class-wise Olympiad leaderboard →</Link>
            </p>
          )}
          {testView && (
            <p className="text-xs text-slate-600">
              {testSet ? <><strong className="text-ink">{testSet.title}</strong> · {testSet.questionCount} questions · </> : null}
              Each student’s best complete attempt (at least half answered, not flagged) in this period, by marks, then accuracy,
              then who scored it first. Time taken is shown but never changes a rank.{' '}
              <Link to={`/exams/practice/${test}`} className="link font-semibold">Take this test →</Link>
            </p>
          )}
        </section>

        {board.error ? <ErrorState error={board.error} onRetry={board.reload} /> : !data ? <BoardSkeleton /> : (
          <>
            <MyRankCard data={data} joined={joined} stateName={stateName} testView={testView} />
            {data.participants === 0 ? (
              <EmptyState title={testView ? 'No one has a ranked score on this test yet' : 'No one has points here yet'}>
                {testView
                  ? <>Finish the test, timed, with at least half the questions answered, and your score is ranked here.{' '}
                    <Link to={`/exams/practice/${test}`} className="link">Take the test →</Link></>
                  : olympiad
                    ? <>Be the first: every Olympiad practice question you get right earns points.{' '}
                      <Link to={scope.prep ?? OLYMPIAD_PATH} className="link">{level ? `Practise ${level} →` : 'Start Olympiad practice →'}</Link></>
                    : <>Be the first: every practice test and the daily quiz earn points.{' '}
                      <Link to="/exams/practice/session?mode=DAILY&timer=1" className="link">Take today’s quiz →</Link></>}
              </EmptyState>
            ) : (
              <>
                <p className="text-sm text-slate-600">
                  <strong className="text-ink">{data.participants.toLocaleString('en-IN')}</strong> {data.participants === 1 ? 'student' : 'students'} ranked
                  {q && <> · {data.matches} {data.matches === 1 ? 'match' : 'matches'} for “{q}” (public nicknames only)</>}
                </p>
                {showPodium && <Podium rows={data.rows.slice(0, 3)} stateName={stateName} testView={testView} />}
                <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
                  <div className="min-w-0 space-y-4">
                    {data.rows.length === 0 ? <EmptyState title="No public nickname matches this search." />
                      : <RankList rows={showPodium ? data.rows.slice(3) : data.rows} stateName={stateName} testView={testView}
                        leader={page === 0 && !q ? data.rows[0] : undefined} />}
                    <Pager page={data.page} size={data.size} total={data.matches} onPage={(p) => update({ page: p === 0 ? null : String(p) }, true)} />
                  </div>
                  <SidePanel rows={data.rows} testView={testView} />
                </div>
              </>
            )}
          </>
        )}

        <details className="card p-5 text-sm text-slate-600">
          <summary className="cursor-pointer font-semibold text-ink">How points and ranks work</summary>
          <ul className="mt-3 list-disc space-y-1 pl-5">
            {POINTS_RULES.map((r) => <li key={r}>{r}</li>)}
            <li>Points rankings go by points, then accuracy (correct ÷ attempted), then whoever reached their points first.</li>
            <li>A test ranking takes each student’s best complete attempt at that one test: marks first, then accuracy, then the
              earlier attempt. Retaking a test cannot count twice, and time taken never decides a rank, so extra time allowed to a
              student never counts against them.</li>
            <li>“Top X%” appears once at least {PERCENTILE_MIN} students are ranked in the view.</li>
            <li>In an all-time view, ▲ and ▼ show places gained or lost against the same ranking 7 days ago; “New” means not
              ranked then. Climbing {RISING_STAR} or more places makes a “Rising star”.</li>
            <li>Others see a nickname as its first word and the next word’s first letter (“Asha S.”); only you see yours in full.</li>
            <li>Everyone with points is ranked, so positions are true; students who keep their name private show as “Private learner”.
              Under-18s are shown only if they state that a parent or guardian agrees. You can switch to private, or delete your
              results, at any time from <Link to="/exams/practice/progress" className="link">your progress page</Link>.</li>
            <li>Browser tests cannot rule out every kind of help; unusual results are reviewed.</li>
            {olympiad && <li>The Olympiad leaderboard counts points from SchoolDhundo’s own Olympiad practice questions, which are
              original and not taken from any Olympiad paper. A class ranking counts only that class’s questions. It is a practice
              ranking, not a result or ranking of SOF or any other Olympiad organiser.</li>}
          </ul>
        </details>
      </div>
    </>
  );
}

function trackLabel(trackValue: string | null) {
  return TRACKS.find((t) => t.value === trackValue)?.label ?? null;
}

function Avatar({ row, size = 'h-10 w-10 text-sm' }: { row: LeaderboardRow; size?: string }) {
  return (
    <span aria-hidden className={`grid shrink-0 place-items-center rounded-full font-display font-bold ${size} ${row.nickname
      ? 'bg-gradient-to-br from-brand-500 to-violet-500 text-white' : 'bg-slate-200 text-slate-500'}`}>
      {row.initials ?? <Icon name="shield" className="h-4 w-4" />}
    </span>
  );
}

function place(row: LeaderboardRow, stateName: Map<string, string>) {
  return [row.city, row.stateCode ? stateName.get(row.stateCode) ?? row.stateCode : null].filter(Boolean).join(', ');
}

/** The headline number of a row: marks in a test ranking, points otherwise. */
function score(row: LeaderboardRow, testView: boolean) {
  return testView ? marksText(row) : `${row.points.toLocaleString('en-IN')} pts`;
}

const MEDAL = [
  { ring: 'ring-amber-300', bg: 'from-amber-300 to-amber-600', label: 'Gold', height: 'h-32 sm:h-44' },
  { ring: 'ring-slate-300', bg: 'from-slate-300 to-slate-500', label: 'Silver', height: 'h-24 sm:h-32' },
  { ring: 'ring-orange-300', bg: 'from-orange-300 to-orange-600', label: 'Bronze', height: 'h-20 sm:h-24' },
];

/** The top three as a podium (2nd, 1st, 3rd from left), with medals by rank. */
export function Podium({ rows, stateName, testView = false }: { rows: LeaderboardRow[]; stateName: Map<string, string>; testView?: boolean }) {
  const order = rows.length >= 3 ? [1, 0, 2] : rows.map((_, i) => i);
  return (
    <section aria-label="Top three" className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-ink via-slate-900 to-brand-950 px-3 pt-8 shadow-lift sm:px-8 sm:pt-10">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-48 max-w-md rounded-full bg-accent-400/20 blur-3xl" />
      <ol className={`relative mx-auto grid max-w-3xl items-end gap-2 sm:gap-5 ${rows.length >= 3 ? 'grid-cols-3' : rows.length === 2 ? 'max-w-xl grid-cols-2' : 'max-w-xs grid-cols-1'}`}>
        {order.map((i) => {
          const r = rows[i];
          const medal = MEDAL[Math.min(r.rank, 3) - 1] ?? MEDAL[2];
          const first = r.rank === 1;
          return (
            <li key={i} className="flex min-w-0 flex-col items-center text-center">
              {first ? <Icon name="crown" className="mb-1 h-7 w-7 text-accent-300 drop-shadow sm:h-9 sm:w-9" /> : <span className="mb-1 h-7 sm:h-9" aria-hidden />}
              <Avatar row={r} size={`ring-4 ${medal.ring} ${first ? 'h-16 w-16 text-lg sm:h-24 sm:w-24 sm:text-2xl' : 'h-12 w-12 text-base sm:h-16 sm:w-16 sm:text-lg'}`} />
              <p className={`mt-2 w-full truncate font-display text-sm font-bold sm:text-lg ${r.nickname ? 'text-white' : 'text-slate-400'}`}>
                {r.nickname ?? 'Private learner'}{r.me && ' (you)'}
              </p>
              <p className="w-full truncate text-xs text-slate-400">{place(r, stateName) || ' '}</p>
              <p className={`mt-1 font-display font-extrabold tabular-nums text-white ${first ? 'text-xl sm:text-3xl' : 'text-base sm:text-xl'}`}>{score(r, testView)}</p>
              {r.accuracy !== null && <p className="text-xs tabular-nums text-slate-400">{r.accuracy}% accuracy</p>}
              <span className="[&>span]:text-emerald-300"><Movement row={r} /></span>
              <div className={`mt-3 grid w-full place-items-start justify-center rounded-t-2xl bg-gradient-to-b pt-3 shadow-inner ${medal.bg} ${medal.height}`}>
                <span className="font-display text-3xl font-extrabold text-white drop-shadow sm:text-5xl">{r.rank}</span>
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-white drop-shadow">{medal.label}</span>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export function RankList({ rows, stateName, testView = false, leader }: {
  rows: LeaderboardRow[]; stateName: Map<string, string>; testView?: boolean; leader?: LeaderboardRow;
}) {
  if (rows.length === 0) return null;
  return (
    <ol className="card divide-y divide-slate-100 overflow-hidden" aria-label="Ranking">
      {rows.map((r, i) => <RankRow key={`${r.rank}-${i}`} row={r} stateName={stateName} testView={testView} leader={leader} />)}
    </ol>
  );
}

/** How far a row is from the leader, 0–100, for the bar under a name; null in a test ranking or without a leader. */
export function shareOfLeader(row: LeaderboardRow, leader: LeaderboardRow | undefined, testView: boolean): number | null {
  if (testView || !leader || leader.points <= 0) return null;
  return Math.max(2, Math.min(100, Math.round((row.points / leader.points) * 100)));
}

function RankRow({ row: r, stateName, testView, leader }: { row: LeaderboardRow; stateName: Map<string, string>; testView: boolean; leader?: LeaderboardRow }) {
  const bar = shareOfLeader(r, leader, testView);
  const where = place(r, stateName);
  const trackName = trackLabel(r.track);
  const accuracy = r.accuracy === null ? '–' : `${r.accuracy}%`;
  return (
    <li className={`flex items-center gap-3 px-4 py-3 transition hover:bg-slate-50 sm:gap-4 ${r.me ? 'bg-brand-50 ring-2 ring-inset ring-brand-300' : ''}`}>
      <span className="flex w-11 shrink-0 flex-col items-center">
        <span className={`grid h-8 min-w-[2rem] place-items-center rounded-lg px-1 font-display text-sm font-bold tabular-nums ${r.rank <= 10
          ? 'bg-gradient-to-br from-brand-600 to-violet-600 text-white shadow-sm' : 'bg-slate-100 text-slate-700'}`}>{r.rank}</span>
        <Movement row={r} />
      </span>
      <Avatar row={r} />
      <div className="min-w-0 flex-1">
        <p className={`truncate font-semibold ${r.nickname ? 'text-ink' : 'text-slate-500'}`}>
          {r.nickname ?? 'Private learner'}{r.me && <span className="ml-2 chip bg-brand-600 px-2 py-0.5 text-xs text-white">You</span>}
        </p>
        <Tags row={r} />
        <p className="truncate text-xs text-slate-500">{[where, trackName].filter(Boolean).join(' · ') || ' '}</p>
        {bar !== null && (
          <span className="mt-1 block h-1.5 max-w-xs overflow-hidden rounded-full bg-slate-100" aria-hidden>
            <span className="block h-full rounded-full bg-gradient-to-r from-brand-500 to-violet-500" style={{ width: `${bar}%` }} />
          </span>
        )}
        <p className="text-xs tabular-nums text-slate-500 md:hidden">
          {accuracy} accuracy · {testView ? `${durationText(r.seconds)} · ${r.tests} ${r.tests === 1 ? 'attempt' : 'attempts'}` : testsWord(r.tests)}
        </p>
      </div>
      <dl className="hidden shrink-0 grid-cols-3 gap-6 text-right text-xs text-slate-500 md:grid">
        {testView ? (
          <>
            <div><dt>Accuracy</dt><dd className="font-semibold tabular-nums text-ink">{accuracy}</dd></div>
            <div><dt>Time</dt><dd className="font-semibold tabular-nums text-ink">{durationText(r.seconds)}</dd></div>
            <div><dt>Attempts</dt><dd className="font-semibold tabular-nums text-ink">{r.tests}</dd></div>
          </>
        ) : (
          <>
            <div><dt>Tests</dt><dd className="font-semibold tabular-nums text-ink">{r.tests}</dd></div>
            <div><dt>Accuracy</dt><dd className="font-semibold tabular-nums text-ink">{accuracy}</dd></div>
            <div><dt>Streak</dt><dd className="font-semibold tabular-nums text-ink">{r.streak > 0 ? `${r.streak} d` : '–'}</dd></div>
          </>
        )}
      </dl>
      <span className="w-24 shrink-0 text-right">
        <span className="block font-display text-lg font-bold tabular-nums text-ink">{testView ? marksText(r) : r.points.toLocaleString('en-IN')}</span>
        <span className="text-xs text-slate-500">{testView ? 'best marks' : 'points'}</span>
      </span>
    </li>
  );
}

/** Your own place (even outside the top 100) with your numbers and the students just above and below; or how to get one. */
function MyRankCard({ data, joined, stateName, testView }: { data: Board; joined: boolean; stateName: Map<string, string>; testView: boolean }) {
  if (!joined) {
    return (
      <section className="card space-y-3 p-5" aria-label="Your rank">
        <div className="flex flex-wrap items-center gap-4">
          <Icon name="trophy" className="h-8 w-8 text-accent-500" />
          <p className="min-w-[14rem] flex-1 text-sm text-slate-700">
            <strong className="text-ink">See your own rank.</strong> Join with a nickname, or sign in, and the practice you do earns points.
          </p>
          <Link to="/exams/practice/progress" className="btn-primary">Join with a nickname</Link>
        </div>
        <SignInOptions bare text="Have an account, or want one?" />
      </section>
    );
  }
  if (!data.me) {
    return (
      <section className="card p-5 text-sm text-slate-700" aria-label="Your rank">
        {testView
          ? 'You have no ranked score on this test in this period yet. Finish it, timed, with at least half the questions answered.'
          : 'You have no points in this view yet. Points come from practice tests and the daily quiz in what this view ranks.'}
      </section>
    );
  }
  const { row, above, below } = data.me;
  const top = topPercent(row.rank, data.participants);
  const gap = gapToNext(row, above, testView);
  const stats: [string, string][] = [
    ['Rank', `#${row.rank} of ${data.participants.toLocaleString('en-IN')}`],
    testView ? ['Best marks', marksText(row)] : ['Points', row.points.toLocaleString('en-IN')],
    ['Accuracy', row.accuracy === null ? '–' : `${row.accuracy}%`],
    testView ? ['Time', durationText(row.seconds)] : ['Tests', String(row.tests)],
  ];
  if (top !== null) stats.push(['Standing', `Top ${top}%`]);
  if (!testView && row.streak > 0) stats.push(['Streak', `${row.streak} ${row.streak === 1 ? 'day' : 'days'}`]);
  const move = movementText(row);
  if (move) stats.push(['This week', move.tone === 'new' ? 'New entry' : move.label.replace(' since last week', '')]);
  const recent = data.me.recent ?? [];
  const best = data.me.best ?? null;
  const better = improvement(recent);
  if (best !== null) stats.push(['Personal best', `${best}%`]);
  return (
    <section className="card overflow-hidden" aria-labelledby="my-rank-heading">
      <div className="space-y-3 bg-ink px-5 py-4 text-white">
        <div className="flex flex-wrap items-center gap-3">
          <h2 id="my-rank-heading" className="font-display text-lg font-bold text-white">Your rank: #{row.rank}</h2>
          {gap && <span className="chip bg-white/10 px-2.5 py-1 text-xs text-slate-200">{row.rank === 1 ? 'You are first' : gap}</span>}
          {!row.listed && <Link to="/exams/practice/progress" className="ml-auto text-sm text-accent-300 underline">Private — change in your profile</Link>}
        </div>
        <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {stats.map(([k, v]) => (
            <div key={k} className="rounded-xl bg-white/5 px-3 py-2">
              <dt className="text-xs text-slate-300">{k}</dt>
              <dd className="font-display text-base font-bold tabular-nums text-white">{v}</dd>
            </div>
          ))}
        </dl>
        {recent.length >= 2 && (
          <div className="flex flex-wrap items-center gap-3 rounded-xl bg-white/5 px-3 py-2 text-sm text-slate-200">
            <span className="text-accent-300"><Sparkline values={recent} /></span>
            <span>
              Last {recent.length} {testView ? 'sittings' : 'tests'}: latest {recent[recent.length - 1]}%
              {better !== null && better !== 0 && <> · <strong className={better > 0 ? 'text-emerald-300' : 'text-rose-300'}>
                {better > 0 ? '+' : '−'}{Math.abs(better)} points</strong> since the first of them</>}
            </span>
          </div>
        )}
        {tagsFor(row).length > 0 && <div className="[&_li]:bg-white/10 [&_li]:text-white [&_li]:ring-white/20"><Tags row={row} /></div>}
      </div>
      <ol className="divide-y divide-slate-100" aria-label="Students around you">
        {above && <RankRow row={above} stateName={stateName} testView={testView} />}
        <RankRow row={row} stateName={stateName} testView={testView} />
        {below && <RankRow row={below} stateName={stateName} testView={testView} />}
      </ol>
    </section>
  );
}

/** The page header: what the board is, the live numbers of this view, and where to go next. */
function ArenaHero({ data, testView, period, olympiad = false, level = '', children }: {
  data: Board | null; testView: boolean; period: string; olympiad?: boolean; level?: string; children: React.ReactNode;
}) {
  const leader = data?.rows.find((r) => r.rank === 1);
  const climb = data ? Math.max(0, ...data.rows.map((r) => r.movement ?? 0)) : 0;
  const sharpest = data ? Math.max(-1, ...data.rows.map((r) => r.accuracy ?? -1)) : -1;
  const stats: [string, string, IconName][] = [
    [data ? data.participants.toLocaleString('en-IN') : '–', 'students ranked', 'users'],
    [leader ? score(leader, testView) : '–', testView ? 'top score' : 'leader’s points', 'crown'],
    climb > 0 ? [`▲ ${climb}`, 'best climb this week', 'barsUp'] : [sharpest >= 0 ? `${sharpest}%` : '–', 'best accuracy here', 'target'],
  ];
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-ink via-brand-900 to-violet-900 text-white">
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-accent-400/20 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-violet-500/30 blur-3xl" />
      <div className="container-page relative grid gap-8 py-10 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:py-14">
        <div className="min-w-0">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-accent-300 ring-1 ring-white/15">
            <Icon name="trophy" className="h-4 w-4" /> {olympiad ? 'Olympiad practice' : 'Practice centre'} · {period}
          </p>
          <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl">
            {olympiad ? (level ? `${level} Olympiad leaderboard` : 'Olympiad leaderboard') : 'Leaderboard'}
          </h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-200">
            {olympiad
              ? <>Class-wise ranks from free Olympiad practice in Maths, Science, English and Logical Reasoning. Points for every
                question you get right the first time, or one test ranked by your best complete score. Nicknames only; a practice
                ranking, not an official Olympiad result.</>
              : <>Free mock tests and practice, ranked. Points for every question you get right the first time, or one test ranked by
                your best complete score. Nicknames only.</>}
          </p>
          <div className="mt-6">{children}</div>
        </div>
        <dl className="grid grid-cols-3 gap-3">
          {stats.map(([value, label, icon]) => (
            <div key={label} className="rounded-2xl bg-white/10 p-4 text-center ring-1 ring-white/15 backdrop-blur">
              <Icon name={icon} className="mx-auto h-5 w-5 text-accent-300" />
              <dd className="mt-2 font-display text-xl font-extrabold tabular-nums text-white sm:text-2xl">{value}</dd>
              <dt className="mt-0.5 text-xs text-slate-300">{label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** Beside the list: the biggest climbers this week, and the badges students can earn. */
function SidePanel({ rows, testView }: { rows: LeaderboardRow[]; testView: boolean }) {
  const climbers = rows.filter((r) => (r.movement ?? 0) > 0).sort((a, b) => (b.movement ?? 0) - (a.movement ?? 0)).slice(0, 5);
  return (
    <aside className="space-y-4" aria-label="Highlights">
      {!testView && climbers.length > 0 && (
        <section className="card overflow-hidden" aria-labelledby="climbers">
          <h2 id="climbers" className="flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-500 px-4 py-3 font-display text-base font-bold text-white">
            <Icon name="barsUp" className="h-5 w-5" /> Top climbers this week
          </h2>
          <ol className="divide-y divide-slate-100">
            {climbers.map((r) => (
              <li key={r.rank} className="flex items-center gap-3 px-4 py-2.5 text-sm">
                <Avatar row={r} size="h-8 w-8 text-xs" />
                <span className={`min-w-0 flex-1 truncate font-semibold ${r.nickname ? 'text-ink' : 'text-slate-500'}`}>{r.nickname ?? 'Private learner'}</span>
                <span className="font-semibold tabular-nums text-emerald-700">▲ {r.movement}</span>
                <span className="w-8 text-right text-xs tabular-nums text-slate-500">#{r.rank}</span>
              </li>
            ))}
          </ol>
        </section>
      )}
      <section className="card p-4" aria-labelledby="earn">
        <h2 id="earn" className="flex items-center gap-2 font-display text-base font-bold text-ink"><Icon name="star" className="h-5 w-5 text-accent-500" /> Badges to earn</h2>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {['Mathematics master', 'Mental ability champion', 'Accuracy champion', 'Consistent learner', 'JNVST champion', 'Top 10 performer'].map((b) => (
            <li key={b} className="chip bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-800 ring-1 ring-amber-200">{b}</li>
          ))}
        </ul>
        <Link to="/exams/achievements" className="link mt-3 inline-flex items-center gap-1 text-sm font-semibold">How to earn them <Icon name="arrowRight" className="h-3.5 w-3.5" /></Link>
      </section>
      <section className="card p-4 text-sm text-slate-700" aria-labelledby="climb">
        <h2 id="climb" className="flex items-center gap-2 font-display text-base font-bold text-ink"><Icon name="fire" className="h-5 w-5 text-rose-500" /> How to climb</h2>
        <ul className="mt-2 space-y-1.5">
          <li>Take the daily quiz: 10 new questions every day.</li>
          <li>Finish a full mock test, timed, for a test rank.</li>
          <li>Retry your mistakes — accuracy breaks ties.</li>
        </ul>
      </section>
    </aside>
  );
}

/** Places gained or lost since last week, in green or red, or "New". */
function Movement({ row }: { row: LeaderboardRow }) {
  const m = movementText(row);
  if (!m) return null;
  const tone = m.tone === 'up' ? 'text-emerald-700' : m.tone === 'down' ? 'text-rose-700' : 'text-brand-700';
  return <span className={`text-xs font-semibold tabular-nums ${tone}`} title={m.label}><span aria-hidden>{m.text}</span><span className="sr-only">{m.label}</span></span>;
}

/** Up to three tags (Rising star, badges) beside a name. */
function Tags({ row }: { row: LeaderboardRow }) {
  const tags = tagsFor(row).slice(0, 3);
  if (tags.length === 0) return null;
  return (
    <ul className="mt-0.5 flex flex-wrap gap-1" aria-label="Badges">
      {tags.map((t) => (
        <li key={t} className={`chip px-1.5 py-0 text-[11px] font-semibold ${t === 'Rising star' ? 'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200' : 'bg-amber-50 text-amber-800 ring-1 ring-amber-200'}`}>{t}</li>
      ))}
    </ul>
  );
}

/** The latest scores as a small line, oldest on the left; a dot for each test. */
export function Sparkline({ values }: { values: number[] }) {
  if (values.length < 2) return null;
  const w = 120, h = 32, step = w / (values.length - 1);
  const y = (v: number) => h - 2 - (Math.max(0, Math.min(100, v)) / 100) * (h - 4);
  const pts = values.map((v, i) => `${(i * step).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  return (
    <svg viewBox={`-3 0 ${w + 6} ${h}`} className="h-8 w-32" role="img" aria-label={`Your last ${values.length} scores: ${values.join('%, ')}%`}>
      <polyline points={pts} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      {values.map((v, i) => <circle key={i} cx={i * step} cy={y(v)} r="2.5" fill="currentColor" />)}
    </svg>
  );
}

function Pager({ page, size, total, onPage }: { page: number; size: number; total: number; onPage: (p: number) => void }) {
  const pages = Math.ceil(total / size);
  if (pages <= 1) return null;
  return (
    <nav className="flex items-center justify-center gap-3 text-sm" aria-label="Pages">
      <button type="button" className="btn-secondary" disabled={page === 0} onClick={() => onPage(page - 1)}>← Previous</button>
      <span className="text-slate-600">Page {page + 1} of {pages}</span>
      <button type="button" className="btn-secondary" disabled={page + 1 >= pages} onClick={() => onPage(page + 1)}>Next →</button>
    </nav>
  );
}

function BoardSkeleton() {
  return (
    <div className="card divide-y divide-slate-100" aria-busy="true" aria-label="Loading the leaderboard">
      {Array.from({ length: 6 }, (_, i) => (
        <div key={i} className="flex animate-pulse motion-reduce:animate-none items-center gap-4 px-4 py-3">
          <span className="h-5 w-8 rounded bg-slate-200" /><span className="h-10 w-10 rounded-full bg-slate-200" />
          <span className="h-4 flex-1 rounded bg-slate-200" /><span className="h-5 w-16 rounded bg-slate-200" />
        </div>
      ))}
    </div>
  );
}

/** The separate Olympiad leaderboard, at {@link OLYMPIAD_LEADERBOARD_PATH}: Olympiad points only, class by class. */
export function OlympiadLeaderboardPage() {
  return <LeaderboardPage olympiad />;
}
