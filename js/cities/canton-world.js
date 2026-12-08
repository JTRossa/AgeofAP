// Blocky Canton (Guangzhou), June 1839: the Pearl River along the north, crowded with junks, sampans and a British
// East India ship; the row of Thirteen Factories on the waterfront with the flags of the foreign nations; the narrow
// Chinese shopping lanes (Old China Street, Hog Lane) between them; a Cohong merchant's hall; tea stalls; and, to the
// east, Commissioner Lin's lime trenches where the confiscated opium is destroyed.
import * as THREE from 'three';
import { createWorld, addPortal, addClouds, addWater, stall, roundTree, palm, box, mat } from './common.js';
import { treasureShip } from './calicut-world.js';
import { carrack } from './lisbon-world.js';

const WHITE = 0xf0ebe0, GREY = 0x8a8a90, TILE = 0x4a5a6a, WOOD = 0x6b4423, RED = 0xa8281c;

function factory(col = WHITE, flag = null) {
  const g = new THREE.Group();
  g.add(box(6, 6, 5, col, 0, 3, 0)); g.add(box(6.4, 0.3, 5.4, 0xd8d0c0, 0, 6.1, 0));
  for (let i = 0; i < 3; i++) { g.add(box(0.5, 2.6, 0.5, 0xe8e2d4, -2 + i * 2, 1.3, 2.7)); }
  g.add(box(6, 0.3, 1.2, 0xd8d0c0, 0, 2.7, 2.8)); // veranda
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) g.add(box(0.8, 1.0, 0.1, 0x2a3a4a, -2 + i * 2, 1.4 + j * 2.6, 2.55));
  if (flag) { g.add(box(0.12, 6, 0.12, 0x3a2a1a, 0, 9, 3.4)); const f = box(1.8, 1.1, 0.05, flag, 0.95, 11.3, 3.4); f.name = 'flag'; g.add(f); }
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return g;
}
function shop(w = 4, col = 0xc8a878) {
  const g = new THREE.Group(); g.add(box(w, 3, 4, col, 0, 1.5, 0));
  const r = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 1, 1, 4, 1), mat(TILE)); r.rotation.y = Math.PI / 4; r.scale.set(w * 0.8, 1.2, 3.2); r.position.y = 3.6; g.add(r);
  g.add(box(w - 1, 1.6, 0.1, 0x3a2a1a, 0, 1.2, 2.05)); g.add(box(0.8, 1.6, 0.1, RED, w / 2 - 0.6, 2.4, 2.1)); // signboard
  for (const x of [-w / 2 + 0.6, w / 2 - 0.6]) { const l = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 6), mat(RED)); l.scale.y = 1.3; l.position.set(x, 2.5, 2.4); g.add(l); }
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return g;
}
function sampan(col = 0x8a6a3a) {
  const g = new THREE.Group(); g.add(box(1.4, 0.5, 4, col, 0, 0.25, 0));
  const hood = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 1.6, 10, 1, false, 0, Math.PI), mat(0x5a4a2a)); hood.rotation.z = Math.PI / 2; hood.rotation.y = Math.PI / 2; hood.position.set(0, 0.5, 0); g.add(hood);
  g.traverse(m => { if (m.isMesh) m.castShadow = true; }); return g;
}
function teaChest() { const g = new THREE.Group(); g.add(box(0.9, 0.9, 0.9, 0x8a5a2a, 0, 0.45, 0)); g.add(box(0.5, 0.5, 0.02, 0xe8dcc0, 0, 0.5, 0.46)); return g; }
function opiumChest() { const g = new THREE.Group(); g.add(box(1, 0.8, 1, 0x5a3a22, 0, 0.4, 0)); g.add(box(1.04, 0.1, 1.04, 0x2a2a2a, 0, 0.75, 0)); return g; }

export function buildCanton(scene, lowGfx = false) {
  const W = createWorld(scene, { lowGfx, sky: 0xa8c8d8, fog: 0xd0dcd8, hemi: 0xfff2dc, ground: ['#a89a7a', '#b2a484', '#9a8c6c'], paving: ['#b8b0a0', '#c2baaa', '#aca494'], sunPos: [-12, 34, 14] });
  const { obstacles, updaters, addObs, addRect, place, pave, shadowAll } = W;
  pave(0, -4, 44, 16); pave(0, 14, 4, 22); pave(-4.5, 2, 3, 10); pave(4.5, 2, 3, 10);

  // ================= The Pearl River (north) =================
  addWater(scene, updaters, 0, -40, 140, 40, '#5a7a70', 0.008);
  addRect(-70, 70, -60, -21);
  scene.add(box(46, 0.6, 1, 0x8a8478, 0, 0.3, -20.6)); // quay wall
  const ind = carrack(1.1, 0xf2ede0, RED); place(ind, -18, -32, Math.PI / 2);
  const j1 = treasureShip(0.55); place(j1, 10, -30, -1.4); const j2 = treasureShip(0.45); place(j2, 26, -36, -1.7);
  [[-6, -25, 0.3], [-1, -27, -0.2], [4, -24.5, 1.5], [18, -26, 1.3], [-28, -26, 0.2], [30, -27, 0.1]].forEach(([x, z, r], i) => { const s = sampan(i % 2 ? 0x8a6a3a : 0x6a5030); place(s, x, z, r, 0.05); updaters.push((dt, t) => { s.position.y = 0.05 + Math.sin(t * 1.4 + i) * 0.06; }); });

  // ================= The Thirteen Factories (waterfront row) =================
  const flags = [[-19, 0x2e6fb5, 'Dutch'], [-12.5, RED, 'British'], [-6, 0x2a4a8a, 'American'], [6, 0xf0f0f0, 'French'], [12.5, 0xd4a017, 'Spanish'], [19, 0x1e5aa8, 'Swedish']];
  const factories = [];
  for (const [x, c] of flags) { const f = factory(WHITE, c); place(f, x, -15); addObs(x, -15, 6.4, 5.4); factories.push(f.getObjectByName('flag')); }
  updaters.push((dt, t) => factories.forEach((f, i) => { if (f) f.rotation.y = Math.sin(t * 2 + i) * 0.25; }));
  // the open square in front, with a fence along the river
  for (let i = 0; i < 12; i++) scene.add(box(0.15, 0.9, 0.15, 0xe8e2d4, -22 + i * 4, 0.45, -18.6));

  // ================= Chinese lanes: Old China Street and Hog Lane (south) =================
  for (const [x, z, w, c, r] of [[-12, 4, 4, 0xc8a878, Math.PI / 2], [-12, 9, 4, 0xb89868, Math.PI / 2], [12, 4, 4, 0xc8a878, -Math.PI / 2], [12, 9, 4, 0xd4b488, -Math.PI / 2], [-18, 16, 5, 0xb89868, 0], [18, 16, 5, 0xc8a878, 0], [-8.5, 17, 4, 0xd4b488, 0], [8.5, 17, 4, 0xb89868, 0]]) {
    place(shop(w, c), x, z, r); const rot = Math.abs(r) > 1; addObs(x, z, rot ? 4.4 : w + 0.4, rot ? w + 0.4 : 4.4);
  }
  // ================= Cohong merchant's hall (west) =================
  const hall = new THREE.Group(); hall.add(box(9, 4, 6, 0xb84a2a, 0, 2, 0)); hall.add(box(9.6, 0.4, 6.6, 0x3a2a1a, 0, 4.2, 0));
  const roof = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 1, 1, 4, 1), mat(0x2f5a4a)); roof.rotation.y = Math.PI / 4; roof.scale.set(8, 2.2, 5.4); roof.position.y = 5.5; hall.add(roof);
  for (let i = 0; i < 4; i++) hall.add(box(0.5, 4, 0.5, RED, -3 + i * 2, 2, 3.1));
  hall.add(box(3, 0.8, 0.1, 0xd4a017, 0, 4.6, 3.35));
  shadowAll(hall); place(hall, -22, 3, Math.PI / 2); addObs(-22, 3, 6.6, 9.6);
  for (let i = 0; i < 6; i++) { const c = teaChest(); place(c, -17 + (i % 3) * 1.1, -3 + Math.floor(i / 3) * 1.1); }
  addObs(-15.9, -2.45, 3.4, 2.3);
  // tea stalls in the square
  [[-6, -6], [-2, -8], [2, -8]].forEach(([x, z], i) => { place(stall([0x2f8a4a, RED, 0xd4a017][i], [[0x6b8a3a, 0xa8582a], [0xe8dcc0, 0x2f5a8a], [0x8a5a2a, 0xd4a017]][i]), x, z); addObs(x, z, 2.4, 1.3); });

  // ================= Lin Zexu's lime trenches (east) =================
  for (let i = 0; i < 3; i++) { const t = box(6, 0.15, 1.6, 0xe8e8e0, 22, 0.08, -4 + i * 3.2); scene.add(t); scene.add(box(6.4, 0.3, 0.2, 0x8a7a6a, 22, 0.15, -4.9 + i * 3.2)); }
  addRect(18.8, 25.2, -5, 3);
  for (let i = 0; i < 5; i++) { const c = opiumChest(); place(c, 17 + (i % 3) * 1.1, 5 + Math.floor(i / 3) * 1.1); }
  addObs(18.1, 5.5, 3.4, 2.3);
  scene.add(box(0.12, 5, 0.12, 0x3a2a1a, 26, 2.5, 6)); const banner = box(0.05, 2.6, 1, 0xd4a017, 26, 3.4, 6.55); scene.add(banner);
  updaters.push((dt, t) => { banner.rotation.y = Math.sin(t * 1.6) * 0.3; });

  for (const [x, z] of [[-26, 14], [26, 14], [-26, -6], [-9, 12], [9, 12]]) { place(roundTree(1.6, 0x4f8f3a), x, z); addObs(x, z, 1, 1); }
  for (const [x, z] of [[-3, 21], [3, 21]]) { place(palm(5), x, z); addObs(x, z, 0.6, 0.6); }
  addClouds(scene, updaters, 5);
  const portal = addPortal(scene, updaters, 0, 25.5);
  return { obstacles, updaters, portal, groundY: () => 0, portalPos: [0, 25.5] };
}
