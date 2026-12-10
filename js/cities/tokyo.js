// Level 6 · City 2: Meiji Tokyo, October 1872 (the week the first railway opens)
// AP World History: Modern, Topics 5.4 (industrialization spreads to Japan), 5.6 state-led industrialization and 6.2 State Expansion; responses
// to Western imperialism: how Japan reformed itself fast to avoid China's fate, then built an empire of its own.
// Structure: opening film → 2 big puzzles (Gas Lamps of Ginza, The Land Tax Ledger) + 2 game shows, plus the hunt.
import { buildTokyo } from './tokyo-world.js';
import { ginzaLamps, landTaxLedger } from '../puzzles28.js';
import { quizShow } from '../quizshow.js';

export const buildWorld = buildTokyo;
export const MUSIC = { intro: 'audio/music/tokyo-intro.mp3', walk: 'audio/music/tokyo-walk.mp3' };
export const VOICES = { takashima: 200, host: 360, matsukata: 230, fukuzawa: 250, samurai: 170, kiku: 470, haru: 520 };
export const LOWER = ['meiji', 'perry', 'bunmei', 'fukoku'];
export const NEXT = null;
export const START_HINT = 'The <b>!</b> marks your mission. Takashima Kaemon, the gas-lamp merchant, is on the east side of the main street.';
export const GAMES = { lamps: p => ginzaLamps(p), tax: p => landTaxLedger(p), quiz1: () => quizShow(QUIZ1), final: () => quizShow(QUIZ_FINAL) };
export const GAME_NAMES = { lamps: 'Gas Lamps of Ginza', tax: 'The Land Tax Ledger', quiz1: 'Time Trivia: Tokyo Round 1', final: 'Time Trivia: Tokyo Grand Final' };

export const WARDROBE = [
  { id: 'kimono', name: 'Kimono and geta', note: 'Most people in 1872 still wore kimono and wooden geta sandals. Western clothes spread first among officials, soldiers and students.', boy: { shirt: 0x2a3a5a, pants: 0x2a3a5a, robe: true, belt: 0xd8c08a, hat: 'none' }, girl: { shirt: 0xa83a5a, pants: 0xa83a5a, robe: true, belt: 0xd4a017, hat: 'none', hair: 'bun' } },
  { id: 'western', name: 'Western suit', note: 'In 1872 the government ordered officials to wear Western dress at court. A bowler or top hat and a cropped "civilized" haircut announced you were modern.', boy: { shirt: 0x1b1b1b, pants: 0x2a2a2e, belt: 0x1b1b1b, hat: 'cap', hatColor: 0x1b1b1b }, girl: { shirt: 0x3a2a5a, pants: 0x3a2a5a, robe: true, belt: 0xe8e2d4, hat: 'none', hair: 'bun' } },
  { id: 'soldier', name: 'New army uniform', note: 'A dark blue, French-style uniform. From 1873, the conscript army drafted ordinary men, not just samurai.', boy: { shirt: 0x1f2a4a, pants: 0x1f2a4a, belt: 0xd4a017, hat: 'cap', hatColor: 0x1f2a4a }, girl: { shirt: 0x1f2a4a, pants: 0x1f2a4a, belt: 0xd4a017, hat: 'cap', hatColor: 0x1f2a4a, hair: 'bun' } },
];

export const LEVEL = {
  id: 'L6-tokyo',
  title: 'Level 6 · Consequences of Industrialization',
  place: 'Tokyo, Meiji Japan · October 1872',
  currency: { name: 'yen', label: 'Yen', glyph: '¥', note: 'The yen, created in 1871 to replace hundreds of different local currencies with one national money. It was worth about one Spanish-Mexican silver dollar.', rate: 0.72 },
  start: { x: 0, z: 19 },
  artifactsTotal: 5,
  cityName: 'Tokyo',
};

export const GLOSSARY = {
  'perry': { term: 'Commodore Perry', def: 'An American naval officer who sailed steam-powered "black ships" into Edo Bay in 1853 and forced Japan to open its ports in 1854.', vi: 'Đề đốc Perry' },
  'meiji': { term: 'Meiji Restoration (1868)', def: 'Samurai reformers overthrew the Tokugawa shogun and "restored" power to the young Emperor Meiji, then remade Japan on Western models.', vi: 'Minh Trị Duy tân' },
  'bunmei': { term: 'Bunmei kaika', def: '"Civilization and enlightenment": the 1870s craze for Western ideas, clothes, food and technology.', vi: 'văn minh khai hóa' },
  'fukoku': { term: 'Fukoku kyōhei', def: '"Rich country, strong army": the Meiji goal of industrializing so Japan could not be bullied like China.', vi: 'phú quốc cường binh' },
  'unequaljp': { term: 'Unequal treaties (Japan)', def: 'The 1858 treaties gave Westerners low tariffs and extraterritoriality in Japan. Ending them was a main Meiji goal, achieved by 1911.', vi: 'các hiệp ước bất bình đẳng' },
  'iwakura': { term: 'Iwakura Mission', def: 'A group of Meiji leaders who toured the United States and Europe from 1871 to 1873 to study factories, schools, armies and governments.', vi: 'Phái đoàn Iwakura' },
  'landtax': { term: 'Land Tax Reform (1873)', def: 'Farmers paid a fixed 3 percent of their land\'s value in money each year. It gave the state steady income for industrialization.', vi: 'Cải cách thuế đất' },
  'conscription': { term: 'Conscription', def: 'Compulsory military service. From 1873 all Japanese men could be drafted, ending the samurai\'s monopoly on fighting.', vi: 'chế độ nghĩa vụ quân sự' },
  'zaibatsu': { term: 'Zaibatsu', def: 'Huge family-owned business groups like Mitsui and Mitsubishi that grew with government help and dominated Japanese industry.', vi: 'tài phiệt (zaibatsu)' },
  'japanempire': { term: 'Japanese imperialism', def: 'Japan built its own empire: Taiwan in 1895 after defeating China, then Korea, annexed in 1910 after defeating Russia.', vi: 'chủ nghĩa đế quốc Nhật Bản' },
};

export const CAST = {
  takashima: { name: 'Takashima Kaemon', title: 'Merchant, builder of Japan\'s first gas lamps', look: { shirt: 0x1b1b1b, pants: 0x2a2a2e, hat: 'cap', hatColor: 0x1b1b1b, face: 'smile', belt: 0x1b1b1b }, pos: [7.5, -1], face: -Math.PI / 2, marker: '!' },
  host: { name: 'Tetsu', title: 'Rickshaw puller, and game show host', look: { shirt: 0x2a3a5a, pants: 0x2a3a5a, hat: 'traveller', hatColor: 0xd8c08a, face: 'grin', belt: 0xf0ebe0 }, pos: [-7.2, -2], face: Math.PI / 2, marker: null },
  matsukata: { name: 'Matsukata Masayoshi', title: 'Finance official, planner of the land tax', look: { shirt: 0x1b1b1b, pants: 0x2a2a2e, hat: 'none', face: 'beard', belt: 0x1b1b1b }, pos: [11.6, 5], face: -Math.PI / 2, marker: null },
  fukuzawa: { name: 'Fukuzawa Yukichi', title: 'Writer and teacher, founder of Keio school', look: { shirt: 0x3a3a42, pants: 0x3a3a42, robe: true, hat: 'none', face: 'smile', belt: 0x1b1b1b }, pos: [2.5, -9.8], face: 0, marker: null },
  samurai: { name: 'Kurosawa Gennosuke', title: 'A samurai of the old Aizu domain', look: { shirt: 0x2a2a3a, pants: 0x3a3a4a, robe: true, hat: 'none', face: 'stern', belt: 0xa8281c }, pos: [-13.4, 9], face: Math.PI / 2, marker: null },
  kiku: { name: 'Kiku', title: 'A young woman bound for the Tomioka silk mill', look: { shirt: 0xa83a5a, pants: 0xa83a5a, robe: true, hat: 'none', face: 'smile', belt: 0xd4a017, hair: 'bun' }, pos: [-6, 6], face: Math.PI / 2, marker: null },
  haru: { name: 'Haru', title: 'Curious kid', look: { shirt: 0xd4a017, pants: 0x2a3a5a, robe: true, hat: 'none', face: 'grin', hair: 'braids' }, pos: [-2.2, 17.4], face: 0, marker: '?' },
};

export const OBJECTIVE_START = 'Find Takashima Kaemon, the gas-lamp merchant, on the east side of the main street.';

export const CINEMATIC = [
  { type: 'image', audio: 'audio/l6b/cine1.mp3', dur: 15.9, text: 'In 1853, American steamships sailed into Edo Bay. Commodore Perry demanded that Japan, closed to most foreigners for two centuries, open its ports. Japan had no navy that could stop him.',
    imgs: [{ file: 'Japanese 1854 print Commodore Perry.jpg', kb: 'panRight', contain: true, bg: '#1b1b1b', credit: 'Commodore Perry\'s steamship, Japanese print, 1854. Public domain.' }] },
  { type: 'image', audio: 'audio/l6b/cine2.mp3', dur: 12.5, text: 'Japan\'s leaders had watched Britain\'s steamships crush China in the Opium War. They signed unequal treaties too. Many samurai decided the old shogun\'s government had to go.',
    imgs: [{ file: 'Destroying Chinese war junks, by E. Duncan (1843).jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'The steamship Nemesis destroying Chinese war junks, 1841, by Edward Duncan, 1843. Public domain.' }] },
  { type: 'image', audio: 'audio/l6b/cine3.mp3', dur: 15.7, text: 'In 1868 they overthrew him and restored power to a teenage emperor, Meiji. His new government set out to make Japan rich and strong, by learning everything the West knew, as fast as possible.',
    imgs: [{ file: 'Meiji Emperor.jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'The Meiji Emperor, photograph by Uchida Kuichi, 1873. Public domain.' }] },
  { type: 'game', audio: 'audio/l6b/cine4.mp3', dur: 13.8, text: 'Now it is October 1872, and Japan\'s first railway has just opened, from Tokyo to Yokohama. In four years, Japan has changed more than in the two hundred before.',
    from: [-30, 18, -6], to: [20, 12, -4], look: [0, 2, -20], lookTo: [0, 2, -16] },
  { type: 'game', audio: 'audio/l6b/cine5.mp3', dur: 4.2, text: 'Welcome to Tokyo, a city in a hurry.',
    from: [0, 26, 44], to: [0, 9, 30], look: [0, 1, 19], lookTo: [0, 1, 19] },
];

export const INTRO = [
  { title: 'Welcome to Tokyo', body: 'Tap <span class="term" data-k="meiji">underlined words</span> for definitions and the Vietnamese.<br><br>The money here is the brand new <b>yen</b>.', astro: 'You just left Canton, where industrial Britain forced China open. Japan saw that coming and chose a different answer: copy the industrial powers, fast. Watch for what it gained, who paid for it, and what Japan did next to its neighbors.' },
];

export function quests(api) {
  const { say, astro, flag, artifact, objective, marker, portal, play } = api;
  return {
    async takashima() {
      if (flag('lampsDone')) { await say('takashima', 'Ginza will glow! Go and ride with Tetsu, the rickshaw man on the west side. He knows every street in Tokyo.'); return; }
      if (api.progressOf('lamps')) await say('takashima', 'Back to the lamp plans? Good.');
      else {
        await say('takashima', 'Takashima Kaemon! This month I lit Japan\'s first gas street lamps, in Yokohama. British pipes, British gas works, Japanese money. Now I am planning lamps for the new brick streets of Ginza. Help me place them.');
        await astro('{{bunmei|Bunmei kaika}}, "civilization and enlightenment", in action. And it is the Light Up puzzle from Istanbul: lamps light their row and column until a building blocks them.');
      }
      const r = await play('lamps');
      if (r.exited) { await say('takashima', 'Go. Come back before dark.'); return; }
      flag('lampsDone', true); marker('takashima', null);
      artifact('A gas lamp mantle', 'A glass lamp from the new street lights. To people who had only known paper lanterns, the steady gaslight looked like magic.');
      await say('takashima', 'Splendid. Take this. Now go and find Tetsu, the rickshaw man, on the west side of the street.');
      objective('Find Tetsu, the rickshaw puller, on the west side of the main street.');
      marker('host', '!');
    },
    async host() {
      if (flag('lampsDone') && !flag('quiz1Done')) {
        await say('host', 'Hop in, hop in! The jinrikisha, invented right here in Tokyo, three years ago! Faster than a palanquin, cheaper than a horse. Hold on tight, it\'s Astro\'s Time Trivia!');
        const r = await play('quiz1');
        if (r.exited) { await say('host', 'Getting out already? I don\'t give refunds!'); return; }
        flag('quiz1Done', true); marker('host', null);
        artifact('A rickshaw ticket', 'A paper fare chit. By 1872 Tokyo had tens of thousands of rickshaws, and Japan soon exported them across Asia.');
        await say('host', 'Not bad! Mr. Matsukata of the Finance Ministry is by the brick buildings on the east side. He is fighting with numbers again.');
        objective('Find Matsukata Masayoshi by the brick buildings (east).');
        marker('matsukata', '!');
        return;
      }
      await say('host', 'Before the restoration I carried a palanquin. Now I pull Western ladies and samurai with no swords. The world turned upside down!');
    },
    async matsukata() {
      if (flag('taxDone')) { await say('matsukata', 'The numbers work. Fukuzawa Yukichi is outside the station, talking to anyone who will listen. Go.'); return; }
      if (!flag('quiz1Done')) { await say('matsukata', 'Matsukata, Finance Ministry. I am counting. Later.'); return; }
      if (api.progressOf('tax')) await say('matsukata', 'Back to the ledger. Good.');
      else {
        await say('matsukata', 'Matsukata Masayoshi. Railways, schools, an army, a navy: all cost money. The old rice tax went up and down with every harvest. We are planning a land tax, paid in cash, every year. Help me balance the ledgers.');
        await astro('The {{landtax|Land Tax Reform}} of 1873 paid for most of Japan\'s early industrialization. Farmers carried the cost. The Kakuro puzzle again: digits 1 to 9, no repeats in a run.');
      }
      const r = await play('tax');
      if (r.exited) { await say('matsukata', 'Go. The numbers will wait.'); return; }
      flag('taxDone', true); marker('matsukata', null);
      artifact('A land certificate', 'A chiken, the new paper deed showing who owned a plot of land and what it was worth, the basis of the new tax.');
      await say('matsukata', 'It balances. Now see Fukuzawa Yukichi, outside the station. He is writing a book that everyone in Japan will read.');
      objective('Meet Fukuzawa Yukichi outside Shinbashi Station (north).');
      marker('fukuzawa', '!');
    },
    async fukuzawa() {
      if (flag('finalDone')) { await say('fukuzawa', 'Go and learn. A country is only as strong as what its people know.'); return; }
      if (!flag('taxDone')) { await say('fukuzawa', 'Fukuzawa Yukichi. I am writing. Later.'); return; }
      if (!flag('fTalked')) {
        flag('fTalked', true);
        await say('fukuzawa', 'Fukuzawa Yukichi. I have sailed to America and Europe. My new book begins: "Heaven does not create one person above or below another." What makes people different is learning. Japan must learn, or be swallowed like China.');
        await astro('Fukuzawa\'s "An Encouragement of Learning" (1872) sold millions of copies. He was on Japan\'s 10,000 yen note for forty years. Later he argued Japan should "leave Asia" and join the Western powers.');
        await astro('Serious note: Japan did exactly that. After industrializing, it fought China in 1894 and took {{japanempire|Taiwan}}, defeated Russia in 1905, and annexed Korea in 1910, ruling it harshly for 35 years. The country that feared becoming a colony built colonies of its own.');
        await say('fukuzawa', 'Now. Show me what you have learned.');
      }
      const r = await play('final');
      if (r.exited) { await say('fukuzawa', 'Go, then.'); return; }
      flag('finalDone', true); marker('fukuzawa', null);
      artifact('An Encouragement of Learning', 'Fukuzawa\'s 1872 book, Gakumon no Susume. It told ordinary Japanese that education, not birth, should decide their place in life.');
      await astro('Tokyo complete. Japan answered imperialism by industrializing and became an imperial power itself. Next: India, where Britain ruled directly. The portal is south.');
      objective('Walk south to the time portal.');
      portal();
    },
    async samurai() {
      await say('samurai', 'Kurosawa Gennosuke, of Aizu. My family served the shogun for three hundred years. Now the domains are gone, our rice stipends are shrinking, and next year peasants with rifles will be soldiers. What is a samurai for?');
      await astro('The Meiji government abolished the domains in 1871, drafted ordinary men from 1873, banned swords in public in 1876 and ended the stipends. In 1877 the Satsuma samurai rebelled under Saigō Takamori, and the new conscript army crushed them.');
    },
    async kiku() {
      await say('kiku', 'I am Kiku. Next spring I go to the new silk mill at Tomioka, with French machines and steam power! Some people say the French drink blood. I think that is the red wine.');
      await astro('That rumor really kept girls away at first. The Tomioka mill opened in 1872 to make silk for export, Japan\'s biggest earner. Its first workers were often samurai daughters; later mill girls worked long hours for low pay, as in Manchester.');
    },
    async haru() {
      if (flag('huntDone')) { await say('haru', 'You found them all! When I grow up I will drive a train. Or print a newspaper.'); return; }
      if (flag('huntStarted')) { await say('haru', `You have found ${api.inventionsFound()} of 5! Use the radar. More bars means closer!`); return; }
      marker('haru', null);
      await say('haru', 'Konnichiwa! Five brand-new things are hidden around Tokyo. Will you help me find them before the trains leave?');
      await astro('Radar on. Five pieces of the new Japan.');
      flag('huntStarted', true);
      api.startHunt();
    },
  };
}

export const QUIZ1 = {
  title: 'Tokyo Round 1 · Opening Japan',
  subtitle: 'Live from a rickshaw on the Ginza, 1872',
  time: 25,
  friend: { name: 'Takashima Kaemon' },
  questions: [
    { q: 'Who forced Japan to open its ports in 1853 and 1854?', options: [{ t: 'Commodore Perry of the United States', ok: true }, { t: 'Lin Zexu, an official of Qing China' }, { t: 'Captain Elliot of Britain' }, { t: 'Napoleon III, the emperor of France' }], why: '{{perry|Perry}} and the "black ships".' },
    { q: 'What happened in the Meiji Restoration of 1868?', options: [{ t: 'Reformers overthrew the shogun and put the emperor back in charge', ok: true }, { t: 'Japan became a British colony after losing a short war in Tokyo Bay' }, { t: 'The emperor was overthrown by samurai' }, { t: 'Japan closed itself to foreigners again' }], why: 'The {{meiji|Meiji Restoration}}.' },
    { q: 'What did "fukoku kyōhei" mean?', options: [{ t: 'Rich country, strong army', ok: true }, { t: 'Expel the barbarians' }, { t: 'Revere the shogun, obey the lords' }, { t: 'Close the country to foreigners' }], why: '{{fukoku|Fukoku kyōhei}}.' },
    { q: 'Why did Japan\'s leaders want to industrialize quickly?', options: [{ t: 'To avoid being forced open and dominated like China', ok: true }, { t: 'To export opium and tea to Britain and its colonies' }, { t: 'Because the emperor disliked farming' }, { t: 'To win back the colonies that Japan had lost in America' }], why: 'Canton was the warning.' },
    { q: 'What was the Iwakura Mission (1871 to 1873)?', options: [{ t: 'Leaders touring the US and Europe to study how they worked', ok: true }, { t: 'An army sent to conquer Korea' }, { t: 'A Christian missionary group' }, { t: 'A trade fleet sent to India to buy cotton for the new mills' }], why: 'The {{iwakura|Iwakura Mission}}.' },
    { q: 'Where did Japan\'s first railway run, from 1872?', options: [{ t: 'Between Tokyo and Yokohama', ok: true }, { t: 'Between Kyoto and Osaka only' }, { t: 'Across the whole country' }, { t: 'From Tokyo to Korea by ferry' }], why: 'Built with British engineers and loans.' },
    { q: 'What happened to the samurai class after 1868?', options: [{ t: 'It lost its privileges, stipends and the right to carry swords', ok: true }, { t: 'It took over the government forever' }, { t: 'It became the new merchant class' }, { t: 'Nothing changed for samurai, who kept their swords and their pay' }], why: 'Some, like the Satsuma rebels of 1877, fought back and lost.' },
    { q: 'What was "bunmei kaika"?', options: [{ t: 'The craze for Western ideas, clothes, food and technology', ok: true }, { t: 'A government ban on Western books and dress' }, { t: 'A type of samurai sword' }, { t: 'A Buddhist festival held each spring in the old capital, Kyoto' }], why: '{{bunmei|Bunmei kaika}}.' },
  ],
};

export const QUIZ_FINAL = {
  title: 'Tokyo Grand Final · The Meiji Transformation',
  subtitle: 'Live from Shinbashi Station, with Fukuzawa Yukichi',
  time: 30,
  friend: { name: 'Matsukata Masayoshi' },
  questions: [
    { q: 'Which BEST compares China\'s and Japan\'s responses to Western pressure in the 1800s?', options: [{ t: 'Japan reformed rapidly from the top; China\'s reforms were slower and more limited', ok: true }, { t: 'Both refused all Western technology' }, { t: 'China industrialized faster than Japan' }, { t: 'Both became European colonies' }], why: 'Meiji Restoration vs. Self-Strengthening.' },
    { q: 'Who led Japan\'s industrialization?', options: [{ t: 'The state, working with large firms that became zaibatsu', ok: true }, { t: 'Foreign companies that owned Japan\'s factories' }, { t: 'Small farmers on their own' }, { t: 'The Buddhist temples, using gifts from pilgrims' }], why: 'State-directed industrialization and the {{zaibatsu|zaibatsu}}.' },
    { q: 'How did the Land Tax Reform of 1873 help industrialization?', options: [{ t: 'It gave the state a steady cash income to invest', ok: true }, { t: 'It made farmers rich enough to build factories' }, { t: 'It ended all taxes on land, so farmers saved more' }, { t: 'It was paid by foreign merchants at the treaty ports' }], why: 'The {{landtax|land tax}}.' },
    { q: 'What did conscription (from 1873) change?', options: [{ t: 'Ordinary men, not just samurai, could be soldiers', ok: true }, { t: 'Only samurai could join the army' }, { t: 'Japan abolished its army and relied on its navy' }, { t: 'Foreigners commanded the army for twenty years' }], why: '{{conscription|Conscription}}.' },
    { q: 'Which constitution did Japan\'s 1889 constitution most resemble?', options: [{ t: 'Germany\'s, with a strong monarch', ok: true }, { t: 'The United States\', with no emperor' }, { t: 'Revolutionary France\'s' }, { t: 'Britain\'s unwritten one' }], why: 'The emperor kept great power.' },
    { q: 'Which territory did Japan take after defeating China in 1895?', options: [{ t: 'Taiwan', ok: true }, { t: 'Hong Kong' }, { t: 'The Philippines' }, { t: 'Vietnam' }], why: '{{japanempire|Japanese imperialism}} begins.' },
    { q: 'What was the significance of Japan\'s victory over Russia in 1905?', options: [{ t: 'An Asian power defeated a European one, shocking the world', ok: true }, { t: 'Japan became part of the Russian Empire' }, { t: 'It ended Japanese industrialization' }, { t: 'It made Korea independent of both Japan and Russia' }], why: 'It inspired nationalists across Asia, yet led to Japan\'s rule over Korea.' },
    { q: 'Like the industrial powers of Europe, Japan sought colonies mainly for...', options: [{ t: 'Raw materials, markets and status as a great power', ok: true }, { t: 'Spreading Christianity to the peoples of East Asia' }, { t: 'Escaping overpopulation only' }, { t: 'Finding gold and silver to mint its new coins' }], why: 'Rationales for imperialism, Topic 6.1.' },
    { q: 'The Ottoman Empire also tried to modernize. What were the Tanzimat reforms (1839 to 1876)?', options: [{ t: 'A plan to close the empire to all European trade and ideas for two hundred years, as Japan had done' }, { t: 'New laws, schools and a modern army, with legal equality promised to all subjects', ok: true }, { t: 'A return to rule by the Janissaries and the old military system' }, { t: 'The sale of Ottoman lands to Britain and France' }], why: 'Topic 5.8. Like Meiji Japan and Qing China, the Ottomans tried to reform in order to survive. The reforms were real but faced strong opposition, and the empire kept losing territory.' },
    { q: 'Which BEST explains why Meiji Japan\'s reforms went further than those of the Ottoman Empire or Qing China?', options: [{ t: 'Japan had much more coal, iron and farmland than either of the two older empires' }, { t: 'A new central government pushed reform from the top and overcame the old elites', ok: true }, { t: 'Japan was never pressured by Western powers, so it could take its time' }, { t: 'The Ottomans and the Qing never tried to reform at all' }], why: 'Topic 5.8, comparison. In the Ottoman Empire and China, conservative elites at court limited or reversed reforms. In Japan the reformers themselves held power.' },
    { source: { h: 'Source: Fukuzawa Yukichi, An Encouragement of Learning, 1872 (paraphrased)', text: '"Heaven does not create one person above or below another. Yet some are wise and some foolish, some rich and some poor. The difference comes from learning."' }, q: 'Fukuzawa\'s main point is that...', options: [{ t: 'Education, not birth, should decide a person\'s place in society', ok: true }, { t: 'Samurai are naturally superior to farmers' }, { t: 'Japan should close itself off from Western ideas' }, { t: 'Wealth is decided by heaven, so the poor should accept their place' }], why: 'A direct challenge to the old samurai hierarchy.' },
    { source: { h: 'Same source', text: '"The difference comes from learning."' }, q: 'This idea BEST supports which Meiji policy?', options: [{ t: 'A national school system open to all children (1872)', ok: true }, { t: 'Banning Western books and newspapers' }, { t: 'Keeping the samurai stipends' }, { t: 'Closing the treaty ports to foreigners' }], why: 'The 1872 Education Order aimed for universal schooling.' },
  ],
};

export function journal(state) {
  const f = state.flags;
  return [
    { done: f.lampsDone, started: true, name: 'Big puzzle: Gas Lamps of Ginza', hint: 'Takashima Kaemon, east side of the main street.', game: 'lamps' },
    { done: f.quiz1Done, started: f.lampsDone, name: 'Game show: Tokyo Round 1', hint: f.lampsDone ? 'Tetsu the rickshaw man (west side).' : 'Locked.', game: 'quiz1' },
    { done: f.taxDone, started: f.quiz1Done, name: 'Big puzzle: The Land Tax Ledger', hint: f.quiz1Done ? 'Matsukata, by the brick buildings (east).' : 'Locked.', game: 'tax' },
    { done: f.finalDone, started: f.taxDone, name: 'Game show: Tokyo Grand Final', hint: f.taxDone ? 'Fukuzawa Yukichi, outside the station.' : 'Locked.', game: 'final' },
  ];
}
export const RESULTS = [['lamps', 'Gas Lamps of Ginza'], ['quiz1', 'Time Trivia Round 1'], ['tax', 'The Land Tax Ledger'], ['final', 'Tokyo Grand Final']];
export const LEARNED = 'After {{perry|Perry}} forced Japan open and China\'s defeat showed the danger, samurai reformers carried out the {{meiji|Meiji Restoration}} (1868). Aiming for {{fukoku|"rich country, strong army"}}, they studied the West ({{iwakura|Iwakura Mission}}), built railways and mills, funded them with the {{landtax|land tax}}, and created a {{conscription|conscript army}}. With the {{zaibatsu|zaibatsu}}, Japan industrialized fast, ended the {{unequaljp|unequal treaties}}, and built an empire of its own in Taiwan and Korea ({{japanempire|Japanese imperialism}}).';

export const INVENTIONS = [
  { id: 'yen', name: 'A new yen coin', ic: '💴', pos: [-22, 0], text: 'The yen, created in 1871, replaced the coins and paper notes of hundreds of old domains with one national currency.' },
  { id: 'telegraph', name: 'A telegraph key', ic: '📡', pos: [22, -4], text: 'Tokyo and Yokohama were linked by telegraph in 1869. By 1873 a line ran the length of Japan.' },
  { id: 'paper', name: 'A daily newspaper', ic: '📰', pos: [-3, -10.6], text: 'Japan\'s first daily newspaper started in Yokohama in 1870. Newspapers spread the ideas of "civilization and enlightenment".' },
  { id: 'school', name: 'A school primer', ic: '📚', pos: [13.2, 14], text: 'The Education Order of 1872 aimed to put every child in school. By 1900 almost all children attended.' },
  { id: 'beef', name: 'A bowl of gyūnabe', ic: '🍲', pos: [-20, 18], text: 'Beef stew! Buddhist custom had discouraged eating beef. In the 1870s, eating it became a sign of being modern.' },
];
export const HUNT_HINT = 'Haru, near the portal path on the south side.';
export const HUNT_DONE = { artifact: ['Pieces of the new Japan', 'A coin, a telegraph key, a newspaper, a primer and a bowl of beef stew: a country remade in a few years.'], kid: 'haru', bubble: 'All five! Haru will want to see these. Go and tell her.' };
