// Social Science in English: RMS CET Class IX (NCERT Class 8 'Exploring Society: India and Beyond' chapters as revised by
// the NTA corrigendum of 6 Nov 2026) and AISSEE Class IX (the Appendix III chapters, NCERT Class 6–8). Chapter names are
// the ones the bulletins use; the builder keeps only the chapters each exam lists.
// Rows: difficulty|topic|prompt|correct|wrong; wrong; wrong|explanation, under an "@ Chapter" line.
import { E, H, M, q, wrongs } from './lib.mjs';
import { rng } from '../netarhat/core.mjs';

const ROWS = `
@ Natural Resources and Their Use
E|Resources|Anything in nature that people use to meet their needs is a|natural resource|man-made resource; human resource only; machine|Air, water, soil and minerals are natural resources.
M|Resources|Resources that can be replaced by nature in a short time are|renewable resources|non-renewable resources; fossil fuels; minerals|Sunlight, wind and forests (if used wisely) are renewable.
M|Resources|Coal and petroleum are|non-renewable resources|renewable resources; inexhaustible; human-made|They take millions of years to form.
M|Resources|Resources whose use is planned so that future generations can also use them are being used|sustainably|wastefully; illegally; carelessly|Sustainable use balances present and future needs.
M|Resources|Which state has the largest coal reserves in India?|Jharkhand|Kerala; Punjab; Goa|The Chota Nagpur plateau is rich in coal; Odisha and Chhattisgarh also have large reserves.
M|Resources|Bauxite is the ore of|aluminium|iron; copper; gold|Odisha has large bauxite deposits.
M|Resources|Mica, used in electrical goods, is mined mainly in|Jharkhand, Andhra Pradesh and Rajasthan|Punjab and Haryana; Kerala and Goa; Assam only|India is a major mica producer.
M|Resources|Iron ore mines at Bailadila are in|Chhattisgarh|Kerala; Punjab; Assam|Bailadila has high-grade iron ore.
M|Water|Which is the largest source of irrigation in India today?|Wells and tube wells|Canals only; Tanks only; Rainwater in rivers|Groundwater irrigates more land than canals.
M|Water|Rainwater harvesting means|collecting and storing rainwater for later use|stopping rain; draining all water to the sea; making clouds|It recharges groundwater.
M|Soil|The top layer of soil, rich in humus, is the|topsoil|bedrock; subsoil; parent rock|It is the most fertile layer.
M|Soil|Soil erosion can be checked by|planting trees and terrace farming|cutting forests; overgrazing; mining hills|Roots bind the soil.
M|Soil|Steps cut on hill slopes for farming are called|terraces|ravines; dunes; levees|Terrace farming checks soil erosion.
M|Land use|Land used to grow crops is|agricultural land|forest land only; barren land; wasteland|Over half of India's land is cultivated.
M|Energy|Solar parks, wind farms and small hydropower are examples of|renewable energy|fossil fuels; nuclear weapons; coal mines|They reduce dependence on coal.
H|Energy|The Bhadla Solar Park, one of the largest in the world, is in|Rajasthan|Kerala; Assam; Punjab|The Thar region gets strong sunshine.
M|Forests|Sacred groves, small forests protected by local communities, show|traditional conservation of forests|deforestation; mining; poaching|Communities protect them for religious reasons.
M|Water|The Chipko movement of the 1970s was started to|save trees from being cut|build dams; start factories; dig wells|People hugged trees to stop felling.
M|Minerals|Minerals that contain metals are called|metallic minerals|non-metallic minerals; fuels only; soils|Iron ore and bauxite are metallic.
M|Minerals|Limestone, gypsum and mica are|non-metallic minerals|metallic minerals; fossil fuels; metals|They contain no metal that is extracted.
H|Resources|Which mineral fuel is formed from the remains of tiny sea organisms buried under rocks?|Petroleum|Coal; Bauxite; Mica|Petroleum forms in sedimentary rocks under the sea.
M|Resources|Human resources means|people with their skills and knowledge|minerals in the earth; forests; rivers|Education and health improve human resources.
@ Reshaping India's Political Map
M|Delhi Sultanate|The Delhi Sultanate was founded in 1206 by|Qutb-ud-din Aibak|Alauddin Khalji; Babur; Iltutmish|He was a general of Muhammad Ghori.
M|Delhi Sultanate|The construction of the Qutb Minar was begun by|Qutb-ud-din Aibak|Akbar; Shah Jahan; Sher Shah Suri|It was completed by Iltutmish.
M|Delhi Sultanate|The only woman ruler of the Delhi Sultanate was|Razia Sultan|Nur Jahan; Rani Durgavati; Ahilyabai Holkar|She ruled from 1236 to 1240.
M|Delhi Sultanate|The Delhi Sultan known for market control and price regulation was|Alauddin Khalji|Balban; Ibrahim Lodi; Firuz Shah Tughlaq|He fixed prices of goods in Delhi.
M|Delhi Sultanate|The Sultan who shifted his capital from Delhi to Daulatabad was|Muhammad bin Tughlaq|Alauddin Khalji; Iltutmish; Bahlul Lodi|The move caused great hardship.
M|Delhi Sultanate|The last dynasty of the Delhi Sultanate was the|Lodi dynasty|Tughlaq dynasty; Khalji dynasty; Slave dynasty|Ibrahim Lodi was defeated by Babur in 1526.
M|Vijayanagara|The Vijayanagara Empire was founded in 1336 by|Harihara and Bukka|Krishnadevaraya; Pulakeshin II; Rajendra Chola|Its capital was Hampi.
M|Vijayanagara|The most famous ruler of Vijayanagara was|Krishnadevaraya|Harihara; Devaraya I; Aliya Rama Raya|He ruled from 1509 to 1529.
H|Vijayanagara|The Battle of Talikota (1565) led to the decline of|the Vijayanagara Empire|the Mughal Empire; the Maratha kingdom; the Delhi Sultanate|An alliance of Deccan sultanates defeated Vijayanagara.
M|Mughals|The First Battle of Panipat (1526) was fought between|Babur and Ibrahim Lodi|Akbar and Hemu; Humayun and Sher Shah; Ahmad Shah Abdali and the Marathas|Babur's victory founded the Mughal Empire.
M|Mughals|The Second Battle of Panipat (1556) was won by the forces of|Akbar|Hemu; Babur; Sher Shah Suri|Akbar's general Bairam Khan led the army.
M|Mughals|Sher Shah Suri is remembered for|building roads and introducing the rupiya coin|building the Taj Mahal; founding Hampi; writing the Ain-i-Akbari|He rebuilt the Grand Trunk Road.
M|Mughals|The Battle of Haldighati (1576) was fought between Akbar's army and|Maharana Pratap|Shivaji; Rani Durgavati; Hemu|Maharana Pratap continued resisting the Mughals.
M|Mughals|The Mughal emperor who extended the empire furthest south was|Aurangzeb|Babur; Humayun; Jahangir|He spent his last decades in the Deccan.
H|Mughals|Akbar's system of ranking officers by the number of cavalry they kept was the|mansabdari system|iqta system; zamindari only; ryotwari system|Each mansabdar held a numerical rank (zat).
M|Mughals|Rani Durgavati, who fought against Mughal forces, ruled|Gondwana (Garha-Katanga)|Mewar; Jhansi; Kittur|She died in battle in 1564.
M|Ahoms|The Ahoms, who resisted the Mughals for long, ruled in present-day|Assam|Punjab; Gujarat; Kerala|The Ahom kingdom lasted about 600 years.
H|Ahoms|The Ahom general who defeated the Mughals at the Battle of Saraighat (1671) was|Lachit Borphukan|Chhatrapati Shivaji; Banda Bahadur; Raja Todar Mal|Lachit Diwas is observed on 24 November.
M|Delhi Sultanate|Iltutmish introduced the silver coin called the|tanka|rupiya; dam; mohur|The copper coin was the jital.
M|Sikh Gurus|Guru Tegh Bahadur was executed in Delhi in 1675 on the orders of|Aurangzeb|Akbar; Jahangir; Shah Jahan|Gurdwara Sis Ganj marks the place.
@ The Rise of the Marathas
E|Marathas|The founder of the Maratha kingdom was|Chhatrapati Shivaji Maharaj|Peshwa Bajirao I; Shahu; Balaji Vishwanath|He was crowned in 1674 at Raigad.
M|Marathas|Shivaji was crowned Chhatrapati in 1674 at|Raigad|Pune; Satara; Kolhapur|Raigad was his capital.
M|Marathas|Shivaji's mother, who greatly influenced him, was|Jijabai|Tarabai; Ahilyabai; Lakshmibai|She taught him stories of courage.
M|Marathas|Shivaji's council of eight ministers was called the|Ashta Pradhan|Navaratna; Panch Pradhan; Majlis|The Peshwa was the chief minister.
M|Marathas|Shivaji is known for building a strong|navy and chain of forts|cavalry of elephants only; desert camps; river canals only|He built sea forts like Sindhudurg.
M|Marathas|Shivaji escaped in 1666 from house arrest at|Agra|Delhi; Lahore; Golconda|He escaped hidden in fruit baskets, as the story goes.
M|Marathas|Under the Peshwas, the Maratha capital was|Pune|Raigad; Delhi; Nagpur|The Peshwas ruled from Shaniwar Wada.
M|Marathas|The Peshwa who expanded Maratha power into northern India and never lost a battle was|Bajirao I|Balaji Vishwanath; Madhavrao I; Nana Sahib|He ruled as Peshwa from 1720 to 1740.
M|Marathas|The Third Battle of Panipat (1761) was fought between the Marathas and|Ahmad Shah Abdali|Babur; Nadir Shah; Robert Clive|The Marathas suffered a heavy defeat.
M|Marathas|Taxes collected by the Marathas from areas outside their direct rule were|chauth and sardeshmukhi|jizya and zakat; rent and tithe; octroi and toll|Chauth was one-fourth of the revenue.
H|Marathas|The queen of Indore known for her just rule and for rebuilding temples across India was|Ahilyabai Holkar|Tarabai; Jijabai; Rani Lakshmibai|She rebuilt the Kashi Vishwanath temple in 1780.
H|Marathas|Tarabai led the Maratha resistance against Aurangzeb after the death of her husband|Rajaram|Shivaji; Sambhaji; Shahu|She ruled as regent for her son.
M|Marathas|The Maratha confederacy included powerful families such as the|Holkars, Scindias, Gaekwads and Bhonsles|Lodis and Sayyids; Cholas and Pandyas; Ahoms and Koches|They ruled Indore, Gwalior, Baroda and Nagpur.
M|Marathas|Sindhudurg, a sea fort built by Shivaji, is in present-day|Maharashtra|Gujarat; Kerala; Odisha|It lies off the Konkan coast.
M|Marathas|Kanhoji Angre is remembered as a great|Maratha naval commander|Mughal painter; Sikh Guru; Vijayanagara poet|He defended the Konkan coast in the early 18th century.
M|Marathas|Guerrilla warfare used by Shivaji's army in hilly terrain is also called|ganimi kava|chakravyuha; blitzkrieg; trench warfare|Small, quick attacks suited the Sahyadri hills.
@ The Colonial Era in India
E|East India Company|The English East India Company was established in|1600|1757; 1857; 1498|It came to India as a trading company.
M|East India Company|The first Portuguese to reach India by sea was|Vasco da Gama|Columbus; Magellan; Francis Drake|He reached Calicut in 1498.
M|Battles|The Battle of Plassey (1757) was fought between the Company and|Siraj-ud-Daulah|Tipu Sultan; Mir Qasim; Haidar Ali|Robert Clive won, helped by Mir Jafar's betrayal.
M|Battles|The Battle of Buxar (1764) gave the Company the right to collect revenue (diwani) of|Bengal, Bihar and Odisha|Punjab and Sindh; Mysore and Madras; Awadh and Delhi|The Mughal emperor granted the diwani in 1765.
M|Policies|The Doctrine of Lapse was introduced by|Lord Dalhousie|Lord Cornwallis; Lord Wellesley; Lord Curzon|Kingdoms without a natural heir were annexed.
M|Policies|The Subsidiary Alliance system was introduced by|Lord Wellesley|Lord Dalhousie; Lord Ripon; Warren Hastings|Indian rulers had to keep British troops and pay for them.
M|Policies|The Permanent Settlement of land revenue (1793) was introduced in Bengal by|Lord Cornwallis|Lord Dalhousie; Lord Curzon; Lord Mayo|Zamindars paid a fixed revenue.
M|Mysore|Tipu Sultan, the 'Tiger of Mysore', died in 1799 defending|Srirangapatna|Hyderabad; Madras; Calicut|He fell in the Fourth Anglo-Mysore War.
M|Revolt of 1857|The Revolt of 1857 began at|Meerut|Delhi; Kanpur; Lucknow|Sepoys revolted on 10 May 1857.
M|Revolt of 1857|The rebels of 1857 declared as their emperor|Bahadur Shah Zafar|Nana Sahib; Tantia Tope; Kunwar Singh|He was the last Mughal emperor.
M|Revolt of 1857|Rani Lakshmibai led the revolt of 1857 at|Jhansi|Kanpur; Lucknow; Bareilly|She died fighting at Gwalior in 1858.
M|Revolt of 1857|Kunwar Singh, an elderly leader of the 1857 revolt, was from|Bihar|Punjab; Kerala; Assam|He fought from Jagdishpur.
M|Revolt of 1857|After 1857, the power to rule India passed from the Company to|the British Crown|the Mughal emperor; the Marathas; the French|The Government of India Act of 1858 ended Company rule.
M|Economy|The 'drain of wealth' theory, which showed how Britain took India's wealth, was put forward by|Dadabhai Naoroji|Bal Gangadhar Tilak; Raja Ram Mohan Roy; Lala Lajpat Rai|He wrote 'Poverty and Un-British Rule in India'.
M|Economy|Under colonial rule, Indian weavers suffered because|cheap machine-made cloth from Britain flooded Indian markets|they got too many orders; cotton was banned; they all moved abroad|Handloom industries declined.
M|Economy|Indigo farmers in Champaran (Bihar) were helped in 1917 by|Mahatma Gandhi|Jawaharlal Nehru; Bhagat Singh; Subhas Chandra Bose|It was Gandhi's first satyagraha in India.
M|Education|English education in India was promoted through Macaulay's Minute of|1835|1757; 1905; 1947|It made English the medium of higher education.
H|Railways|The first passenger train in India ran in 1853 between|Bombay and Thane|Calcutta and Delhi; Madras and Bangalore; Lahore and Amritsar|It covered about 34 km.
M|Reformers|Sati was abolished in 1829 with the efforts of|Raja Ram Mohan Roy|Swami Vivekananda; Jyotirao Phule; Syed Ahmad Khan|Lord William Bentinck passed the law.
M|Reformers|The Widow Remarriage Act of 1856 was passed after a campaign by|Ishwar Chandra Vidyasagar|Raja Ram Mohan Roy; Dayanand Saraswati; Annie Besant|He was a scholar from Bengal.
M|Reformers|Savitribai Phule is remembered as a pioneer of|girls' education|railways; the navy; the textile industry|She and Jyotirao Phule opened a girls' school in Pune in 1848.
M|Tribal revolts|Birsa Munda led a movement of the|Munda tribe|Santhals only; Bhils of Rajasthan; Khasis|He fought British rule and the moneylenders in Chota Nagpur.
M|Tribal revolts|The Santhal rebellion of 1855 was led by|Sidhu and Kanhu|Birsa Munda; Alluri Sitarama Raju; Tilka Manjhi|It took place in the Rajmahal hills.
@ Universal Franchise and India's Electoral System
E|Elections|Universal adult franchise means|every adult citizen has the right to vote|only educated people can vote; only taxpayers can vote; only men can vote|It is based on equality.
M|Elections|The minimum age for voting in India is|18 years|21 years; 25 years; 16 years|It was lowered from 21 by the 61st Amendment (1988).
M|Elections|India's first general elections were held in|1951–52|1947; 1950; 1957|They took place over several months.
M|Elections|Elections in India are conducted by the|Election Commission of India|Supreme Court; Parliament; President alone|It is an independent constitutional body.
M|Elections|National Voters' Day is celebrated on 25 January because on that day in 1950|the Election Commission was set up|the Constitution was signed; India became independent; the first election ended|It marks the founding of the Election Commission.
M|Elections|An EVM is a|electronic voting machine|ballot box made of steel; type of voter card; party symbol|It records votes electronically.
M|Elections|VVPAT attached to an EVM lets a voter|see a printed slip confirming the vote|vote twice; vote online; change the vote later|Voter Verifiable Paper Audit Trail.
M|Elections|The rules political parties and candidates must follow during elections are called the|Model Code of Conduct|Directive Principles; Fundamental Duties; Preamble|It comes into force when elections are announced.
M|Elections|An area that elects one representative is called a|constituency|state; district headquarters; ward only|India has 543 Lok Sabha constituencies.
M|Elections|The minimum age to contest elections for the Lok Sabha is|25 years|18 years; 30 years; 35 years|For the Rajya Sabha it is 30 years.
M|Elections|NOTA on the voting machine allows a voter to|reject all candidates|vote for all candidates; skip voting secretly at home; vote twice|None Of The Above was introduced in 2013.
M|Elections|The indelible ink mark on a voter's finger is put to|prevent a person from voting twice|show the party voted for; decorate the hand; mark illiterate voters|The ink stays for many days.
H|Elections|The first Chief Election Commissioner of India was|Sukumar Sen|T. N. Seshan; B. R. Ambedkar; Rajendra Prasad|He conducted the first two general elections.
M|Elections|An election held to fill a seat that falls vacant between general elections is a|by-election|general election; referendum; census|It is also called a bye-poll.
M|Elections|A party recognised as a national party gets|a reserved election symbol across India|a seat in the Supreme Court; free land; the right to make laws alone|Symbols help voters identify parties.
M|Elections|Secret ballot means that|no one else knows whom a voter voted for|votes are counted secretly by one person; elections are held at night; voters do not need ID|It lets people vote without fear.
@ The Parliamentary System: Legislature and Executive
E|Parliament|The Parliament of India consists of|the President, the Lok Sabha and the Rajya Sabha|only the Lok Sabha; the Prime Minister and the Cabinet; the Supreme Court and the President|All three together form Parliament.
M|Parliament|The Lok Sabha is also called the|House of the People|Council of States; Upper House; Legislative Council|Its members are directly elected.
M|Parliament|The Rajya Sabha is also called the|Council of States|House of the People; Lower House; Gram Sabha|Its members are elected by state legislatures.
M|Parliament|How many elected seats does the Lok Sabha have at present?|543|250; 552; 500|Each seat is a constituency.
M|Parliament|The Rajya Sabha is a permanent house; one-third of its members retire every|two years|five years; one year; six months|Each member's term is six years.
M|Parliament|The normal term of the Lok Sabha is|five years|six years; four years; two years|It can be dissolved earlier.
M|Parliament|The presiding officer of the Lok Sabha is the|Speaker|Vice-President; Prime Minister; Chief Justice|The Speaker conducts the house.
M|Parliament|The chairperson of the Rajya Sabha is the|Vice-President of India|Speaker; President; Prime Minister|The Vice-President is ex-officio Chairman.
M|Executive|The Prime Minister is appointed by the|President|Speaker; Chief Justice; Rajya Sabha|The leader of the majority in the Lok Sabha is appointed.
M|Executive|The Council of Ministers is collectively responsible to the|Lok Sabha|Rajya Sabha; President; Supreme Court|It must enjoy the confidence of the Lok Sabha.
M|Legislature|A money bill can be introduced only in the|Lok Sabha|Rajya Sabha; Supreme Court; Vidhan Parishad|The Rajya Sabha can only suggest changes.
M|Legislature|A bill becomes a law after it is passed by both houses and|signed by the President|approved by the Chief Justice; signed by the Speaker alone; printed in newspapers|This is called the President's assent.
M|Legislature|The first hour of a sitting of Parliament, when members ask questions, is the|Question Hour|Zero Hour; Recess; Adjournment|Ministers must answer.
M|Legislature|A joint sitting of both houses of Parliament is presided over by the|Speaker of the Lok Sabha|President; Vice-President; Prime Minister|It is called to settle deadlocks on bills.
M|States|The legislature of a state is called the|Vidhan Sabha (Legislative Assembly)|Lok Sabha; Rajya Sabha; Gram Sabha|Some states also have a Vidhan Parishad.
M|States|The head of the government in a state is the|Chief Minister|Governor; President; Speaker|The Governor is the constitutional head.
H|Parliament|The new Parliament House was inaugurated in|2023|2014; 2019; 2020|It is in New Delhi beside the old building.
M|Executive|The real executive power at the Centre lies with the|Prime Minister and the Council of Ministers|President alone; Supreme Court; Election Commission|The President acts on their advice.
@ Factors of Production
E|Factors|The four factors of production are|land, labour, capital and entrepreneurship|money, banks, shops and roads; water, air, fire and earth; teachers, doctors, farmers and soldiers|All four are needed to produce goods.
M|Factors|In economics, 'land' includes|all natural resources such as soil, water and minerals|only farmland; only buildings; only money|Land is any gift of nature used in production.
M|Factors|Human effort used in production is called|labour|capital; land; rent|Workers provide labour.
M|Factors|Tools, machines and buildings used in production are called|physical capital|land; labour; wages|They are made by people to produce more goods.
M|Factors|Money used to buy raw materials and pay wages is|working capital|fixed capital; land; rent|It is used up in one round of production.
M|Factors|A person who brings land, labour and capital together and takes risks is an|entrepreneur|labourer; landlord; consumer|Entrepreneurs organise production.
M|Factors|The reward for land is|rent|wages; interest; profit|Each factor gets a reward.
M|Factors|The reward for labour is|wages|rent; interest; profit|Workers are paid wages.
M|Factors|The reward for capital is|interest|rent; wages; profit|Lenders earn interest.
M|Factors|The reward for entrepreneurship is|profit|rent; wages; interest|Entrepreneurs earn profit (or bear loss).
M|Human capital|Investment in education and health makes people more productive. This is building|human capital|physical capital; land; rent|Skilled, healthy workers produce more.
M|Sectors|Agriculture, fishing and mining belong to the|primary sector|secondary sector; tertiary sector; service sector only|They use natural resources directly.
M|Sectors|Manufacturing cloth from cotton belongs to the|secondary sector|primary sector; tertiary sector; quaternary sector|It changes raw materials into goods.
M|Sectors|Banking, transport and teaching belong to the|tertiary (service) sector|primary sector; secondary sector; mining sector|They provide services.
M|Factors|A small potter uses clay, a wheel, his own work and his idea to sell pots. The wheel is an example of|capital|land; labour; profit|It is a tool made to help production.
H|Factors|Fixed capital is so called because it|can be used again and again over many years|is used only once; is fixed to the ground always; cannot be sold|Machines and buildings are fixed capital.
@ Citizenship: Rights and Duties
E|Rights|The Fundamental Rights are given in|Part III of the Constitution|Part IV; Part IVA; Schedule 7|They are justiciable.
M|Rights|The Right to Constitutional Remedies was called the 'heart and soul' of the Constitution by|B. R. Ambedkar|Jawaharlal Nehru; Mahatma Gandhi; Sardar Patel|It lets citizens go to court if their rights are violated.
M|Rights|The Right to Education makes free and compulsory education a right for children aged|6 to 14 years|3 to 10 years; 10 to 18 years; 14 to 21 years|Article 21A was added in 2002.
M|Rights|Untouchability is abolished by|Article 17|Article 21; Article 51A; Article 370|Practising it is a punishable offence.
M|Rights|The Right against Exploitation prohibits|child labour in factories and human trafficking|the right to vote; freedom of speech; going to court|It protects the weak.
M|Rights|Freedom of speech and expression is part of the|Right to Freedom|Right to Equality; Cultural and Educational Rights; Right against Exploitation|It is in Article 19.
M|Duties|Fundamental Duties were added to the Constitution in|1976|1950; 1947; 2002|By the 42nd Amendment, on the advice of the Swaran Singh Committee.
M|Duties|How many Fundamental Duties are there now?|11|10; 12; 6|The 11th was added in 2002.
M|Duties|Which of these is a Fundamental Duty?|To protect the natural environment|To vote in every election by law; To pay a fixed tax to the village; To join the army compulsorily|Article 51A lists the duties.
M|Duties|The duty added in 2002 asks parents to|provide education to their children aged 6 to 14|vote in elections; plant trees; join the army|It matches the Right to Education.
M|Citizenship|India has|single citizenship|dual citizenship of state and country; no citizenship; triple citizenship|A person is a citizen of India, not of a state.
M|Citizenship|Indian citizenship can be acquired by birth, descent, registration and|naturalisation|marriage to a tourist; buying land; paying tax|The Citizenship Act of 1955 lists the ways.
M|Rights|Writs to protect Fundamental Rights can be issued by the|Supreme Court and High Courts|President only; Parliament; Election Commission|Article 32 and Article 226.
M|Rights|The writ of habeas corpus is issued to|produce a detained person before the court|transfer a case; stop a public official from acting; order an exam|It protects personal liberty.
M|Directive Principles|The Directive Principles of State Policy are guidelines for the|government to make laws for people's welfare|courts to punish criminals; citizens to vote; police to arrest|They are not enforceable by courts.
M|Rights|Right to Equality includes|equality before law|right to property; right to vote at 16; right to free travel abroad|Article 14 gives equality before law.
M|Citizenship|Respecting the national flag and the national anthem is a|Fundamental Duty|Fundamental Right; Directive Principle; Writ|It is the first Fundamental Duty.
M|Rights|The Right to Freedom of Religion allows every person to|profess, practise and propagate their religion|force others to convert; avoid all laws; build anything anywhere|It is subject to public order and health.
@ India's Long Road to Independence
E|Congress|The Indian National Congress was founded in|1885|1857; 1905; 1919|Its first session was held in Bombay.
M|Congress|The first president of the Indian National Congress was|W. C. Bonnerjee|A. O. Hume; Dadabhai Naoroji; Gopal Krishna Gokhale|A. O. Hume helped found it.
M|Partition of Bengal|Bengal was partitioned in 1905 by|Lord Curzon|Lord Dalhousie; Lord Mountbatten; Lord Ripon|It led to the Swadeshi movement.
M|Swadeshi|The Swadeshi movement urged people to|use Indian-made goods and boycott foreign goods|buy only British cloth; leave India; join the army|It began against the Partition of Bengal.
M|Leaders|'Swaraj is my birthright and I shall have it' was said by|Bal Gangadhar Tilak|Mahatma Gandhi; Subhas Chandra Bose; Bhagat Singh|He started the Kesari newspaper.
M|Movements|The Jallianwala Bagh massacre took place in Amritsar in|1919|1905; 1930; 1942|General Dyer ordered troops to fire on a peaceful crowd.
M|Movements|The Non-Cooperation Movement was launched by Gandhiji in|1920|1919; 1930; 1942|It was called off after Chauri Chaura (1922).
M|Movements|The Dandi March (1930) was against the|salt tax|land tax; cloth import; partition of Bengal|Gandhiji walked from Sabarmati to Dandi.
M|Movements|The Quit India Movement was launched in|1942|1920; 1930; 1947|Its slogan was 'Do or Die'.
M|Leaders|'Give me blood and I will give you freedom' was said by|Subhas Chandra Bose|Bhagat Singh; Chandrashekhar Azad; Lala Lajpat Rai|He led the Indian National Army.
M|Leaders|The Indian National Army (Azad Hind Fauj) was led by|Subhas Chandra Bose|Bhagat Singh; Jawaharlal Nehru; Sardar Patel|It fought alongside Japan in World War II.
M|Leaders|Bhagat Singh, Rajguru and Sukhdev were executed in|1931|1919; 1942; 1947|They were hanged in Lahore jail.
M|Leaders|Lala Lajpat Rai died after being injured in a lathi charge during protests against the|Simon Commission|Cripps Mission; Rowlatt Act; Cabinet Mission|The Simon Commission came in 1928 with no Indian member.
M|Leaders|The slogan 'Inquilab Zindabad' was popularised by|Bhagat Singh|Mahatma Gandhi; Jawaharlal Nehru; Dadabhai Naoroji|It means 'Long live the revolution'.
M|Movements|Purna Swaraj (complete independence) was declared the goal of the Congress at the Lahore session in|1929|1920; 1935; 1942|26 January 1930 was celebrated as Independence Day.
M|Movements|The Champaran Satyagraha (1917) was Gandhiji's first satyagraha in India and was about|indigo farmers|salt workers; textile mill workers; railway workers|Champaran is in Bihar.
M|Movements|The Kheda Satyagraha (1918) in Gujarat was led by Gandhiji with|Sardar Vallabhbhai Patel|Bhagat Singh; Subhas Chandra Bose; Tilak|Peasants sought relief from land tax after crop failure.
M|Independence|India became independent on|15 August 1947|26 January 1950; 26 November 1949; 2 October 1947|The Constitution came into force on 26 January 1950.
M|Independence|The last Viceroy of British India was|Lord Mountbatten|Lord Curzon; Lord Irwin; Lord Wavell|He announced the plan for independence and partition.
M|Leaders|The Rowlatt Act (1919) was opposed because it|allowed people to be jailed without trial|reduced taxes; gave Indians the vote; banned salt|Gandhiji called a satyagraha against it.
H|Leaders|The Home Rule Leagues of 1916 were started by Tilak and|Annie Besant|Sarojini Naidu; Mahatma Gandhi; Motilal Nehru|They demanded self-government.
M|Leaders|Rani Gaidinliu, a freedom fighter from the North-East, was a leader of the|Naga people of Manipur|Santhals of Bengal; Bhils of Rajasthan; Mundas of Jharkhand|Nehru called her 'Rani'.
M|Integration|The integration of over 500 princely states into India after independence was led by|Sardar Vallabhbhai Patel|Jawaharlal Nehru; B. R. Ambedkar; Rajendra Prasad|He was helped by V. P. Menon.
@ A Journey Through Indian Architecture
M|Temples|The northern style of Hindu temple architecture, with a curved tower called a shikhara, is the|Nagara style|Dravida style; Vesara style; Indo-Islamic style|The Kandariya Mahadeva temple at Khajuraho is an example.
M|Temples|The southern style of temple architecture, with a pyramid-like tower called a vimana and tall gateways, is the|Dravida style|Nagara style; Gothic style; Mughal style|The Brihadeeswara temple in Thanjavur is an example.
M|Temples|The tall gateway of a South Indian temple is called a|gopuram|shikhara; minaret; stupa|Gopurams are richly carved.
M|Temples|The Brihadeeswara temple at Thanjavur was built by the Chola king|Rajaraja I|Rajendra I; Krishnadevaraya; Pulakeshin II|It was completed around 1010 CE.
M|Temples|The Sun Temple at Konark is in|Odisha|Gujarat; Madhya Pradesh; Tamil Nadu|It is shaped like a giant chariot.
M|Temples|The Kailasa temple carved out of a single rock is at|Ellora|Ajanta; Khajuraho; Mahabalipuram|It was built by the Rashtrakutas.
M|Temples|The shore temple and rathas of Mahabalipuram were built by the|Pallavas|Cholas; Mughals; Mauryas|Mahabalipuram is near Chennai.
M|Buddhist architecture|A dome-shaped structure containing relics of the Buddha is a|stupa|chaitya; vihara; minaret|The Great Stupa at Sanchi is famous.
M|Buddhist architecture|A Buddhist monastery where monks lived is a|vihara|stupa; chaitya; gopuram|Viharas were often cut into rock.
M|Indo-Islamic|The Taj Mahal was built by Shah Jahan in memory of|Mumtaz Mahal|Nur Jahan; Jodha Bai; Arjumand's mother|It is in Agra on the Yamuna.
M|Indo-Islamic|The Red Fort in Delhi was built by|Shah Jahan|Akbar; Humayun; Aurangzeb|It was completed in 1648.
M|Indo-Islamic|Fatehpur Sikri, with the Buland Darwaza, was built by|Akbar|Babur; Shah Jahan; Jahangir|The Buland Darwaza marks his Gujarat victory.
M|Indo-Islamic|Humayun's Tomb in Delhi was built under the patronage of|his widow, Haji Begum (Bega Begum)|Babur; Sher Shah Suri; Aurangzeb|It inspired the Taj Mahal.
M|Indo-Islamic|The Gol Gumbaz, with one of the largest domes in the world, is in|Vijayapura (Bijapur), Karnataka|Hyderabad; Agra; Lucknow|It is the tomb of Muhammad Adil Shah.
M|Indo-Islamic|The Charminar in Hyderabad was built by|Muhammad Quli Qutb Shah|Akbar; Tipu Sultan; Aurangzeb|It was built in 1591.
M|Forts|Chittorgarh and Kumbhalgarh, famous hill forts, are in|Rajasthan|Gujarat; Madhya Pradesh; Maharashtra|They are UNESCO World Heritage Sites.
M|Modern|The Victoria Memorial is in|Kolkata|Mumbai; Chennai; Delhi|It was built in white marble in the early 20th century.
H|Modern|Rashtrapati Bhavan in New Delhi was designed by|Edwin Lutyens|Le Corbusier; Charles Correa; Laurie Baker|It was completed in 1929.
M|Modern|The city of Chandigarh was planned by|Le Corbusier|Edwin Lutyens; Laurie Baker; Charles Correa|It was planned in the 1950s.
M|Temples|The Hoysala temples at Belur and Halebidu are in|Karnataka|Tamil Nadu; Kerala; Andhra Pradesh|They are known for fine carvings.
M|Stepwells|Rani ki Vav, a famous stepwell, is at|Patan, Gujarat|Jaipur, Rajasthan; Hampi, Karnataka; Agra, Uttar Pradesh|It appears on the ₹100 note.
H|Temples|The Vesara style of temple architecture combines|the Nagara and Dravida styles|Mughal and Gothic styles; Buddhist and Greek styles; Persian and Chinese styles|It developed in the Deccan under the Chalukyas.
@ Cultural Currents: 13th to 17th Centuries
M|Bhakti|The Bhakti movement emphasised|devotion to God through love and faith|elaborate rituals only; caste rules; warfare|Saints taught in the language of the people.
M|Bhakti|Kabir's verses are called|dohas (couplets)|sonnets; ghazals only; slokas of the Vedas|Kabir criticised rituals and caste.
M|Bhakti|Tulsidas wrote the|Ramcharitmanas|Gita Govinda; Padmavat; Akbarnama|It is in Awadhi.
M|Bhakti|Surdas wrote poems about|Lord Krishna|Lord Rama only; Buddha; the Sufi saints|His Sursagar describes Krishna's childhood.
M|Bhakti|Mirabai was a devotee of|Lord Krishna|Lord Shiva; Lord Rama; Buddha|She was a Rajput princess of Mewar.
M|Bhakti|Chaitanya Mahaprabhu spread Krishna bhakti through|kirtans|silent meditation; temple wars; written laws|He lived in Bengal and Odisha.
M|Bhakti|Sant Tukaram was a Bhakti poet of|Maharashtra|Bengal; Kashmir; Tamil Nadu|He wrote abhangas in Marathi.
M|Bhakti|Sankaradeva spread Vaishnavism in|Assam|Punjab; Gujarat; Karnataka|He founded the namghar and sattra tradition.
M|Bhakti|Guru Nanak taught the oneness of God and the importance of|honest work, sharing and remembering God|rituals and fasts only; caste divisions; living alone in forests|His teachings are in the Guru Granth Sahib.
M|Sufism|Sufis were|Muslim mystics who taught love of God|kings of the Delhi Sultanate; Portuguese traders; Buddhist monks|They used music and poetry.
M|Sufism|The dargah of Khwaja Moinuddin Chishti is at|Ajmer|Delhi; Fatehpur Sikri; Lahore|Pilgrims of all faiths visit it.
M|Sufism|The Sufi saint Nizamuddin Auliya lived in|Delhi|Ajmer; Agra; Multan|His disciple was the poet Amir Khusrau.
M|Literature|Amir Khusrau is credited with developing|qawwali and early Hindavi poetry|the Ramcharitmanas; the Ain-i-Akbari; Kathakali|He was a poet and musician.
M|Literature|The Ain-i-Akbari was written by|Abul Fazl|Badauni; Babur; Amir Khusrau|It describes Akbar's administration.
M|Literature|Babur wrote his memoirs called|Baburnama|Akbarnama; Humayunnama; Shahnama|He wrote them in Turkish.
M|Painting|Miniature painting flourished under the Mughal emperor|Jahangir|Babur; Aurangzeb; Bahadur Shah Zafar|Ustad Mansur painted birds and animals for him.
M|Music|Tansen was a famous musician at the court of|Akbar|Shah Jahan; Aurangzeb; Babur|He was one of the Navaratnas.
H|Literature|Malik Muhammad Jayasi wrote|Padmavat|Ramcharitmanas; Gita Govinda; Prithviraj Raso|It was written in Awadhi in 1540.
M|Bhakti|Ramananda, a Bhakti teacher, was a guru of|Kabir|Tulsidas; Tukaram; Chaitanya|He taught in Varanasi.
M|Bhakti|The Alvars and Nayanars were Bhakti saints of|Tamil Nadu|Punjab; Bengal; Gujarat|Alvars worshipped Vishnu and Nayanars Shiva.
@ World Geography: Some Glimpses
E|Continents|The largest continent is|Asia|Africa; North America; Europe|It covers about 30% of the land.
M|Deserts|The largest hot desert in the world is the|Sahara|Thar; Gobi; Kalahari|It is in northern Africa.
M|Deserts|The Gobi Desert is in|Mongolia and China|Africa; Australia; South America|It is a cold desert.
M|Rivers|The longest river in the world is the|Nile|Amazon; Ganga; Mississippi|It flows north into the Mediterranean.
M|Rivers|The river carrying the most water in the world is the|Amazon|Nile; Yangtze; Ganga|It flows through Brazil.
M|Mountains|The longest mountain range in the world is the|Andes|Himalayas; Rockies; Alps|It runs along western South America.
M|Mountains|The highest peak in the world is|Mount Everest|K2; Kilimanjaro; Kangchenjunga|It is 8,849 m high, on the Nepal–China border.
M|Mountains|Kilimanjaro, the highest peak of Africa, is in|Tanzania|Kenya; Egypt; South Africa|It is a dormant volcano.
M|Oceans|The deepest point in the oceans, the Mariana Trench, is in the|Pacific Ocean|Atlantic Ocean; Indian Ocean; Arctic Ocean|It is about 11 km deep.
M|Grasslands|The temperate grasslands of North America are called|prairies|pampas; steppes; savannas|Pampas are in Argentina; steppes in Eurasia.
M|Grasslands|The tropical grasslands of Africa are called|savannas|prairies; steppes; downs|They are home to lions, zebras and giraffes.
M|Grasslands|The temperate grasslands of Argentina are called|pampas|prairies; veld; steppes|The veld is in South Africa.
M|Forests|Tropical rainforests, such as those of the Amazon basin, are found near the|Equator|poles; Tropic of Cancer only; Arctic Circle|They get rain throughout the year.
M|Lakes|The largest freshwater lake in the world by area is|Lake Superior|Lake Victoria; Caspian Sea; Wular Lake|It is in North America.
M|Countries|The country with the largest area in the world is|Russia|Canada; China; India|It spans Europe and Asia.
M|Countries|Which country is called the 'Land of the Midnight Sun'?|Norway|Japan; Finland only; India|The sun is visible at midnight in summer.
M|Countries|Which country is called the 'Land of the Rising Sun'?|Japan|China; Norway; Korea|Japan lies to the east of Asia.
H|Rivers|The Danube flows into the|Black Sea|Mediterranean Sea; Caspian Sea; Arctic Ocean|It flows through ten countries.
M|Polar|Antarctica is covered by a thick|ice sheet|desert of sand; rainforest; grassland|It is the coldest continent.
M|Islands|The largest island in the world is|Greenland|Australia; Sri Lanka; Madagascar|Australia is counted as a continent.
@ Dynamics of Population
E|Census|The counting of a country's population at regular intervals is called a|census|survey of land; election; budget|India's census is usually held every ten years.
M|Census|The first complete (synchronous) census of India was held in|1881|1947; 1951; 1801|The first census after independence was in 1951.
M|Density|Population density is the number of people living per|square kilometre|household; village; state|Density = population ÷ area.
M|Density|Which state had the highest population density in Census 2011?|Bihar|Uttar Pradesh; Kerala; Rajasthan|Bihar had 1,106 persons per sq km.
M|Density|Which state had the lowest population density in Census 2011?|Arunachal Pradesh|Bihar; West Bengal; Kerala|It had only 17 persons per sq km.
M|Sex ratio|Sex ratio is the number of|females per 1,000 males|males per 1,000 females; children per 1,000 adults; births per year|India's sex ratio in 2011 was 943.
M|Sex ratio|Which state had the highest sex ratio in Census 2011?|Kerala|Haryana; Punjab; Bihar|It was 1,084 females per 1,000 males.
M|Literacy|Which state had the highest literacy rate in Census 2011?|Kerala|Bihar; Rajasthan; Uttar Pradesh|About 94%.
M|Literacy|A person aged 7 or above who can read and write with understanding in any language is counted as|literate|graduate; educated only if in English; illiterate|This is the census definition.
M|Growth|Migration of people from villages to cities is called|rural–urban migration|emigration; immigration; urban–rural migration|People move for jobs and education.
M|Growth|The difference between the birth rate and the death rate is the|natural growth rate|literacy rate; sex ratio; density|It ignores migration.
M|Population|Which Indian state has the largest population?|Uttar Pradesh|Maharashtra; Bihar; West Bengal|About 20 crore people in 2011.
M|Population|People in the age group 15–59 are generally called the|working population|dependent population; aged population; child population|Children and elderly are dependents.
M|Population|A large share of young people in a country's population is called a|demographic dividend (if they are skilled and employed)|population drain; brain drain; sex ratio|Young workers can boost growth.
H|Population|World Population Day is observed on|11 July|5 June; 1 May; 10 December|It was first marked in 1989.
@ India's Urban Landscape
M|Cities|A town or city with a population of more than 10 lakh is called a|million-plus city|village; census town; hamlet|Delhi and Mumbai are megacities.
M|Cities|The city planned by Maharaja Sawai Jai Singh II in 1727 was|Jaipur|Jodhpur; Udaipur; Chandigarh|It was laid out in a grid.
M|Urban problems|Overcrowded areas with poor housing and few facilities in cities are called|slums|suburbs; cantonments; smart zones|Lack of affordable housing leads to slums.
M|Urban government|A large city is governed by a|Municipal Corporation|Gram Panchayat; Zila Parishad; Lok Sabha|Smaller towns have Municipal Councils.
M|Urban government|The head of a Municipal Corporation is the|Mayor|Sarpanch; Collector; Governor|The Mayor is elected.
M|Transport|Metro rail systems in cities help to|reduce traffic jams and pollution|increase road accidents; increase car use; slow down travel|One metro train carries many people.
M|Urbanisation|The increase in the share of people living in towns and cities is called|urbanisation|ruralisation; deforestation; industrial decline|About 31% of Indians lived in urban areas in 2011.
M|Cities|Satellite towns such as Gurugram and Noida grew around|Delhi|Mumbai; Chennai; Kolkata|They take pressure off the main city.
M|Urban problems|One reason cities face floods after heavy rain is|blocked drains and loss of open land|too many trees; too few buildings; dry rivers|Concrete stops water soaking into the ground.
M|Cities|A town that grew around a railway junction or a military camp is an example of a town shaped by its|function|climate only; language; religion only|Cantonment towns grew around army camps.
M|Urban government|Wards in a city elect|councillors|MPs; sarpanches; governors|Councillors represent wards in the municipal body.
H|Cities|Which Indian city had the largest urban agglomeration in Census 2011?|Greater Mumbai|Delhi; Kolkata; Chennai|It had about 1.84 crore people.
@ The Role of the Judiciary in Our Society
E|Courts|The highest court of India is the|Supreme Court|High Court; District Court; Lok Adalat|It is in New Delhi.
M|Courts|The Supreme Court of India was established on|28 January 1950|15 August 1947; 26 November 1949; 2 October 1952|It began two days after the Constitution came into force.
M|Courts|Judges of the Supreme Court are appointed by the|President|Prime Minister; Parliament; Chief Minister|The President consults the collegium of judges.
M|Courts|The highest court in a state is the|High Court|Supreme Court; District Court; Gram Nyayalaya|Some High Courts serve more than one state.
M|Courts|A case brought to court in the interest of the public is called a|Public Interest Litigation (PIL)|criminal case; civil suit only; appeal|PILs began in the early 1980s.
M|Courts|Lok Adalats help in|settling disputes quickly by compromise|making laws; electing judges; collecting taxes|They are 'people's courts'.
M|Courts|An independent judiciary means that judges|are not controlled by the government or legislature|are elected by the people every year; work under the police; take orders from ministers|This protects citizens' rights.
M|Courts|When the Supreme Court reviews whether a law follows the Constitution, it is using|judicial review|executive order; impeachment; question hour|It can strike down unconstitutional laws.
M|Courts|A case about a dispute over property or money is a|civil case|criminal case; election petition; PIL only|Criminal cases deal with crimes like theft.
M|Courts|A case about theft or murder is a|criminal case|civil case; family case; consumer case|The state prosecutes the accused.
M|Courts|Free legal aid for poor people is provided under the|Legal Services Authorities Act|Right to Information Act; Forest Rights Act; Motor Vehicles Act|Everyone deserves a fair hearing.
M|Courts|The retirement age of a Supreme Court judge is|65 years|62 years; 60 years; 70 years|High Court judges retire at 62.
M|Courts|A First Information Report (FIR) is filed at a|police station|High Court; panchayat office; post office|It starts a criminal investigation.
H|Courts|The first woman judge of the Supreme Court of India was|Justice M. Fathima Beevi|Justice Leila Seth; Justice Ruma Pal; Justice Indu Malhotra|She was appointed in 1989.
@ Locating Places on the Earth
E|Globe|A model of the Earth is called a|globe|map; atlas; compass|It shows the Earth's true shape.
M|Latitude|Imaginary lines running east–west, parallel to the Equator, are|latitudes (parallels)|longitudes; meridians; contours|The Equator is 0°.
M|Longitude|Imaginary lines joining the North Pole and the South Pole are|longitudes (meridians)|latitudes; parallels; isobars|They meet at the poles.
M|Longitude|The Prime Meridian (0°) passes through|Greenwich, near London|New Delhi; Paris; New York|It divides the Earth into Eastern and Western Hemispheres.
M|Latitude|The Tropic of Cancer lies at|23½° N|23½° S; 66½° N; 0°|The Tropic of Capricorn is at 23½° S.
M|Time|The Earth rotates through 1° of longitude in|4 minutes|1 minute; 15 minutes; 1 hour|360° in 24 hours.
M|Time|Indian Standard Time is based on the longitude|82½° E|0°; 90° E; 75° E|It passes near Mirzapur (Prayagraj region).
M|Time|Indian Standard Time is ahead of Greenwich Mean Time by|5 hours 30 minutes|4 hours; 6 hours; 5 hours|82½ × 4 minutes = 330 minutes.
M|Grid|The network of latitudes and longitudes on a globe is called a|grid|scale; legend; compass rose|It helps locate any place.
M|Map|The four main directions are called|cardinal points|intermediate points; scales; symbols|North, south, east and west.
H|Latitude|The Arctic Circle lies at|66½° N|23½° N; 90° N; 45° N|The Antarctic Circle is at 66½° S.
M|Time|The International Date Line lies roughly along|180° longitude|0° longitude; 90° E; the Equator|Crossing it changes the date.
@ Oceans and Continents
E|Continents|How many continents are there?|Seven|Five; Six; Nine|Asia, Africa, North America, South America, Antarctica, Europe and Australia.
M|Oceans|How many major oceans are there?|Five|Three; Four; Seven|Pacific, Atlantic, Indian, Southern and Arctic.
M|Oceans|The smallest ocean is the|Arctic Ocean|Indian Ocean; Atlantic Ocean; Southern Ocean|It is around the North Pole.
M|Oceans|The ocean named after a country is the|Indian Ocean|Atlantic Ocean; Pacific Ocean; Arctic Ocean|It is the only one named after a country.
M|Continents|Which continent is called the 'Island Continent'?|Australia|Africa; Antarctica; Europe|It is surrounded by oceans.
M|Continents|The Equator passes through which continents?|Africa, South America and Asia (Indonesia)|Europe and Australia; North America only; Antarctica|It crosses three continents.
M|Continents|Which continent is separated from Europe by the Mediterranean Sea?|Africa|Asia; Australia; South America|The Strait of Gibraltar is at its west end.
M|Oceans|The Suez Canal joins the Mediterranean Sea and the|Red Sea|Black Sea; Arabian Sea; Caspian Sea|It opened in 1869.
M|Oceans|The Panama Canal joins the|Atlantic and Pacific Oceans|Indian and Pacific Oceans; Arctic and Atlantic Oceans; Red Sea and Arabian Sea|It cuts across Central America.
M|Oceans|About what share of the Earth's surface is covered by water?|71%|50%; 29%; 90%|That is why the Earth is called the Blue Planet.
@ Landforms and Life
E|Landforms|A high, flat-topped land with steep sides is a|plateau|plain; valley; delta|The Deccan Plateau is an example.
M|Landforms|Flat, low land formed by rivers depositing silt is a|plain|plateau; mountain; cliff|The Indo-Gangetic plains are very fertile.
M|Landforms|A triangular landform at the mouth of a river is a|delta|valley; dune; gorge|The Sundarbans delta is formed by the Ganga and Brahmaputra.
M|Landforms|Mountains like the Himalayas, formed by folding of rocks, are|fold mountains|block mountains; volcanic mountains; residual mountains|They are young mountains.
M|Landforms|The Aravalli range is one of the|oldest fold mountains in the world|youngest mountains; volcanic mountains; highest mountains|It is worn down by erosion.
M|Life|People living in mountains often practise|terrace farming and herding|rice farming in deltas only; fishing in the sea; camel herding in deserts only|Slopes are cut into steps.
M|Life|Plains are densely populated because they have|fertile soil, water and easy transport|very cold climate; steep slopes; thick forests only|They support farming and cities.
M|Landforms|A narrow, deep valley with steep sides cut by a river is a|gorge (canyon)|delta; plain; plateau|The Grand Canyon is a famous example.
H|Landforms|The Chota Nagpur Plateau is rich in|minerals such as coal and iron ore|rice fields; sand dunes; glaciers|It is called the 'mineral heartland' of India.
M|Landforms|Mountains that act as a barrier to cold winds and bring rain to India are the|Himalayas|Aravallis; Nilgiris; Satpuras|They stop cold Central Asian winds.
@ The Beginnings of Indian Civilisation
M|Harappan|The Harappan (Indus–Sarasvati) civilisation flourished around|2600–1900 BCE|500–300 BCE; 1200–1500 CE; 100–300 CE|Its mature phase lasted about 700 years.
M|Harappan|Harappan cities were known for their|planned streets and covered drains|tall skyscrapers; iron weapons; temples with gopurams|Streets crossed at right angles.
M|Harappan|The Great Bath was found at|Mohenjo-daro|Harappa; Lothal; Kalibangan|It was a large, water-tight tank.
M|Harappan|The Harappan site with a dockyard is|Lothal|Harappa; Mohenjo-daro; Rakhigarhi|Lothal is in Gujarat.
M|Harappan|Dholavira, a Harappan city with water reservoirs, is in|Gujarat|Punjab; Haryana; Rajasthan|It is on Khadir island in the Rann of Kutch.
M|Harappan|Rakhigarhi, one of the largest Harappan sites in India, is in|Haryana|Gujarat; Punjab; Uttar Pradesh|It lies in Hisar district.
M|Harappan|Harappan seals were usually made of|steatite (soapstone)|iron; gold; glass|They carry animal figures and a script.
M|Harappan|The Harappan script has|not yet been deciphered|been fully read; been written in Sanskrit; been written in English|Scholars still try to read it.
M|Harappan|The famous bronze 'Dancing Girl' was found at|Mohenjo-daro|Lothal; Kalibangan; Dholavira|It shows advanced metal casting.
H|Harappan|Kalibangan, where ploughed fields were found, is in|Rajasthan|Gujarat; Haryana; Sindh|It lies on the dry bed of the Ghaggar.
@ India's Cultural Roots
M|Vedas|The oldest of the Vedas is the|Rigveda|Samaveda; Yajurveda; Atharvaveda|It is a collection of hymns.
M|Vedas|The Samaveda is mainly connected with|melodies for chanting|medicine; war; architecture|Indian music traces roots to it.
M|Upanishads|The Upanishads discuss|deep questions about the self and the universe|only rules of trade; battle plans; tax laws|They are philosophical texts.
M|Buddhism|Gautama Buddha gave his first sermon at|Sarnath|Bodh Gaya; Kushinagar; Lumbini|It is near Varanasi.
M|Buddhism|Gautama Buddha was born at|Lumbini|Sarnath; Bodh Gaya; Kushinagar|Lumbini is in present-day Nepal.
M|Jainism|The three jewels of Jainism are right faith, right knowledge and|right conduct|right speech only; right war; right trade|They are called the triratna.
M|Jainism|Ahimsa, a key teaching of Jainism and Buddhism, means|non-violence|truth; non-stealing; charity|Mahavira stressed it strongly.
M|Epics|The Mahabharata is traditionally believed to be composed by|Ved Vyasa|Valmiki; Kalidasa; Tulsidas|It includes the Bhagavad Gita.
M|Epics|The Ramayana in Sanskrit was composed by|Valmiki|Ved Vyasa; Kalidasa; Banabhatta|It tells the story of Lord Rama.
M|Cultural roots|The teachings of Buddha were collected in the|Tripitaka|Vedas; Agamas; Guru Granth Sahib|They were written in Pali.
@ New Beginnings: Cities and States
M|Mahajanapadas|The sixteen large kingdoms of the 6th century BCE were called|mahajanapadas|janapadas only; sultanates; subahs|Magadha became the most powerful.
M|Mahajanapadas|The most powerful mahajanapada, which later grew into an empire, was|Magadha|Kosala; Avanti; Gandhara|Its capital was Rajagriha, later Pataliputra.
M|Mahajanapadas|Vajji, with its capital at Vaishali, was a|gana or sangha (rule by an assembly)|monarchy; empire; colony|Many men shared power there.
M|Cities|The first capital of Magadha was|Rajagriha (Rajgir)|Pataliputra; Ujjain; Taxila|Pataliputra became the capital later.
M|Rulers|Bimbisara and Ajatashatru were rulers of|Magadha|Kosala; Avanti; Kashi|They were contemporaries of the Buddha.
M|Cities|Cities grew again in the Ganga valley around the 6th century BCE. This is often called the|second urbanisation|Harappan age; stone age; colonial age|The first urbanisation was Harappan.
M|Coins|The earliest coins of India, used from about the 6th century BCE, were|punch-marked coins|paper notes; gold mohurs; rupiya coins|They were mostly silver.
H|Cities|Taxila, a great centre of learning, was the capital of|Gandhara|Magadha; Avanti; Kosala|It is in present-day Pakistan.
M|Rulers|Mahapadma Nanda founded the|Nanda dynasty of Magadha|Maurya dynasty; Gupta dynasty; Kushana dynasty|The Mauryas replaced the Nandas.
@ The Rise of Empires
M|Mauryas|The Maurya Empire was founded by|Chandragupta Maurya|Ashoka; Bindusara; Samudragupta|He was guided by Chanakya.
M|Mauryas|Chanakya, Chandragupta's adviser, is believed to have written the|Arthashastra|Indica; Rajatarangini; Harshacharita|It is a book on statecraft.
M|Mauryas|Megasthenes, who wrote 'Indica', was an ambassador sent to Chandragupta's court by|Seleucus Nicator|Alexander; Darius; Kanishka|He described Pataliputra.
M|Mauryas|Emperor Ashoka gave up war after the|Kalinga war|Battle of Panipat; Battle of Hydaspes; Battle of Tarain|The suffering made him turn to Buddhism.
M|Mauryas|Ashoka spread his message through|edicts carved on rocks and pillars|newspapers; coins only; songs only|His edicts are mostly in Prakrit.
M|Mauryas|The capital of the Maurya Empire was|Pataliputra|Ujjain; Taxila; Kannauj|It is present-day Patna.
M|Mauryas|Ashoka's message of good conduct and tolerance is called|dhamma|karma; jihad; ahimsa only|He sent officers to spread it.
M|Mauryas|Ashoka sent his son Mahendra and daughter Sanghamitra to spread Buddhism to|Sri Lanka|China; Japan; Greece|They carried a branch of the Bodhi tree.
H|Mauryas|Ashoka's edicts were first deciphered in 1837 by|James Prinsep|Alexander Cunningham; William Jones; John Marshall|He read the Brahmi script.
@ The Age of Reorganisation
M|Post-Mauryan|After the Mauryas, the Shunga dynasty was founded by|Pushyamitra Shunga|Kanishka; Gautamiputra Satakarni; Kharavela|He was a Mauryan general.
M|Post-Mauryan|The greatest Kushana ruler, a patron of Buddhism, was|Kanishka|Menander; Rudradaman; Pushyamitra|He held a Buddhist council in Kashmir.
M|Post-Mauryan|The Satavahanas ruled mainly in the|Deccan|Ganga plains only; Kashmir; Assam|Gautamiputra Satakarni was a great ruler.
M|Post-Mauryan|Kharavela, known from the Hathigumpha inscription, ruled|Kalinga|Magadha; Gandhara; Avanti|He ruled from present-day Odisha.
M|Art|The Gandhara school of art showed the Buddha in a style influenced by|Greek art|Chinese art; Egyptian art; Mughal art|It flourished in the north-west.
M|Art|The Mathura school of art used|red sandstone|white marble; bronze only; wood only|It made early images of the Buddha.
M|Trade|The Silk Route connected India with|China and West Asia|Australia; America; Antarctica|Silk, spices and ideas travelled along it.
H|Post-Mauryan|The Indo-Greek king Menander, who discussed Buddhism with the monk Nagasena, is known in Indian texts as|Milinda|Kanishka; Rudradaman; Kadphises|The text is the Milindapanha.
@ The Gupta Era: An Age of Tireless Creativity
M|Guptas|The Gupta dynasty was founded by|Sri Gupta (its greatness began with Chandragupta I)|Ashoka; Harsha; Kanishka|Chandragupta I took the title Maharajadhiraja.
M|Guptas|Samudragupta is called the 'Napoleon of India' because of his|many military victories|poems; buildings; trade|His victories are recorded on the Allahabad Pillar.
M|Guptas|The Allahabad Pillar inscription praising Samudragupta was written by|Harishena|Kalidasa; Aryabhata; Banabhatta|It is a prashasti.
M|Guptas|Chandragupta II was also known as|Vikramaditya|Devanampiya; Akbar; Rajendra|The Navaratnas are traditionally linked to his court.
M|Science|The mathematician-astronomer who said that the Earth rotates on its axis was|Aryabhata|Varahamihira; Kalidasa; Charaka|He wrote the Aryabhatiya.
M|Literature|Kalidasa wrote|Abhijnanashakuntalam|Arthashastra; Harshacharita; Rajatarangini|He is the greatest Sanskrit poet.
M|Travellers|The Chinese pilgrim who visited India during Chandragupta II's reign was|Faxian (Fa-Hien)|Xuanzang; Megasthenes; Al-Biruni|He came to collect Buddhist texts.
M|Education|Nalanda, a famous university of ancient India, was in present-day|Bihar|Uttar Pradesh; Odisha; Gujarat|It flourished from the Gupta period onwards.
M|Art|The paintings in the Ajanta caves are mainly on themes from|the life of the Buddha and the Jataka tales|the Mahabharata only; Mughal battles; European history|They are in Maharashtra.
H|Science|The iron pillar at Mehrauli in Delhi, which has not rusted for centuries, belongs to the|Gupta period|Mauryan period; Mughal period; Chola period|It shows great metal skill.
M|Science|Varahamihira is known for his work in|astronomy|music; medicine; architecture|He wrote the Brihat Samhita.
@ Geographical Diversity of India
M|Physical divisions|The major physical divisions of India include the Himalayas, the Northern Plains, the Peninsular Plateau, the Indian Desert, the coastal plains and the|islands|Alps; Sahara; Andes|India has great physical diversity.
M|Islands|The Lakshadweep islands are in the|Arabian Sea|Bay of Bengal; Indian Ocean far south; Red Sea|They are coral islands.
M|Islands|The Andaman and Nicobar Islands are in the|Bay of Bengal|Arabian Sea; Pacific Ocean; Red Sea|Port Blair (Sri Vijaya Puram) is the capital.
M|Coasts|The eastern coastal plain between the Krishna and Kaveri deltas is called the|Coromandel Coast|Konkan Coast; Malabar Coast; Kutch Coast|The western coast has the Konkan and Malabar.
M|Coasts|The coast between Mumbai and Goa is the|Konkan Coast|Coromandel Coast; Malabar Coast; Northern Circars|It lies along the Western Ghats.
M|Rivers|The river called the 'Dakshin Ganga' is the|Godavari|Krishna; Kaveri; Narmada|It is the longest river of peninsular India.
M|Rivers|Which peninsular river flows west into the Arabian Sea?|Narmada|Godavari; Krishna; Mahanadi|The Narmada and Tapi flow westward.
M|Mountains|Kangchenjunga, the highest peak in Sikkim, lies in the|Himalayas|Western Ghats; Aravallis; Vindhyas|It is the third-highest peak in the world.
M|Mountains|The highest peak of the Western Ghats (south India) is|Anamudi|Doddabetta; Kangchenjunga; Guru Shikhar|It is in Kerala.
M|Physical divisions|The Indian Desert (Thar) lies to the west of the|Aravalli hills|Western Ghats; Satpura range; Vindhyas|It is mainly in Rajasthan.
@ Weather and Climate
M|Weather|The condition of the atmosphere at a place on a particular day is|weather|climate; season; monsoon|Climate is the average weather over many years.
M|Climate|The average weather of a place over about 30 years is its|climate|weather; humidity; forecast|India has a monsoon climate.
M|Monsoon|The south-west monsoon usually reaches Kerala in|early June|January; October; March|It brings most of India's rain.
M|Climate|Mawsynram, one of the wettest places on Earth, is in|Meghalaya|Kerala; Assam; Sikkim|It gets more than 11,000 mm of rain a year.
M|Weather|Rainfall is measured with a|rain gauge|thermometer; barometer; wind vane|It collects rain over a period.
M|Weather|The direction of the wind is shown by a|wind vane|rain gauge; anemometer; barometer|An anemometer measures wind speed.
M|Weather|The hot, dry wind that blows over north India in May and June is the|loo|monsoon; mistral; chinook|It can cause heatstroke.
M|Weather|Humidity means the amount of|water vapour in the air|dust in the air; heat in the soil; salt in the sea|High humidity makes us feel sticky.
M|Seasons|The retreating monsoon brings rain to Tamil Nadu in|October and November|June and July; January only; April and May|The coast gets rain from the north-east winds.
M|Weather|Weather forecasts in India are given by the|India Meteorological Department (IMD)|ISRO alone; Election Commission; Survey of India|IMD was set up in 1875.
@ Economic Activities Around Us
M|Activities|Activities done to earn money are called|economic activities|non-economic activities; hobbies; leisure|Farming, teaching and trading are examples.
M|Activities|A mother cooking food for her family is an example of a|non-economic activity|economic activity; secondary activity; trade|It is done out of love, not for money.
M|Sectors|Fishing and mining are|primary activities|secondary activities; tertiary activities; quaternary activities|They take resources directly from nature.
M|Sectors|Making furniture from wood is a|secondary activity|primary activity; tertiary activity; non-economic activity|Raw material is turned into a product.
M|Sectors|A doctor treating patients is engaged in a|tertiary activity|primary activity; secondary activity; non-economic activity|Services are tertiary activities.
M|Activities|A farmer who grows crops only for the family's own needs practises|subsistence farming|commercial farming; plantation farming; mixed farming|Commercial farming grows crops for sale.
@ Understanding Markets
M|Markets|A market is a place where|buyers and sellers meet to exchange goods and services|only goods are made; only money is printed; only taxes are paid|Markets can be physical or online.
M|Markets|A weekly market is also called a|haat|mall; wholesale mandi; e-store|It is held on a fixed day of the week.
M|Markets|A trader who buys goods in large quantities and sells to retailers is a|wholesaler|consumer; producer only; hawker|Retailers sell to consumers.
M|Markets|A person who buys goods for personal use is a|consumer|wholesaler; producer; retailer|Consumers have rights too.
M|Markets|The quality mark given to agricultural products such as honey, spices and ghee is|AGMARK|ISI; Hallmark; MRP|The ISI mark is for industrial goods and the Hallmark for gold jewellery.
M|Markets|MRP printed on a packet stands for|Maximum Retail Price|Minimum Retail Price; Market Rate Price; Monthly Rate of Purchase|A seller cannot charge more than the MRP.
M|Markets|National Consumer Day in India is observed on|24 December|15 March; 1 May; 5 June|World Consumer Rights Day is 15 March.
M|Markets|Buying and selling on the internet is called|e-commerce|barter; haat; auction only|Online shopping is part of e-commerce.
M|Markets|The ISI mark is given by the|Bureau of Indian Standards|Reserve Bank of India; Election Commission; Indian Railways|It certifies industrial products.
@ From Barter to Money
M|Barter|Exchange of goods for goods without money is called|barter|trade by cheque; credit; banking|It needs a double coincidence of wants.
M|Barter|The main difficulty in the barter system is the need for|a double coincidence of wants|a bank account; paper money; a credit card|Both sides must want what the other has.
M|Money|Money serves as a|medium of exchange|type of barter; kind of tax; kind of loan only|It makes buying and selling easier.
M|Money|In India, currency notes (except the ₹1 note) are issued by the|Reserve Bank of India|Government of India's Ministry of Finance alone; State Bank of India; President|The ₹1 note is issued by the Government.
M|Money|The Reserve Bank of India was set up in|1935|1947; 1950; 1969|It is India's central bank.
M|Money|UPI, a system for instant payments by mobile phone, stands for|Unified Payments Interface|Universal Paper Income; United Postal Index; Unique Personal ID|It has made digital payments common.
M|Money|Money kept in a bank that can be withdrawn on demand is called a|demand deposit|fixed deposit; loan; tax|Cheques are drawn on demand deposits.
M|Money|The symbol of the Indian rupee (₹) was adopted in|2010|1947; 1991; 2000|It was designed by D. Udaya Kumar.
H|Money|Coins in India are minted by the|Government of India|Reserve Bank of India; State Bank of India; Supreme Court|The RBI distributes them.
@ Grassroots Democracy: Local Self-Government
M|Panchayati Raj|The three tiers of the Panchayati Raj system are|Gram Panchayat, Panchayat Samiti and Zila Parishad|Lok Sabha, Rajya Sabha and President; Ward, City and State; Village, District and Nation|Panchayat Samiti works at block level.
M|Panchayati Raj|The head of a Gram Panchayat is the|Sarpanch (Pradhan)|Mayor; Collector; MLA|The Sarpanch is elected by the villagers.
M|Panchayati Raj|All adults of a village registered as voters form the|Gram Sabha|Gram Panchayat; Zila Parishad; Vidhan Sabha|It approves the panchayat's plans.
M|Panchayati Raj|Panchayati Raj got constitutional status through the 73rd Amendment in|1992|1950; 1976; 2002|It came into force in 1993.
M|Panchayati Raj|What share of seats in panchayats is reserved for women at least?|One-third|One-half in all states by the Constitution; One-fourth; One-tenth|Many states now reserve 50%.
M|Panchayati Raj|National Panchayati Raj Day is observed on|24 April|26 January; 2 October; 15 August|The 73rd Amendment came into force on 24 April 1993.
M|Local government|The secretary of a Gram Panchayat, appointed by the government, keeps records and|calls meetings|elects the Sarpanch; makes laws for the state; runs the police|He or she is not elected.
M|Local government|Urban local bodies got constitutional status through the|74th Amendment|73rd Amendment; 42nd Amendment; 86th Amendment|It covers municipalities.
M|Panchayati Raj|Panchayati Raj was first introduced in 1959 at Nagaur in|Rajasthan|Gujarat; Bihar; Kerala|Jawaharlal Nehru inaugurated it.
@ From the Rulers to the Ruled: Types of Government
M|Government|A government in which a king or queen rules by inheritance is a|monarchy|democracy; republic; federation|The ruler's child usually succeeds.
M|Government|A government elected by the people is a|democracy|monarchy; dictatorship; theocracy|Abraham Lincoln called it government of, by and for the people.
M|Government|A country whose head of state is elected rather than hereditary is a|republic|monarchy; empire; colony|India became a republic on 26 January 1950.
M|Government|Rule by one person with total power who is not elected is a|dictatorship|democracy; republic; parliamentary government|People have few rights under it.
M|Government|In a direct democracy, citizens|vote on laws themselves|elect representatives to make laws; have no vote; obey a king|Ancient Athens practised direct democracy.
M|Government|In India, people elect representatives to make laws. This is a|representative democracy|direct democracy; monarchy; dictatorship|India is a parliamentary democracy.
M|Government|A country with a king or queen as head but a parliament that governs is a|constitutional monarchy|absolute monarchy; dictatorship; direct democracy|The United Kingdom is an example.
M|Government|India has three levels of government:|union, state and local|village, school and family; army, police and court; president, judge and mayor|Each level has its own powers.
M|Government|A system in which powers are divided between the Centre and the states is|federal|unitary only; monarchy; theocracy|India has a federal system with a strong Centre.
@ The Constitution of India
E|Constitution|The Constitution of India came into force on|26 January 1950|15 August 1947; 26 November 1949; 2 October 1950|It was adopted on 26 November 1949.
M|Constitution|The chairman of the Drafting Committee of the Constitution was|B. R. Ambedkar|Rajendra Prasad; Jawaharlal Nehru; Sardar Patel|He is called the chief architect of the Constitution.
M|Constitution|The President of the Constituent Assembly was|Rajendra Prasad|B. R. Ambedkar; Jawaharlal Nehru; Sardar Patel|He later became India's first President.
M|Constitution|Constitution Day (Samvidhan Divas) is observed on|26 November|26 January; 15 August; 2 October|The Constitution was adopted on 26 November 1949.
M|Constitution|The introduction to the Constitution, which states its aims, is the|Preamble|Schedule; Article 1; Appendix|It begins 'We, the people of India'.
M|Constitution|The Preamble declares India to be a sovereign, socialist, secular, democratic|republic|monarchy; colony; empire|'Socialist' and 'secular' were added in 1976.
M|Constitution|The Constitution of India took about how long to make?|2 years 11 months 18 days|6 months; 5 years; 10 years|The Assembly first met on 9 December 1946.
M|Constitution|Article 1 of the Constitution says India, that is Bharat, shall be a|Union of States|federation of countries; empire; colony|States cannot leave the Union.
M|Constitution|Changing the Constitution is called an|amendment|ordinance; preamble; schedule|Article 368 explains how.
H|Constitution|The original copies of the Constitution were handwritten (calligraphed) by|Prem Behari Narain Raizada|Nandalal Bose; Raja Ravi Varma; Rabindranath Tagore|Nandalal Bose's artists decorated its pages.
@ Resources and Their Conservation
M|Conservation|Using resources carefully so they last longer is|conservation|exploitation; pollution; depletion|Reduce, reuse and recycle help conserve resources.
M|Conservation|Switching off lights when leaving a room helps to|conserve energy|waste energy; raise bills; damage bulbs|Saving energy saves coal and money.
M|Resources|Resources that are found everywhere, like air, are|ubiquitous|localised; potential; non-renewable|Localised resources, like minerals, are found only in some places.
M|Resources|Resources whose quantity is known and that are being used now are|actual resources|potential resources; ubiquitous resources; renewable only|Potential resources are not yet used fully.
M|Conservation|Drip irrigation helps conserve|water|soil only; coal; minerals|Water reaches the roots directly.
M|Conservation|Bio-gas plants use cattle dung to produce|fuel gas and manure|petrol; electricity directly from coal; plastic|They save firewood.
`;

const MORE = `
@ Natural Resources and Their Use
M|Resources|Wind energy farms are found in large numbers in|Tamil Nadu and Gujarat|Bihar and Jharkhand; Delhi and Chandigarh; Sikkim and Goa only|Strong coastal winds suit wind turbines.
M|Water|The 'Jal Shakti Abhiyan' encourages|water conservation and rainwater harvesting|mining; deforestation; building more malls|It focuses on water-stressed districts.
M|Resources|Overuse of groundwater for irrigation leads to|a falling water table|more rainfall; rising rivers; fertile soil|Wells run dry when the water table falls.
M|Resources|Resources that are found in a few places only, such as copper and iron ore, are|localised resources|ubiquitous resources; inexhaustible resources; human-made resources|Their location affects where industries grow.
M|Minerals|Gold is mined in India at|Kolar and Hutti (Karnataka)|Jharia (Jharkhand); Digboi (Assam); Neyveli (Tamil Nadu)|The Kolar Gold Fields are now closed; Hutti still produces gold.
M|Energy|Neyveli in Tamil Nadu is known for|lignite (brown coal)|gold; diamonds; petroleum|Lignite is used in thermal power stations.
M|Soil|Black soil, good for cotton, is also called|regur|laterite; alluvium; peat|It is found on the Deccan plateau.
@ Reshaping India's Political Map
M|Delhi Sultanate|The dynasty founded by Qutb-ud-din Aibak is often called the|Mamluk (Slave) dynasty|Lodi dynasty; Sayyid dynasty; Khalji dynasty|Aibak had been a slave-general.
M|Delhi Sultanate|Ibn Battuta, a traveller from Morocco, visited India in the reign of|Muhammad bin Tughlaq|Akbar; Alauddin Khalji; Babur|He served as a judge in Delhi.
M|Delhi Sultanate|Alauddin Khalji built a new city in Delhi called|Siri|Tughlaqabad; Shahjahanabad; Firozabad|He fortified it against Mongol attacks.
M|Mughals|Akbar's revenue minister who measured land and fixed revenue was|Raja Todar Mal|Birbal; Abul Fazl; Man Singh|His system is called zabt.
M|Mughals|The Mughal emperor Humayun lost his throne in 1540 to|Sher Shah Suri|Hemu; Ibrahim Lodi; Rana Sanga|He regained it in 1555.
M|Rajputs|Rana Sanga of Mewar fought Babur in 1527 at the Battle of|Khanwa|Panipat; Haldighati; Talikota|Babur won.
M|Mughals|Shah Jahan's capital city in Delhi was|Shahjahanabad|Fatehpur Sikri; Siri; Tughlaqabad|The Red Fort and Jama Masjid are in it.
@ The Rise of the Marathas
M|Marathas|Shivaji's first major fort, captured in 1645–46, was|Torna|Raigad; Sinhagad; Pratapgad|He captured it as a teenager.
M|Marathas|At Pratapgad in 1659, Shivaji defeated the Bijapur general|Afzal Khan|Shaista Khan; Mirza Raja Jai Singh; Aurangzeb|It was a turning point for Shivaji.
M|Marathas|The Treaty of Purandar (1665) was signed between Shivaji and|Mirza Raja Jai Singh|Afzal Khan; Aurangzeb directly; Shaista Khan|Shivaji gave up several forts.
M|Marathas|Shivaji's son and successor, executed by Aurangzeb in 1689, was|Sambhaji|Rajaram; Shahu; Bajirao|He refused to surrender.
M|Marathas|The Peshwa post became hereditary from the time of|Balaji Vishwanath|Bajirao I; Shivaji; Nana Phadnavis|His son Bajirao I succeeded him.
M|Marathas|Nana Phadnavis was a famous Maratha|minister and statesman|poet; naval commander; Mughal general|He managed affairs at Pune in the late 18th century.
M|Marathas|The Marathas finally lost their power to the British after the|Third Anglo-Maratha War (1817–18)|Battle of Plassey; Battle of Buxar; Revolt of 1857|The Peshwa's territory was annexed.
@ The Colonial Era in India
M|East India Company|The first English factory (trading post) in India was set up at|Surat|Calcutta; Madras; Bombay|Jahangir allowed it in 1613.
M|East India Company|Fort William was built by the British at|Calcutta|Madras; Bombay; Surat|Fort St George was at Madras.
M|Policies|The Regulating Act of 1773 made Warren Hastings the first|Governor-General of Bengal|Viceroy of India; Governor of Bombay; Chief Justice|He took charge in 1774.
M|Policies|The Ryotwari system, in which peasants paid revenue directly to the government, was introduced in|the Madras and Bombay Presidencies|Bengal only; Punjab only; Awadh only|Thomas Munro was linked to it.
M|Policies|Awadh was annexed in 1856 on the excuse of|misgovernment|the Doctrine of Lapse; non-payment of tax only; a war with Nepal|Its Nawab, Wajid Ali Shah, was exiled.
M|Revolt of 1857|The immediate cause of the 1857 revolt was the|greased cartridges of the new Enfield rifle|salt tax; partition of Bengal; Rowlatt Act|Sepoys believed they were greased with cow and pig fat.
M|Revolt of 1857|Mangal Pandey, who attacked his officers in March 1857, was a sepoy at|Barrackpore|Meerut; Delhi; Lucknow|He was hanged on 8 April 1857.
M|Revolt of 1857|Begum Hazrat Mahal led the revolt of 1857 in|Lucknow|Jhansi; Delhi; Kanpur|She ruled Awadh in her son's name.
M|Revolt of 1857|Nana Sahib and Tantia Tope led the revolt at|Kanpur|Lucknow; Delhi; Jhansi|Nana Sahib was the adopted son of Peshwa Bajirao II.
M|Economy|Under British rule, indigo planters forced farmers to grow indigo, which led to the|Indigo Revolt of 1859–60 in Bengal|Santhal rebellion; Revolt of 1857; Moplah rebellion|The play 'Nil Darpan' showed their suffering.
@ Universal Franchise and India's Electoral System
M|Elections|Voters' identity cards (EPIC) are issued by the|Election Commission of India|Supreme Court; Reserve Bank of India; Ministry of Defence|EPIC means Electors Photo Identity Card.
M|Elections|The list of eligible voters in a constituency is called the|electoral roll|census; budget; gazette|It is updated before elections.
M|Elections|A candidate who does not get at least one-sixth of the votes polled loses the|security deposit|right to vote; citizenship; party membership|The deposit is forfeited.
M|Elections|Members of the Rajya Sabha are elected by the|elected members of the state legislative assemblies|people directly; Lok Sabha members; President|This is an indirect election.
M|Elections|The President of India is elected by an|electoral college of elected MPs and MLAs|direct vote of all citizens; Supreme Court judges; Lok Sabha alone|It is an indirect election.
M|Elections|The Chief Election Commissioner is appointed by the|President|Prime Minister directly; Chief Justice; Speaker|The CEC has security of tenure.
M|Elections|In the 'first past the post' system used for the Lok Sabha, the winner is the candidate who gets|the most votes|more than half of all votes always; the fewest votes; the most money|Even a narrow lead wins the seat.
M|Elections|Seats reserved in the Lok Sabha for Scheduled Castes and Scheduled Tribes ensure|their representation|they cannot vote; only they can vote; no elections are held|Reserved seats still have all voters voting.
@ The Parliamentary System: Legislature and Executive
M|Parliament|The President can nominate members to the Rajya Sabha from fields such as art, literature and science. Their number is|12|2; 25; 50|They have special knowledge or experience.
M|Parliament|The maximum strength of the Rajya Sabha is|250|552; 545; 125|Up to 238 are elected and 12 nominated.
M|Executive|The President is the|constitutional (nominal) head of the Union|real head of government; head of the judiciary; Speaker of the Lok Sabha|Real power rests with the Council of Ministers.
M|Legislature|The period immediately after Question Hour when members raise urgent matters is informally called|Zero Hour|Recess; Golden Hour; Budget Hour|It begins at about noon.
M|Legislature|The annual financial statement of the government is called the|budget|census; manifesto; ordinance|It is presented in Parliament.
M|Executive|When Parliament is not in session, the President can issue a temporary law called an|ordinance|amendment; bill; writ|It must be approved by Parliament after it meets.
M|Legislature|A motion that, if passed, forces the government to resign is a|no-confidence motion|adjournment motion; calling attention motion; privilege motion|It can be moved only in the Lok Sabha.
M|States|The Governor of a state is appointed by the|President|Chief Minister; people of the state; Speaker|The Governor acts on the advice of the state's Council of Ministers.
@ Factors of Production
M|Factors|Which of these is NOT a factor of production?|Consumption|Land; Labour; Capital|Consumption is using goods, not producing them.
M|Factors|A farmer's tractor is an example of|fixed capital|working capital; land; labour|It is used over many seasons.
M|Factors|Seeds and fertilisers used up in one crop season are|working capital|fixed capital; land; entrepreneurship|They are used up in one round.
M|Factors|The main factor of production that is in short supply in a crowded country with many people is often|land|labour; population; consumers|Land is fixed in amount.
M|Factors|Skill India and other training programmes aim to improve the quality of|labour (human capital)|land; minerals; rent|Skilled workers earn more and produce more.
M|Factors|The risk of loss in a business is borne by the|entrepreneur|labourer; landlord; consumer|In return, the entrepreneur gets the profit.
M|Factors|A tailor using a sewing machine, cloth and his own work to make shirts is combining|capital, raw materials and labour|only land; only money; only rent|The machine is capital; cloth is a raw material.
@ Citizenship: Rights and Duties
M|Rights|Articles 29 and 30 protect the|cultural and educational rights of minorities|right to vote; right to property; right to strike|Minorities can set up their own schools.
M|Rights|The Right to Property is now a|legal right, not a Fundamental Right|Fundamental Right; Directive Principle; Fundamental Duty|It was removed from the Fundamental Rights in 1978.
M|Rights|The Right to Information Act, which lets citizens ask for government information, was passed in|2005|1950; 1976; 2019|It promotes transparency.
M|Rights|How many Fundamental Rights are there now?|Six|Seven; Five; Eleven|The Right to Property was removed in 1978.
M|Duties|Fundamental Duties are listed in|Article 51A|Article 21; Article 32; Article 370|They are in Part IVA.
M|Duties|Which of these is a Fundamental Duty?|To develop a scientific temper|To own property; To vote at 16; To travel abroad freely|It is one of the eleven duties.
M|Rights|Which Fundamental Right protects life and personal liberty?|Article 21|Article 14; Article 17; Article 51A|It has been interpreted widely by courts.
@ India's Long Road to Independence
M|Moderates|Gopal Krishna Gokhale is regarded as the political guru of|Mahatma Gandhi|Bal Gangadhar Tilak; Subhas Chandra Bose; Bhagat Singh|He was a moderate leader.
M|Muslim League|The All-India Muslim League was founded in|1906|1885; 1919; 1947|It was founded at Dhaka.
M|Movements|The Lucknow Pact of 1916 was an agreement between the Congress and the|Muslim League|British government; Hindu Mahasabha; Ghadar Party|It brought the two together for a time.
M|Movements|The Khilafat Movement was led by the|Ali brothers (Muhammad Ali and Shaukat Ali)|Nehru brothers; Bose brothers; Patel brothers|Gandhiji supported it during Non-Cooperation.
M|Movements|The Civil Disobedience Movement began in 1930 with the|Dandi March|Quit India resolution; Champaran Satyagraha; Jallianwala Bagh meeting|Gandhiji broke the salt law at Dandi.
M|Movements|The Gandhi–Irwin Pact was signed in|1931|1919; 1942; 1946|Gandhiji then attended the Second Round Table Conference.
M|Leaders|Chandrashekhar Azad died fighting the police in 1931 at|Alfred Park, Prayagraj (Allahabad)|Jallianwala Bagh; Kakori; Lahore|The park is now named after him.
M|Leaders|The Kakori train action of 1925 was carried out by revolutionaries including|Ram Prasad Bismil and Ashfaqulla Khan|Gandhi and Nehru; Tilak and Gokhale; Bose and Patel|They took government money from a train.
M|Independence|The Cabinet Mission came to India in|1946|1919; 1935; 1942|It proposed a plan for a free India.
M|Leaders|'Do or Die' was Gandhiji's call during the|Quit India Movement|Non-Cooperation Movement; Champaran Satyagraha; Khilafat Movement|It was given on 8 August 1942.
@ A Journey Through Indian Architecture
M|Temples|The Meenakshi temple, famous for its towering gopurams, is in|Madurai|Thanjavur; Hampi; Bhubaneswar|It is in Tamil Nadu.
M|Temples|The Lingaraja temple, a fine example of the Nagara style, is in|Bhubaneswar|Madurai; Khajuraho; Puri only|Bhubaneswar is called the 'temple city'.
M|Temples|The Khajuraho group of temples was built mainly by the|Chandelas|Cholas; Pallavas; Mughals|They are in Madhya Pradesh.
M|Buddhist architecture|A Buddhist prayer hall with a stupa at one end is a|chaitya|vihara; mandapa; gopuram|The chaitya at Karle is famous.
M|Cave architecture|The Ajanta and Ellora caves are in|Maharashtra|Madhya Pradesh; Karnataka; Odisha|Both are UNESCO World Heritage Sites.
M|Indo-Islamic|The Jama Masjid of Delhi was built by|Shah Jahan|Akbar; Aurangzeb; Qutb-ud-din Aibak|It is one of India's largest mosques.
M|Indo-Islamic|The pointed arch, dome and minaret are features of|Indo-Islamic architecture|Dravida temple style; Buddhist rock-cut style; Harappan style|They came with the Delhi Sultanate.
M|Vijayanagara|The ruins of Hampi, capital of Vijayanagara, are in|Karnataka|Andhra Pradesh; Tamil Nadu; Maharashtra|The Vitthala temple's stone chariot is famous.
@ Cultural Currents: 13th to 17th Centuries
M|Bhakti|Namdev was a Bhakti saint of|Maharashtra|Assam; Kashmir; Kerala|Some of his verses are in the Guru Granth Sahib.
M|Bhakti|Lal Ded (Lalleshwari), a mystic poet, wrote in|Kashmiri|Tamil; Marathi; Bengali|She lived in the 14th century.
M|Bhakti|Purandara Dasa, called the father of Carnatic music, composed songs in|Kannada|Tamil; Telugu; Malayalam|He lived in the Vijayanagara period.
M|Bhakti|Annamacharya composed thousands of songs in Telugu in praise of|Lord Venkateswara|Lord Shiva; Lord Ganesha; the Buddha|He lived at Tirupati.
M|Sufism|The Chishti order of Sufis was brought to India by|Khwaja Moinuddin Chishti|Nizamuddin Auliya; Amir Khusrau; Baba Farid|He settled in Ajmer.
M|Literature|The Persian translation of the Mahabharata made in Akbar's time is called the|Razmnama|Akbarnama; Baburnama; Tuzuk-i-Jahangiri|It was illustrated with paintings.
M|Painting|Rajput and Pahari painting styles flourished in|Rajasthan and the hills of Himachal|Kerala and Tamil Nadu; Bengal and Odisha; Gujarat and Goa only|Kangra painting is a Pahari style.
@ World Geography: Some Glimpses
M|Deserts|The Atacama, one of the driest deserts in the world, is in|Chile|Mongolia; Egypt; Australia|Some places there have had no rain for years.
M|Rivers|The Mississippi river flows through|the United States of America|Brazil; China; Egypt|It flows into the Gulf of Mexico.
M|Mountains|The Alps mountain range is in|Europe|Asia; Africa; South America|Mont Blanc is its highest peak.
M|Mountains|The Rocky Mountains are in|North America|South America; Europe; Australia|They run through the USA and Canada.
M|Oceans|The Great Barrier Reef, the largest coral reef system, is off the coast of|Australia|India; Brazil; Japan|It is visible from space.
M|Countries|The smallest country in the world by area is|Vatican City|Monaco; Maldives; Bhutan|It lies within Rome.
M|Grasslands|The temperate grasslands of Central Asia are called|steppes|prairies; pampas; savannas|Horses were domesticated on the steppes.
@ Dynamics of Population
M|Census|India's census is conducted by the|Registrar General and Census Commissioner of India|Election Commission; Reserve Bank of India; NITI Aayog|It works under the Ministry of Home Affairs.
M|Population|India became the world's most populous country, overtaking China, in about|2023|1991; 2001; 2011|United Nations estimates showed this.
M|Population|People moving out of a country to live in another are called|emigrants|immigrants; refugees only; tourists|Immigrants are people coming in.
M|Population|The age group below 15 years and above 60 years is called the|dependent population|working population; migrant population; urban population|They depend on working adults.
M|Literacy|Which state had the lowest literacy rate in Census 2011?|Bihar|Kerala; Mizoram; Goa|It was about 62%.
M|Density|Population density is highest in|fertile river plains|high mountains; hot deserts; dense forests|Farming and jobs attract people.
@ India's Urban Landscape
M|Cities|The Smart Cities Mission was launched in|2015|1991; 2001; 2020|It aims to improve urban infrastructure.
M|Cities|The capital of India was shifted from Calcutta to Delhi in|1911|1857; 1947; 1931|New Delhi was inaugurated in 1931.
M|Cities|A cantonment is an area in a city meant for|the army|factories; ports; schools only|Cantonment boards manage it.
M|Urban problems|Solid waste in cities can be managed better by|segregating wet and dry waste at home|burning plastic; dumping in rivers; leaving it on roads|Segregation helps recycling and composting.
M|Cities|Port cities such as Mumbai, Chennai and Kolkata grew rapidly during|British rule|the Harappan age; the Mauryan age; the Gupta age|Trade by sea made them important.
@ The Role of the Judiciary in Our Society
M|Courts|The number of judges in the Supreme Court (including the Chief Justice) is now up to|34|7; 25; 50|Parliament can change the number.
M|Courts|A Supreme Court judge can be removed only by|impeachment by Parliament for proven misbehaviour or incapacity|the Prime Minister's order; a decision of the police; a public vote|This protects judicial independence.
M|Courts|The lowest court in a district is the|subordinate (lower) court|High Court; Supreme Court; Lok Sabha|District courts are above them.
M|Courts|A person not satisfied with a lower court's decision can go to a higher court. This is an|appeal|ordinance; amendment; election|The Supreme Court is the final court of appeal.
M|Courts|Consumer courts settle disputes between|consumers and sellers or service providers|two countries; states and the Centre; voters and parties|They were set up under the Consumer Protection Act.
M|Courts|The Supreme Court is called the 'guardian of the Constitution' because it|protects the Constitution and citizens' rights|makes all laws; elects the President; runs the army|It can strike down unconstitutional laws.
`;

function parse(text) {
  let chapter = null;
  const out = [];
  for (const line of text.split('\n').map((l) => l.trim()).filter(Boolean)) {
    if (line.startsWith('@ ')) { chapter = line.slice(2).trim(); continue; }
    const f = line.split('|').map((x) => x.trim());
    if (f.length !== 6) throw new Error(`social row needs 6 fields: ${line}`);
    out.push({ chapter, f });
  }
  return out;
}

const D = { E, M, H };

/** Longitude and local time: 15° = 1 hour, 1° = 4 minutes. */
function timeQs(r) {
  const out = [];
  const fmt = (mins) => {
    const h = Math.floor(mins / 60), m = mins % 60;
    const hs = h === 1 ? '1 hour' : `${h} hours`;
    if (!h) return `${m} minutes`;
    return m ? `${hs} ${m} minutes` : hs;
  };
  for (const deg of [15, 30, 45, 60, 75, 90, 105, 120, 22.5, 37.5]) {
    const mins = deg * 4;
    out.push({ ...q(r, { d: M, prompt: `Two places are ${deg}° of longitude apart. What is the difference in their local times?`, correct: fmt(mins),
      wrong: [fmt(mins / 2), fmt(mins * 2), `${deg} minutes`].filter((x, i, a) => a.indexOf(x) === i), why: `The Earth turns 1° in 4 minutes, so ${deg}° = ${deg} × 4 = ${mins} minutes = ${fmt(mins)}.` }),
    chapter: 'Locating Places on the Earth', topic: 'Longitude and time' });
  }
  for (const [deg, gmt] of [[30, 12], [45, 10], [60, 9], [75, 6], [90, 8]]) {
    const local = gmt + deg / 15;
    out.push({ ...q(r, { d: H, prompt: `When it is ${gmt}:00 at Greenwich (0°), what is the local time at a place ${deg}° E?`, correct: `${local}:00`,
      wrong: [`${gmt - deg / 15}:00`, `${local + 1}:00`, `${gmt}:00`], why: `Places east of Greenwich are ahead: ${deg}° × 4 minutes = ${deg / 15} hours, so ${gmt}:00 + ${deg / 15} h = ${local}:00.` }),
    chapter: 'Locating Places on the Earth', topic: 'Longitude and time' });
  }
  return out;
}

export function socialVIII(r0) {
  const r = r0 ?? rng(809);
  const out = parse(ROWS + MORE).map(({ chapter, f: [d, topic, prompt, c, w, why] }) =>
    ({ ...q(r, { d: D[d] ?? M, prompt, correct: c, wrong: wrongs(w), why }), chapter, topic }));
  return [...out, ...timeQs(r)];
}
