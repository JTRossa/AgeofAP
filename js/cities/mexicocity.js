// Level 4 · City 2: Mexico City, New Spain, 1550 CE
// AP World History: Modern, Topic 4.3 The Columbian Exchange and Topic 4.4 Maritime Empires Established (Spanish conquest)
// Structure: opening film → 2 big puzzles (Chinampas, Paint the Codex) + 2 game shows, plus the hunt for five things that crossed the ocean.
import { buildMexicoCity } from './mexicocity-world.js';
import { chinampas, paintCodex } from '../puzzles18.js';
import { quizShow } from '../quizshow.js';

export const buildWorld = buildMexicoCity;
export const MUSIC = { intro: 'audio/music/mexicocity-intro.mp3', walk: 'audio/music/mexicocity-walk.mp3' };
export const VOICES = { tomasa: 400, host: 320, martin: 260, viceroy: 180, sahagun: 220, garrido: 170, alonso: 240, ana: 480 };
export const LOWER = ['columbian', 'smallpox', 'encomienda', 'chinampa', 'viceroy'];
export const NEXT = null;
export const START_HINT = 'The <b>!</b> marks your mission. Tomasa, a farmer, is at the canoe landing on the lake, west of the plaza.';
export const GAMES = { chin: p => chinampas(p), codex: p => paintCodex(p), quiz1: () => quizShow(QUIZ1), final: () => quizShow(QUIZ_FINAL) };
export const GAME_NAMES = { chin: 'Chinampas', codex: 'Paint the Codex', quiz1: 'Time Trivia: Mexico City Round 1', final: 'Time Trivia: Mexico City Grand Final' };

export const WARDROBE = [
  { id: 'nahua', name: 'Nahua farmer', note: 'A white cotton tilmatli cloak knotted at the shoulder, and sandals. Most people in the city were still Nahua, and spoke Nahuatl.', boy: { shirt: 0xf2ede0, pants: 0xf2ede0, belt: 0xa8281c, hat: 'none' }, girl: { shirt: 0xf2ede0, pants: 0x2e6fb5, robe: true, belt: 0xa8281c, hat: 'none', hair: 'braids' } },
  { id: 'conquistador', name: 'Spanish settler', note: 'A doublet, a steel morion helmet and a sword. Settlers wanted land, Indigenous labor and gold.', boy: { shirt: 0x5a3a22, pants: 0x1b1b1b, belt: 0xd4a017, hat: 'tall', hatColor: 0x9aa0a8 }, girl: { shirt: 0x1b1b1b, pants: 0x1b1b1b, robe: true, belt: 0xd4a017, hat: 'headwrap', hatColor: 0x1b1b1b } },
  { id: 'friar', name: 'Franciscan friar', note: 'A rough brown habit with a rope belt. Friars came to convert Indigenous people, and some also studied and recorded their cultures.', boy: { shirt: 0x6b4423, pants: 0x6b4423, robe: true, belt: 0xe8dcc0, hat: 'none' }, girl: { shirt: 0x6b4423, pants: 0x6b4423, robe: true, belt: 0xe8dcc0, hat: 'headwrap', hatColor: 0x1b1b1b } },
];

export const LEVEL = {
  id: 'L4-mexicocity',
  title: 'Level 4 · Transoceanic Connections',
  place: 'Mexico City, New Spain · 1550 CE',
  currency: { name: 'reales', label: 'Silver reales', glyph: 'Ʀ', note: 'Minted in Mexico City since 1536. Eight reales make one peso', rate: 30 },
  start: { x: 0, z: 19 },
  artifactsTotal: 5,
  cityName: 'Mexico City',
};

export const GLOSSARY = {
  'columbian': { term: 'Columbian Exchange', def: 'The transfer of plants, animals, diseases and people between the Americas and Afro-Eurasia after 1492.', vi: 'Trao đổi Columbus' },
  'smallpox': { term: 'Smallpox', def: 'A deadly disease from the Old World. Indigenous Americans had no immunity, and epidemics killed a huge share of them, the biggest cause of population collapse.', vi: 'bệnh đậu mùa' },
  'encomienda': { term: 'Encomienda', def: 'A Spanish grant giving a settler the right to Indigenous people\'s labor and tribute, in return for "protecting" them and teaching Christianity. In practice it was often brutal forced labor.', vi: 'chế độ encomienda' },
  'chinampa': { term: 'Chinampa', def: 'A raised garden built in a shallow lake from mud and reeds. Chinampas fed Tenochtitlan.', vi: 'vườn nổi chinampa' },
  'viceroy': { term: 'Viceroy', def: 'The king\'s representative who governed a large colony. New Spain was ruled by a viceroy in Mexico City.', vi: 'phó vương' },
  'mexica': { term: 'Mexica (Aztecs)', def: 'The people who built Tenochtitlan and ruled a tribute empire in central Mexico until 1521.', vi: 'người Mexica (Aztec)' },
  'tenochtitlan': { term: 'Tenochtitlan', def: 'The Mexica capital, built on islands in Lake Texcoco. Mexico City was built on its ruins.', vi: 'Tenochtitlan' },
  'conquistador': { term: 'Conquistador', def: 'A Spanish soldier and adventurer who conquered lands in the Americas, like Hernán Cortés and Francisco Pizarro.', vi: 'người chinh phục (conquistador)' },
  'mestizo': { term: 'Mestizo', def: 'A person of mixed Spanish and Indigenous American ancestry. Spanish colonies ranked people in a racial hierarchy (the casta system).', vi: 'người lai (mestizo)' },
  'syncretism': { term: 'Syncretism', def: 'Blending of beliefs and practices from different cultures, for example Christian saints\' days mixed with older Indigenous festivals.', vi: 'hỗn dung tín ngưỡng' },
  'newlaws': { term: 'New Laws of 1542', def: 'Spanish laws that banned enslaving Indigenous people and tried to phase out encomiendas. Settlers fought them, and they were only partly enforced.', vi: 'Luật Mới năm 1542' },
};

export const CAST = {
  tomasa: { name: 'Tomasa', title: 'Chinampa farmer from Xochimilco', look: { shirt: 0xf2ede0, pants: 0x2e6fb5, robe: true, hat: 'none', face: 'smile', hair: 'braids', skin: 0x9a6a44, belt: 0xa8281c }, pos: [-19, -3.4], face: Math.PI / 2, marker: '!' },
  host: { name: 'Tochtli', title: 'Market crier, and game show host', look: { shirt: 0xd4a017, pants: 0xf2ede0, hat: 'none', face: 'grin', skin: 0x9a6a44, belt: 0x2f8a4a }, pos: [0, -6], face: 0, marker: null },
  martin: { name: 'Martín', title: 'Tlacuilo: a Nahua painter-scribe', look: { shirt: 0xf2ede0, pants: 0xf2ede0, robe: true, hat: 'none', face: 'smile', skin: 0x9a6a44, belt: 0x2f8a4a }, pos: [-1.4, -13.4], face: 0, marker: null },
  viceroy: { name: 'Viceroy Mendoza', title: 'Antonio de Mendoza, first Viceroy of New Spain', look: { shirt: 0x1b1b1b, pants: 0x1b1b1b, hat: 'cap', hatColor: 0x1b1b1b, face: 'beard', belt: 0xd4a017 }, pos: [16.6, 2], face: -Math.PI / 2, marker: null },
  sahagun: { name: 'Fray Bernardino', title: 'Bernardino de Sahagún, Franciscan scholar', look: { shirt: 0x6b4423, pants: 0x6b4423, robe: true, hat: 'none', face: 'beard', belt: 0xe8dcc0, hair: 'bald' }, pos: [8.4, -7.6], face: 0, marker: null },
  garrido: { name: 'Juan Garrido', title: 'African conquistador and farmer', look: { shirt: 0x8a5a2a, pants: 0x3a2a1a, hat: 'cap', hatColor: 0x3a2a1a, face: 'smile', skin: 0x4a2e1c, belt: 0x6b4423 }, pos: [20.2, 23.6], face: -Math.PI / 2, marker: null },
  alonso: { name: 'Don Alonso', title: 'Encomendero, holder of an encomienda', look: { shirt: 0x7a2a3a, pants: 0x1b1b1b, hat: 'cap', hatColor: 0x7a2a3a, face: 'stern', belt: 0xd4a017 }, pos: [12, 10], face: Math.PI, marker: null },
  ana: { name: 'Ana', title: 'Curious mestiza kid', look: { shirt: 0xa8281c, pants: 0xa8281c, robe: true, hat: 'none', face: 'grin', hair: 'braids', skin: 0xb07a50 }, pos: [2, 21], face: 0, marker: '?' },
};

export const OBJECTIVE_START = 'Find Tomasa, the farmer, at the canoe landing on the lake, west of the plaza.';

export const CINEMATIC = [
  { type: 'image', audio: 'audio/l4b/cine1.mp3', dur: 10.9, text: 'Mexico City, 1550. Thirty years ago this was Tenochtitlan, the island capital of the Mexica, one of the biggest cities on Earth.',
    imgs: [{ file: 'Map of Tenochtitlan, 1524.jpg', kb: 'zoomIn', contain: true, bg: '#e9dfc4', credit: 'Map of Tenochtitlan, printed in Nuremberg in 1524 with the letters of Hernán Cortés. Public domain.' }] },
  { type: 'image', audio: 'audio/l4b/cine2.mp3', dur: 11.8, text: 'In 1521, Hernán Cortés, a few hundred Spaniards and tens of thousands of Indigenous allies who hated Mexica rule besieged the city and destroyed it.',
    imgs: [{ file: 'Codex Mendoza folio 2r.jpg', kb: 'panDown', contain: true, bg: '#e9dfc4', credit: 'The founding of Tenochtitlan, Codex Mendoza, painted in Mexico City about 1541. Bodleian Library. Public domain.' }] },
  { type: 'image', audio: 'audio/l4b/cine3.mp3', dur: 11.3, text: 'Their deadliest weapon was one nobody understood. Smallpox, brought from Europe, killed perhaps half the people of central Mexico. More epidemics followed.',
    imgs: [{ file: 'FlorentineCodex BK12 F54 smallpox.jpg', kb: 'zoomIn', contain: true, bg: '#e9dfc4', credit: 'Nahuas sick with smallpox, Florentine Codex, Book 12, compiled by Bernardino de Sahagún. Public domain.' }] },
  { type: 'image', audio: 'audio/l4b/cine4.mp3', dur: 13.8, text: 'Now Spanish churches rise on the old temples. Horses, cattle and wheat arrive from Europe. Maize, chocolate and silver leave for the world. This is the Columbian Exchange.',
    imgs: [{ file: 'Map of Tenochtitlan, 1524.jpg', kb: 'panRight', contain: true, bg: '#e9dfc4', credit: 'Map of Tenochtitlan, Nuremberg, 1524. Public domain.' }] },
  { type: 'game', audio: 'audio/l4b/cine5.mp3', dur: 4.2, text: 'Welcome to Mexico City, capital of New Spain.',
    from: [0, 26, 44], to: [0, 9, 30], look: [0, 1, 19], lookTo: [0, 1, 19] },
];

export const INTRO = [
  { title: 'Welcome to Mexico City', body: 'Tap <span class="term" data-k="columbian">underlined words</span> for definitions and the Vietnamese.<br><br>The money here is the silver <b>real</b>, minted right here in Mexico City. Eight reales make one peso, the famous "piece of eight".', astro: 'A city built on top of another city. Under these Spanish stones lies Tenochtitlan. Some of what happened here was among the deadliest events in human history, and I will be serious about it. But the Nahua people are still here, still farming, still painting, still speaking Nahuatl. Do not forget them.' },
];

export function quests(api) {
  const { say, astro, flag, artifact, objective, marker, portal, play } = api;
  return {
    async tomasa() {
      if (flag('chinDone')) { await say('tomasa', 'The gardens are laid out. Go and hear Tochtli the crier in the plaza. He never stops talking, but he is funny.'); return; }
      if (api.progressOf('chin')) await say('tomasa', 'Back to the gardens? The maize is waiting.');
      else {
        await say('tomasa', 'Niltze! I am Tomasa. My family has farmed {{chinampa|chinampas}} on the lake for generations. Now a Spanish encomendero takes part of our harvest as tribute, and the new canals are a mess. Help me lay out the plots again.');
        await astro('Chinampas were among the most productive farms in the world. The Spanish kept the system going, because the city needed the food. The farmers just had new masters.');
        await astro('A new puzzle! Split the lake into rectangles. Each holds exactly one number, and the number is its size. You can leave and come back.');
      }
      const r = await play('chin');
      if (r.exited) { await say('tomasa', 'Rest. The lake will be here.'); return; }
      flag('chinDone', true); marker('tomasa', null);
      artifact('Cob of maize', 'Maize was the sacred food of Mesoamerica. Through the Columbian Exchange it became a staple crop in Africa, Europe and China.');
      await say('tomasa', 'Tlazocamati, thank you! Take this maize. Now go and find Tochtli the crier, in the middle of the plaza.');
      objective('Find Tochtli the crier in the middle of the plaza.');
      marker('host', '!');
    },
    async host() {
      if (flag('chinDone') && !flag('quiz1Done')) {
        await say('host', 'Hear me, hear me! Spaniards, Nahuas, Africans, and that man who just arrived from Seville and is already sunburned! Welcome to Astro\'s Time Trivia!');
        const r = await play('quiz1');
        if (r.exited) { await say('host', 'Running away? Take a horse. We have those now.'); return; }
        flag('quiz1Done', true); marker('host', null);
        artifact('Cacao beans', 'Cacao beans were used as money in the market here, before and after the conquest. 100 beans could buy a turkey.');
        await say('host', 'Well played! Martín the painter is outside the cathedral. He needs a steady hand.');
        objective('Find Martín the painter outside the cathedral, on the north side of the plaza.');
        marker('martin', '!');
        return;
      }
      await say('host', 'Chocolate! Hot chocolate! Spicy, with chili, the way Moctezuma drank it. The Spaniards add sugar. Strange people.');
    },
    async martin() {
      if (flag('codexDone')) { await say('martin', 'The pages are done. The Viceroy is at his palace on the east side. He wants to see you.'); return; }
      if (!flag('quiz1Done')) { await say('martin', 'I am Martín. I am painting. Please do not jog my brush.'); return; }
      if (api.progressOf('codex')) await say('martin', 'Back to the codex? Here is your brush.');
      else {
        await say('martin', 'I am a tlacuilo, a painter of books. My grandfather painted tribute lists for Moctezuma. I learned Latin from the friars at Tlatelolco, and now I paint our history for the Spanish. Help me finish these glyphs.');
        await astro('The Codex Mendoza was painted by Nahua artists around 1541, for the Viceroy, to explain Mexica history and tribute to the Spanish king. Nahua painters kept their traditions alive by adapting them: a kind of {{syncretism}}.');
        await astro('A nonogram, like the mud cloth of Timbuktu. Number clues tell you how many painted squares sit in each row and column.');
      }
      const r = await play('codex');
      if (r.exited) { await say('martin', 'Go. The paint will keep.'); return; }
      flag('codexDone', true); marker('martin', null);
      artifact('A painted codex page', 'Glyphs for maize, a temple and the eagle on the cactus, with Spanish notes written beside them in ink.');
      await say('martin', 'Perfect! The {{viceroy|Viceroy}} wants to meet you. He is at his palace on the east side of the plaza.');
      objective('Meet Viceroy Mendoza at his palace on the east side of the plaza.');
      marker('viceroy', '!');
    },
    async viceroy() {
      if (flag('finalDone')) { await say('viceroy', 'Go with God. The King will hear of you.'); return; }
      if (!flag('codexDone')) { await say('viceroy', 'The Viceroy is in council. Return later.'); return; }
      if (!flag('vTalked')) {
        flag('vTalked', true);
        await say('viceroy', 'Antonio de Mendoza. For fifteen years I have governed New Spain for the King. I built a mint, a printing press, a college for Indigenous nobles. I keep the conquistadors from becoming little kings.');
        await astro('Spain ruled through {{viceroy|viceroys}}, royal courts called audiencias, and the Church. The Crown wanted control, taxes and silver; the settlers wanted Indigenous labor through the {{encomienda}}.');
        await astro('Serious note. By 1550 the Indigenous population of central Mexico had fallen from perhaps 20 million to around 6 million, mostly from disease, but also war, forced labor and hunger. One of the greatest population collapses in history.');
        await say('viceroy', 'Now. They say you understand this New World better than my council. Let us see.');
      }
      const r = await play('final');
      if (r.exited) { await say('viceroy', 'Withdraw, then.'); return; }
      flag('finalDone', true); marker('viceroy', null);
      artifact('A silver peso', 'A "piece of eight", minted in Mexico City. Spanish silver coins became the first truly global currency, used from London to China.');
      await astro('Mexico City done! Next: the silver itself. A mountain of it, in the Andes, and the people forced to dig it out. The portal is south, down the main street.');
      objective('Walk south to the time portal.');
      portal();
    },
    async sahagun() {
      await say('sahagun', 'I am Fray Bernardino. I write down everything the elders tell me, in Nahuatl, with their paintings: their gods, their medicine, their story of the conquest. Some brothers say I should burn it. I say we must understand them.');
      await astro('Sahagún\'s Florentine Codex records the conquest from the Nahua side: the smallpox, the massacre at the Templo Mayor, the siege. He wanted to convert them, and he also preserved their voices. History is often both.');
    },
    async garrido() {
      await say('garrido', 'Juan Garrido. Born in West Africa, I came to Spain young, then to the Caribbean, and I fought with Cortés. When the fighting ended, I found three grains of wheat in a sack of rice. I planted them. This field is the first wheat in New Spain.');
      await astro('Africans were part of the conquest from the start, some free like Garrido, many more enslaved. And wheat is a perfect example of the {{columbian|Columbian Exchange}}: Old World crops spread through the Americas.');
    },
    async alonso() {
      await say('alonso', 'Don Alonso. I fought for this land, and the King gave me an {{encomienda|encomienda}}: three villages to pay me tribute and work my fields. Now the King\'s New Laws say my sons cannot inherit it. Ingratitude!');
      await astro('The {{newlaws|New Laws of 1542}} tried to end Indigenous slavery and phase out encomiendas, partly because friars like Bartolomé de las Casas protested the abuse. Settlers resisted so hard that the Crown backed down on parts of them.');
    },
    async ana() {
      if (flag('huntDone')) { await say('ana', 'You found them ALL! I will tell my mother. She is Nahua, and she will say she knew about the chocolate first.'); return; }
      if (flag('huntStarted')) { await say('ana', `You have found ${api.inventionsFound()} of 5! Use the radar. More bars means closer!`); return; }
      marker('ana', null);
      await say('ana', 'Hola! My father is Spanish and my mother is Nahua, so I am a {{mestizo|mestiza}}. Five things that crossed the ocean are hidden around the city. Some came here, some are leaving. Can you find them?');
      await astro('Radar on. Five pieces of the Columbian Exchange, going both ways.');
      flag('huntStarted', true);
      api.startHunt();
    },
  };
}

export const QUIZ1 = {
  title: 'Mexico City Round 1 · The Columbian Exchange',
  subtitle: 'Live from the Plaza Mayor, Mexico City, 1550',
  time: 25,
  friend: { name: 'Tomasa' },
  questions: [
    { q: 'Which of these came FROM the Americas to the rest of the world?', options: [{ t: 'Maize, potatoes and cacao', ok: true }, { t: 'Horses, cattle and wheat' }, { t: 'Sugar cane, rice and coffee' }, { t: 'Smallpox, measles and flu' }], why: 'Americas to Afro-Eurasia: maize, potatoes, tomatoes, cacao, tobacco.' },
    { q: 'Which of these came FROM Europe, Africa or Asia TO the Americas?', options: [{ t: 'Horses, cattle and wheat', ok: true }, { t: 'Maize, potatoes and cacao' }, { t: 'Tomatoes, chili and tobacco' }, { t: 'Turkeys and llamas' }], why: 'Old World animals transformed American landscapes.' },
    { q: 'What was the biggest cause of the Indigenous population collapse?', options: [{ t: 'Diseases like smallpox', ok: true }, { t: 'Volcanic eruptions' }, { t: 'Migration to Spain and Africa' }, { t: 'A long drought in the 1500s' }], why: '{{smallpox|Smallpox}} and other diseases: no immunity.' },
    { q: 'Who led the Spanish conquest of the Mexica?', options: [{ t: 'Hernán Cortés', ok: true }, { t: 'Francisco Pizarro' }, { t: 'Vasco da Gama' }, { t: 'Ferdinand Magellan' }], why: 'Pizarro conquered the Inca; you met da Gama in Lisbon.' },
    { q: 'Why did many Indigenous peoples fight WITH Cortés?', options: [{ t: 'They hated paying tribute to the Mexica', ok: true }, { t: 'They wanted to move to Spain and become Catholic' }, { t: 'They were paid in gold and horses by the Spanish' }, { t: 'They wanted to move to Spain' }], why: 'The Tlaxcalans and others saw a chance to break the {{mexica|Mexica}} empire.' },
    { q: 'What were chinampas?', options: [{ t: 'Raised farm plots built in a lake', ok: true }, { t: 'Spanish warships' }, { t: 'Stepped stone temples to the sun god' }, { t: 'Silver mines in the northern desert' }], why: 'The "floating gardens" you just built.' },
    { q: 'Which animal changed life most on the Great Plains and pampas after the exchange?', options: [{ t: 'The horse', ok: true }, { t: 'The llama' }, { t: 'The camel' }, { t: 'The elephant' }], why: 'Groups like the Comanche became horse-riding powers.' },
    { q: 'Which crop later helped China\'s population to grow?', options: [{ t: 'Maize and sweet potatoes from the Americas', ok: true }, { t: 'Wheat carried from Mexico on the galleons' }, { t: 'Rice brought to China by Spanish priests' }, { t: 'Wheat and sugar cane from Europe' }], why: 'American crops grew on land unsuited to rice.' },
  ],
};

export const QUIZ_FINAL = {
  title: 'Mexico City Grand Final · Conquest and Colony',
  subtitle: 'Live from the Viceroy\'s palace',
  time: 30,
  friend: { name: 'Martín' },
  questions: [
    { q: 'What was the encomienda system?', options: [{ t: 'Settlers got rights to Indigenous labor and tribute, in return for "protection" and Christian teaching', ok: true }, { t: 'A system of free elections' }, { t: 'A trade deal with China' }, { t: 'A tax on Spanish nobles' }], why: '{{encomienda|Encomienda}}: forced labor in practice.' },
    { q: 'How did Spain govern its American empire?', options: [{ t: 'Through viceroys, royal courts and the Church, under the King', ok: true }, { t: 'Through elected Indigenous parliaments' }, { t: 'It did not govern it at all' }, { t: 'Through the Portuguese, who ran the colonies in return for a share of silver' }], why: 'A centralized, Crown-controlled system.' },
    { q: 'Which BEST describes the Spanish colonial social hierarchy?', options: [{ t: 'People born in Spain at the top, then American-born Spaniards, mestizos, Indigenous people and Africans', ok: true }, { t: 'Everyone was equal by law' }, { t: 'Indigenous nobles ruled the Spanish' }, { t: 'Only wealth mattered, not ancestry' }], why: 'The casta system ranked people by ancestry.' },
    { q: 'Which is an example of syncretism in New Spain?', options: [{ t: 'Christian festivals mixed with older Indigenous traditions and art', ok: true }, { t: 'Spanish soldiers using horses' }, { t: 'Minting silver coins with the king\'s portrait' }, { t: 'Building chinampas on the lake to grow maize and beans for the city' }], why: '{{syncretism|Syncretism}}: blending of belief systems.' },
    { q: 'Why did the Spanish Crown pass the New Laws of 1542?', options: [{ t: 'To limit the abuse of Indigenous people and the power of settlers', ok: true }, { t: 'To start the slave trade from Africa to Mexico and Peru' }, { t: 'To give land back to the Mexica emperor' }, { t: 'To declare war on Portugal' }], why: 'Friars like Las Casas protested. Settlers resisted.' },
    { q: 'As Indigenous populations fell, which labor did colonists increasingly turn to?', options: [{ t: 'Enslaved Africans', ok: true }, { t: 'Paid European factory workers' }, { t: 'Chinese indentured servants only' }, { t: 'Robots' }], why: 'Topic 4.5: a link to the Atlantic slave trade.' },
    { q: 'Which was a major ENVIRONMENTAL effect of the Columbian Exchange in the Americas?', options: [{ t: 'Grazing cattle and sheep changed grasslands and farmland', ok: true }, { t: 'All forests disappeared within ten years of the conquest' }, { t: 'Maize vanished from Mexico' }, { t: 'There were no effects, because animals stayed on the coast' }], why: 'Old World livestock spread fast and transformed the land.' },
    { q: 'What made the Spanish silver peso important worldwide?', options: [{ t: 'It was used as money from Europe to China', ok: true }, { t: 'It was made of gold, not silver' }, { t: 'It was only ever used in Mexico and Peru' }, { t: 'It replaced all other currencies by law' }], why: 'The first global currency. More in Potosí and Manila!' },
    { source: { h: 'Source: The Florentine Codex, Book 12 (Nahua account, recorded by Sahagún), paraphrased', text: '"A great sickness spread among the people. Sores covered their faces and bodies. They could not move or turn over. Many died, and many died of hunger, for no one was left to care for them."' }, q: 'This source BEST supports which claim?', options: [{ t: 'Epidemic disease caused massive death and social breakdown', ok: true }, { t: 'The Spanish were welcomed everywhere as friends and allies' }, { t: 'The Mexica had better medicine than Europe' }, { t: 'Disease affected only Spanish soldiers' }], why: 'Sourcing: the victims\' own account.' },
    { source: { h: 'Same source', text: '"...recorded by Sahagún, a Franciscan friar, from Nahua elders, in Nahuatl..."' }, q: 'Why is this source especially valuable to historians?', options: [{ t: 'It records the conquest from the Indigenous point of view', ok: true }, { t: 'It was written by Cortés himself' }, { t: 'It is a Spanish government law about how to rule the colony' }, { t: 'It was written centuries later' }], why: 'Point of view: Nahua voices, through a Spanish compiler.' },
  ],
};

export function journal(state) {
  const f = state.flags;
  return [
    { done: f.chinDone, started: true, name: 'Big puzzle: Chinampas', hint: 'Tomasa, at the canoe landing on the lake (west).', game: 'chin' },
    { done: f.quiz1Done, started: f.chinDone, name: 'Game show: Mexico City Round 1', hint: f.chinDone ? 'Tochtli the crier, middle of the plaza.' : 'Locked.', game: 'quiz1' },
    { done: f.codexDone, started: f.quiz1Done, name: 'Big puzzle: Paint the Codex', hint: f.quiz1Done ? 'Martín the painter, outside the cathedral.' : 'Locked.', game: 'codex' },
    { done: f.finalDone, started: f.codexDone, name: 'Game show: Mexico City Grand Final', hint: f.codexDone ? 'Viceroy Mendoza, at his palace (east).' : 'Locked.', game: 'final' },
  ];
}
export const RESULTS = [['chin', 'Chinampas'], ['quiz1', 'Time Trivia Round 1'], ['codex', 'Paint the Codex'], ['final', 'Mexico City Grand Final']];
export const LEARNED = 'Spanish {{conquistador|conquistadors}} and their Indigenous allies destroyed {{tenochtitlan|Tenochtitlan}} in 1521, but {{smallpox}} and other diseases did most of the killing. Spain ruled New Spain through a {{viceroy}}, the Church and the {{encomienda}}, and ranked people in a racial hierarchy with {{mestizo|mestizos}} in the middle. The {{columbian|Columbian Exchange}} carried horses, cattle and wheat to the Americas, and maize, cacao and silver out to the world. Nahua farmers and painters adapted and survived, blending traditions through {{syncretism}}.';

export const INVENTIONS = [
  { id: 'cacao', name: 'Cacao, going east', ic: '🍫', pos: [-21, -20], text: 'Mesoamericans drank chocolate for 3,000 years. In Europe, with sugar added, it became a craze for the rich.' },
  { id: 'horse', name: 'The horse, coming west', ic: '🐎', pos: [25.4, -1], text: 'Horses had died out in the Americas 10,000 years ago. The Spanish brought them back, and they changed war, travel and hunting.' },
  { id: 'press', name: 'The first printing press in the Americas', ic: '🖨️', pos: [-20, 24], text: 'Set up in Mexico City in 1539. It printed books in Spanish, Latin and Nahuatl.' },
  { id: 'tomato', name: 'The tomato, going east', ic: '🍅', pos: [6, 10], text: 'Nahuatl "tomatl". Europeans first thought it was poisonous; today Italy can\'t imagine its food without it.' },
  { id: 'sugar', name: 'Sugar cane, coming west', ic: '🎋', pos: [12, 24.6], text: 'Brought from the Atlantic islands. Sugar plantations in the Americas would soon run on the labor of enslaved Africans.' },
];
export const HUNT_HINT = 'Ana, near the portal path on the south side.';
export const HUNT_DONE = { artifact: ['Both sides of the exchange', 'Cacao, tomatoes, horses, sugar cane and a printing press. The world\'s plants, animals and ideas, mixing for good and ill.'], kid: 'ana', bubble: 'All five! Ana will want to hear about this. Go and tell her.' };
