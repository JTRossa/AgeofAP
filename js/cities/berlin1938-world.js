// Blocky Berlin, the grey morning of 10 November 1938, after the November Pogrom ("Kristallnacht") in the old
// Scheunenviertel: Jewish-owned shops with smashed windows and glass across the pavement, the Neue Synagoge on
// Oranienburger Strasse with its golden dome (smoke still rising from the vestibule), the Jewish school, an
// advertising column, tram tracks and Friedrichstrasse station, where the Kindertransport trains would leave.
// Deliberately no Nazi symbols anywhere in the scene.
import * as THREE from 'three';
import { createWorld, addPortal, roundTree, box, mat, dome } from './common.js';

const FACADE = [0xb8ae9a, 0xa89e8a, 0xc0b8a4, 0x9a9488];

function shop(i, broken) {
  const g = new THREE.Group(); const c = FACADE[i % 4];
  g.add(box(6, 10, 5, c, 0, 5, 0)); g.add(box(0.12, 0.8, 4.6, 0x2a3a2a, 3.04, 3.6, 0));
  for (let r = 0; r < 2; r++) for (const z of [-1.4, 1.4]) g.add(box(0.1, 1.3, 1, 0x2a3040, 3.02, 5.8 + r * 2.2, z));
  if (broken) { g.add(box(0.1, 2.4, 3.6, 0x1b1b1b, 3.02, 1.6, 0)); for (let k = 0; k < 5; k++) { const sh = box(0.06, 0.4 + k * 0.15, 0.2 + k * 0.1, 0xc8dce8, 3.06, 2.5 + (k % 2) * 0.7, -1.6 + k * 0.8); sh.rotation.x = k * 0.7; g.add(sh); } }
  else g.add(box(0.1, 2.4, 3.6, 0x6a8aa0, 3.02, 1.6, 0));
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return g;
}

export function buildBerlin1938(scene, lowGfx = false) {
  const W = createWorld(scene, { lowGfx, sky: 0x9aa0a8, fog: 0xa8acb0, hemi: 0xe4e4e8, hemiGround: 0x5a5a5a, sunColor: 0xe0e2e8, sunI: 1.4, ground: ['#7a7a72', '#84847a', '#72726a'], paving: ['#8e8c86', '#989690', '#84827c'], sunPos: [-12, 26, 12] });
  const { obstacles, updaters, addObs, addRect, place, pave, shadowAll } = W;
  pave(0, 4, 4, 44); pave(0, -2, 44, 4);
  for (const x of [-0.8, 0.8]) scene.add(box(0.12, 0.04, 44, 0x5a5a5e, x, 0.03, 4)); // tram rails

  // ================= Shops (west), three of them wrecked, glass on the pavement =================
  [[-12, 0], [-6, 1], [6, 2], [12, 3]].forEach(([z, i]) => { place(shop(i, i !== 3), -14, z); addObs(-14, z, 6.4, 5.4); });
  const glass = new THREE.MeshStandardMaterial({ color: 0xd8e8f0, roughness: 0.1, metalness: 0.6, transparent: true, opacity: 0.85 });
  for (let i = 0; i < (lowGfx ? 30 : 90); i++) { const g = new THREE.Mesh(new THREE.BoxGeometry(0.18 + (i % 3) * 0.08, 0.02, 0.12 + (i % 4) * 0.06), glass); g.position.set(-10.6 + (i * 0.37) % 3.4, 0.03, [-12, -6, 6][i % 3] - 2.4 + (i * 0.71) % 4.8); g.rotation.y = i * 1.3; scene.add(g); }
  for (const [x, z] of [[-9.6, 4.6], [-9.2, 7.4], [-10, -5.2]]) { scene.add(box(0.8, 0.5, 0.6, 0x7a5a3a, x, 0.25, z)); }
  // ================= Neue Synagoge (north): golden dome, smoke from the vestibule =================
  const syn = new THREE.Group(); syn.add(box(14, 12, 10, 0xb0704a, 0, 6, 0));
  for (const x of [-5.6, 5.6]) { syn.add(box(3, 16, 3, 0xa8683e, x, 8, 4)); const d = dome(1.6, 0xd4a017, 16); d.position.x = x; d.position.z = 4; syn.add(d); }
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.4, 4, 16), mat(0xb0704a)); drum.position.set(0, 14, 2); syn.add(drum);
  const big = dome(3.6, 0xd4a017, 16, true); big.position.z = 2; big.scale.y = 1.4; syn.add(big);
  syn.add(box(3.6, 5, 0.2, 0x2a1a12, 0, 2.5, 5.05)); for (const x of [-3, 3]) syn.add(box(1.6, 3, 0.15, 0x3a4a6a, x, 7, 5.05));
  shadowAll(syn); place(syn, 0, -28); addObs(0, -28, 14.4, 10.4);
  const puffs = []; for (let i = 0; i < (lowGfx ? 5 : 10); i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), new THREE.MeshStandardMaterial({ color: 0x5a5a5a, transparent: true, opacity: 0.4, depthWrite: false })); m.userData = { ph: i / 10 }; scene.add(m); puffs.push(m); }
  updaters.push((dt, t) => puffs.forEach(m => { const u = (t * 0.06 + m.userData.ph) % 1; m.position.set(1 + u * 3, 3 + u * 18, -22.6); m.scale.setScalar(1 + u * 2.5); m.material.opacity = 0.4 * (1 - u); }));
  // ================= Friedrichstrasse station (east) and the Jewish school =================
  const st = new THREE.Group(); st.add(box(10, 8, 7, 0x8a7a6a, 0, 4, 0)); const arch = new THREE.Mesh(new THREE.CylinderGeometry(4.6, 4.6, 7.2, 20, 1, false, 0, Math.PI), mat(0x5a6a7a, { metalness: 0.3 })); arch.rotation.z = Math.PI / 2; arch.rotation.y = Math.PI / 2; arch.position.y = 8; st.add(arch);
  st.add(box(0.1, 3, 3, 0x1b1b1b, -5.02, 1.5, 0)); st.add(box(0.1, 1.4, 1.4, 0xf0ebe0, -5.04, 6.4, 0));
  shadowAll(st); place(st, 17, -10); addObs(17, -10, 10.4, 7.4);
  const sch = new THREE.Group(); sch.add(box(8, 7, 6, 0xc0b49a, 0, 3.5, 0)); for (let r = 0; r < 2; r++) for (const z of [-2, 0, 2]) sch.add(box(0.1, 1.2, 1, 0x2a3040, -4.02, 2.6 + r * 2.4, z)); sch.add(box(0.1, 2.2, 1.4, 0x3a2a1a, -4.02, 1.1, -0.2));
  shadowAll(sch); place(sch, 16, 10); addObs(16, 10, 8.4, 6.4);
  // ================= Advertising column, lamp posts, trees =================
  const col = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 3.6, 16), mat(0xe8e0c8)); col.position.set(8, 1.8, 3); col.castShadow = true; scene.add(col);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, 0.3, 16), mat(0x3a4a3a)); cap.position.set(8, 3.75, 3); scene.add(cap); addObs(8, 3, 1.8, 1.8);
  for (const z of [-14, 8, 18]) { scene.add(box(0.2, 4.6, 0.2, 0x2a2a2e, -2.6, 2.3, z)); scene.add(box(0.6, 0.4, 0.6, 0xe8e0b8, -2.6, 4.6, z)); }
  for (const [x, z] of [[-8, 21], [10, 21], [-8, -18], [8, -18]]) { place(roundTree(1.4, 0x7a7a4a), x, z); addObs(x, z, 1, 1); }
  addRect(-24, -21, -16, 16);
  const portal = addPortal(scene, updaters, 0, 25.5);
  return { obstacles, updaters, portal, groundY: () => 0, portalPos: [0, 25.5] };
}
