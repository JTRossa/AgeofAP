// Shanghai puzzles: The Safe Zone (the Shikaku engine; tools/gen_shanghai.py keeps only unique solutions) and
// Red Cross Supplies (the knapsack engine).
import { chinampas } from './puzzles18.js';
import { packCaravan } from './puzzles7.js';

/* ===================== THE SAFE ZONE (Shikaku engine) ===================== */
const ZONE = [{"n":6,"clues":[[0,5,6],[1,1,4],[1,3,6],[3,4,2],[4,2,8],[4,4,2],[5,1,8]],"sol":[[1,1,2,2,2,0],[1,1,2,2,2,0],[6,6,4,4,3,0],[6,6,4,4,3,0],[6,6,4,4,5,0],[6,6,4,4,5,0]],"tries":3},{"n":7,"clues":[[0,2,7],[1,2,8],[2,0,6],[3,6,3],[4,5,3],[5,1,4],[5,2,9],[6,0,6],[6,6,3]],"sol":[[0,0,0,0,0,0,0],[2,2,1,1,1,1,3],[2,2,1,1,1,1,3],[2,2,6,6,6,4,3],[5,5,6,6,6,4,8],[5,5,6,6,6,4,8],[7,7,7,7,7,7,8]],"tries":3},{"n":8,"clues":[[0,1,7],[1,1,10],[1,7,8],[2,6,8],[3,0,8],[5,3,6],[5,4,4],[5,6,6],[6,0,2],[7,0,3],[7,3,2]],"sol":[[0,0,0,0,0,0,0,2],[1,1,1,1,1,3,3,2],[1,1,1,1,1,3,3,2],[4,4,4,4,6,3,3,2],[4,4,4,4,6,3,3,2],[8,5,5,5,6,7,7,2],[8,5,5,5,6,7,7,2],[9,9,9,10,10,7,7,2]],"tries":1}];
const ZONE_TEXT = [
  { title: 'One street', tip: 'Divide the streets into shelters. Each rectangle holds exactly one number, and the number is its size in squares. Tap one corner, then the opposite corner. Tap a square twice to clear its shelter.', fact: 'When fighting reached Shanghai in August 1937, hundreds of thousands of refugees poured into the International Settlement and the French Concession, which Japan had not yet attacked.' },
  { title: 'The old city', tip: 'Big numbers in corners have few shapes that fit. Start there.', fact: 'Father Robert Jacquinot de Besange, a one-armed French Jesuit, persuaded both the Chinese and Japanese commanders to respect a neutral zone in the old Chinese city. It opened in November 1937.' },
  { title: 'The whole zone', tip: 'Eight by eight. A prime number like 5 or 7 can only be a straight line.', fact: 'The Jacquinot Safe Zone sheltered roughly 250,000 to 300,000 people until 1940. It inspired the Nanjing Safety Zone, and the official commentary on the 1949 Geneva Convention for protecting civilians cites it as a model.' },
];
export function safeZone(progress = null) {
  return chinampas(progress, { levels: ZONE, text: ZONE_TEXT, name: 'The Safe Zone', statLabel: 'Streets covered', win: 'Every family has a shelter in the zone.', done: 'The shelters are marked.', next: 'Next district ▸' });
}

/* ===================== RED CROSS SUPPLIES (knapsack engine) ===================== */
const AID = [{"cap": 10, "items": [["Soap", "🧼", 5, 5], ["Candles", "🕯️", 1, 2], ["Rice sacks", "🍚", 3, 4], ["Cooking oil", "🫙", 3, 4], ["Blankets", "🧣", 1, 1], ["Medicine", "💊", 4, 20]], "best": 28, "sol": [2, 3, 5]}, {"cap": 14, "items": [["Clean water", "💧", 1, 3], ["Milk powder", "🍼", 5, 14], ["Cooking oil", "🫙", 4, 4], ["Winter coats", "🧥", 6, 15], ["Bandages", "🩹", 4, 16], ["Lamp oil", "🛢️", 1, 4], ["Rice sacks", "🍚", 4, 5], ["Candles", "🕯️", 6, 6]], "best": 39, "sol": [1, 4, 5, 6]}, {"cap": 18, "items": [["Bandages", "🩹", 5, 17], ["Blankets", "🧣", 4, 7], ["Milk powder", "🍼", 2, 7], ["Clean water", "💧", 5, 9], ["Rice sacks", "🍚", 5, 6], ["Soap", "🧼", 2, 3], ["Lamp oil", "🛢️", 3, 5], ["Medicine", "💊", 3, 17], ["Cholera vaccine", "💉", 1, 6], ["Winter coats", "🧥", 1, 4]], "best": 61, "sol": [0, 1, 2, 5, 7, 8, 9]}];
const AID_TEXT = [
  { title: 'A handcart', tip: 'The cart has limited space. Tap supplies to load or unload. Find the most useful load that fits, then send it.', fact: 'Shanghai\'s Chinese and international charities, the Red Cross and religious groups fed and housed refugees in hundreds of camps across the foreign settlements.' },
  { title: 'A Red Cross truck', tip: 'Bulky supplies eat your space. The best load is not always the most valuable single item.', fact: 'Crowded camps brought cholera. Doctors and nurses vaccinated hundreds of thousands of people in the winter of 1937.' },
  { title: 'The convoy', tip: 'Ten supplies, eighteen spaces. Light, vital supplies first, then fill the gaps.', fact: 'Most of the aid workers were Chinese volunteers, students and nurses. Many later joined the resistance or the long retreat to the interior.' },
];
export function redCrossSupplies(progress = null) {
  return packCaravan(progress, { levels: AID, text: AID_TEXT, name: 'Red Cross Supplies', done: 'The supplies are on their way!', over: 'The truck is full. Unload something first.', win: 'The most useful load possible. It will help a lot of people.', unit: 'points of need', go: '🚚 Send it!', loads: 'Truck space', item: 'space', next: 'Next truck ▸', triesLabel: 'Trucks sent' });
}
