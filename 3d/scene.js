// Ibrahim's island: a low-poly cartoon island where every project is a little place with a character who talks.
// Drag to look around, tap a place to visit it. The normal site stays the main page.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const C = {
  sky: 0xBDE9F7, sea: 0x2FB5D6, sand: 0xF1D59B, sandD: 0xDDBB79, grass: 0x86C95C, grassL: 0x9AD66A, grassD: 0x6DB04E,
  dirt: 0x9A6B43, rock: 0xA3A8AD, trunk: 0x8B5A33, leaf: 0x3F9F4A, leafD: 0x2E8040, white: 0xFFFFFF, cream: 0xFFF3DD,
  ink: 0x1E1E24, ink2: 0x3A3A44, red: 0xE5483B, blue: 0x2F6FE0, blueD: 0x1D3E8F, yellow: 0xF6C631, green: 0x4CC27A,
  purple: 0x9B6BE0, pink: 0xE0336E, plum: 0x55287D, water: 0x39B9E6, stone: 0xD8CFC0,
};

// Every place on the island. "lines" are what its character says when you tap it.
const SPOTS = [
  { id: 'masar', name: 'Masar', kind: 'graduation planner', at: [0, -12.8], accent: '#E5483B', href: '../masar/', open: 'Open Masar', shot: 'masar',
    text: 'Paste your study plan and transcript, and Masar plans every semester until you graduate, then builds a timetable with no clashes.',
    lines: ["No, you can't take Calculus II before Calculus I. I checked.", 'Eight semesters, zero clashes. You are welcome.', 'Prerequisites first. I don’t make the rules. Okay, I do.', 'Almost at the top! Just one more elective.'] },
  { id: 'marsad', name: 'Marsad', kind: 'data analysis', at: [-14.8, -4], accent: '#2F6FE0', href: '../marsad/', open: 'Open Marsad', shot: 'marsad',
    text: "Give it a spreadsheet and it tells you what's inside: trends, problems and answers to your questions.",
    lines: ['I see a trend! …Oh. It’s a smudge on the lens.', 'Your spreadsheet has 3 empty cells. I noticed.', 'Ask me anything. In plain English, please.', 'Sales went up. I made a chart about it. Of course I did.'] },
  { id: 'tabur', name: 'Tabur', kind: 'queue simulator', at: [12.2, -9.5], accent: '#F6C631', href: '../tabur/', open: 'Open Tabur', shot: 'tabur',
    text: 'How many staff does a service centre need so nobody waits an hour? Tabur plays out a whole day and shows you.',
    lines: ['Now serving number 47. We are on number 12.', 'The one at the back fell asleep. Tabur saw that coming.', 'One more staff member and everyone goes home happy.', 'I have been in this queue since Tuesday.'] },
  { id: 'himma', name: 'Himma', kind: 'Instagram automation', at: [-6, -4.7], accent: '#2F6FE0', href: '../himma/', open: 'How it works', shot: 'himma',
    text: 'An Instagram page that prepares its own posts and sends them to me to approve each day.',
    lines: ['Today’s Reel is ready. Waiting for a human to say yes.', 'I make the posts. Ibrahim approves them. Teamwork.', 'Posted on time. Every day. I never sleep. I’m a phone.'] },
  { id: 'postpal', name: 'Postpal', kind: 'AI agent', at: [6, -2], accent: '#E0336E', href: '../postpal/', open: 'See it work', shot: 'postpal',
    text: "An AI helper a shop owner just chats with in Telegram: it plans and writes the week's Instagram posts, makes the pictures, and posts only what the owner approves.",
    lines: ['I planned your week, wrote it and drew it. Now press ✅. Please?', 'I never post without your ✅. I’m polite like that.', '*taps foot* Still waiting for that ✅…'] },
  { id: 'sijill', name: 'Sijill', kind: 'database engine', at: [-10, 5.4], accent: '#1E1E24', href: '../sql/', open: 'Open the SQL workbench', shot: 'sql',
    text: 'A database I wrote from scratch. Ask it a question in SQL and it finds the fastest way to answer.',
    lines: ['SELECT * FROM jokes WHERE funny = 1; — 0 rows.', 'I wrote my own query planner. Yes, I’m showing off.', '73 tests passed. I’m thrilled. Can’t you tell?'] },
  { id: 'reachbook', name: 'Reachbook', kind: 'outreach CRM', at: [14.8, 2], accent: '#E5483B', href: '../crm/', open: 'Open Reachbook', shot: 'crm',
    text: 'Screens creators, finds the brands that already sponsor them, and drafts the pitch email.',
    lines: ['Dear brand, have you met this creator?', 'Another pitch email? Coming right up.', 'I already know who sponsors them. I did my homework.'] },
  { id: 'expiry', name: 'Expiry Keeper', kind: 'renewal tracker', at: [-2, 10.8], accent: '#F6C631', href: '../expiry/', open: 'Open Expiry Keeper', shot: 'expiry',
    text: 'Every family renewal date in one place: IDs, visas, passports and car papers, with reminders on your phone.',
    lines: ['RING RING! Your visa expires in 30 days!', 'I am an alarm clock. Ringing is my whole personality.', 'Passport renewed? Good. I’ll be quiet. For now.'] },
  { id: 'chess', name: 'Chess', kind: 'game', game: true, at: [6, 11.5], accent: '#1E1E24', href: '../chess/', open: 'Play chess', shot: 'chess',
    text: 'Every rule of chess, and a computer opponent that thinks several moves ahead.',
    lines: ['Check. Sorry. Not sorry.', 'I thought six moves ahead. You thought about lunch.', 'Wanna play? I go easy. Mostly.'] },
  { id: 'xo', name: 'XO', kind: 'game', game: true, at: [12.8, 9.5], accent: '#E5483B', href: '../xo/', open: 'Play XO', shot: 'xo',
    text: 'Each player keeps only three marks, so the board never fills and someone has to slip.',
    lines: ['I only keep three marks. It’s a lifestyle.', 'The board never fills up. Someone always slips.', 'O wins. I’m O. Coincidence.'] },
  { id: 'falaj', name: 'Falaj', kind: 'game', game: true, at: [-13.5, 12], accent: '#39B9E6', href: '../falaj/', open: 'Play Falaj', shot: 'falaj',
    text: 'Turn the channel stones until water reaches every palm, after the old aflaj of Al Ain.',
    lines: ['Turn the stones! The palms are thirsty!', 'I am a drop of water. I go where the channel goes.', 'Every palm gets a drink. That’s the rule.'] },
];

const $ = (id) => document.getElementById(id);
const canvas = $('scene'), stage = $('stage'), labelsEl = $('labels'), card = $('card'), bubble = $('bubble');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const phone = () => stage.clientWidth < 700;

function webglOk() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; }
}
if (!webglOk()) { $('fallback').hidden = false; throw new Error('No WebGL'); }
try { await document.fonts.load('800 40px Outfit'); } catch { /* signs fall back to the system font */ }

// ---------- renderer, scene, light ----------
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.shadowMap.autoUpdate = false;
renderer.shadowMap.needsUpdate = true;
const scene = new THREE.Scene();
scene.background = new THREE.Color(C.sky);
scene.fog = new THREE.Fog(C.sky, 75, 160);
const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 300);

scene.add(new THREE.HemisphereLight(0xffffff, 0x8fb7c9, 1.5));
const sun = new THREE.DirectionalLight(0xfff2dc, 2.4);
sun.position.set(-20, 36, 22);
sun.castShadow = true;
const sm = 2048;
sun.shadow.mapSize.set(sm, sm);
Object.assign(sun.shadow.camera, { left: -29, right: 29, top: 29, bottom: -29, near: 1, far: 110 });
sun.shadow.bias = -0.0006;
sun.shadow.normalBias = 0.02;
scene.add(sun);

// ---------- small building blocks ----------
let seed = 11;
const rnd = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const mats = new Map();
const M = (color) => { if (!mats.has(color)) mats.set(color, new THREE.MeshStandardMaterial({ color, flatShading: true, roughness: 0.9, metalness: 0 })); return mats.get(color); };
const glow = (color, k = 0.7) => new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: k, flatShading: true });
function mesh(geo, mat, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geo, typeof mat === 'number' ? M(mat) : mat);
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; return m;
}
const box = (w, h, d, c, x, y, z) => mesh(new THREE.BoxGeometry(w, h, d), c, x, y, z);
const cyl = (rt, rb, h, s, c, x, y, z) => mesh(new THREE.CylinderGeometry(rt, rb, h, s), c, x, y, z);
const cone = (r, h, s, c, x, y, z) => mesh(new THREE.ConeGeometry(r, h, s), c, x, y, z);
const ball = (r, c, x, y, z, d = 0) => mesh(new THREE.IcosahedronGeometry(r, d), c, x, y, z);
const group = (...kids) => { const g = new THREE.Group(); kids.forEach((k) => g.add(k)); return g; };
const at = (o, x, y, z, ry = 0) => { o.position.set(x, y, z); o.rotation.y = ry; return o; };

// eyes that follow the pointer, and blink
const eyes = [];
function face(parent, { y, z, spread = 0.18, size = 0.14, mouth = true, sleepy = false }) {
  for (const s of [-1, 1]) {
    const eye = new THREE.Group();
    eye.position.set(s * spread, y, z);
    const white = new THREE.Mesh(new THREE.SphereGeometry(size, 10, 8), M(C.white));
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(size * 0.52, 8, 6), M(0x111111));
    pupil.position.z = size * 0.6;
    eye.add(white, pupil);
    parent.add(eye);
    eyes.push({ eye, sleepy, next: 1 + rnd() * 5 });
  }
  if (mouth) {
    const m = new THREE.Mesh(new THREE.TorusGeometry(size * 0.75, size * 0.17, 4, 10, Math.PI), M(0x111111));
    m.position.set(0, y - size * 1.55, z - size * 0.15);
    m.rotation.z = Math.PI;
    parent.add(m);
  }
}
// a round little person
function blob(color, r = 0.5, opts = {}) {
  const g = new THREE.Group();
  const body = mesh(new THREE.IcosahedronGeometry(r, 1), color, 0, r * 1.1, 0);
  body.scale.y = 1.12;
  g.add(body);
  face(g, { y: r * 1.3, z: r * 0.86, spread: r * 0.36, size: r * 0.27, ...opts });
  for (const s of [-1, 1]) g.add(box(r * 0.34, r * 0.2, r * 0.5, C.ink, s * r * 0.36, r * 0.1, r * 0.12));
  return g;
}
// a sign with words on it, drawn on a canvas
function textCanvas(text, w, h, bg, fg) {
  const c = document.createElement('canvas');
  c.width = 1024; c.height = Math.round((1024 * h) / w);
  const g = c.getContext('2d');
  g.fillStyle = bg; g.fillRect(0, 0, c.width, c.height);
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  let size = c.height * 0.56;
  do { g.font = `800 ${size}px Outfit, "Segoe UI Emoji", sans-serif`; size -= 2; } while (g.measureText(text).width > c.width * 0.88);
  g.fillText(text, c.width / 2, c.height / 2 + size * 0.04);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}
function sign(text, { w = 2, h = 0.6, post = 1.1, bg = '#FFF3DD', fg = '#1E1E24' } = {}) {
  const wood = M(C.trunk);
  const front = new THREE.MeshLambertMaterial({ map: textCanvas(text, w, h, bg, fg) });
  const board = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.08), [wood, wood, wood, wood, front, wood]);
  board.position.y = post + h / 2; board.castShadow = true;
  const g = group(board);
  if (post) { g.add(cyl(0.06, 0.07, post, 5, C.trunk, -w * 0.3, post / 2, -0.06)); g.add(cyl(0.06, 0.07, post, 5, C.trunk, w * 0.3, post / 2, -0.06)); }
  return g;
}
function textSprite(text, color = '#1E1E24') {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d'); g.fillStyle = color; g.font = '900 96px Outfit, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 64, 70);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false }));
}
// merge every mesh under root into one mesh per colour, keeping root where it is (far fewer things to draw)
const _inv = new THREE.Matrix4(), _m = new THREE.Matrix4();
function mergeStill(root, shadows = true) {
  root.updateMatrixWorld(true); _inv.copy(root.matrixWorld).invert();
  const byMat = new Map();
  root.traverse((o) => {
    if (!o.isMesh) return;
    let g = o.geometry.clone().applyMatrix4(_m.multiplyMatrices(_inv, o.matrixWorld));
    if (g.index) g = g.toNonIndexed();
    for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
    if (!byMat.has(o.material)) byMat.set(o.material, []);
    byMat.get(o.material).push(g);
  });
  root.clear();
  byMat.forEach((list, mat) => { const m = new THREE.Mesh(mergeGeometries(list), mat); m.castShadow = shadows; m.receiveShadow = true; root.add(m); });
  return root;
}
const swayers = [];
function palm(h = 3.2, lean = 0.25) {
  const g = new THREE.Group(); let x = 0;
  for (let i = 0; i < 5; i++) { const seg = cyl(0.15 - i * 0.01, 0.2 - i * 0.01, h / 5 + 0.05, 6, C.trunk, x, (h / 5) * (i + 0.5), 0); seg.rotation.z = -lean * 0.4; g.add(seg); x += lean * 0.18 * (i + 1) * 0.5; }
  const crown = new THREE.Group(); crown.position.set(x, h, 0);
  for (let i = 0; i < 7; i++) {
    const pivot = new THREE.Group(); pivot.rotation.y = (i / 7) * Math.PI * 2 + rnd() * 0.3;
    const leaf = box(0.38, 0.05, 1.7, i % 2 ? C.leaf : C.leafD, 0, 0, 0.8);
    const tilt = new THREE.Group(); tilt.rotation.x = 0.45 + rnd() * 0.25; tilt.add(leaf); pivot.add(tilt); crown.add(pivot);
  }
  crown.add(ball(0.14, C.trunk, 0.12, -0.12, 0.08), ball(0.14, C.trunk, -0.1, -0.14, -0.06));
  mergeStill(g); mergeStill(crown);
  g.add(crown); swayers.push({ o: crown, p: rnd() * 6 }); g.userData.sways = true;
  return g;
}
function pine(h = 2.2) {
  const g = group(cyl(0.12, 0.16, 0.6, 5, C.trunk, 0, 0.3, 0));
  for (let i = 0; i < 3; i++) g.add(cone(0.95 - i * 0.25, h * 0.45, 6, i % 2 ? C.leaf : C.leafD, 0, 0.7 + i * h * 0.24, 0));
  return g;
}
function bush() { const g = new THREE.Group(); const n = 2 + Math.floor(rnd() * 3); for (let i = 0; i < n; i++) g.add(ball(0.35 + rnd() * 0.25, rnd() < 0.5 ? C.leaf : C.grassD, (rnd() - 0.5) * 0.7, 0.3, (rnd() - 0.5) * 0.7, 1)); return g; }
const PETALS = [C.red, C.yellow, C.white, C.pink, C.purple];
function flowers() {
  const g = new THREE.Group(), c = PETALS[Math.floor(rnd() * PETALS.length)];
  for (let i = 0; i < 6; i++) { const x = (rnd() - 0.5) * 1.1, z = (rnd() - 0.5) * 1.1, h = 0.25 + rnd() * 0.2; const st = cyl(0.02, 0.02, h, 3, C.leafD, x, h / 2, z); st.castShadow = false; g.add(st, ball(0.08, c, x, h + 0.04, z)); }
  return g;
}
const rock = (r) => { const m = ball(r, C.rock, 0, r * 0.5, 0); m.scale.set(1, 0.7 + rnd() * 0.4, 1 + rnd() * 0.4); m.rotation.y = rnd() * 3; return m; };

// ---------- the island ----------
function islandShape(r, jag, n = 26) {
  const s = new THREE.Shape();
  for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, rr = r * (1 + (rnd() - 0.5) * jag); const x = Math.cos(a) * rr, y = Math.sin(a) * rr; i ? s.lineTo(x, y) : s.moveTo(x, y); }
  s.closePath(); return s;
}
const land = new THREE.Mesh(new THREE.ExtrudeGeometry(islandShape(21, 0.1, 32), { depth: 2, bevelEnabled: true, bevelThickness: 0.5, bevelSize: 0.7, bevelSegments: 1, curveSegments: 1 }), [M(C.grass), M(C.dirt)]);
land.rotation.x = -Math.PI / 2; land.position.y = -2.5; land.receiveShadow = true; land.castShadow = true;
scene.add(land);
const beach = new THREE.Mesh(new THREE.ExtrudeGeometry(islandShape(24.5, 0.08, 32), { depth: 1.6, bevelEnabled: true, bevelThickness: 0.4, bevelSize: 0.9, bevelSegments: 1, curveSegments: 1 }), [M(C.sand), M(C.sandD)]);
beach.rotation.x = -Math.PI / 2; beach.position.y = -2.0 - 0.55; beach.receiveShadow = true;
scene.add(beach);

const seaGeo = new THREE.PlaneGeometry(220, 220, 40, 40);
const seaBase = seaGeo.attributes.position.array.slice();
const sea = new THREE.Mesh(seaGeo, new THREE.MeshStandardMaterial({ color: C.sea, flatShading: true, roughness: 0.5 }));
sea.rotation.x = -Math.PI / 2; sea.position.y = -1.05;
scene.add(sea);

// the plaza in the middle, with a welcome sign and a flag
scene.add(cyl(3.7, 3.9, 0.12, 14, C.stone, 0, 0.06, 0));
scene.add(at(sign("IBRAHIM'S ISLAND", { w: 3.2, h: 0.7, post: 1.0, bg: '#1E1E24', fg: '#FFFFFF' }), 0, 0, 2.6));
scene.add(cyl(0.06, 0.06, 4.2, 5, C.ink, -2.9, 2.1, -1.9));
const flag = box(1.1, 0.65, 0.04, C.red, -2.32, 3.85, -1.9);
scene.add(flag);

// things that never move go in here, and are merged into a few meshes at the end (much faster to draw)
const decor = new THREE.Group();
scene.add(decor);
// stepping stones from the plaza to every place
const paths = SPOTS.map((s) => { const v = new THREE.Vector2(s.at[0], s.at[1]); return { a: v.clone().setLength(3.95), b: v.clone().sub(v.clone().setLength(2.4)) }; });
paths.forEach(({ a, b }) => {
  const n = Math.floor(a.distanceTo(b) / 1.1);
  for (let i = 0; i <= n; i++) {
    const p = a.clone().lerp(b, i / Math.max(1, n));
    const st = cyl(0.36, 0.4, 0.08, 6, C.stone, p.x + (rnd() - 0.5) * 0.25, 0.04, p.y + (rnd() - 0.5) * 0.25);
    st.rotation.y = rnd(); decor.add(st);
  }
});
const nearPath = (x, z, pad) => {
  const p = new THREE.Vector2(x, z);
  if (p.length() < 4.6) return true;
  if (SPOTS.some((s) => Math.hypot(s.at[0] - x, s.at[1] - z) < (s.game ? 2.4 : 3.6))) return true;
  return paths.some(({ a, b }) => { const ab = b.clone().sub(a), t = THREE.MathUtils.clamp(p.clone().sub(a).dot(ab) / ab.lengthSq(), 0, 1); return a.clone().add(ab.multiplyScalar(t)).distanceTo(p) < pad; });
};
// trees, palms and rocks, kept off the paths and the places
for (let tries = 0, placed = 0; tries < 900 && placed < 60; tries++) {
  const a = rnd() * Math.PI * 2, r = 5 + rnd() * 15, x = Math.cos(a) * r, z = Math.sin(a) * r;
  if (nearPath(x, z, 1.3)) continue;
  const k = rnd(), o = k < 0.3 && z < 10 ? palm(2.6 + rnd() * 1.4, (rnd() - 0.5) * 0.8) : k < 0.5 && z < 12 ? pine(1.8 + rnd()) : k < 0.62 ? rock(0.35 + rnd() * 0.45) : k < 0.8 ? bush() : flowers();
  o.position.set(x, 0, z); o.rotation.y = rnd() * 6; o.scale.multiplyScalar(0.8 + rnd() * 0.4);
  (o.userData.sways ? scene : decor).add(o); placed++;
}
mergeStill(decor); decor.traverse((o) => { o.matrixAutoUpdate = false; o.updateMatrix(); });
// palms on the beach
for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2 + 0.3, r = 22.6; if (Math.sin(a) > 0.45) continue; const p = palm(2.8, 0.6); p.position.set(Math.cos(a) * r, -0.55, Math.sin(a) * r); p.rotation.y = -a + Math.PI / 2; scene.add(p); }
// clouds
const clouds = [];
for (let i = 0; i < 7; i++) {
  const g = new THREE.Group();
  for (let j = 0; j < 4; j++) { const b = ball(1 + rnd() * 0.8, C.white, j * 1.3 - 2, rnd() * 0.5, (rnd() - 0.5) * 1.2); b.castShadow = false; g.add(b); }
  { const a = Math.PI + rnd() * Math.PI, r = 34 + rnd() * 14; g.position.set(Math.cos(a) * r, 11 + rnd() * 6, Math.sin(a) * r - 6); } g.scale.setScalar(0.7 + rnd() * 0.6);
  mergeStill(g, false); clouds.push({ g, v: 0.4 + rnd() * 0.5 }); scene.add(g);
}
// a little boat
const boat = group(box(2.2, 0.5, 0.9, C.red, 0, 0.25, 0), box(1.6, 0.12, 0.7, C.cream, 0, 0.52, 0), cyl(0.04, 0.04, 1.8, 4, C.trunk, 0, 1.4, 0), cone(0.6, 1.3, 3, C.white, 0.35, 1.5, 0));
boat.children[3].rotation.z = -Math.PI / 2;
boat.position.set(21, -1.0, 18); boat.rotation.y = -0.7;
scene.add(boat);

// ---------- the places ----------
const ticks = [];
const tick = (fn) => ticks.push(fn);
const hop = (a, b, k, h) => new THREE.Vector3().lerpVectors(a, b, k).setY(THREE.MathUtils.lerp(a.y, b.y, k) + Math.sin(k * Math.PI) * h);

const BUILD = {
  masar() { // a hill of terraces, one per year, and a student hopping up to the graduation cap
    const g = new THREE.Group(), H = 0.7, sizes = [5, 3.9, 2.8, 1.7];
    sizes.forEach((s, i) => { const t = box(s, H, s, i % 2 ? C.grassD : C.grassL, 0, H * i + H / 2, -0.3 * i); g.add(t); });
    const cap = group(cyl(0.42, 0.5, 0.35, 8, C.ink, 0, 0.17, 0), box(1.3, 0.1, 1.3, C.ink, 0, 0.4, 0), ball(0.08, C.yellow, 0, 0.47, 0), cyl(0.03, 0.03, 0.45, 4, C.yellow, 0.55, 0.22, 0.4));
    cap.children[1].rotation.y = Math.PI / 4; cap.position.set(0, H * 4, -0.9); g.add(cap);
    g.add(at(sign('PREREQS FIRST', { w: 1.9, h: 0.5, post: 0.8 }), -3.2, 0, 2.2, 0.4));
    const kid = blob(C.red, 0.38);
    kid.add(box(0.5, 0.06, 0.5, C.ink, 0, 0.98, 0)); // a tiny cap of its own
    g.add(kid);
    const pts = [new THREE.Vector3(1.0, 0, 3.0), ...sizes.map((s, i) => new THREE.Vector3(i % 2 ? -0.4 : 0.5, H * (i + 1), s / 2 - 0.35 - 0.3 * i))];
    tick((t) => {
      if (reduce) { kid.position.copy(pts[0]); return; }
      const step = 0.85, n = pts.length, cyc = Math.max(0, t) % (step * n), i = Math.min(n - 1, Math.floor(cyc / step)), k = Math.min(1, (cyc % step) / (step * 0.62));
      const a = pts[i], b = pts[(i + 1) % n];
      kid.position.copy(hop(a, b, k, i === n - 1 ? 1.4 : 0.6));
      kid.rotation.y = i === n - 1 ? k * Math.PI * 2 : 0;
    });
    sizes.forEach((sz, i) => g.add(at(sign('YEAR ' + (i + 1), { w: 0.9, h: 0.3, post: 0.3, bg: '#FFFFFF' }), -sz / 2 + 0.6, H * (i + 1), sz / 2 - 0.3 * i - 0.3)));
    g.add(at(bush(), 2.9, 0, 1.6), at(bush(), -2.8, 0, -1.4), at(flowers(), 2.5, 0, 2.8));
    return { g, actor: kid, head: 1.3, label: H * 4 + 1.4 };
  },
  marsad() { // a lighthouse (marsad means observatory) and a scientist looking at a floating chart
    const g = new THREE.Group();
    for (let i = 0; i < 5; i++) { const rb = 1 - i * 0.12; g.add(cyl(rb - 0.12, rb, 0.8, 8, i % 2 ? C.red : C.white, 0, 0.4 + i * 0.8, 0)); }
    g.add(cyl(0.8, 0.8, 0.15, 8, C.ink, 0, 4.07, 0));
    const lamp = mesh(new THREE.IcosahedronGeometry(0.36, 0), glow(C.yellow, 0.9), 0, 4.45, 0); g.add(lamp);
    g.add(cone(0.62, 0.6, 8, C.red, 0, 5.0, 0));
    const beam = new THREE.Mesh(new THREE.ConeGeometry(1.1, 7, 14, 1, true), new THREE.MeshBasicMaterial({ color: 0xFFF2A8, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide }));
    beam.rotation.z = Math.PI / 2; beam.position.x = -3.5; beam.raycast = () => {};
    const pivot = group(beam); pivot.position.y = 4.45; g.add(pivot);
    const bars = new THREE.Group(); [0.6, 1.0, 0.8, 1.5].forEach((h, i) => bars.add(box(0.32, h, 0.32, i === 3 ? C.yellow : C.blue, i * 0.45, h / 2, 0)));
    bars.position.set(2.2, 2.4, 0.4); g.add(bars);
    const sci = blob(C.blue, 0.42); sci.position.set(1.9, 0, 2.1); sci.rotation.y = -0.3;
    const scope = cyl(0.07, 0.12, 0.9, 6, C.ink, 0.3, 1.2, 0.2); scope.rotation.z = -0.9; scope.rotation.x = -0.3; sci.add(scope);
    g.add(sci);
    tick((t) => { pivot.rotation.y = t * 0.8; bars.position.y = 2.4 + Math.sin(t * 1.5) * 0.15; bars.children.forEach((b, i) => { b.scale.y = 1 + Math.sin(t * 2 + i) * 0.12; }); });
    const desk = group(box(1.2, 0.08, 0.6, C.trunk, 0, 0.72, 0), box(0.08, 0.7, 0.5, C.trunk, -0.52, 0.35, 0), box(0.08, 0.7, 0.5, C.trunk, 0.52, 0.35, 0),
      box(0.5, 0.03, 0.34, C.ink, 0, 0.78, 0.05), mesh(new THREE.BoxGeometry(0.5, 0.32, 0.03), glow(C.blue, 0.5), 0, 0.95, -0.12), box(0.1, 0.12, 0.1, C.white, 0.42, 0.82, 0.1));
    desk.position.set(3.4, 0, 1.4); desk.rotation.y = -0.5; g.add(desk);
    return { g, actor: sci, head: 1.4, label: 5.8 };
  },
  tabur() { // a service centre and a queue that never moves
    const g = new THREE.Group();
    g.add(box(2.4, 1.6, 1.8, C.cream, 0, 0.8, 0));
    const roof = cone(2.0, 1.1, 4, C.blue, 0, 2.15, 0); roof.rotation.y = Math.PI / 4; g.add(roof);
    g.add(box(1.0, 0.6, 0.05, C.ink, 0, 0.95, 0.92));
    g.add(at(sign('NOW SERVING 47', { w: 1.9, h: 0.5, post: 0.0, bg: '#1E1E24', fg: '#F6C631' }), 0, 1.75, 0.95));
    const cols = [C.yellow, C.red, C.green, C.purple], q = [];
    cols.forEach((c, i) => { const b = blob(c, 0.34, { sleepy: i === 3 }); b.position.set(0.5 + i * 0.75, 0, 1.6 + i * 0.7); b.rotation.y = Math.PI + 0.6; g.add(b); q.push(b); });
    const zs = [0, 1, 2].map(() => { const s = textSprite('Z', '#1E1E24'); s.scale.setScalar(0.4); g.add(s); return s; });
    tick((t) => {
      q.forEach((b, i) => { b.position.y = Math.abs(Math.sin(t * 3 + i)) * (i === 3 ? 0 : 0.08); });
      q[0].rotation.y = Math.PI + 0.6 + Math.sin(t * 6) * 0.15; // impatient
      zs.forEach((s, i) => { const k = (t * 0.5 + i / 3) % 1; s.position.set(q[3].position.x + 0.3 + k * 0.4, 0.9 + k * 1.2, q[3].position.z); s.material.opacity = 1 - k; s.scale.setScalar(0.25 + k * 0.3); });
    });
    const machine = group(box(0.5, 1.15, 0.4, C.red, 0, 0.58, 0), mesh(new THREE.BoxGeometry(0.34, 0.2, 0.02), glow(C.yellow, 0.7), 0, 0.92, 0.21), box(0.2, 0.04, 0.05, C.white, 0, 0.6, 0.22));
    machine.position.set(-1.7, 0, 1.2); g.add(machine);
    g.add(at(sign('TAKE A NUMBER', { w: 1.3, h: 0.32, post: 0.9, bg: '#F6C631' }), -1.75, 0, 1.75));
    g.add(at(bush(), 1.6, 0, -1.2), at(flowers(), -1.8, 0, -1.3));
    return { g, actor: q[0], head: 1.1, label: 3.1 };
  },
  himma() { // a phone that posts by itself, with hearts floating up
    const g = new THREE.Group();
    const c = document.createElement('canvas'); c.width = 260; c.height = 480;
    const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 260, 480);
    x.fillStyle = '#1E1E24'; x.font = '800 28px Outfit, sans-serif'; x.fillText('himma', 18, 46);
    const tiles = ['#F6C631', '#2F6FE0', '#E5483B', '#4CC27A', '#9B6BE0', '#F6C631', '#E0336E', '#39B9E6', '#2F6FE0', '#E5483B', '#4CC27A', '#F6C631'];
    tiles.forEach((col, i) => { x.fillStyle = col; x.fillRect(14 + (i % 3) * 79, 80 + Math.floor(i / 3) * 96, 74, 90); });
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
    const phoneG = group(box(1.5, 2.8, 0.24, C.ink, 0, 1.75, 0), mesh(new THREE.PlaneGeometry(1.3, 2.4), new THREE.MeshBasicMaterial({ map: tex }), 0, 1.72, 0.125));
    phoneG.add(box(0.9, 0.18, 0.6, C.ink2, 0, 0.09, 0));
    face(phoneG, { y: 3.4, z: 0.05, spread: 0.32, size: 0.2, mouth: false });
    g.add(phoneG);
    const hs = new THREE.Shape(); hs.moveTo(0, -0.3); hs.bezierCurveTo(-0.6, 0.1, -0.3, 0.5, 0, 0.25); hs.bezierCurveTo(0.3, 0.5, 0.6, 0.1, 0, -0.3);
    const hg = new THREE.ExtrudeGeometry(hs, { depth: 0.1, bevelEnabled: false, curveSegments: 4 });
    const hearts = [0, 1, 2, 3].map(() => { const h = mesh(hg, glow(C.red, 0.3)); h.castShadow = false; g.add(h); return h; });
    tick((t) => {
      phoneG.rotation.y = Math.sin(t * 0.7) * 0.15;
      hearts.forEach((h, i) => { const k = (t * 0.35 + i / 4) % 1; h.position.set(0.9 + Math.sin(k * 6 + i) * 0.3, 1.5 + k * 3, 0.4); h.scale.setScalar(0.5 + Math.sin(k * Math.PI) * 0.5); });
    });
    const light = group(cyl(0.025, 0.03, 1.9, 4, C.ink, 0, 0.95, 0), mesh(new THREE.TorusGeometry(0.42, 0.06, 6, 22), glow(0xFFFFFF, 0.9), 0, 2.1, 0));
    light.position.set(-1.5, 0, 1.4); light.rotation.y = 0.6; g.add(light);
    const cam = group(cyl(0.025, 0.03, 1.2, 4, C.ink, 0, 0.6, 0), box(0.42, 0.28, 0.26, C.ink, 0, 1.3, 0), cyl(0.09, 0.11, 0.2, 8, C.ink2, 0, 1.3, 0.2));
    cam.children[2].rotation.x = Math.PI / 2; cam.position.set(1.5, 0, 1.6); cam.rotation.y = -0.6; g.add(cam);
    return { g, actor: phoneG, head: 3.8, label: 4.6 };
  },
  postpal() { // a robot with a sign, tapping its foot until you approve
    const g = new THREE.Group(), bot = new THREE.Group();
    const legL = box(0.22, 0.55, 0.22, C.plum, -0.25, 0.28, 0), legR = box(0.22, 0.55, 0.22, C.plum, 0.25, 0.28, 0);
    bot.add(legL, legR, box(1.1, 1.0, 0.8, C.pink, 0, 1.05, 0), box(1.25, 0.9, 0.9, C.white, 0, 2.0, 0), box(0.98, 0.58, 0.02, C.ink, 0, 2.0, 0.46));
    face(bot, { y: 2.08, z: 0.47, spread: 0.22, size: 0.11 });
    bot.add(cyl(0.03, 0.03, 0.4, 4, C.ink, 0, 2.6, 0));
    const bulb = mesh(new THREE.IcosahedronGeometry(0.1, 0), glow(C.pink, 0.8), 0, 2.85, 0); bot.add(bulb);
    const arm = box(0.18, 0.75, 0.18, C.plum, 0.72, 1.45, 0); arm.rotation.z = 0.5; bot.add(arm, box(0.18, 0.7, 0.18, C.plum, -0.68, 0.9, 0));
    const sg = sign('Press ✅ please', { w: 1.5, h: 0.5, post: 0.9 }); sg.position.set(1.15, 1.2, 0.1); bot.add(sg);
    g.add(bot);
    tick((t) => { legR.rotation.x = Math.max(0, Math.sin(t * 9)) * -0.35; bulb.material.emissiveIntensity = (Math.sin(t * 4) + 1) * 0.6; sg.position.y = 1.2 + Math.abs(Math.sin(t * 2)) * 0.12; });
    const cafe = group(box(2.2, 1.5, 1.5, C.cream, 0, 0.75, 0), box(2.3, 0.12, 1.6, C.plum, 0, 1.56, 0));
    for (let i = 0; i < 6; i++) { const st = box(0.37, 0.05, 0.7, i % 2 ? C.white : C.pink, -0.93 + i * 0.37, 1.3, 1.0); st.rotation.x = 0.35; cafe.add(st); }
    cafe.add(at(sign('SAFFRON & BEAN', { w: 1.8, h: 0.34, post: 0, bg: '#55287D', fg: '#FFFFFF' }), 0, 1.65, 0.6));
    cafe.add(box(0.7, 0.6, 0.05, C.ink2, -0.5, 0.65, 0.76), box(0.55, 0.45, 0.04, C.blue, 0.55, 0.85, 0.76));
    const table = group(cyl(0.4, 0.4, 0.06, 10, C.white, 0, 0.72, 0), cyl(0.05, 0.05, 0.7, 5, C.ink, 0, 0.35, 0), cyl(0.07, 0.06, 0.14, 8, C.pink, 0.12, 0.82, 0), cyl(0.07, 0.06, 0.14, 8, C.white, -0.15, 0.82, 0.1));
    table.position.set(-0.4, 0, 1.6); cafe.add(table);
    cafe.position.set(-2.4, 0, -0.9); g.add(cafe);
    return { g, actor: bot, head: 3.1, label: 3.9 };
  },
  sijill() { // the database itself, with glasses, and rows orbiting it
    const g = new THREE.Group(), db = new THREE.Group();
    for (let i = 0; i < 3; i++) { db.add(cyl(1.15, 1.15, 0.7, 10, i === 1 ? C.ink2 : C.ink, 0, 0.35 + i * 0.82, 0)); db.add(cyl(1.16, 1.16, 0.1, 10, C.yellow, 0, 0.72 + i * 0.82, 0)); }
    face(db, { y: 1.25, z: 1.12, spread: 0.3, size: 0.17 });
    for (const s of [-1, 1]) { const ring = mesh(new THREE.TorusGeometry(0.24, 0.04, 4, 12), C.yellow, s * 0.3, 1.25, 1.2); db.add(ring); }
    g.add(db);
    const rows = new THREE.Group(); [0, 1, 2, 3].forEach((i) => { const r = box(0.55, 0.16, 0.3, i % 2 ? C.yellow : C.white, Math.cos((i / 4) * Math.PI * 2) * 1.7, 0, Math.sin((i / 4) * Math.PI * 2) * 1.7); rows.add(r); });
    rows.position.y = 2.9; g.add(rows);
    g.add(at(sign('SELECT * FROM fun', { w: 1.9, h: 0.45, post: 0.6, bg: '#1E1E24', fg: '#F6C631' }), 2.0, 0, 1.5, -0.4));
    tick((t) => { rows.rotation.y = t * 0.9; db.position.y = Math.abs(Math.sin(t * 1.3)) * 0.06; });
    for (const [x, z] of [[-2.1, -0.6], [-2.85, -0.6]]) {
      const cab = group(box(0.7, 1.4, 0.6, C.ink2, 0, 0.7, 0));
      for (let d = 0; d < 3; d++) cab.add(box(0.6, 0.02, 0.02, C.ink, 0, 0.35 + d * 0.43, 0.31), box(0.18, 0.05, 0.04, C.yellow, 0, 0.5 + d * 0.43, 0.32));
      cab.position.set(x, 0, z); g.add(cab);
    }
    return { g, actor: db, head: 2.8, label: 3.7 };
  },
  reachbook() { // a post office and a mailbox that never stops sending pitches
    const g = new THREE.Group();
    g.add(box(2.2, 1.5, 1.6, C.cream, -0.9, 0.75, -0.6));
    const roof = cone(1.8, 0.9, 4, C.red, -0.9, 1.95, -0.6); roof.rotation.y = Math.PI / 4; g.add(roof);
    g.add(at(sign('POST', { w: 0.9, h: 0.35, post: 0, bg: '#E5483B', fg: '#FFFFFF' }), -0.9, 1.1, 0.25));
    const mb = new THREE.Group();
    mb.add(cyl(0.08, 0.08, 0.8, 6, C.ink, 0, 0.4, 0), box(0.8, 0.6, 0.55, C.red, 0, 1.1, 0));
    const top = mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.55, 10, 1, false, 0, Math.PI), C.red, 0, 1.4, 0); top.rotation.set(0, Math.PI / 2, Math.PI / 2); mb.add(top);
    mb.add(box(0.42, 0.05, 0.02, C.ink, 0, 1.55, 0.28));
    face(mb, { y: 1.18, z: 0.29, spread: 0.18, size: 0.12 });
    const flagStick = box(0.05, 0.45, 0.05, C.yellow, 0.45, 1.35, 0); mb.add(flagStick);
    mb.position.set(1.3, 0, 0.8); g.add(mb);
    const mails = [0, 1, 2].map(() => { const e = group(box(0.45, 0.3, 0.04, C.white), box(0.1, 0.1, 0.05, C.red, 0.14, 0.07, 0)); g.add(e); return e; });
    const from = new THREE.Vector3(1.3, 1.6, 1.1), to = new THREE.Vector3(-3, 4.5, -2.5);
    tick((t) => {
      mails.forEach((e, i) => { const k = (t * 0.4 + i / 3) % 1; e.position.copy(hop(from, to, k, 1.6)); e.rotation.set(k * 3, k * 5, 0); e.scale.setScalar(1 - k * 0.7); });
      flagStick.rotation.z = Math.sin(t * 5) * 0.3;
    });
    const horn = cone(0.32, 0.75, 8, C.yellow, -0.9, 2.55, -0.2); horn.rotation.z = Math.PI / 2 + 0.4; g.add(horn);
    g.add(at(flowers(), 2.3, 0, -0.4), at(bush(), -2.4, 0, 0.6));
    return { g, actor: mb, head: 2.0, label: 3.0 };
  },
  expiry() { // an alarm clock that rings every few seconds
    const g = new THREE.Group(), clock = new THREE.Group();
    const body = cyl(1, 1, 0.6, 12, C.yellow, 0, 1.55, 0); body.rotation.x = Math.PI / 2; clock.add(body);
    const dial = cyl(0.82, 0.82, 0.05, 12, C.white, 0, 1.55, 0.31); dial.rotation.x = Math.PI / 2; clock.add(dial);
    clock.add(box(0.07, 0.5, 0.04, C.ink, 0, 1.33, 0.35));
    const mh = box(0.45, 0.06, 0.04, C.ink, 0.2, 1.55, 0.35); clock.add(mh);
    face(clock, { y: 1.85, z: 0.36, spread: 0.3, size: 0.13, mouth: false });
    const bells = [-1, 1].map((s) => { const b = ball(0.35, C.yellow, s * 0.62, 2.5, 0, 1); clock.add(b); return b; });
    for (const s of [-1, 1]) { const l = box(0.12, 0.6, 0.12, C.ink, s * 0.45, 0.3, 0); l.rotation.z = s * 0.25; clock.add(l); }
    g.add(clock);
    const pass = box(0.7, 0.95, 0.12, C.blueD, 1.55, 0.5, 0.5); pass.rotation.z = 0.25; g.add(pass, ball(0.12, C.yellow, 1.52, 0.55, 0.58));
    g.add(at(sign('VISA: 30 DAYS LEFT', { w: 2.1, h: 0.45, post: 0.7 }), -2.2, 0, 0.6, 0.3));
    tick((t) => {
      const ring = t % 5 < 1.2 && !reduce;
      clock.rotation.z = ring ? Math.sin(t * 60) * 0.07 : 0;
      clock.position.y = ring ? Math.abs(Math.sin(t * 30)) * 0.08 : 0;
      bells.forEach((b, i) => { b.position.y = 2.5 + (ring ? Math.sin(t * 70 + i * 3) * 0.05 : 0); });
      mh.rotation.z = -t * 0.6;
    });
    const car = group(box(1.9, 0.5, 0.95, C.blue, 0, 0.47, 0), box(1.05, 0.45, 0.85, C.white, -0.1, 0.94, 0), mesh(new THREE.BoxGeometry(0.02, 0.3, 0.7), glow(C.water, 0.3), 0.43, 0.95, 0));
    for (const [x, z] of [[-0.6, 0.48], [0.6, 0.48], [-0.6, -0.48], [0.6, -0.48]]) { const w = cyl(0.23, 0.23, 0.16, 10, C.ink, x, 0.23, z); w.rotation.x = Math.PI / 2; car.add(w); }
    car.position.set(2.8, 0, -1.4); car.rotation.y = -0.4; g.add(car);
    g.add(at(sign('CAR PAPERS: 2 DAYS', { w: 1.8, h: 0.4, post: 0.8, bg: '#FFFFFF' }), 3.6, 0, 0.2, -0.3));
    return { g, actor: clock, head: 3.0, label: 3.7 };
  },
  chess() { // a chess king who is very sure of himself
    const g = new THREE.Group();
    for (let i = 0; i < 16; i++) g.add(box(0.6, 0.08, 0.6, (i + Math.floor(i / 4)) % 2 ? C.ink : C.white, (i % 4) * 0.6 - 0.9, 0.04, Math.floor(i / 4) * 0.6 - 0.9));
    const king = group(cyl(0.5, 0.6, 0.25, 8, C.ink, 0, 0.21, 0), cyl(0.28, 0.42, 1.0, 8, C.ink, 0, 0.83, 0), cyl(0.42, 0.32, 0.14, 8, C.ink, 0, 1.38, 0), ball(0.4, C.ink, 0, 1.8, 0, 1),
      box(0.12, 0.5, 0.12, C.yellow, 0, 2.38, 0), box(0.36, 0.12, 0.12, C.yellow, 0, 2.43, 0));
    face(king, { y: 1.86, z: 0.36, spread: 0.15, size: 0.11 });
    king.position.set(0.3, 0.08, 0.3); g.add(king);
    const pawn = group(cyl(0.22, 0.28, 0.15, 7, C.white, 0, 0.16, 0), cyl(0.1, 0.18, 0.4, 7, C.white, 0, 0.43, 0), ball(0.17, C.white, 0, 0.75, 0, 1));
    face(pawn, { y: 0.78, z: 0.15, spread: 0.07, size: 0.05, mouth: false });
    pawn.position.set(-0.6, 0.08, -0.6); g.add(pawn);
    tick((t) => { king.rotation.z = Math.sin(t * 1.4) * 0.06; pawn.position.y = 0.08 + Math.abs(Math.sin(t * 4)) * 0.1; });
    const rook = group(cyl(0.26, 0.32, 0.18, 8, C.white, 0, 0.17, 0), box(0.4, 0.6, 0.4, C.white, 0, 0.55, 0));
    for (const [x, z] of [[-0.14, -0.14], [0.14, -0.14], [-0.14, 0.14], [0.14, 0.14]]) rook.add(box(0.11, 0.16, 0.11, C.white, x, 0.92, z));
    rook.position.set(0.9, 0.08, -0.9); g.add(rook);
    const knight = group(cyl(0.26, 0.32, 0.18, 8, C.ink, 0, 0.17, 0), box(0.3, 0.55, 0.38, C.ink, 0, 0.52, 0), box(0.28, 0.24, 0.5, C.ink, 0, 0.82, 0.12));
    knight.position.set(-0.9, 0.08, 0.9); knight.rotation.y = 0.6; g.add(knight);
    return { g, actor: king, head: 2.7, label: 3.2 };
  },
  xo() { // an O that likes to spin
    const g = new THREE.Group();
    g.add(box(2.4, 0.08, 2.4, C.sandD, 0, 0.04, 0));
    for (const s of [-1, 1]) { g.add(box(0.06, 0.1, 2.2, C.ink, s * 0.4, 0.09, 0)); g.add(box(2.2, 0.1, 0.06, C.ink, 0, 0.09, s * 0.4)); }
    const x1 = group(box(0.12, 0.1, 0.6, C.ink), box(0.12, 0.1, 0.6, C.ink)); x1.children[0].rotation.y = Math.PI / 4; x1.children[1].rotation.y = -Math.PI / 4; x1.position.set(-0.8, 0.14, -0.8); g.add(x1);
    const x2 = x1.clone(); x2.position.set(0.8, 0.14, -0.8); g.add(x2);
    const o = new THREE.Group(); o.add(mesh(new THREE.TorusGeometry(0.42, 0.15, 6, 14), C.red, 0, 0.6, 0));
    face(o, { y: 0.66, z: 0.02, spread: 0.13, size: 0.09, mouth: false });
    o.position.set(0, 0.1, 0.8); g.add(o);
    tick((t) => { const k = t % 4; o.rotation.y = k < 0.8 && !reduce ? (k / 0.8) * Math.PI * 2 : 0; o.position.y = 0.1 + (k < 0.8 ? Math.sin((k / 0.8) * Math.PI) * 0.5 : 0); });
    return { g, actor: o, head: 1.4, label: 1.9 };
  },
  falaj() { // a little channel, palms and a drop of water
    const g = new THREE.Group();
    const wMat = glow(C.water, 0.15);
    g.add(box(0.5, 0.12, 2.6, C.rock, -0.45, 0.06, 0), box(0.5, 0.12, 2.6, C.rock, 0.45, 0.06, 0), mesh(new THREE.BoxGeometry(0.4, 0.1, 2.6), wMat, 0, 0.05, 0));
    g.add(box(2.2, 0.12, 0.5, C.rock, -1.25, 0.06, -1.3 - 0.45), mesh(new THREE.BoxGeometry(2.2, 0.1, 0.4), wMat, -1.25, 0.05, -1.3));
    g.add(at(palm(2.4, 0.3), 1.2, 0, -1.4), at(palm(2.0, -0.4), -2.3, 0, -0.3));
    const drop = group(ball(0.36, C.water, 0, 0.4, 0, 1), cone(0.25, 0.45, 8, C.water, 0, 0.82, 0));
    face(drop, { y: 0.48, z: 0.3, spread: 0.12, size: 0.09 });
    drop.position.set(0, 0.05, 1.7); g.add(drop);
    tick((t) => { wMat.emissiveIntensity = 0.12 + Math.sin(t * 3) * 0.08; drop.position.y = 0.05 + Math.abs(Math.sin(t * 2.5)) * 0.25; drop.scale.y = 1 - Math.abs(Math.cos(t * 2.5)) * 0.12; });
    return { g, actor: drop, head: 1.4, label: 2.9 };
  },
};

// Build each place, its label and its hit area
const items = SPOTS.map((s, i) => {
  const built = BUILD[s.id]();
  built.g.position.set(s.at[0], 0, s.at[1]);
  built.g.traverse((o) => { o.userData.spot = i; });
  scene.add(built.g);
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'lbl hide' + (s.game ? ' game' : '');
  btn.style.setProperty('--a', s.accent);
  btn.innerHTML = s.game ? s.name : `${s.name}<small>${s.kind}</small>`;
  btn.setAttribute('aria-label', `${s.name}, ${s.kind}`);
  btn.addEventListener('click', () => select(i));
  btn.addEventListener('pointerenter', () => { hover = i; });
  btn.addEventListener('pointerleave', () => { if (hover === i) hover = -1; });
  labelsEl.append(btn);
  return { s, ...built, lines: s.lines, btn, poke: 0, said: -1 };
});
const pickables = [];
scene.traverse((o) => { if (o.isMesh && o.userData.spot !== undefined) pickables.push(o); });


// ---------- life on the island: things that move around, and some of them talk ----------
const talkers = [];
function talker(actor, head, lines) {
  const w = { actor, head, lines, said: -1, poke: 0, base: actor.scale.x };
  actor.traverse((o) => { o.userData.talker = w; if (o.isMesh) pickables.push(o); });
  talkers.push(w); return w;
}
// a fountain in the plaza
{
  const f = group(cyl(1.3, 1.45, 0.45, 14, C.stone, 0, 0.3, 0), mesh(new THREE.CylinderGeometry(1.12, 1.12, 0.1, 14), glow(C.water, 0.25), 0, 0.5, 0),
    cyl(0.18, 0.25, 1.1, 8, C.stone, 0, 0.9, 0), cyl(0.55, 0.4, 0.18, 10, C.stone, 0, 1.45, 0), mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.06, 10), glow(C.water, 0.3), 0, 1.56, 0));
  scene.add(f);
  const drops = Array.from({ length: 12 }, (_, i) => { const d = mesh(new THREE.IcosahedronGeometry(0.07, 0), glow(C.water, 0.4)); d.castShadow = false; scene.add(d); return { d, a: (i / 12) * Math.PI * 2 }; });
  tick((t) => drops.forEach(({ d, a }, i) => { const k = (t * 0.9 + i / 12) % 1, r = 0.15 + k * 0.8; d.position.set(Math.cos(a) * r, 1.7 + Math.sin(k * Math.PI) * 0.6 - k * 1.1, Math.sin(a) * r); }));
}
// the beach: umbrellas, towels and a sandcastle
const BEACH = -0.55;
function umbrella(c) {
  const g = group(cyl(0.04, 0.04, 2.1, 4, C.white, 0, 1.05, 0), cone(1.25, 0.55, 8, c, 0, 2.2, 0), cone(0.6, 0.3, 8, C.white, 0, 2.45, 0));
  g.add(box(0.9, 0.03, 1.7, c === C.red ? C.yellow : C.blue, 0.9, 0.02, 0.3));
  return g;
}
[[1.2, C.red], [1.62, C.blue], [2.05, C.yellow]].forEach(([a, c]) => { const u = umbrella(c); u.position.set(Math.cos(a) * 22.6, BEACH, Math.sin(a) * 22.6); u.rotation.y = rnd() * 3; scene.add(u); });
{
  const castle = group(cyl(0.75, 0.85, 0.6, 8, C.sandD, 0, 0.3, 0));
  for (const [x, z] of [[-0.6, -0.6], [0.6, -0.6], [-0.6, 0.6], [0.6, 0.6]]) castle.add(cyl(0.22, 0.26, 0.95, 6, C.sandD, x, 0.47, z), cone(0.28, 0.35, 6, C.sand, x, 1.12, z));
  castle.add(cyl(0.015, 0.015, 0.5, 3, C.ink, 0, 0.85, 0), box(0.3, 0.18, 0.02, C.red, 0.15, 1.0, 0));
  const a = 1.42; castle.position.set(Math.cos(a) * 23.2, BEACH, Math.sin(a) * 23.2); scene.add(castle);
}
// a crab who walks sideways
{
  const crab = new THREE.Group();
  const body = ball(0.36, C.red, 0, 0.3, 0, 1); body.scale.set(1.25, 0.6, 0.9); crab.add(body);
  face(crab, { y: 0.62, z: 0.12, spread: 0.13, size: 0.09, mouth: false });
  for (const s of [-1, 1]) { crab.add(cyl(0.025, 0.025, 0.3, 3, C.red, s * 0.13, 0.45, 0.12)); const claw = ball(0.13, C.red, s * 0.55, 0.3, 0.25); claw.scale.set(1.1, 0.8, 0.8); crab.add(claw);
    for (let l = 0; l < 3; l++) { const leg = box(0.3, 0.05, 0.05, C.red, s * 0.45, 0.12, -0.18 + l * 0.15); leg.rotation.z = s * -0.5; crab.add(leg); } }
  scene.add(crab);
  talker(crab, 0.85, ['I walk sideways. It’s a feature, not a bug.', 'Pinch! …Sorry. Reflex.', 'This beach has better uptime than most servers.']);
  tick((t) => { const a = 1.78 + Math.sin(t * 0.35) * 0.12, r = 23.4; crab.position.set(Math.cos(a) * r, BEACH + Math.abs(Math.sin(t * 9)) * 0.04, Math.sin(a) * r); crab.rotation.y = -a + Math.PI / 2; });
}
// a camel walking around the beach
{
  const camel = new THREE.Group(), tan = 0xC9935A, tanD = 0xA97640;
  camel.add(box(1.8, 0.8, 0.75, tan, 0, 1.6, 0));
  const hump = ball(0.55, tan, -0.1, 2.08, 0, 1); hump.scale.y = 0.85; camel.add(hump);
  camel.add(box(1.0, 0.1, 0.8, C.red, -0.1, 2.04, 0), box(0.9, 0.12, 0.82, C.yellow, -0.1, 1.95, 0));
  const neck = box(0.32, 1.0, 0.32, tan, 1.0, 2.1, 0); neck.rotation.z = -0.5; camel.add(neck);
  const head = new THREE.Group(); head.position.set(1.42, 2.62, 0);
  head.add(box(0.62, 0.32, 0.34, tan, 0.12, 0, 0), box(0.2, 0.2, 0.3, tanD, 0.45, -0.05, 0), box(0.08, 0.14, 0.06, tanD, -0.12, 0.22, 0.12), box(0.08, 0.14, 0.06, tanD, -0.12, 0.22, -0.12));
  const look = new THREE.Group(); look.rotation.y = Math.PI / 2; face(look, { y: 0.1, z: 0.3, spread: 0.11, size: 0.08, mouth: false }); head.add(look);
  camel.add(head);
  const legs = [];
  for (const [x, z] of [[0.65, 0.24], [0.65, -0.24], [-0.65, 0.24], [-0.65, -0.24]]) { const pv = new THREE.Group(); pv.position.set(x, 1.25, z); pv.add(box(0.18, 1.25, 0.18, tanD, 0, -0.62, 0)); camel.add(pv); legs.push(pv); }
  const tail = box(0.06, 0.5, 0.06, tanD, -0.95, 1.5, 0); tail.rotation.z = 0.3; camel.add(tail);
  camel.scale.setScalar(0.9);
  scene.add(camel);
  talker(camel, 3.0, ['I came for the dates. I stayed for the databases.', 'Two humps. Zero bugs.', 'Don’t ask me about prerequisites. I never went to university.', 'I walk this beach every day. Nobody gives me a queue number.']);
  tick((t) => {
    const th = -2.0 + t * 0.022, r = 22.9;
    camel.position.set(Math.cos(th) * r, BEACH + Math.abs(Math.sin(t * 4)) * 0.05, Math.sin(th) * r);
    camel.rotation.y = -th - Math.PI / 2;
    legs.forEach((l, i) => { l.rotation.z = Math.sin(t * 4 + (i % 2 ? Math.PI : 0) + (i > 1 ? Math.PI / 2 : 0)) * 0.35; });
    head.rotation.z = Math.sin(t * 2) * 0.08; tail.rotation.x = Math.sin(t * 3) * 0.4;
  });
}
// a dolphin that jumps now and then
{
  const dol = new THREE.Group(), grey = 0x7FA6C9;
  const b = ball(0.5, grey, 0, 0, 0, 1); b.scale.set(2.0, 0.7, 0.75); dol.add(b);
  const fin = cone(0.25, 0.5, 4, grey, -0.1, 0.42, 0); fin.rotation.z = -0.4; dol.add(fin);
  const tailF = box(0.2, 0.06, 0.8, grey, -1.05, 0, 0); dol.add(tailF, cone(0.18, 0.5, 6, grey, 1.1, -0.05, 0));
  dol.children[3].rotation.z = -Math.PI / 2;
  face(dol, { y: 0.12, z: 0.32, spread: 0.0, size: 0.0001, mouth: false });
  scene.add(dol);
  let next = 4, jumpAt = -10, ang = 0;
  tick((t) => {
    if (t > next) { jumpAt = t; next = t + 7 + rnd() * 6; ang = rnd() * Math.PI * 2; }
    const k = (t - jumpAt) / 1.6;
    dol.visible = k >= 0 && k <= 1;
    if (!dol.visible) return;
    const r = 28 + (ang % 1) * 3, base = new THREE.Vector3(Math.cos(ang) * r, 0, Math.sin(ang) * r), dir = new THREE.Vector3(-Math.sin(ang), 0, Math.cos(ang));
    dol.position.copy(base).addScaledVector(dir, (k - 0.5) * 5); dol.position.y = -1.6 + Math.sin(k * Math.PI) * 3.0;
    dol.rotation.set(0, Math.atan2(-dir.z, dir.x), (0.5 - k) * 2.2);
  });
}
// seagulls circling
for (let i = 0; i < 5; i++) {
  const bird = new THREE.Group(); bird.add(ball(0.18, C.white, 0, 0, 0, 1), cone(0.06, 0.18, 4, C.yellow, 0, 0, 0.22));
  bird.children[1].rotation.x = Math.PI / 2;
  const wings = [-1, 1].map((s) => { const pv = new THREE.Group(); pv.add(box(0.75, 0.03, 0.26, C.white, s * 0.38, 0, 0)); bird.add(pv); return pv; });
  bird.traverse((o) => { o.castShadow = false; });
  scene.add(bird);
  const r = 9 + rnd() * 9, y = 11 + rnd() * 4, sp = 0.18 + rnd() * 0.12, ph = rnd() * 6;
  tick((t) => { const a = ph + t * sp; bird.position.set(Math.cos(a) * r, y + Math.sin(t * 1.3 + ph) * 0.5, Math.sin(a) * r); bird.rotation.y = -a; wings.forEach((w, j) => { w.rotation.z = (j ? -1 : 1) * Math.sin(t * 7 + ph) * 0.5; }); });
}
// a hot-air balloon with a passenger
{
  const bal = new THREE.Group();
  const env = ball(1.7, C.red, 0, 0, 0, 1); env.scale.y = 1.15; bal.add(env);
  bal.add(mesh(new THREE.TorusGeometry(1.62, 0.16, 6, 18), C.yellow, 0, 0.1, 0)); bal.children[1].rotation.x = Math.PI / 2;
  bal.add(mesh(new THREE.TorusGeometry(1.25, 0.14, 6, 18), C.white, 0, 0.95, 0)); bal.children[2].rotation.x = Math.PI / 2;
  bal.add(cone(0.7, 0.8, 8, C.red, 0, -1.9, 0)); bal.children[3].rotation.x = Math.PI;
  for (const [x, z] of [[-0.38, -0.38], [0.38, -0.38], [-0.38, 0.38], [0.38, 0.38]]) bal.add(cyl(0.015, 0.015, 1.1, 3, C.ink, x, -2.55, z));
  bal.add(box(0.9, 0.55, 0.9, C.trunk, 0, -3.3, 0));
  const pilot = blob(C.yellow, 0.26); pilot.position.set(0, -3.15, 0); bal.add(pilot);
  const arm = box(0.07, 0.35, 0.07, C.yellow, 0.25, -2.65, 0.05); bal.add(arm);
  scene.add(bal);
  talker(bal, 2.2, ['Great view from up here! Masar looks tiny.', 'I’m not lost. I’m exploring.', 'From up here every queue looks short.']);
  tick((t) => { const a = 3.6 + t * 0.03; bal.position.set(Math.cos(a) * 27, 12 + Math.sin(t * 0.6) * 0.6, Math.sin(a) * 27 - 4); arm.rotation.z = Math.sin(t * 6) * 0.6; });
}
// people walking between the places
const WALKER_LINES = ['Have you seen the database with glasses?', 'I’m late for my Masar appointment.', 'Number 47? That’s me! …No, wait.', 'I live here. The rent is free. It’s a portfolio.', 'Best island in Abu Dhabi. Maybe the only one with a SQL engine.'];
const WALK_COLORS = [C.green, C.purple, C.blue, C.pink, C.yellow, C.red, C.water];
const v3 = (v2) => new THREE.Vector3(v2.x, 0, v2.y);
for (let i = 0; i < 7; i++) {
  const w = blob(WALK_COLORS[i], 0.3); scene.add(w);
  const p0 = paths[i % paths.length];
  const state = { from: v3(p0.a), to: v3(p0.b), path: i % paths.length, out: true, k: rnd(), wait: 0 };
  w.position.copy(state.from);
  talker(w, 0.85, WALKER_LINES.slice(i % WALKER_LINES.length).concat(WALKER_LINES.slice(0, i % WALKER_LINES.length)));
  tick((t, dt) => {
    if (state.wait > 0) { state.wait -= dt; w.position.y = 0; return; }
    const len = state.from.distanceTo(state.to) || 1;
    state.k = Math.min(1, state.k + (dt * 1.4) / len);
    w.position.lerpVectors(state.from, state.to, state.k);
    w.position.y = Math.abs(Math.sin(t * 9 + i)) * 0.09;
    w.rotation.y = Math.atan2(state.to.x - state.from.x, state.to.z - state.from.z);
    if (state.k >= 1) {
      state.wait = 1 + rnd() * 3; state.k = 0; state.from.copy(state.to);
      if (state.out) { state.to.copy(v3(paths[state.path].a)); state.out = false; }
      else { state.path = Math.floor(rnd() * paths.length); state.from.copy(v3(paths[state.path].a)); state.to.copy(v3(paths[state.path].b)); state.out = true; }
    }
  });
}

// ---------- camera and controls ----------
const controls = new OrbitControls(camera, canvas);
Object.assign(controls, { enableDamping: true, dampingFactor: 0.08, enablePan: false, minPolarAngle: 0.25, maxPolarAngle: 1.3, minDistance: 7, maxDistance: 110, autoRotate: false, autoRotateSpeed: 0.4 });
controls.addEventListener('start', () => { controls.autoRotate = false; tween = null; intro = null; });

const HOME_TARGET = new THREE.Vector3(0, 0.5, 1.6);
const homeDir = () => new THREE.Vector3(0, phone() ? 1.25 : 0.82, 1).normalize();
function homeDistance() {
  const v = THREE.MathUtils.degToRad(camera.fov) / 2, h = Math.atan(Math.tan(v) * camera.aspect);
  return Math.max(16.5 / Math.tan(v), (phone() ? 19.5 : 25) / Math.tan(h));
}
let sel = -1, hover = -1, tween = null, intro = null;
let viewOff = { x: 0, y: 0 }, viewGoal = { x: 0, y: 0, w: 1, h: 1 };

function setViewGoal() {
  const w = stage.clientWidth, h = stage.clientHeight;
  if (sel < 0) viewGoal = phone() ? { x: 0, y: -h * 0.05 } : { x: -w * 0.08, y: -h * 0.03 };
  else if (phone()) viewGoal = { x: 0, y: card.offsetHeight * 0.5 }; // card sits at the bottom, so the place shows above it
  else viewGoal = { x: (card.offsetWidth + 40) * 0.5, y: 0 };
  viewGoal.w = w; viewGoal.h = h;
}
function resize() {
  const w = stage.clientWidth, h = stage.clientHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  setViewGoal();
  camera.updateProjectionMatrix();
  if (sel < 0 && !tween && !intro) {
    const dir = camera.position.clone().sub(controls.target).normalize();
    camera.position.copy(controls.target).add(dir.multiplyScalar(homeDistance()));
  }
}
addEventListener('resize', resize);
if (window.ResizeObserver) new ResizeObserver(() => { if (sel >= 0) setViewGoal(); }).observe(card); // card height can change after it opens

function flyTo(target, dist, secs = 1.0) {
  const dir = camera.position.clone().sub(controls.target).normalize();
  if (dir.y < 0.4) { dir.y = 0.5; dir.normalize(); }
  tween = { t: reduce ? 1 : 0, start: performance.now(), secs, fromPos: camera.position.clone(), fromTarget: controls.target.clone(), toTarget: target.clone(), toPos: target.clone().add(dir.multiplyScalar(dist)) };
}

// ---------- talking ----------
let bubbleWho = null, bubbleUntil = 0;
function speak(who) {
  who.said = (who.said + 1) % who.lines.length;
  bubble.textContent = who.lines[who.said];
  bubble.hidden = false;
  bubbleWho = who;
  bubbleUntil = performance.now() + 5200;
  who.poke = 1;
}
const say = (i) => speak(items[i]);

function select(i) {
  const first = sel !== i;
  sel = i;
  const it = items[i], s = it.s;
  items.forEach((x, k) => x.btn.classList.toggle('on', k === i));
  card.style.setProperty('--c', s.accent);
  card.style.setProperty('--on', s.accent === '#F6C631' ? '#1E1E24' : '#fff');
  $('cardShot').src = `../assets/shot-${s.shot}.png`;
  $('cardName').textContent = s.name;
  $('cardText').textContent = s.text;
  $('cardOpen').textContent = s.open;
  $('cardOpen').href = s.href;
  card.hidden = false;
  document.body.classList.add('has-card');
  setViewGoal();
  if (first) flyTo(new THREE.Vector3(s.at[0], it.label * 0.42, s.at[1]), (homeDistance() * (s.game ? 0.24 : 0.3) + it.label * 0.7) * (phone() ? 1.3 : 1));
  say(i);
  if (first) $('cardName').focus({ preventScroll: true });
}
function closeCard() {
  if (sel < 0) return;
  const was = sel;
  sel = -1;
  items.forEach((x) => x.btn.classList.remove('on'));
  card.hidden = true; bubble.hidden = true; bubbleWho = null;
  document.body.classList.remove('has-card');
  setViewGoal();
  flyTo(HOME_TARGET, homeDistance());
  items[was].btn.focus({ preventScroll: true });
}
$('cardClose').addEventListener('click', closeCard);
$('cardNext').addEventListener('click', () => select((sel + 1) % items.length));
addEventListener('keydown', (e) => { if (e.key === 'Escape') closeCard(); });

// ---------- pointer: tap a place, eyes follow the pointer ----------
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), lookPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -1.2);
const lookAt = new THREE.Vector3(); let pointerSeen = false;
let down = null;
function toNdc(e) { const r = canvas.getBoundingClientRect(); ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, camera); }
function pickAny(e) { toNdc(e); return ray.intersectObjects(pickables, false)[0] || null; }
function pick(e) { const hit = pickAny(e); return hit && hit.object.userData.spot !== undefined ? hit.object.userData.spot : -1; }
canvas.addEventListener('pointerdown', (e) => { down = { x: e.clientX, y: e.clientY }; });
canvas.addEventListener('pointerup', (e) => {
  if (!down || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 6) { down = null; return; }
  down = null;
  const hit = pickAny(e);
  if (hit && hit.object.userData.spot !== undefined) select(hit.object.userData.spot);
  else if (hit && hit.object.userData.talker) speak(hit.object.userData.talker);
  else closeCard();
});
canvas.addEventListener('pointermove', (e) => {
  toNdc(e);
  if (ray.ray.intersectPlane(lookPlane, lookAt)) pointerSeen = true;
  if (e.pointerType !== 'mouse' || e.buttons) return;
  const h = pickAny(e);
  hover = h && h.object.userData.spot !== undefined ? h.object.userData.spot : -1;
  canvas.classList.toggle('over', !!h);
});
canvas.addEventListener('pointerleave', () => { hover = -1; canvas.classList.remove('over'); pointerSeen = false; });

// ---------- start ----------
resize();
viewOff = { x: viewGoal.x, y: viewGoal.y };
controls.target.copy(HOME_TARGET);
const homePos = homeDir().multiplyScalar(homeDistance()).add(HOME_TARGET);
if (reduce) camera.position.copy(homePos);
else {
  const startPos = new THREE.Vector3(-42, 62, 46);
  camera.position.copy(startPos);
  intro = { t: 0, start: performance.now(), from: startPos, to: homePos };
}
controls.update();
window.__3dOk = true;
window.__3dMs = Math.round(performance.now());
window.__3dInfo = () => ({ calls: renderer.info.render.calls, tris: renderer.info.render.triangles, ratio: renderer.getPixelRatio(), shadows: renderer.shadowMap.enabled });

const ease = (k) => (k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2);
const v = new THREE.Vector3(), tmp = new THREE.Vector3();
let last = performance.now(), slow = 0, frames = 0, lowered = false;
const t0 = last;

function frame(now) {
  requestAnimationFrame(frame);
  try { draw(now); } catch (err) { if (!frame.failed) { frame.failed = true; console.error(err); } }
}
function draw(now) {
  const dt = THREE.MathUtils.clamp((now - last) / 1000, 0, 0.05);
  last = Math.max(last, now);
  const t = Math.max(0, (now - t0) / 1000);

  // the sea
  const pos = seaGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = seaBase[i * 3], y = seaBase[i * 3 + 1];
    pos.array[i * 3 + 2] = Math.sin(x * 0.22 + t * 1.1) * 0.14 + Math.cos(y * 0.27 + t * 0.9) * 0.12;
  }
  pos.needsUpdate = true;
  boat.position.y = -1.0 + Math.sin(t * 1.3) * 0.12; boat.rotation.z = Math.sin(t * 1.1) * 0.06;
  clouds.forEach((c) => { c.g.position.x += c.v * dt; if (c.g.position.x > 55) c.g.position.x = -55; const d = Math.hypot(c.g.position.x, c.g.position.z + 6); c.g.visible = d > 27; });
  swayers.forEach((s) => { s.o.rotation.z = Math.sin(t * 1.2 + s.p) * 0.06; s.o.rotation.x = Math.cos(t * 0.9 + s.p) * 0.04; });
  flag.scale.x = 1 + Math.sin(t * 6) * 0.06; flag.rotation.y = Math.sin(t * 3) * 0.12;
  ticks.forEach((fn) => fn(t, dt));

  // poke: squash and stretch, and a hop when hovered
  items.forEach((it, i) => {
    it.poke = Math.max(0, it.poke - dt * 1.6);
    const p = it.poke, wob = p > 0 ? Math.sin(p * 18) * p * 0.25 : 0;
    const lift = (i === hover && sel !== i) ? Math.abs(Math.sin(t * 8)) * 0.15 : 0;
    it.actor.scale.set(1 + wob, 1 - wob, 1 + wob);
    it.g.position.y = lift;
  });

  talkers.forEach((w) => { w.poke = Math.max(0, w.poke - dt * 1.6); const wob = w.poke > 0 ? Math.sin(w.poke * 18) * w.poke * 0.25 : 0; w.actor.scale.set(w.base * (1 + wob), w.base * (1 - wob), w.base * (1 + wob)); });

  // eyes look at the pointer (or at you)
  const target = pointerSeen ? lookAt : camera.position;
  eyes.forEach((e) => {
    e.eye.lookAt(target);
    e.eye.rotation.x = THREE.MathUtils.clamp(e.eye.rotation.x, -0.7, 0.7);
    e.eye.rotation.y = THREE.MathUtils.clamp(e.eye.rotation.y, -0.9, 0.9);
    if (e.sleepy) { e.eye.scale.y = 0.12; return; }
    e.next -= dt;
    e.eye.scale.y = e.next < 0 ? 0.12 : 1;
    if (e.next < -0.13) e.next = 2 + rnd() * 5;
  });

  // camera moves
  if (intro) {
    intro.t = THREE.MathUtils.clamp((now - intro.start) / 1500, 0, 1);
    camera.position.lerpVectors(intro.from, intro.to, ease(intro.t));
    if (intro.t >= 1) { intro = null; controls.autoRotate = sel < 0; }
  }
  if (tween) {
    tween.t = reduce ? 1 : Math.min(1, (now - tween.start) / (tween.secs * 1000));
    const k = ease(tween.t);
    camera.position.lerpVectors(tween.fromPos, tween.toPos, k);
    controls.target.lerpVectors(tween.fromTarget, tween.toTarget, k);
    if (tween.t >= 1) tween = null;
  }
  const f = reduce ? 1 : Math.min(1, dt * 7);
  viewOff.x += (viewGoal.x - viewOff.x) * f;
  viewOff.y += (viewGoal.y - viewOff.y) * f;
  camera.setViewOffset(viewGoal.w, viewGoal.h, viewOff.x, viewOff.y, viewGoal.w, viewGoal.h);

  controls.update();
  // shadows only move a little, so redraw them every other frame (halves their cost)
  frame.n = (frame.n || 0) + 1; renderer.shadowMap.needsUpdate = frame.n % 2 === 0;
  renderer.render(scene, camera);

  // labels above each place, and the speech bubble above whoever is talking
  const w = stage.clientWidth, h = stage.clientHeight;
  const toScreen = (p) => { p.project(camera); return { x: ((p.x + 1) / 2) * w, y: ((1 - p.y) / 2) * h, off: p.z > 1 }; };
  // nearest places first; a label that would cover one already shown is hidden (its place can still be tapped)
  const shown = [];
  if (sel < 0) { const ir = $('intro').getBoundingClientRect(), sr = stage.getBoundingClientRect(); shown.push({ l: ir.left - sr.left, r: ir.right - sr.left, t: ir.top - sr.top, b: ir.bottom - sr.top }); }
  items.map((it, i) => {
    v.set(it.s.at[0], it.label + it.g.position.y, it.s.at[1]);
    const d = v.distanceTo(camera.position);
    return { it, i, d, sp: toScreen(v) };
  }).sort((a, b) => (a.i === sel ? -1 : b.i === sel ? 1 : a.d - b.d)).forEach(({ it, i, sp }) => {
    const bw = it.btn.offsetWidth || 90, bh = it.btn.offsetHeight || 30;
    const r = { l: sp.x - bw / 2, r: sp.x + bw / 2, t: sp.y - bh, b: sp.y };
    const clash = shown.some((o) => r.l < o.r + 4 && r.r > o.l - 4 && r.t < o.b + 2 && r.b > o.t - 2);
    const hide = sp.off || (intro && intro.t < 0.75) || it === bubbleWho || clash || r.t < 0 || r.b > h;
    if (!hide) shown.push(r);
    it.btn.classList.toggle('hide', hide);
    if (!hide) it.btn.style.transform = `translate(${Math.round(sp.x)}px, ${Math.round(sp.y)}px) translate(-50%, -100%)`;
  });
  if (bubbleWho) {
    const it = bubbleWho;
    it.actor.getWorldPosition(tmp);
    const sp = toScreen(tmp.add(v.set(0, it.head * it.actor.scale.y + 0.2, 0)));
    bubble.style.transform = `translate(${Math.round(sp.x)}px, ${Math.round(sp.y)}px) translate(-50%, -100%)`;
    if (now > bubbleUntil || !it.actor.visible) { bubble.hidden = true; bubbleWho = null; }
  }

  // a slow device: drop the shadows and the extra pixels once
  // step 1: fewer pixels; step 2: no shadows
  if (!lowered && t > 3) {
    frames++; slow += dt;
    if (frames === 60) {
      const avg = slow / frames; frames = 0; slow = 0;
      if (avg > 0.024 && renderer.getPixelRatio() > 1) { renderer.setPixelRatio(1); resize(); }
      else if (avg > 0.024 && renderer.shadowMap.enabled) { renderer.shadowMap.enabled = false; sun.castShadow = false; mats.forEach((m) => { m.needsUpdate = true; }); lowered = true; }
      else lowered = true;
    }
  }
}
requestAnimationFrame(frame);
