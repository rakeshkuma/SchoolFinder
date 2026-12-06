// RMS CET Class VI Intelligence Test: rule-generated questions in English and Hindi for the bulletin topics that the
// existing AISSEE reasoning generators do not cover (clock and calendar, direction sense, ranking, alphabetical order,
// inserting a missing number, number classification, coding by letter values, blood relations, decision making,
// puzzles). Every answer is computed. The AISSEE generators (series, analogy, classification, coding, figures) are
// reused by the builder with their topics mapped to the bulletin's names (see mapAisseeIntelligence).
import { int, pick, unique } from '../netarhat/core.mjs';
import { E, H, M, make, shuffle } from './util.mjs';

const S = 'Intelligence';
const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const DAY_HI = ['रविवार', 'सोमवार', 'मंगलवार', 'बुधवार', 'गुरुवार', 'शुक्रवार', 'शनिवार'];
const MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const MON_HI = ['जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर'];
const DIR = ['north', 'east', 'south', 'west'];
const DIR_HI = ['उत्तर', 'पूर्व', 'दक्षिण', 'पश्चिम'];
const pad = (n) => String(n).padStart(2, '0');
const ord = (n) => `${n}${n % 100 >= 11 && n % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] ?? 'th'}`;
const monthLen = (m, leap) => [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m];
const deg = (x) => `${x}°`;
const PEOPLE = [['Asha', 'आशा', 'f'], ['Bina', 'बीना', 'f'], ['Chetan', 'चेतन', 'm'], ['Deepak', 'दीपक', 'm'], ['Esha', 'ईशा', 'f'], ['Farhan', 'फ़रहान', 'm']];

// Hand-written items, used once each: [chapter, topic, difficulty, EN prompt, EN options (correct first), HI prompt, HI options, EN why, HI why]
const RELATIONS = [
  ['Pointing to a boy, Neha said, "He is the son of my mother\'s only son." How is the boy related to Neha?', ['Nephew', 'Brother', 'Son', 'Cousin'],
    'एक लड़के की ओर इशारा करते हुए नेहा ने कहा, "यह मेरी माँ के इकलौते बेटे का बेटा है।" लड़का नेहा का कौन है?', ['भतीजा', 'भाई', 'बेटा', 'चचेरा भाई'],
    'Her mother\'s only son is Neha\'s brother; his son is her nephew.', 'माँ का इकलौता बेटा नेहा का भाई है; उसका बेटा नेहा का भतीजा है।'],
  ['Amit is the brother of Bela. Bela is the daughter of Kamal. How is Amit related to Kamal?', ['Son', 'Brother', 'Father', 'Nephew'],
    'अमित, बेला का भाई है। बेला, कमल की बेटी है। अमित, कमल का कौन है?', ['बेटा', 'भाई', 'पिता', 'भतीजा'],
    'Bela is Kamal\'s daughter, and Amit is her brother, so Amit is Kamal\'s son.', 'बेला कमल की बेटी है और अमित उसका भाई, इसलिए अमित कमल का बेटा है।'],
  ['Ramesh\'s father is the only son of Mohan. How is Mohan related to Ramesh?', ['Grandfather', 'Father', 'Uncle', 'Brother'],
    'रमेश के पिता, मोहन के इकलौते बेटे हैं। मोहन, रमेश के कौन हैं?', ['दादा', 'पिता', 'चाचा', 'भाई'],
    'Mohan is the father of Ramesh\'s father: his grandfather.', 'मोहन रमेश के पिता के पिता हैं: दादा।'],
  ['Sita is the sister of Gita\'s father. How is Sita related to Gita?', ['Aunt (father\'s sister)', 'Mother', 'Sister', 'Grandmother'],
    'सीता, गीता के पिता की बहन है। सीता, गीता की कौन है?', ['बुआ', 'माँ', 'बहन', 'दादी'],
    'A father\'s sister is an aunt (bua).', 'पिता की बहन बुआ होती है।'],
  ['Raj is the brother of Amit\'s mother. How is Raj related to Amit?', ['Maternal uncle', 'Father', 'Brother', 'Grandfather'],
    'राज, अमित की माँ का भाई है। राज, अमित का कौन है?', ['मामा', 'पिता', 'भाई', 'नाना'],
    'A mother\'s brother is a maternal uncle (mama).', 'माँ का भाई मामा होता है।'],
  ['Neeraj\'s mother\'s mother is Neeraj\'s', ['Grandmother (nani)', 'Aunt', 'Sister', 'Mother'],
    'नीरज की माँ की माँ, नीरज की क्या लगती है?', ['नानी', 'मौसी', 'बहन', 'माँ'],
    'A mother\'s mother is the maternal grandmother (nani).', 'माँ की माँ नानी होती है।'],
  ['Priya\'s grandfather has only one son. That son is Priya\'s', ['Father', 'Uncle', 'Brother', 'Cousin'],
    'प्रिया के दादा का एक ही बेटा है। वह बेटा प्रिया का कौन है?', ['पिता', 'चाचा', 'भाई', 'चचेरा भाई'],
    'If her (paternal) grandfather has only one son, that son must be her father.', 'दादा का इकलौता बेटा ही प्रिया के पिता हैं।'],
  ['A is the father of B. C is the sister of A. How is C related to B?', ['Aunt (father\'s sister)', 'Mother', 'Sister', 'Daughter'],
    'A, B के पिता हैं। C, A की बहन है। C, B की कौन है?', ['बुआ', 'माँ', 'बहन', 'बेटी'],
    'C is the sister of B\'s father, so C is B\'s aunt (bua).', 'C, B के पिता की बहन है, इसलिए B की बुआ है।'],
];

const DECISIONS = [
  ['You find a wallet on the school bus. What should you do?', ['Hand it to the bus driver or a teacher', 'Keep it', 'Throw it out of the window', 'Take the money and leave the wallet'],
    'आपको स्कूल बस में एक बटुआ मिलता है। आपको क्या करना चाहिए?', ['उसे बस चालक या शिक्षक को सौंप दें', 'उसे रख लें', 'खिड़की से बाहर फेंक दें', 'पैसे निकालकर बटुआ छोड़ दें'],
    'Lost things should be handed to a responsible adult so they reach the owner.', 'खोई चीज़ किसी ज़िम्मेदार बड़े को सौंपनी चाहिए ताकि वह मालिक तक पहुँचे।'],
  ['During a test, your friend asks you for an answer. What should you do?', ['Politely refuse and continue your own work', 'Show your answer sheet', 'Whisper the answer', 'Leave the room'],
    'परीक्षा के दौरान आपका मित्र आपसे उत्तर पूछता है। आपको क्या करना चाहिए?', ['विनम्रता से मना करके अपना काम करते रहें', 'अपनी उत्तर-पुस्तिका दिखा दें', 'धीरे से उत्तर बता दें', 'कमरे से बाहर चले जाएँ'],
    'Helping in a test is cheating; refuse politely.', 'परीक्षा में मदद करना नकल है; विनम्रता से मना करें।'],
  ['You see a younger child crying alone at a railway station. What is the best thing to do?', ['Tell a railway police officer or station staff', 'Ignore the child', 'Take the child home with you', 'Give the child money and go away'],
    'रेलवे स्टेशन पर एक छोटा बच्चा अकेले रो रहा है। सबसे अच्छा क्या है?', ['रेलवे पुलिस या स्टेशन कर्मचारी को बताएँ', 'बच्चे को अनदेखा करें', 'बच्चे को अपने घर ले जाएँ', 'बच्चे को पैसे देकर चले जाएँ'],
    'The station staff or railway police can safely find the child\'s family.', 'स्टेशन कर्मचारी या रेलवे पुलिस सुरक्षित रूप से बच्चे के परिवार को खोज सकते हैं।'],
  ['You notice smoke coming from a classroom. What should you do first?', ['Raise the alarm and tell a teacher at once', 'Go inside to look', 'Pour water on the wires', 'Hide in the toilet'],
    'आप एक कक्षा से धुआँ निकलते देखते हैं। सबसे पहले क्या करना चाहिए?', ['तुरंत शोर मचाकर शिक्षक को बताएँ', 'अंदर जाकर देखें', 'तारों पर पानी डालें', 'शौचालय में छिप जाएँ'],
    'Raising the alarm brings help quickly; water on electric wires is dangerous.', 'शोर मचाने से तुरंत मदद आती है; बिजली के तारों पर पानी डालना खतरनाक है।'],
  ['Your team lost a match. What is the best way to behave?', ['Congratulate the winners and practise harder', 'Blame the referee', 'Refuse to shake hands', 'Quit the team'],
    'आपकी टीम मैच हार गई। सबसे अच्छा व्यवहार क्या है?', ['विजेताओं को बधाई दें और और अधिक अभ्यास करें', 'रेफ़री को दोष दें', 'हाथ मिलाने से मना करें', 'टीम छोड़ दें'],
    'Good sportspersons accept defeat gracefully and work to improve.', 'अच्छे खिलाड़ी हार को सम्मान से स्वीकार कर सुधार करते हैं।'],
  ['A stranger on the road offers you a lift home. What should you do?', ['Politely refuse and go with people you know', 'Get into the car', 'Ask him to drop your friend instead', 'Tell him your address'],
    'सड़क पर एक अजनबी आपको घर छोड़ने की पेशकश करता है। आपको क्या करना चाहिए?', ['विनम्रता से मना करें और परिचित लोगों के साथ ही जाएँ', 'गाड़ी में बैठ जाएँ', 'उससे अपने मित्र को छोड़ने को कहें', 'उसे अपना पता बता दें'],
    'Never accept lifts from strangers.', 'अजनबियों से कभी लिफ़्ट न लें।'],
  ['You have broken a classmate\'s pencil box by mistake. What should you do?', ['Tell the classmate, say sorry and offer to make up for it', 'Hide it', 'Blame someone else', 'Say nothing'],
    'आपसे गलती से सहपाठी का पेंसिल बॉक्स टूट गया। आपको क्या करना चाहिए?', ['सहपाठी को बताएँ, माफ़ी माँगें और भरपाई करने को कहें', 'उसे छिपा दें', 'किसी और पर दोष डालें', 'कुछ न कहें'],
    'Owning up and making amends is the honest choice.', 'गलती मानना और भरपाई करना ईमानदारी है।'],
  ['You see a tap left running in the school washroom. What should you do?', ['Close it and tell the staff if it is leaking', 'Leave it running', 'Open the other taps too', 'Wait for someone else to close it'],
    'स्कूल के शौचालय में एक नल खुला छूटा है। आपको क्या करना चाहिए?', ['उसे बंद करें और टपक रहा हो तो कर्मचारियों को बताएँ', 'उसे चलने दें', 'बाकी नल भी खोल दें', 'किसी और के बंद करने का इंतज़ार करें'],
    'Saving water is everyone\'s job.', 'पानी बचाना सबकी ज़िम्मेदारी है।'],
];

const WORDS4 = ['CAT', 'DOG', 'BOOK', 'SUN', 'TREE', 'BALL', 'FISH', 'LAMP', 'MILK', 'STAR', 'CAKE', 'RAIN', 'DESK', 'KITE'];
const WORDS5 = [['MANGO', 'APPLE'], ['TIGER', 'HORSE'], ['RIVER', 'OCEAN'], ['PLANT', 'GRASS'], ['CHAIR', 'TABLE'], ['WATER', 'SOUND'], ['LIGHT', 'NIGHT'], ['BREAD', 'GRAIN']];
const shiftWord = (w, k) => [...w].map((c) => A[(A.indexOf(c) + k + 26) % 26]).join('');

const RULES = [
  { f: (a, b) => a + b, en: 'the third number is the sum of the first two', hi: 'तीसरी संख्या पहली दो का योग है' },
  { f: (a, b) => a * b, en: 'the third number is the product of the first two', hi: 'तीसरी संख्या पहली दो का गुणनफल है' },
  { f: (a, b) => (a + b) * 2, en: 'the third number is twice the sum of the first two', hi: 'तीसरी संख्या पहली दो के योग की दोगुनी है' },
  { f: (a, b) => a * a + b, en: 'the third number is the square of the first plus the second', hi: 'तीसरी संख्या = पहली का वर्ग + दूसरी' },
  { f: (a, b) => a * b - a, en: 'the third number is (first × second) − first', hi: 'तीसरी संख्या = (पहली × दूसरी) − पहली' },
];

const ODD_SETS = [
  { name: 'squares', en: 'all the others are perfect squares', hi: 'बाकी सभी पूर्ण वर्ग हैं', members: [16, 36, 64, 100, 144, 196], others: [48, 72, 90, 120, 150, 180] },
  { name: 'primes', en: 'all the others are prime numbers', hi: 'बाकी सभी अभाज्य संख्याएँ हैं', members: [11, 13, 17, 19, 23, 29, 31, 37], others: [15, 21, 25, 27, 33, 35, 39] },
  { name: 'sevens', en: 'all the others are multiples of 7', hi: 'बाकी सभी 7 के गुणज हैं', members: [14, 28, 42, 56, 70, 84], others: [24, 36, 48, 60, 74, 92] },
  { name: 'cubes', en: 'all the others are perfect cubes', hi: 'बाकी सभी पूर्ण घन हैं', members: [8, 64, 216, 512, 1000], others: [36, 100, 144, 400, 900] },
  { name: 'nines', en: 'all the others are multiples of 9', hi: 'बाकी सभी 9 के गुणज हैं', members: [27, 45, 63, 81, 99], others: [35, 55, 65, 75, 85] },
];

const G = [
  // Clock: angle between the hands
  (r) => {
    const h = int(r, 1, 12), m = pick(r, [0, 0, 30, 15, 45, 20, 40]);
    const hourPos = (h % 12) * 30 + m / 2, minPos = m * 6, raw = Math.abs(hourPos - minPos), a = Math.min(raw, 360 - raw);
    if (a === 0 || a === 180) return null;
    return { chapter: 'Clock and Calendar', topic: 'Angle between clock hands', difficulty: m % 30 ? H : M, correct: a, wrong: [a + 30, Math.abs(a - 30) || a + 60, 360 - a, a + 15, a + 7.5], fmt: deg,
      en: [`What is the smaller angle between the hour hand and the minute hand of a clock at ${h}:${pad(m)}?`, `The minute hand is at ${minPos}° and the hour hand at ${hourPos}° (measured from 12). The smaller angle between them is ${a}°.`],
      hi: [`${h}:${pad(m)} बजे घड़ी की घंटे और मिनट की सुइयों के बीच छोटा कोण कितना है?`, `12 से नापने पर मिनट की सुई ${minPos}° पर और घंटे की सुई ${hourPos}° पर है। उनके बीच छोटा कोण ${a}° है।`] };
  },
  // Clock: mirror image
  (r) => {
    const h = int(r, 1, 11), m = pick(r, [5, 10, 15, 20, 25, 35, 40, 45, 50]);
    const t = (h % 12) * 60 + m, mt = (720 - t) % 720, mh = Math.floor(mt / 60) || 12, mm = mt % 60, ans = `${mh}:${pad(mm)}`;
    return { chapter: 'Clock and Calendar', topic: 'Mirror image of a clock', difficulty: H, correct: ans, wrong: [`${h}:${pad(60 - m)}`, `${12 - h}:${pad(m)}`, `${mh}:${pad((mm + 30) % 60)}`, `${(mh % 12) + 1}:${pad(mm)}`],
      en: [`A clock shows ${h}:${pad(m)}. What time does its image in a mirror (held beside the clock) seem to show?`, `Subtract the time from 11:60: 11:60 − ${h}:${pad(m)} = ${ans}.`],
      hi: [`एक घड़ी ${h}:${pad(m)} दिखा रही है। (घड़ी के बगल में रखे) दर्पण में उसका प्रतिबिंब कौन-सा समय दिखाएगा?`, `समय को 11:60 में से घटाइए: 11:60 − ${h}:${pad(m)} = ${ans}।`] };
  },
  // Calendar: day after n days
  (r) => {
    const s = int(r, 0, 6), n = int(r, 9, 120), rem = n % 7, ans = (s + rem) % 7;
    if (rem === 0) return null;
    return { chapter: 'Clock and Calendar', topic: 'Days of the week', difficulty: M, correct: ans, wrong: [(ans + 1) % 7, (ans + 6) % 7, (s + 7 - rem) % 7, s].filter((x) => x !== ans), fmt: (x) => DAY[x], hiFmt: (x) => DAY_HI[x],
      en: [`If today is ${DAY[s]}, which day of the week will it be after ${n} days?`, `${n} = 7 × ${Math.floor(n / 7)} + ${rem}. Whole weeks bring back the same day, so count ${rem} days on from ${DAY[s]}: ${DAY[ans]}.`],
      hi: [`यदि आज ${DAY_HI[s]} है, तो ${n} दिन बाद सप्ताह का कौन-सा दिन होगा?`, `${n} = 7 × ${Math.floor(n / 7)} + ${rem}। पूरे सप्ताह वही दिन लौटाते हैं, इसलिए ${DAY_HI[s]} से ${rem} दिन आगे गिनें: ${DAY_HI[ans]}।`] };
  },
  // Calendar: first day of a later month
  (r) => {
    const leap = r() < 0.4, m1 = int(r, 0, 8), m2 = m1 + int(r, 1, 3), d = int(r, 0, 6);
    let days = 0; for (let m = m1; m < m2; m++) days += monthLen(m, leap);
    const ans = (d + days) % 7;
    if (ans === d) return null;
    const yearEn = leap ? 'a leap year' : 'a year that is not a leap year', yearHi = leap ? 'एक अधिवर्ष (लीप वर्ष)' : 'एक साधारण (गैर-लीप) वर्ष';
    return { chapter: 'Clock and Calendar', topic: 'Calendar', difficulty: H, correct: ans, wrong: [(ans + 1) % 7, (ans + 6) % 7, d, (ans + 2) % 7].filter((x) => x !== ans), fmt: (x) => DAY[x], hiFmt: (x) => DAY_HI[x],
      en: [`In ${yearEn}, 1 ${MON[m1]} is a ${DAY[d]}. On which day will 1 ${MON[m2]} fall?`, `From 1 ${MON[m1]} to 1 ${MON[m2]} there are ${days} days = 7 × ${Math.floor(days / 7)} + ${days % 7}. Count ${days % 7} days on from ${DAY[d]}: ${DAY[ans]}.`],
      hi: [`${yearHi} में 1 ${MON_HI[m1]} को ${DAY_HI[d]} है। 1 ${MON_HI[m2]} को कौन-सा दिन होगा?`, `1 ${MON_HI[m1]} से 1 ${MON_HI[m2]} तक ${days} दिन = 7 × ${Math.floor(days / 7)} + ${days % 7}। ${DAY_HI[d]} से ${days % 7} दिन आगे: ${DAY_HI[ans]}।`] };
  },
  // Calendar: days between two dates, both included
  (r) => {
    const m1 = int(r, 0, 9), d1 = int(r, 2, 25), gap = int(r, 1, 2), m2 = m1 + gap, d2 = int(r, 2, 25);
    let n = monthLen(m1, false) - d1 + 1; for (let m = m1 + 1; m < m2; m++) n += monthLen(m, false); n += d2;
    return { chapter: 'Clock and Calendar', topic: 'Counting days', difficulty: H, correct: n, wrong: [n - 1, n + 1, n - 2, n + 2],
      en: [`In a year that is not a leap year, how many days are there from ${d1} ${MON[m1]} to ${d2} ${MON[m2]}, both days included?`, `${MON[m1]}: ${monthLen(m1, false)} − ${d1} + 1 = ${monthLen(m1, false) - d1 + 1}${gap === 2 ? `; ${MON[m1 + 1]}: ${monthLen(m1 + 1, false)}` : ''}; ${MON[m2]}: ${d2}. Total ${n}.`],
      hi: [`एक साधारण (गैर-लीप) वर्ष में ${d1} ${MON_HI[m1]} से ${d2} ${MON_HI[m2]} तक, दोनों दिन मिलाकर, कितने दिन हैं?`, `${MON_HI[m1]}: ${monthLen(m1, false)} − ${d1} + 1 = ${monthLen(m1, false) - d1 + 1}${gap === 2 ? `; ${MON_HI[m1 + 1]}: ${monthLen(m1 + 1, false)}` : ''}; ${MON_HI[m2]}: ${d2}। कुल ${n}।`] };
  },
  // Direction: distance from the start (right-angled turn)
  (r) => {
    const [a, b, c] = pick(r, [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 6, 10], [12, 5, 13], [4, 3, 5], [12, 9, 15]]);
    const d0 = int(r, 0, 3), turn = pick(r, ['right', 'left']), [p, nm, nh, g] = pick(r, PEOPLE.map((x) => [x[0], x[0], x[1], x[2]])); void nm;
    const d1 = (d0 + (turn === 'right' ? 1 : 3)) % 4;
    return { chapter: 'Direction Sense', topic: 'Distance from the starting point', difficulty: M, correct: c, wrong: [a + b, Math.abs(a - b) || a + b + 1, c + 1, c + 2], fmt: (x) => `${x} km`, hiFmt: (x) => `${x} किमी`,
      en: [`${p} walks ${a} km towards the ${DIR[d0]}, then turns ${turn} and walks ${b} km. How far is ${g === 'f' ? 'she' : 'he'} now from the starting point (in a straight line)?`, `The two walks meet at a right angle, so the distance is √(${a}² + ${b}²) = √${a * a + b * b} = ${c} km. ${g === 'f' ? 'She' : 'He'} is now facing ${DIR[d1]}.`],
      hi: [`${nh} ${DIR_HI[d0]} की ओर ${a} किमी चलकर ${turn === 'right' ? 'दाएँ' : 'बाएँ'} ${g === 'f' ? 'मुड़ती' : 'मुड़ता'} है और ${b} किमी ${g === 'f' ? 'चलती' : 'चलता'} है। अब वह आरंभ-बिंदु से सीधी रेखा में कितनी दूर है?`, `दोनों रास्ते समकोण बनाते हैं, इसलिए दूरी = √(${a}² + ${b}²) = √${a * a + b * b} = ${c} किमी।`] };
  },
  // Direction: which way is one facing after turns
  (r) => {
    const d0 = int(r, 0, 3), turns = [pick(r, ['right', 'left']), pick(r, ['right', 'left', 'about']), pick(r, ['right', 'left'])];
    const step = { right: 1, left: 3, about: 2 }; const fin = turns.reduce((d, t) => (d + step[t]) % 4, d0);
    const tEn = { right: 'right', left: 'left', about: 'right about (half a circle)' }, tHi = { right: 'दाएँ', left: 'बाएँ', about: 'पीछे (आधा चक्कर)' };
    return { chapter: 'Direction Sense', topic: 'Facing direction', difficulty: M, correct: fin, wrong: [0, 1, 2, 3].filter((x) => x !== fin), fmt: (x) => DIR[x][0].toUpperCase() + DIR[x].slice(1), hiFmt: (x) => DIR_HI[x],
      en: [`A soldier is facing ${DIR[d0]}. He turns ${tEn[turns[0]]}, then ${tEn[turns[1]]}, then ${tEn[turns[2]]}. Which direction is he facing now?`, `${DIR[d0]} → ${turns.map((t, i) => DIR[turns.slice(0, i + 1).reduce((d, x) => (d + step[x]) % 4, d0)]).join(' → ')}.`],
      hi: [`एक सैनिक ${DIR_HI[d0]} की ओर मुँह किए खड़ा है। वह ${tHi[turns[0]]}, फिर ${tHi[turns[1]]}, फिर ${tHi[turns[2]]} मुड़ता है। अब उसका मुँह किस दिशा में है?`, `${DIR_HI[d0]} → ${turns.map((t, i) => DIR_HI[turns.slice(0, i + 1).reduce((d, x) => (d + step[x]) % 4, d0)]).join(' → ')}।`] };
  },
  // Ranking: total from both ends
  (r) => {
    const a = int(r, 5, 25), b = int(r, 5, 25), n = a + b - 1, [p, ph] = pick(r, PEOPLE);
    return { chapter: 'Ranking Test', topic: 'Rank from both ends', difficulty: M, correct: n, wrong: [a + b, a + b - 2, a + b + 1],
      en: [`In a class, ${p} is ${ord(a)} from the top and ${ord(b)} from the bottom in marks. How many students are there in the class?`, `${p} is counted in both ranks, so total = ${a} + ${b} − 1 = ${n}.`],
      hi: [`एक कक्षा में अंकों के अनुसार ${ph} ऊपर से ${a}वें और नीचे से ${b}वें स्थान पर है। कक्षा में कितने विद्यार्थी हैं?`, `${ph} दोनों गिनतियों में शामिल है, इसलिए कुल = ${a} + ${b} − 1 = ${n}।`] };
  },
  // Ranking: position after moving places
  (r) => {
    const n = int(r, 25, 45), p = int(r, 5, 15), k = int(r, 2, 8), ans = n - (p + k) + 1;
    return { chapter: 'Ranking Test', topic: 'Positions in a row', difficulty: H, correct: ans, wrong: [ans + 1, ans - 1, n - p + 1, p + k],
      en: [`In a row of ${n} children, Meena is ${ord(p)} from the left. Ravi is ${k} places to the right of Meena. What is Ravi's position from the right end?`, `Ravi is ${p} + ${k} = ${ord(p + k)} from the left, so from the right he is ${n} − ${p + k} + 1 = ${ord(ans)}.`],
      hi: [`${n} बच्चों की एक पंक्ति में मीना बाएँ से ${p}वें स्थान पर है। रवि, मीना से ${k} स्थान दाईं ओर है। दाएँ सिरे से रवि का स्थान क्या है?`, `रवि बाएँ से ${p} + ${k} = ${p + k}वें स्थान पर है, इसलिए दाएँ से ${n} − ${p + k} + 1 = ${ans}वाँ।`] };
  },
  // Alphabet: letters between two letters
  (r) => {
    const i = int(r, 0, 12), j = int(r, i + 4, 25), v = j - i - 1;
    return { chapter: 'Alphabetical Order', topic: 'Letters in between', difficulty: E, correct: v, wrong: [v + 1, v + 2, v - 1],
      en: [`How many letters are there between ${A[i]} and ${A[j]} in the English alphabet?`, `${A[i]} is letter ${i + 1} and ${A[j]} is letter ${j + 1}; between them are ${j + 1} − ${i + 1} − 1 = ${v} letters.`],
      hi: [`अंग्रेज़ी वर्णमाला में ${A[i]} और ${A[j]} के बीच कितने अक्षर हैं?`, `${A[i]} ${i + 1}वाँ और ${A[j]} ${j + 1}वाँ अक्षर है; बीच में ${j + 1} − ${i + 1} − 1 = ${v} अक्षर हैं।`] };
  },
  // Alphabet: k-th to the right of m-th letter
  (r) => {
    const m = int(r, 3, 15), k = int(r, 2, 9), ans = A[m - 1 + k];
    return { chapter: 'Alphabetical Order', topic: 'Letter positions', difficulty: M, correct: ans, wrong: [A[m + k], A[m - 2 + k], A[m - 1 - k] ?? A[m + k + 1], A[m - 1]].filter((x) => x && x !== ans),
      en: [`Which letter is ${ord(k)} to the right of the ${ord(m)} letter from the left in the English alphabet?`, `The ${ord(m)} letter is ${A[m - 1]}; ${k} places to its right is the ${ord(m + k)} letter, ${ans}.`],
      hi: [`अंग्रेज़ी वर्णमाला में बाएँ से ${m}वें अक्षर के दाईं ओर ${k}वाँ अक्षर कौन-सा है?`, `${m}वाँ अक्षर ${A[m - 1]} है; उससे ${k} स्थान दाईं ओर ${m + k}वाँ अक्षर ${ans} है।`] };
  },
  // Alphabet: reversed order
  (r) => {
    const n = int(r, 3, 12), ans = A[26 - n];
    return { chapter: 'Alphabetical Order', topic: 'Reverse order', difficulty: M, correct: ans, wrong: [A[n - 1], A[25 - n], A[27 - n]].filter((x) => x && x !== ans),
      en: [`If the English alphabet is written in reverse order (Z to A), which letter will be ${ord(n)} from the left?`, `In reverse order the ${ord(n)} letter is the ${ord(n)} from Z: ${ans}.`],
      hi: [`यदि अंग्रेज़ी वर्णमाला को उल्टे क्रम (Z से A) में लिखा जाए, तो बाएँ से ${n}वाँ अक्षर कौन-सा होगा?`, `उल्टे क्रम में ${n}वाँ अक्षर, Z से गिनने पर ${n}वाँ अक्षर है: ${ans}।`] };
  },
  // Inserting the missing number in a grid
  (r) => {
    const ri = int(r, 0, RULES.length - 1), rule = RULES[ri];
    const rows = [0, 1, 2].map(() => { const a = int(r, 2, 9), b = int(r, 2, 9); return [a, b, rule.f(a, b)]; });
    if (new Set(rows.map((x) => x.join())).size < 3) return null;
    // The rule must be the only one in the list that fits the first two rows (otherwise the answer is unclear).
    if (RULES.some((o, k) => k !== ri && rows.slice(0, 2).every(([a, b, c]) => o.f(a, b) === c))) return null;
    const ans = rows[2][2], [a3, b3] = rows[2];
    const grid = `${rows[0].join('   ')}\n${rows[1].join('   ')}\n${a3}   ${b3}   ?`;
    return { chapter: 'Inserting Number', topic: 'Missing number in a grid', difficulty: ri < 2 ? E : H, correct: ans, wrong: [ans + 1, ans - 2, ...RULES.filter((_, k) => k !== ri).map((o) => o.f(a3, b3))].filter((x) => x > 0),
      en: [`Find the missing number. The same rule is used in every row.\n${grid}`, `In each row ${rule.en}: ${rows.map(([a, b, c]) => `${a}, ${b} → ${c}`).join('; ')}.`],
      hi: [`लुप्त संख्या ज्ञात कीजिए। हर पंक्ति में एक ही नियम है।\n${grid}`, `हर पंक्ति में ${rule.hi}: ${rows.map(([a, b, c]) => `${a}, ${b} → ${c}`).join('; ')}।`] };
  },
  // Number classification: odd one out
  (r) => {
    const set = pick(r, ODD_SETS), members = shuffle(r, set.members).slice(0, 4), odd = pick(r, set.others), all = shuffle(r, [...members, odd]);
    const parity = all.map((x) => x % 2), lonely = all.filter((x, i) => parity.filter((p) => p === parity[i]).length === 1);
    if (lonely.length && lonely[0] !== odd) return null;
    return { chapter: 'Classification', topic: 'Odd number out', difficulty: M, correct: odd, wrong: members,
      en: [`Which number is the odd one out? ${all.join(', ')}`, `${odd}: ${set.en} (${members.slice().sort((a, b) => a - b).join(', ')}).`],
      hi: [`कौन-सी संख्या बाकी से भिन्न है? ${all.join(', ')}`, `${odd}: ${set.hi} (${members.slice().sort((a, b) => a - b).join(', ')})।`] };
  },
  // Coding: value of a word
  (r) => {
    const w = pick(r, WORDS4), v = [...w].reduce((s, c) => s + A.indexOf(c) + 1, 0);
    return { chapter: 'Coding-Decoding', topic: 'Letter values', difficulty: M, correct: v, wrong: [v + 1, v - 1, v + 2, v - 3],
      en: [`If A = 1, B = 2, C = 3 and so on up to Z = 26, what is the value of the word ${w}?`, `${[...w].map((c) => `${c} = ${A.indexOf(c) + 1}`).join(', ')}; total ${v}.`],
      hi: [`यदि A = 1, B = 2, C = 3 और इसी तरह Z = 26 हो, तो शब्द ${w} का मान क्या है?`, `${[...w].map((c) => `${c} = ${A.indexOf(c) + 1}`).join(', ')}; कुल ${v}।`] };
  },
  // Coding: letter shift
  (r) => {
    const [w1, w2] = pick(r, WORDS5), k = pick(r, [1, 2, -1, 3]), c1 = shiftWord(w1, k), ans = shiftWord(w2, k);
    return { chapter: 'Coding-Decoding', topic: 'Letter shifting', difficulty: k === 1 ? M : H, correct: ans, wrong: [shiftWord(w2, k + 1), shiftWord(w2, -k), [...ans].reverse().join(''), shiftWord(w2, k === 1 ? 2 : 1)],
      en: [`In a certain code, ${w1} is written as ${c1}. How is ${w2} written in that code?`, `Each letter is moved ${Math.abs(k)} place${Math.abs(k) > 1 ? 's' : ''} ${k > 0 ? 'forward' : 'back'} in the alphabet: ${w2} → ${ans}.`],
      hi: [`किसी कूट भाषा में ${w1} को ${c1} लिखा जाता है। उसी कूट में ${w2} को कैसे लिखा जाएगा?`, `हर अक्षर वर्णमाला में ${Math.abs(k)} स्थान ${k > 0 ? 'आगे' : 'पीछे'} खिसकाया गया है: ${w2} → ${ans}।`] };
  },
  // Puzzle: order by height
  (r) => {
    const four = shuffle(r, PEOPLE).slice(0, 4); // tallest first
    const facts = shuffle(r, [0, 1, 2].map((i) => (r() < 0.5
      ? { en: `${four[i][0]} is taller than ${four[i + 1][0]}.`, hi: `${four[i][1]}, ${four[i + 1][1]} से ${four[i][2] === 'f' ? 'लंबी' : 'लंबा'} है।` }
      : { en: `${four[i + 1][0]} is shorter than ${four[i][0]}.`, hi: `${four[i + 1][1]}, ${four[i][1]} से ${four[i + 1][2] === 'f' ? 'छोटी' : 'छोटा'} है।` })));
    const ask = pick(r, [['tallest', 'सबसे लंबा', 0], ['shortest', 'सबसे छोटा', 3], ['second tallest', 'दूसरा सबसे लंबा', 1]]);
    const ans = four[ask[2]];
    return { chapter: 'Puzzle', topic: 'Ordering by comparison', difficulty: ask[2] === 1 ? H : M, correct: ans[0], wrong: four.filter((x) => x !== ans).map((x) => x[0]),
      hiMap: Object.fromEntries(four.map((x) => [x[0], x[1]])),
      en: [`${facts.map((f) => f.en).join(' ')} Who is the ${ask[0]}?`, `From tallest to shortest: ${four.map((x) => x[0]).join(' > ')}. The ${ask[0]} is ${ans[0]}.`],
      hi: [`${facts.map((f) => f.hi).join(' ')} ${ask[1]} कौन है?`, `सबसे लंबे से सबसे छोटे तक: ${four.map((x) => x[1]).join(' > ')}। ${ask[1]}: ${ans[1]}।`] };
  },
];

/** Hand-written items, one per call in a fixed rotation; `unique` skips an item already used. */
let relationAt = 0, decisionAt = 0;
const HAND = [
  () => { const x = RELATIONS[relationAt++ % RELATIONS.length]; return { chapter: 'Blood Relation', topic: 'Family relations', difficulty: M, en: [x[0], x[4]], eo: x[1], hi: [x[2], x[5]], ho: x[3] }; },
  () => { const x = DECISIONS[decisionAt++ % DECISIONS.length]; return { chapter: 'Decision Making', topic: 'Right action', difficulty: E, en: [x[0], x[4]], eo: x[1], hi: [x[2], x[5]], ho: x[3] }; },
];

function build(r, spec) {
  if (!spec) return null;
  if (spec.eo) {
    return make(r, { section: S, chapter: spec.chapter, topic: spec.topic, difficulty: spec.difficulty, prompt: spec.en[0], correct: spec.eo[0], wrong: spec.eo.slice(1), explanation: spec.en[1],
      hi: { prompt: spec.hi[0], correct: spec.ho[0], wrong: spec.ho.slice(1), explanation: spec.hi[1] } });
  }
  const fmt = spec.fmt ?? String, hfmt = spec.hiMap ? (x) => spec.hiMap[x] : spec.hiFmt ?? fmt;
  const seen = new Set([fmt(spec.correct)]), wrong = [];
  for (const w of spec.wrong) { const f = fmt(w); if (!seen.has(f)) { seen.add(f); wrong.push(w); } if (wrong.length === 3) break; }
  if (wrong.length < 3) return null;
  return make(r, { section: S, chapter: spec.chapter, topic: spec.topic, difficulty: spec.difficulty, prompt: spec.en[0], correct: fmt(spec.correct), wrong: wrong.map(fmt), explanation: spec.en[1],
    hi: { prompt: spec.hi[0], correct: hfmt(spec.correct), wrong: wrong.map(hfmt), explanation: spec.hi[1] } });
}

/** `count` new questions, walking the generators (hand-written items every sixth question) from a set-specific start. */
export function reasoningSet(r, setNo, seen, count) {
  const out = [];
  let g = (setNo * 5) % G.length, h = setNo % HAND.length;
  for (let i = 0; i < count; i++) {
    let q = null;
    for (let tries = 0; !q && tries < G.length + HAND.length; tries++) {
      const hand = i % 6 === 5 && tries < HAND.length;
      const gen = hand ? HAND[h++ % HAND.length] : G[g++ % G.length];
      try {
        q = unique(seen, () => { let x = null; for (let t = 0; !x && t < 40; t++) x = build(r, gen(r)); if (!x) throw new Error('none'); return x; }, hand ? 3 : 12);
      } catch { q = null; }
    }
    if (!q) throw new Error('reasoning: could not make a new question');
    out.push(q);
  }
  return out;
}

/** Gives a question from the AISSEE reasoning generators the RMS bulletin's chapter name. */
export function mapAisseeIntelligence(q) {
  const t = q.topic, p = q.prompt;
  let chapter;
  if (q.figure || q.optionFigures) chapter = 'Non-verbal reasoning';
  else if (t === 'Series and sequences') chapter = 'Series';
  else if (t === 'Analogies') chapter = 'Analogy';
  else if (t === 'Classification') chapter = 'Classification';
  else if (t === 'Coding and decoding') chapter = 'Coding-Decoding';
  else if (t === 'Familial relations') chapter = 'Blood Relation';
  else if (t === 'Patterns') chapter = 'Inserting Number';
  else if (/row of students|rank/i.test(p)) chapter = 'Ranking Test';
  else if (/dictionary|letter from the/i.test(p)) chapter = 'Alphabetical Order';
  else if (/walks|direction/i.test(p)) chapter = 'Direction Sense';
  else chapter = 'Puzzle';
  return { ...q, chapter };
}
