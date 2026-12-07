// Blocky Timbuktu, c. 1330 CE: the Djinguereber Mosque with its wooden torons, the Sankore mosque and
// school, a salt and gold market under a baobab, Mansa Musa's pavilion, a camel camp and the Niger River.
import * as THREE from 'three';
import { mat } from '../characters.js';
import { box, studTexture, cloud } from '../world.js';

const MUD = 0xc4925a, MUD_D = 0xa8784a, MUD_L = 0xd8a86c, WOOD = 0x6b4423;

function torons(g, w, h, d, n, y0 = 0.6) { // wooden beams sticking out of mud walls
  for (let i = 0; i < n; i++) for (let k = 0; k < Math.max(1, Math.floor(h / 1.2)); k++) {
    const x = -w / 2 + (i + 0.5) * (w / n), y = y0 + k * 1.1;
    g.add(box(0.08, 0.08, 0.5, WOOD, x, y, d / 2 + 0.15));
  }
}
function pinnacle(h, color = MUD) { const m = new THREE.Mesh(new THREE.ConeGeometry(0.3, h, 6), mat(color)); m.position.y = h / 2; m.castShadow = true; return m; }
function mudHouse(w = 3.2, d = 3, h = 2.4, color = MUD) {
  const g = new THREE.Group();
  g.add(box(w, h, d, color, 0, h / 2, 0));
  for (let i = 0; i < 4; i++) { const p = pinnacle(0.7, color); p.position.set(-w / 2 + 0.3 + i * (w - 0.6) / 3, h, d / 2 - 0.2); g.add(p); }
  g.add(box(0.9, 1.5, 0.08, 0x4a2a12, 0, 0.75, d / 2 + 0.02));
  for (const x of [-w / 3, w / 3]) g.add(box(0.4, 0.4, 0.06, 0x3a2410, x, h * 0.65, d / 2 + 0.02));
  for (const x of [-w / 2 + 0.15, w / 2 - 0.15]) g.add(box(0.3, h + 0.3, 0.3, MUD_D, x, (h + 0.3) / 2, d / 2 - 0.05));
  torons(g, w, h, d, 3, 1.0);
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
  return g;
}
function baobab(s = 1) {
  const g = new THREE.Group();
  const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.7 * s, 1.1 * s, 4 * s, 10), mat(0x8a7a68)); tr.position.y = 2 * s; g.add(tr);
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; const b = box(0.25 * s, 1.6 * s, 0.25 * s, 0x8a7a68, Math.cos(a) * 0.9 * s, 4.4 * s, Math.sin(a) * 0.9 * s); b.rotation.z = Math.cos(a) * 0.6; b.rotation.x = -Math.sin(a) * 0.6; g.add(b); const l = box(1.2 * s, 0.6 * s, 1.2 * s, 0x6a9a3a, Math.cos(a) * 1.5 * s, 5.2 * s, Math.sin(a) * 1.5 * s); g.add(l); }
  g.traverse(m => { if (m.isMesh) m.castShadow = true; });
  return g;
}
function acacia() {
  const g = new THREE.Group();
  g.add(box(0.2, 2.4, 0.2, 0x5a4030, 0, 1.2, 0));
  const top = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.3, 0.35, 10), mat(0x7a9a3a)); top.position.y = 2.55; g.add(top);
  g.traverse(m => { if (m.isMesh) m.castShadow = true; });
  return g;
}
export function camel(color = 0xc8a06a) {
  const g = new THREE.Group(); const body = new THREE.Group(); g.add(body);
  body.add(box(0.7, 0.6, 1.5, color, 0, 1.45, 0));
  const hump = new THREE.Mesh(new THREE.SphereGeometry(0.42, 10, 8), mat(color)); hump.position.set(0, 1.85, -0.05); hump.scale.set(1, 0.9, 1.1); body.add(hump);
  const neck = box(0.25, 0.9, 0.25, color, 0, 1.75, 0.85); neck.rotation.x = 0.6; body.add(neck);
  body.add(box(0.28, 0.28, 0.55, color, 0, 2.15, 1.2));
  body.add(box(0.8, 0.12, 0.9, 0xa8281c, 0, 2.3, 0)); // saddle blanket
  const legs = [];
  for (const [x, z] of [[-0.22, 0.55], [0.22, 0.55], [-0.22, -0.55], [0.22, -0.55]]) { const l = new THREE.Group(); l.position.set(x, 1.15, z); l.add(box(0.15, 1.15, 0.15, color, 0, -0.57, 0)); g.add(l); legs.push(l); }
  g.traverse(m => { if (m.isMesh) m.castShadow = true; });
  g.userData = { legs, body };
  return g;
}
function saltSlabs() {
  const g = new THREE.Group();
  for (let i = 0; i < 6; i++) g.add(box(1.0, 0.16, 0.45, i % 2 ? 0xf2efe6 : 0xe4ddd0, 0, 0.08 + i * 0.17, (i % 3) * 0.05));
  return g;
}
function tent(color = 0x8a5a3a) {
  const g = new THREE.Group();
  const t = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 2, 1.5, 4, 1, true), mat(color, { side: THREE.DoubleSide })); t.rotation.y = Math.PI / 4; t.scale.z = 0.7; t.position.y = 0.75; g.add(t);
  g.traverse(m => { if (m.isMesh) m.castShadow = true; });
  return g;
}

export function buildTimbuktu(scene, lowGfx = false) {
  const obstacles = [];
  const updaters = [];
  const addObs = (x, z, w, d) => obstacles.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2 });
  const addRect = (x0, x1, z0, z1) => obstacles.push({ minX: x0, maxX: x1, minZ: z0, maxZ: z1 });
  const place = (obj, x, z, rotY = 0, y = 0) => { obj.position.set(x, y, z); obj.rotation.y = rotY; scene.add(obj); return obj; };
  const shadowAll = o => o.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });

  scene.background = new THREE.Color(0xf4dcae);
  scene.fog = new THREE.Fog(0xf2d8a8, 45, 115);
  scene.add(new THREE.HemisphereLight(0xfff0d0, 0xa07a4a, 1.3));
  const sun = new THREE.DirectionalLight(0xffe0a8, 2.7);
  sun.position.set(14, 34, 10); sun.castShadow = !lowGfx; sun.shadow.mapSize.set(2048, 2048);
  const sc = sun.shadow.camera; sc.left = -34; sc.right = 34; sc.top = 34; sc.bottom = -34; sc.near = 1; sc.far = 90;
  sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.03; scene.add(sun);

  const gt = studTexture('#e2c38a', '#ecce96', '#d2b07a'); gt.repeat.set(70, 70);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(140, 140), new THREE.MeshStandardMaterial({ map: gt, roughness: 0.9 }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; ground.name = 'ground'; scene.add(ground);
  const pt = studTexture('#c9a06a', '#d4ab76', '#b8905c');
  const path = (x, z, w, d) => { const t = pt.clone(); t.needsUpdate = true; t.repeat.set(w / 2, d / 2); const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.06, d), new THREE.MeshStandardMaterial({ map: t, roughness: 0.95 })); m.position.set(x, 0.03, z); m.receiveShadow = true; m.name = 'ground'; scene.add(m); };
  path(0, 4, 4, 38); path(-6, 0, 22, 4); path(9, -6, 14, 3); path(0, -14, 3, 10); path(9, 10, 18, 3);

  // ================= Djinguereber Mosque (west) =================
  const dj = new THREE.Group();
  dj.add(box(11, 3.2, 8, MUD, 0, 1.6, 0));
  for (let i = 0; i < 9; i++) { const p = pinnacle(0.9); p.position.set(-5.2 + i * 1.3, 3.2, 3.8); dj.add(p); const q = pinnacle(0.9); q.position.set(-5.2 + i * 1.3, 3.2, -3.8); dj.add(q); }
  for (let i = 0; i < 9; i++) dj.add(box(0.45, 3.6, 0.4, MUD_D, -5.2 + i * 1.3, 1.8, 4.1)); // buttresses
  torons(dj, 11, 3.2, 8, 8, 1.0);
  // pyramidal minaret
  const mn = new THREE.Group();
  for (let i = 0; i < 6; i++) { const s = 3 - i * 0.42; mn.add(box(s, 1.2, s, i % 2 ? MUD : MUD_L, 0, 0.6 + i * 1.2, 0)); for (let k = 0; k < 3; k++) for (const side of [-1, 1]) { mn.add(box(0.07, 0.07, 0.5, WOOD, -s / 2 + (k + 0.5) * s / 3, 0.6 + i * 1.2, side * (s / 2 + 0.15))); mn.add(box(0.5, 0.07, 0.07, WOOD, side * (s / 2 + 0.15), 0.6 + i * 1.2, -s / 2 + (k + 0.5) * s / 3)); } }
  const mt = pinnacle(1.2); mt.position.y = 7.2; mn.add(mt);
  mn.position.set(3.5, 0, 2.2); dj.add(mn);
  const djDoor = box(1.4, 2.2, 0.1, 0x3a2410, -1.5, 1.1, 4.02); dj.add(djDoor);
  shadowAll(dj); place(dj, -15, -10); addObs(-15, -10, 11.4, 8.8); addObs(-11.5, -7.8, 3.2, 3.2);
  // scaffolding of torons for the yearly replastering (crepissage)
  for (let i = 0; i < 4; i++) scene.add(box(0.08, 0.08, 1.2, WOOD, -19 + i * 2, 2.4, -5.4));

  // ================= Sankore mosque and school (north) =================
  const sk = new THREE.Group();
  sk.add(box(8, 2.6, 6, MUD_L, 0, 1.3, 0));
  const skm = new THREE.Group(); for (let i = 0; i < 5; i++) { const s = 2.4 - i * 0.4; skm.add(box(s, 1.1, s, MUD, 0, 0.55 + i * 1.1, 0)); } torons(skm, 2.4, 1, 2.4, 3, 0.55); skm.position.set(-2.4, 0, -1.4); sk.add(skm);
  for (let i = 0; i < 6; i++) { const p = pinnacle(0.7, MUD_L); p.position.set(-3.5 + i * 1.4, 2.6, 2.8); sk.add(p); }
  sk.add(box(1.2, 1.8, 0.1, 0x3a2410, 1.5, 0.9, 3.02));
  shadowAll(sk); place(sk, 3, -22); addObs(3, -22, 8.4, 6.4);
  // shaded reading area with mats and books
  const shade = new THREE.Group(); for (const [x, z] of [[-2, -1], [2, -1], [-2, 1], [2, 1]]) shade.add(box(0.12, 2.2, 0.12, WOOD, x, 1.1, z)); shade.add(box(4.6, 0.1, 2.6, 0xd8c08a, 0, 2.2, 0)); shade.add(box(3.6, 0.04, 1.8, 0xa8281c, 0, 0.03, 0));
  for (let i = 0; i < 6; i++) shade.add(box(0.35, 0.12, 0.25, [0x7a3a1a, 0x2e4a5e, 0x5a3a1a][i % 3], -1.2 + (i % 3) * 1.2, 0.1 + Math.floor(i / 3) * 0.12, 0.5));
  shadowAll(shade); place(shade, -5.5, -17); addObs(-5.5, -17, 4.8, 2.8);

  // ================= Market under the great baobab (center) =================
  const bb = baobab(1.2); place(bb, -4.5, 3); addObs(-4.5, 3, 2.4, 2.4);
  const mk = [[4.5, -2, 'salt'], [4.5, 2.4, 'gold'], [-9, -3.5, 'kola'], [-9, 4, 'cloth'], [9.5, 2, 'salt']];
  for (const [x, z, k] of mk) {
    const g = new THREE.Group(); g.add(box(2.2, 0.05, 1.6, 0xb8905c, 0, 0.03, 0));
    for (const sx of [-1, 1]) for (const sz of [-0.7, 0.7]) g.add(box(0.08, 2, 0.08, WOOD, sx, 1, sz));
    g.add(box(2.4, 0.08, 1.8, [0x2e4a7e, 0xa8281c, 0xd4a017][(x * 3 + z | 0) & 1 ? 0 : 1], 0, 2.02, 0));
    if (k === 'salt') { const s = saltSlabs(); s.position.set(0, 0, 0); g.add(s); }
    if (k === 'gold') { for (let i = 0; i < 5; i++) { const p = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.2, 10), mat(0xe8b400, { metalness: 0.8, roughness: 0.3 })); p.position.set(-0.7 + i * 0.35, 0.12, 0); g.add(p); } g.add(box(0.06, 0.6, 0.06, WOOD, 0.6, 0.3, 0.4)); g.add(box(0.8, 0.04, 0.04, WOOD, 0.6, 0.6, 0.4)); }
    if (k === 'kola') for (let i = 0; i < 8; i++) { const n = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), mat(i % 2 ? 0xc0392b : 0xf0e0b0)); n.position.set(-0.6 + (i % 4) * 0.4, 0.1, -0.2 + Math.floor(i / 4) * 0.4); g.add(n); }
    if (k === 'cloth') for (let i = 0; i < 3; i++) { g.add(box(0.6, 0.3, 0.5, [0x2e4a7e, 0xf5f0e0, 0x5a3a1a][i], -0.7 + i * 0.7, 0.15, 0)); }
    shadowAll(g); place(g, x, z); addObs(x, z, 2.4, 1.8);
  }
  // the griot's stage
  const st = new THREE.Group(); st.add(box(3.4, 0.4, 2.2, MUD_D, 0, 0.2, 0)); st.add(box(3.6, 0.1, 2.4, 0xd4a017, 0, 0.42, 0));
  for (let i = 0; i < 6; i++) { const l = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 8), mat(i % 2 ? 0xff6b9a : 0xffd65c, { emissive: i % 2 ? 0xff6b9a : 0xffd65c, emissiveIntensity: 0.8 })); l.position.set(-1.5 + i * 0.6, 2.4, -1); st.add(l); }
  for (const x of [-1.7, 1.7]) st.add(box(0.1, 2.4, 0.1, WOOD, x, 1.2, -1));
  st.add(box(3.6, 0.05, 0.05, WOOD, 0, 2.4, -1));
  shadowAll(st); place(st, -4.5, 7.8); addObs(-4.5, 7.6, 3.6, 2.2);

  // ================= Mansa Musa's pavilion (east) =================
  const pav = new THREE.Group();
  pav.add(box(8, 0.6, 7, MUD_D, 0, 0.3, 0)); pav.add(box(7, 3, 6, MUD_L, 0, 1.8, -0.4));
  const dome = new THREE.Mesh(new THREE.SphereGeometry(2.4, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat(MUD)); dome.position.y = 3.3; pav.add(dome);
  const fin = new THREE.Mesh(new THREE.SphereGeometry(0.4, 10, 8), mat(0xe8b400, { metalness: 0.8, roughness: 0.25 })); fin.position.y = 5.8; pav.add(fin);
  const bird = box(0.5, 0.3, 0.2, 0xe8b400, 0, 6.3, 0, { metalness: 0.8, roughness: 0.25 }); pav.add(bird); // the golden falcon said to top the royal parasol
  // silk canopy and the royal parasol
  for (const [x, z] of [[-3, 3.2], [3, 3.2], [-3, 1.2], [3, 1.2]]) pav.add(box(0.15, 2.6, 0.15, 0xe8b400, x, 1.9, z, { metalness: 0.6 }));
  pav.add(box(6.4, 0.1, 2.4, 0x7a2a8a, 0, 3.2, 2.2));
  const par = new THREE.Mesh(new THREE.ConeGeometry(1.2, 0.5, 14), mat(0xa8281c)); par.position.set(1.6, 3.0, 2.4); pav.add(par);
  pav.add(box(1.4, 0.7, 0.9, 0xe8b400, 0, 0.95, 1.6, { metalness: 0.7, roughness: 0.3 })); // throne
  shadowAll(pav); place(pav, 18, -6, -Math.PI / 2); addObs(18.4, -6, 6.6, 8.2);
  for (const z of [-10, -2]) { const g = new THREE.Group(); g.add(box(0.1, 2.6, 0.1, WOOD, 0, 1.3, 0)); const f = box(0.04, 0.8, 1.2, 0xe8b400, 0, 2.2, 0.6); g.add(f); place(g, 13.4, z); }

  // ================= Caravan camp (north-east): camels, tents, salt =================
  const camels = [];
  for (let i = 0; i < 5; i++) { const c = camel([0xc8a06a, 0xb08850, 0xdab884][i % 3]); place(c, 15 + (i % 3) * 2.6, -19 - Math.floor(i / 3) * 3.2, 0.6 + i); camels.push(c); addObs(c.position.x, c.position.z, 1.4, 1.4); }
  updaters.push((dt, t) => camels.forEach((c, i) => { c.userData.body.rotation.x = Math.sin(t * 0.8 + i) * 0.03; }));
  for (let i = 0; i < 3; i++) { const tt = tent([0x8a5a3a, 0x6a4a2a, 0x9a6a4a][i]); place(tt, 22, -14 + i * -4.4, 0.3); addObs(22, -14 - i * 4.4, 3, 2.4); }
  for (let i = 0; i < 4; i++) { const s = saltSlabs(); place(s, 12.4 + i * 1.2, -14.5); } addObs(14.2, -14.5, 5, 1);
  // a walking caravan on the horizon
  const line = [];
  for (let i = 0; i < 6; i++) { const c = camel(); c.scale.setScalar(0.9); scene.add(c); line.push(c); }
  updaters.push((dt, t) => line.forEach((c, i) => { const x = ((t * 1.2 + i * 3) % 120) - 60; c.position.set(x, 0, -40); c.rotation.y = Math.PI / 2; c.userData.legs.forEach((l, k) => l.rotation.x = Math.sin(t * 5 + k * 1.6) * 0.35); }));

  // ================= Mud-cloth dyers' yard (south-west) =================
  for (let r = 0; r < 2; r++) { scene.add(box(0.1, 1.8, 0.1, WOOD, -20, 0.9, 14 + r * 3)); scene.add(box(0.1, 1.8, 0.1, WOOD, -12, 0.9, 14 + r * 3)); scene.add(box(8, 0.04, 0.04, 0x5a3a1a, -16, 1.75, 14 + r * 3));
    for (let i = 0; i < 4; i++) { const cl = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.2), new THREE.MeshStandardMaterial({ map: mudClothTex(i + r * 4), side: THREE.DoubleSide })); cl.position.set(-19 + i * 2, 1.1, 14 + r * 3); scene.add(cl); } }
  addRect(-20.2, -11.8, 13.8, 14.2); addRect(-20.2, -11.8, 16.8, 17.2);
  for (let i = 0; i < 3; i++) { const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.3, 0.6, 10), mat(0x5a3a1a)); pot.position.set(-18 + i * 1.6, 0.3, 19.4); scene.add(pot); } addObs(-16.4, 19.4, 4.4, 1);

  // ================= Houses =================
  const houses = [[-6.4, -12.4, 0], [10, -14, 0], [-22, 2, Math.PI / 2], [-14, 4, 0], [11, 7, Math.PI], [16, 6, Math.PI], [21, 6, Math.PI], [-9, 14, Math.PI / 2], [6, 16, -Math.PI / 2], [22, 16, -Math.PI / 2], [-22, -20, 0], [10, -26, 0], [-12, -24, 0]];
  houses.forEach(([x, z, r], i) => { place(mudHouse(3.2, 3, 2.2 + (i % 3) * 0.4, [MUD, MUD_L, MUD_D][i % 3]), x, z, r); addObs(x, z, 3.4, 3.4); });
  for (const [x, z] of [[8, -10], [-24, 10], [25, 0], [-2, -27], [14, 20], [-25, -26], [24, -26]]) { place(acacia(), x, z); addObs(x, z, 0.5, 0.5); }
  place(baobab(0.9), 24, 22); addObs(24, 22, 2, 2);
  // distant dunes
  for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; const r = 46 + (i % 3) * 8; const d = new THREE.Mesh(new THREE.SphereGeometry(10, 12, 8), mat(0xe8c890)); d.scale.set(1.6, 0.35, 1); d.position.set(Math.cos(a) * r, 0, Math.sin(a) * r); scene.add(d); }
  for (let i = 0; i < 4; i++) { const c = cloud(); c.position.set(-60 + Math.random() * 120, 24, -50 + Math.random() * 80); scene.add(c); const sp = 0.4 + Math.random() * 0.4; updaters.push(dt => { c.position.x += dt * sp; if (c.position.x > 70) c.position.x = -70; }); }

  // ================= The Niger (south) with a landing and canoes =================
  const wt = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#5a8f8a'; g.fillRect(0, 0, 128, 128); g.strokeStyle = 'rgba(255,255,255,0.25)'; g.lineWidth = 3; for (let i = 0; i < 6; i++) { g.beginPath(); const y = 10 + i * 21; g.moveTo(0, y); g.bezierCurveTo(32, y - 8, 64, y + 8, 128, y); g.stroke(); } const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(30, 2); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const river = new THREE.Mesh(new THREE.PlaneGeometry(140, 12), new THREE.MeshStandardMaterial({ map: wt, roughness: 0.15 })); river.rotation.x = -Math.PI / 2; river.position.set(0, 0.06, 32); scene.add(river);
  updaters.push(dt => { wt.offset.x += dt * 0.02; });
  scene.add(box(140, 0.05, 12, 0x2e5a50, 0, 0.02, 32));
  const canoes = [];
  for (let i = 0; i < 3; i++) { const c = new THREE.Group(); c.add(box(0.7, 0.3, 4, 0x5a3a1a, 0, 0.15, 0)); c.add(box(0.5, 0.05, 3.6, 0x3a2410, 0, 0.3, 0)); c.add(box(1.4, 1.2, 0.05, 0xf5f0e0, 0, 1.1, 0)); c.rotation.y = Math.PI / 2; scene.add(c); canoes.push(c); }
  updaters.push((dt, t) => canoes.forEach((c, i) => { c.position.set(((t * (1 + i * 0.3) + i * 40) % 140) - 70, 0.1 + Math.sin(t * 2 + i) * 0.04, 29 + i * 2.5); }));

  // ================= Portal =================
  const portal = new THREE.Group();
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.6, 0.18, 12, 48), mat(0xc8973a, { metalness: 0.8, roughness: 0.25, emissive: 0x5a3a00, emissiveIntensity: 0.4 }));
  const swirl = new THREE.Mesh(new THREE.CircleGeometry(1.5, 48), new THREE.MeshBasicMaterial({ color: 0x7fd3e6, transparent: true, opacity: 0.75, side: THREE.DoubleSide }));
  portal.add(ring, swirl); portal.position.set(0, 2.1, 24.5); portal.visible = false; scene.add(portal);
  updaters.push((dt, t) => { if (portal.visible) { ring.rotation.z += dt; swirl.material.opacity = 0.55 + Math.sin(t * 3) * 0.2; } });

  return { obstacles, updaters, portal, groundY: () => 0, portalPos: [0, 24.5] };
}

// bogolan-style cloth textures (cream on dark mud) for the drying lines
function mudClothTex(seed) {
  const c = document.createElement('canvas'); c.width = 128; c.height = 110; const g = c.getContext('2d');
  g.fillStyle = '#3a2414'; g.fillRect(0, 0, 128, 110);
  g.strokeStyle = '#efe2c4'; g.fillStyle = '#efe2c4'; g.lineWidth = 3;
  const k = seed % 4;
  for (let y = 10; y < 110; y += 22) for (let x = 10; x < 128; x += 24) {
    if (k === 0) { g.beginPath(); g.arc(x, y, 5, 0, Math.PI * 2); g.stroke(); }
    else if (k === 1) { g.beginPath(); g.moveTo(x - 8, y + 6); g.lineTo(x, y - 6); g.lineTo(x + 8, y + 6); g.stroke(); }
    else if (k === 2) { g.fillRect(x - 3, y - 3, 6, 6); }
    else { g.beginPath(); g.moveTo(x - 8, y); g.lineTo(x + 8, y); g.moveTo(x, y - 8); g.lineTo(x, y + 8); g.stroke(); }
  }
  g.lineWidth = 4; g.strokeRect(3, 3, 122, 104);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
