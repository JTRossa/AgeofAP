// Blocky Angkor, c. 1200 CE: Angkor Wat in its moat, the face-towers of the Bayon, the South Gate of Angkor Thom
// with its gods and demons pulling the serpent, the Terrace of the Elephants, the West Baray and a market.
import * as THREE from 'three';
import { mat, makeFigure } from '../characters.js';
import { box, studTexture, cloud } from '../world.js';

const STONE = 0xb9a988, STONE_D = 0x9a8a6a, LATERITE = 0xa0583a;

// serene Khmer face for the Bayon towers (one canvas, shared)
let FACE_TEX = null;
function faceTex() {
  if (FACE_TEX) return FACE_TEX;
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
  g.fillStyle = '#b9a988'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 9; i++) { g.fillStyle = 'rgba(60,50,30,0.18)'; g.fillRect(0, i * 29, 256, 2); } // stone courses
  g.fillStyle = '#a89878'; g.fillRect(30, 6, 196, 40); // crown band
  g.fillStyle = '#8f7f5f'; for (let i = 0; i < 7; i++) { g.beginPath(); g.arc(46 + i * 27, 26, 9, 0, Math.PI * 2); g.fill(); }
  g.strokeStyle = '#4a3c26'; g.lineWidth = 7; g.lineCap = 'round';
  g.beginPath(); g.arc(88, 92, 30, Math.PI * 1.15, Math.PI * 1.85); g.stroke(); // brows
  g.beginPath(); g.arc(168, 92, 30, Math.PI * 1.15, Math.PI * 1.85); g.stroke();
  g.beginPath(); g.arc(88, 100, 20, Math.PI * 0.15, Math.PI * 0.85); g.stroke(); // closed eyes
  g.beginPath(); g.arc(168, 100, 20, Math.PI * 0.15, Math.PI * 0.85); g.stroke();
  g.lineWidth = 6; g.beginPath(); g.moveTo(128, 100); g.lineTo(122, 160); g.quadraticCurveTo(128, 170, 138, 160); g.stroke(); // nose
  g.fillStyle = '#6a4a32'; g.beginPath(); g.moveTo(88, 192); g.quadraticCurveTo(128, 230, 168, 192); g.quadraticCurveTo(128, 205, 88, 192); g.fill(); // smile
  g.strokeStyle = '#4a3c26'; g.lineWidth = 4; g.beginPath(); g.moveTo(84, 190); g.quadraticCurveTo(128, 226, 172, 190); g.stroke();
  FACE_TEX = new THREE.CanvasTexture(c); FACE_TEX.colorSpace = THREE.SRGBColorSpace; return FACE_TEX;
}
function faceBlock(s) {
  const fm = new THREE.MeshStandardMaterial({ map: faceTex(), roughness: 0.85 });
  const pm = mat(STONE);
  const m = new THREE.Mesh(new THREE.BoxGeometry(s, s * 1.1, s), [fm, fm, pm, pm, fm, fm]);
  m.castShadow = true; m.receiveShadow = true; return m;
}
// lotus-bud tower: tiers that shrink to a point
function lotusTower(r, h, color = STONE) {
  const g = new THREE.Group(); const n = 6;
  for (let i = 0; i < n; i++) {
    const rr = r * (1 - i / (n + 1.5)); const hh = h / (n + 1);
    const c = new THREE.Mesh(new THREE.CylinderGeometry(rr * 0.92, rr, hh, 8), mat(i % 2 ? color : STONE_D));
    c.position.y = hh * (i + 0.5); c.castShadow = true; g.add(c);
  }
  const tip = new THREE.Mesh(new THREE.ConeGeometry(r * 0.35, h / (n + 1) * 1.6, 8), mat(color)); tip.position.y = h * n / (n + 1) + h / (n + 1) * 0.8; g.add(tip);
  return g;
}
function faceTower(s, h) {
  const g = new THREE.Group();
  g.add(box(s * 1.15, h * 0.35, s * 1.15, STONE_D, 0, h * 0.175, 0));
  const f = faceBlock(s); f.position.y = h * 0.35 + s * 0.55; g.add(f);
  const t = lotusTower(s * 0.55, h * 0.5); t.position.y = h * 0.35 + s * 1.1; g.add(t);
  return g;
}
function nagaHead(color = STONE) {
  const g = new THREE.Group();
  g.add(box(0.5, 1.4, 0.5, color, 0, 0.7, 0));
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + (i - 3) * 0.32; const hd = box(0.32, 0.5, 0.32, color, Math.sin(a + Math.PI / 2) * 0.7, 1.45 + Math.cos((i - 3) * 0.32) * 0.5, 0);
    hd.rotation.z = -(i - 3) * 0.3; g.add(hd);
  }
  return g;
}
function statue(kind) { // deva (calm, crowned) or asura (fierce, spiky)
  const f = makeFigure(kind === 'deva' ? { shirt: STONE, pants: STONE, hat: 'conical', hatColor: STONE_D, face: 'smile' } : { shirt: STONE_D, pants: STONE_D, hat: 'spiky', hatColor: 0x7a6a4a, face: 'stern' });
  f.traverse(m => { if (m.isMesh && m.material && m.material !== f.userData.faceMat) m.material = mat(kind === 'deva' ? STONE : STONE_D); });
  f.userData.faceMat.color.set(kind === 'deva' ? 0xd8ccb0 : 0xb8a88a);
  f.userData.armL.rotation.x = -1.2; f.userData.armR.rotation.x = -1.2;
  f.scale.setScalar(1.35);
  return f;
}
function stiltHouse(w = 3, d = 2.6, color = 0x8a5a32) {
  const g = new THREE.Group();
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.add(box(0.18, 1.2, 0.18, 0x5a3a1a, sx * (w / 2 - 0.15), 0.6, sz * (d / 2 - 0.15)));
  g.add(box(w, 0.15, d, 0x6b4423, 0, 1.25, 0));
  g.add(box(w - 0.2, 1.3, d - 0.2, color, 0, 1.95, 0));
  const roof = new THREE.Mesh(new THREE.CylinderGeometry(0.01, w * 0.78, 1.4, 4, 1), mat(0xc9a35a)); roof.rotation.y = Math.PI / 4; roof.scale.z = d / w; roof.position.y = 3.3; roof.castShadow = true; g.add(roof);
  g.add(box(0.6, 0.9, 0.05, 0x3a2410, 0, 1.8, d / 2 - 0.08));
  for (let i = 0; i < 4; i++) g.add(box(0.7, 0.08, 0.3, 0x6b4423, 0, 0.3 * i + 0.15, d / 2 + 0.3 + (3 - i) * 0.25)); // ladder steps
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
  return g;
}
function sugarPalm(h = 6) {
  const g = new THREE.Group();
  g.add(box(0.28, h, 0.28, 0x5e4630, 0, h / 2, 0));
  const crown = new THREE.Mesh(new THREE.SphereGeometry(1.1, 8, 6), mat(0x4e8a3a)); crown.position.y = h + 0.3; crown.scale.y = 0.75; g.add(crown);
  for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2; const f = box(1.6, 0.06, 0.5, 0x5c9a42, Math.cos(a) * 0.9, h + 0.1, Math.sin(a) * 0.9); f.rotation.y = -a; f.rotation.z = -0.4; g.add(f); }
  g.traverse(m => { if (m.isMesh) m.castShadow = true; });
  return g;
}
function jungleTree(s = 1) {
  const g = new THREE.Group();
  g.add(box(0.5 * s, 3 * s, 0.5 * s, 0x7a6a5a, 0, 1.5 * s, 0));
  g.add(box(3.4 * s, 1.4 * s, 3.4 * s, 0x3d7a33, 0, 3.4 * s, 0));
  g.add(box(2.4 * s, 1.0 * s, 2.4 * s, 0x4f9440, 0, 4.4 * s, 0));
  g.add(box(1.4 * s, 0.7 * s, 1.4 * s, 0x5aa54a, 0.4 * s, 5.1 * s, 0.2 * s));
  return g;
}
export function elephant() {
  const g = new THREE.Group(); const grey = 0x7d7a78, dk = 0x6a6765;
  const body = new THREE.Group(); g.add(body);
  body.add(box(1.5, 1.3, 2.4, grey, 0, 1.75, 0));
  const legs = [];
  for (const [x, z] of [[-0.5, 0.8], [0.5, 0.8], [-0.5, -0.8], [0.5, -0.8]]) { const l = new THREE.Group(); l.position.set(x, 1.2, z); l.add(box(0.45, 1.2, 0.45, dk, 0, -0.6, 0)); g.add(l); legs.push(l); }
  body.add(box(1.1, 1.1, 0.9, grey, 0, 2.1, 1.5)); // head
  for (const sx of [-1, 1]) { const e = box(0.08, 0.9, 0.8, dk, sx * 0.62, 2.1, 1.3); e.rotation.y = sx * 0.4; body.add(e); }
  const trunk = new THREE.Group(); trunk.position.set(0, 1.8, 1.95);
  for (let i = 0; i < 4; i++) { const s = box(0.3 - i * 0.04, 0.4, 0.3 - i * 0.04, grey, 0, -0.2 - i * 0.36, i * 0.06); trunk.add(s); }
  body.add(trunk);
  for (const sx of [-1, 1]) { const t = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.6, 6), mat(0xf5f0e0)); t.position.set(sx * 0.3, 1.55, 2.05); t.rotation.x = 1.9; body.add(t); }
  body.add(box(1.3, 0.12, 1.4, 0xa8281c, 0, 2.45, -0.1)); // cloth
  body.add(box(0.9, 0.6, 0.9, 0x8a5a2b, 0, 2.8, -0.2)); // howdah
  const pole = box(0.05, 1.2, 0.05, 0x5a3a1a, 0, 3.6, -0.2); body.add(pole);
  const para = new THREE.Mesh(new THREE.ConeGeometry(0.8, 0.3, 12), mat(0xe8b400)); para.position.set(0, 4.2, -0.2); body.add(para);
  g.traverse(m => { if (m.isMesh) m.castShadow = true; });
  g.userData = { legs, trunk, body };
  return g;
}
function parasolStall(cloth, goods) {
  const g = new THREE.Group();
  g.add(box(2.0, 0.06, 1.6, 0xc9a35a, 0, 0.04, 0)); // mat
  const pole = box(0.06, 2.0, 0.06, 0x5a3a1a, 0, 1, -0.3); g.add(pole);
  const p = new THREE.Mesh(new THREE.ConeGeometry(1.3, 0.45, 12), mat(cloth)); p.position.set(0, 2.1, -0.3); p.castShadow = true; g.add(p);
  if (goods === 'fish') for (let i = 0; i < 4; i++) { const f = box(0.45, 0.08, 0.16, 0x9aa8b0, -0.6 + i * 0.4, 0.12, 0.3); g.add(f); }
  else if (goods === 'rice') for (let i = 0; i < 3; i++) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.22, 0.3, 10), mat(0x8a6a3a)); b.position.set(-0.55 + i * 0.55, 0.2, 0.3); g.add(b); const r = new THREE.Mesh(new THREE.SphereGeometry(0.26, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), mat(0xf5f0e0)); r.position.set(-0.55 + i * 0.55, 0.35, 0.3); g.add(r); }
  else if (goods === 'porcelain') for (let i = 0; i < 4; i++) { const v = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.16, 0.4, 10), mat(i % 2 ? 0x9fc8c0 : 0xeaf0f4)); v.position.set(-0.6 + i * 0.4, 0.25, 0.3); g.add(v); }
  else if (goods === 'cloth') for (let i = 0; i < 3; i++) g.add(box(0.5, 0.25, 0.5, [0xc0392b, 0x2e86c1, 0xf1c40f][i], -0.6 + i * 0.6, 0.15, 0.3));
  else if (goods === 'fruit') for (let i = 0; i < 6; i++) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), mat([0xf1c40f, 0x27ae60, 0xe67e22][i % 3])); f.position.set(-0.6 + (i % 3) * 0.6, 0.15 + Math.floor(i / 3) * 0.18, 0.3); g.add(f); }
  return g;
}

export function buildAngkor(scene, lowGfx = false) {
  const obstacles = [];
  const updaters = [];
  const addObs = (x, z, w, d) => obstacles.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2 });
  const addRect = (x0, x1, z0, z1) => obstacles.push({ minX: x0, maxX: x1, minZ: z0, maxZ: z1 });
  const place = (obj, x, z, rotY = 0, y = 0) => { obj.position.set(x, y, z); obj.rotation.y = rotY; scene.add(obj); return obj; };
  const shadowAll = o => o.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });

  scene.background = new THREE.Color(0xbfe0e8);
  scene.fog = new THREE.Fog(0xcfe6e0, 45, 115);
  scene.add(new THREE.HemisphereLight(0xfff6e0, 0x5a7a4a, 1.3));
  const sun = new THREE.DirectionalLight(0xffe6b8, 2.4);
  sun.position.set(18, 32, 14); sun.castShadow = !lowGfx; sun.shadow.mapSize.set(2048, 2048);
  const sc = sun.shadow.camera; sc.left = -34; sc.right = 34; sc.top = 34; sc.bottom = -34; sc.near = 1; sc.far = 90;
  sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.03; scene.add(sun);

  // grassy baseplate and laterite/sandstone roads
  const gt = studTexture('#6aa84a', '#79b856', '#5a933e'); gt.repeat.set(70, 70);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(140, 140), new THREE.MeshStandardMaterial({ map: gt, roughness: 0.85 }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; ground.name = 'ground'; scene.add(ground);
  const rt = studTexture('#b8875a', '#c4946a', '#a5774c');
  const road = (x, z, w, d) => { const t = rt.clone(); t.needsUpdate = true; t.repeat.set(w / 2, d / 2); const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.08, d), new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 })); m.position.set(x, 0.04, z); m.receiveShadow = true; m.name = 'ground'; scene.add(m); };
  road(0, 0, 4, 54); road(-6, -4, 10, 6); road(4.4, 19.5, 5, 2.4); road(10, -4, 16, 2.4);

  // water helper
  const waterTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#4f8f86'; g.fillRect(0, 0, 128, 128); g.strokeStyle = 'rgba(255,255,255,0.25)'; g.lineWidth = 3; for (let i = 0; i < 6; i++) { g.beginPath(); const y = 10 + i * 21; g.moveTo(0, y); g.bezierCurveTo(32, y - 8, 64, y + 8, 128, y); g.stroke(); } const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const waters = [];
  const water = (x, z, w, d) => { const t = waterTex.clone(); t.needsUpdate = true; t.repeat.set(w / 4, d / 4); waters.push(t); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshStandardMaterial({ map: t, roughness: 0.15, metalness: 0.1 })); m.rotation.x = -Math.PI / 2; m.position.set(x, 0.07, z); scene.add(m); scene.add(box(w, 0.05, d, 0x2e5a50, x, 0.02, z)); };
  updaters.push(dt => waters.forEach(t => { t.offset.x += dt * 0.02; }));
  const lotus = (x, z) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.04, 10), mat(0x3f8a3a)); p.position.set(x, 0.1, z); scene.add(p); if (Math.random() < 0.4) { const f = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.2, 6), mat(0xf2a7c3)); f.position.set(x, 0.22, z); scene.add(f); } };

  // ================= ANGKOR THOM: moat, wall, South Gate =================
  const MZ0 = 8.6, MZ1 = 10.6;
  water(-14.4, (MZ0 + MZ1) / 2, 25.2, MZ1 - MZ0); water(14.4, (MZ0 + MZ1) / 2, 25.2, MZ1 - MZ0);
  addRect(-60, -1.8, MZ0, MZ1); addRect(1.8, 60, MZ0, MZ1);
  for (let i = 0; i < 24; i++) lotus((i % 2 ? 1 : -1) * (4 + Math.random() * 22), MZ0 + 0.4 + Math.random() * 1.2);
  // causeway with the naga balustrades: gods on the west, demons on the east
  scene.add(box(3.6, 0.2, MZ1 - MZ0 + 0.4, 0xa89878, 0, 0.1, (MZ0 + MZ1) / 2));
  for (const sx of [-1, 1]) {
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, MZ1 - MZ0 + 1.6, 10), mat(STONE)); body.rotation.x = Math.PI / 2; body.position.set(sx * 2.05, 1.05, (MZ0 + MZ1) / 2); body.castShadow = true; scene.add(body);
    for (let i = 0; i < 4; i++) { const s = statue(sx < 0 ? "deva" : "asura"); place(s, sx * 2.45, MZ0 + 0.2 + i * 0.6, -sx * Math.PI / 2); scene.add(box(0.7, 0.2, 0.7, STONE_D, sx * 2.45, 0.1, MZ0 + 0.2 + i * 0.6)); }
    const nh = nagaHead(); place(nh, sx * 2.05, MZ1 + 0.7, 0); addObs(sx * 2.05, MZ1 + 0.7, 0.8, 0.8);
  }
  // city wall with the South Gate face tower
  const WZ = 6.6;
  for (const sx of [-1, 1]) {
    const w = 26; scene.add(box(w, 3.4, 0.9, LATERITE, sx * (1.7 + w / 2), 1.7, WZ));
    for (let i = 0; i < 13; i++) scene.add(box(1, 0.5, 1, LATERITE, sx * (2.4 + i * 2), 3.65, WZ));
    addRect(sx < 0 ? -60 : 1.6, sx < 0 ? -1.6 : 60, WZ - 0.5, WZ + 0.5);
  }
  const gate = new THREE.Group();
  for (const gx of [-1.7, 1.7]) gate.add(box(1.2, 5, 1.6, STONE, gx, 2.5, 0));
  gate.add(box(4.6, 1.2, 1.6, STONE, 0, 5.6, 0));
  const ft = faceTower(2.2, 5); ft.position.y = 6.2; gate.add(ft);
  for (const sx of [-1, 1]) { const e = elephant(); e.scale.setScalar(0.55); e.rotation.y = sx * Math.PI / 2; e.position.set(sx * 2.6, 0.2, 0.9); e.traverse(m => { if (m.isMesh) m.material = mat(STONE); }); gate.add(e); }
  shadowAll(gate); place(gate, 0, WZ); addObs(-1.9, WZ, 1.6, 1.8); addObs(1.9, WZ, 1.6, 1.8);

  // ================= THE BAYON (centre of Angkor Thom) =================
  const bay = new THREE.Group();
  bay.add(box(13, 1.0, 13, STONE_D, 0, 0.5, 0));
  bay.add(box(10.6, 1.2, 10.6, STONE, 0, 1.6, 0));
  bay.add(box(8, 1.2, 8, STONE_D, 0, 2.8, 0));
  for (let i = -5; i <= 5; i += 2.5) for (const [x, z] of [[i, 6.4], [i, -6.4], [6.4, i], [-6.4, i]]) bay.add(box(0.4, 1.4, 0.4, STONE, x, 1.7, z)); // gallery pillars
  const towers = [[-4.2, -4.2], [4.2, -4.2], [-4.2, 4.2], [4.2, 4.2], [0, -4.4], [0, 4.4], [-4.4, 0], [4.4, 0]];
  for (const [x, z] of towers) { const t = faceTower(1.6, 4.2); t.position.set(x, 2.2, z); bay.add(t); }
  const ct = faceTower(2.6, 7.5); ct.position.set(0, 3.4, 0); bay.add(ct);
  bay.add(box(2.2, 1.0, 2.6, STONE_D, 0, 0.5, 7.2)); bay.add(box(1.6, 1.6, 1.2, STONE, 0, 1.6, 6.9)); // south stair and porch
  // scaffolding: still under construction around 1200
  for (let i = 0; i < 4; i++) bay.add(box(0.1, 6, 0.1, 0x8a6a3a, 4.8 + (i % 2) * 1.2, 5, -4.8 - Math.floor(i / 2) * 1.2));
  for (let k = 0; k < 4; k++) bay.add(box(1.4, 0.08, 1.4, 0x8a6a3a, 5.4, 3 + k * 1.3, -5.4));
  shadowAll(bay); place(bay, 0, -16); addObs(0, -16, 13.2, 13.2); addObs(0, -8.8, 2.4, 1.2);

  // ================= TERRACE OF THE ELEPHANTS (game show) =================
  const ter = new THREE.Group();
  ter.add(box(3, 2.2, 14, STONE, 0, 1.1, 0));
  ter.add(box(3.3, 0.3, 14.3, STONE_D, 0, 2.35, 0));
  for (let i = -6; i <= 6; i += 2) { const e = elephant(); e.scale.setScalar(0.45); e.rotation.y = Math.PI / 2; e.position.set(1.4, 0.05, i); e.traverse(m => { if (m.isMesh) m.material = mat(STONE_D); }); ter.add(e); }
  ter.add(box(1.4, 0.8, 3, STONE_D, 2, 0.4, 0)); // stair
  // festival stage on top
  for (let i = 0; i < 7; i++) { const l = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), mat(i % 2 ? 0xff6b9a : 0xffd65c, { emissive: i % 2 ? 0xff6b9a : 0xffd65c, emissiveIntensity: 0.8 })); l.position.set(-0.6, 3.6, -4.5 + i * 1.5); ter.add(l); }
  for (const z of [-5, 5]) { ter.add(box(0.08, 2.2, 0.08, 0x5a3a1a, -0.6, 3.6, z)); const p = new THREE.Mesh(new THREE.ConeGeometry(0.9, 0.35, 12), mat(0xffd65c)); p.position.set(-0.6, 4.8, z); ter.add(p); }
  ter.add(box(0.1, 0.1, 9.2, 0x3a2a1a, -0.6, 3.6, 0));
  shadowAll(ter); place(ter, -14, -4); addObs(-14, -4, 3.4, 14.4); addObs(-12, -4, 1.4, 3.2);
  // royal palace behind (wood and tile)
  const pal = new THREE.Group();
  pal.add(box(7, 1, 5, LATERITE, 0, 0.5, 0)); pal.add(box(6, 2.2, 4, 0x8a4a22, 0, 2.1, 0));
  const pr = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 5.2, 2.2, 4), mat(0xc8973a)); pr.rotation.y = Math.PI / 4; pr.scale.z = 0.7; pr.position.y = 4.3; pal.add(pr);
  shadowAll(pal); place(pal, -21.5, -6); addObs(-21.5, -6, 7.2, 5.2);
  const phim = lotusTower(1.6, 5, LATERITE); place(phim, -21, -16); addObs(-21, -16, 3.4, 3.4); // Phimeanakas
  scene.add(box(3.6, 1.6, 3.6, LATERITE, -21, 0.8, -16));

  // ================= HOSPITAL (arogyasala) and rest house =================
  const hos = new THREE.Group();
  hos.add(box(7, 1.2, 0.4, LATERITE, 0, 0.6, -3)); hos.add(box(0.4, 1.2, 6, LATERITE, -3.3, 0.6, 0)); hos.add(box(0.4, 1.2, 6, LATERITE, 3.3, 0.6, 0));
  hos.add(box(2.6, 1.2, 0.4, LATERITE, -2, 0.6, 3)); hos.add(box(2.6, 1.2, 0.4, LATERITE, 2, 0.6, 3));
  hos.add(box(2.2, 2.2, 2.2, LATERITE, 0, 1.1, -1)); const ht = lotusTower(0.9, 2.8, LATERITE); ht.position.set(0, 2.2, -1); hos.add(ht);
  hos.add(box(4, 1.6, 2, 0x8a5a32, 0, 0.8, 1.5)); // wooden ward
  const hr = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 3, 1, 4), mat(0xc9a35a)); hr.rotation.y = Math.PI / 4; hr.scale.z = 0.55; hr.position.set(0, 2.1, 1.5); hos.add(hr);
  for (let i = 0; i < 3; i++) { const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.15, 0.35, 8), mat(0x6b4423)); pot.position.set(-1.2 + i * 1.2, 0.2, 2.6); hos.add(pot); }
  shadowAll(hos); place(hos, 17, -19); addObs(17, -22, 7.4, 0.8); addObs(13.7, -19, 0.8, 6.4); addObs(20.3, -19, 0.8, 6.4); addObs(17, -20, 2.4, 2.4); addObs(17, -17.5, 4.2, 2.2); addObs(15, -16, 2.8, 0.6); addObs(19, -16, 2.8, 0.6);
  const rest = new THREE.Group(); rest.add(box(6, 2, 2.4, LATERITE, 0, 1, 0)); for (let i = 0; i < 4; i++) rest.add(box(0.5, 0.7, 0.05, 0x2a1a10, -2.1 + i * 1.4, 1.2, 1.22)); rest.add(box(6.2, 0.4, 2.6, STONE_D, 0, 2.2, 0));
  shadowAll(rest); place(rest, 18, -6); addObs(18, -6, 6.2, 2.6);

  // ================= ANGKOR WAT (south-east, facing west) =================
  const AX = 16, AZ = 19.5, MO = 15, MW = 1.8;
  water(AX, AZ - MO / 2 + MW / 2, MO, MW); water(AX, AZ + MO / 2 - MW / 2, MO, MW); water(AX + MO / 2 - MW / 2, AZ, MW, MO - 2 * MW);
  water(AX - MO / 2 + MW / 2, AZ - (MO / 2 - MW) / 2 - 0.9, MW, MO / 2 - MW - 0.9); water(AX - MO / 2 + MW / 2, AZ + (MO / 2 - MW) / 2 + 0.9, MW, MO / 2 - MW - 0.9);
  addRect(AX - MO / 2, AX + MO / 2, AZ - MO / 2, AZ - MO / 2 + MW); addRect(AX - MO / 2, AX + MO / 2, AZ + MO / 2 - MW, AZ + MO / 2);
  addRect(AX + MO / 2 - MW, AX + MO / 2, AZ - MO / 2, AZ + MO / 2);
  addRect(AX - MO / 2, AX - MO / 2 + MW, AZ - MO / 2, AZ - 1); addRect(AX - MO / 2, AX - MO / 2 + MW, AZ + 1, AZ + MO / 2);
  for (let i = 0; i < 14; i++) { const t = Math.random() * MO - MO / 2; lotus(AX + t, AZ - MO / 2 + 0.9); lotus(AX + MO / 2 - 0.9, AZ + t * 0.8); }
  scene.add(box(MW + 0.4, 0.2, 2, 0xa89878, AX - MO / 2 + MW / 2, 0.1, AZ)); // causeway
  for (const sz of [-1, 1]) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, MW + 0.6, 8), mat(STONE)); b.rotation.z = Math.PI / 2; b.position.set(AX - MO / 2 + MW / 2, 0.6, AZ + sz * 1.05); scene.add(b); const nh = nagaHead(); nh.scale.setScalar(0.6); place(nh, AX - MO / 2 - 0.3, AZ + sz * 1.05, Math.PI / 2); }
  const aw = new THREE.Group();
  aw.add(box(8.6, 0.8, 8.6, STONE_D, 0, 0.4, 0));
  // outer gallery
  aw.add(box(8.6, 1.4, 0.5, STONE, 0, 1.5, -4.05)); aw.add(box(8.6, 1.4, 0.5, STONE, 0, 1.5, 4.05)); aw.add(box(0.5, 1.4, 8.6, STONE, 4.05, 1.5, 0));
  aw.add(box(0.5, 1.4, 3.2, STONE, -4.05, 1.5, -2.7)); aw.add(box(0.5, 1.4, 3.2, STONE, -4.05, 1.5, 2.7));
  const gop = lotusTower(0.8, 2.4); gop.position.set(-4.1, 2.2, 0); aw.add(gop); aw.add(box(0.9, 0.3, 2.4, STONE_D, -4.1, 2.25, 0));
  aw.add(box(6, 1, 6, STONE, 0, 1.3, 0)); aw.add(box(4, 1, 4, STONE_D, 0, 2.3, 0));
  for (const [x, z] of [[-2.4, -2.4], [2.4, -2.4], [-2.4, 2.4], [2.4, 2.4]]) { const t = lotusTower(0.7, 3.8); t.position.set(x, 1.8, z); aw.add(t); }
  const cen = lotusTower(1.0, 5.6); cen.position.set(0, 2.8, 0); aw.add(cen);
  for (const r of [1.2, 2.2]) aw.add(box(1.2, r * 0.6, 1.4, STONE_D, -3.3 + r * 0.4, 0.4 + r * 0.3, 0)); // west stairs
  shadowAll(aw); place(aw, AX + 0.6, AZ); addObs(AX + 0.6, AZ, 8.8, 8.8);
  // equinox mirror stands in front of the west gate (for the puzzle)
  for (const sz of [-0.8, 0.8]) { scene.add(box(0.1, 1.2, 0.1, 0x5a3a1a, AX - 4.6, 0.6, AZ + sz)); const m = new THREE.Mesh(new THREE.CircleGeometry(0.3, 16), mat(0xf6d27a, { metalness: 0.9, roughness: 0.2 })); m.position.set(AX - 4.6, 1.3, AZ + sz); m.rotation.y = -Math.PI / 2 + sz * 0.6; scene.add(m); }

  // ================= WEST BARAY (reservoir) with the West Mebon =================
  water(-19, 19.5, 14, 11);
  scene.add(box(14.6, 0.35, 0.5, 0x8a6a42, -19, 0.17, 13.75)); scene.add(box(0.5, 0.35, 11.6, 0x8a6a42, -11.75, 0.17, 19.5));
  addRect(-60, -11.5, 13.5, 60);
  const meb = new THREE.Group(); meb.add(box(2.4, 0.6, 2.4, STONE_D, 0, 0.3, 0)); const mt = lotusTower(0.6, 2.2); mt.position.y = 0.6; meb.add(mt); shadowAll(meb); place(meb, -19, 20);
  for (let i = 0; i < 12; i++) lotus(-24 + Math.random() * 10, 15 + Math.random() * 9);
  // irrigation channel and rice paddies
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) {
    const px = -22 + i * 4.2, pz = -24 + j * 4.2;
    scene.add(box(4, 0.25, 4, 0x7a5a32, px, 0.12, pz)); scene.add(box(3.6, 0.06, 3.6, 0x6fa7a0, px, 0.27, pz));
    const inst = new THREE.InstancedMesh(new THREE.BoxGeometry(0.08, 0.4, 0.08), mat(0x7cc242), 49); const m4 = new THREE.Matrix4(); let k = 0;
    for (let a = 0; a < 7; a++) for (let b = 0; b < 7; b++) { m4.makeTranslation(px - 1.5 + a * 0.5, 0.45, pz - 1.5 + b * 0.5); inst.setMatrixAt(k++, m4); } scene.add(inst);
    addObs(px, pz, 4, 4);
  }

  // ================= MARKET (women ran the stalls) =================
  const mk = [[-4.4, 13.5, 0xc0392b, 'rice'], [-4.4, 16.4, 0x2e86c1, 'fish'], [-4.4, 19.3, 0xf1c40f, 'porcelain'], [-8.2, 13.5, 0x8e44ad, 'cloth'], [-8.2, 16.4, 0x27ae60, 'fruit'], [-8.2, 19.3, 0xe67e22, 'rice']];
  for (const [x, z, c, g] of mk) { place(parasolStall(c, g), x, z, x > -6 ? Math.PI / 2 : -Math.PI / 2); addObs(x, z, 1.6, 2.0); }

  // ================= Houses, trees, people's things =================
  const houses = [[5.2, 13.6, 0], [5.2, 24.4, Math.PI], [-6.2, 24.4, Math.PI], [9, 2.4, Math.PI], [14, 1.8, Math.PI], [22, 1.6, Math.PI], [8, -10, 0], [9, -24, 0], [24, -12, -Math.PI / 2], [-8, -24, 0], [-25, 3, Math.PI / 2], [-8, 2.6, Math.PI]];
  houses.forEach(([x, z, r], i) => { place(stiltHouse(3, 2.6, [0x8a5a32, 0x9a6a3a, 0x7a4a28][i % 3]), x, z, r); addObs(x, z, 3.2, 3.6); });
  const palms = [[3, 11.8], [-3, 11.8], [3, 22], [-2.6, 26], [7, 17], [7, 22], [12, 4.5], [-4, 3], [-10, 3.5], [5, -6], [-5, -26], [25, -24], [25, 5], [-25, -12], [-17, 4]];
  for (const [x, z] of palms) { place(sugarPalm(5 + Math.random() * 2), x, z, Math.random() * 6); addObs(x, z, 0.5, 0.5); }
  const jt = [[10, -14], [24, -2], [-25, -2], [12, -26], [26, 24], [-25, 10], [-26, 26], [24, 10], [-6, -12], [7, -18]];
  for (const [x, z] of jt) { place(jungleTree(0.9 + Math.random() * 0.3), x, z); addObs(x, z, 0.8, 0.8); }
  // distant jungle and the sacred hill of Phnom Kulen
  for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2; const r = 40 + Math.random() * 12; const t = jungleTree(1.4 + Math.random()); t.position.set(Math.cos(a) * r, 0, Math.sin(a) * r); scene.add(t); }
  const kulen = new THREE.Mesh(new THREE.ConeGeometry(30, 10, 7), mat(0x4a7a3a)); kulen.position.set(20, 5, -70); scene.add(kulen);
  for (let i = 0; i < 6; i++) { const c = cloud(); c.position.set(-60 + Math.random() * 120, 20 + Math.random() * 6, -50 + Math.random() * 80); scene.add(c); const sp = 0.4 + Math.random() * 0.4; updaters.push(dt => { c.position.x += dt * sp; if (c.position.x > 70) c.position.x = -70; }); }

  // ================= Walking elephants =================
  const ele = elephant(); scene.add(ele);
  const path = [[-9, 2], [-9, -11], [-5, -11], [-5, 2]];
  let seg = 0, segT = 0;
  updaters.push((dt, t) => {
    const a = path[seg], b = path[(seg + 1) % path.length]; const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    segT += dt * 1.1 / len; if (segT >= 1) { segT = 0; seg = (seg + 1) % path.length; }
    const x = a[0] + (b[0] - a[0]) * segT, z = a[1] + (b[1] - a[1]) * segT;
    ele.position.set(x, 0, z); ele.rotation.y = Math.atan2(b[0] - a[0], b[1] - a[1]);
    ele.userData.legs.forEach((l, i) => l.rotation.x = Math.sin(t * 4 + (i % 2 ? Math.PI : 0) + (i > 1 ? Math.PI / 2 : 0)) * 0.3);
    ele.userData.trunk.rotation.x = Math.sin(t * 1.5) * 0.25; ele.userData.body.position.y = Math.abs(Math.sin(t * 4)) * 0.05;
  });
  const ele2 = elephant(); place(ele2, 6.2, 4.2, -Math.PI / 2); addObs(6.2, 4.2, 2.6, 1.8);
  updaters.push((dt, t) => { ele2.userData.trunk.rotation.x = Math.sin(t * 1.2) * 0.35; ele2.userData.body.rotation.z = Math.sin(t * 0.8) * 0.02; });
  // the moving elephant: keep the player out of its way
  const eleObs = { minX: 0, maxX: 0, minZ: 0, maxZ: 0 }; obstacles.push(eleObs);
  updaters.push(() => { eleObs.minX = ele.position.x - 0.9; eleObs.maxX = ele.position.x + 0.9; eleObs.minZ = ele.position.z - 0.9; eleObs.maxZ = ele.position.z + 0.9; });

  // ================= Portal (south) =================
  const portal = new THREE.Group();
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.6, 0.18, 12, 48), mat(0xc8973a, { metalness: 0.8, roughness: 0.25, emissive: 0x5a3a00, emissiveIntensity: 0.4 }));
  const swirl = new THREE.Mesh(new THREE.CircleGeometry(1.5, 48), new THREE.MeshBasicMaterial({ color: 0x7fd3e6, transparent: true, opacity: 0.75, side: THREE.DoubleSide }));
  portal.add(ring, swirl); portal.position.set(0, 2.1, 25); portal.visible = false; scene.add(portal);
  updaters.push((dt, t) => { if (portal.visible) { ring.rotation.z += dt; swirl.material.opacity = 0.55 + Math.sin(t * 3) * 0.2; } });

  return { obstacles, updaters, portal, groundY: () => 0, portalPos: [0, 25] };
}
