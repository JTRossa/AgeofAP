import * as THREE from 'three';
import { isBlocked } from './world.js';
import { makeFigure, animateFigure, makeLabel, makeAstro, portraitOf, dress, normalizeLook } from './characters.js';
import { openWardrobe } from './creator.js';
import { track, setCity, startTracking } from './tracking.js';
import { sfx, babble, playMusic, stopMusic, duckMusic, isSfxOn, isMusicOn, setSfx, setMusic, unlock } from './audio.js';
import { initMinigames, inventionCard } from './minigames.js';
import { initPuzzles, openCasebook } from './puzzles.js';
import { initQuiz } from './quizshow.js';
import { initPuzzles2 } from './puzzles2.js';
import { initPuzzles3 } from './puzzles3.js';
import { initPuzzles4 } from './puzzles4.js';
import { initPuzzles5 } from './puzzles5.js';
import { initPuzzles6 } from './puzzles6.js';
import { initPuzzles7 } from './puzzles7.js';
import { initPuzzles8 } from './puzzles8.js';
import { initPuzzles9 } from './puzzles9.js';
import { initPuzzles10 } from './puzzles10.js';
import { initPuzzles11 } from './puzzles11.js';
import { initPuzzles12 } from './puzzles12.js';
import { initPuzzles13 } from './puzzles13.js';
import { initPuzzles14 } from './puzzles14.js';
import { initPuzzles15 } from './puzzles15.js';
import { initPuzzles16 } from './puzzles16.js';
import { initPuzzles17 } from './puzzles17.js';
import { initPuzzles18 } from './puzzles18.js';
import { initPuzzles19 } from './puzzles19.js';
import { initPuzzles20 } from './puzzles20.js';
import { initPuzzles21 } from './puzzles21.js';
import { initPuzzles22 } from './puzzles22.js';
import { initPuzzles23 } from './puzzles23.js';
import { initPuzzles24 } from './puzzles24.js';
import { initPuzzles25 } from './puzzles25.js';
import { initPuzzles26 } from './puzzles26.js';

// ---------- City selection ----------
import { ALL_CITIES } from './data/levels.js';
import { CONTEXT_Q, LINK_Q, CALLBACK } from './data/context.js';
export const CITIES = ALL_CITIES;
const urlCity = new URLSearchParams(location.search).get('city');
let CITY_ID = urlCity || localStorage.getItem('ageofap.city') || 'hangzhou';
if (!CITIES.find(c => c.id === CITY_ID)) CITY_ID = 'hangzhou';
localStorage.setItem('ageofap.city', CITY_ID);
const C = await import(`./cities/${CITY_ID}.js`);
// contextualization layer: AP context questions + a cross-city link question join the Grand Final
if (C.QUIZ_FINAL && !C.QUIZ_FINAL._ctx) { C.QUIZ_FINAL._ctx = true; C.QUIZ_FINAL.questions.push(...(CONTEXT_Q[CITY_ID] || []), ...(LINK_Q[CITY_ID] ? [LINK_Q[CITY_ID]] : [])); }
const { LEVEL, GLOSSARY, CAST, INTRO, CINEMATIC, OBJECTIVE_START, quests, INVENTIONS } = C;
const MYSTERY = C.MYSTERY || null;
const MUSIC = C.MUSIC;
const VOICES = { astro: 650, player: 300, ...C.VOICES };
const CUR = LEVEL.currency.name;

const $ = id => document.getElementById(id);
const SAVE_KEY = CITY_ID === 'hangzhou' ? 'ageofap.save.v1' : 'ageofap.save.' + CITY_ID;
const PROFILE_KEY = 'ageofap.profile';
const saveKeyOf = id => id === 'hangzhou' ? 'ageofap.save.v1' : 'ageofap.save.' + id;
const loadProfile = () => { try { return JSON.parse(localStorage.getItem(PROFILE_KEY)); } catch (e) { return null; } };
const saveProfile = () => { try { localStorage.setItem(PROFILE_KEY, JSON.stringify({ name: state.name, look: state.look })); } catch (e) {} };
const GFX_KEY = 'ageofap.lowgfx';

// ---------- State ----------
function freshState() {
  return { v: 1, name: 'Traveller', look: { shirt: 0x2e6fb5, hat: 'traveller', hatColor: 0x6b4423 }, huizi: 0, flags: {}, items: {}, artifacts: [], stars: {}, found: [], objective: OBJECTIVE_START, markers: {}, pos: { ...LEVEL.start }, started: false };
}
let state = freshState();
function loadSave() { try { const s = JSON.parse(localStorage.getItem(SAVE_KEY)); return s && s.v === 1 ? s : null; } catch (e) { return null; } }
function save() { try { const p = player ? { x: player.position.x, z: player.position.z } : state.pos; state.pos = p; localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (e) {} }
const encodeSave = () => {
  save();
  const all = { profile: loadProfile(), city: CITY_ID, saves: {} };
  for (const c of CITIES) { const v = localStorage.getItem(saveKeyOf(c.id)); if (v) all.saves[c.id] = JSON.parse(v); }
  return 'AOAP2-' + btoa(unescape(encodeURIComponent(JSON.stringify(all))));
};
function decodeSave(code) {
  const c = code.trim();
  if (c.startsWith('AOAP1-')) { const s = JSON.parse(decodeURIComponent(escape(atob(c.slice(6))))); if (!s || s.v !== 1) throw new Error('bad'); return { profile: { name: s.name, look: s.look }, city: 'hangzhou', saves: { hangzhou: s } }; }
  const all = JSON.parse(decodeURIComponent(escape(atob(c.replace(/^AOAP2-/, '')))));
  if (!all || !all.saves) throw new Error('bad');
  return all;
}
function applyAllSaves(all) {
  if (all.profile) localStorage.setItem(PROFILE_KEY, JSON.stringify(all.profile));
  for (const [id, sv] of Object.entries(all.saves)) localStorage.setItem(saveKeyOf(id), JSON.stringify(sv));
  localStorage.setItem('ageofap.city', all.city || 'hangzhou');
}

// ---------- Renderer / scene ----------
const lowGfx = localStorage.getItem(GFX_KEY) === '1';
$('lowgfx').checked = lowGfx;
$('lowgfx').addEventListener('change', e => { localStorage.setItem(GFX_KEY, e.target.checked ? '1' : '0'); location.reload(); });

const canvas = $('game');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: !lowGfx, powerPreference: 'high-performance' });
renderer.setPixelRatio(lowGfx ? 1 : Math.min(window.devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = !lowGfx;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, innerWidth / innerHeight, 0.1, 200);
const world = C.buildWorld(scene, lowGfx);
addEventListener('resize', () => { camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); });

// ---------- Characters ----------
let player = null, playerLabel = null;
const astro3d = makeAstro(); scene.add(astro3d);
const npcs = {};
const portraits = {};

function spawnPlayer() {
  if (player) scene.remove(player);
  player = makeFigure(dress(state.look, (C.WARDROBE || []).find(o => o.id === state.outfit) || null));
  player.position.set(state.pos.x, 0, state.pos.z);
  playerLabel = makeLabel(state.name, { bg: 'rgba(46,111,181,0.9)' });
  playerLabel.position.y = 2.05; player.add(playerLabel);
  scene.add(player);
  portraits.player = portraitOf(player, '#cfe3f2');
}

for (const [id, c] of Object.entries(CAST)) {
  const f = makeFigure(c.look);
  f.position.set(c.pos[0], 0, c.pos[1]);
  f.rotation.y = c.face || 0;
  const lab = makeLabel(c.name); lab.position.y = 2.0; f.add(lab); f.userData.label = lab;
  const mk = makeLabel(c.marker || '!', { marker: true, bg: '#ffd65c', color: '#a8281c', size: 64 });
  mk.position.y = 2.75; mk.visible = !!c.marker; f.add(mk);
  f.userData.npcId = id;
  f.userData.home = { x: c.pos[0], z: c.pos[1] };
  f.userData.target = null; f.userData.wait = Math.random() * 3;
  f.userData.marker = mk;
  scene.add(f);
  npcs[id] = f;
}
const npcActive = id => !CAST[id].showIf || !!state.flags[CAST[id].showIf];
function setMarker(id, m) {
  state.markers[id] = m;
  const mk = npcs[id].userData.marker;
  if (!m) { mk.visible = false; return; }
  mk.visible = true;
  const fresh = makeLabel(m, { marker: true, bg: m === '?' ? '#9fe1cb' : '#ffd65c', color: '#a8281c', size: 64 });
  mk.material = fresh.material;
}
function applyMarkers() { for (const id of Object.keys(npcs)) { const m = id in state.markers ? state.markers[id] : CAST[id].marker; setMarker(id, m); } }

// Portraits (rendered once)
for (const id of Object.keys(CAST)) portraits[id] = portraitOf(npcs[id]);
{ const w = new THREE.Group(); const a = makeAstro(); a.position.y = 1.15; a.scale.setScalar(1.25); w.add(a); portraits.astro = portraitOf(w, '#2e4a5e'); }
const NAMES = { astro: ['Astro', 'Grumpy time-machine part'] };

// ---------- Text helpers ----------
const LOWER = new Set(C.LOWER || []);
function rich(text) {
  return text.replace(/\{\{([\w-]+)(?:\|([^}]+))?\}\}/g, (_, k, disp) => {
    const g = GLOSSARY[k]; if (!g) return disp || k;
    let d = disp || g.term;
    if (!disp && LOWER.has(k)) d = d.charAt(0).toLowerCase() + d.slice(1);
    return `<span class="term" data-k="${k}">${d}</span>`;
  });
}
document.addEventListener('click', e => {
  const t = e.target.closest('.term');
  const pop = $('vocab');
  if (t) {
    e.stopPropagation(); e.preventDefault();
    const g = GLOSSARY[t.dataset.k];
    $('vocab-term').textContent = g.term; $('vocab-def').textContent = g.def; $('vocab-vi').textContent = g.vi;
    pop.classList.remove('hidden');
    const r = t.getBoundingClientRect();
    const pw = Math.min(300, innerWidth - 20);
    pop.style.left = Math.max(10, Math.min(innerWidth - pw - 10, r.left)) + 'px';
    const ph = pop.offsetHeight;
    pop.style.top = (r.top - ph - 10 > 10 ? r.top - ph - 10 : r.bottom + 10) + 'px';
    sfx.click();
    learned.add(t.dataset.k);
    return;
  }
  if (!pop.classList.contains('hidden')) { pop.classList.add('hidden'); if (pop.contains(e.target)) { e.stopPropagation(); e.preventDefault(); } }
}, true);
const learned = new Set();

let toastTimer = 0;
function toast(html, ms = 2200) {
  const t = $('toast'); t.innerHTML = html; t.classList.remove('hidden');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.add('hidden'), ms);
}
let bubbleTimer = 0;
function astroBubble(text, ms = 6000) {
  $('astro-text').innerHTML = rich(text); $('astro-bubble').classList.remove('hidden');
  clearTimeout(bubbleTimer); bubbleTimer = setTimeout(() => $('astro-bubble').classList.add('hidden'), ms);
}
function updateHUD() {
  $('hud-coins').textContent = state.huizi.toLocaleString('en-US');
  $('btn-case').classList.toggle('hidden', !(state.flags.mysteryStarted && !state.flags.mysteryDone));
  $('obj-text').innerHTML = rich(state.objective || '');
}
function bumpCoin() { const c = document.querySelector('.coin'); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); }

// ---------- Dialogue system ----------
let mode = 'title'; // title | play | talk | modal
let talkingTo = null;
let advanceResolve = null;

function showDialogue(who) {
  const d = $('dialogue'); d.classList.remove('hidden'); $('astro-bubble').classList.add('hidden');
  const [name, title] = who === 'player' ? [state.name, 'Time traveller'] : who === 'astro' ? NAMES.astro : [CAST[who].name, CAST[who].title];
  $('dlg-portrait').src = portraits[who] || '';
  $('dlg-name').textContent = name; $('dlg-title').textContent = title;
}
function waitAdvance() {
  $('dlg-next').classList.remove('hidden');
  return new Promise(r => { advanceResolve = r; });
}
function advance() { $('vocab').classList.add('hidden'); if (typing) { typing.finish(); return; } if (advanceResolve) { const r = advanceResolve; advanceResolve = null; sfx.click(); r(); } }
$('dialogue').addEventListener('click', e => { if (e.target.closest('.choice') || e.target.closest('.term')) return; advance(); });

let typing = null;
function typeInto(el, html, voice) {
  el.innerHTML = html;
  const nodes = []; const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); while (w.nextNode()) nodes.push(w.currentNode);
  const texts = nodes.map(n => n.textContent); nodes.forEach(n => n.textContent = '');
  let ni = 0, ci = 0;
  return new Promise(res => {
    const iv = setInterval(() => {
      for (let k = 0; k < 2; k++) {
        if (ni >= nodes.length) { typing.finish(); return; }
        const t = texts[ni]; ci++;
        nodes[ni].textContent = t.slice(0, ci);
        const ch = t[ci - 1];
        if (ci % 3 === 0 && /[A-Za-z0-9À-ỹ]/.test(ch)) babble(voice);
        if (ci >= t.length) { ni++; ci = 0; }
      }
    }, 26);
    typing = { finish() { clearInterval(iv); nodes.forEach((n, i) => n.textContent = texts[i]); typing = null; res(); } };
  });
}
async function say(who, text) {
  showDialogue(who);
  $('dlg-choices').innerHTML = '';
  $('dlg-next').classList.add('hidden');
  const el = $('dlg-text');
  await typeInto(el, rich(text), VOICES[who] || 240);
  await waitAdvance();
}
const astroSay = text => say('astro', text);

function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

async function ask(who, prompt, options, full = 10) {
  showDialogue(who); for (let k = 0; k < 4; k++) setTimeout(() => babble(VOICES[who] || 240), k * 60);
  $('dlg-next').classList.add('hidden');
  const el = $('dlg-text'); el.innerHTML = rich(prompt);
  const box = $('dlg-choices'); box.innerHTML = '';
  let misses = 0;
  await new Promise(resolve => {
    for (const opt of shuffle(options)) {
      const b = document.createElement('button');
      b.className = 'choice'; b.innerHTML = rich(opt.t);
      b.onclick = async () => {
        if (opt.ok) {
          b.classList.add('right'); sfx.right();
          [...box.children].forEach(c => { if (c !== b && c.classList.contains('choice')) c.disabled = true; });
          resolve();
        } else {
          misses++; b.classList.add('wrong'); sfx.wrong();
          let fb = box.querySelector('.fb');
          if (!fb) { fb = document.createElement('div'); fb.className = 'modal-astro fb'; box.prepend(fb); }
          fb.innerHTML = `<div class="astro-icon" style="flex:0 0 34px;height:34px"></div><div><b>Astro:</b> ${rich(opt.why || 'Not quite.')} <i>Try again.</i></div>`;
          fb.animate([{ transform: 'scale(.96)' }, { transform: 'none' }], { duration: 200 });
        }
      };
      box.appendChild(b);
    }
  });
  const earned = misses === 0 ? full : misses === 1 ? Math.ceil(full / 2) : Math.max(1, Math.ceil(full / 4));
  await giveReward(earned, misses === 0 ? 'First try!' : 'Correct on a retry');
  $('dlg-next').classList.remove('hidden');
  await waitAdvance();
}

async function giveReward(n, why = '') {
  n = Math.round(n * ((LEVEL.currency && LEVEL.currency.rewardScale) || 1)); // hyperinflation cities pay in bigger numbers
  state.huizi += n; updateHUD(); bumpCoin(); sfx.coin();
  toast(`+${n} ${CUR}${why ? ` <small style="font-weight:500">· ${why}</small>` : ''}`);
  save();
}

function openModal(html) { $('modal-card').innerHTML = html; $('modal-card').classList.remove('wide'); $('modal').classList.remove('hidden'); }
function closeModal() { $('modal').classList.add('hidden'); }

async function match(cfg) {
  $('dialogue').classList.add('hidden');
  const right = shuffle(cfg.right.map((t, i) => ({ t, i })));
  openModal(`<h2>${cfg.title}</h2><p>${rich(cfg.intro)}</p>
    <div class="match"><div class="col" id="mL"><h4>Superior</h4></div><div class="col" id="mR"><h4>Owes respect</h4></div></div>
    <p id="mStatus" style="margin-bottom:0;font-size:14px;opacity:.8">Tap a superior, then tap their partner.</p>
    <div class="modal-actions"><button class="big hidden" id="mDone">Continue</button></div>`);
  let sel = null, done = 0, misses = 0;
  await new Promise(resolve => {
    cfg.left.forEach((t, i) => {
      const b = document.createElement('button'); b.className = 'tile'; b.textContent = t;
      b.onclick = () => { document.querySelectorAll('#mL .tile').forEach(x => x.classList.remove('sel')); sel = { i, b }; b.classList.add('sel'); sfx.click(); };
      $('mL').appendChild(b);
    });
    right.forEach(({ t, i }) => {
      const b = document.createElement('button'); b.className = 'tile'; b.textContent = t;
      b.onclick = () => {
        if (!sel) { $('mStatus').textContent = 'Pick a superior on the left first.'; return; }
        if (sel.i === i) {
          sel.b.classList.remove('sel'); sel.b.classList.add('done'); b.classList.add('done'); sfx.right(); sel = null; done++;
          if (done === cfg.left.length) { $('mStatus').innerHTML = misses ? `Done, with ${misses} slip${misses > 1 ? 's' : ''}.` : 'Perfect! Confucius would be proud.'; $('mDone').classList.remove('hidden'); $('mDone').onclick = resolve; }
        } else {
          misses++; sfx.wrong(); b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400);
          $('mStatus').textContent = 'Not that pair. Think about who gives orders and who obeys.';
        }
      };
      $('mR').appendChild(b);
    });
  });
  closeModal();
  await giveReward(Math.max(3, cfg.reward - misses * 3), misses ? 'Relationships matched' : 'Perfect match!');
}

const api = {
  say, astro: astroSay, ask, match,
  reward: giveReward,
  flag(k, v) { if (v === undefined) return !!state.flags[k]; state.flags[k] = v; save(); },
  item(k, v) { if (v === undefined) return !!state.items[k]; state.items[k] = v; save(); },
  artifact(name, desc) { if (!state.artifacts.find(a => a.name === name)) { state.artifacts.push({ name, desc }); sfx.quest(); toast(`New artifact for your base<br><span style="font-weight:500">${name}</span>`, 2800); save(); } },
  objective(t) { state.objective = t; updateHUD(); save(); },
  marker: setMarker,
  portal() { if (!state.flags.portal) track('city_done', { stars: Object.values(state.stars || {}).reduce((a, b) => a + b, 0) }); state.flags.portal = true; world.portal.visible = true; sfx.portal(); save(); },
  async play(name) {
    $('dialogue').classList.add('hidden');
    state.progress = state.progress || {};
    const r = await GAMES[name](state.progress[name]);
    if (r.exited) {
      if (r.progress) state.progress[name] = r.progress;
      save(); toast(r.progress && r.progress.results.length ? `Progress saved: ${r.progress.results.length} stage${r.progress.results.length > 1 ? 's' : ''} done. Come back anytime.` : 'Come back anytime.');
      return r;
    }
    delete state.progress[name];
    if (r.correct === undefined) track('puzzle_done', { game: GAME_NAMES[name] || name, stars: r.stars });
    state.stars = state.stars || {};
    state.stars[name] = Math.max(state.stars[name] || 0, r.stars);
    await giveReward([0, 15, 25, 35][r.stars], `${'★'.repeat(r.stars)} ${GAME_NAMES[name]}`);
    return r;
  },
  note(id, text) { state.notes = state.notes || {}; if (!state.notes[id]) { state.notes[id] = text; toast('Added to your Casebook'); } save(); },
  inventionsFound: () => (state.found || []).length,
  toast: (h, ms) => toast(h, ms),
  progressOf: name => !!(state.progress && state.progress[name] && state.progress[name].results && state.progress[name].results.length),
  startHunt() { spawnHunt(); astroBubble('Radar on! Watch the bars at the top of the screen.'); },
  startMystery() { spawnClues(); updateHUD(); },
  casebook: () => runCasebook(),
};
const GAMES = C.GAMES;
const GAME_NAMES = C.GAME_NAMES;
initMinigames({ openModal, closeModal, rich });
initPuzzles({ openModal, closeModal, rich });
initQuiz({ openModal, closeModal, rich });
initPuzzles2({ openModal, closeModal, rich });
initPuzzles3({ openModal, closeModal, rich });
initPuzzles4({ openModal, closeModal, rich });
initPuzzles5({ openModal, closeModal, rich });
initPuzzles6({ openModal, closeModal, rich });
initPuzzles7({ openModal, closeModal, rich });
initPuzzles8({ openModal, closeModal, rich });
initPuzzles9({ openModal, closeModal, rich });
initPuzzles10({ openModal, closeModal, rich });
initPuzzles11({ openModal, closeModal, rich });
initPuzzles12({ openModal, closeModal, rich });
initPuzzles13({ openModal, closeModal, rich });
initPuzzles14({ openModal, closeModal, rich });
initPuzzles15({ openModal, closeModal, rich });
initPuzzles16({ openModal, closeModal, rich });
initPuzzles17({ openModal, closeModal, rich });
initPuzzles18({ openModal, closeModal, rich });
initPuzzles19({ openModal, closeModal, rich });
initPuzzles20({ openModal, closeModal, rich });
initPuzzles21({ openModal, closeModal, rich });
initPuzzles22({ openModal, closeModal, rich });
initPuzzles23({ openModal, closeModal, rich });
initPuzzles24({ openModal, closeModal, rich });
initPuzzles25({ openModal, closeModal, rich });
initPuzzles26({ openModal, closeModal, rich });

// ---------- Exam Hall mystery: clues in the world + casebook ----------
let collecting = false;
const clueObjs = {};
function spawnClues() {
  state.clues = state.clues || [];
  for (const c of MYSTERY.clues) {
    if (state.clues.includes(c.id) || clueObjs[c.id]) continue;
    const g = new THREE.Group();
    const icon = makeLabel(c.ic, { marker: true, bg: '#ffe9a8', color: '#3a2510', size: 58 }); icon.position.y = 0.9; g.add(icon);
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.45, 0.6, 32), new THREE.MeshBasicMaterial({ color: 0xff8a3c, transparent: true, opacity: 0.85, side: THREE.DoubleSide }));
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.1; g.add(ring);
    g.position.set(c.pos[0], 0, c.pos[1]);
    g.userData = { clue: c, icon, ring };
    scene.add(g); clueObjs[c.id] = g;
  }
}
async function updateClues(dt, t) {
  for (const id of Object.keys(clueObjs)) {
    const g = clueObjs[id];
    g.userData.icon.position.y = 0.9 + Math.sin(t * 3) * 0.1;
    g.userData.ring.scale.setScalar(1 + Math.sin(t * 4) * 0.12);
    if (!player || mode !== 'play' || collecting) continue;
    if (Math.hypot(g.position.x - player.position.x, g.position.z - player.position.z) < 1.5) {
      collecting = true; mode = 'modal';
      scene.remove(g); delete clueObjs[id];
      state.clues.push(id); save(); sfx.collect();
      const c = g.userData.clue;
      await new Promise(res => {
        openModal(`<div class="result"><div class="inv-ic">${c.ic}</div><h2>Clue: ${c.name}</h2><p>${rich(c.text)}</p><p class="rline">Clues found: <b>${state.clues.length} / ${MYSTERY.clues.length}</b> · Added to your Casebook</p>
          <div class="modal-actions"><button class="big" id="clOk">Got it</button></div></div>`);
        $('modal-card').classList.remove('wide');
        $('clOk').onclick = () => { closeModal(); res(); };
      });
      mode = 'play'; collecting = false;
    }
  }
}
async function runCasebook() {
  const prev = mode; mode = 'modal';
  $('dialogue').classList.add('hidden');
  const accused = await openCasebook({ state, suspects: MYSTERY.suspects, clues: MYSTERY.clues });
  save();
  if (accused) {
    mode = 'talk'; talkingTo = talkingTo || 'official';
    const dlg = { say, astro: astroSay };
    if (accused === MYSTERY.culprit) {
      await C.mysterySolved(dlg);
      const wrong = state.flags.wrongAcc || 0, allClues = (state.clues || []).length === MYSTERY.clues.length && Object.keys(state.notes || {}).length === MYSTERY.suspects.length;
      const stars = wrong === 0 && allClues ? 3 : wrong <= 1 ? 2 : 1;
      state.stars = state.stars || {}; state.stars.mystery = Math.max(state.stars.mystery || 0, stars);
      showStars(stars, GAME_NAMES.mystery + ' solved!');
      await giveReward([0, 15, 25, 35][stars], `${'★'.repeat(stars)} ${GAME_NAMES.mystery}`);
      const D = C.MYSTERY_DONE;
      api.artifact(...D.artifact);
      state.flags.mysteryDone = true; setMarker(D.clearMarker, null); setMarker(D.nextMarker, '!');
      api.objective(D.objective);
      updateHUD();
    } else {
      state.flags.wrongAcc = (state.flags.wrongAcc || 0) + 1; sfx.wrong();
      await C.mysteryWrong(dlg, MYSTERY.suspects.find(x => x.id === accused).name);
    }
    $('dialogue').classList.add('hidden');
    mode = 'play'; talkingTo = null; save();
  } else mode = prev === 'talk' ? 'play' : prev;
}
function showStars(n, title) { toast(`<span style="font-size:26px;color:#a8281c">${'★'.repeat(n)}${'☆'.repeat(3 - n)}</span><br>${title}`, 3000); sfx.quest(); }
$('btn-case').onclick = () => { if (mode === 'play') runCasebook(); };

// ---------- Inventions hunt (in the 3D world) ----------
const huntObjs = {};
function spawnHunt() {
  state.found = state.found || [];
  for (const inv of INVENTIONS) {
    if (state.found.includes(inv.id) || huntObjs[inv.id]) continue;
    const g = new THREE.Group();
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.55, 0.5, 8), new THREE.MeshStandardMaterial({ color: 0xc8973a, metalness: 0.6, roughness: 0.3 }));
    ped.position.y = 0.25; ped.castShadow = true; g.add(ped);
    const icon = makeLabel(inv.ic, { marker: true, bg: '#fff4d6', color: '#3a2510', size: 58 }); icon.position.y = 1.2; g.add(icon);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.04, 8, 32), new THREE.MeshBasicMaterial({ color: 0xffd65c }));
    ring.rotation.x = Math.PI / 2; ring.position.y = 0.55; g.add(ring);
    g.add(new THREE.PointLight(0xffd65c, 1.2, 4));
    g.position.set(inv.pos[0], 0, inv.pos[1]);
    g.userData = { inv, icon, ring };
    scene.add(g); huntObjs[inv.id] = g;
  }
  $('radar').classList.remove('hidden');
}
async function updateHunt(dt, t) {
  const ids = Object.keys(huntObjs);
  if (!ids.length) return;
  let best = Infinity;
  for (const id of ids) {
    const g = huntObjs[id];
    g.userData.icon.position.y = 1.2 + Math.sin(t * 2 + g.position.x) * 0.15;
    g.userData.ring.rotation.z += dt * 2;
    if (!player) continue;
    const d = Math.hypot(g.position.x - player.position.x, g.position.z - player.position.z);
    best = Math.min(best, d);
    if (d < 1.6 && mode === 'play' && !collecting) {
      collecting = true; mode = 'modal';
      scene.remove(g); delete huntObjs[id];
      state.found.push(id); save(); sfx.collect();
      await inventionCard(g.userData.inv, state.found.length, INVENTIONS.length);
      if (state.found.length === INVENTIONS.length) {
        const HD = C.HUNT_DONE;
        state.flags.huntDone = true; setMarker(HD.kid, null); track('hunt_done');
        $('radar').classList.add('hidden');
        await giveReward(20, 'All 5 inventions found!');
        api.artifact(...HD.artifact);
        astroBubble(HD.bubble);
      }
      mode = 'play'; collecting = false;
    }
  }
  const bars = best < 4 ? 5 : best < 8 ? 4 : best < 14 ? 3 : best < 22 ? 2 : 1;
  $('radar-bars').innerHTML = [1, 2, 3, 4, 5].map(i => `<i class="${i <= bars ? 'on' : ''}"></i>`).join('');
  $('radar-left').textContent = `${INVENTIONS.length - ids.length}/${INVENTIONS.length}`;
}
const QUESTS = quests(api);

async function talkTo(id) {
  if (mode !== 'play') return;
  mode = 'talk'; talkingTo = id; duckMusic(true);
  $('talk-btn').classList.add('hidden');
  const n = npcs[id];
  n.rotation.y = Math.atan2(player.position.x - n.position.x, player.position.z - n.position.z);
  player.rotation.y = Math.atan2(n.position.x - player.position.x, n.position.z - player.position.z);
  n.userData.target = null;
  try { await QUESTS[id](); } catch (e) { console.error(e); }
  $('dialogue').classList.add('hidden');
  mode = 'play'; talkingTo = null; duckMusic(false); save();
}

// ---------- Input ----------
const keys = new Set();
addEventListener('keydown', e => {
  const k = e.key.toLowerCase();
  if (mode === 'talk' && (k === ' ' || k === 'enter' || k === 'e')) { e.preventDefault(); advance(); return; }
  if (mode === 'play' && k === 'e' && nearNPC) { talkTo(nearNPC); return; }
  if (mode === 'play' && k === 'j') { openJournal(); return; }
  keys.add(k);
  if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) e.preventDefault();
});
addEventListener('keyup', e => keys.delete(e.key.toLowerCase()));
addEventListener('blur', () => keys.clear());

let moveTarget = null;
const raycaster = new THREE.Raycaster();
const ndc = new THREE.Vector2();
let downAt = null;
canvas.addEventListener('pointerdown', e => { downAt = { x: e.clientX, y: e.clientY, t: performance.now() }; });
canvas.addEventListener('pointerup', e => {
  if (mode !== 'play' || !downAt) return;
  if (Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y) > 12) return;
  ndc.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
  raycaster.setFromCamera(ndc, camera);
  const npcHits = raycaster.intersectObjects(Object.entries(npcs).filter(([id]) => npcActive(id)).map(([, n]) => n), true);
  if (npcHits.length) {
    let o = npcHits[0].object; while (o && !o.userData.npcId) o = o.parent;
    if (o) { moveTarget = { x: o.position.x, z: o.position.z, npc: o.userData.npcId }; return; }
  }
  const hits = raycaster.intersectObjects(scene.children, true);
  const h = hits.find(x => x.object.name === 'ground' || x.object.parent?.userData?.bridge);
  if (h) { moveTarget = { x: h.point.x, z: h.point.z }; marker3d.position.set(h.point.x, 0.12, h.point.z); marker3d.visible = true; markerT = 0; }
});
let zoom = 1;
canvas.addEventListener('wheel', e => { zoom = Math.min(1.6, Math.max(0.55, zoom + Math.sign(e.deltaY) * 0.08)); }, { passive: true });
$('talk-btn').onclick = () => nearNPC && talkTo(nearNPC);

// tap marker ring
const marker3d = new THREE.Mesh(new THREE.RingGeometry(0.3, 0.45, 24), new THREE.MeshBasicMaterial({ color: 0xffd65c, transparent: true }));
marker3d.rotation.x = -Math.PI / 2; marker3d.visible = false; scene.add(marker3d);
let markerT = 0;

// ---------- Movement ----------
const groundY = (x, z) => world.groundY ? world.groundY(x, z) : 0;
const isOnBridge = (x, z) => world.onBridge ? world.onBridge(x, z) : false;
function tryMove(obj, dx, dz, r = 0.32) {
  const p = obj.position;
  let moved = false;
  if (!isBlocked(world.obstacles, p.x + dx, p.z, r) || isOnBridge(p.x + dx, p.z)) { p.x += dx; moved = true; }
  if (!isBlocked(world.obstacles, p.x, p.z + dz, r) || isOnBridge(p.x, p.z + dz)) { p.z += dz; moved = true; }
  return moved;
}

let nearNPC = null, stepT = 0;
const camPos = new THREE.Vector3(), camLook = new THREE.Vector3();
let titleT = 0;

function updatePlayer(dt) {
  let dx = 0, dz = 0;
  if (keys.has('w') || keys.has('arrowup')) dz -= 1;
  if (keys.has('s') || keys.has('arrowdown')) dz += 1;
  if (keys.has('a') || keys.has('arrowleft')) dx -= 1;
  if (keys.has('d') || keys.has('arrowright')) dx += 1;
  if (dx || dz) moveTarget = null;
  else if (moveTarget) {
    const vx = moveTarget.x - player.position.x, vz = moveTarget.z - player.position.z;
    const d = Math.hypot(vx, vz);
    const stop = moveTarget.npc ? 1.6 : 0.15;
    if (d < stop) { const n = moveTarget.npc; moveTarget = null; marker3d.visible = false; if (n) talkTo(n); }
    else { dx = vx / d; dz = vz / d; }
  }
  const len = Math.hypot(dx, dz);
  let moving = false;
  if (len > 0) {
    dx /= len; dz /= len;
    const sp = 5.2 * dt;
    moving = tryMove(player, dx * sp, dz * sp);
    if (!moving && moveTarget) { moveTarget = null; marker3d.visible = false; }
    const target = Math.atan2(dx, dz);
    let diff = target - player.rotation.y; diff = Math.atan2(Math.sin(diff), Math.cos(diff));
    player.rotation.y += diff * Math.min(1, dt * 14);
    stepT += dt; if (moving && stepT > 0.32) { stepT = 0; sfx.step(); }
  }
  player.position.y += (groundY(player.position.x, player.position.z) - player.position.y) * Math.min(1, dt * 12);
  animateFigure(player, dt, moving);

  // nearest NPC
  let best = null, bd = 2.4;
  for (const [id, n] of Object.entries(npcs)) {
    if (!npcActive(id)) continue;
    const d = Math.hypot(n.position.x - player.position.x, n.position.z - player.position.z);
    if (d < bd) { bd = d; best = id; }
  }
  nearNPC = best;
  const tb = $('talk-btn');
  if (best && mode === 'play') { tb.textContent = `Talk to ${CAST[best].name}  (E)`; tb.classList.remove('hidden'); } else tb.classList.add('hidden');

  // portal
  if (world.portal.visible && Math.hypot(player.position.x - world.portalPos[0], player.position.z - world.portalPos[1]) < 1.6 && mode === 'play') levelComplete();
}

function updateNPCs(dt) {
  for (const [id, n] of Object.entries(npcs)) {
    n.visible = mode === 'title' ? !CAST[id].showIf : npcActive(id);
    const u = n.userData; const c = CAST[id];
    let moving = false;
    if (c.wander && talkingTo !== id && mode !== 'title') {
      if (!u.target) {
        u.wait -= dt;
        if (u.wait <= 0) { const a = Math.random() * Math.PI * 2, r = Math.random() * c.wander; u.target = { x: u.home.x + Math.cos(a) * r, z: u.home.z + Math.sin(a) * r }; }
      } else {
        const vx = u.target.x - n.position.x, vz = u.target.z - n.position.z, d = Math.hypot(vx, vz);
        if (d < 0.1) { u.target = null; u.wait = 2 + Math.random() * 4; }
        else {
          const sp = 1.5 * dt;
          if (!tryMove(n, vx / d * sp, vz / d * sp, 0.3)) { u.target = null; u.wait = 1; }
          else { moving = true; n.rotation.y = Math.atan2(vx, vz); }
        }
      }
    }
    n.position.y = groundY(n.position.x, n.position.z);
    animateFigure(n, dt, moving, 0.6);
    if (u.marker.visible) u.marker.position.y = 2.75 + Math.sin(performance.now() / 300) * 0.08;
  }
}

// Hide scenery that blocks the view of a conversation, restore it afterwards
const hiddenOccluders = new Set();
const occRay = new THREE.Raycaster();
let occTick = 0;
function updateOccluders(talking) {
  if (!talking) {
    // while walking: hide whatever stands between the camera and the player (walls, gates, trees)
    if (mode !== 'play' || (occTick++ % 5)) return;
    const now = new Set();
    const to = new THREE.Vector3(player.position.x, player.position.y + 1.0, player.position.z);
    const back = camera.position.clone().sub(to).normalize();
    const from = camera.position.clone().addScaledVector(back, 3);
    const dir = to.clone().sub(from); const dist = dir.length(); dir.normalize();
    occRay.set(from, dir); occRay.far = dist - 0.6; occRay.camera = camera;
    for (const hit of occRay.intersectObjects(scene.children, true)) {
      let o = hit.object; while (o.parent && o.parent !== scene) o = o.parent;
      if (o === player || o === astro3d || o.name === 'ground' || hit.object.name === 'ground' || o.isLight || o.isSprite || hit.object.isSprite || o.userData.npcId) continue;
      if (hit.object.geometry && hit.object.geometry.type === 'PlaneGeometry') continue;
      now.add(o);
    }
    hiddenOccluders.forEach(o => { if (!now.has(o)) { o.visible = true; hiddenOccluders.delete(o); } });
    now.forEach(o => { if (o.visible) { o.visible = false; hiddenOccluders.add(o); } });
    return;
  }
  if (occTick !== -1) { hiddenOccluders.forEach(o => o.visible = true); hiddenOccluders.clear(); occTick = -1; }
  const n = npcs[talkingTo];
  const keep = new Set([player, n, astro3d]);
  for (const target of [player.position, n.position]) {
    for (const h of [0.6, 1.3]) {
      const to = new THREE.Vector3(target.x, target.y + h, target.z);
      const dir = to.clone().sub(camera.position); const dist = dir.length(); dir.normalize();
      occRay.set(camera.position, dir); occRay.far = dist - 0.3; occRay.camera = camera;
      for (const hit of occRay.intersectObjects(scene.children, true)) {
        let o = hit.object; while (o.parent && o.parent !== scene) o = o.parent;
        if (keep.has(o) || o.name === 'ground' || hit.object.name === 'ground' || o.isLight) continue;
        if (o.visible) { o.visible = false; hiddenOccluders.add(o); }
      }
    }
  }
}
function updateCamera(dt, t) {
  if (mode === 'cinema' && cine && cine.shot.type !== 'game') { camera.position.set(0, 30, 50); camera.lookAt(0, 0, 0); return; }
  if (mode === 'cinema' && cine) {
    cine.t += dt;
    const sh = cine.shot, k = ease(Math.min(1, cine.t / Math.max(cine.dur, 5)));
    const L = (a, b) => a + (b - a) * k;
    camera.position.set(L(sh.from[0], sh.to[0]), L(sh.from[1], sh.to[1]), L(sh.from[2], sh.to[2]));
    camera.lookAt(L(sh.look[0], sh.lookTo[0]), L(sh.look[1], sh.lookTo[1]), L(sh.look[2], sh.lookTo[2]));
    if (playerLabel) playerLabel.visible = false;
    for (const n of Object.values(npcs)) { n.userData.label.visible = false; n.userData.marker.visible = false; }
    return;
  }
  if (mode === 'title') {
    titleT += dt * 0.06;
    camPos.set(Math.sin(titleT) * 30, 16, Math.cos(titleT) * 30);
    camera.position.lerp(camPos, 0.05); camera.lookAt(0, 2, -4);
    return;
  }
  const p = player.position;
  const talking = mode === 'talk' && talkingTo;
  const z = talking ? 0.6 : zoom;
  camPos.set(p.x, p.y + 9 * z, p.z + 11 * z);
  camLook.set(p.x, p.y + 1, p.z - 1);
  if (talking) {
    const n = npcs[talkingTo].position;
    camLook.set((p.x + n.x) / 2, 0.1, (p.z + n.z) / 2);
    let dx = n.x - p.x, dz = n.z - p.z; const L = Math.hypot(dx, dz) || 1; dx /= L; dz /= L;
    let px = -dz, pz = dx; if (pz < 0) { px = -px; pz = -pz; } // perpendicular, on the viewer's (south) side
    camPos.set(camLook.x + px * 4.6 + 0.4, 6.2, camLook.z + pz * 4.6 + 1.6);
  }
  updateOccluders(talking);
  const showLabels = !talking;
  if (playerLabel) playerLabel.visible = showLabels;
  for (const n of Object.values(npcs)) { n.userData.label.visible = showLabels; if (talking) n.userData.marker.visible = false; else if (state.markers && (n.userData.npcId in state.markers ? state.markers[n.userData.npcId] : CAST[n.userData.npcId].marker)) n.userData.marker.visible = true; }
  camera.position.lerp(camPos, 1 - Math.pow(0.002, dt));
  const cur = new THREE.Vector3(); camera.getWorldDirection(cur);
  camera.lookAt(camLook);
}

function updateAstro(dt, t) {
  const a = astro3d;
  const base = player && mode !== 'title' ? player.position : new THREE.Vector3(0, 0, 18);
  const tk = mode === 'talk';
  const tx = base.x + (tk ? -0.9 : 0.9), ty = base.y + (tk ? 2.9 : 2.1) + Math.sin(t * 2) * 0.12, tz = base.z + (tk ? -0.6 : 0.2);
  a.position.x += (tx - a.position.x) * Math.min(1, dt * 4);
  a.position.y += (ty - a.position.y) * Math.min(1, dt * 4);
  a.position.z += (tz - a.position.z) * Math.min(1, dt * 4);
  a.userData.outer.rotation.y += dt * 1.6;
  a.userData.inner.rotation.x += dt * 2.2;
  a.lookAt(camera.position.x, a.position.y, camera.position.z);
}

// ---------- Screens ----------
function openJournal() {
  if (mode !== 'play') return;
  mode = 'modal';
  const st = state.stars || {}, f = state.flags;
  const stars = g => st[g] ? `<span class="jstars">${'★'.repeat(st[g])}${'☆'.repeat(3 - st[g])}</span>` : '';
  const row = (done, started, name, hint, g) => `<div class="art"><div class="ic">${done ? '✓' : started ? '…' : '•'}</div><div style="flex:1"><b>${name}</b><br><span style="opacity:.8">${done ? 'Complete' : hint}</span></div>${stars(g)}</div>`;
  const arts = state.artifacts.length ? state.artifacts.map(a => `<div class="art"><div class="ic">★</div><div><b>${a.name}</b><br><span style="opacity:.8">${a.desc}</span></div></div>`).join('') : '<p style="opacity:.7;font-size:14px">None yet.</p>';
  openModal(`<h2>Traveller's Journal</h2>
    <p style="margin:0"><b>${state.name}</b> · ${LEVEL.place} · <b>${state.huizi}</b> ${CUR}</p>
    <div class="journal-sec"><h3>${LEVEL.cityName}</h3>
      ${C.journal(state).map(r => row(r.done, r.started, r.name, r.hint, r.game)).join('')}
      ${row(f.huntDone, f.huntStarted, 'Inventions hunt (optional)', f.huntStarted ? `Found ${(state.found || []).length} of ${INVENTIONS.length}. Follow the radar.` : C.HUNT_HINT || 'Look for the curious kid.')}
    </div>
    <div class="journal-sec"><h3>Artifacts for your base: ${state.artifacts.length} / ${LEVEL.artifactsTotal}</h3>${arts}</div>
    <div class="modal-actions"><button class="big" id="jClose">Close</button></div>`);
  $('jClose').onclick = () => { closeModal(); mode = 'play'; };
}

function openMenu() {
  if (mode !== 'play') return;
  mode = 'modal';
  save();
  openModal(`<h2>Menu</h2>
    <p><b>Your save code.</b> Progress saves automatically on this device. To continue on another device, copy this code and paste it there using "Load a save code".</p>
    <textarea class="savecode" readonly id="codeOut">${encodeSave()}</textarea>
    <div class="modal-actions" style="justify-content:space-between">
      <button class="big secondary" id="mCopy">Copy code</button>
      <button class="big secondary" id="mWard">👘 Wardrobe</button>
      <button class="big secondary" id="mCine">Replay intro film</button>
      <button class="big secondary" id="mMap">◂ Back to map</button>
      <button class="big secondary" id="mRestart">Restart city</button>
      <button class="big" id="mClose">Back to game</button>
    </div>`);
  $('mCopy').onclick = async () => { const t = $('codeOut'); t.select(); try { await navigator.clipboard.writeText(t.value); } catch (e) { document.execCommand('copy'); } toast('Save code copied'); };
  $('mCine').onclick = async () => { closeModal(); await playCinematic(); mode = 'play'; };
  { const w = $('mWard'); if (!C.WARDROBE) w.remove(); else w.onclick = async () => { await wardrobe(false); mode = 'play'; }; }
  $('mRestart').onclick = () => { if (confirm(`Start ${LEVEL.cityName} again? Your progress in this city on this device will be reset.`)) { localStorage.removeItem(SAVE_KEY); location.reload(); } };
  $('mClose').onclick = () => { closeModal(); mode = 'play'; };
  $('mMap').onclick = () => { save(); location.href = location.pathname + '?map=1'; };
}
$('btn-journal').onclick = openJournal;
$('btn-menu').onclick = openMenu;
const syncAudioBtns = () => { $('btn-music').classList.toggle('off', !isMusicOn()); $('btn-music').textContent = isMusicOn() ? '♪ Music: on' : '♪ Music: OFF'; $('btn-sound').textContent = isSfxOn() ? 'Sound: on' : 'Sound: off'; };
$('btn-music').onclick = () => { unlock(); setMusic(!isMusicOn()); syncAudioBtns(); sfx.click(); };
$('btn-sound').onclick = () => { unlock(); setSfx(!isSfxOn()); syncAudioBtns(); sfx.click(); };
syncAudioBtns();

// ---------- Opening film ----------
let cine = null;
let cineMuted = false;
const commons = (file, w = 1600) => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=${w}`;
function speakFallback(text) {
  return new Promise(res => {
    const synth = window.speechSynthesis;
    if (!synth || cineMuted) { setTimeout(res, 1500 + text.length * 55); return; }
    const u = new SpeechSynthesisUtterance(text);
    const v = synth.getVoices().find(v => /^en/i.test(v.lang)); if (v) u.voice = v;
    let done = false; const fin = () => { if (!done) { done = true; res(); } };
    u.onend = fin; u.onerror = fin; setTimeout(fin, 2500 + text.length * 90);
    synth.cancel(); synth.speak(u);
  });
}
let cineAudio = null;
function narrate(shot) {
  // Plays the recorded narration; resolves with its duration once known, and `done` when finished.
  return new Promise(resolve => {
    const a = new Audio(shot.audio);
    cineAudio = a; a.muted = cineMuted;
    let settled = false;
    const finish = ok => { if (!settled) { settled = true; resolve(ok); } };
    a.addEventListener('ended', () => finish(true));
    a.addEventListener('error', async () => { await speakFallback(shot.text); finish(true); });
    a.play().catch(async () => { await new Promise(r => setTimeout(r, 1500 + shot.text.length * 60)); finish(true); });
    setTimeout(() => finish(true), 30000);
  });
}
function showImage(img, dur) {
  const stage = $('cineStage');
  const el = document.createElement('div');
  el.className = 'cine-img' + (img.contain ? ' contain' : '');
  if (img.bg) el.style.background = img.bg;
  const im = document.createElement('img');
  im.src = commons(img.file); im.alt = '';
  im.onerror = () => { el.classList.add('failed'); };
  im.style.animation = `kb-${img.kb || 'zoomIn'} ${Math.max(4, dur)}s ease-in-out forwards`;
  el.appendChild(im);
  stage.appendChild(el);
  requestAnimationFrame(() => el.classList.add('in'));
  [...stage.children].slice(0, -1).forEach(old => { old.classList.remove('in'); setTimeout(() => old.remove(), 1200); });
  $('cineCredit').textContent = img.credit || '';
}
function playCinematic() {
  return new Promise(async resolve => {
    mode = 'cinema';
    $('hud').classList.add('hidden'); $('astro-bubble').classList.add('hidden'); $('talk-btn').classList.add('hidden');
    const ov = $('cinema'); ov.classList.remove('hidden'); ov.classList.add('dark');
    unlock(); playMusic(MUSIC.intro, { loop: false, volume: 0.2, fade: 800 }); wireCineMusic();
    $('cineStage').innerHTML = '';
    // preload images
    CINEMATIC.forEach(s => (s.imgs || []).forEach(i => { const im = new Image(); im.src = commons(i.file); }));
    let skipped = false;
    $('cineSkip').onclick = () => { skipped = true; if (cineAudio) cineAudio.pause(); if (window.speechSynthesis) speechSynthesis.cancel(); };
    const vBtn = $('cineVoice');
    vBtn.textContent = cineMuted ? 'Narrator: off' : 'Narrator: on';
    vBtn.onclick = () => { cineMuted = !cineMuted; vBtn.textContent = cineMuted ? 'Narrator: off' : 'Narrator: on'; if (cineAudio) cineAudio.muted = cineMuted; };
    for (let si = 0; si < CINEMATIC.length && !skipped; si++) {
      const shot = CINEMATIC[si];
      const dur = (shot.dur || 8) + 0.8;
      $('cineCap').classList.remove('show'); void $('cineCap').offsetWidth;
      $('cineCap').textContent = shot.text; $('cineCap').classList.add('show');
      $('cineCredit').textContent = '';
      if (shot.type === 'vortex') { $('cineStage').innerHTML = '<div class="cine-vortex in"></div>'; const f = $('cineFlash'); f.classList.remove('go'); void f.offsetWidth; setTimeout(() => { f.classList.add('go'); sfx.portal(); }, 4500); }
      else if (shot.type === 'image') {
        const n = shot.imgs.length;
        shot.imgs.forEach((img, k) => setTimeout(() => { if (!skipped && cine && cine.si === si) showImage(img, dur / n + 1.5); }, k * (dur / n) * 1000));
      } else if (shot.type === 'game') {
        ov.classList.remove('dark'); [...$('cineStage').children].forEach(c => c.classList.remove('in'));
        const f = $('cineFlash'); f.classList.remove('go'); void f.offsetWidth; f.classList.add('go');
      }
      cine = { shot, si, t: 0, dur };
      const t0 = performance.now();
      await Promise.race([
        Promise.all([narrate(shot), new Promise(r => setTimeout(r, dur * 1000))]),
        new Promise(r => { const iv = setInterval(() => { if (skipped) { clearInterval(iv); r(); } }, 100); }),
      ]);
      cine.dur = (performance.now() - t0) / 1000;
    }
    if (cineAudio) cineAudio.pause();
    if (window.speechSynthesis) speechSynthesis.cancel();
    cine = null;
    stopMusic(1800);
    ov.classList.add('hidden'); ov.classList.remove('dark');
    $('cineStage').innerHTML = '';
    $('hud').classList.remove('hidden');
    if (player) camera.position.set(player.position.x, 9, player.position.z + 11);
    resolve();
  });
}
const ease = x => x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;

async function wardrobe(introMode = false) {
  if (!C.WARDROBE || !C.WARDROBE.length) return;
  const id = await openWardrobe({ openModal, closeModal, look: state.look, wardrobe: C.WARDROBE, current: state.outfit || (introMode ? C.WARDROBE[0].id : 'traveller'), city: LEVEL.cityName, intro: introMode });
  if (id) { state.outfit = id; const p = player.position.clone(), r = player.rotation.y; spawnPlayer(); player.position.copy(p); player.rotation.y = r; save(); }
}

async function intro() {
  for (let i = 0; i < INTRO.length; i++) {
    const c = INTRO[i];
    mode = 'modal';
    await new Promise(res => {
      openModal(`<h2>${c.title}</h2><p>${rich(c.body)}</p>
        <div class="modal-astro"><div class="astro-icon"></div><div><b>Astro:</b> ${rich(c.astro)}</div></div>
        <div class="modal-actions"><button class="big" id="iNext">${i === INTRO.length - 1 ? 'Let\'s go' : 'Next'}</button></div>`);
      $('iNext').onclick = () => { sfx.click(); res(); };
    });
  }
  closeModal();
}

async function startPlay(first = false) {
  setCity(CITY_ID); startTracking('city'); track('city_start');
  $('title').classList.add('hidden');
  $('hud').classList.remove('hidden');
  $('hud-level').textContent = LEVEL.title; $('hud-place').textContent = LEVEL.place;
  document.querySelector('.coin-icon').textContent = LEVEL.currency.glyph || '¤'; $('coin-label').textContent = LEVEL.currency.label;
  spawnPlayer();
  applyMarkers();
  world.portal.visible = !!state.flags.portal;
  state.stars = state.stars || {}; state.found = state.found || [];
  if (state.flags.huntStarted && !state.flags.huntDone) spawnHunt();
  if (state.flags.mysteryStarted && !state.flags.mysteryDone) spawnClues();
  updateHUD();
  camera.position.set(player.position.x, 12, player.position.z + 14);
  if (first) { await playCinematic(); await intro(); await wardrobe(true); }
  else if (C.WARDROBE && !state.outfit) await wardrobe(true);
  playMusic(MUSIC.walk, { volume: 0.14, fade: 2500 });
  mode = 'play';
  save();
  if (state.exchanged && !state.exchanged.shown) { state.exchanged.shown = true; setTimeout(() => astroBubble(`Exchange Desk: your ${state.exchanged.amount} ${state.exchanged.cur} became <b>${state.exchanged.got} ${CUR}</b>. Different era, different money.`, 7000), 400); save(); }
  else setTimeout(() => { if (!Object.keys(state.flags).length) { astroBubble(C.START_HINT); if (CALLBACK[CITY_ID]) setTimeout(() => { if (mode === 'play') astroBubble(CALLBACK[CITY_ID], 9000); }, 7000); } }, 1200);
}

async function levelComplete() {
  mode = 'modal'; sfx.portal();
  state.flags.levelDone = true; save();
  const st = state.stars || {};
  const line = (k, n) => `<div class="art"><div class="ic">${st[k] ? '✓' : '–'}</div><div style="flex:1"><b>${n}</b></div><span class="jstars">${st[k] ? '★'.repeat(st[k]) + '☆'.repeat(3 - st[k]) : ''}</span></div>`;
  const next = true;
  openModal(rich(`<h2>Portal charged!</h2>
    <p>You earned <b>${state.huizi} ${CUR}</b> in ${LEVEL.cityName}. Astro will convert them at the <b>Exchange Desk</b> in your next city.</p>
    <div class="journal-sec"><h3>Your results</h3>${C.RESULTS.map(([k, n]) => line(k, n)).join('')}</div>
    <div class="journal-sec"><h3>What you learned</h3><p style="font-size:15px;margin:0">${C.LEARNED}</p></div>
    <div class="modal-actions"><button class="big secondary" id="lcStay">Keep exploring</button><button class="big" id="lcGo">Back to the map ▸</button></div>`));
  $('lcStay').onclick = () => { closeModal(); mode = 'play'; player.position.z -= 3; };
  $('lcGo').onclick = () => { save(); try { localStorage.setItem('ageofap.carry', JSON.stringify({ from: CITY_ID, cur: CUR, amount: state.huizi })); } catch (e) {} location.href = location.pathname + '?map=1&done=' + CITY_ID; };
}
function travelTo(id) {
  save();
  try { localStorage.setItem('ageofap.carry', JSON.stringify({ from: CITY_ID, cur: CUR, amount: state.huizi })); } catch (e) {}
  localStorage.setItem('ageofap.city', id);
  location.href = location.pathname + '?city=' + id;
}

// ---------- Title screen ----------
const existing = loadSave();
$('title').classList.add('hidden');
{
  const prof = loadProfile();
  if (!prof) location.href = location.pathname;
  else {
    const go = () => {
      unlock(); closeModal();
      if (existing && existing.started) { state = existing; state.look = prof.look; state.name = prof.name; startPlay(); return; }
      state = freshState(); state.name = prof.name; state.look = prof.look;
      try {
        const carry = JSON.parse(localStorage.getItem('ageofap.carry'));
        if (carry && carry.from !== CITY_ID && LEVEL.currency.rate) { state.huizi = Math.floor(carry.amount / LEVEL.currency.rate); state.exchanged = { ...carry, got: state.huizi }; localStorage.removeItem('ageofap.carry'); }
      } catch (e) {}
      state.started = true;
      startPlay(true);
    };
    openModal(`<div class="arrive"><div class="lc-num">${LEVEL.title.split('·')[0].trim().toUpperCase()}</div><h2>${LEVEL.cityName}</h2><p class="lc-years">${LEVEL.place}</p>
      <div class="modal-actions" style="justify-content:center"><button class="big secondary" id="arBack">◂ Map</button><button class="big" id="arGo">${existing && existing.started ? 'Continue ▸' : 'Enter the city ▸'}</button></div></div>`);
    $('arGo').onclick = go;
    $('arBack').onclick = () => { location.href = location.pathname + '?map=1'; };
  }
}

// debug hook for automated testing
window.__aoap = { get mode() { return mode; }, get state() { return state; }, get player() { return player; }, talkTo, npcs, games: GAMES, runCasebook };

// ---------- Loop ----------
const clock = new THREE.Clock();
let saveT = 0;
function loop() {
  const dt = Math.min(clock.getDelta(), 0.05), t = clock.elapsedTime;
  for (const u of world.updaters) u(dt, t);
  if (player && mode === 'play') updatePlayer(dt);
  else if (player) animateFigure(player, dt, false);
  updateNPCs(dt);
  updateAstro(dt, t);
  updateHunt(dt, t);
  updateClues(dt, t);
  updateCamera(dt, t);
  if (marker3d.visible) { markerT += dt; marker3d.material.opacity = Math.max(0, 1 - markerT); marker3d.scale.setScalar(1 + markerT * 0.5); }
  if (mode === 'play') { saveT += dt; if (saveT > 5) { saveT = 0; save(); } }
  renderer.render(scene, camera);
  requestAnimationFrame(loop);
}
camera.position.set(0, 16, 30);
loop();
$('loading').classList.add('hidden');

// music toggle inside the film overlay (also keeps HUD buttons in sync)
function wireCineMusic() {
  const b = document.getElementById('cineMusic'); if (!b) return;
  const lab = () => { b.textContent = isMusicOn() ? '♪ Music: on' : '♪ Music: OFF'; b.classList.toggle('off', !isMusicOn()); };
  b.onclick = () => { unlock(); setMusic(!isMusicOn()); lab(); syncAudioBtns(); };
  lab();
}
