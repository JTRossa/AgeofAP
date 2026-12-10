// Level 9 · City 1: Shenzhen, January 1984, the Special Economic Zone in its fourth year
// AP World History: Modern, Topic 9.4 Economics in the Global Age and Topic 9.1 Advances in Technology and Exchange
// (Deng Xiaoping's reforms, special economic zones, foreign investment, export-led growth, migrant labor, containers).
// Structure: opening film → 2 big puzzles (Circuit Boards, The Container Yard) + 2 game shows, plus the hunt.
import { buildShenzhen } from './shenzhen-world.js';
import { circuitBoards, containerYard } from '../puzzles42.js';
import { quizShow } from '../quizshow.js';

export const buildWorld = buildShenzhen;
export const MUSIC = { intro: 'audio/music/shenzhen-intro.mp3', walk: 'audio/music/shenzhen-walk.mp3' };
export const VOICES = { fang: 480, chan: 250, wu: 200, liang: 440, lin: 190, dong: 540 };
export const LOWER = ['sez', 'reformopening', 'migrantworker', 'fdi'];
export const NEXT = null;
export const START_HINT = 'The <b>!</b> marks your mission. Xiao Fang is outside the electronics factory on the west side.';
export const GAMES = { boards: p => circuitBoards(p), yard: p => containerYard(p), quiz1: () => quizShow(QUIZ1), final: () => quizShow(QUIZ_FINAL) };
export const GAME_NAMES = { boards: 'Circuit Boards', yard: 'The Container Yard', quiz1: 'Time Trivia: Shenzhen Round 1', final: 'Shenzhen Grand Final' };

export const WARDROBE = [
  { id: 'factory', name: 'Factory uniform', note: 'Blue cotton work clothes and a cap, issued by the new electronics factories to their young workers.', boy: { shirt: 0x3a6ab8, pants: 0x2a4a8a, belt: 0x1b1b1b, hat: 'cap', hatColor: 0x3a6ab8 }, girl: { shirt: 0x3a6ab8, pants: 0x2a4a8a, belt: 0x1b1b1b, hat: 'cap', hatColor: 0x3a6ab8, hair: 'ponytail' } },
  { id: 'zhongshan', name: 'Zhongshan suit', note: 'The grey four-pocket jacket (the "Mao suit") still worn by most officials and many workers in 1984.', boy: { shirt: 0x6a6e72, pants: 0x5a5e62, belt: 0x4a4e52, hat: 'none' }, girl: { shirt: 0x6a6e72, pants: 0x5a5e62, belt: 0x4a4e52, hat: 'none', hair: 'short' } },
  { id: 'hongkong', name: 'Hong Kong fashion', note: 'A bright shirt and jeans, the style that visitors from Hong Kong brought across the border, along with pop music on cassette tapes.', boy: { shirt: 0xe84a6a, pants: 0x3a5a8a, belt: 0x8a5a2a, hat: 'none' }, girl: { shirt: 0xf0c020, pants: 0x3a5a8a, belt: 0x8a5a2a, hat: 'none', hair: 'long' } },
];

export const LEVEL = {
  id: 'L9-shenzhen',
  title: 'Level 9 · Globalization',
  place: 'Shenzhen, China · January 1984',
  currency: { name: 'yuan', label: 'Renminbi (yuan)', glyph: '¥', note: 'The renminbi, the "people\'s currency" of the People\'s Republic of China. Foreign visitors had to use special Foreign Exchange Certificates.', rate: 2 },
  start: { x: 0, z: 19 },
  artifactsTotal: 5,
  cityName: 'Shenzhen',
};

export const GLOSSARY = {
  'sez': { term: 'Special Economic Zone (SEZ)', def: 'An area where China allowed foreign investment, lower taxes and market rules, to attract factories and exports. Shenzhen was the first, in 1980.', vi: 'đặc khu kinh tế' },
  'reformopening': { term: 'Reform and Opening Up', def: 'Deng Xiaoping\'s policies from 1978: farmers could sell surplus crops, private businesses were allowed, and China opened to foreign trade and investment, while the Communist Party kept political control.', vi: 'Cải cách mở cửa' },
  'migrantworker': { term: 'Migrant worker', def: 'In China, a rural person who moves to a city or factory zone for work, without official city residence (hukou).', vi: 'lao động nhập cư' },
  'fdi': { term: 'Foreign direct investment', def: 'When a company from one country builds or buys factories or businesses in another country.', vi: 'đầu tư trực tiếp nước ngoài (FDI)' },
  'hukou': { term: 'Hukou', def: 'China\'s household registration system, which ties people\'s rights to housing, schools and health care to their official home town.', vi: 'hộ khẩu' },
  'marketsocialism': { term: 'Socialism with Chinese characteristics', def: 'The official name for China\'s mix of a market economy, private business and foreign trade with one-party Communist rule.', vi: 'chủ nghĩa xã hội đặc sắc Trung Quốc' },
  'container': { term: 'Containerization', def: 'Shipping goods in standard steel boxes that move straight from truck to ship to train. It made long-distance trade far cheaper from the 1960s on.', vi: 'vận tải container' },
  'exportled': { term: 'Export-led growth', def: 'A strategy of growing the economy by making goods to sell abroad, as Japan, South Korea, Taiwan, Hong Kong and Singapore did before China.', vi: 'tăng trưởng dựa vào xuất khẩu' },
};

export const CAST = {
  fang: { name: 'Xiao Fang', title: 'Factory worker from Hunan', look: { shirt: 0x3a6ab8, pants: 0x2a4a8a, hat: 'cap', hatColor: 0x3a6ab8, face: 'smile', belt: 0x1b1b1b, hair: 'ponytail', skin: 0xe0b890 }, pos: [-12.6, -4], face: Math.PI / 2, marker: '!' },
  chan: { name: 'Uncle Chan', title: 'Hong Kong factory owner, and game show host', look: { shirt: 0xe8e0d0, pants: 0x3a3a44, hat: 'none', face: 'grin', belt: 0x8a5a2a, skin: 0xe0b890 }, pos: [-6.4, 10], face: Math.PI / 2, marker: null },
  wu: { name: 'Lao Wu', title: 'Crane driver at Shekou wharf', look: { shirt: 0xe8a020, pants: 0x3a3a3a, hat: 'cap', hatColor: 0xe8e8e8, face: 'stern', belt: 0x1b1b1b, skin: 0xc89a78 }, pos: [14.6, 12], face: -Math.PI / 2, marker: null },
  liang: { name: 'Ms. Liang', title: 'Reporter, Shenzhen Special Zone Daily', look: { shirt: 0x6a6e72, pants: 0x5a5e62, hat: 'none', face: 'smile', belt: 0x4a4e52, hair: 'short', skin: 0xe0b890 }, pos: [0, -17.6], face: 0, marker: null },
  lin: { name: 'Old Lin', title: 'Fisherman, born in the village', look: { shirt: 0x5a5a50, pants: 0x3a3a34, hat: 'conical', hatColor: 0xd8c898, face: 'worried', belt: 0x3a2a1a, skin: 0xb88a68 }, pos: [-12, 18.6], face: Math.PI, marker: null },
  dong: { name: 'Dongdong', title: 'Schoolboy', look: { shirt: 0xf8f8f0, pants: 0x2a3a6a, hat: 'none', face: 'grin', skin: 0xe0b890, hairColor: 0x1b1b1b, belt: 0xc8281c }, pos: [-2.2, 17.4], face: 0, marker: '?' },
};

export const OBJECTIVE_START = 'Find Xiao Fang outside the electronics factory (west).';

export const CINEMATIC = [
  { type: 'image', audio: 'audio/l9a/cine1.mp3', dur: 14.8, text: 'After Mao Zedong died in 1976, Deng Xiaoping became China\'s leader. In 1979 he visited the United States, and China began to open its doors to the world.',
    imgs: [{ file: 'Carter DengXiaoping.jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'Deng Xiaoping and Jimmy Carter, 31 January 1979. U.S. National Archives, public domain.' }] },
  { type: 'image', audio: 'audio/l9a/cine2.mp3', dur: 11.7, text: 'In 1980, China created Special Economic Zones on its southern coast, where foreign companies could build factories, pay low taxes, and sell to the world.',
    imgs: [{ file: 'China Economic Sector.svg', kb: 'zoomIn', contain: true, bg: '#f0f0ea', credit: 'Map of China\'s economic regions. Wikimedia Commons.' }] },
  { type: 'image', audio: 'audio/l9a/cine3.mp3', dur: 10.7, text: 'The first, and the biggest, was Shenzhen, a small town on the border with Hong Kong. Within a generation, it became a city of millions.',
    imgs: [{ file: 'Electronics factory in Shenzhen.jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'An electronics factory in Shenzhen, 2000s. Photo: Steve Jurvetson, CC BY 2.0.' }] },
  { type: 'game', audio: 'audio/l9a/cine4.mp3', dur: 4.7, text: 'Welcome to Shenzhen, January 1984.',
    from: [0, 26, 44], to: [0, 9, 30], look: [0, 1, 19], lookTo: [0, 1, 19] },
];

export const INTRO = [
  { title: 'Welcome to Shenzhen', body: 'Tap <span class="term" data-k="sez">underlined words</span> for definitions and the Vietnamese.<br><br>The money here is the <b>renminbi yuan</b>.', astro: 'Five years ago this was rice paddies and fish ponds. Now listen: pile drivers, cranes, trucks, and a tower going up one floor every three days. Level 9 starts with the fastest-growing city in human history.' },
];

export function quests(api) {
  const { say, astro, flag, artifact, objective, marker, portal, play } = api;
  return {
    async fang() {
      if (flag('boardsDone')) { await say('fang', 'Thank you! Uncle Chan, at the noodle stall, wants to meet you. He owns half the factories on this street.'); return; }
      if (api.progressOf('boards')) await say('fang', 'Back to the boards? Good, the line supervisor is watching.');
      else {
        await say('fang', 'Hello! I am Fang. I came from a village in Hunan last spring, on a train, then a bus, then on foot. In my village I earned nothing. Here I earn more in a month than my father earns in a season. But if our line misses its quota, we all lose a day\'s pay. Help me check these boards?');
        await astro('Shenzhen\'s factories ran on young {{migrantworker|migrant workers}} like Fang, most of them women. This is the rotation puzzle from Manchester: same idea, a different industrial revolution. Turn every trace until the chip powers every part.');
      }
      const r = await play('boards');
      if (r.exited) { await say('fang', 'Go, but come back before the bell. The quota does not wait.'); return; }
      flag('boardsDone', true); marker('fang', null);
      artifact('A circuit board', 'A small green board with a chip and copper traces, assembled by hand on Fang\'s line.');
      await say('fang', 'All of them pass! Here, a spare board. Go and see Uncle Chan at the noodle stall, west of the road.');
      objective('Find Uncle Chan at the noodle stall (west of the road).');
      marker('chan', '!');
    },
    async chan() {
      if (flag('boardsDone') && !flag('quiz1Done')) {
        await say('chan', 'Uncle Chan, from Kowloon! In Hong Kong, rent is crazy, wages are crazy. Here, land is cheap, workers are many, and taxes are low. So I moved my factory across the river. Sit, sit! Noodles are free if you win Astro\'s Time Trivia!');
        const r = await play('quiz1');
        if (r.exited) { await say('chan', 'Leaving before the noodles? Time is money, but noodles are noodles.'); return; }
        flag('quiz1Done', true); marker('chan', null);
        artifact('A radio-cassette player', 'Made in Uncle Chan\'s factory. Everyone in Shenzhen wants one, to play Hong Kong pop songs.');
        await say('chan', 'Very good! Now, my shipment is stuck at the wharf. Lao Wu, the crane driver at Shekou on the east side, will tell you. Hurry, the ship sails tonight!');
        objective('Find Lao Wu at the container wharf (east).');
        marker('wu', '!');
        return;
      }
      await say('chan', 'Hong Kong is British until 1997, then it goes back to China. Everyone is nervous. Me? I am building factories on both sides. Business is business.');
    },
    async wu() {
      if (flag('yardDone')) { await say('wu', 'The ship is loaded. There is a reporter by the red board at the north of the zone. Everyone is talking about the visit.'); return; }
      if (!flag('quiz1Done')) { await say('wu', 'Wu. Busy. Read the sign.'); return; }
      if (api.progressOf('yard')) await say('wu', 'Back to the yard? Good.');
      else {
        await say('wu', 'You see that sign? "Time is money, efficiency is life." Five years ago, you could get in trouble for saying that in China. Now it is painted three meters high. The ship sails at eight. The trucks are boxed in. Clear the yard.');
        await astro('That billboard is real. It went up at Shekou in 1981, and it shocked people. {{container|Containers}} are what made this whole zone possible. This is the sliding-block puzzle from Baghdad: slide the boxes, free the truck.');
      }
      const r = await play('yard');
      if (r.exited) { await say('wu', 'Go. The containers will still be here. That is the problem.'); return; }
      flag('yardDone', true); marker('wu', null);
      artifact('A shipping label', 'A label for a container bound for Long Beach, California: "Made in China".');
      await say('wu', 'Loaded. Go north, to the red board. Ms. Liang from the newspaper is there.');
      objective('Find Ms. Liang at the red board (north).');
      marker('liang', '!');
    },
    async liang() {
      if (flag('finalDone')) { await say('liang', 'Thank you. My editor will love the story.'); return; }
      if (!flag('yardDone')) { await say('liang', 'Sorry, I am waiting for an interview.'); return; }
      if (!flag('lTalked')) {
        flag('lTalked', true);
        await say('liang', 'Liang, Shenzhen Special Zone Daily. This week Deng Xiaoping himself visited the zone. People here were nervous. In Beijing, some leaders say the zones are capitalism in disguise. Now he has seen it with his own eyes.');
        await astro('After the visit, Deng wrote an inscription: "Shenzhen\'s development and experience prove that our policy of establishing special economic zones is correct." Within months, China opened fourteen more coastal cities to foreign investment.');
        await astro('Serious notes. {{reformopening|Reform and opening}} lifted hundreds of millions of Chinese people out of poverty over the next decades. It also brought long factory hours, pollution, and huge inequality between the coast and the countryside. And the reforms were economic, not political: in 1989, protests for political reform centered on Tiananmen Square in Beijing were crushed by the army.');
        await astro('Ms. Liang is writing a quiz for her readers. Answer it, and you are in tomorrow\'s paper.');
      }
      const r = await play('final');
      if (r.exited) { await astro('Come back when you are ready.'); return; }
      flag('finalDone', true); marker('liang', null);
      artifact('Tomorrow\'s newspaper', 'A copy of the Shenzhen Special Zone Daily, with Deng\'s visit on the front page.');
      await astro('Shenzhen complete. You have seen how one fishing town became the factory of the world, and how a communist party embraced markets. Next: Nairobi, where women from every continent are meeting. The portal is south.');
      objective('Walk south to the time portal.');
      portal();
    },
    async lin() {
      await say('lin', 'Lin. I have fished this river for fifty years. My grandfather too. In the bad years, young men from here swam across to Hong Kong at night. Some drowned. Now? Now Hong Kong people swim over here, with money. The pond behind my house is going to be a road. They paid me well. But where do I fish?');
      await astro('Before 1980, many people from this area fled across the border to Hong Kong, by swimming or hiding on boats. The zone changed the direction of the flow. Old Lin\'s village is one of many swallowed by the new city.');
    },
    async dong() {
      if (flag('huntDone')) { await say('dong', 'All five! When I grow up, I will build a factory. No, a skyscraper. No, both!'); return; }
      if (flag('huntStarted')) { await say('dong', `You have found ${api.inventionsFound()} of 5! Use the radar. More bars means closer!`); return; }
      marker('dong', null);
      await say('dong', 'My uncle gave me five things from Hong Kong and I dropped them all around the building site! Can you find them?');
      await astro('Radar on. Five gadgets of the 1980s.');
      flag('huntStarted', true);
      api.startHunt();
    },
  };
}

export const QUIZ1 = {
  title: 'Shenzhen Round 1 · Reform and Opening',
  subtitle: 'Live from Uncle Chan\'s noodle stall, January 1984',
  time: 25,
  friend: { name: 'Xiao Fang' },
  questions: [
    { q: 'Who led China\'s economic reforms from 1978?', options: [{ t: 'Mao Zedong, in the last years before his death' }, { t: 'Deng Xiaoping', ok: true }, { t: 'Chiang Kai-shek, after returning from Taiwan' }, { t: 'Sun Yat-sen' }], why: 'Deng became paramount leader in 1978, two years after Mao\'s death.' },
    { q: 'What was a Special Economic Zone?', options: [{ t: 'A military zone on the border with the Soviet Union' }, { t: 'An area open to foreign investment and market rules', ok: true }, { t: 'A collective farm where peasants shared all land and tools' }, { t: 'A zone closed to all foreigners' }], why: '{{sez|SEZs}}: Shenzhen, Zhuhai, Shantou and Xiamen opened in 1980 to 1981.' },
    { q: 'Why was Shenzhen chosen as the first zone?', options: [{ t: 'It was next to Hong Kong, a source of capital and know-how', ok: true }, { t: 'It was already China\'s biggest industrial city, with steel mills and railways' }, { t: 'It had huge oil reserves offshore that foreign firms wanted to drill' }, { t: 'It was Deng\'s home town' }], why: 'Hong Kong, then British, was a world trading and financial hub just across the river.' },
    { q: 'Which BEST describes Reform and Opening Up?', options: [{ t: 'Market reforms and foreign trade, under continued Communist Party rule', ok: true }, { t: 'Full democracy with free elections and many political parties competing for power' }, { t: 'A return to the Great Leap Forward, with larger communes and backyard steel furnaces' }, { t: 'Closing China to all foreign trade' }], why: '{{reformopening|Reform and opening}}: economic change without political change.' },
    { q: 'Which earlier Maoist campaign had closed universities and attacked "capitalist roaders" like Deng?', options: [{ t: 'The Cultural Revolution', ok: true }, { t: 'The Hundred Flowers Campaign, which invited open criticism of the Party' }, { t: 'The Long March of 1934 and 1935' }, { t: 'The Taiping Rebellion of the 1850s' }], why: '1966 to 1976. Deng himself was purged twice.' },
    { q: 'Where did most of Shenzhen\'s factory workers come from?', options: [{ t: 'Rural villages across China', ok: true }, { t: 'Hong Kong, whose workers moved north for higher wages and better housing' }, { t: 'Japan, South Korea and Taiwan' }, { t: 'The Soviet Union and Mongolia' }], why: '{{migrantworker|Migrant workers}}, often young women, without city {{hukou|hukou}}.' },
    { q: 'In the countryside, Deng\'s "household responsibility system" let farmers…', options: [{ t: 'keep and sell crops they grew beyond a state quota', ok: true }, { t: 'own large estates and hire landless laborers to work them for a share of the crop' }, { t: 'stop farming and move to cities freely' }, { t: 'join the army instead of paying tax' }], why: 'Harvests rose fast, freeing labor and savings for industry.' },
    { q: 'Which BEST explains why foreign firms invested in Shenzhen?', options: [{ t: 'Cheap land and labor, low taxes, and access to world shipping', ok: true }, { t: 'China guaranteed them a monopoly on selling to all Chinese consumers' }, { t: 'Shenzhen already had the most educated and highly paid workforce in Asia' }, { t: 'The United Nations ordered rich countries to build factories there' }], why: '{{fdi|Foreign direct investment}} poured in from Hong Kong first, then Japan, Taiwan, the US and Europe.' },
  ],
};

export const QUIZ_FINAL = {
  title: 'Shenzhen Grand Final · The World\'s Factory',
  subtitle: 'With Ms. Liang, Shenzhen Special Zone Daily, January 1984',
  time: 30,
  friend: { name: 'Uncle Chan' },
  questions: [
    { q: 'Which BEST compares China\'s reforms with Gorbachev\'s reforms in the Soviet Union?', options: [{ t: 'China opened its economy but kept one-party rule; the USSR also opened politics, and broke up', ok: true }, { t: 'Both introduced multi-party democracy first, and then, much later, market reforms' }, { t: 'Both closed their economies to the West and returned to strict central planning' }, { t: 'Neither changed anything' }], why: 'Glasnost and perestroika in the 1980s; the USSR dissolved in 1991.' },
    { q: 'Which countries had already grown rich through export-led industry before China?', options: [{ t: 'South Korea, Taiwan, Hong Kong and Singapore', ok: true }, { t: 'Argentina, Brazil and Mexico, through import substitution behind high tariffs' }, { t: 'The Soviet Union and Eastern Europe' }, { t: 'Saudi Arabia, Iran and the Gulf states' }], why: 'The "Asian Tigers", following Japan, used {{exportled|export-led growth}}.' },
    { q: 'In the 1980s, Ronald Reagan and Margaret Thatcher promoted which economic ideas?', options: [{ t: 'Free markets, lower taxes, deregulation and privatization', ok: true }, { t: 'Nationalizing major industries and expanding state planning of the whole economy' }, { t: 'Leaving the world trading system and raising tariffs on all imports' }, { t: 'Abolishing all private property' }], why: 'Often called neoliberalism. Chile under Pinochet had tried similar policies from the 1970s.' },
    { q: 'What did China join in 2001 that tied it even more closely to the world economy?', options: [{ t: 'The World Trade Organization', ok: true }, { t: 'NATO, the Western military alliance' }, { t: 'The European Union, as an associate member' }, { t: 'OPEC' }], why: 'WTO membership lowered barriers to Chinese exports worldwide.' },
    { q: 'Which was a major effect of moving manufacturing to China and other low-wage countries?', options: [{ t: 'Cheaper goods worldwide, but lost factory jobs in many richer countries', ok: true }, { t: 'Factory wages in richer countries rose quickly because there was more competition for workers' }, { t: 'World trade fell sharply' }, { t: 'Shipping became more expensive' }], why: 'Outsourcing: winners and losers on both sides.' },
    { q: 'What made it cheap to ship goods from Shenzhen to the other side of the world?', options: [{ t: 'Standard shipping containers and huge container ships', ok: true }, { t: 'New railway lines from Shenzhen to every port in Europe, built by the Soviet Union' }, { t: 'A fleet of giant cargo airships that crossed the Pacific' }, { t: 'The reopening of the Silk Road caravans across Central Asia' }], why: '{{container|Containerization}} cut loading costs dramatically from the 1960s.' },
    { q: 'Which BEST describes a multinational corporation?', options: [{ t: 'A company that produces or sells in many countries', ok: true }, { t: 'A government agency owned jointly by the United Nations and the World Bank' }, { t: 'A trade union for workers of every nation' }, { t: 'A company that is owned by the government of one country' }], why: 'By the 1990s, many products were designed in one country, assembled in another and sold everywhere.' },
    { q: 'Which BEST describes a cost of China\'s rapid growth?', options: [{ t: 'Severe pollution and a wide gap between rich and poor', ok: true }, { t: 'A long recession and falling living standards for most Chinese people after 1984' }, { t: 'The end of all trade between China and the United States' }, { t: 'Mass emigration to the Soviet Union' }], why: 'Growth was fast but uneven, and the environment paid heavily.' },
    { source: { h: 'Source: Deng Xiaoping, speech of 1962, repeating a saying from his home province, Sichuan', text: '"It doesn\'t matter whether a cat is yellow or black, as long as it catches mice."' }, q: 'What does this saying suggest about Deng\'s approach to economics?', options: [{ t: 'Results matter more than ideology', ok: true }, { t: 'China should follow strict Marxist theory in every policy, whatever the results' }, { t: 'China should copy the United States exactly' }, { t: 'Farming should be abandoned' }], why: 'A famously pragmatic saying, often quoted later as "black or white".' },
    { source: { h: 'Same source', text: '"…as long as it catches mice."' }, q: 'How does this idea help explain the Special Economic Zones?', options: [{ t: 'Deng would use market methods if they made China richer', ok: true }, { t: 'Deng wanted to make China a capitalist democracy, like Britain or the United States' }, { t: 'Deng wanted to punish the south for supporting his rivals in the Party' }, { t: 'It has no connection to the zones' }], why: 'His critics called the zones capitalist; Deng judged them by results.' },
  ],
};

export function journal(state) {
  const f = state.flags;
  return [
    { done: f.boardsDone, started: true, name: 'Big puzzle: Circuit Boards', hint: 'Xiao Fang, outside the electronics factory (west).', game: 'boards' },
    { done: f.quiz1Done, started: f.boardsDone, name: 'Game show: Shenzhen Round 1', hint: f.boardsDone ? 'Uncle Chan, at the noodle stall (west of the road).' : 'Locked.', game: 'quiz1' },
    { done: f.yardDone, started: f.quiz1Done, name: 'Big puzzle: The Container Yard', hint: f.quiz1Done ? 'Lao Wu, at the container wharf (east).' : 'Locked.', game: 'yard' },
    { done: f.finalDone, started: f.yardDone, name: 'Grand Final: The World\'s Factory', hint: f.yardDone ? 'Ms. Liang, at the red board (north).' : 'Locked.', game: 'final' },
  ];
}
export const RESULTS = [['boards', 'Circuit Boards'], ['quiz1', 'Time Trivia Round 1'], ['yard', 'The Container Yard'], ['final', 'Grand Final: The World\'s Factory']];
export const LEARNED = 'After Mao, Deng Xiaoping launched {{reformopening|Reform and Opening Up}}: farmers could sell surplus crops, and {{sez|Special Economic Zones}} like Shenzhen welcomed {{fdi|foreign investment}}. Factories staffed by {{migrantworker|migrant workers}} made goods for export, shipped cheaply in {{container|containers}}, following the {{exportled|export-led}} path of the Asian Tigers. China grew rich fast and became "the world\'s factory", while the Communist Party kept political control. The costs were pollution, inequality and harsh working conditions.';

export const INVENTIONS = [
  { id: 'cassette', name: 'A cassette tape', ic: '📼', pos: [-26, -12], text: 'Cassette tapes of Hong Kong and Taiwanese pop music, especially Teresa Teng, spread across China in the early 1980s, often smuggled.' },
  { id: 'watch', name: 'A digital watch', ic: '⌚', pos: [24, -18], text: 'Cheap digital watches, made with tiny chips, were among the first electronics assembled in Shenzhen for export.' },
  { id: 'calc', name: 'A pocket calculator', ic: '🧮', pos: [-16, 15], text: 'Microchips made calculators cheap enough for every student by the 1980s. Shenzhen would become a world center of electronics.' },
  { id: 'tv', name: 'A color television', ic: '📺', pos: [23, 22], text: 'Color TVs were a dream purchase in 1980s China. Within a generation, Chinese firms were among the biggest TV makers in the world.' },
  { id: 'pager', name: 'A pager', ic: '📟', pos: [-26, 24], text: 'Pagers ("BP machines" in China) beeped with a phone number to call back. They were a status symbol for 1980s businesspeople, before mobile phones.' },
];
export const HUNT_HINT = 'Dongdong, the schoolboy, near the portal path on the south side.';
export const HUNT_DONE = { artifact: ['A box of 1980s gadgets', 'A cassette, a digital watch, a calculator, a color TV and a pager: the consumer electronics that Shenzhen would soon make for the whole world.'], kid: 'dong', bubble: 'All five! Dongdong will want to see these. Go and tell him.' };
