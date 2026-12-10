// Blocky Nairobi, July 1985: the Kenyatta International Conference Centre (a round tower with a saddle-shaped crown,
// beside its cone-roofed amphitheater) hosting the UN World Conference on Women; the University of Nairobi with
// Forum '85 banners; a Green Belt Movement tree nursery full of seedlings; a matatu stop; acacias, the Ngong Hills,
// and a bare, eroded hillside waiting for trees.
import * as THREE from 'three';
import { createWorld, addPortal, addClouds, roundTree, box, mat } from './common.js';

function acacia(s = 1) {
  const g = new THREE.Group(); g.add(box(0.35 * s, 3.2 * s, 0.35 * s, 0x5a4030, 0, 1.6 * s, 0));
  const top = new THREE.Mesh(new THREE.CylinderGeometry(2.6 * s, 2.2 * s, 0.7 * s, 10), mat(0x5a8a3a)); top.position.y = 3.4 * s; g.add(top);
  g.traverse(m => { if (m.isMesh) m.castShadow = true; }); return g;
}
function hall(w, h, d, c, win = 0x4a6a8a) {
  const g = new THREE.Group(); g.add(box(w, h, d, c, 0, h / 2, 0));
  for (let i = 0; i < Math.floor(h / 2); i++) g.add(box(w + 0.04, 0.6, d + 0.04, win, 0, 1.2 + i * 2, 0));
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return g;
}

export function buildNairobi(scene, lowGfx = false) {
  const W = createWorld(scene, { lowGfx, sky: 0xb0c8dc, fog: 0xd0d8dc, hemi: 0xfff8ee, hemiGround: 0x7a6a4a, sunI: 2.2, ground: ['#7a9a4a', '#84a452', '#6e8e42'], paving: ['#b8a890', '#c4b49a', '#ac9c84'], sunPos: [10, 30, 14] });
  const { obstacles, updaters, addObs, addRect, place, pave, shadowAll } = W;
  pave(0, 4, 6, 44); pave(0, -6, 56, 6);
  // ================= Kenyatta International Conference Centre (north) =================
  const kicc = new THREE.Group();
  const tw = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 3.6, 22, 16), mat(0xc87a4a)); tw.position.y = 11; kicc.add(tw);
  for (let i = 0; i < 9; i++) { const b = new THREE.Mesh(new THREE.CylinderGeometry(3.65, 3.65, 0.6, 16), mat(0x3a4a5a)); b.position.y = 2.6 + i * 2.2; kicc.add(b); }
  const crown = new THREE.Mesh(new THREE.CylinderGeometry(4.6, 3.8, 1.8, 16), mat(0xe8dcc8)); crown.position.y = 22.9; kicc.add(crown);
  kicc.add(box(1.2, 2.4, 1.2, 0xe8dcc8, 0, 24.6, 0));
  const amph = new THREE.Mesh(new THREE.ConeGeometry(6, 5, 12), mat(0xb86a3a)); amph.position.set(-10, 4.4, 1); kicc.add(amph);
  const ab = new THREE.Mesh(new THREE.CylinderGeometry(5.6, 5.6, 2, 12), mat(0xc87a4a)); ab.position.set(-10, 1, 1); kicc.add(ab);
  kicc.add(box(16, 2.4, 7, 0xd8c8b0, 2, 1.2, 4));
  shadowAll(kicc); place(kicc, 4, -28); addObs(6, -24, 16, 7); addObs(4, -28, 8, 8); addObs(-6, -27, 12, 12);
  // flags of the nations along the front
  const FC = [0xc8281c, 0x2a6ab8, 0x2f8a4a, 0xe8c020, 0x1b1b1b, 0xe8e8e8, 0x7a3a8a, 0xe07a2a];
  for (let i = 0; i < 8; i++) { const x = -12 + i * 3.4; scene.add(box(0.12, 6, 0.12, 0xd8d8d8, x, 3, -16.5)); const f = box(1.4, 0.9, 0.05, FC[i], x + 0.7, 5.4, -16.5); scene.add(f); updaters.push((dt, t) => { f.rotation.y = Math.sin(t * 1.6 + i) * 0.3; }); }
  // ================= University of Nairobi, Forum '85 (east) =================
  const uni = hall(16, 8, 8, 0xe8e0d0); for (let i = 0; i < 3; i++) uni.add(box(4.2, 1.4, 0.1, [0x7a3a8a, 0x2f8a4a, 0xe07a2a][i], -5 + i * 5, 3, 4.05));
  place(uni, 22, 8, -Math.PI / 2); addObs(22, 8, 8.4, 16.4);
  // a crowd of stalls and noticeboards outside the forum
  for (const [x, z, c] of [[15, 2, 0x7a3a8a], [15, 16, 0x2f8a4a]]) { const t = new THREE.Group(); t.add(box(3, 0.1, 2.4, c, 0, 2.4, 0)); for (const dx of [-1.4, 1.4]) for (const dz of [-1.1, 1.1]) t.add(box(0.1, 2.4, 0.1, 0x6a6a6a, dx, 1.2, dz)); t.add(box(2.6, 0.9, 1, 0x8a6a4a, 0, 0.45, 0)); shadowAll(t); place(t, x, z); addObs(x, z, 3, 2.4); }
  // ================= Green Belt tree nursery (west) =================
  const nur = new THREE.Group(); nur.add(box(12, 0.3, 9, 0x8a5a3a, 0, 0.15, 0));
  for (let r = 0; r < 5; r++) for (let c = 0; c < 9; c++) { const sd = new THREE.Group(); sd.add(box(0.4, 0.4, 0.4, 0x2a2a2a, 0, 0.5, 0)); sd.add(box(0.12, 0.6 + ((r * 7 + c * 3) % 4) * 0.2, 0.12, 0x4a6a2a, 0, 0.9, 0)); const lf = new THREE.Mesh(new THREE.SphereGeometry(0.32, 8, 6), mat(0x5aaa3a)); lf.position.y = 1.3 + ((r * 7 + c * 3) % 4) * 0.2; sd.add(lf); sd.position.set(-4.8 + c * 1.2, 0, -3.2 + r * 1.6); nur.add(sd); }
  const shade = box(12, 0.1, 9, 0x6a8a5a, 0, 3, 0); shade.material = shade.material.clone(); shade.material.transparent = true; shade.material.opacity = 0.55; nur.add(shade);
  for (const dx of [-5.8, 5.8]) for (const dz of [-4.3, 4.3]) nur.add(box(0.15, 3, 0.15, 0x6a4a2a, dx, 1.5, dz));
  shadowAll(nur); place(nur, -20, -6); addObs(-20, -6, 12, 9);
  // watering cans and a water drum
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 1.1, 12), mat(0x2a6ab8)); drum.position.set(-13.6, 0.55, -10); scene.add(drum); addObs(-13.6, -10, 1, 1);
  // ================= The bare, eroded hillside (far west) and the Ngong Hills (south) =================
  for (let i = 0; i < 4; i++) { const h = new THREE.Mesh(new THREE.ConeGeometry(7 - i, 3 + i * 0.5, 8), mat(0xb8683a)); h.position.set(-34, 1.4, -20 + i * 10); h.scale.set(1, 1, 1.4); scene.add(h); }
  addRect(-42, -28, -28, 22);
  for (let i = 0; i < 5; i++) { const h = new THREE.Mesh(new THREE.SphereGeometry(10, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat(0x5a7a3a)); h.position.set(-40 + i * 18, -2, 52); h.scale.set(1, 0.9, 0.6); scene.add(h); }
  // ================= Matatu stop (west of the road) =================
  const mat2 = new THREE.Group(); mat2.add(box(2.2, 2, 4.6, 0xe8e8e8, 0, 1.3, 0)); mat2.add(box(2.24, 0.5, 4.64, 0xe8a020, 0, 1.4, 0)); mat2.add(box(2.26, 0.25, 4.66, 0xc8281c, 0, 1.0, 0));
  mat2.add(box(2.24, 0.6, 3.6, 0x4a6a8a, 0, 1.9, -0.3)); for (const dz of [-1.5, 1.5]) for (const dx of [-1.1, 1.1]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.3, 12), mat(0x1b1b1b)); w.rotation.z = Math.PI / 2; w.position.set(dx, 0.4, dz); mat2.add(w); }
  mat2.add(box(1.6, 0.3, 1.2, 0x8a6a3a, 0, 2.45, -0.5));
  shadowAll(mat2); place(mat2, -9.6, 12); addObs(-9.6, 12, 2.4, 4.8);
  const shelter = new THREE.Group(); shelter.add(box(4, 0.15, 2, 0x8a8a8a, 0, 2.6, 0)); for (const dx of [-1.8, 1.8]) shelter.add(box(0.12, 2.6, 0.12, 0x5a5a5a, dx, 1.3, -0.8)); shelter.add(box(3.6, 0.5, 0.6, 0x6a4a2a, 0, 0.5, -0.6));
  shadowAll(shelter); place(shelter, -9, 4, Math.PI / 2); addObs(-9, 4, 2, 4);
  // ================= Houses with corrugated iron roofs (south-west) =================
  for (const [x, z, c] of [[-22, 18, 0xe8d8b8], [-16, 22, 0xd8c8a8], [20, 22, 0xe0d0b0]]) { const h = new THREE.Group(); h.add(box(4, 2.6, 3.4, c, 0, 1.3, 0)); h.add(box(4.4, 0.2, 3.8, 0x9aa0a4, 0, 2.7, 0)); h.add(box(0.9, 1.6, 0.1, 0x3a5a8a, 0, 0.8, 1.71)); shadowAll(h); place(h, x, z); addObs(x, z, 4.2, 3.6); }
  // bundles of firewood
  for (const [x, z] of [[-12, 20.5], [-12.8, 20.2]]) { const b = new THREE.Group(); for (let i = 0; i < 5; i++) { const s = box(0.12, 0.12, 1.8, 0x6a4a2a, -0.25 + i * 0.12, 0.1 + (i % 2) * 0.12, 0); b.add(s); } place(b, x, z, 0.4); }
  for (const [x, z, s] of [[-10, -14, 1], [10, -12, 0.9], [-28, 4, 1.1], [8, 2, 0.8], [12, 22, 1], [-4, 26, 0.9], [28, -10, 1]]) { place(acacia(s), x, z); addObs(x, z, 0.8, 0.8); }
  for (const [x, z] of [[-14, 0], [26, 24]]) { place(roundTree(1.3, 0x4a7a2a), x, z); addObs(x, z, 1, 1); }
  addClouds(scene, updaters, 5);
  const portal = addPortal(scene, updaters, 0, 25.5);
  return { obstacles, updaters, portal, groundY: () => 0, portalPos: [0, 25.5] };
}
