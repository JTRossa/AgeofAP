// Blocky Caracas, July 1811: the Plaza Mayor with the white cathedral and its bell tower, the arcaded town hall
// (Cabildo), one-storey houses with red tiles and courtyards, the green wall of El Ávila mountain to the north,
// cacao groves under shade trees to the east, a market, and horses of the llaneros.
import * as THREE from 'three';
import { createWorld, addPortal, addClouds, stall, roundTree, palm, box, mat } from './common.js';
import { horse } from './constantinople-world.js';

const WHITE = 0xf2ece0, OCHRE = 0xe8c890, TILE = 0xb8582a, WOOD = 0x6b4423;

function casa(w = 6, d = 5, col = OCHRE) {
  const g = new THREE.Group(); g.add(box(w, 3.2, d, col, 0, 1.6, 0));
  for (let i = 0; i < 2; i++) { g.add(box(1, 1.6, 0.1, 0x3a2a1a, -w / 4 + i * w / 2, 1.5, d / 2 + 0.05)); for (let j = 0; j < 4; j++) g.add(box(0.06, 1.6, 0.1, 0x2a2a2a, -w / 4 + i * w / 2 - 0.4 + j * 0.27, 1.5, d / 2 + 0.14)); }
  g.add(box(1.4, 2.4, 0.1, WOOD, 0, 1.2, d / 2 + 0.05));
  const r = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 1, 1, 4, 1), mat(TILE)); r.rotation.y = Math.PI / 4; r.scale.set(w * 0.78, 1.4, d * 0.78); r.position.y = 3.9; g.add(r);
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return g;
}
function cacaoTree() {
  const g = new THREE.Group(); g.add(box(0.3, 2, 0.3, WOOD, 0, 1, 0)); const t = new THREE.Mesh(new THREE.SphereGeometry(1.1, 8, 6), mat(0x3a7a2a)); t.position.y = 2.6; g.add(t);
  for (let i = 0; i < 4; i++) { const p = new THREE.Mesh(new THREE.SphereGeometry(0.18, 6, 4), mat(i % 2 ? 0xd4a017 : 0xa8582a)); p.scale.y = 1.6; p.position.set(Math.cos(i * 1.6) * 0.25, 1.2 + i * 0.2, Math.sin(i * 1.6) * 0.25); g.add(p); }
  g.traverse(m => { if (m.isMesh) m.castShadow = true; }); return g;
}

export function buildCaracas(scene, lowGfx = false) {
  const W = createWorld(scene, { lowGfx, sky: 0x8cc4ee, fog: 0xc8dce8, ground: ['#8a9a5a', '#94a464', '#809050'], paving: ['#c8b898', '#d2c2a2', '#bcac8c'], sunPos: [10, 38, 12] });
  const { obstacles, updaters, addObs, addRect, place, pave, shadowAll } = W;
  pave(0, -4, 24, 20); pave(0, 16, 4, 20);

  // ================= El Ávila (north) =================
  for (const [x, z, h, r] of [[-30, -70, 40, 40], [20, -80, 48, 46], [70, -70, 36, 36], [-80, -60, 30, 34]]) { const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 9), mat(0x3a7a3a)); m.position.set(x, h / 2 - 2, z); scene.add(m); }
  addRect(-90, 90, -80, -24);

  // ================= The cathedral and the Cabildo (north side of the plaza) =================
  const cat = new THREE.Group(); cat.add(box(12, 7, 7, WHITE, 0, 3.5, 0)); cat.add(box(12.4, 0.4, 7.4, 0xd8d0c0, 0, 7.2, 0));
  for (let i = 0; i < 4; i++) cat.add(box(0.6, 6, 0.6, 0xe8e0d0, -4.5 + i * 3, 3, 3.6));
  cat.add(box(2.2, 3.6, 0.2, WOOD, 0, 1.8, 3.55));
  cat.add(box(3.2, 13, 3.2, WHITE, 7.4, 6.5, 1)); cat.add(box(2.6, 2.6, 2.6, 0xe8e0d0, 7.4, 14.3, 1)); const bd = new THREE.Mesh(new THREE.ConeGeometry(1.6, 2.4, 4), mat(TILE)); bd.rotation.y = Math.PI / 4; bd.position.set(7.4, 16.8, 1); cat.add(bd);
  shadowAll(cat); place(cat, -3, -18); addObs(-3, -18, 12.4, 7.4); addObs(4.4, -17, 3.4, 3.4);
  const cab = casa(10, 6, WHITE); for (let i = 0; i < 5; i++) cab.add(box(0.5, 2.6, 0.5, 0xd8d0c0, -4 + i * 2, 1.3, 3.4)); cab.add(box(10.4, 0.3, 1.4, TILE, 0, 2.7, 3.4));
  shadowAll(cab); place(cab, -18, -8, Math.PI / 2); addObs(-18, -8, 7.4, 10.4);

  // ================= Houses =================
  for (const [x, z, w, c, r] of [[12, -16, 6, OCHRE, 0], [17, -6, 6, 0xf0d8b0, -Math.PI / 2], [-8, 9, 5, 0xe8b8a0, Math.PI / 2], [8, 9, 5, OCHRE, -Math.PI / 2], [-8, 16, 5, WHITE, Math.PI / 2], [8, 16, 5, 0xe8b8a0, -Math.PI / 2], [-17, 6, 6, 0xf0d8b0, 0], [-16, 20, 6, OCHRE, 0]]) {
    place(casa(w, 5, c), x, z, r); const rot = Math.abs(r) > 1 && Math.abs(r) < 2; addObs(x, z, rot ? 5.4 : w + 0.4, rot ? w + 0.4 : 5.4);
  }
  // ================= The market and the plaza =================
  [[-6, -6], [-2, -8], [4, -8]].forEach(([x, z], i) => { place(stall([0xd4a017, 0x2e6fb5, 0xa8281c][i], [[0x6b3a1a, 0xd4a017], [0xe8dcc0, 0x2f8a4a], [0xa8582a, 0x6b3a1a]][i]), x, z); addObs(x, z, 2.4, 1.3); });
  for (const [x, z] of [[-10, -2], [10, -2]]) { place(palm(6), x, z); addObs(x, z, 0.7, 0.7); }
  // ================= Cacao grove (east) =================
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { place(cacaoTree(), 16 + i * 3.4, 8 + j * 4); addObs(16 + i * 3.4, 8 + j * 4, 0.8, 0.8); }
  for (const [x, z] of [[14.6, 20], [23, 18]]) { place(roundTree(2, 0x4f8f3a), x, z); addObs(x, z, 1.2, 1.2); } // tall shade trees (bucares)
  for (let i = 0; i < 4; i++) scene.add(box(1.4, 0.2, 1.4, 0x8a5a2a, 22 + (i % 2) * 1.6, 0.1, -16 + Math.floor(i / 2) * 1.6)); // cacao beans drying
  // ================= Llaneros' horses =================
  const h1 = horse(0x6b4423); place(h1, -12, 1, 0.4); addObs(-12, 1, 1.4, 2.6); const h2 = horse(0xe8dcc0); place(h2, -14.6, 0, -0.3); addObs(-14.6, 0, 1.4, 2.6);
  addClouds(scene, updaters, 5);
  const portal = addPortal(scene, updaters, 0, 25.5);
  return { obstacles, updaters, portal, groundY: () => 0, portalPos: [0, 25.5] };
}
