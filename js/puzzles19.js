// Potosí puzzles: Ore Carts (new: Sokoban. Push every cart onto a mill platform; carts can only be pushed.
// tools/gen_potosi.py finds the fewest steps by BFS, and the hint runs the same search) and The Royal Fifth (Kakuro engine).
import { sfx } from './audio.js';
import { julfaLedger } from './puzzles13.js';

const $ = id => document.getElementById(id);
let H = null;
export function initPuzzles19(helpers) { H = helpers; }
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

/* ===================== ORE CARTS (Sokoban) ===================== */
const CARTS = [{"title": "The first gallery", "map": ["#######", "#  .  #", "# $$$ #", "#.#@#.#", "#     #", "#######"], "best": 11, "sol": "ULULDRRRURD"}, {"title": "The deep shaft", "map": ["########", "#  .   #", "# $##$ #", "#  @   #", "## ## ##", "#  $ . #", "#   .  #", "########"], "best": 29, "sol": "LLUURDDDDLDRRLURRLLUURRRURULL"}, {"title": "The silver vein", "map": ["#########", "#   #   #", "# $ . $ #", "## # # ##", "#  .@.  #", "# $###  #", "#       #", "#########"], "best": 38, "sol": "UURURDDULLLULLDRRLDDLDDRULURDDRRRRURUL"}];
const CART_TEXT = [
  { tip: 'Push every cart of ore 🪨 onto a mill platform ⬜. You can push a cart, but never pull it, and only one at a time. Use the arrow buttons, your arrow keys, or tap the square next to you. Fewest steps wins.', fact: 'The Cerro Rico, the "Rich Hill" of Potosí, was found in 1545. Within thirty years Potosí was one of the largest cities in the world, at 4,000 meters up in the Andes.' },
  { tip: 'Think before you push. A cart pushed into a corner can never come out. If that happens, undo.', fact: 'Workers climbed out of the shafts carrying sacks of ore on their backs, up notched logs and rope ladders, hundreds of meters, by candlelight.' },
  { tip: 'Three carts, three platforms, tight galleries. Plan the order: which cart goes where first?', fact: 'From the 1570s, silver was separated from the ore with mercury, from the Huancavelica mine. Mercury poisoning killed and crippled many workers.' },
];
const DIRS = { U: [-1, 0], D: [1, 0], L: [0, -1], R: [0, 1] };
function parse(lv) {
  const W = Math.max(...lv.map.map(r => r.length)), rows = lv.map.map(r => r.padEnd(W)), walls = new Set(), goals = new Set(), boxes = new Set(); let p;
  rows.forEach((row, r) => [...row].forEach((ch, c) => { const k = r * W + c; if (ch === '#') walls.add(k); if ('.*+'.includes(ch)) goals.add(k); if ('$*'.includes(ch)) boxes.add(k); if ('@+'.includes(ch)) p = k; }));
  return { W, Hh: rows.length, rows, walls, goals, boxes, p };
}
function bfsHint(P, p0, boxes0) {
  const key = (p, b) => p + '|' + [...b].sort((x, y) => x - y).join(','), start = key(p0, boxes0);
  const prev = new Map([[start, null]]), q = [[p0, boxes0]];
  let head = 0;
  while (head < q.length && prev.size < 400000) {
    const [p, b] = q[head++];
    if ([...b].every(k => P.goals.has(k))) { let k = key(p, b), path = []; while (prev.get(k)) { const [pk, d] = prev.get(k); path.push(d); k = pk; } return path.reverse(); }
    const sk = key(p, b);
    for (const [d, [dr, dc]] of Object.entries(DIRS)) {
      const n = p + dr * P.W + dc; if (P.walls.has(n)) continue;
      let nb = b;
      if (b.has(n)) { const b2 = n + dr * P.W + dc; if (P.walls.has(b2) || b.has(b2)) continue; nb = new Set(b); nb.delete(n); nb.add(b2); }
      const k = key(n, nb); if (!prev.has(k)) { prev.set(k, [sk, d]); q.push([n, nb]); }
    }
  }
  return null;
}
function cartStage(lv, idx, C) {
  return new Promise(resolve => {
    const T = C.text[idx], P = parse(lv);
    let p = P.p, boxes = new Set(P.boxes), steps = 0, hints = 0, hist = [], done = false;
    H.openModal(`<div class="game-head"><h2>${C.name} · ${lv.title} (${idx + 1}/${C.levels.length})</h2><div class="game-stats" id="gStats"></div><button class="gbtn exit-btn" id="sbExit">✕ Leave</button></div>
      <div class="mn-wrap"><div><div class="sb-grid" id="sbGrid" style="--w:${P.W}"></div></div>
      <div class="mn-side"><ul class="cv-legend"><li><span class="cv-k">🧑🏽</span> You</li><li><span class="cv-k">${C.box}</span> ${C.boxName}</li><li><span class="cv-k">⬜</span> ${C.goalName}</li></ul>
      <div class="sb-pad"><span></span><button class="gbtn" data-d="U">▲</button><span></span><button class="gbtn" data-d="L">◀</button><button class="gbtn" data-d="D">▼</button><button class="gbtn" data-d="R">▶</button></div>
      <div class="kx-actions"><button class="gbtn" id="sbUndo">↶ Undo</button><button class="gbtn" id="sbHint">💡 Hint</button><button class="gbtn" id="sbReset">↺ Restart</button></div></div></div>${tipBox('gTipText')}`);
    $('modal-card').classList.add('wide');
    const tip = t => $('gTipText').innerHTML = '<b>Astro:</b> ' + H.rich(t);
    tip(T.tip);
    function draw(hl = -1) {
      let h = '';
      for (let r = 0; r < P.Hh; r++) for (let c = 0; c < P.W; c++) {
        const k = r * P.W + c, ch = P.rows[r][c];
        if (P.walls.has(k) || (ch === ' ' && !inside(k))) { h += `<div class="sb-c ${P.walls.has(k) ? 'wall' : 'void'}"></div>`; continue; }
        const g = P.goals.has(k), b = boxes.has(k);
        h += `<button class="sb-c floor${g ? ' goal' : ''}${b && g ? ' ok' : ''}${k === hl ? ' hint' : ''}" data-k="${k}">${k === p ? '🧑🏽' : b ? C.box : ''}</button>`;
      }
      $('sbGrid').innerHTML = h;
      const on = [...boxes].filter(k => P.goals.has(k)).length;
      $('gStats').innerHTML = `Steps ${steps} · Fewest ${lv.best} · ${C.placed} ${on}/${boxes.size} · Hints ${hints}`;
      document.querySelectorAll('.sb-c.floor').forEach(b => b.onclick = () => { const k = +b.dataset.k; for (const [d, [dr, dc]] of Object.entries(DIRS)) if (p + dr * P.W + dc === k) move(d); });
    }
    const reach = new Set(); (function flood() { const st = [P.p]; reach.add(P.p); while (st.length) { const k = st.pop(); for (const [dr, dc] of Object.values(DIRS)) { const n = k + dr * P.W + dc; if (!P.walls.has(n) && !reach.has(n) && n >= 0 && n < P.W * P.Hh) { reach.add(n); st.push(n); } } } })();
    function inside(k) { return reach.has(k); }
    function move(d) {
      if (done) return;
      const [dr, dc] = DIRS[d], n = p + dr * P.W + dc;
      if (P.walls.has(n)) return;
      if (boxes.has(n)) { const b2 = n + dr * P.W + dc; if (P.walls.has(b2) || boxes.has(b2)) return; hist.push([p, new Set(boxes)]); boxes.delete(n); boxes.add(b2); sfx.talk(); }
      else { hist.push([p, new Set(boxes)]); sfx.click(); }
      p = n; steps++; draw();
      if ([...boxes].every(k => P.goals.has(k))) {
        done = true; sfx.right(); $('sbGrid').classList.add('win'); tip(C.win(steps));
        const extra = steps - lv.best + hints * 4;
        setTimeout(() => resolve({ stars: extra <= 0 ? 3 : extra <= 8 ? 2 : 1, steps, hints }), 1500);
      }
    }
    document.querySelectorAll('.sb-pad button').forEach(b => b.onclick = () => move(b.dataset.d));
    const onKey = e => { if (!$('sbGrid')) { document.removeEventListener('keydown', onKey); return; } const m = { ArrowUp: 'U', ArrowDown: 'D', ArrowLeft: 'L', ArrowRight: 'R' }[e.key]; if (m) { e.preventDefault(); e.stopPropagation(); move(m); } };
    document.addEventListener('keydown', onKey, true);
    $('sbUndo').onclick = () => { if (done || !hist.length) return; [p, boxes] = hist.pop(); steps++; sfx.click(); draw(); };
    $('sbReset').onclick = () => { if (done) return; p = P.p; boxes = new Set(P.boxes); hist = []; sfx.click(); tip(T.tip); draw(); };
    $('sbHint').onclick = () => {
      if (done) return; const path = bfsHint(P, p, boxes);
      if (!path) { tip(C.stuck); return; }
      hints++; sfx.talk(); const [dr, dc] = DIRS[path[0]]; draw(p + dr * P.W + dc);
      tip(`Hint: step to the flashing square (${{ U: 'up', D: 'down', L: 'left', R: 'right' }[path[0]]}). From here the best finish takes ${path.length} more steps.`);
    };
    $('sbExit').onclick = () => { sfx.click(); document.removeEventListener('keydown', onKey, true); resolve({ exit: true }); };
    draw();
  });
}
export async function oreCarts(progress = null, cfg = {}) {
  const C = { levels: CARTS, text: CART_TEXT, name: 'Ore Carts', box: '🪨', boxName: 'Cart of ore', goalName: 'Mill platform', placed: 'Carts placed', win: n => `Every cart is at the mill, in ${n} steps!`, stuck: 'A cart is stuck where it can never reach a platform. Undo or restart.', done: 'The ore is at the mill!', last: 'The quota is filled!', next: 'Next gallery ▸', ...cfg };
  const results = progress && progress.results ? progress.results.slice() : [];
  for (let s = results.length; s < C.levels.length; s++) {
    const r = await cartStage(C.levels[s], s, C);
    if (r.exit) { H.closeModal(); return { exited: true, progress: { results } }; }
    results.push(r);
    await stageCard({ title: s < C.levels.length - 1 ? C.done : C.last, stars: r.stars, lines: [`Steps: ${r.steps} (fewest possible: ${C.levels[s].best}) · Hints: ${r.hints}`], astro: C.text[s].fact, btn: s < C.levels.length - 1 ? C.next : 'Continue' });
  }
  H.closeModal();
  return { stars: avgStars(results) };
}

/* ===================== THE ROYAL FIFTH (Kakuro engine) ===================== */
const FIFTH = [{"n": 5, "grid": ["#####", "##..#", "#....", "#....", "###.."], "sol": [[0, 0, 0, 0, 0], [0, 0, 7, 9, 0], [0, 9, 8, 7, 6], [0, 4, 1, 6, 8], [0, 0, 0, 8, 9]], "runs": [["a", [[1, 2], [1, 3]], 16], ["a", [[2, 1], [2, 2], [2, 3], [2, 4]], 30], ["a", [[3, 1], [3, 2], [3, 3], [3, 4]], 19], ["a", [[4, 3], [4, 4]], 17], ["d", [[2, 1], [3, 1]], 13], ["d", [[1, 2], [2, 2], [3, 2]], 16], ["d", [[1, 3], [2, 3], [3, 3], [4, 3]], 30], ["d", [[2, 4], [3, 4], [4, 4]], 23]]}, {"n": 6, "grid": ["######", "#..#..", "#..#..", "##...#", "#.....", "#....."], "sol": [[0, 0, 0, 0, 0, 0], [0, 4, 9, 0, 7, 2], [0, 1, 7, 0, 6, 1], [0, 0, 8, 1, 4, 0], [0, 9, 5, 4, 8, 7], [0, 7, 1, 2, 5, 3]], "runs": [["a", [[1, 1], [1, 2]], 13], ["a", [[1, 4], [1, 5]], 9], ["a", [[2, 1], [2, 2]], 8], ["a", [[2, 4], [2, 5]], 7], ["a", [[3, 2], [3, 3], [3, 4]], 13], ["a", [[4, 1], [4, 2], [4, 3], [4, 4], [4, 5]], 33], ["a", [[5, 1], [5, 2], [5, 3], [5, 4], [5, 5]], 18], ["d", [[1, 1], [2, 1]], 5], ["d", [[4, 1], [5, 1]], 16], ["d", [[1, 2], [2, 2], [3, 2], [4, 2], [5, 2]], 30], ["d", [[3, 3], [4, 3], [5, 3]], 7], ["d", [[1, 4], [2, 4], [3, 4], [4, 4], [5, 4]], 30], ["d", [[1, 5], [2, 5]], 3], ["d", [[4, 5], [5, 5]], 10]]}, {"n": 7, "grid": ["#######", "#..##..", "#..#...", "#.....#", "##.....", "#..#...", "#..####"], "sol": [[0, 0, 0, 0, 0, 0, 0], [0, 1, 2, 0, 0, 9, 7], [0, 6, 5, 0, 9, 8, 6], [0, 8, 6, 9, 7, 4, 0], [0, 0, 3, 8, 5, 6, 9], [0, 9, 7, 0, 8, 3, 2], [0, 8, 1, 0, 0, 0, 0]], "runs": [["a", [[1, 1], [1, 2]], 3], ["a", [[1, 5], [1, 6]], 16], ["a", [[2, 1], [2, 2]], 11], ["a", [[2, 4], [2, 5], [2, 6]], 23], ["a", [[3, 1], [3, 2], [3, 3], [3, 4], [3, 5]], 34], ["a", [[4, 2], [4, 3], [4, 4], [4, 5], [4, 6]], 31], ["a", [[5, 1], [5, 2]], 16], ["a", [[5, 4], [5, 5], [5, 6]], 13], ["a", [[6, 1], [6, 2]], 9], ["d", [[1, 1], [2, 1], [3, 1]], 15], ["d", [[5, 1], [6, 1]], 17], ["d", [[1, 2], [2, 2], [3, 2], [4, 2], [5, 2], [6, 2]], 24], ["d", [[3, 3], [4, 3]], 17], ["d", [[2, 4], [3, 4], [4, 4], [5, 4]], 29], ["d", [[1, 5], [2, 5], [3, 5], [4, 5], [5, 5]], 30], ["d", [[1, 6], [2, 6]], 13], ["d", [[4, 6], [5, 6]], 11]]}];
const FIFTH_TEXT = [
  { title: 'A small ingot list', tip: 'Kakuro, as in New Julfa: each white square takes a digit from 1 to 9. A number in a dark square is the total of the run to its right or below it. No digit repeats in a run.', fact: 'The Spanish Crown took the quinto real, the "royal fifth": 20 percent of all silver mined. Every bar was weighed, taxed and stamped at the royal treasury in Potosí.' },
  { title: 'The treasury book', tip: 'Look for runs with only one possible set of digits, like 2 squares totaling 3, or 3 squares totaling 24.', fact: 'Potosí\'s mint struck silver coins, the "pieces of eight". Fraud was common: in the 1640s the mint\'s assayers were caught making coins with too little silver, and several were executed.' },
  { title: 'The year\'s accounts', tip: 'Seven by seven. Cross-check across and down. A hint fills one square.', fact: 'Between 1550 and 1800, Spanish America produced about 80 percent of the world\'s silver. Much of it ended up in China, which needed silver to pay its taxes.' },
];
export function royalFifth(progress = null) {
  return julfaLedger(progress, { levels: FIFTH, text: FIFTH_TEXT, name: 'The Royal Fifth', win: 'The treasury balances! The King gets his fifth.', done: 'The accounts balance!', last: 'The year is closed!', next: 'Next page ▸' });
}
