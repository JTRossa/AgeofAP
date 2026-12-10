// Venice puzzles: Contain the Pestilence (new: a "firefighter" puzzle; tools/gen_venice.py searches every
// quarantine plan to find the most households that can be saved) and the Bridges of Venice (the hashi engine).
import { sfx } from './audio.js';
import { roadsBridges } from './puzzles4.js';

const $ = id => document.getElementById(id);
let H = null;
export function initPuzzles11(helpers) { H = helpers; }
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

/* ===================== CONTAIN THE PESTILENCE ===================== */
const PLAGUE0 = [{"title": "The first case", "per": 1, "map": ["......", "......", "..X...", "......", "~~....", "~~...."], "best": 13, "plan": [[[3, 2]], [[3, 3]], [[3, 4]], [[3, 5]], [[0, 5]]]}, {"title": "Across the canal", "per": 1, "map": [".......", "...~...", ".X.~...", "...~...", ".......", "~~.~~..", "......."], "best": 32, "plan": [[[1, 1]], [[1, 2]], [[4, 2]], [[0, 1]]]}, {"title": "Two ships, one city", "per": 2, "map": [".......", ".X..~..", "....~..", "~.~~~.~", ".......", "..~..X.", "......."], "best": 26, "plan": [[[1, 2], [2, 1]], [[0, 2], [3, 5]], [[4, 3], [6, 3]]]}];
const PLAGUE_TEXT0 = [
  { tip: 'Each day, quarantine one household next to the sick (tap it). Then the sickness spreads to every unprotected household beside a sick one. It cannot cross canals. Save as many as you can.', fact: 'The Black Death reached Venice early in 1348 on ships from the Black Sea. Within 18 months, perhaps half of the city\'s people had died.' },
  { tip: 'The canal slows the sickness down. Think ahead: block the narrow places where it can slip through, not just the houses next to it.', fact: 'Venice appointed three officials in 1348 to fight the plague: they buried the dead on outlying islands and inspected ships. It was one of the first public health boards in Europe.' },
  { tip: 'Two ships brought the sickness to two places at once. Now you can quarantine two households each day. Protect the biggest neighborhoods.', fact: 'Nobody in 1348 knew about germs. The plague was caused by bacteria carried by fleas on rats, and it also spread from person to person. Yet isolation worked: in 1423 Venice built the first permanent quarantine hospital, the lazaretto.' },
];
let PC = {};
const PI = () => PC.icons || { s: '☠', q: '🚧', h: '🏠' };
function plagueStage(lv, idx) {
  const PLAGUE = PC.levels || PLAGUE0, PLAGUE_TEXT = PC.text || PLAGUE_TEXT0;
  return new Promise(resolve => {
    const T = PLAGUE_TEXT[idx], g = lv.map, HH = g.length, W = g[0].length;
    let inf, grd, day, placed, hist, hints = 0, done = false, onPlan;
    const reset = () => { inf = new Set(); grd = new Set(); g.forEach((row, r) => [...row].forEach((ch, c) => { if (ch === 'X') inf.add(r + ',' + c); })); day = 1; placed = []; hist = []; onPlan = true; };
    reset();
    const total = g.join('').replace(/~/g, '').length;
    const nbs = (r, c) => [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]].filter(([a, b]) => a >= 0 && a < HH && b >= 0 && b < W && g[a][b] !== '~');
    const frontier = () => { const f = new Set(); inf.forEach(k => { const [r, c] = k.split(',').map(Number); nbs(r, c).forEach(([a, b]) => { const kk = a + ',' + b; if (!inf.has(kk) && !grd.has(kk)) f.add(kk); }); }); return f; };
    H.openModal(`<div class="game-head"><h2>${PC.name || 'Contain the Pestilence'} · ${lv.title} (${idx + 1}/${PLAGUE.length})</h2><div class="game-stats" id="gStats"></div><button class="gbtn exit-btn" id="plExit">✕ Leave</button></div>
      <div class="pl-wrap"><div class="pl-grid" id="plGrid" style="--w:${W}"></div>
      <div class="pl-side"><div class="pl-count" id="plCount"></div><ul class="cv-legend"><li><span class="cv-k pl-k s">${PI().s}</span> ${PC.sickName || 'Sick household'}</li><li><span class="cv-k pl-k q">${PI().q}</span> ${PC.safeName || 'Quarantined (safe)'}</li><li><span class="cv-k pl-k h">${PI().h}</span> Healthy</li><li><span class="cv-k pl-k w">≈</span> ${PC.waterName || 'Canal'}</li></ul>
      <div class="kx-actions"><button class="gbtn" id="plUndo">↶ Undo day</button><button class="gbtn" id="plHint">💡 Hint</button><button class="gbtn" id="plReset">↺ Restart</button></div></div></div>${tipBox('gTipText')}`);
    $('modal-card').classList.add('wide');
    const tip = t => $('gTipText').innerHTML = '<b>Astro:</b> ' + H.rich(t);
    tip(T.tip);
    function draw() {
      const f = done ? new Set() : frontier();
      let h = '';
      for (let r = 0; r < HH; r++) for (let c = 0; c < W; c++) {
        const k = r + ',' + c, ch = g[r][c];
        const cls = ch === '~' ? 'w' : inf.has(k) ? 's' : grd.has(k) ? 'q' : 'h';
        h += `<button class="pl-c ${cls}${f.has(k) ? ' can' : ''}" data-k="${k}">${cls === 'w' ? '' : PI()[cls]}</button>`;
      }
      $('plGrid').innerHTML = h;
      const healthy = total - inf.size;
      $('plCount').innerHTML = `<b>Day ${day}</b><br>Healthy households: <b>${healthy}</b> of ${total}<br>Best possible: ${lv.best}<br>${done ? '' : `${PC.leftLabel || 'Quarantines left today:'} <b>${lv.per - placed.length}</b>`}`;
      $('gStats').innerHTML = `Day ${day} · Hints ${hints}`;
      document.querySelectorAll('.pl-c.can').forEach(b => b.onclick = () => place(b.dataset.k));
    }
    function place(k) {
      if (done) return;
      if (!placed.length) hist.push({ inf: new Set(inf), grd: new Set(grd), day, onPlan });
      grd.add(k); placed.push(k); sfx.click();
      const f = frontier();
      if (placed.length < lv.per && f.size) { draw(); return; }
      // end of day: check plan, then spread
      const step = lv.plan[day - 1];
      if (onPlan && !(step && step.length === placed.length && step.every(([r, c]) => placed.includes(r + ',' + c)))) onPlan = false;
      const add = []; inf.forEach(kk => { const [r, c] = kk.split(',').map(Number); nbs(r, c).forEach(([a, b]) => { const n = a + ',' + b; if (!grd.has(n)) add.push(n); }); });
      add.forEach(n => inf.add(n)); placed = []; day++;
      if (add.length) sfx.wrong();
      if (!frontier().size) {
        done = true; const saved = total - inf.size; draw();
        tip(saved >= lv.best ? `${PC.contained || 'The sickness is contained!'} ${saved} households saved: the best possible.` : `${PC.burned || 'The sickness has burned itself out.'} ${saved} households saved. The best possible was ${lv.best}.`);
        const gap = lv.best - saved + hints;
        setTimeout(() => resolve({ stars: gap <= 0 ? 3 : gap <= 3 ? 2 : 1, saved, hints }), 1700); return;
      }
      tip(`Day ${day}. ${PC.spread || 'The sickness spread to'} ${add.length} more household${add.length === 1 ? '' : 's'}.`);
      draw();
    }
    $('plUndo').onclick = () => { if (done) return; if (placed.length) { placed.forEach(k => grd.delete(k)); placed = []; hist.pop(); } else if (hist.length) { const h = hist.pop(); inf = h.inf; grd = h.grd; day = h.day; onPlan = h.onPlan; } sfx.click(); draw(); };
    $('plReset').onclick = () => { if (done) return; reset(); sfx.click(); tip(T.tip); draw(); };
    $('plHint').onclick = () => {
      if (done) return;
      const step = lv.plan[day - 1];
      if (!onPlan || !step) { tip('Your plan has left the best path. Undo a day or Restart, and I can show you the way.'); return; }
      const next = step.map(([r, c]) => r + ',' + c).find(k => !placed.includes(k));
      if (!next) return;
      hints++; sfx.talk(); draw();
      const el = document.querySelector(`.pl-c[data-k="${next}"]`); if (el) el.classList.add('hint');
      tip(PC.hint || 'Hint: quarantine the flashing household.');
    };
    $('plExit').onclick = () => { sfx.click(); resolve({ exit: true }); };
    draw();
  });
}
export async function containPestilence(progress = null, cfg = {}) {
  PC = cfg; const PLAGUE = cfg.levels || PLAGUE0, PLAGUE_TEXT = cfg.text || PLAGUE_TEXT0;
  const results = progress && progress.results ? progress.results.slice() : [];
  for (let s = results.length; s < PLAGUE.length; s++) {
    const r = await plagueStage(PLAGUE[s], s);
    if (r.exit) { H.closeModal(); return { exited: true, progress: { results } }; }
    results.push(r);
    await stageCard({ title: s < PLAGUE.length - 1 ? (PC.done || 'The district is sealed') : (PC.last || 'The city survives'), stars: r.stars, lines: [`Households saved: ${r.saved} (best possible: ${PLAGUE[s].best}) · Hints: ${r.hints}`], astro: PLAGUE_TEXT[s].fact, btn: s < PLAGUE.length - 1 ? (PC.next || 'Next district ▸') : 'Continue' });
  }
  H.closeModal();
  return { stars: avgStars(results) };
}

/* ===================== THE BRIDGES OF VENICE (hashi engine) ===================== */
const VBRIDGE = [{"w": 7, "h": 7, "islands": [[0, 2, 2], [0, 4, 4], [0, 6, 1], [1, 1, 1], [3, 1, 2], [3, 4, 4], [6, 1, 2], [6, 4, 4]], "sol": [[[0, 2], [0, 4], 2], [[0, 4], [3, 4], 1], [[0, 4], [0, 6], 1], [[1, 1], [3, 1], 1], [[3, 1], [3, 4], 1], [[3, 4], [6, 4], 2], [[6, 1], [6, 4], 2]]}, {"w": 8, "h": 8, "islands": [[0, 0, 1], [0, 7, 1], [2, 2, 2], [2, 5, 1], [2, 7, 4], [3, 4, 2], [4, 0, 3], [5, 2, 3], [5, 4, 5], [5, 7, 3], [7, 0, 3], [7, 4, 2]], "sol": [[[0, 0], [4, 0], 1], [[0, 7], [2, 7], 1], [[2, 2], [5, 2], 2], [[2, 5], [2, 7], 1], [[2, 7], [5, 7], 2], [[3, 4], [5, 4], 2], [[4, 0], [7, 0], 2], [[5, 2], [5, 4], 1], [[5, 4], [7, 4], 1], [[5, 4], [5, 7], 1], [[7, 0], [7, 4], 1]]}, {"w": 10, "h": 10, "islands": [[1, 0, 1], [1, 2, 2], [1, 5, 2], [1, 9, 2], [3, 9, 3], [4, 0, 4], [4, 2, 4], [5, 9, 2], [6, 2, 5], [6, 7, 2], [7, 0, 2], [8, 2, 3], [8, 7, 2], [8, 9, 1], [9, 0, 2], [9, 5, 1]], "sol": [[[1, 0], [4, 0], 1], [[1, 2], [4, 2], 1], [[1, 2], [1, 5], 1], [[1, 5], [1, 9], 1], [[1, 9], [3, 9], 1], [[3, 9], [5, 9], 2], [[4, 0], [7, 0], 1], [[4, 0], [4, 2], 2], [[4, 2], [6, 2], 1], [[6, 2], [8, 2], 2], [[6, 2], [6, 7], 2], [[7, 0], [9, 0], 1], [[8, 2], [8, 7], 1], [[8, 7], [8, 9], 1], [[9, 0], [9, 5], 1]]}];
const VBRIDGE_TEXT = [
  { title: 'The Rialto', tip: 'Venice is built on more than a hundred islands. Link them all with bridges. The number on each island is how many bridges touch it.', fact: 'In 1348 the Rialto bridge was still made of wood, and it could open in the middle to let tall ships through. The famous stone bridge came in 1591.' },
  { title: 'The sestieri', tip: 'Bridges run straight, cannot cross, and you can build at most two between any pair. Start with islands that have only one possible neighbor.', fact: 'Venice was divided into six districts, the sestieri. The Rialto was the market district, where merchants traded spices, silk, cotton and slaves from all over the Mediterranean.' },
  { title: 'The whole lagoon', tip: 'Sixteen islands. If the numbers all match but you are told the network is split, find the group that is cut off.', fact: 'Venice was a merchant republic: rich trading families elected the doge and ran the state like a business. Its galleys sailed in convoys to Alexandria, Constantinople and the Black Sea.' },
];
export function veniceBridges(progress = null) {
  return roadsBridges(progress, {
    levels: VBRIDGE, text: VBRIDGE_TEXT, name: 'The Bridges of Venice', done: 'The islands are linked!', next: 'Next district ▸', cls: 'venice',
    side: '<p><b>Link every island.</b></p><p>Tap an island, then another in line with it. Tap the same pair again for a double bridge, and once more to remove it.</p><p>The number is how many bridges touch that island. Bridges cannot cross. All islands must join into one city.</p>',
    straight: 'Bridges must run straight: pick an island in the same row or column.', inway: 'Another island is in the way.', cross: 'Bridges cannot cross.',
    win: 'Every island is linked. The gondoliers can rest.', split: 'All the numbers match, but the city is split in two. Every island must connect to every other one.',
    fix: 'Hint: I fixed a bridge that was wrong.', build: 'Hint: I built one bridge for you.',
  });
}
