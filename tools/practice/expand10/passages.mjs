// Original reading passages with five questions each: English at Class V standard (RMS CET Class VI, AISSEE Class VI
// English medium), English at Class VIII standard (RMS CET Class IX, AISSEE Class IX) and Hindi at Class V standard
// (AISSEE Class VI Hindi medium). Question rows: difficulty|prompt|correct|wrong; wrong; wrong|explanation.
import { E, H, M, q, wrongs } from './lib.mjs';

const D = { E, M, H };

function build(r, list, prefix) {
  return list.map(({ title, text, qs }, i) => ({
    passage: { id: `${prefix}${i + 1}`, title, text: text.trim().replace(/\s*\n\s*/g, ' ') },
    questions: qs.trim().split('\n').map((l) => l.trim()).filter(Boolean).map((l) => {
      const f = l.split('|').map((x) => x.trim());
      if (f.length !== 5) throw new Error(`passage question needs 5 fields: ${l}`);
      const [d, prompt, c, w, why] = f;
      const out = q(r, { d: D[d] ?? M, prompt, correct: c, wrong: wrongs(w), why });
      delete out.k;
      delete out.chapter;
      return out;
    }),
  }));
}

const EN_V = [
  { title: 'The Lamp at the Crossing', text: `
Every evening, old Hari lit a lamp at the crossing near his village. The road there turned sharply, and in the dark many
carts had once tipped into the ditch. Hari had no money to build a wall, but he had a clay lamp, a little oil and a lot
of patience. Rain or wind, he walked to the crossing at sunset. One stormy night the wind blew out his lamp three times.
Each time Hari shielded it with his shawl and lit it again. Late that night a bus full of school children came down the
road. The driver saw the small light, slowed down and took the turn safely. The next morning the children's teacher came
to thank Hari. Soon the whole village collected money, and a proper street light was put up at the crossing. Hari still
walks there every evening, just to see it shine.`, qs: `
E|Why did Hari light a lamp at the crossing?|Because carts had fallen into the ditch at the sharp turn in the dark|Because he wanted to sell oil; Because the children asked him to; Because it was a festival|The passage says many carts had tipped into the ditch at the sharp turn.
E|What did Hari do when the wind blew out the lamp?|He shielded it with his shawl and lit it again|He went home; He called the driver; He built a wall|He relit it each time, using his shawl as a shield.
M|Who came down the road on the stormy night?|A bus full of school children|A cart full of grain; A herd of cattle; A group of farmers|A bus carrying school children came down the road.
M|What did the village do in the end?|Collected money for a street light|Built a new road; Gave Hari a cart; Closed the crossing|The village paid for a proper street light.
M|Which word best describes Hari?|Patient|Lazy; Greedy; Careless|He lit the lamp every evening for years, whatever the weather.` },
  { title: 'The Mango Tree Library', text: `
In a small school in Assam there was no library room. The children loved stories, but books stayed locked in the
headmistress's cupboard. One day Mina, a girl in Class 5, had an idea. She tied a long rope between two branches of the
big mango tree in the playground and hung cloth bags on it. In each bag she put two or three books. A child could take a
book, read it under the tree and put it back in the bag. Mina's friends painted a board that said 'Mango Tree Library'.
Soon parents began to send old books, newspapers and comics. When it rained, the children carried the bags inside.
At the end of the year, the school won a prize for the best reading project in the district. The headmistress said
that the best library is not a room full of books but a place where books are read.`, qs: `
E|Where did Mina start the library?|Under the big mango tree in the playground|In the headmistress's room; In a bus; At the railway station|She hung the bags on a rope between branches of the mango tree.
E|What did Mina hang the books in?|Cloth bags|Plastic boxes; Iron cupboards; Baskets of bamboo|She hung cloth bags on the rope.
M|What happened when it rained?|The children carried the bags inside|The books got wet; The library closed for ever; The tree fell|They took the bags inside when it rained.
M|Who sent old books and comics?|Parents|The district officer; A shopkeeper; Mina's teacher only|Parents began to send old books, newspapers and comics.
H|What did the headmistress mean by her last remark?|A library is useful only if people actually read its books|A library must be a big room; Books should be kept locked; Trees are better than rooms|She valued reading more than a room full of books.` },
  { title: 'The Clever Crow', text: `
It was the hottest day of summer. A crow had flown for hours looking for water. At last he found a tall pot behind a
farmer's hut, but the water was so low that his beak could not reach it. The crow did not fly away. He looked around
and saw a heap of small pebbles. One by one he picked them up and dropped them into the pot. With every pebble the water
rose a little. After many trips the water came up to the brim, and the crow drank till he was full. A little sparrow
who had watched him asked, 'How did you think of that?' The crow replied, 'When you cannot reach your goal, change the
way you try, not the goal.' The sparrow remembered these words all her life.`, qs: `
E|Why could the crow not drink the water at first?|The water was too low in the pot|The pot was broken; The water was dirty; The farmer chased him|His beak could not reach the low water.
E|What did the crow drop into the pot?|Pebbles|Leaves; Seeds; Twigs|He dropped small pebbles one by one.
M|Why did the water rise?|The pebbles took up space in the pot and pushed the water up|It started raining; The farmer added water; The sun heated it|The pebbles displaced the water.
M|Who watched the crow?|A sparrow|A farmer; A parrot; A cat|A little sparrow watched him.
M|What is the lesson of the story?|Change the way you try, not the goal|Never help others; Always fly away from problems; Water is not needed in summer|The crow says this in his reply.` },
  { title: 'A Letter from the Hills', text: `
Dear Rohan, I reached my uncle's house in the hills last week. The air here is cool even in May, and in the mornings
the valley is hidden under white clouds. My cousin Tashi takes me for walks on narrow paths lined with pine trees. We saw
a yak, a pair of bright red birds and a waterfall that roars like a train. People here grow potatoes and apples on steps
cut into the hillside. The houses have sloping roofs so that snow slides off in winter. In the evening we sit near a
wood stove and eat hot momos that my aunt makes. I miss our cricket games, but I am learning a lot. Tashi has promised to
teach me a few words of his language. I will bring you some apples when I come back. Your friend, Aman`, qs: `
E|Who wrote the letter?|Aman|Rohan; Tashi; Aman's uncle|The letter ends with 'Your friend, Aman'.
E|In which month is the letter written?|May|December; January; August|The writer says the air is cool even in May.
M|Why do the houses have sloping roofs?|So that snow slides off in winter|To catch rainwater for drinking; To look beautiful; To keep yaks on them|The letter gives this reason.
M|How do people farm on the hills?|On steps cut into the hillside|In deep river valleys only; On flat desert sand; In glass houses|They grow crops on terraces.
M|What does Aman compare the waterfall's sound to?|A train|A lion; A drum; The wind|He says it roars like a train.` },
  { title: 'Saving Water at Home', text: `
Water is precious, yet we often waste it without noticing. A tap left running while we brush our teeth can waste
several litres in a few minutes. A leaking tap that drips all day can waste a bucket of water. There are simple ways to
save water at home. We can turn off the tap while brushing and use a mug instead of a running tap to wash our face. The
water used to wash vegetables can be poured into flower pots. Leaks should be repaired quickly. Many families collect
rainwater from their roofs in tanks or send it down into the ground through a pit. If every family saves a little water
each day, the whole town will have enough water in summer.`, qs: `
E|What can waste several litres of water in a few minutes?|A tap left running while brushing|Watering plants with a mug; Repairing leaks; Collecting rainwater|The passage gives this example first.
E|What can be done with water used to wash vegetables?|Pour it into flower pots|Throw it on the road; Drink it; Keep it for a month|It can water plants.
M|How can rainwater be saved?|By collecting it from roofs in tanks or sending it into the ground|By closing all drains; By using more taps; By leaving it on roofs|The passage mentions tanks and pits.
M|What is the main idea of the passage?|Small daily efforts at home can save a lot of water|Water is never wasted at home; Only towns can save water; Rainwater is harmful|Every family saving a little helps the whole town.
M|Which word in the passage means 'very valuable'?|Precious|Leaking; Simple; Running|'Water is precious' means water is very valuable.` },
];

const EN_VIII = [
  { title: 'The Engineer Who Fed a Nation', text: `
Few people remember that much of India's food security rests on irrigation works built long before independence and
greatly expanded after it. One of the engineers who shaped this story was Sir M. Visvesvaraya, born in 1861 in a small
village in Karnataka. As a young engineer he designed automatic flood gates that let water out of a reservoir when it
rose above a safe level and closed again when it fell. Later, as Diwan of Mysore, he planned the Krishna Raja Sagara dam,
which turned dry land around Mandya into green fields of sugarcane and paddy. He believed that a nation could not grow
without education and industry, and he set up schools, a bank and a steel works. India gave him the Bharat Ratna in
1955, and his birthday, 15 September, is celebrated every year as Engineers' Day.`, qs: `
E|When is Engineers' Day celebrated in India?|15 September|14 November; 5 September; 1 July|His birthday, 15 September, is Engineers' Day.
M|What did the automatic flood gates do?|Released water when the level rose above a safe limit and closed when it fell|Stopped all water from leaving the dam; Generated electricity; Pumped water uphill|The passage explains how they worked.
M|Which dam did Visvesvaraya plan as Diwan of Mysore?|Krishna Raja Sagara|Bhakra Nangal; Hirakud; Tehri|It turned dry land around Mandya green.
M|What did he believe a nation needed in order to grow?|Education and industry|Only farming; Only an army; Only trade with other countries|He said this and set up schools, a bank and a steel works.
H|What is the main purpose of the passage?|To describe one engineer's contribution to India|To explain how sugarcane is grown; To list all the dams in India; To describe the history of Karnataka|It focuses on Visvesvaraya's work.` },
  { title: 'Why Mangroves Matter', text: `
Along parts of India's coast grow forests that seem to stand on stilts. These are mangroves, trees that can live in salty
water that would kill most plants. Their tangled roots rise above the mud and help them breathe when the tide comes in.
For a long time, people thought of mangrove swamps as useless land and cleared them for farms, fish ponds and buildings.
Scientists now know better. The roots trap mud and slow down waves, so mangroves protect villages from storms and
tsunamis. They are nurseries for fish and crabs, which means fishermen depend on them. They also store large amounts of
carbon in their soil, helping to slow climate change. The Sundarbans, the largest mangrove forest in the world, shared by
India and Bangladesh, is also home to the Royal Bengal tiger. Protecting mangroves is therefore not only about saving
trees; it is about protecting coastal people and their livelihoods.`, qs: `
E|What is unusual about mangrove trees?|They can grow in salty water|They grow only on mountains; They have no roots; They lose leaves in summer|The passage says they live in salty water that kills most plants.
M|How do mangroves protect villages?|Their roots trap mud and slow down waves|They block all rain; They keep animals away; They make the sea calm forever|This protects villages from storms and tsunamis.
M|Why are mangroves called 'nurseries'?|Young fish and crabs grow among their roots|Children study under them; Seeds of all trees grow there; Farmers plant crops there|Fish and crabs breed and grow there.
M|The Sundarbans is shared by India and|Bangladesh|Myanmar; Sri Lanka; Nepal|The passage says it is shared by India and Bangladesh.
H|What attitude towards mangroves does the writer show?|They are valuable and must be protected|They are useless land; They should be cleared for buildings; They are dangerous to people|The writer explains their many benefits.` },
  { title: 'A Lesson in Defeat', text: `
Anjali had trained for the inter-school chess championship for six months. She reached the final, and for most of the
game she was ahead. Then, with only a few minutes left on her clock, she moved her queen without checking the board. Her
opponent, a quiet boy from a village school, captured it at once and went on to win. Anjali shook his hand, but on the
bus home she could not stop crying. Her coach sat beside her and said nothing for a long time. Finally he asked, 'What
did you learn today?' Anjali thought and said, 'That I hurry when I am under pressure.' The coach smiled. 'Then today
was worth more than a medal. Champions are not people who never lose. They are people who learn from every loss.'
The next year, Anjali practised playing with less time on the clock. She won the championship, and the first person she
called was the boy from the village school, who had become her friend.`, qs: `
E|How long had Anjali trained for the championship?|Six months|Six weeks; One year; Two years|The first sentence says six months.
M|Why did Anjali lose the final?|She moved her queen hastily without checking the board|She arrived late; She was ill; She did not know the rules|Her hurried move cost her the queen.
M|What did Anjali learn about herself?|She hurries when she is under pressure|She dislikes chess; She is better than everyone; She cannot play in buses|She tells her coach this.
H|What does the coach mean by 'today was worth more than a medal'?|Learning about her weakness was more valuable than winning|Medals are worthless; She should stop playing; Winning is all that matters|The lesson would help her improve.
M|How did Anjali prepare for the next year?|She practised playing with less time on the clock|She stopped playing chess; She changed her coach; She practised only openings|She worked on her weakness.` },
  { title: 'The First Indian in Space', text: `
On 3 April 1984, Squadron Leader Rakesh Sharma of the Indian Air Force became the first Indian citizen to travel into
space. He flew aboard the Soviet spacecraft Soyuz T-11 and spent nearly eight days on the Salyut 7 space station. During
the mission he carried out experiments in remote sensing and studied how the body adapts to weightlessness. He also
practised yoga in space to see whether it helped reduce the discomfort astronauts feel. When Prime Minister Indira
Gandhi asked him by radio how India looked from space, he replied with a line from a famous patriotic song: 'Saare Jahan
Se Achcha', meaning better than the whole world. He was awarded the Ashoka Chakra. Today, as India prepares its own human
spaceflight programme, Gaganyaan, his journey remains an inspiration to young people who dream of the stars.`, qs: `
E|When did Rakesh Sharma travel into space?|In April 1984|In July 1969; In August 1947; In January 2000|The passage gives 3 April 1984.
M|Which spacecraft did he fly on?|Soyuz T-11|Apollo 11; Chandrayaan-1; Gaganyaan|He flew aboard the Soviet spacecraft Soyuz T-11.
M|Why did he practise yoga in space?|To see if it reduced the discomfort of weightlessness|To win a prize; To entertain the crew; Because it was compulsory|The passage gives this reason.
M|What did his answer 'Saare Jahan Se Achcha' mean?|India looked better than the whole world|India was too small to see; Space was frightening; He wanted to return home at once|It means better than the whole world.
H|What is India's own human spaceflight programme called?|Gaganyaan|Mangalyaan; Aryabhata; Salyut|The passage names Gaganyaan.` },
  { title: 'Plastic in the Sea', text: `
Every minute, roughly a truckload of plastic is estimated to enter the world's oceans. Much of it begins as a carelessly
thrown bottle, bag or wrapper on land. Rain washes it into drains, drains carry it into rivers, and rivers carry it to the
sea. Plastic does not rot like leaves or paper. Instead, sunlight and waves break it into smaller and smaller pieces,
called microplastics, which are now found in fish, salt and even drinking water. Turtles mistake floating bags for
jellyfish, and seabirds feed bottle caps to their chicks. Clean-up drives on beaches help, but they cannot remove plastic
faster than it arrives. The real solution begins on land: using fewer single-use plastic items, segregating waste so
that it can be recycled, and making companies responsible for the packaging they produce. The ocean's problem, in other
words, starts in our own homes.`, qs: `
E|How does plastic from land reach the sea?|Rain washes it into drains, which flow into rivers and then the sea|Ships carry it deliberately; Birds drop it; It falls from aeroplanes|The passage traces this path.
M|What are microplastics?|Tiny pieces formed when plastic breaks down|A kind of fish; New, stronger plastic; Seaweed|Sunlight and waves break plastic into microplastics.
M|Why do turtles eat plastic bags?|They mistake them for jellyfish|They like their taste; Bags are their usual food; They are trained to|The passage says so.
M|Why are beach clean-up drives not enough by themselves?|Plastic arrives faster than it can be removed|They are too costly; They harm turtles; They are not allowed|The passage says this.
H|What is the main idea of the last two sentences?|The solution to ocean plastic begins with what we do on land|Only scientists can solve the problem; The sea will clean itself; Plastic is good for fish|It ends by saying the problem starts in our homes.` },
];

const HI = [
  { title: 'बूढ़ा बरगद', text: `
गाँव के बीच एक बूढ़ा बरगद का पेड़ था। उसकी घनी छाया में दोपहर को किसान आराम करते और बच्चे खेलते थे।
एक दिन कुछ लोगों ने कहा कि पेड़ बहुत पुराना हो गया है, इसे काटकर वहाँ दुकानें बना देनी चाहिए। यह सुनकर गाँव के
बच्चे उदास हो गए। उन्होंने सरपंच जी से कहा कि यह पेड़ हमें छाया, शुद्ध हवा और पक्षियों को घर देता है। सरपंच जी ने
सभा बुलाई। सबने मिलकर तय किया कि पेड़ नहीं कटेगा, बल्कि उसके चारों ओर चबूतरा बनाया जाएगा। आज भी वह बरगद
गाँव की शान है और बच्चे हर साल उसके पास नए पौधे लगाते हैं।`, qs: `
E|बरगद का पेड़ कहाँ था?|गाँव के बीच|नदी के किनारे; जंगल में; स्कूल के अंदर|गद्यांश की पहली पंक्ति में यह बताया गया है।
E|कुछ लोग पेड़ काटकर क्या बनाना चाहते थे?|दुकानें|स्कूल; अस्पताल; सड़क|वे वहाँ दुकानें बनाना चाहते थे।
M|बच्चों ने पेड़ के कौन-से लाभ बताए?|छाया, शुद्ध हवा और पक्षियों का घर|फल और लकड़ी; पैसा और अनाज; केवल लकड़ी|बच्चों ने सरपंच जी से यही कहा।
M|सभा में क्या निर्णय हुआ?|पेड़ नहीं कटेगा और उसके चारों ओर चबूतरा बनेगा|पेड़ काट दिया जाएगा; पेड़ दूसरी जगह लगाया जाएगा; दुकानें पेड़ के नीचे बनेंगी|सबने मिलकर यही तय किया।
M|'शान' शब्द का अर्थ है|गौरव|दुख; डर; थकान|'गाँव की शान' का अर्थ है गाँव का गौरव।` },
  { title: 'मीठी बोली', text: `
रामू एक फल बेचने वाला था। उसके पास वही फल थे जो दूसरे ठेले वालों के पास थे, फिर भी उसके ठेले पर सबसे अधिक
ग्राहक आते थे। एक दिन उसके बेटे ने पूछा, "बापू, लोग हमारे ही पास क्यों आते हैं?" रामू मुस्कराया और बोला, "बेटा, मैं
हर ग्राहक से प्रेम से बात करता हूँ, कभी कम नहीं तौलता और सड़े फल अलग रख देता हूँ। ईमानदारी और मीठी बोली से
लोगों का विश्वास जीता जाता है।" बेटे ने यह बात गाँठ बाँध ली। बड़ा होकर उसने भी अपनी दुकान इसी तरह चलाई और
उसका नाम पूरे बाज़ार में हो गया।`, qs: `
E|रामू क्या बेचता था?|फल|सब्ज़ियाँ; कपड़े; मिठाई|रामू एक फल बेचने वाला था।
M|रामू के ठेले पर अधिक ग्राहक क्यों आते थे?|वह प्रेम से बोलता और ईमानदारी से तौलता था|उसके फल सस्ते थे; वह मुफ़्त फल देता था; उसका ठेला बड़ा था|रामू ने स्वयं यह कारण बताया।
M|रामू सड़े फलों का क्या करता था?|उन्हें अलग रख देता था|उन्हें बेच देता था; उन्हें अच्छे फलों में मिला देता था; उन्हें ग्राहकों को उपहार में देता था|वह सड़े फल अलग रख देता था।
M|'गाँठ बाँध लेना' मुहावरे का अर्थ है|अच्छी तरह याद रख लेना|रस्सी बाँधना; भूल जाना; नाराज़ होना|बेटे ने पिता की बात अच्छी तरह याद रख ली।
M|इस कहानी की सीख क्या है?|ईमानदारी और मीठी बोली से विश्वास जीता जाता है|ज़्यादा मुनाफ़ा ही सब कुछ है; ग्राहकों से कम बात करनी चाहिए; सस्ता सामान ही बिकता है|रामू के शब्दों में यही सीख है।` },
  { title: 'चींटी का परिश्रम', text: `
गर्मी के दिनों में एक चींटी दिन-रात दाने इकट्ठे करती थी। पास ही एक टिड्डा गाना गाता और आराम करता रहता था। वह
चींटी पर हँसता और कहता, "इतनी मेहनत क्यों करती हो? अभी तो खूब खाना मिल रहा है।" चींटी उत्तर देती, "मैं सर्दियों के
लिए भोजन जमा कर रही हूँ।" जब सर्दी आई तो चारों ओर बर्फ़ जम गई। टिड्डे को खाने के लिए कुछ नहीं मिला। भूख से
व्याकुल होकर वह चींटी के पास गया। चींटी ने उसे खाना दिया और समझाया कि समय रहते परिश्रम करने वाला ही कठिन
समय में सुखी रहता है। उस दिन से टिड्डे ने भी मेहनत करना सीख लिया।`, qs: `
E|चींटी दाने क्यों इकट्ठे करती थी?|सर्दियों के लिए|टिड्डे को बेचने के लिए; खेल के लिए; दूसरी चींटियों को दिखाने के लिए|चींटी ने स्वयं यह कारण बताया।
E|गर्मियों में टिड्डा क्या करता था?|गाना गाता और आराम करता था|दाने जमा करता था; घर बनाता था; चींटी की मदद करता था|गद्यांश में यही बताया गया है।
M|सर्दी में टिड्डे की क्या दशा हुई?|उसे खाने को कुछ नहीं मिला|उसके पास बहुत भोजन था; वह दूसरे देश चला गया; वह सो गया|बर्फ़ जमने पर उसे भोजन नहीं मिला।
M|'व्याकुल' शब्द का अर्थ है|बेचैन|प्रसन्न; शांत; आलसी|भूख से व्याकुल होना यानी भूख से बेचैन होना।
M|कहानी से क्या शिक्षा मिलती है?|समय रहते परिश्रम करना चाहिए|सदा आराम करना चाहिए; दूसरों पर हँसना चाहिए; भोजन जमा नहीं करना चाहिए|चींटी ने टिड्डे को यही समझाया।` },
  { title: 'हमारा राष्ट्रीय पक्षी', text: `
मोर भारत का राष्ट्रीय पक्षी है। इसके सिर पर सुंदर कलगी होती है और गर्दन चमकीली नीली होती है। नर मोर के लंबे,
रंग-बिरंगे पंख होते हैं जिन पर आँख जैसे गोल निशान बने होते हैं। जब आकाश में बादल छाते हैं तो मोर पंख फैलाकर
नाचता है। मोर खेतों में कीड़े, साँप और छोटे जीव खाकर किसानों की सहायता भी करता है। सन् 1963 में इसे राष्ट्रीय
पक्षी घोषित किया गया। इसका शिकार करना क़ानून के अनुसार अपराध है। हमें इस सुंदर पक्षी की रक्षा करनी चाहिए।`, qs: `
E|भारत का राष्ट्रीय पक्षी कौन-सा है?|मोर|तोता; कबूतर; बाज़|गद्यांश की पहली पंक्ति में यह बताया गया है।
E|मोर कब नाचता है?|जब आकाश में बादल छाते हैं|जब धूप तेज़ होती है; रात में; जब बर्फ़ गिरती है|बादल छाने पर मोर पंख फैलाकर नाचता है।
M|मोर किसानों की सहायता कैसे करता है?|कीड़े और साँप खाकर|बीज बोकर; खेत जोतकर; पानी लाकर|वह खेतों के कीड़े और छोटे जीव खाता है।
M|मोर को राष्ट्रीय पक्षी कब घोषित किया गया?|सन् 1963 में|सन् 1947 में; सन् 1950 में; सन् 1972 में|गद्यांश में वर्ष 1963 दिया गया है।
M|'आकाश' शब्द का पर्यायवाची है|गगन|धरती; सागर; पवन|आकाश को गगन, नभ और अंबर भी कहते हैं।` },
  { title: 'स्वच्छता का पाठ', text: `
सोनू के मोहल्ले में जगह-जगह कूड़ा पड़ा रहता था। मक्खियाँ और मच्छर बढ़ गए थे और कई लोग बीमार पड़ने लगे। सोनू ने
अपने दोस्तों के साथ मिलकर एक योजना बनाई। हर रविवार सुबह वे झाड़ू और थैले लेकर निकलते और गली साफ़ करते। उन्होंने
घर-घर जाकर लोगों को समझाया कि गीला और सूखा कूड़ा अलग-अलग डिब्बों में रखें। पहले कुछ लोग हँसे, पर धीरे-धीरे सब
साथ आने लगे। कुछ ही महीनों में मोहल्ला चमकने लगा और बीमारियाँ भी कम हो गईं। नगर निगम ने बच्चों को सम्मानित किया।`, qs: `
E|मोहल्ले में बीमारियाँ क्यों बढ़ रही थीं?|कूड़े के कारण मक्खियाँ और मच्छर बढ़ गए थे|पानी की कमी के कारण; ठंड के कारण; भोजन की कमी के कारण|गद्यांश में यही कारण बताया गया है।
E|बच्चे गली कब साफ़ करते थे?|हर रविवार सुबह|हर रात; केवल त्योहार पर; हर सोमवार शाम|वे हर रविवार सुबह निकलते थे।
M|बच्चों ने लोगों को क्या समझाया?|गीला और सूखा कूड़ा अलग-अलग रखें|कूड़ा सड़क पर फेंकें; कूड़ा जला दें; कूड़ा नदी में डालें|घर-घर जाकर उन्होंने यही समझाया।
M|बच्चों को किसने सम्मानित किया?|नगर निगम ने|स्कूल के प्रधानाचार्य ने; डॉक्टर ने; पुलिस ने|गद्यांश के अंत में यह बताया गया है।
M|'धीरे-धीरे' में कौन-सा शब्द-भेद है?|क्रियाविशेषण|संज्ञा; सर्वनाम; विशेषण|यह क्रिया के होने का ढंग बताता है।` },
  { title: 'नदी की यात्रा', text: `
पहाड़ों पर जमी बर्फ़ गर्मी में पिघलती है और छोटी-छोटी धाराएँ बनकर नीचे बहने लगती है। ये धाराएँ मिलकर नदी बनाती
हैं। नदी पहाड़ों से उतरती है तो उसकी गति बहुत तेज़ होती है। मैदानों में पहुँचकर वह धीरे बहने लगती है और अपने साथ
लाई उपजाऊ मिट्टी बिछा देती है। इसी मिट्टी में किसान फसलें उगाते हैं। नदी के किनारे कई बड़े नगर बसे हैं। अंत में
नदी समुद्र में जाकर मिल जाती है। नदियाँ हमें पीने का पानी, सिंचाई और बिजली देती हैं, इसलिए उन्हें स्वच्छ रखना हमारा
कर्तव्य है।`, qs: `
E|नदी कैसे बनती है?|बर्फ़ पिघलकर बनी धाराओं के मिलने से|बादलों के टकराने से; समुद्र के पानी से; कुएँ के पानी से|गद्यांश की शुरुआत में यह बताया गया है।
E|पहाड़ों से उतरते समय नदी की गति कैसी होती है?|बहुत तेज़|बहुत धीमी; रुकी हुई; उलटी|पहाड़ों पर नदी तेज़ बहती है।
M|मैदानों में नदी क्या बिछा देती है?|उपजाऊ मिट्टी|पत्थर; रेत के टीले; बर्फ़|इसी मिट्टी में फसलें उगती हैं।
M|नदियाँ हमें क्या-क्या देती हैं?|पीने का पानी, सिंचाई और बिजली|केवल मछलियाँ; केवल रेत; केवल नमक|गद्यांश के अंत में यह बताया गया है।
M|'उपजाऊ' का विलोम शब्द है|बंजर|उर्वर; हरा-भरा; गीला|उपजाऊ भूमि का उलटा बंजर भूमि है।` },
  { title: 'सच्चा मित्र', text: `
मोहन और श्याम पक्के मित्र थे। एक बार दोनों जंगल के रास्ते दूसरे गाँव जा रहे थे। अचानक सामने से एक भालू आता
दिखाई दिया। श्याम तुरंत पेड़ पर चढ़ गया, पर मोहन को पेड़ पर चढ़ना नहीं आता था। उसने साँस रोकी और ज़मीन पर ऐसे
लेट गया जैसे मर गया हो। भालू ने उसे सूँघा और चला गया। भालू के जाने पर श्याम नीचे उतरा और हँसकर पूछा, "भालू ने
तुम्हारे कान में क्या कहा?" मोहन बोला, "भालू ने कहा कि जो मित्र संकट में साथ छोड़ दे, उस पर भरोसा मत करना।"
श्याम लज्जित हो गया।`, qs: `
E|भालू को देखकर श्याम ने क्या किया?|पेड़ पर चढ़ गया|मोहन की मदद की; भालू से लड़ा; गाँव भाग गया|श्याम तुरंत पेड़ पर चढ़ गया।
M|मोहन ज़मीन पर क्यों लेट गया?|उसे पेड़ पर चढ़ना नहीं आता था और वह भालू से बचना चाहता था|वह थक गया था; वह सोना चाहता था; भालू ने उसे धक्का दिया|उसने मरे होने का नाटक किया।
M|मोहन के अनुसार भालू ने क्या कहा?|संकट में साथ छोड़ने वाले मित्र पर भरोसा मत करना|जंगल में कभी मत आना; पेड़ पर चढ़ना सीखो; श्याम के साथ गाँव जाओ|मोहन ने यही उत्तर दिया।
M|'लज्जित' शब्द का अर्थ है|शर्मिंदा|प्रसन्न; क्रोधित; डरा हुआ|श्याम को अपने व्यवहार पर शर्म आई।
M|इस कहानी का उचित शीर्षक क्या होगा?|सच्चा मित्र|जंगल का राजा; पेड़ की छाया; गाँव का मेला|कहानी सच्चे मित्र की पहचान बताती है।` },
  { title: 'सैनिक का जीवन', text: `
सैनिक देश की सीमाओं की रक्षा करते हैं। बर्फ़ीले पहाड़ हों या तपता रेगिस्तान, वे हर मौसम में सजग रहते हैं।
सियाचिन जैसे स्थानों पर तापमान शून्य से बहुत नीचे चला जाता है, फिर भी हमारे जवान वहाँ डटे रहते हैं। बाढ़, भूकंप
जैसी आपदाओं में भी सेना लोगों की जान बचाने सबसे पहले पहुँचती है। सैनिक का जीवन अनुशासन, साहस और त्याग का
उदाहरण है। वे अपने परिवार से दूर रहकर हमारी सुरक्षा करते हैं ताकि हम चैन से सो सकें। हमें उनका सदा सम्मान करना
चाहिए।`, qs: `
E|सैनिक किसकी रक्षा करते हैं?|देश की सीमाओं की|केवल अपने घर की; केवल शहरों की; केवल खेतों की|गद्यांश की पहली पंक्ति में यह है।
M|गद्यांश में किस ठंडे स्थान का उल्लेख है?|सियाचिन|थार; चेरापूँजी; कन्याकुमारी|सियाचिन में तापमान शून्य से बहुत नीचे चला जाता है।
M|आपदा के समय सेना क्या करती है?|लोगों की जान बचाने सबसे पहले पहुँचती है|घर लौट जाती है; केवल देखती रहती है; सीमा बंद कर देती है|गद्यांश में बाढ़ और भूकंप का उदाहरण है।
M|सैनिक का जीवन किन गुणों का उदाहरण है?|अनुशासन, साहस और त्याग|आलस्य और डर; क्रोध और लालच; आराम और विलास|गद्यांश में यही तीन गुण बताए गए हैं।
M|'सजग' शब्द का अर्थ है|सावधान|सोया हुआ; थका हुआ; डरा हुआ|सजग रहना यानी सावधान रहना।` },
  { title: 'पुस्तकें – सच्ची साथी', text: `
पुस्तकें हमारी सबसे अच्छी मित्र होती हैं। वे हमें नई-नई बातें सिखाती हैं और कभी साथ नहीं छोड़तीं। कहानी की पुस्तक
हमें दूर देशों की सैर कराती है, तो विज्ञान की पुस्तक हमें प्रकृति के रहस्य बताती है। महापुरुषों की जीवनियाँ पढ़कर हमें
अच्छे काम करने की प्रेरणा मिलती है। जो बच्चा रोज़ थोड़ा पढ़ता है, उसकी भाषा सुधरती है और सोचने की शक्ति बढ़ती है।
आजकल बच्चे मोबाइल पर अधिक समय बिताते हैं, पर पुस्तक पढ़ने का आनंद कुछ और ही है। हमें प्रतिदिन कुछ समय पुस्तकें पढ़ने
में अवश्य लगाना चाहिए।`, qs: `
E|लेखक के अनुसार हमारी सबसे अच्छी मित्र कौन हैं?|पुस्तकें|मोबाइल; खिलौने; टेलीविज़न|पहली पंक्ति में यही कहा गया है।
M|जीवनियाँ पढ़ने से क्या मिलता है?|अच्छे काम करने की प्रेरणा|केवल मनोरंजन; नींद; पैसा|महापुरुषों की जीवनियाँ प्रेरणा देती हैं।
M|रोज़ पढ़ने से बच्चे को क्या लाभ होता है?|भाषा सुधरती है और सोचने की शक्ति बढ़ती है|आँखें कमज़ोर होती हैं; समय बर्बाद होता है; दोस्त कम होते हैं|गद्यांश में यही लाभ बताए गए हैं।
M|'प्रतिदिन' शब्द में कौन-सा समास है?|अव्ययीभाव समास|द्वंद्व समास; कर्मधारय समास; द्विगु समास|'प्रति' अव्यय पहले आता है – प्रतिदिन का अर्थ है हर दिन।
M|गद्यांश का मुख्य विचार क्या है?|हमें प्रतिदिन पुस्तकें पढ़नी चाहिए|मोबाइल पुस्तकों से अच्छा है; पढ़ना केवल परीक्षा के लिए है; पुस्तकें महँगी होती हैं|अंतिम पंक्ति में लेखक यही सलाह देता है।` },
  { title: 'वर्षा का स्वागत', text: `
जून की तपती गर्मी के बाद जब पहली बारिश होती है, तो पूरी धरती खिल उठती है। सूखी मिट्टी से सोंधी खुशबू आने लगती है।
पेड़-पौधे धुलकर हरे-भरे हो जाते हैं। किसान खुशी से खेतों की ओर चल पड़ते हैं, क्योंकि अब धान की बुआई का समय आ
गया है। बच्चे काग़ज़ की नावें बनाकर पानी में तैराते हैं। मेंढक टर्राने लगते हैं और मोर नाचने लगते हैं। परंतु अधिक
वर्षा से बाढ़ भी आ जाती है, इसलिए वर्षा के पानी को तालाबों और गड्ढों में इकट्ठा करना बहुत ज़रूरी है।`, qs: `
E|पहली बारिश के बाद मिट्टी से कैसी खुशबू आती है?|सोंधी|कड़वी; खट्टी; तीखी|गद्यांश में 'सोंधी खुशबू' कहा गया है।
E|किसान किस फसल की बुआई के लिए खेतों की ओर जाते हैं?|धान|गेहूँ; सरसों; चना|वर्षा ऋतु में धान बोया जाता है।
M|बच्चे बारिश में क्या करते हैं?|काग़ज़ की नावें तैराते हैं|पतंग उड़ाते हैं; आग जलाते हैं; बर्फ़ से खेलते हैं|गद्यांश में यही बताया गया है।
M|अधिक वर्षा से क्या हानि होती है?|बाढ़ आ जाती है|सूखा पड़ता है; ठंड बढ़ जाती है; पेड़ सूख जाते हैं|लेखक यह चेतावनी देता है।
M|'हरे-भरे' शब्द किस प्रकार का शब्द है?|विशेषण|क्रिया; सर्वनाम; अव्यय|यह पेड़-पौधों की विशेषता बताता है।` },
  { title: 'ईमानदार लकड़हारा', text: `
एक गाँव में एक गरीब लकड़हारा रहता था। एक दिन नदी किनारे पेड़ काटते समय उसकी कुल्हाड़ी पानी में गिर गई। वह दुखी होकर
रोने लगा। तभी जल देवता प्रकट हुए। वे पहले सोने की कुल्हाड़ी लेकर आए, पर लकड़हारे ने कहा कि यह मेरी नहीं है। फिर
वे चाँदी की कुल्हाड़ी लाए, उसने फिर मना कर दिया। अंत में जब वे लोहे की कुल्हाड़ी लाए, तो लकड़हारा खुश होकर बोला,
"हाँ, यही मेरी है।" उसकी ईमानदारी से प्रसन्न होकर जल देवता ने उसे तीनों कुल्हाड़ियाँ उपहार में दे दीं।`, qs: `
E|लकड़हारे की कुल्हाड़ी कहाँ गिरी?|नदी में|कुएँ में; खेत में; जंगल की खाई में|वह नदी किनारे पेड़ काट रहा था।
E|जल देवता पहले कौन-सी कुल्हाड़ी लाए?|सोने की|चाँदी की; लोहे की; लकड़ी की|पहले वे सोने की कुल्हाड़ी लाए।
M|लकड़हारे की अपनी कुल्हाड़ी किस धातु की थी?|लोहे की|सोने की; चाँदी की; ताँबे की|उसने लोहे की कुल्हाड़ी को अपना बताया।
M|जल देवता ने लकड़हारे को इनाम क्यों दिया?|उसकी ईमानदारी से प्रसन्न होकर|उसकी गरीबी देखकर; उसके रोने से डरकर; उसकी चालाकी से|कहानी के अंत में यह कारण दिया गया है।
M|'ईमानदार' शब्द में कौन-सा प्रत्यय है?|दार|ईमा; मान; दा|'ईमान' शब्द में 'दार' प्रत्यय जुड़ा है।` },
];

export const passagesEnV = (r) => build(r, EN_V, 'x5e');
export const passagesEnVIII = (r) => build(r, EN_VIII, 'x8e');
export const passagesHi = (r) => build(r, HI, 'x5h');
