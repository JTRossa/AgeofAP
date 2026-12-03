// The world map hub: title screen, game intro, level card, and the city picker for each era.
import * as THREE from 'three';
import { makeFigure, makeLabel, makeAstro, portraitOf, mat } from './characters.js';
import { studTexture } from './world.js';
import { sfx, playMusic, stopMusic, isSfxOn, isMusicOn, setSfx, setMusic, unlock } from './audio.js';

const $ = id => document.getElementById(id);
document.body.classList.add('mapmode');
const PROFILE_KEY = 'ageofap.profile';
const INTRO_KEY = 'ageofap.introSeen';
const GFX_KEY = 'ageofap.lowgfx';
const saveKeyOf = id => id === 'hangzhou' ? 'ageofap.save.v1' : 'ageofap.save.' + id;
const loadJSON = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };

// ---------- Eras and cities ----------
export const LEVELS = [
  { n: 1, title: 'The Global Tapestry', years: 'c. 1200 to 1450' },
  { n: 2, title: 'Networks of Exchange', years: 'c. 1200 to 1450' },
  { n: 3, title: 'Land-Based Empires', years: 'c. 1450 to 1750' },
  { n: 4, title: 'Transoceanic Interconnections', years: 'c. 1450 to 1750' },
  { n: 5, title: 'Revolutions', years: 'c. 1750 to 1900' },
  { n: 6, title: 'Consequences of Industrialization', years: 'c. 1750 to 1900' },
  { n: 7, title: 'Global Conflict', years: 'c. 1900 to present' },
  { n: 8, title: 'Cold War and Decolonization', years: 'c. 1900 to present' },
  { n: 9, title: 'Globalization', years: 'c. 1900 to present' },
];
// Level 1 cities in unlock order. built: false = coming soon.
const CITIES = [
  { id: 'hangzhou', name: 'Hangzhou', lon: 120.2, lat: 30.3, place: 'Song China · c. 1200', topic: 'Topic 1.1 · East Asia', blurb: 'The Song dynasty: civil service exams, Neo-Confucianism, Champa rice, the Grand Canal and paper money.', built: true },
  { id: 'baghdad', name: 'Baghdad', lon: 44.4, lat: 33.3, place: 'Abbasid Caliphate · 1257', topic: 'Topic 1.2 · Dar al-Islam', blurb: 'The House of Wisdom, the translation movement, Turkic power, and the Mongols at the gates.', built: true },
  { id: 'angkor', name: 'Angkor', lon: 103.9, lat: 13.4, place: 'Khmer Empire · c. 1200', topic: 'Topic 1.3 · South and Southeast Asia', blurb: 'Temple-cities, Hindu and Buddhist kingdoms, and the sea-trade states of Srivijaya and Majapahit.', built: false },
  { id: 'cusco', name: 'Cusco', lon: -72.0, lat: -13.5, place: 'Inca and Mexica · c. 1450', topic: 'Topic 1.4 · The Americas', blurb: 'The Inca road network and mit\'a labor, the Mexica tribute empire, and Cahokia.', built: false },
  { id: 'timbuktu', name: 'Timbuktu', lon: -3.0, lat: 16.8, place: 'Mali Empire · c. 1324', topic: 'Topic 1.5 · Africa', blurb: 'Mansa Musa\'s gold, trans-Saharan trade, Great Zimbabwe and Christian Ethiopia.', built: false },
  { id: 'constantinople', name: 'Constantinople', lon: 29.0, lat: 41.0, place: 'Byzantium and Europe · 1204', topic: 'Topic 1.6 · Europe', blurb: 'Feudalism, the Catholic Church, the Byzantine Empire, and the Fourth Crusade.', built: false },
];
const ERA_LABELS = [
  ['Song China', 108, 37], ['Dar al-Islam', 40, 25], ['Delhi Sultanate', 78, 25], ['Khmer Empire', 99, 20], ['Mali', -8, 11],
  ['Latin Christendom', 12, 51], ['Byzantium', 34, 39.5], ['Mongol homelands', 105, 47], ['Mexica', -100, 21], ['Inca', -73, -10], ['Swahili Coast', 43, -14], ['Great Zimbabwe', 30, -19],
];

const statusOf = id => { const s = loadJSON(saveKeyOf(id)); if (!s || !s.started) return 'new'; return s.flags && s.flags.levelDone ? 'done' : 'progress'; };
const starsOf = id => { const s = loadJSON(saveKeyOf(id)); return s && s.stars ? Object.values(s.stars).reduce((a, b) => a + b, 0) : 0; };
function unlockedIndex() { let i = 0; while (i < CITIES.length - 1 && statusOf(CITIES[i].id) === 'done') i++; return i; }
function cityLocked(idx) { if (new URLSearchParams(location.search).get('teacher') === '1') return false; return idx > unlockedIndex(); }

// ---------- Renderer ----------
const lowGfx = localStorage.getItem(GFX_KEY) === '1';
$('lowgfx').checked = lowGfx;
$('lowgfx').addEventListener('change', e => { localStorage.setItem(GFX_KEY, e.target.checked ? '1' : '0'); location.reload(); });
const canvas = $('game');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: !lowGfx });
renderer.setPixelRatio(lowGfx ? 1 : Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = !lowGfx;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0e2a40);
scene.fog = new THREE.Fog(0x0e2a40, 90, 240);
const camera = new THREE.PerspectiveCamera(42, innerWidth / innerHeight, 0.5, 600);
addEventListener('resize', () => { camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); });
scene.add(new THREE.HemisphereLight(0xe8f4ff, 0x30404a, 1.3));
const sun = new THREE.DirectionalLight(0xfff2d6, 2.2); sun.position.set(-60, 120, 80); sun.castShadow = !lowGfx;
sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -140, right: 140, top: 80, bottom: -80, near: 1, far: 400 }); scene.add(sun);

// Map labels use the game's rounded font (not a serif)
const MAPFONT = '"Fredoka", "Trebuchet MS", sans-serif';
try { await Promise.race([document.fonts.load('700 44px Fredoka'), new Promise(r => setTimeout(r, 2500))]); } catch (e) {}
const label = (t, o = {}) => makeLabel(t, { font: MAPFONT, ...o });

// ---------- Build the voxel world from the land mask ----------
const MASK = await (await fetch('js/data/world-mask.json')).json();
const ROWS = MASK.rows.length, COLS = MASK.rows[0].length, STEP = MASK.step;
const toXZ = (lon, lat) => [(lon - MASK.lon0) / STEP - COLS / 2, (MASK.lat1 - lat) / STEP - ROWS / 2];
const hash = (x, y) => { const v = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return v - Math.floor(v); };
const noise = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi; const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1); const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; };
function biome(lon0, lat0) {
  // wobble region edges so they look natural, not rectangular
  const lon = lon0 + (noise(lon0 / 6, lat0 / 6) - 0.5) * 7, lat = lat0 + (noise(lon0 / 6 + 40, lat0 / 6 + 40) - 0.5) * 5;
  const in_ = (la0, la1, lo0, lo1) => lat >= la0 && lat <= la1 && lon >= lo0 && lon <= lo1;
  if (lat > 66 || (lat > 60 && lon < -20 && lon > -75)) return [0xeef3f5, 1];
  if (in_(27, 37, 74, 102)) { const n = noise(lon0 / 3, lat0 / 3); return [n > 0.6 ? 0xf2f4f5 : n > 0.35 ? 0xa89a86 : 0x8f8a7a, 1.6 + n * 2.2]; } // Himalaya / Tibet
  if (in_(-45, 8, -80, -67) && lon < -69 + (lat < -20 ? 0 : 2)) { const n = noise(lon0 / 2, lat0 / 2); return [n > 0.62 ? 0xf2f4f5 : 0x9a8f7a, 1.5 + n * 1.6]; }
  if (in_(15, 32, -17, 35) || in_(12, 31, 35, 59) || in_(24, 30, 68, 75)) return [0xe6c98a, 1];
  if (in_(38, 48, 88, 118) || in_(-30, -19, 118, 142) || in_(25, 37, -117, -103) || in_(-28, -18, 14, 25)) return [0xd9bd84, 1];
  if (in_(25, 38, 44, 70)) return [0xcfb886, 1.2];
  if (in_(36, 50, 50, 88)) return [0xc3c48a, 1];
  if (in_(44, 55, 25, 100) || in_(30, 50, -105, -95)) return [0x9fbf6a, 1];
  if (lat > 55) return [0x3f7a4a, 1];
  if (Math.abs(lat) < 10) return [0x2f8a3e, 1];
  if (in_(35, 60, -125, -110)) { const n = noise(lon0 / 2, lat0 / 2); return [n > 0.65 ? 0xeef2f3 : 0x6f8f5a, 1.2 + n * 1.2]; }
  return [0x5fa448, 1];
}
const studMap = studTexture('#ffffff', '#f1f1f1', '#d9d9d9', 1);
const cells = [];
for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (MASK.rows[r][c] === '#') cells.push([r, c]);
const landGeo = new THREE.BoxGeometry(1, 1, 1);
const landMat = new THREE.MeshStandardMaterial({ map: studMap, roughness: 0.7 });
const land = new THREE.InstancedMesh(landGeo, landMat, cells.length);
const m4 = new THREE.Matrix4(), col = new THREE.Color();
const heights = {};
cells.forEach(([r, c], i) => {
  const lon = MASK.lon0 + (c + 0.5) * STEP, lat = MASK.lat1 - (r + 0.5) * STEP;
  const [hex, h] = biome(lon, lat);
  const hh = 0.6 * h * (0.9 + noise(c / 4, r / 4) * 0.25);
  m4.makeScale(1, hh, 1); m4.setPosition(c - COLS / 2 + 0.5, hh / 2, r - ROWS / 2 + 0.5);
  land.setMatrixAt(i, m4); land.setColorAt(i, col.setHex(hex)); heights[r + ',' + c] = hh;
});
land.castShadow = true; land.receiveShadow = true; scene.add(land);
// ocean baseplate
const sea = studTexture('#2d6f9a', '#3a7fab', '#245c80', 8); sea.repeat.set(COLS / 4, ROWS / 4);
const ocean = new THREE.Mesh(new THREE.PlaneGeometry(COLS + 40, ROWS + 30), new THREE.MeshStandardMaterial({ map: sea, roughness: 0.4, metalness: 0.1 }));
ocean.rotation.x = -Math.PI / 2; ocean.position.y = 0.02; ocean.receiveShadow = true; scene.add(ocean);
const frame = new THREE.Mesh(new THREE.BoxGeometry(COLS + 44, 1.2, ROWS + 34), mat(0x5a3a1a)); frame.position.y = -0.62; scene.add(frame);

// era labels
for (const [txt, lon, lat] of ERA_LABELS) {
  const [x, z] = toXZ(lon, lat);
  const s = label(txt, { bg: 'rgba(255,244,214,0.88)', color: '#3a2510', size: 44 });
  s.scale.multiplyScalar(3.4); s.position.set(x, 4.5, z); s.material.depthTest = true; s.material.opacity = 0.9; s.renderOrder = 1; scene.add(s);
}

// ---------- Landmarks of the era (c. 1200 to 1450) ----------
const M = (c, o) => mat(c, o);
const bx = (w, h, d, c, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), M(c)); m.position.set(x, y + h / 2, z); m.castShadow = true; return m; };
const cyl = (r1, r2, h, c, x = 0, y = 0, z = 0, seg = 12) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, seg), M(c)); m.position.set(x, y + h / 2, z); m.castShadow = true; return m; };
const cone = (r, h, c, x = 0, y = 0, z = 0, seg = 12) => { const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, seg), M(c)); m.position.set(x, y + h / 2, z); m.castShadow = true; return m; };
const domeM = (r, c, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), M(c)); m.position.set(x, y, z); m.castShadow = true; return m; };
const BUILD = {
  pagoda() { const g = new THREE.Group(); let y = 0, r = 0.9; for (let i = 0; i < 5; i++) { g.add(cyl(r, r, 0.55, 0xe8d9b5, 0, y, 0, 8)); g.add(cone(r + 0.45, 0.35, 0x3b4a5a, 0, y + 0.5, 0, 8)); y += 0.8; r *= 0.82; } g.add(cyl(0.05, 0.08, 0.7, 0xc8973a, 0, y, 0)); return g; },
  angkor() { const g = new THREE.Group(); g.add(bx(3.4, 0.4, 3.4, 0x9b8f7a)); g.add(bx(2.6, 0.4, 2.6, 0xa89b84, 0, 0.4)); for (const [x, z] of [[-0.9, -0.9], [0.9, -0.9], [-0.9, 0.9], [0.9, 0.9]]) { g.add(cone(0.35, 1.3, 0xb3a78f, x, 0.8, z, 8)); } g.add(cone(0.5, 2.0, 0xb3a78f, 0, 0.8, 0, 8)); return g; },
  wisdom() { const g = new THREE.Group(); g.add(bx(2.6, 1.1, 1.8, 0xe2cfa4)); g.add(domeM(0.75, 0x2e86ab, 0, 1.1, 0)); g.add(cyl(0.04, 0.04, 0.4, 0xc8973a, 0, 1.8, 0)); return g; },
  hagia() { const g = new THREE.Group(); g.add(bx(2.8, 1.0, 2.6, 0xd9a98a)); g.add(cyl(1.0, 1.1, 0.35, 0xd9a98a, 0, 1.0, 0, 20)); const d = domeM(1.0, 0x9aa7ad, 0, 1.35, 0); d.scale.y = 0.6; g.add(d); for (const x of [-1.25, 1.25]) { const h = domeM(0.6, 0x9aa7ad, x, 1.0, 0); h.scale.y = 0.5; g.add(h); } return g; },
  notredame() { const g = new THREE.Group(); g.add(bx(1.2, 1.2, 2.6, 0xd8d0bf)); const roof = cone(0.9, 0.8, 0x6a7a8a, 0, 1.2, 0, 4); roof.rotation.y = Math.PI / 4; roof.scale.z = 2.0; g.add(roof); for (const x of [-0.45, 0.45]) g.add(bx(0.55, 2.0, 0.55, 0xd8d0bf, x, 0, 1.35)); g.add(cone(0.08, 1.0, 0x6a7a8a, 0, 1.6, -0.3, 6)); const rose = new THREE.Mesh(new THREE.CircleGeometry(0.22, 16), M(0x3a6a9a)); rose.position.set(0, 1.2, 1.63); g.add(rose); return g; },
  djinguereber() { const g = new THREE.Group(); const b = cyl(1.5, 1.8, 1.0, 0xc4925a, 0, 0, 0, 4); b.rotation.y = Math.PI / 4; g.add(b); const t = cyl(0.35, 0.55, 2.0, 0xc4925a, 0.6, 0, 0.6, 4); t.rotation.y = Math.PI / 4; g.add(t); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; const st = bx(0.06, 0.06, 0.45, 0x6b4423, 0.6 + Math.cos(a) * 0.42, 0.6 + (i % 3) * 0.45, 0.6 + Math.sin(a) * 0.42); st.lookAt(0.6, st.position.y, 0.6); g.add(st); } return g; },
  zimbabwe() { const g = new THREE.Group(); for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2; const w = bx(0.6, 0.7, 0.3, 0x8f8676, Math.cos(a) * 1.4, 0, Math.sin(a) * 1.0); w.rotation.y = -a + Math.PI / 2; g.add(w); } g.add(cyl(0.3, 0.45, 1.5, 0x8f8676, 0.4, 0, 0)); return g; },
  lalibela() { const g = new THREE.Group(); g.add(bx(2.4, 0.15, 2.4, 0x5a3a2a)); g.add(bx(1.8, 0.7, 0.6, 0xa0523a, 0, 0.1)); g.add(bx(0.6, 0.7, 1.8, 0xa0523a, 0, 0.1)); return g; },
  machupicchu() { const g = new THREE.Group(); for (let i = 0; i < 4; i++) g.add(bx(2.6 - i * 0.5, 0.35, 1.6 - i * 0.2, i % 2 ? 0x6fa04a : 0x7fb05a, 0, i * 0.35, 0)); for (const [x, z] of [[-0.5, 0], [0.4, 0.2]]) { g.add(bx(0.4, 0.35, 0.4, 0x9a9282, x, 1.4, z)); const r = cone(0.36, 0.3, 0xb8a060, x, 1.75, z, 4); r.rotation.y = Math.PI / 4; g.add(r); } g.add(cone(0.6, 2.0, 0x5a7a4a, 1.2, 0, -0.6, 7)); return g; },
  templomayor() { const g = new THREE.Group(); for (let i = 0; i < 4; i++) g.add(bx(2.6 - i * 0.5, 0.4, 2.6 - i * 0.5, 0xbfb3a0, 0, i * 0.4, 0)); g.add(bx(0.5, 0.5, 0.5, 0xa8281c, -0.3, 1.6, 0)); g.add(bx(0.5, 0.5, 0.5, 0x2e6fb5, 0.3, 1.6, 0)); g.add(bx(0.3, 1.6, 0.05, 0x8a7a6a, 0, 0, 1.3)); return g; },
  cahokia() { const g = new THREE.Group(); const m = cyl(1.1, 1.6, 0.9, 0x7a6a3a, 0, 0, 0, 4); m.rotation.y = Math.PI / 4; g.add(m); g.add(bx(0.6, 0.4, 0.5, 0x8a5a2b, 0, 0.9, 0)); const r = cone(0.45, 0.35, 0xb8a060, 0, 1.3, 0, 4); r.rotation.y = Math.PI / 4; g.add(r); return g; },
  qutub() { const g = new THREE.Group(); g.add(cyl(0.18, 0.42, 3.2, 0xa8553a, 0, 0, 0, 14)); for (let i = 1; i < 5; i++) g.add(cyl(0.42 - i * 0.055, 0.42 - i * 0.055, 0.08, 0x7a3a2a, 0, i * 0.62, 0, 14)); return g; },
  kilwa() { const g = new THREE.Group(); g.add(bx(2.4, 0.7, 1.8, 0xe8e2d0)); for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) g.add(domeM(0.25, 0xf2efe6, -0.7 + i * 0.7, 0.7, -0.4 + j * 0.8)); return g; },
};
const LANDMARKS = [
  { b: 'pagoda', name: 'Leifeng Pagoda', lon: 116.6, lat: 28.4, when: 'Built 975', fact: 'A brick and wood pagoda beside Hangzhou\'s West Lake. Buddhist pagodas like this towered over Song cities.' },
  { b: 'angkor', name: 'Angkor Wat', lon: 106.4, lat: 11.2, when: 'Early 1100s', fact: 'Built by the Khmer king Suryavarman II as a Hindu temple to Vishnu, it later became Buddhist. It is still the largest religious monument in the world.' },
  { b: 'wisdom', name: 'House of Wisdom', lon: 46.8, lat: 30.6, when: 'From the 800s', fact: 'Baghdad\'s great center of learning, where scholars translated Greek, Persian and Indian works into Arabic.' },
  { b: 'hagia', name: 'Hagia Sophia', lon: 24.0, lat: 38.6, when: 'Built 537', fact: 'The great church of Byzantine Constantinople, the largest in Christendom for centuries. Crusaders looted it in 1204. (Its minarets were added only after 1453.)' },
  { b: 'notredame', name: 'Notre-Dame de Paris', lon: 2.35, lat: 48.85, when: 'Begun 1163', fact: 'A Gothic cathedral, built over nearly a century. Huge churches like this show the wealth and power of the Catholic Church in medieval Europe.' },
  { b: 'djinguereber', name: 'Djinguereber Mosque', lon: -0.4, lat: 13.6, when: '1327', fact: 'A mud-brick mosque in Timbuktu commissioned by Mansa Musa of Mali after his famous hajj. The wooden beams sticking out are used for yearly re-plastering.' },
  { b: 'zimbabwe', name: 'Great Zimbabwe', lon: 30.9, lat: -20.3, when: 'c. 1100 to 1450', fact: 'A stone city built without mortar, capital of a kingdom that grew rich trading gold and ivory with the Swahili Coast.' },
  { b: 'lalibela', name: 'Churches of Lalibela', lon: 39.0, lat: 12.0, when: 'c. 1200', fact: 'Churches carved down into solid rock under King Lalibela of Ethiopia, a Christian kingdom that kept its independence for centuries.' },
  { b: 'machupicchu', name: 'Machu Picchu', lon: -76.0, lat: -16.8, when: 'c. 1450', fact: 'A mountain estate built for the Inca emperor Pachacuti, with farming terraces carved into the Andes.' },
  { b: 'templomayor', name: 'Templo Mayor', lon: -99.1, lat: 19.4, when: 'Begun after 1325', fact: 'The great twin temple of Tenochtitlan, the Mexica capital, with shrines to Huitzilopochtli (war and sun) and Tlaloc (rain).' },
  { b: 'cahokia', name: 'Cahokia', lon: -90.1, lat: 38.7, when: 'c. 1050 to 1350', fact: 'The largest city in North America north of Mexico, built by Mississippian peoples around huge earthen mounds like Monks Mound.' },
  { b: 'qutub', name: 'Qutb Minar', lon: 77.2, lat: 28.5, when: 'Begun 1199', fact: 'A victory tower begun by Qutb al-Din Aibak, founder of the Delhi Sultanate, the first major Muslim state in northern India.' },
  { b: 'kilwa', name: 'Great Mosque of Kilwa', lon: 39.5, lat: -9.0, when: 'c. 1000 to 1300s', fact: 'A coral-stone mosque in Kilwa, a rich Swahili city-state that traded gold across the Indian Ocean. Ibn Battuta visited in 1331.' },
];
const landmarkObjs = [];
for (const L of LANDMARKS) {
  const [x, z] = toXZ(L.lon, L.lat);
  const c = Math.floor(x + COLS / 2), r = Math.floor(z + ROWS / 2);
  const y = heights[r + ',' + c] || 0.6;
  const g = BUILD[L.b](); g.position.set(x, y, z); g.scale.setScalar(1.7);
  const lab = label(L.name, { bg: 'rgba(58,37,16,0.82)', color: '#ffe9a8', size: 30 }); lab.scale.multiplyScalar(1.7); lab.position.y = 2.9; g.add(lab);
  g.userData = { landmark: L, lab };
  scene.add(g); landmarkObjs.push(g);
}

// city pins
const pins = [];
CITIES.forEach((c, idx) => {
  const [x, z] = toXZ(c.lon, c.lat);
  const g = new THREE.Group(); g.position.set(x, 0, z);
  const locked = cityLocked(idx), st = statusOf(c.id);
  const color = !c.built ? 0x8a8a8a : locked ? 0x9a7a5a : st === 'done' ? 0x2f8a4a : 0xe0a800;
  const base = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.3, 0.5, 16), mat(0x3a2510)); base.position.y = 1.0; g.add(base);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 4, 8), mat(0xc8973a, { metalness: 0.6 })); pole.position.y = 3; g.add(pole);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.8, 16, 12), mat(color, { emissive: color, emissiveIntensity: locked ? 0.05 : 0.35 })); head.position.y = 5.2; g.add(head);
  if (locked || !c.built) { const lk = makeLabel('🔒', { marker: true, bg: '#fff4d6', color: '#3a2510', size: 48 }); lk.position.y = 5.2; lk.scale.setScalar(2); g.add(lk); }
  const lab = label(c.name + (st === 'done' ? ' ✓' : ''), { bg: locked ? 'rgba(80,60,40,0.85)' : 'rgba(40,24,10,0.9)' }); lab.scale.multiplyScalar(4.2); lab.position.y = 7.8; g.add(lab);
  g.userData = { city: c, idx, head };
  g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  scene.add(g); pins.push(g);
});

// the traveller stands next to the next city to play
const prof = loadJSON(PROFILE_KEY);
let hero = null;
const astro = makeAstro(); astro.scale.setScalar(3); scene.add(astro);
function placeHero() {
  if (hero) scene.remove(hero);
  const p = loadJSON(PROFILE_KEY);
  hero = makeFigure({ shirt: p ? p.look.shirt : 0x2e6fb5, pants: 0x3a3a44, hat: p ? p.look.hat : 'traveller', hatColor: p ? p.look.hatColor : 0x6b4423, face: 'smile', belt: 0x6b4423 });
  hero.scale.setScalar(2.4);
  const c = CITIES[unlockedIndex()]; const [x, z] = toXZ(c.lon, c.lat);
  hero.position.set(x + 2.5, 0.6, z + 1.5); hero.rotation.y = -0.4; scene.add(hero);
}
placeHero();

// ---------- Camera control ----------
const view = { x: 40, z: -8, dist: 95, tx: 40, tz: -8, tdist: 95 };
const [hx, hz] = toXZ(110, 32); view.x = view.tx = hx - 30; view.z = view.tz = hz;
let cine = null, mode = 'title';
canvas.addEventListener('wheel', e => { if (mode !== 'map') return; view.tdist = Math.max(35, Math.min(150, view.tdist * (1 + Math.sign(e.deltaY) * 0.1))); }, { passive: true });
let drag = null;
canvas.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, vx: view.tx, vz: view.tz, moved: false }; });
addEventListener('pointermove', e => {
  if (!drag || mode !== 'map') return;
  const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
  if (Math.hypot(dx, dy) > 6) drag.moved = true;
  const k = view.dist / innerHeight * 1.1;
  view.tx = Math.max(-COLS / 2, Math.min(COLS / 2, drag.vx - dx * k)); view.tz = Math.max(-ROWS / 2, Math.min(ROWS / 2, drag.vz - dy * k));
});
addEventListener('pointerup', e => {
  if (drag && !drag.moved && mode === 'map') pick(e);
  drag = null;
});
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
function pick(e) {
  ndc.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
  ray.setFromCamera(ndc, camera);
  const hit = ray.intersectObjects([...pins, ...landmarkObjs], true)[0];
  if (!hit) return;
  let o = hit.object; while (o && !o.userData.city && !o.userData.landmark) o = o.parent;
  if (o && o.userData.city) cityCard(o.userData.city, o.userData.idx);
  else if (o && o.userData.landmark) landmarkCard(o.userData.landmark);
}

// ---------- UI helpers ----------
function openModal(html) { $('modal-card').innerHTML = html; $('modal-card').classList.remove('wide', 'show-card'); $('modal').classList.remove('hidden'); }
function closeModal() { $('modal').classList.add('hidden'); }
function toast(html, ms = 2400) { const t = $('toast'); t.innerHTML = html; t.classList.remove('hidden'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.add('hidden'), ms); }

function cityCard(c, idx) {
  sfx.click();
  const locked = cityLocked(idx), st = statusOf(c.id), stars = starsOf(c.id);
  const prev = CITIES[idx - 1];
  const status = !c.built ? 'Coming soon' : locked ? `Locked: finish ${prev.name} first` : st === 'done' ? `Complete · ${stars} ★ earned` : st === 'progress' ? 'In progress' : 'Not started';
  openModal(`<div class="city-card"><div class="cc-head"><h2>${c.name}</h2><span class="cc-status ${!c.built || locked ? 'lock' : st}">${status}</span></div>
    <p class="cc-place">${c.place} · ${c.topic}</p><p>${c.blurb}</p>
    <div class="modal-actions"><button class="big secondary" id="ccClose">Back to map</button>${c.built && !locked ? `<button class="big" id="ccGo">${st === 'new' ? 'Travel here ▸' : st === 'done' ? 'Revisit ▸' : 'Continue ▸'}</button>` : ''}</div></div>`);
  $('ccClose').onclick = () => { sfx.click(); closeModal(); };
  if ($('ccGo')) $('ccGo').onclick = () => travel(c.id);
}
function landmarkCard(L) {
  sfx.click();
  openModal(`<div class="city-card"><div class="cc-head"><h2>${L.name}</h2><span class="cc-status new">${L.when}</span></div>
    <p class="cc-place">Landmark of the era</p><p>${L.fact}</p>
    <div class="modal-actions"><button class="big" id="lmOk">Back to map</button></div></div>`);
  $('lmOk').onclick = () => { sfx.click(); closeModal(); };
}
function travel(id) {
  sfx.portal();
  localStorage.setItem('ageofap.city', id);
  $('fade').classList.add('on');
  setTimeout(() => { location.href = location.pathname + '?city=' + id + '&go=1'; }, 700);
}

function levelStrip() {
  const doneCount = CITIES.filter(c => statusOf(c.id) === 'done').length;
  $('lvl-strip').innerHTML = LEVELS.map(l => `<div class="lv${l.n === 1 ? ' cur' : ' lock'}" title="Level ${l.n}: ${l.title}"><b>${l.n}</b><span>${l.title}</span></div>`).join('');
  $('map-title').innerHTML = `<b>Level 1 · The Global Tapestry</b><small>c. 1200 to 1450 · Cities complete: ${doneCount} / ${CITIES.length}</small>`;
}
function showMapHUD() {
  mode = 'map';
  $('title').classList.add('hidden');
  $('map-hud').classList.remove('hidden');
  levelStrip();
  const next = CITIES[unlockedIndex()];
  $('map-hint').innerHTML = `Drag to move · scroll to zoom · click a glowing pin or a landmark. Next stop: <b>${next.name}</b>`;
  playMusic('audio/music/theme.mp3', { volume: 0.3 });
  const [x, z] = toXZ(next.lon, next.lat); view.tx = x; view.tz = z + 6; view.tdist = 70;
}

// ---------- Creator (character) ----------
const SHIRTS = [0x2e6fb5, 0xa8281c, 0x2f8a4a, 0x7a3a8a, 0xe67e22, 0x1b1b1b, 0xf1c40f, 0x16a2b8];
const HATS = [['traveller', 'Explorer hat'], ['spiky', 'Spiky hair'], ['bun', 'Hair bun'], ['hood', 'Hood'], ['none', 'Bald and bold']];
function creator() {
  return new Promise(resolve => {
    const look = { shirt: 0x2e6fb5, hat: 'traveller', hatColor: 0x6b4423 };
    let name = '';
    const render = () => { const fig = makeFigure({ shirt: look.shirt, pants: 0x3a3a44, hat: look.hat, hatColor: look.hatColor, face: 'smile', belt: 0x6b4423 }); $('cPrev').src = portraitOf(fig, '#cfe3f2'); };
    openModal(`<h2>Create your time traveller</h2>
      <div class="creator"><img id="cPrev" alt="Your traveller"><div>
        <label for="cName">Name</label><input type="text" id="cName" maxlength="16" placeholder="Your traveller's name">
        <label>Outfit</label><div class="swatches" id="cShirt"></div><label>Head</label><div class="swatches" id="cHat"></div>
        <p id="cErr" style="color:var(--bad);font-size:14px;margin:8px 0 0" class="hidden">Give your traveller a name first.</p></div></div>
      <div class="modal-actions"><button class="big" id="cGo">Start the adventure</button></div>`);
    SHIRTS.forEach(c => { const s = document.createElement('div'); s.className = 'sw' + (c === look.shirt ? ' sel' : ''); s.style.background = '#' + c.toString(16).padStart(6, '0'); s.onclick = () => { look.shirt = c; document.querySelectorAll('#cShirt .sw').forEach(x => x.classList.remove('sel')); s.classList.add('sel'); sfx.click(); render(); }; $('cShirt').appendChild(s); });
    HATS.forEach(([h, label]) => { const b = document.createElement('button'); b.className = 'opt' + (h === look.hat ? ' sel' : ''); b.textContent = label; b.onclick = () => { look.hat = h; look.hatColor = h === 'traveller' ? 0x6b4423 : h === 'hood' ? 0x5a3a1a : 0x2b1a10; document.querySelectorAll('#cHat .opt').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); sfx.click(); render(); }; $('cHat').appendChild(b); });
    $('cName').oninput = e => { name = e.target.value.trim(); $('cErr').classList.add('hidden'); };
    $('cGo').onclick = () => { if (!name) { $('cErr').classList.remove('hidden'); $('cName').focus(); return; } localStorage.setItem(PROFILE_KEY, JSON.stringify({ name, look })); closeModal(); resolve(); };
    render();
  });
}

// ---------- Game intro film (map flyover) ----------
const INTRO_SHOTS = [
  { audio: 'audio/intro/intro0.mp3', dur: 4.3, vortex: true, text: 'Somewhere in the future, a young time traveller presses the wrong button.', from: [0, 160, 40], to: [0, 140, 30] },
  { audio: 'audio/intro/intro1.mp3', dur: 9.6, text: 'The time machine is wrecked. It can still jump through time, but every jump needs power, and the only fuel it accepts is the money of each era.', from: [-60, 110, 60], to: [20, 90, 40] },
  { audio: 'audio/intro/intro2.mp3', dur: 10.1, text: 'Paper money in China. Gold dinars in Baghdad. Silver, salt, cowrie shells and coins of every kind. To get home, you will have to earn them all.', from: [85, 55, 22], to: [35, 50, 22], look: [55, 0, -12] },
  { audio: 'audio/intro/intro3.mp3', dur: 9.3, text: 'Nine eras of world history, from the year 1200 to today. Great cities to explore, people to meet, and puzzles to solve.', from: [10, 70, 35], to: [-60, 75, 35], look: [-45, 0, 2] },
  { audio: 'audio/intro/intro4.mp3', dur: 9.1, astro: true, text: 'And one guide: Astro, the time machine\'s navigation astrolabe. He is clever, he is sarcastic, and he is all you have got.', from: [hx + 16, 26, hz + 30], to: [hx + 9, 16, hz + 17], look: [hx + 3, 5, hz + 1] },
  { audio: 'audio/intro/intro5.mp3', dur: 9.0, text: 'Your first jump lands in the world of 1200: Level 1, the Global Tapestry. Your first stop is waiting in Song China.', from: [0, 90, 50], to: [hx - 6, 55, hz + 30], look: [hx, 0, hz] },
];
let cineAudio = null;
function playIntro() {
  return new Promise(async resolve => {
    mode = 'cinema';
    $('title').classList.add('hidden'); $('map-hud').classList.add('hidden');
    const ov = $('cinema'); ov.classList.remove('hidden', 'dark'); $('cineStage').innerHTML = ''; $('cineCredit').textContent = '';
    unlock(); playMusic('audio/music/theme.mp3', { volume: 0.32, fade: 800, loop: true });
    let skipped = false, muted = false;
    $('cineSkip').onclick = () => { skipped = true; if (cineAudio) cineAudio.pause(); };
    $('cineVoice').textContent = 'Narrator: on';
    $('cineVoice').onclick = () => { muted = !muted; $('cineVoice').textContent = muted ? 'Narrator: off' : 'Narrator: on'; if (cineAudio) cineAudio.muted = muted; };
    for (const shot of INTRO_SHOTS) {
      if (skipped) break;
      $('cineCap').classList.remove('show'); void $('cineCap').offsetWidth; $('cineCap').textContent = shot.text; $('cineCap').classList.add('show');
      if (shot.vortex) { ov.classList.add('dark'); $('cineStage').innerHTML = '<div class="cine-vortex in"></div>'; setTimeout(() => { const f = $('cineFlash'); f.classList.remove('go'); void f.offsetWidth; f.classList.add('go'); sfx.portal(); ov.classList.remove('dark'); $('cineStage').innerHTML = ''; }, 4200); }
      const dur = (shot.dur || 7) + 0.8;
      cine = { shot, t: 0, dur };
      const a = new Audio(shot.audio); cineAudio = a; a.muted = muted; a.play().catch(() => {});
      await Promise.race([new Promise(r => setTimeout(r, dur * 1000)), new Promise(r => { const iv = setInterval(() => { if (skipped) { clearInterval(iv); r(); } }, 100); })]);
    }
    if (cineAudio) cineAudio.pause();
    cine = null; ov.classList.add('hidden'); $('cineStage').innerHTML = '';
    localStorage.setItem(INTRO_KEY, '1');
    resolve();
  });
}
function levelCard() {
  return new Promise(res => {
    mode = 'modal';
    openModal(`<div class="level-card"><div class="lc-num">LEVEL 1</div><h2>The Global Tapestry</h2><p class="lc-years">c. 1200 to 1450</p>
      <p>Around 1200, powerful states rose across Afro-Eurasia and the Americas. Song China, the Islamic world, South and Southeast Asia, the Americas, Africa and Europe each developed in their own way.</p>
      <p>Visit one city in each region. <b>Cities unlock one at a time</b>: finish a city to open the next.</p>
      <div class="modal-astro"><div class="astro-icon"></div><div><b>Astro:</b> Hangzhou first. Then we keep moving west. Try not to break anything else.</div></div>
      <div class="modal-actions"><button class="big" id="lcOk">Open the map ▸</button></div></div>`);
    $('lcOk').onclick = () => { sfx.click(); closeModal(); res(); };
  });
}

// ---------- Title screen ----------
const hasProfile = !!prof;
$('btn-continue').classList.toggle('hidden', !hasProfile);
$('btn-new').textContent = hasProfile ? 'New game' : 'Start';
$('btn-city').classList.add('hidden');
$('title-city').textContent = hasProfile ? `Welcome back, ${prof.name}` : 'Level 1 · The Global Tapestry · c. 1200 to 1450';
$('btn-new').onclick = async () => {
  sfx.click(); unlock();
  if (hasProfile && !confirm('Start a brand new game? This erases all saved progress on this device.')) return;
  if (hasProfile) { Object.keys(localStorage).filter(k => k.startsWith('ageofap.') && k !== GFX_KEY && !k.startsWith('ageofap.music') && !k.startsWith('ageofap.sfx')).forEach(k => localStorage.removeItem(k)); }
  $('title').classList.add('hidden');
  playMusic('audio/music/theme.mp3', { volume: 0.2 });
  await creator();
  placeHero();
  await playIntro();
  await levelCard();
  showMapHUD();
};
$('btn-continue').onclick = () => { sfx.click(); unlock(); showMapHUD(); };
$('btn-film').onclick = async () => { sfx.click(); await playIntro(); if (hasProfile) showMapHUD(); else { $('title').classList.remove('hidden'); mode = 'title'; stopMusic(); } };
$('btn-load').onclick = () => {
  openModal(`<h2>Load a save code</h2><p>Paste the code you copied from the Menu on another device.</p><textarea class="savecode" id="codeIn" placeholder="AOAP2-..."></textarea>
    <p id="codeErr" class="hidden" style="color:var(--bad);font-size:14px">That code didn't work. Check you copied all of it.</p>
    <div class="modal-actions"><button class="big secondary" id="ldCancel">Cancel</button><button class="big" id="ldGo">Load</button></div>`);
  $('ldCancel').onclick = closeModal;
  $('ldGo').onclick = () => {
    try {
      const c = $('codeIn').value.trim(); let all;
      if (c.startsWith('AOAP1-')) { const s = JSON.parse(decodeURIComponent(escape(atob(c.slice(6))))); all = { profile: { name: s.name, look: s.look }, saves: { hangzhou: s } }; }
      else all = JSON.parse(decodeURIComponent(escape(atob(c.replace(/^AOAP2-/, '')))));
      if (all.profile) localStorage.setItem(PROFILE_KEY, JSON.stringify(all.profile));
      for (const [id, sv] of Object.entries(all.saves || {})) localStorage.setItem(saveKeyOf(id), JSON.stringify(sv));
      localStorage.setItem(INTRO_KEY, '1');
      location.href = location.pathname + '?map=1';
    } catch (e) { $('codeErr').classList.remove('hidden'); }
  };
};
// map menu
const syncAudio = () => { $('mm-music').textContent = isMusicOn() ? '♪ Music: on' : '♪ Music: off'; $('mm-sound').textContent = isSfxOn() ? 'Sound: on' : 'Sound: off'; };
$('mm-music').onclick = () => { unlock(); setMusic(!isMusicOn()); syncAudio(); };
$('mm-sound').onclick = () => { unlock(); setSfx(!isSfxOn()); syncAudio(); };
syncAudio();
$('mm-menu').onclick = () => {
  const all = { profile: loadJSON(PROFILE_KEY), saves: {} };
  for (const c of CITIES) { const v = loadJSON(saveKeyOf(c.id)); if (v) all.saves[c.id] = v; }
  const code = 'AOAP2-' + btoa(unescape(encodeURIComponent(JSON.stringify(all))));
  openModal(`<h2>Menu</h2><p><b>Your save code.</b> Copy it to continue on another device.</p><textarea class="savecode" readonly id="codeOut">${code}</textarea>
    <div class="modal-actions" style="justify-content:space-between"><button class="big secondary" id="mCopy">Copy code</button><button class="big secondary" id="mFilm">Replay game intro</button><button class="big secondary" id="mTitle">Title screen</button><button class="big" id="mClose">Back to map</button></div>`);
  $('mCopy').onclick = async () => { const t = $('codeOut'); t.select(); try { await navigator.clipboard.writeText(t.value); } catch (e) { document.execCommand('copy'); } toast('Save code copied'); };
  $('mFilm').onclick = async () => { closeModal(); await playIntro(); showMapHUD(); };
  $('mTitle').onclick = () => { location.href = location.pathname; };
  $('mClose').onclick = closeModal;
};

// direct entry from a city ("Back to map")
if (new URLSearchParams(location.search).get('map') === '1' && hasProfile) { showMapHUD(); const done = new URLSearchParams(location.search).get('done'); if (done) { const c = CITIES.find(x => x.id === done); const nxt = CITIES[unlockedIndex()]; if (c && nxt && nxt.id !== done) setTimeout(() => toast(`${c.name} complete! <b>${nxt.name}</b> is now unlocked.`, 4500), 900); } }

// ---------- Loop ----------
const clock = new THREE.Clock();
const ease = x => x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
function loop() {
  const dt = Math.min(clock.getDelta(), 0.05), t = clock.elapsedTime;
  sea.offset.x += dt * 0.01;
  if (mode === 'cinema' && cine) {
    cine.t += dt; const s = cine.shot, k = ease(Math.min(1, cine.t / cine.dur));
    const L = (a, b) => a + (b - a) * k;
    camera.position.set(L(s.from[0], s.to[0]), L(s.from[1], s.to[1]), L(s.from[2], s.to[2]));
    const lk = s.look || [camera.position.x, 0, camera.position.z - 40];
    camera.lookAt(lk[0], lk[1], lk[2]);
  } else if (mode === 'title') {
    const a = t * 0.05; camera.position.set(Math.sin(a) * 60 + 20, 85, Math.cos(a) * 40 + 40); camera.lookAt(20, 0, -5);
  } else {
    view.x += (view.tx - view.x) * Math.min(1, dt * 6); view.z += (view.tz - view.z) * Math.min(1, dt * 6); view.dist += (view.tdist - view.dist) * Math.min(1, dt * 6);
    camera.position.set(view.x, view.dist * 0.82, view.z + view.dist * 0.6); camera.lookAt(view.x, 0, view.z);
  }
  landmarkObjs.forEach(o => { o.userData.lab.visible = mode === 'map' && view.dist < 72; });
  pins.forEach((p, i) => { const glow = !cityLocked(p.userData.idx) && p.userData.city.built; p.userData.head.position.y = 5.2 + (glow ? Math.sin(t * 3 + i) * 0.35 : 0); p.userData.head.rotation.y += dt; });
  if (hero) { astro.position.set(hero.position.x + 2.6, 6.5 + Math.sin(t * 2) * 0.4, hero.position.z); astro.userData.outer.rotation.y += dt * 1.5; astro.userData.inner.rotation.x += dt * 2; astro.lookAt(camera.position); }
  renderer.render(scene, camera);
  requestAnimationFrame(loop);
}
window.__map = { cityCard: (i) => cityCard(CITIES[i], i), get mode() { return mode; } };
loop();
$('loading').classList.add('hidden');
