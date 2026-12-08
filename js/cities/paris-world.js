// Blocky Paris, July 1789: the Bastille fortress with its eight towers (east), the Hôtel de Ville (west), Notre-Dame
// across the Seine (north), cream stone houses with grey mansard roofs, the arcades and cafés of the Palais-Royal,
// a bakery with a bread queue, barricades of carts and barrels, and tricolor cockades everywhere.
import * as THREE from 'three';
import { createWorld, addPortal, addClouds, addWater, stall, roundTree, box, mat } from './common.js';

const STONE = 0xe0d6c0, STONE2 = 0xd4c8ae, ROOF = 0x5a6470, DARK = 0x6a6a6a, BLUE = 0x1f3a8a, RED = 0xc8281c;

function parisHouse(w = 5, d = 4, floors = 4, col = STONE) {
  const g = new THREE.Group(); const h = floors * 2;
  g.add(box(w, h, d, col, 0, h / 2, 0)); g.add(box(w + 0.2, 0.3, d + 0.2, 0xc8bca4, 0, 2, 0));
  for (let f = 0; f < floors; f++) for (let i = 0; i < Math.floor(w / 1.4); i++) { g.add(box(0.7, 1.2, 0.08, 0x3a4a5a, -w / 2 + 0.9 + i * 1.4, 1.2 + f * 2, d / 2 + 0.04)); if (f === 1) g.add(box(0.9, 0.1, 0.4, 0x2a2a2a, -w / 2 + 0.9 + i * 1.4, 2.6, d / 2 + 0.2)); }
  g.add(box(w, 1.6, d * 0.7, ROOF, 0, h + 0.8, 0)); g.add(box(w, 0.6, d, ROOF, 0, h + 0.3, 0)); // mansard roof
  for (let i = 0; i < Math.floor(w / 2); i++) g.add(box(0.6, 0.7, 0.4, STONE2, -w / 2 + 1.2 + i * 2, h + 1, d * 0.35 + 0.1)); // dormers
  g.add(box(0.5, 1, 0.5, 0xa8583a, w / 2 - 0.5, h + 2, 0));
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return g;
}
function barricade() {
  const g = new THREE.Group();
  g.add(box(3, 0.8, 1.4, 0x6b4423, 0, 0.6, 0)); for (const x of [-1.2, 1.2]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.15, 12), mat(0x3a2a1a)); w.rotation.x = Math.PI / 2; w.position.set(x, 0.5, 0.75); g.add(w); }
  for (let i = 0; i < 3; i++) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.9, 10), mat(0x8a5a2a)); b.position.set(-1 + i, 1.45, 0); g.add(b); }
  g.add(box(0.06, 2.4, 0.06, 0x3a2a1a, 1.3, 1.2, 0)); g.add(box(0.5, 0.6, 0.03, BLUE, 1.56, 2.2, 0)); g.add(box(0.5, 0.6, 0.03, 0xf2ede0, 2.06, 2.2, 0)); g.add(box(0.5, 0.6, 0.03, RED, 2.56, 2.2, 0));
  g.traverse(m => { if (m.isMesh) m.castShadow = true; }); return g;
}

export function buildParis(scene, lowGfx = false) {
  const W = createWorld(scene, { lowGfx, sky: 0x9ac0e0, fog: 0xd2dce4, ground: ['#a89c84', '#b2a68e', '#9e927a'], paving: ['#b0a898', '#bab2a2', '#a69e8e'], sunPos: [10, 36, 12] });
  const { obstacles, updaters, addObs, addRect, place, pave, shadowAll } = W;
  pave(0, 0, 50, 46);

  // ================= The Seine and Notre-Dame (north) =================
  addWater(scene, updaters, 0, -40, 160, 30, '#5a7a8a', 0.01); addRect(-90, 90, -80, -22.6);
  scene.add(box(60, 0.6, 1.2, 0x9a8e7a, 0, 0.3, -22));
  const isl = new THREE.Mesh(new THREE.BoxGeometry(40, 1, 12), mat(0x9a9a80)); isl.position.set(-4, 0.2, -38); scene.add(isl);
  const nd = new THREE.Group(); nd.add(box(10, 8, 20, STONE2, 0, 4, 0)); for (const x of [-3.4, 3.4]) nd.add(box(3.4, 16, 3.4, STONE2, x, 8, 9));
  nd.add(box(10, 6, 2, STONE2, 0, 3, 10)); const rose = new THREE.Mesh(new THREE.CircleGeometry(1.6, 20), mat(0x3a4a8a)); rose.position.set(0, 8, 11.05); nd.add(rose);
  const spire = new THREE.Mesh(new THREE.ConeGeometry(0.7, 8, 8), mat(0x4a4a52)); spire.position.set(0, 12, -2); nd.add(spire);
  const ndr = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 1, 1, 4, 1), mat(0x4a4a52)); ndr.rotation.y = Math.PI / 4; ndr.scale.set(7, 3, 14); ndr.position.y = 9.5; nd.add(ndr);
  shadowAll(nd); place(nd, -6, -38);
  // a stone bridge to the island
  scene.add(box(4, 0.6, 12, 0x9a8e7a, 8, 0.8, -28));

  // ================= The Bastille (east) =================
  const bs = new THREE.Group(); bs.add(box(10, 12, 16, 0x8a8478, 0, 6, 0));
  for (const [x, z] of [[-5, -8], [5, -8], [-5, 8], [5, 8], [-5, -2.6], [5, -2.6], [-5, 2.6], [5, 2.6]]) { const t = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 2, 14, 12), mat(0x8a8478)); t.position.set(x, 7, z); bs.add(t); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; bs.add(box(0.6, 0.8, 0.6, 0x8a8478, x + Math.cos(a) * 1.6, 14.4, z + Math.sin(a) * 1.6)); } }
  bs.add(box(0.2, 4, 3, 0x3a2a1a, -5.1, 2, 0)); // the gate, facing the city
  const flagpole = box(0.1, 4, 0.1, 0x3a2a1a, 0, 14, 0); bs.add(flagpole); bs.add(box(0.03, 1, 1.6, 0xf2ede0, 0, 15.4, 0.8));
  shadowAll(bs); place(bs, 21, -8); addObs(21, -8, 14, 20.4);
  for (let i = 0; i < 3; i++) { const cn = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.3, 2.2, 8), mat(0x2a2a2a)); cn.rotation.z = Math.PI / 2; cn.position.set(12.4, 0.6, -10 + i * 2.6); scene.add(cn); }
  addObs(12.4, -7.4, 2.4, 6);

  // ================= The Hôtel de Ville (west) =================
  const hv = parisHouse(14, 6, 3, STONE); hv.add(box(3, 3, 3, STONE2, 0, 8.5, 0)); const bel = new THREE.Mesh(new THREE.ConeGeometry(1.4, 2.4, 4), mat(ROOF)); bel.rotation.y = Math.PI / 4; bel.position.set(0, 11.2, 0); hv.add(bel);
  shadowAll(hv); place(hv, -15, -16, 0); addObs(-15, -16, 14.4, 6.4);

  // ================= Streets of houses =================
  for (const [x, z, w, f, r, c] of [[-8, -4, 5, 4, Math.PI / 2, STONE], [-8, 3, 5, 3, Math.PI / 2, STONE2], [8, -4, 5, 4, -Math.PI / 2, STONE2], [8, 13, 5, 4, -Math.PI / 2, STONE], [-8, 13, 5, 4, Math.PI / 2, STONE], [-8, 20, 5, 3, Math.PI / 2, STONE2], [8, 20, 5, 3, -Math.PI / 2, STONE2], [-22, 20, 5, 4, 0, STONE], [22, 20, 5, 4, Math.PI, STONE2], [2, -16, 5, 4, 0, STONE2]]) {
    place(parisHouse(w, 4, f, c), x, z, r); const rot = Math.abs(r) > 1 && Math.abs(r) < 2; addObs(x, z, rot ? 4.2 : w + 0.2, rot ? w + 0.2 : 4.2);
  }
  // the Palais-Royal arcade and café (south-west)
  const pr = new THREE.Group(); pr.add(box(12, 6, 4, STONE, 0, 3, 0)); for (let i = 0; i < 8; i++) pr.add(box(0.5, 3, 0.5, STONE2, -5.25 + i * 1.5, 1.5, 2.2));
  pr.add(box(12, 0.4, 1.2, STONE2, 0, 3.2, 2)); pr.add(box(3.4, 0.8, 0.1, 0x2a5a3a, -3, 4.6, 2.05));
  shadowAll(pr); place(pr, -17, 7, Math.PI / 2); addObs(-17, 7, 4.4, 12.4);
  for (const [x, z] of [[-13, 4], [-13, 8], [-13, 12]]) { scene.add(box(1, 0.1, 1, 0x3a2a1a, x, 1, z)); scene.add(box(0.12, 1, 0.12, 0x3a2a1a, x, 0.5, z)); addObs(x, z, 1, 1); }
  for (const z of [0, 14]) { place(roundTree(1.2, 0x4f8f3a), -12, z); addObs(-12, z, 0.8, 0.8); }
  // the bakery with its bread queue (east)
  const bk = parisHouse(6, 4, 3, STONE2); bk.add(box(2.4, 0.8, 0.1, 0xd4a017, 0, 2.6, 2.06)); place(bk, 17, 8, -Math.PI / 2); addObs(17, 8, 4.2, 6.2);
  // market stalls and barricades
  [[3, 6], [3, 10]].forEach(([x, z], i) => { place(stall([BLUE, RED][i], [[0xd4a017, 0xe8dcc0], [0x2f8a4a, 0xa8281c]][i]), x, z, -Math.PI / 2); addObs(x, z, 1.3, 2.4); });
  for (const [x, z, r] of [[12, -2, 0.3], [-3, -12, -0.2], [14, 16, 1.4]]) { place(barricade(), x, z, r); addObs(x, z, 3.4, 2); }
  addClouds(scene, updaters, 6);
  const portal = addPortal(scene, updaters, 0, 25.5);
  return { obstacles, updaters, portal, groundY: () => 0, portalPos: [0, 25.5] };
}
