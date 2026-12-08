// Ypres puzzles: Field Telephone Lines (the Numberlink engine; tools/gen_ypres.py keeps only unique solutions)
// and Spot the Guns (the Battleships engine).
import { secretPaths } from './puzzles24.js';
import { dutchBlockade } from './puzzles20.js';

/* ===================== FIELD TELEPHONE LINES (Numberlink engine) ===================== */
const WIRES = [{"n":5,"ends":[[2,3,0],[3,1,0],[0,3,1],[4,0,1],[3,3,2],[1,1,2]],"sol":[[0,0,0,1,1],[0,2,0,0,1],[0,2,2,0,1],[0,0,2,2,1],[1,1,1,1,1]],"tries":273},{"n":6,"ends":[[3,5,0],[5,0,0],[5,2,1],[5,5,1],[1,1,2],[0,2,2],[2,5,3],[0,4,3],[0,1,4],[4,0,4],[1,2,5],[2,3,5]],"sol":[[4,4,2,2,3,3],[4,2,5,2,2,3],[4,2,5,5,2,3],[4,2,2,2,2,0],[4,0,0,0,0,0],[0,0,1,1,1,1]],"tries":6},{"n":7,"ends":[[1,6,0],[1,3,0],[2,5,1],[5,5,1],[6,0,2],[0,6,2],[5,2,3],[2,2,3],[1,0,4],[0,1,4],[4,2,5],[6,1,5],[2,4,6],[1,5,6]],"sol":[[4,4,2,2,2,2,2],[4,2,2,0,6,6,0],[2,2,3,0,6,1,0],[2,3,3,0,0,1,0],[2,3,5,5,0,1,0],[2,3,3,5,0,1,0],[2,5,5,5,0,0,0]],"tries":6515}];
const WIRE_TEXT = [
  { title: 'Company headquarters', tip: 'Connect each pair of matching posts with a telephone wire. Wires cannot cross or share a square, and together they must fill every square. Drag from a post, or tap a post and then the squares next to it.', fact: 'Field telephones and buried wire linked the trenches to headquarters and the artillery. Shellfire cut the lines constantly, and signallers crawled out at night to repair them.' },
  { title: 'The battalion line', tip: 'Posts at the edge often run along the edge. A wire that fills a corner must turn there.', fact: 'When the wires were cut, messages went by runner, by carrier pigeon or by dog. Many runners were killed crossing open ground under fire.' },
  { title: 'The whole sector', tip: 'Seven by seven. If a square can only be reached by one wire, that wire must go there.', fact: 'Communication was one reason World War I battles were so costly: once an attack began, generals often had no idea where their men were.' },
];
export function telephoneLines(progress = null) {
  return secretPaths(progress, { levels: WIRES, text: WIRE_TEXT, name: 'Field Telephone Lines', sym: ['📞', '🚩', '⛺', '🔦', '📯', '🏚️', '🐴', '🕊️'], win: 'Every post is connected, and no square is left out. The lines are open.', next: 'The line is open.', last: 'The whole sector is connected.', btn: 'Next sector ▸' });
}

/* ===================== SPOT THE GUNS (Battleships engine) ===================== */
const GUNS = [{"n":6,"fleet":[3,2,2,1,1],"rows":[1,1,1,4,0,2],"cols":[1,0,4,1,2,1],"ships":[[[1,2],[2,2],[3,2]],[[3,4],[3,5]],[[5,2],[5,3]],[[3,0]],[[0,4]]],"shipHint":[],"waterHint":[]},{"n":7,"fleet":[3,3,2,2,1,1],"rows":[3,0,3,1,1,4,0],"cols":[3,1,1,3,1,1,2],"ships":[[[0,1],[0,2],[0,3]],[[5,3],[5,4],[5,5]],[[2,6],[3,6]],[[4,0],[5,0]],[[2,0]],[[2,3]]],"shipHint":[],"waterHint":[[2,5],[5,6]]},{"n":8,"fleet":[4,3,2,2,1,1,1],"rows":[1,1,4,0,2,4,1,1],"cols":[1,4,0,1,2,3,3,0],"ships":[[[5,3],[5,4],[5,5],[5,6]],[[2,4],[2,5],[2,6]],[[4,0],[4,1]],[[1,1],[2,1]],[[7,6]],[[0,5]],[[6,1]]],"shipHint":[],"waterHint":[[7,5]]}];
const GUN_TEXT = [
  { title: 'The first photographs', tip: 'Enemy gun batteries are hidden behind the lines. The numbers show how many battery squares are in each row and column. Batteries are straight lines and never touch each other, not even at the corners. Tap once for a battery, twice for empty ground.', fact: 'Observers in aircraft and balloons photographed the enemy lines from above. By 1915 both sides were making detailed maps from thousands of aerial photographs.' },
  { title: 'Behind Messines Ridge', tip: 'A row with 0 is all empty ground. Around every battery square, the diagonal squares must be empty.', fact: 'Artillery caused about 60 percent of all casualties in World War I. Finding and destroying the enemy\'s guns, "counter-battery fire", became a science.' },
  { title: 'The whole salient', tip: 'Eight by eight, seven batteries. Find the long battery first: only a few rows or columns have room for it.', fact: 'The Ypres Salient bulged into the German lines, so it could be shelled from three sides. Over a million soldiers were killed or wounded around Ypres during the war.' },
];
export function spotTheGuns(progress = null) {
  return dutchBlockade(progress, { levels: GUNS, text: GUN_TEXT, name: 'Spot the Guns', ship: '💥', shipName: 'Gun battery', water: '·', waterName: 'Empty ground', fleetLabel: 'Batteries to find', countName: 'Battery squares in that line', statLabel: 'Batteries', win: 'Every battery is found. The map goes to headquarters.', next: 'The batteries are marked!', last: 'The salient is mapped!', btn: 'Next photograph ▸' });
}
