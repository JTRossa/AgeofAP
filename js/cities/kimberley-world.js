// Blocky Kimberley, 1888: the Big Hole to the north, ringed by windlasses and ropes; corrugated-iron shacks and the
// De Beers office; a walled compound where African migrant workers were locked in for their contracts (east);
// an ox-wagon; the new railway station from the Cape (west); and the dry, flat veld all around.
import * as THREE from 'three';
import { createWorld, addPortal, addClouds, stall, box, mat } from './common.js';

const IRON = 0xa8acb0, RUST = 0x8a5a3a, WOOD = 0x6b4423, EARTH = 0x9a7a5a;

function shack(w = 5, col = IRON) {
  const g = new THREE.Group(); g.add(box(w, 3, 4, col, 0, 1.5, 0));
  const r = box(w + 0.4, 0.15, 4.6, 0x8a8e92, 0, 3.2, 0); r.rotation.x = 0.12; g.add(r);
  for (let i = 0; i < Math.floor(w / 0.6); i++) g.add(box(0.05, 3, 0.05, 0x7a7e82, -w / 2 + 0.3 + i * 0.6, 1.5, 2.03)); // corrugations
  g.add(box(1.1, 2.2, 0.1, WOOD, 0, 1.1, 2.06)); g.add(box(1, 0.8, 0.1, 0x2a3a4a, w / 2 - 1, 1.8, 2.06));
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return g;
}
function windlass() {
  const g = new THREE.Group(); for (const x of [-0.8, 0.8]) g.add(box(0.15, 1.6, 0.15, WOOD, x, 0.8, 0));
  const d = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 1.6, 8), mat(WOOD)); d.rotation.z = Math.PI / 2; d.position.y = 1.5; g.add(d);
  g.add(box(0.06, 0.06, 0.6, 0x3a2a1a, 0.9, 1.5, 0.25));
  g.traverse(m => { if (m.isMesh) m.castShadow = true; }); return g;
}
function oxWagon() {
  const g = new THREE.Group(); g.add(box(1.8, 0.6, 5, WOOD, 0, 1, 0));
  const tilt = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 3.4, 12, 1, false, 0, Math.PI), mat(0xe8dcc0)); tilt.rotation.z = Math.PI / 2; tilt.rotation.y = Math.PI / 2; tilt.position.set(0, 1.3, -0.6); g.add(tilt);
  for (const [x, z] of [[-1, -1.8], [1, -1.8], [-1, 1.8], [1, 1.8]]) { const w = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.08, 6, 14), mat(0x3a2a1a)); w.rotation.y = Math.PI / 2; w.position.set(x, 0.6, z); g.add(w); }
  for (let i = 0; i < 2; i++) { const ox = box(0.8, 0.9, 1.8, i ? 0x5a3a22 : 0xe8dcc0, 0, 0.9, 3.6 + i * 2.2); g.add(ox); }
  g.traverse(m => { if (m.isMesh) m.castShadow = true; }); return g;
}

export function buildKimberley(scene, lowGfx = false) {
  const W = createWorld(scene, { lowGfx, sky: 0x9cc8ec, fog: 0xe0d8c8, hemi: 0xfff4e0, ground: ['#b8a07a', '#c2aa84', '#ac9470'], paving: ['#c8b494', '#d2be9e', '#bca888'], sunPos: [10, 38, 12] });
  const { obstacles, updaters, addObs, addRect, place, pave, shadowAll } = W;
  pave(0, -2, 30, 6); pave(0, 10, 4, 26);

  // ================= The Big Hole (north) =================
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(9, 10, 1.2, 32, 1, true), mat(EARTH)); rim.position.set(0, 0.6, -17); scene.add(rim);
  const pit = new THREE.Mesh(new THREE.CircleGeometry(9, 32), mat(0x2a2018)); pit.rotation.x = -Math.PI / 2; pit.position.set(0, 0.05, -17); scene.add(pit);
  for (let i = 0; i < 6; i++) { const ring = new THREE.Mesh(new THREE.TorusGeometry(8.6 - i * 1.3, 0.3, 4, 32), mat(i % 2 ? 0x6a5a4a : 0x5a4a3a)); ring.rotation.x = Math.PI / 2; ring.position.set(0, 0.1, -17); scene.add(ring); }
  addRect(-10, 10, -27, -7.6);
  for (let i = 0; i < 9; i++) { const a = Math.PI * (0.1 + i * 0.1) + Math.PI; const x = Math.cos(a) * 10.6, z = -17 - Math.sin(a) * 10.6; if (z > -9.5) continue; const w = windlass(); place(w, x, z, -a); addObs(x, z, 1.8, 0.8); }
  // aerial ropeways into the pit
  for (let i = 0; i < 5; i++) { const x = -6 + i * 3; const rope = box(0.04, 0.04, 12, 0x3a2a1a, x, 2.5, -12); rope.rotation.x = 0.32; scene.add(rope); }
  const bucket = box(0.5, 0.5, 0.5, RUST, 0, 2, -12); scene.add(bucket);
  updaters.push((dt, t) => { const u = (t * 0.15) % 1; bucket.position.set(0, 0.3 + u * 3.2, -16 + u * 6); });

  // ================= Shacks, the De Beers office and a canteen =================
  for (const [x, z, w, c, r] of [[-15, -4, 5, IRON, Math.PI / 2], [-15, 3, 5, RUST, Math.PI / 2], [-10, 14, 5, IRON, Math.PI / 2], [10, 14, 5, RUST, -Math.PI / 2], [-20, 10, 4, IRON, Math.PI / 2]]) {
    place(shack(w, c), x, z, r); addObs(x, z, 4.4, w + 0.4);
  }
  const office = new THREE.Group(); office.add(box(9, 4, 5, 0xe8dcc0, 0, 2, 0)); office.add(box(9.6, 0.3, 6.4, 0x8a8e92, 0, 4.1, 0.4));
  for (let i = 0; i < 5; i++) office.add(box(0.2, 3.8, 0.2, 0xf0ebe0, -4 + i * 2, 1.9, 3.3)); // veranda posts
  office.add(box(3.6, 0.7, 0.1, 0x1f3a2a, 0, 3.4, 2.55));
  shadowAll(office); place(office, 16, -2, -Math.PI / 2); addObs(16, -2, 6.4, 9.6);
  // ================= The closed compound (east) =================
  const wallC = 0xb8a890;
  scene.add(box(0.6, 3.2, 12, wallC, 21, 1.6, 12)); scene.add(box(8, 3.2, 0.6, wallC, 25, 1.6, 6)); scene.add(box(8, 3.2, 0.6, wallC, 25, 1.6, 18));
  addRect(20.6, 30, 5.6, 18.4);
  const gate = box(0.2, 2.6, 2.4, 0x3a3a3e, 20.6, 1.3, 12); scene.add(gate);
  for (let i = 0; i < 6; i++) scene.add(box(0.05, 0.5, 0.05, 0x5a5a5e, 21, 3.4, 7 + i * 2)); // wire on top
  // ================= Railway station (west) and ox-wagon =================
  scene.add(box(4, 0.2, 60, 0x8a8278, -25, 0.1, 0)); for (let i = 0; i < 30; i++) scene.add(box(3.4, 0.22, 0.4, WOOD, -25, 0.15, -29 + i * 2));
  for (const x of [-25.8, -24.2]) scene.add(box(0.15, 0.15, 60, 0x5a5a60, x, 0.3, 0));
  addRect(-27.2, -22.8, -30, 30);
  const stn = shack(7, 0xe8dcc0); place(stn, -19.5, -12, Math.PI / 2); addObs(-19.5, -12, 4.4, 7.4);
  const ow = oxWagon(); place(ow, 8, 3.5, 0.2); addObs(8, 5, 2.4, 9);
  [[-4, 3], [-8, 3]].forEach(([x, z], i) => { place(stall([0x8a5a3a, 0x2f6a8a][i], [[0xe8dcc0, 0x6b8a3a], [0xd4a017, 0xa8582a]][i]), x, z); addObs(x, z, 2.4, 1.3); });
  addClouds(scene, updaters, 4);
  const portal = addPortal(scene, updaters, 0, 25.5);
  return { obstacles, updaters, portal, groundY: () => 0, portalPos: [0, 25.5] };
}
