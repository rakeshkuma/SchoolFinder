// Top-up rows for set 2 of Classes I, II, IX and X, written for SchoolDhundo on 12 Dec 2026 after the first build of
// set2c.mjs left some sets short (rows that repeat earlier questions are left out by build2.mjs). Same formats and the
// same rule as set2c.mjs: original questions, not taken from any Olympiad paper; the FIRST option is the correct one.
export const MATHS2D = {
  1: [
    ['Addition', 'Doubles', 'M', 'What is double of 8?', ['16', '10', '18', '88'],
      'Double means two times: 8 + 8 = 16.',
      '8 का दुगुना कितना है?', null, 'दुगुना यानी दो बार: 8 + 8 = 16।', () => String(8 * 2)],
  ],
  10: [
    ['Real numbers', 'Prime factorisation', 'M', 'Which is the prime factorisation of 360?', ['2³ × 3² × 5', '2² × 3³ × 5', '2³ × 3 × 5²', '2 × 3² × 5²'],
      '360 = 8 × 45 = 2³ × 9 × 5 = 2³ × 3² × 5. Check: 8 × 9 × 5 = 360.',
      '360 का अभाज्य गुणनखंडन कौन-सा है?', null, '360 = 8 × 45 = 2³ × 9 × 5 = 2³ × 3² × 5। जाँच: 8 × 9 × 5 = 360।'],
    ['Quadratic equations', 'Equal roots', 'H', 'For what positive value of k does x² − kx + 16 = 0 have two equal roots?', ['8', '4', '16', '32'],
      'Equal roots need the discriminant to be zero: k² − 4 × 16 = 0, so k² = 64 and the positive value is k = 8.',
      'k के किस धनात्मक मान के लिए x² − kx + 16 = 0 के दो बराबर मूल होंगे?', null, 'बराबर मूलों के लिए विविक्तकर शून्य होना चाहिए: k² − 4 × 16 = 0, इसलिए k² = 64 और धनात्मक मान k = 8।',
      () => String(Math.sqrt(4 * 16))],
    ['Introduction to trigonometry', 'Identities', 'M', 'What is the value of (1 − sin²θ) sec²θ?', ['1', '0', 'tan²θ', 'sin²θ'],
      '1 − sin²θ = cos²θ, and cos²θ × sec²θ = cos²θ × 1/cos²θ = 1.',
      '(1 − sin²θ) sec²θ का मान क्या है?', null, '1 − sin²θ = cos²θ, और cos²θ × sec²θ = cos²θ × 1/cos²θ = 1।'],
    ['Statistics', 'Mode from mean and median', 'H', 'For a distribution, the mean is 24 and the median is 26. Using the empirical relation, what is the mode?', ['30', '28', '22', '25'],
      'Mode = 3 × median − 2 × mean = 78 − 48 = 30.',
      'एक बंटन का माध्य 24 और माध्यक 26 है। आनुभविक संबंध से बहुलक क्या है?', null, 'बहुलक = 3 × माध्यक − 2 × माध्य = 78 − 48 = 30।', () => String(3 * 26 - 2 * 24)],
  ],
};

export const ENGLISH2D = {
  1: [
    ['Vocabulary', 'Animal sounds', 'E', 'Which animal says "moo"?', ['cow', 'dog', 'cat', 'duck'],
      'A cow moos. A dog barks, a cat mews and a duck quacks.'],
    ['Grammar', 'Using I', 'E', 'Fill in the blank: ___ am happy today.', ['I', 'Me', 'My', 'Mine'],
      "We use 'I' before 'am' when we talk about ourselves: I am happy."],
  ],
  2: [
    ['Grammar', 'Was and were', 'M', 'Fill in the blank: The children ___ playing in the park yesterday.', ['were', 'was', 'is', 'am'],
      "'The children' is more than one and 'yesterday' is in the past, so we use 'were'."],
    ['Vocabulary', 'Words that mean the same', 'M', "Which word means the same as 'big'?", ['large', 'tiny', 'short', 'thin'],
      "'Large' means big. 'Tiny' is the opposite of big."],
    ['Grammar', 'Full stop and question mark', 'M', 'Which sentence needs a question mark (?) at the end?', ['Where do you live', 'I live in Patna', 'The sky is blue', 'We are going home'],
      "'Where do you live' asks something, so it ends with a question mark. The others tell us something, so they end with a full stop."],
    ['Vocabulary', 'Homes of animals', 'M', 'Where does a bee live?', ['in a hive', 'in a den', 'in a kennel', 'in a stable'],
      'Bees live in a hive. A lion lives in a den, a dog in a kennel and a horse in a stable.'],
  ],
  9: [
    ['Grammar', 'Prepositions', 'M', 'Fill in the blank: She has been living in Bhopal ___ 2019.', ['since', 'for', 'from', 'by'],
      "'Since' is used with a point in time (2019); 'for' is used with a length of time, such as 'for five years'."],
    ['Grammar', 'Relative pronouns', 'M', 'Fill in the blank: This is the girl ___ bag was lost on the bus.', ['whose', 'who', 'whom', 'which'],
      "'Whose' shows possession: the bag belongs to the girl."],
    ['Vocabulary', 'One-word substitution', 'M', 'What is a person who looks on the bright side of things called?', ['optimist', 'pessimist', 'egoist', 'atheist'],
      "An optimist expects good things. A pessimist expects the worst, an egoist thinks mostly of himself or herself, and an atheist does not believe in God."],
    ['Reading', 'Figures of speech', 'H', "Which figure of speech is used in 'The wind whispered through the trees'?", ['personification', 'simile', 'alliteration', 'hyperbole'],
      "Whispering is something people do; giving a human action to the wind is personification. There is no 'like' or 'as' (simile) and no exaggeration (hyperbole)."],
  ],
  10: [
    ['Grammar', 'Articles', 'M', 'Fill in the blank: He is ___ European, but his wife is from India.', ['a', 'an', 'the', 'no article'],
      "'European' begins with a 'yoo' (consonant) sound, so it takes 'a', as in 'a university'."],
    ['Grammar', 'Question tags', 'M', "Choose the correct question tag: Nobody called while I was out, ___?", ['did they', "didn't they", 'did he', "wasn't it"],
      "'Nobody' makes the sentence negative, so the tag is positive; for 'nobody' and 'everybody' we use 'they': did they?"],
    ['Reading', 'Figures of speech', 'H', "Which figure of speech is used in 'I have told you a million times'?", ['hyperbole', 'metaphor', 'personification', 'onomatopoeia'],
      "'A million times' is a deliberate exaggeration for effect, which is hyperbole."],
  ],
};

export const REASONING2D = {
  1: [
    ['Analogy', 'Mother and baby', 'E', 'A cat has a kitten. A hen has a ___.', ['chick', 'puppy', 'calf', 'cub'],
      'The baby of a cat is a kitten and the baby of a hen is a chick. A puppy is a baby dog, a calf a baby cow and a cub a baby lion.',
      'बिल्ली का बच्चा बिलौटा होता है। मुर्गी का बच्चा ___ होता है।', ['चूज़ा', 'पिल्ला', 'बछड़ा', 'शावक'],
      'बिल्ली का बच्चा बिलौटा और मुर्गी का बच्चा चूज़ा होता है। पिल्ला कुत्ते का, बछड़ा गाय का और शावक शेर का बच्चा होता है।'],
    ['Odd one out', 'Shapes', 'M', 'Which is the odd one out? Square, Triangle, Circle, Rectangle', ['Circle', 'Square', 'Triangle', 'Rectangle'],
      'A square, a triangle and a rectangle have straight sides and corners; a circle has no straight sides and no corners.',
      'इनमें से कौन अलग है? वर्ग, त्रिभुज, वृत्त, आयत', ['वृत्त', 'वर्ग', 'त्रिभुज', 'आयत'], 'वर्ग, त्रिभुज और आयत की सीधी भुजाएँ और कोने होते हैं; वृत्त की कोई सीधी भुजा या कोना नहीं होता।'],
  ],
};
