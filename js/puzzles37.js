// Berlin 1961 puzzles: Divided City (the Takuzu engine) and Don't Look Like You're Leaving (the knapsack engine).
import { yinYang } from './puzzles15.js';
import { packCaravan } from './puzzles7.js';

/* ===================== DIVIDED CITY (Takuzu engine) ===================== */
const CITY = [{"n":6,"givens":[[0,0,0],[0,1,0],[1,5,1],[4,2,0],[4,5,1],[5,0,0]],"sol":[[0,0,1,0,1,1],[1,0,1,0,0,1],[1,1,0,1,0,0],[0,1,1,0,1,0],[1,0,0,1,0,1],[0,1,0,1,1,0]]},{"n":8,"givens":[[0,2,0],[0,3,0],[0,5,1],[1,0,1],[1,4,0],[1,7,1],[3,0,1],[3,4,0],[4,1,0],[4,5,1],[4,7,0],[5,4,0],[6,3,0],[6,7,1]],"sol":[[0,1,0,0,1,1,0,1],[1,0,0,1,0,1,0,1],[0,1,1,0,1,0,1,0],[1,0,0,1,0,0,1,1],[1,0,1,0,1,1,0,0],[0,1,0,1,0,1,1,0],[0,1,1,0,1,0,0,1],[1,0,1,1,0,0,1,0]]},{"n":8,"givens":[[0,0,1],[0,1,0],[1,0,1],[2,2,0],[2,5,0],[2,7,0],[3,0,1],[3,3,0],[3,5,1],[3,6,0],[6,2,0],[6,4,1],[6,6,0],[6,7,0],[7,2,1],[7,6,0]],"sol":[[1,0,1,0,1,0,1,0],[1,0,0,1,0,1,0,1],[0,1,0,1,1,0,1,0],[1,0,1,0,1,1,0,0],[0,1,0,1,0,0,1,1],[0,0,1,1,0,0,1,1],[1,1,0,0,1,1,0,0],[0,1,1,0,0,1,0,1]]}];
const CITY_TEXT = [
  { title: 'One district', tip: 'Fill the map with East (🟥) and West (🟦) blocks. Each row and column has as many of each as the other, never three of the same in a line, and no two rows or columns are the same. Tap once for East, twice for West.', fact: 'In 1945 the victorious Allies split Germany into four zones and Berlin, deep inside the Soviet zone, into four sectors: American, British, French and Soviet.' },
  { title: 'The border streets', tip: 'Look for two of the same side by side: the squares next to them must be the other side.', fact: 'In 1948 Stalin blockaded West Berlin. For almost a year, American and British planes flew in everything the city needed, from flour to coal: the Berlin Airlift.' },
  { title: 'The whole city', tip: 'Eight by eight. Count: when a row already has four of one side, the rest must be the other.', fact: 'In 1949 the zones became two states: the Federal Republic in the West, a capitalist democracy in NATO, and the communist German Democratic Republic in the East.' },
];
export function dividedCity(progress = null) {
  return yinYang(progress, { levels: CITY, text: CITY_TEXT, name: 'Divided City', sym0: '🟥', sym1: '🟦', name0: 'East', name1: 'West', win: 'The sector map is complete, and perfectly divided.', done: 'The district is mapped!', last: 'The whole city is mapped!', next: 'Next district ▸', cls: 'hacienda' });
}

/* ===================== DON'T LOOK LIKE YOU'RE LEAVING (knapsack engine) ===================== */
const BAG = [{"cap": 10, "items": [["Address book", "📕", 5, 18], ["Typewriter", "⌨️", 4, 5], ["Winter coat", "🧥", 1, 3], ["Toothbrush", "🪥", 3, 3], ["Violin", "🎻", 1, 2], ["Savings book", "📒", 1, 4]], "best": 28, "sol": [0, 2, 3, 5]}, {"cap": 13, "items": [["Address book", "📕", 3, 9], ["Violin", "🎻", 4, 8], ["Typewriter", "⌨️", 6, 12], ["School diploma", "📜", 5, 13], ["Winter coat", "🧥", 2, 2], ["Sewing machine", "🧵", 2, 5], ["Wedding ring", "💍", 4, 18], ["Family photos", "🖼️", 2, 7]], "best": 43, "sol": [3, 5, 6, 7]}, {"cap": 16, "items": [["Typewriter", "⌨️", 1, 1], ["Winter coat", "🧥", 4, 6], ["Grandfather's watch", "⌚", 2, 5], ["Sewing machine", "🧵", 5, 5], ["Wedding ring", "💍", 6, 28], ["Violin", "🎻", 5, 10], ["Address book", "📕", 3, 9], ["Toothbrush", "🪥", 6, 9], ["School diploma", "📜", 1, 5], ["Savings book", "📒", 1, 4]], "best": 56, "sol": [4, 5, 6, 8, 9]}];
const BAG_TEXT = [
  { title: 'A shopping bag', tip: 'You are taking the S-Bahn to the West, pretending it is a day trip. Take too much and the police will notice. Tap things to pack or unpack them. Find the most valuable load that still fits, then go.', fact: 'Between 1949 and 1961 about 2.7 million people left East Germany for the West, most of them through Berlin, where the sector border was still open.' },
  { title: 'A small suitcase', tip: 'Bulky things fill the bag fast. Small, precious things first.', fact: 'Many who left were young, skilled workers, doctors and engineers. East Germany was losing the people it most needed.' },
  { title: 'One last trip', tip: 'Ten things, sixteen spaces. Choose what you could never replace.', fact: 'Some families left in stages, one person at a time, so the authorities would not notice. On 13 August 1961, many were caught on opposite sides.' },
];
export function lookLikeADayTrip(progress = null) {
  return packCaravan(progress, { levels: BAG, text: BAG_TEXT, name: 'Don\'t Look Like You\'re Leaving', done: 'Packed. Act normal.', over: 'Too full. That will look suspicious. Unpack something first.', win: 'The most precious load you could carry without being noticed.', unit: 'points of value', go: '🚆 Catch the train', loads: 'Bag space', item: 'space', next: 'Next trip ▸', triesLabel: 'Trips tried' });
}
