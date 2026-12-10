// Blocky Silicon Valley, August 1995: low glass office parks, a start-up in a garage, a network operations center with
// satellite dishes, a chip fab, the last apricot orchard of the "Valley of Heart's Delight", a taqueria, a university
// tower to the north, palm trees, and a freeway full of cars.
import * as THREE from 'three';
import { createWorld, addPortal, addClouds, palm, roundTree, box, mat } from './common.js';

function office(w, h, d, c = 0xe8e4dc, glass = 0x3a6a8a) {
  const g = new THREE.Group(); g.add(box(w, h, d, c, 0, h / 2, 0));
  for (let i = 0; i < Math.floor(h / 2.6); i++) g.add(box(w + 0.05, 1.6, d + 0.05, glass, 0, 1.4 + i * 2.6, 0));
  g.add(box(w + 0.3, 0.3, d + 0.3, 0xc8c4bc, 0, h + 0.15, 0));
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return g;
}
function car(c) {
  const g = new THREE.Group(); g.add(box(1.7, 0.7, 3.6, c, 0, 0.6, 0)); g.add(box(1.5, 0.6, 1.8, 0x5a7a9a, 0, 1.2, -0.2));
  for (const dx of [-0.85, 0.85]) for (const dz of [-1.2, 1.2]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.25, 10), mat(0x1b1b1b)); w.rotation.z = Math.PI / 2; w.position.set(dx, 0.32, dz); g.add(w); }
  return g;
}

export function buildSiliconValley(scene, lowGfx = false) {
  const W = createWorld(scene, { lowGfx, sky: 0x9ac8ec, fog: 0xc8dcec, hemi: 0xffffff, hemiGround: 0x8a8a6a, sunI: 2.6, ground: ['#9ab04a', '#a4ba52', '#8ea442'], paving: ['#c8c8c4', '#d4d4d0', '#bcbcb8'], sunPos: [-14, 34, 12] });
  const { obstacles, updaters, addObs, addRect, place, pave, shadowAll } = W;
  pave(0, 4, 6, 44); pave(0, -6, 56, 6);
  // ================= Freeway along the far south-east, with traffic =================
  scene.add(box(8, 0.1, 90, 0x5a5a5a, 34, 0.05, 0)); for (let z = -44; z < 44; z += 4) scene.add(box(0.2, 0.11, 2, 0xf0f0f0, 34, 0.06, z));
  addRect(29.5, 40, -46, 46);
  const CC = [0xc8281c, 0x2a6ab8, 0xe8e8e8, 0x1b1b1b, 0xe8c020, 0x2f8a4a];
  for (let i = 0; i < 6; i++) { const c = car(CC[i]); scene.add(c); const lane = i % 2 ? 32.2 : 35.8, dir = i % 2 ? 1 : -1, off = i * 14; updaters.push((dt, t) => { const z = ((t * 6 + off) % 90) - 45; c.position.set(lane, 0, dir * z); c.rotation.y = dir > 0 ? 0 : Math.PI; }); }
  // ================= The university tower (north) =================
  const tw = new THREE.Group(); tw.add(box(5, 18, 5, 0xe8d8b0, 0, 9, 0)); tw.add(box(5.6, 1, 5.6, 0xd8c8a0, 0, 18.5, 0));
  const dome = new THREE.Mesh(new THREE.SphereGeometry(2.4, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat(0xc8682a)); dome.position.y = 19; tw.add(dome);
  for (let i = 0; i < 4; i++) tw.add(box(1, 2.2, 0.1, 0x3a3a3a, 0, 15.5, 2.52).rotateY(0));
  tw.add(box(14, 4, 5, 0xe8d8b0, 0, 2, 4)); const roof = box(14.6, 0.5, 5.6, 0xc8682a, 0, 4.2, 4); tw.add(roof);
  for (let i = 0; i < 6; i++) { const a = new THREE.Mesh(new THREE.TorusGeometry(0.8, 0.18, 6, 12, Math.PI), mat(0xd8c8a0)); a.position.set(-5 + i * 2, 2.2, 6.52); tw.add(a); }
  shadowAll(tw); place(tw, 0, -28); addObs(0, -27, 14.6, 10);
  // ================= Network operations center with satellite dishes (west) =================
  const noc = office(12, 6, 9, 0xd8dce0, 0x2a4a6a); place(noc, -21, -6, Math.PI / 2); addObs(-21, -6, 9.4, 12.4);
  for (const [dx, dz, s] of [[-18, -14, 1.4], [-23, -14, 1]]) { const d = new THREE.Group(); d.add(box(0.3, 2, 0.3, 0x8a8a8a, 0, 1, 0)); const dish = new THREE.Mesh(new THREE.SphereGeometry(1.6 * s, 16, 8, 0, Math.PI * 2, 0, Math.PI / 3), mat(0xf0f0f0, { side: THREE.DoubleSide })); dish.rotation.x = -Math.PI / 2.6; dish.position.y = 2.4; d.add(dish); shadowAll(d); place(d, dx, dz); addObs(dx, dz, 1.2, 1.2); updaters.push((dt, t) => { d.rotation.y = Math.sin(t * 0.2 + dx) * 0.6; }); }
  // ================= Office park, a start-up in a garage (east) =================
  place(office(16, 7, 8, 0xe8e4dc, 0x3a6a8a), 21, 8, -Math.PI / 2); addObs(21, 8, 8.4, 16.4);
  const gar = new THREE.Group(); gar.add(box(6, 3, 5, 0xe8d8c0, 0, 1.5, 0)); const gr = new THREE.Mesh(new THREE.ConeGeometry(4.4, 1.6, 4), mat(0x6a5a4a)); gr.rotation.y = Math.PI / 4; gr.scale.set(1, 1, 0.8); gr.position.y = 3.8; gar.add(gr);
  gar.add(box(4, 2.2, 0.1, 0xf0f0f0, 0, 1.1, 2.52)); gar.add(box(2, 0.8, 1, 0x5a5a6a, -1, 0.8, 1.4)); gar.add(box(0.8, 0.6, 0.6, 0xd8d8d0, -1, 1.5, 1.4));
  shadowAll(gar); place(gar, 18, -12, -Math.PI / 2); addObs(18, -12, 5.4, 6.4);
  // ================= Chip fab with cleanroom (north-east) =================
  const fab = office(10, 5, 8, 0xf0f0f0, 0xa8c8d8); fab.add(box(1, 3, 1, 0x9a9a9a, 3, 6.5, 2)); fab.add(box(1, 3, 1, 0x9a9a9a, 3, 6.5, -2)); place(fab, 12, -22); addObs(12, -22, 10.4, 8.4);
  // ================= The apricot orchard (south-west) =================
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const x = -28 + c * 4, z = 14 + r * 4; place(roundTree(1.0, 0x5a8a3a), x, z); addObs(x, z, 0.8, 0.8); }
  const shed = new THREE.Group(); shed.add(box(4, 2.6, 3, 0xa87a4a, 0, 1.3, 0)); shed.add(box(4.4, 0.2, 3.4, 0x6a4a2a, 0, 2.7, 0)); for (let i = 0; i < 3; i++) shed.add(box(0.8, 0.5, 0.6, 0xe8a040, -1.2 + i * 1.2, 0.25, 1.9));
  shadowAll(shed); place(shed, -14, 20); addObs(-14, 20, 4.4, 3.4);
  // ================= Taqueria (west of the road) =================
  const tq = new THREE.Group(); tq.add(box(5, 3, 4, 0xe8c070, 0, 1.5, 0)); tq.add(box(5.6, 0.3, 4.6, 0x2f8a4a, 0, 3.15, 0)); tq.add(box(4, 0.8, 0.1, 0xc8281c, 0, 2.6, 2.04));
  tq.add(box(3.4, 1.4, 0.1, 0x6a8aa8, 0, 1.4, 2.03)); shadowAll(tq); place(tq, -12, 10, Math.PI / 2); addObs(-12, 10, 4.4, 5.4);
  for (const [x, z] of [[-8, 7], [-8, 13]]) { const t = new THREE.Group(); t.add(box(1.2, 0.1, 1.2, 0xe8e8e8, 0, 0.8, 0)); t.add(box(0.1, 0.8, 0.1, 0x8a8a8a, 0, 0.4, 0)); const u = new THREE.Mesh(new THREE.ConeGeometry(1.2, 0.5, 8), mat(0xc8281c)); u.position.y = 2.2; t.add(u); t.add(box(0.05, 1.5, 0.05, 0x8a8a8a, 0, 1.5, 0)); place(t, x, z); addObs(x, z, 1.2, 1.2); }
  // a billboard
  const bb = new THREE.Group(); for (const dx of [-2.5, 2.5]) bb.add(box(0.3, 5, 0.3, 0x6a6a6a, dx, 2.5, 0)); bb.add(box(7, 2.6, 0.2, 0x1b3a6a, 0, 6, 0)); bb.add(box(5.6, 0.5, 0.22, 0xffffff, 0, 6.4, 0)); bb.add(box(4, 0.4, 0.22, 0x7ad0ff, 0, 5.6, 0));
  shadowAll(bb); place(bb, 26, -4, -Math.PI / 2); addObs(26, -4, 1, 7);
  for (const [x, z] of [[-10, -12], [10, -12], [8, 4], [-4, 26], [12, 22], [-30, 4], [26, 22]]) { place(palm(5), x, z); addObs(x, z, 0.8, 0.8); }
  addClouds(scene, updaters, 3);
  const portal = addPortal(scene, updaters, 0, 25.5);
  return { obstacles, updaters, portal, groundY: () => 0, portalPos: [0, 25.5] };
}
