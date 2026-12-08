// Istanbul puzzles: Lamps of the Süleymaniye (new: Light Up / Akari, every grid has exactly one solution,
// tools/gen_istanbul.py) and Iznik Tiles (the Hagia Sophia slide engine with painted Iznik designs).
import { sfx } from './audio.js';
import { mosaicSlide } from './puzzles6.js';

const $ = id => document.getElementById(id);
let H = null;
export function initPuzzles12(helpers) { H = helpers; }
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

/* ===================== LAMPS OF THE SÜLEYMANIYE (Light Up) ===================== */
const LIGHT = [{"n": 7, "grid": ["#.#...#", "#......", "##...#.", "...#...", ".#...##", "......#", "#...#.#"], "nums": [[3, 3, 1], [2, 5, 1], [2, 1, 1], [6, 4, 2], [4, 6, 1], [4, 1, 2], [4, 5, 0], [0, 0, 1], [0, 2, 1], [6, 0, 0]], "sol": [[0, 1], [0, 4], [1, 5], [2, 3], [3, 1], [3, 6], [4, 0], [5, 2], [6, 3], [6, 5]]}, {"n": 8, "grid": ["......#.", "..#.#..#", "....##.#", "#.#.....", ".....#.#", "#.##....", "#..#.#..", ".#......"], "nums": [[3, 2, 2], [1, 2, 2], [2, 7, 0], [6, 3, 1], [5, 3, 1], [6, 0, 1], [1, 4, 2], [3, 0, 0], [4, 5, 0], [6, 5, 0], [5, 0, 0]], "sol": [[0, 1], [0, 7], [1, 0], [1, 3], [1, 5], [2, 2], [3, 6], [4, 2], [5, 4], [6, 2], [7, 0], [7, 7]]}, {"n": 10, "grid": ["...#......", ".......#.#", "........#.", ".##.#.....", "#.###.#...", "...#.###.#", ".....#.##.", ".#........", "#.#.......", "......#..."], "nums": [[9, 6, 0], [1, 7, 3], [3, 1, 3], [4, 6, 1], [6, 7, 0], [8, 2, 1], [4, 2, 2], [8, 0, 1], [1, 9, 1], [6, 5, 1], [6, 8, 2]], "sol": [[0, 2], [0, 7], [1, 6], [1, 8], [2, 1], [3, 0], [3, 3], [3, 7], [4, 1], [4, 5], [4, 9], [5, 2], [5, 8], [6, 4], [6, 9], [7, 0], [7, 6], [8, 3], [9, 1], [9, 8]]}];
const LIGHT_TEXT = [
  { title: 'The side aisle', tip: 'Hang lamps so every floor square is lit. A lamp lights its whole row and column until a pillar blocks it. Two lamps must never shine on each other. A number on a pillar tells you exactly how many lamps hang right beside it (not diagonally).', fact: 'The Süleymaniye Mosque was built from 1550 to 1557 by the architect Mimar Sinan for Sultan Süleyman. Hundreds of oil lamps hung low on iron rings to light the prayer hall.' },
  { title: 'The prayer hall', tip: 'Start with the pillars: a 0 means no lamps beside it (mark those with ✕), and a 4 means a lamp on every side. Then look for floor squares that only one place could light.', fact: 'Sinan was recruited as a Christian boy through the devshirme, trained as a Janissary engineer, and became chief architect. He designed more than 300 buildings.' },
  { title: 'Under the great dome', tip: 'Ten by ten. Use ✕ marks to record squares where a lamp cannot go. If you get stuck, ask for a hint.', fact: 'Legend says Sinan placed the lamps so that their soot drifted into one room, where it was collected to make ink for calligraphers. A beautiful story; historians are not sure it is true.' },
];
function lightStage(lv, idx, C) {
  return new Promise(resolve => {
    const T = C.text[idx], N = lv.n, g = lv.grid;
    const num = {}; lv.nums.forEach(([r, c, v]) => num[r + ',' + c] = v);
    const solSet = new Set(lv.sol.map(([r, c]) => r + ',' + c));
    let lamps = new Set(), marks = new Set(), mode = 'lamp', checks = 0, hints = 0, done = false;
    H.openModal(`<div class="game-head"><h2>${C.name} · ${T.title} (${idx + 1}/${C.levels.length})</h2><div class="game-stats" id="gStats"></div><button class="gbtn exit-btn" id="luExit">✕ Leave</button></div>
      <div class="lu-wrap"><div class="lu-grid" id="luGrid" style="--n:${N}"></div>
      <div class="lu-side"><div class="lu-mode"><button class="gbtn on" id="luLamp">${C.ic} ${C.lampName}</button><button class="gbtn" id="luMark">✕ Mark</button></div>
      <ul class="cv-legend"><li><span class="cv-k lu-k p">2</span> ${C.pillar}</li><li><span class="cv-k lu-k l">${C.ic}</span> ${C.lampName}</li><li><span class="cv-k lu-k y"></span> ${C.lit}</li></ul>
      <div class="kx-actions"><button class="gbtn" id="luHint">💡 Hint</button><button class="gbtn" id="luReset">↺ Clear</button></div></div></div>${tipBox('gTipText')}`);
    $('modal-card').classList.add('wide');
    const tip = t => $('gTipText').innerHTML = '<b>Astro:</b> ' + H.rich(t);
    tip(T.tip);
    const white = (r, c) => r >= 0 && r < N && c >= 0 && c < N && g[r][c] !== '#';
    function rays(r, c) { const out = []; for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { let a = r + dr, b = c + dc; while (white(a, b)) { out.push(a + ',' + b); a += dr; b += dc; } } return out; }
    function state() {
      const lit = new Set(), clash = new Set();
      lamps.forEach(k => { const [r, c] = k.split(',').map(Number); lit.add(k); rays(r, c).forEach(q => { lit.add(q); if (lamps.has(q)) { clash.add(q); clash.add(k); } }); });
      const bad = new Set(); Object.entries(num).forEach(([k, v]) => { const [r, c] = k.split(',').map(Number); const n = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([dr, dc]) => lamps.has((r + dr) + ',' + (c + dc))).length; if (n > v) bad.add(k); if (n === v) bad.add(k + 'ok'); });
      return { lit, clash, bad };
    }
    function draw() {
      const S = state(); let h = '';
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const k = r + ',' + c;
        if (g[r][c] === '#') h += `<div class="lu-c p${S.bad.has(k) ? ' over' : S.bad.has(k + 'ok') ? ' full' : ''}">${k in num ? num[k] : ''}</div>`;
        else h += `<button class="lu-c w${S.lit.has(k) ? ' lit' : ''}${S.clash.has(k) ? ' clash' : ''}${lamps.has(k) ? ' lamp' : ''}" data-k="${k}">${lamps.has(k) ? C.ic : marks.has(k) ? '✕' : ''}</button>`;
      }
      $('luGrid').innerHTML = h;
      const whites = g.join('').replace(/#/g, '').length;
      $('gStats').innerHTML = `Lit ${S.lit.size}/${whites} · Lamps ${lamps.size} · Hints ${hints}`;
      document.querySelectorAll('.lu-c.w').forEach(b => b.onclick = () => tap(b.dataset.k));
    }
    function tap(k) {
      if (done) return; sfx.click();
      if (mode === 'lamp') { if (lamps.has(k)) lamps.delete(k); else { lamps.add(k); marks.delete(k); } }
      else { if (marks.has(k)) marks.delete(k); else { marks.add(k); lamps.delete(k); } }
      draw(); check();
    }
    function check() {
      const S = state(); const whites = g.join('').replace(/#/g, '').length;
      if (S.lit.size < whites || S.clash.size) return;
      if (Object.entries(num).some(([k, v]) => { const [r, c] = k.split(',').map(Number); return [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([dr, dc]) => lamps.has((r + dr) + ',' + (c + dc))).length !== v; })) { tip(C.wrongNum); return; }
      done = true; sfx.right(); $('luGrid').classList.add('win'); tip(C.win);
      setTimeout(() => resolve({ stars: hints === 0 ? 3 : hints <= 2 ? 2 : 1, hints }), 1500);
    }
    $('luLamp').onclick = () => { mode = 'lamp'; $('luLamp').classList.add('on'); $('luMark').classList.remove('on'); };
    $('luMark').onclick = () => { mode = 'mark'; $('luMark').classList.add('on'); $('luLamp').classList.remove('on'); };
    $('luReset').onclick = () => { if (done) return; lamps.clear(); marks.clear(); sfx.click(); draw(); };
    $('luHint').onclick = () => {
      if (done) return;
      const wrong = [...lamps].find(k => !solSet.has(k));
      hints++; sfx.talk();
      if (wrong) { lamps.delete(wrong); tip(C.hintOff); draw(); return; }
      const miss = [...solSet].find(k => !lamps.has(k));
      if (miss) { lamps.add(miss); marks.delete(miss); tip(C.hintOn); draw(); check(); }
    };
    $('luExit').onclick = () => { sfx.click(); resolve({ exit: true }); };
    draw();
  });
}
export async function suleymaniyeLamps(progress = null, cfg = {}) {
  const C = { levels: LIGHT, text: LIGHT_TEXT, name: 'Lamps of the Süleymaniye', ic: '🪔', lampName: 'Lamp', pillar: 'Pillar: lamps beside it', lit: 'Lit floor', wrongNum: 'Every square is lit, but a numbered pillar has the wrong number of lamps beside it.', win: 'The whole mosque glows. Sinan would approve.', hintOff: 'Hint: I took down a lamp that does not belong.', hintOn: 'Hint: I hung one lamp for you.', next: 'Let there be light!', done: 'The mosque is ready!', btn: 'Next hall ▸', ...cfg };
  const results = progress && progress.results ? progress.results.slice() : [];
  for (let s = results.length; s < C.levels.length; s++) {
    const r = await lightStage(C.levels[s], s, C);
    if (r.exit) { H.closeModal(); return { exited: true, progress: { results } }; }
    results.push(r);
    await stageCard({ title: s < C.levels.length - 1 ? C.next : C.done, stars: r.stars, lines: [`Hints: ${r.hints}`], astro: C.text[s].fact, btn: s < C.levels.length - 1 ? C.btn : 'Continue' });
  }
  H.closeModal();
  return { stars: avgStars(results) };
}

/* ===================== IZNIK TILES (slide engine) ===================== */
const IZNIK = [{"n": 3, "start": [7, 8, 0, 1, 4, 6, 3, 2, 5], "best": 26}, {"n": 3, "start": [6, 1, 5, 8, 3, 2, 0, 7, 4], "best": 24}, {"n": 4, "start": [2, 14, 4, 8, 7, 6, 10, 3, 1, 9, 5, 11, 15, 13, 12, 0], "best": 36}];
const IZNIK_TEXT = [
  { title: 'The tulip panel', tip: 'The workmen dropped a panel of Iznik tiles. Slide them back into place: tap a tile beside the gap.', fact: 'Iznik pottery, made in a town near Istanbul, decorated the sultan\'s mosques and palaces. The tulip was a favorite design. The Ottomans loved tulips long before the Dutch did.' },
  { title: 'Carnations and saz leaves', tip: 'Look at the preview: start by fixing the top row, then the left column.', fact: 'Iznik potters first copied Chinese blue-and-white porcelain from the Ming dynasty, which reached Istanbul by trade. Then they added their own bright red, made from a special clay.' },
  { title: 'The great rosette', tip: 'Four by four, fifteen tiles. Solve the top two rows first, and do not break them again.', fact: 'Süleyman\'s court workshop, the nakkaşhane, designed patterns that were used on tiles, textiles, books and metalwork across the empire. Art helped the sultan show his power.' },
];
function drawIznik(k) {
  const S = 480, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d');
  const BL = '#1f4fa0', TQ = '#2aa0a8', RD = '#c8302a', GR = '#2f8a4a', WH = '#f6f3ea';
  g.fillStyle = WH; g.fillRect(0, 0, S, S);
  const tulip = (x, y, s, col) => { g.fillStyle = GR; g.fillRect(x - 3 * s, y, 6 * s, 60 * s); g.beginPath(); g.ellipse(x - 14 * s, y + 40 * s, 18 * s, 6 * s, -0.6, 0, 7); g.fill(); g.beginPath(); g.ellipse(x + 14 * s, y + 30 * s, 18 * s, 6 * s, 0.6, 0, 7); g.fill(); g.fillStyle = col; g.beginPath(); g.moveTo(x - 16 * s, y); g.quadraticCurveTo(x - 20 * s, y - 34 * s, x - 8 * s, y - 46 * s); g.lineTo(x, y - 24 * s); g.lineTo(x + 8 * s, y - 46 * s); g.quadraticCurveTo(x + 20 * s, y - 34 * s, x + 16 * s, y); g.closePath(); g.fill(); };
  const carn = (x, y, s, col) => { g.fillStyle = col; for (let i = 0; i < 7; i++) { g.beginPath(); g.arc(x - 24 * s + i * 8 * s, y - 10 * s - Math.sin(i / 6 * Math.PI) * 14 * s, 7 * s, 0, 7); g.fill(); } g.fillStyle = GR; g.beginPath(); g.moveTo(x - 20 * s, y); g.lineTo(x, y + 20 * s); g.lineTo(x + 20 * s, y); g.closePath(); g.fill(); };
  const rosette = (x, y, R, cols) => { cols.forEach((col, j) => { const r = R * (1 - j * 0.26); g.fillStyle = col; for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2 + j * 0.39; g.beginPath(); g.ellipse(x + Math.cos(a) * r * 0.55, y + Math.sin(a) * r * 0.55, r * 0.45, r * 0.18, a, 0, 7); g.fill(); } }); g.fillStyle = RD; g.beginPath(); g.arc(x, y, R * 0.15, 0, 7); g.fill(); };
  g.strokeStyle = BL; g.lineWidth = 14; g.strokeRect(7, 7, S - 14, S - 14);
  if (k === 0) {
    g.fillStyle = BL; g.beginPath(); g.moveTo(240, 40); g.quadraticCurveTo(440, 120, 400, 300); g.quadraticCurveTo(360, 440, 240, 450); g.quadraticCurveTo(120, 440, 80, 300); g.quadraticCurveTo(40, 120, 240, 40); g.fill();
    g.fillStyle = WH; g.beginPath(); g.ellipse(240, 270, 120, 150, 0, 0, 7); g.fill();
    tulip(240, 300, 2.2, RD); tulip(160, 360, 1.4, BL); tulip(320, 360, 1.4, TQ); carn(240, 420, 1.2, RD);
  } else if (k === 1) {
    g.fillStyle = '#dbe7f2'; g.fillRect(20, 20, 440, 440);
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const x = 90 + i * 150, y = 120 + j * 140; (i + j) % 2 ? carn(x, y, 1.6, RD) : tulip(x, y + 30, 1.2, BL); }
    g.strokeStyle = GR; g.lineWidth = 10; g.beginPath(); g.moveTo(30, 450); g.bezierCurveTo(160, 300, 320, 520, 450, 30); g.stroke();
    g.fillStyle = TQ; g.beginPath(); g.ellipse(380, 250, 60, 16, -1.1, 0, 7); g.fill();
  } else {
    g.fillStyle = BL; g.fillRect(20, 20, 440, 440); g.fillStyle = WH;
    for (const [x, y] of [[20, 20], [460, 20], [20, 460], [460, 460]]) { g.beginPath(); g.arc(x, y, 120, 0, 7); g.fill(); rosette(x === 20 ? 70 : 410, y === 20 ? 70 : 410, 50, [TQ, RD]); }
    rosette(240, 240, 190, [WH, TQ, RD]); rosette(240, 240, 70, [BL, WH]);
  }
  return c.toDataURL();
}
export function iznikTiles(progress = null) {
  return mosaicSlide(progress, { levels: IZNIK, text: IZNIK_TEXT, draw: drawIznik, name: 'Iznik Tiles', done: 'The panel is restored!', next: 'Next panel ▸', side: 'Restore the tile panel.', win: 'Restored! The tulips bloom again.' });
}
