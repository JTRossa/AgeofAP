// Level 5 · City 1: Philadelphia, British North America, July 1776 CE
// AP World History: Modern, Topic 5.1 The Enlightenment and Topic 5.2 Nationalism and Revolutions (the American Revolution)
// Structure: opening film → 2 big puzzles (Committees of Correspondence, Franklin's Lightning Rods) + 2 game shows, plus the hunt.
import { buildPhiladelphia } from './philadelphia-world.js';
import { lightningRods, committeesOfCorrespondence } from '../puzzles22.js';
import { quizShow } from '../quizshow.js';

export const buildWorld = buildPhiladelphia;
export const MUSIC = { intro: 'audio/music/philadelphia-intro.mp3', walk: 'audio/music/philadelphia-walk.mp3' };
export const VOICES = { bissell: 230, host: 380, franklin: 170, jefferson: 210, hemings: 190, betsy: 400, loyalist: 250, whiteeyes: 180, tom: 470 };
export const LOWER = ['enlightenment', 'naturalrights', 'socialcontract', 'loyalist', 'popular'];
export const NEXT = null;
export const START_HINT = 'The <b>!</b> marks your mission. Israel Bissell, a post rider, is just west of the main street, south of the State House.';
export const GAMES = { post: p => committeesOfCorrespondence(p), rods: p => lightningRods(p), quiz1: () => quizShow(QUIZ1), final: () => quizShow(QUIZ_FINAL) };
export const GAME_NAMES = { post: 'Committees of Correspondence', rods: 'Franklin\'s Lightning Rods', quiz1: 'Time Trivia: Philadelphia Round 1', final: 'Time Trivia: Philadelphia Grand Final' };

export const WARDROBE = [
  { id: 'delegate', name: 'Delegate to Congress', note: 'A long waistcoat, a coat with big cuffs, knee breeches, stockings and a tricorn hat.', boy: { shirt: 0x3a2a5a, pants: 0x1b1b1b, belt: 0xd4a017, hat: 'cap', hatColor: 0x1b1b1b }, girl: { shirt: 0x5a7a9a, pants: 0xe8dcc0, robe: true, belt: 0xf2ede0, hat: 'headwrap', hatColor: 0xf2ede0 } },
  { id: 'continental', name: 'Continental soldier', note: 'The blue coat with buff facings of the Continental Army. Many soldiers had no uniform at all.', boy: { shirt: 0x1f3a7a, pants: 0xe8dcc0, belt: 0xf2ede0, hat: 'cap', hatColor: 0x1b1b1b }, girl: { shirt: 0x1f3a7a, pants: 0xe8dcc0, belt: 0xf2ede0, hat: 'cap', hatColor: 0x1b1b1b, hair: 'long' } },
  { id: 'quaker', name: 'Quaker', note: 'Plain grey or brown clothes, no decoration. Quakers founded Pennsylvania; many were pacifists, and many spoke out against slavery.', boy: { shirt: 0x6a6a6a, pants: 0x4a4a4a, belt: 0x4a4a4a, hat: 'cap', hatColor: 0x4a4a4a }, girl: { shirt: 0x6a6a6a, pants: 0x6a6a6a, robe: true, belt: 0xf2ede0, hat: 'headwrap', hatColor: 0xf2ede0 } },
];

export const LEVEL = {
  id: 'L5-philadelphia',
  title: 'Level 5 · Revolutions',
  place: 'Philadelphia, British North America · July 1776',
  currency: { name: 'Continental dollars', label: 'Continental dollars', glyph: '$', note: 'Paper money printed by Congress to pay for the war. By 1780 it was nearly worthless', rate: 0.2 },
  start: { x: 0, z: 19 },
  artifactsTotal: 5,
  cityName: 'Philadelphia',
};

export const GLOSSARY = {
  'enlightenment': { term: 'The Enlightenment', def: 'An 18th-century movement that used reason and science to question tradition, religion and absolute monarchy.', vi: 'phong trào Khai sáng' },
  'naturalrights': { term: 'Natural rights', def: 'John Locke\'s idea that every person is born with rights to life, liberty and property, which no government may take away.', vi: 'quyền tự nhiên' },
  'socialcontract': { term: 'Social contract', def: 'The idea that government gets its power from the consent of the people, and the people may change it if it breaks the deal.', vi: 'khế ước xã hội' },
  'popular': { term: 'Popular sovereignty', def: 'The belief that power comes from the people, not from a king or God.', vi: 'chủ quyền nhân dân' },
  'loyalist': { term: 'Loyalists', def: 'Colonists who stayed loyal to the British king. Perhaps one in five colonists; tens of thousands left for Canada and Britain after the war.', vi: 'phe Bảo hoàng' },
  'declaration': { term: 'Declaration of Independence', def: 'The statement adopted on July 4, 1776, announcing that the thirteen colonies were independent, and listing their complaints against King George III.', vi: 'Tuyên ngôn Độc lập' },
  'taxation': { term: 'No taxation without representation', def: 'The colonists\' complaint that Parliament taxed them though they elected no members of Parliament.', vi: 'không đóng thuế nếu không có đại diện' },
  'sevenyears': { term: 'Seven Years\' War', def: 'A global war (1756-1763) between Britain and France. Britain won but went deep into debt, and then taxed its colonies.', vi: 'Chiến tranh Bảy năm' },
  'montesquieu': { term: 'Separation of powers', def: 'Montesquieu\'s idea of splitting government into branches (making laws, carrying them out, judging) so no one has too much power.', vi: 'tam quyền phân lập' },
};

export const CAST = {
  bissell: { name: 'Israel Bissell', title: 'Post rider for the patriots', look: { shirt: 0x6b4423, pants: 0xe8dcc0, hat: 'cap', hatColor: 0x1b1b1b, face: 'grin', belt: 0x3a2a1a }, pos: [-4.4, -1], face: Math.PI / 2, marker: '!' },
  host: { name: 'Mrs. Hannah', title: 'Keeper of a coffeehouse, and game show host', look: { shirt: 0x7a2a3a, pants: 0xe8dcc0, robe: true, hat: 'headwrap', hatColor: 0xf2ede0, face: 'grin', belt: 0xf2ede0 }, pos: [0, -6], face: 0, marker: null },
  franklin: { name: 'Benjamin Franklin', title: 'Printer, scientist and delegate, age 70', look: { shirt: 0x6b4423, pants: 0x6b4423, hat: 'none', face: 'smile', belt: 0x3a2a1a, hair: 'long', hairColor: 0xd8d8d8 }, pos: [6.6, -3], face: -Math.PI / 2, marker: null },
  jefferson: { name: 'Thomas Jefferson', title: 'Delegate from Virginia, author of the Declaration', look: { shirt: 0x8a3a2a, pants: 0xe8dcc0, hat: 'none', face: 'stern', belt: 0xf2ede0, hair: 'long', hairColor: 0xb8582a }, pos: [1.4, -12.6], face: 0, marker: null },
  hemings: { name: 'Robert Hemings', title: 'Enslaved valet of Thomas Jefferson', look: { shirt: 0x3a4a5a, pants: 0x3a3a3a, hat: 'none', face: 'stern', skin: 0x6a4228, belt: 0x3a2a1a }, pos: [4.4, -9.4], face: 0, marker: null },
  betsy: { name: 'Betsy Ross', title: 'Upholsterer and seamstress', look: { shirt: 0x2e5fa8, pants: 0xe8dcc0, robe: true, hat: 'headwrap', hatColor: 0xf2ede0, face: 'smile', belt: 0xa8281c }, pos: [-4.6, 10], face: Math.PI / 2, marker: null },
  loyalist: { name: 'Mr. Galloway', title: 'A wealthy Loyalist', look: { shirt: 0xa8281c, pants: 0x1b1b1b, hat: 'cap', hatColor: 0x1b1b1b, face: 'stern', belt: 0xd4a017 }, pos: [-11, -6], face: Math.PI / 2, marker: null },
  whiteeyes: { name: 'White Eyes', title: 'Koquethagechton, a leader of the Lenape (Delaware) nation', look: { shirt: 0xa8281c, pants: 0x6b4423, hat: 'none', face: 'stern', skin: 0x9a6a44, belt: 0xd4a017, hair: 'long' }, pos: [15.6, -5], face: -Math.PI / 2, marker: null },
  tom: { name: 'Tom', title: 'Printer\'s apprentice, age 12', look: { shirt: 0xe8dcc0, pants: 0x6b4423, hat: 'cap', hatColor: 0x6b4423, face: 'grin', belt: 0x3a2a1a }, pos: [2, 21], face: 0, marker: '?' },
};

export const OBJECTIVE_START = 'Find Israel Bissell, the post rider, west of the main street, south of the State House.';

export const CINEMATIC = [
  { type: 'image', audio: 'audio/l5a/cine1.mp3', dur: 11.5, text: 'Philadelphia, July 1776. In the Pennsylvania State House, delegates from thirteen British colonies have just voted to declare independence.',
    imgs: [{ file: 'Declaration of Independence (1819), by John Trumbull.jpg', kb: 'zoomIn', contain: true, bg: '#2a2a2a', credit: 'Declaration of Independence, by John Trumbull, painted 1818. United States Capitol. Public domain.' }] },
  { type: 'image', audio: 'audio/l5a/cine2.mp3', dur: 13.0, text: 'Enlightenment ideas fill the air. Thomas Paine\'s pamphlet, Common Sense, printed here in January, has sold over a hundred thousand copies. It says kings are a bad idea.',
    imgs: [{ file: 'Commonsense.jpg', kb: 'zoomIn', contain: true, bg: '#e9dfc4', credit: 'Title page of Common Sense, by Thomas Paine, Philadelphia, 1776. Public domain.' }] },
  { type: 'image', audio: 'audio/l5a/cine3.mp3', dur: 12.7, text: 'The Declaration says all men are created equal, with rights to life, liberty and the pursuit of happiness. And that governments get their power from the consent of the governed.',
    imgs: [{ file: 'Benjamin Franklin by Joseph Siffrein Duplessis.jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'Benjamin Franklin, who helped edit the Declaration, by Joseph Siffred Duplessis, about 1785. Public domain.' }] },
  { type: 'image', audio: 'audio/l5a/cine4.mp3', dur: 14.9, text: 'But one in five people in these colonies is enslaved. Thomas Jefferson, who wrote those words, enslaves more than a hundred people. Women cannot vote. So ask yourself: freedom for whom?',
    imgs: [{ file: 'Declaration of Independence (1819), by John Trumbull.jpg', kb: 'panRight', contain: true, bg: '#2a2a2a', credit: 'Declaration of Independence, by John Trumbull. Public domain.' }] },
  { type: 'game', audio: 'audio/l5a/cine5.mp3', dur: 4.5, text: 'Welcome to Philadelphia, in the year of independence.',
    from: [0, 26, 44], to: [0, 9, 30], look: [0, 1, 19], lookTo: [0, 1, 19] },
];

export const INTRO = [
  { title: 'Welcome to Philadelphia', body: 'Tap <span class="term" data-k="enlightenment">underlined words</span> for definitions and the Vietnamese.<br><br>The money here is the <b>Continental dollar</b>, paper money printed by Congress. Enjoy it while it is worth something. By 1780, people will say useless things are "not worth a Continental".', astro: 'Level 5! The Age of Revolutions. Big words this level: liberty, equality, rights. I like them too. But every time you hear one, ask: whose liberty? Whose rights? Philadelphia is the perfect place to start asking.' },
];

export function quests(api) {
  const { say, astro, flag, artifact, objective, marker, portal, play } = api;
  return {
    async bissell() {
      if (flag('postDone')) { await say('bissell', 'The news is riding! Go and get a coffee from Mrs. Hannah in the square. She hears everything first.'); return; }
      if (api.progressOf('post')) await say('bissell', 'Back to the post roads? Good. My horse is ready.');
      else {
        await say('bissell', 'Israel Bissell! Last year I rode from Watertown to Philadelphia in five days, shouting that the British had fired on our militia at Lexington. Now Congress has declared independence, and every town must hear it. We need the post roads linked up.');
        await astro('From 1772, {{taxation|angry colonists}} formed Committees of Correspondence to share news between towns and colonies. A network of letters turned local protests into a continental revolution.');
        await astro('The Hashi puzzle from Cusco and Venice, now with post roads between towns. You can leave and come back.');
      }
      const r = await play('post');
      if (r.exited) { await say('bissell', 'Rest your legs. The horse will rest his.'); return; }
      flag('postDone', true); marker('bissell', null);
      artifact('A committee letter', 'A letter from the Boston Committee of Correspondence, sealed with red wax, warning other towns about British troops.');
      await say('bissell', 'Every colony linked! Now go and see Mrs. Hannah in the square. She runs a coffeehouse, and a quiz.');
      objective('Find Mrs. Hannah in the square, south of the State House.');
      marker('host', '!');
    },
    async host() {
      if (flag('postDone') && !flag('quiz1Done')) {
        await say('host', 'Ladies and gentlemen, patriots and Loyalists, and that delegate from Rhode Island who has been asleep since June! Coffee, not tea, of course. Welcome to Astro\'s Time Trivia!');
        const r = await play('quiz1');
        if (r.exited) { await say('host', 'Leaving? More coffee for me.'); return; }
        flag('quiz1Done', true); marker('host', null);
        artifact('A coffee cup', 'After the Boston Tea Party, drinking tea became unpatriotic. Americans switched to coffee, and many never switched back.');
        await say('host', 'Bravo! Now, Dr. Franklin is outside his print shop, east of the square. He needs a clever helper for an experiment.');
        objective('Find Benjamin Franklin outside his print shop, east of the square.');
        marker('franklin', '!');
        return;
      }
      await say('host', 'They say King George is so angry he cannot sleep. Good. Neither can we, it is too hot in this city.');
    },
    async franklin() {
      if (flag('rodsDone')) { await say('franklin', 'Splendid. Mr. Jefferson is at the State House door. He has been rewriting the same document for weeks. Congress cut a quarter of it, and he is still sulking.'); return; }
      if (!flag('quiz1Done')) { await say('franklin', 'Benjamin Franklin. I am thinking. Come back when I am not.'); return; }
      if (api.progressOf('rods')) await say('franklin', 'Back to the rooftops? Excellent.');
      else {
        await say('franklin', 'Benjamin Franklin, printer. Once I proved that lightning is electricity, with a kite and a key. Now every roof in town wants one of my lightning rods. But the rods must be arranged just so. Help me plan them.');
        await astro('Franklin was a celebrity of the {{enlightenment|Enlightenment}}, famous in Europe for his science. Reason and experiment could improve life: that was the Enlightenment\'s big promise.');
        await astro('A new puzzle: Skyscrapers. Each row and column has one rod of each height. The edge numbers say how many rods you can see from there. Taller rods hide shorter ones.');
      }
      const r = await play('rods');
      if (r.exited) { await say('franklin', 'Go. Early to bed and early to rise, as I always say. I rarely do it.'); return; }
      flag('rodsDone', true); marker('franklin', null);
      artifact('A Leyden jar', 'A glass jar that stored electricity, used in Franklin\'s experiments. Touch it wrongly and you get a nasty shock.');
      await say('franklin', 'Electrifying work! Now go and meet Mr. Jefferson at the State House door. He wants to test your knowledge, and his patience is thinner than mine.');
      objective('Meet Thomas Jefferson at the door of the State House (north).');
      marker('jefferson', '!');
    },
    async jefferson() {
      if (flag('finalDone')) { await say('jefferson', 'Go, and carry these ideas with you. The world will need them, even if we do not live up to them.'); return; }
      if (!flag('rodsDone')) { await say('jefferson', 'I am busy with the Congress. Later.'); return; }
      if (!flag('jTalked')) {
        flag('jTalked', true);
        await say('jefferson', 'Thomas Jefferson, of Virginia. I borrowed from John Locke: life, liberty and the pursuit of happiness. Governments are made by the people, and when a government destroys those rights, the people may abolish it.');
        await astro('That is Locke\'s {{naturalrights|natural rights}} and the {{socialcontract|social contract}}, turned into a declaration of war. These ideas would travel: to France, to Haiti, to Latin America, and far beyond.');
        await astro('Serious note. Jefferson\'s first draft blamed King George for the slave trade. Congress cut it, partly to keep South Carolina and Georgia on side. Jefferson held over 600 people in slavery in his lifetime, and freed only a handful.');
        await say('jefferson', 'Now. Congress wants to know you understand our cause.');
      }
      const r = await play('final');
      if (r.exited) { await say('jefferson', 'Very well. Return when you are ready.'); return; }
      flag('finalDone', true); marker('jefferson', null);
      artifact('A printed copy of the Declaration', 'One of about 200 copies printed by John Dunlap on the night of July 4, 1776, and sent to every colony.');
      await astro('Philadelphia done! The war will last until 1783, and France will help win it. Which is ironic, because next we go to Paris, where the same ideas are about to blow up the French king. Portal is south.');
      objective('Walk south to the time portal.');
      portal();
    },
    async hemings() {
      await say('hemings', 'I am Robert Hemings. I came here with Mr. Jefferson from Monticello. I shave him, I carry his letters, I hear every word about liberty. I belong to him. My sister\'s children belong to him too.');
      await astro('No jokes. About 500,000 enslaved people lived in the thirteen colonies in 1776. Robert Hemings later bought his own freedom in 1794. The British promised freedom to enslaved people who joined their side, and thousands did.');
    },
    async betsy() {
      await say('betsy', 'Betsy Ross, upholsterer. My husband died this year, in the militia. I sew flags for the navy now, and curtains, and mattresses. A widow must work.');
      await astro('The famous story that Betsy Ross sewed the first Stars and Stripes for George Washington was told by her grandson in 1870, with no other evidence. Historians think it is probably a legend. Always check your sources!');
    },
    async loyalist() {
      await say('loyalist', 'Galloway. I sat in the First Continental Congress. I wanted a compromise with Britain, not this madness. Independence? We will be crushed by the greatest navy on Earth, and ruled by mobs.');
      await astro('Not everyone wanted independence. {{loyalist|Loyalists}} were perhaps a fifth of the colonists. Joseph Galloway really did flee to Britain. Revolutions are also civil wars.');
    },
    async whiteeyes() {
      await say('whiteeyes', 'I am Koquethagechton. The English call me White Eyes. I speak for the Lenape. I have come to tell your Congress: we want peace, and to keep our lands. Your king at least drew a line and told settlers to stay east of the mountains. What will your new nation promise?');
      await astro('The Proclamation of 1763 tried to stop settlers moving west of the Appalachians, and settlers hated it. In 1778 White Eyes signed a treaty with the United States that even talked of a Native state. He died that year, probably killed by American militiamen. The promise was never kept.');
    },
    async tom() {
      if (flag('huntDone')) { await say('tom', 'You found them all! My master says knowledge should be free, like Dr. Franklin says. Then he charges for the newspaper.'); return; }
      if (flag('huntStarted')) { await say('tom', `You have found ${api.inventionsFound()} of 5! Use the radar. More bars means closer!`); return; }
      marker('tom', null);
      await say('tom', 'Hello! I am Tom, a printer\'s apprentice. Five clever things from this city are hidden around the streets. Ideas and inventions! Will you help me find them?');
      await astro('Radar on. Five pieces of the Enlightenment, Philadelphia edition.');
      flag('huntStarted', true);
      api.startHunt();
    },
  };
}

export const QUIZ1 = {
  title: 'Philadelphia Round 1 · Road to Revolution',
  subtitle: 'Live from the coffeehouse, Philadelphia, 1776',
  time: 25,
  friend: { name: 'Israel Bissell' },
  questions: [
    { q: 'Which war left Britain deep in debt, leading it to tax the colonies?', options: [{ t: 'The Seven Years\' War', ok: true }, { t: 'The Hundred Years\' War' }, { t: 'The Thirty Years\' War' }, { t: 'The War of 1812' }], why: '{{sevenyears|Seven Years\' War}}, 1756-1763.' },
    { q: '"No taxation without representation" meant...', options: [{ t: 'Colonists should not be taxed by a Parliament they did not elect', ok: true }, { t: 'Nobody should ever pay taxes' }, { t: 'Only kings and nobles, not ordinary colonists, should have to pay taxes' }, { t: 'Taxes should be paid in tea and other goods instead of in silver coins' }], why: '{{taxation|The colonists\' complaint}}.' },
    { q: 'Which Enlightenment thinker wrote about natural rights to life, liberty and property?', options: [{ t: 'John Locke', ok: true }, { t: 'Thomas Hobbes' }, { t: 'Adam Smith' }, { t: 'Confucius' }], why: 'Locke\'s Two Treatises of Government, 1689.' },
    { q: 'What was Thomas Paine\'s Common Sense?', options: [{ t: 'A pamphlet arguing for independence from Britain', ok: true }, { t: 'A cookbook for colonial families' }, { t: 'A British law that taxed all printed paper' }, { t: 'A newspaper for Loyalists' }], why: 'Best-selling pamphlet of 1776.' },
    { q: 'What happened at the Boston Tea Party in 1773?', options: [{ t: 'Colonists dumped British East India Company tea into the harbor', ok: true }, { t: 'The king served tea to colonists' }, { t: 'Tea was banned in Britain' }, { t: 'A new tea shop opened, selling tea grown in the colonies for the first time' }], why: 'Protest against the Tea Act.' },
    { q: 'Which idea says government gets its power from the consent of the people?', options: [{ t: 'The social contract', ok: true }, { t: 'Divine right of kings' }, { t: 'Mercantilism' }, { t: 'Feudalism' }], why: '{{socialcontract|Social contract}}.' },
    { q: 'Who were the Loyalists?', options: [{ t: 'Colonists who stayed loyal to the British king', ok: true }, { t: 'French soldiers sent to help the colonists' }, { t: 'Members of the Continental Congress' }, { t: 'Native American nations' }], why: '{{loyalist|Loyalists}}.' },
    { q: 'Which European country helped the Americans win the war?', options: [{ t: 'France', ok: true }, { t: 'Russia' }, { t: 'Portugal' }, { t: 'The Netherlands only' }], why: 'France joined in 1778, eager to hurt Britain.' },
  ],
};

export const QUIZ_FINAL = {
  title: 'Philadelphia Grand Final · Ideas and Revolution',
  subtitle: 'Live from the State House steps',
  time: 30,
  friend: { name: 'Benjamin Franklin' },
  questions: [
    { q: 'Which BEST describes the Enlightenment?', options: [{ t: 'A movement using reason to question traditional authority', ok: true }, { t: 'A religious revival against science' }, { t: 'A new style of painting that showed only nature' }, { t: 'A trade agreement between Britain and its colonies' }], why: '{{enlightenment|The Enlightenment}}.' },
    { q: 'Montesquieu\'s main idea was...', options: [{ t: 'Separating government into branches to limit power', ok: true }, { t: 'Rule by one absolute king, chosen by God' }, { t: 'Abolishing all government' }, { t: 'Free trade between all nations, with no tariffs' }], why: '{{montesquieu|Separation of powers}}.' },
    { q: 'Rousseau argued that legitimate government follows...', options: [{ t: 'The general will of the people', ok: true }, { t: 'The will of the pope in Rome' }, { t: 'The richest merchants of each city' }, { t: 'Ancient tradition only' }], why: 'The Social Contract, 1762.' },
    { q: 'Which BEST explains a cause of the American Revolution?', options: [{ t: 'British taxes after the Seven Years\' War, plus Enlightenment ideas about rights', ok: true }, { t: 'A famine in the colonies' }, { t: 'A French invasion of the British colonies in North America in 1775' }, { t: 'The end of the slave trade' }], why: 'Economic and intellectual causes together.' },
    { q: 'Which group was MOST excluded from the rights in the Declaration?', options: [{ t: 'Enslaved Africans, Native Americans and women', ok: true }, { t: 'Wealthy merchants in the port cities' }, { t: 'Lawyers and judges in the colonial courts' }, { t: 'Printers and newspaper editors' }], why: 'Freedom for whom?' },
    { q: 'How did the American Revolution influence other revolutions?', options: [{ t: 'It showed that colonists could overthrow an empire using Enlightenment ideas', ok: true }, { t: 'It had no influence at all' }, { t: 'It made Britain stronger everywhere' }, { t: 'It ended monarchy across Europe in 1776' }], why: 'Next stops: France, Haiti, Latin America.' },
    { q: 'Mary Wollstonecraft (1792) used Enlightenment ideas to argue for...', options: [{ t: 'Education and rights for women', ok: true }, { t: 'Stronger kings and nobles' }, { t: 'More taxes on the colonies' }, { t: 'Keeping the slave trade legal' }], why: 'Expanding rights to new groups.' },
    { q: 'Adam Smith\'s Wealth of Nations (1776) argued for...', options: [{ t: 'Free markets with little government control', ok: true }, { t: 'Mercantilism' }, { t: 'Communism and the end of private property' }, { t: 'Feudalism, with land held from a lord' }], why: 'Published the same year as the Declaration!' },
    { source: { h: 'Source: The Declaration of Independence, July 1776', text: '"We hold these truths to be self-evident, that all men are created equal, that they are endowed by their Creator with certain unalienable Rights, that among these are Life, Liberty and the pursuit of Happiness. That to secure these rights, Governments are instituted among Men, deriving their just powers from the consent of the governed."' }, q: 'This passage shows the influence of which thinker MOST directly?', options: [{ t: 'John Locke', ok: true }, { t: 'Niccolò Machiavelli' }, { t: 'Confucius' }, { t: 'Karl Marx' }], why: 'Locke\'s natural rights and consent.' },
    { source: { h: 'Same source', text: '"...all men are created equal..."' }, q: 'A historian could use this phrase as evidence of...', options: [{ t: 'A contradiction, since many signers enslaved people', ok: true }, { t: 'The end of slavery in all thirteen colonies in 1776' }, { t: 'Women\'s right to vote in 1776' }, { t: 'Support for the British king' }], why: 'Comparing ideals and reality.' },
  ],
};

export function journal(state) {
  const f = state.flags;
  return [
    { done: f.postDone, started: true, name: 'Big puzzle: Committees of Correspondence', hint: 'Israel Bissell, west of the main street.', game: 'post' },
    { done: f.quiz1Done, started: f.postDone, name: 'Game show: Philadelphia Round 1', hint: f.postDone ? 'Mrs. Hannah, in the square.' : 'Locked.', game: 'quiz1' },
    { done: f.rodsDone, started: f.quiz1Done, name: 'Big puzzle: Franklin\'s Lightning Rods', hint: f.quiz1Done ? 'Benjamin Franklin, at his print shop (east).' : 'Locked.', game: 'rods' },
    { done: f.finalDone, started: f.rodsDone, name: 'Game show: Philadelphia Grand Final', hint: f.rodsDone ? 'Thomas Jefferson, at the State House door.' : 'Locked.', game: 'final' },
  ];
}
export const RESULTS = [['post', 'Committees of Correspondence'], ['quiz1', 'Time Trivia Round 1'], ['rods', 'Franklin\'s Lightning Rods'], ['final', 'Philadelphia Grand Final']];
export const LEARNED = 'The {{enlightenment|Enlightenment}} used reason to challenge kings: Locke\'s {{naturalrights|natural rights}}, the {{socialcontract|social contract}}, {{popular|popular sovereignty}} and the {{montesquieu|separation of powers}}. British taxes after the {{sevenyears|Seven Years\' War}} and the cry of {{taxation|no taxation without representation}} led to the {{declaration|Declaration of Independence}} in 1776. Not everyone agreed ({{loyalist|Loyalists}}), and the new rights left out enslaved people, Native Americans and women.';

export const INVENTIONS = [
  { id: 'paine', name: 'Common Sense', ic: '📜', pos: [-20, 9], text: 'Thomas Paine\'s pamphlet, January 1776. Written in plain language so ordinary people could read it, or hear it read aloud in taverns.' },
  { id: 'stove', name: 'The Franklin stove', ic: '🔥', pos: [18, -4], text: 'An iron stove that heated rooms better and used less wood than an open fireplace. Franklin never patented it.' },
  { id: 'orrery', name: 'Rittenhouse\'s orrery', ic: '🪐', pos: [-22, -16], text: 'A clockwork model of the solar system built by Philadelphia astronomer David Rittenhouse in 1771. Science as a public wonder.' },
  { id: 'library', name: 'The Library Company', ic: '📚', pos: [5, 8], text: 'America\'s first lending library, founded by Franklin and friends in 1731, so ordinary tradesmen could read books.' },
  { id: 'bell', name: 'The State House bell', ic: '🔔', pos: [-13, -15], text: 'Inscribed "Proclaim LIBERTY throughout all the Land". Decades later, abolitionists named it the Liberty Bell.' },
];
export const HUNT_HINT = 'Tom, near the portal path on the south side.';
export const HUNT_DONE = { artifact: ['Philadelphia\'s Enlightenment', 'A pamphlet, a stove, a model of the planets, a library and a bell. Reason, put to work.'], kid: 'tom', bubble: 'All five! Tom will want to hear about this. Go and tell him.' };
