// Blocky London, an evening in October 1940, at the height of the Blitz: a street of terraced houses with
// Anderson shelters in the front gardens and a gap where a bomb fell, an Underground station, an ARP warden's post,
// a searchlight battery with sweeping beams, a red bus, barrage balloons, fires over the docks to the east and
// the dome of St Paul's to the north.
import * as THREE from 'three';
import { createWorld, addPortal, roundTree, box, mat, dome } from './common.js';

const BRICK = [0x8a4a3a, 0x9a5a44, 0x7a4234, 0xa0624a];

function house(i) {
  const g = new THREE.Group(); const c = BRICK[i % 4];
  g.add(box(6, 6, 5, c, 0, 3, 0)); const roof = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 3.6, 2.2, 4, 1), mat(0x3a3a42)); roof.rotation.y = Math.PI / 4; roof.scale.set(1.15, 1, 0.95); roof.position.y = 7.1; g.add(roof);
  g.add(box(0.1, 2.2, 1.1, 0x1b2a3a, 3.02, 1.1, 0)); g.add(box(0.1, 1.2, 1.2, 0x1b1b22, 3.02, 4.4, -1.4)); g.add(box(0.1, 1.2, 1.2, 0x1b1b22, 3.02, 4.4, 1.4));
  for (const z of [-1.4, 1.4]) { g.add(box(0.12, 1.25, 0.12, 0xf0ebe0, 3.04, 4.4, z)); g.add(box(0.12, 0.12, 1.25, 0xf0ebe0, 3.04, 4.4, z)); } // tape on the windows
  g.add(box(0.8, 1.2, 0.8, 0x7a3a2a, -1.5, 7.5, 1.6));
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return g;
}
function anderson() {
  const g = new THREE.Group(); const s = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 2, 12, 1, false, 0, Math.PI), mat(0x6a7068, { roughness: 0.6, metalness: 0.3 }));
  s.rotation.z = Math.PI / 2; s.rotation.y = Math.PI / 2; s.position.y = 0; g.add(s);
  const earth = new THREE.Mesh(new THREE.SphereGeometry(1.15, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), mat(0x5a6a3a)); earth.scale.set(1.1, 0.75, 0.75); earth.position.y = 0.05; g.add(earth);
  g.add(box(0.6, 0.9, 0.05, 0x1b1b1b, 0.2, 0.45, 0.86));
  g.traverse(m => { if (m.isMesh) m.castShadow = true; }); return g;
}

export function buildLondon(scene, lowGfx = false) {
  const W = createWorld(scene, { lowGfx, sky: 0x4a5478, fog: 0x5a6080, hemi: 0xd4d8ec, hemiGround: 0x4a4a54, sunColor: 0xc8d0f0, sunI: 1.3, ground: ['#6a6e62', '#74786a', '#62665a'], paving: ['#8a8a8e', '#949498', '#808084'], sunPos: [14, 26, -10] });
  const { obstacles, updaters, addObs, addRect, place, pave, shadowAll } = W;
  pave(0, 4, 4, 44); pave(0, -2, 44, 4);

  // ================= Terrace (west) with shelters, and the bombed gap =================
  [-14, -8, 4, 10, 16].forEach((z, i) => { const h = house(i); place(h, -22, z); addObs(-22, z, 6.4, 5.4); const a = anderson(); place(a, -16.5, z + 1); addObs(-16.5, z + 1, 2.2, 2.2); for (const dz of [-2.5, 2.5]) scene.add(box(4.6, 0.6, 0.1, 0x5a4a3a, -16.6, 0.3, z + dz)); });
  for (let i = 0; i < (lowGfx ? 8 : 18); i++) { const r = box(1 + (i % 3) * 0.6, 0.5 + (i % 4) * 0.4, 1 + (i % 2) * 0.7, BRICK[i % 4], -26 + (i * 2.3) % 8, 0.3, -4.4 + (i * 1.7) % 6); r.rotation.y = i; r.rotation.z = (i % 3) * 0.2; r.castShadow = true; scene.add(r); }
  scene.add(box(0.4, 5, 0.4, 0x5a3a2a, -19.2, 2.5, -4.2)); addRect(-27, -18, -5, 1);
  // ================= Underground station and red bus (east) =================
  const tube = new THREE.Group(); tube.add(box(8, 5, 6, 0x8a2a24, 0, 2.5, 0)); tube.add(box(3, 3, 0.1, 0x1b1b1b, 0, 1.5, 3.02));
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.22, 8, 24), mat(0xc8281c)); ring.position.set(0, 4, 3.1); tube.add(ring); tube.add(box(2.6, 0.5, 0.12, 0x1f3a8a, 0, 4, 3.15));
  shadowAll(tube); place(tube, 14, -10); addObs(14, -10, 8.4, 6.4);
  const bus = new THREE.Group(); bus.add(box(2.6, 2.2, 9, 0xb8201a, 0, 1.6, 0)); bus.add(box(2.6, 2, 9, 0xc8281c, 0, 3.7, 0)); for (const y of [2, 4]) bus.add(box(2.66, 0.8, 7.6, 0x2a3040, 0, y, 0.3));
  for (const [x, z] of [[-1.3, -3], [1.3, -3], [-1.3, 3], [1.3, 3]]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.3, 12), mat(0x1b1b1b)); w.rotation.z = Math.PI / 2; w.position.set(x, 0.5, z); bus.add(w); }
  shadowAll(bus); place(bus, 7, -8.2); addObs(7, -8.2, 3, 9.4);
  // ================= ARP post (east of the street) =================
  for (let i = 0; i < 6; i++) scene.add(box(1.2, 0.5, 0.7, 0xa89a78, 6.4 + (i % 3) * 1.25, 0.25 + Math.floor(i / 3) * 0.5, 8));
  const hut = box(3, 2.6, 3, 0x6a6a5a, 7.6, 1.3, 10.4); hut.castShadow = true; scene.add(hut); scene.add(box(1.6, 0.5, 0.1, 0xf0ebe0, 7.6, 2.2, 8.88)); addRect(5.8, 9.4, 7.6, 12);
  // ================= Searchlight battery (east) =================
  const sl = new THREE.Group(); const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 1.4, 16), mat(0x4a5a3a)); drum.rotation.x = Math.PI / 2; drum.position.y = 1.6; sl.add(drum); sl.add(box(1.4, 1, 1.4, 0x3a4a2a, 0, 0.5, 0));
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 4, 70, 16, 1, true), new THREE.MeshBasicMaterial({ color: 0xf8f4d8, transparent: true, opacity: 0.12, depthWrite: false, side: THREE.DoubleSide }));
  beam.position.y = 35; const piv = new THREE.Group(); piv.position.y = 1.6; piv.add(beam); sl.add(piv); place(sl, 18, 13); addObs(18, 13, 2.4, 2.4);
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; scene.add(box(1, 0.6, 0.6, 0xa89a78, 18 + Math.cos(a) * 2.6, 0.3, 13 + Math.sin(a) * 2.6)); }
  const beam2 = beam.clone(); const piv2 = new THREE.Group(); piv2.add(beam2); piv2.position.set(30, 0, -30); scene.add(piv2);
  updaters.push((dt, t) => { piv.rotation.z = Math.sin(t * 0.25) * 0.5; piv.rotation.x = -0.3 + Math.cos(t * 0.19) * 0.25; piv2.rotation.z = Math.sin(t * 0.21 + 2) * 0.5; piv2.rotation.x = 0.2 + Math.cos(t * 0.17) * 0.2; });
  // ================= St Paul's (north), fires over the docks (east), barrage balloons =================
  const sp = new THREE.Group(); sp.add(box(16, 10, 12, 0xb8b4a8, 0, 5, 0)); const drm = new THREE.Mesh(new THREE.CylinderGeometry(5, 5, 6, 20), mat(0xc0bcb0)); drm.position.y = 13; sp.add(drm);
  sp.add(dome(5.2, 0x8a8e88, 16)); sp.add(box(0.8, 4, 0.8, 0xd4a017, 0, 22.6, 0)); for (const x of [-7, 7]) sp.add(box(3, 16, 3, 0xb8b4a8, x, 8, 5)); place(sp, 0, -52);
  const glow = []; for (let i = 0; i < 5; i++) { const l = new THREE.Mesh(new THREE.SphereGeometry(2 + i % 2, 8, 6), new THREE.MeshBasicMaterial({ color: 0xff7a2a, transparent: true, opacity: 0.6 })); l.position.set(36 + (i % 3) * 5, 1, -20 + i * 8); scene.add(l); glow.push(l); }
  const puffs = []; for (let i = 0; i < (lowGfx ? 6 : 14); i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1.6, 8, 6), new THREE.MeshStandardMaterial({ color: 0x2a2a2e, transparent: true, opacity: 0.5, depthWrite: false })); m.userData = { x: 34 + (i % 4) * 5, z: -22 + (i % 5) * 9, ph: i / 9 }; scene.add(m); puffs.push(m); }
  updaters.push((dt, t) => { glow.forEach((l, i) => { l.material.opacity = 0.45 + Math.sin(t * 6 + i * 2) * 0.15; }); puffs.forEach(m => { const u = (t * 0.07 + m.userData.ph) % 1; m.position.set(m.userData.x - u * 8, 2 + u * 26, m.userData.z); m.scale.setScalar(1 + u * 3); m.material.opacity = 0.55 * (1 - u); }); });
  const balloons = []; for (const [x, z, y] of [[-30, -30, 30], [20, -40, 36], [-10, -60, 40], [40, 10, 32]]) { const b = new THREE.Group(); const body = new THREE.Mesh(new THREE.SphereGeometry(2, 14, 10), mat(0xb8bcc0)); body.scale.set(1, 0.8, 2); b.add(body); for (const r of [0, 2.1, 4.2]) { const fin = box(0.1, 1.4, 1.2, 0xa8acb0, 0, 0, -3.6); fin.rotation.z = r; b.add(fin); } const cable = box(0.05, y, 0.05, 0x3a3a3a, 0, -y / 2, 0); b.add(cable); b.position.set(x, y, z); scene.add(b); balloons.push(b); }
  updaters.push((dt, t) => balloons.forEach((b, i) => { b.rotation.y = Math.sin(t * 0.2 + i) * 0.3; b.position.y += Math.sin(t * 0.5 + i) * 0.003; }));
  for (const [x, z] of [[-8, 21], [10, 21], [-10, -16]]) { place(roundTree(1.6, 0x4a5a3a), x, z); addObs(x, z, 1, 1); }
  // lamp posts, painted with white bands for the blackout
  for (const z of [-14, 6, 18]) { scene.add(box(0.25, 4.4, 0.25, 0x2a2a2e, 2.6, 2.2, z)); for (const y of [0.6, 1.4]) scene.add(box(0.28, 0.3, 0.28, 0xf0ebe0, 2.6, y, z)); }
  const portal = addPortal(scene, updaters, 0, 25.5);
  return { obstacles, updaters, portal, groundY: () => 0, portalPos: [0, 25.5] };
}
