// Blocky Moscow, autumn 1698: the red brick Kremlin walls and towers, the Ivan the Great bell tower and the
// Cathedral of the Dormition, St Basil's on Red Square, the stone execution platform (Lobnoye Mesto),
// the German Quarter where Peter learned Western ways, wooden izbas, and the Moskva river.
import * as THREE from 'three';
import { createWorld, addPortal, addClouds, addWater, onionDome, stall, box, mat } from './common.js';

const BRICK = 0xa83a2a, WHITE = 0xeee8dc, GREEN = 0x2f7a4a, GOLD = 0xd4a017, LOG = 0x7a5a3a;

function tower(h = 9, w = 2.6, roofCol = GREEN) {
  const g = new THREE.Group(); g.add(box(w, h, w, BRICK, 0, h / 2, 0));
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; g.add(box(0.5, 0.8, 0.3, BRICK, Math.cos(a) * w / 2.2, h + 0.4, Math.sin(a) * w / 2.2)); }
  const r = new THREE.Mesh(new THREE.ConeGeometry(w * 0.72, h * 0.6, 4), mat(roofCol)); r.rotation.y = Math.PI / 4; r.position.y = h + h * 0.3 + 0.4; g.add(r);
  g.add(box(0.1, 1, 0.1, GOLD, 0, h + h * 0.6 + 0.9, 0));
  g.traverse(m => { if (m.isMesh) m.castShadow = true; });
  return g;
}
function kremlinWall(x0, z0, x1, z1, addRect) { // red wall with swallowtail merlons
  const len = Math.hypot(x1 - x0, z1 - z0), g = new THREE.Group();
  g.add(box(len, 4, 1.2, BRICK, 0, 2, 0));
  for (let i = 0; i < Math.floor(len / 1.1); i++) { const m = box(0.6, 0.9, 0.5, BRICK, -len / 2 + 0.55 + i * 1.1, 4.45, 0); g.add(m); }
  g.position.set((x0 + x1) / 2, 0, (z0 + z1) / 2); g.rotation.y = -Math.atan2(z1 - z0, x1 - x0);
  g.traverse(m => { if (m.isMesh) m.castShadow = true; });
  addRect(Math.min(x0, x1) - 0.7, Math.max(x0, x1) + 0.7, Math.min(z0, z1) - 0.7, Math.max(z0, z1) + 0.7);
  return g;
}
function izba(w = 3.4, d = 3, col = LOG) { // log house with a steep plank roof and carved window frames
  const g = new THREE.Group();
  for (let i = 0; i < 6; i++) { g.add(box(w, 0.36, 0.36, col, 0, 0.2 + i * 0.36, d / 2)); g.add(box(w, 0.36, 0.36, col, 0, 0.2 + i * 0.36, -d / 2)); g.add(box(0.36, 0.36, d, col, w / 2, 0.2 + i * 0.36, 0)); g.add(box(0.36, 0.36, d, col, -w / 2, 0.2 + i * 0.36, 0)); }
  for (const s of [-1, 1]) { const r = box(w + 0.6, 0.18, d * 0.62, 0x5a4a3a, 0, 2.95, s * d * 0.25); r.rotation.x = s * 0.75; g.add(r); }
  g.add(box(w + 0.2, 0.9, 0.2, col, 0, 2.6, d / 2)); g.add(box(w + 0.2, 0.9, 0.2, col, 0, 2.6, -d / 2));
  for (const x of [-w / 4, w / 4]) { g.add(box(0.7, 0.7, 0.05, 0x2a3a4a, x, 1.2, d / 2 + 0.2)); g.add(box(0.9, 0.12, 0.06, 0xe8dcc0, x, 1.6, d / 2 + 0.22)); }
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
  return g;
}
function churchDomes(n, cols, base = WHITE, w = 4, h = 4) {
  const g = new THREE.Group(); g.add(box(w, h, w, base, 0, h / 2, 0));
  const pos = n === 5 ? [[0, 0, 1.3], [-1.2, -1.2, 1], [1.2, -1.2, 1], [-1.2, 1.2, 1], [1.2, 1.2, 1]] : [[0, 0, 1.3]];
  pos.forEach(([x, z, s], i) => { const dr = new THREE.Mesh(new THREE.CylinderGeometry(0.45 * s, 0.45 * s, 1.2 * s, 12), mat(base)); dr.position.set(x, h + 0.6 * s, z); g.add(dr); const d = onionDome(0.6 * s, cols[i % cols.length], h + 1.2 * s); d.position.x = x; d.position.z = z; g.add(d); g.add(box(0.06, 0.8, 0.06, GOLD, x, h + 1.2 * s + 1.4 * s, z)); });
  g.traverse(m => { if (m.isMesh) m.castShadow = true; });
  return g;
}

export function buildMoscow(scene, lowGfx = false) {
  const W = createWorld(scene, { lowGfx, sky: 0xb8c8d8, fog: 0xd0d8e0, ground: ['#8a9a6a', '#94a474', '#7e8e5e'], paving: ['#a8a098', '#b4aca4', '#9c948c'], sunPos: [-10, 28, 16] });
  const { obstacles, updaters, addObs, addRect, place, pave, shadowAll } = W;
  pave(2, -8, 12, 26); pave(0, 9, 4, 6); pave(12, -2, 16, 3);

  // ================= The Kremlin (west): walls, towers, cathedral, bell tower =================
  scene.add(kremlinWall(-4.4, -22, -4.4, -11, addRect)); scene.add(kremlinWall(-4.4, -5, -4.4, 6, addRect));
  scene.add(kremlinWall(-27, 6, -4.4, 6, addRect)); scene.add(kremlinWall(-27, -22, -4.4, -22, addRect));
  for (const [x, z, h] of [[-4.4, -22, 9], [-4.4, 6, 8], [-27, 6, 7], [-16, 6, 7], [-16, -22, 7]]) { const t = tower(h); place(t, x, z); addObs(x, z, 2.8, 2.8); }
  const sp = tower(12, 3.2); place(sp, -4.4, -8); addObs(-4.4, -10.2, 3.2, 1.2); addObs(-4.4, -5.8, 3.2, 1.2); // Spassky gate tower (gate at its foot)
  const ivan = new THREE.Group(); for (let i = 0; i < 4; i++) { const s = 2.6 - i * 0.4; const t = new THREE.Mesh(new THREE.CylinderGeometry(s * 0.6, s * 0.65, 3.4, 8), mat(WHITE)); t.position.y = 1.7 + i * 3.4; ivan.add(t); }
  const id = onionDome(1.1, GOLD, 13.6); ivan.add(id); ivan.add(box(0.1, 1.6, 0.1, GOLD, 0, 16.8, 0));
  shadowAll(ivan); place(ivan, -14, -12); addObs(-14, -12, 3.4, 3.4);
  const dorm = churchDomes(5, [GOLD], WHITE, 6, 5); place(dorm, -19, -4); addObs(-19, -4, 6.2, 6.2);
  const pal = new THREE.Group(); pal.add(box(8, 4, 4, 0xe8d0a8, 0, 2, 0)); pal.add(box(8.4, 0.3, 4.4, BRICK, 0, 4.15, 0)); for (let i = 0; i < 5; i++) pal.add(box(0.8, 1.2, 0.1, 0x2a3a4a, -3 + i * 1.5, 2.4, 2.05));
  const pr = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 1, 1, 4, 1), mat(GREEN)); pr.rotation.y = Math.PI / 4; pr.scale.set(6.4, 1.6, 3.4); pr.position.y = 5.1; pal.add(pr);
  shadowAll(pal); place(pal, -12, -18); addObs(-12, -18, 8.2, 4.2);
  // cannon: the Tsar Cannon
  const tc = new THREE.Group(); const brl = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.1, 5, 16), mat(0x5a6a5a, { metalness: 0.5 })); brl.rotation.z = Math.PI / 2; brl.position.y = 1.4; tc.add(brl); for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 0.3, 14), mat(0x4a5a4a)); w.rotation.x = Math.PI / 2; w.position.set(1.4, 1, s * 1.1); tc.add(w); }
  shadowAll(tc); place(tc, -10, 1.6); addObs(-10, 1.6, 5.4, 2.6);

  // ================= Red Square: St Basil's, the execution platform, market =================
  const sb = new THREE.Group(); sb.add(box(7, 3, 7, BRICK, 0, 1.5, 0));
  const cols = [0xd8402a, 0x2f8a4a, 0x2e6fb5, GOLD, 0x2f8a4a, 0xd8402a, 0x2e6fb5, GOLD];
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, x = Math.cos(a) * 2.5, z = Math.sin(a) * 2.5, h = i % 2 ? 2.4 : 3.2; const dr = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.8, h, 8), mat(i % 2 ? WHITE : BRICK)); dr.position.set(x, 3 + h / 2, z); sb.add(dr); const d = onionDome(0.9, cols[i], 3 + h); d.position.x = x; d.position.z = z; d.scale.y = 1.25; sb.add(d); for (let k = 0; k < 6; k++) sb.add(box(0.08, 0.5, 0.08, i % 2 ? WHITE : 0xf5f0e0, x + Math.cos(k) * 0.82, 3.4 + h + k * 0.12, z + Math.sin(k) * 0.82)); }
  const ct = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.1, 6, 8), mat(BRICK)); ct.position.y = 6; sb.add(ct); const cc = new THREE.Mesh(new THREE.ConeGeometry(1.1, 3.4, 8), mat(0x2f8a4a)); cc.position.y = 10.7; sb.add(cc);
  const cd = onionDome(0.5, GOLD, 12.4); sb.add(cd); sb.add(box(0.08, 1, 0.08, GOLD, 0, 13.4, 0));
  shadowAll(sb); place(sb, 5, 5); addObs(5, 5, 7.6, 7.6);
  const lm = new THREE.Mesh(new THREE.CylinderGeometry(2, 2.1, 1, 20), mat(WHITE)); lm.position.set(5, 0.5, -3.4); lm.castShadow = true; scene.add(lm); addObs(5, -3.4, 4.2, 4.2); // Lobnoye Mesto
  [[0, -14], [4, -14], [8, -14], [0, -18], [8, -18]].forEach(([x, z], i) => { place(stall([0xa83a2a, 0x2e6fb5, GOLD, 0x2f8a4a, 0x7a2a8a][i], [[0x8a5a2a, 0xf5f0e0], [0xa8281c, 0x2e6fb5], [0x6b4423]][i % 3]), x, z, 0); addObs(x, z, 2.4, 1.3); });
  // the Kitai-gorod trading rows (east side of the square)
  const tr = new THREE.Group(); tr.add(box(4, 3, 20, 0xe0d0b0, 0, 1.5, 0)); for (let i = 0; i < 8; i++) tr.add(box(0.1, 1.8, 1.4, 0x5a3a22, -2.05, 1, -8.4 + i * 2.4)); const trr = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 1, 1, 4, 1), mat(GREEN)); trr.rotation.y = Math.PI / 4; trr.scale.set(3.4, 1.2, 15); trr.position.y = 3.6; tr.add(trr);
  shadowAll(tr); place(tr, 11.4, -13); addObs(11.4, -13, 4.2, 20.2);

  // ================= The German Quarter (east): Dutch-style brick houses, a tavern, a ship model =================
  for (const [x, z, c] of [[18, 3, 0xb85a3a], [22.6, 3, 0xd8c8a8], [18, 9.4, 0xc86a4a], [22.6, 9.4, 0xa85a3a], [24, -6, 0xb85a3a]]) {
    const h = new THREE.Group(); h.add(box(4, 4, 4, c, 0, 2, 0)); const gab = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 1, 1, 3, 1), mat(c)); gab.rotation.z = Math.PI / 2; gab.rotation.y = Math.PI / 2; gab.scale.set(2.8, 4, 2.2); gab.position.y = 4.8; h.add(gab);
    for (const x of [-1, 1]) for (const y of [1.2, 2.8]) h.add(box(0.7, 0.9, 0.05, 0xe8f0f8, x, y, 2.03));
    shadowAll(h); place(h, x, z, Math.PI); addObs(x, z, 4.2, 4.2);
  }
  const ship = new THREE.Group(); ship.add(box(1.4, 1, 5, 0x5a3a22, 0, 0.9, 0)); ship.add(box(0.12, 4, 0.12, 0x3a2a1a, 0, 3, 0)); ship.add(box(0.06, 2, 2, 0xf2ede0, 0, 3.2, 0)); ship.add(box(0.4, 0.4, 0.4, 0xa8281c, 0, 5.2, 0));
  shadowAll(ship); place(ship, 20, -2, Math.PI / 2); addObs(20, -2, 1.6, 5.2); // the little boat Peter learned to sail on

  // ================= Wooden Moscow, the Moskva river and a bridge =================
  for (const [x, z, r] of [[-22, 10, 0], [-16, 10.4, 0], [-10, 9.8, 0], [-22, 20, Math.PI], [-14, 20, Math.PI], [12, 20, Math.PI], [18, 20.6, Math.PI], [24, 19.6, Math.PI], [24.4, -20, 0], [18, -22, 0]]) { place(izba(), x, z, r); addObs(x, z, 3.8, 3.4); }
  addWater(scene, updaters, 0, 14, 80, 4, '#5a7a8a', 0.015);
  addRect(-60, -2.2, 12, 16); addRect(2.2, 60, 12, 16);
  const BR = { z0: 11.6, z1: 16.4, h: 0.7 };
  const brg = new THREE.Group(); for (let k = 0; k < 12; k++) { const t = (k + 0.5) / 12, y = Math.sin(t * Math.PI) * BR.h; brg.add(box(4.4, 0.25, 0.42, LOG, 0, y + 0.1, -2.4 + t * 4.8)); }
  for (const s of [-1, 1]) brg.add(box(0.2, 0.9, 4.8, LOG, s * 2.1, 0.9, 0));
  shadowAll(brg); place(brg, 0, 14);
  for (const [x, z] of [[-24, 0], [-20, -16], [26, 6.8], [-6, 22.4], [6, 22.4], [14, -24], [-24, 24]]) { const t = new THREE.Group(); const tr2 = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.22, 2.4, 8), mat(0xe8e8e0)); tr2.position.y = 1.2; t.add(tr2); const f = new THREE.Mesh(new THREE.SphereGeometry(1.2, 10, 8), mat(0xd8a03a)); f.position.y = 3; f.scale.y = 1.3; t.add(f); shadowAll(t); place(t, x, z); addObs(x, z, 0.8, 0.8); } // autumn birches
  addClouds(scene, updaters, 8);
  const portal = addPortal(scene, updaters, 0, 25.5);
  const groundY = (x, z) => (x > -2.2 && x < 2.2 && z > BR.z0 && z < BR.z1 ? Math.sin((z - BR.z0) / (BR.z1 - BR.z0) * Math.PI) * BR.h + 0.2 : 0);
  return { obstacles, updaters, portal, groundY, portalPos: [0, 25.5] };
}
