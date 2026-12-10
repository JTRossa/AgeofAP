// Level 9 · City 5: Rio de Janeiro, June 1992, the Earth Summit (the last city of the game)
// AP World History: Modern, Topic 9.3 Debates About the Environment, Topic 9.7 Resistance to Globalization and
// Topic 9.9 Continuity and Change in a Globalized World (deforestation, climate change, sustainable development,
// Indigenous and local resistance, and how far the world has come since 1200).
// Structure: opening film → 2 big puzzles (Canopy Survey, The Tappers' Trail) + 2 game shows, plus the hunt.
import { buildRio } from './rio-world.js';
import { canopySurvey, tappersTrail } from '../puzzles46.js';
import { quizShow } from '../quizshow.js';

export const buildWorld = buildRio;
export const MUSIC = { intro: 'audio/music/rio-intro.mp3', walk: 'audio/music/rio-walk.mp3' };
export const VOICES = { ana: 450, jorge: 220, raimundo: 200, tuilagi: 240, lucia: 420, bepkoti: 210, bruno: 550 };
export const LOWER = ['earthsummit', 'sustainable', 'climatechange', 'deforestation2'];
export const NEXT = null;
export const START_HINT = 'The <b>!</b> marks your mission. Dr. Ana Souza is by the rainforest garden on the west side.';
export const GAMES = { canopy: p => canopySurvey(p), trail: p => tappersTrail(p), quiz1: () => quizShow(QUIZ1), final: () => quizShow(QUIZ_FINAL) };
export const GAME_NAMES = { canopy: 'Canopy Survey', trail: 'The Tappers\' Trail', quiz1: 'Time Trivia: Rio Round 1', final: 'The Grand Finale' };

export const WARDROBE = [
  { id: 'summit', name: 'Earth Summit T-shirt', note: 'A green T-shirt with the summit logo, sold everywhere in Rio that June, worn with shorts and sandals in the winter sun.', boy: { shirt: 0x2f8a4a, pants: 0x3a5a8a, belt: 0x6a4a2a, hat: 'none' }, girl: { shirt: 0x2f8a4a, pants: 0x3a5a8a, belt: 0x6a4a2a, hat: 'none', hair: 'long' } },
  { id: 'selecao', name: 'Yellow football shirt', note: 'Brazil\'s yellow and green football shirt: worn on the beach, in the street, and to protest marches alike.', boy: { shirt: 0xf0d020, pants: 0x2a5aa8, belt: 0x2f8a4a, hat: 'none' }, girl: { shirt: 0xf0d020, pants: 0x2a5aa8, belt: 0x2f8a4a, hat: 'none', hair: 'ponytail' } },
  { id: 'fieldgear', name: 'Rainforest field gear', note: 'Long sleeves, boots and a wide hat: what botanists wear in the forest, against sun, rain, thorns and mosquitoes.', boy: { shirt: 0x6a7a4a, pants: 0x5a4a3a, belt: 0x3a2a1a, hat: 'traveller', hatColor: 0x8a7a5a }, girl: { shirt: 0x6a7a4a, pants: 0x5a4a3a, belt: 0x3a2a1a, hat: 'traveller', hatColor: 0x8a7a5a, hair: 'braids' } },
];

export const LEVEL = {
  id: 'L9-rio',
  title: 'Level 9 · Globalization',
  place: 'Rio de Janeiro, Brazil · June 1992',
  currency: { name: 'cruzeiros', label: 'Brazilian cruzeiros', glyph: 'Cr$', note: 'The cruzeiro, in a time of hyperinflation: prices in Brazil rose more than 1,000% in 1992. Two years later the new real finally tamed it.', rate: 0.0005, rewardScale: 2000 },
  start: { x: 0, z: 19 },
  artifactsTotal: 5,
  cityName: 'Rio de Janeiro',
};

export const GLOSSARY = {
  'earthsummit': { term: 'Earth Summit (1992)', def: 'The UN Conference on Environment and Development in Rio de Janeiro, where over 170 governments agreed treaties on climate change and biodiversity.', vi: 'Hội nghị Thượng đỉnh Trái Đất' },
  'sustainable': { term: 'Sustainable development', def: 'Development that meets the needs of people today without harming the ability of future generations to meet theirs.', vi: 'phát triển bền vững' },
  'climatechange': { term: 'Climate change', def: 'The warming of the Earth caused mainly by greenhouse gases, like carbon dioxide from burning coal, oil and gas, released since the Industrial Revolution.', vi: 'biến đổi khí hậu' },
  'deforestation2': { term: 'Deforestation', def: 'Clearing forests for farms, ranches, logging or roads. In the Amazon it destroys habitats, releases carbon and threatens the people who live there.', vi: 'nạn phá rừng' },
  'biodiversity': { term: 'Biodiversity', def: 'The variety of living things in a place, or on the whole planet.', vi: 'đa dạng sinh học' },
  'indigenous': { term: 'Indigenous peoples', def: 'The first peoples of a land, like the Kayapó and Yanomami of the Amazon, who often defended their territories against mining, dams and ranching.', vi: 'người bản địa' },
  'montreal': { term: 'Montreal Protocol (1987)', def: 'A treaty that phased out the chemicals (CFCs) destroying the ozone layer. It is often called the most successful environmental agreement ever.', vi: 'Nghị định thư Montreal' },
  'zapatistas': { term: 'Zapatistas', def: 'An Indigenous movement in Chiapas, Mexico, that rose up on 1 January 1994, the day NAFTA began, against free trade and for land and Indigenous rights.', vi: 'phong trào Zapatista' },
};

export const CAST = {
  ana: { name: 'Dr. Ana Souza', title: 'Botanist from the Amazon', look: { shirt: 0x6a7a4a, pants: 0x5a4a3a, hat: 'traveller', hatColor: 0x8a7a5a, face: 'smile', belt: 0x3a2a1a, hair: 'braids', skin: 0xc89a70 }, pos: [-14.4, -6], face: Math.PI / 2, marker: '!' },
  jorge: { name: 'Seu Jorge', title: 'Coconut kiosk owner, and game show host', look: { shirt: 0xf0d020, pants: 0x2a5aa8, hat: 'cap', hatColor: 0x2f8a4a, face: 'grin', belt: 0x2f8a4a, skin: 0x7a4a2a }, pos: [-7.6, 10], face: Math.PI / 2, marker: null },
  raimundo: { name: 'Raimundo', title: 'Rubber tapper from Acre', look: { shirt: 0xe8e0d0, pants: 0x5a4a3a, hat: 'traveller', hatColor: 0x6a5a3a, face: 'stern', belt: 0x3a2a1a, skin: 0xa8784a }, pos: [11.6, 12], face: -Math.PI / 2, marker: null },
  tuilagi: { name: 'Mr. Tuilagi', title: 'Delegate from a Pacific island nation', look: { shirt: 0xf4f4f4, pants: 0x2a2e3a, hat: 'none', face: 'smile', belt: 0x1b1b1b, skin: 0x9a6a48, hairColor: 0x1b1b1b }, pos: [0, -17.6], face: 0, marker: null },
  lucia: { name: 'Dona Lúcia', title: 'Community organizer from the favela', look: { shirt: 0xe87a6a, pants: 0x2a2a3a, robe: true, hat: 'headwrap', hatColor: 0xf0d020, face: 'smile', belt: 0x1b1b1b, skin: 0x6a4028 }, pos: [-13.4, 18], face: Math.PI / 2, marker: null },
  bepkoti: { name: 'Bepkoti', title: 'Kayapó leader', look: { shirt: 0xc8281c, pants: 0x3a2a1a, hat: 'headwrap', hatColor: 0xe8c020, face: 'stern', belt: 0x1b1b1b, skin: 0x9a6a48 }, pos: [8, -8], face: -Math.PI / 2, marker: null },
  bruno: { name: 'Bruno', title: 'Kid with a football', look: { shirt: 0xf0d020, pants: 0x2a5aa8, hat: 'none', face: 'grin', skin: 0x8a5a38, hairColor: 0x1b1b1b }, pos: [-2.2, 17.4], face: 0, marker: '?' },
};

export const OBJECTIVE_START = 'Find Dr. Ana Souza by the rainforest garden (west).';

export const CINEMATIC = [
  { type: 'image', audio: 'audio/l9e/cine1.mp3', dur: 10.4, text: 'By the 1980s, satellites showed the world something new: the Amazon rainforest, burning and shrinking, year after year.',
    imgs: [{ file: 'Fires and Deforestation on the Amazon Frontier, Rondonia, Brazil - August 12, 2007.jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'Forest clearing in Rondônia, Brazil, seen from orbit in 2007. NASA, public domain.' }] },
  { type: 'image', audio: 'audio/l9e/cine2.mp3', dur: 7.6, text: 'Scientists warned that gases from burning coal, oil and forests were warming the whole planet.',
    imgs: [{ file: 'Global Temperature Anomaly.svg', kb: 'zoomIn', contain: true, bg: '#f4f4f0', credit: 'Global temperature change since 1880. NASA, public domain.' }] },
  { type: 'image', audio: 'audio/l9e/cine3.mp3', dur: 10.6, text: 'In June 1992, leaders from more than one hundred and seventy countries came to Rio de Janeiro, for the largest summit the world had ever seen.',
    imgs: [{ file: 'Rio de Janeiro, Brazil -08.jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'The Sugarloaf cable car, Rio de Janeiro. Photo: Wilfredor, CC0.' }] },
  { type: 'game', audio: 'audio/l9e/cine4.mp3', dur: 5.4, text: 'Welcome to Rio de Janeiro, June 1992.',
    from: [0, 26, 44], to: [0, 9, 30], look: [0, 1, 19], lookTo: [0, 1, 19] },
];

export const INTRO = [
  { title: 'Welcome to Rio de Janeiro', body: 'Tap <span class="term" data-k="earthsummit">underlined words</span> for definitions and the Vietnamese.<br><br>The money here is the <b>cruzeiro</b>. Do not panic about the size of the numbers.', astro: 'The last city. Eight hundred years ago we started in Hangzhou, the richest city on Earth, where nobody had heard of America. Now every country on Earth has sent someone here, to argue about the future of the whole planet. Let\'s finish this.' },
];

export function quests(api) {
  const { say, astro, flag, artifact, objective, marker, portal, play } = api;
  return {
    async ana() {
      if (flag('canopyDone')) { await say('ana', 'Obrigada! Seu Jorge, at the coconut kiosk, is asking for you. He says he has a quiz.'); return; }
      if (api.progressOf('canopy')) await say('ana', 'Back to the survey? Good.');
      else {
        await say('ana', 'Oi! Ana Souza, botanist, from Manaus. I count trees. In one hectare of the Amazon I can find more kinds of trees than in all of Europe. The delegates need numbers, so they understand what is being lost. Help me map this plot?');
        await astro('{{biodiversity|Biodiversity}} in numbers. This is the Skyscrapers puzzle from Philadelphia, where you placed Franklin\'s lightning rods. Now they are trees, and the numbers are how many a botanist can see.');
      }
      const r = await play('canopy');
      if (r.exited) { await say('ana', 'Go, but come back. The trees will wait. Some of them, anyway.'); return; }
      flag('canopyDone', true); marker('ana', null);
      artifact('A field notebook', 'Ana\'s waterproof notebook, full of tree heights, Latin names and pressed leaves.');
      await say('ana', 'Perfect. Take a page of my notebook. Now go and drink a coconut: Seu Jorge, at the kiosk west of the road.');
      objective('Find Seu Jorge at the coconut kiosk (west of the road).');
      marker('jorge', '!');
    },
    async jorge() {
      if (flag('canopyDone') && !flag('quiz1Done')) {
        await say('jorge', 'Seu Jorge! Best coconut water in Rio, ice cold. This week the whole world is here: presidents, kings, hippies, journalists, and they all get thirsty. Sit, sit! Welcome to the last ever Astro\'s Time Trivia!');
        await astro('Wait, the last? Oh. Yes. This is the last one. Do not make it emotional, Jorge.');
        const r = await play('quiz1');
        if (r.exited) { await say('jorge', 'Leaving? The coconut is already open!'); return; }
        flag('quiz1Done', true); marker('jorge', null);
        artifact('A coconut', 'A green coconut with a straw, from Seu Jorge\'s kiosk. Still cold.');
        await say('jorge', 'Very good! Now, there is a man from the Amazon at the Global Forum tents, by the beach on the east side. Raimundo. He came all the way from Acre, by bus, for four days. Go and listen to him.');
        objective('Find Raimundo at the Global Forum tents (east).');
        marker('raimundo', '!');
        return;
      }
      await say('jorge', 'Prices go up every day here. Inflation! In the morning a coconut costs one price, in the afternoon another. I write the price in chalk, so I can change it.');
    },
    async raimundo() {
      if (flag('trailDone')) { await say('raimundo', 'Thank you, friend. Go north, to the conference hall. There is a man from the Pacific islands who wants to talk to you.'); return; }
      if (!flag('quiz1Done')) { await say('raimundo', 'Raimundo. I am resting. Four days on a bus.'); return; }
      if (api.progressOf('trail')) await say('raimundo', 'Back to the trail? Good.');
      else {
        await say('raimundo', 'Raimundo, seringueiro, rubber tapper, from Xapuri, in Acre. My trail has one hundred and fifty rubber trees. I walk it every morning before dawn, with a lamp on my head. I knew Chico Mendes. When the ranchers came with chainsaws, we stood in front of them, with our children. Help me show these people what a trail is?');
        await astro('{{deforestation2|Deforestation}} and resistance. This is the Numbrix puzzle from Caracas, where you drove cattle across the llanos. Here it is the opposite: a trail that keeps the forest standing.');
      }
      const r = await play('trail');
      if (r.exited) { await say('raimundo', 'Go. The trees are patient.'); return; }
      flag('trailDone', true); marker('raimundo', null);
      artifact('A ball of raw rubber', 'Smoked latex, rolled into a heavy ball, the way tappers have sold rubber for over a century.');
      await say('raimundo', 'Good. Now you know the forest is not empty. Go north, to the conference hall.');
      objective('Find Mr. Tuilagi at the conference hall (north).');
      marker('tuilagi', '!');
    },
    async tuilagi() {
      if (flag('finalDone')) { await say('tuilagi', 'Thank you. Remember us, when you see the sea rising.'); return; }
      if (!flag('trailDone')) { await say('tuilagi', 'Excuse me. I am preparing my speech.'); return; }
      if (!flag('tTalked')) {
        flag('tTalked', true);
        await say('tuilagi', 'Tuilagi, from the Pacific. My island is two meters above the sea at its highest point. The big countries burned the coal and the oil, for two hundred years, and got rich. If the ice melts and the sea rises, we are the ones who disappear. So I came here to ask them to stop.');
        await astro('At the {{earthsummit|Earth Summit}}, governments signed the UN Framework Convention on {{climatechange|Climate Change}} and the Convention on {{biodiversity|Biological Diversity}}, and agreed a plan for {{sustainable|sustainable development}}. Then came the Kyoto Protocol in 1997, and the Paris Agreement in 2015. But emissions kept rising for decades.');
        await astro('Serious notes. Rich and poor countries argued over who should pay, since rich countries had polluted first. {{indigenous|Indigenous peoples}} and people like the rubber tappers fought for their lands, and many were killed defending them. And in 1994, the {{zapatistas|Zapatistas}} in Mexico rose up against free trade itself. Globalization made the world richer and more connected, but not everyone agreed on where it was going.');
        await astro('Mr. Tuilagi has the last questions of the whole journey. This is the Grand Finale. Ready?');
      }
      const r = await play('final');
      if (r.exited) { await astro('Come back when you are ready. It is the last one. No pressure.'); return; }
      flag('finalDone', true); marker('tuilagi', null);
      artifact('A seed', 'A Brazil nut seed, from a tree that only grows in standing rainforest. Plant it, and in sixty years it will be fifty meters tall.');
      await astro('Rio complete. And with it, the whole journey.');
      await astro('Think about where we started: Song Hangzhou in 1200, with paper money and canals. Since then you have seen empires rise and fall, oceans crossed, people enslaved and freed, revolutions, factories, world wars, new nations, and now one connected planet. Some things changed completely. Some, like people trading, believing, arguing and hoping, never changed at all.');
      await astro('That is history. Thank you for travelling with me. Now walk through that portal one last time, and go and get that 5 in May.');
      objective('Walk south to the time portal, one last time.');
      portal();
    },
    async lucia() {
      await say('lucia', 'Lúcia. I live up there, on the hill. Thirty thousand people, and we built every house ourselves. The summit people talk about saving the forest. Good! But in my street the children have no clean water and no sewer. For us, the environment starts at the front door.');
      await astro('Brazil was one of the most unequal countries in the world. Debates about the environment were also debates about poverty: many people in the Global South argued that development and fair trade had to come first, or at least together.');
    },
    async bepkoti() {
      await say('bepkoti', 'Bepkoti, Kayapó, from the Xingu river. Three years ago, at Altamira, our people came together to stop a great dam that would have flooded our lands. Singers came from England, journalists from everywhere. The bank stopped the money. Our forest is our home, not a resource.');
      await astro('The Kayapó protest at Altamira in 1989 became world famous, and the World Bank withdrew a planned loan. {{indigenous|Indigenous}} movements across the Americas used global media and global allies to defend local land, a form of resistance that used globalization against itself.');
    },
    async bruno() {
      if (flag('huntDone')) { await say('bruno', 'All five! Valeu! When I grow up I will play for Brazil in the World Cup. And save the forest. Both!'); return; }
      if (flag('huntStarted')) { await say('bruno', `You have found ${api.inventionsFound()} of 5! Use the radar. More bars means closer!`); return; }
      marker('bruno', null);
      await say('bruno', 'Oi! I was selling souvenirs to the delegates and the wind blew my stall over! Five things, all over the place! Help me?');
      await astro('Radar on. Five objects for the last hunt of the game. Make them count.');
      flag('huntStarted', true);
      api.startHunt();
    },
  };
}

export const QUIZ1 = {
  title: 'Rio Round 1 · The Earth Summit',
  subtitle: 'Live from Seu Jorge\'s coconut kiosk, June 1992',
  time: 25,
  friend: { name: 'Dr. Ana Souza' },
  questions: [
    { q: 'What was the Earth Summit of 1992?', options: [{ t: 'A World Cup final played between Brazil and Argentina' }, { t: 'A UN conference on environment and development', ok: true }, { t: 'A summit of the world\'s five largest oil companies' }, { t: 'A football tournament held in Brazil' }], why: '{{earthsummit|Earth Summit}}: over 170 governments.' },
    { q: 'Which BEST explains deforestation in the Amazon after 1970?', options: [{ t: 'Cattle ranching, logging, farming and new roads', ok: true }, { t: 'A natural drought caused only by the Pacific Ocean, with no human role at all' }, { t: 'Wars between European empires in the region' }, { t: 'A natural cycle of drought' }], why: '{{deforestation2|Deforestation}}: often encouraged by government policy and world demand.' },
    { q: 'Who was Chico Mendes?', options: [{ t: 'A rubber tapper leader who defended the forest', ok: true }, { t: 'A Brazilian president who opened the Amazon to ranchers and mining companies' }, { t: 'A footballer who paid for new national parks' }, { t: 'A Portuguese explorer who mapped the Amazon' }], why: 'Murdered in 1988; his cause won reserves for the tappers.' },
    { q: 'Which treaty phased out the chemicals damaging the ozone layer?', options: [{ t: 'The Montreal Protocol (1987)', ok: true }, { t: 'The Treaty of Tordesillas, which divided the world between Spain and Portugal in 1494' }, { t: 'NAFTA (1994)' }, { t: 'The Geneva Conventions (1949)' }], why: '{{montreal|Montreal Protocol}}: the ozone layer is now slowly healing.' },
    { q: 'What causes most of modern climate change?', options: [{ t: 'Greenhouse gases from burning fossil fuels and forests', ok: true }, { t: 'Changes in the Sun\'s brightness, which has grown much hotter since 1900' }, { t: 'Volcanic eruptions around the Pacific' }, { t: 'The hole in the ozone layer' }], why: '{{climatechange|Climate change}}: a direct legacy of the Industrial Revolution.' },
    { q: 'What does "sustainable development" mean?', options: [{ t: 'Meeting today\'s needs without harming future generations', ok: true }, { t: 'Stopping all economic growth everywhere, so that nothing new is ever built again' }, { t: 'Building as fast as possible, whatever the cost to nature' }, { t: 'Only rich countries developing' }], why: '{{sustainable|Sustainable development}}, from the 1987 Brundtland Report.' },
    { q: 'In 1985 Brazil ended twenty-one years of…', options: [{ t: 'military rule', ok: true }, { t: 'Portuguese colonial rule, which had lasted since the voyages of Cabral' }, { t: 'monarchy' }, { t: 'communist rule' }], why: 'Brazil returned to civilian democracy; a new constitution followed in 1988.' },
    { q: 'Which BEST describes biodiversity?', options: [{ t: 'The variety of living species in a place or on Earth', ok: true }, { t: 'The number of different languages spoken in one city or country' }, { t: 'A type of fuel made from plants' }, { t: 'Farming only one crop on a large estate' }], why: '{{biodiversity|Biodiversity}}: rainforests hold a huge share.' },
  ],
};

export const QUIZ_FINAL = {
  title: 'The Grand Finale · One Planet',
  subtitle: 'With Mr. Tuilagi, at Riocentro, June 1992',
  time: 30,
  friend: { name: 'Raimundo' },
  questions: [
    { q: 'Which BEST explains why rich and poor countries disagreed at the Earth Summit?', options: [{ t: 'Poorer countries argued the rich had polluted first and should pay more', ok: true }, { t: 'Rich countries wanted no environmental rules at all, while poor countries wanted to ban all industry' }, { t: 'Nobody disagreed, and every treaty was signed on the first day' }, { t: 'They disagreed about football' }], why: '"Common but differentiated responsibilities" became a key principle.' },
    { q: 'Which uprising began on 1 January 1994 against the NAFTA free trade agreement?', options: [{ t: 'The Zapatistas in Chiapas, Mexico', ok: true }, { t: 'The Tiananmen Square protests in Beijing, China, which demanded political reform' }, { t: 'The Cuban Revolution led by Castro' }, { t: 'The Mau Mau rebellion in Kenya' }], why: '{{zapatistas|Zapatistas}}: Topic 9.7, resistance to globalization.' },
    { q: 'Which 1997 agreement set targets for rich countries to cut greenhouse gases?', options: [{ t: 'The Kyoto Protocol', ok: true }, { t: 'The Treaty of Nanjing, signed after the Opium War between Britain and China' }, { t: 'The Warsaw Pact' }, { t: 'The Marshall Plan for Europe' }], why: 'The United States signed but never ratified it.' },
    { q: 'Which BEST describes a continuity between 1200 and 2000?', options: [{ t: 'Long-distance trade connected distant regions and spread goods, ideas and diseases', ok: true }, { t: 'The same empires ruled the same lands for the whole eight hundred years without any change' }, { t: 'Most people never knew that other regions existed' }, { t: 'States had no armies and never fought wars' }], why: 'From the Silk Roads to container ships: Topic 9.9.' },
    { q: 'Which BEST describes a major change between 1200 and 2000?', options: [{ t: 'Fossil-fuel industry and technology made the world far richer, more crowded and more connected', ok: true }, { t: 'Farming disappeared completely, and all food came from factories by 1950' }, { t: 'All countries became equally rich, so trade between them was no longer needed' }, { t: 'Long-distance trade stopped, and regions became isolated' }], why: 'World population went from roughly 400 million to over 6 billion.' },
    { q: 'Climate change is linked most directly to which earlier development in this course?', options: [{ t: 'The Industrial Revolution and the burning of coal', ok: true }, { t: 'The Columbian Exchange, which moved crops and animals across the Atlantic' }, { t: 'The Mongol Empire and the Silk Roads' }, { t: 'The Protestant Reformation' }], why: 'From Manchester\'s mills to today: Topic 5.1 meets Topic 9.3.' },
    { q: 'How did Indigenous groups like the Kayapó resist threats to their land?', options: [{ t: 'Protests, alliances with global NGOs, and the world\'s media', ok: true }, { t: 'By selling their land to mining companies and moving to the cities as fast as possible' }, { t: 'By moving to the cities and giving up their land' }, { t: 'They did not resist, and sold their land to the state' }], why: 'Global networks used for local causes.' },
    { q: 'Which BEST describes the Montreal Protocol compared with climate treaties?', options: [{ t: 'It worked well, since substitutes for CFCs were cheap and available', ok: true }, { t: 'It failed completely, and the ozone layer has disappeared over the whole planet' }, { t: 'It was never signed by the largest countries' }, { t: 'It banned cars in cities' }], why: 'Cutting fossil fuels is far harder, because the whole economy runs on them.' },
    { source: { h: 'Source: Rio Declaration on Environment and Development, Principle 1 (United Nations, 1992)', text: '"Human beings are at the centre of concerns for sustainable development. They are entitled to a healthy and productive life in harmony with nature."' }, q: 'Which purpose is BEST reflected in this principle?', options: [{ t: 'To link protecting the environment with human well-being and development', ok: true }, { t: 'To ban all human activity in nature reserves' }, { t: 'To say that protecting the environment matters more than human needs or development' }, { t: 'To end the United Nations' }], why: 'The summit tried to join environmental and development goals.' },
    { source: { h: 'Same source', text: '"…entitled to a healthy and productive life in harmony with nature."' }, q: 'Which group could BEST use this principle to support its cause?', options: [{ t: 'Rubber tappers defending the forest they live and work in', ok: true }, { t: 'Ranchers clearing forest for cattle, with no thought for anyone living there' }, { t: 'A government building a dam without asking anyone' }, { t: 'No one, because it is only about animals' }], why: 'People and nature together: the tappers\' whole argument.' },
  ],
};

export function journal(state) {
  const f = state.flags;
  return [
    { done: f.canopyDone, started: true, name: 'Big puzzle: Canopy Survey', hint: 'Dr. Ana Souza, by the rainforest garden (west).', game: 'canopy' },
    { done: f.quiz1Done, started: f.canopyDone, name: 'Game show: Rio Round 1', hint: f.canopyDone ? 'Seu Jorge, at the coconut kiosk (west of the road).' : 'Locked.', game: 'quiz1' },
    { done: f.trailDone, started: f.quiz1Done, name: 'Big puzzle: The Tappers\' Trail', hint: f.quiz1Done ? 'Raimundo, at the Global Forum tents (east).' : 'Locked.', game: 'trail' },
    { done: f.finalDone, started: f.trailDone, name: 'The Grand Finale: One Planet', hint: f.trailDone ? 'Mr. Tuilagi, at the conference hall (north).' : 'Locked.', game: 'final' },
  ];
}
export const RESULTS = [['canopy', 'Canopy Survey'], ['quiz1', 'Time Trivia Round 1'], ['trail', 'The Tappers\' Trail'], ['final', 'The Grand Finale: One Planet']];
export const LEARNED = 'At the 1992 {{earthsummit|Earth Summit}} the world\'s governments agreed treaties on {{climatechange|climate change}} and {{biodiversity|biodiversity}} and a plan for {{sustainable|sustainable development}}, after the success of the {{montreal|Montreal Protocol}}. Rubber tappers and {{indigenous|Indigenous peoples}} resisted {{deforestation2|deforestation}}, and the {{zapatistas|Zapatistas}} resisted free trade. Across eight centuries, long-distance connection was a continuity; fossil-fuel industry, its wealth and its costs, was the great change.';

export const INVENTIONS = [
  { id: 'satellite', name: 'A satellite photo', ic: '🛰️', pos: [-26, -18], text: 'From 1988 Brazil used satellite images to measure Amazon deforestation every year. Space technology made the damage impossible to hide.' },
  { id: 'solar', name: 'A solar panel', ic: '☀️', pos: [24, -16], text: 'Solar panels were rare and expensive in 1992. Their price later fell by more than 90 percent, making clean electricity cheap.' },
  { id: 'recycle', name: 'A recycling bin', ic: '♻️', pos: [-18, 8], text: 'Recycling spread in many countries in the 1980s and 1990s, as people worried about waste and pollution.' },
  { id: 'fax', name: 'A fax machine', ic: '📠', pos: [24, 22], text: 'Before email was common, activist groups across the world organized by fax, sending news and petitions overnight.' },
  { id: 'thermo', name: 'A thermometer', ic: '🌡️', pos: [-24, 28], text: 'Weather records going back to the 1800s, and ice cores going back hundreds of thousands of years, showed that the planet was warming fast.' },
];
export const HUNT_HINT = 'Bruno, the kid with the football, near the portal path on the south side.';
export const HUNT_DONE = { artifact: ['The last five', 'A satellite photo, a solar panel, a recycling bin, a fax and a thermometer: how we watch the planet, how we power it, and how we organize to protect it.'], kid: 'bruno', bubble: 'All five! Bruno will want to see these. Go and tell him.' };
