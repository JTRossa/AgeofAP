// Level 6 · City 3: Calcutta (Kolkata), British India, November 1858
// AP World History: Modern, Topics 6.1 Rationales for Imperialism, 6.3 Indigenous Responses (the 1857 rebellion),
// 6.4 Global Economic Development (India as a supplier of raw materials).
// Structure: opening film → 2 big puzzles (Indigo Plots, The Hooghly Cargo) + 2 game shows, plus the hunt.
import { buildCalcutta } from './calcutta-world.js';
import { indigoPlots, hooghlyCargo } from '../puzzles29.js';
import { quizShow } from '../quizshow.js';

export const buildWorld = buildCalcutta;
export const MUSIC = { intro: 'audio/music/calcutta-intro.mp3', walk: 'audio/music/calcutta-walk.mp3' };
export const VOICES = { digambar: 200, host: 430, acland: 260, vidyasagar: 210, canning: 230, sepoy: 180, weaver: 190, tara: 510 };
export const LOWER = ['eic', 'rebellion', 'raj', 'indigo'];
export const NEXT = null;
export const START_HINT = 'The <b>!</b> marks your mission. Digambar Biswas, a peasant farmer, is by the indigo vats on the south-east side.';
export const GAMES = { plots: p => indigoPlots(p), cargo: p => hooghlyCargo(p), quiz1: () => quizShow(QUIZ1), final: () => quizShow(QUIZ_FINAL) };
export const GAME_NAMES = { plots: 'Indigo Plots', cargo: 'The Hooghly Cargo', quiz1: 'Time Trivia: Calcutta Round 1', final: 'Time Trivia: Calcutta Grand Final' };

export const WARDROBE = [
  { id: 'dhoti', name: 'Dhoti and chadar', note: 'A long white cotton cloth wrapped around the waist and legs, with a shawl over the shoulders: the everyday dress of Bengali men.', boy: { shirt: 0xf2ede0, pants: 0xf2ede0, robe: true, belt: 0xd8c08a, hat: 'none' }, girl: { shirt: 0xd4a017, pants: 0xa8281c, robe: true, belt: 0xd4a017, hat: 'none', hair: 'bun' } },
  { id: 'sepoy', name: 'Sepoy', note: 'A red coat and a turban: the uniform of Indian soldiers in the British army. Before 1857, sepoys outnumbered British soldiers in India about six to one.', boy: { shirt: 0xa8281c, pants: 0xf2ede0, belt: 0xf2ede0, hat: 'turban', hatColor: 0xf2ede0 }, girl: { shirt: 0xa8281c, pants: 0xf2ede0, belt: 0xf2ede0, hat: 'turban', hatColor: 0xf2ede0 } },
  { id: 'babu', name: 'Calcutta clerk', note: 'Western-educated Bengalis who worked in British offices were called "babus". Many became writers, reformers and, later, nationalists.', boy: { shirt: 0x2a2a2e, pants: 0xf2ede0, belt: 0x1b1b1b, hat: 'none' }, girl: { shirt: 0x6a2a5a, pants: 0x6a2a5a, robe: true, belt: 0xd4a017, hat: 'none', hair: 'bun' } },
];

export const LEVEL = {
  id: 'L6-calcutta',
  title: 'Level 6 · Consequences of Industrialization',
  place: 'Calcutta, British India · November 1858',
  currency: { name: 'rupees', label: 'Rupees', glyph: '₹', note: 'The silver rupee, first struck under the Mughals and kept by the East India Company. About two rupees bought one silver dollar.', rate: 0.45 },
  start: { x: 0, z: 19 },
  artifactsTotal: 5,
  cityName: 'Calcutta',
};

export const GLOSSARY = {
  'eic': { term: 'East India Company', def: 'A British trading company that conquered and ruled much of India from 1757 to 1858, with its own army of Indian soldiers.', vi: 'Công ty Đông Ấn Anh' },
  'rebellion': { term: 'Rebellion of 1857', def: 'A huge uprising against Company rule, begun by Indian soldiers (sepoys) and joined by princes and peasants. The British crushed it with great violence.', vi: 'Khởi nghĩa 1857 (Khởi nghĩa Sepoy)' },
  'raj': { term: 'British Raj', def: 'Direct rule of India by the British Crown, from 1858 to 1947, through a viceroy in Calcutta (later Delhi).', vi: 'thời kỳ Anh trực trị Ấn Độ (Raj)' },
  'indigo': { term: 'Indigo', def: 'A plant that makes blue dye. British planters forced Bengali peasants to grow it for the textile industry.', vi: 'cây chàm (lam)' },
  'sepoy': { term: 'Sepoys', def: 'Indian soldiers in the armies of the East India Company and later the British Indian Army.', vi: 'lính sepoy (lính Ấn trong quân Anh)' },
  'proclamation': { term: 'Queen\'s Proclamation (1858)', def: 'Queen Victoria\'s announcement that the Crown now ruled India, promising religious tolerance and equal treatment under the law.', vi: 'Tuyên cáo của Nữ hoàng 1858' },
  'deindustrial': { term: 'Deindustrialization', def: 'When a region\'s industries decline. Cheap British machine-made cloth ruined many of India\'s hand-weavers.', vi: 'phi công nghiệp hóa' },
  'rawmaterials': { term: 'Raw materials', def: 'Unprocessed goods like cotton, indigo, jute and tea, shipped from colonies to feed factories in industrial countries.', vi: 'nguyên liệu thô' },
  'inc': { term: 'Indian National Congress', def: 'A political party founded in 1885 by Western-educated Indians to seek a greater voice in government. It later led the movement for independence.', vi: 'Đảng Quốc đại Ấn Độ' },
};

export const CAST = {
  digambar: { name: 'Digambar Biswas', title: 'Peasant farmer from Nadia district', look: { shirt: 0xf2ede0, pants: 0xf2ede0, robe: true, hat: 'none', face: 'worried', belt: 0xd8c08a, skin: 0x8a5a3a }, pos: [13.5, 13.4], face: Math.PI, marker: '!' },
  host: { name: 'Lakshmi', title: 'Spice seller in Burrabazar, and game show host', look: { shirt: 0xd4a017, pants: 0xa8281c, robe: true, hat: 'none', face: 'grin', belt: 0x2f8a4a, hair: 'bun', skin: 0x8a5a3a }, pos: [-5.8, 0.5], face: Math.PI / 2, marker: null },
  acland: { name: 'George Acland', title: 'Founder of Bengal\'s first jute mill', look: { shirt: 0xf0ebe0, pants: 0xf0ebe0, hat: 'traveller', hatColor: 0xf0ebe0, face: 'smile', belt: 0x6b4423 }, pos: [-12, 11.4], face: Math.PI, marker: null },
  vidyasagar: { name: 'Ishwar Chandra Vidyasagar', title: 'Scholar, teacher and social reformer', look: { shirt: 0xf2ede0, pants: 0xf2ede0, robe: true, hat: 'none', face: 'smile', belt: 0xf2ede0, skin: 0x9a6a4a }, pos: [4, -5], face: 0, marker: null },
  canning: { name: 'Lord Canning', title: 'Governor-General, now the first Viceroy of India', look: { shirt: 0x1f2a4a, pants: 0xf0ebe0, hat: 'cap', hatColor: 0x1b1b1b, face: 'stern', belt: 0xd4a017 }, pos: [-3, -11.2], face: 0, marker: null },
  sepoy: { name: 'Subedar Ram Singh', title: 'Indian officer of the Bengal Army', look: { shirt: 0xa8281c, pants: 0xf2ede0, hat: 'turban', hatColor: 0xf2ede0, face: 'stern', belt: 0xf2ede0, skin: 0x8a5a3a }, pos: [14, -6], face: -Math.PI / 2, marker: null },
  weaver: { name: 'Haru Das', title: 'Hand-loom weaver', look: { shirt: 0xe8dcc0, pants: 0xe8dcc0, robe: true, hat: 'none', face: 'worried', belt: 0x6b4423, skin: 0x7a4a2a }, pos: [-3, 10], face: Math.PI / 2, marker: null },
  tara: { name: 'Tara', title: 'Curious kid', look: { shirt: 0xd4a017, pants: 0x2f8a4a, robe: true, hat: 'none', face: 'grin', hair: 'braids', skin: 0x8a5a3a }, pos: [-2.2, 17.4], face: 0, marker: '?' },
};

export const OBJECTIVE_START = 'Find Digambar Biswas, a peasant farmer, by the indigo vats (south-east).';

export const CINEMATIC = [
  { type: 'image', audio: 'audio/l6c/cine1.mp3', dur: 11.9, text: 'Calcutta, November 1858. For a hundred years a British trading company, the East India Company, has ruled much of India from this city.',
    imgs: [{ file: 'FraserCalcuttaGovernmentHouse.jpg', kb: 'panRight', contain: true, bg: '#1b1b1b', credit: 'Government House, Calcutta, engraving after James Baillie Fraser, 1819. Public domain.' }] },
  { type: 'image', audio: 'audio/l6c/cine2.mp3', dur: 13.2, text: 'Its army was made of Indian soldiers, called sepoys. In May 1857 they rose up, and princes, peasants and townspeople joined them across northern India.',
    imgs: [{ file: 'Group of sepoys at Lucknow.jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'Group of sepoys at Lucknow, Illustrated London News, October 1857. Public domain.' }] },
  { type: 'image', audio: 'audio/l6c/cine3.mp3', dur: 17.6, text: 'After more than a year of brutal fighting, with terrible killing on both sides, the British crushed the rebellion. British paintings showed it as a story of heroism. Indians remember it as their first war of independence.',
    imgs: [{ file: 'The Relief of Lucknow, 1857 by Thomas Jones Barker.jpg', kb: 'panRight', contain: true, bg: '#1b1b1b', credit: 'The Relief of Lucknow, 1857, by Thomas Jones Barker, 1859. A British view. Public domain.' }] },
  { type: 'game', audio: 'audio/l6c/cine4.mp3', dur: 10.5, text: 'Now the Company is gone. Queen Victoria rules India directly. And India\'s fields and workers are being reshaped to feed the factories of Britain.',
    from: [-30, 16, 10], to: [10, 14, -2], look: [2, 3, -16], lookTo: [2, 3, -14] },
  { type: 'game', audio: 'audio/l6c/cine5.mp3', dur: 4.4, text: 'Welcome to Calcutta, capital of British India.',
    from: [0, 26, 44], to: [0, 9, 30], look: [0, 1, 19], lookTo: [0, 1, 19] },
];

export const INTRO = [
  { title: 'Welcome to Calcutta', body: 'Tap <span class="term" data-k="raj">underlined words</span> for definitions and the Vietnamese.<br><br>The money here is the silver <b>rupee</b>.', astro: 'China kept its government but lost control of its trade. Japan reformed and stayed free. India is the third answer: direct colonial rule. Watch what the colony is for, and how Indians resisted and adapted. Parts of this city are about violence and hunger, and I will be serious about them.' },
];

export function quests(api) {
  const { say, astro, flag, artifact, objective, marker, portal, play } = api;
  return {
    async digambar() {
      if (flag('plotsDone')) { await say('digambar', 'Now we know exactly what they take. Go and see Lakshmi in the bazaar, on the west side. She hears everything.'); return; }
      if (api.progressOf('plots')) await say('digambar', 'Back to the fields? Good.');
      else {
        await say('digambar', 'Namaskar. Digambar Biswas, from Nadia. The English planters make us grow indigo on our best rice land, and pay us almost nothing. If we refuse, their men beat us. Help me map our village\'s plots, so we can prove what they take.');
        await astro('{{indigo|Indigo}} dye fed Britain\'s textile mills. In 1859, a year from now, Digambar and his brother Bishnu Charan led peasants who simply refused to plant it: the Indigo Revolt. It is the Shikaku puzzle from Mexico City: split the land into rectangles, one number each.');
      }
      const r = await play('plots');
      if (r.exited) { await say('digambar', 'Go. The fields will still be here.'); return; }
      flag('plotsDone', true); marker('digambar', null);
      artifact('A cake of indigo dye', 'A hard blue block of indigo, ready to ship to Britain\'s dye works. Planters\' profits came from paying peasants far less than the crop was worth.');
      await say('digambar', 'Thank you. Take this, and remember who made it. Now go to Lakshmi, in the bazaar on the west side.');
      objective('Find Lakshmi, the spice seller, in the bazaar (west).');
      marker('host', '!');
    },
    async host() {
      if (flag('plotsDone') && !flag('quiz1Done')) {
        await say('host', 'Turmeric! Cardamom! Gossip, free with every purchase! Sit, sit. You look like you need a quiz. Welcome to Astro\'s Time Trivia, Burrabazar edition!');
        const r = await play('quiz1');
        if (r.exited) { await say('host', 'Running off without paying? For shame!'); return; }
        flag('quiz1Done', true); marker('host', null);
        artifact('A twist of cardamom', 'Green cardamom from the south. India still traded in its own goods, even as the colonial economy turned toward raw materials for export.');
        await say('host', 'Shabash! Now, Mr. Acland, the jute man, is loading a ship by his warehouse on the river, south-west. He is always in a hurry.');
        objective('Find George Acland by the jute warehouse on the river (south-west).');
        marker('acland', '!');
        return;
      }
      await say('host', 'They say the Queen in London owns us now, not the Company. My cousin asked: does the Queen also want our taxes? Of course she does.');
    },
    async acland() {
      if (flag('cargoDone')) { await say('acland', 'She sails on the tide. Pandit Vidyasagar is on the Maidan, in front of Government House. Clever man. Go and see him.'); return; }
      if (!flag('quiz1Done')) { await say('acland', 'George Acland. Busy, busy. Later.'); return; }
      if (api.progressOf('cargo')) await say('acland', 'Back to the hold? Good.');
      else {
        await say('acland', 'George Acland. In 1855 I built the first jute mill in Bengal, at Rishra, up the river. Jute, cotton, indigo, tea, saltpetre: India grows it, Britain makes it into things. Help me load this steamer for London.');
        await astro('India was turned into a supplier of {{rawmaterials|raw materials}} for British industry. The knapsack puzzle from Isfahan: the best value that fits in the hold.');
      }
      const r = await play('cargo');
      if (r.exited) { await say('acland', 'Go on, then. The tide will not wait long.'); return; }
      flag('cargoDone', true); marker('acland', null);
      artifact('A jute sack', 'A rough sack woven from Bengal jute. Calcutta\'s mills soon made most of the world\'s sacks, for grain, coffee and cotton.');
      await say('acland', 'Capital! Now go and see Pandit Vidyasagar on the Maidan. He thinks India should change itself. Interesting fellow.');
      objective('Meet Ishwar Chandra Vidyasagar on the Maidan (north).');
      marker('vidyasagar', '!');
    },
    async vidyasagar() {
      if (flag('finalDone')) { await say('vidyasagar', 'Go and learn. Education is the one thing no one can take from you.'); return; }
      if (!flag('cargoDone')) { await say('vidyasagar', 'Ishwar Chandra Vidyasagar. I am preparing my lessons. Later.'); return; }
      if (!flag('vTalked')) {
        flag('vTalked', true);
        await say('vidyasagar', 'Ishwar Chandra Vidyasagar, of Sanskrit College. I fought for the law of 1856 that lets Hindu widows remarry, and I open schools for girls. India must reform itself, using our own learning and the best of the West.');
        await astro('Vidyasagar was part of the Bengal Renaissance, when Western-educated Indians in Calcutta debated religion, caste and the rights of women. Their children founded the {{inc|Indian National Congress}} in 1885, which would lead India to independence in 1947.');
        await astro('Serious note: the British crushed the {{rebellion|1857 rebellion}} with mass executions and burned villages; rebels had killed British women and children at Kanpur. Afterwards Britain ended the Company and ruled directly. And under the {{raj|Raj}}, famines in 1876 to 1878 and 1896 to 1900 killed millions, while grain was still exported.');
        await say('vidyasagar', 'Now. Show me that you understand what has happened to India.');
      }
      const r = await play('final');
      if (r.exited) { await say('vidyasagar', 'Go, then.'); return; }
      flag('finalDone', true); marker('vidyasagar', null);
      artifact('A Bengali primer', 'Barnaparichay, Vidyasagar\'s 1855 primer for learning the Bengali alphabet. Bengali children still learn from it today.');
      await astro('Calcutta complete. Britain ruled India directly and reshaped its economy around British industry, and Indians answered with rebellion, then reform, then nationalism. Next: southern Africa, and the scramble for its diamonds. The portal is south.');
      objective('Walk south to the time portal.');
      portal();
    },
    async canning() {
      await say('canning', 'Lord Canning, Viceroy of India. The Queen\'s Proclamation has been read: the Company is abolished, and Her Majesty promises not to interfere in her Indian subjects\' religions. We shall rule more carefully now.');
      await astro('The {{proclamation|Queen\'s Proclamation}} also promised equal access to government jobs. In practice, the top of the Indian Civil Service stayed almost entirely British for decades.');
    },
    async sepoy() {
      await say('sepoy', 'Subedar Ram Singh. Thirty years I served the Company. Then they gave us cartridges greased, men said, with cow and pig fat, which we had to bite. Hindu and Muslim both were insulted. My regiment rose. I did not. I am still not sure who was right.');
      await astro('The greased cartridges were the spark. The deeper causes were British land seizures, taxes, the annexation of Indian states and fear of forced conversion. After 1857 the British recruited more from groups they called "martial races" and kept artillery in British hands.');
    },
    async weaver() {
      await say('weaver', 'Haru Das. My grandfather wove muslin so fine you could pull a whole sari through a ring. Now the market is full of cheap cloth from Manchester, made by machines. I weave less every year.');
      await astro('No jokes. This is {{deindustrial|deindustrialization}}: India went from the world\'s greatest cloth maker to an importer of British cloth and an exporter of raw cotton. You saw the other end of this in Manchester.');
    },
    async tara() {
      if (flag('huntDone')) { await say('tara', 'You found them all! When I grow up I will write books, like Pandit Vidyasagar.'); return; }
      if (flag('huntStarted')) { await say('tara', `You have found ${api.inventionsFound()} of 5! Use the radar. More bars means closer!`); return; }
      marker('tara', null);
      await say('tara', 'Nomoshkar! Five things have been scattered all over Calcutta. Will you help me find them?');
      await astro('Radar on. Five pieces of India under the Raj.');
      flag('huntStarted', true);
      api.startHunt();
    },
  };
}

export const QUIZ1 = {
  title: 'Calcutta Round 1 · Company Rule',
  subtitle: 'Live from Burrabazar, 1858',
  time: 25,
  friend: { name: 'Digambar Biswas' },
  questions: [
    { q: 'Who ruled much of India from 1757 to 1858?', options: [{ t: 'The British East India Company', ok: true }, { t: 'The Mughal emperor alone' }, { t: 'The Portuguese crown, from Goa' }, { t: 'The Qing dynasty of China' }], why: 'The {{eic|East India Company}}, a trading company with an army.' },
    { q: 'Who were the sepoys?', options: [{ t: 'Indian soldiers in the Company\'s army', ok: true }, { t: 'British tax collectors' }, { t: 'Indigo planters from the north of England' }, { t: 'Mughal princes at the court in Delhi' }], why: '{{sepoy|Sepoys}}.' },
    { q: 'What sparked the Rebellion of 1857?', options: [{ t: 'Rumors that rifle cartridges were greased with cow and pig fat', ok: true }, { t: 'A famine in Bengal that the Company had failed to prevent in time' }, { t: 'A Russian invasion of India through Afghanistan' }, { t: 'The opening of the Suez Canal' }], why: 'The spark, not the only cause: land, taxes and annexations mattered too.' },
    { q: 'What changed after the rebellion, in 1858?', options: [{ t: 'The British Crown took over and ruled India directly', ok: true }, { t: 'India became independent under the last Mughal emperor' }, { t: 'The Company gained more power' }, { t: 'The Mughals took back control' }], why: 'The {{raj|British Raj}} began.' },
    { q: 'Why did British planters want Bengali farmers to grow indigo?', options: [{ t: 'It made blue dye for Britain\'s textile industry', ok: true }, { t: 'It was a food crop for British soldiers' }, { t: 'It was used to make opium for sale to China' }, { t: 'It was needed as fuel for the new railway engines' }], why: '{{indigo|Indigo}} for the mills.' },
    { q: 'What happened to many Indian hand-weavers in the 1800s?', options: [{ t: 'They lost work to cheap machine-made British cloth', ok: true }, { t: 'They became rich exporting cloth to Britain' }, { t: 'They moved to Manchester to run factories' }, { t: 'Nothing changed for them until India became independent' }], why: '{{deindustrial|Deindustrialization}}.' },
    { q: 'Which product did India grow that was smuggled into China?', options: [{ t: 'Opium', ok: true }, { t: 'Tea' }, { t: 'Rubber' }, { t: 'Coffee' }], why: 'Canton and Calcutta were two ends of one trade.' },
    { q: 'What did the Queen\'s Proclamation of 1858 promise?', options: [{ t: 'Religious tolerance and equal treatment under the law', ok: true }, { t: 'Independence for India within ten years' }, { t: 'An end to all taxes on land' }, { t: 'That India would become Christian' }], why: 'The {{proclamation|Proclamation}}, promises not always kept.' },
  ],
};

export const QUIZ_FINAL = {
  title: 'Calcutta Grand Final · India Under the Raj',
  subtitle: 'Live from the Maidan, with Pandit Vidyasagar',
  time: 30,
  friend: { name: 'Lakshmi' },
  questions: [
    { q: 'Which BEST describes India\'s role in the British imperial economy?', options: [{ t: 'A source of raw materials and a market for British manufactured goods', ok: true }, { t: 'Britain\'s main supplier of factory machines' }, { t: 'A settler colony like Australia' }, { t: 'An independent trading partner that set its own tariffs on British goods' }], why: 'A classic colonial economy.' },
    { q: 'How was British rule in India DIFFERENT from British influence in China?', options: [{ t: 'India was ruled directly as a colony; China kept its own government', ok: true }, { t: 'China was ruled directly; India kept its own government' }, { t: 'Britain had no influence in China' }, { t: 'There was no difference' }], why: 'Colonial rule vs. economic imperialism.' },
    { q: 'Which BEST explains the causes of the 1857 rebellion?', options: [{ t: 'Anger at land seizures, annexations and threats to religion, sparked by the cartridges', ok: true }, { t: 'Only the greased cartridges; there were no other complaints about Company rule at all' }, { t: 'A plan by the French to take India' }, { t: 'Demands for industrialization' }], why: 'Spark plus long-term causes.' },
    { q: 'After 1858, Britain built railways across India mainly to...', options: [{ t: 'Move raw materials to ports and troops to trouble spots', ok: true }, { t: 'Let Indians travel to Britain' }, { t: 'Help Indian industry compete with Britain' }, { t: 'Carry Muslim pilgrims to the ports on their way to Mecca' }], why: 'Railways served the colonial economy.' },
    { q: 'What happened in the great famines of the late 1800s?', options: [{ t: 'Millions died while grain was still exported from India', ok: true }, { t: 'Britain stopped all exports to feed India' }, { t: 'Few people died thanks to modern farming' }, { t: 'Indians moved to China and Southeast Asia to find food' }], why: 'A serious charge against colonial policy.' },
    { q: 'Who founded the Indian National Congress in 1885?', options: [{ t: 'Western-educated Indians seeking a voice in government', ok: true }, { t: 'British planters who wanted lower taxes on indigo and tea' }, { t: 'The Mughal emperor, after his return from exile in Burma' }, { t: 'Sepoys who survived 1857' }], why: 'The {{inc|Congress}}, later led by Gandhi.' },
    { q: 'Reformers like Vidyasagar are an example of...', options: [{ t: 'Indians adapting Western and Indian ideas to change their own society', ok: true }, { t: 'Indians rejecting all change' }, { t: 'British officials running Indian schools' }, { t: 'Armed resistance to British rule' }], why: 'Responses to imperialism included reform, not only rebellion.' },
    { q: 'Which was a rationale Britain used to justify ruling India?', options: [{ t: 'The claim that it was bringing "civilization" and good government', ok: true }, { t: 'That Indians had asked Britain to rule' }, { t: 'That India had no history or culture worth preserving at all' }, { t: 'That the Pope had granted India to Britain' }], why: 'Topic 6.1: "civilizing mission" ideas, often racist.' },
    { source: { h: 'Source: Queen Victoria\'s Proclamation, 1 November 1858 (paraphrased)', text: '"We declare it our royal will that none be in any way favored, none molested or disquieted, by reason of their religious faith, but that all shall enjoy the equal and impartial protection of the law."' }, q: 'Why did the Crown make this promise in 1858?', options: [{ t: 'Fear of religious interference had helped cause the 1857 rebellion', ok: true }, { t: 'Indians had voted for it in an election' }, { t: 'Britain wanted to convert India to Christianity' }, { t: 'The Mughal emperor required it before he would give up his throne' }], why: 'Context: the rebellion.' },
    { source: { h: 'Same source', text: '"...all shall enjoy the equal and impartial protection of the law."' }, q: 'A historian should treat this source with care because...', options: [{ t: 'It states official promises, which were not always kept in practice', ok: true }, { t: 'It was written by Indian rebels' }, { t: 'It is a private diary, so it shows only one official\'s feelings' }, { t: 'It was written long after the events' }], why: 'Sourcing: purpose and audience.' },
  ],
};

export function journal(state) {
  const f = state.flags;
  return [
    { done: f.plotsDone, started: true, name: 'Big puzzle: Indigo Plots', hint: 'Digambar Biswas, by the indigo vats (south-east).', game: 'plots' },
    { done: f.quiz1Done, started: f.plotsDone, name: 'Game show: Calcutta Round 1', hint: f.plotsDone ? 'Lakshmi, in the bazaar (west).' : 'Locked.', game: 'quiz1' },
    { done: f.cargoDone, started: f.quiz1Done, name: 'Big puzzle: The Hooghly Cargo', hint: f.quiz1Done ? 'George Acland, by the jute warehouse (south-west).' : 'Locked.', game: 'cargo' },
    { done: f.finalDone, started: f.cargoDone, name: 'Game show: Calcutta Grand Final', hint: f.cargoDone ? 'Vidyasagar, on the Maidan.' : 'Locked.', game: 'final' },
  ];
}
export const RESULTS = [['plots', 'Indigo Plots'], ['quiz1', 'Time Trivia Round 1'], ['cargo', 'The Hooghly Cargo'], ['final', 'Calcutta Grand Final']];
export const LEARNED = 'The {{eic|East India Company}} ruled India with an army of {{sepoy|sepoys}} until the {{rebellion|Rebellion of 1857}}. After crushing it, Britain ruled directly (the {{raj|Raj}}), promising tolerance in the {{proclamation|Queen\'s Proclamation}}. India became a supplier of {{rawmaterials|raw materials}} like {{indigo|indigo}}, cotton and jute and a market for British cloth, causing {{deindustrial|deindustrialization}}. Indians responded with revolt, reform and, from 1885, the {{inc|Indian National Congress}}.';

export const INVENTIONS = [
  { id: 'cartridge', name: 'An Enfield cartridge', ic: '🔫', pos: [22, -8], text: 'A paper cartridge for the new Enfield rifle. Soldiers had to bite it open, and rumors that it was greased with animal fat lit the fuse of 1857.' },
  { id: 'telegraph', name: 'A telegraph form', ic: '📡', pos: [-20, -4], text: 'By 1857 telegraph lines linked Calcutta to Delhi and Bombay. The British used them to move troops fast against the rebels.' },
  { id: 'rail', name: 'A railway ticket', ic: '🚂', pos: [6, 16], text: 'India\'s railways began in 1853. By 1900 they were among the largest in the world, built mostly to move cotton, grain and soldiers.' },
  { id: 'muslin', name: 'A scrap of Dhaka muslin', ic: '🧣', pos: [-5, -9], text: 'Bengal\'s handwoven muslin was once the finest cloth in the world. Machine-made British cloth drove most of it out of the market.' },
  { id: 'paper', name: 'A Bengali newspaper', ic: '📰', pos: [20, 14], text: 'Calcutta had dozens of newspapers in Bengali and English. Indian editors used them to criticize British rule, and the government tried to control them.' },
];
export const HUNT_HINT = 'Tara, near the portal path on the south side.';
export const HUNT_DONE = { artifact: ['Pieces of the Raj', 'A cartridge, a telegraph, a ticket, a scrap of muslin and a newspaper: control, extraction and the start of resistance.'], kid: 'tara', bubble: 'All five! Tara will want to see these. Go and tell her.' };
