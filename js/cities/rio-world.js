// Blocky Rio de Janeiro, June 1992, the Earth Summit: the Riocentro conference hall to the north, the tents of the
// Global Forum in Flamengo Park, a patch of Atlantic rainforest for the botanists, a beach with the famous wavy
// black-and-white pavement and the sea, Sugarloaf Mountain with its cable car, a favela climbing the hill, and palms.
import * as THREE from 'three';
import { createWorld, addPortal, addClouds, addWater, palm, roundTree, box, mat } from './common.js';

function tent(color, w = 5, d = 4) {
  const g = new THREE.Group(); const roof = new THREE.Mesh(new THREE.ConeGeometry(Math.max(w, d) * 0.75, 2.2, 4), mat(color)); roof.rotation.y = Math.PI / 4; roof.scale.set(w / Math.max(w, d), 1, d / Math.max(w, d)); roof.position.y = 3.3; g.add(roof);
  for (const dx of [-w / 2 + 0.2, w / 2 - 0.2]) for (const dz of [-d / 2 + 0.2, d / 2 - 0.2]) g.add(box(0.12, 2.3, 0.12, 0xe8e8e8, dx, 1.15, dz));
  g.add(box(w * 0.7, 0.8, 1, 0xe8d8b0, 0, 0.4, 0));
  g.traverse(m => { if (m.isMesh) m.castShadow = true; }); return g;
}

export function buildRio(scene, lowGfx = false) {
  const W = createWorld(scene, { lowGfx, sky: 0x8ac8f0, fog: 0xc8e0f0, hemi: 0xffffff, hemiGround: 0x6a8a5a, sunI: 2.6, ground: ['#5a9a3a', '#64a442', '#4e8e34'], paving: ['#e8e4dc', '#f0ece4', '#dcd8d0'], sunPos: [14, 34, 10] });
  const { obstacles, updaters, addObs, addRect, place, pave, shadowAll } = W;
  pave(0, 4, 6, 44); pave(0, -6, 56, 6);
  // ================= The sea and the beach (east) =================
  addWater(scene, updaters, 42, 0, 24, 100, '#2a8ab8', 0.012); addRect(30, 60, -50, 50);
  scene.add(box(6, 0.06, 100, 0xf0e0b0, 27, 0.04, 0));
  // the wavy black-and-white promenade
  for (let z = -40; z < 40; z += 1) { const off = Math.sin(z * 0.8) * 0.6; scene.add(box(1.2, 0.08, 1, 0x1b1b1b, 23 + off, 0.05, z)); scene.add(box(1.2, 0.08, 1, 0xf4f4f4, 22.2 + off * 0.7, 0.05, z)); }
  // ================= Sugarloaf Mountain and the cable car (far south-east) =================
  const sl = new THREE.Mesh(new THREE.SphereGeometry(10, 16, 12), mat(0x6a6a5a)); sl.scale.set(0.8, 2.2, 0.8); sl.position.set(46, 0, 44); scene.add(sl);
  const sl2 = new THREE.Mesh(new THREE.SphereGeometry(7, 14, 10), mat(0x5a7a4a)); sl2.scale.set(1, 1.3, 1); sl2.position.set(30, 0, 52); scene.add(sl2);
  const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 20, 4), mat(0x2a2a2a)); cable.position.set(38, 14.5, 48); cable.rotation.z = Math.PI / 2 - 0.5; cable.rotation.y = -0.4; scene.add(cable);
  const car = box(1.2, 1, 1.2, 0xe8c020); scene.add(car);
  updaters.push((dt, t) => { const u = (Math.sin(t * 0.25) + 1) / 2; car.position.set(30 + u * 16, 9.6 + u * 9.6, 51 - u * 6); });
  // a green mountain behind (Corcovado), far north-west
  const cor = new THREE.Mesh(new THREE.ConeGeometry(16, 30, 10), mat(0x3a6a3a)); cor.position.set(-46, 13, -56); scene.add(cor);
  // ================= Riocentro, the conference hall (north) =================
  const rc = new THREE.Group(); rc.add(box(30, 7, 9, 0xe8e8e8, 0, 3.5, 0)); rc.add(box(30.6, 0.6, 9.6, 0x2a6a8a, 0, 7.3, 0));
  for (let i = 0; i < 10; i++) rc.add(box(2, 5, 0.1, 0x3a7aa8, -13.5 + i * 3, 3, 4.52));
  rc.add(box(10, 1.4, 0.2, 0x2f8a4a, 0, 6.2, 4.6)); rc.add(box(1.8, 1.8, 0.22, 0x2a6ab8, 0, 6.2, 4.62));
  shadowAll(rc); place(rc, 0, -28); addObs(0, -28, 30.6, 9.6);
  const FC = [0x2f8a4a, 0xe8c020, 0x2a6ab8, 0xc8281c, 0xe8e8e8, 0x1b1b1b, 0x7a3a8a, 0xe07a2a, 0x2a8a8a, 0x8a2a2a];
  for (let i = 0; i < 10; i++) { const x = -13.5 + i * 3; scene.add(box(0.12, 6, 0.12, 0xd8d8d8, x, 3, -20)); const f = box(1.3, 0.85, 0.05, FC[i], x + 0.65, 5.4, -20); scene.add(f); updaters.push((dt, t) => { f.rotation.y = Math.sin(t * 1.4 + i) * 0.3; }); }
  // ================= The rainforest garden, for the botanists (west) =================
  const H = [1, 2, 3, 4, 3, 2, 4, 1, 2, 4, 1, 3, 4, 3, 1, 2];
  for (let i = 0; i < 16; i++) { const x = -27 + (i % 4) * 3.2, z = -14 + Math.floor(i / 4) * 3.2, h = H[i]; const t = new THREE.Group(); t.add(box(0.35, 1.5 + h * 1.4, 0.35, 0x5a4030, 0, (1.5 + h * 1.4) / 2, 0)); const cr = new THREE.Mesh(new THREE.SphereGeometry(0.9 + h * 0.25, 10, 8), mat([0x2a6a2a, 0x3a7a2a, 0x2a5a2a, 0x4a8a3a][h - 1])); cr.position.y = 1.8 + h * 1.4; cr.scale.y = 0.75; t.add(cr); shadowAll(t); place(t, x, z); addObs(x, z, 0.8, 0.8); }
  const sign = new THREE.Group(); sign.add(box(0.15, 1.6, 0.15, 0x5a4030, 0, 0.8, 0)); sign.add(box(1.8, 0.9, 0.1, 0x2f6a3a, 0, 1.7, 0)); place(sign, -15.5, -9, Math.PI / 2);
  // ================= The Global Forum tents in Flamengo Park (east, by the beach) =================
  for (const [x, z, c] of [[15, 4, 0x2f8a4a], [15, 12, 0xe8c020], [15, 20, 0x2a6ab8]]) { place(tent(c), x, z, Math.PI / 2); addObs(x, z, 4, 5); }
  // ================= Coconut kiosk (west of the road) =================
  const k = new THREE.Group(); k.add(box(3, 1, 2, 0x2f8a4a, 0, 0.5, 0)); k.add(box(3.6, 0.15, 2.6, 0xe8c020, 0, 2.6, 0)); for (const dx of [-1.6, 1.6]) k.add(box(0.12, 2.6, 0.12, 0x8a6a4a, dx, 1.3, -1));
  for (let i = 0; i < 5; i++) { const co = new THREE.Mesh(new THREE.SphereGeometry(0.25, 8, 6), mat(0x6a9a3a)); co.position.set(-1 + i * 0.5, 1.2, 0.4); k.add(co); }
  shadowAll(k); place(k, -9.6, 10, Math.PI / 2); addObs(-9.6, 10, 2.4, 3.4);
  // ================= A favela climbing the hill (south-west) =================
  const FV = [0xe8a080, 0x8ac8e8, 0xf0d070, 0xe8e8e0, 0xa8d898, 0xe87a6a, 0xc8a8e8];
  for (let i = 0; i < 14; i++) { const x = -30 + (i % 5) * 3.2, z = 14 + Math.floor(i / 5) * 3.4, y = Math.floor(i / 5) * 1.4; const h = new THREE.Group(); h.add(box(2.8, 2.4, 2.8, FV[i % FV.length], 0, 1.2, 0)); h.add(box(0.8, 1.2, 0.08, 0x3a3a3a, 0, 0.6, 1.42)); h.add(box(2.9, 0.15, 2.9, 0x9a9a9a, 0, 2.45, 0)); shadowAll(h); place(h, x, z, 0, y); }
  for (let i = 0; i < 3; i++) scene.add(box(16, 1.4 * i + 0.05, 3.4, 0x7a6a4a, -23.6, (1.4 * i) / 2, 14 + i * 3.4));
  addRect(-32, -15, 12, 24);
  for (const [x, z] of [[-10, -14], [10, -14], [8, 4], [-4, 26], [10, 24], [-14, 0], [20, -10], [20, 28]]) { place(palm(5.5), x, z); addObs(x, z, 0.8, 0.8); }
  addClouds(scene, updaters, 4);
  const portal = addPortal(scene, updaters, 0, 25.5);
  return { obstacles, updaters, portal, groundY: () => 0, portalPos: [0, 25.5] };
}
