// Blocky Philadelphia, 1776 CE: red-brick Georgian streets, the Pennsylvania State House (Independence Hall) with
// its white steeple and bell, Christ Church's tall spire, Franklin's print shop, the market sheds, City Tavern,
// lightning rods on the roofs, and the Delaware River wharves with ships to the east.
import * as THREE from 'three';
import { createWorld, addPortal, addClouds, addWater, stall, roundTree, box, mat } from './common.js';
import { carrack } from './lisbon-world.js';

const BRICK = 0xa8482e, BRICK2 = 0x9a3e28, WHITE = 0xf2ede0, SLATE = 0x4a4a52, WOOD = 0x5a3a22;

function rowHouse(w = 4, d = 4, floors = 3, col = BRICK) {
  const g = new THREE.Group(); const h = floors * 2;
  g.add(box(w, h, d, col, 0, h / 2, 0));
  for (let f = 0; f < floors; f++) for (let i = 0; i < 2; i++) { g.add(box(0.7, 1.1, 0.08, 0x2a3a4a, -w / 4 + i * w / 2, 1.2 + f * 2, d / 2 + 0.04)); g.add(box(0.9, 0.15, 0.1, WHITE, -w / 4 + i * w / 2, 0.6 + f * 2, d / 2 + 0.06)); }
  g.add(box(1, 1.8, 0.1, 0x1f3a2a, w / 4, 0.9, d / 2 + 0.05)); g.add(box(1.4, 0.2, 0.6, WHITE, w / 4, 0.1, d / 2 + 0.3));
  const r = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 1, 1, 4, 1), mat(SLATE)); r.rotation.y = Math.PI / 4; r.scale.set(w * 0.72, 1.6, d * 0.72); r.position.y = h + 0.8; g.add(r);
  g.add(box(0.6, 1.2, 0.6, BRICK2, -w / 2 + 0.5, h + 1.2, 0)); // chimney
  g.add(box(0.06, 1.8, 0.06, 0x8a8a90, 0, h + 2.2, 0)); g.add(new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.3, 6), mat(0xd4a017))); g.children[g.children.length - 1].position.set(0, h + 3.2, 0); // lightning rod
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return g;
}

export function buildPhiladelphia(scene, lowGfx = false) {
  const W = createWorld(scene, { lowGfx, sky: 0x8ec4ee, fog: 0xd0e0ea, ground: ['#7a9a5a', '#84a464', '#709050'], paving: ['#b8a890', '#c2b29a', '#ae9e86'], sunPos: [12, 38, 14] });
  const { obstacles, updaters, addObs, addRect, place, pave, shadowAll } = W;
  pave(0, -2, 26, 18); pave(0, 16, 4, 20); pave(15, 4, 14, 4);

  // ================= The Delaware River and wharves (east) =================
  addWater(scene, updaters, 60, 0, 76, 160, '#4a7a90', 0.01); addRect(22.6, 90, -80, 80);
  for (let i = 0; i < 3; i++) { scene.add(box(4, 0.5, 2, WOOD, 21, 0.25, -14 + i * 12)); }
  const ships = [];
  [[30, -12, 0.1, 1.1], [32, 8, -0.2, 1]].forEach(([x, z, r, s]) => { const c = carrack(s, 0xf2ede0, 0xa8281c); place(c, x, z, r); ships.push(c); });
  updaters.push(() => { const t = performance.now() / 1000; ships.forEach((s, i) => { s.position.y = Math.sin(t * 0.7 + i) * 0.1; }); });
  for (let i = 0; i < 6; i++) scene.add(box(0.8, 0.8, 0.8, i % 2 ? 0x6b4423 : 0x8a5a2a, 19 + (i % 3) * 0.9, 0.4 + Math.floor(i / 3) * 0.8, 5)); addObs(20, 5, 3, 1);

  // ================= The Pennsylvania State House (Independence Hall), north =================
  const sh = new THREE.Group();
  sh.add(box(16, 6, 6, BRICK, 0, 3, 0)); sh.add(box(16.4, 0.4, 6.4, WHITE, 0, 6.1, 0));
  for (let i = 0; i < 7; i++) for (let f = 0; f < 2; f++) { sh.add(box(0.9, 1.6, 0.08, 0x2a3a4a, -6.6 + i * 2.2, 1.6 + f * 2.8, 3.05)); sh.add(box(1.1, 0.15, 0.1, WHITE, -6.6 + i * 2.2, 0.7 + f * 2.8, 3.07)); }
  sh.add(box(1.6, 2.6, 0.1, 0x1f3a2a, 0, 1.3, 3.06));
  const rf = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 1, 1, 4, 1), mat(SLATE)); rf.rotation.y = Math.PI / 4; rf.scale.set(11.6, 1.6, 4.4); rf.position.y = 7; sh.add(rf);
  sh.add(box(4, 9, 4, BRICK, 0, 4.5, -4.6)); sh.add(box(3.2, 3, 3.2, WHITE, 0, 10.5, -4.6)); sh.add(box(2.4, 2.4, 2.4, WHITE, 0, 13.2, -4.6));
  const sp = new THREE.Mesh(new THREE.ConeGeometry(1.2, 3, 8), mat(WHITE)); sp.position.set(0, 16, -4.6); sh.add(sp);
  const bell = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.75, 1, 12), mat(0x8a6a3a)); bell.position.set(0, 10.5, -4.6); sh.add(bell);
  for (const x of [-9.2, 9.2]) { sh.add(box(3, 4, 4, BRICK, x, 2, 0)); }
  shadowAll(sh); place(sh, 0, -17); addObs(0, -17, 21, 6.4); addObs(0, -21.6, 4.2, 4.2);
  for (const x of [-6, -3, 3, 6]) { place(roundTree(1.1, 0x4f8f3a), x, -11.6); addObs(x, -11.6, 0.8, 0.8); }

  // ================= Christ Church (west) =================
  const cc = new THREE.Group(); cc.add(box(7, 6, 11, BRICK, 0, 3, 0)); for (let i = 0; i < 4; i++) cc.add(box(0.1, 2.6, 1, 0x2a3a4a, 3.55, 3, -3.6 + i * 2.4));
  const crf = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 1, 1, 4, 1), mat(SLATE)); crf.rotation.y = Math.PI / 4; crf.scale.set(5, 1.8, 7.8); crf.position.y = 6.9; cc.add(crf);
  cc.add(box(3, 10, 3, BRICK, 0, 5, 6.6)); cc.add(box(2.4, 3, 2.4, WHITE, 0, 11.5, 6.6)); const csp = new THREE.Mesh(new THREE.ConeGeometry(1.1, 6, 8), mat(WHITE)); csp.position.set(0, 16, 6.6); cc.add(csp);
  shadowAll(cc); place(cc, -18, -4); addObs(-18, -4, 7.2, 11.2); addObs(-18, 2.6, 3.2, 3.2);

  // ================= Franklin's print shop and the row houses =================
  const ps = rowHouse(6, 5, 2, BRICK2); ps.add(box(3, 0.8, 0.1, 0xf2ede0, 0, 4.4, 2.56)); place(ps, 10, -3, -Math.PI / 2); addObs(10, -3, 5.4, 6.4);
  for (const [x, z, w, f, r, c] of [[-10, -10.6, 4, 3, 0, BRICK], [10, -10.6, 4, 3, 0, BRICK2], [14.4, -10.6, 4, 2, 0, BRICK], [-8, 9, 4, 3, Math.PI / 2, BRICK2], [-8, 14, 4, 2, Math.PI / 2, BRICK], [8, 14, 4, 3, -Math.PI / 2, BRICK], [8, 20, 4, 2, -Math.PI / 2, BRICK2], [-8, 20, 4, 3, Math.PI / 2, BRICK], [-20, 14, 4, 3, 0, BRICK2], [-14, 20, 4, 2, 0, BRICK], [20, 18, 4, 3, Math.PI, BRICK2]]) {
    place(rowHouse(w, 4, f, c), x, z, r); addObs(x, z, 4.2, 4.2);
  }
  // City Tavern
  const ct = rowHouse(7, 5, 3, BRICK); ct.add(box(1.6, 0.8, 0.1, 0x1f3a2a, -1.6, 2.4, 2.56)); place(ct, 14, 12, -Math.PI / 2); addObs(14, 12, 5.4, 7.4);

  // ================= The market sheds on High Street =================
  const shed = new THREE.Group(); for (let i = 0; i < 5; i++) for (const s of [-1, 1]) shed.add(box(0.3, 2.6, 0.3, BRICK, -6 + i * 3, 1.3, s * 1.6));
  const sr = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 1, 1, 4, 1), mat(0x6a5a4a)); sr.rotation.y = Math.PI / 4; sr.scale.set(9.6, 1.2, 3); sr.position.y = 3.2; shed.add(sr);
  shadowAll(shed); place(shed, -9.5, 5); addObs(-9.5, 5, 13, 3.6);
  [[-13, 5], [-9.5, 5], [-6, 5]].forEach(([x, z], i) => { const st = stall([0x2e6fb5, 0xd4a017, 0x2f8a4a][i], [[0xa8281c, 0xd4a017], [0x6b4423, 0xe8dcc0], [0x2f8a4a, 0xa8281c]][i]); st.scale.setScalar(0.8); place(st, x, z); });
  addClouds(scene, updaters, 5);
  const portal = addPortal(scene, updaters, 0, 25.5);
  return { obstacles, updaters, portal, groundY: () => 0, portalPos: [0, 25.5] };
}
