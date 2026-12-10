// Level 1 · City 1: Hangzhou (Lin'an), Southern Song China, c. 1200 CE
// AP World History: Modern, Topic 1.1 Developments in East Asia
// Structure: opening cinematic → 2 big puzzles + 2 game-show quizzes, plus the inventions hunt.
import { buildWorld as buildHangzhou } from '../world.js';
import { canalNetwork } from '../puzzles.js';
import { quizShow } from '../quizshow.js';

export const buildWorld = buildHangzhou;
export const MUSIC = { intro: 'audio/music/hangzhou-intro.mp3', walk: 'audio/music/hangzhou-walk.mp3' };
export const VOICES = { wei: 250, boatman: 150, liu: 380, official: 165, jaya: 340, bo: 230, lu: 205, farmer: 190, monk: 200, kid: 430, s_lin: 260, s_zhao: 175, s_chen: 240, s_fang: 290, s_gu: 220 };
export const LOWER = ['huizi', 'bureaucracy', 'porcelain', 'patriarchy', 'meritocracy', 'commerce', 'paper', 'filial', 'proto', 'exam', 'confucianism', 'buddhism'];
export const NEXT = { id: 'baghdad', name: 'Baghdad' };
export const START_HINT = 'See the <b>!</b> over someone\'s head? That means a mission. Scholar Wei is north, across the canal bridge.';
export const GAMES = { canal: p => canalNetwork(p), quiz1: () => quizShow(QUIZ1), final: () => quizShow(QUIZ_FINAL) };
export const GAME_NAMES = { canal: 'Grand Canal network', quiz1: 'Time Trivia: Round 1', final: 'Time Trivia: Grand Final', mystery: 'Exam Hall mystery' };

export const WARDROBE = [
  { id: 'scholar', name: 'Scholar family', note: 'Long silk robes. Boys wear the scholar\'s cap; girls of scholar families pin their hair up.', boy: { shirt: 0x3d5a80, pants: 0x2a3a50, robe: true, belt: 0x1b1b1b, hat: 'scholar', hatColor: 0x1b1b1b }, girl: { shirt: 0xc77d9a, pants: 0x7a3a5a, robe: true, belt: 0xf5f0e0, hat: 'none', hair: 'bun' } },
  { id: 'merchant', name: 'Merchant', note: 'Practical robes for a busy trader on the Grand Canal.', boy: { shirt: 0x8a5a2b, pants: 0x4a3020, robe: true, belt: 0x1b1b1b, hat: 'cap', hatColor: 0x1b1b1b }, girl: { shirt: 0x3a8a6a, pants: 0x2a4a3a, robe: true, belt: 0xc8973a, hat: 'none', hair: 'bun' } },
  { id: 'farmer', name: 'Rice farmer', note: 'Hemp clothes and a straw hat. Most people in Song China were farmers.', boy: { shirt: 0xc9b98a, pants: 0x6b5a3a, belt: 0x5a3a1a, hat: 'conical', hatColor: 0xc9a35a }, girl: { shirt: 0x9ab0a0, pants: 0x5a6a5a, belt: 0x5a3a1a, hat: 'conical', hatColor: 0xc9a35a } },
];

export const LEVEL = {
  id: 'L1-hangzhou',
  title: 'Level 1 · The Global Tapestry',
  place: 'Hangzhou, Song China · c. 1200 CE',
  currency: { name: 'huizi', label: 'Huizi', glyph: '貨', note: 'Song paper money' },
  start: { x: 0, z: 18 },
  artifactsTotal: 5,
  cityName: 'Hangzhou',
};

export const GLOSSARY = {
  'song': { term: 'Song dynasty', def: 'The dynasty that ruled China from 960 to 1279. After 1127 it ruled only the south, with Hangzhou as its capital.', vi: 'nhà Tống' },
  'exam': { term: 'Civil service exam', def: 'A test on the Confucian classics used to choose government officials based on learning, not just family background.', vi: 'khoa cử' },
  'bureaucracy': { term: 'Bureaucracy', def: 'A government run by trained officials, organized into departments and ranks.', vi: 'bộ máy quan liêu' },
  'confucianism': { term: 'Confucianism', def: 'The teachings of Confucius: order comes from proper relationships, respect for elders, and good behavior.', vi: 'Nho giáo' },
  'neo': { term: 'Neo-Confucianism', def: 'A Song-era revival of Confucianism that borrowed ideas from Buddhism and Daoism. It stressed filial piety and social hierarchy.', vi: 'Tân Nho giáo' },
  'filial': { term: 'Filial piety', def: 'The Confucian duty of children to respect and obey their parents and ancestors.', vi: 'chữ hiếu' },
  'champa': { term: 'Champa rice', def: 'A fast-ripening, drought-resistant rice from the kingdom of Champa (central Vietnam today). It allowed two harvests a year and fed a growing population.', vi: 'lúa Chiêm' },
  'canal': { term: 'Grand Canal', def: 'A huge waterway linking northern and southern China, used to move rice, goods, and taxes.', vi: 'Đại Vận Hà' },
  'paper': { term: 'Paper money', def: 'Printed money backed by the government. The Song used notes like the huizi because strings of copper coins were heavy.', vi: 'tiền giấy' },
  'huizi': { term: 'Huizi', def: 'A type of Southern Song paper money, first issued around 1160.', vi: 'tiền giấy hội tử (thời Tống)' },
  'porcelain': { term: 'Porcelain', def: 'Fine, hard ceramic. Song kilns produced it in huge amounts for markets at home and across Asia.', vi: 'đồ sứ' },
  'proto': { term: 'Proto-industrialization', def: 'Large-scale production of goods by workers in shops and homes before factories and machines.', vi: 'tiền công nghiệp hóa' },
  'commerce': { term: 'Commercialization', def: 'The growth of buying, selling, and markets in an economy.', vi: 'thương mại hóa' },
  'patriarchy': { term: 'Patriarchy', def: 'A social system in which men hold most of the power in the family and society.', vi: 'chế độ phụ hệ' },
  'buddhism': { term: 'Buddhism', def: 'A religion that began in India and spread to China. Chan (Zen) Buddhism was popular in Song China.', vi: 'Phật giáo' },
  'dai-viet': { term: 'Đại Việt', def: 'The Vietnamese kingdom in this era. It borrowed Chinese ideas like the civil service exam but stayed politically independent.', vi: 'Đại Việt' },
  'meritocracy': { term: 'Meritocracy', def: 'A system where people gain positions because of their ability or achievement.', vi: 'chế độ trọng dụng nhân tài' },
};

// Character looks (blocky figures). showIf: only appears once that flag is set.
export const CAST = {
  wei: { name: 'Scholar Wei', title: 'Nervous exam candidate', look: { shirt: 0x6a3a8a, pants: 0x3a2a4a, hat: 'scholar', hatColor: 0x1b1b1b, face: 'worried', robe: true, belt: 0xc8973a }, pos: [1.6, -9.6], face: Math.PI, marker: '!' },
  boatman: { name: 'Old Gao', title: 'Canal boatman', look: { shirt: 0x5d6d7e, pants: 0x2c3e50, hat: 'conical', hatColor: 0xb08a52, face: 'beard' }, pos: [-13.5, -1.2], face: 0, marker: null },
  liu: { name: 'Madam Liu', title: 'Teahouse owner', look: { shirt: 0x2e86c1, pants: 0x1f3a5a, hat: 'bun', hatColor: 0x1b1b1b, face: 'smile', robe: true, belt: 0xf1c40f }, pos: [-9, 7.2], face: 0, marker: null },
  official: { name: 'Examiner Zhang', title: 'Chief examiner', look: { shirt: 0xa8281c, pants: 0x3a1a1a, hat: 'futou', hatColor: 0x111111, face: 'stern', robe: true, belt: 0xc8973a }, pos: [-1.8, -17], face: 0, marker: null },
  jaya: { name: 'Jaya', title: 'Cham rice merchant', look: { shirt: 0xc0392b, pants: 0x7a4a22, hat: 'turban', hatColor: 0xf1c40f, face: 'grin', belt: 0x1b1b1b }, pos: [9.4, -0.3], face: 0, marker: null },
  bo: { name: 'Merchant Bo', title: 'Porcelain dealer', look: { shirt: 0x2f7a4a, pants: 0x333a44, hat: 'conical', hatColor: 0xd9b26a, face: 'grin' }, pos: [8, 7.2], face: 0, marker: null },
  lu: { name: 'Treasurer Lu', title: 'Keeper of the mint', look: { shirt: 0x1f6f5a, pants: 0x1a3a30, hat: 'futou', hatColor: 0x111111, face: 'worried', robe: true, belt: 0xc8973a }, pos: [9, -13], face: -Math.PI / 2, marker: null },
  farmer: { name: 'Farmer Chen', title: 'Rice farmer', look: { shirt: 0x8a6a3a, pants: 0x5a4a2a, hat: 'conical', hatColor: 0xd9b26a, face: 'smile' }, pos: [11.5, 17], face: Math.PI / 2, marker: null, wander: 3 },
  monk: { name: 'Brother Huiming', title: 'Buddhist monk', look: { shirt: 0xe67e22, pants: 0xb35a12, hat: 'none', face: 'smile', robe: true }, pos: [-9, -17.6], face: 0, marker: null },
  kid: { name: 'Little Mei', title: 'Curious kid', look: { shirt: 0xf39c12, pants: 0x784212, hat: 'bun', hatColor: 0x1b1b1b, face: 'grin' }, pos: [3, 12], face: 0, marker: '?' },
  // Exam Hall mystery suspects (appear when the case opens), lined up in the courtyard
  s_lin: { name: 'Candidate Lin', title: 'Exam candidate', look: { shirt: 0x8e44ad, pants: 0x3a2a4a, hat: 'scholar', hatColor: 0x1b1b1b, face: 'smile', robe: true }, pos: [-4.4, -14.6], face: 0, showIf: 'mysteryStarted' },
  s_zhao: { name: 'Candidate Zhao', title: 'Exam candidate', look: { shirt: 0xc0392b, pants: 0x3a1a1a, hat: 'scholar', hatColor: 0x1b1b1b, face: 'stern', robe: true, belt: 0xf1c40f }, pos: [-2.2, -14.6], face: 0, showIf: 'mysteryStarted' },
  s_chen: { name: 'Candidate Chen', title: 'Exam candidate', look: { shirt: 0x7a6a4a, pants: 0x4a3a2a, hat: 'scholar', hatColor: 0x1b1b1b, face: 'worried', robe: true }, pos: [0, -14.6], face: 0, showIf: 'mysteryStarted' },
  s_fang: { name: 'Candidate Fang', title: 'Exam candidate', look: { shirt: 0x16a2b8, pants: 0x1f3a5a, hat: 'scholar', hatColor: 0x1b1b1b, face: 'grin', robe: true }, pos: [2.2, -14.6], face: 0, showIf: 'mysteryStarted' },
  s_gu: { name: 'Candidate Gu', title: 'Exam candidate', look: { shirt: 0x2f8a4a, pants: 0x27500a, hat: 'scholar', hatColor: 0x1b1b1b, face: 'smile', robe: true }, pos: [4.4, -14.6], face: 0, showIf: 'mysteryStarted' },
};

export const OBJECTIVE_START = 'Find the nervous scholar near the Examination Hall (north, across the canal).';

// Opening film: still images of real historical artworks (Ken Burns style) with recorded narration.
// Images are hotlinked from Wikimedia Commons (public domain unless noted). Audio: audio/l1/cine*.mp3
export const CINEMATIC = [
  { type: 'image', audio: 'audio/l1/cine1.mp3', dur: 10.8, text: 'Hangzhou, around 1200 CE. The capital of the Song dynasty, and perhaps the largest city on Earth, home to around a million people.',
    imgs: [{ file: 'Scenic_Attractions_of_West_Lake_西湖清趣圖_(11).jpg', kb: 'panRight', credit: 'Scenic Attractions of West Lake (detail), Southern Song dynasty. Freer Gallery of Art. Public domain.' }] },
  { type: 'image', audio: 'audio/l1/cine2.mp3', dur: 12.6, text: 'But Hangzhou was not always the capital. That was Kaifeng, in the north, shown here in one of China\'s most famous paintings. In 1127, Jurchen invaders captured it.',
    imgs: [{ file: 'Along_the_River_During_the_Qingming_Festival_(detail_of_original).jpg', kb: 'panLeft', credit: 'Zhang Zeduan, Along the River During the Qingming Festival (detail), early 1100s. Palace Museum, Beijing. Public domain.' }] },
  { type: 'image', audio: 'audio/l1/cine3.mp3', dur: 8.2, text: 'The Song fled south and rebuilt their empire, with Hangzhou as the new capital. Historians call this the Southern Song.',
    imgs: [{ file: 'China_-_Southern_Song_Dynasty-en.svg', kb: 'zoomIn', contain: true, bg: '#e8e4d8', credit: 'Map: China during the Southern Song dynasty. User:Mozzan, Wikimedia Commons, CC BY-SA 3.0.' }] },
  { type: 'image', audio: 'audio/l1/cine4.mp3', dur: 9.6, text: 'The empire was run by scholar-officials. They earned their jobs by passing the civil service exam, after years of studying the Confucian classics.',
    imgs: [{ file: 'Civilserviceexam1.jpg', kb: 'zoomIn', credit: 'Candidates read the posted exam results. Attributed to Qiu Ying, Ming dynasty (painted later, c. 1540). Public domain.' }] },
  { type: 'image', audio: 'audio/l1/cine5.mp3', dur: 10.7, text: 'Fast-ripening Champa rice fed the crowds. Barges and ships carried trade, workshops turned out silk and porcelain, and people paid with paper money.',
    imgs: [
      { file: 'Chinese_cargo_ships,_Song_Dynasty.jpg', kb: 'zoomIn', credit: 'Guo Zhongshu, Traveling on the River in Clearing Snow (detail), 10th century. Public domain.' },
      { file: 'Song_Longquan_Ware_Celadon_Jar.jpg', kb: 'zoomOut', contain: true, credit: 'Longquan celadon jar, Song dynasty. Photo: Gary Lee Todd, CC0.' },
      { file: 'Hue-tzu_(Song_Dynasty_government_issue),_1023_-_John_E._Sandrock.jpg', kb: 'zoomIn', contain: true, bg: '#2a2016', credit: 'An early Song government banknote (illustration). Public domain.' },
    ] },
  { type: 'game', audio: 'audio/l1/cine6.mp3', dur: 3.9, text: 'Now it is your turn to walk its streets. Welcome to Hangzhou.',
    from: [0, 26, 36], to: [0, 9, 29], look: [0, 1, 18], lookTo: [0, 1, 18] },
];

export const INTRO = [
  { title: 'Welcome to Hangzhou', body: '<b>Move:</b> WASD or arrow keys, or tap the ground.<br><b>Talk:</b> walk up to someone and press E, or tap the Talk button.<br><b>!</b> means a mission. <b>?</b> means something optional.<br>Tap any <span class="term" data-k="song">underlined word</span> for a definition and the Vietnamese.', astro: 'Here we earn huizi, Song paper money. Two big puzzles and two rounds of my game show should do it. Try to keep up.' },
];

// ---------- Exam Hall mystery ----------
// Solution: Chen-Cell1-Hangzhou, Lin-Cell2-Suzhou, Gu-Cell3-Fuzhou, Zhao-Cell4-Kaifeng family (CULPRIT), Fang-Cell5-Quanzhou
export const MYSTERY = {
  culprit: 's_zhao',
  suspects: [
    { id: 's_lin', name: 'Lin' }, { id: 's_zhao', name: 'Zhao' }, { id: 's_chen', name: 'Chen' }, { id: 's_fang', name: 'Fang' }, { id: 's_gu', name: 'Gu' },
  ],
  clues: [
    { id: 'paper', name: 'Marked exam paper', ic: '📜', pos: [3.6, -18.1], text: 'A paper with a tiny ink mark in the corner, the secret signal for the bribed examiner. The clerk\'s label says it came from <b>Cell 4</b>.' },
    { id: 'letter', name: 'Letter in the bribe envelope', ic: '✉️', pos: [-5.8, -10.6], text: '"Look kindly on the paper with the mark. The writer\'s grandfather served the emperor in the <b>old northern capital</b>, before the Jurchen took it in 1127. Your silver is inside."' },
  ],
};

export function quests(api) {
  const { say, astro, flag, artifact, objective, marker, portal, play, note } = api;

  const suspect = (id, text, comment) => async () => {
    if (!flag('mysteryStarted') || flag('mysteryDone')) { await say(id, 'I just want to know my results. Is that too much to ask?'); return; }
    await say(id, text);
    note(id, text.replace(/<[^>]+>/g, ''));
    if (comment) await astro(comment);
  };

  return {
    async wei() {
      if (flag('finalDone')) { await say('wei', 'Results day is next week. Whatever happens, I understand WHY the exam matters now. Thank you, traveller.'); return; }
      if (flag('mysteryDone')) {
        await say('wei', 'You caught the cheat! Now the exam is fair, and I might actually have a chance.');
        await say('wei', 'Oh! Astro\'s game show crew has set up on the Exam Hall steps for the <b>Grand Final</b>. Win it and Astro says the portal will be fully charged!');
        const r = await play('final');
        if (r.exited) { await say('wei', 'Not ready yet? Fair enough. The Grand Final will wait for you.'); return; }
        flag('finalDone', true); marker('wei', null);
        artifact('Examination brush', 'A scholar\'s writing brush, worn down by fifteen years of study.');
        await astro('That is enough huizi. The portal is open at the south end of the main street. Next stop: Baghdad, heart of the Islamic world.');
        objective('Walk into the time portal at the south end of the main street.');
        portal();
        return;
      }
      if (flag('weiFed')) { await say('wei', flag('quiz1Done') ? 'Examiner Zhang looked furious just now. Something about a bribe? Go and see him!' : 'Go! Astro\'s game show is filming at Madam Liu\'s teahouse. Win me some snacks!'); return; }
      if (flag('canalDone')) {
        await say('wei', 'The rice! You got the barge through the locks? *munch munch* I can think again!');
        await say('wei', 'You know, you are clever for a stranger. Astro says his game show, <b>Astro\'s Time Trivia</b>, is filming at Madam Liu\'s teahouse tonight. Prize money in huizi!');
        await astro('It is true. I am a star in several centuries.');
        flag('weiFed', true); marker('wei', null); marker('liu', '!');
        objective('Go to Madam Liu\'s teahouse (west of the main street) for Astro\'s Time Trivia.');
        return;
      }
      if (flag('weiStarted')) { await say('wei', 'Old Gao is by the west bridge. Please hurry, my stomach is louder than a Jurchen army.'); return; }
      flag('weiStarted', true);
      await say('wei', 'A stranger! With... a talking astrolabe? Never mind. The {{exam|civil service exam}} is in three days, and I cannot think because I am STARVING.');
      await say('wei', 'I have studied the Confucian classics for <b>fifteen years</b>. If I pass, I become an official. Me! A farmer\'s son! The {{song|Song}} chooses officials by talent, not by birth.');
      await astro('Mostly by talent. Rich families could pay for more years of study. And only men could sit the exam. But compared to most of the world in 1200, it was a remarkable {{meritocracy}}.');
      await say('wei', 'My family sent me a barge of {{champa|Champa rice}} down the {{canal|Grand Canal}}, but it is stuck below the canal locks. It is the dry season and the lock keepers are useless.');
      await say('wei', 'Old Gao the boatman is by the west bridge. He knows the locks, but his eyes are bad. Please, help him get my rice up here!');
      objective('Find Old Gao by the west bridge and work the canal locks.');
      marker('wei', null); marker('boatman', '!');
    },

    async boatman() {
      if (flag('weiStarted') && !flag('canalDone')) {
        if (api.progressOf('canal')) { await say('boatman', 'Back for more? Right, we carry on from where you stopped.'); }
        else {
        await say('boatman', 'The scholar\'s rice? Aye. These old eyes cannot tell a gate from a goat any more. You work the gates and the water, I will shout encouragement.');
        await astro('A lock is a box of water with a gate at each end. Make the water level match before you open a gate. Five stages, and it gets harder. Water is scarce, so do not waste it. You can leave and come back at any time.');
        }
        const r = await play('canal');
        if (r.exited) { await say('boatman', 'Take a breather. The barge is not going anywhere. Come back when you are ready and we will carry on from the stage you reached.'); return; }
        await say('boatman', 'Hah! Smooth as silk. Every barge through, and barely a drop wasted. Take the rice to your hungry scholar.');
        artifact('Lock keeper\'s key', 'An iron key to the sluice gates of the Grand Canal. Pound locks were a Song invention.');
        flag('canalDone', true); marker('boatman', null); marker('wei', '!');
        objective('Take the rice to Scholar Wei near the Examination Hall.');
        return;
      }
      await say('boatman', 'The {{canal|Grand Canal}}! Built long ago by the Sui emperors to link the rice lands of the south with the north. Grain, silk, and tax rice all float along it. And me. Mostly me.');
    },

    async liu() {
      if (flag('weiFed') && !flag('quiz1Done')) {
        await say('liu', 'Welcome to the Jade Spring Teahouse, now a TV studio, apparently. Whatever a "TV" is. The audience is seated. You are on!');
        const r = await play('quiz1');
        if (r.exited) { await say('liu', 'No rush. The studio audience will wait. They have tea.'); return; }
        flag('quiz1Done', true); marker('liu', null); marker('official', '!');
        artifact('Golden huizi note', 'A commemorative banknote from Astro\'s Time Trivia. Not legal tender. Astro insists it is "priceless".');
        await say('liu', 'Wonderful show! Oh, but did you see Examiner Zhang storm past? He was shouting something about a <b>bribe</b> at the Examination Hall.');
        objective('Go to the Examination Hall. Examiner Zhang needs help.');
        return;
      }
      await say('liu', 'In Hangzhou we pay with {{huizi}}, paper notes printed by the government. My customers used to bring strings of copper coins so heavy they needed a servant to carry them!');
    },

    async official() {
      if (flag('mysteryDone')) { await say('official', 'The cheat is caught and the exam is fair again. The emperor\'s bureaucracy thanks you. Formally. In triplicate.'); return; }
      if (flag('mysteryStarted')) {
        await say('official', 'Have you worked out who it is? Use your <b>Casebook</b>. When you are sure, make your accusation. Choose carefully, a false accusation is a serious matter.');
        await api.casebook();
        return;
      }
      if (!flag('quiz1Done')) { await say('official', 'Silence! I am Chief Examiner Zhang. The exam begins in three days and I have four thousand forms to stamp. Go away.'); return; }
      await say('official', 'You! The game show winner. I need a clever mind. One of my assistant examiners was <b>bribed</b>. A candidate paid silver to have his exam paper marked as a pass!');
      await say('official', 'If officials can buy their way in, the whole system collapses. The emperor relies on the exam to find honest, able men who owe their posts to him, not to their families\' wealth.');
      await say('official', 'I have gathered the five candidates who sat in Cells 1 to 5 in the courtyard: <b>Lin, Zhao, Chen, Fang and Gu</b>. Interview each one. Search the Examination Hall for evidence.');
      await astro('Your Casebook has a logic grid. Use it to work out who sat in which cell and where each candidate comes from. Some clues only make sense if you know your history. Hint hint.');
      flag('mysteryStarted', true); marker('official', '!');
      api.startMystery();
      objective('Solve the bribery: interview the 5 candidates in the courtyard, find 2 clues in the Exam Hall, then open your Casebook and accuse.');
    },

    s_lin: suspect('s_lin', 'I am from <b>Suzhou</b>, the silk city. I did not see anything suspicious. I sat right <b>next to the candidate from Hangzhou</b>, and he snored the entire time.'),
    s_zhao: suspect('s_zhao', 'A bribe? Ridiculous. In the Song, the <b>top posts go to noble families</b> like mine anyway. My grandfather served at court. And no, I do not remember which cell I was in.', 'Hmm. Write that down. Is that really how the Song chose its officials?'),
    s_chen: suspect('s_chen', 'I was in <b>Cell 1</b>, right by the gate, freezing all night. The fellow from the big <b>port city sat in the very last cell</b>, Cell 5.'),
    s_fang: suspect('s_fang', 'I am from <b>Quanzhou</b>, the great port! Ships from India, Arabia and even Africa dock there. I studied with a merchant\'s money, but honestly.', 'Quanzhou was one of the busiest ports in the world, full of foreign merchants. Remember that for Unit 2.'),
    s_gu: suspect('s_gu', 'I sat in the <b>middle cell</b>. My family farms {{champa|Champa rice}} near <b>Fuzhou</b>. Two harvests a year paid for my books.'),

    async jaya() {
      await say('jaya', 'Greetings! I am Jaya, from the kingdom of Champa, down the coast. You know it as part of Vietnam in your time? Our rice changed China!');
      await astro('{{champa|Champa rice}} ripened fast and survived drought, so farmers could get two harvests a year. More food meant China\'s population roughly doubled during the Song.');
    },
    async bo() {
      await say('bo', 'Celadon! Green as jade! My kilns have hundreds of workers, each doing one job: shaping, glazing, firing. We make thousands of pieces for ships going to India and Africa.');
      await astro('Huge workshops with specialized workers but no machines. Historians call it {{proto|proto-industrialization}}.');
    },
    async lu() {
      await say('lu', 'I am Treasurer Lu. The war with the Jin in the north costs a fortune, so we pay them tribute for peace and print more huizi. Prices keep going up. I cannot think why.');
      await astro('Print too much {{paper|paper money}} and each note buys less. That is inflation. The Song learned that the hard way.');
    },
    async farmer() {
      await say('farmer', 'Two harvests a year with Champa rice! My grandfather only got one. Now I sell the extra in the city and my youngest son studies for the exam.');
      await astro('Extra food means surplus. Surplus feeds cities, workshops and armies. Almost every empire in this course starts with food.');
    },
    async monk() {
      await say('monk', 'Peace, traveller. {{buddhism|Buddhism}} came to China from India long ago, along the trade routes. Now scholars quietly borrow our ideas for their Confucian books.');
      await astro('He means {{neo|Neo-Confucianism}}. And Chan Buddhism, famous for meditation, spread to Japan, where it is called Zen.');
    },
    async kid() {
      if (flag('huntDone')) { await say('kid', 'You found ALL of them! When I grow up I am going to invent something too. Maybe a talking astrolabe.'); await astro('Absolutely not.'); return; }
      if (flag('huntStarted')) { await say('kid', `You have found ${api.inventionsFound()} of 5 inventions! Use Astro's radar. More bars means closer!`); return; }
      await say('kid', 'Is that a talking astrolabe? Can it find things? My big brother hid five AMAZING Song inventions around the city. Bet you cannot find them all!');
      await astro('Challenge accepted. Watch the radar at the top of the screen. The more bars, the closer you are.');
      flag('huntStarted', true);
      api.startHunt();
    },
  };
}

// ---------- Game show question sets ----------
export const QUIZ1 = {
  title: 'Round 1 · The Song Dynasty',
  subtitle: 'Live from the Jade Spring Teahouse, Hangzhou',
  time: 25,
  friend: { name: 'Scholar Wei' },
  questions: [
    { q: 'How did the Song choose most of its government officials?', options: [{ t: 'Through the civil service exam on the Confucian classics', ok: true }, { t: 'By inheritance within noble families' }, { t: 'By election among the wealthy landowners of each province' }, { t: 'By promoting the generals who had won the most battles in war' }], why: 'The {{exam|civil service exam}} built a {{bureaucracy}} of scholar-officials loyal to the emperor.' },
    { q: 'What made {{neo|Neo-Confucianism}} "new"?', options: [{ t: 'It blended Confucian ethics with Buddhist and Daoist ideas', ok: true }, { t: 'It rejected the teachings of Confucius and replaced them with Legalism' }, { t: 'It was a foreign religion brought to China by Muslim sea merchants' }, { t: 'It allowed women to take the civil service exam for the first time' }], why: 'Thinkers like Zhu Xi borrowed Buddhist and Daoist ideas about the universe, but kept Confucian duties at the center.' },
    { q: 'Which of these is NOT one of Confucianism\'s Five Relationships?', options: [{ t: 'Merchant and customer', ok: true }, { t: 'Ruler and subject' }, { t: 'Father and son' }, { t: 'Elder brother and younger brother' }], why: 'The five are ruler-subject, father-son, husband-wife, elder-younger brother, and friend-friend. Merchants ranked LOW in Confucian thinking.' },
    { q: 'How did Neo-Confucianism affect women in Song China?', options: [{ t: 'It reinforced patriarchy and women\'s inferior status', ok: true }, { t: 'It gave women equal rights to men' }, { t: 'It let educated women become government officials for the first time' }, { t: 'It had no effect on family life' }], why: 'The husband-wife relationship put wives below husbands. Practices like footbinding also spread among elite families in this era.' },
    { q: 'Why did {{champa|Champa rice}} matter so much?', options: [{ t: 'It ripened fast and survived drought, allowing two harvests and population growth', ok: true }, { t: 'It was a luxury food for the emperor only' }, { t: 'It could grow in the cold and snowy north of China, where no other grain crop survived' }, { t: 'It replaced paper money as the main way that farmers paid taxes to the Song government' }], why: 'More food meant more people, bigger cities, and more workers for trade and industry.' },
    { q: 'What was the main purpose of the {{canal|Grand Canal}}?', options: [{ t: 'To move rice, goods and taxes between southern and northern China', ok: true }, { t: 'To defend the northern border of China from attacks by the Mongols' }, { t: 'To carry fresh water to the dry farms and towns of the Gobi Desert' }, { t: 'To link China and India so that Buddhist pilgrims could travel safely' }], why: 'Cheap water transport tied the empire\'s economy together.' },
    { q: 'Why did {{paper|paper money}} spread in Song China?', options: [{ t: 'Trade boomed, and strings of copper coins were too heavy for big deals', ok: true }, { t: 'China had run out of copper, silver and every other metal used for coins' }, { t: 'The Mongols forced the Song to use it' }, { t: 'Merchants were banned from using coins' }], why: 'Paper notes like the {{huizi}} were light and easy to carry as {{commerce|commerce}} grew.' },
    { q: 'Song kilns had hundreds of workers each doing one job, but no machines. This is an example of...', options: [{ t: 'Proto-industrialization', ok: true }, { t: 'The Industrial Revolution' }, { t: 'Feudalism' }, { t: 'Mercantilism' }], why: '{{proto|Proto-industrialization}} means large-scale production before factories and machines. The Industrial Revolution is Unit 5.' },
  ],
};

export const QUIZ_FINAL = {
  title: 'Grand Final · Hangzhou',
  subtitle: 'Live from the steps of the Examination Hall',
  time: 30,
  friend: { name: 'Scholar Wei' },
  questions: [
    { q: 'Why was the Song capital in Hangzhou in 1200, not in the north?', options: [{ t: 'The Jurchen (Jin) had conquered northern China in 1127', ok: true }, { t: 'The Mongols had already captured Beijing and all of northern China' }, { t: 'Floods destroyed the northern capital' }, { t: 'The emperor preferred the warmer weather and scenery of the south' }], why: 'The Song lost the north and its capital, Kaifeng, to the Jurchen. The "Southern Song" ruled from Hangzhou.' },
    { q: 'The Southern Song paid tribute to the Jin. What does this suggest?', options: [{ t: 'The Song was rich but militarily weaker, and bought peace', ok: true }, { t: 'The Jin were a colony of the Song and sent tribute back in return' }, { t: 'The Song had conquered the Jin' }, { t: 'Tribute was a type of tax on Song farmers' }], why: 'Wealthy but militarily weaker, the Song often paid neighbors for peace.' },
    { q: 'What happens when a government prints too much paper money?', options: [{ t: 'Inflation: each note buys less, so prices rise', ok: true }, { t: 'Everyone becomes richer' }, { t: 'Deflation: each note buys more, so prices fall' }, { t: 'Trade stops completely, because nobody will accept notes' }], why: 'The Southern Song printed huge amounts of {{huizi}} to pay for wars, and prices rose.' },
    { q: 'Which Chinese idea did Korea, Japan and {{dai-viet|Đại Việt}} adapt for their own governments?', options: [{ t: 'Confucian ideas and the civil service exam model', ok: true }, { t: 'The Grand Canal system for moving grain to the capital' }, { t: 'Rule by Jurchen chieftains chosen in tribal councils' }, { t: 'Paper money backed by gold' }], why: 'Neighbors borrowed Chinese ideas selectively. Đại Việt adopted exams but stayed politically independent.' },
    { q: 'Chan Buddhism, popular in Song China, spread to Japan and became known as...', options: [{ t: 'Zen Buddhism', ok: true }, { t: 'Theravada Buddhism' }, { t: 'Shinto' }, { t: 'Neo-Confucianism' }], why: '{{buddhism|Buddhism}} changed as it spread. Chan stressed meditation.' },
    { q: 'Which Song-era technology helped sailors navigate out of sight of land?', options: [{ t: 'The magnetic compass', ok: true }, { t: 'The lateen sail from Arabia' }, { t: 'The watertight bulkhead' }, { t: 'The printing press' }], why: 'The compass later spread west along trade routes. (Astro would like to point out that astrolabes are ALSO very useful.)' },
    { q: 'Song iron production boomed. What fuel helped make that possible?', options: [{ t: 'Coal', ok: true }, { t: 'Oil' }, { t: 'Electricity' }, { t: 'Whale blubber' }], why: 'Coal replaced wood in many furnaces as forests were cut down.' },
    { q: 'Which statement best compares the Song government with most European states in 1200?', options: [{ t: 'The Song had a centralized bureaucracy of trained officials, while Europe relied more on local feudal lords', ok: true }, { t: 'Both were ruled by elected parliaments' }, { t: 'Europe had civil service exams, the Song did not' }, { t: 'Both were controlled by the Mongols' }], why: 'Comparison is a key AP skill. Song China was far more centralized than feudal Europe (Topic 1.6).' },
    { source: { h: 'Source: an imagined merchant\'s account of Hangzhou, written for practice', text: '"The markets of this city never close. Barges bring rice from the countryside along the canals. Silk and porcelain leave by ship for distant ports. Men pay with printed notes instead of carrying strings of coins, and there are more shops than I could visit in a year."' }, q: 'The account best illustrates which development?', options: [{ t: 'The commercialization of the Song economy', ok: true }, { t: 'The decline of trade under the Song' }, { t: 'The spread of feudalism in China' }, { t: 'The Mongol conquest and looting of Hangzhou in 1276' }], why: 'Markets, long-distance trade and paper money are signs of {{commerce|commercialization}}.' },
    { source: { h: 'Same source', text: '"...Barges bring rice from the countryside along the canals..."' }, q: 'Which development most directly made a city this large possible?', options: [{ t: 'Higher farm output from Champa rice, moved by an expanding canal network', ok: true }, { t: 'The invention of steam-powered ships' }, { t: 'Grain imported from the Americas' }, { t: 'The end of the civil service exam' }], why: 'Causation: food surplus + cheap transport = big cities. The Americas are not connected to Afro-Eurasia until Unit 4!' },
  ],
};

export function journal(state) {
  const f = state.flags;
  return [
    { done: f.canalDone, started: f.weiStarted, name: 'Big puzzle: Grand Canal network', hint: f.weiStarted ? 'Old Gao, by the west bridge.' : 'Talk to Scholar Wei first.', game: 'canal' },
    { done: f.quiz1Done, started: f.weiFed, name: 'Game show: Time Trivia Round 1', hint: f.weiFed ? 'Madam Liu\'s teahouse.' : 'Locked.', game: 'quiz1' },
    { done: f.mysteryDone, started: f.mysteryStarted, name: 'Big puzzle: Exam Hall mystery', hint: f.mysteryStarted ? `Interviews ${Object.keys(state.notes || {}).length}/5 · Clues ${(state.clues || []).length}/2 · Then accuse in your Casebook.` : 'Locked.', game: 'mystery' },
    { done: f.finalDone, started: f.mysteryDone, name: 'Game show: Grand Final', hint: f.mysteryDone ? 'Scholar Wei, by the Exam Hall.' : 'Locked.', game: 'final' },
  ];
}
export const RESULTS = [['canal', 'Grand Canal network'], ['quiz1', 'Time Trivia Round 1'], ['mystery', 'Exam Hall mystery'], ['final', 'Grand Final']];
export const LEARNED = 'The Song ruled through a {{bureaucracy}} of scholar-officials chosen by the {{exam|civil service exam}}. {{neo|Neo-Confucianism}} stressed hierarchy and {{filial|filial piety}}, reinforcing {{patriarchy}}. {{champa|Champa rice}} and the {{canal|Grand Canal}} fed a booming, commercial economy with {{paper|paper money}} and mass-produced {{porcelain}}.';

export async function mysterySolved({ say, astro }) {
  await say('official', 'Zhao?! ... Guards, search his bags. ... Silver! And a draft of the letter! It WAS him.');
  await say('s_zhao', 'But... my grandfather served at court! The best posts SHOULD go to families like mine!');
  await say('official', 'Not in the Song. Here, officials earn their posts by passing the exam, and they owe their loyalty to the emperor, not to their family name. Take him away.');
  await astro('Case closed. Zhao gave himself away twice: his family came from the old capital Kaifeng, and he thought birth mattered more than the exam.');
}
export async function mysteryWrong({ say, astro }, nm) {
  await say('official', `${nm}? I questioned ${nm} myself. The evidence does not fit. A false accusation could ruin an honest man! Check your logic grid again.`);
  await astro('Which cell did the marked paper come from? Work out who sat there. Use every statement.');
}
export const MYSTERY_DONE = { artifact: ['Examiner\'s seal', 'Stamped on every exam paper after names were covered and the papers recopied by clerks. Fair, anonymous, and extremely bureaucratic.'], objective: 'Return to Scholar Wei for the Grand Final of Astro\'s Time Trivia.', clearMarker: 'official', nextMarker: 'wei' };

export const INVENTIONS = [
  { id: 'compass', name: 'Magnetic compass', ic: '🧭', pos: [-22, 17], text: 'A magnetized needle that points south (yes, the Chinese thought of it as south-pointing). Song sailors used it to navigate out of sight of land.' },
  { id: 'gunpowder', name: 'Gunpowder fire arrow', ic: '🎆', pos: [22, -20], text: 'Chinese alchemists searching for a potion of eternal life invented gunpowder instead. The Song used it in fire arrows, bombs, and early "fire lances". Oops.' },
  { id: 'type', name: 'Movable type', ic: '🔤', pos: [-5, -27.5], text: 'Around 1040, an inventor named Bi Sheng made individual characters from baked clay that could be rearranged to print any page.' },
  { id: 'clock', name: 'Water-powered clock', ic: '⏰', pos: [24, 26], text: 'In 1090 Su Song built a giant astronomical clock tower driven by a water wheel. Astro considers him a distant cousin.' },
  { id: 'iron', name: 'Iron ingot', ic: '⛏️', pos: [-25, 4.5], text: 'Song iron production boomed, possibly over 100,000 tons a year, for tools, weapons, and even bridges. Fueled partly by coal.' },
];
export const HUNT_HINT = 'Little Mei, on the main street.';
export const HUNT_DONE = { artifact: ['Song inventions display', 'Compass, gunpowder, movable type, a water clock and iron. Not bad for one dynasty.'], kid: 'kid', bubble: 'All five! Go and tell Little Mei. She will be insufferable about it.' };
