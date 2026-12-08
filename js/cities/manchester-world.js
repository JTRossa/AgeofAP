// Blocky Manchester, 1842: towering brick cotton mills with smoking chimneys along the canal (north), the
// Liverpool Road railway station with a steam locomotive (east), a warehouse, the classical Royal Exchange (west),
// rows of back-to-back terraces in a slum like Little Ireland (south-west), and a Chartist platform in the square.
import * as THREE from 'three';
import { createWorld, addPortal, addClouds, addWater, stall, box, mat } from './common.js';

const BRICK = 0x8a3a2a, BRICK2 = 0x7a3222, SOOT = 0x3a3a3a, STONE = 0xc8c0b0, SLATE = 0x3a3e46;

function mill(w = 14, d = 7, floors = 6) {
  const g = new THREE.Group(); const h = floors * 2.2;
  g.add(box(w, h, d, BRICK, 0, h / 2, 0));
  for (let f = 0; f < floors; f++) for (let i = 0; i < Math.floor(w / 1.4); i++) g.add(box(0.8, 1.3, 0.08, 0x2a3a4a, -w / 2 + 0.9 + i * 1.4, 1.2 + f * 2.2, d / 2 + 0.04));
  g.add(box(w + 0.3, 0.6, d + 0.3, SLATE, 0, h + 0.3, 0));
  g.add(box(2, 3, 2, BRICK2, w / 2 - 1.5, h + 1.5, 0)); // stair tower
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return g;
}
function chimney(h = 22) {
  const g = new THREE.Group(); const c = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.4, h, 10), mat(BRICK2)); c.position.y = h / 2; g.add(c);
  const top = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 0.6, 10), mat(SOOT)); top.position.y = h; g.add(top); return g;
}
function terrace(n = 4) {
  const g = new THREE.Group();
  for (let i = 0; i < n; i++) {
    const x = -n * 1.5 + 1.5 + i * 3; g.add(box(3, 4.6, 4, i % 2 ? BRICK : BRICK2, x, 2.3, 0));
    g.add(box(0.8, 1.6, 0.08, 0x2a2a2a, x - 0.6, 0.8, 2.04)); g.add(box(0.8, 0.9, 0.08, 0x2a3a4a, x + 0.6, 1.4, 2.04)); g.add(box(0.8, 0.9, 0.08, 0x2a3a4a, x, 3.6, 2.04));
    g.add(box(0.5, 1, 0.5, BRICK2, x, 5.4, 0));
  }
  const r = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 1, 1, 4, 1), mat(SLATE)); r.rotation.y = Math.PI / 4; r.scale.set(n * 2.2, 1.2, 2.9); r.position.y = 5.2; g.add(r);
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return g;
}
function locomotive() {
  const g = new THREE.Group(); g.add(box(1.8, 0.3, 6, 0x2a2a2a, 0, 0.6, 0));
  const b = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 3.4, 14), mat(0x2a5a3a)); b.rotation.x = Math.PI / 2; b.position.set(0, 1.6, 0.8); g.add(b);
  g.add(box(1.8, 2, 1.6, 0x2a5a3a, 0, 1.8, -1.8)); g.add(box(2, 0.2, 1.8, SOOT, 0, 2.9, -1.8));
  const fun = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.35, 1.6, 10), mat(SOOT)); fun.position.set(0, 3, 2.2); g.add(fun);
  for (const z of [-1.8, 0.4, 2]) for (const x of [-0.95, 0.95]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.15, 14), mat(0xa8281c)); w.rotation.z = Math.PI / 2; w.position.set(x, 0.6, z); g.add(w); }
  g.traverse(m => { if (m.isMesh) m.castShadow = true; }); return g;
}

export function buildManchester(scene, lowGfx = false) {
  const W = createWorld(scene, { lowGfx, sky: 0x9aa0a8, fog: 0xa8a8a8, ground: ['#6a6a5a', '#727262', '#626252'], paving: ['#8a8478', '#948e82', '#807a6e'], sunPos: [8, 30, 12] });
  const { obstacles, updaters, addObs, addRect, place, pave, shadowAll } = W;
  pave(0, 0, 50, 46);

  // ================= The canal and the mills (north) =================
  addWater(scene, updaters, 0, -40, 160, 30, '#4a5a50', 0.006); addRect(-90, 90, -80, -22.6);
  scene.add(box(60, 0.6, 1.2, 0x6a645a, 0, 0.3, -22));
  const nb = new THREE.Group(); nb.add(box(1.8, 0.9, 12, 0x2a4a2a, 0, 0.2, 0)); nb.add(box(1.6, 0.6, 3, 0xa8281c, 0, 0.9, -3)); nb.add(box(1.4, 0.8, 5, 0xe8dcc0, 0, 0.9, 2)); nb.rotation.y = Math.PI / 2; nb.position.set(-6, 0, -26); scene.add(nb);
  for (const [x, z, w, f] of [[-14, -15, 16, 6], [10, -15, 14, 7]]) { place(mill(w, 7, f), x, z); addObs(x, z, w + 0.4, 7.4); }
  const smokes = [];
  for (const [x, z, h] of [[-24, -14, 24], [1, -16, 26], [24, -20, 22]]) { place(chimney(h), x, z); addObs(x, z, 2.8, 2.8);
    const col = new THREE.Group(); for (let i = 0; i < 6; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(1.2 + i * 0.6, 8, 6), new THREE.MeshLambertMaterial({ color: 0x2a2a2a, transparent: true, opacity: 0.6 - i * 0.08 })); s.position.set(i * 1.2, h + 1 + i * 2, 0); col.add(s); } col.position.set(x, 0, z); scene.add(col); smokes.push(col); }
  updaters.push(dt => smokes.forEach((s, i) => { s.rotation.y += dt * 0.06; }));

  // ================= The railway and Liverpool Road station (east) =================
  for (let i = 0; i < 26; i++) scene.add(box(2.6, 0.12, 0.4, 0x4a3a2a, 22, 0.06, -20 + i * 1.8));
  for (const x of [21.2, 22.8]) scene.add(box(0.12, 0.2, 48, 0x8a8a90, x, 0.16, 2));
  const loco = locomotive(); place(loco, 22, 4); addObs(22, 4, 2.4, 6.4);
  for (let i = 0; i < 2; i++) { const car = new THREE.Group(); car.add(box(1.9, 1.8, 4, 0x6a2a2a, 0, 1.5, 0)); car.add(box(2.1, 0.2, 4.2, SOOT, 0, 2.5, 0)); place(car, 22, -1.2 - i * 4.6); addObs(22, -1.2 - i * 4.6, 2.2, 4.4); }
  const st = new THREE.Group(); st.add(box(4, 5, 12, STONE, 0, 2.5, 0)); for (let i = 0; i < 5; i++) st.add(box(0.1, 1.6, 0.9, 0x2a3a4a, -2.05, 2.5, -4.4 + i * 2.2));
  shadowAll(st); place(st, 17.6, 14); addObs(17.6, 14, 4.2, 12.2);

  // ================= The warehouse (east of the square) =================
  const wh = mill(8, 6, 4); place(wh, 12, 2, -Math.PI / 2); addObs(12, 2, 6.4, 8.4);
  for (let i = 0; i < 6; i++) scene.add(box(1, 0.8, 0.8, 0xe8dcc0, 8.2, 0.4 + Math.floor(i / 3) * 0.8, -1 + (i % 3) * 1)); addObs(8.2, 0, 1.2, 3.2);

  // ================= The Royal Exchange (west) =================
  const ex = new THREE.Group(); ex.add(box(12, 7, 7, STONE, 0, 3.5, 0)); ex.add(box(12.6, 1, 7.6, 0xb8b0a0, 0, 7.5, 0));
  for (let i = 0; i < 6; i++) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.4, 6, 10), mat(0xe0d8c8)); c.position.set(-5 + i * 2, 3, 4); ex.add(c); }
  ex.add(box(12, 0.6, 1.2, 0xd0c8b8, 0, 6.3, 4)); const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 1, 1, 3, 1), mat(0xd0c8b8)); ped.rotation.z = Math.PI / 2; ped.rotation.y = Math.PI / 2; ped.scale.set(1.6, 12, 1.2); ped.position.set(0, 7.4, 4); ex.add(ped);
  shadowAll(ex); place(ex, -16, 0, Math.PI / 2); addObs(-16, 0, 9.2, 12.6);

  // ================= Back-to-back terraces (south-west and south-east) =================
  for (const [x, z, n, r] of [[-15, 12, 4, 0], [-15, 20, 4, Math.PI], [12, 22, 3, Math.PI], [-24, 16.4, 2, Math.PI / 2]]) { place(terrace(n), x, z, r); const rot = Math.abs(r) > 1 && Math.abs(r) < 2; addObs(x, z, rot ? 4.2 : n * 3 + 0.2, rot ? n * 3 + 0.2 : 4.2); }
  scene.add(box(0.4, 0.2, 5, 0x3a3a2a, -8, 0.1, 16)); // open drain
  for (const [x, z] of [[-6, 21], [-10, 7.6]]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 3.4, 8), mat(0x2a2a2a)); p.position.set(x, 1.7, z); scene.add(p); const l = box(0.6, 0.6, 0.6, 0xf2d16b, x, 3.4, z); scene.add(l); addObs(x, z, 0.5, 0.5); } // gas lamps

  // ================= The Chartist platform and the market =================
  const pl = new THREE.Group(); pl.add(box(4, 1, 3, 0x6b4423, 0, 0.5, 0)); pl.add(box(0.1, 3.4, 0.1, 0x3a2a1a, 1.6, 2.2, -1.2)); pl.add(box(1.8, 1, 0.04, 0x2f6a3a, 2.5, 3.4, -1.2));
  shadowAll(pl); place(pl, 3, 9); addObs(3, 9, 4.2, 3.2);
  [[-6, -6], [-2, -8]].forEach(([x, z], i) => { place(stall([0x6a4a2a, 0x3a4a6a][i], [[0xe8dcc0, 0x8a5a2a], [0xd4a017, 0x6a6a6a]][i]), x, z); addObs(x, z, 2.4, 1.3); });
  addClouds(scene, updaters, 6);
  const portal = addPortal(scene, updaters, 0, 25.5);
  return { obstacles, updaters, portal, groundY: () => 0, portalPos: [0, 25.5] };
}
