// Timbuktu puzzles: Mud Cloth (nonograms with a single solution) and Salt for Gold (caravan routes
// with limited water). Levels generated and checked by tools/gen_timbuktu.py.
import { sfx } from './audio.js';

const $ = id => document.getElementById(id);
let H = null;
export function initPuzzles5(helpers) { H = helpers; }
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
   MUD CLOTH (bogolanfini): paint the pattern from the number clues
   ========================================================= */
const NONOS = [{"rows": [[1], [3], [2, 2], [3], [1]], "cols": [[1], [3], [2, 2], [3], [1]], "sol": ["..#..", ".###.", "##.##", ".###.", "..#.."]}, {"rows": [[1, 1], [2, 2], [2, 2], [4], [4], [2, 2], [2, 2], [1, 1]], "cols": [[2, 2], [2, 2], [4], [2], [2], [4], [2, 2], [2, 2]], "sol": ["#......#", "##....##", ".##..##.", "..####..", "..####..", ".##..##.", "##....##", "#......#"]}, {"rows": [[1, 1, 1, 1, 1], [0], [2], [4], [2, 2], [2, 2, 2], [2, 2], [4], [2], [1, 1, 1, 1, 1]], "cols": [[1], [1, 1], [1, 3], [2, 2, 1], [1, 2, 1, 2], [2, 1, 3], [1, 2, 2], [3, 1], [1, 1], [1]], "sol": ["#.#.#.#.#.", "..........", "....##....", "...####...", "..##..##..", ".##.##.##.", "..##..##..", "...####...", "....##....", ".#.#.#.#.#"]}];
const NONO_TEXT = [
  { title: 'A small square', tip: 'The numbers tell you how many painted squares are in each row and column, in order. "1 1" means one square, a gap, then another. Tap to paint. Switch to ✕ to mark squares you know are empty.', fact: 'Bogolanfini, "mud cloth", is made in Mali by painting cotton with fermented river mud. The patterns can carry meanings: proverbs, history, protection.' },
  { title: 'The crossing paths', tip: 'Start with the biggest numbers. In a row of 8, a block of 4 must cover the middle squares wherever it sits.', fact: 'Traditionally, men wove the cotton strips and women painted the mud designs, passing patterns down from mother to daughter.' },
  { title: 'The great diamond', tip: 'A 10 by 10 cloth. Work across and down, back and forth. Mark empties with ✕: they are just as useful as the paint.', fact: 'Cotton grew well along the Niger River. Cloth was traded across West Africa and, along with gold, salt and kola nuts, helped make Mali rich.' },
];
export function mudCloth(progress = null, cfg = {}) {
  const C = { levels: NONOS, text: NONO_TEXT, name: 'Mud Cloth', done: 'The cloth is finished!', next: 'Next cloth ▸', win: 'Beautiful! The pattern is complete.', cls: '', ...cfg };
  return runStages(C.levels, (lv, i) => nonoStage(lv, i, C), (r, s) => stageCard({ title: C.done, stars: r.stars, lines: [`Checks: ${r.checks} · Hints: ${r.hints}`], astro: C.text[s].fact, btn: s < C.levels.length - 1 ? C.next : 'Continue' }), progress);
}
function nonoStage(lv, idx, CF) {
  return new Promise(resolve => {
    const T = CF.text[idx], R = lv.rows.length, C = lv.cols.length;
    const sol = lv.sol.map(r => [...r].map(ch => ch === '#'));
    let g = Array.from({ length: R }, () => Array(C).fill(0)); // 0 empty, 1 paint, 2 marked
    let mode = 1, checks = 0, hints = 0, done = false, bad = new Set();
    H.openModal(`<div class="game-head"><h2>${CF.name} · ${T.title} (${idx + 1}/${CF.levels.length})</h2><div class="game-stats" id="gStats"></div><button class="gbtn exit-btn" id="nnExit">✕ Leave</button></div>
      <div class="nn-wrap ${CF.cls}"><div class="nn-grid" id="nnGrid" style="--r:${R};--c:${C}"></div>
      <div class="nn-side"><div class="nn-mode"><button class="gbtn sel" id="nnPaint">🖌 Paint</button><button class="gbtn" id="nnMark">✕ Mark empty</button></div>
      <div class="kx-actions"><button class="gbtn go" id="nnCheck">Check</button><button class="gbtn" id="nnHint">💡 Hint</button><button class="gbtn" id="nnReset">↺ Reset</button></div></div></div>${tipBox('gTipText')}`);
    $('modal-card').classList.add('wide');
    const tip = t => $('gTipText').innerHTML = '<b>Astro:</b> ' + H.rich(t);
    tip(T.tip);
    const rowOk = i => JSON.stringify(clueOf(g[i].map(v => v === 1))) === JSON.stringify(lv.rows[i]);
    const colOk = j => JSON.stringify(clueOf(g.map(r => r[j] === 1))) === JSON.stringify(lv.cols[j]);
    function draw() {
      let h = '<div class="nn-corner"></div>';
      for (let j = 0; j < C; j++) h += `<div class="nn-cc${colOk(j) ? ' ok' : ''}">${lv.cols[j].join('<br>')}</div>`;
      for (let i = 0; i < R; i++) {
        h += `<div class="nn-rc${rowOk(i) ? ' ok' : ''}">${lv.rows[i].join('&nbsp;&nbsp;')}</div>`;
        for (let j = 0; j < C; j++) h += `<div class="nn-cell${g[i][j] === 1 ? ' on' : g[i][j] === 2 ? ' x' : ''}${bad.has(i + ',' + j) ? ' bad' : ''}${(j + 1) % 5 === 0 && j < C - 1 ? ' br' : ''}${(i + 1) % 5 === 0 && i < R - 1 ? ' bb' : ''}" data-i="${i}" data-j="${j}"></div>`;
      }
      $('nnGrid').innerHTML = h;
      document.querySelectorAll('.nn-cell').forEach(el => el.onclick = () => tap(+el.dataset.i, +el.dataset.j));
      $('gStats').textContent = `Checks ${checks} · Hints ${hints}`;
    }
    function tap(i, j) {
      if (done) return;
      g[i][j] = g[i][j] === mode ? 0 : mode; bad.delete(i + ',' + j); sfx.click(); draw(); win();
    }
    function win() {
      if (sol.every((r, i) => r.every((v, j) => v === (g[i][j] === 1)))) {
        done = true; sfx.right(); $('nnGrid').classList.add('win'); tip(CF.win);
        const e = checks + hints * 2;
        setTimeout(() => resolve({ stars: e <= 1 ? 3 : e <= 4 ? 2 : 1, checks, hints }), 1400);
      }
    }
    $('nnPaint').onclick = () => { mode = 1; $('nnPaint').classList.add('sel'); $('nnMark').classList.remove('sel'); sfx.click(); };
    $('nnMark').onclick = () => { mode = 2; $('nnMark').classList.add('sel'); $('nnPaint').classList.remove('sel'); sfx.click(); };
    $('nnCheck').onclick = () => {
      if (done) return; checks++;
      bad = new Set(); g.forEach((r, i) => r.forEach((v, j) => { if ((v === 1 && !sol[i][j]) || (v === 2 && sol[i][j])) bad.add(i + ',' + j); }));
      if (bad.size) { sfx.wrong(); tip(`${bad.size} square${bad.size > 1 ? 's are' : ' is'} wrong (shown in red).`); } else { sfx.right(); tip('No mistakes so far. Keep painting!'); }
      draw();
    };
    $('nnHint').onclick = () => {
      if (done) return;
      const i = sol.findIndex((r, i) => !r.every((v, j) => v === (g[i][j] === 1)));
      if (i < 0) return; g[i] = sol[i].map(v => v ? 1 : 2); hints++; sfx.talk(); tip(`Hint: I painted row ${i + 1} for you.`); draw(); win();
    };
    $('nnReset').onclick = () => { if (done) return; g = g.map(r => r.map(() => 0)); bad.clear(); sfx.click(); draw(); };
    $('nnExit').onclick = () => { sfx.click(); resolve({ exit: true }); };
    draw();
  });
}
function clueOf(line) { const out = []; let c = 0; for (const v of line) { if (v) c++; else if (c) { out.push(c); c = 0; } } if (c) out.push(c); return out.length ? out : [0]; }

/* =========================================================
   SALT FOR GOLD: lead the caravan from the salt mines to Timbuktu
   ========================================================= */
const CARAVANS = [{"map": ["......S", ".#^....", "^^..^O#", ".....#^", "#.^#.O^", "^...#..", ".T....."], "cap": 6, "best": 14}, {"map": ["S........", ".^....^^.", "..^O.....", "##...^..#", ".O.^..^..", ".^.^.#^O#", ".#.#..^##", "...#^^.^.", "......T.."], "cap": 7, "best": 18}, {"map": ["..........S", "..O#....#..", ".#^.^..^^..", "^^......O.O", ".#...^#..^.", ".#.^.##..^.", "#..^..#...#", "...#.^O...^", "#..^.^^.^#.", "#..#.^.^^^^", ".........T."], "cap": 8, "best": 18}];
const CAR_TEXT = [
  { title: 'The short crossing', tip: 'Lead the caravan from the salt mines (🧂) to Timbuktu (🕌). Tap a square next to the caravan to move. Sand costs 1 day and 1 water. Dunes cost 2 of each. Oases (🌴) refill your water. Rocks block the way.', fact: 'Salt was so precious in West Africa, where it was scarce, that it could trade for its weight in gold. It came in great slabs from mines in the Sahara like Taghaza.' },
  { title: 'The deep desert', tip: 'The straight road is shorter, but will your water last? Plan the whole route before you move.', fact: 'Caravans of hundreds, even thousands, of camels crossed the Sahara. Camels, brought to North Africa centuries earlier, can go many days without drinking.' },
  { title: 'The great erg', tip: 'The biggest crossing. You may need more than one oasis. Count carefully: running dry means starting again.', fact: 'Gold from mines in the West African forest zone went north across the Sahara. Before the Americas, West Africa supplied a large share of the gold used in the Mediterranean world.' },
];
// cfg lets other cities reuse the engine with new maps, icons and words
export function saltCaravan(progress = null, cfg = {}) {
  const C = { levels: CARAVANS, text: CAR_TEXT, name: 'Salt for Gold', done: 'The caravan reaches Timbuktu!', next: 'Next caravan ▸', unit: 'Days', supply: 'Water', supplyIc: '💧',
    icons: { S: '🧂', T: '🕌', O: '🌴', token: '🐪' },
    legend: '<li><span class="cv-k s">🧂</span> Salt mines (start)</li><li><span class="cv-k t">🕌</span> Timbuktu</li><li><span class="cv-k">·</span> Sand: 1 day, 1 water</li><li><span class="cv-k d">〰</span> Dunes: 2 days, 2 water</li><li><span class="cv-k o">🌴</span> Oasis: refill water</li><li><span class="cv-k r">▲</span> Rocks: no way through</li>',
    msgs: { refill: 'An oasis! Your water skins are full again.', win: 'Timbuktu! The salt is unloaded, and the gold changes hands.', cant: k => `Not enough water to cross ${k === '^' ? 'the dunes' : 'that sand'}. Your camels refuse to move. Find another way, or start the route again.`, stuck: 'Your water is gone and the camels cannot go on. The caravan must turn back and start again.' },
    restart: '↺ Start the route again', ...cfg };
  return runStages(C.levels, (lv, i) => caravanStage(lv, i, C), (r, s) => stageCard({ title: C.done, stars: r.stars, lines: [`${C.unit}: ${r.days} (fastest possible: ${C.levels[s].best}) · Restarts: ${r.restarts}`], astro: C.text[s].fact, btn: s < C.levels.length - 1 ? C.next : 'Continue' }), progress);
}
function caravanStage(lv, idx, C) {
  return new Promise(resolve => {
    const T = C.text[idx], M = lv.map, Hh = M.length, W = M[0].length;
    const find = ch => { for (let r = 0; r < Hh; r++) { const c = M[r].indexOf(ch); if (c >= 0) return [r, c]; } };
    const COST = { '.': 1, '^': 2, 'O': 1, 'S': 1, 'T': 1 };
    let pos, water, days, trail, restarts = 0, done = false;
    const reset = () => { pos = find('S'); water = lv.cap; days = 0; trail = [pos.join(',')]; };
    reset();
    H.openModal(`<div class="game-head"><h2>${C.name} · ${T.title} (${idx + 1}/${C.levels.length})</h2><div class="game-stats" id="gStats"></div><button class="gbtn exit-btn" id="cvExit">✕ Leave</button></div>
      <div class="cv-wrap"><div class="cv-grid${C.cls ? ' ' + C.cls : ''}" id="cvGrid" style="--w:${W};--h:${Hh}"></div>
      <div class="cv-side"><div class="cv-water" id="cvWater"></div><p class="cv-days" id="cvDays"></p>
      <ul class="mr-key">${C.legend}</ul>
      <button class="gbtn" id="cvReset">${C.restart}</button></div></div>${tipBox('gTipText')}`);
    $('modal-card').classList.add('wide');
    const tip = t => $('gTipText').innerHTML = '<b>Astro:</b> ' + H.rich(t);
    tip(T.tip);
    function draw() {
      let h = '';
      for (let r = 0; r < Hh; r++) for (let c = 0; c < W; c++) {
        const ch = M[r][c], here = pos[0] === r && pos[1] === c, adj = Math.abs(pos[0] - r) + Math.abs(pos[1] - c) === 1 && ch !== '#';
        h += `<div class="cv-cell t${'.^#OST'.indexOf(ch)}${trail.includes(r + ',' + c) ? ' trail' : ''}${adj && !done ? ' adj' : ''}" data-r="${r}" data-c="${c}">${here ? `<b>${C.icons.token}</b>` : ch === 'S' ? C.icons.S : ch === 'T' ? C.icons.T : ch === 'O' ? C.icons.O : ''}</div>`;
      }
      $('cvGrid').innerHTML = h;
      document.querySelectorAll('.cv-cell.adj').forEach(el => el.onclick = () => move(+el.dataset.r, +el.dataset.c));
      $('cvWater').innerHTML = C.supply + ': ' + Array.from({ length: lv.cap }, (_, i) => `<span class="${i < water ? 'full' : ''}">${C.supplyIc}</span>`).join('');
      $('cvDays').textContent = `${C.unit.replace(/s$/, '')} ${days}`;
      $('gStats').textContent = `${C.unit} ${days} · Fastest ${lv.best} · Restarts ${restarts}`;
    }
    function move(r, c) {
      if (done) return;
      const ch = M[r][c], cost = COST[ch];
      if (cost > water) { sfx.wrong(); tip(C.msgs.cant(ch)); return; }
      water -= cost; days += cost; pos = [r, c]; trail.push(r + ',' + c); sfx.step();
      if (ch === 'O') { water = lv.cap; sfx.collect(); tip(C.msgs.refill); }
      if (ch === 'T') {
        done = true; sfx.right(); draw(); tip(C.msgs.win);
        setTimeout(() => resolve({ stars: days <= lv.best ? 3 : days <= lv.best + 4 ? 2 : 1, days, restarts }), 1400); return;
      }
      const canMove = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dr, dc]) => { const nr = r + dr, nc = c + dc; return nr >= 0 && nc >= 0 && nr < Hh && nc < W && M[nr][nc] !== '#' && COST[M[nr][nc]] <= water; });
      if (!canMove) { sfx.wrong(); tip(C.msgs.stuck); restarts++; setTimeout(() => { reset(); draw(); }, 1600); }
      draw();
    }
    const onKey = e => { if (!$('cvGrid')) { removeEventListener('keydown', onKey); return; } const d = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key]; if (!d) return; e.preventDefault(); const r = pos[0] + d[0], c = pos[1] + d[1]; if (r >= 0 && c >= 0 && r < Hh && c < W && M[r][c] !== '#') move(r, c); };
    addEventListener('keydown', onKey);
    $('cvReset').onclick = () => { if (done) return; restarts++; reset(); sfx.click(); draw(); };
    $('cvExit').onclick = () => { sfx.click(); removeEventListener('keydown', onKey); resolve({ exit: true }); };
    draw();
  });
}
