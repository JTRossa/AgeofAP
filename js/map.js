// The world map hub: title screen, game intro, level card, and the city picker for each era.
import * as THREE from 'three';
import { makeFigure, makeLabel, makeAstro, portraitOf, mat, dress } from './characters.js';
import { openCreator } from './creator.js';
import { track, trackingUrl, startTracking, pendingClass } from './tracking.js';
import { LEVELS, ALL_CITIES } from './data/levels.js';
export { LEVELS };
import { studTexture } from './world.js';
import { THEMES, buildThemeProps } from './mapthemes.js';
import { MEANWHILE, BUILDER, KIND_WHY, BRIDGE } from './data/context.js';
import { sfx, playMusic, stopMusic, isSfxOn, isMusicOn, setSfx, setMusic, unlock } from './audio.js';

const $ = id => document.getElementById(id);
document.body.classList.add('mapmode');
const PROFILE_KEY = 'ageofap.profile';
const INTRO_KEY = 'ageofap.introSeen';
const GFX_KEY = 'ageofap.lowgfx';
const saveKeyOf = id => id === 'hangzhou' ? 'ageofap.save.v1' : 'ageofap.save.' + id;
const loadJSON = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };

// ---------- Eras and cities ----------

const TEACHER = new URLSearchParams(location.search).get('teacher') === '1';
const QS = new URLSearchParams(location.search);
const statusOf = id => { const s = loadJSON(saveKeyOf(id)); if (!s || !s.started) return 'new'; return s.flags && s.flags.levelDone ? 'done' : 'progress'; };
const starsOf = id => { const s = loadJSON(saveKeyOf(id)); return s && s.stars ? Object.values(s.stars).reduce((a, b) => a + b, 0) : 0; };
const levelDone = n => { const L = LEVELS[n - 1]; return !!L && L.cities.length > 0 && L.cities.every(c => statusOf(c.id) === 'done'); };
const levelOpen = n => n >= 1 && n <= LEVELS.length && (n === 1 || TEACHER || (levelDone(n - 1) && LEVELS[n - 1].cities.some(c => c.built)));
// which level the map shows: ?level=, else the level of the city just played, else the furthest open level
let CUR = +QS.get('level') || 0;
if (!CUR || !levelOpen(CUR)) { const last = ALL_CITIES.find(c => c.id === (QS.get('done') || localStorage.getItem('ageofap.city'))); CUR = last && levelOpen(last.level) ? last.level : 1; if (levelDone(CUR) && levelOpen(CUR + 1)) CUR = CUR + 1; }
const LV = LEVELS[CUR - 1];
const CITIES = LV.cities, ERA_LABELS = LV.labels, LANDMARKS = LV.landmarks;
function unlockedIndex() { let i = 0; while (i < CITIES.length - 1 && statusOf(CITIES[i].id) === 'done') i++; return i; }
function cityLocked(idx) { if (TEACHER) return false; return idx > unlockedIndex(); }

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
const TH = THEMES[CUR] || {};
scene.background = new THREE.Color(TH.sky ?? 0x0e2a40);
scene.fog = new THREE.Fog(TH.sky ?? 0x0e2a40, TH.fogNear ?? 90, TH.fogFar ?? 240);
const camera = new THREE.PerspectiveCamera(42, innerWidth / innerHeight, 0.5, 600);
addEventListener('resize', () => { camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); });
scene.add(new THREE.HemisphereLight(...(TH.hemi || [0xe8f4ff, 0x30404a, 1.3])));
const sun = new THREE.DirectionalLight(...(TH.sun || [0xfff2d6, 2.2])); sun.position.set(-60, 120, 80); sun.castShadow = !lowGfx;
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
const m4 = new THREE.Matrix4(), col = new THREE.Color(), tintCol = new THREE.Color(TH.tint ?? 0xffffff);
const heights = {};
cells.forEach(([r, c], i) => {
  const lon = MASK.lon0 + (c + 0.5) * STEP, lat = MASK.lat1 - (r + 0.5) * STEP;
  const [hex, h] = biome(lon, lat);
  const hh = 0.6 * h * (0.9 + noise(c / 4, r / 4) * 0.25);
  m4.makeScale(1, hh, 1); m4.setPosition(c - COLS / 2 + 0.5, hh / 2, r - ROWS / 2 + 0.5);
  land.setMatrixAt(i, m4); col.setHex(hex); if (TH.tint != null) col.lerp(tintCol, TH.tintK); land.setColorAt(i, col); heights[r + ',' + c] = hh;
});
land.castShadow = true; land.receiveShadow = true; scene.add(land);
// ocean baseplate
const sea = studTexture(...(TH.sea || ['#2d6f9a', '#3a7fab', '#245c80']), 8); sea.repeat.set(COLS / 4, ROWS / 4);
const ocean = new THREE.Mesh(new THREE.PlaneGeometry(COLS + 40, ROWS + 30), new THREE.MeshStandardMaterial({ map: sea, roughness: 0.4, metalness: 0.1 }));
ocean.rotation.x = -Math.PI / 2; ocean.position.y = 0.02; ocean.receiveShadow = true; scene.add(ocean);
const frame = new THREE.Mesh(new THREE.BoxGeometry(COLS + 44, 1.2, ROWS + 34), mat(TH.frame ?? 0x5a3a1a)); frame.position.y = -0.62; scene.add(frame);
// era props (routes, ships, banners, smoke) for this level's theme
const groundY = (lon, lat) => { const [x, z] = toXZ(lon, lat); return heights[Math.floor(z + ROWS / 2) + ',' + Math.floor(x + COLS / 2)] || 0; };
const themeUps = buildThemeProps(CUR, { scene, toXZ, groundY, lowGfx });

// era labels
for (const [txt, lon, lat] of ERA_LABELS) {
  const [x, z] = toXZ(lon, lat);
  const s = label(txt, { bg: TH.labelBg || 'rgba(255,244,214,0.88)', color: TH.labelColor || '#3a2510', size: 44 });
  s.scale.multiplyScalar(3.4); s.position.set(x, 4.5, z); s.material.depthTest = true; s.material.opacity = 0.9; s.renderOrder = 1; scene.add(s);
}

// ---------- Landmarks of the era ----------
const M = (c, o) => mat(c, o);
const bx = (w, h, d, c, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), M(c)); m.position.set(x, y + h / 2, z); m.castShadow = true; return m; };
const cyl = (r1, r2, h, c, x = 0, y = 0, z = 0, seg = 12) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, seg), M(c)); m.position.set(x, y + h / 2, z); m.castShadow = true; return m; };
const cone = (r, h, c, x = 0, y = 0, z = 0, seg = 12) => { const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, seg), M(c)); m.position.set(x, y + h / 2, z); m.castShadow = true; return m; };
const domeM = (r, c, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), M(c)); m.position.set(x, y, z); m.castShadow = true; return m; };
const BUILD = {
  container() { const g = new THREE.Group(); g.add(bx(3.2, 0.5, 1.1, 0x2a3a4a)); const C = [0xc8281c, 0x2a6ab8, 0xe8a020, 0x2f8a4a, 0xe8e8e8, 0x7a3a8a]; let k = 0; for (let y = 0; y < 2; y++) for (let x = 0; x < 4; x++) g.add(bx(0.62, 0.4, 0.9, C[k++ % C.length], -1.05 + x * 0.68, 0.5 + y * 0.42, 0)); g.add(bx(0.4, 0.9, 0.8, 0xe8e8e8, 1.35, 0.5, 0)); return g; },
  reactor() { const g = new THREE.Group(); g.add(bx(2.2, 1.0, 1.4, 0xb8b8b0)); g.add(cyl(0.18, 0.22, 2.6, 0xd8d0c8, 0.6, 1.0, 0, 10)); g.add(bx(0.4, 0.12, 0.4, 0xc8281c, 0.6, 3.5, 0)); for (let i = 0; i < 3; i++) g.add(bx(0.5, 0.2, 0.05, 0x4a4a50, -0.6 + i * 0.4, 0.5, 0.71)); return g; },
  rocket() { const g = new THREE.Group(); g.add(cyl(0.3, 0.35, 2.6, 0xe8e8ea, 0, 0, 0, 12)); g.add(cone(0.32, 0.7, 0xc8281c, 0, 2.6, 0, 12)); for (let i = 0; i < 4; i++) { const f = bx(0.06, 0.6, 0.5, 0x8a8a90, Math.cos(i * Math.PI / 2) * 0.35, 0, Math.sin(i * Math.PI / 2) * 0.35); f.rotation.y = i * Math.PI / 2; g.add(f); } g.add(bx(1.6, 0.2, 1.6, 0x5a5a60, 0, 0, 0)); return g; },
  steamengine() { const g = new THREE.Group(); g.add(bx(2.2, 0.3, 1.2, 0x6a5a4a)); g.add(cyl(0.35, 0.35, 1.4, 0x5a5a60, -0.6, 0.3, 0, 12)); g.add(bx(2.0, 0.15, 0.2, 0x3a2a1a, 0, 1.8, 0)); g.add(cyl(0.06, 0.06, 1.5, 0x3a2a1a, 0, 0.3, 0, 6)); const w = cyl(0.7, 0.7, 0.12, 0x3a3a40, 0.7, 0.9, 0, 16); w.rotation.x = Math.PI / 2; g.add(w); g.add(cyl(0.15, 0.2, 2.4, 0xa8583a, -0.9, 0.3, -0.4, 8)); return g; },
  bell() { const g = new THREE.Group(); g.add(bx(1.6, 1.6, 1.4, 0xe8d8b8)); g.add(bx(0.8, 1.6, 0.8, 0xe8d8b8, 0, 1.6, 0)); g.add(cone(0.35, 0.45, 0xb8902a, 0, 2.2, 0.41, 12)); g.add(cone(0.55, 0.5, 0xa8583a, 0, 3.2, 0, 4)); return g; },
  locomotive() { const g = new THREE.Group(); g.add(bx(0.8, 0.12, 2.6, 0x6a6a70)); const b = cyl(0.35, 0.35, 1.4, 0x2a4a2a, 0, 0.6, 0.3, 12); b.rotation.x = Math.PI / 2; g.add(b); g.add(cyl(0.1, 0.14, 0.7, 0x1b1b1b, 0, 0.85, 0.85, 8)); g.add(bx(0.8, 0.8, 0.6, 0x5a3a22, 0, 0.2, -0.7)); for (const z of [-0.8, 0.1, 0.9]) for (const x of [-0.42, 0.42]) { const w = cyl(0.25, 0.25, 0.08, 0xa8281c, x, 0.25, z, 12); w.rotation.z = Math.PI / 2; g.add(w); } return g; },
  palace() { const g = new THREE.Group(); g.add(bx(3, 1.2, 1.2, 0xe8dcc0)); g.add(bx(1, 1.6, 1.3, 0xe8dcc0, 0, 0, 0)); g.add(cone(0.7, 0.6, 0x5a7a6a, 0, 1.6, 0, 4)); for (let i = 0; i < 6; i++) g.add(bx(0.12, 0.9, 0.12, 0xf5f0e0, -1.25 + i * 0.5, 0.1, 0.65)); return g; },
  crown() { const g = new THREE.Group(); g.add(cyl(0.8, 0.8, 0.5, 0xd4a017, 0, 0, 0, 16)); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; g.add(cone(0.16, 0.45, 0xd4a017, Math.cos(a) * 0.72, 0.5, Math.sin(a) * 0.72, 6)); } g.add(cyl(0.15, 0.15, 0.15, 0x2f8a4a, 0, 0.6, 0, 8)); return g; },
  column() { const g = new THREE.Group(); g.add(bx(1.2, 0.3, 1.2, 0xd8d0c0)); g.add(cyl(0.3, 0.35, 2.6, 0xe8e0d0, 0, 0.3, 0, 12)); g.add(bx(0.8, 0.25, 0.8, 0xd8d0c0, 0, 2.9)); g.add(bx(0.06, 0.8, 0.06, 0x3a2a1a, 0, 3.15)); g.add(bx(0.5, 0.35, 0.03, 0x2f8a4a, 0.28, 3.6)); return g; },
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
  bibikhanym() { const g = new THREE.Group(); g.add(bx(2.6, 1.0, 2.0, 0xd8c8a8)); g.add(bx(1.0, 2.0, 0.4, 0x2e7ab8, 0, 0, 1.0)); const d = domeM(0.75, 0x2e9ad8, 0, 1.2, -0.3); d.scale.y = 1.3; g.add(d); for (const x of [-1.2, 1.2]) g.add(cyl(0.18, 0.22, 2.4, 0xd8c8a8, x, 0, 1.0, 10)); return g; },
  silvertree() { const g = new THREE.Group(); g.add(cyl(0.9, 1.0, 0.3, 0x8a7a6a)); g.add(cyl(0.12, 0.18, 2.0, 0xc8ccd4, 0, 0.3, 0, 8)); for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2; const b = bx(0.08, 0.08, 0.9, 0xc8ccd4, Math.cos(a) * 0.4, 1.9, Math.sin(a) * 0.4); b.rotation.y = -a; g.add(b); } g.add(domeM(0.5, 0xc8ccd4, 0, 2.3, 0)); const ang = bx(0.2, 0.35, 0.2, 0xd4a017, 0, 2.75, 0); g.add(ang); return g; },
  treasureship() { const g = new THREE.Group(); g.add(bx(1.0, 0.5, 3.4, 0x6b4423)); g.add(bx(1.1, 0.4, 0.8, 0x8a5a2b, 0, 0.5, -1.2)); for (const z of [-0.8, 0.2, 1.1]) { g.add(bx(0.06, 1.8, 0.06, 0x3a2a1a, 0, 0.5, z)); g.add(bx(0.9, 0.9, 0.04, 0xb8402a, 0, 1.2, z)); } return g; },
  caravanserai() { const g = new THREE.Group(); g.add(bx(2.4, 0.8, 0.3, 0xd2b48c, 0, 0, -1.05)); g.add(bx(2.4, 0.8, 0.3, 0xd2b48c, 0, 0, 1.05)); g.add(bx(0.3, 0.8, 2.4, 0xd2b48c, -1.05, 0, 0)); g.add(bx(0.3, 0.8, 0.8, 0xd2b48c, 1.05, 0, -0.8)); g.add(bx(0.3, 0.8, 0.8, 0xd2b48c, 1.05, 0, 0.8)); g.add(bx(0.5, 1.2, 1.0, 0xc8a478, 1.2, 0, 0)); g.add(bx(0.5, 0.45, 0.25, 0xc8a06a, 0, 0, 0)); return g; },
  sultanhassan() { const g = new THREE.Group(); g.add(bx(2.4, 1.6, 1.6, 0xd8c4a0)); const d = domeM(0.6, 0x9aa7ad, 0.4, 1.6, 0); d.scale.y = 1.2; g.add(d); g.add(cyl(0.14, 0.18, 2.8, 0xd8c4a0, -0.9, 0, 0.6, 8)); g.add(cone(0.16, 0.4, 0xd8c4a0, -0.9, 2.8, 0.6, 8)); return g; },
  stmarks() { const g = new THREE.Group(); g.add(bx(2.4, 1.0, 1.8, 0xe0cfb0)); for (const [x, z] of [[0, 0], [-0.75, 0], [0.75, 0], [0, -0.6], [0, 0.6]]) { const d = domeM(0.38, 0x8a9aa0, x, 1.0, z); d.scale.y = 1.3; g.add(d); } g.add(cyl(0.18, 0.18, 2.6, 0xa85a3a, 1.6, 0, 0.6, 4)); g.add(cone(0.2, 0.5, 0x6a8a6a, 1.6, 2.6, 0.6, 4)); return g; },
  caffa() { const g = new THREE.Group(); for (let i = 0; i < 4; i++) g.add(bx(0.5, 1.2, 0.5, 0xb8ab94, Math.cos(i * 1.57) * 1.0, 0, Math.sin(i * 1.57) * 1.0)); g.add(bx(2.0, 0.6, 0.2, 0xb8ab94, 0, 0, 1.0)); g.add(bx(2.0, 0.6, 0.2, 0xb8ab94, 0, 0, -1.0)); g.add(bx(0.2, 0.6, 2.0, 0xb8ab94, 1.0, 0, 0)); g.add(bx(0.2, 0.6, 2.0, 0xb8ab94, -1.0, 0, 0)); g.add(bx(0.05, 0.5, 0.35, 0xa8281c, 0, 1.2, 1.0)); return g; },
  goldentemple() { const g = new THREE.Group(); g.add(bx(3.0, 0.08, 3.0, 0x4f8fb0)); g.add(bx(1.0, 0.8, 1.0, 0xd4a017, 0, 0.08, 0)); g.add(domeM(0.4, 0xffd65c, 0, 0.9, 0)); g.add(bx(0.3, 0.1, 1.0, 0xe8e2d0, 0, 0.08, 1.0)); return g; },
  greatwall() { const g = new THREE.Group(); for (let i = 0; i < 6; i++) { const s = bx(0.9, 0.5, 0.4, 0x9a8a7a, -2.2 + i * 0.85, 0.2 * Math.sin(i), 0); s.rotation.y = 0.3 * Math.sin(i * 1.3); g.add(s); } for (const x of [-2.2, 0.3, 2.0]) g.add(bx(0.55, 0.9, 0.55, 0x8a7a6a, x, 0, 0)); return g; },
  stbasil() { const g = new THREE.Group(); g.add(bx(1.8, 0.8, 1.8, 0xb8402a)); const cols = [0xd8402a, 0x2f8a4a, 0x2e6fb5, 0xd4a017, 0x2f8a4a]; [[0, 0, 1.6], [-0.6, -0.6, 1.1], [0.6, -0.6, 1.1], [-0.6, 0.6, 1.1], [0.6, 0.6, 1.1]].forEach(([x, z, h], i) => { g.add(cyl(0.18, 0.2, h, 0xe8dcc0, x, 0.8, z, 8)); const d = domeM(0.3, cols[i], x, 0.8 + h, z); d.scale.y = 1.6; g.add(d); }); return g; },
  wittenberg() { const g = new THREE.Group(); g.add(bx(1.4, 1.4, 2.2, 0xe0d8c8)); g.add(cyl(0.4, 0.45, 2.6, 0xe0d8c8, 0, 0, -1.3, 10)); g.add(cone(0.45, 0.8, 0x4a6a8a, 0, 2.6, -1.3)); g.add(bx(0.5, 0.8, 0.06, 0x5a3a22, 0, 0, 1.12)); g.add(bx(0.25, 0.3, 0.02, 0xf5f0e0, 0, 0.35, 1.16)); return g; },
  timbuktu2() { const g = new THREE.Group(); g.add(bx(1.8, 0.9, 1.4, 0xc8955a)); g.add(bx(0.6, 1.8, 0.6, 0xc8955a, 0.5, 0, 0)); for (let i = 0; i < 4; i++) g.add(bx(0.7, 0.06, 0.06, 0x6b4423, 0.5, 0.4 + i * 0.4, 0)); return g; },
  chaldiran() { const g = new THREE.Group(); g.add(bx(0.8, 0.3, 0.5, 0x5a3a22)); g.add(cyl(0.12, 0.15, 1.2, 0x3a3a3a, 0, 0.35, 0, 8).rotateZ(1.3)); for (const x of [-0.4, 0.4]) { const w = cyl(0.3, 0.3, 0.08, 0x6b4423, x, 0.2, 0.3, 12); w.rotation.x = Math.PI / 2; g.add(w); } g.add(bx(0.05, 1.0, 0.05, 0x5a3a22, -1, 0, -0.6)); g.add(bx(0.5, 0.3, 0.02, 0xa8281c, -0.75, 0.7, -0.6)); return g; },
  caravel() { const g = new THREE.Group(); g.add(bx(0.8, 0.45, 2.6, 0x6b4423)); g.add(bx(0.06, 1.8, 0.06, 0x3a2a1a, 0, 0.45, 0.2)); const s = new THREE.Mesh(new THREE.ConeGeometry(0.7, 1.4, 3), M(0xf2ede0)); s.rotation.z = Math.PI / 2; s.scale.set(1, 0.1, 1); s.position.set(0, 1.4, 0.2); g.add(s); g.add(bx(0.4, 0.4, 0.04, 0xa8281c, 0, 1.6, -0.3)); return g; },
  galleon() { const g = new THREE.Group(); g.add(bx(1.0, 0.6, 3.2, 0x5a3a22)); g.add(bx(1.0, 0.6, 0.8, 0x6b4423, 0, 0.6, -1.2)); for (const z of [-0.6, 0.5, 1.3]) { g.add(bx(0.06, 2, 0.06, 0x3a2a1a, 0, 0.6, z)); g.add(bx(1.0, 0.7, 0.04, 0xf2ede0, 0, 1.4, z)); } g.add(bx(0.3, 0.2, 0.02, 0xd4a017, 0, 2.5, -0.6)); return g; },
  capetown() { const g = new THREE.Group(); g.add(bx(2.4, 0.3, 1.6, 0x7a7a6a)); g.add(bx(1.2, 0.8, 0.8, 0xe8e0d0, 0, 0.3, 0)); g.add(bx(0.06, 1.2, 0.06, 0x3a2a1a, 0.8, 0.3, 0.5)); g.add(bx(0.5, 0.3, 0.02, 0xe07a2a, 1.05, 1.2, 0.5)); return g; },
  sugarmill() { const g = new THREE.Group(); g.add(bx(1.6, 0.8, 1.2, 0xd8c8a8)); g.add(cyl(0.2, 0.25, 1.8, 0xa84a2a, 0.6, 0, 0.4, 8)); const w = cyl(0.6, 0.6, 0.15, 0x6b4423, -1, 0.6, 0, 12); w.rotation.z = Math.PI / 2; g.add(w); for (let i = 0; i < 5; i++) g.add(bx(0.1, 0.9, 0.1, 0x6aa84a, -0.6 + i * 0.3, 0, -1)); return g; },
  jamestown() { const g = new THREE.Group(); for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2; const w = bx(1.6, 0.6, 0.1, 0x6b4423, Math.cos(a) * 0.5, 0, Math.sin(a) * 0.5); w.rotation.y = -a + Math.PI / 2; g.add(w); } g.add(bx(0.5, 0.5, 0.5, 0xc8b89a, 0, 0, 0)); g.add(bx(0.04, 1.2, 0.04, 0x3a2a1a, 0, 0.5, 0)); g.add(bx(0.4, 0.25, 0.02, 0xa8281c, 0.2, 1.4, 0)); return g; },
  batavia() { const g = new THREE.Group(); g.add(bx(1.8, 1.0, 1.4, 0xb85a3a)); const r = cone(1.0, 0.8, 0xa8402a, 0, 1.0, 0, 4); r.rotation.y = Math.PI / 4; g.add(r); g.add(bx(0.04, 1.0, 0.04, 0x3a2a1a, 0.9, 1.0, 0.7)); g.add(bx(0.4, 0.25, 0.02, 0xe07a2a, 1.1, 1.8, 0.7)); return g; },
  canal() { const g = new THREE.Group(); g.add(bx(1.0, 0.5, 4, 0xd9bd84, -1.1)); g.add(bx(1.0, 0.5, 4, 0xd9bd84, 1.1)); const w = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.05, 4), M(0x2e7ab0)); w.position.y = 0.2; g.add(w); g.add(bx(0.5, 0.35, 1.4, 0x1b1b1b, 0, 0.2, 0.3)); g.add(cyl(0.1, 0.12, 0.6, 0xa8281c, 0, 0.55, 0.5, 8)); return g; },
  kilwa() { const g = new THREE.Group(); g.add(bx(2.4, 0.7, 1.8, 0xe8e2d0)); for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) g.add(domeM(0.25, 0xf2efe6, -0.7 + i * 0.7, 0.7, -0.4 + j * 0.8)); return g; },
};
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
if (prof) startTracking('map');
let hero = null;
const astro = makeAstro(); astro.scale.setScalar(3); scene.add(astro);
function placeHero() {
  if (hero) scene.remove(hero);
  const p = loadJSON(PROFILE_KEY);
  hero = makeFigure(dress(p ? p.look : {}));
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
    <p class="cc-place">${c.place} · ${c.topic}</p><p>${c.blurb}</p>${MEANWHILE[c.id] ? `<div class="meanwhile"><h4>🌍 Meanwhile, around the world</h4><ul>${MEANWHILE[c.id].map(([w, t]) => `<li><b>${w}:</b> ${t}</li>`).join('')}</ul></div>` : ''}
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
  $('lvl-strip').innerHTML = LEVELS.map(l => { const open = levelOpen(l.n) && l.cities.some(c => c.built); return `<div class="lv${l.n === CUR ? ' cur' : open ? ' open' : ' lock'}" data-n="${l.n}" title="Level ${l.n}: ${l.title}${open ? '' : ' (locked)'}"><b>${levelDone(l.n) ? '✓' : l.n}</b><span>${l.title}</span></div>`; }).join('');
  document.querySelectorAll('#lvl-strip .lv.open').forEach(el => el.onclick = () => { sfx.click(); location.href = location.pathname + '?map=1&level=' + el.dataset.n + (TEACHER ? '&teacher=1' : ''); });
  $('map-title').innerHTML = `<b>Level ${CUR} · ${LV.title}</b><small>${LV.years} · Cities complete: ${doneCount} / ${CITIES.length}</small>`;
}
function showMapHUD() {
  mode = 'map';
  $('title').classList.add('hidden');
  $('map-hud').classList.remove('hidden');
  levelStrip();
  $('mm-ctx').classList.toggle('hidden', !BUILDER[CUR] || !(TEACHER || CITIES.every(c => statusOf(c.id) === 'done')));
  const next = CITIES[unlockedIndex()];
  const allDone = CITIES.every(c => statusOf(c.id) === 'done');
  $('map-hint').innerHTML = allDone ? `Level ${CUR} complete! Revisit any city, or click a landmark.${levelOpen(CUR + 1) && LEVELS[CUR] && LEVELS[CUR].cities.some(c => c.built) ? ` Level ${CUR + 1} is open: click it in the strip above.` : CUR === LEVELS.length ? ' You have finished the whole journey!' : ' The next level is coming soon.'}` : `Drag to move · scroll to zoom · click a glowing pin or a landmark. Next stop: <b>${next.name}</b>`;
  playMusic('audio/music/theme.mp3', { volume: 0.14 });
  const [x, z] = toXZ(next.lon, next.lat); view.tx = x; view.tz = z + 6; view.tdist = 70;
  if (CUR > 1 && !localStorage.getItem('ageofap.levelSeen.' + CUR)) { localStorage.setItem('ageofap.levelSeen.' + CUR, '1'); setTimeout(() => levelCard(CUR), 600); }
}

// ---------- Creator (character) ----------
async function creator(editing = false) {
  const p = loadJSON(PROFILE_KEY);
  const r = await openCreator({ openModal, closeModal, editing, name: editing && p ? p.name : '', look: editing && p ? p.look : null, cls: (p && p.cls) || pendingClass(), askClass: !!trackingUrl() });
  if (r) { localStorage.setItem(PROFILE_KEY, JSON.stringify(r)); localStorage.removeItem('ageofap.pendingClass'); if (!editing) { startTracking('map'); track('new_game'); } }
  return r;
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
    unlock(); playMusic('audio/music/theme.mp3', { volume: 0.2, fade: 800, loop: true }); wireCineMusic();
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
const shuffleA = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// ---------- Context Builder (end of level): AP contextualization practice ----------
function contextBuilder(n = CUR) {
  const B = BUILDER[n]; if (!B) return;
  const prevMode = mode; mode = 'modal'; sfx.quest();
  const cards = shuffleA(B.cards), links = shuffleA(B.links);
  let tries = 0, firstScore = null; const sel = new Set(), locked = new Set();
  const done = () => { closeModal(); mode = prevMode === 'modal' ? 'map' : prevMode; };
  const step1 = () => {
    openModal(`<div class="cb-wrap"><div class="lc-num">LEVEL ${n} · CONTEXT BUILDER</div><h2>Build the context</h2>
      <p>On the AP exam, you earn a point for describing the <b>broader historical context</b> of a prompt: big developments from <b>before or during</b> the period that help explain it.</p>
      <div class="cb-prompt">Prompt: ${B.prompt}</div>
      <div class="cb-step">Step 1 of 3 · Pick the 3 cards that give the best context</div>
      <div class="cb-cards">${cards.map((c, i) => `<button class="cb-card${locked.has(i) ? ' ok' : ''}" data-i="${i}" ${locked.has(i) ? 'disabled' : ''}>${c.t}${locked.has(i) ? `<small>${KIND_WHY.good}</small>` : ''}</button>`).join('')}</div>
      <p id="cbMsg" style="min-height:20px"></p>
      <div class="modal-actions"><button class="big secondary" id="cbClose">Close</button><button class="big" id="cbCheck">Check my 3 cards</button></div></div>`);
    $('modal-card').classList.add('wide');
    sel.clear(); locked.forEach(i => sel.add(i));
    document.querySelectorAll('.cb-card').forEach(b => b.onclick = () => {
      const i = +b.dataset.i; if (locked.has(i)) return;
      if (sel.has(i)) sel.delete(i); else if (sel.size < 3) sel.add(i); else { $('cbMsg').textContent = 'You can only pick 3. Click a card again to unpick it.'; return; }
      b.classList.toggle('sel', sel.has(i)); sfx.click();
    });
    $('cbClose').onclick = () => { sfx.click(); done(); };
    $('cbCheck').onclick = () => {
      if (sel.size < 3) { $('cbMsg').textContent = 'Pick 3 cards first.'; return; }
      tries++; let good = 0;
      document.querySelectorAll('.cb-card').forEach(b => {
        const i = +b.dataset.i; if (!sel.has(i)) return; const k = cards[i].k;
        b.classList.remove('sel'); b.classList.add(k === 'good' ? 'ok' : 'bad'); b.disabled = true;
        b.insertAdjacentHTML('beforeend', `<small>${KIND_WHY[k]}</small>`);
        if (k === 'good') { good++; locked.add(i); }
      });
      if (firstScore === null) firstScore = good;
      if (good === 3) { sfx.right(); $('cbMsg').innerHTML = '<b>All three are strong context.</b>'; $('cbCheck').textContent = 'Next step ▸'; $('cbCheck').onclick = () => { sfx.click(); step2(); }; }
      else { sfx.wrong(); $('cbMsg').innerHTML = `<b>${good} of 3</b> are good context. Read why the others miss, then try again.`; $('cbCheck').textContent = 'Try again'; $('cbCheck').onclick = () => { sfx.click(); step1(); }; }
    };
  };
  let linkTries = 0;
  const step2 = () => {
    openModal(`<div class="cb-wrap"><div class="lc-num">LEVEL ${n} · CONTEXT BUILDER</div><h2>Connect it to the prompt</h2>
      <div class="cb-prompt">Prompt: ${B.prompt}</div>
      <p>Context only earns the point if it is <b>connected to the prompt</b>. Pick the sentence that makes that link best.</p>
      <div class="cb-step">Step 2 of 3 · Choose the linking sentence</div>
      <div class="cb-cards" style="grid-template-columns:1fr">${links.map((l, i) => `<button class="cb-card" data-i="${i}">${l.t}</button>`).join('')}</div>
      <p id="cbMsg" style="min-height:20px"></p>
      <div class="modal-actions"><button class="big secondary" id="cbClose">Close</button></div></div>`);
    $('modal-card').classList.add('wide');
    $('cbClose').onclick = () => { sfx.click(); done(); };
    document.querySelectorAll('.cb-card').forEach(b => b.onclick = () => {
      const l = links[+b.dataset.i]; linkTries++;
      if (l.ok) { sfx.right(); b.classList.add('ok'); document.querySelectorAll('.cb-card').forEach(x => x.disabled = true); setTimeout(() => step3(l.t), 900); }
      else { sfx.wrong(); b.classList.add('bad'); b.disabled = true; b.insertAdjacentHTML('beforeend', `<small>${l.why}</small>`); }
    });
  };
  const step3 = linkT => {
    const goods = cards.filter(c => c.k === 'good').map(c => c.t);
    const para = goods.join(' ') + ' ' + linkT;
    const score = Math.max(0, (firstScore || 0) + (linkTries === 1 ? 1 : 0));
    const stars = score >= 4 ? 3 : score >= 3 ? 2 : 1;
    track('context', { level: n, stars });
    try { const old = JSON.parse(localStorage.getItem('ageofap.ctx.' + n) || 'null'); if (!old || old.stars < stars) localStorage.setItem('ageofap.ctx.' + n, JSON.stringify({ stars, text: para })); } catch (e) {}
    sfx.quest();
    openModal(`<div class="cb-wrap"><div class="lc-num">LEVEL ${n} · CONTEXT BUILDER</div><h2>Your context paragraph</h2>
      <div class="cb-prompt">Prompt: ${B.prompt}</div>
      <p class="cb-score"><span class="stars" style="color:#d4a017;font-size:22px">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</span> First try: ${firstScore} of 3 cards, linking sentence ${linkTries === 1 ? 'first time' : 'after ' + linkTries + ' tries'}.</p>
      <div class="cb-step">Step 3 of 3 · Make it yours</div>
      <p>Here is your paragraph. Now <b>rewrite it in your own words</b> below: add a specific example you saw in this level (a city, a person, a date). Then copy it for your teacher.</p>
      <textarea class="cb-para" id="cbPara">${para}</textarea>
      <div class="modal-astro"><div class="astro-icon"></div><div><b>Astro:</b> Context first, then your argument. It's like arriving in a city: you check what century it is before you start talking.</div></div>
      <div class="modal-actions"><button class="big secondary" id="cbCopy">Copy paragraph</button><button class="big" id="cbDone">Done</button></div></div>`);
    $('modal-card').classList.add('wide');
    $('cbCopy').onclick = async () => { const t = $('cbPara'); try { await navigator.clipboard.writeText(t.value); } catch (e) { t.select(); document.execCommand('copy'); } toast('Paragraph copied'); try { const o = JSON.parse(localStorage.getItem('ageofap.ctx.' + n)); o.text = t.value; localStorage.setItem('ageofap.ctx.' + n, JSON.stringify(o)); } catch (e) {} };
    $('cbDone').onclick = () => { sfx.click(); done(); };
  };
  step1();
}
function levelCard(n = 1) {
  const L = LEVELS[n - 1];
  return new Promise(res => {
    const prevMode = mode; mode = 'modal';
    openModal(`<div class="level-card"><div class="lc-num">LEVEL ${n}</div><h2>${L.title}</h2><p class="lc-years">${L.years}</p>
      <p>${L.intro || ''}</p>
      <p>Visit ${L.cities.length} cities. <b>Cities unlock one at a time</b>: finish a city to open the next.</p>
      ${BRIDGE[n] ? `<div class="meanwhile"><h4>🔗 Bridge from Level ${n - 1}</h4><p style="margin:2px 0 4px"><b>${BRIDGE[n].q}</b></p><div class="bridge-opts">${shuffleA(BRIDGE[n].options).map(o => `<button class="gbtn" data-ok="${o.ok ? 1 : 0}">${o.t}</button>`).join('')}</div><div id="brFb"></div></div>` : ''}
      <div class="modal-astro"><div class="astro-icon"></div><div><b>Astro:</b> ${L.introAstro || ''}</div></div>
      <div class="modal-actions"><button class="big" id="lcOk">Open the map ▸</button></div></div>`);
    document.querySelectorAll('.bridge-opts button').forEach(b => b.onclick = () => {
      const ok = b.dataset.ok === '1';
      if (ok) { sfx.right(); document.querySelectorAll('.bridge-opts button').forEach(x => { x.disabled = true; if (x.dataset.ok === '1') x.style.background = '#cfeed6'; }); $('brFb').innerHTML = `<p style="margin:4px 0"><b>Right.</b> ${BRIDGE[n].why}</p>`; }
      else { sfx.wrong(); b.disabled = true; b.style.background = '#f6d6cf'; $('brFb').innerHTML = '<p style="margin:4px 0">Not quite. Think about how the last level ended, and try again.</p>'; }
    });
    $('lcOk').onclick = () => { sfx.click(); closeModal(); mode = prevMode === 'modal' ? 'map' : prevMode; res(); };
  });
}

// ---------- Title screen ----------
const hasProfile = !!prof;
$('btn-continue').classList.toggle('hidden', !hasProfile);
$('btn-new').textContent = hasProfile ? 'New game' : 'Start';
$('btn-city').classList.add('hidden');
$('title-city').textContent = hasProfile ? `Welcome back, ${prof.name}` : 'Nine levels · c. 1200 to the present';
$('btn-new').onclick = async () => {
  sfx.click(); unlock();
  if (hasProfile && !confirm('Start a brand new game? This erases all saved progress on this device.')) return;
  if (hasProfile) { const keepCls = prof && prof.cls; Object.keys(localStorage).filter(k => k.startsWith('ageofap.') && k !== GFX_KEY && !k.startsWith('ageofap.music') && !k.startsWith('ageofap.sfx') && !['ageofap.trackUrl', 'ageofap.device', 'ageofap.trackQueue'].includes(k)).forEach(k => localStorage.removeItem(k)); if (keepCls) localStorage.setItem('ageofap.pendingClass', keepCls); }
  $('title').classList.add('hidden');
  playMusic('audio/music/theme.mp3', { volume: 0.14 });
  await creator();
  placeHero();
  await playIntro();
  await levelCard(1);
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
const syncAudio = () => { $('mm-music').classList.toggle('off', !isMusicOn()); $('mm-music').textContent = isMusicOn() ? '♪ Music: on' : '♪ Music: OFF'; $('mm-sound').textContent = isSfxOn() ? 'Sound: on' : 'Sound: off'; };
$('mm-music').onclick = () => { unlock(); setMusic(!isMusicOn()); syncAudio(); };
$('mm-sound').onclick = () => { unlock(); setSfx(!isSfxOn()); syncAudio(); };
$('mm-ctx').onclick = () => { sfx.click(); contextBuilder(CUR); };
syncAudio();
$('mm-menu').onclick = () => {
  const all = { profile: loadJSON(PROFILE_KEY), saves: {} };
  for (const c of ALL_CITIES) { const v = loadJSON(saveKeyOf(c.id)); if (v) all.saves[c.id] = v; }
  const code = 'AOAP2-' + btoa(unescape(encodeURIComponent(JSON.stringify(all))));
  openModal(`<h2>Menu</h2><p><b>Your save code.</b> Copy it to continue on another device.</p><textarea class="savecode" readonly id="codeOut">${code}</textarea>
    <div class="modal-actions" style="justify-content:space-between"><button class="big secondary" id="mCopy">Copy code</button><button class="big secondary" id="mEdit">Edit traveller</button>${trackingUrl() && (all.profile || {}).cls ? '<button class="big secondary" id="mBoard">Class leaderboard</button>' : ''}<button class="big secondary" id="mFilm">Replay game intro</button><button class="big secondary" id="mTitle">Title screen</button><button class="big" id="mClose">Back to map</button></div>`);
  $('mCopy').onclick = async () => { const t = $('codeOut'); t.select(); try { await navigator.clipboard.writeText(t.value); } catch (e) { document.execCommand('copy'); } toast('Save code copied'); };
  $('mFilm').onclick = async () => { closeModal(); await playIntro(); showMapHUD(); };
  $('mEdit').onclick = async () => { closeModal(); if (await creator(true)) placeHero(); };
  $('mTitle').onclick = () => { location.href = location.pathname; };
  if ($('mBoard')) $('mBoard').onclick = () => { window.open('leaderboard.html', '_blank'); };
  $('mClose').onclick = closeModal;
};

// direct entry from a city ("Back to map")
if (new URLSearchParams(location.search).get('map') === '1' && hasProfile) { showMapHUD(); const done = new URLSearchParams(location.search).get('done'); if (done) { const c = CITIES.find(x => x.id === done); const nxt = CITIES[unlockedIndex()]; if (CITIES.every(x => statusOf(x.id) === 'done')) setTimeout(levelDoneCard, 900); else if (c && nxt && nxt.id !== done) setTimeout(() => toast(`${c.name} complete! <b>${nxt.name}</b> is now unlocked.`, 4500), 900); } }
function gameDoneCard() {
  const all = ALL_CITIES.filter(c => c.built), stars = all.reduce((a, c) => a + starsOf(c.id), 0), max = all.length * 12;
  const pf = loadJSON(PROFILE_KEY) || {}, name = (pf.name || 'Traveller').replace(/[<>&"]/g, '');
  sfx.quest(); track('game_done', { stars, max });
  openModal(`<div class="level-card"><div class="lc-num">JOURNEY COMPLETE</div><h2>Age of AP</h2><p class="lc-years">c. 1200 to the present · 9 levels · ${all.length} cities</p>
    <p>You travelled from Song Hangzhou in 1200 to the Earth Summit in Rio in 1992. <b>${stars} of ${max} stars</b> earned across the whole journey.</p>
    <p>${LV.done || ''}</p>
    <div class="modal-astro"><div class="astro-icon"></div><div><b>Astro:</b> ${LV.doneAstro || ''} Revisit any city to improve your stars, and try the Context Builder for each level before the exam.</div></div>
    <div class="modal-actions"><button class="big secondary" id="ldCtx">🧭 Context Builder</button><button class="big secondary" id="ldCert">📜 Certificate</button><button class="big" id="ldOk">Back to the map ▸</button></div></div>`);
  $('ldOk').onclick = () => { sfx.click(); closeModal(); };
  $('ldCtx').onclick = () => { sfx.click(); contextBuilder(CUR); };
  $('ldCert').onclick = () => {
    sfx.click();
    const d = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    openModal(`<div class="cert" id="certCard"><div class="cert-in"><div class="lc-num">CERTIFICATE OF COMPLETION</div><h2>${name}</h2>
      <p>has travelled through eight centuries of world history, from Hangzhou in 1200 to Rio de Janeiro in 1992, visiting all ${all.length} cities of <b>Age of AP</b>.</p>
      <p class="cert-stars">${'★'.repeat(Math.max(1, Math.round(stars / max * 5)))}${'☆'.repeat(5 - Math.max(1, Math.round(stars / max * 5)))}<br><small>${stars} of ${max} stars</small></p>
      <p class="cert-sign">Astro, Chief Astrolabe · ${d}</p></div></div>
      <div class="modal-actions"><button class="big secondary" id="certPrint">🖨️ Print</button><button class="big" id="certOk">Close</button></div>`);
    $('certPrint').onclick = () => window.print();
    $('certOk').onclick = () => { sfx.click(); closeModal(); };
  };
}
function levelDoneCard() {
  if (CUR === LEVELS.length) return gameDoneCard();
  const stars = CITIES.reduce((a, c) => a + starsOf(c.id), 0), max = CITIES.length * 12;
  const nextOpen = LEVELS[CUR] && levelOpen(CUR + 1) && LEVELS[CUR].cities.some(c => c.built);
  sfx.quest();
  openModal(`<div class="level-card"><div class="lc-num">LEVEL ${CUR} COMPLETE</div><h2>${LV.title}</h2><p class="lc-years">${LV.years}</p>
    <p>You visited all ${CITIES.length} cities: ${CITIES.map(c => c.name).join(', ')}. <b>${stars} of ${max} stars</b> earned.</p>
    <p>${LV.done || ''}</p>
    <div class="modal-astro"><div class="astro-icon"></div><div><b>Astro:</b> ${LV.doneAstro || ''} ${nextOpen ? '' : `Level ${CUR + 1} is still being built.`} Revisit any city to improve your stars.</div></div>
    <div class="modal-actions"><button class="big secondary" id="ldCtx">🧭 Context Builder</button>${nextOpen ? `<button class="big secondary" id="ldOk">Stay here</button><button class="big" id="ldNext">On to Level ${CUR + 1} ▸</button>` : '<button class="big" id="ldOk">Back to the map ▸</button>'}</div></div>`);
  $('ldOk').onclick = () => { sfx.click(); closeModal(); };
  $('ldCtx').onclick = () => { sfx.click(); contextBuilder(CUR); };
  if ($('ldNext')) $('ldNext').onclick = () => { sfx.portal(); location.href = location.pathname + '?map=1&level=' + (CUR + 1); };
}

// ---------- Loop ----------
const clock = new THREE.Clock();
const ease = x => x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
function loop() {
  const dt = Math.min(clock.getDelta(), 0.05), t = clock.elapsedTime;
  sea.offset.x += dt * 0.01;
  for (const u of themeUps) u(dt, t);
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
window.__map = { contextBuilder, levelCard, cityCard: (i) => cityCard(CITIES[i], i), get mode() { return mode; }, level: CUR, view, showMapHUD, toXZ };
loop();
$('loading').classList.add('hidden');

// music toggle inside the film overlay (also keeps HUD buttons in sync)
function wireCineMusic() {
  const b = document.getElementById('cineMusic'); if (!b) return;
  const lab = () => { b.textContent = isMusicOn() ? '♪ Music: on' : '♪ Music: OFF'; b.classList.toggle('off', !isMusicOn()); };
  b.onclick = () => { unlock(); setMusic(!isMusicOn()); lab(); syncAudio(); };
  lab();
}
