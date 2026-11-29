import { memo, useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { flushSync } from 'react-dom';
import { Link, Navigate, useLocation, useNavigate, useParams } from 'react-router-dom';
import { AD_SLOTS, AdSlot } from '../components/common/AdSlot';
import { Icon } from '../components/common/Icon';
import { ShareLinkButtons } from '../components/common/ShareLinkButtons';
import type { Bi } from '../content/examPrep';
import { AK_T as T, ANSWER_KEY, formatMarks, score, type Letter, type Marked } from '../content/jnvstAnswerKey2027';
import {
  ANSWER_KEY_SETS as c, SET_SECTIONS, SETS_T as S, findSet, numbersInOtherSets, setKey, setRows, setTopics,
  type BookletSet, type SetRow,
} from '../content/jnvstAnswerKeySets2027';
import { ANSWER_KEY_PATH, MENTAL_ABILITY_PATH } from '../content/jnvstLinks';
import { useApi } from '../hooks/useApi';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { examService, updateService } from '../services/publicApi';
import { track } from '../utils/analytics';
import { formatExamDate } from '../utils/exams';
import { formatDate } from '../utils/format';
import { NotFoundPage } from './InfoPages';
import { useLanguage } from './PracticePages';

type Lang = 'en' | 'hi';
type Tr = (b: Bi) => string;
const LETTERS: Letter[] = ['A', 'B', 'C', 'D'];
const SITE = 'https://schooldhundo.in';
/** The set chosen last and the calculator's choices stay in this browser only. Set F shares its choices with its own page. */
const SET_STORE = 'sd.jnvst2027.set';
const markedStore = (set: string) => (set === 'F' ? 'sd.jnvst2027.marked' : `sd.jnvst2027.marked.${set}`);

function read(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* private window or storage blocked: the page still works for this visit */
  }
}

function loadMarked(set: string): Marked {
  const out: Marked = {};
  try {
    for (const [k, v] of Object.entries(JSON.parse(read(markedStore(set)) ?? '{}') as Record<string, string>)) {
      const n = Number(k);
      if (Number.isInteger(n) && n >= 1 && n <= 80 && LETTERS.includes(v as Letter)) out[n] = v as Letter;
    }
  } catch {
    /* not our data: start empty */
  }
  return out;
}

/** A link's fragment: #set-c opens a set, #c-q12 opens a question of that set. */
function fromHash(hash: string): { set?: BookletSet; question: number } {
  const m = /^#(?:set-([a-j])|([a-j])-q(\d{1,2}))$/i.exec(hash);
  const n = m?.[3] ? Number(m[3]) : 0;
  return { set: findSet(m?.[1] ?? m?.[2]), question: n >= 1 && n <= 80 ? n : 0 };
}

const questionId = (set: string, n: number) => `${set.toLowerCase()}-q${n}`;

/** "29 Nov 2026, 12:30 am" in India time, from the content's ISO timestamp. */
const updatedText = new Date(c.updatedAt).toLocaleString('en-IN', {
  day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata',
});

/** /exams/jnvst/2027-answer-keys/set-c: every set is on one page, so this opens it at that set. */
export function JnvstAnswerKeySetRedirect() {
  const { set } = useParams();
  const letter = /^set-([a-j])$/.exec(set ?? '')?.[1];
  return letter ? <Navigate to={{ pathname: c.path, hash: `#set-${letter}` }} replace /> : <NotFoundPage />;
}

/**
 * /exams/jnvst/2027-answer-keys: SchoolDhundo's unofficial answer keys to the JNVST 2027 Class 6 test (28 Nov 2026) for
 * booklet sets A to J on one page. The visitor chooses a set; its key, explanations, subject analysis and marks
 * calculator follow that booklet's own numbering. It has the Set F page's design and features; that page is kept as it
 * is. The text is content/jnvstAnswerKeySets2027.json and the Set F content, which the server also renders for crawlers.
 */
export function JnvstAnswerKeySetsPage() {
  const [lang, setLang] = useLanguage();
  const t: Tr = (b) => b[lang];
  useDocumentTitle(c.title, c.description);
  const { hash } = useLocation();
  const navigate = useNavigate();
  const [set, setSet] = useState<BookletSet>(() => fromHash(hash).set ?? findSet(read(SET_STORE)) ?? c.sets[0]);
  const [printing, setPrinting] = useState(false);
  const exam = useApi(() => examService.get('jnvst'), []);
  // JNVST notices as they arrive: the daily check of NVS's website and the exam record (this page's own item left out).
  const latest = useApi(() => updateService.list({ topic: c.exam, size: 6 }), []);
  const latestItems = (latest.data?.content ?? []).filter((u) => u.linkPath !== c.path).slice(0, 5);
  const nextResult = (exam.data?.dates ?? []).find((d) => d.cycle === c.cycle && d.kind === 'RESULT');

  useEffect(() => { track('jnvst_answer_key_view', { cycle: c.cycle, page: 'all_sets' }); }, []);

  // A link to another set, or to a question in one, switches to that set.
  useEffect(() => {
    const linked = fromHash(hash).set;
    if (linked) setSet(linked);
  }, [hash]);
  useEffect(() => write(SET_STORE, set.set), [set]);

  // Printing (or saving as PDF) prints every explanation of the chosen set, opened just for the print.
  useEffect(() => {
    const before = () => flushSync(() => setPrinting(true));
    const after = () => setPrinting(false);
    window.addEventListener('beforeprint', before);
    window.addEventListener('afterprint', after);
    return () => {
      window.removeEventListener('beforeprint', before);
      window.removeEventListener('afterprint', after);
    };
  }, []);

  const choose = (next: BookletSet) => {
    setSet(next);
    navigate({ hash: `#set-${next.set.toLowerCase()}` }, { replace: true });
  };
  const print = () => {
    track('jnvst_answer_key_print', { cycle: c.cycle, set: set.set });
    flushSync(() => setPrinting(true));
    window.print();
  };
  const heroButton = 'btn bg-white/10 text-white ring-1 ring-white/20 hover:bg-white/20';

  return (
    <div lang={lang}>
      <section className="bg-gradient-to-br from-brand-900 via-brand-800 to-violet-800 text-white">
        <div className="container-page py-10 lg:py-14">
          <nav aria-label="Breadcrumb" className="mb-4 text-sm text-brand-100">
            <Link to="/" className="hover:text-white">Home</Link> / <Link to="/exams" className="hover:text-white">Exams</Link>
            {' / '}<Link to="/exams/jnvst" className="hover:text-white">JNVST</Link> / <span className="text-white" aria-current="page">2027 answer keys</span>
          </nav>
          <p className="text-sm font-semibold uppercase tracking-wide text-accent-300">{t(T.eyebrow)}</p>
          {/* text-white: the site's base style gives every h1 the dark ink colour, unreadable on this dark hero */}
          <h1 className="mt-2 max-w-3xl font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">{t(c.heading)}</h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-brand-100">{t(c.intro)}</p>
          <ul className="mt-4 flex flex-wrap gap-2 text-xs font-semibold" aria-label="About these keys">
            {[['Exam completed', 'परीक्षा संपन्न'], ['Sets A to J', 'सेट A से J'], ['Hindi & English', 'हिंदी और अंग्रेज़ी'], ['Unofficial answer keys', 'अनौपचारिक उत्तर-कुंजी'], ['Free PDF', 'निःशुल्क PDF']].map(([en, hi]) => (
              <li key={en} className="rounded-full bg-white/10 px-3 py-1 ring-1 ring-white/20">{lang === 'hi' ? hi : en}</li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3" data-print="hide">
            <a href="#choose" className="btn-accent">{t(S.choose)}</a>
            <a href="#calculator" className={heroButton}>{t(T.calculate)}</a>
            <a href={c.pdf.path} download onClick={() => track('jnvst_pdf_download', { cycle: c.cycle, page: 'all_sets' })}
              title={t(S.pdfNote)} className={heroButton}>
              <Icon name="file" className="h-4 w-4" /> {t(T.downloadPdf)}{' '}
              <span className="text-xs font-normal text-brand-100">({c.pdf.pages} {t(T.pages)}, {(c.pdf.kb / 1024).toFixed(1)} MB)</span>
            </a>
            <button type="button" onClick={print} className={heroButton}>{t(T.print)}</button>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-2 text-sm" role="group" aria-label={t(T.language)} data-print="hide">
            <span className="text-brand-100">{t(T.language)}:</span>
            {(['en', 'hi'] as const).map((l) => (
              <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)}
                className={`rounded-full px-3 py-1 font-semibold ring-1 transition ${lang === l ? 'bg-white text-brand-800 ring-white' : 'text-white ring-white/30 hover:bg-white/10'}`}>
                {l === 'en' ? <span lang="en">English</span> : <span lang="hi">हिन्दी</span>}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="container-page space-y-10 py-8">
        <section id="choose" aria-labelledby="choose-h" className="card scroll-mt-24 p-4 sm:p-5" data-print="hide">
          <h2 id="choose-h" className="section-title">{t(S.choose)}</h2>
          <p className="mt-1 text-sm text-slate-600">{t(S.chooseHint)}</p>
          <div className="mt-4 grid grid-cols-5 gap-2 lg:grid-cols-10" role="group" aria-labelledby="choose-h">
            {c.sets.map((s) => {
              const on = s.set === set.set;
              return (
                <button key={s.set} type="button" aria-pressed={on} onClick={() => choose(s)}
                  aria-label={`${t(S.set)} ${s.set}: ${80 - s.pending} / 80`}
                  className={`flex min-h-14 flex-col items-center justify-center rounded-xl px-1 py-2 ring-1 transition ${on ? 'bg-brand-700 text-white ring-brand-700' : 'bg-white text-navy ring-slate-200 hover:ring-brand-300'}`}>
                  <span className="font-display text-xl font-extrabold">{s.set}</span>
                  <span className={`text-[11px] font-medium ${on ? 'text-white' : s.pending ? 'text-amber-900' : 'text-slate-600'}`}>{80 - s.pending}/80</span>
                </button>
              );
            })}
          </div>
          <p className="mt-4 flex gap-2 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            <Icon name="info" className="mt-0.5 h-4 w-4 shrink-0" /> <span>{t(c.matchNote)}</span>
          </p>
        </section>

        <SetView set={set} lang={lang} printing={printing} />

        <AllKeys lang={lang} />

        <AdSlot slot={AD_SLOTS.answerKeyMiddle} className="print:hidden" />

        <section aria-labelledby="official-h">
          <h2 id="official-h" className="section-title">{t(T.officialHeading)}</h2>
          <dl className="mt-4 grid gap-3 md:grid-cols-3">
            {c.official.map((o) => (
              <div key={o.label.en} className="card p-4">
                <dt className="font-display font-bold text-navy">{t(o.label)}</dt>
                <dd className="mt-1 text-sm text-slate-700">{t(o.value)}</dd>
              </div>
            ))}
          </dl>
          {nextResult && (
            <p className="mt-3 text-sm text-slate-600">
              {t(T.examData)}: {nextResult.label}, {formatExamDate(nextResult)}{nextResult.confirmed ? '' : ' (not confirmed yet)'}.
            </p>
          )}
        </section>

        <section aria-labelledby="latest-h" data-print="hide">
          <h2 id="latest-h" className="section-title">{t(T.latestHeading)}</h2>
          <p className="mt-1 max-w-3xl text-sm text-slate-600">{t(T.latestIntro)}</p>
          {latestItems.length > 0 ? (
            <ul className="mt-3 divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200 bg-white">
              {latestItems.map((u) => (
                <li key={u.id} className="px-4 py-3 text-sm">
                  <p className="text-xs text-slate-500">{formatDate(u.publishedOn)}{u.sourceName ? ` · ${u.sourceName}` : ''}</p>
                  {u.linkPath ? (
                    <Link to={u.linkPath} className="mt-0.5 block font-medium text-ink hover:text-brand-700">{u.title}</Link>
                  ) : u.sourceUrl ? (
                    <a href={u.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-0.5 block font-medium text-ink hover:text-brand-700">{u.title} ↗</a>
                  ) : (
                    <span className="mt-0.5 block font-medium text-ink">{u.title}</span>
                  )}
                </li>
              ))}
            </ul>
          ) : latest.data && <p className="mt-3 text-sm text-slate-600">{t(T.latestNone)}</p>}
          <Link to="/updates" className="link mt-3 inline-block text-sm">{t(T.latestAll)}</Link>
        </section>

        <section aria-labelledby="how-h">
          <h2 id="how-h" className="section-title">{t(T.howHeading)}</h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-700">{t(c.method)}</p>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-700">{t(c.paperNote)}</p>
          {c.changes.length > 0 && (
            <>
              <h3 className="mt-5 font-display text-base font-bold text-navy">{t(T.corrections)}</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
                {c.changes.map((ch) => <li key={ch.date + ch.text.en}>{ch.date}: {t(ch.text)}</li>)}
              </ul>
            </>
          )}
        </section>

        <section aria-labelledby="faq-h">
          <h2 id="faq-h" className="section-title">{t(T.faqHeading)}</h2>
          <div className="mt-4 divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card">
            {c.faq.map((f) => (
              <details key={f.q.en} className="group" open={printing || undefined}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 font-semibold text-ink hover:bg-slate-50 group-open:text-navy">
                  {t(f.q)}
                  <Icon name="chevronDown" className="h-4 w-4 shrink-0 text-slate-400 transition group-open:rotate-180 motion-reduce:transition-none" />
                </summary>
                <p className="px-5 pb-4 text-sm leading-relaxed text-slate-700">{t(f.a)}</p>
              </details>
            ))}
          </div>
        </section>

        <AdSlot slot={AD_SLOTS.answerKeyEnd} className="print:hidden" />

        <section aria-labelledby="share-h" className="card flex flex-wrap items-center gap-3 p-5" data-print="hide">
          <h2 id="share-h" className="w-full font-display text-lg font-bold text-navy">{t(T.share)}</h2>
          <ShareLinkButtons url={`${SITE}${c.path}#set-${set.set.toLowerCase()}`} text={t(c.share)}
            onShare={(where) => track('jnvst_whatsapp_share', { via: where, page: 'all_sets' })} />
          <Link to="/contact?topic=CORRECTION" rel="nofollow" className="link text-sm sm:ml-auto">{t(S.report)}</Link>
        </section>

        <section aria-labelledby="next-h" data-print="hide">
          <h2 id="next-h" className="section-title">{t(T.next)}</h2>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {([['/exams/jnvst', T.prep], ['/exams/jnvst/guide', T.guide], [MENTAL_ABILITY_PATH, T.mental], [ANSWER_KEY_PATH, S.setFPage]] as [string, Bi][]).map(([to, label]) => (
              <li key={to}><Link to={to} className="card card-hover flex h-full items-center justify-between gap-2 p-4 text-sm font-semibold text-navy">{t(label)} <Icon name="chevronRight" className="h-4 w-4 shrink-0" /></Link></li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="sources-h">
          <h2 id="sources-h" className="font-display text-lg font-bold text-ink">{t(T.sourcesHeading)}</h2>
          <ul className="mt-2 space-y-1 text-sm">
            {c.sources.map((s) => (
              <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="link">{s.label}</a></li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-slate-500">{t(T.updated)}: <time dateTime={c.updatedAt}>{updatedText}</time></p>
        </section>
      </div>
    </div>
  );
}

/**
 * Everything that belongs to one set: its status, key, subject analysis, explanations and marks calculator. Another set
 * starts fresh (its own calculator choices, nothing opened, every part shown), but the page's rows are reused instead of
 * being built again, because the calculator alone has 400 buttons and a slow phone would stall.
 */
function SetView({ set, lang, printing }: { set: BookletSet; lang: Lang; printing: boolean }) {
  const t: Tr = (b) => b[lang];
  const { hash } = useLocation();
  const navigate = useNavigate();
  const rows = useMemo(() => setRows(set), [set]);
  const key = useMemo(() => setKey(set), [set]);
  const [section, setSection] = useState('all');
  const [open, setOpen] = useState<Set<number>>(() => new Set());
  const [marked, setMarked] = useState<Marked>(() => loadMarked(set.set));
  const [showResult, setShowResult] = useState(false);
  const seen = useRef(new Set<string>());
  const [shownSet, setShownSet] = useState(set);
  if (shownSet !== set) {
    setShownSet(set);
    setSection('all');
    setOpen(new Set());
    setMarked(loadMarked(set.set));
    setShowResult(false);
  }
  const name = `${t(S.set)} ${set.set}`;

  // A link to #c-q12 (from the key at a glance, or shared) opens that explanation; Layout scrolls to it.
  useEffect(() => {
    const linked = fromHash(hash);
    if (linked.set === set && linked.question) {
      setSection('all');
      setOpen((prev) => new Set(prev).add(linked.question));
    }
  }, [hash, set]);
  useEffect(() => { if (key) write(markedStore(set.set), JSON.stringify(marked)); }, [key, marked, set]);

  const result = useMemo(() => (key ? score(marked, key) : null), [marked, key]);
  const answered = Object.keys(marked).length;
  // Stable callbacks, so a click re-renders one calculator row or one explanation, not all 80 (slow phones).
  const mark = useCallback((n: number, letter: Letter | null) => {
    setMarked((prev) => {
      const next = { ...prev };
      if (letter) next[n] = letter; else delete next[n];
      return next;
    });
  }, []);
  const toggle = useCallback((n: number, isOpen: boolean) => {
    setOpen((prev) => {
      const next = new Set(prev);
      if (isOpen) next.add(n); else next.delete(n);
      return next;
    });
    if (isOpen && !seen.current.has(questionId(set.set, n))) {
      seen.current.add(questionId(set.set, n));
      track('jnvst_solution_view', { question: n, set: set.set });
    }
  }, [set]);
  const reset = () => { setMarked({}); setShowResult(false); };
  const reveal = () => {
    setShowResult(true);
    // How many questions were filled in, never the marks: a child's score stays in the browser.
    track('jnvst_score_calculated', { answered, set: set.set });
  };
  const goTo = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const n = Number(new FormData(e.currentTarget).get('q'));
    if (Number.isInteger(n) && n >= 1 && n <= 80) navigate({ hash: `#${questionId(set.set, n)}` }, { replace: true });
  };
  const sectionName = (id: string) => t(SET_SECTIONS.find((s) => s.id === id)!.name);

  return (
    <>
      <div aria-live="polite" className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <strong className="font-display text-base">{t(S.showing)} {name}</strong>
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <Icon name={set.pending ? 'info' : 'check'} className="h-4 w-4" /> {80 - set.pending} / 80 {t(S.answersFound)}
            {set.pending > 0 && `, ${set.pending} ${t(S.pending)}`}
          </span>
          <span>{t(T.updated)}: <time dateTime={c.updatedAt}>{updatedText}</time></span>
        </p>
        <p className="mt-1">{t(set.check)}</p>
      </div>

      <section aria-labelledby="glance">
        <h2 id="glance" className="section-title">{t(T.glance)}</h2>
        <dl className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[...c.facts, { label: S.booklet, value: { en: `Set ${set.set}, ${set.language.en} (${set.code})`, hi: `सेट ${set.set}, ${set.language.hi} (${set.code})` } }].map((f) => (
            <div key={f.label.en} className="card p-4">
              <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">{t(f.label)}</dt>
              <dd className="mt-1 text-sm font-medium text-ink">{t(f.value)}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="key" aria-labelledby="key-h" className="scroll-mt-24">
        <h2 id="key-h" className="section-title">{t(S.key)}, {name}</h2>
        <p className="mt-1 text-sm text-slate-600">{t(T.keyIntro)}</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SET_SECTIONS.map((s) => (
            <div key={s.id} className="card p-4">
              <h3 className="font-display text-base font-bold text-navy">{t(s.name)}</h3>
              <p className="text-xs text-slate-500">{s.first}–{s.last} · {s.marks}</p>
              <ol className="mt-3 grid grid-cols-5 gap-1.5">
                {rows.slice(s.first - 1, s.last).map((q) => (
                  <li key={q.n}>
                    <a href={`#${questionId(set.set, q.n)}`} className="flex flex-col items-center rounded-lg bg-slate-50 py-1.5 ring-1 ring-slate-200 transition hover:bg-brand-50 hover:ring-brand-300"
                      aria-label={`${t(T.question)} ${q.n}: ${q.pending ? t(S.pendingLong) : q.answer}`}>
                      <span className="text-[11px] text-slate-500">{q.n}</span>
                      <span className={`font-display text-base font-extrabold ${q.pending ? 'text-amber-900' : 'text-brand-800'}`}>{q.pending ? '–' : q.answer}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
        <p className="mt-3 text-sm text-slate-600">{t(ANSWER_KEY.sectionNote)}</p>
      </section>

      <section id="analysis" aria-labelledby="analysis-h" className="scroll-mt-24">
        <h2 id="analysis-h" className="section-title">{t(T.analysisHeading)}, {name}</h2>
        <p className="mt-1 text-sm text-slate-600">{t(S.analysisIntro)}{set.pending > 0 && ` ${t(S.analysisPending)}`}</p>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {SET_SECTIONS.map((s) => (
            <div key={s.id} className="card p-4">
              <h3 className="font-display text-base font-bold text-navy">
                {t(s.name)} <span className="text-xs font-medium text-slate-500">({s.first}–{s.last})</span>
              </h3>
              <ul className="mt-2 space-y-1 text-sm leading-relaxed text-slate-700">
                {setTopics(set, s.id).map((topic) => (
                  <li key={topic.name.en}>{t(topic.name)}: <span className="font-medium text-ink">{topic.numbers}</span></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="solutions" aria-labelledby="solutions-h" className="scroll-mt-24">
        <h2 id="solutions-h" className="section-title">{t(T.solutions)}, {name}</h2>
        <div className="mt-3 flex flex-wrap items-center gap-3" data-print="hide">
          <div role="group" aria-label="Part" className="no-scrollbar -mx-4 flex max-w-[calc(100%+2rem)] gap-2 overflow-x-auto px-4 sm:mx-0 sm:max-w-full sm:px-0">
            {[{ id: 'all', name: T.all }, ...SET_SECTIONS].map((s) => (
              <button key={s.id} type="button" aria-pressed={section === s.id} onClick={() => setSection(s.id)}
                className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-semibold ring-1 transition ${section === s.id ? 'bg-brand-700 text-white ring-brand-700' : 'bg-white text-navy ring-slate-200 hover:ring-brand-300'}`}>
                {t(s.name)}
              </button>
            ))}
          </div>
          <form onSubmit={goTo} className="flex items-center gap-2 text-sm">
            <label htmlFor="aks-go" className="text-slate-600">{t(T.goTo)}</label>
            <input id="aks-go" name="q" type="number" min={1} max={80} inputMode="numeric" className="input w-20 py-1.5" />
            <button type="submit" className="btn-secondary px-3 py-1.5 text-sm">{t(T.go)}</button>
          </form>
        </div>
        <div className="mt-4 divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card">
          {rows.filter((q) => section === 'all' || q.section === section).map((q) => (
            <Solution key={q.n} row={q} set={set.set} lang={lang} section={sectionName(q.section)}
              open={printing || open.has(q.n)} onToggle={toggle} />
          ))}
        </div>
      </section>

      <section id="calculator" aria-labelledby="calc-h" className="scroll-mt-24" data-print="hide">
        <h2 id="calc-h" className="section-title">{t(T.calcHeading)}, {name}</h2>
        {!key || !result ? (
          <p className="mt-3 flex gap-2 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            <Icon name="info" className="mt-0.5 h-4 w-4 shrink-0" /> <span>{t(S.noCalc)}</span>
          </p>
        ) : (
          <>
            <p className="mt-1 max-w-3xl text-sm text-slate-600">{t(T.calcIntro)}</p>
            <div className="mt-4 grid gap-4 lg:grid-cols-2">
              {SET_SECTIONS.map((s) => (
                <fieldset key={s.id} className="card p-4">
                  <legend className="px-1 font-display text-base font-bold text-navy">{t(s.name)} ({s.first}–{s.last})</legend>
                  <div className="mt-2 space-y-1.5">
                    {rows.slice(s.first - 1, s.last).map((q) => (
                      <CalcRow key={q.n} n={q.n} value={marked[q.n]} lang={lang} onChoose={mark} />
                    ))}
                  </div>
                </fieldset>
              ))}
            </div>
            <div className="sticky bottom-3 z-20 mt-4 flex flex-wrap items-center gap-3 rounded-2xl bg-navy px-4 py-3 text-white shadow-lift">
              <span className="text-sm">{name}: <strong className="tabular-nums">{answered}</strong> / 80 {t(T.answered)}</span>
              <button type="button" onClick={reveal} disabled={answered === 0} className="btn-accent px-4 py-2 text-sm disabled:opacity-50">{t(T.showResult)}</button>
              <button type="button" onClick={reset} className="ml-auto text-sm font-semibold text-slate-200 underline-offset-2 hover:underline">{t(T.reset)}</button>
            </div>
            {showResult && answered > 0 && (
              <div className="mt-4 card p-5" aria-live="polite">
                <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">{t(T.estimated)}, {name}</p>
                <p className="mt-1 font-display text-4xl font-extrabold text-navy">{formatMarks(result.marks)} <span className="text-lg font-semibold text-slate-500">{t(T.outOf)}</span></p>
                <p className="mt-1 text-sm text-slate-600">
                  {result.correct} {t(T.correct)} · {result.wrong} {t(T.wrong)} · {result.blank} {t(T.blank)}
                </p>
                <dl className="mt-4 grid gap-2 sm:grid-cols-4">
                  {result.sections.map((s) => (
                    <div key={s.id} className="rounded-xl bg-slate-50 p-3">
                      <dt className="text-xs font-semibold text-slate-500">{sectionName(s.id)}</dt>
                      <dd className="font-display text-xl font-bold text-ink">{formatMarks(s.marks)} <span className="text-sm font-medium text-slate-500">/ 25</span></dd>
                    </div>
                  ))}
                </dl>
                <h3 className="mt-5 font-display text-base font-bold text-navy">{t(T.qualifyingHeading)}</h3>
                <ul className="mt-2 space-y-1 text-sm">
                  {result.qualifying.map((r) => (
                    <li key={r.label.en} className="flex flex-wrap items-center gap-2">
                      <Icon name={r.met ? 'check' : 'info'} className={`h-4 w-4 ${r.met ? 'text-emerald-600' : 'text-amber-600'}`} />
                      <span>{t(r.label)}: <strong>{formatMarks(r.marks)}</strong> ({r.min}+): {r.met ? t(T.met) : t(T.notMet)}</span>
                    </li>
                  ))}
                </ul>
                {result.wrongNumbers.length > 0 && (
                  <>
                    <h3 className="mt-5 font-display text-base font-bold text-navy">{t(T.reviewWrong)}</h3>
                    <ul className="mt-2 flex flex-wrap gap-2 text-sm">
                      {result.wrongNumbers.map((n) => (
                        <li key={n}>
                          <a href={`#${questionId(set.set, n)}`} className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 ring-1 ring-amber-200 hover:bg-amber-100">
                            {n}: {t(T.yourAnswer)} {marked[n]} · {t(T.keyAnswer)} {key.questions[n - 1].answer}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
                <p className="mt-5 text-sm text-slate-600">{t(ANSWER_KEY.scoring.note)}</p>
                <p className="mt-2 rounded-xl bg-slate-50 p-3 text-sm font-medium text-slate-700">{t(ANSWER_KEY.scoring.disclaimer)}</p>
              </div>
            )}
          </>
        )}
      </section>
    </>
  );
}

/** One calculator row: the four options and "not attempted", as radio buttons (keyboard and screen readers work). */
/**
 * Every set's key, short. The rest of the page shows one set at a time and search engines read the page after the app
 * has run, so without this they would see only one set's key. It does not depend on the chosen set.
 */
const AllKeys = memo(function AllKeys({ lang }: { lang: Lang }) {
  return (
    <section id="all-keys" aria-labelledby="all-keys-h" className="scroll-mt-24" data-print="hide">
      <h2 id="all-keys-h" className="section-title">{S.allKeys[lang]}</h2>
      <p className="mt-1 text-sm text-slate-600">{S.allKeysIntro[lang]}</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {c.sets.map((set) => {
          const letters = setRows(set).map((q) => (q.pending ? '–' : q.answer));
          return (
            <div key={set.set} className="card p-4">
              <h3 className="font-display text-base font-bold text-navy">
                {lang === 'en' ? `Set ${set.set} answer key` : `सेट ${set.set} की उत्तर-कुंजी`}
              </h3>
              <dl className="mt-2 space-y-2 text-sm">
                {SET_SECTIONS.map((s) => (
                  <div key={s.id}>
                    <dt className="text-xs text-slate-500">{s.name[lang]} ({s.first}–{s.last})</dt>
                    <dd className="font-mono text-sm font-semibold text-brand-800">
                      {letters.slice(s.first - 1, s.last).join('').replace(/(.{5})(?!$)/g, '$1 ')}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          );
        })}
      </div>
    </section>
  );
});

const CalcRow = memo(function CalcRow({ n, value, lang, onChoose }: {
  n: number; value: Letter | undefined; lang: Lang; onChoose: (n: number, letter: Letter | null) => void;
}) {
  const t: Tr = (b) => b[lang];
  return (
    <div role="radiogroup" aria-label={`${t(T.question)} ${n}`} className="flex items-center gap-1.5">
      <span className="w-8 shrink-0 text-right text-sm font-semibold tabular-nums text-slate-600">{n}</span>
      {LETTERS.map((l) => (
        <label key={l} className="relative">
          <input type="radio" name={`aks-q${n}`} value={l} checked={value === l} onChange={() => onChoose(n, l)} className="peer sr-only" />
          <span className="grid h-9 w-9 cursor-pointer place-items-center rounded-lg text-sm font-bold ring-1 ring-slate-200 transition peer-checked:bg-brand-700 peer-checked:text-white peer-checked:ring-brand-700 peer-focus-visible:ring-2 peer-focus-visible:ring-brand-500 hover:bg-slate-50">{l}</span>
        </label>
      ))}
      <label className="relative">
        <input type="radio" name={`aks-q${n}`} value="" checked={!value} onChange={() => onChoose(n, null)} className="peer sr-only" />
        <span title={t(T.notAttempted)} className="grid h-9 w-9 cursor-pointer place-items-center rounded-lg text-sm text-slate-400 ring-1 ring-slate-200 transition peer-checked:bg-slate-100 peer-checked:text-slate-600 peer-focus-visible:ring-2 peer-focus-visible:ring-brand-500">
          –<span className="sr-only">{t(T.notAttempted)}</span>
        </span>
      </label>
    </div>
  );
});

/** One question of the set: what it asks (in our words), the answer, and why. A pending one says so, with no answer. */
const Solution = memo(function Solution({ row, set, lang, section, open, onToggle }: {
  row: SetRow; set: string; lang: Lang; section: string; open: boolean; onToggle: (n: number, open: boolean) => void;
}) {
  const t: Tr = (b) => b[lang];
  const id = questionId(set, row.n);
  const number = <span className="mt-0.5 w-9 shrink-0 font-display text-sm font-bold tabular-nums text-slate-500">{row.n}</span>;
  if (row.pending) {
    return (
      <div id={id} data-question={row.n} className="flex scroll-mt-24 items-start gap-3 px-4 py-3 sm:px-5">
        {number}
        <span className="flex-1 text-sm font-medium text-amber-900">{t(S.pendingLong)}</span>
        <span className="hidden shrink-0 text-xs text-slate-500 sm:block">{section}</span>
      </div>
    );
  }
  return (
    <details id={id} data-question={row.n} className="group scroll-mt-24" open={open || undefined}
      onToggle={(e) => { const now = e.currentTarget.open; if (now !== open) onToggle(row.n, now); }}>
      <summary className="flex cursor-pointer list-none items-start gap-3 px-4 py-3 hover:bg-slate-50 sm:px-5">
        {number}
        <span className="min-w-0 flex-1">
          <span className="block text-sm text-slate-700">{t(row.asks)}</span>
          <span className="mt-1 inline-flex items-center gap-2 text-sm font-semibold text-ink">
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-brand-700 font-display text-white">{row.answer}</span>
            {t(row.answerText)}
          </span>
        </span>
        <span className="hidden shrink-0 text-xs text-slate-500 sm:block">{section}</span>
        <Icon name="chevronDown" className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition group-open:rotate-180 motion-reduce:transition-none" />
      </summary>
      <div className="px-4 pb-4 pl-16 text-sm leading-relaxed text-slate-700 sm:px-5 sm:pl-[4.25rem]">
        <p>{t(row.why)}</p>
        <p className="mt-2 text-xs text-slate-600">
          {t(S.otherSets)} {numbersInOtherSets(row.setF, set).map((o) => `${o.set} ${o.n}`).join(' · ')}
        </p>
      </div>
    </details>
  );
});
