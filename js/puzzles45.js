// Geneva 1980 puzzles: Ring Vaccination (the Venice firefighter engine; tools/gen_geneva.py searches every plan for the
// most households that can be protected) and Duplicate Reports (the Moscow Hitori engine; unique solutions).
import { containPestilence } from './puzzles11.js';
import { shaveBoyars } from './puzzles16.js';

/* ===================== RING VACCINATION (firefighter engine) ===================== */
const RING = [{"title":"A single case","per":1,"map":["......","......","...X..","......","..~~~~","......"],"best":18,"plan":[[[2,2]],[[1,2]],[[3,1]],[[0,1]]]},{"title":"The river village","per":1,"map":[".......",".......","..~~~..",".X~....","..~....","..~..~.","......."],"best":36,"plan":[[[2,1]],[[2,0]],[[6,1]],[[6,0]]]},{"title":"Two cases, one district","per":2,"map":[".......",".X.....","....~~.","~~..~..",".......",".....X.","..~...."],"best":28,"plan":[[[4,5],[5,4]],[[1,3],[2,2]],[[0,3],[3,6]],[[5,3]]]}];
const RING_TEXT = [
  { tip: 'Each day, vaccinate one household next to the sick (tap it). Then smallpox spreads to every unprotected household beside a case. It cannot cross the river. Protect as many as you can.', fact: 'Smallpox killed an estimated 300 million people in the 1900s alone. Those who survived were often scarred or blinded. It spread only from person to person, with no animal hosts, which made eradication possible.' },
  { tip: 'The river slows it down. Think ahead: vaccinate the narrow places where it can slip through, not just the houses next to it.', fact: 'Vaccinating everyone was impossible in many countries. So from 1967 the WHO teams used "surveillance and containment": find every case fast, then vaccinate a ring of contacts around it.' },
  { tip: 'Two cases in two villages at once. Now your team can vaccinate two households each day. Protect the biggest neighborhoods.', fact: 'Vaccinators carried freeze-dried vaccine that did not need a fridge, and a simple forked "bifurcated needle" that anyone could learn to use in minutes. One vial could protect up to a hundred people.' },
];
export function ringVaccination(progress = null) {
  return containPestilence(progress, { levels: RING, text: RING_TEXT, name: 'Ring Vaccination', icons: { s: '🤒', q: '💉', h: '🏠' }, sickName: 'Smallpox case', safeName: 'Vaccinated (safe)', waterName: 'River', leftLabel: 'Vaccinations left today:',
    contained: 'The outbreak is contained!', burned: 'The outbreak is over.', spread: 'Smallpox spread to', hint: 'Hint: vaccinate the flashing household.', done: 'The ring holds', last: 'The district is safe', next: 'Next outbreak ▸' });
}

/* ===================== DUPLICATE REPORTS (Hitori engine) ===================== */
const REPORTS = [{"n":5,"grid":[[4,1,1,3,5],[1,4,4,5,2],[2,4,4,1,1],[5,4,3,4,1],[3,5,1,2,3]],"sol":[[0,2],[1,1],[2,2],[2,4],[3,1],[4,4]]},{"n":6,"grid":[[1,2,5,3,5,4],[5,6,5,2,4,1],[6,2,4,3,3,2],[6,1,6,4,1,3],[3,6,2,6,1,5],[4,3,1,1,2,1]],"sol":[[0,4],[1,2],[2,1],[2,3],[3,0],[3,4],[4,1],[5,3],[5,5]]},{"n":7,"grid":[[6,1,5,1,2,6,4],[5,3,1,7,4,6,5],[5,7,7,1,1,1,3],[7,5,4,1,6,3,2],[7,2,4,4,4,5,7],[4,7,3,6,5,5,1],[3,4,4,5,5,1,6]],"sol":[[0,3],[0,5],[1,0],[2,1],[2,3],[2,5],[4,0],[4,2],[4,4],[5,5],[6,2],[6,4]]}];
const REPORT_TEXT = [
  { title: 'One week', tip: 'Each square is a case report with a number. Strike out (shade) reports so that no number appears twice in any row or column: those are duplicates. Two struck-out squares can never touch side by side. All the remaining squares must stay connected. Tap once to strike, twice to mark "keep", three times to clear.', fact: 'The WHO\'s Smallpox Eradication unit in Geneva collected reports from every country. A case counted twice wastes vaccine and people; a case missed can restart an epidemic.' },
  { title: 'One month', tip: 'If a number has two copies next to each other in a row, one of them must go, so the squares beside the pair can often be kept. Every square next to a struck-out one must be kept.', fact: 'To find hidden cases, teams showed people a "recognition card" with a photo of a child with smallpox, and offered rewards for reporting a case. News of the reward traveled faster than the disease.' },
  { title: 'The final register', tip: 'Seven by seven. Keep checking that the kept reports still join up. A struck-out square that cuts off a corner is never allowed.', fact: 'The last natural case of smallpox was Ali Maow Maalin, a hospital cook in Merca, Somalia, in October 1977. He recovered, and later worked to wipe out polio. After two years with no new cases, a commission certified the world free of smallpox.' },
];
export function duplicateReports(progress = null) {
  return shaveBoyars(progress, { levels: REPORTS, text: REPORT_TEXT, name: 'Duplicate Reports', icon: '📋', itemName: 'Case report (number)', mark: '✗', shadeName: 'Struck out (1 tap)', shadedWord: 'struck-out',
    split: 'No duplicates, but the kept reports are cut into separate groups. They must all join up.', win: 'Every report is unique. The register is clean!', hintMsg: 'Hint: I struck out one duplicate for you.', done: 'Register checked!', last: 'The world register is clean!', next: 'Next register ▸' });
}
