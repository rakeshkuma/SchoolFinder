/**
 * Links between the JNVST pages, kept apart from the pages' content so a page that only links to another does not load
 * that page's text (the Mental Ability page's content is about 25 KB).
 */
import type { Bi } from './examPrep';

export const MENTAL_ABILITY_PATH = '/exams/jnvst/mental-ability';

/** The link to the Mental Ability page from the other JNVST pages (the server's HTML words it the same way). */
export const MENTAL_ABILITY_LINK: Bi = {
  en: 'Navodaya Mental Ability Test: question types, worked examples and official papers',
  hi: 'नवोदय मानसिक योग्यता परीक्षा: प्रश्न-प्रकार, हल किए उदाहरण और आधिकारिक प्रश्न-पत्र',
};

export const ANSWER_KEY_PATH = '/exams/jnvst/answer-key-2027';

/** The link to SchoolDhundo's JNVST 2027 answer key from the other JNVST pages (the server's HTML words it the same way). */
export const ANSWER_KEY_LINK: Bi = {
  en: 'JNVST 2027 answer key: Class 6, Set F (28 November 2026), with solutions and a marks calculator',
  hi: 'JNVST 2027 उत्तर-कुंजी: कक्षा 6, सेट F (28 नवंबर 2026), हल और अंक कैलकुलेटर के साथ',
};

export const ANSWER_KEY_SETS_PATH = '/exams/jnvst/2027-answer-keys';

/** The link to the JNVST 2027 answer keys for every booklet set (the server's HTML words it the same way). */
export const ANSWER_KEY_SETS_LINK: Bi = {
  en: 'Navodaya (JNVST) answer key 2027: Class 6, sets A to J (28 November 2026), with solutions and a marks calculator',
  hi: 'नवोदय (JNVST) उत्तर-कुंजी 2027: कक्षा 6, सेट A से J (28 नवंबर 2026), हल और अंक कैलकुलेटर के साथ',
};
