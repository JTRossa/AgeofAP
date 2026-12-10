// Level 4 · City 1: Lisbon, Kingdom of Portugal, 1499 CE
// AP World History: Modern, Topic 4.1 Technological Innovations and Topic 4.2 Exploration: Causes and Events
// Structure: opening film → 2 big puzzles (The Volta do Mar, Beacons of the Tagus) + 2 game shows, plus the inventions hunt.
import { buildLisbon } from './lisbon-world.js';
import { voltaDoMar, tagusBeacons } from '../puzzles17.js';
import { quizShow } from '../quizshow.js';

export const buildWorld = buildLisbon;
export const MUSIC = { intro: 'audio/music/lisbon-intro.mp3', walk: 'audio/music/lisbon-walk.mp3' };
export const VOICES = { pilot: 200, host: 330, harbor: 230, gama: 170, zacuto: 250, gaspar: 280, catarina: 380, marchionni: 300, ines: 480 };
export const LOWER = ['caravel', 'astrolabe', 'spice', 'padrao', 'feitoria'];
export const NEXT = null;
export const START_HINT = 'The <b>!</b> marks your mission. Pêro, the pilot, is at the shipyard by the river, on the north-west side of the square.';
export const GAMES = { volta: p => voltaDoMar(p), beacons: p => tagusBeacons(p), quiz1: () => quizShow(QUIZ1), final: () => quizShow(QUIZ_FINAL) };
export const GAME_NAMES = { volta: 'The Volta do Mar', beacons: 'Beacons of the Tagus', quiz1: 'Time Trivia: Lisbon Round 1', final: 'Time Trivia: Lisbon Grand Final' };

export const WARDROBE = [
  { id: 'sailor', name: 'Ship\'s boy', note: 'A loose shirt, wide breeches and a red cap. Ship\'s boys were often 10 to 14 years old, and many never came home.', boy: { shirt: 0xe8dcc0, pants: 0x3a4a6a, belt: 0x6b4423, hat: 'cap', hatColor: 0xa8281c }, girl: { shirt: 0xe8dcc0, pants: 0x3a4a6a, belt: 0x6b4423, hat: 'cap', hatColor: 0xa8281c, hair: 'long' } },
  { id: 'fidalgo', name: 'Fidalgo (nobleman)', note: 'Black velvet, a gold chain and a flat cap. Noblemen commanded the fleets and hoped to win glory, and pepper.', boy: { shirt: 0x1b1b1b, pants: 0x1b1b1b, belt: 0xd4a017, hat: 'cap', hatColor: 0x1b1b1b }, girl: { shirt: 0x5a1a2a, pants: 0x5a1a2a, robe: true, belt: 0xd4a017, hat: 'headwrap', hatColor: 0xf2ede0 } },
  { id: 'merchant', name: 'Florentine merchant', note: 'Italian bankers and merchants lived in Lisbon and helped pay for the voyages, in return for a share of the spices.', boy: { shirt: 0x7a2a3a, pants: 0x3a2a1a, robe: true, belt: 0xd4a017, hat: 'cap', hatColor: 0x7a2a3a }, girl: { shirt: 0x2e6fb5, pants: 0x1f4a8a, robe: true, belt: 0xd4a017, hat: 'none', hair: 'braids' } },
];

export const LEVEL = {
  id: 'L4-lisbon',
  title: 'Level 4 · Transoceanic Connections',
  place: 'Lisbon, Kingdom of Portugal · 1499 CE',
  currency: { name: 'reais', label: 'Reais', glyph: 'ℛ', note: 'Small Portuguese coins. A sailor earned about 1,000 reais a month', rate: 0.02 },
  start: { x: 0, z: 19 },
  artifactsTotal: 5,
  cityName: 'Lisbon',
};

export const GLOSSARY = {
  'caravel': { term: 'Caravel', def: 'A small, fast Portuguese ship. Its triangular lateen sails let it sail closer to the wind, so it could explore and still get home.', vi: 'thuyền caravel' },
  'carrack': { term: 'Carrack', def: 'A large, round-bellied ship with three or four masts. It could carry big cargoes and cannons on long ocean voyages.', vi: 'thuyền carrack' },
  'astrolabe': { term: 'Astrolabe', def: 'An instrument for measuring the height of the sun or a star. Sailors used it to work out their latitude: how far north or south they were.', vi: 'thước trắc tinh (astrolabe)' },
  'lateen': { term: 'Lateen sail', def: 'A triangular sail, used for centuries on Indian Ocean and Mediterranean ships. Europeans adopted it for sailing against the wind.', vi: 'buồm tam giác (buồm latin)' },
  'spice': { term: 'Spice trade', def: 'The trade in pepper, cinnamon, cloves and nutmeg from South and Southeast Asia. Europeans wanted to reach the sources directly, cutting out Venetian and Muslim middlemen.', vi: 'buôn bán gia vị' },
  'padrao': { term: 'Padrão', def: 'A stone pillar topped with a cross and the Portuguese royal arms. Explorers set them up along the coast to claim land and mark the route.', vi: 'cột đá padrão' },
  'feitoria': { term: 'Trading post (feitoria)', def: 'A fortified trading base. Portugal built a chain of them along Africa and Asia instead of conquering large territories.', vi: 'thương điếm' },
  'henry': { term: 'Prince Henry the Navigator', def: 'A Portuguese prince (1394-1460) who sponsored voyages down the coast of Africa, looking for gold, allies against Muslim powers, and a route to Asia.', vi: 'Hoàng tử Henry Nhà hàng hải' },
  'gama': { term: 'Vasco da Gama', def: 'Portuguese captain who sailed around Africa to Calicut in India in 1497-1499, opening a sea route from Europe to Asia.', vi: 'Vasco da Gama' },
  'godgoldglory': { term: 'God, Gold and Glory', def: 'A short way to remember the motives for exploration: spreading Christianity, getting rich from trade, and winning fame and power.', vi: 'Chúa, Vàng và Vinh quang' },
  'slavetrade': { term: 'Atlantic slave trade', def: 'The forced transport of enslaved Africans across the Atlantic. The Portuguese began buying and capturing Africans in the 1440s, long before the Americas.', vi: 'buôn bán nô lệ Đại Tây Dương' },
  'tordesillas': { term: 'Treaty of Tordesillas', def: 'A 1494 treaty that split the newly found lands outside Europe between Spain and Portugal along a line in the Atlantic.', vi: 'Hiệp ước Tordesillas' },
};

export const CAST = {
  pilot: { name: 'Pêro de Alenquer', title: 'Pilot of da Gama\'s flagship', look: { shirt: 0xe8dcc0, pants: 0x3a4a6a, hat: 'cap', hatColor: 0xa8281c, face: 'beard', belt: 0x6b4423 }, pos: [-12.6, -3.6], face: 0, marker: '!' },
  host: { name: 'Gil the Player', title: 'Actor at the royal court, and game show host', look: { shirt: 0xd4a017, pants: 0xa8281c, hat: 'cap', hatColor: 0x2f8a4a, face: 'grin', belt: 0xa8281c }, pos: [0, -8.6], face: 0, marker: null },
  harbor: { name: 'Rui', title: 'Harbor master of the Tagus', look: { shirt: 0x1f4a8a, pants: 0x1b1b1b, hat: 'cap', hatColor: 0x1b1b1b, face: 'stern', belt: 0xd4a017 }, pos: [-5.4, -19.2], face: 0, marker: null },
  gama: { name: 'Vasco da Gama', title: 'Captain-major of the India fleet', look: { shirt: 0x1b1b1b, pants: 0x1b1b1b, hat: 'cap', hatColor: 0x1b1b1b, face: 'beard', belt: 0xd4a017 }, pos: [8.6, -13.4], face: 0, marker: null },
  zacuto: { name: 'Abraham Zacuto', title: 'Astronomer and maker of sea tables', look: { shirt: 0x3a3a5a, pants: 0x2a2a34, robe: true, hat: 'cap', hatColor: 0x3a3a5a, face: 'beard', belt: 0x1b1b1b }, pos: [-10, 4.4], face: Math.PI / 2, marker: null },
  gaspar: { name: 'Gaspar', title: 'Traveler brought back from India', look: { shirt: 0xf2ede0, pants: 0xf2ede0, robe: true, hat: 'turban', hatColor: 0xf2ede0, face: 'beard', belt: 0xd4a017 }, pos: [11, -14.4], face: -Math.PI / 2, marker: null },
  catarina: { name: 'Catarina', title: 'Enslaved woman, born among the Wolof', look: { shirt: 0x8a7a5a, pants: 0x6a5a3a, robe: true, hat: 'headwrap', hatColor: 0xe8dcc0, face: 'worried', skin: 0x5a3a24, belt: 0x6b4423 }, pos: [-22, 4.6], face: 0, marker: null },
  marchionni: { name: 'Bartolomeo', title: 'Florentine merchant and banker', look: { shirt: 0x7a2a3a, pants: 0x3a2a1a, robe: true, hat: 'cap', hatColor: 0x7a2a3a, face: 'smile', belt: 0xd4a017 }, pos: [2.6, 4], face: -Math.PI / 2, marker: null },
  ines: { name: 'Inês', title: 'Daughter of a rope maker', look: { shirt: 0x2e6fb5, pants: 0x2e6fb5, robe: true, hat: 'headwrap', hatColor: 0xf2ede0, face: 'grin', hair: 'braids' }, pos: [2, 21], face: 0, marker: '?' },
};

export const OBJECTIVE_START = 'Find Pêro, the pilot, by the shipyard on the north-west side of the square.';

export const CINEMATIC = [
  { type: 'image', audio: 'audio/l4a/cine1.mp3', dur: 11.5, text: 'Lisbon, September 1499. Vasco da Gama has come home. Two years ago he sailed from this river with four ships and about 170 men.',
    imgs: [{ file: 'Vasco da Gama (Livro de Lisuarte de Abreu).jpg', kb: 'zoomIn', contain: true, bg: '#e9dfc4', credit: 'Vasco da Gama, from the Livro de Lisuarte de Abreu, about 1565. Morgan Library. Public domain.' }] },
  { type: 'image', audio: 'audio/l4a/cine2.mp3', dur: 12.5, text: 'He sailed around Africa and across the Indian Ocean to Calicut, in India. He is the first European to reach India by sea. Fewer than half of his men came back alive.',
    imgs: [{ file: 'Cantino planisphere (1502).jpg', kb: 'panRight', contain: true, bg: '#e9dfc4', credit: 'The Cantino planisphere, a Portuguese world map copied in Lisbon in 1502. Biblioteca Estense, Modena. Public domain.' }] },
  { type: 'image', audio: 'audio/l4a/cine3.mp3', dur: 10.3, text: 'His pepper and cinnamon sold for many times the cost of the voyage. King Manuel is already planning bigger fleets, armed with cannons.',
    imgs: [{ file: 'Almeida armada of 1505 (Livro de Lisuarte de Abreu).jpg', kb: 'panDown', contain: true, bg: '#e9dfc4', credit: 'A Portuguese India fleet of 1505, from the Livro de Lisuarte de Abreu. Public domain.' }] },
  { type: 'image', audio: 'audio/l4a/cine4.mp3', dur: 13.4, text: 'But Portuguese ships have also been buying and capturing people on the coast of Africa for fifty years. Enslaved Africans already work in Lisbon\'s streets, and on Atlantic sugar islands.',
    imgs: [{ file: 'Cantino planisphere (1502).jpg', kb: 'zoomIn', contain: true, bg: '#e9dfc4', credit: 'The Cantino planisphere, 1502, showing the forts and flags along the African coast. Public domain.' }] },
  { type: 'game', audio: 'audio/l4a/cine5.mp3', dur: 4.1, text: 'Welcome to Lisbon, gateway to the oceans.',
    from: [0, 26, 44], to: [0, 9, 30], look: [0, 1, 19], lookTo: [0, 1, 19] },
];

export const INTRO = [
  { title: 'Welcome to Lisbon', body: 'Tap <span class="term" data-k="caravel">underlined words</span> for definitions and the Vietnamese.<br><br>The money here is the <b>real</b> (plural <b>reais</b>), a small coin. Your rubles have been changed at the Casa da Índia.', astro: 'Level 4! The land empires are behind us. Now the oceans join the whole world together, for good and for terrible harm. Lisbon is where it starts: a small kingdom on the edge of Europe that just found a sea road to Asia. I am an astrolabe. Finally, a city that appreciates me.' },
];

export function quests(api) {
  const { say, astro, flag, artifact, objective, marker, portal, play } = api;
  return {
    async pilot() {
      if (flag('voltaDone')) { await say('pilot', 'You sail like a Portuguese! Now go and see Gil the player in the middle of the square. He has a game for the crowd.'); return; }
      if (api.progressOf('volta')) await say('pilot', 'Back to the chart? The winds have not changed. They never do. That is the secret.');
      else {
        await say('pilot', 'Olá! Pêro de Alenquer, pilot. I sailed with Dias round the Cape in 1488, and with da Gama all the way to India. Do you know the hardest part? Not the storms. The winds.');
        await astro('The Atlantic winds blow in great circles. Ships going south along Africa hit winds blowing straight against them. The Portuguese learned to swing far out to sea and use the winds\' circle: the "volta do mar", the turn of the sea.');
        await astro('A new puzzle: a fixed wind field. Run with the wind up to 3 squares, edge across it 1 square, never sail into it. Find the fewest moves. You can leave and come back.');
      }
      const r = await play('volta');
      if (r.exited) { await say('pilot', 'Go ashore and rest. The sea will wait.'); return; }
      flag('voltaDone', true); marker('pilot', null);
      artifact('Pilot\'s quadrant', 'A simple brass quarter-circle with a plumb line. Pointed at the Pole Star, it gave the latitude.');
      await say('pilot', 'Beautiful! Here, my old quadrant. Now go and find Gil the player in the middle of the square. He wants a clever audience.');
      objective('Find Gil the player in the middle of the square.');
      marker('host', '!');
    },
    async host() {
      if (flag('voltaDone') && !flag('quiz1Done')) {
        await say('host', 'Senhoras e senhores! Sailors, merchants, and people who just want to see an elephant from India! Welcome to Astro\'s Time Trivia!');
        const r = await play('quiz1');
        if (r.exited) { await say('host', 'Exit, pursued by a sea monster!'); return; }
        flag('quiz1Done', true); marker('host', null);
        artifact('Gil\'s play script', 'Gil Vicente wrote plays for the Portuguese court, mocking greedy merchants and nobles who dreamed of India.');
        await say('host', 'Bravo! Now, Rui the harbor master needs help, down by the water, west of the palace.');
        objective('Find Rui the harbor master on the waterfront, west of the palace.');
        marker('harbor', '!');
        return;
      }
      await say('host', 'Why did the sailor take pepper to India? He did not. That is the joke. They have plenty of pepper in India.');
    },
    async harbor() {
      if (flag('beaconsDone')) { await say('harbor', 'The harbor is lit. Da Gama himself is at the palace arcade. He asked for you.'); return; }
      if (!flag('quiz1Done')) { await say('harbor', 'Rui, harbor master. The river is busy today. Come back later.'); return; }
      if (api.progressOf('beacons')) await say('harbor', 'Back to the beacons? Good.');
      else {
        await say('harbor', 'More ships are coming. The King wants a fleet of thirteen ships to sail for India next spring. We need beacons along the river so they can come in at night. Every stretch of water must be lit, but no two beacons may shine into each other.');
        await astro('Light Up, the puzzle from the Süleymaniye, now with fire beacons and river rocks.');
      }
      const r = await play('beacons');
      if (r.exited) { await say('harbor', 'Go. Come back before dark.'); return; }
      flag('beaconsDone', true); marker('harbor', null);
      artifact('Harbor ledger', 'Every ship, every crate and every tax was written down. The Casa da Índia made the King the biggest merchant in Europe.');
      await say('harbor', 'Perfect! The captain-major wants to meet you. Vasco da Gama, at the palace arcade.');
      objective('Meet Vasco da Gama at the palace arcade, east of the harbor.');
      marker('gama', '!');
    },
    async gama() {
      if (flag('finalDone')) { await say('gama', 'Go well. I will sail again, and the next time I will not be so polite.'); return; }
      if (!flag('beaconsDone')) { await say('gama', 'I am busy with the King. Later.'); return; }
      if (!flag('gamaTalked')) {
        flag('gamaTalked', true);
        await say('gama', 'Vasco da Gama. In Calicut the Zamorin laughed at my gifts: cloth, hats, washbasins. His merchants had silk and gold. But I came back with pepper, and with the way. Now Portugal will come with guns.');
        await astro('True. Indian Ocean trade was rich and old; Europe had little to sell. What Portugal had was ships that could carry cannons. On his second voyage, in 1502, da Gama burned a ship of Muslim pilgrims with hundreds of people on board.');
        await astro('No jokes for that. Portugal\'s "trading post empire" was built with violence at sea, forcing Asian ships to buy passes called cartazes or be attacked.');
        await say('gama', 'Now. The King says you are a scholar. Prove it.');
      }
      const r = await play('final');
      if (r.exited) { await say('gama', 'A captain does not run. But you may.'); return; }
      flag('finalDone', true); marker('gama', null);
      artifact('A peppercorn from Calicut', 'One small black seed. In 1499 a sack of these was worth a fortune in Lisbon.');
      await astro('Lisbon done! Next: the other half of the world, which Spain is about to conquer. The portal is south, up the main street.');
      objective('Walk south to the time portal.');
      portal();
    },
    async zacuto() {
      await say('zacuto', 'I am Abraham Zacuto. My tables of the sun\'s position let pilots find their latitude with an astrolabe, even south of the equator, where the Pole Star disappears. Da Gama took them to India.');
      await astro('A hard story. Zacuto was Jewish. Spain expelled its Jews in 1492, and he fled here. In 1497 King Manuel forced Portugal\'s Jews to convert. Zacuto fled again, to North Africa. Portugal lost one of its best scientists.');
    },
    async gaspar() {
      await say('gaspar', 'They call me Gaspar da Gama now. I was born a Jew in Poznań, in Poland, and I traveled east until I served the ruler of Goa. Da Gama\'s men seized me and brought me here. I speak many languages, so they find me useful.');
      await astro('The Indian Ocean was full of people like Gaspar: merchants, translators and travelers from everywhere. The Portuguese needed their knowledge, including Arab and Gujarati pilots, to reach India at all.');
    },
    async catarina() {
      await say('catarina', 'I was born near the Senegal river. Men from my own coast sold me to Portuguese traders when I was a girl. Now I carry water for a house in the Alfama. I have a name they gave me. I keep my real one.');
      await astro('No jokes. The Portuguese began the {{slavetrade|Atlantic slave trade}} in the 1440s. By 1500 enslaved Africans were about one in ten people in Lisbon. Soon this trade would cross the ocean, and grow far larger and more terrible.');
    },
    async marchionni() {
      await say('marchionni', 'Bartolomeo Marchionni, from Florence. I lend money to the King, I buy pepper, I own a ship in the next fleet. I also buy sugar from Madeira, and people from Africa. Business is business.');
      await astro('Italian bankers helped pay for exploration and shared its profits. The same merchants traded spices and enslaved people side by side. That is part of {{godgoldglory|"God, Gold and Glory"}}: gold, without the glory.');
    },
    async ines() {
      if (flag('huntDone')) { await say('ines', 'You found them ALL! When I grow up I want to see India. Or at least the elephant.'); return; }
      if (flag('huntStarted')) { await say('ines', `You have found ${api.inventionsFound()} of 5! Use the radar. More bars means closer!`); return; }
      marker('ines', null);
      await say('ines', 'Olá! My father makes ropes for the ships. He says five clever things that make the voyages possible are hidden around Lisbon. Will you help me find them?');
      await astro('Radar on. Five tools of the age of sail. Let us find them before the fleet leaves.');
      flag('huntStarted', true);
      api.startHunt();
    },
  };
}

export const QUIZ1 = {
  title: 'Lisbon Round 1 · Ships and Sailing',
  subtitle: 'Live from the Ribeira, Lisbon, 1499',
  time: 25,
  friend: { name: 'Pêro' },
  questions: [
    { q: 'What was the main goal of da Gama\'s voyage?', options: [{ t: 'A sea route to the spices of India', ok: true }, { t: 'Finding gold in the mountains of Mexico' }, { t: 'Conquering China for the king of Portugal' }, { t: 'Reaching the North Pole' }], why: 'Cut out the middlemen in the {{spice|spice trade}}.' },
    { q: 'Which instrument helped sailors find their latitude?', options: [{ t: 'The astrolabe', ok: true }, { t: 'The telescope' }, { t: 'The steam engine' }, { t: 'The printing press' }], why: 'Your guide, Astro, is very proud of this question.' },
    { q: 'Why were lateen sails useful?', options: [{ t: 'They let ships sail closer to the wind', ok: true }, { t: 'They were strong enough to stop cannon balls' }, { t: 'They were woven from silk and cloth of gold' }, { t: 'They worked without wind' }], why: 'The {{lateen}} sail came from Indian Ocean and Mediterranean shipbuilding.' },
    { q: 'Where did the magnetic compass originally come from?', options: [{ t: 'China', ok: true }, { t: 'Portugal' }, { t: 'The Aztec Empire' }, { t: 'England' }], why: 'A classic AP example of technology traveling along trade routes.' },
    { q: 'Who sponsored early Portuguese voyages down the African coast?', options: [{ t: 'Prince Henry the Navigator', ok: true }, { t: 'Queen Isabella' }, { t: 'Süleyman the Magnificent' }, { t: 'King Mansa Musa of Mali' }], why: '{{henry|Prince Henry}}, from the 1420s.' },
    { q: 'Who was the first European to sail around the southern tip of Africa?', options: [{ t: 'Bartolomeu Dias, 1488', ok: true }, { t: 'Christopher Columbus, 1492' }, { t: 'Ferdinand Magellan, 1521' }, { t: 'Zheng He, 1405' }], why: 'Dias rounded the Cape of Good Hope; da Gama used his route.' },
    { q: 'What did the Portuguese set up along the coast to claim land?', options: [{ t: 'Stone pillars called padrões', ok: true }, { t: 'Stepped pyramids of stone' }, { t: 'Totem poles' }, { t: 'Windmills and lighthouses' }], why: 'A {{padrao|padrão}}, with a cross and the royal arms.' },
    { q: 'What did the 1494 Treaty of Tordesillas do?', options: [{ t: 'Divided newly found lands between Spain and Portugal', ok: true }, { t: 'Ended the Hundred Years\' War' }, { t: 'Created the Dutch East India Company' }, { t: 'Banned the slave trade between Africa and the Americas' }], why: '{{tordesillas|Tordesillas}}: the pope\'s line, moved west.' },
  ],
};

export const QUIZ_FINAL = {
  title: 'Lisbon Grand Final · Why Explore?',
  subtitle: 'Live from the palace arcade, with the captain-major watching',
  time: 30,
  friend: { name: 'Rui' },
  questions: [
    { q: 'Which is the BEST summary of the motives for European exploration?', options: [{ t: 'God, gold and glory: religion, wealth and power', ok: true }, { t: 'Escaping the plague, which had returned to Portugal' }, { t: 'Finding new land for farmers to grow more wheat' }, { t: 'Curiosity, with no economic motive' }], why: '{{godgoldglory|God, Gold and Glory}}.' },
    { q: 'Why did Europeans want a sea route to Asia?', options: [{ t: 'To buy spices and silk without paying Venetian and Muslim middlemen', ok: true }, { t: 'Because overland travel was illegal' }, { t: 'Because Asia had no ports' }, { t: 'To escape the Mongols, who had invaded Portugal and Spain a second time' }], why: 'You met those middlemen in Cairo and Venice!' },
    { q: 'What kind of empire did Portugal build in the Indian Ocean?', options: [{ t: 'A trading post empire of forts and ports, controlled by armed ships', ok: true }, { t: 'A huge land empire across India' }, { t: 'A peaceful alliance with no forts' }, { t: 'A colony of Portuguese farmers along the southern coast of China' }], why: '{{feitoria|Trading posts}} like Goa and Malacca.' },
    { q: 'Which technology did Europeans ADAPT from other cultures?', options: [{ t: 'The compass, the astrolabe and the lateen sail', ok: true }, { t: 'The steam engine' }, { t: 'The caravel, copied from Chinese treasure ships' }, { t: 'The steam engine, the railway and the telegraph' }], why: 'Topic 4.1: European sailing tech combined ideas from China, the Islamic world and the Indian Ocean.' },
    { q: 'Why could Portugal force its way into Indian Ocean trade?', options: [{ t: 'Its ships carried heavy cannons', ok: true }, { t: 'It had better goods to sell' }, { t: 'Indian rulers invited it to rule' }, { t: 'It had the biggest army in the world' }], why: 'Naval guns, not trade goods, were Portugal\'s advantage.' },
    { q: 'When did the Portuguese begin trading enslaved Africans?', options: [{ t: 'The 1440s, along the West African coast', ok: true }, { t: 'Only after 1700' }, { t: 'Never; only Spain took part' }, { t: 'In the 1800s, after Brazil became independent' }], why: 'The {{slavetrade|Atlantic slave trade}} began before Columbus.' },
    { q: 'Which state sponsored Columbus\'s 1492 voyage?', options: [{ t: 'Spain (Castile)', ok: true }, { t: 'Portugal' }, { t: 'England' }, { t: 'Venice and Genoa' }], why: 'Portugal turned him down; it was already busy with Africa.' },
    { q: 'Which is a CONTINUITY in Indian Ocean trade after the Portuguese arrived?', options: [{ t: 'Most trade was still carried by Asian and African merchants', ok: true }, { t: 'Portugal controlled all trade at once' }, { t: 'Trade stopped completely for a century, until the Dutch arrived' }, { t: 'Only Europeans traded spices' }], why: 'Portugal took a share, not the whole sea.' },
    { source: { h: 'Source: A journal of da Gama\'s first voyage, 1498 (paraphrased)', text: '"The King of Calicut asked what we had come to seek, and we answered: Christians and spices."' }, q: 'The quotation BEST shows which two motives?', options: [{ t: 'Religion and trade', ok: true }, { t: 'Science and art' }, { t: 'Escaping war and finding farmland' }, { t: 'Tourism and sport' }], why: 'God and gold, in four words.' },
    { source: { h: 'Same source', text: '"...the things we brought as gifts, the King\'s men laughed at them."' }, q: 'What does this suggest about Indian Ocean trade in 1498?', options: [{ t: 'It was rich and well established, and European goods had little value there', ok: true }, { t: 'India had nothing to trade, so the voyage was a complete failure for Portugal' }, { t: 'Europe was far richer than India' }, { t: 'Calicut had never seen foreign traders' }], why: 'Contextualization: Europe was the newcomer.' },
  ],
};

export function journal(state) {
  const f = state.flags;
  return [
    { done: f.voltaDone, started: true, name: 'Big puzzle: The Volta do Mar', hint: 'Pêro the pilot, by the shipyard.', game: 'volta' },
    { done: f.quiz1Done, started: f.voltaDone, name: 'Game show: Lisbon Round 1', hint: f.voltaDone ? 'Gil the player, middle of the square.' : 'Locked.', game: 'quiz1' },
    { done: f.beaconsDone, started: f.quiz1Done, name: 'Big puzzle: Beacons of the Tagus', hint: f.quiz1Done ? 'Rui the harbor master, on the waterfront.' : 'Locked.', game: 'beacons' },
    { done: f.finalDone, started: f.beaconsDone, name: 'Game show: Lisbon Grand Final', hint: f.beaconsDone ? 'Vasco da Gama, at the palace arcade.' : 'Locked.', game: 'final' },
  ];
}
export const RESULTS = [['volta', 'The Volta do Mar'], ['quiz1', 'Time Trivia Round 1'], ['beacons', 'Beacons of the Tagus'], ['final', 'Lisbon Grand Final']];
export const LEARNED = 'Portugal explored for {{godgoldglory|God, Gold and Glory}}. New and borrowed technology, the {{caravel}} with its {{lateen}} sails, the compass and the {{astrolabe}}, and knowledge of the ocean winds let {{gama|Vasco da Gama}} reach India by sea in 1498. Portugal built a {{feitoria|trading post empire}} with naval cannons to take a share of the {{spice|spice trade}}, and began the {{slavetrade|Atlantic slave trade}} along the coast of Africa.';

export const INVENTIONS = [
  { id: 'lateen', name: 'The lateen sail', ic: '⛵', pos: [-25, -16], text: 'A triangular sail that lets a ship sail at an angle to the wind. Arab and Indian Ocean sailors had used it for centuries.' },
  { id: 'compass', name: 'The magnetic compass', ic: '🧭', pos: [25, 1.5], text: 'Invented in China, it reached Europe through trade by about 1200. It points north even when clouds hide the sun and stars.' },
  { id: 'almanac', name: 'Zacuto\'s Almanac', ic: '📖', pos: [-24, 24], text: 'Printed in Leiria in 1496: tables of the sun\'s position for every day, so pilots could find their latitude.' },
  { id: 'padrao', name: 'The padrão', ic: '✝️', pos: [24.4, -18], text: 'A stone pillar with a cross and royal arms. Dias and da Gama carried them to plant on African shores.' },
  { id: 'cannon', name: 'Ship\'s cannon', ic: '💣', pos: [-2, 12.6], text: 'Heavy guns firing through ports in the hull. They let Portuguese ships beat bigger fleets and bully ports into trading.' },
];
export const HUNT_HINT = 'Inês, near the portal path on the south side.';
export const HUNT_DONE = { artifact: ['Tools of the age of sail', 'A sail, a compass, an almanac, a stone pillar and a cannon. Borrowed, improved, and pointed at the world.'], kid: 'ines', bubble: 'All five! Inês will want to hear about this. Go and tell her.' };
