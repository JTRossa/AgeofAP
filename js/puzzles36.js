// Berlin 1938 puzzles: The Family Album (the nonogram engine; tools/gen_berlin1938.py checks each picture has
// one solution) and Routes to Safety (the Hashi engine). Both are about remembering people and how few ways
// out there were, never about the violence itself.
import { mudCloth } from './puzzles5.js';
import { roadsBridges } from './puzzles4.js';

/* ===================== THE FAMILY ALBUM (nonogram engine) ===================== */
const ALBUM = [{"rows":[[1,1],[1,1],[1,1],[1,1],[3,3],[1,1],[7]],"cols":[[1,1],[7],[1,1],[1],[1,1],[7],[1,1]],"sol":[".#...#.",".#...#.",".#...#.",".#...#.","###.###",".#...#.","#######"]},{"rows":[[1],[1,1],[9],[1,1],[1,1],[1,1],[9],[1,1],[1]],"cols":[[1,1],[2,2],[1,1,1],[2,2],[1,1,1,1],[2,2],[1,1,1],[2,2],[1,1]],"sol":["....#....","...#.#...","#########",".#.....#.","..#...#..",".#.....#.","#########","...#.#...","....#...."]},{"rows":[[2,1],[2,1],[2,6],[10],[10],[10],[1,2,2],[1,2,2],[10],[1,1,1,1,1]],"cols":[[6,2],[9],[3,2],[6],[8],[4,1],[4,2],[9],[8],[4,1]],"sol":["##.....#..","##.....#..","##..######","##########","##########","##########",".#.##..##.",".#.##..##.","##########","#.#.#.#.#."]}];
const ALBUM_TEXT = [
  { title: 'Friday night', tip: 'The photographs were torn when the shop was wrecked. Rebuild each picture. The numbers tell you how many squares are filled in each row and column, in order. "1 1" means one square, a gap, then another. Tap to fill. Switch to ✕ to mark empty squares.', fact: 'Every Friday evening Jewish families lit two candles to welcome the Sabbath, Shabbat. Around 160,000 Jews lived in Berlin in 1933, about a third of all the Jews in Germany.' },
  { title: 'The synagogue', tip: 'Start with the full rows: a 9 in a row of 9 fills the whole row.', fact: 'The Star of David, the Magen David, is a symbol of Judaism. The Nazis later forced Jews to wear it on their clothes as a yellow badge, from 1941 in Germany.' },
  { title: 'The train', tip: 'Ten by ten. Work across and down, back and forth.', fact: 'Trains carried the Kindertransport children to safety in 1938 and 1939. From 1941, trains also carried German Jews east to ghettos and death camps.' },
];
export function familyAlbum(progress = null) {
  return mudCloth(progress, { levels: ALBUM, text: ALBUM_TEXT, name: 'The Family Album', done: 'The photograph is restored.', next: 'Next photograph ▸', win: 'The picture is whole again.', cls: 'kufic' });
}

/* ===================== ROUTES TO SAFETY (Hashi engine) ===================== */
const ROUTES = [{"w":6,"h":6,"islands":[[0,0,2],[0,3,2],[0,5,1],[2,0,4],[2,3,1],[5,0,4],[5,2,2]],"sol":[[[0,0],[2,0],1],[[0,0],[0,3],1],[[0,3],[0,5],1],[[2,0],[5,0],2],[[2,0],[2,3],1],[[5,0],[5,2],2]]},{"w":7,"h":7,"islands":[[0,3,1],[2,3,2],[2,5,3],[3,1,1],[3,6,1],[4,3,2],[4,5,3],[6,1,2],[6,3,4],[6,6,3]],"sol":[[[0,3],[2,3],1],[[2,3],[2,5],1],[[2,5],[4,5],2],[[3,1],[6,1],1],[[3,6],[6,6],1],[[4,3],[6,3],1],[[4,3],[4,5],1],[[6,1],[6,3],1],[[6,3],[6,6],2]]},{"w":8,"h":8,"islands":[[0,0,1],[1,1,1],[1,3,4],[1,7,1],[3,0,4],[3,3,6],[3,7,3],[5,3,3],[5,5,1],[6,7,2],[7,0,1],[7,3,1]],"sol":[[[0,0],[3,0],1],[[1,1],[1,3],1],[[1,3],[3,3],2],[[1,3],[1,7],1],[[3,0],[7,0],1],[[3,0],[3,3],2],[[3,3],[5,3],1],[[3,3],[3,7],1],[[3,7],[6,7],2],[[5,3],[7,3],1],[[5,3],[5,5],1]]}];
const ROUTE_TEXT = [
  { title: 'Papers', tip: 'Every family needed a chain of papers and places to get out: link every office and port. The number on each one is how many links touch it. Links run straight and cannot cross.', fact: 'To leave, Jews had to pay a "Reich Flight Tax" and later hand over most of their property. They also needed a visa from a country that would take them, and that was the hardest part.' },
  { title: 'Ports', tip: 'Start with places that have only one possible neighbor, or a big number in a corner.', fact: 'At the Évian Conference in July 1938, 32 countries met to discuss Jewish refugees. Almost none agreed to take more. Hitler\'s government said the world clearly did not want the Jews either.' },
  { title: 'The whole route', tip: 'Twelve places. If the numbers all match but the route is split, find the group that is cut off.', fact: 'Shanghai needed no visa to enter. About 18,000 to 20,000 Jews from Germany and Austria escaped there. Ho Feng-Shan, China\'s consul in Vienna, issued thousands of visas that helped people leave.' },
];
export function routesToSafety(progress = null) {
  return roadsBridges(progress, {
    levels: ROUTES, text: ROUTE_TEXT, name: 'Routes to Safety', done: 'The route is complete.', next: 'Next route ▸', cls: 'venice',
    side: '<p><b>Link every place.</b></p><p>Tap a place, then another in line with it. Tap the same pair again for a double link, and once more to remove it.</p><p>The number is how many links touch that place. Links cannot cross. Every place must join into one route.</p>',
    straight: 'Links must run straight: pick a place in the same row or column.', inway: 'Another place is in the way.', cross: 'Links cannot cross.',
    win: 'Every place is linked. One more family has a way out.', split: 'All the numbers match, but the route is split. Every place must connect to every other one.',
    fix: 'Hint: I fixed a link that was wrong.', build: 'Hint: I made one link for you.',
  });
}
