// JNV Class IX lateral entry: English and Hindi rows for the full mocks. Topics follow the NVS Class IX prospectus
// 2027-28 (English: comprehension, word and sentence structure, spelling, jumbled words, passivation, degrees of
// comparison, modal auxiliaries, prepositions, tense forms, reported speech; Hindi: Class VIII grammar and an unseen
// passage). Passages and questions are original, written by SchoolDhundo.
// Singles: { chapter: [[topic, difficulty, prompt, correct, wrong1, wrong2, wrong3, why], ...three rows] } — row k goes
// to mock k + 1. Passages: one per mock, five questions each.
import { E, H, M } from '../rms/util.mjs';

export const ENGLISH = {
  Passivation: [
    ['Active and passive voice', M, 'Choose the passive form of: "The gardener waters the plants every morning."', 'The plants are watered by the gardener every morning.', 'The plants were watered by the gardener every morning.', 'The plants is watered by the gardener every morning.', 'The plants are being watered by the gardener every morning.', 'Simple present active (waters) becomes "are + past participle" with a plural subject.'],
    ['Active and passive voice', M, 'Choose the passive form of: "The workers are building a new bridge."', 'A new bridge is being built by the workers.', 'A new bridge is built by the workers.', 'A new bridge was being built by the workers.', 'A new bridge is being build by the workers.', 'Present continuous active becomes "is/are being + past participle".'],
    ['Active and passive voice', H, 'Choose the passive form of: "The teacher will check the answer sheets."', 'The answer sheets will be checked by the teacher.', 'The answer sheets will checked by the teacher.', 'The answer sheets will be check by the teacher.', 'The answer sheets are being checked by the teacher.', 'Simple future active becomes "will be + past participle".'],
  ],
  'Reported Speech': [
    ['Direct and indirect speech', M, 'Choose the correct indirect form of: Rahul said, "I am tired."', 'Rahul said that he was tired.', 'Rahul said that I was tired.', 'Rahul said me that he was tired.', 'Rahul said that he has been tired.', '"I" becomes "he" and the present "am" moves back to the past "was" after "said".'],
    ['Direct and indirect speech', M, 'Choose the correct indirect form of: The teacher said to us, "Do not make a noise."', 'The teacher told us not to make a noise.', 'The teacher told us do not make a noise.', 'The teacher said us not to make a noise.', 'The teacher asked us that not make a noise.', 'A negative command is reported with "told/ordered + not to + verb".'],
    ['Direct and indirect speech', H, 'Choose the correct indirect form of: He said to me, "Can you help me?"', 'He asked me if I could help him.', 'He asked me can you help me.', 'He said to me if I can help him.', 'He asked me that could I help him.', 'A yes/no question is reported with "asked + if/whether", statement word order, and "can" moves back to "could".'],
  ],
  'Degrees of Comparison': [
    ['Superlative degree', E, 'Mount Everest is ___ peak in the world.', 'the highest', 'higher', 'the most high', 'high', 'One out of all peaks takes the superlative "the highest".'],
    ['Changing the degree', H, '"No other boy in the class is as tall as Arjun." Which sentence means the same?', 'Arjun is taller than any other boy in the class.', 'Arjun is tallest than any other boy in the class.', 'Arjun is as tall as any other boy in the class.', 'Arjun is the taller boy of the class.', 'The positive form "no other … as tall as" becomes the comparative "taller than any other".'],
    ['Comparative degree', E, 'This box is ___ than that one.', 'heavier', 'heaviest', 'more heavier', 'most heavy', 'Two things are compared with the comparative; "more heavier" uses two comparatives at once.'],
  ],
  'Modal Auxiliaries': [
    ['Modals', E, '___ you please pass me the salt?', 'Could', 'Must', 'Ought', 'Need', '"Could you please …?" is a polite request.'],
    ['Modals', E, '___ I come in, sir?', 'May', 'Must', 'Should', 'Need', '"May" asks for permission politely.'],
    ['Modals', M, 'You ___ to respect your elders.', 'ought', 'must', 'should', 'can', 'Only "ought" is followed by "to"; we say "must respect" or "should respect" without "to".'],
  ],
  Prepositions: [
    ['Prepositions', E, 'The cat is hiding ___ the table.', 'under', 'into', 'since', 'of', '"Under" shows a place below something.'],
    ['Prepositions', M, 'He has been ill ___ Monday.', 'since', 'for', 'by', 'at', '"Since" is used with a point of time; "for" is used with a length of time (for three days).'],
    ['Prepositions', M, 'She is fond ___ music.', 'of', 'with', 'for', 'at', '"Fond" always takes "of".'],
  ],
  'Tense Forms': [
    ['Present perfect', H, 'She ___ in this town since 2015.', 'has lived', 'lives', 'lived', 'is living', 'An action that began in the past and still goes on, with "since", takes the present perfect.'],
    ['Present continuous', E, 'Look! The children ___ in the rain.', 'are playing', 'play', 'played', 'have played', '"Look!" shows an action happening now.'],
    ['Simple present', M, 'Water ___ at 100 °C at sea level.', 'boils', 'is boiling', 'boiled', 'has boiled', 'A fact that is always true takes the simple present.'],
  ],
  Spelling: [
    ['Spelling', M, 'Choose the correctly spelt word.', 'Acquaintance', 'Aquaintance', 'Acquaintence', 'Acquantance', 'Note the "cq" and the ending "-ance": ac-quaint-ance.'],
    ['Spelling', H, 'Choose the correctly spelt word.', 'Perseverance', 'Perseverence', 'Perseveranse', 'Persevarance', 'It ends in "-ance", and the middle is "-sever-": per-se-ver-ance.'],
    ['Spelling', H, 'Choose the correctly spelt word.', 'Mischievous', 'Mischievious', 'Mischevous', 'Mischivous', 'There is no "i" before "-ous": mis-chie-vous.'],
  ],
  'Jumbled Words': [
    ['Rearranging words', E, 'Arrange the words to make a sentence: rises / the sun / every morning / in the east', 'The sun rises in the east every morning.', 'The east rises in the sun every morning.', 'In the sun the east rises every morning.', 'Every morning the east in the sun rises.', 'Subject (the sun) + verb (rises) + place + time.'],
    ['Rearranging words', E, 'Arrange the words to make a sentence: to school / walks / she / every day', 'She walks to school every day.', 'She every day walks school to.', 'To school she walks day every.', 'Walks she to every school day.', 'Subject + verb + place + time is the usual order.'],
    ['Rearranging words', M, 'Arrange the words to make a sentence: policy / is / honesty / the best', 'Honesty is the best policy.', 'The best honesty is policy.', 'Policy is honesty the best.', 'Honesty the best is policy.', 'This well-known proverb means that being honest is always wisest.'],
  ],
  'Word and Sentence Structure': [
    ['Synonyms', M, 'Choose the word closest in meaning to "courteous".', 'polite', 'rude', 'angry', 'shy', 'A courteous person behaves politely; "rude" is its opposite.'],
    ['Subject–verb agreement', M, 'Choose the correct sentence.', 'Each of the students has a book.', 'Each of the students have a book.', 'Each of the student has a book.', 'Each of the students having a book.', '"Each" is singular, so it takes "has"; "of the" is followed by a plural noun.'],
    ['Parts of speech', M, 'In "Her kindness won every heart", which word is a noun?', 'kindness', 'won', 'every', 'her', '"Kindness" names a quality; "won" is a verb and "every" and "her" describe nouns.'],
  ],
};

/** The second single of each mock that is not one of the nine topics above: one antonym or synonym question. */
export const ENGLISH_EXTRA = [
  ['Word and Sentence Structure', 'Word formation', M, 'Choose the noun form of "deep".', 'depth', 'deeply', 'deepen', 'deeper', '"Deeply" is an adverb, "deepen" a verb and "deeper" the comparative adjective.'],
  ['Word and Sentence Structure', 'Word formation', M, 'Choose the adjective form of "courage".', 'courageous', 'courageously', 'encourage', 'courageousness', '"Courageously" is an adverb, "encourage" a verb and "courageousness" a noun.'],
  ['Word and Sentence Structure', 'Verb forms', M, 'Choose the correct sentence.', 'She does not like tea.', 'She do not like tea.', 'She does not likes tea.', 'She not like tea.', 'With "does not", the main verb stays in its base form (like).'],
];

export const ENGLISH_PASSAGES = [
  {
    id: 'jnv9-seed-keeper', title: 'The Seed Keeper',
    text: 'Every year after the harvest, Lalita walks from house to house in her village with a cloth bag. She is not asking for money. She is asking for a handful of seeds. Many families once grew their own kinds of rice, beans and millets, but over the years most of them switched to a few varieties sold in the market. The old seeds were forgotten, and some disappeared for ever. Lalita keeps the seeds she collects in clay pots sealed with cow dung and neem leaves, and she writes down where each kind came from. In spring, farmers borrow seeds from her. After their harvest they return twice the amount they took, so the store keeps growing. Some of the old rice varieties survive floods better; others need less water. "A seed is a library," Lalita says. "It remembers what our grandparents learned about this land."',
    questions: [
      ['Comprehension', E, 'Why does Lalita go from house to house after the harvest?', 'To collect seeds', 'To sell rice', 'To ask for money', 'To teach children', 'The passage says she asks for a handful of seeds, not money.'],
      ['Comprehension', M, 'How do farmers pay Lalita back for the seeds they borrow?', 'They return twice the amount of seed after their harvest', 'They pay her in money', 'They work in her field', 'They give her clay pots', 'This is why her store keeps growing.'],
      ['Comprehension', M, 'According to the passage, why are some old rice varieties valuable?', 'Some survive floods better and some need less water', 'They are sold at higher prices', 'They grow faster than market seeds', 'They need no soil', 'The passage names these two qualities.'],
      ['Vocabulary', M, 'In the passage, "switched to" means', 'changed to', 'ran away from', 'mixed with', 'turned off', 'Families stopped growing their own seeds and changed to market varieties.'],
      ['Inference', H, 'What does Lalita mean by "A seed is a library"?', 'A seed carries knowledge from the past about the land', 'Seeds should be kept in libraries', 'Books can be grown from seeds', 'Seeds are made of paper', 'She explains that a seed "remembers" what earlier farmers learned.'],
    ],
  },
  {
    id: 'jnv9-lighthouse', title: 'Lights on the Coast',
    text: 'Long before ships carried satellite navigation, sailors depended on lighthouses to find their way along dangerous coasts at night. Each lighthouse flashes its light in its own pattern, for example two flashes every ten seconds, so that a sailor who counts the flashes can tell which lighthouse he is looking at. In the past, a keeper lived at every lighthouse. He climbed the tower every evening, filled the lamp with oil, trimmed the wick and polished the large glass lenses that made the light strong enough to be seen many kilometres away. In storms he stayed awake all night. Today most lighthouses switch on automatically, and keepers are fewer. Yet ships still watch for them, because electronic equipment can fail, and a light on the shore never needs a signal from space.',
    questions: [
      ['Comprehension', E, 'How can a sailor tell one lighthouse from another at night?', 'Each lighthouse flashes in its own pattern', 'Each tower is painted a different colour', 'The keeper calls out its name', 'Each lighthouse is a different height', 'Counting the flashes tells the sailor which lighthouse it is.'],
      ['Comprehension', M, 'What did the keeper polish every evening?', 'The large glass lenses', 'The ships in the harbour', 'The walls of the tower', 'The oil can', 'The lenses made the light strong enough to be seen far away.'],
      ['Comprehension', M, 'Why do ships still watch for lighthouses today?', 'Electronic equipment can fail', 'Keepers ask them to', 'Satellites do not work over the sea', 'Lighthouses are beautiful', 'The last sentence gives this reason.'],
      ['Vocabulary', M, 'Which word in the passage means "cut neatly to make tidy"?', 'trimmed', 'polished', 'filled', 'climbed', 'The keeper trimmed the wick so that the lamp burned evenly.'],
      ['Title', E, 'Which is the best title for the passage?', 'Lights That Guide Ships', 'How to Build a Ship', 'Life on a Satellite', 'Storms at Sea', 'The whole passage is about how lighthouses help sailors.'],
    ],
  },
  {
    id: 'jnv9-root-bridges', title: 'Bridges That Grow',
    text: 'In the wet hills of Meghalaya, streams swell so quickly during the monsoon that wooden bridges often rot or are washed away. The Khasi people found an answer that grows stronger with age. They guide the roots of the rubber fig tree across a stream, sometimes through hollow trunks of betel-nut palms laid across the water. Over many years the roots thicken, twist together and reach the other bank, where they take hold in the soil. Stones are placed between the roots to make a path. A bridge like this may take fifteen years or more to become strong enough to walk on, but it does not rot, because it is alive. Some living root bridges are believed to be more than a hundred years old, and one famous bridge has two levels, one above the other. Visitors now come from far away to see them, and villagers work to make sure that tourism does not damage the very roots that hold the bridges together.',
    questions: [
      ['Comprehension', E, 'Why do wooden bridges not last long in these hills?', 'They rot or are washed away in the monsoon', 'Termites eat them in winter', 'People take them away', 'The hills are too cold', 'The first sentence gives the reason.'],
      ['Comprehension', M, 'The roots of which tree are used to make these bridges?', 'The rubber fig', 'The betel-nut palm', 'The banyan', 'Bamboo', 'Betel-nut trunks only guide the rubber fig roots across the water.'],
      ['Comprehension', M, 'Why does a living root bridge not rot?', 'Because it is alive', 'Because stones cover it', 'Because it is coated with oil', 'Because it never rains on it', 'The passage says it "does not rot, because it is alive".'],
      ['Vocabulary', M, 'In the passage, "swell" means', 'rise and become bigger', 'dry up', 'freeze', 'become clean', 'In the monsoon the streams fill up quickly and grow bigger.'],
      ['Inference', H, 'What worry do the villagers have today?', 'That tourism may damage the roots', 'That the bridges are too old to use', 'That no visitors come', 'That the roots have become too thick', 'They work to make sure tourism does not damage the roots.'],
    ],
  },
];

export const HINDI = {
  'संधि': [
    ['संधि-विच्छेद', M, '\'महोत्सव\' का सही संधि-विच्छेद है —', 'महा + उत्सव', 'मह + उत्सव', 'महो + त्सव', 'महा + ओत्सव', 'आ + उ = ओ (गुण संधि): महा + उत्सव = महोत्सव।'],
    ['संधि-विच्छेद', H, '\'सदाचार\' का सही संधि-विच्छेद है —', 'सत् + आचार', 'सदा + चार', 'स + दाचार', 'सदाच + आर', 'त् के बाद स्वर आने पर त् का द् हो जाता है (व्यंजन संधि): सत् + आचार = सदाचार।'],
    ['संधि-विच्छेद', H, '\'निश्चल\' का सही संधि-विच्छेद है —', 'निः + चल', 'नि + श्चल', 'निश + चल', 'निश्च + ल', 'विसर्ग के बाद च आने पर विसर्ग श् हो जाता है (विसर्ग संधि)।'],
  ],
  'समास': [
    ['समास के भेद', M, '\'पंचवटी\' में कौन-सा समास है?', 'द्विगु', 'द्वंद्व', 'तत्पुरुष', 'अव्ययीभाव', 'पाँच वटों (बरगद के पेड़ों) का समूह — पहला पद संख्यावाचक है, इसलिए द्विगु समास।'],
    ['समास के भेद', E, '\'पाप-पुण्य\' में कौन-सा समास है?', 'द्वंद्व', 'द्विगु', 'कर्मधारय', 'अव्ययीभाव', 'पाप और पुण्य — दोनों पद प्रधान हैं और बीच में \'और\' छिपा है।'],
    ['समास के भेद', M, '\'आजन्म\' में कौन-सा समास है?', 'अव्ययीभाव', 'तत्पुरुष', 'द्वंद्व', 'द्विगु', 'पहला पद \'आ\' अव्यय है: जन्म से लेकर।'],
  ],
  'पर्यायवाची शब्द': [
    ['पर्यायवाची', E, '\'पवन\' का पर्यायवाची शब्द है —', 'समीर', 'नीर', 'अनल', 'धरा', 'पवन, समीर, वायु, हवा एक ही अर्थ के हैं; नीर = जल, अनल = आग, धरा = धरती।'],
    ['पर्यायवाची', M, '\'भौंरा\' का पर्यायवाची शब्द है —', 'भ्रमर', 'मयूर', 'कपोत', 'शुक', 'भौंरा, भ्रमर, मधुप एक ही अर्थ के हैं; मयूर = मोर, कपोत = कबूतर, शुक = तोता।'],
    ['पर्यायवाची', E, '\'कोयल\' का पर्यायवाची शब्द है —', 'कोकिला', 'काक', 'उलूक', 'बक', 'कोयल को पिक और कोकिला भी कहते हैं; काक = कौआ, उलूक = उल्लू, बक = बगुला।'],
  ],
  'विलोम शब्द': [
    ['विलोम', M, '\'मौखिक\' का विलोम शब्द है —', 'लिखित', 'मुखर', 'वाचिक', 'मौलिक', 'मुँह से कही गई बात मौखिक, लिखी हुई बात लिखित। वाचिक का अर्थ भी मौखिक ही है।'],
    ['विलोम', E, '\'सुगंध\' का विलोम शब्द है —', 'दुर्गंध', 'सौगंध', 'गंधक', 'चंदन', 'सौगंध का अर्थ है शपथ; गंधक एक खनिज है।'],
    ['विलोम', H, '\'मितव्ययी\' का विलोम शब्द है —', 'अपव्ययी', 'मितभाषी', 'सदाचारी', 'परिश्रमी', 'सोच-समझकर कम ख़र्च करने वाला मितव्ययी; व्यर्थ ख़र्च करने वाला अपव्ययी।'],
  ],
  'मुहावरे': [
    ['मुहावरों के अर्थ', M, '\'दाल न गलना\' मुहावरे का अर्थ है —', 'युक्ति सफल न होना', 'खाना कच्चा रह जाना', 'भूख न लगना', 'पैसा बचाना', 'चोर ने बहुत बहाने बनाए, पर पुलिस के सामने उसकी दाल न गली।'],
    ['मुहावरों के अर्थ', H, '\'गागर में सागर भरना\' मुहावरे का अर्थ है —', 'थोड़े शब्दों में बहुत बड़ी बात कहना', 'घड़े में पानी भरना', 'असंभव काम करना', 'समुद्र की यात्रा करना', 'बिहारी के दोहों के लिए कहा जाता है कि उनमें गागर में सागर भरा है।'],
    ['मुहावरों के अर्थ', H, '\'आस्तीन का साँप\' किसे कहते हैं?', 'साथ रहकर धोखा देने वाले व्यक्ति को', 'कपड़ों में छिपे साँप को', 'बहुत डरपोक व्यक्ति को', 'सपेरे को', 'जो मित्र बनकर साथ रहे और समय आने पर नुक़सान पहुँचाए, वह आस्तीन का साँप है।'],
  ],
  'वाक्यांश के लिए एक शब्द': [
    ['एक शब्द', M, '\'जो दूर की बात सोच ले\' के लिए एक शब्द है —', 'दूरदर्शी', 'दूरस्थ', 'दूरगामी', 'दूरभाष', 'दूरस्थ = दूर स्थित; दूरभाष = टेलीफ़ोन।'],
    ['एक शब्द', M, '\'जो किसी के गुण-दोष बताए\' के लिए एक शब्द है —', 'आलोचक', 'प्रशंसक', 'पाठक', 'लेखक', 'प्रशंसक केवल प्रशंसा करता है; आलोचक गुण और दोष दोनों परखता है।'],
    ['एक शब्द', M, '\'जो दूसरों पर निर्भर हो\' के लिए एक शब्द है —', 'पराश्रित', 'स्वावलंबी', 'आत्मनिर्भर', 'स्वतंत्र', 'स्वावलंबी और आत्मनिर्भर का अर्थ इसका उल्टा है।'],
  ],
  'उपसर्ग': [
    ['उपसर्ग', E, '\'अनुभव\' शब्द में उपसर्ग है —', 'अनु', 'अ', 'अन', 'भव', 'अनु + भव = अनुभव; इसी तरह अनु + शासन = अनुशासन।'],
    ['उपसर्ग', M, '\'प्रत्येक\' शब्द में उपसर्ग है —', 'प्रति', 'प्र', 'प्रत्य', 'एक', 'प्रति + एक = प्रत्येक (इ + ए = ये, यण संधि)।'],
    ['उपसर्ग', M, '\'निर्दोष\' शब्द में उपसर्ग है —', 'निर्', 'नि', 'दोष', 'निर्द', 'निर् + दोष = निर्दोष; \'निर्\' का अर्थ है बिना।'],
  ],
  'प्रत्यय': [
    ['प्रत्यय', M, '\'चमकीला\' शब्द में प्रत्यय है —', 'ईला', 'ला', 'चमक', 'कीला', 'चमक + ईला = चमकीला; इसी तरह रंग + ईला = रंगीला।'],
    ['प्रत्यय', M, '\'घबराहट\' शब्द में प्रत्यय है —', 'आहट', 'हट', 'अट', 'घबरा', 'घबरा + आहट = घबराहट; इसी तरह चिकना + आहट = चिकनाहट।'],
    ['प्रत्यय', E, '\'मानवता\' शब्द में प्रत्यय है —', 'ता', 'आ', 'मानव', 'वता', 'मानव + ता = मानवता; इसी तरह सुंदर + ता = सुंदरता।'],
  ],
  'शुद्ध वर्तनी': [
    ['वर्तनी', M, 'शुद्ध वर्तनी वाला शब्द चुनिए —', 'सौंदर्य', 'सौंर्दय', 'सोंदर्य', 'सौंदर्या', 'सुंदर + य = सौंदर्य; \'र्\' \'य\' के ऊपर लगता है।'],
    ['वर्तनी', H, 'शुद्ध वर्तनी वाला शब्द चुनिए —', 'उत्कृष्ट', 'उत्कृष्ठ', 'उत्क्रष्ट', 'उतकृष्ट', '\'कृ\' में ऋ की मात्रा और अंत में \'ष्ट\' (ट) है, \'ष्ठ\' नहीं।'],
    ['वर्तनी', H, 'शुद्ध वर्तनी वाला शब्द चुनिए —', 'प्रामाणिक', 'प्रमाणिक', 'प्रामाणीक', 'परामाणिक', 'प्रमाण + इक = प्रामाणिक; इक जुड़ने पर पहला स्वर \'प्र\' से \'प्रा\' हो जाता है।'],
  ],
  'शब्द-भेद': [
    ['क्रिया', E, '\'बच्चे मैदान में खेल रहे हैं।\' इस वाक्य में क्रिया कौन-सी है?', 'खेल रहे हैं', 'बच्चे', 'मैदान', 'में', 'जिस शब्द से किसी काम के होने का पता चले, वह क्रिया है।'],
    ['विशेषण', E, '\'मीठा आम\' में \'मीठा\' शब्द है —', 'विशेषण', 'संज्ञा', 'क्रिया', 'क्रियाविशेषण', 'यह संज्ञा \'आम\' की विशेषता बताता है।'],
    ['संज्ञा के भेद', M, '\'झुंड\' कौन-सी संज्ञा है?', 'समूहवाचक', 'भाववाचक', 'व्यक्तिवाचक', 'द्रव्यवाचक', 'झुंड किसी समूह का नाम है; इसी तरह कक्षा, भीड़, सेना।'],
  ],
};

export const HINDI_PASSAGES = [
  {
    id: 'jnv9-johad', title: 'वर्षा की हर बूँद',
    text: 'राजस्थान के कई गाँवों में बरसात बहुत कम होती है। वहाँ के लोग सदियों से वर्षा की हर बूँद को बचाने का काम करते आए हैं। घरों की छतों पर गिरा पानी नालियों से होकर ज़मीन के नीचे बने टाँकों में जमा किया जाता है। गाँव के बाहर छोटे-छोटे तालाब, जिन्हें जोहड़ कहते हैं, बरसात का पानी रोक लेते हैं। इससे आसपास के कुओं में भी पानी का स्तर बढ़ जाता है। गाँव के लोग मिलकर हर साल गर्मियों में जोहड़ की मिट्टी निकालते हैं, ताकि अगली वर्षा में उसमें अधिक पानी भर सके। बुज़ुर्ग कहते हैं, "दौड़ते पानी को चलना सिखाओ और चलते पानी को रुकना।"',
    questions: [
      ['अपठित गद्यांश', E, 'छतों पर गिरा वर्षा का पानी कहाँ जमा किया जाता है?', 'ज़मीन के नीचे बने टाँकों में', 'नदी में', 'खेतों में', 'मिट्टी के घड़ों में', 'गद्यांश के अनुसार यह पानी नालियों से होकर टाँकों में जाता है।'],
      ['अपठित गद्यांश', E, 'गद्यांश के अनुसार \'जोहड़\' क्या है?', 'बरसात का पानी रोकने वाला छोटा तालाब', 'गहरा कुआँ', 'एक नदी', 'पानी की नाली', 'गाँव के बाहर बने छोटे तालाबों को जोहड़ कहते हैं।'],
      ['अपठित गद्यांश', M, 'जोहड़ में पानी रुकने से आसपास के कुओं पर क्या असर होता है?', 'उनमें पानी का स्तर बढ़ जाता है', 'वे सूख जाते हैं', 'उनका पानी खारा हो जाता है', 'कोई असर नहीं होता', 'रुका हुआ पानी धीरे-धीरे ज़मीन में रिसकर कुओं तक पहुँचता है।'],
      ['अपठित गद्यांश', M, 'गाँव के लोग गर्मियों में जोहड़ की मिट्टी क्यों निकालते हैं?', 'ताकि अगली वर्षा में उसमें अधिक पानी भर सके', 'मिट्टी बेचने के लिए', 'मछलियाँ पकड़ने के लिए', 'खेल का मैदान बनाने के लिए', 'मिट्टी निकालने से जोहड़ गहरा होता है।'],
      ['शब्दार्थ', M, '\'सदियों\' शब्द का अर्थ है —', 'सैकड़ों वर्षों', 'कुछ दिनों', 'सर्दियों में', 'कुछ घंटों', 'एक सदी सौ वर्ष की होती है।'],
    ],
  },
  {
    id: 'jnv9-pustakalay', title: 'गाँव का पुस्तकालय',
    text: 'मोहन के गाँव में कोई पुस्तकालय नहीं था। शहर से पढ़कर लौटने के बाद उसने अपने घर के बरामदे में एक अलमारी रखी और उसमें अपनी पुरानी किताबें सजा दीं। पहले-पहल केवल दो-तीन बच्चे आए। धीरे-धीरे बच्चों की संख्या बढ़ने लगी। कुछ लोगों ने अपनी किताबें दान कर दीं और पंचायत ने एक कमरा दे दिया। अब वहाँ हर शाम बच्चे कहानियाँ पढ़ते हैं और बड़े लोग अख़बार। मोहन का मानना है कि किताबें मनुष्य की सबसे अच्छी मित्र होती हैं, क्योंकि वे बिना कुछ माँगे हमेशा कुछ-न-कुछ सिखाती हैं।',
    questions: [
      ['अपठित गद्यांश', E, 'मोहन ने किताबों की पहली अलमारी कहाँ रखी?', 'अपने घर के बरामदे में', 'पंचायत भवन में', 'विद्यालय में', 'शहर में', 'पंचायत का कमरा बाद में मिला।'],
      ['अपठित गद्यांश', E, 'पंचायत ने पुस्तकालय के लिए क्या दिया?', 'एक कमरा', 'नई किताबें', 'एक अलमारी', 'अख़बार', 'कुछ लोगों ने किताबें दान कीं और पंचायत ने कमरा दिया।'],
      ['अपठित गद्यांश', M, 'मोहन किताबों को सबसे अच्छी मित्र क्यों मानता है?', 'वे बिना कुछ माँगे हमेशा कुछ सिखाती हैं', 'वे सस्ती होती हैं', 'वे सुंदर दिखती हैं', 'वे जल्दी पढ़ी जाती हैं', 'गद्यांश का अंतिम वाक्य यही कारण बताता है।'],
      ['शब्दार्थ', M, '\'दान\' का अर्थ है —', 'बदले में कुछ लिए बिना देना', 'उधार देना', 'बेचना', 'छिपाकर रखना', 'लोगों ने अपनी किताबें पुस्तकालय को मुफ़्त दे दीं।'],
      ['शीर्षक', E, 'गद्यांश का सबसे उपयुक्त शीर्षक है —', 'गाँव का पुस्तकालय', 'शहर की पढ़ाई', 'पंचायत का चुनाव', 'अख़बार का महत्व', 'पूरा गद्यांश पुस्तकालय बनने की कहानी है।'],
    ],
  },
  {
    id: 'jnv9-madhumakkhi', title: 'नन्ही मधुमक्खियाँ',
    text: 'मधुमक्खियाँ केवल शहद ही नहीं देतीं, वे खेती के लिए भी बहुत उपयोगी हैं। जब कोई मधुमक्खी फूल का रस लेने बैठती है, तो उसके शरीर पर परागकण चिपक जाते हैं। दूसरे फूल पर बैठने पर ये परागकण वहाँ पहुँच जाते हैं। इसी से फूलों में फल और बीज बनते हैं। एक छत्ते में हज़ारों मधुमक्खियाँ मिलकर काम करती हैं। कुछ भोजन जुटाती हैं, कुछ छत्ते की रक्षा करती हैं और कुछ बच्चों की देखभाल करती हैं। खेतों में ज़हरीले कीटनाशकों के अधिक प्रयोग से मधुमक्खियों की संख्या घट रही है। यदि मधुमक्खियाँ न रहें, तो अनेक फसलों की पैदावार कम हो जाएगी।',
    questions: [
      ['अपठित गद्यांश', M, 'गद्यांश के अनुसार मधुमक्खी एक फूल के परागकण दूसरे फूल तक कैसे पहुँचाती है?', 'अपने शरीर पर चिपके परागकणों से', 'शहद में मिलाकर', 'छत्ते में रखकर', 'पानी में घोलकर', 'रस लेते समय परागकण उसके शरीर पर चिपक जाते हैं।'],
      ['अपठित गद्यांश', E, 'मधुमक्खियों की संख्या क्यों घट रही है?', 'ज़हरीले कीटनाशकों के अधिक प्रयोग से', 'फूल अधिक होने से', 'शहद कम बनने से', 'छत्ते बड़े होने से', 'गद्यांश में यही कारण दिया गया है।'],
      ['अपठित गद्यांश', M, 'छत्ते की मधुमक्खियों के बारे में कौन-सी बात सही है?', 'वे मिलकर अलग-अलग काम करती हैं', 'वे अकेले रहती हैं', 'सभी एक ही काम करती हैं', 'वे केवल शहद खाती हैं', 'कुछ भोजन जुटाती हैं, कुछ रक्षा करती हैं और कुछ बच्चों की देखभाल।'],
      ['शब्दार्थ', E, '\'पैदावार\' शब्द का अर्थ है —', 'उपज', 'बीमारी', 'खाद', 'वर्षा', 'खेत में जितनी फसल पैदा होती है, उसे पैदावार या उपज कहते हैं।'],
      ['प्रत्यय', H, '\'ज़हरीले\' शब्द में मूल शब्द \'ज़हर\' के साथ कौन-सा प्रत्यय जुड़ा है?', 'ईला (ईले)', 'ज़', 'हर', 'रीले', 'ज़हर + ईला = ज़हरीला; बहुवचन में ज़हरीले।'],
    ],
  },
];
