// Level 3 · City 4: Beijing, Qing Empire, 1690 CE
// AP World History: Modern, Topic 3.1 Empires Expand and Topic 3.2 Empires: Administration (the Manchus and the Qing)
// Structure: opening film → 2 big puzzles (Yin and Yang, Verbiest's Armillary) + 2 game shows, plus the inventions hunt.
import { buildBeijing } from './beijing-world.js';
import { yinYang, verbiestArmillary } from '../puzzles15.js';
import { quizShow } from '../quizshow.js';

export const buildWorld = buildBeijing;
export const MUSIC = { intro: 'audio/music/beijing-intro.mp3', walk: 'audio/music/beijing-walk.mp3' };
export const VOICES = { liu: 200, host: 310, verbiest: 230, kangxi: 160, bannerman: 190, scholar: 240, golovin: 170, batu: 210, chen: 280, meiling: 470 };
export const LOWER = ['qing', 'manchu', 'queue', 'exam', 'mandate'];
export const NEXT = null;
export const START_HINT = 'The <b>!</b> marks your mission. Minister Liu, of the Board of Rites, is at the Temple of Heaven (south-east).';
export const GAMES = { yinyang: p => yinYang(p), armillary: p => verbiestArmillary(p), quiz1: () => quizShow(QUIZ1), final: () => quizShow(QUIZ_FINAL) };
export const GAME_NAMES = { yinyang: 'Yin and Yang', armillary: 'Verbiest\'s Armillary', quiz1: 'Time Trivia: Beijing Round 1', final: 'Time Trivia: Beijing Grand Final' };

export const WARDROBE = [
  { id: 'banner', name: 'Manchu bannerman', note: 'A riding coat with horse-hoof cuffs, and the queue: the front of the head shaved, the rest in a long braid. The Qing forced all Han Chinese men to wear it.', boy: { shirt: 0x2e4a8a, pants: 0x1a1a2a, robe: true, belt: 0xd4a017, hat: 'cap', hatColor: 0x1b1b1b, hair: 'braids' }, girl: { shirt: 0x7a2a8a, pants: 0x3a1a4a, robe: true, belt: 0xd4a017, hat: 'crown', hatColor: 0x1b1b1b } },
  { id: 'scholar', name: 'Scholar-official', note: 'A dark robe with a rank badge on the chest: birds for civil officials, animals for military ones.', boy: { shirt: 0x1f2a4a, pants: 0x1a1a2a, robe: true, belt: 0xd4a017, hat: 'scholar', hatColor: 0x1b1b1b }, girl: { shirt: 0x1f2a4a, pants: 0x1a1a2a, robe: true, belt: 0xd4a017, hat: 'scholar', hatColor: 0x1b1b1b } },
  { id: 'han', name: 'Han Chinese townsperson', note: 'A cotton jacket and trousers. Han women kept Ming-style clothes, which the Qing allowed; many still bound their feet, a painful custom the Manchus did not practice.', boy: { shirt: 0x3d6a8a, pants: 0x2a3a4a, belt: 0x1b1b1b, hat: 'cap', hatColor: 0x1b1b1b }, girl: { shirt: 0xa8281c, pants: 0x2a3a4a, robe: true, belt: 0xd4a017, hat: 'none', hair: 'bun' } },
];

export const LEVEL = {
  id: 'L3-beijing',
  title: 'Level 3 · Land-Based Empires',
  place: 'Beijing, Qing Empire · 1690 CE',
  currency: { name: 'taels', label: 'Silver taels', glyph: '⬭', note: 'Silver weighed in taels; much of it came from Spanish America via Manila', rate: 3 },
  start: { x: 0, z: 19 },
  artifactsTotal: 5,
  cityName: 'Beijing',
};

export const GLOSSARY = {
  'qing': { term: 'Qing dynasty', def: 'The last imperial dynasty of China (1644 to 1912), founded by the Manchus, who conquered China from the north-east.', vi: 'nhà Thanh' },
  'manchu': { term: 'Manchus', def: 'A people from Manchuria, north-east of China. They were a minority who ruled over hundreds of millions of Han Chinese.', vi: 'người Mãn Châu' },
  'han': { term: 'Han Chinese', def: 'The majority ethnic group of China.', vi: 'người Hán' },
  'queue': { term: 'The queue order', def: 'A 1645 law forcing Han Chinese men to shave the front of their heads and wear a braid like the Manchus, as a sign of loyalty. Refusing could mean death.', vi: 'lệnh cạo đầu để bím' },
  'exam': { term: 'Civil service examinations', def: 'Exams on the Confucian classics used to choose government officials. The Qing kept them, which won the loyalty of Chinese scholars.', vi: 'khoa cử' },
  'mandate': { term: 'Mandate of Heaven', def: 'The Chinese belief that Heaven gives the right to rule to a just emperor, and takes it away from a bad one.', vi: 'Thiên mệnh' },
  'kangxi': { term: 'Kangxi Emperor', def: 'Qing emperor from 1661 to 1722, the longest-reigning Chinese emperor. He completed the conquest of China and studied Confucianism and Western science.', vi: 'Hoàng đế Khang Hy' },
  'banner': { term: 'Banner system', def: 'The Manchu military organization of eight "banners", each with its own flag. Bannermen were a privileged hereditary army.', vi: 'chế độ Bát Kỳ' },
  'jesuit': { term: 'Jesuits', def: 'Catholic priests who came to China to spread Christianity. They won favor at court through their skill in astronomy, maths and map-making.', vi: 'dòng Tên' },
  'nerchinsk': { term: 'Treaty of Nerchinsk (1689)', def: 'A treaty between the Qing and Russia that set their border in the far east. Jesuits translated the talks, in Latin.', vi: 'Hiệp ước Nerchinsk (1689)' },
  'dual': { term: 'Dual administration', def: 'Qing practice of giving top posts in pairs, one to a Manchu and one to a Han Chinese official.', vi: 'chế độ song song Mãn-Hán' },
};

export const CAST = {
  liu: { name: 'Minister Liu', title: 'Official of the Board of Rites', look: { shirt: 0x1f2a4a, pants: 0x1a1a2a, robe: true, hat: 'scholar', hatColor: 0x1b1b1b, face: 'stern', belt: 0xd4a017, hair: 'braids' }, pos: [15, 10.2], face: Math.PI, marker: '!' },
  host: { name: 'Old Zhang', title: 'Opera singer and storyteller, and game show host', look: { shirt: 0xd4a017, pants: 0xa8281c, robe: true, hat: 'cap', hatColor: 0xa8281c, face: 'grin', belt: 0x2e6fb5, hair: 'braids' }, pos: [0, 11], face: 0, marker: null },
  verbiest: { name: 'Father Thomas', title: 'Jesuit astronomer, student of Verbiest', look: { shirt: 0x1b1b1b, pants: 0x1b1b1b, robe: true, hat: 'scholar', hatColor: 0x1b1b1b, face: 'beard', belt: 0x1b1b1b }, pos: [14.6, 1.4], face: -Math.PI / 2, marker: null },
  kangxi: { name: 'The Kangxi Emperor', title: 'Emperor of the Great Qing', look: { shirt: 0xe0a820, pants: 0x1a1a2a, robe: true, hat: 'crown', hatColor: 0x1b1b1b, face: 'beard', belt: 0x2e6fb5, hair: 'braids' }, pos: [0, -12.2], face: 0, marker: null },
  bannerman: { name: 'Fulan', title: 'Manchu bannerman of the Bordered Yellow Banner', look: { shirt: 0xe0a820, pants: 0x1a1a2a, robe: true, hat: 'cap', hatColor: 0x1b1b1b, face: 'stern', belt: 0xa8281c, hair: 'braids' }, pos: [-6, -3.6], face: 0, marker: null },
  scholar: { name: 'Scholar Gu', title: 'Han Chinese exam candidate', look: { shirt: 0x3d6a8a, pants: 0x2a3a4a, robe: true, hat: 'cap', hatColor: 0x1b1b1b, face: 'worried', belt: 0x1b1b1b, hair: 'braids' }, pos: [6, -3.6], face: 0, marker: null },
  golovin: { name: 'Envoy Andrei', title: 'Russian envoy, back from Nerchinsk', look: { shirt: 0x8a1a2a, pants: 0x1b1b1b, robe: true, hat: 'cap', hatColor: 0x6b4423, face: 'beard', belt: 0xd4a017 }, pos: [-11, 2], face: 0, marker: null },
  batu: { name: 'Batu', title: 'Mongol camel driver', look: { shirt: 0x2e6fb5, pants: 0x3a2a1a, robe: true, hat: 'cap', hatColor: 0x8a5a2b, face: 'grin', belt: 0xd4a017 }, pos: [-20, 15], face: Math.PI / 2, marker: null },
  chen: { name: 'Madam Chen', title: 'Porcelain merchant from Jingdezhen', look: { shirt: 0xa8281c, pants: 0x2a3a4a, robe: true, hat: 'none', face: 'smile', belt: 0xd4a017, hair: 'bun' }, pos: [-6.2, 5.6], face: Math.PI / 2, marker: null },
  meiling: { name: 'Little Meiling', title: 'Curious kid', look: { shirt: 0xe07a2a, pants: 0x2a3a4a, hat: 'none', face: 'grin', hair: 'bun' }, pos: [1.8, 16], face: 0, marker: '?' },
};

export const OBJECTIVE_START = 'Find Minister Liu at the Temple of Heaven (south-east).';

export const CINEMATIC = [
  { type: 'image', audio: 'audio/l3d/cine1.mp3', dur: 13.9, text: 'Beijing, 1690. Forty-six years ago, the Ming dynasty collapsed, and armies from Manchuria in the north swept into China. They founded a new dynasty: the Qing.',
    imgs: [{ file: 'Kangxi Emperor\'s Southern Tour (detail).jpg', kb: 'panRight', credit: 'The Kangxi Emperor\'s Southern Tour of 1689 (detail), Qing court painting. Public domain.' }] },
  { type: 'image', audio: 'audio/l3d/cine2.mp3', dur: 12.7, text: 'The Manchus are a small minority ruling over a hundred million Han Chinese. Every Chinese man has been ordered to shave his head and wear a braid, the queue, or lose his head.',
    imgs: [{ file: 'Kangxi Emperor\'s Southern Tour (detail).jpg', kb: 'zoomIn', credit: 'The Kangxi Emperor\'s Southern Tour (detail). Public domain.' }] },
  { type: 'image', audio: 'audio/l3d/cine3.mp3', dur: 13.1, text: 'The emperor is Kangxi. He crushed a great rebellion in the south and conquered Taiwan. Yet he also studies the Confucian classics, and keeps the old exams for officials.',
    imgs: [{ file: 'Portrait of the Kangxi Emperor in Court Dress.jpg', kb: 'zoomIn', contain: true, bg: '#e9dfc4', credit: 'Portrait of the Kangxi Emperor in court dress, Qing court artists. Palace Museum, Beijing. Public domain.' }] },
  { type: 'image', audio: 'audio/l3d/cine4.mp3', dur: 10.8, text: 'And he is curious about the world. Jesuit priests from Europe run his observatory, teach him geometry, and even helped him make peace with Russia.',
    imgs: [{ file: 'Childe, Thomas - Sternwarte, Peking (Zeno Fotografie).jpg', kb: 'zoomIn', credit: 'The Beijing Observatory with Verbiest\'s bronze instruments, photographed by Thomas Child, 1870s. Public domain.' }] },
  { type: 'game', audio: 'audio/l3d/cine5.mp3', dur: 4.0, text: 'Welcome to Beijing, capital of the Great Qing.',
    from: [0, 28, 44], to: [0, 9, 30], look: [0, 1, 19], lookTo: [0, 1, 19] },
];

export const INTRO = [
  { title: 'Welcome to Beijing', body: 'Tap <span class="term" data-k="qing">underlined words</span> for definitions and the Vietnamese.<br><br>The money here is silver, weighed in <b>taels</b>. Much of it was mined in Peru and Mexico and shipped across the Pacific. More on that in Level 4.', astro: 'Beijing: a conquest dynasty, again, like the Mongols. The question here is how a small group of outsiders kept control of the world\'s biggest country for almost three hundred years.' },
];

export function quests(api) {
  const { say, astro, flag, artifact, objective, marker, portal, play } = api;
  return {
    async liu() {
      if (flag('yyDone')) { await say('liu', 'The rites are prepared. Go and hear Old Zhang at the market. He sings opera, and he has a game.'); return; }
      if (api.progressOf('yinyang')) await say('liu', 'Back to the tiles? The solstice will not wait.');
      else {
        await say('liu', 'You there. The winter solstice comes, and the emperor will pray here at the Temple of Heaven. The floor tiles of yin and yang must be laid in perfect balance, or the rite is ruined.');
        await astro('The {{mandate|Mandate of Heaven}}: an emperor who performed the rites correctly showed Heaven approved of him. The Manchus adopted these Chinese rituals to look like legitimate rulers.');
        await astro('A logic puzzle: fill each square with yin or yang. Equal numbers in every row and column, never three alike in a line, and no two rows or columns the same. You can leave and come back.');
      }
      const r = await play('yinyang');
      if (r.exited) { await say('liu', 'Go, but the solstice is coming.'); return; }
      flag('yyDone', true); marker('liu', null);
      artifact('Jade disc (bi)', 'A flat jade disc with a hole, a symbol of Heaven used in imperial rites for thousands of years.');
      await say('liu', 'Perfect balance. Now go to the market on the main street. Old Zhang the opera singer is running a game.');
      objective('Find Old Zhang at the market on the main street.');
      marker('host', '!');
    },
    async host() {
      if (flag('yyDone') && !flag('quiz1Done')) {
        await say('host', 'Ladies and gentlemen, bannermen and scholars, camel drivers and foreign priests! Tonight\'s opera stars YOU! Welcome to Astro\'s Time Trivia!');
        const r = await play('quiz1');
        if (r.exited) { await say('host', 'You walk out in the middle of my aria? The audience is shocked!'); return; }
        flag('quiz1Done', true); marker('host', null);
        artifact('Opera mask', 'A painted mask from Chinese opera. Red faces meant loyalty and courage; white meant a scheming villain.');
        await say('host', 'Bravo! Now, the Jesuit at the Observatory is in trouble. His instruments are jammed, and the emperor wants a prediction tomorrow. Go east, to the old city wall.');
        objective('Find the Jesuit astronomer at the Observatory (east).');
        marker('verbiest', '!');
        return;
      }
      await say('host', 'Have you heard the story of the Peony Pavilion? A girl dies of love, then comes back to life! Ah, the opera. Better than real life.');
    },
    async verbiest() {
      if (flag('armDone')) { await say('verbiest', 'The instruments are set, and the prediction is correct. The emperor wishes to see you himself, at the Hall of Supreme Harmony.'); return; }
      if (!flag('quiz1Done')) { await say('verbiest', 'I am Father Thomas. My teacher, Father Verbiest, built these instruments. He died two years ago, and the emperor gave him a state funeral. A great honor for a foreigner.'); return; }
      if (api.progressOf('armillary')) await say('verbiest', 'Back to the rings? Good. The sky waits for no one.');
      else {
        await say('verbiest', 'Zhang sent you? Thank God. The rings of our great armillary are geared together, and a careless student has knocked them all out of line. The emperor expects a prediction tomorrow.');
        await astro('The {{jesuit|Jesuits}} hoped that by impressing the emperor with science, they could convert China. The science impressed him. The conversion mostly did not happen.');
        await astro('The same geared rings as the astrolabe in Cairo. Get every pointer under the sighting line. You can leave and come back.');
      }
      const r = await play('armillary');
      if (r.exited) { await say('verbiest', 'Go, but the stars will keep moving without you.'); return; }
      flag('armDone', true); marker('verbiest', null);
      artifact('Jesuit star chart', 'A Chinese star map made with European methods. Chinese and European astronomy met at the Qing court.');
      await say('verbiest', 'Perfect! And see: a messenger from the palace. The emperor wants to meet you, at the Hall of Supreme Harmony. Go through the Meridian Gate, to the north.');
      objective('Go through the Meridian Gate (north) to the Hall of Supreme Harmony and meet the emperor.');
      marker('kangxi', '!');
    },
    async kangxi() {
      if (flag('finalDone')) { await say('kangxi', 'Go. Heaven watches over all who work hard.'); return; }
      if (!flag('armDone')) { await say('bannerman', 'Halt! No one approaches the Son of Heaven without being summoned.'); return; }
      if (!flag('kxTalked')) {
        flag('kxTalked', true);
        await say('kangxi', 'I am the Kangxi Emperor. My grandfather\'s people were horsemen from Manchuria. I have read every Confucian classic, and I can also do geometry. To rule China, a Manchu must be more Chinese than the Chinese.');
        await astro('Clever strategy: the Qing kept the Ming government, the Confucian {{exam|exams}} and Chinese officials, but paired them with Manchus in top jobs ({{dual|dual administration}}) and kept the army in Manchu hands ({{banner|banners}}).');
        await say('kangxi', 'Last year, my envoys and the Russians agreed a border at Nerchinsk. Now Russia stays north of the Amur river, and I can deal with the Mongols in the west.');
        await astro('The {{nerchinsk|Treaty of Nerchinsk}} was China\'s first treaty with a European state, on equal terms. And a hint: the next city is in Russia.');
        await say('kangxi', 'Now show me what you know.');
      }
      const r = await play('final');
      if (r.exited) { await say('kangxi', 'You may withdraw.'); return; }
      flag('finalDone', true); marker('kangxi', null);
      artifact('Imperial yellow silk', 'Only the emperor could wear this bright yellow. Using it without permission was a crime.');
      await astro('Kangxi ruled for 61 years. His grandson Qianlong would double the size of the empire, conquering Xinjiang and Tibet. The portal is south, through the market.');
      objective('Walk south down the main street to the time portal.');
      portal();
    },
    async bannerman() {
      await say('bannerman', 'I am Fulan, of the Bordered Yellow Banner. My grandfather rode through the Great Wall in 1644. We bannermen live in the Inner City, paid by the emperor. The Chinese live in the Outer City.');
      await astro('The {{manchu|Manchus}} kept themselves separate: separate neighborhoods, no marriage with Han Chinese, and their own language. That helped them stay a ruling class.');
    },
    async scholar() {
      await say('scholar', 'I am Gu. I have studied the Four Books for twenty years. This is my third try at the metropolitan exam. If I pass, my family\'s fortune is made. If not... maybe I will teach children.');
      await astro('The {{exam|civil service exams}} were brutally hard: only a tiny fraction passed. By keeping them, the Qing gave ambitious Han Chinese a reason to serve, not rebel.');
      await say('scholar', 'My father refused to shave his head when the Manchus came. He fled to the mountains. I wear the queue. What else can I do?');
      await astro('The {{queue}} order of 1645 was enforced with violence: "Keep your hair and lose your head, or keep your head and lose your hair." Many people were killed resisting it.');
    },
    async golovin() {
      await say('golovin', 'I am Andrei, of the Russian embassy. At Nerchinsk we argued for weeks, with two Jesuits translating everything into Latin. Now we trade furs here in Beijing, and our Tsar is a young man named Peter.');
      await astro('Russia was expanding east across Siberia, hunting furs, until it bumped into the Qing. Peter the Great is waiting for you in Moscow.');
    },
    async batu() {
      await say('batu', 'I bring wool, horses and salt from Mongolia, and I take back tea and silk. The emperor fights the Dzungar Mongols in the west, but we Khalkha Mongols have sworn loyalty to him.');
      await astro('Remember Karakorum? Four centuries later, the Mongols were divided, and the Qing used diplomacy and war to bring them into the empire.');
    },
    async chen() {
      await say('chen', 'Porcelain from Jingdezhen! The best in the world. Ships from Europe come to Canton just to buy it. The Dutch call it "china", as if it were the name of the country!');
      await astro('Chinese porcelain, silk and tea were in huge demand worldwide, and China wanted mostly silver in return. That silver came largely from Spanish America. A global trade, coming in Level 4.');
    },
    async meiling() {
      if (flag('huntDone')) { await say('meiling', 'You found them ALL! I am going to pass the exams one day. They do not let girls take them, but I will find a way.'); return; }
      if (flag('huntStarted')) { await say('meiling', `You have found ${api.inventionsFound()} of 5! Use the radar. More bars means closer!`); return; }
      marker('meiling', null);
      await say('meiling', 'Ni hao! Five clever things are hidden around Beijing. My grandpa says only scholars could find them. Can you?');
      await astro('Radar on. Five Chinese inventions. Show Grandpa.');
      flag('huntStarted', true);
      api.startHunt();
    },
  };
}

export const QUIZ1 = {
  title: 'Beijing Round 1 · The Qing',
  subtitle: 'Live from the market, Beijing, 1690',
  time: 25,
  friend: { name: 'Minister Liu' },
  questions: [
    { q: 'Who founded the Qing dynasty in 1644?', options: [{ t: 'The Manchus, from the north-east', ok: true }, { t: 'The Japanese, invading through Korea' }, { t: 'The Mongols, returning from the steppe' }, { t: 'The Japanese' }], why: 'The {{manchu|Manchus}} conquered China after the Ming collapsed.' },
    { q: 'What was the queue order?', options: [{ t: 'A law forcing Han Chinese men to wear the Manchu braid hairstyle', ok: true }, { t: 'A rule about waiting in line' }, { t: 'A tax on tea, silk and porcelain sold to merchants from foreign countries' }, { t: 'A law banning Christian missionaries from the capital' }], why: 'The {{queue}} was a symbol of submission.' },
    { q: 'Why did the Qing keep the civil service exams?', options: [{ t: 'To win the loyalty of Han Chinese scholars and staff the government', ok: true }, { t: 'To teach the Manchu language to every official in the empire' }, { t: 'To train soldiers and officers for the eight banner armies' }, { t: 'They abolished them and chose officials by birth instead' }], why: 'Continuity helped legitimacy.' },
    { q: 'What was the Mandate of Heaven?', options: [{ t: 'The belief that Heaven gives a just ruler the right to rule', ok: true }, { t: 'A book written by Jesuit priests to explain Christianity in Chinese' }, { t: 'A Manchu army unit that guarded the emperor in the Forbidden City' }, { t: 'A trade agreement between China and its tribute states' }], why: 'The {{mandate|Mandate}} could be lost by bad rulers.' },
    { q: 'Why were Jesuits welcome at the Qing court?', options: [{ t: 'For their skills in astronomy, maths and map-making', ok: true }, { t: 'Because the emperor became Catholic' }, { t: 'They brought an army to help defeat the last Ming rebels' }, { t: 'They sold opium and silver to the court at low prices' }], why: 'Science opened doors; conversion mostly did not follow.' },
    { q: 'What did the Treaty of Nerchinsk (1689) do?', options: [{ t: 'Set the border between the Qing and Russia', ok: true }, { t: 'Ended the Ming dynasty and began Qing rule' }, { t: 'Opened China to British trade' }, { t: 'Gave Taiwan to the Dutch' }], why: 'The {{nerchinsk|treaty}} was negotiated with Jesuit translators.' },
    { q: 'How did the Manchus keep control of the army?', options: [{ t: 'Through the banner system of hereditary Manchu soldiers', ok: true }, { t: 'By hiring Janissaries from the Ottoman Empire' }, { t: 'By hiring Portuguese gunners and a European navy' }, { t: 'They had no army, and paid Mongol allies to fight' }], why: 'The {{banner|banners}} kept military power Manchu.' },
    { q: 'Which BEST describes the Qing as rulers?', options: [{ t: 'A minority conquest dynasty that adopted Chinese institutions while keeping Manchu identity', ok: true }, { t: 'A Han Chinese dynasty that expelled the Mongols and restored older traditions' }, { t: 'A government run by European merchants from the port of Canton' }, { t: 'A Mongol khanate that refused to use any Chinese methods' }], why: 'Compare with the Mongol Yuan, who adapted much less.' },
  ],
};

export const QUIZ_FINAL = {
  title: 'Beijing Grand Final',
  subtitle: 'Live from the Hall of Supreme Harmony',
  time: 30,
  friend: { name: 'Scholar Gu' },
  questions: [
    { q: 'How did the Qing and the Mughals face a similar challenge?', options: [{ t: 'Both were ruling minorities governing a much larger population of different background', ok: true }, { t: 'Both were Christian rulers of mostly Muslim subjects' }, { t: 'Both conquered large parts of eastern Europe by 1700' }, { t: 'Both ruled through merchants, with no standing army at all' }], why: 'Topic 3.2: how empires ruled diverse populations.' },
    { q: 'Which method did BOTH the Qing and Ottomans use to show legitimacy?', options: [{ t: 'Monumental architecture and religious or ritual authority', ok: true }, { t: 'Democratic elections for provincial governors' }, { t: 'Abolishing the land tax to win the support of farmers' }, { t: 'Banning all art that showed the ruler or the court' }], why: 'Temples, palaces, mosques, rites.' },
    { q: 'How was Qing rule different from Mongol (Yuan) rule in China?', options: [{ t: 'The Qing adopted Confucian institutions and exams more fully', ok: true }, { t: 'The Qing were Muslims who replaced Confucian law with sharia' }, { t: 'The Qing never used Chinese officials' }, { t: 'The Mongols kept the exams and the Qing abolished them' }], why: 'Comparison across time: two conquest dynasties.' },
    { q: 'Which empire was expanding toward the Qing from the north in the 1600s?', options: [{ t: 'Russia', ok: true }, { t: 'The Safavid Empire' }, { t: 'The Mughal Empire' }, { t: 'Spain' }], why: 'Russian fur traders crossed Siberia to the Pacific.' },
    { q: 'What was dual administration?', options: [{ t: 'Pairing Manchu and Han officials in top government posts', ok: true }, { t: 'Having two emperors at once' }, { t: 'Two capital cities, one for summer and one for winter' }, { t: 'Two official religions, Buddhism and Confucianism' }], why: '{{dual|Dual administration}} balanced trust and expertise.' },
    { q: 'China\'s exports of silk, porcelain and tea were paid for mostly with...', options: [{ t: 'Silver, much of it from Spanish America', ok: true }, { t: 'Opium grown in British India' }, { t: 'Paper money from Europe' }, { t: 'Gold carried from the Mali Empire' }], why: 'A preview of Level 4: the global silver trade.' },
    { q: 'How did the Qing treat the Han Chinese elite?', options: [{ t: 'They demanded submission (the queue) but offered careers through the exams', ok: true }, { t: 'They killed them all and replaced them with Manchu nobles from the north-east' }, { t: 'They gave them all power' }, { t: 'They sent them to Manchuria' }], why: 'Force and reward together.' },
    { q: 'Which is an example of a gunpowder-era land empire expanding in Asia?', options: [{ t: 'The Qing conquest of Taiwan and, later, Xinjiang and Tibet', ok: true }, { t: 'The Inca conquest of Peru' }, { t: 'The Viking settlement of Iceland' }, { t: 'The founding of Venice as a trading republic on the sea' }], why: 'The Qing nearly doubled China\'s territory by 1760.' },
    { source: { h: 'Source: A Qing order on the queue, 1645 (paraphrased)', text: '"Within ten days of this order, all men in the capital and the provinces must shave their heads. Those who keep their hair in the Ming style will be treated as rebels and executed."' }, q: 'The order shows that the Qing...', options: [{ t: 'Used force to make Han Chinese show loyalty to Manchu rule', ok: true }, { t: 'Respected Ming customs completely' }, { t: 'Wanted to look like the Ming, to win the people\'s support' }, { t: 'Banned all hair, so that soldiers could be told from farmers' }], why: 'A visible sign of submission, enforced by violence.' },
    { source: { h: 'Same source', text: '"...will be treated as rebels and executed."' }, q: 'Why was hairstyle such a powerful political symbol?', options: [{ t: 'Everyone could see at once who had submitted and who had not', ok: true }, { t: 'Braids were cheaper to keep clean than the old Ming hairstyle' }, { t: 'It was a health rule to stop the spread of disease in the army' }, { t: 'The Jesuits requested it' }], why: 'Contextualization: symbols of loyalty in conquest states.' },
  ],
};

export function journal(state) {
  const f = state.flags;
  return [
    { done: f.yyDone, started: true, name: 'Big puzzle: Yin and Yang', hint: 'Minister Liu, at the Temple of Heaven.', game: 'yinyang' },
    { done: f.quiz1Done, started: f.yyDone, name: 'Game show: Beijing Round 1', hint: f.yyDone ? 'Old Zhang, at the market.' : 'Locked.', game: 'quiz1' },
    { done: f.armDone, started: f.quiz1Done, name: 'Big puzzle: Verbiest\'s Armillary', hint: f.quiz1Done ? 'The Jesuit astronomer, at the Observatory (east).' : 'Locked.', game: 'armillary' },
    { done: f.finalDone, started: f.armDone, name: 'Game show: Beijing Grand Final', hint: f.armDone ? 'The Kangxi Emperor, at the Hall of Supreme Harmony.' : 'Locked.', game: 'final' },
  ];
}
export const RESULTS = [['yinyang', 'Yin and Yang'], ['quiz1', 'Time Trivia Round 1'], ['armillary', 'Verbiest\'s Armillary'], ['final', 'Grand Final']];
export const LEARNED = 'The {{manchu|Manchus}} founded the {{qing|Qing dynasty}} in 1644 and ruled a huge {{han|Han Chinese}} majority. They used force (the {{queue}} order, the {{banner|banner}} armies) and continuity: Confucian {{exam|exams}}, Chinese rituals of the {{mandate|Mandate of Heaven}}, and {{dual|dual administration}}. The {{kangxi|Kangxi Emperor}} expanded the empire, welcomed {{jesuit|Jesuit}} scientists, and set the border with Russia at {{nerchinsk|Nerchinsk}}.';

export const INVENTIONS = [
  { id: 'porcelain', name: 'Porcelain', ic: '🏺', pos: [-24.4, -2], text: 'True porcelain needs kaolin clay fired at about 1,300°C. China made it for a thousand years before Europeans worked out how, in 1708.' },
  { id: 'abacus', name: 'The abacus', ic: '🧮', pos: [24.4, 22], text: 'Merchants and clerks could add, subtract, multiply and divide with sliding beads faster than with pen and paper.' },
  { id: 'variolation', name: 'Smallpox inoculation', ic: '💉', pos: [-24.4, 24], text: 'Chinese doctors blew dried smallpox scabs into the nose to give a mild case and lifelong protection. Kangxi, who survived smallpox, had his family and troops inoculated.' },
  { id: 'canal', name: 'The Grand Canal', ic: '⛵', pos: [24.4, -16], text: 'A 1,700 km canal linking the rice-growing south to Beijing. Kangxi inspected its dikes and locks on his southern tours.' },
  { id: 'printing', name: 'Woodblock printing', ic: '📚', pos: [-10, -3.4], text: 'Whole pages were carved into wooden blocks. The Qing printed huge encyclopedias and dictionaries this way.' },
];
export const HUNT_HINT = 'Little Meiling, near the south end of the main street.';
export const HUNT_DONE = { artifact: ['Treasures of the Qing', 'Porcelain, an abacus, inoculation, a canal and printing. Old Chinese genius, still at work.'], kid: 'meiling', bubble: 'All five! Little Meiling will want to hear about this. Go and tell her.' };
