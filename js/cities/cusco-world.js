// Blocky Cusco, c. 1450 CE: the great plaza (Haukaypata), the Coricancha sun temple with its gold band,
// the zigzag walls of Sacsayhuaman on the hill, stone kancha compounds, storehouses, terraces, a canal and llamas.
import * as THREE from 'three';
import { mat } from '../characters.js';
import { box, studTexture, cloud } from '../world.js';

const ANDESITE = 0x8f8a80, ANDESITE_D = 0x76716a, LIME = 0xa89a80, THATCH = 0xc9a35a, GOLD = 0xe8b400;

// irregular fitted-stone wall (Inca masonry): a row of slightly different blocks
function inkaWall(len, h, d = 0.7, color = ANDESITE, big = false) {
  const g = new THREE.Group(); let x = -len / 2; let k = 0;
  while (x < len / 2 - 0.05) {
    const w = Math.min(len / 2 - x, (big ? 1.4 : 0.7) + ((k * 37) % 7) * (big ? 0.12 : 0.06));
    let y = 0; let r = 0;
    while (y < h - 0.01) {
      const hh = Math.min(h - y, (big ? 1.1 : 0.45) + (((k + r) * 53) % 5) * (big ? 0.15 : 0.05));
      const c = [color, ANDESITE_D, 0x9a958a][(k + r) % 3];
      g.add(box(w - 0.04, hh - 0.04, d, c, x + w / 2, y + hh / 2, 0));
      y += hh; r++;
    }
    x += w; k++;
  }
  return g;
}
function gableHouse(w = 3, d = 2.4, color = ANDESITE) {
  const g = new THREE.Group();
  g.add(inkaWall(w, 1.6, d, color)); g.children[0].position.z = 0;
  const walls = new THREE.Group();
  walls.add(box(w, 1.6, 0.3, color, 0, 0.8, d / 2 - 0.15)); walls.add(box(w, 1.6, 0.3, color, 0, 0.8, -d / 2 + 0.15));
  walls.add(box(0.3, 1.6, d, color, -w / 2 + 0.15, 0.8, 0)); walls.add(box(0.3, 1.6, d, color, w / 2 - 0.15, 0.8, 0));
  g.clear(); g.add(walls);
  // trapezoidal Inca doorway
  const s = new THREE.Shape(); s.moveTo(-0.38, 0); s.lineTo(-0.27, 1.2); s.lineTo(0.27, 1.2); s.lineTo(0.38, 0); s.lineTo(-0.38, 0);
  const door = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: false }), mat(0x2a2018)); door.position.set(0, 0, d / 2 + 0.01); g.add(door);
  const roof = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 1, 1.4, 4, 1), mat(THATCH)); roof.rotation.y = Math.PI / 4; roof.scale.set(w * 0.78, 1, d * 0.78); roof.position.y = 2.3; roof.castShadow = true; g.add(roof);
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
  return g;
}
function qollqa() { // round storehouse
  const g = new THREE.Group();
  const w = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.95, 1.4, 12), mat(LIME)); w.position.y = 0.7; g.add(w);
  const r = new THREE.Mesh(new THREE.ConeGeometry(1.15, 1.1, 12), mat(THATCH)); r.position.y = 1.95; g.add(r);
  g.add(box(0.4, 0.4, 0.05, 0x2a2018, 0, 1.0, 0.92));
  g.traverse(m => { if (m.isMesh) m.castShadow = true; });
  return g;
}
function llama(color = 0xf0e6d6) {
  const g = new THREE.Group();
  const body = new THREE.Group(); g.add(body);
  body.add(box(0.5, 0.45, 1.0, color, 0, 0.9, 0));
  body.add(box(0.22, 0.75, 0.22, color, 0, 1.4, 0.42));
  body.add(box(0.26, 0.24, 0.4, color, 0, 1.82, 0.52));
  for (const x of [-0.08, 0.08]) body.add(box(0.06, 0.2, 0.06, color, x, 2.0, 0.42));
  body.add(box(0.12, 0.2, 0.12, 0xa8281c, 0.18, 1.5, 0.42)); // tassel
  const legs = [];
  for (const [x, z] of [[-0.16, 0.36], [0.16, 0.36], [-0.16, -0.36], [0.16, -0.36]]) { const l = new THREE.Group(); l.position.set(x, 0.7, z); l.add(box(0.12, 0.7, 0.12, 0x8a7a6a, 0, -0.35, 0)); g.add(l); legs.push(l); }
  g.traverse(m => { if (m.isMesh) m.castShadow = true; });
  g.userData = { legs, body };
  return g;
}
function terrace(steps, w, d, x, z, rot, scene) {
  const g = new THREE.Group();
  for (let i = 0; i < steps; i++) {
    g.add(box(w, 0.7, d - i * 1.4, ANDESITE_D, 0, 0.35 + i * 0.7, -i * 0.7));
    g.add(box(w - 0.1, 0.12, d - i * 1.4 - 0.1, 0x6aa84a, 0, 0.76 + i * 0.7, -i * 0.7));
    const inst = new THREE.InstancedMesh(new THREE.BoxGeometry(0.1, 0.3, 0.1), mat(i % 2 ? 0x8ac04a : 0x6a9a3a), Math.floor(w / 0.6) * 1); const m4 = new THREE.Matrix4();
    for (let k = 0; k < Math.floor(w / 0.6); k++) { m4.makeTranslation(-w / 2 + 0.3 + k * 0.6, 0.95 + i * 0.7, -i * 0.7 + (d - i * 1.4) / 2 - 0.4); inst.setMatrixAt(k, m4); }
    g.add(inst);
  }
  g.position.set(x, 0, z); g.rotation.y = rot; scene.add(g);
  return g;
}

export function buildCusco(scene, lowGfx = false) {
  const obstacles = [];
  const updaters = [];
  const addObs = (x, z, w, d) => obstacles.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2 });
  const addRect = (x0, x1, z0, z1) => obstacles.push({ minX: x0, maxX: x1, minZ: z0, maxZ: z1 });
  const place = (obj, x, z, rotY = 0, y = 0) => { obj.position.set(x, y, z); obj.rotation.y = rotY; scene.add(obj); return obj; };
  const shadowAll = o => o.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });

  scene.background = new THREE.Color(0xa9d3f0);
  scene.fog = new THREE.Fog(0xc4def0, 50, 130);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x6a7a5a, 1.25));
  const sun = new THREE.DirectionalLight(0xfff2d8, 2.6);
  sun.position.set(-16, 36, 12); sun.castShadow = !lowGfx; sun.shadow.mapSize.set(2048, 2048);
  const sc = sun.shadow.camera; sc.left = -34; sc.right = 34; sc.top = 34; sc.bottom = -34; sc.near = 1; sc.far = 95;
  sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.03; scene.add(sun);

  const gt = studTexture('#7aa85a', '#86b466', '#6a9a4a'); gt.repeat.set(70, 70);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(140, 140), new THREE.MeshStandardMaterial({ map: gt, roughness: 0.85 }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; ground.name = 'ground'; scene.add(ground);
  const pv = studTexture('#a39d90', '#b0aa9c', '#8f897c');
  const pave = (x, z, w, d) => { const t = pv.clone(); t.needsUpdate = true; t.repeat.set(w / 2, d / 2); const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.08, d), new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 })); m.position.set(x, 0.04, z); m.receiveShadow = true; m.name = 'ground'; scene.add(m); };
  pave(-2, -2, 18, 14); pave(0, 14, 4, 22); pave(9, 6, 10, 3); pave(-16, -8, 12, 3); pave(-2, -16, 4, 14);

  // ================= Haukaypata, the great plaza, with the ushnu =================
  const ush = new THREE.Group();
  ush.add(box(4, 0.6, 4, ANDESITE, 0, 0.3, 0)); ush.add(box(3, 0.6, 3, ANDESITE_D, 0, 0.9, 0)); ush.add(box(1.2, 0.5, 1.2, ANDESITE, 0, 1.45, 0));
  const throne = box(0.8, 0.8, 0.5, GOLD, 0, 2.1, -0.3, { metalness: 0.7, roughness: 0.3 }); ush.add(throne);
  for (let i = 0; i < 6; i++) { const l = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), mat(i % 2 ? 0xff6b9a : 0xffd65c, { emissive: i % 2 ? 0xff6b9a : 0xffd65c, emissiveIntensity: 0.8 })); const a = i / 6 * Math.PI * 2; l.position.set(Math.cos(a) * 1.7, 1.35, Math.sin(a) * 1.7); ush.add(l); }
  shadowAll(ush); place(ush, -4, -5); addObs(-4, -5, 4.2, 4.2);
  // banners
  for (const [x, z] of [[-10, -8], [6, -8], [-10, 4], [6, 4]]) { scene.add(box(0.1, 3.5, 0.1, 0x5a3a1a, x, 1.75, z)); const f = box(0.05, 1, 1.4, [0xa8281c, 0xf1c40f, 0x2e86c1, 0x27ae60][(x + z + 40) % 4 | 0], x, 3, z + 0.7); scene.add(f); }

  // kancha compounds around the plaza
  const kanchas = [[-14, 4, 0], [-14, -14, Math.PI / 2], [12, -14, -Math.PI / 2], [-6, 9, Math.PI], [-14.5, 13, Math.PI], [5, 16, -Math.PI / 2], [20, 3, -Math.PI / 2], [-20.5, -2, Math.PI / 2]];
  kanchas.forEach(([x, z, r], i) => { place(gableHouse(3.4, 2.6, i % 2 ? ANDESITE : LIME), x, z, r); addObs(x, z, (Math.abs(Math.sin(r)) > 0.5 ? 2.8 : 3.6), (Math.abs(Math.sin(r)) > 0.5 ? 3.6 : 2.8)); });
  // Acllawasi (house of the chosen women): long fine-stone wall
  const acl = inkaWall(9, 2.4, 0.8, ANDESITE); place(acl, 7, 7.6); addObs(7, 7.6, 9, 0.9);
  const acl2 = inkaWall(5, 2.4, 0.8, ANDESITE); place(acl2, 11.6, 10, Math.PI / 2); addObs(11.6, 10, 0.9, 5);
  // looms in front
  for (let i = 0; i < 2; i++) { const lm = new THREE.Group(); lm.add(box(0.1, 1.2, 0.1, 0x5a3a1a, -0.6, 0.6, 0)); lm.add(box(0.1, 1.2, 0.1, 0x5a3a1a, 0.6, 0.6, 0)); lm.add(box(1.3, 0.08, 0.08, 0x5a3a1a, 0, 1.2, 0)); lm.add(box(1.1, 0.8, 0.03, [0xa8281c, 0x2e86c1][i], 0, 0.7, 0)); for (let k = 0; k < 4; k++) lm.add(box(1.1, 0.08, 0.035, [0xf1c40f, 0x1b1b1b, 0xf5f0e0, 0x27ae60][k], 0, 0.45 + k * 0.17, 0)); shadowAll(lm); place(lm, 3 + i * 3, 6.4); }

  // ================= Coricancha, temple of the sun (south-east) =================
  const cor = new THREE.Group();
  // curved wall
  for (let i = 0; i <= 8; i++) { const a = -Math.PI / 2 + i / 8 * Math.PI; const b = box(1.25, 3, 0.9, ANDESITE, Math.cos(a) * 4.2, 1.5, Math.sin(a) * 4.2); b.rotation.y = -a; cor.add(b); const gb = box(1.27, 0.35, 0.92, GOLD, Math.cos(a) * 4.2, 2.7, Math.sin(a) * 4.2, { metalness: 0.8, roughness: 0.25, emissive: 0x5a3a00, emissiveIntensity: 0.3 }); gb.rotation.y = -a; cor.add(gb); }
  cor.add(box(7, 3, 0.9, ANDESITE, -3.4, 1.5, -4.1)); cor.add(box(7, 3, 0.9, ANDESITE, -3.4, 1.5, 4.1));
  cor.add(box(7.2, 0.35, 0.95, GOLD, -3.4, 2.7, -4.1, { metalness: 0.8, roughness: 0.25 })); cor.add(box(7.2, 0.35, 0.95, GOLD, -3.4, 2.7, 4.1, { metalness: 0.8, roughness: 0.25 }));
  const hall = gableHouse(5, 3.4, ANDESITE); hall.position.set(-3, 0, 0); hall.rotation.y = Math.PI / 2; cor.add(hall);
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 0.15, 24), mat(GOLD, { metalness: 0.9, roughness: 0.2, emissive: 0x6a4a00, emissiveIntensity: 0.5 })); disc.rotation.z = Math.PI / 2; disc.position.set(-0.3, 4.2, 0); cor.add(disc);
  for (let i = 0; i < 12; i++) { const ray = box(0.08, 0.5, 0.12, GOLD, -0.3, 4.2 + Math.cos(i / 12 * Math.PI * 2) * 1.4, Math.sin(i / 12 * Math.PI * 2) * 1.4, { metalness: 0.9, roughness: 0.2 }); ray.rotation.x = -i / 12 * Math.PI * 2; cor.add(ray); }
  // golden garden: maize and llamas of gold
  for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.7, 6), mat(GOLD, { metalness: 0.9, roughness: 0.2 })); m.position.set(1.2 + (i % 3) * 0.5, 0.35, -1 + Math.floor(i / 3) * 2); cor.add(m); }
  const gl = llama(GOLD); gl.traverse(o => { if (o.isMesh) o.material = mat(GOLD, { metalness: 0.9, roughness: 0.2 }); }); gl.scale.setScalar(0.7); gl.position.set(2.2, 0, 1.6); gl.rotation.y = -1; cor.add(gl);
  shadowAll(cor); place(cor, 17, 16, Math.PI);
  // obstacles: (rotated by PI) curved wall faces west
  addRect(12.4, 24.2, 11.4, 20.6);
  disc.userData.spin = true; updaters.push(dt => { disc.rotation.x += dt * 0.3; });

  // ================= Sacsayhuaman (north hill): zigzag walls =================
  const sac = new THREE.Group();
  for (let tier = 0; tier < 3; tier++) {
    const y = tier * 2.2, zz = -tier * 2.4, n = 8 - tier;
    for (let i = 0; i < n; i++) {
      const seg = inkaWall(3.2, 2.2 + 0.3, 1.2, [ANDESITE, 0x9a958a, ANDESITE_D][tier], true);
      seg.position.set(-n * 1.5 + i * 3 + 1.5, y, zz + (i % 2 ? -0.8 : 0.8)); seg.rotation.y = i % 2 ? 0.5 : -0.5; sac.add(seg);
    }
    sac.add(box(n * 3 + 1, y + 0.1, 3, 0x6a8a4a, 0, (y + 0.1) / 2, zz - 1.8));
  }
  const tower = new THREE.Mesh(new THREE.CylinderGeometry(2, 2.2, 3, 14), mat(ANDESITE)); tower.position.set(0, 7.5, -8.5); sac.add(tower);
  shadowAll(sac); place(sac, 0, -23); addRect(-14, 14, -27, -21.6);
  // a giant stone being dragged by mit'a workers
  const stone = box(2.4, 1.6, 1.8, 0x9a958a, 9, 0.8, -18); stone.rotation.y = 0.3; scene.add(stone); addObs(9, -18, 2.6, 2.2);
  for (let i = 0; i < 3; i++) { const rope = box(0.06, 0.06, 3, 0xc9a35a, 9.6 + i * 0.4, 0.8, -15.6); scene.add(rope); }

  // ================= Storehouses (qollqa) on the east slope =================
  for (let i = 0; i < 6; i++) { const q = qollqa(); const x = 18 + (i % 3) * 2.6, z = -14 + Math.floor(i / 3) * 2.8; place(q, x, z); addObs(x, z, 1.9, 1.9); }
  const kall = gableHouse(5, 3, LIME); place(kall, 14.5, -6.5, Math.PI); addObs(14.5, -6.5, 5.2, 3.2); // kallanka (administrative hall)

  // ================= Terraces (andenes) west and east edges =================
  terrace(4, 10, 6, -21, -20, Math.PI / 2, scene); addRect(-27, -18, -25, -15);
  terrace(4, 8, 6, 23.5, -22, -Math.PI / 2, scene); addRect(20.5, 27, -26, -18);
  terrace(3, 10, 5, -21, 21, Math.PI / 2, scene); addRect(-27, -18.5, 16, 26);

  // ================= Canal (the channeled Saphy river) with two stone bridges =================
  const wtex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); g.fillStyle = '#5f9fae'; g.fillRect(0, 0, 64, 64); g.strokeStyle = 'rgba(255,255,255,0.3)'; g.lineWidth = 2; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(8 + i * 16, 0); g.lineTo(8 + i * 16 - 4, 64); g.stroke(); } const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, 17); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const CX = -9.6;
  const canal = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 34), new THREE.MeshStandardMaterial({ map: wtex, roughness: 0.2 })); canal.rotation.x = -Math.PI / 2; canal.position.set(CX, 0.06, 23); scene.add(canal);
  updaters.push(dt => { wtex.offset.y -= dt * 0.3; });
  for (const s of [-1, 1]) scene.add(box(0.35, 0.35, 34, ANDESITE_D, CX + s * 0.85, 0.17, 23));
  addRect(CX - 1, CX + 1, 13.2, 40); addRect(CX - 1, CX + 1, 6, 9.6);
  scene.add(box(2.6, 0.25, 3.2, ANDESITE, CX, 0.12, 11.4));

  // ================= Road north-west with a tambo and a rope bridge over a gorge =================
  const tambo = gableHouse(3.4, 2.6, LIME); place(tambo, -18.2, -10.4); addObs(-18.2, -10.4, 3.6, 2.8);
  // gorge and Q'eswachaka-style rope bridge (scenery, west edge)
  scene.add(box(4, 0.1, 22, 0x3a3a3a, -25, 0.02, -2));
  const gw = new THREE.Mesh(new THREE.PlaneGeometry(2, 22), new THREE.MeshStandardMaterial({ map: wtex, roughness: 0.2 })); gw.rotation.x = -Math.PI / 2; gw.position.set(-25, 0.05, -2); scene.add(gw);
  addRect(-27.5, -23, -13, 9);
  const rb = new THREE.Group();
  for (const z of [-0.5, 0.5]) { for (let i = 0; i < 10; i++) { const s = box(0.45, 0.05, 0.06, THATCH, -2 + i * 0.45, 0.6 - Math.sin(i / 9 * Math.PI) * 0.35, z); rb.add(s); } }
  for (let i = 0; i < 10; i++) rb.add(box(0.45, 0.05, 1.0, 0xb08a52, -2 + i * 0.45, 0.4 - Math.sin(i / 9 * Math.PI) * 0.35, 0));
  for (const x of [-2.3, 2.3]) for (const z of [-0.6, 0.6]) rb.add(box(0.3, 1.2, 0.3, ANDESITE, x, 0.6, z));
  shadowAll(rb); place(rb, -25, -6);

  // ================= Houses of the people (outer neighborhoods) =================
  const homes = [[-5, 22, 0], [14, 24, Math.PI], [-19, 7, Math.PI / 2], [22, -1, -Math.PI / 2], [-4, -14, Math.PI / 2], [16, 0, Math.PI]];
  homes.forEach(([x, z, r]) => { place(gableHouse(2.8, 2.2, LIME), x, z, r); addObs(x, z, 3, 3); });

  // ================= Llamas =================
  const herd = [];
  for (let i = 0; i < 4; i++) { const l = llama([0xf0e6d6, 0x8a6a4a, 0x3a2a1a, 0xd9c4a0][i]); l.position.set(4 + i * 1.6, 0, 20 + (i % 2)); scene.add(l); herd.push({ l, a: i * 1.6, r: 2.4 + i * 0.3 }); }
  const herdObs = { minX: 3, maxX: 11, minZ: 17, maxZ: 23.5 }; obstacles.push(herdObs);
  updaters.push((dt, t) => herd.forEach((h, i) => {
    const a = h.a + t * 0.25; const x = 7 + Math.cos(a) * h.r, z = 20.3 + Math.sin(a) * h.r * 0.6;
    h.l.rotation.y = Math.atan2(-Math.sin(a) * h.r, Math.cos(a) * h.r * 0.6);
    h.l.position.set(x, 0, z); h.l.userData.legs.forEach((g, k) => g.rotation.x = Math.sin(t * 6 + k * 1.7) * 0.4);
  }));
  // fence for the llama pen
  for (const [x, z, w, d] of [[7, 17, 8, 0.15], [7, 23.5, 8, 0.15], [3, 20.25, 0.15, 6.5], [11, 20.25, 0.15, 6.5]]) scene.add(box(w, 0.6, d, 0x6b4423, x, 0.3, z));

  // ================= Mountains (the Apus) =================
  const peaks = [[-55, -50, 22], [-15, -65, 28], [25, -62, 24], [60, -40, 20], [-62, 10, 18], [65, 15, 17], [-45, 55, 16], [50, 55, 18]];
  for (const [x, z, h] of peaks) {
    const m = new THREE.Mesh(new THREE.ConeGeometry(h * 1.2, h, 6), mat(0x6f7a5e)); m.position.set(x, h / 2, z); scene.add(m);
    const s = new THREE.Mesh(new THREE.ConeGeometry(h * 0.38, h * 0.32, 6), mat(0xf5f7fa)); s.position.set(x, h - h * 0.16, z); scene.add(s);
  }
  for (let i = 0; i < 6; i++) { const c = cloud(); c.position.set(-60 + Math.random() * 120, 22 + Math.random() * 6, -50 + Math.random() * 80); scene.add(c); const sp = 0.4 + Math.random() * 0.4; updaters.push(dt => { c.position.x += dt * sp; if (c.position.x > 70) c.position.x = -70; }); }

  // ================= Portal =================
  const portal = new THREE.Group();
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.6, 0.18, 12, 48), mat(0xc8973a, { metalness: 0.8, roughness: 0.25, emissive: 0x5a3a00, emissiveIntensity: 0.4 }));
  const swirl = new THREE.Mesh(new THREE.CircleGeometry(1.5, 48), new THREE.MeshBasicMaterial({ color: 0x7fd3e6, transparent: true, opacity: 0.75, side: THREE.DoubleSide }));
  portal.add(ring, swirl); portal.position.set(0, 2.1, 25); portal.visible = false; scene.add(portal);
  updaters.push((dt, t) => { if (portal.visible) { ring.rotation.z += dt; swirl.material.opacity = 0.55 + Math.sin(t * 3) * 0.2; } });

  return { obstacles, updaters, portal, groundY: () => 0, portalPos: [0, 25] };
}
