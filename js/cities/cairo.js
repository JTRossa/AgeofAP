// Level 2 · City 4: Cairo, Mamluk Sultanate, 1324 CE
// AP World History: Modern, Topic 2.4 Trans-Saharan Trade Routes and Topic 2.5 Cultural Consequences of Connectivity
// Structure: opening film → 2 big puzzles (Square Kufic, Set the Astrolabe) + 2 game shows, plus the inventions hunt.
import { buildCairo } from './cairo-world.js';
import { setAstrolabe, squareKufic } from '../puzzles10.js';
import { quizShow } from '../quizshow.js';

export const buildWorld = buildCairo;
export const MUSIC = { intro: 'audio/music/cairo-intro.mp3', walk: 'audio/music/cairo-walk.mp3' };
export const VOICES = { tiler: 200, host: 300, shams: 170, musa: 150, umari: 240, griot: 190, dawud: 260, nur: 360, marco: 280, hakim: 210, salma: 470 };
export const LOWER = ['mamluk', 'hajj', 'madrasa', 'funduq', 'caravan'];
export const NEXT = null;
export const START_HINT = 'The <b>!</b> marks your mission. Master Dawud, a tile maker, is working at the Qalawun complex on the main cross street (west).';
export const GAMES = { kufic: p => squareKufic(p), astro: p => setAstrolabe(p), quiz1: () => quizShow(QUIZ1), final: () => quizShow(QUIZ_FINAL) };
export const GAME_NAMES = { kufic: 'Square Kufic', astro: 'Set the Astrolabe', quiz1: 'Time Trivia: Cairo Round 1', final: 'Time Trivia: Cairo Grand Final' };

export const WARDROBE = [
  { id: 'cairene', name: 'Cairo townsperson', note: 'A long cotton robe, a sash and a turban. Women wore loose robes and a face veil in the street.', boy: { shirt: 0xe8dcc0, pants: 0x8a6a4a, robe: true, belt: 0xa8281c, hat: 'turban', hatColor: 0xf5f0e0 }, girl: { shirt: 0x2e4a7a, pants: 0x1a2a4a, robe: true, belt: 0xd4a017, hat: 'veil', hatColor: 0xf5f0e0 } },
  { id: 'mali', name: 'Pilgrim from Mali', note: 'Fine robes of cotton and silk. Mansa Musa\'s 500 servants are said to have each carried a staff of gold.', boy: { shirt: 0xf5f0e0, pants: 0xf5f0e0, robe: true, belt: 0xd4a017, hat: 'turban', hatColor: 0xf5f0e0 }, girl: { shirt: 0xd4a017, pants: 0x7a4a10, robe: true, belt: 0xa8281c, hat: 'headwrap', hatColor: 0xd4a017 } },
  { id: 'scholar', name: 'Student at al-Azhar', note: 'A dark robe and turban. Students came from Morocco to Persia to study law, grammar and astronomy here.', boy: { shirt: 0x3a3a4a, pants: 0x2a2a34, robe: true, belt: 0xe8dcc0, hat: 'turban', hatColor: 0xf5f0e0 }, girl: { shirt: 0x3a3a4a, pants: 0x2a2a34, robe: true, belt: 0xe8dcc0, hat: 'veil', hatColor: 0x3a3a4a } },
];

export const LEVEL = {
  id: 'L2-cairo',
  title: 'Level 2 · Networks of Exchange',
  place: 'Cairo, Mamluk Sultanate · 1324 CE',
  currency: { name: 'dinars', label: 'Gold dinars', glyph: '◉', note: 'Mamluk gold coins. Worth a little less since Mansa Musa arrived...', rate: 4 },
  start: { x: 0, z: 14 },
  artifactsTotal: 5,
  cityName: 'Cairo',
};

export const GLOSSARY = {
  'mamluk': { term: 'Mamluks', def: 'Soldiers who began as enslaved boys, mostly Turkish or Circassian, trained in the army. In 1250 they seized power in Egypt and ruled until 1517.', vi: 'người Mamluk' },
  'mansamusa': { term: 'Mansa Musa', def: 'Ruler (mansa) of the Mali Empire from about 1312 to 1337. His pilgrimage to Mecca in 1324 made him famous for his enormous wealth in gold.', vi: 'Mansa Musa' },
  'mali': { term: 'Mali Empire', def: 'A West African empire (about 1235 to 1600) that grew rich by controlling the gold trade across the Sahara.', vi: 'Đế quốc Mali' },
  'hajj': { term: 'Hajj', def: 'The pilgrimage to Mecca, which every Muslim who is able should make once in their life. One of the Five Pillars of Islam.', vi: 'cuộc hành hương Hajj' },
  'caravan': { term: 'Caravan', def: 'A group of merchants traveling together with their animals for safety. Trans-Saharan caravans could have thousands of camels.', vi: 'đoàn lữ hành' },
  'saddle': { term: 'Camel saddle', def: 'Saddles designed for camels let them carry heavy loads and riders over long distances, which made regular trade across the Sahara possible.', vi: 'yên lạc đà' },
  'funduq': { term: 'Funduq (caravanserai)', def: 'An inn for traveling merchants, with rooms upstairs and storage and stables around a courtyard below.', vi: 'nhà trọ thương nhân' },
  'madrasa': { term: 'Madrasa', def: 'A school for Islamic law and religious sciences, often built by rulers next to their mosques and tombs.', vi: 'trường học Hồi giáo (madrasa)' },
  'bimaristan': { term: 'Bimaristan', def: 'A hospital in the Islamic world. The Qalawun hospital in Cairo treated patients for free, rich or poor.', vi: 'bệnh viện (bimaristan)' },
  'inflation': { term: 'Inflation', def: 'A general rise in prices, when money loses value. Mansa Musa spent so much gold in Cairo that gold lost value for years.', vi: 'lạm phát' },
  'diffusion': { term: 'Cultural diffusion', def: 'The spread of ideas, religions, technologies and customs from one culture to another, often along trade routes.', vi: 'sự lan tỏa văn hóa' },
  'timbuktu': { term: 'Timbuktu', def: 'A city of the Mali Empire on the edge of the Sahara, famous for its trade and its Islamic scholars and libraries.', vi: 'Timbuktu' },
};

export const CAST = {
  dawud: { name: 'Master Dawud', title: 'Tile maker and calligrapher', look: { shirt: 0x6a4a2a, pants: 0x3a2a1a, robe: true, hat: 'turban', hatColor: 0xe8dcc0, face: 'beard', belt: 0x1f5fa8 }, pos: [-11, -2.6], face: 0, marker: '!' },
  host: { name: 'Abu Zayd the Storyteller', title: 'Teller of tales in the market, and game show host', look: { shirt: 0xa8281c, pants: 0x3a1a1a, robe: true, hat: 'turban', hatColor: 0xd4a017, face: 'grin', belt: 0xd4a017 }, pos: [2, 8], face: -Math.PI / 2, marker: null },
  shams: { name: 'Shaykh Shams al-Din', title: 'Muwaqqit (timekeeper) of al-Azhar', look: { shirt: 0x3a3a4a, pants: 0x2a2a34, robe: true, hat: 'turban', hatColor: 0xf5f0e0, face: 'beard', belt: 0xe8dcc0 }, pos: [-2, -11.6], face: 0, marker: null },
  musa: { name: 'Mansa Musa', title: 'Ruler of the Mali Empire, on his way to Mecca', look: { shirt: 0xf5f0e0, pants: 0xd4a017, robe: true, hat: 'crown', hatColor: 0xd4a017, face: 'beard', belt: 0xd4a017 }, pos: [-14, 10.4], face: 0, marker: null },
  umari: { name: 'Young al-Umari', title: 'Son of a Mamluk official, future historian', look: { shirt: 0x5a3a7a, pants: 0x2a1a3a, robe: true, hat: 'turban', hatColor: 0xf5f0e0, face: 'smile', belt: 0xd4a017 }, pos: [-4.8, 0.6], face: Math.PI / 2, marker: null },
  griot: { name: 'Griot Kouyaté', title: 'Keeper of Mali\'s history, in Musa\'s train', look: { shirt: 0x2e6fb5, pants: 0xf5f0e0, robe: true, hat: 'cap', hatColor: 0xf5f0e0, face: 'smile', belt: 0xd4a017 }, pos: [-8.6, 14], face: Math.PI / 2, marker: null },
  nur: { name: 'Nur', title: 'Spice and sugar merchant', look: { shirt: 0x7a2a8a, pants: 0x3a1a4a, robe: true, hat: 'veil', hatColor: 0x1b1b1b, face: 'smile', belt: 0xd4a017 }, pos: [-2, 12], face: Math.PI / 2, marker: null },
  marco: { name: 'Marco', title: 'Venetian merchant at the funduq', look: { shirt: 0x8a1a2a, pants: 0x1b1b1b, hat: 'cap', hatColor: 0x1b1b1b, face: 'smile', belt: 0xd4a017 }, pos: [12, 1.4], face: Math.PI, marker: null },
  hakim: { name: 'Doctor Ibn Nafis\'s student', title: 'Physician at the Qalawun hospital', look: { shirt: 0xf5f0e0, pants: 0xe8dcc0, robe: true, hat: 'turban', hatColor: 0x2f7a4a, face: 'beard', belt: 0x2f7a4a }, pos: [-11, -9.6], face: 0, marker: null },
  salma: { name: 'Little Salma', title: 'Curious kid', look: { shirt: 0x2e6fb5, pants: 0x1a2a4a, robe: true, hat: 'none', face: 'grin', hair: 'ponytail' }, pos: [1.8, 11.6], face: 0, marker: '?' },
};

export const OBJECTIVE_START = 'Find Master Dawud the tile maker at the Qalawun complex (west of the cross street).';

export const CINEMATIC = [
  { type: 'image', audio: 'audio/l2d/cine1.mp3', dur: 10.2, text: 'Cairo, 1324. The capital of the Mamluk Sultanate is the largest city in the Islamic world, and one of the largest on Earth.',
    imgs: [{ file: 'Cairo. Citadel and Mamluk Tombs.jpg', kb: 'zoomIn', credit: 'Cairo: the Citadel and Mamluk tombs, photographed in 1865. Cornell University Library, no known restrictions.' }] },
  { type: 'image', audio: 'audio/l2d/cine2.mp3', dur: 12.7, text: 'It is ruled by the Mamluks, soldiers who began as enslaved boys, then seized power. Sultan al-Nasir Muhammad fills the city with mosques, schools and hospitals.',
    imgs: [{ file: 'Mosque Lamp Bearing the Name of the Mamluk Sultan al-Malik al-Nasir MET DP252016.jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'Mosque lamp bearing the name of Sultan al-Nasir Muhammad, 1300s. The Metropolitan Museum of Art, CC0.' }] },
  { type: 'image', audio: 'audio/l2d/cine3.mp3', dur: 8.3, text: 'This summer, a caravan arrives from across the Sahara: thousands of people and camels, and tons of gold.',
    imgs: [{ file: 'Camel caravan going through sand in the Sahara Desert.jpg', kb: 'panRight', credit: 'A camel caravan in the Sahara. Photo: Asfour hamza, CC BY-SA 4.0.' }] },
  { type: 'image', audio: 'audio/l2d/cine4.mp3', dur: 11.4, text: 'It belongs to Mansa Musa, ruler of Mali, on his pilgrimage to Mecca. He is spending so much gold that its price in Cairo is collapsing.',
    imgs: [{ file: 'Catalan Atlas BNF Sheet 6 Mansa Musa (cropped).jpg', kb: 'zoomIn', contain: true, bg: '#e9dfc4', credit: 'Mansa Musa holding a gold nugget, from the Catalan Atlas, 1375. Public domain.' }] },
  { type: 'image', audio: 'audio/l2d/cine5.mp3', dur: 10.2, text: 'Here, trade routes carry more than gold. Scholars, doctors and books travel too. The Qalawun hospital treats patients for free.',
    imgs: [{ file: 'Qalawun complex 02.jpg', kb: 'panDown', credit: 'The Qalawun complex in Cairo, built 1284 to 1285. Photo: Marsupium, CC BY 4.0.' }] },
  { type: 'image', audio: 'audio/l2d/cine6.mp3', dur: 8.0, text: 'And in the mosques, astronomers track the sun and stars with brass astrolabes to tell the hours of prayer.',
    imgs: [{ file: 'Mamluk era astrolabe, 1282.jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'A Mamluk-era astrolabe, 1282. Photo: Mustafa-trit20, CC BY-SA 4.0.' }] },
  { type: 'game', audio: 'audio/l2d/cine7.mp3', dur: 4.1, text: 'Enter through Bab Zuwayla. Welcome to Cairo.',
    from: [0, 24, 46], to: [0, 9, 25], look: [0, 1, 14], lookTo: [0, 1, 14] },
];

export const INTRO = [
  { title: 'Welcome to Cairo', body: 'Tap <span class="term" data-k="mamluk">underlined words</span> for definitions and the Vietnamese.<br><br>The money here is <b>gold dinars</b>. Normally a very stable currency. This year, not so much.', astro: 'Cairo: the hub where the Sahara, the Mediterranean and the Indian Ocean meet. And this summer, the richest man in the world is in town. Remember Timbuktu? Same empire.' },
];

export function quests(api) {
  const { say, astro, flag, artifact, objective, marker, portal, play } = api;
  return {
    async dawud() {
      if (flag('kuficDone')) { await say('dawud', 'The walls are finished, and they are beautiful. Now go to the market: Abu Zayd the Storyteller is gathering a crowd for his game.'); return; }
      if (api.progressOf('kufic')) await say('dawud', 'Back to the tiles? The plaster is still wet.');
      else {
        await say('dawud', 'Peace be upon you! I am Dawud. The sultan wants new tilework for the madrasa here, in square Kufic and star patterns. My apprentice has run off to stare at the Malian camels. Will you help?');
        await astro('A {{madrasa}} was a school of Islamic law. Mamluk sultans built them next to their own tombs, hoping to be remembered for their good works.');
        await astro('This is the same puzzle as the mud cloth in Timbuktu: the numbers show how many tiles in a row are filled, in order. You can leave and come back.');
      }
      const r = await play('kufic');
      if (r.exited) { await say('dawud', 'Rest your eyes. Tiles are patient.'); return; }
      flag('kuficDone', true); marker('dawud', null);
      artifact('Blue tile', 'A glazed tile in square Kufic. Islamic geometric design spread from Spain to Central Asia along the trade routes.');
      await say('dawud', 'Magnificent! Take a tile as thanks. Now, Abu Zayd the Storyteller is running a game in the market street south of here. Go, before the Malians win all the prizes.');
      objective('Find Abu Zayd the Storyteller in the market street (south of the cross street).');
      marker('host', '!');
    },
    async host() {
      if (flag('kuficDone') && !flag('quiz1Done')) {
        await say('host', 'Gather round, people of Cairo, Venice, Mali and Yemen! Tonight\'s tale is told by YOU! Welcome to Astro\'s Time Trivia!');
        const r = await play('quiz1');
        if (r.exited) { await say('host', 'You leave in the middle of the story? That is how the villain does it.'); return; }
        flag('quiz1Done', true); marker('host', null);
        artifact('Malian gold dust', 'A pinch of gold from the mines of Bambuk and Bure in West Africa, the source of much of the world\'s gold in the 1300s.');
        await say('host', 'A fine performance! Now, Shaykh Shams al-Din, the timekeeper of al-Azhar, is in a panic. His astrolabes are all out of alignment, and prayer time is coming. Go north to the mosque!');
        objective('Find Shaykh Shams al-Din at the gate of al-Azhar mosque (north).');
        marker('shams', '!');
        return;
      }
      await say('host', 'Have you heard the tale of the king of Mali, who gave away so much gold that the money of Cairo was ruined? It is true, and it is happening right now!');
    },
    async shams() {
      if (flag('astroDone')) { await say('shams', 'Every instrument is set, and the call to prayer was right on time. Now go: Mansa Musa himself has asked about the clever stranger. His camp is by the river.'); return; }
      if (!flag('quiz1Done')) { await say('shams', 'I am the muwaqqit of al-Azhar. I tell the hours of prayer by the sun and the stars. Come back later; I am busy with my instruments.'); return; }
      if (api.progressOf('astro')) await say('shams', 'Back to the stars? Quickly, the sun does not wait.');
      else {
        await say('shams', 'Ah, Abu Zayd sent you! Thank God. My students have dropped my astrolabes, and their star rings are all jammed together. Turning one ring turns the next.');
        await astro('An astrolabe! My cousins! The rete, the star map on top, turns over a plate of altitude lines. Line up the stars, and you can read the time.');
        await astro('Get every star pointer under the gold sighting line. Read the gear list: turning one ring may move others the same way, or the opposite way. You can leave and come back.');
      }
      const r = await play('astro');
      if (r.exited) { await say('shams', 'Go, but hurry back before the afternoon prayer.'); return; }
      flag('astroDone', true); marker('shams', null);
      artifact('Brass astrolabe plate', 'A plate engraved for the latitude of Cairo. Astrolabe makers in the Islamic world built on Greek astronomy and improved it.');
      await say('shams', 'Perfect alignment! And look who has sent a messenger: Mansa Musa of Mali wants to meet you. His camp is by the river, south-west.');
      objective('Visit Mansa Musa\'s camp by the river (south-west).');
      marker('musa', '!');
    },
    async musa() {
      if (flag('finalDone')) { await say('musa', 'Go in peace, friend. If you ever come to Mali, ask for me in Niani. Or Timbuktu. Everyone knows me.'); return; }
      if (!flag('astroDone')) { await say('griot', 'The Mansa is resting. Even a king tires after crossing the Sahara.'); return; }
      if (!flag('musaTalked')) {
        flag('musaTalked', true);
        await say('musa', 'Welcome! I am Musa, Mansa of Mali. My kingdom is so large that it takes a year to cross. I am on my way to Mecca, for the hajj.');
        await astro('Mali controlled the gold fields of West Africa. Gold went north across the Sahara; salt, horses, cloth and books came south. That trade made Mali one of the richest states in the world.');
        await say('musa', 'The Sultan of Egypt asked me to kiss the ground before him. I said I bow only to God. In the end we agreed, and he gave me a palace to stay in.');
        await astro('A real story, recorded by al-Umari. Musa gave gold to everyone in Cairo, and the value of gold fell for years. That is {{inflation}}. He even had to borrow money at high interest to get home!');
        await astro('One serious note: Mali\'s wealth also came from trading enslaved people across the Sahara. Musa\'s caravan included thousands of enslaved servants. That trade was real, and it was brutal.');
        await say('musa', 'They say you know much about the world. Answer my questions, and I will give you something worthy of a king.');
      }
      const r = await play('final');
      if (r.exited) { await say('musa', 'Rest. My camels are not going anywhere today.'); return; }
      flag('finalDone', true); marker('musa', null);
      artifact('Gold of Mali', 'A gold bar from Mansa Musa himself. After his hajj, European maps showed Mali, and Musa holding a golden nugget.');
      await astro('After Mecca, Musa brought scholars and the architect al-Sahili back to Mali. They built mosques in Timbuktu, which became a famous center of learning. That is how trade spread religion and ideas. The portal is south, through Bab Zuwayla.');
      objective('Walk south through Bab Zuwayla to the time portal.');
      portal();
    },
    async umari() {
      await say('umari', 'I am Shihab al-Din. My father serves the sultan. Everyone in Cairo is talking about the king of Mali! I am writing it all down. One day I will put it in a book.');
      await astro('He did: al-Umari\'s encyclopedia is one of our main sources for Mansa Musa\'s visit. He collected the stories from Cairenes who were there.');
    },
    async griot() {
      await say('griot', 'I am a griot. I carry the history of Mali in my memory: the story of Sundiata, the lion king who founded our empire, and of every Mansa since.');
      await astro('Griots were historians, musicians and advisors in West Africa. Their oral traditions are still told today.');
    },
    async nur() {
      await say('nur', 'Sugar from the Nile valley, pepper from India, coral from the Mediterranean! Everything passes through Cairo. The sultan taxes all of it.');
      await astro('The Mamluks grew rich because Cairo sat between the Indian Ocean (via the Red Sea) and the Mediterranean. Spices from Calicut were sold to Venetians here.');
    },
    async marco() {
      await say('marco', 'Buongiorno! I am Marco, of Venice. I buy pepper and silk here at the funduq, and ship them home to Europe. The Mamluks lock us in at night, for our safety, they say.');
      await astro('European merchants stayed in a {{funduq}}. Venice and the Mamluks were trading partners, even while popes forbade trade with Muslims. Business was business.');
    },
    async hakim() {
      await say('hakim', 'This is the bimaristan of Qalawun. Anyone may come: rich or poor, man or woman, Muslim or not. We have wards for fevers, eye diseases, and even music to soothe the sick.');
      await astro('My teacher\'s teacher, Ibn al-Nafis, worked in Cairo and described how blood moves through the lungs, three hundred years before Europeans did.');
    },
    async salma() {
      if (flag('huntDone')) { await say('salma', 'You found them ALL! I am going to study at al-Azhar when I grow up. Well, maybe. They do not usually let girls in.'); return; }
      if (flag('huntStarted')) { await say('salma', `You have found ${api.inventionsFound()} of 5! Use the radar. More bars means closer!`); return; }
      marker('salma', null);
      await say('salma', 'Hey! Five clever inventions are hidden around Cairo. My brother says I cannot find them. Can you prove him wrong for me?');
      await astro('Radar on. Five inventions, one smug brother. Let us go.');
      flag('huntStarted', true);
      api.startHunt();
    },
  };
}

export const QUIZ1 = {
  title: 'Cairo Round 1 · The Sahara and the Mamluks',
  subtitle: 'Live from the market of Cairo, 1324',
  time: 25,
  friend: { name: 'Dawud' },
  questions: [
    { q: 'What was the main good that West Africa sent north across the Sahara?', options: [{ t: 'Gold', ok: true }, { t: 'Silk' }, { t: 'Tea' }, { t: 'Potatoes' }], why: 'West African gold was in demand across the Mediterranean and beyond.' },
    { q: 'What did West Africans most need from the north?', options: [{ t: 'Salt', ok: true }, { t: 'Gold' }, { t: 'Rice' }, { t: 'Furs' }], why: 'Salt was essential in the hot climate. Gold and salt were sometimes traded weight for weight.' },
    { q: 'Which technology made regular trade across the Sahara possible?', options: [{ t: 'Camel saddles, so camels could carry heavy loads', ok: true }, { t: 'The lateen sail, which caught the desert wind' }, { t: 'The magnetic compass, brought from China' }, { t: 'Iron horseshoes, so horses could cross soft sand' }], why: 'The {{saddle|camel saddle}} and the camel caravan opened the desert.' },
    { q: 'Who was Mansa Musa?', options: [{ t: 'The ruler of the Mali Empire', ok: true }, { t: 'The Mamluk sultan of Egypt' }, { t: 'A Mongol khan of the Ilkhanate' }, { t: 'A Venetian spice merchant' }], why: '{{mansamusa|Mansa Musa}} ruled {{mali|Mali}} at its height.' },
    { q: 'Why did Mansa Musa travel through Cairo in 1324?', options: [{ t: 'He was on the hajj, the pilgrimage to Mecca', ok: true }, { t: 'To conquer Egypt for the Mali Empire' }, { t: 'To sell slaves to Europe' }, { t: 'To visit the pope and ask for an alliance' }], why: 'The {{hajj}} is a duty for Muslims who are able.' },
    { q: 'Who were the Mamluks?', options: [{ t: 'Soldiers of enslaved origin who took power in Egypt', ok: true }, { t: 'Mongol princes who had converted to Islam in Persia' }, { t: 'Merchants from Mali who settled in Cairo to sell gold' }, { t: 'Arab merchants who bought the right to rule from the caliph' }], why: 'The {{mamluk|Mamluks}} ruled Egypt from 1250 to 1517.' },
    { q: 'What happened to the value of gold in Cairo after Mansa Musa\'s visit?', options: [{ t: 'It fell, because he spent so much gold', ok: true }, { t: 'It doubled, because gold became rare' }, { t: 'Gold was banned by the Mamluk sultan' }, { t: 'Nothing changed' }], why: 'Too much gold in circulation caused {{inflation}}.' },
    { q: 'Which city in the Mali Empire became a famous center of Islamic learning?', options: [{ t: 'Timbuktu', ok: true }, { t: 'Cusco' }, { t: 'Venice' }, { t: 'Karakorum' }], why: 'You visited it in Level 1! {{timbuktu|Timbuktu}} had mosques, scholars and libraries.' },
  ],
};

export const QUIZ_FINAL = {
  title: 'Cairo Grand Final',
  subtitle: 'Live from Mansa Musa\'s camp',
  time: 30,
  friend: { name: 'Griot Kouyaté' },
  questions: [
    { q: 'How did Islam mainly spread into West Africa?', options: [{ t: 'Through Muslim merchants and scholars who crossed the Sahara', ok: true }, { t: 'Through Mongol conquest' }, { t: 'Through Chinese treasure fleets that visited the West African coast' }, { t: 'Through Portuguese missionaries' }], why: 'Trade carried religion. Rulers like Musa often converted first.' },
    { q: 'What is cultural diffusion?', options: [{ t: 'The spread of ideas, beliefs and technology between cultures', ok: true }, { t: 'The mixing of gold and salt to make coins' }, { t: 'A tax that rulers placed on goods carried across their borders' }, { t: 'The movement of armies across a desert' }], why: '{{diffusion|Cultural diffusion}} followed every trade route.' },
    { q: 'Which statement BEST describes Cairo around 1324?', options: [{ t: 'A wealthy hub linking the Mediterranean, the Red Sea and trans-Saharan trade', ok: true }, { t: 'A small village on the Nile' }, { t: 'A Christian kingdom at war with its Muslim neighbors' }, { t: 'A Mongol capital that was built after the conquest of Baghdad in the year 1258' }], why: 'Location made Cairo rich.' },
    { q: 'Which was a scientific achievement of the Islamic world in this period?', options: [{ t: 'Better astrolabes, advanced medicine, and algebra', ok: true }, { t: 'The steam engine, built by engineers in Cairo' }, { t: 'Gunpowder weapons invented in Cairo' }, { t: 'The discovery of the Americas by Arab sailors' }], why: 'Scholars built on Greek, Persian and Indian knowledge and added their own.' },
    { q: 'Which travel writer visited Mali and wrote about it in the 1350s?', options: [{ t: 'Ibn Battuta', ok: true }, { t: 'Marco Polo' }, { t: 'Zheng He' }, { t: 'William of Rubruck' }], why: 'Ibn Battuta traveled from Morocco to China and wrote about the whole Islamic world.' },
    { q: 'Trans-Saharan trade grew between 1200 and 1450 mainly because of...', options: [{ t: 'Demand for gold, camel caravans, and strong states like Mali protecting the routes', ok: true }, { t: 'European colonies in Africa' }, { t: 'Railways across the desert' }, { t: 'The end of the Mali Empire' }], why: 'Causation: technology, demand and state power together.' },
    { q: 'One negative effect of expanding trade networks in this period was...', options: [{ t: 'The spread of disease, like the Black Death in the 1340s', ok: true }, { t: 'The end of all religions along the main trade routes' }, { t: 'Less contact between cultures' }, { t: 'The invention of paper money in the markets of Cairo' }], why: 'The plague reached Cairo in 1348 and killed perhaps a third of its people.' },
    { q: 'How was Mali similar to the Mamluk Sultanate?', options: [{ t: 'Both were Muslim states that grew rich from controlling trade', ok: true }, { t: 'Both were ruled by Mongols' }, { t: 'Both were Christian kingdoms' }, { t: 'Both were in Europe and traded mainly with Venice and Genoa' }], why: 'Comparison: different regions, similar sources of wealth.' },
    { source: { h: 'Source: al-Umari, a Mamluk official, writing in the 1330s about Mansa Musa\'s visit (paraphrased)', text: '"This man flooded Cairo with his gifts. He left no court officer or holder of any royal office without a gift of gold. The people of Cairo made huge profits from him... Gold was at a high price in Egypt until they came in that year."' }, q: 'The source is most useful as evidence of...', options: [{ t: 'The great wealth of Mali and its effect on Egypt\'s economy', ok: true }, { t: 'Mongol attacks on Cairo and the fall of the Mamluk Sultanate' }, { t: 'The poverty of the Mali Empire' }, { t: 'European trade with China' }], why: 'Sourcing: an Egyptian official recorded the economic impact.' },
    { source: { h: 'Same source', text: '"Gold was at a high price in Egypt until they came in that year."' }, q: 'Which concept does this best illustrate?', options: [{ t: 'Inflation: a flood of gold lowered its value', ok: true }, { t: 'Monotheism: the belief in only one God' }, { t: 'Feudalism: land in exchange for loyalty' }, { t: 'The tribute system: gifts given to a stronger ruler' }], why: 'More gold in circulation meant each dinar bought less.' },
  ],
};

export function journal(state) {
  const f = state.flags;
  return [
    { done: f.kuficDone, started: true, name: 'Big puzzle: Square Kufic', hint: 'Master Dawud, at the Qalawun complex.', game: 'kufic' },
    { done: f.quiz1Done, started: f.kuficDone, name: 'Game show: Cairo Round 1', hint: f.kuficDone ? 'Abu Zayd the Storyteller, in the market street.' : 'Locked.', game: 'quiz1' },
    { done: f.astroDone, started: f.quiz1Done, name: 'Big puzzle: Set the Astrolabe', hint: f.quiz1Done ? 'Shaykh Shams al-Din, at al-Azhar (north).' : 'Locked.', game: 'astro' },
    { done: f.finalDone, started: f.astroDone, name: 'Game show: Cairo Grand Final', hint: f.astroDone ? 'Mansa Musa, at his camp by the river.' : 'Locked.', game: 'final' },
  ];
}
export const RESULTS = [['kufic', 'Square Kufic'], ['quiz1', 'Time Trivia Round 1'], ['astro', 'Set the Astrolabe'], ['final', 'Grand Final']];
export const LEARNED = 'Camel {{caravan|caravans}} and the {{saddle|camel saddle}} carried West African gold north and salt south across the Sahara. The {{mali|Mali Empire}} grew rich from that trade, and {{mansamusa|Mansa Musa}}\'s {{hajj}} through Cairo in 1324 spent so much gold that it caused {{inflation}}. Cairo, ruled by the {{mamluk|Mamluks}}, linked the Sahara, the Mediterranean and the Indian Ocean. Along these routes came {{diffusion|cultural diffusion}}: Islam spread into West Africa, and scholars, books, medicine ({{bimaristan}}) and astronomy moved between cities like Cairo and {{timbuktu|Timbuktu}}.';

export const INVENTIONS = [
  { id: 'saddle', name: 'Camel saddle', ic: '🐪', pos: [-20, 24], text: 'North Arabian and later North African saddles let camels carry about 150 kilograms each, and riders to fight from their backs. Without them, no Sahara trade.' },
  { id: 'paper', name: 'Paper', ic: '📜', pos: [24.4, -2], text: 'Papermaking came from China to Baghdad in the 700s and reached Egypt by the 900s. Cairo had paper so cheap that shopkeepers wrapped goods in it.' },
  { id: 'hospital', name: 'The hospital', ic: '🏥', pos: [-21.6, -16], text: 'Islamic hospitals (bimaristans) had separate wards, pharmacies, libraries and teaching doctors. Qalawun\'s hospital was open to all, free of charge.' },
  { id: 'algebra', name: 'Algebra and Arabic numerals', ic: '🔢', pos: [24.4, 18.4], text: 'Al-Khwarizmi\'s book on al-jabr gave algebra its name. The numerals came from India, and Europe learned them from Arabic books.' },
  { id: 'malqaf', name: 'The windcatcher', ic: '🌬️', pos: [8, -24.6], text: 'A malqaf is a tall shaft on the roof that catches the cool north wind and pulls it down into the house. Ancient air conditioning.' },
];
export const HUNT_HINT = 'Little Salma, near the south end of the main street.';
export const HUNT_DONE = { artifact: ['Treasures of Cairo', 'A saddle, paper, a hospital, algebra and a windcatcher. Ideas that traveled the routes along with the gold.'], kid: 'salma', bubble: 'All five! Little Salma will want to hear about this. Go and tell her.' };
