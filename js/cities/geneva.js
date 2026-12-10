// Level 9 · City 4: Geneva, May 1980, the World Health Assembly declares smallpox eradicated
// AP World History: Modern, Topic 9.2 Technological Advances and Limitations After 1900: Disease and Topic 9.8
// Institutions Developing in a Globalized World (the WHO and UN, vaccines, cooperation across the Cold War, new diseases).
// Structure: opening film → 2 big puzzles (Ring Vaccination, Duplicate Reports) + 2 game shows, plus the hunt.
import { buildGeneva } from './geneva-world.js';
import { ringVaccination, duplicateReports } from '../puzzles45.js';
import { quizShow } from '../quizshow.js';

export const buildWorld = buildGeneva;
export const MUSIC = { intro: 'audio/music/geneva-intro.mp3', walk: 'audio/music/geneva-walk.mp3' };
export const VOICES = { rahman: 230, favre: 210, ingrid: 470, sokolova: 420, tesfaye: 250, lukas: 300, lena: 560 };
export const LOWER = ['who', 'eradication', 'vaccine', 'ngo2'];
export const NEXT = null;
export const START_HINT = 'The <b>!</b> marks your mission. Dr. Rahman is outside the World Health Organization building on the west side.';
export const GAMES = { ring: p => ringVaccination(p), reports: p => duplicateReports(p), quiz1: () => quizShow(QUIZ1), final: () => quizShow(QUIZ_FINAL) };
export const GAME_NAMES = { ring: 'Ring Vaccination', reports: 'Duplicate Reports', quiz1: 'Time Trivia: Geneva Round 1', final: 'Geneva Grand Final' };

export const WARDROBE = [
  { id: 'fieldteam', name: 'Field team khakis', note: 'The practical khaki shirt and trousers of the WHO surveillance teams who walked, drove and flew to find the last cases.', boy: { shirt: 0xb8a878, pants: 0x7a6a4a, belt: 0x3a2a1a, hat: 'cap', hatColor: 0x5a9ad8 }, girl: { shirt: 0xb8a878, pants: 0x7a6a4a, belt: 0x3a2a1a, hat: 'cap', hatColor: 0x5a9ad8, hair: 'ponytail' } },
  { id: 'delegate', name: 'Delegate\'s suit', note: 'A dark suit for the World Health Assembly in the Palais des Nations, with a badge on the lapel.', boy: { shirt: 0x2a2e3a, pants: 0x2a2e3a, belt: 0x1b1b1b, hat: 'none' }, girl: { shirt: 0x2a2e3a, pants: 0x2a2e3a, robe: true, belt: 0x1b1b1b, hat: 'none', hair: 'bun' } },
  { id: 'labcoat', name: 'Lab coat', note: 'The white coat of the virologists who tested samples to confirm, or rule out, every suspected case.', boy: { shirt: 0xf4f4f4, pants: 0x3a3a44, robe: true, belt: 0xd8d8d8, hat: 'none' }, girl: { shirt: 0xf4f4f4, pants: 0x3a3a44, robe: true, belt: 0xd8d8d8, hat: 'none', hair: 'short' } },
];

export const LEVEL = {
  id: 'L9-geneva',
  title: 'Level 9 · Globalization',
  place: 'Geneva, Switzerland · May 1980',
  currency: { name: 'francs', label: 'Swiss francs', glyph: 'Fr.', note: 'The Swiss franc, the currency of a famously neutral country, home of the Red Cross and many UN agencies.', rate: 0.6 },
  start: { x: 0, z: 19 },
  artifactsTotal: 5,
  cityName: 'Geneva',
};

export const GLOSSARY = {
  'who': { term: 'World Health Organization (WHO)', def: 'The UN agency for international public health, founded in 1948 and based in Geneva.', vi: 'Tổ chức Y tế Thế giới (WHO)' },
  'eradication': { term: 'Eradication', def: 'Wiping out a disease everywhere in the world, forever. Smallpox is the only human disease ever eradicated.', vi: 'xóa sổ (bệnh)' },
  'vaccine': { term: 'Vaccine', def: 'A substance that trains the immune system to fight a disease. Edward Jenner made the first, against smallpox, in 1796.', vi: 'vắc-xin' },
  'smallpox': { term: 'Smallpox', def: 'A deadly, highly contagious disease caused by the variola virus, spread from person to person. It killed about three in ten of those infected.', vi: 'bệnh đậu mùa' },
  'ringvacc': { term: 'Surveillance and containment', def: 'The strategy that beat smallpox: find each case quickly, isolate it, and vaccinate everyone around it in a "ring".', vi: 'giám sát và khoanh vùng (tiêm chủng vòng)' },
  'ngo2': { term: 'International Committee of the Red Cross', def: 'A humanitarian organization founded in Geneva in 1863 that helps victims of war and works to protect prisoners and civilians.', vi: 'Ủy ban Chữ thập đỏ Quốc tế' },
  'hiv': { term: 'HIV/AIDS', def: 'A disease caused by a virus that destroys the immune system. First identified in 1981, it became a global pandemic, worst in sub-Saharan Africa.', vi: 'HIV/AIDS' },
  'un': { term: 'United Nations (UN)', def: 'The organization of the world\'s countries, founded in 1945 to keep peace and promote cooperation, with agencies for health, food, children, refugees and more.', vi: 'Liên Hợp Quốc' },
};

export const CAST = {
  rahman: { name: 'Dr. Rahman', title: 'WHO epidemiologist from Bangladesh', look: { shirt: 0xb8a878, pants: 0x7a6a4a, hat: 'none', face: 'smile', belt: 0x3a2a1a, hairColor: 0x2a2a2a, skin: 0x9a6a48 }, pos: [-14.4, -4], face: Math.PI / 2, marker: '!' },
  favre: { name: 'Monsieur Favre', title: 'Café owner, and game show host', look: { shirt: 0xf4f4f4, pants: 0x2a2a2a, hat: 'none', face: 'grin', belt: 0x1b1b1b, hairColor: 0x8a8a8a, skin: 0xf0c8a0 }, pos: [-8.6, 10], face: Math.PI / 2, marker: null },
  ingrid: { name: 'Ingrid', title: 'Statistician, Smallpox Eradication unit', look: { shirt: 0xf4f4f4, pants: 0x3a3a44, robe: true, hat: 'none', face: 'smile', belt: 0xd8d8d8, hair: 'long', hairColor: 0xe8d090, skin: 0xf4d0b0 }, pos: [14.6, 9], face: -Math.PI / 2, marker: null },
  sokolova: { name: 'Dr. Sokolova', title: 'Soviet delegate, virologist', look: { shirt: 0x2a2e3a, pants: 0x2a2e3a, robe: true, hat: 'none', face: 'stern', belt: 0x1b1b1b, hair: 'bun', hairColor: 0x8a6a4a, skin: 0xf4d0b0 }, pos: [0, -17.6], face: 0, marker: null },
  tesfaye: { name: 'Tesfaye', title: 'Vaccinator from Ethiopia', look: { shirt: 0xb8a878, pants: 0x7a6a4a, hat: 'cap', hatColor: 0x5a9ad8, face: 'grin', belt: 0x3a2a1a, skin: 0x6a4028 }, pos: [8, -8], face: -Math.PI / 2, marker: null },
  lukas: { name: 'Lukas', title: 'Red Cross volunteer', look: { shirt: 0xf4f4f4, pants: 0x3a3a44, hat: 'none', face: 'smile', belt: 0xd42a1c, skin: 0xf0c8a0, hairColor: 0x8a5a2a }, pos: [-16.6, 18], face: Math.PI / 2, marker: null },
  lena: { name: 'Lena', title: 'Schoolgirl', look: { shirt: 0xd42a1c, pants: 0x2a3a6a, hat: 'none', face: 'grin', skin: 0xf4d0b0, hair: 'braids', hairColor: 0xc8a060 }, pos: [-2.2, 17.4], face: 0, marker: '?' },
};

export const OBJECTIVE_START = 'Find Dr. Rahman outside the WHO building (west).';

export const CINEMATIC = [
  { type: 'image', audio: 'audio/l9d/cine1.mp3', dur: 10.6, text: 'For thousands of years, smallpox killed and scarred people on every continent. In the twentieth century alone, it killed perhaps three hundred million.',
    imgs: [{ file: 'Smallpox vaccine.jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'A smallpox vaccination kit. CDC, public domain.' }] },
  { type: 'image', audio: 'audio/l9d/cine2.mp3', dur: 11.8, text: 'In 1967, the World Health Organization began a campaign to wipe it out, with a simple forked needle, and teams who hunted down every last case.',
    imgs: [{ file: 'Smallpox vaccination needle.jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'The tip of a bifurcated needle. CDC, James Gathany, public domain.' }] },
  { type: 'image', audio: 'audio/l9d/cine3.mp3', dur: 6.2, text: 'In May 1980, the nations of the world met in Geneva to hear the result.',
    imgs: [{ file: 'Flags onu geneva2.jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'Flags at the Palais des Nations, Geneva. © Yann Forget / Wikimedia Commons / CC BY-SA 3.0.' }] },
  { type: 'game', audio: 'audio/l9d/cine4.mp3', dur: 3.8, text: 'Welcome to Geneva, May 1980.',
    from: [0, 26, 44], to: [0, 9, 30], look: [0, 1, 19], lookTo: [0, 1, 19] },
];

export const INTRO = [
  { title: 'Welcome to Geneva', body: 'Tap <span class="term" data-k="who">underlined words</span> for definitions and the Vietnamese.<br><br>The money here is the Swiss <b>franc</b>.', astro: 'Geneva: chocolate, clocks, a giant fountain, and more international organizations per square meter than anywhere on Earth. This week, something is happening here that has never happened before in human history.' },
];

export function quests(api) {
  const { say, astro, flag, artifact, objective, marker, portal, play } = api;
  return {
    async rahman() {
      if (flag('ringDone')) { await say('rahman', 'Thank you. Monsieur Favre, at the café, is waiting for you with coffee and questions. He always has questions.'); return; }
      if (api.progressOf('ring')) await say('rahman', 'Back to the maps? Good.');
      else {
        await say('rahman', 'Dr. Rahman. Five years ago I was in a village in Bangladesh, tracking one of the last cases of the deadliest form of smallpox in the world. We could not vaccinate everyone. So we found every case, and built a wall of vaccinated people around it. Here, I will show you how. Try the training maps.');
        await astro('{{ringvacc|Surveillance and containment}} beat {{smallpox|smallpox}}. Find the case, vaccinate the ring. This is the plague puzzle from Venice in 1348: the same problem, six hundred years later, but now with a weapon that works.');
      }
      const r = await play('ring');
      if (r.exited) { await say('rahman', 'Go, but remember: every day you wait, the ring gets bigger.'); return; }
      flag('ringDone', true); marker('rahman', null);
      artifact('A recognition card', 'A small card with a photo of a child with smallpox, shown in villages to ask: "Have you seen anyone with this?"');
      await say('rahman', 'Excellent. You would have made a good field officer. Take this card. Now go and see Monsieur Favre, at the café, west of the road.');
      objective('Find Monsieur Favre at the café (west of the road).');
      marker('favre', '!');
    },
    async favre() {
      if (flag('ringDone') && !flag('quiz1Done')) {
        await say('favre', 'Favre! For forty years I serve coffee to diplomats. They argue, they sign, they argue again. But this week, nobody argues. Sit, sit! Welcome to Astro\'s Time Trivia, Geneva edition. The croissants are for winners only.');
        const r = await play('quiz1');
        if (r.exited) { await say('favre', 'You leave before the croissant? Incroyable.'); return; }
        flag('quiz1Done', true); marker('favre', null);
        artifact('A café receipt', 'A receipt from Café Favre, with "Bravo!" written on the back.');
        await say('favre', 'Bravo! Now, Ingrid, at the records building on the east side, she is drowning in paper. Go and help her.');
        objective('Find Ingrid at the records building (east).');
        marker('ingrid', '!');
        return;
      }
      await say('favre', 'Switzerland is neutral. We do not take sides. We just take everybody\'s coffee orders.');
    },
    async ingrid() {
      if (flag('reportsDone')) { await say('ingrid', 'The register is clean! Dr. Sokolova, from the Soviet delegation, is outside the Palais to the north. She asked for you.'); return; }
      if (!flag('quiz1Done')) { await say('ingrid', 'Ingrid. Sorry. Paper. So much paper.'); return; }
      if (api.progressOf('reports')) await say('ingrid', 'Back to the reports? Thank you.');
      else {
        await say('ingrid', 'Ingrid, from Sweden. I count. Every case, from every country, for thirteen years. When one village reports a case, and the district reports it too, and the capital reports it a third time, we must strike out the copies. Count a case twice and we waste a team. Miss a case and smallpox comes back. Help me check the last registers?');
        await astro('Good data won the war on smallpox as much as needles did. This is the Hitori puzzle from Moscow, where you shaved Peter the Great\'s boyars. Now you are striking out duplicate reports. Same rules.');
      }
      const r = await play('reports');
      if (r.exited) { await say('ingrid', 'Go. The paper is not going anywhere. Unfortunately.'); return; }
      flag('reportsDone', true); marker('ingrid', null);
      artifact('A case register page', 'A page from the global smallpox register, every line checked twice and initialed.');
      await say('ingrid', 'Perfect. Now go north, to the Palais des Nations. Dr. Sokolova is waiting.');
      objective('Find Dr. Sokolova outside the Palais des Nations (north).');
      marker('sokolova', '!');
    },
    async sokolova() {
      if (flag('finalDone')) { await say('sokolova', 'Thank you. Now, if you will excuse me, we have a vote to take.'); return; }
      if (!flag('reportsDone')) { await say('sokolova', 'Excuse me. The session is about to begin.'); return; }
      if (!flag('sTalked')) {
        flag('sTalked', true);
        await say('sokolova', 'Sokolova, virologist, Soviet delegation. Our two countries point missiles at each other. And yet: it was the Soviet Union that proposed this campaign, in 1958, and gave hundreds of millions of doses of vaccine. The Americans gave money, experts and the needle. Today, in this hall, we agree.');
        await astro('That is true. Smallpox eradication was one of the great examples of cooperation across the Cold War. On 8 May 1980, the World Health Assembly officially declared that smallpox had been {{eradication|eradicated}}: the first, and still the only, human disease ever wiped out.');
        await astro('Serious notes. Just a year later, in 1981, doctors identified a new disease: {{hiv|HIV/AIDS}}. It became a global pandemic that has killed tens of millions, above all in sub-Saharan Africa. Medicine extended lives everywhere in the 1900s, but new diseases, and old ones like malaria and tuberculosis, remained, hitting the poorest hardest.');
        await astro('Dr. Sokolova has prepared a final review for the delegates. In five languages. You get the English one.');
      }
      const r = await play('final');
      if (r.exited) { await astro('Come back when you are ready.'); return; }
      flag('finalDone', true); marker('sokolova', null);
      artifact('The certificate', 'A copy of the declaration of the 33rd World Health Assembly: "the world and all its peoples have won freedom from smallpox".');
      await astro('Geneva complete. Countries that agreed on almost nothing agreed on this, and the world changed. One last stop: Rio de Janeiro, 1992, where the nations try to agree on the future of the whole planet. The portal is south.');
      objective('Walk south to the time portal.');
      portal();
    },
    async tesfaye() {
      await say('tesfaye', 'Tesfaye, from Ethiopia. In 1974 I was nineteen. I walked for days into the highlands with a bag of vaccine and a needle. There was a war, a famine, and mountains with no roads. Sometimes we went by mule, sometimes by helicopter. Ethiopia was one of the last countries with smallpox. I came to Geneva to see the end of it.');
      await astro('Most of the work of eradication was done by tens of thousands of local health workers like Tesfaye, not by foreign experts. In Ethiopia and Somalia, teams worked through civil war and drought to reach the last cases.');
    },
    async lukas() {
      await say('lukas', 'Lukas, Red Cross volunteer. The Red Cross was founded here in Geneva, in 1863, by a businessman named Henri Dunant who saw thousands of wounded soldiers left to die after a battle. Today we help in wars and disasters all over the world. And the Geneva Conventions, the rules of war, were signed here too.');
      await astro('Geneva shows how the 1900s built a web of global institutions: the {{un|UN}} and its agencies, the {{ngo2|Red Cross}}, and later trade bodies like the World Trade Organization. None of them can force countries to act, but they help countries act together.');
    },
    async lena() {
      if (flag('huntDone')) { await say('lena', 'All five! I am going to be a doctor. A doctor for the whole world!'); return; }
      if (flag('huntStarted')) { await say('lena', `You have found ${api.inventionsFound()} of 5! Use the radar. More bars means closer!`); return; }
      marker('lena', null);
      await say('lena', 'My mother works at the WHO, and I took five things from her office to show my class, and now I lost them! Help me find them, please?');
      await astro('Radar on. Five tools that changed world health.');
      flag('huntStarted', true);
      api.startHunt();
    },
  };
}

export const QUIZ1 = {
  title: 'Geneva Round 1 · The End of Smallpox',
  subtitle: 'Live from Café Favre, May 1980',
  time: 25,
  friend: { name: 'Dr. Rahman' },
  questions: [
    { q: 'Which disease did the WHO declare eradicated in 1980?', options: [{ t: 'Polio, after a worldwide vaccination campaign' }, { t: 'Smallpox', ok: true }, { t: 'Malaria, after spraying DDT in every tropical country' }, { t: 'Influenza' }], why: '{{smallpox|Smallpox}}, the only human disease ever eradicated.' },
    { q: 'Who made the first vaccine, against smallpox, in 1796?', options: [{ t: 'Louis Pasteur, in his laboratory in Paris' }, { t: 'Edward Jenner', ok: true }, { t: 'Marie Curie, using radiation' }, { t: 'Alexander Fleming' }], why: 'Jenner used cowpox. "Vaccine" comes from vacca, Latin for cow.' },
    { q: 'What was "surveillance and containment"?', options: [{ t: 'Finding each case fast and vaccinating everyone around it', ok: true }, { t: 'Vaccinating every single person on Earth at the same time, on one day' }, { t: 'Closing all borders until the disease had died out by itself' }, { t: 'Spraying whole cities with medicine from aircraft' }], why: '{{ringvacc|Ring vaccination}}.' },
    { q: 'Which BEST explains why smallpox could be eradicated?', options: [{ t: 'It spread only between people, and a cheap, stable vaccine existed', ok: true }, { t: 'It was a mild disease, so people were happy to report it to the authorities' }, { t: 'Animals carried it, so killing animals ended it' }, { t: 'It disappeared by itself once living standards rose' }], why: 'No animal reservoir meant nowhere for the virus to hide.' },
    { q: 'Which two Cold War rivals both supported the eradication campaign?', options: [{ t: 'The United States and the Soviet Union', ok: true }, { t: 'China and Japan, which had fought each other in World War II' }, { t: 'India and Pakistan, after Partition' }, { t: 'Britain and France, the old empires' }], why: 'The USSR proposed it in 1958 and gave vaccine; the US gave funds and experts.' },
    { q: 'Where was the last natural case of smallpox, in 1977?', options: [{ t: 'Somalia', ok: true }, { t: 'India, where the largest campaign of all was run in the early 1970s' }, { t: 'Brazil' }, { t: 'Switzerland' }], why: 'Ali Maow Maalin, a hospital cook in Merca, recovered.' },
    { q: 'What does the WHO do?', options: [{ t: 'Coordinates international public health', ok: true }, { t: 'Runs every hospital in the world and pays all doctors\' salaries' }, { t: 'Makes all the world\'s vaccines in its own factories' }, { t: 'Keeps the peace between countries' }], why: '{{who|WHO}}, founded 1948, a UN agency.' },
    { q: 'Which earlier disease outbreak killed tens of millions of people in 1918 to 1919?', options: [{ t: 'The influenza pandemic', ok: true }, { t: 'The Black Death, which had returned to Europe after five hundred years' }, { t: 'The return of the Black Death' }, { t: 'A cholera outbreak in India' }], why: 'Spread by soldiers at the end of World War I, it killed more people than the war.' },
  ],
};

export const QUIZ_FINAL = {
  title: 'Geneva Grand Final · Healing the World',
  subtitle: 'With Dr. Sokolova, at the Palais des Nations, May 1980',
  time: 30,
  friend: { name: 'Ingrid' },
  questions: [
    { q: 'Which BEST describes a limit of medical progress after 1900?', options: [{ t: 'New diseases like HIV/AIDS emerged, and poor countries had less access to care', ok: true }, { t: 'Medicine stopped improving after 1950, because doctors had cured every known disease' }, { t: 'Life expectancy fell everywhere' }, { t: 'Vaccines stopped working after the 1950s' }], why: 'Topic 9.2: technology extended life, but unequally, and diseases adapted.' },
    { q: 'Which disease, first identified in 1981, became a global pandemic?', options: [{ t: 'HIV/AIDS', ok: true }, { t: 'Smallpox, which came back from a laboratory accident and spread across the world' }, { t: 'The Black Death' }, { t: 'Scurvy' }], why: '{{hiv|HIV/AIDS}}: hardest hit was sub-Saharan Africa.' },
    { q: 'Which BEST explains why life expectancy rose around the world in the 1900s?', options: [{ t: 'Vaccines, antibiotics, clean water and better food', ok: true }, { t: 'People stopped working and spent all their time resting, thanks to automation' }, { t: 'The end of all wars between countries after 1945' }, { t: 'People moving from villages to large cities' }], why: 'Penicillin (from the 1940s), vaccines and sanitation saved hundreds of millions.' },
    { q: 'What was the Green Revolution?', options: [{ t: 'New seeds, fertilizers and irrigation that greatly raised harvests', ok: true }, { t: 'An environmental movement that banned all chemical fertilizers in Asia' }, { t: 'A communist revolution in Ireland' }, { t: 'Planting forests in the Sahara to stop the desert from spreading' }], why: 'From the 1960s, it fed millions in Mexico, India and beyond, but used much water and chemicals.' },
    { q: 'Which organization, founded in Geneva in 1863, helps victims of war?', options: [{ t: 'The International Committee of the Red Cross', ok: true }, { t: 'The League of Nations, created by the Treaty of Versailles after World War I' }, { t: 'NATO, the North Atlantic Treaty Organization' }, { t: 'The League of Nations' }], why: '{{ngo2|Red Cross}}, founded by Henri Dunant.' },
    { q: 'Which BEST describes the purpose of the United Nations?', options: [{ t: 'To keep peace and promote cooperation between countries', ok: true }, { t: 'To act as a world government with its own army that can overrule any country' }, { t: 'To run the world economy from a single central bank' }, { t: 'To spread one religion to every country' }], why: '{{un|UN}}, 1945, the successor to the League of Nations.' },
    { q: 'Which BEST explains why smallpox eradication worked during the Cold War?', options: [{ t: 'Both superpowers saw a shared benefit and worked through the WHO', ok: true }, { t: 'The Cold War had already ended by 1967, so all countries were friends' }, { t: 'The disease only existed in neutral countries' }, { t: 'It was done by one country alone, without help from the others' }], why: 'Global institutions can work when interests align.' },
    { q: 'Which BEST compares the fight against smallpox with the response to the Black Death?', options: [{ t: 'Both used isolation, but in 1980 science explained the cause and offered a vaccine', ok: true }, { t: 'Both were ended by the same vaccine, invented in Venice in 1348' }, { t: 'Neither used quarantine, since people in both periods believed it spread the disease further' }, { t: 'Both happened in Geneva' }], why: 'Continuity (isolation) and change (germ theory and vaccines).' },
    { source: { h: 'Source: Resolution of the 33rd World Health Assembly, Geneva, 8 May 1980', text: '"…the world and all its peoples have won freedom from smallpox, which was a most devastating disease sweeping in epidemic form through many countries since earliest time…"' }, q: 'Why did the Assembly say "the world and all its peoples" rather than naming one country?', options: [{ t: 'Eradication required every country to succeed, through global cooperation', ok: true }, { t: 'Only one country had ever had smallpox' }, { t: 'The WHO wanted to hide which countries had paid for the campaign and which had refused' }, { t: 'It was a mistake made when the text was translated from French' }], why: 'A disease is gone only when it is gone everywhere.' },
    { source: { h: 'Same source', text: '"…freedom from smallpox…"' }, q: 'Which development of the 1900s does this source BEST illustrate?', options: [{ t: 'International institutions achieving goals no single country could', ok: true }, { t: 'The decline of all international organizations after 1945' }, { t: 'The spread of new diseases through air travel and growing world trade' }, { t: 'Decolonization in Africa and Asia' }], why: 'Topic 9.8: institutions developing in a globalized world.' },
  ],
};

export function journal(state) {
  const f = state.flags;
  return [
    { done: f.ringDone, started: true, name: 'Big puzzle: Ring Vaccination', hint: 'Dr. Rahman, outside the WHO building (west).', game: 'ring' },
    { done: f.quiz1Done, started: f.ringDone, name: 'Game show: Geneva Round 1', hint: f.ringDone ? 'Monsieur Favre, at the café (west of the road).' : 'Locked.', game: 'quiz1' },
    { done: f.reportsDone, started: f.quiz1Done, name: 'Big puzzle: Duplicate Reports', hint: f.quiz1Done ? 'Ingrid, at the records building (east).' : 'Locked.', game: 'reports' },
    { done: f.finalDone, started: f.reportsDone, name: 'Grand Final: Healing the World', hint: f.reportsDone ? 'Dr. Sokolova, outside the Palais des Nations (north).' : 'Locked.', game: 'final' },
  ];
}
export const RESULTS = [['ring', 'Ring Vaccination'], ['quiz1', 'Time Trivia Round 1'], ['reports', 'Duplicate Reports'], ['final', 'Grand Final: Healing the World']];
export const LEARNED = 'In 1980 the {{who|World Health Organization}} declared {{smallpox|smallpox}} {{eradication|eradicated}}, after a campaign that used {{vaccine|vaccines}}, the bifurcated needle and {{ringvacc|surveillance and containment}}, and that united the Cold War superpowers. It showed what institutions like the {{un|UN}} and the {{ngo2|Red Cross}} could do together. But medicine had limits: {{hiv|HIV/AIDS}} appeared in 1981, and diseases of poverty kept hitting the poorest countries hardest.';

export const INVENTIONS = [
  { id: 'needle', name: 'A bifurcated needle', ic: '💉', pos: [-26, -14], text: 'The two-pronged needle held exactly one dose between its tips. It was cheap, reusable after boiling, and easy to learn.' },
  { id: 'fridge', name: 'A cold box', ic: '🧊', pos: [24, -16], text: 'Most vaccines must be kept cold. Freeze-dried smallpox vaccine did not, which is why it could reach villages with no electricity.' },
  { id: 'microscope', name: 'A microscope', ic: '🔬', pos: [-18, 10], text: 'Laboratories in Atlanta and Moscow tested samples to confirm every suspected case. Electron microscopes could see the virus itself.' },
  { id: 'pill', name: 'Antibiotics', ic: '💊', pos: [24, 24], text: 'Penicillin, discovered by Alexander Fleming in 1928 and mass-produced from the 1940s, cured infections that had killed people for all of history.' },
  { id: 'globe', name: 'A world map with pins', ic: '🗺️', pos: [-28, 26], text: 'At WHO headquarters, a map with pins showed every known case. As the years passed, the pins came out one by one, until none were left.' },
];
export const HUNT_HINT = 'Lena, the schoolgirl, near the portal path on the south side.';
export const HUNT_DONE = { artifact: ['Five tools of world health', 'A needle, a cold box, a microscope, antibiotics and a map with pins: the tools that changed how long human beings live.'], kid: 'lena', bubble: 'All five! Lena will want to see these. Go and tell her.' };
