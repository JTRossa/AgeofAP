// Level 7 · City 3: Shanghai, late October 1937
// AP World History: Modern, Topic 7.6 Causes of World War II (Japanese expansion in Asia) and 7.8 Mass Atrocities
// (the Nanjing Massacre), with links to the bombing of civilians and the safe zones that tried to protect them.
// Structure: opening film → 2 big puzzles (Red Cross Supplies, The Safe Zone) + 2 game shows, plus the hunt.
import { buildShanghai } from './shanghai-world.js';
import { redCrossSupplies, safeZone } from '../puzzles34.js';
import { quizShow } from '../quizshow.js';

export const buildWorld = buildShanghai;
export const MUSIC = { intro: 'audio/music/shanghai-intro.mp3', walk: 'audio/music/shanghai-walk.mp3' };
export const VOICES = { chen: 440, host: 230, jacquinot: 250, wong: 300, yang: 480, liu: 260, xiaobao: 520 };
export const LOWER = ['sinojapanese', 'refugee', 'nationalists', 'manchuria'];
export const NEXT = null;
export const START_HINT = 'The <b>!</b> marks your mission. Chen Lan, a nurse, is outside the Red Cross station on the east side.';
export const GAMES = { aid: p => redCrossSupplies(p), zone: p => safeZone(p), quiz1: () => quizShow(QUIZ1), final: () => quizShow(QUIZ_FINAL) };
export const GAME_NAMES = { aid: 'Red Cross Supplies', zone: 'The Safe Zone', quiz1: 'Time Trivia: Shanghai Round 1', final: 'History Lesson: Shanghai Final' };

export const WARDROBE = [
  { id: 'qipao', name: 'City clothes', note: 'A long qipao dress or a scholar\'s gown with a felt hat. The fashion of Shanghai in the 1930s, the most modern city in Asia.', boy: { shirt: 0x2a3a4a, pants: 0x2a3a4a, robe: true, belt: 0x1b1b1b, hat: 'cap', hatColor: 0x3a3a3a }, girl: { shirt: 0x1f4a6a, pants: 0x1f4a6a, robe: true, belt: 0x1b1b1b, hat: 'none', hair: 'bun' } },
  { id: 'scout', name: 'Scout uniform', note: 'Khaki shirt, shorts and a neckerchief. Chinese Boy and Girl Scouts carried messages, food and wounded people during the battle.', boy: { shirt: 0x9a8a5a, pants: 0x7a6a4a, belt: 0x3a2a1a, hat: 'cap', hatColor: 0x7a6a4a }, girl: { shirt: 0x9a8a5a, pants: 0x7a6a4a, belt: 0x3a2a1a, hat: 'none', hair: 'braids' } },
  { id: 'worker', name: 'Dockworker', note: 'A cotton jacket and trousers. Shanghai\'s docks and mills employed hundreds of thousands of workers, many of them migrants from the countryside.', boy: { shirt: 0x3a4a6a, pants: 0x2a2a3a, belt: 0x1b1b1b, hat: 'cap', hatColor: 0x2a2a3a }, girl: { shirt: 0x3a4a6a, pants: 0x2a2a3a, belt: 0x1b1b1b, hat: 'headwrap', hatColor: 0x3a4a6a } },
];

export const LEVEL = {
  id: 'L7-shanghai',
  title: 'Level 7 · Global Conflict',
  place: 'Shanghai, China · late October 1937',
  currency: { name: 'fabi', label: 'Chinese fabi notes', glyph: '元', note: 'Fabi, "legal tender": the paper yuan the Nationalist government introduced in 1935. War would soon send its value tumbling.', rate: 1 },
  start: { x: 0, z: 19 },
  artifactsTotal: 5,
  cityName: 'Shanghai',
};

export const GLOSSARY = {
  'sinojapanese': { term: 'Second Sino-Japanese War (1937 to 1945)', def: 'Japan\'s full-scale invasion of China, which began in July 1937 and merged into World War II.', vi: 'Chiến tranh Trung-Nhật lần thứ hai' },
  'refugee': { term: 'Refugee', def: 'A person forced to flee their home because of war, persecution or disaster.', vi: 'người tị nạn' },
  'nationalists': { term: 'Nationalists (Guomindang)', def: 'The ruling party of the Republic of China, led by Chiang Kai-shek. They fought both Japan and the Chinese Communists.', vi: 'Quốc Dân Đảng' },
  'manchuria': { term: 'Manchuria (1931)', def: 'The region of northeast China that Japan seized in 1931 and turned into a puppet state, Manchukuo.', vi: 'Mãn Châu' },
  'unitedfront': { term: 'Second United Front', def: 'The uneasy alliance of the Nationalists and the Communists against Japan, agreed in 1936 and 1937.', vi: 'Mặt trận Thống nhất lần thứ hai' },
  'nanjing': { term: 'Nanjing Massacre (1937 to 1938)', def: 'After capturing Nanjing, China\'s capital, in December 1937, Japanese troops murdered huge numbers of prisoners and civilians and raped tens of thousands of women.', vi: 'Thảm sát Nam Kinh' },
  'coprosperity': { term: 'Greater East Asia Co-Prosperity Sphere', def: 'Japan\'s name for the empire it built in Asia from 1940, claiming to free Asians from Western rule while exploiting them.', vi: 'Khối Thịnh vượng chung Đại Đông Á' },
  'leagueofnations': { term: 'League of Nations', def: 'The international body set up after World War I. It condemned Japan over Manchuria, and Japan simply left in 1933.', vi: 'Hội Quốc Liên' },
};

export const CAST = {
  chen: { name: 'Chen Lan', title: 'Volunteer nurse', look: { shirt: 0xf0ebe0, pants: 0xf0ebe0, robe: true, hat: 'headwrap', hatColor: 0xf0ebe0, face: 'worried', belt: 0xc8281c, hair: 'bun' }, pos: [7.4, 6], face: -Math.PI / 2, marker: '!' },
  host: { name: 'Old Zhang', title: 'Rickshaw puller, and game show host', look: { shirt: 0x5a6a7a, pants: 0x3a3a3a, hat: 'cap', hatColor: 0x8a7a5a, face: 'grin', belt: 0x1b1b1b }, pos: [-4, 12], face: Math.PI / 2, marker: null },
  jacquinot: { name: 'Father Robert Jacquinot', title: 'French Jesuit, Red Cross committee', look: { shirt: 0x1b1b1b, pants: 0x1b1b1b, robe: true, hat: 'none', face: 'beard', belt: 0x1b1b1b, hairColor: 0x9a9a9a }, pos: [-9, 10.4], face: Math.PI / 2, marker: null },
  wong: { name: 'H. S. "Newsreel" Wong', title: 'News photographer', look: { shirt: 0x6a5a4a, pants: 0x4a4a4a, hat: 'cap', hatColor: 0x4a4a4a, face: 'smile', belt: 0x3a2a1a }, pos: [14, -4], face: -Math.PI / 2, marker: null },
  yang: { name: 'Yang Huimin', title: 'Girl Scout, age 22', look: { shirt: 0x9a8a5a, pants: 0x7a6a4a, hat: 'none', face: 'smile', belt: 0x3a2a1a, hair: 'braids' }, pos: [2.4, -6], face: 0, marker: null },
  liu: { name: 'Mr. Liu', title: 'Factory owner', look: { shirt: 0x3a3a4a, pants: 0x2a2a2e, robe: true, hat: 'cap', hatColor: 0x2a2a2e, face: 'stern', belt: 0x1b1b1b }, pos: [7, -5], face: 0, marker: null },
  xiaobao: { name: 'Xiaobao', title: 'Newspaper boy', look: { shirt: 0x6a4a3a, pants: 0x3a3a42, hat: 'cap', hatColor: 0x3a3a42, face: 'grin' }, pos: [-2.2, 17.4], face: 0, marker: '?' },
};

export const OBJECTIVE_START = 'Find Chen Lan, the nurse, outside the Red Cross station (east).';

export const CINEMATIC = [
  { type: 'image', audio: 'audio/l7c/cine1.mp3', dur: 12.9, text: 'China, 1937. Japan has already taken Manchuria. On the seventh of July, a clash at the Marco Polo Bridge near Beijing becomes a full-scale war.',
    imgs: [{ file: 'Marco Polo Bridge air view.PNG', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'Japanese reconnaissance photograph of the Marco Polo Bridge and Wanping, 1937. Public domain.' }] },
  { type: 'image', audio: 'audio/l7c/cine2.mp3', dur: 11.2, text: 'In August the war reaches Shanghai, China\'s greatest port. Its foreign settlements were glittering and modern. Now the city becomes a battlefield.',
    imgs: [{ file: 'Shanghai 1928 Bund Cenotaph.jpeg', kb: 'panRight', contain: true, bg: '#1b1b1b', credit: 'The Bund, Shanghai, 1928. Public domain.' }] },
  { type: 'image', audio: 'audio/l7c/cine3.mp3', dur: 11.0, text: 'Japanese planes bomb the city. A photograph of a baby crying in the ruins of the South Station is seen by millions of people around the world.',
    imgs: [{ file: 'Bloody Saturday, Shanghai.jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'H. S. Wong, "Bloody Saturday", Shanghai South Station, 28 August 1937. Public domain.' }] },
  { type: 'image', audio: 'audio/l7c/cine4.mp3', dur: 13.4, text: 'After three months, the Chinese army is retreating. A few hundred soldiers stay behind in the Sihang Warehouse to cover the retreat, in full view of the foreign settlement.',
    imgs: [{ file: 'Sihang 1937.jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'The Sihang Warehouse during the battle, October 1937. Public domain.' }] },
  { type: 'game', audio: 'audio/l7c/cine5.mp3', dur: 4.5, text: 'Welcome to Shanghai, on the banks of Suzhou Creek.',
    from: [0, 26, 44], to: [0, 9, 30], look: [0, 1, 19], lookTo: [0, 1, 19] },
];

export const INTRO = [
  { title: 'Welcome to Shanghai', body: 'Tap <span class="term" data-k="sinojapanese">underlined words</span> for definitions and the Vietnamese.<br><br>The money here is the Chinese <b>fabi</b>, the paper yuan.', astro: 'Most Americans and Europeans say World War Two began in 1939. In China it began in 1937, and for many Chinese people, in 1931. This city will show you why. I will keep the jokes for the living, and be serious about the dead.' },
];

export function quests(api) {
  const { say, astro, flag, artifact, objective, marker, portal, play } = api;
  return {
    async chen() {
      if (flag('aidDone')) { await say('chen', 'The truck is gone. Old Zhang, the rickshaw puller on the main road, wants to see you. He will not stop talking until you do.'); return; }
      if (api.progressOf('aid')) await say('chen', 'Back to the loading? Good.');
      else {
        await say('chen', 'Chen Lan. I was a student at the medical college until August. Now I am a nurse, because everyone is a nurse. Zhabei, across the creek, is on fire. Half a million people have run into the Settlement with nothing. Help me load the Red Cross truck. We cannot take everything.');
        await astro('By the end of 1937 Shanghai held well over a million {{refugee|refugees}}. It is the knapsack puzzle from the Silk Roads: the best value that fits in the space you have.');
      }
      const r = await play('aid');
      if (r.exited) { await say('chen', 'Go, then. The line will still be here.'); return; }
      flag('aidDone', true); marker('chen', null);
      artifact('A Red Cross armband', 'A white cotton armband with a red cross, worn by volunteer nurses and stretcher bearers in Shanghai.');
      await say('chen', 'Thank you. Take this armband; it may keep you safe. Old Zhang is waiting on the main road, by his rickshaw.');
      objective('Find Old Zhang, the rickshaw puller, on the main road (north of the portal).');
      marker('host', '!');
    },
    async host() {
      if (flag('aidDone') && !flag('quiz1Done')) {
        await say('host', 'Old Zhang! Thirty years pulling rich people round the Bund. Tonight the rich people are leaving on ships and I have nothing to pull. So: welcome to Astro\'s Time Trivia! The only free ride in Shanghai.');
        const r = await play('quiz1');
        if (r.exited) { await say('host', 'Running already? Good legs. You should pull a rickshaw.'); return; }
        flag('quiz1Done', true); marker('host', null);
        artifact('A rickshaw licence', 'A tin licence plate for a Shanghai rickshaw. Tens of thousands of men pulled rickshaws in the 1930s, one of the hardest jobs in the city.');
        await say('host', 'Not bad! Father Jacquinot, the priest by the tents, is looking for clever people. One arm, two languages, and nobody says no to him.');
        objective('Find Father Jacquinot by the refugee tents (west).');
        marker('jacquinot', '!');
        return;
      }
      await say('host', 'In Shanghai, the British, the French, the Americans and the Japanese all have their own police. Nobody asked the Chinese.');
    },
    async jacquinot() {
      if (flag('zoneDone')) { await say('jacquinot', 'The shelters are marked. Now go to the creek. A Girl Scout called Yang Huimin has done something very brave tonight.'); return; }
      if (!flag('quiz1Done')) { await say('jacquinot', 'Jacquinot. Forgive me, there are ten thousand people to feed before dark.'); return; }
      if (api.progressOf('zone')) await say('jacquinot', 'Back to the map? Good.');
      else {
        await say('jacquinot', 'Robert Jacquinot. I lost this arm in an accident, not in a war, so do not make me a hero. Listen. The French Concession has shut its gates. I am asking both the Chinese and the Japanese commanders to leave part of the old city alone: a zone only for civilians. If they agree, I must divide it into shelters, fast.');
        await astro('He did it. The Jacquinot Safe Zone opened in November 1937 and sheltered around a quarter of a million people. This is the Shikaku puzzle from Tenochtitlan: every rectangle holds one number, and that number is its size.');
      }
      const r = await play('zone');
      if (r.exited) { await say('jacquinot', 'Then go, and come back. We have no time, but we have to make some.'); return; }
      flag('zoneDone', true); marker('jacquinot', null);
      artifact('A Safe Zone pass', 'A paper pass with a red seal, letting a family into the Jacquinot Zone in the old Chinese city.');
      await say('jacquinot', 'Thank you. Now go to the creek, by the sandbags. There is someone there you must meet.');
      objective('Meet Yang Huimin by the sandbags on Suzhou Creek (north).');
      marker('yang', '!');
    },
    async yang() {
      if (flag('finalDone')) { await say('yang', 'The flag is still flying. Remember them.'); return; }
      if (!flag('zoneDone')) { await say('yang', 'Not now. I am watching the warehouse.'); return; }
      if (!flag('yTalked')) {
        flag('yTalked', true);
        await say('yang', 'Yang Huimin, of the Girl Scouts. Last night I crossed the creek to the warehouse with a flag wrapped round my body. This morning the soldiers raised it on the roof, and the whole Settlement cheered. They are a few hundred. The newspapers call them the Eight Hundred Heroes, so the Japanese will think there are more.');
        await astro('The defenders held out from 26 October to 1 November, then withdrew into the Settlement. Serious note now. Shanghai fell in November. In December the Japanese army took the capital, Nanjing, and for six weeks murdered prisoners and civilians and raped tens of thousands of women: the {{nanjing|Nanjing Massacre}}. Estimates of the dead range from tens of thousands to over 300,000. A few foreigners, among them John Rabe and Minnie Vautrin, ran a safety zone in Nanjing modeled on Jacquinot\'s. In all, the war killed somewhere between 14 and 20 million Chinese people.');
        await say('yang', 'You know what is coming, don\'t you? Then remember it. A test.');
      }
      const r = await play('final');
      if (r.exited) { await say('yang', 'Go. I will keep watching.'); return; }
      flag('finalDone', true); marker('yang', null);
      artifact('A small Chinese flag', 'A flag of the Republic of China, like the one Yang Huimin carried across Suzhou Creek to the Sihang Warehouse.');
      await astro('Shanghai complete. Japan\'s empire wanted land, oil and raw materials, and it was willing to bomb cities to get them. In 1938, thousands of Jewish refugees from Nazi Germany will find safety right here in Shanghai, one of the few places that would take them. Next: London, 1940, under the bombs. The portal is south.');
      objective('Walk south to the time portal.');
      portal();
    },
    async wong() {
      await say('wong', 'Wong Hai-sheng. Everyone calls me Newsreel. I work for the American newsreels. In August I filmed the South Station after the bombing. One frame, a baby crying on the tracks, has gone round the world.');
      await astro('His photograph ran in Life magazine in October 1937 and turned American opinion sharply against Japan. Japanese nationalists said it was staged; historians generally accept it was real. Photographs are sources too: ask who took them, for whom, and why.');
    },
    async liu() {
      await say('liu', 'Liu. I own a cotton mill. Owned. The government says move the machines inland, up the Yangtze, a thousand miles to Chongqing. On boats. Under bombs. It is madness. I am doing it.');
      await astro('Hundreds of factories were taken apart and shipped into the interior, and the Nationalist government moved its capital to Chongqing. China traded space for time, and refused to surrender for eight years.');
    },
    async xiaobao() {
      if (flag('huntDone')) { await say('xiaobao', 'All five! Extra, extra! I will sell your story for one copper.'); return; }
      if (flag('huntStarted')) { await say('xiaobao', `You have found ${api.inventionsFound()} of 5! Use the radar. More bars means closer!`); return; }
      marker('xiaobao', null);
      await say('xiaobao', 'Papers! Shen Bao! Five things got dropped all over the Settlement when the shells came. Help me find them?');
      await astro('Radar on. Five pieces of a city at war.');
      flag('huntStarted', true);
      api.startHunt();
    },
  };
}

export const QUIZ1 = {
  title: 'Shanghai Round 1 · Japan Expands',
  subtitle: 'Live from a rickshaw on the Bund, October 1937',
  time: 25,
  friend: { name: 'Chen Lan' },
  questions: [
    { q: 'Which region of China did Japan seize in 1931?', options: [{ t: 'Manchuria', ok: true }, { t: 'Tibet and Xinjiang' }, { t: 'Hong Kong, from Britain' }, { t: 'Taiwan, for the first time' }], why: '{{manchuria|Manchuria}}, made into the puppet state of Manchukuo.' },
    { q: 'How did the League of Nations respond to the Manchuria invasion?', options: [{ t: 'It sent a League army to defend China\'s borders' }, { t: 'It condemned Japan, and Japan left the League', ok: true }, { t: 'It gave Japan a mandate to govern the region' }, { t: 'It ignored the invasion and never discussed it' }], why: 'Words without force. {{leagueofnations|The League}} was weak.' },
    { q: 'What event in July 1937 began full-scale war between Japan and China?', options: [{ t: 'The Marco Polo Bridge Incident', ok: true }, { t: 'The Japanese bombing of Pearl Harbor' }, { t: 'The Boxer Rebellion in Beijing' }, { t: 'The Communists\' Long March' }], why: 'The clash near Beijing on 7 July 1937.' },
    { q: 'Who led China\'s Nationalist government in 1937?', options: [{ t: 'Mao Zedong, the Communist leader' }, { t: 'Sun Yat-sen, founder of the republic' }, { t: 'Chiang Kai-shek', ok: true }, { t: 'Puyi, the last emperor' }], why: '{{nationalists|The Nationalists}}. Sun Yat-sen had died in 1925.' },
    { q: 'Why did Japan want an empire in Asia?', options: [{ t: 'To get raw materials and markets its islands lacked', ok: true }, { t: 'To spread communism across East Asia as fast as possible' }, { t: 'To protect China from Britain and France' }, { t: 'Its population was falling fast' }], why: 'Industrial Japan needed oil, iron, coal and rubber.' },
    { q: 'What was the Second United Front?', options: [{ t: 'A Japanese alliance with Germany and Italy' }, { t: 'An alliance of Nationalists and Communists against Japan', ok: true }, { t: 'A union of Chinese dockworkers in Shanghai' }, { t: 'An alliance of Britain, France and the US in Asia, aimed at Japan' }], why: '{{unitedfront|The Second United Front}}, never fully trusted on either side.' },
    { q: 'Why did so many refugees flee into the International Settlement?', options: [{ t: 'Japan had not yet attacked the foreign-run areas', ok: true }, { t: 'It was the only place in the city with any food or water left' }, { t: 'The Nationalists ordered all civilians to go there' }, { t: 'It was legally outside China' }], why: 'Japan was not yet at war with Britain, France or the US.' },
    { q: 'Which country also signed the Anti-Comintern Pact with Japan in 1936?', options: [{ t: 'The Soviet Union' }, { t: 'The United States' }, { t: 'France' }, { t: 'Nazi Germany', ok: true }], why: 'Against the Communist International. Italy joined in 1937.' },
  ],
};

export const QUIZ_FINAL = {
  solemn: true,
  title: 'Shanghai Final Lesson · War in Asia',
  subtitle: 'On the banks of Suzhou Creek, with Yang Huimin',
  time: 30,
  friend: { name: 'Father Jacquinot' },
  questions: [
    { q: 'Which BEST explains Japanese expansion in the 1930s?', options: [{ t: 'Militarists wanted resources, and the Depression hit Japanese trade hard', ok: true }, { t: 'China had invaded Japan first, in 1929' }, { t: 'The League of Nations asked Japan to restore order across China and Korea' }, { t: 'Japan had become a communist state that wanted to spread revolution' }], why: 'Causation: economic crisis plus militarism.' },
    { q: 'What was the Nanjing Massacre?', options: [{ t: 'A Chinese victory over Japan in December 1937' }, { t: 'Mass murder and rape of Chinese civilians and prisoners by Japanese troops', ok: true }, { t: 'A great flood on the Yangtze River that drowned the city of Nanjing and much of the surrounding countryside' }, { t: 'A riot by foreign residents of Shanghai in 1937' }], why: '{{nanjing|Nanjing}}, December 1937 to January 1938. Topic 7.8: mass atrocities.' },
    { q: 'How did China keep fighting after losing its coastal cities?', options: [{ t: 'It surrendered in 1938, then rose up again in 1944' }, { t: 'Britain and France sent large armies to defend the Chinese coast' }, { t: 'It moved its government and factories inland to Chongqing', ok: true }, { t: 'It made a treaty with Japan' }], why: 'Trading space for time.' },
    { q: 'What did Japan call its empire in Asia from 1940?', options: [{ t: 'The Greater East Asia Co-Prosperity Sphere', ok: true }, { t: 'The Union of Free Asian Peoples' }, { t: 'The Pacific Commonwealth of Nations' }, { t: 'The Rising Sun League of Asian Empires' }], why: '{{coprosperity|"Co-Prosperity"}}: a slogan of liberation hiding conquest.' },
    { q: 'Which BEST compares Japanese and Italian expansion in the 1930s?', options: [{ t: 'Both were stopped quickly when the League of Nations sent an international army' }, { t: 'Both were communist revolutions' }, { t: 'Both happened only after 1941, once the US had entered the war' }, { t: 'Both attacked weaker states and the League failed to stop them', ok: true }], why: 'Manchuria (1931) and Ethiopia (1935).' },
    { q: 'What made Japan attack the United States in 1941?', options: [{ t: 'A US oil embargo threatened Japan\'s war in China', ok: true }, { t: 'The US had invaded Manchuria and Korea' }, { t: 'Germany ordered Japan to attack, under the terms of their alliance' }, { t: 'The United States declared war on Germany first' }], why: 'Oil, and the war in China, led to Pearl Harbor.' },
    { q: 'What were the "comfort women"?', options: [{ t: 'Volunteer nurses in the Shanghai refugee camps' }, { t: 'Women forced into sexual slavery by Japan\'s military', ok: true }, { t: 'Women who replaced men in Japanese factories and offices during the war' }, { t: 'Nurses who volunteered for the Japanese Red Cross' }], why: 'Tens of thousands of women, many Korean and Chinese. Survivors campaigned for recognition from the 1990s.' },
    { q: 'How did the war affect the struggle between the Nationalists and Communists?', options: [{ t: 'It destroyed the Communist Party' }, { t: 'It made Chiang Kai-shek more popular everywhere, especially among peasants in the north' }, { t: 'It weakened the Nationalists and helped the Communists grow', ok: true }, { t: 'It ended the struggle, as the two sides merged' }], why: 'The Communists won the civil war in 1949.' },
    { source: { h: 'Source: A Western reporter in Shanghai, 1937 (summary of press reports)', text: 'Foreign correspondents described thousands of Chinese families crowding at the iron gates of the French Concession, holding their children up, begging to be let in, while shells fell on the districts behind them.' }, q: 'What does this source show about the war in Shanghai?', options: [{ t: 'Civilians were caught in the fighting with few places to go', ok: true }, { t: 'The French Concession itself was the front line of the battle' }, { t: 'The war had already ended in a ceasefire' }, { t: 'Japanese troops guarded the gates of the Concession' }], why: 'Civilians, not just soldiers, were the war\'s victims.' },
    { source: { h: 'Same source', text: '"...holding their children up, begging to be let in..."' }, q: 'Why were Western reporters in Shanghai important to how the world saw the war?', options: [{ t: 'They worked for the Japanese army' }, { t: 'Their reports and photos reached readers in Europe and America', ok: true }, { t: 'They were the only people in Shanghai who could read or write Chinese newspapers' }, { t: 'They ran the Chinese government' }], why: 'Sourcing: audience. Shanghai was the war\'s most watched city.' },
  ],
};

export function journal(state) {
  const f = state.flags;
  return [
    { done: f.aidDone, started: true, name: 'Big puzzle: Red Cross Supplies', hint: 'Chen Lan, outside the Red Cross station (east).', game: 'aid' },
    { done: f.quiz1Done, started: f.aidDone, name: 'Game show: Shanghai Round 1', hint: f.aidDone ? 'Old Zhang, on the main road.' : 'Locked.', game: 'quiz1' },
    { done: f.zoneDone, started: f.quiz1Done, name: 'Big puzzle: The Safe Zone', hint: f.quiz1Done ? 'Father Jacquinot, by the tents (west).' : 'Locked.', game: 'zone' },
    { done: f.finalDone, started: f.zoneDone, name: 'History lesson: Shanghai Final Lesson', hint: f.zoneDone ? 'Yang Huimin, by the creek (north).' : 'Locked.', game: 'final' },
  ];
}
export const RESULTS = [['aid', 'Red Cross Supplies'], ['quiz1', 'Time Trivia Round 1'], ['zone', 'The Safe Zone'], ['final', 'Shanghai Final Lesson']];
export const LEARNED = 'Hungry for resources, militarist Japan seized {{manchuria|Manchuria}} in 1931 and left the {{leagueofnations|League of Nations}}. In 1937 the {{sinojapanese|Second Sino-Japanese War}} began. Shanghai held out for three months while bombs fell on civilians and millions became {{refugee|refugees}}. Japanese troops then committed the {{nanjing|Nanjing Massacre}}. The {{nationalists|Nationalists}} and Communists, in an uneasy {{unitedfront|United Front}}, moved inland and kept fighting, while Japan built its {{coprosperity|"Co-Prosperity Sphere"}}.';

export const INVENTIONS = [
  { id: 'radio', name: 'A radio set', ic: '📻', pos: [-24, -6], text: 'Shanghai had dozens of radio stations in the 1930s. Families in the Settlement listened to the battle reported live, a few miles away.' },
  { id: 'camera', name: 'A newsreel camera', ic: '🎥', pos: [22, -8], text: 'Newsreels shown in cinemas brought the war in China to audiences in America and Europe within weeks.' },
  { id: 'gasmask', name: 'A gas mask', ic: '😷', pos: [-10, 18], text: 'Both sides issued gas masks. Japan used chemical weapons in China many times between 1937 and 1945.' },
  { id: 'rice', name: 'A rice ration ticket', ic: '🍚', pos: [12, 18], text: 'Rice prices in Shanghai soared as the war cut the city off from the countryside.' },
  { id: 'map', name: 'A map of the Settlement', ic: '🗺️', pos: [-26, 12], text: 'The International Settlement and French Concession were run by foreigners since the 1840s Opium War treaties. China only fully regained them in 1943.' },
];
export const HUNT_HINT = 'Xiaobao, the newspaper boy, near the portal path on the south side.';
export const HUNT_DONE = { artifact: ['Pieces of a city at war', 'A radio, a camera, a gas mask, a ration ticket and a map: the news, the weapons and the hunger of Shanghai in 1937.'], kid: 'xiaobao', bubble: 'All five! Xiaobao will want to see these. Go and tell him.' };
