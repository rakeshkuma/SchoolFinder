/**
 * The Netarhat 2026-27 answer key page (/exams/netarhat/2026-27-answer-key). Its content is netarhatAnswerKey2026.json,
 * built by tools/practice/netarhat/answer-key-2026-27.mjs, which writes the same file for the server
 * (backend/src/main/resources/content/netarhat-answer-key-2026-27.json): the server sends the page's head and its HTML
 * for crawlers from it, and a backend test fails if the two differ. Edit the builder and re-run it, not the JSON.
 * No question of the 6 December 2026 paper is verified yet, so the page gives the status, the papers and a calculator.
 */
import type { Bi } from './examPrep';
import data from './netarhatAnswerKey2026.json';

export interface NkSubject { name: Bi; questions: number; marks: number }

export interface NkPaper {
  id: string;
  kind: 'objective' | 'written';
  questions: number;
  marks: number;
  /** questions (objective) or subjects (written) verified from the real paper */
  verified: number;
  name: Bi; time: Bi; about: Bi;
  subjects: NkSubject[];
}

export interface NkContent {
  path: string; exam: string; cycle: string; examDate: string; checkedOn: string; publishedOn: string; updatedAt: string;
  title: string; description: string; heading: Bi; intro: Bi; status: Bi;
  facts: { label: Bi; value: Bi }[];
  papers: NkPaper[];
  coverageNote: Bi;
  official: { label: Bi; value: Bi }[];
  stages: Bi[];
  scoring: { note: Bi; disclaimer: Bi };
  faq: { q: Bi; a: Bi }[];
  changes: { date: string; text: Bi }[];
  sources: { label: string; url: string }[];
  share: Bi;
}

export const NETARHAT_KEY = data as NkContent;

/** What a paper's verified count is out of: its questions when objective, its subjects when written. */
export const paperTotal = (p: NkPaper) => (p.kind === 'objective' ? p.questions : p.subjects.length);

/** One subject's entry in the calculator: right and wrong answers (blank is the rest). */
export interface Tally { correct: number; wrong: number }

export interface Estimate {
  marks: number; outOf: number; percent: number; correct: number; wrong: number; blank: number;
  subjects: { marks: number; outOf: number; blank: number }[];
}

/**
 * Paper 1 marks from the counts entered: 1 mark per correct answer, nothing lost for a wrong or blank one (advertisement
 * no. 262). Counts are clamped to what a subject can hold: correct first, then wrong in what is left.
 */
export function estimate(paper: NkPaper, tallies: Tally[]): Estimate {
  const per = paper.questions ? paper.marks / paper.questions : 1;
  const subjects = paper.subjects.map((s, i) => {
    const t = tallies[i] ?? { correct: 0, wrong: 0 };
    const correct = clamp(t.correct, s.questions);
    const wrong = clamp(t.wrong, s.questions - correct);
    return { correct, wrong, marks: correct * per, outOf: s.marks, blank: s.questions - correct - wrong };
  });
  const sum = (k: 'correct' | 'wrong' | 'marks' | 'blank') => subjects.reduce((n, s) => n + s[k], 0);
  const marks = sum('marks');
  return {
    marks, outOf: paper.marks, percent: paper.marks ? Math.round((marks / paper.marks) * 1000) / 10 : 0,
    correct: sum('correct'), wrong: sum('wrong'), blank: sum('blank'),
    subjects: subjects.map(({ marks: m, outOf, blank }) => ({ marks: m, outOf, blank })),
  };
}

function clamp(n: number, max: number) {
  return Number.isFinite(n) ? Math.min(Math.max(Math.trunc(n), 0), Math.max(max, 0)) : 0;
}

/** The interface's own labels (the content's text is in the JSON). */
export const NK_T = {
  eyebrow: { en: 'Netarhat Vidyalaya Class 6 entrance · 2026-27', hi: 'नेतरहाट विद्यालय कक्षा 6 प्रवेश परीक्षा · 2026-27' },
  language: { en: 'Language', hi: 'भाषा' },
  calculate: { en: 'Estimate my marks', hi: 'मेरे अंक का अनुमान' },
  mock: { en: 'Take a free mock test', hi: 'मुफ़्त मॉक टेस्ट दीजिए' },
  updated: { en: 'Updated', hi: 'अद्यतन' },
  checked: { en: 'Official sources checked', hi: 'आधिकारिक स्रोत जाँचे' },
  quick: { en: 'Quick answers', hi: 'त्वरित उत्तर' },
  glance: { en: 'The exam at a glance', hi: 'परीक्षा एक नज़र में' },
  keyHeading: { en: 'Answer key and solutions', hi: 'आंसर की और हल' },
  verified: { en: 'verified', hi: 'प्रमाणित' },
  questions: { en: 'questions', hi: 'प्रश्न' },
  subjects: { en: 'subjects', hi: 'विषय' },
  marks: { en: 'marks', hi: 'अंक' },
  calcHeading: { en: 'Paper 1 marks calculator', hi: 'पेपर 1 अंक-गणक' },
  correct: { en: 'Correct', hi: 'सही' },
  wrong: { en: 'Wrong', hi: 'गलत' },
  blank: { en: 'Not attempted', hi: 'छोड़े गए' },
  show: { en: 'Show my estimate', hi: 'मेरा अनुमान दिखाएँ' },
  reset: { en: 'Clear', hi: 'साफ़ करें' },
  estimated: { en: 'Estimated Paper 1 marks', hi: 'पेपर 1 के अनुमानित अंक' },
  outOf: { en: 'out of', hi: 'में से' },
  officialHeading: { en: 'What the school has published', hi: 'विद्यालय ने क्या प्रकाशित किया है' },
  stagesHeading: { en: 'After the written exam', hi: 'लिखित परीक्षा के बाद' },
  practiceHeading: { en: 'Keep practising for Paper 1', hi: 'पेपर 1 का अभ्यास जारी रखें' },
  practiceIntro: {
    en: 'Our four free Paper 1 mock tests follow the same pattern: 100 questions in 2½ hours, in Hindi and English. They are original questions written by SchoolDhundo, not the 6 December paper.',
    hi: 'हमारे चार मुफ़्त पेपर 1 मॉक टेस्ट उसी पैटर्न पर हैं: 2½ घंटे में 100 प्रश्न, हिंदी और अंग्रेज़ी में। ये SchoolDhundo के लिखे मौलिक प्रश्न हैं, 6 दिसंबर का प्रश्न-पत्र नहीं।',
  },
  mockN: { en: 'Mock test', hi: 'मॉक टेस्ट' },
  prep: { en: 'All Netarhat practice', hi: 'नेतरहाट की सारी तैयारी' },
  guide: { en: 'Eligibility, dates and sample papers', hi: 'पात्रता, तिथियाँ और नमूना प्रश्न-पत्र' },
  latestHeading: { en: 'Latest Netarhat notices', hi: 'नेतरहाट की नई सूचनाएँ' },
  latestNone: { en: 'No new notice yet.', hi: 'अभी कोई नई सूचना नहीं।' },
  latestAll: { en: 'All updates', hi: 'सभी अपडेट' },
  faqHeading: { en: 'Questions parents ask', hi: 'अभिभावकों के प्रश्न' },
  changesHeading: { en: 'Updates to this page', hi: 'इस पृष्ठ में बदलाव' },
  sourcesHeading: { en: 'Sources', hi: 'स्रोत' },
  share: { en: 'Share this page', hi: 'यह पृष्ठ साझा करें' },
  report: { en: 'Send the paper or report an error', hi: 'प्रश्न-पत्र भेजें या गलती बताएँ' },
} satisfies Record<string, Bi>;
