// Level 9 · City 3: Silicon Valley, August 1995, the month the web went mainstream
// AP World History: Modern, Topic 9.1 Advances in Technology and Exchange and Topic 9.6 Globalized Culture, with 9.7
// Resistance to Globalization (the internet, computers and fiber optics, global culture and migration, the digital divide).
// Structure: opening film → 2 big puzzles (Fiber Optics, The Password) + 2 game shows, plus the hunt.
import { buildSiliconValley } from './siliconvalley-world.js';
import { fiberOptics, thePassword } from '../puzzles44.js';
import { quizShow } from '../quizshow.js';

export const buildWorld = buildSiliconValley;
export const MUSIC = { intro: 'audio/music/siliconvalley-intro.mp3', walk: 'audio/music/siliconvalley-walk.mp3' };
export const VOICES = { priya: 460, rosa: 400, linh: 480, chen: 250, maria: 420, nakamura: 190, tyler: 560 };
export const LOWER = ['internet', 'www', 'globalculture', 'digitaldivide'];
export const NEXT = null;
export const START_HINT = 'The <b>!</b> marks your mission. Priya is outside the network operations center on the west side.';
export const GAMES = { fiber: p => fiberOptics(p), pass: p => thePassword(p), quiz1: () => quizShow(QUIZ1), final: () => quizShow(QUIZ_FINAL) };
export const GAME_NAMES = { fiber: 'Fiber Optics', pass: 'The Password', quiz1: 'Time Trivia: Silicon Valley Round 1', final: 'Silicon Valley Grand Final' };

export const WARDROBE = [
  { id: 'startup', name: 'Start-up casual', note: 'A conference T-shirt, jeans and sneakers: the 1990s tech uniform, worn even by millionaires.', boy: { shirt: 0x3a3a44, pants: 0x3a5a8a, belt: 0x6a4a2a, hat: 'none' }, girl: { shirt: 0x3a3a44, pants: 0x3a5a8a, belt: 0x6a4a2a, hat: 'none', hair: 'ponytail' } },
  { id: 'grunge', name: 'Flannel and a cap', note: 'An oversized flannel shirt and a baseball cap, the grunge look that spread from Seattle to the world.', boy: { shirt: 0xa83a2a, pants: 0x4a5a7a, belt: 0x2a2a2a, hat: 'cap', hatColor: 0x1b2a4a }, girl: { shirt: 0xa83a2a, pants: 0x4a5a7a, belt: 0x2a2a2a, hat: 'cap', hatColor: 0x1b2a4a, hair: 'long' } },
  { id: 'bunny', name: 'Cleanroom "bunny suit"', note: 'The white full-body suit worn in chip factories, where a single speck of dust can ruin a microchip.', boy: { shirt: 0xf4f4f4, pants: 0xf4f4f4, belt: 0xd8d8e0, hat: 'hood', hatColor: 0xf4f4f4 }, girl: { shirt: 0xf4f4f4, pants: 0xf4f4f4, belt: 0xd8d8e0, hat: 'hood', hatColor: 0xf4f4f4 } },
];

export const LEVEL = {
  id: 'L9-siliconvalley',
  title: 'Level 9 · Globalization',
  place: 'Silicon Valley, California · August 1995',
  currency: { name: 'dollars', label: 'US dollars', glyph: '$', note: 'The US dollar, the world\'s main currency for trade and savings since 1945.', rate: 10 },
  start: { x: 0, z: 19 },
  artifactsTotal: 5,
  cityName: 'Silicon Valley',
};

export const GLOSSARY = {
  'internet': { term: 'Internet', def: 'The worldwide network of computer networks. It grew from ARPANET, a US military research network of 1969, and opened to the public in the early 1990s.', vi: 'Internet (mạng toàn cầu)' },
  'www': { term: 'World Wide Web', def: 'A system of linked pages that anyone can read with a browser, invented by Tim Berners-Lee at CERN in Geneva in 1989 to 1991, and given away free.', vi: 'World Wide Web (mạng toàn cầu)' },
  'microchip': { term: 'Microchip', def: 'A tiny piece of silicon holding thousands or millions of electronic switches. Chips made computers small and cheap; "Silicon Valley" is named after them.', vi: 'vi mạch' },
  'globalculture': { term: 'Globalized culture', def: 'Music, films, food, sports and fashion spreading worldwide through trade, migration and media, and mixing with local cultures.', vi: 'văn hóa toàn cầu hóa' },
  'digitaldivide': { term: 'Digital divide', def: 'The gap between people and countries with access to computers and the internet and those without.', vi: 'khoảng cách số' },
  'braindrain': { term: 'Brain drain', def: 'When educated people, like engineers and doctors, leave poorer countries to work in richer ones.', vi: 'chảy máu chất xám' },
  'fiberoptic': { term: 'Fiber optics', def: 'Glass threads that carry information as pulses of light, used for the internet cables that cross the oceans.', vi: 'cáp quang' },
  'antiglobal': { term: 'Anti-globalization movement', def: 'Protests from the 1990s against free trade deals, global corporations and institutions like the WTO, for harming workers, the poor and the environment.', vi: 'phong trào chống toàn cầu hóa' },
};

export const CAST = {
  priya: { name: 'Priya', title: 'Network engineer from Bangalore', look: { shirt: 0x3a3a44, pants: 0x3a5a8a, hat: 'none', face: 'smile', belt: 0x6a4a2a, hair: 'long', skin: 0xb8865a }, pos: [-14, -4], face: Math.PI / 2, marker: '!' },
  rosa: { name: 'Rosa', title: 'Taqueria owner, and game show host', look: { shirt: 0xe8a020, pants: 0x2a2a3a, hat: 'none', face: 'grin', belt: 0xc8281c, hair: 'bun', skin: 0xc89a70 }, pos: [-8.6, 10], face: Math.PI / 2, marker: null },
  linh: { name: 'Linh', title: 'Systems administrator', look: { shirt: 0x2f8a4a, pants: 0x2a2a3a, hat: 'none', face: 'smile', belt: 0x1b1b1b, hair: 'short', skin: 0xe0b890 }, pos: [14.6, 9], face: -Math.PI / 2, marker: null },
  chen: { name: 'Professor Chen', title: 'Computer science, at the university', look: { shirt: 0x6a5a4a, pants: 0x3a3a3a, hat: 'none', face: 'beard', belt: 0x1b1b1b, hairColor: 0x8a8a8a, skin: 0xe0b890 }, pos: [0, -17.6], face: 0, marker: null },
  maria: { name: 'María', title: 'Chip fab worker', look: { shirt: 0xf4f4f4, pants: 0xf4f4f4, hat: 'hood', hatColor: 0xf4f4f4, face: 'smile', belt: 0xd8d8e0, skin: 0xc89a70 }, pos: [7.4, -17.6], face: 0, marker: null },
  nakamura: { name: 'Mr. Nakamura', title: 'Apricot grower', look: { shirt: 0x8a7a5a, pants: 0x4a4a3a, hat: 'cap', hatColor: 0x6a6a4a, face: 'worried', belt: 0x3a2a1a, hairColor: 0xc8c8c8, skin: 0xe0b890 }, pos: [-14, 17.6], face: Math.PI, marker: null },
  tyler: { name: 'Tyler', title: 'Kid with a skateboard', look: { shirt: 0xc8281c, pants: 0x3a5a8a, hat: 'cap', hatColor: 0x1b1b1b, face: 'grin', skin: 0xf0c8a0, hairColor: 0x8a5a2a }, pos: [-2.2, 17.4], face: 0, marker: '?' },
};

export const OBJECTIVE_START = 'Find Priya outside the network operations center (west).';

export const CINEMATIC = [
  { type: 'image', audio: 'audio/l9c/cine1.mp3', dur: 13.4, text: 'In 1969, during the Cold War, the US military funded ARPANET, a network linking a handful of university computers. By 1977, it looked like this.',
    imgs: [{ file: 'Arpanet logical map, march 1977.png', kb: 'zoomIn', contain: true, bg: '#f4f4f0', credit: 'ARPANET logical map, March 1977. Public domain.' }] },
  { type: 'image', audio: 'audio/l9c/cine2.mp3', dur: 10.1, text: 'In Geneva, in 1989, Tim Berners-Lee invented the World Wide Web on this computer, and gave it to the world for free.',
    imgs: [{ file: 'First Web Server.jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'The NeXT computer used as the first web server, CERN. Photo: Coolcaesar, CC BY-SA 3.0.' }] },
  { type: 'image', audio: 'audio/l9c/cine3.mp3', dur: 10.5, text: 'By 1995, a valley of orchards in California had become the center of the computer industry. And the whole world was about to go online.',
    imgs: [{ file: 'Aerial view of Silicon Valley.jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'Silicon Valley from the air. Photo: Patrick Nouhailler, CC BY-SA 2.0.' }] },
  { type: 'game', audio: 'audio/l9c/cine4.mp3', dur: 4.6, text: 'Welcome to Silicon Valley, August 1995.',
    from: [0, 26, 44], to: [0, 9, 30], look: [0, 1, 19], lookTo: [0, 1, 19] },
];

export const INTRO = [
  { title: 'Welcome to Silicon Valley', body: 'Tap <span class="term" data-k="internet">underlined words</span> for definitions and the Vietnamese.<br><br>The money here is the US <b>dollar</b>.', astro: 'Fun fact: right now, fewer than one person in a hundred on Earth has ever used the internet. By the time your teacher was in school, it was everywhere. Today, you probably have it in your pocket.' },
];

export function quests(api) {
  const { say, astro, flag, artifact, objective, marker, portal, play } = api;
  return {
    async priya() {
      if (flag('fiberDone')) { await say('priya', 'We are online! Rosa at the taqueria says lunch is on her if you can beat her quiz.'); return; }
      if (api.progressOf('fiber')) await say('priya', 'Back to the patch panel? Good.');
      else {
        await say('priya', 'Hi! Priya. I studied engineering in Bangalore, and came here last year on a work visa. Half my team is from India, China or Taiwan. Today we are connecting this building to the new fiber line, and the patch panel is a mess. Help me route the light?');
        await astro('{{fiberoptic|Fiber optics}}: the internet travels as light. And look who builds it: engineers from all over the world. Some countries called it {{braindrain|brain drain}}. This is the mirror puzzle from Angkor, eight hundred years later. Same physics, faster light show.');
      }
      const r = await play('fiber');
      if (r.exited) { await say('priya', 'Go, but hurry back. The boss wants us online by lunch.'); return; }
      flag('fiberDone', true); marker('priya', null);
      artifact('A spool of fiber-optic cable', 'Thin glass fibers inside a plastic coat. Shine a light in one end and it glows at the other.');
      await say('priya', 'Connected! Here, a spare spool. Now go and eat: Rosa\'s taqueria, west of the road. She runs a quiz every lunchtime.');
      objective('Find Rosa at the taqueria (west of the road).');
      marker('rosa', '!');
    },
    async rosa() {
      if (flag('fiberDone') && !flag('quiz1Done')) {
        await say('rosa', 'Rosa! My parents came from Jalisco to pick apricots in this valley. Now I feed burritos to millionaires in T-shirts. Same valley! Sit, sit: welcome to Astro\'s Time Trivia, dot-com edition!');
        const r = await play('quiz1');
        if (r.exited) { await say('rosa', 'Leaving already? Your burrito is going cold, mijo.'); return; }
        flag('quiz1Done', true); marker('rosa', null);
        artifact('A free burrito coupon', 'Printed on a dot-matrix printer: "Rosa\'s Taqueria. Winner of Time Trivia. One free burrito."');
        await say('rosa', 'Bravo! Now, Linh, the computer lady in the office park on the east side, she was in here asking for "someone clever". That is you.');
        objective('Find Linh at the office park (east).');
        marker('linh', '!');
        return;
      }
      await say('rosa', 'My cousin in Guadalajara wants a computer now. Everybody wants a computer. Me, I want a dishwasher.');
    },
    async linh() {
      if (flag('passDone')) { await say('linh', 'Thank you! Professor Chen, at the university tower to the north, is collecting answers for his class. Go and see him.'); return; }
      if (!flag('quiz1Done')) { await say('linh', 'Linh. Sorry, the server is down. The server is always down.'); return; }
      if (api.progressOf('pass')) await say('linh', 'Back to the test server? Good.');
      else {
        await say('linh', 'Linh. My family left Vietnam by boat in 1980, when I was eight. We ended up here, and my mother worked on a circuit board assembly line. Now I run the servers. I am testing our new login system: I set some codes, and you try to guess them. If you can crack them, so can anyone.');
        await astro('After 1975, more than a million people left Vietnam, many by boat, and many settled in California. Silicon Valley was built by migrants as much as by machines. This is the code-breaking puzzle from Paris: the Queen\'s cipher, now a password.');
      }
      const r = await play('pass');
      if (r.exited) { await say('linh', 'Go. I will be here. Rebooting.'); return; }
      flag('passDone', true); marker('linh', null);
      artifact('A floppy disk', 'A blue 3.5-inch floppy disk labeled "BACKUP, DO NOT DELETE". It holds 1.44 megabytes, less than one photo on a modern phone.');
      await say('linh', 'Too easy! We will need longer passwords. Now go north to the university tower: Professor Chen has a quiz for his students.');
      objective('Find Professor Chen at the university tower (north).');
      marker('chen', '!');
    },
    async chen() {
      if (flag('finalDone')) { await say('chen', 'Excellent. Email me if you have questions. You do have an email address, don\'t you?'); return; }
      if (!flag('passDone')) { await say('chen', 'Office hours are on Thursday.'); return; }
      if (!flag('cTalked')) {
        flag('cTalked', true);
        await say('chen', 'Chen, computer science. This week a company called Netscape, which makes a web browser, sold its shares to the public. It has never made a profit, and it is now worth billions of dollars. My students are leaving class to start companies. Some days I think the whole world has gone mad. Other days I think it has just begun.');
        await astro('The {{internet|internet}} and the {{www|World Wide Web}} grew faster than any technology in history. They connected scientists, shoppers, activists and families across the planet, and spread a {{globalculture|global culture}}. They also widened a {{digitaldivide|digital divide}} between the connected and the left out.');
        await astro('Serious note. Not everyone welcomed globalization. In 1999, tens of thousands of protesters filled the streets of Seattle against the World Trade Organization, part of an {{antiglobal|anti-globalization movement}} that argued free trade helped corporations more than workers and the environment.');
        await astro('Professor Chen\'s final exam. No calculators. Well, you can use one. It is 1995.');
      }
      const r = await play('final');
      if (r.exited) { await astro('Come back when you are ready.'); return; }
      flag('finalDone', true); marker('chen', null);
      artifact('An internet guide book', 'A thick paperback, "The Internet for Beginners", 1995. It explains what an email address is, and how to dial up with a modem.');
      await astro('Silicon Valley complete. You saw the network that wired the planet, and the people from everywhere who built it. Next: Geneva, where the world did something that had never been done before. The portal is south.');
      objective('Walk south to the time portal.');
      portal();
    },
    async maria() {
      await say('maria', 'María. I work in the fab, where they make the chips. Bunny suit, twelve-hour shifts. The pay is fair. But some of the chemicals we use, they leaked into the groundwater years ago. Now the government lists parts of this valley as toxic sites. The computers are clean. The making of them is not.');
      await astro('Santa Clara County has more federal Superfund toxic cleanup sites than almost any other county in the United States, many left by early chip making. Later, much of the most dangerous assembly work moved overseas, to places like Shenzhen.');
    },
    async nakamura() {
      await say('nakamura', 'Nakamura. My family grew apricots here before the war. In 1942 the government sent us to a camp in Wyoming, because we were Japanese American. When we came back, we started again. Now men in suits want to pay me millions for this orchard, to build offices. My grandchildren say sell. I say, where will the apricots grow?');
      await astro('In 1942, the US government forced about 120,000 Japanese Americans into camps. In 1988, it formally apologized and paid compensation. The "Valley of Heart\'s Delight" was once among the world\'s great fruit-growing regions; by 1995 the orchards were nearly gone.');
    },
    async tyler() {
      if (flag('huntDone')) { await say('tyler', 'All five! Sweet! I\'m gonna make a website about skateboarding. Do you know HTML?'); return; }
      if (flag('huntStarted')) { await say('tyler', `You have found ${api.inventionsFound()} of 5! Use the radar. More bars means closer!`); return; }
      marker('tyler', null);
      await say('tyler', 'Dude! My backpack ripped and all my stuff fell out while I was skating! Help me find it?');
      await astro('Radar on. Five pieces of 1995 technology. Try not to laugh at how big they are.');
      flag('huntStarted', true);
      api.startHunt();
    },
  };
}

export const QUIZ1 = {
  title: 'Silicon Valley Round 1 · Going Online',
  subtitle: 'Live from Rosa\'s Taqueria, August 1995',
  time: 25,
  friend: { name: 'Priya' },
  questions: [
    { q: 'The internet grew out of ARPANET, a network first funded by…', options: [{ t: 'IBM, to sell computers to banks and airlines' }, { t: 'the US military, during the Cold War', ok: true }, { t: 'the United Nations, to link all member states' }, { t: 'Japan' }], why: '{{internet|ARPANET}}, 1969: research for defense led to a civilian revolution.' },
    { q: 'Who invented the World Wide Web?', options: [{ t: 'Bill Gates, the founder of Microsoft' }, { t: 'Tim Berners-Lee, at CERN in Geneva', ok: true }, { t: 'Steve Jobs, at Apple in California' }, { t: 'Alan Turing, at Bletchley Park in England' }], why: '{{www|The Web}}, 1989 to 1991, given away royalty-free.' },
    { q: 'Why is the region called "Silicon Valley"?', options: [{ t: 'After the silicon used to make microchips', ok: true }, { t: 'After a silicon mine that made the region rich during the Gold Rush of the 1800s' }, { t: 'After a company named Silicon' }, { t: 'After the white silicon sand of the valley\'s beaches' }], why: '{{microchip|Microchips}} are made on silicon wafers.' },
    { q: 'Which BEST describes the people who built Silicon Valley?', options: [{ t: 'Many were migrants from Asia, Latin America and Europe', ok: true }, { t: 'Almost all of them had been born in the valley and had never lived anywhere else' }, { t: 'They were mostly local farmers who retrained as engineers' }, { t: 'They were mostly soldiers' }], why: 'Migration and talent from around the world: {{braindrain|brain drain}} for some countries, "brain gain" for others.' },
    { q: 'How does a fiber-optic cable carry information?', options: [{ t: 'As pulses of light through glass threads', ok: true }, { t: 'As electricity through thick copper wires, like the first telegraph cables of the 1850s' }, { t: 'As radio waves sent through the air' }, { t: 'As sound waves through hollow tubes' }], why: '{{fiberoptic|Fiber optics}}: faster, lighter and cheaper per message than copper.' },
    { q: 'In 1995, roughly what share of the world\'s people used the internet?', options: [{ t: 'Less than 1 percent', ok: true }, { t: 'About half, mostly in Asia, where computers had been cheap since the 1970s' }, { t: 'About 25 percent, mostly in Asia' }, { t: 'Almost everyone' }], why: 'About 16 million users. By 2000, about 360 million; today, billions.' },
    { q: 'Which earlier technology also made the world "smaller" by speeding up communication?', options: [{ t: 'The telegraph, in the 1800s', ok: true }, { t: 'The printing press, which carried messages from city to city at the speed of light' }, { t: 'The stirrup, in the early Middle Ages' }, { t: 'The water wheel, in ancient times' }], why: 'Undersea telegraph cables linked continents from 1866.' },
    { q: 'Many Vietnamese families settled in California after 1975 because…', options: [{ t: 'they fled as refugees after the Vietnam War', ok: true }, { t: 'California offered free land to all farmers from Asia after World War II' }, { t: 'they were hired to build railroads' }, { t: 'they were sent by the Vietnamese government' }], why: 'Over a million people left Vietnam, many as "boat people", and many settled in the United States.' },
  ],
};

export const QUIZ_FINAL = {
  title: 'Silicon Valley Grand Final · The Wired World',
  subtitle: 'With Professor Chen, at the university tower, August 1995',
  time: 30,
  friend: { name: 'Linh' },
  questions: [
    { q: 'Which BEST describes how the internet changed the global economy?', options: [{ t: 'Information and services could cross borders instantly and cheaply', ok: true }, { t: 'Trade between countries stopped, since everyone could now make everything at home' }, { t: 'It ended the use of money' }, { t: 'It only affected the United States, since other countries banned it' }], why: 'Call centers in India, online banking, global supply chains: all depended on cheap communication.' },
    { q: 'Which is an example of globalized culture?', options: [{ t: 'Hip hop, anime and Bollywood films finding fans worldwide', ok: true }, { t: 'Each country banning all foreign films, music and food to protect its own traditions' }, { t: 'Latin becoming the world language' }, { t: 'The end of all local food, music and languages by the year 2000' }], why: '{{globalculture|Globalized culture}} mixes and travels in every direction, not only from the US outward.' },
    { q: 'Some critics argued that globalized culture was really "Americanization". What did they mean?', options: [{ t: 'US brands, films and fast food could crowd out local cultures', ok: true }, { t: 'The United States had conquered other countries and forced them to speak English by law' }, { t: 'Americans had stopped watching their own films' }, { t: 'American culture was banned abroad' }], why: 'Some countries, like France, protected their own film and music industries with quotas.' },
    { q: 'What is the "digital divide"?', options: [{ t: 'The gap between people with and without access to computers and the internet', ok: true }, { t: 'The border between the countries that make computers and the countries that make software' }, { t: 'A bug in early software that split files into two halves' }, { t: 'The line between East and West Germany' }], why: '{{digitaldivide|Digital divide}}: within countries and between them.' },
    { q: 'In 1999, protesters filled the streets of Seattle against which organization?', options: [{ t: 'The World Trade Organization', ok: true }, { t: 'NASA, for spending money on space instead of on schools and hospitals' }, { t: 'The International Olympic Committee' }, { t: 'NATO' }], why: 'The {{antiglobal|anti-globalization movement}}: labor unions, environmentalists and activists from many countries.' },
    { q: 'Which BEST describes "brain drain"?', options: [{ t: 'Skilled people leaving poorer countries to work in richer ones', ok: true }, { t: 'Computers replacing human workers in every factory and office in the world' }, { t: 'A disease of computer programmers caused by long hours at a screen' }, { t: 'Students forgetting history over the summer' }], why: '{{braindrain|Brain drain}}. Later, many engineers returned home, helping build tech hubs like Bangalore.' },
    { q: 'Which BEST explains why the internet spread so fast in the 1990s?', options: [{ t: 'Cheaper computers, the free Web, and new fiber and phone networks', ok: true }, { t: 'Governments everywhere required every family to buy a computer by law' }, { t: 'It had no competitors, since phones did not exist' }, { t: 'It was invented in 1994 and launched worldwide that year' }], why: 'Falling costs plus open standards: nobody owned the Web.' },
    { q: 'Which BEST compares the internet with the printing press?', options: [{ t: 'Both spread information faster and challenged who controlled knowledge', ok: true }, { t: 'Both were invented in China and kept secret from the rest of the world for centuries' }, { t: 'Both were controlled by the Catholic Church' }, { t: 'Neither changed society' }], why: 'Gutenberg\'s press fed the Reformation; the internet fed new movements too.' },
    { source: { h: 'Source: Estimated internet users worldwide', text: 'Dec. 1995: about 16 million (0.4% of the world\'s people). Dec. 2000: about 361 million (5.8%). Most users in 2000 lived in North America and Europe.' }, q: 'Which conclusion is BEST supported by this data?', options: [{ t: 'Internet use grew more than twentyfold in five years', ok: true }, { t: 'By 2000, most of the world\'s people were online' }, { t: 'Internet use shrank after 1995, as people went back to letters and phones' }, { t: 'Africa had the most internet users in 2000' }], why: 'Growth was explosive, but from a tiny base.' },
    { source: { h: 'Same source', text: '"…Most users in 2000 lived in North America and Europe."' }, q: 'Which concept does this part of the source BEST illustrate?', options: [{ t: 'The digital divide between richer and poorer regions', ok: true }, { t: 'The anti-globalization movement against the WTO' }, { t: 'The Green Revolution in farming, which spread new seeds and fertilizers' }, { t: 'Decolonization after the Second World War' }], why: 'Access followed wealth, at first.' },
  ],
};

export function journal(state) {
  const f = state.flags;
  return [
    { done: f.fiberDone, started: true, name: 'Big puzzle: Fiber Optics', hint: 'Priya, outside the network operations center (west).', game: 'fiber' },
    { done: f.quiz1Done, started: f.fiberDone, name: 'Game show: Silicon Valley Round 1', hint: f.fiberDone ? 'Rosa, at the taqueria (west of the road).' : 'Locked.', game: 'quiz1' },
    { done: f.passDone, started: f.quiz1Done, name: 'Big puzzle: The Password', hint: f.quiz1Done ? 'Linh, at the office park (east).' : 'Locked.', game: 'pass' },
    { done: f.finalDone, started: f.passDone, name: 'Grand Final: The Wired World', hint: f.passDone ? 'Professor Chen, at the university tower (north).' : 'Locked.', game: 'final' },
  ];
}
export const RESULTS = [['fiber', 'Fiber Optics'], ['quiz1', 'Time Trivia Round 1'], ['pass', 'The Password'], ['final', 'Grand Final: The Wired World']];
export const LEARNED = 'The {{internet|internet}} grew from a Cold War military network, and the {{www|World Wide Web}}, invented in Geneva, opened it to everyone. {{microchip|Microchips}} and {{fiberoptic|fiber optics}} made computers cheap and connections fast. Silicon Valley was built by migrants from around the world, raising debates about {{braindrain|brain drain}}. The wired world spread a {{globalculture|globalized culture}}, but also a {{digitaldivide|digital divide}}, and an {{antiglobal|anti-globalization movement}} protested who gained and who lost.';

export const INVENTIONS = [
  { id: 'floppy', name: 'A floppy disk', ic: '💾', pos: [-26, -14], text: 'A 3.5-inch floppy disk held 1.44 megabytes. People carried files between computers on them, and still use its picture as the "save" icon.' },
  { id: 'cd', name: 'A CD-ROM', ic: '📀', pos: [26, -16], text: 'CD-ROMs held about 650 megabytes, enough for a whole encyclopedia with pictures and video. Games and software came on them.' },
  { id: 'modem', name: 'A dial-up modem', ic: '📞', pos: [-18, 13], text: 'Modems connected computers to the internet through ordinary phone lines, with a famous screeching noise. Nobody could use the phone while you were online.' },
  { id: 'mobile', name: 'A mobile phone', ic: '📱', pos: [24, 26], text: 'Mobile phones in 1995 were for calls only, and they were expensive. In poorer countries, mobiles later spread faster than landlines ever had.' },
  { id: 'gameboy', name: 'A handheld game', ic: '🎮', pos: [-26, 26], text: 'Japanese video games and consoles were a huge part of 1990s global culture, from Super Mario to Pokémon, launched in 1996.' },
];
export const HUNT_HINT = 'Tyler, the kid with the skateboard, near the portal path on the south side.';
export const HUNT_DONE = { artifact: ['A backpack of 1995 tech', 'A floppy disk, a CD-ROM, a modem, a mobile phone and a handheld game: the whole digital world of 1995, now in one pocket.'], kid: 'tyler', bubble: 'All five! Tyler will want to see these. Go and tell him.' };
