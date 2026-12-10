// Nairobi 1985 puzzles: Green the Hillside (the Elmina Lights Out engine; tools/gen_nairobi.py uses grids where exactly
// one set of taps works) and The Forum Timetable (the Manor Fields sudoku engine; unique solutions).
import { stripLoom } from './puzzles21.js';
import { manorFields } from './puzzles6.js';

/* ===================== GREEN THE HILLSIDE (Lights Out engine) ===================== */
const HILL = [{"r":3,"c":4,"start":[1,0,1,1,1,1,0,0,0,1,0,1],"sol":[4,6,7,9],"best":4},{"r":4,"c":5,"start":[0,1,1,0,0,1,0,0,1,1,0,0,1,0,1,1,1,0,0,0],"sol":[1,5,13,14,15,19],"best":6},{"r":6,"c":6,"start":[0,0,1,1,0,1,0,0,0,1,0,1,1,1,0,1,1,0,1,1,0,0,0,0,1,1,1,1,0,1,1,1,0,0,0,1],"sol":[3,5,18,19,21,22,24,25,29],"best":9}];
const HILL_TEXT = [
  { title: 'The school garden', tip: 'Turn every plot green. Planting a plot changes it AND the plots above, below, left and right of it: bare soil becomes trees, trees become bare soil (seedlings need space). Fewest plantings wins.', fact: 'In 1977, Wangari Maathai, a Kenyan biologist and the first woman in East and Central Africa to earn a doctorate, started the Green Belt Movement. Its members were mostly rural women, paid a small sum for every seedling that survived.' },
  { title: 'The village hillside', tip: 'Planting the same plot twice undoes it, so each plot needs planting once or not at all. The order does not matter.', fact: 'Forests had been cut for farms, cash crops like tea and coffee, and firewood. Without trees, rain washed the soil away, streams dried up, and women had to walk farther every year for water and fuel.' },
  { title: 'The whole ridge', tip: 'Work row by row: fix the top row by planting in the row below it. Then the next row, and so on.', fact: 'The Green Belt Movement went on to plant tens of millions of trees across Kenya. In 2004 Wangari Maathai became the first African woman to win the Nobel Peace Prize, for linking the environment, democracy and peace.' },
];
export function greenHillside(progress = null) {
  return stripLoom(progress, { levels: HILL, text: HILL_TEXT, name: 'Green the Hillside', skin: 'trees', finish: 'the hillside',
    legend: '<li><span class="cv-k" style="background:#4a9a3a"></span> Trees</li><li><span class="cv-k" style="background:#b8683a"></span> Bare soil</li>',
    win: n => `The hillside is green, in ${n} plantings!`, done: 'The plots are planted!', last: 'The whole ridge is green!', next: 'Next hillside ▸' });
}

/* ===================== THE FORUM TIMETABLE (Manor Fields engine) ===================== */
const FORUM = [{"n":4,"bh":2,"bw":2,"grid":["0004","0420","2040","4030"],"sol":["3214","1423","2341","4132"]},{"n":6,"bh":2,"bw":3,"grid":["000002","040013","006001","050240","012304","304000"],"sol":["631452","245613","426531","153246","512364","364125"]},{"n":6,"bh":2,"bw":3,"grid":["040502","200010","001030","060000","002340","000050"],"sol":["143562","256413","421635","365124","512346","634251"]}];
const TOPIC4 = [['✏️', 'Education', '#2e6fb5'], ['⚕️', 'Health', '#c8281c'], ['🛠️', 'Work', '#8a6a3a'], ['🕊️', 'Peace', '#2f8a4a']];
const TOPIC6 = [['✏️', 'Education', '#2e6fb5'], ['⚕️', 'Health', '#c8281c'], ['🛠️', 'Work', '#8a6a3a'], ['🕊️', 'Peace', '#2f8a4a'], ['💧', 'Water', '#2a9ab8'], ['🌱', 'Land', '#6a8a2a']];
const FORUM_TEXT = [
  { title: 'One morning', tip: 'Plan the workshops. Each topic appears once in every row (a day), once in every column (a room), and once in every box (a building). Pick a topic, then tap a slot.', fact: 'The UN declared 1975 to 1985 the Decade for Women, with world conferences in Mexico City (1975), Copenhagen (1980) and finally Nairobi (1985). The decade\'s theme was "Equality, Development and Peace".' },
  { title: 'The whole week', tip: 'Six topics, six days, six rooms. Each building holds two days of three rooms. Look for a row or box that is nearly full.', fact: 'Alongside the official conference, about 14,000 women, mostly from non-governmental groups, met at the University of Nairobi in "Forum \'85". It was the biggest meeting of women the world had ever seen.' }, 
  { title: 'The final program', tip: 'Fewer topics given this time. Take it slowly: one wrong slot can spoil a whole day.', fact: 'Women from the Global South pushed the agenda beyond equal rights at home and at work, to water, land, debt, apartheid and war. The conference adopted the "Nairobi Forward-Looking Strategies" for women\'s rights up to the year 2000.' },
];
export function forumTimetable(progress = null) {
  return manorFields(progress, { levels: FORUM, text: FORUM_TEXT, crops4: TOPIC4, crops6: TOPIC6, name: 'The Forum Timetable', done: 'The program is printed!', next: 'Next program ▸', win: 'Every workshop has a room. The forum can begin.', where: 'day, room or building', choose: 'Choose a topic:' });
}
