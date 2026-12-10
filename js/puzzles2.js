// Baghdad puzzles: al-Kindi cipher (frequency analysis) and the library escape (sliding blocks).
// Both return Promise<{ stars }> or { exited: true, progress } like the canal puzzle.
import { sfx } from './audio.js';

const $ = id => document.getElementById(id);
let H = null;
export function initPuzzles2(helpers) { H = helpers; }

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

/* =========================================================
   AL-KINDI CIPHER: substitution cipher cracked by frequency analysis
   ========================================================= */
const GLYPHS = ['ب', 'ج', 'د', 'ه', 'و', 'ز', 'ح', 'ط', 'ي', 'ك', 'ل', 'م', 'ن', 'س', 'ع', 'ف', 'ص', 'ق', 'ر', 'ش', 'ت', 'ث', 'خ', 'ذ', 'ض', 'ظ'];
const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
// fixed scrambled key so every student gets the same puzzle
const KEY = (() => { const g = GLYPHS.slice(); let seed = 1258; const r = () => (seed = (seed * 9301 + 49297) % 233280) / 233280; for (let i = g.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [g[i], g[j]] = [g[j], g[i]]; } const m = {}; ABC.split('').forEach((c, i) => m[c] = g[i]); return m; })();
const UNKEY = Object.fromEntries(Object.entries(KEY).map(([a, b]) => [b, a]));

const CIPHER_STAGES = [
  { title: 'Stage 1 · A note from the library', msg: 'THE HOUSE OF WISDOM NEEDS YOU', given: 'THEOSUWD', tip: 'Each Arabic letter stands for one English letter. Most are filled in already. Tap a symbol, then tap the letter you think it hides.' },
  { title: 'Stage 2 · A merchant\'s letter', msg: 'MERCHANTS AND SUFIS SPREAD ISLAM FAR BEYOND ARABIA', given: 'MRCHT', tip: 'Now use al-Kindi\'s trick. Look at the frequency chart: in English, the most common letters are E, T, A, O, I, N, S. Which symbol appears most here?' },
  { title: 'Stage 3 · The intercepted message', msg: 'THE MONGOL ARMY MARCHES ON BAGHDAD SAVE THE BOOKS', given: 'TH', tip: 'Only two letters given. Short words help: a one- or two-letter word, or a word repeated twice, can unlock everything.' },
];

export function kindiCipher(progress = null) {
  return new Promise(async resolve => {
    const results = progress && progress.results ? progress.results.slice() : [];
    for (let s = results.length; s < CIPHER_STAGES.length; s++) {
      const r = await cipherStage(CIPHER_STAGES[s]);
      if (r.exit) { H.closeModal(); resolve({ exited: true, progress: { results } }); return; }
      results.push(r);
      if (s < CIPHER_STAGES.length - 1) await stageCard({ title: 'Decoded!', stars: r.stars, lines: [`"${CIPHER_STAGES[s].msg}"`, `Checks used: ${r.checks} · Hints: ${r.hints}`], astro: ['Nicely done. Simple substitution ciphers are easy once you know a few letters.', 'That is the frequency analysis method, first written down by the Arab scholar al-Kindi in Baghdad in the 800s. Codebreakers used it for a thousand years.'][s] });
    }
    const stars = avgStars(results);
    await stageCard({ title: 'The Mongols are coming!', stars, lines: results.map((r, i) => `Stage ${i + 1}: ${'★'.repeat(r.stars)}${'☆'.repeat(3 - r.stars)}`), astro: 'The message is real history in disguise: in 1258 a Mongol army led by Hulagu Khan besieged Baghdad. You have warned the scholars just in time.', btn: 'Continue' });
    H.closeModal();
    resolve({ stars });
  });
}

function cipherStage(st) {
  return new Promise(resolve => {
    const letters = [...new Set(st.msg.replace(/ /g, '').split(''))];
    const guess = {}; // glyph -> letter
    for (const L of st.given) guess[KEY[L]] = L;
    const locked = new Set([...st.given].map(L => KEY[L]));
    let sel = null, checks = 0, hints = 0, wrongMarks = new Set(), done = false;
    const counts = {}; st.msg.replace(/ /g, '').split('').forEach(L => counts[KEY[L]] = (counts[KEY[L]] || 0) + 1);
    const glyphsByFreq = Object.keys(counts).sort((a, b) => counts[b] - counts[a]);
    H.openModal(`<div class="game-head"><h2>Al-Kindi's cipher · ${st.title}</h2><div class="game-stats" id="gStats"></div><button class="gbtn exit-btn" id="kxExit">✕ Leave</button></div>
      <div class="cipher" id="kxMsg"></div>
      <div class="kx-row">
        <div class="kx-freq"><h4>Symbol frequency (al-Kindi's method)</h4><div id="kxBars"></div><p class="kx-ref">Most common letters in English: <b>E T A O I N S H R D L U</b></p></div>
        <div class="kx-keys"><h4>Tap a symbol, then a letter</h4><div id="kxKb"></div>
          <div class="kx-actions"><button class="gbtn" id="kxClear">Clear letter</button><button class="gbtn" id="kxHint">💡 Hint</button><button class="gbtn go" id="kxCheck">Check my guesses</button></div></div>
      </div>
      <div class="modal-astro" id="gTip"><div class="astro-icon" style="flex:0 0 34px;height:34px"></div><div id="gTipText"></div></div>`);
    $('modal-card').classList.add('wide');
    const tip = t => { $('gTipText').innerHTML = '<b>Astro:</b> ' + H.rich(t); };
    tip(st.tip);
    $('kxKb').innerHTML = ABC.split('').map(L => `<button class="kx-k" data-l="${L}">${L}</button>`).join('');
    const render = () => {
      $('kxMsg').innerHTML = st.msg.split(' ').map(w => `<div class="kx-word">${w.split('').map(L => { const gch = KEY[L]; const gs = guess[gch] || ''; return `<button class="kx-sym${sel === gch ? ' sel' : ''}${locked.has(gch) ? ' lock' : ''}${wrongMarks.has(gch) ? ' bad' : ''}" data-g="${gch}"><span class="g">${gch}</span><span class="l">${gs || '&nbsp;'}</span></button>`; }).join('')}</div>`).join('');
      const max = counts[glyphsByFreq[0]];
      $('kxBars').innerHTML = glyphsByFreq.map(g => `<div class="kx-bar${sel === g ? ' sel' : ''}" data-g="${g}"><span class="g">${g}</span><i style="width:${counts[g] / max * 100}%"></i><b>${counts[g]}</b><em>${guess[g] || ''}</em></div>`).join('');
      const used = new Set(Object.values(guess));
      document.querySelectorAll('.kx-k').forEach(b => b.classList.toggle('used', used.has(b.dataset.l)));
      const solved = letters.filter(L => guess[KEY[L]] === L).length;
      $('gStats').innerHTML = `Solved ${solved}/${letters.length} · Checks ${checks} · Hints ${hints}`;
      document.querySelectorAll('.kx-sym, .kx-bar').forEach(b => b.onclick = () => { if (done) return; const g = b.dataset.g; if (locked.has(g)) { tip('That one is already confirmed.'); return; } sel = g; sfx.click(); render(); });
    };
    const assign = L => {
      if (!sel || done) { tip('Tap a symbol in the message first.'); return; }
      for (const [g, l] of Object.entries(guess)) if (l === L && !locked.has(g)) delete guess[g];
      if (Object.entries(guess).some(([g, l]) => l === L && locked.has(g))) { tip(`${L} is already confirmed for another symbol.`); return; }
      guess[sel] = L; wrongMarks.delete(sel); sfx.click();
      // jump to the next unsolved symbol
      const order = st.msg.replace(/ /g, '').split('').map(x => KEY[x]);
      const next = order.find(g => !guess[g] && !locked.has(g));
      sel = next || sel;
      render(); checkWin();
    };
    const checkWin = () => {
      if (letters.every(L => guess[KEY[L]] === L)) {
        done = true; sfx.right();
        document.querySelectorAll('.kx-sym').forEach(b => b.classList.add('win'));
        tip(`Decoded: <b>${st.msg}</b>`);
        setTimeout(() => resolve({ stars: checks + hints * 2 <= 1 ? 3 : checks + hints * 2 <= 4 ? 2 : 1, checks, hints }), 1600);
      }
    };
    document.querySelectorAll('.kx-k').forEach(b => b.onclick = () => assign(b.dataset.l));
    const onKey = e => { if (!$('kxMsg')) { removeEventListener('keydown', onKey); return; } const k = e.key.toUpperCase(); if (/^[A-Z]$/.test(k)) { e.preventDefault(); assign(k); } };
    addEventListener('keydown', onKey);
    $('kxClear').onclick = () => { if (sel && !locked.has(sel)) { delete guess[sel]; render(); } };
    $('kxCheck').onclick = () => {
      checks++; wrongMarks = new Set(Object.entries(guess).filter(([g, l]) => !locked.has(g) && UNKEY[g] !== l).map(([g]) => g));
      if (wrongMarks.size) { sfx.wrong(); tip(`${wrongMarks.size} of your guesses ${wrongMarks.size === 1 ? 'is' : 'are'} wrong (marked in red). Every check costs a little, so think first!`); }
      else { sfx.right(); tip('Everything you have guessed so far is correct. Keep going!'); }
      render();
    };
    $('kxHint').onclick = () => {
      const order = glyphsByFreq.filter(g => !locked.has(g) && guess[g] !== UNKEY[g]);
      if (!order.length) return;
      const g = order[0]; guess[g] = UNKEY[g]; locked.add(g); hints++; sfx.talk();
      tip(`Hint: the most common unsolved symbol, ${g}, is <b>${UNKEY[g]}</b>.`);
      render(); checkWin();
    };
    $('kxExit').onclick = () => { sfx.click(); removeEventListener('keydown', onKey); resolve({ exit: true }); };
    render();
  });
}

/* =========================================================
   LIBRARY ESCAPE: slide the shelves to free the manuscript cart
   Levels generated and verified by tools/gen_library.py (par = minimum moves)
   ========================================================= */
let LC = {};
const LIB_DEFAULT = [
  { par: 4, blocks: [[2, 1, 2, true], [2, 3, 3, false], [2, 4, 2, false], [1, 1, 2, true], [0, 1, 3, true], [2, 5, 2, false], [3, 0, 3, false]],
    book: ['Euclid\'s Elements, in Arabic', 'Greek geometry, translated into Arabic in Baghdad. Translators turned Greek, Persian and Indian works into Arabic, so they survived and later reached Europe.'] },
  { par: 9, blocks: [[2, 2, 2, true], [1, 4, 2, false], [5, 2, 3, true], [0, 5, 3, false], [0, 0, 2, false], [0, 2, 3, true], [3, 3, 2, false], [0, 1, 3, false], [4, 4, 2, true]],
    book: ['Al-Khwarizmi\'s "Algebra"', 'Written in Baghdad in the 800s. The word "algebra" comes from its title (al-jabr), and "algorithm" comes from al-Khwarizmi\'s name. He also spread Indian numerals, the 0-9 digits you use today.'] },
  { par: 13, blocks: [[2, 2, 2, true], [2, 5, 2, false], [0, 4, 3, false], [1, 2, 2, true], [5, 3, 3, true], [4, 1, 2, false], [4, 2, 2, false], [0, 5, 2, false], [1, 0, 2, true], [3, 2, 2, true], [4, 3, 2, true]],
    book: ['Ibn Sina\'s "Canon of Medicine"', 'A huge medical encyclopedia by the Persian scholar Ibn Sina (Avicenna). European universities used it as a textbook for about 500 years.'] },
  { par: 19, blocks: [[2, 0, 2, true], [0, 2, 3, true], [4, 4, 2, true], [0, 5, 3, false], [5, 3, 2, true], [4, 2, 2, true], [2, 3, 2, false], [5, 0, 3, true], [3, 0, 2, false], [2, 2, 2, false], [1, 1, 2, true], [1, 4, 2, false]],
    book: ['Ibn al-Haytham\'s "Book of Optics"', 'Ibn al-Haytham tested ideas about light and vision with careful experiments, an early version of the scientific method.'] },
];

export function libraryEscape(progress = null, cfg = {}) {
  LC = cfg; const LIB_LEVELS = cfg.levels || LIB_DEFAULT;
  return new Promise(async resolve => {
    const results = progress && progress.results ? progress.results.slice() : [];
    for (let s = results.length; s < LIB_LEVELS.length; s++) {
      const r = await libStage(LIB_LEVELS[s], s, LIB_LEVELS.length);
      if (r.exit) { H.closeModal(); resolve({ exited: true, progress: { results } }); return; }
      results.push(r);
      const [bk, fact] = LIB_LEVELS[s].book;
      await stageCard({ title: `${LC.saved || 'Saved:'} ${bk}`, stars: r.stars, lines: [`Moves: ${r.moves} (best possible: ${LIB_LEVELS[s].par})`], astro: fact, btn: s < LIB_LEVELS.length - 1 ? (LC.next || 'Next aisle ▸') : 'Continue' });
    }
    H.closeModal();
    resolve({ stars: avgStars(results) });
  });
}

function libStage(lv, idx, total) {
  return new Promise(resolve => {
    const N = 6;
    let B, moves = 0, done = false;
    const reset = () => { B = lv.blocks.map(b => ({ r: b[0], c: b[1], l: b[2], h: b[3] })); moves = 0; };
    reset();
    H.openModal(`<div class="game-head"><h2>${LC.name || 'Library escape'} · ${LC.stage || 'Aisle'} ${idx + 1} of ${total}</h2><div class="game-stats" id="gStats"></div><button class="gbtn exit-btn" id="lbExit">✕ Leave</button></div>
      <div class="lib-wrap${LC.skin ? ' skin-' + LC.skin : ''}"><div class="lib-board" id="lbBoard"><div class="lib-exit">EXIT ▸</div></div>
      <div class="lib-side">${LC.side || '<p><b>Get the golden manuscript cart</b> out of the exit on the right.</p><p>Drag a shelf along its length to slide it. Shelves cannot turn or jump over each other.</p>'}
      <p class="lib-book">${LC.icon || '📜'} ${LC.cargo || 'In the cart:'} <b>${lv.book[0]}</b></p><button class="gbtn" id="lbReset">↺ ${LC.reset || 'Reset aisle'}</button></div></div>
      <div class="modal-astro" id="gTip"><div class="astro-icon" style="flex:0 0 34px;height:34px"></div><div id="gTipText"><b>Astro:</b> ${idx === 0 ? (LC.first || 'The Mongols have broken through the walls. Clear the aisles and wheel out the most precious books!') : 'Best possible: ' + lv.par + ' moves. Can you match it?'}</div></div>`);
    $('modal-card').classList.add('wide');
    const board = $('lbBoard');
    const els = [];
    const cellPct = 100 / N;
    function draw() {
      B.forEach((b, i) => {
        let el = els[i];
        if (!el) {
          el = document.createElement('div'); el.className = 'lib-blk' + (i === 0 ? ' target' : b.h ? ' h' : ' v'); el.dataset.i = i;
          el.innerHTML = i === 0 ? `<span>${LC.icon || '📜'}</span>` : `<span class="spines"${LC.skin ? ` style="--hue:${(i * 67) % 360}"` : ''}></span>`;
          board.appendChild(el); els[i] = el; attach(el, i);
        }
        el.style.left = (b.c * cellPct) + '%'; el.style.top = (b.r * cellPct) + '%';
        el.style.width = ((b.h ? b.l : 1) * cellPct) + '%'; el.style.height = ((b.h ? 1 : b.l) * cellPct) + '%';
      });
      $('gStats').innerHTML = `Moves ${moves} · Best ${lv.par}`;
    }
    const occupied = (skip) => { const g = Array.from({ length: N }, () => Array(N).fill(false)); B.forEach((b, i) => { if (i === skip) return; for (let k = 0; k < b.l; k++) { const rr = b.h ? b.r : b.r + k, cc = b.h ? b.c + k : b.c; g[rr][cc] = true; } }); return g; };
    function range(i) {
      const b = B[i], g = occupied(i);
      let lo = 0, hi = 0;
      if (b.h) { while (b.c - lo - 1 >= 0 && !g[b.r][b.c - lo - 1]) lo++; while (b.c + b.l + hi < N && !g[b.r][b.c + b.l + hi]) hi++; }
      else { while (b.r - lo - 1 >= 0 && !g[b.r - lo - 1][b.c]) lo++; while (b.r + b.l + hi < N && !g[b.r + b.l + hi][b.c]) hi++; }
      return [-lo, hi];
    }
    function attach(el, i) {
      el.addEventListener('pointerdown', e => {
        if (done) return;
        e.preventDefault(); el.setPointerCapture(e.pointerId);
        const b = B[i], rect = board.getBoundingClientRect(), cs = rect.width / N;
        const [lo, hi] = range(i); const sx = e.clientX, sy = e.clientY; const r0 = b.r, c0 = b.c;
        el.classList.add('drag');
        const mv = ev => {
          let d = (b.h ? ev.clientX - sx : ev.clientY - sy) / cs;
          d = Math.max(lo, Math.min(hi, d));
          if (b.h) el.style.left = ((c0 + d) * cellPct) + '%'; else el.style.top = ((r0 + d) * cellPct) + '%';
        };
        const up = ev => {
          el.removeEventListener('pointermove', mv); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up);
          el.classList.remove('drag');
          let d = Math.round(Math.max(lo, Math.min(hi, (b.h ? ev.clientX - sx : ev.clientY - sy) / cs)));
          if (d !== 0) { if (b.h) b.c += d; else b.r += d; moves++; sfx.click(); }
          draw();
          if (i === 0 && b.c + b.l === N) win();
        };
        el.addEventListener('pointermove', mv); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
      });
    }
    function win() {
      done = true; sfx.right();
      els[0].style.transition = 'left .8s ease-in'; els[0].style.left = '110%';
      const stars = moves <= lv.par + 2 ? 3 : moves <= Math.ceil(lv.par * 1.7) + 2 ? 2 : 1;
      setTimeout(() => resolve({ stars, moves }), 1000);
    }
    $('lbReset').onclick = () => { if (done) return; sfx.click(); reset(); draw(); };
    $('lbExit').onclick = () => { sfx.click(); resolve({ exit: true }); };
    draw();
  });
}
