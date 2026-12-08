// Singapore puzzles: Shophouse Signs (the nonogram engine; tools/gen_singapore.py checks each picture is unique)
// and Weighing the Tin (the balance engine).
import { mudCloth } from './puzzles5.js';
import { churnOcean } from './puzzles3.js';

/* ===================== SHOPHOUSE SIGNS (nonogram engine) ===================== */
const SIGNS = [{"rows": [[1], [3], [1], [1], [1, 1, 1], [2, 1, 2], [5]], "cols": [[2], [2], [1, 1], [7], [1, 1], [2], [2]], "sol": ["...#...", "..###..", "...#...", "...#...", "#..#..#", "##.#.##", ".#####."]}, {"rows": [[1], [2], [3], [4], [5, 1], [1, 2], [9], [7], [5]], "cols": [[1], [1, 2], [2, 3], [3, 3], [9], [4, 3], [3], [4], [2]], "sol": ["....#....", "....##...", "...###...", "..####...", ".#####.#.", "....#..##", "#########", ".#######.", "..#####.."]}, {"rows": [[3], [1], [1], [2, 2], [2, 2], [10], [1, 1, 1, 1], [10], [8], [6]], "cols": [[3], [1, 2], [1, 3], [7], [3, 3], [1, 1, 3], [10], [1, 3, 3], [1, 2], [3]], "sol": [".....###..", "......#...", "......#...", "...##.##..", "...##.##..", "##########", "#..#..#..#", "##########", ".########.", "..######.."]}];
const SIGN_TEXT = [
  { title: 'The shipping agent', tip: 'The numbers tell you how many squares are painted in each row and column, in order. "1 1" means one square, a gap, then another. Tap to paint. Switch to ✕ to mark empty squares.', fact: 'Singapore was a free port: no duties on goods. Ships of every flag stopped here between India and China, and after the Suez Canal opened in 1869, between Europe and Asia too.' },
  { title: 'The junk trader', tip: 'Start with the long rows: a 9 in a row of 9 fills the whole row.', fact: 'Chinese junks still sailed in each year on the monsoon from Xiamen and Guangzhou, carrying goods and thousands of migrants looking for work.' },
  { title: 'The steamship company', tip: 'Ten by ten. Work across and down, back and forth. Use ✕ marks to keep track.', fact: 'By 1890 steamships carried most of the trade, coaling at Singapore\'s Tanjong Pagar docks. The port handled more shipping every year than almost anywhere in Asia.' },
];
export function shophouseSigns(progress = null) {
  return mudCloth(progress, { levels: SIGNS, text: SIGN_TEXT, name: 'Shophouse Signs', done: 'The sign is painted!', next: 'Next sign ▸', win: 'Beautiful! The sign is ready to hang.', cls: 'kufic' });
}

/* ===================== WEIGHING THE TIN (balance engine) ===================== */
const TIN = [{"slots": 4, "L": [6, 6], "R": [1, 4], "fixL": [], "fixR": [], "nsol": 1, "total": 72, "solL": [[1, 6], [2, 6]], "solR": [[2, 1], [4, 4]]}, {"slots": 5, "L": [6, 8, 8], "R": [3, 7], "fixL": [], "fixR": [], "nsol": 1, "total": 600, "solL": [[1, 8], [2, 6], [3, 8]], "solR": [[3, 3], [5, 7]]}, {"slots": 5, "L": [6, 7, 8], "R": [4, 6, 6], "fixL": [[2, 5]], "fixR": [[5, 4]], "nsol": 1, "total": 288, "solL": [[1, 6], [3, 8], [4, 7]], "solR": [[2, 6], [3, 4], [4, 6]]}, {"slots": 6, "L": [4, 6, 7, 9], "R": [2, 2, 7], "fixL": [], "fixR": [], "nsol": 1, "total": 21600, "solL": [[1, 9], [2, 6], [3, 7], [4, 4]], "solR": [[3, 2], [5, 2], [6, 7]]}];
const TIN_TEXT = [
  { title: 'A small ingot', tip: 'Ingots of tin hang on the left, brass weights on the right. Turning force = weight × distance from the center. Hang everything so the beam is level.', fact: 'Tin was mined by Chinese workers in the Malay states, smelted, and shipped through Singapore. Industrial countries needed it for tin cans, which kept food from spoiling.', showNums: true },
  { title: 'Three ingots', tip: 'A light weight far out balances a heavy ingot close in.', fact: 'The Malay peninsula produced more tin than anywhere else in the world by the 1880s. Britain made the Malay sultans accept British "Residents", advisers who really ran their states.', showNums: true },
  { title: 'The sealed weights', tip: 'Some ingots and weights are sealed and cannot move. Now only the tilt tells you which side is heavier.', fact: 'Most tin miners were Chinese migrants, recruited through "coolie brokers". Many arrived in debt for their passage and worked for years to pay it off.', showNums: false },
  { title: 'The great weighing', tip: 'Seven items. Think before you hang: every move counts.', fact: 'In the 1890s, rubber trees from Brazil, smuggled out by the British and tested in Singapore\'s Botanic Gardens, began to be planted across Malaya. Rubber soon joined tin as its great export.', showNums: false },
];
export function weighTin(progress = null) {
  return churnOcean(progress, {
    levels: TIN, text: TIN_TEXT, namesL: ['tin ingot', 'tin ingot', 'tin ingot', 'tin ingot', 'tin ingot', 'tin ingot', 'tin ingot'], namesR: ['brass weight', 'brass weight', 'brass weight', 'brass weight', 'brass weight', 'brass weight'],
    name: 'Weighing the Tin', nextTitle: 'The beam is level!', doneTitle: 'A fair weighing!', nextBtn: 'Next weighing ▸', cls: 'steel',
    scene: '<div class="ch-head">⚖️</div></div><div class="ch-mount">✋<span>The hook</span></div>',
    trayL: 'Tin ingots', trayR: 'Brass weights',
    tot: (l, r) => `Tin turns <b>${l}</b> · Weights turn <b>${r}</b>`, level: 'The beam is level...', moreL: 'The tin is heavier ◂', moreR: '▸ The weights are heavier',
    onlyL: 'Tin ingots hang on the left side only.', onlyR: 'Weights hang on the right side only.', fixedMsg: n => `That ${n} is sealed. It cannot move.`, occupied: 'Something is already hanging there. Tap it to take it down first.',
    uneven: 'Everything is hanging, but the beam is tilted. Swap some places.', win: 'Perfectly level! The tin is weighed fairly.', unit: 'weight', sideL: 'tin', sideR: 'weights',
  });
}
