// Level 2 · City 3: Calicut, Indian Ocean, 1407 CE
// AP World History: Modern, Topic 2.3 Exchange in the Indian Ocean
// Structure: opening film → 2 big puzzles (Ride the Monsoon, the Pepper Steelyard) + 2 game shows, plus the inventions hunt.
import { buildCalicut } from './calicut-world.js';
import { rideMonsoon, pepperSteelyard } from '../puzzles9.js';
import { quizShow } from '../quizshow.js';

export const buildWorld = buildCalicut;
export const MUSIC = { intro: 'audio/music/calicut-intro.mp3', walk: 'audio/music/calicut-walk.mp3' };
export const VOICES = { nakhoda: 170, host: 300, koya: 220, zhenghe: 160, zamorin: 190, lakhmi: 340, fatuma: 380, yosef: 250, wang: 270, qadi: 200, ammu: 470 };
export const LOWER = ['monsoon', 'dhow', 'junk', 'lateen', 'entrepot'];
export const NEXT = null;
export const START_HINT = 'The <b>!</b> marks your mission. Nakhoda Ibrahim, a ship captain, is waiting at the pier on the beach (west).';
export const GAMES = { monsoon: p => rideMonsoon(p), steel: p => pepperSteelyard(p), quiz1: () => quizShow(QUIZ1), final: () => quizShow(QUIZ_FINAL) };
export const GAME_NAMES = { monsoon: 'Ride the Monsoon', steel: 'The Pepper Steelyard', quiz1: 'Time Trivia: Calicut Round 1', final: 'Time Trivia: Calicut Grand Final' };

export const WARDROBE = [
  { id: 'malabar', name: 'Malabar local', note: 'A white cotton mundu (wrapped cloth) with a gold border. In the heat of Kerala, men often wore nothing on top.', boy: { shirt: 'skin', pants: 0xf5f0e0, belt: 0xd4a017, hat: 'none' }, girl: { shirt: 0xf5f0e0, pants: 0xf5f0e0, robe: true, belt: 0xd4a017, hat: 'none', hair: 'bun' } },
  { id: 'arab', name: 'Arab merchant', note: 'A long robe and a turban or head cloth, as worn by traders from Aden, Hormuz and Oman.', boy: { shirt: 0xf5f0e0, pants: 0xe8dcc0, robe: true, belt: 0x2e6fb5, hat: 'turban', hatColor: 0xf5f0e0 }, girl: { shirt: 0x2e4a7a, pants: 0x1a2a4a, robe: true, belt: 0xd4a017, hat: 'veil', hatColor: 0x1b1b1b } },
  { id: 'sailor', name: 'Ming sailor', note: 'A cotton jacket and cap, like the 27,000 men of Zheng He\'s treasure fleet.', boy: { shirt: 0x3d5a80, pants: 0x1a2a3a, belt: 0x1b1b1b, hat: 'futou', hatColor: 0x1b1b1b }, girl: { shirt: 0x3d5a80, pants: 0x1a2a3a, belt: 0x1b1b1b, hat: 'conical', hatColor: 0xc9a35a } },
];

export const LEVEL = {
  id: 'L2-calicut',
  title: 'Level 2 · Networks of Exchange',
  place: 'Calicut, Indian Ocean · 1407 CE',
  currency: { name: 'fanams', label: 'Gold fanams', glyph: '●', note: 'Tiny gold coins of the Malabar coast', rate: 0.5 },
  start: { x: 0, z: 19 },
  artifactsTotal: 5,
  cityName: 'Calicut',
};

export const GLOSSARY = {
  'monsoon': { term: 'Monsoon', def: 'Seasonal winds of the Indian Ocean. They blow from the south-west in summer and from the north-east in winter, so sailors could plan voyages in both directions.', vi: 'gió mùa' },
  'dhow': { term: 'Dhow', def: 'A sailing ship of the Indian Ocean with a triangular lateen sail, built by Arab, Indian and Swahili shipwrights. Its planks were often sewn together with coconut rope.', vi: 'thuyền buồm dhow' },
  'junk': { term: 'Junk', def: 'A Chinese ship with stiff sails strengthened by bamboo battens, a stern rudder and watertight compartments.', vi: 'thuyền mành (junk)' },
  'lateen': { term: 'Lateen sail', def: 'A triangular sail on a long angled yard. It lets a ship sail closer to the wind than a square sail.', vi: 'buồm tam giác (latin)' },
  'entrepot': { term: 'Entrepôt', def: 'A port city where goods from many places are brought, traded and shipped on again. Calicut and Malacca were great entrepôts.', vi: 'cảng trung chuyển' },
  'zhenghe': { term: 'Zheng He', def: 'A Muslim eunuch admiral of Ming China who led seven huge naval voyages across the Indian Ocean between 1405 and 1433.', vi: 'Trịnh Hòa' },
  'ming': { term: 'Ming dynasty', def: 'The Chinese dynasty (1368 to 1644) that replaced the Mongol Yuan. Its third emperor, Yongle, sent out Zheng He\'s fleets.', vi: 'nhà Minh' },
  'tribute': { term: 'Tribute system', def: 'China\'s way of handling foreign relations: other rulers sent gifts and recognized the emperor, and in return received rich gifts and the right to trade.', vi: 'hệ thống triều cống' },
  'diaspora': { term: 'Diasporic communities', def: 'Groups of people living far from their homeland, like Arab and Persian merchants in India or Gujarati traders in East Africa. They spread goods, languages and religions.', vi: 'cộng đồng hải ngoại' },
  'swahili': { term: 'Swahili', def: 'The coastal culture and language of East Africa, a blend of Bantu African roots with Arabic and Persian words, shaped by Indian Ocean trade.', vi: 'người/tiếng Swahili' },
  'zamorin': { term: 'Zamorin', def: 'The title of the Hindu rulers of Calicut, who grew rich by protecting and taxing foreign merchants.', vi: 'Zamorin (vua Calicut)' },
  'compass': { term: 'Magnetic compass', def: 'A magnetized needle that points north. Invented in China and used by Indian Ocean sailors to navigate out of sight of land.', vi: 'la bàn' },
  'astrolabe': { term: 'Astrolabe', def: 'An instrument for measuring the height of the sun or stars, which tells a sailor his latitude. Improved in the Islamic world.', vi: 'thước trắc tinh (astrolabe)' },
};

export const CAST = {
  nakhoda: { name: 'Nakhoda Ibrahim', title: 'Ship captain from Aden', look: { shirt: 0xf5f0e0, pants: 0xe8dcc0, robe: true, hat: 'turban', hatColor: 0x2e6fb5, face: 'beard', belt: 0x2e6fb5 }, pos: [-18.4, 1.2], face: Math.PI / 2, marker: '!' },
  host: { name: 'Raman the Auctioneer', title: 'Loudest voice in the pepper market, and game show host', look: { shirt: 0xf2c230, pants: 0xf5f0e0, face: 'grin', belt: 0xd4a017, hat: 'headwrap', hatColor: 0xa8281c }, pos: [0, -1.4], face: 0, marker: null },
  koya: { name: 'Koya', title: 'Mappila Muslim pepper broker', look: { shirt: 0xf5f0e0, pants: 0x2f8a4a, face: 'smile', belt: 0xd4a017, hat: 'cap', hatColor: 0xf5f0e0 }, pos: [-9, -8.6], face: 0, marker: null },
  zhenghe: { name: 'Admiral Zheng He', title: 'Commander of the Ming treasure fleet', look: { shirt: 0xa8281c, pants: 0x3a1a1a, robe: true, hat: 'futou', hatColor: 0x1b1b1b, face: 'stern', belt: 0xd4a017 }, pos: [-10.8, -3.6], face: -Math.PI / 2, marker: null },
  zamorin: { name: 'The Zamorin', title: 'Hindu king of Calicut', look: { shirt: 0xf2c230, pants: 0xf5f0e0, face: 'beard', belt: 0xd4a017, hat: 'crown', hatColor: 0xd4a017 }, pos: [12, -7.6], face: 0, marker: null },
  lakhmi: { name: 'Lakhmidas', title: 'Gujarati banker from Cambay', look: { shirt: 0xf5f0e0, pants: 0xf5f0e0, robe: true, face: 'smile', belt: 0xa8281c, hat: 'turban', hatColor: 0xa8281c }, pos: [6.2, 1.2], face: 0, marker: null },
  fatuma: { name: 'Mwana Fatuma', title: 'Swahili trader from Kilwa', look: { shirt: 0x7a2a8a, pants: 0x3a1a4a, robe: true, face: 'smile', belt: 0xd4a017, hat: 'headwrap', hatColor: 0xd4a017 }, pos: [-6, 1.2], face: 0, marker: null },
  yosef: { name: 'Yosef', title: 'Jewish merchant of the Malabar coast', look: { shirt: 0x2e4a7a, pants: 0x1a2a4a, robe: true, face: 'beard', belt: 0xe8dcc0, hat: 'cap', hatColor: 0x1b1b1b }, pos: [10.6, 1.2], face: 0, marker: null },
  wang: { name: 'Wang', title: 'Sailor of the treasure fleet', look: { shirt: 0x3d5a80, pants: 0x1a2a3a, face: 'grin', belt: 0x1b1b1b, hat: 'conical', hatColor: 0xc9a35a }, pos: [-19.6, 6], face: Math.PI / 2, marker: null },
  qadi: { name: 'Qadi Sulaiman', title: 'Judge of the Muslim community', look: { shirt: 0xf5f0e0, pants: 0xf5f0e0, robe: true, face: 'beard', belt: 0x2f8a4a, hat: 'turban', hatColor: 0xf5f0e0 }, pos: [-8, 12.4], face: Math.PI / 2, marker: null },
  ammu: { name: 'Little Ammu', title: 'Curious kid', look: { shirt: 0xd4a017, pants: 0xa8281c, robe: true, face: 'grin', hat: 'none', hair: 'braids' }, pos: [1.8, 16], face: 0, marker: '?' },
};

export const OBJECTIVE_START = 'Find Nakhoda Ibrahim at the pier on the beach (west).';

export const CINEMATIC = [
  { type: 'image', audio: 'audio/l2c/cine1.mp3', dur: 8.1, text: 'Calicut, 1407. On the Malabar coast of India stands the busiest port of the Indian Ocean.',
    imgs: [{ file: 'Calicut 1572 (cropped).jpg', kb: 'panRight', credit: 'Calicut, from Braun and Hogenberg\'s atlas of world cities, 1572. Public domain.' }] },
  { type: 'image', audio: 'audio/l2c/cine2.mp3', dur: 8.5, text: 'Its treasure is black pepper, grown in the green hills behind the city. Merchants come from across the world to buy it.',
    imgs: [{ file: 'Le livre des merveilles de Marco Polo-pepper.jpg', kb: 'zoomIn', credit: 'Harvesting pepper in southern India, from the Book of Marvels, about 1410. Public domain.' }] },
  { type: 'image', audio: 'audio/l2c/cine3.mp3', dur: 11.9, text: 'They arrive on the monsoon winds, which blow one way in summer and the other way in winter. Arab, Persian, Indian and Swahili ships ride them every year.',
    imgs: [{ file: 'Indian Ocean dhows.jpg', kb: 'zoomIn', credit: 'Dhows, the traditional ships of the Indian Ocean. Photo: Rasheedhrasheed, CC BY-SA 4.0.' }] },
  { type: 'image', audio: 'audio/l2c/cine4.mp3', dur: 8.2, text: 'And this year, something new: a fleet of giant ships from Ming China, commanded by Admiral Zheng He.',
    imgs: [{ file: 'IMMH Chinese treasure ship model.jpg', kb: 'zoomIn', credit: 'Model of a Ming treasure ship. Photo: Damián Morán Dauchez, CC BY-SA 4.0.' }] },
  { type: 'image', audio: 'audio/l2c/cine5.mp3', dur: 9.3, text: 'The fleet carries silk and porcelain, and brings back gifts for the emperor. One later voyage will even bring home a giraffe from Africa.',
    imgs: [{ file: 'Tribute Giraffe with Attendant.jpg', kb: 'panDown', contain: true, bg: '#e9dfc4', credit: 'Tribute Giraffe with Attendant, after Shen Du, Ming dynasty. Public domain.' }] },
  { type: 'image', audio: 'audio/l2c/cine6.mp3', dur: 10.2, text: 'In Calicut, Hindus, Muslims, Jews and Christians live and trade side by side, under the protection of the Hindu king, the Zamorin.',
    imgs: [{ file: 'Mishkal Mosque Kozhikode.jpg', kb: 'zoomIn', credit: 'The Mishkal Mosque in Calicut, built by a merchant ship owner in the 1300s. Photo: Pradeep717, CC BY-SA 4.0.' }] },
  { type: 'game', audio: 'audio/l2c/cine7.mp3', dur: 3.4, text: 'Step ashore. Welcome to Calicut.',
    from: [-30, 22, 30], to: [0, 9, 30], look: [0, 1, 19], lookTo: [0, 1, 19] },
];

export const INTRO = [
  { title: 'Welcome to Calicut', body: 'Tap <span class="term" data-k="monsoon">underlined words</span> for definitions and the Vietnamese.<br><br>The money here is <b>gold fanams</b>, tiny gold coins. Merchants also traded with Chinese copper coins, Venetian ducats and Egyptian dinars.', astro: 'The Indian Ocean: the biggest trade network in the world right now, and nobody controls it. No empire, no navy, just merchants and the wind. Let us see how it works.' },
];

export function quests(api) {
  const { say, astro, flag, artifact, objective, marker, portal, play } = api;
  return {
    async nakhoda() {
      if (flag('monsoonDone')) { await say('nakhoda', 'My voyages are planned. Go to the market: Raman the Auctioneer is running his game, and he is louder than a storm.'); return; }
      if (api.progressOf('monsoon')) await say('nakhoda', 'Back to the charts? Good. The wind will not wait for us.');
      else {
        await say('nakhoda', 'Salaam! I am Ibrahim, nakhoda, captain, of a dhow from Aden. I must plan next year\'s voyages, and my navigator has fallen ill with fever. Can you read the winds?');
        await astro('The {{monsoon}} was the engine of Indian Ocean trade. Summer winds carried ships east to India; winter winds carried them back west to Arabia and Africa.');
        await astro('Each turn is a month. Look at the calendar at the top: the arrow shows where the wind is blowing. Sometimes the fastest plan is to wait in port. You can leave and come back.');
      }
      const r = await play('monsoon');
      if (r.exited) { await say('nakhoda', 'Rest. The sea has been here a long time; it will still be here tomorrow.'); return; }
      flag('monsoonDone', true); marker('nakhoda', null);
      artifact('Navigator\'s chart', 'A sailing guide listing the right months to leave each port. Arab navigators like Ibn Majid later wrote whole books of them.');
      await say('nakhoda', 'You have the gift! Take my chart. Now go to the market in the center of town. Raman the Auctioneer is hosting a game, and the winners get pepper.');
      objective('Go to the market in the center of town and find Raman the Auctioneer.');
      marker('host', '!');
    },
    async host() {
      if (flag('monsoonDone') && !flag('quiz1Done')) {
        await say('host', 'Merchants of every land! Arabs, Persians, Gujaratis, Swahilis, Chinese! Welcome to the pepper market of Calicut and to Astro\'s Time Trivia!');
        const r = await play('quiz1');
        if (r.exited) { await say('host', 'Leaving before the auction ends? Unheard of!'); return; }
        flag('quiz1Done', true); marker('host', null);
        artifact('A bag of pepper', 'A small bag of Malabar black pepper. In Europe, a bag like this could cost a worker several days\' wages.');
        await say('host', 'A fine merchant\'s mind! Now, go and see Koya, the pepper broker, at the warehouses to the north-west. He is weighing a huge shipment for the Chinese fleet and he needs sharp eyes.');
        objective('Find Koya the pepper broker by the warehouses (north-west).');
        marker('koya', '!');
        return;
      }
      await say('host', 'Pepper! Ginger! Cardamom! Cinnamon from Ceylon! Cotton from Gujarat! Horses from Arabia! Everything in the world comes to Calicut!');
    },
    async koya() {
      if (flag('steelDone')) { await say('koya', 'Every sack weighed fairly. The Admiral himself wants to meet you, at his stone tablet near the customs house.'); return; }
      if (!flag('quiz1Done')) { await say('koya', 'I am Koya. My people, the Mappilas, are Muslims of Malabar: our ancestors were Arab merchants who married local women, centuries ago.'); await astro('A perfect example of a {{diaspora|diasporic community}}: merchants settled abroad, married locally, and created a new culture.'); return; }
      if (api.progressOf('steel')) await say('koya', 'Back to the scales? Bismillah.');
      else {
        await say('koya', 'Ah, Raman sent you. Good. The Chinese fleet is buying more pepper than I have ever seen, and every sack must be weighed on the steelyard. One mistake and the customs officer fines us all.');
        await astro('A steelyard is a balance: weight × distance from the hook must be equal on both sides. Same idea as the Churning of the Ocean in Angkor. You can leave and come back.');
      }
      const r = await play('steel');
      if (r.exited) { await say('koya', 'Go and eat something. Weighing on an empty stomach makes for crooked beams.'); return; }
      flag('steelDone', true); marker('koya', null);
      artifact('Brass steelyard weight', 'A trader\'s weight from the Malabar coast. Honest weights were the foundation of trust between strangers.');
      await say('koya', 'Perfect! And look: the Admiral\'s men have been watching. Admiral Zheng He wants to meet you, at the stone tablet by the customs house.');
      objective('Meet Admiral Zheng He at his stone tablet near the customs house.');
      marker('zhenghe', '!');
    },
    async zhenghe() {
      if (flag('finalDone')) { await say('zhenghe', 'The fleet sails home soon. May the winds be kind to you, traveler.'); return; }
      if (!flag('steelDone')) { await say('wang', 'The Admiral is busy. He is setting up a stone tablet to honor this voyage.'); return; }
      if (!flag('zhTalked')) {
        flag('zhTalked', true);
        await say('zhenghe', 'I am Zheng He, servant of the Yongle Emperor of the great Ming. Our fleet has more than sixty great ships and twenty-seven thousand men.');
        await astro('Zheng He was a Muslim from Yunnan, captured as a boy and made a eunuch in the imperial household. He rose to command the largest fleet the world had ever seen.');
        await say('zhenghe', 'We do not come to conquer. We come to show the power of the emperor, to trade, and to invite kings to send tribute to the Dragon Throne.');
        await astro('That is the {{tribute|tribute system}}. Mostly peaceful, but not always: on a later voyage, Zheng He\'s army fought in Sri Lanka and took its king prisoner to China.');
        await say('zhenghe', 'I am raising a stone tablet here to mark our visit. But first, my clerks tell me you know much about these seas. Prove it.');
      }
      const r = await play('final');
      if (r.exited) { await say('zhenghe', 'Withdraw if you must.'); return; }
      flag('finalDone', true); marker('zhenghe', null);
      artifact('Ming porcelain bowl', 'Blue-and-white porcelain from Jingdezhen, carried by the treasure fleet. It was traded all around the Indian Ocean.');
      await astro('Zheng He made seven voyages. Then, in 1433, the Ming government stopped them: too expensive, and threats from the north mattered more. Within a century, the Portuguese would sail into Calicut instead. The portal is south, down the main road.');
      objective('Walk south down the main road to the time portal.');
      portal();
    },
    async zamorin() {
      await say('zamorin', 'I am the Zamorin, lord of Calicut. Muslims, Jews, Chinese, Gujaratis: all are welcome in my port, and all pay my customs.');
      await astro('The {{zamorin|Zamorins}} grew rich by keeping trade safe and fair. A ruler who cheated merchants would watch the ships sail to a rival port next season.');
    },
    async lakhmi() {
      await say('lakhmi', 'I am Lakhmidas, from Cambay in Gujarat. We Gujaratis lend money, change coins, and send cotton cloth all over the ocean, from Kilwa to Malacca.');
      await astro('Gujarati merchants were among the richest in the Indian Ocean. Their cotton textiles were one of the most traded goods in the whole network.');
    },
    async fatuma() {
      await say('fatuma', 'Jambo! I am Mwana Fatuma, from Kilwa, on the Swahili coast of Africa. I bring gold from Great Zimbabwe, ivory and mangrove timber, and I buy cotton, beads and porcelain.');
      await astro('The {{swahili}} city-states, like Kilwa, Mombasa and Malindi, were rich Muslim trading ports. The Swahili language mixes Bantu roots with many Arabic words.');
    },
    async yosef() {
      await say('yosef', 'Shalom! I am Yosef. My family has lived on this coast for generations. Jews have traded here since the days of the old Roman ships.');
      await astro('Letters found in the Cairo Geniza show Jewish merchants trading between Egypt, Aden and Malabar in the 1100s. Merchant networks often followed family and religious ties.');
    },
    async wang() {
      await say('wang', 'Our biggest ships are as long as a temple courtyard! Nine masts! We carry a compass that floats in water and always points south.');
      await astro('The Chinese thought of the compass as pointing south. Ming ships also had watertight compartments: if one section flooded, the ship stayed afloat.');
    },
    async qadi() {
      await say('qadi', 'I am the qadi, the judge of the Muslim community here. The Zamorin lets us settle our own disputes by Islamic law.');
      await astro('Islam spread around the Indian Ocean mainly through merchants, not conquest. Mosques like this one, with Kerala-style roofs, show how the faith blended with local culture.');
    },
    async ammu() {
      if (flag('huntDone')) { await say('ammu', 'You found them ALL! When I grow up, I will be a navigator and sail to China.'); return; }
      if (flag('huntStarted')) { await say('ammu', `You have found ${api.inventionsFound()} of 5! Use the radar. More bars means closer!`); return; }
      marker('ammu', null);
      await say('ammu', 'Hello, stranger! The sailors have hidden five amazing inventions around Calicut. I found the first one but I am not allowed near the big ships. Can you find them all?');
      await astro('Radar on. Five sailing inventions. Let us see if you are a better navigator than a seven-year-old.');
      flag('huntStarted', true);
      api.startHunt();
    },
  };
}

export const QUIZ1 = {
  title: 'Calicut Round 1 · The Indian Ocean',
  subtitle: 'Live from the pepper market, Calicut, 1407',
  time: 25,
  friend: { name: 'Ibrahim' },
  questions: [
    { q: 'What made regular sailing across the Indian Ocean possible?', options: [{ t: 'The monsoon winds, which change direction with the seasons', ok: true }, { t: 'Steam engines, which let ships sail against the wind' }, { t: 'Large crews of rowers, who did not need any wind' }, { t: 'A land bridge to Africa' }], why: 'Knowledge of the {{monsoon}} let sailors time voyages in both directions.' },
    { q: 'Which was the most famous export of Calicut and the Malabar coast?', options: [{ t: 'Black pepper', ok: true }, { t: 'Silver bars' }, { t: 'Potatoes' }, { t: 'Sable furs' }], why: 'Malabar pepper was sold from China to Europe.' },
    { q: 'What was a dhow?', options: [{ t: 'An Indian Ocean ship with a triangular lateen sail', ok: true }, { t: 'A Chinese copper coin with a square hole' }, { t: 'A round felt tent used by Mongol herders' }, { t: 'A tax paid by merchants in Indian ports' }], why: 'The {{dhow}} was built by Arab, Indian and Swahili shipwrights.' },
    { q: 'Who controlled Indian Ocean trade around 1400?', options: [{ t: 'No single power: many merchant groups and port cities shared it', ok: true }, { t: 'The Roman Empire, from its ports on the Red Sea' }, { t: 'The Portuguese navy, from its forts at Goa and Malacca' }, { t: 'The Portuguese navy, from its forts on the coast' }], why: 'Unlike later European empires, no state dominated the ocean before 1500.' },
    { q: 'How did Islam mainly spread around the Indian Ocean?', options: [{ t: 'Through Muslim merchants who traded and settled in port cities', ok: true }, { t: 'Through a single great army' }, { t: 'Through Chinese emperors' }, { t: 'It did not spread there until the 1800s, under European rule' }], why: 'Merchants, and the Sufis who traveled with them, carried the faith.' },
    { q: 'What were diasporic communities?', options: [{ t: 'Groups of merchants living far from their homelands, like Arabs in India', ok: true }, { t: 'Farming villages that grew pepper for export' }, { t: 'Army camps built by empires to guard their trade routes and borders' }, { t: 'Buddhist monasteries that sheltered traveling monks' }], why: '{{diaspora|Diasporic communities}} spread goods, languages and religions.' },
    { q: 'Which technology helped sailors find their latitude?', options: [{ t: 'The astrolabe', ok: true }, { t: 'The printing press' }, { t: 'The steam engine' }, { t: 'The telescope' }], why: 'The {{astrolabe}} measured the height of the sun or stars.' },
    { q: 'The Swahili city-states, like Kilwa, were...', options: [{ t: 'Rich trading ports on the East African coast', ok: true }, { t: 'Inca cities in the Andes' }, { t: 'Mongol capitals on the northern steppe' }, { t: 'Viking settlements in the North Atlantic' }], why: '{{swahili|Swahili}} culture grew from African and Arab contact.' },
  ],
};

export const QUIZ_FINAL = {
  title: 'Calicut Grand Final',
  subtitle: 'Live from the Admiral\'s stone tablet',
  time: 30,
  friend: { name: 'Koya' },
  questions: [
    { q: 'Zheng He\'s voyages (1405 to 1433) were sent by which Chinese dynasty?', options: [{ t: 'The Ming', ok: true }, { t: 'The Song' }, { t: 'The Yuan' }, { t: 'The Qing' }], why: 'The {{ming|Ming}} Yongle Emperor launched the treasure fleets.' },
    { q: 'What was the main purpose of Zheng He\'s voyages?', options: [{ t: 'To show Ming power, collect tribute and promote trade', ok: true }, { t: 'To conquer India and rule it as a Chinese province' }, { t: 'To find a route to the Americas' }, { t: 'To spread Buddhism to the peoples of East Africa' }], why: 'The {{tribute|tribute system}} linked trade and diplomacy.' },
    { q: 'Why did the Ming stop the voyages after 1433?', options: [{ t: 'They were very expensive, and threats on the northern frontier mattered more', ok: true }, { t: 'All the ships sank in a storm' }, { t: 'The Portuguese defeated them' }, { t: 'China ran out of wood for building ships after cutting down its southern forests' }], why: 'The Ming turned inward and focused on the Mongol threat and the Great Wall.' },
    { q: 'Which Chinese technology helped ships navigate on cloudy days?', options: [{ t: 'The magnetic compass', ok: true }, { t: 'The triangular lateen sail' }, { t: 'The mariner\'s astrolabe' }, { t: 'The lateen sail' }], why: 'The {{compass}} came from China.' },
    { q: 'Calicut and Malacca were entrepôts. What does that mean?', options: [{ t: 'Ports where goods from many regions were traded and shipped on', ok: true }, { t: 'Military forts built to protect an empire\'s borders' }, { t: 'Religious capitals visited by pilgrims each year' }, { t: 'Mining towns where gold and silver were dug and melted' }], why: 'An {{entrepot|entrepôt}} is a trading hub.' },
    { q: 'Which BEST explains the growth of Indian Ocean trade between 1200 and 1450?', options: [{ t: 'Better ships and navigation, growing demand for goods, and states that protected trade', ok: true }, { t: 'The arrival of European empires' }, { t: 'The end of all overland trade' }, { t: 'The discovery of the Americas' }], why: 'Technology, demand (like China\'s growing economy) and state support worked together.' },
    { q: 'Which pair shows goods moving through the Indian Ocean?', options: [{ t: 'Gold and ivory from East Africa; cotton from Gujarat; porcelain from China', ok: true }, { t: 'Potatoes from Peru; tobacco from Virginia' }, { t: 'Furs from Siberia; amber from the Baltic' }, { t: 'Coffee from Brazil; rubber from the Congo' }], why: 'The ocean linked East Africa, the Middle East, South Asia, Southeast Asia and China.' },
    { q: 'How did the Indian Ocean network differ from the Mongol-controlled Silk Roads?', options: [{ t: 'It was decentralized: no single empire controlled it', ok: true }, { t: 'It was run by one empire, which taxed every ship' }, { t: 'It carried no luxury goods' }, { t: 'It was used only in winter' }], why: 'Comparison: a sea network of many states versus a land network protected by one empire.' },
    { source: { h: 'Source: Ma Huan, a Chinese Muslim interpreter on Zheng He\'s later voyages, describing Calicut (paraphrased)', text: '"The king of this country is a Buddhist [he means Hindu]... the great chiefs are all Muslims. To buy and sell, they use the fingers to count... and there is not the slightest mistake."' }, q: 'The source best shows that Calicut was...', options: [{ t: 'A place where people of different religions worked together in trade', ok: true }, { t: 'Ruled by a Chinese governor' }, { t: 'Closed to foreign merchants' }, { t: 'A Christian kingdom that welcomed pilgrims from the lands of Europe' }], why: 'Hindu rulers, Muslim merchant leaders and Chinese visitors all appear in one account.' },
    { source: { h: 'Same source', text: '"The king of this country is a Buddhist [he means Hindu]..."' }, q: 'Why might Ma Huan have called the Hindu king a Buddhist?', options: [{ t: 'As an outsider, he described a new religion using one he already knew', ok: true }, { t: 'The Zamorin really was Buddhist' }, { t: 'Ma Huan never visited Calicut, and only repeated stories told by sailors' }, { t: 'Buddhism and Hinduism are the same religion' }], why: 'Sourcing: a writer\'s background shapes how he describes other cultures.' },
  ],
};

export function journal(state) {
  const f = state.flags;
  return [
    { done: f.monsoonDone, started: true, name: 'Big puzzle: Ride the Monsoon', hint: 'Nakhoda Ibrahim, at the pier on the beach.', game: 'monsoon' },
    { done: f.quiz1Done, started: f.monsoonDone, name: 'Game show: Calicut Round 1', hint: f.monsoonDone ? 'Raman the Auctioneer, in the market.' : 'Locked.', game: 'quiz1' },
    { done: f.steelDone, started: f.quiz1Done, name: 'Big puzzle: The Pepper Steelyard', hint: f.quiz1Done ? 'Koya, by the pepper warehouses (north-west).' : 'Locked.', game: 'steel' },
    { done: f.finalDone, started: f.steelDone, name: 'Game show: Calicut Grand Final', hint: f.steelDone ? 'Admiral Zheng He, at the stone tablet.' : 'Locked.', game: 'final' },
  ];
}
export const RESULTS = [['monsoon', 'Ride the Monsoon'], ['quiz1', 'Time Trivia Round 1'], ['steel', 'The Pepper Steelyard'], ['final', 'Grand Final']];
export const LEARNED = 'The {{monsoon}} winds made the Indian Ocean the world\'s largest trade network. {{dhow|Dhows}} and {{junk|junks}}, guided by the {{compass}} and the {{astrolabe}}, linked East Africa, Arabia, India, Southeast Asia and China. No single power controlled it. Port cities like Calicut became {{entrepot|entrepôts}}, and {{diaspora|diasporic communities}} of merchants spread goods, languages and Islam. The {{ming|Ming}} admiral {{zhenghe|Zheng He}} led huge fleets (1405 to 1433) to show Chinese power and gather {{tribute}}.';

export const INVENTIONS = [
  { id: 'lateen', name: 'Lateen sail', ic: '⛵', pos: [-21, 18], text: 'A triangular sail on a long angled yard. It let dhows sail closer to the wind, and Europeans later copied it for their own ships.' },
  { id: 'compass', name: 'Magnetic compass', ic: '🧭', pos: [-21, -12], text: 'Chinese sailors used a magnetized needle floating in a bowl of water. It worked even when clouds hid the sun and stars.' },
  { id: 'astrolabe', name: 'Astrolabe', ic: '🌐', pos: [24, 18], text: 'Improved by Muslim astronomers, the astrolabe measured the angle of the sun or stars to find latitude. Hello, cousin.' },
  { id: 'bulkhead', name: 'Watertight compartments', ic: '🚢', pos: [24, -18], text: 'Chinese junks were divided inside into sealed sections. If the hull was holed, only one section flooded and the ship stayed afloat.' },
  { id: 'kamal', name: 'The kamal', ic: '📏', pos: [-2, -24.6], text: 'A simple navigation tool: a wooden card on a knotted string. Held against the North Star, it told an Arab navigator how far north he was.' },
];
export const HUNT_HINT = 'Little Ammu, near the south end of the main road.';
export const HUNT_DONE = { artifact: ['Tools of the navigators', 'A sail, a compass, an astrolabe, a junk\'s bulkhead and a kamal. The technology that tied the ocean together.'], kid: 'ammu', bubble: 'All five! Little Ammu will want to hear about this. Go and tell her.' };
