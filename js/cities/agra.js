// Level 3 · City 3: Agra, Mughal Empire, 1648 CE
// AP World History: Modern, Topic 3.2 Empires: Administration (and 3.3 belief systems)
// Structure: opening film → 2 big puzzles (The Emperor's Camp, Akbar's House of Worship) + 2 game shows, plus the inventions hunt.
import { buildAgra } from './agra-world.js';
import { emperorCamp, akbarHall } from '../puzzles14.js';
import { quizShow } from '../quizshow.js';

export const buildWorld = buildAgra;
export const MUSIC = { intro: 'audio/music/agra-intro.mp3', walk: 'audio/music/agra-walk.mp3' };
export const VOICES = { bakhshi: 190, host: 300, dara: 230, shahjahan: 150, lahauri: 200, raisingh: 210, jahanara: 360, factor: 260, gurdas: 240, mumtazi: 330, kabir: 470 };
export const LOWER = ['mughal', 'zamindar', 'mansabdar', 'jizya', 'akbar'];
export const NEXT = null;
export const START_HINT = 'The <b>!</b> marks your mission. Mir Bakhshi, the army paymaster, is by the nobles\' tents west of the bazaar.';
export const GAMES = { camp: p => emperorCamp(p), hall: p => akbarHall(p), quiz1: () => quizShow(QUIZ1), final: () => quizShow(QUIZ_FINAL) };
export const GAME_NAMES = { camp: 'The Emperor\'s Camp', hall: 'Akbar\'s House of Worship', quiz1: 'Time Trivia: Agra Round 1', final: 'Time Trivia: Agra Grand Final' };

export const WARDROBE = [
  { id: 'jama', name: 'Mughal courtier', note: 'A jama: a long fitted coat tied at the side, with a sash (patka) and a turban. Hindus tied it on the left, Muslims on the right.', boy: { shirt: 0xf5f0e0, pants: 0xa8281c, robe: true, belt: 0xd4a017, hat: 'turban', hatColor: 0xd4a017 }, girl: { shirt: 0xe07a2a, pants: 0xa8281c, robe: true, belt: 0xd4a017, hat: 'veil', hatColor: 0xf5d0a0 } },
  { id: 'rajput', name: 'Rajput warrior', note: 'Rajput princes from Rajasthan served the Mughals as generals. Saffron was the color of courage.', boy: { shirt: 0xe07a2a, pants: 0xf5f0e0, robe: true, belt: 0xa8281c, hat: 'turban', hatColor: 0xe07a2a }, girl: { shirt: 0xa8281c, pants: 0x7a1a1a, robe: true, belt: 0xd4a017, hat: 'veil', hatColor: 0xe07a2a } },
  { id: 'farmer', name: 'Farmer', note: 'A dhoti (wrapped cloth) and a simple turban. Most people in the empire were farmers, who paid about a third of their crop in tax.', boy: { shirt: 'skin', pants: 0xf5f0e0, belt: 0x8a5a2a, hat: 'turban', hatColor: 0xf5f0e0 }, girl: { shirt: 0x2e6fb5, pants: 0x2e6fb5, robe: true, belt: 0xd4a017, hat: 'veil', hatColor: 0x2e6fb5 } },
];

export const LEVEL = {
  id: 'L3-agra',
  title: 'Level 3 · Land-Based Empires',
  place: 'Agra, Mughal Empire · 1648 CE',
  currency: { name: 'rupees', label: 'Silver rupees', glyph: '₹', note: 'The silver rupiya, first struck by Sher Shah Suri in the 1540s', rate: 2 },
  start: { x: 0, z: 19 },
  artifactsTotal: 5,
  cityName: 'Agra',
};

export const GLOSSARY = {
  'mughal': { term: 'Mughal Empire', def: 'A Muslim empire founded in 1526 by Babur, a descendant of Timur and Genghis Khan. At its height it ruled most of South Asia. It lasted, weakened, until 1857.', vi: 'Đế quốc Mogul' },
  'akbar': { term: 'Akbar', def: 'Mughal emperor from 1556 to 1605. He expanded the empire, reformed taxes, ended the jizya, and promoted tolerance between religions.', vi: 'Akbar Đại đế' },
  'shahjahan': { term: 'Shah Jahan', def: 'Mughal emperor from 1628 to 1658, builder of the Taj Mahal and the Red Fort in Delhi.', vi: 'Shah Jahan' },
  'aurangzeb': { term: 'Aurangzeb', def: 'Mughal emperor from 1658 to 1707. He expanded the empire to its greatest size, but brought back the jizya and was less tolerant of non-Muslims.', vi: 'Aurangzeb' },
  'zamindar': { term: 'Zamindars', def: 'Local landholders who collected taxes from farmers for the Mughal state and kept a share. Many were Hindus.', vi: 'địa chủ thu thuế (zamindar)' },
  'mansabdar': { term: 'Mansabdars', def: 'Mughal officials and nobles who held a rank (mansab) that set how many soldiers they had to provide. They were paid with the right to collect taxes from land.', vi: 'quan chức mansabdar' },
  'jizya': { term: 'Jizya', def: 'A tax on non-Muslims. Akbar abolished it in 1564; Aurangzeb brought it back in 1679.', vi: 'thuế jizya' },
  'sulhikul': { term: 'Sulh-i kul', def: '"Peace with all": Akbar\'s policy of treating people of all religions fairly, to keep a diverse empire united.', vi: 'hòa bình với tất cả' },
  'sikhism': { term: 'Sikhism', def: 'A religion founded in the Punjab by Guru Nanak (1469 to 1539), teaching one God, equality and service. Relations with the Mughals turned hostile in the 1600s.', vi: 'đạo Sikh' },
  'legitimacy': { term: 'Legitimacy', def: 'The accepted right to rule. Mughal emperors showed it through monuments like the Taj Mahal, court ceremonies, art, and their descent from Timur.', vi: 'tính chính danh' },
  'rajput': { term: 'Rajputs', def: 'Hindu warrior clans of Rajasthan. Akbar made alliances with them through marriage and high rank, and they became key Mughal generals.', vi: 'người Rajput' },
};

export const CAST = {
  bakhshi: { name: 'Mir Bakhshi', title: 'Paymaster of the imperial army', look: { shirt: 0xf5f0e0, pants: 0x2a3a4a, robe: true, hat: 'turban', hatColor: 0x2e6fb5, face: 'stern', belt: 0xd4a017 }, pos: [-17.5, 5], face: 0, marker: '!' },
  host: { name: 'Dastango Farid', title: 'Storyteller of the bazaar, and game show host', look: { shirt: 0xa8281c, pants: 0xf5f0e0, robe: true, hat: 'turban', hatColor: 0xd4a017, face: 'grin', belt: 0xd4a017 }, pos: [1.4, 11], face: 0, marker: null },
  dara: { name: 'Prince Dara Shikoh', title: 'Eldest son of the emperor, scholar of religions', look: { shirt: 0xf5f0e0, pants: 0x3a5a2a, robe: true, hat: 'turban', hatColor: 0xf5f0e0, face: 'beard', belt: 0xd4a017 }, pos: [-12.6, -6.4], face: 0, marker: null },
  shahjahan: { name: 'Emperor Shah Jahan', title: 'Mughal emperor', look: { shirt: 0xf5f0e0, pants: 0xa8281c, robe: true, hat: 'turban', hatColor: 0xd4a017, face: 'beard', belt: 0xd4a017 }, pos: [14, 6.2], face: 0, marker: null },
  lahauri: { name: 'Ustad Ahmad Lahauri', title: 'Chief architect of the Taj Mahal', look: { shirt: 0x7a5a2a, pants: 0x3a2a1a, robe: true, hat: 'turban', hatColor: 0xf5f0e0, face: 'beard', belt: 0x2f8a4a }, pos: [6.6, -7.2], face: 0, marker: null },
  raisingh: { name: 'Rai Singh', title: 'Zamindar from near Mathura', look: { shirt: 0xe07a2a, pants: 0xf5f0e0, robe: true, hat: 'turban', hatColor: 0xe07a2a, face: 'beard', belt: 0xa8281c }, pos: [-6, 6], face: 0, marker: null },
  jahanara: { name: 'Princess Jahanara', title: 'Daughter of Shah Jahan, builder of the Jama Masjid', look: { shirt: 0xd4a017, pants: 0x7a4a10, robe: true, hat: 'veil', hatColor: 0xf5d0a0, face: 'smile', belt: 0xa8281c }, pos: [-14, 11.6], face: 0, marker: null },
  factor: { name: 'Mr. Thomas', title: 'Factor (agent) of the English East India Company', look: { shirt: 0x1b1b1b, pants: 0x1b1b1b, hat: 'cap', hatColor: 0x1b1b1b, face: 'worried', belt: 0xd4a017 }, pos: [-9, 0.4], face: Math.PI, marker: null },
  gurdas: { name: 'Gurdas', title: 'Sikh cloth merchant from the Punjab', look: { shirt: 0xf5f0e0, pants: 0xf5f0e0, robe: true, hat: 'turban', hatColor: 0x2a4a8a, face: 'beard', belt: 0x2a4a8a }, pos: [-6, -2], face: Math.PI / 2, marker: null },
  kabir: { name: 'Little Kabir', title: 'Curious kid', look: { shirt: 0xe07a2a, pants: 0xf5f0e0, hat: 'cap', hatColor: 0xa8281c, face: 'grin' }, pos: [1.8, 16], face: 0, marker: '?' },
};

export const OBJECTIVE_START = 'Find Mir Bakhshi by the nobles\' tents (west of the bazaar).';

export const CINEMATIC = [
  { type: 'image', audio: 'audio/l3c/cine1.mp3', dur: 12.8, text: 'Agra, 1648. After seventeen years of work by twenty thousand builders, the Taj Mahal is finished: a tomb for the emperor\'s beloved wife, Mumtaz Mahal.',
    imgs: [{ file: 'Taj Mahal, Agra, India edit2.jpg', kb: 'zoomIn', credit: 'The Taj Mahal. Photo: © Yann Forget / Wikimedia Commons / CC BY-SA 4.0.' }] },
  { type: 'image', audio: 'audio/l3c/cine2.mp3', dur: 11.0, text: 'The emperor is Shah Jahan, "King of the World". His family, the Mughals, descend from Timur and Genghis Khan, and rule more than a hundred million people.',
    imgs: [{ file: 'Shahjahan on globe, mid 17th century.jpg', kb: 'zoomIn', contain: true, bg: '#e9dfc4', credit: 'Shah Jahan standing on a globe, by Hashim, about 1629. Freer Gallery of Art. Public domain.' }] },
  { type: 'image', audio: 'audio/l3c/cine3.mp3', dur: 13.5, text: 'The Mughals are Muslims, but most of their subjects are Hindus. Shah Jahan\'s grandfather, Akbar, ruled by making allies of everyone. He even held debates between all religions.',
    imgs: [{ file: 'Jesuits at Akbar\'s court.jpg', kb: 'panDown', contain: true, bg: '#e9dfc4', credit: 'Akbar in the House of Worship with Jesuit priests (in black), by Nar Singh, about 1605. Public domain.' }] },
  { type: 'image', audio: 'audio/l3c/cine4.mp3', dur: 11.5, text: 'Hindu Rajput princes serve as generals. Local landholders called zamindars collect the taxes. Nobles who rebel must kneel before the throne.',
    imgs: [{ file: '\'Jujhar Singh Bundela Kneels in Submission to Shah Jahan\', painted by Bichitr, c. 1630, Chester Beatty Library (cropped2).jpg', kb: 'zoomIn', contain: true, bg: '#e9dfc4', credit: 'Jujhar Singh Bundela kneels in submission to Shah Jahan, by Bichitr, about 1630. Chester Beatty Library. Public domain.' }] },
  { type: 'game', audio: 'audio/l3c/cine5.mp3', dur: 3.8, text: 'Welcome to Agra, city of the Taj.',
    from: [20, 28, 40], to: [0, 9, 30], look: [0, 1, 19], lookTo: [0, 1, 19] },
];

export const INTRO = [
  { title: 'Welcome to Agra', body: 'Tap <span class="term" data-k="mughal">underlined words</span> for definitions and the Vietnamese.<br><br>The money here is the <b>silver rupee</b>. Yes, the same name India uses today.', astro: 'Agra: the Mughal Empire, at its richest. This city is about how to govern: how a Muslim dynasty ruled a mostly Hindu land, who collected the taxes, and why one emperor built the most beautiful tomb in the world.' },
];

export function quests(api) {
  const { say, astro, flag, artifact, objective, marker, portal, play } = api;
  return {
    async bakhshi() {
      if (flag('campDone')) { await say('bakhshi', 'The camp is perfect. Now go and hear Dastango Farid in the bazaar. He is running a game, and he talks even more than I do.'); return; }
      if (api.progressOf('camp')) await say('bakhshi', 'Back to the camp? Good. The emperor marches soon.');
      else {
        await say('bakhshi', 'You! Do you know how to pitch a camp? The emperor rides to Kabul next month, and the whole court goes with him: nobles, soldiers, cooks, elephants. Every noble\'s tent must be in the right place.');
        await astro('Mughal emperors ruled on the move. Their {{mansabdar|mansabdars}}, ranked nobles, had to bring soldiers when called. The Mir Bakhshi kept the records.');
        await astro('A logic puzzle called Tents: one tent beside each shade tree, tents never touching, and the numbers count the tents in each row and column. You can leave and come back.');
      }
      const r = await play('camp');
      if (r.exited) { await say('bakhshi', 'Go, but the emperor will not wait forever.'); return; }
      flag('campDone', true); marker('bakhshi', null);
      artifact('Mansabdar\'s rank seal', 'A seal showing a noble\'s rank. A mansab of 5,000 meant a duty to provide thousands of horsemen.');
      await say('bakhshi', 'Splendid! Take this. Now go into the bazaar: Dastango Farid the storyteller has a game, and I hear the prizes are good.');
      objective('Find Dastango Farid the storyteller in the bazaar (main street).');
      marker('host', '!');
    },
    async host() {
      if (flag('campDone') && !flag('quiz1Done')) {
        await say('host', 'Come, come, people of Agra! Hindus, Muslims, Jains, Sikhs, and the English, who have just arrived and understand nothing! Welcome to Astro\'s Time Trivia!');
        const r = await play('quiz1');
        if (r.exited) { await say('host', 'You leave before the tale ends? The dastan of Amir Hamza has 46 volumes, you know.'); return; }
        flag('quiz1Done', true); marker('host', null);
        artifact('Indian cotton chintz', 'Painted cotton cloth from India. Europeans went mad for it; by 1700 England tried to ban it to protect its own weavers.');
        await say('host', 'A tale well told! Now, Prince Dara Shikoh is looking for a clever mind. He is at the gate of the Fort, in the north-west.');
        objective('Find Prince Dara Shikoh at the gate of Agra Fort (north-west).');
        marker('dara', '!');
        return;
      }
      await say('host', 'Have you heard the tale of Amir Hamza and his flying horse? No? Pull up a cushion. It may take a few weeks.');
    },
    async dara() {
      if (flag('hallDone')) { await say('dara', 'Every faith heard. My great-grandfather Akbar would be proud. Now go: my father the emperor wants to meet you, at the gate of the Taj.'); return; }
      if (!flag('quiz1Done')) { await say('dara', 'I am Dara Shikoh. I study the Upanishads of the Hindus and the poems of the Sufis. I think they are two oceans that meet.'); return; }
      if (api.progressOf('hall')) await say('dara', 'Back to the assembly? Good.');
      else {
        await say('dara', 'Farid sent you? Good. I want to hold a debate like my great-grandfather Akbar did: scholars of every faith, side by side. But the seating must be fair: each row, column and section must have one of each faith.');
        await astro('{{akbar|Akbar}}\'s policy of {{sulhikul|sulh-i kul}}, "peace with all", ended the {{jizya}} and welcomed Hindus into the government. It helped a Muslim minority rule a huge, mostly Hindu empire.');
        await astro('A sudoku, like the manor fields in Constantinople. Pick a faith, then tap a seat. You can leave and come back.');
      }
      const r = await play('hall');
      if (r.exited) { await say('dara', 'Go, and come back when you are ready to listen.'); return; }
      flag('hallDone', true); marker('dara', null);
      artifact('Persian Upanishads', 'Dara Shikoh translated the Hindu Upanishads into Persian in 1657. That translation later reached Europe.');
      await say('dara', 'Wonderful. And now my father the emperor himself wishes to meet you. He is at the great gate of the Taj, in the east.');
      await astro('A serious note about the future: in 1658 Dara\'s brother Aurangzeb defeated him in a war for the throne and had him executed, partly for being "an unbeliever". Aurangzeb then imprisoned their father, Shah Jahan, in Agra Fort.');
      objective('Go to the great gate of the Taj Mahal (east) and meet Emperor Shah Jahan.');
      marker('shahjahan', '!');
    },
    async shahjahan() {
      if (flag('finalDone')) { await say('shahjahan', 'Go, traveler. I will stay here a while, with her.'); return; }
      if (!flag('hallDone')) { await say('shahjahan', 'The emperor is mourning. Do not disturb him.'); return; }
      if (!flag('sjTalked')) {
        flag('sjTalked', true);
        await say('shahjahan', 'I am Shah Jahan. For seventeen years I have built this tomb for Mumtaz Mahal, my wife, who died giving birth to our fourteenth child. The gardens show Paradise.');
        await astro('The Taj is love, and it is also power: a statement of Mughal wealth and {{legitimacy}}. The marble came from Rajasthan, the stones from Sri Lanka to Tibet, and the cost was enormous, paid by taxes on farmers.');
        await say('shahjahan', 'My tax collectors bring in silver from every corner of Hindustan. The zamindars collect, my officers check, and the treasury fills.');
        await astro('{{zamindar|Zamindars}} collected the land tax, about a third of the harvest. In bad years, that burden could mean famine for farmers.');
        await say('shahjahan', 'Now, let us see what you know of my empire.');
      }
      const r = await play('final');
      if (r.exited) { await say('shahjahan', 'You may go.'); return; }
      flag('finalDone', true); marker('shahjahan', null);
      artifact('Pietra dura flower', 'A flower made of inlaid semi-precious stones, like the decorations of the Taj. Each petal is a separate stone.');
      await astro('Shah Jahan lived his last years as a prisoner in Agra Fort, looking across the river at the Taj. Under Aurangzeb the empire reached its largest size, then began to break apart after 1707. The portal is south.');
      objective('Walk south down the main street to the time portal.');
      portal();
    },
    async lahauri() {
      await say('lahauri', 'I am Ahmad Lahauri. I designed the Taj with perfect symmetry: everything is mirrored, except the emperor\'s own tomb, which was added beside his wife\'s.');
      await astro('Builders came from across the empire and beyond: calligraphers from Persia, stone carvers from Bukhara, inlay workers from southern India.');
    },
    async raisingh() {
      await say('raisingh', 'I am Rai Singh, zamindar of forty villages. I collect the emperor\'s land tax and keep my share. My grandfather fought the Mughals; I serve them. That is how it is.');
      await astro('The Mughals ruled through local Hindu elites. {{zamindar|Zamindars}} kept power in their villages, and in return they kept the taxes flowing to the emperor.');
    },
    async jahanara() {
      await say('jahanara', 'I am Jahanara, the emperor\'s daughter. Since my mother died, I am the first lady of the empire. I own ships, I trade, and I paid for the Jama Masjid you see behind me.');
      await astro('Royal women were powerful patrons. Jahanara earned huge income from the port of Surat and built mosques, gardens and caravanserais.');
    },
    async factor() {
      await say('factor', 'Good day. I am with the English East India Company. We have a trading house here, a "factory". We buy indigo and cotton cloth, and we must ask the emperor\'s permission for everything.');
      await astro('In 1648 the English were small, polite traders who needed Mughal favor. A century later, the East India Company would conquer Bengal. Keep an eye on them: Level 4 and 6.');
    },
    async gurdas() {
      await say('gurdas', 'Sat Sri Akal! I am Gurdas, a Sikh from the Punjab. Our gurus teach one God, and that all people are equal: we eat together in the langar, whatever our caste.');
      await astro('{{sikhism|Sikhism}} grew under the Mughals. At first relations were good, but the Mughals executed Guru Arjan in 1606, and the Sikhs began to arm themselves. Later, Guru Tegh Bahadur was executed by Aurangzeb in 1675.');
    },
    async kabir() {
      if (flag('huntDone')) { await say('kabir', 'You found them ALL! When I grow up I am going to build something even bigger than the Taj. Maybe.'); return; }
      if (flag('huntStarted')) { await say('kabir', `You have found ${api.inventionsFound()} of 5! Use the radar. More bars means closer!`); return; }
      marker('kabir', null);
      await say('kabir', 'Namaste! Five amazing things are hidden around Agra. My sister found two, and she will not stop bragging. Can you find all five?');
      await astro('Radar on. Five Mughal marvels, one bragging sister. Let us end this.');
      flag('huntStarted', true);
      api.startHunt();
    },
  };
}

export const QUIZ1 = {
  title: 'Agra Round 1 · The Mughal Empire',
  subtitle: 'Live from the bazaar of Agra, 1648',
  time: 25,
  friend: { name: 'Mir Bakhshi' },
  questions: [
    { q: 'Who founded the Mughal Empire in 1526?', options: [{ t: 'Babur, a descendant of Timur and Genghis Khan', ok: true }, { t: 'Shah Abbas the Great, ruler of the Safavid Empire' }, { t: 'Süleyman the Magnificent, sultan of the Ottoman Empire' }, { t: 'Akbar, the grandson of Shah Jahan' }], why: 'The {{mughal|Mughals}} came from Central Asia.' },
    { q: 'Most people in the Mughal Empire were...', options: [{ t: 'Hindus, ruled by a Muslim dynasty', ok: true }, { t: 'Muslims, ruled by a Hindu dynasty' }, { t: 'Christians' }, { t: 'Buddhists' }], why: 'Ruling a religious majority different from the rulers was the central challenge.' },
    { q: 'What did Akbar do about the jizya tax?', options: [{ t: 'He abolished it', ok: true }, { t: 'He doubled it' }, { t: 'He invented it' }, { t: 'He paid it himself' }], why: '{{akbar|Akbar}} ended the {{jizya}} in 1564.' },
    { q: 'Who were the zamindars?', options: [{ t: 'Local landholders who collected taxes for the empire', ok: true }, { t: 'Elite Janissary soldiers' }, { t: 'Portuguese priests who lived at the court of the emperor' }, { t: 'Chinese scholars who had passed the civil service exams' }], why: '{{zamindar|Zamindars}} were key to Mughal administration.' },
    { q: 'Why did Shah Jahan build the Taj Mahal?', options: [{ t: 'As a tomb for his wife, and a symbol of Mughal power', ok: true }, { t: 'As a fort against the Safavids' }, { t: 'As a market hall for the silk and cotton trade of northern India' }, { t: 'As a fortress to defend Agra from the Safavids' }], why: 'Love and {{legitimacy}} together.' },
    { q: 'Which religion did Guru Nanak found?', options: [{ t: 'Sikhism', ok: true }, { t: 'Jainism' }, { t: 'Zoroastrianism' }, { t: 'Shia Islam' }], why: '{{sikhism|Sikhism}} arose in the Punjab around 1500.' },
    { q: 'How did Akbar win the loyalty of Hindu Rajput princes?', options: [{ t: 'Marriage alliances and high ranks in the government and army', ok: true }, { t: 'By converting them all to Islam' }, { t: 'By sending them on pilgrimage to Mecca at his own cost' }, { t: 'He ignored them and ruled only through nobles from Persia' }], why: '{{rajput|Rajputs}} became leading Mughal generals.' },
    { q: 'Mansabdars were...', options: [{ t: 'Ranked officials who provided soldiers and were paid with tax rights on land', ok: true }, { t: 'English merchants licensed to trade at the Mughal court' }, { t: 'Hindu priests who advised the emperor on questions of law and custom at the court' }, { t: 'Village farmers who were freed from paying the land tax' }], why: 'The {{mansabdar|mansab}} system bound the nobility to the emperor.' },
  ],
};

export const QUIZ_FINAL = {
  title: 'Agra Grand Final',
  subtitle: 'Live from the gate of the Taj Mahal',
  time: 30,
  friend: { name: 'Prince Dara Shikoh' },
  questions: [
    { q: 'How did Aurangzeb\'s religious policy differ from Akbar\'s?', options: [{ t: 'Aurangzeb brought back the jizya and was less tolerant of non-Muslims', ok: true }, { t: 'Aurangzeb converted to Hinduism' }, { t: 'They had exactly the same policy' }, { t: 'Aurangzeb banned Islam at court and promoted a new religion of his own' }], why: 'Continuity and change: a classic comparison question.' },
    { q: 'Which was a way the Mughals collected revenue?', options: [{ t: 'Land taxes collected by zamindars', ok: true }, { t: 'Selling church indulgences' }, { t: 'A royal silk monopoly' }, { t: 'The devshirme levy of boys' }], why: 'Agriculture paid for the empire.' },
    { q: 'Which pair shows rulers using monumental architecture for legitimacy?', options: [{ t: 'Shah Jahan\'s Taj Mahal and Süleyman\'s mosque', ok: true }, { t: 'A zamindar\'s house and a farmer\'s field' }, { t: 'The English factory and a Sikh langar' }, { t: 'A camel saddle and a caravanserai' }], why: 'Topic 3.2: rulers used art and architecture to show power.' },
    { q: 'How did the Mughals, Ottomans and Safavids expand their territory?', options: [{ t: 'Using gunpowder weapons like cannons and muskets', ok: true }, { t: 'Using steam-powered navies on the great rivers' }, { t: 'Through peaceful elections among local princes' }, { t: 'With help from the Mongols' }], why: 'All three were gunpowder empires.' },
    { q: 'Which statement BEST describes Sikh-Mughal relations in the 1600s?', options: [{ t: 'They became hostile; Mughal emperors executed Sikh gurus', ok: true }, { t: 'The Sikhs ruled the Mughals' }, { t: 'They never met, since the Sikhs lived outside the empire' }, { t: 'The Mughals all became Sikhs' }], why: 'Belief and politics were tightly linked.' },
    { q: 'What was the main purpose of Akbar\'s policy of sulh-i kul?', options: [{ t: 'To keep a religiously diverse empire stable and loyal', ok: true }, { t: 'To convert all Hindus and Sikhs to Islam within one generation' }, { t: 'To expel the Portuguese' }, { t: 'To build the Taj Mahal and pay for other royal monuments' }], why: '{{sulhikul|Sulh-i kul}}: tolerance as a tool of government.' },
    { q: 'Compared with the Ottoman devshirme, Mughal government relied more on...', options: [{ t: 'Alliances with local elites like Rajputs and zamindars', ok: true }, { t: 'Enslaved Christian boys' }, { t: 'Councils elected by the merchants of each city' }, { t: 'Buddhist monks who ran schools and courts for the emperor' }], why: 'Different empires, different ways to control the nobility.' },
    { q: 'Which European group was trading in Agra by 1648, with Mughal permission?', options: [{ t: 'The English East India Company', ok: true }, { t: 'The Spanish conquistadors' }, { t: 'The Hanseatic League of Germany' }, { t: 'The Dutch West India Company' }], why: 'A small presence then; a conquering power a century later.' },
    { source: { h: 'Source: François Bernier, a French doctor at the Mughal court, writing in the 1660s (paraphrased)', text: '"The land is not tilled except by force... the peasant cannot avoid asking himself: why should I work for a tyrant who may come tomorrow and take everything?"' }, q: 'Bernier is most likely describing...', options: [{ t: 'The heavy tax burden on Mughal farmers', ok: true }, { t: 'Religious debates at the emperor\'s court' }, { t: 'The building of the Taj Mahal' }, { t: 'The English trading house and its profits' }], why: 'The cost of empire fell on farmers.' },
    { source: { h: 'Same source', text: '"...why should I work for a tyrant who may come tomorrow and take everything?"' }, q: 'Why might Bernier\'s view be biased?', options: [{ t: 'He wanted to show French readers the dangers of an absolute ruler who owned all land', ok: true }, { t: 'He was a Mughal tax collector' }, { t: 'He never left France, and copied other travelers\' books' }, { t: 'He was writing in the 1900s' }], why: 'Sourcing: purpose and audience. He used India to argue about France.' },
  ],
};

export function journal(state) {
  const f = state.flags;
  return [
    { done: f.campDone, started: true, name: 'Big puzzle: The Emperor\'s Camp', hint: 'Mir Bakhshi, by the nobles\' tents.', game: 'camp' },
    { done: f.quiz1Done, started: f.campDone, name: 'Game show: Agra Round 1', hint: f.campDone ? 'Dastango Farid, in the bazaar.' : 'Locked.', game: 'quiz1' },
    { done: f.hallDone, started: f.quiz1Done, name: 'Big puzzle: Akbar\'s House of Worship', hint: f.quiz1Done ? 'Prince Dara Shikoh, at the Fort gate.' : 'Locked.', game: 'hall' },
    { done: f.finalDone, started: f.hallDone, name: 'Game show: Agra Grand Final', hint: f.hallDone ? 'Shah Jahan, at the gate of the Taj.' : 'Locked.', game: 'final' },
  ];
}
export const RESULTS = [['camp', 'The Emperor\'s Camp'], ['quiz1', 'Time Trivia Round 1'], ['hall', 'Akbar\'s House of Worship'], ['final', 'Grand Final']];
export const LEARNED = 'The {{mughal|Mughals}}, a Muslim dynasty, ruled a mostly Hindu South Asia. {{akbar|Akbar}} used {{sulhikul|sulh-i kul}}, ended the {{jizya}}, and allied with {{rajput|Rajputs}}. {{mansabdar|Mansabdars}} provided soldiers, and {{zamindar|zamindars}} collected land taxes. {{shahjahan|Shah Jahan}} built the Taj Mahal to show love and {{legitimacy}}. {{aurangzeb|Aurangzeb}} reversed Akbar\'s tolerance, and relations with the {{sikhism|Sikhs}} turned hostile.';

export const INVENTIONS = [
  { id: 'pietra', name: 'Pietra dura inlay', ic: '🌸', pos: [8, 24.4], text: 'Flowers made of semi-precious stones set into marble. Mughal craftsmen learned it from Italian examples and made it their own.' },
  { id: 'wheel', name: 'The Persian wheel', ic: '⚙️', pos: [-24.4, -4.4], text: 'An ox turns a wheel that lifts a chain of pots from a well. It watered the fields and the great gardens.' },
  { id: 'rupee', name: 'The silver rupee', ic: '🪙', pos: [24.4, 24.4], text: 'Sher Shah Suri created a standard silver coin, the rupiya, in the 1540s. The Mughals kept it, and India still uses the name.' },
  { id: 'zabt', name: 'The land survey', ic: '📏', pos: [-24.4, 24.4], text: 'Akbar\'s finance minister Todar Mal measured fields with bamboo poles joined by iron rings, then set taxes from ten years of harvest records.' },
  { id: 'chintz', name: 'Chintz and calico', ic: '🧵', pos: [-4, -22.6], text: 'Indian printed cottons were the world\'s favorite cloth. The English words calico and chintz come from India.' },
];
export const HUNT_HINT = 'Little Kabir, near the south end of the main street.';
export const HUNT_DONE = { artifact: ['Treasures of Hindustan', 'Inlay, a water wheel, a rupee, a survey chain and painted cotton. The wealth of the Mughals.'], kid: 'kabir', bubble: 'All five! Little Kabir will want to hear about this. Go and tell him.' };
