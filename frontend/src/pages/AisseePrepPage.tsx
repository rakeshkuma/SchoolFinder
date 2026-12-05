import { Link, useSearchParams } from 'react-router-dom';
import { AISSEE_PREP, AISSEE_PREP_9 } from '../content/aisseePrep';
import { ExamPrepPage } from './ExamPrepPage';
import { useLanguage } from './PracticePages';

const PATH = '/exams/aissee';
const LABEL = { en: 'Class', hi: 'कक्षा' };

/**
 * /exams/aissee: the AISSEE preparation dashboard for Class 6 (default) and Class 9 (?class=9); content in
 * content/aisseePrep.ts. The exam's own guide stays at /exams/aissee/guide.
 */
export function AisseePrepPage() {
  const [params] = useSearchParams();
  const [lang] = useLanguage();
  const cls = params.get('class') === '9' ? 9 : 6;
  const tab = (n: 6 | 9) => (
    <Link key={n} to={n === 9 ? `${PATH}?class=9` : PATH} aria-current={cls === n ? 'page' : undefined}
      className={`rounded-full px-4 py-1.5 font-semibold ring-1 transition ${cls === n ? 'bg-accent-400 text-brand-900 ring-accent-300' : 'text-white ring-white/30 hover:bg-white/10'}`}>
      {LABEL[lang]} {n}
    </Link>
  );
  const extra = (
    <nav className="mt-4 flex flex-wrap items-center gap-2 text-sm" aria-label={lang === 'hi' ? 'कक्षा चुनें' : 'Choose the class'}>
      {tab(6)}{tab(9)}
    </nav>
  );
  return <ExamPrepPage key={cls} config={cls === 9 ? AISSEE_PREP_9 : AISSEE_PREP} extra={extra} />;
}
