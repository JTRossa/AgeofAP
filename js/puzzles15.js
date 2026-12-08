// Beijing puzzles: Yin and Yang (new: Takuzu/Binairo; tools/gen_beijing.py removes givens only while the
// solution stays unique) and Verbiest's Armillary (the Cairo geared-ring engine).
import { sfx } from './audio.js';
import { setAstrolabe } from './puzzles10.js';

const $ = id => document.getElementById(id);
let H = null;
export function initPuzzles15(helpers) { H = helpers; }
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

/* ===================== YIN AND YANG (Takuzu) ===================== */
const YY = [{"n": 6, "givens": [[0, 0, 1], [0, 1, 1], [1, 1, 0], [2, 5, 1], [3, 4, 0], [3, 5, 1], [4, 0, 1], [4, 1, 1], [5, 3, 1]], "sol": [[1, 1, 0, 1, 0, 0], [1, 0, 1, 0, 1, 0], [0, 0, 1, 0, 1, 1], [0, 1, 0, 1, 0, 1], [1, 1, 0, 0, 1, 0], [0, 0, 1, 1, 0, 1]]}, {"n": 8, "givens": [[1, 0, 1], [1, 2, 1], [1, 7, 1], [2, 4, 0], [2, 7, 1], [4, 1, 0], [4, 3, 0], [4, 5, 0], [6, 1, 1], [6, 5, 1], [6, 6, 1], [7, 1, 0], [7, 2, 0], [7, 4, 0], [7, 6, 1]], "sol": [[0, 1, 1, 0, 1, 1, 0, 0], [1, 0, 1, 0, 1, 0, 0, 1], [0, 1, 0, 1, 0, 0, 1, 1], [1, 1, 0, 1, 0, 1, 0, 0], [0, 0, 1, 0, 1, 0, 1, 1], [1, 0, 0, 1, 1, 0, 0, 1], [0, 1, 1, 0, 0, 1, 1, 0], [1, 0, 0, 1, 0, 1, 1, 0]]}, {"n": 10, "givens": [[0, 0, 0], [0, 5, 1], [0, 8, 1], [1, 1, 1], [1, 5, 1], [1, 9, 1], [2, 1, 1], [3, 0, 0], [3, 9, 0], [4, 2, 0], [5, 2, 0], [5, 4, 0], [6, 1, 1], [6, 4, 0], [6, 8, 0], [7, 7, 0], [8, 1, 1], [8, 5, 1], [9, 4, 0]], "sol": [[0, 0, 1, 0, 1, 1, 0, 0, 1, 1], [0, 1, 0, 0, 1, 1, 0, 0, 1, 1], [1, 1, 0, 1, 0, 0, 1, 1, 0, 0], [0, 0, 1, 0, 1, 1, 0, 1, 1, 0], [1, 0, 0, 1, 1, 0, 1, 0, 0, 1], [1, 1, 0, 1, 0, 0, 1, 0, 1, 0], [0, 1, 1, 0, 0, 1, 0, 1, 0, 1], [1, 0, 1, 0, 1, 0, 1, 0, 1, 0], [1, 1, 0, 1, 0, 1, 0, 1, 0, 0], [0, 0, 1, 1, 0, 0, 1, 1, 0, 1]]}];
const YY_TEXT = [
  { title: 'The courtyard', tip: 'Fill every square with yin (dark) or yang (light). Each row and each column must have the same number of each. Never three of the same in a line. No two rows, and no two columns, may be exactly the same. Tap a square to cycle: yang, yin, empty.', fact: 'Yin and yang is an ancient Chinese idea: opposite forces, dark and light, that balance each other. The emperor\'s duty was to keep Heaven and Earth in balance through rituals.' },
  { title: 'The Temple of Heaven', tip: 'Look for two of the same side by side: the squares on either end must be the opposite. And a gap between two of the same must be the opposite too.', fact: 'Every winter solstice the emperor prayed at the Temple of Heaven for a good harvest. This ritual showed that he held the Mandate of Heaven, the right to rule.' },
  { title: 'The Hall of Supreme Harmony', tip: 'Ten by ten. When a row has all its yang, the rest must be yin. Use the hint if you get stuck.', fact: 'The Qing were Manchus, not Han Chinese. To rule China they kept the Confucian exams and Chinese officials, but paired every Chinese official with a Manchu one in top posts.' },
];
function yyStage(lv, idx, C) {
  return new Promise(resolve => {
    const T = C.text[idx], N = lv.n;
    const g = Array.from({ length: N }, () => Array(N).fill(-1)), fixed = new Set();
    lv.givens.forEach(([r, c, v]) => { g[r][c] = v; fixed.add(r + ',' + c); });
    let hints = 0, done = false;
    H.openModal(`<div class="game-head"><h2>${C.name} · ${T.title} (${idx + 1}/${C.levels.length})</h2><div class="game-stats" id="gStats"></div><button class="gbtn exit-btn" id="yyExit">✕ Leave</button></div>
      <div class="yy-wrap ${C.cls}"><div class="yy-grid" id="yyGrid" style="--n:${N}"></div>
      <div class="yy-side"><ul class="cv-legend"><li><span class="cv-k yy-k l">${C.sym0}</span> ${C.name0}</li><li><span class="cv-k yy-k d">${C.sym1}</span> ${C.name1}</li><li><span class="cv-k yy-k f">·</span> Given (cannot change)</li></ul>
      <div class="kx-actions"><button class="gbtn" id="yyHint">💡 Hint</button><button class="gbtn" id="yyReset">↺ Clear</button></div></div></div>${tipBox('gTipText')}`);
    $('modal-card').classList.add('wide');
    const tip = t => $('gTipText').innerHTML = '<b>Astro:</b> ' + H.rich(t);
    tip(T.tip);
    function bad() {
      const b = new Set();
      const lineCheck = (cells) => { const vs = cells.map(([r, c]) => g[r][c]); for (const v of [0, 1]) if (vs.filter(x => x === v).length > N / 2) cells.forEach(([r, c]) => { if (g[r][c] === v) b.add(r + ',' + c); }); for (let i = 0; i + 2 < N; i++) if (vs[i] >= 0 && vs[i] === vs[i + 1] && vs[i] === vs[i + 2]) for (let k = 0; k < 3; k++) b.add(cells[i + k].join(',')); };
      for (let i = 0; i < N; i++) { lineCheck(Array.from({ length: N }, (_, j) => [i, j])); lineCheck(Array.from({ length: N }, (_, j) => [j, i])); }
      return b;
    }
    function draw() {
      const B = bad(); let h = '';
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) { const k = r + ',' + c, v = g[r][c]; h += `<button class="yy-c${v === 1 ? ' d' : v === 0 ? ' l' : ''}${fixed.has(k) ? ' f' : ''}${B.has(k) ? ' bad' : ''}" data-k="${k}">${v === 1 ? C.sym1 : v === 0 ? C.sym0 : ''}</button>`; }
      $('yyGrid').innerHTML = h;
      const filled = g.flat().filter(v => v >= 0).length;
      $('gStats').innerHTML = `Filled ${filled}/${N * N} · Hints ${hints}`;
      document.querySelectorAll('.yy-c').forEach(b => b.onclick = () => { if (done || fixed.has(b.dataset.k)) return; const [r, c] = b.dataset.k.split(',').map(Number); g[r][c] = g[r][c] === -1 ? 0 : g[r][c] === 0 ? 1 : -1; sfx.click(); draw(); check(); });
    }
    function check() {
      if (g.flat().some(v => v < 0)) return;
      if (g.every((row, r) => row.every((v, c) => v === lv.sol[r][c]))) { done = true; sfx.right(); $('yyGrid').classList.add('win'); tip(C.win); setTimeout(() => resolve({ stars: hints === 0 ? 3 : hints <= 2 ? 2 : 1, hints }), 1500); }
      else tip(bad().size ? 'The grid is full, but some lines break the rules (shown in red).' : 'The grid is full, but two rows or two columns are identical. Every row and column must be different.');
    }
    $('yyReset').onclick = () => { if (done) return; for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (!fixed.has(r + ',' + c)) g[r][c] = -1; sfx.click(); draw(); };
    $('yyHint').onclick = () => {
      if (done) return;
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (g[r][c] >= 0 && g[r][c] !== lv.sol[r][c]) { g[r][c] = lv.sol[r][c]; hints++; sfx.talk(); tip('Hint: I fixed a square that was wrong.'); draw(); check(); return; }
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (g[r][c] < 0) { g[r][c] = lv.sol[r][c]; hints++; sfx.talk(); tip('Hint: I filled in one square.'); draw(); check(); return; }
    };
    $('yyExit').onclick = () => { sfx.click(); resolve({ exit: true }); };
    draw();
  });
}
export async function yinYang(progress = null, cfg = {}) {
  const C = { levels: YY, text: YY_TEXT, name: 'Yin and Yang', sym0: '○', sym1: '☯', name0: 'Yang (light)', name1: 'Yin (dark)', win: 'Perfect harmony! Heaven and Earth are in balance.', done: 'In balance!', last: 'Supreme Harmony!', next: 'Next hall ▸', cls: '', ...cfg };
  const results = progress && progress.results ? progress.results.slice() : [];
  for (let s = results.length; s < C.levels.length; s++) {
    const r = await yyStage(C.levels[s], s, C);
    if (r.exit) { H.closeModal(); return { exited: true, progress: { results } }; }
    results.push(r);
    await stageCard({ title: s < C.levels.length - 1 ? C.done : C.last, stars: r.stars, lines: [`Hints: ${r.hints}`], astro: C.text[s].fact, btn: s < C.levels.length - 1 ? C.next : 'Continue' });
  }
  H.closeModal();
  return { stars: avgStars(results) };
}

/* ===================== VERBIEST'S ARMILLARY (geared-ring engine) ===================== */
const ARM = [{"n": 8, "start": [7, 6, 3], "gear": [[1, 0, 1], [1, 1, 0], [0, 1, 1]], "best": 6}, {"n": 8, "start": [5, 3, 3, 5], "gear": [[1, 1, 0, 1], [0, 1, 1, 0], [1, 0, 1, 0], [0, 0, 1, 1]], "best": 7}, {"n": 12, "start": [11, 5, 3, 5], "gear": [[1, 0, -1, 0], [1, 1, 0, 0], [0, 1, 1, 1], [0, 0, -1, 1]], "best": 12}];
const ARM_TEXT = [
  { title: 'The shadow contest', stars: ['Sun', 'Moon', 'Mars'], tip: 'Turn the rings until every pointer sits under the gold sighting line. The rings are geared: turning one may turn others. Read the gear list.', fact: 'In 1668 the young Kangxi Emperor held a contest: whose astronomy could predict the length of a shadow at noon? The Jesuit Ferdinand Verbiest won, and the emperor put him in charge of the calendar.' },
  { title: 'The new bronze instruments', stars: ['Sun', 'Moon', 'Jupiter', 'Saturn'], tip: 'Four rings now. Some gears turn their neighbors the opposite way.', fact: 'Verbiest built six great bronze instruments for the Beijing Observatory in 1673. They still stand there today, decorated with Chinese dragons.' },
  { title: 'Predicting the eclipse', stars: ['Sun', 'Moon', 'Venus', 'Mercury'], tip: 'Twelve positions. Plan your turns, or ask for a hint.', fact: 'The calendar was sacred: an eclipse that came without warning could suggest the emperor had lost the Mandate of Heaven. The Kangxi Emperor himself studied European math and astronomy with the Jesuits.' },
];
export function verbiestArmillary(progress = null) {
  return setAstrolabe(progress, { levels: ARM, text: ARM_TEXT, name: 'Verbiest\'s Armillary', next: 'The heavens align!', done: 'Astronomer to the Emperor!', btn: 'Next instrument ▸', win: 'Every pointer is on the line. The calendar is safe!' });
}
