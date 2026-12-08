// Lisbon puzzles: The Volta do Mar (new: sail a fixed Atlantic wind field; tools/gen_lisbon.py finds the fewest
// moves by BFS, and the hint runs the same search) and Beacons of the Tagus (the Light Up engine).
import { sfx } from './audio.js';
import { suleymaniyeLamps } from './puzzles12.js';

const $ = id => document.getElementById(id);
let H = null;
export function initPuzzles17(helpers) { H = helpers; }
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

/* ===================== THE VOLTA DO MAR (wind-field sailing) ===================== */
const VOLTA = [{"title": "Down to the Canaries", "map": [".....#L#", "......##", ".....###", "......##", "......##", ".......#", ".......T"], "wind": ["ssssssss", "ssssssss", "ssssssss", "ssssssss", "ssssssss", "cccccccc", "cccccccc"], "best": 5}, {"title": "Across the doldrums", "map": ["....#L##", ".....###", "......##", "##.....#", "##.....#", "##......", "........", ".....T.."], "wind": ["ssssssss", "ssssssss", "ssssssss", "cccccccc", "cccccccc", "nnnnnnnn", "nnnnnnnn", "eeeeeeee"], "best": 6}, {"title": "Round the Cape", "map": ["......#L##", ".......###", ".......###", "##......##", "##......##", "##.......#", "#........#", ".........#", "..........", "........T."], "wind": ["ssssssssss", "ssssssssss", "ssssssssss", "cccccccccc", "cccccccccc", "nnnnnnnnnn", "nnnnnnnnnn", "nnnnnnnnnn", "eeeeeeeeee", "eeeeeeeeee"], "best": 9}];
const VOLTA_TEXT = [
  { tip: 'Sail from Lisbon to the target. Each square shows the wind. You can run with the wind up to 3 squares, or edge 1 square across it, but you can never sail straight into it. In calm squares you can row 1 square any way. Tap a glowing square.', fact: 'Prince Henry "the Navigator" sponsored voyages down the African coast from the 1420s. Each trip pushed a little farther south, to the Canaries, Madeira, the Azores and Cape Verde.' },
  { tip: 'The trade winds below the equator blow you back north-west. The trick: go far out to the west before you turn south.', fact: 'The caravel, with lateen sails borrowed from Indian Ocean and Mediterranean ships, could sail closer to the wind than older European ships. That made it possible to come home against the wind.' },
  { tip: 'Hugging the African coast is a trap. Swing wide into the ocean, the "volta do mar", then ride the westerlies east round the Cape.', fact: 'In 1497 Vasco da Gama swung so far out into the South Atlantic that he was out of sight of land for three months, then rode the westerlies around the Cape of Good Hope. He reached Calicut in 1498.' },
];
const ARROW = { s: '↙', n: '↖', e: '→', w: '↓', c: '〰' };
const WIND = { s: [1, -1], n: [-1, -1], e: [0, 1], w: [1, 0], c: null };
function voltaMoves(g, wf, r, c) {
  const HH = g.length, W = g[0].length, out = [], ok = (a, b) => a >= 0 && a < HH && b >= 0 && b < W && g[a][b] !== '#';
  const has = (a, b) => out.some(([x, y]) => x === a && y === b);
  const w = WIND[wf[r][c]];
  if (!w) { for (const [dr, dc] of [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [-1, 1], [1, -1], [1, 1]]) if (ok(r + dr, c + dc)) out.push([r + dr, c + dc]); return out; }
  const [dr, dc] = w;
  for (let k = 1; k <= 3; k++) { if (!ok(r + dr * k, c + dc * k)) break; out.push([r + dr * k, c + dc * k]); }
  const perps = dr * dc === 0 ? [[dc, dr], [-dc, -dr]] : [[dr, -dc], [-dr, dc]], comps = dr * dc === 0 ? [] : [[dr, 0], [0, dc]];
  for (const [a, b] of [...perps, ...comps]) if (ok(r + a, c + b) && !has(r + a, c + b)) out.push([r + a, c + b]);
  return out;
}
function voltaSolve(lv, r0, c0) {
  const g = lv.map; let t; g.forEach((row, r) => [...row].forEach((ch, c) => { if (ch === 'T') t = [r, c]; }));
  const key = (r, c) => r + ',' + c, prev = new Map([[key(r0, c0), null]]), q = [[r0, c0]];
  while (q.length) { const [r, c] = q.shift(); if (r === t[0] && c === t[1]) { let cur = [r, c], path = []; while (cur) { path.push(cur); cur = prev.get(key(...cur)); } path.reverse(); return { steps: path.length - 1, first: path[1] }; }
    for (const [a, b] of voltaMoves(g, lv.wind, r, c)) if (!prev.has(key(a, b))) { prev.set(key(a, b), [r, c]); q.push([a, b]); } }
  return null;
}
function voltaStage(lv, idx) {
  return new Promise(resolve => {
    const T = VOLTA_TEXT[idx], g = lv.map, HH = g.length, W = g[0].length;
    let start; g.forEach((row, r) => [...row].forEach((ch, c) => { if (ch === 'L') start = [r, c]; }));
    let pos = start.slice(), moves = 0, hints = 0, hist = [], done = false;
    H.openModal(`<div class="game-head"><h2>The Volta do Mar · ${lv.title} (${idx + 1}/${VOLTA.length})</h2><div class="game-stats" id="gStats"></div><button class="gbtn exit-btn" id="voExit">✕ Leave</button></div>
      <div class="mn-wrap"><div><div class="mn-grid vo-grid" id="voGrid" style="--w:${W}"></div></div>
      <div class="mn-side"><ul class="cv-legend"><li><span class="cv-k">⛵</span> Your caravel</li><li><span class="cv-k">↙</span> NE trade wind (blows south-west)</li><li><span class="cv-k">〰</span> Doldrums (calm)</li><li><span class="cv-k">↖</span> SE trade wind</li><li><span class="cv-k">→</span> Westerlies</li><li><span class="cv-k">▒</span> Land</li></ul>
      <div class="kx-actions"><button class="gbtn" id="voUndo">↶ Undo</button><button class="gbtn" id="voHint">💡 Hint</button><button class="gbtn" id="voReset">↺ Restart</button></div></div></div>${tipBox('gTipText')}`);
    $('modal-card').classList.add('wide');
    const tip = t => $('gTipText').innerHTML = '<b>Astro:</b> ' + H.rich(t);
    tip(T.tip);
    function draw() {
      const mv = done ? [] : voltaMoves(g, lv.wind, pos[0], pos[1]);
      let h = '';
      for (let r = 0; r < HH; r++) for (let c = 0; c < W; c++) {
        const ch = g[r][c], can = mv.some(([a, b]) => a === r && b === c), here = pos[0] === r && pos[1] === c;
        const cls = ch === '#' ? 'land' : ch === 'T' ? 'port tgt' : ch === 'L' ? 'port' : 'sea';
        h += `<button class="mn-c ${cls}${can ? ' can' : ''} w-${lv.wind[r][c]}" data-r="${r}" data-c="${c}">${here ? '⛵' : ch === 'T' ? '🏁' : ch === 'L' ? '🏰' : ch === '#' ? '' : `<i>${ARROW[lv.wind[r][c]]}</i>`}${ch === 'L' ? '<small>Lisbon</small>' : ch === 'T' ? '<small>Goal</small>' : ''}</button>`;
      }
      $('voGrid').innerHTML = h;
      $('gStats').innerHTML = `Moves ${moves} · Fewest ${lv.best} · Hints ${hints}`;
      document.querySelectorAll('.mn-c.can').forEach(b => b.onclick = () => go([+b.dataset.r, +b.dataset.c]));
    }
    function go(p) {
      if (done) return;
      hist.push(pos.slice()); pos = p; moves++; sfx.click();
      if (g[p[0]][p[1]] === 'T') {
        done = true; draw(); sfx.right(); tip(`Landfall in ${moves} moves!`);
        const extra = moves - lv.best + hints * 2;
        setTimeout(() => resolve({ stars: extra <= 0 ? 3 : extra <= 2 ? 2 : 1, moves, hints }), 1500); return;
      }
      draw();
    }
    $('voUndo').onclick = () => { if (done || !hist.length) return; pos = hist.pop(); moves++; sfx.click(); draw(); };
    $('voReset').onclick = () => { if (done) return; pos = start.slice(); hist = []; sfx.click(); tip(T.tip); draw(); };
    $('voHint').onclick = () => {
      if (done) return; const s = voltaSolve(lv, pos[0], pos[1]);
      if (!s) { tip('From here the winds will never take you there. Undo or restart.'); return; }
      hints++; sfx.talk(); draw();
      const el = document.querySelector(`.mn-c[data-r="${s.first[0]}"][data-c="${s.first[1]}"]`); if (el) el.classList.add('hint');
      tip(`Hint: sail to the flashing square. From here the best route takes ${s.steps} more moves.`);
    };
    $('voExit').onclick = () => { sfx.click(); resolve({ exit: true }); };
    draw();
  });
}
export async function voltaDoMar(progress = null) {
  const results = progress && progress.results ? progress.results.slice() : [];
  for (let s = results.length; s < VOLTA.length; s++) {
    const r = await voltaStage(VOLTA[s], s);
    if (r.exit) { H.closeModal(); return { exited: true, progress: { results } }; }
    results.push(r);
    await stageCard({ title: s < VOLTA.length - 1 ? 'Land ho!' : 'The Cape is rounded!', stars: r.stars, lines: [`Moves: ${r.moves} (fewest possible: ${VOLTA[s].best}) · Hints: ${r.hints}`], astro: VOLTA_TEXT[s].fact, btn: s < VOLTA.length - 1 ? 'Next voyage ▸' : 'Continue' });
  }
  H.closeModal();
  return { stars: avgStars(results) };
}

/* ===================== BEACONS OF THE TAGUS (Light Up engine) ===================== */
const BEACONS = [{"n": 7, "grid": [".#.#.#.", "#......", "..###..", ".##.##.", "..###..", "......#", ".#.#.#."], "nums": [[2, 4, 1], [2, 3, 1], [0, 5, 1], [2, 2, 0], [0, 1, 2], [6, 3, 1], [6, 5, 2]], "sol": [[0, 0], [0, 2], [0, 4], [1, 6], [2, 0], [2, 5], [3, 3], [4, 1], [4, 5], [5, 2], [6, 4], [6, 6]]}, {"n": 8, "grid": ["..#.....", "#.....#.", "......##", "..#..#..", "..#..#..", "##......", ".#.....#", ".....#.."], "nums": [[0, 2, 0], [5, 0, 1], [3, 5, 1], [2, 7, 1], [1, 6, 2], [7, 5, 2], [6, 7, 0], [4, 2, 1], [5, 1, 0], [3, 2, 1]], "sol": [[0, 0], [0, 6], [1, 1], [1, 7], [2, 2], [3, 0], [3, 4], [4, 3], [4, 7], [6, 0], [6, 5], [7, 2], [7, 6]]}, {"n": 9, "grid": ["..#.....#", ".....##..", "#.#....#.", "...##..#.", "....#....", ".#..##...", ".#....#.#", "..##.....", "#.....#.."], "nums": [[3, 7, 0], [0, 2, 1], [3, 4, 1], [1, 6, 0], [2, 7, 1], [7, 3, 1], [8, 6, 0], [7, 2, 3], [6, 6, 0], [5, 1, 2]], "sol": [[0, 0], [0, 7], [1, 2], [2, 3], [2, 8], [3, 5], [4, 1], [4, 6], [5, 0], [5, 3], [5, 7], [6, 2], [7, 1], [7, 4], [8, 2], [8, 8]]}];
const BEACON_TEXT = [
  { title: 'The river mouth', tip: 'Place beacons so every square of water is lit. A beacon lights its whole row and column until a rock blocks it. Two beacons must never shine on each other. A number on a rock tells you exactly how many beacons sit right beside it.', fact: 'Lisbon\'s harbor on the Tagus river faced the open Atlantic. From here ships sailed to Africa, India and, soon, Brazil.' },
  { title: 'The shipyards', tip: 'Start with rocks marked 0 (no beacons beside them) and with squares only one place could light.', fact: 'The Portuguese crown ran the spice trade itself through the Casa da Índia, the India House, in Lisbon. Every ship\'s cargo was recorded and taxed.' },
  { title: 'The whole harbor', tip: 'Nine by nine. Use ✕ marks for squares where a beacon cannot go.', fact: 'Portugal built a "trading post empire": forts and ports like Goa, Malacca and Hormuz, controlling sea lanes instead of conquering large lands.' },
];
export function tagusBeacons(progress = null) {
  return suleymaniyeLamps(progress, { levels: BEACONS, text: BEACON_TEXT, name: 'Beacons of the Tagus', ic: '🔥', lampName: 'Beacon', pillar: 'Rock: beacons beside it', lit: 'Lit water', wrongNum: 'Every square is lit, but a numbered rock has the wrong number of beacons beside it.', win: 'The harbor glows! The fleet can come home safely.', hintOff: 'Hint: I put out a beacon that does not belong.', hintOn: 'Hint: I lit one beacon for you.', next: 'The channel is lit!', done: 'The harbor is safe!', btn: 'Next stretch ▸' });
}
