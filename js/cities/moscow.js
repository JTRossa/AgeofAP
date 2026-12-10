// Level 3 · City 5: Moscow, Russian Tsardom, 1698 CE
// AP World History: Modern, Topic 3.1 Empires Expand (Russia) and Topic 3.4 Comparison in Land-Based Empires
// Structure: opening film → 2 big puzzles (Forts of Siberia, Shave the Boyars) + 2 game shows, plus the inventions hunt.
import { buildMoscow } from './moscow-world.js';
import { shaveBoyars, siberianForts } from '../puzzles16.js';
import { quizShow } from '../quizshow.js';

export const buildWorld = buildMoscow;
export const MUSIC = { intro: 'audio/music/moscow-intro.mp3', walk: 'audio/music/moscow-walk.mp3' };
export const VOICES = { stroganov: 190, host: 320, barber: 260, peter: 170, marfa: 350, avvakum: 160, lefort: 240, ivan: 210, alyona: 470 };
export const LOWER = ['tsar', 'boyar', 'serf', 'streltsy', 'siberia'];
export const NEXT = null;
export const START_HINT = 'The <b>!</b> marks your mission. Grigory, a Stroganov fur agent, is by the trading rows on the east side of Red Square. Cross the bridge to the north.';
export const GAMES = { forts: p => siberianForts(p), beards: p => shaveBoyars(p), quiz1: () => quizShow(QUIZ1), final: () => quizShow(QUIZ_FINAL) };
export const GAME_NAMES = { forts: 'Forts of Siberia', beards: 'Shave the Boyars', quiz1: 'Time Trivia: Moscow Round 1', final: 'Time Trivia: Level 3 Grand Final' };

export const WARDROBE = [
  { id: 'boyar', name: 'Old-style boyar', note: 'A long kaftan to the ankles, a tall fur hat, and a long beard. Exactly what Peter wanted to get rid of.', boy: { shirt: 0x8a1a2a, pants: 0x3a1a1a, robe: true, belt: 0xd4a017, hat: 'tall', hatColor: 0x6b4423 }, girl: { shirt: 0x8a1a2a, pants: 0x3a1a1a, robe: true, belt: 0xd4a017, hat: 'crown', hatColor: 0xd4a017 } },
  { id: 'western', name: 'Peter\'s new fashion', note: 'A short Western coat, breeches, stockings and a tricorn hat. From 1700, nobles were ordered to dress like this.', boy: { shirt: 0x1f4a8a, pants: 0x1b1b1b, belt: 0xd4a017, hat: 'cap', hatColor: 0x1b1b1b }, girl: { shirt: 0x2e6fb5, pants: 0x1f4a8a, robe: true, belt: 0xd4a017, hat: 'none', hair: 'long' } },
  { id: 'peasant', name: 'Peasant', note: 'A belted linen shirt, birch-bark shoes, and a headscarf for women. Most Russians were serfs, bound to the land of a lord.', boy: { shirt: 0xe8dcc0, pants: 0x6a6a7a, belt: 0xa8281c, hat: 'cap', hatColor: 0x6b4423 }, girl: { shirt: 0xa8281c, pants: 0xa8281c, robe: true, belt: 0xd4a017, hat: 'headwrap', hatColor: 0xd4a017 } },
];

export const LEVEL = {
  id: 'L3-moscow',
  title: 'Level 3 · Land-Based Empires',
  place: 'Moscow, Russian Tsardom · 1698 CE',
  currency: { name: 'rubles', label: 'Rubles', glyph: '₽', note: 'Counted in silver kopeks: 100 to the ruble', rate: 0.7 },
  start: { x: 0, z: 19 },
  artifactsTotal: 5,
  cityName: 'Moscow',
};

export const GLOSSARY = {
  'tsar': { term: 'Tsar', def: 'The title of the Russian ruler, from the Latin "Caesar". Russian tsars claimed to be heirs of the Byzantine emperors.', vi: 'Sa hoàng' },
  'peter': { term: 'Peter the Great', def: 'Tsar from 1682 to 1725. He traveled to western Europe, built a navy, modernized the army and government, and founded Saint Petersburg.', vi: 'Pyotr Đại đế' },
  'boyar': { term: 'Boyars', def: 'The old hereditary nobility of Russia. Peter reduced their power and made nobles serve the state.', vi: 'quý tộc boyar' },
  'serf': { term: 'Serfs', def: 'Peasants legally bound to the land and to their lord. In Russia serfdom grew stronger in the 1600s, and lasted until 1861.', vi: 'nông nô' },
  'streltsy': { term: 'Streltsy', def: 'Musketeer regiments of the old Russian army. They rebelled in 1698, and Peter had over a thousand of them executed.', vi: 'lính Streltsy' },
  'siberia': { term: 'Siberia', def: 'The vast land east of the Ural Mountains. Russia conquered it in the 1500s and 1600s, driven by the fur trade.', vi: 'Siberia' },
  'yasak': { term: 'Yasak', def: 'A tribute in furs that Russia forced the peoples of Siberia to pay.', vi: 'cống phẩm lông thú (yasak)' },
  'westernization': { term: 'Westernization', def: 'Adopting ideas, technology and customs from western Europe. Peter forced it on Russia\'s elites from the top down.', vi: 'Tây phương hóa' },
  'orthodox': { term: 'Russian Orthodox Church', def: 'The Christian church of Russia, part of Eastern Orthodoxy. Peter later put it under state control.', vi: 'Giáo hội Chính thống Nga' },
  'oldbelievers': { term: 'Old Believers', def: 'Orthodox Christians who rejected church reforms of the 1650s. They were persecuted, and many opposed Peter\'s Western changes.', vi: 'phái Tín đồ cũ' },
  'comparison': { term: 'Comparing empires', def: 'Topic 3.4: looking for similarities and differences in how land empires expanded, ruled, raised money and used belief.', vi: 'so sánh các đế quốc' },
};

export const CAST = {
  stroganov: { name: 'Grigory', title: 'Agent of the Stroganov fur merchants', look: { shirt: 0x6b4423, pants: 0x3a2a1a, robe: true, hat: 'tall', hatColor: 0x3a2a1a, face: 'beard', belt: 0xd4a017 }, pos: [8.4, -6], face: -Math.PI / 2, marker: '!' },
  host: { name: 'Fomka the Skomorokh', title: 'Wandering minstrel and jester, and game show host', look: { shirt: 0xa8281c, pants: 0x2f8a4a, hat: 'cap', hatColor: 0xd4a017, face: 'grin', belt: 0xd4a017 }, pos: [0, -4], face: 0, marker: null },
  barber: { name: 'Master Yakov', title: 'The Tsar\'s barber', look: { shirt: 0xf5f0e0, pants: 0x1b1b1b, hat: 'cap', hatColor: 0x1b1b1b, face: 'grin', belt: 0x6b4423 }, pos: [-2.4, -8], face: Math.PI / 2, marker: null },
  peter: { name: 'Tsar Peter', title: 'Tsar of all the Russias, 2 meters tall', look: { shirt: 0x1f4a8a, pants: 0x1b1b1b, hat: 'none', face: 'stern', belt: 0xd4a017 }, pos: [17.6, -2], face: -Math.PI / 2, marker: null },
  marfa: { name: 'Marfa', title: 'Wife of a streltsy soldier', look: { shirt: 0x3a3a4a, pants: 0x2a2a34, robe: true, hat: 'headwrap', hatColor: 0x1b1b1b, face: 'worried', belt: 0x1b1b1b }, pos: [9.4, -0.6], face: Math.PI / 2, marker: null },
  avvakum: { name: 'Father Pavel', title: 'Old Believer priest', look: { shirt: 0x1b1b1b, pants: 0x1b1b1b, robe: true, hat: 'tall', hatColor: 0x1b1b1b, face: 'beard', belt: 0x1b1b1b }, pos: [-1.6, 3], face: Math.PI / 2, marker: null },
  lefort: { name: 'Franz Lefort', title: 'Swiss general, Peter\'s friend', look: { shirt: 0xa8281c, pants: 0x1b1b1b, hat: 'cap', hatColor: 0x1b1b1b, face: 'smile', belt: 0xd4a017 }, pos: [16, 6.6], face: -Math.PI / 2, marker: null },
  ivan: { name: 'Ivan', title: 'Serf from a village near Tula', look: { shirt: 0xe8dcc0, pants: 0x6a6a7a, hat: 'cap', hatColor: 0x6b4423, face: 'worried', belt: 0xa8281c }, pos: [-10, 17.4], face: Math.PI, marker: null },
  alyona: { name: 'Little Alyona', title: 'Curious kid', look: { shirt: 0xa8281c, pants: 0xa8281c, robe: true, hat: 'headwrap', hatColor: 0xd4a017, face: 'grin', hair: 'braids' }, pos: [1.8, 20.4], face: 0, marker: '?' },
};

export const OBJECTIVE_START = 'Cross the bridge and find Grigory, the fur agent, by the trading rows on the east side of Red Square.';

export const CINEMATIC = [
  { type: 'image', audio: 'audio/l3e/cine1.mp3', dur: 11.2, text: 'Moscow, autumn 1698. The young tsar Peter has just come home from eighteen months in western Europe, where he worked in a Dutch shipyard under a false name.',
    imgs: [{ file: 'Peter I by Kneller.jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'Peter the Great, by Godfrey Kneller, painted in London in 1698. Royal Collection. Public domain.' }] },
  { type: 'image', audio: 'audio/l3e/cine2.mp3', dur: 12.7, text: 'He rules the largest country on Earth. Russian fur hunters and Cossacks have crossed Siberia all the way to the Pacific Ocean, forcing its peoples to pay tribute in furs.',
    imgs: [{ file: 'Peter I by Kneller.jpg', kb: 'panDown', contain: true, bg: '#1b1b1b', credit: 'Peter the Great, by Godfrey Kneller, 1698. Public domain.' }] },
  { type: 'image', audio: 'audio/l3e/cine3.mp3', dur: 8.1, text: 'Peter wants Russia to catch up with the West. On his first day back, he took scissors and cut off the beards of his nobles.',
    imgs: [{ file: 'Raskolnik.jpg', kb: 'zoomIn', contain: true, bg: '#e9dfc4', credit: 'A barber cuts the beard of an Old Believer, Russian woodcut. Public domain.' }] },
  { type: 'image', audio: 'audio/l3e/cine4.mp3', dur: 11.5, text: 'But Peter is also brutal. The streltsy, the old musketeer regiments, rebelled while he was away. Now more than a thousand of them are being executed in public.',
    imgs: [{ file: 'Surikov streltsi.jpg', kb: 'panRight', credit: 'The Morning of the Streltsy Execution, by Vasily Surikov, 1881. Tretyakov Gallery. Public domain.' }] },
  { type: 'game', audio: 'audio/l3e/cine5.mp3', dur: 3.4, text: 'Welcome to Moscow, the Third Rome.',
    from: [0, 26, 44], to: [0, 9, 30], look: [0, 1, 19], lookTo: [0, 1, 19] },
];

export const INTRO = [
  { title: 'Welcome to Moscow', body: 'Tap <span class="term" data-k="tsar">underlined words</span> for definitions and the Vietnamese.<br><br>The money here is the <b>ruble</b>, counted in silver kopeks. In 1704 Peter will make Russia the first country with a decimal currency: 100 kopeks to the ruble.', astro: 'The last stop of Level 3. Moscow is the capital of a land empire like no other: it grew by fur and forest, not by gunpowder deserts. And it has a tsar who is about to turn everything upside down. Some of what you see here is cruel. I will tell you straight.' },
];

export function quests(api) {
  const { say, astro, flag, artifact, objective, marker, portal, play } = api;
  return {
    async stroganov() {
      if (flag('fortsDone')) { await say('stroganov', 'The forts are planned. Go and see Fomka the minstrel by the execution platform. He is running a game, and he will make you laugh, which Moscow needs today.'); return; }
      if (api.progressOf('forts')) await say('stroganov', 'Back to the map? Good. The sables will not trap themselves.');
      else {
        await say('stroganov', 'Zdravstvuy! I am Grigory. I work for the Stroganovs, the richest merchants in Russia. A hundred years ago they paid the Cossack Yermak to cross the Urals and conquer {{siberia|Siberia}}. Now we need new forts along the eastern rivers.');
        await astro('Siberian peoples like the Khanty and Evenks were forced to pay {{yasak}}, a tribute in furs. Cossacks took hostages to make sure they paid, and smallpox killed many. Russia\'s expansion was as violent as any other empire\'s.');
        await astro('The Tents puzzle from Agra: one fort beside each fur trapping ground, forts never touching, and numbers counting forts in each row and column. You can leave and come back.');
      }
      const r = await play('forts');
      if (r.exited) { await say('stroganov', 'Go and warm up. Siberia will still be cold tomorrow.'); return; }
      flag('fortsDone', true); marker('stroganov', null);
      artifact('Sable pelt', 'One sable skin could buy a peasant family\'s house. Furs were Russia\'s most valuable export, sold as far away as China and the Ottoman Empire.');
      await say('stroganov', 'Excellent! Take this sable. Now go and find Fomka the skomorokh, the minstrel, in the middle of Red Square. He has a game.');
      objective('Find Fomka the minstrel in the middle of Red Square.');
      marker('host', '!');
    },
    async host() {
      if (flag('fortsDone') && !flag('quiz1Done')) {
        await say('host', 'Hey, hey, good people of Moscow! Boyars with beards, boyars without beards, and boyars who are hiding their beards in their coats! Welcome to Astro\'s Time Trivia!');
        const r = await play('quiz1');
        if (r.exited) { await say('host', 'You run away like a boyar from a barber!'); return; }
        flag('quiz1Done', true); marker('host', null);
        artifact('Minstrel\'s gusli', 'A small wooden harp played by skomorokhi, wandering entertainers. The Church often condemned them as sinful.');
        await say('host', 'Ha! Clever! Now go to the Kremlin gate. Master Yakov, the Tsar\'s barber, has a job for you, and it involves scissors.');
        objective('Find Master Yakov, the Tsar\'s barber, at the Kremlin gate (west side of Red Square).');
        marker('barber', '!');
        return;
      }
      await say('host', 'What is long, grey, and very expensive? A boyar\'s beard, now that the Tsar taxes it!');
    },
    async barber() {
      if (flag('beardsDone')) { await say('barber', 'Clean-shaven, every one. The Tsar himself wants to meet you now, in the German Quarter in the east, by his little boat.'); return; }
      if (!flag('quiz1Done')) { await say('barber', 'I am Yakov, barber to the Tsar. Busiest man in Moscow this week. Come back later.'); return; }
      if (api.progressOf('beards')) await say('barber', 'Back to the scissors? Good.');
      else {
        await say('barber', 'The Tsar has ordered: no two boyars in a row may look the same. Shave the right ones so that every beard number is different in each row and column. But never shave two neighbors, and the court must stay together.');
        await astro('Hitori! A logic puzzle. The beard tax was real: from 1705, a man could keep his beard only by paying, and carrying a copper token that said "the beard is a useless burden".');
      }
      const r = await play('beards');
      if (r.exited) { await say('barber', 'Go. The beards will keep growing.'); return; }
      flag('beardsDone', true); marker('barber', null);
      artifact('Beard token', 'A copper token proving its owner had paid the beard tax. Without it, police could shave you on the spot.');
      await say('barber', 'Perfect! You would make a fine barber. Now the Tsar wants you. Go east to the German Quarter, where the foreigners live. He will be by his little boat.');
      objective('Go east to the German Quarter and meet Tsar Peter by his boat.');
      marker('peter', '!');
    },
    async peter() {
      if (flag('finalDone')) { await say('peter', 'Go! And next time you come, I will have a new capital, on the sea.'); return; }
      if (!flag('beardsDone')) { await say('lefort', 'The Tsar is busy. He is always busy.'); return; }
      if (!flag('peterTalked')) {
        flag('peterTalked', true);
        await say('peter', 'You are the one who shaved my boyars? Ha! Good. I am Peter. In Holland I built ships with my own hands. In England I saw their navy and their mint. Russia has no ports on the open sea, no navy, no schools. I will change that.');
        await astro('{{peter|Peter}} forced {{westernization|westernization}} from the top: a navy, a modern army, schools of mathematics, Western dress, a new capital. His people paid for it in taxes and forced labor.');
        await say('peter', 'And the streltsy who rebelled while I was abroad? They will hang, in front of the whole city. Russia must learn that the Tsar\'s will is law.');
        await astro('No jokes here. About 1,200 {{streltsy}} were executed in the autumn of 1698, many tortured first; some bodies were left hanging outside their wives\' windows for months. Peter used terror, like many rulers of land empires, to crush opposition.');
        await say('peter', 'Now: Lefort tells me you have traveled through many empires. Let us see what you learned.');
      }
      const r = await play('final');
      if (r.exited) { await say('peter', 'Run, then! I run too, when I have to.'); return; }
      flag('finalDone', true); marker('peter', null);
      artifact('Shipwright\'s axe', 'Peter\'s own carpenter\'s axe from the Dutch shipyard. He was proud of working with his hands.');
      await astro('Level 3 complete! Ottomans, Safavids, Mughals, Qing and Russia: five land empires that conquered with guns, ruled through loyal elites and taxes, and used religion and art to justify their power. Next level: the oceans. The portal is south, across the river.');
      objective('Cross the bridge and walk south to the time portal.');
      portal();
    },
    async marfa() {
      await say('marfa', 'My husband is a streltsy soldier. They say he rebelled. They took him to the Preobrazhenskoye prison. I do not know if he is alive.');
      await astro('This is the human cost. Families of rebels were punished too: wives and children were often exiled. Peter disbanded the streltsy completely.');
    },
    async avvakum() {
      await say('avvakum', 'The Antichrist sits on the throne. He shaves the beard God gave man, he dresses like a German, he will change the calendar. We Old Believers will not bow.');
      await astro('The {{oldbelievers|Old Believers}} split from the {{orthodox|Orthodox Church}} in the 1650s over changes to rituals. Many were burned, or burned themselves rather than give in. Religion and resistance were tightly linked.');
    },
    async lefort() {
      await say('lefort', 'Bonjour! I am Franz Lefort, from Geneva. When Peter was a boy, he came to our German Quarter to learn: how to sail, how to drill soldiers, how to drink like a Dutch sailor.');
      await astro('Moscow\'s German Quarter was where foreigners had to live, apart from Russians. For young Peter it was a window on Europe, long before Saint Petersburg.');
    },
    async ivan() {
      await say('ivan', 'I am Ivan. I belong to the land of Prince Golitsyn. I work his fields three days a week, and my own the rest. I cannot leave. If I run, they will hunt me down and bring me back.');
      await astro('The law code of 1649 made {{serf|serfdom}} hereditary and permanent. While western Europe\'s serfdom faded, Russia\'s grew stronger, until 1861. A key comparison for AP.');
    },
    async alyona() {
      if (flag('huntDone')) { await say('alyona', 'You found them ALL! When I grow up I want to sail on the Tsar\'s ships. Girls cannot, they say. We will see.'); return; }
      if (flag('huntStarted')) { await say('alyona', `You have found ${api.inventionsFound()} of 5! Use the radar. More bars means closer!`); return; }
      marker('alyona', null);
      await say('alyona', 'Privet! Five new things are hidden around Moscow. My brother says only soldiers can find them. Will you help me show him?');
      await astro('Radar on. Five Petrine novelties. Let us beat the brother.');
      flag('huntStarted', true);
      api.startHunt();
    },
  };
}

export const QUIZ1 = {
  title: 'Moscow Round 1 · Russia Expands',
  subtitle: 'Live from Red Square, Moscow, 1698',
  time: 25,
  friend: { name: 'Grigory' },
  questions: [
    { q: 'What mainly drove Russian expansion across Siberia?', options: [{ t: 'The fur trade', ok: true }, { t: 'Gold from Mali' }, { t: 'Silk from India' }, { t: 'The search for a route to America' }], why: '"Soft gold": sable and fox furs paid for the state.' },
    { q: 'What was the yasak?', options: [{ t: 'A tribute in furs forced on Siberian peoples', ok: true }, { t: 'A fort built by Cossacks in Siberia' }, { t: 'A flat-bottomed boat used on Siberian rivers' }, { t: 'A tax on beards, paid by nobles at the gates' }], why: '{{yasak|Yasak}} was collected by force, often by taking hostages.' },
    { q: 'By about 1640, Russian expansion had reached...', options: [{ t: 'The Pacific Ocean', ok: true }, { t: 'The borders of India' }, { t: 'The coast of North America' }, { t: 'The Mediterranean Sea' }], why: 'Russia became the largest country on Earth.' },
    { q: 'What were serfs?', options: [{ t: 'Peasants bound to the land and their lord', ok: true }, { t: 'Free farmers who owned their own land' }, { t: 'Elite soldiers of the tsar\'s own guard' }, { t: 'Priests of the Russian Orthodox Church' }], why: 'Russian {{serf|serfdom}} grew stronger in the 1600s.' },
    { q: 'What does the title "tsar" come from?', options: [{ t: 'Caesar, the title of Roman emperors', ok: true }, { t: 'A Mongol word that means the leader of a horde' }, { t: 'The name of the river that runs through Moscow' }, { t: 'A Persian word for king of kings' }], why: 'Moscow called itself the "Third Rome" after Constantinople fell.' },
    { q: 'Who were the boyars?', options: [{ t: 'The old Russian nobility', ok: true }, { t: 'Cossack soldiers of the frontier' }, { t: 'Swedish officers in the tsar\'s army' }, { t: 'Siberian hunters who paid tribute' }], why: 'Peter cut the {{boyar|boyars}}\' power.' },
    { q: 'What did Peter the Great learn on his trip to western Europe?', options: [{ t: 'Shipbuilding and other Western technology', ok: true }, { t: 'How to grow rice and tea in a cold climate' }, { t: 'How to build stone pyramids and temples' }, { t: 'Nothing; he never traveled' }], why: 'He worked in a Dutch shipyard as "Peter Mikhailov".' },
    { q: 'Which empire did Russia sign the Treaty of Nerchinsk with in 1689?', options: [{ t: 'The Qing', ok: true }, { t: 'The Ottomans' }, { t: 'The Mughals' }, { t: 'Spain' }], why: 'You heard about it in Beijing!' },
  ],
};

export const QUIZ_FINAL = {
  title: 'Level 3 Grand Final · Comparing Land Empires',
  subtitle: 'Live from the German Quarter, with the Tsar watching',
  time: 30,
  friend: { name: 'Franz Lefort' },
  questions: [
    { q: 'Which pair of rulers BOTH used a corps of converted, enslaved soldiers loyal only to them?', options: [{ t: 'The Ottoman sultans (Janissaries) and the Safavid shahs (ghulams)', ok: true }, { t: 'Peter the Great and Kangxi' }, { t: 'Akbar and Shah Jahan, in Mughal India' }, { t: 'The Qing and the Mughals' }], why: 'Topic 3.2: loyal military elites.' },
    { q: 'Which empire was ruled by a minority that kept itself separate, with its own banner armies?', options: [{ t: 'The Qing (Manchus)', ok: true }, { t: 'The Safavids (the Qizilbash)' }, { t: 'Russia (the boyars)' }, { t: 'The Ottomans' }], why: 'The Manchu banners.' },
    { q: 'Which empires were Sunni Muslim, Shia Muslim, and Orthodox Christian?', options: [{ t: 'Ottoman, Safavid, Russia', ok: true }, { t: 'Mughal, Qing, Ottoman' }, { t: 'Safavid, Ottoman, Qing' }, { t: 'Russia, Mughal, Safavid' }], why: 'Belief systems shaped identity and conflict.' },
    { q: 'Which ruler is known for religious tolerance, ending the jizya and holding debates between faiths?', options: [{ t: 'Akbar', ok: true }, { t: 'Aurangzeb' }, { t: 'Shah Ismail' }, { t: 'Peter the Great' }], why: 'Akbar\'s sulh-i kul, in Agra.' },
    { q: 'Which is a way ALL these empires financed themselves?', options: [{ t: 'Taxing agriculture and trade, often through local elites or tax farmers', ok: true }, { t: 'Income tax on factory workers' }, { t: 'Selling shares in the empire to investors on a stock exchange in the capital' }, { t: 'Gold from the Americas only' }], why: 'Land taxes, tribute and trade duties.' },
    { q: 'How did Russian expansion differ from Ottoman expansion?', options: [{ t: 'Russia expanded mostly east across thinly populated Siberia for furs; the Ottomans conquered rich, populated lands', ok: true }, { t: 'Russia expanded only by sea' }, { t: 'The Ottomans never expanded' }, { t: 'They were exactly the same' }], why: 'Comparison of motives and environments.' },
    { q: 'Which BEST explains why gunpowder mattered so much for these empires?', options: [{ t: 'Cannons broke city walls and muskets gave central armies an edge over nomads and nobles', ok: true }, { t: 'It was used for fireworks only' }, { t: 'It was invented in Moscow' }, { t: 'It made trade impossible' }], why: 'Military technology and state power.' },
    { q: 'Which is an example of a ruler using monumental architecture for legitimacy?', options: [{ t: 'Shah Jahan\'s Taj Mahal, Süleyman\'s mosque, or Shah Abbas\'s square', ok: true }, { t: 'A wooden trading post on a Siberian river' }, { t: 'A new tax on beards and long coats' }, { t: 'A coffeehouse in Istanbul where storytellers performed for the customers each evening' }], why: 'Topic 3.2: art and buildings showed power.' },
    { source: { h: 'Source: Peter the Great, decree on dress, 1701 (paraphrased)', text: '"All people of the court and the towns, except the clergy and peasants, are to wear German or Hungarian dress... Those who disobey will pay a fine at the city gates."' }, q: 'The decree is an example of...', options: [{ t: 'Westernization imposed from the top by the ruler', ok: true }, { t: 'A revolution led by peasants and serfs' }, { t: 'Religious tolerance for all the faiths of the empire' }, { t: 'Free-market reform that reduced the power of the state' }], why: 'Peter used state power to change culture.' },
    { source: { h: 'Same source', text: '"...except the clergy and peasants..."' }, q: 'Why might Peter have exempted peasants from the dress rules?', options: [{ t: 'His reforms targeted the elites who served the state; peasants mattered mainly as taxpayers and soldiers', ok: true }, { t: 'Peasants already dressed like Germans' }, { t: 'Peasants were rich enough to refuse' }, { t: 'The decree was never enforced at all' }], why: 'Contextualization: reform for the elite, serfdom for the majority.' },
  ],
};

export function journal(state) {
  const f = state.flags;
  return [
    { done: f.fortsDone, started: true, name: 'Big puzzle: Forts of Siberia', hint: 'Grigory, by the trading rows on Red Square.', game: 'forts' },
    { done: f.quiz1Done, started: f.fortsDone, name: 'Game show: Moscow Round 1', hint: f.fortsDone ? 'Fomka the minstrel, middle of Red Square.' : 'Locked.', game: 'quiz1' },
    { done: f.beardsDone, started: f.quiz1Done, name: 'Big puzzle: Shave the Boyars', hint: f.quiz1Done ? 'Master Yakov, at the Kremlin gate.' : 'Locked.', game: 'beards' },
    { done: f.finalDone, started: f.beardsDone, name: 'Game show: Level 3 Grand Final', hint: f.beardsDone ? 'Tsar Peter, in the German Quarter (east).' : 'Locked.', game: 'final' },
  ];
}
export const RESULTS = [['forts', 'Forts of Siberia'], ['quiz1', 'Time Trivia Round 1'], ['beards', 'Shave the Boyars'], ['final', 'Level 3 Grand Final']];
export const LEARNED = 'Russia, ruled by a {{tsar}}, expanded across {{siberia|Siberia}} to the Pacific, driven by furs and the forced {{yasak}} tribute. {{serf|Serfdom}} grew stronger as the state grew. {{peter|Peter the Great}} imposed {{westernization}} from the top, cut the power of the {{boyar|boyars}}, and crushed the {{streltsy}} with terror. {{comparison|Comparing}} all five land empires: they expanded with gunpowder, ruled through loyal elites and taxes, and used religion and architecture to claim legitimacy.';

export const INVENTIONS = [
  { id: 'token', name: 'The beard token', ic: '🧔', pos: [-24, -14], text: 'A copper token for men who paid to keep their beards. One side showed a beard and moustache; the other said "money taken".' },
  { id: 'cannon', name: 'The Tsar Cannon', ic: '💣', pos: [24.4, -12], text: 'Cast in 1586, one of the biggest cannons ever made. It was never fired in war; it was built to impress.' },
  { id: 'fleet', name: 'The Azov fleet', ic: '⚓', pos: [-24, 16.8], text: 'In 1696 Peter built a fleet on the river Don to capture the Ottoman fortress of Azov. It was the start of the Russian navy.' },
  { id: 'alphabet', name: 'The civil alphabet', ic: '🔤', pos: [24.4, 24.4], text: 'Peter simplified Russian letters for printing books on science and government, separate from church writing. Modern Russian uses it today.' },
  { id: 'calendar', name: 'New Year on January 1st', ic: '📅', pos: [8, -22.6], text: 'In 1699 Peter ordered that the year would begin on January 1st, as in Europe, instead of September 1st. He told people to decorate their houses with fir branches.' },
];
export const HUNT_HINT = 'Little Alyona, on the south bank near the portal path.';
export const HUNT_DONE = { artifact: ['Novelties of Tsar Peter', 'A beard token, a giant cannon, a navy, an alphabet and a new calendar. Russia, remade from the top.'], kid: 'alyona', bubble: 'All five! Little Alyona will want to hear about this. Go and tell her.' };
