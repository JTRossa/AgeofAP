// Blocky Singapore, 1890: the Singapore River along the north, crowded with bumboats (tongkangs) and a coaling
// steamer at the river mouth; a row of shophouses along Boat Quay with their covered "five-foot way"; godowns
// (warehouses); a Chinese temple, a Hindu temple gate and a mosque dome close together; rickshaws; and the rubber
// seedlings of the Botanic Gardens in a corner.
import * as THREE from 'three';
import { createWorld, addPortal, addClouds, addWater, palm, roundTree, stall, box, mat, dome } from './common.js';
import { rickshaw } from './tokyo-world.js';

const RED = 0xa8281c, TILE = 0xb8582a;

function shophouse(col, w = 4) {
  const g = new THREE.Group(); g.add(box(w, 6, 6, col, 0, 3, 0));
  g.add(box(w, 0.3, 1.6, 0xd8d0c0, 0, 3, 3.6)); for (const x of [-w / 2 + 0.2, w / 2 - 0.2]) g.add(box(0.3, 3, 0.3, 0xf0ebe0, x, 1.5, 4.2)); // five-foot way
  for (let i = 0; i < 2; i++) g.add(box(0.9, 1.6, 0.1, 0x2a4a3a, -w / 4 + i * w / 2, 4.6, 3.05));
  g.add(box(1.4, 2.2, 0.1, 0x5a3a22, 0, 1.1, 3.05)); g.add(box(w - 0.6, 0.6, 0.1, 0x1b1b1b, 0, 2.6, 3.1));
  const r = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 1, 1, 4, 1), mat(TILE)); r.rotation.y = Math.PI / 4; r.scale.set(w * 0.78, 1.2, 4.6); r.position.y = 6.6; g.add(r);
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return g;
}
function tongkang(col = 0x7a5a3a) { const g = new THREE.Group(); g.add(box(2, 0.7, 6, col, 0, 0.35, 0)); g.add(box(2.1, 0.12, 0.6, RED, 0, 0.72, 2.8)); const h = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 2.2, 10, 1, false, 0, Math.PI), mat(0x8a7a4a)); h.rotation.z = Math.PI / 2; h.rotation.y = Math.PI / 2; h.position.set(0, 0.7, -0.8); g.add(h); for (let i = 0; i < 3; i++) g.add(box(0.7, 0.5, 0.7, 0x8a5a2a, -0.4 + (i % 2) * 0.8, 0.95, 1 + i * 0.5)); return g; }
function steamer() { const g = new THREE.Group(); g.add(box(4, 2, 16, 0x1b1b1b, 0, 1, 0)); g.add(box(3.4, 1.6, 7, 0xf0ebe0, 0, 2.8, -1)); const f = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.7, 4, 12), mat(0xd4a017)); f.position.set(0, 5.4, -1); g.add(f); for (const z of [-6, 5]) g.add(box(0.2, 8, 0.2, 0x3a2a1a, 0, 5, z)); g.traverse(m => { if (m.isMesh) m.castShadow = true; }); return g; }

export function buildSingapore(scene, lowGfx = false) {
  const W = createWorld(scene, { lowGfx, sky: 0x9cc8e0, fog: 0xd0e0dc, hemi: 0xfff4e0, ground: ['#6f9a4a', '#79a454', '#658f40'], paving: ['#c8b8a0', '#d2c2aa', '#bcac94'], sunPos: [-10, 36, 14] });
  const { obstacles, updaters, addObs, addRect, place, pave, shadowAll } = W;
  pave(0, -8, 44, 5); pave(0, 6, 4, 28); pave(0, 2, 30, 4);

  // ================= The Singapore River (north) and the coaling steamer =================
  addWater(scene, updaters, 0, -26, 140, 22, '#5a7a6a', 0.01); addRect(-70, 70, -40, -15.4);
  scene.add(box(50, 0.5, 0.8, 0x8a8478, 0, 0.25, -15)); // quay
  const st = steamer(); place(st, 30, -24, Math.PI / 2); updaters.push((dt, t) => { st.position.y = Math.sin(t * 0.7) * 0.06; });
  [[-16, -19, 0.1], [-9, -21, -0.2], [-2, -18.6, 1.5], [6, -20, 1.6], [13, -18.8, 0.2]].forEach(([x, z, r], i) => { const b = tongkang(i % 2 ? 0x7a5a3a : 0x6a4a2a); place(b, x, z, r); updaters.push((dt, t) => { b.position.y = Math.sin(t * 1.3 + i) * 0.06; }); });

  // ================= Boat Quay shophouses (facing the river and the street) =================
  const cols = [0xe8c890, 0x9ac8b0, 0xf0d8d0, 0xe8e0a8, 0xb8d0e8, 0xf0c8a0];
  for (let i = 0; i < 6; i++) { const x = -21 + i * 4.2; if (Math.abs(x) < 3) continue; place(shophouse(cols[i]), x, -2.6 + 0, Math.PI); addObs(x, -2.6, 4.2, 7.4); }
  for (let i = 0; i < 6; i++) { const x = 4.2 + i * 4.2; place(shophouse(cols[(i + 3) % 6]), x, -2.6, Math.PI); addObs(x, -2.6, 4.2, 7.4); }
  // ================= Temples and mosque, side by side (south) =================
  const tmp = new THREE.Group(); tmp.add(box(7, 4, 5, RED, 0, 2, 0)); const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 1, 1, 4, 1), mat(0x2f6a4a)); tr.rotation.y = Math.PI / 4; tr.scale.set(6.2, 2, 4.6); tr.position.y = 5; tmp.add(tr); tmp.add(box(2, 2.6, 0.1, 0xd4a017, 0, 1.3, 2.55));
  shadowAll(tmp); place(tmp, -14, 13); addObs(-14, 13, 7.4, 5.4);
  const gop = new THREE.Group(); for (let i = 0; i < 5; i++) gop.add(box(4 - i * 0.6, 1.2, 2.6 - i * 0.3, [0xe8c040, 0x6ab0d0, 0xe86a4a, 0x8ad070, 0xf0e0a0][i], 0, 0.6 + i * 1.2, 0)); gop.add(box(1.2, 2, 0.1, 0x5a3a22, 0, 1, 1.35));
  shadowAll(gop); place(gop, 13, 13); addObs(13, 13, 4.4, 3);
  const mq = new THREE.Group(); mq.add(box(5, 3.5, 5, 0xf0ebe0, 0, 1.75, 0)); mq.add(dome(2, 0xd4a017, 3.5)); shadowAll(mq); place(mq, 21, 18); addObs(21, 18, 5.4, 5.4);
  // ================= Botanic Gardens corner: rubber seedlings (south-west) =================
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { const x = -23 + i * 2.4, z = 19 + j * 2.4; const t = new THREE.Group(); t.add(box(0.15, 1.4, 0.15, 0x6b5a3a, 0, 0.7, 0)); const c = new THREE.Mesh(new THREE.SphereGeometry(0.7, 7, 5), mat(0x2f7a3a)); c.position.y = 1.6; t.add(c); place(t, x, z); addObs(x, z, 0.6, 0.6); }
  // ================= Godown, rickshaws, stalls =================
  const gd = new THREE.Group(); gd.add(box(8, 4, 6, 0xd8d0c0, 0, 2, 0)); const gr = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 1, 1, 4, 1), mat(TILE)); gr.rotation.y = Math.PI / 4; gr.scale.set(6.4, 1.6, 4.8); gr.position.y = 4.8; gd.add(gr); gd.add(box(2.4, 3, 0.1, 0x5a3a22, 0, 1.5, 3.05));
  shadowAll(gd); place(gd, 21, 6, -Math.PI / 2); addObs(21, 6, 6.4, 8.4);
  const rk = rickshaw(0x1f3a2a); place(rk, -6, 6, 0.4); addObs(-6, 6, 1.6, 2.4);
  const rk2 = rickshaw(); place(rk2, 7.6, 7.4, -2.6); addObs(7.6, 7.4, 1.6, 2.4);
  [[-9, 1.6], [9, 1.6]].forEach(([x, z], i) => { place(stall([0x2f8a4a, 0xd4a017][i], [[0xe8c040, 0x6b8a3a], [0xa8582a, 0xe8dcc0]][i]), x, z); addObs(x, z, 2.4, 1.3); });
  for (const [x, z] of [[-4, 21], [4, 21], [-26, 4], [26, -6], [-26, -8]]) { place(palm(6), x, z); addObs(x, z, 0.6, 0.6); }
  place(roundTree(2.2, 0x3f7a3a), -6, 14); addObs(-6, 14, 1.4, 1.4);
  addClouds(scene, updaters, 5);
  const portal = addPortal(scene, updaters, 0, 25.5);
  return { obstacles, updaters, portal, groundY: () => 0, portalPos: [0, 25.5] };
}
