// Level 6 · City 1: Canton (Guangzhou), Qing China, June 1839
// AP World History: Modern, Topics 6.1 Rationales for Imperialism and 6.5 Economic Imperialism (the Opium Wars),
// with links back to the Canton System and the silver trade.
// Structure: opening film → 2 big puzzles (Tea for Silver, Lin Zexu's Trenches) + 2 game shows, plus the hunt.
import { buildCanton } from './canton-world.js';
import { teaForSilver, linTrenches } from '../puzzles27.js';
import { quizShow } from '../quizshow.js';

export const buildWorld = buildCanton;
export const MUSIC = { intro: 'audio/music/canton-intro.mp3', walk: 'audio/music/canton-walk.mp3' };
export const VOICES = { howqua: 180, host: 470, guan: 200, lin: 210, elliot: 240, hunter: 300, porter: 230, mei: 520 };
export const LOWER = ['cantonsystem', 'cohong', 'opium', 'eic'];
export const NEXT = null;
export const START_HINT = 'The <b>!</b> marks your mission. Howqua, the great Hong merchant, is outside his hall on the west side.';
export const GAMES = { tea: p => teaForSilver(p), trench: p => linTrenches(p), quiz1: () => quizShow(QUIZ1), final: () => quizShow(QUIZ_FINAL) };
export const GAME_NAMES = { tea: 'Tea for Silver', trench: 'Lin Zexu\'s Trenches', quiz1: 'Time Trivia: Canton Round 1', final: 'Time Trivia: Canton Grand Final' };

export const WARDROBE = [
  { id: 'tanka', name: 'Tanka boat family', note: 'A cotton jacket and a wide bamboo hat. The Tanka lived their whole lives on boats on the Pearl River, ferrying goods and people, and were looked down on by people on land.', boy: { shirt: 0x3d5a7a, pants: 0x2a3a4a, belt: 0x1b1b1b, hat: 'traveller', hatColor: 0xd8c08a, hair: 'braids' }, girl: { shirt: 0x3d5a7a, pants: 0x2a3a4a, belt: 0x1b1b1b, hat: 'traveller', hatColor: 0xd8c08a, hair: 'braids' } },
  { id: 'mandarin', name: 'Qing official', note: 'A dark robe with a rank badge, a hat with a colored button on top, and the queue braid that Qing law required of all men.', boy: { shirt: 0x1f2a4a, pants: 0x1a1a2a, robe: true, belt: 0xd4a017, hat: 'scholar', hatColor: 0x1b1b1b, hair: 'braids' }, girl: { shirt: 0x1f2a4a, pants: 0x1a1a2a, robe: true, belt: 0xd4a017, hat: 'scholar', hatColor: 0x1b1b1b } },
  { id: 'trader', name: 'Foreign trader', note: 'A frock coat and top hat in the steaming heat. Foreign merchants could only live in the Factories, only in the trading season, and could not bring their wives.', boy: { shirt: 0x1b1b1b, pants: 0xe8e2d4, belt: 0x1b1b1b, hat: 'cap', hatColor: 0x1b1b1b }, girl: { shirt: 0x2a3a5a, pants: 0x2a3a5a, robe: true, belt: 0xe8e2d4, hat: 'none', hair: 'bun' } },
];

export const LEVEL = {
  id: 'L6-canton',
  title: 'Level 6 · Consequences of Industrialization',
  place: 'Canton (Guangzhou), Qing China · June 1839',
  currency: { name: 'taels', label: 'Silver taels', glyph: '両', note: 'The tael, a weight of silver, not a coin. Much of China\'s silver came from Spanish America, as you saw in Potosí and Manila. Now it is flowing out again, to pay for opium.', rate: 1.4 },
  start: { x: 0, z: 19 },
  artifactsTotal: 5,
  cityName: 'Canton',
};

export const GLOSSARY = {
  'cantonsystem': { term: 'Canton System', def: 'From 1757 the Qing let European traders do business only at Canton, only through licensed Chinese merchants, and only in the trading season.', vi: 'hệ thống Quảng Châu (Nhất khẩu thông thương)' },
  'cohong': { term: 'Cohong', def: 'The guild of licensed Chinese merchants (Hong merchants) who alone could trade with foreigners at Canton, and who answered to Qing officials for their behavior.', vi: 'Công hành (thương nhân Thập Tam Hành)' },
  'opium': { term: 'Opium', def: 'An addictive drug made from poppies. British merchants shipped it from India to China, where it was illegal, to pay for tea.', vi: 'thuốc phiện' },
  'eic': { term: 'East India Company', def: 'The British trading company that ruled much of India. It grew and sold the opium that private traders smuggled into China.', vi: 'Công ty Đông Ấn Anh' },
  'linzexu': { term: 'Lin Zexu', def: 'The upright Qing official sent to Canton in 1839 to end the opium trade. He seized and destroyed over 20,000 chests of opium.', vi: 'Lâm Tắc Từ' },
  'opiumwar': { term: 'Opium Wars', def: 'Wars between Britain (later with France) and Qing China in 1839 to 1842 and 1856 to 1860. Britain\'s industrial navy won both, forcing China to open to trade.', vi: 'Chiến tranh Nha phiến' },
  'nanjing': { term: 'Treaty of Nanjing (1842)', def: 'Ended the First Opium War. China gave Hong Kong to Britain, opened five ports to trade, paid a huge indemnity and ended the Cohong system.', vi: 'Hiệp ước Nam Kinh' },
  'unequal': { term: 'Unequal treaties', def: 'Treaties forced on China, Japan and others by stronger industrial powers, giving foreigners trade rights, low tariffs and extraterritoriality.', vi: 'các hiệp ước bất bình đẳng' },
  'extraterritoriality': { term: 'Extraterritoriality', def: 'The right of foreigners to be tried by their own country\'s courts, not local ones, even for crimes committed in China.', vi: 'đặc quyền ngoại giao (trị ngoại pháp quyền)' },
  'economicimp': { term: 'Economic imperialism', def: 'When powerful states control another country\'s economy and trade without fully ruling it as a colony, as Britain did in China.', vi: 'chủ nghĩa đế quốc kinh tế' },
  'selfstrength': { term: 'Self-Strengthening Movement', def: 'Qing reforms from the 1860s to build modern arsenals, shipyards and schools while keeping Confucian values. It had limited success.', vi: 'Phong trào Tự cường' },
};

export const CAST = {
  howqua: { name: 'Howqua (Wu Bingjian)', title: 'Senior Hong merchant, one of the richest men in the world', look: { shirt: 0x6a2a3a, pants: 0x1a1a2a, robe: true, hat: 'scholar', hatColor: 0x1b1b1b, face: 'smile', belt: 0xd4a017, hair: 'braids' }, pos: [-16.2, 6.2], face: Math.PI / 2, marker: '!' },
  host: { name: 'Ah Mei', title: 'Tanka boatwoman, and game show host', look: { shirt: 0x3d5a7a, pants: 0x2a3a4a, robe: true, hat: 'traveller', hatColor: 0xd8c08a, face: 'grin', belt: 0xa8281c, hair: 'braids' }, pos: [0, -17], face: 0, marker: null },
  guan: { name: 'Admiral Guan Tianpei', title: 'Commander of the Humen forts', look: { shirt: 0x8a2a2a, pants: 0x1a1a2a, robe: true, hat: 'cap', hatColor: 0x1b1b1b, face: 'stern', belt: 0xd4a017, hair: 'braids' }, pos: [16.4, 0.6], face: -Math.PI / 2, marker: null },
  lin: { name: 'Commissioner Lin Zexu', title: 'Imperial Commissioner, sent by the Daoguang Emperor', look: { shirt: 0x1f2a4a, pants: 0x1a1a2a, robe: true, hat: 'scholar', hatColor: 0x1b1b1b, face: 'beard', belt: 0xa8281c, hair: 'braids' }, pos: [8, -9.4], face: 0, marker: null },
  elliot: { name: 'Captain Charles Elliot', title: 'British Superintendent of Trade', look: { shirt: 0x1f2a4a, pants: 0xe8e2d4, hat: 'cap', hatColor: 0x1b1b1b, face: 'stern', belt: 0xd4a017 }, pos: [-12.5, -10.6], face: 0, marker: null },
  hunter: { name: 'William Hunter', title: 'American clerk at the Factories', look: { shirt: 0x2a2a2a, pants: 0xe8e2d4, hat: 'cap', hatColor: 0x2a2a2a, face: 'smile', belt: 0x2a2a2a }, pos: [-3.6, -11], face: 0, marker: null },
  porter: { name: 'Ah Lok', title: 'Dock porter', look: { shirt: 0x8a7a5a, pants: 0x3a3a3a, hat: 'none', face: 'worried', belt: 0x5a4a3a, hair: 'braids' }, pos: [4.6, 7.5], face: -Math.PI / 2, marker: null },
  mei: { name: 'Xiao Hua', title: 'Curious kid', look: { shirt: 0xd4a017, pants: 0x2a3a5a, robe: true, hat: 'none', face: 'grin', hair: 'braids' }, pos: [-2.2, 17.4], face: 0, marker: '?' },
};

export const OBJECTIVE_START = 'Find Howqua, the Hong merchant, outside his hall on the west side.';

export const CINEMATIC = [
  { type: 'image', audio: 'audio/l6a/cine1.mp3', dur: 14.1, text: 'Canton, June 1839. For eighty years, Europeans have been allowed to trade in only one Chinese port: here, in a row of buildings called the Thirteen Factories.',
    imgs: [{ file: 'Hongs at Canton.jpg', kb: 'panRight', contain: true, bg: '#1b1b1b', credit: 'The Thirteen Factories at Canton, Chinese export painting, c. 1820. Public domain.' }] },
  { type: 'image', audio: 'audio/l6a/cine2.mp3', dur: 12.5, text: 'Britain wants Chinese tea, but China wants little that Britain makes. So British traders found something else to sell: opium, grown in British India and smuggled into China.',
    imgs: [{ file: 'Chinese opium smokers.jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'Chinese opium smokers, from The Chinese Empire Illustrated, 1858. Public domain.' }] },
  { type: 'image', audio: 'audio/l6a/cine3.mp3', dur: 13.9, text: 'Millions are now addicted, and silver is flowing out of China. The emperor has sent an upright official, Lin Zexu, to stop the trade. He has seized twenty thousand chests of opium.',
    imgs: [{ file: '-Portrait of Lin Zexu (cropped ).jpeg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'Lin Zexu, by Lam Qua, 19th century. Public domain.' }] },
  { type: 'image', audio: 'audio/l6a/cine4.mp3', dur: 12.3, text: 'Britain will answer with steamships and cannon. The Opium War is coming, and with it a century that many Chinese still call the century of humiliation.',
    imgs: [{ file: 'Destroying Chinese war junks, by E. Duncan (1843).jpg', kb: 'panRight', contain: true, bg: '#1b1b1b', credit: 'The steamship Nemesis destroying Chinese war junks, January 1841, by Edward Duncan, 1843. Public domain.' }] },
  { type: 'game', audio: 'audio/l6a/cine5.mp3', dur: 4.3, text: 'Welcome to Canton, the edge of two worlds.',
    from: [0, 26, 44], to: [0, 9, 30], look: [0, 1, 19], lookTo: [0, 1, 19] },
];

export const INTRO = [
  { title: 'Welcome to Canton', body: 'Tap <span class="term" data-k="cantonsystem">underlined words</span> for definitions and the Vietnamese.<br><br>The money here is the silver <b>tael</b>, a weight of silver rather than a coin.', astro: 'Level 6: what the new industrial powers did with their factories, steamships and guns. We start in China, the richest empire you have visited, at the moment it collides with industrial Britain. This city deals with addiction, so I will be serious when it comes up.' },
];

export function quests(api) {
  const { say, astro, flag, artifact, objective, marker, portal, play } = api;
  return {
    async howqua() {
      if (flag('teaDone')) { await say('howqua', 'The books balance, for now. Go and find Ah Mei by the river steps. Her boat hears every rumor in Canton.'); return; }
      if (api.progressOf('tea')) await say('howqua', 'Back to the ledgers? Good.');
      else {
        await say('howqua', 'Welcome. I am Wu Bingjian, but the foreigners call me Howqua. I lead the Cohong, the merchants the emperor allows to trade with the barbarians. For a hundred years the foreigners paid us in silver for tea. Now the silver flows the other way. Help me balance my ledgers.');
        await astro('Under the {{cantonsystem|Canton System}}, all European trade went through licensed {{cohong|Cohong}} merchants like Howqua. He was so rich that American traders called him the richest man in the world, and he invested in American railways.');
        await astro('The Takuzu puzzle, with tea and silver. Each row and column needs the same number of each, never three in a row.');
      }
      const r = await play('tea');
      if (r.exited) { await say('howqua', 'Go. The tea will keep. The silver will not.'); return; }
      flag('teaDone', true); marker('howqua', null);
      artifact('A chest of tea', 'A wooden chest of black tea from Fujian. By 1800 the East India Company bought millions of pounds of tea a year at Canton, and the British government taxed every leaf.');
      await say('howqua', 'Excellent. Take a chest of my best tea. Now go and see Ah Mei by the river steps, between the factories.');
      objective('Find Ah Mei, the boatwoman, by the river steps (north).');
      marker('host', '!');
    },
    async host() {
      if (flag('teaDone') && !flag('quiz1Done')) {
        await say('host', 'Aiya, a customer! Mandarins, barbarians and smugglers, everyone rides in my boat! Sit down, sit down. Welcome to Astro\'s Time Trivia, on the water!');
        const r = await play('quiz1');
        if (r.exited) { await say('host', 'Leaving already? The tide waits for no one!'); return; }
        flag('quiz1Done', true); marker('host', null);
        artifact('A bamboo hat', 'A wide Tanka boatwoman\'s hat. Whole families lived on the Pearl River on boats like Ah Mei\'s.');
        await say('host', 'Very good! Admiral Guan is at the lime trenches on the east side, working for Commissioner Lin. He needs strong backs and clever heads.');
        objective('Find Admiral Guan Tianpei at the lime trenches (east).');
        marker('guan', '!');
        return;
      }
      await say('host', 'The smuggling boats are called "fast crabs" and "scrambling dragons". Fifty oars! The navy never catches them. Some officers are paid not to.');
    },
    async guan() {
      if (flag('trenchDone')) { await say('guan', 'It is done. Commissioner Lin wants to see you, in the square in front of the factories.'); return; }
      if (!flag('quiz1Done')) { await say('guan', 'Guan Tianpei. I command the forts at Humen. I am busy. Later.'); return; }
      if (api.progressOf('trench')) await say('guan', 'Back to the trenches. Good.');
      else {
        await say('guan', 'Admiral Guan Tianpei. Commissioner Lin has ordered every chest of foreign opium destroyed. Not burned: broken up, mixed with salt and lime in these trenches, and flushed into the sea. Help my men push the chests into the trenches.');
        await astro('This really happened at Humen, from 3 to 25 June 1839: over 20,000 chests, about 1,200 tons. Lin even wrote a poem apologizing to the sea spirits for polluting the water. And this is the Sokoban puzzle from Potosí: push, never pull.');
      }
      const r = await play('trench');
      if (r.exited) { await say('guan', 'Rest. There are many chests.'); return; }
      flag('trenchDone', true); marker('guan', null);
      artifact('A handful of lime', 'Quicklime, used to break down the opium in the trenches at Humen.');
      await say('guan', 'Every chest destroyed. Go to Commissioner Lin, in the square. And pray the British do not answer with cannon. I have seen their ships.');
      await astro('Admiral Guan died defending the Humen forts against the British in 1841. His forts\' old cannon were no match for the Royal Navy.');
      objective('Meet Commissioner Lin Zexu in the square (north).');
      marker('lin', '!');
    },
    async lin() {
      if (flag('finalDone')) { await say('lin', 'Go. I will do my duty, whatever it costs me.'); return; }
      if (!flag('trenchDone')) { await say('lin', 'Lin Zexu, Imperial Commissioner. The opium must be destroyed first.'); return; }
      if (!flag('lTalked')) {
        flag('lTalked', true);
        await say('lin', 'I am Lin Zexu. The emperor sent me to cut the root of this poison. I have written to the Queen of England: your country forbids opium at home, so how can you sell it to my people? Where is your conscience?');
        await astro('{{linzexu|Lin}} really wrote that letter, and in March 1839 he blockaded the Factories until the foreigners gave up their opium. Captain Elliot made the British merchants hand it over by promising that the British government would pay them back. That promise helped turn a smuggling dispute into a war.');
        await astro('Serious note: the {{opiumwar|Opium War}} that followed was a war to keep a drug trade open. Britain won with steamships and modern guns. The {{nanjing|Treaty of Nanjing}} in 1842 took Hong Kong and opened five ports. Lin was blamed and exiled to the far west of China.');
        await say('lin', 'Now. Show me that you understand what is happening to my country.');
      }
      const r = await play('final');
      if (r.exited) { await say('lin', 'Go, then.'); return; }
      flag('finalDone', true); marker('lin', null);
      artifact('Lin\'s letter to Queen Victoria', 'A copy of Lin Zexu\'s 1839 letter asking the Queen to stop the opium trade. It was printed in The Times, but there is no record that she ever read it.');
      await astro('Canton complete. China was not colonized, but it lost control of its own trade: {{economicimp|economic imperialism}}. Next stop is Japan, which watched all this and decided to change itself fast. The portal is south.');
      objective('Walk south to the time portal.');
      portal();
    },
    async elliot() {
      await say('elliot', 'Captain Charles Elliot, Royal Navy. I dislike this opium trade, frankly. But Commissioner Lin has imprisoned British subjects in their factories. That, Her Majesty\'s government will not accept.');
      await astro('Elliot privately called the opium trade a disgrace, yet his promise of compensation committed Britain to the merchants. In Parliament, a young William Gladstone said he had never known a war "more unjust in its origin".');
    },
    async hunter() {
      await say('hunter', 'William Hunter, from New York. I came here as a boy to learn Chinese. Americans trade opium too, you know, from Turkey. Everyone pretends not to. And the Hong merchants are the most honest men I have ever dealt with.');
      await astro('American firms like Russell and Company also smuggled opium, though less than the British. Some fortunes made in this trade later helped build American railways and universities.');
    },
    async porter() {
      await say('porter', 'Ah Lok. I carry chests at the docks. Opium chests, tea chests. My brother smoked opium to forget the pain in his back. Then he could not stop. He sold his boat. Then his tools. Now he does not work at all.');
      await astro('No jokes here. By the 1830s millions of people in China used {{opium|opium}}, from officials and soldiers to laborers like Ah Lok\'s brother. Addiction ruined families and drained silver from the economy. That is why the emperor sent Lin.');
    },
    async mei() {
      if (flag('huntDone')) { await say('mei', 'You found them all! When I grow up I will be a Hong merchant. Or an admiral.'); return; }
      if (flag('huntStarted')) { await say('mei', `You have found ${api.inventionsFound()} of 5! Use the radar. More bars means closer!`); return; }
      marker('mei', null);
      await say('mei', 'Ni hao! Five strange things from the Factories have been dropped all over Canton. Will you help me find them before the soldiers do?');
      await astro('Radar on. Five objects from the meeting of two worlds.');
      flag('huntStarted', true);
      api.startHunt();
    },
  };
}

export const QUIZ1 = {
  title: 'Canton Round 1 · The Canton System',
  subtitle: 'Live from a sampan on the Pearl River, 1839',
  time: 25,
  friend: { name: 'Howqua' },
  questions: [
    { q: 'Under the Canton System, where could European merchants trade in China?', options: [{ t: 'Only at Canton, through licensed Chinese merchants', ok: true }, { t: 'In any Chinese city they liked, as long as they paid a tax' }, { t: 'Only in Beijing, at the emperor\'s court' }, { t: 'Nowhere, because all trade was banned' }], why: 'The {{cantonsystem|Canton System}}, from 1757.' },
    { q: 'What did British buyers want most from China?', options: [{ t: 'Tea', ok: true }, { t: 'Cotton cloth' }, { t: 'Opium' }, { t: 'Iron' }], why: 'Britain drank Chinese tea; China bought little British cloth.' },
    { q: 'Before opium, how did Europeans mostly pay for Chinese goods?', options: [{ t: 'With silver, much of it from Spanish America', ok: true }, { t: 'With wool and woollen cloth from English mills' }, { t: 'With gold from West Africa and the Americas' }, { t: 'With paper money from London' }], why: 'Potosí silver again!' },
    { q: 'Who were the Cohong?', options: [{ t: 'Licensed Chinese merchants who alone could trade with foreigners', ok: true }, { t: 'British warships stationed at Canton' }, { t: 'Qing soldiers who guarded the coast' }, { t: 'Opium smugglers from India who sold to Chinese dealers on the coast' }], why: 'The {{cohong|Cohong}}, led by men like Howqua.' },
    { q: 'Where was most of the opium sold in China grown?', options: [{ t: 'In British India', ok: true }, { t: 'In southern China' }, { t: 'In Britain itself' }, { t: 'In Spanish America' }], why: 'The {{eic|East India Company}} grew it in Bengal.' },
    { q: 'Why did opium change the balance of trade?', options: [{ t: 'China now paid out silver for opium instead of receiving silver for tea', ok: true }, { t: 'Britain stopped buying tea, so China lost its most valuable export market' }, { t: 'China started buying British factories' }, { t: 'Opium was cheaper than tea' }], why: 'Silver began to flow out of China.' },
    { q: 'Was opium legal in Qing China in 1839?', options: [{ t: 'No, the emperor had banned it, so it was smuggled', ok: true }, { t: 'Yes, and the emperor taxed it at the port of Canton' }, { t: 'Only in Canton, where foreigners were allowed to smoke it' }, { t: 'Only for foreigners, who could buy it from Chinese dealers' }], why: 'It was banned from 1729 for smoking and 1796 for import.' },
    { q: 'Who did the Daoguang Emperor send to stop the opium trade?', options: [{ t: 'Lin Zexu', ok: true }, { t: 'Zheng He' }, { t: 'Howqua' }, { t: 'The Kangxi Emperor' }], why: '{{linzexu|Lin Zexu}}, 1839.' },
  ],
};

export const QUIZ_FINAL = {
  title: 'Canton Grand Final · The Opium War',
  subtitle: 'Live from the square of the Thirteen Factories',
  time: 30,
  friend: { name: 'William Hunter' },
  questions: [
    { q: 'Which BEST explains why Britain won the First Opium War?', options: [{ t: 'Industrial technology: steamships, modern cannon and rifles', ok: true }, { t: 'A much larger army than China' }, { t: 'Help from the Mughal Empire, which sent troops by sea from India' }, { t: 'China refused to fight back' }], why: 'Industrialization changed the balance of power.' },
    { q: 'What did China give up in the Treaty of Nanjing (1842)?', options: [{ t: 'Hong Kong, five open ports and a large indemnity', ok: true }, { t: 'Beijing and the Forbidden City' }, { t: 'All of its silver mines and half of its tea farms' }, { t: 'Its emperor, who was replaced' }], why: 'The {{nanjing|Treaty of Nanjing}}.' },
    { q: 'What was extraterritoriality?', options: [{ t: 'Foreigners in China were tried in their own countries\' courts', ok: true }, { t: 'Chinese merchants could trade abroad freely' }, { t: 'Chinese merchants could trade abroad freely in any foreign country they chose' }, { t: 'Foreigners had to obey Chinese law strictly' }], why: '{{extraterritoriality|Extraterritoriality}}, an unequal treaty right.' },
    { q: 'Why are these called "unequal treaties"?', options: [{ t: 'They were forced on China and gave foreigners rights China did not get', ok: true }, { t: 'They gave China more land than Britain' }, { t: 'They were signed by unequal numbers of people' }, { t: 'They only lasted one year' }], why: '{{unequal|Unequal treaties}}.' },
    { q: 'China in the 1800s is an example of...', options: [{ t: 'Economic imperialism: control of trade without full colonial rule', ok: true }, { t: 'A settler colony like Australia' }, { t: 'A Spanish viceroyalty ruled by a governor sent out from Europe to collect silver' }, { t: 'A country that was never affected by imperialism' }], why: '{{economicimp|Economic imperialism}}.' },
    { q: 'How did the Qing respond after defeats by Western powers?', options: [{ t: 'The Self-Strengthening Movement built arsenals and shipyards', ok: true }, { t: 'They became a British colony, ruled by a governor in Canton' }, { t: 'They converted to Christianity' }, { t: 'They abolished the emperor and created a republic at once' }], why: 'The {{selfstrength|Self-Strengthening Movement}}, from the 1860s.' },
    { q: 'Which rebellion shook the Qing from 1850 to 1864, killing millions?', options: [{ t: 'The Taiping Rebellion', ok: true }, { t: 'The Boxer Rebellion' }, { t: 'The Haitian Revolution' }, { t: 'The Sepoy Rebellion' }], why: 'Led by Hong Xiuquan, who believed he was Jesus\'s brother.' },
    { q: 'How did industrialization in Britain help cause the Opium War? (Unit 5 link)', options: [{ t: 'Britain sought markets and had the steam-powered navy to force them open', ok: true }, { t: 'British factories needed Chinese opium' }, { t: 'Britain wanted to stop China industrializing first' }, { t: 'It did not, the war was about religion' }], why: 'Manchester meets Canton.' },
    { source: { h: 'Source: Lin Zexu, letter to Queen Victoria, 1839 (paraphrased)', text: '"Suppose people from another country carried opium to England and tempted your people to buy and smoke it. Surely your honorable ruler would deeply hate it... Where is your conscience?"' }, q: 'What is Lin\'s main argument?', options: [{ t: 'Britain should not sell China a drug it would not allow at home', ok: true }, { t: 'China wants to buy more opium from Britain' }, { t: 'England should start growing tea' }, { t: 'Opium is good for trade, and both countries should profit from it' }], why: 'An appeal to fairness and morality.' },
    { source: { h: 'Same source', text: '"Where is your conscience?"' }, q: 'A historian would find this letter MOST useful for understanding...', options: [{ t: 'How Qing officials viewed the morality of the opium trade', ok: true }, { t: 'How many chests of opium were sold' }, { t: 'British public opinion about the war in 1839 and 1840' }, { t: 'The daily life of opium smokers' }], why: 'Sourcing: the author\'s point of view and purpose.' },
  ],
};

export function journal(state) {
  const f = state.flags;
  return [
    { done: f.teaDone, started: true, name: 'Big puzzle: Tea for Silver', hint: 'Howqua, outside his hall (west).', game: 'tea' },
    { done: f.quiz1Done, started: f.teaDone, name: 'Game show: Canton Round 1', hint: f.teaDone ? 'Ah Mei, by the river steps (north).' : 'Locked.', game: 'quiz1' },
    { done: f.trenchDone, started: f.quiz1Done, name: 'Big puzzle: Lin Zexu\'s Trenches', hint: f.quiz1Done ? 'Admiral Guan, at the lime trenches (east).' : 'Locked.', game: 'trench' },
    { done: f.finalDone, started: f.trenchDone, name: 'Game show: Canton Grand Final', hint: f.trenchDone ? 'Commissioner Lin, in the square.' : 'Locked.', game: 'final' },
  ];
}
export const RESULTS = [['tea', 'Tea for Silver'], ['quiz1', 'Time Trivia Round 1'], ['trench', 'Lin Zexu\'s Trenches'], ['final', 'Canton Grand Final']];
export const LEARNED = 'Under the {{cantonsystem|Canton System}}, Europeans traded only at Canton through the {{cohong|Cohong}}, paying silver for tea. To reverse the flow, the {{eic|East India Company}} grew {{opium|opium}} in India for smugglers. When {{linzexu|Lin Zexu}} destroyed 20,000 chests in 1839, industrial Britain went to war. The {{nanjing|Treaty of Nanjing}} and other {{unequal|unequal treaties}} opened ports and gave foreigners {{extraterritoriality|extraterritoriality}}: {{economicimp|economic imperialism}}. The Qing answered with the {{selfstrength|Self-Strengthening Movement}}.';

export const INVENTIONS = [
  { id: 'sycee', name: 'A silver sycee', ic: '🪙', pos: [-24, 10], text: 'A boat-shaped ingot of silver, weighed in taels. China\'s economy ran on silver, and opium was draining it away.' },
  { id: 'clipper', name: 'An opium clipper model', ic: '⛵', pos: [24, -8], text: 'Fast, sleek clipper ships raced opium from India to China against the monsoon. Speed meant profit.' },
  { id: 'letter', name: 'Lin\'s letter', ic: '📜', pos: [-6, 13.5], text: 'Lin Zexu\'s letter to Queen Victoria, 1839. It was published in Britain, but never answered.' },
  { id: 'teapot', name: 'A Yixing teapot', ic: '🫖', pos: [15.5, 12], text: 'A small clay teapot. Britain imported so much tea that the tax on it paid for a large share of the Royal Navy.' },
  { id: 'steam', name: 'A drawing of the Nemesis', ic: '🚢', pos: [0, -12.2], text: 'The Nemesis, an iron steamship with shallow draft, arrived in 1840 and sailed up rivers where no warship could go. Industrial power, aimed at China.' },
];
export const HUNT_HINT = 'Xiao Hua, near the portal path on the south side.';
export const HUNT_DONE = { artifact: ['Objects from the Factories', 'Silver, a ship, a letter, a teapot and a steamship: the whole story of the Opium War in five things.'], kid: 'mei', bubble: 'All five! Xiao Hua will want to see these. Go and tell her.' };
