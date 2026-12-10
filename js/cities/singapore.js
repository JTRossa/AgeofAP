// Level 6 · City 5: Singapore, Straits Settlements, 1890
// AP World History: Modern, Topics 6.6 Causes of Migration and 6.7 Effects of Migration, with 6.4 (tin, rubber,
// steamships) and a Level 6 review in the Grand Final.
// Structure: opening film → 2 big puzzles (Shophouse Signs, Weighing the Tin) + 2 game shows, plus the hunt.
import { buildSingapore } from './singapore-world.js';
import { shophouseSigns, weighTin } from '../puzzles31.js';
import { quizShow } from '../quizshow.js';

export const buildWorld = buildSingapore;
export const MUSIC = { intro: 'audio/music/singapore-intro.mp3', walk: 'audio/music/singapore-walk.mp3' };
export const VOICES = { ahseng: 230, host: 300, towkay: 200, ridley: 260, coolie: 190, velu: 210, ahmad: 220, meiling: 520 };
export const LOWER = ['freeport', 'coolie', 'indenture', 'remittance'];
export const NEXT = null;
export const START_HINT = 'The <b>!</b> marks your mission. Ah Seng, the sign painter, is on the street in front of the shophouses (north).';
export const GAMES = { signs: p => shophouseSigns(p), tin: p => weighTin(p), quiz1: () => quizShow(QUIZ1), final: () => quizShow(QUIZ_FINAL) };
export const GAME_NAMES = { signs: 'Shophouse Signs', tin: 'Weighing the Tin', quiz1: 'Time Trivia: Singapore Round 1', final: 'Time Trivia: Level 6 Grand Final' };

export const WARDROBE = [
  { id: 'baju', name: 'Baju and sarong', note: 'A loose shirt and a wrapped sarong, worn by Malays and by many others in the heat of the port.', boy: { shirt: 0x2f6a8a, pants: 0x8a3a5a, robe: true, belt: 0xd4a017, hat: 'cap', hatColor: 0x1b1b1b }, girl: { shirt: 0xa83a5a, pants: 0x2f6a8a, robe: true, belt: 0xd4a017, hat: 'none', hair: 'bun' } },
  { id: 'samfu', name: 'Samfu', note: 'A loose cotton jacket and trousers: the working clothes of Chinese laborers and traders, with the Qing queue for men.', boy: { shirt: 0x3d5a7a, pants: 0x2a3a4a, belt: 0x1b1b1b, hat: 'traveller', hatColor: 0xd8c08a, hair: 'braids' }, girl: { shirt: 0x3d5a7a, pants: 0x2a3a4a, belt: 0x1b1b1b, hat: 'none', hair: 'bun' } },
  { id: 'veshti', name: 'Veshti and turban', note: 'A white cloth wrapped at the waist, worn by Tamil workers, boatmen and merchants who came from southern India.', boy: { shirt: 0xf2ede0, pants: 0xf2ede0, robe: true, belt: 0xd8c08a, hat: 'turban', hatColor: 0xf2ede0 }, girl: { shirt: 0xd4a017, pants: 0x8a2a5a, robe: true, belt: 0xd4a017, hat: 'none', hair: 'braids' } },
];

export const LEVEL = {
  id: 'L6-singapore',
  title: 'Level 6 · Consequences of Industrialization',
  place: 'Singapore, Straits Settlements · 1890',
  currency: { name: 'dollars', label: 'Silver dollars', glyph: '$', note: 'Mexican silver dollars, the old Spanish "pieces of eight" you met in Potosí, still the main money of Asian trade in 1890.', rate: 3.3 },
  start: { x: 0, z: 19 },
  artifactsTotal: 5,
  cityName: 'Singapore',
};

export const GLOSSARY = {
  'freeport': { term: 'Free port', def: 'A port with no import or export duties. Singapore\'s free trade drew ships and merchants from all over Asia and Europe.', vi: 'cảng tự do' },
  'coolie': { term: 'Coolie labor', def: 'A term (now considered offensive) used for Asian laborers, often recruited through brokers and bound by debt or contract to work far from home.', vi: 'lao động "cu-li"' },
  'indenture': { term: 'Indentured servitude', def: 'Working for a set number of years to pay back the cost of travel. After slavery ended, millions of Indians and Chinese were indentured to plantations and mines.', vi: 'lao động khế ước' },
  'remittance': { term: 'Remittances', def: 'Money that migrants send home to their families. Letters and money from Singapore kept whole villages in southern China going.', vi: 'kiều hối' },
  'enclave': { term: 'Ethnic enclaves', def: 'Neighborhoods where migrants from one place live together, like Chinatown or Little India, keeping their languages, food and temples.', vi: 'khu cộng đồng sắc tộc' },
  'push': { term: 'Push and pull factors', def: 'Push factors drive people away (war, poverty, famine); pull factors draw them somewhere (jobs, land, safety).', vi: 'yếu tố đẩy và kéo' },
  'exclusion': { term: 'Chinese Exclusion Act (1882)', def: 'A United States law that banned Chinese workers from entering the country. Many countries passed similar laws against Asian migrants.', vi: 'Đạo luật Bài trừ người Hoa' },
  'straits': { term: 'Straits Settlements', def: 'A British colony made of Singapore, Penang and Malacca, ruled directly by the Crown from 1867.', vi: 'Các khu định cư Eo biển' },
};

export const CAST = {
  ahseng: { name: 'Ah Seng', title: 'Sign painter from Fujian', look: { shirt: 0x3d5a7a, pants: 0x2a3a4a, hat: 'none', face: 'smile', belt: 0x1b1b1b, hair: 'braids' }, pos: [-6.4, -9], face: Math.PI / 2, marker: '!' },
  host: { name: 'Muthu', title: 'Tamil bumboat man, and game show host', look: { shirt: 0xf2ede0, pants: 0xf2ede0, robe: true, hat: 'turban', hatColor: 0xa8281c, face: 'grin', belt: 0xd8c08a, skin: 0x5a3a24 }, pos: [0, -13.4], face: 0, marker: null },
  towkay: { name: 'Towkay Lim', title: 'Tin merchant', look: { shirt: 0xe8e2d4, pants: 0x1b1b1b, robe: true, hat: 'cap', hatColor: 0x1b1b1b, face: 'smile', belt: 0xd4a017, hair: 'braids' }, pos: [16.2, 6], face: -Math.PI / 2, marker: null },
  ridley: { name: 'Henry Ridley', title: 'Director of the Botanic Gardens', look: { shirt: 0xf0ebe0, pants: 0xf0ebe0, hat: 'traveller', hatColor: 0xf0ebe0, face: 'beard', belt: 0x6b4423 }, pos: [-19.4, 16.6], face: Math.PI / 2, marker: null },
  coolie: { name: 'Ah Kow', title: 'Newly arrived laborer', look: { shirt: 0x8a7a5a, pants: 0x3a3a3a, hat: 'traveller', hatColor: 0xd8c08a, face: 'worried', belt: 0x5a4a3a, hair: 'braids' }, pos: [8, -9.2], face: -Math.PI / 2, marker: null },
  velu: { name: 'Velu', title: 'Indentured worker from Madras', look: { shirt: 0xf2ede0, pants: 0xf2ede0, robe: true, hat: 'none', face: 'stern', belt: 0xd8c08a, skin: 0x4a2e1c }, pos: [9.8, 10], face: Math.PI / 2, marker: null },
  ahmad: { name: 'Haji Ahmad', title: 'Malay boatbuilder', look: { shirt: 0x2f6a8a, pants: 0x8a3a5a, robe: true, hat: 'cap', hatColor: 0x1b1b1b, face: 'beard', belt: 0xd4a017, skin: 0x8a5a3a }, pos: [16.8, 15], face: -Math.PI / 2, marker: null },
  meiling: { name: 'Mei Ling', title: 'Curious kid, Peranakan', look: { shirt: 0xd47a9a, pants: 0x2f6a8a, robe: true, hat: 'none', face: 'grin', hair: 'braids' }, pos: [-2.2, 17.4], face: 0, marker: '?' },
};

export const OBJECTIVE_START = 'Find Ah Seng, the sign painter, on the street in front of the shophouses (north).';

export const CINEMATIC = [
  { type: 'game', audio: 'audio/l6e/cine1.mp3', dur: 14.6, text: 'Singapore, 1890. Seventy years ago this was a small fishing settlement. Britain made it a free port, with no taxes on trade, and ships came from everywhere.',
    from: [40, 20, -30], to: [10, 14, -24], look: [0, 1, -10], lookTo: [0, 1, -8] },
  { type: 'game', audio: 'audio/l6e/cine2.mp3', dur: 14.7, text: 'Steamships and the Suez Canal put Singapore on the main road between Europe and Asia. Tin from the Malay mines and, soon, rubber flowed through its docks to the factories of the industrial world.',
    from: [36, 10, -14], to: [24, 8, -16], look: [30, 3, -24], lookTo: [24, 2, -18] },
  { type: 'game', audio: 'audio/l6e/cine3.mp3', dur: 12.9, text: 'And people came: hundreds of thousands of Chinese, Indians, Malays and others, pushed by poverty and war at home and pulled by work. Most were young men who planned to go back.',
    from: [-20, 12, 0], to: [0, 10, -2], look: [0, 1, -8], lookTo: [0, 1, -10] },
  { type: 'game', audio: 'audio/l6e/cine4.mp3', dur: 11.4, text: 'Many stayed. Temples, mosques and shophouses rose side by side, and a new kind of city was born: one made almost entirely by migrants.',
    from: [-6, 14, 30], to: [14, 10, 26], look: [0, 2, 14], lookTo: [14, 2, 14] },
  { type: 'game', audio: 'audio/l6e/cine5.mp3', dur: 4.1, text: 'Welcome to Singapore, the crossroads of Asia.',
    from: [0, 26, 44], to: [0, 9, 30], look: [0, 1, 19], lookTo: [0, 1, 19] },
];

export const INTRO = [
  { title: 'Welcome to Singapore', body: 'Tap <span class="term" data-k="freeport">underlined words</span> for definitions and the Vietnamese.<br><br>The money here is the silver <b>dollar</b>, the old Spanish-Mexican coin.', astro: 'The last city of Level 6. You have seen industry change China, Japan, India and southern Africa. Here is its human result: migration on an enormous scale. Ask everyone you meet the same two questions: why did you leave, and why did you come here?' },
];

export function quests(api) {
  const { say, astro, flag, artifact, objective, marker, portal, play } = api;
  return {
    async ahseng() {
      if (flag('signsDone')) { await say('ahseng', 'Good signs, good business! Go and find Muthu at the river steps. His boat is the noisiest on the river.'); return; }
      if (api.progressOf('signs')) await say('ahseng', 'Back to the brushes? Good.');
      else {
        await say('ahseng', 'Ah Seng, from Xiamen. Every shophouse needs a sign, and every sign needs a picture, because half the customers cannot read Chinese and the other half cannot read English! Help me paint them.');
        await astro('Ah Seng is a {{push|push and pull}} story: poverty and the destruction of the Taiping war pushed millions out of southern China, and work in Southeast Asia pulled them in. The nonogram puzzle from Cairo: the numbers say how many squares to paint in each row and column.');
      }
      const r = await play('signs');
      if (r.exited) { await say('ahseng', 'Go. The paint will keep.'); return; }
      flag('signsDone', true); marker('ahseng', null);
      artifact('A painted signboard', 'A wooden shop sign in gold and red. Singapore\'s streets were full of them, in Chinese, Malay, Tamil and English.');
      await say('ahseng', 'Wah, very nice! Now go and see Muthu at the river steps, between the shophouses.');
      objective('Find Muthu, the bumboat man, at the river steps (north).');
      marker('host', '!');
    },
    async host() {
      if (flag('signsDone') && !flag('quiz1Done')) {
        await say('host', 'Vanakkam! Step in, step in! My tongkang carries rice, rubber, rumors and passengers, all for one price! Welcome to Astro\'s Time Trivia, on the Singapore River!');
        const r = await play('quiz1');
        if (r.exited) { await say('host', 'Jumping off already? Mind the crocodiles!'); return; }
        flag('quiz1Done', true); marker('host', null);
        artifact('A boatman\'s oar', 'A short wooden oar. Lighters and bumboats carried every cargo from the big ships in the harbor to the godowns on the river.');
        await say('host', 'Very good! Towkay Lim, the tin merchant, is at his godown on the east side. He is weighing tin from the mines.');
        objective('Find Towkay Lim at the godown (east).');
        marker('towkay', '!');
        return;
      }
      await say('host', 'My grandfather came from Madras on a sailing ship. I came on a steamship in two weeks. My son? He says he will never leave Singapore!');
    },
    async towkay() {
      if (flag('tinDone')) { await say('towkay', 'Fair weight, fair price. Mr. Ridley is in the Botanic Gardens corner, south-west, fussing over his rubber trees.'); return; }
      if (!flag('quiz1Done')) { await say('towkay', 'Towkay Lim. Busy, busy. Later.'); return; }
      if (api.progressOf('tin')) await say('towkay', 'Back to the scales? Good.');
      else {
        await say('towkay', 'Lim. My uncle and I bring tin from the mines of Perak and Selangor. Chinese miners dig it, Chinese merchants ship it, and British factories put it in tin cans. Help me weigh it fairly.');
        await astro('Tin cans fed industrial cities and armies. The balance puzzle from Elmina: turning force is weight times distance. Make the beam level.');
      }
      const r = await play('tin');
      if (r.exited) { await say('towkay', 'Go, then.'); return; }
      flag('tinDone', true); marker('towkay', null);
      artifact('A tin ingot', 'A heavy bar of Malayan tin, stamped with the smelter\'s mark, ready for the steamer to London.');
      await say('towkay', 'Excellent! Now go and see Mr. Ridley in the gardens, south-west. He thinks his rubber trees will make everyone rich.');
      objective('Meet Henry Ridley in the Botanic Gardens corner (south-west).');
      marker('ridley', '!');
    },
    async ridley() {
      if (flag('finalDone')) { await say('ridley', 'Go on. And if you meet a planter, tell him to plant rubber!'); return; }
      if (!flag('tinDone')) { await say('ridley', 'Ridley. Not now, I am tapping a tree.'); return; }
      if (!flag('rTalked')) {
        flag('rTalked', true);
        await say('ridley', 'Henry Ridley. These rubber trees grew from seeds taken out of Brazil. I have found a way to tap them without killing them. The planters laugh and call me "Mad Ridley". One day, every bicycle and motor car tire in the world will come from trees like these.');
        await astro('He was right. From the 1900s Malaya became the world\'s biggest rubber producer, worked by Indian {{indenture|indentured laborers}}. Ridley\'s seeds came from a British botanist who took 70,000 seeds out of Brazil in 1876: a plant taken from one colony to make profits in another.');
        await astro('Serious note: migration had a dark side. Many Chinese laborers arrived in debt to brokers, and many Indian workers were bound by contracts that were close to forced labor. Meanwhile the United States ({{exclusion|Chinese Exclusion Act}}) and later Australia shut their doors to Asian migrants.');
        await say('ridley', 'Now, a test for you, on everything you have seen in this age of steam.');
      }
      const r = await play('final');
      if (r.exited) { await say('ridley', 'Go, then.'); return; }
      flag('finalDone', true); marker('ridley', null);
      artifact('A rubber seedling', 'A young Hevea tree in a pot. Malaya\'s rubber, and the tires it made, would soon change the world again.');
      await astro('Level 6 complete! Canton, Tokyo, Calcutta, Kimberley and Singapore: industrial power reshaped the world through trade, conquest and migration. Next level: the industrial empires turn on each other. The portal is south.');
      objective('Walk south to the time portal.');
      portal();
    },
    async coolie() {
      await say('coolie', 'Ah Kow. I came last week, from Shantou. The broker paid my ticket. Now I owe him one year of work at the tin mines before I earn a single cent for myself. My mother needs money. I will send what I can.');
      await astro('This credit-ticket system trapped many migrants in debt. From 1877 a British "Chinese Protectorate" in Singapore tried to stop the worst abuses. The money migrants sent home, {{remittance|remittances}}, kept whole villages in China alive.');
    },
    async velu() {
      await say('velu', 'Velu, from near Madras. Five years on the estate, then I am free. They told us there would be good wages. The wages are small, the fever is bad, and we cannot leave before the contract ends.');
      await astro('No jokes. After slavery was abolished, about a million and a half Indians went overseas under {{indenture|indenture}}, to Malaya, the Caribbean, Fiji, Mauritius and Natal. Many died far from home; many others stayed and built communities that are still there.');
    },
    async ahmad() {
      await say('ahmad', 'Haji Ahmad. I build boats, as my father did on this river before the British came. I went to Mecca on a steamship: three weeks instead of six months! The world is getting smaller.');
      await astro('Steamships also made the hajj faster and cheaper, so more Muslims from Southeast Asia made it. Malays were the original people of Singapore, and the sultan of Johor had signed it over to the British in 1819 and 1824.');
    },
    async meiling() {
      if (flag('huntDone')) { await say('meiling', 'You found them all! When I grow up I will sail on a steamship to London. Or Penang.'); return; }
      if (flag('huntStarted')) { await say('meiling', `You have found ${api.inventionsFound()} of 5! Use the radar. More bars means closer!`); return; }
      marker('meiling', null);
      await say('meiling', 'Selamat datang! My family has lived here for four generations: Chinese, Malay, a bit of everything. Five things are hidden around the port. Help me find them!');
      await astro('Mei Ling is Peranakan: descended from Chinese traders who married local Malay women centuries ago. A mixed culture, born of migration. Radar on.');
      flag('huntStarted', true);
      api.startHunt();
    },
  };
}

export const QUIZ1 = {
  title: 'Singapore Round 1 · The Port of Migrants',
  subtitle: 'Live from a tongkang on the Singapore River, 1890',
  time: 25,
  friend: { name: 'Ah Seng' },
  questions: [
    { q: 'Why did Singapore attract so many ships and merchants?', options: [{ t: 'It was a free port on the main route between India and China', ok: true }, { t: 'It had the largest gold mines in Asia' }, { t: 'It was the capital of the Qing Empire' }, { t: 'It was closed to foreigners, which made its goods rare and valuable' }], why: '{{freeport|Free port}} plus location.' },
    { q: 'Which was a PUSH factor for Chinese migration in the 1800s?', options: [{ t: 'Poverty and the destruction of the Taiping Rebellion', ok: true }, { t: 'Jobs in Singapore\'s tin trade' }, { t: 'Cheap steamship tickets from the ports of southern China' }, { t: 'Letters from relatives abroad describing well-paid jobs' }], why: '{{push|Push}}: what drives people away.' },
    { q: 'Which was a PULL factor drawing migrants to Malaya?', options: [{ t: 'Work in tin mines and on plantations', ok: true }, { t: 'Famine in southern India' }, { t: 'War and floods in southern China' }, { t: 'High taxes at home in India' }], why: '{{push|Pull}}: what draws people in.' },
    { q: 'What was indentured servitude?', options: [{ t: 'Working for a fixed number of years to pay for your passage', ok: true }, { t: 'Lifelong slavery that was passed on from parents to children' }, { t: 'Owning a plantation and hiring other migrants to work on it' }, { t: 'Serving in the British army' }], why: '{{indenture|Indenture}}.' },
    { q: 'What are remittances?', options: [{ t: 'Money migrants send home to their families', ok: true }, { t: 'Taxes paid to the British colonial government' }, { t: 'Goods sent from Britain to Asia' }, { t: 'Tickets for steamships, bought on credit' }], why: '{{remittance|Remittances}}.' },
    { q: 'What were most migrants to Singapore in 1890?', options: [{ t: 'Young men planning to return home', ok: true }, { t: 'Whole families with many children' }, { t: 'Elderly people retiring' }, { t: 'British soldiers' }], why: 'A big gender imbalance: far more men than women.' },
    { q: 'Which technology made mass migration across Asia faster and cheaper?', options: [{ t: 'The steamship', ok: true }, { t: 'The airplane' }, { t: 'The caravel' }, { t: 'The camel caravan' }], why: 'Steam again.' },
    { q: 'What did the US Chinese Exclusion Act of 1882 do?', options: [{ t: 'Banned Chinese laborers from entering the United States', ok: true }, { t: 'Invited Chinese workers to build railways' }, { t: 'Gave Chinese immigrants citizenship' }, { t: 'Ended the opium trade between British India and China' }], why: '{{exclusion|Exclusion}}: a backlash against migrants.' },
  ],
};

export const QUIZ_FINAL = {
  title: 'Level 6 Grand Final · The Age of Steam and Empire',
  subtitle: 'Live from the Botanic Gardens, with Henry Ridley',
  time: 30,
  friend: { name: 'Muthu' },
  questions: [
    { q: 'Which BEST explains the main cause of the new imperialism of the 1800s?', options: [{ t: 'Industrial states sought raw materials, markets and power', ok: true }, { t: 'Europe wanted to spread farming to Asia' }, { t: 'Asian and African states asked to be ruled' }, { t: 'A shortage of soldiers in Europe after the Napoleonic Wars' }], why: 'The thread connecting all of Level 6.' },
    { q: 'Which pair correctly matches a place to the kind of imperialism it faced?', options: [{ t: 'China: economic imperialism; India: direct colonial rule', ok: true }, { t: 'China: settler colony; India: free port' }, { t: 'Japan: colony; South Africa: independent' }, { t: 'India: economic imperialism only; China: direct rule' }], why: 'Compare Canton and Calcutta.' },
    { q: 'How did Japan\'s response to Western pressure differ from China\'s?', options: [{ t: 'Japan industrialized rapidly from the top and became an imperial power', ok: true }, { t: 'Japan became a British colony' }, { t: 'Japan rejected all Western technology' }, { t: 'There was no difference; both were divided up by the Western powers' }], why: 'Tokyo vs. Canton.' },
    { q: 'Which was a major EFFECT of migration in this period?', options: [{ t: 'Ethnic enclaves and diaspora communities around the world', ok: true }, { t: 'All migrants returned home within a year' }, { t: 'Migration stopped completely after 1850' }, { t: 'Cities became less diverse as people returned home' }], why: '{{enclave|Enclaves}}, Topic 6.7.' },
    { q: 'Why did indentured labor grow in the later 1800s?', options: [{ t: 'Slavery had been abolished, but plantations and mines still needed cheap labor', ok: true }, { t: 'Workers preferred contracts to wages' }, { t: 'Governments banned all migration' }, { t: 'Factories in Europe closed' }], why: '{{indenture|Indenture}} replaced slavery in many places.' },
    { q: 'Which raw material is CORRECTLY matched to where it came from?', options: [{ t: 'Rubber and tin: Malaya', ok: true }, { t: 'Diamonds: Japan' }, { t: 'Indigo: Singapore' }, { t: 'Cotton and tea: South Africa' }], why: 'Topic 6.4: export economies.' },
    { q: 'Which BEST describes a response to migration in receiving countries?', options: [{ t: 'Laws restricting Asian migrants, like the Chinese Exclusion Act', ok: true }, { t: 'Every country welcomed migrants freely' }, { t: 'Migrants were all given free land and full citizenship on arrival' }, { t: 'Migrants ruled the receiving countries' }], why: 'Nativism and exclusion.' },
    { q: 'What connected all five Level 6 cities?', options: [{ t: 'Industrial technology and demand reshaping trade, rule and migration', ok: true }, { t: 'They were all Spanish colonies that became independent together' }, { t: 'They all became independent in 1890' }, { t: 'They all practiced the same religion' }], why: 'The big idea of Unit 6.' },
    { source: { h: 'Source: Summary of the credit-ticket system, based on Straits Settlements government reports, 1880s', text: '"Most new arrivals come under contract to brokers who have paid their passage. Until the debt is repaid, they are not free to choose their employer."' }, q: 'This source BEST illustrates...', options: [{ t: 'How debt bound many migrant laborers', ok: true }, { t: 'That migrants were wealthy merchants' }, { t: 'The end of all migration to Singapore' }, { t: 'British plans to free India' }], why: 'The credit-ticket system.' },
    { source: { h: 'Same source', text: '"...they are not free to choose their employer."' }, q: 'Why did British officials in Singapore report on this system?', options: [{ t: 'To record abuses that the colonial government was trying to control', ok: true }, { t: 'To advertise jobs in China' }, { t: 'To argue for Chinese independence' }, { t: 'To sell steamship tickets to workers in the villages of China' }], why: 'Sourcing: the author\'s purpose.' },
  ],
};

export function journal(state) {
  const f = state.flags;
  return [
    { done: f.signsDone, started: true, name: 'Big puzzle: Shophouse Signs', hint: 'Ah Seng, in front of the shophouses (north).', game: 'signs' },
    { done: f.quiz1Done, started: f.signsDone, name: 'Game show: Singapore Round 1', hint: f.signsDone ? 'Muthu, at the river steps.' : 'Locked.', game: 'quiz1' },
    { done: f.tinDone, started: f.quiz1Done, name: 'Big puzzle: Weighing the Tin', hint: f.quiz1Done ? 'Towkay Lim, at the godown (east).' : 'Locked.', game: 'tin' },
    { done: f.finalDone, started: f.tinDone, name: 'Game show: Level 6 Grand Final', hint: f.tinDone ? 'Henry Ridley, in the gardens (south-west).' : 'Locked.', game: 'final' },
  ];
}
export const RESULTS = [['signs', 'Shophouse Signs'], ['quiz1', 'Time Trivia Round 1'], ['tin', 'Weighing the Tin'], ['final', 'Level 6 Grand Final']];
export const LEARNED = 'Singapore, a British {{freeport|free port}} in the {{straits|Straits Settlements}}, grew on steamships, tin and rubber. {{push|Push factors}} like poverty and war and pull factors like work brought huge numbers of Chinese, Indian and other migrants, many as {{coolie|"coolies"}} in debt or as {{indenture|indentured}} workers. They sent {{remittance|remittances}} home, built {{enclave|ethnic enclaves}}, and faced exclusion elsewhere, like the {{exclusion|Chinese Exclusion Act}}.';

export const INVENTIONS = [
  { id: 'ticket', name: 'A steamship ticket', ic: '🎫', pos: [-24, -4], text: 'A deck-class ticket from Xiamen to Singapore. Steamships made the voyage in days, and tickets cheap enough for laborers, often paid by brokers.' },
  { id: 'letter', name: 'A remittance letter', ic: '✉️', pos: [24, -9], text: 'A letter home with money inside. Special remittance shops carried millions of these between Southeast Asia and southern China.' },
  { id: 'tiffin', name: 'A tiffin carrier', ic: '🍱', pos: [-10, 9], text: 'Stacked metal food tins. Migrant cooking mixed into new dishes: Hainanese chicken rice, roti prata, laksa.' },
  { id: 'can', name: 'A tin can', ic: '🥫', pos: [5, 15], text: 'Canned food, sealed in tin plate. Malayan tin fed soldiers, sailors and city workers across the industrial world.' },
  { id: 'tire', name: 'A bicycle tire', ic: '🚲', pos: [24, 12.5], text: 'The pneumatic tire was patented by John Dunlop in 1888. Bicycles, and soon cars, would make rubber one of the most valuable crops on Earth.' },
];
export const HUNT_HINT = 'Mei Ling, near the portal path on the south side.';
export const HUNT_DONE = { artifact: ['Pieces of a migrant city', 'A ticket, a letter, a tiffin carrier, a tin can and a tire: how people, money and goods moved in the age of steam.'], kid: 'meiling', bubble: 'All five! Mei Ling will want to see these. Go and tell her.' };
