// Blocky Manila, 1620 CE: the walled city of Intramuros with Fort Santiago at the river mouth, the stone cathedral
// and San Agustín church, a galleon at anchor in the bay with Chinese junks, the Parián silk market of the Chinese
// outside the east wall, and Filipino nipa houses on stilts among the palms.
import * as THREE from 'three';
import { createWorld, addPortal, addClouds, addWater, stall, palm, box, mat } from './common.js';
import { carrack } from './lisbon-world.js';

const STONE = 0xb8a88a, ADOBE = 0xe0d0b0, TILE = 0xb0582a, NIPA = 0xb89a5a, BAMBOO = 0x9a8a4a;

function junk(sail = 0xa8582a) {
  const g = new THREE.Group();
  g.add(box(2.4, 1.2, 7, 0x6b4423, 0, 0.6, 0)); g.add(box(2.2, 1.4, 1.6, 0x5a3a22, 0, 1.6, -2.8)); g.add(box(2, 0.8, 1.2, 0x5a3a22, 0, 1.4, 3));
  for (const [z, h] of [[-0.6, 6], [2, 4.4]]) {
    g.add(box(0.2, h, 0.2, 0x3a2a1a, 0, 1.2 + h / 2, z));
    for (let i = 0; i < 5; i++) g.add(box(0.06, h * 0.16, 2.6, i % 2 ? sail : 0x8a4220, 0.14, 1.8 + h * 0.18 * i + h * 0.08, z));
  }
  g.add(box(0.1, 0.5, 0.5, 0xd4a017, 0, 2.4, -3.62));
  g.traverse(m => { if (m.isMesh) m.castShadow = true; }); return g;
}
function nipaHouse() {
  const g = new THREE.Group();
  for (const [x, z] of [[-1.4, -1.2], [1.4, -1.2], [-1.4, 1.2], [1.4, 1.2]]) g.add(box(0.25, 1.6, 0.25, BAMBOO, x, 0.8, z));
  g.add(box(3.2, 0.2, 2.8, BAMBOO, 0, 1.7, 0)); g.add(box(3, 1.8, 2.6, 0xc8b070, 0, 2.7, 0));
  const r = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 1, 1, 4, 1), mat(NIPA)); r.rotation.y = Math.PI / 4; r.scale.set(3, 2.4, 2.7); r.position.y = 4.8; g.add(r);
  g.add(box(0.8, 1.2, 0.1, 0x5a3a22, 0, 2.5, 1.32));
  for (let i = 0; i < 4; i++) g.add(box(0.9, 0.08, 0.3, BAMBOO, 0, 0.3 + i * 0.4, 1.6 + i * 0.25)); // ladder
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return g;
}
function stoneHouse(w, d, col = ADOBE) {
  const g = new THREE.Group(); g.add(box(w, 2.6, d, STONE, 0, 1.3, 0)); g.add(box(w + 0.4, 2.2, d + 0.4, col, 0, 3.7, 0)); // stone below, wooden upper floor
  for (let i = 0; i < Math.floor(w / 1.4); i++) g.add(box(1, 1.2, 0.1, 0xf2ede0, -w / 2 + 0.9 + i * 1.4, 3.8, d / 2 + 0.25)); // capiz shell windows
  const r = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 1, 1, 4, 1), mat(TILE)); r.rotation.y = Math.PI / 4; r.scale.set(w * 0.8, 1.6, d * 0.8); r.position.y = 5.6; g.add(r);
  g.add(box(1, 2, 0.1, 0x5a3a22, w / 2 - 0.9, 1, d / 2 + 0.03));
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return g;
}

export function buildManila(scene, lowGfx = false) {
  const W = createWorld(scene, { lowGfx, sky: 0x8cc8f0, fog: 0xc8e0ea, ground: ['#a8a070', '#b2aa7a', '#9e9666'], paving: ['#c8bca0', '#d2c6aa', '#bcb094'], sunPos: [10, 38, 12] });
  const { obstacles, updaters, addObs, addRect, place, pave, shadowAll } = W;
  pave(-2, -4, 22, 18); pave(0, 14, 4, 22); pave(15, -2, 10, 4);

  // ================= Manila Bay (west) and the Pasig river (north) =================
  addWater(scene, updaters, -60, 0, 76, 160, '#3f8aa8', 0.012); addRect(-90, -22.6, -80, 80);
  addWater(scene, updaters, 20, -48, 120, 50, '#4a8a98', 0.015); addRect(-22.6, 80, -80, -22.6);
  const gal = carrack(1.5, 0xf2ede0, 0xa8281c); place(gal, -34, -2, Math.PI / 2 + 0.1);
  const junks = [];
  [[-28, 12, 1.3], [-30, 21, 1.6], [-27, -16, 1.4]].forEach(([x, z, r]) => { const j = junk(); place(j, x, z, r); junks.push(j); });
  updaters.push(() => { const t = performance.now() / 1000; gal.position.y = Math.sin(t * 0.7) * 0.1; junks.forEach((j, i) => { j.position.y = Math.sin(t + i) * 0.08; }); });
  scene.add(box(1.5, 0.6, 14, STONE, -22, 0.3, 4)); // the quay

  // ================= Intramuros: the walls and Fort Santiago =================
  const WALL = (x, z, w, d) => { scene.add(box(w, 4, d, STONE, x, 2, z)); for (let i = 0; i < Math.max(w, d) / 1.6; i++) { const along = w > d; scene.add(box(along ? 0.8 : d + 0.1, 0.7, along ? w + 0.1 : 0.8, STONE, along ? x - w / 2 + 0.8 + i * 1.6 : x, 4.3, along ? z : z - d / 2 + 0.8 + i * 1.6)); } addObs(x, z, w, d); };
  WALL(10, -16, 1.6, 12); WALL(10, 6, 1.6, 12); // east wall, with the Parián gate between
  WALL(-6, -21.6, 26, 1.6); // river wall
  const fort = new THREE.Group(); fort.add(box(8, 6, 8, STONE, 0, 3, 0)); fort.add(box(9, 1, 9, 0x9a8a6a, 0, 6.4, 0));
  for (const [x, z] of [[-4, -4], [4, -4], [-4, 4], [4, 4]]) fort.add(box(1.4, 1.4, 1.4, STONE, x, 7.4, z));
  fort.add(box(2.4, 3.2, 0.2, 0x3a2a1a, 0, 1.6, 4.05)); fort.add(box(1.4, 0.9, 0.05, 0xd4a017, 0, 9, 0)); fort.add(box(0.08, 3, 0.08, 0x3a2a1a, -0.72, 8, 0)); fort.add(box(1.4, 0.3, 0.06, 0xa8281c, 0, 9, 0.02));
  shadowAll(fort); place(fort, -16, -16); addObs(-16, -16, 9.2, 9.2);
  for (let i = 0; i < 3; i++) { const cn = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.3, 2, 8), mat(0x2a2a2a)); cn.rotation.z = Math.PI / 2; cn.position.set(-21, 0.6, -18 + i * 2); scene.add(cn); }

  // ================= The cathedral and San Agustín =================
  const cat = new THREE.Group(); cat.add(box(9, 8, 12, STONE, 0, 4, 0)); cat.add(box(9.4, 0.4, 12.4, 0x9a8a6a, 0, 8.2, 0));
  cat.add(box(3, 13, 3, STONE, 3.4, 6.5, 5)); const bd = new THREE.Mesh(new THREE.SphereGeometry(1.4, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat(TILE)); bd.position.set(3.4, 13, 5); cat.add(bd);
  cat.add(box(2.6, 4.4, 0.2, 0x5a3a22, -1, 2.2, 6.05)); const rose = new THREE.Mesh(new THREE.CircleGeometry(1, 18), mat(0x3a5a8a)); rose.position.set(-1, 6.2, 6.06); cat.add(rose);
  shadowAll(cat); place(cat, -2, -15); addObs(-2, -15, 9.4, 12.4); addObs(1.4, -10, 3.2, 3.2);
  const sa = new THREE.Group(); sa.add(box(7, 7, 10, 0xd8c8a8, 0, 3.5, 0)); sa.add(box(2.6, 10, 2.6, 0xd8c8a8, -2.4, 5, 4)); sa.add(box(2.6, 10, 2.6, 0xd8c8a8, 2.4, 5, 4));
  sa.add(box(2, 3.4, 0.2, 0x5a3a22, 0, 1.7, 5.05));
  shadowAll(sa); place(sa, -15, 4, Math.PI / 2); addObs(-15, 4, 10.4, 7.4); addObs(-11, 4, 3, 8);

  // ================= Stone houses of the Spanish residents =================
  for (const [x, z, w, d, r] of [[3, 2, 4, 4, -Math.PI / 2], [3, 9, 4, 4, -Math.PI / 2], [-7, 10, 4, 4, Math.PI / 2], [-7, 2.4, 4, 3.6, Math.PI / 2]]) {
    place(stoneHouse(w, d), x, z, r); addObs(x, z, d + 0.6, w + 0.6);
  }

  // ================= The Parián: the Chinese silk market (east, outside the walls) =================
  const pr = [[0xa8281c, [0xd4a017, 0xf2ede0]], [0x2f6a4a, [0x2e6fb5, 0xf2ede0]], [0xa8281c, [0xe8dcc0, 0x7a2a8a]], [0xd4a017, [0xa8281c, 0xf2ede0]], [0x2f6a4a, [0x8a5a2a, 0xd4a017]], [0xa8281c, [0x2e6fb5, 0xa8281c]]];
  [[15, -9], [19, -9], [23, -9], [15, 5], [19, 5], [23, 5]].forEach(([x, z], i) => { place(stall(pr[i][0], pr[i][1]), x, z, i < 3 ? 0 : Math.PI); addObs(x, z, 2.4, 1.3); });
  for (const z of [-7.4, 3.4]) { scene.add(box(12, 0.06, 0.06, 0x3a2a1a, 19, 3.9, z)); for (const x of [13, 25]) scene.add(box(0.15, 3.9, 0.15, 0x5a3a22, x, 1.95, z)); }
  for (let i = 0; i < 12; i++) { const l = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), mat(0xd8281c)); l.scale.y = 1.3; l.position.set(14 + (i % 6) * 2, 3.5, i < 6 ? -7.4 : 3.4); scene.add(l); }
  for (let i = 0; i < 6; i++) { const v = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.5, 1, 10), mat(i % 2 ? 0xf2f2f8 : 0x2e5fa8)); v.position.set(25.6, 0.5, -4 + i * 0.9); scene.add(v); }
  addObs(25.6, -1.8, 1.2, 5.6);
  const ph = stoneHouse(5, 4, 0xa8281c); place(ph, 19, -16, 0); addObs(19, -16, 5.6, 4.6);

  // ================= Filipino nipa houses and palms (south) =================
  for (const [x, z, r] of [[-17, 15, 0.2], [-11, 20, -0.3], [-19, 23, 0.4], [11, 20, 0.1], [17, 16, -0.2], [22, 22, 0.3]]) { place(nipaHouse(), x, z, r); addObs(x, z, 3.6, 3.6); }
  for (const [x, z] of [[-21, 9], [-13, 25], [-6, 18], [6, 17], [14, 24], [24, 13], [-24, 18], [8, 12.6]]) { place(palm(5 + (x % 3)), x, z); addObs(x, z, 0.7, 0.7); }
  addClouds(scene, updaters, 6);
  const portal = addPortal(scene, updaters, 0, 25.5);
  return { obstacles, updaters, portal, groundY: () => 0, portalPos: [0, 25.5] };
}
