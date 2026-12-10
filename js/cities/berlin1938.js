// Level 7 · City 5: Berlin, the morning of 10 November 1938, after the November Pogrom ("Kristallnacht")
// AP World History: Modern, Topic 7.6 Causes of World War II (the Nazi state, fascism and totalitarianism) and
// Topic 7.8 Mass Atrocities After 1900 (the persecution of Jews that led to the Holocaust).
// Tone: serious throughout. No jokes from Astro, no game-show patter (both quizzes run in the quiz engine's solemn
// mode), no Nazi symbols in the world, and the puzzles are about remembering people and finding ways out.
// Structure: opening film → 2 big puzzles (The Family Album, Routes to Safety) + 2 quizzes, plus the hunt.
import { buildBerlin1938 } from './berlin1938-world.js';
import { familyAlbum, routesToSafety } from '../puzzles36.js';
import { quizShow } from '../quizshow.js';

export const buildWorld = buildBerlin1938;
export const MUSIC = { intro: 'audio/music/berlin1938-intro.mp3', walk: 'audio/music/berlin1938-walk.mp3' };
export const VOICES = { hannah: 430, teacher: 240, wilfrid: 270, baeck: 210, krutzfeld: 250, schulz: 400, ruth: 520 };
export const LOWER = ['pogrom', 'antisemitism', 'nuremberglaws', 'holocaust'];
export const NEXT = null;
export const START_HINT = 'The <b>!</b> marks your mission. Hannah Cohn is outside her shop on the west side of the street.';
export const GAMES = { album: p => familyAlbum(p), routes: p => routesToSafety(p), quiz1: () => quizShow(QUIZ1), final: () => quizShow(QUIZ_FINAL) };
export const GAME_NAMES = { album: 'The Family Album', routes: 'Routes to Safety', quiz1: 'History Lesson: The Nazi State', final: 'History Lesson: Toward Genocide' };

export const WARDROBE = [
  { id: 'coat', name: 'Winter coat', note: 'A wool coat and hat, as most Berliners wore on a cold November morning in 1938.', boy: { shirt: 0x3a3a42, pants: 0x2a2a2e, robe: true, belt: 0x1b1b1b, hat: 'cap', hatColor: 0x2a2a2e }, girl: { shirt: 0x4a3a3a, pants: 0x2a2a2e, robe: true, belt: 0x1b1b1b, hat: 'headwrap', hatColor: 0x3a3a4a } },
  { id: 'school', name: 'School clothes', note: 'A sweater and a satchel. From 15 November 1938, Jewish children were banned from German state schools; only Jewish schools would teach them.', boy: { shirt: 0x5a4a3a, pants: 0x3a3a42, belt: 0x3a2a1a, hat: 'none' }, girl: { shirt: 0x5a3a5a, pants: 0x3a3a42, robe: true, belt: 0x3a2a1a, hat: 'none', hair: 'braids' } },
  { id: 'work', name: 'Work clothes', note: 'A plain jacket and cap, like a shop assistant or a clerk.', boy: { shirt: 0x4a4a3a, pants: 0x2a2a2e, belt: 0x1b1b1b, hat: 'cap', hatColor: 0x3a3a3a }, girl: { shirt: 0x4a4a3a, pants: 0x2a2a2e, robe: true, belt: 0x1b1b1b, hat: 'none', hair: 'bun' } },
];

export const LEVEL = {
  id: 'L7-berlin1938',
  title: 'Level 7 · Global Conflict',
  place: 'Berlin, Germany · 10 November 1938',
  currency: { name: 'Reichsmarks', label: 'Reichsmarks', glyph: 'RM', note: 'The German Reichsmark. Jews who tried to emigrate were forced to hand over most of their savings in taxes and fees before they could leave.', rate: 0.08 },
  start: { x: 0, z: 19 },
  artifactsTotal: 5,
  cityName: 'Berlin',
  solemn: true,
};

export const GLOSSARY = {
  'pogrom': { term: 'Pogrom', def: 'An organized, violent attack on a minority group, especially on Jews. The November Pogrom of 1938 is often called "Kristallnacht", the Night of Broken Glass.', vi: 'cuộc tàn sát (pogrom)' },
  'antisemitism': { term: 'Antisemitism', def: 'Hatred of, or prejudice against, Jews. The Nazis turned it into a racial ideology and state policy.', vi: 'chủ nghĩa bài Do Thái' },
  'nuremberglaws': { term: 'Nuremberg Laws (1935)', def: 'Laws that took German citizenship away from Jews and banned marriage between Jews and other Germans.', vi: 'Luật Nuremberg' },
  'holocaust': { term: 'The Holocaust', def: 'The systematic, state-organized murder of six million Jews by Nazi Germany and its collaborators, 1941 to 1945. The Nazis also murdered Roma and Sinti, disabled people and millions of others.', vi: 'cuộc diệt chủng Holocaust' },
  'fascism': { term: 'Fascism', def: 'A political system built on extreme nationalism, a single all-powerful leader and party, violence against enemies and no democratic rights.', vi: 'chủ nghĩa phát xít' },
  'totalitarian': { term: 'Totalitarian state', def: 'A state that tries to control every part of life: politics, the economy, schools, the press and even private beliefs.', vi: 'nhà nước toàn trị' },
  'genocide': { term: 'Genocide', def: 'Acts committed with intent to destroy, in whole or in part, a national, ethnic, racial or religious group. The word was coined by Raphael Lemkin in 1944.', vi: 'tội diệt chủng' },
  'kindertransport': { term: 'Kindertransport', def: 'The rescue of about 10,000 mostly Jewish children to Britain in 1938 and 1939, organized after this pogrom. Their parents could not come.', vi: 'chiến dịch Kindertransport' },
};

export const CAST = {
  hannah: { name: 'Hannah Cohn', title: 'Shopkeeper', look: { shirt: 0x4a3a3a, pants: 0x2a2a2e, robe: true, hat: 'headwrap', hatColor: 0x3a3a4a, face: 'worried', belt: 0x1b1b1b, hair: 'bun' }, pos: [-9.4, 6], face: Math.PI / 2, marker: '!' },
  teacher: { name: 'Dr. Ernst Levi', title: 'Teacher at the Jewish school', look: { shirt: 0x3a3a42, pants: 0x2a2a2e, robe: true, hat: 'none', face: 'beard', belt: 0x1b1b1b, hairColor: 0x6a6a6a }, pos: [11.4, 10], face: -Math.PI / 2, marker: null },
  wilfrid: { name: 'Wilfrid Israel', title: 'Department store owner and rescuer', look: { shirt: 0x2a2a3a, pants: 0x2a2a3a, robe: true, hat: 'cap', hatColor: 0x2a2a2e, face: 'smile', belt: 0x1b1b1b }, pos: [11.4, -9], face: -Math.PI / 2, marker: null },
  baeck: { name: 'Rabbi Leo Baeck', title: 'Leader of Germany\'s Jewish community', look: { shirt: 0x1b1b1b, pants: 0x1b1b1b, robe: true, hat: 'cap', hatColor: 0x1b1b1b, face: 'beard', belt: 0x1b1b1b, hairColor: 0xb8b8b8 }, pos: [-4.6, -16], face: Math.PI / 2, marker: null },
  krutzfeld: { name: 'Wilhelm Krützfeld', title: 'Police lieutenant, Precinct 16', look: { shirt: 0x2a4a3a, pants: 0x2a2a2e, hat: 'cap', hatColor: 0x2a4a3a, face: 'stern', belt: 0x1b1b1b }, pos: [4.4, -18.6], face: 0, marker: null },
  schulz: { name: 'Frau Schulz', title: 'A neighbor', look: { shirt: 0x6a5a4a, pants: 0x3a3a42, robe: true, hat: 'headwrap', hatColor: 0x5a4a3a, face: 'stern', belt: 0x3a2a1a, hair: 'bun' }, pos: [5.6, 4.4], face: -Math.PI / 2, marker: null },
  ruth: { name: 'Ruth', title: 'Hannah\'s daughter, age 11', look: { shirt: 0x5a3a5a, pants: 0x3a3a42, robe: true, hat: 'none', face: 'worried', hair: 'braids', hairColor: 0x3a2a1a }, pos: [-2.2, 17.4], face: 0, marker: '?' },
};

export const OBJECTIVE_START = 'Find Hannah Cohn outside her shop (west side of the street).';

export const CINEMATIC = [
  { type: 'image', audio: 'audio/l7e/cine1.mp3', dur: 16.8, text: 'In 1933, about half a million Jews lived in Germany. They were doctors, shopkeepers, soldiers who had fought in the Great War, teachers and children. Berlin\'s great synagogue had stood for more than seventy years.',
    imgs: [{ file: 'Berlin Neue Synagoge Innenansicht BusB.jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'The Neue Synagoge, Berlin, interior. From "Berlin und seine Bauten", 1896. Public domain.' }] },
  { type: 'image', audio: 'audio/l7e/cine2.mp3', dur: 10.5, text: 'In January 1933, Adolf Hitler and the Nazi Party came to power. Within weeks they organized a boycott of Jewish shops.',
    imgs: [{ file: 'Bundesarchiv Bild 102-14469, Berlin, Boykott-Posten vor jüdischem Warenhaus.jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'The boycott of Jewish businesses, Berlin, 1933. Bundesarchiv, Bild 102-14469, CC BY-SA 3.0 DE.' }] },
  { type: 'image', audio: 'audio/l7e/cine3.mp3', dur: 11.5, text: 'In 1935 the Nuremberg Laws took away Jews\' citizenship. Charts like this one told Germans who the state now counted as a Jew.',
    imgs: [{ file: 'Nuremberg laws Racial Chart.jpg', kb: 'panRight', contain: true, bg: '#1b1b1b', credit: 'Official chart explaining the Nuremberg Laws, 1935. Public domain (German official work).' }] },
  { type: 'image', audio: 'audio/l7e/cine4.mp3', dur: 13.9, text: 'On the night of the ninth of November 1938, Nazi Party members and stormtroopers attacked Jewish homes, shops and synagogues across Germany and Austria. Thousands of windows were smashed.',
    imgs: [{ file: 'Bundesarchiv Bild 146-1970-083-42, Magdeburg, zerstörtes jüdisches Geschäft.jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'A wrecked Jewish-owned shop in Magdeburg, November 1938. Bundesarchiv, Bild 146-1970-083-42, CC BY-SA 3.0 DE.' }] },
  { type: 'game', audio: 'audio/l7e/cine5.mp3', dur: 4.6, text: 'This is Berlin, the next morning. Walk carefully.',
    from: [0, 26, 44], to: [0, 9, 30], look: [0, 1, 19], lookTo: [0, 1, 19] },
];

export const INTRO = [
  { title: 'Berlin, 10 November 1938', body: 'Tap <span class="term" data-k="pogrom">underlined words</span> for definitions and the Vietnamese.<br><br>The money here is the <b>Reichsmark</b>.<br><br>This stop is about real people who were persecuted and later murdered. There are no jokes here.', astro: 'No jokes in this city. You are about to meet people whose neighbors turned on them, and a state that made hatred its law. Listen to them. Notice who helps, who watches, and who looks away.' },
];

export function quests(api) {
  const { say, astro, flag, artifact, objective, marker, portal, play } = api;
  return {
    async hannah() {
      if (flag('albumDone')) { await say('hannah', 'Thank you. Dr. Levi at the Jewish school, on the east side, is gathering the children. Please go and help him.'); return; }
      if (api.progressOf('album')) await say('hannah', 'Would you help me with the photographs again?');
      else {
        await say('hannah', 'I am Hannah Cohn. This was my father\'s shop, and his father\'s. Last night men came with iron bars. They broke everything, threw our things into the street. My husband was taken away this morning; they are arresting Jewish men all over the city. I cannot think about the shop. Only the photographs. They tore up our family album. Will you help me put the pictures back together?');
        await astro('Around 30,000 Jewish men were arrested after the {{pogrom|pogrom}} and sent to concentration camps at Dachau, Buchenwald and Sachsenhausen. Most were released weeks later only if they promised to leave Germany. This puzzle is a nonogram: rebuild each picture from the number clues.');
      }
      const r = await play('album');
      if (r.exited) { await say('hannah', 'Go if you need to. I will be here. Where else would I go?'); return; }
      flag('albumDone', true); marker('hannah', null);
      artifact('A family photograph', 'A small photograph of the Cohn family at the Friday night table, the candles lit.');
      await say('hannah', 'You found them. Keep this one, so somebody remembers us. Dr. Levi at the Jewish school, on the east side, needs help with the children.');
      objective('Find Dr. Levi outside the Jewish school (east side).');
      marker('teacher', '!');
    },
    async teacher() {
      if (flag('albumDone') && !flag('quiz1Done')) {
        await say('teacher', 'Ernst Levi. I taught history at a state school for twenty years, until 1933, when they dismissed every Jewish teacher. Now I teach here. Some children did not come today. Their fathers were taken. Before they arrive, let us see if you understand how this happened. A lesson, not a game.');
        const r = await play('quiz1');
        if (r.exited) { await say('teacher', 'Come back when you are ready.'); return; }
        flag('quiz1Done', true); marker('teacher', null);
        artifact('A school report card', 'A Jewish child\'s report from a Berlin state school, stamped as she was forced to leave it in November 1938.');
        await say('teacher', 'Thank you. Mr. Wilfrid Israel is by the station. He is trying to get people out. Children first, if he can. Go and help him.');
        objective('Find Wilfrid Israel near Friedrichstrasse station (east).');
        marker('wilfrid', '!');
        return;
      }
      await say('teacher', 'History is not only what happens to kings and generals. It is also what happens on a street like this one.');
    },
    async wilfrid() {
      if (flag('routesDone')) { await say('wilfrid', 'Rabbi Baeck is by the synagogue, to the north. He will want to meet you.'); return; }
      if (!flag('quiz1Done')) { await say('wilfrid', 'Wilfrid Israel. Forgive me, I am writing to London.'); return; }
      if (api.progressOf('routes')) await say('wilfrid', 'Back to the routes? Good.');
      else {
        await say('wilfrid', 'Wilfrid Israel. I was born in London, but my family\'s store has been in Berlin for a hundred years. After last night, I am going to London to beg the British government to take Jewish children, even if their parents cannot come. To leave, every family needs a chain of papers, offices and ports. Help me plan the routes.');
        await astro('The {{kindertransport|Kindertransport}} he helped to start saved about 10,000 children. The puzzle is Hashi: link every place, and every place must join one network. In real life the hardest link was a visa: most countries, including the United States and Britain, kept strict limits on how many refugees they would take.');
      }
      const r = await play('routes');
      if (r.exited) { await say('wilfrid', 'Come back. There is no time, and we must find some.'); return; }
      flag('routesDone', true); marker('wilfrid', null);
      artifact('A Kindertransport label', 'A cardboard luggage label with a number, tied to a child\'s coat. Children traveled with one small suitcase each.');
      await say('wilfrid', 'Thank you. Rabbi Baeck is by the synagogue, to the north. Please go to him.');
      objective('Meet Rabbi Leo Baeck near the synagogue (north).');
      marker('baeck', '!');
    },
    async baeck() {
      if (flag('finalDone')) { await say('baeck', 'Go, and carry what you have seen. That is what a witness does.'); return; }
      if (!flag('routesDone')) { await say('baeck', 'Leo Baeck. Forgive me. There are many families to see today.'); return; }
      if (!flag('bTalked')) {
        flag('bTalked', true);
        await say('baeck', 'Leo Baeck. I have been a rabbi for forty years, and I was a chaplain in the German army in the Great War. Since 1933 I have led our community. Many people have asked me to leave Germany. I will not go while there is still one congregation here that needs me.');
        await astro('He kept his word. In 1943 he was deported to the Theresienstadt ghetto, and he survived the war. Now, plainly: in 1941 Nazi Germany began the {{holocaust|Holocaust}}. Six million Jews were murdered, in mass shootings and in death camps such as Auschwitz-Birkenau and Treblinka. The Nazis also murdered Roma and Sinti, disabled people, Soviet prisoners of war and millions of others. Most of the Jews of this street who did not escape were deported and killed. This is {{genocide|genocide}}, and AP Topic 7.8 asks you to understand how a modern state came to commit it.');
        await say('baeck', 'You will be asked questions about this. Answer them as a witness would: carefully.');
      }
      const r = await play('final');
      if (r.exited) { await say('baeck', 'Come back when you are ready.'); return; }
      flag('finalDone', true); marker('baeck', null);
      artifact('A prayer book', 'A small Hebrew prayer book, a siddur, rescued from the synagogue vestibule. Its owner\'s name is written inside the cover.');
      await astro('Berlin complete, and with it Level 7. Today, small brass plaques called Stolpersteine, "stumbling stones", are set into the pavements of Berlin and many other cities outside the last homes of people the Nazis murdered. Each one gives a name. When you walk on, take the names with you. The portal is south.');
      objective('Walk south to the time portal.');
      portal();
    },
    async krutzfeld() {
      await say('krutzfeld', 'Krützfeld, Precinct 16. Last night they set fire to the synagogue. I went in with my men and told them the building is a protected historic monument. I called the fire brigade, and they put the fire out. Today I will be called before my superiors. So be it.');
      await astro('This happened. Wilhelm Krützfeld, with his officer Otto Bellgardt, saved the Neue Synagoge from burning. He was reprimanded, and later retired early. It shows that even inside a dictatorship, individuals had choices. Hundreds of other synagogues across Germany burned that night while firefighters protected only the buildings next door.');
    },
    async schulz() {
      await say('schulz', 'Schulz. I live upstairs. I heard everything. It is terrible, the glass everywhere. But it is not my business. One has to be careful these days. One has a family.');
      await astro('Most Germans did not take part in the violence, and some were privately shocked. But very few spoke up or helped. Historians call them bystanders. Fear of the regime was real, and so was indifference, and so was antisemitism. All three made persecution easier.');
    },
    async ruth() {
      if (flag('huntDone')) { await say('ruth', 'Thank you. Mama says we may be able to send me to England. On a train. Without her.'); return; }
      if (flag('huntStarted')) { await say('ruth', `You have found ${api.inventionsFound()} of 5. The radar will help. More bars means closer.`); return; }
      marker('ruth', null);
      await say('ruth', 'I am Ruth. Last night they threw our things into the street from the window. Some are still out here somewhere. Will you help me find them?');
      await astro('Radar on. Five pieces of one family\'s life. You met Ruth in London. This is the morning before she left.');
      flag('huntStarted', true);
      api.startHunt();
    },
  };
}

export const QUIZ1 = {
  title: 'Berlin Lesson 1 · The Nazi State',
  subtitle: 'With Dr. Ernst Levi, outside the Jewish school, 10 November 1938',
  time: 30,
  solemn: true,
  friend: { name: 'Hannah Cohn' },
  questions: [
    { q: 'How did Hitler first come to power in January 1933?', options: [{ t: 'In a military coup, when the army overthrew the Weimar Republic by force' }, { t: 'He was appointed chancellor after the Nazis became the largest party', ok: true }, { t: 'He was chosen by the Allies after World War I' }, { t: 'He won a clear majority of all votes in a free and fair national election' }], why: 'The Nazis won about a third of the vote in 1932; conservatives thought they could control Hitler.' },
    { q: 'Which conditions helped the Nazis win support?', options: [{ t: 'The Depression, mass unemployment and anger at the Versailles treaty', ok: true }, { t: 'A long period of peace, rising wages and low unemployment after 1929' }, { t: 'Pride in a powerful German empire overseas' }, { t: 'Strong financial support from the Soviet Union and Stalin' }], why: 'Economic crisis and national humiliation.' },
    { q: 'What is a totalitarian state?', options: [{ t: 'A state that allows many parties to compete in free elections' }, { t: 'A state that tries to control every part of life', ok: true }, { t: 'A state with no army or police' }, { t: 'A state ruled by a council of religious leaders and judges' }], why: '{{totalitarian|Totalitarian}}: the press, schools, youth groups, unions and the economy.' },
    { q: 'What did the Nuremberg Laws of 1935 do?', options: [{ t: 'They gave Jews separate seats and voting rights in local elections' }, { t: 'They stripped Jews of citizenship and banned mixed marriages', ok: true }, { t: 'They expelled all foreigners from Germany within a year' }, { t: 'They ended the Versailles treaty' }], why: '{{nuremberglaws|The Nuremberg Laws}}.' },
    { q: 'Which BEST describes Nazi antisemitism?', options: [{ t: 'It treated Jews as a "race" that could never belong to Germany', ok: true }, { t: 'It was only a dispute about religion, which ended if Jews converted' }, { t: 'It targeted only those Jews who had refused to fight in 1914 to 1918' }, { t: 'It was imported from Japan' }], why: '{{antisemitism|Antisemitism}} as racial pseudoscience.' },
    { q: 'Which BEST describes fascism?', options: [{ t: 'Extreme nationalism, one leader and party, and violence against enemies', ok: true }, { t: 'Rule by workers\' councils, with factories and farms owned in common' }, { t: 'A free press and many competing parties' }, { t: 'Rule by a hereditary king who shares power with an elected parliament' }], why: '{{fascism|Fascism}}: Mussolini\'s Italy first, then Nazi Germany.' },
    { q: 'What was used as the excuse for the November Pogrom of 1938?', options: [{ t: 'A German defeat in a border battle with Polish troops' }, { t: 'A young Polish Jew shot a German diplomat in Paris', ok: true }, { t: 'A strike by Jewish factory workers across Berlin and Hamburg' }, { t: 'A fire in the Reichstag that week' }], why: 'Herschel Grynszpan shot Ernst vom Rath; his family had just been expelled to the Polish border. The Nazi leadership used it to unleash planned violence.' },
    { q: 'After the pogrom, who did the Nazi government make pay for the damage?', options: [{ t: 'The German insurance companies, which paid every claim in full' }, { t: 'The stormtroopers who did it, after trials' }, { t: 'The Jews themselves, through a huge collective fine', ok: true }, { t: 'Nobody; the damage was never repaired' }], why: 'The victims were fined, and their insurance payments were seized by the state.' },
  ],
};

export const QUIZ_FINAL = {
  title: 'Berlin Lesson 2 · Toward Genocide',
  subtitle: 'With Rabbi Leo Baeck, by the Neue Synagoge',
  time: 35,
  solemn: true,
  friend: { name: 'Dr. Ernst Levi' },
  questions: [
    { q: 'What was the Holocaust?', options: [{ t: 'The Allied bombing of German cities, which killed hundreds of thousands' }, { t: 'Nazi Germany\'s systematic murder of six million Jews', ok: true }, { t: 'A famine in Eastern Europe caused by forced collectivization of farms' }, { t: 'The expulsion of Germans after 1945' }], why: '{{holocaust|The Holocaust}}, 1941 to 1945.' },
    { q: 'Which other groups did the Nazis also murder in large numbers?', options: [{ t: 'Roma and Sinti, disabled people and Soviet prisoners of war', ok: true }, { t: 'Only communist and socialist political opponents in Berlin itself' }, { t: 'American and British civilians living in Germany' }, { t: 'Members of the Nazi Party' }], why: 'Gay men, Jehovah\'s Witnesses and Poles were also persecuted.' },
    { q: 'How did persecution develop from 1933 to 1941?', options: [{ t: 'From boycotts and laws, to violence and expulsion, to mass murder', ok: true }, { t: 'It began with mass murder in 1933, then became milder under foreign pressure' }, { t: 'It stayed the same throughout' }, { t: 'It ended in 1938 because of protests from abroad' }], why: 'Continuity and change: each step made the next easier.' },
    { q: 'Why did most German Jews who wanted to leave find it so hard?', options: [{ t: 'Few countries would accept them, and Germany stripped them of their money', ok: true }, { t: 'Germany banned all emigration of Jews from 1933 onward' }, { t: 'They could not afford train tickets' }, { t: 'All passenger ships leaving German ports were taken over by the navy in 1935' }], why: 'The Évian Conference of 1938 showed how few doors were open.' },
    { q: 'Which BEST compares the Holocaust and the Armenian Genocide?', options: [{ t: 'Both were state-run during a world war against a minority', ok: true }, { t: 'Both happened in the same year, inside the same empire, under one government' }, { t: 'Neither had any eyewitnesses or surviving records afterward' }, { t: 'Both were natural disasters' }], why: 'Topic 7.8: mass atrocities after 1900.' },
    { q: 'What did the word "genocide" describe when Raphael Lemkin created it in 1944?', options: [{ t: 'Any war between two countries that kills large numbers of soldiers and civilians' }, { t: 'Acts meant to destroy a national, ethnic, racial or religious group', ok: true }, { t: 'A type of chemical weapon' }, { t: 'The bombing of cities from the air' }], why: '{{genocide|Genocide}} became a crime in international law in 1948.' },
    { q: 'What role did bystanders play in the persecution of Jews?', options: [{ t: 'They rose up together and stopped it in November 1938' }, { t: 'They had no effect either way, because only the state mattered' }, { t: 'Their silence made persecution easier', ok: true }, { t: 'They were all arrested' }], why: 'Fear, indifference and antisemitism. A few, like Krützfeld, chose otherwise.' },
    { q: 'Which is an example of resistance or rescue during this period?', options: [{ t: 'The Kindertransport, which brought about 10,000 children to Britain', ok: true }, { t: 'The Évian Conference, where every country agreed to take in German Jews' }, { t: 'The Nuremberg Laws, which protected German Jews in court' }, { t: 'The boycott of Jewish shops of 1933' }], why: 'Rescue was possible, but on a small scale.' },
    { q: 'How did fascist governments respond to the Great Depression?', options: [{ t: 'By cutting the army and navy to save money for food and housing for the unemployed' }, { t: 'With state direction of the economy, public works and rearmament', ok: true }, { t: 'By handing factories to workers\' councils, as in Russia' }, { t: 'By leaving the economy alone until trade recovered' }], why: 'Topic 7.4. Nazi Germany cut unemployment through public works such as highways and, above all, through rearmament, which prepared the country for war.' },
    { source: { h: 'Source: A report by the US consul in Leipzig to Washington, November 1938 (summary)', text: 'The consul reported that the destruction was carried out by organized groups, not by a spontaneous crowd. Jewish men were taken from their homes, and the onlookers in the streets mostly watched in silence; some appeared ashamed, but none intervened.' }, q: 'What does this source suggest about the November Pogrom?', options: [{ t: 'It was a spontaneous riot started by angry ordinary citizens' }, { t: 'It was organized, and most onlookers did not intervene', ok: true }, { t: 'The police protected Jewish homes and shops everywhere in the city' }, { t: 'It happened only in Leipzig' }], why: 'Corroborates other evidence that the Nazi Party planned it.' },
    { source: { h: 'Same source', text: '"...carried out by organized groups, not by a spontaneous crowd."' }, q: 'Why might a historian find this source especially useful?', options: [{ t: 'It was written by the Nazi government to explain and justify its actions' }, { t: 'It is a private diary never meant to be read' }, { t: 'It was written decades later from memory' }, { t: 'It is an outside eyewitness report, written at the time', ok: true }], why: 'Sourcing: point of view, date and audience.' },
  ],
};

export function journal(state) {
  const f = state.flags;
  return [
    { done: f.albumDone, started: true, name: 'Big puzzle: The Family Album', hint: 'Hannah Cohn, outside her shop (west).', game: 'album' },
    { done: f.quiz1Done, started: f.albumDone, name: 'Lesson: The Nazi State', hint: f.albumDone ? 'Dr. Levi, at the Jewish school (east).' : 'Locked.', game: 'quiz1' },
    { done: f.routesDone, started: f.quiz1Done, name: 'Big puzzle: Routes to Safety', hint: f.quiz1Done ? 'Wilfrid Israel, near the station (east).' : 'Locked.', game: 'routes' },
    { done: f.finalDone, started: f.routesDone, name: 'Lesson: Toward Genocide', hint: f.routesDone ? 'Rabbi Leo Baeck, by the synagogue (north).' : 'Locked.', game: 'final' },
  ];
}
export const RESULTS = [['album', 'The Family Album'], ['quiz1', 'Lesson: The Nazi State'], ['routes', 'Routes to Safety'], ['final', 'Lesson: Toward Genocide']];
export const LEARNED = 'Exploiting the Depression and anger at Versailles, Hitler built a {{totalitarian|totalitarian}}, {{fascism|fascist}} state. Nazi {{antisemitism|antisemitism}} moved from boycotts to the {{nuremberglaws|Nuremberg Laws}} to the {{pogrom|November Pogrom}} of 1938. Few countries took refugees, though the {{kindertransport|Kindertransport}} saved some children. From 1941 the regime carried out the {{holocaust|Holocaust}}, a {{genocide|genocide}} that murdered six million Jews and millions of others.';

export const INVENTIONS = [
  { id: 'candles', name: 'A pair of Shabbat candlesticks', ic: '🕯️', pos: [-20, 18], text: 'Silver candlesticks, passed from mother to daughter. Many families managed to take nothing else when they fled.' },
  { id: 'passport', name: 'A passport stamped "J"', ic: '🛂', pos: [22, 2], text: 'From October 1938, German Jews\' passports were stamped with a red "J", at Switzerland\'s request, so border guards could turn them away.' },
  { id: 'letter', name: 'A letter from America', ic: '✉️', pos: [-12, -18], text: 'A letter from a cousin in New York: "We are trying for the affidavit." US law required a sponsor and set strict quotas; the waiting list grew to years.' },
  { id: 'medal', name: 'An Iron Cross from 1916', ic: '🎖️', pos: [14, 20], text: 'Ruth\'s grandfather won it at Verdun. About 100,000 German Jews served in World War I; it did not protect any of them.' },
  { id: 'book', name: 'A schoolbook', ic: '📘', pos: [24, -18], text: 'A schoolbook with Ruth\'s name inside. Five days after the pogrom, Jewish children were expelled from all German state schools.' },
];
export const HUNT_HINT = 'Ruth, Hannah\'s daughter, near the portal path on the south side.';
export const HUNT_DONE = { artifact: ['One family\'s life', 'Candlesticks, a passport, a letter, a medal and a schoolbook: faith, borders, hope, service and childhood, all thrown into the street in one night.'], kid: 'ruth', bubble: 'All five. Ruth will want them back. Go and find her.' };
