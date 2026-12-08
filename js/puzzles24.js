// Saint-Domingue puzzles: The Secret Paths (new: Numberlink. Join each matching pair with a path; paths never cross
// and together fill every square. tools/gen_saintdomingue.py keeps only grids with exactly one solution) and
// Provision Grounds (the Shikaku engine from Mexico City).
import { sfx } from './audio.js';
import { chinampas } from './puzzles18.js';

const $ = id => document.getElementById(id);
let H = null;
export function initPuzzles24(helpers) { H = helpers; }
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

/* ===================== THE SECRET PATHS (Numberlink) ===================== */
const PATHS = [{"n":5,"ends":[[0,0,0],[4,0,0],[0,4,1],[4,1,1],[3,2,2],[0,3,2],[1,1,3],[2,0,3]],"sol":[[0,0,0,2,1],[3,3,0,2,1],[3,0,0,2,1],[0,0,2,2,1],[0,1,1,1,1]],"tries":148},{"n":6,"ends":[[3,5,0],[5,0,0],[5,2,1],[4,5,1],[2,4,2],[0,0,2],[1,0,3],[3,3,3],[2,5,4],[0,2,4],[4,0,5],[3,2,5]],"sol":[[2,2,4,4,4,4],[3,2,2,2,2,4],[3,3,3,3,2,4],[5,5,5,3,0,0],[5,0,0,0,0,1],[0,0,1,1,1,1]],"tries":417},{"n":7,"ends":[[1,1,0],[0,2,0],[3,2,1],[1,2,1],[6,1,2],[2,6,2],[4,5,3],[6,6,3],[4,6,4],[1,5,4],[6,0,5],[0,1,5],[6,5,6],[6,2,6]],"sol":[[5,5,0,0,2,2,2],[5,0,1,0,2,4,2],[5,0,1,0,2,4,2],[5,0,1,0,2,4,4],[5,0,0,0,2,3,4],[5,2,2,2,2,3,3],[5,2,6,6,6,6,3]],"tries":561}];
const PCOL = ['#c8281c', '#2e6fb5', '#d4a017', '#2f8a4a', '#7a2a8a', '#e07a2a', '#3aa0a0', '#8a5a2a'];
const PSYM = ['🔥', '🌙', '⭐', '🌿', '🐚', '🥁', '🌊', '🪶'];
const PATH_TEXT = [
  { title: 'Three plantations', tip: 'Connect each pair of matching symbols with a path through the cane fields and woods. Paths cannot cross or share a square, and together they must fill every square. Drag from a symbol, or tap a symbol and then tap the squares next to it.', fact: 'The uprising of August 1791 was carefully planned. Messages passed between plantations at night, at Sunday markets and at religious gatherings, carried by people the masters thought were not listening.' },
  { title: 'The Northern Plain', tip: 'Symbols at the edge often run along the edge. A path that fills a corner must turn there.', fact: 'On the night of 14 August 1791, enslaved leaders met at Bois Caïman, a forest on the Northern Plain. Tradition says a Vodou ceremony led by Dutty Boukman and the priestess Cécile Fatiman sealed their oath.' },
  { title: 'The whole north', tip: 'Seven by seven. If a square can only be reached by one path, that path must go there.', fact: 'On 22 August 1791 the uprising began. Within weeks, tens of thousands of people had freed themselves and burned over a thousand plantations. It was the largest slave revolt in history.' },
];
function pathStage(lv, idx, C = { levels: PATHS, text: PATH_TEXT, name: 'The Secret Paths', sym: PSYM, win: 'Every path is joined, and no square is left out. The messages will get through.' }) {
  return new Promise(resolve => {
    const T = C.text[idx], PSYMS = C.sym || PSYM, N = lv.n, key = (r, c) => r * N + c;
    const endOf = new Map(lv.ends.map(([r, c, k]) => [key(r, c), k])), K = Math.max(...lv.ends.map(e => e[2])) + 1;
    const ends = Array.from({ length: K }, (_, k) => lv.ends.filter(e => e[2] === k).map(([r, c]) => key(r, c)));
    let paths = Array.from({ length: K }, () => []), active = -1, drawing = false, hints = 0, done = false;
    H.openModal(`<div class="game-head"><h2>${C.name} · ${T.title} (${idx + 1}/${C.levels.length})</h2><div class="game-stats" id="gStats"></div><button class="gbtn exit-btn" id="nlExit">✕ Leave</button></div>
      <div class="mn-wrap"><div><div class="nl-grid" id="nlGrid" style="--n:${N}"></div></div>
      <div class="mn-side"><p class="nl-key">${PSYMS.slice(0, K).map((s, k) => `<span style="border-color:${PCOL[k]}">${s}</span>`).join(' ')}</p>
      <div class="kx-actions"><button class="gbtn" id="nlHint">💡 Hint</button><button class="gbtn" id="nlClear">↺ Clear</button></div></div></div>${tipBox('gTipText')}`);
    $('modal-card').classList.add('wide');
    const tip = t => $('gTipText').innerHTML = '<b>Astro:</b> ' + H.rich(t);
    tip(T.tip);
    const owner = x => paths.findIndex(p => p.includes(x));
    const adj = (a, b) => Math.abs(Math.floor(a / N) - Math.floor(b / N)) + Math.abs(a % N - b % N) === 1;
    const complete = k => { const p = paths[k]; return p.length > 1 && ends[k].includes(p[0]) && ends[k].includes(p[p.length - 1]) && p[0] !== p[p.length - 1]; };
    function draw() {
      let h = '';
      for (let x = 0; x < N * N; x++) {
        const k = owner(x), e = endOf.has(x) ? endOf.get(x) : -1, p = k >= 0 ? paths[k] : null, i = p ? p.indexOf(x) : -1;
        const links = []; if (p) for (const j of [i - 1, i + 1]) if (j >= 0 && j < p.length) { const d = p[j] - x; links.push(d === 1 ? 'r' : d === -1 ? 'l' : d === N ? 'd' : 'u'); }
        const c = k >= 0 ? PCOL[k] : e >= 0 ? PCOL[e] : '';
        h += `<div class="nl-c${k >= 0 ? ' on' : ''}" data-x="${x}" style="--pc:${c}">${links.map(l => `<i class="nl-${l}"></i>`).join('')}${e >= 0 ? `<b class="nl-end">${PSYMS[e]}</b>` : ''}</div>`;
      }
      $('nlGrid').innerHTML = h;
      const filled = paths.reduce((a, p) => a + p.length, 0), joined = [...Array(K).keys()].filter(complete).length;
      $('gStats').innerHTML = `Paths joined ${joined}/${K} · Squares ${filled}/${N * N} · Hints ${hints}`;
      if (!done && joined === K && filled === N * N) {
        done = true; sfx.right(); $('nlGrid').classList.add('win'); tip(C.win);
        setTimeout(() => resolve({ stars: hints === 0 ? 3 : hints <= 1 ? 2 : 1, hints }), 1500);
      }
    }
    function startAt(x) {
      if (endOf.has(x)) { const k = endOf.get(x); paths[k] = [x]; active = k; return true; }
      const k = owner(x); if (k >= 0) { paths[k] = paths[k].slice(0, paths[k].indexOf(x) + 1); active = k; return true; }
      return false;
    }
    function extend(x) {
      if (active < 0 || done) return false;
      const p = paths[active], last = p[p.length - 1];
      if (x === last) return false;
      if (p.includes(x)) { paths[active] = p.slice(0, p.indexOf(x) + 1); return true; }
      if (!adj(last, x) || complete(active)) return false;
      if (endOf.has(x) && endOf.get(x) !== active) return false;
      const o = owner(x); if (o >= 0 && o !== active) paths[o] = paths[o].slice(0, paths[o].indexOf(x));
      p.push(x); return true;
    }
    const cellAt = e => { const el = document.elementFromPoint(e.clientX, e.clientY); const c = el && el.closest('.nl-c'); return c ? +c.dataset.x : null; };
    const grid = $('nlGrid');
    grid.onpointerdown = e => {
      if (done) return; const x = cellAt(e); if (x === null) return; e.preventDefault();
      if (active >= 0 && !paths[active].includes(x) && extend(x)) { sfx.click(); draw(); drawing = true; return; }
      if (startAt(x)) { sfx.click(); drawing = true; draw(); }
    };
    grid.onpointermove = e => { if (!drawing || done) return; const x = cellAt(e); if (x !== null && extend(x)) draw(); };
    const stop = () => { drawing = false; };
    grid.onpointerup = stop; grid.onpointerleave = stop;
    $('nlHint').onclick = () => {
      if (done) return;
      const k = [...Array(K).keys()].find(k => !complete(k) || paths[k].some((x, i) => lv.sol[Math.floor(x / N)][x % N] !== k));
      if (k === undefined) { tip('All your paths are joined. Now make them fill every square.'); return; }
      let cur = ends[k][0], prev = -1; const route = [cur];
      while (cur !== ends[k][1]) { const r = Math.floor(cur / N), c = cur % N; const nxt = [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]].filter(([a, b]) => a >= 0 && b >= 0 && a < N && b < N && lv.sol[a][b] === k).map(([a, b]) => key(a, b)).find(y => y !== prev && !route.includes(y)); if (nxt === undefined) break; prev = cur; cur = nxt; route.push(cur); }
      for (let j = 0; j < K; j++) if (j !== k) { const cut = paths[j].findIndex(x => route.includes(x)); if (cut >= 0) paths[j] = paths[j].slice(0, cut); }
      paths[k] = route; active = -1; hints++; sfx.talk(); tip(`Hint: I laid out the ${PSYMS[k]} path for you.`); draw();
    };
    $('nlClear').onclick = () => { if (done) return; paths = Array.from({ length: K }, () => []); active = -1; sfx.click(); tip(T.tip); draw(); };
    $('nlExit').onclick = () => { sfx.click(); resolve({ exit: true }); };
    draw();
  });
}
export async function secretPaths(progress = null, cfg = {}) {
  const C = { levels: PATHS, text: PATH_TEXT, name: 'The Secret Paths', sym: PSYM, win: 'Every path is joined, and no square is left out. The messages will get through.', next: 'The message is through.', last: 'The whole north is ready.', btn: 'Next region ▸', ...cfg };
  const results = progress && progress.results ? progress.results.slice() : [];
  for (let s = results.length; s < C.levels.length; s++) {
    const r = await pathStage(C.levels[s], s, C);
    if (r.exit) { H.closeModal(); return { exited: true, progress: { results } }; }
    results.push(r);
    await stageCard({ title: s < C.levels.length - 1 ? C.next : C.last, stars: r.stars, lines: [`Hints: ${r.hints}`], astro: C.text[s].fact, btn: s < C.levels.length - 1 ? C.btn : 'Continue' });
  }
  H.closeModal();
  return { stars: avgStars(results) };
}

/* ===================== PROVISION GROUNDS (Shikaku engine) ===================== */
const GROUNDS = [{"n":6,"clues":[[0,2,4],[1,3,8],[1,5,8],[3,0,6],[4,3,6],[5,5,4]],"sol":[[0,0,0,0,2,2],[1,1,1,1,2,2],[1,1,1,1,2,2],[3,3,4,4,2,2],[3,3,4,4,5,5],[3,3,4,4,5,5]],"tries":0},{"n":7,"clues":[[0,3,9],[1,5,6],[2,0,6],[4,6,8],[5,4,9],[6,1,8],[6,3,3]],"sol":[[2,2,0,0,0,1,1],[2,2,0,0,0,1,1],[2,2,0,0,0,1,1],[5,5,4,4,4,3,3],[5,5,4,4,4,3,3],[5,5,4,4,4,3,3],[5,5,6,6,6,3,3]],"tries":0},{"n":8,"clues":[[0,7,8],[1,3,8],[2,5,8],[3,2,9],[3,6,8],[6,1,9],[6,3,6],[6,4,6],[7,5,2]],"sol":[[1,1,1,1,2,2,4,0],[1,1,1,1,2,2,4,0],[3,3,3,6,2,2,4,0],[3,3,3,6,2,2,4,0],[3,3,3,6,7,7,4,0],[5,5,5,6,7,7,4,0],[5,5,5,6,7,7,4,0],[5,5,5,6,8,8,4,0]],"tries":11}];
const GROUND_TEXT = [
  { title: 'A small ground', tip: 'Split the hillside into rectangular plots. Each plot holds exactly one number, and the number is its size in squares. Tap one corner, then the opposite corner. Tap a square twice to clear its plot.', fact: 'Enslaved people on Saint-Domingue were often forced to grow their own food on small "provision grounds" in the hills, on their one free day.' },
  { title: 'The Sunday market', tip: 'Big numbers in corners have few shapes that fit. Start there.', fact: 'They sold their yams, plantains and chickens at Sunday markets. Some saved enough to buy their freedom. The markets were also where news and plans traveled.' },
  { title: 'The mountain gardens', tip: 'Eight by eight. A prime number like 5 or 7 can only be a straight line.', fact: 'After the revolution, many freed people wanted to farm their own small plots, not return to the sugar plantations. This conflict shaped Haiti for a century.' },
];
export function provisionGrounds(progress = null) {
  return chinampas(progress, { levels: GROUNDS, text: GROUND_TEXT, name: 'Provision Grounds', win: 'The hillside is shared out. Every family has its garden.', done: 'The gardens are laid out.', next: 'Next hillside ▸' });
}
