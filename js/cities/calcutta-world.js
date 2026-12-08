// Blocky Calcutta, November 1858: the Hooghly River to the west with bathing ghats, country boats and a steamer;
// Government House with its dome to the north, facing the green Maidan; the long Writers' Building of the East India
// Company; a jute warehouse on the riverbank; Burrabazar stalls; and banyan trees.
import * as THREE from 'three';
import { createWorld, addPortal, addClouds, addWater, stall, roundTree, palm, box, mat } from './common.js';
import { dome } from './common.js';

const STUCCO = 0xf0e8d8, OCHRE = 0xd8a868, RED = 0xa8402a, WOOD = 0x6b4423;

function steamer() {
  const g = new THREE.Group(); g.add(box(3, 1.4, 11, 0x1b1b1b, 0, 0.7, 0)); g.add(box(2.6, 1.2, 6, 0xf0ebe0, 0, 2, -0.5));
  const f = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.55, 3, 12), mat(0xa8281c)); f.position.set(0, 4, 0); g.add(f);
  for (const z of [-4, 4]) g.add(box(0.15, 6, 0.15, 0x3a2a1a, 0, 4, z));
  const wh = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 0.6, 16), mat(0x5a3a22)); wh.rotation.z = Math.PI / 2; wh.position.set(1.7, 1.3, 0.6); g.add(wh);
  g.traverse(m => { if (m.isMesh) m.castShadow = true; }); return g;
}
function countryBoat(col = 0x7a5a3a) { const g = new THREE.Group(); g.add(box(1.6, 0.6, 5, col, 0, 0.3, 0)); const h = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 2, 10, 1, false, 0, Math.PI), mat(0x8a7a4a)); h.rotation.z = Math.PI / 2; h.rotation.y = Math.PI / 2; h.position.y = 0.6; g.add(h); return g; }
function banyan() {
  const g = new THREE.Group(); g.add(box(1, 3, 1, 0x6b5a4a, 0, 1.5, 0));
  for (const [x, z] of [[-1.6, 0.4], [1.4, -0.8], [0.4, 1.6]]) g.add(box(0.2, 3, 0.2, 0x7a6a5a, x, 1.5, z)); // aerial roots
  const c = new THREE.Mesh(new THREE.SphereGeometry(3, 10, 8), mat(0x3f7a3a)); c.scale.y = 0.55; c.position.y = 4; g.add(c);
  g.traverse(m => { if (m.isMesh) m.castShadow = true; }); return g;
}

export function buildCalcutta(scene, lowGfx = false) {
  const W = createWorld(scene, { lowGfx, sky: 0xb8cce0, fog: 0xd8dcd8, hemi: 0xfff4e0, ground: ['#7a9a4a', '#84a454', '#708f40'], paving: ['#c8b898', '#d2c2a2', '#bcac8c'], sunPos: [12, 34, 14] });
  const { obstacles, updaters, addObs, addRect, place, pave, shadowAll } = W;
  pave(0, -6, 30, 6); pave(0, 6, 4, 30); pave(-12, 4, 6, 16);

  // ================= The Hooghly (west) with ghats =================
  addWater(scene, updaters, -50, 0, 50, 140, '#7a8a6a', 0.006);
  addRect(-80, -24.6, -70, 70);
  for (let i = 0; i < 5; i++) scene.add(box(1, 0.3 + i * 0.12, 10, 0xc8b898, -24.2 + i * 0.9, (0.3 + i * 0.12) / 2, 6)); // ghat steps
  const sm = steamer(); place(sm, -32, -10, 0.1); updaters.push((dt, t) => { sm.position.y = Math.sin(t * 0.8) * 0.06; });
  [[-28, 8, 0.2], [-30, 16, -0.3], [-34, 2, 0.1]].forEach(([x, z, r], i) => { const b = countryBoat(); place(b, x, z, r); updaters.push((dt, t) => { b.position.y = Math.sin(t * 1.3 + i) * 0.06; }); });

  // ================= Government House (north) =================
  const gh = new THREE.Group(); gh.add(box(18, 7, 7, STUCCO, 0, 3.5, 0)); gh.add(box(18.4, 0.4, 7.4, 0xe0d8c8, 0, 7.2, 0));
  for (let i = 0; i < 6; i++) gh.add(box(0.7, 6, 0.7, 0xf8f4ec, -4 + i * 1.6, 3, 3.8));
  gh.add(box(9, 1.2, 1.4, 0xe0d8c8, 0, 6.6, 3.8)); const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 1, 1, 3, 1), mat(0xe0d8c8)); ped.rotation.x = Math.PI / 2; ped.rotation.z = Math.PI; ped.scale.set(5, 0.6, 1.4); ped.position.set(0, 7.6, 3.8); gh.add(ped);
  gh.add(dome(2.2, 0xd8d0c0, 7.4)); gh.add(box(0.15, 4, 0.15, 0x3a2a1a, 0, 11.4, 0)); const fl = box(2.2, 1.3, 0.05, 0x1f2a6a, 1.15, 12.6, 0); gh.add(fl);
  updaters.push((dt, t) => { fl.rotation.y = Math.sin(t * 2) * 0.2; });
  shadowAll(gh); place(gh, 2, -16); addObs(2, -16, 18.4, 7.4);
  // ================= Writers' Building (east) =================
  const wb = new THREE.Group(); wb.add(box(16, 5, 5, RED, 0, 2.5, 0)); wb.add(box(16.4, 0.4, 5.4, 0xe0d8c8, 0, 5.1, 0));
  for (let i = 0; i < 7; i++) { wb.add(box(0.9, 1.4, 0.1, 0x2a3a4a, -6.6 + i * 2.2, 3.4, 2.55)); wb.add(box(0.9, 1.4, 0.1, 0x2a3a4a, -6.6 + i * 2.2, 1.2, 2.55)); }
  shadowAll(wb); place(wb, 19, 2, -Math.PI / 2); addObs(19, 2, 5.4, 16.4);
  // ================= Jute warehouse on the bank (south-west) =================
  const jw = new THREE.Group(); jw.add(box(8, 4, 5, 0x8a7a6a, 0, 2, 0)); const jr = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 1, 1, 4, 1), mat(0x6a6a72)); jr.rotation.y = Math.PI / 4; jr.scale.set(6.4, 1.6, 4.2); jr.position.y = 4.8; jw.add(jr);
  for (let i = 0; i < 6; i++) jw.add(box(1, 0.8, 1, 0xc8a868, -3 + (i % 3) * 1.2, 0.4 + Math.floor(i / 3) * 0.8, 3.2));
  shadowAll(jw); place(jw, -16, 16); addObs(-16, 17.2, 8.4, 7.6);
  // ================= Burrabazar stalls and indigo vats =================
  [[-8, -2], [-8, 3], [-8, 8]].forEach(([x, z], i) => { place(stall([0xd4a017, 0xa8281c, 0x2f8a4a][i], [[0xe8dcc0, 0xd8a868], [0xa8582a, 0xe8c040], [0x6b8a3a, 0xf0ebe0]][i]), x, z, Math.PI / 2); addObs(x, z, 1.3, 2.4); });
  for (let i = 0; i < 3; i++) { scene.add(box(2.6, 0.9, 2.6, 0x8a7a6a, 12 + i * 3, 0.45, 17)); scene.add(box(2.2, 0.05, 2.2, 0x1f2a7a, 12 + i * 3, 0.92, 17)); addObs(12 + i * 3, 17, 2.6, 2.6); }
  // ================= The Maidan, banyans and palms =================
  for (const [x, z] of [[8, 4], [-16, -8], [10, 12]]) { place(banyan(), x, z); addObs(x, z, 1.4, 1.4); }
  for (const [x, z] of [[-3, 20], [3, 20], [-20, 2], [24, -12]]) { place(palm(5.5), x, z); addObs(x, z, 0.6, 0.6); }
  addClouds(scene, updaters, 5);
  const portal = addPortal(scene, updaters, 0, 25.5);
  return { obstacles, updaters, portal, groundY: () => 0, portalPos: [0, 25.5] };
}
