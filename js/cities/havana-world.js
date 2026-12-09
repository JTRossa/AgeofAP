// Blocky Havana, Saturday 27 October 1962, the most dangerous day of the Cold War: the Malecón seawall with
// anti-aircraft guns pointing north, the sea where American warships wait beyond the horizon, El Morro's lighthouse
// across the harbor mouth, the twin towers of the Hotel Nacional, colonial arcades, a cigar factory, the cable office,
// big American cars from before the revolution, and revolutionary billboards.
import * as THREE from 'three';
import { createWorld, addPortal, addClouds, addWater, palm, box, mat } from './common.js';

const PASTEL = [0xe8b8a0, 0x9ac8c0, 0xe8d890, 0xb8c8e8, 0xe8a8b8];

function arcade(i) {
  const g = new THREE.Group(); const c = PASTEL[i % 5];
  g.add(box(6, 7, 5, c, 0, 3.5, -0.5)); for (let k = 0; k < 3; k++) { g.add(box(0.6, 3, 0.6, 0xf0ebe0, -2.4 + k * 2.4, 1.5, 2.2)); }
  g.add(box(6, 0.6, 2, c, 0, 3.3, 1.6)); for (const x of [-1.6, 1.6]) { g.add(box(1, 1.6, 0.1, 0x2a6a6a, x, 5.2, 2.02)); g.add(box(1.3, 0.12, 0.4, 0x3a3a3a, x, 4.3, 2.2)); }
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return g;
}
function oldCar(c) {
  const g = new THREE.Group(); g.add(box(2, 0.8, 4.6, c, 0, 0.75, 0)); g.add(box(1.8, 0.7, 2.2, c, 0, 1.5, -0.2)); g.add(box(1.82, 0.5, 2, 0x2a3040, 0, 1.55, -0.2));
  for (const [x, z] of [[-0.95, -1.5], [0.95, -1.5], [-0.95, 1.5], [0.95, 1.5]]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.3, 12), mat(0x1b1b1b)); w.rotation.z = Math.PI / 2; w.position.set(x, 0.42, z); g.add(w); }
  g.add(box(2.1, 0.2, 0.2, 0xd8d8d8, 0, 0.5, 2.35)); g.traverse(m => { if (m.isMesh) m.castShadow = true; }); return g;
}
function aaGun() {
  const g = new THREE.Group(); g.add(box(1.6, 0.6, 1.6, 0x4a5a3a, 0, 0.3, 0)); const b = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 2.6, 8), mat(0x3a3a3a)); b.rotation.x = -0.9; b.position.set(-0.2, 1.4, -0.9); g.add(b); g.add(b.clone()); g.children[2].position.x = 0.2;
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; g.add(box(0.8, 0.5, 0.5, 0xa89a78, Math.cos(a) * 1.6, 0.25, Math.sin(a) * 1.6)); }
  g.traverse(m => { if (m.isMesh) m.castShadow = true; }); return g;
}

export function buildHavana(scene, lowGfx = false) {
  const W = createWorld(scene, { lowGfx, sky: 0x8ab8e0, fog: 0xc0d0d8, hemi: 0xfff8ec, hemiGround: 0x6a6a5a, sunI: 2.3, ground: ['#b8b0a0', '#c0b8a8', '#b0a898'], paving: ['#d0c8b8', '#d8d0c0', '#c8c0b0'], sunPos: [16, 30, 6] });
  const { obstacles, updaters, addObs, addRect, place, pave, shadowAll } = W;
  pave(0, 6, 5, 40); pave(0, -6, 60, 5);
  // ================= The sea and the Malecón (north) =================
  addWater(scene, updaters, 0, -40, 160, 56, '#2a7aa8', 0.012); addRect(-80, 80, -70, -11);
  scene.add(box(70, 1, 0.8, 0xe0d8c8, 0, 0.5, -10.6));
  for (const x of [-16, 14]) { place(aaGun(), x, -8.4); addObs(x, -8.4, 3.6, 3.6); }
  const spray = []; for (let i = 0; i < (lowGfx ? 4 : 10); i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.5, 6, 4), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.6 })); m.userData.ph = i / 10; m.userData.x = -30 + i * 6.5; scene.add(m); spray.push(m); }
  updaters.push((dt, t) => spray.forEach(m => { const u = (t * 0.35 + m.userData.ph) % 1; m.position.set(m.userData.x, 0.8 + Math.sin(u * Math.PI) * 2.4, -11.2); m.scale.setScalar(0.6 + u); m.material.opacity = 0.6 * (1 - u); }));
  // El Morro lighthouse across the harbor mouth
  const mo = new THREE.Group(); mo.add(box(14, 4, 10, 0xc8b898, 0, 2, 0)); mo.add(new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.8, 14, 12), mat(0xe8dcc0))); mo.children[1].position.y = 11; mo.add(box(2.4, 2, 2.4, 0x3a3a3a, 0, 19, 0));
  const beam = new THREE.Mesh(new THREE.ConeGeometry(2, 20, 10, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff6c8, transparent: true, opacity: 0.12, depthWrite: false, side: THREE.DoubleSide })); beam.rotation.z = Math.PI / 2; beam.position.set(10, 19, 0); const piv = new THREE.Group(); piv.position.y = 0; piv.add(beam); mo.add(piv);
  shadowAll(mo); place(mo, -34, -46); updaters.push((dt, t) => { piv.rotation.y = t * 0.6; });
  // ================= Hotel Nacional (east) =================
  const hn = new THREE.Group(); hn.add(box(12, 12, 8, 0xe8dcc0, 0, 6, 0)); for (const x of [-3, 3]) { hn.add(box(3, 18, 3, 0xe8dcc0, x, 9, 2)); hn.add(box(3.4, 1.2, 3.4, 0xa8543a, x, 18.6, 2)); }
  for (let r = 0; r < 4; r++) for (let i = 0; i < 6; i++) hn.add(box(0.8, 1, 0.1, 0x2a4a5a, -5 + i * 2, 2 + r * 2.6, 4.02));
  shadowAll(hn); place(hn, 24, 6, -Math.PI / 2); addObs(24, 6, 8.4, 12.4);
  // ================= Colonial arcades and the cigar factory (west) =================
  [-2, 12].forEach((z, i) => { place(arcade(i), -18, z, Math.PI / 2); addObs(-18.5, z, 5.4, 6.4); });
  const cf = arcade(2); cf.add(box(4, 0.8, 0.1, 0x6a3a1a, 0, 6.2, 2.05)); place(cf, -18, 5, Math.PI / 2); addObs(-18.5, 5, 5.4, 6.4);
  // ================= Cable office (east) =================
  const co = new THREE.Group(); co.add(box(6, 6, 5, 0xb8c8e8, 0, 3, 0)); co.add(box(0.15, 10, 0.15, 0x3a3a3a, 2, 5, -1.5)); co.add(box(3, 0.1, 0.1, 0x3a3a3a, 2, 9, -1.5)); co.add(box(1.6, 0.5, 0.1, 0xc8281c, 0, 4.6, 2.55));
  shadowAll(co); place(co, 13, 14, -Math.PI / 2); addObs(13.5, 14, 5.4, 6.4);
  // ================= Cars, billboard, palms =================
  [[6.5, 2, 0x5aa8c8], [-6, 10, 0xc8281c], [6.5, 18, 0xe8d890], [-7, -5.5, 0x2a7a4a]].forEach(([x, z, c], i) => { const car = oldCar(c); place(car, x, z, i === 3 ? Math.PI / 2 : 0); addObs(x, z, i === 3 ? 4.8 : 2.2, i === 3 ? 2.2 : 4.8); });
  const bb = new THREE.Group(); bb.add(box(0.2, 5, 0.2, 0x3a3a3a, -3, 2.5, 0)); bb.add(box(0.2, 5, 0.2, 0x3a3a3a, 3, 2.5, 0)); bb.add(box(7, 2.6, 0.15, 0xc8281c, 0, 5, 0)); bb.add(box(6, 0.4, 0.17, 0xf8f8f0, 0, 5.5, 0.01)); bb.add(box(4.4, 0.4, 0.17, 0xf8f8f0, 0, 4.6, 0.01));
  shadowAll(bb); place(bb, -6, 19, 0.3); addObs(-6, 19, 6.4, 0.8);
  for (const [x, z] of [[-10, -8.5], [10, -8.5], [-12, 22], [14, 23], [-24, 18], [20, -8.4]]) { place(palm(5.5), x, z); addObs(x, z, 0.8, 0.8); }
  addClouds(scene, updaters, 4);
  const portal = addPortal(scene, updaters, 0, 25.5);
  return { obstacles, updaters, portal, groundY: () => 0, portalPos: [0, 25.5] };
}
