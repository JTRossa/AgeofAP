// Constantinople puzzles: the Hagia Sophia mosaic (sliding tiles; scrambles with the fewest possible moves
// found by search) and the Manor Fields (sudoku-style grids with a single solution). See tools/gen_constantinople.py.
import { sfx } from './audio.js';

const $ = id => document.getElementById(id);
let H = null;
export function initPuzzles6(helpers) { H = helpers; }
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
async function runStages(levels, stageFn, after, progress) {
  const results = progress && progress.results ? progress.results.slice() : [];
  for (let s = results.length; s < levels.length; s++) {
    const r = await stageFn(levels[s], s);
    if (r.exit) { H.closeModal(); return { exited: true, progress: { results } }; }
    results.push(r);
    await after(r, s);
  }
  H.closeModal();
  return { stars: avgStars(results) };
}

/* =========================================================
   THE HAGIA SOPHIA MOSAIC: slide the tiles back into place
   ========================================================= */
const TILES = [{"n": 3, "start": [0, 2, 4, 7, 3, 6, 1, 5, 8], "best": 20}, {"n": 3, "start": [5, 6, 4, 2, 0, 7, 8, 1, 3], "best": 24}, {"n": 4, "start": [1, 2, 6, 10, 5, 9, 3, 4, 13, 8, 0, 12, 14, 11, 7, 15], "best": 30}];
const MOSAIC_TEXT = [
  { title: 'The cross of victory', tip: 'Slide a tile into the gap by tapping it. Put the picture back together. The small picture shows what it should look like.', fact: 'Byzantine mosaics are made of thousands of tiny cubes of colored glass and stone. Gold cubes had real gold leaf sealed inside the glass, so the walls glowed in candlelight.' },
  { title: 'The peacock', tip: 'Solve the top row first, then the next. Leave the last row for the end.', fact: 'The peacock was a Christian symbol of eternal life, because people believed its flesh never decayed. Byzantine art mixed Roman traditions with Christian meanings.' },
  { title: 'The Great Church', tip: 'A 4 by 4 mosaic. Same method: top row, then the left column, then the rest. Patience!', fact: 'Hagia Sophia ("Holy Wisdom") was finished in 537 under Emperor Justinian. For almost a thousand years it was the largest church in the world.' },
];
function drawMosaic(k) {
  const S = 480, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d');
  const tess = (x, y, w, h, base, jitter = 18) => { const t = 12; for (let yy = y; yy < y + h; yy += t) for (let xx = x; xx < x + w; xx += t) { const j = (Math.sin(xx * 12.9 + yy * 78.2) * 43758.5) % 1; const col = shade(base, (Math.abs(j) - 0.5) * jitter); g.fillStyle = col; g.fillRect(xx + 1, yy + 1, t - 2, t - 2); } };
  g.fillStyle = '#2a1e12'; g.fillRect(0, 0, S, S);
  if (k === 0) {
    tess(0, 0, S, S, '#d9a521');
    tess(204, 48, 72, 384, '#1f3f8a'); tess(96, 156, 288, 72, '#1f3f8a');
    tess(216, 60, 48, 360, '#7a1f2a', 10); tess(108, 168, 264, 48, '#7a1f2a', 10);
    g.fillStyle = '#1b1b1b'; g.font = 'bold 54px Georgia'; g.textAlign = 'center';
    g.fillText('IC', 120, 110); g.fillText('XC', 360, 110); g.fillText('NI', 120, 330); g.fillText('KA', 360, 330);
  } else if (k === 1) {
    tess(0, 0, S, S, '#d9a521');
    for (let i = 0; i < 9; i++) { const a = Math.PI * (0.1 + i * 0.1); const x = 240 + Math.cos(a) * 190, y = 300 - Math.sin(a) * 190; g.fillStyle = '#1e7a5a'; g.beginPath(); g.ellipse(x, y, 34, 40, a, 0, Math.PI * 2); g.fill(); g.fillStyle = '#1f3f8a'; g.beginPath(); g.arc(x, y, 18, 0, Math.PI * 2); g.fill(); g.fillStyle = '#e8c040'; g.beginPath(); g.arc(x, y, 8, 0, Math.PI * 2); g.fill(); }
    g.fillStyle = '#1f5fa8'; g.beginPath(); g.ellipse(240, 330, 60, 90, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#1f5fa8'; g.fillRect(226, 170, 28, 100); g.beginPath(); g.arc(240, 165, 26, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(248, 160, 6, 0, Math.PI * 2); g.fill(); g.fillStyle = '#d9a521'; g.beginPath(); g.moveTo(262, 165); g.lineTo(290, 170); g.lineTo(262, 175); g.fill();
    for (let i = 0; i < 3; i++) { g.fillStyle = '#1e7a5a'; g.fillRect(232 + i * 8, 112 - i * 6, 4, 30); }
    g.fillStyle = '#7a1f2a'; g.fillRect(0, 430, S, 50);
  } else {
    tess(0, 0, S, S, '#3a6fb0', 12);
    for (let i = 0; i < 30; i++) { g.fillStyle = '#f2d36b'; g.beginPath(); g.arc((i * 97) % S, (i * 53) % 170 + 10, 4, 0, Math.PI * 2); g.fill(); }
    tess(60, 300, 360, 140, '#c9a27a', 10);
    g.fillStyle = '#b88a5a'; g.beginPath(); g.arc(240, 300, 130, Math.PI, 0); g.fill();
    g.fillStyle = '#9a6a3a'; g.beginPath(); g.arc(240, 300, 130, Math.PI, Math.PI * 1.08); g.fill();
    for (let i = 0; i < 14; i++) { g.fillStyle = '#ffe9a0'; g.fillRect(122 + i * 17, 280, 8, 16); }
    for (const x of [90, 330]) { g.fillStyle = '#a87a4a'; g.beginPath(); g.arc(x + 30, 330, 60, Math.PI, 0); g.fill(); }
    g.fillStyle = '#d9a521'; g.fillRect(234, 150, 12, 28); g.fillRect(226, 158, 28, 8);
    for (let i = 0; i < 8; i++) { g.fillStyle = '#4a2a1a'; g.fillRect(80 + i * 44, 380, 20, 40); }
    g.fillStyle = '#7a1f2a'; g.fillRect(0, 440, S, 40);
  }
  return c.toDataURL('image/png');
}
export function shade(hex, amt) { const n = parseInt(hex.slice(1), 16); const f = v => Math.max(0, Math.min(255, v + amt)); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; }
// cfg lets other cities reuse the engine: { levels, text, draw, name, done, next, intro, side }
export function mosaicSlide(progress = null, cfg = {}) {
  const C = { levels: TILES, text: MOSAIC_TEXT, draw: drawMosaic, name: 'Hagia Sophia Mosaic', done: 'The mosaic shines again!', next: 'Next mosaic ▸', side: 'Restore the mosaic.', ...cfg };
  return runStages(C.levels, (lv, i) => slideStage(lv, i, C), (r, s) => stageCard({ title: C.done, stars: r.stars, lines: [`Moves: ${r.moves} (fewest possible: ${C.levels[s].best})`], astro: C.text[s].fact, btn: s < C.levels.length - 1 ? C.next : 'Continue' }), progress);
}
function slideStage(lv, idx, C) {
  return new Promise(resolve => {
    const T = C.text[idx], n = lv.n, img = C.draw(idx);
    let st = lv.start.slice(), moves = 0, done = false;
    H.openModal(`<div class="game-head"><h2>${C.name} · ${T.title} (${idx + 1}/${C.levels.length})</h2><div class="game-stats" id="gStats"></div><button class="gbtn exit-btn" id="msExit">✕ Leave</button></div>
      <div class="ms-wrap"><div class="ms-board" id="msBoard" style="--n:${n}"></div>
      <div class="ms-side"><p><b>${C.side}</b></p><p>Tap a tile next to the gap to slide it.</p><img class="ms-prev" src="${img}" alt="The finished mosaic"><button class="gbtn" id="msReset">↺ Start again</button></div></div>${tipBox('gTipText')}`);
    $('modal-card').classList.add('wide');
    $('gTipText').innerHTML = '<b>Astro:</b> ' + H.rich(T.tip);
    const goal = [...Array(n * n - 1).keys()].map(i => i + 1).concat(0);
    function draw() {
      $('msBoard').innerHTML = st.map((v, i) => {
        if (!v) return `<div class="ms-gap${done ? ' fill' : ''}" style="${done ? `background-image:url(${img});background-position:100% 100%` : ''}"></div>`;
        const r = Math.floor((v - 1) / n), c = (v - 1) % n;
        return `<div class="ms-tile" data-i="${i}" style="background-image:url(${img});background-position:${c / (n - 1) * 100}% ${r / (n - 1) * 100}%"></div>`;
      }).join('');
      document.querySelectorAll('.ms-tile').forEach(el => el.onclick = () => tap(+el.dataset.i));
      $('gStats').textContent = `Moves ${moves} · Fewest ${lv.best}`;
    }
    function tap(i) {
      if (done) return; const z = st.indexOf(0);
      const zr = Math.floor(z / n), zc = z % n, r = Math.floor(i / n), c = i % n;
      if (Math.abs(zr - r) + Math.abs(zc - c) !== 1) { sfx.wrong(); return; }
      [st[z], st[i]] = [st[i], st[z]]; moves++; sfx.click(); 
      if (st.every((v, k) => v === goal[k])) {
        done = true; draw(); $('msBoard').classList.add('win'); sfx.right(); $('gTipText').innerHTML = '<b>Astro:</b> ' + (C.win || 'Restored! The gold catches the light again.');
        setTimeout(() => resolve({ stars: moves <= lv.best + 12 ? 3 : moves <= lv.best * 2 + 24 ? 2 : 1, moves }), 1500); return;
      }
      draw();
    }
    $('msReset').onclick = () => { if (done) return; st = lv.start.slice(); moves = 0; sfx.click(); draw(); };
    $('msExit').onclick = () => { sfx.click(); resolve({ exit: true }); };
    draw();
  });
}

/* =========================================================
   THE MANOR FIELDS: plan the strips so no crop repeats in a row, a column or a field
   ========================================================= */
const MANORS = [{"n": 4, "bh": 2, "bw": 2, "grid": ["0003", "0120", "2041", "1030"], "sol": ["4213", "3124", "2341", "1432"]}, {"n": 4, "bh": 2, "bw": 2, "grid": ["0000", "1004", "0000", "4031"], "sol": ["2413", "1324", "3142", "4231"]}, {"n": 6, "bh": 2, "bw": 3, "grid": ["020046", "030000", "001650", "600010", "060430", "300000"], "sol": ["125346", "436125", "241653", "653214", "562431", "314562"]}];
const CROPS4 = [['W', 'Wheat', '#e2b23a'], ['O', 'Oats', '#d9d08a'], ['B', 'Beans', '#6aa84a'], ['F', 'Fallow', '#a8907a']];
const CROPS6 = [['W', 'Wheat', '#e2b23a'], ['R', 'Rye', '#a8743a'], ['O', 'Oats', '#d9d08a'], ['Ba', 'Barley', '#c9b26a'], ['Be', 'Beans', '#6aa84a'], ['F', 'Fallow', '#a8907a']];
const MANOR_TEXT = [
  { title: 'The home farm', tip: 'Fill every strip. No crop may appear twice in the same row, the same column, or the same thick-bordered field. Pick a crop, then tap a strip. Tap a placed crop again to clear it.', fact: 'On a manor, peasants farmed long strips scattered across big open fields. Most were serfs: tied to the land, they owed the lord labor and a share of their harvest.' },
  { title: 'The lord\'s demesne', tip: 'Fewer clues this time. Look for a row, column or field with only one empty strip left.', fact: 'The three-field system rotated crops: one field for winter wheat or rye, one for spring oats, barley, peas or beans, and one left fallow to rest. It produced more food than the old two-field system.' },
  { title: 'The whole manor', tip: 'Six crops, six by six. Each field is 2 strips tall and 3 wide. Take it slowly: one wrong crop can spoil a whole row.', fact: 'Feudalism tied Europe together with promises: a lord gave land (a fief) to a vassal, who promised loyalty and military service in return. Serfs at the bottom fed everyone.' },
];
export function manorFields(progress = null, cfg = {}) {
  const C = { levels: MANORS, text: MANOR_TEXT, crops4: CROPS4, crops6: CROPS6, name: 'The Manor Fields', done: 'The fields are planned!', next: 'Next manor ▸', win: 'Every strip is planned. The lord will be pleased, and the peasants will eat.', where: 'row, column or field', ...cfg };
  return runStages(C.levels, (lv, i) => manorStage(lv, i, C), (r, s) => stageCard({ title: C.done, stars: r.stars, lines: [`Mistakes: ${r.mistakes} · Hints: ${r.hints}`], astro: C.text[s].fact, btn: s < C.levels.length - 1 ? C.next : 'Continue' }), progress);
}
function manorStage(lv, idx, C) {
  return new Promise(resolve => {
    const T = C.text[idx], N = lv.n, CR = N === 4 ? C.crops4 : C.crops6;
    const given = lv.grid.map(r => [...r].map(Number));
    const sol = lv.sol.map(r => [...r].map(Number));
    let g = given.map(r => r.slice()), sel = 1, mistakes = 0, hints = 0, done = false;
    H.openModal(`<div class="game-head"><h2>${C.name} · ${T.title} (${idx + 1}/${C.levels.length})</h2><div class="game-stats" id="gStats"></div><button class="gbtn exit-btn" id="mfExit">✕ Leave</button></div>
      <div class="mf-wrap"><div class="mf-grid" id="mfGrid" style="--n:${N}"></div>
      <div class="mf-side"><p><b>${C.choose || "Choose a crop:"}</b></p><div class="mf-pal" id="mfPal"></div><div class="kx-actions"><button class="gbtn" id="mfHint">💡 Hint</button><button class="gbtn" id="mfReset">↺ Reset</button></div></div></div>${tipBox('gTipText')}`);
    $('modal-card').classList.add('wide');
    const tip = t => $('gTipText').innerHTML = '<b>Astro:</b> ' + H.rich(t);
    tip(T.tip);
    const clash = (r, c) => { const v = g[r][c]; if (!v) return false; for (let k = 0; k < N; k++) { if (k !== c && g[r][k] === v) return true; if (k !== r && g[k][c] === v) return true; } const br = Math.floor(r / lv.bh) * lv.bh, bc = Math.floor(c / lv.bw) * lv.bw; for (let i = br; i < br + lv.bh; i++) for (let j = bc; j < bc + lv.bw; j++) if ((i !== r || j !== c) && g[i][j] === v) return true; return false; };
    function draw() {
      $('mfPal').innerHTML = CR.map(([s, name, col], i) => `<button class="mf-crop${sel === i + 1 ? ' sel' : ''}" data-v="${i + 1}" style="--col:${col}"><b>${s}</b><span>${name}</span></button>`).join('');
      document.querySelectorAll('.mf-crop').forEach(b => b.onclick = () => { sel = +b.dataset.v; sfx.click(); draw(); });
      let h = '';
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const v = g[r][c], cr = v ? CR[v - 1] : null;
        h += `<div class="mf-cell${given[r][c] ? ' given' : ''}${clash(r, c) ? ' bad' : ''}${(c + 1) % lv.bw === 0 && c < N - 1 ? ' br' : ''}${(r + 1) % lv.bh === 0 && r < N - 1 ? ' bb' : ''}" data-r="${r}" data-c="${c}" style="${cr ? `--col:${cr[2]}` : ''}">${cr ? `<b>${cr[0]}</b><span>${cr[1]}</span>` : ''}</div>`;
      }
      $('mfGrid').innerHTML = h;
      document.querySelectorAll('.mf-cell:not(.given)').forEach(el => el.onclick = () => place(+el.dataset.r, +el.dataset.c));
      $('gStats').textContent = `Mistakes ${mistakes} · Hints ${hints}`;
    }
    function place(r, c) {
      if (done) return;
      g[r][c] = g[r][c] === sel ? 0 : sel; sfx.click();
      if (g[r][c] && clash(r, c)) { mistakes++; sfx.wrong(); tip(`That ${CR[sel - 1][1].toLowerCase()} clashes with another in the same ${C.where} (shown in red).`); }
      draw(); check();
    }
    function check() {
      if (g.every((row, r) => row.every((v, c) => v && !clash(r, c)))) {
        done = true; sfx.right(); $('mfGrid').classList.add('win'); tip(C.win);
        const e = mistakes + hints * 2;
        setTimeout(() => resolve({ stars: e <= 1 ? 3 : e <= 4 ? 2 : 1, mistakes, hints }), 1400);
      }
    }
    $('mfHint').onclick = () => {
      if (done) return;
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (g[r][c] !== sol[r][c]) { g[r][c] = sol[r][c]; given[r][c] = 0; hints++; sfx.talk(); tip(`Hint: ${CR[sol[r][c] - 1][1]} goes in row ${r + 1}, column ${c + 1}.`); draw(); check(); return; }
    };
    $('mfReset').onclick = () => { if (done) return; g = given.map((r, i) => r.map((v, j) => lv.grid[i][j] !== '0' ? v : 0)); sfx.click(); draw(); };
    $('mfExit').onclick = () => { sfx.click(); resolve({ exit: true }); };
    draw();
  });
}
