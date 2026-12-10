// Level 1 · City 4: Cusco, Inca Empire, c. 1450 CE
// AP World History: Modern, Topic 1.4 State Building in the Americas
// Structure: opening film → 2 big puzzles (the Quipu Code, Roads and Bridges) + 2 game shows, plus the inventions hunt.
import { buildCusco } from './cusco-world.js';
import { quipuCode, roadsBridges } from '../puzzles4.js';
import { quizShow } from '../quizshow.js';

export const buildWorld = buildCusco;
export const MUSIC = { intro: 'audio/music/cusco-intro.mp3', walk: 'audio/music/cusco-walk.mp3' };
export const VOICES = { amaru: 200, host: 330, wayra: 290, priest: 180, cusi: 380, ocelotl: 240, sayri: 260, mallku: 170, rumi: 190, killa: 460 };
export const LOWER = ['quipu', 'tambo', 'chasqui', 'chinampa', 'qollqa', 'ayllu', 'aclla'];
export const NEXT = null;
export const START_HINT = 'The <b>!</b> marks your mission. Amaru the quipu-keeper is outside the long stone hall to the north-east, beside the round storehouses.';
export const GAMES = { quipu: p => quipuCode(p), roads: p => roadsBridges(p), quiz1: () => quizShow(QUIZ1), final: () => quizShow(QUIZ_FINAL) };
export const GAME_NAMES = { quipu: 'The Quipu Code', roads: 'Roads and Bridges', quiz1: 'Time Trivia: Cusco Round 1', final: 'Time Trivia: Cusco Grand Final' };

export const WARDROBE = [
  { id: 'noble', name: 'Inca noble', note: 'A fine cumbi tunic with a checkerboard pattern. Nobles wore big gold ear spools, which is why the Spanish later called them "big ears".', boy: { shirt: 0x1b1b1b, pants: 0xa8281c, robe: true, belt: 0xf1c40f, hat: 'headwrap', hatColor: 0xa8281c }, girl: { shirt: 0x6a2a7a, pants: 0x3a1a4a, robe: true, belt: 0xf1c40f, hat: 'none', hair: 'long' } },
  { id: 'farmer', name: 'Ayllu farmer', note: 'A plain wool tunic (unku) or dress (anaku) for working the terraces of your ayllu, your family community.', boy: { shirt: 0x8a6a4a, pants: 0x5a4a3a, robe: true, belt: 0xc0392b, hat: 'cap', hatColor: 0xd35400 }, girl: { shirt: 0x5a4a3a, pants: 0x3a2a1a, robe: true, belt: 0xc0392b, hat: 'veil', hatColor: 0xc0392b } },
  { id: 'chasqui', name: 'Chasqui runner', note: 'A white-feathered headdress and light clothes: the relay runners of the Inca roads.', boy: { shirt: 0xf5f0e0, pants: 0xc0392b, belt: 0x1b1b1b, hat: 'crown', hatColor: 0xf5f0e0 }, girl: { shirt: 0xf5f0e0, pants: 0xc0392b, belt: 0x1b1b1b, hat: 'crown', hatColor: 0xf5f0e0 } },
];

export const LEVEL = {
  id: 'L1-cusco',
  title: 'Level 1 · The Global Tapestry',
  place: 'Cusco, Inca Empire · c. 1450 CE',
  currency: { name: 'cloth', label: 'Cloth', glyph: '🧶', note: 'Bolts of fine cloth. The Inca had no money at all.', rate: 4 },
  start: { x: 0, z: 20 },
  artifactsTotal: 5,
  cityName: 'Cusco',
};

export const GLOSSARY = {
  'inca': { term: 'Inca Empire', def: 'The largest empire in the Americas, built in the Andes Mountains from the 1430s. Its capital was Cusco.', vi: 'Đế quốc Inca' },
  'tawantinsuyu': { term: 'Tawantinsuyu', def: 'The Inca name for their empire: "the four parts together", four regions meeting at Cusco.', vi: 'Tawantinsuyu (tên đế quốc Inca)' },
  'pachacuti': { term: 'Pachacuti', def: 'Inca ruler (ruled 1438 to 1471) who turned a small kingdom into an empire and rebuilt Cusco.', vi: 'Pachacuti' },
  'sapainca': { term: 'Sapa Inca', def: '"The only Inca": the emperor, believed to be a son of the sun god Inti.', vi: 'Sapa Inca (hoàng đế Inca)' },
  'quipu': { term: 'Quipu', def: 'A record made of knotted, colored strings. The Inca used quipus to record numbers like census counts and tribute, instead of writing.', vi: 'quipu (dây thắt nút ghi chép)' },
  'mita': { term: 'Mit\'a', def: 'The Inca labor system: communities owed the state turns of work on roads, farms, buildings, mines or in the army, instead of paying taxes in money.', vi: 'chế độ lao dịch mit\'a' },
  'qhapaqnan': { term: 'Qhapaq Ñan', def: 'The Inca road network, about 40,000 km long, connecting the whole empire.', vi: 'hệ thống đường Inca' },
  'chasqui': { term: 'Chasqui', def: 'A relay runner who carried messages and quipus along the Inca roads.', vi: 'người chạy tin chasqui' },
  'tambo': { term: 'Tambo', def: 'A way station along Inca roads, with food and supplies for soldiers, officials and runners.', vi: 'trạm dừng tambo' },
  'qollqa': { term: 'Qollqa', def: 'A state storehouse holding food, cloth and weapons, used to feed armies and help people in bad years.', vi: 'kho dự trữ qollqa' },
  'terraces': { term: 'Terraces', def: 'Flat steps cut into mountainsides so crops can grow on steep land. They also stop soil from washing away.', vi: 'ruộng bậc thang' },
  'ayllu': { term: 'Ayllu', def: 'An Andean family community that shared land and work. Mit\'a labor was organized through ayllus.', vi: 'cộng đồng ayllu' },
  'inti': { term: 'Inti', def: 'The Inca sun god, the most important god of the state religion.', vi: 'thần Mặt Trời Inti' },
  'coricancha': { term: 'Coricancha', def: 'The Temple of the Sun in Cusco, whose walls were covered in sheets of gold.', vi: 'đền Mặt Trời Coricancha' },
  'aclla': { term: 'Aclla', def: '"Chosen women" who lived in special houses, wove the finest cloth and made chicha for the state and the religion.', vi: 'aclla (người phụ nữ được chọn)' },
  'mexica': { term: 'Mexica (Aztec) Empire', def: 'An empire in central Mexico, c. 1428 to 1521, ruled from Tenochtitlan. Its power came from tribute paid by conquered peoples.', vi: 'Đế quốc Mexica (Aztec)' },
  'tenochtitlan': { term: 'Tenochtitlan', def: 'The Mexica capital, built on an island in Lake Texcoco, where Mexico City is today.', vi: 'Tenochtitlan' },
  'chinampa': { term: 'Chinampa', def: 'A raised farming plot built in shallow lake water from mud and plants. Chinampas fed Tenochtitlan.', vi: 'ruộng nổi chinampa' },
  'tribute': { term: 'Tribute', def: 'Goods or labor that conquered peoples must pay to a ruling state.', vi: 'cống nạp' },
  'maya': { term: 'Maya city-states', def: 'Independent Maya cities in Mesoamerica that often fought and traded with each other, never united as one empire.', vi: 'các thành bang Maya' },
  'cahokia': { term: 'Cahokia', def: 'The largest Mississippian city (c. 1050 to 1350), near today\'s St. Louis, with huge earthen mounds.', vi: 'Cahokia' },
  'mississippian': { term: 'Mississippian culture', def: 'Mound-building, maize-farming societies in the Mississippi River valley of North America, c. 800 to 1600.', vi: 'văn hóa Mississippi' },
};

export const CAST = {
  amaru: { name: 'Amaru', title: 'Quipucamayoc (knot-keeper)', look: { shirt: 0x2e4a7e, pants: 0x1a2a4a, robe: true, hat: 'headwrap', hatColor: 0xa8281c, face: 'beard', belt: 0xf1c40f }, pos: [14.5, -4.3], face: 0, marker: '!' },
  host: { name: 'Herald Titu', title: 'Inti Raymi announcer and game show host', look: { shirt: 0xf1c40f, pants: 0xa8281c, robe: true, hat: 'crown', hatColor: 0xf1c40f, face: 'grin', belt: 0xa8281c }, pos: [-4, -2.4], face: 0, marker: null },
  wayra: { name: 'Captain Wayra', title: 'Chief of the chasqui runners', look: { shirt: 0xf5f0e0, pants: 0xc0392b, hat: 'crown', hatColor: 0xf5f0e0, face: 'grin', belt: 0x1b1b1b }, pos: [-15.6, -8.6], face: Math.PI / 4, marker: null },
  priest: { name: 'Willaq Umu', title: 'High Priest of the Sun', look: { shirt: 0xf5f0e0, pants: 0xe8b400, robe: true, hat: 'headwrap', hatColor: 0xe8b400, face: 'beard', belt: 0xe8b400 }, pos: [11.3, 16], face: -Math.PI / 2, marker: null },
  cusi: { name: 'Cusi', title: 'Aclla, weaver of fine cloth', look: { shirt: 0x6a2a7a, pants: 0x3a1a4a, robe: true, hat: 'veil', hatColor: 0xf5f0e0, face: 'smile', belt: 0xf1c40f }, pos: [4.6, 5.2], face: 0, marker: null },
  ocelotl: { name: 'Ocelotl', title: 'Mexica merchant (very lost)', look: { shirt: 0x16a085, pants: 0xf5f0e0, hat: 'crown', hatColor: 0x27ae60, face: 'grin', belt: 0xd35400 }, pos: [3, -1.6], face: -0.5, marker: null },
  sayri: { name: 'Sayri', title: 'Terrace farmer', look: { shirt: 0x8a6a4a, pants: 0x5a4a3a, robe: true, hat: 'cap', hatColor: 0xd35400, face: 'smile', belt: 0xc0392b }, pos: [-16.6, -19], face: Math.PI / 2, marker: null },
  mallku: { name: 'Mallku', title: 'Mit\'a worker', look: { shirt: 0x7a6a5a, pants: 0x4a3a2a, hat: 'cap', hatColor: 0x2e86c1, face: 'worried', belt: 0x3a2a1a }, pos: [11.6, -15.6], face: -0.4, marker: null },
  rumi: { name: 'Rumi', title: 'Soldier and settler (mitmaq)', look: { shirt: 0xa8281c, pants: 0x1b1b1b, hat: 'cap', hatColor: 0xf1c40f, face: 'stern', belt: 0xf1c40f }, pos: [-7.6, 12.2], face: Math.PI / 2, marker: null },
  killa: { name: 'Little Killa', title: 'Llama herder', look: { shirt: 0xc0392b, pants: 0x2e4a7e, hat: 'veil', hatColor: 0xf1c40f, face: 'grin' }, pos: [1.9, 17.6], face: 0, marker: '?' },
};

export const OBJECTIVE_START = 'Find Amaru the quipu-keeper by the long stone hall and the round storehouses (north-east).';

export const CINEMATIC = [
  { type: 'image', audio: 'audio/l1d/cine1.mp3', dur: 10.5, text: 'Cusco, around 1450 CE. High in the Andes Mountains, the Inca are building the largest empire the Americas have ever seen.',
    imgs: [{ file: 'Sacsayhuamán,_Cusco,_Perú,_2015-07-31,_DD_05.JPG', kb: 'panRight', credit: 'The walls of Sacsayhuamán, Cusco. Photo: Diego Delso, CC BY-SA 4.0.' }] },
  { type: 'image', audio: 'audio/l1d/cine2.mp3', dur: 10.9, text: 'Their ruler, Pachacuti, turned a small kingdom into an empire. Within a century it would stretch more than four thousand kilometers along the mountains.',
    imgs: [
      { file: 'Pachacutec-small.png', kb: 'zoomIn', contain: true, bg: '#efe6cf', credit: 'Pachacuti, drawn by Felipe Guaman Poma de Ayala, c. 1615. Public domain.' },
      { file: 'Inca-expansion-map.png', kb: 'zoomIn', contain: true, bg: '#dfe9ef', credit: 'Map: the expansion of the Inca Empire, 1438 to 1533. Norki156, CC BY-SA 4.0.' },
    ] },
  { type: 'image', audio: 'audio/l1d/cine3.mp3', dur: 12.6, text: 'The Inca had no writing, no money and no markets. Instead they counted everything on knotted strings called quipus, and every community owed the state its labor.',
    imgs: [
      { file: '52_Quipu_Inca_Larco_Museum_Lima_Peru_1840.jpg', kb: 'zoomIn', credit: 'An Inca quipu, Larco Museum, Lima. Photo: bobistraveling, CC BY 2.0.' },
      { file: 'Nueva_corónica_y_buen_gobierno_(1936_facsimile)_p360.png', kb: 'zoomOut', contain: true, bg: '#efe6cf', credit: 'A quipu-keeper with his storehouses, Guaman Poma de Ayala, c. 1615. Public domain.' },
    ] },
  { type: 'image', audio: 'audio/l1d/cine4.mp3', dur: 10.0, text: 'That labor built thousands of kilometers of roads, rope bridges over deep gorges, and terraces that turned steep mountains into farmland.',
    imgs: [
      { file: 'Inka_suspension_bridge_Qeswachaka_DSC_2730.jpg', kb: 'panRight', credit: 'Q\'eswachaka, an Inca-style rope bridge rebuilt every year. Photo: Aga Khan, CC BY-SA 4.0.' },
      { file: 'Machu_Picchu,_Perú,_2015-07-30,_DD_47.JPG', kb: 'zoomIn', credit: 'Machu Picchu, built c. 1450. Photo: Diego Delso, CC BY-SA 4.0.' },
    ] },
  { type: 'image', audio: 'audio/l1d/cine5.mp3', dur: 10.2, text: 'Far to the north, in Mexico, another empire was rising: the Mexica, who ruled by collecting tribute from the peoples they conquered.',
    imgs: [{ file: 'Codex_Mendoza_folio_37r.jpg', kb: 'zoomIn', contain: true, bg: '#efe6cf', credit: 'A tribute list from the Codex Mendoza, c. 1541: goods owed to the Mexica. Public domain.' }] },
  { type: 'game', audio: 'audio/l1d/cine6.mp3', dur: 3.7, text: 'Now climb into the city. Welcome to Cusco.',
    from: [0, 26, 40], to: [0, 9, 31], look: [0, 1, 20], lookTo: [0, 1, 20] },
];

export const INTRO = [
  { title: 'Welcome to Cusco', body: 'Same controls as before. <b>!</b> means a mission, <b>?</b> means something optional. Tap <span class="term" data-k="inca">underlined words</span> for definitions and the Vietnamese.<br><br>The Inca had <b>no money at all</b>. Here you earn <b>cloth</b>, the most valuable thing in the Andes after gold, and gold belonged to the Sun.', astro: 'No coins, no markets, no writing. Just string. Two puzzles and two rounds of my show. Also, the air up here is thin. Try not to faint. I am made of brass, so I am fine.' },
];

export function quests(api) {
  const { say, astro, flag, artifact, objective, marker, portal, play } = api;
  return {
    async amaru() {
      if (flag('quipuDone')) { await say('amaru', 'The records are safe. Now go to the great plaza: Herald Titu is starting the festival show by the ushnu, the stone platform.'); return; }
      if (api.progressOf('quipu')) await say('amaru', 'Back to the cords? Good. We continue.');
      else {
        await say('amaru', 'You there! Can you count? My apprentice ran off after a llama, and the Sapa Inca, {{pachacuti|Pachacuti}} himself, wants the census of all four quarters by sunset.');
        await astro('Amaru is a quipucamayoc, a knot-keeper. The {{inca|Inca}} had no writing system, so every count in the empire was tied on a {{quipu}}.');
        await say('amaru', 'Each cord is a place. Knots near the top count hundreds, in the middle tens, at the bottom ones. And if a place has no knots, that number is zero. Simple, yes?');
        await astro('Base ten, with a zero. The Inca were doing place-value math in knots. Three puzzles. You can leave and come back.');
      }
      const r = await play('quipu');
      if (r.exited) { await say('amaru', 'Go then. But sunset will not wait, and neither will the Sapa Inca.'); return; }
      flag('quipuDone', true); marker('amaru', null);
      artifact('Census quipu', 'A knotted record of the four quarters of the empire. Knots for hundreds, tens and ones.');
      await say('amaru', 'Perfect! The census is ready. Everything in the empire is counted: people, llamas, maize, cloth, and who owes how much {{mita|mit\'a}} labor.');
      await say('amaru', 'Now go and enjoy the festival. Herald Titu is holding his show at the ushnu in the great plaza.');
      objective('Go to the great plaza and find Herald Titu at the ushnu (the stepped platform).');
      marker('host', '!');
    },

    async host() {
      if (flag('quipuDone') && !flag('quiz1Done')) {
        await say('host', 'Children of the Sun! Welcome to the plaza of Cusco, center of the four quarters of the world! I am Titu, and this is Astro\'s Time Trivia!');
        const r = await play('quiz1');
        if (r.exited) { await say('host', 'You flee the stage? Even llamas have more courage. Come back soon!'); return; }
        flag('quiz1Done', true); marker('host', null);
        artifact('Festival kero', 'A painted wooden cup for chicha (maize beer), used in Inca ceremonies and feasts.');
        await say('host', 'Wonderful! Oh, and Captain Wayra of the chasquis is looking for you. He is by the tambo on the north-west road. Something about broken bridges.');
        objective('Find Captain Wayra at the tambo on the north-west road.');
        marker('wayra', '!');
        return;
      }
      await say('host', 'This is Haukaypata, the great plaza. Here the Sapa Inca watches festivals, armies march, and the mummies of past emperors are carried out to join the feasts!');
      await astro('True. Dead Inca rulers were kept as mummies, still "owning" their palaces and lands, and still invited to festivals. This is one reason new emperors kept conquering: they needed new lands of their own.');
    },

    async wayra() {
      if (flag('roadsDone')) { await say('wayra', 'My runners are flying along the roads again. Go, traveller. The High Priest at the Coricancha has asked for you.'); return; }
      if (!flag('quiz1Done')) { await say('wayra', 'Do not slow me down. A chasqui runs his stage, passes the message, and the next one runs. Like a river of feet.'); return; }
      if (api.progressOf('roads')) await say('wayra', 'Back to the roads! The tambos are waiting.');
      else {
        await say('wayra', 'Traveller! A storm has washed out roads and bridges across three regions. My chasquis cannot get through. Messages for the Sapa Inca are piling up!');
        await astro('The {{qhapaqnan|Qhapaq Ñan}}, the Inca road system, was built and repaired with {{mita|mit\'a}} labor. Without it, the empire falls apart.');
        await say('wayra', 'Each {{tambo}} needs a certain number of roads and bridges. Rebuild the network so every tambo is linked. And no crossing roads: llamas get confused.');
        await astro('This is a classic logic puzzle. Each number says how many roads meet at that tambo. Up to two roads between any pair. You can leave and come back.');
      }
      const r = await play('roads');
      if (r.exited) { await say('wayra', 'Rest your legs. The roads will still be broken when you get back. Unfortunately.'); return; }
      flag('roadsDone', true); marker('wayra', null);
      artifact('Chasqui\'s pututu', 'A conch-shell trumpet. Chasquis blew it as they ran up, so the next runner was ready to take the message.');
      await say('wayra', 'The roads are open! Now, the High Priest at the Coricancha, the Temple of the Sun, wants to see you. He does not usually talk to strangers. You must be important. Or in trouble.');
      objective('Go to the Coricancha, the Temple of the Sun with the golden walls (south-east), and find the High Priest.');
      marker('priest', '!');
    },

    async priest() {
      if (flag('finalDone')) { await say('priest', 'May Inti light your path, traveller from beyond time.'); return; }
      if (!flag('roadsDone')) { await say('priest', 'This is the {{coricancha|Coricancha}}. Its walls are covered in gold, and in its garden grow maize and llamas made of gold and silver. All for {{inti|Inti}}, the Sun.'); return; }
      if (!flag('priestTalked')) {
        flag('priestTalked', true);
        await say('priest', 'So you are the stranger who fixed the quipus and the roads. The Sun has noticed you. Gold is the sweat of the Sun, silver the tears of the Moon. It is not money here. It belongs to the gods and the Sapa Inca.');
        await astro('In 1533, Spanish conquistadors stripped the gold from these walls and melted it down. But that is Unit 4. Today, the gold is still here.');
        await say('priest', 'Herald Titu insists on a final show here, before the temple. He says it brings luck. I say he likes the sound of his own voice.');
      }
      const r = await play('final');
      if (r.exited) { await say('priest', 'Come back when you are ready. The Sun is patient.'); return; }
      flag('finalDone', true); marker('priest', null);
      artifact('Golden sun plaque', 'A small golden image of Inti, like the great sun disk of the Coricancha.');
      await astro('Done! The Inca Empire kept growing until about 1530, then the Spanish arrived, at a moment when the empire was split by civil war and devastated by smallpox. The portal is open at the south end of the road.');
      objective('Walk into the time portal at the south end of the main road.');
      portal();
    },

    async cusi() {
      await say('cusi', 'I am an {{aclla}}, one of the chosen women. We weave cumbi, the finest cloth in the empire, so fine it feels like silk. The Sapa Inca gives it as gifts to loyal lords and soldiers.');
      await astro('In the Andes, cloth was wealth. Giving fine cloth was how the Inca rewarded loyalty, which is why you are being paid in it.');
    },
    async ocelotl() {
      await say('ocelotl', 'Greetings! I am Ocelotl, a pochteca, a long-distance merchant from {{tenochtitlan|Tenochtitlan}}, city of the {{mexica|Mexica}}! I trade in cacao beans, feathers and jade. And I have absolutely no idea how I got here.');
      await astro('That is my fault. In reality, the Mexica and the Inca never met: they were about 4,000 km apart. I bent time a little so you could compare them.');
      await say('ocelotl', 'Our capital is built on a lake! We farm on {{chinampa|chinampas}}, floating gardens of mud and reeds. And every city we conquer sends us {{tribute}}: cotton, cacao, gold, feathers, warriors. Many, many cities.');
      await astro('Key comparison: the Mexica mostly left local rulers in place and took tribute. The Inca ruled more directly, moved whole communities, and demanded labor (mit\'a). Both were powerful, both were resented.');
    },
    async sayri() {
      await say('sayri', 'These {{terraces}} are my family\'s, our {{ayllu}}\'s. Down low we grow maize. Up high, potatoes. Higher still, the llamas graze. Each height has its own crops.');
      await say('sayri', 'And when it freezes at night, we leave potatoes out, stamp the water out by day, and make chuño. Freeze-dried! It keeps for years.');
      await astro('Andean farmers used many different heights and climates, and the state stored the surplus in thousands of {{qollqa|storehouses}}. That surplus fed the army and the roads.');
    },
    async mallku() {
      await say('mallku', 'Pull! Pull! Ugh. This is my {{mita|mit\'a}} turn. Two months building the walls of Sacsayhuamán, then home to my village. The state feeds us, gives us chicha, and we work.');
      await astro('No mortar holds these stones. They are cut to fit so tightly you cannot slide a knife between them, and they have survived centuries of earthquakes.');
    },
    async rumi() {
      await say('rumi', 'I am a soldier, and a mitmaq: the Sapa Inca moved my whole village to a new province, to keep watch over a people who rebelled.');
      await astro('Moving loyal communities into conquered areas, and moving rebellious ones away, was a key Inca tool of control. Conquered peoples also had to learn Quechua, the Inca language.');
    },
    async killa() {
      if (flag('huntDone')) { await say('killa', 'You found them ALL! The llamas are very impressed. Well, one of them is.'); return; }
      if (flag('huntStarted')) { await say('killa', `You have found ${api.inventionsFound()} of 5! Use the radar. More bars means closer!`); return; }
      marker('killa', null);
      await say('killa', 'Hello! I hid five clever Inca inventions around Cusco while the llamas were not looking. Can you find them all?');
      await astro('A treasure hunt above 3,400 meters. My favorite kind. Radar on.');
      flag('huntStarted', true);
      api.startHunt();
    },
  };
}

export const QUIZ1 = {
  title: 'Cusco Round 1 · The Inca',
  subtitle: 'Live from the great plaza, Cusco, c. 1450',
  time: 25,
  friend: { name: 'Amaru' },
  questions: [
    { q: 'How did the Inca keep records of numbers like census counts and tribute?', options: [{ t: 'With quipus, knotted colored strings', ok: true }, { t: 'With paper books written by trained scribes' }, { t: 'With clay tablets stored in temple archives' }, { t: 'They kept no records' }], why: 'The {{inca|Inca}} had no writing system, but {{quipu|quipus}} recorded numbers in base ten.' },
    { q: 'What was the mit\'a system?', options: [{ t: 'A labor obligation: communities took turns working for the state', ok: true }, { t: 'A tax paid in gold coins by every family in the empire' }, { t: 'A religious festival held each June to honor the sun god, Inti' }, { t: 'A type of terrace farming' }], why: 'The {{mita|mit\'a}} built roads, temples and terraces, and supplied soldiers.' },
    { q: 'In which mountain range was the Inca Empire built?', options: [{ t: 'The Andes', ok: true }, { t: 'The Rockies' }, { t: 'The Himalayas' }, { t: 'The Alps' }], why: 'The empire ran along the Andes, from today\'s Ecuador and Colombia to Chile.' },
    { q: 'How did the Inca connect and control their long empire?', options: [{ t: 'A huge road network with way stations and relay runners', ok: true }, { t: 'Fleets of reed boats sailing along the Pacific coast' }, { t: 'Horse-drawn wagons on paved roads between the cities' }, { t: 'A fleet of ships along the Pacific coast' }], why: 'The {{qhapaqnan|Qhapaq Ñan}}, {{tambo|tambos}} and {{chasqui|chasquis}}. The Inca had no horses or wheeled vehicles.' },
    { q: 'Why did Andean farmers build terraces?', options: [{ t: 'To farm steep mountain slopes and stop soil erosion', ok: true }, { t: 'To defend against the Spanish' }, { t: 'To store gold and silver safely away from their enemies' }, { t: 'To defend their villages from attack' }], why: '{{terraces|Terraces}} created flat land and held water and soil in place.' },
    { q: 'The Sapa Inca was believed to be...', options: [{ t: 'A son of Inti, the sun god', ok: true }, { t: 'An elected leader' }, { t: 'A representative of the pope' }, { t: 'A merchant chosen by guilds' }], why: 'Religion gave the emperor legitimacy: he descended from the Sun.' },
    { q: 'Pachacuti (ruled 1438 to 1471) is famous for...', options: [{ t: 'Turning the Inca kingdom into a large empire and rebuilding Cusco', ok: true }, { t: 'Founding Tenochtitlan on an island in a lake' }, { t: 'Inventing the quipu and the first written laws of the Andean peoples' }, { t: 'Defeating the Spanish at the battle of Cajamarca' }], why: '{{pachacuti|Pachacuti}} began the rapid expansion of the empire.' },
    { q: 'How did the Inca economy mainly work?', options: [{ t: 'The state collected labor and goods, stored them, and gave them out, with almost no markets or money', ok: true }, { t: 'Through busy markets using silver coins' }, { t: 'Through trade with Europe' }, { t: 'Through banks and loans' }], why: 'Goods flowed to state {{qollqa|storehouses}} and back out to soldiers, workers and the needy.' },
  ],
};

export const QUIZ_FINAL = {
  title: 'Cusco Grand Final',
  subtitle: 'Live from the Coricancha, Temple of the Sun',
  time: 30,
  friend: { name: 'Ocelotl' },
  questions: [
    { q: 'The Mexica capital, Tenochtitlan, was built...', options: [{ t: 'On an island in Lake Texcoco', ok: true }, { t: 'High in the Andes mountains' }, { t: 'On the banks of the Mississippi' }, { t: 'On the Pacific coast of Peru' }], why: '{{tenochtitlan|Tenochtitlan}} is today\'s Mexico City.' },
    { q: 'The Mexica Empire grew powerful mainly by...', options: [{ t: 'Collecting tribute from the city-states it conquered', ok: true }, { t: 'Trading silver with China by ship across the Pacific Ocean' }, { t: 'Building a road network across the Andes' }, { t: 'Sea trade in the Indian Ocean' }], why: 'Conquered peoples paid {{tribute}} in goods, labor and captives.' },
    { q: 'Chinampas were...', options: [{ t: 'Raised farm plots built in shallow lake water', ok: true }, { t: 'Mexica temples built in the shape of pyramids' }, { t: 'Knotted cords used to record numbers' }, { t: 'Relay runners who carried messages for the ruler' }], why: '{{chinampa|Chinampas}} produced several harvests a year to feed a huge city.' },
    { q: 'Around 1200, the Maya world was best described as...', options: [{ t: 'Many independent city-states that traded and fought with each other', ok: true }, { t: 'A single empire ruled from Cusco' }, { t: 'A single empire ruled from Chichen Itza' }, { t: 'Uninhabited, because every Maya city had been abandoned by 900 CE' }], why: '{{maya|Maya city-states}} never united into one empire.' },
    { q: 'Cahokia was...', options: [{ t: 'A large Mississippian city with huge earthen mounds', ok: true }, { t: 'An Inca state storehouse for maize, potatoes and fine cloth' }, { t: 'The Mexica god of war and of the midday sun' }, { t: 'A Maya pyramid in Guatemala' }], why: '{{cahokia|Cahokia}}, near today\'s St. Louis, may have had 10,000 to 20,000 people at its peak.' },
    { q: 'Which best compares the Inca and Mexica?', options: [{ t: 'The Inca demanded labor (mit\'a) and ruled directly; the Mexica collected tribute and often left local rulers in place', ok: true }, { t: 'Both used coins and markets for all trade' }, { t: 'The Mexica used quipus; the Inca used tribute lists' }, { t: 'Both were ruled by elected councils' }], why: 'Comparison: different methods of control, both based on conquered peoples.' },
    { q: 'Mexica religion included large-scale human sacrifice, often of war captives. This helped...', options: [{ t: 'Show the power of the state and the gods, and frighten rivals into paying tribute', ok: true }, { t: 'Increase trade with Europe' }, { t: 'End warfare in the region, since rivals no longer dared to fight the Mexica at all' }, { t: 'End warfare in the region' }], why: 'Religion and warfare were tightly linked in Mexica state-building.' },
    { q: 'Which was true of BOTH the Inca and Mexica empires?', options: [{ t: 'They were built on farming surpluses and the labor or tribute of conquered peoples', ok: true }, { t: 'They used iron weapons and horses' }, { t: 'They traded directly with each other' }, { t: 'They were both founded before 1000 CE' }], why: 'Both rose in the 1400s on intensive agriculture (terraces, chinampas) and control of subject peoples.' },
    { source: { h: 'Source: Pedro Cieza de León, a Spanish soldier and writer, describing the Inca road (published 1553)', text: '"I believe that since the history of man there has been no account of such grandeur as is to be seen in this road, which passes over deep valleys and lofty mountains."' }, q: 'The source best supports which claim about the Inca?', options: [{ t: 'They organized huge labor projects that impressed even their conquerors', ok: true }, { t: 'They borrowed road-building from Europe' }, { t: 'They had no central government at all, and each village ruled itself alone' }, { t: 'Their roads were built by Spanish engineers' }], why: 'Even a Spanish conqueror admits the road\'s grandeur: the {{mita|mit\'a}} at work.' },
    { source: { h: 'Same source', text: '"...no account of such grandeur as is to be seen in this road..."' }, q: 'Which is a limitation of using this source to understand the Inca?', options: [{ t: 'It was written by a Spaniard after the conquest, not by an Inca, so it shows an outsider\'s view', ok: true }, { t: 'It was written too long after the Mexica Empire ended' }, { t: 'It is a quipu, so it cannot be read' }, { t: 'It was written by Pachacuti himself' }], why: 'Sourcing: point of view. Most written sources about the Inca come from Spanish writers.' },
  ],
};

export function journal(state) {
  const f = state.flags;
  return [
    { done: f.quipuDone, started: true, name: 'Big puzzle: The Quipu Code', hint: 'Amaru, by the stone hall and storehouses.', game: 'quipu' },
    { done: f.quiz1Done, started: f.quipuDone, name: 'Game show: Cusco Round 1', hint: f.quipuDone ? 'Herald Titu, at the ushnu in the great plaza.' : 'Locked.', game: 'quiz1' },
    { done: f.roadsDone, started: f.quiz1Done, name: 'Big puzzle: Roads and Bridges', hint: f.quiz1Done ? 'Captain Wayra, at the tambo on the north-west road.' : 'Locked.', game: 'roads' },
    { done: f.finalDone, started: f.roadsDone, name: 'Game show: Cusco Grand Final', hint: f.roadsDone ? 'The High Priest at the Coricancha.' : 'Locked.', game: 'final' },
  ];
}
export const RESULTS = [['quipu', 'The Quipu Code'], ['quiz1', 'Time Trivia Round 1'], ['roads', 'Roads and Bridges'], ['final', 'Grand Final']];
export const LEARNED = 'The {{inca|Inca}} under {{pachacuti|Pachacuti}} built the largest empire in the Americas along the Andes. With no writing or money, they ruled with {{quipu|quipus}}, the {{mita|mit\'a}} labor system, a huge road network ({{qhapaqnan|Qhapaq Ñan}}) with {{tambo|tambos}} and {{chasqui|chasquis}}, {{terraces}} and {{qollqa|storehouses}}. The {{mexica|Mexica}} ruled from {{tenochtitlan|Tenochtitlan}} by collecting {{tribute}}, fed by {{chinampa|chinampas}}. The {{maya|Maya}} lived in rival city-states, and {{mississippian|Mississippian}} peoples built mound cities like {{cahokia|Cahokia}}.';

export const INVENTIONS = [
  { id: 'chuno', name: 'Chuño', ic: '🥔', pos: [-16.4, -23.6], text: 'Freeze-dried potatoes: frozen at night, trampled and dried by day. Chuño could be stored for years, feeding armies and getting people through bad harvests.' },
  { id: 'bridge', name: 'Rope bridge', ic: '🌉', pos: [-22.2, -6], text: 'Woven from grass ropes, Inca suspension bridges crossed gorges no stone bridge could. Local communities rebuilt them regularly as mit\'a work. One, Q\'eswachaka, is still rebuilt every year.' },
  { id: 'qollqa', name: 'Storehouse system', ic: '🏚️', pos: [24.4, -9], text: 'Thousands of qollqa held maize, chuño, cloth and weapons. Built on breezy hillsides, they kept food cool and dry, and let the state feed soldiers and workers anywhere.' },
  { id: 'masonry', name: 'Earthquake-proof masonry', ic: '🧱', pos: [15.6, -20.8], text: 'Inca stones were shaped to lock together without mortar. In earthquakes the blocks shift slightly and settle back, which is why so many Inca walls still stand.' },
  { id: 'pututu', name: 'Relay messages', ic: '🐚', pos: [-24.2, 13.2], text: 'Chasquis ran relays between posts a few kilometers apart. Messages, and even fresh fish for the emperor, could cross the empire far faster than any single runner.' },
];
export const HUNT_HINT = 'Little Killa, by the llama pen at the south end of the main road.';
export const HUNT_DONE = { artifact: ['Andean toolkit', 'Chuño, a rope bridge, a storehouse, a fitted stone and a chasqui\'s shell. How to run an empire without wheels.'], kid: 'killa', bubble: 'All five! Little Killa and the llamas will want to know. Go and tell her.' };
