// Blocky Saint-Domingue, August 1791: the edge of the port of Cap-Français (north) with its harbor, church, colonial
// houses with balconies and the Place d'Armes; and to the south the Northern Plain, with cane fields, a sugar mill and
// its boiling house, the enslaved workers' cabins, provision grounds on the hills, mountain forest, and columns of
// smoke where the plantations burn.
import * as THREE from 'three';
import { createWorld, addPortal, addClouds, addWater, palm, roundTree, box, mat } from './common.js';
import { carrack } from './lisbon-world.js';

const STONE = 0xe8dcc4, WOOD = 0x6b4423, ROOF = 0xa8582a, CANE = 0x7aa83a;

function colonialHouse(w = 6, d = 5) {
  const g = new THREE.Group(); g.add(box(w, 3, d, STONE, 0, 1.5, 0)); g.add(box(w, 2.6, d, 0xd8c8a8, 0, 4.3, 0));
  g.add(box(w + 0.2, 0.15, 1.2, WOOD, 0, 3, d / 2 + 0.6)); for (let i = 0; i < 4; i++) g.add(box(0.12, 1, 0.12, WOOD, -w / 2 + 0.5 + i * (w - 1) / 3, 3.6, d / 2 + 1.1)); // balcony
  for (let i = 0; i < 3; i++) { g.add(box(0.9, 1.6, 0.1, 0x2a5a3a, -w / 2 + 1.2 + i * (w - 2.4) / 2, 1.3, d / 2 + 0.03)); g.add(box(0.9, 1.4, 0.1, 0x2a5a3a, -w / 2 + 1.2 + i * (w - 2.4) / 2, 4.4, d / 2 + 0.03)); }
  const r = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 1, 1, 4, 1), mat(ROOF)); r.rotation.y = Math.PI / 4; r.scale.set(w * 0.78, 1.8, d * 0.78); r.position.y = 6.5; g.add(r);
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return g;
}
function cabin() {
  const g = new THREE.Group(); g.add(box(3, 2, 2.6, 0x9a7a5a, 0, 1, 0));
  const r = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 1, 1, 4, 1), mat(0xb89a5a)); r.rotation.y = Math.PI / 4; r.scale.set(2.4, 1.6, 2.1); r.position.y = 2.7; g.add(r);
  g.add(box(0.8, 1.4, 0.1, 0x3a2a1a, 0, 0.7, 1.32));
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return g;
}
function caneField(w, d) {
  const g = new THREE.Group();
  for (let x = 0; x < w; x += 0.9) for (let z = 0; z < d; z += 0.9) g.add(box(0.2, 1.6 + ((x * 7 + z * 3) % 1) * 0.8, 0.2, CANE, x - w / 2, 0.9, z - d / 2));
  return g;
}

export function buildSaintDomingue(scene, lowGfx = false) {
  const W = createWorld(scene, { lowGfx, sky: 0xa8b8c8, fog: 0xc8c4bc, ground: ['#7a8a4a', '#84944e', '#708040'], paving: ['#c8b898', '#d2c2a2', '#bcac8c'], sunPos: [10, 36, 12] });
  const { obstacles, updaters, addObs, addRect, place, pave, shadowAll } = W;
  pave(0, -12, 30, 18); pave(0, 10, 4, 30);

  // ================= The harbor (north) =================
  addWater(scene, updaters, 0, -48, 160, 50, '#3a7a98', 0.012); addRect(-90, 90, -80, -22.6);
  scene.add(box(50, 0.6, 1.2, 0x9a8e7a, 0, 0.3, -22));
  const ships = [];
  [[-12, -32, 0.1, 1.1], [14, -34, -0.2, 1.2]].forEach(([x, z, r, s]) => { const c = carrack(s, 0xf2ede0, 0x1f3a8a); place(c, x, z, Math.PI / 2 + r); ships.push(c); });
  updaters.push(() => { const t = performance.now() / 1000; ships.forEach((s, i) => { s.position.y = Math.sin(t * 0.7 + i) * 0.1; }); });

  // ================= The town edge: church, houses, the Place d'Armes =================
  const ch = new THREE.Group(); ch.add(box(8, 7, 12, STONE, 0, 3.5, 0)); ch.add(box(8.6, 2, 1, STONE, 0, 8, 6)); ch.add(box(2.6, 11, 2.6, STONE, -2.8, 5.5, 5.4)); ch.add(box(2.6, 11, 2.6, STONE, 2.8, 5.5, 5.4));
  ch.add(box(2.2, 3.4, 0.2, WOOD, 0, 1.7, 6.05));
  const crf = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 1, 1, 4, 1), mat(ROOF)); crf.rotation.y = Math.PI / 4; crf.scale.set(5.6, 1.8, 8.4); crf.position.y = 7.9; ch.add(crf);
  shadowAll(ch); place(ch, 0, -16); addObs(0, -16, 8.6, 12.6); addObs(0, -10.4, 8.8, 1.4);
  for (const [x, z, r] of [[-12, -16, 0], [12, -16, 0], [-20, -14, Math.PI / 2], [20, -8, -Math.PI / 2], [-12, -4, Math.PI]]) {
    place(colonialHouse(), x, z, r); const rot = Math.abs(r) > 1 && Math.abs(r) < 2; addObs(x, z, rot ? 7.4 : 6.4, rot ? 6.4 : 7.4);
  }
  for (const [x, z] of [[-7.6, -2.4], [7.6, -2.4]]) { place(roundTree(1.2, 0x3a7a2a), x, z); addObs(x, z, 0.8, 0.8); }
  // a wall and gate between town and plain, now guarded
  scene.add(box(14, 2.4, 0.8, STONE, -11, 1.2, 1)); scene.add(box(14, 2.4, 0.8, STONE, 11, 1.2, 1)); addObs(-11, 1, 14, 0.8); addObs(11, 1, 14, 0.8);
  for (const x of [-4.2, 4.2]) scene.add(box(1, 3.6, 1, STONE, x, 1.8, 1));

  // ================= The Northern Plain (south): cane, the mill, cabins, provision grounds =================
  for (const [x, z, w, d] of [[-16, 10, 10, 8], [16, 10, 10, 8], [-17, 22, 8, 6]]) { place(caneField(w, d), x, z); addObs(x, z, w, d); }
  const mill = new THREE.Group(); mill.add(box(6, 4, 5, 0xb8a888, 0, 2, 0)); mill.add(box(1.4, 9, 1.4, 0xa8583a, 2.4, 4.5, -1.6));
  const roller = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, 1, 12), mat(WOOD)); roller.position.set(-4.4, 1, 0); mill.add(roller);
  shadowAll(mill); place(mill, 18, 21); addObs(17, 21, 9, 5.4);
  for (const [x, z, r] of [[-7, 13, 0.2], [-8, 19, -0.2], [7, 14, 0.1], [8, 20, 0.3]]) { place(cabin(), x, z, r); addObs(x, z, 3.4, 3.2); }
  // provision grounds: small garden plots
  for (let i = 0; i < 6; i++) scene.add(box(2.2, 0.3, 2.2, i % 2 ? 0x5a8a3a : 0x6a9a3a, -25.2 + (i % 2) * 2.4, 0.15, 4 + Math.floor(i / 2) * 2.6));
  for (let i = 0; i < 6; i++) { const y = new THREE.Mesh(new THREE.ConeGeometry(0.4, 1.2, 6), mat(0x3a7a2a)); y.position.set(-25.2 + (i % 2) * 2.4, 0.9, 4 + Math.floor(i / 2) * 2.6); scene.add(y); }
  // mountain forest (east and south-east)
  for (const [x, z, h, r] of [[60, 20, 26, 24], [40, 60, 30, 30], [-50, 60, 22, 26]]) { const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 8), mat(0x3a6a3a)); m.position.set(x, h / 2 - 2, z); scene.add(m); }
  for (const [x, z] of [[24, 4], [25, 14], [-25, 26], [24, 26], [-10, 26], [13, 26]]) { place(palm(5), x, z); addObs(x, z, 0.7, 0.7); }
  // smoke over the burning plain
  const smokes = [];
  for (const [x, z] of [[-40, 50], [30, 45], [55, 30], [-60, 20]]) { const col = new THREE.Group(); for (let i = 0; i < 6; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(3 + i * 0.8, 8, 6), new THREE.MeshLambertMaterial({ color: 0x4a4a4a, transparent: true, opacity: 0.55 - i * 0.07 })); s.position.set(i * 1.5, 4 + i * 5, 0); col.add(s); } col.position.set(x, 0, z); scene.add(col); smokes.push(col); }
  updaters.push(dt => smokes.forEach((s, i) => { s.rotation.y += dt * 0.05 * (i % 2 ? 1 : -1); }));
  addClouds(scene, updaters, 3);
  const portal = addPortal(scene, updaters, 0, 25.5);
  return { obstacles, updaters, portal, groundY: () => 0, portalPos: [0, 25.5] };
}
