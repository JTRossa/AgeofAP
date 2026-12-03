// Blocky Baghdad, 1257 CE: the Tigris, a bridge of boats, the House of Wisdom, the souk and a Mongol camp on the horizon.
import * as THREE from 'three';
import { mat } from '../characters.js';
import { box, studTexture, cloud } from '../world.js';

function dome(r, color, y = 0) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), mat(color, { roughness: 0.35 }));
  m.position.y = y; m.castShadow = true; return m;
}
function finial(y) {
  const g = new THREE.Group();
  const s = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 0.8, 6), mat(0xc8973a, { metalness: 0.7, roughness: 0.3 })); s.position.y = y + 0.4; g.add(s);
  const b = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), mat(0xc8973a, { metalness: 0.7, roughness: 0.3 })); b.position.y = y + 0.55; g.add(b);
  return g;
}
// pointed arch "iwan": a flat dark ogive shape
const archGeoCache = new Map();
function arch(w, h, color = 0x3a2a1a) {
  const key = w + ':' + h;
  if (!archGeoCache.has(key)) {
    const s = new THREE.Shape();
    const sh = h * 0.62; // straight sides
    s.moveTo(-w / 2, 0); s.lineTo(-w / 2, sh);
    s.quadraticCurveTo(-w / 2, h * 0.92, 0, h);
    s.quadraticCurveTo(w / 2, h * 0.92, w / 2, sh);
    s.lineTo(w / 2, 0); s.lineTo(-w / 2, 0);
    archGeoCache.set(key, new THREE.ExtrudeGeometry(s, { depth: 0.08, bevelEnabled: false }));
  }
  const m = new THREE.Mesh(archGeoCache.get(key), mat(color));
  const g = new THREE.Group(); m.position.z = -0.04; g.add(m);
  return g;
}
function tileBand(w, d, y, color) { return box(w + 0.06, 0.25, d + 0.06, color, 0, y, 0); }

function houseFlat(w, d, h, color = 0xd9bf8c) {
  const g = new THREE.Group();
  g.add(box(w, h, d, color, 0, h / 2, 0));
  g.add(box(w + 0.1, 0.2, d + 0.1, 0xc4a874, 0, h + 0.1, 0)); // parapet
  for (let i = 0; i < Math.max(1, Math.floor(w / 1.6)); i++) {
    const x = -w / 2 + (i + 0.5) * (w / Math.max(1, Math.floor(w / 1.6)));
    const win = arch(0.5, 0.9, 0x2a3a4a); win.position.set(x, h * 0.45, d / 2 + 0.01); g.add(win);
  }
  const door = arch(0.9, 1.6, 0x5a3a1a); door.position.set(0, 0, d / 2 + 0.02); g.add(door);
  // wooden lattice balcony (mashrabiya)
  if (h > 3) { g.add(box(1.2, 0.9, 0.4, 0x7a4a22, w / 4, h * 0.7, d / 2 + 0.2)); }
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
  return g;
}

function palm(h = 4) {
  const g = new THREE.Group();
  for (let i = 0; i < h * 2; i++) {
    const seg = box(0.32 - i * 0.008, 0.5, 0.32 - i * 0.008, i % 2 ? 0x8a6a3a : 0x7a5a2e, Math.sin(i * 0.3) * 0.08 * i * 0.1, 0.25 + i * 0.5, 0);
    g.add(seg);
  }
  const top = h;
  for (let k = 0; k < 7; k++) {
    const a = (k / 7) * Math.PI * 2;
    const f = box(2.2, 0.08, 0.5, 0x4f8a3a, Math.cos(a) * 1.0, top + 0.1, Math.sin(a) * 1.0);
    f.rotation.y = -a; f.rotation.z = -0.35; g.add(f);
  }
  for (let k = 0; k < 4; k++) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), mat(0x8a4a1a)); d.position.set(Math.cos(k * 1.6) * 0.25, top - 0.25, Math.sin(k * 1.6) * 0.25); g.add(d); }
  g.traverse(m => { if (m.isMesh) m.castShadow = true; });
  return g;
}

function stall(cloth, goods) {
  const g = new THREE.Group();
  g.add(box(2.4, 0.8, 1.2, 0x8a5a2b, 0, 0.4, 0));
  for (const sx of [-1.1, 1.1]) for (const sz of [-0.5, 0.5]) g.add(box(0.1, 2.2, 0.1, 0x5a3a1a, sx, 1.1, sz));
  const awn = box(2.8, 0.08, 1.7, cloth, 0, 2.25, 0.1); awn.rotation.x = -0.18; g.add(awn);
  const stripe = box(2.82, 0.09, 0.3, 0xfff4d6, 0, 2.26, 0.1); stripe.rotation.x = -0.18; g.add(stripe);
  if (goods === 'spice') {
    [0xd35400, 0xf1c40f, 0xa93226, 0x7d6608, 0x1e8449].forEach((c, i) => {
      const s = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.35, 10), mat(c)); s.position.set(-0.9 + i * 0.45, 0.98, 0); g.add(s);
    });
  } else if (goods === 'carpet') {
    [0x922b21, 0x1f618d, 0xb9770e].forEach((c, i) => { const r = box(0.9, 1.4, 0.05, c, -0.8 + i * 0.8, 1.5, -0.55); g.add(r); g.add(box(0.7, 1.2, 0.06, 0xf5e6c4, -0.8 + i * 0.8, 1.5, -0.54)); g.add(box(0.5, 1.0, 0.07, c, -0.8 + i * 0.8, 1.5, -0.53)); });
  } else if (goods === 'paper') {
    for (let i = 0; i < 6; i++) { const s = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.6, 8), mat(0xf3ead2)); s.rotation.z = Math.PI / 2; s.position.set(-0.6 + (i % 3) * 0.6, 0.86 + Math.floor(i / 3) * 0.15, 0.1); g.add(s); }
  } else if (goods === 'copper') {
    for (let i = 0; i < 4; i++) { const p = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 8), mat(0xb87333, { metalness: 0.7, roughness: 0.3 })); p.position.set(-0.8 + i * 0.55, 0.98, 0); g.add(p); }
  }
  g.traverse(m => { if (m.isMesh) m.castShadow = true; });
  return g;
}

function quffa() { // round Iraqi river boat
  const g = new THREE.Group();
  const b = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.7, 0.5, 16, 1, true), mat(0x6b4423, { side: THREE.DoubleSide })); b.position.y = 0.1; g.add(b);
  const floor = new THREE.Mesh(new THREE.CircleGeometry(0.7, 16), mat(0x5a3a1a)); floor.rotation.x = -Math.PI / 2; floor.position.y = -0.12; g.add(floor);
  g.add(box(0.4, 0.4, 0.4, 0xc8a26a, 0.2, 0.15, 0.1));
  return g;
}
function yurt() {
  const g = new THREE.Group();
  const w = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 1.3, 14), mat(0xe8dcc4)); w.position.y = 0.65; g.add(w);
  const r = new THREE.Mesh(new THREE.ConeGeometry(1.75, 0.9, 14), mat(0xcbb894)); r.position.y = 1.75; g.add(r);
  g.add(box(0.5, 0.9, 0.1, 0xa8281c, 0, 0.45, 1.58));
  return g;
}

export function buildBaghdad(scene, lowGfx = false) {
  const obstacles = [];
  const updaters = [];
  const addObs = (x, z, w, d) => obstacles.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2 });
  const place = (obj, x, z, rotY = 0, y = 0) => { obj.position.set(x, y, z); obj.rotation.y = rotY; scene.add(obj); return obj; };

  scene.background = new THREE.Color(0xf2d9a6);
  scene.fog = new THREE.Fog(0xf0dcb0, 45, 115);
  scene.add(new THREE.HemisphereLight(0xfff2d9, 0x9a7a4a, 1.3));
  const sun = new THREE.DirectionalLight(0xffe2b0, 2.5);
  sun.position.set(-20, 32, 12); sun.castShadow = !lowGfx; sun.shadow.mapSize.set(2048, 2048);
  const sc = sun.shadow.camera; sc.left = -34; sc.right = 34; sc.top = 34; sc.bottom = -34; sc.near = 1; sc.far = 90;
  sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.03; scene.add(sun);

  // sandy baseplate
  const gt = studTexture('#d6bd86', '#e2cb96', '#c2a772'); gt.repeat.set(70, 70);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(140, 140), new THREE.MeshStandardMaterial({ map: gt, roughness: 0.8 }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; ground.name = 'ground'; scene.add(ground);
  // paved streets
  const st = studTexture('#bfb3a0', '#cbbfac', '#a99d8a');
  const street = (x, z, w, d) => { const t = st.clone(); t.needsUpdate = true; t.repeat.set(w / 2, d / 2); const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.08, d), new THREE.MeshStandardMaterial({ map: t, roughness: 0.85 })); m.position.set(x, 0.04, z); m.receiveShadow = true; m.name = 'ground'; scene.add(m); };
  street(0, 4, 4, 42); street(-4, 6, 36, 4); street(17, 0, 6, 4);

  // ---- Tigris river (north-south) with a bridge of boats ----
  const RX = 17, RW = 6;
  const wt = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#4f8f8a'; g.fillRect(0, 0, 128, 128); g.strokeStyle = 'rgba(255,255,255,0.3)'; g.lineWidth = 3; for (let i = 0; i < 6; i++) { g.beginPath(); const x = 10 + i * 21; g.moveTo(x, 0); g.bezierCurveTo(x - 8, 32, x + 8, 64, x, 128); g.stroke(); } const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 30); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const water = new THREE.Mesh(new THREE.PlaneGeometry(RW, 140), new THREE.MeshStandardMaterial({ map: wt, roughness: 0.15, metalness: 0.15, transparent: true, opacity: 0.93 }));
  water.rotation.x = -Math.PI / 2; water.position.set(RX, 0.06, 0); scene.add(water);
  updaters.push(dt => { wt.offset.y -= dt * 0.04; });
  scene.add(box(RW, 0.05, 140, 0x2e5a56, RX, 0.02, 0));
  for (const s of [-1, 1]) scene.add(box(0.4, 0.3, 140, 0xa99d8a, RX + s * (RW / 2 + 0.2), 0.15, 0));
  addObs(RX, -36, RW + 0.6, 68); addObs(RX, 36, RW + 0.6, 68); // river blocked except at the bridge (z -2..2)
  const BR = { x0: RX - RW / 2 - 0.4, x1: RX + RW / 2 + 0.4, z0: -1.9, z1: 1.9 };
  // pontoon bridge: boats with planks
  for (let i = 0; i < 6; i++) {
    const bx = RX - RW / 2 + 0.5 + i * 1.0;
    const hull = box(0.8, 0.35, 3.6, 0x6b4423, bx, 0.1, 0); scene.add(hull);
  }
  scene.add(box(RW + 0.8, 0.12, 3.2, 0xb08a52, RX, 0.36, 0));
  for (const sz of [-1.55, 1.55]) { scene.add(box(RW + 0.8, 0.08, 0.08, 0x5a3a1a, RX, 0.95, sz)); for (let i = 0; i <= 6; i++) scene.add(box(0.08, 0.6, 0.08, 0x5a3a1a, RX - RW / 2 - 0.4 + i * (RW + 0.8) / 6, 0.65, sz)); }

  // river traffic
  const boats = [quffa(), quffa()];
  boats.forEach((b, i) => { place(b, RX - 1.2 + i * 2.4, -20 + i * 30); });
  updaters.push((dt, t) => { boats.forEach((b, i) => { b.position.z += dt * (i ? -1.2 : 1.0); b.rotation.y += dt * 0.3; b.position.y = 0.12 + Math.sin(t * 2 + i) * 0.03; if (b.position.z > 34) b.position.z = -34; if (b.position.z < -34) b.position.z = 34; if (Math.abs(b.position.z) < 2.5) b.position.z += (i ? -1 : 1) * 5; }); });

  // ---- House of Wisdom (north) ----
  const how = new THREE.Group();
  how.add(box(14, 0.4, 8, 0xb9a27a, 0, 0.2, 0));
  how.add(box(13, 4.2, 7, 0xe2cfa4, 0, 2.5, 0));
  how.add(tileBand(13, 7, 4.2, 0x1f6f8b));
  how.add(box(13.2, 0.3, 7.2, 0xc9b184, 0, 4.75, 0));
  const iwan = new THREE.Group(); iwan.add(box(4.2, 5.6, 0.6, 0xe9d8b0, 0, 2.8, 0)); const ia = arch(2.6, 4.4, 0x1f3a5a); ia.position.set(0, 0.2, 0.32); iwan.add(ia); iwan.add(box(4.3, 0.3, 0.65, 0x1f6f8b, 0, 5.2, 0)); iwan.position.set(0, 0.2, 3.7); how.add(iwan);
  how.add(dome(2.6, 0x2e86ab, 4.9)); how.add(finial(7.4));
  for (const sx of [-4.5, 4.5]) { how.add(dome(1.3, 0x3a9ec0, 4.9).translateX(sx)); }
  for (const sx of [-5.5, -3, 3, 5.5]) { const w = arch(0.8, 1.6, 0x1f3a5a); w.position.set(sx, 1.4, 3.51); how.add(w); }
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 0.7), new THREE.MeshStandardMaterial({ map: (() => { const c = document.createElement('canvas'); c.width = 680; c.height = 140; const g = c.getContext('2d'); g.fillStyle = '#1f3a5a'; g.fillRect(0, 0, 680, 140); g.strokeStyle = '#c8973a'; g.lineWidth = 8; g.strokeRect(6, 6, 668, 128); g.fillStyle = '#f3c978'; g.textAlign = 'center'; g.font = 'bold 54px serif'; g.fillText('بيت الحكمة', 340, 66); g.font = 'bold 30px Georgia'; g.fillText('House of Wisdom', 340, 112); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })() }));
  sign.position.set(0, 5.75, 4.32); how.add(sign);
  how.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
  place(how, 0, -21); addObs(0, -21, 14.4, 8.4); addObs(0, -16.8, 4.4, 1.2);

  // ---- Great Mosque with minaret (north-west) ----
  const mos = new THREE.Group();
  mos.add(box(8, 3.4, 7, 0xd9c49a, 0, 1.7, 0)); mos.add(tileBand(8, 7, 3.3, 0x1e8449));
  mos.add(dome(2.4, 0x1e8449, 3.4)); mos.add(finial(5.7));
  const door = arch(1.6, 2.6, 0x3a2a1a); door.position.set(0, 0, 3.51); mos.add(door);
  const mn = new THREE.Group();
  mn.add(box(1.6, 0.6, 1.6, 0xc4ae82, 0, 0.3, 0));
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.65, 8, 12), mat(0xe2cfa4)); shaft.position.y = 4.6; mn.add(shaft);
  const bal = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.7, 0.35, 12), mat(0x1e8449)); bal.position.y = 7.2; mn.add(bal);
  const top = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.45, 1.6, 12), mat(0xe2cfa4)); top.position.y = 8.4; mn.add(top);
  mn.add(dome(0.45, 0x1e8449, 9.2)); mn.add(finial(9.6));
  mn.position.set(4.6, 0, 3); mos.add(mn);
  mos.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
  place(mos, -16, -17); addObs(-16, -17, 8.4, 7.4); addObs(-11.4, -14, 1.8, 1.8);

  // ---- Caravanserai (west), game show venue ----
  const car = new THREE.Group();
  const CW = 10, CD = 8, wallH = 2.6;
  car.add(box(CW, wallH, 0.6, 0xd2b886, 0, wallH / 2, -CD / 2));
  car.add(box(0.6, wallH, CD, 0xd2b886, -CW / 2, wallH / 2, 0));
  car.add(box(0.6, wallH, CD, 0xd2b886, CW / 2, wallH / 2, 0));
  car.add(box(3.6, wallH, 0.6, 0xd2b886, -3.2, wallH / 2, CD / 2)); car.add(box(3.6, wallH, 0.6, 0xd2b886, 3.2, wallH / 2, CD / 2));
  const gate = new THREE.Group(); for (const gx of [-1.35, 1.35]) gate.add(box(0.7, 3.8, 0.8, 0xe2cfa4, gx, 1.9, 0)); gate.add(box(3.4, 1.0, 0.8, 0xe2cfa4, 0, 3.3, 0)); gate.add(box(3.5, 0.3, 0.85, 0x1f6f8b, 0, 3.9, 0)); gate.position.set(0, 0, CD / 2); car.add(gate);
  for (let i = 0; i < 4; i++) { const a = arch(1.2, 1.8, 0x4a3420); a.position.set(-3.6 + i * 2.4, 0, -CD / 2 + 0.32); car.add(a); }
  // stage + lights for the show
  car.add(box(4, 0.5, 2, 0x7a3a8a, 0, 0.25, -2)); car.add(box(4.2, 0.12, 2.2, 0xffd65c, 0, 0.52, -2));
  for (let i = 0; i < 6; i++) { const l = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), mat(i % 2 ? 0xff6b9a : 0xffd65c, { emissive: i % 2 ? 0xff6b9a : 0xffd65c, emissiveIntensity: 0.8 })); l.position.set(-2.5 + i, 2.4, -CD / 2 + 0.5); car.add(l); }
  car.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
  place(car, -17, 13, Math.PI);
  addObs(-17, 13 + CD / 2, CW, 0.8); addObs(-17 - CW / 2, 13, 0.8, CD); addObs(-17 + CW / 2, 13, 0.8, CD);
  addObs(-17 - 3.2, 13 - CD / 2, 3.8, 0.8); addObs(-17 + 3.2, 13 - CD / 2, 3.8, 0.8);
  addObs(-17, 15, 4.2, 2.2);

  // ---- Souk along the east-west street ----
  const souk = [[-14, 3.2, 0xa93226, 'spice'], [-10, 3.2, 0x1f618d, 'carpet'], [-6, 3.2, 0xb9770e, 'copper'], [-14, 8.8, 0x1e8449, 'paper'], [-6, 8.8, 0x7d3c98, 'spice'], [-2.6, 8.8, 0xa93226, 'carpet']];
  for (const [x, z, c, g] of souk) { place(stall(c, g), x, z, z > 6 ? Math.PI : 0); addObs(x, z, 2.6, 1.4); }
  // cloth canopy over the souk street
  for (let i = 0; i < 5; i++) { const cl = box(3.4, 0.06, 4.6, [0xc0392b, 0xf1c40f, 0x2e86c1, 0x27ae60, 0x8e44ad][i], -18 + i * 3.6, 3.6, 6); cl.castShadow = true; scene.add(cl); }

  // ---- Paper mill by the river with a turning waterwheel ----
  const mill = houseFlat(4, 3.4, 2.8, 0xcfb588); place(mill, 11, 17, -Math.PI / 2); addObs(11, 17, 3.8, 4.4);
  const wheel = new THREE.Group();
  const rim = new THREE.Mesh(new THREE.TorusGeometry(1.3, 0.12, 8, 24), mat(0x6b4423)); wheel.add(rim);
  for (let k = 0; k < 8; k++) { const sp = box(2.6, 0.12, 0.3, 0x7a4a22); sp.rotation.z = k * Math.PI / 8; wheel.add(sp); }
  wheel.rotation.y = Math.PI / 2; wheel.position.set(13.6, 1.1, 17); scene.add(wheel);
  updaters.push(dt => { wheel.rotation.x += dt * 0.9; });

  // ---- Houses ----
  const houses = [[-22, -4, 5, 4, 3.4], [-15, -6, 4, 4, 2.8], [-8, -7, 4.5, 4, 3.6], [6, -9, 4, 4, 3], [8, 10, 4, 3.6, 2.8], [5, 18, 4, 4, 3.4], [-6, 18, 5, 4, 3], [-23, 22, 4, 4, 2.8], [8, -1, 3.6, 3.6, 2.6], [-24, 4, 3.6, 4, 3.2], [24, 12, 4, 4, 3], [25, 20, 4, 4, 3.4]];
  houses.forEach(([x, z, w, d, h], i) => { place(houseFlat(w, d, h, [0xd9bf8c, 0xe2cba0, 0xcfb084][i % 3]), x, z, x > 0 ? -Math.PI / 2 : Math.PI / 2); addObs(x, z, d + 0.2, w + 0.2); });

  // ---- East bank: caliph's palace and garden ----
  const pal = new THREE.Group();
  pal.add(box(9, 3.6, 7, 0xeadbb8, 0, 1.8, 0)); pal.add(tileBand(9, 7, 3.5, 0xc8973a));
  pal.add(dome(2.2, 0xc8973a, 3.6)); pal.add(finial(5.8));
  for (const sx of [-3.8, 3.8]) { const t = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.9, 5, 10), mat(0xe2cfa4)); t.position.set(sx, 2.5, 3.2); pal.add(t); pal.add(dome(0.85, 0xc8973a, 5).translateX(sx).translateZ(3.2)); }
  const pd = arch(1.8, 2.8, 0x3a2a1a); pd.position.set(0, 0, 3.52); pal.add(pd);
  pal.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
  place(pal, 25, -12, -Math.PI / 2); addObs(25, -12, 7.6, 9.4);
  const pool = new THREE.Mesh(new THREE.BoxGeometry(4, 0.1, 2), mat(0x5aa5b0, { roughness: 0.1 })); pool.position.set(24, 0.08, -2); scene.add(pool); addObs(24, -2, 4.2, 2.2);

  // ---- Palms ----
  const palms = [[-3, 14], [3, 14], [-3, -10], [3, -10], [-20, -9], [12, 6], [11, -6], [22, 4], [26, 4], [21, -22], [-26, 15], [-10, 24], [13, 26], [-25, -22], [9, -20], [-9, -12]];
  for (const [x, z] of palms) { place(palm(3.6 + Math.random() * 1.2), x, z, Math.random() * 6); addObs(x, z, 0.6, 0.6); }

  // ---- City walls with round towers ----
  for (const [x, z, w, d] of [[0, -31, 64, 1.4], [0, 31, 64, 1.4], [-31, 0, 1.4, 64], [31, 0, 1.4, 64]]) {
    scene.add(box(w, 3, d, 0xc4a874, x, 1.5, z));
    for (let i = -w / 2; i < w / 2; i += 2) if (w > d) scene.add(box(0.9, 0.6, d + 0.1, 0xc4a874, x + i + 1, 3.3, z));
    for (let i = -d / 2; i < d / 2; i += 2) if (d > w) scene.add(box(w + 0.1, 0.6, 0.9, 0xc4a874, x, 3.3, z + i + 1));
  }
  for (const [x, z] of [[-31, -31], [31, -31], [-31, 31], [31, 31], [0, -31], [-31, 0]]) { const t = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 2, 4.4, 12), mat(0xbfa26c)); t.position.set(x, 2.2, z); t.castShadow = true; scene.add(t); }

  // ---- The Mongol camp beyond the eastern wall (foreshadowing 1258) ----
  for (let i = 0; i < 9; i++) { const y = yurt(); y.position.set(40 + (i % 3) * 5, 0, -14 + Math.floor(i / 3) * 6); scene.add(y); }
  const smoke = [];
  for (let i = 0; i < 3; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.8, 8, 6), new THREE.MeshBasicMaterial({ color: 0x777777, transparent: true, opacity: 0.4 })); s.position.set(42 + i * 5, 3, -8); scene.add(s); smoke.push(s); }
  updaters.push((dt, t) => smoke.forEach((s, i) => { s.position.y = 3 + ((t * 0.6 + i) % 4); s.material.opacity = 0.45 - ((t * 0.6 + i) % 4) / 10; }));
  for (let i = 0; i < 5; i++) { const fl = box(0.08, 3, 0.08, 0x3a2a1a, 39 + i * 3, 1.5, -18); scene.add(fl); scene.add(box(0.9, 0.5, 0.05, 0x111111, 39.45 + i * 3, 2.7, -18)); }

  // desert hills
  for (const [x, z, h] of [[-50, -40, 8], [-30, -55, 10], [10, -58, 9], [55, -40, 7], [-55, 20, 7], [60, 30, 6]]) { const m = new THREE.Mesh(new THREE.ConeGeometry(h * 1.8, h, 6), mat(0xd9b97a)); m.position.set(x, h / 2, z); scene.add(m); }
  for (let i = 0; i < 6; i++) { const c = cloud(); c.position.set(-60 + Math.random() * 120, 20 + Math.random() * 6, -50 + Math.random() * 80); scene.add(c); const sp = 0.5 + Math.random() * 0.4; updaters.push(dt => { c.position.x += dt * sp; if (c.position.x > 70) c.position.x = -70; }); }

  // ---- Portal (south) ----
  const portal = new THREE.Group();
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.6, 0.18, 12, 48), mat(0xc8973a, { metalness: 0.8, roughness: 0.25, emissive: 0x5a3a00, emissiveIntensity: 0.4 }));
  const swirl = new THREE.Mesh(new THREE.CircleGeometry(1.5, 48), new THREE.MeshBasicMaterial({ color: 0x7fd3e6, transparent: true, opacity: 0.75, side: THREE.DoubleSide }));
  portal.add(ring, swirl); portal.position.set(0, 2.1, 25); portal.visible = false; scene.add(portal);
  updaters.push((dt, t) => { if (portal.visible) { ring.rotation.z += dt; swirl.material.opacity = 0.55 + Math.sin(t * 3) * 0.2; } });

  const onBridge = (x, z) => x > BR.x0 && x < BR.x1 && z > BR.z0 + 0.3 && z < BR.z1 - 0.3;
  const groundY = (x, z) => onBridge(x, z) ? 0.42 : 0;
  return { obstacles, updaters, portal, groundY, onBridge, portalPos: [0, 25] };
}
