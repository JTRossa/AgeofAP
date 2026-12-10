// Level 1 · City 3: Angkor, Khmer Empire, c. 1200 CE
// AP World History: Modern, Topic 1.3 Developments in South and Southeast Asia
// Structure: opening film → 2 big puzzles (Equinox Sunrise, Churning the Ocean of Milk) + 2 game shows, plus the inventions hunt.
import { buildAngkor } from './angkor-world.js';
import { equinoxMirrors, churnOcean } from '../puzzles3.js';
import { quizShow } from '../quizshow.js';

export const buildWorld = buildAngkor;
export const MUSIC = { intro: 'audio/music/angkor-intro.mp3', walk: 'audio/music/angkor-walk.mp3' };
export const VOICES = { priest: 210, host: 320, vong: 180, monk: 230, sreyleak: 380, fang: 250, kannan: 220, wira: 270, chea: 200, bopha: 360, dara: 240, mealea: 450, guard: 170 };
export const LOWER = ['baray', 'syncretism', 'monsoon', 'amrita', 'naga', 'bodhisattva'];
export const NEXT = null;
export const START_HINT = 'The <b>!</b> marks your mission. A Brahmin priest is waiting at the west gate of <b>Angkor Wat</b>, across the moat to the east.';
export const GAMES = { mirrors: p => equinoxMirrors(p), churn: p => churnOcean(p), quiz1: () => quizShow(QUIZ1), final: () => quizShow(QUIZ_FINAL) };
export const GAME_NAMES = { mirrors: 'Equinox Sunrise', churn: 'Churning the Ocean of Milk', quiz1: 'Time Trivia: Angkor Round 1', final: 'Time Trivia: Angkor Grand Final' };

export const WARDROBE = [
  { id: 'court', name: 'Court attendant', note: 'A silk sampot (wrapped cloth) and a gold crown, like the figures carved on the temple walls.', boy: { shirt: 'skin', pants: 0xa8281c, belt: 0xd4a017, hat: 'crown', hatColor: 0xd4a017 }, girl: { shirt: 0xd4a017, pants: 0xa8281c, robe: true, belt: 0xd4a017, hat: 'crown', hatColor: 0xd4a017 } },
  { id: 'trader', name: 'Market trader', note: 'A cotton sampot and a krama scarf. Here, women run the markets.', boy: { shirt: 'skin', pants: 0x2c3e50, belt: 0xa8281c, hat: 'headwrap', hatColor: 0xc0392b }, girl: { shirt: 0x8e44ad, pants: 0x3a2a5a, robe: true, belt: 0xf1c40f, hat: 'none', hair: 'bun' } },
  { id: 'farmer', name: 'Rice farmer', note: 'Light clothes and a straw hat for the paddies by the baray.', boy: { shirt: 'skin', pants: 0x5a4a3a, belt: 0x3a2a1a, hat: 'conical', hatColor: 0xc9a35a }, girl: { shirt: 0x6a7a5a, pants: 0x4a3a2a, robe: true, belt: 0x3a2a1a, hat: 'conical', hatColor: 0xc9a35a } },
  { id: 'novice', name: 'Buddhist novice', note: 'A shaved head and simple robes: saffron for monks, white for nuns.', boy: { shirt: 0xe67e22, pants: 0xe67e22, robe: true, hat: 'none', hair: 'bald' }, girl: { shirt: 0xf5f0e0, pants: 0xf5f0e0, robe: true, hat: 'none', hair: 'bald' } },
];

export const LEVEL = {
  id: 'L1-angkor',
  title: 'Level 1 · The Global Tapestry',
  place: 'Angkor, Khmer Empire · c. 1200 CE',
  currency: { name: 'rice', label: 'Rice', glyph: '🌾', note: 'Measures of rice. The Khmer minted no coins.', rate: 0.5 },
  start: { x: 0, z: 20 },
  artifactsTotal: 5,
  cityName: 'Angkor',
};

export const GLOSSARY = {
  'khmer': { term: 'Khmer Empire', def: 'A powerful kingdom based in Cambodia, c. 802 to 1431. At its height it ruled much of mainland Southeast Asia from its capital, Angkor.', vi: 'Đế quốc Khmer' },
  'angkor': { term: 'Angkor', def: 'The capital of the Khmer Empire, one of the largest cities in the world around 1200, full of stone temples, reservoirs and canals.', vi: 'Angkor (kinh đô Khmer)' },
  'angkorwat': { term: 'Angkor Wat', def: 'A huge temple built in the early 1100s by King Suryavarman II for the Hindu god Vishnu. It later became a Buddhist temple.', vi: 'Angkor Wat' },
  'bayon': { term: 'Bayon', def: 'The Buddhist state temple of King Jayavarman VII in the center of Angkor Thom, famous for its giant smiling stone faces.', vi: 'đền Bayon' },
  'jayavarman': { term: 'Jayavarman VII', def: 'Khmer king (ruled 1181 to c. 1218). A Mahayana Buddhist who drove out the Cham invaders, built Angkor Thom and the Bayon, and founded hospitals and rest houses.', vi: 'Jayavarman VII' },
  'suryavarman': { term: 'Suryavarman II', def: 'Khmer king (ruled 1113 to c. 1150) who built Angkor Wat as a temple to Vishnu.', vi: 'Suryavarman II' },
  'hinduism': { term: 'Hinduism', def: 'A religion from South Asia with many gods, such as Vishnu and Shiva. It spread to Southeast Asia through trade and priests.', vi: 'Ấn Độ giáo (Hindu giáo)' },
  'vishnu': { term: 'Vishnu', def: 'One of the most important Hindu gods, the protector of the universe.', vi: 'thần Vishnu' },
  'meru': { term: 'Mount Meru', def: 'The sacred mountain at the center of the universe in Hindu and Buddhist belief. Khmer temples were built as models of it.', vi: 'núi Meru' },
  'buddhism': { term: 'Buddhism', def: 'A religion founded in South Asia by the Buddha. It spread across Asia along trade routes.', vi: 'Phật giáo' },
  'mahayana': { term: 'Mahayana Buddhism', def: '"The Great Vehicle": the branch of Buddhism common in East Asia and, around 1200, in the Khmer court. It honors bodhisattvas who help others reach enlightenment.', vi: 'Phật giáo Đại thừa' },
  'theravada': { term: 'Theravada Buddhism', def: '"The Way of the Elders": the branch of Buddhism centered in Sri Lanka. It spread to mainland Southeast Asia and became the main religion of Cambodia by the 1300s.', vi: 'Phật giáo Nguyên thủy (Thượng tọa bộ)' },
  'bodhisattva': { term: 'Bodhisattva', def: 'In Mahayana Buddhism, an enlightened being who stays in the world to help others.', vi: 'Bồ Tát' },
  'syncretism': { term: 'Syncretism', def: 'The blending of different beliefs or traditions, like Khmer kings mixing Hindu and Buddhist ideas.', vi: 'sự dung hợp tôn giáo' },
  'baray': { term: 'Baray', def: 'A huge rectangular reservoir built by the Khmer. The West Baray is about 8 km long. Many historians think barays helped water rice fields.', vi: 'hồ chứa nước baray' },
  'monsoon': { term: 'Monsoon', def: 'Seasonal winds that bring heavy rain for part of the year. Sailors also used them to cross the Indian Ocean.', vi: 'gió mùa' },
  'sanskrit': { term: 'Sanskrit', def: 'The classical language of ancient India, used for Hindu and Buddhist texts. Khmer kings used it for royal inscriptions.', vi: 'tiếng Phạn' },
  'cham': { term: 'Champa', def: 'A kingdom of the Cham people in what is now central and southern Vietnam. Its army sacked Angkor in 1177.', vi: 'Chăm Pa' },
  'srivijaya': { term: 'Srivijaya', def: 'A Buddhist sea-trading empire based on Sumatra (c. 650 to 1275) that grew rich by controlling the Strait of Malacca.', vi: 'Tam Phật Tề (Srivijaya)' },
  'majapahit': { term: 'Majapahit', def: 'A Hindu-Buddhist kingdom on Java (1293 to c. 1527) that dominated the trade of the islands of Southeast Asia.', vi: 'Đế quốc Majapahit' },
  'malacca': { term: 'Strait of Malacca', def: 'The narrow sea route between Sumatra and the Malay Peninsula, connecting the Indian Ocean with the seas of East Asia.', vi: 'eo biển Malacca' },
  'chola': { term: 'Chola dynasty', def: 'A powerful Hindu kingdom in southern India with a strong navy. It controlled much Indian Ocean trade and attacked Srivijaya in 1025.', vi: 'triều đại Chola' },
  'delhi': { term: 'Delhi Sultanate', def: 'A Muslim state founded in northern India in 1206 by Turkic rulers.', vi: 'Vương quốc Hồi giáo Delhi' },
  'vijayanagara': { term: 'Vijayanagara Empire', def: 'A Hindu empire in southern India founded in 1336, partly in resistance to the Delhi Sultanate.', vi: 'Đế quốc Vijayanagara' },
  'sinhala': { term: 'Sinhala dynasties', def: 'Buddhist kingdoms of Sri Lanka. They supported Theravada monasteries and built large irrigation works.', vi: 'các triều đại Sinhala' },
  'amrita': { term: 'Amrita', def: 'In Hindu stories, the drink of immortality made by churning the cosmic ocean.', vi: 'nước cam lộ (amrita)' },
  'naga': { term: 'Naga', def: 'A many-headed serpent spirit in Hindu, Buddhist and Khmer belief, linked to water and rain.', vi: 'rắn thần Naga' },
};

export const CAST = {
  priest: { name: 'Acharya Narayana', title: 'Brahmin priest of Vishnu', look: { shirt: 0xf5f0e0, pants: 0xf5f0e0, hat: 'bun', hatColor: 0x1b1b1b, face: 'beard', robe: true, belt: 0xc8973a }, pos: [10.9, 19.5], face: -Math.PI / 2, marker: '!' },
  host: { name: 'Herald Prak', title: 'Royal herald and game show host', look: { shirt: 0xc0392b, pants: 0xf1c40f, hat: 'conical', hatColor: 0xf1c40f, face: 'grin', belt: 0xf1c40f }, pos: [-10.6, -7.6], face: Math.PI / 2, marker: null },
  vong: { name: 'Master Vong', title: 'Royal stone carver', look: { shirt: 0x8a6a4a, pants: 0x5a3a1a, hat: 'none', face: 'stern', belt: 0x3a2a1a }, pos: [3.4, 12.4], face: -0.6, marker: null },
  monk: { name: 'Monk Ananda', title: 'Buddhist monk at the Bayon', look: { shirt: 0xe67e22, pants: 0xe67e22, hat: 'none', face: 'smile', robe: true }, pos: [2.4, -8.0], face: 0, marker: null },
  sreyleak: { name: 'Srey Leak', title: 'Rice seller', look: { shirt: 0x8e44ad, pants: 0x2c3e50, hat: 'bun', hatColor: 0x1b1b1b, face: 'smile', robe: true, belt: 0xf1c40f }, pos: [-2.9, 13.5], face: Math.PI / 2, marker: '?' },
  fang: { name: 'Uncle Fang', title: 'Merchant from Quanzhou, Song China', look: { shirt: 0x1f6f8b, pants: 0x1a2a3a, hat: 'futou', hatColor: 0x1b1b1b, face: 'grin', robe: true, belt: 0xc8973a }, pos: [-2.9, 19.3], face: Math.PI / 2, marker: null },
  kannan: { name: 'Kannan', title: 'Tamil merchant from South India', look: { shirt: 0xf5f0e0, pants: 0xd35400, hat: 'turban', hatColor: 0xf5f0e0, face: 'beard', belt: 0xc8973a }, pos: [-6.3, 15.0], face: 0, marker: null },
  wira: { name: 'Wira', title: 'Sailor from Srivijaya', look: { shirt: 0x16a085, pants: 0x7a4a22, hat: 'hood', hatColor: 0xa93226, face: 'grin' }, pos: [-10.6, 22.4], face: Math.PI / 2, marker: null },
  chea: { name: 'Engineer Chea', title: 'Keeper of the West Baray', look: { shirt: 0x5d6d7e, pants: 0x3a2a1a, hat: 'conical', hatColor: 0xc9a35a, face: 'worried', belt: 0x3a2a1a }, pos: [-10.6, 17.6], face: Math.PI / 2, marker: null },
  bopha: { name: 'Healer Bopha', title: 'Doctor at the royal hospital', look: { shirt: 0xf5f0e0, pants: 0x27ae60, hat: 'bun', hatColor: 0x1b1b1b, face: 'smile', robe: true, belt: 0x27ae60 }, pos: [17, -15.0], face: 0, marker: null },
  dara: { name: 'Dara', title: 'Mahout (elephant driver)', look: { shirt: 0xa93226, pants: 0x3a2a1a, hat: 'hood', hatColor: 0xf1c40f, face: 'grin' }, pos: [6.2, 5.8], face: 0, marker: null },
  mealea: { name: 'Little Mealea', title: 'Curious kid', look: { shirt: 0xf1c40f, pants: 0x784212, hat: 'bun', hatColor: 0x1b1b1b, face: 'grin' }, pos: [1.8, 14.6], face: 0, marker: '?' },
  guard: { name: 'Guard Sok', title: 'Gate guard of Angkor Thom', look: { shirt: 0x7f8c8d, pants: 0x2c3e50, hat: 'conical', hatColor: 0x7f8c8d, face: 'stern', belt: 0xc8973a }, pos: [-3.4, 12.4], face: 0.4, marker: null },
};

export const OBJECTIVE_START = 'Find the Brahmin priest at the west gate of Angkor Wat (east, across the moat).';

const W = 'https://commons.wikimedia.org/wiki/';
export const CINEMATIC = [
  { type: 'image', audio: 'audio/l1c/cine1.mp3', dur: 11.6, text: 'Angkor, around 1200 CE. Deep in the forests of Southeast Asia stands one of the largest cities in the world: the capital of the Khmer Empire.',
    imgs: [{ file: 'Angkor_Wat_at_sunrise_3.jpg', kb: 'zoomIn', credit: 'Angkor Wat at sunrise. Photo: Christophe95, Wikimedia Commons, CC BY-SA 4.0.' }] },
  { type: 'image', audio: 'audio/l1c/cine2.mp3', dur: 13.6, text: 'Khmer kings rule much of mainland Southeast Asia. Over centuries, traders and priests from India brought Sanskrit, Hindu gods and Buddhist teachings here, and the Khmer made them their own.',
    imgs: [{ file: 'Khmer_Empire_1203_Map.png', kb: 'zoomIn', contain: true, bg: '#dfe9ef', credit: 'Map: the Khmer Empire around 1203. Tanakorn Srichaisuphakit, Wikimedia Commons, CC BY-SA 4.0.' }] },
  { type: 'image', audio: 'audio/l1c/cine3.mp3', dur: 11.4, text: 'Around 1150, King Suryavarman the Second built Angkor Wat, a giant temple to the Hindu god Vishnu, and a model of the universe in stone.',
    imgs: [
      { file: 'Suryavarman_II_Angkor_Wat_0869.jpg', kb: 'panRight', credit: 'King Suryavarman II, relief at Angkor Wat. Photo: Michael Gunther, CC BY-SA 4.0.' },
      { file: '010_Churning_Wall_at_Angkor_Wat,_Cambodia.jpg', kb: 'zoomOut', credit: 'The Churning of the Ocean of Milk, relief at Angkor Wat. Photo: Anandajoti, CC BY 3.0.' },
    ] },
  { type: 'image', audio: 'audio/l1c/cine4.mp3', dur: 13.2, text: 'In 1177, invaders from the kingdom of Champa sacked Angkor. A new king, Jayavarman the Seventh, drove them out, and rebuilt the city around Buddhist temples.',
    imgs: [
      { file: 'Bayonnavalbat01.JPG', kb: 'panRight', credit: 'Khmer and Cham warships in battle, relief at the Bayon. Photo: Markalexander100, CC BY-SA 3.0.' },
      { file: 'Guimet_Jayavarman_VII_01.JPG', kb: 'zoomIn', contain: true, bg: '#1a1410', credit: 'Head of King Jayavarman VII, Musée Guimet, Paris. Photo: Miguel Hermoso Cuesta, CC BY-SA 4.0.' },
    ] },
  { type: 'image', audio: 'audio/l1c/cine5.mp3', dur: 8.2, text: 'Huge reservoirs called barays held the monsoon rains, for rice fields that fed hundreds of thousands of people.',
    imgs: [{ file: 'West_Baray.jpg', kb: 'panRight', credit: 'The West Baray at Angkor, before the rainy season. Photo: Vladimir.ira, CC BY-SA 3.0.' }] },
  { type: 'game', audio: 'audio/l1c/cine6.mp3', dur: 3.2, text: 'Now cross the moat. Welcome to Angkor.',
    from: [0, 26, 40], to: [0, 9, 31], look: [0, 1, 20], lookTo: [0, 1, 20] },
];

export const INTRO = [
  { title: 'Welcome to Angkor', body: 'Same controls as before. <b>!</b> means a mission, <b>?</b> means something optional. Tap <span class="term" data-k="khmer">underlined words</span> for definitions and the Vietnamese.<br><br>The money here is <b>rice</b>. The Khmer never minted coins, so everyday trade ran on rice, cloth and Chinese copper coins.', astro: 'We are being paid in rice. I am a precision brass instrument and I am being paid in rice. Two big puzzles and two rounds of my game show, then we leave. Mind the elephants.' },
];

export function quests(api) {
  const { say, astro, flag, artifact, objective, marker, portal, play, toast } = api;
  return {
    async priest() {
      if (flag('mirrorsDone')) { await say('priest', 'Every spring, the sun will rise over the central tower, just as the builders planned. Go well, traveller. Herald Prak awaits you at the Terrace of the Elephants.'); return; }
      if (api.progressOf('mirrors')) await say('priest', 'You return! The mirrors are as you left them. Shall we continue?');
      else {
        await say('priest', 'Namaste, traveller. You stand before {{angkorwat|Angkor Wat}}, built by King {{suryavarman|Suryavarman II}} for the god {{vishnu|Vishnu}}. Its five towers are the five peaks of {{meru|Mount Meru}}, home of the gods. The moat is the ocean around the world.');
        await astro('So the whole temple is a map of the {{hinduism|Hindu}} universe, in stone. Including the moat you are about to fall into if you keep walking backwards.');
        await say('priest', 'Tomorrow is the spring equinox. At dawn the light must reach Vishnu\'s shrine. But the bronze mirrors in the galleries have been knocked out of place. Will you set them right?');
        await astro('Tap each mirror to turn it. Get the sunlight from the east, through every lamp, to the shrine. Four chambers. You can leave and come back.');
      }
      const r = await play('mirrors');
      if (r.exited) { await say('priest', 'Rest, then. The sun is patient. The priests are... less patient.'); return; }
      flag('mirrorsDone', true); marker('priest', null);
      artifact('Bronze temple mirror', 'A polished bronze mirror from the galleries of Angkor Wat, the temple built for Vishnu.');
      await say('priest', 'The dawn will reach Vishnu! Now, the king\'s festival has begun at the Terrace of the Elephants, inside Angkor Thom. Go through the South Gate and ask for <b>Herald Prak</b>.');
      await astro('Angkor Wat faces west, which is unusual: most Khmer temples face the sunrise in the east. Many historians think it was also built as Suryavarman\'s tomb.');
      objective('Go north through the South Gate to the Terrace of the Elephants for Astro\'s Time Trivia.');
      marker('host', '!');
    },

    async host() {
      if (flag('mirrorsDone') && !flag('quiz1Done')) {
        await say('host', 'Make way, make way! I am Prak, herald of King Jayavarman, Lord of the Khmer, and tonight co-host of Astro\'s Time Trivia! Elephants, quiet please!');
        const r = await play('quiz1');
        if (r.exited) { await say('host', 'Leaving the royal stage? Bold. The elephants will remember this.'); return; }
        flag('quiz1Done', true); marker('host', null);
        artifact('Royal parasol', 'A golden parasol like those carried in the king\'s processions. The more parasols, the more important the person.');
        await say('host', 'Magnificent! Now, a favour. Master Vong, the king\'s carver, is in a fury at the South Gate. Something about gods and demons who will not pull together. You came in that way.');
        objective('Find Master Vong at the South Gate causeway (the gods and demons holding the serpent).');
        marker('vong', '!');
        return;
      }
      await say('host', 'From this terrace the king watches parades of soldiers, dancers, horses and elephants. Hundreds of elephants! You should hear the noise.');
      await astro('The Terrace of the Elephants is real, and the carved elephants along its wall are still there today.');
    },

    async vong() {
      if (flag('churnDone')) { await say('vong', 'Fifty-four gods and fifty-four demons on each causeway. And not one of them is slacking now. Go and see Monk Ananda at the Bayon.'); return; }
      if (!flag('quiz1Done')) { await say('vong', 'Gods on the left, demons on the right, the serpent in their hands. I have carved two hundred of them. My arms are made of stone now too.'); return; }
      if (api.progressOf('churn')) await say('vong', 'Back again? Good. The gods are still arguing about who stands where.');
      else {
        await say('vong', 'Finally, someone sensible. Look at my statues: gods and demons pulling the great serpent, Vasuki, to churn the Ocean of Milk. It is a {{hinduism|Hindu}} story.');
        await say('vong', 'But for the king\'s procession, the figures must balance perfectly, or the whole scene looks wrong. A strong figure near the mountain pulls the same as a weak one far away. Can you place them?');
        await astro('It is a seesaw. Pull equals strength times distance from the mountain. Both sides must match exactly, and everyone must be placed. You can leave and come back.');
      }
      const r = await play('churn');
      if (r.exited) { await say('vong', 'Fine, go. The gods and demons will wait. They have been waiting since the beginning of time.'); return; }
      flag('churnDone', true); marker('vong', null);
      artifact('Carver\'s chisel', 'An iron chisel used to carve the sandstone of Angkor. Sandstone came by canal and raft from the Kulen hills, about 40 km away.');
      await say('vong', 'Perfect! Now, a question for you. Our king is a Buddhist. So why does he fill his city with Hindu gods? Go and ask Monk Ananda at the {{bayon|Bayon}}, straight north. He likes difficult questions.');
      await astro('Good question, actually. The answer is one of the big ideas of this unit.');
      objective('Walk north to the Bayon and find Monk Ananda at the south stairs.');
      marker('monk', '!');
    },

    async monk() {
      const finalShow = async () => {
        await say('monk', 'Herald Prak has followed you here with his whole show. He says one final round, in front of the Bayon. The faces are watching. No pressure.');
        const r = await play('final');
        if (r.exited) { await say('monk', 'Patience is a virtue. Come back when you are ready.'); return; }
        flag('finalDone', true); marker('monk', null);
        artifact('Bayon face carving', 'A small sandstone copy of one of the smiling faces of the Bayon. Some think they show a bodhisattva, others the king himself. Maybe both.');
        await astro('The Khmer Empire stayed powerful for another two centuries. By the 1300s most Khmer people followed {{theravada|Theravada Buddhism}}, and in 1431 the capital moved south, toward Phnom Penh. The portal is open at the south end of the main road.');
        objective('Walk into the time portal at the south end of the main road.');
        portal();
      };
      if (flag('finalDone')) { await say('monk', 'May your travels be peaceful, traveller. And may your astrolabe learn some humility.'); return; }
      if (flag('monkTalked')) return finalShow();
      if (!flag('churnDone')) { await say('monk', 'Welcome to the Bayon. Over two hundred faces look out from its towers. They are calm, because they have nothing to prove.'); await astro('Unlike me. I have a great deal to prove.'); return; }
      flag('monkTalked', true);
      await say('monk', 'Master Vong sent you? With his question about Hindu gods in a Buddhist city? Ha. Look up at the faces. Some say they are a {{bodhisattva}}, Lokeshvara. Some say they are the king. Here, it can be both.');
      await say('monk', 'Our king follows {{mahayana|Mahayana Buddhism}}. Yet Brahmin priests still serve at court, and the old Hindu stories still guard our gates. We did not throw the old gods away. We added the Buddha beside them.');
      await astro('That is {{syncretism}}: blending religions together. Hinduism and Buddhism both came to Southeast Asia from India, through trade, and local rulers mixed them with each other and with local beliefs.');
      await say('monk', 'And the faith keeps changing. Monks from Sri Lanka teach a different way, {{theravada|Theravada}}. Many say one day all Khmer people will follow it.');
      await astro('Many say right. By the 1300s Theravada Buddhism was the main religion in Cambodia, and it still is today.');
      return finalShow();
    },

    async sreyleak() {
      if (!flag('metSreyLeak')) { flag('metSreyLeak', true); marker('sreyleak', null); }
      await say('sreyleak', 'Rice! Fresh rice from the fields by the baray! You want to buy? No coins here, traveller. We trade in rice, cloth, salt, or Chinese copper cash for small things. Gold and silver for big deals.');
      await say('sreyleak', 'And yes, I run this stall. In Angkor, the women do the trading. The men are too busy carrying stones for the king.');
      await astro('This is backed by a real source: Zhou Daguan, a Chinese envoy who visited Angkor in 1296, wrote that trading was done by women. Khmer women had more economic power than women in many places at the time.');
    },
    async fang() {
      await say('fang', 'You! Do I know you from Hangzhou? I sail from Quanzhou every winter with the monsoon winds. Porcelain, silk and iron pots out. Rhinoceros horn, ivory, beeswax and kingfisher feathers back.');
      await astro('Song China traded heavily with Southeast Asia. Chinese ships, built with watertight compartments and steered by compass, were some of the best in the world.');
      await say('fang', 'And my copper coins! The Khmer love them. Our emperor complains so much copper leaves China that he tried to ban it. Did not work.');
    },
    async kannan() {
      await say('kannan', 'Vanakkam! I come from the Tamil country in the south of India, across the Bay of Bengal. My great-great-grandfathers sailed with the {{chola|Chola}} kings. They even attacked {{srivijaya|Srivijaya}} once, in 1025, to control the trade routes!');
      await say('kannan', 'Look around: Sanskrit inscriptions, Hindu gods, Indian-style temples. Your Khmer kings borrowed so much from India. And the Khmer letters you see carved here? They grew from a South Indian script.');
      await astro('No Indian army conquered Southeast Asia. Indian religion, art, writing and ideas of kingship spread here mostly through trade and through priests invited by local rulers. That is cultural diffusion.');
    },
    async wira() {
      await say('wira', 'Ahoy! I am from {{srivijaya|Srivijaya}}, on the island of Sumatra. We control the {{malacca|Strait of Malacca}}, the narrow door between China and India. Every ship pays us to pass. Well, they used to.');
      await say('wira', 'Srivijaya is not what it was. Other ports compete with us now. Mark my words, someone else will rule these seas.');
      await astro('Wira is right. Srivijaya, a Buddhist trading empire, declined in the 1200s. Later, the Hindu-Buddhist kingdom of {{majapahit|Majapahit}} on Java (from 1293) took over much of the island trade. Both grew rich by controlling sea trade.');
    },
    async chea() {
      await say('chea', 'Behold, the West {{baray}}! Eight kilometers long, two kilometers wide, and every handful of earth moved by hand. When the {{monsoon}} rains come, we fill it. When the dry season comes, we use it.');
      await astro('Historians still debate exactly how barays were used: for irrigation, for flood control, for religion, or all three. But Angkor\'s water system was one of the largest in the pre-industrial world.');
      await say('chea', 'Water feeds the rice. Rice feeds the people. People build the temples. Temples please the gods. Gods send the rain. Simple!');
    },
    async bopha() {
      await say('bopha', 'Welcome to one of the king\'s hospitals. Jayavarman has built more than a hundred of them across the empire, each with doctors, nurses, cooks and medicines.');
      await say('bopha', 'He even had it carved in stone that his people\'s suffering was his own suffering. He also built rest houses with fire shrines along the royal roads, for travellers.');
      await astro('His inscriptions mention 102 hospitals and 121 rest houses. Good public works also made the king look like a perfect Buddhist ruler. Kindness and propaganda can be the same building.');
    },
    async dara() {
      await say('dara', 'This is Pich. She is twenty years old and she does not like you. Kidding! She likes everyone with bananas.');
      await say('dara', 'Elephants carry the king, haul stone for the temples and charge in battle. Some even carry a giant double crossbow on their backs.');
      await astro('You can see Khmer war elephants carved on the walls of the Bayon and Angkor Wat. Elephants were also a sign of royal power across South and Southeast Asia.');
    },
    async guard() {
      await say('guard', 'Halt! This is the South Gate of Angkor Thom, the great city of King {{jayavarman|Jayavarman}}. The walls run three kilometers on each side.');
      await say('guard', 'About twenty years ago, the {{cham|Cham}} came up the river in war canoes and burned Angkor. Never again, the king said. So: walls, a moat, and me.');
      await astro('The Cham sack of 1177 was a disaster for Angkor. Jayavarman VII drove the Cham out and rebuilt the city with stronger defenses. The Bayon\'s walls show the battles.');
    },
    async mealea() {
      if (flag('huntDone')) { await say('mealea', 'You found them ALL! When I grow up I am going to build a baray. A bigger one.'); return; }
      if (flag('huntStarted')) { await say('mealea', `You have found ${api.inventionsFound()} of 5! Use the radar. More bars means closer!`); return; }
      marker('mealea', null);
      await say('mealea', 'Are you from far away? I hid five clever things from Angkor around the city. Visitors come from China and India to see them. I bet you cannot find them all!');
      await astro('A treasure hunt. Again. Fine. Radar on.');
      flag('huntStarted', true);
      api.startHunt();
    },
  };
}

export const QUIZ1 = {
  title: 'Angkor Round 1 · The Khmer Empire',
  subtitle: 'Live from the Terrace of the Elephants, Angkor, c. 1200',
  time: 25,
  friend: { name: 'Acharya Narayana' },
  questions: [
    { q: 'Angkor Wat was first built as a temple to...', options: [{ t: 'The Hindu god Vishnu', ok: true }, { t: 'The Buddha of compassion' }, { t: 'The Hindu god Shiva, the destroyer' }, { t: 'The Chinese emperor' }], why: 'King {{suryavarman|Suryavarman II}} built it for {{vishnu|Vishnu}}. It later became a Buddhist temple.' },
    { q: 'How did Hinduism and Buddhism mainly reach Southeast Asia?', options: [{ t: 'Through trade and the travel of merchants, priests and monks from India', ok: true }, { t: 'Through an Indian army that conquered the region' }, { t: 'Through Mongol invasions that forced local kings to accept new religions' }, { t: 'Through Christian missionaries' }], why: 'Cultural diffusion along Indian Ocean trade routes. No Indian empire conquered the Khmer.' },
    { q: 'King Jayavarman VII (ruled 1181 to c. 1218) was a follower of...', options: [{ t: 'Mahayana Buddhism', ok: true }, { t: 'Sunni Islam, from Arabia' }, { t: 'Neo-Confucianism, from China' }, { t: 'Christianity' }], why: 'He built the {{bayon|Bayon}} as a Buddhist temple, but kept Hindu gods and Brahmin priests at court.' },
    { q: 'What were barays?', options: [{ t: 'Huge reservoirs that stored water, probably for rice farming', ok: true }, { t: 'Royal palaces built of wood for the king and the royal family' }, { t: 'Large stone warships used on the Mekong River and the great lake' }, { t: 'Buddhist monasteries where young men studied to become monks' }], why: '{{baray|Barays}} stored monsoon rain. Angkor\'s water system helped feed a huge population.' },
    { q: 'The temple towers of Angkor were built to represent...', options: [{ t: 'Mount Meru, the mountain home of the gods', ok: true }, { t: 'The Great Wall of China' }, { t: 'The peaks of the Himalayas, where the Buddha was born' }, { t: 'The holy city of Mecca and its great mosque' }], why: 'Temple-mountains modeled the Hindu and Buddhist universe, with {{meru|Mount Meru}} at the center.' },
    { q: 'Who sacked Angkor in 1177?', options: [{ t: 'The Cham, from the kingdom of Champa', ok: true }, { t: 'The Mongols, sent by Khubilai Khan' }, { t: 'The Delhi Sultanate' }, { t: 'The Portuguese, sailing from Malacca' }], why: 'The {{cham|Cham}} attacked by river. Jayavarman VII drove them out and rebuilt the city.' },
    { q: 'A Buddhist king who keeps Hindu gods on his city gates is an example of...', options: [{ t: 'Syncretism', ok: true }, { t: 'Feudalism' }, { t: 'Mercantilism' }, { t: 'Monotheism' }], why: '{{syncretism|Syncretism}} means blending religious traditions.' },
    { q: 'According to the Chinese visitor Zhou Daguan (1296), who did most of the trading in Angkor\'s markets?', options: [{ t: 'Women', ok: true }, { t: 'Buddhist monks' }, { t: 'Chinese soldiers' }, { t: 'The king himself' }], why: 'Khmer women ran the markets, a sign of their economic role in Khmer society.' },
  ],
};

export const QUIZ_FINAL = {
  title: 'Angkor Grand Final',
  subtitle: 'Live from the Bayon, Angkor Thom',
  time: 30,
  friend: { name: 'Monk Ananda' },
  questions: [
    { q: 'Srivijaya grew rich mainly by...', options: [{ t: 'Controlling trade through the Strait of Malacca', ok: true }, { t: 'Mining silver in its mountains and selling it to China' }, { t: 'Growing cotton for Britain' }, { t: 'Conquering northern India and taxing its rice farmers' }], why: '{{srivijaya|Srivijaya}} taxed ships passing through the {{malacca|Strait of Malacca}}.' },
    { q: 'The Majapahit Kingdom (from 1293) was based on...', options: [{ t: 'Java, and its power came from sea trade', ok: true }, { t: 'The Arabian Peninsula' }, { t: 'The Mongolian steppe' }, { t: 'Sri Lanka, and its power came from silk' }], why: '{{majapahit|Majapahit}} was a Hindu-Buddhist sea-trade state in the islands of Southeast Asia.' },
    { q: 'The Delhi Sultanate (founded 1206) brought which major change to South Asia?', options: [{ t: 'Muslim rule over much of northern India, where most people were Hindu', ok: true }, { t: 'The arrival of Buddhism for the first time' }, { t: 'Mongol rule over all of India, after the conquest of Delhi in 1221' }, { t: 'The end of all trade with the Middle East' }], why: 'The {{delhi|Delhi Sultanate}} was ruled by Turkic Muslims. Islam spread, but most of the population stayed Hindu.' },
    { q: 'The Vijayanagara Empire (founded 1336) was...', options: [{ t: 'A Hindu state in southern India that resisted the Delhi Sultanate', ok: true }, { t: 'A Buddhist kingdom on Java' }, { t: 'A Mongol khanate that ruled Persia and Iraq from the city of Tabriz' }, { t: 'A Muslim trading city in Africa' }], why: '{{vijayanagara|Vijayanagara}} shows Hindu power continuing in South India.' },
    { q: 'Theravada Buddhism spread to mainland Southeast Asia mainly from...', options: [{ t: 'Sri Lanka, under the Sinhala dynasties', ok: true }, { t: 'Japan, through Zen monks and merchants' }, { t: 'Persia' }, { t: 'Tibet, through monks crossing the Himalayas' }], why: 'The {{sinhala|Sinhala}} kingdoms supported {{theravada|Theravada}} monasteries whose monks travelled to Southeast Asia.' },
    { q: 'Which best describes how most South and Southeast Asian states gained power in this period?', options: [{ t: 'Through land-based agriculture, like the Khmer, or by controlling sea trade, like Srivijaya', ok: true }, { t: 'Through industrial factories' }, { t: 'Through trade with the Americas' }, { t: 'Through European colonies' }], why: 'Comparison: land-based states (Khmer, Delhi, Vijayanagara) and sea-based states (Srivijaya, Majapahit).' },
    { q: 'The Chola dynasty of southern India is known for...', options: [{ t: 'A strong navy and control of Indian Ocean trade', ok: true }, { t: 'Building the Great Wall' }, { t: 'Founding the religion of Islam in southern India' }, { t: 'Inventing paper money and woodblock printing' }], why: 'The {{chola|Chola}} even attacked Srivijaya in 1025 to dominate trade.' },
    { q: 'How did Islam mainly spread into Southeast Asia?', options: [{ t: 'Through Muslim merchants and Sufi teachers on trade routes', ok: true }, { t: 'Through the Khmer kings\' decrees' }, { t: 'Through Mongol armies that invaded Java in the year 1293' }, { t: 'It did not reach Southeast Asia at all' }], why: 'Trade again! Port cities like Malacca later became Muslim, and Islam spread to Indonesia and Malaysia.' },
    { source: { h: 'Source: an inscription of King Jayavarman VII at one of his hospitals (paraphrased)', text: '"He suffered from the illnesses of his subjects more than from his own, for it is the suffering of the people that makes the suffering of kings, and not their own suffering."' }, q: 'The inscription best shows that Jayavarman VII wanted to be seen as...', options: [{ t: 'A compassionate Buddhist ruler who cared for his people', ok: true }, { t: 'A god-king who did not care about ordinary people' }, { t: 'A Muslim sultan following sharia' }, { t: 'A Confucian scholar-official who had passed the state exams' }], why: 'His hospitals and words fit the Buddhist ideal of compassion, and they also strengthened his legitimacy.' },
    { source: { h: 'Same source', text: '"...it is the suffering of the people that makes the suffering of kings..."' }, q: 'Which was a purpose of building hospitals and rest houses across the empire?', options: [{ t: 'To show the king\'s legitimacy and spread royal power across his lands', ok: true }, { t: 'To prepare for European invaders' }, { t: 'To spread Christianity among the farmers and merchants of the empire' }, { t: 'To train soldiers for the Mongols' }], why: 'Sourcing: royal inscriptions were also political messages. Public works showed the king\'s power everywhere.' },
  ],
};

export function journal(state) {
  const f = state.flags;
  return [
    { done: f.mirrorsDone, started: true, name: 'Big puzzle: Equinox Sunrise', hint: 'Acharya Narayana, at the west gate of Angkor Wat.', game: 'mirrors' },
    { done: f.quiz1Done, started: f.mirrorsDone, name: 'Game show: Angkor Round 1', hint: f.mirrorsDone ? 'Herald Prak, Terrace of the Elephants.' : 'Locked.', game: 'quiz1' },
    { done: f.churnDone, started: f.quiz1Done, name: 'Big puzzle: Churning the Ocean of Milk', hint: f.quiz1Done ? 'Master Vong, at the South Gate.' : 'Locked.', game: 'churn' },
    { done: f.finalDone, started: f.churnDone, name: 'Game show: Angkor Grand Final', hint: f.churnDone ? 'Monk Ananda, at the Bayon.' : 'Locked.', game: 'final' },
  ];
}
export const RESULTS = [['mirrors', 'Equinox Sunrise'], ['quiz1', 'Time Trivia Round 1'], ['churn', 'Churning the Ocean of Milk'], ['final', 'Grand Final']];
export const LEARNED = 'The {{khmer|Khmer Empire}} ruled much of mainland Southeast Asia from {{angkor|Angkor}}. {{hinduism|Hinduism}} and {{buddhism|Buddhism}} arrived from India through trade, and Khmer kings blended them ({{syncretism}}): {{angkorwat|Angkor Wat}} was built for {{vishnu|Vishnu}}, while {{jayavarman|Jayavarman VII}} built the Buddhist {{bayon|Bayon}}, hospitals and rest houses. {{baray|Barays}} and rice farming fed the city. Across the region, sea-trade states like {{srivijaya|Srivijaya}} and {{majapahit|Majapahit}} grew rich from the {{malacca|Strait of Malacca}}, the {{delhi|Delhi Sultanate}} and {{vijayanagara|Vijayanagara}} ruled in India, and {{theravada|Theravada Buddhism}} spread from Sri Lanka.';

export const INVENTIONS = [
  { id: 'baray', name: 'The baray', ic: '💧', pos: [-10.6, 25.6], text: 'A reservoir the size of a lake, dug by hand. The West Baray holds about 50 million cubic meters of water. Angkor\'s canals, moats and barays formed a giant water network.' },
  { id: 'inscription', name: 'Sanskrit and Khmer inscription', ic: '🪨', pos: [-25.4, -15], text: 'Khmer kings carved inscriptions in two languages: Sanskrit for the gods and poetry, Old Khmer for lists of land, slaves and rice. Khmer script grew from a South Indian script.' },
  { id: 'hospital', name: 'Royal hospital', ic: '⚕️', pos: [22.6, -19], text: 'Jayavarman VII founded 102 hospitals. Their inscriptions list staff and supplies: doctors, nurses, cooks, honey, wax, sesame and medicines.' },
  { id: 'resthouse', name: 'House of fire', ic: '🔥', pos: [21.6, -8.4], text: 'Rest houses with fire shrines stood along the royal roads, about a day\'s walk apart, so travellers and pilgrims could rest. Roads tied the empire together.' },
  { id: 'crossbow', name: 'Elephant crossbow', ic: '🏹', pos: [25.4, 14.2], text: 'Reliefs at the Bayon show huge double crossbows mounted on elephants and carts. The idea may have come from China.' },
];
export const HUNT_HINT = 'Little Mealea, near the start of the main road.';
export const HUNT_DONE = { artifact: ['Angkor curiosity box', 'A baray, an inscription, a hospital, a house of fire and an elephant crossbow. The genius of the Khmer.'], kid: 'mealea', bubble: 'All five! Little Mealea will want to hear about this. Go and tell her.' };
