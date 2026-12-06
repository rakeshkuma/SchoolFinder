/**
 * The JNVST 2027 answer key page for booklet sets A to J (/exams/jnvst/2027-answer-keys). The content is
 * jnvstAnswerKeySets2027.json, built by tools/practice/jnvst/answer-key-sets-2027.mjs, which writes the same file for
 * the server. Edit the builder and re-run it, not the JSON.
 *
 * A set is only its question order: the questions, answers and explanations come from the Set F content, which is read
 * here and never changed. An order of 0 is a question not yet seen in that booklet, shown as pending without an answer.
 */
import type { Bi } from './examPrep';
import {
  ANSWER_KEY, type AnswerKeyContent, type KeyQuestion, type KeySection, type Letter,
} from './jnvstAnswerKey2027';
import data from './jnvstAnswerKeySets2027.json';

export interface BookletSet {
  set: string;
  /** the language of the booklet that was read, and the code printed on it */
  language: Bi;
  code: string;
  /** an earlier set with exactly the same order */
  sameAs: string | null;
  pending: number;
  check: Bi;
  order: number[];
}

interface SetsContent {
  path: string;
  exam: string;
  cycle: string;
  publishedOn: string;
  verifiedOn: string;
  updatedAt: string;
  title: string;
  description: string;
  heading: Bi;
  intro: Bi;
  facts: { label: Bi; value: Bi }[];
  matchNote: Bi;
  method: Bi;
  paperNote: Bi;
  asks: Record<string, Bi>;
  answers: Record<string, Bi>;
  whys: Record<string, Bi>;
  /** what each part asked, by Set F question number */
  analysis: { id: string; topics: { name: Bi; questions: number[] }[] }[];
  official: { label: Bi; value: Bi }[];
  faq: { q: Bi; a: Bi }[];
  changes: { date: string; text: Bi }[];
  share: Bi;
  sources: { label: string; url: string }[];
  sets: BookletSet[];
  pdf: { path: string; kb: number; pages: number };
}

/** A question in a booklet's own numbering; only the number and the part are known while it is pending. */
export type SetRow =
  | { n: number; section: string; pending: true }
  | { n: number; section: string; pending: false; setF: number; asks: Bi; answer: Letter; answerText: Bi; why: Bi };

export const ANSWER_KEY_SETS = data as SetsContent;

/** The four parts of the booklet, which are the same in every set. */
export const SET_SECTIONS: KeySection[] = ANSWER_KEY.sections;

export const findSet = (letter: string | null | undefined) =>
  ANSWER_KEY_SETS.sets.find((s) => s.set === letter?.toUpperCase());

/** Every question of a set in that booklet's numbering, with the Set F answer and explanation. */
export function setRows(set: BookletSet): SetRow[] {
  return set.order.map((setF, i): SetRow => {
    const n = i + 1;
    const section = SET_SECTIONS.find((s) => n >= s.first && n <= s.last)!.id;
    if (setF === 0) return { n, section, pending: true };
    const q = ANSWER_KEY.questions[setF - 1];
    return {
      n, section, pending: false, setF, answer: q.answer,
      asks: ANSWER_KEY_SETS.asks[setF] ?? q.asks,
      answerText: ANSWER_KEY_SETS.answers[setF] ?? q.answerText,
      why: ANSWER_KEY_SETS.whys[setF] ?? q.why,
    };
  });
}

/** A complete set in the shape the Set F marks calculator scores; null while any of its answers is pending. */
export function setKey(set: BookletSet): AnswerKeyContent | null {
  if (set.pending > 0) return null;
  const questions = set.order.map((setF, i): KeyQuestion => ({ ...ANSWER_KEY.questions[setF - 1], n: i + 1 }));
  return { ...ANSWER_KEY, questions };
}

/** This question's number in each of the other sets (a set in which it has not been seen is left out). */
export function numbersInOtherSets(setF: number, current: string): { set: string; n: number }[] {
  return ANSWER_KEY_SETS.sets.filter((s) => s.set !== current)
    .map((s) => ({ set: s.set, n: s.order.indexOf(setF) + 1 })).filter((x) => x.n > 0);
}

/** What a part asked, in a set's own question numbers ("41–43, 50"). */
export function setTopics(set: BookletSet, part: string): { name: Bi; numbers: string }[] {
  return (ANSWER_KEY_SETS.analysis.find((a) => a.id === part)?.topics ?? [])
    .map((t) => ({ name: t.name, numbers: ranges(t.questions.map((f) => set.order.indexOf(f) + 1).filter((n) => n > 0)) }))
    .filter((t) => t.numbers !== '');
}

function ranges(numbers: number[]): string {
  const sorted = [...numbers].sort((a, b) => a - b);
  const out: string[] = [];
  for (let i = 0; i < sorted.length;) {
    let j = i;
    while (sorted[j + 1] === sorted[j] + 1) j += 1;
    out.push(i === j ? `${sorted[i]}` : `${sorted[i]}–${sorted[j]}`);
    i = j + 1;
  }
  return out.join(', ');
}

/** The interface words this page does not share with the Set F page, in English and Hindi. */
export const SETS_T = {
  choose: { en: 'Choose your booklet set', hi: 'अपनी पुस्तिका का सेट चुनें' },
  chooseHint: {
    en: 'The set letter is printed in a box on the booklet’s cover. The key, explanations and calculator below change with it.',
    hi: 'सेट का अक्षर पुस्तिका के आवरण पर बने खाने में छपा होता है। नीचे की कुंजी, व्याख्या और कैलकुलेटर उसी के अनुसार बदलते हैं।',
  },
  set: { en: 'Set', hi: 'सेट' },
  showing: { en: 'Showing', hi: 'अभी देख रहे हैं:' },
  answersFound: { en: 'questions matched to the booklet', hi: 'प्रश्न पुस्तिका से मिलाए गए' },
  pending: { en: 'pending', hi: 'लंबित' },
  pendingLong: { en: 'Pending verification', hi: 'सत्यापन लंबित' },
  booklet: { en: 'Booklet we read', hi: 'हमने जो पुस्तिका पढ़ी' },
  key: { en: 'Answer key', hi: 'उत्तर-कुंजी' },
  allKeys: { en: 'Answer keys for all sets, A to J', hi: 'सभी सेटों की उत्तर-कुंजियाँ, A से J' },
  allKeysIntro: {
    en: 'Each key is in its own booklet’s question order, in groups of five.',
    hi: 'हर कुंजी अपनी पुस्तिका के प्रश्न-क्रम में है, पाँच-पाँच उत्तरों के समूह में।',
  },
  analysisIntro: { en: 'What each part asked, with this set’s question numbers.', hi: 'हर भाग में क्या पूछा गया, इस सेट की प्रश्न संख्या के साथ।' },
  analysisPending: { en: 'Pending questions are not included.', hi: 'लंबित प्रश्न शामिल नहीं हैं।' },
  questions: { en: 'Questions', hi: 'प्रश्न' },
  otherSets: { en: 'Same question in other sets:', hi: 'यही प्रश्न दूसरे सेट में:' },
  noCalc: {
    en: 'The calculator for this set will open when its pending answers are checked, so that nobody gets a wrong total.',
    hi: 'इस सेट का कैलकुलेटर तब खुलेगा जब इसके लंबित उत्तर जाँच लिए जाएँगे, ताकि किसी को गलत अंक न दिखें।',
  },
  pdfNote: { en: 'The answer keys for sets A to J, with explanations', hi: 'सेट A से J की उत्तर-कुंजी, व्याख्या के साथ' },
  report: { en: 'Found a mistake? Tell us the set and the question number', hi: 'कोई गलती मिली? हमें सेट और प्रश्न संख्या बताइए' },
  setFPage: { en: 'Set F page with its own PDF', hi: 'सेट F का पेज, अपनी PDF के साथ' },
} satisfies Record<string, Bi>;
