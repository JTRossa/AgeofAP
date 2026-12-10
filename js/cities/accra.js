// Level 8 · City 3: Accra, the evening of 5 March 1957, hours before independence at midnight
// AP World History: Modern, Topic 8.5 Decolonization After 1900 and Topic 8.6 Newly Independent States
// (Nkrumah, mass nationalism, cash-crop economies, pan-Africanism and the challenges facing new states).
// Structure: opening film → 2 big puzzles (The Market Ledger, Midnight at the Polo Ground) + 2 game shows, plus the hunt.
import { buildAccra } from './accra-world.js';
import { marketLedger, poloGroundLights } from '../puzzles39.js';
import { quizShow } from '../quizshow.js';

export const buildWorld = buildAccra;
export const MUSIC = { intro: 'audio/music/accra-intro.mp3', walk: 'audio/music/accra-walk.mp3' };
export const VOICES = { ama: 420, host: 250, quaye: 260, nkrumah: 220, mlk: 200, theodosia: 450, addo: 240, akosua: 530 };
export const LOWER = ['decolonization', 'panafricanism', 'cpp', 'cashcrop'];
export const NEXT = null;
export const START_HINT = 'The <b>!</b> marks your mission. Auntie Ama, a market queen, is at the Makola stalls on the west side.';
export const GAMES = { ledger: p => marketLedger(p), lights: p => poloGroundLights(p), quiz1: () => quizShow(QUIZ1), final: () => quizShow(QUIZ_FINAL) };
export const GAME_NAMES = { ledger: 'The Market Ledger', lights: 'Midnight at the Polo Ground', quiz1: 'Time Trivia: Accra Round 1', final: 'Time Trivia: Accra Grand Final' };

export const WARDROBE = [
  { id: 'kente', name: 'Kente cloth', note: 'Woven strips of silk and cotton in gold, green and red. Nkrumah and his ministers wore kente, not suits, on independence night.', boy: { shirt: 0xd4a017, pants: 0x1f7a3a, robe: true, belt: 0xc8281c, hat: 'none' }, girl: { shirt: 0xd4a017, pants: 0x1f7a3a, robe: true, belt: 0xc8281c, hat: 'headwrap', hatColor: 0xc8281c } },
  { id: 'cpp', name: 'CPP prison graduate cap', note: 'Nkrumah\'s followers who had been jailed by the British proudly wore white caps marked "PG": prison graduate.', boy: { shirt: 0xf0ebe0, pants: 0x3a3a42, belt: 0x1b1b1b, hat: 'cap', hatColor: 0xf8f8f0 }, girl: { shirt: 0xf0ebe0, pants: 0x3a3a42, robe: true, belt: 0x1b1b1b, hat: 'cap', hatColor: 0xf8f8f0, hair: 'bun' } },
  { id: 'wax', name: 'Wax-print dress or shirt', note: 'Bright printed cotton. Special independence prints with Nkrumah\'s portrait and the black star were made for the celebrations.', boy: { shirt: 0x2a5a9a, pants: 0x3a3a42, belt: 0x1b1b1b, hat: 'none' }, girl: { shirt: 0xe86a1a, pants: 0xe86a1a, robe: true, belt: 0x1f7a3a, hat: 'headwrap', hatColor: 0x2a5a9a } },
];

export const LEVEL = {
  id: 'L8-accra',
  title: 'Level 8 · Cold War and Decolonization',
  place: 'Accra, Gold Coast (Ghana) · 5 March 1957',
  currency: { name: 'pounds', label: 'West African pounds', glyph: '£', note: 'The West African pound, issued for all of Britain\'s West African colonies. Ghana would introduce its own pound in 1958.', rate: 13.3 },
  start: { x: 0, z: 19 },
  artifactsTotal: 5,
  cityName: 'Accra',
};

export const GLOSSARY = {
  'decolonization': { term: 'Decolonization', def: 'The process by which colonies won independence from European empires, mostly between 1945 and 1975.', vi: 'phi thực dân hóa' },
  'panafricanism': { term: 'Pan-Africanism', def: 'The idea that people of African descent share a common struggle, and that Africa should unite politically and economically.', vi: 'chủ nghĩa Liên Phi' },
  'cpp': { term: 'Convention People\'s Party (CPP)', def: 'Kwame Nkrumah\'s mass party, founded in 1949 with the slogan "Self-Government Now".', vi: 'Đảng Nhân dân Công ước (CPP)' },
  'cashcrop': { term: 'Cash crop', def: 'A crop grown to sell for export, like cocoa, rather than to eat. Colonial economies often depended on just one.', vi: 'cây công nghiệp xuất khẩu' },
  'positiveaction': { term: 'Positive Action (1950)', def: 'Nkrumah\'s campaign of nonviolent strikes and boycotts against British rule, inspired partly by Gandhi.', vi: 'phong trào Hành động Tích cực' },
  'oau': { term: 'Organization of African Unity (1963)', def: 'The association of independent African states founded in Addis Ababa, which Nkrumah helped create.', vi: 'Tổ chức Thống nhất châu Phi' },
  'neocolonialism': { term: 'Neocolonialism', def: 'Nkrumah\'s word for continued control of a formally independent country through economic power, debt and trade.', vi: 'chủ nghĩa thực dân mới' },
  'yearofafrica': { term: 'Year of Africa (1960)', def: 'The year seventeen African countries won independence, most of them from France.', vi: 'Năm châu Phi' },
};

export const CAST = {
  ama: { name: 'Auntie Ama', title: 'Market queen, Makola market', look: { shirt: 0xe86a1a, pants: 0xe86a1a, robe: true, hat: 'headwrap', hatColor: 0x1f7a3a, face: 'grin', belt: 0xd4a017, skin: 0x4a2a1a }, pos: [-12, 8], face: Math.PI / 2, marker: '!' },
  host: { name: 'Kofi', title: 'Highlife trumpeter, and game show host', look: { shirt: 0xf8f8f0, pants: 0x2a2a3a, hat: 'none', face: 'grin', belt: 0x1b1b1b, skin: 0x4a2a1a }, pos: [11.4, 9], face: -Math.PI / 2, marker: null },
  quaye: { name: 'Mr. Quaye', title: 'Electrician, Public Works Department', look: { shirt: 0x5a6a7a, pants: 0x3a3a4a, hat: 'cap', hatColor: 0x3a3a4a, face: 'stern', belt: 0x1b1b1b, skin: 0x4a2a1a }, pos: [10.6, -13], face: -Math.PI / 2, marker: null },
  nkrumah: { name: 'Kwame Nkrumah', title: 'Prime Minister', look: { shirt: 0xf0ebe0, pants: 0xf0ebe0, robe: true, hat: 'cap', hatColor: 0xf8f8f0, face: 'smile', belt: 0xe8e0d0, skin: 0x4a2a1a }, pos: [0, -15.6], face: 0, marker: null },
  mlk: { name: 'Martin Luther King Jr.', title: 'American civil rights leader, guest', look: { shirt: 0x2a2a3a, pants: 0x2a2a3a, robe: true, hat: 'none', face: 'smile', belt: 0x1b1b1b, skin: 0x5a3a24 }, pos: [-6, -8], face: Math.PI / 2, marker: null },
  theodosia: { name: 'Theodosia Okoh', title: 'Designer of Ghana\'s flag', look: { shirt: 0x1f7a3a, pants: 0x1f7a3a, robe: true, hat: 'headwrap', hatColor: 0xd4a017, face: 'smile', belt: 0xc8281c, skin: 0x4a2a1a }, pos: [5, -6], face: -Math.PI / 2, marker: null },
  addo: { name: 'Mr. Addo', title: 'Ex-serviceman, Burma campaign', look: { shirt: 0x6a6a4a, pants: 0x5a5a3a, hat: 'cap', hatColor: 0x5a5a3a, face: 'beard', belt: 0x3a2a1a, skin: 0x4a2a1a }, pos: [12, 18], face: -Math.PI / 2, marker: null },
  akosua: { name: 'Akosua', title: 'Schoolgirl', look: { shirt: 0xd4a017, pants: 0x6a4a3a, robe: true, hat: 'none', face: 'grin', skin: 0x4a2a1a, hair: 'braids', hairColor: 0x1b1b1b }, pos: [-2.2, 17.4], face: 0, marker: '?' },
};

export const OBJECTIVE_START = 'Find Auntie Ama at the Makola market stalls (west).';

export const CINEMATIC = [
  { type: 'image', audio: 'audio/l8c/cine1.mp3', dur: 10.4, text: 'For over a century, Britain ruled the Gold Coast of West Africa. Once it was famous for gold, and then for the trade in enslaved people.',
    imgs: [{ file: 'Gold Coast Map 1896.jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'Map of the British Gold Coast Colony, 1896. Public domain.' }] },
  { type: 'image', audio: 'audio/l8c/cine2.mp3', dur: 9.3, text: 'By the twentieth century, its farmers grew more cocoa than any other country on Earth. But the colony\'s prices were set in London.',
    imgs: [{ file: 'The National Archives UK - CO 1069-46-5.jpg', kb: 'panRight', contain: true, bg: '#1b1b1b', credit: 'A cocoa plantation of the Gold Coast Department of Agriculture. The National Archives UK, CO 1069/46/5, Open Government Licence v1.0.' }] },
  { type: 'image', audio: 'audio/l8c/cine3.mp3', dur: 13.3, text: 'After the war, a young teacher named Kwame Nkrumah built a mass movement with one demand: Self-Government Now. The British jailed him. The people elected him anyway.',
    imgs: [{ file: 'Kwame Nkrumah (JFKWHP-AR6409-A).jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'Kwame Nkrumah, photographed in 1961. John F. Kennedy Presidential Library, public domain.' }] },
  { type: 'game', audio: 'audio/l8c/cine4.mp3', dur: 5.4, text: 'Welcome to Accra. In a few hours, this colony becomes Ghana.',
    from: [0, 26, 44], to: [0, 9, 30], look: [0, 1, 19], lookTo: [0, 1, 19] },
];

export const INTRO = [
  { title: 'Welcome to Accra', body: 'Tap <span class="term" data-k="decolonization">underlined words</span> for definitions and the Vietnamese.<br><br>The money here is the <b>West African pound</b>.', astro: 'The first colony in sub-Saharan Africa to win independence, tonight, at midnight. Every newspaper in the world has sent someone. Half of Accra is dancing already. The other half is fixing the floodlights.' },
];

export function quests(api) {
  const { say, astro, flag, artifact, objective, marker, portal, play } = api;
  return {
    async ama() {
      if (flag('ledgerDone')) { await say('ama', 'My accounts are perfect. Now go and find Kofi with his trumpet by the bandstand. You will hear him before you see him.'); return; }
      if (api.progressOf('ledger')) await say('ama', 'Back to my books? Good.');
      else {
        await say('ama', 'Auntie Ama! I am a market queen at Makola. I decide the price of every yam in this row, and tonight, everyone wants yams. When Nkrumah needed money for the party, who gave it? The market women. Before the dancing, my accounts must be perfect. Help me.');
        await astro('Market women were among the {{cpp|CPP}}\'s strongest supporters and fundraisers. This is Kakuro, from New Julfa and Petrograd: each run of squares adds up to its clue, with no digit repeated in a run.');
      }
      const r = await play('ledger');
      if (r.exited) { await say('ama', 'Go, but my books will be waiting.'); return; }
      flag('ledgerDone', true); marker('ama', null);
      artifact('A market ledger', 'A school exercise book full of neat columns: Auntie Ama\'s accounts for the week of independence.');
      await say('ama', 'Perfect! Now find Kofi at the bandstand on the east side. Follow the trumpet.');
      objective('Find Kofi, the trumpeter, at the bandstand (east).');
      marker('host', '!');
    },
    async host() {
      if (flag('ledgerDone') && !flag('quiz1Done')) {
        await say('host', 'Kofi! Second trumpet in the best highlife band in Accra. Tonight we play until the sun comes up, and the sun comes up in Ghana! Welcome to Astro\'s Time Trivia, independence night edition!');
        const r = await play('quiz1');
        if (r.exited) { await say('host', 'Leaving before the song ends? Nobody leaves before the song ends!'); return; }
        flag('quiz1Done', true); marker('host', null);
        artifact('A highlife record', 'A 78 rpm record of highlife, the dance music of West Africa\'s cities, mixing local rhythms with jazz and brass.');
        await say('host', 'Correct, correct! Now, Mr. Quaye, the electrician by the north-east floodlight, is panicking. Go and help him, or Ghana will be born in the dark!');
        objective('Find Mr. Quaye, the electrician, by the floodlight tower (north-east).');
        marker('quaye', '!');
        return;
      }
      await say('host', 'The British band is playing "God Save the Queen" for the last time tonight. We are playing after them. We are louder.');
    },
    async quaye() {
      if (flag('lightsDone')) { await say('quaye', 'Every lamp is working. The Prime Minister is at the front of the dais. Go!'); return; }
      if (!flag('quiz1Done')) { await say('quaye', 'Quaye. Electrician. Busy. Very, very busy.'); return; }
      if (api.progressOf('lights')) await say('quaye', 'Back to the lamps? Good.');
      else {
        await say('quaye', 'Quaye, Public Works. At midnight the Union Jack comes down and Ghana\'s flag goes up, in front of the whole world\'s cameras. Every corner of this ground must be lit. But if two lamps face each other, the glare will blind the photographers. Help me place them.');
        await astro('Light Up again, from Istanbul and London: light every square, no two lamps in sight of each other, and numbers count the lamps beside a block.');
      }
      const r = await play('lights');
      if (r.exited) { await say('quaye', 'Go! But come back. Midnight does not wait.'); return; }
      flag('lightsDone', true); marker('quaye', null);
      artifact('A light bulb', 'A spare floodlight bulb from the Old Polo Ground, where the flag of Ghana was raised at midnight.');
      await say('quaye', 'Done! The Prime Minister is waiting at the front of the dais. Go and meet him.');
      objective('Meet Kwame Nkrumah at the front of the dais (north).');
      marker('nkrumah', '!');
    },
    async nkrumah() {
      if (flag('finalDone')) { await say('nkrumah', 'Go well. Ghana is free. Now Africa must be free.'); return; }
      if (!flag('lightsDone')) { await say('nkrumah', 'Nkrumah. Forgive me, I am going over my speech one more time.'); return; }
      if (!flag('kTalked')) {
        flag('kTalked', true);
        await say('nkrumah', 'Kwame Nkrumah. Eight years ago they called me a troublemaker. Six years ago I was in James Fort prison when my party won the election. Tonight I will tell our people that Ghana is free forever. But our independence means nothing unless it is linked to the freedom of the whole of Africa.');
        await astro('That was his {{panafricanism|pan-Africanist}} vision. By 1960, the {{yearofafrica|Year of Africa}}, seventeen more African countries were independent. But new states inherited borders drawn by Europeans, economies built on one {{cashcrop|cash crop}}, and the pressures of the Cold War. Nkrumah grew more authoritarian, made Ghana a one-party state, and was overthrown by the army in 1966 while he was abroad.');
        await say('nkrumah', 'So, before midnight: what have you learned?');
      }
      const r = await play('final');
      if (r.exited) { await say('nkrumah', 'Go, then, and come back before midnight.'); return; }
      flag('finalDone', true); marker('nkrumah', null);
      artifact('A black star badge', 'An enamel badge with the black star of Ghana, the "lodestar of African freedom", sold on independence night.');
      await astro('Accra complete. At midnight, Nkrumah told the crowd that the battle had ended at long last, and that Ghana was free forever. Next: Havana, October 1962, where the Cold War comes within days of nuclear war. The portal is south.');
      objective('Walk south to the time portal.');
      portal();
    },
    async mlk() {
      await say('mlk', 'Martin Luther King. My wife Coretta and I came from Montgomery, Alabama, to see this. A year ago we were boycotting segregated buses. Tonight I am watching a colony become a nation. The struggles are connected. No people ever won their freedom by waiting politely for it.');
      await astro('He really was there, and he went home and preached about it. Gandhi\'s methods reached Nkrumah\'s {{positiveaction|Positive Action}} campaign and King\'s movement too. Nonviolent resistance crossed oceans.');
    },
    async theodosia() {
      await say('theodosia', 'Theodosia Okoh. I am a teacher and a painter, and I designed the flag. Red for the blood of those who died for independence, gold for our wealth, green for our forests and farms. And the black star in the middle, for African freedom.');
      await astro('Ghana\'s red, gold and green, from Ethiopia\'s old flag, inspired the flags of many new African nations after it. Symbols travel too.');
    },
    async addo() {
      await say('addo', 'Addo. I fought for the King in Burma, against the Japanese. When we came home in 1948, we marched to the Governor\'s castle at Christiansborg to ask for the pensions we were promised. The police opened fire. Three of us were killed. That is when the whole town rose up.');
      await astro('The Christiansborg Cross-Roads shooting of 1948 sparked riots across the Gold Coast and turned many people toward independence. Soldiers who had fought for the empire in World War II came home asking why they were still not free.');
    },
    async akosua() {
      if (flag('huntDone')) { await say('akosua', 'All five! My teacher says we will learn Ghana\'s history now, not England\'s. Starting tomorrow!'); return; }
      if (flag('huntStarted')) { await say('akosua', `You have found ${api.inventionsFound()} of 5! Use the radar. More bars means closer!`); return; }
      marker('akosua', null);
      await say('akosua', 'I am collecting things for our school independence display. Five things! They are somewhere around the Polo Ground. Help me find them?');
      await astro('Radar on. Five pieces of a new nation.');
      flag('huntStarted', true);
      api.startHunt();
    },
  };
}

export const QUIZ1 = {
  title: 'Accra Round 1 · The Gold Coast',
  subtitle: 'Live from the bandstand at the Old Polo Ground, 5 March 1957',
  time: 25,
  friend: { name: 'Auntie Ama' },
  questions: [
    { q: 'Which country ruled the Gold Coast before 1957?', options: [{ t: 'France, from its base at Dakar in Senegal' }, { t: 'Britain', ok: true }, { t: 'Portugal, which had built Elmina castle' }, { t: 'Belgium, as part of its Congo colony' }], why: 'A British colony since the 1800s.' },
    { q: 'Which export crop made the Gold Coast the world leader by the 1920s?', options: [{ t: 'Coffee from the northern hills' }, { t: 'Cocoa', ok: true }, { t: 'Cotton from irrigated river valleys' }, { t: 'Rubber from large British-owned plantations' }], why: 'A classic {{cashcrop|cash crop}} economy.' },
    { q: 'What was the CPP\'s famous slogan?', options: [{ t: '"Workers of the world, unite"' }, { t: '"Self-Government Now"', ok: true }, { t: '"Peace, land and bread"' }, { t: '"Liberty, equality, fraternity"' }], why: 'The {{cpp|CPP}}, founded in 1949.' },
    { q: 'What was Nkrumah\'s "Positive Action" campaign of 1950?', options: [{ t: 'Nonviolent strikes and boycotts against British rule', ok: true }, { t: 'An armed uprising in the forests of Ashanti' }, { t: 'A program to build new schools and hospitals with British money' }, { t: 'A plan to make Ghana part of Nigeria' }], why: '{{positiveaction|Positive Action}}, inspired partly by Gandhi.' },
    { q: 'How did World War II help the independence movement?', options: [{ t: 'Returning African soldiers demanded rights, and Britain was weakened', ok: true }, { t: 'Germany invaded the Gold Coast and freed it from British control in 1942' }, { t: 'The colony was given independence as a reward for fighting in 1945' }, { t: 'It had no effect at all on African politics' }], why: 'Ex-servicemen were at the center of the 1948 protests.' },
    { q: 'What did Nkrumah do in 1951 while still in prison?', options: [{ t: 'He wrote a constitution that Britain rejected' }, { t: 'His party won the general election', ok: true }, { t: 'He escaped to Liberia and formed a government in exile there' }, { t: 'He was crowned king of Ashanti' }], why: 'The British governor released him to lead the government.' },
    { q: 'What were market women\'s role in the CPP?', options: [{ t: 'They were key supporters, organizers and fundraisers', ok: true }, { t: 'They were banned from politics' }, { t: 'They opposed the party because it threatened to close the markets' }, { t: 'They ran the British colonial police' }], why: 'Women traders were a political force in Accra.' },
    { q: 'What does the black star on Ghana\'s flag represent?', options: [{ t: 'The night sky over Accra on 6 March' }, { t: 'African freedom', ok: true }, { t: 'The British Commonwealth and the Queen' }, { t: 'A star that guided sailors along the Gold Coast to the castles' }], why: 'The "lodestar of African freedom".' },
  ],
};

export const QUIZ_FINAL = {
  title: 'Accra Grand Final · Africa Rising',
  subtitle: 'Live from the dais at the Old Polo Ground, with Kwame Nkrumah',
  time: 30,
  friend: { name: 'Martin Luther King Jr.' },
  questions: [
    { q: 'What is pan-Africanism?', options: [{ t: 'The belief that Africans should unite in a common struggle', ok: true }, { t: 'A British plan to govern all of its African colonies from one capital' }, { t: 'A trade agreement with France' }, { t: 'A religious movement from Egypt that spread south along the Nile' }], why: '{{panafricanism|Pan-Africanism}}: Garvey, Du Bois, Nkrumah.' },
    { q: 'Which BEST compares Ghana\'s independence with Algeria\'s?', options: [{ t: 'Both won independence through long, bloody wars against settler populations' }, { t: 'Ghana negotiated through elections and protest; Algeria fought a war', ok: true }, { t: 'Neither had any nationalist movement at all before independence' }, { t: 'Both were freed by the United Nations in the same year' }], why: 'Algeria had about a million French settlers; the Gold Coast had very few.' },
    { q: 'Why was 1960 called the "Year of Africa"?', options: [{ t: 'Seventeen African countries won independence', ok: true }, { t: 'Africa hosted the Olympic Games for the first time' }, { t: 'The UN moved its headquarters to Addis Ababa in Ethiopia' }, { t: 'The last European settlers left the continent' }], why: '{{yearofafrica|1960}}: most of France\'s African colonies became independent.' },
    { q: 'What problem did many new African states inherit from colonialism?', options: [{ t: 'Borders drawn by Europeans and economies built on one or two exports', ok: true }, { t: 'Too many universities and too many trained doctors, engineers and civil servants for the jobs available' }, { t: 'Industrial economies that produced more than they could sell' }, { t: 'Too many factories and too few farms to feed their growing cities' }], why: 'The colonial economic structure outlived colonial rule.' },
    { q: 'What did Nkrumah mean by "neocolonialism"?', options: [{ t: 'Control of a formally independent country through economic power', ok: true }, { t: 'A new style of colonial architecture, built in concrete' }, { t: 'The return of British troops and governors to Ghana in 1960, at the government\'s request' }, { t: 'A plan to build new colonies on the Moon' }], why: '{{neocolonialism|Neocolonialism}}: a key idea of Topic 8.6.' },
    { q: 'How did the Cold War affect newly independent African states?', options: [{ t: 'The superpowers competed for their loyalty with aid, arms and sometimes intervention', ok: true }, { t: 'Africa was completely ignored by both superpowers, which cared only about Europe and Asia' }, { t: 'Every African state joined NATO' }, { t: 'It ended colonial borders everywhere' }], why: 'In the Congo in 1960 to 1961, Cold War rivalry fed a civil war.' },
    { q: 'Which organization did Nkrumah help found in 1963?', options: [{ t: 'The Organization of African Unity', ok: true }, { t: 'The European Economic Community, with France and West Germany' }, { t: 'NATO' }, { t: 'The League of Nations' }], why: 'The {{oau|OAU}}, in Addis Ababa.' },
    { q: 'What happened to Nkrumah\'s government in 1966?', options: [{ t: 'It was overthrown by a military coup while he was abroad', ok: true }, { t: 'It won a landslide victory in free multiparty elections and stayed in power' }, { t: 'Britain took the country back' }, { t: 'It lost a free election to a party backed by Britain' }], why: 'Many new states saw coups and one-party rule in the 1960s.' },
    { source: { h: 'Source: Kwame Nkrumah, independence speech, midnight, 6 March 1957 (paraphrased)', text: 'At long last the battle has ended, and Ghana, our beloved country, is free forever. But our independence is meaningless unless it is linked up with the total liberation of the African continent.' }, q: 'What is Nkrumah\'s main point in the second sentence?', options: [{ t: 'Ghana\'s freedom should help win freedom for all of Africa', ok: true }, { t: 'Ghana should now conquer its neighbors and build an empire of its own' }, { t: 'Independence was a mistake' }, { t: 'Ghana should rejoin the British Empire as soon as the celebrations are over' }], why: 'Pan-Africanism, in one sentence.' },
    { source: { h: 'Same source', text: '"...linked up with the total liberation of the African continent."' }, q: 'Which development after 1957 BEST supports Nkrumah\'s hope?', options: [{ t: 'Most of Africa won independence within the next two decades', ok: true }, { t: 'Ghana became a British colony again in 1960 after a referendum' }, { t: 'All African states united into one country, with its capital at Accra, by the year 1965' }, { t: 'Europe colonized South America instead' }], why: 'Though full unity, as he wanted, never came.' },
  ],
};

export function journal(state) {
  const f = state.flags;
  return [
    { done: f.ledgerDone, started: true, name: 'Big puzzle: The Market Ledger', hint: 'Auntie Ama, at the Makola stalls (west).', game: 'ledger' },
    { done: f.quiz1Done, started: f.ledgerDone, name: 'Game show: Accra Round 1', hint: f.ledgerDone ? 'Kofi, at the bandstand (east).' : 'Locked.', game: 'quiz1' },
    { done: f.lightsDone, started: f.quiz1Done, name: 'Big puzzle: Midnight at the Polo Ground', hint: f.quiz1Done ? 'Mr. Quaye, by the floodlight tower (north-east).' : 'Locked.', game: 'lights' },
    { done: f.finalDone, started: f.lightsDone, name: 'Game show: Accra Grand Final', hint: f.lightsDone ? 'Kwame Nkrumah, at the dais (north).' : 'Locked.', game: 'final' },
  ];
}
export const RESULTS = [['ledger', 'The Market Ledger'], ['quiz1', 'Time Trivia Round 1'], ['lights', 'Midnight at the Polo Ground'], ['final', 'Accra Grand Final']];
export const LEARNED = 'The Gold Coast was a {{cashcrop|cash-crop}} colony built on cocoa. After World War II, Kwame Nkrumah\'s {{cpp|CPP}} used {{positiveaction|Positive Action}} and elections to win independence in 1957, a model for {{decolonization|decolonization}} across the continent and the {{yearofafrica|Year of Africa}}. Nkrumah championed {{panafricanism|pan-Africanism}} and the {{oau|OAU}}, and warned of {{neocolonialism|neocolonialism}}, but new states faced colonial borders, one-crop economies and Cold War pressure.';

export const INVENTIONS = [
  { id: 'cocoa', name: 'A cocoa pod', ic: '🫘', pos: [-22, 20], text: 'Cocoa came to the Gold Coast in 1879, brought by Tetteh Quarshie. Within forty years the colony was the world\'s biggest producer.' },
  { id: 'radio', name: 'A radio', ic: '📻', pos: [22, -6], text: 'Radio carried the independence ceremony live. Across the colony, people gathered around sets to hear the midnight speech.' },
  { id: 'kente', name: 'A strip of kente', ic: '🧵', pos: [-18, -18], text: 'Kente, woven in narrow strips by Asante and Ewe weavers, became a symbol of African pride worn far beyond Ghana.' },
  { id: 'newspaper', name: 'The Accra Evening News', ic: '📰', pos: [20, 22], text: 'Nkrumah\'s own newspaper, founded in 1948, spread the call for "Self-Government Now".' },
  { id: 'stamp', name: 'An independence stamp', ic: '📮', pos: [-4, -26], text: 'Gold Coast stamps were overprinted "Ghana Independence 6th March 1957" for the first day of the new nation.' },
];
export const HUNT_HINT = 'Akosua, the schoolgirl, near the portal path on the south side.';
export const HUNT_DONE = { artifact: ['Pieces of a new nation', 'A cocoa pod, a radio, kente, a newspaper and a stamp: the economy, the news, the culture, the politics and the symbols of Ghana\'s independence.'], kid: 'akosua', bubble: 'All five! Akosua will want to see these. Go and tell her.' };
