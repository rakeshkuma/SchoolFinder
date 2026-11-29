/**
 * The JNVST 2027 answer key page (/exams/jnvst/answer-key-2027). Its content is jnvstAnswerKey2027.json, built by
 * tools/practice/jnvst/answer-key-2027.mjs, which writes the same file for the server
 * (backend/src/main/resources/content/jnvst-answer-key-2027.json): the server sends the page's head and its HTML for
 * crawlers from it, and a backend test fails if the two differ. Edit the builder and re-run it, not the JSON.
 * The key is SchoolDhundo's own (unofficial); the interface labels below are the app's own.
 */
import type { Bi } from './examPrep';
import data from './jnvstAnswerKey2027.json';

export type Letter = 'A' | 'B' | 'C' | 'D';
export type CheckKind = 'figure' | 'worked' | 'passage' | 'fact';

export interface KeySection {
  id: string; first: number; last: number; marks: number; name: Bi;
  /** what this part of the booklet asked: kinds of question and topics, from the 80 questions */
  analysis: Bi;
}

export interface KeyQuestion {
  n: number;
  section: string;
  answer: Letter;
  /** how the answer was checked (see `checks`) */
  check: CheckKind;
  /** what the question asks, in our words (the booklet is not reproduced) */
  asks: Bi;
  answerText: Bi;
  why: Bi;
}

export interface Qualifying { label: Bi; first: number; last: number; min: number }

export interface AnswerKeyContent {
  path: string;
  exam: string;
  cycle: string;
  verifiedOn: string;
  publishedOn: string;
  updatedAt: string;
  title: string;
  description: string;
  heading: Bi;
  intro: Bi;
  facts: { label: Bi; value: Bi }[];
  sections: KeySection[];
  setNote: Bi;
  sectionNote: Bi;
  method: Bi;
  checks: Record<CheckKind, Bi>;
  scoring: { perCorrect: number; negative: number; qualifying: Qualifying[]; note: Bi; disclaimer: Bi };
  official: { label: Bi; value: Bi }[];
  faq: { q: Bi; a: Bi }[];
  changes: { date: string; text: Bi }[];
  sources: { label: string; url: string }[];
  share: Bi;
  /** the printable key and explanations (frontend/public), printed from this same content by the builder */
  pdf: { path: string; kb: number; pages: number };
  questions: KeyQuestion[];
}

export const ANSWER_KEY = data as AnswerKeyContent;

/** A candidate's marked option for each question number; a question left out was not attempted. */
export type Marked = Partial<Record<number, Letter>>;

export interface SectionScore { id: string; correct: number; wrong: number; blank: number; marks: number }
export interface QualifyingResult { label: Bi; marks: number; min: number; met: boolean }

export interface ScoreResult {
  correct: number;
  wrong: number;
  blank: number;
  marks: number;
  sections: SectionScore[];
  qualifying: QualifyingResult[];
  /** question numbers answered differently from the key */
  wrongNumbers: number[];
}

/**
 * Estimated marks from the options a candidate marked: 1.25 for each answer that matches the key and nothing taken off
 * for a wrong one (NVS prospectus), per booklet part and against the prospectus's qualifying marks.
 */
export function score(marked: Marked, c: AnswerKeyContent = ANSWER_KEY): ScoreResult {
  const per = c.scoring.perCorrect;
  const sections: SectionScore[] = c.sections.map((s) => ({ id: s.id, correct: 0, wrong: 0, blank: 0, marks: 0 }));
  const wrongNumbers: number[] = [];
  for (const q of c.questions) {
    const s = sections.find((x) => x.id === q.section)!;
    const mine = marked[q.n];
    if (!mine) s.blank += 1;
    else if (mine === q.answer) s.correct += 1;
    else { s.wrong += 1; wrongNumbers.push(q.n); }
  }
  sections.forEach((s) => { s.marks = s.correct * per - s.wrong * c.scoring.negative; });
  const correctIn = (first: number, last: number) =>
    c.questions.filter((q) => q.n >= first && q.n <= last && marked[q.n] === q.answer).length;
  const qualifying = c.scoring.qualifying.map((r) => {
    const marks = correctIn(r.first, r.last) * per;
    return { label: r.label, marks, min: r.min, met: marks >= r.min };
  });
  const correct = sections.reduce((a, s) => a + s.correct, 0);
  const wrong = sections.reduce((a, s) => a + s.wrong, 0);
  return {
    correct, wrong, blank: c.questions.length - correct - wrong,
    marks: sections.reduce((a, s) => a + s.marks, 0), sections, qualifying, wrongNumbers,
  };
}

/** Marks as Indian exams print them: 47.5, 50, 1.25. */
export const formatMarks = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(2).replace(/0$/, ''));

/** The interface's own words, in English and Hindi. */
export const AK_T = {
  eyebrow: { en: 'Exam completed · Unofficial answer key', hi: 'परीक्षा संपन्न · अनौपचारिक उत्तर-कुंजी' },
  language: { en: 'Language', hi: 'भाषा' },
  checkKey: { en: 'Check the answer key', hi: 'उत्तर-कुंजी देखें' },
  calculate: { en: 'Calculate my marks', hi: 'मेरे अंक निकालें' },
  solutions: { en: 'Answers with explanations', hi: 'व्याख्या सहित उत्तर' },
  print: { en: 'Print this page', hi: 'यह पेज प्रिंट करें' },
  downloadPdf: { en: 'Download PDF', hi: 'PDF डाउनलोड करें' },
  pdfNote: { en: 'Answer key and all 80 explanations in Hindi and English', hi: 'उत्तर-कुंजी और सभी 80 व्याख्याएँ, हिंदी और अंग्रेज़ी में' },
  pages: { en: 'pages', hi: 'पेज' },
  analysisHeading: { en: 'Subject-wise paper analysis', hi: 'विषयवार प्रश्न-पत्र विश्लेषण' },
  analysisIntro: { en: 'What each part of the Set F booklet asked.', hi: 'सेट F पुस्तिका के हर भाग में क्या पूछा गया।' },
  latestHeading: { en: 'Latest JNVST updates', hi: 'JNVST की ताज़ा सूचनाएँ' },
  latestIntro: {
    en: 'Notices about JNVST from NVS and our exam record. The official websites are checked every morning at 6.',
    hi: 'NVS और हमारे परीक्षा रिकॉर्ड से JNVST की सूचनाएँ। आधिकारिक वेबसाइटें हर सुबह 6 बजे जाँची जाती हैं।',
  },
  latestNone: { en: 'No other JNVST notice right now.', hi: 'अभी JNVST की कोई अन्य सूचना नहीं है।' },
  latestAll: { en: 'All exam updates', hi: 'परीक्षा की सभी सूचनाएँ' },
  glance: { en: 'At a glance', hi: 'एक नज़र में' },
  keyHeading: { en: 'Answer key, Set F', hi: 'उत्तर-कुंजी, सेट F' },
  keyIntro: { en: 'Question number and the correct option. Tap a number to read why.', hi: 'प्रश्न संख्या और सही विकल्प। कारण पढ़ने के लिए संख्या पर टैप करें।' },
  verified: { en: 'answers checked', hi: 'उत्तर जाँचे गए' },
  updated: { en: 'Last updated', hi: 'अंतिम अपडेट' },
  all: { en: 'All', hi: 'सभी' },
  goTo: { en: 'Go to question', hi: 'प्रश्न पर जाएँ' },
  go: { en: 'Go', hi: 'जाएँ' },
  question: { en: 'Question', hi: 'प्रश्न' },
  answer: { en: 'Answer', hi: 'उत्तर' },
  why: { en: 'Why', hi: 'कारण' },
  checkedHow: { en: 'How it was checked', hi: 'कैसे जाँचा' },
  calcHeading: { en: 'Expected marks calculator', hi: 'संभावित अंक कैलकुलेटर' },
  calcIntro: {
    en: 'Choose the option you marked on the OMR sheet for each question, or leave it blank. Your choices stay in this browser; nothing is sent to us.',
    hi: 'हर प्रश्न के लिए वह विकल्प चुनिए जो आपने OMR शीट पर भरा था, या खाली छोड़ दीजिए। आपके चुनाव इसी ब्राउज़र में रहते हैं; हमें कुछ नहीं भेजा जाता।',
  },
  notAttempted: { en: 'Not attempted', hi: 'हल नहीं किया' },
  showResult: { en: 'Show my estimated marks', hi: 'मेरे अनुमानित अंक दिखाएँ' },
  reset: { en: 'Clear all', hi: 'सब मिटाएँ' },
  answered: { en: 'answered', hi: 'भरे' },
  estimated: { en: 'Estimated marks', hi: 'अनुमानित अंक' },
  outOf: { en: 'out of 100', hi: '100 में से' },
  correct: { en: 'correct', hi: 'सही' },
  wrong: { en: 'different from the key', hi: 'कुंजी से अलग' },
  blank: { en: 'not attempted', hi: 'हल नहीं किए' },
  qualifyingHeading: { en: 'Qualifying marks', hi: 'न्यूनतम (अर्हता) अंक' },
  met: { en: 'meets the minimum', hi: 'न्यूनतम पूरा' },
  notMet: { en: 'below the minimum', hi: 'न्यूनतम से कम' },
  reviewWrong: { en: 'Answers different from the key', hi: 'कुंजी से अलग उत्तर' },
  yourAnswer: { en: 'your answer', hi: 'आपका उत्तर' },
  keyAnswer: { en: 'key', hi: 'कुंजी' },
  officialHeading: { en: 'What NVS has published', hi: 'NVS ने क्या प्रकाशित किया है' },
  examData: { en: 'From our JNVST exam record', hi: 'हमारे JNVST परीक्षा रिकॉर्ड से' },
  howHeading: { en: 'How this key was prepared', hi: 'यह कुंजी कैसे तैयार की गई' },
  faqHeading: { en: 'Questions parents ask', hi: 'अभिभावकों के प्रश्न' },
  sourcesHeading: { en: 'Sources', hi: 'स्रोत' },
  share: { en: 'Share with other parents', hi: 'दूसरे अभिभावकों से साझा करें' },
  report: { en: 'Think an answer is wrong? Tell us the question number', hi: 'कोई उत्तर गलत लगे? हमें प्रश्न संख्या बताइए' },
  next: { en: 'Keep preparing', hi: 'तैयारी जारी रखें' },
  prep: { en: 'JNVST preparation: mock tests and practice', hi: 'JNVST तैयारी: मॉक टेस्ट और अभ्यास' },
  guide: { en: 'JNVST guide: dates, result and admission', hi: 'JNVST गाइड: तिथियाँ, परिणाम और प्रवेश' },
  mental: { en: 'Mental Ability: question types with worked examples', hi: 'मानसिक योग्यता: हल किए उदाहरणों के साथ प्रश्न-प्रकार' },
  corrections: { en: 'Corrections', hi: 'सुधार' },
} satisfies Record<string, Bi>;
