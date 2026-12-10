// Level 3 · City 2: Isfahan, Safavid Empire, 1611 CE
// AP World History: Modern, Topic 3.3 Empires: Belief Systems (and 3.2 administration)
// Structure: opening film → 2 big puzzles (The Ledger of New Julfa, The Shah's Silk Caravan) + 2 game shows, plus the inventions hunt.
import { buildIsfahan } from './isfahan-world.js';
import { julfaLedger, silkCaravan } from '../puzzles13.js';
import { quizShow } from '../quizshow.js';

export const buildWorld = buildIsfahan;
export const MUSIC = { intro: 'audio/music/isfahan-intro.mp3', walk: 'audio/music/isfahan-walk.mp3' };
export const VOICES = { safar: 210, host: 300, taqi: 190, abbas: 150, bahai: 170, shirley: 260, allahverdi: 200, reza: 280, mustafa: 230, maryam: 370, darius: 470 };
export const LOWER = ['shia', 'sunni', 'safavid', 'ghulam', 'reformation'];
export const NEXT = null;
export const START_HINT = 'The <b>!</b> marks your mission. Khwaja Safar, an Armenian merchant, is outside the church in New Julfa, just west of here.';
export const GAMES = { ledger: p => julfaLedger(p), silk: p => silkCaravan(p), quiz1: () => quizShow(QUIZ1), final: () => quizShow(QUIZ_FINAL) };
export const GAME_NAMES = { ledger: 'The Ledger of New Julfa', silk: 'The Shah\'s Silk Caravan', quiz1: 'Time Trivia: Isfahan Round 1', final: 'Time Trivia: Isfahan Grand Final' };

export const WARDROBE = [
  { id: 'qizilbash', name: 'Qizilbash warrior', note: 'The red cap with twelve folds, one for each of the twelve Shia imams. Qizilbash means "red head" in Turkish.', boy: { shirt: 0x2f6a4a, pants: 0x3a2a1a, robe: true, belt: 0xd4a017, hat: 'tall', hatColor: 0xa8281c }, girl: { shirt: 0x2f6a4a, pants: 0x3a2a1a, robe: true, belt: 0xd4a017, hat: 'tall', hatColor: 0xa8281c } },
  { id: 'merchant', name: 'Isfahan merchant', note: 'A silk robe and a turban wrapped around a pointed cap. Safavid fashion loved bold patterned silk.', boy: { shirt: 0x1f6fb8, pants: 0x2a3a4a, robe: true, belt: 0xd4a017, hat: 'turban', hatColor: 0xf5f0e0 }, girl: { shirt: 0x7a2a8a, pants: 0x3a1a4a, robe: true, belt: 0xd4a017, hat: 'veil', hatColor: 0xf5f0e0 } },
  { id: 'armenian', name: 'Armenian of New Julfa', note: 'A long dark coat and a fur-trimmed cap. Armenian merchants dressed richly but carefully: they were Christians in a Muslim empire.', boy: { shirt: 0x3a2a4a, pants: 0x1a1a2a, robe: true, belt: 0xd4a017, hat: 'cap', hatColor: 0x6b4423 }, girl: { shirt: 0x8a1a2a, pants: 0x3a1a1a, robe: true, belt: 0xd4a017, hat: 'veil', hatColor: 0xf5f0e0 } },
];

export const LEVEL = {
  id: 'L3-isfahan',
  title: 'Level 3 · Land-Based Empires',
  place: 'Isfahan, Safavid Empire · 1611 CE',
  currency: { name: 'abbasi', label: 'Silver abbasi', glyph: '◎', note: 'Silver coins named after Shah Abbas himself', rate: 50 },
  start: { x: 0, z: 19 },
  artifactsTotal: 5,
  cityName: 'Isfahan',
};

export const GLOSSARY = {
  'safavid': { term: 'Safavid Empire', def: 'The empire that ruled Iran from 1501 to 1736. Its founder, Shah Ismail, made Shia Islam the official religion.', vi: 'Đế quốc Safavid' },
  'shia': { term: 'Shia Islam', def: 'The branch of Islam whose followers believe leadership of the Muslim community should have passed through Ali, the Prophet Muhammad\'s cousin and son-in-law, and his descendants (the imams).', vi: 'Hồi giáo Shia' },
  'sunni': { term: 'Sunni Islam', def: 'The largest branch of Islam, whose followers accept the first four caliphs chosen after Muhammad\'s death. The Ottomans and Mughals were Sunni.', vi: 'Hồi giáo Sunni' },
  'split': { term: 'Sunni-Shia split', def: 'The division of Islam that began over who should lead the community after Muhammad died in 632. The rivalry between the Sunni Ottomans and Shia Safavids made it political as well.', vi: 'chia rẽ Sunni-Shia' },
  'abbas': { term: 'Shah Abbas I', def: 'Safavid ruler from 1588 to 1629. He reformed the army, moved the capital to Isfahan, built Naqsh-e Jahan Square, and won back land from the Ottomans.', vi: 'Shah Abbas I' },
  'ghulam': { term: 'Ghulams', def: 'Enslaved soldiers and officials, mostly Georgian, Armenian and Circassian Christians converted to Islam, who served Shah Abbas. Like the Ottoman devshirme, they were loyal only to the ruler.', vi: 'quân ghulam' },
  'qizilbash': { term: 'Qizilbash', def: 'Turkic tribal warriors who helped found the Safavid state. Shah Abbas reduced their power by building a new army of ghulams.', vi: 'quân Qizilbash' },
  'reformation': { term: 'Protestant Reformation', def: 'The split in western Christianity that began in 1517, when Martin Luther challenged the Catholic Church. It led to new Protestant churches and religious wars in Europe.', vi: 'Cải cách Tin Lành' },
  'sikhism': { term: 'Sikhism', def: 'A religion founded in the Punjab around 1500 by Guru Nanak. It teaches belief in one God and equality, and blends ideas from Hinduism and Islam.', vi: 'đạo Sikh' },
  'chaldiran': { term: 'Battle of Chaldiran (1514)', def: 'An Ottoman victory over the Safavids. Ottoman cannons and muskets defeated Safavid cavalry, and the border between the two empires became a Sunni-Shia frontier.', vi: 'trận Chaldiran (1514)' },
  'monopoly': { term: 'Royal monopoly', def: 'Control of a trade by the ruler alone. Shah Abbas made the export of raw silk a royal monopoly to fund his state.', vi: 'độc quyền hoàng gia' },
};

export const CAST = {
  safar: { name: 'Khwaja Safar', title: 'Armenian merchant of New Julfa', look: { shirt: 0x3a2a4a, pants: 0x1a1a2a, robe: true, hat: 'cap', hatColor: 0x6b4423, face: 'beard', belt: 0xd4a017 }, pos: [-12, 17.2], face: Math.PI / 2, marker: '!' },
  host: { name: 'Naqqal Reza', title: 'Storyteller of the Shahnameh, and game show host', look: { shirt: 0xa8281c, pants: 0x3a1a1a, robe: true, hat: 'turban', hatColor: 0xf5f0e0, face: 'grin', belt: 0xd4a017 }, pos: [0, 2.4], face: 0, marker: null },
  taqi: { name: 'Mirza Taqi', title: 'Royal agent of the Shah\'s silk monopoly', look: { shirt: 0x1f6fb8, pants: 0x2a3a4a, robe: true, hat: 'turban', hatColor: 0xa8281c, face: 'stern', belt: 0xd4a017 }, pos: [-8, -12], face: 0, marker: null },
  abbas: { name: 'Shah Abbas', title: 'Shah of the Safavid Empire', look: { shirt: 0xa8281c, pants: 0x3a1a1a, robe: true, hat: 'turban', hatColor: 0xf5f0e0, face: 'beard', belt: 0xd4a017 }, pos: [-10.8, -6], face: Math.PI / 2, marker: null },
  bahai: { name: 'Shaykh Baha\'i', title: 'Scholar, mathematician and architect', look: { shirt: 0x3a3a4a, pants: 0x2a2a34, robe: true, hat: 'turban', hatColor: 0xf5f0e0, face: 'beard', belt: 0xe8dcc0 }, pos: [3.2, -15], face: 0, marker: null },
  shirley: { name: 'Robert Shirley', title: 'English adventurer at the Shah\'s court', look: { shirt: 0x1b1b1b, pants: 0x1b1b1b, hat: 'cap', hatColor: 0x1b1b1b, face: 'beard', belt: 0xd4a017 }, pos: [8, -2], face: -Math.PI / 2, marker: null },
  allahverdi: { name: 'Allahverdi Khan', title: 'Georgian-born commander, builder of the bridge', look: { shirt: 0x2f6a4a, pants: 0x3a2a1a, robe: true, hat: 'tall', hatColor: 0xa8281c, face: 'stern', belt: 0xd4a017 }, pos: [-4, 10.6], face: 0, marker: null },
  reza: { name: 'Reza Abbasi', title: 'Painter of the royal workshop', look: { shirt: 0x7a5a2a, pants: 0x3a2a1a, robe: true, hat: 'turban', hatColor: 0xd4a017, face: 'smile', belt: 0x2f8a4a }, pos: [-8, 1.6], face: Math.PI, marker: null },
  mustafa: { name: 'Mustafa', title: 'Ottoman merchant from Bursa', look: { shirt: 0x1f8a8a, pants: 0x2a3a4a, robe: true, hat: 'turban', hatColor: 0xf5f0e0, face: 'worried', belt: 0xa8281c }, pos: [8, 1.6], face: Math.PI, marker: null },
  maryam: { name: 'Maryam', title: 'Carpet weaver from Kashan', look: { shirt: 0x7a2a8a, pants: 0x3a1a4a, robe: true, hat: 'veil', hatColor: 0xf5f0e0, face: 'smile', belt: 0xd4a017 }, pos: [8, -12], face: 0, marker: null },
  darius: { name: 'Little Dariush', title: 'Curious kid', look: { shirt: 0x2aa0b8, pants: 0x3a2a1a, hat: 'cap', hatColor: 0xa8281c, face: 'grin' }, pos: [1.8, 20.4], face: 0, marker: '?' },
};

export const OBJECTIVE_START = 'Find Khwaja Safar outside the Armenian church in New Julfa (just west).';

export const CINEMATIC = [
  { type: 'image', audio: 'audio/l3b/cine1.mp3', dur: 11.5, text: 'Isfahan, 1611. Shah Abbas has made this city the new capital of the Safavid Empire, and built one of the largest squares in the world at its heart.',
    imgs: [{ file: 'Naqsh-e Jahan Square by Pascal Coste 1.jpg', kb: 'panRight', credit: 'Naqsh-e Jahan Square, drawn by Pascal Coste, 1840s. Public domain.' }] },
  { type: 'image', audio: 'audio/l3b/cine2.mp3', dur: 11.6, text: 'A century ago, Shah Ismail founded this empire and made Shia Islam the faith of Iran. Many Sunnis were forced to convert, or killed.',
    imgs: [{ file: 'A painting in Chehel Sotoun1.jpg', kb: 'zoomIn', credit: 'The Battle of Chaldiran, wall painting in the Chehel Sotoun palace, Isfahan. Photo: Amirpashaei, CC BY-SA 4.0.' }] },
  { type: 'image', audio: 'audio/l3b/cine3.mp3', dur: 13.2, text: 'That made the Sunni Ottomans their bitter enemies. At Chaldiran in 1514, Ottoman cannons crushed the Safavid cavalry. The two empires have fought ever since.',
    imgs: [{ file: 'A painting in Chehel Sotoun1.jpg', kb: 'panDown', credit: 'The Battle of Chaldiran, Chehel Sotoun palace. Photo: Amirpashaei, CC BY-SA 4.0.' }] },
  { type: 'image', audio: 'audio/l3b/cine4.mp3', dur: 10.6, text: 'Shah Abbas learned the lesson. He built a new army with guns, of enslaved soldiers loyal only to him, and won back lost lands.',
    imgs: [{ file: '12 Abu\'l Hasan Jahangir Welcoming Shah \'Abbas, ca. 1618, Freer Gallery of Art, Washington DC.jpg', kb: 'zoomIn', contain: true, bg: '#e9dfc4', credit: 'Shah Abbas (right) embraced by the Mughal emperor Jahangir, an imagined meeting painted by Bishandas, about 1618. Freer Gallery of Art. Public domain.' }] },
  { type: 'image', audio: 'audio/l3b/cine5.mp3', dur: 6.9, text: 'He also welcomed traders from Europe and India, and made Persian silk the treasure of his empire.',
    imgs: [{ file: 'Shah Abbas I engraving by Dominicus Custos - Antwerp artist printer and engraver.jpg', kb: 'zoomIn', contain: true, bg: '#e9dfc4', credit: 'Shah Abbas, engraving by Dominicus Custos of Antwerp, 1600s. Public domain.' }] },
  { type: 'game', audio: 'audio/l3b/cine6.mp3', dur: 4.6, text: 'Cross the river into the Shah\'s city. Welcome to Isfahan.',
    from: [0, 24, 44], to: [0, 9, 30], look: [0, 1, 19], lookTo: [0, 1, 19] },
];

export const INTRO = [
  { title: 'Welcome to Isfahan', body: 'Tap <span class="term" data-k="safavid">underlined words</span> for definitions and the Vietnamese.<br><br>The money here is the <b>silver abbasi</b>, a coin named after the Shah. Your thousands of akçe just became a handful.', astro: 'Isfahan: "Isfahan is half the world," people said. This city is about belief: how one religion split in two, and how rulers used faith to build, and to fight. Remember: the Ottomans are just over the border, and they are Sunni.' },
];

export function quests(api) {
  const { say, astro, flag, artifact, objective, marker, portal, play } = api;
  return {
    async safar() {
      if (flag('ledgerDone')) { await say('safar', 'My accounts balance, thanks to you. Now go across the bridge into the great square. Naqqal Reza is telling stories, and running a game.'); return; }
      if (api.progressOf('ledger')) await say('safar', 'Back to the ledger? Good. Numbers do not lie, but they do hide.');
      else {
        await say('safar', 'Barev! I am Khwaja Safar. Seven years ago the Shah moved our whole town here from Julfa, in Armenia. We lost everything on the road. Now we sell his silk from Amsterdam to Manila.');
        await astro('A serious note: the deportation of 1604 was brutal; thousands of Armenians died. Shah Abbas then gave them land, freedom of worship, and the silk trade. Both are true.');
        await say('safar', 'My clerk has gone to his wedding and left the ledger half done. Every row and column of numbers must add up. Can you finish it?');
        await astro('A Kakuro puzzle: each run of white squares adds up to the number in the dark square before it. No digit repeats inside a run. You can leave and come back.');
      }
      const r = await play('ledger');
      if (r.exited) { await say('safar', 'Go, rest. The ledger will still be here. Unfortunately.'); return; }
      flag('ledgerDone', true); marker('safar', null);
      artifact('Armenian merchant\'s ledger', 'A ledger from New Julfa. Armenian merchants used letters, contracts and credit to run a network across three continents.');
      await say('safar', 'Perfect! Take this as a souvenir. Now cross the bridge into the city: Naqqal Reza is telling stories by the bazaar gate on the square.');
      objective('Cross the Si-o-se-pol bridge and find Naqqal Reza at the bazaar gate of the great square.');
      marker('host', '!');
    },
    async host() {
      if (flag('ledgerDone') && !flag('quiz1Done')) {
        await say('host', 'Gather round, people of Isfahan! Tonight I tell not of Rostam and the White Demon, but of YOU! Welcome to Astro\'s Time Trivia!');
        const r = await play('quiz1');
        if (r.exited) { await say('host', 'You leave before the hero wins? Unthinkable!'); return; }
        flag('quiz1Done', true); marker('host', null);
        artifact('A page of the Shahnameh', 'The Persian "Book of Kings", written by Ferdowsi around 1010. Storytellers recited it in coffeehouses for centuries.');
        await say('host', 'A tale worthy of the Shahnameh! Now, Mirza Taqi, the Shah\'s silk agent, needs help with a caravan. He is at the north-west of the square, near the stalls.');
        objective('Find Mirza Taqi, the silk agent, at the north-west of the square.');
        marker('taqi', '!');
        return;
      }
      await say('host', 'Rostam fought the White Demon for seven days! Or was it three? Every storyteller tells it differently.');
    },
    async taqi() {
      if (flag('silkDone')) { await say('taqi', 'The silk is on its way. And now the Shah himself wishes to see you, on the porch of the Ali Qapu palace.'); return; }
      if (!flag('quiz1Done')) { await say('taqi', 'I am Mirza Taqi, agent of the Shah\'s silk. Do not touch the bales.'); return; }
      if (api.progressOf('silk')) await say('taqi', 'Back again? Good. The caravan cannot wait.');
      else {
        await say('taqi', 'Reza says you are clever. Good. Only the Shah may sell raw silk abroad: it is his monopoly. I must pack caravans for Tabriz, Aleppo and Hormuz, and every load must earn the most it can.');
        await astro('A royal {{monopoly}}: like the Mughal and Qing rulers, Shah Abbas used trade to pay for his state and army.');
        await astro('The same packing puzzle as in Samarkand. Find the most valuable load the camels can carry. You can leave and come back.');
      }
      const r = await play('silk');
      if (r.exited) { await say('taqi', 'Go. The camels will complain, but they always do.'); return; }
      flag('silkDone', true); marker('taqi', null);
      artifact('Bale of Gilan silk', 'Raw silk from the province of Gilan on the Caspian Sea. Europe\'s silk weavers bought it eagerly.');
      await say('taqi', 'Excellent! The Shah has heard of you. He is on the porch of the Ali Qapu palace, on the west side of the square. Go, and bow low.');
      objective('Go to the Ali Qapu palace (west side of the square) and meet Shah Abbas.');
      marker('abbas', '!');
    },
    async abbas() {
      if (flag('finalDone')) { await say('abbas', 'Go well, traveler. Remember: Isfahan is half the world.'); return; }
      if (!flag('silkDone')) { await say('abbas', 'The Shah is watching the polo. Do not block his view.'); return; }
      if (!flag('abbasTalked')) {
        flag('abbasTalked', true);
        await say('abbas', 'So you are the clever stranger. I am Abbas, Shah of Iran. When I came to the throne, the Ottomans held our western lands and the Uzbeks our eastern ones. I took them back.');
        await astro('To do it, he reduced the power of the {{qizilbash}} tribal warriors and built an army of {{ghulam|ghulams}}: enslaved Georgian, Armenian and Circassian soldiers armed with muskets. Sound familiar? It is like the Ottoman Janissaries.');
        await say('abbas', 'I am a servant of the Twelve Imams. Every Friday the prayer here is said in the Shia way. My people are one in faith, and that makes us strong against the Sultan.');
        await astro('Religion as a tool of state: the Safavids made {{shia|Shia Islam}} part of Iranian identity, while their Sunni neighbors called them heretics. It still shapes the Middle East today.');
        await say('abbas', 'Now, show me what you have learned.');
      }
      const r = await play('final');
      if (r.exited) { await say('abbas', 'You may go. For now.'); return; }
      flag('finalDone', true); marker('abbas', null);
      artifact('Safavid carpet fragment', 'A piece of a royal carpet from the Shah\'s workshops. Safavid carpets were given as diplomatic gifts to kings in Europe and India.');
      await astro('Shah Abbas died in 1629. The Safavids lasted until 1722, when Afghan invaders took Isfahan. But Iran stayed Shia. The portal is back across the bridge, to the south.');
      objective('Cross the bridge and walk south to the time portal.');
      portal();
    },
    async bahai() {
      await say('bahai', 'I am Baha\'i. I teach law, mathematics and astronomy. The Shah asked me to work out the direction of Mecca for his new mosque. It must be exact.');
      await astro('Shaykh Baha\'i was a real polymath: a religious scholar, a poet, a mathematician and an engineer. Learning and faith went together.');
    },
    async shirley() {
      await say('shirley', 'Robert Shirley, of England, at your service. My brother and I came to help the Shah build an army with cannons. Now he sends me to the kings of Europe to make an alliance against the Turks.');
      await astro('The Shirley brothers were real. Europe and Iran shared an enemy: the Ottomans. "The enemy of my enemy is my friend."');
    },
    async allahverdi() {
      await say('allahverdi', 'I was born a Christian in Georgia, taken as a boy, and raised as a ghulam. Now I command the Shah\'s armies, and I built that bridge with thirty-three arches.');
      await astro('Allahverdi Khan really did build the Si-o-se-pol bridge. Like the Ottoman devshirme, the {{ghulam}} system took children by force, and made some of them very powerful.');
    },
    async reza() {
      await say('reza', 'I am Reza, painter to the Shah. Others paint big books of kings and battles. I paint single pages: a young man reading, a lover, a dervish. People collect them in albums.');
      await astro('Reza Abbasi changed Persian painting, focusing on everyday people and single portraits that ordinary rich buyers could afford.');
    },
    async mustafa() {
      await say('mustafa', 'I am from Bursa, in the Ottoman lands. Yes, our sultans are at war, and yes, they call each other heretics. But silk is silk. I buy it here and weave it at home.');
      await astro('Even enemies traded. Religious rivalry between the {{sunni|Sunni}} Ottomans and {{shia|Shia}} Safavids was real, but so was business.');
    },
    async maryam() {
      await say('maryam', 'I weave carpets in the Shah\'s workshop. One carpet can take a year: thousands and thousands of knots. My daughter ties the knots faster than I do now.');
      await astro('Under Shah Abbas, carpet weaving became a state industry. Persian carpets became luxury exports to Europe and India.');
    },
    async darius() {
      if (flag('huntDone')) { await say('darius', 'You found them ALL! I am going to be a polo player. Or an architect. Or both!'); return; }
      if (flag('huntStarted')) { await say('darius', `You have found ${api.inventionsFound()} of 5! Use the radar. More bars means closer!`); return; }
      marker('darius', null);
      await say('darius', 'Salaam! Five Persian treasures are hidden around Isfahan. My cousin says I am too small to find them. Can you help?');
      await astro('Radar on. Five treasures, one small but determined cousin-defeater. Go.');
      flag('huntStarted', true);
      api.startHunt();
    },
  };
}

export const QUIZ1 = {
  title: 'Isfahan Round 1 · Faith and Empire',
  subtitle: 'Live from Naqsh-e Jahan Square, 1611',
  time: 25,
  friend: { name: 'Khwaja Safar' },
  questions: [
    { q: 'Which branch of Islam did the Safavids make the official religion of Iran?', options: [{ t: 'Shia Islam', ok: true }, { t: 'Sunni Islam' }, { t: 'Sufism only' }, { t: 'None; they were Christian' }], why: 'Shah Ismail made {{shia|Shia Islam}} the state religion after 1501.' },
    { q: 'The Sunni-Shia split began over...', options: [{ t: 'Who should lead the Muslim community after Muhammad died', ok: true }, { t: 'Whether to pray in Arabic or in the local language of each region' }, { t: 'A trade dispute between merchants' }, { t: 'The Crusades and the loss of Jerusalem to Christian armies' }], why: 'The {{split|Sunni-Shia split}} dates from 632 CE.' },
    { q: 'Which empire was the Safavids\' main Sunni rival?', options: [{ t: 'The Ottoman Empire', ok: true }, { t: 'The Mughal Empire of India' }, { t: 'The Ming dynasty of China' }, { t: 'The Mali Empire' }], why: 'The Ottomans and Safavids fought on and off for over a century.' },
    { q: 'What happened at the Battle of Chaldiran in 1514?', options: [{ t: 'Ottoman gunpowder weapons defeated the Safavid cavalry', ok: true }, { t: 'The Safavids conquered Istanbul' }, { t: 'The Mughals invaded Iran and captured the city of Isfahan' }, { t: 'The Portuguese took Hormuz' }], why: '{{chaldiran|Chaldiran}} showed the power of gunpowder.' },
    { q: 'Who were the ghulams?', options: [{ t: 'Enslaved soldiers and officials loyal only to the Shah', ok: true }, { t: 'Armenian silk merchants' }, { t: 'Persian poets who wrote for the court of the Shah in Isfahan' }, { t: 'European ambassadors who came to make alliances with Iran' }], why: 'Like Janissaries, {{ghulam|ghulams}} strengthened the ruler against the old nobility.' },
    { q: 'Which good did Shah Abbas make a royal monopoly?', options: [{ t: 'Raw silk', ok: true }, { t: 'Green tea' }, { t: 'Gold coins' }, { t: 'Opium poppies' }], why: 'A royal {{monopoly}} funded the state.' },
    { q: 'At about the same time, Christianity in western Europe was divided by...', options: [{ t: 'The Protestant Reformation', ok: true }, { t: 'The Avignon papacy and its rival popes' }, { t: 'The Great Schism of 1054 with Constantinople' }, { t: 'The Mongol invasions' }], why: 'Martin Luther\'s challenge in 1517 started the {{reformation|Reformation}}.' },
    { q: 'Why did Shah Abbas build Naqsh-e Jahan Square and the Shah Mosque?', options: [{ t: 'To show his power and religious legitimacy', ok: true }, { t: 'To store the silk that the royal monopoly sold to Europe' }, { t: 'To house the Ottoman ambassador' }, { t: 'For the training of his army and its cavalry horses only' }], why: 'Monumental architecture again: like Süleyman in Istanbul.' },
  ],
};

export const QUIZ_FINAL = {
  title: 'Isfahan Grand Final',
  subtitle: 'Live from the porch of Ali Qapu',
  time: 30,
  friend: { name: 'Reza Abbasi' },
  questions: [
    { q: 'How did the Sunni-Shia split affect politics between 1450 and 1750?', options: [{ t: 'It deepened the rivalry between the Sunni Ottomans and the Shia Safavids', ok: true }, { t: 'It ended all wars in the Middle East' }, { t: 'It united the Ottomans and Safavids' }, { t: 'It only mattered in China, where the Ming rulers feared Muslim rebels in the west' }], why: 'Religious difference became a border, and a reason for war.' },
    { q: 'Which religion did Guru Nanak found in South Asia around 1500?', options: [{ t: 'Sikhism', ok: true }, { t: 'Buddhism' }, { t: 'Jainism' }, { t: 'Zoroastrianism' }], why: '{{sikhism|Sikhism}} blended Hindu and Islamic ideas with its own teachings.' },
    { q: 'What did the Protestant Reformation and the Sunni-Shia split have in common?', options: [{ t: 'Both divided a major religion and led to political conflict', ok: true }, { t: 'Both began as arguments about taxes on trade' }, { t: 'Both ended slavery in the lands where they took place' }, { t: 'Both were started by Shah Abbas' }], why: 'Comparison: Topic 3.3 asks you to see these side by side.' },
    { q: 'How was the ghulam system similar to the devshirme?', options: [{ t: 'Both used enslaved, converted Christian boys to create officials loyal only to the ruler', ok: true }, { t: 'Both recruited only noble sons' }, { t: 'Both were systems of taxation' }, { t: 'Both were Mughal inventions' }], why: 'Both helped rulers control powerful nobles.' },
    { q: 'Why did Shah Abbas move Armenians to New Julfa?', options: [{ t: 'To use their merchant skills in the silk trade, and to keep them away from the Ottomans', ok: true }, { t: 'To convert them to Shia Islam immediately' }, { t: 'To build a navy for the Persian Gulf' }, { t: 'Because they asked to move' }], why: 'Forced, and economically motivated.' },
    { q: 'Which BEST describes the Safavids\' treatment of religious minorities?', options: [{ t: 'Pressure to convert Sunnis, but tolerance for useful Christian and Jewish communities', ok: true }, { t: 'Complete equality for all' }, { t: 'All non-Shia were expelled' }, { t: 'They had no religious policy' }], why: 'Policy depended on politics and usefulness.' },
    { q: 'Why were Shah Abbas and European kings sometimes allies?', options: [{ t: 'They shared an enemy: the Ottoman Empire', ok: true }, { t: 'They were all Christians who shared one church' }, { t: 'They were related by marriage' }, { t: 'They feared the growing power of the Mughal Empire' }], why: 'Strategy beat religion.' },
    { q: 'What helped the Safavids win back territory under Shah Abbas?', options: [{ t: 'A modernized army with muskets and cannons', ok: true }, { t: 'A navy of treasure ships' }, { t: 'Mongol allies from Central Asia, who sent cavalry' }, { t: 'Building a great wall along the Ottoman border' }], why: 'The Safavids were a gunpowder empire too.' },
    { source: { h: 'Source: Jean Chardin, a French jeweler who lived in Isfahan, writing in the 1670s (paraphrased)', text: '"The Persians are the most civil people in the East... but they hate the Turks more than they hate the Christians, because of the difference in their religion."' }, q: 'The source best supports which claim?', options: [{ t: 'The Sunni-Shia divide created strong hostility between Persians and Ottomans', ok: true }, { t: 'Persians and Turks were close allies' }, { t: 'Persians hated all foreigners equally' }, { t: 'Persians were Christian, and so were natural allies of the kingdoms of Europe' }], why: 'Evidence of religious rivalry between two Muslim empires.' },
    { source: { h: 'Same source', text: '"...they hate the Turks more than they hate the Christians..."' }, q: 'Why should historians use Chardin\'s account with some care?', options: [{ t: 'He was a European outsider who may have generalized about a whole people', ok: true }, { t: 'He never visited Iran, and copied his account from the books of other travelers' }, { t: 'He was paid by the Shah to praise the empire' }, { t: 'He wrote two hundred years after the events' }], why: 'Sourcing: point of view. Travelers\' accounts are useful, and limited.' },
  ],
};

export function journal(state) {
  const f = state.flags;
  return [
    { done: f.ledgerDone, started: true, name: 'Big puzzle: The Ledger of New Julfa', hint: 'Khwaja Safar, outside the Armenian church.', game: 'ledger' },
    { done: f.quiz1Done, started: f.ledgerDone, name: 'Game show: Isfahan Round 1', hint: f.ledgerDone ? 'Naqqal Reza, at the bazaar gate of the square.' : 'Locked.', game: 'quiz1' },
    { done: f.silkDone, started: f.quiz1Done, name: 'Big puzzle: The Shah\'s Silk Caravan', hint: f.quiz1Done ? 'Mirza Taqi, north-west of the square.' : 'Locked.', game: 'silk' },
    { done: f.finalDone, started: f.silkDone, name: 'Game show: Isfahan Grand Final', hint: f.silkDone ? 'Shah Abbas, on the porch of Ali Qapu.' : 'Locked.', game: 'final' },
  ];
}
export const RESULTS = [['ledger', 'The Ledger of New Julfa'], ['quiz1', 'Time Trivia Round 1'], ['silk', 'The Shah\'s Silk Caravan'], ['final', 'Grand Final']];
export const LEARNED = 'The {{safavid|Safavid Empire}} made {{shia|Shia Islam}} the faith of Iran, deepening the {{split|Sunni-Shia split}} and its rivalry with the {{sunni|Sunni}} Ottomans, who won at {{chaldiran|Chaldiran}} in 1514. {{abbas|Shah Abbas}} built a gunpowder army of {{ghulam|ghulams}} to weaken the {{qizilbash}}, made silk a royal {{monopoly}}, and showed his legitimacy through Isfahan\'s great square and mosques. At the same time, the {{reformation|Protestant Reformation}} split western Christianity, and {{sikhism|Sikhism}} arose in South Asia.';

export const INVENTIONS = [
  { id: 'carpet', name: 'The Persian carpet', ic: '🧶', pos: [-24.4, -8], text: 'Safavid workshops wove carpets with up to 300 knots per square centimeter. Designs came from the royal painters, so a carpet could match a book or a tile panel.' },
  { id: 'haftrangi', name: 'Seven-color tiles', ic: '🟦', pos: [24.4, -9], text: 'To build fast, Safavid builders used haft-rangi tiles: whole pictures painted on square tiles, instead of slow mosaics of cut pieces.' },
  { id: 'qanat', name: 'The qanat', ic: '💧', pos: [-24.4, 22], text: 'Underground canals bring water from the mountains to the plains without losing it to evaporation. Iran has used them for 3,000 years.' },
  { id: 'pigeon', name: 'Pigeon towers', ic: '🕊️', pos: [24.4, 24], text: 'Tall towers housed thousands of pigeons. Their droppings were collected as fertilizer for melon fields.' },
  { id: 'album', name: 'The single-page painting', ic: '🖼️', pos: [-6, -24.6], text: 'Painters like Reza Abbasi sold single paintings to collectors, who put them into albums. Art was no longer only for kings.' },
];
export const HUNT_HINT = 'Little Dariush, near the portal path on the south bank.';
export const HUNT_DONE = { artifact: ['Treasures of Isfahan', 'A carpet, tiles, a qanat, a pigeon tower and an album painting. Half the world, indeed.'], kid: 'darius', bubble: 'All five! Little Dariush will want to hear about this. Go and tell him.' };
