// Blocky Istanbul, 1556 CE: the Ottoman capital. Sinan's Süleymaniye Mosque nearly finished on its hill,
// Hagia Sophia (now a mosque), the Gate of Salutation of Topkapı Palace, the Grand Bazaar, a Janissary barracks,
// one of the city's first coffeehouses, and the Golden Horn with caiques and Galata Tower beyond.
import * as THREE from 'three';
import { createWorld, addPortal, addClouds, addWater, dome, cypress, flatHouse, stall, box, mat } from './common.js';
import { galley } from './constantinople-world.js';

const STONE = 0xe6dcc8, LEAD = 0x8a96a0, RED = 0xa8281c, WOOD = 0x8a5a32, PLASTER = 0xe8d8b8;

export function ottoMinaret(h = 12, r = 0.45, balconies = 2) {
  const g = new THREE.Group();
  g.add(box(r * 2.6, 1.2, r * 2.6, STONE, 0, 0.6, 0));
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.9, r, h, 12), mat(STONE)); shaft.position.y = 1.2 + h / 2; g.add(shaft);
  for (let i = 0; i < balconies; i++) { const b = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.7, r * 1.1, 0.35, 12), mat(STONE)); b.position.y = 1.2 + h * (0.55 + i * 0.22); g.add(b); }
  const cap = new THREE.Mesh(new THREE.ConeGeometry(r * 1.05, h * 0.28, 12), mat(LEAD)); cap.position.y = 1.2 + h + h * 0.14; g.add(cap);
  g.add(box(0.06, 0.8, 0.06, 0xd4a017, 0, 1.2 + h * 1.28 + 0.4, 0));
  g.traverse(m => { if (m.isMesh) m.castShadow = true; });
  return g;
}
function cascadeMosque(s = 1, minarets = 4, minH = 13) { // Sinan-style: central dome, half domes, cascading small domes
  const g = new THREE.Group();
  g.add(box(14, 5, 14, STONE, 0, 2.5, 0));
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; const t = box(2, 2.4, 2, STONE, Math.cos(a + Math.PI / 4) * 6.4, 6.2, Math.sin(a + Math.PI / 4) * 6.4); g.add(t); const d = dome(0.9, LEAD, 7.4); d.position.x = t.position.x; d.position.z = t.position.z; g.add(d); }
  g.add(box(9, 3, 9, STONE, 0, 6.5, 0));
  const big = dome(5, LEAD, 8); g.add(big); g.add(box(0.12, 1.4, 0.12, 0xd4a017, 0, 13.6, 0));
  for (const z of [-5, 5]) { const hd = new THREE.Mesh(new THREE.SphereGeometry(3.4, 18, 10, 0, Math.PI, 0, Math.PI / 2), mat(LEAD)); hd.position.set(0, 6.6, z * 0.9); hd.rotation.y = z > 0 ? 0 : Math.PI; g.add(hd); }
  for (let i = 0; i < 6; i++) g.add(box(1.1, 2, 0.1, 0x2a3a5a, -5 + i * 2, 2.6, 7.05)); // windows
  // forecourt with domed arcade
  g.add(box(14, 3, 0.8, STONE, 0, 1.5, 14.6)); for (const x of [-6.6, 6.6]) g.add(box(0.8, 3, 7.4, STONE, x, 1.5, 10.9));
  for (let i = 0; i < 5; i++) { const d = dome(0.9, LEAD, 3); d.position.set(-5.2 + i * 2.6, 0, 14.6); g.add(d); }
  const mPos = minarets === 4 ? [[-7.2, 7.4], [7.2, 7.4], [-7.2, 15], [7.2, 15]] : [[-7.2, 7.4], [7.2, 7.4]];
  mPos.forEach(([x, z], i) => { const m = ottoMinaret(i < 2 ? minH : minH * 0.8, 0.45, i < 2 ? 3 : 2); m.position.set(x, 0, z); g.add(m); });
  g.scale.setScalar(s);
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
  return g;
}
function konak(w = 4, d = 3.4, color = PLASTER) { // Ottoman wooden house with an overhanging upper floor
  const g = new THREE.Group();
  g.add(box(w, 2, d, 0xc8b89a, 0, 1, 0));
  g.add(box(w + 0.6, 2, d + 0.6, color, 0, 3, 0));
  for (let i = 0; i < 3; i++) g.add(box(0.7, 1, 0.06, 0x3a2a1a, -w / 3 + i * w / 3, 3.1, (d + 0.6) / 2 + 0.03));
  const rf = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 1, 1, 4, 1), mat(0xa8402a)); rf.rotation.y = Math.PI / 4; rf.scale.set((w + 1.2) * 0.74, 1.2, (d + 1.2) * 0.74); rf.position.y = 4.6; g.add(rf);
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
  return g;
}

export function buildIstanbul(scene, lowGfx = false) {
  const W = createWorld(scene, { lowGfx, sky: 0x9cc8ec, fog: 0xc8dcea, ground: ['#a8a070', '#b2aa7a', '#9c9466'], paving: ['#c8c0b0', '#d2cabc', '#bcb4a4'], sunPos: [16, 34, 12] });
  const { obstacles, updaters, addObs, addRect, place, pave, shadowAll } = W;
  pave(0, 6, 4, 38); pave(2, -6, 34, 3.4); pave(-9, 12, 16, 3);

  // ================= The Golden Horn (north), caiques, galleys and Galata Tower =================
  addWater(scene, updaters, 0, -52, 160, 56, '#3f7fa8', 0.015);
  addRect(-80, 80, -80, -24.5);
  scene.add(box(60, 0.3, 2, 0x8a7a6a, 0, 0.15, -23.8));
  [[-14, -30, 0.2], [10, -34, -0.3], [26, -30, 0.5]].forEach(([x, z, r]) => { const gl = galley(0xf2ede0, RED); gl.scale.setScalar(1.3); place(gl, x, z, r); });
  const caiques = [];
  for (let i = 0; i < 5; i++) { const c = new THREE.Group(); c.add(box(0.8, 0.35, 3.6, WOOD, 0, 0.2, 0)); c.add(box(0.5, 0.5, 0.8, RED, 0, 0.5, 0.6)); c.position.set(-30 + i * 14, 0, -27 - (i % 2) * 3); c.rotation.y = Math.PI / 2; scene.add(c); caiques.push(c); }
  updaters.push(dt => caiques.forEach((c, i) => { c.position.x += dt * (i % 2 ? 0.9 : -0.7); if (c.position.x > 45) c.position.x = -45; if (c.position.x < -45) c.position.x = 45; }));
  const gal = new THREE.Group(); const gt = new THREE.Mesh(new THREE.CylinderGeometry(2, 2.3, 14, 16), mat(0xc8b89a)); gt.position.y = 7; gal.add(gt); const gc = new THREE.Mesh(new THREE.ConeGeometry(2.6, 4, 16), mat(LEAD)); gc.position.y = 16; gal.add(gc);
  shadowAll(gal); place(gal, 18, -62);
  for (let i = 0; i < 10; i++) { const h = box(3, 2.5 + (i % 3), 3, [PLASTER, 0xd8b88a, 0xc8a07a][i % 3], -20 + i * 5, 1.5, -56 - (i % 2) * 4); scene.add(h); }

  // ================= The Süleymaniye Mosque (west hill, nearly finished) =================
  const sul = cascadeMosque(1, 4, 13); place(sul, -12, -9); addObs(-12, -9, 14.4, 14.4); addObs(-12, 5.6, 14.6, 1); addObs(-18.6, 1.9, 1, 7.6); addObs(-5.4, 1.9, 1, 7.6);
  // scaffolding and cranes on one minaret: still being built
  for (let i = 0; i < 4; i++) scene.add(box(0.12, 9, 0.12, WOOD, -20 + (i % 2) * 1.6, 4.5, -2.4 + Math.floor(i / 2) * 1.6));
  for (let k = 0; k < 4; k++) scene.add(box(1.8, 0.1, 1.8, WOOD, -19.2, 2 + k * 2.2, -1.6));
  scene.add(box(1.2, 0.6, 1.2, 0xe6dcc8, -16.8, 0.3, 4.4)); scene.add(box(1, 0.5, 1, 0xe6dcc8, -15.4, 0.25, 4.6)); addObs(-16.1, 4.5, 2.6, 1.4);

  // ================= Hagia Sophia (east), now a mosque, with Topkapı's gate beyond =================
  const hs = new THREE.Group();
  hs.add(box(12, 6, 12, 0xd8a87a, 0, 3, 0)); hs.add(box(8, 2.6, 8, 0xd8a87a, 0, 7.3, 0));
  const hd = dome(4.4, LEAD, 8.6); hd.scale.y = 0.6; hs.add(hd);
  for (const z of [-4.8, 4.8]) { const h2 = new THREE.Mesh(new THREE.SphereGeometry(3.2, 16, 8, 0, Math.PI, 0, Math.PI / 2), mat(LEAD)); h2.position.set(0, 6, z); h2.rotation.y = z > 0 ? 0 : Math.PI; h2.scale.y = 0.6; hs.add(h2); }
  for (const [x, z] of [[-6.6, -6.6], [6.6, -6.6], [-6.6, 6.6], [6.6, 6.6]]) for (const s of [0, 1]) { const b = box(1, 6 - s * 2, 2.4, 0xc89870, x + (x > 0 ? 0.5 : -0.5), 3 - s, z * (s ? 0.6 : 1)); hs.add(b); } // buttresses
  for (const [x, z] of [[-7.2, -7.2], [7.2, -7.2], [-7.2, 7.2], [7.2, 7.2]]) { const m = ottoMinaret(11, 0.4, 2); m.position.set(x, 0, z); hs.add(m); }
  shadowAll(hs); place(hs, 16, -2); addObs(16, -2, 15.4, 15.4);
  const gate = new THREE.Group(); gate.add(box(8, 4, 2, 0xe8e0d0, 0, 2, 0)); gate.add(box(2.4, 3, 2.2, 0x3a2a1a, 0, 1.5, 0.05));
  for (const s of [-1, 1]) { const t = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.3, 7, 8), mat(0xe8e0d0)); t.position.set(s * 4.4, 3.5, 0); gate.add(t); const c = new THREE.Mesh(new THREE.ConeGeometry(1.5, 3.4, 8), mat(LEAD)); c.position.set(s * 4.4, 8.7, 0); gate.add(c); }
  const gr = box(9, 0.4, 3, LEAD, 0, 4.2, 0); gate.add(gr);
  for (let x = -20; x <= 20; x += 40) { gate.add(box(16, 3.6, 1, 0xd8d0c0, x * 0.6, 1.8, 0)); }
  shadowAll(gate); place(gate, 15, -14); addObs(15, -14, 34, 2.4); // the palace beyond is closed to visitors
  for (const x of [6, 9, 21, 24]) { const c = cypress(5 + (x % 3)); place(c, x, -18.5); }

  // ================= Grand Bazaar (center) =================
  const bz = new THREE.Group(); bz.add(box(10, 3, 6, STONE, 0, 1.5, 0));
  for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { const d = dome(1.1, LEAD, 3); d.position.set(-3.6 + i * 2.4, 0, -1.4 + j * 2.8); bz.add(d); }
  bz.add(box(2.4, 2.4, 0.2, 0x3a2a1a, 0, 1.2, 3.05));
  shadowAll(bz); place(bz, 8, 14, Math.PI); addObs(8, 14, 10.2, 6.2);
  [[4, 2.4], [-4, 2.4], [-4, 7], [4, 7], [-4, 18], [4, 22]].forEach(([x, z], i) => { place(stall([RED, 0x2e6fb5, 0xd4a017, 0x2f8a4a, 0x7a2a8a, 0x1f8a8a][i], [[0xd4a017, 0xf5f0e0], [RED, 0x2e6fb5], [0x8a5a2a]][i % 3]), x, z, x > 0 ? -Math.PI / 2 : Math.PI / 2); addObs(x, z, 1.4, 2.4); });

  // ================= Janissary barracks and drill ground (south-west) =================
  const bar = new THREE.Group(); bar.add(box(12, 3.4, 4, 0xd8c8a8, 0, 1.7, 0)); for (let i = 0; i < 6; i++) { const d = dome(0.9, LEAD, 3.4); d.position.x = -5 + i * 2; bar.add(d); }
  shadowAll(bar); place(bar, -14, 22); addObs(-14, 22, 12.2, 4.2);
  for (let i = 0; i < 3; i++) { const cn = new THREE.Group(); const brl = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.4, 3, 10), mat(0x7a6a3a, { metalness: 0.4 })); brl.rotation.x = Math.PI / 2 - 0.15; brl.position.y = 0.9; cn.add(brl); for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.15, 12), mat(WOOD)); w.rotation.z = Math.PI / 2; w.position.set(s * 0.55, 0.6, 0.3); cn.add(w); } shadowAll(cn); place(cn, -19 + i * 3, 15.6, Math.PI); addObs(-19 + i * 3, 15.6, 1.6, 3.2); }
  // drum and mehter band stand
  scene.add(box(2.6, 0.4, 2.6, 0x8a7a6a, -8, 0.2, 16)); const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.7, 14), mat(RED)); drum.position.set(-8, 0.8, 16); scene.add(drum); addObs(-8, 16, 2.6, 2.6);

  // ================= The coffeehouse (new in 1555!) and a public fountain =================
  const cf = konak(5, 4, 0xd8b88a); place(cf, 11, 22.4, Math.PI); addObs(11, 22.4, 5.8, 4.8);
  for (const x of [8.6, 10.4, 12.2, 14]) scene.add(box(1.2, 0.4, 0.8, 0xa8281c, x, 0.3, 19.2)); addObs(11.3, 19.2, 6.4, 1);
  const ft = new THREE.Group(); ft.add(box(2.4, 2.4, 2.4, 0xf0ece0, 0, 1.2, 0)); const fd = dome(1.4, LEAD, 2.4); ft.add(fd); ft.add(box(0.8, 0.4, 0.1, 0x2e6fb5, 0, 1, 1.25));
  shadowAll(ft); place(ft, -4, 12); addObs(-4, 12, 2.6, 2.6);

  // ================= Wooden houses and cypresses =================
  for (const [x, z, r, c] of [[-22, -2, Math.PI / 2, PLASTER], [-22, 8, Math.PI / 2, 0xd8b88a], [23, 20, -Math.PI / 2, 0xc8a07a], [18.6, 22.5, Math.PI, 0xe0c8a0], [-4, -19, 0, 0xd8b88a], [2, -19, 0, PLASTER], [-24, 18, Math.PI / 2, 0xc8a07a]]) { place(konak(4, 3.4, c), x, z, r); addObs(x, z, 4.8, 4.8); }
  for (const [x, z] of [[-6, 22], [-2, 24], [2.5, 24], [-24, -12], [-24, 12], [24, 8], [24, 14], [-2, 12], [2.6, 12]]) { place(cypress(4 + (Math.abs(x + z) % 3)), x, z); addObs(x, z, 0.8, 0.8); }
  addClouds(scene, updaters, 6);
  const portal = addPortal(scene, updaters, 0, 25.5);
  return { obstacles, updaters, portal, groundY: () => 0, portalPos: [0, 25.5] };
}
