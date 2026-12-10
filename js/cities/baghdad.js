// Level 1 · City 2: Baghdad, Abbasid Caliphate, 1257-1258 CE
// AP World History: Modern, Topic 1.2 Developments in Dar al-Islam
// Structure: opening film → 2 big puzzles (al-Kindi cipher, library escape) + 2 game shows, plus the inventions hunt.
import { buildBaghdad } from './baghdad-world.js';
import { kindiCipher, libraryEscape } from '../puzzles2.js';
import { quizShow } from '../quizshow.js';

export const buildWorld = buildBaghdad;
export const MUSIC = { intro: 'audio/music/baghdad-intro.mp3', walk: 'audio/music/baghdad-walk.mp3' };
export const VOICES = { yahya: 230, zaynab: 370, host: 300, sufi: 200, mamluk: 160, ravi: 260, khadija: 350, layla: 400, doctor: 210, astronomer: 240, ali: 440, guard: 170 };
export const LOWER = ['caliph', 'translation', 'sufism', 'algebra', 'astrolabe', 'numerals', 'madrasa', 'paper', 'dhimmi', 'jizya', 'mamluk'];
export const NEXT = null;
export const START_HINT = 'The <b>!</b> marks your mission. Librarian Yahya is waiting outside the House of Wisdom, the big blue-domed building to the north.';
export const GAMES = { cipher: p => kindiCipher(p), library: p => libraryEscape(p), quiz1: () => quizShow(QUIZ1), final: () => quizShow(QUIZ_FINAL) };
export const GAME_NAMES = { cipher: 'Al-Kindi\'s cipher', library: 'Library escape', quiz1: 'Time Trivia: Baghdad Round 1', final: 'Time Trivia: Baghdad Grand Final' };

export const WARDROBE = [
  { id: 'scholar', name: 'Scholar', note: 'The robe and turban (or veil) of a House of Wisdom scholar.', boy: { shirt: 0x1f4a6e, pants: 0x1a2a3a, robe: true, belt: 0xc8973a, hat: 'turban', hatColor: 0xf5f0e0 }, girl: { shirt: 0x5a3a7a, pants: 0x2a1a3a, robe: true, belt: 0xc8973a, hat: 'veil', hatColor: 0x2c3e50 } },
  { id: 'merchant', name: 'Souk merchant', note: 'Bright cotton and silk from trade routes across Dar al-Islam.', boy: { shirt: 0x16a085, pants: 0x0e6251, robe: true, belt: 0xf1c40f, hat: 'turban', hatColor: 0xd35400 }, girl: { shirt: 0xa93226, pants: 0x5a1a1a, robe: true, belt: 0xf1c40f, hat: 'veil', hatColor: 0xf5f0e0 } },
  { id: 'craft', name: 'Craftsperson', note: 'A plain cotton tunic, good for the paper mill or the workshop.', boy: { shirt: 0xf0e6cc, pants: 0x7a6a4a, belt: 0x5a3a1a, hat: 'cap', hatColor: 0xf5f0e0 }, girl: { shirt: 0xe6d6b0, pants: 0x7a6a4a, robe: true, belt: 0x5a3a1a, hat: 'veil', hatColor: 0x8a6a4a } },
];

export const LEVEL = {
  id: 'L1-baghdad',
  title: 'Level 1 · The Global Tapestry',
  place: 'Baghdad, Abbasid Caliphate · 1257 CE',
  currency: { name: 'dinars', label: 'Dinars', glyph: 'د', note: 'Abbasid gold dinars', rate: 5 },
  start: { x: 0, z: 20 },
  artifactsTotal: 5,
  cityName: 'Baghdad',
};

export const GLOSSARY = {
  'abbasid': { term: 'Abbasid Caliphate', def: 'The Islamic empire ruled from Baghdad from 750. By 1200 the caliphs had lost most of their real political power.', vi: 'Vương triều Abbas' },
  'caliph': { term: 'Caliph', def: 'The leader of the Muslim community, seen as the successor of the Prophet Muhammad.', vi: 'khalip' },
  'dar': { term: 'Dar al-Islam', def: '"The House of Islam": all the lands where Muslims ruled or Islam was widely practiced, from Spain to India.', vi: 'thế giới Hồi giáo' },
  'seljuk': { term: 'Seljuk Turks', def: 'Turkic Muslim warriors from Central Asia who took control of Baghdad in 1055. Their sultans held real power while the caliph stayed as a religious figure.', vi: 'người Thổ Seljuk' },
  'mamluk': { term: 'Mamluks', def: 'Enslaved soldiers, often Turkic, trained for war. In Egypt they seized power and ruled the Mamluk Sultanate from 1250.', vi: 'Mamluk (lính nô lệ)' },
  'delhi': { term: 'Delhi Sultanate', def: 'A Muslim state founded in northern India in 1206 by Turkic rulers.', vi: 'Vương quốc Hồi giáo Delhi' },
  'how': { term: 'House of Wisdom', def: 'A famous center of learning in Baghdad, where scholars translated and studied books from Greece, Persia and India.', vi: 'Nhà Trí tuệ' },
  'translation': { term: 'Translation movement', def: 'The Abbasid project of translating Greek, Persian and Indian works into Arabic, which preserved them and built on them.', vi: 'phong trào dịch thuật' },
  'sufism': { term: 'Sufism', def: 'A mystical form of Islam focused on a personal, emotional connection with God through poetry, music and devotion. Sufis helped spread Islam.', vi: 'chủ nghĩa Sufi (Hồi giáo thần bí)' },
  'sharia': { term: 'Sharia', def: 'Islamic law, based on the Quran and the teachings of the Prophet.', vi: 'luật Sharia (luật Hồi giáo)' },
  'dhimmi': { term: 'Dhimmi', def: 'Protected non-Muslims (such as Jews and Christians) in Muslim states. They could practice their religion but paid a special tax.', vi: 'dhimmi (người được bảo hộ)' },
  'jizya': { term: 'Jizya', def: 'A tax paid by non-Muslims in Muslim states in return for protection.', vi: 'thuế jizya' },
  'algebra': { term: 'Algebra', def: 'A branch of mathematics. The word comes from al-jabr, in the title of al-Khwarizmi\'s book written in Baghdad.', vi: 'đại số' },
  'astrolabe': { term: 'Astrolabe', def: 'A brass instrument for measuring the positions of the sun and stars, used to tell time, find latitude and find the direction of Mecca.', vi: 'thiên văn kế (astrolabe)' },
  'numerals': { term: 'Hindu-Arabic numerals', def: 'The digits 0-9, including zero. They came from India and spread through the Islamic world to Europe.', vi: 'chữ số Ấn Độ - Ả Rập' },
  'paper': { term: 'Papermaking', def: 'A Chinese invention that spread to the Islamic world in the 700s. Baghdad had paper mills by the 790s.', vi: 'nghề làm giấy' },
  'madrasa': { term: 'Madrasa', def: 'A school for Islamic learning, especially law and religion.', vi: 'trường madrasa' },
  'mongols': { term: 'Mongols', def: 'Nomadic peoples from Central Asia who built the largest land empire in history in the 1200s (Unit 2).', vi: 'người Mông Cổ' },
  'hulagu': { term: 'Hulagu Khan', def: 'A grandson of Genghis Khan. His army captured Baghdad in 1258 and ended the Abbasid Caliphate there.', vi: 'Húc Liệt Ngột' },
  'turkic': { term: 'Turkic peoples', def: 'Peoples from Central Asia, many of whom converted to Islam and became powerful soldiers and rulers.', vi: 'các dân tộc Turk' },
};

export const CAST = {
  yahya: { name: 'Librarian Yahya', title: 'Keeper of the House of Wisdom', look: { shirt: 0x1f4a6e, pants: 0x1a2a3a, hat: 'turban', hatColor: 0xf5f0e0, face: 'worried', robe: true, belt: 0xc8973a }, pos: [3, -15.2], face: 0, marker: '!' },
  zaynab: { name: 'Scholar Zaynab', title: 'Mathematician and codebreaker', look: { shirt: 0x6a3a8a, pants: 0x3a2a4a, hat: 'hood', hatColor: 0x2c3e50, face: 'smile', robe: true, belt: 0xc8973a }, pos: [-11.5, -11.4], face: 0.4, marker: null },
  host: { name: 'Harun the Storyteller', title: 'Game show host (and hakawati)', look: { shirt: 0xc0392b, pants: 0x5a1a1a, hat: 'turban', hatColor: 0xf1c40f, face: 'grin', robe: true, belt: 0xf1c40f }, pos: [-17, 12.4], face: Math.PI, marker: null },
  sufi: { name: 'Dervish Hasan', title: 'Wandering Sufi poet', look: { shirt: 0x7a6a4a, pants: 0x5a4a2a, hat: 'conical', hatColor: 0x8a6a3a, face: 'smile', robe: true }, pos: [-3.4, -2.6], face: 0, marker: null, wander: 2 },
  mamluk: { name: 'Kara the Mamluk', title: 'Visiting Mamluk soldier', look: { shirt: 0x8a2a1a, pants: 0x3a2a1a, hat: 'spiky', hatColor: 0x2b1a10, face: 'stern', belt: 0xc8973a }, pos: [12.6, 2.6], face: Math.PI / 2, marker: null },
  ravi: { name: 'Ravi', title: 'Merchant from India', look: { shirt: 0xe67e22, pants: 0xf5f0e0, hat: 'turban', hatColor: 0xd35400, face: 'grin', belt: 0x1b1b1b }, pos: [-10, 1.5], face: 0, marker: null },
  khadija: { name: 'Khadija', title: 'Spice merchant', look: { shirt: 0x16a085, pants: 0x0e6251, hat: 'hood', hatColor: 0x0e6251, face: 'smile', robe: true, belt: 0xf1c40f }, pos: [-14, 1.5], face: 0, marker: null },
  layla: { name: 'Layla', title: 'Papermaker', look: { shirt: 0xf5f0e0, pants: 0x7a6a4a, hat: 'hood', hatColor: 0x7a4a22, face: 'smile', robe: true }, pos: [8.2, 14.4], face: 0, marker: null },
  doctor: { name: 'Doctor Yuhanna', title: 'Christian physician', look: { shirt: 0x2c3e50, pants: 0x1a2530, hat: 'scholar', hatColor: 0x1b1b1b, face: 'beard', robe: true }, pos: [4.6, -4], face: -0.4, marker: null },
  astronomer: { name: 'Astronomer Kamal', title: 'Stargazer', look: { shirt: 0x2e4a7e, pants: 0x1a2a4a, hat: 'turban', hatColor: 0x2e86ab, face: 'grin', robe: true, belt: 0xc8973a }, pos: [-6.4, -13], face: 0, marker: null },
  ali: { name: 'Little Ali', title: 'Curious kid', look: { shirt: 0x27ae60, pants: 0x784212, hat: 'none', face: 'grin' }, pos: [1.4, 12.6], face: 0, marker: '?' },
  guard: { name: 'Guard Tughril', title: 'Palace guard', look: { shirt: 0x7f8c8d, pants: 0x2c3e50, hat: 'turban', hatColor: 0x2c3e50, face: 'stern', belt: 0xc8973a }, pos: [20.4, -6.4], face: -Math.PI / 2, marker: null },
};

export const OBJECTIVE_START = 'Find Librarian Yahya outside the House of Wisdom (north, blue dome).';

export const CINEMATIC = [
  { type: 'image', audio: 'audio/l1b/cine1.mp3', dur: 12.8, text: 'Baghdad, 1257 CE. Five hundred years ago, the Abbasid caliphs built it as a perfect round city on the Tigris River, and made it the capital of the Islamic world.',
    imgs: [{ file: 'Baghdad_150_to_300_AH.png', kb: 'zoomIn', contain: true, bg: '#efe6cf', credit: 'Plan of Baghdad, 767 to 912 CE, showing the Round City on the Tigris. Public domain.' }] },
  { type: 'image', audio: 'audio/l1b/cine2.mp3', dur: 9.7, text: 'The Abbasid Caliphate once stretched from North Africa to Central Asia. But by now, the caliph rules little more than Baghdad itself.',
    imgs: [{ file: 'Abbasids850.png', kb: 'zoomIn', contain: true, bg: '#dfe9ef', credit: 'Map: the Abbasid Caliphate at its height, c. 850. Gabagool, Wikimedia Commons, CC BY 3.0.' }] },
  { type: 'image', audio: 'audio/l1b/cine3.mp3', dur: 12.2, text: 'Turkic soldiers, like the Seljuks, held the real power for generations. The Islamic world has split into many states, from Mamluk Egypt to the Delhi Sultanate in India.',
    imgs: [{ file: 'Maqamat_al-Hariri_1237,_Turkic_Emir_portrait.jpg', kb: 'zoomIn', credit: 'A Turkic emir, from the Maqamat of al-Hariri, painted in Baghdad in 1237. Public domain.' }] },
  { type: 'image', audio: 'audio/l1b/cine4.mp3', dur: 14.8, text: 'Yet Baghdad is still a city of learning. Scholars of many faiths translated books from Greece, Persia and India into Arabic, and added discoveries of their own: algebra, medicine, optics and astronomy.',
    imgs: [
      { file: 'A_Library_in_Golden_Islamic_Age.jpg', kb: 'zoomIn', credit: 'Scholars in a library, by Yahya al-Wasiti, Maqamat of al-Hariri, Baghdad, 1237. Public domain.' },
      { file: 'Astrolabe-Persian-18C.jpg', kb: 'zoomOut', contain: true, bg: '#1a1410', credit: 'A Persian astrolabe (later example). Photo: Andrew Dunn, CC BY-SA 2.0.' },
    ] },
  { type: 'image', audio: 'audio/l1b/cine5.mp3', dur: 6.4, text: 'But a storm is gathering in the east. The Mongol armies of Hulagu Khan are marching on Baghdad.',
    imgs: [{ file: 'Bagdad1258.jpg', kb: 'panRight', credit: 'Mongols besieging Baghdad in 1258, from a 14th-century Persian manuscript. Public domain.' }] },
  { type: 'game', audio: 'audio/l1b/cine6.mp3', dur: 3.2, text: 'Now step through the gates. Welcome to Baghdad.',
    from: [0, 26, 40], to: [0, 9, 31], look: [0, 1, 20], lookTo: [0, 1, 20] },
];

export const INTRO = [
  { title: 'Welcome to Baghdad', body: 'Same controls as before. <b>!</b> means a mission, <b>?</b> means something optional. Tap <span class="term" data-k="abbasid">underlined words</span> for definitions and the Vietnamese.<br><br>The money here is <b>gold dinars</b>.', astro: 'Two big puzzles and two rounds of my game show, and we leave before things get... Mongol-y. Also, this city perfected half of my design. I may get emotional.' },
];

export function quests(api) {
  const { say, astro, flag, artifact, objective, marker, portal, play, toast } = api;
  return {
    async yahya() {
      const finalShow = async () => {
        await say('yahya', 'We saved the most precious books. Harun insists on one last show, here on the riverbank, before you escape.');
        const r = await play('final');
        if (r.exited) { await say('yahya', 'Not ready? Then catch your breath. But do not wait too long.'); return; }
        flag('finalDone', true); marker('yahya', null);
        artifact('Manuscript of al-Khwarizmi', 'A copy of the book that gave the world the word "algebra". Rescued from the House of Wisdom.');
        await astro('In February 1258, the Mongols sacked Baghdad and the last Abbasid caliph in Baghdad was killed. Later writers said the Tigris ran black with ink from the books thrown in. The portal is open at the south gate. Time to go.');
        objective('Walk into the time portal at the south end of the main street.');
        portal();
      };
      if (flag('finalDone')) { await say('yahya', 'Go, traveller. Tell the future that Baghdad\'s scholars kept the light of learning burning.'); return; }
      if (flag('libraryDone')) return finalShow();
      if (flag('quiz1Done')) {
        await say('yahya', 'The Mongols have broken through the walls! The libraries are in chaos, carts jammed in every aisle. Help me get the most precious manuscripts out!');
        await astro('Slide the shelves to clear a path for the golden manuscript cart. Four aisles. Each shelf can only slide along its own length. You can leave and come back.');
        const r = await play('library');
        if (r.exited) { await say('yahya', 'Rest a moment, then come back. The aisles will be exactly as you left them... well, the aisles you finished will stay finished.'); return; }
        flag('libraryDone', true);
        artifact('Scholar\'s inkwell', 'A brass inkwell from the House of Wisdom, where translators worked day and night.');
        await say('yahya', 'Euclid, al-Khwarizmi, Ibn Sina, Ibn al-Haytham, all safe! These ideas will travel to Cairo, Spain, and eventually Europe.');
        return finalShow();
      }
      if (flag('cipherDone')) { await say('yahya', 'Harun the Storyteller is holding Astro\'s show at the caravanserai. Everyone is there. Go, it may be our last happy night.'); return; }
      if (flag('yahyaStarted')) { await say('yahya', 'Scholar Zaynab is by the Great Mosque, to the west. Only she can read the enemy\'s codes.'); return; }
      flag('yahyaStarted', true);
      await say('yahya', 'Peace be upon you, traveller. Welcome to the <b>House of Wisdom</b>, or what remains of its glory. Here scholars of every faith turned the books of Greece, Persia and India into Arabic.');
      await astro('This is the {{translation|translation movement}}. Without it, many works by Greek thinkers like Aristotle and Euclid might have been lost forever.');
      await say('yahya', 'But I fear for us. Our {{caliph}}, al-Musta\'sim, has armies only on paper. And the {{mongols|Mongols}} under {{hulagu|Hulagu Khan}} have demanded that Baghdad surrender.');
      await say('yahya', 'Our guards have intercepted coded letters. Nobody can read them. Go to <b>Scholar Zaynab</b> by the Great Mosque. She studies the methods of al-Kindi, the great codebreaker of Baghdad.');
      objective('Find Scholar Zaynab near the Great Mosque (west, green dome and minaret).');
      marker('yahya', null); marker('zaynab', '!');
    },

    async zaynab() {
      if (flag('cipherDone')) { await say('zaynab', 'Al-Kindi wrote his book on codebreaking four hundred years ago, right here in Baghdad. We stand on the shoulders of giants, traveller.'); return; }
      if (!flag('yahyaStarted')) { await say('zaynab', 'Numbers, letters, patterns. Everything has a pattern, if you look closely enough.'); return; }
      if (api.progressOf('cipher')) await say('zaynab', 'Back to the codes? Good. We carry on from where you stopped.');
      else {
        await say('zaynab', 'Yahya sent you? Then let us break these codes together. The trick was discovered here in Baghdad by the philosopher al-Kindi, over four hundred years ago.');
        await say('zaynab', 'In any language, some letters are used far more than others. Count how often each symbol appears, and the most common ones will match the most common letters.');
        await astro('This is called frequency analysis. It is the first known method for breaking codes, and it stayed the best one for about a thousand years.');
      }
      const r = await play('cipher');
      if (r.exited) { await say('zaynab', 'Patterns can wait a little. But the Mongols will not.'); return; }
      flag('cipherDone', true); marker('zaynab', null);
      artifact('Al-Kindi\'s cipher wheel', 'A codebreaker\'s tool, honoring al-Kindi, the Baghdad scholar who first described frequency analysis.');
      await say('zaynab', 'So it is true. The Mongols are coming for Baghdad. I will warn Yahya at once.');
      await say('zaynab', 'And you, try to enjoy tonight. Harun the Storyteller is hosting Astro\'s Time Trivia at the caravanserai. The whole city will be there.');
      objective('Go to the caravanserai (west, past the souk) for Astro\'s Time Trivia.');
      marker('host', '!');
    },

    async host() {
      if (flag('cipherDone') && !flag('quiz1Done')) {
        await say('host', 'Welcome, welcome! I am Harun, finest storyteller in Baghdad, and tonight, co-host of Astro\'s Time Trivia! Contestant, take your place!');
        const r = await play('quiz1');
        if (r.exited) { await say('host', 'Stage fright? Every great storyteller has it. Come back when you are ready.'); return; }
        flag('quiz1Done', true); marker('host', null);
        artifact('Storyteller\'s lamp', 'A brass oil lamp from Harun\'s caravanserai stage. Lit for "one thousand and one" stories.');
        toast('Weeks pass... It is now February 1258.');
        await astro('Bad news. Weeks have passed, and the Mongol army has surrounded the city. Yahya needs you at the House of Wisdom. Now.');
        objective('Hurry to Librarian Yahya at the House of Wisdom. Save the manuscripts!');
        marker('yahya', '!');
        return;
      }
      await say('host', 'Merchants from China, India, Africa and Spain all stop at this caravanserai. And every one of them brings a story! I collect them all.');
      await astro('Caravanserais were inns for merchants and their camels along the trade routes. They helped trade, and ideas, travel across Dar al-Islam.');
    },

    async sufi() {
      await say('sufi', 'I am a Sufi. We seek God not only through law and learning, but through love, poetry, music and dance. Have you heard of the poet Rumi? He is writing now, in Anatolia.');
      await astro('{{sufism|Sufi}} missionaries and merchants helped spread Islam peacefully into Africa, South Asia and Southeast Asia, often blending it with local traditions.');
    },
    async mamluk() {
      await say('mamluk', 'I was taken as a boy from the steppes and trained as a soldier slave, a {{mamluk}}. Now Mamluks like me rule Egypt! Strange world, eh?');
      await astro('Remember the Mamluks. In 1260 they will do something nobody else could: defeat a Mongol army, at the Battle of Ain Jalut. That is Unit 2.');
    },
    async ravi() {
      await say('ravi', 'I trade cotton and pepper from India. And I bring something more valuable: our numbers! Nine digits and a zero. With them, any merchant can calculate quickly.');
      await astro('You call them "Arabic numerals", but they came from India. Scholars in Baghdad adopted them, and Europeans later learned them from Arabic books. That is cultural diffusion.');
      await say('ravi', 'Many Muslim rulers now govern in India too, in the {{delhi|Delhi Sultanate}}. Trade has never been better.');
    },
    async khadija() {
      await say('khadija', 'Cinnamon, pepper, saffron! I run this business myself. Under {{sharia}} law, a woman can own property and keep her own money, even after marriage.');
      await astro('True, and more rights than women had in many places in 1257. But Dar al-Islam was still patriarchal: men held most power in families, law and government.');
    },
    async layla() {
      await say('layla', 'Paper! Cheaper than parchment, lighter than clay. The secret came from China, after a battle in Central Asia about five hundred years ago. Now Baghdad has paper mills everywhere.');
      await astro('{{paper|Papermaking}} spread from China to the Islamic world in the 700s. Cheap paper meant more books, more libraries, and more learning.');
    },
    async doctor() {
      await say('doctor', 'I am a Christian physician. My family has served at the caliph\'s court for generations. We are {{dhimmi}}, protected people. We pay the {{jizya}} tax, and we practice our faith.');
      await astro('Jewish and Christian scholars worked alongside Muslims in Baghdad, especially as translators and doctors. Tolerance had limits, but it was real.');
    },
    async astronomer() {
      await say('astronomer', 'Is that... an ASTROLABE? A talking one? Praise be! The Greeks invented you, but Muslim scholars perfected you!');
      await astro('Finally, someone who appreciates me. Muslim astronomers improved the {{astrolabe}} to tell time, find latitude, and find the direction of Mecca for prayer.');
      await say('astronomer', 'May I take you apart to see how you work?');
      await astro('Absolutely not. Traveller, walk away. Slowly.');
    },
    async guard() {
      await say('guard', 'Halt! This is the caliph\'s palace. My grandfather served the {{seljuk|Seljuk}} sultans, back when they were the true power in Baghdad and the caliph was just for show.');
      await say('guard', 'The Seljuks are gone now. The caliph rules again, but only Baghdad and the lands around it. The rest of the old empire belongs to others.');
      await astro('The {{abbasid|Abbasid Caliphate}} fragmented: Turkic military leaders, regional dynasties and new states like Mamluk Egypt took real power. The caliph often stayed as a religious symbol.');
    },
    async ali() {
      if (flag('huntDone')) { await say('ali', 'You found them ALL! My uncle says when I grow up I can be a scholar at the House of Wisdom.'); return; }
      if (flag('huntStarted')) { await say('ali', `You have found ${api.inventionsFound()} of 5! Use the radar. More bars means closer!`); return; }
      await say('ali', 'Are you a scholar? I hid five of Baghdad\'s greatest discoveries around the city. Scholars come from all over the world to see them. Bet you cannot find them all!');
      await astro('A treasure hunt for science. I approve. Radar on.');
      flag('huntStarted', true);
      api.startHunt();
    },
  };
}

export const QUIZ1 = {
  title: 'Baghdad Round 1 · Dar al-Islam',
  subtitle: 'Live from the caravanserai, Baghdad, 1257',
  time: 25,
  friend: { name: 'Scholar Zaynab' },
  questions: [
    { q: 'By 1200, who held most of the real political power in the Abbasid world?', options: [{ t: 'Turkic military rulers, while the caliph was mainly a religious figure', ok: true }, { t: 'The caliph, who ruled a united empire from Spain to India' }, { t: 'The Byzantine emperor, who ruled Baghdad from his court in Constantinople' }, { t: 'Elected councils of merchants in each of the great trading cities of Iraq' }], why: 'The {{abbasid|Abbasid Caliphate}} fragmented. Groups like the {{seljuk|Seljuk Turks}} held military power in the caliph\'s name.' },
    { q: 'The House of Wisdom is best known for...', options: [{ t: 'Translating Greek, Persian and Indian works into Arabic and building on them', ok: true }, { t: 'Training the army officers and governors who ran the provinces of the caliphate' }, { t: 'Printing the first paper money' }, { t: 'Writing the official law code that every Muslim ruler was required to follow' }], why: 'The {{translation|translation movement}} preserved ancient knowledge and added new discoveries.' },
    { q: 'The word "algebra" comes from the work of which Baghdad scholar?', options: [{ t: 'Al-Khwarizmi', ok: true }, { t: 'Ibn Battuta' }, { t: 'Ibn Rushd (Averroes)' }, { t: 'Nasir al-Din al-Tusi' }], why: 'His book\'s title included "al-jabr". "Algorithm" comes from his name.' },
    { q: 'The 0-9 numerals Europeans later called "Arabic" originally came from...', options: [{ t: 'India', ok: true }, { t: 'China' }, { t: 'Greece' }, { t: 'Rome' }], why: '{{numerals|Hindu-Arabic numerals}}, including zero, spread from India through the Islamic world to Europe.' },
    { q: 'Papermaking reached the Islamic world from...', options: [{ t: 'China', ok: true }, { t: 'Egypt' }, { t: 'Europe' }, { t: 'Mali' }], why: 'It spread west from China in the 700s. Cheap paper fueled books and learning.' },
    { q: 'Sufis were...', options: [{ t: 'Muslim mystics who helped spread Islam through poetry, music and devotion', ok: true }, { t: 'Mongol generals who converted to Islam after the conquest of Persia and Iraq' }, { t: 'Christian monks in Baghdad' }, { t: 'Tax collectors for the caliph' }], why: '{{sufism|Sufism}} made Islam appealing and adaptable to local cultures.' },
    { q: 'Mamluks were...', options: [{ t: 'Enslaved soldiers, often Turkic, who seized power in Egypt', ok: true }, { t: 'Merchants from India who controlled the spice trade in Cairo' }, { t: 'Scholars at the House of Wisdom' }, { t: 'Nomadic herders from Arabia who guarded the pilgrimage routes' }], why: 'The {{mamluk|Mamluk}} Sultanate ruled Egypt and Syria from 1250.' },
    { q: 'In Muslim states, "dhimmi" meant...', options: [{ t: 'Protected non-Muslims, like Jews and Christians, who paid the jizya tax', ok: true }, { t: 'Soldiers who guarded the caliph' }, { t: 'Muslims who had completed the hajj, the pilgrimage to the holy city of Mecca' }, { t: 'Slaves who worked on farms' }], why: '{{dhimmi|Dhimmi}} could practice their faith but paid the {{jizya}}.' },
  ],
};

export const QUIZ_FINAL = {
  title: 'Baghdad Grand Final',
  subtitle: 'Live from the banks of the Tigris, February 1258',
  time: 30,
  friend: { name: 'Librarian Yahya' },
  questions: [
    { q: 'The Delhi Sultanate (founded 1206) was...', options: [{ t: 'A Muslim state in northern India ruled by Turkic leaders', ok: true }, { t: 'A Hindu kingdom in southern India' }, { t: 'A Mongol khanate in Persia that later converted to Islam' }, { t: 'A trading city on the East African coast, ruled by sultans' }], why: 'It shows how Islam and Turkic rulers spread into South Asia (Topic 1.3 too).' },
    { q: 'How did Islam mainly spread to new regions in this period?', options: [{ t: 'Through trade, Sufi missionaries and military expansion', ok: true }, { t: 'Only through forced conversion by the caliph' }, { t: 'Through the printing press' }, { t: 'Through Mongol conquests alone' }], why: 'Merchants and Sufis carried Islam along trade routes. Turkic military states also expanded.' },
    { q: 'Under Islamic law, women in Dar al-Islam...', options: [{ t: 'Could own property and inherit, but lived in a patriarchal society', ok: true }, { t: 'Had exactly equal rights to men' }, { t: 'Could not own anything at all, and had no rights in marriage or divorce' }, { t: 'Ruled most Muslim states as queens, and led armies in times of war' }], why: 'More legal rights than in many societies, but men held most power.' },
    { q: 'Which best explains the decline of the Abbasid Caliphate\'s political power?', options: [{ t: 'Fragmentation into regional states and the rise of Turkic military power', ok: true }, { t: 'The arrival of European crusaders in Baghdad' }, { t: 'A ban on all trade with China, which ruined the merchants of the caliphate' }, { t: 'The invention of gunpowder' }], why: 'Causation: the empire split, and soldiers like the {{seljuk|Seljuks}} took real control.' },
    { q: 'What was an astrolabe mainly used for?', options: [{ t: 'Measuring the sun and stars to find time, latitude and the direction of Mecca', ok: true }, { t: 'Weighing gold and silver coins to check that merchants had not cheated on them' }, { t: 'Printing copies of the Quran and other books quickly for the libraries of Baghdad' }, { t: 'Grinding grain into flour using the power of the wind or of running river water' }], why: 'Muslim scholars refined the {{astrolabe}}. (Astro is blushing.)' },
    { q: 'Ibn Sina\'s most famous work, used in Europe for centuries, was...', options: [{ t: 'The Canon of Medicine', ok: true }, { t: 'The Book of Optics' }, { t: 'The Muqaddimah (Introduction)' }, { t: 'The Book of Roads and Kingdoms' }], why: 'Ibn al-Haytham wrote the Book of Optics. Ibn Sina wrote the Canon.' },
    { q: 'Who captured Baghdad in 1258?', options: [{ t: 'The Mongols, led by Hulagu Khan', ok: true }, { t: 'The Song dynasty' }, { t: 'The Seljuk Turks, led by Tughril Beg' }, { t: 'The Mamluks, led by Sultan Baybars' }], why: 'The fall of Baghdad ended the Abbasid Caliphate there. The Mongols are Unit 2!' },
    { q: 'Which statement best compares Song China and the Abbasid world around 1200?', options: [{ t: 'Both were centers of learning and trade, but the Song chose officials by exam while Abbasid power rested more on Turkic military leaders', ok: true }, { t: 'Both were ruled by Mongol khans' }, { t: 'Neither traded with other regions' }, { t: 'Both used civil service exams based on Confucianism' }], why: 'Comparison skill: similar prosperity and learning, different ways of governing.' },
    { source: { h: 'Source: an imagined account of a visit to Baghdad\'s libraries, written for practice', text: '"In the great hall sat scholars of every faith: Muslims, Christians and Jews. One translated Aristotle from Greek, another a book of medicine from Persian, a third a work on numbers from the Sanskrit of India. And when the old books fell silent, they wrote new ones."' }, q: 'The account best illustrates which feature of Abbasid Baghdad?', options: [{ t: 'It was a center of cultural exchange that preserved and built on knowledge from many regions', ok: true }, { t: 'It rejected all foreign ideas' }, { t: 'Only Muslims were allowed to study' }, { t: 'Its main purpose was military training' }], why: 'Multiple faiths, multiple languages, new books: the {{translation|translation movement}} in action.' },
    { source: { h: 'Same source', text: '"...And when the old books fell silent, they wrote new ones."' }, q: 'What was the most important long-term effect of this work?', options: [{ t: 'Classical and new knowledge was preserved and later passed to Europe, helping to spark its Renaissance', ok: true }, { t: 'It caused the Mongol invasion' }, { t: 'It ended trade on the Silk Roads' }, { t: 'It spread Confucianism to the Middle East' }], why: 'Causation over time: Arabic books were translated into Latin, especially in Spain, feeding European learning (Unit 3 and 4 connections).' },
  ],
};

export function journal(state) {
  const f = state.flags;
  return [
    { done: f.cipherDone, started: f.yahyaStarted, name: 'Big puzzle: Al-Kindi\'s cipher', hint: f.yahyaStarted ? 'Scholar Zaynab, by the Great Mosque.' : 'Talk to Librarian Yahya first.', game: 'cipher' },
    { done: f.quiz1Done, started: f.cipherDone, name: 'Game show: Baghdad Round 1', hint: f.cipherDone ? 'Harun, at the caravanserai.' : 'Locked.', game: 'quiz1' },
    { done: f.libraryDone, started: f.quiz1Done, name: 'Big puzzle: Library escape', hint: f.quiz1Done ? 'Librarian Yahya, House of Wisdom.' : 'Locked.', game: 'library' },
    { done: f.finalDone, started: f.libraryDone, name: 'Game show: Baghdad Grand Final', hint: f.libraryDone ? 'Librarian Yahya, House of Wisdom.' : 'Locked.', game: 'final' },
  ];
}
export const RESULTS = [['cipher', 'Al-Kindi\'s cipher'], ['quiz1', 'Time Trivia Round 1'], ['library', 'Library escape'], ['final', 'Grand Final']];
export const LEARNED = 'The {{abbasid|Abbasid Caliphate}} fragmented as {{turkic|Turkic}} military rulers like the {{seljuk|Seljuks}} took power, and new states rose, from {{mamluk|Mamluk}} Egypt to the {{delhi|Delhi Sultanate}}. Baghdad\'s {{how|House of Wisdom}} led a {{translation|translation movement}} that preserved Greek, Persian and Indian learning and added {{algebra}}, medicine, optics and better {{astrolabe|astrolabes}}. Islam spread through trade, {{sufism|Sufis}} and conquest. In 1258 the {{mongols|Mongols}} sacked Baghdad.';

export const INVENTIONS = [
  { id: 'astrolabe', name: 'Astrolabe', ic: '🧭', pos: [-26, -12], text: 'Greek in origin, perfected by Muslim scholars. It told the time, found your latitude, and showed the direction of Mecca. Astro would like everyone to know he is related.' },
  { id: 'numerals', name: 'Hindu-Arabic numerals', ic: '🔢', pos: [24.5, 25], text: 'The digits 0 to 9, including the revolutionary idea of zero, came from India. Baghdad\'s scholars adopted them and passed them on to Europe.' },
  { id: 'paper', name: 'Paper from the mill', ic: '📜', pos: [-27, 26], text: 'Papermaking came from China in the 700s. Baghdad\'s paper mills made books cheap, filling libraries across Dar al-Islam.' },
  { id: 'canon', name: 'Canon of Medicine', ic: '⚕️', pos: [26, -25], text: 'Ibn Sina\'s medical encyclopedia, written around 1025, was used in European universities for about 500 years.' },
  { id: 'optics', name: 'Book of Optics', ic: '🔍', pos: [8, 27], text: 'Ibn al-Haytham proved that we see because light enters the eye, and tested his ideas with experiments, an early scientific method.' },
];
export const HUNT_HINT = 'Little Ali, on the main street.';
export const HUNT_DONE = { artifact: ['Golden Age display case', 'An astrolabe, numerals, paper, medicine and optics. Baghdad\'s gifts to the world.'], kid: 'ali', bubble: 'All five! Little Ali is going to burst with pride. Go and tell him.' };
