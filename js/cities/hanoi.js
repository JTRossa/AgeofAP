// Level 8 · City 5: Hanoi, Sunday 2 September 1945, Independence Day at Ba Đình square
// AP World History: Modern, Topic 8.5 Decolonization After 1900 and Topic 8.4 Spread of Communism After 1900
// (Vietnamese nationalism, the end of Japanese occupation and French rule, and the start of thirty years of war).
// Structure: opening film → 2 big puzzles (The Rice Jar, Evening Classes) + 2 game shows, plus the hunt.
import { buildHanoi } from './hanoi-world.js';
import { riceJar, eveningClasses } from '../puzzles41.js';
import { quizShow } from '../quizshow.js';

export const buildWorld = buildHanoi;
export const MUSIC = { intro: 'audio/music/hanoi-intro.mp3', walk: 'audio/music/hanoi-walk.mp3' };
export const VOICES = { lan: 450, host: 240, mai: 470, ho: 210, patti: 260, thu: 430, ti: 540 };
export const LOWER = ['augustrevolution', 'vietminh', 'decolonization', 'famine1945'];
export const NEXT = null;
export const START_HINT = 'The <b>!</b> marks your mission. Mrs. Lan of the Women\'s Union is at the rice storehouse on the east side.';
export const GAMES = { rice: p => riceJar(p), classes: p => eveningClasses(p), quiz1: () => quizShow(QUIZ1), final: () => quizShow(QUIZ_FINAL) };
export const GAME_NAMES = { rice: 'The Rice Jar', classes: 'Evening Classes', quiz1: 'Time Trivia: Hanoi Round 1', final: 'History Lesson: A Nation Declared' };

export const WARDROBE = [
  { id: 'aodai', name: 'Áo dài', note: 'The long tunic over trousers, worn by many women in the crowd on Independence Day, often in white.', boy: { shirt: 0x3a3a5a, pants: 0xf0ebe0, robe: true, belt: 0x1b1b1b, hat: 'none' }, girl: { shirt: 0xf8f8f0, pants: 0xf8f8f0, robe: true, belt: 0xe8e0d0, hat: 'none', hair: 'bun' } },
  { id: 'farmer', name: 'Brown peasant clothes and nón lá', note: 'Brown cotton and a conical leaf hat: the clothes of the farmers who walked into the city from the villages around Hanoi.', boy: { shirt: 0x6a4a2a, pants: 0x4a3a2a, belt: 0x3a2a1a, hat: 'conical', hatColor: 0xe8d8a8 }, girl: { shirt: 0x6a4a2a, pants: 0x1b1b1b, belt: 0x3a2a1a, hat: 'conical', hatColor: 0xe8d8a8 } },
  { id: 'selfdefense', name: 'Youth self-defense uniform', note: 'Khaki shirt and a red armband: the youth militias who kept order in the square that day.', boy: { shirt: 0x9a8a5a, pants: 0x6a5a3a, belt: 0xd42a1c, hat: 'cap', hatColor: 0x6a5a3a }, girl: { shirt: 0x9a8a5a, pants: 0x6a5a3a, belt: 0xd42a1c, hat: 'none', hair: 'braids' } },
];

export const LEVEL = {
  id: 'L8-hanoi',
  title: 'Level 8 · Cold War and Decolonization',
  place: 'Hanoi, Vietnam · 2 September 1945',
  currency: { name: 'piastres', label: 'Indochinese piastres (đồng)', glyph: '₫', note: 'The Indochinese piastre, still the money of French Indochina. The new government would issue its own đồng in 1946.', rate: 0.1 },
  start: { x: 0, z: 19 },
  artifactsTotal: 5,
  cityName: 'Hanoi',
};

export const GLOSSARY = {
  'augustrevolution': { term: 'August Revolution (1945)', def: 'The uprisings of August 1945 in which the Việt Minh took power across Vietnam after Japan surrendered.', vi: 'Cách mạng Tháng Tám' },
  'vietminh': { term: 'Việt Minh', def: 'The League for the Independence of Vietnam, a nationalist front led by communists under Hồ Chí Minh, founded in 1941.', vi: 'Mặt trận Việt Minh' },
  'decolonization': { term: 'Decolonization', def: 'The process by which colonies won independence from European empires, mostly between 1945 and 1975.', vi: 'phi thực dân hóa' },
  'famine1945': { term: 'Famine of 1945', def: 'The famine in northern Vietnam in 1944 and 1945, caused by Japanese and French requisitions, forced crop changes and natural disasters.', vi: 'Nạn đói năm Ất Dậu (1945)' },
  'indochina': { term: 'French Indochina', def: 'France\'s colony in Southeast Asia, made up of Vietnam, Laos and Cambodia, ruled from the 1880s.', vi: 'Đông Dương thuộc Pháp' },
  'quocngu': { term: 'Quốc ngữ', def: 'The Vietnamese alphabet written in Latin letters with tone marks. After 1945 it became the national script for schools and literacy campaigns.', vi: 'chữ Quốc ngữ' },
  'dienbienphu': { term: 'Điện Biên Phủ (1954)', def: 'The battle in which Vietnamese forces defeated the French army, ending French rule in Indochina.', vi: 'Chiến thắng Điện Biên Phủ' },
  'geneva1954': { term: 'Geneva Accords (1954)', def: 'The agreement that ended the French war and temporarily divided Vietnam at the 17th parallel, with elections promised for 1956 that were never held.', vi: 'Hiệp định Genève (1954)' },
};

export const CAST = {
  lan: { name: 'Mrs. Lan', title: 'Women\'s Union, famine relief', look: { shirt: 0x6a4a3a, pants: 0x1b1b1b, robe: true, hat: 'headwrap', hatColor: 0x3a2a1a, face: 'smile', belt: 0x3a2a1a, skin: 0xc89a78 }, pos: [12, 8], face: -Math.PI / 2, marker: '!' },
  host: { name: 'Chú Ba', title: 'Phở seller, and game show host', look: { shirt: 0xf0ebe0, pants: 0x3a3a3a, hat: 'none', face: 'grin', belt: 0x1b1b1b, skin: 0xc89a78 }, pos: [-6.4, 10], face: Math.PI / 2, marker: null },
  mai: { name: 'Cô Mai', title: 'Teacher, literacy campaign', look: { shirt: 0xf8f8f0, pants: 0xf8f8f0, robe: true, hat: 'none', face: 'smile', belt: 0xe8e0d0, hair: 'bun', skin: 0xd8aa88 }, pos: [14, 18], face: -Math.PI / 2, marker: null },
  ho: { name: 'Hồ Chí Minh', title: 'President of the Provisional Government', look: { shirt: 0xc8b898, pants: 0xc8b898, robe: true, hat: 'none', face: 'beard', belt: 0xb8a888, hairColor: 0xc8c8c8, skin: 0xc89a78 }, pos: [0, -17.6], face: 0, marker: null },
  patti: { name: 'Major Archimedes Patti', title: 'American intelligence officer (OSS)', look: { shirt: 0x8a8a5a, pants: 0x6a6a4a, hat: 'cap', hatColor: 0x6a6a4a, face: 'smile', belt: 0x3a2a1a }, pos: [6, -10], face: -Math.PI / 2, marker: null },
  thu: { name: 'Bà Thu', title: 'Farmer from Thái Bình', look: { shirt: 0x6a4a2a, pants: 0x1b1b1b, hat: 'conical', hatColor: 0xe8d8a8, face: 'worried', belt: 0x3a2a1a, skin: 0xb88a68 }, pos: [-11, -6], face: Math.PI / 2, marker: null },
  ti: { name: 'Bé Tí', title: 'Schoolboy', look: { shirt: 0xf8f8f0, pants: 0x2a3a6a, hat: 'none', face: 'grin', skin: 0xd8aa88, hairColor: 0x1b1b1b }, pos: [-2.2, 17.4], face: 0, marker: '?' },
};

export const OBJECTIVE_START = 'Find Mrs. Lan at the rice storehouse (east).';

export const CINEMATIC = [
  { type: 'image', audio: 'audio/l8e/cine1.mp3', dur: 12.5, text: 'For sixty years, France ruled Vietnam as part of French Indochina. In 1940, Japan moved in too, and kept the French administration working for it.',
    imgs: [{ file: 'Indochine française.svg', kb: 'zoomIn', contain: true, bg: '#f0ebe0', credit: 'Map of French Indochina. Historicair, Wikimedia Commons, CC BY-SA 3.0.' }] },
  { type: 'image', audio: 'audio/l8e/cine2.mp3', dur: 10.6, text: 'In 1941, Hồ Chí Minh returned after thirty years abroad and founded the Việt Minh, a front to fight both Japan and France.',
    imgs: [{ file: 'Ho Chi Minh 1946.jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'Hồ Chí Minh, 1946. Public domain.' }] },
  { type: 'image', audio: 'audio/l8e/cine3.mp3', dur: 13.0, text: 'In August 1945, Japan surrendered. Within days, the Việt Minh took power in Hanoi, Huế and Saigon, and the last emperor gave up his throne.',
    imgs: [{ file: 'Viet Minh during August Revolution.jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'The Việt Minh during the August Revolution, 1945. Public domain.' }] },
  { type: 'game', audio: 'audio/l8e/cine4.mp3', dur: 3.2, text: 'Welcome to Ba Đình square, Hanoi.',
    from: [0, 26, 44], to: [0, 9, 30], look: [0, 1, 19], lookTo: [0, 1, 19] },
];

export const INTRO = [
  { title: 'Welcome to Hanoi', body: 'Tap <span class="term" data-k="augustrevolution">underlined words</span> for definitions and the Vietnamese.<br><br>The money here is the Indochinese <b>piastre</b>.', astro: 'Hundreds of thousands of people are walking into this square from the city and the villages, in their best clothes, carrying flags. Many of them were starving a few months ago. Today, everyone is waiting for one speech.' },
];

export function quests(api) {
  const { say, astro, flag, artifact, objective, marker, portal, play } = api;
  return {
    async lan() {
      if (flag('riceDone')) { await say('lan', 'Thank you, con. Chú Ba at the phở stall wants to see you. Go, before the crowd gets too thick.'); return; }
      if (api.progressOf('rice')) await say('lan', 'Back to the sacks? Good.');
      else {
        await say('lan', 'Chào con. I am Lan, from the Women\'s Union of this ward. This spring I walked through villages where whole families had died of hunger. Today is a happy day, but people are still hungry. Every family is giving rice. Help me get these sacks into the storehouse.');
        await astro('Serious note. Vietnamese sources put the death toll of the {{famine1945|famine of 1945}} in the north at about two million; historians\' estimates range from about one to two million. This puzzle is Sokoban, from Potosí and Canton: push the sacks onto the storehouse squares, and never into a corner.');
      }
      const r = await play('rice');
      if (r.exited) { await say('lan', 'Go if you must. The rice will wait for you.'); return; }
      flag('riceDone', true); marker('lan', null);
      artifact('A rice jar', 'A small clay jar. Families put a handful of rice into it at every meal to give to the hungry.');
      await say('lan', 'Thank you. Take this jar, and remember. Chú Ba, at the phở stall on the west side, is asking for you.');
      objective('Find Chú Ba at the phở stall (west of the road).');
      marker('host', '!');
    },
    async host() {
      if (flag('riceDone') && !flag('quiz1Done')) {
        await say('host', 'Chú Ba! Phở, the best in Hanoi, since before the French built that palace. Today I sell nothing; today everyone is in the square. So, sit, sit: welcome to Astro\'s Time Trivia, Independence Day edition!');
        const r = await play('quiz1');
        if (r.exited) { await say('host', 'Leaving before the phở is ready? Nobody leaves before the phở is ready!'); return; }
        flag('quiz1Done', true); marker('host', null);
        artifact('A phở bowl', 'A blue and white bowl from Chú Ba\'s stall.');
        await say('host', 'Very good! Cô Mai, the teacher by the school on the east side, needs help planning her classes. Everyone will learn to read now, she says. Even me.');
        objective('Find Cô Mai by the school (south-east).');
        marker('mai', '!');
        return;
      }
      await say('host', 'My grandfather sold phở to French officers. My father sold it to Japanese soldiers. I am selling it to Vietnamese, in Vietnam. Same phở. Different country.');
    },
    async mai() {
      if (flag('classesDone')) { await say('mai', 'The President is about to speak, by the platform at the north of the square. Go!'); return; }
      if (!flag('quiz1Done')) { await say('mai', 'Mai. Excuse me, I am writing lessons.'); return; }
      if (api.progressOf('classes')) await say('mai', 'Back to the classes? Good.');
      else {
        await say('mai', 'Cô Mai. Nine out of ten people in this square cannot read the words on those banners. The new government says that will change, and I will help change it. We will teach in temples, in markets, at night after work. Help me divide the hall into classes.');
        await astro('This is Shikaku, from Tenochtitlan and Shanghai: each rectangle holds one number, and that number is its size. The campaign taught {{quocngu|quốc ngữ}}, the Latin-letter alphabet, which is why you are reading Vietnamese with these letters today.');
      }
      const r = await play('classes');
      if (r.exited) { await say('mai', 'Go, but come back. Lessons start next week.'); return; }
      flag('classesDone', true); marker('mai', null);
      artifact('A reading primer', 'A thin primer for adult learners, printed on cheap paper in quốc ngữ.');
      await say('mai', 'Thank you! Now go to the platform. The President is about to speak.');
      objective('Go to the platform at the north of Ba Đình square.');
      marker('ho', '!');
    },
    async ho() {
      if (flag('finalDone')) { await say('ho', 'Thank you. The ceremony is about to begin.'); return; }
      if (!flag('classesDone')) { await say('ho', 'Please wait. The ceremony will begin soon.'); return; }
      if (!flag('hTalked')) {
        flag('hTalked', true);
        await say('ho', 'Hồ Chí Minh. Today I will read the Declaration of Independence of the Democratic Republic of Vietnam.');
        await astro('The Declaration opens with words from the American Declaration of Independence of 1776 and the French Revolution\'s Declaration of the Rights of Man, and it ends by stating that Vietnam has the right to be a free and independent country.');
        await astro('Serious notes, and the history that followed. The Allies did not recognize Vietnam\'s independence. Chinese Nationalist troops occupied the north, British troops the south, and France returned. War with France began in 1946 and ended with the Vietnamese victory at {{dienbienphu|Điện Biên Phủ}} in 1954. The {{geneva1954|Geneva Accords}} then divided the country, and the war that followed, with the United States, lasted until 1975. Millions of Vietnamese died in these wars. Vietnam was reunified in 1975 to 1976.');
        await astro('Before the ceremony begins, a final review. Cô Mai has prepared the questions.');
      }
      const r = await play('final');
      if (r.exited) { await astro('Come back when you are ready.'); return; }
      flag('finalDone', true); marker('ho', null);
      artifact('A copy of the Declaration', 'A printed copy of the Declaration of Independence of the Democratic Republic of Vietnam, 2 September 1945.');
      await astro('That same month, Hồ Chí Minh wrote a letter to Vietnam\'s schoolchildren for the first school year of the new country, telling them that its future depended in large part on their studies. Hanoi complete, and with it Level 8. You started this level in a divided Berlin and finished it at the very beginning of the story, in 1945, when empires were ending and the Cold War was just starting to take shape. Next: the age of globalization. The portal is south.');
      objective('Walk south to the time portal.');
      portal();
    },
    async patti() {
      await say('patti', 'Major Archimedes Patti, Office of Strategic Services. During the war, our team worked with the Việt Minh against the Japanese. I am told the Declaration quotes Jefferson. I told Washington this man wants independence first of all. I am not sure anyone is listening.');
      await astro('American officers really were in Hanoi that day, and some urged support for Vietnamese independence. But the US backed its ally France, and later, as the Cold War deepened, fought its own war in Vietnam. It is a famous "what if" of history.');
    },
    async thu() {
      await say('thu', 'Thu, from Thái Bình. This spring there was no rice in our village. They made us grow jute for the Japanese. My two youngest children died in March. My husband and I walked here today because they say the new government will feed people and give land to those who farm it. I came to hear it with my own ears.');
      await astro('Thái Bình province was among the worst hit by the {{famine1945|famine}}. For many people in the square, independence meant above all the hope of never being hungry again.');
    },
    async ti() {
      if (flag('huntDone')) { await say('ti', 'All five! I am going to be the first one in my family to read. Then I will read everything!'); return; }
      if (flag('huntStarted')) { await say('ti', `You have found ${api.inventionsFound()} of 5! Use the radar. More bars means closer!`); return; }
      marker('ti', null);
      await say('ti', 'I lost five things in the crowd! My mother will be so angry. Will you help me find them?');
      await astro('Radar on. Five pieces of the first day of a nation.');
      flag('huntStarted', true);
      api.startHunt();
    },
  };
}

export const QUIZ1 = {
  title: 'Hanoi Round 1 · The Road to Independence',
  subtitle: 'Live from Chú Ba\'s phở stall, 2 September 1945',
  time: 25,
  friend: { name: 'Mrs. Lan' },
  questions: [
    { q: 'Which European country ruled Vietnam before 1945?', options: [{ t: 'Britain, from its base in Burma' }, { t: 'France', ok: true }, { t: 'The Netherlands, from Batavia in Java' }, { t: 'Portugal' }], why: 'Part of {{indochina|French Indochina}} from the 1880s.' },
    { q: 'Which country occupied Vietnam during World War II?', options: [{ t: 'China, under the Nationalists' }, { t: 'Japan', ok: true }, { t: 'The United States, after Pearl Harbor' }, { t: 'Germany, through Vichy France' }], why: 'From 1940, Japan used French Indochina as a base, keeping the French administration until March 1945.' },
    { q: 'What was the Việt Minh?', options: [{ t: 'A Japanese-backed government that ruled Vietnam from Huế' }, { t: 'A nationalist front led by communists under Hồ Chí Minh', ok: true }, { t: 'A French colonial police force' }, { t: 'A Buddhist religious movement' }], why: '{{vietminh|Việt Minh}}, founded 1941.' },
    { q: 'What happened in the August Revolution of 1945?', options: [{ t: 'The Việt Minh took power across Vietnam after Japan surrendered', ok: true }, { t: 'French troops returned and restored colonial rule in every province' }, { t: 'Japan annexed Vietnam formally' }, { t: 'The emperor dissolved the Việt Minh' }], why: '{{augustrevolution|August Revolution}}: Hanoi rose on 19 August.' },
    { q: 'Which BEST describes the causes of the 1945 famine?', options: [{ t: 'Japanese and French requisitions, forced crop changes, and floods', ok: true }, { t: 'A plague of locusts that destroyed the whole harvest across Asia' }, { t: 'A civil war between the northern and southern Vietnamese provinces that blocked the roads' }, { t: 'Overpopulation alone, since the colony had grown faster than any other in Asia' }], why: '{{famine1945|The famine}}: colonial and wartime policy made a disaster deadly.' },
    { q: 'What did the last emperor, Bảo Đại, do in August 1945?', options: [{ t: 'He gave up the throne', ok: true }, { t: 'He fled to Japan with the imperial seal and sword' }, { t: 'He declared war on France' }, { t: 'He was crowned again by the French' }], why: 'He handed the seal and sword of the Nguyễn dynasty to the new government at Huế.' },
    { q: 'Which American organization worked with the Việt Minh against Japan?', options: [{ t: 'The Office of Strategic Services (OSS)', ok: true }, { t: 'The United States Marine Corps, on a large landing at Haiphong' }, { t: 'The Peace Corps' }, { t: 'NATO' }], why: 'A wartime intelligence agency, the forerunner of the CIA.' },
    { q: 'Before 1945, Hồ Chí Minh had petitioned for Vietnamese rights at which 1919 conference?', options: [{ t: 'The Paris Peace Conference at Versailles', ok: true }, { t: 'The Berlin Conference that divided Africa among Europe\'s empires' }, { t: 'The Bandung Conference of Asian and African states' }, { t: 'The Yalta Conference of the Allied leaders' }], why: 'As "Nguyễn Ái Quốc", he asked the victors of World War I for equal rights. He was ignored.' },
  ],
};

export const QUIZ_FINAL = {
  title: 'Hanoi Final Lesson · A Nation Declared',
  subtitle: 'With Cô Mai, at Ba Đình square, 2 September 1945',
  time: 30,
  solemn: true,
  friend: { name: 'Mrs. Lan' },
  questions: [
    { q: 'Why did Vietnam\'s Declaration of Independence quote the American Declaration of 1776?', options: [{ t: 'To appeal to universal ideals and to the United States for support', ok: true }, { t: 'Because the United States had written it for the Việt Minh and sent it from Washington' }, { t: 'Because Vietnam planned to join the United States as a new territory after the war' }, { t: 'It was a translation mistake' }], why: 'A shrewd appeal to Enlightenment ideals and to a possible ally.' },
    { q: 'Which BEST explains why Vietnam\'s independence led to war rather than a peaceful handover?', options: [{ t: 'France was determined to restore its empire, and the Allies did not recognize the new state', ok: true }, { t: 'Vietnam immediately invaded its neighbors, Laos and Cambodia, and refused all negotiations with anyone' }, { t: 'Japan refused to surrender and kept fighting in Vietnam until 1950' }, { t: 'The UN ordered France to stay' }], why: 'Compare India and Ghana, where Britain negotiated.' },
    { q: 'What happened at Điện Biên Phủ in 1954?', options: [{ t: 'Vietnamese forces defeated the French army, ending French rule in Indochina', ok: true }, { t: 'American and French forces won a great victory together over the Việt Minh in the mountains' }, { t: 'A peace treaty was signed between France and Japan' }, { t: 'North and South Vietnam were reunified under one government' }], why: '{{dienbienphu|Điện Biên Phủ}}: a colonial army defeated in open battle.' },
    { q: 'What did the Geneva Accords of 1954 do?', options: [{ t: 'Temporarily divided Vietnam at the 17th parallel, with elections promised for 1956', ok: true }, { t: 'Made Vietnam a permanent French colony with its own elected assembly in Paris' }, { t: 'Ended the Cold War in Asia and removed all foreign troops' }, { t: 'Placed Vietnam under Chinese rule for ten years' }], why: '{{geneva1954|Geneva}}: the elections were never held.' },
    { q: 'Why did the United States become involved in Vietnam?', options: [{ t: 'To contain the spread of communism in Southeast Asia', ok: true }, { t: 'To take Vietnam\'s rice and rubber for American factories' }, { t: 'Because Vietnam attacked Hawaii' }, { t: 'To help France rebuild its empire in Africa' }], why: 'The "domino theory" of containment.' },
    { q: 'Which BEST compares decolonization in Vietnam and Algeria?', options: [{ t: 'Both won independence from France only after long, bloody wars', ok: true }, { t: 'Both were granted independence peacefully by Britain after long negotiations in London' }, { t: 'Both stayed colonies until the 1990s' }, { t: 'Neither had a nationalist movement' }], why: 'France fought hard for both colonies.' },
    { q: 'How did the Cold War shape Vietnam after 1954?', options: [{ t: 'The north was backed by the USSR and China, the south by the United States', ok: true }, { t: 'Both superpowers ignored Vietnam completely after the French left' }, { t: 'Vietnam joined NATO and the Marshall Plan' }, { t: 'It had little effect, since Vietnam stayed neutral' }], why: 'A war of independence and reunification became a Cold War proxy war.' },
    { q: 'Which BEST compares the August Revolution with the Cuban Revolution?', options: [{ t: 'Both combined nationalism with communism and later aligned with the Soviet bloc', ok: true }, { t: 'Both were organized and paid for by the United States, which wanted to weaken the old empires' }, { t: 'Both restored monarchies' }, { t: 'Both were won without any fighting, through elections' }], why: 'Topic 8.4: communism spread through nationalist and anti-colonial struggles.' },
    { source: { h: 'Source: Declaration of Independence of the Democratic Republic of Vietnam, read by Hồ Chí Minh, 2 September 1945', text: '"All men are created equal. They are endowed by their Creator with certain unalienable rights..."' }, q: 'Where does this opening line originally come from?', options: [{ t: 'The American Declaration of Independence of 1776', ok: true }, { t: 'The Communist Manifesto, written by Marx and Engels in 1848' }, { t: 'The Analects of Confucius' }, { t: 'The Treaty of Versailles' }], why: 'Ho also quoted the French Declaration of the Rights of Man.' },
    { source: { h: 'Same source', text: '"All men are created equal..."' }, q: 'What argument does the Declaration build from these words?', options: [{ t: 'France, which claimed these ideals, had denied them to the Vietnamese', ok: true }, { t: 'Vietnam should become part of the United States, which had written those words first' }, { t: 'All religions should be banned' }, { t: 'France had ruled Vietnam fairly and should be thanked' }], why: 'Using the colonizer\'s own ideals against colonialism, as many nationalists did.' },
  ],
};

export function journal(state) {
  const f = state.flags;
  return [
    { done: f.riceDone, started: true, name: 'Big puzzle: The Rice Jar', hint: 'Mrs. Lan, at the rice storehouse (east).', game: 'rice' },
    { done: f.quiz1Done, started: f.riceDone, name: 'Game show: Hanoi Round 1', hint: f.riceDone ? 'Chú Ba, at the phở stall (west).' : 'Locked.', game: 'quiz1' },
    { done: f.classesDone, started: f.quiz1Done, name: 'Big puzzle: Evening Classes', hint: f.quiz1Done ? 'Cô Mai, by the school (south-east).' : 'Locked.', game: 'classes' },
    { done: f.finalDone, started: f.classesDone, name: 'History Lesson: A Nation Declared', hint: f.classesDone ? 'At the platform (north) of Ba Đình square.' : 'Locked.', game: 'final' },
  ];
}
export const RESULTS = [['rice', 'The Rice Jar'], ['quiz1', 'Time Trivia Round 1'], ['classes', 'Evening Classes'], ['final', 'History Lesson: A Nation Declared']];
export const LEARNED = 'After decades of French rule in {{indochina|Indochina}}, Japanese occupation and the {{famine1945|famine of 1945}}, the {{vietminh|Việt Minh}} led the {{augustrevolution|August Revolution}}, and Hồ Chí Minh declared independence on 2 September 1945, quoting American and French ideals. The new state taught millions to read in {{quocngu|quốc ngữ}}. But France returned: {{decolonization|decolonization}} came through war, victory at {{dienbienphu|Điện Biên Phủ}}, division at {{geneva1954|Geneva}}, and a long Cold War conflict before reunification in 1975.';

export const INVENTIONS = [
  { id: 'radio', name: 'A loudspeaker', ic: '📢', pos: [-24, -12], text: 'Loudspeakers carried the Declaration across the huge crowd. Radio broadcasts and printed copies spread it across the country.' },
  { id: 'bicycle', name: 'A bicycle bell', ic: '🚲', pos: [24, -18], text: 'Bicycles were the main transport of Hanoi. In the war against France, bicycles carrying huge loads helped supply Điện Biên Phủ.' },
  { id: 'flag', name: 'A paper flag', ic: '🚩', pos: [-18, 14], text: 'Families made red flags with gold stars by hand the night before, out of any red cloth or paper they could find.' },
  { id: 'hat', name: 'A nón lá', ic: '👒', pos: [24, 14], text: 'The conical leaf hat, made of palm leaves on a bamboo frame, kept off sun and rain for farmers and city people alike.' },
  { id: 'primer', name: 'A slate and chalk', ic: '🪨', pos: [-26, 24], text: 'Paper was scarce. Many adult learners practiced quốc ngữ letters on slates, on banana leaves, even in the sand.' },
];
export const HUNT_HINT = 'Bé Tí, the schoolboy, near the portal path on the south side.';
export const HUNT_DONE = { artifact: ['Pieces of the first day', 'A loudspeaker, a bicycle bell, a paper flag, a leaf hat and a slate: news, everyday life, hope, the countryside and learning, all in one square.'], kid: 'ti', bubble: 'All five! Bé Tí will want to see these. Go and tell him.' };
