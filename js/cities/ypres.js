// Level 7 · City 1: the Ypres Salient, Belgium, Christmas 1914
// AP World History: Modern, Topics 7.2 Causes of World War I and 7.3 Conducting World War I (total war, new
// technology, colonial soldiers, propaganda).
// Structure: opening film → 2 big puzzles (Field Telephone Lines, Spot the Guns) + 2 game shows, plus the hunt.
import { buildYpres } from './ypres-world.js';
import { telephoneLines, spotTheGuns } from '../puzzles32.js';
import { quizShow } from '../quizshow.js';

export const buildWorld = buildYpres;
export const MUSIC = { intro: 'audio/music/ypres-intro.mp3', walk: 'audio/music/ypres-walk.mp3' };
export const VOICES = { morris: 240, host: 330, hartley: 260, kurt: 210, singh: 190, marie: 450, jef: 520 };
export const LOWER = ['totalwar', 'trench', 'alliances', 'nomansland'];
export const NEXT = null;
export const START_HINT = 'The <b>!</b> marks your mission. Corporal Morris, a signaller, is by the dugout just north of you.';
export const GAMES = { wires: p => telephoneLines(p), guns: p => spotTheGuns(p), quiz1: () => quizShow(QUIZ1), final: () => quizShow(QUIZ_FINAL) };
export const GAME_NAMES = { wires: 'Field Telephone Lines', guns: 'Spot the Guns', quiz1: 'Time Trivia: Ypres Round 1', final: 'Time Trivia: Ypres Grand Final' };

export const WARDROBE = [
  { id: 'tommy', name: 'British "Tommy"', note: 'A khaki wool uniform, puttees wound round the legs and a soft cap. Steel helmets only arrived in 1915 and 1916.', boy: { shirt: 0x7a6a3a, pants: 0x7a6a3a, belt: 0x5a4a2a, hat: 'cap', hatColor: 0x6a5a32 }, girl: { shirt: 0x7a6a3a, pants: 0x7a6a3a, belt: 0x5a4a2a, hat: 'cap', hatColor: 0x6a5a32, hair: 'bun' } },
  { id: 'sikh', name: 'Indian Army soldier', note: 'Khaki drill and a turban. The Indian Corps reached Ypres in October 1914, still in tropical uniforms, into the first freezing winter of the war.', boy: { shirt: 0x8a7a4a, pants: 0x8a7a4a, belt: 0x5a4a2a, hat: 'turban', hatColor: 0x8a7a4a }, girl: { shirt: 0x8a7a4a, pants: 0x8a7a4a, belt: 0x5a4a2a, hat: 'turban', hatColor: 0x8a7a4a } },
  { id: 'nurse', name: 'VAD nurse', note: 'A long dress, apron and red cross. Volunteer nurses of the Voluntary Aid Detachment worked in hospitals close behind the lines.', boy: { shirt: 0x2a3a5a, pants: 0x2a3a5a, robe: true, belt: 0xf0ebe0, hat: 'none' }, girl: { shirt: 0x2a3a5a, pants: 0x2a3a5a, robe: true, belt: 0xf0ebe0, hat: 'headwrap', hatColor: 0xf0ebe0 } },
];

export const LEVEL = {
  id: 'L7-ypres',
  title: 'Level 7 · Global Conflict',
  place: 'The Ypres Salient, Belgium · Christmas 1914',
  currency: { name: 'francs', label: 'Belgian francs', glyph: 'F', note: 'Belgian francs. A British private earned one shilling a day, about one franc and a quarter.', rate: 0.4 },
  start: { x: 0, z: 19 },
  artifactsTotal: 5,
  cityName: 'Ypres',
};

export const GLOSSARY = {
  'alliances': { term: 'Alliance system', def: 'Before 1914 Europe split into two armed blocs: the Triple Entente (Britain, France, Russia) and the Central Powers (Germany, Austria-Hungary, later the Ottomans).', vi: 'hệ thống liên minh' },
  'totalwar': { term: 'Total war', def: 'War in which a country uses all its people and resources: factories, women\'s labor, rationing, propaganda and colonies, not just its army.', vi: 'chiến tranh tổng lực' },
  'trench': { term: 'Trench warfare', def: 'Fighting from long lines of dug trenches. Machine guns and artillery made attacks across open ground extremely deadly, so the front barely moved for years.', vi: 'chiến tranh chiến hào' },
  'nomansland': { term: 'No man\'s land', def: 'The ground between the two front lines, full of barbed wire, craters and bodies.', vi: 'vùng đất không người' },
  'sarajevo': { term: 'Assassination at Sarajevo', def: 'On 28 June 1914 a Bosnian Serb nationalist shot Archduke Franz Ferdinand of Austria-Hungary, setting off the chain of declarations of war.', vi: 'vụ ám sát ở Sarajevo' },
  'militarism': { term: 'Militarism', def: 'Glorifying the military and building up armies and navies, as in the Anglo-German naval race before 1914.', vi: 'chủ nghĩa quân phiệt' },
  'propaganda': { term: 'Propaganda', def: 'Information, often one-sided or false, used by governments to win support for the war and to make the enemy look evil.', vi: 'tuyên truyền' },
  'colonialtroops': { term: 'Colonial soldiers', def: 'Millions of soldiers and laborers from India, Africa, Vietnam, Australia, Canada and elsewhere fought or worked for the European empires.', vi: 'lính thuộc địa' },
};

export const CAST = {
  morris: { name: 'Corporal Ted Morris', title: 'Signaller, Royal Engineers', look: { shirt: 0x7a6a3a, pants: 0x7a6a3a, hat: 'cap', hatColor: 0x6a5a32, face: 'smile', belt: 0x5a4a2a }, pos: [5.2, 17.8], face: -Math.PI / 2, marker: '!' },
  host: { name: 'Private Alf Higgins', title: 'Cockney rifleman, and game show host', look: { shirt: 0x7a6a3a, pants: 0x7a6a3a, hat: 'cap', hatColor: 0x6a5a32, face: 'grin', belt: 0x5a4a2a }, pos: [-3.6, 10.6], face: Math.PI / 2, marker: null },
  hartley: { name: 'Lieutenant James Hartley', title: 'Observer, Royal Flying Corps', look: { shirt: 0x6a5a3a, pants: 0x8a7a5a, hat: 'cap', hatColor: 0x3a2a1a, face: 'stern', belt: 0x3a2a1a }, pos: [12.4, 20.6], face: -Math.PI / 2, marker: null },
  kurt: { name: 'Kurt Zehmisch', title: 'German soldier, 134th Saxon Regiment', look: { shirt: 0x6a6e66, pants: 0x6a6e66, hat: 'cap', hatColor: 0x5a5e56, face: 'smile', belt: 0x3a3a3a }, pos: [0, -4.5], face: 0, marker: null },
  singh: { name: 'Naik Bhagat Singh', title: 'Indian Corps, 15th Sikhs', look: { shirt: 0x8a7a4a, pants: 0x8a7a4a, hat: 'turban', hatColor: 0x8a7a4a, face: 'beard', belt: 0x5a4a2a, skin: 0x8a5a3a }, pos: [-7, 9.4], face: Math.PI / 2, marker: null },
  marie: { name: 'Marie Vandenbroucke', title: 'Belgian farmer, whose farm is now the front', look: { shirt: 0x5a4a6a, pants: 0x3a3a4a, robe: true, hat: 'headwrap', hatColor: 0xe8e2d4, face: 'worried', belt: 0x3a2a1a, hair: 'bun' }, pos: [-12.6, 20], face: Math.PI / 2, marker: null },
  jef: { name: 'Jef', title: 'Marie\'s son', look: { shirt: 0x8a3a2a, pants: 0x3a3a4a, hat: 'cap', hatColor: 0x3a3a4a, face: 'grin' }, pos: [-2.4, 17.4], face: 0, marker: '?' },
};

export const OBJECTIVE_START = 'Find Corporal Morris, the signaller, by the dugout (just north-east).';

export const CINEMATIC = [
  { type: 'game', audio: 'audio/l7a/cine1.mp3', dur: 13.8, text: 'Summer 1914. An archduke is shot in Sarajevo, and Europe\'s alliances pull one great power after another into war. Everyone says it will be over by Christmas.',
    from: [-30, 24, 30], to: [0, 18, 34], look: [0, 0, 0], lookTo: [0, 0, 0] },
  { type: 'game', audio: 'audio/l7a/cine2.mp3', dur: 12.6, text: 'It is not. Machine guns and artillery make attacks suicidal. By winter, armies have dug in along a line of trenches from the North Sea to Switzerland.',
    from: [-26, 8, 10], to: [26, 8, 10], look: [-20, 0, 6], lookTo: [20, 0, 6] },
  { type: 'image', audio: 'audio/l7a/cine3.mp3', dur: 13.8, text: 'Here at Ypres, in Belgium, the fighting has already killed tens of thousands. British, French, Belgian and Indian soldiers face the Germans across a few hundred meters of mud.',
    imgs: [{ file: 'Christmas Truce by Frederic Villiers.jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'Illustrated London News, 9 January 1915, by Frederic Villiers. Public domain.' }] },
  { type: 'image', audio: 'audio/l7a/cine4.mp3', dur: 9.1, text: 'But tonight is Christmas Eve. On the German parapets, small candlelit trees are appearing. And someone is singing.',
    imgs: [{ file: 'Christmas Truce 1914.png', kb: 'panRight', contain: true, bg: '#1b1b1b', credit: 'The Christmas Truce, Illustrated London News, January 1915, by A. C. Michael. Public domain.' }] },
  { type: 'game', audio: 'audio/l7a/cine5.mp3', dur: 4.6, text: 'Welcome to the Western Front, Christmas 1914.',
    from: [0, 26, 44], to: [0, 9, 30], look: [0, 1, 19], lookTo: [0, 1, 19] },
];

export const INTRO = [
  { title: 'Welcome to the Western Front', body: 'Tap <span class="term" data-k="trench">underlined words</span> for definitions and the Vietnamese.<br><br>The money here is the Belgian <b>franc</b>.', astro: 'Level 7: the industrial empires you watched grow now turn their machines on each other. Two world wars will kill perhaps 80 million people. I will be careful with my jokes in this level, and serious when it matters.' },
];

export function quests(api) {
  const { say, astro, flag, artifact, objective, marker, portal, play } = api;
  return {
    async morris() {
      if (flag('wiresDone')) { await say('morris', 'Lines are open. Go and find Alf Higgins in the reserve trench. He\'s running some sort of quiz. Of course he is.'); return; }
      if (api.progressOf('wires')) await say('morris', 'Back on the wires? Good.');
      else {
        await say('morris', 'Corporal Morris, Royal Engineers. Shellfire cut half our telephone lines last night. Headquarters can\'t talk to the front, and the front can\'t talk to the guns. Help me run new wire.');
        await astro('{{trench|Trench warfare}} depended on fragile wires. When they were cut, runners carried messages across open ground. It is the Numberlink puzzle from Saint-Domingue: join the matching posts, fill every square.');
      }
      const r = await play('wires');
      if (r.exited) { await say('morris', 'Get some tea. The wire\'s not going anywhere.'); return; }
      flag('wiresDone', true); marker('morris', null);
      artifact('A field telephone', 'A wooden-cased field telephone with a hand crank. The lifeline between the trenches and the guns.');
      await say('morris', 'Champion! Now go and see Alf Higgins in the reserve trench, just north. He\'ll talk your ear off.');
      objective('Find Private Alf Higgins in the reserve trench (north).');
      marker('host', '!');
    },
    async host() {
      if (flag('wiresDone') && !flag('quiz1Done')) {
        await say('host', 'Evenin\'! Pull up a sandbag. No telly, no wireless, no pub, so welcome to the only show on the Western Front: Astro\'s Time Trivia! Keep your head down.');
        const r = await play('quiz1');
        if (r.exited) { await say('host', 'Off already? Mind the mud, it eats boots.'); return; }
        flag('quiz1Done', true); marker('host', null);
        artifact('A Princess Mary gift tin', 'A brass tin sent to every soldier for Christmas 1914, with tobacco, chocolate and a card. Paid for by a public fund.');
        await say('host', 'Not bad! Lieutenant Hartley\'s by the big gun at the back, east side. He\'s an airman. Thinks he\'s too good for mud.');
        objective('Find Lieutenant Hartley by the field gun (south-east).');
        marker('hartley', '!');
        return;
      }
      await say('host', 'Listen. Jerry\'s singing over there. "Stille Nacht". Funny, innit, they sing the same carols as us.');
    },
    async hartley() {
      if (flag('gunsDone')) { await say('hartley', 'The map\'s gone to headquarters. Now, Higgins says the Germans are shouting "Merry Christmas" across no man\'s land. Go and see. Carefully.'); return; }
      if (!flag('quiz1Done')) { await say('hartley', 'Hartley, Royal Flying Corps. Busy. Later.'); return; }
      if (api.progressOf('guns')) await say('hartley', 'Back to the photographs? Good.');
      else {
        await say('hartley', 'Lieutenant Hartley, Royal Flying Corps. I fly over their lines with a camera. From these photographs we work out where their guns are hidden. Help me mark them on the map.');
        await astro('Aircraft began the war as scouts and spotters. Within a year they had machine guns and were fighting each other: new technology, used for {{totalwar|total war}}. The Battleships puzzle from Manila: find the hidden batteries.');
      }
      const r = await play('guns');
      if (r.exited) { await say('hartley', 'Very well. Later.'); return; }
      flag('gunsDone', true); marker('hartley', null);
      artifact('An aerial photograph', 'A grainy photograph of the German lines, taken from 3,000 feet. Maps made from photographs like this guided the artillery.');
      await say('hartley', 'Excellent work. Now, something strange is happening in no man\'s land. Go and look, through the gap in the wire, north.');
      objective('Go out into no man\'s land, through the gap in the wire (north).');
      marker('kurt', '!');
    },
    async kurt() {
      if (flag('finalDone')) { await say('kurt', 'Frohe Weihnachten. Tomorrow we are enemies again. I hope we both go home.'); return; }
      if (!flag('gunsDone')) { await say('kurt', 'Guten Abend. Not yet. Later, my friend.'); return; }
      if (!flag('kTalked')) {
        flag('kTalked', true);
        await say('kurt', 'Merry Christmas! I am Kurt Zehmisch, a teacher from Saxony. We agreed: no shooting today. Look, the English are giving us jam and we give them cigars. Some are playing football! We bury our dead together.');
        await astro('This really happened, in many places along the front, on Christmas Day 1914. Zehmisch wrote about it in his diary. Generals on both sides were furious and made sure it did not happen again on that scale.');
        await astro('Serious note: the war went on for four more years. In April 1915, here at Ypres, the Germans used poison gas for the first time. Around 10 million soldiers died in the war, including tens of thousands from India, Africa and other colonies.');
        await say('kurt', 'Now. Since we are friends today, a friendly quiz. About why we are here at all.');
      }
      const r = await play('final');
      if (r.exited) { await say('kurt', 'Go, then. Frohe Weihnachten.'); return; }
      flag('finalDone', true); marker('kurt', null);
      artifact('A German Christmas cigar', 'A cigar swapped across no man\'s land on Christmas Day, 1914. A brief truce, in a war that would kill millions.');
      await astro('Ypres complete. Alliances, nationalism and militarism turned a murder in Sarajevo into a world war, and industrial weapons made it a slaughter. Next: Petrograd, 1917, where the war breaks an empire. The portal is south.');
      objective('Walk south to the time portal.');
      portal();
    },
    async singh() {
      await say('singh', 'Naik Bhagat Singh, 15th Ludhiana Sikhs. We came from the Punjab to Marseille in September, in summer uniforms. Nobody told us about this cold, or this mud. My letters home say only that I am well. The censors read them.');
      await astro('About 1.3 million Indian soldiers served in the war. The Indian Corps held part of the line in the terrible winter of 1914 to 1915. Many hoped their service would win India more self-rule. After the war, it did not, and that disappointment fed the independence movement.');
    },
    async marie() {
      await say('marie', 'Marie Vandenbroucke. This was my farm. Now it is the front line. My husband is in the Belgian army, behind the Yser. I stayed for the cows. The cows are dead.');
      await astro('Germany invaded neutral Belgium in August 1914 to reach France quickly. That invasion brought Britain into the war. Civilians were killed, towns burned, and over a million Belgians fled abroad: total war reached ordinary people.');
    },
    async jef() {
      if (flag('huntDone')) { await say('jef', 'You found them all! When I grow up, I will never be a soldier. I will be a baker.'); return; }
      if (flag('huntStarted')) { await say('jef', `You have found ${api.inventionsFound()} of 5! Use the radar. More bars means closer!`); return; }
      marker('jef', null);
      await say('jef', 'Hallo! Soldiers dropped five things all over our farm. Help me find them? Stay away from the wire!');
      await astro('Radar on. Five objects from the first winter of the war.');
      flag('huntStarted', true);
      api.startHunt();
    },
  };
}

export const QUIZ1 = {
  title: 'Ypres Round 1 · The Road to War',
  subtitle: 'Live from the reserve trench, Christmas Eve 1914',
  time: 25,
  friend: { name: 'Corporal Morris' },
  questions: [
    { q: 'Which event in June 1914 set off World War I?', options: [{ t: 'The assassination of Archduke Franz Ferdinand in Sarajevo', ok: true }, { t: 'The sinking of the passenger ship Lusitania' }, { t: 'The Russian Revolution and the fall of the tsar' }, { t: 'Germany\'s invasion of Poland' }], why: '{{sarajevo|Sarajevo}}, 28 June 1914.' },
    { q: 'Which countries formed the Triple Entente?', options: [{ t: 'Britain, France and Russia', ok: true }, { t: 'Germany, Austria-Hungary and Italy' }, { t: 'Britain, Germany and Japan' }, { t: 'France, Spain and Portugal' }], why: 'The {{alliances|alliance system}}.' },
    { q: 'Why did Britain enter the war in August 1914?', options: [{ t: 'Germany invaded neutral Belgium', ok: true }, { t: 'Germany bombed the city of London' }, { t: 'Russia invaded British India' }, { t: 'The murdered archduke was British' }], why: 'Britain had guaranteed Belgian neutrality since 1839.' },
    { q: 'Which BEST describes trench warfare on the Western Front?', options: [{ t: 'Long lines of trenches where attacks gained little ground at a huge cost', ok: true }, { t: 'Fast cavalry charges across open country' }, { t: 'Fighting mostly at sea, between fleets of battleships and submarines' }, { t: 'Short battles that ended the war in months' }], why: '{{trench|Trench warfare}}.' },
    { q: 'Which new weapon made attacking across open ground so deadly?', options: [{ t: 'The machine gun', ok: true }, { t: 'The longbow' }, { t: 'The atomic bomb' }, { t: 'The cannonball' }], why: 'Industrial weapons favored the defender.' },
    { q: 'What was "no man\'s land"?', options: [{ t: 'The ground between the enemy front lines', ok: true }, { t: 'A neutral country between two enemies' }, { t: 'A rest camp for soldiers behind the lines' }, { t: 'An island in the North Sea' }], why: '{{nomansland|No man\'s land}}.' },
    { q: 'Which was a long-term cause of World War I?', options: [{ t: 'Nationalism, militarism, alliances and imperial rivalry', ok: true }, { t: 'A shortage of food in Europe' }, { t: 'The spread of communism across western Europe' }, { t: 'The end of the slave trade' }], why: 'Often remembered as "MAIN".' },
    { q: 'Where did many soldiers fighting for Britain and France come from?', options: [{ t: 'Their colonies, including India and West Africa', ok: true }, { t: 'Only from Britain and France themselves' }, { t: 'China and Japan only, as paid allies of Britain' }, { t: 'The United States, from 1914' }], why: '{{colonialtroops|Colonial soldiers}}.' },
  ],
};

export const QUIZ_FINAL = {
  title: 'Ypres Grand Final · The Great War',
  subtitle: 'Live from no man\'s land, Christmas Day 1914, with Kurt Zehmisch',
  time: 30,
  friend: { name: 'Alf Higgins' },
  questions: [
    { q: 'Why is World War I called a "total war"?', options: [{ t: 'Whole societies, economies and colonies were mobilized for the war', ok: true }, { t: 'Every country in the world fought' }, { t: 'It lasted longer than any war before' }, { t: 'Only soldiers were affected, while life at home went on as normal' }], why: '{{totalwar|Total war}}.' },
    { q: 'How did governments keep public support for the war?', options: [{ t: 'Propaganda posters, newspapers and censorship', ok: true }, { t: 'Free elections every month' }, { t: 'By ending the war quickly, before people tired' }, { t: 'By paying every citizen a wage for supporting it' }], why: '{{propaganda|Propaganda}}.' },
    { q: 'How did the war change women\'s roles in countries like Britain?', options: [{ t: 'Many women took factory and farm jobs left by men', ok: true }, { t: 'Women were banned from working' }, { t: 'Nothing changed, since women were kept out of all war work' }, { t: 'Women led the armies after most officers had been killed' }], why: 'And after the war, many gained the vote.' },
    { q: 'Which technology was first used at large scale at Ypres in April 1915?', options: [{ t: 'Poison gas', ok: true }, { t: 'The tank' }, { t: 'The atomic bomb' }, { t: 'Radar' }], why: 'Chlorine gas, released by German troops.' },
    { q: 'How did the war affect Europe\'s colonies?', options: [{ t: 'Colonial soldiers and laborers served, and many expected more rights in return', ok: true }, { t: 'Colonies were not involved at all' }, { t: 'All colonies became independent in 1918' }, { t: 'Colonies fought only for Germany' }], why: '{{colonialtroops|Colonial soldiers}} and rising nationalism.' },
    { q: 'Which empire joined the Central Powers in 1914?', options: [{ t: 'The Ottoman Empire', ok: true }, { t: 'The Russian Empire' }, { t: 'The Japanese Empire' }, { t: 'The British Empire' }], why: 'Its defeat would end the empire.' },
    { q: 'Why did the United States enter the war in 1917?', options: [{ t: 'German submarine attacks and the Zimmermann Telegram', ok: true }, { t: 'Germany invaded the United States' }, { t: 'To help the tsar of Russia stay in power' }, { t: 'To win new colonies in Africa and the Pacific' }], why: 'The Zimmermann Telegram offered Mexico an alliance.' },
    { q: 'Which treaty ended the war with Germany in 1919?', options: [{ t: 'The Treaty of Versailles', ok: true }, { t: 'The Treaty of Nanjing' }, { t: 'The Treaty of Tordesillas' }, { t: 'The Treaty of Westphalia' }], why: 'It blamed Germany and set up the League of Nations.' },
    { q: 'After the war, what happened to Arab lands of the Ottoman Empire such as Syria, Iraq and Palestine?', options: [{ t: 'They became fully independent states, as Arab leaders had been promised during the war' }, { t: 'They became League of Nations mandates run by Britain and France', ok: true }, { t: 'They were returned to the Ottoman sultan in the peace treaty' }, { t: 'They were divided between Germany and Austria-Hungary' }], why: 'Topic 7.5. The mandate system kept these lands under European control. Many Arabs, who had expected independence, saw it as colonialism under a new name.' },
    { q: 'How did many people in Asia and Africa react to the peace settlement of 1919?', options: [{ t: 'With celebration, since every colony was promised independence within ten years' }, { t: 'With anger and new nationalist movements, since self-rule was not extended to them', ok: true }, { t: 'With little interest, since the war had not involved the colonies at all' }, { t: 'By asking to join the German Empire instead' }], why: 'Topic 7.5. Self-determination was applied in Europe but not in the colonies. In 1919 there were protests in China (the May Fourth Movement), India, Egypt and Korea.' },
    { source: { h: 'Source: Kurt Zehmisch, diary, 25 December 1914 (paraphrased)', text: '"How fantastically wonderful and strange it was. English and German soldiers shook hands, exchanged cigarettes and souvenirs, and stood together in no man\'s land."' }, q: 'This source is MOST useful for understanding...', options: [{ t: 'How ordinary soldiers saw the enemy during the Christmas truce', ok: true }, { t: 'The official war aims of Germany' }, { t: 'Casualty figures for the first months of the war in 1914' }, { t: 'British government policy' }], why: 'Sourcing: a private diary shows a personal point of view.' },
    { source: { h: 'Same source', text: '"...English and German soldiers shook hands..."' }, q: 'Why did the generals stop truces like this from happening again?', options: [{ t: 'They feared soldiers would not keep fighting an enemy they had befriended', ok: true }, { t: 'The soldiers asked them to' }, { t: 'It was too cold for truces' }, { t: 'The war ended in 1915, so there were no more Christmases at the front' }], why: 'Total war needed hostility as well as weapons.' },
  ],
};

export function journal(state) {
  const f = state.flags;
  return [
    { done: f.wiresDone, started: true, name: 'Big puzzle: Field Telephone Lines', hint: 'Corporal Morris, by the dugout.', game: 'wires' },
    { done: f.quiz1Done, started: f.wiresDone, name: 'Game show: Ypres Round 1', hint: f.wiresDone ? 'Alf Higgins, in the reserve trench.' : 'Locked.', game: 'quiz1' },
    { done: f.gunsDone, started: f.quiz1Done, name: 'Big puzzle: Spot the Guns', hint: f.quiz1Done ? 'Lieutenant Hartley, by the field gun (south-east).' : 'Locked.', game: 'guns' },
    { done: f.finalDone, started: f.gunsDone, name: 'Game show: Ypres Grand Final', hint: f.gunsDone ? 'Kurt Zehmisch, in no man\'s land.' : 'Locked.', game: 'final' },
  ];
}
export const RESULTS = [['wires', 'Field Telephone Lines'], ['quiz1', 'Time Trivia Round 1'], ['guns', 'Spot the Guns'], ['final', 'Ypres Grand Final']];
export const LEARNED = 'The {{sarajevo|Sarajevo assassination}} triggered war through the {{alliances|alliance system}}, on top of nationalism, {{militarism|militarism}} and imperial rivalry. Machine guns and artillery produced {{trench|trench warfare}} across {{nomansland|no man\'s land}}. It became a {{totalwar|total war}} of factories, {{propaganda|propaganda}} and {{colonialtroops|colonial soldiers}}, briefly interrupted by the Christmas truce of 1914.';

export const INVENTIONS = [
  { id: 'postcard', name: 'A Field Service Postcard', ic: '✉️', pos: [-24, 10], text: 'A printed card where soldiers crossed out lines like "I am quite well" or "I have been admitted into hospital". Nothing else was allowed.' },
  { id: 'periscope', name: 'A trench periscope', ic: '🔭', pos: [22, 10], text: 'Looking over the parapet could get you shot by a sniper, so soldiers watched the enemy through periscopes.' },
  { id: 'football', name: 'A football', ic: '⚽', pos: [-8, -6], text: 'Soldiers reported kickabouts in no man\'s land on Christmas Day 1914, with caps and helmets for goalposts.' },
  { id: 'mg', name: 'A machine gun belt', ic: '⚙️', pos: [20, -5], text: 'A cloth belt of 250 rounds. One machine gun could fire 450 or more rounds a minute and stop a whole battalion.' },
  { id: 'carol', name: 'A carol sheet', ic: '🎶', pos: [-22, 22], text: '"Stille Nacht", "Silent Night", was sung by soldiers on both sides on Christmas Eve, 1914.' },
];
export const HUNT_HINT = 'Jef, near the portal path on the south side.';
export const HUNT_DONE = { artifact: ['Relics of the first Christmas', 'A postcard, a periscope, a football, a machine gun belt and a carol sheet: the war and the truce, side by side.'], kid: 'jef', bubble: 'All five! Jef will want to see these. Go and tell him.' };
