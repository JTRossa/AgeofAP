// Blocky Constantinople, 1203 CE: Hagia Sophia, the Hippodrome with its bronze horses, the Mese and the
// Forum of Constantine, the Great Palace by the sea, sea walls on the Golden Horn, and the crusader fleet.
import * as THREE from 'three';
import { mat } from '../characters.js';
import { box, studTexture, cloud } from '../world.js';

const BRICK = 0xb5654a, STONE = 0xd8cdb8, STONE_D = 0xb8ab94, LEAD = 0x7f8a94, TILE = 0xa8452a, MARBLE = 0xeeeae0, PURPLE = 0x5a2a6a;

function dome(r, color = LEAD, y = 0) { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 22, 12, 0, Math.PI * 2, 0, Math.PI / 2), mat(color, { roughness: 0.5 })); m.position.y = y; m.castShadow = true; return m; }
function arcade(len, h, color = STONE) { // row of round arches
  const g = new THREE.Group(); const n = Math.max(2, Math.round(len / 1.6)); const w = len / n;
  g.add(box(len, 0.4, 0.5, color, 0, h - 0.2, 0));
  for (let i = 0; i <= n; i++) g.add(box(0.3, h - 0.4, 0.5, color, -len / 2 + i * w, (h - 0.4) / 2, 0));
  for (let i = 0; i < n; i++) { const a = new THREE.Mesh(new THREE.TorusGeometry(w / 2 - 0.15, 0.12, 6, 12, Math.PI), mat(color)); a.position.set(-len / 2 + (i + 0.5) * w, h - 0.4, 0); g.add(a); }
  return g;
}
export function townhouse(w = 3.2, d = 3, floors = 2, color = 0xe0c8a0) {
  const g = new THREE.Group(); const h = floors * 1.6;
  g.add(box(w, h, d, color, 0, h / 2, 0));
  for (let f = 0; f < floors; f++) g.add(box(w + 0.05, 0.12, d + 0.05, BRICK, 0, (f + 1) * 1.6 - 0.06, 0));
  const roof = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 1, 1, 4, 1), mat(TILE)); roof.rotation.y = Math.PI / 4; roof.scale.set(w * 0.75, 1, d * 0.75); roof.position.y = h + 0.5; g.add(roof);
  g.add(box(0.8, 1.3, 0.06, 0x4a2a12, 0, 0.65, d / 2 + 0.02));
  for (let f = 1; f < floors; f++) for (const x of [-w / 3, w / 3]) { g.add(box(0.45, 0.7, 0.06, 0x2a3a4a, x, f * 1.6 + 0.8, d / 2 + 0.02)); }
  if (floors > 1) g.add(box(w * 0.6, 0.12, 0.6, 0x7a4a22, 0, 1.6, d / 2 + 0.3)); // wooden balcony
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
  return g;
}
function church(s = 1, color = BRICK) {
  const g = new THREE.Group();
  g.add(box(4 * s, 2.6 * s, 4 * s, color, 0, 1.3 * s, 0));
  for (const [x, z] of [[0, 2.1], [0, -2.1], [2.1, 0], [-2.1, 0]]) g.add(box(x ? 0.3 * s : 1.6 * s, 3 * s, z ? 0.3 * s : 1.6 * s, color, x * s, 1.5 * s, z * s));
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(1 * s, 1 * s, 1 * s, 12), mat(color)); drum.position.y = 3.1 * s; g.add(drum);
  g.add(dome(1.05 * s, LEAD, 3.6 * s));
  const cr = box(0.08, 0.5, 0.08, 0xc8973a, 0, 4.9 * s, 0); g.add(cr); g.add(box(0.3, 0.08, 0.08, 0xc8973a, 0, 5.0 * s, 0));
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
  return g;
}
export function galley(sail = 0xa8281c, flag = 0xd4a017) {
  const g = new THREE.Group();
  g.add(box(1.4, 0.6, 7, 0x5a3a1a, 0, 0.3, 0)); g.add(box(1.2, 0.1, 6.6, 0x8a6a3a, 0, 0.62, 0));
  g.add(box(1.5, 0.6, 1.2, 0x6b4423, 0, 0.9, -3)); // stern castle
  g.add(box(0.12, 4.2, 0.12, 0x3a2a1a, 0, 2.6, 0.4));
  const s = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.4), mat(sail, { side: THREE.DoubleSide })); s.position.set(0, 3.0, 0.5); s.rotation.y = Math.PI / 2 + 0.2; g.add(s);
  g.add(box(0.05, 0.5, 0.8, flag, 0, 4.6, 0.8));
  for (let i = 0; i < 6; i++) for (const sx of [-1, 1]) { const o = box(1.6, 0.05, 0.08, 0x6b4423, sx * 1.3, 0.35, -2 + i * 0.8); o.rotation.z = sx * 0.35; g.add(o); }
  g.traverse(m => { if (m.isMesh) m.castShadow = true; });
  return g;
}
export function horse(color = 0xa87a3a) {
  const g = new THREE.Group();
  g.add(box(0.5, 0.5, 1.2, color, 0, 1.0, 0)); const n = box(0.25, 0.6, 0.25, color, 0, 1.4, 0.55); n.rotation.x = -0.5; g.add(n); g.add(box(0.22, 0.25, 0.45, color, 0, 1.7, 0.78));
  for (const [x, z, a] of [[-0.15, 0.45, -0.6], [0.15, 0.45, 0], [-0.15, -0.45, 0], [0.15, -0.45, 0]]) { const l = box(0.12, 0.75, 0.12, color, x, 0.45, z); l.rotation.x = a; g.add(l); }
  return g;
}

export function buildConstantinople(scene, lowGfx = false) {
  const obstacles = [];
  const updaters = [];
  const addObs = (x, z, w, d) => obstacles.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2 });
  const addRect = (x0, x1, z0, z1) => obstacles.push({ minX: x0, maxX: x1, minZ: z0, maxZ: z1 });
  const place = (obj, x, z, rotY = 0, y = 0) => { obj.position.set(x, y, z); obj.rotation.y = rotY; scene.add(obj); return obj; };
  const shadowAll = o => o.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });

  scene.background = new THREE.Color(0xb8d8ec);
  scene.fog = new THREE.Fog(0xc8dcec, 45, 120);
  scene.add(new THREE.HemisphereLight(0xfff6e8, 0x7a7a6a, 1.3));
  const sun = new THREE.DirectionalLight(0xffeed0, 2.5);
  sun.position.set(-14, 34, 16); sun.castShadow = !lowGfx; sun.shadow.mapSize.set(2048, 2048);
  const sc = sun.shadow.camera; sc.left = -34; sc.right = 34; sc.top = 34; sc.bottom = -34; sc.near = 1; sc.far = 95;
  sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.03; scene.add(sun);

  const gt = studTexture('#b9b08f', '#c4bb9b', '#a89f80'); gt.repeat.set(70, 70);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(140, 140), new THREE.MeshStandardMaterial({ map: gt, roughness: 0.85 }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; ground.name = 'ground'; scene.add(ground);
  const pv = studTexture('#d6ccb6', '#e0d7c2', '#c4baa2');
  const pave = (x, z, w, d) => { const t = pv.clone(); t.needsUpdate = true; t.repeat.set(w / 2, d / 2); const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.08, d), new THREE.MeshStandardMaterial({ map: t, roughness: 0.8 })); m.position.set(x, 0.04, z); m.receiveShadow = true; m.name = 'ground'; scene.add(m); };
  pave(0, 0, 54, 4); pave(0, 10, 4, 24); pave(0, -10, 4, 16); pave(0, 0, 10, 10); pave(14, 5, 4, 10);

  // ================= The Mese: colonnades along the main street =================
  for (const [sx, sz] of [[1, 2.4], [-1, -2.4]]) { const a = arcade(14, 2.4, MARBLE); place(a, sx * 14, sz); addObs(sx * 14, sz, 14, 0.5); }
  // Forum of Constantine with the porphyry column
  const col = new THREE.Group();
  col.add(box(2, 1, 2, MARBLE, 0, 0.5, 0));
  for (let i = 0; i < 7; i++) { const d = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 1.2, 16), mat(PURPLE, { roughness: 0.35 })); d.position.y = 1.6 + i * 1.25; col.add(d); const ring = new THREE.Mesh(new THREE.TorusGeometry(0.64, 0.06, 6, 16), mat(0xd4a017, { metalness: 0.7 })); ring.rotation.x = Math.PI / 2; ring.position.y = 2.2 + i * 1.25; col.add(ring); }
  col.add(box(1.4, 0.3, 1.4, MARBLE, 0, 10.4, 0));
  shadowAll(col); place(col, 0, 0); addObs(0, 0, 2.2, 2.2);

  // ================= Hagia Sophia (north-east) =================
  const hs = new THREE.Group();
  hs.add(box(12, 4, 11, 0xd8b890, 0, 2, 0));
  hs.add(box(12.4, 0.3, 11.4, BRICK, 0, 4, 0));
  hs.add(box(8, 2, 8, 0xd8b890, 0, 5, 0));
  for (const [x, z] of [[-4.2, -4.2], [4.2, -4.2], [-4.2, 4.2], [4.2, 4.2]]) hs.add(box(1.6, 6.4, 1.6, 0xcfae84, x, 3.2, z)); // buttress piers
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(3.7, 3.7, 0.8, 40), mat(0xd8b890)); drum.position.y = 6.4; hs.add(drum);
  for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2; const w = box(0.2, 0.4, 0.05, 0xfff0b0, Math.cos(a) * 3.72, 6.45, Math.sin(a) * 3.72, { emissive: 0xffe080, emissiveIntensity: 0.4 }); w.rotation.y = -a + Math.PI / 2; hs.add(w); }
  hs.add(dome(3.7, LEAD, 6.8));
  for (const z of [-4, 4]) { const sd = new THREE.Mesh(new THREE.SphereGeometry(3, 18, 10, 0, Math.PI, 0, Math.PI / 2), mat(LEAD)); sd.position.set(0, 4.3, z); sd.rotation.y = z > 0 ? 0 : Math.PI; hs.add(sd); }
  const cross = new THREE.Group(); cross.add(box(0.12, 1, 0.12, 0xd4a017, 0, 0, 0, { metalness: 0.8 })); cross.add(box(0.5, 0.12, 0.12, 0xd4a017, 0, 0.15, 0, { metalness: 0.8 })); cross.position.y = 11; hs.add(cross);
  const nar = box(12.6, 3, 2, 0xcfae84, 0, 1.5, 6.4); hs.add(nar); // narthex (entrance hall)
  for (let i = 0; i < 5; i++) hs.add(box(0.9, 2, 0.08, 0x3a2a1a, -4 + i * 2, 1, 7.42));
  shadowAll(hs); place(hs, 14, -10); addObs(14, -9.4, 13, 13.2);

  // ================= The Hippodrome (west) =================
  const hip = new THREE.Group();
  for (const sx of [-1, 1]) { for (let t = 0; t < 3; t++) hip.add(box(1, 0.7 + t * 0.7, 22, STONE_D, sx * (4.1 + t * 0.9), (0.7 + t * 0.7) / 2, 0)); }
  for (let t = 0; t < 3; t++) { const curve = new THREE.Mesh(new THREE.CylinderGeometry(4.1 + t * 0.9, 4.1 + t * 0.9, 0.7 + t * 0.7, 24, 1, true, Math.PI / 2, Math.PI), mat(STONE_D, { side: THREE.DoubleSide })); curve.position.set(0, (0.7 + t * 0.7) / 2, 11); hip.add(curve); }
  hip.add(box(7.4, 0.1, 22, 0xd9c08a, 0, 0.05, 0)); // sand track
  hip.add(box(1.2, 0.5, 15, MARBLE, 0, 0.25, 0)); // spina
  const ob = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.4, 5, 4), mat(0xb89a7a)); ob.position.set(0, 2.9, -3); hip.add(ob); // Egyptian obelisk
  const serp = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.2, 2.6, 8), mat(0x7a6a3a, { metalness: 0.6 })); serp.position.set(0, 1.8, 2); hip.add(serp); // serpent column
  // starting gates (carceres) with the four bronze horses on top
  hip.add(box(11, 2.6, 1.4, STONE, 0, 1.3, -11.6));
  for (let i = 0; i < 4; i++) { const h = horse(0x9a7a3a); h.traverse(m => { if (m.isMesh) m.material = mat(0xa88a3a, { metalness: 0.7, roughness: 0.35 }); }); h.position.set(-1.8 + i * 1.2, 2.6, -11.6); h.rotation.y = Math.PI; hip.add(h); }
  // imperial box (kathisma)
  hip.add(box(2.6, 3, 2, PURPLE, 6.6, 1.5, -2)); hip.add(box(2.8, 0.2, 2.2, 0xd4a017, 6.6, 3.05, -2));
  for (let i = 0; i < 6; i++) { const l = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), mat(i % 2 ? 0x3a6fd8 : 0x2a9a4a, { emissive: i % 2 ? 0x3a6fd8 : 0x2a9a4a, emissiveIntensity: 0.8 })); l.position.set(-3 + i * 1.2, 3.0, -11.0); hip.add(l); } // Blues and Greens
  shadowAll(hip); place(hip, -16, 14);
  addRect(-22.5, -20.5, 2.4, 25); addRect(-11.5, -9.5, 2.4, 25); addRect(-22.5, -9.5, 19.5, 26); addRect(-21.6, -10.4, 1.6, 3.2); addRect(-16.7, -15.3, 6.4, 22);

  // ================= The Great Palace (south-east) =================
  const pal = new THREE.Group();
  pal.add(box(11, 3.4, 7, MARBLE, 0, 1.7, 0)); pal.add(box(11.4, 0.3, 7.4, PURPLE, 0, 3.5, 0));
  const pa = arcade(11, 2.6, STONE); pa.position.z = 3.8; pal.add(pa);
  pal.add(dome(1.8, 0xd4a017, 3.6)); pal.add(box(4, 2, 3, MARBLE, -3, 4.5, 0)); pal.add(box(4.2, 0.2, 3.2, TILE, -3, 5.6, 0));
  shadowAll(pal); place(pal, 15, 16); addObs(15, 15.6, 11.6, 8);
  // bronze gate (Chalke) and Varangian Guard post
  const gate = new THREE.Group(); gate.add(box(3, 3.4, 1.2, STONE, 0, 1.7, 0)); gate.add(dome(1.2, 0xb8860b, 3.4)); gate.add(box(1.4, 2.2, 0.1, 0x8a6a2a, 0, 1.1, 0.62, { metalness: 0.6 }));
  shadowAll(gate); place(gate, 14, 8.6); addObs(14, 8.6, 3, 1.2);

  // ================= Churches, houses, market =================
  const ch1 = church(1, BRICK); place(ch1, -8, -12); addObs(-8, -12, 4.6, 4.6);
  const ch2 = church(0.8, 0xc8906a); place(ch2, 23.6, -7.4); addObs(23.6, -7.4, 3.8, 3.8);
  const houses = [[-5, 6, 0, 2], [5.6, 7, 0, 3], [5.6, 13, Math.PI / 2, 2], [-5.4, 14, -Math.PI / 2, 2], [6, -6, Math.PI, 2], [-6, -6, Math.PI, 3], [-24, -6, Math.PI / 2, 2], [23.5, 5.6, -Math.PI / 2, 2], [-4.6, 20, 0, 2], [6, 21, 0, 2], [23, 22, 0, 2], [-14, -12, 0, 2]];
  houses.forEach(([x, z, r, f], i) => { place(townhouse(3.2, 3, f, [0xe0c8a0, 0xd8b890, 0xe8d4b4][i % 3]), x, z, r); addObs(x, z, 3.4, 3.4); });
  // silk market stalls on the Mese
  for (const [x, c] of [[-9, 0x7a2a8a], [-5, 0xa8281c], [5, 0x2e6fb5], [9, 0xd4a017]]) {
    const s = new THREE.Group(); s.add(box(2.2, 0.8, 1, 0x7a4a22, 0, 0.4, 0)); for (const sx of [-1, 1]) s.add(box(0.08, 2, 0.08, 0x5a3a1a, sx, 1, -0.4)); s.add(box(2.4, 0.06, 1.4, c, 0, 2, 0));
    for (let k = 0; k < 3; k++) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.8, 10), mat([0x7a2a8a, 0xd4a017, 0x1f6f8b][k])); b.rotation.z = Math.PI / 2; b.position.set(-0.6 + k * 0.6, 0.95, 0); s.add(b); }
    shadowAll(s); place(s, x, 4.6, Math.PI); addObs(x, 4.6, 2.4, 1.2);
  }

  // ================= Sea walls on the Golden Horn (north) =================
  const WZ = -18;
  for (const [x0, x1] of [[-30, -4], [4, 30]]) {
    const len = x1 - x0, cx = (x0 + x1) / 2;
    scene.add(box(len, 4, 1.2, STONE_D, cx, 2, WZ)); for (let i = 0; i < len / 1.4; i++) scene.add(box(0.7, 0.6, 1.25, STONE_D, x0 + 0.5 + i * 1.4, 4.3, WZ));
    for (let i = 0; i < len / 3; i++) scene.add(box(len, 0.15, 1.22, BRICK, cx, 1 + (i % 3) * 1.1, WZ));
    addRect(x0, x1, WZ - 0.7, WZ + 0.7);
  }
  for (const x of [-26, -14, -4.6, 4.6, 14, 26]) { const t = box(2.6, 5.4, 2.6, STONE_D, x, 2.7, WZ); scene.add(t); scene.add(box(2.7, 0.2, 2.7, BRICK, x, 4.2, WZ)); addObs(x, WZ, 2.8, 2.8); }
  const sg = new THREE.Group(); sg.add(box(9.2, 0.6, 1.3, STONE, 0, 4.7, 0)); shadowAll(sg); place(sg, 0, WZ);
  // quay and water
  pave(0, -21.5, 54, 6);
  const wt = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#3f7fa0'; g.fillRect(0, 0, 128, 128); g.strokeStyle = 'rgba(255,255,255,0.25)'; g.lineWidth = 3; for (let i = 0; i < 6; i++) { g.beginPath(); const y = 10 + i * 21; g.moveTo(0, y); g.bezierCurveTo(32, y - 8, 64, y + 8, 128, y); g.stroke(); } const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(30, 8); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const horn = new THREE.Mesh(new THREE.PlaneGeometry(140, 40), new THREE.MeshStandardMaterial({ map: wt, roughness: 0.15 })); horn.rotation.x = -Math.PI / 2; horn.position.set(0, 0.05, -44.5); scene.add(horn);
  scene.add(box(140, 0.04, 40, 0x234a60, 0, 0.02, -44.5)); scene.add(box(54, 0.5, 0.5, STONE_D, 0, 0.25, -24.6));
  updaters.push(dt => { wt.offset.x += dt * 0.01; });
  // the crusader and Venetian fleet in the harbor, and the camp at Galata across the water
  const fleet = [];
  for (let i = 0; i < 7; i++) { const sh = galley(i % 2 ? 0xa8281c : 0xf5f0e0, i % 3 ? 0xd4a017 : 0xa8281c); sh.position.set(-24 + i * 8, 0.1, -30 - (i % 2) * 4); sh.rotation.y = Math.PI / 2 + (i % 3 - 1) * 0.2; scene.add(sh); fleet.push(sh); }
  updaters.push((dt, t) => fleet.forEach((s, i) => { s.position.y = 0.1 + Math.sin(t * 1.4 + i) * 0.06; s.rotation.z = Math.sin(t + i) * 0.03; }));
  const galata = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.9, 9, 12), mat(STONE_D)); galata.position.set(10, 4.5, -64); scene.add(galata); scene.add(dome(1.8, LEAD, 9).translateX(10).translateZ(-64));
  for (let i = 0; i < 8; i++) { const tnt = new THREE.Mesh(new THREE.ConeGeometry(1.2, 1.6, 6), mat(i % 2 ? 0xf5f0e0 : 0xa8281c)); tnt.position.set(-10 + i * 4, 0.8, -60); scene.add(tnt); }
  const hillN = new THREE.Mesh(new THREE.SphereGeometry(30, 16, 10), mat(0x8aa06a)); hillN.scale.set(2, 0.3, 0.6); hillN.position.set(0, -2, -75); scene.add(hillN);
  addRect(-60, 60, -60, -24.4);

  // ================= Sea of Marmara (south) =================
  const mar = new THREE.Mesh(new THREE.PlaneGeometry(140, 40), new THREE.MeshStandardMaterial({ map: wt, roughness: 0.15 })); mar.rotation.x = -Math.PI / 2; mar.position.set(0, 0.05, 46); scene.add(mar);
  scene.add(box(140, 0.04, 40, 0x234a60, 0, 0.02, 46));
  scene.add(box(60, 3, 1, STONE_D, 0, 1.5, 26.5));
  for (let i = 0; i < 5; i++) { const c = cloud(); c.position.set(-60 + Math.random() * 120, 22 + Math.random() * 5, -50 + Math.random() * 80); scene.add(c); const sp = 0.4 + Math.random() * 0.4; updaters.push(dt => { c.position.x += dt * sp; if (c.position.x > 70) c.position.x = -70; }); }
  // cypress trees
  for (const [x, z] of [[-24, 4], [-24, 14], [24, 10], [9, -2.6], [-9, -2.6], [24, 16], [-2.8, -14], [3, 24]]) { const t = new THREE.Mesh(new THREE.ConeGeometry(0.6, 4, 8), mat(0x2f5a3a)); t.position.set(x, 2, z); t.castShadow = true; scene.add(t); scene.add(box(0.2, 0.6, 0.2, 0x5a3a1a, x, 0.3, z)); addObs(x, z, 0.8, 0.8); }

  // ================= Portal =================
  const portal = new THREE.Group();
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.6, 0.18, 12, 48), mat(0xc8973a, { metalness: 0.8, roughness: 0.25, emissive: 0x5a3a00, emissiveIntensity: 0.4 }));
  const swirl = new THREE.Mesh(new THREE.CircleGeometry(1.5, 48), new THREE.MeshBasicMaterial({ color: 0x7fd3e6, transparent: true, opacity: 0.75, side: THREE.DoubleSide }));
  portal.add(ring, swirl); portal.position.set(0, 2.1, 24.4); portal.visible = false; scene.add(portal);
  updaters.push((dt, t) => { if (portal.visible) { ring.rotation.z += dt; swirl.material.opacity = 0.55 + Math.sin(t * 3) * 0.2; } });

  return { obstacles, updaters, portal, groundY: () => 0, portalPos: [0, 24.4] };
}
