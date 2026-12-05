import { Link, useSearchParams } from 'react-router-dom';
import { RMS_PATH, RMS_PREP_6, RMS_PREP_9 } from '../content/rmsPrep';
import { ExamPrepPage } from './ExamPrepPage';
import { useLanguage } from './PracticePages';

const LABEL = { en: 'Class', hi: 'कक्षा' };

/**
 * /exams/rms: the Rashtriya Military Schools CET preparation dashboard for Class 6 (default) and Class 9 (?class=9);
 * content in content/rmsPrep.ts. The exam's own guide stays at /exams/rms-cet.
 */
export function RmsPrepPage() {
  const [params] = useSearchParams();
  const [lang] = useLanguage();
  const cls = params.get('class') === '9' ? 9 : 6;
  const tab = (n: 6 | 9) => (
    <Link key={n} to={n === 9 ? `${RMS_PATH}?class=9` : RMS_PATH} aria-current={cls === n ? 'page' : undefined}
      className={`rounded-full px-4 py-1.5 font-semibold ring-1 transition ${cls === n ? 'bg-accent-400 text-brand-900 ring-accent-300' : 'text-white ring-white/30 hover:bg-white/10'}`}>
      {LABEL[lang]} {n}
    </Link>
  );
  const extra = (
    <nav className="mt-4 flex flex-wrap items-center gap-2 text-sm" aria-label={lang === 'hi' ? 'कक्षा चुनें' : 'Choose the class'}>
      {tab(6)}{tab(9)}
    </nav>
  );
  return <ExamPrepPage key={cls} config={cls === 9 ? RMS_PREP_9 : RMS_PREP_6} extra={extra} />;
}
