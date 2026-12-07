// Blocky Karakorum, 1254 CE: the Khan's palace and the Silver Tree fountain, earthen walls, gers everywhere,
// a Muslim quarter, a Chinese quarter, churches and temples, the turtle stone, and a yam relay station.
import * as THREE from 'three';
import { createWorld, addPortal, addClouds, addWater, dome, minaret, stall, box, mat } from './common.js';
import { horse } from './constantinople-world.js';

const EARTH = 0xa8885a, FELT = 0xf2ede0, RED = 0xa8281c, GREEN_TILE = 0x3a8a5a, GOLD = 0xd4a017;

export function ger(r = 1.6, door = RED, felt = FELT) {
  const g = new THREE.Group();
  const wall = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1.4, 18), mat(felt)); wall.position.y = 0.7; g.add(wall);
  const roof = new THREE.Mesh(new THREE.ConeGeometry(r * 1.05, 0.9, 18), mat(felt)); roof.position.y = 1.85; g.add(roof);
  const band = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.02, r + 0.02, 0.12, 18), mat(0x5a3a1a)); band.position.y = 1.1; g.add(band);
  g.add(box(0.7, 1.1, 0.08, door, 0, 0.55, r - 0.02));
  const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.12, 10), mat(0x7a4a22)); crown.position.y = 2.32; g.add(crown);
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
  return g;
}
function cnRoof(w, d, color = GREEN_TILE) {
  const r = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 1, 1, 4, 1), mat(color)); r.rotation.y = Math.PI / 4; r.scale.set(w * 0.78, 1.2, d * 0.78); r.castShadow = true; return r;
}
function silverTree() {
  const g = new THREE.Group(); const S = 0xe4e8ee;
  g.add(box(3, 0.5, 3, 0x8a7a6a, 0, 0.25, 0));
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.35, 3.4, 10), mat(S, { metalness: 0.25, roughness: 0.35 })); trunk.position.y = 2.2; g.add(trunk);
  for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2 + Math.PI / 4; const b = box(0.12, 0.12, 1.6, S, Math.cos(a) * 0.7, 3.4, Math.sin(a) * 0.7, { metalness: 0.25, roughness: 0.35 }); b.rotation.y = -a + Math.PI / 2; b.rotation.x = 0.4; g.add(b);
    const snake = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.12, 1.4, 8), mat(GOLD, { metalness: 0.8 })); snake.position.set(Math.cos(a) * 1.0, 2.6, Math.sin(a) * 1.0); g.add(snake);
    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.25, 0.25, 12), mat(S, { metalness: 0.25 })); bowl.position.set(Math.cos(a) * 1.2, 0.65, Math.sin(a) * 1.2); g.add(bowl); }
  for (let i = 0; i < 8; i++) { const lf = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 6), mat(S, { metalness: 0.25, roughness: 0.3 })); lf.position.set(Math.cos(i) * 0.8, 3.8 + (i % 3) * 0.25, Math.sin(i) * 0.8); g.add(lf); }
  const angel = new THREE.Group(); angel.add(box(0.3, 0.6, 0.25, S, 0, 0.3, 0, { metalness: 0.25 })); const head = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 8), mat(S, { metalness: 0.25 })); head.position.y = 0.72; angel.add(head);
  angel.add(box(0.06, 0.06, 0.7, GOLD, 0.15, 0.6, 0.2)); angel.position.y = 4.4; g.add(angel); // the angel with a trumpet
  g.traverse(m => { if (m.isMesh) m.castShadow = true; });
  return g;
}

export function buildKarakorum(scene, lowGfx = false) {
  const W = createWorld(scene, { lowGfx, sky: 0x9ccbf0, fog: 0xc0dcf0, ground: ['#7aa84e', '#86b45a', '#6a9a42'], paving: ['#b89a6a', '#c4a676', '#a88a5a'], sunPos: [-18, 36, 10], hemiGround: 0x6a8a4a });
  const { obstacles, updaters, addObs, addRect, place, pave, shadowAll } = W;
  pave(0, 4, 4, 40); pave(0, 1, 44, 3.4); pave(0, -6, 10, 6);

  // ================= Earthen walls with four gates =================
  const WALL = 22.5;
  for (const [x0, x1] of [[-30, -2.2], [2.2, 30]]) { const len = x1 - x0, cx = (x0 + x1) / 2; for (const z of [-WALL, WALL]) { scene.add(box(len, 2.4, 1.2, EARTH, cx, 1.2, z)); addRect(x0, x1, z - 0.7, z + 0.7); } }
  for (const [z0, z1] of [[-23, -0.8], [2.8, 23]]) { const len = z1 - z0, cz = (z0 + z1) / 2; for (const x of [-WALL, WALL]) { scene.add(box(1.2, 2.4, len, EARTH, x, 1.2, cz)); addRect(x - 0.7, x + 0.7, z0, z1); } }
  for (const [x, z, r] of [[0, WALL, 0], [0, -WALL, 0], [WALL, 1, Math.PI / 2], [-WALL, 1, Math.PI / 2]]) {
    const gt = new THREE.Group(); for (const s of [-1, 1]) gt.add(box(1.4, 4, 1.6, EARTH, s * 2.6, 2, 0)); gt.add(box(6.6, 0.6, 1.8, 0x7a4a22, 0, 4.2, 0)); gt.add(cnRoof(7, 2.4, 0x5a5a5a).translateY(5));
    shadowAll(gt); place(gt, x, z, r); if (r) { addObs(x, z - 2.6, 1.8, 1.6); addObs(x, z + 2.6, 1.8, 1.6); } else { addObs(x - 2.6, z, 1.6, 1.8); addObs(x + 2.6, z, 1.6, 1.8); }
  }

  // ================= The Khan's palace (north) =================
  const pal = new THREE.Group();
  pal.add(box(14, 1.2, 9, 0xb8ab94, 0, 0.6, 0)); pal.add(box(12, 3.4, 7, 0xe8dcc0, 0, 2.9, 0));
  for (let i = 0; i < 7; i++) pal.add(box(0.45, 3.4, 0.45, RED, -5.4 + i * 1.8, 2.9, 3.7));
  const pr = cnRoof(14, 9.5); pr.position.y = 5.2; pal.add(pr); const pr2 = cnRoof(8, 5, GREEN_TILE); pr2.position.y = 6.6; pal.add(pr2);
  pal.add(box(3.4, 0.5, 1.6, 0xb8ab94, 0, 0.3, 5.2)); // steps
  pal.add(box(1.6, 1.2, 0.8, GOLD, 0, 1.8, 3.2, { metalness: 0.7, roughness: 0.3 })); // throne seen through the doors
  shadowAll(pal); place(pal, 0, -15); addObs(0, -15, 14.2, 9.2); addObs(0, -9.6, 3.4, 1);
  const st = silverTree(); place(st, 0, -5.4); addObs(0, -5.4, 3.1, 3.1);
  // feast stage lights for the game show
  for (let i = 0; i < 6; i++) { const l = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), mat(i % 2 ? 0xff6b9a : 0xffd65c, { emissive: i % 2 ? 0xff6b9a : 0xffd65c, emissiveIntensity: 0.8 })); l.position.set(4.4 + (i % 3) * 0.8, 2.6, -6 + Math.floor(i / 3) * 1.6); scene.add(l); }
  for (const [x, z] of [[4, -6.8], [6.4, -6.8], [4, -4.4], [6.4, -4.4]]) scene.add(box(0.08, 2.6, 0.08, 0x5a3a1a, x, 1.3, z));

  // ================= Muslim quarter (west): market and mosque =================
  const mq = new THREE.Group(); mq.add(box(5, 2.6, 4, 0xe0d0b0, 0, 1.3, 0)); mq.add(dome(1.6, 0x5a9ab0, 2.6)); const mn = minaret(6, 0xe0d0b0, 0x5a9ab0, 0.4); mn.position.set(2.4, 0, 1.8); mq.add(mn);
  shadowAll(mq); place(mq, -15, -10); addObs(-15, -10, 5.4, 4.4); addObs(-12.6, -8.2, 1, 1);
  const stalls = [[-8, 4.6, 0x2e6fb5, [0xd4a017, 0xa8281c]], [-12, 4.6, 0xa8281c, [0x2e6fb5, 0xf5f0e0]], [-16, 4.6, 0xd4a017, [0x6aa84a]], [-8, -2.6, 0x7a2a8a, [0xf5f0e0, 0xc8ccd4]], [-12, -2.6, 0x2f8a4a, [0xa8281c]]];
  for (const [x, z, c, gds] of stalls) { place(stall(c, gds), x, z, z > 0 ? 0 : Math.PI); addObs(x, z, 2.4, 1.2); }

  // ================= Chinese craftsmen's quarter (east) =================
  for (const [x, z] of [[10, -4], [15, -4], [10, 6], [15, 6], [19.5, -9]]) {
    const h = new THREE.Group(); h.add(box(4, 2.2, 3, 0xc8b89a, 0, 1.1, 0)); for (const sx of [-1.6, 1.6]) h.add(box(0.3, 2.2, 0.3, RED, sx, 1.1, 1.55)); const rf = cnRoof(4.8, 3.8, 0x4a4a4a); rf.position.y = 2.7; h.add(rf);
    shadowAll(h); place(h, x, z, z > 0 ? Math.PI : 0); addObs(x, z, 4.2, 3.2);
  }
  // a forge with glowing coals
  const forge = box(1.2, 0.8, 1.2, 0x3a3a3a, 12.5, 0.4, 9.4); scene.add(forge); const coal = box(0.9, 0.1, 0.9, 0xff6a1a, 12.5, 0.85, 9.4, { emissive: 0xff4a00, emissiveIntensity: 1 }); scene.add(coal); addObs(12.5, 9.4, 1.3, 1.3);

  // ================= Churches and temples (south) =================
  const ch = new THREE.Group(); ch.add(box(3.6, 3, 5, 0xe8e0d0, 0, 1.5, 0)); const cr = cnRoof(4, 5.6, 0x7a4a22); cr.position.y = 3.5; ch.add(cr); ch.add(box(0.15, 1.2, 0.15, GOLD, 0, 4.8, 2)); ch.add(box(0.6, 0.15, 0.15, GOLD, 0, 5.0, 2));
  shadowAll(ch); place(ch, 14, 15); addObs(14, 15, 3.8, 5.2);
  const tp = new THREE.Group(); tp.add(box(4, 2.4, 3.4, RED, 0, 1.2, 0)); const tr = cnRoof(5, 4.4, 0xd4a017); tr.position.y = 3.1; tp.add(tr);
  const stupa = new THREE.Group(); stupa.add(box(1.6, 0.8, 1.6, 0xf2ede0, 0, 0.4, 0)); const sb = new THREE.Mesh(new THREE.SphereGeometry(0.8, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat(0xf2ede0)); sb.position.y = 0.8; stupa.add(sb); const sp = new THREE.Mesh(new THREE.ConeGeometry(0.25, 1.4, 10), mat(GOLD)); sp.position.y = 2.1; stupa.add(sp); stupa.position.set(3.4, 0, 0.6); tp.add(stupa);
  shadowAll(tp); place(tp, -14, 15); addObs(-14, 15, 4.2, 3.6); addObs(-10.6, 15.6, 1.8, 1.8);

  // ================= Turtle stone (east gate) =================
  const turtle = new THREE.Group(); const shell = new THREE.Mesh(new THREE.SphereGeometry(1.1, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat(0x8a8a82)); shell.scale.set(1, 0.6, 1.4); turtle.add(shell); turtle.add(box(0.6, 0.5, 0.7, 0x8a8a82, 0, 0.3, 1.6)); turtle.add(box(0.5, 1.6, 0.2, 0x9a9a92, 0, 1.3, -0.1));
  shadowAll(turtle); place(turtle, 19.6, -3.2, -Math.PI / 2); addObs(19.6, -3.2, 2.8, 2.2);

  // ================= Gers inside and outside the walls =================
  const gers = [[-6, 10], [-9, 13], [-5, 16], [6, 10.6], [8, 13.6], [5, 17], [-19, 19], [19, 19], [-19, -19], [19, -19], [-10, -19.5], [10, -19.5], [-20, -3], [20, 11]];
  gers.forEach(([x, z], i) => { place(ger(1.5, [RED, 0x2e6fb5, 0xd4a017, 0x2f8a4a][i % 4]), x, z, Math.atan2(-x, -z)); addObs(x, z, 3, 3); });
  // a ger on a cart, outside the walls
  const cart = new THREE.Group(); cart.add(box(4, 0.3, 3, 0x6b4423, 0, 1, 0)); for (const [x, z] of [[-1.6, -1.5], [1.6, -1.5], [-1.6, 1.5], [1.6, 1.5]]) { const w = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.1, 6, 14), mat(0x3a2a1a)); w.position.set(x, 0.6, z); cart.add(w); } const cg = ger(1.3); cg.position.y = 1.15; cart.add(cg);
  shadowAll(cart); place(cart, -10, 31);

  // ================= Yam relay station (just inside the south gate) =================
  const yam = new THREE.Group(); yam.add(box(4, 2, 3, 0xc8b89a, 0, 1, 0)); const yr = cnRoof(4.6, 3.6, 0x7a4a22); yr.position.y = 2.6; yam.add(yr);
  yam.add(box(0.1, 3.4, 0.1, 0x5a3a1a, 2.6, 1.7, 1.6)); yam.add(box(0.05, 0.6, 1, 0xd4a017, 2.6, 3.1, 2.1));
  shadowAll(yam); place(yam, 8.6, 19.6); addObs(8.6, 19.6, 4.2, 3.2);
  for (const [x, z] of [[17.8, 16.6], [17.8, 18.2]]) scene.add(box(4, 0.9, 0.1, 0x6b4423, x, 0.6, z));
  const horses = [];
  for (let i = 0; i < 3; i++) { const h = horse([0x7a5a3a, 0x3a2a1a, 0xc8b89a][i]); h.scale.setScalar(1.2); place(h, 16.6 + i * 1.4, 17.4, Math.PI / 2); horses.push(h); }
  addRect(15.8, 20, 16.4, 18.4);
  // grazing horses outside the walls
  for (let i = 0; i < 8; i++) { const h = horse([0x7a5a3a, 0x3a2a1a, 0xc8b89a, 0x8a6a4a][i % 4]); h.scale.setScalar(1.3); h.position.set(-40 + i * 10, 0, 32 + (i % 3) * 4); h.rotation.y = i; scene.add(h); }

  // ================= Orkhon river (west) and the steppe =================
  addWater(scene, updaters, -36, 0, 6, 140, '#4f8fa8', 0.03);
  for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; const hill = new THREE.Mesh(new THREE.SphereGeometry(18, 14, 8), mat(0x7aa04e)); hill.scale.set(1.6, 0.35, 1); hill.position.set(Math.cos(a) * 75, 0, Math.sin(a) * 75); scene.add(hill); }
  addClouds(scene, updaters, 7);

  const portal = addPortal(scene, updaters, 0, 25.5);
  return { obstacles, updaters, portal, groundY: () => 0, portalPos: [0, 25.5] };
}
