// Manchester puzzles: The Line Shafts (new: a rotation puzzle. Turn every tile so the steam engine drives every machine,
// with no loose ends. tools/gen_manchester.py builds each mill from a random tree and keeps only layouts with exactly
// one solution) and Bales of Cotton (the Sokoban engine from Potosí).
import { sfx } from './audio.js';
import { oreCarts } from './puzzles19.js';

const $ = id => document.getElementById(id);
let H = null;
export function initPuzzles25(helpers) { H = helpers; }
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

/* ===================== THE LINE SHAFTS (rotation puzzle) ===================== */
const SHAFTS0 = [{"r":4,"c":4,"src":[2,2],"sol":[["R","RDL","RL","DL"],["RD","UL","R","UDL"],["URD","DL","D","UD"],["U","UR","UL","U"]],"start":[["D","RDL","UD","RD"],["DL","DL","R","UDL"],["URL","UR","R","UD"],["R","UR","UR","U"]],"tries":1},{"r":5,"c":5,"src":[2,2],"sol":[["RD","L","RD","RL","DL"],["UD","RD","UL","D","UD"],["UD","UR","L","UD","UD"],["UD","RD","RDL","UL","UD"],["UR","UL","UR","RL","UL"]],"start":[["UL","L","DL","RL","DL"],["UD","UL","RD","L","UD"],["RL","RD","L","RL","RL"],["RL","RD","URL","RD","RL"],["UR","UL","DL","RL","RD"]],"tries":1},{"r":6,"c":6,"src":[3,3],"sol":[["RD","RDL","DL","RD","DL","D"],["UD","UD","UR","UL","UR","UDL"],["U","UD","R","RL","DL","UD"],["RD","UDL","RD","L","UD","UD"],["UD","U","UD","RD","UDL","UD"],["UR","RL","UL","U","UR","UL"]],"start":[["DL","UDL","UR","RD","RD","R"],["RL","UD","UL","UL","UL","RDL"],["L","RL","U","RL","UL","RL"],["UR","URD","UR","D","UD","UD"],["RL","R","UD","DL","UDL","UD"],["RD","RL","UL","U","RD","UR"]],"tries":1}];
const SHAFT_TEXT0 = [
  { title: 'A small workshop', tip: 'The steam engine ⚙️ in the middle must drive every machine. Tap a tile to turn it a quarter turn. When every shaft joins up, with no loose ends, the whole mill runs. Fewest turns wins.', fact: 'A single steam engine turned long iron "line shafts" across the ceiling of a mill. Leather belts dropped from the shafts to drive hundreds of spinning and weaving machines.' },
  { title: 'The spinning floor', tip: 'Start at the edges: a shaft can never point out of the building. Corner tiles have only a few ways to turn.', fact: 'Spinning mules, each with over a thousand spindles, made cotton thread hundreds of times faster than a spinning wheel.' },
  { title: 'The great mill', tip: 'Six by six. Lit tiles are powered by the engine. Work outward from the engine, and fix loose ends as you go.', fact: 'By 1842 Manchester had over a hundred cotton mills. People called it "Cottonopolis". Its smoke could be seen for miles.' },
];
const ORD = 'URDL';
const rotS = (s, k) => [...s].map(ch => ORD[(ORD.indexOf(ch) + k) % 4]).sort((a, b) => ORD.indexOf(a) - ORD.indexOf(b)).join('');
let SC = {};
function shaftStage(lv, idx) {
  const SHAFTS = SC.levels || SHAFTS0, SHAFT_TEXT = SC.text || SHAFT_TEXT0;
  return new Promise(resolve => {
    const T = SHAFT_TEXT[idx], R = lv.r, C = lv.c, [sr, sc] = lv.src;
    let g = lv.start.map(row => row.slice()), moves = 0, hints = 0, done = false;
    const best = lv.start.flat().reduce((a, s, i) => { const want = lv.sol[Math.floor(i / C)][i % C]; for (let k = 0; k < 4; k++) if (rotS(s, k) === want) return a + k; return a; }, 0);
    H.openModal(`<div class="game-head"><h2>${SC.name || 'The Line Shafts'} · ${T.title} (${idx + 1}/${SHAFTS.length})</h2><div class="game-stats" id="gStats"></div><button class="gbtn exit-btn" id="lsExit">✕ Leave</button></div>
      <div class="mn-wrap"><div><div class="ls-grid" id="lsGrid" style="--c:${C}"></div></div>
      <div class="mn-side"><ul class="cv-legend"><li><span class="cv-k">${SC.src || '⚙️'}</span> ${SC.srcName || 'Steam engine'}</li><li><span class="cv-k">${SC.leaf || '🧵'}</span> ${SC.leafName || 'Machine'}</li><li><span class="cv-k" style="background:#d4a017"></span> ${SC.on || 'Powered shaft'}</li><li><span class="cv-k" style="background:#6a6a70"></span> Not powered</li></ul>
      <div class="kx-actions"><button class="gbtn" id="lsHint">💡 Hint</button></div></div></div>${tipBox('gTipText')}`);
    $('modal-card').classList.add('wide');
    const tip = t => $('gTipText').innerHTML = '<b>Astro:</b> ' + H.rich(t);
    tip(T.tip);
    const DV = { U: [-1, 0], R: [0, 1], D: [1, 0], L: [0, -1] }, OPP = { U: 'D', D: 'U', L: 'R', R: 'L' };
    function powered() {
      const seen = new Set([sr * C + sc]), st = [[sr, sc]];
      while (st.length) { const [r, c] = st.pop(); for (const ch of g[r][c]) { const [dr, dc] = DV[ch], a = r + dr, b = c + dc; if (a < 0 || b < 0 || a >= R || b >= C) continue; if (!g[a][b].includes(OPP[ch])) continue; const k = a * C + b; if (!seen.has(k)) { seen.add(k); st.push([a, b]); } } }
      return seen;
    }
    const matched = () => { for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) for (const ch of g[r][c]) { const [dr, dc] = DV[ch], a = r + dr, b = c + dc; if (a < 0 || b < 0 || a >= R || b >= C || !g[a][b].includes(OPP[ch])) return false; } return true; };
    function draw() {
      const P = powered(); let h = '';
      for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
        const s = g[r][c], on = P.has(r * C + c);
        h += `<button class="ls-c${on ? ' on' : ''}" data-r="${r}" data-c="${c}">${[...s].map(ch => `<i class="ls-${ch}"></i>`).join('')}<b class="ls-hub">${r === sr && c === sc ? (SC.src || '⚙️') : s.length === 1 ? (SC.leaf || '🧵') : ''}</b></button>`;
      }
      $('lsGrid').innerHTML = h;
      $('gStats').innerHTML = `Turns ${moves} · Fewest ${best} · Powered ${P.size}/${R * C} · Hints ${hints}`;
      document.querySelectorAll('.ls-c').forEach(b => b.onclick = () => turn(+b.dataset.r, +b.dataset.c));
      if (!done && P.size === R * C && matched()) {
        done = true; sfx.right(); $('lsGrid').classList.add('win'); tip(SC.win ? SC.win(moves) : `The whole mill is running, in ${moves} turns!`);
        const extra = moves - best + hints * 3;
        setTimeout(() => resolve({ stars: extra <= 2 ? 3 : extra <= 8 ? 2 : 1, moves, hints }), 1500);
      }
    }
    function turn(r, c) { if (done) return; g[r][c] = rotS(g[r][c], 1); moves++; sfx.click(); draw(); }
    $('lsHint').onclick = () => {
      if (done) return;
      for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) if (g[r][c] !== lv.sol[r][c]) { g[r][c] = lv.sol[r][c]; hints++; sfx.talk(); tip('Hint: I turned one tile into place.'); draw(); return; }
    };
    $('lsExit').onclick = () => { sfx.click(); resolve({ exit: true }); };
    draw();
  });
}
export async function lineShafts(progress = null, cfg = {}) {
  SC = cfg; const SHAFTS = cfg.levels || SHAFTS0, SHAFT_TEXT = cfg.text || SHAFT_TEXT0;
  const results = progress && progress.results ? progress.results.slice() : [];
  for (let s = results.length; s < SHAFTS.length; s++) {
    const r = await shaftStage(SHAFTS[s], s);
    if (r.exit) { H.closeModal(); return { exited: true, progress: { results } }; }
    results.push(r);
    await stageCard({ title: s < SHAFTS.length - 1 ? (SC.done || 'The machines are running!') : (SC.last || 'The whole mill roars!'), stars: r.stars, lines: [`Turns: ${r.moves} · Hints: ${r.hints}`], astro: SHAFT_TEXT[s].fact, btn: s < SHAFTS.length - 1 ? (SC.next || 'Next floor ▸') : 'Continue' });
  }
  H.closeModal();
  return { stars: avgStars(results) };
}

/* ===================== BALES OF COTTON (Sokoban engine) ===================== */
const BALES = [{"title": "The loading bay", "map": ["########", "#  .   #", "# $$ . #", "#.  $  #", "#  @   #", "########"], "best": 10, "sol": "RULURLLULD"}, {"title": "The warehouse", "map": ["#########", "#   #   #", "# $   $ #", "#  .#.  #", "## # # ##", "#   @   #", "#  .$   #", "#########"], "best": 22, "sol": "RDLULLUULURURDRRURDRDL"}, {"title": "The cotton exchange", "map": ["  ######", "###  . #", "# $  # #", "# #$ $ #", "# . @ .#", "#  ##  #", "########"], "best": 27, "sol": "LLLUURRDRRDLLUUURRRDDLLULUR"}];
const BALE_TEXT = [
  { tip: 'Push every bale of raw cotton onto a loading bay ⬜. You can push a bale, but never pull it, and only one at a time. Fewest steps wins.', fact: 'Raw cotton arrived by ship at Liverpool and came to Manchester by canal and, from 1830, by the world\'s first intercity railway.' },
  { tip: 'Do not push a bale into a corner, it will never come out. Undo is your friend.', fact: 'Around three quarters of the cotton spun in Manchester was grown in the southern United States, picked by enslaved people. Britain\'s industry and American slavery were tied together.' },
  { tip: 'Three bales, tight aisles. Plan which bale goes where before you push.', fact: 'During the American Civil War (1861-1865), the cotton supply collapsed. Manchester\'s workers suffered the "Cotton Famine", yet many of them supported the fight against slavery.' },
];
export function balesOfCotton(progress = null) {
  return oreCarts(progress, { levels: BALES, text: BALE_TEXT, name: 'Bales of Cotton', box: '📦', boxName: 'Bale of cotton', goalName: 'Loading bay', placed: 'Bales loaded', win: n => `Every bale is on a loading bay, in ${n} steps!`, stuck: 'A bale is stuck where it can never reach a bay. Undo or restart.', done: 'The bales are loaded!', last: 'The warehouse is cleared!', next: 'Next floor ▸' });
}
