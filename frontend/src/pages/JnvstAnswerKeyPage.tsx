import { memo, useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { flushSync } from 'react-dom';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AD_SLOTS, AdSlot } from '../components/common/AdSlot';
import { Icon } from '../components/common/Icon';
import { ShareLinkButtons } from '../components/common/ShareLinkButtons';
import type { Bi } from '../content/examPrep';
import { MENTAL_ABILITY_PATH } from '../content/jnvstLinks';
import {
  AK_T as T, ANSWER_KEY as c, formatMarks, score, type KeyQuestion, type Letter, type Marked,
} from '../content/jnvstAnswerKey2027';
import { useApi } from '../hooks/useApi';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { examService, updateService } from '../services/publicApi';
import { track } from '../utils/analytics';
import { formatExamDate } from '../utils/exams';
import { formatDate } from '../utils/format';
import { useLanguage } from './PracticePages';

type Tr = (b: Bi) => string;
const LETTERS: Letter[] = ['A', 'B', 'C', 'D'];
/** The marks calculator's choices, kept in this browser only (never sent): a parent may fill them in over a few visits. */
const STORE = 'sd.jnvst2027.marked';
const SITE = 'https://schooldhundo.in';

function loadMarked(): Marked {
  try {
    const raw = localStorage.getItem(STORE);
    const parsed = raw ? JSON.parse(raw) as Record<string, string> : {};
    const out: Marked = {};
    for (const [k, v] of Object.entries(parsed)) {
      const n = Number(k);
      if (Number.isInteger(n) && n >= 1 && n <= 80 && LETTERS.includes(v as Letter)) out[n] = v as Letter;
    }
    return out;
  } catch {
    return {};
  }
}

function saveMarked(m: Marked) {
  try {
    localStorage.setItem(STORE, JSON.stringify(m));
  } catch {
    /* private window or storage blocked: the calculator still works for this visit */
  }
}

/** "29 Nov 2026, 12:30 am" in India time, from the content's ISO timestamp. */
const updatedText = (iso: string) => new Date(iso).toLocaleString('en-IN', {
  day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata',
});

/**
 * /exams/jnvst/answer-key-2027: SchoolDhundo's unofficial answer key to the JNVST 2027 Class 6 test (28 Nov 2026,
 * booklet Set F, Hindi), every question explained in English and Hindi, a marks calculator that runs in the browser,
 * and what NVS has and has not published. The text is content/jnvstAnswerKey2027.json, which the server also renders for
 * crawlers (JnvstAnswerKeyPage.java). The booklet is not reproduced: each question is described in our own words.
 */
export function JnvstAnswerKeyPage() {
  const [lang, setLang] = useLanguage();
  const t: Tr = (b) => b[lang];
  useDocumentTitle(c.title, c.description);
  const exam = useApi(() => examService.get('jnvst'), []);
  // JNVST notices as they arrive: the daily check of NVS's website and the exam record (this page's own item left out).
  const latest = useApi(() => updateService.list({ topic: c.exam, size: 6 }), []);
  const latestItems = (latest.data?.content ?? []).filter((u) => u.linkPath !== c.path).slice(0, 5);
  const { hash } = useLocation();
  const navigate = useNavigate();
  const [section, setSection] = useState('all');
  const [open, setOpen] = useState<Set<number>>(() => new Set());
  const [printing, setPrinting] = useState(false);
  const [marked, setMarked] = useState<Marked>(() => loadMarked());
  const [showResult, setShowResult] = useState(false);
  const seen = useRef(new Set<number>());

  useEffect(() => { track('jnvst_answer_key_view', { cycle: c.cycle }); }, []);

  // A link to #q12 (from the key at a glance, or shared) opens that explanation; Layout scrolls to it.
  useEffect(() => {
    const m = /^#q(\d{1,2})$/.exec(hash);
    const n = m ? Number(m[1]) : 0;
    if (n >= 1 && n <= 80) {
      setSection('all');
      setOpen((prev) => new Set(prev).add(n));
    }
  }, [hash]);

  // Printing (or saving as PDF) prints every explanation, opened just for the print.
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

  const result = useMemo(() => score(marked), [marked]);
  const answered = Object.keys(marked).length;
  const nextResult = (exam.data?.dates ?? []).find((d) => d.cycle === c.cycle && d.kind === 'RESULT');
  useEffect(() => saveMarked(marked), [marked]);

  // Stable callbacks, so a click re-renders one calculator row or one explanation, not all 80 (slow phones).
  const choose = useCallback((n: number, letter: Letter | null) => {
    setMarked((prev) => {
      const next = { ...prev };
      if (letter) next[n] = letter; else delete next[n];
      return next;
    });
  }, []);
  const reset = () => { setMarked({}); setShowResult(false); };
  const reveal = () => {
    setShowResult(true);
    // How many questions were filled in, never the marks: a child's score stays in the browser (as quiz_complete).
    track('jnvst_score_calculated', { answered });
  };
  const toggle = useCallback((n: number, isOpen: boolean) => {
    setOpen((prev) => {
      const next = new Set(prev);
      if (isOpen) next.add(n); else next.delete(n);
      return next;
    });
    if (isOpen && !seen.current.has(n)) {
      seen.current.add(n);
      track('jnvst_solution_view', { question: n });
    }
  }, []);
  const goTo = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const n = Number(new FormData(e.currentTarget).get('q'));
    if (Number.isInteger(n) && n >= 1 && n <= 80) navigate({ hash: `#q${n}` }, { replace: true });
  };
  const print = () => {
    track('jnvst_answer_key_print', { cycle: c.cycle });
    flushSync(() => setPrinting(true));
    window.print();
  };
  const sectionName = (id: string) => t(c.sections.find((s) => s.id === id)!.name);
  const shown = c.questions.filter((q) => section === 'all' || q.section === section);

  return (
    <div lang={lang === 'hi' ? 'hi' : 'en'}>
      <section className="bg-gradient-to-br from-brand-900 via-brand-800 to-violet-800 text-white">
        <div className="container-page py-10 lg:py-14">
          <nav aria-label="Breadcrumb" className="mb-4 text-sm text-brand-100">
            <Link to="/" className="hover:text-white">Home</Link> / <Link to="/exams" className="hover:text-white">Exams</Link>
            {' / '}<Link to="/exams/jnvst" className="hover:text-white">JNVST</Link> / <span className="text-white">Answer key 2027</span>
          </nav>
          <p className="text-sm font-semibold uppercase tracking-wide text-accent-300">{t(T.eyebrow)}</p>
          {/* text-white: the site's base style gives every h1 the dark ink colour, unreadable on this dark hero */}
          <h1 className="mt-2 max-w-3xl font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">{t(c.heading)}</h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-brand-100">{t(c.intro)}</p>
          <ul className="mt-4 flex flex-wrap gap-2 text-xs font-semibold" aria-label="About this key">
            {[['Exam completed', 'परीक्षा संपन्न'], ['Set F', 'सेट F'], ['Hindi & English', 'हिंदी और अंग्रेज़ी'], ['Unofficial answer key', 'अनौपचारिक उत्तर-कुंजी'], ['Free PDF', 'निःशुल्क PDF']].map(([en, hi]) => (
              <li key={en} className="rounded-full bg-white/10 px-3 py-1 ring-1 ring-white/20">{lang === 'hi' ? hi : en}</li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3" data-print="hide">
            <a href="#key" className="btn-accent">{t(T.checkKey)}</a>
            <a href="#calculator" className="btn bg-white/10 text-white ring-1 ring-white/20 hover:bg-white/20">{t(T.calculate)}</a>
            <a href={c.pdf.path} download onClick={() => track('jnvst_pdf_download', { cycle: c.cycle })}
              title={t(T.pdfNote)} className="btn bg-white/10 text-white ring-1 ring-white/20 hover:bg-white/20">
              <Icon name="file" className="h-4 w-4" /> {t(T.downloadPdf)}{' '}
              <span className="text-xs font-normal text-brand-100">({c.pdf.pages} {t(T.pages)}, {c.pdf.kb} KB)</span>
            </a>
            <button type="button" onClick={print} className="btn bg-white/10 text-white ring-1 ring-white/20 hover:bg-white/20">
              {t(T.print)}
            </button>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-2 text-sm" role="group" aria-label={t(T.language)} data-print="hide">
            <span className="text-brand-100">{t(T.language)}:</span>
            {(['en', 'hi'] as const).map((l) => (
              <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)}
                className={`rounded-full px-3 py-1 font-semibold ring-1 transition ${lang === l ? 'bg-white text-brand-800 ring-white' : 'text-white ring-white/30 hover:bg-white/10'}`}>
                {l === 'en' ? 'English' : <span lang="hi">हिन्दी</span>}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="container-page space-y-10 py-8">
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
          <span className="inline-flex items-center gap-1.5 font-semibold"><Icon name="check" className="h-4 w-4" /> 80 / 80 {t(T.verified)}</span>
          <span>{t(T.updated)}: <time dateTime={c.updatedAt}>{updatedText(c.updatedAt)}</time></span>
          <span className="text-emerald-800">{t(c.facts[c.facts.length - 1].value)}</span>
        </p>

        <section aria-labelledby="glance">
          <h2 id="glance" className="section-title">{t(T.glance)}</h2>
          <dl className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {c.facts.map((f) => (
              <div key={f.label.en} className="card p-4">
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">{t(f.label)}</dt>
                <dd className="mt-1 text-sm font-medium text-ink">{t(f.value)}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 flex gap-2 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            <Icon name="info" className="mt-0.5 h-4 w-4 shrink-0" /> {t(c.setNote)}
          </p>
        </section>

        <section id="key" aria-labelledby="key-h" className="scroll-mt-24">
          <h2 id="key-h" className="section-title">{t(T.keyHeading)}</h2>
          <p className="mt-1 text-sm text-slate-600">{t(T.keyIntro)}</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.sections.map((s) => (
              <div key={s.id} className="card p-4">
                <h3 className="font-display text-base font-bold text-navy">{t(s.name)}</h3>
                <p className="text-xs text-slate-500">{s.first}–{s.last} · {s.marks}</p>
                <ol className="mt-3 grid grid-cols-5 gap-1.5">
                  {c.questions.filter((q) => q.section === s.id).map((q) => (
                    <li key={q.n}>
                      <a href={`#q${q.n}`} className="flex flex-col items-center rounded-lg bg-slate-50 py-1.5 ring-1 ring-slate-200 transition hover:bg-brand-50 hover:ring-brand-300"
                        aria-label={`${t(T.question)} ${q.n}: ${q.answer}`}>
                        <span className="text-[11px] text-slate-500">{q.n}</span>
                        <span className="font-display text-base font-extrabold text-brand-800">{q.answer}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
          <p className="mt-3 text-sm text-slate-600">{t(c.sectionNote)}</p>
        </section>

        <section id="analysis" aria-labelledby="analysis-h" className="scroll-mt-24">
          <h2 id="analysis-h" className="section-title">{t(T.analysisHeading)}</h2>
          <p className="mt-1 text-sm text-slate-600">{t(T.analysisIntro)}</p>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {c.sections.map((s) => (
              <div key={s.id} className="card p-4">
                <h3 className="font-display text-base font-bold text-navy">
                  {t(s.name)} <span className="text-xs font-medium text-slate-500">({s.first}–{s.last})</span>
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-700">{t(s.analysis)}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="solutions" aria-labelledby="solutions-h" className="scroll-mt-24">
          <h2 id="solutions-h" className="section-title">{t(T.solutions)}</h2>
          <div className="mt-3 flex flex-wrap items-center gap-3" data-print="hide">
            <div role="group" aria-label="Part" className="no-scrollbar -mx-4 flex max-w-[calc(100%+2rem)] gap-2 overflow-x-auto px-4 sm:mx-0 sm:max-w-full sm:px-0">
              {[{ id: 'all', name: T.all }, ...c.sections].map((s) => (
                <button key={s.id} type="button" aria-pressed={section === s.id} onClick={() => setSection(s.id)}
                  className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-semibold ring-1 transition ${section === s.id ? 'bg-brand-700 text-white ring-brand-700' : 'bg-white text-navy ring-slate-200 hover:ring-brand-300'}`}>
                  {t(s.name)}
                </button>
              ))}
            </div>
            <form onSubmit={goTo} className="flex items-center gap-2 text-sm">
              <label htmlFor="ak-go" className="text-slate-600">{t(T.goTo)}</label>
              <input id="ak-go" name="q" type="number" min={1} max={80} inputMode="numeric" className="input w-20 py-1.5" />
              <button type="submit" className="btn-secondary px-3 py-1.5 text-sm">{t(T.go)}</button>
            </form>
          </div>
          <div className="mt-4 divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card">
            {shown.map((q) => (
              <Solution key={q.n} q={q} lang={lang} section={sectionName(q.section)} open={printing || open.has(q.n)} onToggle={toggle} />
            ))}
          </div>
        </section>

        <section id="calculator" aria-labelledby="calc-h" className="scroll-mt-24" data-print="hide">
          <h2 id="calc-h" className="section-title">{t(T.calcHeading)}</h2>
          <p className="mt-1 max-w-3xl text-sm text-slate-600">{t(T.calcIntro)}</p>
          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            {c.sections.map((s) => (
              <fieldset key={s.id} className="card p-4">
                <legend className="px-1 font-display text-base font-bold text-navy">{t(s.name)} ({s.first}–{s.last})</legend>
                <div className="mt-2 space-y-1.5">
                  {c.questions.filter((q) => q.section === s.id).map((q) => (
                    <CalcRow key={q.n} n={q.n} value={marked[q.n]} lang={lang} onChoose={choose} />
                  ))}
                </div>
              </fieldset>
            ))}
          </div>
          <div className="sticky bottom-3 z-20 mt-4 flex flex-wrap items-center gap-3 rounded-2xl bg-navy px-4 py-3 text-white shadow-lift">
            <span className="text-sm"><strong className="tabular-nums">{answered}</strong> / 80 {t(T.answered)}</span>
            <button type="button" onClick={reveal} disabled={answered === 0} className="btn-accent px-4 py-2 text-sm disabled:opacity-50">{t(T.showResult)}</button>
            <button type="button" onClick={reset} className="ml-auto text-sm font-semibold text-slate-200 underline-offset-2 hover:underline">{t(T.reset)}</button>
          </div>
          {showResult && answered > 0 && (
            <div className="mt-4 card p-5" aria-live="polite">
              <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">{t(T.estimated)}</p>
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
                        <a href={`#q${n}`} className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 ring-1 ring-amber-200 hover:bg-amber-100">
                          {n}: {t(T.yourAnswer)} {marked[n]} · {t(T.keyAnswer)} {c.questions[n - 1].answer}
                        </a>
                      </li>
                    ))}
                  </ul>
                </>
              )}
              <p className="mt-5 text-sm text-slate-600">{t(c.scoring.note)}</p>
              <p className="mt-2 rounded-xl bg-slate-50 p-3 text-sm font-medium text-slate-700">{t(c.scoring.disclaimer)}</p>
            </div>
          )}
        </section>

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
          <ul className="mt-3 flex flex-wrap gap-2 text-xs">
            {(Object.keys(c.checks) as (keyof typeof c.checks)[]).map((k) => (
              <li key={k} className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">{t(c.checks[k])}: {c.questions.filter((q) => q.check === k).length}</li>
            ))}
          </ul>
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
          <ShareLinkButtons url={SITE + c.path} text={t(c.share)} onShare={(where) => track('jnvst_whatsapp_share', { via: where })} />
          <Link to="/contact?topic=CORRECTION" rel="nofollow" className="link text-sm sm:ml-auto">{t(T.report)}</Link>
        </section>

        <section aria-labelledby="next-h" data-print="hide">
          <h2 id="next-h" className="section-title">{t(T.next)}</h2>
          <ul className="mt-3 grid gap-3 sm:grid-cols-3">
            {([['/exams/jnvst', T.prep], ['/exams/jnvst/guide', T.guide], [MENTAL_ABILITY_PATH, T.mental]] as [string, Bi][]).map(([to, label]) => (
              <li key={to}><Link to={to} className="card card-hover flex items-center justify-between gap-2 p-4 text-sm font-semibold text-navy">{t(label)} <Icon name="chevronRight" className="h-4 w-4 shrink-0" /></Link></li>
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
          <p className="mt-2 text-xs text-slate-500">{t(T.updated)}: <time dateTime={c.updatedAt}>{updatedText(c.updatedAt)}</time></p>
        </section>
      </div>
    </div>
  );
}

/** One calculator row: the four options and "not attempted", as radio buttons (keyboard and screen readers work). */
const CalcRow = memo(function CalcRow({ n, value, lang, onChoose }: {
  n: number; value: Letter | undefined; lang: 'en' | 'hi'; onChoose: (n: number, letter: Letter | null) => void;
}) {
  const t: Tr = (b) => b[lang];
  return (
    <div role="radiogroup" aria-label={`${t(T.question)} ${n}`} className="flex items-center gap-1.5">
      <span className="w-8 shrink-0 text-right text-sm font-semibold tabular-nums text-slate-600">{n}</span>
      {LETTERS.map((l) => (
        <label key={l} className="relative">
          <input type="radio" name={`ak-q${n}`} value={l} checked={value === l} onChange={() => onChoose(n, l)} className="peer sr-only" />
          <span className="grid h-9 w-9 cursor-pointer place-items-center rounded-lg text-sm font-bold ring-1 ring-slate-200 transition peer-checked:bg-brand-700 peer-checked:text-white peer-checked:ring-brand-700 peer-focus-visible:ring-2 peer-focus-visible:ring-brand-500 hover:bg-slate-50">{l}</span>
        </label>
      ))}
      <label className="relative">
        <input type="radio" name={`ak-q${n}`} value="" checked={!value} onChange={() => onChoose(n, null)} className="peer sr-only" />
        <span title={t(T.notAttempted)} className="grid h-9 w-9 cursor-pointer place-items-center rounded-lg text-sm text-slate-400 ring-1 ring-slate-200 transition peer-checked:bg-slate-100 peer-checked:text-slate-600 peer-focus-visible:ring-2 peer-focus-visible:ring-brand-500">
          –<span className="sr-only">{t(T.notAttempted)}</span>
        </span>
      </label>
    </div>
  );
});

/** One question: what it asks (in our words), the answer, and why, opened on demand (and always when printing). */
const Solution = memo(function Solution({ q, lang, section, open, onToggle }: {
  q: KeyQuestion; lang: 'en' | 'hi'; section: string; open: boolean; onToggle: (n: number, open: boolean) => void;
}) {
  const t: Tr = (b) => b[lang];
  return (
    <details id={`q${q.n}`} className="group scroll-mt-24" open={open || undefined}
      onToggle={(e) => { const now = e.currentTarget.open; if (now !== open) onToggle(q.n, now); }}>
      <summary className="flex cursor-pointer list-none items-start gap-3 px-4 py-3 hover:bg-slate-50 sm:px-5">
        <span className="mt-0.5 w-9 shrink-0 font-display text-sm font-bold tabular-nums text-slate-500">{q.n}</span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm text-slate-700">{t(q.asks)}</span>
          <span className="mt-1 inline-flex items-center gap-2 text-sm font-semibold text-ink">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-brand-700 font-display text-white">{q.answer}</span>
            {t(q.answerText)}
          </span>
        </span>
        <span className="hidden shrink-0 text-xs text-slate-400 sm:block">{section}</span>
        <Icon name="chevronDown" className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition group-open:rotate-180 motion-reduce:transition-none" />
      </summary>
      <div className="px-4 pb-4 pl-16 text-sm leading-relaxed text-slate-700 sm:px-5 sm:pl-[4.25rem]">
        <p>{t(q.why)}</p>
      </div>
    </details>
  );
});
