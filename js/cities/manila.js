// Level 4 · City 4: Manila, Spanish Philippines, 1620 CE
// AP World History: Modern, Topic 4.4 Maritime Empires Established and 4.5 Maintained (the galleon trade, silver and
// China, the Dutch challenge, labor in the colony)
// Structure: opening film → 2 big puzzles (The Dutch Blockade, Load the Galleon) + 2 game shows, plus the hunt.
import { buildManila } from './manila-world.js';
import { dutchBlockade, loadGalleon } from '../puzzles20.js';
import { quizShow } from '../quizshow.js';

export const buildWorld = buildManila;
export const MUSIC = { intro: 'audio/music/manila-intro.mp3', walk: 'audio/music/manila-walk.mp3' };
export const VOICES = { lakan: 230, host: 400, luisa: 360, governor: 180, sangley: 280, tome: 250, andoy: 210, maria: 480 };
export const LOWER = ['galleon', 'sangley', 'parian', 'polo', 'voc'];
export const NEXT = null;
export const START_HINT = 'The <b>!</b> marks your mission. Lakan, a Tagalog soldier, is at the gate of Fort Santiago, at the north-west corner of the walled city.';
export const GAMES = { fleet: p => dutchBlockade(p), galleon: p => loadGalleon(p), quiz1: () => quizShow(QUIZ1), final: () => quizShow(QUIZ_FINAL) };
export const GAME_NAMES = { fleet: 'The Dutch Blockade', galleon: 'Load the Galleon', quiz1: 'Time Trivia: Manila Round 1', final: 'Time Trivia: Manila Grand Final' };

export const WARDROBE = [
  { id: 'tagalog', name: 'Tagalog', note: 'A loose collarless shirt (baro) and a wrapped skirt or trousers, in light cotton or abacá fiber for the heat.', boy: { shirt: 0xf2ede0, pants: 0xa8281c, belt: 0x2f8a4a, hat: 'none' }, girl: { shirt: 0xf2ede0, pants: 0x7a2a8a, robe: true, belt: 0xd4a017, hat: 'none', hair: 'long' } },
  { id: 'sangley', name: 'Sangley merchant', note: 'A Ming-style robe and hat. Most Chinese merchants in Manila came from Fujian province.', boy: { shirt: 0x2e5fa8, pants: 0x1b1b1b, robe: true, belt: 0x1b1b1b, hat: 'scholar', hatColor: 0x1b1b1b }, girl: { shirt: 0xa8281c, pants: 0x2e5fa8, robe: true, belt: 0xd4a017, hat: 'bun', hatColor: 0x1b1b1b } },
  { id: 'spanish', name: 'Galleon officer', note: 'A wide ruff, a doublet and a sword. Officers often smuggled their own goods on board beyond the legal limit.', boy: { shirt: 0x1b1b1b, pants: 0x1b1b1b, belt: 0xd4a017, hat: 'cap', hatColor: 0x1b1b1b }, girl: { shirt: 0x5a1a2a, pants: 0x1b1b1b, robe: true, belt: 0xd4a017, hat: 'headwrap', hatColor: 0x1b1b1b } },
];

export const LEVEL = {
  id: 'L4-manila',
  title: 'Level 4 · Transoceanic Connections',
  place: 'Manila, Spanish Philippines · 1620 CE',
  currency: { name: 'pesos', label: 'Mexican pesos', glyph: '$', note: 'The same pieces of eight, carried across the Pacific', rate: 1 },
  start: { x: 0, z: 19 },
  artifactsTotal: 5,
  cityName: 'Manila',
};

export const GLOSSARY = {
  'galleon': { term: 'Manila galleon', def: 'Large Spanish ships that sailed once or twice a year between Manila and Acapulco, Mexico, from 1565 to 1815. They carried American silver west and Asian goods east.', vi: 'thuyền buồm galleon Manila' },
  'sangley': { term: 'Sangleys', def: 'The Spanish name for Chinese merchants and workers in the Philippines, mostly from Fujian. They ran much of Manila\'s trade and crafts.', vi: 'người Hoa (Sangley)' },
  'parian': { term: 'The Parián', def: 'The Chinese quarter and silk market just outside Manila\'s walls, where the Spanish made the Chinese live.', vi: 'khu Parián' },
  'polo': { term: 'Polo y servicio', def: 'Forced labor in the Spanish Philippines: Filipino men had to work 40 days a year, cutting timber, building galleons and forts.', vi: 'chế độ lao dịch polo' },
  'voc': { term: 'Dutch East India Company (VOC)', def: 'A Dutch joint-stock company founded in 1602, with its own army and navy. It fought the Spanish and Portuguese for Asian trade.', vi: 'Công ty Đông Ấn Hà Lan (VOC)' },
  'jointstock': { term: 'Joint-stock company', def: 'A business owned by many investors who buy shares, sharing the profits and the risks. The VOC and the English East India Company were joint-stock companies.', vi: 'công ty cổ phần' },
  'singlewhip': { term: 'Single Whip Law', def: 'A Ming tax reform requiring taxes to be paid in silver. It created huge Chinese demand for silver.', vi: 'phép Nhất điều tiên' },
  'globaltrade': { term: 'First global economy', def: 'For the first time, trade linked every inhabited continent. Many historians date it to 1571, when Manila was founded as a Spanish port.', vi: 'nền kinh tế toàn cầu đầu tiên' },
  'friars': { term: 'Friars in the Philippines', def: 'Catholic orders (Augustinians, Franciscans, Dominicans, Jesuits) converted most lowland Filipinos, and often ran local life in the provinces.', vi: 'các tu sĩ dòng' },
};

export const CAST = {
  lakan: { name: 'Lakan', title: 'Tagalog soldier and lookout at Fort Santiago', look: { shirt: 0xa8281c, pants: 0xf2ede0, hat: 'headwrap', hatColor: 0xa8281c, face: 'stern', skin: 0x9a6a44, belt: 0xd4a017 }, pos: [-16, -10.6], face: 0, marker: '!' },
  host: { name: 'Sun Mei', title: 'Tea seller from Fujian, and game show host', look: { shirt: 0x2f6a4a, pants: 0xa8281c, robe: true, hat: 'bun', hatColor: 0x1b1b1b, face: 'grin', belt: 0xd4a017 }, pos: [0, -5], face: 0, marker: null },
  luisa: { name: 'Doña Luisa', title: 'Merchant widow with cargo tickets', look: { shirt: 0x1b1b1b, pants: 0x1b1b1b, robe: true, hat: 'headwrap', hatColor: 0x1b1b1b, face: 'smile', belt: 0xd4a017 }, pos: [-19.6, 2], face: Math.PI / 2, marker: null },
  governor: { name: 'Governor Fajardo', title: 'Alonso Fajardo, Governor-General of the Philippines', look: { shirt: 0x1b1b1b, pants: 0x1b1b1b, hat: 'cap', hatColor: 0x1b1b1b, face: 'beard', belt: 0xd4a017 }, pos: [-9.4, -6], face: Math.PI / 2, marker: null },
  sangley: { name: 'Lin Jie', title: 'Sangley silk merchant from Fujian', look: { shirt: 0x2e5fa8, pants: 0x1b1b1b, robe: true, hat: 'scholar', hatColor: 0x1b1b1b, face: 'smile', belt: 0x1b1b1b }, pos: [17, -2], face: -Math.PI / 2, marker: null },
  tome: { name: 'Tomé', title: 'Japanese Christian exile', look: { shirt: 0x3a3a5a, pants: 0x2a2a34, robe: true, hat: 'none', face: 'stern', belt: 0x1b1b1b }, pos: [-2.2, 6.4], face: 0, marker: null },
  andoy: { name: 'Andoy', title: 'Tagalog farmer drafted for the polo', look: { shirt: 0xe8dcc0, pants: 0x6a5a4a, hat: 'none', face: 'worried', skin: 0x9a6a44, belt: 0x6b4423 }, pos: [-13, 16.6], face: 0, marker: null },
  maria: { name: 'María', title: 'Curious kid, Chinese-Filipino mestiza', look: { shirt: 0xa8281c, pants: 0xf2ede0, robe: true, hat: 'none', face: 'grin', hair: 'braids', skin: 0xb07a50 }, pos: [2, 21], face: 0, marker: '?' },
};

export const OBJECTIVE_START = 'Find Lakan at the gate of Fort Santiago, at the north-west corner of the walled city.';

export const CINEMATIC = [
  { type: 'image', audio: 'audio/l4d/cine1.mp3', dur: 14.3, text: 'Manila, 1620. Each year one or two huge galleons sail from this bay across the Pacific to Acapulco in Mexico, and back. The crossing can take six months.',
    imgs: [{ file: 'Spanish Galleon Firing its Cannon.jpg', kb: 'zoomIn', contain: true, bg: '#2a3a4a', credit: 'A Spanish galleon fighting a Dutch ship, by Cornelis Verbeeck, about 1618 to 1620. National Maritime Museum, Greenwich. Public domain.' }] },
  { type: 'image', audio: 'audio/l4d/cine2.mp3', dur: 10.1, text: 'From Acapulco they bring silver, millions of pesos from Potosí and Mexico. Manila is where American silver meets Asia.',
    imgs: [{ file: 'Puerto de Acapulco Boot 1628.png', kb: 'panRight', contain: true, bg: '#e9dfc4', credit: 'The port of Acapulco, by Adrian Boot, 1628. Public domain.' }] },
  { type: 'image', audio: 'audio/l4d/cine3.mp3', dur: 10.0, text: 'Ming China wants silver more than anything. Every spring, Chinese junks arrive full of silk and porcelain, and leave full of pesos.',
    imgs: [{ file: '皇帝 Rey - Emperor & Empress of China - Boxer Codex (1590).jpg', kb: 'zoomIn', contain: true, bg: '#e9dfc4', credit: 'The emperor and empress of China, from the Boxer Codex, painted in Manila about 1590, probably by a Chinese artist. Lilly Library. Public domain.' }] },
  { type: 'image', audio: 'audio/l4d/cine4.mp3', dur: 14.4, text: 'Manila is a city of Filipinos, Spaniards, Chinese and Japanese. It is guarded against the Dutch, and built by forced Filipino labor. The first global trade network runs right through it.',
    imgs: [{ file: 'Spanish Galleon Firing its Cannon.jpg', kb: 'panDown', contain: true, bg: '#2a3a4a', credit: 'A Spanish galleon fighting a Dutch ship, Cornelis Verbeeck. Public domain.' }] },
  { type: 'game', audio: 'audio/l4d/cine5.mp3', dur: 4.1, text: 'Welcome to Manila, where silver meets silk.',
    from: [0, 26, 44], to: [0, 9, 30], look: [0, 1, 19], lookTo: [0, 1, 19] },
];

export const INTRO = [
  { title: 'Welcome to Manila', body: 'Tap <span class="term" data-k="galleon">underlined words</span> for definitions and the Vietnamese.<br><br>The money here is the same <b>silver peso</b> you had in Potosí. It crossed the Pacific with you. Chinese merchants test each coin and stamp it with a little "chop mark" when it passes.', astro: 'Some historians say the global economy was born in 1571, the year Spain made Manila its port. Silver from America, silk from China, all meeting here. A good place for an astrolabe: everyone here is a navigator.' },
];

export function quests(api) {
  const { say, astro, flag, artifact, objective, marker, portal, play } = api;
  return {
    async lakan() {
      if (flag('fleetDone')) { await say('lakan', 'The Dutch are found. Go and drink tea with Sun Mei in front of the cathedral. Tell her Lakan sent you, and she might not charge you.'); return; }
      if (api.progressOf('fleet')) await say('lakan', 'Back to the watch? Good. Eyes on the water.');
      else {
        await say('lakan', 'Mabuhay! I am Lakan. My grandfather was a datu, a chief, before the Spanish came. Now I guard their fort. Ships of the Dutch company are hiding somewhere in the bay, waiting for the galleon. Help me find them.');
        await astro('The {{voc|Dutch East India Company}} was a {{jointstock|joint-stock company}} with its own warships. It wanted the China trade, and tried for decades to take Manila. Many of the soldiers who defended Manila were Filipinos like Lakan.');
        await astro('A new puzzle: Battleships. The numbers count ship squares in each row and column. Ships never touch, even at corners. You can leave and come back.');
      }
      const r = await play('fleet');
      if (r.exited) { await say('lakan', 'Go and rest. I will keep watch.'); return; }
      flag('fleetDone', true); marker('lakan', null);
      artifact('A spyglass', 'Telescopes, invented in the Netherlands around 1608, spread fast to ships everywhere. Even Manila\'s lookouts had them by the 1620s.');
      await say('lakan', 'Salamat! Thank you! Take my spyglass. Now go and find Sun Mei, the tea seller, in front of the cathedral.');
      objective('Find Sun Mei, the tea seller, in front of the cathedral.');
      marker('host', '!');
    },
    async host() {
      if (flag('fleetDone') && !flag('quiz1Done')) {
        await say('host', 'Welcome, welcome! Spaniards, Filipinos, Chinese, Japanese, and one very confused sailor from Acapulco! Hot tea, and Astro\'s Time Trivia!');
        const r = await play('quiz1');
        if (r.exited) { await say('host', 'Leaving before your tea is cold? Rude!'); return; }
        flag('quiz1Done', true); marker('host', null);
        artifact('A tea bowl', 'A small porcelain bowl from Fujian. Tea would become a world craze too, especially once the Dutch and English shipped it to Europe.');
        await say('host', 'Very clever! Now go to the quay by the bay. Doña Luisa is loading her share on the galleon, and she is terrible at it.');
        objective('Find Doña Luisa on the quay by the bay (west).');
        marker('luisa', '!');
        return;
      }
      await say('host', 'A Spaniard asked me why we Chinese love silver so much. I said: because the Emperor wants his taxes in silver. He said: and the Emperor loves silver because? I said: you tell me, you have the mines!');
    },
    async luisa() {
      if (flag('galleonDone')) { await say('luisa', 'My share is loaded. The Governor is near the cathedral. He wants to meet you, they say.'); return; }
      if (!flag('quiz1Done')) { await say('luisa', 'Doña Luisa. I am counting cargo tickets. Come back later.'); return; }
      if (api.progressOf('galleon')) await say('luisa', 'Back to the hold? Thank you, dear.');
      else {
        await say('luisa', 'My late husband held cargo tickets on the galleon. Now they are mine. Each ticket is space for one bale. Silk, porcelain, spices: what earns the most in Acapulco without overloading my share?');
        await astro('The caravan-packing puzzle from Samarkand, now on a galleon. Rules limited the cargo to protect merchants in Spain, so everyone smuggled. Galleons were often overloaded, which helped sink some of them.');
      }
      const r = await play('galleon');
      if (r.exited) { await say('luisa', 'Go. The galleon does not leave until the wind changes.'); return; }
      flag('galleonDone', true); marker('luisa', null);
      artifact('A cargo ticket (boleta)', 'A paper ticket for one bale of space on the Manila galleon. Tickets were bought and sold like shares.');
      await say('luisa', 'A fortune! The Governor, Don Alonso Fajardo, is near the cathedral. He has questions for clever travelers.');
      objective('Meet Governor Fajardo, west of the cathedral square.');
      marker('governor', '!');
    },
    async governor() {
      if (flag('finalDone')) { await say('governor', 'Go with God. And tell nobody about the smuggling.'); return; }
      if (!flag('galleonDone')) { await say('governor', 'The Governor is busy. Return later.'); return; }
      if (!flag('gTalked')) {
        flag('gTalked', true);
        await say('governor', 'Alonso Fajardo, Governor-General. These islands cost the King more than they earn. But without Manila, no silk, no China, no spices. And the Dutch would take everything. So we stay.');
        await astro('Spain held the Philippines through {{friars}}, a small garrison, and alliances with local elites, plus the {{polo}} forced labor that built the galleons. The colony lived off the galleon trade.');
        await astro('Serious note. In 1603, fearing a Chinese uprising, Spanish troops and their allies killed around 20,000 Chinese in Manila. It happened again in 1639. The city needed the Sangleys, feared them, and turned on them.');
        await say('governor', 'Now then. Show me what you know of this trade.');
      }
      const r = await play('final');
      if (r.exited) { await say('governor', 'Withdraw, then.'); return; }
      flag('finalDone', true); marker('governor', null);
      artifact('A chop-marked peso', 'A Mexican silver peso stamped with Chinese characters by merchants who tested it. Some pesos carry dozens of chop marks.');
      await astro('Manila done. Last stop of Level 4: the Gold Coast of Africa, and the trade that the whole Atlantic system was built on. I will be serious there. The portal is south.');
      objective('Walk south to the time portal.');
      portal();
    },
    async sangley() {
      await say('sangley', 'Lin Jie, from Zhangzhou in Fujian. My junk brings silk, porcelain, iron pans, even fruit. The Spanish buy everything with silver. They make us live here in the Parián, outside the walls, and tax us every year. But Manila could not eat without us: we are the bakers, tailors, carpenters.');
      await astro('{{sangley|Sangleys}} outnumbered the Spanish in Manila many times over. The Spanish depended on them and feared them. The {{parian|Parián}} was a market and a ghetto at the same time.');
    },
    async tome() {
      await say('tome', 'I am Tomé. I was baptized in Nagasaki. In 1614 the shogun banned Christianity and threw out the missionaries, so I came here with Lord Takayama Ukon and other exiles. Japan is closing its doors.');
      await astro('Tokugawa Japan banned Christianity and, by the 1630s, limited foreign trade to a few Dutch and Chinese ships at Nagasaki. A good example of a state limiting European influence.');
    },
    async andoy() {
      await say('andoy', 'Andoy. Every year I must give forty days to the {{polo|polo}}: cutting trees in the mountains, dragging them to the shipyard at Cavite to build the galleons. If I am there at planting time, my family goes hungry. Some men run to the hills.');
      await astro('Like the mita in Potosí, the polo forced colonized people to work for the empire. In 1660 and in other years, Filipinos revolted against it. Every empire on this level ran on someone\'s forced labor.');
    },
    async maria() {
      if (flag('huntDone')) { await say('maria', 'You found them ALL! My father says the whole world comes to Manila. Now I believe him.'); return; }
      if (flag('huntStarted')) { await say('maria', `You have found ${api.inventionsFound()} of 5! Use the radar. More bars means closer!`); return; }
      marker('maria', null);
      await say('maria', 'Hello! My father is Chinese and my mother is Tagalog. Five things that crossed an ocean to get here are hidden around Manila. Can you find them?');
      await astro('Radar on. Five treasures of the galleon trade.');
      flag('huntStarted', true);
      api.startHunt();
    },
  };
}

export const QUIZ1 = {
  title: 'Manila Round 1 · Silver and Silk',
  subtitle: 'Live from the cathedral square, Manila, 1620',
  time: 25,
  friend: { name: 'Lakan' },
  questions: [
    { q: 'Which two ports did the Manila galleons connect?', options: [{ t: 'Manila and Acapulco', ok: true }, { t: 'Manila and Lisbon' }, { t: 'Manila and London' }, { t: 'Manila and Cape Town' }], why: 'Across the Pacific, 1565 to 1815.' },
    { q: 'What did the galleons carry FROM the Americas to Manila?', options: [{ t: 'Silver', ok: true }, { t: 'Silk' }, { t: 'Porcelain' }, { t: 'Tea' }], why: 'Silver went west; Asian goods went east.' },
    { q: 'What did the galleons carry from Manila to Acapulco?', options: [{ t: 'Chinese silk and porcelain, and Asian spices', ok: true }, { t: 'Silver coins from Potosí' }, { t: 'Horses and cattle from Spain' }, { t: 'Wheat and wine from Spain' }], why: 'Luxury goods for New Spain and Europe.' },
    { q: 'Why did China want so much silver?', options: [{ t: 'Ming China required taxes to be paid in silver', ok: true }, { t: 'To build silver temples' }, { t: 'It had no use for it, and sold it again to Japan' }, { t: 'To pay the Spanish for the goods they brought to China' }], why: 'The {{singlewhip|Single Whip}} reform.' },
    { q: 'Who were the Sangleys?', options: [{ t: 'Chinese merchants and workers in the Philippines', ok: true }, { t: 'Spanish soldiers who guarded the galleons' }, { t: 'Dutch sailors captured by the Spanish navy' }, { t: 'Inca nobles who had been sent into exile' }], why: '{{sangley|Sangleys}}, mostly from Fujian.' },
    { q: 'Which European rival attacked Manila in the early 1600s?', options: [{ t: 'The Dutch', ok: true }, { t: 'The Russians' }, { t: 'The Swiss' }, { t: 'The Venetians' }], why: 'The {{voc|VOC}} blockades.' },
    { q: 'Why is 1571 sometimes called the birth of the global economy?', options: [{ t: 'Manila became a Spanish port, linking the Americas and Asia directly', ok: true }, { t: 'Columbus reached the Americas, linking Europe to a new continent' }, { t: 'The steam engine was invented' }, { t: 'China closed all its ports' }], why: 'Now trade circled the whole world.' },
    { q: 'Which American crop spread to the Philippines and China through this trade?', options: [{ t: 'The sweet potato', ok: true }, { t: 'Rice' }, { t: 'Wheat and barley' }, { t: 'Tea leaves' }], why: 'The Columbian Exchange crossed the Pacific too.' },
  ],
};

export const QUIZ_FINAL = {
  title: 'Manila Grand Final · Maritime Empires',
  subtitle: 'Live from Intramuros, with the Governor watching',
  time: 30,
  friend: { name: 'Lin Jie' },
  questions: [
    { q: 'What was the Dutch East India Company (VOC)?', options: [{ t: 'A joint-stock company with its own army and navy, trading in Asia', ok: true }, { t: 'A Spanish government office' }, { t: 'A guild of Chinese merchants in Southeast Asia' }, { t: 'A church order that sent missionaries to convert the peoples of Asia' }], why: 'A {{jointstock|joint-stock}} company: investors shared risks and profits.' },
    { q: 'Why did joint-stock companies help European expansion?', options: [{ t: 'They spread the huge risks of long voyages among many investors', ok: true }, { t: 'They were owned by kings only' }, { t: 'They banned trade by anyone who was not a member of the nobility' }, { t: 'They only traded inside Europe' }], why: 'Topic 4.4: new ways to finance empire.' },
    { q: 'What was the polo y servicio?', options: [{ t: 'Forced labor by Filipino men for the colonial government', ok: true }, { t: 'A sport played on horseback by Spanish officers' }, { t: 'A ticket for cargo space on the galleon' }, { t: 'A Chinese tax on silk sold in the Manila market' }], why: '{{polo|Polo}}: compare with the mita.' },
    { q: 'Which BEST compares the mita in Peru and the polo in the Philippines?', options: [{ t: 'Both were Spanish forced labor drafts on colonized peoples', ok: true }, { t: 'Both were paid jobs for Spaniards' }, { t: 'Both were Chinese systems' }, { t: 'Only the mita was forced; the polo was a well-paid job' }], why: 'A key comparison for Topic 4.5.' },
    { q: 'How did the Spanish treat the Chinese in Manila?', options: [{ t: 'They depended on them economically but restricted, taxed and sometimes massacred them', ok: true }, { t: 'They made them governors' }, { t: 'They ignored them completely' }, { t: 'They sent them all to Spain' }], why: 'The Parián and the 1603 massacre.' },
    { q: 'How did Tokugawa Japan respond to Europeans in the 1600s?', options: [{ t: 'It banned Christianity and strictly limited foreign trade', ok: true }, { t: 'It became a Spanish colony' }, { t: 'It invited unlimited missionaries' }, { t: 'It conquered Manila and took over the galleon trade to Mexico' }], why: 'Topic 4.6: some states resisted European influence.' },
    { q: 'Which effect did American silver have on the world economy?', options: [{ t: 'It connected Europe, the Americas and Asia in one global trade', ok: true }, { t: 'It ended trade with China' }, { t: 'It stayed in Spain, which became the richest land in Asia' }, { t: 'It had no effect, since most silver stayed in the mines' }], why: 'Silver was the glue of the first global economy.' },
    { q: 'Who did most of the converting of Filipinos to Catholicism?', options: [{ t: 'Spanish friars of religious orders', ok: true }, { t: 'Dutch Protestant pastors' }, { t: 'Chinese monks' }, { t: 'Chinese Buddhist monks' }], why: '{{friars|Friars}} were the backbone of Spanish rule outside Manila.' },
    { source: { h: 'Source: Antonio de Morga, Spanish official, "Events in the Philippine Islands," 1609 (paraphrased)', text: '"The Sangleys bring silks, damasks, porcelain, iron and copper, fruits and animals... The trade is so large that much of the silver that comes from New Spain goes to China every year."' }, q: 'This source BEST supports which claim?', options: [{ t: 'Manila was a link that sent American silver to China', ok: true }, { t: 'China bought nothing from Manila' }, { t: 'The Philippines produced most of the silver' }, { t: 'Spain traded only with Europe, never with Asia' }], why: 'Silver in, Chinese goods out.' },
    { source: { h: 'Same source', text: '"...much of the silver that comes from New Spain goes to China every year."' }, q: 'Why might a Spanish official see this flow of silver as a PROBLEM?', options: [{ t: 'Under mercantilism, silver leaving the empire meant lost wealth', ok: true }, { t: 'Silver was useless in Spain, so he wanted to sell even more' }, { t: 'Chinese merchants refused to accept silver coins' }, { t: 'He wanted Spain to buy more silk' }], why: 'Contextualization: mercantilist thinking.' },
  ],
};

export function journal(state) {
  const f = state.flags;
  return [
    { done: f.fleetDone, started: true, name: 'Big puzzle: The Dutch Blockade', hint: 'Lakan, at the gate of Fort Santiago (north-west).', game: 'fleet' },
    { done: f.quiz1Done, started: f.fleetDone, name: 'Game show: Manila Round 1', hint: f.fleetDone ? 'Sun Mei, in front of the cathedral.' : 'Locked.', game: 'quiz1' },
    { done: f.galleonDone, started: f.quiz1Done, name: 'Big puzzle: Load the Galleon', hint: f.quiz1Done ? 'Doña Luisa, on the quay (west).' : 'Locked.', game: 'galleon' },
    { done: f.finalDone, started: f.galleonDone, name: 'Game show: Manila Grand Final', hint: f.galleonDone ? 'Governor Fajardo, west of the cathedral square.' : 'Locked.', game: 'final' },
  ];
}
export const RESULTS = [['fleet', 'The Dutch Blockade'], ['quiz1', 'Time Trivia Round 1'], ['galleon', 'Load the Galleon'], ['final', 'Manila Grand Final']];
export const LEARNED = 'The {{galleon|Manila galleons}} linked Acapulco and Manila, carrying American silver to Asia and silk and porcelain back, creating the {{globaltrade|first global economy}}. China\'s {{singlewhip|demand for silver}} drove the trade, and Chinese {{sangley|Sangleys}} in the {{parian|Parián}} ran much of it. Spain ruled through {{friars}} and the forced {{polo}} labor. The Dutch {{voc|VOC}}, a {{jointstock|joint-stock company}}, challenged Spain at sea, while Tokugawa Japan shut out Christianity.';

export const INVENTIONS = [
  { id: 'porcelain', name: 'Kraak porcelain', ic: '🏺', pos: [25, -14], text: 'Blue-and-white porcelain from Jingdezhen. Europeans and Mexicans paid fortunes for it, and potters in Puebla and Delft copied it.' },
  { id: 'camote', name: 'The sweet potato', ic: '🍠', pos: [-7, 24], text: 'From the Americas to the Philippines, and on to Fujian around 1594. It grew where rice could not, and saved Chinese farmers in famines.' },
  { id: 'chop', name: 'Chop-marked silver', ic: '🪙', pos: [13, -18], text: 'Chinese merchants stamped coins after testing them for purity. A peso with many chop marks had passed through many hands.' },
  { id: 'silk', name: 'Silk for Mexico', ic: '🧵', pos: [24, 9], text: 'Chinese silk sold so well in Mexico that Spain\'s silk weavers complained, and the King tried to limit the trade.' },
  { id: 'molave', name: 'Galleon timber', ic: '🪵', pos: [-20, -7.6], text: 'Galleons were built in Cavite from Philippine hardwoods like molave and teak, so tough that cannonballs bounced off them, it was said.' },
];
export const HUNT_HINT = 'María, near the portal path on the south side.';
export const HUNT_DONE = { artifact: ['Treasures of the galleon trade', 'Porcelain, sweet potatoes, stamped silver, silk and timber. Four continents in one harbor.'], kid: 'maria', bubble: 'All five! María will want to hear about this. Go and tell her.' };
