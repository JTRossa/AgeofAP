// Blocky Accra, the evening of 5 March 1957, a few hours before midnight and independence: the Old Polo Ground with
// its dais and flagpole, floodlight towers being wired, the Legislative Assembly building, Makola market stalls with
// bright umbrellas, a highlife bandstand, palm trees, the sea to the south-east and fireworks testing the sky.
import * as THREE from 'three';
import { createWorld, addPortal, addWater, palm, stall, box, mat } from './common.js';

export function buildAccra(scene, lowGfx = false) {
  const W = createWorld(scene, { lowGfx, sky: 0x6a6a9a, fog: 0x8a7a8a, hemi: 0xffe8d0, hemiGround: 0x6a4a3a, sunColor: 0xffc890, sunI: 1.6, ground: ['#7a9a4a', '#84a452', '#709042'], paving: ['#c8a070', '#d0a878', '#c09868'], sunPos: [-20, 14, 8] });
  const { obstacles, updaters, addObs, addRect, place, pave, shadowAll } = W;
  pave(0, 6, 5, 40); pave(0, 0, 40, 4);
  // ================= The sea (south-east) =================
  addWater(scene, updaters, 46, 30, 40, 60, '#3a6a8a', 0.01); addRect(26, 70, 0, 70);
  // ================= The dais and flagpole (north) =================
  const dais = new THREE.Group(); dais.add(box(14, 1.4, 6, 0xe8e0d0, 0, 0.7, 0)); dais.add(box(14, 0.2, 6, 0xc8281c, 0, 1.5, 0));
  for (const x of [-6.6, 6.6]) dais.add(box(0.3, 4, 0.3, 0xe8e0d0, x, 3.4, -2.6)); dais.add(box(14, 0.5, 6, 0xd4a017, 0, 5.5, 0));
  for (let i = 0; i < 7; i++) dais.add(box(2, 0.6, 0.05, [0xc8281c, 0xd4a017, 0x1f7a3a][i % 3], -6 + i * 2, 5, 3.02));
  shadowAll(dais); place(dais, 0, -20); addObs(0, -20, 14.4, 6.4);
  scene.add(box(0.2, 14, 0.2, 0xe8e8e8, 9, 7, -20));
  const flag = new THREE.Group(); for (const [y, c] of [[0.5, 0xc8281c], [0, 0xd4a017], [-0.5, 0x1f7a3a]]) flag.add(box(2.4, 0.5, 0.05, c, 1.2, y, 0));
  const star = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.07, 5), mat(0x1b1b1b)); star.rotation.x = Math.PI / 2; star.position.set(1.2, 0, 0.02); flag.add(star);
  flag.position.set(9, 4, -20); scene.add(flag);
  updaters.push((dt, t) => { flag.rotation.y = Math.sin(t * 1.4) * 0.25; flag.position.y = 4 + Math.min(1, ((t * 0.02) % 1.2)) * 8.8; });
  // ================= Floodlight towers =================
  for (const [x, z] of [[-14, -14], [14, -14], [-14, 12], [14, -2]]) {
    const tw = new THREE.Group(); tw.add(box(0.5, 11, 0.5, 0x6a6a6a, 0, 5.5, 0)); tw.add(box(2.4, 1.2, 0.6, 0x3a3a3a, 0, 11.4, 0));
    for (let i = 0; i < 3; i++) { const l = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 6), new THREE.MeshBasicMaterial({ color: 0xfff6c8 })); l.position.set(-0.8 + i * 0.8, 11.4, 0.32); tw.add(l); }
    shadowAll(tw); place(tw, x, z, x > 0 ? -Math.PI / 2 : Math.PI / 2); addObs(x, z, 1, 1);
  }
  // ================= Legislative Assembly (west) =================
  const leg = new THREE.Group(); leg.add(box(10, 6, 8, 0xe8dcc0, 0, 3, 0)); for (let i = 0; i < 6; i++) leg.add(box(0.5, 5, 0.5, 0xf4ecd8, 5.2, 2.5, -3.4 + i * 1.36)); leg.add(box(1.2, 0.8, 9, 0x9a6a4a, 5.6, 6.2, 0));
  shadowAll(leg); place(leg, -24, -10); addObs(-24, -10, 11.4, 8.4);
  // ================= Makola market (south-west) =================
  const cloths = [0xc8281c, 0xd4a017, 0x1f7a3a, 0x2a5a9a, 0xb83a8a, 0xe86a1a];
  for (let i = 0; i < 6; i++) { const s = stall(cloths[i], [0xe8c84a, 0x8a5a3a, 0xc8a8a8, 0xe86a1a].slice(i % 2, i % 2 + 3)); const x = -20 + (i % 3) * 3.6, z = 6 + Math.floor(i / 3) * 4; place(s, x, z, Math.PI / 2); addObs(x, z, 1.6, 2.6); }
  for (let i = 0; i < 4; i++) { const u = new THREE.Mesh(new THREE.ConeGeometry(1.6, 0.6, 8), mat(cloths[(i + 2) % 6])); u.position.set(-21 + i * 3.4, 2.6, 15); scene.add(u); scene.add(box(0.08, 2.4, 0.08, 0x3a3a3a, -21 + i * 3.4, 1.2, 15)); }
  // ================= Highlife bandstand (east) =================
  const band = new THREE.Group(); band.add(box(6, 0.8, 4, 0x8a5a3a, 0, 0.4, 0)); band.add(box(6.4, 0.2, 4.4, 0x1f7a3a, 0, 3.4, 0)); for (const [x, z] of [[-2.9, -1.9], [2.9, -1.9], [-2.9, 1.9], [2.9, 1.9]]) band.add(box(0.15, 2.6, 0.15, 0xd4a017, x, 2.1, z));
  for (let i = 0; i < 3; i++) { const d = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.3, 0.9, 12), mat(0x7a4a2a)); d.position.set(-1.6 + i * 1.2, 1.25, -1); band.add(d); }
  shadowAll(band); place(band, 15, 9, -Math.PI / 2); addObs(15, 9, 4.4, 6.4);
  // ================= Palms and fireworks =================
  for (const [x, z] of [[-8, 20], [8, 20], [-24, 2], [22, 18], [-10, -26], [12, -28], [20, -10], [-26, 18]]) { place(palm(5 + (x % 3)), x, z); addObs(x, z, 0.8, 0.8); }
  const bursts = []; for (let i = 0; i < (lowGfx ? 2 : 4); i++) { const g = new THREE.Group(); for (let k = 0; k < 14; k++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.25, 6, 4), new THREE.MeshBasicMaterial({ color: cloths[(i + k) % 4], transparent: true })); s.userData.d = new THREE.Vector3(Math.cos(k * 2.4), Math.sin(k * 1.7), Math.sin(k * 2.4)).normalize(); g.add(s); } g.userData = { ph: i * 0.27, x: -14 + i * 9 }; scene.add(g); bursts.push(g); }
  updaters.push((dt, t) => bursts.forEach(g => { const u = (t * 0.18 + g.userData.ph) % 1; g.position.set(g.userData.x, 24 + u * 2, -34); g.children.forEach(s => { s.position.copy(s.userData.d).multiplyScalar(u * 5); s.material.opacity = 1 - u; }); }));
  const portal = addPortal(scene, updaters, 0, 25.5);
  return { obstacles, updaters, portal, groundY: () => 0, portalPos: [0, 25.5] };
}
