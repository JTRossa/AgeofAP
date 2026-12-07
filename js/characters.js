// Blocky LEGO/Roblox-style characters built from simple shapes.
import * as THREE from 'three';

const SKIN = 0xf2c230; // classic toy yellow
const matCache = new Map();
export function mat(color, opts = {}) {
  const key = color + JSON.stringify(opts);
  if (!matCache.has(key)) {
    matCache.set(key, new THREE.MeshStandardMaterial({ color, roughness: 0.45, metalness: 0.0, ...opts }));
  }
  return matCache.get(key);
}

function faceTexture(kind = 'smile', skin = SKIN, lashes = false) {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = '#' + skin.toString(16).padStart(6, '0');
  g.fillRect(0, 0, 512, 128);
  g.fillStyle = '#1b1b1b';
  // eyes
  g.beginPath(); g.ellipse(232, 52, 9, 12, 0, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.ellipse(280, 52, 9, 12, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#fff';
  g.beginPath(); g.arc(234, 48, 3, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.arc(282, 48, 3, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#1b1b1b'; g.lineWidth = 6; g.lineCap = 'round';
  if (lashes) {
    g.lineWidth = 4; g.beginPath();
    for (const ex of [232, 280]) { g.moveTo(ex - 8, 42); g.lineTo(ex - 15, 33); g.moveTo(ex + 8, 42); g.lineTo(ex + 15, 33); }
    g.stroke(); g.lineWidth = 6;
    g.fillStyle = 'rgba(214,90,100,0.35)'; g.beginPath(); g.arc(210, 74, 11, 0, Math.PI * 2); g.arc(302, 74, 11, 0, Math.PI * 2); g.fill();
  }
  g.beginPath();
  if (kind === 'worried') {
    g.moveTo(236, 92); g.quadraticCurveTo(256, 80, 276, 92);
    g.moveTo(220, 34); g.lineTo(240, 40); g.moveTo(292, 34); g.lineTo(272, 40);
  } else if (kind === 'grin') {
    g.moveTo(228, 80); g.quadraticCurveTo(256, 108, 284, 80); g.closePath();
    g.stroke(); g.fillStyle = '#fff'; g.fill();
  } else if (kind === 'stern') {
    g.moveTo(238, 88); g.lineTo(274, 88);
    g.moveTo(220, 36); g.lineTo(242, 42); g.moveTo(292, 36); g.lineTo(270, 42);
  } else if (kind === 'beard') {
    g.moveTo(236, 82); g.quadraticCurveTo(256, 94, 276, 82);
    g.stroke(); g.beginPath();
    g.fillStyle = '#2b2b2b';
    g.moveTo(240, 96); g.lineTo(256, 126); g.lineTo(272, 96); g.closePath(); g.fill();
  } else if (kind === 'goggles') {
    g.moveTo(236, 84); g.quadraticCurveTo(256, 100, 276, 84);
  } else {
    g.moveTo(236, 82); g.quadraticCurveTo(256, 98, 276, 82);
  }
  g.stroke();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function taperedTorso() {
  const geo = new THREE.BoxGeometry(0.52, 0.5, 0.28, 1, 1, 1);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    if (p.getY(i) > 0) p.setX(i, p.getX(i) * 0.74);
  }
  geo.computeVertexNormals();
  return geo;
}

const G = {
  leg: new THREE.BoxGeometry(0.24, 0.46, 0.3),
  hip: new THREE.BoxGeometry(0.5, 0.1, 0.3),
  torso: taperedTorso(),
  arm: new THREE.BoxGeometry(0.14, 0.38, 0.16),
  hand: new THREE.CylinderGeometry(0.06, 0.06, 0.1, 10),
  neck: new THREE.CylinderGeometry(0.08, 0.08, 0.06, 10),
  head: new THREE.CylinderGeometry(0.17, 0.17, 0.3, 24, 1, false, Math.PI),
  headCap: new THREE.CylinderGeometry(0.17, 0.17, 0.3, 24),
  stud: new THREE.CylinderGeometry(0.09, 0.09, 0.07, 16),
};

/**
 * opts: { shirt, pants, face, hat: 'none'|'scholar'|'futou'|'conical'|'traveller'|'turban'|'bun'|'hood',
 *         hatColor, belt, robe:boolean }
 */
export function makeFigure(opts = {}) {
  const o = Object.assign({ shirt: 0x2e6fb5, pants: 0x333a44, face: 'smile', hat: 'none', hatColor: 0x222222, robe: false, belt: null, skin: SKIN, hair: null, hairColor: 0x2b1a10, lashes: false }, opts);
  const SK = o.skin;
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);

  const legL = new THREE.Group(); legL.position.set(-0.13, 0.5, 0);
  const legR = new THREE.Group(); legR.position.set(0.13, 0.5, 0);
  const lm = new THREE.Mesh(G.leg, mat(o.robe ? o.shirt : o.pants)); lm.position.y = -0.24;
  const rm = lm.clone();
  legL.add(lm); legR.add(rm);
  body.add(legL, legR);

  const hip = new THREE.Mesh(G.hip, mat(o.pants)); hip.position.y = 0.53; body.add(hip);

  const torso = new THREE.Mesh(G.torso, mat(o.shirt)); torso.position.y = 0.83; body.add(torso);
  if (o.belt) {
    const belt = new THREE.Mesh(new THREE.BoxGeometry(0.53, 0.06, 0.29), mat(o.belt));
    belt.position.y = 0.62; body.add(belt);
  }
  if (o.robe) {
    // long robe panel over the legs
    const skirt = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.42, 0.32), mat(o.shirt));
    skirt.position.y = 0.3; body.add(skirt);
  }

  const armL = new THREE.Group(); armL.position.set(-0.3, 1.02, 0); armL.rotation.z = 0.12;
  const armR = new THREE.Group(); armR.position.set(0.3, 1.02, 0); armR.rotation.z = -0.12;
  for (const a of [armL, armR]) {
    const am = new THREE.Mesh(G.arm, mat(o.shirt)); am.position.y = -0.17; a.add(am);
    const hd = new THREE.Mesh(G.hand, mat(SK)); hd.position.y = -0.4; a.add(hd);
  }
  body.add(armL, armR);

  const neck = new THREE.Mesh(G.neck, mat(SK)); neck.position.y = 1.11; body.add(neck);
  const headGroup = new THREE.Group(); headGroup.position.y = 1.29;
  const faceMat = new THREE.MeshStandardMaterial({ map: faceTexture(o.face, SK, o.lashes), roughness: 0.4 });
  const head = new THREE.Mesh(G.head, faceMat);
  const capTop = new THREE.Mesh(new THREE.CircleGeometry(0.17, 24), mat(SK));
  capTop.rotation.x = -Math.PI / 2; capTop.position.y = 0.15;
  const capBot = capTop.clone(); capBot.rotation.x = Math.PI / 2; capBot.position.y = -0.15;
  headGroup.add(head, capTop, capBot);
  addHair(headGroup, o);
  addHat(headGroup, o);
  body.add(headGroup);

  root.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = false; } });
  root.userData = { legL, legR, armL, armR, headGroup, body, faceMat, walkT: 0 };
  return root;
}

// Hair, drawn under any hat. Styles: short, long, ponytail, braids, bun, spiky, bald
function addHair(h, o) {
  if (!o.hair || o.hair === 'bald') return;
  const c = mat(o.hairColor);
  const hatted = o.hat && o.hat !== 'none';
  if (!hatted) {
    if (o.hair === 'spiky') {
      const hair = new THREE.Mesh(new THREE.CylinderGeometry(0.185, 0.185, 0.1, 20), c); hair.position.y = 0.17; h.add(hair);
      for (let i = 0; i < 5; i++) { const s = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.14, 6), c); s.position.set(-0.12 + i * 0.06, 0.26, -0.02); s.rotation.z = (i - 2) * 0.2; h.add(s); }
      return;
    }
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.185, 0.185, 0.11, 20), c); cap.position.y = 0.175; h.add(cap);
    const fringe = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.07, 0.05), c); fringe.position.set(0.03, 0.13, 0.16); fringe.rotation.z = -0.15; h.add(fringe);
    if (o.hair === 'bun') { const bun = new THREE.Mesh(new THREE.SphereGeometry(0.1, 14, 10), c); bun.position.y = 0.29; h.add(bun); }
  }
  if (o.hair === 'long') {
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.5, 0.08), c); back.position.set(0, -0.06, -0.15); h.add(back);
    for (const x of [-0.17, 0.17]) { const side = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.34, 0.16), c); side.position.set(x, 0.02, -0.04); h.add(side); }
  } else if (o.hair === 'ponytail') {
    const tie = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), c); tie.position.set(0, 0.15, -0.2); h.add(tie);
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.36, 0.08), c); tail.position.set(0, -0.06, -0.24); tail.rotation.x = 0.2; h.add(tail);
  } else if (o.hair === 'braids') {
    for (const x of [-0.19, 0.19]) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.5, 0.07), c); b.position.set(x, -0.14, -0.02); h.add(b); const t = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), c); t.position.set(x, -0.4, -0.02); h.add(t); }
  }
}

function addHat(h, o) {
  const c = mat(o.hatColor);
  if (o.hat === 'none') {
    if (!o.hair || o.hair === 'bald') { const s = new THREE.Mesh(G.stud, mat(o.skin)); s.position.y = 0.18; h.add(s); }
  } else if (o.hat === 'crown') {
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.08, 20), c); band.position.y = 0.17; h.add(band);
    const sp = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.42, 12), c); sp.position.y = 0.41; h.add(sp);
    for (let i = 0; i < 3; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.11 - i * 0.03, 0.015, 6, 16), c); r.rotation.x = Math.PI / 2; r.position.y = 0.26 + i * 0.09; h.add(r); }
  } else if (o.hat === 'veil') {
    const hood = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.6), c); hood.position.y = 0.05; h.add(hood);
    const drape = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.5, 0.05), c); drape.position.set(0, -0.1, -0.2); h.add(drape);
  } else if (o.hat === 'cap') {
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.12, 20), c); cap.position.y = 0.19; h.add(cap);
  } else if (o.hat === 'headwrap') {
    const t = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.185, 0.24, 20), c); t.position.y = 0.24; h.add(t);
    const k = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 8), c); k.position.set(0.06, 0.38, 0.06); h.add(k);
  } else if (o.hat === 'scholar') {
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.14, 0.36), c); cap.position.y = 0.2; h.add(cap);
    const flap = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.2, 0.04), c); flap.position.set(0, 0.12, -0.19); flap.rotation.x = 0.3; h.add(flap);
  } else if (o.hat === 'tall') {
    // Janissary börk: a tall felt cylinder with a flap falling down the back (also an Orthodox priest's hat)
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.62, 14), c); cyl.position.y = 0.36; h.add(cyl);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.1, 14), c); band.position.y = 0.08; h.add(band);
    const flap = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.5, 0.05), c); flap.position.set(0, 0.42, -0.24); flap.rotation.x = -0.35; h.add(flap);
  } else if (o.hat === 'futou') {
    // Song official's hat with long horizontal "wings"
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.22, 0.36), c); cap.position.y = 0.22; h.add(cap);
    const wing = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.03, 0.06), c); wing.position.set(0, 0.2, -0.16); h.add(wing);
  } else if (o.hat === 'conical') {
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.24, 20), c); cone.position.y = 0.26; h.add(cone);
  } else if (o.hat === 'traveller') {
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.03, 20), c); brim.position.y = 0.16; h.add(brim);
    const top = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.2, 0.18, 20), c); top.position.y = 0.26; h.add(top);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.205, 0.205, 0.05, 20), mat(0xc8973a, { metalness: 0.6, roughness: 0.3 })); band.position.y = 0.2; h.add(band);
    // goggles on the hat
    for (const x of [-0.07, 0.07]) {
      const g = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.018, 8, 16), mat(0xc8973a, { metalness: 0.7, roughness: 0.25 }));
      g.position.set(x, 0.21, 0.2); h.add(g);
      const lens = new THREE.Mesh(new THREE.CircleGeometry(0.045, 16), mat(0x7fd3e6, { metalness: 0.2, roughness: 0.05 }));
      lens.position.set(x, 0.21, 0.205); h.add(lens);
    }
  } else if (o.hat === 'turban') {
    const t = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.08, 10, 20), c); t.rotation.x = Math.PI / 2; t.position.y = 0.17; h.add(t);
    const d = new THREE.Mesh(new THREE.SphereGeometry(0.15, 16, 10), c); d.position.y = 0.22; d.scale.y = 0.7; h.add(d);
  } else if (o.hat === 'bun') {
    const hair = new THREE.Mesh(new THREE.CylinderGeometry(0.185, 0.185, 0.18, 20), c); hair.position.set(0, 0.08, -0.02); h.add(hair);
    const front = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.06, 20), c); front.position.y = 0.18; h.add(front);
    const bun = new THREE.Mesh(new THREE.SphereGeometry(0.1, 14, 10), c); bun.position.y = 0.28; h.add(bun);
    const pin = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.02, 0.02), mat(0xc8973a, { metalness: 0.6 })); pin.position.y = 0.29; h.add(pin);
  } else if (o.hat === 'hood') {
    const hood = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.6), c); hood.position.y = 0.05; h.add(hood);
  } else if (o.hat === 'spiky') {
    const hair = new THREE.Mesh(new THREE.CylinderGeometry(0.185, 0.185, 0.1, 20), c); hair.position.y = 0.17; h.add(hair);
    for (let i = 0; i < 5; i++) {
      const s = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.14, 6), c);
      s.position.set(-0.12 + i * 0.06, 0.26, -0.02); s.rotation.z = (i - 2) * 0.2; h.add(s);
    }
  }
}

export function animateFigure(fig, dt, moving, speed = 1) {
  const u = fig.userData;
  if (moving) {
    u.walkT += dt * 9 * speed;
    const s = Math.sin(u.walkT) * 0.6;
    u.legL.rotation.x = s; u.legR.rotation.x = -s;
    u.armL.rotation.x = -s * 0.8; u.armR.rotation.x = s * 0.8;
    u.body.position.y = Math.abs(Math.cos(u.walkT)) * 0.04;
  } else {
    u.walkT += dt * 2;
    const k = Math.min(1, dt * 10);
    u.legL.rotation.x *= 1 - k; u.legR.rotation.x *= 1 - k;
    u.armL.rotation.x = u.armL.rotation.x * (1 - k) + Math.sin(u.walkT) * 0.04 * k;
    u.armR.rotation.x = u.armR.rotation.x * (1 - k) - Math.sin(u.walkT) * 0.04 * k;
    u.body.position.y *= 1 - k;
  }
}

// Floating label sprite (name or ! / ? marker)
export function makeLabel(text, { bg = 'rgba(40,24,10,0.85)', color = '#fff4d6', size = 40, marker = false, font = 'Georgia, serif' } = {}) {
  const c = document.createElement('canvas');
  const g = c.getContext('2d');
  g.font = `bold ${size}px ${font}`;
  const w = Math.ceil(g.measureText(text).width) + (marker ? 30 : 40);
  c.width = marker ? 96 : w; c.height = marker ? 96 : size + 26;
  g.font = `bold ${size}px ${font}`;
  if (marker) {
    g.fillStyle = bg; g.beginPath(); g.arc(48, 48, 40, 0, Math.PI * 2); g.fill();
    g.lineWidth = 6; g.strokeStyle = '#3a2510'; g.stroke();
    g.fillStyle = color; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 48, 52);
  } else {
    g.fillStyle = bg;
    const r = 14;
    g.beginPath(); g.roundRect(0, 0, c.width, c.height, r); g.fill();
    g.fillStyle = color; g.textBaseline = 'middle'; g.textAlign = 'center';
    g.fillText(text, c.width / 2, c.height / 2 + 2);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true }));
  const scale = marker ? 0.8 : 0.0075;
  if (marker) s.scale.set(scale, scale, 1); else s.scale.set(c.width * scale, c.height * scale, 1);
  s.renderOrder = 10;
  return s;
}

// Astro: a floating brass astrolabe companion
export function makeAstro() {
  const g = new THREE.Group();
  const brass = mat(0xc8973a, { metalness: 0.8, roughness: 0.25 });
  const dark = mat(0x5a3a12, { metalness: 0.5, roughness: 0.4 });
  const outer = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.035, 10, 40), brass);
  const inner = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.025, 10, 32), brass);
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.02, 32), mat(0x2e4a5e, { metalness: 0.4, roughness: 0.3 }));
  disc.rotation.x = Math.PI / 2;
  const bar = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.03, 0.03), dark);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.02, 8, 16), brass); ring.position.y = 0.33;
  // eyes on the disc
  const eyeM = mat(0xfff4d6, { emissive: 0xfff4d6, emissiveIntensity: 0.6 });
  const e1 = new THREE.Mesh(new THREE.SphereGeometry(0.03, 10, 8), eyeM); e1.position.set(-0.06, 0.04, 0.02);
  const e2 = e1.clone(); e2.position.x = 0.06;
  const face = new THREE.Group(); face.add(disc, e1, e2, bar);
  g.add(outer, inner, face, ring);
  const glow = new THREE.PointLight(0xffcf7a, 0.6, 2.5); g.add(glow);
  g.userData = { outer, inner, face };
  g.traverse(m => { if (m.isMesh) m.castShadow = true; });
  return g;
}

// Render a portrait image of a figure (data URL) for dialogue boxes
let portraitRenderer = null;
export function portraitOf(fig, bg = '#e9d6a8', full = false) {
  try {
    if (!portraitRenderer) {
      portraitRenderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true, alpha: true });
      portraitRenderer.setSize(256, 256);
      portraitRenderer.outputColorSpace = THREE.SRGBColorSpace;
    }
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(bg);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x8a6a3a, 1.6));
    const d = new THREE.DirectionalLight(0xffffff, 1.6); d.position.set(1, 2, 3); scene.add(d);
    const clone = fig.clone(true);
    clone.position.set(0, 0, 0); clone.rotation.set(0, 0.25, 0);
    scene.add(clone);
    const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 20);
    if (full) { cam.position.set(0.5, 1.0, 3.6); cam.lookAt(0, 0.78, 0); } else { cam.position.set(0.25, 1.25, 1.9); cam.lookAt(0, 1.12, 0); }
    portraitRenderer.render(scene, cam);
    return portraitRenderer.domElement.toDataURL('image/png');
  } catch (e) {
    return '';
  }
}

// ---------- Traveller look and period outfits ----------
export const SKINS = [0xf2c230, 0xf6d7b8, 0xe8b98f, 0xc68a5e, 0x8d5a3b, 0x5e3a24];
export const HAIR_STYLES = [['short', 'Short'], ['long', 'Long'], ['ponytail', 'Ponytail'], ['braids', 'Braids'], ['bun', 'Bun'], ['spiky', 'Spiky'], ['bald', 'Bald']];
export const HAIR_COLORS = [0x1b1410, 0x3b2414, 0x6b4423, 0xa8742a, 0xd9b45a, 0x8a2a1a];
export const COATS = [0x2e6fb5, 0xa8281c, 0x2f8a4a, 0x7a3a8a, 0xe67e22, 0x1b1b1b, 0xf1c40f, 0x16a2b8];
export const TRAVELLER = { id: 'traveller', name: 'Traveller\'s coat', note: 'Your own clothes from the future. Everyone will stare.' };
// Accepts old (v1) looks too: { shirt, hat, hatColor }
export function normalizeLook(l = {}) {
  if (l.v === 2) return l;
  const hair = l.hat === 'spiky' ? 'spiky' : l.hat === 'bun' ? 'bun' : l.hat === 'none' ? 'bald' : 'short';
  return { v: 2, body: 'boy', skin: SKINS[0], hair, hairColor: 0x2b1a10, coat: l.shirt || COATS[0], lower: 'trousers', hat: l.hat === 'traveller' ? 'traveller' : l.hat === 'hood' ? 'hood' : 'none' };
}
// Build makeFigure options from the traveller's look and an outfit ({ boy:{}, girl:{} } or null for the traveller's coat)
export function dress(look, outfit = null) {
  const L = normalizeLook(look);
  const base = { skin: L.skin, hair: L.hair, hairColor: L.hairColor, face: 'smile', lashes: L.body === 'girl' };
  if (!outfit || outfit.id === 'traveller') {
    return { ...base, shirt: L.coat, pants: 0x3a3a44, belt: 0x6b4423, robe: L.lower === 'skirt', hat: L.hat, hatColor: L.hat === 'hood' ? 0x5a3a1a : 0x6b4423 };
  }
  const o = outfit[L.body] || outfit.boy;
  const sk = v => v === 'skin' ? L.skin : v;
  return { ...base, shirt: sk(o.shirt), pants: sk(o.pants), belt: o.belt || null, robe: !!o.robe, hat: o.hat || 'none', hatColor: o.hatColor || 0x222222, hair: o.hair || base.hair };
}
