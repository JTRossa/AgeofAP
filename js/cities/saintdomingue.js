// Level 5 · City 3: Saint-Domingue (Haiti), August 1791
// AP World History: Modern, Topic 5.2 Nationalism and Revolutions (the Haitian Revolution) and 5.1 (ideas and their limits)
// This city is about slavery and the largest successful slave revolt in history. Astro is serious throughout. The
// puzzles are about the planning of the uprising and the provision grounds: the agency of enslaved people, never
// their suffering.
// Structure: opening film → 2 big puzzles (The Secret Paths, Provision Grounds) + 2 rounds of questions, plus the hunt.
import { buildSaintDomingue } from './saintdomingue-world.js';
import { secretPaths, provisionGrounds } from '../puzzles24.js';
import { quizShow } from '../quizshow.js';

export const buildWorld = buildSaintDomingue;
export const MUSIC = { intro: 'audio/music/saintdomingue-intro.mp3', walk: 'audio/music/saintdomingue-walk.mp3' };
export const VOICES = { mariette: 380, host: 220, rose: 330, toussaint: 180, cecile: 360, marierose: 400, planter: 250, tijean: 480 };
export const LOWER = ['saintdomingue', 'maroon', 'codenoir', 'affranchis', 'haiti'];
export const NEXT = null;
export const START_HINT = 'The <b>!</b> marks your mission. Mariette, a market woman, is on the road just south of the town gate.';
export const GAMES = { paths: p => secretPaths(p), grounds: p => provisionGrounds(p), quiz1: () => quizShow(QUIZ1), final: () => quizShow(QUIZ_FINAL) };
export const GAME_NAMES = { paths: 'The Secret Paths', grounds: 'Provision Grounds', quiz1: 'Questions: Saint-Domingue Lesson 1', final: 'Questions: Saint-Domingue Final Lesson' };

export const WARDROBE = [
  { id: 'insurgent', name: 'Insurgent', note: 'Plain work clothes, a headscarf and a cane knife. The first armies of the revolution fought with whatever they had.', boy: { shirt: 0xe8dcc0, pants: 0x6a5a4a, belt: 0xa8281c, hat: 'headwrap', hatColor: 0xa8281c }, girl: { shirt: 0xe8dcc0, pants: 0x6a5a4a, robe: true, belt: 0xa8281c, hat: 'headwrap', hatColor: 0xa8281c } },
  { id: 'officer', name: 'Revolutionary officer', note: 'By the late 1790s, Toussaint\'s army had uniforms, discipline and some of the best generals in the Americas.', boy: { shirt: 0x1f3a8a, pants: 0xf2ede0, belt: 0xd4a017, hat: 'cap', hatColor: 0x1b1b1b }, girl: { shirt: 0x1f3a8a, pants: 0xf2ede0, belt: 0xd4a017, hat: 'cap', hatColor: 0x1b1b1b, hair: 'long' } },
  { id: 'market', name: 'Market seller', note: 'A bright madras headscarf and a long skirt. Women ran the island\'s markets, then and now.', boy: { shirt: 0xd4a017, pants: 0x3a4a6a, belt: 0xa8281c, hat: 'headwrap', hatColor: 0x2f8a4a }, girl: { shirt: 0xd4a017, pants: 0xa8281c, robe: true, belt: 0x2f8a4a, hat: 'headwrap', hatColor: 0x2f8a4a } },
];

export const LEVEL = {
  id: 'L5-saintdomingue',
  title: 'Level 5 · Revolutions',
  place: 'Saint-Domingue (Haiti) · August 1791',
  currency: { name: 'colonial livres', label: 'Colonial livres', glyph: '₶', note: 'Worth about two-thirds of a French livre. Spanish silver pesos were also used', rate: 0.667 },
  start: { x: 0, z: 19 },
  artifactsTotal: 5,
  cityName: 'Saint-Domingue',
};

export const GLOSSARY = {
  'saintdomingue': { term: 'Saint-Domingue', def: 'The French colony on the western third of the island of Hispaniola. In the 1780s it was the richest colony in the world, built on sugar, coffee and slavery.', vi: 'Saint-Domingue' },
  'maroon': { term: 'Maroons', def: 'Enslaved people who escaped and built free communities in mountains and forests. Their raids and networks were an early form of resistance.', vi: 'người nô lệ bỏ trốn (maroon)' },
  'codenoir': { term: 'Code Noir', def: 'A French law of 1685 setting out how enslaved people in the colonies could be treated, punished and sold. It defined people as property.', vi: 'Bộ luật Đen (Code Noir)' },
  'affranchis': { term: 'Free people of color', def: 'Free people of African or mixed descent. In Saint-Domingue they owned about a third of the plantations, yet were denied equal rights.', vi: 'người da màu tự do' },
  'haiti': { term: 'Haiti', def: 'The independent nation declared on 1 January 1804, the first founded by formerly enslaved people, and the second independent republic in the Americas.', vi: 'Haiti' },
  'toussaint': { term: 'Toussaint Louverture', def: 'A formerly enslaved man who became the main leader of the revolution. He defeated Spanish and British invaders and governed the colony, until Napoleon had him captured in 1802.', vi: 'Toussaint Louverture' },
  'dessalines': { term: 'Jean-Jacques Dessalines', def: 'A general who defeated Napoleon\'s army and declared Haiti\'s independence in 1804.', vi: 'Jean-Jacques Dessalines' },
  'abolition': { term: 'Abolition', def: 'Ending slavery. France abolished slavery in 1794, forced by the revolution in Saint-Domingue. Napoleon brought it back in other colonies in 1802.', vi: 'bãi bỏ chế độ nô lệ' },
  'sugar': { term: 'Sugar', def: 'The main crop of the Caribbean. Making sugar was brutal, dangerous work, and plantations used up enslaved workers so fast that the population could only be kept up by new arrivals from Africa.', vi: 'đường mía' },
};

export const CAST = {
  mariette: { name: 'Mariette', title: 'Enslaved market seller who carries messages', look: { shirt: 0xd4a017, pants: 0xa8281c, robe: true, hat: 'headwrap', hatColor: 0x2f8a4a, face: 'stern', skin: 0x4a2e1c, belt: 0x2f8a4a }, pos: [-3.6, 5], face: Math.PI / 2, marker: '!' },
  host: { name: 'Jean', title: 'Free Black schoolmaster', look: { shirt: 0xf2ede0, pants: 0x3a3a4a, hat: 'none', face: 'stern', skin: 0x4a2e1c, belt: 0x3a2a1a }, pos: [3.6, 8], face: -Math.PI / 2, marker: null },
  rose: { name: 'Grann Rose', title: 'Elder who keeps the provision grounds', look: { shirt: 0x6a5a8a, pants: 0x3a2a1a, robe: true, hat: 'headwrap', hatColor: 0xf2ede0, face: 'stern', skin: 0x4a2e1c, belt: 0x6b4423 }, pos: [-23.4, 10.8], face: 0, marker: null },
  toussaint: { name: 'Toussaint', title: 'Formerly enslaved coachman, later called Louverture', look: { shirt: 0x1f3a8a, pants: 0xe8dcc0, hat: 'headwrap', hatColor: 0xa8281c, face: 'stern', skin: 0x4a2e1c, belt: 0xd4a017 }, pos: [5.4, 17], face: -Math.PI / 2, marker: null },
  cecile: { name: 'Cécile Fatiman', title: 'Vodou priestess', look: { shirt: 0xf2ede0, pants: 0xf2ede0, robe: true, hat: 'headwrap', hatColor: 0xf2ede0, face: 'stern', skin: 0x7a4a2e, belt: 0xa8281c }, pos: [-4.4, 22], face: 0, marker: null },
  marierose: { name: 'Marie-Rose', title: 'Free woman of color, a merchant', look: { shirt: 0x2e5fa8, pants: 0xe8dcc0, robe: true, hat: 'headwrap', hatColor: 0xd4a017, face: 'worried', skin: 0x8a5a3a, belt: 0xd4a017 }, pos: [-3.4, -8], face: 0, marker: null },
  planter: { name: 'Monsieur Duval', title: 'A sugar planter', look: { shirt: 0xf2ede0, pants: 0xe8dcc0, hat: 'cap', hatColor: 0xf2ede0, face: 'worried', belt: 0xd4a017 }, pos: [4, -7.6], face: 0, marker: null },
  tijean: { name: 'Ti-Jean', title: 'A boy from the plain', look: { shirt: 0xe8dcc0, pants: 0x6a5a4a, hat: 'none', face: 'grin', skin: 0x4a2e1c, belt: 0xa8281c }, pos: [2, 21], face: 0, marker: '?' },
};

export const OBJECTIVE_START = 'Find Mariette on the road just south of the town gate.';

export const CINEMATIC = [
  { type: 'image', audio: 'audio/l5c/cine1.mp3', dur: 9.3, text: 'Saint-Domingue, August 1791. On the plain around the port of Cap-Français, the sugar plantations are burning.',
    imgs: [{ file: 'Frontispiece from the book Saint-Domingue, ou Histoire de Ses Révolutions. ca. 1815.jpg', kb: 'zoomIn', contain: true, bg: '#e9dfc4', credit: 'A French print of the burning of Cap-Français, about 1815. Its caption, "massacre of the whites", shows the view of the French who made it. Public domain.' }] },
  { type: 'image', audio: 'audio/l5c/cine2.mp3', dur: 15.7, text: 'This was the richest colony in the world, producing around forty percent of Europe\'s sugar. Nearly half a million enslaved Africans worked it, and they died so fast that tens of thousands more were brought every year.',
    imgs: [{ file: 'Frontispiece from the book Saint-Domingue, ou Histoire de Ses Révolutions. ca. 1815.jpg', kb: 'panDown', contain: true, bg: '#e9dfc4', credit: 'Burning of Cap-Français, French print, about 1815. Public domain.' }] },
  { type: 'image', audio: 'audio/l5c/cine3.mp3', dur: 14.6, text: 'Now they have risen up, drawing on their own traditions of resistance, and on news of the Rights of Man from France. Among them is a formerly enslaved coachman, Toussaint, who will soon lead them.',
    imgs: [{ file: 'Toussaint Louverture - Girardin.jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'A portrait believed to show Toussaint Louverture, by Girardin, painted after his death. No portrait from life is known. Public domain.' }] },
  { type: 'image', audio: 'audio/l5c/cine4.mp3', dur: 14.2, text: 'Over thirteen years they will defeat the armies of France, Spain and Britain. In 1804 they will create Haiti, the first nation founded by people who freed themselves from slavery.',
    imgs: [{ file: 'Haitian Revolution.jpg', kb: 'panRight', contain: true, bg: '#1b1b1b', credit: 'Battle at San Domingo, 1802, by January Suchodolski, painted 1845. Polish Army Museum. Public domain.' }] },
  { type: 'game', audio: 'audio/l5c/cine5.mp3', dur: 4.3, text: 'Welcome to Saint-Domingue. Listen carefully here.',
    from: [0, 26, 44], to: [0, 9, 30], look: [0, 1, 19], lookTo: [0, 1, 19] },
];

export const INTRO = [
  { title: 'Welcome to Saint-Domingue', body: 'Tap <span class="term" data-k="saintdomingue">underlined words</span> for definitions and the Vietnamese.<br><br>The money here is the <b>colonial livre</b>, worth less than the French one.', astro: 'I will be serious for this whole city, like in Elmina. This is the story of people who were enslaved and who freed themselves, against the most powerful armies in the world. The puzzles here are about how they planned it and how they survived. Listen to the people you meet.' },
];

export function quests(api) {
  const { say, astro, flag, artifact, objective, marker, portal, play } = api;
  return {
    async mariette() {
      if (flag('pathsDone')) { await say('mariette', 'The word has gone out. Talk to Jean, the schoolmaster, by the road. He will ask you what you understand.'); return; }
      if (api.progressOf('paths')) await say('mariette', 'Back to the paths? Quietly.');
      else {
        await say('mariette', 'I am Mariette. On Sundays I sell yams in the town market. The masters think a market woman only talks about prices. But I carry messages from plantation to plantation. Help me plan the routes, so that no two messengers cross and every field gets the word.');
        await astro('The uprising of 1791 was not a sudden riot. It was organized across many plantations, through networks of drivers, coachmen, market women and religious leaders. Enslaved people planned and led their own liberation.');
        await astro('A new puzzle: join matching symbols with paths that never cross and fill every square. You can leave and come back.');
      }
      const r = await play('paths');
      if (r.exited) { await say('mariette', 'Go carefully.'); return; }
      flag('pathsDone', true); marker('mariette', null);
      artifact('A lambi conch shell', 'Blown like a horn, the conch called people together and signaled across the hills. It became a symbol of the revolution and of Haitian freedom.');
      await say('mariette', 'Every field has the word. Take this conch. Now go and talk to Jean, the schoolmaster, by the road.');
      objective('Find Jean, the schoolmaster, by the road south of the gate.');
      marker('host', '!');
    },
    async host() {
      if (flag('pathsDone') && !flag('quiz1Done')) {
        await say('host', 'I am Jean. I was born free, and I teach children to read, which the law does not want for most of them. You have come to learn. Answer me honestly.');
        await astro('No game show here. Just the questions.');
        const r = await play('quiz1');
        if (r.exited) { await say('host', 'Come back when you are ready.'); return; }
        flag('quiz1Done', true); marker('host', null);
        artifact('A slate and chalk', 'Reading and writing were dangerous skills for an enslaved person to have. Many revolutionary leaders, like Toussaint, could read.');
        await say('host', 'Good. Grann Rose is at the provision grounds, on the hillside to the west. She needs help.');
        objective('Find Grann Rose at the provision grounds on the west hillside.');
        marker('rose', '!');
        return;
      }
      await say('host', 'They wrote in Paris that men are born free and equal. We read it too.');
    },
    async rose() {
      if (flag('groundsDone')) { await say('rose', 'The gardens are shared. Now go. Toussaint wants to see you, by the cabins on the road south.'); return; }
      if (!flag('quiz1Done')) { await say('rose', 'Sit a moment, child. Later.'); return; }
      if (api.progressOf('grounds')) await say('rose', 'Back to the gardens? Good.');
      else {
        await say('rose', 'Grann Rose. I was brought from Kongo when I was young. On these little gardens we grow our own food, on the one day they do not work us. Now that the fields are burning, the families who fled need gardens too. Help me share out the hillside.');
        await astro('Many enslaved people in Saint-Domingue were born in Africa, especially in Kongo, and brought military experience, languages and religion with them. The Shikaku puzzle from Mexico City, with garden plots.');
      }
      const r = await play('grounds');
      if (r.exited) { await say('rose', 'Go, child.'); return; }
      flag('groundsDone', true); marker('rose', null);
      artifact('A basket of yams', 'Food from the provision grounds. Knowing how to feed themselves helped the revolutionaries fight for years in the mountains.');
      await say('rose', 'Every family has its garden. Now go to Toussaint, by the cabins on the road south. He is a careful man. He asks careful questions.');
      objective('Meet Toussaint by the cabins on the road south.');
      marker('toussaint', '!');
    },
    async toussaint() {
      if (flag('finalDone')) { await say('toussaint', 'Go. Remember: they cut down the tree of liberty, but the roots are deep, and they will grow again.'); return; }
      if (!flag('groundsDone')) { await say('toussaint', 'I am thinking. Later.'); return; }
      if (!flag('tTalked')) {
        flag('tTalked', true);
        await say('toussaint', 'I am Toussaint. I was enslaved on the Bréda plantation, and I was freed. I can read. I have read about the Rights of Man, and about the slave revolts of the past. This rising must be organized, or it will be crushed.');
        await astro('{{toussaint|Toussaint Louverture}} became the revolution\'s great leader. He forced France to recognize the abolition of slavery in 1794, defeated British and Spanish invasions, and governed the colony.');
        await astro('Serious note. The revolution was terribly violent on all sides. Napoleon sent an army in 1802 to bring back slavery. Toussaint was tricked, captured and died in a French prison in 1803. Under {{dessalines|Dessalines}}, Haiti won anyway, on 1 January 1804.');
        await say('toussaint', 'Now. Show me that you understand what is happening here, and why.');
      }
      const r = await play('final');
      if (r.exited) { await say('toussaint', 'Think, then return.'); return; }
      flag('finalDone', true); marker('toussaint', null);
      artifact('A copy of the 1801 constitution', 'Toussaint\'s constitution of 1801 declared that slavery was abolished forever in the colony: "all men born here live and die free".');
      await astro('Saint-Domingue done. Haiti\'s revolution terrified slaveholders everywhere and inspired enslaved people everywhere. France later forced Haiti to pay a huge "indemnity" for its own freedom, a debt Haiti paid until 1947. Next stop: the factories of Manchester. Portal is south.');
      objective('Walk south to the time portal.');
      portal();
    },
    async cecile() {
      await say('cecile', 'I am Cécile. At Bois Caïman, in the storm, the people swore an oath together, to the spirits of our ancestors, to be free or die.');
      await astro('Vodou blended West and Central African religions with Catholic elements, a form of syncretism. It bound people from many African nations together. Historians debate the details of the Bois Caïman ceremony, but not its importance.');
    },
    async marierose() {
      await say('marierose', 'Marie-Rose. My mother was enslaved, my father was French. I am free, I own a shop. But I cannot be a doctor, I cannot wear silk in church, I cannot sit with white people. In February they broke Vincent Ogé on the wheel in the square, because he asked for our rights.');
      await astro('{{affranchis|Free people of color}} fought first for their own rights, and their conflict with white colonists cracked the colony open. Vincent Ogé led a small revolt in 1790 and was executed with terrible cruelty in 1791. No jokes here.');
    },
    async planter() {
      await say('planter', 'Duval. My plantation is burning. I treated them well, I fed them... How could they do this? It is the fault of those philosophers in Paris and their Rights of Man!');
      await astro('Listen to how he talks. Planters could not imagine that the people they enslaved wanted freedom for its own reasons. The {{codenoir|Code Noir}} allowed whipping, branding and worse. "Treating them well" meant nothing in a system that defined people as property.');
    },
    async tijean() {
      if (flag('huntDone')) { await say('tijean', 'You found them all. My mother says I will grow up free. I believe her.'); return; }
      if (flag('huntStarted')) { await say('tijean', `You have found ${api.inventionsFound()} of 5. Use the radar. More bars means closer.`); return; }
      marker('tijean', null);
      await say('tijean', 'Bonjou! I am Ti-Jean. Five things that tell the story of this island are hidden around here. Will you find them?');
      await astro('Radar on. Five objects, five stories. Some are hard ones.');
      flag('huntStarted', true);
      api.startHunt();
    },
  };
}

export const QUIZ1 = {
  solemn: true,
  title: 'Saint-Domingue Lesson 1 · The Richest Colony',
  subtitle: 'With Jean, the schoolmaster, August 1791',
  time: 25,
  friend: { name: 'Mariette' },
  questions: [
    { q: 'What was Saint-Domingue\'s main crop?', options: [{ t: 'Sugar, and also coffee', ok: true }, { t: 'Wheat' }, { t: 'Silk and cotton cloth' }, { t: 'Tea and spices' }], why: '{{sugar|Sugar}} and coffee for Europe.' },
    { q: 'Roughly how many enslaved people lived in Saint-Domingue in 1789?', options: [{ t: 'About half a million', ok: true }, { t: 'About 5,000 people' }, { t: 'About 50 million people' }, { t: 'Almost none' }], why: 'About ten times the number of white colonists.' },
    { q: 'What was the Code Noir?', options: [{ t: 'A French law treating enslaved people as property and regulating their punishment', ok: true }, { t: 'A secret code of the rebels' }, { t: 'A treaty with Britain that divided the islands of the Caribbean between the two kingdoms' }, { t: 'A treaty that ended a war between France and Britain' }], why: 'The {{codenoir|Code Noir}} of 1685.' },
    { q: 'Who were maroons?', options: [{ t: 'Enslaved people who escaped and formed free communities', ok: true }, { t: 'French soldiers who guarded the sugar ports' }, { t: 'Merchants who shipped sugar to France' }, { t: 'Priests sent from France to convert the island' }], why: '{{maroon|Maroons}}.' },
    { q: 'What did free people of color in Saint-Domingue demand?', options: [{ t: 'Equal rights with white colonists', ok: true }, { t: 'A return to the king' }, { t: 'More slavery on the plantations' }, { t: 'To move to France and live in Paris' }], why: '{{affranchis|Free people of color}}.' },
    { q: 'Which news from France helped spark the uprising?', options: [{ t: 'The Declaration of the Rights of Man and the revolution\'s debates', ok: true }, { t: 'A new sugar tax that ruined the planters of the northern plain' }, { t: 'The crowning of Napoleon as emperor' }, { t: 'The invention of the steam engine' }], why: 'Ideas crossed the Atlantic in every direction.' },
    { q: 'Where were many enslaved people in Saint-Domingue born?', options: [{ t: 'In Africa, especially West and Central Africa', ok: true }, { t: 'In France, in the poorest parts of the port cities' }, { t: 'In India, brought by the French East India Company' }, { t: 'Nearly all in Saint-Domingue itself' }], why: 'So many died that new captives were brought constantly.' },
    { q: 'What was the meeting at Bois Caïman?', options: [{ t: 'A gathering and ceremony where leaders planned the uprising', ok: true }, { t: 'A meeting of planters to choose deputies for Paris' }, { t: 'A sugar market where planters met merchants from France' }, { t: 'A peace treaty between the rebels and the French army' }], why: 'August 1791.' },
  ],
};

export const QUIZ_FINAL = {
  solemn: true,
  title: 'Saint-Domingue Final Lesson · Revolution and Freedom',
  subtitle: 'With Toussaint, on the Northern Plain',
  time: 30,
  friend: { name: 'Jean' },
  questions: [
    { q: 'What makes the Haitian Revolution unique?', options: [{ t: 'It was the only slave revolt to end slavery and create an independent nation', ok: true }, { t: 'It was led by French nobles' }, { t: 'It happened peacefully, through a vote in the French National Assembly in Paris' }, { t: 'It made Haiti a British colony' }], why: '{{haiti|Haiti}}, 1804.' },
    { q: 'Why did France abolish slavery in 1794?', options: [{ t: 'The revolution in Saint-Domingue forced it, as France needed the insurgents to fight Britain and Spain', ok: true }, { t: 'King Louis XVI ordered it before his trial' }, { t: 'Sugar prices fell, so plantations closed' }, { t: 'Britain asked France to' }], why: '{{abolition|Abolition}} won by the enslaved themselves.' },
    { q: 'What did Napoleon try to do in 1802?', options: [{ t: 'Retake control of the colony and restore slavery', ok: true }, { t: 'Free all enslaved people everywhere' }, { t: 'Sell the colony to Spain to pay for his wars' }, { t: 'Visit the island as a guest of Toussaint' }], why: 'His army was defeated, partly by yellow fever.' },
    { q: 'One effect of the Haitian Revolution on the United States was...', options: [{ t: 'France sold Louisiana to the US in 1803, after losing Saint-Domingue', ok: true }, { t: 'The US abolished slavery in 1804' }, { t: 'The US declared war on Haiti in 1804' }, { t: 'No effect at all, since Americans did not hear of it for decades' }], why: 'Napoleon\'s American empire collapsed.' },
    { q: 'How did slaveholders elsewhere react to Haiti?', options: [{ t: 'With fear, passing harsher laws and refusing to recognize Haiti', ok: true }, { t: 'They freed everyone at once' }, { t: 'They moved to Haiti to start new plantations with paid workers' }, { t: 'They freed enslaved people to prevent revolts' }], why: 'The US recognized Haiti only in 1862.' },
    { q: 'Compare: how was the Haitian Revolution MORE radical than the American Revolution?', options: [{ t: 'It abolished slavery and overturned the whole social order', ok: true }, { t: 'It kept slavery in place' }, { t: 'It was less violent, and was settled by a treaty' }, { t: 'It only changed taxes, not who held power in society' }], why: 'A social revolution, not only independence.' },
    { q: 'What did France demand from Haiti in 1825?', options: [{ t: 'A huge payment to compensate former slaveholders, in return for recognition', ok: true }, { t: 'Nothing; France recognized Haiti freely as a fellow republic in the year 1804' }, { t: 'That Haiti become a French colony again' }, { t: 'That Haiti send soldiers to Europe' }], why: 'Haiti paid until 1947, crippling its economy.' },
    { q: 'Which BEST shows the link between the French and Haitian revolutions?', options: [{ t: 'Enslaved people used the ideas of liberty and equality to demand their own freedom', ok: true }, { t: 'France gave Haiti independence as a gift' }, { t: 'They had nothing in common' }, { t: 'Both restored kings to power within a few years of the first uprising in each country' }], why: 'Ideas spread, and were claimed by the excluded.' },
    { source: { h: 'Source: Toussaint Louverture, proclamation, 29 August 1793', text: '"Brothers and friends, I am Toussaint Louverture... I want Liberty and Equality to reign in Saint-Domingue. I am working to make that happen. Unite yourselves to us, brothers, and fight with us for the same cause."' }, q: 'Toussaint\'s language shows he was using...', options: [{ t: 'The ideals of the French Revolution for the cause of the enslaved', ok: true }, { t: 'The divine right of kings' }, { t: 'Mercantilist ideas about trade and colonies' }, { t: 'Confucian ideas about loyalty to a just and wise ruler' }], why: 'Liberty and Equality, claimed by those excluded from them.' },
    { source: { h: 'Same source', text: '"...Unite yourselves to us, brothers..."' }, q: 'What was the PURPOSE of this proclamation?', options: [{ t: 'To rally people to join his forces', ok: true }, { t: 'To surrender to France' }, { t: 'To advertise sugar to merchants' }, { t: 'To restore slavery on the island' }], why: 'Purpose: mobilization.' },
  ],
};

export function journal(state) {
  const f = state.flags;
  return [
    { done: f.pathsDone, started: true, name: 'Big puzzle: The Secret Paths', hint: 'Mariette, just south of the town gate.', game: 'paths' },
    { done: f.quiz1Done, started: f.pathsDone, name: 'Questions: Saint-Domingue Lesson 1', hint: f.pathsDone ? 'Jean, the schoolmaster, by the road.' : 'Locked.', game: 'quiz1' },
    { done: f.groundsDone, started: f.quiz1Done, name: 'Big puzzle: Provision Grounds', hint: f.quiz1Done ? 'Grann Rose, on the west hillside.' : 'Locked.', game: 'grounds' },
    { done: f.finalDone, started: f.groundsDone, name: 'Questions: Saint-Domingue Final Lesson', hint: f.groundsDone ? 'Toussaint, by the cabins on the road south.' : 'Locked.', game: 'final' },
  ];
}
export const RESULTS = [['paths', 'The Secret Paths'], ['quiz1', 'Saint-Domingue Lesson 1'], ['grounds', 'Provision Grounds'], ['final', 'Saint-Domingue Final Lesson']];
export const LEARNED = '{{saintdomingue|Saint-Domingue}} was the richest colony in the world, built on {{sugar}} and the brutal slavery of the {{codenoir|Code Noir}}. Drawing on African traditions, {{maroon|maroon}} resistance and the French Revolution\'s ideals, enslaved people rose up in 1791. {{toussaint|Toussaint Louverture}} led them to force {{abolition|abolition}} in 1794, and {{dessalines|Dessalines}} defeated Napoleon to found {{haiti|Haiti}} in 1804, the first nation created by people who freed themselves.';

export const INVENTIONS = [
  { id: 'conch', name: 'The lambi conch', ic: '🐚', pos: [-24, -4], text: 'A conch shell horn used to call people together across the hills. On Haiti\'s statue of the Unknown Maroon, a man blows one.' },
  { id: 'codenoir', name: 'The Code Noir', ic: '📕', pos: [14, -2], text: 'The French slave code of 1685. It is a key source for historians: it shows exactly how the law turned people into property.' },
  { id: 'news', name: 'News of the Rights of Man', ic: '📰', pos: [-2, -6], text: 'Newspapers and sailors brought news of the French Revolution. Enslaved people in the ports heard every word.' },
  { id: 'sugarloaf', name: 'A sugar loaf', ic: '🍬', pos: [23.6, 16.4], text: 'Sugar was sold in cone-shaped loaves. For the people who made it, harvest season meant days of up to 18 hours at the mill and boiling house, terrible injuries and early death.' },
  { id: 'machete', name: 'A cane knife', ic: '🔪', pos: [-12.6, 16.4], text: 'The tool used to cut sugar cane, which became the first weapon of the revolution.' },
];
export const HUNT_HINT = 'Ti-Jean, near the portal path on the south side.';
export const HUNT_DONE = { artifact: ['Objects of the revolution', 'A conch, a law book, a newspaper, a sugar loaf and a cane knife. The tools of slavery, and of freedom.'], kid: 'tijean', bubble: 'All five. Ti-Jean will want to hear about this. Go and tell him.' };
