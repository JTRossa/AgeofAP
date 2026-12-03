// Big puzzles. Each returns Promise<{ stars }>, rendered in #modal-card.
import { sfx } from './audio.js';

const $ = id => document.getElementById(id);
let H = null;
export function initPuzzles(helpers) { H = helpers; }
const wait = ms => new Promise(r => setTimeout(r, ms));

/* =========================================================
   GRAND CANAL NETWORK: a lock-logic puzzle in 5 stages
   Positions: even p = canal segment p/2 (water level p/2);
              odd p = lock chamber (p-1)/2 (level i or i+1).
   ========================================================= */
const STAGES = [
  {
    title: 'Stage 1 · One lock', n: 1, budget: null, par: 6, chambers: [0],
    barges: [{ pos: 0, goal: 2, col: '#d9a35a', name: 'Rice barge' }],
    tip: 'Tap a gate to open or close it. Tap ▲ to fill a chamber, ▼ to drain it. Tap a barge, then use the arrows to move it. A gate only opens when the water on both sides is level.',
  },
  {
    title: 'Stage 2 · Two locks', n: 2, budget: null, par: 13, chambers: [0, 2],
    barges: [{ pos: 0, goal: 4, col: '#d9a35a', name: 'Rice barge' }],
    tip: 'The second chamber starts full. Look before you open anything.',
  },
  {
    title: 'Stage 3 · Dry season', n: 2, budget: 2, par: 22, chambers: [0, 1],
    barges: [{ pos: 0, goal: 4, col: '#d9a35a', name: 'Rice barge (going up)' }, { pos: 4, goal: 0, col: '#7fb3d9', name: 'Salt barge (going down)' }],
    tip: 'Drought! The reservoir only has water for 2 fills. Filling a chamber uses 1 water. Draining is free. One barge is going up, one is going down. Who should go first?',
  },
  {
    title: 'Stage 4 · The long climb', n: 3, budget: 3, par: 33, chambers: [0, 1, 2],
    barges: [{ pos: 0, goal: 6, col: '#d9a35a', name: 'Rice barge (going up)' }, { pos: 6, goal: 0, col: '#7fb3d9', name: 'Silk barge (going down)' }],
    tip: 'Three locks, water for only 3 fills. A full chamber left behind by one barge is a free ride for another.',
  },
  {
    title: 'Stage 5 · Convoy', n: 3, budget: 3, par: 39, chambers: [0, 1, 2], cap: 2,
    barges: [{ pos: 0, goal: 6, col: '#d9a35a', name: 'Rice barge A (up)' }, { pos: 0, goal: 6, col: '#e8c170', name: 'Rice barge B (up)' }, { pos: 6, goal: 0, col: '#7fb3d9', name: 'Tax barge (down)' }],
    tip: 'Song locks were long enough for more than one boat. Two barges are going up, one is going down, and there is water for only 3 fills.',
  },
];

export function canalNetwork(progress = null) {
  return new Promise(async resolve => {
    const results = progress && progress.results ? progress.results.slice() : [];
    for (let s = results.length; s < STAGES.length; s++) {
      const r = await playStage(STAGES[s], s);
      if (r.exit) { H.closeModal(); resolve({ exited: true, progress: { results } }); return; }
      results.push(r);
      if (s < STAGES.length - 1) await stageCard(STAGES[s], r, s);
    }
    const avg = results.reduce((a, b) => a + b.stars, 0) / results.length;
    const stars = Math.max(1, Math.floor(avg + 0.34));
    await finalCard(results, stars);
    H.closeModal();
    resolve({ stars });
  });
}

function stageCard(st, r, s) {
  return new Promise(res => {
    sfx.quest();
    H.openModal(`<div class="result"><div class="stars">${'★'.repeat(r.stars)}${'☆'.repeat(3 - r.stars)}</div><h2>${st.title.split('·')[1].trim()} cleared!</h2>
      <p class="rline">Moves: ${r.moves} (par ${st.par}) · Mistakes: ${r.mistakes}</p>
      <div class="modal-astro"><div class="astro-icon" style="flex:0 0 34px;height:34px"></div><div><b>Astro:</b> ${H.rich(['Nice. One lock is just a water elevator for boats.', 'Two locks in a row is how barges climbed the hills between rivers.', 'Each fill served TWO barges. The Song had a constant problem keeping enough water at the high points of the canal, so this mattered.', 'You are now more organized than most canal officials. That is a compliment. Mostly.'][s])}</div></div>
      <div class="modal-actions"><button class="big" id="sNext">Next stage ▸</button></div></div>`);
    $('modal-card').classList.remove('wide');
    $('sNext').onclick = () => { sfx.click(); res(); };
  });
}
function finalCard(results, stars) {
  return new Promise(res => {
    sfx.quest();
    H.openModal(`<div class="result"><div class="stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div><h2>The rice reaches Hangzhou!</h2>
      ${results.map((r, i) => `<p class="rline">Stage ${i + 1}: ${'★'.repeat(r.stars)}${'☆'.repeat(3 - r.stars)} · ${r.moves} moves</p>`).join('')}
      <div class="modal-astro"><div class="astro-icon" style="flex:0 0 34px;height:34px"></div><div><b>Astro:</b> ${H.rich('Pound locks were invented in Song China in 984 CE. They let the {{canal|Grand Canal}} move grain, taxes and goods cheaply between north and south, tying the empire\'s economy together.')}</div></div>
      <div class="modal-actions"><button class="big" id="fOk">Continue</button></div></div>`);
    $('modal-card').classList.remove('wide');
    $('fOk').onclick = () => { sfx.click(); res(); };
  });
}

function playStage(st, idx) {
  return new Promise(resolve => {
    H.openModal(`<div class="game-head"><h2>Grand Canal · ${st.title}</h2><div class="game-stats" id="gStats"></div><button class="gbtn exit-btn" id="cnExit" title="Leave and come back later">✕ Leave</button></div>
      <canvas id="cnCv" width="760" height="300"></canvas>
      <div class="cn-bar">
        <button class="gbtn" id="cnL" aria-label="Move left">◀ Move</button>
        <span id="cnSel" class="cn-sel"></span>
        <button class="gbtn" id="cnR" aria-label="Move right">Move ▶</button>
        <span style="flex:1"></span>
        <button class="gbtn" id="cnReset">↺ Reset stage</button>
      </div>
      <div class="modal-astro" id="gTip"><div class="astro-icon" style="flex:0 0 34px;height:34px"></div><div id="gTipText"></div></div>`);
    $('modal-card').classList.add('wide');
    const tip = t => { $('gTipText').innerHTML = '<b>Astro:</b> ' + H.rich(t); };
    tip(st.tip);

    const cv = $('cnCv'), g = cv.getContext('2d');
    const W = 760, HH = 300, N = st.n, CAP = st.cap || 1;
    let S;
    const reset = () => {
      S = {
        ch: st.chambers.slice(), low: Array(N).fill(false), up: Array(N).fill(false),
        b: st.barges.map(b => ({ ...b, x: 0, y: 0 })), sel: st.barges.length === 1 ? 0 : -1,
        water: st.budget, moves: 0, mistakes: 0, anim: 0, splash: null, msgT: 0, won: false,
      };
      layoutBarges(true);
    };
    // geometry
    const segW = N === 1 ? 250 : N === 2 ? 170 : 130;
    const chW = (W - 20 - (N + 1) * segW) / N;
    const xOf = p => { let x = 10; for (let k = 0; k < p; k++) x += k % 2 === 0 ? segW : chW; return x; };
    const wOf = p => p % 2 === 0 ? segW : chW;
    const step = Math.min(55, 170 / N);
    const levelY = lv => 250 - lv * step;
    const levelAt = p => p % 2 === 0 ? p / 2 : S.ch[(p - 1) / 2];

    function slotX(bi) {
      const b = S.b[bi];
      const same = S.b.map((o, i) => i).filter(i => S.b[i].pos === b.pos);
      const k = same.indexOf(bi), n = same.length;
      const x0 = xOf(b.pos), w = wOf(b.pos);
      return x0 + w * (k + 1) / (n + 1);
    }
    function layoutBarges(snap) {
      S.b.forEach((b, i) => { b.tx = slotX(i); b.ty = levelY(levelAt(b.pos)); if (snap) { b.x = b.tx; b.y = b.ty; } });
    }

    // hit areas built during draw
    let hits = [];
    function draw() {
      hits = [];
      g.clearRect(0, 0, W, HH);
      g.fillStyle = '#cfe9f5'; g.fillRect(0, 0, W, HH);
      // mountains
      g.fillStyle = '#a9cf8c'; g.beginPath(); g.moveTo(0, 120); g.lineTo(140, 40); g.lineTo(300, 110); g.lineTo(480, 30); g.lineTo(760, 120); g.lineTo(760, 300); g.lineTo(0, 300); g.fill();
      for (let p = 0; p <= 2 * N; p++) {
        const x = xOf(p), w = wOf(p), lv = levelAt(p);
        const bedLv = p % 2 === 0 ? p / 2 : (p - 1) / 2;
        // water
        g.fillStyle = p % 2 === 0 ? '#3f8fa6' : '#4aa3bb';
        g.fillRect(x, levelY(lv), w, HH - levelY(lv));
        // ground/bed
        g.fillStyle = '#8d887f'; g.fillRect(x, levelY(bedLv) + 26, w, HH);
        if (p % 2 === 0) { g.fillStyle = '#6fb84c'; g.fillRect(x, levelY(bedLv) - 40, w, 6); }
        // goal flags
        S.b.forEach(b => { if (b.goal === p) { const fx = x + w - 18 - (b.col === '#7fb3d9' ? 0 : 14) ; g.fillStyle = '#5a3a1a'; g.fillRect(fx, levelY(bedLv) - 70, 3, 34); g.fillStyle = b.col; g.beginPath(); g.moveTo(fx + 3, levelY(bedLv) - 70); g.lineTo(fx + 18, levelY(bedLv) - 63); g.lineTo(fx + 3, levelY(bedLv) - 56); g.fill(); } });
      }
      // locks: walls, gates, valves
      for (let i = 0; i < N; i++) {
        const p = 2 * i + 1, x = xOf(p), w = wOf(p);
        const top = levelY(i + 1) - 30;
        g.fillStyle = '#a39a8a'; g.fillRect(x, levelY(i) + 26, w, 8);
        const gate = (gx, open, key) => {
          const gy = open ? top - 46 : top;
          g.fillStyle = open ? '#b08a52' : '#7a4a22'; g.fillRect(gx - 7, gy, 14, open ? 34 : levelY(i) + 26 - top);
          g.fillStyle = '#a8281c'; g.fillRect(gx - 9, gy - 6, 18, 8);
          g.fillStyle = '#3a2510'; g.font = 'bold 11px Fredoka, sans-serif'; g.textAlign = 'center';
          g.fillText(open ? 'open' : 'shut', gx, gy - 10);
          hits.push({ x: gx - 16, y: top - 70, w: 32, h: levelY(i) + 40 - (top - 70), a: key, i });
        };
        gate(x, S.low[i], 'gateLow'); gate(x + w, S.up[i], 'gateUp');
        // valves
        const vy = top - 52, cx = x + w / 2;
        const valve = (vx, label, key, col) => {
          g.fillStyle = col; g.beginPath(); g.arc(vx, vy, 15, 0, 7); g.fill();
          g.strokeStyle = '#3a2510'; g.lineWidth = 3; g.stroke();
          g.fillStyle = '#fff'; g.font = 'bold 15px Fredoka, sans-serif'; g.textAlign = 'center'; g.fillText(label, vx, vy + 5);
          hits.push({ x: vx - 17, y: vy - 17, w: 34, h: 34, a: key, i });
        };
        valve(cx - 20, '▲', 'fill', '#2e86c1'); valve(cx + 20, '▼', 'drain', '#8a6a3a');
        g.fillStyle = '#3a2510'; g.font = 'bold 12px Fredoka, sans-serif'; g.fillText(`Lock ${i + 1}`, cx, vy - 22);
      }
      // barges
      S.b.forEach((b, bi) => {
        const bx = b.x, by = b.y - 14 + Math.sin(performance.now() / 300 + bi) * 2;
        if (bi === S.sel) { g.strokeStyle = '#ffd65c'; g.lineWidth = 4; g.beginPath(); g.ellipse(bx, by + 4, 34, 18, 0, 0, 7); g.stroke(); }
        g.fillStyle = '#7a4a22'; g.beginPath(); g.moveTo(bx - 26, by); g.lineTo(bx + 26, by); g.lineTo(bx + 20, by + 13); g.lineTo(bx - 20, by + 13); g.fill();
        g.fillStyle = b.col; g.fillRect(bx - 15, by - 12, 24, 12);
        g.fillStyle = '#f2c230'; g.fillRect(bx + 11, by - 19, 7, 7); g.fillStyle = '#3a2510'; g.fillRect(bx + 10, by - 12, 9, 11);
        if (b.pos === b.goal) { g.fillStyle = '#2f8a4a'; g.font = 'bold 14px Fredoka'; g.fillText('✓', bx, by - 18); }
        hits.push({ x: bx - 30, y: by - 24, w: 60, h: 40, a: 'barge', i: bi });
      });
      // reservoir
      if (S.water !== null) {
        g.fillStyle = '#3a2510'; g.font = 'bold 13px Fredoka, sans-serif'; g.textAlign = 'left'; g.fillText('Reservoir:', W - 210, 22);
        for (let k = 0; k < st.budget; k++) { g.fillStyle = k < S.water ? '#2e86c1' : '#d6e6ee'; g.beginPath(); g.arc(W - 125 + k * 24, 17, 9, 0, 7); g.fill(); g.strokeStyle = '#3a2510'; g.lineWidth = 2; g.stroke(); }
      }
      if (S.splash) { g.fillStyle = 'rgba(255,255,255,.85)'; const t = S.splash.t; for (let k = 0; k < 14; k++) { g.beginPath(); g.arc(S.splash.x + Math.cos(k * 1.3) * 40 * t, S.splash.y - Math.abs(Math.sin(k * 2.1)) * 60 * t, 5 * (1 - t) + 1, 0, 7); g.fill(); } }
    }

    let raf, last = performance.now();
    const loop = now => {
      if (!$('cnCv')) return;
      const dt = (now - last) / 1000; last = now;
      for (const b of S.b) { b.x += (b.tx - b.x) * Math.min(1, dt * 6); b.y += (b.ty - b.y) * Math.min(1, dt * 4); }
      if (S.splash) { S.splash.t += dt * 1.4; if (S.splash.t > 1) S.splash = null; }
      draw();
      $('gStats').innerHTML = `Moves ${S.moves} · Par ${st.par} · Mistakes ${S.mistakes}`;
      const sb = S.b[S.sel];
      $('cnSel').innerHTML = sb ? `Selected: <b style="color:${sb.col === '#7fb3d9' ? '#2e6fb5' : '#8a6420'}">${sb.name}</b>` : 'Tap a barge to select it';
      raf = requestAnimationFrame(loop);
    };

    function mistake(text, x, y) { S.mistakes++; sfx.wrong(); tip(text); if (x !== undefined) S.splash = { x, y, t: 0 }; }
    function act() { S.moves++; sfx.click(); }

    function doAction(a, i) {
      if (S.won) return;
      const lx = xOf(2 * i + 1), lw = wOf(2 * i + 1);
      if (a === 'barge') { S.sel = i; sfx.click(); return; }
      if (a === 'gateLow') {
        if (S.low[i]) { if (S.b.some(b => false)) return; S.low[i] = false; act(); return; }
        if (S.up[i]) return mistake('Both gates open at once? The upper canal would pour straight through and drain. Close the other gate first.', lx, levelY(i + 1));
        if (S.ch[i] !== i) return mistake('WHOOSH! The chamber is higher than the canal below. Drain it first so the water is level.', lx, levelY(i));
        S.low[i] = true; act(); return;
      }
      if (a === 'gateUp') {
        if (S.up[i]) { S.up[i] = false; act(); return; }
        if (S.low[i]) return mistake('Both gates open at once? Close the lower gate first.', lx + lw, levelY(i + 1));
        if (S.ch[i] !== i + 1) return mistake('SPLASH! The chamber is lower than the canal above. Fill it first so the water is level.', lx + lw, levelY(i + 1));
        S.up[i] = true; act(); return;
      }
      if (a === 'fill') {
        if (S.ch[i] === i + 1) { tip('That chamber is already full.'); return; }
        if (S.low[i]) { if (S.water !== null) S.water = Math.max(0, S.water - 1); return mistake('The lower gate is open, so the water runs straight out. ' + (S.water !== null ? 'That wasted precious reservoir water!' : ''), lx, levelY(i)); }
        if (S.water !== null && S.water <= 0) { sfx.wrong(); tip('The reservoir is empty! Reset the stage and find a way to use less water.'); return; }
        if (S.water !== null) S.water--;
        S.ch[i] = i + 1; act(); layoutBarges(); return;
      }
      if (a === 'drain') {
        if (S.ch[i] === i) { tip('That chamber is already at the low level.'); return; }
        if (S.up[i]) return mistake('Draining with the upper gate open would drain the whole upper canal. Close it first.', lx + lw, levelY(i + 1));
        S.ch[i] = i; act(); layoutBarges(); return;
      }
    }
    function move(dir) {
      if (S.won) return;
      const b = S.b[S.sel];
      if (!b) { tip('Tap a barge first to select it.'); return; }
      const np = b.pos + dir;
      if (np < 0 || np > 2 * N) { tip('That is the end of the canal.'); return; }
      // gate between b.pos and np
      const lockIdx = Math.floor((Math.min(b.pos, np)) / 2);
      const isLow = Math.min(b.pos, np) % 2 === 0; // between segment (even) and chamber (odd): lower gate
      const open = isLow ? S.low[lockIdx] : S.up[lockIdx];
      if (!open) { S.mistakes++; sfx.wrong(); tip('BONK. That gate is shut.'); b.x += dir * 10; return; }
      if (np % 2 === 1 && S.b.filter(o => o.pos === np).length >= CAP) { tip(CAP === 1 ? 'Only one barge fits in this chamber.' : 'The chamber is full.'); return; }
      b.pos = np; act(); layoutBarges();
      if (S.b.every(x => x.pos === x.goal)) {
        S.won = true; sfx.right();
        setTimeout(() => {
          cancelAnimationFrame(raf);
          const over = S.moves - st.par;
          const stars = S.mistakes === 0 && over <= 2 ? 3 : S.mistakes <= 1 && over <= 8 ? 2 : 1;
          resolve({ stars, moves: S.moves, mistakes: S.mistakes });
        }, 900);
      }
    }

    cv.addEventListener('pointerdown', e => {
      const r = cv.getBoundingClientRect();
      const x = (e.clientX - r.left) * W / r.width, y = (e.clientY - r.top) * HH / r.height;
      const h = [...hits].reverse().find(h => x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h);
      if (h) doAction(h.a, h.i);
    });
    $('cnL').onclick = () => move(-1);
    $('cnR').onclick = () => move(1);
    $('cnReset').onclick = () => { sfx.click(); reset(); tip(st.tip); };
    $('cnExit').onclick = () => { sfx.click(); cancelAnimationFrame(raf); resolve({ exit: true }); };
    reset();
    raf = requestAnimationFrame(loop);
  });
}

/* =========================================================
   EXAM HALL MYSTERY: casebook with logic grid + accusation
   ========================================================= */
export function openCasebook({ state, suspects, clues, notesFor, onAccuse }) {
  const cols = [['c1', 'Cell 1'], ['c2', 'Cell 2'], ['c3', 'Cell 3'], ['c4', 'Cell 4'], ['c5', 'Cell 5'], ['hz', 'Hangzhou'], ['qz', 'Quanzhou'], ['sz', 'Suzhou'], ['fz', 'Fuzhou'], ['kf', 'Kaifeng family']];
  state.grid = state.grid || {};
  const cell = (s, c) => state.grid[s + ':' + c] || 0;
  const sym = v => v === 1 ? '✗' : v === 2 ? '✓' : '';
  const notes = Object.entries(state.notes || {}).map(([id, t]) => `<li><b>${suspects.find(s => s.id === id)?.name || id}:</b> ${H.rich(t)}</li>`).join('') || '<li style="opacity:.7">No interviews yet. Talk to the five candidates at the exam cells.</li>';
  const cl = clues.filter(c => (state.clues || []).includes(c.id)).map(c => `<li><b>${c.name}:</b> ${H.rich(c.text)}</li>`).join('') || '<li style="opacity:.7">No physical clues yet. Look for glowing items around the Examination Hall.</li>';
  H.openModal(`<div class="game-head"><h2>Casebook · Who bribed the examiner?</h2></div>
    <div class="case">
      <div class="case-notes"><h3>Interviews (${Object.keys(state.notes || {}).length}/5)</h3><ul>${notes}</ul>
      <h3>Physical clues (${(state.clues || []).length}/${clues.length})</h3><ul>${cl}</ul></div>
      <div class="case-grid-wrap"><h3>Logic grid <small>tap: ✗ ruled out → ✓ confirmed → blank</small></h3>
        <div class="case-grid" style="grid-template-columns: 56px repeat(${cols.length}, minmax(0, 1fr))">
          <div></div>${cols.map(([k, l], i) => `<div class="cg-h${i === 5 ? ' split' : ''}">${l}</div>`).join('')}
          ${suspects.map(s => `<div class="cg-name">${s.name}</div>${cols.map(([k], i) => `<button class="cg${i === 5 ? ' split' : ''} v${cell(s.id, k)}" data-s="${s.id}" data-c="${k}">${sym(cell(s.id, k))}</button>`).join('')}`).join('')}
        </div>
      </div>
    </div>
    <div class="case-accuse"><b>Accuse:</b> ${suspects.map(s => `<button class="gbtn acc" data-s="${s.id}">${s.name}</button>`).join('')}</div>
    <div class="modal-actions"><button class="big secondary" id="cbClose">Close casebook</button></div>`);
  $('modal-card').classList.add('wide');
  document.querySelectorAll('.cg').forEach(b => b.onclick = () => {
    const k = b.dataset.s + ':' + b.dataset.c;
    const v = ((state.grid[k] || 0) + 1) % 3; state.grid[k] = v;
    b.className = `cg${b.classList.contains('split') ? ' split' : ''} v${v}`; b.textContent = sym(v); sfx.click();
  });
  return new Promise(res => {
    $('cbClose').onclick = () => { H.closeModal(); res(null); };
    document.querySelectorAll('.acc').forEach(b => b.onclick = () => { H.closeModal(); res(b.dataset.s); });
  });
}
