// Builds the content of the Netarhat 2026-27 answer key page (/exams/netarhat/2026-27-answer-key) and writes the same
// JSON to the app (frontend/src/content/netarhatAnswerKey2026.json) and to the server
// (backend/src/main/resources/content/netarhat-answer-key-2026-27.json), which renders the page's head and its HTML for
// crawlers from it. Edit the text here and re-run; a backend test fails if the two copies differ.
//
//   node tools/practice/netarhat/answer-key-2026-27.mjs
//
// The entrance test was held on Sunday 6 December 2026. On 13 December 2026 neither the question paper nor any answer key
// of that test could be found: not on the school's website (latest notice: exam centres, 03.12.2026), not in news reports,
// on education portals or on YouTube (a coaching channel said on 7 December that it did not have the paper). So the page
// publishes the official status, the exam's facts and a marks calculator, and every paper's `verified` count is 0.
// NEVER add a question or an answer that was not read in a copy of the real 6 December paper: no guesses, no mock
// questions. When a verified copy appears, add the questions (in our own words; the school reserves its copyright) and
// raise `verified`, record the change in CHANGES and set UPDATED_AT to the real time of the edit.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const OUT = ['frontend/src/content/netarhatAnswerKey2026.json', 'backend/src/main/resources/content/netarhat-answer-key-2026-27.json'];
const TITLE_MAX = 60, DESCRIPTION_MAX = 160; // as SeoHeadService sends them

const SITE = 'https://www.netarhatvidyalaya.com/';
const ADVERT = 'https://www.netarhatvidyalaya.com/master_login/dashboard/assest/file/140826_advt_net_2627_ntrht.pdf';
const NOTICE_418 = 'https://www.netarhatvidyalaya.com/master_login/dashboard/assest/file/exam_notice_03122026.pdf';
const NOTICE_408 = 'https://www.netarhatvidyalaya.com/pdf/2026/251126_notc_408_net_admit_card_rej_lst_notc.pdf';
const SAMPLE_PAPERS = 'https://www.netarhatvidyalaya.com/gdln.php';
const EXAM_DAY_REPORT = 'https://www.prabhatkhabar.com/state/jharkhand/ranchi/netarhat-school-entrance-exam-ranchi';

// When the official sources were last checked for a paper, a key or a result; when the page was first published; when
// this text last changed (shown on the page and sent to search engines as dateModified). Never a future time.
const CHECKED_ON = '2026-12-13';
const PUBLISHED_ON = '2026-12-13';
const UPDATED_AT = '2026-12-13T08:55:00+05:30';

const PAPERS = [
  {
    id: 'paper1', kind: 'objective', questions: 100, marks: 100, verified: 0,
    name: { en: 'Paper 1 (objective)', hi: 'पेपर 1 (वस्तुनिष्ठ)' },
    time: { en: '10:00 a.m. – 12:30 p.m.', hi: 'सुबह 10:00 – दोपहर 12:30' },
    about: {
      en: '100 multiple-choice questions on an OMR sheet, 1 mark each, no negative marking. It only short-lists: 500 boys (five for each seat) go forward on merit, following the reservation rules.',
      hi: 'OMR शीट पर 100 बहुविकल्पीय प्रश्न, हर प्रश्न 1 अंक का, कोई ऋणात्मक अंकन नहीं। यह केवल छँटनी के लिए है: योग्यता और आरक्षण नियमों के अनुसार 500 छात्र (हर सीट के लिए पाँच) आगे जाते हैं।',
    },
    subjects: [
      { name: { en: 'Mental Ability', hi: 'मानसिक योग्यता' }, questions: 20, marks: 20 },
      { name: { en: 'Hindi', hi: 'हिंदी' }, questions: 20, marks: 20 },
      { name: { en: 'Mathematics', hi: 'गणित' }, questions: 20, marks: 20 },
      { name: { en: 'Science', hi: 'विज्ञान' }, questions: 20, marks: 20 },
      { name: { en: 'Social Studies', hi: 'सामाजिक अध्ययन' }, questions: 20, marks: 20 },
    ],
  },
  {
    id: 'paper2', kind: 'written', questions: 0, marks: 100, verified: 0,
    name: { en: 'Paper 2 (written)', hi: 'पेपर 2 (लिखित)' },
    time: { en: '1:30 p.m. – 4:00 p.m.', hi: 'दोपहर 1:30 – शाम 4:00' },
    about: {
      en: 'Written answers, 25 marks in each subject. Only the answer books of the 500 short-listed boys are marked, and these marks decide who is called for the next stage. Examiners mark the working and the writing, so a written paper has no answer key of letters: we will publish model answers for it.',
      hi: 'लिखित उत्तर, हर विषय 25 अंक का। केवल छाँटे गए 500 छात्रों की उत्तर-पुस्तिकाएँ जाँची जाती हैं, और इन्हीं अंकों से तय होता है कि अगले चरण के लिए किसे बुलाया जाएगा। परीक्षक हल के चरण और लेखन देखकर अंक देते हैं, इसलिए लिखित पेपर की विकल्पों वाली उत्तर-कुंजी नहीं होती: इसके लिए हम आदर्श उत्तर प्रकाशित करेंगे।',
    },
    subjects: [
      { name: { en: 'Hindi', hi: 'हिंदी' }, questions: 0, marks: 25 },
      { name: { en: 'Mathematics', hi: 'गणित' }, questions: 0, marks: 25 },
      { name: { en: 'Science', hi: 'विज्ञान' }, questions: 0, marks: 25 },
      { name: { en: 'Social Studies', hi: 'सामाजिक अध्ययन' }, questions: 0, marks: 25 },
    ],
  },
];

const content = {
  path: '/exams/netarhat/2026-27-answer-key',
  exam: 'netarhat',
  cycle: 'Netarhat 2026-27',
  examDate: '2026-12-06',
  checkedOn: CHECKED_ON,
  publishedOn: PUBLISHED_ON,
  updatedAt: UPDATED_AT,
  title: 'Netarhat Answer Key 2026-27: 6 Dec Exam Status and Marks',
  description: 'Netarhat Class 6 entrance answer key 2026-27 (exam on 6 Dec 2026): is the official key or paper out, '
    + 'the exam pattern, a marks calculator and what comes next.',
  heading: {
    en: 'Netarhat Entrance Exam Answer Key 2026-27: Class 6 Exam of 6 December 2026',
    hi: 'नेतरहाट प्रवेश परीक्षा आंसर की 2026-27: 6 दिसंबर 2026 की कक्षा 6 परीक्षा',
  },
  intro: {
    en: 'The Netarhat Vidyalaya Class 6 entrance exam for 2026-27 was held on Sunday, 6 December 2026. The school has not published the question paper or an answer key, and we have not found a verified copy of the paper anywhere. This page gives the official status, the facts of both papers and a marks calculator. We will add answers only from the real paper, never guesses.',
    hi: 'नेतरहाट विद्यालय की कक्षा 6 प्रवेश परीक्षा 2026-27 रविवार, 6 दिसंबर 2026 को हुई। विद्यालय ने प्रश्न-पत्र या आंसर की प्रकाशित नहीं की है, और हमें प्रश्न-पत्र की कोई प्रमाणित प्रति कहीं नहीं मिली है। इस पृष्ठ पर आधिकारिक स्थिति, दोनों पेपर की जानकारी और अंक-गणक है। उत्तर हम केवल असली प्रश्न-पत्र से जोड़ेंगे, अनुमान से कभी नहीं।',
  },
  status: {
    en: 'Official answer key: not published. Question paper: not published. Our verified answers: 0 of 100 in Paper 1.',
    hi: 'आधिकारिक आंसर की: प्रकाशित नहीं। प्रश्न-पत्र: प्रकाशित नहीं। हमारे प्रमाणित उत्तर: पेपर 1 के 100 में से 0।',
  },
  facts: [
    { label: { en: 'Exam', hi: 'परीक्षा' }, value: { en: 'Netarhat Awasiya Vidyalaya Class 6 entrance, session 2026-27', hi: 'नेतरहाट आवासीय विद्यालय कक्षा 6 प्रवेश परीक्षा, सत्र 2026-27' } },
    { label: { en: 'Exam date', hi: 'परीक्षा तिथि' }, value: { en: 'Sunday, 6 December 2026, in two sittings', hi: 'रविवार, 6 दिसंबर 2026, दो पालियों में' } },
    { label: { en: 'Centres', hi: 'परीक्षा केंद्र' }, value: { en: 'The five divisional headquarters: Chaibasa, Hazaribagh, Ranchi, Medininagar and Dumka', hi: 'पाँचों प्रमंडल मुख्यालय: चाईबासा, हजारीबाग, राँची, मेदिनीनगर और दुमका' } },
    { label: { en: 'Seats', hi: 'सीटें' }, value: { en: '100, for boys', hi: '100, छात्रों (लड़कों) के लिए' } },
    { label: { en: 'Paper 1', hi: 'पेपर 1' }, value: { en: '100 objective questions, 100 marks, 2½ hours, no negative marking', hi: '100 वस्तुनिष्ठ प्रश्न, 100 अंक, 2½ घंटे, कोई ऋणात्मक अंकन नहीं' } },
    { label: { en: 'Paper 2', hi: 'पेपर 2' }, value: { en: 'Written answers, 100 marks (4 subjects × 25), 2½ hours', hi: 'लिखित उत्तर, 100 अंक (4 विषय × 25), 2½ घंटे' } },
    { label: { en: 'Official answer key', hi: 'आधिकारिक आंसर की' }, value: { en: 'Not published (checked 13 Dec 2026)', hi: 'प्रकाशित नहीं (13 दिसंबर 2026 को जाँचा)' } },
    { label: { en: 'Result', hi: 'परिणाम' }, value: { en: 'Not announced yet', hi: 'अभी घोषित नहीं' } },
  ],
  papers: PAPERS,
  coverageNote: {
    en: 'No question of the 6 December paper has been verified yet, so this page has no answers. We checked the school\'s website, news reports, education portals and YouTube on 13 December 2026. When we can read the real paper, each answer will be added here with its explanation in Hindi and English, and the count above will show how many are done.',
    hi: '6 दिसंबर के प्रश्न-पत्र का अभी कोई प्रश्न प्रमाणित नहीं हुआ है, इसलिए इस पृष्ठ पर अभी उत्तर नहीं हैं। 13 दिसंबर 2026 को हमने विद्यालय की वेबसाइट, समाचार, शिक्षा पोर्टल और YouTube देखे। असली प्रश्न-पत्र पढ़ पाने पर हर उत्तर हिंदी और अंग्रेज़ी व्याख्या के साथ यहाँ जोड़ा जाएगा, और ऊपर की गिनती बताएगी कि कितने पूरे हुए।',
  },
  official: [
    { label: { en: 'Question paper', hi: 'प्रश्न-पत्र' }, value: { en: 'Not published. The school\'s website offers only sample papers from 2016-17 and 2017-18.', hi: 'प्रकाशित नहीं। विद्यालय की वेबसाइट पर केवल 2016-17 और 2017-18 के नमूना प्रश्न-पत्र हैं।' } },
    { label: { en: 'Answer key', hi: 'आंसर की' }, value: { en: 'Not published. The school\'s website has no answer keys for earlier entrance exams either.', hi: 'प्रकाशित नहीं। विद्यालय की वेबसाइट पर पिछली प्रवेश परीक्षाओं की आंसर की भी नहीं है।' } },
    { label: { en: 'Paper 1 short-list (500 boys)', hi: 'पेपर 1 की सूची (500 छात्र)' }, value: { en: 'Not published yet.', hi: 'अभी प्रकाशित नहीं।' } },
    { label: { en: 'Physical and psychological test', hi: 'शारीरिक और मनोवैज्ञानिक परीक्षा' }, value: { en: 'No date announced yet.', hi: 'अभी कोई तिथि घोषित नहीं।' } },
    { label: { en: 'Cut-off marks', hi: 'कट-ऑफ अंक' }, value: { en: 'Not published. We do not estimate one: any figure now would be a guess.', hi: 'प्रकाशित नहीं। हम अनुमानित कट-ऑफ नहीं देते: अभी कोई भी संख्या केवल अनुमान होगी।' } },
  ],
  stages: [
    { en: 'Paper 1 short-lists 500 boys (5 × the 100 seats) on merit, following the reservation rules.', hi: 'पेपर 1 से योग्यता और आरक्षण नियमों के अनुसार 500 छात्र (100 सीटों के 5 गुना) चुने जाते हैं।' },
    { en: 'Only these boys\' Paper 2 answer books are marked; 150 of them (1.5 × seats) are called for a physical and psychological test, including an age check by a medical board.', hi: 'केवल इन्हीं छात्रों की पेपर 2 की उत्तर-पुस्तिकाएँ जाँची जाती हैं; उनमें से 150 (सीटों के 1.5 गुना) को शारीरिक और मनोवैज्ञानिक परीक्षा के लिए बुलाया जाता है, जिसमें मेडिकल बोर्ड आयु की जाँच भी करता है।' },
    { en: '100 boys are admitted on merit and reservation, after all certificates are checked.', hi: 'सभी प्रमाण-पत्रों की जाँच के बाद योग्यता और आरक्षण के अनुसार 100 छात्रों का नामांकन होता है।' },
  ],
  scoring: {
    note: {
      en: 'Paper 1: 1 mark for each correct answer, no marks lost for a wrong or blank answer. Enter how many questions you got right (and wrong) in each subject, once you have checked your answers against a reliable key.',
      hi: 'पेपर 1: हर सही उत्तर पर 1 अंक, गलत या छोड़े गए उत्तर पर कोई अंक नहीं कटता। किसी भरोसेमंद उत्तर-कुंजी से मिलान करने के बाद हर विषय में अपने सही (और गलत) उत्तरों की संख्या भरिए।',
    },
    disclaimer: {
      en: 'This is an estimate for your own use, not an official score. The school has published no cut-off, and Paper 1 marks only decide the short-list: selection depends on Paper 2 and the later tests.',
      hi: 'यह केवल आपके अपने अनुमान के लिए है, आधिकारिक अंक नहीं। विद्यालय ने कोई कट-ऑफ प्रकाशित नहीं की है, और पेपर 1 के अंकों से केवल छँटनी होती है: चयन पेपर 2 और आगे की परीक्षाओं पर निर्भर करता है।',
    },
  },
  faq: [
    {
      q: { en: 'Is the Netarhat answer key 2026-27 out?', hi: 'क्या नेतरहाट आंसर की 2026-27 जारी हो गई है?' },
      a: {
        en: 'No. As of 13 December 2026, Netarhat Vidyalaya has not published an answer key or the question paper of the 6 December 2026 exam on netarhatvidyalaya.com, and its website has no answer keys for earlier entrance exams either. We have not found a verified copy of the paper elsewhere.',
        hi: 'नहीं। 13 दिसंबर 2026 तक नेतरहाट विद्यालय ने 6 दिसंबर 2026 की परीक्षा की आंसर की या प्रश्न-पत्र netarhatvidyalaya.com पर प्रकाशित नहीं किया है, और उसकी वेबसाइट पर पिछली प्रवेश परीक्षाओं की आंसर की भी नहीं है। हमें कहीं और भी प्रश्न-पत्र की प्रमाणित प्रति नहीं मिली है।',
      },
    },
    {
      q: { en: 'When and where was the Netarhat entrance exam 2026-27 held?', hi: 'नेतरहाट प्रवेश परीक्षा 2026-27 कब और कहाँ हुई?' },
      a: {
        en: 'On Sunday, 6 December 2026, at the five divisional headquarters of Jharkhand (Chaibasa, Hazaribagh, Ranchi, Medininagar and Dumka), in two sittings: Paper 1 from 10:00 a.m. to 12:30 p.m. and Paper 2 from 1:30 p.m. to 4:00 p.m.',
        hi: 'रविवार, 6 दिसंबर 2026 को, झारखंड के पाँचों प्रमंडल मुख्यालयों (चाईबासा, हजारीबाग, राँची, मेदिनीनगर और दुमका) में, दो पालियों में: पेपर 1 सुबह 10:00 से दोपहर 12:30 तक और पेपर 2 दोपहर 1:30 से शाम 4:00 तक।',
      },
    },
    {
      q: { en: 'How many questions are in Netarhat Paper 1, and is there negative marking?', hi: 'नेतरहाट पेपर 1 में कितने प्रश्न होते हैं, और क्या ऋणात्मक अंकन है?' },
      a: {
        en: '100 objective questions, 20 each in Mental Ability, Hindi, Mathematics, Science and Social Studies, 1 mark each. There is no negative marking.',
        hi: '100 वस्तुनिष्ठ प्रश्न, मानसिक योग्यता, हिंदी, गणित, विज्ञान और सामाजिक अध्ययन में 20-20, हर प्रश्न 1 अंक का। कोई ऋणात्मक अंकन नहीं है।',
      },
    },
    {
      q: { en: 'How is Netarhat Paper 2 marked?', hi: 'नेतरहाट पेपर 2 की जाँच कैसे होती है?' },
      a: {
        en: 'Paper 2 is written: Hindi, Mathematics, Science and Social Studies, 25 marks each. Only the answer books of the 500 boys short-listed on Paper 1 are marked, and these marks decide who is called for the physical and psychological test.',
        hi: 'पेपर 2 लिखित होता है: हिंदी, गणित, विज्ञान और सामाजिक अध्ययन, हर विषय 25 अंक का। केवल पेपर 1 से छाँटे गए 500 छात्रों की उत्तर-पुस्तिकाएँ जाँची जाती हैं, और इन्हीं अंकों से तय होता है कि शारीरिक और मनोवैज्ञानिक परीक्षा के लिए किसे बुलाया जाएगा।',
      },
    },
    {
      q: { en: 'What is the Netarhat cut-off for 2026-27?', hi: 'नेतरहाट 2026-27 की कट-ऑफ कितनी है?' },
      a: {
        en: 'The school has not published cut-off marks. Paper 1 short-lists 500 boys on merit, following the reservation rules, so the cut-off depends on how everyone scored. We do not give an expected cut-off: any figure would be a guess.',
        hi: 'विद्यालय ने कट-ऑफ अंक प्रकाशित नहीं किए हैं। पेपर 1 से योग्यता और आरक्षण नियमों के अनुसार 500 छात्र चुने जाते हैं, इसलिए कट-ऑफ सभी के अंकों पर निर्भर करती है। हम संभावित कट-ऑफ नहीं बताते: कोई भी संख्या केवल अनुमान होगी।',
      },
    },
    {
      q: { en: 'When will the Netarhat result 2026-27 come?', hi: 'नेतरहाट रिज़ल्ट 2026-27 कब आएगा?' },
      a: {
        en: 'The school has not announced a date (checked 13 December 2026). It posts its notices on netarhatvidyalaya.com; the latest notices also appear on this page.',
        hi: 'विद्यालय ने अभी कोई तिथि घोषित नहीं की है (13 दिसंबर 2026 को जाँचा)। विद्यालय अपनी सूचनाएँ netarhatvidyalaya.com पर देता है; नई सूचनाएँ इस पृष्ठ पर भी दिखती हैं।',
      },
    },
    {
      q: { en: 'What happens after the written exam?', hi: 'लिखित परीक्षा के बाद क्या होता है?' },
      a: {
        en: '150 boys (1.5 × the seats) are called for a physical and psychological test, which includes an age check by a medical board. Then 100 boys are admitted on merit and reservation, after their certificates are checked.',
        hi: '150 छात्रों (सीटों के 1.5 गुना) को शारीरिक और मनोवैज्ञानिक परीक्षा के लिए बुलाया जाता है, जिसमें मेडिकल बोर्ड आयु की जाँच भी करता है। फिर प्रमाण-पत्रों की जाँच के बाद योग्यता और आरक्षण के अनुसार 100 छात्रों का नामांकन होता है।',
      },
    },
    {
      q: { en: 'Why are there no answers on this page yet?', hi: 'इस पृष्ठ पर अभी उत्तर क्यों नहीं हैं?' },
      a: {
        en: 'Because we have not been able to read the real 6 December paper, and we do not publish guessed or made-up questions as the exam\'s. As soon as a verified copy is available, we will add the answers with explanations in Hindi and English. Have a copy? Use the "Send the paper or report an error" link on this page.',
        hi: 'क्योंकि हम 6 दिसंबर का असली प्रश्न-पत्र अभी नहीं पढ़ पाए हैं, और हम अनुमानित या गढ़े हुए प्रश्नों को परीक्षा के प्रश्न बताकर प्रकाशित नहीं करते। प्रमाणित प्रति मिलते ही हम हिंदी और अंग्रेज़ी व्याख्या के साथ उत्तर जोड़ेंगे। आपके पास प्रति है? इस पृष्ठ पर "प्रश्न-पत्र भेजें या गलती बताएँ" लिंक का उपयोग कीजिए।',
      },
    },
  ],
  changes: [
    {
      date: '2026-12-13',
      text: {
        en: 'Page published. No question paper or answer key of the 6 December exam was found on the school\'s website, in news reports, on education portals or on YouTube.',
        hi: 'पृष्ठ प्रकाशित। 6 दिसंबर की परीक्षा का प्रश्न-पत्र या आंसर की विद्यालय की वेबसाइट, समाचारों, शिक्षा पोर्टलों या YouTube पर नहीं मिली।',
      },
    },
  ],
  sources: [
    { label: 'Notice no. 418, 03.12.2026: exam centres for the entrance exam on 06.12.2026 (PDF, Hindi)', url: NOTICE_418 },
    { label: 'Advertisement no. 262, 13.08.2026: Netarhat entrance exam 2026-27 (PDF, Hindi)', url: ADVERT },
    { label: 'Notice no. 408, 25.11.2026: admit cards (PDF, Hindi)', url: NOTICE_408 },
    { label: 'Netarhat Vidyalaya: sample question papers', url: SAMPLE_PAPERS },
    { label: 'Netarhat Vidyalaya website (notices)', url: SITE },
    { label: 'Prabhat Khabar, 6 Dec 2026: the exam at Zila School, Ranchi (Hindi)', url: EXAM_DAY_REPORT },
  ],
  share: {
    en: 'Netarhat entrance exam 2026-27 (6 Dec): answer key status, exam pattern and a marks calculator',
    hi: 'नेतरहाट प्रवेश परीक्षा 2026-27 (6 दिसंबर): आंसर की की स्थिति, परीक्षा पैटर्न और अंक-गणक',
  },
};

// Checks: the limits the server applies, honest dates and counts, nothing claimed that the papers do not hold.
const fail = (m) => { throw new Error(m); };
if (content.title.length > TITLE_MAX) fail(`title is ${content.title.length} characters`);
if (content.description.length > DESCRIPTION_MAX) fail(`description is ${content.description.length} characters`);
if (new Date(UPDATED_AT) > new Date()) fail('UPDATED_AT is in the future: use the real time of the last edit');
if (UPDATED_AT.slice(0, 10) < PUBLISHED_ON || CHECKED_ON < content.examDate) fail('dates out of order');
for (const p of PAPERS) {
  const sum = (k) => p.subjects.reduce((s, x) => s + x[k], 0);
  if (sum('marks') !== p.marks || sum('questions') !== p.questions) fail(`${p.id}: subjects do not add up`);
  if (p.verified < 0 || p.verified > Math.max(p.questions, p.subjects.length)) fail(`${p.id}: verified out of range`);
}
if (PAPERS.some((p) => p.verified > 0)) fail('verified > 0 needs the questions themselves: add them first (see the top of this file)');
const walk = (v) => (typeof v === 'string' ? [v] : v && typeof v === 'object' ? Object.values(v).flatMap(walk) : []);
for (const s of walk(content)) if (/[–—]{2}|undefined|TODO/.test(s)) fail(`suspicious text: ${s.slice(0, 60)}`);

const json = JSON.stringify(content, null, 2) + '\n';
for (const out of OUT) {
  fs.writeFileSync(path.join(ROOT, out), json);
  console.log('wrote', out, json.length, 'bytes');
}
