// Level 5 · City 4: Manchester, United Kingdom, 1842
// AP World History: Modern, Topics 5.3 to 5.9: the Industrial Revolution begins and spreads, technology, economic
// developments, reactions (Chartism, socialism), and society (child labor, cities, class).
// Structure: opening film → 2 big puzzles (The Line Shafts, Bales of Cotton) + 2 game shows, plus the hunt.
import { buildManchester } from './manchester-world.js';
import { lineShafts, balesOfCotton } from '../puzzles25.js';
import { quizShow } from '../quizshow.js';

export const buildWorld = buildManchester;
export const MUSIC = { intro: 'audio/music/manchester-intro.mp3', walk: 'audio/music/manchester-walk.mp3' };
export const VOICES = { fielden: 210, host: 400, murphy: 230, engels: 250, ellen: 470, ashworth: 190, mary: 360, billy: 480 };
export const LOWER = ['industrialrevolution', 'factory', 'urbanization', 'chartism', 'socialism'];
export const NEXT = null;
export const START_HINT = 'The <b>!</b> marks your mission. Tom Fielden, the engineman, is outside the big mill on the north-west side.';
export const GAMES = { shafts: p => lineShafts(p), bales: p => balesOfCotton(p), quiz1: () => quizShow(QUIZ1), final: () => quizShow(QUIZ_FINAL) };
export const GAME_NAMES = { shafts: 'The Line Shafts', bales: 'Bales of Cotton', quiz1: 'Time Trivia: Manchester Round 1', final: 'Time Trivia: Manchester Grand Final' };

export const WARDROBE = [
  { id: 'millworker', name: 'Mill worker', note: 'Clogs, a shawl over the head, and a pinafore. Mill workers walked to work before dawn when the factory bell rang.', boy: { shirt: 0x6a6a7a, pants: 0x3a3a4a, belt: 0x3a2a1a, hat: 'cap', hatColor: 0x3a3a4a }, girl: { shirt: 0x6a6a7a, pants: 0x3a3a4a, robe: true, belt: 0xf2ede0, hat: 'headwrap', hatColor: 0x5a4a6a } },
  { id: 'owner', name: 'Mill owner', note: 'A black frock coat and a top hat. Industrialists became the new rich, and the new political power.', boy: { shirt: 0x1b1b1b, pants: 0x3a3a3a, belt: 0xd4a017, hat: 'tall', hatColor: 0x1b1b1b }, girl: { shirt: 0x5a1a2a, pants: 0x3a1a2a, robe: true, belt: 0xd4a017, hat: 'headwrap', hatColor: 0x1b1b1b } },
  { id: 'navvy', name: 'Railway navvy', note: 'Moleskin trousers and a red neckerchief. Navvies dug the canals and railways by hand, many of them Irish.', boy: { shirt: 0xa8281c, pants: 0x8a7a5a, belt: 0x3a2a1a, hat: 'cap', hatColor: 0x6b4423 }, girl: { shirt: 0xa8281c, pants: 0x8a7a5a, belt: 0x3a2a1a, hat: 'cap', hatColor: 0x6b4423, hair: 'long' } },
];

export const LEVEL = {
  id: 'L5-manchester',
  title: 'Level 5 · Revolutions',
  place: 'Manchester, United Kingdom · 1842',
  currency: { name: 'shillings', label: 'Shillings', glyph: 's', note: '20 shillings make a pound. A spinner earned about 20 shillings a week; a child piecer about 3', rate: 1.2 },
  start: { x: 0, z: 19 },
  artifactsTotal: 5,
  cityName: 'Manchester',
};

export const GLOSSARY = {
  'industrialrevolution': { term: 'Industrial Revolution', def: 'The shift from hand production to machines powered by water, steam and coal, beginning in Britain around 1750.', vi: 'Cách mạng Công nghiệp' },
  'factory': { term: 'Factory system', def: 'Bringing workers and machines together in one building, with set hours, wages and strict discipline, instead of work at home.', vi: 'hệ thống nhà máy' },
  'urbanization': { term: 'Urbanization', def: 'The growth of cities as people moved from the countryside to work in factories. Manchester grew from about 25,000 people in 1770 to over 300,000 by 1850.', vi: 'đô thị hóa' },
  'chartism': { term: 'Chartism', def: 'A working-class movement (1838-1848) that demanded the vote for all men, secret ballots and other political reforms in the People\'s Charter.', vi: 'phong trào Hiến chương' },
  'socialism': { term: 'Socialism', def: 'The idea that workers or the community, not private owners, should control factories and share the wealth. Marx and Engels developed a revolutionary form, communism.', vi: 'chủ nghĩa xã hội' },
  'capitalism': { term: 'Capitalism', def: 'An economy where private owners run businesses for profit in free markets. Adam Smith described it; industrialization made it the dominant system.', vi: 'chủ nghĩa tư bản' },
  'middleclass': { term: 'Middle class', def: 'Factory owners, merchants, managers and professionals. Industrialization made them rich and politically powerful.', vi: 'tầng lớp trung lưu' },
  'workingclass': { term: 'Working class', def: 'People who earned wages in factories, mines and workshops, often in harsh conditions with long hours.', vi: 'giai cấp công nhân' },
  'coal': { term: 'Coal and iron', def: 'Britain had plenty of coal and iron near its ports, one big reason the Industrial Revolution began there.', vi: 'than và sắt' },
  'factoryacts': { term: 'Factory Acts', def: 'Laws limiting child labor. The 1833 Act banned children under 9 in textile mills and limited hours for older children. The 1842 Mines Act banned women and children under 10 from working underground.', vi: 'Đạo luật Nhà máy' },
};

export const CAST = {
  fielden: { name: 'Tom Fielden', title: 'Engineman at Murray\'s Mill', look: { shirt: 0x4a4a5a, pants: 0x2a2a3a, hat: 'cap', hatColor: 0x2a2a3a, face: 'grin', belt: 0x3a2a1a }, pos: [-10, -10], face: 0, marker: '!' },
  host: { name: 'Sally', title: 'Mill girl, and game show host', look: { shirt: 0x6a6a7a, pants: 0x3a3a4a, robe: true, hat: 'headwrap', hatColor: 0x5a4a6a, face: 'grin', belt: 0xf2ede0 }, pos: [0, -3], face: 0, marker: null },
  murphy: { name: 'Patrick Murphy', title: 'Irish laborer at the warehouse', look: { shirt: 0xa8281c, pants: 0x8a7a5a, hat: 'cap', hatColor: 0x6b4423, face: 'smile', belt: 0x3a2a1a }, pos: [7, 4], face: -Math.PI / 2, marker: null },
  engels: { name: 'Friedrich Engels', title: 'Son of a German mill owner, writer', look: { shirt: 0x2a2a3a, pants: 0x3a3a3a, hat: 'tall', hatColor: 0x1b1b1b, face: 'beard', belt: 0xd4a017 }, pos: [-10.4, 3], face: Math.PI / 2, marker: null },
  ellen: { name: 'Ellen', title: 'Piecer, age 10', look: { shirt: 0x8a8a8a, pants: 0x5a5a5a, robe: true, hat: 'none', face: 'worried', belt: 0xf2ede0, hair: 'braids' }, pos: [-3.6, -11], face: 0, marker: null },
  ashworth: { name: 'Mr. Ashworth', title: 'Mill owner', look: { shirt: 0x1b1b1b, pants: 0x3a3a3a, hat: 'tall', hatColor: 0x1b1b1b, face: 'stern', belt: 0xd4a017 }, pos: [6, -9.6], face: 0, marker: null },
  mary: { name: 'Mary', title: 'Chartist and weaver', look: { shirt: 0x2f6a3a, pants: 0x3a3a4a, robe: true, hat: 'headwrap', hatColor: 0xf2ede0, face: 'stern', belt: 0xd4a017 }, pos: [3, 11.4], face: 0, marker: null },
  billy: { name: 'Billy', title: 'Newspaper boy', look: { shirt: 0x6b4423, pants: 0x3a3a4a, hat: 'cap', hatColor: 0x3a3a4a, face: 'grin', belt: 0x3a2a1a }, pos: [2, 21], face: 0, marker: '?' },
};

export const OBJECTIVE_START = 'Find Tom Fielden, the engineman, outside the big mill on the north-west side.';

export const CINEMATIC = [
  { type: 'image', audio: 'audio/l5d/cine1.mp3', dur: 11.3, text: 'Manchester, 1842. Seventy years ago this was a market town. Now it is the world\'s first industrial city. People call it Cottonopolis.',
    imgs: [{ file: 'Cottonopolis1.jpg', kb: 'zoomIn', contain: true, bg: '#e9dfc4', credit: 'Manchester from Kersal Moor, engraving by Edward Goodall after William Wylde, 1850s. Public domain.' }] },
  { type: 'image', audio: 'audio/l5d/cine2.mp3', dur: 10.9, text: 'Steam engines drive thousands of machines that spin and weave cotton faster than any human hands. Britain is becoming the workshop of the world.',
    imgs: [{ file: 'Powerloom weaving in 1835.jpg', kb: 'panRight', contain: true, bg: '#e9dfc4', credit: 'Power loom weaving, from Edward Baines, History of the Cotton Manufacture in Great Britain, 1835. Public domain.' }] },
  { type: 'image', audio: 'audio/l5d/cine3.mp3', dur: 8.7, text: 'The workers are men, women and children. Children as young as nine work twelve-hour days among the moving machines.',
    imgs: [{ file: 'ChildLabourManchester.png', kb: 'zoomIn', contain: true, bg: '#e9dfc4', credit: 'Children in a Manchester cotton mill, from Frances Trollope\'s novel Michael Armstrong, the Factory Boy, 1840. Public domain.' }] },
  { type: 'image', audio: 'audio/l5d/cine4.mp3', dur: 11.8, text: 'This year a government report shocked the country: young children were pulling coal carts underground in the mines. Workers are starting to organize and demand their rights.',
    imgs: [{ file: 'Coaltub.png', kb: 'zoomIn', contain: true, bg: '#e9dfc4', credit: 'A child pulling a coal tub, from the Report of the Children\'s Employment Commission on mines, 1842. Public domain.' }] },
  { type: 'game', audio: 'audio/l5d/cine5.mp3', dur: 4.0, text: 'Welcome to Manchester, the workshop of the world.',
    from: [0, 26, 44], to: [0, 9, 30], look: [0, 1, 19], lookTo: [0, 1, 19] },
];

export const INTRO = [
  { title: 'Welcome to Manchester', body: 'Tap <span class="term" data-k="industrialrevolution">underlined words</span> for definitions and the Vietnamese.<br><br>The money here is the <b>shilling</b>: 20 make a pound. A skilled spinner earns about a pound a week. A ten-year-old piecer earns about three shillings.', astro: 'Cough. Sorry. The air here is mostly coal smoke. This city is the engine of a revolution that is not about kings or rights, but about machines, and it changed human life more than any other since farming. It also made some people very rich and many people very miserable. Both at once.' },
];

export function quests(api) {
  const { say, astro, flag, artifact, objective, marker, portal, play } = api;
  return {
    async fielden() {
      if (flag('shaftsDone')) { await say('fielden', 'She\'s running sweet. Go and see Sally in the square. She\'s got a quiz, and a loud voice.'); return; }
      if (api.progressOf('shafts')) await say('fielden', 'Back to the shafts? Mind your fingers.');
      else {
        await say('fielden', 'Tom Fielden, engineman. One steam engine in the basement drives every machine in this mill, through shafts and belts across the ceilings. The fitters have mucked it all up. Help me turn the shafts so the engine drives everything, and no shaft spins loose.');
        await astro('Steam engines, improved by James Watt from the 1760s, freed factories from rivers. Mills could now be built anywhere, next to {{coal|coal}}, canals and railways. That is why Manchester exploded.');
        await astro('A new puzzle! Tap tiles to turn them until every shaft connects back to the engine, with no loose ends. You can leave and come back.');
      }
      const r = await play('shafts');
      if (r.exited) { await say('fielden', 'Go and get some air. What there is of it.'); return; }
      flag('shaftsDone', true); marker('fielden', null);
      artifact('A spindle', 'A steel spindle from a spinning mule. One mule had over a thousand of them, all turning at once.');
      await say('fielden', 'Champion! Here, a spindle for luck. Now go and find Sally in the square.');
      objective('Find Sally, the mill girl, in the square.');
      marker('host', '!');
    },
    async host() {
      if (flag('shaftsDone') && !flag('quiz1Done')) {
        await say('host', 'Ey up! Spinners, weavers, piecers, and gentlemen who have never touched a bobbin! It\'s Astro\'s Time Trivia, and you\'ve got till the factory bell rings!');
        const r = await play('quiz1');
        if (r.exited) { await say('host', 'Off already? The overseer will fine you for that!'); return; }
        flag('quiz1Done', true); marker('host', null);
        artifact('A factory bell token', 'Workers were locked out if they arrived after the bell, and fined for lateness, for talking, even for opening a window.');
        await say('host', 'Not bad! Now Paddy Murphy at the warehouse needs a hand with the bales. He\'s by the big doors, east side.');
        objective('Find Patrick Murphy at the warehouse, east of the square.');
        marker('murphy', '!');
        return;
      }
      await say('host', 'Twelve hours a day, six days a week. Sunday I sleep. Monday, the bell again.');
    },
    async murphy() {
      if (flag('balesDone')) { await say('murphy', 'Grand job. There\'s a German fella at the Exchange, west side, asking questions about everybody. Engels, he\'s called. He wants to meet you.'); return; }
      if (!flag('quiz1Done')) { await say('murphy', 'Patrick Murphy. Busy. Come back later.'); return; }
      if (api.progressOf('bales')) await say('murphy', 'Back to the bales? Good.');
      else {
        await say('murphy', 'Paddy Murphy, from County Cork. There\'s no work at home, so here I am, shifting cotton. These bales came from America, off the ships at Liverpool. Push them onto the loading bays, but mind: you can\'t pull a bale, only push.');
        await astro('The Sokoban engine from Potosí, with bales of cotton. Most of that cotton was grown by enslaved people in the American South. Industrial Britain and plantation slavery were connected. A pattern worth remembering.');
      }
      const r = await play('bales');
      if (r.exited) { await say('murphy', 'Go on. The bales aren\'t going anywhere.'); return; }
      flag('balesDone', true); marker('murphy', null);
      artifact('A tuft of raw cotton', 'Raw cotton from Georgia, with the seeds taken out by an Eli Whitney cotton gin. The gin made slavery in the US more profitable, and it spread.');
      await say('murphy', 'Grand! Now, that German fella, Engels, is at the Exchange on the west side. He wants to meet you.');
      objective('Meet Friedrich Engels at the Royal Exchange (west).');
      marker('engels', '!');
    },
    async engels() {
      if (flag('finalDone')) { await say('engels', 'Go well. Read my book when it comes out. And Marx\'s. We are going to change the world. Or at least argue about it.'); return; }
      if (!flag('balesDone')) { await say('engels', 'Friedrich Engels. I am observing. Later.'); return; }
      if (!flag('eTalked')) {
        flag('eTalked', true);
        await say('engels', 'Friedrich Engels. My father owns a mill here, and sent me to learn the business. Instead I walk the slums with my friend Mary Burns. I am writing a book: The Condition of the Working Class in England. The owners grow rich; the workers live in filth and die young.');
        await astro('Engels and his friend Karl Marx would publish The Communist Manifesto in 1848. Their idea: the {{workingclass|working class}} would overthrow the owners and create a classless society. That is one strand of {{socialism}}, a reaction to industrial {{capitalism}}.');
        await astro('Other reactions: trade unions, the {{chartism|Chartists}}, reformers who passed the {{factoryacts|Factory Acts}}, and middle-class campaigners. Not everyone wanted revolution. Many wanted reform.');
        await say('engels', 'Now. Let us see whether you have understood what you have seen.');
      }
      const r = await play('final');
      if (r.exited) { await say('engels', 'Go and think. Come back.'); return; }
      flag('finalDone', true); marker('engels', null);
      artifact('Engels\'s notebook', 'Notes on the streets of Little Ireland: houses without drains, pigs in the yards, twenty people to a privy. They became the most famous chapter of his 1845 book.');
      await astro('Manchester done! Last stop of Level 5: Caracas, where Spain\'s American colonies are about to declare independence. The portal is south.');
      objective('Walk south to the time portal.');
      portal();
    },
    async ellen() {
      await say('ellen', 'I\'m Ellen. I\'m ten. I\'m a piecer: I mend the broken threads on the mule while it moves. I walk miles a day, up and down. My friend Annie got her hand caught. She can\'t work now.');
      await astro('No jokes here. Children were small, cheap and quick, and factory owners wanted them. The {{factoryacts|Factory Act of 1833}} banned children under nine from textile mills and limited hours for older ones, but many lied about their age.');
    },
    async ashworth() {
      await say('ashworth', 'Ashworth. I employ six hundred hands. I built them houses and a school. Workers who complain do not understand economics. And these Corn Laws keep bread dear, so I must pay higher wages! Free trade is the answer!');
      await astro('Industrialists were often reformers too, in their own interest. Manchester was home to the Anti-Corn Law League, which won free trade in 1846. "Manchester liberalism" meant free markets, small government, and low food prices.');
    },
    async mary() {
      await say('mary', 'I\'m Mary, a Chartist. This year we gave Parliament a petition, the People\'s Charter, with over three million signatures: votes for every man, secret ballots, pay for MPs, so working men can sit there. They threw it out. In August, we struck. They sent the soldiers.');
      await astro('The {{chartism|Chartists}} failed in the 1840s, but by 1918 Britain had adopted almost all their demands except annual Parliaments. And Mary notices something: the Charter asked votes for men, not women.');
    },
    async billy() {
      if (flag('huntDone')) { await say('billy', 'You found \'em all! Extra, extra! Read all about it!'); return; }
      if (flag('huntStarted')) { await say('billy', `You\'ve found ${api.inventionsFound()} of 5! Use the radar. More bars means closer!`); return; }
      marker('billy', null);
      await say('billy', 'Paper! Paper! Hello! I\'m Billy. Five inventions that made this city are hidden around the streets. Help me find \'em and I\'ll put you in the paper!');
      await astro('Radar on. Five machines and inventions of the industrial age.');
      flag('huntStarted', true);
      api.startHunt();
    },
  };
}

export const QUIZ1 = {
  title: 'Manchester Round 1 · Machines',
  subtitle: 'Live from the square, Manchester, 1842',
  time: 25,
  friend: { name: 'Tom Fielden' },
  questions: [
    { q: 'Where did the Industrial Revolution begin?', options: [{ t: 'Britain', ok: true }, { t: 'China' }, { t: 'France' }, { t: 'The United States' }], why: 'Around 1750.' },
    { q: 'Which is a reason it began in Britain?', options: [{ t: 'Coal and iron, capital from trade, colonies and markets, and a stable government', ok: true }, { t: 'Britain had the largest population in the world' }, { t: 'Britain had no colonies, so it had to make everything it needed at home' }, { t: 'It was the warmest country' }], why: '{{coal|Coal}}, capital, markets.' },
    { q: 'What did James Watt improve?', options: [{ t: 'The steam engine', ok: true }, { t: 'The printing press' }, { t: 'The telephone' }, { t: 'The light bulb' }], why: 'More efficient, in the 1760s and 70s.' },
    { q: 'Which industry led the early Industrial Revolution?', options: [{ t: 'Cotton textiles', ok: true }, { t: 'Motor cars' }, { t: 'Electrical goods' }, { t: 'Oil and gas' }], why: 'Spinning and weaving.' },
    { q: 'What is the factory system?', options: [{ t: 'Workers and machines gathered in one building with set hours and wages', ok: true }, { t: 'Work done at home by families' }, { t: 'Farming on large estates' }, { t: 'Trading in the market square on set days of the week, under rules made by the town' }], why: 'The {{factory|factory system}}.' },
    { q: 'What happened to cities like Manchester?', options: [{ t: 'They grew very fast, often with crowded, unhealthy housing', ok: true }, { t: 'They shrank, as workers left for farms' }, { t: 'They stayed about the same size as in 1700' }, { t: 'Everyone moved to the countryside' }], why: '{{urbanization|Urbanization}}.' },
    { q: 'Where did most of Manchester\'s raw cotton come from?', options: [{ t: 'The southern United States, grown by enslaved people', ok: true }, { t: 'Russia, where serfs grew it on estates' }, { t: 'Australia, where convicts picked it' }, { t: 'Farms in the north of England, near the mills' }], why: 'Industry and slavery were linked.' },
    { q: 'What opened between Liverpool and Manchester in 1830?', options: [{ t: 'The first intercity railway', ok: true }, { t: 'A canal to London' }, { t: 'A telegraph line' }, { t: 'A public gas works' }], why: 'Stephenson\'s Rocket won the trials in 1829.' },
  ],
};

export const QUIZ_FINAL = {
  title: 'Manchester Grand Final · Industrial Society',
  subtitle: 'Live from the Royal Exchange, with Friedrich Engels',
  time: 30,
  friend: { name: 'Mary' },
  questions: [
    { q: 'What was the main demand of the Chartists?', options: [{ t: 'The vote for all men, and secret ballots', ok: true }, { t: 'An end to all machines in the cotton mills' }, { t: 'A return to farming and the old village life' }, { t: 'Higher taxes on workers' }], why: '{{chartism|Chartism}}.' },
    { q: 'What did Marx and Engels argue in The Communist Manifesto (1848)?', options: [{ t: 'Workers would overthrow capitalism and create a classless society', ok: true }, { t: 'Factory owners should get more power' }, { t: 'Kings should return to power and protect the poor from the factory owners' }, { t: 'Machines should be destroyed' }], why: '{{socialism|Socialism}}, revolutionary version.' },
    { q: 'Which BEST describes a social effect of industrialization?', options: [{ t: 'A new middle class of owners and a large urban working class', ok: true }, { t: 'Everyone became equally rich' }, { t: 'Cities disappeared as people went back to their villages' }, { t: 'Nobles gained all power' }], why: '{{middleclass|Middle class}} and {{workingclass|working class}}.' },
    { q: 'What did the Factory Act of 1833 do?', options: [{ t: 'Banned young children from textile mills and limited hours for older ones', ok: true }, { t: 'Paid for new factories with government money' }, { t: 'Banned all machines that replaced the work of skilled adult spinners and weavers' }, { t: 'Gave factory workers the right to vote' }], why: '{{factoryacts|Factory Acts}}: reform from government.' },
    { q: 'How did the Industrial Revolution affect women\'s work?', options: [{ t: 'Many worked in mills for low wages, while middle-class women were expected to stay home', ok: true }, { t: 'Women were banned from all work' }, { t: 'Women earned more than men' }, { t: 'It had little effect, since women did not work for wages' }], why: 'Class shaped gender roles.' },
    { q: 'Which idea did Adam Smith and mill owners like Ashworth support?', options: [{ t: 'Free trade and free markets', ok: true }, { t: 'Communism, as described by Marx' }, { t: 'Mercantilism' }, { t: 'Feudalism, with land held from lords' }], why: 'Laissez-faire {{capitalism|capitalism}}.' },
    { q: 'Which was a way workers responded to industrial conditions?', options: [{ t: 'Forming trade unions and going on strike', ok: true }, { t: 'Moving to the colonies to become mill owners' }, { t: 'Refusing all wages and working only for food' }, { t: 'Joining the Mughal army' }], why: 'Topic 5.8: reactions.' },
    { q: 'How did industrialization connect Britain to other parts of the world?', options: [{ t: 'It needed raw materials like cotton and new markets for its goods', ok: true }, { t: 'It cut Britain off from the world' }, { t: 'It only affected Britain' }, { t: 'It ended all trade, since Britain now made everything itself' }], why: 'Leads straight into Level 6: imperialism.' },
    { source: { h: 'Source: Friedrich Engels, The Condition of the Working Class in England, 1845 (paraphrased)', text: '"In the district called Little Ireland... the cottages are old, dirty and of the smallest sort, the streets uneven, full of holes, and without drains... A horde of ragged women and children swarm about, as filthy as the pigs that live among the garbage heaps."' }, q: 'Engels\'s description is BEST used as evidence of...', options: [{ t: 'Poor living conditions for workers in industrial cities', ok: true }, { t: 'The wealth of Manchester\'s workers' }, { t: 'Clean, modern housing built for workers by the mill owners' }, { t: 'Life in the countryside' }], why: 'A key source on urbanization.' },
    { source: { h: 'Same source', text: '"...Engels was the son of a wealthy German mill owner, and a socialist..."' }, q: 'How might Engels\'s point of view affect how historians use this source?', options: [{ t: 'As a socialist, he wanted to show capitalism\'s harm, so historians compare it with other evidence', ok: true }, { t: 'It means the source is useless' }, { t: 'It means every detail is exaggerated' }, { t: 'It has no effect, because he was an eyewitness' }], why: 'Point of view: reliable observation, with a purpose.' },
  ],
};

export function journal(state) {
  const f = state.flags;
  return [
    { done: f.shaftsDone, started: true, name: 'Big puzzle: The Line Shafts', hint: 'Tom Fielden, outside the big mill (north-west).', game: 'shafts' },
    { done: f.quiz1Done, started: f.shaftsDone, name: 'Game show: Manchester Round 1', hint: f.shaftsDone ? 'Sally, in the square.' : 'Locked.', game: 'quiz1' },
    { done: f.balesDone, started: f.quiz1Done, name: 'Big puzzle: Bales of Cotton', hint: f.quiz1Done ? 'Patrick Murphy, at the warehouse (east).' : 'Locked.', game: 'bales' },
    { done: f.finalDone, started: f.balesDone, name: 'Game show: Manchester Grand Final', hint: f.balesDone ? 'Friedrich Engels, at the Royal Exchange (west).' : 'Locked.', game: 'final' },
  ];
}
export const RESULTS = [['shafts', 'The Line Shafts'], ['quiz1', 'Time Trivia Round 1'], ['bales', 'Bales of Cotton'], ['final', 'Manchester Grand Final']];
export const LEARNED = 'The {{industrialrevolution|Industrial Revolution}} began in Britain, powered by {{coal|coal}}, steam and cotton. The {{factory|factory system}} and fast {{urbanization}} created a rich {{middleclass|middle class}} and a large {{workingclass|working class}} living in harsh conditions, including child workers. People reacted with trade unions, {{chartism|Chartism}}, the {{factoryacts|Factory Acts}}, and new ideas like {{socialism}}, as industrial {{capitalism}} spread, tied to slave-grown cotton and global markets.';

export const INVENTIONS = [
  { id: 'mule', name: 'The spinning mule', ic: '🧶', pos: [-24, -6], text: 'Samuel Crompton\'s mule (1779) spun fine, strong thread. Steam-powered mules ran hundreds of spindles each.' },
  { id: 'rocket', name: 'Stephenson\'s Rocket', ic: '🚂', pos: [25, 12], text: 'The locomotive that won the Rainhill Trials in 1829 and ran on the Liverpool and Manchester Railway, opened in 1830.' },
  { id: 'gas', name: 'Gas lighting', ic: '💡', pos: [6, 16], text: 'Coal gas lit mills and streets from the early 1800s, so factories could run before dawn and after dark.' },
  { id: 'stamp', name: 'The Penny Black', ic: '✉️', pos: [-12, 24.4], text: 'The world\'s first postage stamp, 1840. Anyone could now send a letter anywhere in Britain for one penny.' },
  { id: 'guardian', name: 'The Manchester Guardian', ic: '📰', pos: [14, -6], text: 'A newspaper founded in 1821 after the Peterloo Massacre, when cavalry charged a peaceful crowd demanding reform. It is still published today.' },
];
export const HUNT_HINT = 'Billy, the newspaper boy, near the portal path on the south side.';
export const HUNT_DONE = { artifact: ['Inventions of Cottonopolis', 'A mule, a locomotive, a gas lamp, a stamp and a newspaper. Machines, speed and information.'], kid: 'billy', bubble: 'All five! Billy will want to hear about this. Go and tell him.' };
