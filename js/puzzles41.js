// Hanoi 1945 puzzles: The Rice Jar (the Sokoban engine; tools/gen_hanoi.py BFS-solves every level) and
// Evening Classes (the Shikaku engine; unique solutions).
import { oreCarts } from './puzzles19.js';
import { chinampas } from './puzzles18.js';

/* ===================== THE RICE JAR (Sokoban engine) ===================== */
const RICE = [{"title":"The first sacks","map":["#######","#  .  #","# $$  #","#. @  #","#######"],"best":5,"sol":"ULULD"},{"title":"The ward storehouse","map":["########","#.     #","# $ #$ #","#  @ . #","## $  .#","########"],"best":17,"sol":"ULDLUDRDRRRURUULD"},{"title":"A city that skipped a meal","map":["#########","#.   #  #","# $ $  .#","##  #$  #","#.  @  ##","# $  #. #","#      ##","#########"],"best":30,"sol":"DDLLURULUURULDRRRDULLDDRRUURDD"}];
const RICE_TEXT = [
  { title: 'The first sacks', tip: 'Push every sack of rice onto a storehouse square. Use the arrow buttons or your keyboard. You can only push, never pull, and only one sack at a time. Undo if a sack gets stuck.', fact: 'In 1944 and 1945, a terrible famine struck northern Vietnam. Japanese and French authorities had forced farmers to grow jute and sell rice cheaply, and floods made it worse. Vietnamese sources put the death toll at about two million; historians\' estimates range from about one to two million.' },
  { title: 'The ward storehouse', tip: 'A sack pushed into a corner can never come out. Think before you push.', fact: 'In September 1945 the new government asked every family to skip one meal in ten and give the rice to the hungry. People kept a "rice jar" for the donations.' },
  { title: 'A city that skipped a meal', tip: 'Four sacks, four storehouse squares. Clear a path before you push.', fact: 'The government also urged farmers to plant fast-growing crops like sweet potato and maize on every spare piece of land. By 1946, the worst of the famine was over.' },
];
export function riceJar(progress = null) {
  return oreCarts(progress, { levels: RICE, text: RICE_TEXT, name: 'The Rice Jar', box: '🌾', boxName: 'Sack of rice', goalName: 'Storehouse', placed: 'Sacks stored', win: n => `Every sack is in the storehouse, in ${n} steps!`, stuck: 'A sack is stuck where it can never reach the storehouse. Undo or restart.', done: 'The rice is stored!', last: 'The whole ward\'s rice is stored!', next: 'Next storehouse ▸' });
}

/* ===================== EVENING CLASSES (Shikaku engine) ===================== */
const CLASSES = [{"n":6,"clues":[[0,3,6],[2,1,8],[2,5,8],[3,2,3],[4,0,4],[4,3,3],[5,2,2],[5,4,2]],"sol":[[0,0,0,0,0,0],[1,1,1,1,2,2],[1,1,1,1,2,2],[3,3,3,5,2,2],[4,4,6,5,2,2],[4,4,6,5,7,7]],"tries":0},{"n":7,"clues":[[0,2,2],[2,1,5],[2,5,9],[3,0,6],[3,6,9],[4,2,8],[5,1,3],[6,3,7]],"sol":[[3,1,0,0,2,2,2],[3,1,5,5,2,2,2],[3,1,5,5,2,2,2],[3,1,5,5,4,4,4],[3,1,5,5,4,4,4],[3,6,6,6,4,4,4],[7,7,7,7,7,7,7]],"tries":3},{"n":8,"clues":[[0,1,4],[2,1,7],[2,6,9],[3,5,2],[3,7,4],[4,2,8],[5,0,5],[6,0,2],[6,2,3],[6,4,8],[6,6,9],[7,3,3]],"sol":[[0,0,0,0,9,2,2,2],[6,1,5,5,9,2,2,2],[6,1,5,5,9,2,2,2],[6,1,5,5,9,3,4,4],[6,1,5,5,9,3,4,4],[6,1,8,11,9,10,10,10],[7,1,8,11,9,10,10,10],[7,1,8,11,9,10,10,10]],"tries":3}];
const CLASS_TEXT = [
  { title: 'One room', tip: 'Divide the hall into classes. Each rectangle holds exactly one number, and the number is its size in squares. Tap one corner, then the opposite corner. Tap a square twice to clear its class.', fact: 'In 1945 about nine out of ten Vietnamese could not read or write. Under French rule there were very few schools for Vietnamese children.' },
  { title: 'The temple courtyard', tip: 'Big numbers in corners have few shapes that fit. Start there.', fact: 'On 8 September 1945, the new government launched a popular education campaign, "Bình dân học vụ", to teach everyone to read in quốc ngữ, the Vietnamese alphabet written in Latin letters.' },
  { title: 'The whole village', tip: 'Eight by eight. A prime number like 5 or 7 can only be a straight line.', fact: 'Classes met in the evenings, in temples, markets and homes, and anyone who could read was asked to teach someone who could not. Within a year, millions had learned to read.' },
];
export function eveningClasses(progress = null) {
  return chinampas(progress, { levels: CLASSES, text: CLASS_TEXT, name: 'Evening Classes', statLabel: 'Seats filled', win: 'Every learner has a class.', done: 'The classes are arranged.', next: 'Next hall ▸' });
}
