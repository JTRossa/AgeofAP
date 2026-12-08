// Isfahan puzzles: The Ledger of New Julfa (new: Kakuro; tools/gen_isfahan.py checks that every grid has
// exactly one solution) and The Shah's Silk Caravan (the Samarkand caravan-packing engine).
import { sfx } from './audio.js';
import { packCaravan } from './puzzles7.js';

const $ = id => document.getElementById(id);
let H = null;
export function initPuzzles13(helpers) { H = helpers; }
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

/* ===================== THE LEDGER OF NEW JULFA (Kakuro) ===================== */
const KAK = [{"n": 5, "grid": ["#####", "##...", "#....", "#....", "#..##"], "sol": [[0, 0, 0, 0, 0], [0, 0, 1, 6, 2], [0, 8, 6, 9, 7], [0, 1, 2, 8, 3], [0, 2, 3, 0, 0]], "runs": [["a", [[1, 2], [1, 3], [1, 4]], 9], ["a", [[2, 1], [2, 2], [2, 3], [2, 4]], 30], ["a", [[3, 1], [3, 2], [3, 3], [3, 4]], 14], ["a", [[4, 1], [4, 2]], 5], ["d", [[2, 1], [3, 1], [4, 1]], 11], ["d", [[1, 2], [2, 2], [3, 2], [4, 2]], 12], ["d", [[1, 3], [2, 3], [3, 3]], 23], ["d", [[1, 4], [2, 4], [3, 4]], 12]]}, {"n": 6, "grid": ["######", "#..#..", "#.....", "###...", "#..#..", "#..#.."], "sol": [[0, 0, 0, 0, 0, 0], [0, 1, 9, 0, 1, 2], [0, 2, 3, 7, 5, 1], [0, 0, 0, 9, 8, 5], [0, 3, 9, 0, 3, 4], [0, 1, 6, 0, 6, 3]], "runs": [["a", [[1, 1], [1, 2]], 10], ["a", [[1, 4], [1, 5]], 3], ["a", [[2, 1], [2, 2], [2, 3], [2, 4], [2, 5]], 18], ["a", [[3, 3], [3, 4], [3, 5]], 22], ["a", [[4, 1], [4, 2]], 12], ["a", [[4, 4], [4, 5]], 7], ["a", [[5, 1], [5, 2]], 7], ["a", [[5, 4], [5, 5]], 9], ["d", [[1, 1], [2, 1]], 3], ["d", [[4, 1], [5, 1]], 4], ["d", [[1, 2], [2, 2]], 12], ["d", [[4, 2], [5, 2]], 15], ["d", [[2, 3], [3, 3]], 16], ["d", [[1, 4], [2, 4], [3, 4], [4, 4], [5, 4]], 23], ["d", [[1, 5], [2, 5], [3, 5], [4, 5], [5, 5]], 15]]}, {"n": 7, "grid": ["#######", "#..#...", "#......", "##..#..", "###....", "#......", "#...#.."], "sol": [[0, 0, 0, 0, 0, 0, 0], [0, 8, 5, 0, 9, 8, 4], [0, 1, 2, 5, 4, 6, 3], [0, 0, 1, 4, 0, 9, 2], [0, 0, 0, 9, 8, 7, 6], [0, 9, 2, 8, 7, 5, 1], [0, 8, 1, 7, 0, 2, 5]], "runs": [["a", [[1, 1], [1, 2]], 13], ["a", [[1, 4], [1, 5], [1, 6]], 21], ["a", [[2, 1], [2, 2], [2, 3], [2, 4], [2, 5], [2, 6]], 21], ["a", [[3, 2], [3, 3]], 5], ["a", [[3, 5], [3, 6]], 11], ["a", [[4, 3], [4, 4], [4, 5], [4, 6]], 30], ["a", [[5, 1], [5, 2], [5, 3], [5, 4], [5, 5], [5, 6]], 32], ["a", [[6, 1], [6, 2], [6, 3]], 16], ["a", [[6, 5], [6, 6]], 7], ["d", [[1, 1], [2, 1]], 9], ["d", [[5, 1], [6, 1]], 17], ["d", [[1, 2], [2, 2], [3, 2]], 8], ["d", [[5, 2], [6, 2]], 3], ["d", [[2, 3], [3, 3], [4, 3], [5, 3], [6, 3]], 33], ["d", [[1, 4], [2, 4]], 13], ["d", [[4, 4], [5, 4]], 15], ["d", [[1, 5], [2, 5], [3, 5], [4, 5], [5, 5], [6, 5]], 37], ["d", [[1, 6], [2, 6], [3, 6], [4, 6], [5, 6], [6, 6]], 21]]}];
const KAK_TEXT = [
  { title: 'A small account', tip: 'Fill each white square with a digit from 1 to 9. The number in a dark square is the total of the run to its right (top-right number) or below it (bottom-left number). No digit may repeat inside a run. Tap a square, then a digit.', fact: 'In 1604 Shah Abbas moved thousands of Armenians from the town of Julfa to a new suburb of Isfahan, New Julfa. It was a forced deportation: many died on the way. Yet their merchants became the Shah\'s silk traders.' },
  { title: 'The silk accounts', tip: 'Some totals have only one possible set of digits: a run of 2 that totals 3 must be 1 and 2; a run of 2 totaling 17 must be 8 and 9. Start there.', fact: 'Armenian merchants of New Julfa built a trade network from Amsterdam and Venice to India, Manila and Tibet. They kept careful accounts and wrote letters in their own dialect, which helped keep business secret.' },
  { title: 'The great ledger', tip: 'Seven by seven. Where an across run and a down run cross, the digit must fit both. If you get stuck, use a hint.', fact: 'Shah Abbas made raw silk a royal monopoly: only the Shah\'s agents could sell it for export. The profits paid for his army and his new capital.' },
];
function kakStage(lv, idx, C) {
  return new Promise(resolve => {
    const T = C.text[idx], N = lv.n, g = lv.grid;
    const clue = {}; lv.runs.forEach(([d, cells, sum]) => { const [r, c] = cells[0]; const k = d === 'a' ? `${r},${c - 1}` : `${r - 1},${c}`; clue[k] = clue[k] || {}; clue[k][d] = sum; });
    const val = {}; let sel = null, checks = 0, hints = 0, done = false;
    H.openModal(`<div class="game-head"><h2>${C.name} · ${T.title} (${idx + 1}/${C.levels.length})</h2><div class="game-stats" id="gStats"></div><button class="gbtn exit-btn" id="kkExit">✕ Leave</button></div>
      <div class="kk-wrap"><div class="kk-grid" id="kkGrid" style="--n:${N}"></div>
      <div class="kk-side"><div class="kk-pad" id="kkPad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(v => `<button class="gbtn" data-v="${v}">${v}</button>`).join('')}<button class="gbtn" data-v="0">⌫</button></div>
      <div class="kx-actions"><button class="gbtn" id="kkHint">💡 Hint</button><button class="gbtn" id="kkReset">↺ Clear</button></div></div></div>${tipBox('gTipText')}`);
    $('modal-card').classList.add('wide');
    const tip = t => $('gTipText').innerHTML = '<b>Astro:</b> ' + H.rich(t);
    tip(T.tip);
    function bad() {
      const b = new Set();
      lv.runs.forEach(([d, cells, sum]) => {
        const vs = cells.map(([r, c]) => val[r + ',' + c]).filter(Boolean);
        const seen = {}; cells.forEach(([r, c]) => { const v = val[r + ',' + c]; if (v) { if (seen[v]) { b.add(r + ',' + c); b.add(seen[v]); } else seen[v] = r + ',' + c; } });
        const tot = vs.reduce((a, x) => a + x, 0);
        if (tot > sum || (vs.length === cells.length && tot !== sum)) cells.forEach(([r, c]) => b.add(r + ',' + c));
      });
      return b;
    }
    function draw() {
      const B = bad(); let h = '';
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const k = r + ',' + c;
        if (g[r][c] === '#') { const cl = clue[k]; h += `<div class="kk-c b">${cl ? `<svg viewBox="0 0 10 10"><line x1="0" y1="0" x2="10" y2="10"/></svg>${cl.a ? `<span class="ka">${cl.a}</span>` : ''}${cl.d ? `<span class="kd">${cl.d}</span>` : ''}` : ''}</div>`; }
        else h += `<button class="kk-c w${sel === k ? ' sel' : ''}${B.has(k) ? ' bad' : ''}" data-k="${k}">${val[k] || ''}</button>`;
      }
      $('kkGrid').innerHTML = h;
      const filled = Object.keys(val).length, total = g.join('').replace(/#/g, '').length;
      $('gStats').innerHTML = `Filled ${filled}/${total} · Hints ${hints}`;
      document.querySelectorAll('.kk-c.w').forEach(b => b.onclick = () => { if (done) return; sel = b.dataset.k; sfx.click(); draw(); });
    }
    function put(v) {
      if (done || !sel) { if (!sel) tip('Tap a white square first.'); return; }
      if (v) val[sel] = v; else delete val[sel];
      sfx.click(); draw(); check();
    }
    function check() {
      const total = g.join('').replace(/#/g, '').length;
      if (Object.keys(val).length < total) return;
      if (bad().size) { tip('Every square is filled, but some runs are wrong (shown in red).'); return; }
      done = true; sfx.right(); $('kkGrid').classList.add('win'); tip(C.win);
      setTimeout(() => resolve({ stars: hints === 0 ? 3 : hints <= 2 ? 2 : 1, hints }), 1500);
    }
    $('kkPad').querySelectorAll('button').forEach(b => b.onclick = () => put(+b.dataset.v));
    const onKey = e => { if (!$('kkGrid')) { document.removeEventListener('keydown', onKey); return; } if (/^[1-9]$/.test(e.key)) put(+e.key); else if (e.key === 'Backspace' || e.key === '0') put(0); };
    document.addEventListener('keydown', onKey);
    $('kkReset').onclick = () => { if (done) return; for (const k in val) delete val[k]; sfx.click(); draw(); };
    $('kkHint').onclick = () => {
      if (done) return;
      let k = null;
      for (let r = 0; r < N && !k; r++) for (let c = 0; c < N && !k; c++) if (g[r][c] !== '#' && val[r + ',' + c] && val[r + ',' + c] !== lv.sol[r][c]) k = r + ',' + c;
      for (let r = 0; r < N && !k; r++) for (let c = 0; c < N && !k; c++) if (g[r][c] !== '#' && !val[r + ',' + c]) k = r + ',' + c;
      if (!k) return;
      const [r, c] = k.split(',').map(Number); val[k] = lv.sol[r][c]; hints++; sel = k; sfx.talk();
      tip('Hint: I filled in one square for you.'); draw(); check();
    };
    $('kkExit').onclick = () => { sfx.click(); document.removeEventListener('keydown', onKey); resolve({ exit: true }); };
    draw();
  });
}
export async function julfaLedger(progress = null, cfg = {}) {
  const C = { levels: KAK, text: KAK_TEXT, name: 'The Ledger of New Julfa', win: 'The ledger balances! Every account adds up.', done: 'The accounts balance!', last: 'The great ledger is closed!', next: 'Next page ▸', ...cfg };
  const results = progress && progress.results ? progress.results.slice() : [];
  for (let s = results.length; s < C.levels.length; s++) {
    const r = await kakStage(C.levels[s], s, C);
    if (r.exit) { H.closeModal(); return { exited: true, progress: { results } }; }
    results.push(r);
    await stageCard({ title: s < C.levels.length - 1 ? C.done : C.last, stars: r.stars, lines: [`Hints: ${r.hints}`], astro: C.text[s].fact, btn: s < C.levels.length - 1 ? C.next : 'Continue' });
  }
  H.closeModal();
  return { stars: avgStars(results) };
}

/* ===================== THE SHAH'S SILK CARAVAN (knapsack engine) ===================== */
const SILK = [{"cap": 10, "items": [["Kashan velvet", "\ud83d\udfe5", 6, 31], ["Carpets", "\ud83e\uddf6", 5, 14], ["Turquoise", "\ud83d\udca0", 1, 6], ["Painted books", "\ud83d\udcd6", 5, 28], ["Raw silk bales", "\ud83e\uddf5", 6, 25], ["Dates", "\ud83c\udf34", 6, 6]], "best": 42, "sol": [1, 3]}, {"cap": 14, "items": [["Saffron", "\ud83c\udf3c", 2, 13], ["Carpets", "\ud83e\uddf6", 4, 11], ["Steel blades", "\ud83d\udde1\ufe0f", 6, 20], ["Turquoise", "\ud83d\udca0", 3, 20], ["Copper pots", "\ud83c\udf73", 6, 7], ["Raw silk bales", "\ud83e\uddf5", 6, 27], ["Cotton cloth", "\ud83d\udc55", 3, 5], ["Pistachios", "\ud83e\udd5c", 1, 3]], "best": 65, "sol": [0, 3, 5, 6]}, {"cap": 18, "items": [["Rosewater", "\ud83c\udf39", 3, 7], ["Steel blades", "\ud83d\udde1\ufe0f", 2, 5], ["Copper pots", "\ud83c\udf73", 3, 4], ["Raw silk bales", "\ud83e\uddf5", 4, 16], ["Dates", "\ud83c\udf34", 2, 3], ["Kashan velvet", "\ud83d\udfe5", 5, 25], ["Painted books", "\ud83d\udcd6", 6, 35], ["Saffron", "\ud83c\udf3c", 2, 12], ["Carpets", "\ud83e\uddf6", 4, 10], ["Turquoise", "\ud83d\udca0", 2, 10]], "best": 89, "sol": [0, 5, 6, 7, 9]}];
const SILK_TEXT = [
  { title: 'Two camels to Tabriz', tip: 'Your camels can carry a limited number of loads. Tap goods to load or unload them. Find the most valuable load, then depart.', fact: 'Shah Abbas built hundreds of caravanserais along Iran\'s roads, and made them safe from bandits. Trade paid for his empire.' },
  { title: 'Four camels to Aleppo', tip: 'Heavy goods fill your camels fast. Value per load matters, but the best answer is not always the obvious one.', fact: 'Persian silk usually went west through Ottoman territory to Aleppo and Smyrna. The Ottomans and Safavids were enemies, but trade continued, and the Ottomans taxed it.' },
  { title: 'The great caravan to Hormuz', tip: 'Ten goods, eighteen loads. Try combinations. Use the hint if the desert defeats you.', fact: 'In 1622 Shah Abbas, with help from the English East India Company, captured Hormuz from the Portuguese. Silk could now go out by sea and avoid the Ottomans.' },
];
export function silkCaravan(progress = null) {
  return packCaravan(progress, { levels: SILK, text: SILK_TEXT, name: 'The Shah\'s Silk Caravan', done: 'The caravan sets out!', over: 'The camels cannot carry that much. Unload something first.', win: 'The best possible load! The Shah\'s agents will be pleased.', unit: 'tomans' });
}
