// Level 8 · City 1: Berlin, 15 August 1961, two days after the border closed
// AP World History: Modern, Topic 8.2 The Cold War and Topic 8.3 Effects of the Cold War (containment, alliances,
// the division of Germany and Europe, the arms race).
// Structure: opening film → 2 big puzzles (Don't Look Like You're Leaving, Divided City) + 2 game shows, plus the hunt.
import { buildBerlin1961 } from './berlin1961-world.js';
import { lookLikeADayTrip, dividedCity } from '../puzzles37.js';
import { quizShow } from '../quizshow.js';

export const buildWorld = buildBerlin1961;
export const MUSIC = { intro: 'audio/music/berlin1961-intro.mp3', walk: 'audio/music/berlin1961-walk.mp3' };
export const VOICES = { monika: 470, host: 230, becker: 260, brandt: 220, schumann: 300, erika: 480, bernd: 520 };
export const LOWER = ['coldwar', 'ironcurtain', 'containment', 'gdr'];
export const NEXT = null;
export const START_HINT = 'The <b>!</b> marks your mission. Monika, a nurse, is by the blue car on the east side of the road.';
export const GAMES = { bag: p => lookLikeADayTrip(p), city: p => dividedCity(p), quiz1: () => quizShow(QUIZ1), final: () => quizShow(QUIZ_FINAL) };
export const GAME_NAMES = { bag: 'Don\'t Look Like You\'re Leaving', city: 'Divided City', quiz1: 'Time Trivia: Berlin Round 1', final: 'Time Trivia: Berlin Grand Final' };

export const WARDROBE = [
  { id: 'student', name: 'Student look', note: 'A turtleneck, slim trousers and a short haircut: the cool look of West Berlin students around 1960.', boy: { shirt: 0x1b1b1b, pants: 0x3a3a42, belt: 0x1b1b1b, hat: 'none' }, girl: { shirt: 0x1b1b1b, pants: 0x3a3a42, belt: 0x1b1b1b, hat: 'none', hair: 'bun' } },
  { id: 'fdj', name: 'FDJ blue shirt', note: 'The blue shirt of the Free German Youth, East Germany\'s official youth organization. Most East German teenagers had to join.', boy: { shirt: 0x2a5a9a, pants: 0x2a2a3a, belt: 0x1b1b1b, hat: 'none' }, girl: { shirt: 0x2a5a9a, pants: 0x2a2a3a, robe: true, belt: 0x1b1b1b, hat: 'none', hair: 'braids' } },
  { id: 'summer', name: 'Summer dress or shirt', note: 'A light summer outfit for August. Anyone trying to leave East Berlin with a winter coat in summer looked suspicious.', boy: { shirt: 0xe8d8b8, pants: 0x6a6a5a, belt: 0x3a2a1a, hat: 'cap', hatColor: 0xd8c8a8 }, girl: { shirt: 0xc8a8c8, pants: 0xc8a8c8, robe: true, belt: 0x3a2a1a, hat: 'none', hair: 'bun' } },
];

export const LEVEL = {
  id: 'L8-berlin1961',
  title: 'Level 8 · Cold War and Decolonization',
  place: 'Berlin, Germany · 15 August 1961',
  currency: { name: 'Deutsche Marks', label: 'West German Deutsche Marks', glyph: 'DM', note: 'The Deutsche Mark, West Germany\'s currency since 1948. East Germany had its own Mark, worth far less on the open market.', rate: 10 },
  start: { x: 0, z: 19 },
  artifactsTotal: 5,
  cityName: 'Berlin',
};

export const GLOSSARY = {
  'coldwar': { term: 'Cold War (1947 to 1991)', def: 'The rivalry between the capitalist United States and the communist Soviet Union and their allies. The two superpowers never fought each other directly.', vi: 'Chiến tranh Lạnh' },
  'ironcurtain': { term: 'Iron Curtain', def: 'Churchill\'s name (1946) for the line dividing communist Eastern Europe from the West.', vi: 'Bức màn sắt' },
  'containment': { term: 'Containment', def: 'The US policy of stopping communism from spreading to new countries, through aid, alliances and, if needed, war.', vi: 'chính sách ngăn chặn' },
  'gdr': { term: 'GDR (East Germany)', def: 'The German Democratic Republic, the communist state set up in the Soviet zone in 1949. It lasted until 1990.', vi: 'Cộng hòa Dân chủ Đức (Đông Đức)' },
  'nato': { term: 'NATO (1949)', def: 'The North Atlantic Treaty Organization: a military alliance of the US, Canada and Western European states against the Soviet Union.', vi: 'Khối NATO' },
  'warsawpact': { term: 'Warsaw Pact (1955)', def: 'The Soviet Union\'s military alliance with the communist states of Eastern Europe.', vi: 'Khối Hiệp ước Warszawa' },
  'marshallplan': { term: 'Marshall Plan (1948)', def: 'American aid to rebuild Western Europe after World War II, partly to stop communism from spreading.', vi: 'Kế hoạch Marshall' },
  'airlift': { term: 'Berlin Airlift (1948 to 1949)', def: 'When Stalin blocked all roads and railways into West Berlin, the Americans and British flew in food and coal for almost a year.', vi: 'Cầu hàng không Berlin' },
};

export const CAST = {
  monika: { name: 'Monika', title: 'Nurse, from East Berlin', look: { shirt: 0xf0ebe0, pants: 0x6a6a7a, robe: true, hat: 'none', face: 'worried', belt: 0x3a3a4a, hair: 'bun', hairColor: 0x8a6a3a }, pos: [7, 7], face: -Math.PI / 2, marker: '!' },
  host: { name: 'Kalle', title: 'Newspaper seller, and game show host', look: { shirt: 0x5a4a3a, pants: 0x3a3a42, hat: 'cap', hatColor: 0x3a3a3a, face: 'grin', belt: 0x1b1b1b }, pos: [-7.8, 8], face: Math.PI / 2, marker: null },
  becker: { name: 'Herr Becker', title: 'City surveyor, West Berlin', look: { shirt: 0x6a6a5a, pants: 0x4a4a4a, robe: true, hat: 'cap', hatColor: 0x4a4a3a, face: 'stern', belt: 0x1b1b1b }, pos: [10, -2.4], face: 0, marker: null },
  brandt: { name: 'Willy Brandt', title: 'Mayor of West Berlin', look: { shirt: 0x2a2a3a, pants: 0x2a2a3a, robe: true, hat: 'none', face: 'stern', belt: 0x1b1b1b, hairColor: 0x3a2a1a }, pos: [-5, -1.4], face: Math.PI / 2, marker: null },
  schumann: { name: 'Conrad Schumann', title: 'East German border guard, age 19', look: { shirt: 0x5a6a4a, pants: 0x4a5a3a, hat: 'cap', hatColor: 0x4a5a3a, face: 'worried', belt: 0x1b1b1b }, pos: [-19, -5.8], face: 0, marker: null },
  erika: { name: 'Erika', title: 'Free German Youth member, East Berlin', look: { shirt: 0x2a5a9a, pants: 0x2a2a3a, robe: true, hat: 'none', face: 'stern', belt: 0x1b1b1b, hair: 'braids' }, pos: [6, -5.8], face: 0, marker: null },
  bernd: { name: 'Bernd', title: 'West Berlin schoolboy', look: { shirt: 0x6a4a3a, pants: 0x3a3a42, hat: 'cap', hatColor: 0x3a3a42, face: 'grin' }, pos: [-2.2, 17.4], face: 0, marker: '?' },
};

export const OBJECTIVE_START = 'Find Monika, the nurse, by the blue car (east side of the road).';

export const CINEMATIC = [
  { type: 'image', audio: 'audio/l8a/cine1.mp3', dur: 13.2, text: 'February 1945. The Allied leaders meet at Yalta to plan the world after Hitler. Within two years, their alliance has turned into a cold war.',
    imgs: [{ file: 'Yalta summit 1945 with Churchill, Roosevelt, Stalin.jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'Churchill, Roosevelt and Stalin at Yalta, February 1945. US Army Signal Corps, public domain.' }] },
  { type: 'image', audio: 'audio/l8a/cine2.mp3', dur: 14.4, text: 'Germany is divided, and so is Berlin, deep inside the Soviet zone. In 1948 Stalin cuts off West Berlin. For almost a year, the Western Allies supply the city by air.',
    imgs: [{ file: 'C-47s at Tempelhof Airport Berlin 1948.jpg', kb: 'panRight', contain: true, bg: '#1b1b1b', credit: 'C-47 transport planes unloading at Tempelhof during the Berlin Airlift, 1948. US Air Force, public domain.' }] },
  { type: 'image', audio: 'audio/l8a/cine3.mp3', dur: 12.7, text: 'By 1961, millions of East Germans have left for the West through Berlin. In the early hours of Sunday, the thirteenth of August, armed units close the border.',
    imgs: [{ file: 'Bundesarchiv Bild 183-85458-0002, Berlin, Mauerbau, Kampfgruppen am Brandenburger Tor.jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'East German factory militia at the Brandenburg Gate, 13 August 1961. Bundesarchiv, Bild 183-85458-0002, Peter Heinz Junge, CC BY-SA 3.0 DE.' }] },
  { type: 'image', audio: 'audio/l8a/cine4.mp3', dur: 4.4, text: 'First barbed wire. Then, block by block, a wall.',
    imgs: [{ file: 'Bundesarchiv Bild 173-1321, Berlin, Mauerbau.jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'Concrete blocks being set behind barbed wire, Berlin, 1961. Bundesarchiv, Bild 173-1321, CC BY-SA 3.0 DE.' }] },
  { type: 'game', audio: 'audio/l8a/cine5.mp3', dur: 4.0, text: 'Welcome to Bernauer Strasse, Berlin.',
    from: [0, 26, 44], to: [0, 9, 30], look: [0, 1, 19], lookTo: [0, 1, 19] },
];

export const INTRO = [
  { title: 'Welcome to Berlin, 1961', body: 'Tap <span class="term" data-k="coldwar">underlined words</span> for definitions and the Vietnamese.<br><br>The money here is the West German <b>Deutsche Mark</b>.', astro: 'Same city as last time, twenty-three years later, and a completely different world. The houses across the street are in the East. The pavement in front of them is in the West. Try not to think about that too hard. Everyone here is.' },
];

export function quests(api) {
  const { say, astro, flag, artifact, objective, marker, portal, play } = api;
  return {
    async monika() {
      if (flag('bagDone')) { await say('monika', 'Thank you. Kalle, at the newsstand across the road, has been asking for you. He asks everyone for everything.'); return; }
      if (api.progressOf('bag')) await say('monika', 'Help me remember the rest?');
      else {
        await say('monika', 'Monika. I am a nurse at a hospital in the West, but I lived in the East. Thousands of us crossed to work every day. On Saturday night I had a feeling. I took the S-Bahn with one bag, as if I were going for a day out, and I did not go back. Next morning the border was shut. My mother is in a flat across this street. I can see her window. Help me remember what I packed. I keep thinking I chose wrong.');
        await astro('She was lucky by a few hours. About 50,000 East Berliners worked in the West before 13 August. The knapsack puzzle again: the most valuable load that fits. Here, too much luggage meant police questions.');
      }
      const r = await play('bag');
      if (r.exited) { await say('monika', 'Go. I will be here, watching that window.'); return; }
      flag('bagDone', true); marker('monika', null);
      artifact('An S-Bahn ticket', 'A single ticket from Friedrichstrasse, bought on 12 August 1961. A one-way trip, though nobody wrote that on it.');
      await say('monika', 'You are right. I chose well. Take my ticket; I will not need it again. Kalle, at the newsstand, wants you.');
      objective('Find Kalle at the newsstand (west side of the road).');
      marker('host', '!');
    },
    async host() {
      if (flag('bagDone') && !flag('quiz1Done')) {
        await say('host', 'Kalle! Thirty years selling papers. This week the headlines write themselves, and none of them are good. Since nobody is buying, welcome to Astro\'s Time Trivia, Bernauer Strasse edition!');
        const r = await play('quiz1');
        if (r.exited) { await say('host', 'Off already? The border is that way. Oh, wait, no it isn\'t.'); return; }
        flag('quiz1Done', true); marker('host', null);
        artifact('A newspaper', 'The Bild-Zeitung of 16 August 1961. Its front page asked why the West was doing nothing.');
        await say('host', 'Good! Herr Becker, the surveyor by the sector sign, needs a sharp mind. He is mapping the new line. Nobody gave him a map of it.');
        objective('Find Herr Becker, the surveyor, by the sector sign (north).');
        marker('becker', '!');
        return;
      }
      await say('host', 'Berliners say the Americans are protecting us. The Russians say they are protecting the East from us. Everyone is protected. Nobody can visit their aunt.');
    },
    async becker() {
      if (flag('cityDone')) { await say('becker', 'The mayor, Willy Brandt, is just along the street to the west. He has been here since Sunday.'); return; }
      if (!flag('quiz1Done')) { await say('becker', 'Becker. Survey office. Please do not stand on my line.'); return; }
      if (api.progressOf('city')) await say('becker', 'Back to the map? Good.');
      else {
        await say('becker', 'Becker, from the survey office. The sector border was drawn in 1945 by people who never imagined it would become a wall. It runs down the middle of streets, through cemeteries, along the front of these houses. I must map exactly which blocks are East and which are West. Help me.');
        await astro('This is Takuzu, from Beijing. Two symbols, equal numbers in every row and column, never three in a line. Fitting, for a city split exactly in two by people far away.');
      }
      const r = await play('city');
      if (r.exited) { await say('becker', 'Then I will keep measuring. The line is not going anywhere.'); return; }
      flag('cityDone', true); marker('becker', null);
      artifact('A sector map', 'A 1961 map of Berlin with the sector border drawn in red. In East German maps of the time, West Berlin was often left blank.');
      await say('becker', 'Thank you. Mayor Brandt is just along the street to the west. Go and speak to him.');
      objective('Meet Mayor Willy Brandt on Bernauer Strasse (west).');
      marker('brandt', '!');
    },
    async brandt() {
      if (flag('finalDone')) { await say('brandt', 'Go well. This city will not give up, and neither should you.'); return; }
      if (!flag('cityDone')) { await say('brandt', 'Brandt. Forgive me. I am waiting for a call from Washington that is not coming.'); return; }
      if (!flag('wTalked')) {
        flag('wTalked', true);
        await say('brandt', 'Willy Brandt, Mayor of West Berlin. On Sunday they cut my city in two, and so far the Western powers have done almost nothing. I am writing to President Kennedy. Berliners need more than paper.');
        await astro('Kennedy sent more troops and, in 1963, came himself to say "Ich bin ein Berliner." But neither side would risk nuclear war over Berlin, so the wall stayed for twenty-eight years. At least 140 people were killed at it. The first to die on this street, Ida Siekmann, fell jumping from her window on 22 August, a week from now.');
        await say('brandt', 'A few questions, then. Our future depends on people who understand how we got here.');
      }
      const r = await play('final');
      if (r.exited) { await say('brandt', 'Go, then, and come back.'); return; }
      flag('finalDone', true); marker('brandt', null);
      artifact('A piece of barbed wire', 'A short twist of the wire laid along Bernauer Strasse on 13 August 1961.');
      await astro('Berlin 1961 complete. The wall fell on 9 November 1989, and Brandt, by then a former chancellor and Nobel Peace Prize winner, was there to see it. Next: New Delhi, August 1947, where an empire leaves and a subcontinent is divided. The portal is south.');
      objective('Walk south to the time portal.');
      portal();
    },
    async schumann() {
      await say('schumann', 'Not too close. I am not supposed to talk to Westerners. I am nineteen. I joined the border police to get out of my village. They told us we were stopping fascists. Then why are the fascists all on this side, crying?');
      await astro('That afternoon, Conrad Schumann jumped the low wire at the corner of Ruppiner Strasse and ran into a West Berlin police van. A photographer caught him mid-leap. The picture went around the world, and Western governments used it to show that people wanted out of the East.');
    },
    async erika() {
      await say('erika', 'Erika, Free German Youth. You Westerners call it a wall. We call it the Anti-Fascist Protection Rampart. The West was stealing our doctors and engineers, and smuggling goods to wreck our economy. We are building socialism. Somebody has to protect it.');
      await astro('That was the official East German view, and some young people sincerely believed it. Notice it admits something important: people were leaving. A historian reads every source for its point of view, including the one that agrees with you.');
    },
    async bernd() {
      if (flag('huntDone')) { await say('bernd', 'All five! I will put them in a museum. My bedroom is a museum.'); return; }
      if (flag('huntStarted')) { await say('bernd', `You have found ${api.inventionsFound()} of 5! Use the radar. More bars means closer!`); return; }
      marker('bernd', null);
      await say('bernd', 'I am collecting things for school. Our teacher says this is history happening. Five things are lying around the street. Help me find them?');
      await astro('Radar on. Five pieces of a cold war.');
      flag('huntStarted', true);
      api.startHunt();
    },
  };
}

export const QUIZ1 = {
  title: 'Berlin Round 1 · A World Divided',
  subtitle: 'Live from a newsstand on Bernauer Strasse, August 1961',
  time: 25,
  friend: { name: 'Monika' },
  questions: [
    { q: 'Which two superpowers led the opposing sides in the Cold War?', options: [{ t: 'Britain and France, the old imperial powers' }, { t: 'The United States and the Soviet Union', ok: true }, { t: 'China and Japan, after the war in the Pacific' }, { t: 'Germany and Italy, rebuilt with American money after 1945' }], why: 'The {{coldwar|Cold War}}: capitalism against communism.' },
    { q: 'What did Churchill mean by an "Iron Curtain" (1946)?', options: [{ t: 'A new kind of steel defense line along the French and Belgian coasts' }, { t: 'The division between communist Eastern Europe and the West', ok: true }, { t: 'A secret British weapon designed to block Soviet radio signals' }, { t: 'The wall around the Kremlin in Moscow' }], why: '{{ironcurtain|"From Stettin in the Baltic to Trieste in the Adriatic."}}' },
    { q: 'What was the US policy of "containment"?', options: [{ t: 'Stopping communism from spreading to new countries', ok: true }, { t: 'Invading the Soviet Union to overthrow its government' }, { t: 'Keeping American troops at home after 1945' }, { t: 'Limiting trade with Western Europe' }], why: '{{containment|Containment}}, set out in the Truman Doctrine of 1947.' },
    { q: 'What was the Marshall Plan?', options: [{ t: 'A Soviet plan to rebuild Eastern Europe\'s factories' }, { t: 'American aid to rebuild Western Europe after the war', ok: true }, { t: 'A NATO plan to defend West Berlin' }, { t: 'A plan to divide Germany into four zones' }], why: '{{marshallplan|The Marshall Plan}}: about 13 billion dollars, offered to the East too; Stalin made his satellites refuse.' },
    { q: 'Why did Stalin blockade West Berlin in 1948?', options: [{ t: 'To force the Western Allies to give up the city', ok: true }, { t: 'Because of a typhus outbreak in the western sectors of Berlin' }, { t: 'To punish Berliners for having supported Hitler in the 1930s' }, { t: 'Because the West had attacked East Germany' }], why: 'The {{airlift|Airlift}} defeated it without a shot.' },
    { q: 'Which military alliance did the US and Western Europe form in 1949?', options: [{ t: 'The Warsaw Pact' }, { t: 'NATO', ok: true }, { t: 'The League of Nations' }, { t: 'The Non-Aligned Movement' }], why: '{{nato|NATO}}. The Soviet answer, the {{warsawpact|Warsaw Pact}}, followed in 1955.' },
    { q: 'Why did East Germany close the border in Berlin in 1961?', options: [{ t: 'To stop its people, especially skilled workers, from leaving for the West', ok: true }, { t: 'To keep out an invading NATO army that had crossed the Elbe River the week before' }, { t: 'Because West Berlin had declared war on the East and closed its own airports to Soviet planes' }, { t: 'To stop West Germans from shopping in the East' }], why: 'Millions had left. The {{gdr|GDR}} was bleeding people.' },
    { q: 'Which country exploded its first atomic bomb in 1949, ending the US monopoly?', options: [{ t: 'Britain, with American help' }, { t: 'Communist China, with Soviet help' }, { t: 'The Soviet Union', ok: true }, { t: 'France, from a test site in Algeria' }], why: 'The arms race had begun.' },
  ],
};

export const QUIZ_FINAL = {
  title: 'Berlin Grand Final · The Cold War',
  subtitle: 'Live from Bernauer Strasse, with Mayor Willy Brandt',
  time: 30,
  friend: { name: 'Herr Becker' },
  questions: [
    { q: 'Why is it called a "cold" war?', options: [{ t: 'The superpowers never fought each other directly in a full-scale war', ok: true }, { t: 'Most of the fighting took place in the Arctic, Siberia and Alaska, where it was freezing' }, { t: 'It was fought mainly in winter' }, { t: 'Neither side had any weapons' }], why: 'But many "hot" proxy wars were fought in Asia, Africa and Latin America.' },
    { q: 'Which BEST describes a proxy war?', options: [{ t: 'A war fought only by computers' }, { t: 'A war in which superpowers back opposing sides in another country\'s conflict', ok: true }, { t: 'A full-scale war between the two superpowers fought directly on their own home soil' }, { t: 'A war that ends without any deaths' }], why: 'Korea, Vietnam, Angola and Afghanistan.' },
    { q: 'What did the nuclear arms race lead to by the 1960s?', options: [{ t: 'Mutually assured destruction: a war would destroy both sides', ok: true }, { t: 'The end of all nuclear weapons, under a treaty signed by every country in the world' }, { t: 'A decisive American victory in a short war in 1962' }, { t: 'Nuclear power for every country' }], why: 'Fear of mutual destruction kept the superpowers from direct war.' },
    { q: 'How did the Soviet Union control Eastern Europe after 1945?', options: [{ t: 'Through communist governments it installed, and force when needed', ok: true }, { t: 'Through free elections, which communist parties won everywhere in Eastern Europe by large margins' }, { t: 'By annexing every country into the USSR' }, { t: 'It did not; Eastern Europe was neutral' }], why: 'Soviet tanks crushed uprisings in East Germany (1953) and Hungary (1956).' },
    { q: 'What was the Non-Aligned Movement?', options: [{ t: 'A Soviet military alliance with China, North Korea and Mongolia' }, { t: 'States, many newly independent, that refused to join either bloc', ok: true }, { t: 'A NATO training program for newly independent armies' }, { t: 'A UN peacekeeping force in Berlin' }], why: 'Led by India\'s Nehru, Egypt\'s Nasser, Indonesia\'s Sukarno and Yugoslavia\'s Tito.' },
    { q: 'How did the space race connect to the Cold War?', options: [{ t: 'Rockets that reached space could also carry nuclear warheads', ok: true }, { t: 'Both sides planned to move large numbers of their people to new colonies on the Moon' }, { t: 'It was an unrelated scientific competition with no military side at all' }, { t: 'The UN ran it to unite the superpowers' }], why: 'Sputnik (1957) shocked Americans for exactly that reason.' },
    { q: 'Which BEST compares divided Germany and divided Korea?', options: [{ t: 'Both were split between Soviet and US zones after 1945 into rival states', ok: true }, { t: 'Both were reunited peacefully in 1961, after the Berlin crisis ended' }, { t: 'Both were divided by the League of Nations after World War I and the Treaty of Versailles' }, { t: 'Neither had any foreign troops after 1945' }], why: 'Germany reunited in 1990. Korea is still divided.' },
    { q: 'How did the Cold War end?', options: [{ t: 'A limited nuclear war in Europe in 1983, after a false alarm' }, { t: 'Soviet reforms, revolutions in Eastern Europe in 1989, and the USSR\'s collapse in 1991', ok: true }, { t: 'A UN treaty in 1961 that divided the world equally between the two blocs and ended the arms race' }, { t: 'China conquered both superpowers' }], why: 'Gorbachev\'s reforms, the fall of this wall, and Soviet collapse.' },
    { q: 'What was the Prague Spring of 1968?', options: [{ t: 'A student festival in West Germany that became the first protest against the Berlin Wall' }, { t: 'Reforms in communist Czechoslovakia that were crushed by Warsaw Pact tanks', ok: true }, { t: 'A NATO military exercise held on the Czechoslovak border' }, { t: 'A peace conference that ended the war in Vietnam' }], why: 'Topic 8.7. Alexander Dubček promised "socialism with a human face". In August 1968 Soviet-led forces invaded and ended the reforms.' },
    { q: 'Which BEST describes the protests of 1968 around the world?', options: [{ t: 'They happened only in the United States and were only about the civil rights of Black Americans' }, { t: 'Students and workers in many countries challenged both capitalist and communist governments', ok: true }, { t: 'They were organized from Moscow to weaken the Western alliance' }, { t: 'They ended the Cold War within a single year' }], why: 'Topic 8.7. In 1968 there were major protests in Paris, Prague, Mexico City, Tokyo and across the United States, over war, inequality and the lack of political freedom.' },
    { q: 'What were glasnost and perestroika?', options: [{ t: 'Stalin\'s plans for collective farms and heavy industry in the Soviet Union in the 1930s' }, { t: 'Gorbachev\'s policies of greater openness and economic restructuring in the USSR', ok: true }, { t: 'Two Soviet nuclear missiles placed in Eastern Europe' }, { t: 'Secret police forces in East Germany and Poland' }], why: 'Topic 8.8. Gorbachev hoped reform would save the Soviet system. Instead, openness released criticism and nationalism that the Party could no longer control.' },
    { q: 'Which BEST explains why the Soviet Union weakened in the 1980s?', options: [{ t: 'A NATO invasion of Eastern Europe that reached the Soviet border in 1985' }, { t: 'A stagnant economy, a costly arms race and a failed war in Afghanistan', ok: true }, { t: 'The loss of its colonies in Africa and Southeast Asia' }, { t: 'A famine caused by new collective farms under Gorbachev' }], why: 'Topic 8.8. The Soviet economy could not match Western technology or military spending, and the war in Afghanistan (1979 to 1989) was costly and unpopular.' },
    { source: { h: 'Source: Walter Ulbricht, leader of East Germany, press conference, 15 June 1961', text: '"Nobody has any intention of building a wall."' }, q: 'What makes this statement so striking to historians?', options: [{ t: 'Two months later, his government built one', ok: true }, { t: 'He was speaking about a wall in Korea, along the 38th parallel' }, { t: 'No journalist had asked him about a wall' }, { t: 'He was the mayor of West Berlin' }], why: 'Sourcing: a public statement by a leader, made for a purpose.' },
    { source: { h: 'Same source', text: '"Nobody has any intention of building a wall."' }, q: 'Why might Ulbricht have said this in June 1961?', options: [{ t: 'He was trying to calm fears that might make even more people flee', ok: true }, { t: 'He wanted to invite large-scale Western investment in East Germany\'s new factories and housing' }, { t: 'He was announcing a new housing program' }, { t: 'He had been ordered by NATO to say it, as part of a secret agreement made with the Americans' }], why: 'Purpose: rumors of closure were driving even more people to leave.' },
  ],
};

export function journal(state) {
  const f = state.flags;
  return [
    { done: f.bagDone, started: true, name: 'Big puzzle: Don\'t Look Like You\'re Leaving', hint: 'Monika, by the blue car (east side).', game: 'bag' },
    { done: f.quiz1Done, started: f.bagDone, name: 'Game show: Berlin Round 1', hint: f.bagDone ? 'Kalle, at the newsstand (west side).' : 'Locked.', game: 'quiz1' },
    { done: f.cityDone, started: f.quiz1Done, name: 'Big puzzle: Divided City', hint: f.quiz1Done ? 'Herr Becker, by the sector sign (north).' : 'Locked.', game: 'city' },
    { done: f.finalDone, started: f.cityDone, name: 'Game show: Berlin Grand Final', hint: f.cityDone ? 'Willy Brandt, on Bernauer Strasse (west).' : 'Locked.', game: 'final' },
  ];
}
export const RESULTS = [['bag', 'Don\'t Look Like You\'re Leaving'], ['quiz1', 'Time Trivia Round 1'], ['city', 'Divided City'], ['final', 'Berlin Grand Final']];
export const LEARNED = 'After 1945 the wartime allies split into the {{coldwar|Cold War}}. An {{ironcurtain|Iron Curtain}} divided Europe, the US followed {{containment|containment}} and the {{marshallplan|Marshall Plan}}, and rival alliances formed: {{nato|NATO}} and the {{warsawpact|Warsaw Pact}}. Berlin survived the {{airlift|Airlift}}, but in 1961 the {{gdr|GDR}} built a wall to stop its people leaving. It stood until 1989.';

export const INVENTIONS = [
  { id: 'radio', name: 'A transistor radio', ic: '📻', pos: [-22, 12], text: 'Cheap transistor radios let East Germans secretly listen to Western stations like RIAS, the American radio in Berlin.' },
  { id: 'camera', name: 'A camera', ic: '📷', pos: [22, 4], text: 'Photographers and TV crews filmed the wall going up. Pictures from Berlin became some of the most powerful propaganda of the Cold War.' },
  { id: 'jeans', name: 'A pair of blue jeans', ic: '👖', pos: [-18, -1], text: 'American jeans and rock and roll were hugely popular with East German teenagers, and officially frowned on.' },
  { id: 'cola', name: 'A bottle of cola', ic: '🥤', pos: [16, 18], text: 'For many people Coca-Cola stood for the American way of life. East Germany made its own cola instead.' },
  { id: 'telephone', name: 'A telephone', ic: '☎️', pos: [-12, 20], text: 'Phone lines between East and West Berlin were cut in 1952. Families separated by the wall often could not even call each other.' },
];
export const HUNT_HINT = 'Bernd, the schoolboy, near the portal path on the south side.';
export const HUNT_DONE = { artifact: ['Pieces of a cold war', 'A radio, a camera, jeans, cola and a telephone: the Cold War was fought with ideas, music and things to buy as much as with weapons.'], kid: 'bernd', bubble: 'All five! Bernd will want to see these. Go and tell him.' };
