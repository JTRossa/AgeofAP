// Builds the blocky Hangzhou (Lin'an), c. 1200 CE scene.
import * as THREE from 'three';
import { mat } from './characters.js';

export const BOUNDS = 27;

export function studTexture(base = '#5fa042', stud = '#6fb84c', shade = '#4d8a35', n = 8) {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = base; g.fillRect(0, 0, 256, 256);
  const step = 256 / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const x = i * step + step / 2, y = j * step + step / 2;
    g.fillStyle = shade; g.beginPath(); g.arc(x + 2, y + 3, step * 0.3, 0, Math.PI * 2); g.fill();
    g.fillStyle = stud; g.beginPath(); g.arc(x, y, step * 0.3, 0, Math.PI * 2); g.fill();
    g.fillStyle = 'rgba(255,255,255,0.18)'; g.beginPath(); g.arc(x - 3, y - 3, step * 0.12, 0, Math.PI * 2); g.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

export function signTexture(text, sub, bg = '#7a1f12', fg = '#f3c978') {
  const c = document.createElement('canvas'); c.width = 512; c.height = 192;
  const g = c.getContext('2d');
  g.fillStyle = bg; g.fillRect(0, 0, 512, 192);
  g.strokeStyle = fg; g.lineWidth = 10; g.strokeRect(10, 10, 492, 172);
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = 'bold 84px "Noto Serif SC", "SimSun", serif'; g.fillText(text, 256, sub ? 78 : 98);
  if (sub) { g.font = 'bold 34px Georgia, serif'; g.fillText(sub, 256, 150); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

export function box(w, h, d, color, x = 0, y = 0, z = 0, opts) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(color, opts));
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true;
  return m;
}

// Chinese-style hall with layered roof and upturned eaves
export function hall({ w = 6, d = 5, h = 2.6, wall = 0xefe0bf, pillar = 0xa8281c, roof = 0x3b4a5a, floors = 1, sign = null }) {
  const g = new THREE.Group();
  g.add(box(w + 0.8, 0.4, d + 0.8, 0x9b9488, 0, 0.2, 0)); // stone plinth
  let y = 0.4;
  for (let f = 0; f < floors; f++) {
    const s = 1 - f * 0.18;
    const fw = w * s, fd = d * s, fh = h * (f === 0 ? 1 : 0.8);
    g.add(box(fw, fh, fd, wall, 0, y + fh / 2, 0));
    // red pillars on the front
    const cols = Math.max(2, Math.round(fw / 1.6));
    for (let i = 0; i <= cols; i++) {
      const px = -fw / 2 + (fw / cols) * i;
      g.add(box(0.22, fh, 0.22, pillar, px, y + fh / 2, fd / 2 + 0.12));
    }
    // lattice windows
    for (let i = 0; i < cols; i++) {
      const px = -fw / 2 + (fw / cols) * (i + 0.5);
      if (f === 0 && i === Math.floor(cols / 2)) {
        g.add(box(0.9, fh * 0.72, 0.06, 0x5a2a14, px, y + fh * 0.36, fd / 2 + 0.03)); // door
      } else {
        g.add(box(0.8, 0.7, 0.06, 0x7a3a1a, px, y + fh * 0.6, fd / 2 + 0.03));
        g.add(box(0.06, 0.7, 0.08, 0xd9b26a, px, y + fh * 0.6, fd / 2 + 0.05));
        g.add(box(0.8, 0.06, 0.08, 0xd9b26a, px, y + fh * 0.6, fd / 2 + 0.05));
      }
    }
    y += fh;
    // roof: wide slab + hip + upturned corners
    const rw = fw + 1.4, rd = fd + 1.4;
    g.add(box(rw, 0.18, rd, roof, 0, y + 0.09, 0));
    const cone = new THREE.Mesh(new THREE.ConeGeometry(Math.SQRT2 * 0.5 * 0.94, 1.1, 4, 1), mat(roof));
    cone.rotation.y = Math.PI / 4; cone.castShadow = true;
    const hip = new THREE.Group(); hip.add(cone);
    hip.scale.set(rw, 1, rd); hip.position.y = y + 0.18 + 0.55;
    g.add(hip);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const tip = box(0.5, 0.14, 0.14, roof, sx * (rw / 2 - 0.1), y + 0.3, sz * (rd / 2 - 0.1));
      tip.rotation.z = sx * 0.5; tip.rotation.y = sx * sz * 0.78; g.add(tip);
    }
    g.add(box(rw * 0.5, 0.12, 0.16, 0xc8973a, 0, y + 1.25, 0, { metalness: 0.5, roughness: 0.4 })); // ridge
    y += 1.1;
  }
  if (sign) {
    const plaque = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 0.68), new THREE.MeshStandardMaterial({ map: signTexture(sign[0], sign[1]) }));
    plaque.position.set(0, 0.4 + h * 0.9, d / 2 + 0.26);
    g.add(plaque);
  }
  return g;
}

export function pagoda(levels = 5) {
  const g = new THREE.Group();
  g.add(box(4, 0.5, 4, 0x9b9488, 0, 0.25, 0));
  let y = 0.5, r = 1.5;
  for (let i = 0; i < levels; i++) {
    const h = 1.4;
    const body = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 8), mat(i % 2 ? 0xd8c7a0 : 0xe8d9b5));
    body.position.y = y + h / 2; body.castShadow = true; g.add(body);
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2 + Math.PI / 8;
      const p = box(0.16, h, 0.16, 0xa8281c, Math.cos(a) * r, y + h / 2, Math.sin(a) * r); g.add(p);
    }
    const roof = new THREE.Mesh(new THREE.ConeGeometry(r + 0.9, 0.7, 8), mat(0x3b4a5a));
    roof.position.y = y + h + 0.3; roof.castShadow = true; g.add(roof);
    y += h + 0.55; r *= 0.82;
  }
  const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.12, 1.6, 8), mat(0xc8973a, { metalness: 0.7, roughness: 0.3 }));
  spire.position.y = y + 0.8; g.add(spire);
  for (let i = 0; i < 3; i++) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.16 - i * 0.03, 0.03, 6, 16), mat(0xc8973a, { metalness: 0.7 }));
    ring.rotation.x = Math.PI / 2; ring.position.y = y + 0.4 + i * 0.35; g.add(ring);
  }
  return g;
}

export function tree(kind = 'round') {
  const g = new THREE.Group();
  const trunk = box(0.35, 1.4, 0.35, 0x6b4423, 0, 0.7, 0); g.add(trunk);
  if (kind === 'pine') {
    for (let i = 0; i < 3; i++) {
      const c = new THREE.Mesh(new THREE.ConeGeometry(1.2 - i * 0.3, 1.1, 6), mat(0x2f6b3a));
      c.position.y = 1.6 + i * 0.7; c.castShadow = true; g.add(c);
    }
  } else if (kind === 'willow') {
    g.add(box(2.3, 0.9, 2.3, 0x86b84a, 0, 1.9, 0));
    g.add(box(1.6, 0.7, 1.6, 0x9ccf58, 0, 2.6, 0));
    g.add(box(2.5, 0.5, 2.5, 0x7aa842, 0, 1.3, 0));
  } else if (kind === 'blossom') {
    g.add(box(1.8, 1.2, 1.8, 0xf2a7c3, 0, 2.0, 0));
    g.add(box(1.1, 0.7, 1.1, 0xf7c6d8, 0, 2.9, 0));
  } else {
    g.add(box(1.8, 1.2, 1.8, 0x4f9a3a, 0, 2.0, 0));
    g.add(box(1.1, 0.7, 1.1, 0x63b247, 0, 2.9, 0));
  }
  return g;
}

export function lantern() {
  const g = new THREE.Group();
  g.add(box(0.12, 2.4, 0.12, 0x4a2a14, 0, 1.2, 0));
  g.add(box(0.7, 0.1, 0.1, 0x4a2a14, 0.3, 2.35, 0));
  const l = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 10), mat(0xd8321e, { emissive: 0xff5a2a, emissiveIntensity: 0.55 }));
  l.scale.y = 1.25; l.position.set(0.6, 2.0, 0); g.add(l);
  g.add(box(0.12, 0.06, 0.12, 0xc8973a, 0.6, 2.3, 0));
  g.add(box(0.12, 0.06, 0.12, 0xc8973a, 0.6, 1.7, 0));
  return g;
}

export function stall(cloth = 0x2e6fb5, goods = 'porcelain') {
  const g = new THREE.Group();
  g.add(box(2.4, 0.8, 1.2, 0x8a5a2b, 0, 0.4, 0));
  for (const sx of [-1.1, 1.1]) for (const sz of [-0.5, 0.5]) g.add(box(0.1, 2.2, 0.1, 0x5a3a1a, sx, 1.1, sz));
  const awn = box(2.7, 0.1, 1.6, cloth, 0, 2.25, 0.1); awn.rotation.x = -0.15; g.add(awn);
  if (goods === 'porcelain') {
    for (let i = 0; i < 5; i++) {
      const v = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.16, 0.34, 12), mat(0x9fc7a8, { roughness: 0.12 }));
      v.position.set(-0.9 + i * 0.45, 0.97, 0); g.add(v);
      const band = new THREE.Mesh(new THREE.CylinderGeometry(0.142, 0.15, 0.06, 12), mat(0x7fae8c));
      band.position.set(-0.9 + i * 0.45, 0.96, 0); g.add(band);
    }
  } else if (goods === 'rice') {
    for (let i = 0; i < 4; i++) {
      const s = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.45, 10), mat(0xd9c08a));
      s.position.set(-0.8 + i * 0.55, 1.02, 0); g.add(s);
      const top = new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), mat(0xf5f0e0));
      top.position.set(-0.8 + i * 0.55, 1.24, 0); g.add(top);
    }
  } else if (goods === 'silk') {
    const cols = [0xc0392b, 0x2e86c1, 0xf1c40f, 0x27ae60, 0x8e44ad];
    cols.forEach((c, i) => { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.9, 12), mat(c)); r.rotation.z = Math.PI / 2; r.position.set(0, 0.92 + i * 0.0, -0.4 + i * 0.2); g.add(r); });
  }
  g.traverse(m => { if (m.isMesh) m.castShadow = true; });
  return g;
}

export function boat() {
  const g = new THREE.Group();
  g.add(box(3.4, 0.5, 1.3, 0x7a4a22, 0, 0.1, 0));
  g.add(box(0.8, 0.4, 1.0, 0x7a4a22, 1.9, 0.3, 0));
  g.add(box(1.6, 0.9, 1.1, 0x9a6a3a, -0.4, 0.75, 0));
  const r = box(1.9, 0.12, 1.4, 0x3b4a5a, -0.4, 1.25, 0); g.add(r);
  g.add(box(0.1, 2.6, 0.1, 0x5a3a1a, 0.9, 1.6, 0));
  const sail = box(0.05, 1.8, 1.4, 0xe8d6a8, 0.95, 1.9, 0); g.add(sail);
  for (let i = 0; i < 3; i++) g.add(box(0.5, 0.4, 0.4, 0xc8a26a, 1.2 + (i % 2) * 0.1, 0.55, -0.3 + i * 0.3));
  g.traverse(m => { if (m.isMesh) m.castShadow = true; });
  return g;
}

export function cloud() {
  const g = new THREE.Group();
  const m = mat(0xffffff, { roughness: 1 });
  const n = 3 + Math.floor(Math.random() * 3);
  for (let i = 0; i < n; i++) {
    const b = new THREE.Mesh(new THREE.BoxGeometry(2 + Math.random() * 2, 1 + Math.random(), 2 + Math.random() * 1.5), m);
    b.position.set(i * 1.6 - n * 0.8, Math.random() * 0.6, Math.random() * 1.2);
    g.add(b);
  }
  return g;
}

export function paddy(w, d) {
  const g = new THREE.Group();
  g.add(box(w + 0.4, 0.25, d + 0.4, 0x7a5a32, 0, 0.12, 0)); // dike
  const water = box(w, 0.06, d, 0x6fa7a0, 0, 0.27, 0, { roughness: 0.1, metalness: 0.1 });
  water.castShadow = false; g.add(water);
  const sprout = new THREE.BoxGeometry(0.08, 0.4, 0.08);
  const count = Math.floor(w / 0.5) * Math.floor(d / 0.5);
  const inst = new THREE.InstancedMesh(sprout, mat(0x7cc242), count);
  const m4 = new THREE.Matrix4(); let k = 0;
  for (let i = 0; i < Math.floor(w / 0.5); i++) for (let j = 0; j < Math.floor(d / 0.5); j++) {
    m4.makeTranslation(-w / 2 + 0.25 + i * 0.5, 0.45, -d / 2 + 0.25 + j * 0.5); inst.setMatrixAt(k++, m4);
  }
  g.add(inst);
  return g;
}

export function buildWorld(scene, lowGfx = false) {
  const obstacles = [];
  const updaters = [];
  const addObs = (x, z, w, d) => obstacles.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2 });
  const place = (obj, x, z, rotY = 0, y = 0) => { obj.position.set(x, y, z); obj.rotation.y = rotY; scene.add(obj); return obj; };

  // Sky + light
  scene.background = new THREE.Color(0xa9d8f0);
  scene.fog = new THREE.Fog(0xbfe0ef, 45, 110);
  const hemi = new THREE.HemisphereLight(0xdff2ff, 0x7a6a44, 1.25); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff1d6, 2.4);
  sun.position.set(18, 30, 14);
  sun.castShadow = !lowGfx;
  sun.shadow.mapSize.set(2048, 2048);
  const sc = sun.shadow.camera; sc.left = -34; sc.right = 34; sc.top = 34; sc.bottom = -34; sc.near = 1; sc.far = 90;
  sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.03;
  scene.add(sun);

  // Ground baseplate (LEGO studs)
  const gt = studTexture(); gt.repeat.set(70, 70);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(140, 140), new THREE.MeshStandardMaterial({ map: gt, roughness: 0.7 }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; ground.name = 'ground';
  scene.add(ground);

  // Streets (grey stone plates)
  const st = studTexture('#a8a39a', '#b8b3aa', '#8d887f', 8);
  const street = (x, z, w, d) => {
    const t = st.clone(); t.needsUpdate = true; t.repeat.set(w / 2, d / 2);
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.08, d), new THREE.MeshStandardMaterial({ map: t, roughness: 0.8 }));
    m.position.set(x, 0.04, z); m.receiveShadow = true; m.name = 'ground'; scene.add(m);
  };
  street(0, 8, 4, 26);     // south main street
  street(0, -16, 4, 18);   // north main street to exam hall
  street(0, 5, 34, 4);     // east-west market street
  street(-16, -14, 4, 12);
  street(-8, -16, 12, 3);

  // Canal (part of the Grand Canal network) running east-west
  const canalZ = -4, canalW = 4;
  const wt = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
    g.fillStyle = '#3f8fa6'; g.fillRect(0, 0, 128, 128);
    g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 3;
    for (let i = 0; i < 6; i++) { g.beginPath(); const y = 10 + i * 21; g.moveTo(0, y); g.bezierCurveTo(32, y - 8, 64, y + 8, 128, y); g.stroke(); }
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(30, 2); t.colorSpace = THREE.SRGBColorSpace; return t;
  })();
  const water = new THREE.Mesh(new THREE.PlaneGeometry(140, canalW), new THREE.MeshStandardMaterial({ map: wt, roughness: 0.15, metalness: 0.2, transparent: true, opacity: 0.92 }));
  water.rotation.x = -Math.PI / 2; water.position.set(0, 0.06, canalZ); scene.add(water);
  updaters.push(dt => { wt.offset.x += dt * 0.05; });
  // dark channel under water hides studs
  const bed = box(140, 0.05, canalW, 0x24566a, 0, 0.02, canalZ); bed.receiveShadow = false; scene.add(bed);
  for (const s of [-1, 1]) scene.add(box(140, 0.3, 0.4, 0x8d887f, 0, 0.15, canalZ + s * (canalW / 2 + 0.2)));

  // Canal is blocked except at bridges (x=0 and x=-16)
  const bridges = [0, -16];
  const segs = [[-70, -18], [-14, -2], [2, 70]];
  for (const [a, b] of segs) addObs((a + b) / 2, canalZ, b - a, canalW + 0.6);

  const bridge = () => {
    const g = new THREE.Group();
    const arc = 6;
    for (let i = 0; i < arc; i++) {
      const t = (i + 0.5) / arc; const y = Math.sin(t * Math.PI) * 0.6;
      g.add(box(3.4, 0.3, 5.6 / arc + 0.02, 0xbdb6a8, 0, 0.25 + y, -2.8 + (i + 0.5) * (5.6 / arc)));
    }
    for (const sx of [-1.75, 1.75]) for (let i = 0; i <= 6; i++) {
      const t = i / 6; const y = Math.sin(t * Math.PI) * 0.6;
      g.add(box(0.15, 0.7, 0.15, 0xa8281c, sx, 0.75 + y, -2.8 + t * 5.6));
    }
    for (const sx of [-1.75, 1.75]) for (let i = 0; i < arc; i++) {
      const t = (i + 0.5) / arc; const y = Math.sin(t * Math.PI) * 0.6;
      const rail = box(0.12, 0.12, 5.6 / arc + 0.05, 0xa8281c, sx, 1.1 + y, -2.8 + t * 5.6); g.add(rail);
    }
    return g;
  };
  for (const bx of bridges) { const b = bridge(); place(b, bx, canalZ); b.userData.bridge = true; }

  // Exam Hall (Gongyuan)
  const exam = hall({ w: 9, d: 5, h: 3, floors: 2, roof: 0x2c3e50, sign: ['貢院', 'Examination Hall'] });
  place(exam, 0, -22); addObs(0, -22, 10.5, 6.5);
  // courtyard walls with gate pillars
  scene.add(box(0.5, 1.6, 9, 0xd8c7a0, -6.5, 0.8, -15.5)); addObs(-6.5, -15.5, 0.6, 9);
  scene.add(box(0.5, 1.6, 9, 0xd8c7a0, 6.5, 0.8, -15.5)); addObs(6.5, -15.5, 0.6, 9);
  // exam cells (rows of tiny booths)
  for (let i = 0; i < 3; i++) {
    const cell = new THREE.Group();
    cell.add(box(1.2, 1.4, 1.1, 0xc9b184, 0, 0.7, 0));
    cell.add(box(1.4, 0.12, 1.3, 0x3b4a5a, 0, 1.46, 0));
    cell.add(box(0.8, 0.9, 0.05, 0x3a2a1a, 0, 0.6, 0.56));
    place(cell, -5.4 + i * 1.3, -12.5); addObs(-5.4 + i * 1.3, -12.5, 1.3, 1.2);
    const cell2 = cell.clone(); place(cell2, 2.8 + i * 1.3, -12.5); addObs(2.8 + i * 1.3, -12.5, 1.3, 1.2);
  }

  // Teahouse (west of main street)
  const tea = hall({ w: 6, d: 4.5, h: 2.6, floors: 2, roof: 0x5a3d2b, wall: 0xf3e6c8, sign: ['茶樓', 'Teahouse'] });
  place(tea, -9, 11, 0); tea.rotation.y = Math.PI; addObs(-9, 11, 7, 5.8);
  // tables outside teahouse
  for (const [tx, tz] of [[-11, 7.8], [-7, 7.8]]) {
    scene.add(box(1, 0.7, 1, 0x7a4a22, tx, 0.35, tz)); addObs(tx, tz, 1.1, 1.1);
    const pot = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 8), mat(0xe8eef5, { roughness: 0.2 })); pot.position.set(tx, 0.82, tz); scene.add(pot);
  }

  // Porcelain and silk market (east)
  place(stall(0x2e6fb5, 'porcelain'), 8, 8.5, Math.PI); addObs(8, 8.5, 2.6, 1.4);
  place(stall(0xa8281c, 'silk'), 12, 8.5, Math.PI); addObs(12, 8.5, 2.6, 1.4);
  place(stall(0x2f7a4a, 'rice'), 8, 1.5, 0); addObs(8, 1.5, 2.6, 1.4);
  const shop = hall({ w: 5, d: 4, h: 2.4, roof: 0x2c3e50, sign: ['瓷器', 'Porcelain'] });
  place(shop, 16, 11, Math.PI); addObs(16, 11, 6, 5);

  // Houses filling the town
  const houses = [[-16, 11, Math.PI, 0x6b4a3a], [-21, 0.5, 0, 0x3b4a5a], [-8, 0.5, 0, 0x5a3d2b], [16, -0.5, 0, 0x5a3d2b], [22, 4, -Math.PI / 2, 0x3b4a5a]];
  for (const [x, z, r, roof] of houses) {
    const hh = hall({ w: 4, d: 3.4, h: 2.2, roof, wall: 0xf0e2c2 });
    place(hh, x, z, r); addObs(x, z, r % Math.PI ? 4.6 : 5.2, r % Math.PI ? 5.2 : 4.6);
  }

  // Dock on the canal with a Champa merchant's boat
  scene.add(box(3, 0.06, 1.4, 0x8a5a2b, 10, 0.03, -1.3)); // jetty (on bank side)
  const b1 = boat(); place(b1, 10, canalZ, 0, 0.12);
  const crates = [[11.8, -0.4], [7.2, -0.6], [12.6, 0.5]];
  for (const [x, z] of crates) { scene.add(box(0.7, 0.7, 0.7, 0xb08a52, x, 0.35, z)); addObs(x, z, 0.8, 0.8); }
  // moving canal boat
  const b2 = boat(); place(b2, -30, canalZ + 0.6, Math.PI, 0.12);
  let bdir = 1;
  updaters.push(dt => {
    b2.position.x += dt * 1.6 * bdir;
    b2.position.y = 0.12 + Math.sin(performance.now() / 600) * 0.04;
    if (b2.position.x > 30) { bdir = -1; b2.rotation.y = 0; }
    if (b2.position.x < -30) { bdir = 1; b2.rotation.y = Math.PI; }
    b1.position.y = 0.12 + Math.sin(performance.now() / 700 + 1) * 0.03;
  });

  // Rice granary + paddies (south-east)
  const gran = new THREE.Group();
  gran.add(box(4, 0.6, 3.6, 0x6b4423, 0, 0.3, 0));
  gran.add(box(3.6, 2.2, 3.2, 0xc9a66b, 0, 1.7, 0));
  const groof = new THREE.Mesh(new THREE.ConeGeometry(3.2, 1.4, 4), mat(0xd9b26a)); groof.rotation.y = Math.PI / 4; groof.position.y = 3.5; groof.castShadow = true; gran.add(groof);
  place(gran, 14, 18); addObs(14, 18, 4.2, 3.8);
  place(paddy(6, 4), 20, 16); addObs(20, 16, 6.4, 4.4);
  place(paddy(6, 4), 20, 21.5); addObs(20, 21.5, 6.4, 4.4);
  place(paddy(5, 4), 8, 21); addObs(8, 21, 5.4, 4.4);

  // West Lake + Leifeng Pagoda (north-west)
  const lake = new THREE.Mesh(new THREE.CircleGeometry(9, 40), new THREE.MeshStandardMaterial({ map: wt.clone(), roughness: 0.1, metalness: 0.2 }));
  lake.material.map.repeat.set(6, 6); lake.material.map.needsUpdate = true;
  lake.rotation.x = -Math.PI / 2; lake.position.set(-26, 0.05, -22); scene.add(lake);
  addObs(-26, -22, 15, 15);
  const pg = pagoda(5); place(pg, -15, -24); addObs(-15, -24, 4.2, 4.2);
  const temple = hall({ w: 5, d: 4, h: 2.4, roof: 0x8a2a1a, wall: 0xf2d9a6, pillar: 0xc8973a, sign: ['淨慈寺', 'Buddhist Temple'] });
  place(temple, -9, -21); addObs(-9, -21, 6.2, 5.2);

  // Trees
  const trees = [
    [-4, 15, 'willow'], [4, 15, 'willow'], [-4, 21, 'round'], [4, 21, 'blossom'], [-20, 15, 'pine'], [-24, 10, 'round'],
    [24, 12, 'pine'], [25, -6, 'round'], [-12, -10, 'willow'], [12, -10, 'willow'], [-19, -14, 'blossom'], [-12, -27, 'pine'],
    [10, -18, 'blossom'], [14, -24, 'pine'], [20, -15, 'round'], [-3, -9, 'willow'], [3, -9, 'willow'], [-24, -8, 'willow'],
    [-18, 22, 'blossom'], [0, 25, 'round'], [24, 24, 'pine'], [-26, 24, 'pine'], [20, -26, 'round'], [-6, 26, 'pine'], [26, 18, 'round']
  ];
  for (const [x, z, k] of trees) { place(tree(k), x, z); addObs(x, z, 0.7, 0.7); }

  // Lanterns along streets
  for (const z of [0, 10, 16, 20]) { place(lantern(), -2.4, z); place(lantern(), 2.4, z, Math.PI); }
  for (const z of [-10, -14, -18]) { place(lantern(), -2.4, z); place(lantern(), 2.4, z, Math.PI); }
  for (const x of [-12, -6, 6, 12, 18]) place(lantern(), x, 2.6, -Math.PI / 2);

  // City wall in the distance + hills
  for (const [x, z, w, d] of [[0, -31, 64, 1.2], [0, 31, 64, 1.2], [-31, 0, 1.2, 64], [31, 0, 1.2, 64]]) {
    scene.add(box(w, 2.4, d, 0xa39a8a, x, 1.2, z));
    for (let i = -w / 2; i < w / 2; i += 2) if (w > d) scene.add(box(0.9, 0.5, d + 0.1, 0xa39a8a, x + i + 1, 2.65, z));
    for (let i = -d / 2; i < d / 2; i += 2) if (d > w) scene.add(box(w + 0.1, 0.5, 0.9, 0xa39a8a, x, 2.65, z + i + 1));
  }
  const hills = [[-45, -45, 14, 0x5e8f4a], [-20, -55, 18, 0x4f7f3f], [15, -58, 16, 0x5e8f4a], [45, -45, 12, 0x6a9a52], [55, 0, 10, 0x5e8f4a], [-55, 10, 12, 0x4f7f3f]];
  for (const [x, z, h, c] of hills) {
    const m = new THREE.Mesh(new THREE.ConeGeometry(h * 1.2, h, 7), mat(c)); m.position.set(x, h / 2, z); scene.add(m);
  }

  // Clouds
  for (let i = 0; i < 9; i++) {
    const c = cloud(); c.position.set(-60 + Math.random() * 120, 18 + Math.random() * 8, -50 + Math.random() * 80); scene.add(c);
    const sp = 0.6 + Math.random() * 0.6;
    updaters.push(dt => { c.position.x += dt * sp; if (c.position.x > 70) c.position.x = -70; });
  }

  // Ambient props: carts, barrels
  for (const [x, z] of [[-5.5, 3], [5.5, 12], [-14, 6.5], [20, 7]]) { scene.add(box(0.7, 0.9, 0.7, 0x8a5a2b, x, 0.45, z)); addObs(x, z, 0.8, 0.8); }

  // The time portal (hidden until mission done)
  const portal = new THREE.Group();
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.6, 0.18, 12, 48), mat(0xc8973a, { metalness: 0.8, roughness: 0.25, emissive: 0x5a3a00, emissiveIntensity: 0.4 }));
  const swirl = new THREE.Mesh(new THREE.CircleGeometry(1.5, 48), new THREE.MeshBasicMaterial({ color: 0x7fd3e6, transparent: true, opacity: 0.75, side: THREE.DoubleSide }));
  portal.add(ring, swirl); portal.position.set(0, 2.1, 24); portal.visible = false; scene.add(portal);
  updaters.push((dt, t) => { if (portal.visible) { ring.rotation.z += dt; swirl.material.opacity = 0.55 + Math.sin(t * 3) * 0.2; } });

  scene.traverse(m => { if (m.isMesh && m.receiveShadow === false && m.name !== 'ground') m.receiveShadow = true; });

  const BR = [0, -16];
  const onBridge = (x, z) => BR.some(bx => Math.abs(x - bx) < 1.45 && Math.abs(z + 4) < 3.2);
  const groundY = (x, z) => { for (const bx of BR) { if (Math.abs(x - bx) < 1.8 && Math.abs(z + 4) < 2.8) { const t = (z + 6.8) / 5.6; return 0.4 + Math.sin(Math.max(0, Math.min(1, t)) * Math.PI) * 0.6; } } return 0; };
  return { obstacles, updaters, portal, groundY, onBridge, portalPos: [0, 24] };
}

export function isBlocked(obstacles, x, z, r = 0.3) {
  if (Math.abs(x) > BOUNDS || Math.abs(z) > BOUNDS) return true;
  for (const o of obstacles) {
    if (x + r > o.minX && x - r < o.maxX && z + r > o.minZ && z - r < o.maxZ) return true;
  }
  return false;
}
