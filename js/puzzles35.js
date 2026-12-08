// London puzzles: Searchlights (the Light Up engine; tools/gen_london.py keeps only unique solutions) and
// Anderson Shelters (the Tents engine).
import { suleymaniyeLamps } from './puzzles12.js';
import { emperorCamp } from './puzzles14.js';

/* ===================== SEARCHLIGHTS (Light Up engine) ===================== */
const LIGHTS = [{"n":7,"grid":[".......","###..#.","....###","#.....#","###....",".#..###","......."],"nums":[[5,5,0],[5,4,0],[5,1,2],[4,1,0],[5,6,1],[3,0,1],[4,2,1],[1,5,3],[3,6,1]],"sol":[[0,5],[1,4],[1,6],[2,0],[3,4],[4,6],[5,0],[5,2],[6,3]]},{"n":8,"grid":["..#.....","#..#.#..","...##..#","......#.",".#......","#..##...","..#.#..#",".....#.."],"nums":[[6,2,4],[5,0,0],[7,5,0],[6,7,2],[2,7,1],[1,5,1],[2,4,1],[3,6,1],[1,3,1],[2,3,0],[5,4,1],[1,0,1]],"sol":[[0,0],[0,7],[1,4],[2,1],[2,6],[3,0],[4,7],[5,2],[5,5],[6,1],[6,3],[6,6],[7,2],[7,7]]},{"n":9,"grid":["#........","..#...#..","#..###.#.","...#.#...","##.....##","...#.#...",".#.###..#","..#...#..","........#"],"nums":[[1,6,0],[4,0,1],[3,3,1],[7,2,3],[6,1,1],[0,0,1],[5,5,0],[1,2,2],[4,1,0],[4,7,2]],"sol":[[0,2],[1,0],[1,3],[1,8],[2,1],[3,2],[3,7],[4,4],[5,0],[5,7],[6,6],[7,1],[7,3],[7,8],[8,2]]}];
const LIGHT_TEXT = [
  { title: 'One battery', tip: 'Place searchlights so every open square of sky is lit. A beam shines along its row and column until it hits a dark block (cloud or barrage balloon). Two searchlights may never light each other. A number shows exactly how many searchlights touch that block.', fact: 'Searchlights tried to pick out bombers for the anti-aircraft guns. At night, bombers were very hard to hit, and the guns often did more for morale than damage.' },
  { title: 'The river', tip: 'Start with 0s (no searchlights beside them) and 4s (one on every side). Then look for squares only one searchlight can reach.', fact: 'The Thames shone in the moonlight and led bombers straight to the docks of the East End, the target of the first great raid on 7 September 1940.' },
  { title: 'The whole sky', tip: 'Nine by nine. Every square lit, no beams crossing, every number obeyed.', fact: 'Night fighters with early airborne radar slowly got better at finding bombers in the dark. By the spring of 1941 German losses were rising.' },
];
export function searchlights(progress = null) {
  return suleymaniyeLamps(progress, { levels: LIGHTS, text: LIGHT_TEXT, name: 'Searchlights', ic: '🔦', lampName: 'Searchlight', pillar: 'Cloud: searchlights beside it', lit: 'Lit sky', wrongNum: 'The whole sky is lit, but a numbered cloud has the wrong number of searchlights beside it.', win: 'The whole sky is lit. Nothing gets through unseen.', hintOff: 'Hint: I removed a searchlight that does not belong.', hintOn: 'Hint: I placed one searchlight for you.', next: 'The sky is covered!', done: 'The sky is covered!', btn: 'Next sector ▸' });
}

/* ===================== ANDERSON SHELTERS (Tents engine) ===================== */
const SHELTERS = [{"n":6,"trees":[[1,3],[1,4],[3,1],[3,5],[4,0],[4,3],[5,4]],"rows":[1,1,1,1,1,2],"cols":[2,0,2,0,1,2],"sol":[[0,4],[1,2],[2,5],[3,0],[4,2],[5,0],[5,5]]},{"n":8,"trees":[[1,0],[1,5],[2,0],[2,5],[2,7],[3,1],[4,3],[4,7],[5,1],[6,4],[7,1]],"rows":[1,2,1,3,0,2,1,1],"cols":[3,1,1,1,1,2,0,2],"sol":[[0,5],[1,1],[1,7],[2,4],[3,0],[3,2],[3,7],[5,0],[5,3],[6,5],[7,0]]},{"n":9,"trees":[[0,1],[0,3],[0,7],[1,8],[3,1],[3,6],[3,8],[4,2],[4,5],[5,0],[5,6],[6,3],[8,4],[8,6]],"rows":[4,0,2,1,2,1,2,0,2],"cols":[3,0,2,1,2,0,3,1,2],"sol":[[0,0],[0,2],[0,6],[0,8],[2,6],[2,8],[3,0],[4,4],[4,6],[5,2],[6,0],[6,4],[8,3],[8,7]]}];
const SHELTER_TEXT = [
  { title: 'One street', tip: 'Every house needs one shelter in the garden right beside it (up, down, left or right). Shelters never touch each other, not even at the corners. The numbers show how many shelters are in each row and column.', fact: 'An Anderson shelter was six curved steel sheets bolted together and buried in the garden, then covered with earth. The government gave them free to poorer families, over two million of them.' },
  { title: 'Two streets', tip: 'Rows and columns with a 0 are easy: mark them as garden. Then look for houses with only one free side.', fact: 'Anderson shelters were cold, damp and often flooded, but they survived almost anything except a direct hit.' },
  { title: 'The whole block', tip: 'Nine by nine. One house, one shelter, and no shelters touching.', fact: 'Many East End homes in crowded terraces had no garden at all. Families there used public brick shelters, railway arches or the Underground.' },
];
export function andersonShelters(progress = null) {
  return emperorCamp(progress, { levels: SHELTERS, text: SHELTER_TEXT, name: 'Anderson Shelters', treeIc: '🏠', treeName: 'House', tentIc: '🛖', tentName: 'Anderson shelter', statLabel: 'Shelters', blankName: 'Garden', win: 'Every family has a shelter. Tonight, when the siren goes, they will be ready.', wrong: 'The right number of shelters, but some are in the wrong gardens.', hintOff: 'Hint: I removed a shelter that does not belong.', hintOn: 'Hint: I placed one shelter for you.', next: 'The street is ready!', done: 'The block is ready!', btn: 'Next street ▸' });
}
