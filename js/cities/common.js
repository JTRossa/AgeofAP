// Shared building blocks for city worlds (Level 2 onward): scene setup, paving, water, portal, clouds,
// and reusable architecture (domes, Persian portals, minarets, flat-roofed houses, trees, stalls).
import * as THREE from 'three';
import { mat } from '../characters.js';
import { box, studTexture, cloud } from '../world.js';
export { box, mat, studTexture };

export function createWorld(scene, o) {
  const obstacles = [], updaters = [];
  const addObs = (x, z, w, d) => obstacles.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2 });
  const addRect = (x0, x1, z0, z1) => obstacles.push({ minX: x0, maxX: x1, minZ: z0, maxZ: z1 });
  const place = (obj, x, z, rotY = 0, y = 0) => { obj.position.set(x, y, z); obj.rotation.y = rotY; scene.add(obj); return obj; };
  scene.background = new THREE.Color(o.sky || 0xb8d8ec);
  scene.fog = new THREE.Fog(o.fog || 0xc8dcec, 45, 120);
  scene.add(new THREE.HemisphereLight(o.hemi || 0xfff6e8, o.hemiGround || 0x7a7a6a, 1.3));
  const sun = new THREE.DirectionalLight(o.sunColor || 0xffeed0, o.sunI || 2.5);
  sun.position.set(...(o.sunPos || [-14, 34, 16])); sun.castShadow = !o.lowGfx; sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -34, right: 34, top: 34, bottom: -34, near: 1, far: 95 });
  sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.03; scene.add(sun);
  const [g1, g2, g3] = o.ground || ['#b9b08f', '#c4bb9b', '#a89f80'];
  const gt = studTexture(g1, g2, g3); gt.repeat.set(70, 70);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(140, 140), new THREE.MeshStandardMaterial({ map: gt, roughness: 0.85 }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; ground.name = 'ground'; scene.add(ground);
  const [p1, p2, p3] = o.paving || ['#d6ccb6', '#e0d7c2', '#c4baa2'];
  const pv = studTexture(p1, p2, p3);
  const pave = (x, z, w, d) => { const t = pv.clone(); t.needsUpdate = true; t.repeat.set(w / 2, d / 2); const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.08, d), new THREE.MeshStandardMaterial({ map: t, roughness: 0.85 })); m.position.set(x, 0.04, z); m.receiveShadow = true; m.name = 'ground'; scene.add(m); return m; };
  const shadowAll = obj => obj.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
  return { obstacles, updaters, addObs, addRect, place, pave, shadowAll };
}
export function waterTexture(color = '#3f7fa0', rx = 8, ry = 8) {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  g.fillStyle = color; g.fillRect(0, 0, 128, 128); g.strokeStyle = 'rgba(255,255,255,0.25)'; g.lineWidth = 3;
  for (let i = 0; i < 6; i++) { g.beginPath(); const y = 10 + i * 21; g.moveTo(0, y); g.bezierCurveTo(32, y - 8, 64, y + 8, 128, y); g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.colorSpace = THREE.SRGBColorSpace; return t;
}
export function addWater(scene, updaters, x, z, w, d, color = '#3f7fa0', speed = 0.01) {
  const t = waterTexture(color, w / 4, d / 4);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshStandardMaterial({ map: t, roughness: 0.15, metalness: 0.1 }));
  m.rotation.x = -Math.PI / 2; m.position.set(x, 0.07, z); scene.add(m);
  scene.add(box(w, 0.05, d, 0x234a60, x, 0.02, z));
  updaters.push(dt => { t.offset.x += dt * speed; });
  return m;
}
export function addPortal(scene, updaters, x = 0, z = 24.5) {
  const portal = new THREE.Group();
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.6, 0.18, 12, 48), mat(0xc8973a, { metalness: 0.8, roughness: 0.25, emissive: 0x5a3a00, emissiveIntensity: 0.4 }));
  const swirl = new THREE.Mesh(new THREE.CircleGeometry(1.5, 48), new THREE.MeshBasicMaterial({ color: 0x7fd3e6, transparent: true, opacity: 0.75, side: THREE.DoubleSide }));
  portal.add(ring, swirl); portal.position.set(x, 2.1, z); portal.visible = false; scene.add(portal);
  updaters.push((dt, t) => { if (portal.visible) { ring.rotation.z += dt; swirl.material.opacity = 0.55 + Math.sin(t * 3) * 0.2; } });
  return portal;
}
export function addClouds(scene, updaters, n = 5) {
  for (let i = 0; i < n; i++) { const c = cloud(); c.position.set(-60 + Math.random() * 120, 22 + Math.random() * 5, -50 + Math.random() * 80); scene.add(c); const sp = 0.4 + Math.random() * 0.4; updaters.push(dt => { c.position.x += dt * sp; if (c.position.x > 70) c.position.x = -70; }); }
}
// ---------- architecture ----------
export function dome(r, color, y = 0, ribbed = false) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, ribbed ? 16 : 22, 12, 0, Math.PI * 2, 0, Math.PI / 2), mat(color, { roughness: 0.45, flatShading: ribbed }));
  m.position.y = y; m.castShadow = true; return m;
}
export function onionDome(r, color, y = 0) {
  const pts = []; for (let i = 0; i <= 16; i++) { const t = i / 16; const rr = r * (Math.sin(t * Math.PI * 0.95) * (1.15 - t * 0.5)) + (t < 0.05 ? r * 0.9 : 0); pts.push(new THREE.Vector2(Math.max(0.01, rr), t * r * 2)); }
  const m = new THREE.Mesh(new THREE.LatheGeometry(pts, 20), mat(color, { roughness: 0.4 })); m.position.y = y; m.castShadow = true; return m;
}
// Persian/Central Asian portal (pishtaq): tall rectangular frame with a pointed arch niche
export function pishtaq(w, h, color = 0x1f5fa8, frame = 0xe8d8b0) {
  const g = new THREE.Group();
  g.add(box(w, h, 1.0, frame, 0, h / 2, 0));
  const s = new THREE.Shape(); const aw = w * 0.32, ah = h * 0.72;
  s.moveTo(-aw, 0); s.lineTo(-aw, ah * 0.7); s.quadraticCurveTo(-aw, ah, 0, ah * 1.08); s.quadraticCurveTo(aw, ah, aw, ah * 0.7); s.lineTo(aw, 0); s.lineTo(-aw, 0);
  const niche = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.1, bevelEnabled: false }), mat(color)); niche.position.set(0, 0, 0.46); g.add(niche);
  const inner = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.1, bevelEnabled: false }), mat(0x2a1a10)); inner.scale.set(0.55, 0.55, 1); inner.position.set(0, 0, 0.5); g.add(inner);
  g.add(box(w + 0.1, 0.3, 1.05, color, 0, h - 0.4, 0));
  for (const sx of [-1, 1]) g.add(box(0.3, h - 0.6, 1.05, color, sx * (w / 2 - 0.15), (h - 0.6) / 2, 0));
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
  return g;
}
export function minaret(h, color = 0xe8d8b0, band = 0x1f5fa8, r = 0.5) {
  const g = new THREE.Group();
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.8, r, h, 14), mat(color)); shaft.position.y = h / 2; g.add(shaft);
  for (let i = 1; i < 4; i++) { const b = new THREE.Mesh(new THREE.CylinderGeometry(r * (1 - i * 0.05) + 0.03, r * (1 - i * 0.05) + 0.03, 0.35, 14), mat(band)); b.position.y = h * i / 4; g.add(b); }
  const bal = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.2, r * 0.9, 0.4, 14), mat(color)); bal.position.y = h + 0.1; g.add(bal);
  g.traverse(m => { if (m.isMesh) m.castShadow = true; });
  return g;
}
export function flatHouse(w = 3.2, d = 3, h = 2.4, color = 0xd8c4a0, trim = 0x8a5a2b) {
  const g = new THREE.Group();
  g.add(box(w, h, d, color, 0, h / 2, 0));
  g.add(box(w + 0.15, 0.2, d + 0.15, trim, 0, h + 0.1, 0));
  g.add(box(0.8, 1.4, 0.06, 0x4a2a12, 0, 0.7, d / 2 + 0.02));
  for (const x of [-w / 3, w / 3]) g.add(box(0.45, 0.5, 0.06, 0x2a3a4a, x, h * 0.62, d / 2 + 0.02));
  g.add(box(w * 0.7, 0.1, 0.9, 0x7a4a22, 0, h * 0.75, d / 2 + 0.45)); // wooden porch roof
  for (const x of [-w * 0.33, w * 0.33]) g.add(box(0.1, h * 0.75, 0.1, 0x7a4a22, x, h * 0.375, d / 2 + 0.85));
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
  return g;
}
export function poplar(h = 6) {
  const g = new THREE.Group();
  g.add(box(0.25, h * 0.35, 0.25, 0x6a5a48, 0, h * 0.175, 0));
  const c = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.75, h * 0.75, 8), mat(0x5a9a3a)); c.position.y = h * 0.62; g.add(c);
  g.traverse(m => { if (m.isMesh) m.castShadow = true; });
  return g;
}
export function roundTree(s = 1, leaf = 0x4f8f3a) {
  const g = new THREE.Group();
  g.add(box(0.35 * s, 2 * s, 0.35 * s, 0x6a4a30, 0, s, 0));
  const c = new THREE.Mesh(new THREE.SphereGeometry(1.5 * s, 10, 8), mat(leaf)); c.position.y = 2.8 * s; c.scale.y = 0.85; g.add(c);
  g.traverse(m => { if (m.isMesh) m.castShadow = true; });
  return g;
}
export function palm(h = 5) {
  const g = new THREE.Group();
  for (let i = 0; i < 6; i++) { const s = box(0.3 - i * 0.02, h / 6, 0.3 - i * 0.02, 0x8a6a4a, Math.sin(i * 0.4) * 0.12 * i, h / 12 + i * h / 6, 0); g.add(s); }
  for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2; const f = box(1.8, 0.05, 0.4, 0x3f8a3a, Math.cos(a) * 0.9, h + 0.1, Math.sin(a) * 0.9); f.rotation.y = -a; f.rotation.z = -0.35; g.add(f); }
  g.traverse(m => { if (m.isMesh) m.castShadow = true; });
  return g;
}
export function cypress(h = 4) {
  const g = new THREE.Group(); const t = new THREE.Mesh(new THREE.ConeGeometry(0.6, h, 8), mat(0x2f5a3a)); t.position.y = h / 2 + 0.3; g.add(t); g.add(box(0.2, 0.6, 0.2, 0x5a3a1a, 0, 0.3, 0));
  g.traverse(m => { if (m.isMesh) m.castShadow = true; });
  return g;
}
export function stall(cloth = 0xa8281c, goods = []) {
  const g = new THREE.Group(); g.add(box(2.2, 0.8, 1, 0x7a4a22, 0, 0.4, 0));
  for (const sx of [-1, 1]) g.add(box(0.08, 2, 0.08, 0x5a3a1a, sx, 1, -0.4));
  g.add(box(2.4, 0.06, 1.4, cloth, 0, 2, 0));
  goods.forEach((c, k) => { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.3, 10), mat(c)); b.position.set(-0.7 + k * 0.45, 0.95, 0); g.add(b); });
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
  return g;
}
export function tentPavilion(color = 0xa8281c, w = 4, d = 3) {
  const g = new THREE.Group();
  for (const [x, z] of [[-w / 2, -d / 2], [w / 2, -d / 2], [-w / 2, d / 2], [w / 2, d / 2]]) g.add(box(0.12, 2.4, 0.12, 0xd4a017, x, 1.2, z));
  const roof = new THREE.Mesh(new THREE.ConeGeometry(Math.max(w, d) * 0.72, 1.4, 4), mat(color, { side: THREE.DoubleSide })); roof.rotation.y = Math.PI / 4; roof.scale.z = d / w; roof.position.y = 3.1; g.add(roof);
  g.add(box(w, 0.06, d, 0x8a2a1a, 0, 0.03, 0));
  g.traverse(m => { if (m.isMesh) m.castShadow = true; });
  return g;
}
