// Blocky Agra, 1648 CE: the Taj Mahal, just finished, behind its great gate and charbagh garden; the red sandstone
// Agra Fort with the white marble Hall of Public Audience; the new Jama Masjid; the Yamuna river; elephants and a bazaar.
import * as THREE from 'three';
import { createWorld, addPortal, addClouds, addWater, dome, onionDome, cypress, palm, stall, tentPavilion, flatHouse, box, mat } from './common.js';
import { elephant } from './angkor-world.js';

const RED = 0xb0503a, RED2 = 0xc0644a, MARBLE = 0xf6f2ea, INLAY = 0x2a6a5a, GOLD = 0xd4a017;

function chhatri(r = 0.8, col = MARBLE) { // small domed kiosk
  const g = new THREE.Group();
  for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) g.add(box(0.12, 1, 0.12, col, x * r * 0.7, 0.5, z * r * 0.7));
  g.add(box(r * 1.8, 0.15, r * 1.8, col, 0, 1.05, 0));
  const d = onionDome(r * 0.8, col, 1.1); g.add(d);
  return g;
}
function mughalMinaret(h, col = MARBLE) {
  const g = new THREE.Group();
  const s = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.55, h, 12), mat(col)); s.position.y = h / 2; g.add(s);
  for (const f of [0.35, 0.65, 0.92]) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.6, 0.2, 12), mat(col)); b.position.y = h * f; g.add(b); }
  const c = chhatri(0.6, col); c.position.y = h; g.add(c);
  g.traverse(m => { if (m.isMesh) m.castShadow = true; });
  return g;
}
function iwan(w, h, d, col, arch = 0x2a2a34) {
  const g = new THREE.Group(); g.add(box(w, h, d, col, 0, h / 2, 0));
  g.add(box(w * 0.42, h * 0.62, 0.1, arch, 0, h * 0.34, d / 2 + 0.02));
  const ap = new THREE.Mesh(new THREE.ConeGeometry(w * 0.21, h * 0.2, 4, 1), mat(arch)); ap.rotation.y = Math.PI / 4; ap.scale.z = 0.08; ap.position.set(0, h * 0.75, d / 2 + 0.03); g.add(ap);
  g.add(box(w + 0.1, 0.15, d + 0.1, MARBLE, 0, h - 0.6, 0)); // inlaid band
  return g;
}

export function buildAgra(scene, lowGfx = false) {
  const W = createWorld(scene, { lowGfx, sky: 0xa8d0ee, fog: 0xe0e4d8, ground: ['#b8a878', '#c2b282', '#ae9e6e'], paving: ['#d8b898', '#e2c2a2', '#cca88a'], sunPos: [10, 38, 12], hemiGround: 0x8a7a4a });
  const { obstacles, updaters, addObs, addRect, place, pave, shadowAll } = W;
  pave(0, 6, 4, 40); pave(-4, 3, 34, 3.4); pave(14, -2, 3, 18);

  // ================= The Yamuna (north) =================
  addWater(scene, updaters, 0, -48, 160, 44, '#6a9aa0', 0.01);
  addRect(-80, 80, -80, -25.2);
  [[-14, -32, 0.3], [18, -36, -0.2]].forEach(([x, z, r]) => { const b = new THREE.Group(); b.add(box(1.4, 0.5, 5, 0x6b4423, 0, 0.25, 0)); b.add(box(1, 0.8, 1.6, 0xe8dcc0, 0, 0.8, 0.6)); place(b, x, z, r); });

  // ================= The Taj Mahal (north-east), its garden and gateway =================
  const taj = new THREE.Group();
  taj.add(box(16, 1.4, 16, MARBLE, 0, 0.7, 0)); // plinth
  const body = new THREE.Group();
  body.add(box(9, 6, 9, MARBLE, 0, 4.4, 0));
  for (const [x, z] of [[-4.5, -4.5], [4.5, -4.5], [-4.5, 4.5], [4.5, 4.5]]) { const c = box(2, 6, 2, MARBLE, x * 0.92, 4.4, z * 0.92); c.rotation.y = Math.PI / 4; body.add(c); }
  for (const [rx, rz, ry] of [[0, 4.52, 0], [0, -4.52, Math.PI], [4.52, 0, Math.PI / 2], [-4.52, 0, -Math.PI / 2]]) { const iw = iwan(3.4, 5.2, 0.2, MARBLE, 0x3a4a5a); iw.position.set(rx, 1.4, rz); iw.rotation.y = ry; body.add(iw); }
  body.add(box(9.3, 0.2, 9.3, INLAY, 0, 7.3, 0));
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.6, 1.6, 20), mat(MARBLE)); drum.position.y = 8.2; body.add(drum);
  const bd = onionDome(3.1, MARBLE, 9); body.add(bd);
  body.add(box(0.12, 2.2, 0.12, GOLD, 0, 15.9, 0));
  for (const [x, z] of [[-3, -3], [3, -3], [-3, 3], [3, 3]]) { const c = chhatri(1.1); c.position.set(x, 7.4, z); body.add(c); }
  taj.add(body);
  for (const [x, z] of [[-7.4, -7.4], [7.4, -7.4], [-7.4, 7.4], [7.4, 7.4]]) { const m = mughalMinaret(10); m.position.set(x, 1.4, z); taj.add(m); }
  shadowAll(taj); place(taj, 14, -16); addObs(14, -16, 16.2, 16.2);
  // the charbagh garden: four quarters split by water channels, with cypresses
  addWater(scene, updaters, 14, -1, 1.6, 12, '#4aa0c0', 0.01); addRect(13.1, 14.9, -7, 5);
  addWater(scene, updaters, 14, -1, 16, 1.4, '#4aa0c0', 0.01); addRect(6, 13.1, -1.7, -0.3); addRect(14.9, 22, -1.7, -0.3);
  const pool = box(3.4, 0.3, 3.4, MARBLE, 14, 0.15, -1); scene.add(pool);
  for (const [x, z] of [[8, -6], [8, 4], [20, -6], [20, 4], [10.4, -6], [10.4, 4], [17.6, -6], [17.6, 4]]) { const c = cypress(4); place(c, x, z); addObs(x, z, 0.8, 0.8); }
  for (const [x, z] of [[9, -3.4], [19, -3.4], [9, 1.6], [19, 1.6]]) scene.add(box(4, 0.15, 3, 0x6a9a3a, x, 0.08, z));
  // the great gate (darwaza)
  const gate = new THREE.Group(); const gw = iwan(8, 7.6, 3, RED, 0x2a2a34); gate.add(gw);
  for (const x of [-3.4, -1.1, 1.1, 3.4]) { const c = chhatri(0.5, MARBLE); c.position.set(x, 7.6, 1.2); gate.add(c); }
  for (const x of [-4, 4]) { const t = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 8.6, 8), mat(RED)); t.position.set(x, 4.3, 1.5); gate.add(t); }
  shadowAll(gate); place(gate, 14, 8.6, Math.PI); addObs(11.4, 8.6, 3, 3.2); addObs(16.6, 8.6, 3, 3.2);
  for (const [x0, x1] of [[4, 10], [18, 24]]) { scene.add(box(x1 - x0, 3, 0.8, RED, (x0 + x1) / 2, 1.5, 8.6)); addRect(x0, x1, 8.1, 9.1); }
  for (const x of [4, 24]) { scene.add(box(0.8, 3, 17.6, RED, x, 1.5, -0.2)); addRect(x - 0.5, x + 0.5, -9, 9.1); }

  // ================= Agra Fort (west): red walls and the Diwan-i-Am =================
  const fort = new THREE.Group();
  for (const [x, z, w, d] of [[0, -6, 14, 1.4], [-7, 0, 1.4, 12], [7, -3.4, 1.4, 5.4], [-3.6, 6, 6.8, 1.4]]) fort.add(box(w, 4.6, d, RED, x, 2.3, z));
  for (const [x, z] of [[-7, -6], [7, -6], [-7, 6]]) { const t = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.6, 6, 10), mat(RED)); t.position.set(x, 3, z); fort.add(t); const c = chhatri(0.9, RED2); c.position.set(x, 6, z); fort.add(c); }
  for (let i = 0; i < 14; i++) fort.add(box(0.5, 0.6, 0.5, RED2, -6.5 + i, 4.9, -6.4)); // battlements
  // Diwan-i-Am: white marble hall with many arches
  const da = new THREE.Group(); da.add(box(7, 0.5, 4, MARBLE, 0, 0.25, 0)); for (let i = 0; i < 6; i++) for (const z of [-1.5, 1.5]) da.add(box(0.35, 2.6, 0.35, MARBLE, -3 + i * 1.2, 1.8, z)); da.add(box(7.4, 0.5, 4.4, MARBLE, 0, 3.3, 0));
  da.add(box(1.4, 0.8, 1, GOLD, 0, 1, -1.4)); // the throne niche
  da.position.set(0, 0, -1.6); fort.add(da);
  shadowAll(fort); place(fort, -16, -14);
  addRect(-23.7, -9.3, -20.7, -19.3); addRect(-23.7, -22.3, -20, -8); addRect(-9.7, -8.3, -20, -14.6); addRect(-23.4, -16.2, -8.7, -7.3); addObs(-16, -15.6, 7.6, 4.8);

  // ================= Jama Masjid (south-west, built 1648) =================
  const jm = new THREE.Group();
  jm.add(box(12, 4, 5, RED, 0, 2, 0));
  const jp = iwan(4, 6.4, 0.4, RED, 0x2a2a34); jp.position.z = 2.5; jm.add(jp);
  for (const x of [-4, 0, 4]) { const d = onionDome(x ? 1.5 : 2, MARBLE, 4); d.position.x = x; d.scale.y = 1.1; jm.add(d); for (let k = 0; k < 6; k++) jm.add(box(0.12, 0.8, 0.12, RED, x + Math.cos(k) * 0.8, 4.4 + k * 0.4, Math.sin(k) * 0.8)); } // zigzag stripes
  for (const x of [-6.4, 6.4]) { const m = mughalMinaret(7, RED2); m.position.set(x, 0, 2.4); jm.add(m); }
  shadowAll(jm); place(jm, -14, 16, Math.PI); addObs(-14, 16, 12.2, 5.2); addObs(-14, 13.4, 4.2, 0.8);

  // ================= Bazaar, houses, elephants and a noble's camp =================
  [[-4, -2], [4, 13], [-4, 9], [-4, 13], [4, 17.5], [-9, 2], [-13, 2]].forEach(([x, z], i) => { place(stall([0xa8281c, 0xd4a017, 0x2e6fb5, 0x2f8a4a, 0x7a2a8a, 0xe07a2a, 0x1f8a8a][i], [[0xd4a017, 0xa8281c], [0xf5f0e0, 0x2e6fb5], [0x8a5a2a, 0xe07a2a]][i % 3]), x, z, z > 2 || i > 4 ? (x > 0 ? -Math.PI / 2 : Math.PI / 2) : 0); addObs(x, z, i > 4 ? 2.4 : 1.4, i > 4 ? 1.3 : 2.4); });
  for (const [x, z, r] of [[-22, 4, Math.PI / 2], [-22, 22, Math.PI / 2], [6, 22, Math.PI], [12, 22, Math.PI], [20, 18, Math.PI], [24.6, 12, -Math.PI / 2], [-6, 22, 0]]) { const h = flatHouse(4, 3.4, 3, [0xd8b88a, 0xe0c8a0, 0xc8a07a][Math.abs(x) % 3], 0x8a4a2a); place(h, x, z, r); addObs(x, z, 4.4, 4.4); }
  const els = [];
  for (const [x, z, r] of [[-2.6, -8, 0.4], [-6.6, -9, -0.3]]) { const e = elephant(); e.scale.setScalar(1.1); place(e, x, z, r); addObs(x, z, 2.6, 3.6); els.push(e); }
  updaters.push(dt => els.forEach((e, i) => { e.rotation.z = Math.sin(performance.now() / 900 + i) * 0.02; }));
  for (const [x, z, c] of [[-20, 8.4, 0xa8281c], [-15, 8.6, 0xd4a017]]) { place(tentPavilion(c, 3.6, 3), x, z); addObs(x, z, 3.8, 3.2); }
  for (const [x, z] of [[-24, -4], [25.8, 2], [2.8, -12], [-2.8, 20], [2.8, 24], [-10, -4], [25.8, -6]]) { const p = palm(4.6); place(p, x, z); addObs(x, z, 0.6, 0.6); }
  addClouds(scene, updaters, 4);
  const portal = addPortal(scene, updaters, 0, 25.5);
  return { obstacles, updaters, portal, groundY: () => 0, portalPos: [0, 25.5] };
}
