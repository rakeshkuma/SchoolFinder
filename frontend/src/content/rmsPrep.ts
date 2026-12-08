/**
 * Rashtriya Military Schools CET (RMS CET) preparation content for Class VI and Class IX, in English and Hindi, for the
 * shared preparation page. The pattern below is the one in the NTA RMS CET-2026 Final Information Bulletin (the exam
 * guide's data has no section table for this exam, so the page carries it, with the bulletin as its source). Practice
 * chips are the bulletin's syllabus topics, which are the `chapter` names of the questions in the bank
 * (tools/practice/rms).
 */
import type { Bi, Lang, PatternRow, PrepConfig, PrepSection, PrepTexts, RoadmapStage } from './examPrep';
import { T as JT } from './jnvstPrep';

export const RMS_EXAM = 'rms-cet';
export const RMS_GUIDE = '/exams/rms-cet';
export const RMS_PATH = '/exams/rms';
export const RMS_LEVEL_6 = 'Class V';
export const RMS_LEVEL_9 = 'Class VIII';
/** The information bulletin NTA's RMS CET page links to (15 Oct 2026 upload; the pattern was read from the 23 Sep 2026 copy, see tools/practice/rms/README.md). */
export const RMS_BULLETIN = 'https://cdnbbsr.s3waas.gov.in/s388a839f2f6f1427879fc33ee4acf4f66/uploads/2026/10/20261015369621797.pdf';
const CORRIGENDUM = 'https://cdnbbsr.s3waas.gov.in/s388a839f2f6f1427879fc33ee4acf4f66/uploads/2026/11/202611071460576263.pdf';
const FAQ = 'https://cdnbbsr.s3waas.gov.in/s388a839f2f6f1427879fc33ee4acf4f66/uploads/2026/10/202610181525998791.pdf';
const NTA_RMS = 'https://exams.nta.nic.in/rmscet/';
const CHECKED = '2026-12-05';

/** A chip for one bulletin topic; with no Hindi name the English one is used on the Hindi page. */
const ch = (topic: string, hi?: string) => ({ topic, label: { en: topic, hi: hi ?? topic } });
const sessionOf = (level: string) => (q: Record<string, string>) => `/exams/practice/session?${new URLSearchParams({ exam: RMS_EXAM, level, ...q })}`;
const s6 = sessionOf(RMS_LEVEL_6), s9 = sessionOf(RMS_LEVEL_9);

const ENGLISH_6 = ['Comprehension Passages', 'Synonyms', 'Antonyms', 'Spelling Check', 'Singular/Plural', 'Gender', 'Collective Nouns', 'Noun and its kinds',
  'Kinds of Pronouns', 'Adjective', 'Adverb', 'Articles', 'Preposition', 'Conjunction', 'Interjection', 'Verbs and Tense', 'Modals', 'Question Tags',
  'Active/Passive Voice', 'Reported Speech', 'Affirmative/Interrogative', 'Sentences', 'Ordering of words', 'Error Correction', 'Confusion Words',
  'Idioms & Phrases', 'Vocabulary', 'Rhyming Words'];
const ENGLISH_9 = ['Comprehension Passages', 'Synonyms', 'Antonyms', 'Spelling Check', 'Change of Number', 'Change of Gender', 'Noun and its kinds',
  'Kinds of Pronouns', 'Adjective', 'Adverb', 'Determiners', 'Preposition', 'Conjunction', 'Interjection', 'Verbs and Tense', 'Subject-Verb Agreement',
  'Question Tags', 'Active/Passive Voice', 'Reported Speech', 'Conditions', 'Phrases and Clauses', 'Para Jumbled', 'Error Correction', 'Confusion Words',
  'Idioms & Phrases', 'Vocabulary'];

const SECTIONS_6: PrepSection[] = [
  {
    key: 'english', section: 'English', icon: 'book', tone: 'from-accent-600 to-accent-400',
    name: { en: 'English', hi: 'अंग्रेज़ी' }, questions: 50, marks: 50, qualifying: { en: '35% (qualifying)', hi: '35% (केवल उत्तीर्ण होना)' },
    about: {
      en: 'Qualifying only: you need 35%, but the marks are not added to the merit. Grammar, vocabulary and reading passages, in English.',
      hi: 'केवल उत्तीर्ण होना ज़रूरी: 35% चाहिए, पर ये अंक मेरिट में नहीं जुड़ते। व्याकरण, शब्द-ज्ञान और गद्यांश, अंग्रेज़ी में।',
    },
    topics: ENGLISH_6.map((x) => ch(x)),
    tips: [
      { en: 'Do not neglect English: failing to get 35% here rules a candidate out, whatever the other marks.', hi: 'अंग्रेज़ी को अनदेखा न करें: यहाँ 35% न मिलने पर बाकी अंक कितने भी हों, उम्मीदवार बाहर हो जाता है।' },
      { en: 'Read the questions on a passage first, then find each answer in the text.', hi: 'गद्यांश के प्रश्न पहले पढ़िए, फिर हर उत्तर पाठ में खोजिए।' },
    ],
  },
  {
    key: 'intelligence', section: 'Intelligence', icon: 'target', tone: 'from-violet-600 to-violet-400',
    name: { en: 'Intelligence', hi: 'बुद्धिमत्ता' }, questions: 50, marks: 50, qualifying: { en: '40%', hi: '40%' },
    about: { en: 'Verbal and non-verbal reasoning, as listed in the bulletin: series, coding, clocks and calendars, directions, ranking and figures.', hi: 'बुलेटिन के अनुसार शाब्दिक और अशाब्दिक तर्क: श्रेणी, कूट, घड़ी और कैलेंडर, दिशा, क्रम और आकृतियाँ।' },
    topics: [
      ch('Series', 'श्रेणी'), ch('Analogy', 'सादृश्यता'), ch('Classification', 'वर्गीकरण'), ch('Coding-Decoding', 'कूट-लेखन'), ch('Blood Relation', 'रक्त संबंध'),
      ch('Clock and Calendar', 'घड़ी और कैलेंडर'), ch('Direction Sense', 'दिशा ज्ञान'), ch('Ranking Test', 'क्रम परीक्षण'), ch('Alphabetical Order', 'वर्णमाला क्रम'),
      ch('Inserting Number', 'लुप्त संख्या'), ch('Puzzle', 'पहेली'), ch('Decision Making', 'निर्णय क्षमता'), ch('Non-verbal reasoning', 'अशाब्दिक तर्क'),
    ],
    tips: [
      { en: 'Find the rule first, then test it on every term before you choose.', hi: 'पहले नियम खोजिए, फिर चुनने से पहले हर पद पर जाँचिए।' },
      { en: 'For clocks: the minute hand moves 6° and the hour hand ½° a minute.', hi: 'घड़ी: मिनट की सुई एक मिनट में 6° और घंटे की सुई ½° चलती है।' },
    ],
  },
  {
    key: 'maths', section: 'Mathematics', icon: 'chart', tone: 'from-brand-600 to-brand-400',
    name: { en: 'Mathematics', hi: 'गणित' }, questions: 50, marks: 50, qualifying: { en: '40%', hi: '40%' },
    about: { en: 'Class V level arithmetic and geometry, as listed in the bulletin. One mark a question; every answer is worked out.', hi: 'बुलेटिन के अनुसार कक्षा 5 स्तर का अंकगणित और ज्यामिति। हर प्रश्न एक अंक का; हर उत्तर हल करके समझाया गया है।' },
    topics: [
      ch('Number System', 'संख्या पद्धति'), ch('Operation on Numbers', 'संख्याओं पर संक्रियाएँ'), ch('Prime and Composite', 'अभाज्य और भाज्य'), ch('LCM & HCF', 'ल.स. और म.स.'),
      ch('Fractions', 'भिन्न'), ch('Fractional Numbers', 'भिन्नात्मक संख्याएँ'), ch('Simplification', 'सरलीकरण'), ch('Mental Arithmetic', 'मानसिक गणित'),
      ch('Pattern', 'पैटर्न'), ch('Unitary Method', 'ऐकिक नियम'), ch('Ratio and Proportion', 'अनुपात और समानुपात'), ch('Percentage', 'प्रतिशत'),
      ch('Average', 'औसत'), ch('Profit and Loss', 'लाभ और हानि'), ch('Simple Interest', 'साधारण ब्याज'), ch('Money', 'धन'), ch('Time', 'समय'),
      ch('Speed and Time', 'चाल और समय'), ch('Weight', 'भार'), ch('Capacity', 'धारिता'), ch('Conversion of Units', 'इकाइयों का रूपांतरण'),
      ch('Temperature', 'तापमान'), ch('Roman Numerals', 'रोमन अंक'), ch('Measurement', 'मापन (क्षेत्रफल और परिमाप)'), ch('Volume of Cube/Cuboid', 'घन/घनाभ का आयतन'),
      ch('Types of Angles', 'कोणों के प्रकार'), ch('Plane Figures', 'समतल आकृतियाँ'), ch('Geometry Shapes', 'ज्यामितीय आकृतियाँ'), ch('Circle', 'वृत्त'),
      ch('Data Handling', 'आँकड़ों का प्रबंधन'),
    ],
    tips: [
      { en: 'Learn tables to 20, squares to 25 and the formulas for area, perimeter, profit and simple interest.', hi: '20 तक पहाड़े, 25 तक वर्ग और क्षेत्रफल, परिमाप, लाभ व साधारण ब्याज के सूत्र याद कीजिए।' },
      { en: 'Write units at every step and check the answer against the question.', hi: 'हर चरण में इकाई लिखिए और उत्तर को प्रश्न से मिलाइए।' },
    ],
  },
  {
    key: 'gk', section: 'General Knowledge', icon: 'globe', tone: 'from-emerald-600 to-emerald-400',
    name: { en: 'General Knowledge', hi: 'सामान्य ज्ञान' }, questions: 50, marks: 50, qualifying: { en: '40%', hi: '40%' },
    about: {
      en: 'India, science around us and the defence forces, as listed in the bulletin. Current affairs are in the syllabus too; read them in a newspaper, as stored questions go out of date.',
      hi: 'बुलेटिन के अनुसार भारत, हमारे आसपास का विज्ञान और रक्षा सेनाएँ। पाठ्यक्रम में समसामयिकी भी है; उसे अख़बार से पढ़िए, क्योंकि पहले से रखे प्रश्न पुराने हो जाते हैं।',
    },
    topics: [
      ch('States', 'राज्य'), ch('UTs', 'केंद्रशासित प्रदेश'), ch('Discover India', 'भारत की खोज'), ch('National Symbols', 'राष्ट्रीय प्रतीक'),
      ch('Historical Monuments', 'ऐतिहासिक स्मारक'), ch('Important Dates', 'महत्वपूर्ण दिवस'), ch('Books and Authors', 'पुस्तकें और लेखक'),
      ch('Indian Literary and Cultural Awards', 'साहित्यिक और सांस्कृतिक पुरस्कार'), ch('Literature, Art and Music', 'साहित्य, कला और संगीत'),
      ch('Food, Culture and Languages', 'भोजन, संस्कृति और भाषाएँ'), ch('Major Religions', 'प्रमुख धर्म'), ch('Sports and Games', 'खेल'),
      ch('Our Defence Forces', 'हमारी रक्षा सेनाएँ'), ch('International Organisations', 'अंतरराष्ट्रीय संगठन'), ch('Atomic Power Stations in India', 'भारत के परमाणु बिजलीघर'),
      ch('Scientific Devices', 'वैज्ञानिक उपकरण'), ch('Scientific World', 'विज्ञान की दुनिया'), ch('Shape of Earth and Gravitation', 'पृथ्वी का आकार और गुरुत्व'),
      ch('Mapping the World', 'विश्व का मानचित्रण'), ch('Mountain Terrain', 'पर्वतीय भू-भाग'), ch('Nature', 'प्रकृति'), ch('Natural Calamities', 'प्राकृतिक आपदाएँ'),
      ch('Water Cycle', 'जल चक्र'), ch('Water Experiments', 'जल के प्रयोग'), ch('Traditional Water Harvesting', 'पारंपरिक जल संचयन'),
      ch('Water Pollution and Microbial Diseases', 'जल प्रदूषण और सूक्ष्मजीवी रोग'), ch('Fossil Fuels', 'जीवाश्म ईंधन'), ch('Cooking and Preserving', 'खाना पकाना और संरक्षण'),
      ch('Taste and Digestion', 'स्वाद और पाचन'), ch('Functions of Body Parts', 'शरीर के अंगों के कार्य'), ch('Super Senses', 'विशेष इंद्रियाँ'),
      ch('Young Ones of Animals', 'पशुओं के बच्चे'), ch('Animals and Humans', 'पशु और मनुष्य'), ch('Germination and Seed Dispersal', 'अंकुरण और बीज प्रकीर्णन'),
      ch('Life of Farmers', 'किसानों का जीवन'), ch('Tribal Communities and Forest Produce', 'जनजातियाँ और वन उपज'),
    ],
    tips: [
      { en: 'Keep a GK notebook and revise it every week; add one news item a day.', hi: 'सामान्य ज्ञान की कॉपी बनाइए और हर सप्ताह दोहराइए; रोज़ एक समाचार जोड़िए।' },
      { en: 'Learn the defence basics: the three services, their chiefs\' ranks, important days and gallantry awards.', hi: 'रक्षा की मूल बातें सीखिए: तीनों सेनाएँ, उनके प्रमुखों के पद, महत्वपूर्ण दिवस और वीरता पुरस्कार।' },
    ],
  },
];

const SECTIONS_9: PrepSection[] = [
  {
    key: 'english', section: 'English', icon: 'book', tone: 'from-accent-600 to-accent-400',
    name: { en: 'English (Paper I)', hi: 'अंग्रेज़ी (पेपर I)' }, questions: 50, marks: 50,
    about: { en: 'Grammar, vocabulary and reading passages at Class VIII level.', hi: 'कक्षा 8 स्तर का व्याकरण, शब्द-ज्ञान और गद्यांश।' },
    topics: ENGLISH_9.map((x) => ch(x)),
    tips: [
      { en: 'Learn the rules of tense, voice and narration with two examples each.', hi: 'काल, वाच्य और कथन के नियम दो-दो उदाहरणों के साथ सीखिए।' },
      { en: 'For jumbled sentences, find the opening sentence first, then link the rest.', hi: 'अव्यवस्थित वाक्यों में पहले आरंभिक वाक्य खोजिए, फिर बाकी जोड़िए।' },
    ],
  },
  {
    key: 'hindi', section: 'Hindi', icon: 'book', tone: 'from-rose-600 to-rose-400',
    name: { en: 'Hindi (Paper I)', hi: 'हिंदी (पेपर I)' }, questions: 20, marks: 20,
    about: { en: 'Hindi grammar and vocabulary as listed in the bulletin; these questions are in Hindi.', hi: 'बुलेटिन के अनुसार हिंदी व्याकरण और शब्द-भंडार; ये प्रश्न हिंदी में हैं।' },
    topics: ['संधि', 'समास', 'उपसर्ग एवं प्रत्यय', 'शब्द-भंडार', 'मुहावरे और लोकोक्तियाँ', 'लिंग', 'वचन', 'वर्ण-विचार', 'वर्तनी', 'शब्द विचार', 'संज्ञा',
      'संज्ञा के विकार', 'सर्वनाम', 'विशेषण', 'क्रिया', 'काल', 'कारक', 'वाच्य', 'विराम-चिह्न', 'अलंकार', 'अविकारी शब्द-अव्यय', 'पद परिचय',
      'अशुद्ध वाक्यों का संशोधन'].map((x) => ch(x)),
    tips: [
      { en: 'Learn the sandhi and samaas types with one example each.', hi: 'संधि और समास के भेद एक-एक उदाहरण के साथ याद कीजिए।' },
      { en: 'Revise 10 idioms and 10 synonym groups a week.', hi: 'हर सप्ताह 10 मुहावरे और 10 पर्यायवाची समूह दोहराइए।' },
    ],
  },
  {
    key: 'social', section: 'Social Science', icon: 'globe', tone: 'from-amber-600 to-amber-400',
    name: { en: 'Social Science (Paper I)', hi: 'सामाजिक विज्ञान (पेपर I)' }, questions: 30, marks: 30,
    about: {
      en: 'The revised syllabus in NTA\'s corrigendum of 6 November 2026: the 15 chapters of NCERT "Exploring Society: India and Beyond", Parts 1 and 2.',
      hi: 'NTA के 6 नवंबर 2026 के शुद्धिपत्र का संशोधित पाठ्यक्रम: NCERT "Exploring Society: India and Beyond" भाग 1 और 2 के 15 अध्याय।',
    },
    topics: [
      ch('Natural Resources and Their Use', 'प्राकृतिक संसाधन और उनका उपयोग'), ch("Reshaping India's Political Map", 'भारत के राजनीतिक मानचित्र का पुनर्गठन'),
      ch('The Rise of the Marathas', 'मराठों का उदय'), ch('The Colonial Era in India', 'भारत में औपनिवेशिक काल'),
      ch("Universal Franchise and India's Electoral System", 'सार्वभौमिक मताधिकार और भारत की चुनाव प्रणाली'),
      ch('The Parliamentary System: Legislature and Executive', 'संसदीय प्रणाली: विधायिका और कार्यपालिका'), ch('Factors of Production', 'उत्पादन के कारक'),
      ch('World Geography: Some Glimpses', 'विश्व भूगोल: कुछ झलकियाँ'), ch("India's Long Road to Independence", 'स्वतंत्रता की ओर भारत की लंबी यात्रा'),
      ch('Cultural Currents: 13th to 17th Centuries', 'सांस्कृतिक धाराएँ: 13वीं से 17वीं शताब्दी'), ch('A Journey Through Indian Architecture', 'भारतीय वास्तुकला की यात्रा'),
      ch('The Role of the Judiciary in Our Society', 'हमारे समाज में न्यायपालिका की भूमिका'), ch('Citizenship: Rights and Duties', 'नागरिकता: अधिकार और कर्तव्य'),
      ch('Dynamics of Population', 'जनसंख्या की गतिशीलता'), ch("India's Urban Landscape", 'भारत का नगरीय परिदृश्य'),
    ],
    tips: [
      { en: 'Read the revised syllabus on the NTA website: it replaced the bulletin\'s Social Science list for Class IX.', hi: 'NTA की वेबसाइट पर संशोधित पाठ्यक्रम पढ़िए: कक्षा 9 के सामाजिक विज्ञान में इसने बुलेटिन की सूची बदल दी है।' },
      { en: 'Make a timeline from the Delhi Sultans to 1947 and revise it often.', hi: 'दिल्ली सल्तनत से 1947 तक की समय-रेखा बनाइए और बार-बार दोहराइए।' },
      { en: 'Learn which body does what: Parliament, the President, the courts and the Election Commission.', hi: 'कौन क्या करता है, सीखिए: संसद, राष्ट्रपति, न्यायालय और चुनाव आयोग।' },
    ],
  },
  {
    key: 'maths', section: 'Mathematics', icon: 'chart', tone: 'from-brand-600 to-brand-400',
    name: { en: 'Mathematics (Paper II)', hi: 'गणित (पेपर II)' }, questions: 50, marks: 50,
    about: { en: 'NCERT Class VII–VIII mathematics, as listed in the bulletin. Every answer is worked out.', hi: 'बुलेटिन के अनुसार NCERT कक्षा 7–8 का गणित। हर उत्तर हल करके समझाया गया है।' },
    topics: ['Rational Numbers', 'Integers', 'Exponents', 'Squares and Square Roots', 'Cubes and Cube Roots', 'Algebraic Expressions and Identities',
      'Factorisation', 'Linear Equations', 'Ratio', 'Unitary Method', 'Percentage', 'Profit and Loss', 'SI and CI', 'Direct and Inverse Proportion',
      'Time and Work', 'Distance', 'Lines and Angles', 'Parallel Lines', 'Triangle Properties', 'Polygons', 'Quadrilaterals', 'Practical Geometry',
      'Symmetry', "Euler's Formula", 'Mensuration', 'Area of Circle', 'Area/Volume', 'Volume of Cube/Cuboid', 'Unit Conversion of Area/Volume',
      'Average/Median/Mode', 'Data Handling', 'Pie Chart', 'Graphs', 'Probability', 'Divisibility', 'Roman Numerals', 'Temperature °C/°F'].map((x) => ch(x)),
    tips: [
      { en: 'Learn squares to 30, cubes to 15 and the algebraic identities by heart.', hi: '30 तक वर्ग, 15 तक घन और बीजीय सर्वसमिकाएँ याद कीजिए।' },
      { en: 'There is no negative marking: never leave a question blank.', hi: 'ऋणात्मक अंकन नहीं है: कोई प्रश्न ख़ाली मत छोड़िए।' },
    ],
  },
  {
    key: 'science', section: 'Science', icon: 'sparkle', tone: 'from-emerald-600 to-emerald-400',
    name: { en: 'Science (Paper II)', hi: 'विज्ञान (पेपर II)' }, questions: 50, marks: 50,
    about: { en: 'NCERT Class VI–VIII science, as listed in the bulletin: living things, materials, force, light, sound, electricity and the environment.', hi: 'बुलेटिन के अनुसार NCERT कक्षा 6–8 का विज्ञान: सजीव, पदार्थ, बल, प्रकाश, ध्वनि, विद्युत और पर्यावरण।' },
    topics: ['Crop Production', 'Microorganisms', 'Cell', 'Reproduction in Plants/Animals/Organisms', 'Adolescence', 'Puberty', 'Endocrine Glands and Hormones',
      'Nutrition in Plants', 'Transportation', 'Forests', 'Conservation of Plants and Animals', 'Force and Pressure', 'Friction', 'Types of Friction', 'Heat',
      'Motion and Time', 'Sound and Light', 'Reflection and Dispersion of Light', 'Electric Current and its Effects', 'Chemical Effects of Current',
      'Electroplating', 'Acids, Bases and Salts', 'Metals and Non-metals', 'Physical and Chemical Changes', 'Coal and Petroleum', 'Combustion and Flame',
      'Synthetic Fibres and Plastics', 'Global Warming', 'Natural Phenomena'].map((x) => ch(x)),
    tips: [
      { en: 'Read every NCERT Class VIII science chapter once, then practise its questions here.', hi: 'NCERT कक्षा 8 विज्ञान का हर अध्याय एक बार पढ़िए, फिर यहाँ उसके प्रश्नों का अभ्यास कीजिए।' },
      { en: 'Keep a list of units, instruments and scientists with what each is known for.', hi: 'इकाइयों, उपकरणों और वैज्ञानिकों की सूची बनाइए, साथ में हर एक की पहचान लिखिए।' },
    ],
  },
];

const roadmap = (cls: 6 | 9): RoadmapStage[] => {
  const s = cls === 6 ? s6 : s9;
  const first = cls === 6 ? 'rms-cet-class6-mock-1' : 'rms-cet-class9-mock-1';
  return [
    {
      title: { en: 'Beginner: know the exam', hi: 'शुरुआत: परीक्षा को जानिए' }, weeks: { en: 'Week 1', hi: 'सप्ताह 1' },
      steps: [
        { en: 'Read the pattern above and the NTA bulletin', hi: 'ऊपर का पैटर्न और NTA बुलेटिन पढ़िए' },
        { en: 'Take one practice set in each subject to see where you stand', hi: 'अपनी स्थिति जानने के लिए हर विषय का एक अभ्यास सेट दीजिए' },
      ],
      to: RMS_GUIDE, action: { en: 'Read the RMS CET guide', hi: 'RMS CET गाइड पढ़िए' },
    },
    {
      title: { en: 'Subject-wise preparation', hi: 'विषयवार तैयारी' }, weeks: { en: 'Weeks 2–5', hi: 'सप्ताह 2–5' },
      steps: cls === 6
        ? [{ en: 'Mathematics and Intelligence every day', hi: 'गणित और बुद्धिमत्ता रोज़' }, { en: 'English and GK on alternate days; English must reach 35%', hi: 'अंग्रेज़ी और सामान्य ज्ञान बारी-बारी से; अंग्रेज़ी में 35% ज़रूरी' }]
        : [{ en: 'Mathematics and Science every day: Paper II needs 50%', hi: 'गणित और विज्ञान रोज़: पेपर II में 50% चाहिए' }, { en: 'English, Hindi and Social Science on alternate days: Paper I needs 50% too', hi: 'अंग्रेज़ी, हिंदी और सामाजिक विज्ञान बारी-बारी से: पेपर I में भी 50% चाहिए' }],
      to: s({ mode: 'TOPIC', section: 'Mathematics', count: '20', timer: '1' }), action: { en: 'Practise Mathematics', hi: 'गणित का अभ्यास' },
    },
    {
      title: { en: 'Topic-wise learning', hi: 'विषय-बिंदुवार अध्ययन' }, weeks: { en: 'Weeks 3–7', hi: 'सप्ताह 3–7' },
      steps: [
        { en: 'One bulletin topic at a time, easy then medium then hard', hi: 'एक बार में बुलेटिन का एक बिंदु, पहले आसान फिर मध्यम फिर कठिन' },
        { en: 'Read the explanation for every wrong answer', hi: 'हर गलत उत्तर की व्याख्या पढ़िए' },
      ],
      to: s({ mode: 'TOPIC', section: 'Mathematics', chapter: cls === 6 ? 'LCM & HCF' : 'Exponents', count: '10' }),
      action: cls === 6 ? { en: 'Start with LCM & HCF', hi: 'ल.स. और म.स. से शुरू करें' } : { en: 'Start with Exponents', hi: 'घातांक से शुरू करें' },
    },
    {
      title: { en: 'Daily practice', hi: 'दैनिक अभ्यास' }, weeks: { en: 'Every day', hi: 'हर दिन' },
      steps: [
        { en: 'The 10-question daily quiz, timed', hi: 'समयबद्ध 10 प्रश्नों का दैनिक क्विज़' },
        { en: cls === 6 ? '20 Intelligence questions a day' : '20 Science questions a day', hi: cls === 6 ? 'रोज़ 20 बुद्धिमत्ता प्रश्न' : 'रोज़ 20 विज्ञान प्रश्न' },
      ],
      to: s({ mode: 'DAILY', timer: '1' }), action: { en: "Today's quiz", hi: 'आज का क्विज़' },
    },
    {
      title: { en: 'Weekly revision', hi: 'साप्ताहिक दोहराई' }, weeks: { en: 'Every Sunday', hi: 'हर रविवार' },
      steps: [
        { en: 'Retry the week\'s wrong answers', hi: 'सप्ताह के गलत उत्तर दोबारा हल कीजिए' },
        { en: 'Revise your notebook of formulas, facts and rules', hi: 'सूत्रों, तथ्यों और नियमों की अपनी कॉपी दोहराइए' },
      ],
      to: '/exams/practice/session?mode=REVISION', action: { en: 'Revise my mistakes', hi: 'मेरी गलतियाँ दोहराएँ' },
    },
    {
      title: { en: 'Full mock tests', hi: 'पूर्ण मॉक टेस्ट' }, weeks: { en: 'Weeks 8–11, and the last week before the test', hi: 'सप्ताह 8–11, और परीक्षा से पहले का अंतिम सप्ताह' },
      steps: [
        { en: '200 questions in 150 minutes, at the time of the real test', hi: 'असली परीक्षा के समय पर 150 मिनट में 200 प्रश्न' },
        { en: 'There is no negative marking: attempt every question', hi: 'ऋणात्मक अंकन नहीं है: हर प्रश्न का उत्तर दीजिए' },
      ],
      to: `/exams/practice/${first}`, action: { en: 'Start mock test 1', hi: 'मॉक टेस्ट 1 शुरू करें' },
    },
    {
      title: { en: 'Final revision', hi: 'अंतिम दोहराई' }, weeks: { en: 'Last two weeks', hi: 'अंतिम दो सप्ताह' },
      steps: [
        { en: 'Weak topics, bookmarked questions and formulas', hi: 'कमज़ोर विषय, बुकमार्क किए प्रश्न और सूत्र' },
        { en: 'Keep the admit card and documents ready; the interview and medical come after the written test', hi: 'प्रवेश पत्र और दस्तावेज़ तैयार रखिए; लिखित परीक्षा के बाद साक्षात्कार और चिकित्सा जाँच होती है' },
      ],
      to: '/exams/practice/progress', action: { en: 'See my progress', hi: 'मेरी प्रगति देखें' },
    },
  ];
};

const text = (cls: 6 | 9): PrepTexts => ({
  ...JT,
  eyebrow: { en: `RMS CET Class ${cls === 6 ? 'VI' : 'IX'} preparation`, hi: `RMS CET कक्षा ${cls} की तैयारी` },
  title: { en: `Rashtriya Military Schools CET: Class ${cls} Preparation`, hi: `राष्ट्रीय मिलिट्री स्कूल CET: कक्षा ${cls} की तैयारी` },
  subtitle: cls === 6
    ? {
      en: 'Free practice for the Rashtriya Military Schools Common Entrance Test (Class VI): original questions in English and Hindi, full mock tests and subject-wise tests in the NTA pattern, topic-wise practice and a study plan.',
      hi: 'राष्ट्रीय मिलिट्री स्कूल सामान्य प्रवेश परीक्षा (कक्षा 6) की मुफ़्त तैयारी: अंग्रेज़ी और हिंदी में मौलिक प्रश्न, NTA पैटर्न में पूर्ण मॉक टेस्ट और विषयवार टेस्ट, विषय-बिंदुवार अभ्यास और अध्ययन योजना।',
    }
    : {
      en: 'Free practice for the Rashtriya Military Schools Common Entrance Test (Class IX): original Class VIII-level questions, full mock tests in the NTA pattern (Paper I and Paper II), subject-wise tests, topic-wise practice and a study plan.',
      hi: 'राष्ट्रीय मिलिट्री स्कूल सामान्य प्रवेश परीक्षा (कक्षा 9) की मुफ़्त तैयारी: कक्षा 8 स्तर के मौलिक प्रश्न, NTA पैटर्न (पेपर I और पेपर II) में पूर्ण मॉक टेस्ट, विषयवार टेस्ट, विषय-बिंदुवार अभ्यास और अध्ययन योजना।',
    },
  examIn: { en: 'Entrance test (RMS CET-2026)', hi: 'प्रवेश परीक्षा (RMS CET-2026)' },
  pattern: { en: `Class ${cls === 6 ? 'VI' : 'IX'} exam pattern`, hi: `कक्षा ${cls} का परीक्षा पैटर्न` },
  patternNote: cls === 6
    ? {
      en: 'One OMR paper of 150 minutes, one mark a question, no negative marking. The paper is in English and Hindi, except the English section. English is qualifying (35%); Intelligence, Mathematics and General Knowledge need 40% each. Shortlisted candidates then have an interview (20 marks) and a medical examination.',
      hi: '150 मिनट का एक OMR प्रश्न-पत्र, हर प्रश्न एक अंक का, ऋणात्मक अंकन नहीं। अंग्रेज़ी खंड को छोड़कर प्रश्न-पत्र अंग्रेज़ी और हिंदी में होता है। अंग्रेज़ी केवल उत्तीर्ण होने के लिए (35%); बुद्धिमत्ता, गणित और सामान्य ज्ञान में 40-40% चाहिए। चुने गए उम्मीदवारों का फिर साक्षात्कार (20 अंक) और चिकित्सा परीक्षण होता है।',
    }
    : {
      en: 'One OMR sitting of 150 minutes with two papers, one mark a question, no negative marking. The Class IX paper is in English only (the Hindi section is in Hindi). A candidate needs 50% in Paper I and 50% in Paper II. Shortlisted candidates then have an interview (50 marks) and a medical examination.',
      hi: '150 मिनट की एक OMR बैठक में दो पेपर, हर प्रश्न एक अंक का, ऋणात्मक अंकन नहीं। कक्षा 9 का प्रश्न-पत्र केवल अंग्रेज़ी में है (हिंदी खंड हिंदी में)। पेपर I और पेपर II, दोनों में 50% चाहिए। चुने गए उम्मीदवारों का फिर साक्षात्कार (50 अंक) और चिकित्सा परीक्षण होता है।',
    },
  mocksHelp: cls === 6
    ? { en: '200 questions, 200 marks, 150 minutes, in the order of the pattern above. Intelligence, Mathematics and GK can be read in English or Hindi at any time.', hi: '200 प्रश्न, 200 अंक, 150 मिनट, ऊपर के पैटर्न के क्रम में। बुद्धिमत्ता, गणित और सामान्य ज्ञान कभी भी अंग्रेज़ी या हिंदी में पढ़े जा सकते हैं।' }
    : { en: '200 questions, 200 marks, 150 minutes: Paper I (English, Hindi, Social Science) then Paper II (Mathematics, Science).', hi: '200 प्रश्न, 200 अंक, 150 मिनट: पहले पेपर I (अंग्रेज़ी, हिंदी, सामाजिक विज्ञान), फिर पेपर II (गणित, विज्ञान)।' },
  roadmapHelp: { en: 'A plan for about twelve weeks. Start wherever you are; the stages can overlap. Close to the test, go straight to the mocks.', hi: 'लगभग बारह सप्ताह की योजना। जहाँ हैं वहीं से शुरू कीजिए; चरण साथ-साथ चल सकते हैं। परीक्षा पास हो तो सीधे मॉक टेस्ट दीजिए।' },
  progress: { en: 'Your RMS CET progress', hi: 'आपकी RMS CET प्रगति' },
  progressEmpty: {
    en: `No RMS CET Class ${cls === 6 ? 'VI' : 'IX'} practice on this device yet. Your scores, subject accuracy, topics covered and a suggestion for what to practise next will appear here after your first quiz.`,
    hi: `इस डिवाइस पर अभी कोई RMS CET कक्षा ${cls} अभ्यास नहीं। पहले क्विज़ के बाद आपके अंक, विषयवार सटीकता, पढ़े गए विषय और अगले अभ्यास का सुझाव यहाँ दिखेगा।`,
  },
  originality: {
    en: 'Every practice question on this page is written by SchoolDhundo in the style of the RMS CET paper; none is an official or previous-year question, and practice scores do not predict selection. SchoolDhundo found no previous-year RMS CET question paper published on an official site, so none is offered here. After the test, NTA displays the question papers and provisional answer keys for challenge on its RMS CET website, linked here; SchoolDhundo does not copy them.',
    hi: 'इस पृष्ठ का हर अभ्यास प्रश्न SchoolDhundo ने RMS CET प्रश्न-पत्र की शैली में लिखा है; कोई भी प्रश्न आधिकारिक या पिछले वर्ष का नहीं है, और अभ्यास के अंक चयन का अनुमान नहीं हैं। SchoolDhundo को किसी आधिकारिक वेबसाइट पर RMS CET का पिछले वर्ष का कोई प्रश्न-पत्र नहीं मिला, इसलिए यहाँ कोई नहीं दिया गया। परीक्षा के बाद NTA अपनी RMS CET वेबसाइट पर प्रश्न-पत्र और अनंतिम उत्तर कुंजियाँ चुनौती के लिए दिखाता है, जिसका लिंक यहाँ है; SchoolDhundo उनकी नकल नहीं करता।',
  },
  guide: { en: 'Eligibility, dates and schools', hi: 'पात्रता, तिथियाँ और स्कूल' },
  noDates: { en: 'The dates are in the NTA bulletin linked below.', hi: 'तिथियाँ नीचे दिए NTA बुलेटिन में हैं।' },
  syllabus: { en: 'Syllabus', hi: 'पाठ्यक्रम' },
});

const P = (en: string, hi: string): Bi => ({ en, hi });
const ROWS: Record<6 | 9, [Bi, number, string][]> = {
  6: [[P('English', 'अंग्रेज़ी'), 50, '35% (qualifying)'], [P('Intelligence', 'बुद्धिमत्ता'), 50, '40%'], [P('Mathematics', 'गणित'), 50, '40%'], [P('General Knowledge', 'सामान्य ज्ञान'), 50, '40%']],
  9: [[P('Paper I · English', 'पेपर I · अंग्रेज़ी'), 50, '50% in Paper I'], [P('Paper I · Hindi', 'पेपर I · हिंदी'), 20, '50% in Paper I'],
    [P('Paper I · Social Science', 'पेपर I · सामाजिक विज्ञान'), 30, '50% in Paper I'], [P('Paper II · Mathematics', 'पेपर II · गणित'), 50, '50% in Paper II'],
    [P('Paper II · Science', 'पेपर II · विज्ञान'), 50, '50% in Paper II']],
};
const QUAL_HI: Record<string, string> = { '35% (qualifying)': '35% (केवल उत्तीर्ण)', '40%': '40%', '50% in Paper I': 'पेपर I में 50%', '50% in Paper II': 'पेपर II में 50%' };

/** The written test's sections exactly as the NTA RMS CET-2026 bulletin gives them. */
export function rmsPattern(cls: 6 | 9, lang: Lang) {
  const rows: PatternRow[] = ROWS[cls].map(([name, n, q], i) => ({
    label: `${i + 1}. ${name[lang]}`, questions: n, marks: n, minutes: '–', qualifying: lang === 'hi' ? QUAL_HI[q] : q,
  }));
  return { rows, total: { questions: 200, marks: 200, minutes: '150 min' } };
}

const config = (cls: 6 | 9): PrepConfig => ({
  exam: RMS_EXAM,
  level: cls === 6 ? RMS_LEVEL_6 : RMS_LEVEL_9,
  setPrefix: `rms-cet-class${cls}-`,
  chipsBy: 'chapter',
  guidePath: RMS_GUIDE,
  hindiFilter: false,
  bankLanguages: cls === 6 ? 'English + हिन्दी' : 'English',
  setCounts: true,
  docTitle: `RMS CET Mock Test for Class ${cls}: Free Practice | Rashtriya Military Schools`,
  breadcrumb: 'Rashtriya Military Schools (RMS)',
  firstMock: `rms-cet-class${cls}-mock-1`,
  T: text(cls),
  sections: cls === 6 ? SECTIONS_6 : SECTIONS_9,
  roadmap: roadmap(cls),
  heroStats: [[200, JT.questions], [200, JT.marks], ['150 min', JT.minutes]],
  examDateFallback: { en: '13 December 2026 (NTA bulletin)', hi: '13 दिसंबर 2026 (NTA बुलेटिन)' },
  mockLine: (m, t) => `${m.questionCount} ${t(JT.questions)} · ${m.durationMinutes} min · 200 ${t(JT.marks)}`,
  links: [
    [NTA_RMS, { en: 'NTA RMS CET website (notices, admit card, answer keys)', hi: 'NTA की RMS CET वेबसाइट (सूचनाएँ, प्रवेश पत्र, उत्तर कुंजियाँ)' }],
    [RMS_BULLETIN, { en: 'RMS CET-2026 information bulletin (PDF)', hi: 'RMS CET-2026 सूचना बुलेटिन (PDF)' }],
    [CORRIGENDUM, { en: 'Corrigendum: revised Class IX Social Science syllabus (6 Nov 2026, PDF)', hi: 'शुद्धिपत्र: कक्षा 9 सामाजिक विज्ञान का संशोधित पाठ्यक्रम (6 नवंबर 2026, PDF)' }],
    [FAQ, { en: 'RMS CET-2026 FAQs (PDF)', hi: 'RMS CET-2026 सामान्य प्रश्न (PDF)' }],
    ['https://nta.ac.in/', { en: 'National Testing Agency', hi: 'राष्ट्रीय परीक्षा एजेंसी (NTA)' }],
  ],
  findSchools: { to: '/schools?network=RASHTRIYA_MILITARY_SCHOOL', label: { en: 'See the Rashtriya Military Schools', hi: 'राष्ट्रीय मिलिट्री स्कूल देखें' } },
  pattern: {
    year: cls === 6
      ? { en: 'Class VI, from the NTA RMS CET-2026 final information bulletin', hi: 'कक्षा 6, NTA के RMS CET-2026 अंतिम सूचना बुलेटिन से' }
      : { en: 'Class IX, from the NTA RMS CET-2026 final information bulletin', hi: 'कक्षा 9, NTA के RMS CET-2026 अंतिम सूचना बुलेटिन से' },
    sourceLabel: 'NTA RMS CET-2026 final information bulletin',
    sourceUrl: RMS_BULLETIN,
    checked: () => CHECKED,
    table: (lang) => rmsPattern(cls, lang),
  },
});

export const RMS_PREP_6 = config(6);
export const RMS_PREP_9 = config(9);
