// Top-up rows for set 3 of Classes VI–VIII, written for SchoolDhundo on 12 Dec 2026 after the first build of
// set3d.mjs/set3e.mjs left rows out as repeats of bank questions. Same formats and originality rule; FIRST option correct.
export const MATHS3F = {
  8: [
    ['Proportional reasoning', 'Direct proportion', 'M', 'A car uses 6 litres of petrol to travel 90 km. How much petrol will it need for 150 km at the same rate?', ['10 litres', '9 litres', '12 litres', '25 litres'],
      'Petrol and distance are in direct proportion: 6 ÷ 90 = x ÷ 150, so x = 6 × 150 ÷ 90 = 10 litres.',
      'एक कार 90 किमी चलने में 6 लीटर पेट्रोल लेती है। उसी दर से 150 किमी के लिए कितना पेट्रोल चाहिए?', ['10 लीटर', '9 लीटर', '12 लीटर', '25 लीटर'],
      'पेट्रोल और दूरी सीधे अनुपात में हैं: 6 ÷ 90 = x ÷ 150, इसलिए x = 6 × 150 ÷ 90 = 10 लीटर।', () => `${(6 * 150) / 90} litres`],
    ['Exploring some geometric themes', 'Interior angles of a hexagon', 'M', 'What is the sum of the interior angles of a hexagon?', ['720°', '540°', '360°', '1080°'],
      'A polygon with n sides can be split into n − 2 triangles from one corner. A hexagon gives 4 triangles: 4 × 180° = 720°.',
      'षट्भुज के अंतःकोणों का योग कितना है?', null, 'n भुजाओं वाले बहुभुज को एक कोने से n − 2 त्रिभुजों में बाँटा जा सकता है। षट्भुज से 4 त्रिभुज: 4 × 180° = 720°।', () => `${(6 - 2) * 180}°`],
    ['Exploring some geometric themes', 'Diagonals of a polygon', 'H', 'How many diagonals does an octagon (8 sides) have?', ['20', '16', '28', '8'],
      'Each corner joins to 8 − 3 = 5 others by a diagonal, giving 8 × 5 = 40, but each diagonal is counted twice: 40 ÷ 2 = 20.',
      'अष्टभुज (8 भुजाएँ) के कितने विकर्ण होते हैं?', null, 'हर कोना 8 − 3 = 5 अन्य कोनों से विकर्ण द्वारा जुड़ता है, यानी 8 × 5 = 40, पर हर विकर्ण दो बार गिना गया: 40 ÷ 2 = 20।', () => String((8 * (8 - 3)) / 2)],
    ['Comparing quantities', 'Profit per cent', 'M', 'A shopkeeper buys a fan for ₹800 and sells it for ₹920. What is the profit per cent?', ['15%', '12%', '120%', '13%'],
      'Profit = 920 − 800 = ₹120. Profit per cent = 120 ÷ 800 × 100 = 15%. (Profit per cent is worked out on the cost price.)',
      'एक दुकानदार ₹800 में पंखा ख़रीदकर ₹920 में बेचता है। लाभ प्रतिशत क्या है?', null, 'लाभ = 920 − 800 = ₹120। लाभ प्रतिशत = 120 ÷ 800 × 100 = 15%। (लाभ प्रतिशत क्रय मूल्य पर निकाला जाता है।)', () => `${((920 - 800) / 800) * 100}%`],
    ['Exponents and powers', 'Zero and negative powers', 'M', 'What is the value of 3⁰ + 2⁻² × 4?', ['2', '5', '1', '17'],
      'Any non-zero number to the power 0 is 1, and 2⁻² = 1/4. So 1 + (1/4 × 4) = 1 + 1 = 2.',
      '3⁰ + 2⁻² × 4 का मान क्या है?', null, 'शून्येतर संख्या की घात 0 हो तो मान 1 होता है, और 2⁻² = 1/4। इसलिए 1 + (1/4 × 4) = 1 + 1 = 2।', () => String(3 ** 0 + 2 ** -2 * 4)],
  ],
};

export const SCIENCE3F = {
  7: [
    ['Soil', 'Water-holding soil', 'M', 'Which type of soil holds the most water?', ['Clayey soil', 'Sandy soil', 'Gravel', 'Loamy sand'],
      'Clay particles are very fine and packed closely, so clayey soil holds a lot of water. Sandy soil has large gaps and drains quickly.',
      'किस प्रकार की मिट्टी सबसे अधिक पानी रोकती है?', ['चिकनी (मृण्मय) मिट्टी', 'बलुई मिट्टी', 'बजरी', 'दोमट रेत'],
      'चिकनी मिट्टी के कण बहुत महीन और पास-पास होते हैं, इसलिए वह बहुत पानी रोकती है। बलुई मिट्टी में बड़े ख़ाली स्थान होते हैं और पानी जल्दी निकल जाता है।'],
  ],
  8: [
    ['Synthetic fibres and plastics', 'Rayon', 'M', 'Which fibre is made from wood pulp and is often called artificial silk?', ['Rayon', 'Nylon', 'Polyester', 'Wool'],
      'Rayon is made by treating wood pulp with chemicals, and it looks and feels like silk. Nylon and polyester are made from petrochemicals.',
      'कौन-सा रेशा लकड़ी की लुगदी से बनता है और प्रायः कृत्रिम रेशम कहलाता है?', ['रेयॉन', 'नायलॉन', 'पॉलिएस्टर', 'ऊन'],
      'रेयॉन लकड़ी की लुगदी को रसायनों से उपचारित करके बनता है, और रेशम जैसा दिखता व लगता है। नायलॉन और पॉलिएस्टर पेट्रो-रसायनों से बनते हैं।'],
    ['Combustion and flame', 'Ignition temperature', 'H', 'A paper cup filled with water can be heated over a flame without burning. Why?', ['The water takes in the heat, keeping the paper below its ignition temperature', 'Paper cannot burn', 'Water makes the flame cold', 'The cup is fireproof'],
      'Heat passes from the paper to the water, so the paper never gets hot enough to catch fire, which happens only at its ignition temperature.',
      'पानी से भरा काग़ज़ का कप लौ पर गर्म करने पर भी नहीं जलता। क्यों?', ['पानी ऊष्मा ले लेता है, जिससे काग़ज़ अपने ज्वलन ताप से नीचे रहता है', 'काग़ज़ जल नहीं सकता', 'पानी लौ को ठंडा कर देता है', 'कप अग्निरोधी है'],
      'ऊष्मा काग़ज़ से पानी में चली जाती है, इसलिए काग़ज़ कभी इतना गर्म नहीं होता कि आग पकड़े, जो केवल उसके ज्वलन ताप पर होता है।'],
    ['Combustion and flame', 'Zones of a flame', 'H', 'Which zone of a candle flame is the hottest?', ['The outer, non-luminous zone', 'The innermost dark zone', 'The middle, luminous zone', 'The wick'],
      'In the outer zone the wax vapour burns completely in plenty of air, so it is the hottest part. The inner dark zone has unburnt vapour.',
      'मोमबत्ती की लौ का कौन-सा भाग सबसे गर्म होता है?', ['बाहरी, अदीप्त भाग', 'सबसे भीतरी काला भाग', 'मध्य का दीप्त भाग', 'बत्ती'],
      'बाहरी भाग में मोम की वाष्प भरपूर हवा में पूरी तरह जलती है, इसलिए वह सबसे गर्म है। भीतरी काले भाग में बिना जली वाष्प होती है।'],
    ['Some natural phenomena', 'Static charge', 'M', 'A balloon rubbed on dry hair sticks to a wall. Why?', ['Rubbing gives it an electric charge', 'The balloon becomes magnetic', 'The wall is sticky', 'Air pressure inside the balloon increases'],
      'Rubbing transfers charge between hair and balloon. The charged balloon attracts the wall, which is the same kind of charging that leads to lightning in clouds.',
      'सूखे बालों पर रगड़ा गया गुब्बारा दीवार से चिपक जाता है। क्यों?', ['रगड़ने से उस पर विद्युत आवेश आ जाता है', 'गुब्बारा चुंबकीय हो जाता है', 'दीवार चिपचिपी है', 'गुब्बारे के अंदर हवा का दाब बढ़ जाता है'],
      'रगड़ने से बालों और गुब्बारे के बीच आवेश का स्थानांतरण होता है। आवेशित गुब्बारा दीवार को आकर्षित करता है; बादलों में तड़ित भी इसी तरह के आवेशन से होती है।'],
  ],
};

export const ENGLISH3F = {
  6: [
    ['Grammar', 'Punctuating direct speech', 'M', 'Which sentence is punctuated correctly?', ['She said, "I am ready."', 'She said "I am ready".', 'She said, I am ready.', '"She said, I am ready."'],
      "In direct speech a comma comes before the quotation, and the spoken words with their full stop go inside the quotation marks."],
    ['Vocabulary', 'Compound words', 'E', 'Which of these is a compound word made of two nouns?', ['toothbrush', 'quickly', 'happiness', 'unhappy'],
      "'Toothbrush' joins two nouns, tooth and brush. The others are made with suffixes or prefixes."],
  ],
  7: [
    ['Vocabulary', 'Phrasal verbs', 'M', "What does 'put off' mean in 'They put off the match because of rain'?", ['postponed', 'started', 'cancelled for ever', 'won'],
      "'Put off' means to move something to a later time, which is to postpone it."],
    ['Grammar', 'Question tags with let\'s', 'H', "Choose the correct question tag: Let's go for a walk, ___?", ['shall we', "don't we", 'will you', "aren't we"],
      "A suggestion starting with 'Let's' takes the tag 'shall we?'."],
    ['Reading', "Writer's purpose", 'M', "'Buy SuperClean today and make your floors shine like never before!' What is the writer mainly trying to do?", ['persuade the reader', 'tell a story', 'explain a science fact', 'describe a place'],
      "Words like 'Buy … today' and 'like never before' try to make the reader buy something, so the purpose is to persuade."],
    ['Grammar', 'Few and a few', 'H', 'Fill in the blank: ___ students came to the party, so it was very quiet.', ['Few', 'A few', 'Much', 'A little'],
      "'Few' (without 'a') means hardly any, which explains why it was quiet. 'A few' means some, and 'much' and 'a little' go with uncountable nouns."],
  ],
  8: [
    ['Grammar', 'Semicolons', 'H', 'Which sentence uses the semicolon correctly?', ['I wanted to go out; however, it was raining.', 'I wanted; to go out however it was raining.', 'I wanted to go out however; it was raining.', 'I; wanted to go out, however it was raining.'],
      "A semicolon joins two complete, related sentences; 'however' after it is followed by a comma."],
    ['Vocabulary', 'Silent letters', 'M', "Which letter is silent in the word 'island'?", ['s', 'i', 'l', 'd'],
      "'Island' is said 'eye-land'; the s is not pronounced."],
    ['Vocabulary', 'Euphemisms', 'M', "The phrase 'passed away' is a gentler way of saying ___.", ['died', 'left the room', 'fell asleep', 'went abroad'],
      "A euphemism is a mild phrase used in place of a harsh one; 'passed away' is used instead of 'died'."],
    ['Vocabulary', 'Oxymoron', 'H', "Which figure of speech is 'a deafening silence'?", ['oxymoron', 'simile', 'onomatopoeia', 'alliteration'],
      "An oxymoron puts two opposite ideas together, here 'deafening' and 'silence', for effect."],
    ['Vocabulary', 'Collective nouns', 'M', 'Choose the right collective noun: a ___ of ships', ['fleet', 'herd', 'gang', 'bunch'],
      'A group of ships is a fleet. A herd is of cattle, a gang of people and a bunch of flowers or keys.'],
    ['Vocabulary', 'Prefixes', 'M', "In 'preview', the prefix 'pre-' means ___.", ['before', 'after', 'again', 'against'],
      "'Pre-' means before: a preview is a look at something before it is shown to everyone."],
  ],
};
