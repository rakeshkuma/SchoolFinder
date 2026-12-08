// English, Class V standard: RMS CET Class VI (English section, English only) and AISSEE Class VI (language section
// in English). Original questions; wrong options are written by hand so that only one option is right.
// EN_V maps each kind to [RMS CET chapter, AISSEE topic, topic label]; null = not in that exam's syllabus list.
import { E, H, M, q, rows, wrongs } from './lib.mjs';

export const EN_V = {
  syn: ['Synonyms', 'Synonyms'], ant: ['Antonyms', 'Antonyms'], spell: ['Spelling Check', 'Spelling'], plural: ['Singular/Plural', 'Number'],
  gender: ['Gender', 'Gender'], coll: ['Collective Nouns', 'Collective nouns'], word: ['Vocabulary', 'Vocabulary'],
  idiom: ['Idioms & Phrases', 'Idioms and phrases'], prep: ['Preposition', 'Prepositions'], art: ['Articles', 'Articles'],
  tense: ['Verbs and Tense', 'Tenses'], pt: ['Verbs and Tense', 'Tenses', 'Past tense forms'], noun: ['Noun and its kinds', 'Parts of speech'],
  pron: ['Kinds of Pronouns', 'Parts of speech'], adj: ['Adjective', 'Parts of speech'], adv: ['Adverb', 'Parts of speech'],
  conj: ['Conjunction', 'Parts of speech'], rhyme: ['Rhyming Words', 'Rhyming words'], confuse: ['Confusion Words', 'Confusing words'],
  tag: ['Question Tags', 'Question tags'], stype: ['Sentences', 'Types of sentences'], order: ['Ordering of words', 'Word order'],
  error: ['Error Correction', null],
};

// word | synonym | wrong; wrong; wrong | meaning
const SYN = `
brave|courageous|cowardly; timid; fearful|showing no fear
end|finish|begin; start; open|to bring to a close
kind|gentle|cruel; harsh; rude|caring towards others
fast|rapid|slow; dull; lazy|moving quickly
large|big|small; tiny; little|great in size
ill|sick|healthy; well; fit|not well
wealth|riches|poverty; need; want|a large amount of money
weep|cry|laugh; smile; giggle|to shed tears
fix|mend|break; damage; spoil|to repair
centre|middle|edge; corner; side|the point in the middle
hard|difficult|easy; simple; light|not easy to do
fault|defect|merit; strength; virtue|something wrong
enemy|foe|friend; ally; partner|an opponent
odd|strange|usual; normal; common|unusual
pupil|student|teacher; headmaster; principal|a learner in a school
dwell|live|leave; wander; roam|to stay in a place|M
begin|start|finish; stop; end|to make a start
quick|fast|slow; lazy; late|moving at speed
glad|happy|sad; angry; tired|pleased
shut|close|open; break; lift|to stop something being open
help|assist|harm; stop; block|to give support
shout|yell|whisper; mutter; hum|to call out loudly
smart|clever|foolish; slow; dull|quick to learn and understand
afraid|scared|brave; calm; bold|full of fear
angry|cross|cheerful; calm; gentle|annoyed
little|small|huge; giant; tall|not big
rich|wealthy|poor; needy; humble|having a lot of money
mistake|error|truth; success; answer|something done wrongly
silent|quiet|noisy; loud; busy|making no sound
choose|select|reject; refuse; drop|to pick out
journey|trip|halt; rest; stay|travelling from one place to another
strong|powerful|weak; feeble; frail|having great strength
gather|collect|scatter; spread; throw|to bring together
neat|tidy|messy; dirty; untidy|clean and in order
famous|well-known|unknown; ordinary; hidden|known to many people
huge|enormous|tiny; slim; short|very big
reply|answer|question; ask; enquire|to respond
correct|right|wrong; false; faulty|without mistakes
easy|simple|hard; difficult; tough|not difficult
weep|cry|laugh; smile; grin|to shed tears
precious|valuable|cheap; worthless; common|of great worth|M
sufficient|enough|scarce; short; little|as much as is needed|M
annual|yearly|daily; weekly; monthly|happening once a year|M
foe|enemy|friend; ally; partner|an opponent|M
odour|smell|taste; sound; touch|a smell, often unpleasant|M
labour|work|rest; play; sleep|hard work|M
mend|repair|break; tear; spoil|to put right something broken
timid|shy|bold; brave; daring|easily frightened|M
fortunate|lucky|unlucky; poor; sad|having good luck|M
humble|modest|proud; arrogant; rude|not proud|M
vast|wide|narrow; small; tiny|very large in area|M
frequently|often|rarely; seldom; never|many times|M
merry|cheerful|gloomy; dull; sad|happy and lively|M
polite|courteous|rude; harsh; proud|having good manners|M
vanish|disappear|appear; arrive; return|to go out of sight suddenly|M
brief|short|long; lengthy; slow|lasting only a short time|M
stubborn|obstinate|flexible; obedient; gentle|refusing to change one's mind|H
damp|wet|dry; hot; sunny|slightly wet|M
tired|weary|fresh; lively; eager|needing rest|M
courage|bravery|fear; cowardice; doubt|the ability to face danger
wish|desire|dislike; fear; hate|a strong want
mute|silent|talkative; noisy; loud|not speaking|H
`;

// word | antonym | wrong; wrong; wrong | meaning of the word
const ANT = `
arrive|depart|reach; come; land|to reach a place
cheap|costly|low; inexpensive; poor|low in price
early|late|soon; first; quick|before the usual time
float|sink|swim; drift; sail|to stay on the surface of water
asleep|awake|tired; dreaming; resting|sleeping
whisper|shout|murmur; mumble; hum|to speak very softly
inside|outside|within; indoors; inner|in the inner part
tight|loose|firm; fixed; narrow|closely fitted
accept|refuse|take; receive; agree|to agree to take
borrow|lend|take; keep; owe|to take something to give back later
victory|defeat|win; success; triumph|winning
cruel|kind|harsh; rough; mean|causing pain to others
remember|forget|recall; recollect; remind|to keep in mind
wise|foolish|clever; smart; learned|having good sense
hero|villain|champion; leader; winner|a brave person who is admired
arrive|depart|reach; come; land|to reach a place
victory|defeat|win; success; triumph|winning
expand|contract|enlarge; grow; widen|to become bigger|M
accept|reject|take; receive; welcome|to take something offered
float|sink|swim; drift; sail|to stay on the surface of water
cruel|kind|harsh; mean; rough|causing pain to others
entrance|exit|door; gate; entry|the way in
fresh|stale|new; clean; cool|newly made
maximum|minimum|most; highest; greatest|the largest amount|M
present|absent|here; ready; near|being in a place
interior|exterior|inner; inside; middle|the inside part|H
loss|profit|harm; damage; waste|money or something lost
increase|decrease|raise; grow; add|to become more
borrow|lend|take; keep; owe|to take something to give back later|M
wise|foolish|clever; smart; learned|having good sense
dark|bright|dim; dull; gloomy|without light
remember|forget|recall; recollect; remind|to keep in mind
asleep|awake|tired; drowsy; sleepy|sleeping
hope|despair|wish; dream; trust|a feeling that something good will happen|M
deep|shallow|low; hollow; wide|going far down|M
cheap|costly|low-priced; inexpensive; affordable|low in price
smooth|rough|even; flat; soft|having an even surface
lazy|active|idle; slow; dull|not willing to work
punish|reward|scold; blame; fine|to make someone suffer for a wrong
truth|lie|fact; reality; honesty|what is true
public|private|open; common; general|for everyone|M
import|export|bring; buy; carry|to bring goods into a country|M
brave|cowardly|bold; daring; fearless|ready to face danger
early|late|soon; first; prompt|before the usual time
junior|senior|younger; minor; smaller|younger or lower in rank|M
visible|invisible|clear; seen; plain|that can be seen|M
guilty|innocent|wrong; blamed; criminal|having done wrong|M
superior|inferior|higher; better; upper|higher in quality or rank|M
tame|wild|gentle; mild; pet|not wild; used to people
natural|artificial|real; pure; genuine|made by nature|M
encourage|discourage|support; cheer; inspire|to give hope and support|M
safe|dangerous|secure; protected; sound|free from harm
thick|thin|fat; wide; dense|wide from one side to the other
ascend|descend|climb; rise; mount|to go up|H
majority|minority|most; mass; bulk|the greater number|M
optimist|pessimist|believer; dreamer; hopeful|one who expects good things|H
inside|outside|within; inner; indoors|in the inner part
friend|enemy|pal; mate; companion|a person one likes and trusts
give|take|offer; grant; hand|to hand over
strong|weak|mighty; sturdy; tough|having great strength
`;

// correct spelling | wrong; wrong; wrong
const SPELL = `
beautiful|beautifull; beutiful; beautifal
February|Febuary; Februery; Febraury
necessary|neccessary; necesary; neccesary|M
receive|recieve; receeve; resieve|M
separate|seperate; separete; saparate|M
tomorrow|tommorow; tomorow; tommorrow
believe|beleive; belive; beleeve
friend|freind; frend; friendd
Wednesday|Wensday; Wednesdey; Wedensday
library|libary; libarary; liberary
knowledge|knowlege; knowladge; nowledge|M
calendar|calender; calandar; callendar|M
neighbour|nieghbour; neighbuor; naighbour|M
government|goverment; governmant; govenment|M
environment|enviroment; envirnoment; environmant|M
restaurant|restaurent; resturant; restarant|H
address|adress; addres; adresss
village|vilage; villege; villag
answer|anser; answar; ansewr
guard|gaurd; gard; guarrd
science|sceince; scince; sciense
because|becuase; becouse; becaus
different|diffrent; differant; diferent
straight|stright; straigt; streight|M
breakfast|brekfast; breakfest; breackfast
mischief|mischeif; mischif; mistchief|M
occasion|ocassion; occassion; ocasion|H
vegetable|vegitable; vegetabel; vejetable
temperature|temprature; tempreture; temperatur|M
foreign|foriegn; forein; foreighn|M
`;

// singular | plural | wrong; wrong; wrong
const PLURAL = `
calf|calves|calfs; calfes; calve
loaf|loaves|loafs; loafes; loave
potato|potatoes|potatos; potatoies; potatoe
goose|geese|gooses; geeses; goosees
ox|oxen|oxes; oxs; oxens
child|children|childs; childrens; childes
mouse|mice|mouses; mices; meese
tooth|teeth|tooths; teeths; toothes
foot|feet|foots; feets; footes
leaf|leaves|leafs; leafes; leavs
knife|knives|knifes; knifs; knivs
man|men|mans; mens; manes
ox|oxen|oxes; oxs; oxens|M
sheep|sheep|sheeps; sheepes; shoop|M
deer|deer|deers; deeres; dears|M
potato|potatoes|potatos; potatoe; potatoess
hero|heroes|heros; heroies; heroess
city|cities|citys; cityes; citis
baby|babies|babys; babyes; babis
box|boxes|boxs; boxies; boxen
bus|buses|buss; busies; bus's
wife|wives|wifes; wifs; wivs
woman|women|womans; womens; womanes
goose|geese|gooses; geeses; goosen|M
loaf|loaves|loafs; loafes; loavs|M
thief|thieves|thiefs; thiefes; thievs|M
half|halves|halfs; halfes; halvs|M
tomato|tomatoes|tomatos; tomatoe; tomatoss
church|churches|churchs; churchies; churchen
key|keys|keies; kies; keyes
day|days|daies; dais; dayes
`;

// masculine | feminine | wrong; wrong; wrong
const GENDER = `
monk|nun|monkess; sister; nunness
uncle|aunt|uncless; niece; mother
bachelor|spinster|bachelress; widow; maid
husband|wife|husbandess; bride; widow
emperor|empress|emperess; queen; emperoress
king|queen|princess; duchess; empress
actor|actress|actoress; actrice; heroine
lion|lioness|lionet; lionse; tigress
nephew|niece|aunt; cousin; daughter
bridegroom|bride|bridess; groomess; maid
uncle|aunt|niece; sister; mother
monk|nun|monkess; priestess; maid|M
host|hostess|hosta; hostessa; landlady|M
fox|vixen|foxess; doe; ewe|H
peacock|peahen|peacockess; hen; duck
tiger|tigress|tigeress; lioness; tigerine
hero|heroine|heroess; heroina; actress
son|daughter|niece; sister; aunt
lord|lady|lordess; queen; duchess|M
headmaster|headmistress|headmasteress; mistress; headwoman|M
ram|ewe|doe; mare; hen|H
buck|doe|ewe; mare; vixen|H
cock|hen|duck; goose; peahen
emperor|empress|emperess; queen; princess|M
prince|princess|princes; queen; lady
waiter|waitress|waiteress; maid; hostess
poet|poetess|poetress; poeta; poetrix|M
`;

// of what | collective noun | wrong; wrong; wrong
const COLL = `
bees|swarm|herd; pack; school
cattle|herd|flock; pride; swarm
lions|pride|pack; herd; gang
wolves|pack|pride; flock; bunch
fish|school|herd; pride; flock|M
grapes|bunch|herd; pack; flock
sticks|bundle|herd; flock; pride
ships|fleet|crowd; herd; troop|M
players|team|crew; herd; pack
judges|bench|crew; team; herd|M
sailors|crew|bench; herd; gang|M
musicians|band|herd; flock; bench|M
people|crowd|herd; flock; school
keys|bunch|herd; fleet; pride
flowers|bouquet|fleet; herd; swarm|M
puppies|litter|pack; pride; herd|H
ants|colony|fleet; herd; pride|M
monkeys|troop|fleet; school; pride|H
mountains|range|bunch; heap; flock|M
`;

// description | word | wrong; wrong; wrong
const WORD = `
a person who writes books|author|reader; printer; seller
a place where money is kept and lent|bank|shop; office; mint
a person who flies an aeroplane|pilot|driver; sailor; guard
a person who repairs shoes|cobbler|tailor; barber; potter
a place where animals are kept for people to see|zoo|farm; stable; forest
a building where films are shown|cinema|museum; library; stadium
a doctor who treats teeth|dentist|surgeon; nurse; chemist
a person who writes poems|poet|painter; sculptor; dancer
a person who repairs shoes|cobbler|tailor; potter; carpenter
a person who makes things from wood|carpenter|blacksmith; cobbler; mason
a person who makes pots from clay|potter|weaver; cobbler; barber
a place where books are kept for reading|library|museum; laboratory; orchard
a place where bees are kept|apiary|aviary; aquarium; nursery|M
a place where birds are kept|aviary|apiary; stable; kennel|M
a place where horses are kept|stable|kennel; den; hive
a place where fruit trees are grown|orchard|nursery; forest; greenhouse
a doctor who treats animals|veterinarian|dentist; surgeon; physician|M
a doctor who treats teeth|dentist|surgeon; oculist; chemist
a person who flies an aeroplane|pilot|driver; sailor; jockey
a person who looks after a garden|gardener|farmer; grocer; miner
a person who travels into space|astronaut|pilot; sailor; jockey
a person who fits and repairs water pipes|plumber|electrician; mechanic; mason
a building where films are shown|cinema|museum; stadium; gallery
a book of words and their meanings in alphabetical order|dictionary|atlas; diary; calendar
a book of maps|atlas|dictionary; album; journal
a book in which one writes the events of each day|diary|atlas; dictionary; novel
a place where bread and cakes are baked|bakery|dairy; pantry; laundry
a period of ten years|decade|century; jubilee; millennium
a period of a hundred years|century|decade; millennium; jubilee
a person who collects stamps|philatelist|numismatist; botanist; geologist|H
a person who studies plants|botanist|zoologist; geologist; astronomer|M
a person who studies the stars and planets|astronomer|astrologer; geologist; botanist|M
a child whose parents are dead|orphan|widow; infant; minor|M
a word that means the same as another word|synonym|antonym; homonym; acronym|M
animals that eat only plants|herbivores|carnivores; omnivores; parasites
a person who delivers letters to homes|postman|milkman; doctor; driver
a person who sells medicines|chemist|grocer; tailor; cobbler
a person who cuts hair|barber|tailor; potter; weaver
a place where films or plays are watched on a stage|theatre|library; hospital; factory
`;

// idiom | meaning | wrong; wrong; wrong
const IDIOM = `
once in a blue moon|very rarely|every night; at midnight; when it is cloudy
a piece of cake|something very easy|a sweet dish; a small share; a difficult job
to keep an eye on|to watch carefully|to close one eye; to cry; to wink at
cold feet|nervousness before doing something|a winter illness; tired legs; frozen shoes
to turn over a new leaf|to change one's behaviour for the better|to read a new book; to plant a tree; to clean the garden
in hot water|in trouble|bathing; very happy; cooking
a piece of cake|very easy|very tasty; a small share; a sweet dish
once in a blue moon|very rarely|every night; on a full-moon night; very often
to let the cat out of the bag|to tell a secret|to free a pet; to make a mess; to go shopping
the apple of one's eye|a person who is very dear|a healthy fruit; a sharp sight; an eye disease
to turn over a new leaf|to change one's behaviour for the better|to read a new page; to plant a tree; to start a new book
to be all ears|to listen carefully|to have big ears; to hear nothing; to talk a lot
a white lie|a harmless lie told to be polite|a lie about colours; a very big lie; a true story
to break the ice|to start a conversation in an awkward situation|to make ice cubes; to fall on ice; to cool a drink
by heart|from memory|with love; by chance; with a kind heart
to cry over spilt milk|to regret something that cannot be undone|to waste milk; to cry loudly; to clean the floor
under the weather|feeling unwell|out in the rain; very happy; in a storm|M
to see eye to eye|to agree fully|to stare at someone; to be the same height; to fight|M
a bed of roses|an easy and comfortable situation|a flower garden; a soft bed; a difficult life|M
in hot water|in trouble|taking a bath; very angry; feeling warm
to keep one's fingers crossed|to hope for a good result|to keep quiet; to tell a lie; to feel cold
a feather in one's cap|an achievement to be proud of|a new hat; a bird's feather; a small mistake|M
to call it a day|to stop working for the day|to name a day; to fix a date; to work all night
to beat about the bush|to avoid coming to the point|to cut bushes; to search a garden; to run fast|M
the black sheep|a person who brings shame to the family|a lost sheep; a dark animal; a very kind person|M
to spill the beans|to reveal a secret|to drop food; to cook beans; to waste money
to smell a rat|to suspect that something is wrong|to find a rat; to clean a house; to feel hungry|M
cold feet|nervousness before doing something|a winter illness; wet shoes; a slow walk|H
over the moon|extremely happy|very far away; in space; sad and lonely
to throw in the towel|to give up|to dry one's hands; to start a fight; to clean up|M
to hit the books|to study hard|to throw books; to tear books; to sell books
`;

// sentence | correct | wrong; wrong; wrong | why
const PREP = `
The kite got stuck ___ the branches of the tree.|in|on; at; over|Something caught among branches is 'in' them.
Meena divided the sweets ___ her three friends.|among|between; with; into|'Among' is used for more than two.
The cat jumped ___ the wall into the garden.|over|under; in; at|To go from one side to the other above something is 'over'.
We will meet ___ the bus stop at five.|at|in; on; into|'At' is used for a point or place.
Grandfather was born ___ 1955.|in|on; at; by|'In' is used with years.
The train leaves ___ Monday morning.|on|in; at; by|'On' is used with days.
The children ran ___ the classroom when the bell rang.|out of|into; on; over|Leaving a room is 'out of'.
She poured milk ___ the glass.|into|onto; on; off|Movement to the inside of something is 'into'.
The book is ___ the table and the lamp is beside it.|on|in; into; at|Something resting on a surface is 'on' it.
The dog hid ___ the bed during the storm.|under|over; on; above|Below something is 'under' it.
Anil has been waiting ___ two hours.|for|since; from; by|'For' is used with a length of time.
Sita has lived in Patna ___ 2019.|since|for; from; by|'Since' is used with a point of time.
He is fond ___ music.|of|for; with; in|We say 'fond of' something.
Ravi is good ___ drawing.|at|on; for; with|We are good 'at' an activity.
The teacher was angry ___ the noisy boys.|with|on; to; for|We are angry 'with' a person.
The boy was afraid ___ the dog.|of|from; with; by|We are afraid 'of' something.
Divide the toffees ___ the four friends.|among|between; within; over|'Among' is used for more than two.
Share the sweets ___ the two sisters.|between|among; within; across|'Between' is used for two.
The sun rises ___ the east.|in|at; on; to|The sun rises 'in' the east.
He walked ___ the road to reach the shop on the other side.|across|along; above; under|'Across' means from one side to the other.
The cow jumped ___ the fence.|over|under; into; below|'Over' shows movement above something.
We go to school ___ bus.|by|in; with; from|We travel 'by' bus, train or car.
He is senior ___ me by two years.|to|than; from; over|Senior, junior, superior and inferior take 'to', not 'than'.|M
The letter was written ___ ink.|in|by; from; on|We write 'in' ink but 'with' a pen.|M
Please wait ___ me here.|for|to; at; on|We wait 'for' someone.
She is married ___ a doctor.|to|with; by; for|We are married 'to' someone.|M
The river flows ___ the bridge.|under|over; above; on|The water passes below the bridge.
He congratulated me ___ my success.|on|for; at; about|We congratulate someone 'on' something.|M
The glass is filled ___ water.|with|by; of; from|Something is filled 'with' something else.
Keep the milk ___ the fridge.|in|on; at; over|'In' shows a position inside something.
The dog sat ___ its master.|beside|besides; between; among|'Beside' means next to; 'besides' means in addition to.|M
The bird is sitting ___ the branch.|on|at; into; of|'On' shows a position on top of a surface.
The train leaves ___ 5 o'clock sharp.|at|in; on; since|'At' is used with a clock time.
My birthday is ___ 14 March.|on|in; at; since|'On' is used with dates and days.
He was born ___ 2015.|in|on; at; since|'In' is used with years, months and seasons.
She has been ill ___ Monday.|since|for; from; by|'Since' is used with a point of time.
I have lived here ___ five years.|for|since; from; at|'For' is used with a length of time.
`;

const ART = `
___ sun rises in the east.|The|A; An; no article|There is only one sun, so we use 'the'.
He is ___ honest man.|an|a; the; no article|'Honest' begins with a vowel sound (the 'h' is silent), so 'an'.
___ Ganga is a holy river.|The|A; An; no article|Names of rivers take 'the'.
He is ___ best student in the class.|the|a; an; no article|Superlatives such as 'best' take 'the'.
I have ___ one-rupee coin.|a|an; the; no article|'One' begins with a 'w' sound, so we use 'a'.|M
She is ___ European.|a|an; the; no article|'European' begins with a 'y' sound, so we use 'a'.|M
We waited for ___ hour.|an|a; the; no article|'Hour' begins with a vowel sound (the 'h' is silent).
___ Himalayas are in the north of India.|The|A; An; no article|Names of mountain ranges take 'the'.
He plays ___ football every evening.|no article|the; a; an|Names of games take no article.|M
She plays ___ piano beautifully.|the|a; an; no article|Musical instruments take 'the'.|M
___ Taj Mahal is in Agra.|The|A; An; no article|Names of famous buildings take 'the'.
Mumbai is on ___ west coast of India.|the|a; an; no article|Directions such as 'the west coast' take 'the'.
My uncle is ___ engineer.|an|a; the; no article|'Engineer' begins with a vowel sound, so 'an'.
`;

// sentence | correct | wrong; wrong; wrong | why
const TENSE = `
Look! The baby ___ on the bed.|is sleeping|sleeps; slept; sleep|'Look!' shows something happening now: present continuous.
We ___ to Shimla next summer.|will go|went; go; gone|'Next summer' is in the future.
The sun ___ in the east.|rises|rose; rise; is rose|A general truth takes the simple present.
Rahul ___ a letter when the lights went out.|was writing|writes; is writing; will write|An action going on in the past: past continuous.
My sister ___ her lunch already.|has eaten|eat; eats; eating|'Already' goes with the present perfect.
Last Sunday we ___ a film.|watched|watch; will watch; are watching|'Last Sunday' needs the simple past.
Birds ___ in the sky.|fly|flies; flying; flew|A plural subject takes the verb without -s in the simple present.
She ___ to school every day.|goes|go; going; gone|A habit in the simple present: he/she/it takes -s or -es.
They ___ football now.|are playing|play; plays; played|'Now' shows an action going on: present continuous.
I ___ my homework yesterday.|did|do; does; have done|'Yesterday' needs the simple past.
We ___ Delhi next week.|will visit|visited; have visited; visiting|'Next week' is in the future.
He ___ already eaten his lunch.|has|have; is; was|'Has eaten' (present perfect) goes with 'already' and 'he'.
The baby ___ when the bell rang.|was sleeping|is sleeping; sleeps; has slept|An action going on in the past when another happened: past continuous.|M
Look! The bus ___.|is coming|come; came; coming|'Look!' shows the action is happening now.
The earth ___ round the sun.|moves|moved; is move; moving|Facts that are always true use the simple present.
My father ___ in this bank since 2010.|has been working|is working; works; worked|An action that began in the past and is still going on, with 'since'.|H
Did you ___ the match?|watch|watched; watching; watches|After 'did', we use the base form of the verb.
They ___ the work before we arrived.|had finished|have finished; finish; will finish|The earlier of two past actions takes the past perfect.|H
Birds ___ in the sky.|fly|flies; flying; flew|A plural subject ('birds') takes the verb without -s in the simple present.
`;

// verb | past tense | wrong; wrong; wrong
const PT = `
bring|brought|bringed; brang; brung
fly|flew|flied; flown; flyed
sing|sang|singed; sung; songed
think|thought|thinked; thank; thunk
choose|chose|choosed; chosen; choosen
teach|taught|teached; tought; taughted
bring|brought|bringed; brang; brung
teach|taught|teached; tought; taughted
catch|caught|catched; cought; catchen
buy|bought|buyed; brought; boughten
write|wrote|writed; written; writ
swim|swam|swimmed; swum; swimed|M
fly|flew|flied; flown; flyed
think|thought|thinked; thank; thoughted
begin|began|begun; beginned; begain|M
choose|chose|choosed; chosen; chooses|M
freeze|froze|freezed; frozen; frize|M
sing|sang|sung; singed; sanged
draw|drew|drawed; drawn; drewed
`;

// prompt | correct | wrong; wrong; wrong | why | kind
const GRAMMAR = `
What kind of noun is 'honesty' in: "Honesty is the best policy."?|Abstract noun|Proper noun; Collective noun; Material noun|Honesty is a quality we cannot see or touch: an abstract noun.|noun
What kind of noun is 'Delhi' in: "Delhi is the capital of India."?|Proper noun|Common noun; Abstract noun; Collective noun|Delhi is the name of a particular place: a proper noun.|noun
What kind of noun is 'gold' in: "This ring is made of gold."?|Material noun|Abstract noun; Proper noun; Collective noun|Gold is a substance things are made of: a material noun.|noun
What kind of noun is 'army' in: "The army marched forward."?|Collective noun|Proper noun; Abstract noun; Material noun|An army is a group of soldiers taken as one: a collective noun.|noun
What kind of noun is 'childhood' in: "He spent his childhood in a village."?|Abstract noun|Common noun; Collective noun; Material noun|Childhood is a state or time of life, not a thing: an abstract noun.|noun
What kind of noun is 'river' in: "The river is full of water."?|Common noun|Proper noun; Abstract noun; Collective noun|'River' is a general name for any river: a common noun.|noun
This bag is not mine; it is ___.|hers|her; she; herself|'Hers' is a possessive pronoun that stands alone.|pron
He hurt ___ while playing.|himself|him; his; he|'Himself' is a reflexive pronoun: the action comes back to the doer.|pron
___ is knocking at the door?|Who|Whom; Whose; Which|'Who' asks about the person doing the action.|pron
The boy ___ won the race is my friend.|who|which; whom; whose|'Who' joins a clause about a person who does the action.|pron
This pen is ___; I bought it yesterday.|mine|my; me; I|'Mine' is a possessive pronoun that stands alone.|pron
We enjoyed ___ at the party.|ourselves|us; our; ourself|'Ourselves' is the reflexive pronoun for 'we'.|pron
This is the ___ building in our city. (tall)|tallest|taller; most tall; tall|We compare more than two buildings, so the superlative 'tallest'.|adj
This mango is ___ than that one. (sweet)|sweeter|sweetest; more sweeter; most sweet|We compare two mangoes, so the comparative 'sweeter'.|adj
Mount Everest is the ___ peak in the world. (high)|highest|higher; most high; high|Superlative: the peak higher than all others.|adj
My bag is ___ than yours. (heavy)|heavier|heavyer; more heavier; heaviest|Comparative of 'heavy': change y to i and add -er.|adj
She is the ___ girl in the class. (beautiful)|most beautiful|beautifullest; more beautiful; beautifuler|Long adjectives form the superlative with 'most'.|adj
What is the comparative degree of 'bad'?|worse|badder; worst; more bad|bad – worse – worst.|adj
Which word is an adjective in: "The tall boy ran quickly."?|tall|boy; ran; quickly|'Tall' describes the boy, so it is an adjective.|adj
Which word is an adjective in: "She wore a red dress."?|red|wore; dress; she|'Red' describes the dress.|adj
Which word is an adverb in: "The tortoise walked slowly."?|slowly|tortoise; walked; the|'Slowly' tells how the tortoise walked.|adv
She sings ___.|sweetly|sweet; sweetness; sweeter|An adverb ('sweetly') tells how she sings.|adv
He ran ___ to catch the bus.|fast|fastly; fastness; fasted|'Fast' is both an adjective and an adverb; 'fastly' is not a word.|adv
Which word tells HOW in: "The girl spoke softly."?|softly|girl; spoke; the|'Softly' is an adverb of manner.|adv
Which word is an adverb of time in: "I met him yesterday."?|yesterday|met; him; I|'Yesterday' tells when.|adv
I was tired, ___ I went to bed early.|so|but; or; because|'So' joins a cause with its result.|conj
He worked hard, ___ he failed the test.|but|so; because; or|'But' joins two ideas that contrast.|conj
Hurry up, ___ you will miss the bus.|or|and; but; so|'Or' here means 'otherwise'.|conj
She stayed at home ___ she was ill.|because|but; or; although|'Because' gives the reason.|conj
Wait here ___ I come back.|until|unless; although; because|'Until' means up to the time when.|conj
Neither Ram ___ Shyam came to school.|nor|or; and; but|'Neither' is always followed by 'nor'.|conj
Either you ___ your brother must go.|or|nor; and; but|'Either' is always followed by 'or'.|conj
___ it was raining, we went out.|Although|Because; Unless; So|'Although' shows something unexpected.|conj
`;

// word | rhyming word | wrong; wrong; wrong
const RHYME = `
cat|hat|cot; cut; cap
rain|train|ring; rail; ran
light|night|lit; late; lot
moon|spoon|moan; mean; man
cake|lake|cook; kick; cage
bell|well|ball; bill; bowl
bear|chair|beer; bar; bore
house|mouse|horse; hose; hoes
star|car|stir; store; stay
boat|coat|boot; bat; beat
sing|ring|sang; song; sung
fun|sun|fan; fin; fern
`;

const CONFUSE = `
We have ___ eyes.|two|too; to; tow|'Two' is the number 2.
I like mangoes ___.|too|two; to; tow|'Too' means 'also' here.
___ house is near the park.|Their|There; They're; Theirs|'Their' shows that something belongs to them.
Put the book over ___.|there|their; they're; theirs|'There' means in that place.
She ___ the race.|won|one; own; wan|'Won' is the past tense of 'win'.
I can ___ you clearly.|hear|here; hair; heir|'Hear' means to take in sounds with the ears.
Come ___ and sit with me.|here|hear; hair; heir|'Here' means in this place.
He has a ___ in his leg.|pain|pane; pen; pine|'Pain' is a feeling of hurt.
The ___ of the window broke.|pane|pain; pine; pin|A 'pane' is a sheet of glass in a window.|M
We should not ___ water.|waste|waist; west; wrist|'Waste' means to use carelessly.
She tied a belt around her ___.|waist|waste; west; wrist|The 'waist' is the middle part of the body.
Yesterday I ___ a letter to my uncle.|sent|cent; scent; sand|'Sent' is the past tense of 'send'.
I ate a ___ of cake.|piece|peace; pies; peas|A 'piece' is a part of something.
The country wants ___, not war.|peace|piece; peas; pace|'Peace' means freedom from war.
The ___ was shining brightly.|sun|son; sin; soon|The 'sun' gives us light.
Do you ___ the answer?|know|no; now; knew|'Know' means to have information.
`;

const TAG = `
She is a doctor, ___?|isn't she|is she; doesn't she; wasn't she
They can swim, ___?|can't they|can they; don't they; won't they
You didn't call me, ___?|did you|didn't you; do you; were you
He plays cricket, ___?|doesn't he|isn't he; didn't he; does he
Let's go out, ___?|shall we|will you; don't we; let us
I am right, ___?|aren't I|am not I; isn't I; amn't I|H
We were late, ___?|weren't we|wasn't we; were we; didn't we
Nobody came, ___?|did they|didn't they; do they; didn't he|H
`;

const STYPE = `
What kind of sentence is: "What a beautiful garden!"?|Exclamatory|Assertive; Interrogative; Imperative|It expresses a strong feeling and ends with '!'.
What kind of sentence is: "Please shut the door."?|Imperative|Exclamatory; Interrogative; Assertive|It gives a request or an order.
What kind of sentence is: "Where do you live?"?|Interrogative|Imperative; Assertive; Exclamatory|It asks a question.
What kind of sentence is: "The sun sets in the west."?|Assertive|Imperative; Interrogative; Exclamatory|It simply states a fact.
Choose the negative form of: "She likes tea."|She does not like tea.|She not likes tea.; She do not like tea.; She does not likes tea.|In the negative we use 'does not' + base form.
Choose the question form of: "He can swim."|Can he swim?|He can swim?; Does he can swim?; Can swim he?|Put the helping verb 'can' before the subject.
Choose the negative form of: "They went to the zoo."|They did not go to the zoo.|They did not went to the zoo.; They not went to the zoo.; They do not went to the zoo.|In the past negative we use 'did not' + base form.
`;

// jumbled words | correct sentence | wrong; wrong; wrong
const ORDER = `
water / plants / need / all|All plants need water.|Water need all plants.; Plants all water need.; Need plants all water.
library / books / the / borrowed / from / I|I borrowed books from the library.|The library borrowed I from books.; Books I from the library borrowed.; From the library I books borrowed.
rises / east / sun / the / in / the|The sun rises in the east.|The east rises in the sun.; In the sun the east rises.; Rises the sun east in the.
brother / cricket / my / plays / evening / every|My brother plays cricket every evening.|Every cricket plays my brother evening.; My evening plays brother cricket every.; Cricket my brother every plays evening.
the / barked / dog / loudly|The dog barked loudly.|Loudly the barked dog.; The barked dog loudly.; Dog the loudly barked.
play / we / in / park / the|We play in the park.|In we play the park.; The park we in play.; Play we the in park.
mother / cooks / food / my / tasty|My mother cooks tasty food.|Tasty my mother food cooks.; My cooks mother tasty food.; Food my tasty mother cooks.
birds / sky / the / in / fly|Birds fly in the sky.|Sky the birds in fly.; In birds the fly sky.; Fly birds sky the in.
reading / likes / Ravi / books|Ravi likes reading books.|Books Ravi reading likes.; Likes Ravi books reading.; Reading books likes Ravi.
rises / sun / east / the / in / the|The sun rises in the east.|Rises the sun the in east.; The sun the east rises in.; Sun rises the in the east.
`;

// correct sentence | wrong; wrong; wrong | why
const ERROR = `
She doesn't like milk.|She don't like milk.; She doesn't likes milk.; She not like milk.|'She' takes 'doesn't' followed by the base form 'like'.
There are five apples in the basket.|There is five apples in the basket.; There are five apple in the basket.; There be five apples in the basket.|A plural noun ('apples') takes 'are'.
Each of the boys has a pen.|Each of the boys have a pen.; Each of the boy has a pen.; Each of the boys having a pen.|'Each' is singular, so it takes 'has'.
I have been waiting for an hour.|I am waiting since an hour.; I have been waiting since an hour.; I waiting for an hour.|'For' goes with a length of time ('an hour').
He is taller than his brother.|He is more taller than his brother.; He is tallest than his brother.; He is tall than his brother.|The comparative 'taller' is not used with 'more'.
The children are playing in the garden.|The childrens are playing in the garden.; The children is playing in the garden.; The child are playing in the garden.|'Children' is already plural and takes 'are'.
She returned the book yesterday.|She returned back the book yesterday.; She return the book yesterday.; She has returned the book yesterday.|'Returned' already means 'gave back'; 'yesterday' needs the simple past.
One of my friends lives in Pune.|One of my friend lives in Pune.; One of my friends live in Pune.; One of my friend live in Pune.|'One of' takes a plural noun and a singular verb.
He gave me some good advice.|He gave me some good advices.; He gave me a good advices.; He give me some good advice.|'Advice' has no plural form.
We discussed the matter.|We discussed about the matter.; We discuss about the matter.; We discussing the matter.|'Discuss' is not followed by 'about'.
My father and I went to the market.|Me and my father went to the market.; My father and me went to the market.; I and my father goes to the market.|The subject form is 'I', and it comes last.
`;

const dOf = (x, def = E) => (x === 'M' ? M : x === 'H' ? H : def);

export function englishV(r) {
  const out = [];
  const push = (k, d, prompt, correct, wrong, why, fact) => out.push(q(r, { k, d, prompt, correct, wrong, why, fact }));
  for (const [w, s, x, mean, d] of rows(SYN)) push('syn', dOf(d), `Choose the word closest in meaning to '${w}'.`, s, wrongs(x), `'${w}' means ${mean}; '${s}' has the same meaning.`, w);
  for (const [w, a, x, mean, d] of rows(ANT)) push('ant', dOf(d), `Choose the word opposite in meaning to '${w}'.`, a, wrongs(x), `'${w}' means ${mean}; its opposite is '${a}'.`, w);
  for (const [w, x, d] of rows(SPELL)) push('spell', dOf(d), 'Which word is spelt correctly?', w, wrongs(x), `The correct spelling is '${w}'.`, w);
  for (const [s, p, x, d] of rows(PLURAL)) push('plural', dOf(d), `What is the plural of '${s}'?`, p, wrongs(x), s === p ? `'${s}' stays the same in the plural.` : `The plural of '${s}' is '${p}'.`, s);
  for (const [m, f, x, d] of rows(GENDER)) push('gender', dOf(d), `What is the feminine of '${m}'?`, f, wrongs(x), `The feminine of '${m}' is '${f}'.`, m);
  for (const [of, n, x, d] of rows(COLL)) push('coll', dOf(d), `Fill in the collective noun: a ___ of ${of}`, n, wrongs(x), `We say 'a ${n} of ${of}'.`, of);
  for (const [def, w, x, d] of rows(WORD)) push('word', dOf(d), `One word for '${def}' is`, w, wrongs(x), `'${w[0].toUpperCase()}${w.slice(1)}' means ${def}.`, w);
  for (const [i, m, x, d] of rows(IDIOM)) push('idiom', dOf(d, M), `What does the idiom '${i}' mean?`, m, wrongs(x), `'${i}' means ${m}.`, i);
  for (const [s, c, x, why, d] of rows(PREP)) push('prep', dOf(d), `Fill in the blank with the correct preposition: ${s}`, c, wrongs(x), why);
  for (const [s, c, x, why, d] of rows(ART)) push('art', dOf(d), `Fill in the blank with the correct article: ${s}`, c, wrongs(x), why);
  for (const [s, c, x, why, d] of rows(TENSE)) push('tense', dOf(d), `Fill in the blank with the correct form of the verb: ${s}`, c, wrongs(x), why);
  for (const [v, p, x, d] of rows(PT)) push('pt', dOf(d), `What is the past tense of '${v}'?`, p, wrongs(x), `${v} – ${p}: '${v}' is an irregular verb.`, v);
  for (const [s, c, x, why, k] of rows(GRAMMAR)) push(k, /most|comparative|adverb of time|kind of noun is 'gold'/.test(s) ? M : E, s, c, wrongs(x), why);
  for (const [w, rh, x] of rows(RHYME)) push('rhyme', E, `Which word rhymes with '${w}'?`, rh, wrongs(x), `'${w}' and '${rh}' end with the same sound.`, w);
  for (const [s, c, x, why, d] of rows(CONFUSE)) push('confuse', dOf(d), `Choose the correct word to fill in the blank: ${s}`, c, wrongs(x), why);
  for (const [s, c, x, d] of rows(TAG)) push('tag', dOf(d, M), `Choose the correct question tag: ${s}`, c, wrongs(x), `A positive statement takes a negative tag and a negative statement a positive tag, with the same helping verb: '${c}'.`);
  for (const [s, c, x, why] of rows(STYPE)) push('stype', M, s, c, wrongs(x), why);
  for (const [j, c, x] of rows(ORDER)) push('order', E, `Arrange the words to make a meaningful sentence: ${j}`, c, wrongs(x), `The subject comes first, then the verb and the rest: '${c}'`);
  for (const [c, x, why] of rows(ERROR)) push('error', M, 'Choose the grammatically correct sentence.', c, wrongs(x), why);
  return out;
}
