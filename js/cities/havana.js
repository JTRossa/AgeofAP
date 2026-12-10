// Level 8 · City 4: Havana, Saturday 27 October 1962, the height of the Cuban Missile Crisis
// AP World History: Modern, Topic 8.3 Effects of the Cold War (nuclear brinkmanship, superpower rivalry in the
// Americas) and Topic 8.4 Spread of Communism After 1900 (the Cuban Revolution).
// Structure: opening film → 2 big puzzles (Spot the Missile Sites, Back Channels) + 2 game shows, plus the hunt.
import { buildHavana } from './havana-world.js';
import { spotTheSites, backChannels } from '../puzzles40.js';
import { quizShow } from '../quizshow.js';

export const buildWorld = buildHavana;
export const MUSIC = { intro: 'audio/music/havana-intro.mp3', walk: 'audio/music/havana-walk.mp3' };
export const VOICES = { hughes: 260, host: 240, rosa: 460, castro: 210, sergei: 230, marta: 420, yoli: 530 };
export const LOWER = ['missilecrisis', 'cubanrevolution', 'brinkmanship', 'embargo'];
export const NEXT = null;
export const START_HINT = 'The <b>!</b> marks your mission. Mr. Hughes, a Canadian reporter, is on the Malecón seawall to the north.';
export const GAMES = { sites: p => spotTheSites(p), lines: p => backChannels(p), quiz1: () => quizShow(QUIZ1), final: () => quizShow(QUIZ_FINAL) };
export const GAME_NAMES = { sites: 'Spot the Missile Sites', lines: 'Back Channels', quiz1: 'Time Trivia: Havana Round 1', final: 'Time Trivia: Havana Grand Final' };

export const WARDROBE = [
  { id: 'militia', name: 'Militia uniform', note: 'Olive-green shirt and blue trousers: the uniform of the revolutionary militias, mobilized by the hundreds of thousands in October 1962.', boy: { shirt: 0x4a5a3a, pants: 0x2a3a5a, belt: 0x1b1b1b, hat: 'cap', hatColor: 0x4a5a3a }, girl: { shirt: 0x4a5a3a, pants: 0x2a3a5a, belt: 0x1b1b1b, hat: 'cap', hatColor: 0x4a5a3a, hair: 'bun' } },
  { id: 'guayabera', name: 'Guayabera', note: 'A light pleated shirt, worn untucked: the classic Cuban look for hot days.', boy: { shirt: 0xf4f0e4, pants: 0x8a7a5a, belt: 0x5a3a1a, hat: 'cap', hatColor: 0xe8d8a8 }, girl: { shirt: 0xf4f0e4, pants: 0x4a8aa8, robe: true, belt: 0x5a3a1a, hat: 'none', hair: 'bun' } },
  { id: 'brigadista', name: 'Literacy brigade uniform', note: 'Grey trousers, a beret and a lantern: the outfit of the teenagers who went to the countryside in 1961 to teach adults to read.', boy: { shirt: 0x8a8a8a, pants: 0x5a5a5a, belt: 0x1b1b1b, hat: 'cap', hatColor: 0x3a3a3a }, girl: { shirt: 0x8a8a8a, pants: 0x5a5a5a, belt: 0x1b1b1b, hat: 'cap', hatColor: 0x3a3a3a, hair: 'braids' } },
];

export const LEVEL = {
  id: 'L8-havana',
  title: 'Level 8 · Cold War and Decolonization',
  place: 'Havana, Cuba · 27 October 1962',
  currency: { name: 'pesos', label: 'Cuban pesos', glyph: '$', note: 'The Cuban peso, officially worth one US dollar, though since the US embargo began, dollars were hard to find and many goods were rationed.', rate: 0.36 },
  start: { x: 0, z: 19 },
  artifactsTotal: 5,
  cityName: 'Havana',
};

export const GLOSSARY = {
  'missilecrisis': { term: 'Cuban Missile Crisis (October 1962)', def: 'Thirteen days when the US discovered Soviet nuclear missiles in Cuba, blockaded the island and the world came closer to nuclear war than ever before.', vi: 'Khủng hoảng tên lửa Cuba' },
  'cubanrevolution': { term: 'Cuban Revolution (1959)', def: 'Fidel Castro\'s guerrillas overthrew the US-backed dictator Fulgencio Batista. By 1961, Castro had declared Cuba socialist and allied with the Soviet Union.', vi: 'Cách mạng Cuba' },
  'brinkmanship': { term: 'Brinkmanship', def: 'Pushing a dangerous confrontation to the edge of war to force the other side to back down.', vi: 'chính sách bên miệng hố chiến tranh' },
  'embargo': { term: 'Embargo', def: 'A ban on trade with a country. The US placed an embargo on Cuba from 1960 to 1962, and it still exists.', vi: 'cấm vận' },
  'bayofpigs': { term: 'Bay of Pigs (1961)', def: 'A failed invasion of Cuba by about 1,400 Cuban exiles trained and armed by the CIA.', vi: 'Sự kiện Vịnh Con Lợn' },
  'quarantine': { term: 'Quarantine', def: 'Kennedy\'s word for the naval blockade of Cuba in October 1962. A "blockade" would legally have been an act of war.', vi: 'phong tỏa (cách ly) hải quân' },
  'mad': { term: 'Mutually assured destruction', def: 'The idea that a nuclear war would destroy both sides, so neither dares to start one.', vi: 'sự hủy diệt lẫn nhau được bảo đảm' },
  'hotline': { term: 'Hotline (1963)', def: 'A direct communication link between the White House and the Kremlin, set up after the crisis.', vi: 'đường dây nóng' },
};

export const CAST = {
  hughes: { name: 'Mr. Hughes', title: 'Canadian newspaper reporter', look: { shirt: 0xf0ebe0, pants: 0x8a7a6a, hat: 'cap', hatColor: 0x8a7a5a, face: 'smile', belt: 0x3a2a1a }, pos: [-4, -8.6], face: Math.PI / 2, marker: '!' },
  host: { name: 'Pepe', title: 'Lector at a cigar factory, and game show host', look: { shirt: 0xf4f0e4, pants: 0x3a3a42, hat: 'none', face: 'grin', belt: 0x1b1b1b, skin: 0xa8785a }, pos: [-14.2, 5], face: Math.PI / 2, marker: null },
  rosa: { name: 'Rosa', title: 'Cable office operator', look: { shirt: 0xb8c8e8, pants: 0x3a3a4a, robe: true, hat: 'none', face: 'worried', belt: 0x1b1b1b, hair: 'bun', skin: 0x8a5a3a }, pos: [9.4, 14], face: -Math.PI / 2, marker: null },
  castro: { name: 'Fidel Castro', title: 'Prime Minister of Cuba', look: { shirt: 0x4a5a3a, pants: 0x4a5a3a, hat: 'cap', hatColor: 0x4a5a3a, face: 'beard', belt: 0x1b1b1b, hairColor: 0x1b1b1b, skin: 0xd8a888 }, pos: [10, -6.2], face: -Math.PI / 2, marker: null },
  sergei: { name: 'Sergei', title: 'Soviet officer in a checked shirt', look: { shirt: 0x6a8aa8, pants: 0x3a3a42, hat: 'none', face: 'stern', belt: 0x1b1b1b, hairColor: 0xc8a868 }, pos: [-10.6, -6], face: Math.PI / 2, marker: null },
  marta: { name: 'Marta', title: 'Packing to leave for Miami', look: { shirt: 0xe8a8b8, pants: 0xe8a8b8, robe: true, hat: 'none', face: 'worried', belt: 0x3a2a1a, hair: 'bun' }, pos: [6, 10], face: -Math.PI / 2, marker: null },
  yoli: { name: 'Yoli', title: 'Schoolgirl', look: { shirt: 0xf8f8f0, pants: 0x8a2a2a, robe: true, hat: 'none', face: 'grin', hair: 'braids', skin: 0x8a5a3a }, pos: [-2.2, 17.4], face: 0, marker: '?' },
};

export const OBJECTIVE_START = 'Find Mr. Hughes, the reporter, on the Malecón seawall (north).';

export const CINEMATIC = [
  { type: 'image', audio: 'audio/l8d/cine1.mp3', dur: 14.2, text: 'January 1959. Fidel Castro\'s rebels drive out the dictator Batista. Within two years, Castro declares Cuba socialist and turns to the Soviet Union.',
    imgs: [{ file: 'Fidel Castro - MATS Terminal Washington 1959.jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'Fidel Castro arriving in Washington, April 1959. Library of Congress, public domain.' }] },
  { type: 'image', audio: 'audio/l8d/cine2.mp3', dur: 11.4, text: 'October 1962. An American spy plane photographs Soviet nuclear missile sites being built on the island, ninety miles from Florida.',
    imgs: [{ file: 'U-2 photo during Cuban Missile Crisis.jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'U-2 reconnaissance photograph of a Soviet missile site in Cuba, October 1962. US government, public domain.' }] },
  { type: 'image', audio: 'audio/l8d/cine3.mp3', dur: 10.7, text: 'President Kennedy orders a naval quarantine around Cuba, and demands the missiles be removed. Soviet ships sail toward the line.',
    imgs: [{ file: 'John F. Kennedy, White House color photo portrait.jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'President John F. Kennedy, 1963. White House photograph by Cecil Stoughton, public domain.' }] },
  { type: 'game', audio: 'audio/l8d/cine4.mp3', dur: 4.3, text: 'Welcome to Havana, on the thirteenth day.',
    from: [0, 26, 44], to: [0, 9, 30], look: [0, 1, 19], lookTo: [0, 1, 19] },
];

export const INTRO = [
  { title: 'Welcome to Havana', body: 'Tap <span class="term" data-k="missilecrisis">underlined words</span> for definitions and the Vietnamese.<br><br>The money here is the Cuban <b>peso</b>.', astro: 'Warm sea, old American cars, music from every window, anti-aircraft guns on the seafront and the end of the world possibly scheduled for tonight. I would say relax, but I am a responsible piece of brass.' },
];

export function quests(api) {
  const { say, astro, flag, artifact, objective, marker, portal, play } = api;
  return {
    async hughes() {
      if (flag('sitesDone')) { await say('hughes', 'Thanks. Pepe, the reader at the cigar factory on the west side, wants to meet you. Everyone in Havana listens to Pepe.'); return; }
      if (api.progressOf('sites')) await say('hughes', 'Back to the photos? Good.');
      else {
        await say('hughes', 'Hughes, Toronto Star. Canada still has an embassy here, so I am one of the few North American reporters left in Havana. The Americans showed the world these spy photos at the UN. The Cubans say they are fakes. Help me read them properly, so I can tell my readers what is really there.');
        await astro('This is the Battleships puzzle, from the Dutch blockade and the guns of Ypres. Find the hidden sites from the row and column counts. The {{missilecrisis|crisis}} began with exactly this kind of work.');
      }
      const r = await play('sites');
      if (r.exited) { await say('hughes', 'Go. I have a deadline, but so does everyone today.'); return; }
      flag('sitesDone', true); marker('hughes', null);
      artifact('A copy of the U-2 photographs', 'A grainy print of an aerial photograph, labeled "MRBM launch site" in neat American capitals.');
      await say('hughes', 'They are real. Take this copy. Now, Pepe, the reader at the cigar factory on the west side, wants to meet you.');
      objective('Find Pepe, the lector, outside the cigar factory (west).');
      marker('host', '!');
    },
    async host() {
      if (flag('sitesDone') && !flag('quiz1Done')) {
        await say('host', 'Pepe! I am the lector. I sit on a platform and read the newspapers and novels aloud while two hundred people roll cigars. Today the workers asked me to stop reading the news. So instead: Astro\'s Time Trivia, cigar factory edition!');
        const r = await play('quiz1');
        if (r.exited) { await say('host', 'Leaving in the middle of a chapter? Unforgivable!'); return; }
        flag('quiz1Done', true); marker('host', null);
        artifact('A cigar band', 'A paper cigar band. The lectors\' readings made cigar workers some of the best-informed people in Cuba.');
        await say('host', 'Bravo! Rosa, at the cable office on the east side, is drowning in telegrams. Go and help her.');
        objective('Find Rosa at the cable office (east).');
        marker('rosa', '!');
        return;
      }
      await say('host', 'Last week I read them "The Count of Monte Cristo". This week everyone wants something calmer. I said, how about the end of the world? They said, no, the novel.');
    },
    async rosa() {
      if (flag('linesDone')) { await say('rosa', 'The Prime Minister himself is on the Malecón, by the guns. Go!'); return; }
      if (!flag('quiz1Done')) { await say('rosa', 'Rosa. Not now, please, the lines are all ringing.'); return; }
      if (api.progressOf('lines')) await say('rosa', 'Back to the switchboard? Good.');
      else {
        await say('rosa', 'Rosa, cable office. Every embassy, every newspaper, every ministry is sending messages at once, and if two lines cross, both get scrambled. Help me connect every message to its partner.');
        await astro('Numberlink, from Saint-Domingue and Ypres. In 1962, the slowness of messages was itself a danger: a letter from Khrushchev could take twelve hours to reach Kennedy\'s desk.');
      }
      const r = await play('lines');
      if (r.exited) { await say('rosa', 'Go, but hurry back!'); return; }
      flag('linesDone', true); marker('rosa', null);
      artifact('A telegram form', 'A blank telegram form from the Havana cable office, October 1962.');
      await say('rosa', 'Every line is clear! Fidel is on the Malecón by the anti-aircraft guns. Go and see.');
      objective('Meet Fidel Castro on the Malecón, by the guns (north-east).');
      marker('castro', '!');
    },
    async castro() {
      if (flag('finalDone')) { await say('castro', 'Go. Cuba will not be anybody\'s bargaining chip.'); return; }
      if (!flag('linesDone')) { await say('castro', 'Not now. We are expecting an invasion.'); return; }
      if (!flag('fTalked')) {
        flag('fTalked', true);
        await say('castro', 'Fidel Castro. Last year the Americans sent exiles to invade us at the Bay of Pigs. We beat them in three days. They will not stop trying, so we accepted Soviet missiles to defend ourselves. This morning our guns shot down an American spy plane. If they invade, we will fight to the last man.');
        await astro('Serious notes. That day the U-2 pilot, Major Rudolf Anderson, was killed. Castro wrote to Khrushchev urging him to use nuclear weapons if the US invaded. Under the sea, a Soviet submarine officer, Vasili Arkhipov, refused to approve firing a nuclear torpedo at American ships. The next morning Khrushchev agreed to remove the missiles, without asking Castro; secretly, Kennedy agreed to remove US missiles from Turkey. Castro\'s revolution brought free schools and clinics; it also jailed opponents, banned free elections, and drove hundreds of thousands into exile.');
        await say('castro', 'Questions, then. Revolutionaries should be well informed.');
      }
      const r = await play('final');
      if (r.exited) { await say('castro', 'Go, then.'); return; }
      flag('finalDone', true); marker('castro', null);
      artifact('A militia armband', 'A red and black armband of the 26th of July Movement, Castro\'s revolutionary organization.');
      await astro('Havana complete. The superpowers stepped back from the brink, installed the {{hotline|hotline}}, and in 1963 banned nuclear tests in the atmosphere. The Cold War went on, fought elsewhere. Next: Hanoi, September 1945, at the very start of this story, where a new nation declares its independence. The portal is south.');
      objective('Walk south to the time portal.');
      portal();
    },
    async sergei() {
      await say('sergei', 'I am... an agricultural adviser. Very interested in sugar. Fine. We were told to wear civilian clothes, and they gave everyone the same checked shirts. Listen. The Americans put missiles in Turkey, right on our border. Nobody in Washington called that a crisis.');
      await astro('About 40,000 Soviet troops were in Cuba. The Soviet view mattered: US Jupiter missiles in Turkey and Italy could hit Moscow. Each side saw its own missiles as defensive and the other\'s as aggressive. That is how arms races work.');
    },
    async marta() {
      await say('marta', 'Marta. My father had a shoe shop. The government took it in 1960. My brother is in Miami already. We have visas, but the flights have stopped this week. I love Havana. I also cannot stay.');
      await astro('About 250,000 Cubans left between 1959 and 1962, many of them middle-class professionals, others whose property was nationalized or whose families opposed the revolution. Others stayed because the revolution gave them land, schooling and health care for the first time. Both experiences are part of the history.');
    },
    async yoli() {
      if (flag('huntDone')) { await say('yoli', 'All five! When I grow up I am going to be a pilot. Or a teacher. Or both.'); return; }
      if (flag('huntStarted')) { await say('yoli', `You have found ${api.inventionsFound()} of 5! Use the radar. More bars means closer!`); return; }
      marker('yoli', null);
      await say('yoli', 'School is closed because of the crisis! I am making a museum of this week. Five things are around the seafront. Help me find them?');
      await astro('Radar on. Five pieces of thirteen days.');
      flag('huntStarted', true);
      api.startHunt();
    },
  };
}

export const QUIZ1 = {
  title: 'Havana Round 1 · The Revolution',
  subtitle: 'Live from the cigar factory, 27 October 1962',
  time: 25,
  friend: { name: 'Mr. Hughes' },
  questions: [
    { q: 'Whom did Castro\'s revolution overthrow in 1959?', options: [{ t: 'A Spanish colonial governor appointed in Madrid' }, { t: 'Fulgencio Batista', ok: true }, { t: 'A communist president backed by Moscow' }, { t: 'The king of Cuba' }], why: 'A US-backed dictator. {{cubanrevolution|The Cuban Revolution}}.' },
    { q: 'Why did relations between Cuba and the US collapse after 1959?', options: [{ t: 'Cuba nationalized US-owned businesses and land, and turned to the USSR', ok: true }, { t: 'The US refused to buy any Cuban sugar from the start of the revolution' }, { t: 'Cuba invaded Florida in 1960' }, { t: 'Cuba joined the Warsaw Pact and declared war on the US' }], why: 'Then came the US {{embargo|embargo}}.' },
    { q: 'What was the Bay of Pigs invasion (1961)?', options: [{ t: 'A Soviet landing on the Cuban coast to set up missile bases' }, { t: 'A failed invasion by CIA-trained Cuban exiles', ok: true }, { t: 'A Cuban attack on the US base at Guantánamo' }, { t: 'A storm that hit Havana' }], why: '{{bayofpigs|Bay of Pigs}}: it pushed Castro closer to Moscow.' },
    { q: 'What did Cuba\'s 1961 literacy campaign do?', options: [{ t: 'Sent volunteers, many of them teenagers, to teach adults to read', ok: true }, { t: 'Banned all books printed before 1959 and replaced them with Soviet textbooks' }, { t: 'Made English the official language of all schools' }, { t: 'Closed all schools for a year' }], why: 'Hundreds of thousands of adults learned to read in one year.' },
    { q: 'Why did the Soviet Union place missiles in Cuba?', options: [{ t: 'To defend Cuba and to balance US missiles near the USSR, in Turkey', ok: true }, { t: 'To launch satellites and space probes into orbit from a site much closer to the equator' }, { t: 'Because Cuba was a Soviet republic' }, { t: 'To help Cuba conquer its neighbors in the Caribbean' }], why: 'Both reasons mattered to Khrushchev.' },
    { q: 'Which American president faced the missile crisis?', options: [{ t: 'Dwight Eisenhower, in his second term' }, { t: 'John F. Kennedy', ok: true }, { t: 'Harry Truman, who had dropped the atomic bomb' }, { t: 'Richard Nixon' }], why: 'Kennedy, President 1961 to 1963.' },
    { q: 'Why did Kennedy call his blockade a "quarantine"?', options: [{ t: 'A blockade was legally an act of war', ok: true }, { t: 'There was a disease outbreak among the sailors of the US Navy' }, { t: 'Cuba had asked for one to keep out smugglers' }, { t: 'It was a mistranslation from Spanish' }], why: '{{quarantine|Quarantine}}: words matter in a crisis.' },
    { q: 'Who led the Soviet Union during the crisis?', options: [{ t: 'Joseph Stalin, who had led it since the 1920s' }, { t: 'Nikita Khrushchev', ok: true }, { t: 'Mikhail Gorbachev, the reformer' }, { t: 'Leonid Brezhnev' }], why: 'Stalin died in 1953; Khrushchev led until 1964.' },
  ],
};

export const QUIZ_FINAL = {
  title: 'Havana Grand Final · The Brink',
  subtitle: 'Live from the Malecón, with Fidel Castro',
  time: 30,
  friend: { name: 'Rosa' },
  questions: [
    { q: 'What is brinkmanship?', options: [{ t: 'Pushing a crisis to the edge of war to make the other side back down', ok: true }, { t: 'A treaty limiting the number of nuclear missiles each side may build' }, { t: 'A type of naval vessel used for blockades' }, { t: 'A UN peacekeeping mission' }], why: '{{brinkmanship|Brinkmanship}}.' },
    { q: 'How did the crisis end?', options: [{ t: 'The USSR removed its missiles; the US promised not to invade and secretly removed missiles from Turkey', ok: true }, { t: 'The US invaded Cuba with Marines and paratroopers and removed the missiles itself' }, { t: 'Cuba fired the missiles harmlessly into the sea to show it would never use them against anyone' }, { t: 'United Nations troops took control of Cuba for a year' }], why: 'A compromise, partly secret, that both sides could sell at home.' },
    { q: 'What did the crisis lead to in 1963?', options: [{ t: 'A hotline between Washington and Moscow, and a ban on atmospheric nuclear tests', ok: true }, { t: 'A full military alliance between the US and the USSR against China, signed at the UN in New York' }, { t: 'The end of the Cold War' }, { t: 'A second US invasion of Cuba at the Bay of Pigs' }], why: 'The {{hotline|hotline}} and the Partial Test Ban Treaty.' },
    { q: 'Why did nuclear weapons make the superpowers avoid direct war?', options: [{ t: 'Mutually assured destruction: a war would destroy both sides', ok: true }, { t: 'Both sides had agreed never to build more than one hundred missiles each' }, { t: 'The weapons did not work' }, { t: 'The UN banned war in 1945' }], why: '{{mad|MAD}}.' },
    { q: 'Which BEST compares the Cuban Revolution with the Russian Revolution of 1917?', options: [{ t: 'Both overthrew old regimes and built one-party communist states that nationalized property', ok: true }, { t: 'Both began with the fall of the tsar and a provisional government that lasted less than one year' }, { t: 'Both were led by the same party' }, { t: 'Neither changed who owned land, factories or businesses in any important way' }], why: 'Comparison: Topic 8.4, the spread of communism.' },
    { q: 'How did the US respond to communism in Latin America after 1962?', options: [{ t: 'Aid programs, and support for anti-communist governments, including military coups', ok: true }, { t: 'It withdrew all interest from the region and closed its embassies' }, { t: 'It supported every revolution in the region, whatever its politics' }, { t: 'It joined the Warsaw Pact' }], why: 'The Alliance for Progress, and backing for coups in Brazil (1964) and Chile (1973).' },
    { q: 'Which BEST describes Cuba\'s position in the Cold War after 1962?', options: [{ t: 'A Soviet ally under a US embargo, which supported revolutions abroad', ok: true }, { t: 'A neutral country with close trade ties to the US and to Western Europe as well' }, { t: 'A neutral state that refused aid from both superpowers' }, { t: 'A member of NATO after Castro changed sides' }], why: 'Cuba later sent troops to Angola and Ethiopia.' },
    { q: 'What did the missile crisis show about the Cold War?', options: [{ t: 'A local conflict could quickly threaten nuclear war between the superpowers', ok: true }, { t: 'Small countries had no part at all in superpower conflicts, which happened only in Europe' }, { t: 'The superpowers trusted each other completely and shared their military plans' }, { t: 'Nuclear weapons were never really dangerous' }], why: 'Cuba was a "small" crisis with global stakes.' },
    { source: { h: 'Source: Nikita Khrushchev, letter to President Kennedy, 26 October 1962 (US State Department translation)', text: '"We and you ought not now to pull on the ends of the rope in which you have tied the knot of war."' }, q: 'What is Khrushchev suggesting with this image?', options: [{ t: 'Both sides should stop pushing, or the "knot" of war will become impossible to untie', ok: true }, { t: 'The Soviet Union is ready to attack the United States' }, { t: 'The crisis is entirely Cuba\'s fault' }, { t: 'The two leaders should meet in person immediately, in a neutral city such as Geneva or Vienna' }], why: 'A metaphor for de-escalation.' },
    { source: { h: 'Same source', text: '"...the rope in which you have tied the knot of war."' }, q: 'What does the phrase "you have tied" reveal about Khrushchev\'s point of view?', options: [{ t: 'He blames the United States for creating the danger', ok: true }, { t: 'He accepts all the blame for the crisis himself, as the leader who sent the missiles' }, { t: 'He blames Cuba alone for asking for the missiles' }, { t: 'He thinks nobody is to blame' }], why: 'Point of view: even a peace offer assigns blame.' },
  ],
};

export function journal(state) {
  const f = state.flags;
  return [
    { done: f.sitesDone, started: true, name: 'Big puzzle: Spot the Missile Sites', hint: 'Mr. Hughes, on the Malecón (north).', game: 'sites' },
    { done: f.quiz1Done, started: f.sitesDone, name: 'Game show: Havana Round 1', hint: f.sitesDone ? 'Pepe, at the cigar factory (west).' : 'Locked.', game: 'quiz1' },
    { done: f.linesDone, started: f.quiz1Done, name: 'Big puzzle: Back Channels', hint: f.quiz1Done ? 'Rosa, at the cable office (east).' : 'Locked.', game: 'lines' },
    { done: f.finalDone, started: f.linesDone, name: 'Game show: Havana Grand Final', hint: f.linesDone ? 'Fidel Castro, on the Malecón (north-east).' : 'Locked.', game: 'final' },
  ];
}
export const RESULTS = [['sites', 'Spot the Missile Sites'], ['quiz1', 'Time Trivia Round 1'], ['lines', 'Back Channels'], ['final', 'Havana Grand Final']];
export const LEARNED = 'The {{cubanrevolution|Cuban Revolution}} of 1959 turned a US ally into a Soviet one. After the {{bayofpigs|Bay of Pigs}} and under a US {{embargo|embargo}}, Cuba accepted Soviet missiles, and in the {{missilecrisis|Missile Crisis}} of 1962 {{brinkmanship|brinkmanship}} and a naval {{quarantine|quarantine}} brought the world to the edge of nuclear war. Fear of {{mad|mutually assured destruction}} led to a compromise and the {{hotline|hotline}}.';

export const INVENTIONS = [
  { id: 'radio', name: 'A transistor radio', ic: '📻', pos: [-24, 22], text: 'Cubans listened to Radio Rebelde and, secretly, to American stations from Miami. Both sides broadcast their version of the crisis.' },
  { id: 'binoculars', name: 'Binoculars', ic: '🔭', pos: [22, -8], text: 'People on the Malecón watched the horizon for American warships. The quarantine line was far out of sight.' },
  { id: 'ration', name: 'A ration book', ic: '📒', pos: [-12, -8.6], text: 'Food rationing began in Cuba in March 1962, after the US embargo and the flight of many farmers and shopkeepers.' },
  { id: 'primer', name: 'A literacy primer', ic: '📕', pos: [18, 22], text: 'The 1961 literacy campaign used a primer called "Venceremos" ("We shall win"), teaching reading through revolutionary themes.' },
  { id: 'helmet', name: 'A civil defense helmet', ic: '⛑️', pos: [-26, -6], text: 'Civil defense teams prepared shelters and first aid. In the US, schoolchildren practiced "duck and cover" drills.' },
];
export const HUNT_HINT = 'Yoli, the schoolgirl, near the portal path on the south side.';
export const HUNT_DONE = { artifact: ['Pieces of thirteen days', 'A radio, binoculars, a ration book, a primer and a helmet: news, fear, shortages, revolution and preparation for the worst.'], kid: 'yoli', bubble: 'All five! Yoli will want to see these. Go and tell her.' };
