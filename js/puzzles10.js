// Cairo puzzles: Set the Astrolabe (new: geared rings, every start checked by BFS in tools/gen_cairo.py)
// and Square Kufic (the mud cloth nonogram engine with Mamluk geometric designs, each with one solution).
import { sfx } from './audio.js';
import { mudCloth } from './puzzles5.js';

const $ = id => document.getElementById(id);
let H = null;
export function initPuzzles10(helpers) { H = helpers; }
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

/* ===================== SET THE ASTROLABE ===================== */
const RINGS = [{"n": 8, "start": [5, 0, 3], "gear": [[1, 1, 0], [0, 1, 1], [0, 0, 1]], "best": 6}, {"n": 8, "start": [0, 1, 3, 0], "gear": [[1, 1, 0, 0], [1, 1, 1, 0], [0, 1, 1, 1], [0, 0, 1, 1]], "best": 8}, {"n": 12, "start": [4, 6, 2, 8], "gear": [[1, -1, 0, 0], [0, 1, 1, 0], [1, 0, 1, -1], [0, 1, 0, 1]], "best": 10}];
const RING_TEXT = [
  { title: 'Finding noon', stars: ['Sirius', 'Vega', 'Altair'], tip: 'Turn the rings until every star pointer sits under the gold sighting line at the top. But the rings are geared: turning one ring also turns the ring inside it.', fact: 'The rete, the lace-like top plate of an astrolabe, is a map of the brightest stars. Turning it over the plate below shows where every star is in the sky at a given time.' },
  { title: 'The muwaqqit\'s clock', stars: ['Aldebaran', 'Rigel', 'Deneb', 'Spica'], tip: 'Four rings now, and the middle rings are geared to both neighbors. Read the gear list before you turn.', fact: 'Great mosques in Mamluk Cairo employed a muwaqqit, an astronomer who used astrolabes and sundials to set the five daily prayer times.' },
  { title: 'The master\'s instrument', stars: ['Regulus', 'Capella', 'Arcturus', 'Fomalhaut'], tip: 'Twelve positions, and some gears turn the other way. Plan your turns: the Hint is there if the sky defeats you.', fact: 'Many star names in English come from Arabic: Aldebaran (al-dabaran, "the follower"), Altair (al-tair, "the flyer"), Deneb (dhanab, "tail"). Arabic astronomy passed into Europe through translations.' },
];
function ringSolve(s0, G, N) {
  const k = s0.length, key = s => s.join(','), prev = new Map([[key(s0), null]]), q = [s0];
  while (q.length) {
    const s = q.shift();
    if (s.every(v => v === 0)) { let cur = s, path = []; while (prev.get(key(cur))) { const p = prev.get(key(cur)); path.push(p); cur = p.from; } return path.reverse(); }
    for (let i = 0; i < k; i++) for (const d of [1, -1]) {
      const t = s.map((v, j) => ((v + d * G[i][j]) % N + N) % N);
      if (!prev.has(key(t))) { prev.set(key(t), { from: s, i, d }); q.push(t); }
    }
  }
  return null;
}
function ringStage(lv, idx, C) {
  return new Promise(resolve => {
    const T = C.text[idx], N = lv.n, k = lv.start.length, G = lv.gear;
    let st = lv.start.slice(), moves = 0, hints = 0, done = false;
    H.openModal(`<div class="game-head"><h2>${C.name} · ${T.title} (${idx + 1}/${C.levels.length})</h2><div class="game-stats" id="gStats"></div><button class="gbtn exit-btn" id="asExit">✕ Leave</button></div>
      <div class="as-wrap"><svg class="as-svg" id="asSvg" viewBox="-110 -110 220 220"></svg>
      <div class="as-side"><div id="asCtl"></div><div class="as-gears" id="asGears"></div>
      <div class="kx-actions"><button class="gbtn" id="asHint">💡 Hint</button><button class="gbtn" id="asReset">↺ Reset</button></div></div></div>${tipBox('gTipText')}`);
    $('modal-card').classList.add('wide');
    const tip = t => $('gTipText').innerHTML = '<b>Astro:</b> ' + H.rich(t);
    tip(T.tip);
    const COL = ['#d4a017', '#2e6fb5', '#a8281c', '#2f8a4a'];
    const R = i => 96 - i * (70 / k);
    $('asGears').innerHTML = '<b>Gears</b><ul>' + G.map((row, i) => { const o = row.map((g, j) => j !== i && g ? `${T.stars[j]} ${g > 0 ? 'the same way' : 'the opposite way'}` : null).filter(Boolean); return `<li><i style="background:${COL[i]}"></i>${T.stars[i]}: ${o.length ? 'also turns ' + o.join(', ') : 'turns alone'}</li>`; }).join('') + '</ul>';
    $('asCtl').innerHTML = T.stars.slice(0, k).map((nm, i) => `<div class="as-row"><i style="background:${COL[i]}"></i><span>${nm}</span><button class="gbtn" data-i="${i}" data-d="-1">⟲</button><button class="gbtn" data-i="${i}" data-d="1">⟳</button></div>`).join('');
    function draw() {
      let s = '<circle r="104" fill="#c9a24a" stroke="#3a2410" stroke-width="3"/><circle r="99" fill="#e8d6a0"/>';
      for (let t = 0; t < N; t++) { const a = t / N * Math.PI * 2; s += `<line x1="${Math.sin(a) * 99}" y1="${-Math.cos(a) * 99}" x2="${Math.sin(a) * 30}" y2="${-Math.cos(a) * 30}" stroke="#b89a5a" stroke-width="0.6"/>`; }
      for (let i = 0; i < k; i++) {
        const r = R(i), a = st[i] / N * 360;
        s += `<g style="transform:rotate(${a}deg);transition:transform .35s"><circle r="${r - 4}" fill="none" stroke="${COL[i]}" stroke-width="7" opacity=".55"/>`;
        s += `<path d="M0 ${-r - 2} L-6 ${-r + 10} L6 ${-r + 10} Z" fill="${COL[i]}" stroke="#2a1a0a" stroke-width="1"/><text y="${-r + 22}" text-anchor="middle" font-size="7" font-weight="700" fill="#2a1a0a">${T.stars[i]}</text></g>`;
      }
      s += '<circle r="6" fill="#3a2410"/><line x1="0" y1="0" x2="0" y2="-108" stroke="#ffd65c" stroke-width="3" stroke-dasharray="4 3"/><text y="-100" x="6" font-size="8" fill="#7a4a10" font-weight="800">☀ sighting line</text>';
      $('asSvg').innerHTML = s;
      $('gStats').innerHTML = `Turns ${moves} · Fewest ${lv.best} · Hints ${hints}`;
    }
    function turn(i, d, fromHint) {
      if (done) return;
      st = st.map((v, j) => ((v + d * G[i][j]) % N + N) % N); moves++; sfx.click(); draw();
      document.querySelectorAll('.as-row').forEach(r => r.classList.remove('hint'));
      if (st.every(v => v === 0)) {
        done = true; sfx.right(); $('asSvg').classList.add('win'); tip(C.win);
        const extra = moves - lv.best + hints * 2;
        setTimeout(() => resolve({ stars: extra <= 0 ? 3 : extra <= 4 ? 2 : 1, moves, hints }), 1500);
      }
    }
    document.querySelectorAll('#asCtl button').forEach(b => b.onclick = () => turn(+b.dataset.i, +b.dataset.d));
    $('asHint').onclick = () => {
      if (done) return; const p = ringSolve(st, G, N); if (!p || !p.length) return;
      hints++; sfx.talk(); const { i, d } = p[0];
      document.querySelectorAll('.as-row').forEach(r => r.classList.remove('hint'));
      document.querySelectorAll('.as-row')[i].classList.add('hint');
      tip(`Hint: turn ${T.stars[i]} ${d > 0 ? 'clockwise ⟳' : 'anticlockwise ⟲'}. From here it takes ${p.length} turns.`);
    };
    $('asReset').onclick = () => { if (done) return; st = lv.start.slice(); sfx.click(); draw(); };
    $('asExit').onclick = () => { sfx.click(); resolve({ exit: true }); };
    draw();
  });
}
export async function setAstrolabe(progress = null, cfg = {}) {
  const C = { levels: RINGS, text: RING_TEXT, name: 'Set the Astrolabe', next: 'The stars align!', done: 'Master astronomer!', btn: 'Next instrument ▸', win: 'Every star is on the line. The astrolabe is set!', ...cfg };
  const results = progress && progress.results ? progress.results.slice() : [];
  for (let s = results.length; s < C.levels.length; s++) {
    const r = await ringStage(C.levels[s], s, C);
    if (r.exit) { H.closeModal(); return { exited: true, progress: { results } }; }
    results.push(r);
    await stageCard({ title: s < C.levels.length - 1 ? C.next : C.done, stars: r.stars, lines: [`Turns: ${r.moves} (fewest possible: ${C.levels[s].best}) · Hints: ${r.hints}`], astro: C.text[s].fact, btn: s < C.levels.length - 1 ? C.btn : 'Continue' });
  }
  H.closeModal();
  return { stars: avgStars(results) };
}

/* ===================== SQUARE KUFIC (nonogram engine) ===================== */
const KUFIC = [{"rows": [[1], [3], [5], [1, 1, 1], [5], [3], [5]], "cols": [[0], [3, 1], [2, 3], [7], [2, 3], [3, 1], [0]], "sol": ["...#...", "..###..", ".#####.", ".#.#.#.", ".#####.", "..###..", ".#####."]}, {"rows": [[1], [3], [9], [2, 2], [3, 1, 3], [2, 2], [9], [3], [1]], "cols": [[1, 1, 1], [5], [5], [2, 2], [3, 1, 3], [2, 2], [5], [5], [1, 1, 1]], "sol": ["....#....", "...###...", "#########", ".##...##.", "###.#.###", ".##...##.", "#########", "...###...", "....#...."]}, {"rows": [[12], [1, 1], [1, 8, 1], [1, 1, 1, 1], [1, 1, 4, 1, 1], [1, 1, 1, 1, 1, 1], [1, 1, 2, 1, 1, 1], [1, 1, 1, 1, 1], [1, 6, 1, 1], [1, 1, 1], [10, 1], [1]], "cols": [[11], [1, 1], [1, 7, 1], [1, 1, 1, 1], [1, 1, 3, 1, 1], [1, 1, 1, 1, 1, 1], [1, 1, 1, 1, 1], [1, 1, 5, 1], [1, 1, 1], [1, 9], [1], [12]], "sol": ["############", "#..........#", "#.########.#", "#.#......#.#", "#.#.####.#.#", "#.#.#..#.#.#", "#.#.##.#.#.#", "#.#....#.#.#", "#.######.#.#", "#........#.#", "##########.#", "...........#"]}];
const KUFIC_TEXT = [
  { title: 'The mosque lamp', tip: 'The numbers tell you how many tiles are filled in each row and column, in order. "1 1" means one tile, a gap, then another. Tap to fill. Switch to ✕ to mark empty tiles.', fact: 'Mamluk sultans hung hundreds of enameled glass lamps in their mosques. Many are decorated with a verse about light from the Qur\'an.' },
  { title: 'The eight-pointed star', tip: 'Start with the long rows: a 9 in a row of 9 fills the whole row.', fact: 'Islamic art avoids images of people in mosques, so artists developed amazing geometric patterns instead. Stars and polygons repeat to suggest something infinite.' },
  { title: 'The square Kufic maze', tip: 'Twelve by twelve. Square Kufic is Arabic calligraphy built from square tiles, like this. Work across and down, back and forth.', fact: 'Square Kufic turned Arabic writing into geometry. Builders laid it in brick and tile on walls from Cairo to Samarkand: you may have seen it on the Bibi-Khanym mosque.' },
];
export function squareKufic(progress = null) {
  return mudCloth(progress, { levels: KUFIC, text: KUFIC_TEXT, name: 'Square Kufic', done: 'The tilework is finished!', next: 'Next design ▸', win: 'Magnificent! The design is complete.', cls: 'kufic' });
}
