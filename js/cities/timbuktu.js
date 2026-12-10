// Level 1 · City 5: Timbuktu, Mali Empire, c. 1330 CE
// AP World History: Modern, Topic 1.5 State Building in Africa
// Structure: opening film → 2 big puzzles (Salt for Gold, Mud Cloth) + 2 game shows, plus the inventions hunt.
import { buildTimbuktu } from './timbuktu-world.js';
import { saltCaravan, mudCloth } from '../puzzles5.js';
import { quizShow } from '../quizshow.js';

export const buildWorld = buildTimbuktu;
export const MUSIC = { intro: 'audio/music/timbuktu-intro.mp3', walk: 'audio/music/timbuktu-walk.mp3' };
export const VOICES = { yusuf: 190, host: 300, aminata: 370, musa: 170, sahili: 230, ahmad: 210, sidi: 260, mwana: 330, tekle: 200, fanta: 460, guard: 160 };
export const LOWER = ['griot', 'caravan', 'hajj', 'bogolanfini', 'mansa'];
export const NEXT = null;
export const START_HINT = 'The <b>!</b> marks your mission. Yusuf the caravan master is at the camel camp in the north-east, next to the stacks of salt.';
export const GAMES = { caravan: p => saltCaravan(p), cloth: p => mudCloth(p), quiz1: () => quizShow(QUIZ1), final: () => quizShow(QUIZ_FINAL) };
export const GAME_NAMES = { caravan: 'Salt for Gold', cloth: 'Mud Cloth', quiz1: 'Time Trivia: Timbuktu Round 1', final: 'Time Trivia: Timbuktu Grand Final' };

export const WARDROBE = [
  { id: 'noble', name: 'Mali noble', note: 'A flowing indigo boubou (grand robe) and gold jewelry, fit for the Mansa\'s court.', boy: { shirt: 0x2e4a9e, pants: 0x1a2a5a, robe: true, belt: 0xe8b400, hat: 'cap', hatColor: 0xf5f0e0 }, girl: { shirt: 0xd4a017, pants: 0x7a2a8a, robe: true, belt: 0xe8b400, hat: 'headwrap', hatColor: 0x7a2a8a } },
  { id: 'scholar', name: 'Sankore scholar', note: 'White robes and a turban or veil. Scholars came to Timbuktu from across the Muslim world.', boy: { shirt: 0xf5f0e0, pants: 0xe0d8c4, robe: true, belt: 0x5a3a1a, hat: 'turban', hatColor: 0xf5f0e0 }, girl: { shirt: 0xf5f0e0, pants: 0xe0d8c4, robe: true, belt: 0x5a3a1a, hat: 'veil', hatColor: 0x2e4a7e } },
  { id: 'caravan', name: 'Caravan rider', note: 'Indigo cloth against sun and sand. Among the Tuareg of the Sahara, it is the men who veil their faces.', boy: { shirt: 0x1a2a5a, pants: 0x1a2a5a, robe: true, belt: 0xa8281c, hat: 'veil', hatColor: 0x1a2a5a }, girl: { shirt: 0x1a2a5a, pants: 0x3a2a1a, robe: true, belt: 0xa8281c, hat: 'headwrap', hatColor: 0xa8281c } },
  { id: 'dyer', name: 'Mud-cloth maker', note: 'Cotton work clothes, stained with river mud and plant dyes.', boy: { shirt: 0x6a4a2a, pants: 0x3a2414, belt: 0xe8d8b0, hat: 'cap', hatColor: 0x6a4a2a }, girl: { shirt: 0x6a4a2a, pants: 0x3a2414, robe: true, belt: 0xe8d8b0, hat: 'headwrap', hatColor: 0xe8d8b0 } },
];

export const LEVEL = {
  id: 'L1-timbuktu',
  title: 'Level 1 · The Global Tapestry',
  place: 'Timbuktu, Mali Empire · c. 1330 CE',
  currency: { name: 'gold dust', label: 'Gold dust', glyph: '✦', note: 'Mithqals of gold dust, weighed on a scale', rate: 2 },
  start: { x: 0, z: 19 },
  artifactsTotal: 5,
  cityName: 'Timbuktu',
};

export const GLOSSARY = {
  'mali': { term: 'Mali Empire', def: 'A West African empire (c. 1235 to 1600s) that grew rich from gold and the trans-Saharan trade. Its rulers were called mansa.', vi: 'Đế quốc Mali' },
  'mansa': { term: 'Mansa', def: 'The title of the emperor of Mali, meaning "king of kings".', vi: 'Mansa (hoàng đế Mali)' },
  'mansamusa': { term: 'Mansa Musa', def: 'Ruler of Mali (c. 1312 to 1337), famous for his huge wealth and his pilgrimage to Mecca in 1324.', vi: 'Mansa Musa' },
  'sundiata': { term: 'Sundiata Keita', def: 'The founder of the Mali Empire in the 1230s, remembered in the Epic of Sundiata told by griots.', vi: 'Sundiata Keita' },
  'transsaharan': { term: 'Trans-Saharan trade', def: 'Trade across the Sahara Desert by camel caravan, linking West Africa with North Africa and the Mediterranean. Gold went north; salt, cloth and horses came south.', vi: 'thương mại xuyên Sahara' },
  'caravan': { term: 'Caravan', def: 'A group of merchants traveling together with camels or other animals, for safety.', vi: 'đoàn lữ hành' },
  'hajj': { term: 'Hajj', def: 'The pilgrimage to Mecca that every Muslim who is able should make once in their life.', vi: 'cuộc hành hương Hajj' },
  'griot': { term: 'Griot (jeli)', def: 'A West African storyteller, musician and oral historian who keeps the history and family lines of a people by memory.', vi: 'griot (người kể sử truyền miệng)' },
  'sankore': { term: 'Sankore', def: 'A mosque and center of Islamic learning in Timbuktu, where scholars taught and copied books.', vi: 'Sankore' },
  'djinguereber': { term: 'Djinguereber Mosque', def: 'The great mud-brick mosque of Timbuktu, built around 1327 for Mansa Musa by the architect al-Sahili.', vi: 'Thánh đường Djinguereber' },
  'bogolanfini': { term: 'Bogolanfini (mud cloth)', def: 'Malian cotton cloth painted with fermented mud to make dark patterns.', vi: 'vải bùn bogolanfini' },
  'cowrie': { term: 'Cowrie shells', def: 'Small sea shells from the Indian Ocean (especially the Maldives), used as money in West Africa.', vi: 'vỏ ốc tiền' },
  'greatzimbabwe': { term: 'Great Zimbabwe', def: 'A stone city in southern Africa (c. 1100 to 1450), capital of a Shona kingdom that grew rich from gold and cattle.', vi: 'Đại Zimbabwe' },
  'swahili': { term: 'Swahili city-states', def: 'Trading cities on the East African coast, like Kilwa and Mombasa, linked to Indian Ocean trade. Swahili culture mixed Bantu African and Arab influences.', vi: 'các thành bang Swahili' },
  'kilwa': { term: 'Kilwa', def: 'A rich Swahili port city in today\'s Tanzania that controlled the gold trade from Great Zimbabwe.', vi: 'Kilwa' },
  'ethiopia': { term: 'Ethiopia (Abyssinia)', def: 'A Christian kingdom in East Africa. Its Solomonic rulers (from 1270) claimed descent from King Solomon and the Queen of Sheba.', vi: 'Ethiopia (Abyssinia)' },
  'lalibela': { term: 'Lalibela', def: 'A site in Ethiopia with churches carved down into solid rock around 1200, under King Lalibela.', vi: 'Lalibela' },
  'hausa': { term: 'Hausa kingdoms', def: 'City-states in today\'s northern Nigeria, such as Kano, that grew through trade and crafts.', vi: 'các vương quốc Hausa' },
  'bantu': { term: 'Bantu', def: 'A large family of African languages and peoples, spread across central, eastern and southern Africa.', vi: 'Bantu' },
};

export const CAST = {
  yusuf: { name: 'Yusuf', title: 'Caravan master from the north', look: { shirt: 0x1a2a5a, pants: 0x1a2a5a, robe: true, hat: 'veil', hatColor: 0x1a2a5a, face: 'stern', belt: 0xa8281c }, pos: [12, -17.4], face: 0, marker: '!' },
  host: { name: 'Griot Sidiki', title: 'Royal griot and game show host', look: { shirt: 0xa8281c, pants: 0xf1c40f, robe: true, hat: 'cap', hatColor: 0xf1c40f, face: 'grin', belt: 0xf1c40f }, pos: [-4.5, 9.6], face: 0, marker: null },
  aminata: { name: 'Aminata', title: 'Mud-cloth painter', look: { shirt: 0x6a4a2a, pants: 0x3a2414, robe: true, hat: 'headwrap', hatColor: 0xe8d8b0, face: 'smile', belt: 0xe8d8b0 }, pos: [-16, 15.5], face: 0, marker: null },
  musa: { name: 'Mansa Musa', title: 'Emperor of Mali, king of kings', look: { shirt: 0xe8b400, pants: 0x7a2a8a, robe: true, hat: 'crown', hatColor: 0xe8b400, face: 'beard', belt: 0xa8281c }, pos: [14.1, -6], face: -Math.PI / 2, marker: null },
  sahili: { name: 'Al-Sahili', title: 'Architect and poet from al-Andalus', look: { shirt: 0x16a085, pants: 0x0e6251, robe: true, hat: 'turban', hatColor: 0xf5f0e0, face: 'beard', belt: 0xc8973a }, pos: [-16.5, -4.8], face: 0, marker: null },
  ahmad: { name: 'Scholar Ahmad', title: 'Teacher at Sankore', look: { shirt: 0xf5f0e0, pants: 0xe0d8c4, robe: true, hat: 'turban', hatColor: 0xf5f0e0, face: 'smile', belt: 0x5a3a1a }, pos: [-5.5, -15.2], face: 0, marker: null },
  sidi: { name: 'Sidi', title: 'Wangara gold trader', look: { shirt: 0xd4a017, pants: 0x5a3a1a, robe: true, hat: 'cap', hatColor: 0xa8281c, face: 'grin', belt: 0x1b1b1b }, pos: [2.6, 2.6], face: -Math.PI / 2, marker: null },
  mwana: { name: 'Mwana', title: 'Swahili merchant from Kilwa', look: { shirt: 0xf5f0e0, pants: 0x2e86c1, robe: true, hat: 'cap', hatColor: 0xa8281c, face: 'smile', belt: 0x2e86c1 }, pos: [7.4, -4.4], face: 0, marker: null },
  tekle: { name: 'Abba Tekle', title: 'Pilgrim monk from Ethiopia (time-lost)', look: { shirt: 0xe8d8b0, pants: 0x5a3a1a, robe: true, hat: 'hood', hatColor: 0x3a2a1a, face: 'beard', belt: 0x3a2a1a }, pos: [-1.8, -9.8], face: 0, marker: null },
  fanta: { name: 'Little Fanta', title: 'Curious kid', look: { shirt: 0xe67e22, pants: 0x2e4a7e, hat: 'headwrap', hatColor: 0x27ae60, face: 'grin' }, pos: [1.8, 14.6], face: 0, marker: '?' },
  guard: { name: 'Royal guard', title: 'Spear-bearer of the Mansa', look: { shirt: 0xa8281c, pants: 0x1b1b1b, hat: 'cap', hatColor: 0xe8b400, face: 'stern', belt: 0xe8b400 }, pos: [14.1, -9.6], face: -Math.PI / 2, marker: null },
};

export const OBJECTIVE_START = 'Find Yusuf the caravan master at the camel camp (north-east), by the salt slabs.';

export const CINEMATIC = [
  { type: 'image', audio: 'audio/l1e/cine1.mp3', dur: 12.4, text: 'Timbuktu, around 1330 CE. On the edge of the Sahara, beside the Niger River, a trading town is becoming a city of gold, salt and books.',
    imgs: [{ file: 'Djinguereber_Mosque,_Timbuktu,_Mali.jpg', kb: 'zoomIn', credit: 'The Djinguereber Mosque, Timbuktu. Photo: Ondřej Havelka, CC BY-SA 4.0.' }] },
  { type: 'image', audio: 'audio/l1e/cine2.mp3', dur: 11.6, text: 'It belongs to the Mali Empire, founded by Sundiata Keita in the 1230s. Mali grew rich by controlling the gold and salt trade across the Sahara.',
    imgs: [{ file: 'WestAfrica1350-en.svg', kb: 'zoomIn', contain: true, bg: '#e9e1cf', credit: 'Map: West Africa around 1350, with the Mali Empire. Gabagool and others, CC BY-SA 4.0.' }] },
  { type: 'image', audio: 'audio/l1e/cine3.mp3', dur: 12.6, text: 'In 1324, Mali\'s ruler, Mansa Musa, made the pilgrimage to Mecca. He gave away so much gold in Cairo that its value there fell for years.',
    imgs: [{ file: 'Catalan_Atlas_BNF_Sheet_6_Mansa_Musa_(cropped).jpg', kb: 'zoomIn', contain: true, bg: '#e9dfc4', credit: 'Mansa Musa holding a gold nugget, Catalan Atlas, 1375. Public domain.' }] },
  { type: 'image', audio: 'audio/l1e/cine4.mp3', dur: 10.3, text: 'Back home, he built mosques and invited scholars, and Timbuktu became a center of Islamic learning, with libraries of handwritten books.',
    imgs: [
      { file: 'Sankore_Madrasah.jpg', kb: 'zoomIn', credit: 'The Sankore Mosque, Timbuktu. Photo: Ondřej Havelka, CC BY-SA 4.0.' },
      { file: 'Timbuktu-manuscripts-astronomy-tables.jpg', kb: 'panRight', credit: 'Astronomy tables in a Timbuktu manuscript. Public domain.' },
    ] },
  { type: 'image', audio: 'audio/l1e/cine5.mp3', dur: 11.5, text: 'Across Africa, other states also grew rich from trade: the stone city of Great Zimbabwe, the Swahili ports of the east coast, and Christian Ethiopia.',
    imgs: [{ file: 'Wall_of_the_great_enclosure,_Great_Zimbabwe.JPG', kb: 'panRight', credit: 'The Great Enclosure, Great Zimbabwe. Photo: Jens Klinzing, CC BY 3.0.' }] },
  { type: 'game', audio: 'audio/l1e/cine6.mp3', dur: 3.9, text: 'Now walk up from the river. Welcome to Timbuktu.',
    from: [0, 26, 40], to: [0, 9, 30], look: [0, 1, 19], lookTo: [0, 1, 19] },
];

export const INTRO = [
  { title: 'Welcome to Timbuktu', body: 'Same controls as before. <b>!</b> means a mission, <b>?</b> means something optional. Tap <span class="term" data-k="mali">underlined words</span> for definitions and the Vietnamese.<br><br>Here you earn <b>gold dust</b>, weighed on a merchant\'s scale.', astro: 'Gold! Finally, a currency worthy of me. We are in the richest empire in the world, run by possibly the richest man in history. Two puzzles, two rounds of my show. Mind the camels: they spit.' },
];

export function quests(api) {
  const { say, astro, flag, artifact, objective, marker, portal, play } = api;
  return {
    async yusuf() {
      if (flag('caravanDone')) { await say('yusuf', 'The salt is sold and the gold is paid. Go and hear the griot in the market, traveller. Nobody tells a story like Sidiki.'); return; }
      if (api.progressOf('caravan')) await say('yusuf', 'Back again? Good. The camels are rested. Let us cross.');
      else {
        await say('yusuf', 'Salaam, stranger. I lead caravans across the great desert, from the salt mines of the north to Timbuktu. Salt for gold, gold for salt. That is the whole world in one sentence.');
        await astro('This is the {{transsaharan|trans-Saharan trade}}. West Africa had gold but little salt. The Sahara had salt mines but no gold. Camel {{caravan|caravans}} connected them.');
        await say('yusuf', 'But my guide has fallen sick. I need someone with a head for numbers to plan our routes. Every day costs water, and water is life. Choose badly, and the desert keeps you.');
        await astro('Tap the squares next to the caravan to move. Dunes cost double. Oases refill your water. Three crossings. You can leave and come back.');
      }
      const r = await play('caravan');
      if (r.exited) { await say('yusuf', 'Rest in the shade. The desert has waited a thousand years; it can wait for you.'); return; }
      flag('caravanDone', true); marker('yusuf', null);
      artifact('Salt slab', 'A slab of rock salt from the Sahara mines. In West Africa it could trade for its weight in gold, or so the stories say.');
      await say('yusuf', 'You read the desert like a scholar reads a book. Now, go to the market. Griot Sidiki is putting on a show under the great baobab.');
      objective('Go to the market and find Griot Sidiki at the stage by the great baobab tree.');
      marker('host', '!');
    },

    async host() {
      if (flag('caravanDone') && !flag('quiz1Done')) {
        await say('host', 'People of Timbuktu! I am Sidiki, griot of the Keita kings. My father\'s father\'s father sang for Sundiata himself! And tonight, I sing for Astro\'s Time Trivia!');
        await astro('A {{griot}} is a living library: historian, musician and advisor. Much of what we know about {{sundiata|Sundiata}} comes from the epic griots have passed down for centuries.');
        const r = await play('quiz1');
        if (r.exited) { await say('host', 'Leaving before the song is finished? A griot never forgets... anything.'); return; }
        flag('quiz1Done', true); marker('host', null);
        artifact('Griot\'s balafon key', 'A wooden key from a balafon, the West African xylophone played by griots.');
        await say('host', 'Magnificent! Now, a task for you. The Mansa\'s feast is tonight and Aminata the cloth painter needs help finishing the designs. You will find her by the drying lines in the south-west.');
        objective('Find Aminata at the mud-cloth drying lines (south-west).');
        marker('aminata', '!');
        return;
      }
      await say('host', 'Listen, and I will tell you of Sundiata, the lion king, who could not walk as a child, then rose up and founded Mali! Or come back later for the show.');
    },

    async aminata() {
      if (flag('clothDone')) { await say('aminata', 'The cloths are ready for the feast. Now go: the Mansa himself has asked to meet the stranger who crossed the desert. He is at his pavilion in the east.'); return; }
      if (!flag('quiz1Done')) { await say('aminata', 'Mud from the river, leaves from the n\'gallama tree, cotton from the fields. Every pattern tells a story.'); return; }
      if (api.progressOf('cloth')) await say('aminata', 'Back to painting? Wonderful. The cloths are waiting.');
      else {
        await say('aminata', 'Ah, the one who crossed the desert! I need quick hands. These cloths are for the Mansa\'s feast tonight, and I have three patterns still to paint.');
        await say('aminata', 'I wrote the patterns down the way my grandmother taught me: numbers for each row and each column. Read them right, and the pattern appears.');
        await astro('This is a nonogram, a picture logic puzzle. The numbers tell you the runs of painted squares in each line, in order. Three cloths. You can leave and come back.');
      }
      const r = await play('cloth');
      if (r.exited) { await say('aminata', 'Go if you must. The mud will not dry any faster.'); return; }
      flag('clothDone', true); marker('aminata', null);
      artifact('Bogolan cloth', 'A strip of mud cloth painted with a diamond pattern, made for the Mansa\'s feast.');
      await say('aminata', 'Beautiful! Now hurry: the {{mansamusa|Mansa}} himself wants to meet the stranger who crossed the desert and painted his cloth. His pavilion is to the east.');
      objective('Go to Mansa Musa\'s pavilion in the east.');
      marker('musa', '!');
    },

    async musa() {
      if (flag('finalDone')) { await say('musa', 'Go in peace, traveller. Tell the future that Mali was great.'); return; }
      if (!flag('clothDone')) { await say('guard', 'Halt! The Mansa does not speak directly to strangers. You speak to me, I speak to the griot, the griot speaks to the Mansa. That is the custom.'); return; }
      if (!flag('musaTalked')) {
        flag('musaTalked', true);
        await say('musa', 'So you are the traveller. Welcome. I am Musa, Mansa of Mali. A few years ago, in 1324, I went on {{hajj}} to Mecca with thousands of people and many camels loaded with gold.');
        await astro('Witnesses said his caravan was enormous. In Cairo he gave away and spent so much gold that its value there fell for years. One of the most famous journeys in history.');
        await say('musa', 'I brought back scholars and builders, like al-Sahili, who designed our great mosque. Now Timbuktu is known from Cairo to Granada. Even Europeans are drawing me on their maps.');
        await astro('True: a famous Spanish map from 1375, the Catalan Atlas, shows him on his throne holding a gold nugget. When rulers become map decorations, they are very famous.');
        await say('musa', 'My griot tells me you play a game of questions. Very well. Let us see how much you have learned. Sidiki! Begin!');
      }
      const r = await play('final');
      if (r.exited) { await say('musa', 'A wise person knows when to pause. Return when you are ready.'); return; }
      flag('finalDone', true); marker('musa', null);
      artifact('Mansa\'s gold nugget', 'A gold nugget from the Mansa\'s own hand, like the one he holds on the Catalan Atlas.');
      await astro('Mali stayed powerful until the 1400s, when the Songhai Empire rose and took Timbuktu. The city\'s scholars and manuscripts survived, and many are still kept by Timbuktu families today. The portal is open by the river.');
      objective('Walk into the time portal at the river landing (south end of the main road).');
      portal();
    },

    async sahili() {
      await say('sahili', 'I am Abu Ishaq al-Sahili, poet and architect from Granada in al-Andalus. I met the Mansa in Mecca, and he brought me here to build his great mosque.');
      await say('sahili', 'Mud brick and wood: cool inside, beautiful outside. Every year, the whole town comes together to replaster the walls before the rains. The wooden beams sticking out are the ladders.');
      await astro('Scholars debate how much al-Sahili actually designed, but the Djinguereber Mosque still stands, and the town still replasters it together, a tradition that is centuries old.');
    },
    async ahmad() {
      await say('ahmad', 'Welcome to {{sankore|Sankore}}. Here we study the Quran, law, grammar, astronomy, medicine and mathematics. Students come from all over West Africa and beyond.');
      await say('ahmad', 'And books! Merchants make more profit selling books in Timbuktu than almost anything else. We copy them by hand, and families keep them for generations.');
      await astro('Tens of thousands of Timbuktu manuscripts survive. In 2012, when armed groups occupied the city, librarians smuggled many of them to safety in rice sacks and metal trunks.');
    },
    async sidi() {
      await say('sidi', 'Gold! I am a Wangara trader. Our gold comes from mines far to the south, in the forest lands. Where exactly? That is a secret worth more than the gold.');
      await say('sidi', 'They say that long ago, traders would leave salt on a riverbank and walk away. The miners would leave gold beside it. Nobody ever saw anybody. The "silent trade"!');
      await astro('Writers in North Africa told stories of this silent trade. Historians are not sure how true they are, but West African merchants really did keep the gold fields secret.');
    },
    async mwana() {
      await say('mwana', 'Jambo! I am Mwana, from Kilwa on the far east coast. I met your Mansa\'s caravan in Cairo and thought, "where gold goes, I go."');
      await say('mwana', 'In Kilwa we trade gold from {{greatzimbabwe|Great Zimbabwe}} to ships from Arabia, Persia and India, sailing on the monsoon winds. We speak Swahili: an African Bantu language, with many Arabic words.');
      await astro('The {{swahili|Swahili city-states}} were Muslim, wealthy and connected to the whole Indian Ocean. Chinese porcelain has been dug up in Kilwa\'s ruins. Remember: Islam spread here too, through trade.');
    },
    async tekle() {
      await say('tekle', 'Peace be with you. I am a monk from {{ethiopia|Ethiopia}}, a Christian kingdom in the mountains of the east. I was on my way to Jerusalem, and somehow I am... here.');
      await astro('My fault again. Bending time is a hobby. In reality, Ethiopian pilgrims did travel to Jerusalem through Cairo, where they might have heard of Mansa Musa.');
      await say('tekle', 'Our kings say they descend from King Solomon and the Queen of Sheba. And at {{lalibela|Lalibela}}, our churches are carved down into the solid rock. Eleven of them!');
      await astro('Ethiopia stayed Christian while surrounded by Muslim states, and traded with them. Its churches at Lalibela were carved around 1200.');
    },
    async guard() {
      await say('guard', 'The Mansa\'s army has thousands of soldiers, archers and horsemen. Mali is so safe that a merchant can travel with gold and fear no thieves.');
      await astro('A Moroccan traveller, Ibn Battuta, visited Mali in 1352 and said something very similar about how safe its roads were.');
    },
    async fanta() {
      if (flag('huntDone')) { await say('fanta', 'You found them ALL! I am going to be a scholar at Sankore. Or a camel. I have not decided.'); return; }
      if (flag('huntStarted')) { await say('fanta', `You have found ${api.inventionsFound()} of 5! Use the radar. More bars means closer!`); return; }
      marker('fanta', null);
      await say('fanta', 'Hello, stranger! I hid five treasures of Timbuktu around the city. My brother found two. Can you find all five?');
      await astro('A treasure hunt in the richest city in Africa. I will try to stay calm. Radar on.');
      flag('huntStarted', true);
      api.startHunt();
    },
  };
}

export const QUIZ1 = {
  title: 'Timbuktu Round 1 · The Mali Empire',
  subtitle: 'Live from the great baobab, Timbuktu, c. 1330',
  time: 25,
  friend: { name: 'Yusuf' },
  questions: [
    { q: 'How did the Mali Empire become so rich?', options: [{ t: 'By controlling the trans-Saharan trade in gold and salt', ok: true }, { t: 'By selling spices to Spain by sea' }, { t: 'By mining silver and selling it to merchants from China' }, { t: 'By conquering Egypt and taxing the farmers of the Nile' }], why: 'Mali taxed the gold and salt that passed through its lands on the {{transsaharan|trans-Saharan}} routes.' },
    { q: 'What did West Africa mainly send north across the Sahara?', options: [{ t: 'Gold (and also ivory and enslaved people)', ok: true }, { t: 'Salt, mined in great slabs in the desert' }, { t: 'Horses, bred for the cavalry of Morocco' }, { t: 'Silk and porcelain, carried from China' }], why: 'Gold went north; salt, cloth, horses and books came south.' },
    { q: 'What happened when Mansa Musa traveled to Mecca in 1324?', options: [{ t: 'He spent and gave away so much gold that its value fell in Cairo', ok: true }, { t: 'He was captured by the Mongols' }, { t: 'He converted to Christianity after meeting the patriarch of Egypt' }, { t: 'He lost all his money in the desert' }], why: 'His {{hajj}} made Mali famous across the Muslim world and Europe.' },
    { q: 'Who founded the Mali Empire in the 1230s?', options: [{ t: 'Sundiata Keita', ok: true }, { t: 'Askia Muhammad' }, { t: 'Ibn Battuta' }, { t: 'Sonni Ali of Songhai' }], why: '{{sundiata|Sundiata}}\'s story is told in the Epic of Sundiata.' },
    { q: 'Timbuktu became famous as...', options: [{ t: 'A center of Islamic learning, with schools and many manuscripts', ok: true }, { t: 'The capital of the Inca' }, { t: 'A Christian pilgrimage site' }, { t: 'A Mongol trading post at the far western end of the Silk Roads to China' }], why: '{{sankore|Sankore}} and other mosques taught scholars from across the region.' },
    { q: 'What is a griot?', options: [{ t: 'A storyteller, musician and oral historian', ok: true }, { t: 'A camel driver who guided caravans north' }, { t: 'A scholar of Islamic law at Sankore' }, { t: 'A gold miner from the Bambuk fields' }], why: '{{griot|Griots}} kept history alive through memory and song.' },
    { q: 'How did Islam mainly spread into West Africa?', options: [{ t: 'Through Muslim merchants on the trade routes; rulers often converted first', ok: true }, { t: 'Through a single military invasion from Arabia' }, { t: 'Through European missionaries' }, { t: 'Through the Mongols, who conquered North Africa and the Sahara in the 1200s' }], why: 'Trade carried Islam. Many ordinary people blended it with local traditions.' },
    { q: 'Which animal made large-scale trade across the Sahara possible?', options: [{ t: 'The camel', ok: true }, { t: 'The horse' }, { t: 'The llama' }, { t: 'The elephant' }], why: 'Camels can travel long distances with little water.' },
  ],
};

export const QUIZ_FINAL = {
  title: 'Timbuktu Grand Final',
  subtitle: 'Live from the pavilion of Mansa Musa',
  time: 30,
  friend: { name: 'Scholar Ahmad' },
  questions: [
    { q: 'Great Zimbabwe was...', options: [{ t: 'A stone city in southern Africa that grew rich from gold, cattle and trade with the coast', ok: true }, { t: 'A mosque built of mud brick in Timbuktu' }, { t: 'A Swahili port city on the coast of East Africa' }, { t: 'A Christian church in Ethiopia' }], why: '{{greatzimbabwe|Great Zimbabwe}}\'s walls were built without mortar.' },
    { q: 'The Swahili city-states like Kilwa were mainly connected to...', options: [{ t: 'Indian Ocean trade with Arabia, Persia, India and China', ok: true }, { t: 'The trans-Saharan caravan trade in gold, salt and copper bars' }, { t: 'Trade with the Americas' }, { t: 'The Silk Roads over land only' }], why: 'Monsoon winds carried ships between East Africa and Asia.' },
    { q: 'The Swahili language combines...', options: [{ t: 'A Bantu African language with many Arabic words', ok: true }, { t: 'Latin and Greek, brought by Roman and Byzantine merchants' }, { t: 'Chinese and Malay, brought by sailors of the treasure fleets' }, { t: 'Arabic with many Persian and Turkish words' }], why: 'A result of cultural mixing through trade: {{bantu|Bantu}} plus Arabic.' },
    { q: 'Ethiopia in this period was...', options: [{ t: 'A Christian kingdom whose rulers claimed descent from King Solomon', ok: true }, { t: 'Part of the Mali Empire' }, { t: 'A Hindu kingdom that traded cotton with India across the Arabian Sea' }, { t: 'A Muslim sultanate allied with the Mamluks' }], why: 'The Solomonic dynasty (from 1270) linked itself to Solomon and the Queen of Sheba.' },
    { q: 'The rock-cut churches of Lalibela show...', options: [{ t: 'The strength of Christianity in Ethiopia', ok: true }, { t: 'The power of the Mamluk sultans in Egypt and Nubia' }, { t: 'The spread of Buddhism to Africa' }, { t: 'The influence of Portuguese missionaries' }], why: '{{lalibela|Lalibela}}\'s churches were carved from solid rock around 1200.' },
    { q: 'The Hausa kingdoms of West Africa were...', options: [{ t: 'Independent city-states that grew through trade and crafts', ok: true }, { t: 'A single empire ruled from Timbuktu' }, { t: 'Swahili ports on the Indian Ocean' }, { t: 'Christian monasteries in the highlands of Ethiopia and Nubia' }], why: '{{hausa|Hausa}} cities like Kano became trade and craft centers.' },
    { q: 'What did Mali and the Swahili city-states have in common?', options: [{ t: 'Both grew rich from trade, and Islam spread there through merchants', ok: true }, { t: 'Both were Christian kingdoms that fought to resist the spread of Islam' }, { t: 'Both were conquered by the Mongols' }, { t: 'Both used quipus for records' }], why: 'Comparison: land trade (Mali) and sea trade (Swahili), both linked to Islam.' },
    { q: 'Cowrie shells used as money in West Africa came mainly from...', options: [{ t: 'The Indian Ocean, especially the Maldives', ok: true }, { t: 'The Niger River, near the city of Timbuktu' }, { t: 'The Atlantic coast of Europe' }, { t: 'Lake Chad and the rivers that flow into it' }], why: 'A sign of how connected Afro-Eurasian trade networks were.' },
    { source: { h: 'Source: Ibn Battuta, a Moroccan traveler, describing Mali in 1352 (paraphrased)', text: '"The people of Mali hate injustice more than any other people. Their sultan shows no mercy to anyone guilty of it. There is complete safety in their country: neither traveler nor resident has anything to fear from thieves."' }, q: 'The source suggests the Mali state was...', options: [{ t: 'Strong and well-organized, keeping trade routes safe', ok: true }, { t: 'Weak and lawless, with bandits attacking every caravan' }, { t: 'Controlled by European merchants' }, { t: 'Weak, and unable to protect travelers' }], why: 'Safe roads were good for trade, and trade made Mali rich.' },
    { source: { h: 'Same source', text: '"...neither traveler nor resident has anything to fear from thieves."' }, q: 'Why might Ibn Battuta\'s account be useful to historians?', options: [{ t: 'He was an eyewitness who visited Mali and compared it with many other places he had traveled', ok: true }, { t: 'He was the ruler of Mali' }, { t: 'He wrote it 500 years later' }, { t: 'He had never left Morocco' }], why: 'Sourcing: Ibn Battuta traveled across Afro-Eurasia, so he could compare societies. But he also had his own opinions and complaints!' },
  ],
};

export function journal(state) {
  const f = state.flags;
  return [
    { done: f.caravanDone, started: true, name: 'Big puzzle: Salt for Gold', hint: 'Yusuf, at the camel camp (north-east).', game: 'caravan' },
    { done: f.quiz1Done, started: f.caravanDone, name: 'Game show: Timbuktu Round 1', hint: f.caravanDone ? 'Griot Sidiki, by the great baobab.' : 'Locked.', game: 'quiz1' },
    { done: f.clothDone, started: f.quiz1Done, name: 'Big puzzle: Mud Cloth', hint: f.quiz1Done ? 'Aminata, at the drying lines (south-west).' : 'Locked.', game: 'cloth' },
    { done: f.finalDone, started: f.clothDone, name: 'Game show: Timbuktu Grand Final', hint: f.clothDone ? 'Mansa Musa, at his pavilion (east).' : 'Locked.', game: 'final' },
  ];
}
export const RESULTS = [['caravan', 'Salt for Gold'], ['quiz1', 'Time Trivia Round 1'], ['cloth', 'Mud Cloth'], ['final', 'Grand Final']];
export const LEARNED = 'The {{mali|Mali Empire}}, founded by {{sundiata|Sundiata}}, grew rich from the {{transsaharan|trans-Saharan trade}} in gold and salt. {{mansamusa|Mansa Musa}}\'s {{hajj}} in 1324 made Mali famous, and Timbuktu became a center of Islamic learning at {{sankore|Sankore}}. Islam spread through merchants. {{griot|Griots}} kept history alive. Elsewhere, {{greatzimbabwe|Great Zimbabwe}} and the {{swahili|Swahili city-states}} grew rich from gold and Indian Ocean trade, the {{hausa|Hausa kingdoms}} grew as city-states, and Christian {{ethiopia|Ethiopia}} carved churches at {{lalibela|Lalibela}}.';

export const INVENTIONS = [
  { id: 'manuscripts', name: 'Timbuktu manuscripts', ic: '📜', pos: [-1.6, -26], text: 'Handwritten books on law, astronomy, medicine and poetry, copied and traded in Timbuktu. Families still guard thousands of them today.' },
  { id: 'mudbrick', name: 'Mud-brick architecture', ic: '🧱', pos: [-22.6, -8], text: 'Sun-dried mud bricks keep buildings cool in the heat. The wooden beams (torons) act as permanent scaffolding for the yearly replastering festival.' },
  { id: 'cowries', name: 'Cowrie shell money', ic: '🐚', pos: [24.5, 12], text: 'Tiny shells from the Maldives, thousands of kilometers away across the Indian Ocean, were used as small change in Mali\'s markets.' },
  { id: 'scale', name: 'Gold scale and weights', ic: '⚖️', pos: [-24.5, -13.5], text: 'Gold dust was weighed, not counted. Merchants carried small balances and weights, and the mithqal was a standard unit across the trans-Saharan trade.' },
  { id: 'balafon', name: 'The balafon', ic: '🎵', pos: [19, 21], text: 'A wooden xylophone with gourd resonators. Griots tell that the Sosso Bala, a balafon kept in Guinea, dates back to Sundiata\'s time.' },
];
export const HUNT_HINT = 'Little Fanta, near the south end of the main road.';
export const HUNT_DONE = { artifact: ['Treasures of Timbuktu', 'Manuscripts, mud brick, cowries, a gold scale and a balafon. A city built on trade and learning.'], kid: 'fanta', bubble: 'All five! Little Fanta will want to hear about this. Go and tell her.' };
