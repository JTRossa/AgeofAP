// Blocky New Delhi, 15 August 1947, Independence Day: the long avenue of Kingsway (now Kartavya Path) with its
// lawns and water channels, India Gate at the far end, the round colonnade of the Council House, new tricolor flags
// on every pole, a chai stall, a tonga, a flag-maker's table and, on the east side, the tents of refugees arriving
// from the Punjab.
import * as THREE from 'three';
import { createWorld, addPortal, addClouds, addWater, roundTree, box, mat } from './common.js';

const SAND = 0xd8b88a, RED = 0xa8543a;

function flag(scene, updaters, x, z, h = 6) {
  scene.add(box(0.15, h, 0.15, 0xe8e8e8, x, h / 2, z));
  const f = new THREE.Group(); f.add(box(1.8, 0.4, 0.05, 0xf08a2a, 0.9, 0.4, 0)); f.add(box(1.8, 0.4, 0.05, 0xf8f8f0, 0.9, 0, 0)); f.add(box(1.8, 0.4, 0.05, 0x1f7a3a, 0.9, -0.4, 0));
  const w = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.03, 4, 16), mat(0x1f3a8a)); w.position.set(0.9, 0, 0.04); f.add(w);
  f.position.set(x, h - 0.6, z); scene.add(f); updaters.push((dt, t) => { f.rotation.y = Math.sin(t * 1.6 + x + z) * 0.3; });
}

export function buildNewDelhi(scene, lowGfx = false) {
  const W = createWorld(scene, { lowGfx, sky: 0x9ec8e8, fog: 0xd8d0b8, hemi: 0xfff4e0, hemiGround: 0x7a6a4a, sunI: 2.4, ground: ['#8aa05a', '#94aa62', '#829852'], paving: ['#d8c8a8', '#e0d0b0', '#d0c0a0'], sunPos: [8, 34, 10] });
  const { obstacles, updaters, addObs, addRect, place, pave, shadowAll } = W;
  pave(0, 2, 6, 48); pave(0, -2, 52, 4);
  // ================= Water channels along the avenue (with gaps to cross) =================
  for (const x of [-7, 7]) for (const [z0, z1] of [[-26, -6], [2, 14]]) { addWater(scene, updaters, x, (z0 + z1) / 2, 2, z1 - z0, '#5a8aa8', 0.006); addRect(x - 1.1, x + 1.1, z0, z1); }
  // ================= India Gate (north) =================
  const ig = new THREE.Group(); for (const x of [-4, 4]) ig.add(box(4, 16, 4, SAND, x, 8, 0)); ig.add(box(12, 4, 4, SAND, 0, 18, 0)); ig.add(box(9, 2, 3.4, 0xc8a87a, 0, 21, 0)); ig.add(box(5, 1.4, 2.6, SAND, 0, 22.7, 0));
  const arch = new THREE.Mesh(new THREE.CylinderGeometry(2, 2, 4.02, 16, 1, false, 0, Math.PI), mat(SAND)); arch.rotation.x = Math.PI / 2; arch.rotation.z = Math.PI / 2; arch.position.y = 16; ig.add(arch);
  shadowAll(ig); place(ig, 0, -40);
  // ================= Council House (west): a round colonnade =================
  const ch = new THREE.Group(); const drum = new THREE.Mesh(new THREE.CylinderGeometry(9, 9, 6, 32), mat(0xd8c0a0)); drum.position.y = 3; ch.add(drum);
  for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2; ch.add(box(0.5, 5, 0.5, 0xe8d8c0, Math.cos(a) * 9.6, 3.5, Math.sin(a) * 9.6)); }
  const roof = new THREE.Mesh(new THREE.CylinderGeometry(10, 10, 0.8, 32), mat(RED)); roof.position.y = 6.4; ch.add(roof); shadowAll(ch); place(ch, -26, -14); addObs(-26, -14, 20, 20);
  // ================= Chai stall and tonga (west) =================
  const stall = new THREE.Group(); stall.add(box(3, 1.1, 1.6, 0x8a6a3a, 0, 0.55, 0)); stall.add(box(3.4, 0.15, 2, 0xc8281c, 0, 2.6, 0)); for (const x of [-1.5, 1.5]) stall.add(box(0.12, 2.6, 0.12, 0x5a3a1a, x, 1.3, 0.8));
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.35, 0.5, 12), mat(0xb87333, { metalness: 0.6 })); pot.position.set(0.6, 1.35, 0); stall.add(pot);
  shadowAll(stall); place(stall, -11.6, 9, Math.PI / 2); addObs(-11.6, 9, 2, 3.2);
  const tonga = new THREE.Group(); tonga.add(box(1.6, 0.8, 2, 0x6a3a1a, 0, 1.2, 0)); tonga.add(box(1.8, 0.1, 2.2, 0xd8c8a0, 0, 2.6, 0)); for (const x of [-0.9, 0.9]) { const w = new THREE.Mesh(new THREE.TorusGeometry(0.8, 0.08, 6, 16), mat(0x3a2a1a)); w.rotation.y = Math.PI / 2; w.position.set(x, 0.8, 0); tonga.add(w); }
  const horse = new THREE.Group(); horse.add(box(0.7, 0.8, 1.8, 0x7a5a3a, 0, 1.4, 0)); horse.add(box(0.4, 0.9, 0.5, 0x7a5a3a, 0, 2, 1)); for (const [x, z] of [[-0.25, -0.7], [0.25, -0.7], [-0.25, 0.7], [0.25, 0.7]]) horse.add(box(0.15, 1, 0.15, 0x5a3a2a, x, 0.5, z)); horse.position.z = 2.6; tonga.add(horse);
  shadowAll(tonga); place(tonga, -14, 18, 0.2); addObs(-14, 18.6, 2.4, 5.4);
  // ================= Flag-maker's table (east) =================
  const tbl = new THREE.Group(); tbl.add(box(3, 0.9, 1.4, 0x8a6a3a, 0, 0.45, 0)); for (let i = 0; i < 3; i++) tbl.add(box(0.8, 0.05, 0.5, [0xf08a2a, 0xf8f8f0, 0x1f7a3a][i], -0.9 + i * 0.9, 0.93, 0));
  shadowAll(tbl); place(tbl, 12.2, -4, Math.PI / 2); addObs(12.2, -4, 1.6, 3.2);
  // ================= Refugee tents (east) =================
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const x = 17 + i * 3.6, z = 4 + j * 3.6; const t = new THREE.Mesh(new THREE.ConeGeometry(1.4, 1.8, 4), mat([0xc8b898, 0xb8a888, 0xd0c0a0][(i + j) % 3])); t.rotation.y = Math.PI / 4; t.position.set(x, 0.9, z); t.castShadow = true; scene.add(t); addObs(x, z, 1.9, 1.9); }
  for (let i = 0; i < 4; i++) scene.add(box(0.8, 0.6, 0.6, [0x6a4a2a, 0x4a3a2a][i % 2], 16 + i * 1.2, 0.3, 15));
  // ================= Flags along the avenue, trees =================
  for (const z of [-24, -14, 4, 14]) { flag(scene, updaters, -4, z); flag(scene, updaters, 4, z); }
  for (const [x, z] of [[-11, -24], [11, -24], [-11, 22], [11, 22], [-18, 4], [-20, 14]]) { place(roundTree(1.8, 0x4a7a2a), x, z); addObs(x, z, 1, 1); }
  addClouds(scene, updaters, 4);
  const portal = addPortal(scene, updaters, 0, 25.5);
  return { obstacles, updaters, portal, groundY: () => 0, portalPos: [0, 25.5] };
}
