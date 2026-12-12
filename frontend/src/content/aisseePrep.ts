/**
 * AISSEE Class VI and Class IX preparation content, in English and Hindi, for the shared preparation page. The exam pattern and the
 * syllabus are NOT copied here: the page reads them from the existing AISSEE exam data (exams.json → /api/v1/exams/aissee),
 * so the guide stays the single source of truth. Practice topics below are the topic names of the questions in the
 * bank (tools/practice/aissee), each a part of a syllabus line.
 */
import type { ExamDetail } from '../types/api';
import type { Bi, PatternRow, PrepConfig, PrepSection, PrepTexts, RoadmapStage } from './examPrep';
import { T as JT } from './jnvstPrep';

const LEVEL = 'Class V–VI';
const BULLETIN = 'https://cdnbbsr.s3waas.gov.in/s388a839f2f6f1427879fc33ee4acf4f66/uploads/2026/11/202611031403322790.pdf';
const tp = (topic: string, en: string, hi: string, lang?: 'en' | 'hi') => ({ topic, label: { en, hi }, ...(lang ? { lang } : {}) });
const session = (q: Record<string, string>) => `/exams/practice/session?${new URLSearchParams({ exam: 'aissee', level: LEVEL, ...q })}`;

const SECTIONS: PrepSection[] = [
  {
    key: 'language', section: 'Language (English)', syllabusArea: 'Class VI Language', icon: 'book', tone: 'from-accent-600 to-accent-400',
    variants: [{ section: 'Language (English)', label: { en: 'English', hi: 'अंग्रेज़ी' } }, { section: 'Language (Hindi)', label: { en: 'Hindi', hi: 'हिंदी' } }],
    name: { en: 'Language', hi: 'भाषा' }, questions: 25, marks: 50,
    about: { en: 'Answered in the medium you choose. A passage plus grammar and vocabulary, in English or in Hindi.', hi: 'आपके चुने माध्यम में। एक गद्यांश तथा व्याकरण और शब्द-ज्ञान, अंग्रेज़ी या हिंदी में।' },
    topics: [
      tp('Comprehension', 'Comprehension', 'अपठित गद्यांश', 'en'), tp('Synonyms', 'Synonyms', 'Synonyms', 'en'), tp('Antonyms', 'Antonyms', 'Antonyms', 'en'),
      tp('Idioms and phrases', 'Idioms and phrases', 'Idioms', 'en'), tp('Vocabulary', 'Vocabulary', 'Vocabulary', 'en'), tp('Parts of speech', 'Parts of speech', 'Parts of speech', 'en'),
      tp('Articles', 'Articles', 'Articles', 'en'), tp('Prepositions', 'Prepositions', 'Prepositions', 'en'), tp('Tenses', 'Tenses', 'Tenses', 'en'),
      tp('Types of sentences', 'Types of sentences', 'Types of sentences', 'en'), tp('Question tags', 'Question tags', 'Question tags', 'en'), tp('Word order', 'Word order', 'Word order', 'en'),
      tp('Spelling', 'Spelling', 'Spelling', 'en'), tp('Confusing words', 'Confusing words', 'Confusing words', 'en'), tp('Gender', 'Gender', 'Gender', 'en'),
      tp('Number', 'Singular and plural', 'Singular and plural', 'en'), tp('Collective nouns', 'Collective nouns', 'Collective nouns', 'en'), tp('Rhyming words', 'Rhyming words', 'Rhyming words', 'en'),
      tp('अपठित गद्यांश', 'Comprehension (Hindi)', 'अपठित गद्यांश', 'hi'), tp('पर्यायवाची', 'Synonyms (Hindi)', 'पर्यायवाची', 'hi'), tp('विलोम', 'Antonyms (Hindi)', 'विलोम', 'hi'),
      tp('मुहावरे', 'Idioms (Hindi)', 'मुहावरे', 'hi'), tp('शब्द-भंडार', 'Vocabulary (Hindi)', 'शब्द-भंडार', 'hi'), tp('संज्ञा', 'Nouns (Hindi)', 'संज्ञा', 'hi'),
      tp('शब्द-भेद', 'Parts of speech (Hindi)', 'शब्द-भेद', 'hi'), tp('काल', 'Tenses (Hindi)', 'काल', 'hi'), tp('वाक्य', 'Sentences (Hindi)', 'वाक्य', 'hi'),
      tp('शब्द-क्रम', 'Word order (Hindi)', 'शब्द-क्रम', 'hi'), tp('वर्तनी', 'Spelling (Hindi)', 'वर्तनी', 'hi'), tp('लिंग', 'Gender (Hindi)', 'लिंग', 'hi'),
      tp('वचन', 'Number (Hindi)', 'वचन', 'hi'), tp('भ्रामक शब्द', 'Confusing words (Hindi)', 'भ्रामक शब्द', 'hi'), tp('तुकांत शब्द', 'Rhyming words (Hindi)', 'तुकांत शब्द', 'hi'),
    ],
    tips: [
      { en: 'Choose your language medium early and practise only in it; it cannot be changed in the exam hall.', hi: 'भाषा का माध्यम पहले ही चुन लीजिए और उसी में अभ्यास कीजिए; परीक्षा भवन में इसे बदला नहीं जा सकता।' },
      { en: 'Read the passage questions first, then find each answer in the text.', hi: 'पहले गद्यांश के प्रश्न पढ़िए, फिर हर उत्तर पाठ में खोजिए।' },
    ],
  },
  {
    key: 'maths', section: 'Mathematics', syllabusArea: 'Class VI Mathematics', icon: 'chart', tone: 'from-brand-600 to-brand-400',
    name: { en: 'Mathematics', hi: 'गणित' }, questions: 50, marks: 150,
    about: { en: '3 marks a question — half of the 300 marks. Word problems on everyday situations.', hi: 'हर प्रश्न 3 अंक का — 300 में से आधे अंक। रोज़मर्रा की स्थितियों पर शाब्दिक प्रश्न।' },
    topics: [
      tp('Natural numbers', 'Natural numbers', 'प्राकृत संख्याएँ'), tp('LCM and HCF', 'LCM and HCF', 'ल.स. और म.स.'), tp('Unitary method', 'Unitary method', 'ऐकिक नियम'),
      tp('Fractions', 'Fractions', 'भिन्न'), tp('Arranging fractions', 'Arranging fractions', 'भिन्नों का क्रम'), tp('Ratio and proportion', 'Ratio and proportion', 'अनुपात और समानुपात'),
      tp('Profit and loss', 'Profit and loss', 'लाभ और हानि'), tp('Simplification', 'Simplification', 'सरलीकरण'), tp('Average', 'Average', 'औसत'),
      tp('Percentage', 'Percentage', 'प्रतिशत'), tp('Simple interest', 'Simple interest', 'साधारण ब्याज'), tp('Area and perimeter', 'Area and perimeter', 'क्षेत्रफल और परिमाप'),
      tp('Lines and angles', 'Lines and angles', 'रेखाएँ और कोण'), tp('Plane figures', 'Plane figures', 'समतल आकृतियाँ'), tp('Circle', 'Circle', 'वृत्त'),
      tp('Conversion of units', 'Conversion of units', 'इकाइयों का रूपांतरण'), tp('Roman numerals', 'Roman numerals', 'रोमन अंक'), tp('Volume of cube and cuboid', 'Volume of cube and cuboid', 'घन और घनाभ का आयतन'),
      tp('Prime and composite numbers', 'Prime and composite numbers', 'अभाज्य और भाज्य संख्याएँ'), tp('Decimals', 'Decimals', 'दशमलव'), tp('Speed and time', 'Speed and time', 'चाल और समय'),
      tp('Temperature', 'Temperature', 'तापमान'),
    ],
    tips: [
      { en: 'Learn tables to 20, squares to 25 and the formulas for area, volume, profit and simple interest.', hi: '20 तक पहाड़े, 25 तक वर्ग और क्षेत्रफल, आयतन, लाभ व साधारण ब्याज के सूत्र याद कीजिए।' },
      { en: 'Write units at every step and check the answer against the question.', hi: 'हर चरण में इकाई लिखिए और उत्तर को प्रश्न से मिलाइए।' },
    ],
  },
  {
    key: 'intelligence', section: 'Intelligence', syllabusArea: 'Class VI Intelligence', icon: 'target', tone: 'from-violet-600 to-violet-400',
    name: { en: 'Intelligence', hi: 'बुद्धिमत्ता' }, questions: 25, marks: 50,
    about: { en: 'Verbal and non-verbal reasoning: series, analogies, coding, relations and figures.', hi: 'शाब्दिक और अशाब्दिक तर्क: श्रेणी, सादृश्य, कूट, संबंध और आकृतियाँ।' },
    topics: [
      tp('Series and sequences', 'Series and sequences', 'श्रेणी और क्रम'), tp('Analogies', 'Analogies', 'सादृश्यता'), tp('Classification', 'Classification', 'वर्गीकरण'),
      tp('Patterns', 'Patterns', 'पैटर्न'), tp('Visual reasoning', 'Visual reasoning', 'दृश्य तर्क'), tp('Logical reasoning', 'Logical reasoning', 'तार्किक तर्क'),
      tp('Coding and decoding', 'Coding and decoding', 'कूट-लेखन'), tp('Mathematical operations', 'Mathematical operations', 'गणितीय संक्रियाएँ'), tp('Familial relations', 'Familial relations', 'पारिवारिक संबंध'),
    ],
    tips: [
      { en: 'Find the rule first, then test it on every term before choosing.', hi: 'पहले नियम खोजिए, फिर चुनने से पहले हर पद पर जाँचिए।' },
      { en: 'For family questions, draw a small family tree.', hi: 'पारिवारिक संबंध के प्रश्नों में छोटा-सा वंश-वृक्ष बनाइए।' },
    ],
  },
  {
    key: 'gk', section: 'General Knowledge', syllabusArea: 'Class VI General Knowledge', icon: 'globe', tone: 'from-emerald-600 to-emerald-400',
    name: { en: 'General Knowledge', hi: 'सामान्य ज्ञान' }, questions: 25, marks: 50,
    about: { en: 'India, defence, sports, the earth and everyday science, as listed in the syllabus.', hi: 'पाठ्यक्रम के अनुसार भारत, रक्षा, खेल, पृथ्वी और दैनिक विज्ञान।' },
    topics: [
      tp('National symbols', 'National symbols', 'राष्ट्रीय प्रतीक'), tp('India at a glance', 'India at a glance', 'भारत एक नज़र में'), tp('Art and culture', 'Art and culture', 'कला और संस्कृति'),
      tp('Awards', 'Awards', 'पुरस्कार'), tp('Personalities', 'Personalities', 'व्यक्तित्व'), tp('Indian defence', 'Indian defence', 'भारतीय रक्षा'),
      tp('Sports', 'Sports', 'खेल'), tp('Organisations', 'Organisations', 'संगठन'), tp('Solar system and earth', 'Solar system and earth', 'सौरमंडल और पृथ्वी'),
      tp('Mountains', 'Mountains', 'पर्वत'), tp('Water cycle', 'Water cycle', 'जल चक्र'), tp('Energy', 'Energy', 'ऊर्जा'),
      tp('Climate and natural calamities', 'Climate and natural calamities', 'जलवायु और प्राकृतिक आपदाएँ'), tp('Water in daily life', 'Water in daily life', 'दैनिक जीवन में जल'),
      tp('Digestion and food preservation', 'Digestion and food preservation', 'पाचन और भोजन संरक्षण'), tp('Farming', 'Farming', 'खेती'),
      tp('Tribal communities and forests', 'Tribal communities and forests', 'जनजातियाँ और वन'), tp('Scientific devices', 'Scientific devices', 'वैज्ञानिक उपकरण'),
      tp('Water pollution and diseases', 'Water pollution and diseases', 'जल प्रदूषण और रोग'), tp('Humans, plants and animals', 'Humans, plants and animals', 'मनुष्य, पौधे और जीव'),
    ],
    tips: [
      { en: 'Keep a GK notebook and revise it every week.', hi: 'सामान्य ज्ञान की एक कॉपी बनाइए और हर सप्ताह दोहराइए।' },
      { en: 'Learn the defence basics: academies, ranks, days and gallantry awards.', hi: 'रक्षा की मूल बातें सीखिए: अकादमियाँ, पद, दिवस और वीरता पुरस्कार।' },
    ],
  },
];

const ROADMAP: RoadmapStage[] = [
  {
    title: { en: 'Beginner: know the exam', hi: 'शुरुआत: परीक्षा को जानिए' }, weeks: { en: 'Week 1', hi: 'सप्ताह 1' },
    steps: [
      { en: 'Read the pattern, eligibility and the NTA bulletin', hi: 'पैटर्न, पात्रता और NTA बुलेटिन पढ़िए' },
      { en: 'Choose your language medium', hi: 'अपनी भाषा का माध्यम चुनिए' },
      { en: 'Take one quiz in each section to see where you stand', hi: 'अपनी स्थिति जानने के लिए हर खंड का एक क्विज़ दीजिए' },
    ],
    to: '/exams/aissee/guide', action: { en: 'Read the guide', hi: 'गाइड पढ़िए' },
  },
  {
    title: { en: 'Subject-wise preparation', hi: 'विषयवार तैयारी' }, weeks: { en: 'Weeks 2–5', hi: 'सप्ताह 2–5' },
    steps: [
      { en: 'Mathematics every day: it carries 150 of 300 marks', hi: 'गणित रोज़: 300 में से 150 अंक इसी के हैं' },
      { en: 'Alternate Intelligence, Language and GK on the other days', hi: 'बाकी दिनों बुद्धिमत्ता, भाषा और सामान्य ज्ञान बारी-बारी से' },
    ],
    to: session({ mode: 'TOPIC', section: 'Mathematics', count: '20', timer: '1' }), action: { en: 'Practise Mathematics', hi: 'गणित का अभ्यास' },
  },
  {
    title: { en: 'Topic-wise learning', hi: 'विषय-बिंदुवार अध्ययन' }, weeks: { en: 'Weeks 4–7', hi: 'सप्ताह 4–7' },
    steps: [
      { en: 'One syllabus topic at a time, easy then medium', hi: 'एक बार में पाठ्यक्रम का एक बिंदु, पहले आसान फिर मध्यम' },
      { en: 'Read the explanation for every wrong answer', hi: 'हर गलत उत्तर की व्याख्या पढ़िए' },
    ],
    to: session({ mode: 'TOPIC', section: 'Mathematics', topic: 'LCM and HCF', count: '10' }), action: { en: 'Start with LCM and HCF', hi: 'ल.स. और म.स. से शुरू करें' },
  },
  {
    title: { en: 'Daily practice', hi: 'दैनिक अभ्यास' }, weeks: { en: 'Every day', hi: 'हर दिन' },
    steps: [
      { en: 'The 10-question daily quiz, timed', hi: 'समयबद्ध 10 प्रश्नों का दैनिक क्विज़' },
      { en: '20 Intelligence questions a day', hi: 'रोज़ 20 बुद्धिमत्ता प्रश्न' },
    ],
    to: session({ mode: 'DAILY', timer: '1' }), action: { en: "Today's quiz", hi: 'आज का क्विज़' },
  },
  {
    title: { en: 'Weekly revision', hi: 'साप्ताहिक दोहराई' }, weeks: { en: 'Every Sunday', hi: 'हर रविवार' },
    steps: [
      { en: 'Retry the week\'s wrong answers', hi: 'सप्ताह के गलत उत्तर दोबारा हल कीजिए' },
      { en: 'Revise the GK notebook', hi: 'सामान्य ज्ञान की कॉपी दोहराइए' },
    ],
    to: '/exams/practice/session?mode=REVISION', action: { en: 'Revise my mistakes', hi: 'मेरी गलतियाँ दोहराएँ' },
  },
  {
    title: { en: 'Mock test preparation', hi: 'मॉक टेस्ट की तैयारी' }, weeks: { en: 'Weeks 8–11', hi: 'सप्ताह 8–11' },
    steps: [
      { en: '125 questions in 150 minutes, at the real exam time', hi: 'असली परीक्षा के समय पर 150 मिनट में 125 प्रश्न' },
      { en: 'There is no negative marking: attempt every question', hi: 'ऋणात्मक अंकन नहीं है: हर प्रश्न का उत्तर दीजिए' },
    ],
    to: '/exams/practice/aissee-class6-mock-1', action: { en: 'Start mock test 1', hi: 'मॉक टेस्ट 1 शुरू करें' },
  },
  {
    title: { en: 'Final revision', hi: 'अंतिम दोहराई' }, weeks: { en: 'Last two weeks', hi: 'अंतिम दो सप्ताह' },
    steps: [
      { en: 'Weak topics, bookmarked questions and formulas', hi: 'कमज़ोर विषय, बुकमार्क किए प्रश्न और सूत्र' },
      { en: 'Keep the admit card and documents ready; check the medical standards', hi: 'प्रवेश पत्र और दस्तावेज़ तैयार रखिए; चिकित्सा मानक देख लीजिए' },
    ],
    to: '/exams/practice/progress', action: { en: 'See my progress', hi: 'मेरी प्रगति देखें' },
  },
];

const T: PrepTexts = {
  ...JT,
  eyebrow: { en: 'AISSEE Class VI preparation', hi: 'AISSEE कक्षा 6 की तैयारी' },
  title: { en: 'AISSEE Class 6 Preparation 2027', hi: 'AISSEE कक्षा 6 की तैयारी 2027' },
  subtitle: {
    en: 'Free practice for the All India Sainik Schools Entrance Examination: original questions in English and Hindi, full mock tests in the Class VI pattern, and a study plan.',
    hi: 'अखिल भारतीय सैनिक स्कूल प्रवेश परीक्षा की मुफ़्त तैयारी: अंग्रेज़ी और हिंदी में मौलिक प्रश्न, कक्षा 6 के पैटर्न में पूर्ण मॉक टेस्ट और अध्ययन योजना।',
  },
  examIn: { en: 'Entrance exam (AISSEE 2027)', hi: 'प्रवेश परीक्षा (AISSEE 2027)' },
  pattern: { en: 'Class VI exam pattern', hi: 'कक्षा 6 का परीक्षा पैटर्न' },
  patternNote: {
    en: 'One OMR paper. Mathematics carries 3 marks a question and the other sections 2 marks each; no marks are deducted for wrong answers. The question paper is bilingual, and the language section is answered in the medium you choose.',
    hi: 'एक OMR प्रश्न-पत्र। गणित के हर प्रश्न पर 3 अंक और बाकी खंडों में 2-2 अंक; गलत उत्तर पर अंक नहीं कटते। प्रश्न-पत्र द्विभाषी है और भाषा खंड आपके चुने माध्यम में होता है।',
  },
  mocksHelp: {
    en: '125 questions, 300 marks, 150 minutes, in the order of the pattern above. The title of each mock says whether its language section is in English or in Hindi (the mocks alternate); the other sections can be read in either language at any time.',
    hi: '125 प्रश्न, 300 अंक, 150 मिनट, ऊपर दिए पैटर्न के क्रम में। हर मॉक के शीर्षक में लिखा है कि उसका भाषा खंड अंग्रेज़ी में है या हिंदी में (मॉक बारी-बारी से हैं); बाकी खंड कभी भी किसी भी भाषा में पढ़े जा सकते हैं।',
  },
  roadmapHelp: { en: 'A plan for about twelve weeks. Start wherever you are; the stages can overlap.', hi: 'लगभग बारह सप्ताह की योजना। जहाँ हैं वहीं से शुरू कीजिए; चरण साथ-साथ चल सकते हैं।' },
  progress: { en: 'Your AISSEE progress', hi: 'आपकी AISSEE प्रगति' },
  progressEmpty: {
    en: 'No AISSEE Class VI practice on this device yet. Your scores, section accuracy, syllabus covered and a suggestion for what to practise next will appear here after your first quiz.',
    hi: 'इस डिवाइस पर अभी कोई AISSEE कक्षा 6 अभ्यास नहीं। पहले क्विज़ के बाद आपके अंक, खंडवार सटीकता, पढ़ा गया पाठ्यक्रम और अगले अभ्यास का सुझाव यहाँ दिखेगा।',
  },
  originality: {
    en: 'All practice questions on this page are written by SchoolDhundo in the style of the AISSEE Class VI paper. They are not official or previous-year questions, and practice scores do not predict selection. Official papers and answer keys are linked from the AISSEE guide, never copied.',
    hi: 'इस पृष्ठ के सभी अभ्यास प्रश्न SchoolDhundo ने AISSEE कक्षा 6 के प्रश्न-पत्र की शैली में लिखे हैं। ये आधिकारिक या पिछले वर्षों के प्रश्न नहीं हैं, और अभ्यास के अंक चयन का अनुमान नहीं हैं। आधिकारिक प्रश्न-पत्र और उत्तर कुंजियाँ AISSEE गाइड में लिंक हैं, नकल नहीं की गईं।',
  },
  guide: { en: 'Eligibility, dates and answer keys', hi: 'पात्रता, तिथियाँ और उत्तर कुंजियाँ' },
  noDates: { en: 'NTA has not announced the AISSEE 2027 dates yet; last year\'s dates are in the guide.', hi: 'NTA ने अभी AISSEE 2027 की तिथियाँ घोषित नहीं की हैं; पिछले वर्ष की तिथियाँ गाइड में हैं।' },
  syllabus: { en: 'Syllabus', hi: 'पाठ्यक्रम' },
  coverage: { en: 'Practice topics tried', hi: 'अभ्यास किए गए विषय' },
};

const NAME_HI: Record<string, string> = {
  Language: 'भाषा', Mathematics: 'गणित', Intelligence: 'बुद्धिमत्ता', 'General Knowledge': 'सामान्य ज्ञान', English: 'अंग्रेज़ी',
  'General Science': 'सामान्य विज्ञान', 'Social Science': 'सामाजिक विज्ञान',
};

/** A class's pattern exactly as stored for the AISSEE guide (the entry whose title starts "Class VI " or "Class IX "). */
function patternTable(cls: 'VI' | 'IX', lang: 'en' | 'hi', detail: ExamDetail | null) {
  const p = detail?.content.pattern.find((x) => x.title.startsWith(`Class ${cls} `));
  const rows: PatternRow[] = (p?.sections ?? []).map((s, i) => ({
    label: `${i + 1}. ${lang === 'hi' ? NAME_HI[s.name] ?? s.name : s.name}`, questions: s.questions ?? '–', marks: s.marks ?? '–', minutes: s.duration ?? '–',
  }));
  const minutes = p?.title.match(/(\d+)\s*minutes/)?.[1];
  return {
    rows,
    total: {
      questions: p ? p.sections.reduce((n, s) => n + (s.questions ?? 0), 0) : '–',
      marks: p ? p.sections.reduce((n, s) => n + (s.marks ?? 0), 0) : '–',
      minutes: minutes ? `${minutes} min` : '–',
    },
  };
}

export const AISSEE_PREP: PrepConfig = {
  exam: 'aissee',
  level: LEVEL,
  setPrefix: 'aissee-class6-',
  coverage: true,
  docTitle: 'AISSEE 2027 Sainik School Mock Test: Class 6 and 9, Free',
  breadcrumb: 'AISSEE',
  firstMock: 'aissee-class6-mock-1',
  T,
  sections: SECTIONS,
  roadmap: ROADMAP,
  heroStats: [[125, JT.questions], [300, JT.marks], ['150 min', JT.minutes]],
  setCounts: true,
  examDateFallback: { en: 'Not announced yet', hi: 'अभी घोषित नहीं' },
  mockLine: (m, t) => `${m.questionCount} ${t(JT.questions)} · ${m.durationMinutes} min · 300 ${t(JT.marks)}`,
  links: [
    ['https://exams.nta.nic.in/sainik-school-society/', { en: 'NTA AISSEE page', hi: 'NTA का AISSEE पृष्ठ' }],
    [BULLETIN, { en: 'AISSEE-2027 information bulletin (PDF)', hi: 'AISSEE-2027 सूचना बुलेटिन (PDF)' }],
    ['https://nta.ac.in/', { en: 'National Testing Agency', hi: 'राष्ट्रीय परीक्षा एजेंसी (NTA)' }],
  ],
  findSchools: { to: '/schools?network=SAINIK_SCHOOL', label: { en: 'Find Sainik Schools near you', hi: 'अपने पास के सैनिक स्कूल खोजें' } },
  pattern: {
    year: { en: 'Class VI, from the NTA AISSEE-2027 information bulletin', hi: 'कक्षा 6, NTA के AISSEE-2027 सूचना बुलेटिन से' },
    sourceLabel: 'NTA AISSEE-2027 information bulletin',
    sourceUrl: BULLETIN,
    checked: (detail) => detail?.exam.lastVerifiedOn ?? '2026-11-25',
    table: (lang, detail) => patternTable('VI', lang, detail),
  },
};

// ---- Class IX (English only; topics from Appendix III of the AISSEE-2027 bulletin, tools/practice/aissee/build9.mjs) ----
const LEVEL_9 = 'Class VIII';
const CHECKED_9 = '2026-12-05';
const ch = (topic: string) => ({ topic, label: { en: topic, hi: topic } });
const session9 = (q: Record<string, string>) => `/exams/practice/session?${new URLSearchParams({ exam: 'aissee', level: LEVEL_9, ...q })}`;

const SECTIONS_9: PrepSection[] = [
  {
    key: 'maths', section: 'Mathematics', icon: 'chart', tone: 'from-brand-600 to-brand-400',
    name: { en: 'Mathematics', hi: 'गणित' }, questions: 50, marks: 200,
    about: { en: '4 marks a question — half of the 400 marks. NCERT Class VIII level; every answer is worked out.', hi: 'हर प्रश्न 4 अंक का — 400 में से आधे अंक। NCERT कक्षा 8 का स्तर; हर उत्तर हल करके समझाया गया है।' },
    topics: ['Rational Numbers', 'Linear Equations', 'Quadrilaterals', 'Polygons', 'Triangle Properties', 'Lines and Angles', 'Parallel Lines',
      'Squares and Square Roots', 'Cubes and Cube Roots', 'Exponents', 'Algebraic Expressions and Identities', 'Factorisation', 'Ratio', 'Percentage',
      'Profit and Loss', 'Discount', 'SI and CI', 'Direct and Inverse Proportion', 'Time and Work', 'Mensuration', 'Area of Circle', 'Area/Volume',
      'Volume of Cube/Cuboid', 'Unit Conversion of Area/Volume', 'Visualising Solid Shapes', "Euler's Formula", 'Data Handling', 'Bar Graph', 'Pie Chart',
      'Graphs', 'Statistics', 'Mean, Median and Mode of Raw Data', 'Average/Median/Mode', 'Probability', 'Playing with Numbers', 'Divisibility Tests',
      'Divisibility'].map(ch),
    tips: [
      { en: 'Mathematics decides the result: learn squares to 30, cubes to 15, the identities and the interest and mensuration formulas.', hi: 'परिणाम गणित तय करता है: 30 तक वर्ग, 15 तक घन, सर्वसमिकाएँ और ब्याज व क्षेत्रमिति के सूत्र याद कीजिए।' },
      { en: 'There is no negative marking: never leave a question blank.', hi: 'ऋणात्मक अंकन नहीं है: कोई प्रश्न ख़ाली मत छोड़िए।' },
    ],
  },
  {
    key: 'intelligence', section: 'Intelligence', icon: 'target', tone: 'from-violet-600 to-violet-400',
    name: { en: 'Intelligence', hi: 'बुद्धिमत्ता' }, questions: 25, marks: 50,
    about: { en: 'The seven topics in the bulletin: verbal and figure reasoning.', hi: 'बुलेटिन के सात विषय: शाब्दिक और आकृति-आधारित तर्क।' },
    topics: ['Analogies', 'Patterns', 'Classification', 'Visual and Logical Reasoning', 'Series and Sequences', 'Critical Thinking and Problem Solving',
      'Familial Relations'].map(ch),
    tips: [
      { en: 'Find the rule first, then test it on every term before choosing.', hi: 'पहले नियम खोजिए, फिर चुनने से पहले हर पद पर जाँचिए।' },
      { en: 'For family questions, draw a small family tree.', hi: 'पारिवारिक संबंध के प्रश्नों में छोटा-सा वंश-वृक्ष बनाइए।' },
    ],
  },
  {
    key: 'english', section: 'English', icon: 'book', tone: 'from-accent-600 to-accent-400',
    name: { en: 'English', hi: 'अंग्रेज़ी' }, questions: 25, marks: 50,
    about: { en: 'A reading passage, grammar and vocabulary at Class VIII level.', hi: 'एक गद्यांश, व्याकरण और शब्द-ज्ञान, कक्षा 8 के स्तर पर।' },
    topics: ['Comprehension Passages', 'Synonyms', 'Antonyms', 'Spelling Check', 'Error Correction', 'Preposition', 'Determiners', 'Verbs and Tense',
      'Reported Speech', 'Confusion Words', 'Subject-Verb Agreement', 'Para Jumbled', 'Idioms & Phrases', 'Vocabulary', 'Phrases and Clauses',
      'Noun and its kinds', 'Adjective', 'Interjection', 'Question Tags', 'Adverb', 'Conjunction', 'Conditions', 'Active/Passive Voice',
      'Kinds of Pronouns', 'Change of Gender', 'Change of Number'].map(ch),
    tips: [
      { en: 'Learn the rules of tense, voice and narration with two examples each.', hi: 'काल, वाच्य और कथन के नियम दो-दो उदाहरणों के साथ सीखिए।' },
      { en: 'Read the passage questions first, then find each answer in the text.', hi: 'पहले गद्यांश के प्रश्न पढ़िए, फिर हर उत्तर पाठ में खोजिए।' },
    ],
  },
  {
    key: 'science', section: 'General Science', icon: 'sparkle', tone: 'from-emerald-600 to-emerald-400',
    name: { en: 'General Science', hi: 'सामान्य विज्ञान' }, questions: 25, marks: 50,
    about: { en: 'The topics in the bulletin: NCERT Class VIII science, from crops and cells to stars and pollution.', hi: 'बुलेटिन के विषय: NCERT कक्षा 8 का विज्ञान, फ़सल और कोशिका से लेकर तारे और प्रदूषण तक।' },
    topics: ['Coal and Petroleum', 'Combustion and Flame', 'Cell', 'Reproduction in Plants/Animals/Organisms', 'Force and Pressure', 'Friction',
      'Types of Friction', 'Sound and Light', 'Reflection and Dispersion of Light', 'Metals and Non-metals', 'Synthetic Fibres and Plastics',
      'Chemical Effects of Current', 'Electroplating', 'Stars and the Solar System', 'Pollution of Air and Water', 'Global Warming', 'Microorganisms',
      'Natural Phenomena', 'Crop Production', 'Conservation of Plants and Animals', 'Adolescence', 'Puberty', 'Endocrine Glands and Hormones'].map(ch),
    tips: [
      { en: 'Read every NCERT Class VIII science chapter once, then practise its questions here.', hi: 'NCERT कक्षा 8 विज्ञान का हर अध्याय एक बार पढ़िए, फिर यहाँ उसके प्रश्नों का अभ्यास कीजिए।' },
      { en: 'Keep a list of units, instruments and examples for each chapter.', hi: 'हर अध्याय की इकाइयों, उपकरणों और उदाहरणों की सूची बनाइए।' },
    ],
  },
  {
    key: 'social', section: 'Social Science', icon: 'globe', tone: 'from-amber-600 to-amber-400',
    name: { en: 'Social Science', hi: 'सामाजिक विज्ञान' }, questions: 25, marks: 50,
    about: {
      en: 'The 23 topics in the bulletin: chapters of NCERT "Exploring Society: India and Beyond" for Classes 6, 7 and 8.',
      hi: 'बुलेटिन के 23 विषय: कक्षा 6, 7 और 8 की NCERT "Exploring Society: India and Beyond" के अध्याय।',
    },
    topics: ['Geographical Diversity of India', 'Resources and Their Conservation', 'Weather and Climate', 'Landforms and Life', 'Locating Places on the Earth',
      'Oceans and Continents', 'From the Rulers to the Ruled: Types of Government', 'The Constitution of India', "Universal Franchise and India's Electoral System",
      'The Parliamentary System: Legislature and Executive', 'Grassroots Democracy: Local Self-Government', 'From Barter to Money', 'Understanding Markets',
      'Economic Activities Around Us', 'The Beginnings of Indian Civilisation', "India's Cultural Roots", 'New Beginnings: Cities and States',
      'The Rise of Empires', 'The Age of Reorganisation', 'The Gupta Era: An Age of Tireless Creativity', "Reshaping India's Political Map",
      'The Rise of the Marathas', 'The Colonial Era in India'].map(ch),
    tips: [
      { en: 'Make one timeline from the Harappans to the colonial era and revise it every week.', hi: 'हड़प्पा से औपनिवेशिक काल तक एक समय-रेखा बनाइए और हर सप्ताह दोहराइए।' },
      { en: 'Practise latitudes, longitudes and the map of India with an atlas.', hi: 'एटलस के साथ अक्षांश, देशांतर और भारत के मानचित्र का अभ्यास कीजिए।' },
    ],
  },
];

const ROADMAP_9: RoadmapStage[] = [
  {
    title: { en: 'Beginner: know the exam', hi: 'शुरुआत: परीक्षा को जानिए' }, weeks: { en: 'Week 1', hi: 'सप्ताह 1' },
    steps: [
      { en: 'Read the pattern, eligibility and Appendix III of the NTA bulletin', hi: 'पैटर्न, पात्रता और NTA बुलेटिन का परिशिष्ट III पढ़िए' },
      { en: 'Take one quiz in each section to see where you stand', hi: 'अपनी स्थिति जानने के लिए हर खंड का एक क्विज़ दीजिए' },
    ],
    to: '/exams/aissee/guide', action: { en: 'Read the guide', hi: 'गाइड पढ़िए' },
  },
  {
    title: { en: 'Mathematics first', hi: 'पहले गणित' }, weeks: { en: 'Weeks 2–4', hi: 'सप्ताह 2–4' },
    steps: [
      { en: 'Mathematics every day: it carries 200 of 400 marks', hi: 'गणित रोज़: 400 में से 200 अंक इसी के हैं' },
      { en: 'One chapter at a time, easy then medium', hi: 'एक बार में एक अध्याय, पहले आसान फिर मध्यम' },
    ],
    to: session9({ mode: 'TOPIC', section: 'Mathematics', chapter: 'Linear Equations', count: '10' }), action: { en: 'Start with Linear Equations', hi: 'रैखिक समीकरण से शुरू करें' },
  },
  {
    title: { en: 'The other four sections', hi: 'बाकी चार खंड' }, weeks: { en: 'Weeks 3–6', hi: 'सप्ताह 3–6' },
    steps: [
      { en: 'Alternate Science, Social Science, English and Intelligence', hi: 'विज्ञान, सामाजिक विज्ञान, अंग्रेज़ी और बुद्धिमत्ता बारी-बारी से' },
      { en: 'Read the explanation for every wrong answer', hi: 'हर गलत उत्तर की व्याख्या पढ़िए' },
    ],
    to: session9({ mode: 'TOPIC', section: 'General Science', count: '20', timer: '1' }), action: { en: 'Practise General Science', hi: 'सामान्य विज्ञान का अभ्यास' },
  },
  {
    title: { en: 'Weekly revision', hi: 'साप्ताहिक दोहराई' }, weeks: { en: 'Every Sunday', hi: 'हर रविवार' },
    steps: [{ en: 'Retry the week\'s wrong answers', hi: 'सप्ताह के गलत उत्तर दोबारा हल कीजिए' }],
    to: '/exams/practice/session?mode=REVISION', action: { en: 'Revise my mistakes', hi: 'मेरी गलतियाँ दोहराएँ' },
  },
  {
    title: { en: 'Mock tests', hi: 'मॉक टेस्ट' }, weeks: { en: 'Last three weeks', hi: 'अंतिम तीन सप्ताह' },
    steps: [
      { en: '150 questions in 180 minutes, at the real exam time (2 pm)', hi: 'असली परीक्षा के समय (दोपहर 2 बजे) पर 180 मिनट में 150 प्रश्न' },
      { en: 'There is no negative marking: attempt every question', hi: 'ऋणात्मक अंकन नहीं है: हर प्रश्न का उत्तर दीजिए' },
    ],
    to: '/exams/practice/aissee-class9-mock-1', action: { en: 'Start mock test 1', hi: 'मॉक टेस्ट 1 शुरू करें' },
  },
];

const T_9: PrepTexts = {
  ...T,
  eyebrow: { en: 'AISSEE Class IX preparation', hi: 'AISSEE कक्षा 9 की तैयारी' },
  title: { en: 'AISSEE Class 9 Mock Test and Preparation 2027', hi: 'AISSEE कक्षा 9 मॉक टेस्ट और तैयारी 2027' },
  subtitle: {
    en: 'Free practice for the Class IX paper of the All India Sainik Schools Entrance Examination: original questions on every topic in the NTA bulletin, full mock tests in the 150-question pattern, subject-wise tests and a study plan.',
    hi: 'अखिल भारतीय सैनिक स्कूल प्रवेश परीक्षा के कक्षा 9 प्रश्न-पत्र की मुफ़्त तैयारी: NTA बुलेटिन के हर विषय पर मौलिक प्रश्न, 150 प्रश्नों के पैटर्न में पूर्ण मॉक टेस्ट, विषयवार टेस्ट और अध्ययन योजना।',
  },
  pattern: { en: 'Class IX exam pattern', hi: 'कक्षा 9 का परीक्षा पैटर्न' },
  patternNote: {
    en: 'One OMR paper in English only, from 2 pm to 5 pm. Mathematics carries 4 marks a question and the other sections 2 marks each; no marks are deducted for wrong answers.',
    hi: 'केवल अंग्रेज़ी में एक OMR प्रश्न-पत्र, दोपहर 2 से 5 बजे तक। गणित के हर प्रश्न पर 4 अंक और बाकी खंडों में 2-2 अंक; गलत उत्तर पर अंक नहीं कटते।',
  },
  mocksHelp: {
    en: '150 questions, 400 marks, 180 minutes, in the order of the pattern above. The questions are in English, as in the real Class IX paper.',
    hi: '150 प्रश्न, 400 अंक, 180 मिनट, ऊपर दिए पैटर्न के क्रम में। प्रश्न अंग्रेज़ी में हैं, जैसे असली कक्षा 9 के प्रश्न-पत्र में।',
  },
  roadmapHelp: { en: 'A plan for the weeks before the test. Start wherever you are; the stages can overlap.', hi: 'परीक्षा से पहले के सप्ताहों की योजना। जहाँ हैं वहीं से शुरू कीजिए; चरण साथ-साथ चल सकते हैं।' },
  progressEmpty: {
    en: 'No AISSEE Class IX practice on this device yet. Your scores, section accuracy, topics covered and a suggestion for what to practise next will appear here after your first quiz.',
    hi: 'इस डिवाइस पर अभी कोई AISSEE कक्षा 9 अभ्यास नहीं। पहले क्विज़ के बाद आपके अंक, खंडवार सटीकता, पढ़े गए विषय और अगले अभ्यास का सुझाव यहाँ दिखेगा।',
  },
  originality: {
    en: 'All practice questions on this page are written by SchoolDhundo in the style of the AISSEE Class IX paper. They are not official or previous-year questions, and practice scores do not predict selection. Official papers and answer keys are linked from the AISSEE guide, never copied.',
    hi: 'इस पृष्ठ के सभी अभ्यास प्रश्न SchoolDhundo ने AISSEE कक्षा 9 के प्रश्न-पत्र की शैली में लिखे हैं। ये आधिकारिक या पिछले वर्षों के प्रश्न नहीं हैं, और अभ्यास के अंक चयन का अनुमान नहीं हैं। आधिकारिक प्रश्न-पत्र और उत्तर कुंजियाँ AISSEE गाइड में लिंक हैं, नकल नहीं की गईं।',
  },
};

export const AISSEE_PREP_9: PrepConfig = {
  ...AISSEE_PREP,
  level: LEVEL_9,
  setPrefix: 'aissee-class9-',
  chipsBy: 'chapter',
  // the coverage meter counts question topics, not the chapter chips used here
  coverage: false,
  hindiFilter: false,
  bankLanguages: 'English',
  docTitle: 'AISSEE Class 9 Mock Test 2027: Free Practice',
  firstMock: 'aissee-class9-mock-1',
  T: T_9,
  sections: SECTIONS_9,
  roadmap: ROADMAP_9,
  heroStats: [[150, JT.questions], [400, JT.marks], ['180 min', JT.minutes]],
  mockLine: (m, t) => `${m.questionCount} ${t(JT.questions)} · ${m.durationMinutes} min · 400 ${t(JT.marks)}`,
  pattern: {
    year: { en: 'Class IX, from the NTA AISSEE-2027 information bulletin', hi: 'कक्षा 9, NTA के AISSEE-2027 सूचना बुलेटिन से' },
    sourceLabel: 'NTA AISSEE-2027 information bulletin',
    sourceUrl: BULLETIN,
    checked: () => CHECKED_9,
    table: (lang, detail) => patternTable('IX', lang, detail),
  },
};

export type { Bi };
