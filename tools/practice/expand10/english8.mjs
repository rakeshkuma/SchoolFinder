// English, Class VIII standard: RMS CET Class IX (Paper I English) and AISSEE Class IX (Section C English). Both
// papers are in English only. Original questions; wrong options are written by hand so that only one option is right.
// EN_VIII maps each kind to the chapter name both exams' sets use.
import { E, H, M, q, rows, wrongs } from './lib.mjs';

export const EN_VIII = {
  syn: 'Synonyms', ant: 'Antonyms', spell: 'Spelling Check', number: 'Change of Number', gender: 'Change of Gender', word: 'Vocabulary',
  idiom: 'Idioms & Phrases', prep: 'Preposition', det: 'Determiners', sva: 'Subject-Verb Agreement', tense: 'Verbs and Tense',
  voice: 'Active/Passive Voice', speech: 'Reported Speech', cond: 'Conditions', clause: 'Phrases and Clauses', jumble: 'Para Jumbled',
  tag: 'Question Tags', error: 'Error Correction', confuse: 'Confusion Words', adj: 'Adjective',
};

const SYN = `
abolish|end|start; create; establish|to put an end to officially|M
cordial|friendly|hostile; cold; rude|warm and friendly|M
lucid|clear|confusing; vague; muddled|easy to understand|H
prohibit|forbid|allow; permit; let|to ban|M
candid|frank|deceitful; secretive; guarded|truthful and open|M
diligent|hardworking|lazy; idle; careless|careful and steady in work|M
eminent|distinguished|unknown; ordinary; humble|famous and respected|M
frugal|thrifty|wasteful; lavish; generous|careful with money|H
hostile|unfriendly|kind; warm; welcoming|showing dislike|M
immense|vast|tiny; small; narrow|extremely large|M
lethargic|sluggish|active; lively; energetic|lacking energy|H
meagre|scanty|plenty; ample; generous|very small in amount|H
obstinate|stubborn|flexible; obedient; willing|refusing to change one's mind|M
prudent|wise|foolish; rash; careless|showing good judgement|M
radiant|shining|dull; gloomy; dark|bright with light or joy|M
serene|calm|stormy; restless; noisy|peaceful|M
tedious|boring|exciting; thrilling; lively|long and dull|M
vigilant|watchful|careless; heedless; sleepy|carefully alert to danger|M
zeal|enthusiasm|apathy; laziness; boredom|great energy for a cause|H
astonish|amaze|bore; tire; calm|to surprise greatly|E
conceal|hide|reveal; show; expose|to keep out of sight|E
feeble|weak|strong; sturdy; mighty|lacking strength|E
gigantic|huge|tiny; small; little|extremely big|E
humble|modest|proud; arrogant; boastful|not proud|E
abandon|desert|keep; protect; support|to leave completely|M
abundant|plentiful|scarce; rare; meagre|existing in large quantities|M
accurate|precise|wrong; vague; careless|correct in every detail|M
adversity|hardship|prosperity; comfort; luck|difficulty or misfortune|H
affluent|wealthy|poor; needy; humble|rich|M
amiable|friendly|hostile; rude; cold|pleasant and friendly|M
apparent|obvious|hidden; doubtful; secret|clearly seen|M
arrogant|haughty|humble; modest; meek|proud and rude|M
astonish|amaze|bore; calm; tire|to surprise greatly
audacious|bold|timid; shy; cautious|daring|H
authentic|genuine|fake; false; copied|real|M
benevolent|kind|cruel; harsh; selfish|wishing good to others|H
candid|frank|secretive; deceitful; shy|honest and direct|M
cease|stop|start; begin; continue|to come to an end|M
colossal|huge|tiny; small; slight|extremely large|M
commence|begin|end; finish; close|to start|M
competent|capable|unfit; weak; clumsy|having the ability to do something|M
conceal|hide|show; reveal; display|to keep out of sight|M
consent|agreement|refusal; denial; protest|permission|M
dense|thick|thin; sparse; light|closely packed
diligent|hard-working|lazy; idle; careless|showing care and effort|M
eminent|famous|unknown; ordinary; humble|well known and respected|M
eradicate|remove|plant; spread; grow|to destroy completely|H
exhausted|tired|fresh; lively; energetic|very tired
feeble|weak|strong; sturdy; mighty|lacking strength
fragile|delicate|sturdy; strong; tough|easily broken|M
frugal|thrifty|wasteful; lavish; generous|careful with money|H
gigantic|massive|tiny; little; minute|very large
grateful|thankful|ungrateful; rude; proud|feeling thanks
hazard|danger|safety; shelter; protection|a risk|M
hostile|unfriendly|friendly; kind; warm|showing dislike|M
immense|vast|tiny; narrow; limited|extremely large|M
inquisitive|curious|uninterested; dull; bored|eager to know|M
jubilant|joyful|sad; gloomy; sorrowful|full of joy|M
lethargic|sluggish|active; energetic; lively|lacking energy|H
meagre|scanty|plentiful; abundant; ample|very small in amount|M
melancholy|sadness|joy; delight; glee|deep sadness|H
novice|beginner|expert; master; veteran|someone new to a task|M
obey|follow|defy; resist; ignore|to do as told
obsolete|outdated|modern; new; current|no longer used|H
ponder|think|ignore; forget; neglect|to think carefully|M
prohibit|forbid|allow; permit; let|to ban|M
prosperity|wealth|poverty; want; need|success and wealth|M
reluctant|unwilling|eager; keen; ready|not wanting to do something|M
rigid|stiff|flexible; soft; loose|not able to bend
scarce|rare|plentiful; common; abundant|in short supply|M
serene|calm|stormy; noisy; restless|peaceful|M
shrewd|clever|foolish; stupid; simple|sharp in judgement|M
sincere|honest|false; insincere; fake|meaning what one says
splendid|magnificent|dull; ordinary; poor|very impressive|M
sturdy|strong|weak; frail; fragile|strongly built
tedious|boring|interesting; exciting; lively|long and dull|M
tranquil|peaceful|noisy; busy; disturbed|calm and quiet|M
trivial|unimportant|serious; important; vital|of little value|M
vacant|empty|full; occupied; crowded|not filled
valiant|brave|cowardly; timid; fearful|showing courage|M
vigilant|watchful|careless; negligent; heedless|alert to danger|M
vivid|bright|dull; dim; pale|clear and strong
wicked|evil|good; kind; virtuous|morally wrong
zeal|enthusiasm|apathy; laziness; boredom|great energy for a cause|H
ample|sufficient|scarce; scanty; inadequate|enough or more than enough|M
anxious|worried|calm; relaxed; carefree|uneasy
brisk|quick|slow; sluggish; lazy|active and fast|M
endeavour|attempt|neglect; idleness; failure|an effort|M
gloomy|dismal|cheerful; bright; sunny|dark or sad|M
hasty|hurried|slow; careful; patient|done too quickly|M
illustrious|distinguished|unknown; humble; ordinary|famous and admired|H
mimic|imitate|create; invent; originate|to copy|M
`;

const ANT = `
optimistic|pessimistic|hopeful; cheerful; positive|expecting good things|M
include|exclude|contain; add; involve|to make part of a group|E
rigid|flexible|stiff; firm; fixed|not able to bend|M
ancient|modern|old; aged; antique|very old|E
artificial|natural|false; fake; man-made|made by people|E
benevolent|cruel|kind; generous; gentle|kind and helpful|H
confident|nervous|sure; certain; bold|sure of oneself|E
deny|admit|refuse; reject; oppose|to say something is not true|E
expand|contract|grow; swell; spread|to become larger|M
frequent|rare|common; regular; usual|happening often|M
generous|stingy|kind; liberal; giving|ready to give freely|M
humid|dry|damp; moist; wet|wet and warm (of air)|M
inferior|superior|lower; poorer; lesser|lower in quality|M
lenient|strict|mild; soft; tolerant|not strict in punishing|H
maximum|minimum|most; highest; greatest|the greatest amount|E
optimist|pessimist|believer; dreamer; idealist|a person who expects good things|M
permanent|temporary|lasting; fixed; stable|lasting for ever|E
reckless|careful|careless; rash; hasty|without thinking of danger|M
transparent|opaque|clear; glassy; bright|that can be seen through|H
vacant|occupied|empty; free; hollow|empty|M
voluntary|compulsory|willing; optional; free|done by choice|H
abundant|scarce|plentiful; ample; rich|existing in large quantities|M
admire|despise|respect; praise; honour|to think highly of|M
advance|retreat|progress; proceed; move|to move forward|M
affirm|deny|confirm; assert; declare|to state as true|H
agree|differ|consent; accept; approve|to have the same opinion
ally|foe|friend; partner; supporter|a friend who helps|M
barren|fertile|dry; arid; empty|unable to produce crops|M
bold|timid|brave; daring; fearless|confident and brave
captivity|freedom|prison; bondage; slavery|being held prisoner|M
compulsory|optional|necessary; required; essential|that must be done|M
condemn|praise|blame; criticise; accuse|to say strongly that something is wrong|M
conceal|reveal|hide; cover; mask|to hide|M
create|destroy|make; build; form|to make
domestic|foreign|home; local; internal|of one's own country|M
dwarf|giant|midget; small; little|a very small person
economical|wasteful|thrifty; careful; frugal|careful with money|M
extravagant|thrifty|lavish; wasteful; costly|spending too much|H
feeble|strong|weak; frail; faint|lacking strength
genuine|fake|real; true; authentic|real
gradual|sudden|slow; steady; regular|happening slowly|M
harmful|harmless|dangerous; damaging; risky|causing harm
humble|proud|modest; meek; simple|not proud
ignorant|knowledgeable|unaware; unlearned; uneducated|lacking knowledge|M
include|exclude|contain; involve; cover|to make part of a group
lenient|strict|soft; mild; gentle|not strict|M
liberty|slavery|freedom; independence; release|freedom|M
literate|illiterate|educated; learned; schooled|able to read and write
modest|boastful|humble; shy; simple|not boastful|M
narrow|broad|thin; slim; tight|small in width
negative|positive|harmful; minus; bad|showing 'no'
obedient|disobedient|dutiful; loyal; respectful|doing as told
permanent|temporary|lasting; stable; fixed|lasting for ever|M
polite|rude|courteous; gentle; civil|having good manners
praise|criticise|admire; applaud; commend|to speak well of|M
pride|humility|arrogance; vanity; ego|a high opinion of oneself|M
prosperity|poverty|wealth; success; riches|success and wealth|M
rapid|slow|fast; quick; swift|very fast
rare|common|scarce; unusual; uncommon|not often found
rigid|flexible|stiff; firm; hard|not able to bend|M
scarcity|abundance|lack; shortage; want|a shortage|M
sorrow|joy|grief; sadness; misery|deep sadness
spend|save|use; waste; consume|to use money
transparent|opaque|clear; see-through; glassy|that can be seen through|H
triumph|failure|victory; success; win|a great success|M
urban|rural|city; civic; metropolitan|of a town or city|M
vacant|occupied|empty; void; blank|empty|M
voluntary|compulsory|willing; free; optional|done by choice|M
wealth|poverty|riches; fortune; money|riches
zenith|nadir|peak; summit; top|the highest point|H
attack|defend|assault; raid; strike|to try to hurt or capture
emerge|vanish|appear; arise; surface|to come out into view|M
famous|obscure|renowned; noted; celebrated|known to many people|H
humid|dry|damp; moist; wet|having moisture in the air|M
initial|final|first; opening; early|at the beginning|M
major|minor|main; chief; big|greater or more important
mortal|immortal|human; living; earthly|that must die|M
`;

const SPELL = `
accommodation|accomodation; acommodation; accommodaton|H
committee|commitee; comittee; commitie|M
conscience|concience; consciense; consience|H
exaggerate|exagerate; exxagerate; exaggarate|H
guarantee|garantee; guarentee; guaranty|M
necessary|neccessary; necesary; neccesary|M
occasion|ocassion; occassion; ocasion|M
privilege|privilage; priviledge; previlege|H
separate|seperate; separete; seprate|M
rhythm|rythm; rhythem; rhytm|H
accommodation|accomodation; acommodation; accommodasion|H
achievement|acheivement; achivement; achievment|M
committee|commitee; comittee; commitie|H
conscience|concience; consience; conscence|H
definitely|definately; definitly; defenitely|M
embarrass|embarass; embarras; embbarrass|H
exaggerate|exagerate; exaggarate; exxagerate|H
guarantee|garantee; guarentee; guarantie|H
harass|harrass; haras; harrasss|H
immediately|immediatly; imediately; immidiately|M
independent|independant; indipendent; independint|M
maintenance|maintainance; maintenence; mantenance|H
millennium|millenium; milennium; millenniem|H
miniature|miniture; minature; miniatur|H
occurrence|occurence; ocurrence; occurrance|H
parliament|parliment; parlament; parliamant|M
persuade|pursuade; persuaid; perswade|M
privilege|priviledge; privelege; privilage|H
pronunciation|pronounciation; pronunsiation; pronuntiation|H
questionnaire|questionaire; questionnare; quesionnaire|H
recommend|recomend; reccommend; recommand|M
rhythm|rythm; rhythem; rhytm|M
schedule|schedual; shedule; schedull|M
sincerely|sincerly; sinserely; sincerelly|M
successful|succesful; successfull; sucessful|M
surprise|suprise; surprice; surprisse|M
tongue|tounge; tung; tonge|M
unnecessary|unneccessary; unnecesary; unecessary|H
vacuum|vaccum; vacume; vacuume|M
weird|wierd; weard; wiered|M
apparent|apparant; aparent; apparrent|M
argument|arguement; argumant; arguemant|M
beginning|begining; beggining; beginnig|M
cemetery|cemetary; cematery; semetery|H
disappoint|dissapoint; disapoint; dissappoint|M
`;

// singular | plural | wrong; wrong; wrong
const NUMBER = `
crisis|crises|crisises; crisis'; crisies|H
criterion|criteria|criterions; criterias; criterium|H
phenomenon|phenomena|phenomenons; phenomenas; phenomenae|H
analysis|analyses|analysises; analysis's; analysies|H
stimulus|stimuli|stimuluses; stimulis; stimulae|H
basis|bases|basises; basis's; basies|H
oasis|oases|oasises; oasis's; oasies|M
axis|axes|axises; axis's; axies|M
passer-by|passers-by|passer-bys; passers-bys; passer-byes|M
mother-in-law|mothers-in-law|mother-in-laws; mothers-in-laws; mother-ins-law|M
commander-in-chief|commanders-in-chief|commander-in-chiefs; commanders-in-chiefs; commander-ins-chief|H
brother-in-law|brothers-in-law|brother-in-laws; brothers-in-laws; brother-ins-law|M
bacterium|bacteria|bacteriums; bacterias; bacteriae|H
louse|lice|louses; lices; lousen|M
thesis|theses|thesises; thesis's; thesies|H
`;

// sentence | plural sentence | wrong; wrong; wrong
const NUMBER_S = `
This child is playing.|These children are playing.|These childs are playing.; This children are playing.; These children is playing.
That mouse was caught.|Those mice were caught.|Those mouses were caught.; That mice were caught.; Those mice was caught.
The knife is sharp.|The knives are sharp.|The knifes are sharp.; The knives is sharp.; The knife are sharp.
He is my friend.|They are my friends.|They is my friends.; He are my friends.; They are my friend.
`;

const GENDER = `
bachelor|spinster|bacheloress; widow; matron|M
widower|widow|widoweress; widowess; spinster|M
landlord|landlady|landlordess; landwoman; hostess|M
heir|heiress|heirine; heiror; heirwoman|M
sorcerer|sorceress|sorcereress; sorcerine; sorceretta|H
duke|duchess|dukess; duchessa; dukine|M
earl|countess|earless; duchess; lady|H
god|goddess|godess; godine; godwoman
manservant|maidservant|manservantess; servantess; maidman|M
stag|hind|doe; ewe; mare|H
drake|duck|drakess; hen; goose|M
gander|goose|ganderess; duck; hen|M
colt|filly|coltess; mare; calf|H
bull|cow|bullock; calf; ox
sultan|sultana|sultaness; sultanine; sultanette|M
`;

const GENDER_S = `
The headmaster praised the boy.|The headmistress praised the girl.|The headmistress praised the boy.; The headmaster praised the girl.; The headmasteress praised the girl.
The bridegroom thanked his host.|The bride thanked her hostess.|The bride thanked his hostess.; The bridess thanked her hostess.; The bride thanked her host.
The king and the prince were present.|The queen and the princess were present.|The queen and the prince were present.; The queenes and the princess were present.; The king and the princess were present.
`;

const WORD = `
a person who studies the stars and planets|astronomer|astrologer; geologist; botanist|E
a person who cannot be corrected|incorrigible|invincible; inevitable; illegible|H
a speech made without preparation|extempore|eulogy; sermon; lecture|M
a person who eats only plants|vegetarian|carnivore; omnivore; cannibal|E
a list of books referred to|bibliography|biography; autobiography; catalogue only|H
the study of ancient remains|archaeology|anthropology; geology; zoology|M
a place where bees are kept|apiary|aviary; aquarium; granary|H
a person who loves his country|patriot|traitor; tourist; pilgrim|E
handwriting that cannot be read|illegible|eligible; legible; invisible|M
a medicine that prevents infection in wounds|antiseptic|antibiotic; antidote; anaesthetic|H
an animal that lives both on land and in water|amphibian|reptile; mammal; insect|E
a person who does not believe in God|atheist|theist; pagan; agnostic|H
a person who eats too much|glutton|gourmet; miser; vegetarian|M
a person who hoards money and spends as little as possible|miser|spendthrift; glutton; philanthropist|M
a person who spends money wastefully|spendthrift|miser; hermit; pessimist|M
a person who loves mankind and works for its welfare|philanthropist|misanthrope; miser; egoist|H
a person who hates mankind|misanthrope|philanthropist; patriot; optimist|H
a person who lives alone, away from society|hermit|tourist; nomad; citizen|M
people who move from place to place and have no fixed home|nomads|citizens; natives; settlers|M
a person who can speak many languages|polyglot|bibliophile; orator; novelist|H
a person who loves books|bibliophile|philatelist; polyglot; numismatist|H
a person who speaks well in public|orator|author; editor; auditor|M
a person who sees an event take place|eyewitness|culprit; victim; judge|M
a speech made without preparation|extempore|lecture; sermon; recital|H
government by the people|democracy|monarchy; autocracy; anarchy|M
rule by a king or a queen|monarchy|democracy; anarchy; bureaucracy|M
the absence of government and law|anarchy|monarchy; democracy; oligarchy|H
a list of the things to be discussed at a meeting|agenda|minutes; memo; manifesto|M
a written record of what was said at a meeting|minutes|agenda; manifesto; preface|H
that which cannot be seen|invisible|indivisible; illegible; inaudible|M
that which cannot be heard|inaudible|invisible; illegible; inedible|M
that which cannot be read|illegible|eligible; inaudible; invisible|M
that which cannot be eaten|inedible|incredible; illegible; inaudible|M
that which cannot be believed|incredible|inedible; invincible; invisible|M
that which cannot be defeated|invincible|invisible; incredible; inevitable|M
that which cannot be avoided|inevitable|invincible; inedible; invisible|H
a disease that spreads across many countries of the world|pandemic|endemic; chronic; allergy|M
a person who goes on foot|pedestrian|passenger; driver; cyclist
a person who travels in a vehicle without driving it|passenger|pedestrian; pilot; chauffeur
the study of birds|ornithology|entomology; zoology; geology|H
the study of insects|entomology|etymology; ornithology; ecology|H
the study of the origin and history of words|etymology|entomology; geology; ecology|H
a place where coins are made|mint|bank; treasury; mine|M
a place where dead bodies are kept|mortuary|cemetery; dormitory; observatory|H
a large room where many people sleep, as in a hostel|dormitory|laboratory; mortuary; refectory|M
a building from which scientists study the stars|observatory|laboratory; conservatory; dormitory|M
an animal that eats both plants and the flesh of animals|omnivore|herbivore; carnivore; insectivore
an instrument for looking at very small things|microscope|telescope; periscope; stethoscope
an instrument for seeing distant objects|telescope|microscope; stethoscope; kaleidoscope
one who cannot be corrected|incorrigible|invincible; incredible; indivisible|H
the life story of a person written by that person|autobiography|biography; anthology; novel|M
the life story of a person written by someone else|biography|autobiography; anthology; diary|M
a collection of poems by different writers|anthology|biography; dictionary; atlas|H
a short story that teaches a moral, often with animals as characters|fable|novel; epic; biography|M
a word opposite in meaning to another|antonym|synonym; homonym; pseudonym
a false name used by a writer|pseudonym|synonym; acronym; antonym|H
`;

const IDIOM = `
to bury the hatchet|to make peace|to dig a hole; to hide a weapon; to start a fight|M
a bolt from the blue|a sudden, unexpected event|a flash of lightning; a blue arrow; a planned event|M
to burn the midnight oil|to work or study late at night|to waste fuel; to light a lamp; to sleep early|M
to let the cat out of the bag|to reveal a secret|to set an animal free; to buy a cat; to lose something|M
to see eye to eye|to agree fully|to stare at someone; to have good eyesight; to quarrel|M
a white elephant|a costly but useless possession|a rare animal; a precious gift; a strong person|H
to beat about the bush|to avoid coming to the point|to clear a garden; to hunt animals; to speak directly|M
to call it a day|to stop working for the day|to name a day; to start a job; to wake up early|M
to be on cloud nine|to be extremely happy|to be confused; to fly in a plane; to be sleepy|M
the lion's share|the largest part|a lion's food; an equal share; a small part|M
to burn the midnight oil|to work or study late into the night|to waste oil; to light lamps; to cook at night
a blessing in disguise|something good that at first seemed bad|a gift wrapped in paper; a hidden trap; a secret prayer
to add fuel to the fire|to make a bad situation worse|to cook faster; to help put out a fire; to make peace
at the eleventh hour|at the last possible moment|at 11 o'clock; very early; at midnight
to bury the hatchet|to end a quarrel and make peace|to hide a weapon; to dig a pit; to start a fight
to cut corners|to do something cheaply or carelessly|to take a short cut; to trim paper; to turn left|M
to get wind of|to come to know about something secretly|to feel a breeze; to catch a cold; to fly a kite|M
a red-letter day|a very important or happy day|a holiday for postmen; a day of danger; a day of bad news|M
to be in the same boat|to be in the same difficult situation|to travel together; to go fishing; to share a seat
to face the music|to accept the consequences of one's actions|to attend a concert; to sing in public; to dance well|M
to pull someone's leg|to tease someone playfully|to hurt someone; to help someone walk; to trip someone
to take something with a pinch of salt|to not believe it completely|to add flavour; to accept it fully; to taste carefully|M
to hit the nail on the head|to say or do exactly the right thing|to hurt one's head; to repair furniture; to make a mistake|M
a wet blanket|a person who spoils others' enjoyment|a very cold person; a very tired person; a very generous person|M
to see through someone|to understand someone's real intentions|to look through a window; to be blind; to trust someone|M
to show the white feather|to show cowardice|to surrender a bird; to wave a flag; to show kindness|H
to leave no stone unturned|to try every possible way|to dig a garden; to build a wall; to clear a road
a dark horse|a little-known person who wins unexpectedly|a black horse; a dangerous person; a lazy person|M
to steal the show|to attract the most attention|to rob a theatre; to cancel a programme; to buy tickets
a storm in a teacup|a lot of fuss about something small|a heavy rainfall; a broken cup; a serious quarrel|M
to blow one's own trumpet|to praise oneself|to play music; to make a noise; to call for help
to keep the wolf from the door|to have just enough to live on|to guard the house; to keep pets; to lock the door|H
an olive branch|an offer of peace|a gift of fruit; a sign of anger; a kind of tree|M
to give someone the cold shoulder|to deliberately ignore someone|to feel cold; to give a warm welcome; to be injured|M
to turn a deaf ear|to refuse to listen|to become deaf; to listen carefully; to speak softly
a bolt from the blue|a sudden, unexpected event|a flash of lightning; a blue door; a long wait|M
to nip in the bud|to stop something at an early stage|to pick flowers; to water plants; to grow fast|M
to be on cloud nine|to be extremely happy|to fly a plane; to be confused; to be very sad
to make both ends meet|to manage with the money one has|to tie a rope; to finish a race; to meet friends|M
to sit on the fence|to avoid taking sides|to rest in a garden; to build a fence; to fall down|M
to take to one's heels|to run away|to wear new shoes; to walk slowly; to dance|M
to read between the lines|to understand the hidden meaning|to read slowly; to skip lines; to read aloud
to rain cats and dogs|to rain very heavily|to rain lightly; to have a storm of animals; to be dry and sunny
to fight tooth and nail|to fight with all one's strength|to bite and scratch; to fight unfairly; to give up quickly|M
to be at loggerheads|to be in strong disagreement|to be close friends; to be confused; to be at work|H
to let sleeping dogs lie|to avoid stirring up an old problem|to let pets rest; to be lazy; to ignore danger|H
a cock-and-bull story|an unbelievable, made-up story|a folk tale about animals; a true story; a funny story|H
to have a chip on one's shoulder|to feel bitter about an unfairness in the past|to carry a load; to be injured; to be proud|H
`;

const PREP = `
She has been suffering ___ fever since Monday.|from|with; by; of|We suffer 'from' an illness.|M
He was absent ___ school yesterday.|from|of; in; at|We are absent 'from' a place.
The house is made ___ bricks.|of|from; by; with|'Made of' is used when the material can still be seen.|M
Paper is made ___ wood pulp.|from|of; by; with|'Made from' is used when the material is changed.|H
I prefer tea ___ coffee.|to|than; over; from|'Prefer' takes 'to'.|M
She congratulated him ___ his success.|on|for; at; about|We congratulate someone 'on' something.|M
The thief was sentenced ___ two years in prison.|to|for; with; at|We are sentenced 'to' a punishment.|M
Rani is good ___ mathematics but weak in English.|at|in; on; with|We are good 'at' a subject or skill.
He is addicted ___ smoking.|to|with; of; for|We are addicted 'to' something.
She was accused ___ theft.|of|for; with; on|We are accused 'of' an offence.|M
He insisted ___ paying the bill.|on|for; at; in|We insist 'on' something.
I prefer walking ___ cycling.|to|than; from; with|'Prefer' is followed by 'to'.|M
He is suffering ___ fever.|from|with; by; of|We suffer 'from' an illness.
She is junior ___ me in the office.|to|than; from; with|Junior, senior, superior and inferior take 'to'.|M
He has no control ___ his temper.|over|on; with; for|We have control 'over' something.|M
I am not aware ___ the facts.|of|with; for; on|We are aware 'of' something.
The boy apologised ___ his teacher ___ being late.|to, for|for, to; with, of; to, of|We apologise 'to' a person 'for' a fault.|M
He was accompanied ___ his wife.|by|with; from; of|In the passive, 'accompanied by'.|M
The road runs parallel ___ the railway line.|to|with; from; by|'Parallel to' something.|M
He is famous ___ his honesty.|for|of; with; by|We are famous 'for' something.
Beware ___ pickpockets.|of|from; with; about|'Beware of' something.
Sita is superior ___ Gita in mathematics.|to|than; from; over|'Superior to', not 'than'.|M
I will finish the work ___ Friday.|by|since; for; from|'By' means not later than.|M
He is respected ___ all.|by|from; with; of|In the passive, 'respected by'.
The thief was sentenced ___ two years in prison.|to|for; with; of|We are sentenced 'to' a punishment.|M
That shop deals ___ cloth.|in|with; of; on|We deal 'in' goods but deal 'with' people or problems.|H
He is ignorant ___ the rules.|of|from; with; at|We are ignorant 'of' something.|M
Do not laugh ___ the poor.|at|on; with; over|We laugh 'at' someone.
He has been absent ___ school for three days.|from|of; in; at|We are absent 'from' a place.
This book is different ___ that one.|from|with; of; by|'Different from' is the standard usage.|M
She is confident ___ success.|of|on; at; with|We are confident 'of' something.|M
I congratulate you ___ your promotion.|on|for; with; at|We congratulate someone 'on' something.
The child was lost ___ the crowd.|in|at; on; by|Lost 'in' the crowd.
The book consists ___ ten chapters.|of|in; with; from|'Consist of' means to be made up of.|M
`;

const DET = `
There is ___ milk in the jug; it is almost empty.|little|a little; few; many|'Little' means hardly any (with uncountable nouns).|M
I have ___ friends in this city, so I am not lonely.|a few|few; little; much|'A few' means some (with countable nouns).|M
He has ___ money to buy a new car; he is rich.|enough|few; many; a few|'Enough' means as much as needed.
___ students passed the exam; only two failed.|Most|Much; Little; Every|'Most' goes with plural countable nouns.
How ___ sugar do you need?|much|many; few; a few|'Much' goes with uncountable nouns.
How ___ books did you buy?|many|much; little; a little|'Many' goes with countable nouns.
___ of the two roads leads to the station.|Either|Every; All; Many|'Either' refers to one of two.|M
___ student must carry an identity card.|Every|All; Many; Both|'Every' takes a singular noun.
There isn't ___ water left in the bottle.|any|some; many; few|'Any' is used in negative sentences.
Would you like ___ tea?|some|any; many; few|'Some' is used in offers.|M
He drank ___ water as he was very thirsty.|a lot of|many; few; a few|'A lot of' goes with uncountable nouns.
___ of my two sisters is married; both are single.|Neither|Either; None; Both|'Neither' means not one of the two.|M
___ man is mortal.|Every|All; Many; Several|'Every' takes a singular noun.
___ few students came to the meeting; the hall looked empty.|Very|Much; Many; More|'Very few' means almost none.|M
She has ___ patience; she never gets angry.|a lot of|many; few; a few|'Patience' is uncountable, so 'a lot of'.
I have read ___ these books; you may take them back.|all|every; each; much|'All' goes with a plural noun ('these books').
`;

const SVA = `
The quality of these apples ___ good.|is|are; were; have been|The subject is 'quality' (singular).|M
Neither the teacher nor the students ___ present.|were|was; is; has been|With 'neither…nor', the verb agrees with the nearer subject ('students').|M
Each of the players ___ a medal.|gets|get; are getting; have got|'Each' is singular.
Bread and butter ___ my favourite breakfast.|is|are; were; have been|'Bread and butter' is one dish, so the verb is singular.|M
The news ___ very good today.|is|are; were; have been|'News' is uncountable and takes a singular verb.
Mathematics ___ my favourite subject.|is|are; were; have been|Subject names ending in -s, like Mathematics, are singular.
A number of students ___ absent today.|are|is; was; has been|'A number of' means many, so the verb is plural.|M
The number of students ___ increasing.|is|are; were; have been|'The number of' is singular.|M
Ten kilometres ___ a long distance to walk.|is|are; were; have been|An amount taken as one whole takes a singular verb.|H
Either Rohan or his friends ___ the window.|have broken|has broken; is breaking; breaks|The verb agrees with the nearer subject, 'friends'.|M
The children, as well as their teacher, ___ gone on the trip.|have|has; is; was|With 'as well as', the verb agrees with the first subject, 'children'.|H
The teacher, along with her students, ___ visiting the museum.|is|are; were; have been|'Along with' does not change the subject, 'teacher'.|M
Everyone ___ to be happy.|wants|want; are wanting; have wanted|'Everyone' is singular.
My scissors ___ very sharp.|are|is; was; has been|'Scissors' is always plural.
There ___ many books on the shelf.|are|is; was; has been|'Many books' is plural.
One of the boys ___ absent.|is|are; were; have been|'One' is the subject, so the verb is singular.
Many a student ___ failed in this test.|has|have; are; were|'Many a' takes a singular noun and a singular verb.|H
Not only the students but also the principal ___ present.|was|were; are; have been|The verb agrees with the nearer subject, 'principal'.|H
The cattle ___ grazing in the field.|are|is; was; has been|'Cattle' is always plural.
The furniture in this room ___ old.|is|are; were; have been|'Furniture' is uncountable.
Where ___ my glasses?|are|is; was; has been|'Glasses' (spectacles) is plural.
The committee ___ announced its decision.|has|have; are; were|The committee acting as one body ('its decision') takes a singular verb.|M
`;

const TENSE = `
If it rains tomorrow, we ___ the match.|will cancel|cancelled; would cancel; had cancelled|A real future condition: if + present, will + verb.|M
The patient ___ before the doctor arrived.|had died|has died; died; was dying|The earlier of two past actions takes the past perfect.|H
They ___ in this town for ten years by next March.|will have lived|will live; have lived; are living|An action completed by a future time: future perfect.|H
Water ___ at 100 °C at sea level.|boils|boiled; is boiling; has boiled|A scientific fact takes the simple present.
While I ___ my homework, the phone rang.|was doing|did; am doing; had done|A longer past action interrupted by a shorter one: past continuous.|M
He ___ for the bus for twenty minutes when it finally came.|had been waiting|has been waiting; was waited; waits|A past action continuing up to another past moment: past perfect continuous.|H
By the time we reached the station, the train ___.|had left|has left; leaves; was leaving|The earlier of two past actions takes the past perfect.|M
She ___ English for five years now.|has been learning|is learning; learns; learnt|An action begun in the past and still continuing.|M
I ___ him since we were children.|have known|know; knew; am knowing|'Since' with a state continuing to now; 'know' is not used in the continuous.|M
When I entered the room, they ___ TV.|were watching|watched; are watching; have watched|An action in progress when another happened: past continuous.
He ___ a novel at the moment.|is writing|writes; wrote; has written|'At the moment' shows an action in progress now.
Water ___ at 100 °C at sea level.|boils|is boiling; boiled; has boiled|Scientific facts use the simple present.
She ___ to Paris twice so far.|has been|went; goes; is going|'So far' shows experience up to now: present perfect.|M
They ___ in this house since 2015.|have lived|live; are living; lived|'Since 2015' up to now: present perfect.
Hardly had I reached home when it ___ to rain.|began|begins; has begun; had begun|The second action in the past takes the simple past.|H
Tomorrow at this time, I ___ in the train.|will be travelling|travel; am travelling; will have travelled|An action in progress at a time in the future: future continuous.|H
He usually ___ to work by bus.|goes|is going; went; has gone|'Usually' shows a habit: simple present.
We ___ dinner when the lights went out.|were having|have; are having; will have|An action in progress in the past: past continuous.|M
I ___ my lunch, so I am not hungry now.|have eaten|eat; will eat; am eating|A past action with a result now: present perfect.
She ___ for the bus for twenty minutes when it finally came.|had been waiting|has been waiting; was waited; is waiting|An action continuing up to a point in the past: past perfect continuous.|H
They will go out after they ___ their homework.|finish|will finish; finished; are finishing|After 'after', 'when' or 'before', the present is used for the future.|H
By next year, he ___ his studies.|will have completed|will complete; completes; has completed|An action completed before a time in the future: future perfect.|H
`;

const VOICE = `
Change into the passive voice: "The farmer grows rice."|Rice is grown by the farmer.|Rice was grown by the farmer.; Rice is grew by the farmer.; Rice has grown by the farmer.|Simple present passive: is/are + past participle.
Change into the passive voice: "The police caught the thief."|The thief was caught by the police.|The thief is caught by the police.; The thief was catched by the police.; The thief has caught by the police.|Simple past passive: was/were + past participle.
Change into the passive voice: "She will sing a song."|A song will be sung by her.|A song will sung by her.; A song would be sung by her.; A song will be sang by her.|Future passive: will be + past participle.|M
Change into the passive voice: "They have painted the house."|The house has been painted by them.|The house is painted by them.; The house had painted by them.; The house has painted by them.|Present perfect passive: has/have been + past participle.|M
Change into the active voice: "The cake was baked by Meena."|Meena baked the cake.|Meena bakes the cake.; Meena has baked the cake.; The cake baked Meena.|Simple past active: subject + past tense verb.
Change into the passive voice: "Who wrote this poem?"|By whom was this poem written?|Who was written this poem?; By whom this poem was written?; Who has written this poem by?|'Who' becomes 'By whom' in the passive.|H
Change into the passive voice: "She writes a letter."|A letter is written by her.|A letter was written by her.; A letter is wrote by her.; A letter has been written by her.|Simple present passive: is/are + past participle.
Change into the passive voice: "They are building a bridge."|A bridge is being built by them.|A bridge is built by them.; A bridge was being built by them.; A bridge has been built by them.|Present continuous passive: is being + past participle.|M
Change into the passive voice: "Ravi broke the window."|The window was broken by Ravi.|The window is broken by Ravi.; The window was broke by Ravi.; The window had broken by Ravi.|Simple past passive: was/were + past participle.
Change into the passive voice: "The police have caught the thief."|The thief has been caught by the police.|The thief was caught by the police.; The thief is caught by the police.; The thief have been caught by the police.|Present perfect passive: has/have been + past participle.|M
Change into the passive voice: "Who wrote this book?"|By whom was this book written?|Who was this book written?; By whom this book was written?; By whom is this book written?|'Who' becomes 'By whom', and the question order is kept.|H
Change into the passive voice: "Open the door."|Let the door be opened.|The door is opened.; Let the door opened.; The door be open.|An order becomes 'Let … be + past participle'.|H
Change into the passive voice: "The cat killed the rat."|The rat was killed by the cat.|The rat is killed by the cat.; The rat killed by the cat.; The cat was killed by the rat.|Simple past passive.
Change into the passive voice: "Mother will cook dinner."|Dinner will be cooked by Mother.|Dinner will cooked by Mother.; Dinner would be cooked by Mother.; Dinner is cooked by Mother.|Future passive: will be + past participle.
Change into the passive voice: "The teacher was teaching the students."|The students were being taught by the teacher.|The students were taught by the teacher.; The students was being taught by the teacher.; The students are being taught by the teacher.|Past continuous passive: was/were being + past participle.|M
Change into the passive voice: "He had completed the work."|The work had been completed by him.|The work has been completed by him.; The work was completed by him.; The work had completed by him.|Past perfect passive: had been + past participle.|M
Change into the passive voice: "People speak English all over the world."|English is spoken all over the world.|English was spoken all over the world.; English is speaking all over the world.; English spoke all over the world.|When the doer is 'people', it is usually left out.|M
Change into the passive voice: "Did she sing a song?"|Was a song sung by her?|Did a song sung by her?; Was a song sang by her?; Is a song sung by her?|A 'did' question becomes 'Was/Were … + past participle?'|H
Change into the active voice: "The poem was recited by Meena."|Meena recited the poem.|Meena recites the poem.; Meena has recited the poem.; The poem recited Meena.|The doer 'Meena' becomes the subject; the tense stays simple past.
Change into the active voice: "The match was won by India."|India won the match.|India wins the match.; India has won the match.; The match won India.|Simple past in the active.
Change into the active voice: "A song is being sung by the children."|The children are singing a song.|The children sing a song.; The children were singing a song.; The children have sung a song.|Present continuous in the active.|M
Change into the active voice: "The letters will be posted by me."|I will post the letters.|I would post the letters.; I post the letters.; I have posted the letters.|Simple future in the active.
Change into the passive voice: "Can you lift this box?"|Can this box be lifted by you?|Can this box lifted by you?; Could this box be lifted by you?; Can this box be lift by you?|Modal passive: can + be + past participle.|M
Change into the passive voice: "The farmers grow rice."|Rice is grown by the farmers.|Rice was grown by the farmers.; Rice is grew by the farmers.; Rice grown by the farmers.|Simple present passive.
Change into the passive voice: "Somebody has stolen my bicycle."|My bicycle has been stolen.|My bicycle is stolen.; My bicycle had been stolen.; My bicycle has stolen.|An unknown doer ('somebody') is left out.|M
`;

const SPEECH = `
The teacher said, "The Earth goes round the Sun."|The teacher said that the Earth goes round the Sun.|The teacher said that the Earth went round the Sun.; The teacher said that the Earth had gone round the Sun.; The teacher told that the Earth goes round the Sun.|A universal truth keeps the present tense.|M
He said to me, "Where do you live?"|He asked me where I lived.|He asked me where do you live.; He said me where I live.; He asked me that where I lived.|A question becomes a statement after 'asked'.|M
Mother said to Ravi, "Close the door."|Mother told Ravi to close the door.|Mother said Ravi to close the door.; Mother told Ravi that close the door.; Mother asked Ravi closed the door.|A command uses 'told' + 'to' + verb.
She said, "I am reading a book."|She said that she was reading a book.|She said that she is reading a book.; She said that I was reading a book.; She said that she had read a book.|'Am reading' becomes 'was reading'.
He said, "I am busy."|He said that he was busy.|He said that I am busy.; He said that he is busy.; He said that he has been busy.|After 'said', 'am' becomes 'was' and 'I' becomes 'he'.
She said to me, "I will help you."|She told me that she would help me.|She told me that I will help you.; She said me that she would help me.; She told me that she will help you.|'Said to' becomes 'told'; 'will' becomes 'would'.|M
Ravi said, "I have finished my work."|Ravi said that he had finished his work.|Ravi said that he has finished his work.; Ravi said that I had finished my work.; Ravi said that he finished my work.|'Have finished' becomes 'had finished'.|M
The teacher said, "The earth is round."|The teacher said that the earth is round.|The teacher said that the earth had been round.; The teacher told that the earth is round.; The teacher said that the earth will be round.|A universal truth keeps the present tense.|M
He said to me, "Where do you live?"|He asked me where I lived.|He asked me where do I live.; He asked me where did I live.; He said me where I lived.|A reported question takes statement word order.|M
She said to him, "Please open the window."|She requested him to open the window.|She requested him that open the window.; She ordered him to opening the window.; She said him please open the window.|'Please' becomes 'requested … to'.|M
Mother said to me, "Do not play in the sun."|Mother told me not to play in the sun.|Mother told me to not playing in the sun.; Mother told me do not play in the sun.; Mother said me not to play in the sun.|A negative order becomes 'told … not to'.|M
He said, "I went to Delhi yesterday."|He said that he had gone to Delhi the previous day.|He said that he went to Delhi yesterday.; He said that he has gone to Delhi the previous day.; He said that I had gone to Delhi the previous day.|Simple past becomes past perfect; 'yesterday' becomes 'the previous day'.|H
She said to me, "Are you coming?"|She asked me if I was coming.|She asked me am I coming.; She asked me if was I coming.; She said to me that I was coming.|A yes/no question is reported with 'if' or 'whether'.|M
The boy said, "I can swim."|The boy said that he could swim.|The boy said that I could swim.; The boy said that he could swum.; The boy told that he could swim.|'Can' becomes 'could'.
"What a lovely day!" said Anu.|Anu exclaimed that it was a lovely day.|Anu said what a lovely day it is.; Anu exclaimed that what a lovely day.; Anu asked if it was a lovely day.|An exclamation is reported with 'exclaimed that'.|H
He said, "I am reading a book."|He said that he was reading a book.|He said that he is reading a book.; He said that I was reading a book.; He said that he had read a book.|'Am reading' becomes 'was reading'.
She said, "I will come tomorrow."|She said that she would come the next day.|She said that she will come tomorrow.; She said that she would come yesterday.; She said that I would come the next day.|'Will' becomes 'would'; 'tomorrow' becomes 'the next day'.|M
He said to his friend, "Let us go for a walk."|He suggested to his friend that they should go for a walk.|He told his friend let us go for a walk.; He ordered his friend to go for a walk.; He asked his friend that let us go for a walk.|'Let us' is reported as a suggestion.|H
The coach said to the players, "Run faster."|The coach ordered the players to run faster.|The coach ordered the players run faster.; The coach said the players to run faster.; The coach ordered that the players ran faster.|An order is reported with 'ordered … to'.|M
I said to him, "Why are you late?"|I asked him why he was late.|I asked him why was he late.; I asked him why he is late.; I said him why he was late.|A reported question takes statement word order and a past tense.|M
`;

const COND = `
If it rains, we ___ at home.|will stay|would stay; stayed; had stayed|First conditional: if + present, will + verb.
If I ___ a bird, I would fly in the sky.|were|am; will be; had been|An imaginary situation in the present takes 'were'.|M
If you had worked hard, you ___ passed.|would have|will have; would; had|Third conditional: if + past perfect, would have + past participle.|H
If you heat ice, it ___.|melts|melted; would have melted; had melted|For facts, if + present, present.
Unless you hurry, you ___ the train.|will miss|would miss; missed; had missed|'Unless' means 'if not' and takes the first-conditional pattern.|M
If she ___ the bus, she would have reached on time.|had caught|caught; has caught; would catch|Third conditional: if + past perfect.|H
I would buy a car if I ___ enough money.|had|have; will have; had had|Second conditional: if + past, would + verb.|M
If he comes, I ___ him the news.|will give|would give; gave; had given|First conditional.
Had I known the truth, I ___ him.|would have helped|will help; would help; had helped|'Had I known' = 'If I had known' (third conditional).|H
If I were you, I ___ apologise.|would|will; shall; had|Advice with 'If I were you' takes 'would'.|M
`;

const CLAUSE = `
In "I know that he is honest", the part "that he is honest" is|a noun clause|an adjective clause; an adverb clause; a phrase|It is the object of 'know', so it works as a noun.|M
In "This is the house where I was born", the part "where I was born" is|an adjective clause|a noun clause; an adverb clause; a phrase|It describes the noun 'house'.|M
In "We went out when the rain stopped", the part "when the rain stopped" is|an adverb clause|a noun clause; an adjective clause; a phrase|It tells when we went out.|M
In "He sat under the tree", the part "under the tree" is|a phrase|a clause; a sentence; a noun clause|It has no subject and verb of its own.
In "The man who helped me is a doctor", the part "who helped me" is|an adjective clause|an adverb clause; a noun clause; a phrase|It describes 'the man'.|M
In "She stayed at home because she was ill", the part "because she was ill" is|an adverb clause|a noun clause; an adjective clause; a phrase|It gives the reason.|M
In "What he said is true", the part "What he said" is|a noun clause|an adjective clause; an adverb clause; a phrase|It is the subject of the sentence.|H
In "The boy with a red cap is my brother", the part "with a red cap" is|a phrase|a noun clause; an adverb clause; a sentence|It has no subject and verb of its own.
In "I will wait until you return", the part "until you return" is|an adverb clause|a noun clause; an adjective clause; a phrase|It tells how long.|M
Which of these is a clause?|when the bell rang|in the morning; at the gate; on the table|A clause has a subject ('the bell') and a verb ('rang').
Which of these is a phrase?|in the morning|when the sun rose; because it rained; that he came|A phrase has no subject-verb pair.
`;

// four sentences P, Q, R, S | correct order | wrong; wrong; wrong
const JUMBLE = `
P: He packed his bag the night before. Q: Ravi was going on a school trip. R: In the morning he reached school early. S: The bus left for the hills at seven.|Q P R S|P Q R S; Q R P S; R Q S P
P: Then she added sugar and milk. Q: Asha wanted to make tea. R: First she boiled some water. S: Finally she poured the tea into cups.|Q R P S|R Q P S; Q P R S; S R P Q
P: The seed was planted in the soil. Q: Soon a tiny shoot came out. R: It was watered every day. S: Months later it had grown into a big plant.|P R Q S|P Q R S; R P Q S; P R S Q
P: He called the fire brigade at once. Q: Mohan saw smoke coming from a house. R: The firemen put out the fire. S: Luckily, nobody was hurt.|Q P R S|P Q R S; Q R P S; Q P S R
P: The train started on time. Q: Meera reached the railway station. R: She boarded the train. S: She bought a ticket at the counter.|Q S R P|Q R S P; S Q R P; Q S P R
P: They pitched their tents near a stream. Q: The scouts set out for the camp early. R: At night they sat around a campfire. S: After a long walk they reached the forest.|Q S P R|Q P S R; S Q P R; Q S R P
P: The doctor examined him. Q: Raju had a high fever. R: He was taken to a clinic. S: The doctor gave him medicine and asked him to rest.|Q R P S|Q P R S; R Q P S; Q R S P
P: Finally they reached the top. Q: The climbers started at dawn. R: The path became steep and rocky. S: They rested for a while halfway.|Q R S P|Q S R P; R Q S P; Q R P S
`;

const TAG = `
He hardly ever comes late, ___?|does he|doesn't he; is he; did he|'Hardly' makes the statement negative, so the tag is positive.|H
Everybody enjoyed the party, ___?|didn't they|didn't he; did they; wasn't it|'Everybody' takes 'they' in the tag.|M
There is a bank near here, ___?|isn't there|isn't it; is there; doesn't it|A sentence beginning with 'There is' takes 'isn't there'.|M
She has finished her work, ___?|hasn't she|didn't she; has she; isn't she|The helping verb 'has' is repeated in the negative.
Open the window, ___?|will you|do you; don't you; shall we|A request or order takes 'will you'.|M
You had better go now, ___?|hadn't you|didn't you; hadn't we; wouldn't you|'Had better' takes 'hadn't' in the tag.|H
Few people know this, ___?|do they|don't they; does it; doesn't it|'Few' is negative in meaning, so the tag is positive.|H
`;

const ERROR = `
He has been living here since 2015.|He is living here since 2015.; He has been living here from 2015.; He lives here since 2015.|An action from a point in the past up to now takes the present perfect continuous with 'since'.|M
I look forward to meeting you.|I look forward to meet you.; I look forward for meeting you.; I am looking forward to meet you.|'Look forward to' is followed by the -ing form.|M
She is one of the best singers in India.|She is one of the best singer in India.; She is one of the better singers in India.; She is one of best singers in India.|'One of the' + superlative + plural noun.
The furniture in this room is new.|The furnitures in this room are new.; The furniture in this room are new.; The furnitures in this room is new.|'Furniture' is uncountable and singular.
He did not come, nor did he write.|He did not come, nor he wrote.; He did not come, neither he wrote.; He did not come, nor did he wrote.|After 'nor', the helping verb comes before the subject.|H
Hardly had I left when it began to rain.|Hardly I had left when it began to rain.; Hardly had I left than it began to rain.; Hardly had I left when it begins to rain.|After an opening 'hardly', the helping verb comes before the subject, and 'hardly' pairs with 'when'.|H
Unless you work hard, you will not pass.|Unless you do not work hard, you will not pass.; Unless you will work hard, you will not pass.; Unless you work hard, you will pass not.|'Unless' already means 'if not'.|M
The cattle are grazing in the field.|The cattles are grazing in the field.; The cattle is grazing in the field.; The cattles is grazing in the field.|'Cattle' has no -s form and is plural.
He is senior to me.|He is senior than me.; He is more senior than me.; He is senior from me.|'Senior' takes 'to', not 'than'.
I saw him yesterday.|I have seen him yesterday.; I had seen him yesterday.; I see him yesterday.|With 'yesterday', use the simple past.
She is taller than any other girl in the class.|She is taller than any girl in the class.; She is tallest than any other girl in the class.; She is more taller than any other girl in the class.|When comparing within the same group, 'than any other' is used.|H
The scenery of Kashmir is beautiful.|The sceneries of Kashmir are beautiful.; The scenery of Kashmir are beautiful.; The sceneries of Kashmir is beautiful.|'Scenery' is uncountable.|M
He prefers coffee to tea.|He prefers coffee than tea.; He prefer coffee to tea.; He is preferring coffee than tea.|'Prefer … to', not 'than'.
Let him and me go.|Let he and I go.; Let him and I go.; Let he and me go.|After 'let', use the object forms 'him' and 'me'.|H
The boy who won the prize is my cousin.|The boy which won the prize is my cousin.; The boy whom won the prize is my cousin.; The boy who won the prize are my cousin.|'Who' is used for people as the subject of the clause.
She has a great deal of patience.|She has a great deal of patiences.; She has a great many patience.; She have a great deal of patience.|'Patience' is uncountable; 'a great deal of' goes with uncountable nouns.|M
No sooner had he arrived than the meeting began.|No sooner had he arrived when the meeting began.; No sooner he had arrived than the meeting began.; No sooner did he arrived than the meeting began.|'No sooner' pairs with 'than', and the helping verb comes before the subject.|H
I am used to working late.|I am used to work late.; I used to working late.; I am use to working late.|'Be used to' is followed by the -ing form.|H
Will you please lend me your pen?|Will you please borrow me your pen?; Will you please lend me you pen?; Will you please lending me your pen?|We lend to others; we borrow from them.
The police have arrested the thief.|The police has arrested the thief.; The police have arrest the thief.; The police is arrested the thief.|'Police' takes a plural verb.|M
`;

const CONFUSE = `
The medicine had a good ___ on him.|effect|affect; affection; effort|'Effect' (noun) is a result; 'affect' is usually a verb.|M
Smoking can ___ your health.|affect|effect; effort; afford|'Affect' (verb) means to influence.|M
Please ___ my apology.|accept|except; expect; access|'Accept' means to take or agree to.
Everyone came ___ Ravi.|except|accept; expect; excess|'Except' means leaving out.
The ___ of the school addressed the students.|principal|principle; principled; principality|The 'principal' is the head of a school.|M
Honesty is a good ___.|principle|principal; principally; prince|A 'principle' is a rule of conduct.|M
Please keep ___; the baby is sleeping.|quiet|quite; quit; quits|'Quiet' means silent.
The film was ___ good.|quite|quiet; quit; quits|'Quite' means fairly or very.
She bought new ___ for the office.|stationery|stationary; stationer; station|'Stationery' means paper, pens and similar items.|H
The car was ___ at the red light.|stationary|stationery; stationer; stational|'Stationary' means not moving.|H
Please ___ me how to solve this sum.|teach|learn; learnt; learning|We 'teach' others; we 'learn' ourselves.
He is the ___ to the throne.|heir|air; hair; here|An 'heir' inherits a title or property.|M
In the ___, people used candles for light.|past|passed; pass; paste|'Past' means the time before now.
She ___ the examination with good marks.|passed|past; pass; paste|'Passed' is the past tense of 'pass'.
I need your ___ on this matter.|advice|advise; advices; advised|'Advice' is the noun; 'advise' is the verb.|M
I ___ you to see a doctor.|advise|advice; advices; advising|'Advise' is the verb.|M
He has ___ his pen; he cannot find it.|lost|loose; lose; loss|'Lost' is the past participle of 'lose'.
These trousers are too ___ for me.|loose|lose; lost; loss|'Loose' means not tight.
The company made a huge ___ this year.|loss|lose; loose; lost|'Loss' is the noun.
`;

const ADJ = `
Of the two brothers, Raj is the ___.|taller|tallest; more tall; most tall|When comparing two, the comparative is used with 'the'.|H
This is the ___ news I have heard all week.|worst|worse; baddest; most bad|bad – worse – worst.
He is ___ than his sister.|older|elder; eldest; oldest|'Elder' is not used with 'than'.|H
Which is the ___ of the two routes?|shorter|shortest; more short; most short|Comparing two routes takes the comparative.|M
She is ___ intelligent than her friend.|more|most; very; too|Long adjectives form the comparative with 'more'.
This is the ___ book I have ever read. (interesting)|most interesting|more interesting; interestingest; much interesting|Long adjectives form the superlative with 'most'.
`;

const dOf = (x, def = E) => (x === 'M' ? M : x === 'H' ? H : def);

export function englishVIII(r) {
  const out = [];
  const push = (k, d, prompt, correct, wrong, why, fact) => out.push(q(r, { k, d, prompt, correct, wrong, why, fact }));
  for (const [w, s, x, mean, d] of rows(SYN)) push('syn', dOf(d), `Choose the word nearest in meaning to '${w.toUpperCase()}'.`, s, wrongs(x), `'${w}' means ${mean}; '${s}' has the same meaning.`, w);
  for (const [w, a, x, mean, d] of rows(ANT)) push('ant', dOf(d), `Choose the word most nearly opposite in meaning to '${w.toUpperCase()}'.`, a, wrongs(x), `'${w}' means ${mean}; its opposite is '${a}'.`, w);
  for (const [w, x, d] of rows(SPELL)) push('spell', dOf(d), 'Choose the correctly spelt word.', w, wrongs(x), `The correct spelling is '${w}'.`, w);
  for (const [s, p, x, d] of rows(NUMBER)) push('number', dOf(d), `What is the plural of '${s}'?`, p, wrongs(x), `The plural of '${s}' is '${p}'.`, s);
  for (const [s, p, x] of rows(NUMBER_S)) push('number', M, `Change the number of the sentence: "${s}"`, p, wrongs(x), `Every noun, pronoun and verb changes: '${p}'`);
  for (const [m, f, x, d] of rows(GENDER)) push('gender', dOf(d), `What is the feminine of '${m}'?`, f, wrongs(x), `The feminine of '${m}' is '${f}'.`, m);
  for (const [s, f, x] of rows(GENDER_S)) push('gender', M, `Change the gender of the sentence: "${s}"`, f, wrongs(x), `Every masculine word and pronoun changes: '${f}'`);
  for (const [def, w, x, d] of rows(WORD)) push('word', dOf(d), `Choose the one word for: ${def}.`, w, wrongs(x), `'${w[0].toUpperCase()}${w.slice(1)}' means ${def}.`, w);
  for (const [i, m, x, d] of rows(IDIOM)) push('idiom', dOf(d, M), `Choose the meaning of the idiom '${i}'.`, m, wrongs(x), `'${i}' means ${m}.`, i);
  for (const [s, c, x, why, d] of rows(PREP)) push('prep', dOf(d), `Fill in the blank with the correct preposition: ${s}`, c, wrongs(x), why);
  for (const [s, c, x, why, d] of rows(DET)) push('det', dOf(d), `Fill in the blank with the correct determiner: ${s}`, c, wrongs(x), why);
  for (const [s, c, x, why, d] of rows(SVA)) push('sva', dOf(d), `Choose the verb that agrees with the subject: ${s}`, c, wrongs(x), why);
  for (const [s, c, x, why, d] of rows(TENSE)) push('tense', dOf(d), `Fill in the blank with the correct tense: ${s}`, c, wrongs(x), why);
  for (const [s, c, x, why, d] of rows(VOICE)) push('voice', dOf(d), s, c, wrongs(x), why);
  for (const [s, c, x, why, d] of rows(SPEECH)) push('speech', dOf(d), `Choose the correct reported (indirect) speech: ${s}`, c, wrongs(x), why);
  for (const [s, c, x, why, d] of rows(COND)) push('cond', dOf(d), `Fill in the blank: ${s}`, c, wrongs(x), why);
  for (const [s, c, x, why, d] of rows(CLAUSE)) push('clause', dOf(d), s, c, wrongs(x), why);
  for (const [s, c, x] of rows(JUMBLE)) push('jumble', M, `Arrange the sentences in the correct order. ${s}`, c, wrongs(x), `The order ${c} gives a story that makes sense from beginning to end.`);
  for (const [s, c, x, why, d] of rows(TAG)) push('tag', dOf(d, M), `Choose the correct question tag: ${s}`, c, wrongs(x), why);
  for (const [c, x, why, d] of rows(ERROR)) push('error', dOf(d, M), 'Choose the grammatically correct sentence.', c, wrongs(x), why);
  for (const [s, c, x, why, d] of rows(CONFUSE)) push('confuse', dOf(d), `Choose the correct word: ${s}`, c, wrongs(x), why);
  for (const [s, c, x, why, d] of rows(ADJ)) push('adj', dOf(d), `Fill in the blank with the correct form of the adjective: ${s}`, c, wrongs(x), why);
  return out;
}
