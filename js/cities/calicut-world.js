// Blocky Calicut, 1407 CE: a palm-lined Malabar port. Zheng He's treasure fleet and Arab dhows in the roads,
// the Zamorin's palace, a Kerala-style temple and mosque with tiled roofs, pepper warehouses and Zheng He's stone tablet.
import * as THREE from 'three';
import { createWorld, addPortal, addClouds, addWater, palm, stall, box, mat } from './common.js';

const LATERITE = 0xb4532a, TILE = 0x8a3a22, WOOD = 0x6b4423, WHITE = 0xf2ede0, GOLD = 0xd4a017;

// Kerala hip roof: steep tiled pyramid, optionally two tiers with a gable crest
function hipRoof(w, d, h, color = TILE) {
  const r = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 1, 1, 4, 1), mat(color)); r.rotation.y = Math.PI / 4; r.scale.set(w * 0.74, h, d * 0.74); r.castShadow = true; return r;
}
function keralaHouse(w = 4, d = 3.4, wall = LATERITE, tiers = 1) {
  const g = new THREE.Group();
  g.add(box(w + 0.4, 0.4, d + 0.4, 0x8a7a6a, 0, 0.2, 0));
  g.add(box(w, 2.2, d, wall, 0, 1.5, 0));
  for (const sx of [-w / 2 + 0.3, w / 2 - 0.3]) g.add(box(0.25, 2.2, 0.25, WOOD, sx, 1.5, d / 2 + 0.15));
  let y = 2.6;
  for (let t = 0; t < tiers; t++) { const s = 1 - t * 0.35; const rf = hipRoof((w + 1.2) * s, (d + 1.2) * s, 1.6 * s); rf.position.y = y + 0.8 * s; g.add(rf); y += 1.1 * s; if (t < tiers - 1) g.add(box(w * s * 0.7, 0.9, d * s * 0.7, WOOD, 0, y + 0.1, 0)); y += 0.5; }
  g.add(box(0.12, 0.6, 0.12, GOLD, 0, y + 0.6, 0));
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
  return g;
}
export function dhow(sail = WHITE) {
  const g = new THREE.Group();
  const hull = box(1.6, 0.9, 6, 0x6b4423, 0, 0.45, 0); g.add(hull);
  g.add(box(1.4, 0.1, 5.6, 0x9a7a4a, 0, 0.92, 0));
  g.add(box(1.0, 0.7, 1, 0x5a3a1a, 0, 1.2, 2.6)); g.add(box(0.4, 0.5, 0.9, 0x5a3a1a, 0, 0.8, -3.2));
  const mast = box(0.14, 5, 0.14, 0x4a3420, 0, 3.3, -0.4); mast.rotation.x = -0.12; g.add(mast);
  const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(4.4, 0.6); sh.lineTo(0.4, 4.2); sh.lineTo(0, 0);
  const s = new THREE.Mesh(new THREE.ShapeGeometry(sh), mat(sail, { side: THREE.DoubleSide })); s.rotation.y = Math.PI / 2; s.position.set(0.08, 1.4, 1.8); g.add(s); // lateen sail
  g.traverse(m => { if (m.isMesh) m.castShadow = true; });
  return g;
}
export function treasureShip(scale = 1) {
  const g = new THREE.Group();
  g.add(box(4.4, 1.6, 15, 0x5a3a22, 0, 0.8, 0)); g.add(box(4.6, 0.3, 15.4, 0xa8281c, 0, 1.75, 0));
  g.add(box(4.2, 1.6, 3.4, 0x6b3a22, 0, 2.6, 6)); g.add(box(3.6, 1, 2.4, 0xa8281c, 0, 3.8, 6)); // stern castle
  g.add(box(3.2, 0.8, 2.4, 0x6b3a22, 0, 2.2, -6.2));
  const eye = new THREE.Mesh(new THREE.CircleGeometry(0.4, 14), mat(WHITE)); eye.position.set(2.23, 1.1, -6.4); eye.rotation.y = Math.PI / 2; g.add(eye);
  const pupil = new THREE.Mesh(new THREE.CircleGeometry(0.2, 12), mat(0x1b1b1b)); pupil.position.set(2.25, 1.1, -6.4); pupil.rotation.y = Math.PI / 2; g.add(pupil);
  [[-4.5, 10], [-0.8, 12], [3, 10.5], [6, 7]].forEach(([z, h], i) => {
    g.add(box(0.3, h, 0.3, 0x4a3420, 0, 1.8 + h / 2, z));
    for (let k = 0; k < 6; k++) g.add(box(0.05, h * 0.12, 3.6 - i * 0.3, 0xc8763a, 0, 2.6 + k * h * 0.13, z + 0.2)); // battened junk sails
    for (let k = 0; k < 7; k++) g.add(box(0.08, 0.06, 3.7 - i * 0.3, 0x3a2410, 0.04, 2.6 + k * h * 0.13 - 0.05, z + 0.2));
  });
  g.add(box(0.05, 1.2, 1.6, GOLD, 0, 13.6, -0.8));
  g.scale.setScalar(scale);
  g.traverse(m => { if (m.isMesh) m.castShadow = true; });
  return g;
}

export function buildCalicut(scene, lowGfx = false) {
  const W = createWorld(scene, { lowGfx, sky: 0x8cc8ee, fog: 0xbfe0f0, ground: ['#7aa04a', '#86ac54', '#6c9440'], paving: ['#c8a678', '#d4b284', '#b8966a'], sunPos: [10, 34, 14], hemiGround: 0x6a8a4a });
  const { obstacles, updaters, addObs, addRect, place, pave, shadowAll } = W;
  pave(0, 10, 4, 32); pave(1, 1, 38, 3.4); pave(-16, 3, 8, 3);

  // ================= The Arabian Sea, the beach and the pier =================
  addWater(scene, updaters, -52, 0, 60, 160, '#2f86b8', 0.02);
  scene.add(box(9, 0.06, 140, 0xe6d3a0, -23.5, 0.03, 0)); // beach
  addRect(-60, -21.5, -80, 1.7); addRect(-60, -21.5, 4.3, 80);
  const pier = new THREE.Group(); pier.add(box(9, 0.25, 2.6, 0x8a6a42, 0, 0.45, 0)); for (let i = 0; i < 6; i++) for (const s of [-1, 1]) pier.add(box(0.22, 1, 0.22, 0x5a3a22, -4 + i * 1.6, 0.2, s * 1.2));
  shadowAll(pier); place(pier, -25, 3);
  const big = treasureShip(1.15); place(big, -36, -9, 0.15);
  const big2 = treasureShip(0.9); place(big2, -48, 6, -0.2);
  const ships = [[-31, 12, 0.6, WHITE], [-27, 22, -0.3, 0xe8d8b0], [-29, -22, 0.2, WHITE], [-42, 24, 1.1, 0xe8d8b0]];
  ships.forEach(([x, z, r, c]) => { const d = dhow(c); place(d, x, z, r); });
  updaters.push(dt => { const t = performance.now() / 1000; big.position.y = Math.sin(t * 0.7) * 0.08; big.rotation.z = Math.sin(t * 0.5) * 0.01; });
  // fishing boats pulled up on the beach
  for (const [x, z] of [[-20.5, 12], [-20.5, 16], [-20, -8]]) { const b = box(1, 0.5, 3.6, 0x5a3a22, x, 0.25, z); b.rotation.y = 0.1; scene.add(b); addObs(x, z, 1.2, 3.8); }

  // ================= Customs house and Zheng He's stone tablet =================
  const cust = keralaHouse(5, 3.6, WHITE); place(cust, -14, 7.4, Math.PI); addObs(-14, 7.4, 5.6, 4.2);
  for (let i = 0; i < 4; i++) { const sack = box(0.8, 0.6, 0.6, 0xc8b08a, -17.2 + (i % 2) * 0.9, 0.3 + Math.floor(i / 2) * 0.6, 5.2); scene.add(sack); } addObs(-16.7, 5.2, 1.8, 0.8);
  const tab = new THREE.Group(); tab.add(box(2.4, 0.4, 1.6, 0x8a8a82, 0, 0.2, 0)); tab.add(box(1.4, 2.4, 0.3, 0x6a6a64, 0, 1.6, 0));
  for (const [x, z] of [[-1.3, -0.9], [1.3, -0.9], [-1.3, 0.9], [1.3, 0.9]]) tab.add(box(0.2, 3, 0.2, 0xa8281c, x, 1.5, z));
  const tr = hipRoof(3.6, 2.8, 1, 0x3a7a4a); tr.position.y = 3.4; tab.add(tr);
  shadowAll(tab); place(tab, -13, -3.6); addObs(-13, -3.6, 2.8, 2);

  // ================= Pepper warehouses (godowns) =================
  for (const [x, z] of [[-13, -12], [-13, -19]]) {
    const gd = keralaHouse(6, 4, LATERITE); place(gd, x, z, Math.PI / 2); addObs(x, z, 4.6, 6.6);
  }
  for (let i = 0; i < 10; i++) scene.add(box(0.7, 0.55, 0.6, i % 3 ? 0x3a2a1a : 0x8a5a2a, -9.6 + (i % 2) * 0.8, 0.28 + Math.floor(i / 5) * 0.55, -14 + (i % 5) * 0.75));
  addObs(-9.2, -12.5, 1.8, 4);
  // drying pepper on mats
  for (const [x, z] of [[-7, -18], [-7, -21]]) { scene.add(box(2.4, 0.04, 1.8, 0xc8a46a, x, 0.04, z)); for (let k = 0; k < 30; k++) scene.add(box(0.12, 0.08, 0.12, k % 2 ? 0x2a1a10 : 0x3a5a1a, x - 1 + (k % 6) * 0.4, 0.1, z - 0.7 + Math.floor(k / 6) * 0.35)); }

  // ================= Market street =================
  const goods = [[0xa8281c, [0x2a1a10, 0x3a5a1a]], [0x2e6fb5, [0xd4a017, 0xc8763a]], [0xd4a017, [0xf5f0e0, 0x8a5a2a]], [0x2f8a4a, [0xa8281c, 0x2a1a10]], [0x7a2a8a, [0xc8ccd4, 0xd4a017]], [0xc8763a, [0x3a5a1a]]];
  [[-8, -1.8], [-4, -1.8], [4, -1.8], [8, -1.8], [-8, 3.8], [4, 3.8], [8, 3.8], [13, 3.8]].forEach(([x, z], i) => { const [c, gds] = goods[i % goods.length]; place(stall(c, gds), x, z, z > 0 ? 0 : Math.PI); addObs(x, z, 2.4, 1.3); });

  // ================= The Zamorin's palace (north-east) =================
  const pal = new THREE.Group();
  pal.add(box(16, 0.6, 10, 0x8a7a6a, 0, 0.3, 0));
  const main = keralaHouse(9, 6, WHITE, 2); pal.add(main);
  for (const sx of [-6, 6]) { const wing = keralaHouse(3.6, 5, LATERITE); wing.position.x = sx; pal.add(wing); }
  const gate = new THREE.Group(); gate.add(box(4, 3, 1, LATERITE, 0, 1.5, 0)); gate.add(box(2, 2.2, 1.1, 0x3a2410, 0, 1.1, 0)); const gr = hipRoof(5, 2.4, 1.2); gr.position.y = 3.6; gate.add(gr); gate.position.z = 6.6; pal.add(gate);
  shadowAll(pal); place(pal, 12, -15); addObs(12, -15, 16.2, 10.2); addObs(9.6, -8.4, 1.4, 1.2); addObs(14.4, -8.4, 1.4, 1.2);
  // the Zamorin's elephants are elsewhere; his guards' lamp posts
  for (const x of [8.4, 15.6]) { const lamp = new THREE.Group(); lamp.add(box(0.3, 2.6, 0.3, 0xb08a3a, 0, 1.3, 0)); for (let k = 0; k < 4; k++) lamp.add(box(0.9 - k * 0.15, 0.08, 0.9 - k * 0.15, 0xb08a3a, 0, 0.8 + k * 0.5, 0)); shadowAll(lamp); place(lamp, x, -7); addObs(x, -7, 0.6, 0.6); }

  // ================= Hindu temple (east) with lamp tower =================
  const tmp = new THREE.Group(); tmp.add(box(9, 0.3, 9, 0x9a8a7a, 0, 0.15, 0));
  const sk = new THREE.Mesh(new THREE.CylinderGeometry(2, 2, 2.4, 16), mat(0xe8dcc0)); sk.position.y = 1.5; tmp.add(sk); // round sreekovil
  const cone = new THREE.Mesh(new THREE.ConeGeometry(2.8, 2.4, 16), mat(0xb87333, { metalness: 0.3, roughness: 0.5 })); cone.position.y = 3.9; tmp.add(cone); // copper roof
  tmp.add(box(0.2, 0.8, 0.2, GOLD, 0, 5.4, 0));
  const nm = keralaHouse(3, 2.4, WOOD); nm.position.set(0, 0, 3.4); nm.scale.setScalar(0.8); tmp.add(nm);
  const dp = new THREE.Group(); dp.add(box(0.5, 5, 0.5, 0xb08a3a, 0, 2.5, 0)); for (let k = 0; k < 8; k++) dp.add(box(1.2 - k * 0.1, 0.08, 1.2 - k * 0.1, 0xb08a3a, 0, 1.2 + k * 0.45, 0)); dp.position.set(3.2, 0, 3.2); tmp.add(dp);
  shadowAll(tmp); place(tmp, 17, 12); addObs(17, 12, 4.6, 4.6); addObs(17, 15.4, 2.6, 2.2); addObs(20.2, 15.2, 0.8, 0.8);
  addWater(scene, updaters, 17, 19.8, 6, 3, '#3f8a7a', 0.005); addRect(14, 20, 18.3, 21.3); // temple tank

  // ================= Mishkal-style mosque (south-west) with tiered tiled roofs =================
  const msq = keralaHouse(5.4, 5.4, WHITE, 3); shadowAll(msq); place(msq, -11, 15, 0); addObs(-11, 15, 6, 6);

  // ================= Houses, palms and gardens =================
  for (const [x, z, c, r] of [[-4, 9, WHITE, 0], [5, 9, LATERITE, Math.PI], [-5, 18, LATERITE, 0], [5, 17, WHITE, Math.PI], [-4, -8, WHITE, Math.PI / 2], [5, -9, LATERITE, -Math.PI / 2], [-3, -20, LATERITE, 0], [3, -22, WHITE, 0], [21, -2, WHITE, -Math.PI / 2], [22, 22, LATERITE, Math.PI]]) {
    place(keralaHouse(3.4, 3, c), x, z, r); addObs(x, z, 3.8, 3.8);
  }
  const palms = [[-19, -16], [-19, -4], [-18.5, 9], [-19, 20], [-16, 22], [-8, 22], [-2, 14], [3, 13], [-7, 5.6], [10, 7], [13, 20], [21, 6], [22, -10], [23.5, -22], [2, -14], [-2, -15], [6, -20], [-6, -24], [14, -24], [20, 24], [-17, -24], [-8, 25], [8, 25], [24, 14], [-20, 0.2], [11, 24]];
  palms.forEach(([x, z], i) => { const p = palm(4.6 + (i % 4) * 0.6); p.rotation.y = i; p.rotation.z = (i % 3 - 1) * 0.08; place(p, x, z); addObs(x, z, 0.6, 0.6); });
  // pepper vines climbing trees (green pillars) in a garden
  for (let i = 0; i < 6; i++) { const x = 20 + (i % 3) * 1.6, z = -4 - Math.floor(i / 3) * 1.6 - 4; scene.add(box(0.5, 3, 0.5, 0x3f7a2a, x, 1.5, z)); addObs(x, z, 0.7, 0.7); }
  // the Western Ghats on the horizon
  for (let i = 0; i < 8; i++) { const hill = new THREE.Mesh(new THREE.SphereGeometry(16, 14, 8), mat(0x4f7a3a)); hill.scale.set(1.2, 0.5 + (i % 3) * 0.12, 1); hill.position.set(70, 0, -60 + i * 17); scene.add(hill); }
  addClouds(scene, updaters, 7);

  const portal = addPortal(scene, updaters, 0, 25.5);
  return { obstacles, updaters, portal, groundY: (x, z) => (x < -20.6 && z > 1.7 && z < 4.3 ? 0.58 : 0), portalPos: [0, 25.5] };
}
