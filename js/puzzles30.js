// Kimberley puzzles: Claims and Windlasses (the Tents engine; tools/gen_kimberley.py keeps only unique solutions)
// and Rails to the Coast (the Hashi engine).
import { emperorCamp } from './puzzles14.js';
import { roadsBridges } from './puzzles4.js';

/* ===================== CLAIMS AND WINDLASSES (Tents engine) ===================== */
const CLAIMS = [{"n": 6, "trees": [[0, 4], [1, 0], [2, 1], [2, 3], [2, 4], [3, 5], [4, 3]], "rows": [2, 1, 2, 0, 1, 1], "cols": [2, 0, 0, 2, 0, 3], "sol": [[0, 0], [0, 5], [1, 3], [2, 0], [2, 5], [4, 5], [5, 3]]}, {"n": 8, "trees": [[0, 0], [1, 5], [2, 7], [3, 0], [3, 6], [4, 1], [5, 7], [6, 4], [6, 6], [7, 1], [7, 4]], "rows": [1, 1, 1, 2, 0, 3, 0, 3], "cols": [1, 3, 0, 1, 1, 1, 2, 2], "sol": [[0, 1], [1, 7], [2, 5], [3, 1], [3, 7], [5, 1], [5, 4], [5, 6], [7, 0], [7, 3], [7, 6]]}, {"n": 10, "trees": [[0, 3], [0, 4], [0, 8], [1, 6], [2, 0], [2, 6], [3, 9], [4, 2], [4, 7], [5, 0], [5, 9], [7, 2], [7, 4], [7, 8], [8, 4], [8, 7], [8, 9]], "rows": [3, 1, 3, 0, 3, 1, 1, 2, 1, 2], "cols": [0, 3, 1, 1, 2, 2, 2, 1, 0, 5], "sol": [[0, 2], [0, 5], [0, 9], [1, 7], [2, 1], [2, 5], [2, 9], [4, 3], [4, 6], [4, 9], [5, 1], [6, 4], [7, 1], [7, 9], [8, 6], [9, 4], [9, 9]]}];
const CLAIM_TEXT = [
  { title: 'The early claims', tip: 'Put one windlass beside each diggers\' claim (up, down, left or right). Windlasses never touch, not even at the corners. The numbers count windlasses in each row and column.', fact: 'In 1871 diamonds were found on a farm owned by the De Beer brothers. Within months, thousands of diggers had divided the hill into tiny claims about 10 meters square.' },
  { title: 'The Big Hole', tip: 'Rows and columns with 0 are empty: mark them first. Then look for claims with only one free side.', fact: 'Diggers hauled the earth up from deep in the pit with windlasses and ropes. The workings became the "Big Hole", one of the largest hand-dug holes in the world.' },
  { title: 'The whole mine', tip: 'Ten by ten. Mark empty ground around every windlass as you go.', fact: 'The small claims were bought up by companies. By 1888 Cecil Rhodes had combined them into De Beers Consolidated, which controlled almost all the world\'s diamonds.' },
];
export function minersClaims(progress = null) {
  return emperorCamp(progress, { levels: CLAIMS, text: CLAIM_TEXT, name: 'Claims and Windlasses', treeIc: '💎', treeName: 'Diggers\' claim', tentIc: '🪝', tentName: 'Windlass', statLabel: 'Windlasses', blankName: 'Bare ground', win: 'Every claim has its windlass. The digging can begin.', wrong: 'The right number of windlasses, but some are in the wrong places.', hintOff: 'Hint: I removed a windlass that does not belong.', hintOn: 'Hint: I placed one windlass for you.', next: 'The claims are working!', done: 'The mine is working!', btn: 'Next section ▸' });
}

/* ===================== RAILS TO THE COAST (Hashi engine) ===================== */
const RAILS = [{"w": 6, "h": 6, "islands": [[1, 0, 4], [1, 3, 4], [3, 1, 1], [3, 3, 5], [4, 0, 2], [5, 3, 3], [5, 5, 1]], "sol": [[[1, 0], [4, 0], 2], [[1, 0], [1, 3], 2], [[1, 3], [3, 3], 2], [[3, 1], [3, 3], 1], [[3, 3], [5, 3], 2], [[5, 3], [5, 5], 1]]}, {"w": 7, "h": 7, "islands": [[0, 2, 3], [0, 5, 2], [2, 0, 3], [2, 2, 4], [3, 5, 2], [4, 0, 3], [4, 3, 1], [5, 5, 1], [6, 0, 2], [6, 3, 1]], "sol": [[[0, 2], [2, 2], 2], [[0, 2], [0, 5], 1], [[0, 5], [3, 5], 1], [[2, 0], [4, 0], 1], [[2, 0], [2, 2], 2], [[3, 5], [5, 5], 1], [[4, 0], [6, 0], 1], [[4, 0], [4, 3], 1], [[6, 0], [6, 3], 1]]}, {"w": 8, "h": 8, "islands": [[0, 6, 2], [1, 1, 2], [1, 3, 3], [3, 0, 2], [3, 3, 4], [3, 6, 5], [4, 1, 1], [5, 0, 1], [5, 4, 1], [6, 3, 1], [7, 1, 2], [7, 4, 3], [7, 6, 3]], "sol": [[[0, 6], [3, 6], 2], [[1, 1], [1, 3], 2], [[1, 3], [3, 3], 1], [[3, 0], [5, 0], 1], [[3, 0], [3, 3], 1], [[3, 3], [6, 3], 1], [[3, 3], [3, 6], 1], [[3, 6], [7, 6], 2], [[4, 1], [7, 1], 1], [[5, 4], [7, 4], 1], [[7, 1], [7, 4], 1], [[7, 4], [7, 6], 1]]}];
const RAIL_TEXT = [
  { title: 'The diamond fields', tip: 'Link every town with railway lines. The number on each town is how many lines meet there. Lines run straight and cannot cross.', fact: 'The railway from Cape Town reached Kimberley in 1885. Before that, everything came by ox-wagon, a journey of weeks.' },
  { title: 'The Cape Colony', tip: 'Start with towns that have only one possible neighbor, or a big number in a corner.', fact: 'Diamonds, and then gold found on the Witwatersrand in 1886, turned southern Africa into the target of British imperial ambition.' },
  { title: 'Cape to Cairo', tip: 'Thirteen towns. If the numbers all match but the network is split, find the group that is cut off.', fact: 'Rhodes dreamed of a British railway from Cape Town to Cairo, painting the map of Africa red. It was never completed.' },
];
export function railsToCoast(progress = null) {
  return roadsBridges(progress, {
    levels: RAILS, text: RAIL_TEXT, name: 'Rails to the Coast', done: 'The towns are linked!', next: 'Next region ▸', cls: '',
    side: '<p><b>Link every town.</b></p><p>Tap a town, then another in line with it. Tap the same pair again for a double line, and once more to remove it.</p><p>The number is how many lines meet at that town. Lines cannot cross. All towns must join into one network.</p>',
    straight: 'Railway lines run straight here: pick a town in the same row or column.', inway: 'Another town is in the way.', cross: 'Lines cannot cross.',
    win: 'Every town is linked. The diamonds can reach the sea.', split: 'All the numbers match, but the network is split. Every town must connect to every other one.',
    fix: 'Hint: I fixed a line that was wrong.', build: 'Hint: I built one line for you.',
  });
}
