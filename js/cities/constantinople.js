// Level 1 · City 6: Constantinople, Byzantine Empire, 1203 CE (the eve of the Fourth Crusade's sack of 1204)
// AP World History: Modern, Topic 1.6 Developments in Europe
// Structure: opening film → 2 big puzzles (Hagia Sophia Mosaic, the Manor Fields) + 2 game shows, plus the inventions hunt.
import { buildConstantinople } from './constantinople-world.js';
import { mosaicSlide, manorFields } from '../puzzles6.js';
import { quizShow } from '../quizshow.js';

export const buildWorld = buildConstantinople;
export const MUSIC = { intro: 'audio/music/constantinople-intro.mp3', walk: 'audio/music/constantinople-walk.mp3' };
export const VOICES = { nikolaos: 220, host: 320, gautier: 190, doge: 160, ulf: 150, ioannes: 200, sarah: 380, vsevolod: 180, anna: 460 };
export const LOWER = ['feudalism', 'vassal', 'fief', 'manor', 'serf', 'schism', 'pope', 'patriarch', 'crusades'];
export const NEXT = null;
export const START_HINT = 'The <b>!</b> marks your mission. Master Nikolaos the mosaic-maker is outside the Hagia Sophia, the great domed church to the north-east.';
export const GAMES = { mosaic: p => mosaicSlide(p), manor: p => manorFields(p), quiz1: () => quizShow(QUIZ1), final: () => quizShow(QUIZ_FINAL) };
export const GAME_NAMES = { mosaic: 'Hagia Sophia Mosaic', manor: 'The Manor Fields', quiz1: 'Time Trivia: Constantinople Round 1', final: 'Time Trivia: Constantinople Grand Final' };

export const WARDROBE = [
  { id: 'noble', name: 'Byzantine noble', note: 'Silk robes embroidered with gold. (Not purple: true purple silk was for the emperor\'s family only.)', boy: { shirt: 0x1f4a8a, pants: 0x14305a, robe: true, belt: 0xd4a017, hat: 'cap', hatColor: 0xa8281c }, girl: { shirt: 0xa8281c, pants: 0x5a1a1a, robe: true, belt: 0xd4a017, hat: 'veil', hatColor: 0xf5f0e0 } },
  { id: 'varangian', name: 'Varangian Guard', note: 'The emperor\'s axe-carrying bodyguards came from Scandinavia and, after 1066, England.', boy: { shirt: 0xa8281c, pants: 0x3a2a1a, belt: 0xd4a017, hat: 'cap', hatColor: 0x8a8a8a }, girl: { shirt: 0xa8281c, pants: 0x3a2a1a, belt: 0xd4a017, hat: 'cap', hatColor: 0x8a8a8a, hair: 'braids' } },
  { id: 'crusader', name: 'Crusader from the west', note: 'A white surcoat over chain mail. Few visitors are less welcome in this city right now.', boy: { shirt: 0xf5f0e0, pants: 0x8a8a8a, robe: true, belt: 0xa8281c, hat: 'cap', hatColor: 0x8a8a8a }, girl: { shirt: 0xf5f0e0, pants: 0x8a8a8a, robe: true, belt: 0xa8281c, hat: 'veil', hatColor: 0x8a8a8a } },
  { id: 'monastic', name: 'Monk or nun', note: 'Plain black robes of an Orthodox monastery. Constantinople had hundreds of monasteries.', boy: { shirt: 0x1b1b1b, pants: 0x1b1b1b, robe: true, belt: 0x3a2a1a, hat: 'hood', hatColor: 0x1b1b1b }, girl: { shirt: 0x1b1b1b, pants: 0x1b1b1b, robe: true, belt: 0x3a2a1a, hat: 'veil', hatColor: 0x1b1b1b } },
];

export const LEVEL = {
  id: 'L1-constantinople',
  title: 'Level 1 · The Global Tapestry',
  place: 'Constantinople, Byzantine Empire · 1203 CE',
  currency: { name: 'hyperpyra', label: 'Hyperpyra', glyph: '✢', note: 'Byzantine gold coins', rate: 2 },
  start: { x: 0, z: 19 },
  artifactsTotal: 5,
  cityName: 'Constantinople',
};

export const GLOSSARY = {
  'byzantine': { term: 'Byzantine Empire', def: 'The eastern half of the Roman Empire, which survived until 1453. Its people called themselves Romans. Its capital was Constantinople.', vi: 'Đế quốc Byzantine (Đông La Mã)' },
  'constantinople': { term: 'Constantinople', def: 'The Byzantine capital, today Istanbul, on the straits between Europe and Asia.', vi: 'Constantinople' },
  'orthodox': { term: 'Eastern Orthodox Church', def: 'The Christian church of the Byzantine Empire, led by the Patriarch of Constantinople, using Greek in its services.', vi: 'Chính Thống giáo Đông phương' },
  'catholic': { term: 'Roman Catholic Church', def: 'The Christian church of Western Europe, led by the pope in Rome, using Latin.', vi: 'Giáo hội Công giáo La Mã' },
  'schism': { term: 'Great Schism (1054)', def: 'The split between the Eastern Orthodox and Roman Catholic churches, over the pope\'s authority and religious practices.', vi: 'Đại Ly giáo (1054)' },
  'pope': { term: 'Pope', def: 'The bishop of Rome and head of the Roman Catholic Church.', vi: 'Giáo hoàng' },
  'patriarch': { term: 'Patriarch', def: 'The head bishop of the Orthodox Church in Constantinople.', vi: 'Thượng phụ' },
  'crusades': { term: 'Crusades', def: 'Religious wars (1096 to 1291) in which Western European Christians tried to take Jerusalem and the Holy Land from Muslim rulers.', vi: 'các cuộc Thập tự chinh' },
  'fourthcrusade': { term: 'Fourth Crusade', def: 'A crusade (1202 to 1204) that never reached the Holy Land. In debt to Venice, the crusaders attacked Christian cities instead and sacked Constantinople in 1204.', vi: 'cuộc Thập tự chinh lần thứ tư' },
  'venice': { term: 'Venice', def: 'A rich Italian city-state of merchants and ships that dominated Mediterranean trade.', vi: 'Venice' },
  'feudalism': { term: 'Feudalism', def: 'A system in medieval Europe where lords gave land (fiefs) to vassals in return for loyalty and military service.', vi: 'chế độ phong kiến' },
  'vassal': { term: 'Vassal', def: 'A person who received land from a lord and promised loyalty and military service in return.', vi: 'chư hầu' },
  'fief': { term: 'Fief', def: 'Land granted by a lord to a vassal.', vi: 'thái ấp' },
  'manor': { term: 'Manor', def: 'A lord\'s estate, with farmland, a village and peasants who worked the land.', vi: 'trang viên' },
  'serf': { term: 'Serf', def: 'A peasant tied to the land of a manor, who owed labor and part of the harvest to the lord.', vi: 'nông nô' },
  'hagiasophia': { term: 'Hagia Sophia', def: '"Holy Wisdom": the great domed church of Constantinople, finished in 537 under Emperor Justinian.', vi: 'Hagia Sophia' },
  'justinian': { term: 'Justinian', def: 'Byzantine emperor (527 to 565) who built Hagia Sophia and collected Roman law into one code.', vi: 'Justinian' },
  'varangian': { term: 'Varangian Guard', def: 'The Byzantine emperor\'s elite bodyguard, made up of Scandinavians and later Anglo-Saxons.', vi: 'Cận vệ Varangian' },
  'rus': { term: 'Kievan Rus\'', def: 'A state of East Slavic peoples centered on Kiev. Its ruler Vladimir converted to Orthodox Christianity around 988.', vi: 'Rus\' Kiev' },
  'magnacarta': { term: 'Magna Carta', def: 'A charter of 1215 that limited the power of the English king and protected some rights of nobles.', vi: 'Đại Hiến chương Magna Carta' },
  'reconquista': { term: 'Reconquista', def: 'The centuries-long effort by Christian kingdoms to take back Spain and Portugal from Muslim rulers, completed in 1492.', vi: 'cuộc tái chinh phục Reconquista' },
  'hre': { term: 'Holy Roman Empire', def: 'A loose group of German and Italian lands ruled by an elected emperor, often in conflict with the pope.', vi: 'Đế quốc La Mã Thần thánh' },
};

export const CAST = {
  nikolaos: { name: 'Master Nikolaos', title: 'Mosaic-maker of the Great Church', look: { shirt: 0x8a5a2a, pants: 0x4a3020, robe: true, hat: 'cap', hatColor: 0x1f4a8a, face: 'beard', belt: 0xd4a017 }, pos: [14, -1.6], face: 0, marker: '!' },
  host: { name: 'Announcer Leo', title: 'Voice of the Blues at the Hippodrome', look: { shirt: 0x2e6fd8, pants: 0xf5f0e0, robe: true, hat: 'cap', hatColor: 0x2e6fd8, face: 'grin', belt: 0xd4a017 }, pos: [-16, 0.9], face: Math.PI, marker: null },
  gautier: { name: 'Sir Gautier', title: 'Knight of Champagne, crusader', look: { shirt: 0xf5f0e0, pants: 0x8a8a8a, robe: true, hat: 'cap', hatColor: 0x8a8a8a, face: 'stern', belt: 0xa8281c }, pos: [-2.6, -21], face: 0, marker: null },
  doge: { name: 'Doge Enrico Dandolo', title: 'Ruler of Venice, age about 95, blind', look: { shirt: 0xa8281c, pants: 0x5a1a1a, robe: true, hat: 'crown', hatColor: 0xd4a017, face: 'beard', belt: 0xd4a017 }, pos: [3.2, -21.6], face: 0, marker: null },
  ulf: { name: 'Ulf', title: 'Varangian Guard (from England)', look: { shirt: 0xa8281c, pants: 0x3a2a1a, hat: 'cap', hatColor: 0x8a8a8a, face: 'beard', belt: 0xd4a017 }, pos: [12, 7.1], face: 0, marker: null },
  ioannes: { name: 'Brother Ioannes', title: 'Orthodox monk', look: { shirt: 0x1b1b1b, pants: 0x1b1b1b, robe: true, hat: 'hood', hatColor: 0x1b1b1b, face: 'beard', belt: 0x3a2a1a }, pos: [-8, -9.1], face: 0, marker: null },
  sarah: { name: 'Sarah', title: 'Silk dyer from the Jewish quarter', look: { shirt: 0x7a2a8a, pants: 0x3a1a4a, robe: true, hat: 'veil', hatColor: 0xd4a017, face: 'smile', belt: 0xd4a017 }, pos: [-7, 3.3], face: 0, marker: null },
  vsevolod: { name: 'Vsevolod', title: 'Merchant from Kiev', look: { shirt: 0x2f8a4a, pants: 0x3a2a1a, hat: 'cap', hatColor: 0x6b4423, face: 'beard', belt: 0xa8281c }, pos: [7.4, -1], face: 0, marker: null },
  anna: { name: 'Little Anna', title: 'Curious kid', look: { shirt: 0x16a2b8, pants: 0x3a2a1a, hat: 'none', hair: 'braids', hairColor: 0x6b4423, face: 'grin' }, pos: [1.8, 15], face: 0, marker: '?' },
};

export const OBJECTIVE_START = 'Find Master Nikolaos outside the Hagia Sophia, the great domed church (north-east).';

export const CINEMATIC = [
  { type: 'image', audio: 'audio/l1f/cine1.mp3', dur: 11.2, text: 'Constantinople, 1203 CE. For almost nine hundred years, this has been the capital of the Byzantine Empire, the eastern half of the old Roman Empire.',
    imgs: [{ file: 'Gaspare_Fossati_-_Louis_Haghe_-_Vue_générale_de_la_grande_nef,_en_regardant_l\'occident_(Hagia_Sophia_-_Ayasofya_Mosque_nave).jpg', kb: 'zoomIn', credit: 'Inside Hagia Sophia, lithograph after Gaspare Fossati, 1852. Public domain.' }] },
  { type: 'image', audio: 'audio/l1f/cine2.mp3', dur: 9.3, text: 'Its emperors rule from the Great Palace. Its church, the Orthodox Church, split from the Roman Catholic Church in 1054.',
    imgs: [
      { file: 'The_Byzantine_Empire,_c.1180.svg', kb: 'zoomIn', contain: true, bg: '#dfe9ef', credit: 'Map: the Byzantine Empire around 1180. Public domain.' },
      { file: 'Deesis_mosaic_Hagia_Sophia.jpg', kb: 'zoomOut', credit: 'The Deësis mosaic, Hagia Sophia, 1200s. Photo: Myrabella, public domain.' },
    ] },
  { type: 'image', audio: 'audio/l1f/cine3.mp3', dur: 8.7, text: 'Its massive walls have kept out invaders for centuries, and its markets trade silk, spices and gold from three continents.',
    imgs: [{ file: 'Theodosian_Walls_of_Constantinople,_Istanbul_(37874293302).jpg', kb: 'panRight', credit: 'The Theodosian Walls of Constantinople. Photo: Carole Raddato, CC BY-SA 2.0.' }] },
  { type: 'image', audio: 'audio/l1f/cine4.mp3', dur: 10.6, text: 'To the west, Europe is a world of kings, lords, knights and peasants, bound together by feudal duties, and by the Catholic Church.',
    imgs: [{ file: 'Les_Très_Riches_Heures_du_duc_de_Berry_octobre.jpg', kb: 'zoomIn', contain: true, bg: '#1a2a3a', credit: 'Peasants sowing below a lord\'s castle, Très Riches Heures du duc de Berry, c. 1412 to 1416. Public domain.' }] },
  { type: 'image', audio: 'audio/l1f/cine5.mp3', dur: 10.6, text: 'Now a crusader army, carried by Venetian ships, is camped across the harbor. They were meant to sail for Jerusalem. They have come here instead.',
    imgs: [{ file: 'Eugène_Delacroix_-_The_Entry_of_the_Crusaders_into_Constantinople_-_WGA6202.jpg', kb: 'panRight', credit: 'The Entry of the Crusaders into Constantinople, Eugène Delacroix, 1840 (imagined). Public domain.' }] },
  { type: 'game', audio: 'audio/l1f/cine6.mp3', dur: 5.1, text: 'Now walk the streets of the Queen of Cities. Welcome to Constantinople.',
    from: [0, 26, 40], to: [0, 9, 30], look: [0, 1, 19], lookTo: [0, 1, 19] },
];

export const INTRO = [
  { title: 'Welcome to Constantinople', body: 'Same controls as before. <b>!</b> means a mission, <b>?</b> means something optional. Tap <span class="term" data-k="byzantine">underlined words</span> for definitions and the Vietnamese.<br><br>The money here is the <b>hyperpyron</b>, a gold coin.', astro: 'The last stop of Level 1. Big city, big walls, big trouble across the harbor. Two puzzles, two rounds of my show, and we leave before 1204 arrives. Trust me on that.' },
];

export function quests(api) {
  const { say, astro, flag, artifact, objective, marker, portal, play } = api;
  return {
    async nikolaos() {
      if (flag('mosaicDone')) { await say('nikolaos', 'The mosaics shine again. Now go and enjoy the races: Announcer Leo is holding a show at the Hippodrome gates, on the west side of the Mese.'); return; }
      if (api.progressOf('mosaic')) await say('nikolaos', 'Back to the tesserae? Good. They have not moved. Probably.');
      else {
        await say('nikolaos', 'Ah! A pair of steady hands! The earthquake last month shook the mosaic panels in the {{hagiasophia|Hagia Sophia}}, and the tiles have slipped out of place. Before the next great feast, too!');
        await astro('{{hagiasophia|Hagia Sophia}}, "Holy Wisdom", was built under the emperor {{justinian|Justinian}} in the 530s. Its dome seems to float on a ring of 40 windows.');
        await say('nikolaos', 'Slide the pieces back until each picture is whole. Gold glass, blue glass, every cube in its place.');
        await astro('It is a sliding puzzle: tap a tile next to the gap to move it. Three mosaics. You can leave and come back.');
      }
      const r = await play('mosaic');
      if (r.exited) { await say('nikolaos', 'Rest your eyes. Mosaic work is slow work. These walls took centuries.'); return; }
      flag('mosaicDone', true); marker('nikolaos', null);
      artifact('Gold glass tessera', 'A tiny mosaic cube with real gold leaf sealed inside the glass, from the walls of Hagia Sophia.');
      await say('nikolaos', 'Glorious! Now, go and enjoy yourself. There are races at the Hippodrome, and Announcer Leo of the Blues is running a show at the starting gates.');
      objective('Go west along the Mese to the Hippodrome gates and find Announcer Leo.');
      marker('host', '!');
    },

    async host() {
      if (flag('mosaicDone') && !flag('quiz1Done')) {
        await say('host', 'Citizens of the Queen of Cities! Blues, Greens, and confused foreigners! Welcome to the Hippodrome and Astro\'s Time Trivia!');
        await astro('The Blues and the Greens were chariot-racing fan clubs. Their rivalry was so fierce that in 532 their riots nearly toppled Emperor Justinian.');
        const r = await play('quiz1');
        if (r.exited) { await say('host', 'Leaving before the last lap? The Greens will be delighted.'); return; }
        flag('quiz1Done', true); marker('host', null);
        artifact('Blues supporter\'s token', 'A lead token of the Blues chariot faction, handed out at the races.');
        await say('host', 'Victory! Now, a strange request. A crusader knight is waiting at the sea gate on the Golden Horn. He asked for "the clever stranger". The emperor allows them into the city, for now. Be careful.');
        objective('Go north through the sea gate to the harbor quay and find Sir Gautier.');
        marker('gautier', '!');
        return;
      }
      await say('host', 'Behind me: the four bronze horses, centuries old! The obelisk from Egypt! The serpent column from Delphi! The whole ancient world, decorating our racetrack!');
      await astro('Remember those bronze horses. In 1204 the Venetians will steal them and put them on St Mark\'s Basilica in Venice, where copies still stand today.');
    },

    async gautier() {
      if (flag('manorDone')) { await say('gautier', 'My fields are planned, and my conscience is... less easy. Go and speak to the Doge, there on the quay. He is the one who truly decides things here.'); return; }
      if (!flag('quiz1Done')) { await say('gautier', 'Stay back, Greek. Oh, you are not Greek? Then come closer. Every crusader here is a long way from home.'); return; }
      if (api.progressOf('manor')) await say('gautier', 'Back to my fields? Good. My steward will thank you.');
      else {
        await say('gautier', 'You are the clever stranger? I am Gautier, a knight of Champagne. I swore to my lord to go on crusade, as his {{vassal}}. He gave me land, a {{fief}}, and I owe him my sword.');
        await astro('This is {{feudalism}}: land in return for loyalty and military service. At the bottom, {{serf|serfs}} farmed the land of the {{manor}} and could not leave it.');
        await say('gautier', 'Before I left, my steward sent me the plans for my manor fields. They are a mess. No crop may be planted twice in a row, a column, or the same field. Can you fix them?');
        await astro('It works like a sudoku. Every crop once in each row, each column and each thick-bordered field. Three manors. You can leave and come back.');
      }
      const r = await play('manor');
      if (r.exited) { await say('gautier', 'Go then. The fields of Champagne are far away, and patient.'); return; }
      flag('manorDone', true); marker('gautier', null);
      artifact('Knight\'s seal', 'A wax seal from a knight of Champagne. Feudal promises were sealed and sworn, not just spoken.');
      await say('gautier', 'My thanks. Now, a confession. We took the cross to free Jerusalem. But we could not pay the Venetians for their ships, so we did what they asked. We attacked Zara, a Christian city. Now we are here.');
      await astro('This is the {{fourthcrusade|Fourth Crusade}}. In debt to {{venice|Venice}}, the crusaders sacked the Christian city of Zara in 1202, and the pope excommunicated them. Now they have come to Constantinople to put a Byzantine prince on the throne, for a huge reward.');
      await say('gautier', 'The old man on the quay, the Doge of Venice, wants a word with you. He is blind and nearly ninety-five. And he is the most dangerous man in this harbor.');
      objective('Speak to Doge Enrico Dandolo on the quay.');
      marker('doge', '!');
    },

    async doge() {
      if (flag('finalDone')) { await say('doge', 'Go, then. And remember: in the end, the merchant always gets paid.'); return; }
      if (!flag('manorDone')) { await say('doge', 'I cannot see you, stranger, but I can hear the coins in your purse. Come back when you have business with Venice.'); return; }
      if (!flag('dogeTalked')) {
        flag('dogeTalked', true);
        await say('doge', 'So. The clever stranger. I am Enrico Dandolo, Doge of {{venice|Venice}}. Venice built two hundred ships for this crusade, and the crusaders could not pay. A debt is a debt.');
        await astro('Venice wanted trade privileges in Constantinople, and the money it was owed. The crusade became a business deal, and the deal went badly wrong.');
        await say('doge', 'I am told you enjoy a game of questions. Very well. Your announcer friend has followed you here. One last game, on my quay, before... events.');
      }
      const r = await play('final');
      if (r.exited) { await say('doge', 'Wise. Never bet more than you can lose. Return when you are ready.'); return; }
      flag('finalDone', true); marker('doge', null);
      artifact('Venetian ducat', 'A gold coin of Venice, the city of merchants whose ships carried the Fourth Crusade.');
      await astro('In April 1204, the crusaders stormed the sea walls right here and sacked Constantinople for three days. The Byzantines took the city back in 1261, but the empire never recovered. It finally fell to the Ottomans in 1453. That is Unit 3. The portal is open at the south end of the main street. Go!');
      objective('Walk into the time portal at the south end of the main street. Level 1 is almost complete!');
      portal();
    },

    async ulf() {
      await say('ulf', 'Ulf, of the {{varangian|Varangian Guard}}. My grandfather\'s grandfather left England after the Normans conquered it in 1066. Many of us came here to guard the emperor. Good pay, and a big axe.');
      await astro('The Guard began with Norse warriors from the Rus\' lands. After 1066, so many English joined that it was sometimes called the "English Guard".');
    },
    async ioannes() {
      await say('ioannes', 'Peace be with you. In 1054 the Pope\'s legate came to the Hagia Sophia and laid a paper on the altar, excommunicating our {{patriarch}}. Our patriarch excommunicated him right back.');
      await say('ioannes', 'We pray in Greek, they pray in Latin. Our priests may marry, theirs may not. And we do not accept that the {{pope}} rules over all Christians.');
      await astro('This was the {{schism|Great Schism}}: Christianity split into the {{orthodox|Eastern Orthodox}} and {{catholic|Roman Catholic}} churches. The sack of 1204 will make the split far, far worse.');
    },
    async sarah() {
      await say('sarah', 'Silk! The best in the world, dyed right here. Many of the silk workers in this city are Jewish, like me. A traveler named Benjamin of Tudela wrote about us, not long ago.');
      await astro('Byzantium had made its own silk since the 500s, when monks are said to have smuggled silkworm eggs out of China. The state controlled the finest silks, especially imperial purple.');
      await say('sarah', 'In the West, Jews are often forced into separate quarters, taxed, or driven out. Here it is not easy either, but we live, we work, we trade.');
    },
    async vsevolod() {
      await say('vsevolod', 'Greetings from Kiev! We sail down the rivers every spring with furs, wax, honey and slaves, and buy silk, wine and gold here. We call this city Tsargrad, the City of the Emperor.');
      await astro('Byzantium deeply shaped {{rus|Kievan Rus\'}}. Prince Vladimir converted to Orthodox Christianity around 988, and Byzantine missionaries gave the Slavs the Cyrillic alphabet. That is why Russian is written in Cyrillic today.');
    },
    async anna() {
      if (flag('huntDone')) { await say('anna', 'You found them ALL! I am going to be an empress. Or an engineer. Maybe both.'); return; }
      if (flag('huntStarted')) { await say('anna', `You have found ${api.inventionsFound()} of 5! Use the radar. More bars means closer!`); return; }
      marker('anna', null);
      await say('anna', 'Hello! I hid five Byzantine secrets around the city. Some are VERY secret. Can you find them all?');
      await astro('Last treasure hunt of Level 1. Make it count. Radar on.');
      flag('huntStarted', true);
      api.startHunt();
    },
  };
}

export const QUIZ1 = {
  title: 'Constantinople Round 1 · Byzantium',
  subtitle: 'Live from the Hippodrome, 1203',
  time: 25,
  friend: { name: 'Master Nikolaos' },
  questions: [
    { q: 'The Byzantine Empire was...', options: [{ t: 'The eastern half of the Roman Empire, which survived after the west fell', ok: true }, { t: 'A Muslim caliphate that had conquered the old Roman lands of the eastern Mediterranean' }, { t: 'A kingdom founded by the Vikings' }, { t: 'A colony founded by Venice to protect its trade' }], why: 'Byzantines called themselves Romans. The empire lasted until 1453.' },
    { q: 'Why was Constantinople\'s location so important?', options: [{ t: 'It controlled the trade routes and straits between Europe and Asia', ok: true }, { t: 'It was the only large port in Europe on the coast of the Atlantic Ocean' }, { t: 'It was hidden in the mountains, where no enemy fleet could reach it' }, { t: 'It was close to the gold mines of Mali' }], why: 'It sat on the Bosporus, linking the Black Sea and the Mediterranean.' },
    { q: 'The Great Schism of 1054 split...', options: [{ t: 'Christianity into the Eastern Orthodox and Roman Catholic churches', ok: true }, { t: 'Islam into Sunni and Shia' }, { t: 'The Roman Empire into east and west' }, { t: 'The kingdom of England from France, starting the long Hundred Years\' War' }], why: 'Disputes over the {{pope|pope\'s}} authority and practices led to mutual excommunications.' },
    { q: 'Who built the Hagia Sophia in the 530s?', options: [{ t: 'Emperor Justinian', ok: true }, { t: 'Emperor Basil II' }, { t: 'Emperor Constantine the Great' }, { t: 'Pope Urban II' }], why: '{{justinian|Justinian}} also reconquered parts of the old western empire.' },
    { q: 'Justinian\'s Code is important because...', options: [{ t: 'It collected Roman law, which later influenced legal systems across Europe', ok: true }, { t: 'It was the first book printed in Europe' }, { t: 'It ended the Crusades by making peace between Christian and Muslim rulers' }, { t: 'It created the feudal system' }], why: 'Roman law was preserved and passed on through the Code.' },
    { q: 'What was "Greek fire"?', options: [{ t: 'A secret burning liquid the Byzantines used in sea battles', ok: true }, { t: 'A Greek religious festival held each spring in the capital' }, { t: 'A type of oven used to bake bread for the army on campaign' }, { t: 'A nickname for the emperor' }], why: 'It burned even on water, and its recipe is still unknown.' },
    { q: 'Byzantine Orthodox Christianity spread most strongly to...', options: [{ t: 'Kievan Rus\' and other Slavic peoples', ok: true }, { t: 'England and France' }, { t: 'The Anglo-Saxon kingdoms of England' }, { t: 'The Mongols of the Golden Horde' }], why: '{{rus|Kievan Rus\'}} converted around 988. Cyrillic letters came with it.' },
    { q: 'How did the Byzantine emperor relate to the Orthodox Church?', options: [{ t: 'He had strong authority over the church and saw himself as God\'s representative', ok: true }, { t: 'He took orders from the pope in Rome' }, { t: 'He had no religious role at all' }, { t: 'He was elected by a council of monks and could be removed by them at any time they chose' }], why: 'Church and state were closely joined in Byzantium.' },
  ],
};

export const QUIZ_FINAL = {
  title: 'Constantinople Grand Final',
  subtitle: 'Live from the Venetian quay, the Golden Horn',
  time: 30,
  friend: { name: 'Sir Gautier' },
  questions: [
    { q: 'Feudalism in Western Europe was a system in which...', options: [{ t: 'Lords gave land to vassals in return for loyalty and military service', ok: true }, { t: 'Merchants in each town elected the king and voted on all of his new taxes' }, { t: 'The state owned all land and paid everyone a salary' }, { t: 'Officials were chosen by exams' }], why: '{{feudalism|Feudalism}} spread power out among many lords.' },
    { q: 'Serfs were...', options: [{ t: 'Peasants tied to a lord\'s land, who owed labor and part of their harvest', ok: true }, { t: 'Knights who served the pope' }, { t: 'Merchants from Venice who had special trading rights in all Byzantine ports' }, { t: 'Enslaved soldiers who ruled Egypt' }], why: '{{serf|Serfs}} could not leave the {{manor}} without permission.' },
    { q: 'What happened in the Fourth Crusade in 1204?', options: [{ t: 'Crusaders sacked Christian Constantinople instead of going to Jerusalem', ok: true }, { t: 'Crusaders captured Jerusalem for the first time' }, { t: 'The Mongols captured Constantinople and ended the Byzantine Empire forever' }, { t: 'The Ottomans conquered Byzantium' }], why: 'The {{fourthcrusade|Fourth Crusade}} weakened Byzantium for good.' },
    { q: 'A major reason the Fourth Crusade went to Constantinople was...', options: [{ t: 'The crusaders owed Venice money, and were promised a reward to put a prince on the throne', ok: true }, { t: 'The pope ordered them to attack it' }, { t: 'Constantinople had become Muslim' }, { t: 'A storm blew the fleet off its course to Egypt' }], why: 'Money and politics, not just religion, drove the crusade. The pope actually condemned it.' },
    { q: 'In Western Europe, the Roman Catholic Church...', options: [{ t: 'Was a powerful, unifying force that owned land and kept learning alive in monasteries', ok: true }, { t: 'Had no political power at all' }, { t: 'Was controlled by the Byzantine emperor' }, { t: 'Used Greek in all its services' }], why: 'The church was Western Europe\'s most powerful institution.' },
    { q: 'The Magna Carta (1215) was important because it...', options: [{ t: 'Limited the power of the English king', ok: true }, { t: 'Started the First Crusade to Jerusalem' }, { t: 'United the kingdoms of Spain under one crown' }, { t: 'Created the Holy Roman Empire' }], why: 'An early step toward limits on royal power ({{magnacarta|Magna Carta}}).' },
    { q: 'The Reconquista was...', options: [{ t: 'The effort by Christian kingdoms to take Iberia back from Muslim rulers', ok: true }, { t: 'The Byzantine retaking of Constantinople' }, { t: 'A Mongol invasion of eastern Europe that reached Hungary and Poland in 1241' }, { t: 'A Viking voyage to North America' }], why: 'The {{reconquista|Reconquista}} ended in 1492 with the fall of Granada.' },
    { q: 'How were Jews often treated in medieval Western Europe?', options: [{ t: 'They faced restrictions, persecution and expulsions, such as from England in 1290', ok: true }, { t: 'They ruled most kingdoms' }, { t: 'They were made the official church' }, { t: 'They were required to join the Crusades' }], why: 'Religious minorities were often scapegoated, especially during crusades and crises.' },
    { source: { h: 'Source: Niketas Choniates, a Byzantine official who witnessed the sack of 1204 (paraphrased)', text: '"Even the Muslims, who took Jerusalem, were merciful compared with these men who carry the cross of Christ on their shoulders. They did not spare our churches, our holy things, or our people."' }, q: 'The source best shows...', options: [{ t: 'Deep Byzantine anger at the Latin crusaders, which widened the split between the churches', ok: true }, { t: 'Byzantine admiration for the crusaders' }, { t: 'That the crusaders were Muslims' }, { t: 'That the sack of 1204 was peaceful' }], why: 'The sack turned the {{schism|Schism}} into lasting bitterness between East and West.' },
    { source: { h: 'Same source', text: '"...these men who carry the cross of Christ on their shoulders..."' }, q: 'How might the author\'s point of view affect this account?', options: [{ t: 'As a Byzantine victim of the sack, he is likely to emphasize the crusaders\' cruelty', ok: true }, { t: 'As a Venetian merchant, he wants to praise the crusade' }, { t: 'He wrote 500 years later, so he did not know what happened' }, { t: 'As a crusader, he is boasting about the victory' }], why: 'Sourcing: point of view. A Venetian or crusader writer would tell the story very differently.' },
  ],
};

export function journal(state) {
  const f = state.flags;
  return [
    { done: f.mosaicDone, started: true, name: 'Big puzzle: Hagia Sophia Mosaic', hint: 'Master Nikolaos, outside the Hagia Sophia.', game: 'mosaic' },
    { done: f.quiz1Done, started: f.mosaicDone, name: 'Game show: Constantinople Round 1', hint: f.mosaicDone ? 'Announcer Leo, at the Hippodrome gates.' : 'Locked.', game: 'quiz1' },
    { done: f.manorDone, started: f.quiz1Done, name: 'Big puzzle: The Manor Fields', hint: f.quiz1Done ? 'Sir Gautier, on the harbor quay (north).' : 'Locked.', game: 'manor' },
    { done: f.finalDone, started: f.manorDone, name: 'Game show: Constantinople Grand Final', hint: f.manorDone ? 'Doge Enrico Dandolo, on the quay.' : 'Locked.', game: 'final' },
  ];
}
export const RESULTS = [['mosaic', 'Hagia Sophia Mosaic'], ['quiz1', 'Time Trivia Round 1'], ['manor', 'The Manor Fields'], ['final', 'Grand Final']];
export const LEARNED = 'The {{byzantine|Byzantine Empire}}, the surviving eastern Roman Empire, ruled from {{constantinople|Constantinople}}, a hub of trade between Europe and Asia. Its {{orthodox|Orthodox Church}} split from the {{catholic|Roman Catholic Church}} in the {{schism|Great Schism}} of 1054, and it spread Orthodoxy to {{rus|Kievan Rus\'}}. In Western Europe, {{feudalism}} linked lords and {{vassal|vassals}}, {{serf|serfs}} worked {{manor|manors}}, and the Catholic Church held great power. The {{crusades|Crusades}} went wrong in 1204, when the {{fourthcrusade|Fourth Crusade}}, in debt to {{venice|Venice}}, sacked Constantinople.';

export const INVENTIONS = [
  { id: 'greekfire', name: 'Greek fire', ic: '🔥', pos: [-26, -15.4], text: 'A liquid fire sprayed from tubes on warships. It kept burning on water. The formula was a state secret, so well kept that it is still lost today.' },
  { id: 'dome', name: 'The floating dome', ic: '⛪', pos: [22, -15.4], text: 'Hagia Sophia\'s builders used pendentives, curved triangles, to set a huge round dome on a square base. Later Ottoman mosques copied the idea.' },
  { id: 'silk', name: 'Byzantine silk', ic: '🧵', pos: [-25.6, 22.6], text: 'Silkworm eggs were reportedly smuggled from Asia in the 550s. Byzantine silk, especially imperial purple, became a powerful diplomatic gift.' },
  { id: 'coin', name: 'The gold coin', ic: '🪙', pos: [25.4, 24.6], text: 'Byzantine gold coins, the solidus and later the hyperpyron, were trusted from England to India: the "dollar of the Middle Ages".' },
  { id: 'code', name: 'Justinian\'s Code', ic: '⚖️', pos: [-12, -15.6], text: 'Justinian\'s lawyers gathered centuries of Roman law into one code. Rediscovered in Western Europe around 1100, it still shapes legal systems today.' },
];
export const HUNT_HINT = 'Little Anna, near the south end of the main street.';
export const HUNT_DONE = { artifact: ['Byzantine secrets', 'Greek fire, a floating dome, silk, gold coins and a law code. A thousand years of Roman know-how.'], kid: 'anna', bubble: 'All five! Little Anna will want to hear about this. Go and tell her.' };
