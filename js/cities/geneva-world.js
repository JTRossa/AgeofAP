// Blocky Geneva, May 1980: the Palais des Nations with its row of flags, where the World Health Assembly meets;
// the World Health Organization headquarters raised on pillars; a records building; the Red Cross with its flag;
// a lakeside café; Lake Geneva with the Jet d'Eau fountain; and the snowy Alps behind.
import * as THREE from 'three';
import { createWorld, addPortal, addClouds, addWater, roundTree, cypress, box, mat } from './common.js';

function longBlock(w, h, d, c, win = 0x4a6a8a, rows = 3) {
  const g = new THREE.Group(); g.add(box(w, h, d, c, 0, h / 2, 0));
  for (let i = 0; i < rows; i++) for (let k = 0; k < Math.floor(w / 1.6); k++) g.add(box(0.9, 1.1, 0.1, win, -w / 2 + 1 + k * 1.6, 1.2 + i * (h - 1.6) / rows, d / 2 + 0.02));
  g.add(box(w + 0.3, 0.3, d + 0.3, 0xb8b4ac, 0, h + 0.15, 0));
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return g;
}

export function buildGeneva(scene, lowGfx = false) {
  const W = createWorld(scene, { lowGfx, sky: 0xa8cce8, fog: 0xd0dce8, hemi: 0xffffff, hemiGround: 0x6a7a5a, sunI: 2.4, ground: ['#6a9a4a', '#74a452', '#609042'], paving: ['#c8c4bc', '#d4d0c8', '#bcb8b0'], sunPos: [-10, 34, 14] });
  const { obstacles, updaters, addObs, addRect, place, pave, shadowAll } = W;
  pave(0, 4, 6, 44); pave(0, -6, 56, 6);
  // ================= Lake Geneva and the Jet d'Eau (east) =================
  addWater(scene, updaters, 40, 0, 26, 100, '#3a7aa8', 0.006); addRect(27, 60, -50, 50);
  const jet = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.5, 22, 8), new THREE.MeshBasicMaterial({ color: 0xf4faff, transparent: true, opacity: 0.75 }));
  jet.position.set(36, 11, -8); scene.add(jet);
  const spray = new THREE.Mesh(new THREE.SphereGeometry(1.6, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5 })); spray.position.set(36, 22, -8); scene.add(spray);
  updaters.push((dt, t) => { jet.scale.y = 0.96 + Math.sin(t * 3) * 0.04; spray.scale.setScalar(1 + Math.sin(t * 2.2) * 0.15); });
  scene.add(box(1.4, 0.4, 10, 0x9a9a9a, 32, 0.2, -10));
  // ================= The Alps (far north and east) =================
  for (let i = 0; i < 6; i++) { const m = new THREE.Group(); const rock = new THREE.Mesh(new THREE.ConeGeometry(12 + (i % 3) * 3, 16 + (i % 2) * 6, 6), mat(0x7a8a9a)); rock.position.y = 8; m.add(rock); const snow = new THREE.Mesh(new THREE.ConeGeometry(5, 6, 6), mat(0xffffff)); snow.position.y = 14 + (i % 2) * 3; m.add(snow); m.position.set(-50 + i * 22, -2, -62); scene.add(m); }
  // ================= Palais des Nations and the flags (north) =================
  const pal = longBlock(30, 9, 7, 0xf0ece0, 0x5a6a7a, 3); for (let i = 0; i < 8; i++) pal.add(box(0.8, 9, 0.8, 0xf8f4ea, -10.5 + i * 3, 4.5, 3.9));
  shadowAll(pal); place(pal, 0, -28); addObs(0, -28, 30.4, 8.4);
  const FC = [0xc8281c, 0x2a6ab8, 0x2f8a4a, 0xe8c020, 0x1b1b1b, 0xe8e8e8, 0x7a3a8a, 0xe07a2a, 0x2a8a8a, 0x8a2a2a];
  for (let i = 0; i < 10; i++) { const x = -13.5 + i * 3; scene.add(box(0.12, 6, 0.12, 0xd8d8d8, x, 3, -20)); const f = box(1.3, 0.85, 0.05, FC[i], x + 0.65, 5.4, -20); scene.add(f); updaters.push((dt, t) => { f.rotation.y = Math.sin(t * 1.4 + i) * 0.3; }); }
  // ================= WHO headquarters, raised on pillars (west) =================
  const who = new THREE.Group(); const body = longBlock(16, 6, 6, 0xe8e8e4, 0x3a5a7a, 3); body.position.y = 3; who.add(body);
  for (let i = 0; i < 6; i++) who.add(box(0.6, 3, 0.6, 0xc8c4bc, -7 + i * 2.8, 1.5, 0));
  who.add(box(3, 1.8, 0.12, 0x5a9ad8, 0, 7.4, 3.08)); const em = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.12, 6, 16), mat(0xffffff)); em.position.set(0, 7.4, 3.16); who.add(em);
  shadowAll(who); place(who, -21, -6, Math.PI / 2); addObs(-21, -6, 6.4, 16.4);
  // ================= Records building (east) =================
  place(longBlock(12, 7, 7, 0xd8d0c0, 0x4a5a6a, 3), 20, 8, -Math.PI / 2); addObs(20, 8, 7.4, 12.4);
  // ================= Red Cross (south-west) =================
  const rc = longBlock(10, 6, 6, 0xe8e4dc, 0x4a5a6a, 2); rc.add(box(0.15, 7, 0.15, 0xd8d8d8, 5.6, 3.5, 3.4)); const fl = new THREE.Group(); fl.add(box(1.8, 1.2, 0.05, 0xffffff, 0.9, 0, 0)); fl.add(box(1.0, 0.3, 0.06, 0xd42a1c, 0.9, 0, 0)); fl.add(box(0.3, 1.0, 0.06, 0xd42a1c, 0.9, 0, 0)); fl.position.set(5.6, 6.4, 3.4); rc.add(fl);
  updaters.push((dt, t) => { fl.rotation.y = Math.sin(t * 1.3) * 0.3; });
  shadowAll(rc); place(rc, -22, 18, Math.PI / 2); addObs(-22, 18, 6.4, 10.4);
  // ================= Lakeside café (west of the road) =================
  const cafe = new THREE.Group(); cafe.add(box(5, 3, 4, 0xe8d8b8, 0, 1.5, 0)); cafe.add(box(5.4, 0.25, 4.4, 0x2a5a3a, 0, 3.1, 0)); cafe.add(box(5.2, 0.6, 1.2, 0xc8281c, 0, 2.6, 2.4));
  shadowAll(cafe); place(cafe, -12, 10, Math.PI / 2); addObs(-12, 10, 4.4, 5.4);
  for (const [x, z] of [[-8, 7], [-8, 13]]) { const t = new THREE.Group(); t.add(box(1, 0.08, 1, 0xf0f0f0, 0, 0.8, 0)); t.add(box(0.1, 0.8, 0.1, 0x6a6a6a, 0, 0.4, 0)); for (const dx of [-0.8, 0.8]) t.add(box(0.4, 0.5, 0.4, 0x2a5a3a, dx, 0.25, 0)); place(t, x, z); addObs(x, z, 1.4, 1); }
  // ================= Trees and paths =================
  for (const [x, z] of [[-10, -14], [10, -14], [8, 4], [-4, 26], [12, 22], [-30, 4], [22, 22], [-14, 0], [24, -12]]) { place(roundTree(1.3, 0x4a7a3a), x, z); addObs(x, z, 1, 1); }
  for (const [x, z] of [[-16, -16], [16, -16]]) { place(cypress(5), x, z); addObs(x, z, 0.8, 0.8); }
  addClouds(scene, updaters, 4);
  const portal = addPortal(scene, updaters, 0, 25.5);
  return { obstacles, updaters, portal, groundY: () => 0, portalPos: [0, 25.5] };
}
