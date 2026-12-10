// Level 2 · City 2: Karakorum, Mongol Empire, 1254 CE
// AP World History: Modern, Topic 2.2 The Mongol Empire and the Making of the Modern World
// Structure: opening film → 2 big puzzles (the Yam Relay, the Khan's Feast) + 2 game shows, plus the inventions hunt.
import { buildKarakorum } from './karakorum-world.js';
import { yamRelay, khanFeast } from '../puzzles8.js';
import { quizShow } from '../quizshow.js';

export const buildWorld = buildKarakorum;
export const MUSIC = { intro: 'audio/music/karakorum-intro.mp3', walk: 'audio/music/karakorum-walk.mp3' };
export const VOICES = { bayan: 180, host: 310, william: 240, mongke: 150, boucher: 260, mahmud: 210, liu: 280, khulan: 360, tashi: 230, juvaini: 200, altan: 460 };
export const LOWER = ['yam', 'paiza', 'khanate', 'ger', 'kumis'];
export const NEXT = null;
export const START_HINT = 'The <b>!</b> marks your mission. Bayan, the yam officer, is at the relay station near the south gate, next to the horses.';
export const GAMES = { yam: p => yamRelay(p), feast: p => khanFeast(p), quiz1: () => quizShow(QUIZ1), final: () => quizShow(QUIZ_FINAL) };
export const GAME_NAMES = { yam: 'The Yam Relay', feast: 'The Khan\'s Feast', quiz1: 'Time Trivia: Karakorum Round 1', final: 'Time Trivia: Karakorum Grand Final' };

export const WARDROBE = [
  { id: 'rider', name: 'Mongol rider', note: 'A thick deel (wrapped coat), a wide sash and a fur-trimmed hat. Mongol women rode and herded too.', boy: { shirt: 0x2e6fb5, pants: 0x3a2a1a, robe: true, belt: 0xd4a017, hat: 'cap', hatColor: 0x8a5a2b }, girl: { shirt: 0xa8281c, pants: 0x3a2a1a, robe: true, belt: 0xd4a017, hat: 'cap', hatColor: 0x8a5a2b, hair: 'braids' } },
  { id: 'noble', name: 'Mongol noble', note: 'Gold-woven silk (nasij) from Persian weavers. Noblewomen wore a tall headdress called a boqta.', boy: { shirt: 0xd4a017, pants: 0x5a1a1a, robe: true, belt: 0xa8281c, hat: 'cap', hatColor: 0xa8281c }, girl: { shirt: 0x7a2a8a, pants: 0x3a1a4a, robe: true, belt: 0xd4a017, hat: 'crown', hatColor: 0xa8281c } },
  { id: 'envoy', name: 'Foreign envoy', note: 'Whatever you wore at home. Karakorum was full of visitors from Europe, Persia, China and beyond.', boy: { shirt: 0x6a4a2a, pants: 0x3a2a1a, robe: true, belt: 0xe8dcc0, hat: 'hood', hatColor: 0x6a4a2a }, girl: { shirt: 0x6a4a2a, pants: 0x3a2a1a, robe: true, belt: 0xe8dcc0, hat: 'veil', hatColor: 0x6a4a2a } },
];

export const LEVEL = {
  id: 'L2-karakorum',
  title: 'Level 2 · Networks of Exchange',
  place: 'Karakorum, Mongol Empire · 1254 CE',
  currency: { name: 'sükhe', label: 'Silver sükhe', glyph: '▰', note: 'Silver ingots of the Mongol court', rate: 4 },
  start: { x: 0, z: 19 },
  artifactsTotal: 5,
  cityName: 'Karakorum',
};

export const GLOSSARY = {
  'mongols': { term: 'Mongol Empire', def: 'The largest land empire in history, founded by Genghis Khan in 1206. At its height it stretched from Korea to Eastern Europe.', vi: 'Đế quốc Mông Cổ' },
  'genghis': { term: 'Genghis Khan', def: 'Temüjin (c. 1162 to 1227), who united the Mongol tribes in 1206 and began the conquests that built the Mongol Empire.', vi: 'Thành Cát Tư Hãn' },
  'mongke': { term: 'Möngke Khan', def: 'Grandson of Genghis Khan and Great Khan from 1251 to 1259. He ruled from Karakorum and sent armies against the Song and the Abbasids.', vi: 'Mông Kha' },
  'khanate': { term: 'Khanates', def: 'The four parts the Mongol Empire split into after 1260: the Yuan in China, the Ilkhanate in Persia, the Chagatai Khanate in Central Asia, and the Golden Horde in Russia.', vi: 'các hãn quốc' },
  'yam': { term: 'Yam', def: 'The Mongol relay system of stations with fresh horses and supplies for official riders, linking the whole empire.', vi: 'hệ thống trạm dịch Yam' },
  'paiza': { term: 'Paiza', def: 'A metal tablet carried by Mongol officials and messengers, ordering everyone to give them horses, food and help. An early passport.', vi: 'bài tử (paiza)' },
  'paxmongolica': { term: 'Pax Mongolica', def: '"Mongol peace": the period when Mongol rule made the routes across Eurasia safer for trade and travel.', vi: 'Hòa bình Mông Cổ' },
  'tolerance': { term: 'Religious tolerance', def: 'Allowing people to follow different religions. The Mongols generally let conquered peoples keep their faiths.', vi: 'sự khoan dung tôn giáo' },
  'ger': { term: 'Ger (yurt)', def: 'A round tent of felt over a wooden frame, the home of Mongol herders. It can be packed up and moved.', vi: 'lều ger (yurt)' },
  'nomads': { term: 'Pastoral nomads', def: 'People who move with their herds of animals to find grazing, instead of farming in one place.', vi: 'dân du mục' },
  'kumis': { term: 'Kumis', def: 'Fermented mare\'s milk, the favorite drink of the Mongols.', vi: 'sữa ngựa lên men (kumis)' },
  'transfer': { term: 'Technology and knowledge transfer', def: 'The Mongols moved experts across their empire: Persian astronomers to China, Chinese engineers and doctors to Persia, and more.', vi: 'chuyển giao công nghệ và tri thức' },
  'baghdad1258': { term: 'Sack of Baghdad (1258)', def: 'The Mongol destruction of the Abbasid capital, which ended the Abbasid Caliphate.', vi: 'cuộc cướp phá Baghdad (1258)' },
};

export const CAST = {
  bayan: { name: 'Bayan', title: 'Officer of the yam relay', look: { shirt: 0x2e6fb5, pants: 0x3a2a1a, robe: true, hat: 'cap', hatColor: 0x8a5a2b, face: 'stern', belt: 0xd4a017 }, pos: [8.6, 17.2], face: Math.PI, marker: '!' },
  host: { name: 'Steward Bolad', title: 'Master of the Khan\'s feasts and game show host', look: { shirt: 0xd4a017, pants: 0x5a1a1a, robe: true, hat: 'cap', hatColor: 0xa8281c, face: 'grin', belt: 0xa8281c }, pos: [5.2, -3.4], face: 0, marker: null },
  william: { name: 'Friar William of Rubruck', title: 'Franciscan friar from Flanders, envoy of King Louis IX of France', look: { shirt: 0x6a4a2a, pants: 0x6a4a2a, robe: true, hat: 'hood', hatColor: 0x6a4a2a, face: 'worried', belt: 0xe8dcc0 }, pos: [11.4, 11.4], face: Math.PI, marker: null },
  mongke: { name: 'Möngke Khan', title: 'Great Khan of the Mongols', look: { shirt: 0xd4a017, pants: 0x3a1a1a, robe: true, hat: 'crown', hatColor: 0xa8281c, face: 'beard', belt: 0xa8281c }, pos: [3.2, -8.6], face: 0, marker: null },
  boucher: { name: 'Master Guillaume', title: 'Goldsmith from Paris, maker of the Silver Tree', look: { shirt: 0x1f4a8a, pants: 0x3a2a1a, hat: 'cap', hatColor: 0x1b1b1b, face: 'beard', belt: 0xc8ccd4 }, pos: [-2.6, -7.8], face: 0.5, marker: null },
  mahmud: { name: 'Mahmud', title: 'Muslim merchant, business partner of the Khan', look: { shirt: 0x16a085, pants: 0x0e6251, robe: true, hat: 'turban', hatColor: 0xf5f0e0, face: 'beard', belt: 0xd4a017 }, pos: [-10, 3], face: 0, marker: null },
  liu: { name: 'Liu', title: 'Engineer from northern China', look: { shirt: 0x3d5a80, pants: 0x1a2a3a, robe: true, hat: 'futou', hatColor: 0x1b1b1b, face: 'smile', belt: 0x1b1b1b }, pos: [11.8, 2.4], face: Math.PI / 2, marker: null },
  khulan: { name: 'Khulan', title: 'Head of a herding camp', look: { shirt: 0xa8281c, pants: 0x3a2a1a, robe: true, hat: 'cap', hatColor: 0x8a5a2b, face: 'smile', belt: 0xd4a017, hair: 'braids' }, pos: [-3.8, 12.6], face: 0, marker: null },
  tashi: { name: 'Monk Tashi', title: 'Buddhist monk from Tibet', look: { shirt: 0x8a1a2a, pants: 0x8a1a2a, robe: true, hat: 'none', face: 'smile', belt: 0xd4a017 }, pos: [-14, 17.6], face: 0, marker: null },
  juvaini: { name: 'Juvaini', title: 'Persian official and historian', look: { shirt: 0x5a3a7a, pants: 0x2a1a3a, robe: true, hat: 'turban', hatColor: 0xf5f0e0, face: 'beard', belt: 0xd4a017 }, pos: [-5.6, -6.6], face: 0.3, marker: null },
  altan: { name: 'Little Altan', title: 'Curious kid', look: { shirt: 0x2f8a4a, pants: 0x3a2a1a, hat: 'cap', hatColor: 0xa8281c, face: 'grin' }, pos: [1.8, 16], face: 0, marker: '?' },
};

export const OBJECTIVE_START = 'Find Bayan, the yam officer, at the relay station by the south gate.';

export const CINEMATIC = [
  { type: 'image', audio: 'audio/l2b/cine1.mp3', dur: 10.4, text: 'Karakorum, 1254. On the grasslands of Mongolia stands the capital of the largest land empire the world has ever seen.',
    imgs: [{ file: 'Turtle-Karakorum.jpg', kb: 'zoomIn', credit: 'A stone turtle that once stood at Karakorum. Photo: Frithjof Spangenberg, CC BY-SA 2.5.' }] },
  { type: 'image', audio: 'audio/l2b/cine2.mp3', dur: 12.6, text: 'Fifty years ago, a herder named Temüjin united the Mongol tribes and took the title Genghis Khan. His mounted armies conquered faster than any before them.',
    imgs: [{ file: 'YuanEmperorAlbumGenghisPortrait.jpg', kb: 'zoomIn', contain: true, bg: '#e9dfc4', credit: 'Genghis Khan, Yuan dynasty portrait album, 1200s. Public domain.' }] },
  { type: 'image', audio: 'audio/l2b/cine3.mp3', dur: 9.0, text: 'Now his grandson Möngke rules from China to Russia. The conquests have cost millions of lives, and whole cities have been destroyed.',
    imgs: [{ file: 'Mongol_Empire_map_1259.png', kb: 'zoomIn', contain: true, bg: '#dfe9ef', credit: 'Map: the Mongol Empire around 1259. Astrokey44 and others, CC BY-SA 2.5.' }] },
  { type: 'image', audio: 'audio/l2b/cine4.mp3', dur: 12.2, text: 'But inside the empire, roads are safer than ever. Merchants, envoys and missionaries travel from one end to the other, carrying a golden pass called a paiza.',
    imgs: [{ file: 'Paiza_Golden_Horde.jpg', kb: 'zoomIn', contain: true, bg: '#2a2218', credit: 'A Mongol paiza (travel pass). Public domain.' }] },
  { type: 'image', audio: 'audio/l2b/cine5.mp3', dur: 10.9, text: 'Karakorum is full of strangers: Muslim merchants, Chinese craftsmen, Christian priests, Buddhist monks, and even a goldsmith from Paris.',
    imgs: [{ file: 'YuanEmperorAlbumKhubilaiPortrait.jpg', kb: 'zoomIn', contain: true, bg: '#e9dfc4', credit: 'Kublai Khan, Möngke\'s brother, who will soon rule China. Yuan portrait album, by Araniko. Public domain.' }] },
  { type: 'game', audio: 'audio/l2b/cine6.mp3', dur: 4.4, text: 'Now ride into the Khan\'s city. Welcome to Karakorum.',
    from: [0, 26, 40], to: [0, 9, 30], look: [0, 1, 19], lookTo: [0, 1, 19] },
];

export const INTRO = [
  { title: 'Welcome to Karakorum', body: 'Tap <span class="term" data-k="mongols">underlined words</span> for definitions and the Vietnamese.<br><br>The money here is <b>silver sükhe</b>, ingots of silver. The Khan\'s court also experimented with paper money.', astro: 'The Mongol capital. I will be honest: the Mongols did terrible things in their conquests, and I will not joke about those. But they also connected Eurasia like never before. Both are true. Let us find out how.' },
];

export function quests(api) {
  const { say, astro, flag, artifact, objective, marker, portal, play } = api;
  return {
    async bayan() {
      if (flag('yamDone')) { await say('bayan', 'The orders are delivered. Now go to the palace. Steward Bolad is running a game at the Silver Tree, and he is very loud about it.'); return; }
      if (api.progressOf('yam')) await say('bayan', 'Back in the saddle? Good. More orders have come in.');
      else {
        await say('bayan', 'You! Can you ride? Three urgent orders from the Khan must go out today, and my best riders are at the hunt. Every yam station has fresh horses. Plan your route, or your horse will die under you.');
        await astro('The {{yam}} was the Mongol relay system. Stations about a day\'s ride apart kept fresh horses ready for riders with a {{paiza}}.');
        await astro('Like the caravan puzzle in Timbuktu: each move tires your horse; stations give you a fresh one. Find the fastest route. You can leave and come back.');
      }
      const r = await play('yam');
      if (r.exited) { await say('bayan', 'Rest. The horses will not mind.'); return; }
      flag('yamDone', true); marker('bayan', null);
      artifact('Silver paiza', 'A messenger\'s pass. The writing says that anyone who does not obey the bearer will be punished.');
      await say('bayan', 'Fast as an arrow! Take this paiza: with it, every station in the empire must help you. Now go and see Steward Bolad at the palace. He is hosting the feast games.');
      objective('Go north to the Khan\'s palace and find Steward Bolad by the Silver Tree.');
      marker('host', '!');
    },
    async host() {
      if (flag('yamDone') && !flag('quiz1Done')) {
        await say('host', 'Guests of the Great Khan! Friars, imams, monks and merchants! Welcome to the Silver Tree and to Astro\'s Time Trivia! Kumis for the winners!');
        const r = await play('quiz1');
        if (r.exited) { await say('host', 'You leave before the kumis? Strange guest.'); return; }
        flag('quiz1Done', true); marker('host', null);
        artifact('Feast cup', 'A silver cup from the Khan\'s feast. At Mongol feasts, guests drank many toasts, and refusing a drink could be an insult.');
        await say('host', 'Excellent! Now, I have a problem. Tonight the Khan holds a great feast, and the seating must be perfect. The foreign friar, William, is helping me, but he is... nervous. Find him by the Christian church in the south-east.');
        objective('Find Friar William by the Christian church (south-east).');
        marker('william', '!');
        return;
      }
      await say('host', 'The Silver Tree! Four pipes: wine, kumis, rice beer and mead. When the Khan wants a drink, the angel at the top blows his trumpet. Very modern.');
    },
    async william() {
      if (flag('feastDone')) { await say('william', 'Everyone is seated, nobody is offended, and nobody has been executed. A good day. Now the Khan wants to see you himself, at the palace.'); return; }
      if (!flag('quiz1Done')) { await say('william', 'I am William, a friar from Flanders. King Louis of France sent me to preach to the Mongols. They are polite, curious, and not at all interested in converting.'); return; }
      if (api.progressOf('feast')) await say('william', 'Back to the seating plan? Thank heaven.');
      else {
        await say('william', 'Ah, you are the one Bolad sent. Thank goodness. Tonight the Khan feasts with Christians, Muslims and Buddhists. Last week we had a debate between all our religions, in front of the Khan himself!');
        await astro('This is real. On 30 May 1254, Möngke held a debate at Karakorum between Christians, Muslims and Buddhists. William wrote about it in his travel account.');
        await say('william', 'Now the steward has given me clues about where everyone must sit and what robe they wear. My head is spinning. Can you work it out?');
        await astro('A logic puzzle. Every clue is true. Each seat, robe and gift is used once. Three feasts. You can leave and come back.');
      }
      const r = await play('feast');
      if (r.exited) { await say('william', 'Go, but please come back. I cannot face the steward alone.'); return; }
      flag('feastDone', true); marker('william', null);
      artifact('Robe of honor', 'A silk robe of the kind the Khan gave to honored guests. Mongol rulers used gifts like this to win loyalty.');
      await say('william', 'Wonderful! And now the Great Khan himself has asked to see the clever stranger. Go to the palace, and remember: do not step on the threshold. It is a terrible insult here.');
      await astro('True: stepping on the threshold of a Mongol ruler\'s dwelling was forbidden. William\'s companion actually did it once and got in serious trouble.');
      objective('Go to the palace steps and speak to Möngke Khan.');
      marker('mongke', '!');
    },
    async mongke() {
      if (flag('finalDone')) { await say('mongke', 'Go, stranger. Under one sky there is one Khan.'); return; }
      if (!flag('feastDone')) { await say('juvaini', 'The Great Khan is not receiving visitors. Wait until you are summoned.'); return; }
      if (!flag('mongkeTalked')) {
        flag('mongkeTalked', true);
        await say('mongke', 'So you are the one who rides like a Mongol and seats guests like a steward. I am Möngke, grandson of Genghis Khan. My brothers ride west against Baghdad and south against the Song.');
        await astro('No jokes here. In 1258, Möngke\'s brother Hülegü will destroy Baghdad: the city you visited in Level 1. Tens of thousands, perhaps far more, will be killed. Mongol conquest was often extremely violent.');
        await say('mongke', 'We Mongols believe in Eternal Heaven. But we let every people pray as they wish. Just as God gave the hand different fingers, so He gave people different ways.');
        await astro('William of Rubruck recorded these words. Tolerance was also practical: it helped a small number of Mongols rule huge populations of many faiths.');
        await say('mongke', 'Bolad tells me you play a game of questions. Show me what you know of my empire.');
      }
      const r = await play('final');
      if (r.exited) { await say('mongke', 'You withdraw? The Khan permits it. This time.'); return; }
      flag('finalDone', true); marker('mongke', null);
      artifact('Möngke\'s paper note', 'In 1253 Möngke\'s government issued paper money. Under his brother Kublai, Yuan China would make paper money the main currency.');
      await astro('Möngke died in 1259. After that the empire split into four {{khanate|khanates}}. But for a century, the Mongols connected Eurasia: trade, people, technologies, and soon, the Black Death. The portal is outside the south gate.');
      objective('Walk out of the south gate to the time portal.');
      portal();
    },
    async boucher() {
      await say('boucher', 'Bonjour! I am Guillaume Boucher, goldsmith of Paris. The Mongols captured me in Hungary years ago, and now I make wonders for the Khan, like this Silver Tree.');
      await astro('A real person: William of Rubruck met him at Karakorum and described the Silver Tree. Skilled captives were moved across the empire and put to work.');
    },
    async mahmud() {
      await say('mahmud', 'I am an ortogh, a partner of the Khan. The Mongol nobles lend us silver, we trade it across the empire, and we share the profit. Everyone wins, if the caravan arrives.');
      await astro('Mongol rulers loved trade. They protected merchants, lowered tolls, and invested in caravans. That is why trade grew so much under the {{paxmongolica|Pax Mongolica}}.');
    },
    async liu() {
      await say('liu', 'I build siege engines for the Khan\'s armies, and bridges and canals in peacetime. The Khan collects experts like other people collect horses.');
      await astro('The Mongols moved skilled people all over Eurasia: Chinese engineers and doctors went west, Persian astronomers and administrators went east. That is {{transfer|technology and knowledge transfer}}.');
    },
    async khulan() {
      await say('khulan', 'While the men ride to war, who do you think runs the camps? We herd, we trade, we pack up the gers and move them. A Mongol woman can ride as well as any man.');
      await astro('Mongol women had more power than women in many settled societies. Sorghaghtani Beki, Möngke\'s mother, was one of the most powerful political figures of the empire.');
    },
    async tashi() {
      await say('tashi', 'I am a monk from Tibet. Here I can pray beside Christians and Muslims. Some Mongol princes are very interested in the teachings of the Buddha.');
      await astro('Later, Kublai Khan made a Tibetan Buddhist monk, Phagspa, his imperial preceptor. Many Mongols later became Tibetan Buddhists.');
    },
    async juvaini() {
      await say('juvaini', 'I am Juvaini, a Persian. I serve the Mongols, and I am writing the history of the world-conqueror, Genghis Khan.');
      await say('juvaini', 'I praise the Khans, of course. But I have also seen what they did to the cities of Persia. Some say that where there were a hundred thousand people, barely a hundred were left.');
      await astro('Historians use Juvaini carefully: he worked for the Mongols, yet he also recorded their destruction. Numbers in medieval sources are often exaggerated, but the devastation was real.');
    },
    async altan() {
      if (flag('huntDone')) { await say('altan', 'You found them ALL! When I grow up, I will be a yam rider. The fastest in the empire.'); return; }
      if (flag('huntStarted')) { await say('altan', `You have found ${api.inventionsFound()} of 5! Use the radar. More bars means closer!`); return; }
      marker('altan', null);
      await say('altan', 'Hey, stranger! I hid five Mongol treasures around Karakorum. My big sister never finds them. Can you?');
      await astro('Radar on. Try to keep up with an eight-year-old horse archer.');
      flag('huntStarted', true);
      api.startHunt();
    },
  };
}

export const QUIZ1 = {
  title: 'Karakorum Round 1 · The Mongols',
  subtitle: 'Live from the Silver Tree, Karakorum, 1254',
  time: 25,
  friend: { name: 'Bayan' },
  questions: [
    { q: 'Who united the Mongol tribes in 1206?', options: [{ t: 'Temüjin, who took the title Genghis Khan', ok: true }, { t: 'Timur, also known as Tamerlane, in Samarkand' }, { t: 'Kublai Khan, who founded the Yuan dynasty' }, { t: 'Kublai Khan, founder of the Yuan dynasty' }], why: '{{genghis|Genghis Khan}} built the Mongol army into a fast, disciplined force.' },
    { q: 'What was the yam?', options: [{ t: 'A relay system of stations with fresh horses for official riders', ok: true }, { t: 'A code of laws given by Genghis Khan' }, { t: 'A tax on merchants who crossed the steppe' }, { t: 'A tax on silk and other luxury goods carried through Mongol lands' }], why: 'The {{yam}} carried messages, officials and goods across the empire.' },
    { q: 'How did the Mongols usually treat the religions of conquered peoples?', options: [{ t: 'They generally allowed them to keep their faiths', ok: true }, { t: 'They forced everyone to follow Tibetan Buddhism' }, { t: 'They banned all religion and closed every temple' }, { t: 'They forced everyone to become Christian' }], why: 'Religious {{tolerance}} helped them rule a diverse empire.' },
    { q: 'The Mongols were originally...', options: [{ t: 'Pastoral nomads who herded animals on the grasslands', ok: true }, { t: 'Rice farmers in southern China' }, { t: 'Sailors and fishermen on the coasts of the Indian Ocean' }, { t: 'Merchants in Venice who traded along the Silk Roads' }], why: '{{nomads|Pastoral nomads}} with superb horse skills.' },
    { q: 'What was the Pax Mongolica?', options: [{ t: 'A period when Mongol rule made trade routes across Eurasia safer', ok: true }, { t: 'A peace treaty with the pope' }, { t: 'A Mongol law code, written by Genghis Khan, that all subjects had to obey' }, { t: 'The final defeat of the Mongols' }], why: 'Safer routes meant more trade and travel along the Silk Roads.' },
    { q: 'A paiza was...', options: [{ t: 'A metal pass that ordered people to help the official who carried it', ok: true }, { t: 'A powerful Mongol bow made from layers of wood, horn and animal sinew' }, { t: 'A round felt tent that could be packed onto a cart and moved in a day' }, { t: 'A drink of fermented mare\'s milk' }], why: 'A {{paiza}} worked like an early passport.' },
    { q: 'Why did Mongol armies win so many battles?', options: [{ t: 'Skilled mounted archers, discipline, speed, and use of experts like siege engineers', ok: true }, { t: 'They had more soldiers than any of their enemies' }, { t: 'Huge navies that carried their armies quickly along the coasts of Asia and Europe' }, { t: 'They never fought; cities surrendered to gifts' }], why: 'They also used terror: cities that resisted were often destroyed.' },
    { q: 'Karakorum was full of people from many lands because...', options: [{ t: 'The Mongols brought merchants, envoys and skilled captives from across their empire', ok: true }, { t: 'It lay on the coast, where ships from many lands arrived' }, { t: 'It was the capital of the Song dynasty' }, { t: 'It was a Viking trading port on a river that led to the Baltic Sea and to Europe' }], why: 'People moved, voluntarily or by force, across the Mongol world.' },
  ],
};

export const QUIZ_FINAL = {
  title: 'Karakorum Grand Final',
  subtitle: 'Live from the Khan\'s palace',
  time: 30,
  friend: { name: 'Mahmud' },
  questions: [
    { q: 'After about 1260, the Mongol Empire split into...', options: [{ t: 'Four khanates: the Yuan, the Ilkhanate, the Chagatai Khanate and the Golden Horde', ok: true }, { t: 'Two Christian kingdoms that later joined the crusades against the Muslim world' }, { t: 'The Ottoman and Safavid empires' }, { t: 'Nothing; it stayed united until 1800' }], why: 'The {{khanate|khanates}} ruled China, Persia, Central Asia and Russia.' },
    { q: 'In 1258, the Mongols destroyed which great city, ending the Abbasid Caliphate?', options: [{ t: 'Baghdad', ok: true }, { t: 'Constantinople' }, { t: 'Cairo' }, { t: 'Delhi' }], why: 'The {{baghdad1258|sack of Baghdad}} was a disaster for the Islamic world.' },
    { q: 'Which BEST describes Mongol rule in China (the Yuan dynasty)?', options: [{ t: 'Mongols ruled at the top and used foreigners as officials, while keeping many Chinese institutions', ok: true }, { t: 'Mongols abolished all Chinese government' }, { t: 'Chinese scholars ruled the Mongols' }, { t: 'China was never conquered' }], why: 'The Yuan (1271 to 1368) mixed Mongol and Chinese ways of ruling.' },
    { q: 'Which was an effect of the Mongol Empire on Eurasia?', options: [{ t: 'More trade and exchange of technologies and ideas, but also the spread of disease', ok: true }, { t: 'An end to all trade between East and West' }, { t: 'The spread of potatoes from the Americas' }, { t: 'The founding of the Inca Empire in the Andes' }], why: 'Connection had costs: the Black Death likely spread along Mongol-era routes.' },
    { q: 'Which knowledge moved across Eurasia under Mongol rule?', options: [{ t: 'Persian astronomy and Chinese printing, medicine and gunpowder', ok: true }, { t: 'Roman law and Latin from western Europe' }, { t: 'Steam engines and railways from Britain' }, { t: 'European printing presses' }], why: '{{transfer|Knowledge transfer}}: the Mongols moved experts around their empire.' },
    { q: 'The Mongols\' failed invasions of Japan (1274 and 1281) show that...', options: [{ t: 'Their power was limited at sea and far from the steppe', ok: true }, { t: 'Japan was part of the Yuan dynasty' }, { t: 'The Mongols never used ships or fought at sea' }, { t: 'The Mongols had conquered every part of Asia' }], why: 'Storms (called kamikaze, "divine wind") helped wreck the invasion fleets.' },
    { q: 'How did Mongol rulers treat merchants?', options: [{ t: 'They protected and invested in them, because trade brought wealth', ok: true }, { t: 'They banned all merchants from the empire and seized their goods' }, { t: 'They only allowed Mongol merchants' }, { t: 'They forced merchants to become soldiers' }], why: 'Ortogh partnerships tied Mongol nobles to trade.' },
    { q: 'Compared with the Abbasid Caliphate, the Mongol Empire was...', options: [{ t: 'Far larger, built mainly by conquest from the steppe, and religiously tolerant', ok: true }, { t: 'Smaller and based on sea trade' }, { t: 'A Muslim state from the beginning' }, { t: 'Ruled from Cairo by sultans who claimed to be the heirs of the caliphs' }], why: 'Comparison: different origins, scale and religious policy.' },
    { source: { h: 'Source: Juvaini, a Persian official who served the Mongols, writing in the 1250s (paraphrased)', text: '"They came, they dug, they burned, they killed, they plundered, and they left." (describing the Mongol attack on Bukhara, 1220)' }, q: 'The source best shows...', options: [{ t: 'The destruction caused by the Mongol conquests', ok: true }, { t: 'That the Mongols never attacked cities' }, { t: 'That Bukhara welcomed the Mongols peacefully' }, { t: 'That the Mongols built Bukhara as their capital' }], why: 'Conquest came first; the Pax Mongolica came after.' },
    { source: { h: 'Same source', text: '"They came, they dug, they burned, they killed, they plundered, and they left."' }, q: 'Juvaini worked for the Mongols. Why is it significant that he still described their destruction?', options: [{ t: 'Even a writer serving the Mongols recorded the violence, which makes it harder to dismiss', ok: true }, { t: 'It proves he was secretly a Mongol' }, { t: 'It means the event never happened' }, { t: 'It shows he lived in Europe' }], why: 'Sourcing: point of view. Evidence against the writer\'s own side is often strong evidence.' },
  ],
};

export function journal(state) {
  const f = state.flags;
  return [
    { done: f.yamDone, started: true, name: 'Big puzzle: The Yam Relay', hint: 'Bayan, at the relay station by the south gate.', game: 'yam' },
    { done: f.quiz1Done, started: f.yamDone, name: 'Game show: Karakorum Round 1', hint: f.yamDone ? 'Steward Bolad, by the Silver Tree.' : 'Locked.', game: 'quiz1' },
    { done: f.feastDone, started: f.quiz1Done, name: 'Big puzzle: The Khan\'s Feast', hint: f.quiz1Done ? 'Friar William, by the church (south-east).' : 'Locked.', game: 'feast' },
    { done: f.finalDone, started: f.feastDone, name: 'Game show: Karakorum Grand Final', hint: f.feastDone ? 'Möngke Khan, at the palace steps.' : 'Locked.', game: 'final' },
  ];
}
export const RESULTS = [['yam', 'The Yam Relay'], ['quiz1', 'Time Trivia Round 1'], ['feast', 'The Khan\'s Feast'], ['final', 'Grand Final']];
export const LEARNED = '{{genghis|Genghis Khan}} united the Mongols in 1206, and his successors like {{mongke|Möngke}} built the largest land empire in history through brutal conquest. Inside it, the {{yam}} and the {{paiza}} linked distant regions, the {{paxmongolica|Pax Mongolica}} protected trade, and religious {{tolerance}} helped the Mongols rule many peoples. They moved experts across Eurasia ({{transfer|knowledge transfer}}). After 1260 the empire split into four {{khanate|khanates}}.';

export const INVENTIONS = [
  { id: 'bow', name: 'Composite bow', ic: '🏹', pos: [-25.2, 12], text: 'Made of wood, horn and sinew glued together, the Mongol bow was short enough to shoot from a galloping horse and powerful enough to hit targets hundreds of meters away.' },
  { id: 'ger', name: 'The ger', ic: '⛺', pos: [24.4, -12], text: 'A felt tent on a folding wooden frame. A family could take it down in an hour and carry it on a cart or a few animals.' },
  { id: 'paper', name: 'Paper money', ic: '💴', pos: [-25.4, -16], text: 'Möngke\'s government issued paper money in 1253. Kublai Khan made it the main currency of Yuan China, and Marco Polo was amazed that paper could buy gold.' },
  { id: 'trebuchet', name: 'Siege engines', ic: '🪨', pos: [24.4, 24.4], text: 'The Mongols had no tradition of siege warfare, so they recruited Chinese and Persian engineers to build catapults and counterweight trebuchets.' },
  { id: 'jasagh', name: 'The Yasa', ic: '📜', pos: [-24.6, 25], text: 'The Mongol law code. Genghis Khan also had the Mongol language written down for the first time, using a script borrowed from the Uyghurs.' },
];
export const HUNT_HINT = 'Little Altan, near the south end of the main road.';
export const HUNT_DONE = { artifact: ['Treasures of the steppe', 'A bow, a ger, paper money, a siege engine and a law code. The tools of a world empire.'], kid: 'altan', bubble: 'All five! Little Altan will want to hear about this. Go and tell him.' };
