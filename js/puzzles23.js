// Paris puzzles: The Queen's Cipher (new: a code-breaking engine. Each guess is answered with how many symbols are right
// and in place, and how many are right but misplaced. tools/gen_paris.py works out with Knuth's minimax strategy the
// most guesses an expert ever needs) and Liberty Trees (the Tents engine).
import { sfx } from './audio.js';
import { emperorCamp } from './puzzles14.js';

const $ = id => document.getElementById(id);
let H = null;
export function initPuzzles23(helpers) { H = helpers; }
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

/* ===================== THE QUEEN'S CIPHER (Mastermind) ===================== */
const CIPHER0 = [{"pegs": 3, "symbols": 5, "repeat": false, "best": 4, "secret": [0, 2, 4]}, {"pegs": 4, "symbols": 6, "repeat": false, "best": 5, "secret": [5, 0, 1, 4]}, {"pegs": 4, "symbols": 6, "repeat": true, "best": 5, "secret": [1, 0, 4, 4]}];
const SYM0 = ['⚜️', '👑', '🗝️', '🌹', '🦢', '💎'];
const CIPHER_TEXT0 = [
  { title: 'A short note', tip: 'Crack the secret code of symbols. Tap symbols to make a guess, then send it. ● means a symbol is right and in the right place. ○ means a symbol is in the code but in the wrong place. No symbol repeats in this code.', fact: 'Marie Antoinette, the queen, wrote secret letters in cipher to her friend Axel von Fersen and to foreign courts, asking for help against the revolution.' },
  { title: 'A letter to Vienna', tip: 'Four symbols now, from six, no repeats. Use each answer to rule codes out: a guess with no ● and no ○ tells you four symbols to forget.', fact: 'The queen was the sister of the Austrian emperor. Many French people saw her as a foreign spy, "the Austrian woman", and her letters later proved she had asked foreign powers to invade.' },
  { title: 'The secret plan', tip: 'This time a symbol may appear more than once. Count carefully: one ○ for each symbol that is in the code, as many times as it is there.', fact: 'In June 1791 the royal family tried to escape Paris in disguise. They were recognized at Varennes and brought back. After that, few French people trusted the king.' },
];
function score(a, b) {
  let exact = 0; const ca = {}, cb = {};
  a.forEach((x, i) => { if (x === b[i]) exact++; ca[x] = (ca[x] || 0) + 1; });
  b.forEach(x => { cb[x] = (cb[x] || 0) + 1; });
  let common = 0; for (const k in ca) common += Math.min(ca[k], cb[k] || 0);
  return [exact, common - exact];
}
let QC = {};
function cipherStage(lv, idx) {
  const CIPHER = QC.levels || CIPHER0, CIPHER_TEXT = QC.text || CIPHER_TEXT0, SYM = QC.sym || SYM0;
  return new Promise(resolve => {
    const T = CIPHER_TEXT[idx], P = lv.pegs, S = lv.symbols;
    let cur = new Array(P).fill(null), locked = new Array(P).fill(false), hist = [], hints = 0, done = false;
    H.openModal(`<div class="game-head"><h2>${QC.name || 'The Queen\'s Cipher'} · ${T.title} (${idx + 1}/${CIPHER.length})</h2><div class="game-stats" id="gStats"></div><button class="gbtn exit-btn" id="mmExit">✕ Leave</button></div>
      <div class="mm-wrap"><div class="mm-hist" id="mmHist"></div>
      <div class="mm-side"><div class="mm-cur" id="mmCur"></div><div class="mm-pal" id="mmPal">${Array.from({ length: S }, (_, i) => `<button class="gbtn mm-s" data-s="${i}">${SYM[i]}</button>`).join('')}</div>
      <div class="kx-actions"><button class="gbtn go" id="mmSend">${QC.send || '✉️ Send guess'}</button><button class="gbtn" id="mmHint">💡 Hint</button><button class="gbtn" id="mmClear">⌫ Clear</button></div></div></div>${tipBox('gTipText')}`);
    $('modal-card').classList.add('wide');
    const tip = t => $('gTipText').innerHTML = '<b>Astro:</b> ' + H.rich(t);
    tip(T.tip);
    function draw() {
      $('mmCur').innerHTML = cur.map((s, i) => `<button class="mm-slot${locked[i] ? ' lock' : ''}" data-i="${i}">${s === null ? '' : SYM[s]}</button>`).join('');
      $('mmHist').innerHTML = hist.length ? hist.map(([g, [e, m]], i) => `<div class="mm-row"><span class="mm-n">${i + 1}</span>${g.map(s => `<span class="mm-g">${SYM[s]}</span>`).join('')}<span class="mm-fb">${'●'.repeat(e)}${'○'.repeat(m)}${e + m === 0 ? '·' : ''}</span></div>`).join('') : '<p class="mm-empty">Your guesses will appear here.</p>';
      $('gStats').innerHTML = `Guesses ${hist.length} · An expert never needs more than ${lv.best} · Hints ${hints}`;
      document.querySelectorAll('.mm-slot').forEach(b => b.onclick = () => { const i = +b.dataset.i; if (done || locked[i]) return; cur[i] = null; sfx.click(); draw(); });
    }
    $('mmPal').querySelectorAll('.mm-s').forEach(b => b.onclick = () => {
      if (done) return; const s = +b.dataset.s, i = cur.indexOf(null);
      if (i < 0) { tip('The row is full. Send it, or tap a symbol in the row to remove it.'); return; }
      if (!lv.repeat && cur.includes(s)) { tip('No symbol repeats in this code.'); return; }
      cur[i] = s; sfx.click(); draw();
    });
    $('mmSend').onclick = () => {
      if (done) return;
      if (cur.includes(null)) { tip(`Fill all ${P} places first.`); return; }
      const fb = score(cur, lv.secret); hist.push([cur.slice(), fb]);
      if (fb[0] === P) {
        done = true; sfx.right(); draw(); tip(`Cracked in ${hist.length} guesses! ${QC.win || 'The letter can be read.'}`);
        const extra = hist.length - lv.best + hints;
        setTimeout(() => resolve({ stars: extra <= 0 ? 3 : extra <= 2 ? 2 : 1, guesses: hist.length, hints }), 1500); return;
      }
      sfx.click(); cur = cur.map((s, i) => locked[i] ? s : null); draw();
      tip(fb[0] + fb[1] === 0 ? 'Nothing! None of those symbols is in the code. That is useful.' : `${fb[0]} in the right place, ${fb[1]} in the wrong place.`);
    };
    $('mmClear').onclick = () => { if (done) return; cur = cur.map((s, i) => locked[i] ? s : null); sfx.click(); draw(); };
    $('mmHint').onclick = () => {
      if (done) return; const i = locked.indexOf(false);
      if (i < 0 || locked.filter(Boolean).length >= P - 1) { tip('I will not give away the whole code!'); return; }
      locked[i] = true; cur[i] = lv.secret[i]; if (!lv.repeat) cur = cur.map((s, j) => j !== i && s === lv.secret[i] ? null : s);
      hints++; sfx.talk(); tip(`Hint: place ${i + 1} is ${SYM[lv.secret[i]]}. I locked it in.`); draw();
    };
    $('mmExit').onclick = () => { sfx.click(); resolve({ exit: true }); };
    draw();
  });
}
export async function queensCipher(progress = null, cfg = {}) {
  QC = cfg; const CIPHER = cfg.levels || CIPHER0, CIPHER_TEXT = cfg.text || CIPHER_TEXT0;
  const results = progress && progress.results ? progress.results.slice() : [];
  for (let s = results.length; s < CIPHER.length; s++) {
    const r = await cipherStage(CIPHER[s], s);
    if (r.exit) { H.closeModal(); return { exited: true, progress: { results } }; }
    results.push(r);
    await stageCard({ title: s < CIPHER.length - 1 ? (QC.done || 'The cipher is cracked!') : (QC.last || 'The secret plan is revealed!'), stars: r.stars, lines: [`Guesses: ${r.guesses} (an expert never needs more than ${CIPHER[s].best}) · Hints: ${r.hints}`], astro: CIPHER_TEXT[s].fact, btn: s < CIPHER.length - 1 ? (QC.next || 'Next letter ▸') : 'Continue' });
  }
  H.closeModal();
  return { stars: avgStars(results) };
}

/* ===================== LIBERTY TREES (Tents engine) ===================== */
const TREES = [{"n":6,"trees":[[0,5],[1,0],[2,2],[3,0],[3,5],[5,1],[5,4]],"rows":[2,0,2,0,1,2],"cols":[2,1,1,0,1,2],"sol":[[0,0],[0,4],[2,1],[2,5],[4,0],[5,2],[5,5]]},{"n":8,"trees":[[0,1],[0,5],[1,3],[3,2],[3,4],[3,6],[4,4],[5,0],[5,6],[6,1],[6,6],[7,5]],"rows":[2,1,0,3,0,2,2,2],"cols":[2,1,1,0,3,1,2,2],"sol":[[0,0],[0,6],[1,4],[3,1],[3,5],[3,7],[5,4],[5,7],[6,0],[6,2],[7,4],[7,6]]},{"n":10,"trees":[[0,0],[0,5],[1,0],[1,6],[2,3],[2,6],[4,8],[5,1],[5,2],[5,4],[6,0],[6,2],[6,4],[7,7],[7,8],[8,9],[9,5]],"rows":[2,1,2,1,3,1,2,3,0,2],"cols":[3,1,2,0,3,1,2,2,0,3],"sol":[[0,1],[0,4],[1,7],[2,0],[2,4],[3,6],[4,2],[4,4],[4,9],[5,0],[6,5],[6,7],[7,0],[7,2],[7,9],[9,6],[9,9]]}];
const TREE_TEXT = [
  { title: 'A small square', tip: 'Place one guard post beside each liberty tree (up, down, left or right). Posts never touch each other, not even at the corners. The numbers count posts in each row and column.', fact: 'Revolutionaries planted "liberty trees" in town squares and decorated them with ribbons, flags and red caps. By 1792 there were tens of thousands across France.' },
  { title: 'The Faubourg Saint-Antoine', tip: 'Rows with 0 are empty. A tree with only one free side must have its post there.', fact: 'The Faubourg Saint-Antoine, a district of craftsmen and workers next to the Bastille, was the heart of revolutionary Paris. Its people were called sans-culottes: men without fancy knee breeches.' },
  { title: 'The Champ de Mars', tip: 'Ten by ten. Work from the numbers and from trees in corners.', fact: 'On 14 July 1790, 300,000 people gathered on the Champ de Mars for the Festival of the Federation, to celebrate a year of revolution. It was the last time the king and the people celebrated together.' },
];
export function libertyTrees(progress = null) {
  return emperorCamp(progress, { levels: TREES, text: TREE_TEXT, name: 'Liberty Trees', treeIc: '🌳', treeName: 'Liberty tree', tentIc: '🚩', tentName: 'Guard post', win: 'Every liberty tree is guarded. Vive la nation!', wrong: 'The right number of posts, but some are in the wrong places.', hintOff: 'Hint: I removed a post that does not belong.', hintOn: 'Hint: I placed one guard post for you.', next: 'The square is guarded!', done: 'Paris celebrates!', btn: 'Next square ▸' });
}
