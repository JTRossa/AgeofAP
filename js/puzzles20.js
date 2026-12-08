// Manila puzzles: The Dutch Blockade (new: a Battleships engine. Find the hidden fleet from the row and column
// counts; ships never touch. tools/gen_manila.py reveals squares until there is one solution) and Load the Galleon
// (the caravan-packing engine).
import { sfx } from './audio.js';
import { packCaravan } from './puzzles7.js';

const $ = id => document.getElementById(id);
let H = null;
export function initPuzzles20(helpers) { H = helpers; }
function stageCard({ title, stars, lines, astro, btn = 'Next stage ▸' }) {
  return new Promise(res => {
    sfx.quest();
    H.openModal(`<div class="result"><div class="stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div><h2>${title}</h2>
      ${lines.map(l => `<p class="rline">${l}</p>`).join('')}
      ${astro ? `<div class="modal-astro"><div class="astro-icon" style="flex:0 0 34px;height:34px"></div><div><b>Astro:</b> ${H.rich(astro)}</div></div>` : ''}
      <div class="modal-actions"><button class="big" id="scNext">${btn}</button></div></div>`);
    $('modal-card').classList.remove('wide');
    $('scNext').onclick = () => { sfx.click(); res(); };
  });
}
const avgStars = rs => Math.max(1, Math.floor(rs.reduce((a, b) => a + b.stars, 0) / rs.length + 0.34));
const tipBox = id => `<div class="modal-astro" id="gTip"><div class="astro-icon" style="flex:0 0 34px;height:34px"></div><div id="${id}"></div></div>`;

/* ===================== THE DUTCH BLOCKADE (Battleships) ===================== */
const FLEET = [{"n":6,"fleet":[3,2,2,1,1],"rows":[3,2,1,0,3,0],"cols":[2,2,2,0,1,2],"ships":[[[0,0],[0,1],[0,2]],[[4,1],[4,2]],[[1,4],[1,5]],[[4,5]],[[2,0]]],"shipHint":[],"waterHint":[[4,0]]},{"n":7,"fleet":[3,3,2,2,1,1],"rows":[1,2,4,1,2,1,1],"cols":[2,0,3,1,3,0,3],"ships":[[[0,4],[1,4],[2,4]],[[2,2],[3,2],[4,2]],[[1,0],[2,0]],[[4,6],[5,6]],[[6,3]],[[2,6]]],"shipHint":[[1,4]],"waterHint":[]},{"n":8,"fleet":[4,3,2,2,1,1,1],"rows":[3,0,2,2,2,0,4,1],"cols":[2,1,0,2,1,4,2,2],"ships":[[[6,3],[6,4],[6,5],[6,6]],[[0,5],[0,6],[0,7]],[[3,5],[4,5]],[[2,0],[2,1]],[[3,7]],[[7,0]],[[4,3]]],"shipHint":[[0,5],[4,3],[4,5]],"waterHint":[[3,0]]}];
const FLEET_TEXT = [
  { title: 'Ships off Corregidor', tip: 'A Dutch fleet hides in the bay. The numbers show how many ship squares are in each row and column. Ships are straight lines, and never touch each other, not even at the corners. Tap once for ship ⛵, twice for open water 〰, three times to clear.', fact: 'From 1600 to 1647 the Dutch East India Company (VOC) sent fleets to blockade Manila, trying to capture the galleons and cut Spain off from the China trade.' },
  { title: 'The blockade', tip: 'A row with 0 is all water. Around every ship square, the diagonal squares must be water. Use that to fence ships in.', fact: 'In 1617, at the Battle of Playa Honda, a Spanish fleet defeated the Dutch blockade. Many of the Spanish crews were Filipino sailors and soldiers.' },
  { title: 'The great fleet', tip: 'Eight by eight, seven ships. Find the long ship first: only a few rows or columns have room for it.', fact: 'The Dutch never took Manila. Instead they built their Asian empire from Batavia, on Java, and took the spice trade by force from the Portuguese.' },
];
function fleetStage(lv, idx, C = { levels: FLEET, text: FLEET_TEXT, name: 'The Dutch Blockade', ship: '⛵', shipName: 'Ship square', water: '〰', waterName: 'Open water', fleetLabel: 'Fleet to find', win: 'Every Dutch ship is found! The galleons can slip past.' }) {
  return new Promise(resolve => {
    const T = C.text[idx], N = lv.n, key = (r, c) => r * N + c;
    const sol = new Set(lv.ships.flat().map(([r, c]) => key(r, c)));
    const fixed = new Map([...lv.shipHint.map(([r, c]) => [key(r, c), 1]), ...lv.waterHint.map(([r, c]) => [key(r, c), 2])]);
    const st = new Map(fixed); let hints = 0, done = false;
    H.openModal(`<div class="game-head"><h2>${C.name} · ${T.title} (${idx + 1}/${C.levels.length})</h2><div class="game-stats" id="gStats"></div><button class="gbtn exit-btn" id="bsExit">✕ Leave</button></div>
      <div class="mn-wrap"><div><div class="bs-grid" id="bsGrid" style="--n:${N}"></div></div>
      <div class="mn-side"><p class="bs-fleet" id="bsFleet"></p><ul class="cv-legend"><li><span class="cv-k">${C.ship}</span> ${C.shipName}</li><li><span class="cv-k">${C.water}</span> ${C.waterName}</li><li><span class="cv-k">3</span> ${C.countName || 'Ship squares in that line'}</li></ul>
      <div class="kx-actions"><button class="gbtn" id="bsHint">💡 Hint</button><button class="gbtn" id="bsClear">↺ Clear</button></div></div></div>${tipBox('gTipText')}`);
    $('modal-card').classList.add('wide');
    const tip = t => $('gTipText').innerHTML = '<b>Astro:</b> ' + H.rich(t);
    tip(T.tip);
    function groups() {
      const seen = new Set(), out = [];
      for (let k = 0; k < N * N; k++) if (st.get(k) === 1 && !seen.has(k)) { const q = [k], g = []; seen.add(k); while (q.length) { const x = q.pop(); g.push(x); const r = Math.floor(x / N), c = x % N; for (const [a, b] of [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]]) { const y = key(a, b); if (a >= 0 && b >= 0 && a < N && b < N && st.get(y) === 1 && !seen.has(y)) { seen.add(y); q.push(y); } } } out.push(g); }
      return out;
    }
    function draw() {
      let h = '<div class="bs-c corner"></div>';
      const rowN = r => [...Array(N).keys()].filter(c => st.get(key(r, c)) === 1).length, colN = c => [...Array(N).keys()].filter(r => st.get(key(r, c)) === 1).length;
      for (let c = 0; c < N; c++) h += `<div class="bs-c num${colN(c) === lv.cols[c] ? ' ok' : colN(c) > lv.cols[c] ? ' over' : ''}">${lv.cols[c]}</div>`;
      for (let r = 0; r < N; r++) {
        h += `<div class="bs-c num${rowN(r) === lv.rows[r] ? ' ok' : rowN(r) > lv.rows[r] ? ' over' : ''}">${lv.rows[r]}</div>`;
        for (let c = 0; c < N; c++) { const k = key(r, c), v = st.get(k) || 0; h += `<button class="bs-c cell s${v}${fixed.has(k) ? ' fixed' : ''}" data-k="${k}">${v === 1 ? C.ship : v === 2 ? C.water : ''}</button>`; }
      }
      $('bsGrid').innerHTML = h;
      const lens = groups().map(g => g.length), want = lv.fleet.slice().sort((a, b) => b - a);
      $('bsFleet').innerHTML = '<b>' + C.fleetLabel + ':</b><br>' + want.map(L => { const i = lens.indexOf(L); if (i >= 0) lens.splice(i, 1); return `<span class="bs-ship${i >= 0 ? ' found' : ''}">${'▮'.repeat(L)}</span>`; }).join(' ');
      $('gStats').innerHTML = `${C.statLabel || 'Ships'} ${[...st.values()].filter(v => v === 1).length}/${sol.size} squares · Hints ${hints}`;
      document.querySelectorAll('.bs-c.cell').forEach(b => b.onclick = () => tap(+b.dataset.k));
      if (!done && [...sol].every(k => st.get(k) === 1) && [...st.entries()].every(([k, v]) => v !== 1 || sol.has(k))) {
        done = true; sfx.right(); $('bsGrid').classList.add('win'); tip(C.win);
        setTimeout(() => resolve({ stars: hints === 0 ? 3 : hints <= 2 ? 2 : 1, hints }), 1500);
      }
    }
    function tap(k) { if (done || fixed.has(k)) return; st.set(k, ((st.get(k) || 0) + 1) % 3); sfx.click(); draw(); }
    $('bsHint').onclick = () => {
      if (done) return;
      const wrong = [...st.entries()].find(([k, v]) => !fixed.has(k) && ((v === 1 && !sol.has(k)) || (v === 2 && sol.has(k))));
      let k;
      if (wrong) k = wrong[0];
      else { const cand = [...sol].filter(x => st.get(x) !== 1); k = cand.length ? cand[Math.floor(Math.random() * cand.length)] : null; }
      if (k === null) return;
      hints++; st.set(k, sol.has(k) ? 1 : 2); fixed.set(k, st.get(k)); sfx.talk();
      tip(wrong ? 'Hint: one of your marks was wrong. I fixed it.' : 'Hint: I revealed one ship square.'); draw();
    };
    $('bsClear').onclick = () => { if (done) return; st.clear(); fixed.forEach((v, k) => st.set(k, v)); sfx.click(); tip(T.tip); draw(); };
    $('bsExit').onclick = () => { sfx.click(); resolve({ exit: true }); };
    draw();
  });
}
export async function dutchBlockade(progress = null, cfg = {}) {
  const C = { levels: FLEET, text: FLEET_TEXT, name: 'The Dutch Blockade', ship: '⛵', shipName: 'Ship square', water: '〰', waterName: 'Open water', fleetLabel: 'Fleet to find', win: 'Every Dutch ship is found! The galleons can slip past.', next: 'The enemy is spotted!', last: 'The blockade is broken!', btn: 'Next patrol ▸', ...cfg };
  const results = progress && progress.results ? progress.results.slice() : [];
  for (let s = results.length; s < C.levels.length; s++) {
    const r = await fleetStage(C.levels[s], s, C);
    if (r.exit) { H.closeModal(); return { exited: true, progress: { results } }; }
    results.push(r);
    await stageCard({ title: s < C.levels.length - 1 ? C.next : C.last, stars: r.stars, lines: [`Hints: ${r.hints}`], astro: C.text[s].fact, btn: s < C.levels.length - 1 ? C.btn : 'Continue' });
  }
  H.closeModal();
  return { stars: avgStars(results) };
}

/* ===================== LOAD THE GALLEON (knapsack engine) ===================== */
const CARGO = [{"cap": 10, "items": [["Rugs from Persia", "🧶", 2, 3], ["Porcelain", "🏺", 1, 5], ["Silk bolts", "🧵", 5, 23], ["Furniture", "🪑", 1, 2], ["Cotton from India", "👕", 5, 9], ["Ivory", "🦷", 2, 6]], "best": 37, "sol": [0, 1, 2, 5]}, {"cap": 14, "items": [["Silk bolts", "🧵", 5, 24], ["Porcelain", "🏺", 3, 14], ["Furniture", "🪑", 2, 5], ["Cotton from India", "👕", 2, 5], ["Rugs from Persia", "🧶", 5, 14], ["Cloves", "🌸", 2, 11], ["Lacquerware", "🪭", 4, 13], ["Jade", "💚", 1, 4]], "best": 62, "sol": [0, 1, 5, 6]}, {"cap": 18, "items": [["Wax", "🕯️", 5, 4], ["Lacquerware", "🪭", 2, 5], ["Jade", "💚", 2, 12], ["Pepper", "🌶️", 3, 5], ["Cinnamon", "🌿", 5, 17], ["Furniture", "🪑", 1, 3], ["Porcelain", "🏺", 6, 24], ["Cotton from India", "👕", 1, 4], ["Silk bolts", "🧵", 4, 20], ["Cloves", "🌸", 3, 16]], "best": 81, "sol": [1, 2, 6, 7, 8, 9]}];
const CARGO_TEXT = [
  { title: 'A small trader\'s share', tip: 'Every merchant in Manila gets a limited number of cargo tickets on the galleon. Tap goods to load or unload. Find the most valuable load that fits, then sail.', fact: 'Space on the galleon was split into "boletas", cargo tickets. They were handed out to Manila\'s Spanish residents, officials and even charities, who often sold them on to merchants.' },
  { title: 'The church\'s share', tip: 'Heavy goods eat your tickets. The best load is not always the most expensive item.', fact: 'Almost all the goods were bought from Chinese merchants, the Sangleys, whose junks came to Manila every spring from Fujian.' },
  { title: 'The great galleon', tip: 'Ten goods, eighteen tickets. Silk is light and precious; porcelain is heavy and precious. Try combinations.', fact: 'A galleon could carry goods worth millions of pesos. Only one or two sailed each year, so losing one to a storm or to pirates was a disaster for the whole colony.' },
];
export function loadGalleon(progress = null) {
  return packCaravan(progress, { levels: CARGO, text: CARGO_TEXT, name: 'Load the Galleon', done: 'The galleon sails for Acapulco!', over: 'The hold is full. Unload something first.', win: 'The best possible cargo! It will sell for a fortune in Acapulco.', unit: 'pesos', go: '⛵ Set sail!', loads: 'Cargo tickets', item: 'ticket' });
}
