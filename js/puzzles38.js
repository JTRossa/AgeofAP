// New Delhi 1947 puzzles: Dividing Everything (the balance engine) and The New Flag (the nonogram engine;
// tools/gen_newdelhi.py checks each picture has one solution).
import { churnOcean } from './puzzles3.js';
import { mudCloth } from './puzzles5.js';

/* ===================== DIVIDING EVERYTHING (balance engine) ===================== */
const ASSETS = [{"slots":4,"L":[3,5],"R":[1,2],"fixL":[],"fixR":[],"nsol":1,"total":144,"solL":[[1,5],[2,3]],"solR":[[3,1],[4,2]]},{"slots":5,"L":[6,8,8],"R":[3,7],"fixL":[],"fixR":[],"nsol":1,"total":600,"solL":[[1,8],[2,6],[3,8]],"solR":[[3,3],[5,7]]},{"slots":5,"L":[2,2,9],"R":[1,6,8],"fixL":[[3,4]],"fixR":[[4,6]],"nsol":1,"total":288,"solL":[[1,2],[2,2],[5,9]],"solR":[[2,8],[3,6],[5,1]]},{"slots":6,"L":[7,7,7,8],"R":[3,3,8],"fixL":[],"fixR":[],"nsol":1,"total":3600,"solL":[[1,7],[2,8],[3,7],[4,7]],"solR":[[3,3],[5,3],[6,8]]}];
const ASSET_TEXT = [
  { title: 'The first crates', tip: 'Treasury crates hang on the left, brass weights on the right. Turning force = weight × distance from the center. Hang everything so the beam is level, and the clerks can record a fair weight.', fact: 'In just over two months, a Partition Council had to divide everything British India owned between India and Pakistan: money, railways, the army, even office furniture.', showNums: true },
  { title: 'The treasury', tip: 'A light weight far out balances a heavy crate close in.', fact: 'The cash and debts were split roughly 82.5 percent to India and 17.5 percent to Pakistan. Arguments about the payments dragged on for months.', showNums: true },
  { title: 'Sealed crates', tip: 'Some crates and weights are sealed in place. Now only the tilt tells you which side is heavier.', fact: 'The clerks really did divide typewriters, pencils, library books and the instruments of military bands. One story tells of an encyclopedia split volume by volume.', showNums: false },
  { title: 'The last weighing', tip: 'Seven items. Every move counts.', fact: 'The hardest thing to divide was the army. Regiments with soldiers of different religions were broken up, and men who had served together for years chose different countries.', showNums: false },
];
export function dividingEverything(progress = null) {
  return churnOcean(progress, {
    levels: ASSETS, text: ASSET_TEXT, namesL: Array(8).fill('treasury crate'), namesR: Array(8).fill('brass weight'),
    name: 'Dividing Everything', nextTitle: 'The beam is level!', doneTitle: 'A fair weighing!', nextBtn: 'Next weighing ▸', cls: 'steel',
    scene: '<div class="ch-head">⚖️</div></div><div class="ch-mount">🏛️<span>The Partition Council</span></div>',
    trayL: 'Treasury crates', trayR: 'Brass weights',
    tot: (l, r) => `Crates turn <b>${l}</b> · Weights turn <b>${r}</b>`, level: 'The beam is level...', moreL: 'The crates are heavier ◂', moreR: '▸ The weights are heavier',
    onlyL: 'Crates hang on the left side only.', onlyR: 'Weights hang on the right side only.', fixedMsg: n => `That ${n} is sealed. It cannot move.`, occupied: 'Something is already hanging there. Tap it to take it down first.',
    uneven: 'Everything is hanging, but the beam is tilted. Swap some places.', win: 'Perfectly level. The clerks write it down.', unit: 'weight', sideL: 'crates', sideR: 'weights',
  });
}

/* ===================== THE NEW FLAG (nonogram engine) ===================== */
const FLAG = [{"rows":[[3],[1,1,1],[1,1,1],[7],[1,1,1],[1,1,1],[3]],"cols":[[3],[1,1,1],[1,1,1],[7],[1,1,1],[1,1,1],[3]],"sol":["..###..",".#.#.#.","#..#..#","#######","#..#..#",".#.#.#.","..###.."]},{"rows":[[3],[1,1,1],[1,1,1],[7,1],[1,1,1,1],[1,1,1,1],[3,1],[1,2],[9]],"cols":[[3,1],[1,1,1,1],[1,1,1,1],[7,1],[1,1,3],[1,1,1,1],[3,1],[2],[6]],"sol":["..###....",".#.#.#...","#..#..#..","#######.#","#..#..#.#",".#.#.#..#","..###...#","....#..##","#########"]},{"rows":[[1],[9],[9],[1,3],[1,1,1],[1,3],[9],[9],[1],[3]],"cols":[[10],[2,2,1],[2,2,1],[2,2],[7],[3,3],[7],[2,2],[2,2],[0]],"sol":["#.........","#########.","#########.","#...###...","#...#.#...","#...###...","#########.","#########.","#.........","###......."]}];
const FLAG_TEXT = [
  { title: 'The wheel', tip: 'Paint the picture from the clues. The numbers tell you how many squares are filled in each row and column, in order. Tap to fill. Switch to ✕ to mark empty squares.', fact: 'In July 1947 the Constituent Assembly chose the Ashoka Chakra, a 24-spoked wheel from the pillars of the emperor Ashoka, for the center of India\'s flag.' },
  { title: 'The spinning wheel', tip: 'Start with the full bottom row, then work up.', fact: 'Before 1947 the Congress flag carried a charkha, a spinning wheel. Gandhi spun cotton every day and urged Indians to wear khadi, homespun cloth, instead of British factory cloth.' },
  { title: 'The tricolor', tip: 'Ten by ten. The flag flies from its pole.', fact: 'The flag\'s saffron, white and green were often said to stand for courage, peace and faith, and the land. Nehru raised it over the Red Fort on 16 August 1947.' },
];
export function theNewFlag(progress = null) {
  return mudCloth(progress, { levels: FLAG, text: FLAG_TEXT, name: 'The New Flag', done: 'The design is finished!', next: 'Next design ▸', win: 'Beautiful. It is ready to sew.', cls: 'kufic' });
}
