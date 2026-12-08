// Blocky Petrograd, 25 October 1917: the Neva along the north with the cruiser Aurora; the long green-and-white
// Winter Palace facing Palace Square and the Alexander Column; a barricade of logs and carts; Smolny Institute,
// the Bolshevik headquarters, to the west; a bakery with a bread queue to the east; a tram line; red banners.
import * as THREE from 'three';
import { createWorld, addPortal, addClouds, addWater, roundTree, box, mat } from './common.js';

const GREEN = 0x5a9a7a, WHITE = 0xf0ebe0, YELLOW = 0xe8c870, RED = 0xb8281c;

function aurora() {
  const g = new THREE.Group(); g.add(box(4, 2.4, 22, 0x5a6066, 0, 1.2, 0)); g.add(box(3.6, 1.4, 9, 0x6a7076, 0, 3, 1));
  for (const z of [-2, 1, 4]) { const f = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.7, 5, 12), mat(0x3a3e44)); f.position.set(0, 5.6, z); g.add(f); }
  for (const z of [-8, 9]) { const t = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 3, 8), mat(0x2a2e34)); t.rotation.x = Math.PI / 2; t.position.set(0, 3, z + (z > 0 ? 1.4 : -1.4)); g.add(t); }
  for (const z of [-5, 7]) g.add(box(0.2, 10, 0.2, 0x2a2a2a, 0, 6, z));
  g.traverse(m => { if (m.isMesh) m.castShadow = true; }); return g;
}
function tram() { const g = new THREE.Group(); g.add(box(2.2, 2.4, 6, 0xc83a2a, 0, 1.6, 0)); g.add(box(2.3, 0.3, 6.2, 0x3a2a1a, 0, 2.9, 0)); for (let i = 0; i < 4; i++) g.add(box(0.05, 0.8, 1, 0xe8e0c8, 1.12, 2.1, -2.2 + i * 1.5)); g.add(box(0.06, 1.4, 0.06, 0x1b1b1b, 0, 3.7, 0)); return g; }

export function buildPetrograd(scene, lowGfx = false) {
  const W = createWorld(scene, { lowGfx, sky: 0x8a96a4, fog: 0xa8b0b8, hemi: 0xe0e4ea, hemiGround: 0x5a5a5a, sunColor: 0xe8ecf4, sunI: 1.7, ground: ['#8a8c88', '#94968e', '#808278'], paving: ['#9a9890', '#a4a29a', '#8e8c84'], sunPos: [-10, 28, 16] });
  const { obstacles, updaters, addObs, addRect, place, pave, shadowAll } = W;
  pave(0, -3, 44, 12); pave(0, 12, 4, 24); pave(0, 8, 54, 3);

  // ================= The Neva and the Aurora (north) =================
  addWater(scene, updaters, 0, -34, 140, 28, '#4a5a66', 0.006); addRect(-70, 70, -48, -20);
  scene.add(box(60, 0.6, 1, 0x9a9890, 0, 0.3, -19.6)); // granite embankment
  const au = aurora(); place(au, 22, -27, Math.PI / 2 + 0.2); updaters.push((dt, t) => { au.position.y = Math.sin(t * 0.6) * 0.05; });
  // ================= The Winter Palace and Palace Square =================
  const wp = new THREE.Group(); wp.add(box(30, 7, 8, GREEN, 0, 3.5, 0)); wp.add(box(30.4, 0.5, 8.4, WHITE, 0, 7.2, 0));
  for (let i = 0; i < 29; i++) { wp.add(box(0.35, 6, 0.35, WHITE, -14.4 + i * 1.03, 3.2, 4.1)); if (i % 2 === 0) wp.add(box(0.7, 1.6, 0.1, 0x2a3a4a, -14 + i * 1.03, 2.2, 4.05)); }
  for (let i = 0; i < 12; i++) wp.add(box(0.3, 0.9, 0.3, WHITE, -13 + i * 2.4, 8, 3.6)); // rooftop statues
  wp.add(box(3, 4, 0.2, 0x3a3a2a, 0, 2, 4.15)); // gates
  shadowAll(wp); place(wp, -4, -14); addObs(-4, -14, 30.4, 8.4);
  const col = new THREE.Group(); col.add(box(2.4, 1.2, 2.4, 0x8a5a4a, 0, 0.6, 0)); col.add(new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.8, 12, 16), mat(0xa86a5a))); col.children[1].position.y = 7.2; col.add(box(1.2, 0.8, 1.2, 0x8a8a6a, 0, 13.6, 0)); col.add(box(0.4, 1.6, 0.4, 0xd4a017, 0, 14.8, 0));
  shadowAll(col); place(col, -4, -3); addObs(-4, -3, 2.6, 2.6);
  // barricade
  for (let i = 0; i < 6; i++) { const l = box(4, 0.6, 0.6, 0x6b4423, -10 + (i % 3) * 0.6, 0.3 + Math.floor(i / 3) * 0.6, -6 + (i % 2) * 0.4); l.rotation.y = 0.2 * (i % 2 ? 1 : -1); scene.add(l); }
  scene.add(box(1.6, 1.2, 2.4, 0x5a3a22, -13, 0.6, -6)); addObs(-11, -6, 6, 1.6);
  // ================= Smolny Institute (west) =================
  const sm = new THREE.Group(); sm.add(box(14, 6, 6, YELLOW, 0, 3, 0)); sm.add(box(14.4, 0.4, 6.4, WHITE, 0, 6.2, 0)); for (let i = 0; i < 8; i++) sm.add(box(0.5, 5.6, 0.5, WHITE, -3.5 + i, 2.8, 3.2)); sm.add(box(8.6, 1.4, 1, WHITE, 0, 6.6, 3.2));
  shadowAll(sm); place(sm, -22, 6, Math.PI / 2); addObs(-22, 6, 6.4, 14.4);
  // ================= Bakery and bread queue (east) =================
  const bk = new THREE.Group(); bk.add(box(7, 4, 5, 0xc8b090, 0, 2, 0)); bk.add(box(7.2, 0.3, 5.2, 0x5a5a5a, 0, 4.1, 0)); bk.add(box(2, 1, 0.1, 0x6b4423, 0, 3.2, 2.55)); bk.add(box(1.4, 2.2, 0.1, 0x3a2a1a, 1.8, 1.1, 2.55)); bk.add(box(1.6, 1.2, 0.1, 0x2a3a4a, -1.6, 1.8, 2.55));
  shadowAll(bk); place(bk, 18, 4, -Math.PI / 2); addObs(18, 4, 5.4, 7.4);
  // ================= Tram line =================
  for (const z of [8.6, 9.4]) scene.add(box(120, 0.05, 0.12, 0x5a5a60, 0, 0.06, z));
  const tr = tram(); place(tr, 0, 9, Math.PI / 2);
  updaters.push((dt, t) => { const c = (t * 4) % 160 - 80; tr.position.x = c * 0.2; tr.visible = Math.abs(c * 0.2) < 13; });
  // ================= Red banners, trees =================
  for (const [x, z] of [[-14.4, 1], [-14.4, 11], [8, -9], [-16, -9]]) { scene.add(box(0.12, 5, 0.12, 0x3a2a1a, x, 2.5, z)); const f = box(0.05, 1.4, 2.2, RED, x, 4.3, z + 1.1); scene.add(f); updaters.push((dt, t) => { f.rotation.y = Math.sin(t * 2 + x) * 0.25; }); addObs(x, z, 0.4, 0.4); }
  for (const [x, z] of [[-6, 18], [6, 18], [24, 14], [-26, 16], [26, -10]]) { place(roundTree(1.4, 0x8a7a3a), x, z); addObs(x, z, 1, 1); }
  addClouds(scene, updaters, 6);
  const portal = addPortal(scene, updaters, 0, 25.5);
  return { obstacles, updaters, portal, groundY: () => 0, portalPos: [0, 25.5] };
}
