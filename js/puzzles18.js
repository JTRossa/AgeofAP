// Mexico City puzzles: Chinampas (new: a Shikaku engine. Split the lake garden into rectangles, each holding one
// number equal to its area; tools/gen_mexicocity.py checks each grid has one solution) and Paint the Codex (nonograms).
import { sfx } from './audio.js';
import { mudCloth } from './puzzles5.js';

const $ = id => document.getElementById(id);
let H = null;
export function initPuzzles18(helpers) { H = helpers; }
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

/* ===================== CHINAMPAS (Shikaku) ===================== */
const CHIN = [{"n":6,"clues":[[1,5,8],[2,1,6],[3,2,4],[3,4,6],[4,1,4],[4,3,2],[5,4,6]],"sol":[[1,1,0,0,0,0],[1,1,0,0,0,0],[1,1,2,2,3,3],[4,4,2,2,3,3],[4,4,5,5,3,3],[6,6,6,6,6,6]],"tries":2},{"n":8,"clues":[[1,0,6],[1,3,10],[2,5,6],[2,7,4],[4,2,10],[5,5,9],[5,7,8],[6,0,2],[6,2,2],[7,1,3],[7,2,2],[7,5,2]],"sol":[[0,4,4,1,1,1,1,1],[0,4,4,1,1,1,1,1],[0,4,4,2,2,2,3,3],[0,4,4,2,2,2,3,3],[0,4,4,5,5,5,6,6],[0,9,8,5,5,5,6,6],[7,9,8,5,5,5,6,6],[7,9,10,10,11,11,6,6]],"tries":1},{"n":9,"clues":[[0,1,12],[1,7,9],[3,1,12],[5,5,12],[6,3,5],[7,3,2],[7,7,12],[8,1,9],[8,5,2],[8,8,6]],"sol":[[0,0,0,0,0,0,1,1,1],[0,0,0,0,0,0,1,1,1],[2,2,2,4,3,3,1,1,1],[2,2,2,4,3,3,6,6,9],[2,2,2,4,3,3,6,6,9],[2,2,2,4,3,3,6,6,9],[7,7,7,4,3,3,6,6,9],[7,7,7,5,3,3,6,6,9],[7,7,7,5,8,8,6,6,9]],"tries":11}];
const CHIN_TEXT = [
  { title: 'A small plot', tip: 'Split the whole lake into rectangular chinampas. Each rectangle must hold exactly one number, and the number is its size in squares. Tap one corner, then the opposite corner. Tap a square twice to clear its plot.', fact: 'Chinampas were "floating gardens": long rectangles of mud and reeds built up in the shallow lake, separated by canals. They fed Tenochtitlan, a city of perhaps 200,000 people.' },
  { title: 'The canal quarter', tip: 'Big numbers in corners have few shapes that fit. Start there, and with numbers that can only grow one way.', fact: 'Chinampas could give up to seven harvests a year of maize, beans, squash and chilies. Farmers still work chinampas in Xochimilco, in Mexico City, today.' },
  { title: 'The great garden', tip: 'Nine by nine. A prime number like 5 or 7 can only be a straight line. Use that.', fact: 'After the conquest the Spanish drained much of the lake to stop floods. Mexico City is still sinking into the old lake bed, in places by 30 centimeters a year.' },
];
const COLS = ['#7fb069', '#e6aa68', '#9fc5e8', '#d4a5c9', '#f2d16b', '#a3c4a0', '#e89f86', '#b5a6e0', '#8ecfc9', '#d9c27a', '#c9a48a', '#9ab8d9', '#e0b0b0', '#b9d38a'];
function chinStage(lv, idx, C) {
  return new Promise(resolve => {
    const T = C.text[idx], N = lv.n, clue = new Map(lv.clues.map(([r, c, a]) => [r * N + c, a]));
    let rects = [], pend = null, hints = 0, done = false, nid = 0;
    H.openModal(`<div class="game-head"><h2>${C.name} · ${T.title} (${idx + 1}/${C.levels.length})</h2><div class="game-stats" id="gStats"></div><button class="gbtn exit-btn" id="shExit">✕ Leave</button></div>
      <div class="mn-wrap"><div><div class="sh-grid" id="shGrid" style="--n:${N}"></div></div>
      <div class="mn-side"><ul class="cv-legend"><li><span class="cv-k">6</span> A plot of 6 squares</li><li><span class="cv-k" style="background:#7fb069"></span> A finished plot</li><li><span class="cv-k" style="background:#e46a5a"></span> Wrong size or number</li></ul>
      <div class="kx-actions"><button class="gbtn" id="shHint">💡 Hint</button><button class="gbtn" id="shClear">↺ Clear</button></div></div></div>${tipBox('gTipText')}`);
    $('modal-card').classList.add('wide');
    const tip = t => $('gTipText').innerHTML = '<b>Astro:</b> ' + H.rich(t);
    tip(T.tip);
    const cellsOf = R => { const out = []; for (let i = R.r0; i < R.r0 + R.h; i++) for (let j = R.c0; j < R.c0 + R.w; j++) out.push(i * N + j); return out; };
    const ok = R => { const cl = cellsOf(R).filter(k => clue.has(k)); return cl.length === 1 && clue.get(cl[0]) === R.h * R.w; };
    const owner = k => rects.find(R => cellsOf(R).includes(k));
    function add(R) { const set = new Set(cellsOf(R)); rects = rects.filter(Q => !cellsOf(Q).some(k => set.has(k))); R.id = nid++; rects.push(R); }
    function draw() {
      let h = '', cov = 0;
      for (let k = 0; k < N * N; k++) {
        const R = owner(k), r = Math.floor(k / N), c = k % N;
        let st = '';
        if (R) { cov++; const good = ok(R); st = `background:${good ? COLS[R.id % COLS.length] : '#e46a5a'};`;
          const b = (rr, cc) => { const Q = (rr < 0 || cc < 0 || rr >= N || cc >= N) ? null : owner(rr * N + cc); return Q === R ? '1px solid rgba(0,0,0,.08)' : '3px solid #3a2a1a'; };
          st += `border-top:${b(r - 1, c)};border-bottom:${b(r + 1, c)};border-left:${b(r, c - 1)};border-right:${b(r, c + 1)};`; }
        h += `<button class="sh-c${pend === k ? ' pend' : ''}" data-k="${k}" style="${st}">${clue.has(k) ? clue.get(k) : ''}</button>`;
      }
      $('shGrid').innerHTML = h;
      $('gStats').innerHTML = `${C.statLabel || 'Garden'} ${cov}/${N * N} · Hints ${hints}`;
      document.querySelectorAll('.sh-c').forEach(b => b.onclick = () => tap(+b.dataset.k));
      if (!done && cov === N * N && rects.every(ok)) {
        done = true; sfx.right(); $('shGrid').classList.add('win'); tip(C.win);
        setTimeout(() => resolve({ stars: hints === 0 ? 3 : hints <= 2 ? 2 : 1, hints }), 1400);
      }
    }
    function tap(k) {
      if (done) return; sfx.click();
      if (pend === null) { pend = k; draw(); return; }
      if (pend === k) { const R = owner(k); if (R) rects = rects.filter(Q => Q !== R); else add({ r0: Math.floor(k / N), c0: k % N, h: 1, w: 1 }); pend = null; draw(); return; }
      const r1 = Math.floor(pend / N), c1 = pend % N, r2 = Math.floor(k / N), c2 = k % N;
      add({ r0: Math.min(r1, r2), c0: Math.min(c1, c2), h: Math.abs(r1 - r2) + 1, w: Math.abs(c1 - c2) + 1 }); pend = null; draw();
    }
    $('shHint').onclick = () => {
      if (done) return;
      const ids = [...new Set(lv.sol.flat())];
      const want = ids.map(id => { const cs = []; lv.sol.forEach((row, r) => row.forEach((v, c) => { if (v === id) cs.push([r, c]); }));
        const r0 = Math.min(...cs.map(x => x[0])), c0 = Math.min(...cs.map(x => x[1])); return { r0, c0, h: Math.max(...cs.map(x => x[0])) - r0 + 1, w: Math.max(...cs.map(x => x[1])) - c0 + 1 }; });
      const missing = want.filter(W => !rects.some(R => R.r0 === W.r0 && R.c0 === W.c0 && R.h === W.h && R.w === W.w));
      if (!missing.length) return;
      const bad = missing.find(W => cellsOf(W).some(k => owner(k))) || missing[0];
      hints++; add({ ...bad }); pend = null; sfx.talk(); tip('Hint: I laid out one plot for you. Any plots in its way were cleared.'); draw();
    };
    $('shClear').onclick = () => { if (done) return; rects = []; pend = null; sfx.click(); tip(T.tip); draw(); };
    $('shExit').onclick = () => { sfx.click(); resolve({ exit: true }); };
    draw();
  });
}
export async function chinampas(progress = null, cfg = {}) {
  const C = { levels: CHIN, text: CHIN_TEXT, name: 'Chinampas', win: 'The garden is laid out! Every plot has its number.', done: 'The garden grows!', next: 'Next garden ▸', ...cfg };
  const results = progress && progress.results ? progress.results.slice() : [];
  for (let s = results.length; s < C.levels.length; s++) {
    const r = await chinStage(C.levels[s], s, C);
    if (r.exit) { H.closeModal(); return { exited: true, progress: { results } }; }
    results.push(r);
    await stageCard({ title: C.done, stars: r.stars, lines: [`Hints: ${r.hints}`], astro: C.text[s].fact, btn: s < C.levels.length - 1 ? C.next : 'Continue' });
  }
  H.closeModal();
  return { stars: avgStars(results) };
}

/* ===================== PAINT THE CODEX (nonogram engine) ===================== */
const CODEX = [{"rows":[[1],[3],[1,1],[3],[1,1],[1,3,1],[2,2]],"cols":[[1],[1],[6],[2,1,1],[6],[1],[1]],"sol":["...#...","..###..","..#.#..","..###..","..#.#..","#.###.#",".##.##."]},{"rows":[[2,2],[2,2],[2,2],[9],[7],[1,1,1,1],[7],[5,3],[9]],"cols":[[1,2],[9],[5,3],[6],[2,3],[4,1],[5,3],[9],[1,2]],"sol":[".##...##.",".##...##.",".##...##.","#########",".#######.",".#.#.#.#.",".#######.","#####.###","#########"]},{"rows":[[2],[4],[5],[6],[4],[1,2],[3,2,1],[1,4,1],[2,2,2],[6]],"cols":[[0],[3],[1,2,2],[3,1,2,1],[5,1,1],[9],[8],[2,1],[1,3],[1,1]],"sol":["...##.....","..####....","...#####..","....######","...####...","..#..##...",".###.##.#.",".#.####.#.",".##..##.##","..######.."]}];
const CODEX_TEXT = [
  { title: 'Maize', tip: 'Paint the glyph from the number clues, as in the mud cloth of Timbuktu. Each number is a block of painted squares, in order.', fact: 'Maize was domesticated in Mexico about 9,000 years ago. Through the Columbian Exchange it spread to Africa, Europe and China, and fed millions.' },
  { title: 'The Great Temple', tip: 'Start with the biggest numbers. A full row of 9 is easy.', fact: 'The Templo Mayor had twin shrines, to Huitzilopochtli, god of war, and Tlaloc, god of rain. The Spanish tore it down and built the cathedral next to it with its stones.' },
  { title: 'The eagle on the cactus', tip: 'Ten by ten. Mark empty squares with ✕: they help as much as paint.', fact: 'Mexica legend says their god told them to build their city where an eagle sat on a cactus. That image is on Mexico\'s flag today.' },
];
export function paintCodex(progress = null) {
  return mudCloth(progress, { levels: CODEX, text: CODEX_TEXT, name: 'Paint the Codex', done: 'The page is painted!', next: 'Next page ▸', win: 'Beautiful! The tlacuilo would be proud.', cls: 'codex' });
}
