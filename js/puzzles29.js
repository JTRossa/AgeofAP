// Calcutta puzzles: Indigo Plots (the Shikaku engine; tools/gen_calcutta.py keeps only unique solutions) and
// The Hooghly Cargo (the knapsack engine, with Indian raw materials bound for Britain).
import { chinampas } from './puzzles18.js';
import { packCaravan } from './puzzles7.js';

/* ===================== INDIGO PLOTS (Shikaku engine) ===================== */
const PLOTS = [{"n":6,"clues":[[0,1,6],[0,2,6],[1,4,6],[1,5,4],[3,4,6],[4,0,4],[5,1,2],[5,5,2]],"sol":[[0,0,1,2,2,3],[0,0,1,2,2,3],[0,0,1,2,2,3],[5,5,1,4,4,3],[5,5,1,4,4,7],[6,6,1,4,4,7]],"tries":1},{"n":7,"clues":[[1,2,8],[2,0,3],[2,4,6],[3,6,8],[4,0,2],[4,6,6],[5,0,2],[5,4,8],[6,1,6]],"sol":[[1,0,0,2,2,3,3],[1,0,0,2,2,3,3],[1,0,0,2,2,3,3],[4,0,0,7,7,3,3],[4,8,8,7,7,5,5],[6,8,8,7,7,5,5],[6,8,8,7,7,5,5]],"tries":4},{"n":8,"clues":[[0,3,4],[1,0,8],[1,7,6],[2,2,2],[2,4,8],[3,6,4],[3,7,2],[4,2,3],[4,3,3],[5,4,6],[6,0,8],[6,7,3],[7,0,7]],"sol":[[1,1,0,0,4,4,2,2],[1,1,0,0,4,4,2,2],[1,1,3,8,4,4,2,2],[1,1,3,8,4,4,5,6],[7,7,7,8,9,9,5,6],[10,10,10,10,9,9,5,11],[10,10,10,10,9,9,5,11],[12,12,12,12,12,12,12,11]],"tries":4}];
const PLOT_TEXT = [
  { title: 'A village\'s fields', tip: 'Split the land into rectangular plots. Each plot holds exactly one number, and the number is its size in squares. Tap one corner, then the opposite corner. Tap a plot again to remove it.', fact: 'British planters in Bengal forced peasants to grow indigo, a blue dye for Britain\'s textile mills, on their best rice land, paying far less than the crop was worth.' },
  { title: 'The planter\'s estate', tip: 'Big numbers in corners have few shapes that fit. Start there.', fact: 'Peasants who refused were beaten, locked up or had their homes burned. Debts to the planters passed from father to son.' },
  { title: 'The whole district', tip: 'Eight by eight. A prime number like 5 or 7 can only be a straight line.', fact: 'In 1859 and 1860, Bengal\'s peasants refused to plant indigo at all: the Indigo Revolt. A play about it, Nil Darpan, shocked Calcutta, and the government had to limit forced planting.' },
];
export function indigoPlots(progress = null) {
  return chinampas(progress, { levels: PLOTS, text: PLOT_TEXT, name: 'Indigo Plots', statLabel: 'Land mapped', win: 'The fields are mapped. Now everyone can see what the planters are taking.', done: 'The fields are mapped.', next: 'Next village ▸' });
}

/* ===================== THE HOOGHLY CARGO (knapsack engine) ===================== */
const CARGO = [{"cap": 10, "items": [["Sugar", "🍬", 4, 8], ["Raw cotton", "🌱", 2, 1], ["Raw silk", "🧵", 5, 22], ["Hides", "🐂", 5, 9], ["Shellac", "🟫", 1, 3], ["Saltpetre", "🧂", 2, 6]], "best": 33, "sol": [0, 2, 4]}, {"cap": 14, "items": [["Raw silk", "🧵", 4, 19], ["Hides", "🐂", 5, 11], ["Saltpetre", "🧂", 5, 15], ["Jute bales", "🧺", 2, 1], ["Sugar", "🍬", 6, 6], ["Linseed", "🌰", 3, 4], ["Tea chests", "🍵", 6, 21], ["Rice", "🌾", 6, 5]], "best": 45, "sol": [0, 1, 2]}, {"cap": 18, "items": [["Saltpetre", "🧂", 5, 11], ["Pepper", "🌶️", 3, 8], ["Sugar", "🍬", 3, 4], ["Rice", "🌾", 6, 4], ["Indigo cakes", "🟦", 6, 29], ["Raw cotton", "🌱", 5, 6], ["Hides", "🐂", 4, 10], ["Tea chests", "🍵", 3, 10], ["Shellac", "🟫", 4, 10], ["Raw silk", "🧵", 1, 3]], "best": 62, "sol": [4, 6, 7, 8, 9]}];
const CARGO_TEXT = [
  { title: 'A small steamer', tip: 'Each ship has limited space in the hold. Tap goods to load or unload. Find the most valuable load that fits, then sail.', fact: 'Under British rule India became an exporter of raw materials: cotton, indigo, jute, tea, and the opium you saw in Canton.' },
  { title: 'A clipper for London', tip: 'Heavy goods eat your space. The best load is not always the most expensive item.', fact: 'Before 1800 India was the world\'s greatest maker of cotton cloth. By the 1850s cheap machine-made cloth from Manchester was flooding Indian markets, and many hand-weavers lost their living.' },
  { title: 'The great steamer', tip: 'Ten goods, eighteen spaces. Try combinations: light, valuable goods first.', fact: 'Calcutta\'s jute mills, built from 1855, made sacks for the grain and cotton trade of the whole world, using raw jute grown in Bengal.' },
];
export function hooghlyCargo(progress = null) {
  return packCaravan(progress, { levels: CARGO, text: CARGO_TEXT, name: 'The Hooghly Cargo', done: 'The ship steams for London!', over: 'The hold is full. Unload something first.', win: 'The most valuable load possible. It will sell well in London.', unit: 'rupees', go: '🚢 Sail for London!', loads: 'Hold space', item: 'space' });
}
