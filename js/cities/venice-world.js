// Blocky Venice, 1348 CE: a merchant republic on the lagoon. The Grand Canal and the wooden Rialto bridge,
// St Mark's Basilica, the Doge's Palace, the Campanile, the Arsenal shipyard, gondolas and trading galleys.
import * as THREE from 'three';
import { createWorld, addPortal, addClouds, addWater, dome, stall, box, mat } from './common.js';
import { galley } from './constantinople-world.js';

const BRICK = 0xb8604a, PINK = 0xe8b8a8, ISTRIA = 0xf0ece0, OCHRE = 0xd8a85a, GOLD = 0xd4a017;

function palazzo(w, d, h, color, arches = false) {
  const g = new THREE.Group();
  g.add(box(w, h, d, color, 0, h / 2, 0));
  const nA = Math.max(2, Math.floor(w / 1.1));
  for (let f = 0; f < Math.floor(h / 1.6); f++) for (let i = 0; i < nA; i++) {
    const x = -w / 2 + (i + 0.5) * w / nA;
    g.add(box(0.5, 0.9, 0.08, 0x2a2a34, x, 0.9 + f * 1.6, d / 2 + 0.02));
    if (arches) { const a = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.08, 10, 1, false, 0, Math.PI), mat(ISTRIA)); a.rotation.x = Math.PI / 2; a.rotation.z = Math.PI / 2; a.position.set(x, 1.35 + f * 1.6, d / 2 + 0.03); g.add(a); }
  }
  g.add(box(w + 0.2, 0.25, d + 0.2, ISTRIA, 0, h, 0));
  g.add(box(w * 0.8, 0.6, d * 0.8, 0xa8402a, 0, h + 0.4, 0)); // tiled roof
  for (const x of [-w / 3, w / 3]) { const ch = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.15, 0.9, 8), mat(BRICK)); ch.position.set(x, h + 1, 0); g.add(ch); } // funnel chimneys
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
  return g;
}
function gondola(c = 0x1b1b1b) {
  const g = new THREE.Group(); g.add(box(0.8, 0.35, 4.4, c, 0, 0.2, 0));
  const p1 = box(0.12, 0.7, 0.3, c, 0, 0.5, 2.3); p1.rotation.x = -0.5; g.add(p1); g.add(box(0.3, 0.5, 0.1, 0xc8ccd4, 0, 0.7, -2.3)); return g;
}

export function buildVenice(scene, lowGfx = false) {
  const W = createWorld(scene, { lowGfx, sky: 0xa8cce8, fog: 0xd0e0ea, ground: ['#c8b8a0', '#d2c2aa', '#bcac94'], paving: ['#d8ccb8', '#e2d6c2', '#cabea8'], sunPos: [-12, 34, 14] });
  const { obstacles, updaters, addObs, addRect, place, pave, shadowAll } = W;
  pave(10, 13, 14, 10); // Piazza San Marco

  // ================= Water: the lagoon (west), the Grand Canal (east-west) and a side canal =================
  addWater(scene, updaters, -50, 0, 50, 160, '#4f8fa0', 0.01);
  addRect(-60, -23, -80, 80);
  addWater(scene, updaters, 2, -2, 50, 4, '#4f8fa0', 0.02);
  addRect(-23, -1.6, -4, 0); addRect(1.6, 12.4, -4, 0); addRect(15.6, 28, -4, 0);
  addWater(scene, updaters, -10, 12, 3, 28, '#4f8fa0', 0.015);
  addRect(-11.5, -8.5, 0, 6.4); addRect(-11.5, -8.5, 9.6, 16.4); addRect(-11.5, -8.5, 19.6, 28);
  // bridges (walkable, arched: see groundY)
  const BR = [{ x0: -1.6, x1: 1.6, z0: -4.3, z1: 0.3, axis: 'z', h: 1.2 }, { x0: 12.4, x1: 15.6, z0: -4.3, z1: 0.3, axis: 'z', h: 0.8 }, { x0: -11.8, x1: -8.2, z0: 6.4, z1: 9.6, axis: 'x', h: 0.7 }, { x0: -11.8, x1: -8.2, z0: 16.4, z1: 19.6, axis: 'x', h: 0.7 }];
  BR.forEach((b, i) => {
    const g = new THREE.Group(); const len = b.axis === 'z' ? b.z1 - b.z0 : b.x1 - b.x0, wid = b.axis === 'z' ? b.x1 - b.x0 : b.z1 - b.z0;
    for (let k = 0; k < 10; k++) { const t = (k + 0.5) / 10, y = Math.sin(t * Math.PI) * b.h; const s = box(b.axis === 'z' ? wid : len / 10 + 0.02, 0.25, b.axis === 'z' ? len / 10 + 0.02 : wid, i === 0 ? 0x8a6a42 : ISTRIA, 0, y + 0.1, 0); if (b.axis === 'z') s.position.z = -len / 2 + t * len; else s.position.x = -len / 2 + t * len; g.add(s); }
    if (i === 0) { for (const s of [-1, 1]) { const shop = box(0.5, 1, len * 0.6, 0x6b4423, s * (wid / 2 - 0.25), b.h + 0.6, 0); g.add(shop); } } // shops on the wooden Rialto
    shadowAll(g); place(g, (b.x0 + b.x1) / 2, (b.z0 + b.z1) / 2);
  });
  if (BR[0]) { addRect(-1.6, -1.2, -4.3, 0.3); addRect(1.2, 1.6, -4.3, 0.3); }
  // gondolas, galleys and boats
  [[-5, -2, Math.PI / 2], [8, -2.4, Math.PI / 2], [20, -1.6, Math.PI / 2], [-10, 3, 0], [-9.6, 22, 0]].forEach(([x, z, r]) => { const gd = gondola(); place(gd, x, z, r); });
  [[-30, -12, 0.2], [-34, 4, -0.1], [-30, 18, 0.3]].forEach(([x, z, r]) => { const gl = galley(0xa8281c, GOLD); gl.scale.setScalar(1.3); place(gl, x, z, r); });
  // a boat of the health officers, rowing toward the burial islands
  const bt = new THREE.Group(); bt.add(box(1.4, 0.5, 4.6, 0x3a2a1a, 0, 0.25, 0)); bt.add(box(1.1, 0.5, 2.4, 0x4a4a44, 0, 0.7, 0)); bt.position.set(-40, 0, -26); scene.add(bt);
  updaters.push(dt => { bt.position.z += dt * 0.6; if (bt.position.z > 30) bt.position.z = -30; });

  // ================= Piazza San Marco: the Basilica, the Campanile and the Doge's Palace =================
  const sm = new THREE.Group();
  sm.add(box(12, 5, 8, ISTRIA, 0, 2.5, 0));
  for (let i = 0; i < 5; i++) { const a = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 0.3, 14, 1, false, 0, Math.PI), mat(i % 2 ? 0x2f6fa8 : GOLD, { roughness: 0.4 })); a.rotation.x = Math.PI / 2; a.rotation.z = Math.PI / 2; a.position.set(-4.8 + i * 2.4, 4.2, 4.05); sm.add(a); sm.add(box(1.6, 3.2, 0.3, 0x3a2a24, -4.8 + i * 2.4, 1.6, 4.05)); }
  for (const [x, z, r] of [[0, 0, 2.2], [-3.6, 0, 1.5], [3.6, 0, 1.5], [0, -2.8, 1.5], [0, 2.6, 1.5]]) { const d = dome(r, 0x7a8a8a, 5); d.position.x = x; d.position.z = z; d.scale.y = 1.4; sm.add(d); sm.add(box(0.1, 0.9, 0.1, GOLD, x, 5 + r * 1.4 + 0.4, z)); }
  shadowAll(sm); place(sm, 10, 4.5); addObs(10, 4.5, 12.2, 8.2);
  const cp = new THREE.Group(); cp.add(box(2, 10, 2, BRICK, 0, 5, 0)); cp.add(box(2.3, 1.6, 2.3, ISTRIA, 0, 10.8, 0)); const sp = new THREE.Mesh(new THREE.ConeGeometry(1.4, 3.4, 4), mat(0x4a8a6a)); sp.rotation.y = Math.PI / 4; sp.position.y = 13.3; cp.add(sp); cp.add(box(0.2, 0.9, 0.5, GOLD, 0, 15.3, 0));
  shadowAll(cp); place(cp, 3, 11); addObs(3, 11, 2.2, 2.2);
  const dp = new THREE.Group();
  dp.add(box(5, 6.6, 14, PINK, 0, 3.3, 0));
  for (let i = 0; i < 9; i++) { dp.add(box(5.2, 0.15, 0.4, ISTRIA, 0, 0.1, -6.4 + i * 1.6)); dp.add(box(0.3, 2.2, 0.3, ISTRIA, -2.6, 1.1, -6.4 + i * 1.6)); dp.add(box(0.2, 1.4, 0.2, ISTRIA, -2.6, 3, -6.6 + i * 1.6)); }
  dp.add(box(0.1, 2.2, 14, 0x3a2a24, -2.45, 1.1, 0)); // the open loggia
  for (let i = 0; i < 6; i++) dp.add(box(0.1, 1.2, 0.8, 0x2a2a34, -2.55, 5, -5 + i * 2));
  dp.add(box(5.4, 0.4, 14.4, ISTRIA, 0, 6.8, 0));
  shadowAll(dp); place(dp, 20, 13); addObs(20, 13, 5.2, 14.2);
  // the two columns of St Mark and St Theodore
  for (const [x, top] of [[14, 'lion'], [17.4, 'saint']]) { scene.add(box(0.8, 7, 0.8, 0x9a8a8a, x, 3.5, 21.6)); scene.add(box(1.4, 0.8, 1, top === 'lion' ? GOLD : ISTRIA, x, 7.4, 21.6)); addObs(x, 21.6, 1, 1); }

  // ================= Rialto market (north of the Grand Canal) and the German merchants' fondaco =================
  [[-4, -7], [4, -7], [-4, -11], [4, -11], [8, -7]].forEach(([x, z], i) => { place(stall([0xa8281c, 0x2e6fb5, GOLD, 0x2f8a4a, 0x7a2a8a][i], [[0xd4a017, 0x2a1a10], [0xf5f0e0, 0xa8281c], [0x8a5a2a]][i % 3]), x, z, x < 0 ? Math.PI / 2 : -Math.PI / 2); addObs(x, z, 1.4, 2.4); });
  const fon = palazzo(9, 6, 6, OCHRE); place(fon, -14, -9); addObs(-14, -9, 9.2, 6.2);
  for (let i = 0; i < 6; i++) scene.add(box(0.8, 0.6, 0.7, i % 2 ? 0xc8b08a : 0x8a5a2a, -18 + (i % 3) * 0.9, 0.3 + Math.floor(i / 3) * 0.6, -5.2)); addObs(-17.1, -5.2, 2.8, 0.8);

  // ================= The Arsenal (north-east): galleys under construction =================
  const ars = new THREE.Group();
  for (const [x, z, w, d] of [[0, -5, 14, 0.8], [-7, 0, 0.8, 10], [7, 0, 0.8, 10]]) ars.add(box(w, 4, d, BRICK, x, 2, z));
  for (const s of [-1, 1]) { const t = box(2, 6, 2, BRICK, s * 2.4, 3, 5); ars.add(t); ars.add(box(2.2, 0.4, 2.2, ISTRIA, s * 2.4, 6.2, 5)); }
  for (const x of [-3.6, 0, 3.6]) { const gl = galley(0xe8dcc0, GOLD); gl.position.set(x, 0, -0.6); ars.add(gl); for (let k = 0; k < 4; k++) ars.add(box(0.15, 4, 0.15, 0x6b4423, x + (k % 2 ? 1 : -1), 2, -3 + (k > 1 ? 4 : 0))); }
  shadowAll(ars); place(ars, 17, -17); addObs(17, -22, 14.2, 1); addObs(10, -17, 1, 10.2); addObs(24, -17, 1, 10.2); addObs(17, -17.6, 12, 7);

  // ================= Palazzi along the canals and streets =================
  for (const [x, z, w, d, h, c, r] of [[-17, 6, 6, 5, 5, PINK, Math.PI / 2], [-17, 14, 6, 4, 6, OCHRE, Math.PI / 2], [-17, 22, 6, 4, 5, BRICK, Math.PI / 2], [-4, 6, 6, 4, 5, OCHRE, 0], [-4, 13, 5, 4, 6, PINK, 0], [-4.4, 21, 5, 4, 5, ISTRIA, 0], [-18, -18, 7, 5, 6, PINK, 0], [-6, -18, 6, 5, 7, BRICK, 0], [-14, -20.5, 5, 4, 5, OCHRE, 0], [24, 3, 4, 6, 6, OCHRE, -Math.PI / 2], [25, 23, 4, 5, 5, PINK, Math.PI]]) {
    place(palazzo(w, d, h, c), x, z, r); const rot = Math.abs(r) % Math.PI > 1; addObs(x, z, rot ? d + 0.2 : w + 0.2, rot ? w + 0.2 : d + 0.2);
  }
  // wells (vere da pozzo) in the squares
  for (const [x, z] of [[-14, 1.6], [0, 13], [-12, -14]]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 0.9, 12), mat(ISTRIA)); w.position.set(x, 0.45, z); w.castShadow = true; scene.add(w); addObs(x, z, 1.5, 1.5); }
  // the plague: shuttered doors marked with crosses near the canal
  for (const [x, z] of [[-6.55, 13], [-6.95, 21]]) { scene.add(box(0.1, 0.8, 0.12, 0xa8281c, x, 1.4, z)); scene.add(box(0.1, 0.12, 0.6, 0xa8281c, x, 1.55, z)); }

  addClouds(scene, updaters, 6);
  const portal = addPortal(scene, updaters, 0, 25.5);
  const groundY = (x, z) => {
    for (const b of BR) if (x >= b.x0 && x <= b.x1 && z >= b.z0 && z <= b.z1) { const t = b.axis === 'z' ? (z - b.z0) / (b.z1 - b.z0) : (x - b.x0) / (b.x1 - b.x0); return Math.sin(t * Math.PI) * b.h + 0.2; }
    return 0;
  };
  return { obstacles, updaters, portal, groundY, portalPos: [0, 25.5] };
}
