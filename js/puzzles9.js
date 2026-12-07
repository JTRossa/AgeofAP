// Calicut puzzles: Ride the Monsoon (new: sail month by month with seasonal winds; tools/gen_calicut.py
// checks every map with a BFS and stores the fewest months) and the Pepper Steelyard (the churn balance engine).
import { sfx } from './audio.js';
import { churnOcean } from './puzzles3.js';

const $ = id => document.getElementById(id);
let H = null;
export function initPuzzles9(helpers) { H = helpers; }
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

/* ===================== RIDE THE MONSOON ===================== */
const MONSOON = [{"title": "Aden to Calicut", "month": 5, "start": "A", "route": ["C"], "ports": {"A": "Aden", "C": "Calicut", "M": "Muscat"}, "map": ["####M.....", "###.....C#", "##....*.##", "#.........", "#..*......", "#.....*...", "A.........", "#........."], "best": 4}, {"title": "Calicut to Malindi", "month": 7, "start": "C", "route": ["K"], "ports": {"C": "Calicut", "K": "Malindi", "S": "Socotra"}, "map": ["###......C", "#S.......#", "#.....*...", "#...*.....", "#.........", "#.......*.", "#.........", "K........."], "best": 6}, {"title": "A year at sea", "month": 3, "start": "H", "route": ["C", "K"], "ports": {"H": "Hormuz", "C": "Calicut", "K": "Malindi"}, "map": ["#H........", "##..*.....", "#.........", "#.....*..C", "#..*....##", "#.........", "#....*....", "K........."], "best": 12}];
const MONSOON_TEXT = [
  { tip: 'Each turn is one month. In summer (Jun to Sep) the monsoon blows from the south-west, toward India. Sail with the wind up to 4 squares, or 1 square across it. You can never sail straight into the wind. Tap a glowing square.', fact: 'Sailors called this route "riding the monsoon". Arab, Persian, Indian and Swahili ships had crossed the Arabian Sea this way for over a thousand years.' },
  { tip: 'It is August, and the wind is blowing the wrong way. In port, you can wait a month. Sometimes waiting is the fastest way to get there.', fact: 'In winter (Nov to Mar) the monsoon reverses and blows from the north-east, carrying ships back to Arabia and East Africa. Merchants often waited months in port for the wind to change, so ports like Calicut and Malindi were full of foreign traders.' },
  { tip: 'Two legs this time: first Calicut, then Malindi. Plan when you want to be in each port. A whole trading voyage could take a year.', fact: 'Because merchants waited so long, many settled abroad and married locally. These diasporic communities, like Arab and Persian merchants in India or Gujarati traders in East Africa, spread languages, religions and goods around the Indian Ocean.' },
];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const windOf = m => [10, 11, 0, 1, 2].includes(m) ? [1, -1] : [5, 6, 7, 8].includes(m) ? [-1, 1] : null;
const windName = m => { const w = windOf(m); return !w ? 'Light winds: 1 square, any way' : w[0] > 0 ? 'North-east monsoon: blows toward the south-west' : 'South-west monsoon: blows toward the north-east'; };
const windArrow = m => { const w = windOf(m); return !w ? '〰️' : w[0] > 0 ? '↙' : '↗'; };
function seaMoves(g, r, c, m) {
  const HH = g.length, W = g[0].length, out = [];
  const ok = (rr, cc) => rr >= 0 && rr < HH && cc >= 0 && cc < W && !'#*'.includes(g[rr][cc]);
  const w = windOf(m);
  if (!w) { for (const [dr, dc] of [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [-1, 1], [1, -1], [1, 1]]) if (ok(r + dr, c + dc)) out.push([r + dr, c + dc]); return out; }
  const [dr, dc] = w;
  for (let k = 1; k <= 4; k++) { if (!ok(r + dr * k, c + dc * k)) break; out.push([r + dr * k, c + dc * k]); }
  for (const [a, b] of [[dr, 0], [0, dc], [dr, -dc], [-dr, dc]]) if (ok(r + a, c + b)) out.push([r + a, c + b]);
  return out;
}
function seaSolve(lv, r0, c0, m0, k0) {  // BFS: returns the first step [r, c] (or 'wait') of a fastest plan
  const g = lv.map, ports = {};
  g.forEach((row, r) => [...row].forEach((ch, c) => { if (/[A-Z]/.test(ch)) ports[ch] = [r, c]; }));
  const route = lv.route.map(t => ports[t]);
  const key = (r, c, m, k) => `${r},${c},${m},${k}`;
  const start = [r0, c0, m0, k0], prev = new Map([[key(...start), null]]), q = [start];
  while (q.length) {
    const st = q.shift(); const [r, c, m, k] = st;
    if (k === route.length) {
      let cur = st, path = [];
      while (cur) { path.push(cur); cur = prev.get(key(...cur)); }
      path.reverse(); return { steps: path.length - 1, first: path[1] };
    }
    const nm = (m + 1) % 12, nxt = /[A-Z]/.test(g[r][c]) ? [[r, c]] : [];
    nxt.push(...seaMoves(g, r, c, m));
    for (const [rr, cc] of nxt) {
      const kk = rr === route[k][0] && cc === route[k][1] ? k + 1 : k, ns = [rr, cc, nm, kk];
      if (!prev.has(key(...ns))) { prev.set(key(...ns), st); q.push(ns); }
    }
  }
  return null;
}
function monsoonStage(lv, idx) {
  return new Promise(resolve => {
    const T = MONSOON_TEXT[idx], g = lv.map, HH = g.length, W = g[0].length;
    const ports = {}; g.forEach((row, r) => [...row].forEach((ch, c) => { if (/[A-Z]/.test(ch)) ports[ch] = [r, c]; }));
    let pos, month, leg, used, hints = 0, hist, done = false;
    const reset = () => { pos = ports[lv.start].slice(); month = lv.month; leg = 0; used = 0; hist = []; };
    reset();
    H.openModal(`<div class="game-head"><h2>Ride the Monsoon · ${lv.title} (${idx + 1}/${MONSOON.length})</h2><div class="game-stats" id="gStats"></div><button class="gbtn exit-btn" id="mnExit">✕ Leave</button></div>
      <div class="mn-wrap"><div><div class="mn-cal" id="mnCal"></div><div class="mn-grid" id="mnGrid" style="--w:${W}"></div></div>
      <div class="mn-side"><div class="mn-wind" id="mnWind"></div><div id="mnRoute"></div>
      <ul class="cv-legend"><li><span class="cv-k">⛵</span> Your ship</li><li><span class="cv-k o">🏙️</span> Port (you can wait here)</li><li><span class="cv-k r">🪸</span> Reef</li><li><span class="cv-k">▒</span> Land</li></ul>
      <div class="kx-actions"><button class="gbtn" id="mnWait">⚓ Wait a month</button><button class="gbtn" id="mnUndo">↶ Undo</button><button class="gbtn" id="mnHint">💡 Hint</button><button class="gbtn" id="mnReset">↺ Restart</button></div></div></div>${tipBox('gTipText')}`);
    $('modal-card').classList.add('wide');
    const tip = t => $('gTipText').innerHTML = '<b>Astro:</b> ' + H.rich(t);
    tip(T.tip);
    const inPort = () => /[A-Z]/.test(g[pos[0]][pos[1]]);
    function draw() {
      const mv = done ? [] : seaMoves(g, pos[0], pos[1], month);
      const target = leg < lv.route.length ? ports[lv.route[leg]] : null;
      let h = '';
      for (let r = 0; r < HH; r++) for (let c = 0; c < W; c++) {
        const ch = g[r][c], can = mv.some(([a, b]) => a === r && b === c), here = pos[0] === r && pos[1] === c;
        const cls = ch === '#' ? 'land' : ch === '*' ? 'reef' : /[A-Z]/.test(ch) ? 'port' : 'sea';
        const tgt = target && target[0] === r && target[1] === c;
        h += `<button class="mn-c ${cls}${can ? ' can' : ''}${tgt ? ' tgt' : ''}" data-r="${r}" data-c="${c}">${here ? '⛵' : ch === '*' ? '🪸' : /[A-Z]/.test(ch) ? '🏙️' : ''}${/[A-Z]/.test(ch) ? `<small>${lv.ports[ch]}</small>` : ''}</button>`;
      }
      $('mnGrid').innerHTML = h;
      $('mnCal').innerHTML = Array.from({ length: 12 }, (_, i) => { const m = (lv.month + i) % 12; const w = windOf(m); return `<span class="${m === month ? 'now' : ''} ${!w ? 'calm' : w[0] > 0 ? 'ne' : 'sw'}">${MONTHS[m]}<i>${windArrow(m)}</i></span>`; }).join('');
      $('mnWind').innerHTML = `<b>${MONTHS[month]}</b> ${windArrow(month)}<br>${windName(month)}`;
      $('mnRoute').innerHTML = '<ol class="mn-route">' + lv.route.map((t, i) => `<li class="${i < leg ? 'x' : i === leg ? 'now' : ''}">${lv.ports[t]}</li>`).join('') + '</ol>';
      $('gStats').innerHTML = `Months ${used} · Fastest ${lv.best} · Hints ${hints}`;
      $('mnWait').disabled = done || !inPort();
      document.querySelectorAll('.mn-c.can').forEach(b => b.onclick = () => go([+b.dataset.r, +b.dataset.c]));
    }
    function go(p) {
      if (done) return;
      hist.push({ pos: pos.slice(), month, leg, used });
      pos = p; month = (month + 1) % 12; used++; sfx.click();
      const target = ports[lv.route[leg]];
      if (pos[0] === target[0] && pos[1] === target[1]) {
        leg++; sfx.right();
        if (leg === lv.route.length) {
          done = true; draw(); tip(`Landfall at ${lv.ports[lv.route[leg - 1]]} after ${used} months!`);
          const extra = used - lv.best + hints * 2;
          setTimeout(() => resolve({ stars: extra <= 0 ? 3 : extra <= 2 ? 2 : 1, months: used, hints }), 1500); return;
        }
        tip(`You trade at ${lv.ports[lv.route[leg - 1]]}. Next stop: ${lv.ports[lv.route[leg]]}.`);
      } else if (used > lv.best + 10) tip('This voyage is dragging on. Try Undo, or Restart and think about when the wind will change.');
      draw();
    }
    $('mnWait').onclick = () => { if (!done && inPort()) { go(pos.slice()); tip(`You wait in port. It is now ${MONTHS[month]}. ${windName(month)}.`); } };
    $('mnUndo').onclick = () => { if (done || !hist.length) return; const h = hist.pop(); pos = h.pos; month = h.month; leg = h.leg; used = h.used; sfx.click(); draw(); };
    $('mnReset').onclick = () => { if (done) return; reset(); sfx.click(); tip(T.tip); draw(); };
    $('mnHint').onclick = () => {
      if (done) return;
      const s = seaSolve(lv, pos[0], pos[1], month, leg);
      if (!s) { tip('From here you cannot reach port at all. Undo or restart.'); return; }
      hints++; sfx.talk();
      const [r, c] = s.first, wait = r === pos[0] && c === pos[1];
      document.querySelectorAll('.mn-c.hint').forEach(e => e.classList.remove('hint')); draw();
      if (!wait) document.querySelector(`.mn-c[data-r="${r}"][data-c="${c}"]`).classList.add('hint');
      tip(wait ? `Hint: wait in port this month. From here the best plan takes ${s.steps} more months.` : `Hint: sail to the flashing square. From here the best plan takes ${s.steps} more months.`);
    };
    $('mnExit').onclick = () => { sfx.click(); resolve({ exit: true }); };
    draw();
  });
}
export async function rideMonsoon(progress = null) {
  const results = progress && progress.results ? progress.results.slice() : [];
  for (let s = results.length; s < MONSOON.length; s++) {
    const r = await monsoonStage(MONSOON[s], s);
    if (r.exit) { H.closeModal(); return { exited: true, progress: { results } }; }
    results.push(r);
    await stageCard({ title: s < MONSOON.length - 1 ? 'Safe in port!' : 'The voyage is complete!', stars: r.stars, lines: [`Months: ${r.months} (fastest possible: ${MONSOON[s].best}) · Hints: ${r.hints}`], astro: MONSOON_TEXT[s].fact, btn: s < MONSOON.length - 1 ? 'Next voyage ▸' : 'Continue' });
  }
  H.closeModal();
  return { stars: avgStars(results) };
}

/* ===================== THE PEPPER STEELYARD (churn engine) ===================== */
const STEEL = [{"slots": 4, "L": [1, 5], "R": [1, 1], "fixL": [], "fixR": [], "solL": [[1, 5], [2, 1]], "solR": [[3, 1], [4, 1]]}, {"slots": 5, "L": [5, 6, 8], "R": [2, 6], "fixL": [], "fixR": [], "solL": [[1, 8], [2, 5], [3, 6]], "solR": [[3, 2], [5, 6]]}, {"slots": 5, "L": [2, 4, 4], "R": [2, 5, 8], "fixL": [[2, 6]], "fixR": [[2, 9]], "solL": [[3, 4], [4, 2], [5, 4]], "solR": [[1, 8], [3, 2], [4, 5]]}, {"slots": 6, "L": [2, 9, 9, 9], "R": [2, 3, 7], "fixL": [], "fixR": [], "solL": [[1, 9], [2, 9], [3, 9], [5, 2]], "solR": [[4, 3], [5, 2], [6, 7]]}];
const STEEL_TEXT = [
  { title: 'The first weighing', tip: 'Pepper sacks hang on the left, the trader\'s brass weights on the right. Turning force = weight × distance from the hook. Hang everything so the beam is level.', fact: 'Calicut was the greatest pepper market in the world. Black pepper grew on vines in the hills of Kerala, and merchants came from Arabia, Persia, China and East Africa to buy it.', showNums: true },
  { title: 'Three sacks', tip: 'A light weight far out balances a heavy sack close in. Merchants used exactly this trick: one small weight could measure a huge load.', fact: 'A steelyard is a balance with arms of unequal length. Indian Ocean traders used them for pepper, cinnamon, ginger and cotton.', showNums: true },
  { title: 'The customs officer\'s seal', tip: 'The sealed sacks and weights cannot move. And now the scale hides the totals: only the tilt tells you which side is heavier.', fact: 'The Zamorin, the Hindu ruler of Calicut, protected foreign merchants and taxed their trade. Honest weights and fair customs made Calicut a favorite port.', showNums: false },
  { title: 'The great weighing', tip: 'Seven items, six hooks each side, no totals. Think before you hang: every move counts.', fact: 'Pepper was so valuable that it was sometimes called "black gold". Its high price in Europe later sent Portuguese ships searching for a sea route to India.', showNums: false },
];
export function pepperSteelyard(progress = null) {
  return churnOcean(progress, {
    levels: STEEL, text: STEEL_TEXT, namesL: ['pepper', 'ginger', 'pepper', 'cinnamon', 'pepper', 'cardamom', 'pepper'], namesR: ['brass', 'bronze', 'iron', 'brass', 'stone', 'bronze'],
    name: 'The Pepper Steelyard', nextTitle: 'The beam is level!', doneTitle: 'A fair weighing!', nextBtn: 'Next weighing ▸', cls: 'steel',
    scene: '<div class="ch-head">⚖️</div></div><div class="ch-mount">🪝<span>The hook</span></div>',
    trayL: 'Spice sacks', trayR: 'Trader\'s weights',
    tot: (l, r) => `Spices turn <b>${l}</b> · Weights turn <b>${r}</b>`, level: 'The beam is level...', moreL: 'The spices are heavier ◂', moreR: '▸ The weights are heavier',
    onlyL: 'Spice sacks hang on the left side only.', onlyR: 'Weights hang on the right side only.', fixedMsg: n => `That ${n} has a customs seal on it. It cannot move.`, occupied: 'Something is already hanging there. Tap it to take it down first.',
    uneven: 'Everything is hanging, but the beam is tilted. Swap some places.', win: 'Perfectly level! The merchant nods and pays.', unit: 'weight', sideL: 'spice', sideR: 'weights',
  });
}
