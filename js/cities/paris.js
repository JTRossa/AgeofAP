// Level 5 · City 2: Paris, Kingdom of France, July 1789 CE
// AP World History: Modern, Topic 5.2 Nationalism and Revolutions (the French Revolution) and 5.1 (Enlightenment ideas)
// Structure: opening film → 2 big puzzles (Liberty Trees, The Queen's Cipher) + 2 game shows, plus the hunt.
import { buildParis } from './paris-world.js';
import { queensCipher, libertyTrees } from '../puzzles23.js';
import { quizShow } from '../quizshow.js';

export const buildWorld = buildParis;
export const MUSIC = { intro: 'audio/music/paris-intro.mp3', walk: 'audio/music/paris-walk.mp3' };
export const VOICES = { jacques: 220, host: 360, desmoulins: 260, olympe: 380, raimond: 200, baker: 240, sieyes: 230, louise: 480 };
export const LOWER = ['estates', 'thirdestate', 'rightsofman', 'sansculottes', 'nationalism'];
export const NEXT = null;
export const START_HINT = 'The <b>!</b> marks your mission. Jacques, a carpenter of the Faubourg, is on the main street, in front of the houses on the west side.';
export const GAMES = { trees: p => libertyTrees(p), cipher: p => queensCipher(p), quiz1: () => quizShow(QUIZ1), final: () => quizShow(QUIZ_FINAL) };
export const GAME_NAMES = { trees: 'Liberty Trees', cipher: 'The Queen\'s Cipher', quiz1: 'Time Trivia: Paris Round 1', final: 'Time Trivia: Paris Grand Final' };

export const WARDROBE = [
  { id: 'sansculotte', name: 'Sans-culotte', note: 'Long striped trousers instead of a noble\'s knee breeches, a short jacket, and a red cap of liberty with a tricolor cockade.', boy: { shirt: 0x3a4a6a, pants: 0xe8dcc0, belt: 0xc8281c, hat: 'cap', hatColor: 0xc8281c }, girl: { shirt: 0x7a3a2a, pants: 0x3a4a6a, robe: true, belt: 0xc8281c, hat: 'headwrap', hatColor: 0xf2ede0 } },
  { id: 'noble', name: 'Aristocrat', note: 'Silk, lace, knee breeches and a powdered wig. By 1792 dressing like this in Paris could get you arrested.', boy: { shirt: 0x8ab0d8, pants: 0xe8dcc0, belt: 0xd4a017, hat: 'none', hair: 'long', hairColor: 0xf2f2f2 }, girl: { shirt: 0xe8b0c8, pants: 0xe8b0c8, robe: true, belt: 0xd4a017, hat: 'none', hair: 'long', hairColor: 0xf2f2f2 } },
  { id: 'guard', name: 'National Guard', note: 'The blue coat of the new citizen militia, commanded by Lafayette. Blue and red were the colors of Paris; white was the king\'s.', boy: { shirt: 0x1f3a8a, pants: 0xf2ede0, belt: 0xf2ede0, hat: 'cap', hatColor: 0x1b1b1b }, girl: { shirt: 0x1f3a8a, pants: 0xf2ede0, belt: 0xf2ede0, hat: 'cap', hatColor: 0x1b1b1b, hair: 'long' } },
];

export const LEVEL = {
  id: 'L5-paris',
  title: 'Level 5 · Revolutions',
  place: 'Paris, Kingdom of France · July 1789',
  currency: { name: 'livres', label: 'Livres', glyph: '₶', note: 'The French pound. A worker earned about 1 livre a day; a loaf of bread cost almost half of that', rate: 2 },
  start: { x: 0, z: 19 },
  artifactsTotal: 5,
  cityName: 'Paris',
};

export const GLOSSARY = {
  'estates': { term: 'The three estates', def: 'French society was divided into the First Estate (clergy), the Second Estate (nobles) and the Third Estate (everyone else, about 97 percent of the people).', vi: 'ba đẳng cấp' },
  'thirdestate': { term: 'Third Estate', def: 'Commoners: peasants, workers and the middle class (bourgeoisie). They paid most of the taxes and had the least power.', vi: 'Đẳng cấp thứ ba' },
  'rightsofman': { term: 'Declaration of the Rights of Man', def: 'Adopted in August 1789: men are born free and equal in rights, power comes from the nation, and everyone has liberty, property and security.', vi: 'Tuyên ngôn Nhân quyền và Dân quyền' },
  'sansculottes': { term: 'Sans-culottes', def: 'Working people of Paris, shopkeepers and craftsmen, who pushed the revolution in a more radical direction.', vi: 'người sans-culottes' },
  'nationalism': { term: 'Nationalism', def: 'Loyalty to a nation, a people with a shared language and identity, instead of to a king. The French Revolution made it a powerful force.', vi: 'chủ nghĩa dân tộc' },
  'nationalassembly': { term: 'National Assembly', def: 'In June 1789 the Third Estate declared itself the National Assembly, representing the whole nation, and swore not to break up until France had a constitution.', vi: 'Quốc hội' },
  'bastille': { term: 'The Bastille', def: 'A royal fortress-prison in Paris and a symbol of the king\'s power. Crowds stormed it on 14 July 1789, looking for gunpowder.', vi: 'ngục Bastille' },
  'terror': { term: 'The Reign of Terror', def: '1793-1794: the radical government under Robespierre executed about 17,000 people as "enemies of the revolution", many by guillotine.', vi: 'thời kỳ Khủng bố' },
  'napoleon': { term: 'Napoleon Bonaparte', def: 'A general who seized power in 1799 and made himself emperor in 1804. He spread some revolutionary ideas across Europe by conquest, while ruling as a dictator.', vi: 'Napoléon Bonaparte' },
  'freecolor': { term: 'Free people of color', def: 'In the French colonies, free people of African or mixed descent. Many owned property, but laws denied them equal rights with white colonists.', vi: 'người da màu tự do' },
};

export const CAST = {
  jacques: { name: 'Jacques', title: 'Carpenter of the Faubourg Saint-Antoine', look: { shirt: 0x3a4a6a, pants: 0xe8dcc0, hat: 'cap', hatColor: 0xc8281c, face: 'grin', belt: 0xc8281c }, pos: [-4, -4], face: Math.PI / 2, marker: '!' },
  host: { name: 'Madame Margot', title: 'Fishwife of Les Halles, and game show host', look: { shirt: 0x7a3a2a, pants: 0x3a4a6a, robe: true, hat: 'headwrap', hatColor: 0xf2ede0, face: 'grin', belt: 0xc8281c }, pos: [1.2, -8], face: 0, marker: null },
  desmoulins: { name: 'Camille Desmoulins', title: 'Journalist and revolutionary', look: { shirt: 0x2a2a3a, pants: 0x1b1b1b, hat: 'none', face: 'grin', belt: 0xc8281c, hair: 'long', hairColor: 0x2b1a10 }, pos: [-11.4, 6], face: Math.PI / 2, marker: null },
  olympe: { name: 'Olympe de Gouges', title: 'Playwright and campaigner', look: { shirt: 0x5a7a9a, pants: 0xe8dcc0, robe: true, hat: 'headwrap', hatColor: 0xf2ede0, face: 'stern', belt: 0xd4a017, hair: 'long' }, pos: [5.6, -11], face: 0, marker: null },
  raimond: { name: 'Julien Raimond', title: 'Free man of color from Saint-Domingue', look: { shirt: 0x2a3a5a, pants: 0xe8dcc0, hat: 'none', face: 'stern', skin: 0x8a5a3a, belt: 0xd4a017 }, pos: [12.4, 3], face: -Math.PI / 2, marker: null },
  baker: { name: 'Monsieur Pierre', title: 'Baker', look: { shirt: 0xf2ede0, pants: 0xe8dcc0, hat: 'cap', hatColor: 0xf2ede0, face: 'worried', belt: 0xf2ede0 }, pos: [14.2, 8], face: -Math.PI / 2, marker: null },
  sieyes: { name: 'Abbé Sieyès', title: 'Priest and political writer', look: { shirt: 0x1b1b1b, pants: 0x1b1b1b, robe: true, hat: 'cap', hatColor: 0x1b1b1b, face: 'stern', belt: 0x1b1b1b }, pos: [-10, -10.8], face: 0, marker: null },
  louise: { name: 'Louise', title: 'Curious kid', look: { shirt: 0x1f3a8a, pants: 0xc8281c, robe: true, hat: 'cap', hatColor: 0xc8281c, face: 'grin', hair: 'braids' }, pos: [2, 21], face: 0, marker: '?' },
};

export const OBJECTIVE_START = 'Find Jacques, the carpenter, on the main street in front of the houses on the west side.';

export const CINEMATIC = [
  { type: 'image', audio: 'audio/l5b/cine1.mp3', dur: 12.2, text: 'Paris, July 1789. France is bankrupt, partly from paying for the American war. Bread costs half a worker\'s daily wage, and people are hungry.',
    imgs: [{ file: 'Prise de la Bastille.jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'The Storming of the Bastille, by Jean-Pierre Houël, 1789. Bibliothèque nationale de France. Public domain.' }] },
  { type: 'image', audio: 'audio/l5b/cine2.mp3', dur: 12.4, text: 'King Louis XVI called the Estates-General to raise taxes. Instead, the Third Estate, the common people, declared itself the National Assembly of the whole nation.',
    imgs: [{ file: 'Le Serment du Jeu de paume.jpg', kb: 'panRight', contain: true, bg: '#e9dfc4', credit: 'The Tennis Court Oath, 20 June 1789, sketch by Jacques-Louis David. Public domain.' }] },
  { type: 'image', audio: 'audio/l5b/cine3.mp3', dur: 10.1, text: 'On the fourteenth of July, crowds stormed the Bastille, the royal fortress, looking for gunpowder. The revolution has begun.',
    imgs: [{ file: 'Prise de la Bastille.jpg', kb: 'panRight', contain: true, bg: '#1b1b1b', credit: 'The Storming of the Bastille, by Jean-Pierre Houël, 1789. Public domain.' }] },
  { type: 'image', audio: 'audio/l5b/cine4.mp3', dur: 13.1, text: 'Soon the Assembly will declare that men are born free and equal in rights. But who counts as a citizen? Women? The poor? The enslaved people of France\'s colonies?',
    imgs: [{ file: 'Declaration of the Rights of Man and of the Citizen in 1789.jpg', kb: 'zoomIn', contain: true, bg: '#e9dfc4', credit: 'The Declaration of the Rights of Man and of the Citizen, 1789, painting by Jean-Jacques-François Le Barbier. Musée Carnavalet. Public domain.' }] },
  { type: 'game', audio: 'audio/l5b/cine5.mp3', dur: 5.0, text: 'Welcome to Paris. Liberty, equality, fraternity.',
    from: [0, 26, 44], to: [0, 9, 30], look: [0, 1, 19], lookTo: [0, 1, 19] },
];

export const INTRO = [
  { title: 'Welcome to Paris', body: 'Tap <span class="term" data-k="estates">underlined words</span> for definitions and the Vietnamese.<br><br>The money here is the <b>livre</b>. Watch the price of bread: it is one of the causes of the revolution.', astro: 'Paris, a few days after the Bastille fell. Everyone is wearing a tricolor cockade and arguing in cafés. This revolution will go much further than the American one: it will kill a king, invent the metric system, and end in a dictatorship. Let us start at the beginning.' },
];

export function quests(api) {
  const { say, astro, flag, artifact, objective, marker, portal, play } = api;
  return {
    async jacques() {
      if (flag('treesDone')) { await say('jacques', 'The trees are guarded! Go and hear Madame Margot by the barricade. She sells fish, shouts the news, and asks questions.'); return; }
      if (api.progressOf('trees')) await say('jacques', 'Back to the squares? Vive la nation!');
      else {
        await say('jacques', 'Citoyen! I am Jacques, carpenter. Two days ago I was at the Bastille! We took it, and now we will tear it down stone by stone. Every square will have a liberty tree, and every tree needs a guard post. Help me plan them.');
        await astro('The fall of the {{bastille|Bastille}} became the symbol of the revolution. July 14 is still France\'s national day. The people who stormed it were mostly {{sansculottes|sans-culottes}}: craftsmen and workers like Jacques.');
        await astro('The Tents puzzle from Agra, now with liberty trees. One post beside each tree, posts never touch, numbers count posts per row and column. You can leave and come back.');
      }
      const r = await play('trees');
      if (r.exited) { await say('jacques', 'Go and rest, citoyen.'); return; }
      flag('treesDone', true); marker('jacques', null);
      artifact('A stone of the Bastille', 'After the Bastille was demolished, its stones were carved into little models and sold as souvenirs all over France.');
      await say('jacques', 'Take this stone of the Bastille! Now go and find Madame Margot near the barricade by the Hôtel de Ville.');
      objective('Find Madame Margot near the barricade on the main street.');
      marker('host', '!');
    },
    async host() {
      if (flag('treesDone') && !flag('quiz1Done')) {
        await say('host', 'Citizens, citizenesses, and you, monsieur, who still has powder in your wig! Fresh fish, fresh news, and Astro\'s Time Trivia!');
        const r = await play('quiz1');
        if (r.exited) { await say('host', 'Running? Like the king\'s brother, to Germany!'); return; }
        flag('quiz1Done', true); marker('host', null);
        artifact('A tricolor cockade', 'Blue and red for Paris, white for the king. In July 1789 everyone wore one. Later, not wearing one could get you arrested.');
        await say('host', 'Bravo! Now, Camille Desmoulins wants you, at the café in the Palais-Royal arcade, west of here. He has got hold of something secret.');
        objective('Find Camille Desmoulins at the café in the Palais-Royal (west).');
        marker('desmoulins', '!');
        return;
      }
      await say('host', 'They say the queen said "let them eat cake". She never said it. But people believed it, and that tells you how much they hated her.');
    },
    async desmoulins() {
      if (flag('cipherDone')) { await say('desmoulins', 'Everyone will read about it in my newspaper! Madame de Gouges wants to meet you, east of the Hôtel de Ville. She is writing something that will make the Assembly very uncomfortable.'); return; }
      if (!flag('quiz1Done')) { await say('desmoulins', 'Camille Desmoulins. I am writing. Come back later.'); return; }
      if (api.progressOf('cipher')) await say('desmoulins', 'Back to the cipher? Quick, before the royalists notice.');
      else {
        await say('desmoulins', 'Camille Desmoulins! On the twelfth of July I jumped on a table in this café and called Paris to arms. Now we have intercepted letters from the court, written in a royal cipher. If the queen is plotting with foreign kings, the people must know!');
        await astro('Fun fact: the queen really did write to foreign courts in code. Her letters with Axel von Fersen were partly decoded by researchers only in the 2010s, using X-ray scans to read words that had been scribbled out.');
        await astro('A new puzzle: code-breaking. ● means a symbol is right and in place, ○ means right symbol, wrong place. Crack it in as few guesses as you can.');
      }
      const r = await play('cipher');
      if (r.exited) { await say('desmoulins', 'Go. The letters will keep.'); return; }
      flag('cipherDone', true); marker('desmoulins', null);
      artifact('A decoded royal letter', 'A copy of a coded letter from the court, with the decoded words written above. Letters like these helped condemn the king in 1792.');
      await say('desmoulins', 'Brilliant! Now go and meet Madame de Gouges, east of the Hôtel de Ville. She has questions for you.');
      objective('Meet Olympe de Gouges, near the houses north-east of the square.');
      marker('olympe', '!');
    },
    async olympe() {
      if (flag('finalDone')) { await say('olympe', 'Go, and tell them: a woman has the right to mount the scaffold, so she must have the right to speak in the Assembly too.'); return; }
      if (!flag('cipherDone')) { await say('olympe', 'Olympe de Gouges. I am writing a play. Later.'); return; }
      if (!flag('oTalked')) {
        flag('oTalked', true);
        await say('olympe', 'Olympe de Gouges. They are writing the Rights of Man. Man! What about woman? In 1791 I will publish the Declaration of the Rights of Woman. Women are born free and equal too.');
        await astro('The Assembly ignored her. Women in France got the vote only in 1944. Serious note: Olympe de Gouges was guillotined in 1793, during the {{terror|Reign of Terror}}, for criticizing Robespierre. About 17,000 people were officially executed in the Terror.');
        await say('olympe', 'Now let me see if you understand this revolution better than the Assembly does.');
      }
      const r = await play('final');
      if (r.exited) { await say('olympe', 'Go. Come back with your answers.'); return; }
      flag('finalDone', true); marker('olympe', null);
      artifact('The Declaration of the Rights of Woman', 'Olympe de Gouges\'s pamphlet of 1791, rewriting each article of the Rights of Man to include women.');
      await astro('Paris done! The revolution will spread to France\'s richest colony, where half a million enslaved people heard about the Rights of Man too. That is where we go next, and I will be serious there. Portal is south.');
      objective('Walk south to the time portal.');
      portal();
    },
    async raimond() {
      await say('raimond', 'Julien Raimond, from Saint-Domingue. My father was French, my mother of African descent. I own land and pay taxes, but the colonial laws say I cannot be a lawyer, a doctor, or sit at the same table as a white man. I have come to Paris to demand our rights.');
      await astro('{{freecolor|Free people of color}} like Raimond pushed the Assembly to grant them rights. The question of rights in the colonies would explode in 1791. More in Saint-Domingue.');
    },
    async baker() {
      await say('baker', 'Pierre, baker. The harvest last year was terrible, hail destroyed it. Flour costs a fortune. People think we bakers are hoarding bread. In October, the women of Paris will march to Versailles to get bread from the king himself.');
      await astro('Hunger was a huge cause of the revolution. The Women\'s March on Versailles in October 1789 forced the royal family to move to Paris, where the people could watch them.');
    },
    async sieyes() {
      await say('sieyes', 'Abbé Sieyès. My pamphlet asked: What is the Third Estate? Everything. What has it been until now? Nothing. What does it want? To become something.');
      await astro('A priest in the First Estate arguing for the {{thirdestate|Third Estate}}. His pamphlet helped persuade the Third Estate to declare itself the {{nationalassembly|National Assembly}} in June 1789.');
    },
    async louise() {
      if (flag('huntDone')) { await say('louise', 'You found them all! When I grow up I will measure everything in meters. Even my brother.'); return; }
      if (flag('huntStarted')) { await say('louise', `You have found ${api.inventionsFound()} of 5! Use the radar. More bars means closer!`); return; }
      marker('louise', null);
      await say('louise', 'Bonjour! My father says the revolution will change everything, even the calendar. Five new things are hidden around Paris. Will you help me find them?');
      await astro('Radar on. Five things the Enlightenment and the revolution gave France.');
      flag('huntStarted', true);
      api.startHunt();
    },
  };
}

export const QUIZ1 = {
  title: 'Paris Round 1 · The Old Regime Falls',
  subtitle: 'Live from the barricade, Paris, July 1789',
  time: 25,
  friend: { name: 'Jacques' },
  questions: [
    { q: 'Which group was the Third Estate?', options: [{ t: 'Commoners: peasants, workers and the middle class', ok: true }, { t: 'The clergy: bishops, priests, monks and nuns' }, { t: 'The nobles: families with titles and privileges' }, { t: 'The royal family and the court at Versailles' }], why: '{{thirdestate|Third Estate}}: about 97 percent of the people.' },
    { q: 'Why was France bankrupt in 1789?', options: [{ t: 'Wars, including helping the Americans, and an unfair tax system', ok: true }, { t: 'A plague that had killed half of the taxpayers of France' }, { t: 'A long and costly war against Spain in the 1780s' }, { t: 'It had no colonies, so it could not sell sugar or coffee' }], why: 'Debt, plus nobles and clergy paid few taxes.' },
    { q: 'What happened on 14 July 1789?', options: [{ t: 'Crowds stormed the Bastille', ok: true }, { t: 'The king was executed' }, { t: 'Napoleon crowned himself' }, { t: 'France declared war on Britain' }], why: 'The {{bastille|Bastille}}.' },
    { q: 'In the Tennis Court Oath, the National Assembly swore to...', options: [{ t: 'Not break up until France had a constitution', ok: true }, { t: 'Restore the king\'s full power' }, { t: 'Invade Austria and arrest the queen\'s family' }, { t: 'Ban tennis and other games of the nobles' }], why: '{{nationalassembly|National Assembly}}, June 1789.' },
    { q: 'Who were the sans-culottes?', options: [{ t: 'Working people of Paris who pushed for radical change', ok: true }, { t: 'Nobles who fled France to raise armies abroad' }, { t: 'Priests who refused to obey the new government' }, { t: 'British soldiers sent to rescue the royal family' }], why: '{{sansculottes|Sans-culottes}}: without knee breeches.' },
    { q: 'What did the tricolor cockade represent?', options: [{ t: 'Support for the revolution', ok: true }, { t: 'Support for the queen and her family' }, { t: 'A bakery in Paris' }, { t: 'The Catholic Church in France' }], why: 'Blue, white and red.' },
    { q: 'Which Enlightenment idea did "What is the Third Estate?" support?', options: [{ t: 'Power should come from the nation, not from birth', ok: true }, { t: 'Kings rule by divine right, chosen by God' }, { t: 'Rule by priests, who speak for God on earth' }, { t: 'Mercantilism: a nation grows rich by exporting' }], why: 'Popular sovereignty.' },
    { q: 'Why did bread matter so much in 1789?', options: [{ t: 'Bad harvests made it very expensive, and it was the main food of the poor', ok: true }, { t: 'Bread was banned by the king, so people had to bake it in secret at home' }, { t: 'Only nobles ate bread, so they feared losing it' }, { t: 'Bakers were leaders of the Third Estate' }], why: 'Hunger fuelled anger.' },
  ],
};

export const QUIZ_FINAL = {
  title: 'Paris Grand Final · Revolution and Its Limits',
  subtitle: 'Live from the street, with Olympe de Gouges',
  time: 30,
  friend: { name: 'Camille Desmoulins' },
  questions: [
    { q: 'What did the Declaration of the Rights of Man (1789) proclaim?', options: [{ t: 'Men are born free and equal in rights, and power comes from the nation', ok: true }, { t: 'The king rules by God\'s will' }, { t: 'Only nobles have rights, because their families have served the king' }, { t: 'France will become a British colony' }], why: '{{rightsofman|Rights of Man}}.' },
    { q: 'What was the Reign of Terror?', options: [{ t: 'A period of mass executions of suspected enemies of the revolution, 1793 to 1794', ok: true }, { t: 'A British invasion that burned much of Paris' }, { t: 'A famine that followed the bad harvests of 1788 and 1789 across northern France' }, { t: 'The fear felt by nobles after the Bastille fell' }], why: '{{terror|The Terror}}, under Robespierre.' },
    { q: 'What happened to King Louis XVI?', options: [{ t: 'He was tried and executed by guillotine in 1793', ok: true }, { t: 'He ruled as a constitutional king until 1830' }, { t: 'He escaped to Austria and ruled from exile' }, { t: 'He became emperor of the French in 1804' }], why: 'The monarchy was abolished in 1792.' },
    { q: 'How did Napoleon spread revolutionary ideas?', options: [{ t: 'By conquering Europe and imposing laws like the Napoleonic Code', ok: true }, { t: 'By writing poems and plays that were read in every country' }, { t: 'By restoring all the old kings' }, { t: 'By sending teachers and books to every country' }], why: '{{napoleon|Napoleon}}: legal equality, but no democracy.' },
    { q: 'Why is the French Revolution linked to the rise of nationalism?', options: [{ t: 'People began to see themselves as citizens of a nation, not subjects of a king', ok: true }, { t: 'It made everyone loyal to the pope' }, { t: 'It ended all wars in Europe by creating one government for every people' }, { t: 'It created the European Union' }], why: '{{nationalism|Nationalism}}: one of the big themes of Unit 5.' },
    { q: 'Which group\'s demand for rights did the Assembly IGNORE?', options: [{ t: 'Women, like Olympe de Gouges', ok: true }, { t: 'Wealthy bourgeois men of the towns' }, { t: 'The Third Estate deputies' }, { t: 'Landowners in the countryside' }], why: 'Women got the vote in France in 1944.' },
    { q: 'How was the French Revolution MORE radical than the American one?', options: [{ t: 'It overthrew and executed the king, attacked the Church and nobles, and reshaped society', ok: true }, { t: 'It was less radical in every way' }, { t: 'It only changed taxes and left the king in power' }, { t: 'It kept the king in full power' }], why: 'A social revolution, not only independence.' },
    { q: 'Which BEST explains why France abolished slavery in its colonies in 1794?', options: [{ t: 'The enslaved people of Saint-Domingue had risen up and forced the issue', ok: true }, { t: 'The king ordered it shortly before his trial and execution' }, { t: 'Britain forced France to' }, { t: 'There was no slavery in French colonies' }], why: 'Next stop: Saint-Domingue.' },
    { source: { h: 'Source: Olympe de Gouges, Declaration of the Rights of Woman and of the Female Citizen, 1791', text: '"Woman is born free and lives equal to man in her rights... Woman has the right to mount the scaffold; she must equally have the right to mount the speaker\'s platform."' }, q: 'De Gouges is using the Rights of Man to argue that...', options: [{ t: 'The revolution\'s own principles should apply to women too', ok: true }, { t: 'Women should not be citizens' }, { t: 'The king should return and rule with the help of the queen' }, { t: 'Men should lose their rights' }], why: 'Using the revolution\'s logic against its limits.' },
    { source: { h: 'Same source', text: '"...she must equally have the right to mount the speaker\'s platform."' }, q: 'This document is evidence that Enlightenment ideas...', options: [{ t: 'Were used by groups excluded from them to demand rights', ok: true }, { t: 'Were only for kings and the nobles who advised them at court' }, { t: 'Were accepted by all revolutionaries as applying to women' }, { t: 'Opposed all revolutions' }], why: 'A key pattern for Unit 5 and beyond.' },
  ],
};

export function journal(state) {
  const f = state.flags;
  return [
    { done: f.treesDone, started: true, name: 'Big puzzle: Liberty Trees', hint: 'Jacques the carpenter, on the main street.', game: 'trees' },
    { done: f.quiz1Done, started: f.treesDone, name: 'Game show: Paris Round 1', hint: f.treesDone ? 'Madame Margot, near the barricade.' : 'Locked.', game: 'quiz1' },
    { done: f.cipherDone, started: f.quiz1Done, name: 'Big puzzle: The Queen\'s Cipher', hint: f.quiz1Done ? 'Camille Desmoulins, at the Palais-Royal café (west).' : 'Locked.', game: 'cipher' },
    { done: f.finalDone, started: f.cipherDone, name: 'Game show: Paris Grand Final', hint: f.cipherDone ? 'Olympe de Gouges, north-east of the square.' : 'Locked.', game: 'final' },
  ];
}
export const RESULTS = [['trees', 'Liberty Trees'], ['quiz1', 'Time Trivia Round 1'], ['cipher', 'The Queen\'s Cipher'], ['final', 'Paris Grand Final']];
export const LEARNED = 'France\'s debt, unfair taxes on the {{thirdestate|Third Estate}} and hunger led the {{estates|estates}} to break apart: the commoners formed the {{nationalassembly|National Assembly}}, the crowd stormed the {{bastille|Bastille}}, and the {{rightsofman|Rights of Man}} declared equality. The {{sansculottes|sans-culottes}} pushed it further: the king was executed and the {{terror|Terror}} followed, until {{napoleon|Napoleon}} took power. The revolution spread {{nationalism}}, but women like Olympe de Gouges and {{freecolor|free people of color}} had to fight for the rights it promised.';

export const INVENTIONS = [
  { id: 'encyclo', name: 'The Encyclopédie', ic: '📚', pos: [-24, -8], text: 'Diderot\'s giant encyclopedia (1751-1772): all human knowledge, explained with reason. Church and king tried to ban it.' },
  { id: 'guillotine', name: 'The guillotine', ic: '⚔️', pos: [24, 6], text: 'Adopted in 1792 as a "humane" and equal way to execute: the same death for nobles and commoners. It became the symbol of the Terror.' },
  { id: 'balloon', name: 'The hot-air balloon', ic: '🎈', pos: [-23, 25], text: 'The Montgolfier brothers flew the first passenger balloon over Paris in 1783. Franklin was in the crowd.' },
  { id: 'metric', name: 'The metric system', ic: '📏', pos: [5, 24], text: 'Created by the revolution in the 1790s: the meter, the gram, everything in tens. Today almost every country uses it.' },
  { id: 'cockade', name: 'The tricolor flag', ic: '🇫🇷', pos: [-4, -20], text: 'Blue, white and red, from the cockade of 1789. It became the flag of the French nation, and a model for other national flags.' },
];
export const HUNT_HINT = 'Louise, near the portal path on the south side.';
export const HUNT_DONE = { artifact: ['Inventions of the revolution', 'An encyclopedia, a guillotine, a balloon, the meter and a flag. Reason and revolution, for better and worse.'], kid: 'louise', bubble: 'All five! Louise will want to hear about this. Go and tell her.' };
