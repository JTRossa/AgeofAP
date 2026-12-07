// Blocky Cairo, 1324 CE: Mamluk capital on the Nile. The Citadel with Sultan al-Nasir Muhammad's green-domed mosque,
// al-Azhar, the Qalawun complex and its hospital, a merchants' funduq, Bab Zuwayla, feluccas, and Mansa Musa's golden camp.
import * as THREE from 'three';
import { createWorld, addPortal, addClouds, addWater, dome, minaret, flatHouse, palm, stall, tentPavilion, box, mat } from './common.js';
import { camel } from './timbuktu-world.js';
import { dhow } from './calicut-world.js';

const STONE = 0xd8c08e, STRIPE = 0xa8402a, LIME = 0xe8dcbc, GREEN = 0x2f7a4a, GOLD = 0xd4a017;

function ablaq(w, h, d, x, y, z, a = STONE, b = STRIPE) { // Mamluk striped masonry
  const g = new THREE.Group(); const n = Math.max(2, Math.round(h / 0.5));
  for (let i = 0; i < n; i++) g.add(box(w, h / n, d, i % 2 ? b : a, 0, h / n * (i + 0.5), 0));
  g.position.set(x, y, z); return g;
}
function mamlukMinaret(h = 9) {
  const g = new THREE.Group();
  g.add(box(1.6, h * 0.4, 1.6, STONE, 0, h * 0.2, 0)); g.add(box(1.9, 0.2, 1.9, STRIPE, 0, h * 0.4, 0));
  const oct = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.7, h * 0.3, 8), mat(LIME)); oct.position.y = h * 0.55; g.add(oct);
  const bal = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.15, 8), mat(STRIPE)); bal.position.y = h * 0.71; g.add(bal);
  const top = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.45, h * 0.18, 8), mat(LIME)); top.position.y = h * 0.8; g.add(top);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.42, 12, 10), mat(LIME)); bulb.position.y = h * 0.91; bulb.scale.y = 1.3; g.add(bulb);
  g.add(box(0.06, 0.6, 0.06, GOLD, 0, h + 0.1, 0));
  g.traverse(m => { if (m.isMesh) m.castShadow = true; });
  return g;
}
function pyramid(s) { const p = new THREE.Mesh(new THREE.ConeGeometry(s * 0.72, s * 0.64, 4), mat(0xd9bf86)); p.rotation.y = Math.PI / 4; p.position.y = s * 0.32; return p; }

export function buildCairo(scene, lowGfx = false) {
  const W = createWorld(scene, { lowGfx, sky: 0xa4d2f2, fog: 0xd8e6ee, ground: ['#d6c29a', '#dccaa4', '#ccb68c'], paving: ['#c8b08a', '#d2ba94', '#bca47e'], sunPos: [14, 36, 10] });
  const { obstacles, updaters, addObs, addRect, place, pave, shadowAll } = W;
  pave(0, 3, 4, 44); pave(4, -2, 30, 3.4); pave(-12, 8, 16, 3);

  // ================= The Nile, feluccas and the pyramids =================
  addWater(scene, updaters, -40, 0, 30, 160, '#3f8aa0', 0.015);
  scene.add(box(4, 0.06, 140, 0x6a8a3a, -23.5, 0.03, 0)); // green riverbank
  addRect(-60, -22.5, -80, 80);
  [[-30, -12, 0.3], [-34, 6, -0.4], [-28, 16, 0.1], [-38, -22, 0.8]].forEach(([x, z, r]) => { const f = dhow(0xf2ede0); f.scale.setScalar(0.65); place(f, x, z, r); });
  for (let i = 0; i < 9; i++) { const p = palm(4.4 + (i % 3) * 0.6); place(p, -21.5 + (i % 2) * 0.6, -24 + i * 6); addObs(-21.5 + (i % 2) * 0.6, -24 + i * 6, 0.6, 0.6); }
  for (const [x, z, s] of [[-70, -10, 22], [-78, 8, 17], [-66, 20, 10]]) { const p = pyramid(s); p.position.x = x; p.position.z = z; scene.add(p); }

  // ================= The Citadel and al-Nasir Muhammad's mosque (east hill) =================
  const cit = new THREE.Group();
  cit.add(box(18, 1.6, 14, 0xc8b08a, 0, 0.8, 0)); // the rock
  for (const [x, z, w, d] of [[0, -6.6, 18, 0.8], [-8.6, 0, 0.8, 14], [8.6, 0, 0.8, 14], [-5, 6.6, 8, 0.8], [5.4, 6.6, 7.2, 0.8]]) cit.add(box(w, 2.4, d, STONE, x, 2.8, z));
  for (const [x, z] of [[-8.6, -6.6], [8.6, -6.6], [-8.6, 6.6], [8.6, 6.6]]) { const t = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.3, 4.4, 12), mat(STONE)); t.position.set(x, 3.8, z); cit.add(t); }
  const msq = ablaq(8, 3.4, 6, 0, 1.6, -1); cit.add(msq);
  const dm = dome(2.4, GREEN, 5); dm.position.z = -1; cit.add(dm);
  for (const x of [-3.4, 3.4]) { const mn = mamlukMinaret(8); mn.position.set(x, 1.6, 2.2); mn.traverse(m => { if (m.isMesh && m.material.color.getHex() === LIME) m.material = mat(0x4a8a6a); }); cit.add(mn); }
  shadowAll(cit); place(cit, 16, -15); addObs(16, -15, 18.2, 14.2);
  // ramp up to the citadel gate
  scene.add(box(3, 0.8, 4, 0xc8b08a, 16, 0.4, -6)); addObs(16, -6.4, 3.2, 3);

  // ================= al-Azhar mosque (north) =================
  const az = new THREE.Group();
  for (const [x, z, w, d] of [[0, -4, 12, 0.6], [-6, 0, 0.6, 8], [6, 0, 0.6, 8], [-3.8, 4, 4.4, 0.6], [3.8, 4, 4.4, 0.6]]) az.add(box(w, 3, d, LIME, x, 1.5, z));
  for (let i = 0; i < 5; i++) az.add(box(0.5, 2.6, 0.5, STONE, -4 + i * 2, 1.3, -2.6)); // riwaq arcade
  az.add(box(12, 0.3, 2.4, LIME, 0, 2.9, -2.9));
  const azm = mamlukMinaret(10); azm.position.set(4.8, 0, 3.6); az.add(azm);
  const azm2 = mamlukMinaret(8.6); azm2.position.set(-4.8, 0, 3.6); az.add(azm2);
  const azd = dome(1.4, LIME, 3); azd.position.set(0, 0, -3); az.add(azd);
  shadowAll(az); place(az, -2, -17); addObs(-2, -21, 12.4, 1); addObs(-8, -17, 1, 8.4); addObs(4, -17, 1, 8.4); addObs(-5.8, -13, 4.8, 1); addObs(1.8, -13, 4.8, 1); addObs(2.8, -13.4, 2, 2); addObs(-6.8, -13.4, 2, 2);

  // ================= Qalawun complex: madrasa, tomb and hospital (bimaristan) =================
  const q = new THREE.Group();
  q.add(ablaq(10, 4.4, 4, 0, 0, 0));
  for (let i = 0; i < 4; i++) q.add(box(1, 2.2, 0.2, 0x3a2a1a, -3.6 + i * 2.4, 2.4, 2.05)); // tall window recesses
  const qd = dome(1.8, LIME, 4.4); qd.position.x = -2.6; q.add(qd);
  const qm = mamlukMinaret(10); qm.position.set(4.2, 0, 0.6); q.add(qm);
  shadowAll(q); place(q, -11, -6, 0); addObs(-11, -6, 10.4, 4.4);
  const hos = flatHouse(6, 4, 2.6, LIME, 0x2f7a4a); place(hos, -11, -12.4); addObs(-11, -12.4, 6.2, 4.2);
  // herb garden of the hospital
  for (let i = 0; i < 6; i++) scene.add(box(0.8, 0.4, 0.8, 0x4f8a3a, -16 + (i % 3) * 1.2, 0.2, -9.6 + Math.floor(i / 3) * 1.1));

  // ================= The funduq (merchants' inn) and market street =================
  const fq = new THREE.Group(); fq.add(ablaq(8, 3.6, 6, 0, 0, 0, LIME, 0xc8b08a)); fq.add(box(2, 2.4, 0.3, 0x3a2a1a, 0, 1.2, -3.1));
  for (let i = 0; i < 4; i++) fq.add(box(1, 0.9, 0.15, 0x7a4a22, -2.8 + i * 1.9, 2.6, -3.08)); // mashrabiya screens
  shadowAll(fq); place(fq, 12, 6); addObs(12, 6, 8.2, 6.2);
  for (let i = 0; i < 8; i++) scene.add(box(0.8, 0.6, 0.7, i % 2 ? 0xc8b08a : 0x8a5a2a, 8.4 + (i % 4) * 0.9, 0.3 + Math.floor(i / 4) * 0.6, 2.2)); addObs(9.8, 2.2, 3.6, 0.8);
  [[4, 6], [4, 10], [4, 14], [-4, 10], [-4, 14], [8, -4.4], [12, -4.4]].forEach(([x, z], i) => {
    const c = [0xa8281c, 0x2e6fb5, 0xd4a017, 0x2f8a4a, 0x7a2a8a][i % 5]; place(stall(c, [[0xd4a017, 0xf5f0e0], [0xa8281c, 0x2e6fb5], [0x8a5a2a]][i % 3]), x, z, x > 0 ? -Math.PI / 2 : Math.PI / 2); addObs(x, z, 1.4, 2.4);
  });

  // ================= Houses with mashrabiya balconies =================
  for (const [x, z, r] of [[-6, 17, 0], [7, 18, Math.PI], [-6, 3.6, 0], [21, 4, -Math.PI / 2], [21, 12, -Math.PI / 2], [12, 15, Math.PI], [17, 21, Math.PI], [-17, 3, Math.PI / 2], [-3, -6, 0], [6, -9, 0]]) {
    const h = flatHouse(3.6, 3.2, 3.2 + (Math.abs(x + z) % 3) * 0.5, [0xd8c4a0, 0xe0d0b0, 0xc8b08a][Math.abs(Math.round(x)) % 3], 0x7a4a22);
    h.add(box(1.6, 1, 0.5, 0x6b4423, 0, 2.6, 1.85)); shadowAll(h); place(h, x, z, r); addObs(x, z, 3.8, 3.6);
  }

  // ================= Bab Zuwayla (south gate) =================
  const gate = new THREE.Group();
  for (const s of [-1, 1]) { const t = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 1.9, 6, 14, 1, false, 0, Math.PI * 2), mat(STONE)); t.position.set(s * 3.4, 3, 0); gate.add(t); }
  gate.add(box(4.6, 2, 3, STONE, 0, 5, 0)); gate.add(box(10, 0.4, 3.4, STRIPE, 0, 6.2, 0));
  shadowAll(gate); place(gate, 0, 21.5); addObs(-3.4, 21.5, 3.8, 3.8); addObs(3.4, 21.5, 3.8, 3.8);
  for (const [x0, x1] of [[-24, -5.2], [5.2, 27]]) { scene.add(box(x1 - x0, 3, 1.2, STONE, (x0 + x1) / 2, 1.5, 21.5)); addRect(x0, x1, 20.9, 22.1); }

  // ================= Mansa Musa's camp (south-west, by the river) =================
  const tents = [[-14, 13, GOLD], [-18, 16, 0xf2ede0], [-10, 17.6, 0xa8281c], [-17, 10, 0xf2ede0]];
  tents.forEach(([x, z, c], i) => { const t = tentPavilion(c, i ? 3.6 : 5, i ? 3 : 4); place(t, x, z); addObs(x, z, i ? 3.8 : 5.2, i ? 3.2 : 4.2); });
  for (const [x, z] of [[-12.4, 10.6], [-11.4, 10.6], [-10.4, 10.6]]) { scene.add(box(0.8, 0.6, 0.6, 0x6b4423, x, 0.3, z)); scene.add(box(0.82, 0.08, 0.62, GOLD, x, 0.62, z, { emissive: 0x6a4a00, emissiveIntensity: 0.4 })); }
  addObs(-11.4, 10.6, 3, 0.8);
  for (let i = 0; i < 5; i++) { const c = camel(); place(c, -20 + i * 1.8, 19.2, Math.PI / 2 + (i % 2) * 0.3); addObs(-20 + i * 1.8, 19.2, 1.4, 2.4); }
  const gl = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.06, 8, 20), mat(GOLD, { emissive: 0x8a6a00, emissiveIntensity: 0.6 }));
  gl.position.set(-14, 3.6, 13); scene.add(gl); updaters.push(dt => { gl.rotation.y += dt; });

  addClouds(scene, updaters, 4);
  const portal = addPortal(scene, updaters, 0, 25.5);
  return { obstacles, updaters, portal, groundY: () => 0, portalPos: [0, 25.5] };
}
