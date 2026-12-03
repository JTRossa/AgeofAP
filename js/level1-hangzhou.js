// Level 1 prototype content: Hangzhou (Lin'an), Southern Song China, c. 1200 CE
// AP World History: Modern, Topic 1.1 Developments in East Asia

export const LEVEL = {
  id: 'L1-hangzhou',
  title: 'Level 1 · The Global Tapestry',
  place: 'Hangzhou, Song China · c. 1200 CE',
  currency: { name: 'huizi', label: 'Huizi', note: 'Song paper money' },
  start: { x: 0, z: 18 },
};

// Tap-able vocabulary: definition + Vietnamese gloss
export const GLOSSARY = {
  'song': { term: 'Song dynasty', def: 'The dynasty that ruled China from 960 to 1279. After 1127 it ruled only the south, with Hangzhou as its capital.', vi: 'nhà Tống' },
  'exam': { term: 'Civil service exam', def: 'A test on the Confucian classics used to choose government officials based on learning, not just family background.', vi: 'khoa cử' },
  'bureaucracy': { term: 'Bureaucracy', def: 'A government run by trained officials, organized into departments and ranks.', vi: 'bộ máy quan liêu' },
  'confucianism': { term: 'Confucianism', def: 'The teachings of Confucius: order comes from proper relationships, respect for elders, and good behavior.', vi: 'Nho giáo' },
  'neo': { term: 'Neo-Confucianism', def: 'A Song-era revival of Confucianism that borrowed ideas from Buddhism and Daoism. It stressed filial piety and social hierarchy.', vi: 'Tân Nho giáo' },
  'filial': { term: 'Filial piety', def: 'The Confucian duty of children to respect and obey their parents and ancestors.', vi: 'chữ hiếu' },
  'champa': { term: 'Champa rice', def: 'A fast-ripening, drought-resistant rice from the kingdom of Champa (central Vietnam today). It allowed two harvests a year and fed a growing population.', vi: 'lúa Chiêm' },
  'canal': { term: 'Grand Canal', def: 'A huge waterway linking northern and southern China, used to move rice, goods, and taxes.', vi: 'Đại Vận Hà' },
  'paper': { term: 'Paper money', def: 'Printed money backed by the government. The Song used notes like the huizi because strings of copper coins were heavy.', vi: 'tiền giấy' },
  'huizi': { term: 'Huizi', def: 'A type of Southern Song paper money, first issued around 1160.', vi: 'tiền giấy hội tử (thời Tống)' },
  'porcelain': { term: 'Porcelain', def: 'Fine, hard ceramic. Song kilns produced it in huge amounts for markets at home and across Asia.', vi: 'đồ sứ' },
  'proto': { term: 'Proto-industrialization', def: 'Large-scale production of goods by workers in shops and homes before factories and machines.', vi: 'tiền công nghiệp hóa' },
  'commerce': { term: 'Commercialization', def: 'The growth of buying, selling, and markets in an economy.', vi: 'thương mại hóa' },
  'patriarchy': { term: 'Patriarchy', def: 'A social system in which men hold most of the power in the family and society.', vi: 'chế độ phụ hệ' },
  'buddhism': { term: 'Buddhism', def: 'A religion that began in India and spread to China. Chan (Zen) Buddhism was popular in Song China.', vi: 'Phật giáo' },
  'dai-viet': { term: 'Đại Việt', def: 'The Vietnamese kingdom in this era. It borrowed Chinese ideas like the civil service exam but stayed politically independent.', vi: 'Đại Việt' },
  'meritocracy': { term: 'Meritocracy', def: 'A system where people gain positions because of their ability or achievement.', vi: 'chế độ trọng dụng nhân tài' },
};

// Character looks (blocky figures)
export const CAST = {
  wei: { name: 'Scholar Wei', title: 'Nervous exam candidate', look: { shirt: 0x6a3a8a, pants: 0x3a2a4a, hat: 'scholar', hatColor: 0x1b1b1b, face: 'worried', robe: true, belt: 0xc8973a }, pos: [1.6, -9.6], face: Math.PI, marker: '!' },
  jaya: { name: 'Jaya', title: 'Cham rice merchant', look: { shirt: 0xc0392b, pants: 0x7a4a22, hat: 'turban', hatColor: 0xf1c40f, face: 'grin', belt: 0x1b1b1b }, pos: [9.4, -0.3], face: 0, marker: null },
  liu: { name: 'Madam Liu', title: 'Teahouse owner', look: { shirt: 0x2e86c1, pants: 0x1f3a5a, hat: 'bun', hatColor: 0x1b1b1b, face: 'smile', robe: true, belt: 0xf1c40f }, pos: [-9, 7.2], face: 0, marker: '?' },
  bo: { name: 'Merchant Bo', title: 'Porcelain dealer', look: { shirt: 0x2f7a4a, pants: 0x333a44, hat: 'conical', hatColor: 0xd9b26a, face: 'grin' }, pos: [8, 7.2], face: 0, marker: '?' },
  official: { name: 'Official Zhang', title: 'Very important official', look: { shirt: 0xa8281c, pants: 0x3a1a1a, hat: 'futou', hatColor: 0x111111, face: 'stern', robe: true, belt: 0xc8973a }, pos: [-1.8, -17], face: 0, marker: null },
  farmer: { name: 'Farmer Chen', title: 'Rice farmer', look: { shirt: 0x8a6a3a, pants: 0x5a4a2a, hat: 'conical', hatColor: 0xd9b26a, face: 'smile' }, pos: [11.5, 17], face: Math.PI / 2, marker: null, wander: 3 },
  monk: { name: 'Brother Huiming', title: 'Buddhist monk', look: { shirt: 0xe67e22, pants: 0xb35a12, hat: 'none', face: 'smile', robe: true }, pos: [-9, -17.6], face: 0, marker: null },
  boatman: { name: 'Old Gao', title: 'Canal boatman', look: { shirt: 0x5d6d7e, pants: 0x2c3e50, hat: 'conical', hatColor: 0xb08a52, face: 'beard' }, pos: [-13.5, -1.2], face: 0, marker: null, wander: 2 },
  kid: { name: 'Little Mei', title: 'Curious kid', look: { shirt: 0xf39c12, pants: 0x784212, hat: 'bun', hatColor: 0x1b1b1b, face: 'grin' }, pos: [3, 12], face: 0, marker: null, wander: 4 },
};

// Each NPC's talk handler is an async function given the game API.
// api: say(who, text), astro(text), ask(who, prompt, options, reward), match(config), pay(n), reward(n, why),
//      flag(k[,v]), item(k[,v]), artifact(name, desc), objective(text), done(questId), marker(npcId, m), portal()

export const OBJECTIVE_START = 'Find the nervous scholar near the Examination Hall (north, across the canal).';

export const INTRO = [
  { title: 'Bzzzt. Crunch. Oops.', body: 'Your time machine has crash-landed somewhere in the past. The only part still talking is the navigation astrolabe, <b>Astro</b>. He is not happy about it.', astro: 'Congratulations. You broke a machine that crosses all of human history. To fix it, we need to earn the money of every era we land in. Try not to embarrass me.' },
  { title: 'Prelude · Hangzhou, c. 1200 CE', body: 'You are in <b>Hangzhou</b>, capital of the {{song|Song dynasty}}. In 1127 northern invaders, the Jurchen, took northern China, so the Song moved south and rebuilt here. With perhaps a million people, Hangzhou may be the largest city on Earth.<br><br>The Song are famous for an <b>expert government</b>: officials are chosen through the {{exam|civil service exam}}, and they run a large {{bureaucracy}}. Thinkers are reviving Confucian ideas as {{neo|Neo-Confucianism}}.', astro: 'Translation: this is the most organized, most paperwork-heavy empire you have ever seen. I love it here.' },
  { title: 'Prelude · Why so rich?', body: 'Fast-growing {{champa|Champa rice}} from Southeast Asia means more food and more people. The {{canal|Grand Canal}} carries rice and goods north and south. Markets are booming, workshops pump out silk and {{porcelain}}, and the government prints {{paper|paper money}}.<br><br><b>Your goal:</b> earn <b>huizi</b> (Song paper money) by helping the people of Hangzhou. Collect enough and Astro can power up the time portal.', astro: 'Walk with WASD or the arrow keys, or tap the ground. Press E or tap the Talk button near people. Tap any <u>underlined word</u> if your brain needs help. It probably will.' },
];

export function quests(api, cast) {
  const { say, astro, ask, match, pay, reward, flag, item, artifact, objective, marker, portal } = api;

  return {
    async wei() {
      if (flag('weiDone')) {
        await say('wei', 'I feel ready! If I pass, my whole village eats for a year. If I fail... my mother will remind me for the rest of my life.');
        return;
      }
      if (flag('riceBought') && !flag('weiDone')) return weiFinal();
      if (flag('weiStarted')) {
        await say('wei', 'Did you find the {{champa|Champa rice}}? The merchant Jaya sells it at the canal dock. I cannot study on an empty stomach!');
        return;
      }
      flag('weiStarted', true);
      await say('wei', 'A stranger! With... a talking astrolabe? Never mind, I have no time to be amazed. The {{exam|civil service exam}} is in three days!');
      await say('wei', 'I have studied the Confucian classics for <b>fifteen years</b>. If I pass the highest level, I become an official. Me! A farmer\'s son!');
      await astro('Fifteen years of studying for one test. And you complain about a quiz on Friday.');
      await ask('wei', 'Quick, test me. Why does the Song emperor choose officials with an exam instead of just giving jobs to noble families?', [
        { t: 'To choose officials based on learning and ability, building a loyal, expert bureaucracy', ok: true },
        { t: 'To find the best generals to fight wars against the Mongols', why: 'The exam tested Confucian classics and writing, not military skill. The Song actually kept generals under the control of scholar-officials.' },
        { t: 'Because only Buddhist monks were allowed to govern', why: 'Monks did not run the government. Song officials were Confucian-educated scholars chosen by exam.' },
        { t: 'To make sure only the emperor\'s relatives held power', why: 'The opposite! The exam opened government jobs to men from many backgrounds (though rich families could still afford more study time).' },
      ], 15);
      await astro('Key idea: the exam created a {{meritocracy}}, at least in theory. Wealthy families still had an advantage, because they could pay for years of study. And only men could sit the exam.');

      await say('wei', 'Next, the <b>Five Relationships</b> of {{confucianism|Confucianism}}. Every relationship has a superior and an inferior. I keep mixing them up!');
      await match({
        title: 'The Five Relationships',
        intro: 'Match each <b>superior</b> to the person who owes them respect and obedience. In return, the superior must be kind and set a good example.',
        left: ['Ruler', 'Father', 'Husband', 'Elder brother', 'Friend'],
        right: ['Subject', 'Son', 'Wife', 'Younger brother', 'Friend'],
        reward: 15,
      });
      await say('wei', 'Yes! Order in the family creates order in the empire. If every son obeys his father, every subject obeys the emperor.');
      await astro('Notice something? Women only appear in one relationship, and they are on the bottom. {{neo|Neo-Confucianism}} strengthened {{patriarchy}} in Song China. That is AP exam gold.');

      await ask('wei', 'Last one. My teacher follows the great Master Zhu Xi. What makes this <i>Neo</i>-Confucianism "new"?', [
        { t: 'It mixes Confucian ethics with ideas borrowed from Buddhism and Daoism', ok: true },
        { t: 'It rejects Confucius completely and replaces him with the Buddha', why: 'It is still Confucianism at heart. It borrowed some Buddhist and Daoist ideas about the universe and the mind, but Confucian duties stayed at the center.' },
        { t: 'It was brought to China by Muslim merchants', why: 'Muslim merchants did trade in Song ports, but Neo-Confucianism was developed by Chinese scholars like Zhu Xi.' },
        { t: 'It says women should sit the exam too', why: 'Sadly, no. Neo-Confucianism reinforced male authority. Women could not take the civil service exam.' },
      ], 15);
      await say('wei', 'I feel smarter already. But my stomach is roaring louder than a Jurchen army. Please, bring me a bag of {{champa|Champa rice}}. Jaya the merchant sells it at the canal dock.');
      objective('Buy Champa rice from Jaya at the canal dock (east, by the boat).');
      marker('wei', null); marker('jaya', '!');
    },

    async jaya() {
      if (!flag('weiStarted')) {
        await say('jaya', 'Rice from Champa! Best rice in the world! Come back when you are hungry, friend.');
        return;
      }
      if (flag('riceBought')) {
        await say('jaya', 'Go, go! Your scholar friend needs that rice more than I need your company.');
        return;
      }
      await say('jaya', 'Greetings! I am Jaya, from the kingdom of Champa, down south along the coast. You know it as part of Vietnam in your time, I think?');
      await astro('Champa was a Hindu-Buddhist kingdom in central and southern Vietnam. Its neighbor to the north was {{dai-viet|Đại Việt}}.');
      await say('jaya', 'Two hundred years ago a Song emperor sent officials to bring our rice to China. Now everyone here wants it. Good for business!');
      await ask('jaya', 'Before I sell you any, tell me: why did {{champa|Champa rice}} change China so much?', [
        { t: 'It ripened fast and survived drought, so farmers got two harvests a year and the population grew', ok: true },
        { t: 'It was a luxury food that only the emperor was allowed to eat', why: 'Champa rice was the opposite of a luxury. It was a hardy everyday crop that fed millions of ordinary people.' },
        { t: 'It could grow in the snowy north, so people moved there', why: 'Rice needs warm, wet land. The big growth was in the south, along rivers and canals.' },
        { t: 'It replaced paper money as the main currency', why: 'Rice was often paid as taxes, but the Song also used copper coins and paper money like the huizi.' },
      ], 15);
      await say('jaya', 'Clever! More food, more people, more cities, more customers for me. That will be <b>5 huizi</b>, please.');
      await astro('Paying with paper. In most of the world in 1200 people would laugh at you. Here, it works because the Song government backs it.');
      await pay(5);
      item('champaRice', true); flag('riceBought', true);
      await say('jaya', 'Thank you! Tell your scholar the rice is fresh off the boat, straight down the {{canal|Grand Canal}}... well, from the sea and then the canal. Details!');
      objective('Bring the Champa rice back to Scholar Wei near the Examination Hall.');
      marker('jaya', null); marker('wei', '!');
    },

    async liu() {
      if (flag('teaDone')) {
        await say('liu', 'Come back any time. Second cup is half price. Paper money only, no chickens.');
        return;
      }
      await say('liu', 'Welcome to the Jade Spring Teahouse! Tea, snacks, gossip about the exam results. What will it be?');
      await say('liu', 'Wait. You are trying to pay me with a <i>chicken</i>? We are not in a village! In Hangzhou we use {{huizi|huizi}}, paper notes printed by the government.');
      await ask('liu', 'Help me explain it to the next confused customer. Why does the Song government print {{paper|paper money}}?', [
        { t: 'Trade was booming, and huge piles of copper coins were too heavy to carry for big deals', ok: true },
        { t: 'Because China had run out of all metals', why: 'China still minted many copper coins. Paper money was simply easier to carry as {{commerce|commerce}} grew.' },
        { t: 'Because the Mongols ordered it', why: 'The Mongols had not conquered China yet. They would later use paper money too, but the Song (and earlier Chinese merchants) came first.' },
        { t: 'To pay for building the pyramids', why: 'Wrong continent, wrong millennium. Astro is embarrassed for you.' },
      ], 10);
      await say('liu', 'Exactly. A merchant can carry a fortune in his sleeve. Just do not get it wet.');
      await astro('Bonus fact: printing too much paper money causes inflation, prices shooting up. The Song learned that the hard way.');
      artifact('Huizi banknote', 'A printed Southern Song note. Proof that paper can be money if a government stands behind it.');
      flag('teaDone', true); marker('liu', null);
    },

    async bo() {
      if (flag('boDone')) {
        await say('bo', 'Mind the vases. You break it, you buy it. In huizi.');
        return;
      }
      await say('bo', 'Celadon! Green as jade, smooth as a pond! Made in the great kilns, where hundreds of workers make thousands of pieces.');
      await astro('Hundreds of workers, thousands of pieces, no machines. Historians call that {{proto|proto-industrialization}}.');
      await ask('bo', 'Ships take my {{porcelain}} all the way to Southeast Asia, India, and East Africa. So, what does that tell you about the Song economy?', [
        { t: 'China was producing goods on a huge scale and was linked to trade networks across Afro-Eurasia', ok: true },
        { t: 'China refused all trade with foreigners', why: 'Not in the Song era! Song ports like Quanzhou were full of foreign merchants. (Later dynasties restricted trade at times.)' },
        { t: 'Porcelain was only made for the emperor', why: 'Some porcelain was imperial, but most was made for sale at home and abroad.' },
        { t: 'Everything was made in large factories with steam engines', why: 'Steam engines are about 600 years in the future (Unit 5). Song production used skilled hand labor in big workshops.' },
      ], 10);
      artifact('Celadon bowl', 'Song celadon ware. Shipped across the Indian Ocean, and proof of China\'s manufacturing power.');
      flag('boDone', true); marker('bo', null);
    },

    async official() {
      await say('official', 'Silence! I am an official of the Song. See my hat? The wings stop officials whispering to each other at court.');
      await say('official', 'I passed the {{exam|exam}} on my fourth attempt. Fourth! Now I collect taxes, judge cases, and fill out forms. So many forms.');
      await astro('Fun fact: the story about the hat wings stopping whispering is a popular legend. The paperwork part is completely true.');
    },

    async farmer() {
      await say('farmer', 'Two harvests a year with this rice! My grandfather only got one. Now I sell the extra in the city.');
      await astro('Extra food means surplus. Surplus feeds cities, workshops, and armies. Almost every empire in this course starts with food.');
    },

    async monk() {
      await say('monk', 'Peace, traveller. {{buddhism|Buddhism}} came to China from India long ago, along the trade routes.');
      await say('monk', 'Now many scholars mix our ideas into their Confucian books. They will not admit it, of course.');
      await astro('He means {{neo|Neo-Confucianism}}. Buddhism changed as it spread too. Chan Buddhism here is famous for meditation. In Japan it is called Zen.');
    },

    async boatman() {
      await say('boatman', 'The {{canal|Grand Canal}}! Built long ago by the Sui emperors. Grain, silk, and tax rice all float along it. And me. Mostly me.');
    },

    async kid() {
      const lines = [
        'Is that a talking astrolabe? Can it tell my fortune?',
        'My brother says when he passes the exam we will live in a big house. He has failed twice.',
        'Did you know you can buy dumplings with paper here? Paper! Like magic!',
      ];
      await say('kid', lines[Math.floor(Math.random() * lines.length)]);
      await astro('I do not tell fortunes. I tell <i>history</i>. Much more reliable. Usually.');
    },
  };

  async function weiFinal() {
    await say('wei', 'The rice! You are a hero. *munch munch* Now I can face the final practice question. Read this with me:');
    await ask('wei', `<div class="source"><div class="src-h">Source: an imagined memorial from a Song official to the emperor, written for practice</div>"Since our dynasty began, the empire has been governed by men who passed the examinations. They come from every province, and they owe their positions to Your Majesty, not to great families. Thus the generals obey the civil officials, and the realm is at peace."</div>Which conclusion is BEST supported by the source?`, [
        { t: 'The exam system helped emperors build a bureaucracy loyal to the state and limited the power of aristocrats and generals', ok: true },
        { t: 'The Song had no army and relied only on diplomacy', why: 'The source says generals obeyed civil officials, so there was an army. It was just controlled by scholar-officials.' },
        { t: 'Officials were chosen mainly by their family background', why: 'The source says the opposite: they owe their posts to the emperor, not to great families.' },
        { t: 'The exam was introduced by the Mongols', why: 'China\'s exam system was centuries old (it grew in the Sui and Tang eras). The Song expanded it.' },
      ], 30);
    await say('wei', 'I understand it now! The exam is not just a test. It is how the emperor holds the whole empire together. Thank you, traveller!');
    artifact('Examination brush', 'A scholar\'s writing brush, used for fifteen years of study. Hopefully not fifteen more.');
    item('champaRice', false);
    flag('weiDone', true); marker('wei', null);
    await reward(20, 'Mission complete: Cram for the Exam');
    await astro('Excellent. We have enough huizi to power the portal. It is opening at the south end of the main street. Next stop: {{dai-viet|Đại Việt}}, where they borrowed the exam but kicked out the Chinese rulers.');
    objective('Walk into the time portal at the south end of the main street.');
    portal();
  }
}

export const AMBIENT = {
  wei: 'Ruler and subject, father and son... ruler and subject, father and...',
  liu: 'Hot tea! Fresh dumplings!',
  bo: 'Celadon! Finest in the empire!',
  jaya: 'Champa rice! Two harvests a year!',
  official: 'Hmph. Forms, forms, forms.',
};
