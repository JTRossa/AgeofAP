// Level 4 · City 5: Elmina, Gold Coast, 1700 CE
// AP World History: Modern, Topics 4.5 to 4.7 (the Atlantic slave trade, African states and trade, resistance)
// This city is about the Atlantic slave trade. Astro is serious throughout, and the puzzles are about gold and cloth,
// the trades that came before, never about the captives themselves.
// Structure: opening film → 2 big puzzles (Akan Goldweights, The Strip Loom) + 2 game shows, plus the hunt.
import { buildElmina } from './elmina-world.js';
import { stripLoom, akanGoldweights } from '../puzzles21.js';
import { quizShow } from '../quizshow.js';

export const buildWorld = buildElmina;
export const MUSIC = { intro: 'audio/music/elmina-intro.mp3', walk: 'audio/music/elmina-walk.mp3' };
export const VOICES = { kwabena: 200, host: 240, ama: 400, esi: 330, kwaku: 170, willem: 260, kabes: 190, adjoa: 480 };
export const LOWER = ['middlepassage', 'triangular', 'akan', 'asante', 'wic'];
export const NEXT = null;
export const START_HINT = 'The <b>!</b> marks your mission. Kwabena, a gold trader, is in the market of Edina, west of the great shade tree.';
export const GAMES = { gold: p => akanGoldweights(p), loom: p => stripLoom(p), quiz1: () => quizShow(QUIZ1), final: () => quizShow(QUIZ_FINAL) };
export const GAME_NAMES = { gold: 'Akan Goldweights', loom: 'The Strip Loom', quiz1: 'Time Trivia: Elmina Round 1', final: 'History Lesson: Level 4 Final' };

export const WARDROBE = [
  { id: 'akan', name: 'Akan cloth', note: 'A large cloth wrapped around the body and over one shoulder, often in woven strips. The colors and patterns could show rank and carry proverbs.', boy: { shirt: 0xd4a017, pants: 0x2f7a4a, robe: true, belt: 0xa8281c, hat: 'none' }, girl: { shirt: 0x2f7a4a, pants: 0xd4a017, robe: true, belt: 0xa8281c, hat: 'headwrap', hatColor: 0xd4a017 } },
  { id: 'fisher', name: 'Fante canoeman', note: 'A short wrap for work in the surf. Fante canoemen were the only ones who could carry goods through the heavy waves to the ships.', boy: { shirt: 0xe8dcc0, pants: 0x1f4a8a, belt: 0xa8281c, hat: 'none' }, girl: { shirt: 0xe8dcc0, pants: 0x1f4a8a, robe: true, belt: 0xa8281c, hat: 'headwrap', hatColor: 0x1f4a8a } },
  { id: 'merchant', name: 'Coastal merchant', note: 'Fine imported cloth, gold jewelry and a sword. Rich African merchants on the coast mixed African and European dress to show their status.', boy: { shirt: 0x7a2a8a, pants: 0x1b1b1b, robe: true, belt: 0xd4a017, hat: 'cap', hatColor: 0x7a2a8a }, girl: { shirt: 0x7a2a8a, pants: 0xd4a017, robe: true, belt: 0xd4a017, hat: 'headwrap', hatColor: 0xd4a017 } },
];

export const LEVEL = {
  id: 'L4-elmina',
  title: 'Level 4 · Transoceanic Connections',
  place: 'Elmina, Gold Coast · 1700 CE',
  currency: { name: 'ackies', label: 'Ackies of gold dust', glyph: '✦', note: 'Gold dust, weighed with brass weights. 16 ackies make an ounce', rate: 1 },
  start: { x: 0, z: 19 },
  artifactsTotal: 5,
  cityName: 'Elmina',
};

export const GLOSSARY = {
  'middlepassage': { term: 'Middle Passage', def: 'The voyage of slave ships across the Atlantic from Africa to the Americas. Captives were chained below deck for weeks; about one in seven died on the way.', vi: 'Hành trình Trung Đoạn (Middle Passage)' },
  'triangular': { term: 'Triangular trade', def: 'A pattern of Atlantic trade: European goods to Africa, enslaved Africans to the Americas, and sugar, tobacco and cotton back to Europe.', vi: 'thương mại tam giác' },
  'akan': { term: 'Akan', def: 'A group of West African peoples, including the Asante and Fante, in what is now Ghana and Côte d\'Ivoire. Their lands were rich in gold.', vi: 'người Akan' },
  'asante': { term: 'Asante Empire', def: 'A powerful Akan state founded around 1701 by Osei Tutu. It grew rich and strong by controlling the trade in gold and captives with Europeans on the coast.', vi: 'Đế quốc Asante' },
  'wic': { term: 'Dutch West India Company (WIC)', def: 'A Dutch joint-stock company that traded in the Atlantic. It held Elmina from 1637 and was a major slave-trading company.', vi: 'Công ty Tây Ấn Hà Lan (WIC)' },
  'chattel': { term: 'Chattel slavery', def: 'A system in which enslaved people are treated as property that can be bought and sold, and their children are born enslaved. It was the system in the Atlantic world.', vi: 'chế độ nô lệ chiếm hữu' },
  'gunslave': { term: 'Gun-slave cycle', def: 'States that sold captives got European guns, which helped them win more wars and take more captives, which forced their neighbors to do the same.', vi: 'vòng xoáy súng đổi nô lệ' },
  'resistance': { term: 'Resistance', def: 'Enslaved Africans resisted in many ways: revolts on ships and plantations, escape to form free maroon communities, slowing work, and keeping their cultures and religions alive.', vi: 'sự kháng cự' },
  'diaspora': { term: 'African diaspora', def: 'The spread of African peoples and cultures around the world, above all to the Americas through the slave trade.', vi: 'cộng đồng người châu Phi hải ngoại' },
};

export const CAST = {
  kwabena: { name: 'Kwabena', title: 'Akan gold trader', look: { shirt: 0xd4a017, pants: 0x2f7a4a, robe: true, hat: 'none', face: 'smile', skin: 0x4a2e1c, belt: 0xa8281c }, pos: [-4, 0.6], face: 0, marker: '!' },
  host: { name: 'Kofi', title: 'Okyeame: a chief\'s spokesman, and game show host', look: { shirt: 0x2f7a4a, pants: 0xd4a017, robe: true, hat: 'cap', hatColor: 0xd4a017, face: 'grin', skin: 0x4a2e1c, belt: 0xd4a017 }, pos: [4, 1.4], face: 0, marker: null },
  ama: { name: 'Ama', title: 'Weaver of strip cloth', look: { shirt: 0xa8281c, pants: 0xd4a017, robe: true, hat: 'headwrap', hatColor: 0x2f7a4a, face: 'smile', skin: 0x4a2e1c, belt: 0xd4a017 }, pos: [12.4, 4.4], face: 0, marker: null },
  esi: { name: 'Nana Esi', title: 'Elder of the town of Edina', look: { shirt: 0x1f4a8a, pants: 0xd4a017, robe: true, hat: 'headwrap', hatColor: 0xf2ede0, face: 'stern', skin: 0x4a2e1c, belt: 0xd4a017 }, pos: [5, 13], face: 0, marker: null },
  kwaku: { name: 'Kwaku', title: 'A captive, held at the castle gate', look: { shirt: 0x8a7a5a, pants: 0x6a5a3a, hat: 'none', face: 'worried', skin: 0x4a2e1c, belt: null }, pos: [-12, -2.6], face: 0, marker: null },
  willem: { name: 'Willem', title: 'Clerk of the Dutch West India Company', look: { shirt: 0x1f4a8a, pants: 0x1b1b1b, hat: 'cap', hatColor: 0x1b1b1b, face: 'stern', belt: 0xd4a017 }, pos: [-7.6, -2.4], face: 0, marker: null },
  kabes: { name: 'John Kabes', title: 'Merchant prince of Komenda', look: { shirt: 0x7a2a8a, pants: 0x1b1b1b, robe: true, hat: 'cap', hatColor: 0x7a2a8a, face: 'smile', skin: 0x4a2e1c, belt: 0xd4a017 }, pos: [-17, 6], face: Math.PI / 2, marker: null },
  adjoa: { name: 'Adjoa', title: 'Fisherman\'s daughter', look: { shirt: 0xd4a017, pants: 0x1f4a8a, robe: true, hat: 'none', face: 'grin', hair: 'braids', skin: 0x4a2e1c }, pos: [2, 21], face: 0, marker: '?' },
};

export const OBJECTIVE_START = 'Find Kwabena, the gold trader, in the market of Edina, west of the great shade tree.';

export const CINEMATIC = [
  { type: 'image', audio: 'audio/l4e/cine1.mp3', dur: 14.0, text: 'Elmina, on the Gold Coast of West Africa, 1700. The Portuguese built this castle in 1482, to buy gold. The Dutch took it from them in 1637.',
    imgs: [{ file: 'ElminaCastle1668.jpg', kb: 'zoomIn', contain: true, bg: '#e9dfc4', credit: 'Elmina castle, engraving from Olfert Dapper\'s Description of Africa, 1668. Public domain.' }] },
  { type: 'image', audio: 'audio/l4e/cine2.mp3', dur: 15.3, text: 'The Akan peoples of this coast trade gold, ivory and cloth for European guns, cloth, brass and alcohol. Powerful African states, like the rising Asante kingdom inland, control the trade.',
    imgs: [{ file: 'ElMina AtlasBlaeuvanderHem.jpg', kb: 'panRight', contain: true, bg: '#e9dfc4', credit: 'Elmina castle seen from the river, from the Atlas Blaeu-Van der Hem, 17th century. Austrian National Library. Public domain.' }] },
  { type: 'image', audio: 'audio/l4e/cine3.mp3', dur: 15.0, text: 'But by 1700, the main trade here is in human beings. People captured in wars inland are held in the dungeons of this castle, then forced onto ships for the Middle Passage across the Atlantic.',
    imgs: [{ file: 'Slaveshipposter.jpg', kb: 'zoomIn', contain: true, bg: '#e9dfc4', credit: 'Plan of the British slave ship Brookes, published by abolitionists in 1789 to show the conditions of the Middle Passage. Library of Congress. Public domain.' }] },
  { type: 'image', audio: 'audio/l4e/cine4.mp3', dur: 14.4, text: 'Over four centuries, about twelve and a half million Africans were forced onto slave ships. Nearly two million died at sea. This is the story of Elmina, and of the people who resisted.',
    imgs: [{ file: 'ElminaCastle1668.jpg', kb: 'panDown', contain: true, bg: '#e9dfc4', credit: 'Elmina castle, Dapper, 1668. Public domain.' }] },
  { type: 'game', audio: 'audio/l4e/cine5.mp3', dur: 4.0, text: 'Welcome to Elmina. Listen carefully here.',
    from: [0, 26, 44], to: [0, 9, 30], look: [0, 1, 19], lookTo: [0, 1, 19] },
];

export const INTRO = [
  { title: 'Welcome to Elmina', body: 'Tap <span class="term" data-k="middlepassage">underlined words</span> for definitions and the Vietnamese.<br><br>The money here is <b>gold dust</b>, measured in ackies with brass weights. 16 ackies make an ounce.', astro: 'I am going to be serious for this whole city. No jokes. The puzzles here are about gold and cloth, which this coast traded for centuries. The people you meet will tell you the rest. Some of it is hard to hear. That is exactly why we listen.' },
];

export function quests(api) {
  const { say, astro, flag, artifact, objective, marker, portal, play } = api;
  return {
    async kwabena() {
      if (flag('goldDone')) { await say('kwabena', 'Go and hear Kofi, the okyeame, under the great tree. When he speaks, the whole market listens.'); return; }
      if (api.progressOf('gold')) await say('kwabena', 'Back to the scale? Good. Gold does not lie, if your weights are honest.');
      else {
        await say('kwabena', 'Akwaaba, welcome. I am Kwabena. My family has traded gold from the forest for generations. Before the Europeans came by sea, our gold went north, across the Sahara, to Mali and beyond. Now some of it goes to the castle. Help me weigh today\'s dust.');
        await astro('The {{akan|Akan}} goldfields were among the richest in the world. Gold made this coast important long before the slave trade. The balance puzzle from Calicut, with Akan brass weights. You can leave and come back.');
      }
      const r = await play('gold');
      if (r.exited) { await say('kwabena', 'Go. Come back when your hands are steady.'); return; }
      flag('goldDone', true); marker('kwabena', null);
      artifact('An Akan goldweight', 'A small brass crocodile with two heads and one stomach. The proverb: "We share one stomach, so why do we fight over food?"');
      await say('kwabena', 'Well weighed. Take this goldweight, and think about its proverb. Now go to Kofi under the great tree.');
      objective('Find Kofi, the okyeame, under the great shade tree.');
      marker('host', '!');
    },
    async host() {
      if (flag('goldDone') && !flag('quiz1Done')) {
        await say('host', 'People of Edina. A visitor has come to learn. In our custom, a question asked honestly deserves an honest answer. Let us see what the visitor knows.');
        await astro('No game show music here. Just the questions.');
        const r = await play('quiz1');
        if (r.exited) { await say('host', 'You may return when you are ready.'); return; }
        flag('quiz1Done', true); marker('host', null);
        artifact('An okyeame\'s staff top', 'The carved top of a spokesman\'s staff: a hand holding an egg. Power is like an egg: hold it too tightly and it breaks, too loosely and it falls.');
        await say('host', 'You listened well. Ama the weaver is at her loom, east of the market. She has something to teach you.');
        objective('Find Ama the weaver at her loom, east of the market.');
        marker('ama', '!');
        return;
      }
      await say('host', 'An okyeame speaks for the chief. My job is to choose the right words. Today, the right words are hard ones.');
    },
    async ama() {
      if (flag('loomDone')) { await say('ama', 'The cloth is done. Nana Esi, the elder, wants to speak with you, south of the market.'); return; }
      if (!flag('quiz1Done')) { await say('ama', 'I am weaving. Come back later.'); return; }
      if (api.progressOf('loom')) await say('ama', 'Back to the loom? Sit.');
      else {
        await say('ama', 'I am Ama. I weave cloth in strips, as my mother taught me. My brother was taken in the war last year. I weave his pattern every day so I do not forget him. Help me finish the gold strip.');
        await astro('Many families on this coast lost people to the trade, even families of traders. A new puzzle: every tap flips a square and its neighbors between green and gold. Make it all gold.');
      }
      const r = await play('loom');
      if (r.exited) { await say('ama', 'Go. The loom will wait.'); return; }
      flag('loomDone', true); marker('ama', null);
      artifact('A strip of woven cloth', 'Gold and green, with a pattern Ama named for her brother. Cloth like this carried memory as well as beauty.');
      await say('ama', 'It is beautiful. Keep it. Nana Esi is waiting for you, south of the market. She has seen more than anyone here.');
      objective('Meet Nana Esi, the elder, south of the market.');
      marker('esi', '!');
    },
    async esi() {
      if (flag('finalDone')) { await say('esi', 'Go well. Tell what you saw. Those who were taken across the sea cannot tell it themselves.'); return; }
      if (!flag('loomDone')) { await say('esi', 'Sit, child. Later we will talk.'); return; }
      if (!flag('eTalked')) {
        flag('eTalked', true);
        await say('esi', 'I am old. When I was a girl, the ships came for gold. Now they come for people. Our kings sell captives from their wars to get guns, because if they do not, their enemies will have the guns. Everyone is trapped in it.');
        await astro('That is the {{gunslave|gun-slave cycle}}. African states like {{asante|Asante}} and Dahomey took part in the trade, and grew powerful from it. Europeans built the demand, the ships and the plantations. Both facts are true at the same time.');
        await astro('The captives were held in the castle\'s dungeons, sometimes for months, then led out through the sea gate to the ships. Later people called it the Door of No Return. On the {{middlepassage|Middle Passage}}, people were chained below deck for six to ten weeks. Many died. Some fought back.');
        await say('esi', 'You have listened. Now answer, so I know you understood.');
      }
      const r = await play('final');
      if (r.exited) { await say('esi', 'Go and think. Come back.'); return; }
      flag('finalDone', true); marker('esi', null);
      artifact('A handful of cowrie shells', 'Shells from the Maldives in the Indian Ocean, shipped to West Africa by Europeans as money. A reminder of how far this trade reached.');
      await astro('Level 4 is complete. You followed the oceans from Lisbon to Mexico City, Potosí, Manila and here. One global economy, built with ships, silver and sugar, and paid for by millions of people who were never asked. Next level: revolutions. The portal is south.');
      objective('Walk south to the time portal.');
      portal();
    },
    async kwaku() {
      await say('kwaku', 'My name is Kwaku. I was a farmer in a village far inland. Soldiers came in the night. I walked here for many days, tied to other men. Tomorrow they say there is a ship. I do not know where it goes. I want my children to know my name.');
      await astro('His name is Kwaku. Remember it. Most of the 12.5 million people forced across the Atlantic are not remembered by name. Historians today use ship records, like the Slave Voyages database, to recover what they can.');
    },
    async willem() {
      await say('willem', 'Willem, clerk of the {{wic|West India Company}}. I record the cargo: so much cloth, so many guns, so many... heads. It is only numbers in a ledger. The directors in Amsterdam want profits.');
      await astro('Listen to how he says it. Turning people into numbers made the trade possible for the people who ran it. {{chattel|Chattel slavery}} treated human beings as property, and their children too.');
    },
    async kabes() {
      await say('kabes', 'John Kabes, of Komenda. I supply the English and the Dutch with canoemen, labor and goods, and I decide who trades on my beach. The Europeans need me more than I need them. Do not think they rule here. They rent their land from our chiefs.');
      await astro('True in 1700: Europeans held a few forts, paid rent to African rulers, and could not go inland. African merchants like Kabes grew rich and powerful. Real European colonial rule here came much later, in the 1800s.');
    },
    async adjoa() {
      if (flag('huntDone')) { await say('adjoa', 'You found them all. My father says every one of those things came from somewhere far away. Even the shells.'); return; }
      if (flag('huntStarted')) { await say('adjoa', `You have found ${api.inventionsFound()} of 5. Use the radar. More bars means closer.`); return; }
      marker('adjoa', null);
      await say('adjoa', 'Akwaaba. I am Adjoa. My father paddles a canoe through the surf to the ships. Five things that came to Elmina in the trade are hidden around town. Will you find them?');
      await astro('Radar on. Five objects of the Atlantic trade. Each one has a story.');
      flag('huntStarted', true);
      api.startHunt();
    },
  };
}

export const QUIZ1 = {
  title: 'Elmina Round 1 · The Gold Coast',
  subtitle: 'Under the great tree, Edina, 1700',
  time: 25,
  friend: { name: 'Kwabena' },
  questions: [
    { q: 'Why did the Portuguese first build Elmina castle in 1482?', options: [{ t: 'To buy gold from Akan traders', ok: true }, { t: 'To buy pepper and other spices' }, { t: 'To grow sugar on the coast' }, { t: 'To find a route to China' }], why: 'This was the Gold Coast.' },
    { q: 'Which European power held Elmina in 1700?', options: [{ t: 'The Dutch', ok: true }, { t: 'The Portuguese' }, { t: 'The Spanish' }, { t: 'The Russians' }], why: 'The Dutch {{wic|West India Company}} took it in 1637.' },
    { q: 'What did Europeans mainly sell on the Gold Coast?', options: [{ t: 'Cloth, guns, brass, iron and alcohol', ok: true }, { t: 'Silver bars from the mines of Potosí' }, { t: 'Tea, silk and porcelain from China' }, { t: 'Nothing; they only took' }], why: 'African buyers chose carefully what they wanted.' },
    { q: 'Who controlled the trade inland from the coast in 1700?', options: [{ t: 'African states and merchants', ok: true }, { t: 'The Dutch army, from its forts' }, { t: 'The Portuguese king' }, { t: 'The Portuguese king, by treaty' }], why: 'Europeans stayed in their forts and paid rent.' },
    { q: 'Where did most captives sold on the coast come from?', options: [{ t: 'Wars and raids between African states inland', ok: true }, { t: 'Prisoners sent out from the jails of Europe' }, { t: 'Kidnapping by European sailors on the beaches' }, { t: 'Families who sold themselves to pay their debts' }], why: 'War captives, kidnapping and judicial punishment.' },
    { q: 'What was the Middle Passage?', options: [{ t: 'The voyage of slave ships across the Atlantic', ok: true }, { t: 'A road across the Sahara' }, { t: 'A canal across Egypt to the Red Sea' }, { t: 'A caravan road across the Sahara Desert' }], why: 'The {{middlepassage|Middle Passage}}.' },
    { q: 'Which Akan state rose to power around 1701?', options: [{ t: 'Asante', ok: true }, { t: 'Mali' }, { t: 'Songhai' }, { t: 'Great Zimbabwe' }], why: '{{asante|Asante}}, under Osei Tutu and the Golden Stool.' },
    { q: 'Gold from this region had earlier traveled mainly...', options: [{ t: 'North across the Sahara', ok: true }, { t: 'East to China by sea' }, { t: 'Nowhere; it was not mined' }, { t: 'To the Americas' }], why: 'The trans-Saharan routes from Level 1 and 2!' },
  ],
};

export const QUIZ_FINAL = {
  solemn: true,
  title: 'Level 4 Final Lesson · The Connected World',
  subtitle: 'With Nana Esi, Edina, 1700',
  time: 30,
  friend: { name: 'Kofi' },
  questions: [
    { q: 'Which BEST describes the triangular trade?', options: [{ t: 'European goods to Africa, enslaved Africans to the Americas, plantation goods to Europe', ok: true }, { t: 'Silk from China to India to Japan' }, { t: 'Gold from Mali to Egypt to Venice' }, { t: 'Furs from Siberia to Moscow to Beijing' }], why: 'The {{triangular|triangular trade}}.' },
    { q: 'Where did most enslaved Africans end up?', options: [{ t: 'Brazil and the Caribbean, mostly on sugar plantations', ok: true }, { t: 'British North America, mostly on tobacco farms' }, { t: 'Europe, mostly as servants in the port cities' }, { t: 'Asia, mostly in the spice islands and in India' }], why: 'Fewer than 5 percent went to North America.' },
    { q: 'How was Atlantic slavery DIFFERENT from most earlier forms of slavery?', options: [{ t: 'It was hereditary chattel slavery based on race, on a huge scale, for plantation profit', ok: true }, { t: 'It was temporary and paid' }, { t: 'It only affected Europeans' }, { t: 'There was no real difference, since slavery had always been the same everywhere' }], why: '{{chattel|Chattel slavery}}.' },
    { q: 'What was the gun-slave cycle?', options: [{ t: 'States sold captives for guns, which helped them take more captives, forcing rivals to do the same', ok: true }, { t: 'A Dutch law banning the sale of guns in Africa' }, { t: 'A Dutch law banning guns' }, { t: 'A type of armed ship used to guard the forts' }], why: 'The {{gunslave|gun-slave cycle}}.' },
    { q: 'Which is an example of RESISTANCE by enslaved Africans?', options: [{ t: 'Revolts on ships and plantations, and escape to maroon communities', ok: true }, { t: 'Buying shares in the WIC' }, { t: 'Building Elmina castle for the Dutch' }, { t: 'Moving to Portugal to find paid work' }], why: '{{resistance|Resistance}} took many forms.' },
    { q: 'Which effect did the slave trade have on West African societies?', options: [{ t: 'Population loss, more warfare, and the rise of some powerful states', ok: true }, { t: 'No effect at all, since few people were taken from the region' }, { t: 'It ended all trade between African states for two hundred years' }, { t: 'It made all of Africa a European colony in 1700' }], why: 'Change for some, devastation for others.' },
    { q: 'Which of these labor systems were FORCED? (Level 4 review)', options: [{ t: 'The mita, the polo, the encomienda, and chattel slavery', ok: true }, { t: 'Only the mita in the silver mines of Peru' }, { t: 'None of them; all workers were paid wages' }, { t: 'Only wage work in Potosí' }], why: 'You saw all four this level.' },
    { q: 'Which was a cause of the rising demand for enslaved Africans in the Americas?', options: [{ t: 'The collapse of Indigenous populations and the growth of sugar plantations', ok: true }, { t: 'The end of the Columbian Exchange' }, { t: 'A shortage of ships for carrying sugar back to Europe' }, { t: 'A fall in European demand for sugar and tobacco' }], why: 'Disease and sugar: links from Mexico City to here.' },
    { source: { h: 'Source: Olaudah Equiano, an African who survived the Middle Passage, autobiography, 1789 (paraphrased)', text: '"I was soon put down under the decks... The closeness of the place, and the heat, and the number of people, almost suffocated us... The shrieks of the women and the groans of the dying made it a scene of horror almost beyond belief."' }, q: 'What was Equiano\'s PURPOSE in publishing this in 1789?', options: [{ t: 'To persuade readers to support the abolition of the slave trade', ok: true }, { t: 'To advertise slave ships to merchants looking for investments' }, { t: 'To describe the weather at sea' }, { t: 'To praise the ship\'s captain for his kindness to the captives' }], why: 'Purpose: his book became a key abolitionist text. More in Level 5.' },
    { source: { h: 'Same source', text: '"...the shrieks of the women and the groans of the dying..."' }, q: 'Why is a source like Equiano\'s especially important to historians?', options: [{ t: 'Very few enslaved people were able to leave written accounts of the Middle Passage', ok: true }, { t: 'He was a ship owner who made his fortune in the slave trade' }, { t: 'It was written by the Dutch government' }, { t: 'It is about the gold trade' }], why: 'Point of view: a survivor\'s voice.' },
  ],
};

export function journal(state) {
  const f = state.flags;
  return [
    { done: f.goldDone, started: true, name: 'Big puzzle: Akan Goldweights', hint: 'Kwabena, in the market of Edina.', game: 'gold' },
    { done: f.quiz1Done, started: f.goldDone, name: 'Questions: Elmina Round 1', hint: f.goldDone ? 'Kofi the okyeame, under the great tree.' : 'Locked.', game: 'quiz1' },
    { done: f.loomDone, started: f.quiz1Done, name: 'Big puzzle: The Strip Loom', hint: f.quiz1Done ? 'Ama the weaver, east of the market.' : 'Locked.', game: 'loom' },
    { done: f.finalDone, started: f.loomDone, name: 'Questions: Level 4 Final Lesson', hint: f.loomDone ? 'Nana Esi, south of the market.' : 'Locked.', game: 'final' },
  ];
}
export const RESULTS = [['gold', 'Akan Goldweights'], ['quiz1', 'Elmina Round 1'], ['loom', 'The Strip Loom'], ['final', 'Level 4 Final Lesson']];
export const LEARNED = 'The {{akan|Akan}} Gold Coast traded gold for centuries before Europeans arrived. By 1700 the Dutch {{wic|West India Company}} at Elmina bought captives from African states and merchants, who controlled the trade inland, while the {{gunslave|gun-slave cycle}} helped states like {{asante|Asante}} rise. Captives were forced through the {{middlepassage|Middle Passage}} into {{chattel|chattel slavery}} in the {{triangular|triangular trade}}, mostly to Brazil and the Caribbean. Enslaved Africans showed {{resistance}} in many forms and created the {{diaspora|African diaspora}}.';

export const INVENTIONS = [
  { id: 'weight', name: 'Brass goldweights', ic: '⚖️', pos: [24.6, -1], text: 'Thousands of designs, each a proverb or a symbol. Akan traders could "speak" through the weights they used.' },
  { id: 'cowrie', name: 'Cowrie shells', ic: '🐚', pos: [-20, -1], text: 'Small shells from the Maldives, carried by European ships via India to West Africa, where they were used as money.' },
  { id: 'manilla', name: 'A brass manilla', ic: '➰', pos: [16, 22], text: 'A horseshoe-shaped bracelet of brass or copper, made in Europe and traded as money on the West African coast.' },
  { id: 'gun', name: 'A trade musket', ic: '🔫', pos: [-1, -6], text: 'Europe sent hundreds of thousands of guns a year to West Africa in the 1700s. They fed the wars that produced captives.' },
  { id: 'adinkra', name: 'An adinkra stamp', ic: '🔶', pos: [-12, 24], text: 'A carved calabash stamp for printing Akan adinkra symbols on cloth (the cloth is recorded from the early 1800s). "Sankofa": go back and fetch it. Learn from the past.' },
];
export const HUNT_HINT = 'Adjoa, near the portal path on the south side.';
export const HUNT_DONE = { artifact: ['Objects of the Atlantic trade', 'Weights, shells, a manilla, a gun and a stamp. Things from four continents, and a symbol that says: remember.'], kid: 'adjoa', bubble: 'All five. Adjoa will want to hear about this. Go and tell her.' };
