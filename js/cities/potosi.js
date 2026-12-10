// Level 4 · City 3: Potosí, Viceroyalty of Peru, 1600 CE
// AP World History: Modern, Topic 4.5 Maritime Empires Maintained and Developed (labor systems: the mita) and
// Topic 4.4 (silver and the global economy). Astro is serious about the mita.
// Structure: opening film → 2 big puzzles (Ore Carts, The Royal Fifth) + 2 game shows, plus the hunt.
import { buildPotosi } from './potosi-world.js';
import { oreCarts, royalFifth } from '../puzzles19.js';
import { quizShow } from '../quizshow.js';

export const buildWorld = buildPotosi;
export const MUSIC = { intro: 'audio/music/potosi-intro.mp3', walk: 'audio/music/potosi-walk.mp3' };
export const VOICES = { mateo: 210, host: 380, treasurer: 260, guaman: 180, azoguero: 240, kuraka: 200, francisco: 170, diego: 300, rosa: 480 };
export const LOWER = ['mita', 'silver', 'quinto', 'mercury', 'kuraka'];
export const NEXT = null;
export const START_HINT = 'The <b>!</b> marks your mission. Mateo, a mine worker, is outside the mine mouth on the east side of town.';
export const GAMES = { carts: p => oreCarts(p), fifth: p => royalFifth(p), quiz1: () => quizShow(QUIZ1), final: () => quizShow(QUIZ_FINAL) };
export const GAME_NAMES = { carts: 'Ore Carts', fifth: 'The Royal Fifth', quiz1: 'Time Trivia: Potosí Round 1', final: 'Time Trivia: Potosí Grand Final' };

export const WARDROBE = [
  { id: 'andean', name: 'Andean poncho and chullo', note: 'A woven wool poncho and a knitted cap with ear flaps. At 4,000 meters, nights are freezing all year.', boy: { shirt: 0xa8281c, pants: 0x3a2a1a, belt: 0xd4a017, hat: 'cap', hatColor: 0x2e6fb5 }, girl: { shirt: 0x2f8a4a, pants: 0xa8281c, robe: true, belt: 0xd4a017, hat: 'cap', hatColor: 0xa8281c, hair: 'braids' } },
  { id: 'azoguero', name: 'Mine owner', note: 'A Spanish cloak and a wide hat. Azogueros owned the refining mills and got mita workers assigned to them.', boy: { shirt: 0x1b1b1b, pants: 0x1b1b1b, robe: true, belt: 0xd4a017, hat: 'tall', hatColor: 0x1b1b1b }, girl: { shirt: 0x5a1a2a, pants: 0x1b1b1b, robe: true, belt: 0xd4a017, hat: 'headwrap', hatColor: 0x1b1b1b } },
  { id: 'miner', name: 'Miner', note: 'Rough wool clothes, a leather bag for ore, and a candle tied to the hand. Miners worked underground for days at a time.', boy: { shirt: 0x6a5a4a, pants: 0x3a2a1a, belt: 0x6b4423, hat: 'cap', hatColor: 0x6a5a4a }, girl: { shirt: 0x6a5a4a, pants: 0x3a2a1a, robe: true, belt: 0x6b4423, hat: 'cap', hatColor: 0x6a5a4a, hair: 'braids' } },
];

export const LEVEL = {
  id: 'L4-potosi',
  title: 'Level 4 · Transoceanic Connections',
  place: 'Potosí, Viceroyalty of Peru · 1600 CE',
  currency: { name: 'pesos', label: 'Silver pesos', glyph: '$', note: 'Pieces of eight. The "$" sign probably comes from the peso', rate: 8 },
  start: { x: 0, z: 19 },
  artifactsTotal: 5,
  cityName: 'Potosí',
};

export const GLOSSARY = {
  'mita': { term: 'Mita', def: 'A forced labor draft. The Inca used it for public works; the Spanish turned it into a system that sent one in seven adult men from Andean villages to work in the mines each year.', vi: 'chế độ lao dịch mita' },
  'silver': { term: 'Silver', def: 'The metal that tied the world economy together after 1550. Most of it came from Spanish America, and much of it ended up in China.', vi: 'bạc' },
  'quinto': { term: 'Royal fifth (quinto real)', def: 'The Spanish Crown\'s tax of 20 percent on all silver mined in its empire.', vi: 'thuế một phần năm của nhà vua' },
  'mercury': { term: 'Mercury amalgamation', def: 'A method of pulling silver out of crushed ore by mixing it with mercury. It made poor ore profitable, and poisoned the workers.', vi: 'phương pháp hỗn hống thủy ngân' },
  'kuraka': { term: 'Kuraka', def: 'An Andean local lord. Under Spanish rule, kurakas had to collect tribute and send their villagers to the mita.', vi: 'thủ lĩnh địa phương (kuraka)' },
  'minga': { term: 'Mingas', def: 'Wage workers in the mines, often men who stayed on after their mita service or came for pay.', vi: 'lao động làm thuê (minga)' },
  'toledo': { term: 'Viceroy Toledo', def: 'Francisco de Toledo, Viceroy of Peru 1569-1581. He reorganized the mita for Potosí and moved Andean people into new Spanish-style towns.', vi: 'Phó vương Toledo' },
  'mercantilism': { term: 'Mercantilism', def: 'The belief that a country gets rich by piling up gold and silver, exporting more than it imports, and using colonies for raw materials.', vi: 'chủ nghĩa trọng thương' },
  'inflation': { term: 'Inflation', def: 'Rising prices. So much American silver flowed into Europe and China that prices climbed, the "price revolution".', vi: 'lạm phát' },
  'singlewhip': { term: 'Single Whip Law', def: 'A Ming Chinese tax reform (1570s and 80s) requiring taxes to be paid in silver. China\'s hunger for silver pulled it across the world.', vi: 'phép Nhất điều tiên' },
};

export const CAST = {
  mateo: { name: 'Mateo', title: 'Mitayo: a forced laborer from near Lake Titicaca', look: { shirt: 0x6a5a4a, pants: 0x3a2a1a, hat: 'cap', hatColor: 0xa8281c, face: 'worried', skin: 0x9a6a44, belt: 0x6b4423 }, pos: [15.8, -1], face: -Math.PI / 2, marker: '!' },
  host: { name: 'Doña Bartola', title: 'Chicha seller, and game show host', look: { shirt: 0x2f8a4a, pants: 0xa8281c, robe: true, hat: 'tall', hatColor: 0x3a2a1a, face: 'grin', skin: 0x9a6a44, belt: 0xd4a017, hair: 'braids' }, pos: [0, -6], face: 0, marker: null },
  treasurer: { name: 'Don Francisco', title: 'Official of the royal treasury', look: { shirt: 0x1b1b1b, pants: 0x1b1b1b, hat: 'cap', hatColor: 0x1b1b1b, face: 'stern', belt: 0xd4a017 }, pos: [13.6, -5.2], face: 0, marker: null },
  guaman: { name: 'Guaman Poma', title: 'Felipe Guaman Poma de Ayala, Andean noble and writer', look: { shirt: 0x7a2a3a, pants: 0x3a2a1a, robe: true, hat: 'cap', hatColor: 0xd4a017, face: 'beard', skin: 0x9a6a44, belt: 0xd4a017 }, pos: [-7.6, -2.4], face: 0, marker: null },
  azoguero: { name: 'Don Pedro', title: 'Azoguero: owner of a mercury refining mill', look: { shirt: 0x1b1b1b, pants: 0x1b1b1b, robe: true, hat: 'tall', hatColor: 0x1b1b1b, face: 'smile', belt: 0xd4a017 }, pos: [-15.6, 0.8], face: Math.PI / 2, marker: null },
  kuraka: { name: 'Don Juan Colque', title: 'Kuraka of the Aymara people of Macha', look: { shirt: 0xa8281c, pants: 0x3a2a1a, hat: 'cap', hatColor: 0xd4a017, face: 'stern', skin: 0x9a6a44, belt: 0xd4a017 }, pos: [-11.6, 10.4], face: 0, marker: null },
  francisco: { name: 'Antón', title: 'Enslaved African worker at the mint', look: { shirt: 0xe8dcc0, pants: 0x6a5a3a, hat: 'none', face: 'worried', skin: 0x4a2e1c, belt: 0x6b4423 }, pos: [19.6, -5.2], face: 0, marker: null },
  diego: { name: 'Don Diego', title: 'Silver merchant from Lima', look: { shirt: 0x2e6fb5, pants: 0x1b1b1b, hat: 'cap', hatColor: 0x2e6fb5, face: 'smile', belt: 0xd4a017 }, pos: [5, 11.4], face: 0, marker: null },
  rosa: { name: 'Rosa', title: 'Llama herder', look: { shirt: 0xa8281c, pants: 0x2f8a4a, robe: true, hat: 'cap', hatColor: 0x2e6fb5, face: 'grin', hair: 'braids', skin: 0x9a6a44 }, pos: [2, 21], face: 0, marker: '?' },
};

export const OBJECTIVE_START = 'Find Mateo, the mine worker, outside the mine mouth on the east side of town.';

export const CINEMATIC = [
  { type: 'image', audio: 'audio/l4c/cine1.mp3', dur: 12.2, text: 'Potosí, 1600. Fifty-five years ago, a llama herder found silver on this red mountain. It is the richest silver mine the world has ever known.',
    imgs: [{ file: 'Capitulo-CIX.jpg', kb: 'zoomIn', contain: true, bg: '#e9dfc4', credit: 'The Cerro Rico of Potosí, the first picture of it printed in Europe, from Pedro Cieza de León, Crónica del Perú, Seville, 1553. Public domain.' }] },
  { type: 'image', audio: 'audio/l4c/cine2.mp3', dur: 8.4, text: 'Potosí now has more than 100,000 people, as many as London, four thousand meters above the sea.',
    imgs: [{ file: 'PMa BOL 108 Sucre.jpg', kb: 'panRight', contain: true, bg: '#1b1b1b', credit: 'The Cerro Rico and Imperial Town of Potosí, by Gaspar Miguel de Berrío, 1758. Public domain.' }] },
  { type: 'image', audio: 'audio/l4c/cine3.mp3', dur: 12.7, text: 'The work is done by Indigenous men, forced here by the mita, a labor draft. Every year thousands are marched from villages hundreds of kilometers away. Many never go home.',
    imgs: [{ file: 'Capitulo-CIX.jpg', kb: 'panDown', contain: true, bg: '#e9dfc4', credit: 'Cerro Rico of Potosí, 1553. Public domain.' }] },
  { type: 'image', audio: 'audio/l4c/cine4.mp3', dur: 12.2, text: 'The silver goes to Spain, to pay for its wars, and across the Pacific to China. Potosí\'s silver is building the first truly global economy.',
    imgs: [{ file: 'PMa BOL 108 Sucre.jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'Potosí, by Gaspar Miguel de Berrío, 1758. Public domain.' }] },
  { type: 'game', audio: 'audio/l4c/cine5.mp3', dur: 3.6, text: 'Welcome to Potosí, the silver mountain.',
    from: [0, 26, 44], to: [0, 9, 30], look: [0, 1, 19], lookTo: [0, 1, 19] },
];

export const INTRO = [
  { title: 'Welcome to Potosí', body: 'Tap <span class="term" data-k="mita">underlined words</span> for definitions and the Vietnamese.<br><br>The money here is the silver <b>peso</b>, the piece of eight. The "$" sign probably comes from it.', astro: 'Potosí was so rich that Spanish has a saying, "vale un Potosí": it is worth a Potosí. It was also called "the mouth of hell". Both are true. This city is about who does the work in an empire, and who gets the money. No jokes about the mine.' },
];

export function quests(api) {
  const { say, astro, flag, artifact, objective, marker, portal, play } = api;
  return {
    async mateo() {
      if (flag('cartsDone')) { await say('mateo', 'The quota is filled. Go and see Doña Bartola in the plaza. She will give you chicha and make you think.'); return; }
      if (api.progressOf('carts')) await say('mateo', 'Back to the carts? Thank you. The overseer is watching.');
      else {
        await say('mateo', 'I am Mateo, from a village by Lake Titicaca. Our {{kuraka}} had to send one man in seven to the {{mita}}. I walked here for two months with my wife and children. I must work here a whole year. If I do not fill my quota of ore, they take it from my pay, or beat me.');
        await astro('This is the {{mita}}: forced labor, reorganized by {{toledo|Viceroy Toledo}} in the 1570s. Mitayos got a tiny wage, too little to live on. Families often had to pay to replace men who died or ran away.');
        await astro('I will not make this fun. But we can help Mateo finish today\'s quota. Push each ore cart onto a mill platform. Carts can only be pushed, never pulled. You can leave and come back.');
      }
      const r = await play('carts');
      if (r.exited) { await say('mateo', 'Go and rest. I cannot.'); return; }
      flag('cartsDone', true); marker('mateo', null);
      artifact('Miner\'s candle', 'Workers went down with tallow candles tied to their thumbs. In the deep shafts, the air was hot, then they came up into freezing wind.');
      await say('mateo', 'The quota is done. Tonight I can sleep. Take this candle, I have another. Doña Bartola sells chicha in the plaza. Talk to her.');
      objective('Find Doña Bartola in the middle of the plaza.');
      marker('host', '!');
    },
    async host() {
      if (flag('cartsDone') && !flag('quiz1Done')) {
        await say('host', 'Ay, come, come! Miners, merchants, priests, and gentlemen who have never touched a shovel! Welcome to Astro\'s Time Trivia!');
        const r = await play('quiz1');
        if (r.exited) { await say('host', 'Running already? The air is thin up here, you know.'); return; }
        flag('quiz1Done', true); marker('host', null);
        artifact('A chicha jug', 'Chicha, a maize beer, was brewed and sold mostly by Indigenous women. Some became rich traders in Potosí\'s markets.');
        await say('host', 'You know your silver! Now, Don Francisco at the royal treasury needs a clever head for numbers.');
        objective('Find Don Francisco outside the royal treasury, north-east of the plaza.');
        marker('treasurer', '!');
        return;
      }
      await say('host', 'Travelers say the silver from this mountain could pave a road all the way to Spain. The miners say the road back would be paved with their bones. That one is not a joke, child.');
    },
    async treasurer() {
      if (flag('fifthDone')) { await say('treasurer', 'The accounts are closed. Don Felipe Guaman Poma is at the church door. He asked to meet you.'); return; }
      if (!flag('quiz1Done')) { await say('treasurer', 'The royal treasury. Business of the King. Come back later.'); return; }
      if (api.progressOf('fifth')) await say('treasurer', 'Back to the books? Good.');
      else {
        await say('treasurer', 'I collect the {{quinto|royal fifth}}: one bar in every five belongs to His Majesty. Every bar is weighed, stamped and written down. The books must balance to the last peso.');
        await astro('The Kakuro engine from New Julfa, with silver bars. Spain\'s kings spent this silver fast: on wars in Europe, and on debts to Genoese and German bankers. Spain went bankrupt several times anyway.');
      }
      const r = await play('fifth');
      if (r.exited) { await say('treasurer', 'Go. The silver does not count itself.'); return; }
      flag('fifthDone', true); marker('treasurer', null);
      artifact('A stamped silver bar', 'Each bar carried stamps showing its weight, purity and that the royal fifth had been paid. Unstamped silver was smuggled out anyway, in huge amounts.');
      await say('treasurer', 'Balanced! Don Felipe Guaman Poma wants to meet you at the church door. He writes letters to the King. Too many letters.');
      objective('Meet Guaman Poma at the church door, north-west of the plaza.');
      marker('guaman', '!');
    },
    async guaman() {
      if (flag('finalDone')) { await say('guaman', 'Go, and remember what you saw. Write it down. That is how the truth survives.'); return; }
      if (!flag('fifthDone')) { await say('guaman', 'I am writing. Later, please.'); return; }
      if (!flag('gTalked')) {
        flag('gTalked', true);
        await say('guaman', 'Felipe Guaman Poma de Ayala. My father served the Inca. I am writing a book to King Philip, a thousand pages with drawings, to tell him the truth: how his officials, priests and mine owners rob and abuse the people of this land.');
        await astro('Guaman Poma\'s "New Chronicle and Good Government" (finished about 1615) is one of the most important Indigenous sources from the colonial Americas. The King probably never read it. It was found in a Danish library in 1908.');
        await astro('Some numbers, plainly. Over the colonial period, perhaps hundreds of thousands of people died working at Potosí, from accidents, mercury, cold and disease. Andean villages lost so many men that whole communities collapsed.');
        await say('guaman', 'You have seen the mountain. Now let me see what you understood.');
      }
      const r = await play('final');
      if (r.exited) { await say('guaman', 'Go, then. Come back when you are ready.'); return; }
      flag('finalDone', true); marker('guaman', null);
      artifact('A page of Guaman Poma\'s book', 'A pen drawing of a mine official beating an Andean lord, with a caption to the King. A complaint, a history and a warning.');
      await astro('Potosí done. Now follow the silver across the Pacific, on the Manila galleon, to where it meets the silk of China. The portal is south, down the main street.');
      objective('Walk south to the time portal.');
      portal();
    },
    async azoguero() {
      await say('azoguero', 'Don Pedro, azoguero. Before {{mercury|mercury}}, the good ore was running out. Now we crush the poor ore in water mills, mix it with mercury and salt in the patio, and the silver comes out. A miracle!');
      await astro('Not a miracle for the workers who trampled that mercury mud barefoot. And the mercury came from Huancavelica, a mine so deadly it was called "the mine of death". Technology made Spain richer, and made the work more lethal.');
    },
    async kuraka() {
      await say('kuraka', 'I am Don Juan Colque, kuraka of my people. The Spanish say I must send my men to the mita, and collect their tribute. If too few go, I must pay for them from my own herds. I complain to the courts. Sometimes I win.');
      await astro('{{kuraka|Kurakas}} were caught in the middle: they kept some power by working with Spanish rule, and also fought it in the law courts. Andean people used Spanish courts a lot, and won cases more often than you might expect.');
    },
    async francisco() {
      await say('francisco', 'I am Antón. I was taken from Angola. They bought me in Buenos Aires and brought me up this mountain to work the mint presses, where the coins are struck. Many of us die from the cold up here.');
      await astro('Enslaved Africans worked in Potosí too, especially at the mint. Spanish America combined many labor systems: the mita, the encomienda, wage work, and African slavery. Topic 4.5 loves this comparison.');
    },
    async diego() {
      await say('diego', 'Don Diego, from Lima. My silver goes down by llama to the coast, by ship to Panama and on to Seville. But the best price? Manila. The Chinese will pay twice what silver is worth in Spain.');
      await astro('Ming China made people pay taxes in silver, the {{singlewhip|Single Whip}} reform, and China didn\'t mine much of its own. So silver flowed to China from Japan and America. In Europe, all that silver also fed {{inflation}}: the price revolution.');
    },
    async rosa() {
      if (flag('huntDone')) { await say('rosa', 'You found them ALL! My llamas are impressed. Llamas are hard to impress.'); return; }
      if (flag('huntStarted')) { await say('rosa', `You have found ${api.inventionsFound()} of 5! Use the radar. More bars means closer!`); return; }
      marker('rosa', null);
      await say('rosa', 'Kamisaraki! I herd llamas that carry the ore down from the mountain. Five things that make the silver city work are hidden around town. Will you find them with me?');
      await astro('Radar on. Five pieces of the silver machine.');
      flag('huntStarted', true);
      api.startHunt();
    },
  };
}

export const QUIZ1 = {
  title: 'Potosí Round 1 · The Silver Mountain',
  subtitle: 'Live from the plaza, Potosí, 1600',
  time: 25,
  friend: { name: 'Mateo' },
  questions: [
    { q: 'What was the mita?', options: [{ t: 'A forced labor draft of Indigenous Andean men', ok: true }, { t: 'A breed of llama used in the mines' }, { t: 'A silver coin minted in Potosí' }, { t: 'A Spanish treasure ship' }], why: 'The Spanish adapted the Inca {{mita}} into a brutal mining draft.' },
    { q: 'Where did the mita system originally come from?', options: [{ t: 'The Inca Empire, which used it for public works', ok: true }, { t: 'Spain, where peasants owed labor to their lords' }, { t: 'The Ottoman Empire, which drafted boys to serve' }, { t: 'Spain, where it was used in the mines of Castile' }], why: 'A continuity, with a change: the Spanish used it for private profit and the Crown.' },
    { q: 'What was the royal fifth?', options: [{ t: 'A 20 percent tax on silver for the Spanish Crown', ok: true }, { t: 'A fifth of all workers, sent to the mines' }, { t: 'A type of mine shaft with five tunnels' }, { t: 'A holiday held on the fifth day of each month' }], why: 'The {{quinto|quinto real}}.' },
    { q: 'Which substance did miners use to separate silver from ore?', options: [{ t: 'Mercury', ok: true }, { t: 'Gunpowder' }, { t: 'Salt water only' }, { t: 'Coal' }], why: '{{mercury|Mercury amalgamation}}: efficient, and poisonous.' },
    { q: 'Which country was the biggest final buyer of American silver?', options: [{ t: 'China', ok: true }, { t: 'England' }, { t: 'Mali' }, { t: 'Russia' }], why: 'Ming tax reforms demanded silver.' },
    { q: 'Which animal carried ore and goods in the Andes?', options: [{ t: 'The llama', ok: true }, { t: 'The camel' }, { t: 'The elephant' }, { t: 'The yak' }], why: 'Llama trains carried tons of ore every day.' },
    { q: 'What happened to prices in Europe as American silver poured in?', options: [{ t: 'They rose: inflation', ok: true }, { t: 'They fell sharply' }, { t: 'Nothing changed' }, { t: 'Money stopped being used' }], why: 'The price revolution of the 1500s.' },
    { q: 'How high is Potosí?', options: [{ t: 'About 4,000 meters above sea level', ok: true }, { t: 'At sea level, on the Pacific coast' }, { t: 'About 500 meters' }, { t: 'About 500 meters, in the low jungle' }], why: 'One of the highest cities in the world.' },
  ],
};

export const QUIZ_FINAL = {
  title: 'Potosí Grand Final · Labor and Silver',
  subtitle: 'Live from the church steps, with Guaman Poma watching',
  time: 30,
  friend: { name: 'Don Juan Colque' },
  questions: [
    { q: 'Which labor systems did Spanish America use?', options: [{ t: 'The mita, the encomienda, wage labor and African slavery', ok: true }, { t: 'Only free wage labor, paid in silver' }, { t: 'Only the slavery of Africans' }, { t: 'Factory work with machines' }], why: 'Topic 4.5: compare the systems.' },
    { q: 'How was the Spanish mita DIFFERENT from the Inca mita?', options: [{ t: 'It was used mainly for profit in mines, with deadly conditions', ok: true }, { t: 'It was voluntary, and men could leave whenever they wanted to' }, { t: 'Only Spaniards worked in it' }, { t: 'It paid very high wages, so workers came from all over Peru' }], why: 'Same name, different purpose and burden.' },
    { q: 'Why did Spain turn to forced labor for the mines?', options: [{ t: 'Mining was dangerous and few would do it voluntarily, and the population had collapsed', ok: true }, { t: 'Machines did all the work' }, { t: 'Indigenous people asked for it' }, { t: 'The pope required it, as a way of converting the Andean peoples to the Christian faith' }], why: 'Labor shortage plus profit motive.' },
    { q: 'What economic idea encouraged Spain to pile up silver?', options: [{ t: 'Mercantilism', ok: true }, { t: 'Communism' }, { t: 'Free trade (laissez-faire)' }, { t: 'Feudalism' }], why: '{{mercantilism|Mercantilism}}: wealth = precious metals.' },
    { q: 'Which BEST explains why so much silver ended up in China?', options: [{ t: 'China required taxes in silver and had high demand for it, while Europe wanted Chinese silk and porcelain', ok: true }, { t: 'Chinese merchants owned most of the mines at Potosí' }, { t: 'Silver was useless in Europe' }, { t: 'The Spanish king lived in China' }], why: 'The {{singlewhip|Single Whip}} and the silk trade.' },
    { q: 'What was a kuraka\'s role under Spanish rule?', options: [{ t: 'A local Andean leader who had to deliver tribute and mita workers', ok: true }, { t: 'A Spanish official sent to govern a province' }, { t: 'A ship captain on the galleons that carried silver to Spain' }, { t: 'A mine owner who paid wages to free workers' }], why: '{{kuraka|Kurakas}}: intermediaries, and sometimes resisters.' },
    { q: 'Which is a way Andean people RESISTED colonial demands?', options: [{ t: 'Suing in Spanish courts, fleeing, and later armed rebellion', ok: true }, { t: 'Moving to Spain to ask the king for help in person' }, { t: 'They never resisted, because the mita was popular' }, { t: 'Joining the Ottoman army' }], why: 'Resistance took many forms, including Túpac Amaru II\'s rebellion in 1780.' },
    { q: 'Which pair shows silver connecting the world?', options: [{ t: 'Potosí silver crossed the Pacific on the Manila galleons to buy Chinese goods', ok: true }, { t: 'Potosí silver was only used in Bolivia' }, { t: 'China sent silver to Potosí' }, { t: 'Silver went only to Africa, where it was used to buy gold and ivory on the coast' }], why: 'Next stop: Manila.' },
    { source: { h: 'Source: Guaman Poma de Ayala, letter to King Philip III, about 1615 (paraphrased)', text: '"In the mines the Indians are punished and hung by their feet... the mine owners do not pay them for their work. Because of this the Indians flee their towns, and the kingdom is being lost."' }, q: 'Guaman Poma\'s main PURPOSE in writing this was to...', options: [{ t: 'Persuade the King to reform abuses in the colonies', ok: true }, { t: 'Praise the mine owners for bringing wealth to Peru' }, { t: 'Advertise well-paid jobs in the mines of Potosí' }, { t: 'Describe silver chemistry' }], why: 'Purpose: a petition to the King.' },
    { source: { h: 'Same source', text: '"...the Indians flee their towns, and the kingdom is being lost."' }, q: 'Why might Guaman Poma argue that the KINGDOM is being lost?', options: [{ t: 'To convince the King that abuse hurts his own interests, not just the Indians', ok: true }, { t: 'Because England had invaded Peru and captured the silver mines of Potosí' }, { t: 'Because he wanted Spain to lose' }, { t: 'Because Potosí had run out of silver' }], why: 'Audience: he framed reform as good for the Crown.' },
  ],
};

export function journal(state) {
  const f = state.flags;
  return [
    { done: f.cartsDone, started: true, name: 'Big puzzle: Ore Carts', hint: 'Mateo, outside the mine mouth (east).', game: 'carts' },
    { done: f.quiz1Done, started: f.cartsDone, name: 'Game show: Potosí Round 1', hint: f.cartsDone ? 'Doña Bartola, middle of the plaza.' : 'Locked.', game: 'quiz1' },
    { done: f.fifthDone, started: f.quiz1Done, name: 'Big puzzle: The Royal Fifth', hint: f.quiz1Done ? 'Don Francisco, outside the royal treasury.' : 'Locked.', game: 'fifth' },
    { done: f.finalDone, started: f.fifthDone, name: 'Game show: Potosí Grand Final', hint: f.fifthDone ? 'Guaman Poma, at the church door.' : 'Locked.', game: 'final' },
  ];
}
export const RESULTS = [['carts', 'Ore Carts'], ['quiz1', 'Time Trivia Round 1'], ['fifth', 'The Royal Fifth'], ['final', 'Potosí Grand Final']];
export const LEARNED = 'Potosí\'s {{silver}} was mined by Indigenous men forced into the {{mita}}, a labor draft the Spanish adapted from the Inca, alongside wage workers ({{minga|mingas}}) and enslaved Africans. {{mercury|Mercury amalgamation}} raised output and poisoned workers. {{kuraka|Kurakas}} had to deliver labor, and Andean people resisted through courts, flight and writing, like Guaman Poma. The Crown took the {{quinto|royal fifth}}, following {{mercantilism}}. Silver caused {{inflation}} in Europe and flowed to China, which demanded it for taxes.';

export const INVENTIONS = [
  { id: 'stamp', name: 'The water-powered stamp mill', ic: '⚙️', pos: [4, -14], text: 'Water wheels lifted heavy hammers to crush ore. Potosí built dams and 20 artificial lakes to feed them.' },
  { id: 'mercury', name: 'A flask of mercury', ic: '🧪', pos: [-26, -15], text: 'Mercury from Huancavelica was mixed with crushed ore to pull out the silver. It was a royal monopoly, and deadly.' },
  { id: 'peso', name: 'The piece of eight', ic: '🪙', pos: [25, -12], text: 'The Spanish silver peso, worth 8 reales. It was legal money in the United States until 1857.' },
  { id: 'khipu', name: 'The mita khipu', ic: '🪢', pos: [-25.5, 14], text: 'Andean officials still kept records on khipus, knotted cords, including lists of who owed mita service.' },
  { id: 'llama', name: 'The llama train', ic: '🦙', pos: [20, 22], text: 'Thousands of llamas carried ore from the mountain and food up from the valleys. Without them, Potosí would have starved.' },
];
export const HUNT_HINT = 'Rosa, near the portal path on the south side.';
export const HUNT_DONE = { artifact: ['The silver machine', 'A mill, mercury, a coin, a khipu and a llama: Andean knowledge and European technology, joined to pull silver out of a mountain.'], kid: 'rosa', bubble: 'All five! Rosa will want to hear about this. Go and tell her.' };
