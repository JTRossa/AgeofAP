// Blocky Shenzhen, January 1984: the Special Economic Zone four years old. A new electronics factory, the half-built
// International Trade Center tower going up "a floor every three days", tower cranes, the Shekou container wharf with
// a gantry crane and the famous "Time is money, efficiency is life" billboard, a fishing village that is disappearing,
// paddy fields, a noodle stall, and the skyline of Hong Kong across the river to the north.
import * as THREE from 'three';
import { createWorld, addPortal, addClouds, addWater, roundTree, box, mat } from './common.js';

const CONC = 0xd8d4cc, TILE = 0xe8e4dc, RED = 0xc8281c;

function towerCrane(scene, updaters, x, z, h, ph = 0) {
  const g = new THREE.Group();
  for (let i = 0; i < h; i += 1.5) { g.add(box(0.6, 1.4, 0.6, 0xe8b020, 0, i + 0.7, 0)); }
  const jib = new THREE.Group(); jib.add(box(12, 0.4, 0.4, 0xe8b020, 3, 0, 0)); jib.add(box(2, 1, 1, 0x5a5a60, -3.6, -0.3, 0));
  jib.add(box(0.8, 0.8, 0.8, 0x3a6ab8, 0, 0.6, 0));
  const hook = box(0.05, 3, 0.05, 0x2a2a2a, 6, -1.6, 0); jib.add(hook); jib.add(box(1.4, 0.4, 0.8, 0x8a8a90, 6, -3.2, 0));
  jib.position.y = h; g.add(jib); g.position.set(x, 0, z); scene.add(g);
  updaters.push((dt, t) => { jib.rotation.y = Math.sin(t * 0.15 + ph) * 1.2; });
}
function block(w, h, d, c, win = 0x5a7a9a, floors = 0) {
  const g = new THREE.Group(); g.add(box(w, h, d, c, 0, h / 2, 0));
  const n = floors || Math.floor(h / 1.6);
  for (let i = 0; i < n; i++) g.add(box(w + 0.04, 0.5, d + 0.04, win, 0, 1 + i * (h - 1) / n, 0));
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return g;
}

export function buildShenzhen(scene, lowGfx = false) {
  const W = createWorld(scene, { lowGfx, sky: 0xb8d0e0, fog: 0xd8dcd8, hemi: 0xfff8ee, hemiGround: 0x7a7a6a, sunI: 2.3, ground: ['#9a8a6a', '#a4946e', '#8e7e60'], paving: ['#c8c4bc', '#d4d0c8', '#bcb8b0'], sunPos: [-12, 32, 14] });
  const { obstacles, updaters, addObs, addRect, place, pave, shadowAll } = W;
  pave(0, 4, 6, 44); pave(0, -6, 56, 6);
  // ================= The river, and Hong Kong beyond it (north) =================
  addWater(scene, updaters, 0, -36, 140, 10, '#4a7a8a', 0.008); addRect(-70, 70, -41, -31);
  [[-30, 12, 0xd8dce0], [-24, 18, 0xc8ccd0], [-18, 10, 0xe0e0d8], [-10, 22, 0xb8c0c8], [-2, 14, 0xd0d4d8], [6, 26, 0xa8b4c0], [14, 16, 0xd8d8d0], [22, 20, 0xc0c8d0], [30, 12, 0xd8dce0]]
    .forEach(([x, h, c]) => place(block(5, h, 4, c, 0x6a8aa8), x, -46));
  // ================= The International Trade Center, rising (north-east) =================
  const itc = block(8, 16, 8, CONC, 0x4a6a8a, 10); for (let i = 0; i < 4; i++) itc.add(box(8.6, 0.12, 8.6, 0x8a8a8a, 0, 16 + i * 1.2, 0));
  for (const [sx, sz] of [[-4.2, -4.2], [4.2, -4.2], [-4.2, 4.2], [4.2, 4.2]]) itc.add(box(0.2, 21, 0.2, 0x6a6a6a, sx, 10.5, sz));
  shadowAll(itc); place(itc, 14, -20); addObs(14, -20, 9, 9);
  towerCrane(scene, updaters, 20, -14, 24, 0); towerCrane(scene, updaters, -14, -24, 18, 2);
  // ================= The electronics factory (west) =================
  const fac = new THREE.Group(); fac.add(box(14, 7, 10, TILE, 0, 3.5, 0)); fac.add(box(14.4, 0.4, 10.4, 0x9aa4ac, 0, 7.2, 0));
  for (let i = 0; i < 6; i++) fac.add(box(1.4, 1.6, 0.1, 0x6a8aa8, -5.5 + i * 2.2, 4.6, 5.02));
  fac.add(box(3, 3, 0.1, 0x3a4a5a, 0, 1.5, 5.02)); fac.add(box(6, 0.9, 0.12, RED, 0, 6.2, 5.04));
  shadowAll(fac); place(fac, -20, -6, Math.PI / 2); addObs(-20, -6, 10.4, 14.4);
  // dormitory for the workers
  place(block(6, 9, 5, 0xe0dcd0, 0x7a6a5a, 5), -22, 10, Math.PI / 2); addObs(-22, 10, 5.4, 6.4);
  // ================= Shekou wharf: containers and a gantry crane (east) =================
  addWater(scene, updaters, 32, 8, 14, 36, '#3a6a7a', 0.01); addRect(25, 40, -10, 26);
  const CC = [0xc8281c, 0x2a6ab8, 0xe8a020, 0x2f8a4a, 0xe8e8e8, 0x7a3a8a, 0x3a8a8a];
  let k = 0; for (let x = 0; x < 3; x++) for (let z = 0; z < 3; z++) for (let y = 0; y < (x + z) % 3 + 1; y++) { scene.add(box(1.8, 1.5, 4, CC[k++ % CC.length], 17 + x * 2.1, 0.75 + y * 1.55, 6 + z * 4.4)); }
  addObs(19.1, 10.4, 6.6, 13.4);
  const gan = new THREE.Group(); for (const dx of [-2.5, 2.5]) for (const dz of [-1.5, 1.5]) gan.add(box(0.4, 10, 0.4, 0x2a6ab8, dx, 5, dz));
  gan.add(box(14, 0.8, 3.4, 0x2a6ab8, 3, 10.2, 0)); gan.add(box(2.4, 1.6, 2, 0xe8e8e8, 4, 9.2, 0));
  shadowAll(gan); place(gan, 25, 2, Math.PI / 2); addObs(25, 2, 4, 6);
  const shipG = new THREE.Group(); shipG.add(box(5, 2, 18, 0x2a3a4a, 0, 1, 0)); shipG.add(box(4, 3, 3, 0xe8e8e8, 0, 3.5, 7));
  for (let i = 0; i < 6; i++) shipG.add(box(4, 1.4, 2.2, CC[i], 0, 2.7, -6 + i * 2.3)); place(shipG, 33, 4);
  // "Time is money, efficiency is life": the 1981 Shekou billboard
  const bb = new THREE.Group(); for (const dx of [-3, 3]) bb.add(box(0.3, 4, 0.3, 0x6a6a6a, dx, 2, 0)); bb.add(box(8, 2.2, 0.2, RED, 0, 4.8, 0)); bb.add(box(7, 0.3, 0.22, 0xf0e8d0, 0, 5.2, 0)); bb.add(box(7, 0.3, 0.22, 0xf0e8d0, 0, 4.5, 0));
  shadowAll(bb); place(bb, 14, -4, -Math.PI / 2); addObs(14, -4, 1, 8);
  // ================= The old fishing village (south-west) and paddy fields =================
  for (const [x, z] of [[-24, 20], [-18, 22]]) { const h = new THREE.Group(); h.add(box(4, 2.6, 3.4, 0xb8a888, 0, 1.3, 0)); const r = new THREE.Mesh(new THREE.ConeGeometry(3.2, 1.4, 4), mat(0x5a5a58)); r.rotation.y = Math.PI / 4; r.scale.set(1, 1, 0.85); r.position.y = 3.3; h.add(r); shadowAll(h); place(h, x, z); addObs(x, z, 4.2, 3.6); }
  addWater(scene, updaters, -12, 22, 6, 5, '#5a7a6a', 0.004); addRect(-15, -9, 19.5, 24.5);
  const boat = new THREE.Group(); boat.add(box(1.2, 0.5, 3.4, 0x6a4a2a, 0, 0.25, 0)); boat.add(box(1, 0.6, 1.2, 0x8a7a5a, 0, 0.8, 0.4)); place(boat, -12, 22, 0.4, 0.1);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) scene.add(box(3.6, 0.1, 3.6, (i + j) % 2 ? 0x7aa04a : 0x8ab05a, -30 + j * 4, 0.06, -20 + i * 4));
  // ================= Noodle stall (west of the road) and the reporter's stand (north) =================
  const st = new THREE.Group(); st.add(box(2.6, 0.9, 1.2, 0x8a6a4a, 0, 0.45, 0)); st.add(box(3, 0.1, 1.8, 0x3a8a8a, 0, 2.3, 0)); for (const dx of [-1.3, 1.3]) st.add(box(0.1, 2.3, 0.1, 0x6a6a6a, dx, 1.15, -0.8));
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.4, 0.6, 12), mat(0x8a8a8a, { metalness: 0.5 })); pot.position.set(-0.6, 1.2, 0); st.add(pot); shadowAll(st); place(st, -8, 10, Math.PI / 2); addObs(-8, 10, 1.6, 3);
  const stand = new THREE.Group(); stand.add(box(10, 0.8, 5, 0x9a9a9a, 0, 0.4, 0)); stand.add(box(8, 3, 0.3, RED, 0, 2.3, -2.2)); stand.add(box(6.6, 0.4, 0.32, 0xf0d060, 0, 2.9, -2.2)); stand.add(box(6.6, 0.4, 0.32, 0xf0d060, 0, 2.0, -2.2));
  shadowAll(stand); place(stand, 0, -21); addObs(0, -21, 10, 5);
  // a row of new workers' flats, and bicycles
  place(block(8, 12, 5, 0xe8e0d0, 0x8a8a7a, 7), 22, 20, -Math.PI / 2); addObs(22, 20, 5.4, 8.4);
  for (const [x, z, r] of [[5, 12, 0.2], [5.6, 13.2, 0.1], [-5, -9, 1.4], [-4.4, -10, 1.3]]) {
    const b = new THREE.Group(); for (const dz of [-0.55, 0.55]) { const w = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.05, 6, 16), mat(0x1b1b1b)); w.rotation.y = Math.PI / 2; w.position.set(0, 0.45, dz); b.add(w); } b.add(box(0.06, 0.06, 1.1, 0x2a2a2a, 0, 0.75, 0)); b.add(box(0.06, 0.6, 0.06, 0x2a2a2a, 0, 0.6, 0.2));
    b.rotation.y = r; b.position.set(x, 0, z); scene.add(b);
  }
  // a little truck heading for the wharf
  const truck = new THREE.Group(); truck.add(box(1.6, 1.4, 1.6, 0x2a6a3a, 0, 1, 1.6)); truck.add(box(1.8, 0.3, 4, 0x3a3a3a, 0, 0.4, 0)); truck.add(box(1.7, 1.5, 3, 0xc8281c, 0, 1.4, -0.5)); scene.add(truck);
  updaters.push((dt, t) => { const u = (t * 0.05) % 1; truck.position.set(3.2, 0, 22 - u * 44); });
  for (const [x, z] of [[-10, -12], [8, 4], [-30, 4], [-7, -15], [10, 22], [-28, -8], [-4, 26]]) { place(roundTree(1.4, 0x4a8a3a), x, z); addObs(x, z, 1, 1); }
  addClouds(scene, updaters, 5);
  const portal = addPortal(scene, updaters, 0, 25.5);
  return { obstacles, updaters, portal, groundY: () => 0, portalPos: [0, 25.5] };
}
