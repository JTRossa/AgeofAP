// Blocky Berlin, 15 August 1961, two days after the border closed: Bernauer Strasse, where the fronts of the East
// Berlin apartment houses are the border itself and the pavement in front of them is West Berlin. Coils of barbed wire
// run along the street, workers are setting concrete blocks with a crane, firemen hold a jumping sheet under a window,
// and the tower of the Church of Reconciliation rises in the East. On the western side: a newsstand, a Beetle, a sector
// sign and the crowds who came to watch.
import * as THREE from 'three';
import { createWorld, addPortal, addClouds, roundTree, box, mat } from './common.js';

const FACADE = [0x9a9286, 0x8a8478, 0xa49c8c, 0x7e786e];

function tenement(i) {
  const g = new THREE.Group(); const c = FACADE[i % 4];
  g.add(box(6.6, 13, 6, c, 0, 6.5, 0));
  for (let r = 0; r < 4; r++) for (const x of [-2.2, 0, 2.2]) g.add(box(1, 1.5, 0.1, r === 0 && x === 0 ? 0x3a2a1a : 0x2a3040, x, 1.6 + r * 3, 3.02));
  g.add(box(6.8, 0.4, 6.2, 0x6a6258, 0, 13.2, 0));
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return g;
}
function wireCoil(len) {
  const g = new THREE.Group(); const m = mat(0x5a5a5e, { metalness: 0.6, roughness: 0.4 });
  for (let i = 0; i < len; i++) { const t = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.03, 4, 10), m); t.position.set(i * 0.5, 0.45, 0); t.rotation.y = Math.PI / 2 + 0.3; g.add(t); }
  for (let i = 0; i < len / 6; i++) { g.add(box(0.1, 1.3, 0.1, 0x6a5a3a, i * 3, 0.65, 0)); }
  return g;
}

export function buildBerlin1961(scene, lowGfx = false) {
  const W = createWorld(scene, { lowGfx, sky: 0x9cb4cc, fog: 0xb8c4d0, hemi: 0xf0f2f6, hemiGround: 0x5a5e62, sunI: 2.1, ground: ['#7e8478', '#888e80', '#767c70'], paving: ['#9a9a96', '#a4a4a0', '#90908c'], sunPos: [-10, 30, 14] });
  const { obstacles, updaters, addObs, addRect, place, pave, shadowAll } = W;
  pave(0, 8, 4, 36); pave(0, -2, 48, 4);

  // ================= The East: apartment houses whose fronts are the border =================
  [-21, -14, -7, 0, 7].forEach((x, i) => place(tenement(i), x, -10));
  addRect(-25, 11, -13, -7);
  const coil = wireCoil(lowGfx ? 60 : 92); place(coil, -24, -4.8); addRect(-26, 26, -6, -4.4);
  // bricked-up doorway and the firemen's jumping sheet under a window
  scene.add(box(1, 1.6, 0.12, 0xa05a3a, -14, 0.8, -6.92));
  const sheet = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, 0.12, 16), mat(0xd8d0b0)); sheet.position.set(-14, 0.9, -3.2); scene.add(sheet); addObs(-14, -3.2, 2.6, 1.6);
  // concrete blocks going up, and the crane (east end)
  for (let i = 0; i < 8; i++) { const b = box(1.6, 1, 1, 0xb8b4aa, 12 + i * 1.7, 0.5, -5.4); b.castShadow = true; scene.add(b); if (i < 5) scene.add(box(1.6, 1, 1, 0xb0aca2, 12.8 + i * 1.7, 1.5, -5.4)); }
  const crane = new THREE.Group(); crane.add(box(1.2, 12, 1.2, 0xd4a017, 0, 6, 0)); const jib = box(12, 0.6, 0.6, 0xd4a017, -4, 12, 0); crane.add(jib); crane.add(box(0.05, 6, 0.05, 0x2a2a2a, -8, 9, 0));
  const hook = box(1.6, 1, 1, 0xb8b4aa, -8, 5.5, 0); crane.add(hook); shadowAll(crane); place(crane, 24, -10); addObs(24, -10, 2, 2);
  updaters.push((dt, t) => { hook.position.y = 5.5 + Math.sin(t * 0.4) * 1.5; });
  // the Church of Reconciliation, now in the death strip
  const ch = new THREE.Group(); ch.add(box(10, 8, 14, 0xb8a888, 0, 4, 0)); ch.add(box(4, 22, 4, 0xb0a080, 0, 11, 7)); const sp = new THREE.Mesh(new THREE.ConeGeometry(2.6, 7, 4), mat(0x4a6a5a)); sp.rotation.y = Math.PI / 4; sp.position.set(0, 25.5, 7); ch.add(sp);
  shadowAll(ch); place(ch, -2, -36);
  // ================= The West: sector sign, newsstand, Beetle, crowd barrier =================
  const sign = new THREE.Group(); sign.add(box(0.15, 2.4, 0.15, 0x3a3a3a, -1.4, 1.2, 0)); sign.add(box(0.15, 2.4, 0.15, 0x3a3a3a, 1.4, 1.2, 0)); sign.add(box(3.4, 1.4, 0.1, 0xf0ebe0, 0, 2.6, 0)); sign.add(box(3, 0.25, 0.12, 0xc8281c, 0, 3, 0.02)); sign.add(box(2.6, 0.12, 0.12, 0x1b1b1b, 0, 2.5, 0.02)); sign.add(box(2.2, 0.12, 0.12, 0x1b1b1b, 0, 2.2, 0.02));
  place(sign, 4, -3.6); addObs(4, -3.6, 3.4, 0.6);
  const kiosk = new THREE.Group(); kiosk.add(box(3, 2.6, 2.4, 0x2a5a3a, 0, 1.3, 0)); kiosk.add(box(3.4, 0.2, 2.8, 0x1f4a2e, 0, 2.7, 0)); for (let i = 0; i < 5; i++) kiosk.add(box(0.05, 0.7, 0.4, [0xf0ebe0, 0xe8d8b8, 0xc8281c][i % 3], 1.53, 1.4, -1 + i * 0.5));
  shadowAll(kiosk); place(kiosk, -10, 8); addObs(-10, 8, 3.2, 2.6);
  const car = new THREE.Group(); const body = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 10), mat(0x6a8aa8, { metalness: 0.3, roughness: 0.4 })); body.scale.set(1.1, 0.75, 2); body.position.y = 0.9; car.add(body);
  for (const [x, z] of [[-1, -1.2], [1, -1.2], [-1, 1.2], [1, 1.2]]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.3, 12), mat(0x1b1b1b)); w.rotation.z = Math.PI / 2; w.position.set(x, 0.4, z); car.add(w); }
  car.add(box(1.6, 0.4, 1.2, 0x2a3040, 0, 1.55, 0.1)); shadowAll(car); place(car, 9.5, 10); addObs(9.5, 10, 2.4, 4.2);
  for (let i = 0; i < 8; i++) scene.add(box(1.8, 0.8, 0.1, i % 2 ? 0xc8281c : 0xf0ebe0, -9 + i * 2, 0.6, 1.2)); // crowd barrier (not solid)
  for (const [x, z] of [[-8, 21], [10, 21], [-16, 14], [16, 14]]) { place(roundTree(1.6, 0x4a7a3a), x, z); addObs(x, z, 1, 1); }
  for (const z of [6, 18]) { scene.add(box(0.2, 4.6, 0.2, 0x2a2a2e, 2.6, 2.3, z)); scene.add(box(0.8, 0.3, 0.5, 0xe8e0b8, 2.6, 4.6, z)); }
  addClouds(scene, updaters, 5);
  const portal = addPortal(scene, updaters, 0, 25.5);
  return { obstacles, updaters, portal, groundY: () => 0, portalPos: [0, 25.5] };
}
