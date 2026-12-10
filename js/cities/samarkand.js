// Level 2 · City 1: Samarkand, Timurid Empire, 1404 CE
// AP World History: Modern, Topic 2.1 The Silk Roads
// Structure: opening film → 2 big puzzles (Pack the Caravan, the Blue Tiles) + 2 game shows, plus the inventions hunt.
import { buildSamarkand } from './samarkand-world.js';
import { packCaravan, blueTiles } from '../puzzles7.js';
import { quizShow } from '../quizshow.js';

export const buildWorld = buildSamarkand;
export const MUSIC = { intro: 'audio/music/samarkand-intro.mp3', walk: 'audio/music/samarkand-walk.mp3' };
export const VOICES = { ahmad: 200, host: 320, ustad: 180, timur: 150, clavijo: 230, fuan: 260, gopal: 220, zainab: 380, hovhannes: 190, dilnoza: 460 };
export const LOWER = ['caravanserai', 'caravan', 'luxury goods', 'flying cash'];
export const NEXT = null;
export const START_HINT = 'The <b>!</b> marks your mission. Khwaja Ahmad the merchant is at the gate of the caravanserai, south-east of the bazaar.';
export const GAMES = { pack: p => packCaravan(p), tiles: p => blueTiles(p), quiz1: () => quizShow(QUIZ1), final: () => quizShow(QUIZ_FINAL) };
export const GAME_NAMES = { pack: 'Pack the Caravan', tiles: 'The Blue Tiles', quiz1: 'Time Trivia: Samarkand Round 1', final: 'Time Trivia: Samarkand Grand Final' };

export const WARDROBE = [
  { id: 'merchant', name: 'Silk Road merchant', note: 'A striped silk chapan (padded robe) and a tall felt hat, for long journeys and cold desert nights.', boy: { shirt: 0x2e6fb5, pants: 0x1a2a4a, robe: true, belt: 0xd4a017, hat: 'turban', hatColor: 0xf5f0e0 }, girl: { shirt: 0xa8281c, pants: 0x5a1a1a, robe: true, belt: 0xd4a017, hat: 'veil', hatColor: 0xf1c40f } },
  { id: 'court', name: 'Timurid courtier', note: 'Gold brocade and a pointed cap, as painted in Persian miniatures of Timur\'s court.', boy: { shirt: 0xd4a017, pants: 0x2e4a7e, robe: true, belt: 0xa8281c, hat: 'crown', hatColor: 0xf5f0e0 }, girl: { shirt: 0x7a2a8a, pants: 0x3a1a4a, robe: true, belt: 0xd4a017, hat: 'crown', hatColor: 0xd4a017, hair: 'braids' } },
  { id: 'artisan', name: 'Tile maker', note: 'Plain cotton work clothes, splashed with turquoise glaze.', boy: { shirt: 0xe8dcc0, pants: 0x6a5a3a, belt: 0x1aa0c8, hat: 'cap', hatColor: 0x1aa0c8 }, girl: { shirt: 0xe8dcc0, pants: 0x6a5a3a, robe: true, belt: 0x1aa0c8, hat: 'headwrap', hatColor: 0x1aa0c8 } },
];

export const LEVEL = {
  id: 'L2-samarkand',
  title: 'Level 2 · Networks of Exchange',
  place: 'Samarkand, Timurid Empire · 1404 CE',
  currency: { name: 'tangas', label: 'Tangas', glyph: '◈', note: 'Silver coins of Timur', rate: 0.5 },
  start: { x: 0, z: 19 },
  artifactsTotal: 5,
  cityName: 'Samarkand',
};

export const GLOSSARY = {
  'silkroads': { term: 'Silk Roads', def: 'Overland trade routes linking China, Central Asia, Persia, India and the Mediterranean. Goods, ideas, religions and diseases all traveled along them.', vi: 'Con đường Tơ lụa' },
  'caravanserai': { term: 'Caravanserai', def: 'A roadside inn with a walled courtyard where merchants, animals and goods could rest safely, usually about a day\'s journey apart.', vi: 'trạm lữ hành caravanserai' },
  'caravan': { term: 'Caravan', def: 'A group of merchants traveling together with camels or other animals, for safety.', vi: 'đoàn lữ hành' },
  'luxurygoods': { term: 'Luxury goods', def: 'Expensive goods that are light and valuable, like silk, porcelain, spices and gems. They were worth the cost of long-distance transport.', vi: 'hàng xa xỉ' },
  'flyingcash': { term: 'Flying cash', def: 'A Chinese system of paper credit: a merchant deposited money in one place and collected it in another, so he did not have to carry heavy coins.', vi: 'tiền bay (phi tiền)' },
  'billsofexchange': { term: 'Bills of exchange', def: 'Written promises to pay money later or in another place. They worked like an early cheque and made long-distance trade easier.', vi: 'hối phiếu' },
  'timur': { term: 'Timur (Tamerlane)', def: 'A Turco-Mongol conqueror (ruled 1370 to 1405) who built an empire across Central Asia and Persia from his capital, Samarkand.', vi: 'Timur (Tamerlane)' },
  'timurid': { term: 'Timurid Empire', def: 'The empire founded by Timur, centered on Samarkand and Herat. It was famous for its architecture, art and science.', vi: 'Đế quốc Timurid' },
  'paxmongolica': { term: 'Pax Mongolica', def: '"Mongol peace": the period in the 1200s and 1300s when Mongol rule made the Silk Roads safer and trade grew.', vi: 'Hòa bình Mông Cổ' },
  'diffusion': { term: 'Cultural diffusion', def: 'The spread of ideas, beliefs, technologies and goods from one culture to another.', vi: 'sự lan tỏa văn hóa' },
  'paper': { term: 'Paper', def: 'Invented in China. Papermaking reached the Islamic world through Central Asia, and Samarkand became famous for it.', vi: 'giấy' },
  'ming': { term: 'Ming dynasty', def: 'The Chinese dynasty that ruled from 1368 to 1644, after the fall of the Mongol Yuan dynasty.', vi: 'nhà Minh' },
  'bactrian': { term: 'Bactrian camel', def: 'A two-humped camel from Central Asia, able to survive cold, heat and long stretches without water. The workhorse of the Silk Roads.', vi: 'lạc đà hai bướu' },
  'tradingcities': { term: 'Trading cities', def: 'Cities like Samarkand and Kashgar that grew rich and large because they sat on trade routes.', vi: 'các thành phố thương mại' },
};

export const CAST = {
  ahmad: { name: 'Khwaja Ahmad', title: 'Merchant of Bukhara', look: { shirt: 0x2e6fb5, pants: 0x1a2a4a, robe: true, hat: 'turban', hatColor: 0xf5f0e0, face: 'beard', belt: 0xd4a017 }, pos: [15, 18.8], face: 0, marker: '!' },
  host: { name: 'Crier Bahodir', title: 'Bazaar crier and game show host', look: { shirt: 0xd4a017, pants: 0xa8281c, robe: true, hat: 'crown', hatColor: 0xa8281c, face: 'grin', belt: 0xa8281c }, pos: [-4.6, 10], face: 0, marker: null },
  ustad: { name: 'Ustad Muhammad', title: 'Master tile maker', look: { shirt: 0xe8dcc0, pants: 0x6a5a3a, hat: 'turban', hatColor: 0x1aa0c8, face: 'beard', belt: 0x1aa0c8 }, pos: [1.9, -12.6], face: 0, marker: null },
  timur: { name: 'Timur', title: 'Amir, conqueror, ruler of Samarkand (age 68)', look: { shirt: 0xd4a017, pants: 0x5a1a1a, robe: true, hat: 'crown', hatColor: 0xf5f0e0, face: 'stern', belt: 0xa8281c }, pos: [-15, 18.6], face: 0, marker: null },
  clavijo: { name: 'Ruy González de Clavijo', title: 'Ambassador of the King of Castile', look: { shirt: 0x1b1b1b, pants: 0x1b1b1b, robe: true, hat: 'cap', hatColor: 0x1b1b1b, face: 'beard', belt: 0xd4a017 }, pos: [-11.6, 18], face: -0.5, marker: null },
  fuan: { name: 'Fu An', title: 'Envoy of the Ming emperor', look: { shirt: 0xa8281c, pants: 0x1b1b1b, robe: true, hat: 'futou', hatColor: 0x1b1b1b, face: 'worried', belt: 0xd4a017 }, pos: [-18.4, 17.2], face: 0.5, marker: null },
  gopal: { name: 'Gopal', title: 'Elephant keeper from Delhi', look: { shirt: 0xf5f0e0, pants: 0xd35400, hat: 'turban', hatColor: 0xd35400, face: 'smile', belt: 0xa8281c }, pos: [-20.4, 16.4], face: 0, marker: null },
  zainab: { name: 'Zainab', title: 'Papermaker', look: { shirt: 0x6aa84a, pants: 0x3a4a2a, robe: true, hat: 'veil', hatColor: 0xf5f0e0, face: 'smile', belt: 0x5a3a1a }, pos: [-16.2, -9], face: 0, marker: null },
  hovhannes: { name: 'Hovhannes', title: 'Armenian merchant', look: { shirt: 0x5a2a1a, pants: 0x1b1b1b, robe: true, hat: 'cap', hatColor: 0x1b1b1b, face: 'beard', belt: 0xc8973a }, pos: [9, 1.4], face: -0.5, marker: null },
  dilnoza: { name: 'Little Dilnoza', title: 'Curious kid', look: { shirt: 0x7a2a8a, pants: 0x1aa0c8, hat: 'none', hair: 'braids', hairColor: 0x1b1410, face: 'grin' }, pos: [1.8, 15.6], face: 0, marker: '?' },
};

export const OBJECTIVE_START = 'Find Khwaja Ahmad at the gate of the caravanserai (south-east).';

export const CINEMATIC = [
  { type: 'image', audio: 'audio/l2a/cine1.mp3', dur: 12.9, text: 'Samarkand, 1404. For centuries, this city has stood at the crossroads of the Silk Roads, the trade routes that link China with Persia, India and the Mediterranean.',
    imgs: [{ file: 'Shohi-Zinda_majmuasi_(Shah-i-Zinda,_Шахи-Зинда).jpg', kb: 'zoomIn', credit: 'The tombs of Shah-i-Zinda, Samarkand. Photo: Petar Milošević, CC BY-SA 4.0.' }] },
  { type: 'image', audio: 'audio/l2a/cine2.mp3', dur: 10.0, text: 'Camel caravans carry silk, porcelain, spices and paper from city to city. Merchants rest at walled inns called caravanserais.',
    imgs: [
      { file: 'Caravane_sur_la_Route_de_la_soie_-_Atlas_catalan.jpg', kb: 'panRight', credit: 'A caravan on the Silk Road, Catalan Atlas, 1375. Public domain.' },
      { file: 'Rabati_Malik_caravanserai_03.jpg', kb: 'zoomIn', credit: 'The gate of Rabati Malik caravanserai, Uzbekistan. Photo: Bernard Gagnon, CC0.' },
    ] },
  { type: 'image', audio: 'audio/l2a/cine3.mp3', dur: 9.6, text: 'The city is ruled by Timur, a Turco-Mongol conqueror who has fought his way from India to Anatolia, leaving ruined cities behind him.',
    imgs: [{ file: 'Timur,_forensic_reconstruction_by_Gerasimov_(1941).png', kb: 'zoomIn', contain: true, bg: '#2a2a2a', credit: 'Timur\'s face, reconstructed from his skull by Mikhail Gerasimov, 1941. CC BY-SA 4.0.' }] },
  { type: 'image', audio: 'audio/l2a/cine4.mp3', dur: 9.9, text: 'With the wealth and craftsmen he seized, he is turning Samarkand into the most beautiful city in Asia, covered in turquoise tiles.',
    imgs: [
      { file: 'Southern_dome_of_Bibi-Khanym_Mosque,_Samarkand,_Uzbekistan_(2025).jpg', kb: 'zoomIn', credit: 'The Bibi-Khanym Mosque, Samarkand. Photo: Petar Milošević, CC BY-SA 4.0.' },
    ] },
  { type: 'image', audio: 'audio/l2a/cine5.mp3', dur: 8.1, text: 'This year, ambassadors have come from Spain and from Ming China. Everyone wants to know what Timur will do next.',
    imgs: [{ file: 'Gur-e_Amir_01.jpg', kb: 'panRight', credit: 'Gur-e-Amir, Timur\'s tomb, Samarkand. Photo: Bgag, CC0.' }] },
  { type: 'game', audio: 'audio/l2a/cine6.mp3', dur: 4.0, text: 'Now walk into the bazaar. Welcome to Samarkand.',
    from: [0, 26, 40], to: [0, 9, 30], look: [0, 1, 19], lookTo: [0, 1, 19] },
];

export const INTRO = [
  { title: 'Welcome to Samarkand', body: 'Level 2 is about <b>networks</b>: what moved between places, and what changed because of it. Tap <span class="term" data-k="silkroads">underlined words</span> for definitions and the Vietnamese.<br><br>The money here is the silver <b>tanga</b>.', astro: 'Level 2! Same centuries as before, but this time we follow the goods. The Silk Roads first. I have always wanted to see Samarkand. I am, after all, a Central Asian instrument at heart.' },
];

export function quests(api) {
  const { say, astro, flag, artifact, objective, marker, portal, play } = api;
  return {
    async ahmad() {
      if (flag('packDone')) { await say('ahmad', 'My caravans are on the road! Go and enjoy the bazaar. Bahodir the crier is running his game at the Chorsu.'); return; }
      if (api.progressOf('pack')) await say('ahmad', 'Back to the loading yard? Good. The camels are grumbling.');
      else {
        await say('ahmad', 'Peace be upon you, traveler! I am Khwaja Ahmad of Bukhara. Three caravans leave tomorrow, west toward Persia, and my chief packer has run off to watch the elephants.');
        await astro('A {{caravan}} on the {{silkroads|Silk Roads}} rarely went the whole way from China to Europe. Goods passed from merchant to merchant, city to city.');
        await say('ahmad', 'Every camel can carry only so much. Fill them with the wrong goods and we cross the desert for nothing. Can you find the best load?');
        await astro('It is a packing puzzle. Each good has a weight in loads and a value in silver. Get the best possible profit. Three caravans. You can leave and come back.');
      }
      const r = await play('pack');
      if (r.exited) { await say('ahmad', 'Rest, then. The road west will still be there tomorrow. Probably.'); return; }
      flag('packDone', true); marker('ahmad', null);
      artifact('Caravan bill of lading', 'A list of goods for a Silk Road caravan: musk, saffron, silk and lapis. Light, valuable, and worth the journey.');
      await say('ahmad', 'Magnificent! Musk and saffron, silk and lapis: light as feathers, worth a fortune. Now go and enjoy yourself. Bahodir the crier is running a game in the bazaar.');
      await astro('Notice the pattern: {{luxurygoods|luxury goods}}. Heavy, cheap goods almost never crossed the whole Silk Roads. It was too far.');
      objective('Go to the domed bazaar (Chorsu) and find Bahodir the crier by his platform.');
      marker('host', '!');
    },
    async host() {
      if (flag('packDone') && !flag('quiz1Done')) {
        await say('host', 'Merchants! Travelers! Thieves (you know who you are)! Gather round the Chorsu for Astro\'s Time Trivia! Prizes in silver!');
        const r = await play('quiz1');
        if (r.exited) { await say('host', 'Running away? In Samarkand, even the pigeons finish what they start.'); return; }
        flag('quiz1Done', true); marker('host', null);
        artifact('Bazaar weight', 'A bronze weight used by bazaar inspectors to check that merchants\' scales were honest.');
        await say('host', 'Bravo! Now, a favor. Ustad Muhammad, the master tile maker, is shouting at the sky outside the great mosque. A dust storm knocked his tiles loose. You will find him at the giant gateway to the north.');
        objective('Find Ustad Muhammad at the gateway of the Bibi-Khanym Mosque (north).');
        marker('ustad', '!');
        return;
      }
      await say('host', 'Silk from China! Glass from Syria! Furs from Russia! Horses from the steppe! Everything in the world comes to the Chorsu, and I shout about all of it.');
    },
    async ustad() {
      if (flag('tilesDone')) { await say('ustad', 'The tiles are back. Now the Amir wants to see you in his garden, in the south-west. Do not keep him waiting. Nobody keeps Timur waiting.'); return; }
      if (!flag('quiz1Done')) { await say('ustad', 'Turquoise from glaze, blue from lapis and cobalt, gold from the sun. Do not touch anything. Please.'); return; }
      if (api.progressOf('tiles')) await say('ustad', 'Back to the tiles? Good. The storm is gone, but the mess is not.');
      else {
        await say('ustad', 'A storm! A storm, in a season with no storms! Half my tile panels have slipped, and the Amir is coming to inspect the mosque. If he sees this, my head will be the next decoration.');
        await astro('He is not entirely joking. {{timur|Timur}} was famous for his temper, and he once had the builders of a gateway punished for making it too small.');
        await say('ustad', 'Slide the tiles back until each panel is whole. Quickly, quickly!');
      }
      const r = await play('tiles');
      if (r.exited) { await say('ustad', 'Go, but come back soon. The Amir is never late.'); return; }
      flag('tilesDone', true); marker('ustad', null);
      artifact('Turquoise tile', 'A glazed tile from Samarkand. The blue came from cobalt, some of it traded from far away along the same routes as silk.');
      await say('ustad', 'Saved! You have hands like a master. The Amir has heard of you, by the way. He wants to see you in his garden. In the south-west. Now.');
      objective('Go to Timur\'s garden of silk tents (south-west).');
      marker('timur', '!');
    },
    async timur() {
      if (flag('finalDone')) { await say('timur', 'Go. And remember that you met Timur.'); return; }
      if (!flag('tilesDone')) { await say('clavijo', 'I would not approach the Amir without an invitation, friend. Even the Chinese envoy waits.'); return; }
      if (!flag('timurTalked')) {
        flag('timurTalked', true);
        await say('timur', 'So you are the stranger who packs caravans and fixes tiles. I am Timur. I have taken Herat, Baghdad, Delhi, Damascus. I have captured the Ottoman sultan himself.');
        await astro('This is true, and it is not a joke. Timur\'s armies killed huge numbers of people. Cities that resisted, like Isfahan and Delhi, were massacred. Historians estimate millions died in his wars.');
        await say('timur', 'And I bring the best of every land here: builders from Persia, weavers from Damascus, elephants from India, and scholars from everywhere. Samarkand shall be the jewel of the world.');
        await say('timur', 'My crier tells me you play a game of questions. Very well. Entertain me. And, ambassadors: pay attention.');
      }
      const r = await play('final');
      if (r.exited) { await say('timur', 'You leave before I dismiss you? Bold. Come back when you are ready.'); return; }
      flag('finalDone', true); marker('timur', null);
      artifact('Timurid silver tanga', 'A silver coin of Timur, used by merchants across his empire.');
      await astro('A few months later, in the winter of 1405, Timur set out to invade Ming China. He died on the way. His empire split up, but his grandson Ulugh Beg made Samarkand a great center of astronomy. The portal is open at the south end of the main road.');
      objective('Walk into the time portal at the south end of the main road.');
      portal();
    },
    async clavijo() {
      await say('clavijo', 'Ruy González de Clavijo, ambassador of King Henry of Castile. We traveled fifteen months to reach this court. Spain hopes Timur will be an ally against the Ottomans.');
      await say('clavijo', 'I am writing everything down. The markets here have silk, musk, rubies and rhubarb from China, leather and linen from Russia. I have never seen such riches.');
      await astro('Clavijo\'s diary is one of the best eyewitness sources on Samarkand. European rulers knew about Central Asia through travelers like him, and Marco Polo before him.');
    },
    async fuan() {
      await say('fuan', 'I am Fu An, envoy of the Ming emperor. I came to ask Timur to send tribute to China. Instead, he has kept me here for years. He says China should send tribute to him.');
      await astro('The {{ming|Ming}} expected every foreign ruler to accept the emperor\'s superiority. Timur refused, and planned to invade China. A clash of two proud empires.');
    },
    async gopal() {
      await say('gopal', 'These elephants walked all the way from Delhi. The Amir captured them when he sacked the city, and me with them. They help build the mosque: they can pull a stone that forty men cannot.');
      await astro('Timur took craftsmen, artists and animals from conquered cities to Samarkand. Forced movement of people is another way ideas and skills spread.');
    },
    async zainab() {
      await say('zainab', 'Samarkand paper is the finest in the world. We beat linen rags and hemp into pulp, press it, dry it and polish it with stones.');
      await say('zainab', 'They say Chinese prisoners taught the secret here centuries ago, after a great battle. From Samarkand, papermaking spread to Baghdad, then Cairo, then Spain.');
      await astro('The story links papermaking to Chinese prisoners after the Battle of Talas in 751. Historians debate the details, but {{paper}} certainly spread from China westward through Central Asia. That is {{diffusion|cultural diffusion}}.');
    },
    async hovhannes() {
      await say('hovhannes', 'Barev! I am Hovhannes, an Armenian merchant. Christians, Muslims, Jews and Buddhists all trade on these roads. A good contract is a good contract, whatever your faith.');
      await say('hovhannes', 'I never carry much silver. I deposit money with a partner in Tabriz and he writes me a paper, a sakk. I show it in Samarkand and get paid. No bandits can steal a promise.');
      await astro('Merchants across Afro-Eurasia used {{billsofexchange|bills of exchange}} like this. China had its own version, {{flyingcash|flying cash}}. The Persian word "chak" may even be the origin of the English word "cheque".');
    },
    async dilnoza() {
      if (flag('huntDone')) { await say('dilnoza', 'You found them ALL! I am going to be a caravan master. With my own camel. Called Astro.'); return; }
      if (flag('huntStarted')) { await say('dilnoza', `You have found ${api.inventionsFound()} of 5! Use the radar. More bars means closer!`); return; }
      marker('dilnoza', null);
      await say('dilnoza', 'Hello! I hid five treasures of the Silk Roads around Samarkand. Can you find them before the caravans leave?');
      await astro('A camel is being named after me. I have mixed feelings. Radar on.');
      flag('huntStarted', true);
      api.startHunt();
    },
  };
}

export const QUIZ1 = {
  title: 'Samarkand Round 1 · The Silk Roads',
  subtitle: 'Live from the Chorsu bazaar, Samarkand, 1404',
  time: 25,
  friend: { name: 'Khwaja Ahmad' },
  questions: [
    { q: 'Why did the Silk Roads mostly carry luxury goods like silk, spices and gems?', options: [{ t: 'They were light and valuable, so worth the long and costly journey', ok: true }, { t: 'Heavy goods were banned by the Mongols' }, { t: 'Only kings and their officials were allowed to trade across borders' }, { t: 'Heavy goods were banned by the Mongol khans who controlled the routes' }], why: '{{luxurygoods|Luxury goods}} had high value for their weight.' },
    { q: 'What was a caravanserai?', options: [{ t: 'A walled roadside inn where caravans could rest safely', ok: true }, { t: 'A two-humped camel bred for crossing the cold deserts' }, { t: 'A Silk Road tax collector' }, { t: 'A Persian warship that guarded the Caspian Sea coast' }], why: '{{caravanserai|Caravanserais}} were often about a day\'s journey apart.' },
    { q: 'How did bills of exchange and "flying cash" help merchants?', options: [{ t: 'Merchants could pay or be paid in distant places without carrying heavy coins', ok: true }, { t: 'They let merchants avoid all taxes' }, { t: 'They were used to buy camels only' }, { t: 'They replaced trade with a system of gifts between friendly rulers and their courts' }], why: 'Early forms of credit made long-distance trade safer and easier.' },
    { q: 'Papermaking spread from China to the Islamic world mainly through...', options: [{ t: 'Central Asia, especially Samarkand', ok: true }, { t: 'Europe, through Venetian merchants' }, { t: 'The sea route through Southeast Asia' }, { t: 'West Africa, across the Sahara' }], why: 'Samarkand paper was famous; the technology spread to Baghdad, Cairo and Spain.' },
    { q: 'The Silk Roads connected...', options: [{ t: 'China, Central Asia, Persia, India and the Mediterranean', ok: true }, { t: 'Europe and the Americas' }, { t: 'Only China, Korea and Japan, across the eastern seas' }, { t: 'West Africa and the Mediterranean, across the Sahara' }], why: 'A network across Eurasia, not a single road.' },
    { q: 'Which religion spread from India into Central Asia and China along the Silk Roads?', options: [{ t: 'Buddhism', ok: true }, { t: 'Christianity' }, { t: 'Shinto' }, { t: 'Inca sun worship' }], why: 'Monks and merchants carried Buddhism along the routes, centuries before 1200.' },
    { q: 'In the 1200s and 1300s, trade on the Silk Roads grew because...', options: [{ t: 'Mongol rule made the routes safer (the Pax Mongolica)', ok: true }, { t: 'China stopped producing silk, so merchants searched for it elsewhere' }, { t: 'The routes were moved to the sea' }, { t: 'China stopped producing silk' }], why: 'The {{paxmongolica|Pax Mongolica}} protected merchants across a huge empire.' },
    { q: 'Cities like Samarkand and Kashgar grew large and rich because...', options: [{ t: 'They were important stops on the trade routes', ok: true }, { t: 'They were capitals of the Roman Empire' }, { t: 'They had rich gold and silver mines nearby' }, { t: 'They were busy ports on the Indian Ocean coast' }], why: 'Trade made {{tradingcities|trading cities}} wealthy and diverse.' },
  ],
};

export const QUIZ_FINAL = {
  title: 'Samarkand Grand Final',
  subtitle: 'Live from Timur\'s garden',
  time: 30,
  friend: { name: 'Hovhannes' },
  questions: [
    { q: 'Timur (Tamerlane) was...', options: [{ t: 'A Turco-Mongol conqueror who built an empire across Central Asia and Persia', ok: true }, { t: 'A Chinese emperor of the Ming dynasty who sent treasure fleets to the Indian Ocean' }, { t: 'A Venetian merchant who traveled to China' }, { t: 'The founder of the Inca Empire' }], why: '{{timur|Timur}} claimed to restore the Mongol empire of Genghis Khan.' },
    { q: 'Which BEST explains why Silk Road trade encouraged the growth of new financial tools?', options: [{ t: 'Long distances and dangerous routes made carrying coins risky, so merchants used credit', ok: true }, { t: 'Merchants had no need for money' }, { t: 'Governments banned coins' }, { t: 'Paper was not yet invented' }], why: 'Bills of exchange and flying cash reduced risk.' },
    { q: 'Besides goods, what else spread along the Silk Roads?', options: [{ t: 'Religions, technologies, ideas and diseases', ok: true }, { t: 'Only silk, because nothing else was allowed' }, { t: 'Nothing but horses for the armies of China' }, { t: 'Only people, never ideas' }], why: '{{diffusion|Cultural diffusion}}: Buddhism, Islam, paper, gunpowder, and later the Black Death.' },
    { q: 'Gunpowder, invented in China, spread west across Eurasia mainly through...', options: [{ t: 'Mongol conquests and trade contacts', ok: true }, { t: 'The trans-Saharan caravan trade' }, { t: 'Viking voyages to America' }, { t: 'Arab sailors in the Indian Ocean' }], why: 'Contact and conquest moved military technology across Eurasia.' },
    { q: 'How did the Silk Roads mainly differ from Indian Ocean trade?', options: [{ t: 'Overland routes carried light luxury goods; sea routes could carry much larger, heavier cargo', ok: true }, { t: 'The Silk Roads carried more bulk goods than ships' }, { t: 'Only the Silk Roads used credit' }, { t: 'Indian Ocean trade did not exist before 1500' }], why: 'Comparison: ships could carry far more, more cheaply.' },
    { q: 'Why did states and rulers support trade by building caravanserais and roads?', options: [{ t: 'Trade brought them taxes, wealth and luxury goods', ok: true }, { t: 'Merchants forced them to, by refusing to pay any taxes' }, { t: 'It was required by religious leaders in every region' }, { t: 'Merchants paid for everything themselves' }], why: 'States and trade grew together: more trade meant more revenue.' },
    { q: 'Demand in Europe and the Middle East for Chinese goods like silk and porcelain encouraged...', options: [{ t: 'Chinese production of these goods to grow, sometimes specifically for export', ok: true }, { t: 'China to stop making porcelain' }, { t: 'Europe to conquer China and take control of its workshops in the 1300s' }, { t: 'The end of the Silk Roads' }], why: 'Global demand changed production in China.' },
    { q: 'Which group was NOT part of Silk Road trade?', options: [{ t: 'The Inca of South America', ok: true }, { t: 'Armenian merchants' }, { t: 'Persian and Sogdian merchants' }, { t: 'Chinese silk merchants' }], why: 'The Americas were not yet connected to Afro-Eurasia.' },
    { source: { h: 'Source: Ruy González de Clavijo, ambassador of Castile, describing Samarkand in 1404 (paraphrased)', text: '"Samarkand is very rich in goods from distant lands. From Russia and Tartary come leather and linen; from China come silks, the finest in the world, and musk, rubies, diamonds, pearls and rhubarb."' }, q: 'The source best shows that Samarkand was...', options: [{ t: 'A major hub where goods from many regions met', ok: true }, { t: 'An isolated city with little trade' }, { t: 'A port city on the coast of the Atlantic Ocean' }, { t: 'A colony of Castile, ruled by a Spanish governor' }], why: 'Goods from Russia, China and beyond met in Samarkand\'s markets.' },
    { source: { h: 'Same source', text: '"...silks, the finest in the world..."' }, q: 'Why might Clavijo, a European ambassador, emphasize Samarkand\'s riches?', options: [{ t: 'To impress his king with how powerful a possible ally Timur was', ok: true }, { t: 'Because he was Timur\'s own historian' }, { t: 'Because he had lived in Samarkand all his life and loved it' }, { t: 'To convince people not to trade with Asia' }], why: 'Sourcing: purpose and audience. He was writing for the King of Castile.' },
  ],
};

export function journal(state) {
  const f = state.flags;
  return [
    { done: f.packDone, started: true, name: 'Big puzzle: Pack the Caravan', hint: 'Khwaja Ahmad, at the caravanserai gate.', game: 'pack' },
    { done: f.quiz1Done, started: f.packDone, name: 'Game show: Samarkand Round 1', hint: f.packDone ? 'Crier Bahodir, by the bazaar.' : 'Locked.', game: 'quiz1' },
    { done: f.tilesDone, started: f.quiz1Done, name: 'Big puzzle: The Blue Tiles', hint: f.quiz1Done ? 'Ustad Muhammad, at the Bibi-Khanym gateway.' : 'Locked.', game: 'tiles' },
    { done: f.finalDone, started: f.tilesDone, name: 'Game show: Samarkand Grand Final', hint: f.tilesDone ? 'Timur, in his garden (south-west).' : 'Locked.', game: 'final' },
  ];
}
export const RESULTS = [['pack', 'Pack the Caravan'], ['quiz1', 'Time Trivia Round 1'], ['tiles', 'The Blue Tiles'], ['final', 'Grand Final']];
export const LEARNED = 'The {{silkroads|Silk Roads}} carried mostly {{luxurygoods|luxury goods}}, because they were light and valuable. {{caravanserai|Caravanserais}}, {{billsofexchange|bills of exchange}} and {{flyingcash|flying cash}} made trade safer, and {{tradingcities|trading cities}} like Samarkand grew rich. The {{paxmongolica|Pax Mongolica}} protected trade. Religions, {{paper}}, gunpowder and diseases spread along the routes: {{diffusion|cultural diffusion}}. {{timur|Timur}} built Samarkand with the wealth and people of the lands he conquered.';

export const INVENTIONS = [
  { id: 'paper', name: 'Samarkand paper', ic: '📜', pos: [-24.6, -20], text: 'Paper, invented in China, was made in Samarkand from at least the 700s and 800s. It spread to Baghdad, Cairo and Spain, and changed how the Islamic world kept records and books.' },
  { id: 'sakk', name: 'The sakk (cheque)', ic: '🧾', pos: [24.4, -4], text: 'A written order to pay money in another city. Merchants used them to avoid carrying coins. The word may be the ancestor of "cheque".' },
  { id: 'caravanserai', name: 'Caravanserai', ic: '🏰', pos: [21.6, 20], text: 'Walled inns with stables, rooms and a central courtyard, often built by rulers about a day apart. Safety for merchants meant more trade, and more taxes.' },
  { id: 'gunpowder', name: 'Gunpowder', ic: '💥', pos: [-25.4, 6], text: 'Invented in China, gunpowder spread west with the Mongols. By Timur\'s time, armies from China to Europe were experimenting with guns and cannons.' },
  { id: 'camel', name: 'The Bactrian camel', ic: '🐫', pos: [24.6, 24.6], text: 'Two humps of fat, thick winter fur, and the ability to drink a huge amount at once. Without these camels, the Silk Roads could not have crossed the deserts and mountains of Central Asia.' },
];
export const HUNT_HINT = 'Little Dilnoza, near the south end of the main road.';
export const HUNT_DONE = { artifact: ['Silk Road treasures', 'Paper, a cheque, a caravanserai, gunpowder and a camel. Everything you need to connect a continent.'], kid: 'dilnoza', bubble: 'All five! Little Dilnoza will want to hear about this. Go and tell her.' };
