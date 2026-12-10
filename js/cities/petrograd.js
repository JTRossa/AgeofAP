// Level 7 · City 2: Petrograd, 25 October 1917 (7 November in the Western calendar)
// AP World History: Modern, Topic 7.1 Shifting Power After 1900 (the Russian Revolution) and 7.4 (the war's effects
// on Russia), with a look ahead to Soviet rule.
// Structure: opening film → 2 big puzzles (The Bread Ledger, Seize the Bridges) + 2 game shows, plus the hunt.
import { buildPetrograd } from './petrograd-world.js';
import { breadLedger, seizeBridges } from '../puzzles33.js';
import { quizShow } from '../quizshow.js';

export const buildWorld = buildPetrograd;
export const MUSIC = { intro: 'audio/music/petrograd-intro.mp3', walk: 'audio/music/petrograd-walk.mp3' };
export const VOICES = { anna: 430, host: 230, antonov: 250, kollontai: 380, lenin: 260, reed: 300, maria: 460, vanya: 520 };
export const LOWER = ['bolsheviks', 'soviet', 'provisional', 'peacelandbread'];
export const NEXT = null;
export const START_HINT = 'The <b>!</b> marks your mission. Anna, a textile worker, is in the bread queue outside the bakery on the east side.';
export const GAMES = { bread: p => breadLedger(p), bridges: p => seizeBridges(p), quiz1: () => quizShow(QUIZ1), final: () => quizShow(QUIZ_FINAL) };
export const GAME_NAMES = { bread: 'The Bread Ledger', bridges: 'Seize the Bridges', quiz1: 'Time Trivia: Petrograd Round 1', final: 'Time Trivia: Petrograd Grand Final' };

export const WARDROBE = [
  { id: 'worker', name: 'Factory worker', note: 'A padded jacket, a cap and boots. Petrograd\'s factory workers, many of them women, were the backbone of the revolution.', boy: { shirt: 0x3a3a42, pants: 0x2a2a2e, belt: 0x1b1b1b, hat: 'cap', hatColor: 0x2a2a2e }, girl: { shirt: 0x5a3a3a, pants: 0x3a3a42, robe: true, belt: 0x1b1b1b, hat: 'headwrap', hatColor: 0x8a2a2a } },
  { id: 'sailor', name: 'Baltic sailor', note: 'A striped vest, a dark jacket and a cap with ribbons. The sailors of the Kronstadt naval base were among the most radical supporters of the Bolsheviks.', boy: { shirt: 0x1b2a4a, pants: 0x1b2a4a, belt: 0x1b1b1b, hat: 'cap', hatColor: 0x1b1b1b }, girl: { shirt: 0x1b2a4a, pants: 0x1b2a4a, belt: 0x1b1b1b, hat: 'cap', hatColor: 0x1b1b1b, hair: 'bun' } },
  { id: 'student', name: 'Student', note: 'A student\'s greatcoat. Students had joined revolutionary circles in Russia since the 1860s.', boy: { shirt: 0x4a4a5a, pants: 0x2a2a3a, robe: true, belt: 0xd4a017, hat: 'cap', hatColor: 0x2a2a3a }, girl: { shirt: 0x4a3a5a, pants: 0x2a2a3a, robe: true, belt: 0x1b1b1b, hat: 'none', hair: 'braids' } },
];

export const LEVEL = {
  id: 'L7-petrograd',
  title: 'Level 7 · Global Conflict',
  place: 'Petrograd, Russia · 25 October 1917',
  currency: { name: 'rubles', label: 'Paper rubles', glyph: '₽', note: 'Paper rubles, losing value every week. The government printed money to pay for the war, and prices in Petrograd rose many times over in 1917.', rate: 0.5 },
  start: { x: 0, z: 19 },
  artifactsTotal: 5,
  cityName: 'Petrograd',
};

export const GLOSSARY = {
  'bolsheviks': { term: 'Bolsheviks', def: 'The radical Marxist party led by Lenin. They seized power in October 1917 and became the Communist Party.', vi: 'những người Bolshevik' },
  'soviet': { term: 'Soviet', def: 'A council of workers\' and soldiers\' delegates. The Petrograd Soviet shared power with the Provisional Government in 1917.', vi: 'Xô viết (hội đồng)' },
  'provisional': { term: 'Provisional Government', def: 'The temporary government formed after the tsar abdicated in February 1917. It kept fighting the war and was overthrown in October.', vi: 'Chính phủ Lâm thời' },
  'peacelandbread': { term: '"Peace, Land and Bread"', def: 'The Bolshevik slogan: peace for soldiers, land for peasants and bread for hungry workers.', vi: '"Hòa bình, Ruộng đất và Bánh mì"' },
  'marxism': { term: 'Marxism', def: 'The ideas of Karl Marx: history is a struggle between classes, and workers will one day overthrow capitalism and share property in common.', vi: 'chủ nghĩa Marx' },
  'brestlitovsk': { term: 'Treaty of Brest-Litovsk (1918)', def: 'The treaty that took Soviet Russia out of World War I, giving Germany huge territories in the west.', vi: 'Hòa ước Brest-Litovsk' },
  'civilwar': { term: 'Russian Civil War (1918 to 1921)', def: 'The war between the Bolshevik Reds and their many opponents, the Whites. Millions died from fighting, terror, disease and famine.', vi: 'Nội chiến Nga' },
  'ussr': { term: 'USSR (Soviet Union)', def: 'The Union of Soviet Socialist Republics, created in 1922: a one-party communist state.', vi: 'Liên Xô' },
};

export const CAST = {
  anna: { name: 'Anna Petrovna', title: 'Textile worker from the Vyborg side', look: { shirt: 0x5a3a3a, pants: 0x3a3a42, robe: true, hat: 'headwrap', hatColor: 0x8a2a2a, face: 'worried', belt: 0x1b1b1b, hair: 'bun' }, pos: [13.2, 3], face: -Math.PI / 2, marker: '!' },
  host: { name: 'Pavel', title: 'Sailor from Kronstadt, and game show host', look: { shirt: 0x1b2a4a, pants: 0x1b2a4a, hat: 'cap', hatColor: 0x1b1b1b, face: 'grin', belt: 0x1b1b1b }, pos: [-7.4, -3.8], face: Math.PI / 2, marker: null },
  antonov: { name: 'Vladimir Antonov-Ovseenko', title: 'Military Revolutionary Committee', look: { shirt: 0x3a3a3a, pants: 0x2a2a2e, hat: 'cap', hatColor: 0x2a2a2e, face: 'beard', belt: 0x1b1b1b, hair: 'long', hairColor: 0x3a2a1a }, pos: [2, -5.4], face: 0, marker: null },
  kollontai: { name: 'Alexandra Kollontai', title: 'Bolshevik leader and writer on women\'s rights', look: { shirt: 0x3a2a3a, pants: 0x3a2a3a, robe: true, hat: 'none', face: 'smile', belt: 0xb8281c, hair: 'bun' }, pos: [-16.4, 4], face: Math.PI / 2, marker: null },
  lenin: { name: 'Vladimir Lenin', title: 'Leader of the Bolsheviks', look: { shirt: 0x2a2a2e, pants: 0x2a2a2e, hat: 'cap', hatColor: 0x2a2a2e, face: 'beard', belt: 0x1b1b1b }, pos: [-16.4, 8.6], face: Math.PI / 2, marker: null },
  reed: { name: 'John Reed', title: 'American journalist', look: { shirt: 0x6a5a4a, pants: 0x4a4a4a, hat: 'cap', hatColor: 0x4a4a4a, face: 'smile', belt: 0x3a2a1a }, pos: [6, 12.6], face: -Math.PI / 2, marker: null },
  maria: { name: 'Maria', title: 'Soldier of the Women\'s Battalion', look: { shirt: 0x6a6a4a, pants: 0x6a6a4a, hat: 'cap', hatColor: 0x5a5a3a, face: 'stern', belt: 0x3a2a1a }, pos: [-1, -8.6], face: 0, marker: null },
  vanya: { name: 'Vanya', title: 'Newspaper boy', look: { shirt: 0x6a4a3a, pants: 0x3a3a42, hat: 'cap', hatColor: 0x3a3a42, face: 'grin' }, pos: [-2.2, 17.4], face: 0, marker: '?' },
};

export const OBJECTIVE_START = 'Find Anna, the textile worker, in the bread queue outside the bakery (east).';

export const CINEMATIC = [
  { type: 'image', audio: 'audio/l7b/cine1.mp3', dur: 16.5, text: 'Russia, 1917. Three years of war have killed or wounded millions of Russian soldiers. In the cities there is no bread, and in February, starting with women in the bread lines, Petrograd rose up.',
    imgs: [{ file: '19170704 Riot on Nevsky prosp Petrograd.jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'Nevsky Prospekt, Petrograd, July 1917, as troops open fire on demonstrators. Public domain.' }] },
  { type: 'image', audio: 'audio/l7b/cine2.mp3', dur: 8.5, text: 'Within a week the tsar, Nicholas the Second, gave up his throne. Three hundred years of Romanov rule were over.',
    imgs: [{ file: 'Nikolaus II. (Russland).jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'Nicholas II at Tsarskoye Selo after his abdication, spring 1917. Public domain.' }] },
  { type: 'game', audio: 'audio/l7b/cine3.mp3', dur: 14.0, text: 'But the new Provisional Government kept fighting the war. Through the summer and autumn, a small, disciplined party, the Bolsheviks, promised what people wanted most: peace, land and bread.',
    from: [-30, 14, 16], to: [-12, 9, 12], look: [-22, 3, 6], lookTo: [-18, 3, 6] },
  { type: 'image', audio: 'audio/l7b/cine4.mp3', dur: 14.4, text: 'Tonight, the twenty-fifth of October, the Bolsheviks have taken the bridges and the telegraph. Their proclamation says the Provisional Government is deposed. Only the Winter Palace still holds out.',
    imgs: [{ file: 'Milrevkom proclamation.jpg', kb: 'zoomIn', contain: true, bg: '#1b1b1b', credit: 'Proclamation of the Military Revolutionary Committee, 25 October 1917. Public domain.' }] },
  { type: 'game', audio: 'audio/l7b/cine5.mp3', dur: 4.6, text: 'Welcome to Petrograd, on the night of the revolution.',
    from: [0, 26, 44], to: [0, 9, 30], look: [0, 1, 19], lookTo: [0, 1, 19] },
];

export const INTRO = [
  { title: 'Welcome to Petrograd', body: 'Tap <span class="term" data-k="bolsheviks">underlined words</span> for definitions and the Vietnamese.<br><br>The money here is the paper <b>ruble</b>, losing value by the week.', astro: 'In Ypres you saw the war in the trenches. Here you see what the war did at home: it broke the Russian Empire. Watch who promises what, and remember that promises made in a revolution are not always kept.' },
];

export function quests(api) {
  const { say, astro, flag, artifact, objective, marker, portal, play } = api;
  return {
    async anna() {
      if (flag('breadDone')) { await say('anna', 'At least the cards are counted. Go and see Pavel, the sailor by the barricade. He thinks he is a comedian.'); return; }
      if (api.progressOf('bread')) await say('anna', 'Back to the ledger? Good.');
      else {
        await say('anna', 'Anna Petrovna, from the Vyborg mills. I have stood in this queue since four this morning. In February it was women like me who walked out of the factories shouting "Bread!" The tsar fell in a week. And still there is no bread. Help me count the ration cards, so nobody cheats.');
        await astro('The war wrecked Russia\'s railways and grain could not reach the cities. Bread and the war, more than ideas, toppled the tsar. The Kakuro puzzle from Isfahan: digits 1 to 9, no repeats in a run.');
      }
      const r = await play('bread');
      if (r.exited) { await say('anna', 'Go. I am not going anywhere. This queue certainly isn\'t.'); return; }
      flag('breadDone', true); marker('anna', null);
      artifact('A bread ration card', 'A printed card good for a few hundred grams of bread a day, when there was bread at all.');
      await say('anna', 'Thank you. Take this, I have two. Now go and see Pavel the sailor, by the barricade near the column.');
      objective('Find Pavel, the sailor, by the barricade (north-west of the square).');
      marker('host', '!');
    },
    async host() {
      if (flag('breadDone') && !flag('quiz1Done')) {
        await say('host', 'Comrade! Pavel, from the cruiser Aurora, well, from Kronstadt, but tonight from the Aurora! Sit on this log. It is the only seat left in Russia. Welcome to Astro\'s Time Trivia, revolution edition!');
        const r = await play('quiz1');
        if (r.exited) { await say('host', 'Deserting already? We shoot deserters. Joking! Mostly.'); return; }
        flag('quiz1Done', true); marker('host', null);
        artifact('A sailor\'s cap ribbon', 'A black ribbon from a Baltic Fleet cap. Kronstadt sailors were the shock troops of October; in 1921 they rebelled against the Bolsheviks and were crushed.');
        await say('host', 'Good! Comrade Antonov-Ovseenko needs help, by the column. He is taking the bridges. With a hat like that, he needs all the help he can get.');
        objective('Find Antonov-Ovseenko in Palace Square, by the column.');
        marker('antonov', '!');
        return;
      }
      await say('host', 'The Provisional Government says "wait for the elections". The Bolsheviks say "now". Guess which one sailors like better.');
    },
    async antonov() {
      if (flag('bridgesDone')) { await say('antonov', 'The bridges are ours. Comrade Kollontai is at Smolny, our headquarters on the west side. Go.'); return; }
      if (!flag('quiz1Done')) { await say('antonov', 'Antonov-Ovseenko. No time. Later.'); return; }
      if (api.progressOf('bridges')) await say('antonov', 'Back to the bridges? Good.');
      else {
        await say('antonov', 'Antonov-Ovseenko, Military Revolutionary Committee. Petrograd is built on islands. Whoever holds the bridges holds the city. Help me plan which bridges to take tonight.');
        await astro('On 24 and 25 October, Red Guards and soldiers took the bridges, telegraph, stations and power plants with almost no fighting. Antonov-Ovseenko led the capture of the Winter Palace. Twenty years later Stalin had him shot. It is the Hashi puzzle again: link every island.');
      }
      const r = await play('bridges');
      if (r.exited) { await say('antonov', 'Then go. Time is short.'); return; }
      flag('bridgesDone', true); marker('antonov', null);
      artifact('A Red Guard armband', 'A red cloth armband worn by armed workers of the Red Guard in 1917.');
      await say('antonov', 'Excellent. Now to Smolny, on the west side. Comrade Kollontai is waiting.');
      objective('Meet Alexandra Kollontai at Smolny (west).');
      marker('kollontai', '!');
    },
    async kollontai() {
      if (flag('finalDone')) { await say('kollontai', 'Go. We have promised the world a new kind of society. Now we must see what we really build.'); return; }
      if (!flag('bridgesDone')) { await say('kollontai', 'Alexandra Kollontai. The Congress of Soviets is meeting. Later.'); return; }
      if (!flag('kTalked')) {
        flag('kTalked', true);
        await say('kollontai', 'Alexandra Kollontai. Tomorrow I become People\'s Commissar for Social Welfare, one of the first women in any government in the world. We will give women equal rights, equal pay, divorce, maternity care. Equality, not on paper, but in life.');
        await astro('Russian women had won the vote in July 1917, and Soviet Russia gave them legal equality early. But serious note: the Bolsheviks also shut down the elected Constituent Assembly in January 1918 when they lost the vote, created the Cheka secret police, and fought a {{civilwar|civil war}} in which millions died. Under Stalin, forced collectivization caused a famine in 1932 and 1933 that killed millions, especially in Ukraine.');
        await say('kollontai', 'History will judge us. You, judge yourself first. A test.');
      }
      const r = await play('final');
      if (r.exited) { await say('kollontai', 'Go, then.'); return; }
      flag('finalDone', true); marker('kollontai', null);
      artifact('The Decree on Peace', 'A printed copy of the Bolsheviks\' first decree, 26 October 1917, calling for an immediate end to the war without annexations.');
      await astro('Petrograd complete. War, hunger and a weak government let a small, determined party take power, and the first communist state was born. Next: Shanghai, 1937, where Japan\'s empire invades China. The portal is south.');
      objective('Walk south to the time portal.');
      portal();
    },
    async lenin() {
      await say('lenin', 'Lenin. The Provisional Government is finished. We will hand the land to the peasants, the factories to the workers, and make peace now. And then, the revolution will spread to Germany, to all of Europe!');
      await astro('Lenin returned from exile in April 1917, in a sealed train the German government arranged, hoping he would take Russia out of the war. He did, in the {{brestlitovsk|Treaty of Brest-Litovsk}}. The revolution did not spread to Europe as he hoped.');
    },
    async reed() {
      await say('reed', 'John Reed, from Oregon, writing for the American socialist press. I have been running around this city for days. I am going to call my book "Ten Days That Shook the World".');
      await astro('Reed\'s book, published in 1919, is an eyewitness account, and openly sympathetic to the Bolsheviks. A historian would use it carefully: vivid details, strong bias.');
    },
    async maria() {
      await say('maria', 'Maria, of the Women\'s Battalion. We volunteered to fight the Germans and shame the men who deserted. Tonight they ordered us to guard the Winter Palace against our own people. I do not know who the enemy is any more.');
      await astro('A company of the 1st Petrograd Women\'s Battalion really did help defend the Winter Palace that night. The palace fell in the early hours of 26 October, with little bloodshed.');
    },
    async vanya() {
      if (flag('huntDone')) { await say('vanya', 'You found them all! Extra, extra! When I grow up I will be a pilot. Or a poet.'); return; }
      if (flag('huntStarted')) { await say('vanya', `You have found ${api.inventionsFound()} of 5! Use the radar. More bars means closer!`); return; }
      marker('vanya', null);
      await say('vanya', 'Newspapers! Every party has one! Hey, five things got dropped around the city tonight. Help me find them?');
      await astro('Radar on. Five pieces of a revolution.');
      flag('huntStarted', true);
      api.startHunt();
    },
  };
}

export const QUIZ1 = {
  title: 'Petrograd Round 1 · The Fall of the Tsar',
  subtitle: 'Live from a barricade on Palace Square, October 1917',
  time: 25,
  friend: { name: 'Anna Petrovna' },
  questions: [
    { q: 'What began the February Revolution of 1917 in Petrograd?', options: [{ t: 'Women workers protesting about bread on International Women\'s Day', ok: true }, { t: 'A German invasion of the city' }, { t: 'Lenin\'s return from exile' }, { t: 'The sinking of the cruiser Aurora by a German submarine near the city' }], why: 'Bread, war and strikes.' },
    { q: 'What happened to Tsar Nicholas II in March 1917?', options: [{ t: 'He abdicated, giving up the throne', ok: true }, { t: 'He won a great victory against Germany' }, { t: 'He became a Bolshevik and joined Lenin' }, { t: 'He moved the capital to Moscow' }], why: 'The end of three centuries of Romanov rule.' },
    { q: 'What was the Provisional Government\'s biggest mistake?', options: [{ t: 'It kept fighting World War I', ok: true }, { t: 'It gave all land to peasants at once' }, { t: 'It made peace with Germany immediately' }, { t: 'It restored the tsar' }], why: 'The war destroyed its support.' },
    { q: 'What was a soviet?', options: [{ t: 'A council of workers\' and soldiers\' delegates', ok: true }, { t: 'The parliament created by the tsar in 1905' }, { t: 'A type of warship used by the Baltic Fleet' }, { t: 'A secret police force created by the tsar' }], why: '{{soviet|Soviet}}.' },
    { q: 'What did the Bolshevik slogan promise?', options: [{ t: 'Peace, land and bread', ok: true }, { t: 'Liberty, equality and fraternity' }, { t: 'Rich country, strong army' }, { t: 'God, tsar and fatherland' }], why: '{{peacelandbread|"Peace, Land and Bread"}}.' },
    { q: 'Whose ideas did the Bolsheviks follow?', options: [{ t: 'Karl Marx\'s', ok: true }, { t: 'Adam Smith\'s' }, { t: 'John Locke\'s' }, { t: 'Confucius\'s' }], why: '{{marxism|Marxism}}.' },
    { q: 'Why did the German government help Lenin return to Russia in 1917?', options: [{ t: 'It hoped he would take Russia out of the war', ok: true }, { t: 'It supported communism and wanted it to spread' }, { t: 'Lenin was German by birth and loyal to the Kaiser' }, { t: 'It wanted Russia to win' }], why: 'The sealed train.' },
    { q: 'Which group most strongly supported the Bolsheviks in Petrograd?', options: [{ t: 'Factory workers, soldiers and sailors', ok: true }, { t: 'Nobles and landowners from the countryside' }, { t: 'Priests of the Orthodox Church' }, { t: 'Foreign businessmen who owned factories' }], why: 'The urban working class and the garrison.' },
  ],
};

export const QUIZ_FINAL = {
  title: 'Petrograd Grand Final · The October Revolution',
  subtitle: 'Live from Smolny, with Alexandra Kollontai',
  time: 30,
  friend: { name: 'John Reed' },
  questions: [
    { q: 'Which BEST explains why the Bolsheviks were able to seize power in October 1917?', options: [{ t: 'War, hunger and a weak government gave a disciplined party its chance', ok: true }, { t: 'They won a majority in a free national election' }, { t: 'Britain and France helped them' }, { t: 'The tsar handed power to Lenin' }], why: 'Causation: crisis plus organization.' },
    { q: 'How did Soviet Russia leave World War I?', options: [{ t: 'The Treaty of Brest-Litovsk, giving up huge territories to Germany', ok: true }, { t: 'By defeating Germany in 1918' }, { t: 'The Treaty of Versailles' }, { t: 'It never left the war, and fought on until November 1918' }], why: '{{brestlitovsk|Brest-Litovsk}}, March 1918.' },
    { q: 'What followed the revolution in 1918 to 1921?', options: [{ t: 'A civil war between Reds and Whites', ok: true }, { t: 'A long period of peace and free elections' }, { t: 'The return of the tsar with British help' }, { t: 'A Japanese occupation of Moscow' }], why: '{{civilwar|The Russian Civil War}}.' },
    { q: 'Which BEST compares the Russian and Mexican revolutions?', options: [{ t: 'Both promised land to peasants and overthrew old regimes', ok: true }, { t: 'Both restored monarchies after a short period of republican rule' }, { t: 'Both were led by foreign armies' }, { t: 'Both ended in the same year' }], why: 'Topic 7.1: shifting power after 1900.' },
    { q: 'What kind of state did the USSR become?', options: [{ t: 'A one-party communist dictatorship', ok: true }, { t: 'A multiparty democracy with free elections' }, { t: 'A constitutional monarchy' }, { t: 'A British colony ruled from India' }], why: '{{ussr|USSR}}, 1922.' },
    { q: 'What were Stalin\'s Five-Year Plans (from 1928)?', options: [{ t: 'State plans to industrialize rapidly, with forced collectivization of farms', ok: true }, { t: 'Plans to return land to private owners' }, { t: 'Plans to join the League of Nations' }, { t: 'Plans to reduce industry and return workers to small family farms' }], why: 'Rapid industry at a terrible human cost.' },
    { q: 'What was a result of forced collectivization in the early 1930s?', options: [{ t: 'A famine that killed millions, especially in Ukraine', ok: true }, { t: 'Food surpluses across the USSR, which were exported to Europe' }, { t: 'The end of the Communist Party' }, { t: 'Freedom for peasants to leave farms' }], why: 'The famine of 1932 to 1933; in Ukraine called the Holodomor.' },
    { q: 'How did the Russian Revolution affect the wider world?', options: [{ t: 'It inspired communist movements and alarmed capitalist governments', ok: true }, { t: 'It had no effect outside Russia' }, { t: 'It ended all empires in 1918 and made every colony independent' }, { t: 'It made Russia a colony of Germany' }], why: 'A new global ideological rivalry began.' },
    { q: 'The Mexican Revolution began in 1910. What did Mexico\'s Constitution of 1917 promise?', options: [{ t: 'A return to rule by the Spanish crown and the Catholic Church' }, { t: 'Land reform, rights for workers and national control of oil and minerals', ok: true }, { t: 'The end of all private property and a one-party communist state' }, { t: 'Union with the United States as a group of new states' }], why: 'Topic 7.1. Peasant armies under Zapata and Villa fought for land. The 1917 constitution promised land reform and labor rights, in the same year as the Russian revolutions.' },
    { q: 'What happened to the Ottoman Empire after its defeat in World War I?', options: [{ t: 'It joined the Soviet Union as a new republic of Muslim peoples under a communist government' }, { t: 'It broke up, and Mustafa Kemal Atatürk founded a secular Republic of Turkey in 1923', ok: true }, { t: 'It survived until 1945 under a new sultan chosen by Britain' }, { t: 'It became a German colony under the Treaty of Versailles' }], why: 'Topic 7.1. Three great land empires collapsed in these years: Qing China (1911 to 1912), Russia (1917) and the Ottoman Empire (1922).' },
    { q: 'Which revolution ended more than two thousand years of rule by emperors in China?', options: [{ t: 'The Taiping Rebellion, which put a peasant king on the throne in Beijing' }, { t: 'The 1911 Revolution, which replaced the Qing dynasty with a republic', ok: true }, { t: 'The Boxer Uprising, which drove the foreign powers out of China' }, { t: 'The Opium War of 1839 to 1842' }], why: 'Topic 7.1. Sun Yat-sen became the first provisional president of the Republic of China in 1912. The new republic was weak, and warlords soon divided the country.' },
    { q: 'What began the Great Depression in 1929?', options: [{ t: 'A second world war that destroyed the factories of Europe and East Asia' }, { t: 'A US stock market crash, then bank failures and falling world trade', ok: true }, { t: 'A sudden rise in the price of oil from the Middle East' }, { t: 'The Soviet Union closing its borders to foreign goods' }], why: 'Topic 7.4. The crash spread around the world as banks failed, trade collapsed and tens of millions lost their jobs.' },
    { q: 'How did many governments respond to the Great Depression?', options: [{ t: 'By ending all taxes so that people could spend more money in shops and markets' }, { t: 'By taking a larger role in the economy, as in the US New Deal', ok: true }, { t: 'By giving up their colonies to save money' }, { t: 'By copying the Soviet Five-Year Plans exactly' }], why: 'Topic 7.4. The New Deal in the United States, fascist economies in Italy and Germany, and the Soviet Five-Year Plans all increased state control of the economy, in very different ways.' },
    { source: { h: 'Source: Military Revolutionary Committee proclamation, 25 October 1917 (paraphrased)', text: '"The Provisional Government has been overthrown. State power has passed into the hands of the Military Revolutionary Committee, which stands at the head of the Petrograd workers and garrison."' }, q: 'What does this source claim?', options: [{ t: 'Power has passed from the Provisional Government to the soviet\'s committee', ok: true }, { t: 'The tsar has returned to power' }, { t: 'Elections will be held tomorrow' }, { t: 'Russia has won the war against Germany and its allies, and the soldiers can come home' }], why: 'A claim of power, made as it was being seized.' },
    { source: { h: 'Same source', text: '"...State power has passed into the hands of the Military Revolutionary Committee..."' }, q: 'Why might a historian be cautious about this source?', options: [{ t: 'It was written by the Bolsheviks to persuade people their takeover was complete', ok: true }, { t: 'It was written decades after the event' }, { t: 'It was written by the tsar' }, { t: 'It is a private letter that was never meant to be read by the public' }], why: 'Sourcing: purpose and audience.' },
  ],
};

export function journal(state) {
  const f = state.flags;
  return [
    { done: f.breadDone, started: true, name: 'Big puzzle: The Bread Ledger', hint: 'Anna, in the bread queue (east).', game: 'bread' },
    { done: f.quiz1Done, started: f.breadDone, name: 'Game show: Petrograd Round 1', hint: f.breadDone ? 'Pavel the sailor, by the barricade.' : 'Locked.', game: 'quiz1' },
    { done: f.bridgesDone, started: f.quiz1Done, name: 'Big puzzle: Seize the Bridges', hint: f.quiz1Done ? 'Antonov-Ovseenko, by the column.' : 'Locked.', game: 'bridges' },
    { done: f.finalDone, started: f.bridgesDone, name: 'Game show: Petrograd Grand Final', hint: f.bridgesDone ? 'Alexandra Kollontai, at Smolny (west).' : 'Locked.', game: 'final' },
  ];
}
export const RESULTS = [['bread', 'The Bread Ledger'], ['quiz1', 'Time Trivia Round 1'], ['bridges', 'Seize the Bridges'], ['final', 'Petrograd Grand Final']];
export const LEARNED = 'World War I brought defeat and hunger to Russia. In February 1917 bread protests toppled the tsar, but the {{provisional|Provisional Government}} kept fighting. Promising {{peacelandbread|"Peace, Land and Bread"}}, Lenin\'s {{bolsheviks|Bolsheviks}}, inspired by {{marxism|Marxism}} and backed by the {{soviet|soviets}}, seized power in October. They left the war at {{brestlitovsk|Brest-Litovsk}}, won a brutal {{civilwar|civil war}} and created the {{ussr|USSR}}, a one-party state.';

export const INVENTIONS = [
  { id: 'paper', name: 'A Bolshevik newspaper', ic: '📰', pos: [-24, -6], text: 'Pravda, "Truth", the Bolshevik newspaper. Every party had its own paper in 1917, and newspapers were shut down and reopened again and again.' },
  { id: 'telegraph', name: 'A telegraph tape', ic: '📡', pos: [22, -6], text: 'Seizing the telegraph meant controlling the news. One of the first places the Red Guards took.' },
  { id: 'rifle', name: 'A Mosin rifle', ic: '🪖', pos: [-10, 16], text: 'The standard Russian rifle. Soldiers who refused to fire on crowds in February decided the fate of the tsar.' },
  { id: 'samovar', name: 'A samovar', ic: '🫖', pos: [12, 18], text: 'A Russian tea urn. Even on the night of the revolution, the samovars at Smolny never stopped boiling.' },
  { id: 'poster', name: 'A Constituent Assembly poster', ic: '🗳️', pos: [24, 12], text: 'A poster for the elections of November 1917. The Bolsheviks lost, and dissolved the Assembly after one day in January 1918.' },
];
export const HUNT_HINT = 'Vanya, the newspaper boy, near the portal path on the south side.';
export const HUNT_DONE = { artifact: ['Pieces of a revolution', 'A newspaper, a telegraph tape, a rifle, a samovar and an election poster: words, guns and votes, all fighting for power.'], kid: 'vanya', bubble: 'All five! Vanya will want to see these. Go and tell him.' };
