// Moscow puzzles: Shave the Boyars (new: Hitori; tools/gen_moscow.py checks each grid has exactly one solution)
// and Forts of Siberia (the Agra Tents engine).
import { sfx } from './audio.js';
import { emperorCamp } from './puzzles14.js';

const $ = id => document.getElementById(id);
let H = null;
export function initPuzzles16(helpers) { H = helpers; }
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

/* ===================== SHAVE THE BOYARS (Hitori) ===================== */
const HIT0 = [{"n": 5, "grid": [[4, 4, 1, 5, 2], [5, 3, 4, 1, 5], [1, 3, 2, 4, 5], [4, 4, 3, 2, 4], [5, 1, 5, 3, 4]], "sol": [[0, 0], [1, 1], [1, 4], [3, 1], [3, 4], [4, 0]]}, {"n": 6, "grid": [[6, 3, 5, 1, 2, 4], [3, 5, 2, 4, 2, 3], [3, 6, 6, 5, 4, 6], [4, 6, 6, 3, 5, 5], [6, 4, 4, 6, 5, 1], [5, 1, 4, 2, 4, 6]], "sol": [[1, 0], [1, 4], [2, 2], [2, 5], [3, 1], [3, 4], [4, 0], [4, 2], [5, 4]]}, {"n": 8, "grid": [[4, 8, 5, 2, 7, 6, 2, 1], [1, 1, 2, 3, 8, 5, 4, 3], [1, 6, 3, 4, 3, 5, 2, 7], [7, 2, 2, 3, 5, 4, 7, 6], [6, 4, 7, 8, 3, 4, 2, 5], [2, 4, 6, 7, 2, 8, 1, 4], [3, 7, 8, 5, 6, 2, 1, 8], [7, 7, 8, 1, 4, 2, 6, 7]], "sol": [[0, 6], [1, 0], [1, 3], [1, 5], [2, 4], [2, 6], [3, 0], [3, 2], [4, 5], [5, 1], [5, 4], [5, 6], [6, 2], [7, 1], [7, 5], [7, 7]]}];
const HIT_TEXT0 = [
  { title: 'The first beards', tip: 'Each square is a bearded boyar with a number. Shave (shade) squares so that no number appears twice in any row or column. Two shaved squares can never touch side by side. All the unshaved squares must stay connected. Tap once to shave, twice to mark "keep", three times to clear.', fact: 'In 1698 Peter the Great came back from western Europe and personally cut off the beards of his nobles, the boyars. Then he made beards a taxed luxury: men who kept them had to buy a token every year.' },
  { title: 'The boyar council', tip: 'If a number has two copies next to each other in a row, one of them must be shaved, so the squares beside the pair can often be kept. And every square next to a shaved one must be kept.', fact: 'The boyars were the old Russian nobility. Peter cut their power and promoted men for service and talent, using a Table of Ranks (1722) open even to commoners.' },
  { title: 'The whole court', tip: 'Eight by eight. Keep checking that the unshaved squares still join up. A shaved square that cuts off a corner is never allowed.', fact: 'Peter also ordered nobles to wear western clothes, opened schools of navigation and maths, and in 1703 founded a new capital on the Baltic: Saint Petersburg, his "window on Europe".' },
];
let HC = {};
function hitStage(lv, idx) {
  const HIT = HC.levels || HIT0, HIT_TEXT = HC.text || HIT_TEXT0, MARK = HC.mark || '✂';
  return new Promise(resolve => {
    const T = HIT_TEXT[idx], N = lv.n, g = lv.grid, sol = new Set(lv.sol.map(([r, c]) => r + ',' + c));
    const st = {}; let hints = 0, done = false;   // 1 shaved, 2 kept
    H.openModal(`<div class="game-head"><h2>${HC.name || 'Shave the Boyars'} · ${T.title} (${idx + 1}/${HIT.length})</h2><div class="game-stats" id="gStats"></div><button class="gbtn exit-btn" id="htExit">✕ Leave</button></div>
      <div class="ht-wrap"><div class="ht-grid" id="htGrid" style="--n:${N}"></div>
      <div class="ht-side"><ul class="cv-legend"><li><span class="cv-k ht-k">${HC.icon || '🧔'}</span> ${HC.itemName || 'Boyar (number)'}</li><li><span class="cv-k ht-k s">${MARK}</span> ${HC.shadeName || 'Shaved (1 tap)'}</li><li><span class="cv-k ht-k k">○</span> Keep (2 taps)</li></ul>
      <div class="kx-actions"><button class="gbtn" id="htHint">💡 Hint</button><button class="gbtn" id="htReset">↺ Clear</button></div></div></div>${tipBox('gTipText')}`);
    $('modal-card').classList.add('wide');
    const tip = t => $('gTipText').innerHTML = '<b>Astro:</b> ' + H.rich(t);
    tip(T.tip);
    const sh = (r, c) => st[r + ',' + c] === 1;
    function bad() {
      const b = new Set();
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        if (sh(r, c) && ((r + 1 < N && sh(r + 1, c)) || (c + 1 < N && sh(r, c + 1)))) { b.add(r + ',' + c); b.add((r + 1 < N && sh(r + 1, c) ? (r + 1) + ',' + c : r + ',' + (c + 1))); }
        if (!sh(r, c) && st[r + ',' + c] === 2) {
          for (let k = 0; k < N; k++) { if (k !== c && !sh(r, k) && st[r + ',' + k] === 2 && g[r][k] === g[r][c]) b.add(r + ',' + c); if (k !== r && !sh(k, c) && st[k + ',' + c] === 2 && g[k][c] === g[r][c]) b.add(r + ',' + c); }
        }
      }
      return b;
    }
    function connected() {
      const cells = []; for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (!sh(r, c)) cells.push([r, c]);
      const seen = new Set([cells[0].join(',')]), q = [cells[0]];
      while (q.length) { const [r, c] = q.pop(); for (const [a, b] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) { const k = a + ',' + b; if (a >= 0 && a < N && b >= 0 && b < N && !sh(a, b) && !seen.has(k)) { seen.add(k); q.push([a, b]); } } }
      return seen.size === cells.length;
    }
    function draw() {
      const B = bad(); let h = '';
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) { const k = r + ',' + c; h += `<button class="ht-c${st[k] === 1 ? ' s' : st[k] === 2 ? ' k' : ''}${B.has(k) ? ' bad' : ''}" data-k="${k}">${st[k] === 1 ? `<small>${g[r][c]}</small>${MARK}` : g[r][c]}</button>`; }
      $('htGrid').innerHTML = h;
      $('gStats').innerHTML = `Shaved ${Object.values(st).filter(v => v === 1).length} · Hints ${hints}`;
      document.querySelectorAll('.ht-c').forEach(b => b.onclick = () => { if (done) return; const k = b.dataset.k; st[k] = ((st[k] || 0) + 1) % 3; if (!st[k]) delete st[k]; sfx.click(); draw(); check(); });
    }
    function check() {
      // solved when no unshaved duplicates in any line, no touching shaves, and connected
      for (let r = 0; r < N; r++) { const seen = new Set(); for (let c = 0; c < N; c++) if (!sh(r, c)) { if (seen.has(g[r][c])) return; seen.add(g[r][c]); } }
      for (let c = 0; c < N; c++) { const seen = new Set(); for (let r = 0; r < N; r++) if (!sh(r, c)) { if (seen.has(g[r][c])) return; seen.add(g[r][c]); } }
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (sh(r, c) && ((r + 1 < N && sh(r + 1, c)) || (c + 1 < N && sh(r, c + 1)))) { tip(`No repeated numbers now, but two ${HC.shadedWord || 'shaved'} squares are touching (shown in red).`); return; }
      if (!connected()) { tip(HC.split || 'No repeated numbers, but the unshaved boyars are cut into separate groups. They must all join up.'); return; }
      done = true; sfx.right(); $('htGrid').classList.add('win'); tip(HC.win || 'Every boyar is unique, and the court is modern! Peter laughs.');
      setTimeout(() => resolve({ stars: hints === 0 ? 3 : hints <= 2 ? 2 : 1, hints }), 1500);
    }
    $('htReset').onclick = () => { if (done) return; for (const k in st) delete st[k]; sfx.click(); draw(); };
    $('htHint').onclick = () => {
      if (done) return;
      hints++; sfx.talk();
      const wrong = Object.keys(st).find(k => (st[k] === 1) !== sol.has(k) && (st[k] === 1 || sol.has(k)));
      if (wrong) { st[wrong] = sol.has(wrong) ? 1 : 2; tip('Hint: I fixed a square that was wrong.'); draw(); check(); return; }
      const miss = [...sol].find(k => st[k] !== 1);
      if (miss) { st[miss] = 1; tip(HC.hintMsg || 'Hint: I shaved one boyar for you.'); draw(); check(); }
    };
    $('htExit').onclick = () => { sfx.click(); resolve({ exit: true }); };
    draw();
  });
}
export async function shaveBoyars(progress = null, cfg = {}) {
  HC = cfg; const HIT = cfg.levels || HIT0, HIT_TEXT = cfg.text || HIT_TEXT0;
  const results = progress && progress.results ? progress.results.slice() : [];
  for (let s = results.length; s < HIT.length; s++) {
    const r = await hitStage(HIT[s], s);
    if (r.exit) { H.closeModal(); return { exited: true, progress: { results } }; }
    results.push(r);
    await stageCard({ title: s < HIT.length - 1 ? (HC.done || 'Clean-shaven!') : (HC.last || 'A modern court!'), stars: r.stars, lines: [`Hints: ${r.hints}`], astro: HIT_TEXT[s].fact, btn: s < HIT.length - 1 ? (HC.next || 'Next room ▸') : 'Continue' });
  }
  H.closeModal();
  return { stars: avgStars(results) };
}

/* ===================== FORTS OF SIBERIA (Tents engine) ===================== */
const FORTS = [{"n": 6, "trees": [[0, 4], [1, 1], [1, 3], [3, 1], [3, 4], [5, 0], [5, 5]], "rows": [2, 1, 1, 1, 1, 1], "cols": [1, 1, 1, 1, 1, 2], "sol": [[0, 3], [0, 5], [1, 0], [2, 4], [3, 2], [4, 5], [5, 1]]}, {"n": 8, "trees": [[0, 6], [1, 2], [2, 2], [2, 6], [3, 7], [4, 1], [5, 3], [5, 6], [5, 7], [6, 0], [7, 2]], "rows": [1, 1, 3, 1, 1, 3, 0, 1], "cols": [1, 2, 1, 2, 0, 2, 0, 3], "sol": [[0, 7], [1, 1], [2, 3], [2, 5], [2, 7], [3, 1], [4, 7], [5, 0], [5, 2], [5, 5], [7, 3]]}, {"n": 10, "trees": [[1, 1], [1, 5], [1, 9], [2, 3], [2, 6], [2, 9], [3, 0], [3, 4], [4, 7], [5, 0], [7, 1], [7, 5], [7, 8], [8, 6], [9, 2], [9, 4], [9, 8]], "rows": [3, 0, 3, 1, 2, 1, 2, 1, 2, 2], "cols": [1, 3, 2, 1, 1, 3, 1, 0, 4, 1], "sol": [[0, 1], [0, 5], [0, 9], [2, 0], [2, 2], [2, 8], [3, 6], [4, 4], [4, 8], [5, 1], [6, 5], [6, 8], [7, 2], [8, 5], [8, 8], [9, 1], [9, 3]]}];
const FORT_TEXT = [
  { title: 'The Ob river', tip: 'Build one wooden fort (ostrog) beside each trapping ground (up, down, left or right). Forts never touch, not even at the corners. The numbers count forts in each row and column.', fact: 'Russian expansion across Siberia was driven by furs, "soft gold". Cossacks built small wooden forts along the rivers and moved east, reaching the Pacific by 1639.' },
  { title: 'The Yenisei', tip: 'Rows and columns with 0 are empty: mark them first. Then look for trapping grounds with only one free side.', fact: 'Siberian peoples like the Khanty, Evenks and Yakuts were forced to pay a tribute in furs, the yasak. Cossacks took hostages to make sure they paid. Many were killed, and many died of diseases like smallpox.' },
  { title: 'To the Pacific', tip: 'Ten by ten. Mark empty land around every fort as you go.', fact: 'By 1700 Russia stretched from Poland to the Pacific: the largest country in the world, then and now. Its expansion clashed with the Qing at the Amur river, settled at Nerchinsk in 1689.' },
];
export function siberianForts(progress = null) {
  return emperorCamp(progress, { levels: FORTS, text: FORT_TEXT, name: 'Forts of Siberia', treeIc: '🦊', treeName: 'Fur trapping ground', tentIc: '🏰', tentName: 'Fort', statLabel: 'Forts', blankName: 'Open land', win: 'Every trapping ground has its fort. The furs can flow to Moscow.', wrong: 'The right number of forts, but some are in the wrong places.', hintOff: 'Hint: I removed a fort that does not belong.', hintOn: 'Hint: I built one fort for you.', next: 'The river is claimed!', done: 'Russia reaches the Pacific!', btn: 'Next river ▸' });
}
