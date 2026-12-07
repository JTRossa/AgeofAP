// Cusco puzzles: the Quipu Code (read and tie knotted-cord records) and Roads and Bridges
// (a Hashiwokakero logic puzzle; levels generated and checked for a single solution by tools/gen_hashi.py).
import { sfx } from './audio.js';

const $ = id => document.getElementById(id);
let H = null;
export function initPuzzles4(helpers) { H = helpers; }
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
   THE QUIPU CODE
   Knots: hundreds near the top, tens in the middle, ones at the bottom. No knots = zero.
   ========================================================= */
const QUIPU = [
  { mode: 'read', title: 'Counting llamas', cords: [['Chinchaysuyu', 243], ['Antisuyu', 108], ['Collasuyu', 350], ['Cuntisuyu', 72]],
    tip: 'Read each cord. Knots near the top are hundreds, the middle are tens, the bottom are ones. Type the number under each cord.',
    fact: 'The Inca called their empire Tawantinsuyu, "the four parts together". These four cords are its four quarters, all meeting at Cusco.' },
  { mode: 'tie', title: 'Recording the mit\'a', cords: [['Chinchaysuyu', 125], ['Antisuyu', 240], ['Collasuyu', 306], ['Cuntisuyu', 98]],
    tip: 'Now you are the quipucamayoc, the knot-keeper. Tie each number of mit\'a workers. Use ▲ and ▼ to add or remove knots in each band.',
    fact: 'The mit\'a was the Inca labor system: instead of paying taxes in money, every household owed the state turns of work on roads, farms, mines and in the army.' },
  { mode: 'sum', title: 'The torn cord', cords: [['Storehouse 1', 134], ['Storehouse 2', 207], ['Storehouse 3', 226], ['Storehouse 4', 85], ['Storehouse 5', 160]], missing: 2,
    tip: 'One cord is torn! But quipu makers often tied a top cord that holds the total of all the others. Work out what the torn cord said and tie it again.',
    fact: 'Real quipus do this: a top cord sums the pendant cords, a built-in check. With no writing system, the Inca ran an empire of about 10 million people on knotted strings.' },
];
export function quipuCode(progress = null) {
  return runStages(QUIPU, quipuStage, (r, s) => stageCard({ title: ['Llamas counted!', 'Workers recorded!', 'The record is whole again!'][s], stars: r.stars, lines: [`Checks: ${r.checks}`], astro: QUIPU[s].fact, btn: s < QUIPU.length - 1 ? 'Next quipu ▸' : 'Continue' }), progress);
}
function quipuSvg(cords, knotsOf, opts = {}) {
  const n = cords.length, W = 120 * n + 40, Hh = 300;
  let s = `<svg viewBox="0 0 ${W} ${Hh + (opts.top ? 0 : 0)}" class="qp-svg">`;
  s += `<path d="M10 24 Q ${W / 2} 6 ${W - 10} 24" stroke="#7a4a22" stroke-width="9" fill="none" stroke-linecap="round"/>`;
  if (opts.top !== undefined) { s += `<line x1="${W / 2}" y1="16" x2="${W / 2 + 40}" y2="-60" stroke="#a8281c" stroke-width="6"/>`; }
  for (let i = 0; i < n; i++) {
    const x = 40 + i * 120 + 40, torn = opts.torn === i && !opts.tornFixed;
    const color = ['#c0392b', '#2e86c1', '#d4a017', '#27ae60', '#8e44ad', '#e67e22'][i % 6];
    s += `<line x1="${x}" y1="22" x2="${x}" y2="${torn ? 150 : 270}" stroke="${color}" stroke-width="6" stroke-linecap="round"/>`;
    if (torn) { s += `<path d="M${x - 8} 150 l6 10 l4 -8 l6 12" stroke="${color}" stroke-width="4" fill="none"/><text x="${x}" y="200" text-anchor="middle" font-size="40" fill="#7a4a22">?</text>`; continue; }
    const k = knotsOf(i); // [h, t, o]
    [[k[0], 60], [k[1], 135], [k[2], 205]].forEach(([c, y0], band) => {
      for (let j = 0; j < c; j++) {
        const yy = y0 + j * (band === 2 ? 7 : 8) - (c - 1) * (band === 2 ? 3.5 : 4);
        s += band === 2 ? `<ellipse cx="${x}" cy="${yy}" rx="9" ry="4.5" fill="#5a3a1a" stroke="#2a1a0a" stroke-width="1.5"/>` : `<circle cx="${x}" cy="${yy}" r="6.5" fill="#5a3a1a" stroke="#2a1a0a" stroke-width="1.5"/>`;
      }
    });
  }
  s += `<g class="qp-bands"><text x="6" y="64" font-size="13" fill="#7a6a4a">100s</text><text x="6" y="139" font-size="13" fill="#7a6a4a">10s</text><text x="6" y="209" font-size="13" fill="#7a6a4a">1s</text></g>`;
  s += '</svg>';
  return s;
}
const digits = v => [Math.floor(v / 100) % 10, Math.floor(v / 10) % 10, v % 10];
function quipuStage(st, idx) {
  return new Promise(resolve => {
    let checks = 0, done = false;
    const n = st.cords.length;
    const tie = st.cords.map(() => [0, 0, 0]);
    const total = st.cords.reduce((a, c) => a + c[1], 0);
    H.openModal(`<div class="game-head"><h2>The Quipu Code · ${st.title} (${idx + 1}/${QUIPU.length})</h2><div class="game-stats" id="gStats"></div><button class="gbtn exit-btn" id="qpExit">✕ Leave</button></div>
      ${st.mode === 'sum' ? `<div class="qp-top">Top cord (the total of all five): <b class="qp-total">${total}</b> measures of maize <span id="qpTopKnots"></span></div>` : ''}
      <div class="qp-box" style="width:min(100%, ${(120 * n + 40) * 0.9}px)"><div class="qp-wrap" id="qpWrap"></div><div class="qp-ctrls" id="qpCtrls" style="grid-template-columns: 20fr repeat(${n}, 120fr) 20fr"></div></div>
      <div class="kx-actions" style="justify-content:center"><button class="gbtn go" id="qpCheck">Check the quipu</button></div>${tipBox('gTipText')}`);
    $('modal-card').classList.add('wide');
    const tip = t => $('gTipText').innerHTML = '<b>Astro:</b> ' + H.rich(t);
    tip(st.tip);
    const draw = () => {
      $('qpWrap').innerHTML = quipuSvg(st.cords, i => st.mode === 'read' ? digits(st.cords[i][1]) : st.mode === 'tie' ? tie[i] : (i === st.missing ? tie[i] : digits(st.cords[i][1])), st.mode === 'sum' ? { torn: st.missing, tornFixed: tie[st.missing].some(Boolean) } : {});
      $('gStats').textContent = `Checks ${checks}`;
    };
    $('qpCtrls').innerHTML = st.cords.map(([name, v], i) => {
      let inner = '';
      if (st.mode === 'read') inner = `<input type="number" min="0" max="999" class="qp-in" data-i="${i}" placeholder="?">`;
      else if (st.mode === 'tie' || i === st.missing) inner = `<div class="qp-step">${['100s', '10s', '1s'].map((b, k) => `<div><button class="qp-b" data-i="${i}" data-k="${k}" data-d="1">▲</button><span id="qpd${i}${k}">0</span><button class="qp-b" data-i="${i}" data-k="${k}" data-d="-1">▼</button><small>${b}</small></div>`).join('')}</div>${st.mode === 'tie' ? `<b class="qp-target">${v}</b>` : ''}`;
      else inner = '<small class="qp-read">read the knots</small>';
      return `<div class="qp-ctl"><span class="qp-name">${name}</span>${inner}</div>`;
    }).join('') + '<div></div>';
    document.querySelectorAll('.qp-b').forEach(b => b.onclick = () => {
      if (done) return; const i = +b.dataset.i, k = +b.dataset.k; tie[i][k] = Math.max(0, Math.min(9, tie[i][k] + +b.dataset.d));
      $(`qpd${i}${k}`).textContent = tie[i][k]; sfx.click(); draw();
    });
    $('qpCheck').onclick = () => {
      if (done) return; checks++;
      let wrong = [];
      if (st.mode === 'read') document.querySelectorAll('.qp-in').forEach(inp => { const i = +inp.dataset.i; const ok = +inp.value === st.cords[i][1] && inp.value !== ''; inp.classList.toggle('bad', !ok); inp.classList.toggle('good', ok); if (!ok) wrong.push(st.cords[i][0]); });
      else st.cords.forEach(([name, v], i) => { if ((st.mode === 'tie' || i === st.missing) && tie[i][0] * 100 + tie[i][1] * 10 + tie[i][2] !== v) wrong.push(name); });
      if (!wrong.length) {
        done = true; sfx.right(); tip('The quipu is correct. A quipucamayoc would be proud.');
        setTimeout(() => resolve({ stars: checks <= 1 ? 3 : checks <= 3 ? 2 : 1, checks }), 1200);
      } else {
        sfx.wrong();
        tip(st.mode === 'sum' ? 'Not quite. Read the four whole cords from their knots, add them up, then subtract from the top cord\'s total.' : `Check ${wrong.join(', ')} again. Remember: no knots in a band means zero.`);
        $('gStats').textContent = `Checks ${checks}`;
      }
    };
    $('qpExit').onclick = () => { sfx.click(); resolve({ exit: true }); };
    draw();
  });
}

/* =========================================================
   ROADS AND BRIDGES (Hashiwokakero)
   ========================================================= */
const HASHI = [{"w": 6, "h": 6, "islands": [[0, 1, 1], [0, 4, 2], [2, 1, 3], [2, 4, 5], [5, 2, 2], [5, 4, 3]], "sol": [[[0, 1], [2, 1], 1], [[0, 4], [2, 4], 2], [[2, 1], [2, 4], 2], [[2, 4], [5, 4], 1], [[5, 2], [5, 4], 2]]}, {"w": 7, "h": 7, "islands": [[0, 3, 1], [0, 6, 1], [2, 0, 3], [2, 3, 2], [3, 6, 2], [4, 0, 3], [4, 3, 2], [6, 0, 3], [6, 3, 6], [6, 6, 3]], "sol": [[[0, 3], [2, 3], 1], [[0, 6], [3, 6], 1], [[2, 0], [4, 0], 2], [[2, 0], [2, 3], 1], [[3, 6], [6, 6], 1], [[4, 0], [6, 0], 1], [[4, 3], [6, 3], 2], [[6, 0], [6, 3], 2], [[6, 3], [6, 6], 2]]}, {"w": 9, "h": 9, "islands": [[0, 0, 1], [0, 2, 4], [0, 5, 2], [0, 7, 1], [2, 5, 2], [3, 0, 1], [3, 2, 4], [6, 0, 1], [6, 2, 4], [6, 5, 4], [8, 0, 3], [8, 2, 4], [8, 4, 2], [8, 7, 1]], "sol": [[[0, 0], [0, 2], 1], [[0, 2], [3, 2], 2], [[0, 2], [0, 5], 1], [[0, 5], [0, 7], 1], [[2, 5], [6, 5], 2], [[3, 0], [3, 2], 1], [[3, 2], [6, 2], 1], [[6, 0], [8, 0], 1], [[6, 2], [8, 2], 1], [[6, 2], [6, 5], 2], [[8, 0], [8, 2], 2], [[8, 2], [8, 4], 1], [[8, 4], [8, 7], 1]]}];
const HASHI_TEXT = [
  { title: 'The valley road', tip: 'Each way station (tambo) shows how many roads and bridges must meet there. Tap one tambo, then another in a straight line, to build a road. Tap again for a double road, a third time to remove it.', fact: 'The Inca road network, the Qhapaq Ñan, ran about 40,000 km through mountains, deserts and jungle, from today\'s Colombia to Chile.' },
  { title: 'The high passes', tip: 'Roads cannot cross each other, and every tambo must end up connected to all the others.', fact: 'Tambos were way stations about a day\'s walk apart, stocked with food, cloth and weapons from state storehouses for soldiers and officials on the move.' },
  { title: 'The empire in one network', tip: 'Start with the certain ones: a tambo marked 8 needs double roads in all four directions. A tambo with one neighbor must use it.', fact: 'Relay runners called chasquis carried messages and quipus along the roads, each running a short stage. A message could cover about 240 km in a day.' },
];
const HASHI_CFG = { name: 'Roads and Bridges', done: 'The chasquis can run!', next: 'Next region ▸', cls: '',
  side: '<p><b>Link every tambo.</b></p><p>Tap a tambo, then another in line with it. Tap the same pair again for a double road, and once more to remove it.</p><p>The number is how many roads meet there. Roads cannot cross. All tambos must join into one network.</p>',
  straight: 'Roads must run straight: pick a tambo in the same row or column.', inway: 'Another tambo is in the way.', cross: 'Roads cannot cross.',
  win: 'Every tambo is linked. The chasquis can carry messages across the whole empire.', split: 'All the numbers match, but the network is split in two. Every tambo must connect to every other one.',
  fix: 'Hint: I fixed a road that was wrong.', build: 'Hint: I built one road for you.' };
export function roadsBridges(progress = null, cfg = {}) {
  const C = { ...HASHI_CFG, levels: HASHI, text: HASHI_TEXT, ...cfg };
  return runStages(C.levels, (lv, i) => hashiStage(lv, i, C), (r, s) => stageCard({ title: C.done, stars: r.stars, lines: [`Moves: ${r.moves} · Hints: ${r.hints}`], astro: C.text[s].fact, btn: s < C.levels.length - 1 ? C.next : 'Continue' }), progress);
}
function hashiStage(lv, idx, CF) {
  return new Promise(resolve => {
    const T = CF.text[idx];
    const isl = lv.islands.map(([x, y, n]) => ({ x, y, n }));
    const at = (x, y) => isl.findIndex(i => i.x === x && i.y === y);
    const key = (a, b) => a < b ? a + '-' + b : b + '-' + a;
    let br = new Map(), sel = -1, moves = 0, hints = 0, done = false;
    const solMap = new Map(lv.sol.map(([a, b, v]) => [key(at(a[0], a[1]), at(b[0], b[1])), v]));
    H.openModal(`<div class="game-head"><h2>${CF.name} · ${T.title} (${idx + 1}/${CF.levels.length})</h2><div class="game-stats" id="gStats"></div><button class="gbtn exit-btn" id="hsExit">✕ Leave</button></div>
      <div class="hs-wrap ${CF.cls}"><div class="hs-board" id="hsBoard"></div><div class="hs-side">${CF.side}<div class="kx-actions"><button class="gbtn" id="hsHint">💡 Hint</button><button class="gbtn" id="hsReset">↺ Reset</button></div></div></div>${tipBox('gTipText')}`);
    $('modal-card').classList.add('wide');
    const tip = t => $('gTipText').innerHTML = '<b>Astro:</b> ' + H.rich(t);
    tip(T.tip);
    const cellsOf = (a, b) => { const A = isl[a], B = isl[b], out = []; if (A.x === B.x) for (let y = Math.min(A.y, B.y) + 1; y < Math.max(A.y, B.y); y++) out.push(A.x + ',' + y); else for (let x = Math.min(A.x, B.x) + 1; x < Math.max(A.x, B.x); x++) out.push(x + ',' + A.y); return out; };
    const blocked = (a, b) => {
      const A = isl[a], B = isl[b]; if (A.x !== B.x && A.y !== B.y) return CF.straight;
      const cs = cellsOf(a, b);
      if (cs.some(c => { const [x, y] = c.split(',').map(Number); return at(x, y) >= 0; })) return CF.inway;
      const horiz = A.y === B.y;
      for (const [k, v] of br) { if (!v) continue; const [p, q] = k.split('-').map(Number); if ((isl[p].y === isl[q].y) === horiz) continue; const other = new Set(cellsOf(p, q)); if (cs.some(c => other.has(c))) return CF.cross; }
      return null;
    };
    const degree = i => { let d = 0; for (const [k, v] of br) { const [p, q] = k.split('-').map(Number); if (p === i || q === i) d += v; } return d; };
    const connected = () => { const seen = new Set([0]), st = [0]; while (st.length) { const u = st.pop(); for (const [k, v] of br) { if (!v) continue; const [p, q] = k.split('-').map(Number); const w = p === u ? q : q === u ? p : -1; if (w >= 0 && !seen.has(w)) { seen.add(w); st.push(w); } } } return seen.size === isl.length; };
    function draw() {
      const W = lv.w, Hh = lv.h, c = 100 / Math.max(W, Hh);
      let s = `<svg viewBox="-0.6 -0.6 ${W + 0.2} ${Hh + 0.2}" class="hs-svg">`;
      for (let x = 0; x < W; x++) for (let y = 0; y < Hh; y++) s += `<circle cx="${x}" cy="${y}" r="0.04" fill="#b9a57c"/>`;
      for (const [k, v] of br) {
        if (!v) continue; const [p, q] = k.split('-').map(Number); const A = isl[p], B = isl[q];
        const off = v === 2 ? 0.09 : 0; const vert = A.x === B.x;
        for (const o of v === 2 ? [-off, off] : [0]) s += `<line x1="${A.x + (vert ? o : 0)}" y1="${A.y + (vert ? 0 : o)}" x2="${B.x + (vert ? o : 0)}" y2="${B.y + (vert ? 0 : o)}" stroke="#7a4a22" stroke-width="0.09" stroke-linecap="round"/>`;
      }
      isl.forEach((I, i) => {
        const d = degree(i), cls = d === I.n ? 'ok' : d > I.n ? 'over' : '';
        s += `<g class="hs-isl ${cls}${sel === i ? ' sel' : ''}" data-i="${i}"><circle cx="${I.x}" cy="${I.y}" r="0.36"/><text x="${I.x}" y="${I.y + 0.13}" text-anchor="middle" font-size="0.4" font-weight="700">${I.n}</text></g>`;
      });
      s += '</svg>';
      $('hsBoard').innerHTML = s;
      document.querySelectorAll('.hs-isl').forEach(g => g.onclick = () => clickIsl(+g.dataset.i));
      $('gStats').textContent = `Moves ${moves} · Hints ${hints}`;
    }
    function clickIsl(i) {
      if (done) return;
      if (sel < 0 || sel === i) { sel = sel === i ? -1 : i; sfx.click(); draw(); return; }
      const k = key(sel, i), cur = br.get(k) || 0;
      if (!cur) { const why = blocked(sel, i); if (why) { tip(why); sfx.wrong(); sel = i; draw(); return; } }
      br.set(k, (cur + 1) % 3); moves++; sfx.click(); sel = -1; draw(); check();
    }
    function check() {
      if (isl.every((I, i) => degree(i) === I.n) && connected()) {
        done = true; sfx.right(); tip(CF.win);
        const min = lv.sol.reduce((a, b) => a + b[2], 0) * 0 + lv.sol.length, eff = moves + hints * 3;
        setTimeout(() => resolve({ stars: eff <= lv.sol.reduce((a, b) => a + b[2], 0) + 3 ? 3 : eff <= 2 * lv.sol.reduce((a, b) => a + b[2], 0) + 6 ? 2 : 1, moves, hints }), 1300);
      } else if (isl.every((I, i) => degree(i) === I.n)) tip(CF.split);
    }
    $('hsHint').onclick = () => {
      if (done) return;
      for (const [k, v] of br) if (v && (solMap.get(k) || 0) !== v) { br.set(k, solMap.get(k) || 0); hints++; tip(CF.fix); sfx.talk(); draw(); check(); return; }
      for (const [k, v] of solMap) if ((br.get(k) || 0) !== v) { br.set(k, v); hints++; tip(CF.build); sfx.talk(); draw(); check(); return; }
    };
    $('hsReset').onclick = () => { if (done) return; br = new Map(); sel = -1; sfx.click(); draw(); };
    $('hsExit').onclick = () => { sfx.click(); resolve({ exit: true }); };
    draw();
  });
}
