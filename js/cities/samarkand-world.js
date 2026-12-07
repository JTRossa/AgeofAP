// Blocky Samarkand, 1404 CE: Bibi-Khanym Mosque, Timur's tomb (Gur-e-Amir), the blue tombs of Shah-i-Zinda,
// the domed Chorsu bazaar, a caravanserai with camels, and Timur's garden of silk tents with elephants.
import * as THREE from 'three';
import { createWorld, addPortal, addClouds, addWater, dome, pishtaq, minaret, flatHouse, poplar, roundTree, stall, tentPavilion, box, mat } from './common.js';
import { camel } from './timbuktu-world.js';
import { elephant } from './angkor-world.js';

const BRICK = 0xd8c4a0, BLUE = 0x1f5fa8, TURQ = 0x1aa0c8, GOLD = 0xd4a017;

export function buildSamarkand(scene, lowGfx = false) {
  const W = createWorld(scene, { lowGfx, sky: 0xa8d0f0, fog: 0xc8e0f0, ground: ['#d8c49a', '#e2cea6', '#c8b48a'], paving: ['#c9b48e', '#d4c09a', '#bba680'], sunPos: [16, 34, 12] });
  const { obstacles, updaters, addObs, addRect, place, pave, shadowAll } = W;
  pave(0, 2, 4, 44); pave(0, 2, 30, 4); pave(-8, 14, 12, 3); pave(10, 12, 3, 10);

  // ================= Bibi-Khanym Mosque (north) =================
  const bk = new THREE.Group();
  bk.add(box(16, 3.6, 10, BRICK, 0, 1.8, 0));
  const pt = pishtaq(6, 9, BLUE); pt.position.set(0, 0, 5.2); bk.add(pt);
  for (const sx of [-1, 1]) { const m = minaret(10, BRICK, TURQ, 0.6); m.position.set(sx * 3.4, 0, 5.4); bk.add(m); }
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(3, 3, 2, 24), mat(BRICK)); drum.position.set(0, 4.6, -1); bk.add(drum);
  const d = dome(3.1, TURQ, 5.6, true); d.position.z = -1; d.scale.y = 1.3; bk.add(d);
  for (const sx of [-1, 1]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 6, 12), mat(BRICK)); c.position.set(sx * 7.2, 3, -4.2); bk.add(c); }
  // unfinished: scaffolding on the main dome (it was rushed, and soon began to crack)
  for (let i = 0; i < 4; i++) bk.add(box(0.1, 6, 0.1, 0x8a6a3a, -2 + i * 1.4, 7, 2.2));
  shadowAll(bk); place(bk, 0, -19); addObs(0, -19, 16.4, 10.4); addRect(-3.2, 3.2, -14.2, -13.4);

  // ================= Gur-e-Amir (west): ribbed turquoise dome =================
  const ga = new THREE.Group();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.2, 3, 8), mat(BRICK)); base.position.y = 1.5; ga.add(base);
  const dr = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 2.3, 2.4, 24), mat(BLUE)); dr.position.y = 4.2; ga.add(dr);
  const rd = dome(2.6, TURQ, 5.3, true); rd.scale.y = 1.6; ga.add(rd);
  const gp = pishtaq(3.4, 5.4, BLUE); gp.position.set(0, 0, 3.2); ga.add(gp);
  shadowAll(ga); place(ga, -17, -4, Math.PI / 2); addObs(-17, -4, 6.6, 6.6); addObs(-13.8, -4, 1.2, 3.6);

  // ================= Shah-i-Zinda (east): avenue of blue tombs =================
  for (let i = 0; i < 4; i++) {
    for (const sx of [-1, 1]) {
      const t = new THREE.Group(); t.add(box(2.4, 2.6, 2.4, BRICK, 0, 1.3, 0)); const p = pishtaq(2.2, 3.4, i % 2 ? TURQ : BLUE); p.position.z = 1.2; p.rotation.y = 0; t.add(p);
      const dd = dome(1.0, i % 2 ? BLUE : TURQ, 2.6, true); dd.scale.y = 1.3; t.add(dd); shadowAll(t);
      place(t, 16 + sx * 2.6, -20 + i * 3.2, -sx * Math.PI / 2); addObs(16 + sx * 2.6, -20 + i * 3.2, 2.8, 2.8);
    }
  }
  pave(16, -15, 2.4, 14);

  // ================= Chorsu bazaar (center) with domed crossing =================
  const ch = new THREE.Group();
  for (const [x, z] of [[-2.4, -2.4], [2.4, -2.4], [-2.4, 2.4], [2.4, 2.4]]) ch.add(box(1.4, 3.4, 1.4, BRICK, x, 1.7, z));
  ch.add(box(6.2, 0.6, 6.2, BRICK, 0, 3.7, 0));
  const cd = dome(2.6, 0xc8b48a, 4.0); ch.add(cd);
  shadowAll(ch); place(ch, 0, 2); for (const [x, z] of [[-2.4, -2.4], [2.4, -2.4], [-2.4, 2.4], [2.4, 2.4]]) addObs(x, 2 + z, 1.5, 1.5);
  const stalls = [[-7, -1.2, 0xa8281c, [0x2e6fb5, 0xd4a017, 0xf5f0e0]], [-11, -1.2, 0x2e6fb5, [0xa8281c, 0x7a2a8a]], [7, -1.2, 0xd4a017, [0x6aa84a, 0xe8b400]], [11, -1.2, 0x7a2a8a, [0x2e6fb5, 0x1aa0c8, 0xf5f0e0]], [-7, 5.2, 0x2f8a4a, [0xd4a017]], [7, 5.2, 0xa8281c, [0xf5f0e0, 0xf5f0e0]]];
  for (const [x, z, c, gds] of stalls) { place(stall(c, gds), x, z, z < 2 ? Math.PI : 0); addObs(x, z, 2.4, 1.2); }
  // crier's platform
  const plat = new THREE.Group(); plat.add(box(2.6, 0.5, 1.8, BRICK, 0, 0.25, 0)); for (let i = 0; i < 5; i++) { const l = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 8), mat(i % 2 ? 0xff6b9a : 0xffd65c, { emissive: i % 2 ? 0xff6b9a : 0xffd65c, emissiveIntensity: 0.8 })); l.position.set(-1.2 + i * 0.6, 2.4, -0.8); plat.add(l); } for (const x of [-1.3, 1.3]) plat.add(box(0.08, 2.4, 0.08, 0x5a3a1a, x, 1.2, -0.8)); plat.add(box(2.7, 0.05, 0.05, 0x5a3a1a, 0, 2.4, -0.8));
  shadowAll(plat); place(plat, -4.6, 8.6); addObs(-4.6, 8.4, 2.6, 1.8);

  // ================= Caravanserai (south-east) =================
  const cs = new THREE.Group();
  cs.add(box(10, 3, 0.8, BRICK, 0, 1.5, -4)); cs.add(box(0.8, 3, 8, BRICK, 4.6, 1.5, 0)); cs.add(box(0.8, 3, 8, BRICK, -4.6, 1.5, 0));
  cs.add(box(3.6, 3, 0.8, BRICK, -3.2, 1.5, 4)); cs.add(box(3.6, 3, 0.8, BRICK, 3.2, 1.5, 4));
  const cp = pishtaq(3, 4.6, TURQ); cp.position.z = 4.2; cs.add(cp);
  for (let i = 0; i < 5; i++) cs.add(box(1.4, 1.8, 0.1, 0x3a2410, -3.6 + i * 1.8, 0.9, -3.55));
  shadowAll(cs); place(cs, 15, 13); addRect(10, 20, 8.6, 9.8); addRect(18.8, 20, 8.6, 17.4); addRect(10, 11.2, 8.6, 17.4); addRect(10, 13.3, 16.6, 17.4); addRect(16.7, 20, 16.6, 17.4);
  const camels = [];
  for (let i = 0; i < 4; i++) { const c = camel(i % 2 ? 0xb08850 : 0xc8a06a); c.scale.setScalar(0.85); place(c, 13 + (i % 2) * 3.4, 11.4 + Math.floor(i / 2) * 2.6, i * 0.8); camels.push(c); addObs(c.position.x, c.position.z, 1.4, 1.4); }
  updaters.push((dt, t) => camels.forEach((c, i) => { c.userData.body.rotation.x = Math.sin(t * 0.8 + i) * 0.03; }));
  for (let i = 0; i < 6; i++) { const b = box(0.7, 0.5, 0.5, [0xa8281c, 0x2e6fb5, 0xd4a017][i % 3], 17 + (i % 3) * 0.8, 0.25, 15.4 - Math.floor(i / 3) * 0.6); scene.add(b); }

  // ================= Timur's garden (south-west): silk tents, pool, elephants =================
  addWater(scene, updaters, -15, 15, 6, 3, '#3f9ab0');
  addObs(-15, 15, 6.2, 3.2);
  const tp = tentPavilion(0xa8281c, 5, 3.6); place(tp, -15, 20.4); addObs(-15, 20.4, 5.2, 3.8);
  const tp2 = tentPavilion(0x2e6fb5, 3, 2.6); place(tp2, -22, 13); addObs(-22, 13, 3.2, 2.8);
  scene.add(box(1.4, 0.8, 1, GOLD, -15, 0.4, 21.2, { metalness: 0.7, roughness: 0.3 }));
  for (let i = 0; i < 2; i++) { const e = elephant(); e.scale.setScalar(0.85); place(e, -21 + i * 3, 19 + i * 1.2, Math.PI / 2 + i * 0.4); addObs(e.position.x, e.position.z, 2.2, 2.2); updaters.push((dt, t) => { e.userData.trunk.rotation.x = Math.sin(t * 1.2 + i) * 0.35; }); }
  for (const [x, z] of [[-10, 11], [-20, 9], [-24, 18], [-10, 22], [-12, 18]]) { place(roundTree(0.9, 0x5a9a3a), x, z); addObs(x, z, 0.6, 0.6); }

  // ================= Paper mill on the Siab stream (north-west) =================
  addWater(scene, updaters, -22, -16, 3, 20, '#4f8fa8', 0.04);
  addRect(-23.6, -20.4, -26, -6);
  const mill = new THREE.Group(); mill.add(box(3, 2.4, 3, BRICK, 0, 1.2, 0)); mill.add(box(3.2, 0.2, 3.2, 0x7a4a22, 0, 2.5, 0));
  const wheel = new THREE.Group(); for (let i = 0; i < 8; i++) { const sp = box(0.1, 2.2, 0.3, 0x6b4423); sp.rotation.z = i * Math.PI / 8; wheel.add(sp); } const rim = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.08, 6, 20), mat(0x6b4423)); wheel.add(rim); wheel.rotation.y = Math.PI / 2; wheel.position.set(-1.8, 1.2, 0); mill.add(wheel);
  for (let i = 0; i < 3; i++) mill.add(box(0.9, 0.04, 0.7, 0xf5f0e0, 1.8, 0.8 + i * 0.3, -0.6 + i * 0.6)); // drying paper
  shadowAll(mill); place(mill, -18.4, -11); addObs(-18.4, -11, 3.2, 3.2);
  updaters.push(dt => { wheel.rotation.x += dt * 1.2; });

  // ================= Houses and poplars =================
  const houses = [[-8, -8, 0], [-12, -9, 0], [8, -8, 0], [6, 9.6, Math.PI], [-9, 9.6, 0], [22, -2, -Math.PI / 2], [-24, -2, Math.PI / 2], [6, 20, -Math.PI / 2], [-5, 22, Math.PI / 2], [23, 4, -Math.PI / 2], [-8, -25, 0], [10, -25, 0]];
  houses.forEach(([x, z, r], i) => { place(flatHouse(3.2, 3, 2.2 + (i % 3) * 0.3, [0xd8c4a0, 0xcfb48a, 0xe0ccaa][i % 3]), x, z, r); addObs(x, z, 3.6, 3.6); });
  for (const [x, z] of [[-3, -10], [3, -10], [-3, 14], [3, 14], [-3, 20], [3, 20], [12, -2.6], [-12, -2.6], [24, -12], [24, 22], [-26, 24], [10, 24], [-26, -26]]) { place(poplar(6 + (x * z % 3)), x, z); addObs(x, z, 0.5, 0.5); }
  // distant mountains (Zarafshan range)
  for (let i = 0; i < 7; i++) { const m = new THREE.Mesh(new THREE.ConeGeometry(16, 12 + i % 3 * 4, 6), mat(0x8a8a7a)); m.position.set(-60 + i * 20, 6, -70); scene.add(m); const s = new THREE.Mesh(new THREE.ConeGeometry(5, 4, 6), mat(0xf2f4f5)); s.position.set(-60 + i * 20, 12 + i % 3 * 4 - 1.5, -70); scene.add(s); }
  addClouds(scene, updaters, 5);

  const portal = addPortal(scene, updaters, 0, 24.5);
  return { obstacles, updaters, portal, groundY: () => 0, portalPos: [0, 24.5] };
}
