// Blocky Ypres Salient, Christmas 1914: British trenches of sandbags and duckboards in the south, no man's land
// of mud, shell craters and barbed wire in the middle, German trenches with little Christmas trees on the parapet
// to the north, a ruined farm, a field gun behind the lines, a signals dugout, and the broken tower of the Cloth Hall
// on the horizon. Snow and frost on the ground.
import * as THREE from 'three';
import { createWorld, addPortal, box, mat } from './common.js';

const SAND = 0xa89a78, MUD = 0x5a4a3a, WOOD = 0x6b5a42, WIRE = 0x4a4a4e, FROST = 0xdcdcd8;

function trench(x0, x1, z, scene, addRect) {
  // a line of sandbag parapet with a gap every so often, plus duckboards behind it
  for (let x = x0; x < x1; x += 2.2) {
    if (Math.abs(x) < 2.2) continue; // gap for the path
    for (let k = 0; k < 2; k++) { const b = box(2, 0.5, 0.9, k ? SAND : 0x9a8c6a, x + 1, 0.25 + k * 0.5, z); b.castShadow = true; scene.add(b); }
  }
  addRect(x0, -2.2, z - 0.5, z + 0.5); addRect(2.2, x1, z - 0.5, z + 0.5);
}

export function buildYpres(scene, lowGfx = false) {
  const W = createWorld(scene, { lowGfx, sky: 0xb8c0c8, fog: 0xc8ccd0, hemi: 0xe8ecf0, hemiGround: 0x6a6a6a, sunColor: 0xf0f0ff, sunI: 1.8, ground: ['#7a7660', '#84806a', '#706c58'], paving: ['#6a5a42', '#74644c', '#60503a'], sunPos: [-8, 30, 18] });
  const { obstacles, updaters, addObs, addRect, place, pave, shadowAll } = W;
  scene.fog.near = 30; scene.fog.far = 95;
  pave(0, 10, 3, 30); // duckboard path north from the support line

  // ================= British front line (z = 6) and support line (z = 14) =================
  trench(-28, 28, 6, scene, addRect); trench(-28, 28, 14, scene, addRect);
  for (let x = -26; x < 26; x += 1.4) scene.add(box(1.2, 0.08, 1.4, WOOD, x, 0.04, 7.4)); // duckboards
  // ================= No man's land: mud, craters, wire =================
  scene.add(box(70, 0.04, 16, MUD, 0, 0.02, -4));
  for (const [x, z, r] of [[-12, -2, 2.4], [-5, -6, 1.6], [8, -3, 2.8], [16, -7, 1.8], [-20, -8, 2], [3, -9, 1.4]]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.7, 0.3, 14), mat(0x3a2e22)); c.position.set(x, 0.05, z); scene.add(c); const w = new THREE.Mesh(new THREE.CircleGeometry(r * 0.6, 14), mat(0x5a6a6a)); w.rotation.x = -Math.PI / 2; w.position.set(x, 0.12, z); scene.add(w); }
  for (const z of [2.6, -10.6]) for (let x = -28; x < 28; x += 1.6) { if (Math.abs(x) < 2.4) continue; scene.add(box(0.08, 1, 0.08, WOOD, x, 0.5, z)); scene.add(box(1.6, 0.04, 0.04, WIRE, x + 0.8, 0.8, z)); scene.add(box(1.6, 0.04, 0.04, WIRE, x + 0.8, 0.4, z)); }
  // ================= German line (z = -14) with Christmas trees =================
  trench(-28, 28, -14, scene, addRect);
  for (let i = 0; i < 6; i++) { const x = -22 + i * 9; if (Math.abs(x) < 3) continue; const t = new THREE.Mesh(new THREE.ConeGeometry(0.6, 1.6, 8), mat(0x2f5a3a)); t.position.set(x, 1.8, -14); scene.add(t); const l = new THREE.Mesh(new THREE.SphereGeometry(0.12, 6, 6), new THREE.MeshBasicMaterial({ color: 0xffe080 })); l.position.set(x, 2.7, -14); scene.add(l); updaters.push((dt, t) => { l.scale.setScalar(0.8 + Math.sin(t * 4 + i) * 0.3); }); }
  addRect(-70, 70, -40, -16);
  // ================= Behind the British lines: ruined farm, field gun, signals dugout =================
  const farm = new THREE.Group(); farm.add(box(7, 3, 5, 0xc8b8a0, 0, 1.5, 0)); farm.add(box(3, 1.6, 5, 0xc8b8a0, -2, 3.8, 0)); farm.add(box(0.4, 4, 0.4, WOOD, 3, 2, 2)); for (let i = 0; i < 6; i++) farm.add(box(0.8, 0.5, 0.8, 0x8a7a6a, -3 + i * 1.2, 0.25, 3.2)); // rubble
  shadowAll(farm); place(farm, -17, 20); addObs(-17, 20, 7.4, 5.4);
  const gun = new THREE.Group(); gun.add(box(1.6, 0.8, 0.8, 0x4a5a3a, 0, 0.8, 0)); const brl = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 3, 10), mat(0x3a4a2a)); brl.rotation.x = Math.PI / 2 - 0.3; brl.position.set(0, 1.4, -1.2); gun.add(brl); for (const x of [-0.9, 0.9]) { const w = new THREE.Mesh(new THREE.TorusGeometry(0.7, 0.1, 6, 14), mat(WOOD)); w.rotation.y = Math.PI / 2; w.position.set(x, 0.7, 0); gun.add(w); } gun.add(box(0.2, 0.2, 2.4, 0x4a5a3a, 0, 0.3, 1.4));
  shadowAll(gun); place(gun, 15, 20, Math.PI); addObs(15, 20, 2.4, 3.6);
  const dug = new THREE.Group(); dug.add(box(5, 1.4, 4, SAND, 0, 0.7, 0)); dug.add(box(5.4, 0.3, 4.4, 0x6a6a6a, 0, 1.5, 0)); dug.add(box(1.4, 1.2, 0.1, 0x2a2a2a, 0, 0.6, 2.05)); dug.add(box(0.08, 3, 0.08, WOOD, 2, 1.5, 1.6));
  shadowAll(dug); place(dug, 9, 17.6); addObs(9, 17.6, 5.4, 4.4);
  // ================= The Cloth Hall tower on the horizon, frost, a brazier =================
  const tower = new THREE.Group(); tower.add(box(5, 16, 5, 0x8a8478, 0, 8, 0)); for (let i = 0; i < 3; i++) tower.add(box(1.2, 2, 1.2, 0x8a8478, -1.6 + i * 1.6, 16.6 + (i % 2), 0)); tower.add(box(8, 6, 3, 0x7a746a, 6, 3, 0));
  place(tower, -10, 52); // south, behind the lines, toward Ypres
  for (let i = 0; i < 40; i++) { const f = box(1.2 + Math.random(), 0.03, 1 + Math.random(), FROST, -30 + Math.random() * 60, 0.03, 4 + Math.random() * 22); scene.add(f); }
  const br = box(0.8, 0.8, 0.8, 0x3a3a3a, 3.5, 0.4, 9.5); scene.add(br); addObs(3.5, 9.5, 0.9, 0.9);
  const fire = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.8, 6), new THREE.MeshBasicMaterial({ color: 0xff9a3a })); fire.position.set(3.5, 1.2, 9.5); scene.add(fire);
  updaters.push((dt, t) => { fire.scale.y = 0.8 + Math.sin(t * 9) * 0.25; });
  // drifting snow
  if (!lowGfx) {
    const flakes = []; for (let i = 0; i < 160; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.06, 4, 3), new THREE.MeshBasicMaterial({ color: 0xffffff })); s.position.set(-30 + Math.random() * 60, Math.random() * 14, -20 + Math.random() * 46); scene.add(s); flakes.push(s); }
    updaters.push(dt => flakes.forEach(s => { s.position.y -= dt * 0.9; s.position.x += dt * 0.2; if (s.position.y < 0) s.position.y = 14; }));
  }
  const portal = addPortal(scene, updaters, 0, 25.5);
  return { obstacles, updaters, portal, groundY: () => 0, portalPos: [0, 25.5] };
}
