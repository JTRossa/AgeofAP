// Blocky Mexico City, 1550 CE: the Plaza Mayor laid over Tenochtitlan's sacred precinct. The first small cathedral,
// the half-dismantled Templo Mayor, the viceroy's palace, a tianguis market, a corral of new animals and a wheat field,
// and to the west the lake with chinampas, canals and canoes. The volcanoes stand far to the south-east.
import * as THREE from 'three';
import { createWorld, addPortal, addClouds, addWater, stall, roundTree, box, mat } from './common.js';
import { horse } from './constantinople-world.js';

const ADOBE = 0xd8c0a0, TEZONTLE = 0x8a3a2a, STONE = 0xc8b89a, WOOD = 0x6b4423;

function cow(color = 0x5a3a22) {
  const g = new THREE.Group();
  g.add(box(0.9, 0.8, 1.7, color, 0, 1, 0)); g.add(box(0.6, 0.6, 0.7, color, 0, 1.2, 1.1)); g.add(box(0.9, 0.1, 0.1, 0xe8dcc0, 0, 1.55, 1.2));
  for (const [x, z] of [[-0.3, -0.6], [0.3, -0.6], [-0.3, 0.6], [0.3, 0.6]]) g.add(box(0.2, 0.6, 0.2, color, x, 0.3, z));
  g.traverse(m => { if (m.isMesh) m.castShadow = true; }); return g;
}
function canoe() {
  const g = new THREE.Group(); g.add(box(0.9, 0.4, 4, WOOD, 0, 0.1, 0)); g.add(box(0.7, 0.1, 3.6, 0x3a2a1a, 0, 0.32, 0));
  g.add(box(0.1, 2, 0.1, 0x8a6a42, 0.3, 1, 1.4)); return g;
}
function smallHouse(w, d, h, col) {
  const g = new THREE.Group(); g.add(box(w, h, d, col, 0, h / 2, 0)); g.add(box(w + 0.3, 0.25, d + 0.3, 0x9a7a5a, 0, h + 0.1, 0));
  for (let i = 0; i < Math.max(1, Math.floor(w / 1.6)); i++) g.add(box(0.6, 0.9, 0.08, 0x3a2a1a, -w / 2 + 0.8 + i * 1.6, 1.2, d / 2 + 0.03));
  g.add(box(1, 1.8, 0.1, WOOD, w / 2 - 0.8, 0.9, d / 2 + 0.04));
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return g;
}

export function buildMexicoCity(scene, lowGfx = false) {
  const W = createWorld(scene, { lowGfx, sky: 0x8ec0f0, fog: 0xd0dcea, ground: ['#a89878', '#b2a282', '#9e8e6e'], paving: ['#c8b898', '#d2c2a2', '#bcac8c'], sunPos: [10, 36, 12] });
  const { obstacles, updaters, addObs, addRect, place, pave, shadowAll } = W;
  pave(0, -2, 24, 22); pave(0, 16, 4, 20); pave(-17, 0, 10, 3);

  // ================= The lake (west) with chinampas and canoes =================
  addWater(scene, updaters, -60, 0, 76, 160, '#5a9aa8', 0.008);
  addRect(-90, -22.6, -80, 80);
  const greens = [0x4f8f3a, 0x6a9a3a, 0x7aa04a, 0x5a8a2a];
  for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) {
    const ch = new THREE.Group(); ch.add(box(3, 0.4, 7, 0x6b5a3a, 0, 0.1, 0)); ch.add(box(2.8, 0.15, 6.8, greens[(i + j) % 4], 0, 0.35, 0));
    for (let k = 0; k < 5; k++) ch.add(box(0.3, 0.8 + (k % 2) * 0.4, 0.3, 0xd4a017, -0.8 + (k % 2) * 1.6, 0.8, -2.6 + k * 1.3));
    const wil = roundTree(0.6, 0x5a8a3a); wil.position.set(1.3, 0.3, 3.2); ch.add(wil);
    place(ch, -28 - j * 5, -24 + i * 9);
  }
  const canoes = [];
  [[-24.5, -10, 0], [-25.5, 6, 0.2], [-30.5, 14, -0.1]].forEach(([x, z, r]) => { const c = canoe(); place(c, x, z, r); canoes.push(c); });
  updaters.push(dt => { const t = performance.now() / 1000; canoes.forEach((c, i) => { c.position.z += Math.sin(t * 0.3 + i) * 0.004; c.position.y = Math.sin(t + i) * 0.04; }); });
  // a stone landing on the causeway
  scene.add(box(4, 0.5, 6, STONE, -21, 0.25, 0)); addObs(-23, 0, 0.6, 6);

  // ================= The first cathedral (north side of the plaza) =================
  const cat = new THREE.Group(); cat.add(box(14, 7, 6, ADOBE, 0, 3.5, 0)); cat.add(box(14.4, 0.4, 6.4, STONE, 0, 7.2, 0));
  cat.add(box(3, 11, 3, ADOBE, 6, 5.5, 1.6)); cat.add(box(2.4, 1.6, 2.4, STONE, 6, 11.6, 1.6)); cat.add(box(0.2, 1.4, 0.2, 0x3a2a1a, 6, 13, 1.6)); cat.add(box(0.9, 0.2, 0.2, 0x3a2a1a, 6, 13.2, 1.6));
  cat.add(box(2.6, 4, 0.2, WOOD, -1, 2, 3.05)); const arch = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.3, 0.2, 16, 1, false, 0, Math.PI), mat(STONE)); arch.rotation.x = Math.PI / 2; arch.rotation.z = Math.PI / 2; arch.position.set(-1, 4, 3.1); cat.add(arch);
  shadowAll(cat); place(cat, -4, -18); addObs(-4, -18, 14.4, 6.4); addObs(2, -16.4, 3.2, 3.2);

  // ================= The Templo Mayor, half torn down (north-east) =================
  const tm = new THREE.Group();
  for (let i = 0; i < 3; i++) tm.add(box(12 - i * 3, 1.6, 12 - i * 3, i % 2 ? STONE : 0xb8a888, 0, 0.8 + i * 1.6, 0));
  tm.add(box(2.4, 4.8, 9, 0xa89878, 0, 2.4, 6.6)); // the stair, its balustrades broken
  tm.add(box(2.4, 1.6, 2.4, 0x2e6fb5, -1.6, 5.6, -1)); // fragment of Tlaloc's blue shrine
  for (let i = 0; i < 14; i++) tm.add(box(0.8 + (i % 3) * 0.3, 0.6, 0.7, i % 2 ? STONE : TEZONTLE, -6 + (i * 1.7) % 12, 0.3, 7 + (i % 3) * 1.2));
  const serp = new THREE.Group(); serp.add(box(1.4, 1.2, 1.8, 0x9a9a8a, 0, 0.6, 0)); serp.add(box(1.4, 0.4, 0.5, 0xa8281c, 0, 0.3, 1)); tm.add(serp); serp.position.set(3.4, 0, 8.2);
  shadowAll(tm); place(tm, 16, -16); addObs(16, -16, 12.2, 12.2); addObs(16, -8.4, 2.6, 3.4); addObs(16, -7, 12.4, 3);

  // ================= The viceroy's palace (east) =================
  const pal = smallHouse(14, 6, 6, TEZONTLE); pal.add(box(14.4, 0.6, 6.4, STONE, 0, 6.2, 0));
  for (let i = 0; i < 7; i++) pal.add(box(0.5, 0.8, 0.5, STONE, -6.5 + i * 2.2, 6.9, 3));
  const fl = box(1.4, 0.9, 0.05, 0xd4a017, 0, 8.6, 0); pal.add(fl); pal.add(box(0.08, 3, 0.08, 0x3a2a1a, -0.75, 7.6, 0)); pal.add(box(1.4, 0.3, 0.06, 0xa8281c, 0, 8.6, 0.02));
  shadowAll(pal); place(pal, 21, 3, -Math.PI / 2); addObs(21, 3, 6.4, 14.4);

  // ================= The tianguis market (south-west of the plaza) =================
  const goods = [[0xd4a017, 0xd4a017], [0x5a3a22, 0x8a5a2a], [0xa8281c, 0x2f8a4a], [0xe8dcc0, 0xd4a017], [0x2f8a4a, 0xa8281c]];
  [[-14, 6], [-10, 6], [-14, 11], [-10, 11], [-6, 11]].forEach(([x, z], i) => { place(stall([0xe8dcc0, 0xc0602a, 0x2e6fb5, 0xd4a017, 0x7a2a8a][i], goods[i]), x, z, 0); addObs(x, z, 2.4, 1.3); });
  for (let i = 0; i < 6; i++) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.35, 0.6, 8), mat(0xb07a4a)); b.position.set(-16 + i * 0.9, 0.3, 15); scene.add(b); }
  addObs(-13.8, 15, 5.8, 1);

  // ================= Houses of Spanish settlers and of Nahua families =================
  for (const [x, z, w, d, h, c, r] of [[-12, -10, 5, 4, 3.4, ADOBE, 0], [-17, -16, 4, 4, 3, 0xe0c8a8, 0], [-8, 21, 4, 4, 3, ADOBE, Math.PI / 2], [8, 21, 4, 4, 3, 0xe0c8a8, -Math.PI / 2], [-15, 22, 4, 4, 2.6, 0xb89a7a, 0], [6, -26, 6, 3, 3, ADOBE, 0], [-6, 26, 4, 3, 2.6, 0xb89a7a, Math.PI]]) {
    place(smallHouse(w, d, h, c), x, z, r); const rot = Math.abs(r) > 1 && Math.abs(r) < 2; addObs(x, z, (rot ? d : w) + 0.2, (rot ? w : d) + 0.2);
  }

  // ================= The corral and the wheat field (south-east): the Columbian Exchange =================
  for (let i = 0; i < 9; i++) { scene.add(box(0.2, 1.2, 0.2, WOOD, 9 + i * 1.5, 0.6, 12)); scene.add(box(0.2, 1.2, 0.2, WOOD, 9 + i * 1.5, 0.6, 18)); }
  for (const z of [12, 18]) { scene.add(box(12, 0.15, 0.15, WOOD, 15, 1, z)); scene.add(box(12, 0.15, 0.15, WOOD, 15, 0.6, z)); }
  for (let i = 0; i < 5; i++) scene.add(box(0.2, 1.2, 0.2, WOOD, 21, 0.6, 12 + i * 1.5));
  scene.add(box(0.15, 0.15, 6, WOOD, 21, 1, 15)); addObs(15, 12, 12.2, 0.6); addObs(15, 18, 12.2, 0.6); addObs(21, 15, 0.6, 6);
  const h1 = horse(0x6b4423); place(h1, 14, 14.6, 0.8); const h2 = horse(0xe8dcc0); place(h2, 17.6, 16, -2);
  const c1 = cow(); place(c1, 11.6, 16.2, 1.2); const c2 = cow(0x1b1b1b); place(c2, 19, 13.6, 2.6);
  const wheat = new THREE.Group(); for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) wheat.add(box(0.3, 1.1, 0.3, 0xd8b450, i * 0.9, 0.55, j * 0.9));
  place(wheat, 22.4, 20); addObs(24.6, 21.4, 5.6, 4);
  // ================= The volcanoes, far away =================
  for (const [x, z, h, r] of [[70, -80, 34, 30], [40, -95, 30, 26]]) { const v = new THREE.Mesh(new THREE.ConeGeometry(r, h, 10), mat(0x7a8a9a)); v.position.set(x, h / 2 - 2, z); scene.add(v); const s = new THREE.Mesh(new THREE.ConeGeometry(r * 0.3, h * 0.3, 10), mat(0xf5f5f5)); s.position.set(x, h - 2 - h * 0.15 + 0.5, z); scene.add(s); }
  // a nopal cactus in the plaza, for the old legend
  const nop = new THREE.Group(); nop.add(box(0.8, 1.4, 0.3, 0x4f8f3a, 0, 0.7, 0)); nop.add(box(0.7, 1, 0.3, 0x5a9a3a, 0.6, 1.6, 0)); nop.add(box(0.7, 1, 0.3, 0x5a9a3a, -0.5, 1.8, 0));
  place(nop, -4, 4); addObs(-4, 4, 1.4, 0.8);
  addClouds(scene, updaters, 5);
  const portal = addPortal(scene, updaters, 0, 25.5);
  return { obstacles, updaters, portal, groundY: () => 0, portalPos: [0, 25.5] };
}
