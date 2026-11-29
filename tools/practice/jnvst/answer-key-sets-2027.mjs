// Builds the JNVST 2027 answer key page for booklet sets A to J (/exams/jnvst/2027-answer-keys) and writes the same JSON
// to the app and to the server, and the page's PDF. Edit here and re-run; a backend test fails if the copies differ.
//
//   node tools/practice/jnvst/answer-key-sets-2027.mjs                 the JSON and the PDF
//   node tools/practice/jnvst/answer-key-sets-2027.mjs --share-image   also the link preview picture
//
// Every booklet of the test of 28 November 2026 that we read has the same 80 questions as Set F, in another order, and
// wherever its options could be seen they were in the same order too. So a set is stored only as its question order:
// order[i] is the Set F question number printed as question i + 1 of that booklet, or 0 when we have not seen that
// question in the booklet (shown as pending, never guessed). Questions and answers stay in the Set F content, which this
// file reads and never writes. The booklets are not reproduced: NVS owns the paper and the copies are third parties'
// (read on 29 Nov 2026).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildSetsPdf, buildSetsShareImage } from './answer-key-sets-files.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const SET_F = JSON.parse(fs.readFileSync(path.join(ROOT, 'frontend/src/content/jnvstAnswerKey2027.json'), 'utf8'));
const OUT = ['frontend/src/content/jnvstAnswerKeySets2027.json', 'backend/src/main/resources/content/jnvst-answer-key-sets-2027.json'];
const HUB = '/exams/jnvst/2027-answer-keys';
const TITLE_MAX = 60, DESCRIPTION_MAX = 160; // as SeoHeadService sends them

const PUBLISHED_ON = '2026-11-29';
const VERIFIED_ON = '2026-11-29';
const UPDATED_AT = '2026-11-29T19:54:00+05:30'; // when the text really last changed, never a planned time

const EN = { en: 'English', hi: 'अंग्रेज़ी' }, HI = { en: 'Hindi', hi: 'हिंदी' }, MR = { en: 'Marathi', hi: 'मराठी' };

// `language` and `code`: the booklet that was read and what is printed on it. `check`: what the key was compared with.
// `sameAs`: an earlier set with exactly the same order.
const SETS = [
  { set: 'A', language: EN, code: 'CS276D ENGL – A', order: [
    2, 3, 4, 1, 8, 5, 6, 7, 12, 9, 10, 11, 14, 13, 16, 15, 20, 17, 18, 19,
    32, 30, 31, 34, 33, 23, 24, 21, 22, 28, 29, 25, 26, 35, 27, 37, 36, 40, 38, 39,
    49, 47, 48, 53, 50, 51, 52, 55, 54, 56, 60, 57, 58, 59, 43, 41, 42, 46, 44, 45,
    66, 67, 68, 69, 70, 76, 77, 78, 79, 80, 61, 62, 63, 64, 65, 71, 72, 73, 74, 75,
  ],
    check: ['Two published keys we compared have the same 80 letters. We also compared all four options of every question with Set F.',
      'मिलान की गई दो प्रकाशित कुंजियों में यही 80 उत्तर हैं। हमने हर प्रश्न के चारों विकल्प भी सेट F से मिलाए।'] },
  { set: 'B', language: EN, code: 'CS276D ENGL – B', order: [
    4, 1, 2, 3, 5, 6, 7, 8, 10, 11, 12, 9, 13, 14, 15, 16, 18, 19, 20, 17,
    34, 27, 32, 35, 30, 26, 31, 23, 29, 24, 28, 21, 22, 33, 25, 40, 37, 36, 39, 38,
    51, 48, 49, 50, 47, 53, 55, 60, 52, 56, 54, 58, 42, 43, 59, 57, 41, 44, 46, 45,
    76, 77, 78, 79, 80, 71, 72, 73, 74, 75, 66, 67, 68, 69, 70, 61, 62, 63, 64, 65,
  ],
    check: ['One published key has the same 80 letters. Two others differ at one question each (39 and 53), where we followed the booklet. Question 35 was only partly visible; it is the one Set F question left, and all three keys agree on its letter.',
      'एक प्रकाशित कुंजी में यही 80 उत्तर हैं। दो अन्य एक-एक प्रश्न (39 और 53) पर अलग हैं, जहाँ हमने पुस्तिका को माना। प्रश्न 35 आंशिक रूप से ही दिखा; सेट F का केवल वही प्रश्न बचा था और तीनों कुंजियाँ उसके उत्तर पर सहमत हैं।'] },
  { set: 'C', language: EN, code: 'CS276D ENGL – C', order: [
    3, 4, 1, 2, 7, 8, 5, 6, 11, 12, 9, 10, 13, 14, 15, 16, 19, 20, 17, 18,
    29, 31, 26, 32, 27, 34, 22, 30, 21, 33, 23, 24, 25, 28, 35, 39, 38, 37, 40, 36,
    47, 50, 49, 51, 48, 53, 54, 52, 56, 60, 55, 59, 41, 57, 42, 43, 58, 45, 46, 44,
    71, 72, 73, 74, 75, 61, 62, 63, 64, 65, 76, 77, 78, 79, 80, 66, 67, 68, 69, 70,
  ],
    check: ['One published key has the same 80 letters. Another differs only at question 55, where the calculation gives (C). We also compared all four options of every question with Set F.',
      'एक प्रकाशित कुंजी में यही 80 उत्तर हैं। दूसरी केवल प्रश्न 55 पर अलग है, जहाँ गणना से (C) आता है। हमने हर प्रश्न के चारों विकल्प भी सेट F से मिलाए।'] },
  { set: 'D', language: MR, code: 'CS276D MRTH – D', order: [
    1, 2, 3, 4, 6, 7, 8, 5, 9, 10, 11, 12, 14, 13, 16, 15, 17, 18, 19, 20,
    26, 24, 30, 27, 31, 29, 21, 25, 34, 32, 22, 33, 35, 23, 28, 38, 40, 39, 36, 37,
    53, 49, 50, 47, 51, 48, 60, 54, 55, 52, 56, 41, 43, 42, 57, 58, 59, 45, 44, 46,
    61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80,
  ],
    check: ['Two published keys have the same 80 letters. A third differs at questions 54 and 66: the calculation and the passage give (C) for both.',
      'दो प्रकाशित कुंजियों में यही 80 उत्तर हैं। तीसरी प्रश्न 54 और 66 पर अलग है: गणना और अनुच्छेद से दोनों का उत्तर (C) है।'] },
  { set: 'E', language: EN, code: 'CS276D ENGL – E', sameAs: 'A', order: [
    2, 3, 4, 1, 8, 5, 6, 7, 12, 9, 10, 11, 14, 13, 16, 15, 20, 17, 18, 19,
    32, 30, 31, 34, 33, 23, 24, 21, 22, 28, 29, 25, 26, 35, 27, 37, 36, 40, 38, 39,
    49, 47, 48, 53, 50, 51, 52, 55, 54, 56, 60, 57, 58, 59, 43, 41, 42, 46, 44, 45,
    66, 67, 68, 69, 70, 76, 77, 78, 79, 80, 61, 62, 63, 64, 65, 71, 72, 73, 74, 75,
  ],
    check: ['All 80 questions are in the same order as in Set A, so both sets have the same key.',
      'सभी 80 प्रश्न सेट A के ही क्रम में हैं, इसलिए दोनों सेटों की कुंजी एक ही है।'] },
  { set: 'F', language: HI, code: 'CS276D HIND – F', order: Array.from({ length: 80 }, (_, i) => i + 1),
    check: ['We solved every Set F question ourselves and checked all 80 answers twice. The other sets’ answers come from this key.',
      'हमने सेट F का हर प्रश्न स्वयं हल किया और सभी 80 उत्तर दो बार जाँचे। बाकी सेटों के उत्तर इसी कुंजी से लिए गए हैं।'] },
  { set: 'G', language: HI, code: 'CS276D HIND – G', order: [
    4, 1, 2, 3, 7, 8, 5, 6, 10, 11, 12, 9, 14, 13, 15, 16, 18, 19, 20, 17,
    33, 34, 30, 31, 32, 28, 26, 35, 29, 25, 21, 27, 23, 24, 22, 38, 39, 36, 37, 40,
    50, 51, 52, 53, 47, 48, 49, 42, 43, 41, 44, 46, 45, 58, 59, 60, 57, 56, 55, 54,
    76, 77, 78, 79, 80, 71, 72, 73, 74, 75, 66, 67, 68, 69, 70, 61, 62, 63, 64, 65,
  ],
    check: ['We found no other key for Set G to compare with.', 'मिलान के लिए हमें सेट G की कोई दूसरी कुंजी नहीं मिली।'] },
  { set: 'H', language: HI, code: 'CS276D HIND – H', order: [
    3, 4, 1, 2, 6, 7, 8, 5, 11, 12, 9, 10, 14, 13, 16, 15, 19, 20, 17, 18,
    24, 21, 22, 23, 29, 25, 35, 27, 28, 34, 33, 30, 31, 32, 26, 38, 39, 37, 36, 40,
    45, 46, 44, 41, 42, 43, 57, 58, 59, 60, 54, 56, 55, 51, 52, 53, 50, 47, 48, 49,
    71, 72, 73, 74, 75, 61, 62, 63, 64, 65, 76, 77, 78, 79, 80, 66, 67, 68, 69, 70,
  ],
    check: ['We found no other key for Set H to compare with.', 'मिलान के लिए हमें सेट H की कोई दूसरी कुंजी नहीं मिली।'] },
  { set: 'I', language: HI, code: 'CS276D HIND (I)', sameAs: 'A', order: [
    2, 3, 4, 1, 8, 5, 6, 7, 12, 9, 10, 11, 14, 13, 16, 15, 20, 17, 18, 19,
    32, 30, 31, 34, 33, 23, 24, 21, 22, 28, 29, 25, 26, 35, 27, 37, 36, 40, 38, 39,
    49, 47, 48, 53, 50, 51, 52, 55, 54, 56, 60, 57, 58, 59, 43, 41, 42, 46, 44, 45,
    66, 67, 68, 69, 70, 76, 77, 78, 79, 80, 61, 62, 63, 64, 65, 71, 72, 73, 74, 75,
  ],
    check: ['All 80 questions are in the same order as in Set A, so both sets have the same key. One published Set I key differs only at question 4, where the calculation gives (B).',
      'सभी 80 प्रश्न सेट A के ही क्रम में हैं, इसलिए दोनों सेटों की कुंजी एक ही है। सेट I की एक प्रकाशित कुंजी केवल प्रश्न 4 पर अलग है, जहाँ गणना से (B) आता है।'] },
  { set: 'J', language: EN, code: 'CS276D ENGL (J)', order: [
    3, 4, 1, 2, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
    27, 37, 36, 40, 38, 39, 32, 30, 31, 34, 33, 23, 24, 21, 22, 28, 29, 25, 26, 35,
    43, 41, 42, 46, 44, 45, 49, 47, 48, 53, 50, 51, 52, 55, 54, 56, 60, 57, 58, 59,
    71, 72, 73, 74, 75, 66, 67, 68, 69, 70, 76, 77, 78, 79, 80, 61, 62, 63, 64, 65,
  ],
    check: ['We found no other key for Set J to compare with. In this set the EVS passage questions are 22–26.',
      'मिलान के लिए हमें सेट J की कोई दूसरी कुंजी नहीं मिली। इस सेट में पर्यावरण के अनुच्छेद वाले प्रश्न 22–26 हैं।'] },
];

// Set F's text numbers its passages and quotes Hindi words; these wordings fit every set and language.
const ASKS = {
  61: ['Passage on the Great Pyramid of Giza: the Great Pyramid is ___.', 'गीज़ा के महान् पिरामिड का अनुच्छेद: महान् पिरामिड ___ है।'],
  62: ['The meaning of “scorching” (“झुलसा देने वाला”).', '“झुलसा देने वाला” (scorching) का अर्थ।'],
  66: ['Passage on cleanliness: what is essential for staying healthy?', 'स्वच्छता का अनुच्छेद: स्वस्थ रहने के लिए क्या अनिवार्य है?'],
  68: ['The opposite of “fatal” (“घातक”).', '“घातक” (fatal) शब्द का विलोम।'],
  71: ['Passage on Shivaji: Shivaji was ___.', 'शिवाजी का अनुच्छेद: शिवाजी ___ थे।'],
  76: ['Passage on monkeys: monkeys are very interesting because ___.', 'बंदरों का अनुच्छेद: बंदर बहुत दिलचस्प होते हैं क्योंकि ___।'],
  78: ['The opposite of “behave” (“व्यवहार”).', '“व्यवहार” (behave) शब्द का विलोम।'],
};
// The answers to the two opposites, for booklets in any language.
const WHYS = {
  62: ['“Scorching” (“झुलसा देने वाला”) means hot enough to burn: very hot.', '“झुलसा देने वाला” (scorching) यानी इतना गर्म कि झुलसा दे: बहुत गर्म।'],
  68: ['“Fatal” (“घातक”) means deadly or dangerous, so its opposite is “safe” (“सुरक्षित”).', '“घातक” (fatal) का अर्थ है जानलेवा या खतरनाक, इसलिए विलोम “सुरक्षित” (safe) है।'],
  78: ['“Behave” (“व्यवहार”) and “misbehave” (“दुर्व्यवहार”) are opposites.', '“व्यवहार” (behave) का विलोम “दुर्व्यवहार” (misbehave) है।'],
};
const ANSWERS = { 68: ['safe (सुरक्षित)', 'सुरक्षित (safe)'], 78: ['misbehave (दुर्व्यवहार)', 'दुर्व्यवहार (misbehave)'] };

// What each part asked, as Set F question numbers; the page turns them into the chosen set's numbers.
const r = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const ANALYSIS = {
  mat: [
    [['Missing number or letters in a grid', 'जाल में लुप्त संख्या या अक्षर'], r(1, 4)],
    [['Figure series', 'आकृति श्रृंखला'], r(5, 8)],
    [['Figure completion', 'आकृति पूर्ति'], r(9, 12)],
    [['Mirror and water images', 'दर्पण और जल प्रतिबिंब'], r(13, 16)],
    [['Embedded figures', 'अंतर्निहित (छिपी) आकृतियाँ'], r(17, 20)],
  ],
  evs: [
    [['General knowledge: water, energy, rivers, festivals, crafts, road safety and waste', 'सामान्य ज्ञान: जल, ऊर्जा, नदियाँ, त्योहार, हस्तकला, सड़क सुरक्षा और कचरा'], r(21, 35)],
    [['Passage on “Vasudhaiva Kutumbakam” (the world is one family)', '“वसुधैव कुटुम्बकम्” (पूरा विश्व एक परिवार) पर अनुच्छेद'], r(36, 40)],
  ],
  arith: [
    [['Fractions and simplifying', 'भिन्न और सरलीकरण'], [42, 43, 53, 57]],
    [['Time and the clock', 'समय और घड़ी'], [44, 47, 48, 58]],
    [['Perimeter and area', 'परिमाप और क्षेत्रफल'], [41, 50, 54]],
    [['Word problems with large multiplications', 'बड़ी संख्याओं के गुणा वाले इबारती प्रश्न'], [45, 52]],
    [['Multiples and factors', 'गुणज और गुणनखंड'], [46, 60]],
    [['Angles', 'कोण'], [49]],
    [['Putting numbers in order', 'संख्याओं का क्रम'], [51]],
    [['Bar graph', 'दंड आलेख'], [55]],
    [['Making numbers from digits', 'अंकों से संख्या बनाना'], [56]],
    [['Millilitres and litres', 'मिलीलीटर और लीटर'], [59]],
  ],
  lang: [
    [['Passage on the Great Pyramid of Giza', 'गीज़ा के महान् पिरामिड का अनुच्छेद'], r(61, 65)],
    [['Passage on cleanliness and health', 'स्वच्छता और स्वास्थ्य का अनुच्छेद'], r(66, 70)],
    [['Passage on Shivaji', 'शिवाजी का अनुच्छेद'], r(71, 75)],
    [['Passage on monkeys', 'बंदरों का अनुच्छेद'], r(76, 80)],
  ],
};

const bi = ([en, hi]) => ({ en, hi });
const biMap = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, bi(v)]));
const sets = SETS.map((s) => ({
  set: s.set, language: s.language, code: s.code, sameAs: s.sameAs ?? null,
  pending: s.order.filter((n) => n === 0).length, check: bi(s.check), order: s.order,
}));

const content = {
  path: HUB,
  exam: SET_F.exam,
  cycle: SET_F.cycle,
  publishedOn: PUBLISHED_ON, verifiedOn: VERIFIED_ON, updatedAt: UPDATED_AT,
  // People search for "navodaya answer key" far more than "jnvst answer key" (Ubersuggest, India, 29 Nov 2026), with
  // either year: 2026 is when the test was held and 2027 is the admission year.
  title: 'Navodaya Answer Key 2027 Class 6: Sets A–J (28 Nov 2026)',
  description: 'Unofficial JNVST 2027 answer key for the Navodaya Class 6 test of 28 Nov 2026: all 80 answers for sets A to J, solutions, marks calculator and PDF.',
  heading: { en: 'Navodaya (JNVST) answer key 2027: Class 6, sets A to J (28 November 2026)', hi: 'नवोदय (JNVST) उत्तर-कुंजी (आंसर की) 2027: कक्षा 6, सेट A से J (28 नवंबर 2026)' },
  intro: {
    en: 'Answers to the Navodaya Class 6 test held on 28 November 2026, with explanations in Hindi and English, in your booklet’s own question order. Every set has all 80 answers. These keys are unofficial: SchoolDhundo prepared them, not NVS.',
    hi: '28 नवंबर 2026 को हुई नवोदय कक्षा 6 परीक्षा के उत्तर, हिंदी और अंग्रेज़ी व्याख्या के साथ, आपकी पुस्तिका के प्रश्न-क्रम में। हर सेट के सभी 80 उत्तर दिए गए हैं। ये कुंजियाँ अनौपचारिक हैं: इन्हें SchoolDhundo ने तैयार किया है, NVS ने नहीं।',
  },
  facts: [
    ...SET_F.facts.filter((f) => ['Exam', 'Held on', 'Session', 'Questions', 'Marks', 'Time'].includes(f.label.en)),
    { label: { en: 'Booklet sets', hi: 'पुस्तिका के सेट' }, value: { en: 'A to J, with all 80 answers for each', hi: 'A से J, हर सेट के सभी 80 उत्तर' } },
    { label: { en: 'These keys', hi: 'ये कुंजियाँ' }, value: { en: 'Unofficial, prepared by SchoolDhundo; not from NVS', hi: 'अनौपचारिक, SchoolDhundo द्वारा तैयार; NVS की नहीं' } },
  ],
  matchNote: {
    en: 'We read each set in one language. Before you use a key, check that questions 1, 21, 41 and 61 match your booklet, especially if yours is in another language.',
    hi: 'हमने हर सेट एक ही भाषा में पढ़ा है। कुंजी का उपयोग करने से पहले देख लें कि प्रश्न 1, 21, 41 और 61 आपकी पुस्तिका से मेल खाते हैं, खासकर यदि आपकी पुस्तिका दूसरी भाषा में है।',
  },
  method: {
    en: 'We read publicly posted copies of each booklet, checked the printed set code, and matched each question with the 80 questions of Set F, whose answers we had already worked out and checked twice. The questions are the same in every set we read; only their order changes. Wherever the options were visible, they were in the same order as in Set F; for Sets A and C we compared the options of all 80 questions.',
    hi: 'हमने हर पुस्तिका की सार्वजनिक रूप से डाली गई प्रति पढ़ी, उस पर छपा सेट कोड देखा और हर प्रश्न को सेट F के 80 प्रश्नों से मिलाया, जिनके उत्तर हम पहले ही हल करके दो बार जाँच चुके थे। हमारे पढ़े हर सेट में प्रश्न वही हैं, केवल उनका क्रम अलग है। जहाँ भी विकल्प दिखे, वे सेट F के ही क्रम में थे; सेट A और C में हमने सभी 80 प्रश्नों के विकल्प मिलाए।',
  },
  paperNote: {
    en: 'Each question is described in our own words. We do not print the booklet’s text, its four options or its figures, because NVS owns the paper and we do not have its permission. NVS puts past papers on its portal; the 2027 paper was not there on 29 November 2026.',
    hi: 'हर प्रश्न हमारे अपने शब्दों में है। हम पुस्तिका का मूल पाठ, चारों विकल्प या आकृतियाँ नहीं छापते, क्योंकि प्रश्न-पत्र NVS का है और हमारे पास उसकी अनुमति नहीं है। NVS पिछले प्रश्न-पत्र अपने पोर्टल पर डालता है; 29 नवंबर 2026 तक 2027 का प्रश्न-पत्र वहाँ नहीं था।',
  },
  asks: biMap(ASKS),
  answers: biMap(ANSWERS),
  whys: biMap(WHYS),
  analysis: Object.entries(ANALYSIS).map(([id, topics]) => ({ id, topics: topics.map(([name, questions]) => ({ name: bi(name), questions })) })),
  official: [
    { label: { en: 'Official answer key', hi: 'आधिकारिक उत्तर-कुंजी' },
      value: { en: 'Not on the NVS admission portal when we checked on 29 November 2026. If NVS publishes one, we will link it here and compare every set with it.',
        hi: '29 नवंबर 2026 को जाँचने पर NVS के प्रवेश पोर्टल पर नहीं थी। यदि NVS कुंजी प्रकाशित करता है, तो हम उसका लिंक यहाँ देंगे और हर सेट का उससे मिलान करेंगे।' } },
    { label: { en: 'Question paper', hi: 'प्रश्न-पत्र' },
      value: { en: 'NVS puts past papers on its admission portal. The 2026 paper is there; the 2027 paper was not on 29 November 2026. We will link it when NVS posts it.',
        hi: 'NVS पिछले प्रश्न-पत्र अपने प्रवेश पोर्टल पर डालता है। 2026 का प्रश्न-पत्र वहाँ है; 29 नवंबर 2026 तक 2027 का नहीं था। NVS के डालते ही हम उसका लिंक देंगे।' } },
    SET_F.official.find((o) => o.label.en === 'Result'),
  ],
  faq: [
    [['Which test are these answers for?', 'ये उत्तर किस परीक्षा के हैं?'],
      ['The Jawahar Navodaya Vidyalaya Selection Test (JNVST) 2027 for admission to Class 6 in 2027–28. Children in Class 5 took it on 28 November 2026. It had 80 questions for 100 marks.',
        'सत्र 2027–28 में कक्षा 6 में प्रवेश की जवाहर नवोदय विद्यालय चयन परीक्षा (JNVST) 2027 के। कक्षा 5 के बच्चों ने यह परीक्षा 28 नवंबर 2026 को दी। इसमें 100 अंकों के 80 प्रश्न थे।']],
    [['Is this the 2026 or the 2027 answer key?', 'यह 2026 की उत्तर-कुंजी है या 2027 की?'],
      ['It is for JNVST 2027. The test was held in 2026, on 28 November, for admission in 2027–28, so people use both years. Answer keys for JNVST 2026 are for the earlier tests, for admission in 2026–27.',
        'यह JNVST 2027 की है। परीक्षा 28 नवंबर 2026 को हुई, पर प्रवेश सत्र 2027–28 में होगा, इसलिए लोग दोनों साल लिखते हैं। JNVST 2026 की उत्तर-कुंजियाँ इससे पहले की परीक्षाओं की हैं, जो सत्र 2026–27 में प्रवेश के लिए हुई थीं।']],
    [['Which booklet sets are covered?', 'कौन-कौन से सेट शामिल हैं?'],
      ['Sets A, B, C, D, E, F, G, H, I and J, with all 80 answers for each. These are the sets we have read so far; there may be others.',
        'सेट A, B, C, D, E, F, G, H, I और J, हर सेट के सभी 80 उत्तरों के साथ। हमने अब तक यही सेट पढ़े हैं; इनके अलावा भी सेट हो सकते हैं।']],
    [['How do I find my booklet set?', 'अपनी पुस्तिका का सेट कैसे पता करें?'],
      ['Look for the single letter in the box on the cover of the question booklet. It is also printed on inside pages.',
        'प्रश्न-पुस्तिका के आवरण पर बने खाने में एक अक्षर देखें। यह अंदर के पृष्ठों पर भी छपा होता है।']],
    [['Are the questions the same in every set?', 'क्या हर सेट में प्रश्न एक जैसे हैं?'],
      ['Yes, in every booklet we read, but usually in a different order, so use only your own set’s key. Sets A, E and I are the exception: all three have the same order.',
        'हाँ, हमारी पढ़ी हर पुस्तिका में प्रश्न वही हैं, पर आम तौर पर क्रम अलग है, इसलिए केवल अपने सेट की कुंजी देखें। सेट A, E और I अपवाद हैं: इन तीनों का क्रम एक ही है।']],
    [['Are these official NVS answer keys?', 'क्या ये NVS की आधिकारिक उत्तर-कुंजियाँ हैं?'],
      ['No. They are unofficial and prepared by SchoolDhundo. There was no 2027 answer key on the NVS admission portal when we checked on 29 November 2026.',
        'नहीं। ये अनौपचारिक हैं और SchoolDhundo ने तैयार की हैं। 29 नवंबर 2026 को जाँचने पर NVS के प्रवेश पोर्टल पर 2027 की कोई उत्तर-कुंजी नहीं थी।']],
    [['Can I see the question paper with all four options?', 'क्या चारों विकल्पों वाला प्रश्न-पत्र देख सकते हैं?'],
      ['Not here. NVS owns the paper, so we describe each question in our own words and give the correct option. We will link the paper if NVS posts it.',
        'यहाँ नहीं। प्रश्न-पत्र NVS का है, इसलिए हम हर प्रश्न अपने शब्दों में बताते हैं और सही विकल्प देते हैं। NVS के डालने पर हम उसका लिंक देंगे।']],
    [['How can I calculate my expected marks?', 'अपने संभावित अंक कैसे निकालूँ?'],
      ['Choose your set, then use the calculator on this page. Each answer that matches the key counts 1.25 marks, and nothing is taken off for a wrong one. Your choices stay in your browser.',
        'अपना सेट चुनिए, फिर इस पेज का कैलकुलेटर उपयोग कीजिए। कुंजी से मिलने वाले हर उत्तर पर 1.25 अंक जुड़ते हैं और गलत उत्तर पर कोई कटौती नहीं होती। आपके चुनाव आपके ब्राउज़र में ही रहते हैं।']],
  ].map(([q, a]) => ({ q: bi(q), a: bi(a) }))
    .concat(SET_F.faq.filter((f) => /^What are the qualifying marks|^When will the JNVST 2027 result/.test(f.q.en))),
  changes: [],
  share: {
    en: 'JNVST 2027 Class 6 answer key (28 Nov 2026), sets A to J: answers explained in Hindi and English, a marks calculator and a free PDF:',
    hi: 'नवोदय (JNVST) 2027 कक्षा 6 उत्तर-कुंजी (28 नवंबर 2026), सेट A से J: हिंदी-अंग्रेज़ी में हल, अंक कैलकुलेटर और निःशुल्क PDF:',
  },
  sources: SET_F.sources.slice(0, 2),
  sets,
};

// ── Checks: nothing is written unless every set is consistent ────────────────────────────────────────────────────
const problems = [];
if (new Date(UPDATED_AT) > new Date()) problems.push('UPDATED_AT is in the future');
const fit = (what, title, description) => {
  if (title.length > TITLE_MAX) problems.push(`${what}: title is ${title.length} characters`);
  if (description.length > DESCRIPTION_MAX) problems.push(`${what}: description is ${description.length} characters`);
};
fit('hub', content.title, content.description);
const sectionOf = (n) => SET_F.questions[n - 1].section;
for (const s of sets) {
  const seen = s.order.filter(Boolean);
  if (s.order.length !== 80) problems.push(`set ${s.set}: ${s.order.length} questions`);
  if (new Set(seen).size !== seen.length) problems.push(`set ${s.set}: a question is repeated`);
  if (seen.some((n) => !Number.isInteger(n) || n < 1 || n > 80)) problems.push(`set ${s.set}: a question number is out of range`);
  // Questions move only inside their own part of 20.
  s.order.forEach((n, i) => { if (n && sectionOf(n) !== sectionOf(i + 1)) problems.push(`set ${s.set}: question ${i + 1} is from another part`); });
  // The five questions of a language passage stay together and in order.
  for (let i = 60; i < 80; i += 5) {
    const block = s.order.slice(i, i + 5);
    if (block.every(Boolean) && (block[0] % 5 !== 1 || block.some((n, k) => n !== block[0] + k))) problems.push(`set ${s.set}: the passage at question ${i + 1} is broken up`);
  }
  const twin = sets.find((x) => x.set < s.set && x.order.join() === s.order.join());
  if ((twin?.set ?? null) !== s.sameAs) problems.push(`set ${s.set}: sameAs is ${s.sameAs}, but its order matches ${twin?.set ?? 'no other set'}`);
}
const complete = sets.filter((s) => !s.pending).map((s) => s.set).join('');
if (complete !== 'ABCDEFGHIJ') problems.push(`the complete sets are ${complete}: update the text`);
for (const q of SET_F.questions) {
  const asks = content.asks[q.n] ?? q.asks;
  const why = content.whys[q.n] ?? q.why;
  if (/question \d|passage \d|set f/i.test(why.en) || /प्रश्न \d|अनुच्छेद \d|सेट F/.test(why.hi)) problems.push(`Set F question ${q.n}: its explanation fits only Set F`);
  if (/passage \d|booklet|set f/i.test(asks.en) || /अनुच्छेद \d|सेट F/.test(asks.hi)) problems.push(`Set F question ${q.n}: its wording fits only Set F`);
}
// Every question is in exactly one topic, in its own part.
for (const part of SET_F.sections) {
  const listed = (content.analysis.find((a) => a.id === part.id)?.topics ?? []).flatMap((t) => t.questions).sort((a, b) => a - b);
  if (listed.join() !== r(part.first, part.last).join()) problems.push(`the topics for ${part.id} do not cover each question once`);
}
if (content.faq.length !== 10) problems.push(`${content.faq.length} questions in the FAQ`);
if (content.facts.length !== 8 || content.official.some((o) => !o)) problems.push('a fact or an official item is missing');
if (problems.length) {
  console.error('Not written:\n- ' + problems.join('\n- '));
  process.exit(1);
}

// Each set's order is written in four lines, one for each part of the booklet, so a change is easy to review.
const questions = SET_F.questions.map((q) => ({
  ...q, asks: content.asks[q.n] ?? q.asks, answerText: content.answers[q.n] ?? q.answerText, why: content.whys[q.n] ?? q.why,
}));
const pdf = buildSetsPdf(content, SET_F, questions);
const json = JSON.stringify({ ...content, pdf }, null, 2).replace(/"order": \[([\s\d,]+)\]/g, (_, list) => {
  const n = list.split(',').map((x) => x.trim());
  return `"order": [\n${[0, 20, 40, 60].map((i) => '        ' + n.slice(i, i + 20).join(', ')).join(',\n')}\n      ]`;
}) + '\n';
for (const out of OUT) fs.writeFileSync(path.join(ROOT, out), json);
for (const s of sets) {
  const key = s.order.map((n) => (n ? SET_F.questions[n - 1].answer : '?')).join('');
  console.log(`Set ${s.set}: ${key}${s.pending ? `  (${s.pending} pending)` : ''}${s.sameAs ? `  (= ${s.sameAs})` : ''}`);
}
console.log(`wrote ${OUT.join(' and ')} (${json.length} characters); title ${content.title.length}, description ${content.description.length}`);
console.log(`wrote frontend/public${pdf.path}: ${pdf.pages} pages, ${pdf.kb} KB`);
if (process.argv.includes('--share-image')) {
  const img = buildSetsShareImage(SET_F);
  console.log(`wrote frontend/public${img.path}: ${img.kb} KB`);
}
