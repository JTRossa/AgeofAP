// Elmina puzzles: The Strip Loom (new: Lights Out. Tap a square to flip it and its neighbors; turn the whole strip
// gold. tools/gen_elmina.py uses grids where exactly one set of taps works) and Akan Goldweights (the balance engine).
import { sfx } from './audio.js';
import { churnOcean } from './puzzles3.js';

const $ = id => document.getElementById(id);
let H = null;
export function initPuzzles21(helpers) { H = helpers; }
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

/* ===================== THE STRIP LOOM (Lights Out) ===================== */
const LOOM0 = [{"r":3,"c":3,"start":[0,0,0,1,0,1,1,0,0],"sol":[1,2,3],"best":3},{"r":4,"c":3,"start":[1,0,1,0,1,1,1,1,1,0,1,1],"sol":[0,4,5,7,8],"best":5},{"r":6,"c":4,"start":[0,0,1,0,0,1,1,0,0,0,1,0,1,1,0,0,0,1,0,0,0,1,0,1],"sol":[6,11,14,15,16,19,20],"best":7}];
const LOOM_TEXT0 = [
  { title: 'A small strip', tip: 'Turn every square of the cloth gold. Tapping a square flips it AND the squares above, below, left and right of it, between gold and green. Fewest taps wins.', fact: 'Weavers on the Gold Coast wove cloth in long narrow strips on a horizontal loom, then sewed the strips side by side. Asante kente cloth grew from this tradition.' },
  { title: 'A longer strip', tip: 'Tapping the same square twice undoes it, so each square needs tapping once or not at all. The order does not matter.', fact: 'Cloth was one of the main goods Europeans sold here, much of it from India. African weavers kept making their own cloth too, and it carried status and meaning.' },
  { title: 'The chief\'s cloth', tip: 'Work row by row: fix the top row by tapping squares in the row below it. Then the next row, and so on.', fact: 'Each kente pattern has a name, often a proverb or a historical event. Some patterns were reserved for the Asantehene, the Asante king.' },
];
let LC = {};
function loomStage(lv, idx) {
  const LOOM = LC.levels || LOOM0, LOOM_TEXT = LC.text || LOOM_TEXT0;
  return new Promise(resolve => {
    const T = LOOM_TEXT[idx], R = lv.r, C = lv.c, N = R * C;
    let st = lv.start.slice(), pressed = new Array(N).fill(0), taps = 0, hints = 0, done = false, hl = -1;
    H.openModal(`<div class="game-head"><h2>${LC.name || 'The Strip Loom'} · ${T.title} (${idx + 1}/${LOOM.length})</h2><div class="game-stats" id="gStats"></div><button class="gbtn exit-btn" id="loExit">✕ Leave</button></div>
      <div class="mn-wrap"><div><div class="lo-grid${LC.skin ? ' skin-' + LC.skin : ''}" id="loGrid" style="--c:${C}"></div></div>
      <div class="mn-side"><ul class="cv-legend">${LC.legend || '<li><span class="cv-k" style="background:#e0a820"></span> Gold thread</li><li><span class="cv-k" style="background:#2f7a4a"></span> Green thread</li>'}</ul>
      <div class="kx-actions"><button class="gbtn" id="loHint">💡 Hint</button><button class="gbtn" id="loReset">↺ Restart</button></div></div></div>${tipBox('gTipText')}`);
    $('modal-card').classList.add('wide');
    const tip = t => $('gTipText').innerHTML = '<b>Astro:</b> ' + H.rich(t);
    tip(T.tip);
    const sol = new Set(lv.sol);
    function draw() {
      $('loGrid').innerHTML = st.map((v, k) => `<button class="lo-c ${v ? 'g' : 'y'}${k === hl ? ' hint' : ''}" data-k="${k}"></button>`).join('');
      $('gStats').innerHTML = `Taps ${taps} · Fewest ${lv.best} · Hints ${hints}`;
      document.querySelectorAll('.lo-c').forEach(b => b.onclick = () => tap(+b.dataset.k));
    }
    function tap(k) {
      if (done) return; hl = -1;
      const r = Math.floor(k / C), c = k % C;
      for (const [a, b] of [[r, c], [r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]]) if (a >= 0 && b >= 0 && a < R && b < C) st[a * C + b] ^= 1;
      pressed[k] ^= 1; taps++; sfx.click(); draw();
      if (st.every(v => !v)) {
        done = true; sfx.right(); $('loGrid').classList.add('win'); tip(LC.win ? LC.win(taps) : `The cloth shines gold, in ${taps} taps!`);
        const extra = taps - lv.best + hints * 2;
        setTimeout(() => resolve({ stars: extra <= 0 ? 3 : extra <= 4 ? 2 : 1, taps, hints }), 1500);
      }
    }
    $('loHint').onclick = () => {
      if (done) return;
      const need = [...Array(N).keys()].filter(k => (sol.has(k) ? 1 : 0) !== pressed[k]);
      if (!need.length) return;
      hints++; hl = need[0]; sfx.talk(); tip(`Hint: tap the flashing square. ${need.length} more taps will finish ${LC.finish || 'the cloth'}.`); draw();
    };
    $('loReset').onclick = () => { if (done) return; st = lv.start.slice(); pressed.fill(0); hl = -1; sfx.click(); tip(T.tip); draw(); };
    $('loExit').onclick = () => { sfx.click(); resolve({ exit: true }); };
    draw();
  });
}
export async function stripLoom(progress = null, cfg = {}) {
  LC = cfg; const LOOM = cfg.levels || LOOM0, LOOM_TEXT = cfg.text || LOOM_TEXT0;
  const results = progress && progress.results ? progress.results.slice() : [];
  for (let s = results.length; s < LOOM.length; s++) {
    const r = await loomStage(LOOM[s], s);
    if (r.exit) { H.closeModal(); return { exited: true, progress: { results } }; }
    results.push(r);
    await stageCard({ title: s < LOOM.length - 1 ? (LC.done || 'The strip is woven!') : (LC.last || 'The cloth is finished!'), stars: r.stars, lines: [`Taps: ${r.taps} (fewest possible: ${LOOM[s].best}) · Hints: ${r.hints}`], astro: LOOM_TEXT[s].fact, btn: s < LOOM.length - 1 ? (LC.next || 'Next strip ▸') : 'Continue' });
  }
  H.closeModal();
  return { stars: avgStars(results) };
}

/* ===================== AKAN GOLDWEIGHTS (balance engine) ===================== */
const GOLD = [{"slots": 4, "L": [2, 2], "R": [4, 6], "fixL": [], "fixR": [], "nsol": 1, "total": 72, "solL": [[3, 2], [4, 2]], "solR": [[1, 6], [2, 4]]}, {"slots": 5, "L": [7, 7, 7], "R": [3, 8], "fixL": [], "fixR": [], "nsol": 1, "total": 200, "solL": [[1, 7], [2, 7], [4, 7]], "solR": [[3, 3], [5, 8]]}, {"slots": 5, "L": [2, 6, 8], "R": [6, 6, 9], "fixL": [[2, 5]], "fixR": [[2, 9]], "nsol": 1, "total": 288, "solL": [[3, 2], [4, 8], [5, 6]], "solR": [[1, 6], [3, 6], [4, 9]]}, {"slots": 6, "L": [3, 9, 9, 9], "R": [1, 6, 6], "fixL": [], "fixR": [], "nsol": 1, "total": 3600, "solL": [[1, 9], [2, 9], [3, 9], [5, 3]], "solR": [[3, 1], [5, 6], [6, 6]]}];
const GOLD_TEXT = [
  { title: 'A pinch of gold dust', tip: 'Packets of gold dust hang on the left, brass goldweights on the right. Turning force = weight × distance from the center. Hang everything so the scale is level.', fact: 'Gold dust was the money of the Akan world. Every trader carried a small scale, a spoon, and a set of brass weights.', showNums: true },
  { title: 'Three packets', tip: 'A light weight far out balances a heavy packet close in.', fact: 'Akan goldweights were cast in brass in the shapes of animals, people, tools and symbols. Many stood for proverbs, so a weighing could also send a message.', showNums: true },
  { title: 'The sealed weights', tip: 'Some packets and weights are sealed and cannot move. Now only the tilt tells you which side is heavier.', fact: 'Gold from the Akan forests had crossed the Sahara to Mali and the Mediterranean for centuries. The Portuguese built Elmina in 1482 to buy it from the sea side instead.', showNums: false },
  { title: 'The great weighing', tip: 'Seven items. Think before you hang: every move counts.', fact: 'By 1700, the Gold Coast exported both gold and captives. African rulers and merchants controlled the trade on the coast; Europeans could not go inland without their permission.', showNums: false },
];
export function akanGoldweights(progress = null) {
  return churnOcean(progress, {
    levels: GOLD, text: GOLD_TEXT, namesL: ['gold dust', 'gold dust', 'gold dust', 'gold dust', 'gold dust', 'gold dust', 'gold dust'], namesR: ['brass crocodile', 'brass bird', 'brass fish', 'brass stool', 'brass knot', 'brass drum'],
    name: 'Akan Goldweights', nextTitle: 'The scale is level!', doneTitle: 'A fair weighing!', nextBtn: 'Next weighing ▸', cls: 'steel',
    scene: '<div class="ch-head">⚖️</div></div><div class="ch-mount">✋<span>The hand</span></div>',
    trayL: 'Gold dust packets', trayR: 'Brass goldweights',
    tot: (l, r) => `Gold turns <b>${l}</b> · Weights turn <b>${r}</b>`, level: 'The scale is level...', moreL: 'The gold is heavier ◂', moreR: '▸ The weights are heavier',
    onlyL: 'Gold dust packets hang on the left side only.', onlyR: 'Goldweights hang on the right side only.', fixedMsg: n => `That ${n} is sealed with wax. It cannot move.`, occupied: 'Something is already hanging there. Tap it to take it down first.',
    uneven: 'Everything is hanging, but the scale is tilted. Swap some places.', win: 'Perfectly level! The trade is fair.', unit: 'weight', sideL: 'gold', sideR: 'weights',
  });
}
