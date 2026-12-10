// Angkor puzzles: "Equinox Sunrise" (mirror beam) and "Churning the Ocean of Milk" (balance).
// Levels generated and verified by tools/gen_mirrors.py and tools/gen_churn.py (each has exactly one solution).
// Both return Promise<{ stars }> or { exited: true, progress }.
import { sfx } from './audio.js';

const $ = id => document.getElementById(id);
let H = null;
export function initPuzzles3(helpers) { H = helpers; }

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

/* =========================================================
   EQUINOX SUNRISE: turn the bronze mirrors to bring the dawn to Vishnu
   ========================================================= */
const MIRROR_LEVELS0 = [{"w": 6, "h": 6, "sun": 4, "rows": [".M....", "..S.#.", "...##M", "M.M...", "M.....", "..M..."], "init": "011100", "par": 3}, {"w": 7, "h": 7, "sun": 4, "rows": ["MMM....", ".L..M..", "S..#M..", "#M.M.#.", "...M...", "....#M.", "......."], "init": "100110000", "par": 5}, {"w": 7, "h": 7, "sun": 3, "rows": [".M.#...", ".....#.", ".MM.SLM", ".M...L.", "...#M.M", "MM..M.M", "......#"], "init": "00101010011", "par": 5}, {"w": 8, "h": 8, "sun": 3, "rows": [".M..M.M.", "M....MM#", ".M......", "..#M....", "..#...M.", "M..L.L..", ".MS..M#.", "...MM..#"], "init": "01001001001101", "par": 7}];
const MIRROR_TEXT0 = [
  { title: 'The outer gallery', tip: 'The sun rises in the east (the right edge). Tap a bronze mirror to turn it. Guide the light to Vishnu\'s shrine.', fact: 'Angkor Wat was built in the early 1100s by King Suryavarman II as a temple to the Hindu god Vishnu.' },
  { title: 'The cruciform cloister', tip: 'Oil lamps must be lit on the way. The beam has to pass through every lamp before it reaches the shrine.', fact: 'The temple is a model of the universe. Its five towers stand for the peaks of Mount Meru, home of the Hindu gods, and the moat is the ocean around the world.' },
  { title: 'The second terrace', tip: 'Some mirrors are decoys. You only need the ones the light actually touches. Stone towers block the light.', fact: 'Most Khmer temples face east, toward the sunrise. Angkor Wat faces west, the direction linked with Vishnu, and with death. Many historians think it was also the king\'s tomb.' },
  { title: 'The central sanctuary', tip: 'The hardest one. Work backwards from the shrine: which way must the light enter it?', fact: 'On the spring equinox, someone standing at the west gate sees the sun rise exactly over the central tower. The builders planned it.' },
];
function mirrorTrace(lv, orient) {
  const { w, h } = lv; let x = w, y = lv.sun, dx = -1, dy = 0; const pts = [[w + 0.5, y + 0.5]]; const lit = new Set(); const seen = new Set();
  for (let n = 0; n < 400; n++) {
    x += dx; y += dy;
    if (x < 0 || y < 0 || x >= w || y >= h) { pts.push([x + 0.5 - dx * 0.5, y + 0.5 - dy * 0.5]); return { ok: false, pts, lit }; }
    const key = x + ',' + y + ',' + dx + ',' + dy; if (seen.has(key)) return { ok: false, pts, lit }; seen.add(key);
    const c = lv.rows[y][x];
    if (c === '#') { pts.push([x + 0.5 - dx * 0.5, y + 0.5 - dy * 0.5]); return { ok: false, pts, lit }; }
    if (c === 'S') { pts.push([x + 0.5, y + 0.5]); return { ok: true, pts, lit }; }
    if (c === 'L') lit.add(x + ',' + y);
    if (c === 'M') { pts.push([x + 0.5, y + 0.5]); const o = orient[x + ',' + y]; [dx, dy] = o === 0 ? [-dy, -dx] : [dy, dx]; }
  }
  return { ok: false, pts, lit };
}
let MC = {};
export function equinoxMirrors(progress = null, cfg = {}) {
  MC = cfg; const MIRROR_LEVELS = cfg.levels || MIRROR_LEVELS0, MIRROR_TEXT = cfg.text || MIRROR_TEXT0;
  return new Promise(async resolve => {
    const results = progress && progress.results ? progress.results.slice() : [];
    for (let s = results.length; s < MIRROR_LEVELS.length; s++) {
      const r = await mirrorStage(MIRROR_LEVELS[s], s);
      if (r.exit) { H.closeModal(); resolve({ exited: true, progress: { results } }); return; }
      results.push(r);
      await stageCard({ title: MC.done || 'The light reaches Vishnu!', stars: r.stars, lines: [`Turns: ${r.taps} (best possible: ${MIRROR_LEVELS[s].par})`], astro: MIRROR_TEXT[s].fact, btn: s < MIRROR_LEVELS.length - 1 ? (MC.next || 'Next chamber ▸') : 'Continue' });
    }
    H.closeModal();
    resolve({ stars: avgStars(results) });
  });
}
function mirrorStage(lv, idx) {
  const MIRROR_LEVELS = MC.levels || MIRROR_LEVELS0, MIRROR_TEXT = MC.text || MIRROR_TEXT0;
  return new Promise(resolve => {
    const T = MIRROR_TEXT[idx];
    const mirrors = []; for (let y = 0; y < lv.h; y++) for (let x = 0; x < lv.w; x++) if (lv.rows[y][x] === 'M') mirrors.push(x + ',' + y);
    let orient, taps, done = false;
    const lamps = []; for (let y = 0; y < lv.h; y++) for (let x = 0; x < lv.w; x++) if (lv.rows[y][x] === 'L') lamps.push(x + ',' + y);
    const reset = () => { orient = {}; mirrors.forEach((k, i) => orient[k] = +lv.init[i]); taps = 0; };
    reset();
    H.openModal(`<div class="game-head"><h2>${MC.name || 'Equinox Sunrise'} · ${T.title} (${idx + 1}/${MIRROR_LEVELS.length})</h2><div class="game-stats" id="gStats"></div><button class="gbtn exit-btn" id="mrExit">✕ Leave</button></div>
      <div class="mr-wrap${MC.skin ? ' skin-' + MC.skin : ''}"><div class="mr-board" id="mrBoard" style="--w:${lv.w};--h:${lv.h}"></div>
      <div class="mr-side">${MC.side || '<p><b>Bring the dawn light to Vishnu.</b></p><p>☀️ The sun rises on the right. Tap a mirror to turn it.</p>'}
      <ul class="mr-key"><li><span class="mr-ic m"></span> ${MC.mirror || 'Bronze mirror (tap to turn)'}</li><li><span class="mr-ic p"></span> ${MC.pillar || 'Stone tower (blocks light)'}</li>${lamps.length ? `<li><span class="mr-ic l">${MC.lamp || '🪔'}</span> ${MC.lampName || 'Oil lamp (must be lit)'}</li>` : ''}<li><span class="mr-ic s">${MC.goal || '🛕'}</span> ${MC.goalName || 'Vishnu\'s shrine'}</li></ul>
      <button class="gbtn" id="mrReset">↺ Reset</button></div></div>${tipBox('gTipText')}`);
    $('modal-card').classList.add('wide');
    $('gTipText').innerHTML = '<b>Astro:</b> ' + H.rich(T.tip);
    const board = $('mrBoard');
    let html = '';
    for (let y = 0; y < lv.h; y++) for (let x = 0; x < lv.w; x++) {
      const c = lv.rows[y][x];
      html += `<div class="mr-cell ${c === '#' ? 'p' : c === 'M' ? 'm' : c === 'L' ? 'l' : c === 'S' ? 's' : ''}" data-k="${x},${y}">${c === 'M' ? '<i></i>' : c === 'L' ? `<b>${MC.lamp || '🪔'}</b>` : c === 'S' ? `<b>${MC.goal || '🛕'}</b>` : c === '#' ? '<u></u>' : ''}</div>`;
    }
    html += `<div class="mr-sun" style="top:calc(${(lv.sun + 0.5) / lv.h * 100}% - 18px)">${MC.src || '☀️'}</div><svg class="mr-beam" viewBox="0 0 ${lv.w + 1} ${lv.h}" preserveAspectRatio="none"><polyline id="mrLine" /></svg>`;
    board.innerHTML = html;
    const draw = () => {
      board.querySelectorAll('.mr-cell.m').forEach(el => el.classList.toggle('b', orient[el.dataset.k] === 1));
      const t = mirrorTrace(lv, orient);
      $('mrLine').setAttribute('points', t.pts.map(p => p.join(',')).join(' '));
      board.querySelectorAll('.mr-cell.l').forEach(el => el.classList.toggle('lit', t.lit.has(el.dataset.k)));
      const win = t.ok && lamps.every(k => t.lit.has(k));
      board.querySelector('.mr-cell.s').classList.toggle('lit', t.ok);
      $('gStats').innerHTML = `Turns ${taps} · Best ${lv.par}${lamps.length ? ` · Lamps ${lamps.filter(k => t.lit.has(k)).length}/${lamps.length}` : ''}`;
      if (t.ok && !win) $('gTipText').innerHTML = '<b>Astro:</b> ' + (MC.halfLit || 'The light reaches Vishnu, but not every lamp is lit. The priests will not accept a half-lit dawn.');
      return win;
    };
    board.querySelectorAll('.mr-cell.m').forEach(el => el.onclick = () => {
      if (done) return; orient[el.dataset.k] ^= 1; taps++; sfx.click();
      if (draw()) {
        done = true; sfx.right(); board.classList.add('win');
        const stars = taps <= lv.par + 1 ? 3 : taps <= lv.par * 2 + 3 ? 2 : 1;
        setTimeout(() => resolve({ stars, taps }), 1300);
      }
    });
    $('mrReset').onclick = () => { if (done) return; sfx.click(); reset(); draw(); };
    $('mrExit').onclick = () => { sfx.click(); resolve({ exit: true }); };
    draw();
  });
}

/* =========================================================
   CHURNING THE OCEAN OF MILK: balance gods and demons on the serpent
   ========================================================= */
const CHURN_LEVELS = [{"slots": 4, "L": [2, 3], "R": [1, 1], "fixL": [], "fixR": [], "solL": [[1, 3], [2, 2]], "solR": [[3, 1], [4, 1]]}, {"slots": 5, "L": [4, 4, 4], "R": [3, 5], "fixL": [], "fixR": [], "solL": [[1, 4], [2, 4], [4, 4]], "solR": [[1, 3], [5, 5]]}, {"slots": 5, "L": [2, 2, 6], "R": [1, 6, 6], "fixL": [[2, 3]], "fixR": [[2, 2]], "solL": [[1, 2], [3, 2], [5, 6]], "solR": [[1, 6], [4, 1], [5, 6]]}, {"slots": 6, "L": [2, 7, 7, 7], "R": [2, 3, 5], "fixL": [], "fixR": [], "solL": [[1, 7], [2, 7], [3, 7], [5, 2]], "solR": [[4, 3], [5, 2], [6, 5]]}];
const CHURN_TEXT = [
  { title: 'The first pull', tip: 'Gods (devas) pull on the left, demons (asuras) on the right. Pull = strength × distance from the mountain. Place everyone so both sides pull exactly the same.', fact: 'In this Hindu story, gods and demons pulled the serpent Vasuki back and forth to spin Mount Mandara and churn the ocean, hoping to make amrita, the drink of immortality.', showNums: true },
  { title: 'Three gods, two demons', tip: 'A weak figure far out can match a strong one close in. That is exactly how a seesaw works.', fact: 'Vishnu helped by becoming a giant turtle, Kurma, and holding the mountain up on his back. You can see the whole story carved in a 49-meter-long relief at Angkor Wat.', showNums: true },
  { title: 'Indra and Bali hold their places', tip: 'The glowing figures cannot move. And now the totals are hidden: only the serpent\'s tilt tells you which side is winning.', fact: 'King Jayavarman VII was a Mahayana Buddhist, yet he lined the roads into Angkor Thom with 54 gods and 54 demons from this Hindu story. Blending traditions like this is called syncretism.', showNums: false },
  { title: 'The great churning', tip: 'Seven figures, six places each side, no totals. Think before you place: every move counts.', fact: 'Hinduism and Buddhism reached Southeast Asia from India through trade, not conquest. Khmer kings used Sanskrit names, Indian epics and Indian-style temples to show their power.', showNums: false },
];
const DEVA = ['Indra', 'Agni', 'Surya', 'Vayu', 'Varuna', 'Chandra', 'Yama'];
const ASURA = ['Bali', 'Rahu', 'Namuci', 'Vritra', 'Taraka', 'Shumbha'];
const CHURN_CFG = { levels: null, text: null, namesL: null, namesR: null, name: 'Churning the Ocean', nextTitle: 'The ocean churns!', doneTitle: 'The amrita rises!', nextBtn: 'Next pull ▸',
  scene: '<div class="ch-head">🐍</div></div><div class="ch-mount">⛰️<span>Mount Mandara</span></div><div class="ch-turtle">🐢</div>', trayL: 'Devas (gods)', trayR: 'Asuras (demons)',
  tot: (l, r) => `Gods pull <b>${l}</b> · Demons pull <b>${r}</b>`, level: 'The serpent is level...', moreL: 'The gods are pulling harder ◂', moreR: '▸ The demons are pulling harder',
  onlyL: 'Gods pull on the left side only.', onlyR: 'Demons pull on the right side only.', fixedMsg: n => `${n} will not budge. Work around them.`, occupied: 'Someone is already standing there. Tap them to send them back first.',
  uneven: 'Everyone is on the serpent, but the pull is uneven. Swap some places.', win: 'Perfect balance! The mountain spins and the ocean foams.', unit: 'strength', sideL: 'gods\'', sideR: 'demons\'', cls: '' };
export function churnOcean(progress = null, cfg = {}) {
  const C = { ...CHURN_CFG, levels: CHURN_LEVELS, text: CHURN_TEXT, namesL: DEVA, namesR: ASURA, ...cfg };
  return new Promise(async resolve => {
    const results = progress && progress.results ? progress.results.slice() : [];
    for (let s = results.length; s < C.levels.length; s++) {
      const r = await churnStage(C.levels[s], s, C);
      if (r.exit) { H.closeModal(); resolve({ exited: true, progress: { results } }); return; }
      results.push(r);
      await stageCard({ title: s < C.levels.length - 1 ? C.nextTitle : C.doneTitle, stars: r.stars, lines: [`Moves: ${r.moves} · Hints: ${r.hints}`], astro: C.text[s].fact, btn: s < C.levels.length - 1 ? C.nextBtn : 'Continue' });
    }
    H.closeModal();
    resolve({ stars: avgStars(results) });
  });
}
function churnStage(lv, idx, C) {
  return new Promise(resolve => {
    const T = C.text[idx], N = lv.slots;
    // figures: {side, str, name, fixed, slot}
    let F, moves, hints = 0, sel = null, done = false;
    const reset = () => {
      F = [];
      lv.fixL.forEach(([s, v]) => F.push({ side: 'L', str: v, fixed: true, slot: s }));
      lv.fixR.forEach(([s, v]) => F.push({ side: 'R', str: v, fixed: true, slot: s }));
      lv.L.forEach(v => F.push({ side: 'L', str: v, fixed: false, slot: null }));
      lv.R.forEach(v => F.push({ side: 'R', str: v, fixed: false, slot: null }));
      let di = 0, ai = 0; F.forEach(f => f.name = f.side === 'L' ? C.namesL[di++ % C.namesL.length] : C.namesR[ai++ % C.namesR.length]);
      moves = 0; sel = null;
    };
    reset();
    const free = () => F.filter(f => !f.fixed).length;
    H.openModal(`<div class="game-head"><h2>${C.name} · ${T.title} (${idx + 1}/${C.levels.length})</h2><div class="game-stats" id="gStats"></div><button class="gbtn exit-btn" id="chExit">✕ Leave</button></div>
      <div class="ch-scene ${C.cls}"><div class="ch-beam" id="chBeam"><div class="ch-slots" id="chSlots"></div>${C.scene}</div>
      <div class="ch-tot" id="chTot"></div>
      <div class="ch-trays"><div class="ch-tray" id="trayL"><h4>${C.trayL}</h4><div></div></div><div class="ch-tray" id="trayR"><h4>${C.trayR}</h4><div></div></div></div>
      <div class="kx-actions"><button class="gbtn" id="chHint">💡 Hint</button><button class="gbtn" id="chReset">↺ Reset</button></div>${tipBox('gTipText')}`);
    $('modal-card').classList.add('wide');
    const tip = t => $('gTipText').innerHTML = '<b>Astro:</b> ' + H.rich(t);
    tip(T.tip);
    const tok = (f, i) => `<button class="ch-tok ${f.side}${f.fixed ? ' fixed' : ''}${sel === i ? ' sel' : ''}" data-i="${i}"><b>${f.str}</b><span>${f.name}</span></button>`;
    const torque = side => F.filter(f => f.side === side && f.slot).reduce((a, f) => a + f.str * f.slot, 0);
    function draw() {
      let s = '';
      for (let k = N; k >= 1; k--) s += slotHtml('L', k);
      s += '<div class="ch-gap"></div>';
      for (let k = 1; k <= N; k++) s += slotHtml('R', k);
      $('chSlots').innerHTML = s; $('chSlots').style.setProperty('--n', N * 2 + 1);
      ['L', 'R'].forEach(side => { $('tray' + side).querySelector('div').innerHTML = F.map((f, i) => f.side === side && !f.slot ? tok(f, i) : '').join('') || '<em>All placed</em>'; });
      const tl = torque('L'), tr = torque('R');
      const ang = Math.max(-12, Math.min(12, (tr - tl) * 0.9));
      $('chBeam').style.transform = `rotate(${ang}deg)`;
      $('chTot').innerHTML = T.showNums ? C.tot(tl, tr) : (tl === tr ? C.level : tl > tr ? C.moreL : C.moreR);
      $('gStats').innerHTML = `Moves ${moves} · Hints ${hints}`;
      document.querySelectorAll('.ch-tok').forEach(b => b.onclick = e => { e.stopPropagation(); clickTok(+b.dataset.i); });
      document.querySelectorAll('.ch-slot').forEach(b => b.onclick = () => clickSlot(b.dataset.side, +b.dataset.k));
      checkWin(tl, tr);
    }
    function slotHtml(side, k) {
      const i = F.findIndex(f => f.side === side && f.slot === k);
      return `<div class="ch-slot ${side}${sel !== null && F[sel].side === side && i < 0 ? ' open' : ''}" data-side="${side}" data-k="${k}"><small>${k}</small>${i >= 0 ? tok(F[i], i) : ''}</div>`;
    }
    function clickTok(i) {
      if (done) return; const f = F[i];
      if (f.fixed) { tip(C.fixedMsg(f.name)); return; }
      if (f.slot) { f.slot = null; moves++; sel = null; sfx.click(); draw(); return; }
      sel = sel === i ? null : i; sfx.click(); draw();
    }
    function clickSlot(side, k) {
      if (done || sel === null) return; const f = F[sel];
      if (f.side !== side) { tip(f.side === 'L' ? C.onlyL : C.onlyR); return; }
      if (F.some(g => g.side === side && g.slot === k)) { tip(C.occupied); return; }
      f.slot = k; moves++; sel = null; sfx.click(); draw();
    }
    function checkWin(tl, tr) {
      if (done || F.some(f => !f.slot) || tl !== tr) { if (!done && !F.some(f => !f.slot)) tip(C.uneven); return; }
      done = true; sfx.right(); document.querySelector('.ch-scene').classList.add('win');
      tip(C.win);
      const n = free(), eff = moves + hints * 3;
      setTimeout(() => resolve({ stars: eff <= n + 2 ? 3 : eff <= 2 * n + 4 ? 2 : 1, moves, hints }), 1600);
    }
    $('chHint').onclick = () => {
      if (done) return;
      const sol = [...lv.solL.map(([s, v]) => ['L', s, v]), ...lv.solR.map(([s, v]) => ['R', s, v])];
      const need = sol.find(([side, s, v]) => !F.some(f => f.side === side && f.slot === s && f.str === v));
      if (!need) return;
      const [side, s, v] = need;
      F.filter(f => f.side === side && f.slot === s && !f.fixed).forEach(f => f.slot = null);
      const f = F.find(g => g.side === side && !g.fixed && g.str === v && !(sol.some(([sd, ss, vv]) => sd === side && ss === g.slot && vv === g.str)));
      if (f) { f.slot = s; hints++; sfx.talk(); tip(`Hint: put ${C.unit} ${v} at place ${s} on the ${side === 'L' ? C.sideL : C.sideR} side.`); }
      sel = null; draw();
    };
    $('chReset').onclick = () => { if (done) return; sfx.click(); const h = hints; reset(); hints = h; draw(); };
    $('chExit').onclick = () => { sfx.click(); resolve({ exit: true }); };
    draw();
  });
}
