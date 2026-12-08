// Science, Class VIII standard, in English: RMS CET Class IX (Science) and AISSEE Class IX (General Science).
// Chapter names are the ones the RMS CET and AISSEE bulletins use; the builder keeps only the chapters each exam lists.
// Rows: difficulty|topic|prompt|correct|wrong; wrong; wrong|explanation, under an "@ Chapter" line.
import { E, H, M, q, wrongs } from './lib.mjs';
import { rng } from '../netarhat/core.mjs';

const ROWS = `
@ Crop Production
E|Agricultural practices|Loosening and turning the soil before sowing is called|tilling|harvesting; threshing; winnowing|Tilling (ploughing) loosens the soil so roots breathe and grow deep.
M|Agricultural practices|The implement now used most widely to loosen soil with a tractor is the|cultivator|sickle; combine; seed drill|A tractor-drawn cultivator loosens soil quickly.
E|Agricultural practices|Separating grain from chaff by the wind is called|winnowing|threshing; tilling; levelling|In winnowing the lighter chaff is blown away and the heavier grain falls.
E|Agricultural practices|Separating grain from the harvested crop (stalks) is called|threshing|winnowing; sowing; weeding|Threshing beats the grain out of the cut crop.
M|Sowing|A seed drill is used for|sowing seeds at the right depth and spacing|cutting crops; spraying pesticide; storing grain|It drops seeds evenly and covers them with soil.
M|Sowing|Seeds that float when put in water are usually|damaged or hollow|the healthiest seeds; heavier seeds; treated seeds|Damaged seeds are light and float; good seeds sink.
E|Crop seasons|Wheat, gram and mustard are|rabi crops|kharif crops; zaid crops; plantation crops|Rabi crops are sown in winter (October–November).
E|Crop seasons|Paddy, maize and cotton are|kharif crops|rabi crops; zaid crops; winter crops|Kharif crops are sown with the monsoon (June–July).
M|Manure and fertilisers|Growing leguminous crops between two cereal crops helps because legumes|add nitrogen to the soil|remove weeds; kill insects; reduce water in soil|Rhizobium bacteria in their root nodules fix atmospheric nitrogen.
M|Manure and fertilisers|Urea is a source of|nitrogen|phosphorus; potassium; calcium|Urea is a nitrogen fertiliser.
M|Manure and fertilisers|Compared with fertilisers, manure|improves soil texture and adds humus|is made in factories; gives only one nutrient; harms soil life|Manure is organic and enriches the soil with humus.
M|Irrigation|Which is a modern method of irrigation that saves water?|Drip irrigation|Moat (pulley system); Chain pump; Dhekli|Drip irrigation delivers water drop by drop at the roots.
M|Irrigation|Sprinkler irrigation is most useful on|uneven land with little water|flooded fields; paddy fields; swampy land|It sprays water like rain and suits uneven, sandy land.
E|Weeding|Unwanted plants that grow along with a crop are called|weeds|seedlings; fodder; pests|Weeds compete with the crop for water, light and nutrients.
M|Weeding|2,4-D is a chemical used as a|weedicide|fertiliser; manure; insecticide only for stored grain|Weedicides kill weeds without harming the cereal crop.
M|Storage|Dried neem leaves are used while storing grain at home to|protect it from pests|make it heavier; add nitrogen; improve its taste|Neem keeps insects away from stored grain.
H|Storage|Large-scale storage of grain is done in silos and granaries mainly to protect it from|pests, rats and moisture|sunlight only; wind only; frost only|Sealed silos keep out pests, rodents and damp.
M|Animal husbandry|Rearing animals on a large scale for food is called|animal husbandry|horticulture; sericulture; floriculture|Animal husbandry includes dairy, poultry and fisheries.
@ Nutrition in Plants
E|Photosynthesis|Plants make their food by the process of|photosynthesis|respiration; transpiration; digestion|Using sunlight, chlorophyll, carbon dioxide and water.
E|Photosynthesis|The green pigment in leaves is|chlorophyll|haemoglobin; melanin; carotene|Chlorophyll absorbs light energy.
M|Photosynthesis|The tiny pores on the leaf surface through which gases are exchanged are|stomata|xylem; root hairs; lenticels only|Carbon dioxide enters and oxygen leaves through stomata.
M|Photosynthesis|Which gas is released during photosynthesis?|Oxygen|Carbon dioxide; Nitrogen; Hydrogen|Oxygen is a by-product of photosynthesis.
M|Photosynthesis|The presence of starch in a leaf is tested with|iodine solution|lime water; litmus; copper sulphate|Iodine turns blue-black with starch.
M|Modes of nutrition|Cuscuta (amarbel) is a|parasite|saprotroph; insectivorous plant; autotroph|It has no chlorophyll and takes food from the host plant.
M|Modes of nutrition|The pitcher plant traps insects mainly to get|nitrogen|carbon dioxide; water; sunlight|It grows in nitrogen-poor soil.
M|Modes of nutrition|Fungi that feed on dead and decaying matter are|saprotrophs|parasites; autotrophs; insectivores|Saprotrophs secrete juices to dissolve dead matter and absorb it.
H|Modes of nutrition|In a lichen, the alga and the fungus live in|symbiosis|parasitism; competition; predation|The alga makes food; the fungus gives shelter, water and minerals.
M|Modes of nutrition|Organisms that make their own food are called|autotrophs|heterotrophs; saprotrophs; parasites|Green plants are autotrophs.
H|Nitrogen fixation|Rhizobium lives in the root nodules of|leguminous plants|wheat; maize; rice|It fixes nitrogen for pea, gram and other legumes.
M|Photosynthesis|Some plants with red or brown leaves can still make food because they|also have chlorophyll|do not need light; live on insects; absorb food from soil|Other pigments mask the chlorophyll.
@ Global Warming
E|Greenhouse effect|Which gas is the main cause of the enhanced greenhouse effect?|Carbon dioxide|Oxygen; Nitrogen; Argon|Burning fuels adds carbon dioxide, which traps heat.
M|Greenhouse effect|Methane, another greenhouse gas, is released in large amounts from|paddy fields and cattle|solar panels; wind farms; glaciers|Flooded rice fields and cattle digestion release methane.
M|Effects|One effect of global warming is|melting of glaciers and rising sea level|cooling of oceans; thicker polar ice; fewer heatwaves|Warming melts ice and raises sea levels.
M|Agreements|The Kyoto Protocol was an international agreement to|reduce greenhouse gas emissions|ban plastic; save tigers; stop whaling|It set targets for cutting greenhouse gases.
M|Greenhouse effect|Without the natural greenhouse effect, the Earth would be|too cold for most life|much hotter; the same; without oxygen|Natural greenhouse gases keep the Earth warm enough.
H|Ozone|Chlorofluorocarbons (CFCs) harm the environment mainly by|depleting the ozone layer|making soil acidic; causing floods; increasing oxygen|CFCs break down ozone in the stratosphere.
E|Solutions|Planting more trees reduces global warming because trees|absorb carbon dioxide|release carbon dioxide; produce methane; heat the air|Trees take in carbon dioxide during photosynthesis.
M|Acid rain|Acid rain is caused mainly by|sulphur dioxide and nitrogen dioxide|oxygen and nitrogen; carbon monoxide and water; helium|These gases dissolve in rain to form acids.
H|Acid rain|The yellowing of the Taj Mahal's marble, called 'marble cancer', is linked to|acid rain|sea salt; sunlight; humidity alone|Acids in the air react with the marble.
M|Air pollution|Burning fossil fuels in vehicles adds which poisonous gas that reduces the blood's ability to carry oxygen?|Carbon monoxide|Oxygen; Nitrogen; Neon|Carbon monoxide binds to haemoglobin.
@ Sound and Light
E|Sound|Sound is produced by|vibrating objects|still objects; light rays; magnets only|Every sound comes from a vibration.
E|Sound|Sound cannot travel through|a vacuum|air; water; steel|Sound needs a medium.
M|Sound|In which medium does sound travel fastest?|Steel|Air; Water; Vacuum|Sound travels fastest in solids.
M|Sound|The loudness of a sound depends on its|amplitude|frequency; speed; time period|Larger amplitude, louder sound.
M|Sound|The pitch of a sound depends on its|frequency|amplitude; loudness; medium only|Higher frequency, higher pitch.
M|Sound|The unit of frequency is|hertz|decibel; metre; newton|One hertz is one vibration per second.
M|Sound|The loudness of sound is measured in|decibels|hertz; newtons; joules|The decibel (dB) measures loudness.
M|Sound|The range of human hearing is about|20 Hz to 20,000 Hz|2 Hz to 200 Hz; 200 Hz to 2 million Hz; 1 Hz to 10 Hz|Sounds outside this range cannot be heard.
H|Sound|Sounds above 20,000 Hz are called|ultrasound|infrasound; noise; echo|Bats and dolphins use ultrasound.
M|Sound|In human beings, sound is produced by the|larynx (voice box)|eardrum; trachea only; tongue alone|Vocal cords in the larynx vibrate.
M|Sound|The part of the ear that vibrates when sound reaches it is the|eardrum|cochlea; pinna; ear canal|The eardrum passes vibrations to the inner ear.
M|Sound|Noise pollution can be reduced by|planting trees along roads|using louder horns; removing silencers; playing music loudly|Trees absorb sound.
M|Light|Light travels in a|straight line|curved path always; zig-zag line; circle|This is why shadows form.
M|The human eye|The image formed on the retina is held for about 1/16 of a second. This is called|persistence of vision|night blindness; colour blindness; reflection|It lets a series of still images appear to move.
H|The human eye|The Braille system for visually challenged people was developed by|Louis Braille|Helen Keller; Thomas Edison; Alexander Graham Bell|Braille uses raised dots read by touch.
M|The human eye|Cells in the retina that respond to colour are the|cones|rods; lens cells; iris cells|Rods respond to dim light; cones to colour.
@ Puberty
E|Puberty|The age at which a person's body becomes capable of reproduction is called|puberty|old age; infancy; childhood|Puberty usually begins between 10 and 12 years in girls and a little later in boys.
M|Puberty|The 'Adam's apple' that becomes visible in boys is the growing|voice box (larynx)|thyroid gland; windpipe ring; tonsil|The larynx grows bigger, making the voice deeper.
M|Puberty|A sudden increase in height during puberty is mainly due to the growth of|long bones of the arms and legs|the skull; the ribs; the teeth|Long bones grow rapidly at puberty.
M|Puberty|Acne during puberty is caused by increased activity of|sweat and oil glands|salivary glands; tear glands; the liver|Oil glands become more active and can block skin pores.
M|Puberty|Changes at puberty are controlled mainly by|hormones|vitamins; enzymes from saliva; minerals|Sex hormones bring about these changes.
H|Puberty|The male sex hormone is|testosterone|oestrogen; insulin; thyroxine|Testosterone causes changes like facial hair in boys.
H|Puberty|The female sex hormone is|oestrogen|testosterone; adrenaline; insulin|Oestrogen causes changes like breast development in girls.
M|Puberty|The first menstrual flow at puberty is called|menarche|menopause; ovulation; fertilisation|Menarche marks the start of menstruation.
M|Puberty|The stopping of menstruation around 45–50 years of age is called|menopause|menarche; puberty; ovulation|After menopause the ovaries stop releasing eggs.
@ Adolescence
E|Adolescence|The period of life from about 11 to 19 years is called|adolescence|infancy; adulthood; old age|Adolescents are also called teenagers.
M|Adolescence|Adolescents need a balanced diet rich in|protein, iron and calcium|only fats; only sugar; only salt|These help rapid growth of muscles, blood and bones.
M|Adolescence|Which habit is harmful for adolescents?|Taking drugs or smoking|Exercising daily; Eating fruits; Bathing regularly|Drugs and tobacco damage health and are addictive.
M|Adolescence|Personal hygiene during adolescence is important because|increased sweating can cause infections and odour|hair stops growing; the voice becomes soft; height reduces|Sweat glands are more active in adolescence.
H|Adolescence|Iron-rich foods recommended for adolescent girls include|green leafy vegetables and jaggery|soft drinks; chips; sweets|Iron prevents anaemia, which is common in adolescent girls.
M|Adolescence|Reproductive health refers to the|physical and mental well-being related to reproduction|height of a person; strength of muscles only; sharpness of eyesight|It includes physical and mental well-being.
M|Adolescence|The sex of a baby is determined by the|sex chromosome from the father|mother's chromosome; parents' diet; season of birth|The father gives either an X or a Y chromosome; XY is a boy, XX a girl.
H|Adolescence|Human beings normally have how many pairs of chromosomes?|23|22; 46; 24|23 pairs, that is 46 chromosomes.
@ Motion and Time
E|Speed|Speed is distance travelled per unit|time|mass; force; area|Speed = distance ÷ time.
E|Speed|The SI unit of speed is|metre per second|kilometre; second; newton|Metres covered in one second.
M|Speed|The instrument in a vehicle that shows its speed is the|speedometer|odometer; thermometer; barometer|The odometer shows distance travelled.
M|Speed|The device that records the distance a vehicle has covered is the|odometer|speedometer; ammeter; anemometer|It is beside the speedometer.
M|Motion|The motion of a swing or a pendulum is|oscillatory (periodic)|straight-line; circular only; random|It repeats itself at regular intervals.
M|Time|The time a pendulum takes to complete one oscillation is its|time period|frequency; amplitude; speed|The time period stays the same for a given pendulum length.
M|Motion|If an object covers equal distances in equal intervals of time, its motion is|uniform|non-uniform; oscillatory; random|Its speed does not change.
M|Motion|The distance–time graph of a body moving with uniform speed is a|straight line|curve; circle; zig-zag|Equal distance in equal time gives a straight line.
H|Time|Before clocks, people measured time with|sundials, sand clocks and water clocks|stopwatches; quartz watches; atomic clocks|These were early time-keeping devices.
H|Time|Quartz clocks are more accurate because they use|regular vibrations of a crystal|sand; water; candle wax|Quartz crystals vibrate at a fixed rate.
@ Force and Pressure
E|Force|A push or a pull on an object is called|force|pressure; energy; work|Forces arise from interaction between objects.
M|Force|The SI unit of force is the|newton|pascal; joule; watt|Named after Isaac Newton.
M|Force|A force can change an object's|speed, direction and shape|colour only; mass; temperature only|Force can start, stop, turn or deform objects.
M|Force|Friction and muscular force are examples of|contact forces|non-contact forces; magnetic forces; gravitational forces|They act only when objects touch.
M|Force|Magnetic force, electrostatic force and gravity are|non-contact forces|contact forces; frictional forces; muscular forces|They act from a distance.
E|Pressure|Pressure is defined as|force per unit area|force × area; mass per unit volume; work per unit time|Pressure = force ÷ area.
M|Pressure|The SI unit of pressure is the|pascal|newton; joule; hertz|1 pascal = 1 newton per square metre.
M|Pressure|Porters place a round piece of cloth on their heads to|increase the area and reduce pressure|increase pressure; look smart; reduce weight|Larger area, smaller pressure.
M|Pressure|Knives are sharp-edged so that they|exert more pressure|exert less pressure; weigh less; shine more|A smaller area gives more pressure.
M|Pressure|School bags have broad straps so that they|exert less pressure on the shoulders|look attractive; hold more books; exert more pressure|A wider strap spreads the force over a larger area.
M|Pressure|Liquid pressure at the bottom of a container increases with|the depth of the liquid|the width of the container; the colour of the liquid; the shape of the container|Pressure in a liquid grows with depth.
M|Pressure|The wall of a dam is made thicker at the bottom because|water pressure is greatest at the bottom|it looks good; fish live there; the top is heavier|Deep water exerts the most pressure.
M|Pressure|Atmospheric pressure is measured with a|barometer|thermometer; hygrometer; speedometer|A barometer measures air pressure.
H|Pressure|We do not feel crushed by the huge pressure of the atmosphere because|the pressure inside our body balances it|air has no weight; it acts only on buildings; we are too heavy|Body fluids push outwards with equal pressure.
@ Natural Phenomena
M|Static electricity|When a plastic comb is rubbed on dry hair, it|gets electrically charged|becomes a magnet; becomes hot only; loses weight|Rubbing transfers charge.
M|Static electricity|Like charges|repel each other|attract each other; have no effect; cancel each other always|Unlike charges attract; like charges repel.
M|Static electricity|An instrument used to detect whether a body is charged is the|electroscope|electrometer of temperature; barometer; ammeter|Its metal leaves move apart when charged.
M|Lightning|Transferring charge from a charged body to the earth is called|earthing|charging; induction; insulation|Earthing safely discharges objects.
M|Lightning|Tall buildings are protected from lightning by|lightning conductors|glass windows; plastic sheets; tall trees|A metal rod carries the charge safely to the ground.
M|Lightning|During a thunderstorm in the open, the safest place is|a low-lying area, crouching low|under a tall tree; on a hilltop; near an electric pole|Tall and isolated objects attract lightning.
M|Earthquakes|Earthquakes are caused by movement of the|Earth's plates|clouds; oceans' tides; Moon|Plates in the Earth's crust shift and release energy.
H|Earthquakes|The instrument that records earthquake waves is the|seismograph|barometer; anemometer; hygrometer|It records the vibrations of the ground.
H|Earthquakes|Which region of India is most prone to earthquakes?|The Himalayan region, Kashmir and the North-East|The Deccan plateau's centre; Central India only; Thar Desert only|These lie on active plate boundaries.
M|Lightning|Lightning is caused by|discharge of electric charges between clouds or between clouds and the earth|collision of rain drops only; burning of clouds; sunlight reflecting|Accumulated charges discharge as a giant spark.
@ Endocrine Glands and Hormones
E|Glands|Glands that release hormones directly into the blood are called|endocrine glands|exocrine glands; sweat glands; salivary glands|They are ductless glands.
M|Glands|The 'master gland' that controls other endocrine glands is the|pituitary gland|thyroid gland; adrenal gland; pancreas|It is at the base of the brain.
M|Hormones|The thyroid gland makes|thyroxine|insulin; adrenaline; testosterone|Thyroxine controls metabolism.
M|Hormones|Lack of iodine affects the working of which gland?|Thyroid|Adrenal; Pancreas; Pituitary|Iodine is needed to make thyroxine.
M|Hormones|Insulin is produced by the|pancreas|thyroid; adrenal glands; liver|Insulin controls blood sugar.
M|Hormones|Lack of insulin causes|diabetes|goitre; dwarfism; anaemia|Blood sugar rises without enough insulin.
M|Hormones|The hormone that prepares the body to face danger ('fight or flight') is|adrenaline|insulin; thyroxine; growth hormone|Adrenal glands release it in stress.
M|Hormones|Growth hormone is released by the|pituitary gland|pancreas; adrenal glands; thyroid|Too little causes dwarfism.
H|Hormones|Metamorphosis of a tadpole into a frog is controlled by|thyroxine|insulin; adrenaline; testosterone|Frogs need iodine in water to make thyroxine.
H|Hormones|Hormones released by insects for communication outside the body are called|pheromones|enzymes; vitamins; antibodies|Pheromones help insects find mates.
M|Glands|The adrenal glands are located|on top of the kidneys|in the neck; inside the brain; near the heart|Hence the name ad-renal.
@ Combustion and Flame
E|Combustion|A chemical process in which a substance reacts with oxygen to give heat is called|combustion|condensation; evaporation; sublimation|Burning is combustion.
M|Combustion|The lowest temperature at which a substance catches fire is its|ignition temperature|boiling point; melting point; freezing point|Below it, the substance will not burn.
M|Combustion|Substances that catch fire easily are called|inflammable|non-combustible; insulators; metals|Petrol, LPG and alcohol are inflammable.
M|Combustion|Which of these is non-combustible?|Stone|Paper; Wood; Kerosene|Stone does not burn.
M|Combustion|Fire needs three things:|fuel, oxygen and heat|water, oxygen and heat; fuel, nitrogen and cold; fuel, water and light|Removing any one puts out the fire.
M|Fire control|Water should not be used to put out fires involving electrical equipment because|water conducts electricity|water burns; water is costly; water makes fire bigger always|The fire-fighter could get a shock.
M|Fire control|Fires caused by oil or petrol are best put out with|carbon dioxide or foam|water; sand mixed with petrol; a fan|CO₂ blankets the fire and cuts off oxygen.
M|Flame|The hottest zone of a candle flame is the|outer (non-luminous) zone|inner dark zone; middle luminous zone; wick|Complete combustion happens there.
M|Flame|Goldsmiths use the outermost zone of a flame to melt gold because it is the|hottest|coolest; brightest; most yellow|The outer zone has complete combustion.
M|Fuels|A good fuel should have|high calorific value and leave little residue|low calorific value; lots of smoke; high cost|It should burn easily and cleanly.
H|Fuels|Calorific value is measured in|kilojoules per kilogram (kJ/kg)|newtons; pascals; litres per hour|It is the heat given out by burning 1 kg of fuel.
H|Fuels|Which fuel has the highest calorific value?|Hydrogen|Wood; Cow dung cake; Coal|Hydrogen gives about 150,000 kJ/kg.
M|Combustion|Burning of LPG in a gas stove is an example of|rapid combustion|spontaneous combustion; explosion; slow oxidation only|It produces heat and light quickly.
H|Combustion|Phosphorus catching fire at room temperature is an example of|spontaneous combustion|rapid combustion; explosion; slow burning of wax|It burns without being lit.
@ Reproduction in Plants/Animals/Organisms
E|Animal reproduction|The fusion of a male and a female gamete is called|fertilisation|germination; pollination; budding|It forms a zygote.
M|Animal reproduction|Fertilisation that takes place inside the female body is|internal fertilisation|external fertilisation; budding; fission|It happens in humans, cows and hens.
M|Animal reproduction|Frogs and fish show|external fertilisation|internal fertilisation; budding; binary fission|Eggs and sperm meet in water.
M|Animal reproduction|Hydra reproduces asexually by|budding|binary fission; seeds; spores only|A bud grows on the body and separates.
M|Animal reproduction|Amoeba reproduces by|binary fission|budding; fragmentation; seeds|It divides into two.
M|Animal reproduction|Animals that give birth to young ones are called|viviparous|oviparous; amphibious; parasitic|Humans, dogs and cows are viviparous.
M|Animal reproduction|Hens and frogs, which lay eggs, are|oviparous|viviparous; mammals; amphibians only|Their young develop inside eggs.
H|Animal reproduction|The change of a tadpole into an adult frog is called|metamorphosis|fertilisation; budding; regeneration|Major body changes during development.
H|Animal reproduction|Dolly, the first mammal cloned from an adult cell, was a|sheep|cow; goat; dog|She was born in 1996 in Scotland.
M|Plant reproduction|Potato plants grow from|stem tubers with 'eyes'|leaves; roots only; spores|This is vegetative propagation.
M|Plant reproduction|Bryophyllum can produce new plants from its|leaves|flowers only; seeds only; roots only|Buds on the leaf margin grow into plants.
M|Plant reproduction|The transfer of pollen from the anther to the stigma is called|pollination|fertilisation; germination; dispersal|It is done by wind, water and insects.
M|Plant reproduction|After fertilisation, the ovary develops into the|fruit|seed; flower; leaf|The ovules become seeds.
M|Plant reproduction|Fungi such as bread mould reproduce by|spores|seeds; budding of leaves; cuttings|Spores spread by air.
H|Plant reproduction|Seeds of drumstick and maple are dispersed by|wind|water; animals; explosion|They have winged seeds.
@ Conservation of Plants and Animals
E|Conservation|The cutting down of forests on a large scale is called|deforestation|afforestation; reforestation; conservation|It leads to soil erosion and floods.
M|Conservation|Planting trees on land that had no forest is called|afforestation|deforestation; desertification; erosion|It increases forest cover.
M|Conservation|Plants and animals found only in one particular area are called|endemic species|extinct species; exotic species; migratory species|Example: the Indian giant squirrel of some forests.
M|Conservation|An area where wild animals are protected in their natural habitat and killing them is banned is a|wildlife sanctuary|zoo; botanical garden; circus|Some activities like grazing may be allowed.
M|Conservation|The Red Data Book contains a record of|endangered species|extinct volcanoes; national parks; rainfall data|It is kept by the IUCN.
M|Conservation|Project Tiger was launched in|1973|1947; 1990; 2005|It aims to protect tigers in reserves.
M|Conservation|Long-distance travel of birds to a warmer place in winter is called|migration|hibernation; aestivation; camouflage|Siberian cranes migrate to India.
H|Conservation|A biosphere reserve aims to conserve|biodiversity along with the way of life of local people|only tigers; only plants; only rivers|Pachmarhi is a biosphere reserve in Madhya Pradesh.
M|Conservation|Recycling one tonne of paper saves about|17 full-grown trees|1 tree; 500 trees; no trees|Saving paper saves trees.
M|Conservation|Species that no longer exist on Earth are called|extinct|endangered; endemic; vulnerable|The dodo is extinct.
@ Cell
E|Cell|The basic structural and functional unit of life is the|cell|tissue; organ; organ system|All living things are made of cells.
M|Cell|The cell was first observed by|Robert Hooke|Robert Brown; Charles Darwin; Louis Pasteur|In 1665, in a slice of cork.
M|Cell|The nucleus was discovered by|Robert Brown|Robert Hooke; Gregor Mendel; Newton|In 1831.
M|Cell|The 'control centre' of the cell is the|nucleus|cytoplasm; vacuole; cell wall|It contains chromosomes.
M|Cell|Plant cells differ from animal cells in having a|cell wall and chloroplasts|nucleus; cell membrane; cytoplasm|Animal cells lack a cell wall.
M|Cell|The jelly-like substance between the nucleus and the cell membrane is|cytoplasm|chloroplast; vacuole; chromosome|Organelles float in it.
M|Cell|Cells without a well-defined nucleus, such as bacteria, are called|prokaryotic cells|eukaryotic cells; plant cells; nerve cells|Their nuclear material is not enclosed by a membrane.
M|Cell|The longest cell in the human body is the|nerve cell|red blood cell; egg cell; muscle cell|Nerve cells can be over a metre long.
H|Cell|The largest single cell is the|egg of an ostrich|egg of a hen; human egg; amoeba|An ostrich egg is a single cell.
M|Cell|Organisms made of only one cell are called|unicellular|multicellular; tissues; organs|Amoeba and Paramecium are unicellular.
M|Cell|Chromosomes carry|genes|food; water; air|Genes pass characters from parents to offspring.
M|Cell|The large empty-looking space in a plant cell is the|vacuole|nucleus; cell wall; chloroplast|Plant cells have a large central vacuole.
@ Transportation
E|Circulation|The fluid that carries oxygen around the body is|blood|lymph only; urine; saliva|Red blood cells carry oxygen.
M|Circulation|The red colour of blood is due to|haemoglobin|chlorophyll; plasma; platelets|Haemoglobin carries oxygen.
M|Circulation|Blood vessels that carry blood away from the heart are|arteries|veins; capillaries only; nerves|Arteries have thick walls.
M|Circulation|Blood vessels that bring blood back to the heart are|veins|arteries; nerves; tendons|Veins have valves.
M|Circulation|Cells in blood that help in clotting are|platelets|red blood cells; white blood cells; plasma|Platelets help stop bleeding.
M|Circulation|White blood cells|fight germs|carry oxygen; help clotting only; make bile|They protect the body from infection.
M|Circulation|The human heart has|four chambers|two chambers; three chambers; five chambers|Two atria and two ventricles.
M|Circulation|The instrument doctors use to hear heartbeats is the|stethoscope|thermometer; sphygmomanometer; microscope|It amplifies heart sounds.
H|Circulation|The circulation of blood was discovered by|William Harvey|Robert Hooke; Louis Pasteur; Edward Jenner|In 1628.
M|Excretion|Waste is removed from the blood by the|kidneys|heart; lungs only; stomach|Kidneys filter blood and make urine.
M|Excretion|Patients whose kidneys fail may be treated with|dialysis|X-ray; vaccination; plaster|A machine filters the blood.
M|Plants|In plants, water and minerals are carried from roots to leaves by|xylem|phloem; stomata; root hair only|Xylem carries water upward.
M|Plants|Food made in the leaves is carried to other parts of the plant by|phloem|xylem; stomata; vacuoles|Phloem transports food.
M|Plants|Loss of water as vapour from leaves is called|transpiration|respiration; photosynthesis; condensation|It also helps pull water up the stem.
@ Synthetic Fibres and Plastics
E|Synthetic fibres|Fibres made by human beings from chemicals are called|synthetic fibres|natural fibres; plant fibres; animal fibres|Nylon and polyester are synthetic.
M|Synthetic fibres|A long chain of small units joined together is called a|polymer|monomer; atom; salt|Synthetic fibres are polymers.
M|Synthetic fibres|Rayon is also called artificial silk because it is made from|wood pulp|petroleum; silk worms; cotton seeds|It is a man-made fibre from cellulose.
M|Synthetic fibres|The first fully synthetic fibre was|nylon|rayon; cotton; wool|Nylon was made in 1931.
M|Synthetic fibres|Nylon is used to make parachutes and climbing ropes because it is|very strong and elastic|weak; heavy; brittle|Nylon is stronger than a steel wire of the same thickness.
M|Synthetic fibres|Acrylic is often used in place of|wool|cotton; silk; jute|It feels like wool and is cheaper.
M|Synthetic fibres|PET, used for bottles and fibres, is a kind of|polyester|nylon; rayon; acrylic|PET stands for polyethylene terephthalate.
M|Plastics|Plastics that can be softened again on heating are called|thermoplastics|thermosetting plastics; natural fibres; metals|Polythene and PVC are thermoplastics.
M|Plastics|Bakelite is used for electric switches because it is|a bad conductor of heat and electricity|a good conductor; soft; transparent|It is a thermosetting plastic.
M|Plastics|Melamine is used for kitchenware because it|resists fire and heat|melts easily; conducts heat well; dissolves in water|It is a thermosetting plastic.
M|Plastics|Teflon is used on non-stick pans because|oil and water do not stick to it|it rusts; it is a metal; it melts at low heat|Teflon is a special plastic.
M|Environment|Materials that cannot be broken down by natural processes are|non-biodegradable|biodegradable; organic; compostable|Plastics are non-biodegradable.
M|Environment|The '4 R' principle for plastics is|Reduce, Reuse, Recycle, Recover|Read, Revise, Repeat, Rest; Run, Rest, React, Relax; Rot, Rust, Ruin, Remove|It reduces plastic waste.
H|Synthetic fibres|Synthetic clothes should be avoided while working in the kitchen because they|melt and stick to the skin if they catch fire|absorb too much sweat; are too costly; conduct electricity|Melted fibre causes severe burns.
@ Reflection and Dispersion of Light
E|Reflection|The bouncing back of light from a surface is called|reflection|refraction; dispersion; absorption|A mirror reflects most light.
M|Reflection|The angle of incidence is equal to the|angle of reflection|angle of refraction; right angle always; angle of dispersion|This is a law of reflection.
M|Reflection|The image in a plane mirror is|virtual, erect and laterally inverted|real and inverted; magnified; smaller than the object|Left appears right in a mirror.
M|Reflection|Reflection from a smooth, shiny surface is called|regular reflection|diffused reflection; refraction; dispersion|Parallel rays stay parallel.
M|Reflection|A kaleidoscope works on the principle of|multiple reflection|refraction; dispersion; absorption|Mirrors inclined to each other give many images.
M|Reflection|A periscope uses|two plane mirrors|one convex lens; a prism only; a concave mirror only|It lets submarines see above the water.
M|Dispersion|The splitting of white light into seven colours is called|dispersion|reflection; diffusion; absorption|A prism disperses white light.
M|Dispersion|A rainbow is formed by dispersion of sunlight by|raindrops|clouds; dust; the Moon|Raindrops act like tiny prisms.
M|Dispersion|Which colour bends the least when white light passes through a prism?|Red|Violet; Blue; Green|Red has the longest wavelength.
H|Reflection|When two plane mirrors are placed at 60° to each other, the number of images formed is|5|3; 6; 4|Number of images = (360 ÷ 60) − 1 = 5.
@ Types of Friction
M|Types of friction|The friction when one surface slides over another is|sliding friction|rolling friction; static friction; fluid friction|It is smaller than static friction.
M|Types of friction|The friction that acts on an object at rest is|static friction|sliding friction; rolling friction; fluid friction|It must be overcome to start motion.
M|Types of friction|Which is the smallest?|Rolling friction|Static friction; Sliding friction; All are equal|That is why wheels make movement easier.
M|Types of friction|The frictional force exerted by liquids and gases is called|drag|lift; thrust; tension|Fluid friction is also called drag.
H|Types of friction|Aeroplanes and fish have streamlined bodies to|reduce fluid friction|increase drag; increase weight; float higher only|A streamlined shape cuts drag.
M|Types of friction|Ball bearings in machines|replace sliding friction with rolling friction|increase friction; create static friction; stop motion|Rolling friction is smaller.
@ Microorganisms
E|Microorganisms|Organisms too small to be seen with the naked eye are called|microorganisms|insects; reptiles; amphibians|They are seen with a microscope.
M|Microorganisms|Which microorganism is used in making bread rise?|Yeast|Lactobacillus; Rhizobium; Plasmodium|Yeast releases carbon dioxide.
M|Microorganisms|Curd is made from milk by|Lactobacillus bacteria|yeast; virus; algae|These bacteria multiply and set the milk.
M|Microorganisms|Converting sugar into alcohol using yeast is called|fermentation|pasteurisation; sterilisation; vaccination|It is used to make alcohol and vinegar.
M|Microorganisms|Fermentation was discovered by|Louis Pasteur|Alexander Fleming; Edward Jenner; Robert Koch|In 1857.
M|Microorganisms|Medicines that kill or stop the growth of disease-causing bacteria are|antibiotics|antiseptics only; vaccines; vitamins|Penicillin and streptomycin are antibiotics.
M|Microorganisms|Antibiotics do not work against diseases caused by|viruses|bacteria; fungi; protozoa only|Common cold and flu are viral.
M|Diseases|Malaria is caused by a protozoan carried by the|female Anopheles mosquito|housefly; female Aedes mosquito only; rat|The mosquito carries Plasmodium.
M|Diseases|Dengue is spread by the|Aedes mosquito|Anopheles mosquito; housefly; cockroach|Aedes breeds in clean standing water.
M|Diseases|Tuberculosis is caused by a|bacterium|virus; fungus; protozoan|BCG vaccine protects against it.
M|Diseases|Cholera and typhoid are|bacterial diseases spread through water and food|viral diseases spread by mosquitoes; fungal skin diseases; genetic disorders|Clean water prevents them.
M|Diseases|Measles, polio and chickenpox are caused by|viruses|bacteria; protozoa; fungi|Vaccines prevent measles and polio.
H|Diseases|Anthrax, a dangerous disease of humans and cattle, is caused by a|bacterium|virus; protozoan; worm|Robert Koch discovered the bacterium in 1876.
H|Diseases|Foot-and-mouth disease in cattle is caused by a|virus|bacterium; fungus; mosquito|It spreads fast among cattle.
M|Preservation|Heating milk to about 70 °C for 15–30 seconds and then cooling it quickly is|pasteurisation|fermentation; sterilisation by freezing; dehydration|It kills harmful microbes.
M|Preservation|Salt and sugar preserve food by|removing water so microbes cannot grow|adding microbes; adding colour; making it sweeter only|Microbes need moisture.
M|Microorganisms|Blue-green algae (cyanobacteria) increase soil fertility by|fixing nitrogen|producing alcohol; causing disease; eating insects|They fix atmospheric nitrogen.
M|Microorganisms|Microorganisms that break down dead plants and animals into simpler substances are|decomposers|producers; parasites; pathogens|They clean the environment.
@ Electroplating
M|Electroplating|Depositing a layer of one metal on another using electricity is called|electroplating|galvanisation by heating; melting; welding|It is a chemical effect of current.
M|Electroplating|Chromium is plated on bicycle handles and taps because it|is shiny and does not rust|is cheap and soft; conducts heat poorly; is magnetic|Chromium gives a shiny, rust-free surface.
M|Electroplating|Iron used to make bridges and cars is coated with zinc to|protect it from rusting|make it shine; make it heavier; make it magnetic|This is called galvanisation.
M|Electroplating|Food cans are coated with tin because tin|is less reactive than iron|is more reactive than iron; is magnetic; dissolves in food|Tin stops food reacting with iron.
H|Electroplating|To copper-plate an iron key, the key should be connected to the|negative terminal of the battery|positive terminal of the battery; both terminals; neither terminal|Copper ions move to the negative electrode and deposit on it.
M|Electroplating|Cheap jewellery is electroplated with|silver or gold|zinc; lead; iron|It looks like costly jewellery.
@ Electric Current and its Effects
E|Circuits|A device that breaks or completes an electric circuit is a|switch|bulb; cell; wire|A switch opens or closes the circuit.
M|Circuits|In a circuit diagram, the longer line of a cell symbol stands for the|positive terminal|negative terminal; switch; bulb|The shorter, thicker line is negative.
M|Heating effect|The thin wire in a bulb that glows is the|filament|fuse; switch; terminal|It glows because of the heating effect of current.
M|Heating effect|A fuse protects a circuit by|melting when too much current flows|storing electricity; increasing current; producing light|It breaks the circuit.
M|Heating effect|Fuse wires are made of materials that have a|low melting point|high melting point; magnetic property; high cost|They melt quickly.
M|Heating effect|An MCB (miniature circuit breaker) does the same job as a|fuse|bulb; cell; switch only|It switches off automatically when current is too high.
M|Magnetic effect|A coil of insulated wire wound on an iron core becomes a magnet when current flows. It is called|an electromagnet|a permanent magnet; a fuse; a filament|It loses magnetism when current stops.
M|Magnetic effect|The magnetic effect of current was discovered by|Hans Christian Oersted|Michael Faraday; Thomas Edison; Isaac Newton|A compass needle deflected near a wire.
M|Magnetic effect|An electric bell works on the|magnetic effect of current|chemical effect of current; heating effect only; light effect|An electromagnet pulls the hammer.
M|Lighting|CFLs and LEDs are preferred to ordinary bulbs because they|use less electricity|give out more heat; are made of glass; are bigger|Ordinary bulbs waste energy as heat.
@ Chemical Effects of Current
M|Conductors|Pure (distilled) water|is a poor conductor of electricity|is a good conductor; is a metal; is magnetic|Salts dissolved in tap water make it conduct.
M|Conductors|Adding common salt to distilled water makes it|a good conductor|a poor conductor; magnetic; an insulator|Salt solution contains ions.
M|Conductors|A tester with an LED glows even with weak current because an LED|needs very little current to glow|needs a lot of current; works without current; is a magnet|LEDs glow with a weak current.
M|Chemical effects|When current is passed through water, bubbles of|hydrogen and oxygen are formed at the electrodes|only nitrogen are formed; carbon dioxide are formed; no gas is formed|Water is broken down by electricity.
H|Chemical effects|Passing current through copper sulphate solution with copper electrodes|deposits copper on the negative electrode|deposits zinc; produces chlorine; makes the solution colourless at once|Copper moves from the positive to the negative plate.
M|Safety|We should not touch electrical appliances with wet hands because|water with impurities conducts electricity|water cools the appliance; it spoils the switch only; it is untidy|We could get an electric shock.
@ Forests
E|Forests|Forests are called the 'lungs of the Earth' because they|release oxygen|release smoke; cause floods; remove water|Trees release oxygen by photosynthesis.
M|Forests|The uppermost layer of branches of tall trees in a forest is called the|canopy|crown only; understorey; humus|It forms a roof over the forest.
M|Forests|The dark, rich layer formed from decaying leaves on the forest floor is|humus|clay; sand; gravel|It makes the soil fertile.
M|Forests|In a food chain, grass → deer → tiger, the deer is a|herbivore|carnivore; producer; decomposer|It eats plants.
M|Forests|Forests help prevent floods because they|absorb rainwater and slow its flow|make rain stop; push water to rivers faster; remove soil|Roots and leaf litter hold water.
M|Forests|Green plants in a forest are called producers because they|make food by photosynthesis|eat animals; decompose waste; produce smoke|All other organisms depend on them.
M|Forests|Van Mahotsav, a tree-planting festival, is celebrated in India in|July|December; March; October|It is held in the first week of July.
@ Physical and Chemical Changes
E|Changes|Melting of ice is a|physical change|chemical change; irreversible change; nuclear change|No new substance is formed.
M|Changes|Rusting of iron is a|chemical change|physical change; reversible change; change of state|Iron oxide, a new substance, forms.
M|Changes|Rust is|iron oxide|iron sulphate; copper oxide; zinc oxide|Iron reacts with oxygen and water.
M|Changes|Rusting needs both|oxygen and water (moisture)|nitrogen and water; oxygen and sand; carbon dioxide and light|Iron does not rust in dry air.
M|Changes|Large crystals of pure substances can be obtained from their solutions by|crystallisation|evaporation to dryness only; burning; rusting|Crystallisation gives pure crystals.
M|Changes|Burning of magnesium ribbon gives a|white ash of magnesium oxide|black powder of carbon; green gas; blue solution|It burns with a dazzling white flame.
M|Changes|Dissolving sugar in water is a|physical change|chemical change; nuclear change; biological change|The sugar can be got back by evaporation.
H|Changes|A cut apple turns brown because of a|chemical change|physical change; change of state; magnetic change|Substances in the apple react with oxygen.
@ Friction
E|Friction|The force that opposes motion between two surfaces in contact is|friction|gravity; magnetism; pressure|Friction acts opposite to motion.
M|Friction|Friction is caused by|irregularities on the two surfaces|magnetism; light; electricity|The bumps on the surfaces lock into each other.
M|Friction|Which of these increases friction?|Treads on tyres|Oil on hinges; Ball bearings; Polishing surfaces|Treads give a better grip on the road.
M|Friction|Lubricants such as oil and grease|reduce friction|increase friction; produce heat; stop motion|They form a thin layer between surfaces.
M|Friction|Gymnasts apply a coarse powder on their hands to|increase friction for a better grip|reduce friction; look clean; cool their hands|More friction, better grip.
M|Friction|A disadvantage of friction is that it|produces heat and wears out parts|lets us walk; helps us write; lets vehicles stop|Shoe soles and tyres wear out.
M|Friction|It is difficult to walk on a wet marble floor because|friction is reduced|friction increases; gravity increases; the floor becomes hot|The water layer makes the floor slippery.
M|Friction|Friction always produces|heat|light only; sound only; magnetism|Rubbing palms makes them warm.
H|Friction|Friction depends on|the nature of the surfaces and how hard they are pressed together|the colour of the surfaces; the time of day; the shape of the shadow|Rougher and more strongly pressed surfaces give more friction.
@ Heat
E|Heat|Temperature is measured with a|thermometer|barometer; hygrometer; speedometer|A clinical thermometer measures body temperature.
M|Heat|The range of a clinical thermometer is|35 °C to 42 °C|0 °C to 100 °C; −10 °C to 110 °C; 20 °C to 60 °C|It is made for body temperature.
M|Heat|The transfer of heat through a solid from the hotter end to the colder end is|conduction|convection; radiation; evaporation|Metals conduct heat well.
M|Heat|Heat travels in liquids and gases mainly by|convection|conduction; radiation; reflection|Warm fluid rises and cool fluid sinks.
M|Heat|Heat from the Sun reaches the Earth by|radiation|conduction; convection; evaporation|Radiation needs no medium.
M|Heat|A sea breeze blows during the day from|sea to land|land to sea; mountain to valley; north to south|Land heats faster; warm air over land rises.
M|Heat|Dark-coloured clothes are preferred in winter because they|absorb more heat|reflect more heat; are lighter; are cheaper|Dark surfaces absorb heat.
M|Heat|Woollen clothes keep us warm because wool|traps air, a poor conductor of heat|produces heat; absorbs cold; conducts heat well|Trapped air insulates.
M|Heat|Pan handles are made of plastic or wood because these are|poor conductors of heat|good conductors of heat; magnetic; shiny|They do not get hot quickly.
H|Heat|The normal human body temperature is|37 °C|98.6 °C; 100 °C; 27 °C|It is 98.6 °F, which is 37 °C.
@ Acids, Bases and Salts
E|Acids|Acids taste|sour|bitter; sweet; salty only|Lemon and vinegar are sour.
E|Bases|Bases taste|bitter and feel soapy|sour; sweet; salty|Baking soda is bitter.
M|Indicators|Blue litmus turns red in|an acid|a base; a neutral solution; distilled water|Acids turn blue litmus red.
M|Indicators|Red litmus turns blue in|a base|an acid; a neutral solution; sugar solution|Bases turn red litmus blue.
M|Indicators|Turmeric turns red in|a basic solution|an acidic solution; water; sugar solution|Turmeric is a natural indicator.
M|Indicators|China rose indicator turns green in|basic solutions|acidic solutions; water; salt solution|It turns acids dark pink (magenta).
M|Indicators|Phenolphthalein turns pink in a|base|acid; neutral solution; salt solution|It stays colourless in acids.
M|Neutralisation|The reaction between an acid and a base is called|neutralisation|fermentation; rusting; combustion|It gives salt and water.
M|Neutralisation|Antacids such as milk of magnesia are taken for indigestion because they|neutralise excess stomach acid|increase acid; kill bacteria; add sugar|They are mild bases.
M|Neutralisation|An ant sting is treated with baking soda because the sting contains|formic acid|citric acid; a base; salt|Baking soda neutralises the acid.
M|Acids|Vinegar contains|acetic acid|citric acid; lactic acid; formic acid|Acetic acid gives vinegar its sour taste.
M|Acids|Curd contains|lactic acid|acetic acid; oxalic acid; tartaric acid|Lactic acid forms when milk sets.
M|Acids|Lemons and oranges contain|citric acid|lactic acid; formic acid; acetic acid|Citrus fruits contain citric acid.
H|Acids|Tamarind contains|tartaric acid|citric acid; formic acid; lactic acid|Tartaric acid is found in tamarind and grapes.
M|Neutralisation|Factory waste is neutralised before it is released into water bodies because|acids and bases harm aquatic life|it makes water sweet; it saves money; it adds colour|Neutralised waste is less harmful.
M|Soil|Quick lime or slaked lime is added to soil when it is|too acidic|too basic; too sandy; too wet|The base neutralises the acid in the soil.
@ Metals and Non-metals
E|Metals|Metals that can be beaten into thin sheets are called|malleable|ductile; brittle; sonorous|Aluminium foil shows malleability.
M|Metals|Metals that can be drawn into wires are called|ductile|malleable; brittle; lustrous only|Copper is very ductile.
M|Metals|Metals produce a ringing sound when struck. They are|sonorous|brittle; ductile; dull|That is why bells are made of metal.
M|Metals|Which metal is a liquid at room temperature?|Mercury|Sodium; Iron; Aluminium|Mercury is used in thermometers.
M|Metals|Sodium is stored in kerosene because it|reacts vigorously with air and water|is very heavy; is a liquid; melts at room temperature|It can catch fire in air.
M|Non-metals|Which non-metal is stored in water?|Phosphorus|Sodium; Sulphur; Carbon|It catches fire in air.
M|Non-metals|Which non-metal is a liquid at room temperature?|Bromine|Mercury; Iodine; Sulphur|Bromine is a red-brown liquid.
M|Non-metals|Which non-metal conducts electricity?|Graphite|Sulphur; Phosphorus; Iodine|Graphite, a form of carbon, conducts electricity.
M|Non-metals|Oxides of non-metals are generally|acidic|basic; neutral always; metallic|Sulphur dioxide dissolves in water to form an acid.
M|Metals|Oxides of metals are generally|basic|acidic; neutral always; non-metallic|Magnesium oxide forms a base with water.
M|Reactions|When an iron nail is placed in copper sulphate solution, the solution turns|green|blue; colourless; red|Iron displaces copper to form iron sulphate.
H|Reactions|Zinc can displace copper from copper sulphate solution because zinc is|more reactive than copper|less reactive than copper; heavier than copper; a non-metal|A more reactive metal displaces a less reactive one.
M|Metals|The hardest natural substance, used in cutting glass, is|diamond|iron; graphite; gold|Diamond is a form of carbon.
M|Metals|Copper is used in electric wires because it is a|good conductor of electricity|poor conductor; non-metal; liquid|It is also ductile.
@ Coal and Petroleum
E|Resources|Coal, petroleum and natural gas are|exhaustible natural resources|inexhaustible resources; man-made resources; renewable resources|They will run out one day.
M|Coal|Coal was formed from|plants buried millions of years ago|animals of the sea only; volcanic lava; sand|Heat and pressure turned them into coal.
M|Coal|The slow process of conversion of dead vegetation into coal is called|carbonisation|fermentation; distillation; galvanisation|Coal is mainly carbon.
M|Coal|Coke, an almost pure form of carbon, is used in making|steel|plastic; glass; paper|Coke is used to extract many metals.
M|Coal|Coal tar is used to make|naphthalene balls|petrol; cement; fertiliser urea|Coal tar gives dyes, paints and naphthalene.
M|Petroleum|Petroleum is called 'black gold' because it is|very valuable and black in colour|made of gold; found near gold; used for jewellery|Many useful products come from it.
M|Petroleum|Separating petroleum into its fractions is called|refining|fermentation; filtration; evaporation|It is done in a refinery.
M|Petroleum|Which fuel is used in aeroplanes?|Aviation fuel|Coal; LPG; Paraffin wax|Aviation turbine fuel is a petroleum product.
M|Petroleum|Paraffin wax, obtained from petroleum, is used in making|candles and ointments|steel; glass; fertiliser|It is a petroleum product.
M|Natural gas|Compressed natural gas (CNG) is considered a cleaner fuel because it|causes less pollution|is a liquid; is solid; costs nothing|It burns more completely than petrol and diesel.
M|Conservation|PCRA (Petroleum Conservation Research Association) advises drivers to|switch off the engine at red lights|drive at very high speed; keep tyres under-inflated; carry extra load|This saves fuel.
H|Petroleum|Petroleum and natural gas were formed from|organisms that died in the sea long ago|trees buried on land; volcanic rocks; meteorites|They were buried under sand and clay.
@ Stars and the Solar System
E|Moon|The Moon shines because it|reflects sunlight|produces its own light; burns gas; has a lot of electricity|The Moon has no light of its own.
M|Moon|The day when the Moon is not visible is called|new moon day|full moon day; half moon day; leap day|The Moon's lit side faces away from us.
M|Moon|The Moon takes about how long to go once around the Earth?|27 days|1 day; 365 days; 7 days|The phases repeat about every 29½ days.
M|Moon|The first person to walk on the Moon was|Neil Armstrong|Yuri Gagarin; Rakesh Sharma; Kalpana Chawla|On 20 July 1969.
M|Stars|The nearest star to the Earth is|the Sun|Proxima Centauri; Pole Star; Sirius|Proxima Centauri is the nearest star after the Sun.
M|Stars|Distances of stars are measured in|light years|kilometres; metres; hours|A light year is the distance light travels in a year.
M|Stars|A group of stars forming a recognisable pattern is a|constellation|galaxy; planet; comet|Ursa Major (Saptarishi) is a constellation.
M|Stars|The Pole Star appears fixed in the sky because it is|above the Earth's axis of rotation|very close; the brightest star; a planet|It lies almost directly over the North Pole.
M|Stars|Stars appear to move from east to west because|the Earth rotates from west to east|stars move west; the Sun pushes them; the Moon pulls them|It is an apparent motion.
M|Solar system|The planet with the most moons known so far is|Saturn|Mercury; Venus; Mars|Saturn has more than 100 known moons.
M|Solar system|Which planets have no moons?|Mercury and Venus|Earth and Mars; Jupiter and Saturn; Uranus and Neptune|They have no natural satellites.
M|Solar system|The planet that rotates on its side (very tilted axis) is|Uranus|Mars; Venus; Mercury|Uranus is tilted almost 98°.
M|Solar system|The belt of small rocky bodies between Mars and Jupiter is the|asteroid belt|Milky Way; Kuiper belt only; ring of Saturn|Asteroids orbit the Sun in this belt.
M|Solar system|Shooting stars are actually|meteors burning in the atmosphere|falling stars; comets hitting the Sun; satellites|Friction with air makes them glow.
M|Solar system|A comet's tail always points|away from the Sun|towards the Sun; towards the Earth; downwards|Sunlight and solar wind push it away.
M|Satellites|India's first satellite was|Aryabhata|Chandrayaan-1; INSAT-1A; Bhaskara|It was launched in 1975.
M|Satellites|Artificial satellites are used for|weather forecasting and communication|growing crops; cooking; mining coal|They relay signals and photograph clouds.
H|Galaxy|Our galaxy is called the|Milky Way|Andromeda; Orion; Ursa Major|The solar system is part of the Milky Way.
H|Solar system|Halley's Comet appears about once every|76 years|7 years; 760 years; 1 year|It was last seen in 1986.
@ Pollution of Air and Water
E|Air pollution|Smoke from vehicles and factories causes|air pollution|soil formation; water purification; ozone formation in rain|Harmful gases and particles pollute air.
M|Air pollution|Which gas from vehicle exhaust is poisonous and colourless?|Carbon monoxide|Oxygen; Nitrogen; Water vapour|It reduces the oxygen-carrying capacity of blood.
M|Air pollution|Smog is a mixture of|smoke and fog|sand and water; snow and rain; oxygen and nitrogen|It causes breathing problems.
M|Air pollution|Unleaded petrol and CNG are promoted to|reduce air pollution|increase engine noise; save water; make roads smoother|They release fewer harmful substances.
M|Water pollution|The Ganga Action Plan was launched in 1985 to|reduce pollution in the Ganga|build dams on the Ganga; increase fishing; link rivers|It aimed to treat waste before it entered the river.
M|Water pollution|Water that is fit for drinking is called|potable water|hard water; salt water; distilled water only|Potable water is safe to drink.
M|Water pollution|A simple way to make water safe for drinking at home is to|boil it|freeze it; add sugar; colour it|Boiling kills most germs.
M|Water pollution|Chlorine tablets are added to water to|kill germs|add taste; add colour; make it hard|Chlorination disinfects water.
M|Water pollution|Excess fertilisers washed into ponds cause|rapid growth of algae, which uses up oxygen|more fish to grow; clearer water; more sand|Fish die for lack of oxygen.
H|Water pollution|Washing clothes and bathing animals in rivers|pollutes the river water|purifies the river water; increases fish; cools the water|Soap and dirt enter the river.
M|Air pollution|The Air Quality Index tells us|how clean or polluted the air is|how hot the air is; how fast the wind blows; how much it will rain|A higher index means more polluted air.
`;

const MORE = `
@ Heat
M|Heat|The SI unit of temperature is the|kelvin|degree Celsius; joule; calorie|0 °C is about 273 K.
M|Heat|A thermos flask keeps liquids hot because it|reduces heat loss by conduction, convection and radiation|produces heat; stores electricity; absorbs sunlight|It has a vacuum between double glass walls.
M|Heat|In a clinical thermometer, the kink near the bulb|stops the mercury from falling back on its own|makes it lighter; measures humidity; heats the mercury|The reading stays until the thermometer is shaken.
H|Heat|A laboratory thermometer usually reads from|−10 °C to 110 °C|35 °C to 42 °C; 0 °C to 50 °C; 100 °C to 200 °C|It is used for experiments, not body temperature.
@ Forests
M|Forests|Forests are home to many animals because they provide|food and shelter|only water; only sunlight; only sand|Animals find food and shelter in forests.
M|Forests|Cutting forests near rivers can cause|more floods and soil erosion|less soil erosion; more groundwater; cleaner rivers|Without roots, soil and water run off quickly.
M|Forests|Plants in a forest that grow below the canopy form the|understorey|crown; humus; topsoil|Shrubs and young trees make up the understorey.
@ Physical and Chemical Changes
M|Changes|Making curd from milk is a|chemical change|physical change; change of state; reversible change|New substances are formed by bacteria.
M|Changes|Cutting paper into pieces is a|physical change|chemical change; irreversible chemical reaction; combustion|No new substance is formed.
M|Changes|Copper sulphate solution is|blue|green; colourless; red|Copper sulphate crystals and solution are blue.
@ Electric Current and its Effects
M|Circuits|The device that converts chemical energy into electrical energy is a|cell|bulb; switch; fuse|Torch batteries are cells.
M|Circuits|ISI-marked electrical appliances should be used because they|meet safety standards|cost less; use more power; are heavier|ISI is the Bureau of Indian Standards mark.
M|Heating effect|The element of an electric heater glows red because of the|heating effect of current|magnetic effect of current; chemical effect; reflection|Current heats the coil.
@ Nutrition in Plants
M|Photosynthesis|Photosynthesis needs carbon dioxide, water, sunlight and|chlorophyll|oxygen; nitrogen; soil only|Chlorophyll captures light energy.
M|Photosynthesis|Water and minerals absorbed by roots reach the leaves through|vessels (xylem)|stomata; phloem only; flowers|Xylem carries water upward.
M|Modes of nutrition|Plants such as the Venus flytrap that trap insects are|insectivorous plants|parasitic plants; saprotrophs; algae|They get nitrogen from insects.
@ Transportation
M|Circulation|The heart beats about how many times a minute in a resting adult?|72|20; 150; 200|The normal pulse rate is about 72 beats per minute.
M|Circulation|The largest artery in the body is the|aorta|vena cava; capillary; pulmonary vein|It carries blood from the heart to the body.
M|Plants|Transpiration takes place mainly through|stomata in the leaves|roots; flowers; bark only|Water vapour escapes through the stomata.
@ Cell
M|Cell|Red blood cells in human beings do not have a|nucleus|cell membrane; cytoplasm; haemoglobin|Mature RBCs lose their nucleus.
M|Cell|The cells that carry messages in the body are|nerve cells|muscle cells; blood cells; bone cells|They are also called neurons.
M|Cell|Amoeba changes its shape with the help of|pseudopodia (false feet)|cilia; flagella; legs|Pseudopodia help it move and catch food.
@ Microorganisms
M|Microorganisms|Microorganisms that live in the root nodules of legumes and fix nitrogen are|Rhizobium bacteria|yeast; Plasmodium; amoeba|They enrich the soil.
M|Microorganisms|Typhoid is caused by|a bacterium|a virus; a fungus; a protozoan|It spreads through contaminated food and water.
M|Microorganisms|Rust of wheat is a plant disease caused by a|fungus|virus; bacterium; insect|Fungi also cause many other plant diseases.
@ Combustion and Flame
M|Fuels|LPG stands for|Liquefied Petroleum Gas|Liquid Pressure Gas; Light Petrol Gas; Low Pollution Gas|It is used as a cooking fuel.
M|Combustion|Wet wood is difficult to burn because|water raises the heat needed to reach ignition temperature|wet wood has no fuel; water burns; oxygen is absent|Heat is first used up to evaporate the water.
M|Fuels|Cow-dung cakes cause|smoke and air pollution|no pollution; more oxygen; clean air|Their incomplete burning gives smoke.
@ Force and Pressure
M|Force|The force that pulls objects towards the Earth is|gravity|friction; magnetism; muscular force|It gives objects their weight.
M|Pressure|Camels can walk easily on sand because their broad feet|reduce the pressure on the sand|increase pressure on the sand; make them lighter; grip like nails|A larger area means less pressure.
M|Pressure|A drinking straw works because of|atmospheric pressure|gravity alone; friction; magnetism|Sucking lowers the pressure inside the straw.
@ Crop Production
M|Crop seasons|Crops grown between the rabi and kharif seasons, like watermelon, are called|zaid crops|cash crops only; plantation crops; winter crops|They grow in the short summer season.
M|Agricultural practices|Cattle dung, plant waste and kitchen waste decomposed in a pit give|compost|urea; pesticide; weedicide|Composting makes organic manure.
@ Reproduction in Plants/Animals/Organisms
M|Animal reproduction|Silkworms, mosquitoes and butterflies are|oviparous|viviparous; mammals; fish|They lay eggs.
M|Plant reproduction|Seeds of coconut are dispersed mainly by|water|wind; explosion; birds only|Coconuts float on water.
@ Metals and Non-metals
M|Metals|The metal used for galvanising iron is|zinc|copper; lead; silver|A zinc coating prevents rusting.
M|Non-metals|Diamond and graphite are both forms of|carbon|silicon; sulphur; iron|They differ in arrangement of atoms.
@ Sound and Light
M|Sound|A repeated sound heard after reflection from a distant surface is an|echo|vibration; amplitude; pitch|Echoes are heard in empty halls and valleys.
M|Light|Objects that give out their own light are|luminous|non-luminous; opaque; transparent|The Sun and a burning candle are luminous.
@ Crop Production
M|Agricultural practices|The first step before growing a crop is|preparation of the soil|harvesting; storage; threshing|Soil is ploughed, levelled and manured first.
M|Agricultural practices|A wooden or iron plank used to level the ploughed field is a|leveller|sickle; hoe; combine|Levelling stops topsoil being blown or washed away.
H|Agricultural practices|A combine is a machine that|harvests and threshes in one go|only sows seeds; only sprays water; only stores grain|It cuts the crop and separates the grain.
M|Manure and fertilisers|Leaving a field uncultivated for a season to let it regain fertility is called|fallowing|weeding; threshing; irrigation|Fallow land recovers nutrients.
M|Manure and fertilisers|Excessive use of fertilisers can|reduce soil fertility and pollute water|always improve soil; make soil more organic; remove weeds|Chemicals build up in soil and wash into ponds.
@ Nutrition in Plants
M|Photosynthesis|Plants store the food they make in the form of|starch|protein only; fat only; vitamins|Glucose is converted into starch.
M|Modes of nutrition|Human beings depend on plants for food. So humans are|heterotrophs|autotrophs; producers; saprotrophs|Heterotrophs cannot make their own food.
M|Photosynthesis|Desert plants such as cactus carry out photosynthesis in their|green stems|roots; spines; flowers|Their leaves are reduced to spines.
M|Modes of nutrition|Mushrooms obtain food by|absorbing nutrients from dead and decaying matter|photosynthesis; eating insects; sucking blood|They are saprotrophic fungi.
@ Global Warming
M|Greenhouse effect|The rise in the average temperature of the Earth is called|global warming|acid rain; ozone hole; eutrophication|It is caused by excess greenhouse gases.
M|Effects|Global warming can lead to|flooding of low-lying coastal areas|more polar ice; lower sea level; cooler summers|Rising seas flood coasts.
H|Ozone|The ozone layer protects us from|ultraviolet radiation of the Sun|infrared heat only; radio waves; earthquakes|Ozone absorbs harmful UV rays.
M|Solutions|Using public transport instead of private cars helps reduce global warming because it|lowers fuel burning per person|increases traffic; uses more petrol; releases more smoke|Less fuel burnt, less carbon dioxide.
@ Puberty
M|Puberty|Development of a beard and moustache in boys is a|secondary sexual character|primary character; disease; sign of old age|Such changes appear at puberty.
M|Puberty|During puberty, the voice of boys becomes|deeper (hoarse)|shriller; softer; higher in pitch always|The larynx grows and vocal cords thicken.
M|Puberty|Testes in males produce|sperms and testosterone|eggs and oestrogen; insulin; thyroxine|They are the male reproductive organs.
M|Puberty|Ovaries in females produce|eggs (ova) and oestrogen|sperms; insulin; adrenaline|They are the female reproductive organs.
@ Adolescence
M|Adolescence|Teenagers should get regular physical exercise because it|keeps the body fit and healthy|stops growth; causes acne; weakens bones|Exercise builds strength and fitness.
M|Adolescence|A myth common in adolescence is|that a mother is responsible for the sex of the baby|that a balanced diet is healthy; that exercise is good; that sleep is needed|The father's chromosome decides it.
H|Adolescence|The sex chromosomes of a human female are|XX|XY; YY; XO|A male has XY.
@ Natural Phenomena
M|Static electricity|A charged balloon sticks to a wall because of|electrostatic attraction|magnetism; gravity; friction only|The charged balloon attracts charges in the wall.
M|Lightning|Thunder is heard after lightning is seen because|light travels faster than sound|sound travels faster than light; thunder happens later; clouds stop light|Light is about a million times faster than sound.
M|Lightning|During lightning, it is safe to stay in|a closed car or bus with windows shut|an open field; under an isolated tree; a swimming pool|A metal vehicle protects people inside.
M|Earthquakes|The point on the surface directly above the source of an earthquake is the|epicentre|focus; crater; fault|Damage is often greatest at the epicentre.
H|Earthquakes|The strength of an earthquake is expressed on the|Richter scale|Celsius scale; Beaufort scale; Mohs scale|A magnitude 7 quake is very destructive.
@ Endocrine Glands and Hormones
M|Glands|Exocrine glands such as salivary glands differ from endocrine glands because they|release their secretions through ducts|have no secretions; secrete into blood directly; are only in the brain|Endocrine glands are ductless.
M|Hormones|An enlarged thyroid gland, seen as a swelling in the neck, is called|goitre|diabetes; dwarfism; anaemia|It is often due to lack of iodine.
M|Glands|The thyroid gland is located in the|neck|abdomen; brain; chest only|It lies in front of the windpipe.
H|Hormones|The hormone that helps an athlete run faster during a race by increasing heartbeat is|adrenaline|insulin; thyroxine; oestrogen|It is released by the adrenal glands.
@ Combustion and Flame
M|Combustion|When we blow out a candle, the flame goes out because|the vapour is moved away and cooled below ignition temperature|oxygen increases; wax becomes heavier; the wick melts|Blowing cools the burning vapour.
M|Fire control|A fire extinguisher works mainly by|cutting off the supply of air and lowering temperature|adding fuel; increasing oxygen; increasing heat|Removing one of the three needs of fire puts it out.
M|Fuels|Incomplete burning of fuel in a closed room can produce poisonous|carbon monoxide|oxygen; nitrogen; water vapour|It can kill people sleeping in the room.
M|Flame|The innermost zone of a candle flame is|dark and contains unburnt wax vapour|the hottest zone; blue; fully burnt gas|It is the least hot zone.
H|Fuels|Burning of coal and diesel releases sulphur dioxide, which causes|acid rain|ozone formation; more oxygen; snowfall|It dissolves in rain to form acid.
@ Reproduction in Plants/Animals/Organisms
M|Animal reproduction|The zygote divides repeatedly to form an|embryo|egg; sperm; ovary|The embryo develops into a baby.
M|Animal reproduction|The stage of an embryo in which all body parts can be identified is a|foetus|zygote; gamete; larva|The foetus keeps growing in the uterus.
M|Animal reproduction|The cell formed by fusion of a sperm and an egg is a|zygote|gamete; embryo; foetus|It is the first cell of the new individual.
M|Plant reproduction|Rose and sugarcane are usually grown from|stem cuttings|seeds only; spores; leaves|A cut piece of stem forms roots.
M|Plant reproduction|The male part of a flower is the|stamen|pistil; sepal; petal|The stamen has an anther with pollen.
M|Plant reproduction|The female part of a flower is the|pistil|stamen; anther; filament|It has a stigma, style and ovary.
H|Plant reproduction|Spirogyra, an alga, reproduces asexually by|fragmentation|budding; spores only; seeds|It breaks into pieces that grow into new plants.
@ Conservation of Plants and Animals
M|Conservation|Flora means|the plants of an area|the animals of an area; the soil of an area; the rocks of an area|Fauna means the animals.
M|Conservation|Fauna means|the animals of an area|the plants of an area; the rivers of an area; the weather|Flora means the plants.
M|Conservation|Deforestation can lead to|soil erosion and less rainfall|more rainfall; more wildlife; fertile soil|Without trees, soil washes away.
M|Conservation|Turning fertile land into desert is called|desertification|afforestation; reforestation; irrigation|It follows overgrazing and deforestation.
H|Conservation|Species whose numbers are so low that they may soon become extinct are called|endangered|endemic; exotic; extinct|The Bengal tiger is endangered.
@ Cell
M|Cell|The outer covering of an animal cell is the|cell membrane|cell wall; nucleus; vacuole|It controls what enters and leaves the cell.
M|Cell|Green plastids in plant cells that carry out photosynthesis are|chloroplasts|chromosomes; vacuoles; ribosomes only|They contain chlorophyll.
M|Cell|A group of similar cells performing a particular function forms a|tissue|organ system; organism; cell wall|Muscle tissue is an example.
M|Cell|Cells are usually seen with a|microscope|telescope; periscope; barometer|Most cells are too small to see with the naked eye.
@ Transportation
M|Circulation|The liquid part of blood is|plasma|platelets; haemoglobin; lymph|Plasma carries dissolved food and waste.
M|Circulation|The pulse we feel at the wrist is caused by|blood flowing in the arteries|air in the lungs; food in the stomach; nerves|Each heartbeat sends blood through the arteries.
M|Circulation|The smallest blood vessels, which link arteries and veins, are|capillaries|aortas; valves; ventricles|They have very thin walls.
M|Excretion|Human urine is about 95% water and contains waste called|urea|glucose; starch; protein|Urea is made in the liver and removed by the kidneys.
@ Electroplating
M|Electroplating|The metal plate on which a metal is deposited in electroplating is connected to the|negative terminal|positive terminal; earth wire; switch|Metal ions are attracted to the negative electrode.
M|Electroplating|Electroplating is an example of the|chemical effect of electric current|heating effect of current; magnetic effect of current; light effect|Current causes a chemical change.
@ Electric Current and its Effects
M|Heating effect|An electric iron and a room heater work on the|heating effect of current|magnetic effect of current; chemical effect; lighting effect only|A heating element gets hot.
M|Circuits|Substances that allow current to pass through them are|conductors|insulators; magnets; prisms|Metals are good conductors.
M|Circuits|Rubber and plastic are used to cover electric wires because they are|insulators|conductors; magnets; metals|They do not let current pass through.
M|Magnetic effect|An electromagnet is used in a crane to|lift heavy iron scrap|cook food; light a room; cool a room|It can be switched on and off.
@ Chemical Effects of Current
M|Chemical effects|Taking out a metal from a solution of its salt using electricity is part of|electrolysis|evaporation; distillation; filtration|Electrolysis is a chemical effect of current.
M|Conductors|Lemon juice conducts electricity because it|contains acid|is yellow; is sour only; is sticky|Acids, bases and salts in water conduct.
@ Forests
M|Forests|Forests provide|wood, fruits, gum and medicines|petrol and diesel; coal directly; plastic|Forests give many products.
M|Forests|Decomposers in a forest return|nutrients to the soil|carbon to the sky only; water to clouds; light to plants|They break down dead matter.
M|Forests|The many layers of plants in a forest, from tall trees to herbs, are called|storeys|canopies only; humus; roots|The layered pattern is understorey and canopy.
@ Physical and Chemical Changes
M|Changes|Galvanisation, coating iron with zinc, is done to|prevent rusting|make it heavier; make it magnetic; change its colour to blue|Zinc protects iron from air and moisture.
M|Changes|Formation of clouds from water vapour is a|physical change|chemical change; nuclear change; biological change|Only the state of water changes.
M|Changes|Digestion of food is a|chemical change|physical change; change of shape only; reversible change|Food is broken into new substances.
M|Changes|Baking soda and vinegar mixed together give bubbles of|carbon dioxide|oxygen; hydrogen; nitrogen|It is a chemical change.
@ Friction
M|Friction|A brake pad slows a moving bicycle by using|friction|magnetism; buoyancy; gravity only|Friction between pad and rim stops the wheel.
M|Friction|Writing with chalk on a blackboard is possible because of|friction|magnetism; gravity; pressure only|Friction rubs chalk particles off on the board.
M|Friction|Wheels are used on suitcases because rolling friction is|less than sliding friction|more than sliding friction; equal to static friction; zero|Rolling is easier than dragging.
@ Heat
M|Heat|The temperature at which ice melts is|0 °C|100 °C; 37 °C; −10 °C|Water boils at 100 °C at sea level.
M|Heat|A land breeze blows at night from|land to sea|sea to land; east to west; valley to hill|Land cools faster than water at night.
M|Heat|Materials that do not allow heat to pass through them easily are called|insulators|conductors; metals; radiators|Wood and plastic are insulators of heat.
M|Heat|People in hot places prefer light-coloured clothes because they|reflect most of the heat|absorb more heat; are heavier; trap warm air|Light colours absorb less heat.
@ Acids, Bases and Salts
M|Bases|Soap, lime water and baking soda are|bases|acids; neutral salts; metals|They turn red litmus blue.
M|Bases|Milk of magnesia contains|magnesium hydroxide|sodium chloride; acetic acid; citric acid|It is a base used as an antacid.
M|Salts|Common salt is chemically|sodium chloride|sodium bicarbonate; calcium carbonate; potassium nitrate|It is formed by neutralisation of hydrochloric acid and sodium hydroxide.
H|Acids|Our stomach contains which acid that helps digestion?|Hydrochloric acid|Sulphuric acid; Nitric acid; Formic acid|It also kills germs in food.
@ Metals and Non-metals
M|Metals|Gold and platinum are used to make jewellery because they|are lustrous and do not corrode|are cheap and soft; are non-metals; are liquid|They keep their shine for years.
M|Non-metals|Oxygen, nitrogen and carbon are|non-metals|metals; metalloids only; alloys|They are poor conductors of heat and electricity.
M|Metals|Aluminium foil is used to wrap food because aluminium is|malleable|brittle; sonorous only; a liquid|It can be beaten into thin sheets.
M|Non-metals|Chlorine, a non-metal, is used for|purifying water|making jewellery; electric wires; cooking pots|It kills germs.
@ Coal and Petroleum
M|Coal|Coal gas, obtained while making coke, is used as a|fuel|fertiliser; medicine; building material|It was once used for street lighting.
M|Petroleum|In India, petroleum is found in|Assam, Gujarat and Mumbai High|Madhya Pradesh only; Kerala and Goa only; Punjab only|Mumbai High is an offshore oil field.
M|Resources|Air, water and sunlight are|inexhaustible natural resources|exhaustible resources; fossil fuels; man-made resources|They will not run out by human use.
@ Microorganisms
M|Microorganisms|Viruses reproduce only|inside the cells of a host|in soil; in air; on their own|They are on the border of living and non-living.
M|Diseases|Microorganisms that cause disease are called|pathogens|decomposers; producers; antibiotics|Pathogens enter through air, water and food.
M|Diseases|A vaccine works by|helping the body make antibodies against a disease|killing all bacteria in the body; replacing blood; adding vitamins|It trains the immune system.
M|Diseases|Smallpox vaccine was discovered by|Edward Jenner|Louis Pasteur; Alexander Fleming; Robert Koch|In 1796.
M|Diseases|Houseflies spread diseases such as cholera by|carrying germs from garbage to food|biting people; laying eggs in blood; spreading pollen|Flies sit on garbage and then on food.
H|Microorganisms|Penicillin was discovered by Alexander Fleming in|1928|1857; 1796; 1975|It was found from a mould.
@ Motion and Time
M|Time|The basic unit of time is the|second|minute; hour; day|Bigger units are minutes and hours.
M|Motion|The motion of the Earth around the Sun is an example of|periodic motion|random motion; straight-line motion only; non-periodic motion|It repeats every year.
@ Types of Friction
M|Types of friction|Static friction is|slightly greater than sliding friction|smaller than rolling friction; zero; equal to drag|It takes more force to start moving an object than to keep it moving.
M|Types of friction|Boats are shaped with pointed fronts to|reduce drag from water|increase drag; float less; stay still|A streamlined shape cuts fluid friction.
`;

/** Rows parsed into chapters. */
function parse(text) {
  let chapter = null;
  const out = [];
  for (const line of text.split('\n').map((l) => l.trim()).filter(Boolean)) {
    if (line.startsWith('@ ')) { chapter = line.slice(2).trim(); continue; }
    const f = line.split('|').map((x) => x.trim());
    if (f.length !== 6) throw new Error(`science row needs 6 fields: ${line}`);
    out.push({ chapter, f });
  }
  return out;
}

const D = { E, M, H };

/** Numeric questions: pressure, speed, frequency, plane mirror. Wrong options are common slips. */
function numeric(r) {
  const out = [];
  const pick = (a) => a[Math.floor(r() * a.length)];
  const seen = new Set();
  const push = (chapter, topic, d, prompt, correct, wrong, why) => {
    if (seen.has(prompt)) return;
    seen.add(prompt);
    const w = [...new Set(wrong.map(String))].filter((x) => x !== String(correct)).slice(0, 3);
    if (w.length < 3) return;
    out.push({ ...q(r, { d, prompt, correct, wrong: w, why }), chapter, topic });
  };
  for (let i = 0; i < 18; i++) {
    const f = pick([20, 40, 50, 60, 80, 100, 120, 150, 200, 240, 300, 500]);
    const a = pick([2, 4, 5, 10, 20, 25]);
    if (f % a) continue;
    push('Force and Pressure', 'Pressure', M, `A force of ${f} N acts on an area of ${a} m². What is the pressure?`, `${f / a} Pa`,
      [`${f * a} Pa`, `${f + a} Pa`, `${f - a} Pa`, `${f / a / 2} Pa`], `Pressure = force ÷ area = ${f} ÷ ${a} = ${f / a} Pa.`);
  }
  for (let i = 0; i < 18; i++) {
    const v = pick([5, 10, 12, 15, 18, 20, 25, 30, 40, 45, 50, 60, 72, 80]);
    const t = pick([2, 3, 4, 5, 6, 8, 10]);
    const kind = i % 3;
    if (kind === 0) push('Motion and Time', 'Speed', M, `A car covers ${v * t} km in ${t} hours. What is its speed?`, `${v} km/h`,
      [`${v * t * t} km/h`, `${v + t} km/h`, `${v * 2} km/h`, `${v - 1} km/h`], `Speed = distance ÷ time = ${v * t} ÷ ${t} = ${v} km/h.`);
    if (kind === 1) push('Motion and Time', 'Speed', M, `A cyclist moves at ${v} m/s for ${t * 10} seconds. How far does the cyclist go?`, `${v * t * 10} m`,
      [`${v + t * 10} m`, `${v * t} m`, `${(v * t * 10) / 2} m`, `${v * t * 100} m`], `Distance = speed × time = ${v} × ${t * 10} = ${v * t * 10} m.`);
    if (kind === 2) push('Motion and Time', 'Speed', H, `A train moving at ${v} km/h covers how much distance in ${t * 15} minutes?`, `${(v * t * 15) / 60} km`,
      [`${v * t * 15} km`, `${(v * t * 15) / 30} km`, `${(v * t) / 60} km`, `${v + t * 15} km`], `${t * 15} minutes = ${(t * 15) / 60} h; distance = ${v} × ${(t * 15) / 60} = ${(v * t * 15) / 60} km.`);
  }
  for (let i = 0; i < 14; i++) {
    const n = pick([20, 40, 50, 60, 100, 120, 200, 250, 300, 500, 600, 1000]);
    const s = pick([1, 2, 4, 5, 10]);
    if (n % s) continue;
    if (i % 2) push('Sound and Light', 'Sound', M, `An object makes ${n} oscillations in ${s} seconds. What is its frequency?`, `${n / s} Hz`,
      [`${n * s} Hz`, `${n + s} Hz`, `${s / n} Hz`, `${n} Hz`], `Frequency = oscillations ÷ time = ${n} ÷ ${s} = ${n / s} Hz.`);
    else push('Sound and Light', 'Sound', H, `The frequency of a sound is ${n / s} Hz. What is its time period?`, `1/${n / s} s`,
      [`${n / s} s`, `${(n / s) * 2} s`, `1/${(n / s) * 2} s`, `${n} s`], `Time period = 1 ÷ frequency = 1/${n / s} s.`);
  }
  for (let i = 0; i < 12; i++) {
    const dcm = pick([10, 15, 20, 25, 30, 40, 50, 60, 75, 80, 100, 120]);
    if (i % 2) push('Reflection and Dispersion of Light', 'Plane mirror', M, `An object is ${dcm} cm in front of a plane mirror. How far is its image from the object?`, `${dcm * 2} cm`,
      [`${dcm} cm`, `${dcm / 2} cm`, `${dcm * 3} cm`, `${dcm + 10} cm`], `The image is ${dcm} cm behind the mirror, so it is ${dcm} + ${dcm} = ${dcm * 2} cm from the object.`);
    else {
      const ang = pick([20, 25, 30, 35, 40, 45, 50, 55, 60, 70]);
      push('Reflection and Dispersion of Light', 'Laws of reflection', M, `A ray of light makes an angle of ${ang}° with the normal to a plane mirror. What is the angle of reflection?`, `${ang}°`,
        [`${90 - ang}°`, `${2 * ang}°`, `${180 - ang}°`, `${ang / 2}°`], `The angle of reflection equals the angle of incidence, ${ang}°.`);
    }
  }
  for (const n of [3, 4, 5, 8, 9, 10, 12]) {
    const ang = 360 / n;
    push('Reflection and Dispersion of Light', 'Multiple reflection', H, `How many images are formed by two plane mirrors placed at ${ang}° to each other?`, `${n - 1}`,
      [`${n}`, `${n + 1}`, `${n - 2}`, `${2 * n}`], `Number of images = (360 ÷ ${ang}) − 1 = ${n - 1}.`);
  }
  return out;
}

export function scienceVIII(r0) {
  const r = r0 ?? rng(808);
  const out = parse(ROWS + MORE).map(({ chapter, f: [d, topic, prompt, c, w, why] }) =>
    ({ ...q(r, { d: D[d] ?? M, prompt, correct: c, wrong: wrongs(w), why, fact: null }), chapter, topic }));
  return [...out, ...numeric(r)];
}
