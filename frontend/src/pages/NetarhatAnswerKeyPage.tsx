import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../components/common/Icon';
import { ShareLinkButtons } from '../components/common/ShareLinkButtons';
import type { Bi } from '../content/examPrep';
import { NETARHAT_KEY as c, NK_T as T, estimate, paperTotal, type Tally } from '../content/netarhatAnswerKey2026';
import { useApi } from '../hooks/useApi';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { updateService } from '../services/publicApi';
import { track } from '../utils/analytics';
import { formatDate } from '../utils/format';
import { useLanguage } from './PracticePages';

type Tr = (b: Bi) => string;
const SITE = 'https://schooldhundo.in';
const MOCKS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const PAPER1 = c.papers.find((p) => p.kind === 'objective')!;

/** "13 Dec 2026, 8:40 am" in India time, from the content's ISO timestamp. */
const updatedText = (iso: string) => new Date(iso).toLocaleString('en-IN', {
  day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata',
});

/**
 * /exams/netarhat/2026-27-answer-key: the Netarhat Vidyalaya Class 6 entrance exam of 6 December 2026. It says plainly
 * what the school has and has not published and how many questions SchoolDhundo has verified (none, until a copy of the
 * real paper can be read), gives the facts of both papers, a Paper 1 marks calculator that runs in the browser, and leads
 * to the free mock tests. The text is content/netarhatAnswerKey2026.json, which the server also renders for crawlers
 * (NetarhatAnswerKeyPage.java).
 */
export function NetarhatAnswerKeyPage() {
  const [lang, setLang] = useLanguage();
  const t: Tr = (b) => b[lang];
  useDocumentTitle(c.title, c.description);
  // Netarhat notices as they arrive (the daily check of the school's website), this page's own item left out.
  const latest = useApi(() => updateService.list({ topic: c.exam, size: 6 }), []);
  const latestItems = (latest.data?.content ?? []).filter((u) => u.linkPath !== c.path).slice(0, 5);
  const [tallies, setTallies] = useState<Tally[]>(() => PAPER1.subjects.map(() => ({ correct: 0, wrong: 0 })));
  const [shown, setShown] = useState(false);
  const result = useMemo(() => estimate(PAPER1, tallies), [tallies]);
  const filled = tallies.filter((x) => x.correct > 0 || x.wrong > 0).length;

  useEffect(() => { track('netarhat_answer_key_view', { cycle: c.cycle }); }, []);

  const setTally = (i: number, key: keyof Tally, raw: string) => {
    const n = raw === '' ? 0 : Number(raw);
    setTallies((prev) => prev.map((x, j) => (j === i ? { ...x, [key]: Number.isFinite(n) ? n : 0 } : x)));
  };
  const show = () => {
    setShown(true);
    // How many subjects were filled in, never the marks: a child's score stays in the browser.
    track('netarhat_marks_calculator_used', { subjects: filled });
  };
  const reset = () => { setTallies(PAPER1.subjects.map(() => ({ correct: 0, wrong: 0 }))); setShown(false); };
  const mockClick = (n: number | string) => () => track('netarhat_mock_test_clicked', { from: 'answer_key', mock: n });

  return (
    <div lang={lang === 'hi' ? 'hi' : 'en'}>
      <section className="bg-gradient-to-br from-teal-900 via-teal-800 to-brand-800 text-white">
        <div className="container-page py-10 lg:py-14">
          <nav aria-label="Breadcrumb" className="mb-4 text-sm text-teal-100">
            <Link to="/" className="hover:text-white">Home</Link> / <Link to="/exams" className="hover:text-white">Exams</Link>
            {' / '}<Link to="/exams/netarhat" className="hover:text-white">Netarhat</Link> / <span className="text-white">Answer key 2026-27</span>
          </nav>
          <p className="text-sm font-semibold uppercase tracking-wide text-accent-300">{t(T.eyebrow)}</p>
          {/* text-white: the site's base style gives every h1 the dark ink colour, unreadable on this dark hero */}
          <h1 className="mt-2 max-w-3xl font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">{t(c.heading)}</h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-teal-50">{t(c.intro)}</p>
          <ul className="mt-4 flex flex-wrap gap-2 text-xs font-semibold" aria-label="About this page">
            {[['Exam held: 6 Dec 2026', 'परीक्षा: 6 दिसंबर 2026'], ['Official key: not published', 'आधिकारिक आंसर की: प्रकाशित नहीं'], ['Hindi & English', 'हिंदी और अंग्रेज़ी'], ['Free', 'निःशुल्क']].map(([en, hi]) => (
              <li key={en} className="rounded-full bg-white/10 px-3 py-1 ring-1 ring-white/20">{lang === 'hi' ? hi : en}</li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#calculator" className="btn-accent">{t(T.calculate)}</a>
            <Link to="/exams/practice/netarhat-paper1-mock-1" onClick={mockClick(1)} className="btn bg-white/10 text-white ring-1 ring-white/20 hover:bg-white/20">
              {t(T.mock)}
            </Link>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-2 text-sm" role="group" aria-label={t(T.language)}>
            <span className="text-teal-100">{t(T.language)}:</span>
            {(['en', 'hi'] as const).map((l) => (
              <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)}
                className={`rounded-full px-3 py-1 font-semibold ring-1 transition ${lang === l ? 'bg-white text-teal-900 ring-white' : 'text-white ring-white/30 hover:bg-white/10'}`}>
                {l === 'en' ? 'English' : <span lang="hi">हिन्दी</span>}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="container-page space-y-10 py-8">
        <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900" role="status">
          <p className="flex gap-2 font-semibold"><Icon name="info" className="mt-0.5 h-4 w-4 shrink-0" /> {t(c.status)}</p>
          <p className="mt-1 flex flex-wrap gap-x-4 text-amber-800">
            <span>{t(T.updated)}: <time dateTime={c.updatedAt}>{updatedText(c.updatedAt)}</time></span>
            <span>{t(T.checked)}: <time dateTime={c.checkedOn}>{formatDate(c.checkedOn)}</time></span>
          </p>
        </div>

        <section aria-labelledby="quick-h">
          <h2 id="quick-h" className="section-title">{t(T.quick)}</h2>
          <dl className="mt-4 grid gap-3 md:grid-cols-2">
            {c.faq.slice(0, 4).map((f) => (
              <div key={f.q.en} className="card p-4">
                <dt className="font-display font-bold text-navy">{t(f.q)}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-slate-700">{t(f.a)}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="glance-h">
          <h2 id="glance-h" className="section-title">{t(T.glance)}</h2>
          <dl className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {c.facts.map((f) => (
              <div key={f.label.en} className="card p-4">
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">{t(f.label)}</dt>
                <dd className="mt-1 text-sm font-medium text-ink">{t(f.value)}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="key" aria-labelledby="key-h" className="scroll-mt-24">
          <h2 id="key-h" className="section-title">{t(T.keyHeading)}</h2>
          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            {c.papers.map((p) => (
              <div key={p.id} className="card p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-navy">{t(p.name)}</h3>
                  <span className="text-xs text-slate-500">{t(p.time)} · {p.marks} {t(T.marks)}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">{t(p.about)}</p>
                <table className="mt-3 w-full text-sm">
                  <caption className="sr-only">{t(p.name)}</caption>
                  <tbody className="divide-y divide-slate-100">
                    {p.subjects.map((s) => (
                      <tr key={s.name.en}>
                        <th scope="row" className="py-1.5 text-left font-medium text-ink">{t(s.name)}</th>
                        <td className="py-1.5 text-right tabular-nums text-slate-600">
                          {s.questions > 0 && <>{s.questions} {t(T.questions)} · </>}{s.marks} {t(T.marks)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700">
                  {p.verified} / {paperTotal(p)} {p.kind === 'objective' ? t(T.questions) : t(T.subjects)} {t(T.verified)}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-700">{t(c.coverageNote)}</p>
        </section>

        <section id="calculator" aria-labelledby="calc-h" className="scroll-mt-24">
          <h2 id="calc-h" className="section-title">{t(T.calcHeading)}</h2>
          <p className="mt-1 max-w-3xl text-sm text-slate-600">{t(c.scoring.note)}</p>
          <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-card">
            <table className="w-full min-w-[26rem] text-sm">
              <caption className="sr-only">{t(T.calcHeading)}</caption>
              <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                <tr>
                  <th scope="col" className="px-4 py-2" />
                  <th scope="col" className="px-2 py-2">{t(T.correct)}</th>
                  <th scope="col" className="px-2 py-2">{t(T.wrong)}</th>
                  <th scope="col" className="px-4 py-2 text-right">{t(T.blank)}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {PAPER1.subjects.map((s, i) => (
                  <tr key={s.name.en}>
                    <th scope="row" className="px-4 py-2 text-left font-medium text-ink">{t(s.name)} <span className="text-xs font-normal text-slate-500">/ {s.questions}</span></th>
                    {(['correct', 'wrong'] as const).map((k) => (
                      <td key={k} className="px-2 py-2">
                        <input type="number" inputMode="numeric" min={0} max={s.questions} className="input w-20 py-1.5"
                          aria-label={`${t(s.name)}: ${k === 'correct' ? t(T.correct) : t(T.wrong)}`}
                          value={tallies[i][k] || ''} placeholder="0" onChange={(e) => setTally(i, k, e.target.value)} />
                      </td>
                    ))}
                    <td className="px-4 py-2 text-right tabular-nums text-slate-600">{result.subjects[i].blank}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <button type="button" onClick={show} disabled={filled === 0} className="btn-accent px-4 py-2 text-sm disabled:opacity-50">{t(T.show)}</button>
            <button type="button" onClick={reset} className="text-sm font-semibold text-slate-600 underline-offset-2 hover:underline">{t(T.reset)}</button>
          </div>
          {shown && filled > 0 && (
            <div className="mt-4 card p-5" aria-live="polite">
              <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">{t(T.estimated)}</p>
              <p className="mt-1 font-display text-4xl font-extrabold text-navy">
                {result.marks} <span className="text-lg font-semibold text-slate-500">{t(T.outOf)} {result.outOf} ({result.percent}%)</span>
              </p>
              <p className="mt-1 text-sm text-slate-600">
                {result.correct} {t(T.correct)} · {result.wrong} {t(T.wrong)} · {result.blank} {t(T.blank)}
              </p>
              <p className="mt-3 rounded-xl bg-slate-50 p-3 text-sm font-medium text-slate-700">{t(c.scoring.disclaimer)}</p>
            </div>
          )}
        </section>

        <section aria-labelledby="practice-h" className="card border-teal-200 bg-teal-50/60 p-5">
          <h2 id="practice-h" className="font-display text-xl font-bold text-navy">{t(T.practiceHeading)}</h2>
          <p className="mt-1 max-w-3xl text-sm text-slate-700">{t(T.practiceIntro)}</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {MOCKS.map((n) => (
              <li key={n}>
                <Link to={`/exams/practice/netarhat-paper1-mock-${n}`} onClick={mockClick(n)} className="btn-secondary px-4 py-2 text-sm">
                  {t(T.mockN)} {n}
                </Link>
              </li>
            ))}
            <li><Link to="/exams/netarhat" onClick={mockClick('dashboard')} className="btn px-4 py-2 text-sm text-teal-800 ring-1 ring-teal-200 hover:bg-white">{t(T.prep)} →</Link></li>
          </ul>
        </section>

        <section aria-labelledby="official-h">
          <h2 id="official-h" className="section-title">{t(T.officialHeading)}</h2>
          <dl className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {c.official.map((o) => (
              <div key={o.label.en} className="card p-4">
                <dt className="font-display font-bold text-navy">{t(o.label)}</dt>
                <dd className="mt-1 text-sm text-slate-700">{t(o.value)}</dd>
              </div>
            ))}
          </dl>
          <h3 className="mt-6 font-display text-lg font-bold text-navy">{t(T.stagesHeading)}</h3>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-slate-700">
            {c.stages.map((s) => <li key={s.en}>{t(s)}</li>)}
          </ol>
        </section>

        <section aria-labelledby="latest-h">
          <h2 id="latest-h" className="section-title">{t(T.latestHeading)}</h2>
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

        <section aria-labelledby="faq-h">
          <h2 id="faq-h" className="section-title">{t(T.faqHeading)}</h2>
          <div className="mt-4 divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card">
            {c.faq.slice(4).map((f) => (
              <details key={f.q.en} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 font-semibold text-ink hover:bg-slate-50 group-open:text-navy">
                  {t(f.q)}
                  <Icon name="chevronDown" className="h-4 w-4 shrink-0 text-slate-400 transition group-open:rotate-180 motion-reduce:transition-none" />
                </summary>
                <p className="px-5 pb-4 text-sm leading-relaxed text-slate-700">{t(f.a)}</p>
              </details>
            ))}
          </div>
        </section>

        <section aria-labelledby="share-h" className="card flex flex-wrap items-center gap-3 p-5">
          <h2 id="share-h" className="w-full font-display text-lg font-bold text-navy">{t(T.share)}</h2>
          <ShareLinkButtons url={SITE + c.path} text={t(c.share)} />
          <Link to="/contact?topic=CORRECTION" rel="nofollow" onClick={() => track('netarhat_answer_reported', { cycle: c.cycle })}
            className="link text-sm sm:ml-auto">{t(T.report)}</Link>
        </section>

        <section aria-labelledby="changes-h">
          <h2 id="changes-h" className="font-display text-lg font-bold text-ink">{t(T.changesHeading)}</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
            {c.changes.map((ch) => <li key={ch.date + ch.text.en}><time dateTime={ch.date}>{formatDate(ch.date)}</time>: {t(ch.text)}</li>)}
          </ul>
          <h2 className="mt-6 font-display text-lg font-bold text-ink">{t(T.sourcesHeading)}</h2>
          <ul className="mt-2 space-y-1 text-sm">
            {c.sources.map((s) => (
              <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="link">{s.label}</a></li>
            ))}
          </ul>
          <p className="mt-4 text-sm"><Link to="/exams/netarhat/guide" className="link">{t(T.guide)}</Link></p>
        </section>
      </div>
    </div>
  );
}
