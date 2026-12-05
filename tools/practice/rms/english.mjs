// RMS CET English (Class VI paper: Class V standard; Class IX paper: Class VIII standard). Original questions built
// from tables written for this bank, over the topics listed in chapter 7 of the NTA RMS CET-2026 bulletin. `chapter`
// is the bulletin's topic name; `topic` the skill inside it. The English paper is set in English only.
import { E, H, M, drawIdx, make, pairs, shuffle } from './util.mjs';

const S = 'English';
const q = (r, chapter, topic, difficulty, prompt, correct, wrong, explanation) => make(r, { section: S, chapter, topic, difficulty, prompt, correct, wrong, explanation });
/** Rows [stem, correct, [wrong×3], why, difficulty?] asking to fill a blank. */
const fill = (r, chapter, topic, d, rows, lead = 'Fill in the blank:') =>
  rows.map(([stem, correct, wrong, why, dd]) => q(r, chapter, topic, dd ?? d, `${lead} ${stem}`, correct, wrong, why));

/** Rows [word, synonym, antonym, difficulty]: one synonym and one antonym question per row. */
function synAnt(r, rows) {
  const out = [];
  for (const [w, syn, ant, d] of rows) {
    const s = drawIdx(r, rows.map((x) => x[1]), syn, 2);
    out.push(q(r, 'Synonyms', 'Synonyms', d, `Choose the word closest in meaning to ${w.toUpperCase()}.`, syn, [ant, ...s.map((i) => rows[i][1])],
      `${w[0].toUpperCase() + w.slice(1)} means ${syn}; "${ant}" is its opposite.`));
    const a = drawIdx(r, rows.map((x) => x[2]), ant, 2);
    out.push(q(r, 'Antonyms', 'Antonyms', d, `Choose the word opposite in meaning to ${w.toUpperCase()}.`, ant, [syn, ...a.map((i) => rows[i][2])],
      `The opposite of ${w} is ${ant}; "${syn}" means the same as ${w}.`));
  }
  return out;
}

const spelling = (r, rows, d) => rows.map(([ok, ...bad]) => q(r, 'Spelling Check', 'Correct spelling', d, 'Choose the correctly spelt word.', ok, bad, `The correct spelling is "${ok}".`));

/** Rows [base, comparative, superlative]. */
function degrees(r, rows, d) {
  const out = [];
  for (const [p, c, s] of rows) {
    const pick3 = (correct, pool) => [...new Set(pool.filter((x) => x !== correct))].slice(0, 3);
    out.push(q(r, 'Adjective', 'Degrees of comparison', d, `What is the comparative degree of "${p}"?`, c, pick3(c, [s, `more ${p}`, `${p}er`, `most ${p}`, `${p}est`]),
      `${p} → ${c} (comparative) → ${s} (superlative).`));
    out.push(q(r, 'Adjective', 'Degrees of comparison', d, `What is the superlative degree of "${p}"?`, s, pick3(s, [c, `most ${p}`, `${p}est`, `more ${p}`, `${p}er`]),
      `${p} → ${c} (comparative) → ${s} (superlative).`));
  }
  return out;
}

const LETTERS = ['P', 'Q', 'R', 'S'];
/**
 * Four parts in their right order; they are shown under seeded labels P–S and the options are label orders. Every
 * wrong order starts with a different part, so it cannot be another correct arrangement.
 */
function ordering(r, chapter, topic, d, parts, sentenceMode) {
  const labels = shuffle(r, LETTERS);
  const shown = LETTERS.map((L) => `${L}: ${parts[labels.indexOf(L)]}`).join(sentenceMode ? '\n' : '  ');
  const answer = labels.join('');
  const wrong = [];
  for (const first of shuffle(r, LETTERS.filter((L) => L !== labels[0]))) {
    const rest = shuffle(r, labels.filter((L) => L !== first));
    wrong.push(first + rest.join(''));
  }
  const prompt = sentenceMode
    ? `Arrange the sentences P, Q, R and S to form a meaningful paragraph.\n${shown}`
    : `Arrange the parts P, Q, R and S to make a correct sentence.\n${shown}`;
  return q(r, chapter, topic, d, prompt, answer, wrong, `Correct order: ${answer} — "${parts.join(sentenceMode ? ' ' : ' ')}"`);
}

/** Rows [[part A, part B, part C], error index 0–2 or 3 for "No error", why]. */
const errors = (r, rows, d) => rows.map(([parts, err, why, dd]) => {
  const opts = [...parts.map((p, i) => `(${'ABC'[i]}) ${p}`), '(D) No error'];
  return { id: 'x', section: S, chapter: 'Error Correction', topic: 'Spotting errors', difficulty: dd ?? d,
    prompt: `Which part of the sentence has an error? "${parts.join(' ')}"`, options: opts, answer: err, explanation: why };
});

/** Rows [sentence, word, part of speech]. */
const POS = ['Noun', 'Pronoun', 'Verb', 'Adjective', 'Adverb', 'Preposition', 'Conjunction', 'Interjection'];
const POS_CHAPTER = { Noun: 'Noun and its kinds', Pronoun: 'Kinds of Pronouns', Verb: 'Verbs and Tense', Adjective: 'Adjective', Adverb: 'Adverb', Preposition: 'Preposition', Conjunction: 'Conjunction', Interjection: 'Interjection' };
const partsOfSpeech = (r, rows, d) => rows.map(([s, w, pos]) => {
  const idx = drawIdx(r, POS, pos);
  return q(r, POS_CHAPTER[pos], 'Parts of speech', d, `In the sentence "${s}", the word "${w}" is a/an`, pos, idx.map((i) => POS[i]), `"${w}" is a ${pos.toLowerCase()} here.`);
});

function passages(r, list) {
  const out = [];
  for (const [pid, title, text, qs] of list) {
    out.push({
      passage: { id: pid, title, text },
      questions: qs.map(([prompt, correct, wrong, why], i) => make(r, { section: S, chapter: 'Comprehension Passages', topic: 'Comprehension',
        difficulty: i < 2 ? E : i < 4 ? M : H, prompt, correct, wrong, explanation: why, passageId: pid })),
    });
  }
  return out;
}

// ---------------------------------------------------------------- Class VI (Class V standard)

const SYN_ANT_6 = [
  ['brave', 'courageous', 'cowardly', E], ['begin', 'start', 'finish', E], ['huge', 'enormous', 'tiny', E], ['quick', 'fast', 'slow', E],
  ['happy', 'joyful', 'sad', E], ['ancient', 'old', 'modern', M], ['wealthy', 'rich', 'poor', E], ['difficult', 'hard', 'easy', E],
  ['silent', 'quiet', 'noisy', E], ['clever', 'intelligent', 'foolish', M], ['polite', 'courteous', 'impolite', M], ['shut', 'close', 'open', E],
  ['brief', 'short', 'lengthy', M], ['gather', 'collect', 'scatter', M], ['strong', 'powerful', 'weak', E], ['fresh', 'new', 'stale', M],
  ['victory', 'win', 'defeat', E], ['permit', 'allow', 'forbid', M], ['damp', 'moist', 'dry', M], ['simple', 'plain', 'complex', M],
  ['accept', 'receive', 'reject', M], ['famous', 'well-known', 'unknown', E], ['kind', 'gentle', 'cruel', E], ['arrive', 'reach', 'depart', M],
  ['wide', 'broad', 'narrow', E], ['tired', 'weary', 'energetic', H], ['danger', 'risk', 'safety', M], ['rough', 'coarse', 'smooth', M],
];

const SPELL_6 = [
  ['beautiful', 'beutiful', 'beautifull', 'beatiful'], ['February', 'Febuary', 'Februery', 'Febraury'], ['Wednesday', 'Wensday', 'Wednesdey', 'Wedensday'],
  ['friend', 'freind', 'frend', 'friand'], ['library', 'libary', 'liberary', 'librery'], ['knowledge', 'knowlege', 'knowladge', 'nowledge'],
  ['tomorrow', 'tommorow', 'tomorow', 'tommorrow'], ['believe', 'beleive', 'belive', 'beleave'], ['science', 'sciense', 'scince', 'sceince'],
  ['different', 'diffrent', 'diferent', 'differant'], ['vegetable', 'vegitable', 'vegtable', 'vegetabel'], ['address', 'adress', 'addres', 'adresse'],
];

const PLURAL_6 = [
  ['child', 'children', 'childs', 'childrens', 'childes'], ['mouse', 'mice', 'mouses', 'mices', 'mousen'], ['tooth', 'teeth', 'tooths', 'teeths', 'toothes'],
  ['leaf', 'leaves', 'leafs', 'leafes', 'leavs'], ['knife', 'knives', 'knifes', 'knifs', 'knivs'], ['box', 'boxes', 'boxs', 'boxen', 'boxies'],
  ['baby', 'babies', 'babys', 'babyes', 'babis'], ['potato', 'potatoes', 'potatos', 'potatoss', 'potatees'], ['sheep', 'sheep', 'sheeps', 'sheepes', 'shoop'],
  ['ox', 'oxen', 'oxes', 'oxs', 'oxies'], ['goose', 'geese', 'gooses', 'geeses', 'goosen'], ['woman', 'women', 'womans', 'womens', 'womanes'],
];

const GENDER_6 = [['king', 'queen'], ['lion', 'lioness'], ['horse', 'mare'], ['nephew', 'niece'], ['uncle', 'aunt'], ['bull', 'cow'], ['tiger', 'tigress'],
  ['actor', 'actress'], ['monk', 'nun'], ['gentleman', 'lady'], ['cock', 'hen'], ['emperor', 'empress'], ['peacock', 'peahen'], ['husband', 'wife']];

const COLLECTIVE_6 = [['bees', 'swarm'], ['sheep', 'flock'], ['fish', 'shoal'], ['wolves', 'pack'], ['lions', 'pride'], ['flowers', 'bouquet'],
  ['ships', 'fleet'], ['singers', 'choir'], ['puppies', 'litter'], ['stars', 'constellation'], ['mountains', 'range'], ['judges', 'bench'], ['sailors', 'crew'], ['steps', 'flight']];

const ARTICLES_6 = [
  ['She is ___ honest girl.', 'an', '"Honest" begins with a vowel sound (the h is silent), so "an" is used.'],
  ['He wants to become ___ engineer.', 'an', '"Engineer" begins with a vowel sound.'],
  ['___ sun rises in the east.', 'the', 'There is only one sun, so "the" is used.'],
  ['My uncle is ___ university teacher.', 'a', '"University" begins with a "yoo" (consonant) sound, so "a" is used.'],
  ['I saw ___ elephant at the zoo.', 'an', '"Elephant" begins with a vowel sound.'],
  ['___ Ganga is a holy river.', 'the', 'Names of rivers take "the".'],
  ['He gave the beggar ___ one-rupee coin.', 'a', '"One" begins with a "w" (consonant) sound.'],
  ['Mount Everest is ___ highest peak in the world.', 'the', 'A superlative ("highest") takes "the".'],
  ['We play ___ cricket every evening.', 'no article', 'Names of games take no article.'],
  ['She waited for ___ hour.', 'an', '"Hour" begins with a vowel sound (the h is silent).'],
  ['A cow is ___ useful animal.', 'a', '"Useful" begins with a "yoo" (consonant) sound.'],
  ['___ Taj Mahal is in Agra.', 'the', 'Names of famous buildings take "the".'],
];
const articles = (r, rows) => rows.map(([s, a, why]) => q(r, 'Articles', 'Articles', a === 'no article' ? M : E, `Fill in the blank with the right article: ${s}`, a, ['a', 'an', 'the', 'no article'].filter((x) => x !== a), why));

const PREP_6 = [
  ['The book is ___ the table.', 'on', ['in', 'at', 'into'], '"On" shows something resting on a surface.'],
  ['We will meet ___ Monday.', 'on', ['in', 'at', 'since'], 'Days take "on".'],
  ['She was born ___ 2015.', 'in', ['on', 'at', 'since'], 'Years take "in".'],
  ['The train leaves ___ six o\'clock.', 'at', ['in', 'on', 'into'], 'Clock times take "at".'],
  ['The boy is afraid ___ dogs.', 'of', ['from', 'with', 'by'], 'We say "afraid of".'],
  ['She has been ill ___ Monday.', 'since', ['for', 'from', 'on'], '"Since" gives the point of time when something began.'],
  ['I have lived here ___ five years.', 'for', ['since', 'from', 'by'], '"For" gives a length of time.'],
  ['Divide the sweets ___ the two brothers.', 'between', ['among', 'with', 'in'], '"Between" is used for two.'],
  ['Divide the sweets ___ all the children.', 'among', ['between', 'with', 'on'], '"Among" is used for more than two.'],
  ['The cat is hiding ___ the bed.', 'under', ['among', 'into', 'since'], '"Under" means below something.'],
  ['She is fond ___ music.', 'of', ['for', 'with', 'in'], 'We say "fond of".'],
  ['Rahul is senior ___ me.', 'to', ['than', 'from', 'over'], '"Senior", "junior", "superior" and "inferior" take "to", not "than".', M],
  ['She prefers tea ___ coffee.', 'to', ['than', 'from', 'with'], '"Prefer" takes "to".', M],
];

const TENSE_6 = [
  ['She ___ to school every day.', 'goes', ['go', 'going', 'gone'], 'A daily habit: simple present; "she" takes "goes".'],
  ['They ___ football yesterday.', 'played', ['play', 'plays', 'playing'], '"Yesterday" needs the simple past.'],
  ['Look! The baby ___.', 'is sleeping', ['sleeps', 'slept', 'has slept'], 'An action happening now: present continuous.'],
  ['I ___ my homework already.', 'have finished', ['finish', 'finishing', 'am finish'], '"Already" goes with the present perfect.'],
  ['We ___ to Delhi next week.', 'will go', ['went', 'gone', 'goes'], '"Next week" needs the future.'],
  ['The sun ___ in the east.', 'rises', ['rose', 'rising', 'is rise'], 'A universal truth: simple present.'],
  ['When I reached the station, the train ___.', 'had left', ['leaves', 'has leave', 'leaving'], 'The earlier of two past actions takes the past perfect.', H],
  ['He ___ a letter when the phone rang.', 'was writing', ['writes', 'is writing', 'has written'], 'An action in progress in the past: past continuous.', M],
  ['If it rains, we ___ indoors.', 'will play', ['played', 'would played', 'playing'], 'If + present, will + verb.', M],
  ['My father ___ tea every morning.', 'drinks', ['drink', 'drinking', 'have drunk'], 'A habit: simple present; "father" takes "drinks".'],
];

const TAGS_6 = [
  ['She is your sister, ___?', 'isn\'t she', ['is she', 'doesn\'t she', 'wasn\'t she'], 'A positive statement with "is" takes a negative tag "isn\'t she".'],
  ['You can swim, ___?', 'can\'t you', ['can you', 'don\'t you', 'won\'t you'], 'The tag repeats the helping verb "can" in the negative.'],
  ['They didn\'t come, ___?', 'did they', ['didn\'t they', 'do they', 'were they'], 'A negative statement takes a positive tag.'],
  ['He plays chess, ___?', 'doesn\'t he', ['does he', 'isn\'t he', 'didn\'t he'], 'Simple present with "plays" takes "doesn\'t he".'],
  ['It was a cold day, ___?', 'wasn\'t it', ['was it', 'isn\'t it', 'didn\'t it'], 'The tag repeats "was" in the negative.'],
  ['You have finished your work, ___?', 'haven\'t you', ['have you', 'didn\'t you', 'don\'t you'], 'The tag repeats "have" in the negative.'],
  ['Let\'s go for a walk, ___?', 'shall we', ['will we', 'don\'t we', 'shan\'t we'], '"Let\'s" always takes "shall we".', H],
];

const VOICE_6 = [
  ['The cat chased the mouse.', 'The mouse was chased by the cat.', ['The mouse is chased by the cat.', 'The mouse chased the cat.', 'The cat was chased by the mouse.']],
  ['Sita writes a letter.', 'A letter is written by Sita.', ['A letter was written by Sita.', 'A letter is wrote by Sita.', 'Sita is written by a letter.']],
  ['Ravi will plant a tree.', 'A tree will be planted by Ravi.', ['A tree will planted by Ravi.', 'A tree would be planted by Ravi.', 'A tree is planted by Ravi.']],
  ['They have built a new bridge.', 'A new bridge has been built by them.', ['A new bridge had been built by them.', 'A new bridge has built by them.', 'A new bridge is built by them.']],
  ['The teacher is teaching the students.', 'The students are being taught by the teacher.', ['The students are taught by the teacher.', 'The students were being taught by the teacher.', 'The teacher is being taught by the students.']],
];
const voice = (r, rows, d) => rows.map(([a, p, w]) => q(r, 'Active/Passive Voice', 'Change of voice', d, `Choose the passive voice of: "${a}"`, p, w, `Object becomes subject, verb becomes "be + past participle", keeping the tense: "${p}"`));

const REPORTED_6 = [
  ['He said, "I am tired."', 'He said that he was tired.', ['He said that I was tired.', 'He told that he was tired.', 'He said that he has been tired.'], '"Said" (past) changes "am" to "was", and "I" to "he".'],
  ['Mother said to me, "Do your homework."', 'Mother told me to do my homework.', ['Mother told me do your homework.', 'Mother said me to do my homework.', 'Mother told me that do my homework.'], 'A command becomes "told + object + to + verb".'],
  ['He said to me, "Are you ready?"', 'He asked me if I was ready.', ['He asked me if was I ready.', 'He said to me if I was ready.', 'He asked me are you ready.'], 'A yes/no question becomes "asked if/whether" with statement word order.'],
  ['She said to me, "Where do you live?"', 'She asked me where I lived.', ['She asked me where do I live.', 'She said to me where I lived.', 'She asked me where did I live.'], 'A wh-question keeps the wh-word, uses statement order and moves back a tense.'],
];
const reported = (r, rows, d) => rows.map(([a, b, w, why]) => q(r, 'Reported Speech', 'Direct and indirect speech', d, `Choose the correct indirect (reported) speech: ${a}`, b, w, why));

const IDIOMS_6 = [
  ['a piece of cake', 'something very easy'], ['once in a blue moon', 'very rarely'], ['to let the cat out of the bag', 'to reveal a secret'],
  ['to break the ice', 'to start a conversation in an awkward situation'], ['to hit the books', 'to study hard'], ['under the weather', 'feeling unwell'],
  ['to cry over spilt milk', 'to regret what cannot be undone'], ['a blessing in disguise', 'something good that first seemed bad'],
  ['to be all ears', 'to listen with full attention'], ['the apple of one\'s eye', 'a person who is loved very much'],
  ['to turn over a new leaf', 'to begin to behave better'], ['to keep one\'s fingers crossed', 'to hope for a good result'],
];

const ONE_WORD_6 = [
  ['A person who writes books', 'author'], ['A person who flies an aircraft', 'pilot'], ['A place where books are kept for reading', 'library'],
  ['A doctor who treats sick animals', 'veterinarian', M], ['A person who mends shoes', 'cobbler', M], ['A doctor who treats teeth', 'dentist'],
  ['A person who does not eat meat', 'vegetarian'], ['A book of words and their meanings', 'dictionary'], ['A person who designs buildings', 'architect', M],
  ['A child whose parents are no longer alive', 'orphan', M], ['A place where bees are kept', 'apiary', H], ['A room where food is cooked', 'kitchen'],
];

const POS_6 = [
  ['She sings sweetly.', 'sweetly', 'Adverb'], ['The tall boy won the race.', 'tall', 'Adjective'], ['They are playing in the park.', 'They', 'Pronoun'],
  ['Honesty is the best policy.', 'Honesty', 'Noun'], ['The dog ran after the ball.', 'after', 'Preposition'], ['I was tired, but I finished my work.', 'but', 'Conjunction'],
  ['Hurrah! We have won.', 'Hurrah', 'Interjection'], ['The children laughed loudly.', 'laughed', 'Verb'], ['A bunch of red roses lay on the table.', 'red', 'Adjective'],
  ['The book is under the chair.', 'under', 'Preposition'], ['Rani and Mohan are friends.', 'and', 'Conjunction'], ['He walked slowly to school.', 'slowly', 'Adverb'],
];

const NOUN_KINDS = ['Proper noun', 'Common noun', 'Collective noun', 'Abstract noun', 'Material noun'];
const NOUNS_6 = [['Delhi', 'Proper noun', 'it names one particular city'], ['kindness', 'Abstract noun', 'it names a quality we cannot touch'],
  ['team', 'Collective noun', 'it names a group taken as one'], ['river', 'Common noun', 'it names any river, not a particular one'],
  ['gold', 'Material noun', 'it names a substance'], ['childhood', 'Abstract noun', 'it names a state of life'], ['army', 'Collective noun', 'it names a group of soldiers'],
  ['wool', 'Material noun', 'it names a material'], ['teacher', 'Common noun', 'it names any person of a kind'], ['Himalayas', 'Proper noun', 'it names particular mountains']];
const nounKinds = (r, rows) => rows.map(([w, k, why]) => {
  const idx = drawIdx(r, NOUN_KINDS, k);
  return q(r, 'Noun and its kinds', 'Kinds of nouns', M, `"${w}" is a`, k, idx.map((i) => NOUN_KINDS[i]), `"${w}" is a ${k.toLowerCase()}: ${why}.`);
});

const DEGREES_6 = [['good', 'better', 'best'], ['bad', 'worse', 'worst'], ['tall', 'taller', 'tallest'], ['beautiful', 'more beautiful', 'most beautiful'],
  ['big', 'bigger', 'biggest'], ['happy', 'happier', 'happiest'], ['many', 'more', 'most']];

const RHYME_6 = [['cat', 'hat'], ['moon', 'spoon'], ['light', 'kite'], ['cake', 'lake'], ['bell', 'well'], ['rain', 'train'], ['sing', 'ring'],
  ['boat', 'coat'], ['star', 'car'], ['bee', 'tree'], ['fish', 'dish'], ['play', 'day']];

const ORDER_6 = [['My sister', 'is reading', 'an interesting', 'story book.'], ['Rohan', 'has', 'a red', 'bicycle.'], ['The children', 'are', 'playing', 'football.'],
  ['We', 'must', 'respect', 'our elders.'], ['The sun', 'gives', 'us', 'light.'], ['Birds', 'build', 'their', 'nests.']];

const ERRORS_6 = [
  [['She do not', 'like', 'cold drinks.'], 0, '"She" takes "does not": "She does not like cold drinks."'],
  [['There is', 'many books', 'on the shelf.'], 0, '"Books" is plural, so "There are many books".'],
  [['He has', 'two sister', 'and one brother.'], 1, '"Two" needs the plural "sisters".'],
  [['I am', 'more taller', 'than my brother.'], 1, '"Taller" is already comparative; "more" is not needed.'],
  [['Each of the boys', 'have', 'a pencil.'], 1, '"Each" takes a singular verb: "has".'],
  [['We went', 'to the zoo', 'yesterday.'], 3, 'The sentence is correct.'],
  [['The childrens', 'are playing', 'in the garden.'], 0, '"Children" is already plural; "childrens" is wrong.'],
  [['My father', 'go to office', 'by bus.'], 1, '"Father" takes "goes".'],
  [['Ram and Shyam', 'is', 'good friends.'], 1, 'Two subjects joined by "and" take "are".'],
];

const CONFUSING_6 = [
  ['___ bag is this?', 'Whose', ['Who\'s', 'Whom', 'Who'], '"Whose" asks about the owner; "who\'s" means "who is".'],
  ['The children left ___ books on the bus.', 'their', ['there', 'they\'re', 'theirs'], '"Their" shows possession.'],
  ['Please ___ the door quietly.', 'close', ['clothes', 'cloths', 'closes'], '"Close" means shut.'],
  ['Do not ___ your time.', 'waste', ['waist', 'west', 'vast'], '"Waste" means use badly; "waist" is part of the body.'],
  ['We ___ the match by two goals.', 'won', ['one', 'own', 'wan'], '"Won" is the past of "win".'],
  ['He ___ the ball over the fence.', 'threw', ['through', 'thorough', 'throw'], '"Threw" is the past of "throw".'],
  ['I can ___ the birds singing.', 'hear', ['here', 'hair', 'heir'], '"Hear" is what we do with our ears.'],
  ['The ___ of the story was a brave girl.', 'heroine', ['heroin', 'herein', 'heroes'], '"Heroine" is the female main character; "heroin" is a drug.'],
];

const SENTENCE_KINDS = ['Assertive (statement)', 'Interrogative (question)', 'Imperative (command or request)', 'Exclamatory'];
const KINDS_6 = [['What a beautiful garden this is!', 3], ['Please pass the salt.', 2], ['Where do you live?', 1], ['The earth is round.', 0],
  ['How fast he runs!', 3], ['Do not touch the wire.', 2], ['Did you see the match?', 1], ['My brother plays the flute.', 0]];
const kinds = (r, rows) => rows.map(([s, k]) => ({ id: 'x', section: S, chapter: 'Sentences', topic: 'Kinds of sentences', difficulty: E,
  prompt: `What kind of sentence is this? "${s}"`, options: SENTENCE_KINDS, answer: k, explanation: `It is ${SENTENCE_KINDS[k].toLowerCase()}.` }));

const CHANGE_6 = [
  ['Change into a question: "She sings well."', 'Does she sing well?', ['Do she sing well?', 'Does she sings well?', 'Is she sing well?'], 'Use "does" with she; the verb goes back to its base form.'],
  ['Change into a question: "They are playing."', 'Are they playing?', ['Do they playing?', 'Are playing they?', 'Is they playing?'], 'Move "are" before the subject.'],
  ['Change into a question: "He went to school."', 'Did he go to school?', ['Did he went to school?', 'Does he went to school?', 'Went he to school?'], 'Use "did"; the verb goes back to its base form.'],
  ['Change into the negative: "I like apples."', 'I do not like apples.', ['I not like apples.', 'I does not like apples.', 'I am not like apples.'], 'Use "do not" with I.'],
];

const INTERJ_6 = [
  ['___! We have won the match.', 'Hurrah', ['Alas', 'Ouch', 'Hush'], '"Hurrah" shows joy.'],
  ['___! His old dog died yesterday.', 'Alas', ['Hurrah', 'Bravo', 'Wow'], '"Alas" shows sorrow.'],
  ['___! I have cut my finger.', 'Ouch', ['Hurrah', 'Bravo', 'Hush'], '"Ouch" shows sudden pain.'],
  ['___! Do not make a noise; the baby is asleep.', 'Hush', ['Hurrah', 'Ouch', 'Alas'], '"Hush" asks for silence.'],
  ['___! I dropped the glass.', 'Oops', ['Hurrah', 'Bravo', 'Hush'], '"Oops" shows a small mistake.'],
  ['___! Well played, team.', 'Bravo', ['Alas', 'Ouch', 'Hush'], '"Bravo" praises a good performance.'],
];

const MODALS_6 = [
  ['You ___ wear a helmet while riding a motorcycle; it is the law.', 'must', ['may', 'might', 'could'], '"Must" shows a duty or rule.'],
  ['___ I come in, sir?', 'May', ['Must', 'Should', 'Would'], '"May" asks for permission politely.'],
  ['She ___ swim when she was five.', 'could', ['can', 'must', 'shall'], '"Could" is the past of "can" (ability).'],
  ['It is cloudy; it ___ rain today.', 'may', ['must not', 'need not', 'ought'], '"May" shows possibility.'],
];

const CONJ_6 = [
  ['He is poor ___ honest.', 'but', ['or', 'so', 'because'], '"But" joins two contrasting ideas.'],
  ['I stayed at home ___ it was raining.', 'because', ['but', 'or', 'unless'], '"Because" gives a reason.'],
  ['Hurry up, ___ you will miss the bus.', 'or', ['and', 'but', 'because'], '"Or" here means "otherwise".'],
  ['She worked hard, ___ she passed.', 'so', ['but', 'or', 'unless'], '"So" gives a result.'],
  ['Wait here ___ I come back.', 'until', ['because', 'so', 'but'], '"Until" means up to the time when.'],
  ['___ he was ill, he went to school.', 'Although', ['Because', 'So', 'Unless'], '"Although" shows contrast.', M],
];

const PASSAGES_6 = [
  ['rms6-kites', 'The Kite Festival', 'Every January, the sky above Ahmedabad fills with thousands of colourful kites. Families climb onto their rooftops early in the morning, carrying kites, spools of string and boxes of sweets. Children shout "Kai po che!" whenever they cut another kite\'s string. Ravi\'s grandfather makes his own kites from thin paper and bamboo sticks. "A good kite must be light and balanced," he tells Ravi, "or it will spin and fall." This year Ravi helped him make six kites, and one of them flew higher than any other on their street.', [
    ['In which month is the kite festival in the passage held?', 'January', ['March', 'October', 'December'], 'The first sentence says "Every January".'],
    ['What do children shout when they cut another kite\'s string?', '"Kai po che!"', ['"Happy flying!"', '"Watch out!"', '"Well done!"'], 'The passage says they shout "Kai po che!".'],
    ['What does Ravi\'s grandfather make his kites from?', 'Thin paper and bamboo sticks', ['Cloth and iron wire', 'Plastic and glue', 'Leaves and twigs'], 'He makes them from thin paper and bamboo sticks.'],
    ['According to the grandfather, what happens to a kite that is not balanced?', 'It spins and falls', ['It flies higher', 'It changes colour', 'It cuts other kites'], '"…or it will spin and fall."'],
    ['The word "spools" in the passage means', 'reels on which string is wound', ['kinds of sweets', 'paper kites', 'rooftops'], 'Families carry spools of string: reels with string wound on them.'],
  ]],
  ['rms6-purse', 'The Lost Purse', 'On her way home from school, Sunita found a brown purse lying near the bus stop. Inside were some money, a library card and a photograph of an old couple. Her friend said, "Let us keep the money. Nobody saw us." Sunita shook her head. She took the purse to the address on the library card. An elderly man opened the door, and his eyes filled with tears. "My wife\'s medicines were to be bought with that money," he said. He offered Sunita a reward, but she politely refused and asked him only to keep his purse in a safer place.', [
    ['Where did Sunita find the purse?', 'Near the bus stop', ['In her classroom', 'In the library', 'At the market'], 'It was lying near the bus stop.'],
    ['How did Sunita find the owner\'s address?', 'From the library card in the purse', ['From the photograph', 'From the bus conductor', 'From her friend'], 'She took the purse to the address on the library card.'],
    ['What was the money meant for?', 'Medicines for the man\'s wife', ['Library books', 'A bus ticket', 'Sweets for children'], '"My wife\'s medicines were to be bought with that money."'],
    ['What did Sunita do when she was offered a reward?', 'She politely refused it', ['She took it happily', 'She shared it with her friend', 'She asked for more'], 'She politely refused the reward.'],
    ['Which word best describes Sunita?', 'Honest', ['Careless', 'Greedy', 'Rude'], 'She returned the money though nobody had seen her.'],
  ]],
  ['rms6-camel', 'Ships of the Desert', 'Camels are well suited to life in the desert. Their humps store fat, not water, and the fat gives them energy when food is scarce. Long eyelashes and nostrils that can close keep out the sand during storms. Their wide, padded feet do not sink into soft sand. A thirsty camel can drink more than a hundred litres of water in a few minutes. Because they can carry heavy loads across long distances, camels are called the "ships of the desert". In Rajasthan, the Border Security Force also uses camels to patrol the sandy border.', [
    ['What does a camel\'s hump store?', 'Fat', ['Water', 'Sand', 'Milk'], 'The humps store fat, not water.'],
    ['How do camels keep sand out of their noses?', 'Their nostrils can close', ['They sneeze often', 'They hide their heads', 'They have no nostrils'], 'Nostrils that can close keep out the sand.'],
    ['Why do camels not sink into soft sand?', 'Their feet are wide and padded', ['They walk very fast', 'Their legs are short', 'They are very light'], 'Wide, padded feet do not sink.'],
    ['Camels are called the "ships of the desert" because they', 'carry heavy loads across long distances', ['can swim in rivers', 'live near the sea', 'are made of wood'], 'The passage gives this reason.'],
    ['According to the passage, who uses camels to patrol the border in Rajasthan?', 'The Border Security Force', ['The Navy', 'Farmers', 'Traders'], 'The last sentence names the Border Security Force.'],
  ]],
  ['rms6-garden', 'Our School Garden', 'Last July, the students of Class V turned an empty corner of the school ground into a garden. They removed stones, dug the soil and mixed it with compost made from kitchen waste. Each group took care of one bed: one grew tomatoes, another spinach and a third marigolds. Every morning a monitor checked that the plants had been watered. By October the tomatoes were red and the spinach was ready to pick. The vegetables were given to the school kitchen, and the marigolds decorated the hall on Gandhi Jayanti.', [
    ['When did the students start the garden?', 'Last July', ['In October', 'On Gandhi Jayanti', 'Last winter'], 'The first words are "Last July".'],
    ['What was the compost made from?', 'Kitchen waste', ['Stones', 'Marigold flowers', 'Sand and cement'], 'Compost made from kitchen waste.'],
    ['What did the monitor check every morning?', 'That the plants had been watered', ['That the gate was locked', 'That every student was present', 'That the hall was clean'], 'The monitor checked the watering.'],
    ['What happened to the vegetables?', 'They were given to the school kitchen', ['They were sold in the market', 'They were thrown away', 'The monitor took them home'], 'They were given to the school kitchen.'],
    ['Where were the marigolds used?', 'To decorate the hall on Gandhi Jayanti', ['In the school kitchen', 'To make compost', 'As medicine'], 'The marigolds decorated the hall.'],
  ]],
  ['rms6-letter', 'A Letter from the Mountains', 'Dear Ananya, I am writing from a post high in the mountains, where snow falls for most of the year. The air is so thin that we walk slowly and rest often. Every morning we clean our equipment and check the paths for danger. In the evenings we sit around a stove and share stories from home. I keep the drawing you sent me in my diary. Study well, help your mother and play outside every day. When I come home on leave in April, we will climb the hill behind our village together. With love, Papa', [
    ['Where is the writer of the letter posted?', 'High in the mountains', ['Near the sea', 'In a desert', 'In a big city'], 'He writes from a post high in the mountains.'],
    ['Why do the soldiers walk slowly?', 'The air is thin', ['They are lazy', 'Their shoes are heavy', 'The paths are flat'], '"The air is so thin that we walk slowly."'],
    ['What does the writer keep in his diary?', 'The drawing Ananya sent', ['A map of the post', 'A photograph of the stove', 'His leave letter'], 'He keeps her drawing in his diary.'],
    ['When will the writer come home on leave?', 'In April', ['In December', 'Next week', 'After five years'], 'He will come home on leave in April.'],
    ['Who is Ananya?', 'The writer\'s daughter', ['His teacher', 'His commanding officer', 'His sister'], 'The letter is signed "Papa".'],
  ]],
];

export function english6(r) {
  const questions = [
    ...synAnt(r, SYN_ANT_6), ...spelling(r, SPELL_6, E),
    ...PLURAL_6.map(([s, p, ...w]) => q(r, 'Singular/Plural', 'Plural forms', s === 'sheep' || s === 'ox' || s === 'goose' ? M : E, `What is the plural of "${s}"?`, p, w, `The plural of "${s}" is "${p}".`)),
    ...GENDER_6.map(([m, f], i) => (i % 3 === 2
      ? q(r, 'Gender', 'Masculine and feminine', M, `What is the masculine of "${f}"?`, m, drawIdx(r, GENDER_6.map((x) => x[0]), m).map((k) => GENDER_6[k][0]), `"${m}" is the masculine of "${f}".`)
      : q(r, 'Gender', 'Masculine and feminine', E, `What is the feminine of "${m}"?`, f, drawIdx(r, GENDER_6.map((x) => x[1]), f).map((k) => GENDER_6[k][1]), `"${f}" is the feminine of "${m}".`))),
    ...pairs(r, COLLECTIVE_6, { section: S, chapter: 'Collective Nouns', topic: 'Collective nouns', difficulty: M, en: (a) => `Fill in the blank with the right collective noun: a ___ of ${a}`, why: (a, b) => `We say "a ${b} of ${a}".` }),
    ...articles(r, ARTICLES_6), ...fill(r, 'Preposition', 'Prepositions', E, PREP_6), ...fill(r, 'Verbs and Tense', 'Tenses', E, TENSE_6),
    ...fill(r, 'Question Tags', 'Question tags', M, TAGS_6, 'Choose the right question tag:'), ...voice(r, VOICE_6, M), ...reported(r, REPORTED_6, H),
    ...pairs(r, IDIOMS_6, { section: S, chapter: 'Idioms & Phrases', topic: 'Idioms', difficulty: M, en: (a) => `What does the idiom "${a}" mean?`, why: (a, b) => `"${a}" means ${b}.` }),
    ...pairs(r, ONE_WORD_6, { section: S, chapter: 'Vocabulary', topic: 'One-word substitution', difficulty: E, en: (a) => `Choose one word for: ${a}.`, why: (a, b) => `${a}: ${b}.` }),
    ...partsOfSpeech(r, POS_6, M), ...nounKinds(r, NOUNS_6), ...degrees(r, DEGREES_6, E),
    ...pairs(r, RHYME_6, { section: S, chapter: 'Rhyming Words', topic: 'Rhyming words', difficulty: E, en: (a) => `Which word rhymes with "${a}"?`, why: (a, b) => `"${a}" and "${b}" end with the same sound.` }),
    ...ORDER_6.map((p) => ordering(r, 'Ordering of words', 'Jumbled words', M, p, false)), ...errors(r, ERRORS_6, M),
    ...fill(r, 'Confusion Words', 'Homophones', M, CONFUSING_6), ...kinds(r, KINDS_6),
    ...CHANGE_6.map(([p, c, w, why]) => q(r, 'Affirmative/Interrogative', 'Changing sentences', M, p, c, w, why)),
    ...fill(r, 'Interjection', 'Interjections', E, INTERJ_6), ...fill(r, 'Modals', 'Modals', M, MODALS_6), ...fill(r, 'Conjunction', 'Conjunctions', E, CONJ_6),
  ];
  return { questions, passages: passages(r, PASSAGES_6) };
}

// ---------------------------------------------------------------- Class IX (Class VIII standard)

const SYN_ANT_9 = [
  ['abundant', 'plentiful', 'scarce', M], ['candid', 'frank', 'secretive', H], ['diligent', 'hard-working', 'lazy', M], ['hostile', 'aggressive', 'amicable', H],
  ['meagre', 'scanty', 'ample', H], ['obstinate', 'stubborn', 'flexible', M], ['prudent', 'wise', 'reckless', H], ['transparent', 'see-through', 'opaque', M],
  ['vague', 'unclear', 'definite', M], ['commence', 'begin', 'conclude', M], ['conceal', 'hide', 'reveal', E], ['eminent', 'distinguished', 'unknown', H],
  ['feeble', 'weak', 'robust', M], ['genuine', 'authentic', 'fake', E], ['humble', 'modest', 'arrogant', M], ['jubilant', 'overjoyed', 'gloomy', H],
  ['lenient', 'tolerant', 'strict', H], ['mitigate', 'lessen', 'aggravate', H], ['novice', 'beginner', 'expert', M], ['placid', 'calm', 'agitated', H],
  ['reluctant', 'unwilling', 'eager', M], ['tedious', 'boring', 'interesting', M], ['vacant', 'empty', 'occupied', E], ['victorious', 'triumphant', 'defeated', M],
  ['affluent', 'wealthy', 'destitute', H], ['benevolent', 'kind', 'malevolent', M], ['concise', 'brief', 'verbose', H], ['deteriorate', 'worsen', 'improve', M],
  ['frugal', 'thrifty', 'extravagant', H], ['gigantic', 'huge', 'minuscule', M], ['hazardous', 'dangerous', 'safe', E], ['inquisitive', 'curious', 'indifferent', M],
  ['loyal', 'faithful', 'treacherous', M], ['ascend', 'climb', 'descend', E],
];

const SPELL_9 = [
  ['necessary', 'neccessary', 'necesary', 'neccesary'], ['accommodation', 'accomodation', 'acommodation', 'accommodasion'], ['embarrass', 'embarass', 'embarras', 'embaress'],
  ['occurrence', 'occurence', 'ocurrence', 'occurance'], ['committee', 'commitee', 'comittee', 'committe'], ['conscience', 'concience', 'consience', 'conscence'],
  ['definitely', 'definately', 'definitly', 'defenitely'], ['maintenance', 'maintainance', 'maintenence', 'mantainance'], ['privilege', 'priviledge', 'privelege', 'privilage'],
  ['rhythm', 'rythm', 'rhythem', 'rhytm'], ['millennium', 'millenium', 'milennium', 'millenniam'], ['recommend', 'reccomend', 'recomend', 'reccommend'],
  ['pronunciation', 'pronounciation', 'pronunciasion', 'prononciation'], ['separate', 'seperate', 'separete', 'seprate'],
];

const PLURAL_9 = [
  ['criterion', 'criteria', 'criterions', 'criterias', 'criterium'], ['phenomenon', 'phenomena', 'phenomenons', 'phenomenas', 'phenomenae'],
  ['crisis', 'crises', 'crisises', 'crisis', 'crisi'], ['analysis', 'analyses', 'analysises', 'analysis', 'analysi'],
  ['sister-in-law', 'sisters-in-law', 'sister-in-laws', 'sisters-in-laws', 'sister-ins-law'], ['passer-by', 'passers-by', 'passer-bys', 'passers-bys', 'passer-bies'],
  ['louse', 'lice', 'louses', 'lices', 'licen'], ['axis', 'axes', 'axises', 'axii', 'axis'], ['bacterium', 'bacteria', 'bacteriums', 'bacterias', 'bacteriae'],
  ['oasis', 'oases', 'oasises', 'oasis', 'oasii'],
];

const GENDER_9 = [['fox', 'vixen'], ['wizard', 'witch'], ['bachelor', 'spinster'], ['lad', 'lass'], ['drake', 'duck'], ['stallion', 'mare'],
  ['monk', 'nun'], ['heir', 'heiress'], ['host', 'hostess'], ['landlord', 'landlady'], ['sir', 'madam'], ['hero', 'heroine']];

const DETERMINERS_9 = [
  ['There is ___ milk left in the jug; we must buy more.', 'little', ['few', 'a few', 'many'], '"Little" goes with uncountable nouns and means "hardly any".'],
  ['I have ___ friends in this city, so I am never lonely.', 'a few', ['a little', 'little', 'much'], '"A few" (some) goes with countable nouns; the meaning here is positive.'],
  ['___ student in the class has a library card.', 'Every', ['All', 'Many', 'Few'], '"Every" takes a singular noun and verb (student … has).'],
  ['How ___ sugar do you take in your tea?', 'much', ['many', 'few', 'a few'], 'Sugar is uncountable, so "how much".'],
  ['She did not make ___ mistakes in the test.', 'any', ['some', 'much', 'a little'], 'Negative sentences normally take "any".'],
  ['___ of the two roads leads to the station.', 'Either', ['Every', 'All', 'Both'], '"Either" means one or the other of two and takes a singular verb.'],
  ['He gave me ___ useful advice.', 'some', ['a', 'many', 'few'], '"Advice" is uncountable: "some advice", never "an advice" or "many advices".'],
  ['There were ___ people at the meeting than we expected.', 'fewer', ['less', 'little', 'much'], '"Fewer" goes with countable nouns such as people.'],
  ['I have read ___ of these books; they are all excellent.', 'all', ['every', 'either', 'much'], '"All of" goes with a plural; "they are all" confirms the meaning.'],
];

const SVA_9 = [
  ['Neither Ravi nor his friends ___ come yet.', 'have', ['has', 'is', 'was'], 'With "neither … nor", the verb agrees with the nearer subject, "friends" (plural).'],
  ['The quality of these mangoes ___ excellent.', 'is', ['are', 'were', 'have'], 'The subject is "quality" (singular), not "mangoes".'],
  ['Bread and butter ___ my usual breakfast.', 'is', ['are', 'were', 'have been'], 'Two nouns naming one dish take a singular verb.'],
  ['Mathematics ___ my favourite subject.', 'is', ['are', 'were', 'have'], 'Subject names ending in -ics, like mathematics, are singular.'],
  ['The teacher, along with her students, ___ visiting the museum.', 'is', ['are', 'were', 'have'], '"Along with" does not change the subject "teacher".'],
  ['A number of students ___ absent today.', 'are', ['is', 'was', 'has been'], '"A number of" means "many" and takes a plural verb.'],
  ['The number of students in the class ___ forty.', 'is', ['are', 'were', 'have'], '"The number" is singular.'],
  ['Each of these boxes ___ ten apples.', 'contains', ['contain', 'are containing', 'have contained'], '"Each of" takes a singular verb.'],
  ['The scissors ___ on the table.', 'are', ['is', 'was', 'has been'], '"Scissors" is plural in form and takes a plural verb.'],
  ['Ten kilometres ___ a long distance to walk.', 'is', ['are', 'were', 'have been'], 'A distance thought of as one amount takes a singular verb.'],
];

const CONDITIONALS_9 = [
  ['If you heat ice, it ___.', 'melts', ['melted', 'would melt', 'had melted'], 'A general truth: if + present, present (zero conditional).'],
  ['If it rains tomorrow, we ___ the match.', 'will cancel', ['would cancel', 'cancelled', 'had cancelled'], 'A likely future: if + present, will + verb.'],
  ['If I ___ a bird, I would fly over the mountains.', 'were', ['am', 'will be', 'had'], 'An imaginary present: if + "were", would + verb.'],
  ['If she had left earlier, she ___ the train.', 'would have caught', ['will catch', 'would catch', 'caught'], 'An imagined past: if + had + past participle, would have + past participle.'],
  ['Unless you work hard, you ___.', 'will not succeed', ['would succeed', 'succeeded', 'had succeeded'], '"Unless" means "if not"; the result is in the future.'],
  ['If I had known your address, I ___ you a card.', 'would have sent', ['will send', 'would send', 'send'], 'Third conditional: would have + past participle.'],
];

const CLAUSE_KINDS = ['Noun clause', 'Adjective clause', 'Adverb clause', 'Main clause'];
const CLAUSES_9 = [
  ['I know that he is honest.', 'that he is honest', 0, 'It is the object of "know", so it does the work of a noun.'],
  ['This is the house where I was born.', 'where I was born', 1, 'It describes the noun "house".'],
  ['We stayed indoors because it was raining.', 'because it was raining', 2, 'It tells why we stayed indoors (reason).'],
  ['The boy who won the prize is my cousin.', 'who won the prize', 1, 'It describes the noun "boy".'],
  ['What he said was true.', 'What he said', 0, 'It is the subject of "was".'],
  ['Wait here until I return.', 'until I return', 2, 'It tells when (time).'],
];

const TAGS_9 = [
  ['I am late, ___?', 'aren\'t I', ['am I', 'amn\'t I', 'isn\'t I'], 'The usual tag for "I am" is "aren\'t I".'],
  ['Nobody called me, ___?', 'did they', ['didn\'t they', 'do they', 'don\'t they'], '"Nobody" is negative, so the tag is positive; "they" refers back to "nobody".'],
  ['He hardly ever smiles, ___?', 'does he', ['doesn\'t he', 'is he', 'isn\'t he'], '"Hardly" makes the statement negative, so the tag is positive.'],
  ['There is a bank near here, ___?', 'isn\'t there', ['isn\'t it', 'is there', 'doesn\'t it'], 'With "there is", the tag uses "there".'],
  ['She used to live in Pune, ___?', 'didn\'t she', ['wouldn\'t she', 'doesn\'t she', 'wasn\'t she'], '"Used to" takes "didn\'t" in the tag.'],
];

const VOICE_9 = [
  ['Somebody has stolen my bag.', 'My bag has been stolen.', ['My bag had been stolen.', 'My bag has stolen.', 'My bag is being stolen by somebody.']],
  ['The workers were repairing the road.', 'The road was being repaired by the workers.', ['The road was repaired by the workers.', 'The road is being repaired by the workers.', 'The road had been repairing by the workers.']],
  ['Who wrote this poem?', 'By whom was this poem written?', ['Who was written by this poem?', 'By whom is this poem written?', 'Who was this poem wrote?']],
  ['Open the window.', 'Let the window be opened.', ['The window is opened.', 'Let the window opened.', 'The window was opened by you.']],
  ['They will announce the results tomorrow.', 'The results will be announced tomorrow.', ['The results would be announced tomorrow.', 'The results will announce tomorrow.', 'The results are announced tomorrow.']],
  ['The police caught the thief.', 'The thief was caught by the police.', ['The thief is caught by the police.', 'The thief has been caught by the police.', 'The police were caught by the thief.']],
];

const REPORTED_9 = [
  ['Rita said, "I have finished my work."', 'Rita said that she had finished her work.', ['Rita said that I had finished my work.', 'Rita said that she had finish her work.', 'Rita said that she finished my work.'], 'Present perfect becomes past perfect; "I/my" become "she/her".'],
  ['He said, "I will come tomorrow."', 'He said that he would come the next day.', ['He said that he will come tomorrow.', 'He said that I would come the next day.', 'He said that he would come yesterday.'], '"Will" becomes "would" and "tomorrow" becomes "the next day".'],
  ['The teacher said, "The earth goes round the sun."', 'The teacher said that the earth goes round the sun.', ['The teacher said that the earth is going round the sun.', 'The teacher told that the earth goes round the sun.', 'The teacher said the earth had gone round the sun.'], 'A universal truth keeps its present tense.'],
  ['She said to him, "Please help me."', 'She requested him to help her.', ['She ordered him to help me.', 'She said him to help her.', 'She requested him that help her.'], 'A polite request becomes "requested + object + to + verb".'],
  ['He said, "What a beautiful sunset!"', 'He exclaimed that it was a very beautiful sunset.', ['He said what a beautiful sunset it is.', 'He exclaimed what a beautiful sunset!', 'He asked that it was a beautiful sunset.'], 'An exclamation becomes a statement introduced by "exclaimed".'],
  ['Mother said, "Let us go to the park."', 'Mother suggested that we should go to the park.', ['Mother said let us go to the park.', 'Mother suggested to go us to the park.', 'Mother ordered that we went to the park.'], '"Let us" becomes "suggested that … should".'],
];

const IDIOMS_9 = [
  ['to burn the midnight oil', 'to work or study late into the night'], ['a red-letter day', 'a very memorable day'], ['to beat about the bush', 'to avoid coming to the point'],
  ['to hold one\'s tongue', 'to keep quiet'], ['at the eleventh hour', 'at the last moment'], ['to throw in the towel', 'to give up'],
  ['to see eye to eye', 'to agree fully'], ['a wild goose chase', 'a hopeless search'], ['to get cold feet', 'to become nervous before an event'],
  ['to add fuel to the fire', 'to make a bad situation worse'], ['to smell a rat', 'to suspect that something is wrong'], ['to take with a pinch of salt', 'not to believe completely'],
  ['to bury the hatchet', 'to make peace'], ['the lion\'s share', 'the largest part'], ['a fish out of water', 'a person uncomfortable in new surroundings'],
];

const ONE_WORD_9 = [
  ['Government by the people', 'democracy'], ['A person who can speak many languages', 'polyglot', H], ['A life history written by oneself', 'autobiography'],
  ['Writing that cannot be read', 'illegible', M], ['A person who looks on the bright side', 'optimist'], ['A speech made without preparation', 'extempore', H],
  ['Something that cannot be avoided', 'inevitable', M], ['A substance that kills germs on the skin', 'antiseptic', M], ['A person who travels on foot', 'pedestrian'],
  ['The scientific study of birds', 'ornithology', H], ['A list of items to be discussed at a meeting', 'agenda', M], ['A person who believes in God', 'theist', H],
  ['A person who works without pay', 'volunteer', M], ['A number of ships sailing together', 'fleet'],
];

const PREP_9 = [
  ['He has been absent ___ school since Monday.', 'from', ['of', 'in', 'at'], 'We say "absent from".'],
  ['She is quite good ___ solving puzzles.', 'at', ['in', 'on', 'with'], 'We say "good at".'],
  ['The thief was accused ___ theft.', 'of', ['for', 'with', 'about'], 'We say "accused of".'],
  ['He insisted ___ paying the bill.', 'on', ['for', 'at', 'to'], 'We say "insist on".'],
  ['We should abstain ___ junk food.', 'from', ['of', 'with', 'to'], 'We say "abstain from".'],
  ['He is married ___ a doctor.', 'to', ['with', 'by', 'for'], 'We say "married to".'],
  ['This box is made ___ wood.', 'of', ['by', 'with', 'for'], '"Made of" is used when the material can still be seen.'],
  ['Curd is made ___ milk.', 'from', ['of', 'by', 'with'], '"Made from" is used when the material is changed.', H],
  ['She congratulated me ___ my success.', 'on', ['for', 'at', 'with'], 'We say "congratulate someone on".'],
  ['He is junior ___ me by two years.', 'to', ['than', 'from', 'over'], '"Junior" and "senior" take "to".'],
];

const CONFUSING_9 = [
  ['The new rule will ___ all students.', 'affect', ['effect', 'afect', 'affection'], '"Affect" is the verb (to influence); "effect" is usually the noun (result).'],
  ['Everyone came ___ Rohan.', 'except', ['accept', 'expect', 'excess'], '"Except" means "leaving out".'],
  ['The ___ of our school is very strict.', 'principal', ['principle', 'principals', 'principled'], '"Principal" is the head of a school; "principle" is a rule or belief.'],
  ['I bought some ___ for the exam: pens, pencils and paper.', 'stationery', ['stationary', 'stationaries', 'stationed'], '"Stationery" is writing material; "stationary" means not moving.'],
  ['She paid me a ___ on my handwriting.', 'compliment', ['complement', 'complimentary', 'complaint'], '"Compliment" is praise; "complement" completes something.'],
  ['Do not ___ your ticket.', 'lose', ['loose', 'loss', 'lost'], '"Lose" means to be unable to find; "loose" means not tight.'],
  ['My teacher gave me good ___.', 'advice', ['advise', 'advices', 'adviser'], '"Advice" is the noun; "advise" is the verb.'],
  ['We had ice cream for ___.', 'dessert', ['desert', 'deserts', 'deserted'], '"Dessert" is a sweet dish; "desert" is a dry land.'],
  ['The town ___ meets every month.', 'council', ['counsel', 'counsil', 'councel'], '"Council" is a group of people; "counsel" means advice.'],
  ['Many people ___ to other countries for work.', 'emigrate', ['immigrate into', 'emigrates', 'immigration'], 'To "emigrate" is to leave one\'s own country to live in another.', H],
];

const ERRORS_9 = [
  [['Neither the teacher', 'nor the students', 'was present.'], 2, 'The verb agrees with the nearer subject, "students": "were present".'],
  [['One of my friend', 'is going', 'to Shimla.'], 0, '"One of" takes a plural noun: "one of my friends".'],
  [['He is', 'senior than', 'me.'], 1, '"Senior" takes "to": "senior to me".'],
  [['The furniture', 'in this room', 'are very old.'], 2, '"Furniture" is uncountable and singular: "is very old".'],
  [['I', 'have visited Agra', 'last year.'], 1, 'A finished past time ("last year") needs the simple past: "visited".'],
  [['If I was', 'a bird,', 'I would fly.'], 0, 'An imaginary condition uses "were": "If I were".'],
  [['She returned back', 'from Delhi', 'yesterday.'], 0, '"Returned" already means "came back"; "back" is not needed.'],
  [['The news', 'are', 'not good.'], 1, '"News" is singular: "is".'],
  [['He prevented me', 'to go', 'out.'], 1, 'We say "prevent someone from going".'],
  [['Each student', 'must bring', 'his or her own book.'], 3, 'The sentence is correct.'],
  [['Hardly had I reached', 'the station', 'when the train left.'], 3, 'The sentence is correct: "hardly … when".', H],
  [['He has been', 'working here', 'since five years.'], 2, 'A length of time takes "for": "for five years".'],
];

const PARAS_9 = [
  ['One morning, Arun found a mango seed in the garden.', 'He planted it in a pot and watered it every day.', 'Within a week, a tiny green shoot appeared.', 'Delighted, he showed it to everyone at home.'],
  ['First, mix flour, milk and an egg in a bowl.', 'Next, beat the mixture until it is smooth.', 'Then pour some of the batter into a hot, greased pan.', 'Finally, cook it for two minutes on each side and serve.'],
  ['Late one night, a fire broke out in the village granary.', 'A watchman saw the smoke and rang the temple bell.', 'Hearing the bell, the villagers rushed out with buckets of water.', 'By dawn, the fire was finally under control.'],
  ['The old banyan tree near our school was cut down last year.', 'Its branches had sheltered hundreds of birds.', 'As a result, those birds lost their homes.', 'This year, the students planted twenty saplings to make up for the loss.'],
  ['Meera wanted to run in the district race.', 'For three months, she practised every morning before school.', 'On the day of the race, she started slowly but kept a steady pace.', 'In the last lap she overtook the leaders and won.'],
  ['Water in rivers and seas is heated by the sun.', 'It turns into vapour and rises into the air.', 'High up, the vapour cools and forms clouds.', 'When the clouds become heavy, the water falls back as rain.'],
];

const POS_9 = [
  ['She has been waiting for an hour.', 'for', 'Preposition'], ['Alas! The old fort has collapsed.', 'Alas', 'Interjection'], ['He runs fast.', 'fast', 'Adverb'],
  ['He took the fast train.', 'fast', 'Adjective'], ['Whose is this pen?', 'Whose', 'Pronoun'], ['Unless you hurry, you will miss the bus.', 'Unless', 'Conjunction'],
  ['The committee has approved the plan.', 'committee', 'Noun'], ['The baby slept peacefully.', 'slept', 'Verb'],
];

const DEGREES_9 = [['far', 'farther', 'farthest'], ['well', 'better', 'best'], ['busy', 'busier', 'busiest'], ['hot', 'hotter', 'hottest'], ['useful', 'more useful', 'most useful']];

const PASSAGES_9 = [
  ['rms9-mangroves', 'Forests at the Edge of the Sea', 'Along the coasts of West Bengal, Odisha and the Andaman Islands grow forests that can survive in salt water: the mangroves. Their tangled roots arch above the mud, and some species send up special breathing roots because the waterlogged soil has little oxygen. These forests act as a living wall. When the super cyclone of 1999 struck Odisha, villages sheltered behind thick mangroves suffered far less damage than those where the trees had been cleared for fish farms. Mangroves also serve as nurseries for fish and crabs, and many coastal families depend on them for their living. Yet, across the world, they are disappearing quickly, cleared for farms, ports and houses. Protecting them is not merely a matter of saving trees; it is a matter of protecting people.', [
    ['Why do some mangroves send up special breathing roots?', 'The waterlogged soil has little oxygen', ['The roots need sunlight', 'The water is too warm', 'Fish feed on the roots'], 'The passage gives this reason directly.'],
    ['What does the writer mean by calling mangroves "a living wall"?', 'They protect the coast from storms and waves', ['They are used to build walls', 'They grow only beside walls', 'They stop people from reaching the sea'], 'The next sentence shows how they shielded villages from the cyclone.'],
    ['Which example does the passage give to support its point?', 'Villages behind mangroves suffered less in the 1999 cyclone', ['Mangroves grow in Rajasthan', 'Fish farms protect villages from cyclones', 'Ports are built inside mangroves'], 'The 1999 cyclone is the example.'],
    ['The word "nurseries" in the passage refers to places where', 'young fish and crabs grow', ['children are looked after', 'plants are sold', 'sailors are trained'], 'Mangroves are nurseries "for fish and crabs".'],
    ['Which statement best expresses the main idea of the passage?', 'Saving mangroves also protects coastal people', ['Mangroves are found everywhere in India', 'Fish farms are better than forests', 'Cyclones cannot be prevented'], 'The last sentence states the main idea.'],
  ]],
  ['rms9-dhyanchand', 'The Wizard of Hockey', 'Dhyan Chand joined the army as a young soldier and learned hockey in his regimental team. He practised so often by moonlight after duty that his friends nicknamed him "Chand", the moon. His control of the ball was so remarkable that people said it seemed to stick to his stick. He helped India win Olympic gold medals in hockey in 1928, 1932 and 1936. Despite his fame, he remained a simple and modest man. Today, India celebrates National Sports Day on his birthday, 29 August, and the country\'s highest sporting honour, the Major Dhyan Chand Khel Ratna Award, bears his name.', [
    ['How did Dhyan Chand get the name "Chand"?', 'He practised by moonlight', ['He was born on a full-moon night', 'He loved to watch the moon', 'His coach was called Chand'], 'His friends gave the name because he practised by moonlight.'],
    ['In how many Olympic Games does the passage say he helped India win hockey gold?', 'Three', ['One', 'Two', 'Four'], '1928, 1932 and 1936.'],
    ['Which word in the passage means "humble"?', 'modest', ['remarkable', 'regimental', 'highest'], '"Modest" means humble.'],
    ['Why is 29 August special?', 'It is National Sports Day, his birthday', ['India won its first gold that day', 'He joined the army that day', 'It is Army Day'], 'National Sports Day is held on his birthday.'],
    ['What does "the ball seemed to stick to his stick" suggest?', 'His ball control was excellent', ['His stick was sticky', 'He never passed the ball', 'The ball was too heavy'], 'It is a way of praising his control of the ball.'],
  ]],
  ['rms9-plastic', 'The Trouble with Plastic', 'Plastic is cheap, light and strong, which is why it is everywhere — in bottles, bags, toys and pens. Its greatest strength, however, is also its greatest weakness: plastic does not rot. A bag used for a few minutes may stay in the environment for hundreds of years. Animals that swallow plastic often die, and burning it releases poisonous gases. The answer is not to panic but to change habits. We can carry cloth bags, refuse straws we do not need, and sort waste so that plastic reaches recycling units instead of drains. Small actions, repeated by millions of people, make a large difference.', [
    ['According to the passage, what is plastic\'s "greatest weakness"?', 'It does not rot', ['It is too heavy', 'It is expensive', 'It breaks easily'], '"…plastic does not rot."'],
    ['Why should plastic not be burnt?', 'It releases poisonous gases', ['It becomes stronger', 'It turns into water', 'It is costly to burn'], 'Burning it releases poisonous gases.'],
    ['Which habit is NOT suggested in the passage?', 'Throwing plastic into drains', ['Carrying cloth bags', 'Refusing straws we do not need', 'Sorting waste for recycling'], 'The passage warns against plastic reaching drains.'],
    ['The tone of the passage is best described as', 'practical and hopeful', ['angry and hopeless', 'funny and careless', 'sad and confused'], 'It suggests simple steps and ends on a hopeful note.'],
    ['What does "Small actions, repeated by millions of people, make a large difference" mean?', 'Many people doing little things can solve a big problem', ['Only big actions matter', 'One person can do nothing', 'Millions of people make plastic'], 'Small steps add up when many people take them.'],
  ]],
  ['rms9-train', 'The Night Train', 'The train was four hours late, and the small station at Rampur was nearly empty. Kabir sat on a bench under a flickering lamp, his bag between his feet. An old tea-seller, wrapped in a shawl, came over and poured him a cup without being asked. "You look like you have travelled far," he said. Kabir explained that he was going to join a new school in the hills and was nervous about living away from home. The old man smiled. "I was a soldier for twenty years," he said. "The first night away is always the hardest. After that, the strangers become your friends." When the train finally arrived, Kabir found that he was no longer afraid.', [
    ['How late was the train?', 'Four hours', ['One hour', 'Two hours', 'Six hours'], 'The first sentence says four hours.'],
    ['Why was Kabir nervous?', 'He was going to live away from home at a new school', ['He had lost his ticket', 'He was afraid of the old man', 'He had missed the train'], 'He told the tea-seller so.'],
    ['What had the tea-seller been earlier?', 'A soldier', ['A teacher', 'A train driver', 'A station master'], '"I was a soldier for twenty years."'],
    ['What did the old man mean by "the strangers become your friends"?', 'People you do not know at first soon become close to you', ['Strangers should be avoided', 'Soldiers have no friends', 'Friends become strangers'], 'He means new people soon become friends.'],
    ['How did Kabir feel at the end?', 'No longer afraid', ['Angry', 'More nervous', 'Sleepy and bored'], 'The last sentence says he was no longer afraid.'],
  ]],
  ['rms9-monsoon', 'Waiting for the Monsoon', 'For most of India, the year\'s most important event is the arrival of the south-west monsoon. Usually reaching Kerala in the first days of June, the rain-bearing winds move north and west until they cover almost the whole country by July. Farmers wait anxiously for them, because more than half of India\'s farmland depends on rain rather than on canals or wells. A good monsoon fills reservoirs, recharges groundwater and lowers food prices. A weak one can mean drought, while very heavy rain can cause floods. This is why the India Meteorological Department\'s monsoon forecasts are followed so closely by farmers and planners alike.', [
    ['Where does the south-west monsoon usually arrive first in India?', 'Kerala', ['Punjab', 'Rajasthan', 'Assam'], 'It usually reaches Kerala in early June.'],
    ['Why do farmers wait anxiously for the monsoon?', 'Much of India\'s farmland depends on rain', ['They want cooler weather', 'Schools close in the monsoon', 'Canals are dry all year'], 'More than half the farmland depends on rain.'],
    ['Which of these is NOT mentioned as an effect of a good monsoon?', 'More earthquakes', ['Full reservoirs', 'Recharged groundwater', 'Lower food prices'], 'Earthquakes are not mentioned.'],
    ['The word "anxiously" means', 'with worry', ['with anger', 'happily', 'lazily'], '"Anxiously" means with worry.'],
    ['Who prepares the monsoon forecasts mentioned in the passage?', 'The India Meteorological Department', ['Farmers', 'Planners', 'The Indian Navy'], 'The last sentence names it.'],
  ]],
];

export function english9(r) {
  const questions = [
    ...synAnt(r, SYN_ANT_9), ...spelling(r, SPELL_9, M),
    ...PLURAL_9.map(([s, p, ...w]) => q(r, 'Change of Number', 'Plural forms', H, `What is the plural of "${s}"?`, p, w, `The plural of "${s}" is "${p}".`)),
    ...GENDER_9.map(([m, f]) => q(r, 'Change of Gender', 'Masculine and feminine', M, `What is the feminine of "${m}"?`, f, drawIdx(r, GENDER_9.map((x) => x[1]), f).map((k) => GENDER_9[k][1]), `"${f}" is the feminine of "${m}".`)),
    ...fill(r, 'Determiners', 'Determiners', M, DETERMINERS_9), ...fill(r, 'Subject-Verb Agreement', 'Subject-verb agreement', M, SVA_9),
    ...fill(r, 'Conditions', 'Conditional sentences', H, CONDITIONALS_9),
    ...CLAUSES_9.map(([s, c, k, why]) => q(r, 'Phrases and Clauses', 'Kinds of clauses', H, `In "${s}", the part "${c}" is a/an`, CLAUSE_KINDS[k], CLAUSE_KINDS.filter((_, i) => i !== k), why)),
    q(r, 'Phrases and Clauses', 'Phrase or clause', M, 'Which of these is a clause?', 'when the bell rang', ['in the morning', 'under the old tree', 'after a long walk'], 'A clause has a subject and a verb: "the bell" + "rang". The others are phrases.'),
    ...fill(r, 'Question Tags', 'Question tags', H, TAGS_9, 'Choose the right question tag:'), ...voice(r, VOICE_9, H), ...reported(r, REPORTED_9, H),
    ...pairs(r, IDIOMS_9, { section: S, chapter: 'Idioms & Phrases', topic: 'Idioms', difficulty: M, en: (a) => `What does the idiom "${a}" mean?`, why: (a, b) => `"${a}" means ${b}.` }),
    ...pairs(r, ONE_WORD_9, { section: S, chapter: 'Vocabulary', topic: 'One-word substitution', difficulty: M, en: (a) => `Choose one word for: ${a}.`, why: (a, b) => `${a}: ${b}.` }),
    ...fill(r, 'Preposition', 'Prepositions', M, PREP_9), ...fill(r, 'Confusion Words', 'Commonly confused words', M, CONFUSING_9), ...errors(r, ERRORS_9, H),
    ...PARAS_9.map((p) => ordering(r, 'Para Jumbled', 'Ordering sentences', M, p, true)), ...partsOfSpeech(r, POS_9, M), ...degrees(r, DEGREES_9, M),
  ];
  return { questions, passages: passages(r, PASSAGES_9) };
}
