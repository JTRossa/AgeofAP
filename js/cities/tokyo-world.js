// Blocky Tokyo, October 1872: Shinbashi Station (stone-faced, Western style) on the new railway to Yokohama along the
// north, with a steam train that comes and goes; the first red-brick buildings of Ginza with colonnades; old wooden
// machiya shops; a samurai residence gate; rickshaws; new gas lamps; a telegraph line; and Mount Fuji far away.
import * as THREE from 'three';
import { createWorld, addPortal, addClouds, stall, roundTree, box, mat } from './common.js';

const STONE = 0xd8d2c4, BRICK = 0xa8482a, WOOD = 0x5a3a22, DARK = 0x2a2a2e, WHITE = 0xf0ebe0;

function machiya(w = 5, col = 0x6b4a2a) {
  const g = new THREE.Group(); g.add(box(w, 3.4, 4.4, col, 0, 1.7, 0));
  for (let i = 0; i < Math.floor(w / 0.5); i++) g.add(box(0.08, 2.2, 0.08, 0x3a2a1a, -w / 2 + 0.25 + i * 0.5, 1.3, 2.25)); // lattice
  const r = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 1, 1, 4, 1), mat(0x3a3a42)); r.rotation.y = Math.PI / 4; r.scale.set(w * 0.8, 1.3, 3.5); r.position.y = 4.0; g.add(r);
  g.add(box(w, 0.2, 0.9, 0x3a3a42, 0, 2.6, 2.6)); // eave
  g.add(box(1.2, 0.9, 0.05, 0x1f2a4a, w / 4, 2.0, 2.3)); // noren curtain
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return g;
}
function brickBlock(w = 8) {
  const g = new THREE.Group(); g.add(box(w, 5.4, 5, BRICK, 0, 2.7, 0)); g.add(box(w + 0.3, 0.3, 5.3, STONE, 0, 5.5, 0));
  for (let i = 0; i <= Math.floor(w / 2); i++) g.add(box(0.4, 2.6, 0.4, WHITE, -w / 2 + 0.3 + i * ((w - 0.6) / Math.floor(w / 2)), 1.3, 3)); // colonnade
  g.add(box(w, 0.3, 1.3, STONE, 0, 2.7, 2.9)); // balcony
  for (let i = 0; i < Math.floor(w / 2); i++) g.add(box(0.8, 1.2, 0.1, 0x2a3a4a, -w / 2 + 1.2 + i * 2, 4, 2.55));
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return g;
}
function gasLamp() { const g = new THREE.Group(); g.add(box(0.14, 3.2, 0.14, DARK, 0, 1.6, 0)); g.add(box(0.5, 0.6, 0.5, 0xf2e6b0, 0, 3.4, 0)); g.add(box(0.6, 0.12, 0.6, DARK, 0, 3.75, 0)); return g; }
export function rickshaw(col = 0x1b1b1b) {
  const g = new THREE.Group(); g.add(box(1, 0.6, 1, col, 0, 0.9, 0)); g.add(box(1, 1, 0.1, col, 0, 1.4, -0.45));
  for (const x of [-0.6, 0.6]) { const w = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.06, 6, 16), mat(0x6b4423)); w.rotation.y = Math.PI / 2; w.position.set(x, 0.6, 0); g.add(w); }
  for (const x of [-0.35, 0.35]) g.add(box(0.06, 0.06, 1.8, 0x6b4423, x, 0.8, 1.3));
  g.traverse(m => { if (m.isMesh) m.castShadow = true; }); return g;
}
function train() {
  const g = new THREE.Group();
  const boiler = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 3, 12), mat(0x1f3a1f)); boiler.rotation.z = Math.PI / 2; boiler.position.set(0.6, 1.4, 0); g.add(boiler);
  g.add(box(1.4, 1.9, 1.6, 0x1f3a1f, -1.4, 1.5, 0)); g.add(box(0.4, 1, 0.4, DARK, 1.6, 2.5, 0)); g.add(box(4.2, 0.4, 1.7, DARK, 0, 0.5, 0));
  for (let i = 1; i <= 3; i++) { g.add(box(4, 1.8, 1.8, [0x7a2a1a, 0x2a4a7a, 0x7a2a1a][i - 1], -i * 4.6, 1.4, 0)); g.add(box(4.2, 0.2, 2, DARK, -i * 4.6, 2.4, 0)); for (let j = 0; j < 3; j++) g.add(box(0.7, 0.6, 0.05, 0xe8e2c0, -i * 4.6 - 1.2 + j * 1.2, 1.7, 0.92)); }
  g.traverse(m => { if (m.isMesh) m.castShadow = true; }); return g;
}

export function buildTokyo(scene, lowGfx = false) {
  const W = createWorld(scene, { lowGfx, sky: 0x9cc8e8, fog: 0xd0e0ea, ground: ['#8a9a6a', '#94a474', '#808f60'], paving: ['#b8b0a0', '#c4bcac', '#aca494'], sunPos: [-12, 34, 14] });
  const { obstacles, updaters, addObs, addRect, place, pave, shadowAll } = W;
  pave(0, -2, 40, 18); pave(0, 15, 6, 22);

  // ================= Mount Fuji, far to the west =================
  const fuji = new THREE.Mesh(new THREE.ConeGeometry(34, 30, 24), mat(0x6a7a9a)); fuji.position.set(-80, 13, -40); scene.add(fuji);
  const cap = new THREE.Mesh(new THREE.ConeGeometry(12, 10.6, 24), mat(0xf4f6f8)); cap.position.set(-80, 23.4, -40); scene.add(cap);

  // ================= The railway to Yokohama (north) and Shinbashi Station =================
  scene.add(box(140, 0.2, 4, 0x8a8278, 0, 0.1, -21)); for (let i = 0; i < 70; i++) scene.add(box(0.4, 0.22, 3.4, WOOD, -69 + i * 2, 0.15, -21));
  for (const z of [-21.8, -20.2]) scene.add(box(140, 0.15, 0.15, 0x5a5a60, 0, 0.3, z));
  addRect(-70, 70, -24, -18.6);
  const st = new THREE.Group(); st.add(box(14, 5, 6, STONE, 0, 2.5, 0)); st.add(box(4, 7, 6.4, STONE, 0, 3.5, 0)); st.add(box(14.4, 0.3, 6.4, 0x8a8278, 0, 5.1, 0));
  const sr = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 1, 1, 4, 1), mat(0x4a4a52)); sr.rotation.y = Math.PI / 4; sr.scale.set(4, 1.4, 4.4); sr.position.y = 7.7; st.add(sr);
  for (let i = 0; i < 6; i++) st.add(box(0.9, 1.8, 0.1, 0x2a3a4a, -6 + i * 2.4 + (i > 2 ? 0 : 0), 2.4, 3.05));
  st.add(box(2, 3, 0.1, WOOD, 0, 1.5, 3.25)); st.add(box(3.6, 0.6, 0.1, DARK, 0, 6.2, 3.25));
  shadowAll(st); place(st, 0, -14.5); addObs(0, -14.5, 14.4, 6.4);
  const tr = train(); place(tr, 0, -21, 0);
  // the train steams in from Yokohama, waits at the station, and leaves again
  updaters.push((dt, t) => { const c = t % 40; let x; if (c < 10) x = -70 + c * 7; else if (c < 22) x = 0; else if (c < 32) x = (c - 22) * 7; else x = -200; tr.position.x = x; tr.visible = x > -69 && x < 69; });
  // telegraph line along the track
  for (let i = 0; i < 12; i++) { const x = -33 + i * 6; scene.add(box(0.18, 5, 0.18, WOOD, x, 2.5, -18.2)); scene.add(box(1, 0.12, 0.12, WOOD, x, 4.8, -18.2)); }
  scene.add(box(70, 0.04, 0.04, DARK, 5, 4.9, -18.2));

  // ================= Ginza bricks (east) and old machiya (west) =================
  for (const [x, z, w, r] of [[16, -6, 8, -Math.PI / 2], [16, 4.5, 8, -Math.PI / 2]]) { place(brickBlock(w), x, z, r); addObs(x, z, 5.4, w + 0.4); }
  for (const [x, z, w, c, r] of [[-16, -7, 5, 0x6b4a2a, Math.PI / 2], [-16, -1.5, 5, 0x5a3a22, Math.PI / 2], [-16, 4, 5, 0x6b4a2a, Math.PI / 2], [-10, 14, 5, 0x5a3a22, Math.PI / 2], [10, 14, 5, 0x6b4a2a, -Math.PI / 2]]) {
    place(machiya(w, c), x, z, r); addObs(x, z, 4.8, w + 0.4);
  }
  // samurai residence gate (south-west)
  const gate = new THREE.Group(); gate.add(box(6, 3.6, 1.2, 0x2a2a2e, 0, 1.8, 0)); gate.add(box(2.4, 2.8, 1.3, WOOD, 0, 1.4, 0)); gate.add(box(7, 0.4, 2, 0x3a3a42, 0, 3.8, 0));
  for (let i = 0; i < 6; i++) gate.add(box(0.5, 0.5, 0.05, WHITE, -2.5 + i, 2.6, 0.62));
  shadowAll(gate); place(gate, -16, 14, Math.PI / 2); addObs(-16, 14, 1.4, 7);
  // gas lamps along the main street, rickshaws, a noodle stall
  for (const [x, z] of [[-6, -9], [6, -9], [-6, 2], [6, 2], [-3, 10], [3, 10]]) { place(gasLamp(), x, z); addObs(x, z, 0.4, 0.4); }
  const rk1 = rickshaw(); place(rk1, -9, -4, 0.3); addObs(-9, -4, 1.6, 2.4);
  const rk2 = rickshaw(0x7a2a1a); place(rk2, 9.5, 8, -2.6); addObs(9.5, 8, 1.6, 2.4);
  [[-3, -6], [3, -6]].forEach(([x, z], i) => { place(stall([0x1f2a4a, 0xa8281c][i], [[0xe8dcc0, 0x6b8a3a], [0xd4a017, 0x8a5a2a]][i]), x, z); addObs(x, z, 2.4, 1.3); });
  for (const [x, z] of [[-22, -12], [22, -12], [-22, 9], [22, 12], [-4, 20], [4, 20]]) { place(roundTree(1.5, 0x5a8f3a), x, z); addObs(x, z, 1, 1); }
  addClouds(scene, updaters, 5);
  const portal = addPortal(scene, updaters, 0, 25.5);
  return { obstacles, updaters, portal, groundY: () => 0, portalPos: [0, 25.5] };
}
