// Mini-games. Each returns a Promise resolving to { stars: 1..3, score }.
// They render inside the shared #modal-card.
import { sfx } from './audio.js';

const $ = id => document.getElementById(id);
let H = null; // helpers injected by main: { openModal, closeModal, rich }
export function initMinigames(helpers) { H = helpers; }

function frame(title, intro, body, wide = true) {
  H.openModal(`<div class="game-head"><h2>${title}</h2><div class="game-stats" id="gStats"></div></div>
    <p class="game-intro">${H.rich(intro)}</p>
    <div class="game-body">${body}</div>
    <div class="modal-astro hidden" id="gTip"><div class="astro-icon" style="flex:0 0 34px;height:34px"></div><div id="gTipText"></div></div>`);
  $('modal-card').classList.toggle('wide', wide);
}
function tip(text) { const t = $('gTip'); if (!t) return; t.classList.remove('hidden'); $('gTipText').innerHTML = '<b>Astro:</b> ' + H.rich(text); t.animate([{ transform: 'scale(.97)' }, { transform: 'none' }], { duration: 180 }); }
function stats(html) { const s = $('gStats'); if (s) s.innerHTML = html; }
const starStr = n => '★'.repeat(n) + '☆'.repeat(3 - n);

function result(title, stars, lines, lesson) {
  return new Promise(res => {
    sfx.quest();
    H.openModal(`<div class="result"><div class="stars">${starStr(stars)}</div><h2>${title}</h2>
      ${lines.map(l => `<p class="rline">${l}</p>`).join('')}
      ${lesson ? `<div class="modal-astro"><div class="astro-icon" style="flex:0 0 34px;height:34px"></div><div><b>Astro:</b> ${H.rich(lesson)}</div></div>` : ''}
      <div class="modal-actions"><button class="big secondary" id="rRetry">Play again</button><button class="big" id="rOk">Continue</button></div></div>`);
    $('modal-card').classList.remove('wide');
    $('rOk').onclick = () => { sfx.click(); res({ stars, retry: false }); };
    $('rRetry').onclick = () => { sfx.click(); res({ stars, retry: true }); };
  });
}
async function withRetry(play) {
  let best = 0;
  for (;;) {
    const r = await play();
    best = Math.max(best, r.stars);
    if (!r.retry) break;
  }
  H.closeModal();
  return { stars: best };
}
const wait = ms => new Promise(r => setTimeout(r, ms));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* =========================================================
   1. CANAL LOCK RUN
   ========================================================= */
export function canalLocks() {
  return withRetry(async () => {
    frame('Canal lock run', 'Get the rice barge <b>up</b> the {{canal|Grand Canal}} through two locks. Each lock is a chamber with a gate at each end. Match the water level before you open a gate, or things get wet.',
      `<canvas id="lockCv" width="760" height="260"></canvas>
       <div class="lock-ctrl">
         <button class="gbtn" data-a="openLow">Open lower gate</button><button class="gbtn" data-a="closeLow">Close lower gate</button>
         <button class="gbtn" data-a="fill">Fill chamber</button><button class="gbtn" data-a="drain">Drain chamber</button>
         <button class="gbtn" data-a="openUp">Open upper gate</button><button class="gbtn" data-a="closeUp">Close upper gate</button>
         <button class="gbtn go" data-a="row">Row forward ▸</button>
       </div>`);
    tip('Pound locks were a Song invention (984 CE). Before that, boats were dragged up ramps. Ouch.');
    const cv = $('lockCv'), g = cv.getContext('2d');
    const W = 760, Hh = 260;
    const locks = [{ x: 210, w: 110 }, { x: 470, w: 110 }];
    const st = { lock: 0, where: 'below', chamber: [0, 1], low: [false, false], up: [false, false], boatX: 80, targetX: 80, mistakes: 0, t0: performance.now(), busy: false, done: false, splash: 0, bonk: 0 };
    const segLevel = i => i; // canal segment i has level i
    const levelY = lv => 200 - lv * 45;
    const msg = t => tip(t);

    function draw() {
      g.clearRect(0, 0, W, Hh);
      g.fillStyle = '#bfe3f2'; g.fillRect(0, 0, W, Hh);
      // banks
      const segs = [[0, locks[0].x, 0], [locks[0].x + locks[0].w, locks[1].x, 1], [locks[1].x + locks[1].w, W, 2]];
      for (const [a, b, lv] of segs) {
        g.fillStyle = '#3f8fa6'; g.fillRect(a, levelY(lv), b - a, Hh - levelY(lv));
        g.fillStyle = '#8d887f'; g.fillRect(a, levelY(lv) + 30, b - a, Hh);
        g.fillStyle = '#6fb84c'; g.fillRect(a, levelY(lv) - 70, b - a, 8);
      }
      locks.forEach((L, i) => {
        const lvl = st.chamber[i];
        g.fillStyle = '#3f8fa6'; g.fillRect(L.x, levelY(lvl), L.w, Hh);
        g.fillStyle = '#8d887f'; g.fillRect(L.x, levelY(i) + 30, L.w, Hh);
        // walls
        g.fillStyle = '#a39a8a'; g.fillRect(L.x - 6, levelY(i + 1) - 60, 6, 200); g.fillRect(L.x + L.w, levelY(i + 1) - 60, 6, 200);
        // gates
        const gate = (x, open, topLv) => { g.fillStyle = '#7a4a22'; const y = open ? levelY(topLv) - 110 : levelY(topLv) - 20; g.fillRect(x - 5, y, 14, open ? 50 : 140); g.fillStyle = '#a8281c'; g.fillRect(x - 7, y - 6, 18, 8); };
        gate(L.x, st.low[i], i + 1); gate(L.x + L.w, st.up[i], i + 1);
        g.fillStyle = '#3a2510'; g.font = 'bold 14px Fredoka, sans-serif'; g.textAlign = 'center';
        g.fillText(`Lock ${i + 1}`, L.x + L.w / 2, levelY(i + 1) - 70);
      });
      // boat
      const bx = st.boatX;
      let lv = 0;
      if (bx < locks[0].x) lv = 0; else if (bx < locks[0].x + locks[0].w) lv = st.chamber[0]; else if (bx < locks[1].x) lv = 1; else if (bx < locks[1].x + locks[1].w) lv = st.chamber[1]; else lv = 2;
      const by = levelY(lv) - 16 + Math.sin(performance.now() / 300) * 2 + (st.bonk > 0 ? Math.sin(st.bonk * 40) * 4 : 0);
      g.fillStyle = '#7a4a22'; g.beginPath(); g.moveTo(bx - 34, by); g.lineTo(bx + 34, by); g.lineTo(bx + 26, by + 16); g.lineTo(bx - 26, by + 16); g.fill();
      g.fillStyle = '#d9c08a'; g.fillRect(bx - 20, by - 14, 26, 14);
      g.fillStyle = '#f5f0e0'; for (let k = 0; k < 3; k++) { g.beginPath(); g.arc(bx - 16 + k * 9, by - 15, 5, Math.PI, 0); g.fill(); }
      g.fillStyle = '#f2c230'; g.fillRect(bx + 10, by - 22, 9, 9); g.fillStyle = '#2e6fb5'; g.fillRect(bx + 9, by - 13, 11, 12);
      if (st.splash > 0) { g.fillStyle = 'rgba(255,255,255,.8)'; for (let k = 0; k < 14; k++) { g.beginPath(); g.arc(st.splashX + Math.cos(k) * 30 * (1 - st.splash), st.splashY - Math.abs(Math.sin(k * 3)) * 50 * (1 - st.splash), 5, 0, 7); g.fill(); } }
      // capital marker
      g.fillStyle = '#3a2510'; g.textAlign = 'right'; g.font = 'bold 15px Fredoka, sans-serif'; g.fillText('Hangzhou granary ▸', W - 10, levelY(2) - 80);
    }
    function splashAt(x, y) { st.splash = 1; st.splashX = x; st.splashY = y; }

    let raf;
    let last = performance.now();
    const tick = now => {
      const dt = (now - last) / 1000; last = now;
      if (Math.abs(st.boatX - st.targetX) > 1) st.boatX += Math.sign(st.targetX - st.boatX) * Math.min(Math.abs(st.targetX - st.boatX), 140 * dt);
      if (st.splash > 0) st.splash -= dt * 1.5;
      if (st.bonk > 0) st.bonk -= dt;
      draw();
      if (!st.done) stats(`Time ${Math.floor((now - st.t0) / 1000)}s · Mistakes ${st.mistakes}`);
      if ($('lockCv')) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const mistake = (t, x, y) => { st.mistakes++; sfx.wrong(); msg(t); if (x) splashAt(x, y); };

    await new Promise(resolve => {
      document.querySelectorAll('.lock-ctrl .gbtn').forEach(b => b.onclick = async () => {
        if (st.busy || st.done) return;
        const i = st.lock, L = locks[i], a = b.dataset.a;
        sfx.click();
        if (a === 'openLow') {
          if (st.up[i]) return mistake('Both gates open? The whole canal drains downhill. Close the upper gate first!', L.x, 120);
          if (st.chamber[i] !== i) return mistake('WHOOSH! The chamber was full, so water poured out the lower gate. Drain it to the lower level first.', L.x, levelY(i) - 10);
          st.low[i] = true; msg('Lower gate open. The water levels match, so nothing exploded. Well done.');
        } else if (a === 'closeLow') { st.low[i] = false; }
        else if (a === 'openUp') {
          if (st.low[i]) return mistake('Both gates open? Close the lower gate first or the upper canal pours through.', L.x + L.w, 120);
          if (st.chamber[i] !== i + 1) return mistake('SPLASH! The chamber is low and the canal above is high. Fill the chamber first.', L.x + L.w, levelY(i + 1));
          st.up[i] = true;
        } else if (a === 'closeUp') { st.up[i] = false; }
        else if (a === 'fill') {
          if (st.low[i]) return mistake('You are filling the chamber while the lower gate is open. The water just runs away!', L.x, levelY(i));
          st.busy = true; msg('Filling the chamber from the canal above...');
          await wait(900); st.chamber[i] = i + 1; st.busy = false;
        } else if (a === 'drain') {
          if (st.up[i]) return mistake('Draining with the upper gate open means draining the whole canal. Close it first.', L.x + L.w, levelY(i + 1));
          st.busy = true; await wait(900); st.chamber[i] = i; st.busy = false;
        } else if (a === 'row') {
          if (st.where === 'below') {
            if (!st.low[i]) { st.bonk = 0.5; return mistake('BONK. The lower gate is closed. That will leave a mark.'); }
            st.where = 'in'; st.targetX = L.x + L.w / 2; msg('In the chamber. Now close the gate behind you and raise the water.');
          } else {
            if (!st.up[i]) { st.bonk = 0.5; return mistake('BONK. The upper gate is still closed.'); }
            st.targetX = i === 0 ? (locks[0].x + locks[0].w + locks[1].x) / 2 : W - 80;
            st.busy = true; await wait(1300); st.busy = false;
            if (i === 0) { st.lock = 1; st.where = 'below'; msg('One lock down, one to go. Same steps again.'); }
            else { st.done = true; resolve(); }
          }
        }
      });
    });
    const secs = Math.floor((performance.now() - st.t0) / 1000);
    cancelAnimationFrame(raf);
    const stars = st.mistakes === 0 && secs < 90 ? 3 : st.mistakes <= 2 ? 2 : 1;
    return result('Barge delivered!', stars, [`Time: ${secs}s`, `Mistakes: ${st.mistakes}`],
      'Locks let barges climb hills on the {{canal|Grand Canal}}, so rice from the south could feed cities and armies. Cheap transport made the Song economy boom.');
  });
}

/* =========================================================
   2. TWO HARVESTS BEFORE WINTER
   ========================================================= */
export function twoHarvests() {
  return withRetry(async () => {
    frame('Two harvests before winter', 'Plant rice in the paddies and harvest as much as you can before winter. <b>Old rice</b> gives a bigger crop but grows slowly. {{champa|Champa rice}} grows fast and handles dry weather. Tap a seed, then tap paddies to plant. Tap ripe paddies to harvest.',
      `<div class="seasonbar"><div id="hvFill"></div><span id="hvMonth"></span></div>
       <div class="seedpick"><button class="seed sel" data-s="old">Old rice <small>slow · 4 baskets</small></button><button class="seed" data-s="champa">Champa rice <small>fast · 3 baskets</small></button></div>
       <div class="paddies" id="hvGrid"></div>
       <div id="hvWeather" class="weather">Weather: mild and wet</div>`);
    tip('Farmers say this summer might be dry. Just saying.');
    const SEED = { old: { grow: 150, yield: 4 }, champa: { grow: 80, yield: 3 } };
    const P = Array.from({ length: 6 }, () => ({ type: null, age: 0, dead: false }));
    let seed = 'old', day = 0, baskets = 0, running = true;
    const END = 260, DROUGHT = [105, 135];
    document.querySelectorAll('.seed').forEach(b => b.onclick = () => { seed = b.dataset.s; document.querySelectorAll('.seed').forEach(x => x.classList.toggle('sel', x === b)); sfx.click(); });
    const grid = $('hvGrid');
    P.forEach((p, i) => {
      const d = document.createElement('button'); d.className = 'paddy'; d.id = 'pd' + i;
      d.onclick = () => {
        if (!running) return;
        if (p.dead) { p.type = null; p.dead = false; sfx.click(); render(); return; }
        if (!p.type) { p.type = seed; p.age = 0; sfx.click(); render(); return; }
        if (p.age >= SEED[p.type].grow) { baskets += SEED[p.type].yield; p.type = null; sfx.coin(); render(); return; }
      };
      grid.appendChild(d);
    });
    const months = ['March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November'];
    function render() {
      P.forEach((p, i) => {
        const d = $('pd' + i);
        let cls = 'paddy', label = 'Empty<br><small>tap to plant</small>';
        if (p.dead) { cls += ' dead'; label = 'Withered<br><small>tap to clear</small>'; }
        else if (p.type) {
          const pct = Math.min(1, p.age / SEED[p.type].grow);
          if (pct >= 1) { cls += ' ripe'; label = `${p.type === 'champa' ? 'Champa' : 'Old rice'}<br><b>Ripe! Tap</b>`; }
          else { cls += ' grow'; label = `${p.type === 'champa' ? 'Champa' : 'Old rice'}<br><div class="mini"><i style="width:${pct * 100}%"></i></div>`; }
        }
        d.className = cls; d.innerHTML = label;
      });
      $('hvFill').style.width = (day / END * 100) + '%';
      $('hvMonth').textContent = months[Math.min(8, Math.floor(day / 30))];
      stats(`Baskets: <b>${baskets}</b>`);
    }
    render();
    await new Promise(resolve => {
      let last = performance.now();
      const loop = now => {
        const dt = (now - last) / 1000; last = now;
        if (!$('hvGrid')) return;
        day += dt * 6.5;
        const drought = day >= DROUGHT[0] && day < DROUGHT[1];
        $('hvWeather').textContent = drought ? 'Weather: DROUGHT! The paddies are drying out' : day > DROUGHT[1] ? 'Weather: rain is back' : 'Weather: mild and wet';
        $('hvWeather').classList.toggle('bad', drought);
        for (const p of P) {
          if (!p.type || p.dead) continue;
          if (drought && p.type === 'old' && p.age < SEED.old.grow) { p.dead = true; if (!p.warned) { p.warned = true; } continue; }
          p.age += dt * 6.5;
        }
        if (drought && !$('hvWeather').dataset.told) { $('hvWeather').dataset.told = 1; sfx.wrong(); tip('Drought! Slow-growing old rice cannot survive it. Champa rice was bred for this.'); }
        render();
        if (day >= END) { running = false; resolve(); return; }
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    });
    const stars = baskets >= 30 ? 3 : baskets >= 18 ? 2 : 1;
    return result('Winter arrives', stars, [`You harvested <b>${baskets}</b> baskets of rice.`, 'Target for 3 stars: 30 baskets.'],
      '{{champa|Champa rice}} ripened fast and survived drought, so farmers could get <b>two harvests a year</b>. More food meant China\'s population roughly doubled during the Song era.');
  });
}

/* =========================================================
   3. TEAHOUSE RUSH
   ========================================================= */
export function teahouseRush() {
  return withRetry(async () => {
    frame('Teahouse rush', 'Serve Madam Liu\'s customers before they storm out. Tap <b>Tea</b> or <b>Dumplings</b> at the counter, then tap the table that ordered it. Then tap the table again to collect the payment. Copper coin strings are <b>heavy</b>. Paper {{huizi}} weighs nothing.',
      `<div class="tea-top"><div class="counter"><button class="gbtn" id="tTea">🍵 Tea</button><button class="gbtn" id="tDum">🥟 Dumplings</button></div>
        <div class="purse"><span>Your purse</span><div class="bar"><i id="tPurse"></i></div><button class="gbtn" id="tStash">Stash coins in the strongbox</button></div></div>
       <div class="hand" id="tHand">Hands: empty</div>
       <div class="tables" id="tTables"></div>`);
    const N = 4, T = Array.from({ length: N }, () => ({ state: 'empty' }));
    let hand = null, weight = 0, served = 0, lost = 0, earned = 0, stashing = false, time = 60, spawnT = 1;
    const MAXW = 9;
    const tablesEl = $('tTables');
    T.forEach((t, i) => { const d = document.createElement('button'); d.className = 'ttable'; d.id = 'tt' + i; d.onclick = () => tapTable(i); tablesEl.appendChild(d); });
    $('tTea').onclick = () => { hand = 'tea'; sfx.click(); render(); };
    $('tDum').onclick = () => { hand = 'dumplings'; sfx.click(); render(); };
    $('tStash').onclick = async () => {
      if (stashing || weight === 0) return;
      stashing = true; sfx.click(); render();
      await wait(2200); weight = 0; stashing = false; render();
    };
    const NAMES = ['Merchant', 'Student', 'Boatman', 'Monk', 'Grandma', 'Official', 'Soldier', 'Poet'];
    function tapTable(i) {
      const t = T[i];
      if (stashing) { tip('You are busy stashing coins. Copper is HEAVY.'); return; }
      if (t.state === 'waiting') {
        if (!hand) { tip('Grab the order from the counter first.'); return; }
        if (hand !== t.order) { sfx.wrong(); tip(`${t.name} wanted ${t.order}, not ${hand}!`); hand = null; render(); return; }
        hand = null; t.state = 'paying'; sfx.right(); render(); return;
      }
      if (t.state === 'paying') {
        if (t.pay === 'coins' && weight + 3 > MAXW) { sfx.wrong(); tip('Your purse is too heavy for more copper strings! Stash the coins first.'); return; }
        if (t.pay === 'coins') weight += 3;
        served++; earned += 1; t.state = 'empty'; sfx.coin(); render(); return;
      }
    }
    function render() {
      T.forEach((t, i) => {
        const d = $('tt' + i);
        if (t.state === 'empty') { d.className = 'ttable'; d.innerHTML = '<small>Empty table</small>'; }
        else if (t.state === 'waiting') { d.className = 'ttable wait'; d.innerHTML = `<b>${t.name}</b><div class="order">${t.order === 'tea' ? '🍵' : '🥟'}</div><div class="mini"><i style="width:${(t.pat / t.max) * 100}%"></i></div>`; }
        else { d.className = 'ttable pay'; d.innerHTML = `<b>${t.name}</b><div class="order">${t.pay === 'coins' ? '🪙🪙🪙' : '📜'}</div><small>${t.pay === 'coins' ? 'Copper strings (heavy!)' : 'Huizi note'} · tap to collect</small>`; }
      });
      $('tHand').textContent = stashing ? 'Stashing coins…' : hand ? `Hands: ${hand === 'tea' ? '🍵 tea' : '🥟 dumplings'}` : 'Hands: empty';
      $('tPurse').style.width = (weight / MAXW * 100) + '%';
      $('tPurse').classList.toggle('full', weight + 3 > MAXW);
      stats(`Time ${Math.ceil(time)}s · Served ${served} · Walked out ${lost}`);
    }
    tip('Watch your purse. Strings of copper coins were so heavy that merchants needed carts for big deals.');
    await new Promise(resolve => {
      let last = performance.now();
      const loop = now => {
        const dt = (now - last) / 1000; last = now;
        if (!$('tTables')) return;
        time -= dt; spawnT -= dt;
        if (spawnT <= 0) {
          const free = T.filter(t => t.state === 'empty');
          if (free.length) { const t = free[Math.floor(Math.random() * free.length)]; Object.assign(t, { state: 'waiting', name: NAMES[Math.floor(Math.random() * NAMES.length)], order: Math.random() < 0.5 ? 'tea' : 'dumplings', pay: Math.random() < 0.55 ? 'coins' : 'huizi', max: 13, pat: 13 }); }
          spawnT = 2.2 + Math.random() * 2;
        }
        for (const t of T) if (t.state === 'waiting') { t.pat -= dt; if (t.pat <= 0) { t.state = 'empty'; lost++; sfx.wrong(); } }
        render();
        if (time <= 0) { resolve(); return; }
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    });
    const stars = served >= 12 && lost <= 2 ? 3 : served >= 7 ? 2 : 1;
    return result('Closing time!', stars, [`Customers served: <b>${served}</b>`, `Customers who walked out: ${lost}`],
      'Every trip to the strongbox cost you time. Real Song merchants had the same problem, which is why {{paper|paper money}} spread as {{commerce|trade boomed}}.');
  });
}

/* =========================================================
   4. KILN ASSEMBLY LINE
   ========================================================= */
export function kilnLine() {
  return withRetry(async () => {
    frame('Kiln assembly line', 'Merchant Bo has an export order for <b>12 celadon bowls</b>. Round 1: make them all by yourself. Round 2: hire workers who each do ONE job.',
      `<div id="kBody"></div>`);
    const body = $('kBody');
    // Round 1: solo
    body.innerHTML = `<h3 class="kround">Round 1 · Do everything yourself (20 seconds)</h3>
      <div class="kline"><button class="station" id="kS"><b>1. Shape</b><small>clay on the wheel</small></button>
      <button class="station" id="kG"><b>2. Glaze</b><small>green glaze</small></button>
      <button class="station" id="kF"><b>3. Fire</b><small>into the kiln</small></button></div>
      <div class="mini big"><i id="kProg"></i></div><p id="kMsg" class="kmsg">Tap Shape to start a bowl.</p>`;
    let step = 0, busy = false, solo = 0, t = 20;
    const ids = ['kS', 'kG', 'kF'], dur = [700, 700, 1200];
    const hl = () => ids.forEach((id, k) => $(id).classList.toggle('next', k === step));
    hl();
    ids.forEach((id, k) => $(id).onclick = async () => {
      if (busy || t <= 0) return;
      if (k !== step) { sfx.wrong(); $('kMsg').textContent = ['You need to shape the bowl first.', 'Glaze it before firing!', 'Fire it last.'][step]; return; }
      busy = true; sfx.click();
      const p = $('kProg'); p.style.transition = 'none'; p.style.width = '0%'; void p.offsetWidth; p.style.transition = `width ${dur[k]}ms linear`; p.style.width = '100%';
      await wait(dur[k]); busy = false;
      step = (step + 1) % 3;
      if (step === 0) { solo++; sfx.coin(); $('kMsg').textContent = `Bowl finished! Bowls: ${solo}`; } else $('kMsg').textContent = 'Next step...';
      hl();
    });
    await new Promise(res => { const iv = setInterval(() => { t -= 0.1; stats(`Round 1 · ${Math.max(0, Math.ceil(t))}s · Bowls ${solo}`); if (t <= 0) { clearInterval(iv); res(); } }, 100); });
    sfx.wrong();
    tip(`Only ${solo} bowls. Switching jobs wastes time and you are only one person. Bo is not impressed.`);
    // Round 2: assign workers
    body.innerHTML = `<h3 class="kround">Round 2 · Divide the labor</h3>
      <p class="kmsg">Tap a worker, then tap the station where they are an expert.</p>
      <div class="workers"><button class="worker" data-w="0">👨‍🎨 Potter</button><button class="worker" data-w="1">🧑‍🔬 Glazer</button><button class="worker" data-w="2">🧑‍🚒 Kiln master</button></div>
      <div class="kline"><button class="station" data-s="0"><b>Shape</b><small id="kw0">no worker</small></button><button class="station" data-s="1"><b>Glaze</b><small id="kw1">no worker</small></button><button class="station" data-s="2"><b>Fire</b><small id="kw2">no worker</small></button></div>
      <p id="kMsg" class="kmsg"></p>`;
    let pick = null, assigned = [false, false, false], mistakes = 0;
    document.querySelectorAll('.worker').forEach(w => w.onclick = () => { pick = +w.dataset.w; document.querySelectorAll('.worker').forEach(x => x.classList.toggle('sel', x === w)); sfx.click(); });
    await new Promise(res => document.querySelectorAll('.station').forEach(s => s.onclick = () => {
      if (pick === null) return;
      const k = +s.dataset.s;
      if (k !== pick) { mistakes++; sfx.wrong(); $('kMsg').textContent = 'That worker is not an expert at that job. Specialists work fastest at their own task.'; return; }
      assigned[k] = true; sfx.right(); $('kw' + k).textContent = ['Potter ✓', 'Glazer ✓', 'Kiln master ✓'][k];
      document.querySelector(`.worker[data-w="${k}"]`).classList.add('done'); pick = null;
      if (assigned.every(Boolean)) res();
    }));
    // Run the line
    body.innerHTML = `<h3 class="kround">Round 2 · The line is running (20 seconds)</h3>
      <p class="kmsg">Your job now: keep the potter supplied with clay. Tap <b>Add clay</b>!</p>
      <div class="kline run"><div class="station"><b>Shape</b><div class="mini"><i id="r0"></i></div><small id="q0"></small></div>
      <div class="station"><b>Glaze</b><div class="mini"><i id="r1"></i></div><small id="q1"></small></div>
      <div class="station"><b>Fire</b><div class="mini"><i id="r2"></i></div><small id="q2"></small></div></div>
      <div style="text-align:center"><button class="gbtn go" id="kClay">+ Add clay (<span id="kClayN">2</span>)</button></div>`;
    let clay = 2, q = [0, 0], prog = [0, 0, 0], working = [false, false, false], out = 0, t2 = 20;
    $('kClay').onclick = () => { clay += 2; sfx.click(); };
    const D = [0.7, 0.7, 1.2];
    await new Promise(res => {
      let last = performance.now();
      const loop = now => {
        const dt = (now - last) / 1000; last = now; t2 -= dt;
        if (!$('r0')) return;
        // station 0
        if (!working[0] && clay > 0) { clay--; working[0] = true; prog[0] = 0; }
        if (!working[1] && q[0] > 0) { q[0]--; working[1] = true; prog[1] = 0; }
        if (!working[2] && q[1] > 0) { q[1]--; working[2] = true; prog[2] = 0; }
        for (let k = 0; k < 3; k++) if (working[k]) { prog[k] += dt / D[k]; if (prog[k] >= 1) { working[k] = false; prog[k] = 0; if (k < 2) q[k]++; else { out++; sfx.coin(); } } }
        for (let k = 0; k < 3; k++) $('r' + k).style.width = (prog[k] * 100) + '%';
        $('q0').textContent = `waiting: ${q[0]}`; $('q1').textContent = `waiting: ${q[1]}`; $('q2').textContent = `bowls done: ${out}`;
        $('kClayN').textContent = clay;
        stats(`Round 2 · ${Math.max(0, Math.ceil(t2))}s · Bowls ${out}`);
        if (t2 <= 0) { res(); return; }
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    });
    const stars = out >= 12 && mistakes === 0 ? 3 : out >= 10 ? 2 : 1;
    return result('Order shipped!', stars, [`Round 1 (alone): <b>${solo}</b> bowls`, `Round 2 (division of labor): <b>${out}</b> bowls`],
      'Big workshops where each worker did one job let Song kilns produce porcelain by the ton, without any machines. Historians call this {{proto|proto-industrialization}}.');
  });
}

/* =========================================================
   6. EXAM CELL LOCKDOWN
   ========================================================= */
export function examLockdown() {
  return withRetry(async () => {
    let mistakes = 0;
    frame('Exam cell lockdown', 'You are an assistant examiner. Thousands of candidates are about to be locked into tiny cells for days. Keep the exam fair!', `<div id="xBody"></div>`);
    const body = $('xBody');
    // Round 1: search bags
    const BAGS = [
      { who: 'Candidate Lin', items: [['🖌️', 'Writing brush', 0], ['🍙', 'Rice balls', 0], ['🕯️', 'Candle', 0], ['📜', 'Tiny notes rolled inside a steamed bun', 1], ['🪨', 'Inkstone', 0], ['🧥', 'Blanket', 0]] },
      { who: 'Candidate Fang', items: [['🖌️', 'Writing brush', 0], ['🍵', 'Tea leaves', 0], ['👘', 'Robe with the classics written inside the sleeves', 1], ['🪨', 'Inkstone', 0], ['🥟', 'Dumplings', 0], ['🕯️', 'Candle', 0]] },
      { who: 'Candidate Zhou', items: [['🪙', 'Silver ingot labelled "for the examiner"', 1], ['🖌️', 'Writing brush', 0], ['🍙', 'Rice balls', 0], ['🧥', 'Blanket', 0], ['🕯️', 'Candle', 0], ['🪨', 'Inkstone', 0]] },
    ];
    for (const bag of BAGS) {
      await new Promise(res => {
        body.innerHTML = `<h3 class="kround">Round 1 · Search the bags</h3><p class="kmsg">Tap the item that is <b>NOT</b> allowed in <b>${bag.who}</b>'s bag.</p><div class="bag" id="xBag"></div>`;
        for (const [ic, name, bad] of shuffle(bag.items)) {
          const b = document.createElement('button'); b.className = 'bagitem'; b.innerHTML = `<span>${ic}</span>${name}`;
          b.onclick = () => {
            if (bad) { sfx.right(); b.classList.add('found'); setTimeout(res, 700); }
            else { mistakes++; sfx.wrong(); b.classList.add('ok'); tip(`${name}? Candidates needed that to survive three days in a cell. Allowed!`); }
          };
          $('xBag').appendChild(b);
        }
      });
    }
    // Round 2: bribe
    await new Promise(res => {
      body.innerHTML = `<h3 class="kround">Round 2 · An offer you should refuse</h3>
        <p class="kmsg">A rich family's servant whispers: "My young master's paper has a little mark in the corner. Give it a top grade and this silver is yours."</p>
        <div class="choices2"><button class="choice" data-c="0">Take the silver. Everyone does it.</button>
        <button class="choice" data-c="1">Report it. The exam must reward ability, not wealth.</button>
        <button class="choice" data-c="2">Ask if he can pay in huizi instead.</button></div>`;
      document.querySelectorAll('.choices2 .choice').forEach(b => b.onclick = () => {
        if (b.dataset.c === '1') { sfx.right(); b.classList.add('right'); setTimeout(res, 700); }
        else { mistakes++; sfx.wrong(); b.classList.add('wrong'); tip(b.dataset.c === '2' ? 'Nice try. A bribe in paper money is still a bribe.' : 'If officials could be bought, the exam would stop picking the most able men, and the emperor would lose control of his own government.'); }
      });
    });
    // Round 3: anonymous grading
    await new Promise(res => {
      body.innerHTML = `<h3 class="kround">Round 3 · Grade the papers</h3>
        <div class="fact">Song examiners never saw names. Names were covered and <b>clerks recopied every paper</b>, so no one could recognize a friend's handwriting.</div>
        <p class="kmsg">Question: <i>"How should a ruler govern his people?"</i> Which answer would a Confucian examiner give the top grade?</p>
        <div class="choices2"><button class="choice" data-c="a">Paper 17: "With strict laws and harsh punishments, so that people obey out of fear."</button>
        <button class="choice" data-c="b">Paper 52: "By setting a moral example. A virtuous ruler is like the wind and the people like grass. Families that honor their parents create an orderly state."</button>
        <button class="choice" data-c="c">Paper 88: "He should do nothing at all and let the Mongols sort it out."</button></div>`;
      document.querySelectorAll('.choices2 .choice').forEach(b => b.onclick = () => {
        if (b.dataset.c === 'b') { sfx.right(); b.classList.add('right'); setTimeout(res, 800); }
        else { mistakes++; sfx.wrong(); b.classList.add('wrong'); tip(b.dataset.c === 'a' ? 'That is Legalism, the harsh philosophy of the Qin. Confucians believed in ruling by virtue and example.' : 'Paper 88 has been sent to a very small cell. Permanently.'); }
      });
    });
    const stars = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
    return result('The exam is fair (mostly)', stars, [`Mistakes: ${mistakes}`],
      'Covering names, recopying papers, and searching candidates helped make the {{exam|exam}} a real {{meritocracy}}. But only men could sit it, and rich families could still pay for more years of study.');
  });
}

/* =========================================================
   7. INFLATION PANIC
   ========================================================= */
export function inflationPanic() {
  return withRetry(async () => {
    frame('Inflation panic', 'You are Treasurer of the Song for <b>5 years</b>. The war with the Jin in the north is expensive. Each year, choose how many {{huizi}} to print and whether to pay the Jin for peace. Keep the army paid AND keep dumpling prices sane.',
      `<div class="infl"><div class="gauges">
        <div class="gauge"><span>Year</span><b id="iYear">1</b></div>
        <div class="gauge"><span>Army morale</span><div class="mini big"><i id="iArmy"></i></div></div>
        <div class="gauge"><span>Dumpling price</span><b id="iPrice">4</b><small>coins</small></div></div>
        <canvas id="iChart" width="560" height="120"></canvas>
        <div class="ichoice"><h4>1. Print new huizi</h4><div class="seg" id="iPrint"><button data-v="0">None</button><button data-v="30" class="sel">Some</button><button data-v="70">Lots</button></div>
        <h4>2. Pay the Jin for peace?</h4><div class="seg" id="iPeace"><button data-v="0" class="sel">No, keep fighting</button><button data-v="1">Yes, pay tribute</button></div>
        <button class="big" id="iGo" style="margin-top:12px">End the year ▸</button></div>
        <p class="kmsg" id="iMsg"></p></div>`);
    tip('Taxes bring in 60 strings of cash a year. War costs 100. Paying tribute costs 25 but cuts war costs to 45. Printing money fills the gap... for a price.');
    let year = 1, army = 70, price = 4, print = 30, peace = 0;
    const hist = [4];
    const seg = (id, set) => document.querySelectorAll(`#${id} button`).forEach(b => b.onclick = () => { document.querySelectorAll(`#${id} button`).forEach(x => x.classList.toggle('sel', x === b)); set(+b.dataset.v); sfx.click(); });
    seg('iPrint', v => print = v); seg('iPeace', v => peace = v);
    const draw = () => {
      const c = $('iChart'), g = c.getContext('2d'); g.clearRect(0, 0, 560, 120);
      g.fillStyle = '#fff7e2'; g.fillRect(0, 0, 560, 120);
      g.strokeStyle = '#e0cfa6'; for (let y = 20; y < 120; y += 25) { g.beginPath(); g.moveTo(0, y); g.lineTo(560, y); g.stroke(); }
      g.strokeStyle = '#a8281c'; g.lineWidth = 3; g.beginPath();
      hist.forEach((p, i) => { const x = 20 + i * 100, y = 110 - Math.min(100, p * 4); i ? g.lineTo(x, y) : g.moveTo(x, y); });
      g.stroke();
      g.fillStyle = '#3a2510'; g.font = '12px Fredoka, sans-serif'; hist.forEach((p, i) => g.fillText(p.toFixed(1), 14 + i * 100, 106 - Math.min(100, p * 4)));
      $('iYear').textContent = Math.min(5, year); $('iPrice').textContent = price.toFixed(1);
      $('iArmy').style.width = army + '%'; $('iArmy').classList.toggle('low', army < 40);
      $('iPrice').classList.toggle('bad', price > 10);
    };
    draw();
    await new Promise(res => {
      $('iGo').onclick = () => {
        sfx.click();
        const warCost = peace ? 45 + 25 : 100;
        const money = 60 + print;
        const gap = money - warCost;
        army = Math.max(0, Math.min(100, army + (gap >= 0 ? 10 : gap / 2) - (peace ? 4 : 0)));
        price = price * (1 + print * 0.006) + (gap < 0 ? 0 : 0);
        if (print === 0 && price > 4) price = Math.max(4, price * 0.97);
        hist.push(price);
        const msgs = [];
        if (print >= 70) msgs.push('The printing presses run all night. Shopkeepers start raising prices...');
        if (gap < 0) msgs.push('Not enough money! Soldiers go unpaid and grumble.');
        if (peace) msgs.push('You paid the Jin. Peace is cheaper than war, but some officials call it shameful.');
        if (!msgs.length) msgs.push('A steady year.');
        $('iMsg').textContent = msgs.join(' ');
        year++;
        draw();
        if (year > 5) { $('iGo').disabled = true; setTimeout(res, 900); }
      };
    });
    const stars = price <= 8 && army >= 50 ? 3 : price <= 12 && army >= 30 ? 2 : 1;
    return result('Your five years are up', stars, [`Final dumpling price: <b>${price.toFixed(1)}</b> coins (started at 4)`, `Army morale: <b>${Math.round(army)}%</b>`],
      'Printing too much {{paper|paper money}} makes each note worth less, so prices rise. That is <b>inflation</b>. The Southern Song really did print huge amounts of huizi to pay for wars, and really did pay the Jin to keep the peace.');
  });
}

/* =========================================================
   8. CARGO SHIP PACKING
   ========================================================= */
export function cargoPacking() {
  return withRetry(async () => {
    frame('Pack the junk', 'Jaya\'s ship sails for Champa and the Indian Ocean. Fill the hold with the most valuable cargo without going over the <b>weight limit of 30</b>. Pick a cargo, then tap a square in the hold. Tap a placed crate to remove it.',
      `<div class="cargo"><div class="palette" id="cPal"></div>
        <div><div class="hold" id="cHold"></div>
        <div class="cbar"><span>Weight <b id="cW">0</b> / 30</span><span>Value <b id="cV">0</b></span><button class="gbtn" id="cRot">↻ Rotate</button><button class="gbtn go" id="cSail">Set sail ⛵</button></div></div></div>`);
    tip('Song ships used the <b>magnetic compass</b> to cross open sea. Also, shipping copper coins abroad was banned. Smugglers did it anyway.');
    const TYPES = {
      porcelain: { name: 'Porcelain', ic: '🏺', w: 2, h: 1, wt: 4, val: 8, n: 4, col: '#9fc7a8' },
      silk: { name: 'Silk', ic: '🧣', w: 1, h: 1, wt: 1, val: 5, n: 6, col: '#e8a0b8' },
      tea: { name: 'Tea', ic: '🍃', w: 1, h: 2, wt: 2, val: 4, n: 4, col: '#b7d48a' },
      iron: { name: 'Iron pots', ic: '🍳', w: 1, h: 1, wt: 3, val: 3, n: 4, col: '#9aa3ad' },
      copper: { name: 'Copper coins', ic: '🪙', w: 2, h: 2, wt: 8, val: 6, n: 1, col: '#d9a35a' },
    };
    const COLS = 6, ROWS = 4;
    let sel = 'porcelain', rot = false;
    const placed = []; // {type,x,y,w,h}
    const used = () => Object.fromEntries(Object.keys(TYPES).map(k => [k, placed.filter(p => p.type === k).length]));
    const totals = () => placed.reduce((a, p) => ({ wt: a.wt + TYPES[p.type].wt, val: a.val + TYPES[p.type].val }), { wt: 0, val: 0 });
    const occ = (x, y) => placed.find(p => x >= p.x && x < p.x + p.w && y >= p.y && y < p.y + p.h);
    function render() {
      const u = used();
      $('cPal').innerHTML = Object.entries(TYPES).map(([k, t]) => `<button class="cargo-pc${k === sel ? ' sel' : ''}" data-k="${k}" ${u[k] >= t.n ? 'disabled' : ''} style="--c:${t.col}"><span>${t.ic}</span><b>${t.name}</b><small>${t.w}×${t.h} · weight ${t.wt} · value ${t.val}</small><small>left: ${t.n - u[k]}</small></button>`).join('');
      document.querySelectorAll('.cargo-pc').forEach(b => b.onclick = () => { sel = b.dataset.k; sfx.click(); render(); });
      const hold = $('cHold'); hold.innerHTML = '';
      hold.style.gridTemplateColumns = `repeat(${COLS}, 1fr)`;
      for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
        const c = document.createElement('button'); c.className = 'cell';
        const p = occ(x, y);
        if (p) { c.style.background = TYPES[p.type].col; c.classList.add('filled'); if (p.x === x && p.y === y) c.textContent = TYPES[p.type].ic; }
        c.onclick = () => clickCell(x, y);
        hold.appendChild(c);
      }
      const t = totals(); $('cW').textContent = t.wt; $('cV').textContent = t.val; $('cW').parentElement.classList.toggle('bad', t.wt > 30);
      stats(`Value ${t.val}`);
    }
    function clickCell(x, y) {
      const p = occ(x, y);
      if (p) { placed.splice(placed.indexOf(p), 1); sfx.click(); render(); return; }
      const T = TYPES[sel]; const w = rot ? T.h : T.w, h = rot ? T.w : T.h;
      if (used()[sel] >= T.n) { tip(`No ${T.name.toLowerCase()} left on the dock.`); return; }
      if (x + w > COLS || y + h > ROWS) { sfx.wrong(); tip('That does not fit there. Try another square or rotate it.'); return; }
      for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) if (occ(x + i, y + j)) { sfx.wrong(); tip('Something is already there.'); return; }
      if (totals().wt + T.wt > 30) { sfx.wrong(); tip('Too heavy! The ship would sink. Valuable but light cargo is the trick.'); return; }
      placed.push({ type: sel, x, y, w, h }); sfx.right(); render();
    }
    $('cRot').onclick = () => { rot = !rot; sfx.click(); $('cRot').classList.toggle('sel', rot); };
    render();
    await new Promise(res => $('cSail').onclick = () => { if (!placed.length) { tip('An empty ship? Jaya will not be amused.'); return; } res(); });
    const { val, wt } = totals();
    const stars = val >= 75 ? 3 : val >= 60 ? 2 : 1;
    const hadCopper = placed.some(p => p.type === 'copper');
    return result('Bon voyage!', stars, [`Cargo value: <b>${val}</b> (3 stars at 75)`, `Weight: ${wt} / 30`, hadCopper ? 'You smuggled copper coins. Jaya winks.' : ''],
      'Light, valuable goods like silk and {{porcelain}} were China\'s top exports. Ships carried them to Southeast Asia, India and East Africa, sending Song goods across the Indian Ocean trade network you will explore in Unit 2.');
  });
}

/* =========================================================
   5. INVENTIONS HUNT (info card shown when one is found in 3D)
   ========================================================= */
export const INVENTIONS = [
  { id: 'compass', name: 'Magnetic compass', ic: '🧭', pos: [-22, 17], text: 'A magnetized needle that points south (yes, the Chinese thought of it as south-pointing). Song sailors used it to navigate out of sight of land.' },
  { id: 'gunpowder', name: 'Gunpowder fire arrow', ic: '🎆', pos: [22, -20], text: 'Chinese alchemists searching for a potion of eternal life invented gunpowder instead. The Song used it in fire arrows, bombs, and early "fire lances". Oops.' },
  { id: 'type', name: 'Movable type', ic: '🔤', pos: [-5, -27.5], text: 'Around 1040, an inventor named Bi Sheng made individual characters from baked clay that could be rearranged to print any page.' },
  { id: 'clock', name: 'Water-powered clock', ic: '⏰', pos: [24, 26], text: 'In 1090 Su Song built a giant astronomical clock tower driven by a water wheel. Astro considers him a distant cousin.' },
  { id: 'iron', name: 'Iron ingot', ic: '⛏️', pos: [-25, 4.5], text: 'Song iron production boomed, possibly over 100,000 tons a year, for tools, weapons, and even bridges. Fueled partly by coal.' },
];

export function inventionCard(inv, found, total) {
  return new Promise(res => {
    sfx.quest();
    H.openModal(`<div class="result"><div class="inv-ic">${inv.ic}</div><h2>${inv.name}</h2><p>${inv.text}</p><p class="rline">Inventions found: <b>${found} / ${total}</b></p>
      <div class="modal-actions"><button class="big" id="invOk">Nice!</button></div></div>`);
    $('modal-card').classList.remove('wide');
    $('invOk').onclick = () => { H.closeModal(); res(); };
  });
}
