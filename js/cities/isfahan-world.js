// Blocky Isfahan, 1611 CE: Shah Abbas's new capital. Naqsh-e Jahan Square with its two-story arcades and polo goals,
// the Shah Mosque (begun 1611, scaffolding still up), the Sheikh Lotfollah Mosque, the Ali Qapu palace with its
// columned porch, the Qeysarieh bazaar gate, the Zayanderud river with the Si-o-se-pol bridge, and New Julfa.
import * as THREE from 'three';
import { createWorld, addPortal, addClouds, addWater, dome, minaret, pishtaq, poplar, roundTree, stall, flatHouse, box, mat } from './common.js';

const BRICK = 0xd8b88a, BLUE = 0x1f6fb8, TURQ = 0x2aa0b8, CREAM = 0xe8d4a8, WOOD = 0x6b4423;

export function buildIsfahan(scene, lowGfx = false) {
  const W = createWorld(scene, { lowGfx, sky: 0x8cc4f0, fog: 0xd8e2ea, ground: ['#c8b48a', '#d2be94', '#bca87e'], paving: ['#d8c8a8', '#e2d2b2', '#ccbc9c'], sunPos: [18, 36, 8] });
  const { obstacles, updaters, addObs, addRect, place, pave, shadowAll } = W;
  pave(0, -6, 22, 24); pave(0, 13, 4, 18);

  // ================= Naqsh-e Jahan Square: arcade walls (x -12..12, z -18..6) =================
  const arc = (x0, z0, x1, z1) => { // two-story arcade wall segment
    const len = Math.hypot(x1 - x0, z1 - z0), g = new THREE.Group(), n = Math.round(len / 1.6);
    g.add(box(len, 4.2, 1.2, BRICK, 0, 2.1, 0));
    for (let i = 0; i < n; i++) { const x = -len / 2 + (i + 0.5) * len / n; for (const y of [1.1, 3.1]) { g.add(box(0.9, 1.4, 0.1, i % 2 ? 0x2a4a6a : 0x3a5a7a, x, y, 0.62)); g.add(box(1, 0.12, 0.12, TURQ, x, y + 0.75, 0.63)); } }
    g.add(box(len, 0.25, 1.4, CREAM, 0, 4.3, 0));
    shadowAll(g); g.position.set((x0 + x1) / 2, 0, (z0 + z1) / 2); g.rotation.y = -Math.atan2(z1 - z0, x1 - x0); scene.add(g);
    addRect(Math.min(x0, x1) - 0.7, Math.max(x0, x1) + 0.7, Math.min(z0, z1) - 0.7, Math.max(z0, z1) + 0.7);
  };
  arc(-12, -18, -12, -10); arc(-12, -2, -12, 6); arc(12, -18, 12, -10); arc(12, -2, 12, 6);   // west and east, with gaps for Ali Qapu and Lotfollah
  arc(-12, 6, -2.4, 6); arc(2.4, 6, 12, 6);  // south wall with the bazaar gate between
  arc(-12, -18, -4.5, -18); arc(4.5, -18, 12, -18); // north wall either side of the Shah Mosque portal
  // polo goal posts and a long pool
  for (const z of [-15.5, 3.5]) for (const x of [-1.2, 1.2]) { scene.add(box(0.35, 2.6, 0.35, CREAM, x, 1.3, z)); addObs(x, z, 0.5, 0.5); }
  addWater(scene, updaters, 0, -6, 3, 10, '#4aa0c0', 0.01); addRect(-1.6, 1.6, -11, -1);
  scene.add(box(3.4, 0.25, 10.4, CREAM, 0, 0.1, -6));
  for (const z of [-16.4, 4.4]) for (const x of [-10.4, 10.4]) { const t = poplar(5); place(t, x, z); addObs(x, z, 0.8, 0.8); }

  // ================= The Shah Mosque (north): portal, blue dome, minarets; begun 1611 =================
  const sm = new THREE.Group();
  const portal = pishtaq(8, 9, BLUE, TURQ); portal.position.z = 1; sm.add(portal);
  for (const x of [-3.2, 3.2]) { const m = minaret(12, BLUE, TURQ, 0.55); m.position.set(x, 0, 0.6); sm.add(m); }
  sm.add(box(10, 6, 6, BRICK, 0, 3, -4.6));
  const sd = dome(4, BLUE, 6); sd.position.z = -4.6; sd.scale.y = 1.25; sm.add(sd);
  sm.add(box(0.1, 1.2, 0.1, 0xd4a017, 0, 12.2, -4.6));
  // scaffolding: still under construction
  for (let i = 0; i < 6; i++) sm.add(box(0.14, 8, 0.14, WOOD, -5.6 + (i % 3) * 1.4, 4, -1.6 - Math.floor(i / 3) * 6));
  for (let k = 0; k < 3; k++) sm.add(box(3, 0.1, 1.2, WOOD, -4.2, 2 + k * 2.6, -1.6));
  shadowAll(sm); place(sm, 0, -20); addObs(0, -19, 9.4, 2); addObs(0, -24.6, 10.2, 6.2);

  // ================= Sheikh Lotfollah Mosque (east): cream dome, no minarets =================
  const sl = new THREE.Group();
  sl.add(box(5, 6.4, 6, BRICK, 3, 3.2, 0));
  const slp = pishtaq(4, 6.4, BLUE, TURQ); slp.rotation.y = -Math.PI / 2; slp.position.x = 0; sl.add(slp);
  const ld = dome(3, 0xe8c890, 6.4); ld.position.x = 3; sl.add(ld);
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; const s = box(0.15, 1.8, 0.15, BLUE, 3 + Math.cos(a) * 2.6, 7.4, Math.sin(a) * 2.6); sl.add(s); }
  shadowAll(sl); place(sl, 12.6, -6); addObs(15.4, -6, 5.4, 6.4); addObs(12.6, -6, 1.6, 4.4);

  // ================= Ali Qapu palace (west): tall gatehouse with a columned talar porch =================
  const aq = new THREE.Group();
  aq.add(box(6, 6, 6, BRICK, -3, 3, 0));
  aq.add(box(3, 0.4, 6, CREAM, 0.2, 6, 0));
  for (const z of [-2.4, -0.8, 0.8, 2.4]) for (const x of [-1, 1.4]) aq.add(box(0.28, 3, 0.28, WOOD, x, 7.6, z));
  aq.add(box(5, 0.5, 6.6, WOOD, -0.4, 9.3, 0));
  aq.add(box(4, 3, 5, BRICK, -3.6, 11, 0)); aq.add(box(4.4, 0.3, 5.4, CREAM, -3.6, 12.6, 0));
  aq.add(box(0.2, 3, 2, 0x3a2a1a, 0.02 - 0, 1.5, 0));
  shadowAll(aq); place(aq, -12.4, -6); addObs(-15.4, -6, 6.4, 6.4); addObs(-12.4, -6, 1.2, 6.4);

  // ================= Qeysarieh bazaar gate (south side of the square) =================
  const qg = new THREE.Group(); const qp = pishtaq(4.8, 7, TURQ, CREAM); qg.add(qp); qg.add(box(1.2, 2, 0.1, 0xd4a017, 0, 5.6, 0.55));
  shadowAll(qg); place(qg, 0, 6, Math.PI); addObs(-2, 6, 1, 1.4); addObs(2, 6, 1, 1.4);
  [[-8, 3.4], [-4.6, 3.4], [4.6, 3.4], [8, 3.4], [-8, -14.4], [8, -14.4]].forEach(([x, z], i) => { place(stall([0xa8281c, BLUE, 0xd4a017, 0x2f8a4a, 0x7a2a8a, TURQ][i], [[0xa8281c, 0xd4a017], [0xf5f0e0, 0x2e6fb5], [0x8a5a2a]][i % 3]), x, z, z > 0 ? 0 : Math.PI); addObs(x, z, 2.4, 1.3); });

  // ================= Chahar Bagh avenue and the Zayanderud with Si-o-se-pol =================
  for (const x of [-3, 3]) for (let z = 7.6; z < 11; z += 2.6) { const t = roundTree(1.1, 0x5a8f3a); place(t, x, z); addObs(x, z, 1, 1); }
  addWater(scene, updaters, 0, 14, 80, 4, '#5a98b0', 0.02);
  addRect(-60, -2.2, 12, 16); addRect(2.2, 60, 12, 16);
  const BR = { z0: 11.6, z1: 16.4, h: 0.9 };
  const br = new THREE.Group();
  for (let k = 0; k < 12; k++) { const t = (k + 0.5) / 12, y = Math.sin(t * Math.PI) * BR.h; br.add(box(4.4, 0.3, 0.42, BRICK, 0, y + 0.1, -2.4 + t * 4.8)); }
  for (const s of [-1, 1]) { br.add(box(0.3, 1.2, 4.8, BRICK, s * 2.1, 1.1, 0)); for (let i = 0; i < 4; i++) br.add(box(0.32, 0.6, 0.6, 0x3a3a4a, s * 2.12, 1.1, -1.8 + i * 1.2)); }
  shadowAll(br); place(br, 0, 14);
  for (let i = 0; i < 16; i++) { if (Math.abs(-30 + i * 4) < 3) continue; const a = box(3.6, 1.6, 0.8, BRICK, -30 + i * 4, 0.6, 14); scene.add(a); scene.add(box(1.4, 1, 0.82, 0x3a5a7a, -30 + i * 4, 0.5, 14)); } // the rest of the long bridge
  // ================= New Julfa (south bank): Armenian church and merchants' houses =================
  const ch = new THREE.Group(); ch.add(box(5, 4, 6, BRICK, 0, 2, 0)); const cd = dome(1.6, 0x6a8aa0, 4); ch.add(cd); const dr = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, 1.4, 12), mat(BRICK)); dr.position.y = 4.4; ch.add(dr); cd.position.y = 5.1;
  ch.add(box(0.12, 1, 0.12, 0xd4a017, 0, 7, 0)); ch.add(box(0.6, 0.12, 0.12, 0xd4a017, 0, 7.2, 0));
  const bell = new THREE.Group(); bell.add(box(1.6, 5, 1.6, BRICK, 0, 2.5, 0)); const bc = new THREE.Mesh(new THREE.ConeGeometry(1.1, 1.6, 4), mat(0x6a8aa0)); bc.rotation.y = Math.PI / 4; bc.position.y = 5.8; bell.add(bc); bell.position.set(4, 0, 2); ch.add(bell);
  shadowAll(ch); place(ch, -12, 21); addObs(-12, 21, 5.2, 6.2); addObs(-8, 23, 1.8, 1.8);
  for (const [x, z] of [[10, 20], [16, 22], [-20, 19], [20, 18.6]]) { place(flatHouse(4, 3.4, 3, 0xd8c09a, 0x6b4423), x, z); addObs(x, z, 4.2, 3.6); }
  // ================= Gardens and houses north and around the square =================
  for (const [x, z] of [[-20, -20], [20, -20], [-22, 2], [22, 4], [-22, -12], [22, -14]]) { place(flatHouse(4, 3.4, 3.2, BRICK, 0x6b4423), x, z); addObs(x, z, 4.2, 3.6); }
  for (const [x, z] of [[-18, 8.6], [18, 8.6], [-24, -4], [24, -4], [-6, 9.4], [6, 9.4], [-16, -24], [16, -24]]) { const t = poplar(5 + (Math.abs(x) % 2)); place(t, x, z); addObs(x, z, 0.8, 0.8); }
  addClouds(scene, updaters, 4);
  const portal2 = addPortal(scene, updaters, 0, 25.5);
  const groundY = (x, z) => (x > -2.2 && x < 2.2 && z > BR.z0 && z < BR.z1 ? Math.sin((z - BR.z0) / (BR.z1 - BR.z0) * Math.PI) * BR.h + 0.2 : 0);
  return { obstacles, updaters, portal: portal2, groundY, portalPos: [0, 25.5] };
}
