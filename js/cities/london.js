// Level 7 · City 4: London, an evening in October 1940
// AP World History: Modern, Topic 7.6 Causes of World War II (Germany's conquest of Europe) and 7.7 Conducting
// World War II (total war, air power, the home front and the empire's role).
// Structure: opening film → 2 big puzzles (Anderson Shelters, Searchlights) + 2 game shows, plus the hunt.
import { buildLondon } from './london-world.js';
import { andersonShelters, searchlights } from '../puzzles35.js';
import { quizShow } from '../quizshow.js';

export const buildWorld = buildLondon;
export const MUSIC = { intro: 'audio/music/london-intro.mp3', walk: 'audio/music/london-walk.mp3' };
export const VOICES = { ekpenyon: 250, host: 230, sarge: 260, churchill: 200, ruth: 500, jan: 300, alfie: 520 };
export const LOWER = ['blitz', 'battleofbritain', 'arp', 'totalwar'];
export const NEXT = null;
export const START_HINT = 'The <b>!</b> marks your mission. Mr. Ekpenyon, the air raid warden, is at the warden\'s post on the east side of the street.';
export const GAMES = { shelters: p => andersonShelters(p), lights: p => searchlights(p), quiz1: () => quizShow(QUIZ1), final: () => quizShow(QUIZ_FINAL) };
export const GAME_NAMES = { shelters: 'Anderson Shelters', lights: 'Searchlights', quiz1: 'Time Trivia: London Round 1', final: 'Time Trivia: London Grand Final' };

export const WARDROBE = [
  { id: 'warden', name: 'Air raid warden', note: 'Dark overalls and a steel helmet with a white W. Wardens enforced the blackout, ran shelters and were first on the scene after a bomb.', boy: { shirt: 0x1b2a3a, pants: 0x1b2a3a, belt: 0x1b1b1b, hat: 'cap', hatColor: 0x2a2a2e }, girl: { shirt: 0x1b2a3a, pants: 0x1b2a3a, belt: 0x1b1b1b, hat: 'cap', hatColor: 0x2a2a2e, hair: 'bun' } },
  { id: 'waaf', name: 'WAAF uniform', note: 'The blue-grey uniform of the Women\'s Auxiliary Air Force. WAAF plotters tracked German raids on the great map tables in RAF operations rooms.', boy: { shirt: 0x4a5a7a, pants: 0x3a4a6a, belt: 0x1b1b1b, hat: 'cap', hatColor: 0x3a4a6a }, girl: { shirt: 0x4a5a7a, pants: 0x3a4a6a, robe: true, belt: 0x1b1b1b, hat: 'cap', hatColor: 0x3a4a6a, hair: 'bun' } },
  { id: 'civvy', name: 'Civvies and a gas mask box', note: 'A coat, a scarf and the cardboard gas mask box everyone was told to carry. Poison gas was never dropped on Britain, but nobody knew that in 1940.', boy: { shirt: 0x6a5a4a, pants: 0x3a3a42, belt: 0x3a2a1a, hat: 'cap', hatColor: 0x4a4a4a }, girl: { shirt: 0x7a3a3a, pants: 0x3a3a42, robe: true, belt: 0x3a2a1a, hat: 'headwrap', hatColor: 0x3a5a3a } },
];

export const LEVEL = {
  id: 'L7-london',
  title: 'Level 7 · Global Conflict',
  place: 'London, Britain · October 1940',
  currency: { name: 'pounds', label: 'Pounds sterling', glyph: '£', note: 'Pounds, shillings and pence: twenty shillings to the pound, twelve pence to the shilling. Food was rationed, so money alone could not buy you a second egg.', rate: 20 },
  start: { x: 0, z: 19 },
  artifactsTotal: 5,
  cityName: 'London',
};

export const GLOSSARY = {
  'blitz': { term: 'The Blitz (1940 to 1941)', def: 'Germany\'s bombing of British cities, from September 1940 to May 1941. More than 40,000 civilians were killed.', vi: 'cuộc oanh tạc Blitz' },
  'battleofbritain': { term: 'Battle of Britain (1940)', def: 'The air battle of summer and autumn 1940, in which the RAF stopped the German air force from winning control of the skies needed for an invasion.', vi: 'Trận chiến nước Anh' },
  'arp': { term: 'ARP (Air Raid Precautions)', def: 'Britain\'s civil defence service: wardens, rescue teams, first aid and shelters, mostly run by volunteers.', vi: 'Phòng không dân sự (ARP)' },
  'totalwar': { term: 'Total war', def: 'War in which a whole society, its economy, workers and civilians, is mobilized, and civilians become targets.', vi: 'chiến tranh tổng lực' },
  'blitzkrieg': { term: 'Blitzkrieg', def: '"Lightning war": fast attacks combining tanks, aircraft and motorized infantry, which conquered Poland and France in weeks.', vi: 'chiến tranh chớp nhoáng' },
  'appeasement': { term: 'Appeasement', def: 'Giving in to an aggressor\'s demands to avoid war, as Britain and France did with Hitler at Munich in 1938.', vi: 'chính sách nhân nhượng' },
  'radar': { term: 'Radar', def: 'Radio Detection and Ranging: bouncing radio waves off aircraft to find them. Britain\'s Chain Home stations were the world\'s first radar warning network.', vi: 'ra-đa' },
  'kindertransport': { term: 'Kindertransport', def: 'The rescue of about 10,000 mostly Jewish children from Nazi Germany, Austria and Czechoslovakia to Britain in 1938 and 1939. Most never saw their parents again.', vi: 'chiến dịch Kindertransport' },
};

export const CAST = {
  ekpenyon: { name: 'Ita Ekpenyon', title: 'Air raid warden, from Calabar, Nigeria', look: { shirt: 0x1b2a3a, pants: 0x1b2a3a, hat: 'cap', hatColor: 0x2a2a2e, face: 'smile', belt: 0x1b1b1b, skin: 0x5a3a24 }, pos: [4.4, 9.6], face: -Math.PI / 2, marker: '!' },
  host: { name: 'Sid', title: 'Bus conductor, and game show host', look: { shirt: 0x2a2a4a, pants: 0x2a2a4a, hat: 'cap', hatColor: 0x2a2a4a, face: 'grin', belt: 0x8a6a2a }, pos: [4.4, -4.6], face: -Math.PI / 2, marker: null },
  sarge: { name: 'Sergeant Wilf Harris', title: 'Searchlight battery, Royal Artillery', look: { shirt: 0x6a6a4a, pants: 0x6a6a4a, hat: 'cap', hatColor: 0x5a5a3a, face: 'stern', belt: 0x3a2a1a }, pos: [14.6, 13], face: -Math.PI / 2, marker: null },
  churchill: { name: 'Winston Churchill', title: 'Prime Minister', look: { shirt: 0x2a2a2e, pants: 0x2a2a2e, robe: true, hat: 'cap', hatColor: 0x1b1b1b, face: 'stern', belt: 0x1b1b1b, hairColor: 0xc8a888 }, pos: [-15.4, -1.8], face: Math.PI / 2, marker: null },
  ruth: { name: 'Ruth', title: 'Kindertransport refugee from Berlin, age 12', look: { shirt: 0x5a3a5a, pants: 0x3a3a42, robe: true, hat: 'none', face: 'worried', hair: 'braids', hairColor: 0x3a2a1a }, pos: [-4.4, 14], face: Math.PI / 2, marker: null },
  jan: { name: 'Jan', title: 'Polish pilot, 303 Squadron', look: { shirt: 0x4a5a7a, pants: 0x3a4a6a, hat: 'cap', hatColor: 0x3a4a6a, face: 'grin', belt: 0x1b1b1b }, pos: [4.4, 17], face: -Math.PI / 2, marker: null },
  alfie: { name: 'Alfie', title: 'Evacuee, back home again', look: { shirt: 0x6a4a3a, pants: 0x3a3a42, hat: 'cap', hatColor: 0x3a3a42, face: 'grin' }, pos: [-2.2, 17.4], face: 0, marker: '?' },
};

export const OBJECTIVE_START = 'Find Mr. Ekpenyon, the air raid warden, at the warden\'s post (east side of the street).';

export const CINEMATIC = [
  { type: 'image', audio: 'audio/l7d/cine1.mp3', dur: 15.0, text: 'Spring, 1940. In six weeks, Germany\'s lightning war conquers the Netherlands, Belgium and France. Britain\'s new prime minister, Winston Churchill, refuses to make peace.',
    imgs: [{ file: 'Winston Churchill As Prime Minister 1940-1945 H2646A.jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'Churchill inspects coastal defences near Hartlepool, 31 July 1940. War Office photograph, public domain.' }] },
  { type: 'image', audio: 'audio/l7d/cine2.mp3', dur: 12.7, text: 'All summer the German air force attacks the Royal Air Force. A chain of radar stations, the first in the world, tells the fighters where to go. The invasion of Britain is put off.',
    imgs: [{ file: 'Royal Air Force Radar, 1939-1945. CH15178.jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'A Chain Home radar receiver room on the east coast. RAF photograph, public domain.' }] },
  { type: 'image', audio: 'audio/l7d/cine3.mp3', dur: 10.0, text: 'So, from the seventh of September, the bombers come for London instead. Night after night, for fifty-seven nights in a row.',
    imgs: [{ file: 'Blitzaftermath.jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'Firefighters at work after a raid on London during the Blitz. Public domain.' }] },
  { type: 'image', audio: 'audio/l7d/cine4.mp3', dur: 8.6, text: 'Thousands of Londoners sleep in the Underground. Many more shelter in their gardens, or simply under the stairs.',
    imgs: [{ file: 'The Home Front in Britain during the Second World War HU44272.jpg', kb: 'panRight', contain: true, bg: '#1b1b1b', credit: 'Londoners sheltering in Aldwych Underground station, 1940. Public domain.' }] },
  { type: 'game', audio: 'audio/l7d/cine5.mp3', dur: 3.9, text: 'Welcome to London. The siren will sound soon.',
    from: [0, 26, 44], to: [0, 9, 30], look: [0, 1, 19], lookTo: [0, 1, 19] },
];

export const INTRO = [
  { title: 'Welcome to London', body: 'Tap <span class="term" data-k="blitz">underlined words</span> for definitions and the Vietnamese.<br><br>The money here is the British <b>pound</b>: twenty shillings to the pound.', astro: 'In Shanghai you saw bombs falling on civilians. Now the same thing is happening in Europe. Watch how a whole society fights a war, and remember the British Empire is fighting too, not just Britain.' },
];

export function quests(api) {
  const { say, astro, flag, artifact, objective, marker, portal, play } = api;
  return {
    async ekpenyon() {
      if (flag('sheltersDone')) { await say('ekpenyon', 'The street is ready. Go and see Sid, the conductor, by the bus. He will make you laugh, which is worth a lot tonight.'); return; }
      if (api.progressOf('shelters')) await say('ekpenyon', 'Back to the shelter plan? Good.');
      else {
        await say('ekpenyon', 'Good evening. Ita Ekpenyon, senior warden, D Section, Marylebone. I came from Calabar in Nigeria to study law. Now I check blackout curtains and run a shelter. Some of my neighbours say a Black warden is lucky. I hope they are right. Help me plan the shelters for these streets before the siren.');
        await astro('He was real, and as far as we know the only Black {{arp|ARP}} warden in Britain. When some people in his shelter told others to "go back to their own countries", he told them he was a London warden and still an African, and asked for friendship in a hard time. The Tents puzzle from Agra: every house gets one shelter beside it, and shelters never touch.');
      }
      const r = await play('shelters');
      if (r.exited) { await say('ekpenyon', 'Go, but come back before the siren.'); return; }
      flag('sheltersDone', true); marker('ekpenyon', null);
      artifact('A warden\'s whistle', 'A brass ARP whistle. Wardens blew it to warn of a gas attack, or to call for help after a bomb.');
      await say('ekpenyon', 'Thank you. Take my spare whistle. Now go and see Sid, the conductor, by the bus near the Underground.');
      objective('Find Sid, the bus conductor, by the red bus (north-east).');
      marker('host', '!');
    },
    async host() {
      if (flag('sheltersDone') && !flag('quiz1Done')) {
        await say('host', 'Fares, please! Only joking, you\'re on the house. Sid, number 13 bus, Golders Green to London Bridge, when London Bridge is still there. Welcome to Astro\'s Time Trivia, Blitz edition. If the siren goes, we finish in the Tube.');
        const r = await play('quiz1');
        if (r.exited) { await say('host', 'Getting off between stops? That\'s against regulations, that is.'); return; }
        flag('quiz1Done', true); marker('host', null);
        artifact('A bus ticket', 'A London Transport ticket, punched by the conductor. Buses kept running through the Blitz, around the craters.');
        await say('host', 'Very good! Sergeant Harris at the searchlight wants a hand. North-east corner. Mind the sandbags.');
        objective('Find Sergeant Harris at the searchlight battery (north-east).');
        marker('sarge', '!');
        return;
      }
      await say('host', 'Business as usual, that\'s what the signs say. My usual business is now mostly going round holes.');
    },
    async sarge() {
      if (flag('lightsDone')) { await say('sarge', 'Sky\'s covered. The Prime Minister is at the bomb site on the west side. Go on, he won\'t bite. Probably.'); return; }
      if (!flag('quiz1Done')) { await say('sarge', 'Harris. Busy. Come back later.'); return; }
      if (api.progressOf('lights')) await say('sarge', 'Back to the lights? Good.');
      else {
        await say('sarge', 'Sergeant Harris. Searchlights. When they come at night we have to find them in the sky, or the guns are firing at nothing. Problem is, if two beams cross, they dazzle each other. Help me place my lights so the whole sky is covered.');
        await astro('At night, bombers were very hard to find and hit, and most got through. The Light Up puzzle from Istanbul: light every square, no two lights may see each other, and numbers count the lights beside a cloud.');
      }
      const r = await play('lights');
      if (r.exited) { await say('sarge', 'Off you go then. The Luftwaffe will wait. It won\'t, actually.'); return; }
      flag('lightsDone', true); marker('sarge', null);
      artifact('A piece of shrapnel', 'A jagged lump of anti-aircraft shell. London children collected shrapnel after raids and swapped the best pieces at school.');
      await say('sarge', 'Lovely. The Prime Minister is over at the bomb site on the west side. Go on.');
      objective('Meet Winston Churchill at the bomb site (west).');
      marker('churchill', '!');
    },
    async churchill() {
      if (flag('finalDone')) { await say('churchill', 'Go. And never, never give in.'); return; }
      if (!flag('lightsDone')) { await say('churchill', 'Not now. I am looking at what is left of this street.'); return; }
      if (!flag('cTalked')) {
        flag('cTalked', true);
        await say('churchill', 'Churchill. I come to the bomb sites to let people see I am here. They shout "We can take it!" and I believe them. In June, when France fell, I told Parliament that if the Empire lasts a thousand years, men will say "This was their finest hour."');
        await astro('Serious notes. Over 40,000 British civilians died in the {{blitz|Blitz}}; and British and American bombers later killed several hundred thousand German civilians, in Hamburg, Dresden and other cities. Britain did not fight alone: India raised over two million volunteers, and soldiers came from Africa, the Caribbean, Canada, Australia and New Zealand. Churchill fought fiercely against Indian independence, and in 1943, under his government, around three million people died in the Bengal famine.');
        await say('churchill', 'You look like someone who reads. A test, then.');
      }
      const r = await play('final');
      if (r.exited) { await say('churchill', 'Go, then. Never give in.'); return; }
      flag('finalDone', true); marker('churchill', null);
      artifact('A ration book', 'A buff-colored Ministry of Food ration book. From 1940, bacon, butter, sugar and later meat, tea and much else were rationed.');
      await astro('London complete. Britain held on, alone in Europe, until the Soviet Union and the United States entered the war in 1941. Next: Berlin, 1938, two years earlier, where the Nazi state turns on its own Jewish citizens. It is the hardest stop in this game, and I will be serious the whole way. The portal is south.');
      objective('Walk south to the time portal.');
      portal();
    },
    async ruth() {
      await say('ruth', 'I am Ruth. I came from Berlin on a train in July 1939, with one suitcase and a label round my neck. Mama and Papa stayed. They wrote every week until the war started. Now the letters only come through the Red Cross, twenty-five words at a time.');
      await astro('About 10,000 mostly Jewish children came to Britain on the {{kindertransport|Kindertransport}}. Their parents were not allowed to come with them, and most of those parents were murdered in the Holocaust. You will see why they had to leave in the next city.');
    },
    async jan() {
      await say('jan', 'Jan, 303 Squadron. Polish. Germany took my country in 1939, so I fly from England. The British thought we could not fly their Hurricanes. Then we shot down more German planes than any other squadron in the battle.');
      await astro('About a fifth of the RAF\'s fighter pilots in the {{battleofbritain|Battle of Britain}} came from outside Britain: Poles, Czechs, Canadians, New Zealanders and others. 303 Squadron was the highest-scoring squadron of the battle.');
    },
    async alfie() {
      if (flag('huntDone')) { await say('alfie', 'All five! Mum says I can stay in London now. I think. Maybe.'); return; }
      if (flag('huntStarted')) { await say('alfie', `You have found ${api.inventionsFound()} of 5! Use the radar. More bars means closer!`); return; }
      marker('alfie', null);
      await say('alfie', 'I got evacuated to a farm in Devon. Cows! I came back. Five things fell out of my bag all down the street. Help me find them?');
      await astro('Radar on. Five pieces of the home front.');
      flag('huntStarted', true);
      api.startHunt();
    },
  };
}

export const QUIZ1 = {
  title: 'London Round 1 · The Road to War',
  subtitle: 'Live from the top deck of a number 13 bus, October 1940',
  time: 25,
  friend: { name: 'Ita Ekpenyon' },
  questions: [
    { q: 'What was appeasement?', options: [{ t: 'A military alliance of Britain and France against Germany' }, { t: 'Giving in to Hitler\'s demands to avoid war', ok: true }, { t: 'A plan to rebuild German industry after 1919' }, { t: 'A peace treaty signed in 1940' }], why: '{{appeasement|Appeasement}}, most famously at Munich in September 1938.' },
    { q: 'What did Germany invade on 1 September 1939, starting the war in Europe?', options: [{ t: 'France and Belgium together' }, { t: 'The Soviet Union' }, { t: 'Poland', ok: true }, { t: 'Britain\'s Channel Islands' }], why: 'Britain and France declared war two days later.' },
    { q: 'What made German blitzkrieg so fast?', options: [{ t: 'Tanks, aircraft and motorized troops attacking together', ok: true }, { t: 'Long trench lines like those of 1914, dug before each attack' }, { t: 'Huge armies of cavalry on fast horses' }, { t: 'Naval landings behind enemy lines along every coast' }], why: '{{blitzkrieg|Blitzkrieg}}: the lesson of the trenches, learned the German way.' },
    { q: 'What did the Nazi-Soviet Pact of August 1939 do?', options: [{ t: 'It made Germany and the USSR promise not to fight, and secretly split Poland', ok: true }, { t: 'It created a communist government in Germany, with Soviet advisers running every ministry' }, { t: 'It made the USSR an ally of Britain and France against Hitler' }, { t: 'It ended the Spanish Civil War' }], why: 'Two enemies, briefly partners.' },
    { q: 'Why did Germany need to win the Battle of Britain?', options: [{ t: 'To control the skies before invading Britain', ok: true }, { t: 'To capture British colonies in Africa and the Middle East' }, { t: 'To rescue Italian prisoners' }, { t: 'To force the United States to stay neutral for the rest of the war' }], why: '{{battleofbritain|The Battle of Britain}}. Without air control, no invasion.' },
    { q: 'What gave the RAF early warning of German raids?', options: [{ t: 'Spies in Berlin' }, { t: 'Radar stations on the coast', ok: true }, { t: 'Carrier pigeons from France' }, { t: 'Telegraphs from neutral Ireland' }], why: '{{radar|Radar}}: the Chain Home network.' },
    { q: 'What was the evacuation from Dunkirk in 1940?', options: [{ t: 'The rescue of over 300,000 Allied soldiers from France by sea', ok: true }, { t: 'A German retreat from Belgium after a failed attack on the coast' }, { t: 'The removal of hundreds of thousands of children from London to the countryside' }, { t: 'A naval battle off the coast of Norway' }], why: 'Late May to early June 1940, with hundreds of small civilian boats.' },
    { q: 'Which country\'s 1940 defeat left Britain without a major ally in Europe?', options: [{ t: 'Italy' }, { t: 'France', ok: true }, { t: 'Poland' }, { t: 'Sweden' }], why: 'France surrendered in June 1940.' },
  ],
};

export const QUIZ_FINAL = {
  title: 'London Grand Final · Total War',
  subtitle: 'Live from a bomb site in Marylebone, with Winston Churchill',
  time: 30,
  friend: { name: 'Sid the conductor' },
  questions: [
    { q: 'Which BEST shows that World War II was a total war?', options: [{ t: 'Whole economies were mobilized, and cities full of civilians were bombed', ok: true }, { t: 'Only professional soldiers took part, while factories and farms carried on as in peacetime' }, { t: 'It lasted only a few months' }, { t: 'Civilians were protected by international law and never targeted' }], why: '{{totalwar|Total war}}.' },
    { q: 'How did Britain\'s empire contribute to the war?', options: [{ t: 'Millions of colonial soldiers and workers, and raw materials', ok: true }, { t: 'It stayed neutral, and traded with both sides' }, { t: 'All its colonies became independent in 1939 and refused to fight' }, { t: 'Only Canada sent anything: a few ships and some wheat for bread' }], why: 'India alone raised over two million volunteers.' },
    { q: 'How did British women\'s roles change in the war?', options: [{ t: 'They were banned from all paid work for the duration, to keep jobs for returning soldiers' }, { t: 'Many worked in factories and joined the services and civil defence', ok: true }, { t: 'They were all evacuated to Canada' }, { t: 'Nothing changed, since women were kept out of all war work' }], why: 'From 1941, unmarried women could be conscripted.' },
    { q: 'Why did governments ration food in World War II?', options: [{ t: 'To share scarce food fairly while ships were sunk', ok: true }, { t: 'To make the population healthier by eating less' }, { t: 'Because farmers refused to work until wages doubled, and went on strike' }, { t: 'To punish people who had refused to join the army' }], why: 'German submarines attacked Britain\'s food imports.' },
    { q: 'What was Lend-Lease (1941)?', options: [{ t: 'A German plan to rent Soviet oil fields in the Caucasus in exchange for machines' }, { t: 'A British tax on companies that made profits from the war' }, { t: 'US supply of weapons and goods to Britain and later the USSR', ok: true }, { t: 'An agreement to share radar with Japan' }], why: 'America became the "arsenal of democracy" before it entered the war.' },
    { q: 'Which BEST compares the bombing of Shanghai in 1937 and London in 1940?', options: [{ t: 'Both were bombed to terrorize civilians and break the will to fight', ok: true }, { t: 'Both were bombed by the Soviet Union early in the war' }, { t: 'Neither caused civilian deaths, because both cities had been fully evacuated' }, { t: 'Both happened after the atomic bomb' }], why: 'Comparison: air power and civilians.' },
    { q: 'Which technology did the war speed up most?', options: [{ t: 'Steam-powered sailing ships and horse-drawn wagons' }, { t: 'Hand-copied manuscripts' }, { t: 'Water mills and windmills' }, { t: 'Radar, jet engines, computers and nuclear weapons', ok: true }], why: 'War drove science, for good and for terrible ends.' },
    { q: 'What did the bombing of German cities like Hamburg and Dresden show?', options: [{ t: 'Only the Axis powers ever deliberately targeted civilian areas in the war' }, { t: 'The Allies also bombed civilians on a huge scale', ok: true }, { t: 'Germany was never bombed' }, { t: 'Bombing alone forced Germany to surrender in 1940' }], why: 'Hamburg 1943, Dresden 1945. Historians still debate it.' },
    { source: { h: 'Source: Ita Ekpenyon, "Some Experiences of an African Air-Raid Warden", 1943 (paraphrased)', text: 'Some people in the shelters told others to go back to their own countries, and some tried to practice segregation. I told them that though I am an air raid warden in London, I am still an African, and asked for friendliness and comradeship at this trying time for the Empire.' }, q: 'What does this source show about wartime Britain?', options: [{ t: 'Racism existed, even as people faced the bombing together', ok: true }, { t: 'There was no racism at all in Britain during the war' }, { t: 'Africans were not allowed in London' }, { t: 'Shelters were run by the army, which kept groups apart by law' }], why: 'A more complicated picture than "Blitz spirit".' },
    { source: { h: 'Same source', text: '"...at this trying time in the history of the Empire."' }, q: 'Which BEST explains why the author appeals to the Empire?', options: [{ t: 'He wanted Nigeria to leave the Empire immediately and make peace with Germany' }, { t: 'He was writing for a German audience, to weaken support for the war' }, { t: 'Colonial subjects were fighting for Britain and could claim equal respect', ok: true }, { t: 'He was a British government minister' }], why: 'Context: the war raised colonial demands for equality and, later, independence.' },
  ],
};

export function journal(state) {
  const f = state.flags;
  return [
    { done: f.sheltersDone, started: true, name: 'Big puzzle: Anderson Shelters', hint: 'Mr. Ekpenyon, at the warden\'s post (east).', game: 'shelters' },
    { done: f.quiz1Done, started: f.sheltersDone, name: 'Game show: London Round 1', hint: f.sheltersDone ? 'Sid the conductor, by the bus.' : 'Locked.', game: 'quiz1' },
    { done: f.lightsDone, started: f.quiz1Done, name: 'Big puzzle: Searchlights', hint: f.quiz1Done ? 'Sergeant Harris, at the searchlight (north-east).' : 'Locked.', game: 'lights' },
    { done: f.finalDone, started: f.lightsDone, name: 'Game show: London Grand Final', hint: f.lightsDone ? 'Winston Churchill, at the bomb site (west).' : 'Locked.', game: 'final' },
  ];
}
export const RESULTS = [['shelters', 'Anderson Shelters'], ['quiz1', 'Time Trivia Round 1'], ['lights', 'Searchlights'], ['final', 'London Grand Final']];
export const LEARNED = 'After {{appeasement|appeasement}} failed, Germany\'s {{blitzkrieg|blitzkrieg}} conquered much of Europe by June 1940. Helped by {{radar|radar}}, the RAF won the {{battleofbritain|Battle of Britain}}, but the {{blitz|Blitz}} brought {{totalwar|total war}} to British cities. Civilians in the {{arp|ARP}}, women in factories and soldiers from across the empire kept Britain fighting, while refugees like the {{kindertransport|Kindertransport}} children found safety there.';

export const INVENTIONS = [
  { id: 'radio', name: 'A wireless set', ic: '📻', pos: [-24, 20], text: 'Families gathered round the wireless for the BBC news and Churchill\'s speeches. The BBC also broadcast to occupied Europe and the empire.' },
  { id: 'gasmask', name: 'A child\'s gas mask', ic: '😷', pos: [22, -16], text: 'Some masks for small children were made bright red and blue, with a floppy nose, so they would not be afraid to wear them. Nicknamed "Mickey Mouse" masks.' },
  { id: 'stirrup', name: 'A stirrup pump', ic: '🧯', pos: [-12, -14], text: 'A hand pump and a bucket of water: every street\'s weapon against incendiary bombs.' },
  { id: 'spam', name: 'A tin of Spam', ic: '🥫', pos: [12, 20], text: 'Tinned meat from America, sent under Lend-Lease from 1941. For many British families, Spam tasted of the war.' },
  { id: 'poster', name: 'A "Dig for Victory" poster', ic: '🥕', pos: [24, 4], text: 'People turned gardens, parks and even the moat of the Tower of London into vegetable plots to grow more food.' },
];
export const HUNT_HINT = 'Alfie, the evacuee, near the portal path on the south side.';
export const HUNT_DONE = { artifact: ['Pieces of the home front', 'A wireless, a gas mask, a stirrup pump, a tin of Spam and a poster: news, fear, fire, food and gardens, the whole of total war in one street.'], kid: 'alfie', bubble: 'All five! Alfie will want to see these. Go and tell him.' };
