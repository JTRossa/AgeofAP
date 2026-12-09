// Havana 1962 puzzles: Spot the Missile Sites (the Battleships engine; gen_manila keeps only unique solutions) and
// Back Channels (the Numberlink engine).
import { dutchBlockade } from './puzzles20.js';
import { secretPaths } from './puzzles24.js';

/* ===================== SPOT THE MISSILE SITES (Battleships engine) ===================== */
const SITES = [{"n":6,"fleet":[3,2,2,1,1],"rows":[1,2,0,3,1,2],"cols":[1,1,3,0,2,2],"ships":[[[3,2],[4,2],[5,2]],[[3,4],[3,5]],[[1,4],[1,5]],[[0,1]],[[5,0]]],"shipHint":[[5,0]],"waterHint":[[0,4],[3,1],[4,5]]},{"n":7,"fleet":[3,3,2,2,1,1],"rows":[3,2,2,0,1,3,1],"cols":[1,1,2,0,6,0,2],"ships":[[[0,4],[1,4],[2,4]],[[4,4],[5,4],[6,4]],[[5,1],[5,2]],[[0,6],[1,6]],[[0,2]],[[2,0]]],"shipHint":[[0,6],[5,1]],"waterHint":[[1,2],[2,2]]},{"n":8,"fleet":[4,3,2,2,1,1,1],"rows":[2,1,1,1,4,1,2,2],"cols":[4,0,1,1,3,2,1,2],"ships":[[[3,0],[4,0],[5,0],[6,0]],[[4,3],[4,4],[4,5]],[[1,4],[2,4]],[[0,6],[0,7]],[[7,5]],[[7,2]],[[6,7]]],"shipHint":[[1,4],[5,0],[6,7]],"waterHint":[[1,2],[2,0],[2,2],[6,2],[7,0],[7,3],[7,7]]}];
const SITE_TEXT = [
  { title: 'The first photographs', tip: 'Missile sites are hidden somewhere in the photograph. The numbers show how many site squares are in each row and column. Sites are straight lines and never touch each other, not even at the corners. Tap once for a site, twice for empty ground.', fact: 'On 14 October 1962, an American U-2 spy plane photographed Soviet medium-range missile sites being built in western Cuba.' },
  { title: 'San Cristóbal', tip: 'Rows and columns with a 0 are all empty ground. Mark them first.', fact: 'Analysts counted the long missile trailers, fuel trucks and launch pads. The missiles could reach Washington and most of the eastern United States in minutes.' },
  { title: 'The whole island', tip: 'Eight by eight. Remember the gap around every site.', fact: 'On 25 October, the US ambassador Adlai Stevenson showed enlarged photographs of the sites to the UN Security Council, so the whole world could see the evidence.' },
];
export function spotTheSites(progress = null) {
  return dutchBlockade(progress, { levels: SITES, text: SITE_TEXT, name: 'Spot the Missile Sites', ship: '🚀', shipName: 'Missile site', water: '·', waterName: 'Empty ground', fleetLabel: 'Sites to find', countName: 'Site squares in that line', statLabel: 'Sites', win: 'Every site is found. The analysis goes to the White House.', next: 'The sites are marked!', last: 'The island is mapped!', btn: 'Next photograph ▸' });
}

/* ===================== BACK CHANNELS (Numberlink engine) ===================== */
const LINES = [{"n":5,"ends":[[2,1,0],[1,3,0],[1,0,1],[4,0,1],[0,2,2],[1,4,2],[3,3,3],[0,0,3]],"sol":[[3,3,2,2,2],[1,3,3,0,2],[1,0,3,0,0],[1,0,3,3,0],[1,0,0,0,0]],"tries":65},{"n":6,"ends":[[3,3,0],[1,0,0],[5,5,1],[3,4,1],[2,2,2],[1,4,2],[4,3,3],[1,1,3],[4,4,4],[5,3,4],[4,1,5],[3,2,5]],"sol":[[0,0,0,0,0,0],[0,3,2,2,2,0],[3,3,2,0,0,0],[3,5,5,0,1,1],[3,5,3,3,4,1],[3,3,3,4,4,1]],"tries":411},{"n":7,"ends":[[4,0,0],[5,6,0],[1,6,1],[2,0,1],[5,0,2],[6,6,2],[6,4,3],[4,4,3],[5,2,4],[4,1,4],[2,4,5],[4,2,5]],"sol":[[1,1,1,1,1,1,1],[1,0,0,0,0,0,1],[1,0,5,5,5,0,0],[0,0,5,2,2,2,0],[0,4,5,2,3,2,0],[2,4,4,2,3,2,0],[2,2,2,2,3,2,2]],"tries":668}];
const LINE_TEXT = [
  { title: 'One switchboard', tip: 'Connect each matching pair with a line. Lines cannot cross or branch, and every square must be used. Drag from one end to the other.', fact: 'In 1962 there was no direct line between Washington and Moscow. Messages went by telegram, through embassies, and could take hours to arrive and be translated.' },
  { title: 'Many voices', tip: 'Pairs in corners and along edges usually hug the walls. Start with them.', fact: 'Some of the most important messages went through unofficial back channels: a Soviet intelligence officer met an American TV reporter, and Robert Kennedy met the Soviet ambassador in secret.' },
  { title: 'The whole world listening', tip: 'Seven by seven. If a square can only be reached by one line, that line must pass through it.', fact: 'After the crisis, both sides agreed to set up a direct "hotline" between the White House and the Kremlin, which opened in 1963.' },
];
export function backChannels(progress = null) {
  return secretPaths(progress, { levels: LINES, text: LINE_TEXT, name: 'Back Channels', sym: ['☎️', '✉️', '📻', '🕊️', '🗝️', '📜', '🛰️'], win: 'Every message reaches its partner, and no line is crossed.', next: 'The lines are clear.', last: 'Every channel is open.', btn: 'Next switchboard ▸' });
}
