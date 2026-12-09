// Blocky Hanoi, Sunday 2 September 1945, Independence Day: Ba Đình square with the wooden platform where the
// Declaration of Independence is read, red flags with the gold star, banners, the yellow French colonial palace,
// villas with green shutters, flame trees, the One Pillar Pagoda nearby, a rice storehouse for famine relief,
// a classroom for the literacy campaign, bicycles, a phở stall and the crowds.
import * as THREE from 'three';
import { createWorld, addPortal, addClouds, addWater, roundTree, box, mat } from './common.js';

const RED = 0xd42a1c, GOLD = 0xf0c020, YEL = 0xe8c878;

function flag(scene, updaters, x, z, h = 7) {
  scene.add(box(0.15, h, 0.15, 0xe8e8e8, x, h / 2, z));
  const f = new THREE.Group(); f.add(box(2.2, 1.4, 0.05, RED, 1.1, 0, 0));
  const star = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.07, 5), mat(GOLD)); star.rotation.x = Math.PI / 2; star.position.set(1.1, 0, 0.03); f.add(star);
  f.position.set(x, h - 0.9, z); scene.add(f); updaters.push((dt, t) => { f.rotation.y = Math.sin(t * 1.5 + x * 0.7) * 0.28; });
}
function villa(c = YEL) {
  const g = new THREE.Group(); g.add(box(7, 6, 6, c, 0, 3, 0)); g.add(box(7.6, 0.4, 6.6, 0xa8543a, 0, 6.2, 0));
  const roof = new THREE.Mesh(new THREE.ConeGeometry(5.2, 2.4, 4), mat(0xa8543a)); roof.rotation.y = Math.PI / 4; roof.scale.set(1, 1, 0.85); roof.position.y = 7.6; g.add(roof);
  for (let r = 0; r < 2; r++) for (const x of [-2.2, 0, 2.2]) { g.add(box(1, 1.6, 0.1, 0x2a5a3a, x, 1.4 + r * 2.8, 3.02)); }
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return g;
}

export function buildHanoi(scene, lowGfx = false) {
  const W = createWorld(scene, { lowGfx, sky: 0xa8c8e0, fog: 0xd0d8d8, hemi: 0xfff6e8, hemiGround: 0x6a7a4a, sunI: 2.3, ground: ['#7aa04a', '#84aa52', '#709642'], paving: ['#c8b898', '#d0c0a0', '#c0b090'], sunPos: [12, 32, 10] });
  const { obstacles, updaters, addObs, addRect, place, pave, shadowAll } = W;
  pave(0, 6, 5, 40); pave(0, -4, 50, 5);
  // ================= The platform at Ba Đình (north) =================
  const pl = new THREE.Group(); pl.add(box(12, 2, 6, 0x8a5a3a, 0, 1, 0)); pl.add(box(12.4, 0.2, 6.4, RED, 0, 2.05, 0));
  for (const x of [-5.6, 5.6]) pl.add(box(0.3, 5, 0.3, 0x6a3a1a, x, 4.5, -2.6)); pl.add(box(12, 1.2, 0.2, RED, 0, 6.6, -2.6)); pl.add(box(8, 0.25, 0.22, GOLD, 0, 6.6, -2.48));
  for (let i = 0; i < 4; i++) pl.add(box(1.6, 0.3, 0.6, 0x7a4a2a, -3 + i * 2, 0.15 + i * 0.3, 3.4 + i * 0.01));
  shadowAll(pl); place(pl, 0, -22); addObs(0, -22, 12.4, 6.4);
  flag(scene, updaters, 0, -26, 12);
  for (const x of [-12, -7, 7, 12]) flag(scene, updaters, x, -16);
  // banners on poles across the square
  for (const z of [-12, 4]) { for (const x of [-16, 16]) scene.add(box(0.15, 6, 0.15, 0x6a3a1a, x, 3, z)); scene.add(box(30, 0.8, 0.1, RED, 0, 5.6, z)); scene.add(box(22, 0.2, 0.12, GOLD, 0, 5.6, z + 0.01)); }
  // ================= The Governor-General's palace (north-west) =================
  const pal = new THREE.Group(); pal.add(box(16, 9, 8, YEL, 0, 4.5, 0)); pal.add(box(5, 12, 8.4, YEL, 0, 6, 0)); pal.add(box(16.4, 0.5, 8.4, 0xd8b868, 0, 9.2, 0));
  for (let r = 0; r < 2; r++) for (let i = 0; i < 7; i++) pal.add(box(1, 2, 0.1, 0x2a5a3a, -6.6 + i * 2.2, 2 + r * 3.8, 4.02));
  shadowAll(pal); place(pal, -24, -26, 0.35);
  // ================= One Pillar Pagoda (west), on its pond =================
  addWater(scene, updaters, -24, 8, 9, 9, '#4a7a6a', 0.006); addRect(-28.5, -19.5, 3.5, 12.5);
  const pg = new THREE.Group(); pg.add(new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.7, 3, 10), mat(0x9a8a7a))); pg.children[0].position.y = 1.5; pg.add(box(3, 2, 3, 0x8a3a2a, 0, 3.8, 0));
  const pr = new THREE.Mesh(new THREE.ConeGeometry(2.8, 1.6, 4), mat(0x5a3a2a)); pr.rotation.y = Math.PI / 4; pr.position.y = 5.6; pg.add(pr); shadowAll(pg); place(pg, -24, 8);
  // ================= Rice storehouse (east) =================
  const st = new THREE.Group(); st.add(box(6, 4, 5, 0xb8a888, 0, 2, 0)); const sr = new THREE.Mesh(new THREE.ConeGeometry(4.6, 2.2, 4), mat(0x7a6a4a)); sr.rotation.y = Math.PI / 4; sr.scale.set(1, 1, 0.8); sr.position.y = 5.1; st.add(sr);
  for (let i = 0; i < 4; i++) { const jar = new THREE.Mesh(new THREE.SphereGeometry(0.45, 10, 8), mat(0x8a5a3a)); jar.scale.y = 1.2; jar.position.set(-1.8 + i * 1.2, 0.5, 2.9); st.add(jar); }
  shadowAll(st); place(st, 16, 8, -Math.PI / 2); addObs(16, 8, 5.4, 6.4);
  // ================= Classroom (east, south) =================
  const cl = villa(0xe8dcc0); cl.add(box(3, 1.2, 0.1, 0x2a3a2a, 0, 4.6, 3.04)); place(cl, 18, 18, -Math.PI / 2); addObs(18, 18, 6.4, 7.4);
  place(villa(), 20, -8, -Math.PI / 2); addObs(20, -8, 6.4, 7.4);
  place(villa(0xe8c0a0), -20, 20, Math.PI / 2); addObs(-20, 20, 6.4, 7.4);
  // ================= Phở stall (west of the road) and bicycles =================
  const pho = new THREE.Group(); pho.add(box(2.6, 0.9, 1.2, 0x6a4a2a, 0, 0.45, 0)); const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.4, 0.6, 12), mat(0x8a8a8a, { metalness: 0.5 })); pot.position.set(-0.6, 1.2, 0); pho.add(pot);
  for (let i = 0; i < 3; i++) pho.add(box(0.5, 0.35, 0.5, 0x7a5a3a, -1 + i, 0.18, 1.4)); shadowAll(pho); place(pho, -8, 10, Math.PI / 2); addObs(-8, 10, 1.6, 3);
  const steam = []; for (let i = 0; i < 4; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.2, 6, 4), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5 })); m.userData.ph = i / 4; scene.add(m); steam.push(m); }
  updaters.push((dt, t) => steam.forEach(m => { const u = (t * 0.5 + m.userData.ph) % 1; m.position.set(-8, 1.6 + u * 1.6, 10.6); m.scale.setScalar(1 + u * 2); m.material.opacity = 0.5 * (1 - u); }));
  for (const [x, z, r] of [[5, 12, 0.2], [5.6, 13.2, 0.1], [-5, -8, 1.4]]) {
    const b = new THREE.Group(); for (const dz of [-0.55, 0.55]) { const w = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.05, 6, 16), mat(0x1b1b1b)); w.rotation.y = Math.PI / 2; w.position.set(0, 0.45, dz); b.add(w); } b.add(box(0.06, 0.06, 1.1, 0x2a2a2a, 0, 0.75, 0)); b.add(box(0.06, 0.6, 0.06, 0x2a2a2a, 0, 0.6, 0.2));
    b.rotation.y = r; b.position.set(x, 0, z); scene.add(b);
  }
  // ================= Flame trees =================
  for (const [x, z] of [[-10, -12], [10, -12], [-12, 22], [10, 22], [-30, -6], [26, 0], [-14, 0], [12, 2]]) { place(roundTree(1.5, (x + z) % 3 === 0 ? 0xc8502a : 0x4a7a2a), x, z); addObs(x, z, 1, 1); }
  addClouds(scene, updaters, 5);
  const portal = addPortal(scene, updaters, 0, 25.5);
  return { obstacles, updaters, portal, groundY: () => 0, portalPos: [0, 25.5] };
}
