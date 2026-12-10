// Caracas puzzles: The Cattle Drive (new: Numbrix. Fill the grid with 1 to N×N so each number sits next to the one
// before: one route through every pasture. tools/gen_caracas.py reveals clues until the route is unique) and
// The Hacienda Rows (the Takuzu engine, with cacao and coffee).
import { sfx } from './audio.js';
import { yinYang } from './puzzles15.js';

const $ = id => document.getElementById(id);
let H = null;
export function initPuzzles26(helpers) { H = helpers; }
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

/* ===================== THE CATTLE DRIVE (Numbrix) ===================== */
const DRIVE0 = [{"n":5,"givens":[[2,4,1],[0,2,5],[0,0,9],[4,0,13],[2,2,17],[4,4,21],[1,3,25]],"sol":[[9,8,5,4,3],[10,7,6,25,2],[11,16,17,24,1],[12,15,18,23,22],[13,14,19,20,21]]},{"n":6,"givens":[[1,5,1],[1,2,6],[2,4,11],[4,5,16],[3,3,21],[5,0,26],[2,0,31],[1,0,36]],"sol":[[35,34,5,4,3,2],[36,33,6,9,10,1],[31,32,7,8,11,12],[30,29,22,21,14,13],[27,28,23,20,15,16],[26,25,24,19,18,17]]},{"n":7,"givens":[[3,5,1],[2,5,8],[0,5,14],[0,4,15],[3,2,22],[6,6,29],[5,0,36],[3,1,43],[1,1,49]],"sol":[[47,48,17,16,15,14,13],[46,49,18,19,10,11,12],[45,44,21,20,9,8,7],[42,43,22,23,2,1,6],[41,40,39,24,3,4,5],[36,37,38,25,26,27,28],[35,34,33,32,31,30,29]]}];
const DRIVE_TEXT0 = [
  { title: 'A small ranch', tip: 'Drive the herd through every pasture once, in order: 1, 2, 3 and so on, each step up, down, left or right. Tap a number to pick it, then tap an empty square next to it to write the next number. Tap your own number twice to erase it.', fact: 'The llanos, the great grass plains of Venezuela, were cattle country. Llaneros, tough horsemen of mixed African, Indigenous and Spanish descent, drove the herds.' },
  { title: 'The river crossing', tip: 'Count the steps between two clues: if 10 and 14 are given, the route must get from one to the other in exactly 4 steps. Corners and edges have few ways in and out.', fact: 'The llaneros at first fought FOR Spain, led by José Tomás Boves, because they hated the rich Creole landowners of Caracas. Independence was also a civil war.' },
  { title: 'The great drive', tip: 'Seven by seven. A square with only two free neighbors must be in the middle of the route, with those two neighbors on either side.', fact: 'Bolívar later won the llaneros over, with promises of land and with their leader José Antonio Páez. Their cavalry helped win the wars of independence.' },
];
let DC = {};
function driveStage(lv, idx) {
  const DRIVE = DC.levels || DRIVE0, DRIVE_TEXT = DC.text || DRIVE_TEXT0;
  return new Promise(resolve => {
    const T = DRIVE_TEXT[idx], N = lv.n, total = N * N, key = (r, c) => r * N + c;
    const given = new Map(lv.givens.map(([r, c, v]) => [key(r, c), v]));
    const val = new Map(given); let sel = null, hints = 0, done = false;
    H.openModal(`<div class="game-head"><h2>${DC.name || 'The Cattle Drive'} · ${T.title} (${idx + 1}/${DRIVE.length})</h2><div class="game-stats" id="gStats"></div><button class="gbtn exit-btn" id="nbExit">✕ Leave</button></div>
      <div class="mn-wrap"><div><div class="nb-grid${DC.skin ? ' skin-' + DC.skin : ''}" id="nbGrid" style="--n:${N}"></div></div>
      <div class="mn-side"><ul class="cv-legend"><li><span class="cv-k nb-k g">7</span> Given clue</li><li><span class="cv-k nb-k">8</span> Your step</li><li><span class="cv-k nb-k s">9</span> Selected</li></ul>
      <div class="kx-actions"><button class="gbtn" id="nbHint">💡 Hint</button><button class="gbtn" id="nbClear">↺ Clear</button></div></div></div>${tipBox('gTipText')}`);
    $('modal-card').classList.add('wide');
    const tip = t => $('gTipText').innerHTML = '<b>Astro:</b> ' + H.rich(t);
    tip(T.tip);
    const adj = (a, b) => Math.abs(Math.floor(a / N) - Math.floor(b / N)) + Math.abs(a % N - b % N) === 1;
    const where = v => { for (const [k, x] of val) if (x === v) return k; return -1; };
    function advance() { while (sel !== null) { const nx = where(val.get(sel) + 1); if (nx >= 0 && given.has(nx) && adj(nx, sel)) sel = nx; else break; } }
    function draw() {
      let h = '';
      for (let k = 0; k < total; k++) {
        const v = val.get(k), bad = v !== undefined && !given.has(k) && v !== lv.sol[Math.floor(k / N)][k % N] && false;
        h += `<button class="nb-c${given.has(k) ? ' g' : ''}${sel === k ? ' s' : ''}${bad ? ' bad' : ''}" data-k="${k}">${v || ''}</button>`;
      }
      $('nbGrid').innerHTML = h;
      $('gStats').innerHTML = `${DC.unit || 'Pastures'} ${val.size}/${total} · Hints ${hints}`;
      document.querySelectorAll('.nb-c').forEach(b => b.onclick = () => tap(+b.dataset.k));
      if (!done && val.size === total) {
        let ok = true; for (let v = 1; v < total; v++) if (!adj(where(v), where(v + 1))) { ok = false; break; }
        if (ok) { done = true; sfx.right(); $('nbGrid').classList.add('win'); tip(DC.win || 'The herd has walked every pasture, one after another!'); setTimeout(() => resolve({ stars: hints === 0 ? 3 : hints <= 2 ? 2 : 1, hints }), 1500); }
        else tip('Every square has a number, but somewhere two numbers in a row are not next to each other.');
      }
    }
    function tap(k) {
      if (done) return; sfx.click();
      if (val.has(k)) {
        if (sel === k && !given.has(k)) { val.delete(k); sel = null; }
        else { sel = k; advance(); }
        draw(); return;
      }
      if (sel === null) { tip('Tap a number first, then a square next to it.'); return; }
      if (!adj(sel, k)) { tip(DC.adjMsg || 'The next pasture must be right next to the selected number.'); return; }
      const nv = val.get(sel) + 1;
      if (nv > total) return;
      const old = where(nv);
      if (old >= 0 && given.has(old)) { tip(`${nv} is already given somewhere else. Pick a different number to continue from.`); return; }
      if (old >= 0) val.delete(old);
      val.set(k, nv); sel = k; advance(); draw();
    }
    $('nbHint').onclick = () => {
      if (done) return;
      for (let k = 0; k < total; k++) { const want = lv.sol[Math.floor(k / N)][k % N]; if (val.has(k) && val.get(k) !== want) { val.delete(k); hints++; sfx.talk(); tip('Hint: I removed a number that was in the wrong place.'); draw(); return; } }
      for (let k = 0; k < total; k++) { const want = lv.sol[Math.floor(k / N)][k % N]; if (!val.has(k)) { const old = where(want); if (old >= 0) val.delete(old); val.set(k, want); hints++; sfx.talk(); tip(`Hint: I placed ${want} for you.`); draw(); return; } }
    };
    $('nbClear').onclick = () => { if (done) return; for (const k of [...val.keys()]) if (!given.has(k)) val.delete(k); sel = null; sfx.click(); tip(T.tip); draw(); };
    $('nbExit').onclick = () => { sfx.click(); resolve({ exit: true }); };
    draw();
  });
}
export async function cattleDrive(progress = null, cfg = {}) {
  DC = cfg; const DRIVE = cfg.levels || DRIVE0, DRIVE_TEXT = cfg.text || DRIVE_TEXT0;
  const results = progress && progress.results ? progress.results.slice() : [];
  for (let s = results.length; s < DRIVE.length; s++) {
    const r = await driveStage(DRIVE[s], s);
    if (r.exit) { H.closeModal(); return { exited: true, progress: { results } }; }
    results.push(r);
    await stageCard({ title: s < DRIVE.length - 1 ? (DC.done || 'The herd is through!') : (DC.last || 'The great drive is done!'), stars: r.stars, lines: [`Hints: ${r.hints}`], astro: DRIVE_TEXT[s].fact, btn: s < DRIVE.length - 1 ? (DC.next || 'Next drive ▸') : 'Continue' });
  }
  H.closeModal();
  return { stars: avgStars(results) };
}

/* ===================== THE HACIENDA ROWS (Takuzu engine) ===================== */
const ROWS = [{"n":6,"givens":[[0,3,0],[0,5,0],[1,5,0],[4,2,1],[4,5,0],[5,1,1],[5,2,1]],"sol":[[1,1,0,0,1,0],[1,0,0,1,1,0],[0,0,1,1,0,1],[0,1,0,0,1,1],[1,0,1,1,0,0],[0,1,1,0,0,1]]},{"n":8,"givens":[[0,0,1],[0,6,1],[1,4,0],[2,1,1],[2,2,1],[2,4,0],[3,5,1],[5,1,1],[5,7,1],[6,0,1],[6,4,1],[6,5,1],[7,1,0],[7,5,1]],"sol":[[1,1,0,0,1,0,1,0],[1,0,0,1,0,0,1,1],[0,1,1,0,0,1,0,1],[1,1,0,0,1,1,0,0],[0,0,1,1,0,0,1,1],[0,1,0,1,1,0,0,1],[1,0,1,0,1,1,0,0],[0,0,1,1,0,1,1,0]]},{"n":8,"givens":[[0,7,1],[1,2,0],[1,7,1],[2,6,0],[3,0,1],[3,2,0],[3,4,0],[4,4,1],[4,5,0],[5,0,0],[5,2,0],[6,4,1],[6,5,1],[7,1,0],[7,2,0],[7,4,0]],"sol":[[0,1,1,0,1,0,0,1],[0,1,0,0,1,0,1,1],[1,0,1,1,0,1,0,0],[1,1,0,1,0,1,0,0],[0,0,1,0,1,0,1,1],[0,1,0,1,0,1,1,0],[1,0,1,0,1,1,0,0],[1,0,0,1,0,0,1,1]]}];
const ROW_TEXT = [
  { title: 'A small grove', tip: 'Plant cacao 🍫 and coffee ☕. Each row and column has as many of each, never three of the same in a line, and no two rows or columns are the same. Tap a square to cycle cacao, coffee, empty.', fact: 'In the 1700s Venezuela was the world\'s biggest producer of cacao, the bean that makes chocolate. Most of it went to Mexico and Spain.' },
  { title: 'The valley hacienda', tip: 'Two of the same side by side? The squares on either end must be the other crop.', fact: 'The cacao haciendas were owned by Creole families, the "Mantuanos", and worked by enslaved Africans. The rich planters who led independence also wanted to keep slavery.' },
  { title: 'The great estate', tip: 'Eight by eight. Count: when a row has its four of one crop, the rest must be the other.', fact: 'Bolívar freed the people he had enslaved in 1821 and asked his congresses to abolish slavery. They refused: Venezuela only ended slavery in 1854.' },
];
export function haciendaRows(progress = null) {
  return yinYang(progress, { levels: ROWS, text: ROW_TEXT, name: 'The Hacienda Rows', sym0: '🍫', sym1: '☕', name0: 'Cacao', name1: 'Coffee', win: 'The hacienda is planted, perfectly balanced.', done: 'The grove is planted!', last: 'The estate is planted!', next: 'Next field ▸', cls: 'hacienda' });
}
