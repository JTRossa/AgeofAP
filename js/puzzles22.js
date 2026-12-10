// Philadelphia puzzles: Franklin's Lightning Rods (new: a Skyscrapers engine. Each row and column holds one rod of
// every height; clues count the rods you can see from that side. tools/gen_philadelphia.py removes clues while the
// solution stays unique) and Committees of Correspondence (the Hashi engine, with post roads between colonies).
import { sfx } from './audio.js';
import { roadsBridges } from './puzzles4.js';

const $ = id => document.getElementById(id);
let H = null;
export function initPuzzles22(helpers) { H = helpers; }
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

/* ===================== FRANKLIN'S LIGHTNING RODS (Skyscrapers) ===================== */
const RODS0 = [{"n":4,"clues":{"top":[3,2,1,2],"bottom":[0,3,3,0],"left":[0,2,1,2],"right":[0,3,0,0]},"sol":[[1,2,4,3],[2,4,3,1],[4,3,1,2],[3,1,2,4]]},{"n":5,"clues":{"top":[4,0,1,2,2],"bottom":[0,0,3,3,0],"left":[3,0,0,0,0],"right":[0,1,0,3,3]},"sol":[[1,3,5,2,4],[2,4,3,1,5],[3,1,4,5,2],[5,2,1,4,3],[4,5,2,3,1]]},{"n":6,"clues":{"top":[5,0,0,0,0,0],"bottom":[0,3,0,2,0,0],"left":[2,2,0,0,2,0],"right":[0,0,0,5,1,3]},"sol":[[2,1,6,4,5,3],[3,2,1,6,4,5],[1,5,3,2,6,4],[4,6,5,3,2,1],[5,4,2,1,3,6],[6,3,4,5,1,2]]}];
const RODS_TEXT0 = [
  { title: 'Four rooftops', tip: 'Put a lightning rod of every height, 1 to 4, in each row and each column, once each. A number on the edge says how many rods you can see from there: a tall rod hides every shorter rod behind it. Tap a square, then a height.', fact: 'In 1752 Benjamin Franklin flew a kite in a thunderstorm to show that lightning is electricity. He invented the lightning rod, and soon rods stood on rooftops all over Philadelphia.' },
  { title: 'Market Street', tip: 'A clue of 1 means the tallest rod is right at the front. A clue equal to the size of the grid means the rods rise in order, shortest first.', fact: 'Franklin refused to patent his inventions, like the lightning rod and the Franklin stove. He said people should share inventions freely. A very Enlightenment idea.' },
  { title: 'The whole city', tip: 'Six by six, few clues. Where the tallest rod can sit is the key: next to a 1 clue, or far from a high clue.', fact: 'Philadelphia in 1776 was the largest city in the thirteen colonies, with about 40,000 people, a library, a university, and dozens of printers and newspapers.' },
];
function seen(arr) { let m = 0, c = 0; for (const v of arr) if (v > m) { m = v; c++; } return c; }
let RC = {};
function rodStage(lv, idx) {
  const RODS = RC.levels || RODS0, RODS_TEXT = RC.text || RODS_TEXT0;
  return new Promise(resolve => {
    const T = RODS_TEXT[idx], N = lv.n, cl = lv.clues;
    const val = {}; let sel = null, hints = 0, done = false;
    H.openModal(`<div class="game-head"><h2>${RC.name || 'Franklin\'s Lightning Rods'} · ${T.title} (${idx + 1}/${RODS.length})</h2><div class="game-stats" id="gStats"></div><button class="gbtn exit-btn" id="skExit">✕ Leave</button></div>
      <div class="kk-wrap"><div class="sk-grid${RC.skin ? ' skin-' + RC.skin : ''}" id="skGrid" style="--n:${N + 2}"></div>
      <div class="kk-side"><div class="kk-pad" id="skPad">${Array.from({ length: N }, (_, i) => `<button class="gbtn" data-v="${i + 1}">${i + 1}</button>`).join('')}<button class="gbtn" data-v="0">⌫</button></div>
      <div class="kx-actions"><button class="gbtn" id="skHint">💡 Hint</button><button class="gbtn" id="skReset">↺ Clear</button></div></div></div>${tipBox('gTipText')}`);
    $('modal-card').classList.add('wide');
    const tip = t => $('gTipText').innerHTML = '<b>Astro:</b> ' + H.rich(t);
    tip(T.tip);
    const get = (r, c) => val[r + ',' + c] || 0;
    const rowArr = r => [...Array(N).keys()].map(c => get(r, c)), colArr = c => [...Array(N).keys()].map(r => get(r, c));
    function bad() {
      const b = new Set();
      for (let i = 0; i < N; i++) for (const [arr, key] of [[rowArr(i), j => i + ',' + j], [colArr(i), j => j + ',' + i]]) {
        const pos = {}; arr.forEach((v, j) => { if (v) { if (pos[v] !== undefined) { b.add(key(j)); b.add(key(pos[v])); } else pos[v] = j; } });
      }
      return b;
    }
    const clueOk = (side, i) => { const v = cl[side][i]; if (!v) return null; const arr = side === 'top' ? colArr(i) : side === 'bottom' ? colArr(i).reverse() : side === 'left' ? rowArr(i) : rowArr(i).reverse(); if (arr.some(x => !x)) return null; return seen(arr) === v; };
    function draw() {
      const B = bad(); let h = '';
      const clueCell = (side, i) => { const v = cl[side][i], ok = clueOk(side, i); return `<div class="sk-c clue${ok === true ? ' ok' : ok === false ? ' no' : ''}">${v || ''}</div>`; };
      h += '<div class="sk-c"></div>'; for (let c = 0; c < N; c++) h += clueCell('top', c); h += '<div class="sk-c"></div>';
      for (let r = 0; r < N; r++) {
        h += clueCell('left', r);
        for (let c = 0; c < N; c++) { const k = r + ',' + c, v = get(r, c); h += `<button class="sk-c w${sel === k ? ' sel' : ''}${B.has(k) ? ' bad' : ''}" data-k="${k}">${v ? `<i style="height:${18 + v * 60 / N}%"></i><b>${v}</b>` : ''}</button>`; }
        h += clueCell('right', r);
      }
      h += '<div class="sk-c"></div>'; for (let c = 0; c < N; c++) h += clueCell('bottom', c); h += '<div class="sk-c"></div>';
      $('skGrid').innerHTML = h;
      $('gStats').innerHTML = `${RC.unit || 'Rods'} ${Object.keys(val).length}/${N * N} · Hints ${hints}`;
      document.querySelectorAll('.sk-c.w').forEach(b => b.onclick = () => { if (done) return; sel = b.dataset.k; sfx.click(); draw(); });
    }
    function check() {
      if (Object.keys(val).length < N * N) return;
      const allClues = ['top', 'bottom', 'left', 'right'].every(s => [...Array(N).keys()].every(i => clueOk(s, i) !== false));
      if (bad().size || !allClues) { tip(`Every square is filled, but a row, column or clue does not work (shown in red).`); return; }
      done = true; sfx.right(); $('skGrid').classList.add('win'); tip(RC.win || 'Every rooftop is protected! Franklin would be pleased.');
      setTimeout(() => resolve({ stars: hints === 0 ? 3 : hints <= 2 ? 2 : 1, hints }), 1500);
    }
    function put(v) { if (done) return; if (!sel) { tip('Tap a square first.'); return; } if (v) val[sel] = v; else delete val[sel]; sfx.click(); draw(); check(); }
    $('skPad').querySelectorAll('button').forEach(b => b.onclick = () => put(+b.dataset.v));
    const onKey = e => { if (!$('skGrid')) { document.removeEventListener('keydown', onKey); return; } const n = +e.key; if (n >= 1 && n <= N) put(n); else if (e.key === 'Backspace' || e.key === '0') put(0); };
    document.addEventListener('keydown', onKey);
    $('skReset').onclick = () => { if (done) return; for (const k in val) delete val[k]; sfx.click(); draw(); };
    $('skHint').onclick = () => {
      if (done) return;
      let k = Object.keys(val).find(k => { const [r, c] = k.split(',').map(Number); return val[k] !== lv.sol[r][c]; });
      if (!k) { for (let r = 0; r < N && !k; r++) for (let c = 0; c < N && !k; c++) if (!val[r + ',' + c]) k = r + ',' + c; }
      if (!k) return;
      const [r, c] = k.split(',').map(Number); val[k] = lv.sol[r][c]; hints++; sel = k; sfx.talk(); tip(RC.hintMsg || 'Hint: I placed one rod for you.'); draw(); check();
    };
    $('skExit').onclick = () => { sfx.click(); document.removeEventListener('keydown', onKey); resolve({ exit: true }); };
    draw();
  });
}
export async function lightningRods(progress = null, cfg = {}) {
  RC = cfg; const RODS = cfg.levels || RODS0, RODS_TEXT = cfg.text || RODS_TEXT0;
  const results = progress && progress.results ? progress.results.slice() : [];
  for (let s = results.length; s < RODS.length; s++) {
    const r = await rodStage(RODS[s], s);
    if (r.exit) { H.closeModal(); return { exited: true, progress: { results } }; }
    results.push(r);
    await stageCard({ title: s < RODS.length - 1 ? (RC.done || 'The roofs are safe!') : (RC.last || 'The whole city is protected!'), stars: r.stars, lines: [`Hints: ${r.hints}`], astro: RODS_TEXT[s].fact, btn: s < RODS.length - 1 ? (RC.next || 'Next street ▸') : 'Continue' });
  }
  H.closeModal();
  return { stars: avgStars(results) };
}

/* ===================== COMMITTEES OF CORRESPONDENCE (Hashi engine) ===================== */
const POST = [{"w":6,"h":6,"islands":[[1,0,4],[1,2,5],[1,5,1],[3,2,2],[4,0,3],[4,3,3],[4,5,2]],"sol":[[[1,0],[4,0],2],[[1,0],[1,2],2],[[1,2],[3,2],2],[[1,2],[1,5],1],[[4,0],[4,3],1],[[4,3],[4,5],2]]},{"w":7,"h":7,"islands":[[1,0,3],[1,2,2],[1,5,1],[3,0,6],[3,2,3],[3,4,3],[6,0,2],[6,2,2],[6,4,5],[6,6,1]],"sol":[[[1,0],[3,0],2],[[1,0],[1,2],1],[[1,2],[1,5],1],[[3,0],[6,0],2],[[3,0],[3,2],2],[[3,2],[3,4],1],[[3,4],[6,4],2],[[6,2],[6,4],2],[[6,4],[6,6],1]]},{"w":8,"h":8,"islands":[[0,1,1],[0,3,2],[1,4,1],[1,7,2],[2,0,1],[2,3,2],[2,5,1],[5,0,3],[5,3,5],[5,5,5],[5,7,2],[7,1,1],[7,5,2]],"sol":[[[0,1],[0,3],1],[[0,3],[2,3],1],[[1,4],[1,7],1],[[1,7],[5,7],1],[[2,0],[5,0],1],[[2,3],[5,3],1],[[2,5],[5,5],1],[[5,0],[5,3],2],[[5,3],[5,5],2],[[5,5],[7,5],1],[[5,5],[5,7],1],[[7,1],[7,5],1]]}];
const POST_TEXT = [
  { title: 'New England', tip: 'Link every town with post roads. Each number says how many roads meet at that town. Roads run straight, never cross, and at most two join the same pair of towns. Every town must be connected.', fact: 'From 1772, Committees of Correspondence in each colony wrote to each other about British laws. They turned thirteen separate colonies into one network of resistance.' },
  { title: 'The middle colonies', tip: 'A town with a big number and few neighbors needs double roads. Start there.', fact: 'Riders like Paul Revere carried news between towns. After the Boston Tea Party in 1773, news reached Philadelphia within a week.' },
  { title: 'All thirteen colonies', tip: 'Thirteen towns, one network. Make sure no group of towns is cut off from the rest.', fact: 'Franklin had been Deputy Postmaster General for the colonies, and improved the post roads. In 1775 the Continental Congress made him its first Postmaster General.' },
];
export function committeesOfCorrespondence(progress = null) {
  return roadsBridges(progress, {
    levels: POST, text: POST_TEXT, name: 'Committees of Correspondence', done: 'The towns are linked!', next: 'Next region ▸', cls: '',
    side: '<p><b>Link every town.</b></p><p>Tap a town, then another in line with it. Tap the same pair again for a double road, and once more to remove it.</p><p>The number is how many roads meet at that town. Roads cannot cross. All towns must join into one network.</p>',
    straight: 'Post roads run straight here: pick a town in the same row or column.', inway: 'Another town is in the way.', cross: 'Roads cannot cross.',
    win: 'Every town is linked. The news can spread.', split: 'All the numbers match, but the network is split. Every town must connect to every other one.',
    fix: 'Hint: I fixed a road that was wrong.', build: 'Hint: I built one road for you.',
  });
}
