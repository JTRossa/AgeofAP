// Per-level look for the world map: sky, sea, land tint, lights, and animated era props.
import * as THREE from 'three';
import { mat } from './characters.js';

export const THEMES = {
  1: { // Global Tapestry: an old parchment chart
    sky: 0xcbb489, fogNear: 110, fogFar: 260, hemi: [0xfff1d6, 0x6a5030, 1.4], sun: [0xffe6b8, 2.0],
    sea: ['#7fa096', '#8cab9f', '#6e8e84'], tint: 0xc9a66b, tintK: 0.38, frame: 0x4a2e14,
    labelBg: 'rgba(245,228,190,0.92)', labelColor: '#4a2a10',
  },
  2: { // Networks of Exchange: warm golden trade light
    sky: 0x4a2a18, fogNear: 100, fogFar: 250, hemi: [0xffe2b0, 0x4a3020, 1.35], sun: [0xffcf8a, 2.4],
    sea: ['#2e7c86', '#3a8b94', '#256a73'], tint: 0xe0b060, tintK: 0.18, frame: 0x6a3a14,
    labelBg: 'rgba(255,236,190,0.9)', labelColor: '#5a2e08',
  },
  3: { // Land-Based Empires: deep crimson and gold
    sky: 0x3a1218, fogNear: 95, fogFar: 240, hemi: [0xffd8c8, 0x3a1a1a, 1.25], sun: [0xffd8a0, 2.2],
    sea: ['#2c4470', '#35507e', '#243a60'], tint: 0xa8602a, tintK: 0.12, frame: 0x6a1a1a,
    labelBg: 'rgba(120,20,28,0.88)', labelColor: '#ffe7a8',
  },
  4: { // Transoceanic: bright open-sea blue
    sky: 0x86c8ee, fogNear: 120, fogFar: 280, hemi: [0xf0fbff, 0x3a5a6a, 1.45], sun: [0xfff6e0, 2.4],
    sea: ['#1f86c4', '#2a96d4', '#1a74ad'], tint: 0x4fb04a, tintK: 0.05, frame: 0x3a2a1a,
    labelBg: 'rgba(240,250,255,0.9)', labelColor: '#0e3a5a',
  },
  5: { // Revolutions / Industry: coal smoke and grey skies
    sky: 0x5c5f66, fogNear: 70, fogFar: 200, hemi: [0xdfe2e6, 0x3a3a40, 1.2], sun: [0xe8e0d0, 1.6],
    sea: ['#3e5a6c', '#48667a', '#34505f'], tint: 0x6a6a68, tintK: 0.28, frame: 0x2e2e32,
    labelBg: 'rgba(230,226,218,0.9)', labelColor: '#2a2a2e',
  },
  6: { // Consequences of Industrialization: imperial brass and steamer smoke
    sky: 0x4a3a2e, fogNear: 90, fogFar: 240, hemi: [0xfff0d8, 0x4a3a2a, 1.3], sun: [0xffe2b0, 2.2],
    sea: ['#2f5f78', '#386a84', '#28546a'], tint: 0xb08a5a, tintK: 0.12, frame: 0x3a2a1a,
    labelBg: 'rgba(40,30,22,0.88)', labelColor: '#f2d9a0',
  },
  7: { // Global Conflict: storm-dark skies, searchlights and front lines
    sky: 0x1c2230, fogNear: 70, fogFar: 210, hemi: [0xc8d0e0, 0x20242c, 1.05], sun: [0xc8d0e8, 1.5],
    sea: ['#23384a', '#2a4254', '#1e3040'], tint: 0x5a6a5a, tintK: 0.3, frame: 0x22262e,
    labelBg: 'rgba(20,24,32,0.9)', labelColor: '#e8e0c8',
  },
  8: { // Cold War and Decolonization: a cold blue-grey dawn, the Iron Curtain, satellites overhead
    sky: 0x8aa4bc, fogNear: 110, fogFar: 300, hemi: [0xeef2f8, 0x50607a, 1.15], sun: [0xf4f0e8, 1.9],
    sea: ['#3a6a8a', '#447494', '#345f7c'], tint: 0x9ab0c4, tintK: 0.22, frame: 0x2a3a4a,
    labelBg: 'rgba(240,244,248,0.92)', labelColor: '#1b2a3a',
  },
  9: { // Globalization: a bright, clean daylight, glowing trade lanes and data arcs, jets and container ships
    sky: 0xa8d8f0, fogNear: 130, fogFar: 340, hemi: [0xffffff, 0x5a7a9a, 1.25], sun: [0xffffff, 2.0],
    sea: ['#2a8ab8', '#3494c2', '#2480ac'], tint: 0xc8e0ea, tintK: 0.12, frame: 0x1b3a5a,
    labelBg: 'rgba(255,255,255,0.94)', labelColor: '#123048',
  },
};

// Build animated props for a level. ctx = { scene, toXZ, groundY, lowGfx }. Returns list of update(dt, t).
export function buildThemeProps(level, ctx) {
  const { scene, toXZ, groundY, lowGfx } = ctx;
  const ups = [];
  const P = (lon, lat, y) => { const [x, z] = toXZ(lon, lat); return new THREE.Vector3(x, y, z); };
  const box = (w, h, d, c) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(c));
  // a dashed route over a list of [lon, lat] points
  function route(pts, color, y = 0.35, dash = 1.4) {
    const curve = new THREE.CatmullRomCurve3(pts.map(([lo, la]) => P(lo, la, y)), false, 'centripetal');
    if (color == null) return curve;
    const len = curve.getLength(), n = Math.max(2, Math.floor(len / dash));
    const im = new THREE.InstancedMesh(new THREE.BoxGeometry(0.22, 0.08, dash * 0.55), mat(color), n);
    const o = new THREE.Object3D();
    for (let i = 0; i < n; i++) {
      const u = (i + 0.5) / n, p = curve.getPointAt(u), tg = curve.getTangentAt(u);
      o.position.copy(p); o.lookAt(p.clone().add(tg)); o.updateMatrix(); im.setMatrixAt(i, o.matrix);
    }
    scene.add(im);
    return curve;
  }
  // something that travels along a curve, looping (pingpong for return trips)
  function mover(obj, curve, speed, offset = 0, pingpong = false) {
    scene.add(obj);
    ups.push((dt, t) => {
      let u = (t * speed + offset) % 1, dir = 1;
      if (pingpong) { u = (t * speed + offset) % 2; if (u > 1) { u = 2 - u; dir = -1; } }
      const p = curve.getPointAt(u), tg = curve.getTangentAt(u).multiplyScalar(dir);
      obj.position.copy(p); obj.position.y += Math.sin(t * 3 + offset * 9) * 0.05;
      obj.lookAt(p.x + tg.x, obj.position.y, p.z + tg.z);
    });
  }
  const ship = (hull, sail, masts = 2, s = 1) => {
    const g = new THREE.Group();
    const h = box(0.6, 0.35, 1.8, hull); h.position.y = 0.18; g.add(h);
    for (let i = 0; i < masts; i++) {
      const z = masts === 1 ? 0 : -0.5 + i * (1 / (masts - 1));
      const m = box(0.05, 1.3, 0.05, 0x3a2a1a); m.position.set(0, 0.95, z); g.add(m);
      const sl = box(0.7, 0.6, 0.04, sail); sl.position.set(0, 1.1, z); g.add(sl);
    }
    g.scale.setScalar(s); return g;
  };

  if (level === 1) {
    // compass rose in the Atlantic
    const rose = new THREE.Group();
    const disk = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.2, 0.12, 40), mat(0xe8d6a8)); rose.add(disk);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(4.0, 0.12, 6, 48), mat(0x6a3a14)); ring.rotation.x = Math.PI / 2; ring.position.y = 0.08; rose.add(ring);
    for (let i = 0; i < 8; i++) {
      const big = i % 2 === 0, L = big ? 3.8 : 2.4;
      const pt = new THREE.Mesh(new THREE.ConeGeometry(big ? 0.55 : 0.35, L, 4), mat(i === 0 ? 0xa8281c : big ? 0x3a2510 : 0xb8902a));
      pt.rotation.z = -Math.PI / 2; pt.scale.y = 1; pt.position.x = L / 2;
      const arm = new THREE.Group(); arm.add(pt); arm.rotation.y = -i * Math.PI / 4 + Math.PI / 2; arm.position.y = 0.12; arm.scale.y = 0.15; rose.add(arm);
    }
    rose.position.copy(P(-38, 28, 0.1)); scene.add(rose);
    ups.push((dt, t) => { rose.rotation.y = Math.sin(t * 0.3) * 0.06; });
    // sea serpents
    const serpent = (lon, lat, color, ph) => {
      const g = new THREE.Group(), segs = [];
      for (let i = 0; i < 7; i++) {
        const s = new THREE.Mesh(new THREE.SphereGeometry(0.42 - i * 0.03, 10, 8), mat(color)); g.add(s); segs.push(s);
      }
      const head = segs[0];
      for (const sx of [-0.18, 0.18]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.08, 6, 6), mat(0xfff2c0)); e.position.set(sx, 0.18, 0.28); head.add(e); }
      const fin = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.45, 4), mat(0xa8281c)); fin.position.y = 0.4; head.add(fin);
      g.position.copy(P(lon, lat, 0)); scene.add(g);
      ups.push((dt, t) => {
        segs.forEach((s, i) => { const a = t * 1.6 + ph - i * 0.9; s.position.set(0, Math.sin(a) * 0.55 - 0.05, -i * 0.62); s.visible = s.position.y > -0.35; });
        g.rotation.y = ph + t * 0.08;
        g.position.copy(P(lon + Math.sin(t * 0.1 + ph) * 4, lat + Math.cos(t * 0.1 + ph) * 3, 0));
      });
    };
    serpent(-150, 20, 0x2f8a6a, 0); serpent(-28, -25, 0x3a7a4a, 2); serpent(78, -25, 0x2f6a8a, 4); serpent(-25, 50, 0x4a8a5a, 1);
  }

  if (level === 2) {
    const caravan = () => { const g = new THREE.Group(); for (let i = 0; i < 3; i++) { const b = box(0.35, 0.4, 0.7, 0xc8955a); b.position.set(0, 0.35, -i * 0.9); g.add(b); const hump = box(0.3, 0.25, 0.3, 0xa8753a); hump.position.set(0, 0.65, -i * 0.9); g.add(hump); const pack = box(0.5, 0.2, 0.25, [0xa8281c, 0x2e6fb5, 0xd4a017][i]); pack.position.set(0, 0.6, -i * 0.9 - 0.2); g.add(pack); } return g; };
    const silk = route([[116, 40], [108, 34], [94, 40], [80, 41], [67, 39.6], [59, 37], [51, 35.7], [44, 33.3], [36, 36], [29, 41]], 0xd4a017, 1.35);
    mover(caravan(), silk, 0.012, 0, true); mover(caravan(), silk, 0.012, 1.0, true);
    const steppe = route([[106, 47.5], [90, 48], [70, 47], [50, 48.5], [40, 46], [34, 45]], 0xb88a3a, 1.35);
    mover(caravan(), steppe, 0.015, 0.4, true);
    const sahara = route([[-3, 16.8], [-4, 22], [0, 27], [10, 30], [20, 30], [31, 30]], 0xc87a2a, 1.25);
    mover(caravan(), sahara, 0.016, 0.3, true);
    const indian = route([[113, 22], [110, 12], [104, 2], [95, 6], [80, 6], [75, 10], [65, 14], [52, 13], [45, 12], [43, 2], [40, -6], [39.5, -9]], 0xfff0c0, 0.3);
    mover(ship(0x6b4423, 0xf2ede0, 1, 1.1), indian, 0.01, 0, true);
    mover(ship(0x5a3a22, 0xb8402a, 3, 1.3), indian, 0.01, 1.1, true);
  }

  if (level === 3) {
    const flags = [[33, 40.5, 0xb8202a, 0xffffff], [53, 30.5, 0x2f8a4a, 0xd4a017], [77, 21.5, 0x1e6a3a, 0xd4a017], [108, 31.5, 0xe8c020, 0x2e6fb5], [70, 55, 0xffffff, 0x2e6fb5], [105, 59.5, 0x2e6fb5, 0xffffff], [12, 47.5, 0xe8c020, 0x1b1b1b], [0, 13.5, 0x8a4a2a, 0xd4a017]];
    flags.forEach(([lon, lat, c1, c2], k) => {
      const g = new THREE.Group(), y0 = groundY(lon, lat);
      const pole = box(0.12, 3.6, 0.12, 0x3a2a1a); pole.position.y = 1.8; g.add(pole);
      const knob = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 8), mat(0xd4a017)); knob.position.y = 3.7; g.add(knob);
      const geo = new THREE.PlaneGeometry(1.8, 1.1, 10, 1); geo.translate(0.9, 0, 0);
      const flag = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: c1, side: THREE.DoubleSide, roughness: 0.8 })); flag.position.y = 3.0; g.add(flag);
      const trimGeo = new THREE.PlaneGeometry(1.8, 0.18, 10, 1); trimGeo.translate(0.9, -0.46, 0.01);
      const trim = new THREE.Mesh(trimGeo, new THREE.MeshStandardMaterial({ color: c2, side: THREE.DoubleSide })); trim.position.y = 3.0; g.add(trim);
      g.position.copy(P(lon, lat, y0)); g.traverse(m => { if (m.isMesh) m.castShadow = true; }); scene.add(g);
      const base = [geo, trimGeo].map(gg => Float32Array.from(gg.attributes.position.array));
      ups.push((dt, t) => {
        [geo, trimGeo].forEach((gg, j) => {
          const a = gg.attributes.position, b = base[j];
          for (let i = 0; i < a.count; i++) { const x = b[i * 3]; a.array[i * 3 + 2] = b[i * 3 + 2] + Math.sin(x * 2.4 - t * 4 + k) * 0.18 * (x / 1.8); }
          a.needsUpdate = true;
        });
        g.rotation.y = Math.sin(t * 0.4 + k) * 0.25 - 0.4;
      });
    });
    // gunpowder armies on the march between rival empires
    const march = (pts) => { const c = route(pts, 0xd4a017, 1.4, 1.8); const army = new THREE.Group(); for (let i = 0; i < 4; i++) { const s = box(0.25, 0.5, 0.25, i ? 0xa8281c : 0x2a2a30); s.position.set((i % 2) * 0.35 - 0.17, 0.25, -Math.floor(i / 2) * 0.4); army.add(s); } mover(army, c, 0.02, Math.random(), true); };
    march([[29, 41], [38, 39.5], [44, 39], [48, 38]]); // Ottoman vs Safavid (Chaldiran)
    march([[69, 34.5], [72, 31], [77, 28.6]]); // into the Mughal heartland
  }

  if (level === 4) {
    const gal = () => ship(0x5a3a22, 0xf2ede0, 3, 1.3);
    const tri = [[-9, 38.7], [-17, 28], [-17, 15], [-1.3, 5], [-15, 0], [-30, -5], [-38, -13], [-55, 5], [-70, 16], [-76, 18], [-70, 28], [-50, 38], [-25, 42], [-9, 38.7]];
    const triC = route(tri, 0xffffff, 0.3);
    mover(gal(), triC, 0.008, 0); mover(ship(0x6b4423, 0xf2ede0, 2, 1.1), triC, 0.008, 0.5);
    const flota = route([[-96, 19.2], [-88, 23], [-82.4, 23.1], [-75, 28], [-60, 36], [-35, 38], [-15, 37], [-6, 36.8]], 0xf2d060, 0.3);
    mover(gal(), flota, 0.012, 0.2);
    // Manila galleon: Acapulco west to the date line, then on to Manila
    const pacE = route([[-99.9, 16.8], [-120, 14], [-150, 13], [-179, 13]], 0xf2d060, 0.3);
    const pacW = route([[179, 13], [160, 13], [140, 13.5], [124, 13], [121, 14.6]], 0xf2d060, 0.3);
    mover(gal(), pacE, 0.02, 0); mover(gal(), pacW, 0.02, 0.5);
    const cape = route([[-9, 38.7], [-18, 10], [-5, -20], [18.4, -34.5], [35, -28], [45, -10], [60, 5], [75.8, 11.2]], 0xffffff, 0.3);
    mover(ship(0x6b4423, 0xf2ede0, 2, 1.1), cape, 0.01, 0.3, true);
  }

  if (level === 5) {
    // smoking factory chimneys
    const chim = [[-2.2, 53.5], [-1.5, 52.5], [-3, 55.5], [-75.2, 40], [-71, 42.3], [2.3, 48.8], [7, 51.3], [4.4, 50.8]];
    const puffs = [];
    const puffGeo = new THREE.SphereGeometry(0.4, 8, 6);
    chim.forEach(([lon, lat], k) => {
      const y0 = groundY(lon, lat);
      const c = box(0.35, 2.2, 0.35, 0x8a3a2a); c.position.copy(P(lon, lat, y0 + 1.1)); c.castShadow = true; scene.add(c);
      const n = lowGfx ? 3 : 6;
      for (let i = 0; i < n; i++) {
        const m = new THREE.Mesh(puffGeo, new THREE.MeshStandardMaterial({ color: 0x4a4a4e, transparent: true, opacity: 0.6, depthWrite: false }));
        m.userData = { base: P(lon, lat, y0 + 2.3), ph: i / n + k * 0.13 }; scene.add(m); puffs.push(m);
      }
    });
    ups.push((dt, t) => puffs.forEach(m => {
      const u = (t * 0.25 + m.userData.ph) % 1, b = m.userData.base;
      m.position.set(b.x + u * 2.2, b.y + u * 4, b.z - u * 0.8); m.scale.setScalar(0.5 + u * 2); m.material.opacity = 0.65 * (1 - u);
    }));
    // steamships across the Atlantic
    const steamer = () => { const g = new THREE.Group(); const h = box(0.7, 0.4, 2.2, 0x1b1b1b); h.position.y = 0.2; g.add(h); const d = box(0.6, 0.3, 1.2, 0xe8e2d0); d.position.y = 0.55; g.add(d); const f = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.7, 10), mat(0xa8281c)); f.position.y = 1.0; g.add(f); g.scale.setScalar(1.2); return g; };
    const atl = route([[-3, 53.4], [-10, 52], [-30, 49], [-50, 45], [-65, 42], [-74, 40.6]], 0xbfc4ca, 0.3);
    mover(steamer(), atl, 0.018, 0, true); mover(steamer(), atl, 0.018, 1.0, true);
    const sa = route([[-9, 38.7], [-20, 20], [-30, 0], [-38, -13], [-43.2, -22.9]], 0xbfc4ca, 0.3);
    mover(steamer(), sa, 0.015, 0.4, true);
    // railway lines with trains
    const rail = (pts, y) => {
      const curve = new THREE.CatmullRomCurve3(pts.map(([lo, la]) => P(lo, la, y)), false, 'centripetal');
      const n = Math.floor(curve.getLength() / 0.7), im = new THREE.InstancedMesh(new THREE.BoxGeometry(0.7, 0.06, 0.14), mat(0x5a3a22), n), o = new THREE.Object3D();
      for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, p = curve.getPointAt(u), tg = curve.getTangentAt(u); o.position.copy(p); o.lookAt(p.clone().add(tg)); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }
      scene.add(im);
      const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, n * 2, 0.05, 4), mat(0x2a2a2e)); tube.position.y = 0.05; scene.add(tube);
      return curve;
    };
    const train = () => { const g = new THREE.Group(); const b = box(0.4, 0.4, 0.9, 0x1e3a1e); b.position.y = 0.3; g.add(b); const s = box(0.12, 0.35, 0.12, 0x1b1b1b); s.position.set(0, 0.65, 0.3); g.add(s); for (let i = 1; i < 3; i++) { const w = box(0.38, 0.32, 0.7, 0x7a2a1a); w.position.set(0, 0.26, -i * 0.85); g.add(w); } return g; };
    const us = rail([[-74, 40.7], [-75.2, 40], [-80, 40.4], [-84.5, 39.1], [-87.6, 41.9], [-90.2, 38.6]], 1.25);
    mover(train(), us, 0.02, 0, true);
    const eu = rail([[-3, 53.4], [-2.2, 53.5], [-1.5, 52.5], [-0.1, 51.5], [2.3, 48.8], [4.4, 50.8], [7, 51.3], [13.4, 52.5]], 1.25);
    mover(train(), eu, 0.02, 0.5, true);
  }
  if (level === 6) {
    // steamship lines of empire: Britain to India and China via Suez, and telegraph cable along the same route
    const steamer = () => { const g = new THREE.Group(); const h = box(0.7, 0.4, 2.2, 0x1b1b1b); h.position.y = 0.2; g.add(h); const d = box(0.6, 0.3, 1.2, 0xe8e2d0); d.position.y = 0.55; g.add(d); const f = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.7, 10), mat(0xd4a017)); f.position.y = 1.0; g.add(f); g.scale.setScalar(1.2); return g; };
    const east = route([[-5, 49], [-12, 42], [-6, 36], [5, 38], [20, 34], [32.3, 31.3], [34, 27], [40, 18], [44, 12.5], [55, 13], [65, 16], [72.8, 18.9], [76, 8], [80.3, 6], [90, 6], [98, 5], [103.8, 1.3], [108, 10], [113.3, 21.5], [121.5, 31]], 0xf2d9a0, 0.3);
    mover(steamer(), east, 0.006, 0, true); mover(steamer(), east, 0.006, 0.7, true); mover(steamer(), east, 0.006, 1.4, true);
    const cape = route([[-5, 49], [-15, 30], [-18, 10], [-5, -15], [10, -30], [18.4, -34.5], [30, -32], [45, -20], [60, -5], [72.8, 18.9]], 0xbfa878, 0.3);
    mover(steamer(), cape, 0.007, 0.3, true);
    const pac = route([[121.5, 31], [135, 34], [139.7, 35.3]], 0xf2d9a0, 0.3);
    mover(steamer(), pac, 0.03, 0, true);
  }
  if (level === 7) {
    // front lines of World War I, drawn in red
    route([[2.6, 51.1], [2.9, 50.8], [2.8, 50.3], [3.3, 49.4], [4.8, 49.3], [5.4, 49.2], [6.8, 48.3], [7.2, 47.5]], 0xc83a2a, 1.3, 0.9);
    route([[24, 57], [26, 54], [26, 52], [25.5, 50], [26, 48.3], [27, 45.5]], 0xc83a2a, 1.3, 0.9);
    // searchlights sweeping over capitals at war
    for (const [lon, lat, ph] of [[-0.1, 51.5, 0], [13.4, 52.5, 1.5], [121.5, 31.2, 3], [30.3, 59.9, 4.5], [139.7, 35.7, 2]]) {
      const beam = new THREE.Mesh(new THREE.ConeGeometry(0.9, 9, 10, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff6c8, transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide }));
      beam.geometry.translate(0, -4.5, 0); const pivot = new THREE.Group(); pivot.position.copy(P(lon, lat, groundY(lon, lat) + 0.2)); beam.rotation.x = Math.PI; pivot.add(beam); scene.add(pivot);
      ups.push((dt, t) => { pivot.rotation.z = Math.sin(t * 0.7 + ph) * 0.6; pivot.rotation.x = Math.cos(t * 0.5 + ph) * 0.4; });
    }
    // biplanes patrolling over the fronts
    const plane = () => { const g = new THREE.Group(); g.add(box(0.25, 0.25, 1.3, 0x6a5a3a)); const w1 = box(2, 0.05, 0.45, 0xc8b88a); w1.position.y = 0.15; g.add(w1); const w2 = box(2, 0.05, 0.45, 0xc8b88a); w2.position.y = 0.45; g.add(w2); const tl = box(0.7, 0.05, 0.3, 0xc8b88a); tl.position.set(0, 0.15, -0.6); g.add(tl); return g; };
    const patrol = route([[-2, 52.5], [4, 51.5], [8, 48], [2, 47], [-2, 50], [-2, 52.5]], null, 3.4);
    mover(plane(), patrol, 0.03, 0); mover(plane(), patrol, 0.03, 0.5);
  }
  if (level === 8) {
    // the Iron Curtain, from the Baltic to the Adriatic
    route([[10.9, 54.2], [11.2, 52.6], [10.2, 51.2], [12.1, 50.3], [13.8, 48.8], [16.9, 48.1], [16.5, 46.8], [13.7, 45.7]], 0xb82a2a, 1.3, 0.8);
    // the 38th parallel in Korea and the 17th in Vietnam
    route([[124.6, 38.0], [128.6, 38.3]], 0xb82a2a, 1.3, 0.6); route([[106.6, 17.0], [107.2, 17.0]], 0xb82a2a, 1.3, 0.4);
    // Sputnik and a rival satellite orbiting high over the map
    const sat = c => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.SphereGeometry(0.35, 12, 8), mat(c, { metalness: 0.7, roughness: 0.25 })); g.add(b); for (let i = 0; i < 4; i++) { const a = box(0.04, 0.04, 1.6, 0xd8d8d8); a.rotation.y = i * Math.PI / 2 + 0.4; a.rotation.x = 0.5; a.position.z = -0.2; g.add(a); } return g; };
    const orbitA = route([[-160, 40], [-80, 55], [0, 50], [80, 35], [160, 15], [100, -20], [0, -30], [-100, 0], [-160, 40]], null, 14);
    const orbitB = route([[-150, -10], [-60, 20], [30, 45], [110, 50], [170, 20], [80, -35], [-40, -25], [-150, -10]], null, 12);
    mover(sat(0xd8d8d8), orbitA, 0.012, 0); mover(sat(0x9ab0c8), orbitB, 0.009, 0.4);
    // a U-2 spy plane on its long patrol
    const u2 = () => { const g = new THREE.Group(); g.add(box(0.18, 0.18, 1.6, 0x2a2e36)); g.add(box(3, 0.04, 0.3, 0x2a2e36)); const tl = box(0.8, 0.04, 0.2, 0x2a2e36); tl.position.z = -0.7; g.add(tl); return g; };
    mover(u2(), route([[-80, 27], [-82, 21], [-76, 20], [-74, 23], [-80, 27]], null, 3.6), 0.04, 0);
  }
  if (level === 9) {
    // shipping lanes, with container ships: Asia to Europe through Suez, and across the Pacific
    const lane1 = route([[114, 22], [108, 10], [104, 1.5], [95, 6], [80, 6], [60, 13], [44, 12.5], [38, 20], [33, 29], [30, 33], [15, 36], [-5, 36], [-9, 42], [-5, 48], [4, 51.9]], 0xf0c848, 0.3);
    const lane2 = route([[121, 31], [140, 34], [160, 38], [178, 40]], 0xf0c848, 0.3); route([[-178, 41], [-150, 40], [-135, 38], [-118.3, 33.7]], 0xf0c848, 0.3);
    const cship = () => { const g = new THREE.Group(); g.add(box(0.5, 0.25, 1.8, 0x2a3a4a)); const C = [0xc8281c, 0x2a6ab8, 0xe8a020, 0x2f8a4a]; for (let i = 0; i < 4; i++) { const b = box(0.4, 0.22, 0.32, C[i]); b.position.set(0, 0.24, -0.55 + i * 0.36); g.add(b); } const br = box(0.4, 0.4, 0.22, 0xf0f0f0); br.position.set(0, 0.3, 0.8); g.add(br); return g; };
    mover(cship(), lane1, 0.006, 0, true); mover(cship(), lane1, 0.006, 0.9, true); mover(cship(), lane2, 0.008, 0.3, true);
    // glowing data arcs between hubs, with light pulses racing along them
    const hubs = [[-122, 37.4], [-74, 40.7], [-0.1, 51.5], [6.1, 46.2], [114, 22.5], [139.7, 35.7], [77.6, 13], [36.8, -1.3], [-43.2, -22.9]];
    const arcs = [[0, 1], [1, 2], [2, 3], [3, 4], [5, 4], [4, 6], [6, 3], [2, 7], [1, 8], [3, 7], [6, 5]];
    for (const [a, b] of arcs) {
      const [l1, t1] = hubs[a], [l2, t2] = hubs[b];
      const pts = []; for (let i = 0; i <= 16; i++) { const u = i / 16; pts.push(P(l1 + (l2 - l1) * u, t1 + (t2 - t1) * u, 0.6 + Math.sin(u * Math.PI) * 7)); }
      const curve = new THREE.CatmullRomCurve3(pts);
      const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 40, 0.06, 5, false), new THREE.MeshBasicMaterial({ color: 0x7ae0ff, transparent: true, opacity: 0.45 }));
      scene.add(tube);
      const pulse = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff }));
      scene.add(pulse); const off = Math.random();
      ups.push((dt, t) => pulse.position.copy(curve.getPointAt((t * 0.12 + off) % 1)));
    }
    // jets on long-haul routes
    const jet = () => { const g = new THREE.Group(); g.add(box(0.22, 0.22, 1.7, 0xf4f4f4)); g.add(box(2.0, 0.05, 0.4, 0xe0e0e0)); const tl = box(0.7, 0.05, 0.25, 0xe0e0e0); tl.position.z = -0.75; g.add(tl); const fin = box(0.05, 0.45, 0.3, 0xc8281c); fin.position.set(0, 0.25, -0.75); g.add(fin); return g; };
    mover(jet(), route([[-0.1, 51.5], [-30, 55], [-74, 40.7]], null, 5), 0.02, 0, true);
    mover(jet(), route([[103.8, 1.3], [80, 20], [55, 25], [6, 46]], null, 5.5), 0.015, 0.4, true);
    mover(jet(), route([[-122, 37.5], [-100, 45], [-74, 40.7]], null, 5.2), 0.02, 0.7, true);
  }
  return ups;
}
