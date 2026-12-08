// Blocky Elmina, 1700 CE: the white castle of São Jorge da Mina on its rocky point, held by the Dutch West India
// Company, with its sea gate; Fort Coenraadsburg on St. Jago hill across the Benya lagoon; the African town of Edina
// with mud-walled thatched houses, a market under a great shade tree, strip looms, and surf canoes on the beach.
import * as THREE from 'three';
import { createWorld, addPortal, addClouds, addWater, stall, palm, roundTree, box, mat } from './common.js';
import { carrack } from './lisbon-world.js';

const WHITE = 0xf0ece2, MUD = 0xa8724a, THATCH = 0xc8a850, ROCK = 0x7a6a5a;

function mudHouse(w = 4, d = 3.4) {
  const g = new THREE.Group(); g.add(box(w, 2.4, d, MUD, 0, 1.2, 0)); g.add(box(w, 0.3, d, 0xe8dcc0, 0, 0.15, 0));
  const r = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 1, 1, 4, 1), mat(THATCH)); r.rotation.y = Math.PI / 4; r.scale.set(w * 0.82, 1.8, d * 0.82); r.position.y = 3.3; g.add(r);
  g.add(box(0.9, 1.6, 0.1, 0x3a2a1a, 0, 0.8, d / 2 + 0.03));
  for (let i = 0; i < 3; i++) g.add(box(0.2, 0.2, 0.06, 0xf2ede0, -w / 2 + 0.6 + i * 0.4, 1.8, d / 2 + 0.03)); // painted marks
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return g;
}
function surfCanoe(c = 0x6b4423) {
  const g = new THREE.Group(); g.add(box(1, 0.6, 6, c, 0, 0.3, 0)); g.add(box(0.8, 0.12, 5.6, 0x3a2a1a, 0, 0.62, 0));
  g.add(box(0.9, 0.5, 0.6, 0xa8281c, 0, 0.5, 2.9)); g.add(box(0.9, 0.5, 0.6, 0xd4a017, 0, 0.5, -2.9));
  for (let i = 0; i < 3; i++) g.add(box(0.1, 0.1, 1.6, 0xc8a06a, 0.6, 0.4, -1.5 + i * 1.5)); // paddles
  return g;
}
function loom() {
  const g = new THREE.Group();
  for (const [x, z] of [[-0.6, -0.6], [0.6, -0.6], [-0.6, 0.6], [0.6, 0.6]]) g.add(box(0.15, 2, 0.15, 0x6b4423, x, 1, z));
  g.add(box(1.4, 0.1, 0.1, 0x6b4423, 0, 2, -0.6)); g.add(box(1.4, 0.1, 0.1, 0x6b4423, 0, 2, 0.6));
  g.add(box(0.5, 0.04, 5, 0xd4a017, 0, 0.9, 2.6)); for (let i = 0; i < 8; i++) g.add(box(0.5, 0.05, 0.3, i % 2 ? 0x2f7a4a : 0xa8281c, 0, 0.92, 0.6 + i * 0.6));
  g.add(box(0.6, 0.5, 0.6, 0x6b4423, 0, 0.25, -1.2)); // the weaver's seat
  return g;
}

export function buildElmina(scene, lowGfx = false) {
  const W = createWorld(scene, { lowGfx, sky: 0x9ccbe8, fog: 0xd2e2e6, ground: ['#b89a6a', '#c2a474', '#ae9060'], paving: ['#d8c4a0', '#e2ceaa', '#cebaa0'], sunPos: [10, 40, 8] });
  const { obstacles, updaters, addObs, addRect, place, pave, shadowAll } = W;
  pave(0, 4, 18, 16); pave(0, 18, 4, 16);

  // ================= The Atlantic (west) and the Benya lagoon (north) =================
  addWater(scene, updaters, -60, 0, 76, 160, '#2f7a98', 0.02); addRect(-90, -22.6, -80, 80);
  addWater(scene, updaters, 20, -48, 120, 50, '#4a8a80', 0.008); addRect(-22.6, 80, -80, -22.6);
  for (let i = 0; i < 12; i++) scene.add(box(1.6 + (i % 3), 0.8 + (i % 2) * 0.6, 1.4, ROCK, -23 + (i % 2), 0.3, -22 + i * 2.4)); // rocky shore
  const ships = [];
  [[-36, -8, 0.2, 1.2], [-40, 10, -0.3, 1]].forEach(([x, z, r, s]) => { const c = carrack(s, 0xf2ede0, 0xf2a020); place(c, x, z, Math.PI / 2 + r); ships.push(c); });
  updaters.push(() => { const t = performance.now() / 1000; ships.forEach((s, i) => { s.position.y = Math.sin(t * 0.8 + i) * 0.12; }); });

  // ================= São Jorge da Mina castle (north-west) =================
  const cs = new THREE.Group();
  cs.add(box(16, 7, 14, WHITE, 0, 3.5, 0)); cs.add(box(16.4, 0.5, 14.4, 0xd8d2c4, 0, 7.2, 0));
  for (const [x, z] of [[-8, -7], [8, -7], [-8, 7], [8, 7]]) { cs.add(box(3.4, 9, 3.4, WHITE, x, 4.5, z)); for (let i = 0; i < 3; i++) cs.add(box(0.7, 0.8, 0.7, WHITE, x - 1.1 + i * 1.1, 9.4, z + 1.4)); }
  for (let i = 0; i < 8; i++) cs.add(box(0.9, 0.8, 0.9, WHITE, -6.3 + i * 1.8, 7.8, 7)); // crenels
  cs.add(box(4, 5, 4, 0xe8e2d4, -2, 9.5, -2)); const rf = new THREE.Mesh(new THREE.ConeGeometry(3.2, 2, 4), mat(0x8a4a2a)); rf.rotation.y = Math.PI / 4; rf.position.set(-2, 13, -2); cs.add(rf);
  cs.add(box(0.1, 4, 0.1, 0x3a2a1a, 2, 9.5, 2)); cs.add(box(1.8, 0.4, 0.04, 0xa8281c, 2.9, 11, 2)); cs.add(box(1.8, 0.4, 0.04, 0xf2ede0, 2.9, 10.6, 2)); cs.add(box(1.8, 0.4, 0.04, 0x1f4a8a, 2.9, 10.2, 2));
  cs.add(box(2.6, 3.6, 0.2, 0x3a2a1a, 0, 1.8, 7.05)); // the land gate (south, toward the town)
  cs.add(box(0.2, 2.4, 1.2, 0x1b1410, -8.05, 1.2, 1.5)); // the sea gate (west), the "door of no return"
  shadowAll(cs); place(cs, -12, -12, 0); addObs(-12, -12, 19.4, 17.4);

  // ================= Fort Coenraadsburg on St. Jago hill (north-east) =================
  const hill = new THREE.Mesh(new THREE.CylinderGeometry(7, 10, 3.6, 10), mat(0x8a8a5a)); hill.position.set(19, 1.8, -15); scene.add(hill);
  const ft = new THREE.Group(); ft.add(box(8, 4, 8, WHITE, 0, 2, 0)); for (const [x, z] of [[-4, -4], [4, -4], [-4, 4], [4, 4]]) ft.add(box(2.4, 5, 2.4, WHITE, x, 2.5, z));
  shadowAll(ft); ft.position.set(19, 3.6, -15); scene.add(ft); addObs(19, -15, 20, 16);

  // ================= Edina: the African town =================
  for (const [x, z, r] of [[-8, 13, 0], [-14, 6, Math.PI / 2], [-14, 16, Math.PI / 2], [-7, 21, 0], [8, 21, 0], [14, 15, -Math.PI / 2], [21, 4, -Math.PI / 2], [22, 20, Math.PI], [-21, 22, 0], [14, -4, 0], [7, -8, 0]]) {
    place(mudHouse(), x, z, r); const rot = Math.abs(r) > 1 && Math.abs(r) < 2; addObs(x, z, rot ? 3.8 : 4.4, rot ? 4.4 : 3.8);
  }
  // the market under a great shade tree
  const tree = roundTree(2.6, 0x3a7a2a); place(tree, 4, -1); addObs(4, -1, 1.4, 1.4);
  const goods = [[0xd4a017, 0xd4a017], [0xa8281c, 0x2f7a4a], [0xe8dcc0, 0x8a5a2a], [0x6a6a70, 0xd4a017]];
  [[-6, 3], [-2, 7], [8, 6], [10, 1.6]].forEach(([x, z], i) => { place(stall([0xd4a017, 0xa8281c, 0x2f7a4a, 0x1f4a8a][i], goods[i]), x, z, 0); addObs(x, z, 2.4, 1.3); });
  // strip looms
  for (const [x, z] of [[11.4, 7], [13.4, 7]]) { const l = loom(); place(l, x, z); addObs(x, z + 1, 1.6, 6); }
  // surf canoes on the beach
  [[-19.6, 2, 0.1], [-19, 9, -0.1], [-20, 14.6, 0.05]].forEach(([x, z, r], i) => { place(surfCanoe([0x6b4423, 0x5a3a22, 0x7a5a3a][i]), x, z, r); addObs(x, z, 1.4, 6.2); });
  for (const [x, z] of [[-17, -1], [-22, 26], [18, 26], [24, 10], [-10, 26], [25, -4]]) { place(palm(5 + (Math.abs(x) % 3)), x, z); addObs(x, z, 0.7, 0.7); }
  addClouds(scene, updaters, 5);
  const portal = addPortal(scene, updaters, 0, 25.5);
  return { obstacles, updaters, portal, groundY: () => 0, portalPos: [0, 25.5] };
}
