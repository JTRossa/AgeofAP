// Karakorum puzzles: the Yam Relay (reuses the caravan engine with horses and relay stations) and
// the Khan's Feast (logic puzzles, each with exactly one solution: tools/gen_level2b.py).
import { sfx } from './audio.js';
import { saltCaravan } from './puzzles5.js';

const $ = id => document.getElementById(id);
let H = null;
export function initPuzzles8(helpers) { H = helpers; }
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

/* ===================== THE YAM RELAY ===================== */
const YAM = [{"map": ["....S..", ".....##", "^#.^.O#", "^^...^^", "...^#.^", ".#.^^.O", "..T...."], "cap": 5, "best": 13}, {"map": ["...S.....", ".^##..#..", "^#.O^....", "#.....#^^", ".^......O", "^##..O^.#", "^^^#.^.^.", "..^..^..^", ".....T..."], "cap": 6, "best": 15}, {"map": [".S.........", "^.#.^#.#.^^", "...^.^##...", "^..^.^....^", "^^O.O.^.O..", ".....##..^.", "......^^..^", ".#.^...^^#.", "#.#^.#.#^.#", ".^.^..O.^^.", "..T........"], "cap": 7, "best": 19}];
const YAM_TEXT = [
  { title: 'An urgent order', tip: 'Carry the Khan\'s order from the camp (⛺) to the governor\'s town (🏯). Each move tires your horse: grassland costs 1 day and 1 stamina, mountains cost 2. At a yam station (🐎) you swap to a fresh horse. Rocks block the way.', fact: 'The yam was the Mongol relay system: stations a day\'s ride apart with fresh horses, food and shelter for official messengers. Riders could cover 200 kilometers or more in a day.' },
  { title: 'Across the Altai', tip: 'The direct route is shorter, but will your horse last? Plan the whole route before you ride.', fact: 'Riders carried a paiza, a metal tablet that worked like a passport: it told every yam station to give the bearer horses and food.' },
  { title: 'To the Ilkhan\'s court', tip: 'The longest ride. You will need more than one station. Running out of stamina means starting again.', fact: 'Merchants, envoys and missionaries also used the Mongol roads. The yam helped hold together an empire stretching from Korea to Hungary.' },
];
export function yamRelay(progress = null) {
  return saltCaravan(progress, {
    levels: YAM, text: YAM_TEXT, name: 'The Yam Relay', done: 'The message arrives!', next: 'Next order ▸', unit: 'Days', supply: 'Horse stamina', supplyIc: '🐎', cls: 'steppe',
    icons: { S: '⛺', T: '🏯', O: '🐎', token: '🏇' },
    legend: '<li><span class="cv-k s">⛺</span> The Khan\'s camp (start)</li><li><span class="cv-k t">🏯</span> Destination</li><li><span class="cv-k">·</span> Grassland: 1 day, 1 stamina</li><li><span class="cv-k d">⛰</span> Mountains: 2 days, 2 stamina</li><li><span class="cv-k o">🐎</span> Yam station: fresh horse</li><li><span class="cv-k r">▲</span> Rocks: no way through</li>',
    msgs: { refill: 'A yam station! You swap to a fresh horse and ride on.', win: 'The order arrives in record time. The governor bows to the Khan\'s seal.', cant: k => `Your horse is too tired to cross ${k === '^' ? 'the mountains' : 'that ground'}. Find another way, or start again.`, stuck: 'Your horse can go no further. You must walk back and start again.' },
    restart: '↺ Ride again from the camp',
  });
}

/* ===================== THE KHAN'S FEAST (logic grid) ===================== */
const FEAST = [{"guests": ["Friar William", "Imam Yusuf", "Monk Tashi"], "cats": ["seat", "drink"], "names": {"seat": ["seat 1", "seat 2", "seat 3"], "drink": ["the white robe", "the blue robe", "the red robe"]}, "sol": {"seat": [0, 1, 2], "drink": [0, 1, 2]}, "clues": ["Friar William sits somewhere to the left of Monk Tashi.", "The guest in the blue robe sits next to Friar William.", "Monk Tashi does not wear the blue robe.", "The guest in the white robe sits in seat 1."]}, {"guests": ["Friar William", "Imam Yusuf", "Monk Tashi", "Priest Mark"], "cats": ["seat", "drink"], "names": {"seat": ["seat 1", "seat 2", "seat 3", "seat 4"], "drink": ["the white robe", "the blue robe", "the red robe", "the gold robe"]}, "sol": {"seat": [3, 2, 1, 0], "drink": [1, 2, 3, 0]}, "clues": ["The guest in the red robe sits next to Monk Tashi.", "The guest in the gold robe sits in seat 2.", "The guest in the blue robe sits next to Imam Yusuf.", "Friar William does not sit in seat 1.", "Monk Tashi does not sit in seat 4.", "Monk Tashi does not sit in seat 3.", "The guest in the white robe sits in seat 1."]}, {"guests": ["Friar William", "Imam Yusuf", "Monk Tashi", "Priest Mark"], "cats": ["seat", "drink", "gift"], "names": {"seat": ["seat 1", "seat 2", "seat 3", "seat 4"], "drink": ["the white robe", "the blue robe", "the red robe", "the gold robe"], "gift": ["a falcon", "a bolt of silk", "a jade cup", "a fur cloak"]}, "sol": {"seat": [3, 1, 0, 2], "drink": [1, 2, 3, 0], "gift": [1, 0, 3, 2]}, "clues": ["Priest Mark does not sit in seat 4.", "Imam Yusuf does not wear the blue robe.", "Friar William does not sit in seat 1.", "Monk Tashi did not bring a bolt of silk.", "Imam Yusuf did not bring a bolt of silk.", "Friar William and Priest Mark sit next to each other.", "The guest in the white robe sits next to Friar William.", "Friar William does not sit in seat 2.", "The guest in the gold robe brought a fur cloak.", "The guest who brought a falcon sits in seat 2.", "Friar William did not bring a jade cup.", "The guest who brought a fur cloak sits next to Imam Yusuf."]}];
const FEAST_TEXT = [
  { title: 'Three guests', tip: 'Seat each guest and give each one a robe. Use the clues: every clue is true, and each seat and robe is used exactly once. Tap a choice to assign it. Tap a clue to cross it off once you have used it.', fact: 'At Mongol feasts, guests were seated by rank. The khan gave robes of honor, and at great festivals everyone wore the same color on each day.' },
  { title: 'Four guests', tip: 'Start with the clues that name a seat. "Next to" means the seat just left or right.', fact: 'In 1254, Möngke Khan held a debate at his court between Christians, Muslims and Buddhists. Each side argued, and afterwards they all drank together. Religious tolerance helped the Mongols rule many different peoples.' },
  { title: 'The great feast', tip: 'Seats, robes and gifts. If you get stuck, look for a guest who can only sit in one place.', fact: 'Möngke reportedly told William of Rubruck: "Just as God gave different fingers to the hand, so He has given different ways to people." The Mongols mostly let conquered peoples keep their religions.' },
];
const CAT_LABEL = { seat: 'Seat', drink: 'Robe', gift: 'Gift' };
export function khanFeast(progress = null) {
  return runStages(FEAST, feastStage, (r, s) => stageCard({ title: 'The Khan is pleased!', stars: r.stars, lines: [`Checks: ${r.checks} · Hints: ${r.hints}`], astro: FEAST_TEXT[s].fact, btn: s < FEAST.length - 1 ? 'Next feast ▸' : 'Continue' }), progress);
}
function feastStage(lv, idx) {
  return new Promise(resolve => {
    const T = FEAST_TEXT[idx], n = lv.guests.length;
    const A = {}; lv.cats.forEach(c => A[c] = Array(n).fill(-1));
    const crossed = new Set(); let checks = 0, hints = 0, done = false;
    H.openModal(`<div class="game-head"><h2>The Khan's Feast · ${T.title} (${idx + 1}/${FEAST.length})</h2><div class="game-stats" id="gStats"></div><button class="gbtn exit-btn" id="fsExit">✕ Leave</button></div>
      <div class="fs-wrap"><div><div class="fs-table" id="fsTable"></div><div class="fs-grid" id="fsGrid"></div></div>
      <div class="fs-clues"><h4>Clues</h4><ol id="fsClues"></ol><div class="kx-actions"><button class="gbtn go" id="fsCheck">Check</button><button class="gbtn" id="fsHint">💡 Hint</button><button class="gbtn" id="fsReset">↺ Reset</button></div></div></div>${tipBox('gTipText')}`);
    $('modal-card').classList.add('wide');
    const tip = t => $('gTipText').innerHTML = '<b>Astro:</b> ' + H.rich(t);
    tip(T.tip);
    const robeCol = ['#f5f0e0', '#2e6fb5', '#c0392b', '#d4a017'];
    function draw() {
      // the feast table
      let tb = '';
      for (let s = 0; s < n; s++) {
        const g = A.seat ? A.seat.indexOf(s) : -1;
        const robe = g >= 0 && A.drink ? A.drink[g] : -1;
        tb += `<div class="fs-seat"><small>Seat ${s + 1}</small>${g >= 0 ? `<div class="fs-guest" style="--robe:${robe >= 0 ? robeCol[robe] : '#ddd'}"><b>${lv.guests[g].split(' ')[1]}</b>${A.gift && A.gift[g] >= 0 ? `<span>${lv.names.gift[A.gift[g]]}</span>` : ''}</div>` : '<div class="fs-empty">?</div>'}</div>`;
      }
      $('fsTable').innerHTML = `<div class="fs-khan">👑 Möngke Khan</div><div class="fs-row">${tb}</div>`;
      let gh = `<div class="fs-g" style="grid-template-columns: 120px repeat(${lv.cats.length}, 1fr)"><div></div>${lv.cats.map(c => `<div class="fs-h">${CAT_LABEL[c]}</div>`).join('')}`;
      lv.guests.forEach((g, gi) => {
        gh += `<div class="fs-name">${g}</div>`;
        lv.cats.forEach(c => { gh += `<div class="fs-opts">${lv.names[c].map((nm, v) => { const taken = A[c].indexOf(v); return `<button class="fs-o${A[c][gi] === v ? ' on' : ''}${taken >= 0 && taken !== gi ? ' used' : ''}" data-g="${gi}" data-c="${c}" data-v="${v}" title="${nm}">${c === 'seat' ? v + 1 : c === 'drink' ? `<i style="background:${robeCol[v]}"></i>` : nm.replace(/^an? /, '').replace('bolt of ', '')}</button>`; }).join('')}</div>`; });
      });
      $('fsGrid').innerHTML = gh + '</div>';
      document.querySelectorAll('.fs-o').forEach(b => b.onclick = () => pick(+b.dataset.g, b.dataset.c, +b.dataset.v));
      $('fsClues').innerHTML = lv.clues.map((c, i) => `<li class="${crossed.has(i) ? 'x' : ''}" data-i="${i}">${c}</li>`).join('');
      document.querySelectorAll('#fsClues li').forEach(li => li.onclick = () => { const i = +li.dataset.i; crossed.has(i) ? crossed.delete(i) : crossed.add(i); sfx.click(); draw(); });
      $('gStats').textContent = `Checks ${checks} · Hints ${hints}`;
    }
    function pick(g, c, v) {
      if (done) return;
      if (A[c][g] === v) A[c][g] = -1;
      else { const other = A[c].indexOf(v); if (other >= 0) A[c][other] = A[c][g]; A[c][g] = v; }
      sfx.click(); draw();
    }
    $('fsCheck').onclick = () => {
      if (done) return;
      if (lv.cats.some(c => A[c].includes(-1))) { tip('Give every guest a choice in every column first.'); sfx.wrong(); return; }
      checks++;
      const wrong = lv.guests.filter((g, gi) => lv.cats.some(c => A[c][gi] !== lv.sol[c][gi]));
      if (!wrong.length) {
        done = true; sfx.right(); tip('Perfect! Everyone is seated correctly, and nobody is offended. At a Mongol court, that is a real achievement.'); draw();
        const e = checks - 1 + hints * 2; setTimeout(() => resolve({ stars: e <= 0 ? 3 : e <= 3 ? 2 : 1, checks, hints }), 1300);
      } else { sfx.wrong(); tip(`${wrong.length} guest${wrong.length > 1 ? 's are' : ' is'} not right yet. Read each clue again and test it against your table.`); draw(); }
    };
    $('fsHint').onclick = () => {
      if (done) return;
      for (let gi = 0; gi < n; gi++) for (const c of lv.cats) if (A[c][gi] !== lv.sol[c][gi]) { pick(gi, c, lv.sol[c][gi]); hints++; tip(`Hint: ${lv.guests[gi]} has ${c === 'seat' ? 'seat ' + (lv.sol[c][gi] + 1) : lv.names[c][lv.sol[c][gi]]}.`); sfx.talk(); draw(); return; }
    };
    $('fsReset').onclick = () => { if (done) return; lv.cats.forEach(c => A[c].fill(-1)); crossed.clear(); sfx.click(); draw(); };
    $('fsExit').onclick = () => { sfx.click(); resolve({ exit: true }); };
    draw();
  });
}
