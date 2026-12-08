// Blocky Shanghai, late October 1937: the south bank of Suzhou Creek in the International Settlement, where crowds
// watched the battle across the water; the Sihang Warehouse on the north bank flying the Chinese flag, with smoke
// rising from burning Zhabei behind it; a guarded bridge; a refugee camp of mats and tents; a Red Cross station;
// and the stone banks of the Bund on the Huangpu, with a Japanese cruiser moored offshore.
import * as THREE from 'three';
import { createWorld, addPortal, addClouds, addWater, roundTree, box, mat } from './common.js';

const STONE = 0xd8d0c0, GREY = 0x8a8a88;

function bank(h = 10, w = 7) { const g = new THREE.Group(); g.add(box(w, h, 7, STONE, 0, h / 2, 0)); for (let i = 0; i < 4; i++) g.add(box(0.6, h * 0.6, 0.6, 0xe8e0d0, -w / 2 + 1 + i * (w - 2) / 3, h * 0.3, 3.6)); for (let r = 0; r < 3; r++) for (let i = 0; i < 3; i++) g.add(box(0.9, 1.2, 0.1, 0x2a3a4a, -w / 3 + i * w / 3, h * 0.65 + r * 1.6 - 1, 3.55)); g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return g; }

export function buildShanghai(scene, lowGfx = false) {
  const W = createWorld(scene, { lowGfx, sky: 0xa0a4a8, fog: 0xb0b0ac, hemi: 0xf0ece4, hemiGround: 0x5a5a58, sunI: 1.9, ground: ['#8a8878', '#949282', '#80806e'], paving: ['#a8a294', '#b2ac9e', '#9e988a'], sunPos: [-10, 30, 14] });
  const { obstacles, updaters, addObs, addRect, place, pave, shadowAll } = W;
  pave(0, 4, 40, 4); pave(0, 12, 4, 26); pave(0, -4, 30, 6);

  // ================= Suzhou Creek (north) and the Huangpu (east) =================
  addWater(scene, updaters, 0, -14, 140, 8, '#5a5a4a', 0.008); addRect(-70, 70, -18, -10);
  addWater(scene, updaters, 45, 0, 34, 140, '#6a6a5a', 0.01); addRect(28, 70, -70, 70);
  scene.add(box(1, 0.6, 60, GREY, 27.8, 0.3, 4)); scene.add(box(60, 0.6, 1, GREY, -2, 0.3, -9.6));
  // the bridge, closed with sandbags and wire halfway across
  scene.add(box(4, 0.4, 9, GREY, 0, 0.6, -14)); for (const x of [-2, 2]) scene.add(box(0.2, 1, 9, 0x6a6a68, x, 1.2, -14));
  for (let i = 0; i < 3; i++) scene.add(box(1.2, 0.6, 0.8, 0xa89a78, -1.2 + i * 1.2, 1.1, -12.6)); addRect(-2, 2, -13.2, -12);
  // ================= North bank: the Sihang Warehouse and burning Zhabei =================
  const wh = new THREE.Group(); wh.add(box(20, 12, 10, 0x9a9488, 0, 6, 0)); for (let r = 0; r < 4; r++) for (let i = 0; i < 8; i++) wh.add(box(1.2, 1.4, 0.1, 0x2a2a2a, -8.4 + i * 2.4, 2.4 + r * 2.6, 5.05));
  wh.add(box(0.15, 4, 0.15, 0x3a3a3a, 4, 14, 0)); const flag = new THREE.Group(); flag.add(box(2.6, 1.7, 0.05, 0xc8281c, 1.3, 0, 0)); flag.add(box(1.3, 0.85, 0.06, 0x1f3a8a, 0.65, 0.43, 0)); flag.position.set(4, 15.2, 0); wh.add(flag);
  shadowAll(wh); place(wh, -8, -26);
  updaters.push((dt, t) => { flag.rotation.y = Math.sin(t * 1.8) * 0.25; });
  const puffs = []; for (let i = 0; i < (lowGfx ? 6 : 16); i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1.4, 8, 6), new THREE.MeshStandardMaterial({ color: 0x3a3a3a, transparent: true, opacity: 0.5, depthWrite: false })); m.userData = { x: -30 + (i % 8) * 8, z: -34 - (i % 3) * 4, ph: i / 7 }; scene.add(m); puffs.push(m); }
  updaters.push((dt, t) => puffs.forEach(m => { const u = (t * 0.08 + m.userData.ph) % 1; m.position.set(m.userData.x + u * 6, 2 + u * 22, m.userData.z); m.scale.setScalar(1 + u * 3); m.material.opacity = 0.55 * (1 - u); }));
  // ================= The Bund (east) and the Japanese cruiser =================
  for (const [z, h] of [[-4, 11], [6, 14], [15, 9]]) { place(bank(h), 20, z, Math.PI / 2); addObs(20, z, 7.4, 7.4); }
  const clock = new THREE.Group(); clock.add(box(3, 8, 3, STONE, 0, 18, 0)); clock.add(box(2.4, 2.4, 0.1, 0xf0ebe0, 0, 19, 1.56)); place(clock, 20, 6, Math.PI / 2);
  const cr = new THREE.Group(); cr.add(box(5, 3, 26, 0x5a5e64, 0, 1.5, 0)); cr.add(box(4, 2.4, 8, 0x6a6e74, 0, 4, -2)); for (const z of [-3, 1]) { const f = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.8, 5, 12), mat(0x3a3e44)); f.position.set(0, 7, z); cr.add(f); } cr.add(box(0.2, 12, 0.2, 0x2a2a2a, 0, 8, -6));
  cr.traverse(m => { if (m.isMesh) m.castShadow = true; }); place(cr, 40, 2, 0.05);
  // ================= Refugee camp (west) and Red Cross station =================
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const x = -22 + i * 3.4, z = 2 + j * 3.4; const tnt = new THREE.Mesh(new THREE.ConeGeometry(1.3, 1.6, 4), mat([0xc8b898, 0xb8a888, 0xd8c8a8][(i + j) % 3])); tnt.rotation.y = Math.PI / 4; tnt.position.set(x, 0.8, z); tnt.castShadow = true; scene.add(tnt); addObs(x, z, 1.8, 1.8); }
  for (let i = 0; i < 6; i++) scene.add(box(1.6, 0.05, 1, [0x8a6a4a, 0x6a5a4a, 0x9a8a6a][i % 3], -21 + (i % 3) * 3.4, 0.05, 13 + Math.floor(i / 3) * 2));
  const rc = new THREE.Group(); rc.add(box(6, 3, 4, 0xf0ebe0, 0, 1.5, 0)); rc.add(box(1.2, 0.3, 0.1, 0xc8281c, 0, 2.4, 2.05)); rc.add(box(0.3, 1.2, 0.1, 0xc8281c, 0, 2.4, 2.06));
  shadowAll(rc); place(rc, 11, 6, -Math.PI / 2); addObs(11, 6, 4.4, 6.4);
  // sandbag checkpoint
  for (let i = 0; i < 4; i++) scene.add(box(1.2, 0.5, 0.7, 0xa89a78, -6 + i * 1.3, 0.25 + (i % 2) * 0.5, -7.6)); addRect(-6.6, -1.4, -8, -7.2);
  for (const [x, z] of [[-6, 18], [6, 18], [-26, -4], [14, 18]]) { place(roundTree(1.4, 0x6a7a3a), x, z); addObs(x, z, 1, 1); }
  addClouds(scene, updaters, 4);
  const portal = addPortal(scene, updaters, 0, 25.5);
  return { obstacles, updaters, portal, groundY: () => 0, portalPos: [0, 25.5] };
}
