// Blocky Potosí, 1600 CE: the red Cerro Rico towering over the town, a mine mouth in the hillside, water-driven
// stamp mills (ingenios) along the Ribera channel, a mercury patio, the royal treasury and the church, the plaza with
// its market, llama caravans, and the stone huts of the Indigenous rancherías where mita workers lived.
import * as THREE from 'three';
import { createWorld, addPortal, addClouds, addWater, stall, box, mat } from './common.js';

const STONE = 0xa89a8a, ADOBE = 0xc8a888, RED = 0xa8583a, WOOD = 0x5a3a22, THATCH = 0xc8a850;

export function llama(color = 0xe8dcc0) {
  const g = new THREE.Group();
  g.add(box(0.6, 0.6, 1.2, color, 0, 1, 0)); g.add(box(0.3, 1, 0.3, color, 0, 1.7, 0.55)); g.add(box(0.32, 0.32, 0.5, color, 0, 2.2, 0.7));
  g.add(box(0.08, 0.25, 0.08, color, -0.1, 2.45, 0.6)); g.add(box(0.08, 0.25, 0.08, color, 0.1, 2.45, 0.6));
  for (const [x, z] of [[-0.2, -0.45], [0.2, -0.45], [-0.2, 0.45], [0.2, 0.45]]) g.add(box(0.14, 0.7, 0.14, color, x, 0.35, z));
  g.add(box(0.7, 0.3, 0.6, 0xa8281c, 0, 1.45, -0.1)); // a sack of ore
  g.traverse(m => { if (m.isMesh) m.castShadow = true; }); return g;
}
function hut(color = STONE) {
  const g = new THREE.Group();
  const w = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.7, 2, 10), mat(color)); w.position.y = 1; g.add(w);
  const r = new THREE.Mesh(new THREE.ConeGeometry(2.1, 2, 10), mat(THATCH)); r.position.y = 3; g.add(r);
  g.add(box(0.8, 1.3, 0.1, 0x2a1a10, 0, 0.65, 1.65));
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return g;
}
function house(w, d, h, col) {
  const g = new THREE.Group(); g.add(box(w, h, d, col, 0, h / 2, 0));
  const r = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 1, 1, 4, 1), mat(0xa8583a)); r.rotation.y = Math.PI / 4; r.scale.set(w * 0.75, 1.2, d * 0.75); r.position.y = h + 0.6; g.add(r);
  g.add(box(0.9, 1.7, 0.1, WOOD, 0, 0.85, d / 2 + 0.03)); g.add(box(0.6, 0.6, 0.08, 0x2a3a4a, w / 2 - 0.8, h - 0.9, d / 2 + 0.03));
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return g;
}
function ingenio() {
  const g = new THREE.Group(); g.add(box(5, 3.4, 4, ADOBE, 0, 1.7, 0)); g.add(box(5.4, 0.3, 4.4, 0x8a6a4a, 0, 3.5, 0));
  for (let i = 0; i < 4; i++) g.add(box(0.4, 2.6, 0.4, WOOD, -1.2 + i * 0.8, 4.6, 0)); g.add(box(3, 0.3, 0.5, WOOD, 0, 5.8, 0));
  const wheel = new THREE.Group(); const rim = new THREE.Mesh(new THREE.TorusGeometry(1.8, 0.18, 6, 16), mat(WOOD)); wheel.add(rim);
  for (let i = 0; i < 8; i++) { const sp = box(0.15, 3.6, 0.2, WOOD, 0, 0, 0); sp.rotation.z = i * Math.PI / 8; wheel.add(sp); }
  wheel.rotation.y = Math.PI / 2; wheel.position.set(2.8, 1.9, 0); g.add(wheel); g.userData.wheel = wheel;
  g.traverse(m => { if (m.isMesh) m.castShadow = true; }); return g;
}

export function buildPotosi(scene, lowGfx = false) {
  const W = createWorld(scene, { lowGfx, sky: 0x9ec4ea, fog: 0xd8dce4, ground: ['#9a8670', '#a48e78', '#8e7a66'], paving: ['#b8a890', '#c2b29a', '#ae9e86'], sunPos: [8, 40, 10] });
  const { obstacles, updaters, addObs, addRect, place, pave, shadowAll } = W;
  pave(0, -2, 22, 20); pave(0, 16, 4, 20);

  // ================= The Cerro Rico and the far Andes =================
  const cerro = new THREE.Mesh(new THREE.ConeGeometry(44, 52, 9), mat(RED)); cerro.position.set(8, 24, -86); scene.add(cerro);
  for (let i = 0; i < 14; i++) { const s = box(2.2, 1.4, 0.4, 0x3a2a1a, 0, 0, 0); const a = i * 0.7; s.position.set(8 + Math.sin(a) * (14 + i * 1.6), 6 + i * 2.3, -86 + 34 - i * 2.2); scene.add(s); } // mine mouths
  for (const [x, z, h, r, c] of [[-60, -70, 26, 30, 0x8a8070], [70, -60, 22, 28, 0x907a68], [-30, -100, 30, 34, 0x9a8a7a]]) { const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 8), mat(c)); m.position.set(x, h / 2 - 2, z); scene.add(m); }

  // ================= The Ribera: a channel with stamp mills (north) =================
  addWater(scene, updaters, 0, -23.5, 60, 3, '#6a8a9a', 0.03);
  addRect(-30, 30, -25, -22);
  const mills = [];
  for (const x of [-18, -4, 10]) { const m = ingenio(); place(m, x, -19); mills.push(m); addObs(x + 0.4, -19, 6.4, 4.4); }
  updaters.push(dt => mills.forEach(m => { m.userData.wheel.rotation.x += dt * 0.8; }));
  for (let i = 0; i < 3; i++) scene.add(box(3, 0.2, 0.6, 0x8a6a4a, -12 + i * 14, 0.6, -21.5));

  // ================= The mine mouth (east hillside) =================
  const hill = new THREE.Group();
  hill.add(box(9, 5, 10, RED, 0, 2.5, 0)); hill.add(box(7, 3, 8, 0x9a4a2e, -0.5, 6.3, 0.5));
  hill.add(box(0.1, 2.6, 2, 0x1b1410, -4.52, 1.3, 0)); // the dark mouth
  hill.add(box(0.4, 3, 0.4, WOOD, -4.7, 1.5, -1.2)); hill.add(box(0.4, 3, 0.4, WOOD, -4.7, 1.5, 1.2)); hill.add(box(0.4, 0.4, 3, WOOD, -4.7, 3.1, 0));
  for (let i = 0; i < 8; i++) hill.add(box(0.8 + (i % 3) * 0.3, 0.5, 0.7, i % 2 ? 0x6a5a4a : 0x8a6a5a, -6 - (i % 3), 0.25, -3 + i * 0.8)); // ore heap
  shadowAll(hill); place(hill, 24, 0); addObs(24, 0, 9.2, 10.2); addObs(18.6, 0, 1.6, 6);
  const cart = new THREE.Group(); cart.add(box(1.2, 0.8, 1.6, WOOD, 0, 0.7, 0)); cart.add(box(1, 0.3, 1.4, 0x8a7a6a, 0, 1.2, 0));
  for (const [x, z] of [[-0.6, -0.5], [0.6, -0.5], [-0.6, 0.5], [0.6, 0.5]]) { const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.12, 10), mat(0x3a2a1a)); wh.rotation.z = Math.PI / 2; wh.position.set(x, 0.3, z); cart.add(wh); }
  place(cart, 17.4, 4); addObs(17.4, 4, 1.4, 1.8);

  // ================= The mercury patio (west) =================
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) scene.add(box(4.2, 0.25, 4.2, 0x7a7a80, -23 + j * 4.6, 0.12, -6 + i * 4.6));
  for (let i = 0; i < 5; i++) { const f = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.3, 0.6, 8), mat(0x6a6a70)); f.position.set(-26.2, 0.3, -6 + i * 0.9); scene.add(f); }
  addObs(-26.2, -4.2, 0.8, 4.4);

  // ================= The royal treasury (Cajas Reales) and the church =================
  const tre = house(10, 6, 5, STONE); tre.add(box(10.4, 0.5, 6.4, 0x8a7a6a, 0, 5, 0)); tre.add(box(2, 1.4, 0.2, 0xd4a017, 0, 3.9, 3.05));
  shadowAll(tre); place(tre, 13, -10); addObs(13, -10, 10.4, 6.6);
  for (let i = 0; i < 6; i++) scene.add(box(1, 0.35, 0.5, 0xd8d8e0, 8.6 + (i % 3) * 1.1, 0.18 + Math.floor(i / 3) * 0.35, -5.8)); addObs(9.7, -5.8, 3.4, 0.8);
  const ch = new THREE.Group(); ch.add(box(8, 7, 12, 0xd8c8b0, 0, 3.5, 0)); ch.add(box(8.4, 0.4, 12.4, STONE, 0, 7.2, 0));
  ch.add(box(3, 12, 3, 0xd8c8b0, -2.6, 6, 6)); ch.add(box(2.4, 2, 2.4, STONE, -2.6, 13, 6));
  const cd = new THREE.Mesh(new THREE.ConeGeometry(1.4, 2.4, 4), mat(0xa8583a)); cd.rotation.y = Math.PI / 4; cd.position.set(-2.6, 15.2, 6); ch.add(cd);
  ch.add(box(2.2, 3.6, 0.2, WOOD, 1.4, 1.8, 6.05));
  shadowAll(ch); place(ch, -10, -10); addObs(-10, -10, 8.4, 12.4); addObs(-12.6, -4, 3.2, 3.2);

  // ================= Market in the plaza =================
  const goods = [[0x2f8a4a, 0x4f8f3a], [0xd4a017, 0xa8281c], [0x8a5a2a, 0xe8dcc0], [0x6a6a70, 0xd8d8e0]];
  [[-6, 4], [-2, 4], [3, 8], [7, 8]].forEach(([x, z], i) => { place(stall([0xa8281c, 0x2e6fb5, 0xd4a017, 0x7a2a8a][i], goods[i]), x, z, 0); addObs(x, z, 2.4, 1.3); });

  // ================= Spanish houses (centre) and Indigenous rancherías (south-west) =================
  for (const [x, z, w, d, h, c, r] of [[12, 14, 4, 4, 3, 0xd8c0a0, -Math.PI / 2], [8, 21, 4, 4, 3, ADOBE, -Math.PI / 2], [24, 14, 4, 4, 3, ADOBE, Math.PI], [24, -20, 5, 4, 3.4, 0xd8c0a0, 0]]) {
    place(house(w, d, h, c), x, z, r); const rot = Math.abs(r) > 1 && Math.abs(r) < 2; addObs(x, z, (rot ? d : w) + 0.2, (rot ? w : d) + 0.2);
  }
  for (const [x, z, c] of [[-20, 12, STONE], [-14, 15, 0x9a8a7a], [-22, 19, STONE], [-15, 22, 0x9a8a7a], [-8, 19, STONE], [-22, 8, 0x9a8a7a]]) { place(hut(c), x, z, Math.random() * 0.4); addObs(x, z, 3.4, 3.4); }

  // ================= Llamas: the caravan that carries the ore =================
  const lls = [];
  [[16, 9, 0x6b4423], [18, 10.4, 0xe8dcc0], [20, 9.2, 0x3a2a1a], [15, 11.2, 0xe8dcc0]].forEach(([x, z, c], i) => { const l = llama(c); place(l, x, z, -Math.PI / 2 + i * 0.1); lls.push(l); addObs(x, z, 1, 1.4); });
  updaters.push(() => { const t = performance.now() / 1000; lls.forEach((l, i) => { l.children[2].rotation.x = Math.sin(t * 1.4 + i) * 0.15; }); });
  addClouds(scene, updaters, 4);
  const portal = addPortal(scene, updaters, 0, 25.5);
  return { obstacles, updaters, portal, groundY: () => 0, portalPos: [0, 25.5] };
}
