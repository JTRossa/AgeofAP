// Blocky Lisbon, 1499 CE: the Tagus waterfront with caravels and a carrack on the slipway, the Ribeira royal palace
// and the India House, the twin-towered cathedral (Sé), São Jorge castle on its hill, and the Alfama's steep streets.
import * as THREE from 'three';
import { createWorld, addPortal, addClouds, addWater, stall, cypress, box, mat } from './common.js';
import { dhow } from './calicut-world.js';

const LIME = 0xf0e8d8, OCHRE = 0xe0b870, TILE = 0xc0602a, STONE = 0xc8b89a, WOOD = 0x6b4423;

export function carrack(scale = 1, sail = 0xf2ede0, cross = 0xa8281c) {
  const g = new THREE.Group();
  g.add(box(2.6, 1.6, 9, WOOD, 0, 0.8, 0)); g.add(box(2.4, 1.6, 2.4, 0x5a3a22, 0, 2.2, 3.4)); g.add(box(2.2, 1.1, 1.8, 0x5a3a22, 0, 2, -3.6));
  for (const [z, h] of [[-1.6, 7], [1, 8.5], [3.6, 5]]) {
    g.add(box(0.2, h, 0.2, 0x3a2a1a, 0, 1.6 + h / 2, z));
    const sl = box(0.06, h * 0.45, 2.6, sail, 0.12, 1.6 + h * 0.6, z); g.add(sl);
    g.add(box(0.08, 0.9, 0.18, cross, 0.18, 1.6 + h * 0.62, z)); g.add(box(0.08, 0.18, 0.9, cross, 0.18, 1.6 + h * 0.66, z));
  }
  g.add(box(0.3, 0.3, 2.4, 0x3a2a1a, 0, 1.4, -5.4)); g.rotation.x = 0; g.scale.setScalar(scale);
  g.traverse(m => { if (m.isMesh) m.castShadow = true; });
  return g;
}
function lisHouse(w, d, floors, col) {
  const g = new THREE.Group(); const h = floors * 1.8;
  g.add(box(w, h, d, col, 0, h / 2, 0));
  for (let f = 0; f < floors; f++) for (let i = 0; i < Math.max(1, Math.floor(w / 1.4)); i++) g.add(box(0.6, 0.9, 0.08, 0x2a3a4a, -w / 2 + 0.7 + i * 1.4, 1 + f * 1.8, d / 2 + 0.03));
  const r = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 1, 1, 4, 1), mat(TILE)); r.rotation.y = Math.PI / 4; r.scale.set(w * 0.78, 1, d * 0.78); r.position.y = h + 0.5; g.add(r);
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
  return g;
}

export function buildLisbon(scene, lowGfx = false) {
  const W = createWorld(scene, { lowGfx, sky: 0x9cc8ee, fog: 0xc8dcea, ground: ['#b8a888', '#c2b292', '#ae9e7e'], paving: ['#d8d0c0', '#e2dacb', '#ccc4b4'], sunPos: [12, 34, 14] });
  const { obstacles, updaters, addObs, addRect, place, pave, shadowAll } = W;
  pave(0, -10, 40, 10); pave(0, 6, 4, 30);

  // ================= The Tagus (north) and the waterfront =================
  addWater(scene, updaters, 0, -48, 160, 50, '#3f7fa0', 0.015);
  addRect(-80, 80, -80, -22.6); scene.add(box(60, 0.5, 1, STONE, 0, 0.25, -22));
  const ships = [];
  [[-12, -30, 0.1, 1.1], [8, -34, -0.2, 1.0], [24, -29, 0.3, 0.9]].forEach(([x, z, r, s]) => { const c = carrack(s); place(c, x, z, Math.PI / 2 + r); ships.push(c); });
  [[-24, -28, 1.4], [-2, -27, 1.7], [16, -26, 1.5]].forEach(([x, z, r]) => { const d = dhow(0xf2ede0); d.scale.setScalar(0.8); place(d, x, z, r); });
  updaters.push(dt => { const t = performance.now() / 1000; ships.forEach((s, i) => { s.position.y = Math.sin(t * 0.8 + i) * 0.08; }); });

  // ================= The Ribeira das Naus shipyard: a carrack on the slipway =================
  const slip = new THREE.Group(); slip.add(box(5, 0.4, 13, 0x8a6a42, 0, 0.2, 0));
  const hull = carrack(0.9); hull.position.y = 0.6; hull.children.forEach((m, i) => { if (i > 2) m.visible = i < 5; }); slip.add(hull); // masts not yet stepped
  for (let i = 0; i < 6; i++) for (const s of [-1, 1]) slip.add(box(0.15, 3.4, 0.15, WOOD, s * 1.8, 1.7, -5 + i * 2));
  shadowAll(slip); place(slip, -18, -12); addObs(-18, -12, 5.2, 13.2);
  for (let i = 0; i < 6; i++) scene.add(box(4, 0.3, 0.3, 0x8a6a42, -12.4, 0.15 + i * 0.3, -8 + (i % 2) * 0.4)); addObs(-12.4, -7.8, 4.2, 1);

  // ================= The Ribeira palace and the India House (Casa da Índia) =================
  const pal = lisHouse(12, 5, 3, LIME); pal.add(box(2.6, 7, 2.6, LIME, 7, 3.5, 0)); const tr = new THREE.Mesh(new THREE.ConeGeometry(2, 2.4, 4), mat(TILE)); tr.rotation.y = Math.PI / 4; tr.position.set(7, 8.2, 0); pal.add(tr);
  for (let i = 0; i < 6; i++) pal.add(box(0.4, 2, 0.4, STONE, -5 + i * 2, 1, 2.7)); // arcade
  shadowAll(pal); place(pal, 4, -18); addObs(5.2, -18, 15, 5.4);
  const ih = lisHouse(8, 4, 2, OCHRE); shadowAll(ih); place(ih, 17, -10, -Math.PI / 2); addObs(17, -10, 4.4, 8.4);
  for (let i = 0; i < 10; i++) scene.add(box(0.8, 0.6, 0.6, i % 3 ? 0x3a2a1a : 0x8a5a2a, 13.4 + (i % 2) * 0.9, 0.3 + Math.floor(i / 5) * 0.6, -13 + (i % 5) * 0.8)); addObs(13.8, -11.4, 2, 4.4);

  // ================= The cathedral (Sé) =================
  const se = new THREE.Group(); se.add(box(7, 6, 10, 0xd8c8a8, 0, 3, 0));
  for (const x of [-2.6, 2.6]) { se.add(box(2.4, 9, 2.4, 0xd8c8a8, x, 4.5, 4.6)); for (let i = 0; i < 4; i++) se.add(box(0.5, 0.6, 0.3, 0xd8c8a8, x - 0.9 + i * 0.6, 9.3, 5.8)); }
  const rose = new THREE.Mesh(new THREE.CircleGeometry(0.9, 18), mat(0x3a5a8a)); rose.position.set(0, 6.4, 5.82); se.add(rose);
  se.add(box(1.8, 3, 0.2, 0x3a2a1a, 0, 1.5, 5.8));
  shadowAll(se); place(se, -15, 10); addObs(-15, 10, 7.2, 10.2); addObs(-15, 15, 7.6, 2.6);

  // ================= São Jorge castle on its hill (east) =================
  const hill = new THREE.Mesh(new THREE.CylinderGeometry(8, 10, 3, 12), mat(0x8a8a5a)); hill.position.set(19, 1.5, 15); scene.add(hill);
  const cs = new THREE.Group(); for (const [x, z] of [[-4, -4], [4, -4], [-4, 4], [4, 4]]) { cs.add(box(2.2, 6, 2.2, STONE, x, 3, z)); for (let i = 0; i < 3; i++) cs.add(box(0.5, 0.6, 0.5, STONE, x - 0.7 + i * 0.7, 6.3, z + 1)); }
  for (const [x, z, w, d] of [[0, -4, 8, 1], [0, 4, 8, 1], [-4, 0, 1, 8], [4, 0, 1, 8]]) cs.add(box(w, 4, d, STONE, x, 2, z));
  cs.add(box(1.2, 0.7, 0.04, 0xa8281c, 0, 7.6, 0)); cs.add(box(0.06, 3, 0.06, 0x3a2a1a, 0, 5.8, -0.1));
  shadowAll(cs); cs.position.set(19, 3, 15); scene.add(cs); addObs(19, 15, 20, 20);
  for (const [x, z] of [[10, 22], [11, 8], [26, 6]]) { place(cypress(5), x, z); addObs(x, z, 0.8, 0.8); }

  // ================= Alfama houses and the market =================
  for (const [x, z, w, d, f, c, r] of [[-6, 2, 4, 3.6, 3, OCHRE, Math.PI / 2], [-6, 9, 4, 3.6, 2, LIME, Math.PI / 2], [-6, 16, 4, 3.6, 3, 0xd88a6a, Math.PI / 2], [6, 2, 4, 3.6, 2, 0xe8d0a0, -Math.PI / 2], [6, 9, 4, 3.6, 3, LIME, -Math.PI / 2], [-6, 23, 4, 3.6, 2, OCHRE, 0], [-22, 0, 4, 4, 2, LIME, 0], [-24, 20, 4, 4, 3, 0xd88a6a, Math.PI / 2], [-12, 22.4, 4, 3.4, 2, 0xe8d0a0, Math.PI], [24.4, -4, 4, 4, 2, OCHRE, -Math.PI / 2]]) {
    place(lisHouse(w, d, f, c), x, z, r); addObs(x, z, Math.abs(r) > 1 ? d + 0.2 : w + 0.2, Math.abs(r) > 1 ? w + 0.2 : d + 0.2);
  }
  [[-8, -5], [-3, -5], [3, -5], [8, -5], [11, -2]].forEach(([x, z], i) => { place(stall([0xa8281c, 0x2e6fb5, 0xd4a017, 0x2f8a4a, 0x7a2a8a][i], [[0x3a2a1a, 0xd4a017], [0xf5f0e0, 0xa8281c], [0x8a5a2a]][i % 3]), x, z, Math.PI); addObs(x, z, 2.4, 1.3); });
  // a pillory (pelourinho) in the square: a symbol of royal justice
  scene.add(box(0.5, 4, 0.5, STONE, -10, 2, -3)); scene.add(box(1.2, 0.4, 1.2, STONE, -10, 0.2, -3)); scene.add(box(0.8, 0.5, 0.8, 0xd4a017, -10, 4.2, -3)); addObs(-10, -3, 1.2, 1.2);
  addClouds(scene, updaters, 5);
  const portal = addPortal(scene, updaters, 0, 25.5);
  return { obstacles, updaters, portal, groundY: () => 0, portalPos: [0, 25.5] };
}
