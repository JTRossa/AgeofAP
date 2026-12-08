// Agra puzzles: The Emperor's Camp (new: Tents; tools/gen_agra.py checks every camp has exactly one solution)
// and Akbar's House of Worship (the Manor Fields sudoku engine, seating scholars of different faiths).
import { sfx } from './audio.js';
import { manorFields } from './puzzles6.js';

const $ = id => document.getElementById(id);
let H = null;
export function initPuzzles14(helpers) { H = helpers; }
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

/* ===================== THE EMPEROR'S CAMP (Tents) ===================== */
const TENTS = [{"n": 6, "trees": [[0, 3], [1, 5], [2, 1], [2, 4], [4, 2], [5, 1], [5, 3]], "rows": [1, 1, 0, 2, 0, 3], "cols": [1, 1, 2, 0, 3, 0], "sol": [[0, 2], [1, 4], [3, 1], [3, 4], [5, 0], [5, 2], [5, 4]]}, {"n": 8, "trees": [[0, 0], [1, 2], [1, 5], [1, 6], [3, 2], [3, 6], [5, 1], [5, 4], [6, 5], [7, 1], [7, 3], [7, 7]], "rows": [2, 2, 0, 1, 2, 1, 2, 2], "cols": [3, 1, 1, 1, 1, 2, 1, 2], "sol": [[0, 2], [0, 5], [1, 0], [1, 7], [3, 1], [4, 4], [4, 6], [5, 0], [6, 3], [6, 7], [7, 0], [7, 5]]}, {"n": 10, "trees": [[0, 1], [0, 8], [2, 2], [2, 5], [3, 7], [4, 1], [4, 3], [4, 7], [5, 8], [6, 7], [7, 3], [7, 5], [8, 0], [8, 6], [9, 2], [9, 5], [9, 7], [9, 9]], "rows": [1, 1, 2, 1, 3, 1, 1, 4, 0, 4], "cols": [1, 3, 2, 0, 4, 0, 3, 1, 3, 1], "sol": [[0, 9], [1, 1], [2, 4], [2, 7], [3, 2], [4, 4], [4, 6], [4, 8], [5, 1], [6, 8], [7, 0], [7, 2], [7, 4], [7, 6], [9, 1], [9, 4], [9, 6], [9, 8]]}];
const TENT_TEXT = [
  { title: 'A hunting camp', tip: 'Pitch one tent beside each shade tree (up, down, left or right of it). Tents must never touch each other, not even at the corners. The numbers show how many tents go in each row and column. Tap a square: once for a tent, twice for grass (empty), three times to clear.', fact: 'Mughal emperors spent much of their reigns on the move, with a camp of tents that could hold over 100,000 people. Moving the court let the emperor watch over his nobles and provinces.' },
  { title: 'The army camp', tip: 'Rows and columns with a 0: fill them with grass first. Then look for trees with only one free side.', fact: 'Mughal nobles, called mansabdars, held ranks that set how many soldiers and horses they had to bring to the emperor\'s army. In return they got the right to collect taxes from lands called jagirs.' },
  { title: 'The emperor\'s great camp', tip: 'Ten by ten, eighteen trees. Mark grass on every square that touches a tent. If you get stuck, ask for a hint.', fact: 'Zamindars, local landholders, collected land taxes from farmers for the empire and kept a share. Under Akbar, taxes were based on careful surveys of land and harvests, set at about a third of the crop.' },
];
function tentStage(lv, idx, C) {
  return new Promise(resolve => {
    const T = C.text[idx], N = lv.n;
    const tree = new Set(lv.trees.map(([r, c]) => r + ',' + c)), sol = new Set(lv.sol.map(([r, c]) => r + ',' + c));
    const st = {}; let hints = 0, done = false;   // st[k] = 1 tent, 2 grass
    H.openModal(`<div class="game-head"><h2>${C.name} · ${T.title} (${idx + 1}/${C.levels.length})</h2><div class="game-stats" id="gStats"></div><button class="gbtn exit-btn" id="tnExit">✕ Leave</button></div>
      <div class="tn-wrap"><div class="tn-grid" id="tnGrid" style="--n:${N + 1}"></div>
      <div class="tn-side"><ul class="cv-legend"><li><span class="cv-k">${C.treeIc}</span> ${C.treeName}</li><li><span class="cv-k">${C.tentIc}</span> ${C.tentName} (1 tap)</li><li><span class="cv-k tn-k">·</span> ${C.blankName || 'Grass'} (2 taps)</li></ul>
      <div class="kx-actions"><button class="gbtn" id="tnHint">💡 Hint</button><button class="gbtn" id="tnReset">↺ Clear</button></div></div></div>${tipBox('gTipText')}`);
    $('modal-card').classList.add('wide');
    const tip = t => $('gTipText').innerHTML = '<b>Astro:</b> ' + H.rich(t);
    tip(T.tip);
    const tents = () => Object.keys(st).filter(k => st[k] === 1);
    function draw() {
      const tl = tents(), touch = new Set();
      tl.forEach(k => { const [r, c] = k.split(',').map(Number); for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) if ((dr || dc) && st[(r + dr) + ',' + (c + dc)] === 1) touch.add(k); });
      const rc = Array(N).fill(0), cc = Array(N).fill(0); tl.forEach(k => { const [r, c] = k.split(',').map(Number); rc[r]++; cc[c]++; });
      let h = '<div class="tn-n"></div>' + lv.cols.map((v, c) => `<div class="tn-n${cc[c] === v ? ' ok' : cc[c] > v ? ' over' : ''}">${v}</div>`).join('');
      for (let r = 0; r < N; r++) {
        h += `<div class="tn-n${rc[r] === lv.rows[r] ? ' ok' : rc[r] > lv.rows[r] ? ' over' : ''}">${lv.rows[r]}</div>`;
        for (let c = 0; c < N; c++) { const k = r + ',' + c; h += tree.has(k) ? `<div class="tn-c tree">${C.treeIc}</div>` : `<button class="tn-c${st[k] === 1 ? ' tent' : st[k] === 2 ? ' grass' : ''}${touch.has(k) ? ' bad' : ''}" data-k="${k}">${st[k] === 1 ? C.tentIc : st[k] === 2 ? '·' : ''}</button>`; }
      }
      $('tnGrid').innerHTML = h;
      $('gStats').innerHTML = `${C.statLabel || 'Tents'} ${tl.length}/${lv.trees.length} · Hints ${hints}`;
      document.querySelectorAll('.tn-c[data-k]').forEach(b => b.onclick = () => { if (done) return; const k = b.dataset.k; st[k] = ((st[k] || 0) + 1) % 3; if (!st[k]) delete st[k]; sfx.click(); draw(); check(); });
    }
    function check() {
      const tl = tents(); if (tl.length !== sol.size) return;
      if (tl.every(k => sol.has(k))) { done = true; sfx.right(); $('tnGrid').classList.add('win'); tip(C.win); setTimeout(() => resolve({ stars: hints === 0 ? 3 : hints <= 2 ? 2 : 1, hints }), 1500); }
      else tip(C.wrong);
    }
    $('tnReset').onclick = () => { if (done) return; for (const k in st) delete st[k]; sfx.click(); draw(); };
    $('tnHint').onclick = () => {
      if (done) return;
      const wrong = tents().find(k => !sol.has(k));
      hints++; sfx.talk();
      if (wrong) { delete st[wrong]; tip(C.hintOff); draw(); return; }
      const miss = [...sol].find(k => st[k] !== 1);
      if (miss) { st[miss] = 1; tip(C.hintOn); draw(); check(); }
    };
    $('tnExit').onclick = () => { sfx.click(); resolve({ exit: true }); };
    draw();
  });
}
export async function emperorCamp(progress = null, cfg = {}) {
  const C = { levels: TENTS, text: TENT_TEXT, name: 'The Emperor\'s Camp', treeIc: '🌳', treeName: 'Shade tree', tentIc: '⛺', tentName: 'Tent', win: 'The camp is pitched! Every tree has its tent, and no tents touch.', wrong: 'The right number of tents, but some are in the wrong places. Check that every tree has its own tent and that no tents touch.', hintOff: 'Hint: I took down a tent that does not belong.', hintOn: 'Hint: I pitched one tent for you.', next: 'The camp is ready!', done: 'The emperor can march!', btn: 'Next camp ▸', ...cfg };
  const results = progress && progress.results ? progress.results.slice() : [];
  for (let s = results.length; s < C.levels.length; s++) {
    const r = await tentStage(C.levels[s], s, C);
    if (r.exit) { H.closeModal(); return { exited: true, progress: { results } }; }
    results.push(r);
    await stageCard({ title: s < C.levels.length - 1 ? C.next : C.done, stars: r.stars, lines: [`Hints: ${r.hints}`], astro: C.text[s].fact, btn: s < C.levels.length - 1 ? C.btn : 'Continue' });
  }
  H.closeModal();
  return { stars: avgStars(results) };
}

/* ===================== AKBAR'S HOUSE OF WORSHIP (sudoku engine) ===================== */
const HALLS = [{"n": 4, "bh": 2, "bw": 2, "grid": ["1003", "0000", "0034", "3402"], "sol": ["1243", "4321", "2134", "3412"]}, {"n": 6, "bh": 2, "bw": 3, "grid": ["054100", "200460", "510003", "000010", "060020", "020054"], "sol": ["654132", "231465", "516243", "342516", "465321", "123654"]}, {"n": 6, "bh": 2, "bw": 3, "grid": ["405020", "003010", "000340", "000100", "006501", "000060"], "sol": ["415623", "623415", "152346", "364152", "246531", "531264"]}];
const HALL_TEXT = [
  { title: 'The first debate', tip: 'Seat the scholars so that each row, each column and each marked section has one scholar of every faith. Choose a faith, then tap a seat. Some seats are already taken.', fact: 'In 1575 Emperor Akbar built the Ibadat Khana, the House of Worship, at Fatehpur Sikri. Sunni and Shia scholars, Hindus, Jains, Zoroastrians and Jesuit priests debated there in front of him.' },
  { title: 'Six faiths', tip: 'Six faiths now, in sections of two rows by three columns. Look for a row or section with only one empty seat.', fact: 'Akbar ended the jizya tax on non-Muslims in 1564 and married Hindu Rajput princesses. His policy was called sulh-i kul, "peace with all". It helped a Muslim minority rule a mostly Hindu land.' },
  { title: 'The great assembly', tip: 'Fewer seats are taken this time. Work back and forth between rows, columns and sections.', fact: 'Later emperors were less tolerant. Aurangzeb (ruled 1658 to 1707) brought back the jizya and destroyed some Hindu temples. Many historians think this weakened loyalty to the empire.' },
];
const FAITH4 = [['☪', 'Muslim', '#2f8a4a'], ['ॐ', 'Hindu', '#e07a2a'], ['✝', 'Christian', '#2e6fb5'], ['✋', 'Jain', '#c8a020']];
const FAITH6 = [['☪', 'Muslim', '#2f8a4a'], ['ॐ', 'Hindu', '#e07a2a'], ['✝', 'Christian', '#2e6fb5'], ['✋', 'Jain', '#c8a020'], ['🔥', 'Zoroastrian', '#a8281c'], ['☬', 'Sikh', '#2a4a8a']];
export function akbarHall(progress = null) {
  return manorFields(progress, { levels: HALLS, text: HALL_TEXT, crops4: FAITH4, crops6: FAITH6, name: 'Akbar\'s House of Worship', done: 'The debate can begin!', next: 'Next assembly ▸', win: 'Every seat is filled, and every faith is heard. Akbar listens.', where: 'row, column or section', choose: 'Choose a faith:' });
}
