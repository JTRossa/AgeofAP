// Canton puzzles: Lin Zexu's Trenches (the Sokoban engine: push confiscated opium chests into the lime trenches at
// Humen, 1839; tools/gen_canton.py solves each level by BFS) and Tea for Silver (the Takuzu engine, with tea and silver).
import { oreCarts } from './puzzles19.js';
import { yinYang } from './puzzles15.js';

export function initPuzzles27() {}

/* ===================== LIN ZEXU'S TRENCHES (Sokoban engine) ===================== */
const TRENCH = [{"title": "The beach at Humen", "map": ["#######", "#.    #", "# $$  #", "#  @ .#", "#######"], "best": 11, "sol": "URULLDLDRRR"}, {"title": "The trench line", "map": ["########", "#.  #  #", "#  $   #", "## $# .#", "#   @  #", "#  $ . #", "########"], "best": 26, "sol": "RUULLDLDDRRLUULURULDRRRURD"}, {"title": "Twenty thousand chests", "map": ["#########", "#.  #   #", "# $   $ #", "## # # .#", "#  $@   #", "# . #$  #", "#   .   #", "#########"], "best": 36, "sol": "LDLLURUURRRRURDLDDLDRDLUULLRUULULDDD"}];
const TRENCH_TEXT = [
  { tip: 'Push every chest of opium into a lime trench ⬜. You can push a chest, but never pull it, and only one at a time. Fewest steps wins.', fact: 'In 1839 Commissioner Lin Zexu forced British merchants to hand over about 20,000 chests of opium, roughly 1,200 tons.' },
  { tip: 'Never push a chest into a corner: it can never come out again. Undo is your friend.', fact: 'Lin did not burn the opium. Workers broke it up and mixed it with salt and lime in trenches at Humen, then flushed it out to sea. It took 23 days.' },
  { tip: 'Four chests, narrow paths. Decide which chest goes to which trench before you push.', fact: 'Lin wrote a letter to Queen Victoria asking how Britain could sell in China a drug that was banned in Britain itself. There is no sign she ever read it.' },
];
export function linTrenches(progress = null) {
  return oreCarts(progress, { levels: TRENCH, text: TRENCH_TEXT, name: 'Lin Zexu\'s Trenches', box: '📦', boxName: 'Chest of opium', goalName: 'Lime trench', placed: 'Chests destroyed', win: n => `Every chest is in a trench, in ${n} steps!`, stuck: 'A chest is stuck where it can never reach a trench. Undo or restart.', done: 'The opium is destroyed!', last: 'All 20,000 chests are gone!', next: 'Next trench ▸' });
}

/* ===================== TEA FOR SILVER (Takuzu engine) ===================== */
const TEA = [{"n":6,"givens":[[0,0,0],[0,3,1],[1,2,1],[2,4,1],[4,1,0],[4,2,0],[5,0,0],[5,2,0]],"sol":[[0,0,1,1,0,1],[1,0,1,1,0,0],[1,1,0,0,1,0],[0,1,1,0,0,1],[1,0,0,1,1,0],[0,1,0,0,1,1]]},{"n":8,"givens":[[0,1,0],[0,7,0],[1,6,1],[2,0,1],[2,1,0],[2,3,0],[3,1,0],[3,4,1],[4,3,1],[4,7,1],[5,0,0],[5,2,0],[5,7,1],[6,5,0],[7,4,0]],"sol":[[1,0,0,1,1,0,1,0],[0,1,0,1,1,0,1,0],[1,0,1,0,0,1,0,1],[1,0,1,0,1,1,0,0],[0,1,0,1,0,0,1,1],[0,1,0,1,0,1,0,1],[1,0,1,0,1,0,1,0],[0,1,1,0,0,1,0,1]]},{"n":8,"givens":[[0,1,0],[0,4,1],[1,3,0],[2,2,1],[2,6,0],[2,7,1],[3,1,1],[3,4,1],[3,7,1],[4,0,1],[4,5,1],[5,1,0],[5,2,0],[5,4,0],[6,5,1],[7,2,1]],"sol":[[1,0,0,1,1,0,0,1],[1,1,0,0,1,0,1,0],[0,0,1,1,0,1,0,1],[0,1,1,0,1,0,0,1],[1,0,0,1,0,1,1,0],[1,0,0,1,0,0,1,1],[0,1,1,0,1,1,0,0],[0,1,1,0,0,1,1,0]]}];
const TEA_TEXT = [
  { title: 'A Hong ledger', tip: 'Fill the ledger with tea 🍵 and silver 🪙. Each row and column has as many of each, never three of the same in a line, and no two rows or columns are the same. Tap a square to cycle tea, silver, empty.', fact: 'For two centuries Europeans paid for Chinese tea, silk and porcelain mostly in silver, because China wanted little that Europe made.' },
  { title: 'The East India Company books', tip: 'Two of the same side by side? The squares on either end must be the other.', fact: 'By the 1830s the British East India Company grew opium in Bengal and sold it to private traders, who smuggled it into China. Now silver flowed OUT of China to pay for opium.' },
  { title: 'The trade balance', tip: 'Eight by eight. When a row has its four of one kind, the rest must be the other.', fact: 'The outflow of silver hurt China\'s economy and made the tax burden heavier for farmers, who paid in silver. Addiction spread from the coast inland.' },
];
export function teaForSilver(progress = null) {
  return yinYang(progress, { levels: TEA, text: TEA_TEXT, name: 'Tea for Silver', sym0: '🍵', sym1: '🪙', name0: 'Tea', name1: 'Silver', win: 'The ledger balances.', done: 'The books are balanced!', last: 'Every ledger balances!', next: 'Next ledger ▸', cls: 'hacienda' });
}
