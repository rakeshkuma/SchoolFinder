// More AISSEE Class IX questions (6 Dec 2026, for full mocks 3–5), written for this bank from facts that do not change:
// an English reading passage at the Class VIII standard, and three more Social Science questions for each chapter
// written in class9.mjs (their first questions were all used by the earlier sets). Same chapter names as class9.mjs.
// Social rows: [topic, difficulty, prompt, correct, w1, w2, w3, why].
import { E, H, M, make } from '../rms/util.mjs';

const PASSAGES = [
  ['aissee9-library-van', 'The Library Van', 'Every second Saturday, a blue van rattled up the hill road to Meena\'s village. Its sides opened like wings to show shelves packed with books, and the driver, a retired teacher called Mr Rao, set out a folding table and a register. At first only a few children came, more curious about the van than the books. Meena borrowed a thin book of folk tales because it looked easy. She finished it in two evenings and was waiting at the turning a full hour before the van arrived the next time. Soon she was reading aloud to her younger brothers, who could not yet read themselves. By the end of the year, the queue at the folding table was longer than the van. When the district office wrote that the service might stop for lack of money, the villagers collected enough to pay for its fuel for another year. "A road brings things to sell," Mr Rao told them, "but a library brings things to keep."', [
    ['How often did the library van come to the village?', 'Every second Saturday', ['Every day', 'Once a year', 'Every Sunday'], 'The first sentence says "Every second Saturday".'],
    ['Why did Meena first choose the book of folk tales?', 'It looked easy to read', ['Mr Rao told her to', 'Her brothers wanted it', 'It was the only book left'], 'She borrowed it "because it looked easy".'],
    ['Which detail shows that Meena had come to love reading?', 'She waited at the turning an hour before the van came', ['She returned the book late', 'She borrowed a thin book', 'She sat at the folding table'], 'Waiting a full hour early shows how eager she had become.'],
    ['What did the villagers do when the service was about to stop?', 'They collected money to pay for the van\'s fuel', ['They bought the van from the district', 'They built a library in the village', 'They asked Mr Rao to drive for free'], 'They "collected enough to pay for its fuel for another year".'],
    ['What does Mr Rao mean by "a library brings things to keep"?', 'Knowledge from books stays with people for life', ['Library books never have to be returned', 'Libraries sell things more cheaply than shops', 'Roads are not needed near a library'], 'Unlike goods that are sold, what people learn from books stays with them.'],
  ]],
];

/** The passages with their five questions each (easy, easy, medium, medium, hard), English only. */
export function aisseePassages9More(r) {
  return PASSAGES.map(([pid, title, text, qs]) => ({
    passage: { id: pid, title, text },
    questions: qs.map(([prompt, correct, wrong, why], i) => make(r, { section: 'English', chapter: 'Comprehension Passages', topic: 'Comprehension',
      difficulty: i < 2 ? E : i < 4 ? M : H, prompt, correct, wrong, explanation: why, passageId: pid })),
  }));
}

const SOCIAL = {
  'Geographical Diversity of India': [
    ['Physical divisions', E, 'Which plateau covers most of peninsular India?', 'The Deccan Plateau', 'The Tibetan Plateau', 'The Malwa Plateau', 'The Chota Nagpur Plateau', 'The Deccan Plateau lies between the Western Ghats and the Eastern Ghats.'],
    ['Rivers', M, 'Which river is called the "Dakshin Ganga" (the Ganga of the south)?', 'Godavari', 'Narmada', 'Tapi', 'Mahanadi', 'The Godavari is the longest river of peninsular India.'],
    ['Physical divisions', M, 'The Western Ghats run along which side of India?', 'The west coast, by the Arabian Sea', 'The east coast, by the Bay of Bengal', 'The northern border', 'The middle of the Ganga plains', 'The Western Ghats (Sahyadri) run parallel to the west coast.'],
  ],
  'Weather and Climate': [
    ['Instruments', E, 'Which instrument measures rainfall?', 'Rain gauge', 'Barometer', 'Anemometer', 'Thermometer', 'A rain gauge collects rain so that it can be measured.'],
    ['Seasons', M, 'In most of India, the hot weather season (summer) lasts from', 'March to May', 'December to February', 'July to September', 'October to November', 'Summer comes before the south-west monsoon arrives in June.'],
    ['Climate', H, 'Places near the sea have milder summers and winters because', 'the sea heats up and cools down more slowly than land', 'it never rains near the sea', 'the sun is weaker near the sea', 'sea winds always bring snow', 'Water warms and cools slowly, so the sea keeps coastal places from getting very hot or very cold.'],
  ],
  'Landforms and Life': [
    ['Plateaus', M, 'Plateaus are very useful to people mainly because many of them are', 'rich in minerals', 'covered with snow all year', 'below sea level', 'made only of sand', 'Plateaus such as the Chota Nagpur Plateau hold large mineral deposits.'],
    ['Mountains', M, 'Why do fewer people live in mountain areas than on plains?', 'Steep land and cold weather make farming and travel difficult', 'Mountains have no water at all', 'It is always hot in the mountains', 'No plants grow in the mountains', 'Flat, fertile plains are easier to farm and build on.'],
    ['Plains', E, 'Most of the world\'s people live on', 'plains', 'mountains', 'plateaus', 'glaciers', 'Plains have fertile soil and flat land for farms, roads and towns.'],
  ],
  'Locating Places on the Earth': [
    ['Latitudes', E, 'Lines drawn on a globe from east to west, parallel to the Equator, are called', 'parallels of latitude', 'meridians of longitude', 'contour lines', 'time zones', 'Parallels of latitude run east–west; meridians run from pole to pole.'],
    ['Longitude and time', M, 'The Earth turns through 360° in 24 hours. Through how many degrees does it turn in one hour?', '15°', '10°', '24°', '30°', '360 ÷ 24 = 15°, which is why places 15° apart differ by one hour.'],
    ['Latitudes', H, 'The Tropic of Capricorn lies at', '23½° S', '23½° N', '66½° S', '0°', 'It is 23½° south of the Equator; the Tropic of Cancer is 23½° north.'],
  ],
  'Oceans and Continents': [
    ['Continents', E, 'How many continents are there on the Earth?', 'Seven', 'Five', 'Six', 'Nine', 'Asia, Africa, North America, South America, Antarctica, Europe and Australia.'],
    ['Continents', M, 'Which is the smallest continent?', 'Australia', 'Europe', 'Antarctica', 'South America', 'Australia is the smallest continent; it is surrounded by oceans.'],
    ['Oceans', H, 'Which is the smallest and shallowest ocean?', 'Arctic Ocean', 'Indian Ocean', 'Atlantic Ocean', 'Southern Ocean', 'The Arctic Ocean lies around the North Pole.'],
  ],
  'From the Rulers to the Ruled: Types of Government': [
    ['Democracy', M, 'In a democracy, if people are unhappy with the government, they can', 'vote it out at the next election', 'never change it', 'ask a king to choose another one', 'only complain to other countries', 'Regular elections let the people change their government.'],
    ['Types of government', M, 'Rule by a small group of powerful people is called', 'oligarchy', 'democracy', 'republic', 'anarchy', '"Oligarchy" means rule by a few.'],
    ['Types of government', H, 'A government run by religious leaders according to religious laws is a', 'theocracy', 'monarchy', 'democracy', 'republic', '"Theo" means god; in a theocracy religious leaders rule.'],
  ],
  'The Constitution of India': [
    ['Making the Constitution', E, 'Which body drafted and adopted the Constitution of India?', 'The Constituent Assembly', 'The Supreme Court', 'The Election Commission', 'The Reserve Bank of India', 'The Constituent Assembly debated the Constitution and adopted it.'],
    ['Making the Constitution', M, 'Who was the President of the Constituent Assembly?', 'Dr Rajendra Prasad', 'Dr B. R. Ambedkar', 'Jawaharlal Nehru', 'Sardar Vallabhbhai Patel', 'Dr Rajendra Prasad presided over the Assembly; Dr Ambedkar chaired its Drafting Committee.'],
    ['Fundamental Duties', H, 'Respecting the National Flag and the National Anthem is one of our', 'Fundamental Duties', 'Fundamental Rights', 'Directive Principles', 'Emergency powers', 'Article 51A of the Constitution lists the Fundamental Duties.'],
  ],
  'Grassroots Democracy: Local Self-Government': [
    ['Urban local bodies', E, 'Local government in a big city is run by the', 'Municipal Corporation', 'Gram Panchayat', 'Zila Parishad', 'Gram Sabha', 'Large cities have a Municipal Corporation headed by a Mayor.'],
    ['Panchayati Raj', M, 'The three levels of the Panchayati Raj system are the village, the block and the', 'district', 'state', 'country', 'ward', 'Gram Panchayat (village), Panchayat Samiti (block) and Zila Parishad (district).'],
    ['Panchayati Raj', H, 'What share of seats in panchayats does the Constitution reserve for women?', 'Not less than one-third', 'One-tenth', 'None', 'All of them', 'The 73rd Amendment reserves at least one-third of the seats for women; many states reserve half.'],
  ],
  'From Barter to Money': [
    ['Forms of money', E, 'Which of these is a way of paying that uses no coins or notes?', 'Paying through UPI on a mobile phone', 'Exchanging rice for cloth', 'Paying with cowrie shells', 'Paying with salt', 'Digital payments move money from one bank account to another.'],
    ['History of money', M, 'Small sea shells used as money in many parts of India long ago were called', 'cowries', 'pearls', 'corals', 'conches', 'Cowrie shells were used as money for centuries.'],
    ['Functions of money', M, 'Money makes buying and selling easier because it is', 'accepted by everyone in exchange for goods and services', 'a kind of food', 'only for the rich', 'a way to avoid work', 'With money, a seller does not have to find a buyer who has exactly what the seller wants.'],
  ],
  'Understanding Markets': [
    ['Kinds of markets', E, 'A shop near your home that sells daily needs such as milk and bread is a', 'neighbourhood shop', 'wholesale market', 'stock exchange', 'factory', 'Neighbourhood shops sell everyday goods close to where people live.'],
    ['Kinds of markets', M, 'Buying and selling over the internet is called', 'online shopping (e-commerce)', 'barter', 'wholesale trade', 'a weekly haat', 'Goods are ordered on a website or an app and delivered to the buyer.'],
    ['Weekly markets', M, 'Why are things in a weekly market often cheaper than in a big shop?', 'The sellers do not pay rent for permanent shops', 'The government pays the sellers', 'The goods are all second-hand', 'Buyers are not allowed to bargain', 'With no rent, electricity bills or staff wages, weekly-market sellers can charge less.'],
  ],
  'Economic Activities Around Us': [
    ['Primary activities', E, 'Fishing, farming and mining are examples of', 'primary activities', 'secondary activities', 'tertiary activities', 'non-economic activities', 'Primary activities take things directly from nature.'],
    ['Economic activities', M, 'Which of these is an economic activity?', 'A tailor stitching clothes for customers', 'A child playing cricket with friends', 'A grandfather telling stories to his grandchildren', 'A girl helping a friend with homework', 'An economic activity earns money or produces goods and services for sale.'],
    ['Sectors', H, 'Banking, transport and communication belong to the', 'tertiary sector', 'primary sector', 'secondary sector', 'household sector', 'They provide services, so they are tertiary activities.'],
  ],
  'The Beginnings of Indian Civilisation': [
    ['Harappan sites', M, 'Which Harappan city, now in Pakistan, gave the civilisation its name after it was excavated in the 1920s?', 'Harappa', 'Lothal', 'Dholavira', 'Kalibangan', 'Harappa was the first city of the civilisation to be excavated.'],
    ['Harappan crafts', M, 'Most Harappan seals were carved from', 'steatite (soapstone)', 'iron', 'glass', 'marble', 'Steatite is a soft stone that is easy to carve and was then fired.'],
    ['Harappan crafts', H, 'Which metal was NOT used by the Harappans?', 'Iron', 'Copper', 'Bronze', 'Gold', 'The Harappans used copper, bronze, gold and silver; iron came into use in India much later.'],
  ],
  "India's Cultural Roots": [
    ['Buddhism', E, 'Where did the Buddha give his first sermon?', 'Sarnath', 'Bodh Gaya', 'Lumbini', 'Kushinagar', 'He gained enlightenment at Bodh Gaya and gave his first sermon at Sarnath near Varanasi.'],
    ['Jainism', M, 'Who was the 24th tirthankara of Jainism?', 'Vardhamana Mahavira', 'Rishabhanatha', 'Parshvanatha', 'Gautama Buddha', 'Mahavira was the 24th tirthankara; Parshvanatha was the 23rd.'],
    ['Vedas', M, 'For centuries, the Vedas were passed from one generation to the next', 'by memorising and reciting them', 'in printed books', 'on stone pillars', 'through paintings', 'They were learnt by heart and recited long before they were written down.'],
  ],
  'New Beginnings: Cities and States': [
    ['Ancient cities', E, 'Pataliputra, the capital of Magadha, is the old name of which city?', 'Patna', 'Prayagraj', 'Varanasi', 'Delhi', 'Pataliputra stood where Patna is today.'],
    ['Mahajanapadas', M, 'Why did many mahajanapadas build huge walls around their capitals?', 'To protect them from attacks', 'To keep out the monsoon rain', 'To stop farmers from leaving', 'To mark the border of the country', 'Rival kings often attacked one another, so capitals were fortified.'],
    ['Ancient cities', M, 'Kashi, an important city of ancient times, is today known as', 'Varanasi', 'Patna', 'Ujjain', 'Mathura', 'Kashi (Varanasi) was the capital of the Kashi mahajanapada.'],
  ],
  'The Rise of Empires': [
    ['Ashoka', E, 'Ashoka spread his message of dhamma mainly through', 'inscriptions on rocks and pillars', 'newspapers', 'radio broadcasts', 'printed books', 'His edicts were carved on rocks and pillars across his empire.'],
    ['Mauryas', M, 'Who was the teacher and adviser of Chandragupta Maurya?', 'Chanakya (Kautilya)', 'Kalidasa', 'Aryabhata', 'Megasthenes', 'Chanakya helped Chandragupta found the Maurya Empire.'],
    ['Mauryas', H, 'Megasthenes, who wrote the "Indica", lived at the court of', 'Chandragupta Maurya', 'Ashoka', 'Samudragupta', 'Harshavardhana', 'Seleucus sent Megasthenes as his ambassador to Chandragupta Maurya.'],
  ],
  'The Age of Reorganisation': [
    ['Art', M, 'The Gandhara school of art, which made some of the earliest images of the Buddha, grew up in the', 'north-west of the subcontinent', 'far south', 'north-east hills', 'Andaman Islands', 'Gandhara lay in what is now north-west Pakistan and eastern Afghanistan.'],
    ['Kalinga', M, 'Kharavela, known from the Hathigumpha inscription near Bhubaneswar, was a king of', 'Kalinga', 'Magadha', 'Gandhara', 'Kashmir', 'The inscription in the Udayagiri caves records Kharavela of Kalinga.'],
    ['Trade', H, 'In the centuries after the Mauryas, ports of south India sent pepper, spices and cloth mostly to', 'the Roman Empire', 'the Aztec Empire', 'Australia', 'the Inca Empire', 'Hoards of Roman coins found in south India show this trade.'],
  ],
  'The Gupta Era: An Age of Tireless Creativity': [
    ['Gupta rulers', E, 'The first great Gupta ruler, who took the title "Maharajadhiraja" in the 4th century CE, was', 'Chandragupta I', 'Chandragupta Maurya', 'Ashoka', 'Harshavardhana', 'Chandragupta I (about 320 CE) made the Guptas a major power.'],
    ['Gupta science', M, 'Which Gupta-age scholar explained that the Earth turns on its axis?', 'Aryabhata', 'Kalidasa', 'Faxian', 'Banabhatta', 'Aryabhata explained day and night by the Earth\'s rotation.'],
    ['Gupta metal work', H, 'The iron pillar at Mehrauli in Delhi, which has hardly rusted in over 1,500 years, dates from the', 'Gupta age', 'Mughal age', 'British period', 'Harappan age', 'Its inscription is from the time of a Gupta king, usually identified as Chandragupta II.'],
  ],
};

/** Three more Social Science questions for each chapter written in class9.mjs. */
export function aisseeSocial9More(r) {
  return Object.entries(SOCIAL).flatMap(([chapter, list]) => list.map(([topic, difficulty, prompt, correct, w1, w2, w3, explanation]) =>
    make(r, { section: 'Social Science', chapter, topic, difficulty, prompt, correct, wrong: [w1, w2, w3], explanation })));
}

/** Rows [difficulty, prompt, correct, w1, w2, w3, why]: the Familial Relations questions of the generator are all used. */
const FAMILY = [
  [M, 'Pointing to a man, Neha says, "He is the son of my grandfather\'s only son." How is the man related to Neha?', 'Brother', 'Father', 'Uncle', 'Cousin', 'Her grandfather\'s only son is her father, and her father\'s son is her brother.'],
  [M, 'A is the brother of B. B is the daughter of C. How is A related to C?', 'Son', 'Brother', 'Father', 'Nephew', 'B is C\'s daughter and A is B\'s brother, so A is C\'s son.'],
  [H, 'P is the father of Q. Q is the sister of R. R is the husband of S. How is S related to P?', 'Daughter-in-law', 'Daughter', 'Sister', 'Wife', 'R is P\'s son (Q\'s brother), and S is R\'s wife, so S is P\'s daughter-in-law.'],
  [M, 'Introducing a girl, Amit says, "Her mother is the only daughter of my mother." How is Amit related to the girl?', 'Maternal uncle', 'Father', 'Brother', 'Grandfather', 'The only daughter of Amit\'s mother is Amit\'s sister, the girl\'s mother; so Amit is her mother\'s brother.'],
  [H, 'X\'s mother is the sister of Y\'s father. How is X related to Y?', 'Cousin', 'Brother or sister', 'Nephew or niece', 'Uncle or aunt', 'Their parents are brother and sister, so X and Y are cousins.'],
  [E, 'Meera is the wife of Arjun. Arjun is the only son of Kamla. How is Kamla related to Meera?', 'Mother-in-law', 'Mother', 'Sister-in-law', 'Aunt', 'Kamla is the mother of Meera\'s husband.'],
  [M, 'D is the father of E. E is the mother of F. G is the brother of E. How is G related to F?', 'Maternal uncle', 'Father', 'Grandfather', 'Brother', 'G is the brother of F\'s mother.'],
  [E, 'How is your father\'s father\'s only son related to you?', 'Father', 'Uncle', 'Grandfather', 'Brother', 'Your father\'s father has only one son, so that son is your father.'],
  [H, 'If "A + B" means A is the mother of B, and "A × B" means A is the brother of B, what does "P + Q × R" mean?', 'P is the mother of R', 'P is the sister of R', 'P is the aunt of R', 'R is the mother of P', 'P is Q\'s mother and Q is R\'s brother, so P is R\'s mother too.'],
];

/** Nine more Intelligence questions on familial relations, English only. */
export function aisseeFamily9More(r) {
  return FAMILY.map(([difficulty, prompt, correct, w1, w2, w3, explanation]) =>
    make(r, { section: 'Intelligence', chapter: 'Familial Relations', topic: 'Familial relations', difficulty, prompt, correct, wrong: [w1, w2, w3], explanation }));
}
