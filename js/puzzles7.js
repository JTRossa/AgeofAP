// Samarkand puzzles: Pack the Caravan (a knapsack puzzle with a single best load, tools/gen_level2.py)
// and the Blue Tiles of Samarkand (reuses the sliding-tile engine with new pictures).
import { sfx } from './audio.js';
import { mosaicSlide, shade } from './puzzles6.js';

const $ = id => document.getElementById(id);
let H = null;
export function initPuzzles7(helpers) { H = helpers; }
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
   PACK THE CARAVAN: the most profit your camels can carry
   ========================================================= */
const KNAP = [{"cap": 10, "items": [["Iron pots", "🍳", 3, 5], ["Furs", "🦊", 2, 4], ["Porcelain", "🏺", 4, 9], ["Saffron", "🌼", 6, 34], ["Lapis lazuli", "💎", 1, 5], ["Carpets", "🧶", 4, 5]], "best": 44, "sol": [0, 3, 4]}, {"cap": 14, "items": [["Paper", "📜", 4, 7], ["Glassware", "🍶", 4, 9], ["Musk", "🦌", 6, 38], ["Furs", "🦊", 2, 7], ["Lapis lazuli", "💎", 3, 16], ["Carpets", "🧶", 5, 10], ["Indigo", "🔵", 3, 11], ["Jade", "🟢", 4, 17]], "best": 72, "sol": [2, 3, 4, 6]}, {"cap": 18, "items": [["Paper", "📜", 3, 8], ["Indigo", "🔵", 4, 11], ["Pepper", "🌶️", 4, 14], ["Glassware", "🍶", 2, 5], ["Carpets", "🧶", 6, 8], ["Musk", "🦌", 4, 26], ["Rhubarb root", "🌿", 5, 14], ["Iron pots", "🍳", 6, 7], ["Saffron", "🌼", 2, 13], ["Jade", "🟢", 2, 7]], "best": 76, "sol": [1, 2, 3, 5, 8, 9]}];
const KNAP_TEXT = [
  { title: 'Two camels to Herat', tip: 'Your camels can carry a limited number of loads. Tap goods to load or unload them. Find the load that earns exactly the best possible profit, then depart.', fact: 'Merchants on the Silk Roads rarely traveled the whole route. Goods passed from trader to trader, city to city, with a profit taken at every stop.' },
  { title: 'Four camels to Tabriz', tip: 'Heavy, cheap goods fill your camels fast. Compare value per load, but careful: the best load is not always the obvious one.', fact: 'This is why the Silk Roads mostly carried luxury goods like silk, spices, musk and gems: they were light and valuable enough to be worth the long, dangerous journey.' },
  { title: 'The great caravan to Sultaniyya', tip: 'Ten kinds of goods, eighteen loads. Try a load, see the profit, swap one thing, try again.', fact: 'Caravanserais, inns spaced about a day apart, let caravans rest safely. Rulers built them because trade meant taxes.' },
];
const KNAP_CFG = { name: 'Pack the Caravan', done: 'The caravan sets out!', next: null, over: 'The camels cannot carry that much. Unload something first.', win: 'The best possible load! Your caravan leaves Samarkand with a fortune on its back.', unit: 'silver' };
export function packCaravan(progress = null, cfg = {}) {
  const C = { ...KNAP_CFG, levels: KNAP, text: KNAP_TEXT, ...cfg };
  return runStages(C.levels, (lv, i) => knapStage(lv, i, C), (r, s) => stageCard({ title: C.done, stars: r.stars, lines: [`${C.triesLabel || 'Departures tried'}: ${r.tries} · Hints: ${r.hints}`], astro: C.text[s].fact, btn: s < C.levels.length - 1 ? (C.next || 'Next caravan ▸') : 'Continue' }), progress);
}
function knapStage(lv, idx, C) {
  return new Promise(resolve => {
    const T = C.text[idx]; const sol = new Set(lv.sol);
    let sel = new Set(), tries = 0, hints = 0, done = false;
    H.openModal(`<div class="game-head"><h2>${C.name} · ${T.title} (${idx + 1}/${C.levels.length})</h2><div class="game-stats" id="gStats"></div><button class="gbtn exit-btn" id="kpExit">✕ Leave</button></div>
      <div class="kp-top"><div class="kp-load" id="kpLoad"></div><div class="kp-val" id="kpVal"></div></div>
      <div class="kp-goods" id="kpGoods"></div>
      <div class="kx-actions" style="justify-content:center"><button class="gbtn go" id="kpGo">${C.go || '🐪 Depart!'}</button><button class="gbtn" id="kpHint">💡 Hint</button><button class="gbtn" id="kpReset">↺ Unload all</button></div>${tipBox('gTipText')}`);
    $('modal-card').classList.add('wide');
    const tip = t => $('gTipText').innerHTML = '<b>Astro:</b> ' + H.rich(t);
    tip(T.tip);
    const W = () => [...sel].reduce((a, i) => a + lv.items[i][2], 0), V = () => [...sel].reduce((a, i) => a + lv.items[i][3], 0);
    function draw() {
      const w = W();
      $('kpLoad').innerHTML = `<b>${C.loads || 'Loads'}: ${w} / ${lv.cap}</b><div class="kp-bar">${Array.from({ length: lv.cap }, (_, i) => `<span class="${i < w ? 'on' : ''}"></span>`).join('')}</div>`;
      $('kpVal').innerHTML = `Profit: <b>${V()}</b> ${C.unit}<br><small>Best possible: ${lv.best}</small>`;
      $('kpGoods').innerHTML = lv.items.map(([n, ic, wt, v], i) => { const on = sel.has(i), can = on || w + wt <= lv.cap; return `<button class="kp-good${on ? ' on' : ''}${can ? '' : ' no'}" data-i="${i}"><span class="kp-ic">${ic}</span><b>${n}</b><small>${wt} ${C.item || 'load'}${wt > 1 ? 's' : ''} · ${v} ${C.unit}</small></button>`; }).join('');
      document.querySelectorAll('.kp-good').forEach(b => b.onclick = () => toggle(+b.dataset.i));
      $('gStats').textContent = `Tries ${tries} · Hints ${hints}`;
    }
    function toggle(i) {
      if (done) return;
      if (sel.has(i)) sel.delete(i); else { if (W() + lv.items[i][2] > lv.cap) { sfx.wrong(); tip(C.over); return; } sel.add(i); }
      sfx.click(); draw();
    }
    $('kpGo').onclick = () => {
      if (done) return; tries++;
      if (V() === lv.best) {
        done = true; sfx.right(); tip(C.win); draw();
        const e = tries - 1 + hints * 2; setTimeout(() => resolve({ stars: e <= 0 ? 3 : e <= 3 ? 2 : 1, tries, hints }), 1300);
      } else { sfx.wrong(); tip(`This load earns ${V()} ${C.unit}. A better load exists (${lv.best}). Swap something and try again.`); draw(); }
    };
    $('kpHint').onclick = () => {
      if (done) return;
      const wrongIn = [...sel].find(i => !sol.has(i));
      if (wrongIn !== undefined) { sel.delete(wrongIn); hints++; tip(`Hint: leave the ${lv.items[wrongIn][0].toLowerCase()} behind.`); }
      else { const need = lv.sol.find(i => !sel.has(i)); if (need === undefined) return; sel.add(need); hints++; tip(`Hint: the best load includes ${lv.items[need][0].toLowerCase()}.`); }
      sfx.talk(); draw();
    };
    $('kpReset').onclick = () => { if (done) return; sel.clear(); sfx.click(); draw(); };
    $('kpExit').onclick = () => { sfx.click(); resolve({ exit: true }); };
    draw();
  });
}

/* =========================================================
   THE BLUE TILES OF SAMARKAND (sliding tiles)
   ========================================================= */
const TILES = [{"n": 3, "start": [1, 2, 5, 6, 4, 8, 7, 3, 0], "best": 22}, {"n": 3, "start": [6, 4, 7, 5, 0, 8, 3, 1, 2], "best": 28}, {"n": 4, "start": [1, 4, 6, 7, 5, 10, 8, 0, 13, 9, 3, 15, 14, 11, 2, 12], "best": 28}];
const TILE_TEXT = [
  { title: 'The star pattern', tip: 'The tiles fell from the portal during the dust storm. Tap a tile next to the gap to slide it. The small picture shows the finished pattern.', fact: 'Timurid builders covered their buildings in glazed tiles: turquoise and lapis blue, with star patterns based on geometry. Islamic art often avoided pictures of people in religious buildings.' },
  { title: 'The dome of Bibi-Khanym', tip: 'Top row first, then the next. The last two tiles always need a little dance.', fact: 'Timur brought architects and craftsmen from Persia, India and Syria to build Samarkand. Many came as captives from the cities he conquered.' },
  { title: 'The caravan', tip: 'A 4 by 4 picture. Solve the top row, then the left column, then the rest.', fact: 'Timur (Tamerlane) claimed to be restoring the Mongol empire of Genghis Khan. His campaigns were famously brutal, yet his capital became one of the most beautiful cities of the age.' },
];
function drawTile(k) {
  const S = 480, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d');
  g.fillStyle = '#1a4f8a'; g.fillRect(0, 0, S, S);
  if (k === 0) {
    g.fillStyle = '#e8d8b0'; g.fillRect(0, 0, S, S);
    for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) {
      const cx = 80 + x * 160, cy = 80 + y * 160;
      g.fillStyle = (x + y) % 2 ? '#1f5fa8' : '#1aa0a8'; g.beginPath();
      for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, r = i % 2 ? 34 : 74; g.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); } g.fill();
      g.fillStyle = '#f2d36b'; g.beginPath(); g.arc(cx, cy, 18, 0, Math.PI * 2); g.fill();
    }
    g.strokeStyle = '#7a4a22'; g.lineWidth = 6; g.strokeRect(6, 6, S - 12, S - 12);
  } else if (k === 1) {
    g.fillStyle = '#9fd0e8'; g.fillRect(0, 0, S, 300);
    g.fillStyle = '#d8c4a0'; g.fillRect(60, 260, 360, 220);
    g.fillStyle = '#1aa0c8'; g.beginPath(); g.ellipse(240, 230, 120, 150, 0, Math.PI, 0); g.fill();
    for (let i = 0; i < 12; i++) { g.strokeStyle = '#0f6f98'; g.lineWidth = 4; g.beginPath(); g.moveTo(120 + i * 20, 230); g.quadraticCurveTo(240, 40, 240, 80); g.stroke(); }
    g.fillStyle = '#1f4f8a'; g.fillRect(170, 300, 140, 180); g.fillStyle = '#e8d8b0'; g.beginPath(); g.arc(240, 380, 50, Math.PI, 0); g.fill(); g.fillRect(190, 380, 100, 100);
    for (const x of [40, 400]) { g.fillStyle = '#d8c4a0'; g.fillRect(x, 120, 40, 360); g.fillStyle = '#1aa0c8'; g.fillRect(x, 160, 40, 20); g.fillRect(x, 240, 40, 20); }
  } else {
    const grd = g.createLinearGradient(0, 0, 0, S); grd.addColorStop(0, '#f6b26b'); grd.addColorStop(1, '#ffe2a8'); g.fillStyle = grd; g.fillRect(0, 0, S, S);
    g.fillStyle = '#e0a860'; g.beginPath(); g.moveTo(0, 340); g.quadraticCurveTo(120, 280, 240, 330); g.quadraticCurveTo(360, 380, 480, 320); g.lineTo(480, 480); g.lineTo(0, 480); g.fill();
    g.fillStyle = '#fff3c0'; g.beginPath(); g.arc(360, 120, 46, 0, Math.PI * 2); g.fill();
    for (let i = 0; i < 4; i++) { const x = 40 + i * 110, y = 300 - i * 6; g.fillStyle = '#6b4423';
      g.fillRect(x, y, 70, 30); g.beginPath(); g.arc(x + 35, y, 18, Math.PI, 0); g.fill(); g.fillRect(x + 60, y - 30, 12, 34); g.fillRect(x + 60, y - 36, 26, 12);
      for (const lx of [x + 6, x + 22, x + 46, x + 60]) g.fillRect(lx, y + 28, 7, 34); g.fillStyle = ['#a8281c', '#1f5fa8', '#d4a017', '#2f8a4a'][i]; g.fillRect(x + 10, y - 8, 46, 12); }
  }
  return c.toDataURL('image/png');
}
export function blueTiles(progress = null) {
  return mosaicSlide(progress, { levels: TILES, text: TILE_TEXT, draw: drawTile, name: 'The Blue Tiles', done: 'The tiles are back in place!', next: 'Next panel ▸', side: 'Restore the tilework.', win: 'Restored! Samarkand gleams turquoise again.' });
}
