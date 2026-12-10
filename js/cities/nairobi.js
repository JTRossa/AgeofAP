// Level 9 · City 2: Nairobi, July 1985, the UN World Conference on Women and the Green Belt Movement
// AP World History: Modern, Topic 9.5 Calls for Reform and Responses After 1900 and Topic 9.3 Technological Advances:
// Debates About the Environment (women's rights, human rights, anti-apartheid, deforestation and environmental movements).
// Structure: opening film → 2 big puzzles (Green the Hillside, The Forum Timetable) + 2 game shows, plus the hunt.
import { buildNairobi } from './nairobi-world.js';
import { greenHillside, forumTimetable } from '../puzzles43.js';
import { quizShow } from '../quizshow.js';

export const buildWorld = buildNairobi;
export const MUSIC = { intro: 'audio/music/nairobi-intro.mp3', walk: 'audio/music/nairobi-walk.mp3' };
export const VOICES = { wanjiru: 430, otieno: 230, achieng: 470, grace: 410, nomsa: 450, njeri: 380, kamau: 540 };
export const LOWER = ['greenbelt', 'decadewomen', 'humanrights', 'apartheid'];
export const NEXT = null;
export const START_HINT = 'The <b>!</b> marks your mission. Mama Wanjiru is at the tree nursery on the west side.';
export const GAMES = { hill: p => greenHillside(p), forum: p => forumTimetable(p), quiz1: () => quizShow(QUIZ1), final: () => quizShow(QUIZ_FINAL) };
export const GAME_NAMES = { hill: 'Green the Hillside', forum: 'The Forum Timetable', quiz1: 'Time Trivia: Nairobi Round 1', final: 'Nairobi Grand Final' };

export const WARDROBE = [
  { id: 'kanga', name: 'Kanga', note: 'A brightly printed cotton cloth, worn wrapped as a skirt or shawl. Every kanga carries a Swahili saying printed along its border.', boy: { shirt: 0xe8a020, pants: 0x2a6a3a, belt: 0xc8281c, hat: 'none' }, girl: { shirt: 0xe8a020, pants: 0x2a6a3a, robe: true, belt: 0xc8281c, hat: 'headwrap', hatColor: 0x2a6a3a } },
  { id: 'forum', name: 'Forum \'85 T-shirt and jeans', note: 'The T-shirt everyone at the NGO Forum seemed to be wearing, with the Decade for Women symbol on the front.', boy: { shirt: 0x7a3a8a, pants: 0x3a5a8a, belt: 0x6a4a2a, hat: 'none' }, girl: { shirt: 0x7a3a8a, pants: 0x3a5a8a, belt: 0x6a4a2a, hat: 'none', hair: 'braids' } },
  { id: 'kitenge', name: 'Kitenge suit', note: 'A suit or dress cut from bold wax-print kitenge cloth, worn by many African delegates to the official conference.', boy: { shirt: 0x2a8a8a, pants: 0x1b3a4a, belt: 0xe8a020, hat: 'none' }, girl: { shirt: 0x2a8a8a, pants: 0x2a8a8a, robe: true, belt: 0xe8a020, hat: 'headwrap', hatColor: 0xe8a020 } },
];

export const LEVEL = {
  id: 'L9-nairobi',
  title: 'Level 9 · Globalization',
  place: 'Nairobi, Kenya · July 1985',
  currency: { name: 'shillings', label: 'Kenyan shillings', glyph: 'KSh', note: 'The Kenyan shilling replaced the East African shilling in 1966, three years after independence.', rate: 0.2 },
  start: { x: 0, z: 19 },
  artifactsTotal: 5,
  cityName: 'Nairobi',
};

export const GLOSSARY = {
  'greenbelt': { term: 'Green Belt Movement', def: 'A Kenyan organization founded by Wangari Maathai in 1977 that paid rural women to plant trees, to fight deforestation and soil erosion and to give women income and a voice.', vi: 'Phong trào Vành đai Xanh' },
  'decadewomen': { term: 'UN Decade for Women (1976 to 1985)', def: 'Ten years in which the United Nations focused on women\'s equality, development and peace, ending with the world conference in Nairobi.', vi: 'Thập kỷ Phụ nữ của Liên Hợp Quốc' },
  'humanrights': { term: 'Universal Declaration of Human Rights (1948)', def: 'A UN declaration listing rights that belong to every person, "without distinction of any kind", such as race, sex or religion.', vi: 'Tuyên ngôn Quốc tế Nhân quyền' },
  'apartheid': { term: 'Apartheid', def: 'The system of laws in South Africa, from 1948 to the early 1990s, that segregated people by race and kept political power in the hands of the white minority.', vi: 'chế độ phân biệt chủng tộc A-pác-thai' },
  'deforestation': { term: 'Deforestation', def: 'Clearing forests for farms, ranches, logging or fuel. It causes soil erosion and loss of species, and adds to climate change.', vi: 'nạn phá rừng' },
  'ngo': { term: 'Non-governmental organization (NGO)', def: 'A group that works on public issues but is not part of any government, such as Amnesty International or the Green Belt Movement.', vi: 'tổ chức phi chính phủ' },
  'cedaw': { term: 'CEDAW (1979)', def: 'The UN Convention on the Elimination of All Forms of Discrimination Against Women, an international treaty often called a bill of rights for women.', vi: 'Công ước CEDAW' },
  'chipko': { term: 'Chipko movement', def: 'A movement in the Indian Himalayas from 1973 in which village women hugged trees to stop loggers from cutting them down.', vi: 'phong trào Chipko' },
};

export const CAST = {
  wanjiru: { name: 'Mama Wanjiru', title: 'Green Belt Movement nursery', look: { shirt: 0xe8a020, pants: 0x2a6a3a, robe: true, hat: 'headwrap', hatColor: 0x2a6a3a, face: 'smile', belt: 0xc8281c, skin: 0x7a4a2a }, pos: [-12.8, -4], face: Math.PI / 2, marker: '!' },
  otieno: { name: 'Otieno', title: 'Matatu driver, and game show host', look: { shirt: 0xc8281c, pants: 0x2a2a3a, hat: 'cap', hatColor: 0x1b1b1b, face: 'grin', belt: 0x1b1b1b, skin: 0x5a3a22 }, pos: [-7.2, 12], face: Math.PI / 2, marker: null },
  achieng: { name: 'Dr. Achieng', title: 'Forum \'85 organizer, University of Nairobi', look: { shirt: 0x7a3a8a, pants: 0x3a5a8a, hat: 'none', face: 'smile', belt: 0x6a4a2a, hair: 'braids', skin: 0x6a4028 }, pos: [14.6, 9], face: -Math.PI / 2, marker: null },
  grace: { name: 'Mrs. Grace Mutua', title: 'Kenyan delegate to the conference', look: { shirt: 0x2a8a8a, pants: 0x2a8a8a, robe: true, hat: 'headwrap', hatColor: 0xe8a020, face: 'smile', belt: 0xe8a020, skin: 0x6a4028 }, pos: [0, -13.4], face: 0, marker: null },
  nomsa: { name: 'Nomsa', title: 'South African exile', look: { shirt: 0x1b1b1b, pants: 0x2f8a4a, hat: 'none', face: 'stern', belt: 0xe8c020, hair: 'short', skin: 0x5a3a22 }, pos: [8, -8], face: -Math.PI / 2, marker: null },
  njeri: { name: 'Cucu Njeri', title: 'Grandmother from Murang\'a', look: { shirt: 0x8a5a3a, pants: 0x5a3a2a, robe: true, hat: 'headwrap', hatColor: 0x5a3a2a, face: 'worried', belt: 0x3a2a1a, skin: 0x5a3a22 }, pos: [-12.4, 18.4], face: Math.PI, marker: null },
  kamau: { name: 'Kamau', title: 'Schoolboy', look: { shirt: 0x2a6ab8, pants: 0x3a3a3a, hat: 'none', face: 'grin', skin: 0x5a3a22, hairColor: 0x1b1b1b }, pos: [-2.2, 17.4], face: 0, marker: '?' },
};

export const OBJECTIVE_START = 'Find Mama Wanjiru at the tree nursery (west).';

export const CINEMATIC = [
  { type: 'image', audio: 'audio/l9b/cine1.mp3', dur: 12.8, text: 'In 1975, the United Nations held a World Conference on Women in Mexico City, and declared ten years of action for women\'s equality, development and peace.',
    imgs: [{ file: 'UN General Assembly hall.jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'The UN General Assembly hall, New York. Photo: Patrick Gruban, CC BY-SA 2.0.' }] },
  { type: 'image', audio: 'audio/l9b/cine2.mp3', dur: 10.2, text: 'In July 1985, women from more than one hundred and fifty countries came to Nairobi, Kenya, to decide what came next.',
    imgs: [{ file: 'The Kenyatta International Conference Centre (KICC) on a cloudy day.jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'The Kenyatta International Conference Centre, Nairobi. Photo: Endesia94, CC BY-SA 4.0.' }] },
  { type: 'image', audio: 'audio/l9b/cine3.mp3', dur: 9.5, text: 'Outside the conference halls, Kenyan women were already acting, planting trees on hillsides stripped bare by deforestation.',
    imgs: [{ file: 'Wangari Maathai.jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'Wangari Maathai, founder of the Green Belt Movement. Photo: Demosh, CC BY 2.0.' }] },
  { type: 'game', audio: 'audio/l9b/cine4.mp3', dur: 4.3, text: 'Welcome to Nairobi, July 1985.',
    from: [0, 26, 44], to: [0, 9, 30], look: [0, 1, 19], lookTo: [0, 1, 19] },
];

export const INTRO = [
  { title: 'Welcome to Nairobi', body: 'Tap <span class="term" data-k="greenbelt">underlined words</span> for definitions and the Vietnamese.<br><br>The money here is the Kenyan <b>shilling</b>.', astro: 'Thousands of women have arrived from every continent, and there are not enough hotel rooms in the whole city. Some delegates are sleeping in student dormitories. Nobody is complaining. Well, some people are complaining.' },
];

export function quests(api) {
  const { say, astro, flag, artifact, objective, marker, portal, play } = api;
  return {
    async wanjiru() {
      if (flag('hillDone')) { await say('wanjiru', 'Asante sana! Otieno at the matatu stop is asking for you. He is the loudest man in Nairobi.'); return; }
      if (api.progressOf('hill')) await say('wanjiru', 'Back to the seedlings? Good. They do not plant themselves.');
      else {
        await say('wanjiru', 'Karibu! I am Wanjiru. When I was a girl in Murang\'a, there was a stream by our house and fig trees on the hill. Now the trees are gone, the stream is mud, and we walk two hours for firewood. So we grow seedlings, and we plant them. Help me plan the hillside?');
        await astro('{{deforestation|Deforestation}} hit women first, because they fetched the water and the fuel. The {{greenbelt|Green Belt Movement}} paid them for every seedling that survived. This is the Lights Out puzzle from Elmina: here, every plot you plant changes its neighbors too.');
      }
      const r = await play('hill');
      if (r.exited) { await say('wanjiru', 'Go, go. The seedlings will be thirsty when you come back.'); return; }
      flag('hillDone', true); marker('wanjiru', null);
      artifact('A seedling', 'A young Nandi flame tree in a black plastic sleeve, ready to plant.');
      await say('wanjiru', 'Look at that. A green hillside. Take a seedling, and go and see Otieno at the matatu stop.');
      objective('Find Otieno at the matatu stop (west of the road).');
      marker('otieno', '!');
    },
    async otieno() {
      if (flag('hillDone') && !flag('quiz1Done')) {
        await say('otieno', 'Otieno! Best matatu on the Ngong Road. This week my passengers speak forty languages, and they all want to go to the conference centre. Sit, sit, before we leave. Welcome to Astro\'s Time Trivia, Nairobi edition!');
        const r = await play('quiz1');
        if (r.exited) { await say('otieno', 'You are getting off already? We have not even reached the roundabout!'); return; }
        flag('quiz1Done', true); marker('otieno', null);
        artifact('A matatu ticket', 'A bus ticket from Otieno\'s matatu, painted in red and yellow with the words "Mambo Bado".');
        await say('otieno', 'Very good! Next stop, the university, east of here. Dr. Achieng is running the Forum and she has lost control of the timetable. Everybody wants the big room.');
        objective('Find Dr. Achieng at the university (east).');
        marker('achieng', '!');
        return;
      }
      await say('otieno', 'Kenya got independence in 1963, and Mzee Kenyatta became president. Now President Moi says there can be only one party. Me, I say there can be only one matatu: mine.');
    },
    async achieng() {
      if (flag('forumDone')) { await say('achieng', 'The program is printed! Mrs. Mutua, from the Kenyan delegation, is at the conference centre to the north. She wants to meet you.'); return; }
      if (!flag('quiz1Done')) { await say('achieng', 'Achieng. Sorry, I have fourteen thousand women and three working photocopiers.'); return; }
      if (api.progressOf('forum')) await say('achieng', 'Back to the timetable? Thank goodness.');
      else {
        await say('achieng', 'Dr. Achieng, from the university. The official conference is in the tower over there, with the government delegates. Here, at the Forum, it is everyone else: farmers, nurses, lawyers, students, from every continent. Hundreds of workshops a day. Help me plan the timetable?');
        await astro('{{ngo|NGOs}} were the real story of Nairobi. This is the Manor Fields puzzle, last seen planning crops in Constantinople and seating scholars for Akbar: each topic once in every day, every room and every building.');
      }
      const r = await play('forum');
      if (r.exited) { await say('achieng', 'Go. I will still be here. I live here now.'); return; }
      flag('forumDone', true); marker('achieng', null);
      artifact('A Forum \'85 program', 'A thick booklet listing hundreds of workshops, from "Water and Women" to "Women Under Apartheid".');
      await say('achieng', 'Wonderful! Now go north, to the conference centre. Mrs. Mutua is waiting.');
      objective('Find Mrs. Mutua at the conference centre (north).');
      marker('grace', '!');
    },
    async grace() {
      if (flag('finalDone')) { await say('grace', 'Thank you. Safari njema, safe travels.'); return; }
      if (!flag('forumDone')) { await say('grace', 'Excuse me, the session is about to begin.'); return; }
      if (!flag('gTalked')) {
        flag('gTalked', true);
        await say('grace', 'Grace Mutua, Kenyan delegation. Ten years ago in Mexico City, the women of the rich countries talked about equal pay, and we talked about clean water. They did not understand each other. This time, we are listening. Mostly.');
        await astro('That is a real tension of the {{decadewomen|Decade for Women}}. Many women from the Global South said that development, debt, apartheid and war were women\'s issues too. In Nairobi, governments agreed the "Forward-Looking Strategies" by consensus, and took a stand against apartheid.');
        await astro('Serious notes. In 1985, women in many countries still could not own land, open a bank account or vote. Reform movements of the 1900s, for women, for civil rights, against apartheid, all drew on the {{humanrights|Universal Declaration of Human Rights}}. Most of them faced fierce resistance, and many of their leaders were jailed. Wangari Maathai herself was beaten and arrested in the 1990s for defending Nairobi\'s parks.');
        await astro('Mrs. Mutua has a final quiz for you, for the delegates\' newsletter.');
      }
      const r = await play('final');
      if (r.exited) { await astro('Come back when you are ready.'); return; }
      flag('finalDone', true); marker('grace', null);
      artifact('A delegate\'s badge', 'A laminated badge: "World Conference to Review and Appraise the Achievements of the United Nations Decade for Women, Nairobi, 15 to 26 July 1985".');
      await astro('Nairobi complete. Reform came from below, from nurseries and workshops, as much as from treaties. Next: Silicon Valley, where a few engineers are about to wire up the whole planet. The portal is south.');
      objective('Walk south to the time portal.');
      portal();
    },
    async nomsa() {
      await say('nomsa', 'Nomsa, from Soweto. I left South Africa after the 1976 uprising, when the police shot schoolchildren. At home, under apartheid, I cannot vote, I cannot live where I choose, and I need a pass to walk in my own city. Here, the whole world is listening. We are asking every country: stop trading with apartheid.');
      await astro('In 1985, {{apartheid|apartheid}} South Africa was in a state of emergency. International sanctions and boycotts, together with resistance inside the country, helped force change. Nelson Mandela was released in 1990 and elected president in 1994.');
    },
    async njeri() {
      await say('njeri', 'Cucu Njeri. Grandmother. I carry this wood every day, like my mother did. But my mother walked ten minutes. I walk two hours. The forest moved away. Now my granddaughter plants trees with Wanjiru, and they pay her for it. A girl paid for planting trees! The world is changing.');
      await astro('Firewood was the main fuel for most rural Africans. Across the world in India, women of the {{chipko|Chipko movement}} were hugging trees to save them from loggers. Environmental movements often began with the people who lived closest to the land.');
    },
    async kamau() {
      if (flag('huntDone')) { await say('kamau', 'All five! My sister will be a scientist and I will be president. Or the other way around.'); return; }
      if (flag('huntStarted')) { await say('kamau', `You have found ${api.inventionsFound()} of 5! Use the radar. More bars means closer!`); return; }
      marker('kamau', null);
      await say('kamau', 'The delegates keep dropping things! I collected five but they blew away. Help me find them?');
      await astro('Radar on. Five things from a meeting of the whole world.');
      flag('huntStarted', true);
      api.startHunt();
    },
  };
}

export const QUIZ1 = {
  title: 'Nairobi Round 1 · The Decade for Women',
  subtitle: 'Live from Otieno\'s matatu, July 1985',
  time: 25,
  friend: { name: 'Mama Wanjiru' },
  questions: [
    { q: 'When did Kenya win independence from Britain?', options: [{ t: '1945, at the end of World War II' }, { t: '1963', ok: true }, { t: '1985, the year of the conference in Nairobi' }, { t: '1919' }], why: 'After the Mau Mau rebellion of the 1950s, Kenya became independent in 1963, led by Jomo Kenyatta.' },
    { q: 'Who founded the Green Belt Movement?', options: [{ t: 'Jomo Kenyatta, Kenya\'s first president' }, { t: 'Wangari Maathai', ok: true }, { t: 'Nelson Mandela, while in prison on Robben Island' }, { t: 'Indira Gandhi' }], why: '{{greenbelt|Green Belt Movement}}, 1977.' },
    { q: 'Which BEST explains why deforestation hurt rural women most?', options: [{ t: 'They collected most of the firewood and water', ok: true }, { t: 'They owned most of the land and lost money when forests were cleared for farming' }, { t: 'They worked as loggers in the timber industry' }, { t: 'Forests were sacred only to women' }], why: '{{deforestation|Deforestation}} added hours of work to every day.' },
    { q: 'The UN Decade for Women ran from 1976 to 1985. Where were its three world conferences?', options: [{ t: 'Mexico City, Copenhagen and Nairobi', ok: true }, { t: 'New York, Paris and Moscow, the capitals of the great powers on the Security Council' }, { t: 'Beijing, Tokyo and New Delhi, in Asia' }, { t: 'London, Rome and Cairo' }], why: '{{decadewomen|The Decade}}. A fourth conference followed in Beijing in 1995.' },
    { q: 'What was the NGO Forum?', options: [{ t: 'A parallel meeting of citizens\' groups beside the official conference', ok: true }, { t: 'A secret meeting of the leaders of the world\'s richest countries, held to decide the UN\'s budget' }, { t: 'A trade fair for Kenyan coffee' }, { t: 'A sports tournament for women athletes from across Africa and Asia' }], why: '{{ngo|NGOs}}: about 14,000 people came to Forum \'85.' },
    { q: 'What is CEDAW (1979)?', options: [{ t: 'A UN treaty against discrimination against women', ok: true }, { t: 'A trade agreement between Kenya and the European Community that lowered tariffs on coffee and tea' }, { t: 'A Kenyan political party founded by women' }, { t: 'A fund that lends money to poor countries' }], why: '{{cedaw|CEDAW}}, ratified by most countries in the world.' },
    { q: 'What was apartheid?', options: [{ t: 'South Africa\'s system of racial segregation and white minority rule', ok: true }, { t: 'A plan to divide Africa into independent nations along the old colonial borders' }, { t: 'A Kenyan land reform program' }, { t: 'The policy of the UN in Africa' }], why: '{{apartheid|Apartheid}}, 1948 to the early 1990s.' },
    { q: 'Which BEST describes Kenya\'s government in 1985?', options: [{ t: 'A one-party state under President Daniel arap Moi', ok: true }, { t: 'A British colony still ruled by a governor appointed in London' }, { t: 'A military government run by army generals' }, { t: 'A monarchy ruled by the Kenyatta family' }], why: 'Kenya became a one-party state by law in 1982. Multi-party elections returned in 1992.' },
  ],
};

export const QUIZ_FINAL = {
  title: 'Nairobi Grand Final · Calls for Reform',
  subtitle: 'With Mrs. Grace Mutua, at the Kenyatta International Conference Centre, July 1985',
  time: 30,
  friend: { name: 'Dr. Achieng' },
  questions: [
    { q: 'Which document, adopted by the UN in 1948, inspired many reform movements after 1945?', options: [{ t: 'The Universal Declaration of Human Rights', ok: true }, { t: 'The Treaty of Versailles, which promised self-determination for every people of the world' }, { t: 'The Communist Manifesto, by Marx and Engels' }, { t: 'The Atlantic Charter of the Allied leaders' }], why: '{{humanrights|UDHR}}, drafted by a committee chaired by Eleanor Roosevelt.' },
    { q: 'Which BEST compares the US civil rights movement and the anti-apartheid movement?', options: [{ t: 'Both fought racial segregation, using protest, boycotts and appeals to world opinion', ok: true }, { t: 'Both succeeded within a year of starting, because the governments agreed to their demands at once' }, { t: 'Both were led by the United Nations' }, { t: 'Both opposed votes for women' }], why: 'Martin Luther King Jr. and Nelson Mandela became symbols of each.' },
    { q: 'In India, village women in the Chipko movement protected forests by…', options: [{ t: 'hugging trees to stop loggers from cutting them', ok: true }, { t: 'buying the forests from the government with money raised by selling handicrafts abroad' }, { t: 'setting fire to the trucks of the logging companies' }, { t: 'moving whole villages to the cities of the plains' }], why: '{{chipko|Chipko}} ("to cling"), from 1973.' },
    { q: 'Which book, published in 1962, helped start the modern environmental movement in the United States?', options: [{ t: 'Silent Spring, by Rachel Carson', ok: true }, { t: 'The Wealth of Nations, by Adam Smith, a defense of free markets and trade' }, { t: 'Things Fall Apart, by Chinua Achebe' }, { t: 'Das Kapital, by Karl Marx' }], why: 'It exposed the harm done by pesticides like DDT.' },
    { q: 'Which BEST explains why sanctions were used against apartheid South Africa?', options: [{ t: 'To pressure the government economically to end apartheid', ok: true }, { t: 'To help South Africa\'s economy grow faster so that it could pay for new schools for everyone' }, { t: 'To punish South Africa for joining the Soviet bloc in the Cold War' }, { t: 'To force it to give up its colonies in Asia' }], why: 'Boycotts of trade, sport and culture isolated South Africa in the 1980s.' },
    { q: 'Many delegates from the Global South argued that women\'s rights also meant…', options: [{ t: 'clean water, land, health and an end to poverty', ok: true }, { t: 'returning to the colonial laws that had governed marriage and property before independence' }, { t: 'leaving the United Nations and its agencies' }, { t: 'ending all international trade' }], why: 'Reform movements adapted universal ideas to local needs.' },
    { q: 'Which BEST describes how governments often responded to reform movements in this period?', options: [{ t: 'Some made reforms, but many also jailed or repressed activists', ok: true }, { t: 'Every government accepted every demand at once, so protest was never needed after 1950' }, { t: 'Governments ignored them completely and nothing ever changed' }, { t: 'They asked the UN to arrest them' }], why: 'Mandela spent 27 years in prison; Maathai was arrested many times.' },
    { q: 'Which BEST compares Wangari Maathai\'s Green Belt Movement with Gandhi\'s campaigns in India?', options: [{ t: 'Both mobilized ordinary people through nonviolent action', ok: true }, { t: 'Both were armed rebellions against British rule that used guerrilla warfare in the countryside' }, { t: 'Both were funded by the Soviet Union to weaken the West' }, { t: 'Both were mainly about trade with Britain' }], why: 'Maathai was inspired by nonviolent resistance.' },
    { q: 'Not all movements after 1945 were nonviolent. Which is an example of a group that used violence against civilians for political aims?', options: [{ t: 'The Green Belt Movement in Kenya' }, { t: 'Shining Path in Peru, and later Al-Qaeda', ok: true }, { t: 'The Chipko movement in the forests of northern India' }, { t: 'The NGO Forum at the Nairobi conference' }], why: 'Topic 8.7. Some groups rejected nonviolence. Shining Path fought the Peruvian state from 1980, and Al-Qaeda attacked civilians in several countries.' },
    { q: 'Some governments in this period answered conflict with military rule. Which is an example?', options: [{ t: 'Jawaharlal Nehru in India, who led an elected government after independence in 1947' }, { t: 'Idi Amin in Uganda, who seized power in 1971 and ruled by terror', ok: true }, { t: 'Wangari Maathai in Kenya' }, { t: 'Nelson Mandela in South Africa' }], why: 'Topic 8.7. Military dictators such as Idi Amin in Uganda, Francisco Franco in Spain and Augusto Pinochet in Chile used force to hold power and silence opponents.' },
    { source: { h: 'Source: Universal Declaration of Human Rights, Article 2 (United Nations, 1948)', text: '"Everyone is entitled to all the rights and freedoms set forth in this Declaration, without distinction of any kind, such as race, colour, sex, language, religion…"' }, q: 'Which movements could use this article to support their cause?', options: [{ t: 'Women\'s rights, civil rights and anti-apartheid movements', ok: true }, { t: 'Governments that wanted to keep colonies and segregation in place' }, { t: 'Only movements in Europe' }, { t: 'None, since it had no legal force' }], why: 'A non-binding declaration, but a powerful moral standard.' },
    { source: { h: 'Same source', text: '"…without distinction of any kind, such as race, colour, sex…"' }, q: 'Why was this declaration especially important to the delegates in Nairobi?', options: [{ t: 'It named sex as a forbidden ground of discrimination', ok: true }, { t: 'It had been written by Kenyan women in 1948, at a meeting held in Nairobi itself' }, { t: 'It gave women a seat on the Security Council' }, { t: 'It ended apartheid in South Africa that same year' }], why: 'Equality "without distinction" was the foundation of the Decade for Women.' },
  ],
};

export function journal(state) {
  const f = state.flags;
  return [
    { done: f.hillDone, started: true, name: 'Big puzzle: Green the Hillside', hint: 'Mama Wanjiru, at the tree nursery (west).', game: 'hill' },
    { done: f.quiz1Done, started: f.hillDone, name: 'Game show: Nairobi Round 1', hint: f.hillDone ? 'Otieno, at the matatu stop (west of the road).' : 'Locked.', game: 'quiz1' },
    { done: f.forumDone, started: f.quiz1Done, name: 'Big puzzle: The Forum Timetable', hint: f.quiz1Done ? 'Dr. Achieng, at the university (east).' : 'Locked.', game: 'forum' },
    { done: f.finalDone, started: f.forumDone, name: 'Grand Final: Calls for Reform', hint: f.forumDone ? 'Mrs. Mutua, at the conference centre (north).' : 'Locked.', game: 'final' },
  ];
}
export const RESULTS = [['hill', 'Green the Hillside'], ['quiz1', 'Time Trivia Round 1'], ['forum', 'The Forum Timetable'], ['final', 'Grand Final: Calls for Reform']];
export const LEARNED = 'In 1985 the UN {{decadewomen|Decade for Women}} ended in Nairobi, where governments and thousands of {{ngo|NGOs}} met. Reform movements for women\'s rights, civil rights and against {{apartheid|apartheid}} drew on the {{humanrights|Universal Declaration of Human Rights}} and treaties like {{cedaw|CEDAW}}. Environmental movements grew from the people closest to the land: Kenya\'s {{greenbelt|Green Belt Movement}} fought {{deforestation|deforestation}} by paying women to plant trees, and India\'s {{chipko|Chipko}} women hugged them. Governments responded with both reforms and repression.';

export const INVENTIONS = [
  { id: 'headset', name: 'An interpreter\'s headset', ic: '🎧', pos: [-26, -14], text: 'UN meetings ran in six official languages, with interpreters translating every speech live into delegates\' headsets.' },
  { id: 'radio', name: 'A transistor radio', ic: '📻', pos: [26, -16], text: 'Cheap transistor radios carried news and music to the remotest villages, and governments used them for public health and farming campaigns.' },
  { id: 'phone', name: 'A telex message', ic: '📠', pos: [-16, 13], text: 'Journalists sent their reports home by telex, a network of linked typewriters, before fax machines and email took over.' },
  { id: 'camera', name: 'A camera', ic: '📷', pos: [24, 24], text: 'Television and news photographs carried Nairobi, and images of apartheid, around the world, putting pressure on governments.' },
  { id: 'seed', name: 'A packet of seeds', ic: '🌱', pos: [-26, 24], text: 'Wangari Maathai encouraged women to collect seeds of native trees. Native trees suited local soil and birds better than imported fast-growing species.' },
];
export const HUNT_HINT = 'Kamau, the schoolboy, near the portal path on the south side.';
export const HUNT_DONE = { artifact: ['Five things from a world meeting', 'A headset, a radio, a telex message, a camera and a packet of seeds: talking, listening, reporting, showing and planting.'], kid: 'kamau', bubble: 'All five! Kamau will want to see these. Go and tell him.' };
