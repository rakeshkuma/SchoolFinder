// AISSEE Class IX (Class VIII standard, English only): question pools for the topics in Appendix III of the NTA
// AISSEE-2027 information bulletin. Chapter names below are the bulletin's topic names, tidied.
// - Social Science: six topics are the NCERT Class 8 chapters already in the RMS Class IX bank (taken from social9.mjs
//   and renamed); the other 17 are NCERT "Exploring Society: India and Beyond" Class 6 and 7 chapters, written here.
// - General Science: the RMS Class IX bank's chapters that the bulletin lists, plus two chapters written here (Stars
//   and the Solar System; Pollution of Air and Water).
// - Intelligence: the AISSEE intelligence generator, filed under the bulletin's seven topics.
// Original questions written from facts that do not change. Rows: [topic, difficulty, prompt, correct, w1, w2, w3, why].
import { science9 } from '../rms/science9.mjs';
import { social9 } from '../rms/social9.mjs';
import { E, H, M, make } from '../rms/util.mjs';

/** RMS Class IX Social Science chapter → AISSEE-2027 Class IX topic (others are outside the AISSEE list). */
const FROM_RMS = {
  'Natural Resources and Their Use': 'Resources and Their Conservation',
  "Reshaping India's Political Map": "Reshaping India's Political Map",
  'The Rise of the Marathas': 'The Rise of the Marathas',
  'The Colonial Era in India': 'The Colonial Era in India',
  "Universal Franchise and India's Electoral System": "Universal Franchise and India's Electoral System",
  'The Parliamentary System: Legislature and Executive': 'The Parliamentary System: Legislature and Executive',
};

const NEW_SOCIAL = {
  'Geographical Diversity of India': [
    ['Physical divisions', E, 'Which mountain range lies along the northern border of India?', 'The Himalayas', 'The Aravallis', 'The Western Ghats', 'The Vindhyas', 'The Himalayas stretch about 2,400 km across the north of India.'],
    ['Physical divisions', M, 'Most of the Thar Desert lies in which state?', 'Rajasthan', 'Punjab', 'Haryana', 'Madhya Pradesh', 'The Thar, or Great Indian Desert, covers much of western Rajasthan.'],
    ['Physical divisions', M, 'The fertile plains built up by the silt of the Indus, the Ganga and the Brahmaputra are the', 'Northern (Indo-Gangetic) Plains', 'Deccan Plateau', 'Eastern Ghats', 'Thar Desert', 'River silt makes the northern plains some of the most fertile land in the world.'],
    ['Islands', M, 'Lakshadweep is a group of islands in the', 'Arabian Sea', 'Bay of Bengal', 'Andaman Sea', 'Gulf of Mannar', 'Lakshadweep lies off the Kerala coast; the Andaman and Nicobar Islands are in the Bay of Bengal.'],
    ['Physical divisions', H, 'Which old mountain range runs from Gujarat through Rajasthan towards Delhi?', 'The Aravallis', 'The Himalayas', 'The Nilgiris', 'The Garo hills', 'The Aravallis are among the oldest fold mountains in the world.'],
  ],
  'Weather and Climate': [
    ['Weather', E, 'The condition of the air at a place on a particular day is called', 'weather', 'climate', 'vegetation', 'relief', 'Climate is the average weather of a place over many years.'],
    ['Weather instruments', M, 'Which instrument measures air pressure?', 'Barometer', 'Thermometer', 'Rain gauge', 'Anemometer', 'A barometer measures air pressure; an anemometer measures wind speed.'],
    ['Weather instruments', M, 'An anemometer is used to measure', 'wind speed', 'rainfall', 'air pressure', 'temperature', 'Its cups spin faster as the wind blows harder.'],
    ['Weather', M, 'The amount of water vapour in the air is called', 'humidity', 'pressure', 'precipitation', 'evaporation', 'Humid air feels sticky because sweat dries slowly.'],
    ['Climates of India', M, 'Which winds bring most of India\'s rain between June and September?', 'The south-west monsoon winds', 'The westerlies', 'The north-east trade winds', 'The loo', 'The south-west monsoon gives India most of its yearly rainfall.'],
    ['Climates of India', H, 'Mawsynram, one of the wettest places on the earth, is in', 'Meghalaya', 'Kerala', 'Sikkim', 'Goa', 'Mawsynram and nearby Sohra (Cherrapunji) in Meghalaya get very heavy monsoon rain.'],
  ],
  'Landforms and Life': [
    ['Landforms', E, 'A large stretch of flat, low land is called a', 'plain', 'plateau', 'peak', 'valley', 'Plains are good for farming, so many people live on them.'],
    ['Landforms', M, 'A raised area of land with a fairly flat top is called a', 'plateau', 'plain', 'delta', 'valley', 'The Deccan Plateau is an example.'],
    ['Landforms', M, 'Land formed at the mouth of a river from the silt it drops is called a', 'delta', 'plateau', 'glacier', 'dune', 'The Ganga–Brahmaputra delta in the Sundarbans is the largest in the world.'],
    ['Landforms', M, 'A low area between hills or mountains, often with a river flowing through it, is a', 'valley', 'plateau', 'delta', 'peak', 'Rivers and glaciers cut valleys over thousands of years.'],
    ['Life in the mountains', H, 'A huge mass of ice that moves slowly down a mountain is a', 'glacier', 'delta', 'dune', 'plateau', 'The Gangotri glacier is the source of the Bhagirathi, a headstream of the Ganga.'],
  ],
  'Locating Places on the Earth': [
    ['Latitudes', E, 'The 0° line of latitude is the', 'Equator', 'Prime Meridian', 'Tropic of Cancer', 'Arctic Circle', 'The Equator divides the earth into the Northern and Southern Hemispheres.'],
    ['Longitudes', M, 'The Prime Meridian (0° longitude) used across the world today passes through', 'Greenwich, London', 'Paris', 'New Delhi', 'New York', 'Ancient Indian astronomers used a prime meridian through Ujjain; today\'s world standard passes through Greenwich.'],
    ['Latitudes', M, 'Which line of latitude passes through the middle of India?', 'Tropic of Cancer', 'Equator', 'Tropic of Capricorn', 'Arctic Circle', 'The Tropic of Cancer (about 23½° N) passes through eight Indian states.'],
    ['Maps', E, 'On most maps, the top of the map shows', 'north', 'south', 'east', 'west', 'Maps usually have north at the top and show it with an arrow.'],
    ['Time', H, 'Indian Standard Time is based on the meridian of', '82½° E', '0°', '68° E', '97° E', 'The 82½° E meridian passes near Mirzapur; IST is 5½ hours ahead of Greenwich time.'],
  ],
  'Oceans and Continents': [
    ['Oceans', E, 'Which is the largest ocean on the earth?', 'Pacific Ocean', 'Atlantic Ocean', 'Indian Ocean', 'Arctic Ocean', 'The Pacific covers about a third of the earth\'s surface.'],
    ['Continents', E, 'Which is the largest continent?', 'Asia', 'Africa', 'Europe', 'Australia', 'Asia is the largest continent by both area and population.'],
    ['Continents', M, 'Which continent is covered by a thick ice sheet and has no permanent residents?', 'Antarctica', 'Australia', 'Europe', 'South America', 'Only scientists stay there, at stations such as India\'s Maitri and Bharati.'],
    ['Oceans', M, 'About how much of the earth\'s surface is covered by water?', 'About 71%', 'About 29%', 'About 50%', 'About 90%', 'Most of it is the salt water of the oceans.'],
    ['Oceans', H, 'Which ocean is named after a country?', 'Indian Ocean', 'Pacific Ocean', 'Atlantic Ocean', 'Southern Ocean', 'The Indian Ocean is the only ocean named after a country.'],
  ],
  'From the Rulers to the Ruled: Types of Government': [
    ['Types of government', E, 'A government chosen by the people through elections is a', 'democracy', 'monarchy', 'dictatorship', 'theocracy', 'In a democracy, people choose and can change their government.'],
    ['Types of government', M, 'Rule by a king or queen who inherits the throne is called', 'monarchy', 'democracy', 'republic', 'federation', 'Power passes within the ruling family.'],
    ['Types of government', M, 'A country whose head of state is elected, not born to the post, is a', 'republic', 'monarchy', 'colony', 'kingdom', 'India became a republic on 26 January 1950; its President is elected.'],
    ['Types of government', H, 'In which form of government does one person hold all power without answering to the people?', 'Dictatorship', 'Democracy', 'Republic', 'Parliamentary system', 'A dictator is not chosen in free elections and cannot be removed by voters.'],
    ['Democracy', M, 'In a representative democracy, laws are made by', 'representatives elected by the people', 'the army', 'the king alone', 'the judges', 'Citizens elect members of Parliament and the state assemblies to make laws.'],
  ],
  'The Constitution of India': [
    ['Making of the Constitution', E, 'The Constitution of India came into force on', '26 January 1950', '15 August 1947', '26 November 1949', '2 October 1950', 'It was adopted on 26 November 1949 and came into force on 26 January 1950 (Republic Day).'],
    ['Making of the Constitution', M, 'Who chaired the Drafting Committee of the Constitution of India?', 'Dr B. R. Ambedkar', 'Dr Rajendra Prasad', 'Jawaharlal Nehru', 'Sardar Vallabhbhai Patel', 'Dr Rajendra Prasad was the President of the Constituent Assembly.'],
    ['Preamble', M, 'The opening statement of the Constitution, which sets out its aims, is the', 'Preamble', 'Schedule', 'Amendment', 'Directive', 'The Preamble begins "We, the people of India".'],
    ['Fundamental Rights', M, 'Which of these is a Fundamental Right in the Constitution of India?', 'Right to Equality', 'Right to Property', 'Right to a government job', 'Right to vote at 16', 'The right to property was removed from the Fundamental Rights by the 44th Amendment (1978).'],
    ['Making of the Constitution', H, 'Constitution Day (Samvidhan Diwas), the day the Constitution was adopted, is observed on', '26 November', '26 January', '15 August', '2 October', 'The Constituent Assembly adopted the Constitution on 26 November 1949.'],
  ],
  'Grassroots Democracy: Local Self-Government': [
    ['Panchayati Raj', E, 'The elected head of a Gram Panchayat is usually called the', 'Sarpanch', 'Mayor', 'Collector', 'Governor', 'In some states the Sarpanch is called the Pradhan or Mukhiya.'],
    ['Panchayati Raj', M, 'All the adult voters of a village together form the', 'Gram Sabha', 'Gram Panchayat', 'Zila Parishad', 'Vidhan Sabha', 'The Gram Sabha approves plans and keeps a check on the Panchayat.'],
    ['Panchayati Raj', M, 'The three levels of Panchayati Raj are the Gram Panchayat, the Panchayat Samiti and the', 'Zila Parishad', 'Municipal Corporation', 'Vidhan Sabha', 'Rajya Sabha', 'The Zila Parishad works at the district level.'],
    ['Panchayati Raj', H, 'Which amendment to the Constitution (1992) gave Panchayati Raj institutions constitutional status?', '73rd Amendment', '42nd Amendment', '44th Amendment', '86th Amendment', 'The 73rd Amendment covers panchayats; the 74th covers town and city bodies.'],
    ['Urban local government', M, 'Councillors of a city are elected from small areas of the city called', 'wards', 'blocks', 'tehsils', 'constituencies of the Lok Sabha', 'Each ward elects one councillor to the municipal body.'],
  ],
  'From Barter to Money': [
    ['Barter', E, 'Exchanging goods directly for other goods, without using money, is called', 'barter', 'banking', 'taxation', 'saving', 'A farmer giving grain for a potter\'s pots is barter.'],
    ['Barter', M, 'The main difficulty of the barter system is that', 'each person must want what the other one has', 'goods cannot be moved', 'banks fix all prices', 'coins are too heavy', 'This "double coincidence of wants" is rare; money removes the need for it.'],
    ['Money in India', M, 'Who issues currency notes in India (except the one-rupee note)?', 'Reserve Bank of India', 'State Bank of India', 'Election Commission of India', 'Ministry of Defence', 'The one-rupee note and coins are issued by the Government of India.'],
    ['History of money', H, 'Punch-marked coins, among the earliest coins of India, were mostly made of', 'silver', 'paper', 'plastic', 'aluminium', 'Silver punch-marked coins were in use from about the 6th century BCE.'],
  ],
  'Understanding Markets': [
    ['Markets', E, 'A market held on a fixed day of the week in a village or town is a', 'weekly market (haat)', 'shopping mall', 'stock exchange', 'cold storage', 'Weekly markets sell many goods cheaply because sellers have no shop rent to pay.'],
    ['Markets', M, 'A trader who buys goods in large quantities from producers and sells them to shopkeepers is a', 'wholesaler', 'retailer', 'consumer', 'farmer', 'The retailer then sells to the consumer in small quantities.'],
    ['Markets', M, 'A person who buys goods for his or her own use is a', 'consumer', 'wholesaler', 'producer', 'distributor', 'Consumers are the last link in the chain of markets.'],
    ['Demand and supply', H, 'If much fewer tomatoes reach the market while people want as many as before, the price of tomatoes usually', 'rises', 'falls', 'stays exactly the same', 'becomes zero', 'When less is available for the same demand, buyers compete and the price goes up.'],
  ],
  'Economic Activities Around Us': [
    ['Kinds of activity', M, 'Making cloth from cotton in a mill is an example of a', 'secondary (manufacturing) activity', 'primary activity', 'tertiary (service) activity', 'non-economic activity', 'Secondary activities turn natural products into goods.'],
    ['Kinds of activity', M, 'A doctor treating patients for a fee is doing a', 'tertiary (service) activity', 'primary activity', 'secondary activity', 'non-economic activity', 'Tertiary activities provide services rather than goods.'],
    ['Economic and non-economic', H, 'Which of these is a non-economic activity?', 'A mother cooking food for her family', 'A cook working in a hotel', 'A farmer selling wheat', 'A tailor stitching clothes for customers', 'Non-economic activities are done out of love, care or duty, not to earn money.'],
    ['Kinds of activity', E, 'Which of these is a primary activity?', 'Rearing cattle for milk', 'Making butter in a dairy plant', 'Selling milk in a shop', 'Carrying milk in a truck', 'Primary activities take products directly from nature.'],
  ],
  'The Beginnings of Indian Civilisation': [
    ['Harappan civilisation', E, 'The Harappan civilisation is also called the', 'Indus (Sindhu-Sarasvati) civilisation', 'Vedic civilisation', 'Mughal civilisation', 'Gupta civilisation', 'It grew along the Indus and the Sarasvati (Ghaggar-Hakra) river systems.'],
    ['Harappan cities', M, 'The Great Bath was found at which Harappan site?', 'Mohenjo-daro', 'Lothal', 'Kalibangan', 'Rakhigarhi', 'The Great Bath is a large brick tank made watertight with bitumen.'],
    ['Harappan cities', M, 'Lothal, a Harappan town with a dockyard, is in present-day', 'Gujarat', 'Rajasthan', 'Haryana', 'Punjab', 'Lothal shows that Harappans traded by sea.'],
    ['Harappan life', M, 'Harappan cities are known for their', 'planned streets and covered drains', 'iron weapons and forts on hilltops', 'paper money', 'domed tombs', 'Streets crossed at right angles and drains were covered with bricks.'],
    ['Harappan cities', H, 'Dholavira, a Harappan city known for its water reservoirs, is in', 'Kutch, Gujarat', 'Haryana', 'Uttar Pradesh', 'Bihar', 'Dholavira became a UNESCO World Heritage Site in 2021.'],
  ],
  "India's Cultural Roots": [
    ['The Vedas', E, 'The oldest of the four Vedas is the', 'Rig Veda', 'Sama Veda', 'Yajur Veda', 'Atharva Veda', 'The Rig Veda is a collection of hymns composed in Vedic Sanskrit.'],
    ['Buddhism', E, 'Gautama Buddha attained enlightenment at', 'Bodh Gaya', 'Sarnath', 'Kushinagar', 'Lumbini', 'He was born at Lumbini and gave his first sermon at Sarnath.'],
    ['Jainism', M, 'Vardhamana Mahavira was the 24th Tirthankara of', 'Jainism', 'Buddhism', 'Sikhism', 'Zoroastrianism', 'Tirthankaras are the great teachers of Jainism.'],
    ['Jainism and Buddhism', M, 'Ahimsa, a central teaching of Jainism and Buddhism, means', 'non-violence towards all living beings', 'giving gifts to priests', 'fasting every Monday', 'conquering neighbours', 'Mahavira taught that no living being should be harmed.'],
    ['The Vedas', H, 'The ideas of brahman and atman are discussed mainly in the', 'Upanishads', 'Arthashastra', 'Jataka tales', 'Akbarnama', 'The Upanishads are philosophical texts that end the Vedic collections.'],
  ],
  'New Beginnings: Cities and States': [
    ['Mahajanapadas', E, 'The large kingdoms and republics of north India around the 6th century BCE were called', 'mahajanapadas', 'sultanates', 'presidencies', 'subas', 'Early Buddhist and Jain texts name sixteen of them.'],
    ['Mahajanapadas', M, 'How many mahajanapadas are listed in early Buddhist and Jain texts?', '16', '8', '25', '32', 'They included Magadha, Kosala, Vajji, Avanti and Gandhara.'],
    ['Magadha', M, 'Which mahajanapada became the most powerful, with its capital first at Rajagriha and later at Pataliputra?', 'Magadha', 'Kosala', 'Avanti', 'Gandhara', 'Fertile land, iron ore and rivers helped Magadha grow strong.'],
    ['Republics', H, 'The Vajji mahajanapada, with its capital at Vaishali, was governed by', 'an assembly of many people (a gana or sangha)', 'a single emperor', 'a foreign governor', 'a sultan', 'Some mahajanapadas, like the Vajji, were ganas or sanghas ruled by assemblies.'],
  ],
  'The Rise of Empires': [
    ['The Mauryas', E, 'Who founded the Maurya Empire?', 'Chandragupta Maurya', 'Ashoka', 'Bimbisara', 'Samudragupta', 'Chandragupta Maurya founded it around 321 BCE with the help of Chanakya.'],
    ['The Mauryas', M, 'Chanakya (Kautilya), adviser to Chandragupta Maurya, is known for the book', 'Arthashastra', 'Abhijnanashakuntalam', 'Akbarnama', 'Rig Veda', 'The Arthashastra deals with government, taxes and the economy.'],
    ['Ashoka', M, 'Emperor Ashoka gave up war after the bloodshed of the battle of', 'Kalinga', 'Panipat', 'Plassey', 'Haldighati', 'After Kalinga he spread his idea of dhamma through inscriptions.'],
    ['Ashoka', M, 'The national emblem of India is adapted from the Lion Capital of Ashoka at', 'Sarnath', 'Sanchi', 'Delhi', 'Ujjain', 'It was adopted as the national emblem on 26 January 1950.'],
    ['The Mauryas', H, 'Megasthenes, who described Pataliputra in his book Indica, was an envoy of', 'the Greek ruler Seleucus', 'the Chinese emperor', 'Babur', 'the Portuguese king', 'Seleucus Nicator sent Megasthenes to the court of Chandragupta Maurya.'],
  ],
  'The Age of Reorganisation': [
    ['The Kushanas', M, 'Kanishka was a famous ruler of the', 'Kushana dynasty', 'Maurya dynasty', 'Gupta dynasty', 'Chola dynasty', 'Kanishka supported Buddhism; the Kushanas ruled from Central Asia to north India.'],
    ['The Satavahanas', M, 'The Satavahanas ruled mainly in the', 'Deccan', 'Kashmir valley', 'Bengal delta', 'Thar Desert', 'Their kingdom lay across present-day Maharashtra, Telangana and Andhra Pradesh.'],
    ['The Shungas', H, 'Pushyamitra founded which dynasty after the last Maurya ruler?', 'Shunga', 'Gupta', 'Kushana', 'Satavahana', 'Pushyamitra Shunga took power around 185 BCE.'],
    ['The Sangam age', M, 'The Cheras, the Cholas and the Pandyas ruled in', 'the far south (the Tamil region)', 'Kashmir', 'Gujarat', 'Bengal', 'Sangam poems in Tamil describe these three kingdoms.'],
    ['Art', H, 'The Gandhara school of art, which made Buddha images with Greek influence, flourished under the', 'Kushanas', 'Cholas', 'Marathas', 'Mughals', 'Gandhara lay in the north-west, where Indian and Greek styles met.'],
  ],
  'The Gupta Era: An Age of Tireless Creativity': [
    ['Gupta rulers', M, 'Which Gupta ruler is praised as a great conqueror in the Prayaga (Allahabad) pillar inscription?', 'Samudragupta', 'Chandragupta Maurya', 'Ashoka', 'Kanishka', 'The poet Harishena wrote this prashasti (praise) of Samudragupta.'],
    ['Science', E, 'Aryabhata, the mathematician and astronomer of the Gupta age, wrote the', 'Aryabhatiya', 'Arthashastra', 'Meghaduta', 'Indica', 'Aryabhata explained that the earth rotates on its axis.'],
    ['Literature', M, 'Kalidasa, a great poet of the Gupta age, wrote', 'Abhijnanashakuntalam', 'Arthashastra', 'Aryabhatiya', 'Indica', 'Kalidasa also wrote Meghaduta.'],
    ['Gupta rulers', M, 'Which Gupta ruler took the title Vikramaditya?', 'Chandragupta II', 'Samudragupta', 'Chandragupta I', 'Skandagupta', 'Chandragupta II is the Gupta ruler best known as Vikramaditya.'],
    ['Travellers', H, 'The Chinese pilgrim who visited India in the reign of Chandragupta II was', 'Faxian (Fa-Hien)', 'Xuanzang (Hiuen Tsang)', 'Ibn Battuta', 'Al-Biruni', 'Xuanzang came later, in the time of Harsha.'],
  ],
};

const NEW_SCIENCE = {
  'Stars and the Solar System': [
    ['Stars', E, 'Which star is closest to the earth?', 'The Sun', 'Proxima Centauri', 'Sirius', 'The Pole Star', 'Proxima Centauri is the nearest star after the Sun.'],
    ['Stars', M, 'The distance light travels in one year is called a', 'light year', 'kilometre year', 'solar mile', 'star metre', 'Light travels about 9.46 lakh crore km in a year.'],
    ['Planets', E, 'Which planet is known as the Red Planet?', 'Mars', 'Jupiter', 'Venus', 'Saturn', 'Iron oxide (rust) in its soil makes Mars look red.'],
    ['Planets', M, 'Which is the largest planet of the solar system?', 'Jupiter', 'Saturn', 'Earth', 'Neptune', 'Jupiter is more than eleven times as wide as the earth.'],
    ['Planets', M, 'Which planet is closest to the Sun?', 'Mercury', 'Venus', 'Mars', 'Earth', 'Mercury takes only about 88 days to go round the Sun.'],
    ['Planets', M, 'Which is the hottest planet of the solar system?', 'Venus', 'Mercury', 'Mars', 'Jupiter', 'The thick carbon dioxide atmosphere of Venus traps heat.'],
    ['The Moon', E, 'The Moon shines because it', 'reflects sunlight', 'makes its own light', 'burns gases', 'reflects the earth\'s light only', 'The Moon has no light of its own.'],
    ['Constellations', M, 'The Pole Star can be found with the help of the constellation', 'Ursa Major (Saptarishi)', 'Orion', 'Scorpius', 'Leo', 'The two end stars of Ursa Major point towards the Pole Star.'],
    ['Satellites', M, 'India\'s first artificial satellite was', 'Aryabhata', 'Chandrayaan-1', 'Mangalyaan', 'INSAT-1A', 'Aryabhata was launched in 1975.'],
    ['The Moon', H, 'The day on which the Moon cannot be seen from the earth is called', 'new moon day (amavasya)', 'full moon day (purnima)', 'half moon day', 'crescent day', 'On new moon day the Moon\'s lit side faces away from the earth.'],
    ['Constellations', M, 'A group of stars that forms a recognisable pattern in the sky is a', 'constellation', 'galaxy', 'comet', 'meteor', 'Orion and Ursa Major are well-known constellations.'],
    ['Meteors', H, 'The "shooting stars" seen streaking across the night sky are', 'meteors', 'comets', 'planets', 'satellites', 'Meteors are small bodies that burn up as they enter the earth\'s atmosphere.'],
  ],
  'Pollution of Air and Water': [
    ['Air pollution', E, 'Which poisonous gas is given out when fuels burn without enough air?', 'Carbon monoxide', 'Oxygen', 'Nitrogen', 'Water vapour', 'Carbon monoxide reduces the blood\'s ability to carry oxygen.'],
    ['Air pollution', M, 'Acid rain is caused mainly by', 'sulphur dioxide and nitrogen dioxide', 'oxygen and nitrogen', 'helium', 'water vapour alone', 'These gases dissolve in rain water to form acids.'],
    ['Air pollution', M, 'Acid rain turning the marble of the Taj Mahal yellow is called', 'marble cancer', 'smog', 'global warming', 'erosion of soil', 'Gases from nearby industries form acid rain that eats into the marble.'],
    ['Air pollution', M, 'CNG is better than petrol and diesel for vehicles because it', 'gives out fewer harmful gases', 'is free of cost', 'makes engines louder', 'does not burn', 'Delhi moved its buses to CNG to reduce air pollution.'],
    ['Air pollution', M, 'Chlorofluorocarbons (CFCs), once used in refrigerators, damage the', 'ozone layer', 'soil', 'rivers', 'forests', 'The ozone layer protects us from the Sun\'s ultraviolet rays.'],
    ['Water pollution', E, 'Water that is safe for drinking is called', 'potable water', 'sewage', 'sea water', 'waste water', 'Potable water is free from germs and harmful chemicals.'],
    ['Water pollution', M, 'Which is a simple way of making water safe to drink at home?', 'Boiling it', 'Adding salt', 'Freezing it', 'Adding sugar', 'Boiling kills most germs.'],
    ['Water pollution', M, 'Adding chlorine tablets to water is done to', 'kill germs', 'remove salt', 'add minerals', 'make it sweet', 'Chlorination is widely used to treat drinking water.'],
    ['Water pollution', H, 'Drinking water polluted by untreated sewage can spread diseases such as', 'cholera and typhoid', 'diabetes and asthma', 'night blindness and scurvy', 'goitre and rickets', 'Germs from sewage in water cause cholera, typhoid and jaundice; the others are not caught from water.'],
    ['Water pollution', H, 'Extra fertiliser washed into a pond makes algae grow very fast. When the algae die and rot, fish in the pond', 'die for want of oxygen', 'grow faster', 'turn green', 'get more food and multiply', 'Bacteria that break down dead algae use up the oxygen dissolved in the water.'],
  ],
};

/** RMS Class IX science chapters that are in the AISSEE-2027 Class IX list (the rest are left out). */
const SCIENCE_FROM_RMS = new Set([
  'Crop Production', 'Microorganisms', 'Cell', 'Reproduction in Plants/Animals/Organisms', 'Adolescence', 'Puberty',
  'Endocrine Glands and Hormones', 'Force and Pressure', 'Friction', 'Types of Friction', 'Sound and Light',
  'Reflection and Dispersion of Light', 'Chemical Effects of Current', 'Electroplating', 'Metals and Non-metals',
  'Coal and Petroleum', 'Combustion and Flame', 'Conservation of Plants and Animals', 'Synthetic Fibres and Plastics',
  'Global Warming', 'Natural Phenomena',
]);

const rows = (r, section, table) => Object.entries(table).flatMap(([chapter, list]) => list.map(([topic, difficulty, prompt, correct, w1, w2, w3, explanation]) =>
  make(r, { section, chapter, topic, difficulty, prompt, correct, wrong: [w1, w2, w3], explanation })));

export const SOCIAL_CHAPTERS = [...new Set([...Object.values(FROM_RMS), ...Object.keys(NEW_SOCIAL)])];

export function aisseeSocial9(r) {
  const fromRms = social9(r).filter((q) => q.chapter in FROM_RMS).map((q) => ({ ...q, chapter: FROM_RMS[q.chapter] }));
  const out = [...fromRms, ...rows(r, 'Social Science', NEW_SOCIAL)];
  for (const c of SOCIAL_CHAPTERS) if (!out.some((q) => q.chapter === c)) throw new Error(`Social Science: no question for ${c}`);
  return out;
}

export function aisseeScience9(r) {
  const fromRms = science9(r).filter((q) => SCIENCE_FROM_RMS.has(q.chapter)).map((q) => ({ ...q, section: 'General Science' }));
  return [...fromRms, ...rows(r, 'General Science', NEW_SCIENCE)];
}

/** AISSEE intelligence generator topics → the bulletin's seven Class IX intelligence topics. */
const INTELLIGENCE_CHAPTER = {
  Analogies: 'Analogies', Patterns: 'Patterns', Classification: 'Classification', 'Visual reasoning': 'Visual and Logical Reasoning',
  'Logical reasoning': 'Visual and Logical Reasoning', 'Series and sequences': 'Series and Sequences', 'Familial relations': 'Familial Relations',
  'Coding and decoding': 'Critical Thinking and Problem Solving', 'Mathematical operations': 'Critical Thinking and Problem Solving',
};
export function intelligenceChapter(q) {
  const chapter = INTELLIGENCE_CHAPTER[q.topic];
  if (!chapter) throw new Error(`Intelligence: no chapter for topic ${q.topic}`);
  return { ...q, chapter };
}
