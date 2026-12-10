// Level 2 · City 5: Venice, Republic of Venice, 1348 CE
// AP World History: Modern, Topic 2.6 Environmental Consequences of Connectivity and Topic 2.7 Comparison of Economic Exchange
// Structure: opening film → 2 big puzzles (the Bridges of Venice, Contain the Pestilence) + 2 game shows, plus the inventions hunt.
import { buildVenice } from './venice-world.js';
import { veniceBridges, containPestilence } from '../puzzles11.js';
import { quizShow } from '../quizshow.js';

export const buildWorld = buildVenice;
export const MUSIC = { intro: 'audio/music/venice-intro.mp3', walk: 'audio/music/venice-walk.mp3' };
export const VOICES = { bertuccio: 190, host: 310, marino: 200, doge: 160, caterina: 360, hans: 230, nikos: 260, giacomo: 210, medico: 240, pietro: 470 };
export const LOWER = ['plague', 'galley', 'ducat', 'quarantine', 'republic'];
export const NEXT = null;
export const START_HINT = 'The <b>!</b> marks your mission. Master Bertuccio, the bridge builder, is by the side canal on the west of town.';
export const GAMES = { bridges: p => veniceBridges(p), plague: p => containPestilence(p), quiz1: () => quizShow(QUIZ1), final: () => quizShow(QUIZ_FINAL) };
export const GAME_NAMES = { bridges: 'The Bridges of Venice', plague: 'Contain the Pestilence', quiz1: 'Time Trivia: Venice Round 1', final: 'Time Trivia: Venice Grand Final' };

export const WARDROBE = [
  { id: 'merchant', name: 'Venetian merchant', note: 'A long gown of fine wool, dyed deep red or black. Rich Venetians showed off with fabric, not jewels: the law limited luxury.', boy: { shirt: 0x8a1a2a, pants: 0x1b1b1b, robe: true, belt: 0xd4a017, hat: 'cap', hatColor: 0x1b1b1b }, girl: { shirt: 0x8a1a2a, pants: 0x5a1a2a, robe: true, belt: 0xd4a017, hat: 'veil', hatColor: 0xf5f0e0 } },
  { id: 'sailor', name: 'Galley oarsman', note: 'Short tunic and hose. Venetian oarsmen were free, paid men, and could carry a little cargo of their own to trade.', boy: { shirt: 0x2e6fb5, pants: 0x6a4a2a, belt: 0x3a2a1a, hat: 'cap', hatColor: 0xa8281c }, girl: { shirt: 0x2e6fb5, pants: 0x6a4a2a, belt: 0x3a2a1a, hat: 'headwrap', hatColor: 0xa8281c } },
  { id: 'arsenal', name: 'Arsenal worker', note: 'A leather apron over a work tunic. The arsenalotti could build a galley faster than anyone in Europe.', boy: { shirt: 0x6a4a2a, pants: 0x3a2a1a, belt: 0x8a5a2a, hat: 'none' }, girl: { shirt: 0x6a4a2a, pants: 0x3a2a1a, robe: true, belt: 0x8a5a2a, hat: 'headwrap', hatColor: 0x6a4a2a } },
];

export const LEVEL = {
  id: 'L2-venice',
  title: 'Level 2 · Networks of Exchange',
  place: 'Venice, Republic of Venice · 1348 CE',
  currency: { name: 'ducats', label: 'Gold ducats', glyph: '◈', note: 'The gold coin trusted from England to Egypt', rate: 1 },
  start: { x: 0, z: 19 },
  artifactsTotal: 5,
  cityName: 'Venice',
};

export const GLOSSARY = {
  'plague': { term: 'Bubonic plague (the Black Death)', def: 'A disease caused by bacteria carried by fleas on rats. Between 1346 and 1353 it killed perhaps a third or more of the people of Europe, the Middle East and North Africa.', vi: 'bệnh dịch hạch (Cái Chết Đen)' },
  'galley': { term: 'Galley', def: 'A long ship moved by oars and sails. Venice\'s merchant galleys sailed in protected convoys to carry the most valuable goods.', vi: 'thuyền galê' },
  'ducat': { term: 'Ducat', def: 'Venice\'s gold coin, first made in 1284. Its weight and purity stayed the same for 500 years, so merchants everywhere trusted it.', vi: 'đồng ducat' },
  'quarantine': { term: 'Quarantine', def: 'Keeping people or ships apart for a time to stop a disease from spreading. The word comes from the Venetian "quaranta giorni", forty days.', vi: 'cách ly (kiểm dịch)' },
  'republic': { term: 'Republic', def: 'A state without a king, ruled by elected officials. Venice was a merchant republic led by an elected doge and councils of noble families.', vi: 'nền cộng hòa' },
  'doge': { term: 'Doge', def: 'The elected ruler of Venice, chosen for life by the noble families. His power was limited by councils.', vi: 'Tổng trấn (Doge)' },
  'caffa': { term: 'Caffa', def: 'A Genoese trading colony on the Black Sea, in Crimea. The plague is thought to have reached Europe on ships leaving Caffa in 1347.', vi: 'Caffa' },
  'bills': { term: 'Bills of exchange', def: 'A paper promise to pay money in another city. Merchants could trade without carrying heavy, easily stolen coins.', vi: 'hối phiếu' },
  'banking': { term: 'Banking', def: 'Italian merchant families like the Bardi and Peruzzi of Florence lent money across Europe, kept accounts and changed currencies.', vi: 'ngân hàng' },
  'environment': { term: 'Environmental consequences', def: 'Effects of trade on nature and health: the spread of crops, animals and diseases along trade routes.', vi: 'hệ quả môi trường' },
  'hanseatic': { term: 'Hanseatic League', def: 'A league of north German trading cities, like Lübeck and Hamburg, that controlled trade in the Baltic and North Sea.', vi: 'Liên minh Hanse' },
};

export const CAST = {
  bertuccio: { name: 'Master Bertuccio', title: 'Bridge builder', look: { shirt: 0x6a4a2a, pants: 0x3a2a1a, hat: 'cap', hatColor: 0xa8281c, face: 'beard', belt: 0x8a5a2a }, pos: [-7, 10.6], face: Math.PI / 2, marker: '!' },
  host: { name: 'Zanetto the Crier', title: 'Town crier of the Rialto, and game show host', look: { shirt: 0xd4a017, pants: 0xa8281c, hat: 'cap', hatColor: 0x2e6fb5, face: 'grin', belt: 0xa8281c }, pos: [0, -6.4], face: Math.PI, marker: null },
  marino: { name: 'Ser Marino', title: 'One of the three health officers of 1348', look: { shirt: 0x1b1b1b, pants: 0x1b1b1b, robe: true, hat: 'cap', hatColor: 0x1b1b1b, face: 'stern', belt: 0xa8281c }, pos: [6, 16], face: Math.PI / 2, marker: null },
  doge: { name: 'Doge Andrea Dandolo', title: 'Doge of Venice', look: { shirt: 0xd4a017, pants: 0xa8281c, robe: true, hat: 'crown', hatColor: 0xd4a017, face: 'beard', belt: 0xf5f0e0 }, pos: [16.6, 13], face: -Math.PI / 2, marker: null },
  caterina: { name: 'Caterina', title: 'Merchant widow who runs her husband\'s business', look: { shirt: 0x2f5a3a, pants: 0x1a3a2a, robe: true, hat: 'veil', hatColor: 0xf5f0e0, face: 'smile', belt: 0xd4a017 }, pos: [-4, -4.8], face: Math.PI, marker: null },
  hans: { name: 'Hans', title: 'German merchant from Lübeck', look: { shirt: 0x5a6a7a, pants: 0x3a3a44, hat: 'cap', hatColor: 0x3a3a44, face: 'beard', belt: 0x3a2a1a }, pos: [-14, -5], face: Math.PI, marker: null },
  nikos: { name: 'Nikos', title: 'Greek sailor back from the Black Sea', look: { shirt: 0x2e6fb5, pants: 0x6a4a2a, hat: 'headwrap', hatColor: 0xa8281c, face: 'worried', belt: 0x3a2a1a }, pos: [-20.4, 2], face: Math.PI / 2, marker: null },
  giacomo: { name: 'Giacomo', title: 'Shipwright of the Arsenal', look: { shirt: 0x6a4a2a, pants: 0x3a2a1a, hat: 'none', face: 'grin', belt: 0x8a5a2a }, pos: [17, -10.6], face: Math.PI, marker: null },
  medico: { name: 'Maestro Francesco', title: 'Physician trained at Padua', look: { shirt: 0x5a3a7a, pants: 0x2a1a3a, robe: true, hat: 'scholar', hatColor: 0x1b1b1b, face: 'worried', belt: 0xd4a017 }, pos: [-12, 4], face: Math.PI / 2, marker: null },
  pietro: { name: 'Little Pietro', title: 'Curious kid', look: { shirt: 0xa8281c, pants: 0x3a2a1a, hat: 'cap', hatColor: 0x2e6fb5, face: 'grin' }, pos: [1.8, 16], face: 0, marker: '?' },
};

export const OBJECTIVE_START = 'Find Master Bertuccio the bridge builder by the side canal (west).';

export const CINEMATIC = [
  { type: 'image', audio: 'audio/l2e/cine1.mp3', dur: 9.1, text: 'Venice, 1348. A city built on more than a hundred islands in a lagoon, and the richest trading port in Europe.',
    imgs: [{ file: '(Venice) View of Venice by Jacopo de\' Barbari - Museo Correr.jpg', kb: 'panRight', credit: 'View of Venice by Jacopo de\' Barbari, 1500. Museo Correr. Public domain.' }] },
  { type: 'image', audio: 'audio/l2e/cine2.mp3', dur: 12.0, text: 'Venetian galleys sail to Alexandria for spices, to Constantinople for silk, and to the Black Sea for grain, furs and enslaved people.',
    imgs: [{ file: 'Mosaico traslazione San Marco Venezia.JPG', kb: 'zoomIn', credit: 'Mosaic in St Mark\'s Basilica, 1200s. Photo: Wolfgang Moroder. Public domain.' }] },
  { type: 'image', audio: 'audio/l2e/cine3.mp3', dur: 10.9, text: 'Its gold ducat is trusted from London to Cairo. Italian merchants invent new tools: banks, bills of exchange, and double-entry bookkeeping.',
    imgs: [{ file: 'Medieval Venetian ducat (FindID 805820).jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'A Venetian gold ducat. National Museums Liverpool, Portable Antiquities Scheme, CC BY-SA 2.0.' }] },
  { type: 'image', audio: 'audio/l2e/cine4.mp3', dur: 10.1, text: 'But the same routes that carry silk and spices carry something else. In 1347, ships from the Black Sea brought the plague.',
    imgs: [{ file: '1346-1353 spread of the Black Death in Europe map.svg', kb: 'zoomIn', contain: true, bg: '#f4f1e6', credit: 'The spread of the Black Death, 1346 to 1353. Map: Flappiefh, CC BY-SA 4.0.' }] },
  { type: 'image', audio: 'audio/l2e/cine5.mp3', dur: 9.1, text: 'It is called the Black Death. In Venice, people are dying by the hundreds every day. Perhaps half the city will not survive.',
    imgs: [{ file: 'Burying Plague Victims of Tournai.jpg', kb: 'zoomIn', contain: true, bg: '#e9dfc4', credit: 'Citizens of Tournai burying plague victims, about 1353. Public domain.' }] },
  { type: 'image', audio: 'audio/l2e/cine6.mp3', dur: 8.9, text: 'This is a city in crisis. But it is also a city that will fight back, and invent new ways to protect public health.',
    imgs: [{ file: 'San Marco cathedral in Venice.JPG', kb: 'panDown', credit: 'St Mark\'s Basilica, Venice. Photo: Petar Milošević, CC BY-SA 4.0.' }] },
  { type: 'game', audio: 'audio/l2e/cine7.mp3', dur: 3.5, text: 'Step carefully. Welcome to Venice.',
    from: [-30, 22, 30], to: [0, 9, 30], look: [0, 1, 19], lookTo: [0, 1, 19] },
];

export const INTRO = [
  { title: 'Welcome to Venice', body: 'Tap <span class="term" data-k="plague">underlined words</span> for definitions and the Vietnamese.<br><br>The money here is the <b>gold ducat</b>, the most trusted coin in Europe.', astro: 'Venice in 1348. I am going to be serious for a moment. Millions of real people died in this pandemic. This city is beautiful, and rich, and right now it is suffering. We will learn how trade spread the disease, and how people tried to stop it.' },
];

export function quests(api) {
  const { say, astro, flag, artifact, objective, marker, portal, play } = api;
  return {
    async bertuccio() {
      if (flag('bridgesDone')) { await say('bertuccio', 'Every island is linked. Now go to the Rialto: Zanetto the Crier is shouting for players. He shouts for everything.'); return; }
      if (api.progressOf('bridges')) await say('bertuccio', 'Back again? Good. The bridges will not build themselves.');
      else {
        await say('bertuccio', 'You there! Half my workmen are sick, and the other half are hiding at home. The city must stay connected, or food cannot reach the people. Can you plan the bridges?');
        await astro('Same puzzle as the Inca roads in Cusco, but with bridges between islands. The number on each island is how many bridges touch it. You can leave and come back.');
      }
      const r = await play('bridges');
      if (r.exited) { await say('bertuccio', 'Rest, but do not stay away too long.'); return; }
      flag('bridgesDone', true); marker('bertuccio', null);
      artifact('Builder\'s plumb line', 'A plumb line and level. Venice stands on millions of wooden piles driven into the mud of the lagoon.');
      await say('bertuccio', 'Bravo! Now go north to the Rialto, across the big wooden bridge. Zanetto the Crier is hosting his game in the market.');
      objective('Cross the Grand Canal on the Rialto bridge and find Zanetto the Crier in the market.');
      marker('host', '!');
    },
    async host() {
      if (flag('bridgesDone') && !flag('quiz1Done')) {
        await say('host', 'Hear ye, hear ye! Merchants, sailors, Germans, Greeks and gondoliers! Stand well apart from each other, by order of the health officers, and welcome to Astro\'s Time Trivia!');
        const r = await play('quiz1');
        if (r.exited) { await say('host', 'Gone already? Keep your distance, then!'); return; }
        flag('quiz1Done', true); marker('host', null);
        artifact('Merchant\'s ledger', 'An account book in double-entry style: every sale written twice, as credit and debit. Italian merchants spread this method across Europe.');
        await say('host', 'Well played! Now, the health officer Ser Marino needs a sharp mind. He is south of here, in front of the basilica. Please hurry. People are dying.');
        objective('Cross back over the Rialto and find Ser Marino, the health officer, by St Mark\'s.');
        marker('marino', '!');
        return;
      }
      await say('host', 'By order of the Great Council: all dead to be carried to the islands! All taverns to close! All gatherings forbidden! Except mine, apparently.');
    },
    async marino() {
      if (flag('plagueDone')) { await say('marino', 'We have done what we can. Go to the Doge\'s Palace: His Serenity wishes to thank you.'); return; }
      if (!flag('quiz1Done')) { await say('marino', 'Stay back! I am Marino, one of the three wise men the Council has named to fight this pestilence. Come back when you are called.'); return; }
      if (api.progressOf('plague')) await say('marino', 'You came back. Good. The sickness has not rested, so neither can we.');
      else {
        await say('marino', 'Zanetto sent you? Then listen. The sickness moves from house to house. If we close a house in time, its neighbors may live. If we are too slow, the whole district falls.');
        await astro('This is serious history. In 1348 Venice named three officials to fight the plague: they controlled ships, buried the dead on outlying islands, and closed public places.');
        await astro('Each day, you may quarantine one household beside the sick. Then the sickness spreads to every unprotected neighbor. Save as many as you can. You can leave and come back.');
      }
      const r = await play('plague');
      if (r.exited) { await say('marino', 'Go, rest. But wash your hands with vinegar first. That is what the doctors say.'); return; }
      flag('plagueDone', true); marker('marino', null);
      artifact('Health officer\'s pass', 'A pass allowing an official through closed districts. Later, Italian cities issued health passes to travelers who were free of plague.');
      await say('marino', 'You saved many lives. Not all. Never all. His Serenity the Doge wants to see you at his palace, by the water.');
      await astro('In 1377, the Venetian colony of Ragusa (Dubrovnik) made ships wait 30 days before landing, later 40: the first quarantine. In 1423 Venice built the first permanent plague hospital on an island, the lazaretto. Lessons we still use today.');
      objective('Go to the Doge\'s Palace (east of the piazza) and speak to Doge Andrea Dandolo.');
      marker('doge', '!');
    },
    async doge() {
      if (flag('finalDone')) { await say('doge', 'Venice will survive. She always does. Go well, traveler.'); return; }
      if (!flag('plagueDone')) { await say('doge', 'His Serenity is in council. The city is in mourning.'); return; }
      if (!flag('dogeTalked')) {
        flag('dogeTalked', true);
        await say('doge', 'I am Andrea Dandolo, Doge of Venice. I have read every chronicle of this city, and none describes a disaster like this one. Yet the galleys must sail, or Venice will starve.');
        await astro('Venice was a {{republic}}. The {{doge}} was elected by noble merchant families and could not rule alone. Trade was the whole purpose of the state.');
        await say('doge', 'After this plague, there will be fewer workers in all of Europe. Those who survive will demand higher wages. The old order may not hold.');
        await astro('He was right. After the Black Death, labor shortages raised wages and weakened serfdom in western Europe. Some peasants revolted, like the English in 1381.');
        await say('doge', 'Now, my scribes tell me you know much about the trade of the world. Let us see.');
      }
      const r = await play('final');
      if (r.exited) { await say('doge', 'The Council will wait.'); return; }
      flag('finalDone', true); marker('doge', null);
      artifact('The doge\'s ducat', 'A gold ducat with the doge kneeling before St Mark. Venice kept it pure for five centuries.');
      await astro('That completes Level 2: the Silk Roads, the Mongols, the Indian Ocean, the Sahara, and the Mediterranean. Networks spread goods, people, ideas and diseases. The portal is south, past the little canal square.');
      objective('Walk south to the time portal.');
      portal();
    },
    async caterina() {
      await say('caterina', 'My husband died last month, God rest him. Now I run the business: two shares in a galley, a warehouse of pepper, and debts in three cities. I can read the accounts as well as any man.');
      await astro('Merchant widows often ran family businesses in Venice. The plague also forced many women into new roles because so many men had died.');
    },
    async hans() {
      await say('hans', 'I am Hans, from Lübeck. We Germans must stay and trade at our fondaco, our warehouse there. The Venetians watch everything we buy and sell, and tax it.');
      await astro('Northern Europe had its own network, the {{hanseatic|Hanseatic League}}, trading fish, furs, timber and grain. Venice linked it to the Mediterranean and the East.');
    },
    async nikos() {
      await say('nikos', 'I sailed from Caffa on the Black Sea. The Mongols besieged it, and their army was dying of sickness. People said they threw bodies over the walls. Then our ships carried it everywhere.');
      await astro('That story comes from an Italian writer, Gabriele de\' Mussi, who was not there; historians argue about it. But the route is clear: from Central Asia through the Mongol trade networks to {{caffa|Caffa}}, then by ship to the Mediterranean.');
    },
    async giacomo() {
      await say('giacomo', 'Welcome to the Arsenal! Thousands of us build galleys here, piece by piece, like a production line. In wartime we can finish a ship in a day!');
      await astro('The Venetian Arsenal was one of the largest industrial sites in the world before the Industrial Revolution. The state owned the merchant galleys and rented them to merchants.');
    },
    async medico() {
      await say('medico', 'I studied medicine at Padua. Some say the pestilence comes from bad air, some from the stars, some from God\'s anger. Our remedies do little. I am afraid.');
      await astro('No one knew about bacteria until the 1890s. Some people blamed outsiders: in parts of Europe, Jewish communities were falsely accused of causing the plague and murdered. A reminder that fear can turn into persecution.');
    },
    async pietro() {
      if (flag('huntDone')) { await say('pietro', 'You found them ALL! I am going to be a merchant, with a galley of my own, and a big ledger.'); return; }
      if (flag('huntStarted')) { await say('pietro', `You have found ${api.inventionsFound()} of 5! Use the radar. More bars means closer!`); return; }
      marker('pietro', null);
      await say('pietro', 'Psst! Mamma says I must stay inside, but I am bored. Five clever inventions are hidden around the city. Will you find them for me and tell me?');
      await astro('Radar on. Five inventions, and you get to keep your distance from everyone. Let us go.');
      flag('huntStarted', true);
      api.startHunt();
    },
  };
}

export const QUIZ1 = {
  title: 'Venice Round 1 · Merchants of the Mediterranean',
  subtitle: 'Live from the Rialto, Venice, 1348',
  time: 25,
  friend: { name: 'Bertuccio' },
  questions: [
    { q: 'Venice was a republic. What does that mean?', options: [{ t: 'It had no king; it was ruled by elected officials and councils', ok: true }, { t: 'It was ruled by the pope, who chose its leaders from Rome' }, { t: 'It was part of the Mongol Empire' }, { t: 'It had no government, and each family made its own laws' }], why: 'A {{republic}} led by an elected {{doge}}.' },
    { q: 'Where did Venetian galleys go to buy spices from India?', options: [{ t: 'Alexandria and other ports of Mamluk Egypt and Syria', ok: true }, { t: 'London and the other ports of England' }, { t: 'Calicut directly, around Africa' }, { t: 'Calicut directly, sailing around Africa' }], why: 'Spices came via the Red Sea to Egypt. You were in Cairo!' },
    { q: 'Why was the Venetian ducat so widely trusted?', options: [{ t: 'Its gold content stayed the same for centuries', ok: true }, { t: 'The pope guaranteed its value in every Christian country' }, { t: 'The pope guaranteed its value across Europe' }, { t: 'It was the only coin in Europe' }], why: 'A stable {{ducat}} made trade easier.' },
    { q: 'What was a bill of exchange?', options: [{ t: 'A paper promise to pay money in another city', ok: true }, { t: 'A tax paid by merchants each time they crossed a bridge' }, { t: 'A flag flown by a ship to show which city it came from' }, { t: 'A law about bread prices' }], why: '{{bills|Bills of exchange}} meant merchants did not have to carry coins.' },
    { q: 'Which northern European trade network linked cities like Lübeck and Hamburg?', options: [{ t: 'The Hanseatic League', ok: true }, { t: 'The Venetian Arsenal' }, { t: 'The tribute system' }, { t: 'The Silk Road caravans' }], why: 'The {{hanseatic|Hanseatic League}} controlled Baltic trade.' },
    { q: 'How did the Black Death reach Europe?', options: [{ t: 'Along trade routes, on ships from the Black Sea', ok: true }, { t: 'From the Americas, on the first ships to cross the Atlantic' }, { t: 'It began in Venice and spread along the canals' }, { t: 'Through the air from the stars' }], why: 'The {{plague}} followed trade from Central Asia to {{caffa|Caffa}} to the Mediterranean.' },
    { q: 'What causes bubonic plague?', options: [{ t: 'Bacteria carried by fleas on rats, and spread between people', ok: true }, { t: 'Bad air rising from swamps, rubbish and the bodies of the dead' }, { t: 'The position of the planets' }, { t: 'Bad air rising from swamps and canals' }], why: 'People in 1348 did not know this. The bacteria were identified in 1894.' },
    { q: 'Which Italian business tool helped merchants keep accurate accounts?', options: [{ t: 'Double-entry bookkeeping', ok: true }, { t: 'The mariner\'s astrolabe' }, { t: 'The movable-type printing press' }, { t: 'The printing press' }], why: 'Every transaction recorded twice, as debit and credit.' },
  ],
};

export const QUIZ_FINAL = {
  title: 'Venice Grand Final · Level 2 Review',
  subtitle: 'Live from the Doge\'s Palace',
  time: 30,
  friend: { name: 'Caterina' },
  questions: [
    { q: 'About how much of Europe\'s population died in the Black Death (1346 to 1353)?', options: [{ t: 'About one third or more', ok: true }, { t: 'About one in a hundred' }, { t: 'Almost nobody' }, { t: 'Everyone except the nobles' }], why: 'Estimates range from 30 to 50 percent. The Middle East and North Africa suffered too.' },
    { q: 'Which is an environmental consequence of connectivity in 1200 to 1450?', options: [{ t: 'The spread of disease and of crops like Champa rice and citrus along trade routes', ok: true }, { t: 'The spread of potatoes to Europe' }, { t: 'Global warming from factories' }, { t: 'The end of farming in Europe and China' }], why: '{{environment|Environmental consequences}}: diseases and crops moved with traders.' },
    { q: 'How did the Black Death change European society?', options: [{ t: 'Labor shortages raised wages and weakened serfdom', ok: true }, { t: 'It made serfdom stronger everywhere' }, { t: 'It ended all trade forever' }, { t: 'It had almost no effects, since the population recovered within a few years' }], why: 'Survivors could demand more. In the east, though, lords tightened control.' },
    { q: 'What does quarantine mean?', options: [{ t: 'Isolating people or ships to stop a disease spreading', ok: true }, { t: 'A tax on spices arriving from the ports of Egypt and Syria' }, { t: 'A tax on ships entering the lagoon' }, { t: 'The council that elected the doge' }], why: '{{quarantine|Quarantine}}, from "forty days".' },
    { q: 'Which network was controlled mostly by ONE empire around 1250 to 1350?', options: [{ t: 'The Silk Roads, under the Mongols', ok: true }, { t: 'The Indian Ocean, under the Ming dynasty' }, { t: 'The Mediterranean, under the city of Venice' }, { t: 'The Hanseatic League' }], why: 'Comparison: the Mongols protected the land routes; sea networks were shared.' },
    { q: 'Which BEST compares the Indian Ocean and trans-Saharan networks?', options: [{ t: 'Both spread Islam and relied on technologies (ships and camel saddles) adapted to their environments', ok: true }, { t: 'Both were controlled by Venice' }, { t: 'Both carried mainly silk' }, { t: 'Neither had any effect on religion' }], why: 'Similar results, different environments and technologies.' },
    { q: 'Which travelers can we use as sources on these networks?', options: [{ t: 'Ibn Battuta, Marco Polo, and Margery Kempe', ok: true }, { t: 'Christopher Columbus and Vasco da Gama' }, { t: 'Columbus, Magellan and Vasco da Gama' }, { t: 'Christopher Columbus, Hernán Cortés and Vasco da Gama' }], why: 'Ibn Battuta crossed the Islamic world; Marco Polo went to Yuan China; Margery Kempe was an English pilgrim.' },
    { q: 'What made long-distance trade grow between 1200 and 1450?', options: [{ t: 'New commercial practices (credit, banking), new technology, and states that protected trade', ok: true }, { t: 'The discovery of the Americas' }, { t: 'Steamships and railways' }, { t: 'The collapse of all empires' }], why: 'Topic 2.1 in one sentence. Credit and {{banking}} made trade easier.' },
    { source: { h: 'Source: Giovanni Boccaccio, an Italian writer, describing the plague in Florence in 1348 (paraphrased)', text: '"So many bodies were brought to the churches every day that there was not enough holy ground to bury them... huge trenches were dug, and the bodies were laid in them by the hundreds, stacked like cargo in a ship."' }, q: 'The source is most useful as evidence of...', options: [{ t: 'The scale of death in Italian cities during the plague', ok: true }, { t: 'Venetian banking methods such as bills of exchange' }, { t: 'The causes of the plague' }, { t: 'Trade between Italian cities and the Mongol Empire' }], why: 'Sourcing: an eyewitness account of mass death.' },
    { source: { h: 'Same source', text: '"...stacked like cargo in a ship."' }, q: 'Why might Boccaccio compare the dead to cargo in a ship?', options: [{ t: 'He wrote for readers in a trading city who knew ships and cargo well', ok: true }, { t: 'The plague only killed sailors' }, { t: 'The dead were really sent away by ship from Florence' }, { t: 'He was a ship captain who had carried plague victims himself' }], why: 'Audience and context: a merchant society\'s image for a horror.' },
  ],
};

export function journal(state) {
  const f = state.flags;
  return [
    { done: f.bridgesDone, started: true, name: 'Big puzzle: The Bridges of Venice', hint: 'Master Bertuccio, by the side canal (west).', game: 'bridges' },
    { done: f.quiz1Done, started: f.bridgesDone, name: 'Game show: Venice Round 1', hint: f.bridgesDone ? 'Zanetto the Crier, in the Rialto market.' : 'Locked.', game: 'quiz1' },
    { done: f.plagueDone, started: f.quiz1Done, name: 'Big puzzle: Contain the Pestilence', hint: f.quiz1Done ? 'Ser Marino, by St Mark\'s Basilica.' : 'Locked.', game: 'plague' },
    { done: f.finalDone, started: f.plagueDone, name: 'Game show: Venice Grand Final', hint: f.plagueDone ? 'Doge Andrea Dandolo, at his palace.' : 'Locked.', game: 'final' },
  ];
}
export const RESULTS = [['bridges', 'The Bridges of Venice'], ['quiz1', 'Time Trivia Round 1'], ['plague', 'Contain the Pestilence'], ['final', 'Grand Final']];
export const LEARNED = 'Venice was a merchant {{republic}} whose {{galley|galleys}} linked Europe with Egypt, Constantinople and the Black Sea. Trusted coins like the {{ducat}}, {{bills|bills of exchange}} and {{banking}} made trade easier. But trade networks also had {{environment|environmental consequences}}: the {{plague|Black Death}} spread from Central Asia along Mongol-era routes to {{caffa|Caffa}} and on to Europe by ship, killing a third or more of the population. Cities responded with health officers and, later, {{quarantine}}. Labor shortages afterwards raised wages and weakened serfdom.';

export const INVENTIONS = [
  { id: 'ledger', name: 'Double-entry bookkeeping', ic: '📒', pos: [-20, -13], text: 'Every transaction is written twice, as a debit and a credit, so errors show up. Italian merchants used it by the 1300s; Luca Pacioli described it in print in 1494.' },
  { id: 'glasses', name: 'Eyeglasses', ic: '👓', pos: [24.4, 6.5], text: 'Invented in Italy around 1290. Glassmakers on the island of Murano made Venice famous for glass. Reading glasses let scholars and merchants work for decades longer.' },
  { id: 'bill', name: 'The bill of exchange', ic: '🧾', pos: [-19.6, 25], text: 'Pay in Venice, collect in Bruges. Merchants moved money across Europe on paper, and bankers earned fees on the exchange rate.' },
  { id: 'portolan', name: 'Portolan charts', ic: '🗺️', pos: [24.6, 18], text: 'Sea charts drawn from sailors\' compass bearings, with lines radiating from compass roses. Remarkably accurate for the Mediterranean coasts.' },
  { id: 'arsenal', name: 'Production line', ic: '🏭', pos: [24.4, -24.4], text: 'At the Arsenal, galleys were built from standard parts and moved past stores of oars, ropes and weapons. A ship could be fitted out in hours.' },
];
export const HUNT_HINT = 'Little Pietro, near the south end of the main street.';
export const HUNT_DONE = { artifact: ['Inventions of the merchants', 'A ledger, eyeglasses, a bill of exchange, a sea chart and a production line. Tools that built European trade.'], kid: 'pietro', bubble: 'All five! Little Pietro will want to hear about this. Go and tell him.' };
