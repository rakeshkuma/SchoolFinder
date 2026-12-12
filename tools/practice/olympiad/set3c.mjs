// Top-up rows for set 3 of Classes III–V, written for SchoolDhundo on 12 Dec 2026 after the first set-3 build left rows
// out as repeats of bank questions. Same formats and originality rule as set3.mjs. The FIRST option is the correct one.
export const SCIENCE3C = {
  5: [
    ['Force and energy', 'Floating and density', 'H', 'An egg sinks in plain water but floats when a lot of salt is dissolved in the water. Why?', ['Salt water is denser, so it pushes up more', 'Salt makes the egg lighter', 'Salt water is colder', 'The egg absorbs the salt and becomes hollow'],
      'Dissolving salt makes the water denser (heavier for the same volume), so it gives a bigger upward push. When that push is more than the egg\'s weight, the egg floats.',
      'अंडा सादे पानी में डूब जाता है पर बहुत नमक घुले पानी में तैरता है। क्यों?', ['नमकीन पानी अधिक घना है, इसलिए वह अधिक ऊपर धकेलता है', 'नमक अंडे को हल्का कर देता है', 'नमकीन पानी अधिक ठंडा होता है', 'अंडा नमक सोखकर खोखला हो जाता है'],
      'नमक घोलने से पानी अधिक घना (उतने ही आयतन में भारी) हो जाता है, इसलिए वह अधिक उत्प्लावन बल लगाता है। जब यह धक्का अंडे के भार से अधिक हो जाता है, तो अंडा तैरने लगता है।'],
    ['Human body and health', 'Blood vessels', 'M', 'Which blood vessels carry blood away from the heart to all parts of the body?', ['Arteries', 'Veins', 'Nerves', 'Muscles'],
      'Arteries carry blood away from the heart; veins bring it back. Nerves carry messages, not blood.',
      'कौन-सी रक्त वाहिकाएँ रक्त को हृदय से शरीर के सभी भागों तक ले जाती हैं?', ['धमनियाँ', 'शिराएँ', 'तंत्रिकाएँ', 'मांसपेशियाँ'],
      'धमनियाँ रक्त को हृदय से दूर ले जाती हैं; शिराएँ उसे वापस लाती हैं। तंत्रिकाएँ संदेश ले जाती हैं, रक्त नहीं।'],
  ],
};

export const ENGLISH3C = {
  3: [
    ['Grammar', 'Joining words', 'M', "Fill in the blank: I wanted to play outside, ___ it was raining.", ['but', 'and', 'so', 'or'],
      "'But' joins two ideas that go against each other: wanting to play outside, and the rain that stopped it."],
    ['Vocabulary', 'Words inside words', 'M', "Which smaller word can you find inside 'pancake'?", ['cake', 'cape', 'pace', 'neck'],
      "P-A-N-C-A-K-E ends with C-A-K-E, so 'cake' is hidden in it (and 'pan' too)."],
    ['Grammar', 'Naming the action', 'E', "Which word is the action word in 'The baby laughs loudly'?", ['laughs', 'baby', 'loudly', 'the'],
      "'Laughs' tells us what the baby does, so it is the action word (verb). 'Loudly' tells us how."],
  ],
  4: [
    ['Grammar', 'Making questions', 'M', "Choose the correct question: ___ do you go to school? — By bus.", ['How', 'Who', 'What', 'Whose'],
      "The answer 'By bus' tells the way of travelling, so the question asks 'How'."],
    ['Vocabulary', 'Prefixes that mean not', 'M', "Which word means 'not happy'?", ['unhappy', 'dishappy', 'inhappy', 'nonhappy'],
      "The prefix 'un-' means not: unhappy, unkind, unable."],
    ['Reading', 'Reading a timetable', 'H', "A timetable says: Maths 9:00–9:40, English 9:40–10:20, Break 10:20–10:40, Science 10:40–11:20. What comes straight after the break?", ['Science', 'English', 'Maths', 'Lunch'],
      'The break ends at 10:40, and Science starts at 10:40, so Science comes straight after it.'],
  ],
  5: [
    ['Grammar', 'Relative pronouns', 'M', 'Fill in the blank: The boy ___ won the race is my cousin.', ['who', 'which', 'whose', 'whom'],
      "'Who' refers to a person doing the action: the boy who won. 'Which' is used for things and animals."],
    ['Vocabulary', 'Collective nouns', 'H', 'Choose the right collective noun: a ___ of lions', ['pride', 'flock', 'swarm', 'school'],
      'A group of lions is a pride. A flock is of birds or sheep, a swarm of bees and a school of fish.'],
    ['Grammar', 'Direct to indirect questions', 'H', "Choose the correct reported form: Mother asked, 'Where is your bag?'", ['Mother asked where my bag was.', 'Mother asked where is my bag.', 'Mother asked where was your bag.', 'Mother said where my bag is.'],
      "In a reported question the word order becomes a statement (my bag was), 'is' moves back to 'was', and 'your' becomes 'my'."],
    ['Vocabulary', 'Words from other languages', 'M', 'Which of these English words comes from Hindi?', ['shampoo', 'piano', 'ballet', 'kindergarten'],
      "'Shampoo' comes from the Hindi 'champo', to press or massage. Piano is from Italian, ballet from French and kindergarten from German."],
    ['Reading', 'Fact or opinion', 'H', 'Which sentence is an opinion, not a fact?', ['Mangoes are the tastiest fruit.', 'Mangoes grow on trees.', 'India grows many mangoes.', 'A mango has one large seed.'],
      "'Tastiest' is what someone feels and others may disagree, so it is an opinion. The others can be checked."],
  ],
};

export const REASONING3C = {
  4: [
    ['Possible combinations', 'Paths on a grid', 'H', 'From home you can go to the market by 3 different roads, and from the market to school by 2 different roads. In how many different ways can you go from home to school through the market?', ['6', '5', '3', '8'],
      'Each of the 3 roads to the market can be followed by either of the 2 roads to school: 3 × 2 = 6 ways.',
      'घर से बाज़ार तक 3 अलग सड़कें और बाज़ार से स्कूल तक 2 अलग सड़कें हैं। बाज़ार होकर घर से स्कूल कितने अलग तरीक़ों से जा सकते हैं?', null,
      'बाज़ार की 3 सड़कों में से हर एक के बाद स्कूल की 2 सड़कों में से कोई भी ली जा सकती है: 3 × 2 = 6 तरीक़े।', () => String(3 * 2)],
    ['Analogy', 'Opposite pairs', 'M', 'Day is to night as summer is to ___.', ['winter', 'spring', 'rain', 'sun'],
      'Day and night are opposite times; summer and winter are opposite seasons.',
      'जैसे दिन का संबंध रात से है, वैसे ही गर्मी का संबंध ___ से है।', ['सर्दी', 'वसंत', 'बारिश', 'सूरज'], 'दिन और रात विपरीत समय हैं; गर्मी और सर्दी विपरीत ऋतुएँ हैं।'],
  ],
  5: [
    ['Puzzles', 'Truth and lies', 'H', 'Of three friends, exactly one ate the last laddoo. Anu says, "Bela ate it." Bela says, "I did not eat it." Chinu says, "I did not eat it." Only one of them is telling the truth. Who ate the laddoo?', ['Chinu', 'Anu', 'Bela', 'Nobody'],
      'If Chinu ate it, Anu is lying, Bela is truthful and Chinu is lying: exactly one truth. Check the others: if Bela ate it, Anu and Chinu are both truthful (two); if Anu ate it, Bela and Chinu are both truthful (two). So Chinu ate it.',
      'तीन दोस्तों में से ठीक एक ने आख़िरी लड्डू खाया। अनु कहती है, "बेला ने खाया।" बेला कहती है, "मैंने नहीं खाया।" चिनू कहता है, "मैंने नहीं खाया।" उनमें से केवल एक सच बोल रहा है। लड्डू किसने खाया?', ['चिनू', 'अनु', 'बेला', 'किसी ने नहीं'],
      'अगर चिनू ने खाया, तो अनु झूठी, बेला सच्ची और चिनू झूठा है: ठीक एक सच। बाक़ी जाँचिए: बेला ने खाया तो अनु और चिनू दोनों सच्चे (दो); अनु ने खाया तो बेला और चिनू दोनों सच्चे (दो)। इसलिए चिनू ने खाया।',
      () => ({ A: 'Anu', B: 'Bela', C: 'Chinu' })[['A', 'B', 'C'].find((e) => [e === 'B', e !== 'B', e !== 'C'].filter(Boolean).length === 1)]],
    ['Coding-decoding', 'Word to number', 'H', 'If PEN is coded as 16-5-14, how is INK coded?', ['9-14-11', '9-13-11', '8-14-11', '9-14-12'],
      'Each letter is written as its place in the alphabet: P = 16, E = 5, N = 14. So I = 9, N = 14, K = 11.',
      'अगर PEN का कोड 16-5-14 है, तो INK का कोड क्या होगा?', null, 'हर अक्षर को वर्णमाला में उसके स्थान से लिखा जाता है: P = 16, E = 5, N = 14। इसलिए I = 9, N = 14, K = 11।',
      () => [...'INK'].map((c) => c.charCodeAt(0) - 64).join('-')],
  ],
};
