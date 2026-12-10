// Level 6 · City 4: Kimberley, Cape Colony, 1888
// AP World History: Modern, Topics 6.2 State Expansion (the scramble for Africa), 6.4 Global Economic Development
// (diamonds and raw materials), 6.6 Causes of Migration (migrant labor).
// Structure: opening film → 2 big puzzles (Claims and Windlasses, Rails to the Coast) + 2 game shows, plus the hunt.
import { buildKimberley } from './kimberley-world.js';
import { minersClaims, railsToCoast } from '../puzzles30.js';
import { quizShow } from '../quizshow.js';

export const buildWorld = buildKimberley;
export const MUSIC = { intro: 'audio/music/kimberley-intro.mp3', walk: 'audio/music/kimberley-walk.mp3' };
export const VOICES = { barnato: 280, host: 420, rhodes: 230, nkosi: 180, waterboer: 200, lotte: 450, kagiso: 520 };
export const LOWER = ['scramble', 'compound', 'migrantlabor', 'rhodes'];
export const NEXT = null;
export const START_HINT = 'The <b>!</b> marks your mission. Barney Barnato, the diamond dealer, is by the shacks on the west side.';
export const GAMES = { claims: p => minersClaims(p), rails: p => railsToCoast(p), quiz1: () => quizShow(QUIZ1), final: () => quizShow(QUIZ_FINAL) };
export const GAME_NAMES = { claims: 'Claims and Windlasses', rails: 'Rails to the Coast', quiz1: 'Time Trivia: Kimberley Round 1', final: 'Time Trivia: Kimberley Grand Final' };

export const WARDROBE = [
  { id: 'digger', name: 'Digger', note: 'Moleskin trousers, a flannel shirt and a wide hat against the sun and dust. Diggers came from Britain, Australia, America and all over southern Africa.', boy: { shirt: 0x8a3a2a, pants: 0x6b5a4a, belt: 0x3a2a1a, hat: 'traveller', hatColor: 0x8a7a5a }, girl: { shirt: 0x8a3a2a, pants: 0x6b5a4a, belt: 0x3a2a1a, hat: 'traveller', hatColor: 0x8a7a5a, hair: 'long' } },
  { id: 'seshoeshoe', name: 'Sotho blanket', note: 'A thick wool blanket worn as a cloak, the famous dress of the Basotho. Many mine workers walked hundreds of miles from Lesotho to work here.', boy: { shirt: 0x2f5a8a, pants: 0x6b5a4a, robe: true, belt: 0xd4a017, hat: 'none' }, girl: { shirt: 0x2f5a8a, pants: 0x2f5a8a, robe: true, belt: 0xd4a017, hat: 'headwrap', hatColor: 0xa8281c } },
  { id: 'mining', name: 'Company man', note: 'A dark suit, even in the heat. By 1888 mining was run by companies and their managers, not by small diggers.', boy: { shirt: 0x2a2a2e, pants: 0x2a2a2e, belt: 0x1b1b1b, hat: 'cap', hatColor: 0x1b1b1b }, girl: { shirt: 0x3a2a4a, pants: 0x3a2a4a, robe: true, belt: 0xe8e2d4, hat: 'none', hair: 'bun' } },
];

export const LEVEL = {
  id: 'L6-kimberley',
  title: 'Level 6 · Consequences of Industrialization',
  place: 'Kimberley, Cape Colony · 1888',
  currency: { name: 'shillings', label: 'Shillings', glyph: 's', note: 'British shillings, the money of the Cape Colony. Twenty shillings made a pound. A mine worker earned perhaps 20 to 30 shillings a week.', rate: 0.7 },
  start: { x: 0, z: 19 },
  artifactsTotal: 5,
  cityName: 'Kimberley',
};

export const GLOSSARY = {
  'scramble': { term: 'Scramble for Africa', def: 'The rush by European powers to claim African land between about 1880 and 1914. By 1914 only Ethiopia and Liberia were independent.', vi: 'cuộc tranh giành châu Phi' },
  'berlin': { term: 'Berlin Conference (1884 to 1885)', def: 'A meeting where European states agreed rules for claiming Africa. No Africans were present.', vi: 'Hội nghị Berlin' },
  'compound': { term: 'Closed compounds', def: 'Walled camps where African mine workers had to live for their whole contract, so they could not steal diamonds, leave or organize.', vi: 'trại lao động khép kín' },
  'migrantlabor': { term: 'Migrant labor', def: 'Workers who travel far from home for work on contracts, then return. Many African men came to Kimberley to earn money for taxes, guns or cattle.', vi: 'lao động di cư' },
  'rhodes': { term: 'Cecil Rhodes', def: 'A British businessman who controlled De Beers, became prime minister of the Cape Colony, and used his company to conquer the lands later called Rhodesia.', vi: 'Cecil Rhodes' },
  'debeers': { term: 'De Beers', def: 'The company that by 1888 controlled almost all diamond mining in the world, letting it control supply and price.', vi: 'công ty De Beers' },
  'socialdarwinism': { term: 'Social Darwinism', def: 'The false, racist idea that "survival of the fittest" applied to races and nations, used to justify imperialism.', vi: 'chủ nghĩa Darwin xã hội' },
  'settler': { term: 'Settler colony', def: 'A colony where large numbers of Europeans settled permanently and took land, as in South Africa, Algeria and Australia.', vi: 'thuộc địa định cư' },
};

export const CAST = {
  barnato: { name: 'Barney Barnato', title: 'Diamond dealer, once a London music-hall comic', look: { shirt: 0x2a2a2e, pants: 0x6b5a4a, hat: 'cap', hatColor: 0x2a2a2e, face: 'grin', belt: 0xd4a017 }, pos: [-11.6, 0], face: Math.PI / 2, marker: '!' },
  host: { name: 'Mma Dineo', title: 'Food seller from Basutoland, and game show host', look: { shirt: 0x2f5a8a, pants: 0x2f5a8a, robe: true, hat: 'headwrap', hatColor: 0xa8281c, face: 'grin', belt: 0xd4a017, skin: 0x5a3a24 }, pos: [-6, 5.4], face: Math.PI, marker: null },
  rhodes: { name: 'Cecil Rhodes', title: 'Chairman of De Beers', look: { shirt: 0xe8e2d4, pants: 0xe8e2d4, hat: 'traveller', hatColor: 0xe8e2d4, face: 'stern', belt: 0x6b4423 }, pos: [11.6, -2], face: -Math.PI / 2, marker: null },
  nkosi: { name: 'Nkosi', title: 'Pedi mine worker, at the end of his contract', look: { shirt: 0x8a7a5a, pants: 0x5a4a3a, hat: 'none', face: 'stern', belt: 0x3a2a1a, skin: 0x4a2e1c }, pos: [18.6, 12], face: -Math.PI / 2, marker: null },
  waterboer: { name: 'Hendrik', title: 'Griqua farmer', look: { shirt: 0x6b4a2a, pants: 0x3a3a3a, hat: 'traveller', hatColor: 0x5a3a22, face: 'beard', belt: 0x3a2a1a, skin: 0x8a5a3a }, pos: [-17, -8], face: Math.PI / 2, marker: null },
  lotte: { name: 'Lotte', title: 'Daughter of a German storekeeper', look: { shirt: 0x6a2a3a, pants: 0x6a2a3a, robe: true, hat: 'none', face: 'smile', belt: 0xe8e2d4, hair: 'bun' }, pos: [4, 8], face: -Math.PI / 2, marker: null },
  kagiso: { name: 'Kagiso', title: 'Curious kid', look: { shirt: 0xd4a017, pants: 0x2f5a8a, robe: true, hat: 'none', face: 'grin', hair: 'braids', skin: 0x5a3a24 }, pos: [-2.2, 17.4], face: 0, marker: '?' },
};

export const OBJECTIVE_START = 'Find Barney Barnato, the diamond dealer, by the shacks on the west side.';

export const CINEMATIC = [
  { type: 'game', audio: 'audio/l6d/cine1.mp3', dur: 13.3, text: 'Southern Africa, 1871. On a dry hill on the veld, someone found diamonds. Within months, fifty thousand people had come to dig, and the hill became a hole.',
    from: [24, 30, 6], to: [-10, 22, -4], look: [0, 0, -17], lookTo: [0, 0, -17] },
  { type: 'game', audio: 'audio/l6d/cine2.mp3', dur: 13.7, text: 'Now it is 1888. The Big Hole is hundreds of feet deep. One company, De Beers, controls almost every diamond in the world, and its chairman is Cecil Rhodes.',
    from: [-6, 16, -2], to: [6, 10, -4], look: [0, 0, -17], lookTo: [0, 1, -12] },
  { type: 'game', audio: 'audio/l6d/cine3.mp3', dur: 11.7, text: 'The digging is done by tens of thousands of African men who walk here from all over southern Africa for contracts of a few months, and live locked inside compounds.',
    from: [30, 12, 4], to: [26, 8, 20], look: [25, 1, 12], lookTo: [24, 1, 12] },
  { type: 'game', audio: 'audio/l6d/cine4.mp3', dur: 12.8, text: 'Meanwhile, in Berlin, European governments have just divided Africa among themselves. Diamonds, and now gold, have made this the richest prize of all.',
    from: [-30, 14, 10], to: [-20, 10, -6], look: [-25, 0, 0], lookTo: [-19, 1, -12] },
  { type: 'game', audio: 'audio/l6d/cine5.mp3', dur: 3.8, text: 'Welcome to Kimberley, the city of diamonds.',
    from: [0, 26, 44], to: [0, 9, 30], look: [0, 1, 19], lookTo: [0, 1, 19] },
];

export const INTRO = [
  { title: 'Welcome to Kimberley', body: 'Tap <span class="term" data-k="scramble">underlined words</span> for definitions and the Vietnamese.<br><br>The money here is the British <b>shilling</b>.', astro: 'Calcutta showed a colony feeding Britain\'s factories. Kimberley shows the scramble for Africa and the labor system that dug out its wealth. This city is about forced and exploited labor, so I will be serious about it.' },
];

export function quests(api) {
  const { say, astro, flag, artifact, objective, marker, portal, play } = api;
  return {
    async barnato() {
      if (flag('claimsDone')) { await say('barnato', 'Lovely! Go and get a bite from Mma Dineo by the stalls. Best stew on the diamond fields, and she knows everyone\'s business.'); return; }
      if (api.progressOf('claims')) await say('barnato', 'Back again? Good.');
      else {
        await say('barnato', 'Barney Barnato! I came from London with forty boxes of cigars and a few jokes. Now I own a mine. Every claim on the hill needs its windlass to haul up the earth. Help me lay them out.');
        await astro('Barnato fought {{rhodes|Rhodes}} for control of the mines. In 1888 and 1889 Rhodes bought him out, once with a single cheque for over five million pounds, and {{debeers|De Beers}} took over almost every mine. It is the Tents puzzle from Agra: one windlass beside each claim, never touching.');
      }
      const r = await play('claims');
      if (r.exited) { await say('barnato', 'Go on, then. The hole isn\'t going anywhere.'); return; }
      flag('claimsDone', true); marker('barnato', null);
      artifact('A rough diamond', 'An uncut stone from the Big Hole. About 14.5 million carats came out of it before it closed in 1914.');
      await say('barnato', 'Wonderful! Keep that, but don\'t tell anyone where you got it. Now go and see Mma Dineo by the stalls.');
      objective('Find Mma Dineo, the food seller, by the stalls.');
      marker('host', '!');
    },
    async host() {
      if (flag('claimsDone') && !flag('quiz1Done')) {
        await say('host', 'Dumela! Sit, sit, eat. Everyone comes to Mma Dineo: diggers, clerks, even the big men in suits. Today you pay for your stew with answers! Welcome to Astro\'s Time Trivia!');
        const r = await play('quiz1');
        if (r.exited) { await say('host', 'Leaving with an empty stomach? Silly.'); return; }
        flag('quiz1Done', true); marker('host', null);
        artifact('A tin plate', 'A battered enamel plate. Women like Mma Dineo fed the town, one of many ways Africans made a living around the mines.');
        await say('host', 'Good! Mr. Rhodes is at the De Beers office on the east side. He wants railways everywhere. Go and see what he wants.');
        objective('Find Cecil Rhodes at the De Beers office (east).');
        marker('rhodes', '!');
        return;
      }
      await say('host', 'I walked here from Basutoland with my husband. He digs, I cook. When his contract ends we buy cattle. That is the plan.');
    },
    async rhodes() {
      if (flag('railsDone')) { await say('rhodes', 'Splendid. There is a worker at the compound gate, on the east side. Talk to him if you like.'); return; }
      if (!flag('quiz1Done')) { await say('rhodes', 'Rhodes. I am busy. Later.'); return; }
      if (api.progressOf('rails')) await say('rhodes', 'Back to the map. Good.');
      else {
        await say('rhodes', 'Cecil Rhodes. The railway from the Cape reached us three years ago. I want lines across all of southern Africa, and one day from the Cape to Cairo. Help me plan them.');
        await astro('Serious note: Rhodes believed the British were, in his words, the "first race in the world", and that the more of the world they ruled, the better. That is {{socialdarwinism|Social Darwinism}}, and it was used to justify taking African land. His British South Africa Company conquered the Ndebele and Shona from 1890. The Hashi puzzle from Philadelphia: link every town.');
      }
      const r = await play('rails');
      if (r.exited) { await say('rhodes', 'Go, then.'); return; }
      flag('railsDone', true); marker('rhodes', null);
      artifact('A railway survey map', 'A map of planned lines to the north. Railways made it possible to ship minerals out, and to move troops in.');
      await say('rhodes', 'Excellent. Now, there is a man at the compound gate who wants to speak with you. East side.');
      objective('Meet Nkosi at the compound gate (east).');
      marker('nkosi', '!');
    },
    async nkosi() {
      if (flag('finalDone')) { await say('nkosi', 'Go well. I am going home.'); return; }
      if (!flag('railsDone')) { await say('nkosi', 'I am Nkosi. The gate is still closed. Later.'); return; }
      if (!flag('nTalked')) {
        flag('nTalked', true);
        await say('nkosi', 'I am Nkosi, of the Pedi. I walked three weeks to get here. For six months I have lived behind that wall. We sleep there, eat there, and go down the mine from there. When we leave, they search our bodies for diamonds. Tomorrow my contract ends.');
        await astro('No jokes. The {{compound|closed compound}} system began here in 1885. It kept wages low, stopped workers from organizing, and became a model for the gold mines of Johannesburg. Hut taxes pushed African men into {{migrantlabor|migrant labor}}, and pass laws controlled where they could go. Much of this grew into apartheid in the 1900s.');
        await say('nkosi', 'You have listened. Now show me you understand what this place is.');
      }
      const r = await play('final');
      if (r.exited) { await say('nkosi', 'Go, then.'); return; }
      flag('finalDone', true); marker('nkosi', null);
      artifact('A worker\'s pass', 'A paper pass that African workers had to carry. Without it they could be arrested. Pass laws lasted in South Africa until 1986.');
      await astro('Kimberley complete. Industrial demand, new technology and racist ideas drove the scramble for Africa, and Africans were pulled into mines as migrant workers. Last stop of Level 6: Singapore, where migrants built a whole city. The portal is south.');
      objective('Walk south to the time portal.');
      portal();
    },
    async waterboer() {
      await say('waterboer', 'Hendrik, a Griqua. This land was ours, Griqualand West. When the diamonds were found, the British said they were protecting us, and in 1871 they took it. Then the land we kept was bought up for a song.');
      await astro('The Griqua, people of mixed Khoikhoi and European descent, had their own state here. Britain annexed the diamond fields in 1871 and later added them to the Cape Colony: a {{settler|settler colony}} taking land where it found wealth.');
    },
    async lotte() {
      await say('lotte', 'I am Lotte. My father came from Hamburg to sell shovels and soap to the diggers. He says that the people selling to the miners get richer than most of the miners do!');
      await astro('Kimberley drew people from all over the world: British, Germans, Jewish families from Eastern Europe, Australians, Americans, Indians and Chinese, as well as Africans. A global migration, like the one you will see in Singapore.');
    },
    async kagiso() {
      if (flag('huntDone')) { await say('kagiso', 'You found them all! When I grow up, I will be a lawyer and fight the pass laws.'); return; }
      if (flag('huntStarted')) { await say('kagiso', `You have found ${api.inventionsFound()} of 5! Use the radar. More bars means closer!`); return; }
      marker('kagiso', null);
      await say('kagiso', 'Dumela! Five things are hidden around the diamond fields. Will you help me find them?');
      await astro('Radar on. Five pieces of the scramble for Africa.');
      flag('huntStarted', true);
      api.startHunt();
    },
  };
}

export const QUIZ1 = {
  title: 'Kimberley Round 1 · The Diamond Fields',
  subtitle: 'Live from Mma Dineo\'s stew pot, 1888',
  time: 25,
  friend: { name: 'Barney Barnato' },
  questions: [
    { q: 'What was found near Kimberley in 1871?', options: [{ t: 'Diamonds', ok: true }, { t: 'Gold nuggets' }, { t: 'Oil wells' }, { t: 'Silver ore' }], why: 'Gold came next, near Johannesburg, in 1886.' },
    { q: 'Which company controlled almost all diamond mining by 1888?', options: [{ t: 'De Beers', ok: true }, { t: 'The East India Company' }, { t: 'The Dutch East India Company' }, { t: 'The Hudson\'s Bay Company' }], why: '{{debeers|De Beers}}, run by Rhodes.' },
    { q: 'What was the "Scramble for Africa"?', options: [{ t: 'European powers rushing to claim African land, c. 1880 to 1914', ok: true }, { t: 'A race to build railways in Europe' }, { t: 'African states conquering Europe' }, { t: 'A gold rush in California that drew miners from Africa and Asia' }], why: 'The {{scramble|Scramble for Africa}}.' },
    { q: 'Who attended the Berlin Conference of 1884 to 1885?', options: [{ t: 'European governments, with no Africans present', ok: true }, { t: 'African kings and European leaders together' }, { t: 'Only Germany and Britain, who divided the continent between them' }, { t: 'The Ottoman sultan alone, as ruler of North Africa' }], why: 'The {{berlin|Berlin Conference}}.' },
    { q: 'Why did many African men come to work in the mines?', options: [{ t: 'To earn money for taxes, cattle or guns, on short contracts', ok: true }, { t: 'Because they were paid very high wages' }, { t: 'Because they owned shares in the mines and wanted to guard them' }, { t: 'Because they had been born in Kimberley' }], why: '{{migrantlabor|Migrant labor}}.' },
    { q: 'What were the closed compounds?', options: [{ t: 'Walled camps where African workers had to live during their contracts', ok: true }, { t: 'Banks where diamonds were stored' }, { t: 'Schools for miners\' children, paid for by the mining companies' }, { t: 'Hotels for rich visitors who came to buy diamonds from the dealers' }], why: '{{compound|Closed compounds}}, from 1885.' },
    { q: 'Which African state defeated Italy at Adwa in 1896 and stayed independent?', options: [{ t: 'Ethiopia', ok: true }, { t: 'Egypt' }, { t: 'The Zulu kingdom' }, { t: 'Morocco' }], why: 'Menelik II\'s army had modern rifles.' },
    { q: 'Which technology helped Europeans conquer Africa so fast?', options: [{ t: 'Machine guns, steamships and quinine against malaria', ok: true }, { t: 'Airplanes and tanks, first used in the conquest of the Congo' }, { t: 'Gunpowder, which Africans did not have' }, { t: 'Satellites and radio, which let generals direct distant armies' }], why: 'Industrial technology, again.' },
  ],
};

export const QUIZ_FINAL = {
  title: 'Kimberley Grand Final · The Scramble for Africa',
  subtitle: 'Live from the compound gate, with Nkosi',
  time: 30,
  friend: { name: 'Mma Dineo' },
  questions: [
    { q: 'Which BEST explains why European powers scrambled for Africa after 1880?', options: [{ t: 'Industrial demand for raw materials and markets, national rivalry, and racist ideas', ok: true }, { t: 'Africa asked Europe to take over' }, { t: 'Europe needed more farmland for its own food only' }, { t: 'To spread the Industrial Revolution to Africans' }], why: 'Rationales for imperialism, Topic 6.1.' },
    { q: 'How did the compound and pass systems affect African workers?', options: [{ t: 'They controlled workers\' movement, kept wages low and stopped organizing', ok: true }, { t: 'They gave workers better pay and freedom' }, { t: 'They trained workers to own mines' }, { t: 'They had no effect, since workers could leave whenever they wished' }], why: 'Systems of control that shaped later apartheid.' },
    { q: 'What was Social Darwinism?', options: [{ t: 'A racist misuse of evolution to claim some races should rule others', ok: true }, { t: 'Darwin\'s scientific theory of evolution itself' }, { t: 'A movement to protect African land' }, { t: 'A type of socialism that wanted workers to own the mines and factories' }], why: '{{socialdarwinism|Social Darwinism}}: pseudo-science.' },
    { q: 'Kimberley\'s migrant workers are an example of...', options: [{ t: 'Labor migration pulled by mines and pushed by taxes', ok: true }, { t: 'Forced migration by the Atlantic slave trade' }, { t: 'Europeans migrating to Africa for farmland' }, { t: 'Refugees fleeing a war between African kingdoms' }], why: 'Topic 6.6, causes of migration.' },
    { q: 'How was South Africa different from British India?', options: [{ t: 'Many Europeans settled permanently and took land: a settler colony', ok: true }, { t: 'It was never ruled by Britain' }, { t: 'It had no mineral wealth' }, { t: 'There was no difference between the two colonies in how they were ruled' }], why: '{{settler|Settler colonies}} vs. colonies of rule.' },
    { q: 'Which was an African response to the scramble?', options: [{ t: 'Armed resistance, as at Adwa, alongside negotiation and adaptation', ok: true }, { t: 'Africans everywhere welcomed European rule' }, { t: 'There were no responses, since the conquest was over before anyone knew' }, { t: 'Africans colonized Europe in return' }], why: 'Topic 6.3, indigenous responses.' },
    { q: 'Which BEST explains the speed of European conquest in Africa?', options: [{ t: 'Industrial weapons like the Maxim gun, plus quinine and steamships', ok: true }, { t: 'Africa had no states or armies before the Europeans arrived there' }, { t: 'Africans invited the Europeans in' }, { t: 'European armies were always much larger than African armies' }], why: 'Technology gave a huge advantage.' },
    { q: 'How was the diamond trade connected to industrialization?', options: [{ t: 'Industrial wealth created buyers, and railways and steam made mining possible', ok: true }, { t: 'Diamonds powered steam engines' }, { t: 'Diamonds replaced coal in factories' }, { t: 'It was not connected; diamonds had been mined the same way for centuries' }], why: 'Global economic development, Topic 6.4.' },
    { source: { h: 'Source: Cecil Rhodes, "Confession of Faith", 1877 (paraphrased)', text: '"I contend that we are the first race in the world, and that the more of the world we inhabit, the better it is for the human race."' }, q: 'Which idea does this source express?', options: [{ t: 'A racist belief that British expansion was good for the world', ok: true }, { t: 'Support for African independence' }, { t: 'A plan for equal rights for all' }, { t: 'Opposition to imperialism as cruel and costly for Britain itself' }], why: 'Social Darwinism used to justify empire.' },
    { source: { h: 'Same source', text: '"...the more of the world we inhabit, the better it is..."' }, q: 'A historian would use this source MOST to understand...', options: [{ t: 'The ideas that motivated some imperialists', ok: true }, { t: 'African views of British rule' }, { t: 'How diamonds were mined and sorted' }, { t: 'Wages in the mines in the 1880s' }], why: 'Sourcing: whose point of view it shows.' },
  ],
};

export function journal(state) {
  const f = state.flags;
  return [
    { done: f.claimsDone, started: true, name: 'Big puzzle: Claims and Windlasses', hint: 'Barney Barnato, by the shacks (west).', game: 'claims' },
    { done: f.quiz1Done, started: f.claimsDone, name: 'Game show: Kimberley Round 1', hint: f.claimsDone ? 'Mma Dineo, by the stalls.' : 'Locked.', game: 'quiz1' },
    { done: f.railsDone, started: f.quiz1Done, name: 'Big puzzle: Rails to the Coast', hint: f.quiz1Done ? 'Cecil Rhodes, at the De Beers office (east).' : 'Locked.', game: 'rails' },
    { done: f.finalDone, started: f.railsDone, name: 'Game show: Kimberley Grand Final', hint: f.railsDone ? 'Nkosi, at the compound gate (east).' : 'Locked.', game: 'final' },
  ];
}
export const RESULTS = [['claims', 'Claims and Windlasses'], ['quiz1', 'Time Trivia Round 1'], ['rails', 'Rails to the Coast'], ['final', 'Kimberley Grand Final']];
export const LEARNED = 'Diamonds found at Kimberley in 1871 drew diggers from around the world; by 1888 {{rhodes|Cecil Rhodes}}\'s {{debeers|De Beers}} controlled them. African men came as {{migrantlabor|migrant labor}} and were held in {{compound|closed compounds}}. Industrial demand, national rivalry and {{socialdarwinism|Social Darwinism}} drove the {{scramble|Scramble for Africa}}, organized at the {{berlin|Berlin Conference}}, making South Africa a {{settler|settler colony}} built on African labor.';

export const INVENTIONS = [
  { id: 'maxim', name: 'A Maxim gun drawing', ic: '⚙️', pos: [-20, 2], text: 'The Maxim gun, invented in 1884, could fire 600 rounds a minute. A British poem joked: "Whatever happens, we have got the Maxim gun, and they have not."' },
  { id: 'quinine', name: 'A bottle of quinine', ic: '💊', pos: [14, 8], text: 'Quinine, from the bark of a South American tree, protected Europeans from malaria, which had kept them out of Africa\'s interior.' },
  { id: 'map', name: 'A map of Africa, 1885', ic: '🗺️', pos: [-6, 12], text: 'A map with borders drawn in Berlin. Many cut straight across African peoples and kingdoms.' },
  { id: 'gold', name: 'A nugget of Rand gold', ic: '🪙', pos: [10, 18], text: 'Gold was found on the Witwatersrand in 1886. Johannesburg grew from nothing into Africa\'s biggest city, using Kimberley\'s labor system.' },
  { id: 'sieve', name: 'A digger\'s sieve', ic: '🥣', pos: [-12, -10], text: 'Early diggers sorted the crushed earth by hand on sieves and tables, looking for the glint of a stone.' },
];
export const HUNT_HINT = 'Kagiso, near the portal path on the south side.';
export const HUNT_DONE = { artifact: ['Pieces of the scramble', 'A gun, a medicine, a map, a nugget and a sieve: the tools and the prizes of the scramble for Africa.'], kid: 'kagiso', bubble: 'All five! Kagiso will want to see these. Go and tell him.' };
