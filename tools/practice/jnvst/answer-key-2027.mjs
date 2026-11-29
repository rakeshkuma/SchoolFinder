// Builds the content of the JNVST 2027 answer key page (/exams/jnvst/answer-key-2027) and writes the same JSON to the
// app (frontend/src/content/jnvstAnswerKey2027.json) and to the server (backend/src/main/resources/content/
// jnvst-answer-key-2027.json), which renders the page's head and its HTML for crawlers from it. Edit the text here and
// re-run; a backend test fails if the two copies differ.
//
//   node tools/practice/jnvst/answer-key-2027.mjs
//
// The answers were worked out by SchoolDhundo from the Set F booklet in Hindi (code CS276D HIND – F) of the test held on
// 28 November 2026: every calculation redone, every passage read in Hindi, every figure question compared with the
// scanned booklet, then all 80 checked a second time (28 Nov 2026). The booklet itself is not reproduced: NVS owns the
// paper and the copy we read was a third party's scan, so each question is described here in our own words, with the
// answer and why. Marking, qualifying marks and dates come from the NVS prospectus for JNVST 2027 and the site's exam data.
import fs from 'node:fs';
import path from 'node:path';
import { buildPdf } from './answer-key-files.mjs';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const OUT = ['frontend/src/content/jnvstAnswerKey2027.json', 'backend/src/main/resources/content/jnvst-answer-key-2027.json'];
const PROSPECTUS = 'https://cbseitms.rcil.gov.in/nvs/assets/pdf/Final_Prospectus_2027.pdf';
const PORTAL = 'https://cbseitms.rcil.gov.in/nvs/';
const PAPER_2026 = 'https://cbseitms.rcil.gov.in/nvs/assets/pdf/PYQ_English_2026.pdf';
const TITLE_MAX = 60, DESCRIPTION_MAX = 160; // as SeoHeadService sends them

// When the answers were checked against the booklet, when the page was first published, and when this text last changed
// (shown on the page and sent to search engines as dateModified).
const VERIFIED_ON = '2026-11-28';
const PUBLISHED_ON = '2026-11-29';
const UPDATED_AT = '2026-11-29T09:45:00+05:30';

// `analysis`: what each part of this booklet asked, from the 80 questions below (kinds and topics, no difficulty guesses).
const SECTIONS = [
  {
    id: 'mat', first: 1, last: 20, marks: 25, name: { en: 'Mental Ability', hi: 'मानसिक योग्यता' },
    analysis: {
      en: 'Five kinds of question, four of each: a missing number or letter group in a grid (1–4), figure series (5–8), figure completion (9–12), mirror and water images (13–16) and embedded figures (17–20).',
      hi: 'पाँच प्रकार के प्रश्न, हर प्रकार के चार: जाल में लुप्त संख्या या अक्षर-समूह (1–4), आकृति श्रृंखला (5–8), आकृति पूर्ति (9–12), दर्पण और जल प्रतिबिंब (13–16) तथा अंतर्निहित (छिपी) आकृतियाँ (17–20)।',
    },
  },
  {
    id: 'evs', first: 21, last: 40, marks: 25, name: { en: 'Environmental Studies (EVS)', hi: 'पर्यावरण अध्ययन' },
    analysis: {
      en: 'Fifteen general-knowledge questions (21–35): forms of water, Yoga Day, road safety, saving electricity, the rupee symbol, renewable energy, why food spoils, festivals and seasons, musical instruments, rivers and tributaries, India’s southernmost point, Phulkari embroidery, dams and reducing waste. Then a passage on “Vasudhaiva Kutumbakam” (the world is one family) with five questions (36–40).',
      hi: 'पंद्रह सामान्य-ज्ञान प्रश्न (21–35): जल के रूप, योग दिवस, सड़क सुरक्षा, बिजली की बचत, रुपये का चिह्न, नवीकरणीय ऊर्जा, भोजन क्यों खराब होता है, त्योहार और ऋतुएँ, वाद्य यंत्र, नदियाँ और सहायक नदियाँ, भारत का सबसे दक्षिणी बिंदु, फुलकारी कढ़ाई, बाँध और कचरा कम करना। फिर “वसुधैव कुटुम्बकम्” (पूरा विश्व एक परिवार) पर एक अनुच्छेद और उसके पाँच प्रश्न (36–40)।',
    },
  },
  {
    id: 'arith', first: 41, last: 60, marks: 25, name: { en: 'Arithmetic', hi: 'अंकगणित' },
    analysis: {
      en: 'Twenty calculation questions: fractions and simplifying expressions (42, 43, 53, 57); time in hours, minutes and seconds, and the clock (44, 47, 48, 58); perimeter and area (41, 50, 54); word problems with large multiplications (45, 52); multiples and factors (46, 60); and one each on angles (49), putting numbers in order (51), a bar graph (55), making numbers from digits (56) and millilitres to litres (59).',
      hi: 'बीस गणना वाले प्रश्न: भिन्न और व्यंजकों का सरलीकरण (42, 43, 53, 57); घंटे, मिनट, सेकंड में समय और घड़ी (44, 47, 48, 58); परिमाप और क्षेत्रफल (41, 50, 54); बड़ी संख्याओं के गुणा वाले इबारती प्रश्न (45, 52); गुणज और गुणनखंड (46, 60); और कोण (49), संख्याओं का क्रम (51), दंड आलेख (55), अंकों से संख्या बनाना (56) तथा मिलीलीटर से लीटर (59) पर एक-एक प्रश्न।',
    },
  },
  {
    id: 'lang', first: 61, last: 80, marks: 25, name: { en: 'Language', hi: 'भाषा' },
    analysis: {
      en: 'Four Hindi passages with five questions each: the Great Pyramid of Giza (61–65), cleanliness and health (66–70), Shivaji (71–75) and monkeys (76–80). Most questions ask what the passage says; three ask for a word’s meaning or opposite (62, 68, 78).',
      hi: 'चार हिंदी अनुच्छेद, हर एक पर पाँच प्रश्न: गीज़ा का महान पिरामिड (61–65), स्वच्छता और स्वास्थ्य (66–70), शिवाजी (71–75) और बंदर (76–80)। अधिकतर प्रश्न पूछते हैं कि अनुच्छेद में क्या लिखा है; तीन प्रश्न किसी शब्द का अर्थ या विलोम पूछते हैं (62, 68, 78)।',
    },
  },
];

// How each answer was checked. `figure`: compared with the scanned figure; `worked`: calculated step by step;
// `passage`: read in the Hindi passage; `fact`: a general-knowledge fact.
const CHECK = {
  figure: { en: 'Figure compared with the booklet', hi: 'आकृति को पुस्तिका से मिलाया' },
  worked: { en: 'Worked out step by step', hi: 'चरण-दर-चरण हल किया' },
  passage: { en: 'Read in the Hindi passage', hi: 'हिंदी अनुच्छेद में पढ़ा' },
  fact: { en: 'Checked as a fact', hi: 'तथ्य के रूप में जाँचा' },
};

// [number, check, answer letter, asks {en, hi}, answer {en, hi}, why {en, hi}]
const Q = [
  // ── Mental Ability (1–20) ──────────────────────────────────────────────────────────────────────────────────────
  [1, 'worked', 'B', ['Number grid: the missing number in the middle row (the other rows are 4 5 18 and 6 8 28).', 'संख्या-जाल: बीच की पंक्ति की लुप्त संख्या (बाकी पंक्तियाँ 4 5 18 और 6 8 28 हैं)।'],
    ['20', '20'],
    ['In each row (first + second) × 2 = third: (4 + 5) × 2 = 18 and (6 + 8) × 2 = 28, so (3 + 7) × 2 = 20.',
      'हर पंक्ति में (पहली + दूसरी) × 2 = तीसरी: (4 + 5) × 2 = 18 और (6 + 8) × 2 = 28, इसलिए (3 + 7) × 2 = 20।']],
  [2, 'worked', 'B', ['Letter–number grid (E4 H3 K3 / T2 ? Z3 / F3 I3 L2): the missing term.', 'अक्षर-संख्या जाल (E4 H3 K3 / T2 ? Z3 / F3 I3 L2): लुप्त पद।'],
    ['W4', 'W4'],
    ['Along each row the letter moves 3 places (T → W → Z). The number counts the straight strokes of the capital letter: E 4, H 3, K 3, T 2, Z 3, F 3, I 3, L 2, and W has 4. So the term is W4.',
      'हर पंक्ति में अक्षर 3 स्थान आगे बढ़ता है (T → W → Z)। संख्या बड़े अक्षर की सीधी रेखाएँ गिनती है: E 4, H 3, K 3, T 2, Z 3, F 3, I 3, L 2, और W में 4। इसलिए पद W4 है।']],
  [3, 'worked', 'B', ['Letter-pair grid (GI LN QS / CE HJ MO / KM PR ?): the missing pair.', 'अक्षर-जोड़ी जाल (GI LN QS / CE HJ MO / KM PR ?): लुप्त जोड़ी।'],
    ['UW', 'UW'],
    ['In each pair the second letter is two places after the first (K–M, P–R), and each pair starts five letters after the one before (K → P → U). The next pair is U and W.',
      'हर जोड़ी में दूसरा अक्षर पहले से दो स्थान आगे है (K–M, P–R), और हर जोड़ी पिछली से पाँच अक्षर आगे से शुरू होती है (K → P → U)। अगली जोड़ी U और W है।']],
  [4, 'worked', 'D', ['Letter-group grid (lm nop qrst / ab cde fghi / pq ? uvwx): the missing group.', 'अक्षर-समूह जाल (lm nop qrst / ab cde fghi / pq ? uvwx): लुप्त समूह।'],
    ['rst', 'rst'],
    ['Each row runs on through the alphabet in groups of 2, 3 and 4 letters: a b | c d e | f g h i. So p q | r s t | u v w x.',
      'हर पंक्ति वर्णमाला में 2, 3 और 4 अक्षरों के समूहों में आगे बढ़ती है: a b | c d e | f g h i। इसलिए p q | r s t | u v w x।']],
  [5, 'figure', 'D', ['Figure series: a triangle, a square and a five-sided figure; which comes next?', 'आकृति श्रेणी: त्रिभुज, वर्ग और पाँच भुजाओं वाली आकृति; अगली कौन-सी?'],
    ['A six-sided figure (hexagon)', 'छह भुजाओं वाली आकृति (षट्भुज)'],
    ['Each figure has one side more than the one before: 3, 4, 5, so the fourth has 6 sides. Only (D) is a hexagon; (A) has 8 sides.',
      'हर आकृति में पिछली से एक भुजा अधिक है: 3, 4, 5, इसलिए चौथी में 6 भुजाएँ होंगी। केवल (D) षट्भुज है; (A) में 8 भुजाएँ हैं।']],
  [6, 'figure', 'C', ['Figure series: small symbols in a rectangle (●, then ● □, then ● □ △).', 'आकृति श्रेणी: आयत में छोटे चिह्न (●, फिर ● □, फिर ● □ △)।'],
    ['Four symbols in the bottom-left corner', 'नीचे बाएँ कोने में चार चिह्न'],
    ['One symbol is added each time, so the fourth figure has four. The group also moves clockwise round the corners (top left, top right, bottom right), so it now sits bottom left: only (C).',
      'हर बार एक चिह्न जुड़ता है, इसलिए चौथी आकृति में चार होंगे। समूह कोनों में घड़ी की दिशा में भी घूमता है (ऊपर बाएँ, ऊपर दाएँ, नीचे दाएँ), इसलिए अब वह नीचे बाएँ होगा: केवल (C)।']],
  [7, 'figure', 'A', ['Figure series: a circle in eight parts with a + and a ⊠ moving round it.', 'आकृति श्रेणी: आठ भागों वाला वृत्त, जिसमें + और ⊠ घूमते हैं।'],
    ['+ and ⊠ at the bottom, either side of the vertical line', 'नीचे, खड़ी रेखा के दोनों ओर + और ⊠'],
    ['Both symbols move one part (45°) clockwise each time. After the third figure the + reaches the part just right of the bottom and the ⊠ the part just left of it, as in (A).',
      'दोनों चिह्न हर बार एक भाग (45°) घड़ी की दिशा में बढ़ते हैं। तीसरी आकृति के बाद + नीचे की रेखा के ठीक दाईं ओर और ⊠ ठीक बाईं ओर वाले भाग में पहुँचता है, जैसा (A) में है।']],
  [8, 'figure', 'D', ['Figure series: three lines (one ending in a small square, an arrow, one ending in a short bar).', 'आकृति श्रेणी: तीन रेखाएँ (एक के सिरे पर छोटा वर्ग, एक तीर, एक के सिरे पर छोटी खड़ी रेखा)।'],
    ['Square on the left, arrow pointing right, bar on the left', 'वर्ग बाईं ओर, तीर दाईं ओर, खड़ी रेखा बाईं ओर'],
    ['One line turns round each time, from the top down: first the square moved to the left end, then the arrow turned to point right, so now the bottom line’s bar moves to the left. (D) shows exactly that.',
      'हर बार ऊपर से नीचे क्रम में एक रेखा पलटती है: पहले वर्ग बाएँ सिरे पर गया, फिर तीर दाईं ओर मुड़ा, इसलिए अब नीचे की रेखा की खड़ी रेखा बाईं ओर जाएगी। (D) में ठीक यही है।']],
  [9, 'figure', 'C', ['Figure completion: the top part of a rectangle with a jagged lower edge is given.', 'आकृति पूर्ति: नीचे से टेढ़े-मेढ़े किनारे वाला आयत का ऊपरी भाग दिया है।'],
    ['The piece whose edge rises, runs flat, then dips in a V', 'वह भाग जिसका किनारा ऊपर उठता, सपाट चलता और फिर V में झुकता है'],
    ['The missing piece needs exactly the same edge: rising from the left, a flat stretch, a V-shaped dip, then the right side. Only (C) has that edge at the same width; together they make the full rectangle.',
      'लुप्त भाग का किनारा बिल्कुल वैसा ही होना चाहिए: बाईं ओर से ऊपर उठता, सपाट हिस्सा, V-आकार का गड्ढा, फिर दाईं भुजा। केवल (C) में यह किनारा उसी चौड़ाई में है; दोनों मिलकर पूरा आयत बनाते हैं।']],
  [10, 'figure', 'C', ['Figure completion: the lower part of a triangle with a cut top edge is given.', 'आकृति पूर्ति: कटे ऊपरी किनारे वाला त्रिभुज का निचला भाग दिया है।'],
    ['The top piece with a flat step, a notch and a point', 'सपाट हिस्से, खाँचे और नुकीले सिरे वाला ऊपरी भाग'],
    ['Extending the two slanting sides shows where the apex is. The top piece must fill the cut exactly: a flat step, a notch for the left peak, then a point for the dip. Only (C) matches at the same size; (A) has a notch in the middle.',
      'दोनों तिरछी भुजाओं को आगे बढ़ाने से शीर्ष मिलता है। ऊपरी भाग कटे किनारे को ठीक भरे: सपाट हिस्सा, बाईं चोटी के लिए खाँचा, फिर गड्ढे के लिए नुकीला सिरा। केवल (C) उसी आकार में मेल खाता है; (A) का खाँचा बीच में है।']],
  [11, 'figure', 'B', ['Figure completion: the bottom part of a rectangle with a wavy top edge is given.', 'आकृति पूर्ति: ऊपर से लहरदार किनारे वाला आयत का निचला भाग दिया है।'],
    ['The top piece with a point, a round bump, a flat stretch and a slope', 'नुकीले भाग, गोल उभार, सपाट हिस्से और ढलान वाला ऊपरी भाग'],
    ['The top piece needs the matching edge: a point into the V-notch, a round bump into the semicircular dip, a flat stretch, then a slope down to the right side. Only (B) has all four at the same width.',
      'ऊपरी भाग का किनारा मेल खाना चाहिए: V-खाँचे में जाता नुकीला भाग, अर्धवृत्ताकार गड्ढे में बैठता गोल उभार, सपाट हिस्सा, फिर दाईं भुजा तक ढलान। केवल (B) में ये चारों उसी चौड़ाई में हैं।']],
  [12, 'figure', 'B', ['Figure completion: a circle with a zigzag piece missing on the right.', 'आकृति पूर्ति: दाईं ओर से टेढ़ा-मेढ़ा भाग कटा हुआ वृत्त।'],
    ['The crescent whose left edge follows the zigzag', 'वह अर्धचंद्र भाग जिसका बायाँ किनारा टेढ़ी-मेढ़ी रेखा के साथ चलता है'],
    ['The missing piece’s left edge must follow the zigzag exactly: out to a point, in to a notch, out again, then straight down. (B) has that edge and its curve completes the circle; (C) has an extra tooth and (D) a different edge.',
      'लुप्त भाग का बायाँ किनारा टेढ़ी-मेढ़ी रेखा का ठीक पीछा करे: बाहर नुकीला सिरा, अंदर खाँचा, फिर बाहर, फिर सीधे नीचे। (B) में यही किनारा है और उसकी गोलाई वृत्त पूरा करती है; (C) में एक दाँता अधिक है और (D) का किनारा अलग है।']],
  [13, 'figure', 'C', ['Mirror image of the letters “bcd” with the mirror on the right (XY).', 'दाईं ओर (XY) रखे दर्पण में अक्षरों “bcd” का प्रतिबिम्ब।'],
    ['bɔd', 'bɔd'],
    ['A mirror on the right swaps left and right: the order of the letters reverses and each letter turns round. d becomes b, c becomes ɔ and b becomes d, so the image reads b ɔ d.',
      'दाईं ओर का दर्पण बायाँ-दायाँ उलट देता है: अक्षरों का क्रम उलटता है और हर अक्षर घूम जाता है। d का b, c का ɔ और b का d बनता है, इसलिए प्रतिबिम्ब b ɔ d है।']],
  [14, 'figure', 'D', ['Mirror image of a stick figure (● on its left, □ on its right, + below) with the mirror on the right.', 'दाईं ओर रखे दर्पण में एक आकृति का प्रतिबिम्ब (बाईं ओर ●, दाईं ओर □, नीचे +)।'],
    ['□ on the left, ● on the right, + below', 'बाईं ओर □, दाईं ओर ●, नीचे +'],
    ['Left and right swap: the dot goes to the right and the square to the left. The + below the crossing and the face stay where they are, because they look the same from both sides. Only (D) shows this.',
      'बायाँ और दायाँ बदलते हैं: बिंदु दाईं ओर और वर्ग बाईं ओर जाता है। क्रॉस के नीचे का + और चेहरा वहीं रहते हैं, क्योंकि वे दोनों ओर से एक जैसे हैं। केवल (D) में यही है।']],
  [15, 'figure', 'B', ['Water image of the letters “dR” (water line XY below).', 'नीचे (XY) जल स्तर होने पर अक्षरों “dR” का जल प्रतिबिम्ब।'],
    ['The letters turned upside down, left and right unchanged', 'अक्षर ऊपर-नीचे उलटे, बायाँ-दायाँ वही'],
    ['A water image turns the figure upside down but keeps left and right: the d becomes a q-shape (stem on the right, loop at the top) and the R keeps its stem on the left, with the loop at the bottom and the leg pointing up. That is (B); (A) is the figure turned half round, not a water image.',
      'जल प्रतिबिम्ब आकृति को ऊपर-नीचे उलटता है, पर बायाँ-दायाँ वही रहता है: d का आकार q जैसा हो जाता है (खड़ी रेखा दाईं ओर, गोला ऊपर) और R की खड़ी रेखा बाईं ओर रहती है, गोला नीचे और टाँग ऊपर। यह (B) है; (A) आकृति को आधा घुमाने से बनता है, जल प्रतिबिम्ब नहीं है।']],
  [16, 'figure', 'D', ['Water image of a 2 × 2 grid (↔ □ on top, + ○ below).', '2 × 2 जाल (ऊपर ↔ □, नीचे + ○) का जल प्रतिबिम्ब।'],
    ['+ ○ on top, ↔ □ below', 'ऊपर + ○, नीचे ↔ □'],
    ['Turned upside down, the two rows swap: + ○ goes to the top and ↔ □ to the bottom, each symbol keeping its side. These symbols look the same upside down. That is (D).',
      'ऊपर-नीचे उलटने पर दोनों पंक्तियाँ बदल जाती हैं: + ○ ऊपर और ↔ □ नीचे आते हैं, हर चिह्न अपनी ओर रहता है। ये चिह्न उलटने पर भी वैसे ही दिखते हैं। यह (D) है।']],
  [17, 'figure', 'C', ['Embedded figure: a four-sided shape with a straight left side, a long top and a slanting right side.', 'छिपी आकृति: सीधी बाईं भुजा, लंबी ऊपरी भुजा और तिरछी दाईं भुजा वाली चतुर्भुज आकृति।'],
    ['The figure with the rectangle and the roof', 'आयत और छत वाली आकृति'],
    ['In (C) the rectangle’s top and left sides, its bottom up to the roof and the roof’s left slope form exactly this shape, the same way up. In (B) and (D) the slant runs the other way.',
      '(C) में आयत की ऊपरी और बाईं भुजा, छत तक उसकी निचली भुजा और छत की बाईं ढलान ठीक यही आकृति बनाती हैं, उसी दिशा में। (B) और (D) में ढलान उलटी दिशा में है।']],
  [18, 'figure', 'D', ['Embedded figure: a left-pointing triangle with a line from the middle of its base.', 'छिपी आकृति: बाईं ओर इशारा करता त्रिभुज, जिसके आधार के बीच से एक रेखा निकलती है।'],
    ['The rectangle with the triangle and the middle line', 'त्रिभुज और बीच की रेखा वाला आयत'],
    ['(D) has the triangle on the left and the middle line running right from its base. (A) and (C) have the triangle but no such line.',
      '(D) में बाईं ओर त्रिभुज है और उसके आधार के बीच से दाईं ओर जाती रेखा है। (A) और (C) में त्रिभुज तो है, पर यह रेखा नहीं।']],
  [19, 'figure', 'A', ['Embedded figure: an upright line, a short line from its middle, and two arms opening to the right.', 'छिपी आकृति: एक खड़ी रेखा, उसके बीच से छोटी रेखा, और दाईं ओर खुलती दो भुजाएँ।'],
    ['The diamond with crossing lines', 'काटती रेखाओं वाला हीरा (चतुर्भुज)'],
    ['In (A) the diamond’s upright diagonal, the short middle line and the two arms opening to the right make this figure. In the other options the arms do not start from the end of the middle line.',
      '(A) में हीरे का खड़ा विकर्ण, बीच की छोटी रेखा और दाईं ओर खुलती दो भुजाएँ यह आकृति बनाती हैं। बाकी विकल्पों में भुजाएँ बीच की रेखा के सिरे से शुरू नहीं होतीं।']],
  [20, 'figure', 'B', ['Embedded figure: an “R” shape (an upright line, a round loop at the top right, a slanting leg).', 'छिपी आकृति: “R” जैसी आकृति (खड़ी रेखा, ऊपर दाईं ओर गोल लूप, तिरछी टाँग)।'],
    ['The oval with the vertical line and the slanting lines', 'खड़ी और तिरछी रेखाओं वाला अंडाकार'],
    ['In (B) the vertical line, the right half of the oval and the line slanting down to the right from the oval form this R at the same size. (C) and (D) have no line slanting down to the right from the loop.',
      '(B) में खड़ी रेखा, अंडाकार का दायाँ आधा भाग और अंडाकार से दाईं ओर नीचे जाती रेखा उसी आकार का R बनाती हैं। (C) और (D) में लूप से दाईं ओर नीचे जाती रेखा नहीं है।']],

  // ── Environmental Studies (21–40) ─────────────────────────────────────────────────────────────────────────────
  [21, 'fact', 'B', ['Which pair (form of water – description) is matched correctly?', 'कौन-सा युग्म (जल का रूप – विवरण) सही सुमेलित है?'],
    ['Ice – the solid form of water', 'बर्फ – जल का ठोस रूप'],
    ['Ice is water in solid form. A stream is surface water, not groundwater; sea water is liquid, not vapour; and rainwater is fresh, not salty.',
      'बर्फ जल का ठोस रूप है। धारा सतह का जल है, भूमिगत जल नहीं; सागर का जल द्रव है, वाष्प नहीं; और वर्षाजल खारा नहीं होता।']],
  [22, 'fact', 'A', ['In 2014 the United Nations declared 21 June as International ___ Day.', 'संयुक्त राष्ट्र ने 2014 में 21 जून को अंतर्राष्ट्रीय ___ दिवस घोषित किया।'],
    ['Yoga', 'योग'],
    ['The UN General Assembly proclaimed 21 June as the International Day of Yoga in December 2014; it has been observed since 2015.',
      'संयुक्त राष्ट्र महासभा ने दिसंबर 2014 में 21 जून को अंतर्राष्ट्रीय योग दिवस घोषित किया; यह 2015 से मनाया जाता है।']],
  [23, 'fact', 'C', ['The safest way for a pedestrian to cross a road.', 'पैदल यात्री के लिए सड़क पार करने का सबसे सुरक्षित तरीका।'],
    ['Use the zebra crossing', 'ज़ेब्रा क्रॉसिंग का उपयोग करना'],
    ['Zebra crossings are marked for pedestrians, and vehicles must give way there. Crossing between parked vehicles or running across a busy road is unsafe.',
      'ज़ेब्रा क्रॉसिंग पैदल यात्रियों के लिए बनी है और वहाँ वाहनों को रुककर रास्ता देना होता है। खड़ी गाड़ियों के बीच से या व्यस्त सड़क पर दौड़कर पार करना असुरक्षित है।']],
  [24, 'fact', 'B', ['The best example of saving electricity.', 'बिजली बचाने का सबसे अच्छा उदाहरण।'],
    ['Switching off the fan when leaving the room', 'कमरे से बाहर जाते समय पंखा बंद करना'],
    ['Switching off a fan nobody is using saves electricity; the other choices all waste it.',
      'जिस पंखे का कोई उपयोग नहीं कर रहा, उसे बंद करने से बिजली बचती है; बाकी सभी विकल्प बिजली बर्बाद करते हैं।']],
  [25, 'fact', 'C', ['The symbol of the Indian currency.', 'भारतीय मुद्रा का प्रतीक।'],
    ['₹', '₹'],
    ['₹ is the Indian rupee sign, adopted in 2010. € is the euro, $ the dollar and ¥ the yen.',
      '₹ भारतीय रुपये का प्रतीक है, जो 2010 में अपनाया गया। € यूरो, $ डॉलर और ¥ येन का प्रतीक है।']],
  [26, 'fact', 'D', ['Which of these is renewable energy?', 'इनमें से नवीकरणीय ऊर्जा कौन-सी है?'],
    ['Energy from the Sun', 'सूर्य से उत्पन्न ऊर्जा'],
    ['Sunlight is never used up, so solar energy is renewable. Coal and petrol are fossil fuels that run out, and wood gets used faster than forests grow back.',
      'सूर्य का प्रकाश कभी समाप्त नहीं होता, इसलिए सौर ऊर्जा नवीकरणीय है। कोयला और पेट्रोल जीवाश्म ईंधन हैं जो खत्म हो जाते हैं, और लकड़ी उतनी तेज़ी से नहीं उगती जितनी तेज़ी से खर्च होती है।']],
  [27, 'fact', 'B', ['Food spoils because of the growth of ___.', '___ की वृद्धि के कारण भोजन दूषित होता है।'],
    ['Microorganisms (bacteria)', 'सूक्ष्मजीव (जीवाणु)'],
    ['Bacteria and fungi grow on food and spoil it. Vitamins and minerals are nutrients, and spices are added for flavour.',
      'जीवाणु और कवक भोजन पर पनपकर उसे खराब करते हैं। विटामिन और खनिज पोषक तत्व हैं, और मसाले स्वाद के लिए डाले जाते हैं।']],
  [28, 'fact', 'A', ['Which festival–season pair is matched correctly?', 'कौन-सा त्योहार–ऋतु युग्म सही सुमेलित है?'],
    ['Pongal – winter', 'पोंगल – शीत'],
    ['Pongal is celebrated in mid-January, in winter. Holi comes in spring, Diwali in autumn and Baisakhi in April, so the other pairs are wrong.',
      'पोंगल जनवरी के मध्य, शीत ऋतु में मनाया जाता है। होली वसंत में, दीवाली शरद में और बैसाखी अप्रैल में आती है, इसलिए बाकी युग्म गलत हैं।']],
  [29, 'fact', 'D', ['Which is NOT part of the drum (dhol) family of instruments?', 'कौन-सा वाद्य ‘ढोल’ वाद्यों के परिवार का नहीं है?'],
    ['Sitar', 'सितार'],
    ['The pakhawaj, khanjari and mridangam are all played by striking a stretched skin. The sitar is a string instrument.',
      'पखावज, खंजीरा और मृदंगम सभी तनी हुई खाल पर थाप देकर बजाए जाते हैं। सितार तार वाद्य है।']],
  [30, 'fact', 'B', ['The longest river in India.', 'भारत की सबसे लंबी नदी।'],
    ['Ganga', 'गंगा'],
    ['The Ganga, about 2,525 km long, is the longest river in India. The Godavari, Narmada and Kaveri are shorter.',
      'लगभग 2,525 किमी लंबी गंगा भारत की सबसे लंबी नदी है। गोदावरी, नर्मदा और कावेरी इससे छोटी हैं।']],
  [31, 'fact', 'D', ['The southernmost point of mainland India.', 'भारत की मुख्य-भूमि का सबसे दक्षिणी बिंदु।'],
    ['Kanyakumari', 'कन्याकुमारी'],
    ['Kanyakumari in Tamil Nadu is the southern tip of the mainland. (Indira Point in the Nicobar Islands is further south, but it is not on the mainland.)',
      'तमिलनाडु का कन्याकुमारी मुख्य-भूमि का दक्षिणी छोर है। (निकोबार द्वीप समूह का इंदिरा पॉइंट और दक्षिण में है, पर वह मुख्य-भूमि पर नहीं है।)']],
  [32, 'fact', 'C', ['What best describes tributaries?', 'उप-नदियों (सहायक नदियों) को सबसे अच्छी तरह क्या समझाता है?'],
    ['Streams that join a river', 'धाराएँ जो नदी में मिलती हैं'],
    ['A tributary is a stream or smaller river that flows into a bigger river.',
      'सहायक नदी वह धारा या छोटी नदी है जो किसी बड़ी नदी में मिलती है।']],
  [33, 'fact', 'C', ['Phulkari embroidery originally belongs to which state?', '‘फुलकारी’ कढ़ाई मूल रूप से किस राज्य की है?'],
    ['Punjab', 'पंजाब'],
    ['Phulkari, literally “flower work”, is the traditional embroidery of Punjab.',
      'फुलकारी, यानी “फूलों का काम”, पंजाब की पारंपरिक कढ़ाई है।']],
  [34, 'fact', 'B', ['Uses of dams: growing crops, tourism and ___?', 'बाँध के उपयोग: फसल उगाना, पर्यटन और ___?'],
    ['Generating electricity', 'विद्युत उत्पादन'],
    ['Dams store water for irrigation and turn it into hydroelectricity; the other choices are not uses of a dam.',
      'बाँध सिंचाई के लिए पानी रोकते हैं और उससे जलविद्युत बनाते हैं; बाकी विकल्प बाँध के उपयोग नहीं हैं।']],
  [35, 'fact', 'C', ['Which activity helps to reduce waste?', 'कौन-सी क्रिया अपशिष्ट (कचरा) कम करने में सहायक है?'],
    ['Recycling paper', 'कागज़ का पुनर्चक्रण'],
    ['Recycling turns used paper into new paper, so less ends up as rubbish. Disposable cups and plastic bottles add waste, and burning rubbish pollutes the air.',
      'पुनर्चक्रण से पुराने कागज़ से नया कागज़ बनता है, इसलिए कम कचरा बनता है। डिस्पोज़ेबल कप और प्लास्टिक बोतलें कचरा बढ़ाती हैं, और कूड़ा जलाने से हवा प्रदूषित होती है।']],
  [36, 'passage', 'C', ['Passage on “Vasudhaiva Kutumbakam”: why is the Earth special?', '“वसुधैव कुटुम्बकम्” अनुच्छेद: पृथ्वी विशेष क्यों है?'],
    ['It is known for life', 'यह जीवन के लिए जानी जाती है'],
    ['The passage says the Earth is the only planet where life is possible.',
      'अनुच्छेद कहता है कि पृथ्वी अकेला ऐसा ग्रह है जिस पर जीवन संभव है।']],
  [37, 'passage', 'B', ['What does “Vasudhaiva Kutumbakam” mean?', '“वसुधैव कुटुम्बकम्” का अर्थ क्या है?'],
    ['The whole world is one family', 'पूरी दुनिया एक परिवार है'],
    ['The passage explains the idea as seeing the whole world as one family.',
      'अनुच्छेद इस विचार को पूरी दुनिया को एक परिवार मानने के रूप में समझाता है।']],
  [38, 'passage', 'B', ['Why is the Earth called “our shared home”?', 'पृथ्वी को “हमारा साझा घर” क्यों कहा जाता है?'],
    ['Because we take care of our Earth', 'क्योंकि हम अपनी पृथ्वी की देखभाल करते हैं'],
    ['The passage calls the Earth our shared home, a gift we must look after and protect for ourselves, for others and for the future. Of the choices, only this one is about caring for the Earth.',
      'अनुच्छेद पृथ्वी को हमारा साझा घर और एक उपहार कहता है, जिसकी देखभाल और संरक्षण हमें अपने, दूसरों और भविष्य के लिए करना है। विकल्पों में केवल यही पृथ्वी की देखभाल की बात करता है।']],
  [39, 'passage', 'D', ['Why should we see the world as one family?', 'हमें दुनिया को एक परिवार की तरह क्यों देखना चाहिए?'],
    ['To respect and care for everyone', 'सभी के सम्मान और देखभाल के लिए'],
    ['The passage says that seeing the world as one family teaches us to care for, respect and love one another.',
      'अनुच्छेद कहता है कि दुनिया को एक परिवार की तरह देखने से हम एक-दूसरे की देखभाल, सम्मान और प्रेम करना सीखते हैं।']],
  [40, 'passage', 'A', ['Why should we take care of the Earth?', 'हमें पृथ्वी की देखभाल क्यों करनी चाहिए?'],
    ['Because it has sheltered people and nature', 'क्योंकि पृथ्वी ने मानव और प्रकृति को आश्रय दिया है'],
    ['The passage says the Earth has sheltered and nourished human, animal and plant life for thousands of years.',
      'अनुच्छेद कहता है कि पृथ्वी ने हज़ारों वर्षों से मानव, पशु और वनस्पति जीवन को आश्रय दिया है और उसका पोषण किया है।']],

  // ── Arithmetic (41–60) ─────────────────────────────────────────────────────────────────────────────────────────
  [41, 'worked', 'A', ['A park 40 m long and 20 m wide; a player runs 4 rounds of its boundary. How far?', '40 मीटर लंबे, 20 मीटर चौड़े पार्क की सीमा के 4 चक्कर। कुल दूरी?'],
    ['480 m', '480 मीटर'],
    ['Perimeter = 2 × (40 + 20) = 120 m. Four rounds = 4 × 120 = 480 m.',
      'परिमाप = 2 × (40 + 20) = 120 मीटर। चार चक्कर = 4 × 120 = 480 मीटर।']],
  [42, 'worked', 'C', ['Simplify 1/17 × (18 + 19 − 5 + 1/9).', '1/17 × (18 + 19 − 5 + 1/9) को सरल कीजिए।'],
    ['289/153', '289/153'],
    ['18 + 19 − 5 = 32, and 32 + 1/9 = 289/9. Then 1/17 × 289/9 = 289/153 (which is 17/9).',
      '18 + 19 − 5 = 32, और 32 + 1/9 = 289/9। फिर 1/17 × 289/9 = 289/153 (यानी 17/9)।']],
  [43, 'worked', 'A', ['259/17 + 33/51 − 80/85 = ?', '259/17 + 33/51 − 80/85 = ?'],
    ['254/17', '254/17'],
    ['33/51 = 11/17 and 80/85 = 16/17. So 259/17 + 11/17 − 16/17 = 254/17.',
      '33/51 = 11/17 और 80/85 = 16/17। इसलिए 259/17 + 11/17 − 16/17 = 254/17।']],
  [44, 'worked', 'B', ['What part of a full turn does the minute hand make in 45 minutes?', 'मिनट की सुई 45 मिनट में पूर्ण घुमाव का कितना भाग घूमती है?'],
    ['3/4 of a full turn', 'पूर्ण घुमाव का 3/4'],
    ['A full turn takes 60 minutes, so 45 minutes is 45/60 = 3/4 of a turn.',
      'पूरा घुमाव 60 मिनट में होता है, इसलिए 45 मिनट = 45/60 = 3/4 घुमाव।']],
  [45, 'worked', 'B', ['28 flats are sold at ₹56,240 each. Total amount?', '28 फ्लैट ₹56,240 प्रति फ्लैट की दर से बिके। कुल राशि?'],
    ['₹15,74,720', '₹15,74,720'],
    ['56,240 × 28 = 56,240 × 20 + 56,240 × 8 = 11,24,800 + 4,49,920 = 15,74,720.',
      '56,240 × 28 = 56,240 × 20 + 56,240 × 8 = 11,24,800 + 4,49,920 = 15,74,720।']],
  [46, 'worked', 'A', ['The first three common multiples of 4 and 12.', '4 और 12 के प्रथम तीन उभयनिष्ठ गुणज।'],
    ['12, 24, 36', '12, 24, 36'],
    ['Every multiple of 12 is also a multiple of 4, so the common multiples are 12, 24, 36 … (20 and 28 are not multiples of 12).',
      '12 का हर गुणज 4 का भी गुणज है, इसलिए उभयनिष्ठ गुणज 12, 24, 36 … हैं (20 और 28, 12 के गुणज नहीं हैं)।']],
  [47, 'worked', 'A', ['How many seconds are there in 14 hours 18 minutes?', '14 घंटे 18 मिनट में कितने सेकंड होते हैं?'],
    ['51,480 seconds', '51,480 सेकंड'],
    ['14 h = 14 × 3,600 = 50,400 s and 18 min = 18 × 60 = 1,080 s; together 51,480 s.',
      '14 घंटे = 14 × 3,600 = 50,400 सेकंड और 18 मिनट = 18 × 60 = 1,080 सेकंड; कुल 51,480 सेकंड।']],
  [48, 'worked', 'A', ['8887 hours = __ year __ days __ hours.', '8887 घंटे = __ वर्ष __ दिन __ घंटे।'],
    ['1 year, 5 days, 7 hours', '1 वर्ष, 5 दिन, 7 घंटे'],
    ['8887 ÷ 24 = 370 days and 7 hours (370 × 24 = 8880). 370 days = 1 year (365 days) + 5 days.',
      '8887 ÷ 24 = 370 दिन और 7 घंटे (370 × 24 = 8880)। 370 दिन = 1 वर्ष (365 दिन) + 5 दिन।']],
  [49, 'worked', 'C', ['A bicycle is turned through 3/8 of a full turn. What kind of angle is that?', 'साइकिल को पूर्ण घुमाव का 3/8 भाग घुमाया गया। यह किस प्रकार का कोण है?'],
    ['Obtuse angle', 'अधिक कोण'],
    ['3/8 × 360° = 135°, which is between 90° and 180°: an obtuse angle.',
      '3/8 × 360° = 135°, जो 90° और 180° के बीच है: अधिक कोण।']],
  [50, 'worked', 'C', ['A rectangular plot has area 180 m² and length 15 m. Its perimeter?', 'एक आयताकार भूखंड का क्षेत्रफल 180 वर्ग मीटर और लंबाई 15 मीटर है। परिमाप?'],
    ['54 m', '54 मीटर'],
    ['Width = 180 ÷ 15 = 12 m. Perimeter = 2 × (15 + 12) = 54 m.',
      'चौड़ाई = 180 ÷ 15 = 12 मीटर। परिमाप = 2 × (15 + 12) = 54 मीटर।']],
  [51, 'worked', 'B', ['Which set of numbers is in ascending order?', 'कौन-सी संख्याएँ आरोही (बढ़ते) क्रम में हैं?'],
    ['305218, 305812, 350218, 350812', '305218, 305812, 350218, 350812'],
    ['Compare from the left: numbers starting 305… are smaller than those starting 350…, and 305218 < 305812, 350218 < 350812.',
      'बाईं ओर से तुलना कीजिए: 305… से शुरू होने वाली संख्याएँ 350… वाली से छोटी हैं, और 305218 < 305812, 350218 < 350812।']],
  [52, 'worked', 'B', ['A pump removes 8450 litres an hour and runs 12 hours a day. How much in 5 days?', 'एक इंजन प्रति घंटे 8450 लीटर पानी निकालता है और प्रतिदिन 12 घंटे चलता है। 5 दिन में कितना?'],
    ['5,07,000 litres', '5,07,000 लीटर'],
    ['8450 × 12 = 1,01,400 litres a day, and × 5 days = 5,07,000 litres.',
      '8450 × 12 = 1,01,400 लीटर प्रतिदिन, और × 5 दिन = 5,07,000 लीटर।']],
  [53, 'worked', 'A', ['Simplify 50 − [20 + {20 − (8 ÷ 2)}].', '50 − [20 + {20 − (8 ÷ 2)}] को सरल कीजिए।'],
    ['14', '14'],
    ['Innermost bracket first: 8 ÷ 2 = 4; 20 − 4 = 16; 20 + 16 = 36; 50 − 36 = 14.',
      'सबसे भीतरी कोष्ठक से: 8 ÷ 2 = 4; 20 − 4 = 16; 20 + 16 = 36; 50 − 36 = 14।']],
  [54, 'worked', 'A', ['A rectangle has perimeter 932 cm and width 320 cm. Its length?', 'एक आयत का परिमाप 932 सेमी और चौड़ाई 320 सेमी है। लंबाई?'],
    ['146 cm', '146 सेमी'],
    ['Length + width = 932 ÷ 2 = 466 cm, so length = 466 − 320 = 146 cm.',
      'लंबाई + चौड़ाई = 932 ÷ 2 = 466 सेमी, इसलिए लंबाई = 466 − 320 = 146 सेमी।']],
  [55, 'worked', 'B', ['Bar graph of five kinds of fruit trees: by how many are the mango trees fewer than the apple and jackfruit trees together?', 'पाँच प्रकार के फल-वृक्षों का दंड ग्राफ: आम के वृक्ष, सेब और कटहल के कुल वृक्षों से कितने कम हैं?'],
    ['360', '360'],
    ['From the graph: mango 80, apple 200, jackfruit 240. Apple + jackfruit = 440, and 440 − 80 = 360.',
      'ग्राफ से: आम 80, सेब 200, कटहल 240। सेब + कटहल = 440, और 440 − 80 = 360।']],
  [56, 'worked', 'C', ['A = largest 4-digit number from 2, 3, 5, 6; B = smallest 3-digit number from 8, 6, 9. A + B?', 'A = 2, 3, 5, 6 से बनी सबसे बड़ी 4-अंकीय संख्या; B = 8, 6, 9 से बनी सबसे छोटी 3-अंकीय संख्या। A + B?'],
    ['7221', '7221'],
    ['A = 6532 (digits in decreasing order) and B = 689 (increasing order). 6532 + 689 = 7221.',
      'A = 6532 (अंक घटते क्रम में) और B = 689 (बढ़ते क्रम में)। 6532 + 689 = 7221।']],
  [57, 'worked', 'B', ['What must be added to 47/30 to get 57/30?', '47/30 में क्या जोड़ने पर 57/30 प्राप्त होता है?'],
    ['1/3', '1/3'],
    ['57/30 − 47/30 = 10/30 = 1/3.', '57/30 − 47/30 = 10/30 = 1/3।']],
  [58, 'worked', 'C', ['Went out at 4:30 pm and came back 2 hours 40 minutes later. At what time?', 'शाम 4:30 बजे बाहर गया और 2 घंटे 40 मिनट बाद लौटा। कितने बजे?'],
    ['7:10 pm', 'शाम 7:10 बजे'],
    ['4:30 + 2 hours = 6:30, and 6:30 + 40 minutes = 7:10 pm.', '4:30 + 2 घंटे = 6:30, और 6:30 + 40 मिनट = शाम 7:10।']],
  [59, 'worked', 'B', ['1800 mL and 3200 mL of milk together, in litres?', '1800 मिलीलीटर और 3200 मिलीलीटर दूध, कुल कितने लीटर?'],
    ['5 litres', '5 लीटर'],
    ['1800 + 3200 = 5000 mL = 5 litres (1 litre = 1000 mL).', '1800 + 3200 = 5000 मिलीलीटर = 5 लीटर (1 लीटर = 1000 मिलीलीटर)।']],
  [60, 'worked', 'B', ['The sum of all factors of 44.', '44 के सभी गुणनखंडों का योग।'],
    ['84', '84'],
    ['The factors of 44 are 1, 2, 4, 11, 22 and 44; their sum is 84.', '44 के गुणनखंड 1, 2, 4, 11, 22 और 44 हैं; इनका योग 84 है।']],

  // ── Language (61–80) ───────────────────────────────────────────────────────────────────────────────────────────
  [61, 'passage', 'C', ['Passage 1 (the Great Pyramid of Giza): the Great Pyramid is ___.', 'अनुच्छेद 1 (गीज़ा का महान् पिरामिड): महान् पिरामिड ___ है।'],
    ['A remarkable historical landmark', 'एक अद्भुत ऐतिहासिक स्थलचिह्न'],
    ['The passage opens by calling it one of the world’s most remarkable historical landmarks.',
      'अनुच्छेद की शुरुआत में ही इसे विश्व के सबसे अद्भुत ऐतिहासिक स्थलचिह्नों में से एक कहा गया है।']],
  [62, 'passage', 'D', ['The meaning of “झुलसा देने वाला” (scorching).', '“झुलसा देने वाला” का अर्थ।'],
    ['Very hot', 'बहुत गर्म'],
    ['“झुलसा देने वाला” means hot enough to scorch: very hot.', '“झुलसा देने वाला” यानी इतना गर्म कि झुलसा दे: बहुत गर्म।']],
  [63, 'passage', 'A', ['The pyramid has shrunk about 9 metres from its original height because of ___.', 'महान् पिरामिड अपनी वास्तविक ऊँचाई से लगभग 9 मीटर ___ के कारण सिकुड़ गया है।'],
    ['The dry climate of the Sahara', 'सहारा की शुष्क जलवायु'],
    ['The passage gives the Sahara’s dry climate as the reason.', 'अनुच्छेद इसका कारण सहारा की शुष्क जलवायु बताता है।']],
  [64, 'passage', 'C', ['Why was the pyramid covered with polished limestone?', 'पिरामिड को पॉलिश किए चूना-पत्थर से क्यों ढका गया था?'],
    ['So that it would shine in the bright sun', 'ताकि सूरज की तेज़ धूप में भी चमकता रहे'],
    ['The passage says it was covered with polished limestone so that it would shine even in strong sunlight.',
      'अनुच्छेद के अनुसार इसे पॉलिश किए चूना-पत्थर से ढका गया ताकि यह सूरज की तेज़ धूप में भी चमकता रहे।']],
  [65, 'passage', 'D', ['Who are Egyptologists (मिस्र-विद्याविद्)?', 'मिस्र-विद्याविद् कौन हैं?'],
    ['Scientists who study ancient Egypt', 'प्राचीन मिस्र का अध्ययन करने वाले वैज्ञानिक'],
    ['The passage itself explains the word: scientists who study ancient Egypt.',
      'अनुच्छेद स्वयं इस शब्द को समझाता है: प्राचीन मिस्र का अध्ययन करने वाले वैज्ञानिक।']],
  [66, 'passage', 'C', ['Passage 2 (cleanliness): what is essential for staying healthy?', 'अनुच्छेद 2 (स्वच्छता): स्वस्थ रहने के लिए क्या अनिवार्य है?'],
    ['Cleanliness', 'स्वच्छता'],
    ['The first line says cleanliness is essential for good health.', 'पहली पंक्ति कहती है कि अच्छे स्वास्थ्य के लिए स्वच्छता अनिवार्य है।']],
  [67, 'passage', 'C', ['According to the passage, how does blood become impure?', 'अनुच्छेद के अनुसार रक्त किस प्रकार अशुद्ध होता है?'],
    ['By not keeping the skin clean', 'त्वचा को स्वच्छ न रखने से'],
    ['The passage says a daily bath keeps the skin and body clean so that the blood does not become impure.',
      'अनुच्छेद कहता है कि त्वचा और शरीर को स्वच्छ रखने के लिए प्रतिदिन स्नान ज़रूरी है ताकि रक्त अशुद्ध न हो।']],
  [68, 'passage', 'A', ['The opposite of “घातक” (deadly).', '“घातक” शब्द का विलोम।'],
    ['सुरक्षित (safe)', 'सुरक्षित'],
    ['“घातक” means deadly or dangerous, so its opposite is “सुरक्षित”, safe. “हानिकारक” and “जोखिमपूर्ण” mean almost the same as “घातक”.',
      '“घातक” का अर्थ है जानलेवा या खतरनाक, इसलिए विलोम “सुरक्षित” है। “हानिकारक” और “जोखिमपूर्ण” लगभग “घातक” जैसे ही अर्थ वाले हैं।']],
  [69, 'passage', 'C', ['According to the passage, how can a person gain self-respect?', 'अनुच्छेद के आधार पर एक व्यक्ति आत्मसम्मान कैसे प्राप्त कर सकता है?'],
    ['By adopting cleanliness', 'स्वच्छता अपनाकर'],
    ['The passage ends by saying a clean body and a clean home give self-respect and the respect of others.',
      'अनुच्छेद के अंत में कहा गया है कि स्वच्छ शरीर और स्वच्छ घर आत्मसम्मान देते हैं और दूसरों से सम्मान भी दिलाते हैं।']],
  [70, 'passage', 'B', ['Dirt causes ___.', 'गंदगी से ___ होता/होती है।'],
    ['Illness', 'बीमारी'],
    ['The passage calls dirt and an unclean body the mother of diseases.', 'अनुच्छेद गंदगी और अस्वच्छ शरीर को बीमारियों की जननी कहता है।']],
  [71, 'passage', 'A', ['Passage 3 (Shivaji): Shivaji was ___.', 'अनुच्छेद 3 (शिवाजी): शिवाजी ___ थे।'],
    ['The true founder of the Maratha nation', 'मराठा राष्ट्र के वास्तविक संस्थापक'],
    ['The first sentence calls him the real founder of the Maratha nation.', 'पहला वाक्य उन्हें मराठा राष्ट्र का वास्तविक संस्थापक कहता है।']],
  [72, 'passage', 'C', ['Why is the year 1662 important?', 'वर्ष 1662 महत्त्वपूर्ण क्यों है?'],
    ['Shivaji freed the Marathas from the Bijapur kingdom', 'शिवाजी ने मराठाओं को बीजापुर के राज्य से मुक्त करवाया'],
    ['The passage says that in 1662 he first freed the Marathas from the Bijapur kingdom; the long struggle with Aurangzeb came after that.',
      'अनुच्छेद के अनुसार 1662 में उन्होंने सबसे पहले मराठाओं को बीजापुर के राज्य से मुक्त करवाया; औरंगज़ेब से लंबा संघर्ष उसके बाद शुरू हुआ।']],
  [73, 'passage', 'B', ['What title was Shivaji given?', 'शिवाजी को कौन-सी उपाधि प्रदान की गई?'],
    ['Chhatrapati', 'छत्रपति'],
    ['He was crowned Chhatrapati at Raigad in 1674.', '1674 में रायगढ़ में उनका छत्रपति के रूप में राज्याभिषेक हुआ।']],
  [74, 'passage', 'A', ['Which qualities describe Shivaji?', 'कौन-से गुण शिवाजी का वर्णन करते हैं?'],
    ['Fearless, active and clever', 'निडर, सक्रिय तथा चतुर'],
    ['The passage uses exactly these three words for him, in war and in rule; each other option leaves one out or adds another.',
      'अनुच्छेद युद्ध और शासन दोनों में उनके लिए ठीक यही तीन शब्द प्रयोग करता है; बाकी विकल्पों में कोई गुण छूटता है या दूसरा जुड़ता है।']],
  [75, 'passage', 'C', ['Who can be called a “national hero”?', 'किसे “राष्ट्रीय नायक” कहा जा सकता है?'],
    ['A nationalist, a patriot and a leader of the people', 'एक व्यक्ति जो राष्ट्रवादी, देशभक्त तथा जननायक है'],
    ['A national hero is honoured for serving the nation, not for wealth, land or business.',
      'राष्ट्रीय नायक वह है जिसे देश की सेवा के लिए सम्मान मिलता है, धन, ज़मीन या व्यवसाय के लिए नहीं।']],
  [76, 'passage', 'C', ['Passage 4 (monkeys): monkeys are very interesting because ___.', 'अनुच्छेद 4 (बंदर): बंदर बहुत दिलचस्प होते हैं क्योंकि ___।'],
    ['Of all animals, they resemble humans the most', 'सभी पशुओं में वे ही मनुष्य से सबसे अधिक मिलते-जुलते हैं'],
    ['The passage gives this reason in its first sentence.', 'अनुच्छेद का पहला वाक्य यही कारण बताता है।']],
  [77, 'passage', 'C', ['How are monkeys different from humans?', 'बंदर मनुष्य से भिन्न कैसे हैं?'],
    ['Monkeys have four hands', 'बंदर के पास चार हाथ होते हैं'],
    ['The passage says monkeys have a long tail and four hands instead of two hands and two feet.',
      'अनुच्छेद कहता है कि बंदरों की लंबी पूँछ होती है और दो हाथ व दो पैरों की जगह चार हाथ होते हैं।']],
  [78, 'passage', 'B', ['The opposite of “व्यवहार” (behaviour).', '“व्यवहार” शब्द का विलोम।'],
    ['दुर्व्यवहार (misbehaviour)', 'दुर्व्यवहार'],
    ['“व्यवहार” and “दुर्व्यवहार” are opposites; “आचरण” means almost the same as “व्यवहार”.',
      '“व्यवहार” का विलोम “दुर्व्यवहार” है; “आचरण” लगभग “व्यवहार” का ही समानार्थी है।']],
  [79, 'passage', 'C', ['Why can monkeys climb trees easily and quickly?', 'बंदर आसानी और तेज़ी से पेड़ पर क्यों चढ़ सकते हैं?'],
    ['They have four hands', 'उनके पास चार हाथ हैं'],
    ['The passage says that because they have four hands, they climb trees easily and quickly.',
      'अनुच्छेद कहता है कि चार हाथ होने के कारण वे बड़ी आसानी और तेज़ी से पेड़ पर चढ़ जाते हैं।']],
  [80, 'passage', 'D', ['Where do monkeys sleep at night?', 'बंदर रात को कहाँ सोते हैं?'],
    ['Up in the trees', 'पेड़ के ऊपर'],
    ['The last sentence says they sleep up in the trees at night.', 'अंतिम वाक्य कहता है कि वे रात को पेड़ के ऊपर ही सो जाते हैं।']],
];

const bi = ([en, hi]) => ({ en, hi });
const sectionOf = (n) => SECTIONS.find((s) => n >= s.first && n <= s.last).id;
const questions = Q.map(([n, check, answer, asks, ans, why]) => ({
  n, section: sectionOf(n), answer, check, asks: bi(asks), answerText: bi(ans), why: bi(why),
}));

const content = {
  path: '/exams/jnvst/answer-key-2027',
  exam: 'jnvst',
  cycle: 'JNVST-2027',
  verifiedOn: VERIFIED_ON,
  publishedOn: PUBLISHED_ON,
  updatedAt: UPDATED_AT,
  title: 'JNVST Answer Key 2027: Navodaya Class 6 Set F (28 Nov)',
  description: 'Unofficial JNVST 2027 Class 6 answer key for Set F (28 Nov 2026): all 80 answers explained in Hindi and English, and a marks calculator.',
  heading: {
    en: 'JNVST 2027 answer key: Class 6, Set F (28 November 2026)',
    hi: 'नवोदय (JNVST) 2027 उत्तर-कुंजी: कक्षा 6, सेट F (28 नवंबर 2026)',
  },
  intro: {
    en: 'All 80 answers to the Navodaya Vidyalaya Class 6 selection test held on 28 November 2026, booklet Set F (Hindi), each with a short explanation in Hindi and English, and a calculator for your expected marks. This key is prepared by SchoolDhundo; it is not the NVS answer key.',
    hi: '28 नवंबर 2026 को हुई नवोदय विद्यालय कक्षा 6 चयन परीक्षा, पुस्तिका सेट F (हिंदी), के सभी 80 उत्तर, हर एक की हिंदी और अंग्रेज़ी में छोटी व्याख्या के साथ, और संभावित अंक जानने का कैलकुलेटर। यह उत्तर-कुंजी SchoolDhundo ने तैयार की है; यह NVS की उत्तर-कुंजी नहीं है।',
  },
  facts: [
    [['Exam', 'परीक्षा'], ['JNVST 2027, Class 6 admission', 'JNVST 2027, कक्षा 6 में प्रवेश']],
    [['Held on', 'परीक्षा तिथि'], ['28 November 2026, 11:30 a.m.–1:30 p.m.', '28 नवंबर 2026, सुबह 11:30 से दोपहर 1:30']],
    [['Session', 'सत्र'], ['2027–28', '2027–28']],
    [['Booklet', 'पुस्तिका'], ['Set F, Hindi (code CS276D HIND – F)', 'सेट F, हिंदी (कोड CS276D HIND – F)']],
    [['Questions', 'प्रश्न'], ['80, in four parts of 20', '80, बीस-बीस के चार भाग']],
    [['Marks', 'अंक'], ['100: 1.25 for each correct answer, no negative marking', '100: हर सही उत्तर पर 1.25, गलत पर कोई कटौती नहीं']],
    [['Time', 'समय'], ['2 hours', '2 घंटे']],
    [['This key', 'यह कुंजी'], ['Unofficial, prepared by SchoolDhundo; not from NVS', 'अनौपचारिक, SchoolDhundo द्वारा तैयार; NVS की नहीं']],
  ].map(([l, v]) => ({ label: bi(l), value: bi(v) })),
  sections: SECTIONS,
  setNote: {
    en: 'Use this key only if your child’s booklet is Set F: the set letter is printed on the cover. Other sets of the same test may have the questions in a different order.',
    hi: 'यह कुंजी केवल तभी उपयोग करें जब बच्चे की पुस्तिका सेट F हो: सेट का अक्षर आवरण पृष्ठ पर छपा होता है। उसी परीक्षा के दूसरे सेट में प्रश्नों का क्रम अलग हो सकता है।',
  },
  sectionNote: {
    en: 'The booklet has four parts of 20 questions. For the qualifying marks, the NVS prospectus counts Mental Ability and EVS together as Section 1 (40 questions, 60 minutes).',
    hi: 'पुस्तिका में 20-20 प्रश्नों के चार भाग हैं। न्यूनतम (अर्हता) अंकों के लिए NVS का प्रॉस्पेक्टस मानसिक योग्यता और पर्यावरण अध्ययन को मिलाकर खंड 1 (40 प्रश्न, 60 मिनट) मानता है।',
  },
  method: {
    en: 'How we prepared it: we solved every question ourselves from the Set F booklet in Hindi. Calculations were worked out step by step, passages read in Hindi, and every Mental Ability question (1–20) checked against the printed grids and figures. All 80 answers were then checked a second time. We do not reproduce the booklet: each question is described here in our own words.',
    hi: 'हमने इसे कैसे तैयार किया: हमने सेट F की हिंदी पुस्तिका से हर प्रश्न स्वयं हल किया। गणनाएँ चरण-दर-चरण कीं, अनुच्छेद हिंदी में पढ़े, और मानसिक योग्यता का हर प्रश्न (1–20) छपे जालों और आकृतियों से मिलाया। फिर सभी 80 उत्तर दोबारा जाँचे। हम पुस्तिका को दोबारा नहीं छापते: हर प्रश्न यहाँ हमारे अपने शब्दों में बताया गया है।',
  },
  checks: CHECK,
  scoring: {
    perCorrect: 1.25,
    negative: 0,
    qualifying: [
      { label: { en: 'Section 1: Mental Ability + EVS (questions 1–40)', hi: 'खंड 1: मानसिक योग्यता + पर्यावरण अध्ययन (प्रश्न 1–40)' }, first: 1, last: 40, min: 14 },
      { label: { en: 'Arithmetic (questions 41–60)', hi: 'अंकगणित (प्रश्न 41–60)' }, first: 41, last: 60, min: 7 },
      { label: { en: 'Language (questions 61–80)', hi: 'भाषा (प्रश्न 61–80)' }, first: 61, last: 80, min: 7 },
    ],
    note: {
      en: 'Marks: 1.25 for each correct answer and nothing taken off for a wrong one (NVS prospectus). Qualifying marks: at least 14 in Section 1, 7 in Arithmetic and 7 in Language. If two candidates have the same total, the one with more marks in Mental Ability and EVS comes first.',
      hi: 'अंक: हर सही उत्तर पर 1.25 और गलत पर कोई कटौती नहीं (NVS प्रॉस्पेक्टस)। न्यूनतम अंक: खंड 1 में कम से कम 14, अंकगणित में 7 और भाषा में 7। दो उम्मीदवारों के कुल अंक बराबर हों तो मानसिक योग्यता और पर्यावरण अध्ययन में अधिक अंक वाले को वरीयता मिलती है।',
    },
    disclaimer: {
      en: 'This is an estimated score based on an independently prepared answer key. The official examination result may differ. Selection also depends on the district’s seats and reservation rules, not on marks alone.',
      hi: 'यह स्वतंत्र रूप से तैयार उत्तर-कुंजी पर आधारित अनुमानित अंक हैं। परीक्षा का आधिकारिक परिणाम अलग हो सकता है। चयन केवल अंकों पर नहीं, ज़िले की सीटों और आरक्षण के नियमों पर भी निर्भर करता है।',
    },
  },
  official: [
    {
      label: { en: 'Official answer key', hi: 'आधिकारिक उत्तर-कुंजी' },
      value: {
        en: 'Not published by NVS (checked on 28 November 2026). We did not find an official key for the 2026 test either. If NVS publishes one, we will link it here and compare it with this key.',
        hi: 'NVS ने प्रकाशित नहीं की है (28 नवंबर 2026 को जाँचा)। 2026 की परीक्षा की आधिकारिक कुंजी भी हमें नहीं मिली थी। यदि NVS कुंजी प्रकाशित करता है, तो हम उसका लिंक यहाँ देंगे और इस कुंजी से मिलान करेंगे।',
      },
    },
    {
      label: { en: 'Question paper', hi: 'प्रश्न-पत्र' },
      value: {
        en: 'NVS puts past question papers on its admission portal; the 2026 paper is there, but the 2027 paper was not on 28 November 2026. We will link it when NVS posts it.',
        hi: 'NVS पिछले प्रश्न-पत्र अपने प्रवेश पोर्टल पर डालता है; 2026 का प्रश्न-पत्र वहाँ है, पर 28 नवंबर 2026 तक 2027 का प्रश्न-पत्र नहीं था। NVS के डालते ही हम उसका लिंक देंगे।',
      },
    },
    {
      label: { en: 'Result', hi: 'परिणाम' },
      value: {
        en: 'Expected in March 2027; NVS has not confirmed the date. Results are published on the NVS admission portal.',
        hi: 'मार्च 2027 में संभावित; NVS ने तिथि की पुष्टि नहीं की है। परिणाम NVS प्रवेश पोर्टल पर प्रकाशित होता है।',
      },
    },
  ],
  faq: [
    [['When was JNVST 2027 held?', 'JNVST 2027 परीक्षा कब हुई?'],
      ['On 28 November 2026, from 11:30 a.m. to 1:30 p.m., for admission to Class 6 in Jawahar Navodaya Vidyalayas for the 2027–28 session.',
        '28 नवंबर 2026 को, सुबह 11:30 से दोपहर 1:30 तक, सत्र 2027–28 में जवाहर नवोदय विद्यालयों की कक्षा 6 में प्रवेश के लिए।']],
    [['Is this the official NVS answer key?', 'क्या यह NVS की आधिकारिक उत्तर-कुंजी है?'],
      ['No. SchoolDhundo prepared it independently from the Set F (Hindi) booklet. NVS had not published an answer key when we checked on 28 November 2026.',
        'नहीं। SchoolDhundo ने इसे सेट F (हिंदी) पुस्तिका से स्वतंत्र रूप से तैयार किया है। 28 नवंबर 2026 को जाँचने तक NVS ने कोई उत्तर-कुंजी प्रकाशित नहीं की थी।']],
    [['When will the official Navodaya answer key come?', 'नवोदय की आधिकारिक उत्तर-कुंजी कब आएगी?'],
      ['NVS has not announced one, and we did not find an official answer key for the 2026 test. If NVS publishes a key for 2027, we will link it on this page.',
        'NVS ने इसकी कोई घोषणा नहीं की है, और 2026 की परीक्षा की आधिकारिक उत्तर-कुंजी भी हमें नहीं मिली थी। यदि NVS 2027 की कुंजी प्रकाशित करता है, तो हम उसका लिंक इसी पेज पर देंगे।']],
    [['My booklet is a different set. Can I use this key?', 'मेरी पुस्तिका दूसरे सेट की है। क्या मैं यह कुंजी उपयोग कर सकता हूँ?'],
      ['No. Use it only for Set F: other sets may have the questions in a different order, so the answer letters would not match. The set letter is on the booklet’s cover.',
        'नहीं। इसे केवल सेट F के लिए उपयोग करें: दूसरे सेट में प्रश्नों का क्रम अलग हो सकता है, इसलिए उत्तर के अक्षर मेल नहीं खाएँगे। सेट का अक्षर पुस्तिका के आवरण पर होता है।']],
    [['How many questions and marks were there?', 'कितने प्रश्न और कितने अंक थे?'],
      ['80 questions for 100 marks in 2 hours: 20 each in Mental Ability, EVS, Arithmetic and Language. Each correct answer earns 1.25 marks and there is no negative marking.',
        '2 घंटे में 100 अंकों के 80 प्रश्न: मानसिक योग्यता, पर्यावरण अध्ययन, अंकगणित और भाषा में 20-20। हर सही उत्तर पर 1.25 अंक मिलते हैं और ऋणात्मक अंकन नहीं है।']],
    [['How can I calculate my expected marks?', 'अपने संभावित अंक कैसे निकालूँ?'],
      ['Use the calculator on this page: choose the option you marked for each question. Each answer that matches the key counts 1.25 marks, and nothing is taken off for a wrong one. Everything stays in your browser; nothing is sent to us.',
        'इस पेज के कैलकुलेटर में हर प्रश्न के लिए वह विकल्प चुनिए जो आपने भरा था। कुंजी से मिलने वाले हर उत्तर पर 1.25 अंक जुड़ते हैं, और गलत उत्तर पर कोई कटौती नहीं होती। सब कुछ आपके ब्राउज़र में ही रहता है; हमें कुछ नहीं भेजा जाता।']],
    [['What are the qualifying marks?', 'न्यूनतम (अर्हता) अंक कितने हैं?'],
      ['According to the NVS prospectus, at least 14 marks in Section 1 (Mental Ability and EVS together), 7 in Arithmetic and 7 in Language.',
        'NVS प्रॉस्पेक्टस के अनुसार खंड 1 (मानसिक योग्यता और पर्यावरण अध्ययन मिलाकर) में कम से कम 14 अंक, अंकगणित में 7 और भाषा में 7।']],
    [['When will the JNVST 2027 result be declared?', 'JNVST 2027 का परिणाम कब घोषित होगा?'],
      ['NVS expects to declare it in March 2027 but has not confirmed the date. Selection is made district by district under the reservation rules, so marks alone do not decide it.',
        'NVS के अनुसार परिणाम मार्च 2027 में संभावित है, पर तिथि की पुष्टि नहीं हुई है। चयन ज़िलेवार और आरक्षण के नियमों के अनुसार होता है, इसलिए केवल अंक इसका निर्णय नहीं करते।']],
    [['Where can I see the question paper?', 'प्रश्न-पत्र कहाँ देख सकते हैं?'],
      ['NVS puts past papers on its admission portal: the 2026 paper is there, and we will link the 2027 paper when NVS posts it. We do not reproduce the booklet; this page explains every question in our own words.',
        'NVS पिछले प्रश्न-पत्र अपने प्रवेश पोर्टल पर डालता है: 2026 का प्रश्न-पत्र वहाँ है, और 2027 का प्रश्न-पत्र आने पर हम उसका लिंक देंगे। हम पुस्तिका को दोबारा नहीं छापते; यह पेज हर प्रश्न को अपने शब्दों में समझाता है।']],
    [['I think an answer is wrong. What should I do?', 'मुझे लगता है कोई उत्तर गलत है। क्या करूँ?'],
      ['Tell us the question number and why, through the contact page. We check it against the booklet again and, if we change an answer, note the change and its date on this page.',
        'संपर्क पेज से प्रश्न संख्या और कारण बताइए। हम उसे पुस्तिका से दोबारा जाँचते हैं और यदि उत्तर बदलते हैं, तो बदलाव और उसकी तिथि इसी पेज पर लिखते हैं।']],
  ].map(([q, a]) => ({ q: bi(q), a: bi(a) })),
  changes: [],
  sources: [
    { label: 'NVS, Prospectus cum Notification for JNVST 2027 (Class VI): pattern, marking, qualifying marks and dates', url: PROSPECTUS },
    { label: 'NVS admission portal (past question papers and results)', url: PORTAL },
    { label: 'NVS, JNVST 2026 question paper (English, PDF)', url: PAPER_2026 },
  ],
  share: {
    en: 'JNVST 2027 Class 6 answer key (Set F, 28 Nov 2026): all 80 answers with Hindi and English solutions, a marks calculator and a free PDF:',
    hi: 'नवोदय विद्यालय प्रवेश परीक्षा (JNVST) 2027: 28 नवंबर 2026 की कक्षा 6 परीक्षा (सेट F) की उत्तर-कुंजी — सभी 80 प्रश्न, हिंदी-अंग्रेज़ी में हल, अंक गणना और निःशुल्क PDF:',
  },
};

// ── Checks: the page must be complete and fit the search result ──────────────────────────────────────────────────
const problems = [];
if (content.title.length > TITLE_MAX) problems.push(`title is ${content.title.length} characters`);
if (content.description.length > DESCRIPTION_MAX) problems.push(`description is ${content.description.length} characters`);
if (questions.length !== 80) problems.push(`${questions.length} questions`);
questions.forEach((q, i) => {
  if (q.n !== i + 1) problems.push(`question ${i + 1} is numbered ${q.n}`);
  if (!'ABCD'.includes(q.answer) || q.answer.length !== 1) problems.push(`question ${q.n}: answer ${q.answer}`);
  if (!CHECK[q.check]) problems.push(`question ${q.n}: check ${q.check}`);
  for (const k of ['asks', 'answerText', 'why']) if (!q[k].en?.trim() || !q[k].hi?.trim()) problems.push(`question ${q.n}: ${k} missing`);
  if (q.n <= 20 && q.check !== 'figure' && q.n > 4) problems.push(`question ${q.n}: figure questions are checked against the booklet`);
});
const walk = (v, where) => {
  if (v && typeof v === 'object' && 'en' in v && 'hi' in v && Object.keys(v).length === 2) {
    if (!String(v.en).trim() || !String(v.hi).trim()) problems.push(`empty text at ${where}`);
  } else if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${where}[${i}]`));
  else if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => walk(x, `${where}.${k}`));
};
walk(content, 'content');
if (problems.length) {
  console.error('Not written:\n- ' + problems.join('\n- '));
  process.exit(1);
}

// The downloadable PDF is printed from this same content, then its real size and page count go into the JSON.
const pdf = buildPdf(content, questions);
const json = JSON.stringify({ ...content, pdf, questions }, null, 2) + '\n';
for (const out of OUT) {
  fs.mkdirSync(path.dirname(path.join(ROOT, out)), { recursive: true });
  fs.writeFileSync(path.join(ROOT, out), json);
}
const counts = SECTIONS.map((s) => `${s.id} ${questions.filter((q) => q.section === s.id).length}`).join(', ');
const letters = Object.entries(questions.reduce((a, q) => ((a[q.answer] = (a[q.answer] ?? 0) + 1), a), {})).sort().map(([k, v]) => `${k} ${v}`).join(', ');
console.log(`wrote ${OUT.join(' and ')}: ${questions.length} questions (${counts}); answers ${letters}; title ${content.title.length}, description ${content.description.length} characters`);
console.log(`wrote frontend/public${pdf.path}: ${pdf.pages} pages, ${pdf.kb} KB`);
