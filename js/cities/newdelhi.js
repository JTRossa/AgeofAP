// Level 8 · City 2: New Delhi, 15 August 1947, Independence Day
// AP World History: Modern, Topic 8.5 Decolonization After 1900 and Topic 8.6 Newly Independent States
// (Indian nationalism, Gandhi's nonviolence, the Muslim League, Partition and mass migration).
// Structure: opening film → 2 big puzzles (Dividing Everything, The New Flag) + 2 game shows, plus the hunt.
import { buildNewDelhi } from './newdelhi-world.js';
import { dividingEverything, theNewFlag } from '../puzzles38.js';
import { quizShow } from '../quizshow.js';

export const buildWorld = buildNewDelhi;
export const MUSIC = { intro: 'audio/music/newdelhi-intro.mp3', walk: 'audio/music/newdelhi-walk.mp3' };
export const VOICES = { hari: 260, host: 240, kamla: 470, nehru: 230, abdul: 250, harbans: 420, pappu: 530 };
export const LOWER = ['partition', 'decolonization', 'satyagraha', 'muslimleague'];
export const NEXT = null;
export const START_HINT = 'The <b>!</b> marks your mission. Mr. Sharma, a clerk of the Partition Council, is near the round Council House to the west.';
export const GAMES = { assets: p => dividingEverything(p), flag: p => theNewFlag(p), quiz1: () => quizShow(QUIZ1), final: () => quizShow(QUIZ_FINAL) };
export const GAME_NAMES = { assets: 'Dividing Everything', flag: 'The New Flag', quiz1: 'Time Trivia: New Delhi Round 1', final: 'Time Trivia: New Delhi Grand Final' };

export const WARDROBE = [
  { id: 'khadi', name: 'Khadi kurta and Gandhi cap', note: 'Homespun white cotton and a white cap. Wearing khadi was a political act: a refusal to buy British cloth.', boy: { shirt: 0xf4f0e4, pants: 0xf4f0e4, robe: true, belt: 0xe8e0d0, hat: 'cap', hatColor: 0xf8f8f0 }, girl: { shirt: 0xf4f0e4, pants: 0xf4f0e4, robe: true, belt: 0xe8e0d0, hat: 'none', hair: 'braids' } },
  { id: 'sari', name: 'Tricolor sari or sherwani', note: 'Many people wore saffron, white and green on Independence Day, or their finest clothes.', boy: { shirt: 0xd8c8a0, pants: 0xf0ebe0, robe: true, belt: 0xd4a017, hat: 'headwrap', hatColor: 0xf08a2a }, girl: { shirt: 0xf08a2a, pants: 0x1f7a3a, robe: true, belt: 0xf8f8f0, hat: 'none', hair: 'bun' } },
  { id: 'clerk', name: 'Office clothes', note: 'A shirt and trousers, or a sari and cardigan: the clothes of the clerks who kept a new government running.', boy: { shirt: 0xe8e0d0, pants: 0x5a5a4a, belt: 0x3a2a1a, hat: 'none' }, girl: { shirt: 0x7a4a8a, pants: 0x7a4a8a, robe: true, belt: 0x3a2a1a, hat: 'none', hair: 'bun' } },
];

export const LEVEL = {
  id: 'L8-newdelhi',
  title: 'Level 8 · Cold War and Decolonization',
  place: 'New Delhi, India · 15 August 1947',
  currency: { name: 'rupees', label: 'Indian rupees', glyph: '₹', note: 'Rupees and annas, sixteen annas to the rupee. For now the notes still show King George VI; India\'s own designs came in 1949.', rate: 0.6 },
  start: { x: 0, z: 19 },
  artifactsTotal: 5,
  cityName: 'New Delhi',
};

export const GLOSSARY = {
  'partition': { term: 'Partition (1947)', def: 'The division of British India into two independent states, India and Pakistan. It caused one of the largest migrations in history and terrible violence.', vi: 'cuộc Phân chia Ấn Độ' },
  'decolonization': { term: 'Decolonization', def: 'The process by which colonies won independence from European empires, mostly between 1945 and 1975.', vi: 'phi thực dân hóa' },
  'satyagraha': { term: 'Satyagraha', def: 'Gandhi\'s method of nonviolent resistance, "truth force": breaking unjust laws openly and accepting the punishment.', vi: 'đấu tranh bất bạo động (satyagraha)' },
  'muslimleague': { term: 'Muslim League', def: 'The party led by Muhammad Ali Jinnah that argued Muslims needed a separate state, Pakistan.', vi: 'Liên đoàn Hồi giáo' },
  'congress': { term: 'Indian National Congress', def: 'The main Indian nationalist party, founded in 1885 and led by Gandhi and Nehru in the struggle for independence.', vi: 'Đảng Quốc đại Ấn Độ' },
  'saltmarch': { term: 'Salt March (1930)', def: 'Gandhi\'s 240-mile walk to the sea to make salt, breaking a British law that taxed it.', vi: 'Cuộc tuần hành muối' },
  'princelystates': { term: 'Princely states', def: 'Over 500 territories ruled by Indian princes under British protection. In 1947 almost all joined India or Pakistan, some under pressure.', vi: 'các tiểu vương quốc' },
  'nonaligned': { term: 'Non-Aligned Movement', def: 'States, led by Nehru and others, that refused to join either side in the Cold War.', vi: 'Phong trào Không liên kết' },
};

export const CAST = {
  hari: { name: 'Mr. Hari Sharma', title: 'Clerk, Partition Council', look: { shirt: 0xe8e0d0, pants: 0x5a5a4a, hat: 'none', face: 'worried', belt: 0x3a2a1a, skin: 0x8a5a3a, hairColor: 0x1b1b1b }, pos: [-13, -6], face: Math.PI / 2, marker: '!' },
  host: { name: 'Raju', title: 'Chai seller, and game show host', look: { shirt: 0xf0ebe0, pants: 0x8a7a5a, hat: 'headwrap', hatColor: 0xc8281c, face: 'grin', belt: 0x5a3a1a, skin: 0x7a4a2a }, pos: [-9.8, 9], face: Math.PI / 2, marker: null },
  kamla: { name: 'Kamla', title: 'Flag-maker', look: { shirt: 0xf08a2a, pants: 0x1f7a3a, robe: true, hat: 'none', face: 'smile', belt: 0xf8f8f0, hair: 'braids', skin: 0x8a5a3a, hairColor: 0x1b1b1b }, pos: [10.2, -6.4], face: -Math.PI / 2, marker: null },
  nehru: { name: 'Jawaharlal Nehru', title: 'Prime Minister of India', look: { shirt: 0xf0ebe0, pants: 0xf0ebe0, robe: true, hat: 'cap', hatColor: 0xf8f8f0, face: 'smile', belt: 0xe8e0d0, skin: 0xb88a6a }, pos: [0, -20], face: 0, marker: null },
  abdul: { name: 'Abdul Rahman', title: 'Tailor, Old Delhi', look: { shirt: 0xe8e0d0, pants: 0xe8e0d0, robe: true, hat: 'cap', hatColor: 0x1b1b1b, face: 'beard', belt: 0x5a4a3a, skin: 0x8a5a3a }, pos: [15, 17.4], face: -Math.PI / 2, marker: null },
  harbans: { name: 'Harbans Kaur', title: 'Refugee from Lahore', look: { shirt: 0xd8c8e8, pants: 0xd8c8e8, robe: true, hat: 'headwrap', hatColor: 0xf0ebe0, face: 'worried', belt: 0x5a4a3a, skin: 0x9a6a4a }, pos: [14.4, 2], face: -Math.PI / 2, marker: null },
  pappu: { name: 'Pappu', title: 'Paper flag seller', look: { shirt: 0xf8f8f0, pants: 0x6a5a3a, hat: 'none', face: 'grin', skin: 0x7a4a2a, hairColor: 0x1b1b1b }, pos: [-2.2, 17.4], face: 0, marker: '?' },
};

export const OBJECTIVE_START = 'Find Mr. Sharma near the round Council House (west; cross the channels at the middle path).';

export const CINEMATIC = [
  { type: 'image', audio: 'audio/l8b/cine1.mp3', dur: 11.0, text: 'For almost two hundred years, Britain ruled India. From 1920, Mohandas Gandhi led millions in nonviolent protest against British rule.',
    imgs: [{ file: 'Marche sel.jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'Gandhi on the Salt March, March 1930. Public domain.' }] },
  { type: 'image', audio: 'audio/l8b/cine2.mp3', dur: 9.6, text: 'But the movement divided. The Muslim League, led by Muhammad Ali Jinnah, demanded a separate state for Muslims: Pakistan.',
    imgs: [{ file: 'Jinnah and Gandhi.jpg', kb: 'panRight', contain: true, bg: '#1b1b1b', credit: 'Jinnah and Gandhi, Bombay, September 1944. Public domain.' }] },
  { type: 'image', audio: 'audio/l8b/cine3.mp3', dur: 10.3, text: 'In June 1947, Britain\'s last viceroy announced the plan. In ten weeks, British India would become two countries.',
    imgs: [{ file: 'Mountbatten Jinnah.jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'Lord Mountbatten, the last viceroy, with Muhammad Ali Jinnah, 1947. Public domain.' }] },
  { type: 'image', audio: 'audio/l8b/cine4.mp3', dur: 10.1, text: 'At midnight on the fourteenth of August, Jawaharlal Nehru told the Constituent Assembly that India would awake to life and freedom.',
    imgs: [{ file: 'Jawaharlal Nehru delivering his "tryst with destiny" speech.jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'Jawaharlal Nehru giving his "tryst with destiny" speech, 14 August 1947. Public domain.' }] },
  { type: 'game', audio: 'audio/l8b/cine5.mp3', dur: 4.6, text: 'Welcome to New Delhi, on India\'s first day of freedom.',
    from: [0, 26, 44], to: [0, 9, 30], look: [0, 1, 19], lookTo: [0, 1, 19] },
];

export const INTRO = [
  { title: 'Welcome to New Delhi', body: 'Tap <span class="term" data-k="partition">underlined words</span> for definitions and the Vietnamese.<br><br>The money here is the Indian <b>rupee</b>.', astro: 'Fireworks, flags and four hundred million people who are no longer British subjects. Also, today, a border nobody has seen yet, and millions of people about to find out which side they are on. Both things are true at once. Hold on to both.' },
];

export function quests(api) {
  const { say, astro, flag, artifact, objective, marker, portal, play } = api;
  return {
    async hari() {
      if (flag('assetsDone')) { await say('hari', 'Thank you. Raju, at the chai stall north of here, wants to see you. He always wants to see everyone.'); return; }
      if (api.progressOf('assets')) await say('hari', 'Back to the weighing? Good.');
      else {
        await say('hari', 'Hari Sharma, Partition Council. Today is freedom, and I am still at work. Since June we have divided everything the British government owned between India and Pakistan. Railway engines. Rifles. Typewriters. Library books, one for you, one for them. Help me check the last crates are fairly weighed.');
        await astro('This is the balance puzzle from Calicut and Singapore: weight times distance on each side. Just over two months to divide a government of four hundred million people. Imagine dividing your school in ten weeks, including the pencils.');
      }
      const r = await play('assets');
      if (r.exited) { await say('hari', 'Go. The crates will wait. The deadline will not.'); return; }
      flag('assetsDone', true); marker('hari', null);
      artifact('A Partition Council file', 'A cardboard file stamped "Partition Council", listing furniture to be sent to Karachi.');
      await say('hari', 'Thank you. Take this file; it is the last one. Raju, at the chai stall, is asking for you.');
      objective('Find Raju at the chai stall (north-west, cross back over the channels).');
      marker('host', '!');
    },
    async host() {
      if (flag('assetsDone') && !flag('quiz1Done')) {
        await say('host', 'Raju! Best chai in Delhi, and today it is free, because today everything is ours! Sit, sit. Welcome to Astro\'s Time Trivia, Independence Day special!');
        const r = await play('quiz1');
        if (r.exited) { await say('host', 'Leaving before your chai? On Independence Day? Shameful!'); return; }
        flag('quiz1Done', true); marker('host', null);
        artifact('A clay chai cup', 'A kulhad, a little unglazed clay cup. You drink your chai and then break it on the ground.');
        await say('host', 'Very good! Kamla, the flag-maker across the avenue, needs a quick eye. Every pole in Delhi wants a flag today.');
        objective('Find Kamla, the flag-maker, east of the avenue.');
        marker('kamla', '!');
        return;
      }
      await say('host', 'The British are leaving. I asked one if he would like a last chai. He said he would miss the tea most of all. I said, we grew it.');
    },
    async kamla() {
      if (flag('flagDone')) { await say('kamla', 'Pandit Nehru is up the avenue, toward India Gate. Go, go!'); return; }
      if (!flag('quiz1Done')) { await say('kamla', 'Kamla. No time, no time, three hundred flags!'); return; }
      if (api.progressOf('flag')) await say('kamla', 'Back to the designs? Good.');
      else {
        await say('kamla', 'Kamla! I sewed Congress flags for twenty years, and some of them I sewed in secret. Now it is the national flag, and they have changed the middle: no more spinning wheel. It is Ashoka\'s wheel now. Help me with the new designs.');
        await astro('A nonogram, from Kano and Singapore: paint the picture from the number clues.');
      }
      const r = await play('flag');
      if (r.exited) { await say('kamla', 'Go, but come back! Flags!'); return; }
      flag('flagDone', true); marker('kamla', null);
      artifact('A paper tricolor', 'A small paper flag of India, sold by the thousand on 15 August 1947.');
      await say('kamla', 'Wonderful! Pandit Nehru is walking up the avenue toward India Gate. Go and meet him.');
      objective('Meet Jawaharlal Nehru on the avenue near India Gate (north).');
      marker('nehru', '!');
    },
    async nehru() {
      if (flag('finalDone')) { await say('nehru', 'Go well. The service of India means the ending of poverty and ignorance and disease. That is a long road.'); return; }
      if (!flag('flagDone')) { await say('nehru', 'Nehru. Forgive me. There are a thousand things today.'); return; }
      if (!flag('nTalked')) {
        flag('nTalked', true);
        await say('nehru', 'Jawaharlal Nehru. Last night, at midnight, I told the Assembly that India would awake to life and freedom. And it has. But Bapu, Gandhiji, is not here. He is in Calcutta, praying and fasting, trying to stop Hindus and Muslims from killing each other. He says he cannot celebrate while that goes on.');
        await astro('Serious notes. The new border, drawn in five weeks by a British lawyer who had never been to India, was published two days after independence. Between 10 and 20 million people crossed it, Hindus and Sikhs to India, Muslims to Pakistan. Somewhere between two hundred thousand and two million were killed, and tens of thousands of women were abducted and assaulted. In January 1948, Gandhi was shot dead by a Hindu nationalist who blamed him for being too friendly to Muslims.');
        await say('nehru', 'You have been asking good questions all day. Now let me ask you some.');
      }
      const r = await play('final');
      if (r.exited) { await say('nehru', 'Go, then. Come back when you are ready.'); return; }
      flag('finalDone', true); marker('nehru', null);
      artifact('An Independence Day program', 'A printed program for the flag-raising at Princes Park, near India Gate, on the evening of 15 August 1947.');
      await astro('New Delhi complete. India became the world\'s largest democracy, wrote a constitution led by Dr. B. R. Ambedkar, and with Nehru helped found the Non-Aligned Movement. Pakistan and India fought over Kashmir within months. Next: Accra, 1957, where Africa takes its turn. The portal is south.');
      objective('Walk south to the time portal.');
      portal();
    },
    async abdul() {
      await say('abdul', 'Abdul Rahman. My family has sewn clothes in Old Delhi for five generations. My brother says we must go to Pakistan, that it is our country now. Karachi? I have never been there. Delhi is my country. I do not know what to do.');
      await astro('Many Muslims chose to stay in India; today it has one of the largest Muslim populations in the world. But in September 1947, as killings spread to Delhi, tens of thousands of Muslims took shelter in camps at the Purana Qila fort, waiting for trains to Pakistan.');
    },
    async harbans() {
      await say('harbans', 'Harbans Kaur. We are from Lahore. Our street was burning in March. We left with what we could carry. Lahore will be in Pakistan; everyone says so. My father says we will go back when it is calm. I do not think we will go back.');
      await astro('She is right. Almost nobody went back. In the Punjab, trains arrived in both directions carrying only the dead. Families on both sides kept house keys for decades, for homes they never saw again.');
    },
    async pappu() {
      if (flag('huntDone')) { await say('pappu', 'All five! Jai Hind! You can have a flag for free. Two flags!'); return; }
      if (flag('huntStarted')) { await say('pappu', `You have found ${api.inventionsFound()} of 5! Use the radar. More bars means closer!`); return; }
      marker('pappu', null);
      await say('pappu', 'Flags! One anna! I dropped my other things in the crowd. Five things! Help me find them?');
      await astro('Radar on. Five pieces of the end of an empire.');
      flag('huntStarted', true);
      api.startHunt();
    },
  };
}

export const QUIZ1 = {
  title: 'New Delhi Round 1 · The Road to Freedom',
  subtitle: 'Live from Raju\'s chai stall, 15 August 1947',
  time: 25,
  friend: { name: 'Mr. Sharma' },
  questions: [
    { q: 'What was satyagraha?', options: [{ t: 'A British plan to train Indian soldiers for service across the empire' }, { t: 'Gandhi\'s nonviolent resistance', ok: true }, { t: 'A Hindu festival celebrated every autumn' }, { t: 'The Muslim League\'s armed wing, founded in the 1930s' }], why: '{{satyagraha|Satyagraha}}, "truth force".' },
    { q: 'What did the Salt March of 1930 protest against?', options: [{ t: 'A British tax and monopoly on salt', ok: true }, { t: 'The price of tea grown on British plantations in Assam' }, { t: 'Japanese imports of cheap cotton cloth into Bombay' }, { t: 'The building of New Delhi as a new capital city' }], why: '{{saltmarch|The Salt March}}: an everyday law, broken by millions.' },
    { q: 'Which party did Gandhi and Nehru lead?', options: [{ t: 'The Muslim League' }, { t: 'The Indian National Congress', ok: true }, { t: 'The Communist Party of India, founded with Soviet help' }, { t: 'The British Labour Party' }], why: '{{congress|Congress}}, founded 1885.' },
    { q: 'What did the Muslim League, led by Jinnah, demand?', options: [{ t: 'A separate state for Muslims, Pakistan', ok: true }, { t: 'That India stay in the British Empire forever, under a viceroy' }, { t: 'That the Mughal emperors be restored to the throne in Delhi' }, { t: 'A single India ruled from Calcutta' }], why: '{{muslimleague|The Muslim League}}: the Lahore Resolution, 1940.' },
    { q: 'How did World War II help Indian independence?', options: [{ t: 'It left Britain exhausted and in debt, unable to hold India', ok: true }, { t: 'Japan conquered India in 1943 and then handed the whole country over to the Congress party' }, { t: 'India stayed neutral, so Britain lost all interest in it' }, { t: 'The war had no effect on Indian independence' }], why: 'Britain owed India money by 1945; holding it by force was impossible.' },
    { q: 'What was the 1942 Quit India movement?', options: [{ t: 'A mass campaign demanding immediate British withdrawal', ok: true }, { t: 'A plan to move India\'s capital from Delhi back to Calcutta and the east coast' }, { t: 'A British offer of full independence once the war against Japan was over' }, { t: 'A boycott of British cricket' }], why: 'Congress leaders, Gandhi included, were jailed for most of the war.' },
    { q: 'Which BEST describes the princely states in 1947?', options: [{ t: 'Over 500 territories ruled by Indian princes that had to join India or Pakistan', ok: true }, { t: 'British colonies in East Africa where many Indian merchants and workers had settled' }, { t: 'Provinces ruled directly by the viceroy and his governors' }, { t: 'Independent countries recognized by the UN' }], why: '{{princelystates|Princely states}}. Kashmir and Hyderabad became disputes.' },
    { q: 'Who was the last British viceroy of India?', options: [{ t: 'Lord Mountbatten', ok: true }, { t: 'Winston Churchill' }, { t: 'Queen Victoria' }, { t: 'Robert Clive' }], why: 'He brought independence forward from June 1948 to August 1947.' },
  ],
};

export const QUIZ_FINAL = {
  title: 'New Delhi Grand Final · Freedom and Partition',
  subtitle: 'Live from the avenue to India Gate, with Jawaharlal Nehru',
  time: 30,
  friend: { name: 'Kamla' },
  questions: [
    { q: 'What was Partition?', options: [{ t: 'The division of British India into India and Pakistan', ok: true }, { t: 'A plan to share India between Britain and France, as in the 1700s' }, { t: 'The split of the Congress party into rival northern and southern wings' }, { t: 'The separation of Burma from China' }], why: '{{partition|Partition}}, August 1947.' },
    { q: 'What was the human cost of Partition?', options: [{ t: 'Very little, because the border was drawn carefully over several years' }, { t: '10 to 20 million people displaced and hundreds of thousands killed', ok: true }, { t: 'Only soldiers on both sides were affected' }, { t: 'People were exchanged by treaty without any violence' }], why: 'One of the largest migrations in human history.' },
    { q: 'Why did religious violence break out in 1946 and 1947?', options: [{ t: 'Fear of becoming a minority in the new states, inflamed by politics', ok: true }, { t: 'A British army order to attack civilians who supported the Congress party in the Punjab' }, { t: 'A famine caused by the Partition Council' }, { t: 'Japan funded religious parties' }], why: 'Fear, rumor and revenge, on all sides.' },
    { q: 'Which BEST compares India\'s path to independence with Algeria\'s?', options: [{ t: 'India won largely through mass nonviolent politics; Algeria through a long armed war', ok: true }, { t: 'Both won independence through a single decisive battle against the colonial army' }, { t: 'Both stayed colonies until the 1990s' }, { t: 'Neither had a nationalist movement' }], why: 'Comparison: methods of decolonization.' },
    { q: 'What was the Non-Aligned Movement that Nehru helped found?', options: [{ t: 'States that refused to join either Cold War bloc', ok: true }, { t: 'A military alliance with the USSR against NATO and the United States' }, { t: 'A Commonwealth trade agreement' }, { t: 'A plan to rejoin the British Empire' }], why: '{{nonaligned|Non-Aligned}}: Bandung 1955, Belgrade 1961.' },
    { q: 'How did Gandhi\'s methods influence the world?', options: [{ t: 'Leaders like Martin Luther King Jr. adopted nonviolent resistance', ok: true }, { t: 'They were used only in India and were never studied or copied anywhere else in the world' }, { t: 'Gandhi\'s methods were mainly copied by armies' }, { t: 'They led directly to the Cold War' }], why: 'Satyagraha shaped the US civil rights movement and anti-apartheid struggles.' },
    { q: 'Which BEST describes India\'s government after independence?', options: [{ t: 'A parliamentary democracy with a constitution adopted in 1950', ok: true }, { t: 'A military dictatorship under the army and its generals until the 1970s' }, { t: 'A communist one-party state allied with the Soviet Union' }, { t: 'An absolute monarchy under a maharaja' }], why: 'Dr. B. R. Ambedkar chaired the committee that drafted the constitution.' },
    { q: 'What happened in Kashmir in 1947 to 1948?', options: [{ t: 'India and Pakistan fought over it, and it remained divided and disputed', ok: true }, { t: 'It became an independent kingdom recognized by both India and Pakistan, and stayed neutral' }, { t: 'Britain kept it as a colony' }, { t: 'China and India shared it peacefully' }], why: 'The dispute continues today.' },
    { source: { h: 'Source: Jawaharlal Nehru, speech to the Constituent Assembly, midnight, 14 to 15 August 1947', text: '"At the stroke of the midnight hour, when the world sleeps, India will awake to life and freedom."' }, q: 'What is the main purpose of this speech?', options: [{ t: 'To celebrate independence and inspire Indians about their nation\'s future', ok: true }, { t: 'To announce the partition plan to the Indian public for the very first time' }, { t: 'To thank Britain warmly for nearly two hundred years of rule and good government' }, { t: 'To declare war on Pakistan' }], why: 'Purpose and audience: a founding moment.' },
    { source: { h: 'Same source', text: '"...India will awake to life and freedom."' }, q: 'What does the speech leave out that a historian should notice?', options: [{ t: 'The violence of Partition happening at the same time', ok: true }, { t: 'Any mention of India or its people at all' }, { t: 'The date and time of independence, which he had to leave secret' }, { t: 'The word "freedom", which the British had banned in speeches' }], why: 'Silences in a source matter too. Gandhi stayed in Calcutta that night.' },
  ],
};

export function journal(state) {
  const f = state.flags;
  return [
    { done: f.assetsDone, started: true, name: 'Big puzzle: Dividing Everything', hint: 'Mr. Sharma, near the Council House (west).', game: 'assets' },
    { done: f.quiz1Done, started: f.assetsDone, name: 'Game show: New Delhi Round 1', hint: f.assetsDone ? 'Raju, at the chai stall (north-west).' : 'Locked.', game: 'quiz1' },
    { done: f.flagDone, started: f.quiz1Done, name: 'Big puzzle: The New Flag', hint: f.quiz1Done ? 'Kamla, the flag-maker (east).' : 'Locked.', game: 'flag' },
    { done: f.finalDone, started: f.flagDone, name: 'Game show: New Delhi Grand Final', hint: f.flagDone ? 'Nehru, near India Gate (north).' : 'Locked.', game: 'final' },
  ];
}
export const RESULTS = [['assets', 'Dividing Everything'], ['quiz1', 'Time Trivia Round 1'], ['flag', 'The New Flag'], ['final', 'New Delhi Grand Final']];
export const LEARNED = 'Through {{satyagraha|satyagraha}} campaigns like the {{saltmarch|Salt March}}, Gandhi and the {{congress|Congress}} made British rule impossible, while World War II left Britain exhausted. But the {{muslimleague|Muslim League}} demanded Pakistan, and {{decolonization|decolonization}} came with {{partition|Partition}}: millions displaced and hundreds of thousands killed. India became a democracy, absorbed the {{princelystates|princely states}}, and led the {{nonaligned|Non-Aligned Movement}}.';

export const INVENTIONS = [
  { id: 'charkha', name: 'A charkha (spinning wheel)', ic: '🧶', pos: [-22, 18], text: 'Gandhi spun cotton every day. The spinning wheel stood for self-reliance and a boycott of British factory cloth.' },
  { id: 'radio', name: 'A radio', ic: '📻', pos: [22, -10], text: 'All India Radio carried Nehru\'s midnight speech. Millions heard it on shared sets in shops and village squares.' },
  { id: 'map', name: 'A map of the new border', ic: '🗺️', pos: [-20, 0], text: 'The Radcliffe Line split the Punjab and Bengal. It was made public only on 17 August, two days after independence.' },
  { id: 'trainticket', name: 'A railway ticket to Lahore', ic: '🎫', pos: [24, 20], text: 'Indian railways carried millions of refugees in both directions in 1947, often in terrible danger.' },
  { id: 'stamp', name: 'An Independence stamp', ic: '📮', pos: [10, 22], text: 'India\'s first stamps as an independent nation, issued in November and December 1947, showed the new flag, the Ashoka lion capital and an aircraft.' },
];
export const HUNT_HINT = 'Pappu, the flag seller, near the portal path on the south side.';
export const HUNT_DONE = { artifact: ['Pieces of a new nation', 'A spinning wheel, a radio, a map, a ticket and a stamp: freedom, news, a new border, the journey across it, and a new country\'s first symbols.'], kid: 'pappu', bubble: 'All five! Pappu will want to see these. Go and tell him.' };
