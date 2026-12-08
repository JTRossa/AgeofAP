// Blocky Beijing, 1690 CE: the Qing capital. The Meridian Gate and the Hall of Supreme Harmony of the Forbidden City,
// the round Temple of Heaven, the Ancient Observatory with Verbiest's bronze instruments on the city wall,
// the Jesuit church, hutong courtyard houses, and camel caravans from Mongolia.
import * as THREE from 'three';
import { createWorld, addPortal, addClouds, roundTree, stall, box, mat } from './common.js';
import { camel } from './timbuktu-world.js';

const RED = 0xa8281c, YELLOW = 0xe0a820, MARBLE = 0xece8e0, GREY = 0x6a6a70, BLUE = 0x2a4a9a, BRONZE = 0x5a7a5a;

function roof(w, d, color = YELLOW, h = 1.4) { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 1, 1, 4, 1), mat(color)); r.rotation.y = Math.PI / 4; r.scale.set(w * 0.74, h, d * 0.74); r.castShadow = true; return r; }
function hall(w, d, h, roofCol = YELLOW, wall = RED, tiers = 1) {
  const g = new THREE.Group(); g.add(box(w, h, d, wall, 0, h / 2, 0));
  for (let i = 0; i < Math.round(w / 1.4); i++) g.add(box(0.3, h, 0.3, wall, -w / 2 + 0.7 + i * 1.4, h / 2, d / 2 + 0.25));
  g.add(box(w + 0.6, 0.3, d + 0.6, 0x2a6a5a, 0, h + 0.15, 0)); // painted beams
  let y = h + 0.3;
  for (let t = 0; t < tiers; t++) { const s = 1 - t * 0.28; const rf = roof((w + 2) * s, (d + 2) * s, roofCol, 1.4 * s); rf.position.y = y + 0.7 * s; g.add(rf); y += 1.2 * s; if (t < tiers - 1) { g.add(box(w * s * 0.75, 0.9, d * s * 0.75, wall, 0, y + 0.2, 0)); y += 0.7; } }
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
  return g;
}
function siheyuan(color = GREY) { // courtyard house: four grey-roofed buildings around a yard
  const g = new THREE.Group();
  for (const [x, z, w, d] of [[0, -2, 5, 1.6], [0, 2, 5, 1.6], [-2.2, 0, 1.2, 2.4], [2.2, 0, 1.2, 2.4]]) { const b = hall(w, d, 1.8, color, 0x9a8a7a); b.position.set(x, 0, z); b.scale.setScalar(0.85); g.add(b); }
  g.add(box(1, 1.6, 0.3, RED, 1.6, 0.8, 2.9)); // red gate
  return g;
}

export function buildBeijing(scene, lowGfx = false) {
  const W = createWorld(scene, { lowGfx, sky: 0x9cc0e0, fog: 0xd8dce0, ground: ['#a8a088', '#b2aa92', '#9c947c'], paving: ['#b8b4ac', '#c4c0b8', '#aca8a0'], sunPos: [-14, 34, 16] });
  const { obstacles, updaters, addObs, addRect, place, pave, shadowAll } = W;
  pave(0, 4, 5, 44); pave(0, -14, 16, 14); pave(2, 4, 40, 3.4);

  // ================= Forbidden City: wall and Meridian Gate (z -6), courtyard, Hall of Supreme Harmony =================
  for (const [x0, x1] of [[-27, -4.4], [4.4, 27]]) { scene.add(box(x1 - x0, 5, 1.6, RED, (x0 + x1) / 2, 2.5, -6)); scene.add(box(x1 - x0 + 0.2, 0.4, 2, YELLOW, (x0 + x1) / 2, 5.2, -6)); addRect(x0, x1, -6.9, -5.1); }
  const mg = new THREE.Group(); mg.add(box(8.8, 5, 3, RED, 0, 2.5, 0)); mg.add(box(2.6, 3.4, 3.2, 0x3a1a10, 0, 1.7, 0));
  const top = hall(10, 4, 2.2, YELLOW, RED, 2); top.position.y = 5; mg.add(top);
  for (const x of [-4, 4]) { const p = hall(3, 3, 1.8, YELLOW, RED); p.position.set(x * 1.6, 5, 1.6); mg.add(p); }
  shadowAll(mg); place(mg, 0, -6); addObs(-3, -6, 3.2, 3.2); addObs(3, -6, 3.2, 3.2);
  // courtyard: the Golden Water stream with little bridges
  scene.add(box(18, 0.1, 1.4, 0x4a8ab0, 0, 0.06, -10)); addRect(-9, -2, -10.7, -9.3); addRect(2, 9, -10.7, -9.3);
  for (const x of [-1.2, 1.2]) scene.add(box(0.2, 0.5, 1.8, MARBLE, x, 0.3, -10));
  // the three-tier marble terrace and the Hall
  const ht = new THREE.Group();
  for (let i = 0; i < 3; i++) ht.add(box(18 - i * 2, 0.8, 11 - i * 1.4, MARBLE, 0, 0.4 + i * 0.8, 0));
  for (let i = 0; i < 3; i++) for (let k = 0; k < 18 - i * 2; k += 0.8) ht.add(box(0.12, 0.4, 0.12, MARBLE, -9 + i + k, 1 + i * 0.8, (11 - i * 1.4) / 2));
  const hs = hall(12, 6, 3.6, YELLOW, RED, 2); hs.position.y = 2.4; ht.add(hs);
  ht.add(box(4, 0.9, 6, MARBLE, 0, 1.2, 6.4)); // dragon ramp
  shadowAll(ht); place(ht, 0, -20); addObs(0, -20, 18.2, 11.2); addObs(0, -13.6, 4.2, 1.6);
  for (const [x, z] of [[-6, -13], [6, -13]]) { const l = new THREE.Group(); l.add(box(1.2, 1, 1.2, MARBLE, 0, 0.5, 0)); l.add(box(0.8, 1, 0.9, BRONZE, 0, 1.5, 0)); l.add(box(0.5, 0.5, 0.5, BRONZE, 0, 2.2, 0.3)); shadowAll(l); place(l, x, z); addObs(x, z, 1.3, 1.3); } // bronze lions

  // ================= The Temple of Heaven (south-east) =================
  const th = new THREE.Group();
  for (let i = 0; i < 3; i++) { const t = new THREE.Mesh(new THREE.CylinderGeometry(5.6 - i * 0.9, 5.8 - i * 0.9, 0.6, 28), mat(MARBLE)); t.position.y = 0.3 + i * 0.6; th.add(t); }
  let y = 1.8;
  for (let i = 0; i < 3; i++) { const r = 2.8 - i * 0.6; const w = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.75, r * 0.75, 1.4, 20), mat(RED)); w.position.y = y + 0.7; th.add(w); const c = new THREE.Mesh(new THREE.ConeGeometry(r * 1.15, 1.2, 24), mat(BLUE)); c.position.y = y + 2; th.add(c); y += 1.6; }
  const kn = new THREE.Mesh(new THREE.SphereGeometry(0.35, 12, 10), mat(0xd4a017, { metalness: 0.6 })); kn.position.y = y + 1.1; th.add(kn);
  shadowAll(th); place(th, 15, 17); addObs(15, 17, 11.4, 11.4);

  // ================= The Ancient Observatory on the city wall (east) =================
  const ob = new THREE.Group(); ob.add(box(8, 4, 7, GREY, 0, 2, 0)); ob.add(box(1.6, 4, 2, GREY, -4.6, 2, 2)); // platform with stairs block
  for (let i = 0; i < 4; i++) ob.add(box(1.2, 0.5, 2, 0x8a8a90, -4.6 + i * 0.01, 0.25 + i * 1, 3.2 - i * 0.4));
  const ring = (r, x, z, rot) => { const t = new THREE.Mesh(new THREE.TorusGeometry(r, 0.08, 8, 28), mat(BRONZE, { metalness: 0.5, roughness: 0.4 })); t.position.set(x, 4 + r + 0.3, z); t.rotation.set(rot[0], rot[1], rot[2]); ob.add(t); };
  ring(1.1, -2, -1.6, [0, 0, 0]); ring(1.1, -2, -1.6, [Math.PI / 2, 0, 0]); ring(0.8, -2, -1.6, [0.4, 0.6, 0]);
  ring(1, 2, 1.4, [0, 0.5, 0]); ring(0.7, 2, 1.4, [1.2, 0, 0.3]);
  const gl = new THREE.Mesh(new THREE.SphereGeometry(0.9, 18, 12), mat(BRONZE, { metalness: 0.5 })); gl.position.set(2, 5, -1.8); ob.add(gl);
  for (const [x, z] of [[-2, -1.6], [2, 1.4], [2, -1.8]]) ob.add(box(0.3, 0.6, 0.3, BRONZE, x, 4.3, z));
  shadowAll(ob); place(ob, 21, -1); addObs(21, -1, 8.2, 7.2); addObs(16.4, 1, 1.8, 2.2);

  // ================= The Jesuit church (Nantang), west =================
  const ch = new THREE.Group(); ch.add(box(5, 5, 8, 0xe8e0d0, 0, 2.5, 0)); ch.add(box(5.4, 1.6, 0.4, 0xe8e0d0, 0, 5.4, 4.1));
  const cr = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 1, 1, 4, 1), mat(GREY)); cr.rotation.y = Math.PI / 4; cr.scale.set(4.2, 1.6, 6.2); cr.position.y = 5.8; ch.add(cr);
  ch.add(box(0.15, 1.4, 0.15, 0xd4a017, 0, 7.2, 3.6)); ch.add(box(0.8, 0.15, 0.15, 0xd4a017, 0, 7.5, 3.6));
  ch.add(box(1.6, 2.6, 0.1, 0x3a2a1a, 0, 1.3, 4.05));
  shadowAll(ch); place(ch, -16, 13); addObs(-16, 13, 5.2, 8.2);

  // ================= Hutongs: courtyard houses, a market, camels =================
  for (const [x, z] of [[-16, 0.4], [-9, 12], [-8, 20], [-17, 22], [6.6, 12], [-23, 9], [24.4, 8.6]]) { const h = siheyuan(); shadowAll(h); place(h, x, z); addObs(x, z, 5.6, 5.4); }
  [[-4, 0], [4, 0], [-4, 8], [4, 8], [-4, 14]].forEach(([x, z], i) => { place(stall([RED, 0x2e6fb5, YELLOW, 0x2f8a4a, 0x7a2a8a][i], [[0xf5f0e0, 0x2e6fb5], [RED, YELLOW], [0x8a5a2a]][i % 3]), x, z, x > 0 ? -Math.PI / 2 : Math.PI / 2); addObs(x, z, 1.4, 2.4); });
  for (let i = 0; i < 4; i++) { const c = camel(); place(c, -24 + i * 2, 17.6 - (i % 2) * 0.5, Math.PI / 2); addObs(-24 + i * 2, 17.6, 1.4, 2.6); }
  for (const [x, z] of [[-10, 4.2], [10, 4.2], [-22, -2], [22, 22], [6, 22.4], [-4, 23.6], [24, -12], [-24, -12]]) { const t = roundTree(1, 0x5a7a3a); place(t, x, z); addObs(x, z, 1, 1); }
  addClouds(scene, updaters, 5);
  const portal = addPortal(scene, updaters, 0, 25.5);
  return { obstacles, updaters, portal, groundY: () => 0, portalPos: [0, 25.5] };
}
