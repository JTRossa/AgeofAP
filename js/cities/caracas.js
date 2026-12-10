// Level 5 · City 5: Caracas, Venezuela, July 1811
// AP World History: Modern, Topic 5.2 Nationalism and Revolutions (Latin American independence), with review of Unit 5.
// Structure: opening film → 2 big puzzles (The Cattle Drive, The Hacienda Rows) + 2 game shows, plus the hunt.
import { buildCaracas } from './caracas-world.js';
import { cattleDrive, haciendaRows } from '../puzzles26.js';
import { quizShow } from '../quizshow.js';

export const buildWorld = buildCaracas;
export const MUSIC = { intro: 'audio/music/caracas-intro.mp3', walk: 'audio/music/caracas-walk.mp3' };
export const VOICES = { rafael: 200, host: 390, tovar: 240, bolivar: 220, miranda: 170, hipolita: 330, peninsular: 260, padre: 190, lucia: 480 };
export const LOWER = ['creole', 'peninsular', 'pardo', 'llanero', 'casta'];
export const NEXT = null;
export const START_HINT = 'The <b>!</b> marks your mission. Rafael, a llanero, is with the horses on the west side of the plaza.';
export const GAMES = { drive: p => cattleDrive(p), rows: p => haciendaRows(p), quiz1: () => quizShow(QUIZ1), final: () => quizShow(QUIZ_FINAL) };
export const GAME_NAMES = { drive: 'The Cattle Drive', rows: 'The Hacienda Rows', quiz1: 'Time Trivia: Caracas Round 1', final: 'Time Trivia: Level 5 Grand Final' };

export const WARDROBE = [
  { id: 'llanero', name: 'Llanero', note: 'A wide straw hat, a light shirt and a lance. Llaneros rode barefoot and were the best cavalry in the Americas.', boy: { shirt: 0xf2ede0, pants: 0x6b4423, belt: 0xa8281c, hat: 'traveller', hatColor: 0xd8c08a }, girl: { shirt: 0xf2ede0, pants: 0x6b4423, belt: 0xa8281c, hat: 'traveller', hatColor: 0xd8c08a, hair: 'long' } },
  { id: 'mantuano', name: 'Mantuano (Creole elite)', note: 'Fine European clothes. Rich Creole women wore the "manto", a black shawl, to church, which gave the elite its nickname.', boy: { shirt: 0x1f3a6a, pants: 0xf2ede0, belt: 0xd4a017, hat: 'cap', hatColor: 0x1b1b1b }, girl: { shirt: 0x1b1b1b, pants: 0x1b1b1b, robe: true, belt: 0xd4a017, hat: 'headwrap', hatColor: 0x1b1b1b } },
  { id: 'patriot', name: 'Patriot soldier', note: 'Many soldiers of independence wore whatever they had, with a yellow, blue and red cockade, Miranda\'s colors.', boy: { shirt: 0x2e5fa8, pants: 0xf2ede0, belt: 0xd4a017, hat: 'cap', hatColor: 0xa8281c }, girl: { shirt: 0x2e5fa8, pants: 0xf2ede0, belt: 0xd4a017, hat: 'cap', hatColor: 0xa8281c, hair: 'long' } },
];

export const LEVEL = {
  id: 'L5-caracas',
  title: 'Level 5 · Revolutions',
  place: 'Caracas, Venezuela · July 1811',
  currency: { name: 'pesos', label: 'Silver pesos', glyph: '$', note: 'Spanish silver pesos, the same pieces of eight you met in Potosí and Manila', rate: 4.5 },
  start: { x: 0, z: 19 },
  artifactsTotal: 5,
  cityName: 'Caracas',
};

export const GLOSSARY = {
  'creole': { term: 'Creoles (criollos)', def: 'People of Spanish descent born in the Americas. Many were rich, but the top jobs went to people born in Spain. Creoles led most independence movements.', vi: 'người Creole (criollo)' },
  'peninsular': { term: 'Peninsulares', def: 'People born in Spain (the Iberian Peninsula) living in the colonies. They held the highest offices in government and the Church.', vi: 'người bán đảo (peninsulares)' },
  'pardo': { term: 'Pardos', def: 'Free people of mixed African, European and Indigenous descent. In Venezuela they were about half the population, and wanted equal rights.', vi: 'người pardo (lai)' },
  'llanero': { term: 'Llaneros', def: 'Cowboys of the Venezuelan plains (llanos), mostly of mixed descent. Their cavalry fought first for Spain, then for Bolívar.', vi: 'người chăn bò đồng bằng (llanero)' },
  'casta': { term: 'Casta system', def: 'The Spanish colonial ranking of people by ancestry: peninsulares, Creoles, mestizos, pardos, Indigenous people and enslaved Africans.', vi: 'hệ thống đẳng cấp (casta)' },
  'bolivar': { term: 'Simón Bolívar', def: 'A Creole from Caracas who led the wars that freed Venezuela, Colombia, Ecuador, Peru and Bolivia from Spain. Called "the Liberator".', vi: 'Simón Bolívar' },
  'miranda': { term: 'Francisco de Miranda', def: 'A Venezuelan revolutionary who fought in the American Revolution and as a general in the French Revolution, and led the first Venezuelan republic.', vi: 'Francisco de Miranda' },
  'napoleonspain': { term: 'Napoleon in Spain', def: 'In 1808 Napoleon invaded Spain and put his brother on the throne. Colonies set up their own governments, which led to independence.', vi: 'Napoléon xâm lược Tây Ban Nha' },
  'jamaica': { term: 'Jamaica Letter', def: 'Bolívar\'s 1815 letter explaining why Spanish America should be independent, and his doubts about whether it was ready for democracy.', vi: 'Thư Jamaica' },
};

export const CAST = {
  rafael: { name: 'Rafael', title: 'Llanero, a cowboy of the plains', look: { shirt: 0xf2ede0, pants: 0x6b4423, hat: 'traveller', hatColor: 0xd8c08a, face: 'grin', skin: 0x8a5a3a, belt: 0xa8281c }, pos: [-10, 3.4], face: Math.PI / 2, marker: '!' },
  host: { name: 'Juana', title: 'Pardo arepa seller, and game show host', look: { shirt: 0xd4a017, pants: 0x2e5fa8, robe: true, hat: 'headwrap', hatColor: 0xa8281c, face: 'grin', skin: 0x8a5a3a, belt: 0xa8281c }, pos: [0, -5], face: 0, marker: null },
  tovar: { name: 'Martín Tovar Ponte', title: 'Cacao planter and member of congress', look: { shirt: 0x1f3a6a, pants: 0xf2ede0, hat: 'cap', hatColor: 0x1b1b1b, face: 'smile', belt: 0xd4a017 }, pos: [13.6, 10], face: -Math.PI / 2, marker: null },
  bolivar: { name: 'Simón Bolívar', title: 'Creole officer, age 28', look: { shirt: 0x1f3a6a, pants: 0xf2ede0, hat: 'none', face: 'stern', belt: 0xd4a017, hair: 'long', hairColor: 0x2b1a10 }, pos: [-1, -13], face: 0, marker: null },
  miranda: { name: 'Francisco de Miranda', title: 'General, veteran of three revolutions', look: { shirt: 0x1f3a6a, pants: 0xf2ede0, hat: 'cap', hatColor: 0x1b1b1b, face: 'beard', belt: 0xd4a017, hair: 'long', hairColor: 0xd8d8d8 }, pos: [-13.4, -6], face: Math.PI / 2, marker: null },
  hipolita: { name: 'Hipólita', title: 'Enslaved woman who raised Simón Bolívar', look: { shirt: 0xf2ede0, pants: 0x6a5a8a, robe: true, hat: 'headwrap', hatColor: 0xf2ede0, face: 'smile', skin: 0x4a2e1c, belt: 0x6b4423 }, pos: [-4, 12], face: Math.PI / 2, marker: null },
  peninsular: { name: 'Don Manuel', title: 'Merchant born in Spain', look: { shirt: 0x7a2a3a, pants: 0x1b1b1b, hat: 'cap', hatColor: 0x7a2a3a, face: 'stern', belt: 0xd4a017 }, pos: [10, -11], face: 0, marker: null },
  padre: { name: 'Padre Ramón', title: 'A royalist priest', look: { shirt: 0x1b1b1b, pants: 0x1b1b1b, robe: true, hat: 'none', face: 'stern', belt: 0x1b1b1b }, pos: [5, -12], face: 0, marker: null },
  lucia: { name: 'Lucía', title: 'Curious kid', look: { shirt: 0xd4a017, pants: 0xa8281c, robe: true, hat: 'none', face: 'grin', hair: 'braids', skin: 0xb07a50 }, pos: [2, 21], face: 0, marker: '?' },
};

export const OBJECTIVE_START = 'Find Rafael the llanero, with the horses on the west side of the plaza.';

export const CINEMATIC = [
  { type: 'image', audio: 'audio/l5e/cine1.mp3', dur: 11.1, text: 'Caracas, July 1811. The congress of Venezuela has just declared independence from Spain, the first Spanish colony in South America to do so.',
    imgs: [{ file: 'Firma del acta de independencia de Venezuela.jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'Study for the Signing of the Declaration of Independence of Venezuela, by Martín Tovar y Tovar, 1876. Public domain.' }] },
  { type: 'image', audio: 'audio/l5e/cine2.mp3', dur: 9.5, text: 'The old revolutionary Francisco de Miranda, who fought in both the American and the French revolutions, has come home to lead it.',
    imgs: [{ file: 'Francisco de Miranda by Tovar y Tovar.jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'Francisco de Miranda, by Martín Tovar y Tovar. Public domain.' }] },
  { type: 'image', audio: 'audio/l5e/cine3.mp3', dur: 15.3, text: 'So has a rich young Creole officer, Simón Bolívar. Creoles are tired of Spanish-born officials ruling over them. And in 1808 Napoleon invaded Spain and took its king prisoner. The empire began to crack.',
    imgs: [{ file: 'Simón Bolívar by Pedro José Figueroa.jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'Simón Bolívar, attributed to Pedro José Figueroa, 1810s. Museo Nacional de Colombia. Public domain.' }] },
  { type: 'image', audio: 'audio/l5e/cine4.mp3', dur: 14.9, text: 'Independence will take ten years of brutal war, until Bolívar\'s victory at Carabobo in 1821. And Creoles, pardos, enslaved people and llaneros all want different things from it.',
    imgs: [{ file: 'Batalla de Carabobo.JPG', kb: 'panRight', contain: true, bg: '#1b1b1b', credit: 'The Battle of Carabobo, 1821, by Martín Tovar y Tovar, 1887. Public domain.' }] },
  { type: 'game', audio: 'audio/l5e/cine5.mp3', dur: 4.0, text: 'Welcome to Caracas, the first republic.',
    from: [0, 26, 44], to: [0, 9, 30], look: [0, 1, 19], lookTo: [0, 1, 19] },
];

export const INTRO = [
  { title: 'Welcome to Caracas', body: 'Tap <span class="term" data-k="creole">underlined words</span> for definitions and the Vietnamese.<br><br>The money here is the silver <b>peso</b> again, the global coin you followed from Potosí to Manila.', astro: 'The last city of Level 5, and the last revolution: Spanish America. You have seen this movie before, in Philadelphia, Paris and Saint-Domingue. Your job here is to compare. Who led it, who joined it, who got left out?' },
];

export function quests(api) {
  const { say, astro, flag, artifact, objective, marker, portal, play } = api;
  return {
    async rafael() {
      if (flag('driveDone')) { await say('rafael', 'The herd is in. Go and eat an arepa with Juana in the plaza. She talks more than a parrot, but she knows everything.'); return; }
      if (api.progressOf('drive')) await say('rafael', 'Back on the horse? Good.');
      else {
        await say('rafael', '¡Epa! Rafael, llanero. We brought a herd up from the plains for the city, and for the new republic\'s soldiers. The pastures are scattered: we must drive the cattle through each one once, in order, no doubling back. Help me plan the route.');
        await astro('The {{llanero|llaneros}} were mostly {{pardo|pardos}}, people of mixed descent, the largest group in Venezuela. Whether they backed the republic or the king decided who won. In 1814, they fought for Spain.');
        await astro('A new puzzle: number the pastures 1, 2, 3... so each number sits next to the one before. You can leave and come back.');
      }
      const r = await play('drive');
      if (r.exited) { await say('rafael', 'Go and rest. The cattle are not in a hurry.'); return; }
      flag('driveDone', true); marker('rafael', null);
      artifact('A llanero\'s lance', 'A long wooden lance with an iron tip. Llanero cavalry charged with lances and often beat soldiers with muskets.');
      await say('rafael', '¡Eso! Perfect route. Take my old lance. Now go and see Juana in the plaza.');
      objective('Find Juana, the arepa seller, in the plaza.');
      marker('host', '!');
    },
    async host() {
      if (flag('driveDone') && !flag('quiz1Done')) {
        await say('host', '¡Arepas! Hot arepas! Patriots, royalists, and you, señor, who changes sides every Tuesday! Welcome to Astro\'s Time Trivia!');
        const r = await play('quiz1');
        if (r.exited) { await say('host', 'Leaving without an arepa? Crazy!'); return; }
        flag('quiz1Done', true); marker('host', null);
        artifact('An arepa', 'A maize flatbread, eaten in Venezuela since long before the Spanish. Maize again: the Columbian Exchange crop that stayed home too.');
        await say('host', '¡Muy bien! Don Martín Tovar needs help at his cacao grove, on the east side. He signed the declaration, and now his hacienda is a mess.');
        objective('Find Martín Tovar Ponte at the cacao grove (east).');
        marker('tovar', '!');
        return;
      }
      await say('host', 'The Creoles say "liberty"! My cousin asked: liberty for pardos too? They changed the subject.');
    },
    async tovar() {
      if (flag('rowsDone')) { await say('tovar', 'The grove is planted. Simón Bolívar is in front of the cathedral. He wants to meet you. He is young and impatient.'); return; }
      if (!flag('quiz1Done')) { await say('tovar', 'Martín Tovar. I am busy with congress. Later.'); return; }
      if (api.progressOf('rows')) await say('tovar', 'Back to the rows? Good.');
      else {
        await say('tovar', 'Martín Tovar Ponte. My family has grown cacao for generations. Now I am also a congressman of a new republic! My overseer wants to replant with cacao and coffee, balanced, each row and column different. Help me.');
        await astro('The Takuzu puzzle from Beijing, with cacao and coffee. Tovar was a {{creole|Creole}} "Mantuano", the cacao-planting elite. They wanted to rule themselves, not to change the social order. Most of their haciendas were worked by enslaved people.');
      }
      const r = await play('rows');
      if (r.exited) { await say('tovar', 'Go. Come back when you have time.'); return; }
      flag('rowsDone', true); marker('tovar', null);
      artifact('A cacao pod', 'A ripe yellow pod full of beans. Cacao made the Caracas elite rich enough to dream of independence.');
      await say('tovar', '¡Magnífico! Simón Bolívar wants to meet you, in front of the cathedral.');
      objective('Meet Simón Bolívar in front of the cathedral (north).');
      marker('bolivar', '!');
    },
    async bolivar() {
      if (flag('finalDone')) { await say('bolivar', 'Go! I will not rest until South America is free. It will take me years. It will take everything.'); return; }
      if (!flag('rowsDone')) { await say('bolivar', 'Simón Bolívar. I am arguing with congress. Later.'); return; }
      if (!flag('bTalked')) {
        flag('bTalked', true);
        await say('bolivar', 'Simón Bolívar. In Rome, on a hill, I swore an oath that I would not rest until Spanish America was free. Yesterday I told the Patriotic Society: three hundred years of calm, is that not enough? Let us lay the cornerstone of South American liberty without fear.');
        await astro('{{bolivar|Bolívar}} read Locke, Rousseau and Montesquieu with his tutor. He admired the United States, but feared Spanish America was not ready for democracy. Later he became a dictator himself, to hold his new state, Gran Colombia, together. It broke apart anyway.');
        await astro('Serious note: in March 1812 an earthquake destroyed Caracas. Royalist priests said it was God\'s punishment for rebellion. The first republic fell that year, and Miranda died in a Spanish prison. The war that followed was so brutal that both sides declared "war to the death".');
        await say('bolivar', 'Now. Show me that you understand the revolutions of our age.');
      }
      const r = await play('final');
      if (r.exited) { await say('bolivar', 'Go, then.'); return; }
      flag('finalDone', true); marker('bolivar', null);
      artifact('Bolívar\'s sword', 'A gilded sword. Bolívar fought over a hundred battles and freed six present-day countries. He died poor in 1830, believing he had "plowed the sea".');
      await astro('Level 5 complete! Philadelphia, Paris, Saint-Domingue, Manchester, Caracas: political revolutions and an industrial one. Next level: what those new industrial powers did to the rest of the world. The portal is south.');
      objective('Walk south to the time portal.');
      portal();
    },
    async miranda() {
      await say('miranda', 'Francisco de Miranda. I fought the British at Pensacola, in the Spanish army, during the American war. I was a general of the French Revolution, my name is on the Arc de Triomphe. I designed our flag: yellow, blue and red. Now, finally, I lead my own country.');
      await astro('{{miranda|Miranda}} shows how connected the Atlantic revolutions were. Ideas, people and weapons moved between them. In 1812, Bolívar and other officers handed Miranda over to the Spanish, believing he had betrayed them.');
    },
    async hipolita() {
      await say('hipolita', 'I am Hipólita. I nursed little Simón when his mother was sick, and raised him. He calls me his mother and his father. But I am still enslaved, in the house of his family.');
      await astro('No jokes. Venezuela\'s first republic did not free enslaved people. Bolívar later freed those he owned and promised freedom to enslaved men who joined his army, partly after help from Haiti, whose president Pétion asked him to end slavery. Venezuela abolished slavery only in 1854.');
    },
    async peninsular() {
      await say('peninsular', 'Don Manuel, from Cádiz. These Creoles call themselves patriots, but they only want our jobs and our power. Without the King, they will fight each other, and the pardos will turn on them all.');
      await astro('{{peninsular|Peninsulares}} held the top posts in the {{casta|casta system}}. Many Creoles feared exactly what Don Manuel says: a race war like Haiti. That fear made many Creoles cautious.');
    },
    async padre() {
      await say('padre', 'Padre Ramón. The King was given his crown by God. Rebellion against him is rebellion against heaven. Mark my words: God will punish this city.');
      await astro('The Church was a pillar of Spanish rule, though some priests, like Hidalgo in Mexico, led revolts. After the 1812 earthquake, sermons like this turned many people against the republic.');
    },
    async lucia() {
      if (flag('huntDone')) { await say('lucia', 'You found them all! When I grow up I will be a general. Or a printer. Or both.'); return; }
      if (flag('huntStarted')) { await say('lucia', `You have found ${api.inventionsFound()} of 5! Use the radar. More bars means closer!`); return; }
      marker('lucia', null);
      await say('lucia', '¡Hola! Five things about our new republic are hidden around Caracas. Will you help me find them before the soldiers do?');
      await astro('Radar on. Five pieces of Venezuelan independence.');
      flag('huntStarted', true);
      api.startHunt();
    },
  };
}

export const QUIZ1 = {
  title: 'Caracas Round 1 · Spanish America',
  subtitle: 'Live from the Plaza Mayor, Caracas, 1811',
  time: 25,
  friend: { name: 'Rafael' },
  questions: [
    { q: 'Who were the Creoles?', options: [{ t: 'People of Spanish descent born in the Americas', ok: true }, { t: 'People born in Spain who held the top offices' }, { t: 'Indigenous nobles who kept their rank under Spain' }, { t: 'French soldiers sent by Napoleon to occupy the colonies' }], why: '{{creole|Creoles}}.' },
    { q: 'Who held the top jobs in the Spanish colonies?', options: [{ t: 'Peninsulares, people born in Spain', ok: true }, { t: 'Pardos, free people of mixed descent' }, { t: 'Llaneros, the cowboys of the plains' }, { t: 'Enslaved Africans' }], why: '{{peninsular|Peninsulares}}.' },
    { q: 'Which event in 1808 triggered independence movements?', options: [{ t: 'Napoleon invaded Spain and removed its king', ok: true }, { t: 'The Haitian Revolution began in the Caribbean' }, { t: 'The steam engine was invented' }, { t: 'Spain abolished slavery in all its colonies' }], why: '{{napoleonspain|Napoleon in Spain}}.' },
    { q: 'Who were the pardos?', options: [{ t: 'Free people of mixed African, European and Indigenous descent', ok: true }, { t: 'Spanish priests sent to run the missions' }, { t: 'British merchants' }, { t: 'Inca nobles who kept their titles under Spanish rule' }], why: '{{pardo|Pardos}}: about half of Venezuela.' },
    { q: 'What was the casta system?', options: [{ t: 'A ranking of people by ancestry', ok: true }, { t: 'A type of cacao grown near the coast' }, { t: 'A Spanish army unit' }, { t: 'A trade route across the Atlantic' }], why: '{{casta|Casta system}}.' },
    { q: 'What was Venezuela\'s main export in the 1700s?', options: [{ t: 'Cacao', ok: true }, { t: 'Silver' }, { t: 'Silk' }, { t: 'Tea' }], why: 'Chocolate for Mexico and Spain.' },
    { q: 'Who designed Venezuela\'s yellow, blue and red flag?', options: [{ t: 'Francisco de Miranda', ok: true }, { t: 'Napoleon Bonaparte' }, { t: 'George Washington' }, { t: 'King Ferdinand VII' }], why: '{{miranda|Miranda}}, 1806.' },
    { q: 'Which earlier revolution did many Creoles FEAR would happen in their own lands?', options: [{ t: 'The Haitian Revolution', ok: true }, { t: 'The Glorious Revolution' }, { t: 'The Industrial Revolution' }, { t: 'The Meiji Restoration' }], why: 'A revolution from below.' },
  ],
};

export const QUIZ_FINAL = {
  title: 'Level 5 Grand Final · The Age of Revolutions',
  subtitle: 'Live from the cathedral steps, with Simón Bolívar',
  time: 30,
  friend: { name: 'Francisco de Miranda' },
  questions: [
    { q: 'Which BEST explains a shared cause of the American, French, Haitian and Latin American revolutions?', options: [{ t: 'Enlightenment ideas about rights and popular sovereignty', ok: true }, { t: 'The invention of the railway' }, { t: 'A shared religion that told people to overthrow kings' }, { t: 'The fall of the Ottoman Empire' }], why: 'Topic 5.1 feeds 5.2.' },
    { q: 'Which revolution most fully changed its society\'s social order?', options: [{ t: 'The Haitian Revolution, which ended slavery', ok: true }, { t: 'The American Revolution, which ended slavery' }, { t: 'Venezuelan independence' }, { t: 'None of them changed society at all' }], why: 'Comparison: the most radical social change.' },
    { q: 'Which group mainly LED independence in Spanish America?', options: [{ t: 'Creoles', ok: true }, { t: 'Peninsulares' }, { t: 'Enslaved Africans' }, { t: 'The Catholic Church' }], why: '{{creole|Creole}} elites.' },
    { q: 'How was Latin American independence like the American Revolution?', options: [{ t: 'Colonial elites led it and kept much of the social hierarchy', ok: true }, { t: 'Both ended slavery at once' }, { t: 'Both were led by enslaved people' }, { t: 'Both restored kings to power after only a few years' }], why: 'Political, not social, revolutions.' },
    { q: 'Which BEST describes Bolívar\'s goal?', options: [{ t: 'Independence and a large, united South American republic', ok: true }, { t: 'Returning the colonies to Spain' }, { t: 'Joining the United States as a group of new southern states' }, { t: 'Creating many small kingdoms' }], why: 'Gran Colombia, which broke apart in 1830.' },
    { q: 'Which was a result of the Industrial Revolution? (Unit 5 review)', options: [{ t: 'Growth of cities and a new working class', ok: true }, { t: 'Fewer factories and smaller towns' }, { t: 'The end of trade between continents' }, { t: 'A return to farming everywhere' }], why: 'Manchester!' },
    { q: 'How did nationalism change in this period?', options: [{ t: 'People began to identify with nations and demand their own states', ok: true }, { t: 'It disappeared, as people became loyal only to their own villages' }, { t: 'Only kings cared about it' }, { t: 'It only existed in China' }], why: 'A defining force of the 1800s.' },
    { q: 'Which group was MOST often excluded from the rights these revolutions promised?', options: [{ t: 'Women, enslaved people and Indigenous peoples', ok: true }, { t: 'Wealthy Creole landowners and merchants' }, { t: 'Merchants in the port cities' }, { t: 'Military officers who led the armies' }], why: 'The pattern of the whole level.' },
    { source: { h: 'Source: Simón Bolívar, Jamaica Letter, 1815 (paraphrased)', text: '"We are neither Indian nor European, but a species between the legitimate owners of this country and the Spanish usurpers... We were never allowed to be magistrates or financiers, and seldom merchants."' }, q: 'Bolívar\'s complaint reflects the grievances of which group?', options: [{ t: 'Creoles shut out of power by peninsulares', ok: true }, { t: 'Enslaved Africans on the cacao estates' }, { t: 'Spanish officials sent out from Madrid' }, { t: 'British merchants' }], why: '{{jamaica|Jamaica Letter}}.' },
    { source: { h: 'Same source', text: '"...a species between the legitimate owners of this country and the Spanish usurpers..."' }, q: 'What does Bolívar suggest about Creole identity?', options: [{ t: 'Creoles felt neither fully European nor Indigenous, but American', ok: true }, { t: 'Creoles were loyal Spaniards' }, { t: 'Creoles wanted to return to Spain' }, { t: 'Creoles were Indigenous people who had always lived in the Americas' }], why: 'An emerging national identity.' },
  ],
};

export function journal(state) {
  const f = state.flags;
  return [
    { done: f.driveDone, started: true, name: 'Big puzzle: The Cattle Drive', hint: 'Rafael the llanero, with the horses (west).', game: 'drive' },
    { done: f.quiz1Done, started: f.driveDone, name: 'Game show: Caracas Round 1', hint: f.driveDone ? 'Juana, in the plaza.' : 'Locked.', game: 'quiz1' },
    { done: f.rowsDone, started: f.quiz1Done, name: 'Big puzzle: The Hacienda Rows', hint: f.quiz1Done ? 'Martín Tovar Ponte, at the cacao grove (east).' : 'Locked.', game: 'rows' },
    { done: f.finalDone, started: f.rowsDone, name: 'Game show: Level 5 Grand Final', hint: f.rowsDone ? 'Simón Bolívar, in front of the cathedral.' : 'Locked.', game: 'final' },
  ];
}
export const RESULTS = [['drive', 'The Cattle Drive'], ['quiz1', 'Time Trivia Round 1'], ['rows', 'The Hacienda Rows'], ['final', 'Level 5 Grand Final']];
export const LEARNED = 'When {{napoleonspain|Napoleon invaded Spain}} in 1808, {{creole|Creoles}} in Caracas, shut out of power by {{peninsular|peninsulares}} in the {{casta|casta system}}, took control and declared independence in 1811, led by {{miranda|Miranda}} and {{bolivar|Bolívar}}. {{pardo|Pardos}}, {{llanero|llaneros}} and enslaved people had their own goals, and their choices decided the long war. Like the American Revolution, it was led by elites and left much of the old hierarchy in place.';

export const INVENTIONS = [
  { id: 'flag', name: 'Miranda\'s flag', ic: '🏳️', pos: [-22, 13], text: 'Yellow, blue and red, first raised by Miranda in 1806. Venezuela, Colombia and Ecuador still use these colors.' },
  { id: 'press', name: 'The first printing press', ic: '🖨️', pos: [19, -12], text: 'Venezuela got its first press only in 1808, for the Gazeta de Caracas. Spain had limited printing in the colonies.' },
  { id: 'humboldt', name: 'Humboldt\'s barometer', ic: '🌡️', pos: [-23, -18], text: 'Alexander von Humboldt explored Venezuela in 1799 and 1800, measuring everything. Bolívar called him the true discoverer of South America.' },
  { id: 'cacao', name: 'Criollo cacao', ic: '🍫', pos: [25, 12], text: 'Venezuela\'s fine "criollo" cacao was the most prized in the world.' },
  { id: 'rousseau', name: 'Rousseau\'s Social Contract', ic: '📘', pos: [5, 22], text: 'Bolívar\'s tutor, Simón Rodríguez, raised him on Rousseau. Enlightenment books were smuggled into the colonies despite the Church.' },
];
export const HUNT_HINT = 'Lucía, near the portal path on the south side.';
export const HUNT_DONE = { artifact: ['Pieces of the first republic', 'A flag, a press, a barometer, a cacao pod and a book. Ideas and wealth, the fuel of independence.'], kid: 'lucia', bubble: 'All five! Lucía will want to hear about this. Go and tell her.' };
