// General Knowledge, Class V standard, in English and Hindi: RMS CET Class VI (General Knowledge) and AISSEE Class VI
// (General Knowledge). Original questions on facts that stay true; no current office-holders or recent events.
// Each table or row has a code that names its RMS CET bulletin topic and its AISSEE topic (null = not in that list).
import { E, H, M, biTable, q, rows, wrongs } from './lib.mjs';

const CODES = {
  ns: ['National Symbols', 'National symbols'], ut: ['UTs', 'India at a glance'], st: ['States', 'India at a glance'],
  rel: ['Major Religions', 'Art and culture'], cal: ['Natural Calamities', 'Climate and natural calamities'], fuel: ['Fossil Fuels', 'Energy'],
  farm: ['Life of Farmers', 'Farming'], def: ['Our Defence Forces', 'Indian defence'], body: ['Functions of Body Parts', 'Humans, plants and animals'],
  dig: ['Taste and Digestion', 'Digestion and food preservation'], earth: ['Shape of Earth and Gravitation', 'Solar system and earth'],
  map: ['Mapping the World', 'Solar system and earth'], discover: ['Discover India', 'India at a glance'], culture: ['Literature, Art and Music', 'Art and culture'],
  food: ['Food, Culture and Languages', 'Art and culture'], sci: ['Scientific World', 'Personalities'], org: ['International Organisations', 'Organisations'],
  sport: ['Sports and Games', 'Sports'], dates: ['Important Dates', 'India at a glance'], nature: ['Nature', 'Humans, plants and animals'],
  animals: ['Animals and Humans', 'Humans, plants and animals'], young: ['Young Ones of Animals', 'Humans, plants and animals'],
  harvest: ['Traditional Water Harvesting', 'Water in daily life'], tribal: ['Tribal Communities and Forest Produce', 'Tribal communities and forests'],
  world: ['Mapping the World', null], people: ['Discover India', 'Personalities'], energy: ['Fossil Fuels', 'Energy'],
  books: ['Books and Authors', 'Art and culture'], monu: ['Historical Monuments', 'Art and culture'], dev: ['Scientific Devices', 'Scientific devices'],
  atom: ['Atomic Power Stations in India', 'Energy'], award: ['Indian Literary and Cultural Awards', 'Awards'],
  germ: ['Germination and Seed Dispersal', 'Humans, plants and animals'], senses: ['Super Senses', 'Humans, plants and animals'], mount: ['Mountain Terrain', 'Mountains'],
  cook: ['Cooking and Preserving', 'Digestion and food preservation'], wcycle: ['Water Cycle', 'Water cycle'], wexp: ['Water Experiments', 'Water in daily life'],
};

// Two-column tables: aEn|aHi|bEn|bHi|difficulty
const TABLES = [
  { code: 'food', d: M, en: (a) => `The dance form ${a} belongs to which state?`, hi: (a) => `नृत्य '${a}' किस राज्य से जुड़ा है?`,
    whyEn: (a, b) => `${a} is a dance form of ${b}.`, whyHi: (a, b) => `${a} ${b} का नृत्य है।`, rows: `
Bihu|बिहू|Assam|असम|E
Garba|गरबा|Gujarat|गुजरात|E
Bhangra|भांगड़ा|Punjab|पंजाब|E
Kathakali|कथकली|Kerala|केरल
Kuchipudi|कुचिपुड़ी|Andhra Pradesh|आंध्र प्रदेश
Odissi|ओडिसी|Odisha|ओडिशा|E
Bharatanatyam|भरतनाट्यम|Tamil Nadu|तमिलनाडु
Manipuri|मणिपुरी|Manipur|मणिपुर|E
Ghoomar|घूमर|Rajasthan|राजस्थान
Lavani|लावणी|Maharashtra|महाराष्ट्र
Yakshagana|यक्षगान|Karnataka|कर्नाटक|H
Sattriya|सत्रिया|Assam|असम|H
Mohiniyattam|मोहिनीअट्टम|Kerala|केरल
Giddha|गिद्धा|Punjab|पंजाब
Rouf|रऊफ़|Jammu and Kashmir|जम्मू और कश्मीर|H
Nati|नाटी|Himachal Pradesh|हिमाचल प्रदेश|H` },
  { code: 'discover', d: M, en: (a) => `On the banks of which river is ${a} situated?`, hi: (a) => `${a} किस नदी के किनारे बसा है?`,
    whyEn: (a, b) => `${a} lies on the banks of the ${b}.`, whyHi: (a, b) => `${a} ${b} नदी के किनारे बसा है।`, rows: `
Varanasi|वाराणसी|Ganga|गंगा|E
Agra|आगरा|Yamuna|यमुना|E
Ahmedabad|अहमदाबाद|Sabarmati|साबरमती
Hyderabad|हैदराबाद|Musi|मूसी|H
Srinagar|श्रीनगर|Jhelum|झेलम
Lucknow|लखनऊ|Gomti|गोमती
Jabalpur|जबलपुर|Narmada|नर्मदा
Guwahati|गुवाहाटी|Brahmaputra|ब्रह्मपुत्र|E
Cuttack|कटक|Mahanadi|महानदी
Ayodhya|अयोध्या|Sarayu|सरयू
Kota|कोटा|Chambal|चंबल
Surat|सूरत|Tapi|तापी
Vijayawada|विजयवाड़ा|Krishna|कृष्णा
Tiruchirappalli|तिरुचिरापल्ली|Kaveri|कावेरी|H
Kolkata|कोलकाता|Hooghly|हुगली
Nashik|नासिक|Godavari|गोदावरी
Ujjain|उज्जैन|Shipra|शिप्रा|H` },
  { code: 'discover', d: M, en: (a) => `Which place is known as ${a}?`, hi: (a) => `'${a}' किसे कहा जाता है?`,
    whyEn: (a, b) => `${b} is known as ${a}.`, whyHi: (a, b) => `${b} को '${a}' कहा जाता है।`, rows: `
the Pink City|गुलाबी नगर|Jaipur|जयपुर|E
the City of Lakes|झीलों की नगरी|Udaipur|उदयपुर|E
the Silicon Valley of India|भारत की सिलिकॉन वैली|Bengaluru|बेंगलुरु|E
the City of Joy|आनंद का शहर|Kolkata|कोलकाता
the Blue City|नीला शहर|Jodhpur|जोधपुर
the Golden City|स्वर्ण नगरी|Jaisalmer|जैसलमेर
the Manchester of India|भारत का मैनचेस्टर|Ahmedabad|अहमदाबाद|H
the Scotland of the East|पूर्व का स्कॉटलैंड|Shillong|शिलांग|H
the City of Nawabs|नवाबों का शहर|Lucknow|लखनऊ
the Diamond City|हीरा नगरी|Surat|सूरत
the Land of Five Rivers|पाँच नदियों की भूमि|Punjab|पंजाब|E
the Land of the Rising Sun of India|भारत में उगते सूर्य की भूमि|Arunachal Pradesh|अरुणाचल प्रदेश
the Steel City of India|भारत का इस्पात नगर|Jamshedpur|जमशेदपुर
the City of Seven Islands|सात द्वीपों का नगर|Mumbai|मुंबई|H` },
  { code: 'nature', d: M, en: (a) => `In which state or union territory is ${a}?`, hi: (a) => `${a} किस राज्य या केंद्रशासित प्रदेश में है?`,
    whyEn: (a, b) => `${a} is in ${b}.`, whyHi: (a, b) => `${a} ${b} में है।`, rows: `
Kaziranga National Park|काज़ीरंगा राष्ट्रीय उद्यान|Assam|असम|E
Gir National Park|गिर राष्ट्रीय उद्यान|Gujarat|गुजरात|E
Jim Corbett National Park|जिम कॉर्बेट राष्ट्रीय उद्यान|Uttarakhand|उत्तराखंड
Sundarbans National Park|सुंदरबन राष्ट्रीय उद्यान|West Bengal|पश्चिम बंगाल
Ranthambore National Park|रणथंभौर राष्ट्रीय उद्यान|Rajasthan|राजस्थान
Kanha National Park|कान्हा राष्ट्रीय उद्यान|Madhya Pradesh|मध्य प्रदेश
Periyar Tiger Reserve|पेरियार टाइगर रिज़र्व|Kerala|केरल
Bandipur National Park|बांदीपुर राष्ट्रीय उद्यान|Karnataka|कर्नाटक
Hemis National Park|हेमिस राष्ट्रीय उद्यान|Ladakh|लद्दाख|H
Dudhwa National Park|दुधवा राष्ट्रीय उद्यान|Uttar Pradesh|उत्तर प्रदेश
Simlipal National Park|सिमलीपाल राष्ट्रीय उद्यान|Odisha|ओडिशा
Great Himalayan National Park|ग्रेट हिमालयन राष्ट्रीय उद्यान|Himachal Pradesh|हिमाचल प्रदेश|H` },
  { code: 'sci', d: M, en: (a) => `Who is credited with ${a}?`, hi: (a) => `${a} का श्रेय किसे दिया जाता है?`,
    whyEn: (a, b) => `${b} is credited with ${a}.`, whyHi: (a, b) => `${a} का श्रेय ${b} को दिया जाता है।`, rows: `
inventing the telephone|टेलीफ़ोन के आविष्कार|Alexander Graham Bell|अलेक्ज़ेंडर ग्राहम बेल|E
inventing the practical electric bulb|व्यावहारिक बिजली के बल्ब के आविष्कार|Thomas Edison|थॉमस एडिसन
building and flying the first powered aeroplane|पहला इंजन वाला हवाई जहाज़ बनाने और उड़ाने|the Wright brothers|राइट बंधुओं|E
the printing press with movable type|चल अक्षरों वाले छापेख़ाने|Johannes Gutenberg|जोहान्स गुटेनबर्ग
designing the Analytical Engine, an early computer|आरंभिक कंप्यूटर 'एनालिटिकल इंजन' की रूपरेखा|Charles Babbage|चार्ल्स बैबेज
inventing the World Wide Web|वर्ल्ड वाइड वेब के आविष्कार|Tim Berners-Lee|टिम बर्नर्स-ली|H
inventing dynamite|डायनामाइट के आविष्कार|Alfred Nobel|अल्फ्रेड नोबेल
discovering X-rays|एक्स-किरणों की खोज|Wilhelm Röntgen|विल्हेम रॉन्टजन|H
discovering penicillin|पेनिसिलिन की खोज|Alexander Fleming|अलेक्ज़ेंडर फ़्लेमिंग
the law of gravitation|गुरुत्वाकर्षण के नियम|Isaac Newton|आइज़ैक न्यूटन|E
the theory of relativity|सापेक्षता के सिद्धांत|Albert Einstein|अल्बर्ट आइंस्टीन
discovering the Raman Effect|रमन प्रभाव की खोज|C. V. Raman|सी. वी. रमन
the first vaccine, against smallpox|चेचक के पहले टीके|Edward Jenner|एडवर्ड जेनर
discovering radium|रेडियम की खोज|Marie Curie|मैरी क्यूरी
inventing the miners' safety lamp|खनिकों के सेफ़्टी लैंप के आविष्कार|Humphry Davy|हम्फ्री डेवी|H` },
  { code: 'org', d: M, en: (a) => `Where are the headquarters of ${a}?`, hi: (a) => `${a} का मुख्यालय कहाँ है?`,
    whyEn: (a, b) => `The headquarters of ${a} are in ${b}.`, whyHi: (a, b) => `${a} का मुख्यालय ${b} में है।`, rows: `
the United Nations|संयुक्त राष्ट्र|New York|न्यूयॉर्क|E
UNESCO|यूनेस्को|Paris|पेरिस
the World Health Organization|विश्व स्वास्थ्य संगठन|Geneva|जिनेवा
the International Court of Justice|अंतरराष्ट्रीय न्यायालय|The Hague|हेग|H
the International Olympic Committee|अंतरराष्ट्रीय ओलंपिक समिति|Lausanne|लॉज़ेन|H
SAARC|सार्क|Kathmandu|काठमांडू
ASEAN|आसियान|Jakarta|जकार्ता|H
the World Bank|विश्व बैंक|Washington, D.C.|वाशिंगटन डी.सी.
the Food and Agriculture Organization|खाद्य एवं कृषि संगठन|Rome|रोम|H
FIFA|फ़ीफ़ा|Zurich|ज़्यूरिख|H
the International Cricket Council|अंतरराष्ट्रीय क्रिकेट परिषद|Dubai|दुबई` },
  { code: 'world', d: M, en: (a) => `What is the capital of ${a}?`, hi: (a) => `${a} की राजधानी क्या है?`,
    whyEn: (a, b) => `${b} is the capital of ${a}.`, whyHi: (a, b) => `${b} ${a} की राजधानी है।`, rows: `
Japan|जापान|Tokyo|टोक्यो|E
China|चीन|Beijing|बीजिंग|E
Bhutan|भूटान|Thimphu|थिंपू
Bangladesh|बांग्लादेश|Dhaka|ढाका|E
Afghanistan|अफ़ग़ानिस्तान|Kabul|काबुल
France|फ़्रांस|Paris|पेरिस|E
Russia|रूस|Moscow|मॉस्को|E
Egypt|मिस्र|Cairo|काहिरा
Australia|ऑस्ट्रेलिया|Canberra|कैनबरा
Canada|कनाडा|Ottawa|ओटावा
Brazil|ब्राज़ील|Brasília|ब्रासीलिया|H
the United Kingdom|यूनाइटेड किंगडम|London|लंदन|E
Germany|जर्मनी|Berlin|बर्लिन
Italy|इटली|Rome|रोम
Maldives|मालदीव|Malé|माले
Myanmar|म्यांमार|Naypyidaw|नेपीडॉ|H` },
  { code: 'world', d: M, en: (a) => `What is the currency of ${a}?`, hi: (a) => `${a} की मुद्रा क्या है?`,
    whyEn: (a, b) => `The currency of ${a} is the ${b}.`, whyHi: (a, b) => `${a} की मुद्रा ${b} है।`, rows: `
Japan|जापान|Yen|येन|E
the United Kingdom|यूनाइटेड किंगडम|Pound sterling|पाउंड स्टर्लिंग
China|चीन|Yuan (Renminbi)|युआन (रेनमिनबी)
Bangladesh|बांग्लादेश|Taka|टका
Russia|रूस|Rouble|रूबल
the United States|संयुक्त राज्य अमेरिका|Dollar|डॉलर|E
Saudi Arabia|सऊदी अरब|Riyal|रियाल
Bhutan|भूटान|Ngultrum|नगुलट्रम|H
Germany and France|जर्मनी और फ़्रांस|Euro|यूरो
South Africa|दक्षिण अफ़्रीका|Rand|रैंड|H
Thailand|थाईलैंड|Baht|बाट|H` },
  { code: 'sport', d: M, en: (a) => `The term ${a} is used in which game?`, hi: (a) => `शब्द ${a} किस खेल में प्रयोग होता है?`,
    whyEn: (a, b) => `${a} is a term used in ${b.toLowerCase()}.`, whyHi: (a, b) => `${a} ${b} का शब्द है।`, rows: `
'checkmate'|'चेकमेट'|Chess|शतरंज|E
'LBW' (leg before wicket)|'एलबीडब्ल्यू'|Cricket|क्रिकेट|E
'penalty corner'|'पेनल्टी कॉर्नर'|Hockey|हॉकी
'love' (a score of zero)|'लव' (शून्य अंक)|Tennis|टेनिस
'shuttlecock'|'शटलकॉक'|Badminton|बैडमिंटन|E
'slam dunk'|'स्लैम डंक'|Basketball|बास्केटबॉल
'raider'|'रेडर'|Kabaddi|कबड्डी
'birdie' and 'bogey'|'बर्डी' और 'बोगी'|Golf|गोल्फ़|H
'uppercut'|'अपरकट'|Boxing|मुक्केबाज़ी
'striker' and 'queen'|'स्ट्राइकर' और 'क्वीन'|Carrom|कैरम` },
  { code: 'sport', d: M, en: (a) => `${a} is associated with which sport?`, hi: (a) => `${a} किस खेल से जुड़ा है?`,
    whyEn: (a, b) => `${a} is a ${b.toLowerCase()} trophy or championship.`, whyHi: (a, b) => `${a} ${b} की प्रतियोगिता है।`, rows: `
The Durand Cup|ड्यूरंड कप|Football|फ़ुटबॉल
The Ranji Trophy|रणजी ट्रॉफ़ी|Cricket|क्रिकेट|E
The Thomas Cup|थॉमस कप|Badminton|बैडमिंटन
The Davis Cup|डेविस कप|Tennis|टेनिस
The Ryder Cup|राइडर कप|Golf|गोल्फ़|H
The Beighton Cup|बेटन कप|Hockey|हॉकी|H
The Wimbledon Championships|विंबलडन चैंपियनशिप|Tennis|टेनिस|E` },
  { code: 'sport', d: M, en: (a) => `How many players of one team are on the field (or court) at a time in ${a}?`,
    hi: (a) => `${a} में एक टीम के कितने खिलाड़ी एक समय में मैदान (या कोर्ट) पर होते हैं?`,
    whyEn: (a, b) => `In ${a}, a team has ${b} players on the field at a time.`, whyHi: (a, b) => `${a} में एक समय में एक टीम के ${b} खिलाड़ी मैदान पर होते हैं।`, rows: `
football|फ़ुटबॉल|11|11|E
volleyball|वॉलीबॉल|6|6
basketball|बास्केटबॉल|5|5
kabaddi|कबड्डी|7|7
polo|पोलो|4|4|H` },
  { code: 'def', d: H, en: (a) => `Where is ${a} located?`, hi: (a) => `${a} कहाँ स्थित है?`,
    whyEn: (a, b) => `${a} is at ${b}.`, whyHi: (a, b) => `${a} ${b} में है।`, rows: `
the National Defence Academy|राष्ट्रीय रक्षा अकादमी|Khadakwasla (Pune)|खड़कवासला (पुणे)|M
the Indian Military Academy|भारतीय सैन्य अकादमी|Dehradun|देहरादून|M
the Indian Naval Academy|भारतीय नौसेना अकादमी|Ezhimala (Kerala)|एझिमला (केरल)
the Air Force Academy|वायु सेना अकादमी|Dundigal (Hyderabad)|डुंडीगल (हैदराबाद)
the Defence Services Staff College|रक्षा सेवा स्टाफ़ कॉलेज|Wellington (Tamil Nadu)|वेलिंगटन (तमिलनाडु)` },
  { code: 'def', d: H, en: (a) => `In the Indian Navy, the rank equal to the Army's ${a} is`, hi: (a) => `थल सेना के ${a} के बराबर नौसेना का पद कौन-सा है?`,
    whyEn: (a, b) => `An Army ${a} is equal in rank to a Navy ${b}.`, whyHi: (a, b) => `थल सेना का ${a} नौसेना के ${b} के बराबर है।`, rows: `
Captain|कैप्टन|Lieutenant|लेफ़्टिनेंट
Major|मेजर|Lieutenant Commander|लेफ़्टिनेंट कमांडर
Lieutenant Colonel|लेफ़्टिनेंट कर्नल|Commander|कमांडर
Colonel|कर्नल|Captain|कैप्टन
Brigadier|ब्रिगेडियर|Commodore|कमोडोर
General|जनरल|Admiral|एडमिरल|M` },
  { code: 'dates', d: M, en: (a) => `When is ${a} observed?`, hi: (a) => `${a} कब मनाया जाता है?`,
    whyEn: (a, b) => `${a} is observed on ${b}.`, whyHi: (a, b) => `${a} ${b} को मनाया जाता है।`, rows: `
World Wildlife Day|विश्व वन्यजीव दिवस|3 March|3 मार्च
National Girl Child Day|राष्ट्रीय बालिका दिवस|24 January|24 जनवरी
Martyrs' Day (Mahatma Gandhi's death anniversary)|शहीद दिवस (महात्मा गांधी की पुण्यतिथि)|30 January|30 जनवरी|E
World Book Day|विश्व पुस्तक दिवस|23 April|23 अप्रैल|H
World Population Day|विश्व जनसंख्या दिवस|11 July|11 जुलाई
World Ozone Day|विश्व ओज़ोन दिवस|16 September|16 सितंबर|H
National Unity Day (Sardar Patel's birthday)|राष्ट्रीय एकता दिवस (सरदार पटेल का जन्मदिन)|31 October|31 अक्टूबर
National Education Day (Maulana Azad's birthday)|राष्ट्रीय शिक्षा दिवस (मौलाना आज़ाद का जन्मदिन)|11 November|11 नवंबर
World AIDS Day|विश्व एड्स दिवस|1 December|1 दिसंबर
Human Rights Day|मानवाधिकार दिवस|10 December|10 दिसंबर
National Mathematics Day (Ramanujan's birthday)|राष्ट्रीय गणित दिवस (रामानुजन का जन्मदिन)|22 December|22 दिसंबर
National Voters' Day|राष्ट्रीय मतदाता दिवस|25 January|25 जनवरी
World Hindi Day|विश्व हिंदी दिवस|10 January|10 जनवरी
International Women's Day|अंतरराष्ट्रीय महिला दिवस|8 March|8 मार्च|E
International Mother Language Day|अंतरराष्ट्रीय मातृभाषा दिवस|21 February|21 फ़रवरी|H
Engineers' Day in India|भारत में अभियंता दिवस|15 September|15 सितंबर|H
National Doctors' Day in India|भारत में राष्ट्रीय चिकित्सक दिवस|1 July|1 जुलाई|H
World Food Day|विश्व खाद्य दिवस|16 October|16 अक्टूबर
World Tourism Day|विश्व पर्यटन दिवस|27 September|27 सितंबर|H
World Oceans Day|विश्व महासागर दिवस|8 June|8 जून|H
National Technology Day|राष्ट्रीय प्रौद्योगिकी दिवस|11 May|11 मई|H
Good Governance Day|सुशासन दिवस|25 December|25 दिसंबर|H` },
  { code: 'culture', d: M, en: (a) => `${a} was famous for playing which instrument?`, hi: (a) => `${a} किस वाद्य यंत्र को बजाने के लिए प्रसिद्ध थे?`,
    whyEn: (a, b) => `${a} was a master of the ${b.toLowerCase()}.`, whyHi: (a, b) => `${a} ${b} के प्रसिद्ध वादक थे।`, rows: `
Ustad Bismillah Khan|उस्ताद बिस्मिल्लाह ख़ान|Shehnai|शहनाई|E
Pandit Ravi Shankar|पंडित रवि शंकर|Sitar|सितार|E
Ustad Zakir Hussain|उस्ताद ज़ाकिर हुसैन|Tabla|तबला|E
Pandit Shivkumar Sharma|पंडित शिवकुमार शर्मा|Santoor|संतूर
Ustad Ali Akbar Khan|उस्ताद अली अकबर ख़ान|Sarod|सरोद|H
Ustad Vilayat Khan|उस्ताद विलायत ख़ान|Sitar|सितार|H
U. Srinivas|यू. श्रीनिवास|Mandolin|मैंडोलिन|H` },
  { code: 'people', d: M, en: (a) => `Who is known as ${a}?`, hi: (a) => `${a} के नाम से कौन प्रसिद्ध है?`,
    whyEn: (a, b) => `${b} is known as ${a}.`, whyHi: (a, b) => `${b} को ${a} कहा जाता है।`, rows: `
the Father of the Nation|राष्ट्रपिता|Mahatma Gandhi|महात्मा गांधी|E
the Iron Man of India|भारत के लौह पुरुष|Sardar Vallabhbhai Patel|सरदार वल्लभभाई पटेल|E
the Nightingale of India|भारत कोकिला|Sarojini Naidu|सरोजिनी नायडू
Netaji|नेताजी|Subhas Chandra Bose|सुभाषचंद्र बोस|E
Lokmanya|लोकमान्य|Bal Gangadhar Tilak|बाल गंगाधर तिलक
Punjab Kesari|पंजाब केसरी|Lala Lajpat Rai|लाला लाजपत राय
Frontier Gandhi|सीमांत गांधी|Khan Abdul Ghaffar Khan|ख़ान अब्दुल ग़फ़्फ़ार ख़ान
Deshbandhu|देशबंधु|Chittaranjan Das|चित्तरंजन दास|H
Mahamana|महामना|Madan Mohan Malaviya|मदन मोहन मालवीय|H
Gurudev|गुरुदेव|Rabindranath Tagore|रवींद्रनाथ टैगोर
the Flying Sikh|उड़न सिख|Milkha Singh|मिल्खा सिंह|E
the Wizard of Hockey|हॉकी के जादूगर|Major Dhyan Chand|मेजर ध्यानचंद|E
the Little Master|लिटिल मास्टर|Sunil Gavaskar|सुनील गावस्कर
the Grand Old Man of India|भारत के 'ग्रैंड ओल्ड मैन'|Dadabhai Naoroji|दादाभाई नौरोजी|H
the Missile Man of India|भारत के मिसाइल मैन|A. P. J. Abdul Kalam|ए. पी. जे. अब्दुल कलाम|E
the Payyoli Express|'पय्योली एक्सप्रेस'|P. T. Usha|पी. टी. उषा` },
  { code: 'animals', d: E, en: (a) => `The home of a ${a} is called a`, hi: (a) => `${a} के घर को क्या कहते हैं?`,
    whyEn: (a, b) => `A ${a} lives in a ${b}.`, whyHi: (a, b) => `${a} ${b} में रहता है।`, rows: `
bee|मधुमक्खी|hive|छत्ता
lion|शेर|den|माँद
horse|घोड़ा|stable|अस्तबल
spider|मकड़ी|web|जाला
rabbit|खरगोश|burrow|बिल
bird|पक्षी|nest|घोंसला
dog|कुत्ता|kennel|केनेल (कुत्ताघर)
pig|सूअर|sty|सुअरबाड़ा|M
eagle|बाज|eyrie|ऊँची चट्टान का घोंसला (आइरी)|H` },
  { code: 'young', d: E, en: (a) => `The young one of a ${a} is called a`, hi: (a) => `${a} के बच्चे को अंग्रेज़ी में क्या कहते हैं?`,
    whyEn: (a, b) => `The young one of a ${a} is a ${b}.`, whyHi: (a, b) => `${a} के बच्चे को अंग्रेज़ी में ${b} कहते हैं।`, rows: `
kangaroo|कंगारू|joey|जोई (joey)|M
frog|मेंढक|tadpole|टैडपोल (tadpole)|M
butterfly|तितली|caterpillar|कैटरपिलर (caterpillar)|M
swan|हंस|cygnet|सिग्नेट (cygnet)|H
owl|उल्लू|owlet|ऑउलेट (owlet)|H
eagle|बाज|eaglet|ईगलेट (eaglet)|H
deer|हिरण|fawn|फ़ॉन (fawn)
horse|घोड़ा|foal|फ़ोल (foal)
cow|गाय|calf|काफ़ (calf)
sheep|भेड़|lamb|लैंब (lamb)
dog|कुत्ता|puppy|पपी (puppy)
cat|बिल्ली|kitten|किटन (kitten)
lion|शेर|cub|कब (cub)` },
  { code: 'energy', d: H, en: (a) => `${a} is built on which river?`, hi: (a) => `${a} किस नदी पर बना है?`,
    whyEn: (a, b) => `${a} is on the ${b}.`, whyHi: (a, b) => `${a} ${b} नदी पर बना है।`, rows: `
The Bhakra Nangal Dam|भाखड़ा नांगल बाँध|Sutlej|सतलुज|M
The Tehri Dam|टिहरी बाँध|Bhagirathi|भागीरथी
The Hirakud Dam|हीराकुड बाँध|Mahanadi|महानदी|M
The Sardar Sarovar Dam|सरदार सरोवर बाँध|Narmada|नर्मदा|M
The Nagarjuna Sagar Dam|नागार्जुन सागर बाँध|Krishna|कृष्णा
The Mettur Dam|मेट्टूर बाँध|Kaveri|कावेरी
The Gandhi Sagar Dam|गांधी सागर बाँध|Chambal|चंबल` },
  { code: 'harvest', d: H, en: (a) => `The traditional water-harvesting system '${a}' is found in which state?`, hi: (a) => `पारंपरिक जल-संचयन प्रणाली '${a}' किस राज्य में पाई जाती है?`,
    whyEn: (a, b) => `'${a}' is a traditional water-harvesting system of ${b}.`, whyHi: (a, b) => `'${a}' ${b} की पारंपरिक जल-संचयन प्रणाली है।`, rows: `
Zabo|ज़ाबो|Nagaland|नागालैंड
Bamboo drip irrigation|बाँस ड्रिप सिंचाई|Meghalaya|मेघालय|M
Johad|जोहड़|Rajasthan|राजस्थान|M
Eri|एरी|Tamil Nadu|तमिलनाडु
Kul|कूल|Himachal Pradesh|हिमाचल प्रदेश
Ahar-pyne|आहर-पइन|Bihar|बिहार` },
  { code: 'tribal', d: M, en: (a) => `The ${a} people mainly live in which state or union territory?`, hi: (a) => `${a} जनजाति के लोग मुख्य रूप से किस राज्य या केंद्रशासित प्रदेश में रहते हैं?`,
    whyEn: (a, b) => `The ${a} live mainly in ${b}.`, whyHi: (a, b) => `${a} जनजाति मुख्य रूप से ${b} में रहती है।`, rows: `
Toda|टोडा|Tamil Nadu (the Nilgiri hills)|तमिलनाडु (नीलगिरि पहाड़ियाँ)
Jarawa|जारवा|Andaman and Nicobar Islands|अंडमान और निकोबार द्वीपसमूह
Khasi|खासी|Meghalaya|मेघालय
Gaddi|गद्दी|Himachal Pradesh|हिमाचल प्रदेश|H
Apatani|आपातानी|Arunachal Pradesh|अरुणाचल प्रदेश|H
Bodo|बोडो|Assam|असम
Mizo|मिज़ो|Mizoram|मिज़ोरम` },
  { code: 'books', d: M, en: (a) => `Who wrote '${a}'?`, hi: (a) => `'${a}' किसने लिखी?`,
    whyEn: (a, b) => `'${a}' was written by ${b}.`, whyHi: (a, b) => `'${a}' ${b} ने लिखी।`, rows: `
Gitanjali|गीतांजलि|Rabindranath Tagore|रवींद्रनाथ टैगोर|E
Godan|गोदान|Munshi Premchand|मुंशी प्रेमचंद
The Discovery of India|डिस्कवरी ऑफ़ इंडिया|Jawaharlal Nehru|जवाहरलाल नेहरू
The Story of My Experiments with Truth|सत्य के प्रयोग|Mahatma Gandhi|महात्मा गांधी|E
Wings of Fire|विंग्स ऑफ़ फ़ायर|A. P. J. Abdul Kalam|ए. पी. जे. अब्दुल कलाम
Panchatantra|पंचतंत्र|Vishnu Sharma|विष्णु शर्मा
Malgudi Days|मालगुडी डेज़|R. K. Narayan|आर. के. नारायण
Kamayani|कामायनी|Jaishankar Prasad|जयशंकर प्रसाद|H
Madhushala|मधुशाला|Harivansh Rai Bachchan|हरिवंश राय बच्चन|H
Anandamath|आनंदमठ|Bankim Chandra Chattopadhyay|बंकिमचंद्र चट्टोपाध्याय|H
The Jungle Book|द जंगल बुक|Rudyard Kipling|रुडयार्ड किपलिंग
Arthashastra|अर्थशास्त्र|Kautilya (Chanakya)|कौटिल्य (चाणक्य)` },
  { code: 'monu', d: M, en: (a) => `${a} is in which city?`, hi: (a) => `${a} किस शहर में है?`,
    whyEn: (a, b) => `${a} is in ${b}.`, whyHi: (a, b) => `${a} ${b} में है।`, rows: `
The Charminar|चारमीनार|Hyderabad|हैदराबाद|E
The Gateway of India|गेटवे ऑफ़ इंडिया|Mumbai|मुंबई|E
The Hawa Mahal|हवा महल|Jaipur|जयपुर|E
The Golden Temple (Harmandir Sahib)|स्वर्ण मंदिर (हरमंदिर साहिब)|Amritsar|अमृतसर|E
The Victoria Memorial|विक्टोरिया मेमोरियल|Kolkata|कोलकाता
The Gol Gumbaz|गोल गुंबद|Vijayapura (Bijapur)|विजयपुरा (बीजापुर)|H
The Meenakshi Temple|मीनाक्षी मंदिर|Madurai|मदुरै
The Buland Darwaza|बुलंद दरवाज़ा|Fatehpur Sikri|फ़तेहपुर सीकरी
The Taj Mahal|ताजमहल|Agra|आगरा|E
The Qutb Minar|क़ुतुब मीनार|Delhi|दिल्ली|E
The Mysore Palace|मैसूर महल|Mysuru|मैसूरु
The Lingaraja Temple|लिंगराज मंदिर|Bhubaneswar|भुवनेश्वर|H` },
  { code: 'dev', d: M, en: (a) => `Which instrument measures ${a}?`, hi: (a) => `${a} किस यंत्र से मापा जाता है?`,
    whyEn: (a, b) => `A ${b.toLowerCase()} measures ${a}.`, whyHi: (a, b) => `${a} ${b} से मापा जाता है।`, rows: `
atmospheric pressure|वायुमंडलीय दाब|Barometer|बैरोमीटर
the speed of the wind|हवा की गति|Anemometer|एनीमोमीटर|H
humidity in the air|हवा की नमी (आर्द्रता)|Hygrometer|हाइग्रोमीटर|H
the purity of milk|दूध की शुद्धता|Lactometer|लैक्टोमीटर
electric current|विद्युत धारा|Ammeter|एमीटर
rainfall|वर्षा|Rain gauge|वर्षामापी
blood pressure|रक्तचाप|Sphygmomanometer|स्फ़िग्मोमैनोमीटर|H
the height of an aircraft above sea level|समुद्र तल से विमान की ऊँचाई|Altimeter|अल्टीमीटर|H
earthquake waves|भूकंप की तरंगें|Seismograph|सिस्मोग्राफ़|H
the distance a vehicle has travelled|वाहन द्वारा तय की गई दूरी|Odometer|ओडोमीटर` },
  { code: 'atom', d: H, en: (a) => `The ${a} atomic power station is in which state?`, hi: (a) => `${a} परमाणु बिजलीघर किस राज्य में है?`,
    whyEn: (a, b) => `The ${a} atomic power station is in ${b}.`, whyHi: (a, b) => `${a} परमाणु बिजलीघर ${b} में है।`, rows: `
Tarapur|तारापुर|Maharashtra|महाराष्ट्र|M
Kudankulam|कुडनकुलम|Tamil Nadu|तमिलनाडु|M
Narora|नरोरा|Uttar Pradesh|उत्तर प्रदेश
Kaiga|कैगा|Karnataka|कर्नाटक
Kakrapar|काकरापार|Gujarat|गुजरात
Rawatbhata|रावतभाटा|Rajasthan|राजस्थान` },
  { code: 'award', d: M, en: (a) => `The ${a} is given for excellence in`, hi: (a) => `${a} किस क्षेत्र में उत्कृष्टता के लिए दिया जाता है?`,
    whyEn: (a, b) => `The ${a} is an award for ${b.toLowerCase()}.`, whyHi: (a, b) => `${a} ${b} के क्षेत्र का पुरस्कार है।`, rows: `
Jnanpith Award|ज्ञानपीठ पुरस्कार|Literature|साहित्य|E
Dadasaheb Phalke Award|दादासाहेब फाल्के पुरस्कार|Cinema|सिनेमा|E
Arjuna Award|अर्जुन पुरस्कार|Sports|खेल|E
Dronacharya Award|द्रोणाचार्य पुरस्कार|Coaching in sports|खेल प्रशिक्षण
Sangeet Natak Akademi Award|संगीत नाटक अकादमी पुरस्कार|Music, dance and drama|संगीत, नृत्य और नाटक
Shanti Swarup Bhatnagar Prize|शांति स्वरूप भटनागर पुरस्कार|Science|विज्ञान|H` },
  { code: 'food', d: M, en: (a) => `The festival ${a} is mainly celebrated in which state?`, hi: (a) => `त्योहार '${a}' मुख्य रूप से किस राज्य में मनाया जाता है?`,
    whyEn: (a, b) => `${a} is a major festival of ${b}.`, whyHi: (a, b) => `${a} ${b} का प्रमुख त्योहार है।`, rows: `
Onam|ओणम|Kerala|केरल|E
Pongal|पोंगल|Tamil Nadu|तमिलनाडु|E
Chhath|छठ|Bihar|बिहार|E
Hornbill Festival|हॉर्नबिल महोत्सव|Nagaland|नागालैंड|H
Lohri|लोहड़ी|Punjab|पंजाब
Gudi Padwa|गुड़ी पड़वा|Maharashtra|महाराष्ट्र
Durga Puja|दुर्गा पूजा|West Bengal|पश्चिम बंगाल
Wangala|वांगला|Meghalaya|मेघालय|H
Ugadi|उगादि|Karnataka|कर्नाटक` },
];

// Single questions: code|difficulty|EN prompt|EN correct|EN wrong;…|HI prompt|HI correct|HI wrong;…|EN why|HI why
const SINGLE = `
st|M|Which state is known as the 'Spice Garden of India'?|Kerala|Punjab; Rajasthan; Bihar|किस राज्य को 'भारत का मसाला उद्यान' कहा जाता है?|केरल|पंजाब; राजस्थान; बिहार|Kerala grows pepper, cardamom and other spices.|केरल में काली मिर्च, इलायची और अन्य मसाले उगते हैं।
st|M|Which state is called the 'Rice Bowl of India'?|Chhattisgarh|Punjab; Kerala; Rajasthan|किस राज्य को 'भारत का धान का कटोरा' कहा जाता है?|छत्तीसगढ़|पंजाब; केरल; राजस्थान|Chhattisgarh grows large amounts of rice.|छत्तीसगढ़ में बहुत अधिक धान उगता है।
st|M|Which state shares its borders with the largest number of other states?|Uttar Pradesh|Kerala; Goa; Sikkim|किस राज्य की सीमाएँ सबसे अधिक राज्यों से मिलती हैं?|उत्तर प्रदेश|केरल; गोवा; सिक्किम|Uttar Pradesh borders eight states and the National Capital Territory of Delhi.|उत्तर प्रदेश की सीमा आठ राज्यों और दिल्ली से मिलती है।
st|H|Which state has the longest coastline in India?|Gujarat|Kerala; Odisha; Goa|भारत में सबसे लंबी तटरेखा किस राज्य की है?|गुजरात|केरल; ओडिशा; गोवा|Gujarat has the longest coastline of all the states.|गुजरात की तटरेखा सभी राज्यों में सबसे लंबी है।
ut|M|Port Blair, now renamed Sri Vijaya Puram, is the capital of|Andaman and Nicobar Islands|Lakshadweep; Puducherry; Daman and Diu|पोर्ट ब्लेयर, जिसका नया नाम श्री विजयपुरम है, किसकी राजधानी है?|अंडमान और निकोबार द्वीपसमूह|लक्षद्वीप; पुदुचेरी; दमन और दीव|The city was renamed in 2024.|शहर का नाम 2024 में बदला गया।
ut|M|Leh is the main town and capital of the union territory of|Ladakh|Jammu and Kashmir; Himachal Pradesh; Sikkim|लेह किस केंद्रशासित प्रदेश का मुख्य नगर और राजधानी है?|लद्दाख|जम्मू और कश्मीर; हिमाचल प्रदेश; सिक्किम|Ladakh became a union territory in 2019.|लद्दाख 2019 में केंद्रशासित प्रदेश बना।
culture|M|Madhubani painting is a folk art of|Bihar|Gujarat; Kerala; Punjab|मधुबनी चित्रकला किस राज्य की लोक कला है?|बिहार|गुजरात; केरल; पंजाब|It comes from the Mithila region of Bihar.|यह बिहार के मिथिला क्षेत्र की कला है।
culture|M|Warli painting is a tribal art of|Maharashtra|Bihar; Assam; Tamil Nadu|वारली चित्रकला किस राज्य की जनजातीय कला है?|महाराष्ट्र|बिहार; असम; तमिलनाडु|Warli artists paint with white on mud walls.|वारली कलाकार मिट्टी की दीवारों पर सफ़ेद रंग से चित्र बनाते हैं।
culture|H|Pattachitra, painting on cloth, is a traditional art of|Odisha|Punjab; Rajasthan; Goa|कपड़े पर बनने वाली पट्टचित्र किस राज्य की पारंपरिक कला है?|ओडिशा|पंजाब; राजस्थान; गोवा|It often shows stories of Lord Jagannath.|इसमें प्रायः भगवान जगन्नाथ की कथाएँ होती हैं।
culture|M|Kathak, one of India's classical dances, developed mainly in|Uttar Pradesh|Kerala; Manipur; Tamil Nadu|भारत का शास्त्रीय नृत्य कथक मुख्य रूप से कहाँ विकसित हुआ?|उत्तर प्रदेश|केरल; मणिपुर; तमिलनाडु|Lucknow and Banaras are among its centres.|लखनऊ और बनारस इसके प्रमुख केंद्र हैं।
sport|M|The Dronacharya Award is given to outstanding|sports coaches|players; umpires; sports journalists|द्रोणाचार्य पुरस्कार किसे दिया जाता है?|उत्कृष्ट खेल प्रशिक्षकों को|खिलाड़ियों को; अंपायरों को; खेल पत्रकारों को|It honours coaches who train medal winners.|यह पदक विजेताओं को तैयार करने वाले प्रशिक्षकों को दिया जाता है।
sport|M|Neeraj Chopra won India's first Olympic gold medal in athletics in which event?|Javelin throw|High jump; 100 m race; Discus throw|नीरज चोपड़ा ने एथलेटिक्स में भारत का पहला ओलंपिक स्वर्ण पदक किस स्पर्धा में जीता?|भाला फेंक|ऊँची कूद; 100 मीटर दौड़; चक्का फेंक|He won it at the Tokyo Olympics (held in 2021).|उन्होंने यह टोक्यो ओलंपिक (2021 में आयोजित) में जीता।
germ|E|The process by which a seed begins to grow into a young plant is called|germination|pollination; dispersal; transpiration|बीज से नन्हे पौधे के निकलने की प्रक्रिया क्या कहलाती है?|अंकुरण|परागण; प्रकीर्णन; वाष्पोत्सर्जन|A seed needs water, air and warmth to germinate.|अंकुरण के लिए बीज को पानी, हवा और उचित ताप चाहिए।
germ|M|Seeds of the xanthium (gokhru) plant have hooks so that they are dispersed by|animals|wind; water; explosion|गोखरू के बीजों में काँटे होते हैं, ताकि उनका प्रकीर्णन किसके द्वारा हो?|जानवरों द्वारा|हवा द्वारा; पानी द्वारा; फटकर|The hooks stick to the fur of animals.|काँटे जानवरों के बालों में चिपक जाते हैं।
germ|M|Lotus seeds are dispersed mainly by|water|wind; animals; birds only|कमल के बीजों का प्रकीर्णन मुख्य रूप से किसके द्वारा होता है?|पानी द्वारा|हवा द्वारा; जानवरों द्वारा; केवल पक्षियों द्वारा|They float on water to new places.|वे पानी पर तैरकर नई जगहों तक पहुँचते हैं।
germ|M|Seeds of the balsam (gulmehendi) plant are dispersed by|bursting of the pods|wind; water; animals|गुलमेहंदी के बीज कैसे बिखरते हैं?|फलियों के फटने से|हवा से; पानी से; जानवरों से|The ripe pods burst and throw the seeds away.|पकी फलियाँ फटकर बीजों को दूर फेंक देती हैं।
senses|M|Which bird can see objects far away clearly while flying high in the sky?|Eagle|Hen; Owl in daylight; Peacock|कौन-सा पक्षी ऊँचाई पर उड़ते हुए भी दूर की चीज़ें साफ़ देख लेता है?|बाज (चील)|मुर्गी; दिन में उल्लू; मोर|Eagles have very sharp eyesight.|बाज की दृष्टि बहुत तेज़ होती है।
senses|M|Bats find their way in the dark using|echoes of sounds they make|bright eyes; smell only; the Moon's light|चमगादड़ अँधेरे में रास्ता कैसे खोजते हैं?|अपनी आवाज़ की गूँज से|तेज़ आँखों से; केवल गंध से; चाँद की रोशनी से|They make high sounds and listen to the echoes.|वे ऊँची आवाज़ निकालकर उसकी गूँज सुनते हैं।
senses|M|Ants find their way back to their home by following|a smell left by other ants|the Sun only; sounds; colours|चींटियाँ अपने घर का रास्ता कैसे खोजती हैं?|दूसरी चींटियों द्वारा छोड़ी गई गंध से|केवल सूर्य से; आवाज़ों से; रंगों से|Ants leave a smell trail for others to follow.|चींटियाँ रास्ते पर गंध छोड़ती हैं जिसे दूसरी चींटियाँ पहचानती हैं।
senses|H|Which animal sleeps standing up and also lies down for deep sleep?|Horse|Cat; Bat; Snake|कौन-सा जानवर खड़े-खड़े सो सकता है और गहरी नींद के लिए लेटता भी है?|घोड़ा|बिल्ली; चमगादड़; साँप|Locking leg joints let horses doze while standing.|घोड़े के पैरों के जोड़ उसे खड़े-खड़े झपकी लेने देते हैं।
discover|M|Which is the longest river flowing only within India?|Ganga|Indus; Brahmaputra; Narmada|पूरी तरह भारत में बहने वाली सबसे लंबी नदी कौन-सी है?|गंगा|सिंधु; ब्रह्मपुत्र; नर्मदा|The Ganga flows about 2,500 km, though it enters Bangladesh at its end.|गंगा लगभग 2,500 किमी बहती है, यद्यपि अंत में बांग्लादेश में प्रवेश करती है।
mount|M|Which is the highest mountain range in the world?|The Himalayas|The Aravallis; The Western Ghats; The Vindhyas|विश्व की सबसे ऊँची पर्वत-शृंखला कौन-सी है?|हिमालय|अरावली; पश्चिमी घाट; विंध्याचल|Mount Everest is in the Himalayas.|माउंट एवरेस्ट हिमालय में है।
mount|H|Which is the highest mountain peak of South India?|Anamudi|Doddabetta; Kangchenjunga; Guru Shikhar|दक्षिण भारत की सबसे ऊँची पर्वत-चोटी कौन-सी है?|अनामुडी|दोड्डाबेट्टा; कंचनजंगा; गुरु शिखर|Anamudi (2,695 m) is in Kerala.|अनामुडी (2,695 मी) केरल में है।
mount|M|Guru Shikhar, the highest peak of the Aravallis, is in|Rajasthan|Gujarat; Haryana; Madhya Pradesh|अरावली की सबसे ऊँची चोटी गुरु शिखर किस राज्य में है?|राजस्थान|गुजरात; हरियाणा; मध्य प्रदेश|It is near Mount Abu.|यह माउंट आबू के पास है।
cook|M|Pickles stay good for a long time because of|salt, oil and spices|sugar only; water; colour|अचार लंबे समय तक ख़राब क्यों नहीं होता?|नमक, तेल और मसालों के कारण|केवल चीनी के कारण; पानी के कारण; रंग के कारण|These stop the growth of germs.|ये कीटाणुओं को बढ़ने नहीं देते।
cook|M|Jam and murabba are preserved with|sugar|salt only; water; vinegar only|जैम और मुरब्बे को किससे सुरक्षित रखा जाता है?|चीनी से|केवल नमक से; पानी से; केवल सिरके से|A lot of sugar stops microbes from growing.|अधिक चीनी कीटाणुओं को बढ़ने नहीं देती।
dig|M|Saliva helps to change which food into sugar?|Starch (as in rice and roti)|Protein; Fat; Water|लार भोजन के किस भाग को शर्करा में बदलने में मदद करती है?|स्टार्च (जैसे चावल, रोटी)|प्रोटीन; वसा; पानी|Chewing rice for long makes it taste sweet.|चावल को देर तक चबाने पर वह मीठा लगने लगता है।
wcycle|M|Water turning into vapour when heated by the Sun is called|evaporation|condensation; precipitation; freezing|सूर्य की गर्मी से पानी का भाप बनना क्या कहलाता है?|वाष्पीकरण|संघनन; वर्षण; हिमीकरण|Evaporation is the first step of the water cycle.|वाष्पीकरण जल-चक्र का पहला चरण है।
wcycle|M|Water vapour cooling to form tiny drops in clouds is called|condensation|evaporation; melting; boiling|भाप के ठंडा होकर बादलों में छोटी-छोटी बूँदें बनाने को क्या कहते हैं?|संघनन|वाष्पीकरण; पिघलना; उबलना|Condensation forms clouds.|संघनन से बादल बनते हैं।
wexp|E|An object that sinks in water is|a stone|a dry leaf; a cork; a plastic ball|पानी में डूबने वाली वस्तु कौन-सी है?|पत्थर|सूखा पत्ता; कॉर्क; प्लास्टिक की गेंद|A stone is heavier than the water it pushes aside.|पत्थर अपने द्वारा हटाए गए पानी से भारी होता है।
wexp|M|Which of these dissolves in water?|Salt|Sand; Chalk powder; Sawdust|इनमें से कौन-सा पानी में घुल जाता है?|नमक|रेत; चॉक का चूरा; लकड़ी का बुरादा|Salt dissolves; sand and sawdust do not.|नमक घुल जाता है; रेत और बुरादा नहीं घुलते।
wexp|M|A raw egg sinks in plain water but floats when|a lot of salt is dissolved in the water|the water is cold; the egg is painted; the water is stirred|सादे पानी में डूबने वाला कच्चा अंडा कब तैरने लगता है?|जब पानी में बहुत नमक घोल दिया जाए|जब पानी ठंडा हो; जब अंडा रंग दिया जाए; जब पानी हिलाया जाए|Salt water is denser and pushes the egg up.|नमक का पानी अधिक घना होता है और अंडे को ऊपर धकेलता है।
dates|M|Teachers' Day in India is celebrated on 5 September, the birthday of|Dr Sarvepalli Radhakrishnan|Dr Rajendra Prasad; Dr Zakir Husain; Dr A. P. J. Abdul Kalam|शिक्षक दिवस 5 सितंबर को किसके जन्मदिन पर मनाया जाता है?|डॉ. सर्वपल्ली राधाकृष्णन|डॉ. राजेंद्र प्रसाद; डॉ. ज़ाकिर हुसैन; डॉ. ए. पी. जे. अब्दुल कलाम|He was a great teacher and India's second President.|वे महान शिक्षक और भारत के दूसरे राष्ट्रपति थे।
dates|M|Children's Day in India is celebrated on 14 November, the birthday of|Jawaharlal Nehru|Mahatma Gandhi; Lal Bahadur Shastri; Indira Gandhi|बाल दिवस 14 नवंबर को किसके जन्मदिन पर मनाया जाता है?|जवाहरलाल नेहरू|महात्मा गांधी; लाल बहादुर शास्त्री; इंदिरा गांधी|Children called him Chacha Nehru.|बच्चे उन्हें चाचा नेहरू कहते थे।
dates|M|National Sports Day (29 August) marks the birthday of|Major Dhyan Chand|Milkha Singh; Sachin Tendulkar; P. T. Usha|राष्ट्रीय खेल दिवस (29 अगस्त) किसके जन्मदिन पर मनाया जाता है?|मेजर ध्यानचंद|मिल्खा सिंह; सचिन तेंदुलकर; पी. टी. उषा|He was a hockey legend.|वे हॉकी के महान खिलाड़ी थे।
dates|E|World Environment Day is observed on|5 June|22 April; 21 March; 16 September|विश्व पर्यावरण दिवस कब मनाया जाता है?|5 जून|22 अप्रैल; 21 मार्च; 16 सितंबर|It has been observed since 1974.|यह 1974 से मनाया जा रहा है।
dates|M|Earth Day is observed on|22 April|5 June; 1 May; 22 March|पृथ्वी दिवस कब मनाया जाता है?|22 अप्रैल|5 जून; 1 मई; 22 मार्च|It was first observed in 1970.|यह पहली बार 1970 में मनाया गया।
dates|M|World Water Day is observed on|22 March|22 April; 5 June; 11 July|विश्व जल दिवस कब मनाया जाता है?|22 मार्च|22 अप्रैल; 5 जून; 11 जुलाई|It reminds us to save water.|यह हमें जल बचाने की याद दिलाता है।
dates|M|Indian Army Day is observed on|15 January|8 October; 4 December; 26 July|भारतीय सेना दिवस कब मनाया जाता है?|15 जनवरी|8 अक्टूबर; 4 दिसंबर; 26 जुलाई|Air Force Day is 8 October and Navy Day 4 December.|वायु सेना दिवस 8 अक्टूबर और नौसेना दिवस 4 दिसंबर को है।
dates|M|Indian Navy Day is observed on|4 December|15 January; 8 October; 26 January|भारतीय नौसेना दिवस कब मनाया जाता है?|4 दिसंबर|15 जनवरी; 8 अक्टूबर; 26 जनवरी|It marks the Navy's attack on Karachi harbour in 1971.|यह 1971 में कराची बंदरगाह पर नौसेना के हमले की याद में है।
dates|M|Indian Air Force Day is observed on|8 October|4 December; 15 January; 15 August|भारतीय वायु सेना दिवस कब मनाया जाता है?|8 अक्टूबर|4 दिसंबर; 15 जनवरी; 15 अगस्त|The Air Force was set up on 8 October 1932.|वायु सेना की स्थापना 8 अक्टूबर 1932 को हुई।
dates|M|Kargil Vijay Diwas is observed on|26 July|15 January; 16 December; 8 October|कारगिल विजय दिवस कब मनाया जाता है?|26 जुलाई|15 जनवरी; 16 दिसंबर; 8 अक्टूबर|It marks victory in the Kargil War of 1999.|यह 1999 के कारगिल युद्ध में विजय की याद में है।
earth|E|Which is the largest planet of the solar system?|Jupiter|Saturn; Earth; Neptune|सौरमंडल का सबसे बड़ा ग्रह कौन-सा है?|बृहस्पति|शनि; पृथ्वी; वरुण|Jupiter is the largest planet.|बृहस्पति सौरमंडल का सबसे बड़ा ग्रह है।
earth|E|Which planet is nearest to the Sun?|Mercury|Venus; Mars; Earth|सूर्य के सबसे निकट कौन-सा ग्रह है?|बुध|शुक्र; मंगल; पृथ्वी|Mercury is the planet closest to the Sun.|बुध सूर्य के सबसे निकट का ग्रह है।
earth|E|Which planet is called the Red Planet?|Mars|Jupiter; Venus; Mercury|किस ग्रह को लाल ग्रह कहते हैं?|मंगल|बृहस्पति; शुक्र; बुध|Iron oxide (rust) in its soil makes Mars look red.|मिट्टी में आयरन ऑक्साइड के कारण मंगल लाल दिखता है।
earth|M|Which is the hottest planet of the solar system?|Venus|Mercury; Mars; Jupiter|सौरमंडल का सबसे गर्म ग्रह कौन-सा है?|शुक्र|बुध; मंगल; बृहस्पति|Venus's thick carbon dioxide atmosphere traps heat, so it is hotter than Mercury.|शुक्र का घना कार्बन डाइऑक्साइड वायुमंडल गर्मी रोक लेता है, इसलिए वह बुध से भी अधिक गर्म है।
earth|E|Which planet is famous for its bright, wide rings?|Saturn|Mars; Mercury; Venus|कौन-सा ग्रह अपने चमकीले, चौड़े वलयों के लिए प्रसिद्ध है?|शनि|मंगल; बुध; शुक्र|Saturn's rings are made of pieces of ice and rock.|शनि के वलय बर्फ़ और चट्टान के टुकड़ों से बने हैं।
earth|E|Which planet is called the Blue Planet?|Earth|Mars; Jupiter; Mercury|किस ग्रह को नीला ग्रह कहते हैं?|पृथ्वी|मंगल; बृहस्पति; बुध|About 71% of the Earth's surface is water, so it looks blue from space.|पृथ्वी की सतह का लगभग 71% भाग जल है, इसलिए अंतरिक्ष से वह नीली दिखती है।
earth|M|Which planet is also called the Morning Star or the Evening Star?|Venus|Mars; Jupiter; Saturn|किस ग्रह को भोर का तारा या साँझ का तारा भी कहते हैं?|शुक्र|मंगल; बृहस्पति; शनि|Venus shines brightly near sunrise and sunset.|शुक्र सूर्योदय और सूर्यास्त के आसपास बहुत चमकता है।
earth|M|About how long does sunlight take to reach the Earth?|About 8 minutes|About 8 seconds; About 8 hours; About 8 days|सूर्य का प्रकाश पृथ्वी तक पहुँचने में लगभग कितना समय लेता है?|लगभग 8 मिनट|लगभग 8 सेकंड; लगभग 8 घंटे; लगभग 8 दिन|Light takes about 8 minutes 20 seconds to travel from the Sun to the Earth.|प्रकाश को सूर्य से पृथ्वी तक आने में लगभग 8 मिनट 20 सेकंड लगते हैं।
earth|E|How long does the Earth take to go once around the Sun?|About 365¼ days|About 24 hours; About 30 days; About 100 days|पृथ्वी सूर्य का एक चक्कर कितने समय में लगाती है?|लगभग 365¼ दिन|लगभग 24 घंटे; लगभग 30 दिन; लगभग 100 दिन|One revolution takes about 365¼ days; the extra quarter day adds up to a leap day every four years.|एक परिक्रमा में लगभग 365¼ दिन लगते हैं; हर चार वर्ष में यह चौथाई दिन जुड़कर लीप वर्ष का एक दिन बनता है।
earth|E|Day and night are caused by the Earth's|rotation on its axis|revolution around the Sun; distance from the Moon; size|दिन और रात किसके कारण होते हैं?|पृथ्वी के अपनी धुरी पर घूमने के कारण|पृथ्वी की सूर्य की परिक्रमा के कारण; चंद्रमा से दूरी के कारण; पृथ्वी के आकार के कारण|As the Earth spins, the side facing the Sun has day and the other side has night.|पृथ्वी के घूमने से जो भाग सूर्य के सामने होता है वहाँ दिन और दूसरे भाग में रात होती है।
map|E|Which is the largest ocean in the world?|Pacific Ocean|Atlantic Ocean; Indian Ocean; Arctic Ocean|विश्व का सबसे बड़ा महासागर कौन-सा है?|प्रशांत महासागर|अटलांटिक महासागर; हिंद महासागर; आर्कटिक महासागर|The Pacific is the largest and deepest ocean.|प्रशांत महासागर सबसे बड़ा और सबसे गहरा महासागर है।
map|E|Which is the largest continent?|Asia|Africa; Europe; North America|सबसे बड़ा महाद्वीप कौन-सा है?|एशिया|अफ़्रीका; यूरोप; उत्तरी अमेरिका|Asia is the largest continent in both area and population.|क्षेत्रफल और जनसंख्या दोनों में एशिया सबसे बड़ा महाद्वीप है।
map|E|Which is the smallest continent?|Australia|Europe; Antarctica; South America|सबसे छोटा महाद्वीप कौन-सा है?|ऑस्ट्रेलिया|यूरोप; अंटार्कटिका; दक्षिण अमेरिका|Australia is the smallest continent.|ऑस्ट्रेलिया सबसे छोटा महाद्वीप है।
map|E|Which line divides the Earth into the Northern and Southern Hemispheres?|The Equator|The Tropic of Cancer; The Prime Meridian; The Arctic Circle|कौन-सी रेखा पृथ्वी को उत्तरी और दक्षिणी गोलार्ध में बाँटती है?|भूमध्य रेखा|कर्क रेखा; प्रधान याम्योत्तर; आर्कटिक वृत्त|The Equator (0° latitude) is midway between the two poles.|भूमध्य रेखा (0° अक्षांश) दोनों ध्रुवों के बीच में है।
map|M|Which important line of latitude passes through the middle of India?|The Tropic of Cancer|The Equator; The Tropic of Capricorn; The Arctic Circle|कौन-सी महत्त्वपूर्ण अक्षांश रेखा भारत के बीच से गुज़रती है?|कर्क रेखा|भूमध्य रेखा; मकर रेखा; आर्कटिक वृत्त|The Tropic of Cancer (23½° N) passes through eight Indian states.|कर्क रेखा (23½° उत्तर) भारत के आठ राज्यों से गुज़रती है।
map|H|What is the southernmost point of India called?|Indira Point|Kanyakumari; Rameswaram; Dhanushkodi|भारत का सबसे दक्षिणी बिंदु क्या कहलाता है?|इंदिरा पॉइंट|कन्याकुमारी; रामेश्वरम; धनुषकोडी|Indira Point is on Great Nicobar Island; Kanyakumari is the southern tip of the mainland.|इंदिरा पॉइंट ग्रेट निकोबार द्वीप पर है; कन्याकुमारी मुख्य भूमि का दक्षिणी छोर है।
earth|E|Which is the only natural satellite of the Earth?|The Moon|The Sun; Mars; Venus|पृथ्वी का एकमात्र प्राकृतिक उपग्रह कौन-सा है?|चंद्रमा|सूर्य; मंगल; शुक्र|The Moon goes around the Earth once in about 27 days.|चंद्रमा लगभग 27 दिन में पृथ्वी का एक चक्कर लगाता है।
discover|M|Which is the largest hot desert in India?|The Thar Desert|The cold desert of Ladakh; The Rann of Kutch; The Deccan Plateau|भारत का सबसे बड़ा गर्म मरुस्थल कौन-सा है?|थार मरुस्थल|लद्दाख का ठंडा मरुस्थल; कच्छ का रण; दक्कन का पठार|The Thar Desert lies mostly in Rajasthan.|थार मरुस्थल का अधिकांश भाग राजस्थान में है।
body|M|Which is the largest organ of the human body?|Skin|Liver; Heart; Brain|मानव शरीर का सबसे बड़ा अंग कौन-सा है?|त्वचा|यकृत; हृदय; मस्तिष्क|The skin covers the whole body and is its largest organ.|त्वचा पूरे शरीर को ढकती है और यह सबसे बड़ा अंग है।
body|E|Which organ pumps blood through the body?|Heart|Lungs; Kidneys; Liver|कौन-सा अंग पूरे शरीर में रक्त पंप करता है?|हृदय|फेफड़े; गुर्दे; यकृत|The heart pumps blood through the blood vessels.|हृदय रक्त वाहिकाओं में रक्त पंप करता है।
body|M|How many bones are there in the body of an adult human?|206|106; 306; 216|एक वयस्क मनुष्य के शरीर में कितनी हड्डियाँ होती हैं?|206|106; 306; 216|An adult has 206 bones; a newborn baby has more, which join as it grows.|वयस्क में 206 हड्डियाँ होती हैं; नवजात में अधिक होती हैं, जो बढ़ने पर जुड़ जाती हैं।
body|M|Which is the hardest substance in the human body?|Tooth enamel|Bone; Nail; Hair|मानव शरीर का सबसे कठोर पदार्थ कौन-सा है?|दाँतों का इनेमल|हड्डी; नाखून; बाल|Enamel, the outer layer of the teeth, is the hardest substance in the body.|दाँतों की बाहरी परत इनेमल शरीर का सबसे कठोर पदार्थ है।
dig|E|Which vitamin does our skin make in sunlight?|Vitamin D|Vitamin A; Vitamin C; Vitamin K|हमारी त्वचा धूप में कौन-सा विटामिन बनाती है?|विटामिन D|विटामिन A; विटामिन C; विटामिन K|Sunlight helps the skin make vitamin D, which keeps bones strong.|धूप में त्वचा विटामिन D बनाती है, जो हड्डियों को मज़बूत रखता है।
dig|E|Lack of vitamin C in food causes|scurvy|night blindness; rickets; goitre|भोजन में विटामिन C की कमी से कौन-सा रोग होता है?|स्कर्वी|रतौंधी; रिकेट्स; घेंघा|Scurvy causes bleeding gums; citrus fruits and amla prevent it.|स्कर्वी में मसूड़ों से ख़ून आता है; नींबू और आँवला जैसे फल इससे बचाते हैं।
dig|E|Lack of vitamin A in food causes|night blindness|scurvy; rickets; anaemia|भोजन में विटामिन A की कमी से कौन-सा रोग होता है?|रतौंधी|स्कर्वी; रिकेट्स; रक्ताल्पता|Without enough vitamin A, a person cannot see well in dim light.|विटामिन A की कमी से मंद प्रकाश में ठीक से दिखाई नहीं देता।
dig|E|Lack of iodine in food can cause|goitre|scurvy; night blindness; rickets|भोजन में आयोडीन की कमी से कौन-सा रोग हो सकता है?|घेंघा|स्कर्वी; रतौंधी; रिकेट्स|The thyroid gland needs iodine; iodised salt prevents goitre.|थायरॉइड ग्रंथि को आयोडीन चाहिए; आयोडीन युक्त नमक घेंघा से बचाता है।
dig|E|Lack of iron in food causes|anaemia|goitre; scurvy; night blindness|भोजन में लोहे (आयरन) की कमी से कौन-सा रोग होता है?|रक्ताल्पता (एनीमिया)|घेंघा; स्कर्वी; रतौंधी|Iron is needed to make haemoglobin in the blood.|रक्त में हीमोग्लोबिन बनाने के लिए लोहा आवश्यक है।
dig|M|Lack of vitamin D in children causes|rickets|scurvy; goitre; night blindness|बच्चों में विटामिन D की कमी से कौन-सा रोग होता है?|रिकेट्स (सूखा रोग)|स्कर्वी; घेंघा; रतौंधी|Without vitamin D, bones become soft and bent.|विटामिन D की कमी से हड्डियाँ कमज़ोर और टेढ़ी हो जाती हैं।
body|H|Which is the smallest bone in the human body?|Stapes (in the ear)|Femur (in the thigh); Rib; Kneecap|मानव शरीर की सबसे छोटी हड्डी कौन-सी है?|स्टेपीज़ (कान में)|फ़ीमर (जाँघ में); पसली; घुटने की टोपी|The stapes in the middle ear is the smallest bone.|मध्य कान की स्टेपीज़ सबसे छोटी हड्डी है।
body|M|Which is the longest bone in the human body?|Femur (thigh bone)|Stapes (ear bone); Rib; Collarbone|मानव शरीर की सबसे लंबी हड्डी कौन-सी है?|फ़ीमर (जाँघ की हड्डी)|स्टेपीज़ (कान की हड्डी); पसली; हँसली|The femur in the thigh is the longest and strongest bone.|जाँघ की फ़ीमर सबसे लंबी और मज़बूत हड्डी है।
body|E|Which organs filter the blood and make urine?|Kidneys|Lungs; Heart; Stomach|कौन-से अंग रक्त को छानकर मूत्र बनाते हैं?|गुर्दे|फेफड़े; हृदय; आमाशय|The kidneys filter waste out of the blood.|गुर्दे रक्त से अपशिष्ट पदार्थ छानकर निकालते हैं।
dig|E|Where does the digestion of food begin?|In the mouth|In the stomach; In the small intestine; In the large intestine|भोजन का पाचन कहाँ से शुरू होता है?|मुँह में|आमाशय में; छोटी आँत में; बड़ी आँत में|Chewing and saliva begin digestion in the mouth.|चबाने और लार से पाचन मुँह में ही शुरू हो जाता है।
body|E|What is the normal temperature of the human body?|About 37 °C|About 27 °C; About 47 °C; About 100 °C|मानव शरीर का सामान्य तापमान कितना होता है?|लगभग 37 °C|लगभग 27 °C; लगभग 47 °C; लगभग 100 °C|Normal body temperature is about 37 °C (98.6 °F).|शरीर का सामान्य तापमान लगभग 37 °C (98.6 °F) होता है।
body|M|Which part of the eye gives it its colour?|Iris|Pupil; Retina; Lens|आँख का कौन-सा भाग उसे रंग देता है?|परितारिका (आइरिस)|पुतली; दृष्टिपटल (रेटिना); लेंस|The iris is the coloured ring around the pupil.|आइरिस पुतली के चारों ओर का रंगीन भाग है।
body|E|We take in oxygen from the air with our|lungs|kidneys; liver; stomach|हम हवा से ऑक्सीजन किसकी सहायता से लेते हैं?|फेफड़ों से|गुर्दों से; यकृत से; आमाशय से|Air reaches the lungs, where oxygen passes into the blood.|हवा फेफड़ों तक पहुँचती है, जहाँ से ऑक्सीजन रक्त में जाती है।
ns|M|Which is the national aquatic animal of India?|Ganges river dolphin|Crocodile; Turtle; Whale shark|भारत का राष्ट्रीय जलीय जीव कौन-सा है?|गंगा नदी डॉल्फ़िन|मगरमच्छ; कछुआ; व्हेल शार्क|The Ganges river dolphin was declared the national aquatic animal in 2009.|गंगा नदी डॉल्फ़िन को 2009 में राष्ट्रीय जलीय जीव घोषित किया गया।
ns|H|Which is the national heritage animal of India?|Elephant|Tiger; Lion; Rhinoceros|भारत का राष्ट्रीय धरोहर पशु कौन-सा है?|हाथी|बाघ; शेर; गैंडा|The elephant was declared the national heritage animal in 2010.|हाथी को 2010 में राष्ट्रीय धरोहर पशु घोषित किया गया।
ns|H|The words 'Satyameva Jayate' below the national emblem are taken from the|Mundaka Upanishad|Rigveda; Bhagavad Gita; Ramayana|राष्ट्रीय प्रतीक के नीचे लिखे शब्द 'सत्यमेव जयते' कहाँ से लिए गए हैं?|मुंडक उपनिषद|ऋग्वेद; भगवद्गीता; रामायण|'Satyameva Jayate' (Truth alone triumphs) comes from the Mundaka Upanishad.|'सत्यमेव जयते' (सत्य की ही विजय होती है) मुंडक उपनिषद से लिया गया है।
ns|M|The national emblem of India is adapted from the Lion Capital of Ashoka at|Sarnath|Sanchi; Bodh Gaya; Pataliputra|भारत का राष्ट्रीय प्रतीक अशोक के किस स्थान के सिंह-शीर्ष से लिया गया है?|सारनाथ|साँची; बोधगया; पाटलिपुत्र|The Lion Capital at Sarnath, near Varanasi, was adopted as the national emblem in 1950.|सारनाथ (वाराणसी के पास) का सिंह-शीर्ष 1950 में राष्ट्रीय प्रतीक के रूप में अपनाया गया।
ns|M|About how long does the full national anthem take to sing?|About 52 seconds|About 20 seconds; About 2 minutes; About 5 minutes|पूरा राष्ट्रगान गाने में लगभग कितना समय लगता है?|लगभग 52 सेकंड|लगभग 20 सेकंड; लगभग 2 मिनट; लगभग 5 मिनट|The full version of 'Jana Gana Mana' takes about 52 seconds.|'जन गण मन' का पूरा रूप गाने में लगभग 52 सेकंड लगते हैं।
ns|H|India's national calendar is based on the|Saka era|Vikram era; Hijri era; Kali era|भारत का राष्ट्रीय पंचांग किस संवत् पर आधारित है?|शक संवत्|विक्रम संवत्; हिजरी संवत्; कलि संवत्|The national calendar, adopted in 1957, uses the Saka era.|1957 में अपनाया गया राष्ट्रीय पंचांग शक संवत् पर आधारित है।
ns|H|The national anthem 'Jana Gana Mana' was first sung in 1911 at the session of the Indian National Congress held in|Calcutta (Kolkata)|Bombay (Mumbai); Lucknow; Lahore|राष्ट्रगान 'जन गण मन' पहली बार 1911 में भारतीय राष्ट्रीय कांग्रेस के किस अधिवेशन में गाया गया?|कलकत्ता (कोलकाता)|बंबई (मुंबई); लखनऊ; लाहौर|It was first sung on 27 December 1911 at the Calcutta session.|इसे पहली बार 27 दिसंबर 1911 को कलकत्ता अधिवेशन में गाया गया।
ut|M|How many union territories does India have?|8|7; 9; 6|भारत में कितने केंद्रशासित प्रदेश हैं?|8|7; 9; 6|Since January 2020, India has had 8 union territories.|जनवरी 2020 से भारत में 8 केंद्रशासित प्रदेश हैं।
st|E|How many states does India have?|28|29; 27; 30|भारत में कितने राज्य हैं?|28|29; 27; 30|India has had 28 states since 2019, when Jammu and Kashmir became a union territory.|2019 में जम्मू और कश्मीर के केंद्रशासित प्रदेश बनने के बाद से भारत में 28 राज्य हैं।
ut|M|Chandigarh is the capital of which states?|Punjab and Haryana|Punjab and Himachal Pradesh; Haryana and Delhi; Haryana and Rajasthan|चंडीगढ़ किन राज्यों की राजधानी है?|पंजाब और हरियाणा|पंजाब और हिमाचल प्रदेश; हरियाणा और दिल्ली; हरियाणा और राजस्थान|Chandigarh, a union territory, is the capital of both Punjab and Haryana.|केंद्रशासित प्रदेश चंडीगढ़ पंजाब और हरियाणा दोनों की राजधानी है।
st|E|Which is the largest state of India by area?|Rajasthan|Madhya Pradesh; Maharashtra; Uttar Pradesh|क्षेत्रफल में भारत का सबसे बड़ा राज्य कौन-सा है?|राजस्थान|मध्य प्रदेश; महाराष्ट्र; उत्तर प्रदेश|Rajasthan is the largest state by area.|क्षेत्रफल में राजस्थान सबसे बड़ा राज्य है।
st|E|Which is the smallest state of India by area?|Goa|Sikkim; Tripura; Kerala|क्षेत्रफल में भारत का सबसे छोटा राज्य कौन-सा है?|गोवा|सिक्किम; त्रिपुरा; केरल|Goa is the smallest state by area.|क्षेत्रफल में गोवा सबसे छोटा राज्य है।
ut|M|Which is the smallest union territory of India by area?|Lakshadweep|Puducherry; Chandigarh; Delhi|क्षेत्रफल में भारत का सबसे छोटा केंद्रशासित प्रदेश कौन-सा है?|लक्षद्वीप|पुदुचेरी; चंडीगढ़; दिल्ली|Lakshadweep is the smallest union territory.|लक्षद्वीप सबसे छोटा केंद्रशासित प्रदेश है।
ut|H|What is the capital of the union territory of Lakshadweep?|Kavaratti|Agatti; Minicoy; Kochi|केंद्रशासित प्रदेश लक्षद्वीप की राजधानी क्या है?|कवरत्ती|अगत्ती; मिनिकॉय; कोच्चि|Kavaratti is the capital of Lakshadweep.|कवरत्ती लक्षद्वीप की राजधानी है।
st|E|Which state of India has the largest population?|Uttar Pradesh|Maharashtra; Bihar; West Bengal|भारत के किस राज्य की जनसंख्या सबसे अधिक है?|उत्तर प्रदेश|महाराष्ट्र; बिहार; पश्चिम बंगाल|Uttar Pradesh has the largest population of all states.|उत्तर प्रदेश की जनसंख्या सभी राज्यों में सबसे अधिक है।
rel|E|Who founded Sikhism?|Guru Nanak Dev|Guru Gobind Singh; Guru Arjan Dev; Guru Tegh Bahadur|सिख धर्म की स्थापना किसने की?|गुरु नानक देव|गुरु गोबिंद सिंह; गुरु अर्जन देव; गुरु तेग बहादुर|Guru Nanak Dev (1469–1539) was the first Sikh Guru.|गुरु नानक देव (1469–1539) सिखों के पहले गुरु थे।
rel|E|The holy book of the Sikhs is the|Guru Granth Sahib|Bible; Avesta; Tripitaka|सिखों का पवित्र ग्रंथ कौन-सा है?|गुरु ग्रंथ साहिब|बाइबिल; अवेस्ता; त्रिपिटक|The Guru Granth Sahib is the holy book of the Sikhs.|गुरु ग्रंथ साहिब सिखों का पवित्र ग्रंथ है।
rel|M|Where did Gautama Buddha attain enlightenment?|Bodh Gaya|Sarnath; Kushinagar; Lumbini|गौतम बुद्ध को ज्ञान की प्राप्ति कहाँ हुई?|बोधगया|सारनाथ; कुशीनगर; लुंबिनी|Buddha attained enlightenment under the Bodhi tree at Bodh Gaya in Bihar.|बुद्ध को बिहार के बोधगया में बोधि वृक्ष के नीचे ज्ञान प्राप्त हुआ।
rel|M|Who was the 24th Tirthankara of Jainism?|Mahavira|Rishabhanatha; Parshvanatha; Neminatha|जैन धर्म के 24वें तीर्थंकर कौन थे?|महावीर|ऋषभनाथ; पार्श्वनाथ; नेमिनाथ|Vardhamana Mahavira was the 24th and last Tirthankara.|वर्धमान महावीर 24वें और अंतिम तीर्थंकर थे।
rel|H|The holy book of the Parsis (Zoroastrians) is the|Avesta|Tripitaka; Guru Granth Sahib; Agamas|पारसियों का पवित्र ग्रंथ कौन-सा है?|अवेस्ता|त्रिपिटक; गुरु ग्रंथ साहिब; आगम|The Avesta is the sacred book of the Zoroastrians.|अवेस्ता पारसियों (ज़रथुस्त्र के अनुयायियों) का पवित्र ग्रंथ है।
cal|M|The strength (magnitude) of an earthquake is measured on the|Richter scale|Celsius scale; Beaufort scale; pH scale|भूकंप का परिमाण किस पैमाने पर मापा जाता है?|रिक्टर पैमाना|सेल्सियस पैमाना; ब्यूफ़ोर्ट पैमाना; pH पैमाना|The Richter scale gives the magnitude of an earthquake.|रिक्टर पैमाना भूकंप का परिमाण बताता है।
cal|E|Huge sea waves caused by an earthquake under the sea are called|tsunamis|tides; cyclones; monsoons|समुद्र के नीचे भूकंप से उठने वाली विशाल लहरें क्या कहलाती हैं?|सुनामी|ज्वार; चक्रवात; मानसून|An undersea earthquake can push up giant waves called tsunamis.|समुद्र के नीचे भूकंप से उठने वाली विशाल लहरें सुनामी कहलाती हैं।
cal|M|The calm centre of a cyclone is called its|eye|tail; wall; root|चक्रवात के शांत केंद्र को क्या कहते हैं?|आँख|पूँछ; दीवार; जड़|Winds are light in the eye, while the strongest winds blow around it.|चक्रवात की आँख में हवा धीमी होती है, जबकि उसके चारों ओर सबसे तेज़ हवाएँ चलती हैं।
cal|H|A tropical cyclone over the Atlantic Ocean is called a|hurricane|typhoon; monsoon; tornado|अटलांटिक महासागर के ऊपर बनने वाले उष्णकटिबंधीय चक्रवात को क्या कहते हैं?|हरिकेन|टाइफ़ून; मानसून; टॉरनेडो|Such storms are called hurricanes over the Atlantic and typhoons over the western Pacific.|अटलांटिक में इन्हें हरिकेन और पश्चिमी प्रशांत में टाइफ़ून कहते हैं।
fuel|M|India's first oil well was drilled at|Digboi (Assam)|Mumbai High; Ankleshwar; Barmer|भारत का पहला तेल कुआँ कहाँ खोदा गया था?|डिगबोई (असम)|मुंबई हाई; अंकलेश्वर; बाड़मेर|Oil was found at Digboi in Assam in the 1880s.|असम के डिगबोई में 1880 के दशक में तेल मिला।
fuel|E|Which of these is a renewable source of energy?|Solar energy|Coal; Petroleum; Natural gas|इनमें से कौन-सा ऊर्जा का नवीकरणीय स्रोत है?|सौर ऊर्जा|कोयला; पेट्रोलियम; प्राकृतिक गैस|Sunlight will not run out, but coal, petroleum and natural gas can.|सूर्य का प्रकाश समाप्त नहीं होगा, पर कोयला, पेट्रोलियम और प्राकृतिक गैस समाप्त हो सकते हैं।
fuel|M|CNG stands for|Compressed Natural Gas|Compressed Nitrogen Gas; Clean Natural Gasoline; Carbon Neutral Gas|CNG का पूरा नाम क्या है?|कंप्रेस्ड नेचुरल गैस (संपीडित प्राकृतिक गैस)|कंप्रेस्ड नाइट्रोजन गैस; क्लीन नेचुरल गैसोलीन; कार्बन न्यूट्रल गैस|CNG is natural gas stored under high pressure; it pollutes less than petrol and diesel.|CNG उच्च दाब पर भरी प्राकृतिक गैस है; यह पेट्रोल और डीज़ल से कम प्रदूषण करती है।
fuel|M|Coal, petroleum and natural gas are called fossil fuels because they were formed from|the remains of plants and animals buried millions of years ago|rocks melted by volcanoes; sea salt; sand and clay|कोयला, पेट्रोलियम और प्राकृतिक गैस को जीवाश्म ईंधन क्यों कहते हैं?|ये लाखों वर्ष पहले दबे पौधों और जीवों के अवशेषों से बने हैं|ये ज्वालामुखी से पिघली चट्टानों से बने हैं; ये समुद्री नमक से बने हैं; ये रेत और मिट्टी से बने हैं|Heat and pressure over millions of years turned buried living things into these fuels.|लाखों वर्षों के ताप और दाब ने दबे जीवों को इन ईंधनों में बदल दिया।
farm|M|Who is called the Father of the Green Revolution in India?|M. S. Swaminathan|Verghese Kurien; C. V. Raman; Homi Bhabha|भारत में हरित क्रांति का जनक किसे कहा जाता है?|एम. एस. स्वामीनाथन|वर्गीज़ कुरियन; सी. वी. रमन; होमी भाभा|M. S. Swaminathan helped bring high-yielding wheat and rice to India in the 1960s.|एम. एस. स्वामीनाथन ने 1960 के दशक में भारत में अधिक उपज वाले गेहूँ और धान लाने में मदद की।
farm|E|The White Revolution in India increased the production of|milk|eggs; cotton; fish|भारत में श्वेत क्रांति से किसका उत्पादन बढ़ा?|दूध|अंडे; कपास; मछली|Operation Flood, led by Verghese Kurien, made India a leading producer of milk.|वर्गीज़ कुरियन के नेतृत्व में 'ऑपरेशन फ़्लड' ने भारत को दूध का बड़ा उत्पादक बनाया।
farm|M|Which fibre is called the 'golden fibre'?|Jute|Cotton; Silk; Wool|किस रेशे को 'सुनहरा रेशा' कहा जाता है?|जूट|कपास; रेशम; ऊन|Jute is called the golden fibre because of its colour and value.|अपने रंग और मूल्य के कारण जूट को सुनहरा रेशा कहते हैं।
farm|M|Black soil is best suited for growing|cotton|tea; rice; coffee|काली मिट्टी किस फ़सल के लिए सबसे उपयुक्त है?|कपास|चाय; धान; कॉफ़ी|Black soil holds moisture well and is ideal for cotton.|काली मिट्टी नमी रोककर रखती है, इसलिए कपास के लिए उत्तम है।
farm|E|Which state is the largest producer of tea in India?|Assam|Kerala; Punjab; Rajasthan|भारत में चाय का सबसे बड़ा उत्पादक राज्य कौन-सा है?|असम|केरल; पंजाब; राजस्थान|Assam produces more tea than any other state.|असम सबसे अधिक चाय पैदा करता है।
farm|M|Which state is the largest producer of coffee in India?|Karnataka|Assam; Punjab; Bihar|भारत में कॉफ़ी का सबसे बड़ा उत्पादक राज्य कौन-सा है?|कर्नाटक|असम; पंजाब; बिहार|Karnataka grows most of India's coffee.|भारत की अधिकांश कॉफ़ी कर्नाटक में उगती है।
def|E|Who is the Supreme Commander of India's armed forces?|The President of India|The Prime Minister; The Defence Minister; The Chief of the Army Staff|भारत की सशस्त्र सेनाओं का सर्वोच्च कमांडर कौन है?|भारत के राष्ट्रपति|प्रधानमंत्री; रक्षा मंत्री; थल सेनाध्यक्ष|The Constitution makes the President the Supreme Commander of the Army, Navy and Air Force.|संविधान के अनुसार राष्ट्रपति थल सेना, नौसेना और वायु सेना के सर्वोच्च कमांडर हैं।
def|E|Which is India's highest gallantry award in wartime?|Param Vir Chakra|Ashoka Chakra; Vir Chakra; Shaurya Chakra|युद्धकाल का भारत का सर्वोच्च वीरता पुरस्कार कौन-सा है?|परमवीर चक्र|अशोक चक्र; वीर चक्र; शौर्य चक्र|The Param Vir Chakra is given for the highest bravery in the face of the enemy.|परमवीर चक्र शत्रु के सामने सर्वोच्च वीरता के लिए दिया जाता है।
def|M|Which is India's highest gallantry award in peacetime?|Ashoka Chakra|Param Vir Chakra; Kirti Chakra; Sena Medal|शांतिकाल का भारत का सर्वोच्च वीरता पुरस्कार कौन-सा है?|अशोक चक्र|परमवीर चक्र; कीर्ति चक्र; सेना मेडल|The Ashoka Chakra is the highest peacetime gallantry award.|अशोक चक्र शांतिकाल का सर्वोच्च वीरता पुरस्कार है।
def|H|Who was the first Field Marshal of India?|Sam Manekshaw|K. M. Cariappa; Arjan Singh; K. S. Thimayya|भारत के पहले फ़ील्ड मार्शल कौन थे?|सैम मानेकशॉ|के. एम. करिअप्पा; अर्जन सिंह; के. एस. थिमैया|Sam Manekshaw was made Field Marshal in 1973; K. M. Cariappa received the rank in 1986.|सैम मानेकशॉ 1973 में फ़ील्ड मार्शल बने; के. एम. करिअप्पा को यह पद 1986 में मिला।
def|M|Who was the first Indian Commander-in-Chief of the Indian Army?|K. M. Cariappa|Sam Manekshaw; K. S. Thimayya; Arjan Singh|भारतीय सेना के पहले भारतीय कमांडर-इन-चीफ़ कौन थे?|के. एम. करिअप्पा|सैम मानेकशॉ; के. एस. थिमैया; अर्जन सिंह|K. M. Cariappa took over on 15 January 1949, which is why Army Day is on 15 January.|के. एम. करिअप्पा ने 15 जनवरी 1949 को पद सँभाला; इसीलिए 15 जनवरी को सेना दिवस मनाया जाता है।
def|H|Who is the only officer to have held the rank of Marshal of the Indian Air Force?|Arjan Singh|Sam Manekshaw; K. M. Cariappa; Subroto Mukerjee|भारतीय वायु सेना के मार्शल का पद पाने वाले एकमात्र अधिकारी कौन हैं?|अर्जन सिंह|सैम मानेकशॉ; के. एम. करिअप्पा; सुब्रतो मुखर्जी|Arjan Singh was made Marshal of the Indian Air Force in 2002.|अर्जन सिंह को 2002 में भारतीय वायु सेना का मार्शल बनाया गया।
def|M|The Kargil War of 1999 was fought under which operation of the Indian Army?|Operation Vijay|Operation Meghdoot; Operation Polo; Operation Trident|1999 का कारगिल युद्ध भारतीय सेना के किस ऑपरेशन के अंतर्गत लड़ा गया?|ऑपरेशन विजय|ऑपरेशन मेघदूत; ऑपरेशन पोलो; ऑपरेशन ट्राइडेंट|Operation Vijay drove the intruders out of the Kargil heights; Kargil Vijay Diwas is on 26 July.|ऑपरेशन विजय में कारगिल की ऊँचाइयों से घुसपैठियों को हटाया गया; कारगिल विजय दिवस 26 जुलाई को मनाया जाता है।
def|H|Operation Meghdoot (1984) secured which glacier?|Siachen Glacier|Gangotri Glacier; Zemu Glacier; Pindari Glacier|ऑपरेशन मेघदूत (1984) से कौन-सा हिमनद सुरक्षित किया गया?|सियाचिन हिमनद|गंगोत्री हिमनद; ज़ेमू हिमनद; पिंडारी हिमनद|In Operation Meghdoot the Indian Army took control of the Siachen Glacier.|ऑपरेशन मेघदूत में भारतीय सेना ने सियाचिन हिमनद पर नियंत्रण किया।
def|M|INS Vikrant, commissioned in 2022, is India's first indigenous|aircraft carrier|submarine; satellite; tank|2022 में नौसेना में शामिल INS विक्रांत भारत का पहला स्वदेशी क्या है?|विमानवाहक पोत|पनडुब्बी; उपग्रह; टैंक|INS Vikrant was designed and built in India.|INS विक्रांत भारत में ही डिज़ाइन और निर्मित हुआ है।
def|E|Tejas is India's indigenous|light combat aircraft|tank; submarine; missile|तेजस भारत का स्वदेशी क्या है?|हल्का लड़ाकू विमान|टैंक; पनडुब्बी; मिसाइल|Tejas was developed in India for the Indian Air Force.|तेजस भारतीय वायु सेना के लिए भारत में विकसित किया गया।
def|M|The BrahMos supersonic cruise missile was developed by India jointly with|Russia|France; Israel; Japan|ब्रह्मोस सुपरसोनिक क्रूज़ मिसाइल भारत ने किस देश के साथ मिलकर विकसित की?|रूस|फ़्रांस; इज़राइल; जापान|Its name comes from the Brahmaputra and the Moskva rivers.|इसका नाम ब्रह्मपुत्र और मॉस्कवा नदियों से बना है।
def|E|DRDO stands for|Defence Research and Development Organisation|Defence Rescue and Disaster Organisation; Department of Roads and Defence Operations; Defence Radar and Drone Office|DRDO का पूरा नाम क्या है?|रक्षा अनुसंधान एवं विकास संगठन|रक्षा बचाव एवं आपदा संगठन; सड़क एवं रक्षा संचालन विभाग; रक्षा रडार एवं ड्रोन कार्यालय|DRDO develops weapons and technology for the armed forces.|DRDO सशस्त्र सेनाओं के लिए हथियार और तकनीक विकसित करता है।
def|M|Sainik Schools are run by the Sainik Schools Society under which ministry?|Ministry of Defence|Ministry of Home Affairs; Ministry of External Affairs; Ministry of Sports|सैनिक स्कूल सोसाइटी किस मंत्रालय के अधीन सैनिक स्कूल चलाती है?|रक्षा मंत्रालय|गृह मंत्रालय; विदेश मंत्रालय; खेल मंत्रालय|The Sainik Schools Society works under the Ministry of Defence.|सैनिक स्कूल सोसाइटी रक्षा मंत्रालय के अधीन काम करती है।
def|M|How many Rashtriya Military Schools are there in India?|5|3; 7; 10|भारत में कितने राष्ट्रीय मिलिट्री स्कूल हैं?|5|3; 7; 10|They are at Chail, Ajmer, Belagavi, Bengaluru and Dholpur.|ये चैल, अजमेर, बेलगावी, बेंगलुरु और धौलपुर में हैं।
def|M|Rashtriya Military School Chail is in which state?|Himachal Pradesh|Uttarakhand; Rajasthan; Karnataka|राष्ट्रीय मिलिट्री स्कूल चैल किस राज्य में है?|हिमाचल प्रदेश|उत्तराखंड; राजस्थान; कर्नाटक|Chail is near Shimla in Himachal Pradesh.|चैल हिमाचल प्रदेश में शिमला के पास है।
def|M|Rashtriya Military School Dholpur is in which state?|Rajasthan|Madhya Pradesh; Uttar Pradesh; Haryana|राष्ट्रीय मिलिट्री स्कूल धौलपुर किस राज्य में है?|राजस्थान|मध्य प्रदेश; उत्तर प्रदेश; हरियाणा|Dholpur is in eastern Rajasthan; Rajasthan's other Rashtriya Military School is at Ajmer.|धौलपुर पूर्वी राजस्थान में है; राजस्थान का दूसरा राष्ट्रीय मिलिट्री स्कूल अजमेर में है।
def|M|'Nabhah Sparsham Deeptam' (Touch the sky with glory) is the motto of the|Indian Air Force|Indian Army; Indian Navy; Indian Coast Guard|'नभः स्पृशं दीप्तम्' किसका आदर्श वाक्य है?|भारतीय वायु सेना|भारतीय थल सेना; भारतीय नौसेना; भारतीय तटरक्षक बल|The motto comes from the Bhagavad Gita.|यह आदर्श वाक्य भगवद्गीता से लिया गया है।
def|H|'Sham No Varunah' is the motto of the|Indian Navy|Indian Air Force; Indian Army; Border Security Force|'शं नो वरुणः' किसका आदर्श वाक्य है?|भारतीय नौसेना|भारतीय वायु सेना; भारतीय थल सेना; सीमा सुरक्षा बल|It means 'May the Lord of the Waters be auspicious unto us'.|इसका अर्थ है 'जल के देवता वरुण हमारे लिए मंगलकारी हों'।
`;

const dOf = (x, def) => (x === 'E' ? E : x === 'H' ? H : x === 'M' ? M : def);

export function gkV(r) {
  const out = [];
  for (const t of TABLES) {
    const [rms, aissee] = CODES[t.code];
    const list = rows(t.rows);
    const made = biTable(r, t.rows, { ...t, k: t.code, d: t.d, rms, aissee });
    made.forEach((x, i) => { x.difficulty = dOf(list[i][4], t.d); });
    out.push(...made);
  }
  for (const [code, d, en, c, w, hi, hc, hw, whyEn, whyHi] of rows(SINGLE)) {
    const [rms, aissee] = CODES[code] ?? (() => { throw new Error(`unknown GK code ${code}`); })();
    const x = q(r, { k: code, d: dOf(d, M), prompt: en, correct: c, wrong: wrongs(w), why: whyEn, hi: { prompt: hi, correct: hc, wrong: wrongs(hw), why: whyHi }, fact: c });
    x.rms = rms;
    x.aissee = aissee;
    out.push(x);
  }
  return out;
}
