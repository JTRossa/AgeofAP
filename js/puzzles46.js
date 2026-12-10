// Rio 1992 puzzles: Canopy Survey (the Philadelphia Skyscrapers engine; tools/gen_rio.py removes clues while the
// solution stays unique) and The Tappers' Trail (the Caracas Numbrix engine; clues revealed until the route is unique).
import { lightningRods } from './puzzles22.js';
import { cattleDrive } from './puzzles26.js';

/* ===================== CANOPY SURVEY (Skyscrapers engine) ===================== */
const CANOPY = [{"n":4,"clues":{"top":[2,3,0,0],"bottom":[0,0,0,3],"left":[4,1,3,2],"right":[1,0,0,2]},"sol":[[1,2,3,4],[4,1,2,3],[2,3,4,1],[3,4,1,2]]},{"n":5,"clues":{"top":[2,0,0,2,0],"bottom":[3,0,1,2,3],"left":[0,0,0,0,0],"right":[0,3,1,0,2]},"sol":[[2,5,3,4,1],[5,1,4,2,3],[4,2,1,3,5],[1,3,2,5,4],[3,4,5,1,2]]},{"n":6,"clues":{"top":[3,3,3,2,0,0],"bottom":[0,2,2,3,0,2],"left":[4,0,4,3,0,0],"right":[0,0,0,4,0,3]},"sol":[[2,3,4,1,6,5],[5,1,3,6,4,2],[1,2,5,4,3,6],[3,4,6,5,2,1],[4,6,1,2,5,3],[6,5,2,3,1,4]]}];
const CANOPY_TEXT = [
  { title: 'A forest plot', tip: 'Map the forest. Each row and each column has one tree of every height, 1 to 4. A number on the edge says how many trees a botanist standing there can see: a tall tree hides every shorter tree behind it. Tap a square, then a height.', fact: 'The Amazon rainforest is the largest on Earth, and home to around one in ten of all known species. Scientists still discover new species there every year.' },
  { title: 'The river bank', tip: 'A clue of 1 means the tallest tree is right at the front. A clue equal to the size of the plot means the trees rise in order, shortest first.', fact: 'From the 1970s, roads, cattle ranches, logging and farms cleared huge areas of the Amazon. By 1992, satellites showed an area larger than Germany had already been cut.' },
  { title: 'The whole hectare', tip: 'Six by six, few clues. Where the tallest tree can stand is the key: next to a 1 clue, or far from a high clue.', fact: 'Burning forests release the carbon stored in trees, adding to the greenhouse gases that warm the planet. Rainforests also make much of their own rain: cut too much, and the forest can dry out.' },
];
export function canopySurvey(progress = null) {
  return lightningRods(progress, { levels: CANOPY, text: CANOPY_TEXT, name: 'Canopy Survey', skin: 'trees', unit: 'Trees', win: 'Every tree is mapped! The survey is complete.', hintMsg: 'Hint: I measured one tree for you.', done: 'Plot mapped!', last: 'The whole hectare is mapped!', next: 'Next plot ▸' });
}

/* ===================== THE TAPPERS' TRAIL (Numbrix engine) ===================== */
const TRAIL = [{"n":5,"givens":[[4,2,1],[2,2,5],[1,3,9],[4,4,13],[0,4,17],[0,0,21],[4,0,25]],"sol":[[21,20,19,18,17],[22,7,8,9,16],[23,6,5,10,15],[24,3,4,11,14],[25,2,1,12,13]]},{"n":6,"givens":[[3,5,1],[1,4,6],[0,5,8],[0,2,11],[0,1,16],[4,0,21],[4,1,26],[4,4,31],[4,3,36]],"sol":[[17,16,11,10,9,8],[18,15,12,5,6,7],[19,14,13,4,3,2],[20,27,28,29,30,1],[21,26,25,36,31,32],[22,23,24,35,34,33]]},{"n":7,"givens":[[1,1,1],[1,4,8],[4,6,15],[4,3,22],[3,1,29],[3,0,36],[3,3,43],[5,5,49]],"sol":[[3,4,5,6,7,10,11],[2,1,40,41,8,9,12],[37,38,39,42,45,46,13],[36,29,28,43,44,47,14],[35,30,27,22,21,48,15],[34,31,26,23,20,49,16],[33,32,25,24,19,18,17]]}];
const TRAIL_TEXT = [
  { title: 'A short trail', tip: 'Walk the rubber tapper\'s trail through every tree once, in order: 1, 2, 3 and so on, each step up, down, left or right. Tap a number to pick it, then tap an empty square next to it to write the next number. Tap your own number twice to erase it.', fact: 'Rubber tappers, seringueiros, collect latex by cutting thin grooves in the bark of wild rubber trees, without killing them. Each family walks its own trail, an estrada, of a hundred or more trees spread through the forest.' },
  { title: 'Across the stream', tip: 'Count the steps between two clues: if 10 and 14 are given, the trail must get from one to the other in exactly 4 steps.', fact: 'In the 1970s and 1980s, cattle ranchers bought land in Acre and cleared it, forcing out tapper families. The tappers organized "empates": standoffs in which whole families, children included, stood peacefully in front of the chainsaws.' },
  { title: 'The whole estrada', tip: 'Seven by seven. A square with only two free neighbors must be in the middle of the trail, with those two neighbors on either side.', fact: 'The tappers\' leader, Chico Mendes, won international fame for linking forest protection with the rights of the people who lived there. He was murdered by a rancher\'s son in 1988. In 1990 Brazil created the first "extractive reserves", where tappers could keep using the forest without destroying it.' },
];
export function tappersTrail(progress = null) {
  return cattleDrive(progress, { levels: TRAIL, text: TRAIL_TEXT, name: 'The Tappers\' Trail', skin: 'trees', unit: 'Trees', win: 'The trail visits every tree, one after another!', adjMsg: 'The next tree must be right next to the selected number.', done: 'The trail is walked!', last: 'The whole estrada is mapped!', next: 'Next trail ▸' });
}
