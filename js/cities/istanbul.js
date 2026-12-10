// Level 3 · City 1: Istanbul, Ottoman Empire, 1556 CE
// AP World History: Modern, Topic 3.1 Empires Expand and Topic 3.2 Empires: Administration
// Structure: opening film → 2 big puzzles (Iznik Tiles, Lamps of the Süleymaniye) + 2 game shows, plus the inventions hunt.
import { buildIstanbul } from './istanbul-world.js';
import { iznikTiles, suleymaniyeLamps } from '../puzzles12.js';
import { quizShow } from '../quizshow.js';

export const buildWorld = buildIstanbul;
export const MUSIC = { intro: 'audio/music/istanbul-intro.mp3', walk: 'audio/music/istanbul-walk.mp3' };
export const VOICES = { mehmed: 200, host: 300, sinan: 170, suleyman: 150, ali: 230, hurrem: 380, joseph: 250, busbecq: 260, hakem: 280, nikolaos: 210, ayse: 470 };
export const LOWER = ['devshirme', 'janissary', 'millet', 'gunpowder', 'sultan'];
export const NEXT = null;
export const START_HINT = 'The <b>!</b> marks your mission. Usta Mehmed, the tile master, is outside the gate of the new Süleymaniye Mosque (north-west).';
export const GAMES = { iznik: p => iznikTiles(p), lamps: p => suleymaniyeLamps(p), quiz1: () => quizShow(QUIZ1), final: () => quizShow(QUIZ_FINAL) };
export const GAME_NAMES = { iznik: 'Iznik Tiles', lamps: 'Lamps of the Süleymaniye', quiz1: 'Time Trivia: Istanbul Round 1', final: 'Time Trivia: Istanbul Grand Final' };

export const WARDROBE = [
  { id: 'janissary', name: 'Janissary', note: 'The tall white börk hat and a long blue coat. Janissaries were the sultan\'s elite infantry, armed with muskets.', boy: { shirt: 0x2e4a8a, pants: 0xa8281c, robe: true, belt: 0xd4a017, hat: 'tall', hatColor: 0xf5f0e0 }, girl: { shirt: 0x2e4a8a, pants: 0xa8281c, robe: true, belt: 0xd4a017, hat: 'tall', hatColor: 0xf5f0e0 } },
  { id: 'citizen', name: 'Istanbul citizen', note: 'A kaftan over loose trousers and a turban. Women wore a ferace (long coat) and a veil outside.', boy: { shirt: 0x1f8a8a, pants: 0x2a3a4a, robe: true, belt: 0xa8281c, hat: 'turban', hatColor: 0xf5f0e0 }, girl: { shirt: 0x7a2a8a, pants: 0x3a1a4a, robe: true, belt: 0xd4a017, hat: 'veil', hatColor: 0xf5f0e0 } },
  { id: 'court', name: 'Palace official', note: 'A kaftan of Bursa silk with tulips and pomegranates. The colors showed your rank at court.', boy: { shirt: 0xa8281c, pants: 0x3a1a1a, robe: true, belt: 0xd4a017, hat: 'turban', hatColor: 0xf5f0e0 }, girl: { shirt: 0xd4a017, pants: 0x7a4a10, robe: true, belt: 0xa8281c, hat: 'crown', hatColor: 0xd4a017 } },
];

export const LEVEL = {
  id: 'L3-istanbul',
  title: 'Level 3 · Land-Based Empires',
  place: 'Istanbul, Ottoman Empire · 1556 CE',
  currency: { name: 'akçe', label: 'Silver akçe', glyph: '◌', note: 'Small silver coins of the Ottoman Empire', rate: 0.05 },
  start: { x: 0, z: 19 },
  artifactsTotal: 5,
  cityName: 'Istanbul',
};

export const GLOSSARY = {
  'ottoman': { term: 'Ottoman Empire', def: 'A Turkish Muslim empire founded around 1300. It took Constantinople in 1453 and by 1550 ruled from Hungary to Iraq and North Africa. It lasted until 1922.', vi: 'Đế quốc Ottoman' },
  'suleyman': { term: 'Süleyman the Magnificent', def: 'Ottoman sultan from 1520 to 1566. He conquered Belgrade, Hungary and Baghdad, besieged Vienna, and reformed the law. Ottomans called him Kanuni, "the Lawgiver".', vi: 'Suleiman Đại đế' },
  'sultan': { term: 'Sultan', def: 'The title of the Ottoman ruler. The sultan was head of the state and the army, and later also claimed the title of caliph.', vi: 'Sultan (vua)' },
  'devshirme': { term: 'Devshirme', def: 'The Ottoman system of taking Christian boys, mostly from the Balkans, converting them to Islam and training them as soldiers or officials. They were legally enslaved to the sultan.', vi: 'chế độ devshirme (bắt trẻ em)' },
  'janissary': { term: 'Janissaries', def: 'Elite Ottoman infantry recruited through the devshirme and armed with gunpowder weapons. They were loyal only to the sultan.', vi: 'quân Janissary' },
  'gunpowder': { term: 'Gunpowder empires', def: 'A name for the Ottoman, Safavid and Mughal empires, which used cannons and muskets to conquer and control large territories.', vi: 'các đế quốc thuốc súng' },
  'millet': { term: 'Millet system', def: 'Ottoman policy that let religious communities, like Orthodox Christians and Jews, run their own religious, legal and educational affairs under their own leaders.', vi: 'hệ thống millet' },
  'jizya': { term: 'Jizya', def: 'A tax paid by non-Muslims in many Islamic states. In return they were protected and allowed to practice their religion.', vi: 'thuế jizya' },
  'legitimacy': { term: 'Legitimacy', def: 'The accepted right to rule. Rulers showed it through religion, art, monumental buildings, ceremonies and victories.', vi: 'tính chính danh' },
  'tax': { term: 'Tax farming', def: 'Selling the right to collect taxes to private collectors, who paid the state in advance and kept what extra they could collect.', vi: 'thầu thuế' },
  'safavid': { term: 'Safavid Empire', def: 'The Shia Muslim empire in Iran (1501 to 1736), the Ottomans\' great rival to the east.', vi: 'Đế quốc Safavid' },
};

export const CAST = {
  mehmed: { name: 'Usta Mehmed', title: 'Master of the Iznik tile workshop', look: { shirt: 0x1f4fa0, pants: 0x2a3a4a, robe: true, hat: 'turban', hatColor: 0xf5f0e0, face: 'beard', belt: 0xa8281c }, pos: [-12, 7.4], face: 0, marker: '!' },
  host: { name: 'Meddah Hasan', title: 'Coffeehouse storyteller, and game show host', look: { shirt: 0xa8281c, pants: 0x3a1a1a, robe: true, hat: 'turban', hatColor: 0xd4a017, face: 'grin', belt: 0xd4a017 }, pos: [11, 17.6], face: 0, marker: null },
  sinan: { name: 'Mimar Sinan', title: 'Chief architect of the empire', look: { shirt: 0xf5f0e0, pants: 0x6a6a6a, robe: true, hat: 'turban', hatColor: 0xf5f0e0, face: 'beard', belt: 0x2f8a4a }, pos: [-20.4, 3.8], face: Math.PI / 2, marker: null },
  suleyman: { name: 'Sultan Süleyman', title: 'Sultan of the Ottoman Empire', look: { shirt: 0xd4a017, pants: 0x3a1a1a, robe: true, hat: 'turban', hatColor: 0xf5f0e0, face: 'beard', belt: 0xa8281c }, pos: [15, -11.6], face: 0, marker: null },
  ali: { name: 'Ali Ağa', title: 'Janissary officer, born in Bosnia', look: { shirt: 0x2e4a8a, pants: 0xa8281c, robe: true, hat: 'tall', hatColor: 0xf5f0e0, face: 'stern', belt: 0xd4a017 }, pos: [-14, 18.6], face: 0, marker: null },
  hurrem: { name: 'Hürrem Sultan', title: 'Wife of Süleyman, builder of charities', look: { shirt: 0x7a2a8a, pants: 0x3a1a4a, robe: true, hat: 'crown', hatColor: 0xd4a017, face: 'smile', belt: 0xd4a017 }, pos: [-4, 14.4], face: Math.PI, marker: null },
  joseph: { name: 'Doctor Yosef', title: 'Sephardic Jewish physician', look: { shirt: 0x2e4a6a, pants: 0x1a2a3a, robe: true, hat: 'cap', hatColor: 0xd4a017, face: 'beard', belt: 0xe8dcc0 }, pos: [-4, -3.6], face: Math.PI / 2, marker: null },
  busbecq: { name: 'Ogier de Busbecq', title: 'Ambassador of the Habsburg emperor', look: { shirt: 0x1b1b1b, pants: 0x1b1b1b, hat: 'cap', hatColor: 0x1b1b1b, face: 'beard', belt: 0xd4a017 }, pos: [6, -9.6], face: 0, marker: null },
  hakem: { name: 'Hakem of Aleppo', title: 'Coffeehouse owner', look: { shirt: 0x6a4a2a, pants: 0x3a2a1a, robe: true, hat: 'turban', hatColor: 0xe8dcc0, face: 'smile', belt: 0xa8281c }, pos: [14.6, 17.6], face: 0, marker: null },
  nikolaos: { name: 'Father Nikolaos', title: 'Greek Orthodox priest', look: { shirt: 0x1b1b1b, pants: 0x1b1b1b, robe: true, hat: 'tall', hatColor: 0x1b1b1b, face: 'beard', belt: 0x1b1b1b }, pos: [-22, 13], face: Math.PI / 2, marker: null },
  ayse: { name: 'Little Ayşe', title: 'Curious kid', look: { shirt: 0x1f8a8a, pants: 0xa8281c, robe: true, hat: 'none', face: 'grin', hair: 'braids' }, pos: [1.8, 16], face: 0, marker: '?' },
};

export const OBJECTIVE_START = 'Find Usta Mehmed the tile master outside the Süleymaniye Mosque (north-west).';

export const CINEMATIC = [
  { type: 'image', audio: 'audio/l3a/cine1.mp3', dur: 14.0, text: 'Istanbul, 1556. A century ago, the Ottoman Turks took this city from the Byzantines. Now it is the capital of the most powerful empire in Europe and the Middle East.',
    imgs: [{ file: 'Süleymaniye Mosque, Istanbul.jpg', kb: 'panDown', credit: 'The Süleymaniye Mosque, photochrom print, about 1890. Public domain.' }] },
  { type: 'image', audio: 'audio/l3a/cine2.mp3', dur: 12.2, text: 'Its sultan is Süleyman, called the Magnificent in Europe and the Lawgiver at home. His armies have taken Belgrade, Hungary and Baghdad, and reached the walls of Vienna.',
    imgs: [{ file: 'Suleiman Turc Emperor, 1535.jpg', kb: 'zoomIn', contain: true, bg: '#e9dfc4', credit: 'Süleyman wearing a jeweled helmet, engraving by Agostino Veneziano, 1535. British Museum. Public domain.' }] },
  { type: 'image', audio: 'audio/l3a/cine3.mp3', dur: 8.8, text: 'The Ottomans win with gunpowder: great cannons, and the Janissaries, elite foot soldiers armed with muskets.',
    imgs: [{ file: 'OttomanJanissariesAndDefendingKnightsOfStJohnSiegeOfRhodes1522.jpg', kb: 'zoomIn', contain: true, bg: '#e9dfc4', credit: 'Janissaries at the siege of Rhodes, 1522, from the Süleymanname, 1558. Public domain.' }] },
  { type: 'image', audio: 'audio/l3a/cine4.mp3', dur: 11.1, text: 'Many Janissaries were taken as boys from Christian families in the Balkans, converted to Islam, and trained to serve the sultan. This was called the devshirme.',
    imgs: [{ file: 'Janissary Recruitment in the Balkans-Suleymanname.jpg', kb: 'zoomIn', contain: true, bg: '#e9dfc4', credit: 'Registering boys for the devshirme, from the Süleymanname, 1558. Public domain.' }] },
  { type: 'image', audio: 'audio/l3a/cine5.mp3', dur: 9.4, text: 'Süleyman shows his power through beauty too: tiles from Iznik, and a vast new mosque by his great architect, Sinan.',
    imgs: [{ file: 'Turkey; Iznik - Two Tiles - Google Art Project.jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'Two Iznik tiles, about 1560. Google Art Project. Public domain.' }] },
  { type: 'game', audio: 'audio/l3a/cine6.mp3', dur: 4.7, text: 'Enter the city of the sultans. Welcome to Istanbul.',
    from: [0, 26, 42], to: [0, 9, 30], look: [0, 1, 19], lookTo: [0, 1, 19] },
];

export const INTRO = [
  { title: 'Welcome to Istanbul', body: 'Tap <span class="term" data-k="ottoman">underlined words</span> for definitions and the Vietnamese.<br><br>The money here is the <b>silver akçe</b>. They are tiny, so you get a LOT of them.', astro: 'Level 3! Land-based empires. The big question for this level: how do you conquer a huge, diverse empire, and then how do you keep it? Istanbul has some answers. Some of them are beautiful, and some are cruel.' },
];

export function quests(api) {
  const { say, astro, flag, artifact, objective, marker, portal, play } = api;
  return {
    async mehmed() {
      if (flag('iznikDone')) { await say('mehmed', 'The panels are perfect. Now go and have a coffee! Meddah Hasan is telling stories at the new coffeehouse in the south-east.'); return; }
      if (api.progressOf('iznik')) await say('mehmed', 'Back to the tiles? Careful, they are worth more than you are.');
      else {
        await say('mehmed', 'Selam! I am Mehmed, master of the tile workshop. The tiles arrived from Iznik this morning, and the porters dropped the crates. Every panel is mixed up, and Sinan wants them on the walls by Friday.');
        await astro('Iznik tiles were made in a town south of Istanbul. The sultan\'s workshop designed the patterns, so tiles, books and textiles all shared one imperial style.');
        await astro('Same as the Hagia Sophia mosaic in Constantinople: slide the tiles back into place. You can leave and come back.');
      }
      const r = await play('iznik');
      if (r.exited) { await say('mehmed', 'Rest. The tiles will wait. Sinan will not.'); return; }
      flag('iznikDone', true); marker('mehmed', null);
      artifact('Iznik tile', 'A tile with tulips in cobalt blue and tomato red. The red was hard to make: only the best potters managed it.');
      await say('mehmed', 'Wonderful! Take a tile. Now go and drink coffee, the new drink from Yemen. Meddah Hasan is running a game at the coffeehouse in the south-east.');
      objective('Find Meddah Hasan at the coffeehouse (south-east).');
      marker('host', '!');
    },
    async host() {
      if (flag('iznikDone') && !flag('quiz1Done')) {
        await say('host', 'Friends! Janissaries, merchants, scholars, and our strange visitor! Pour the coffee and welcome to Astro\'s Time Trivia!');
        await astro('Coffeehouses were brand new: the first ones opened in Istanbul around 1554 or 1555. Religious scholars worried about them. People gossiped about politics there.');
        const r = await play('quiz1');
        if (r.exited) { await say('host', 'You leave your coffee? Shocking.'); return; }
        flag('quiz1Done', true); marker('host', null);
        artifact('Coffee cup', 'A small cup with no handle. Coffee spread from Yemen to Cairo and Istanbul, then to Europe in the 1600s.');
        await say('host', 'A fine performance! Now, Mimar Sinan himself is looking for help. He is by his new mosque, where the scaffolding is. He worries about the lamps.');
        objective('Find Mimar Sinan by the scaffolding of the Süleymaniye Mosque (west).');
        marker('sinan', '!');
        return;
      }
      await say('host', 'Have you heard the story of Karagöz and Hacivat, the shadow puppets? Karagöz is always in trouble, and Hacivat always talks too much. Like me.');
    },
    async sinan() {
      if (flag('lampsDone')) { await say('sinan', 'The mosque glows. Now go: the Sultan has heard of you and wants to see you at the Gate of Salutation, by Hagia Sophia.'); return; }
      if (!flag('quiz1Done')) { await say('sinan', 'I am Sinan. Forgive me, I am busy: a dome this big will not build itself.'); return; }
      if (api.progressOf('lamps')) await say('sinan', 'Back to the lamps? Good. The light must be perfect.');
      else {
        await say('sinan', 'You are the clever one from the coffeehouse? Good. My mosque has hundreds of lamps, and I want every part of the floor lit. But if two lamps shine at each other, the glare hurts the eyes.');
        await astro('Sinan was taken in the devshirme as a Christian boy from Anatolia, trained as a Janissary engineer, and became the greatest architect of the empire. The devshirme was cruel to families, and it also created a ruling class loyal only to the sultan.');
        await astro('A logic puzzle called Light Up. A lamp lights its whole row and column until a pillar blocks it. No two lamps may see each other. Numbers on pillars count the lamps beside them. You can leave and come back.');
      }
      const r = await play('lamps');
      if (r.exited) { await say('sinan', 'Go, but think about the light while you are away.'); return; }
      flag('lampsDone', true); marker('sinan', null);
      artifact('Mosque lamp', 'A glass lamp hung from the ceiling on chains. Ostrich eggs were hung between lamps, said to keep spiders away.');
      await say('sinan', 'Perfect! You have the eye of a builder. And now the Sultan himself has asked for you. Go to the Gate of Salutation, by Hagia Sophia, in the north-east.');
      objective('Go to the Gate of Salutation (north-east) and meet Sultan Süleyman.');
      marker('suleyman', '!');
    },
    async suleyman() {
      if (flag('finalDone')) { await say('suleyman', 'Go with God, traveler. Tell them in your century that we were here.'); return; }
      if (!flag('lampsDone')) { await say('ali', 'Halt! No one approaches the gate without permission.'); return; }
      if (!flag('sulTalked')) {
        flag('sulTalked', true);
        await say('suleyman', 'I am Süleyman, son of Selim, Sultan of the Ottomans, Caesar of Rome, and Shadow of God on Earth. You have helped Sinan. That pleases me.');
        await astro('Every title is a claim to {{legitimacy}}: "Caesar" claims Rome\'s inheritance, "Shadow of God" claims religious authority. Rulers used titles, buildings and ceremonies to show they had the right to rule.');
        await say('suleyman', 'My empire holds Muslims, Christians and Jews. Each community has its own leaders and its own courts, and each pays its taxes. In this way the many become one.');
        await astro('The {{millet}} system. Non-Muslims paid the {{jizya}} tax and were protected, but they had fewer rights than Muslims. Tolerance in this period was real, and unequal.');
        await say('suleyman', 'My scribes say you know much of history. Show me.');
      }
      const r = await play('final');
      if (r.exited) { await say('suleyman', 'Withdraw. The Sultan is patient. Usually.'); return; }
      flag('finalDone', true); marker('suleyman', null);
      artifact('The tughra', 'Süleyman\'s calligraphic signature, drawn on every imperial order. Forging it was punished by death.');
      await astro('Süleyman died in 1566 while besieging a fortress in Hungary. The empire kept growing for another century, and lasted until 1922. The portal is south, down the main street.');
      objective('Walk south to the time portal.');
      portal();
    },
    async ali() {
      await say('ali', 'I was born Ilija, in Bosnia. When I was ten, the sultan\'s men came and took me. I cried for my mother. Now I command a hundred Janissaries, and my brother at home is still a poor farmer.');
      await astro('A hard truth: the {{devshirme}} tore children from their families, yet it also made some of them powerful. Some Balkan parents even tried to get their sons chosen. History is often both.');
    },
    async hurrem() {
      await say('hurrem', 'I was born far to the north, in Ruthenia. I was captured by raiders and sold in the slave market. Now I am the Sultan\'s wife, and I build mosques, schools and a soup kitchen for the poor.');
      await astro('Hürrem, called Roxelana in Europe, really did rise from enslavement to great political power. Her story shows how much power women of the royal household could hold, and how the empire depended on enslaved people.');
    },
    async joseph() {
      await say('joseph', 'My family fled Spain in 1492, when the Catholic kings expelled the Jews. The Ottoman sultan welcomed us. Here I am a doctor, and my cousins print books.');
      await astro('Sultan Bayezid II welcomed Sephardic Jews from Spain. They brought skills in medicine, trade and printing. Contrast that with Spain\'s policy of forced conversion or expulsion.');
    },
    async busbecq() {
      await say('busbecq', 'I am Busbecq, ambassador of Emperor Ferdinand. Our empires fight over Hungary. I must admit: the Ottomans promote men for talent, not birth. In my country, it is the reverse.');
      await astro('Busbecq\'s letters are a great primary source. He also sent tulip bulbs back to Europe. A century later, Dutch "tulip mania" would make some bulbs cost as much as a house.');
    },
    async hakem() {
      await say('hakem', 'I came from Aleppo with my friend Şems from Damascus. We opened this coffeehouse last year. Now everyone comes here to play chess, hear stories, and argue about the government. The imams are not happy.');
      await astro('Coffee spread with Sufi mystics, who drank it to stay awake for night prayers. Coffeehouses became places for news and debate, which made some rulers nervous.');
    },
    async nikolaos() {
      await say('nikolaos', 'I am a priest of the Orthodox Church. Our Patriarch still lives in this city, and the Sultan lets us keep our churches and our courts. We pay our taxes, and we may not build new churches higher than the mosques.');
      await astro('Under the {{millet}} system, the Greek Orthodox Patriarch was responsible for all Orthodox Christians in the empire. Self-government, with limits.');
    },
    async ayse() {
      if (flag('huntDone')) { await say('ayse', 'You found them ALL! When I grow up, I want to draw maps like Piri Reis.'); return; }
      if (flag('huntStarted')) { await say('ayse', `You have found ${api.inventionsFound()} of 5! Use the radar. More bars means closer!`); return; }
      marker('ayse', null);
      await say('ayse', 'Merhaba! Five amazing things are hidden around Istanbul. My brother says only Janissaries can find them. Can you prove him wrong?');
      await astro('Radar on. Five Ottoman marvels. Let us beat the brother.');
      flag('huntStarted', true);
      api.startHunt();
    },
  };
}

export const QUIZ1 = {
  title: 'Istanbul Round 1 · The Ottoman Empire',
  subtitle: 'Live from the coffeehouse, Istanbul, 1556',
  time: 25,
  friend: { name: 'Mehmed' },
  questions: [
    { q: 'In 1453 the Ottomans captured Constantinople. Whose capital was it?', options: [{ t: 'The Byzantine Empire\'s', ok: true }, { t: 'The Mongol Empire\'s' }, { t: 'The Safavid Empire\'s' }, { t: 'The Holy Roman Empire\'s' }], why: 'Sultan Mehmed II used giant cannons to break the city walls. You visited it in Level 1!' },
    { q: 'What helped the Ottomans conquer so much territory?', options: [{ t: 'Gunpowder weapons like cannons and muskets, and a disciplined army', ok: true }, { t: 'A huge fleet of steamships that controlled the whole Mediterranean' }, { t: 'An alliance with the Mongols' }, { t: 'They never fought wars, and instead bought land from their neighbors' }], why: 'The Ottomans were one of the {{gunpowder|gunpowder empires}}.' },
    { q: 'What was the devshirme?', options: [{ t: 'Taking Christian boys to be converted and trained as soldiers or officials', ok: true }, { t: 'A tax on coffee and other goods sold in the markets of the capital' }, { t: 'A style of mosque with one large central dome' }, { t: 'A treaty giving trade rights to Venetian merchants' }], why: 'The {{devshirme}} produced the {{janissary|Janissaries}} and many top officials.' },
    { q: 'Who were the Janissaries?', options: [{ t: 'Elite infantry loyal only to the sultan', ok: true }, { t: 'Merchants from Venice' }, { t: 'Persian poets at the sultan\'s court' }, { t: 'Russian nobles who served the tsar' }], why: '{{janissary|Janissaries}} carried muskets and were the core of the army.' },
    { q: 'What was the millet system?', options: [{ t: 'Letting religious communities manage their own affairs under their own leaders', ok: true }, { t: 'A system of state farms that fed the capital' }, { t: 'A system of roads and inns that linked the capital to every province in the empire' }, { t: 'A law banning Christianity' }], why: 'The {{millet}} system helped rule a diverse empire.' },
    { q: 'Süleyman was called "the Lawgiver" because...', options: [{ t: 'He organized and reformed the empire\'s laws', ok: true }, { t: 'He wrote the Quran and the hadith' }, { t: 'He abolished all the laws of earlier sultans' }, { t: 'He was a judge in Venice' }], why: '{{suleyman|Süleyman}} issued law codes for the whole empire.' },
    { q: 'Which empire was the Ottomans\' main Muslim rival to the east?', options: [{ t: 'The Safavid Empire of Iran', ok: true }, { t: 'The Mughal Empire' }, { t: 'The Qing Empire of China' }, { t: 'The Songhai Empire of Africa' }], why: 'The Sunni Ottomans and the Shia {{safavid|Safavids}} fought for centuries.' },
    { q: 'Which BEST explains why Süleyman built the Süleymaniye Mosque?', options: [{ t: 'To show his power and religious legitimacy', ok: true }, { t: 'To store gunpowder and cannons safely' }, { t: 'To house the Janissaries and their families' }, { t: 'Because the old mosques had all burned' }], why: 'Monumental architecture was a tool of {{legitimacy}}.' },
  ],
};

export const QUIZ_FINAL = {
  title: 'Istanbul Grand Final',
  subtitle: 'Live from the Gate of Salutation',
  time: 30,
  friend: { name: 'Sinan' },
  questions: [
    { q: 'Which three empires are often called the "gunpowder empires"?', options: [{ t: 'Ottoman, Safavid and Mughal', ok: true }, { t: 'Russian, Qing and Tokugawa' }, { t: 'Song, Yuan and Ming in China' }, { t: 'British, French and Dutch' }], why: 'All three used gunpowder weapons to build land empires.' },
    { q: 'Non-Muslims in the Ottoman Empire generally...', options: [{ t: 'Paid the jizya tax and could practice their religion', ok: true }, { t: 'Were forced to convert to Islam or leave the empire' }, { t: 'Paid no taxes at all, since only Muslims were taxed' }, { t: 'Could not live in cities' }], why: 'The {{jizya}} came with protection, and with second-class status.' },
    { q: 'Why did the devshirme system strengthen the sultan\'s power?', options: [{ t: 'Its soldiers and officials had no family ties or local power, so they were loyal only to him', ok: true }, { t: 'It made the nobles richer' }, { t: 'It gave power to the Christians' }, { t: 'It reduced the size of the army' }], why: 'A key idea for Topic 3.2: rulers used loyal bureaucrats to control their empires.' },
    { q: 'Which is an example of an empire using art to show legitimacy?', options: [{ t: 'Süleyman building great mosques and sponsoring Iznik tiles', ok: true }, { t: 'Merchants selling coffee' }, { t: 'Janissaries marching through the city before a campaign in Hungary' }, { t: 'Janissaries collecting taxes in the provinces' }], why: 'Monumental architecture and court art projected power.' },
    { q: 'How did the Ottomans often collect taxes in distant provinces?', options: [{ t: 'Through tax farming and land grants to soldiers', ok: true }, { t: 'With paper money from China' }, { t: 'They did not collect taxes' }, { t: 'Through the Orthodox Church, which collected taxes for the sultan' }], why: '{{tax|Tax farming}} raised money but could encourage corruption.' },
    { q: 'Which event ended the Byzantine Empire?', options: [{ t: 'The Ottoman conquest of Constantinople in 1453', ok: true }, { t: 'The Mongol sack of Baghdad in 1258' }, { t: 'The Black Death, which emptied the city in 1348' }, { t: 'The Battle of Chaldiran in 1514' }], why: 'The city became Istanbul, the Ottoman capital.' },
    { q: 'The Battle of Chaldiran (1514) was fought between...', options: [{ t: 'The Ottomans and the Safavids', ok: true }, { t: 'The Ottomans and the Habsburgs' }, { t: 'The Mughals and the Safavids' }, { t: 'The Russians and the Qing' }], why: 'Ottoman guns beat Safavid cavalry; the Sunni-Shia border was fixed.' },
    { q: 'Compared with Spain in the 1490s, the Ottoman Empire treated Jews...', options: [{ t: 'More tolerantly, welcoming Jews expelled from Spain', ok: true }, { t: 'Exactly the same, expelling all of them in 1492' }, { t: 'More harshly, expelling them' }, { t: 'It had no Jewish subjects before the 1800s at all' }], why: 'Comparison of religious policy: a classic AP question.' },
    { source: { h: 'Source: Ogier Ghiselin de Busbecq, Habsburg ambassador, letter written about 1555 (paraphrased)', text: '"No distinction is attached to birth among the Turks... Each man is rewarded for his own merit. Those who rule are mostly sons of shepherds or herdsmen."' }, q: 'Busbecq is describing...', options: [{ t: 'Promotion by ability through systems like the devshirme', ok: true }, { t: 'The feudal system of Europe' }, { t: 'The caste system of India, in which birth decided a person\'s work' }, { t: 'Democracy in the Ottoman Empire' }], why: 'Officials rose by talent and loyalty, not noble birth.' },
    { source: { h: 'Same source', text: '"No distinction is attached to birth among the Turks..."' }, q: 'What was Busbecq\'s likely PURPOSE in writing this?', options: [{ t: 'To criticize Europe\'s nobles by comparing them with the Ottomans', ok: true }, { t: 'To convert the sultan to Christianity' }, { t: 'To sell tulips and other Ottoman goods to buyers at home in Europe' }, { t: 'To praise his own noble birth' }], why: 'Sourcing: purpose. He used the Ottomans as a mirror for his own society.' },
  ],
};

export function journal(state) {
  const f = state.flags;
  return [
    { done: f.iznikDone, started: true, name: 'Big puzzle: Iznik Tiles', hint: 'Usta Mehmed, outside the Süleymaniye Mosque.', game: 'iznik' },
    { done: f.quiz1Done, started: f.iznikDone, name: 'Game show: Istanbul Round 1', hint: f.iznikDone ? 'Meddah Hasan, at the coffeehouse (south-east).' : 'Locked.', game: 'quiz1' },
    { done: f.lampsDone, started: f.quiz1Done, name: 'Big puzzle: Lamps of the Süleymaniye', hint: f.quiz1Done ? 'Mimar Sinan, by the scaffolding (west).' : 'Locked.', game: 'lamps' },
    { done: f.finalDone, started: f.lampsDone, name: 'Game show: Istanbul Grand Final', hint: f.lampsDone ? 'Sultan Süleyman, at the Gate of Salutation.' : 'Locked.', game: 'final' },
  ];
}
export const RESULTS = [['iznik', 'Iznik Tiles'], ['quiz1', 'Time Trivia Round 1'], ['lamps', 'Lamps of the Süleymaniye'], ['final', 'Grand Final']];
export const LEARNED = 'The {{ottoman|Ottoman Empire}} was one of the {{gunpowder|gunpowder empires}}. It took Constantinople in 1453 and under {{suleyman|Süleyman}} ruled from Hungary to Iraq. The {{devshirme}} took Christian boys to become {{janissary|Janissaries}} and officials loyal only to the {{sultan}}. The {{millet}} system and the {{jizya}} let a Muslim state rule Christians and Jews. Rulers showed {{legitimacy}} through titles, law codes, and monuments like Sinan\'s Süleymaniye Mosque. The Ottomans\' rival to the east was the Shia {{safavid|Safavid Empire}}.';

export const INVENTIONS = [
  { id: 'musket', name: 'The Janissary musket', ic: '🔫', pos: [-24.4, -6], text: 'Janissaries were among the first infantry anywhere to use firearms in large numbers, from the 1400s. Gunpowder had come from China centuries before.' },
  { id: 'map', name: 'Piri Reis map', ic: '🗺️', pos: [24.4, 24], text: 'In 1513 the Ottoman admiral Piri Reis drew a world map using older maps, including one by Columbus. It shows the coast of South America.' },
  { id: 'aqueduct', name: 'Sinan\'s aqueducts', ic: '🚰', pos: [-24, 24.4], text: 'Sinan rebuilt Istanbul\'s water supply in the 1550s with long stone aqueducts. Public fountains gave free water to everyone.' },
  { id: 'tughra', name: 'The tughra', ic: '✒️', pos: [24.4, -9], text: 'Each sultan had a unique calligraphic monogram, drawn at the top of official documents by a special official, the nişancı.' },
  { id: 'fritware', name: 'Iznik fritware', ic: '🏺', pos: [-8, -22.6], text: 'Iznik potters mixed ground quartz into their clay to make a hard, white body. It imitated Chinese porcelain, which no one outside China could make.' },
];
export const HUNT_HINT = 'Little Ayşe, near the south end of the main street.';
export const HUNT_DONE = { artifact: ['Marvels of the Ottomans', 'A musket, a map, an aqueduct, a tughra and Iznik fritware. Tools of power, and of beauty.'], kid: 'ayse', bubble: 'All five! Little Ayşe will want to hear about this. Go and tell her.' };
