// The 3D table: each Bauhaus shape is one project. Drag to turn, tap a shape to open its card.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const INK = 0x121212, PAPER = 0xffffff, BG = 0xF0F0F0, RED = 0xD02020, BLUE = 0x1040C0, YELLOW = 0xF0C020;
const CSS = { [RED]: 'var(--red)', [BLUE]: 'var(--blue)', [YELLOW]: 'var(--yellow)', [INK]: 'var(--ink)' };

// Where each project sits on the table (x, z) and what it says on its card
const PROJECTS = [
  { id: 'reachbook', name: 'Reachbook', kind: 'outreach CRM', at: [-2.1, -2.9], color: RED, href: '../crm/', open: 'Open Reachbook', shot: 'crm',
    text: 'Screens creators, finds the brands that already sponsor them, and drafts the pitch email.' },
  { id: 'himma', name: 'Himma', kind: 'Instagram automation', at: [-3.3, 0.1], color: BLUE, href: '../himma/', open: 'How it works', shot: 'himma',
    text: 'An Instagram page that prepares its own posts and sends them to me to approve each day.' },
  { id: 'marsad', name: 'Marsad', kind: 'data analysis', at: [0.3, -3.1], color: BLUE, href: '../marsad/', open: 'Open Marsad', shot: 'marsad',
    text: "Give it a spreadsheet and it tells you what's inside: trends, problems and answers to your questions." },
  { id: 'masar', name: 'Masar', kind: 'graduation planner', at: [-0.9, 0.3], color: RED, href: '../masar/', open: 'Open Masar', shot: 'masar',
    text: 'Paste your study plan and transcript, and Masar plans every semester until you graduate, then builds a timetable with no clashes.' },
  { id: 'tabur', name: 'Tabur', kind: 'queue simulator', at: [1.9, -0.8], color: YELLOW, href: '../tabur/', open: 'Open Tabur', shot: 'tabur',
    text: 'How many staff does a service centre need so nobody waits an hour? Tabur plays out a whole day and shows you.' },
  { id: 'postpal', name: 'Postpal', kind: 'AI agent', at: [-2.1, 2.5], color: RED, href: '../postpal/', open: 'See it work', shot: 'postpal',
    text: "An AI helper a shop owner just chats with in Telegram: it plans and writes the week's Instagram posts, makes the pictures, and posts only what the owner approves." },
  { id: 'sijill', name: 'Sijill', kind: 'database engine', at: [0.3, 2.4], color: INK, href: '../sql/', open: 'Open the SQL workbench', shot: 'sql',
    text: 'A database I wrote from scratch. Ask it a question in SQL and it finds the fastest way to answer.' },
  { id: 'expiry', name: 'Expiry Keeper', kind: 'renewal tracker', at: [2.4, 1.6], color: YELLOW, href: '../expiry/', open: 'Open Expiry Keeper', shot: 'expiry',
    text: 'Every family renewal date in one place: IDs, visas, passports and car papers, with reminders on your phone.' },
  { id: 'chess', name: 'Chess', kind: 'game', game: true, at: [-0.4, 4.3], color: INK, href: '../chess/', open: 'Play chess', shot: 'chess',
    text: 'Every rule of chess, and a computer opponent that thinks several moves ahead.' },
  { id: 'xo', name: 'XO', kind: 'game', game: true, at: [3.9, 0.0], color: RED, href: '../xo/', open: 'Play XO', shot: 'xo',
    text: 'Each player keeps only three marks, so the board never fills and someone has to slip.' },
  { id: 'falaj', name: 'Falaj', kind: 'game', game: true, at: [2.6, -3.3], color: BLUE, href: '../falaj/', open: 'Play Falaj', shot: 'falaj',
    text: 'Turn the channel stones until water reaches every palm, after the old aflaj of Al Ain.' },
];

const $ = (id) => document.getElementById(id);
const canvas = $('scene'), stage = $('stage'), labelsEl = $('labels'), card = $('card');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

function webglOk() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; }
}
if (!webglOk()) { $('loading').hidden = true; $('fallback').hidden = false; throw new Error('No WebGL'); }

const phone = () => stage.clientWidth < 700;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, phone() ? 1.75 : 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;

const scene = new THREE.Scene();
scene.background = new THREE.Color(BG);
const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);

scene.add(new THREE.HemisphereLight(0xffffff, 0xd8d8d8, 1.6));
const sun = new THREE.DirectionalLight(0xffffff, 2.2);
sun.position.set(-6, 12, 7);
sun.castShadow = true;
sun.shadow.mapSize.set(phone() ? 1024 : 2048, phone() ? 1024 : 2048);
Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 40 });
sun.shadow.bias = -0.0008;
scene.add(sun);

// Flat poster colours: a two-step toon ramp, black outlines and crisp edges
const ramp = new THREE.DataTexture(new Uint8Array([175, 175, 175, 255, 255, 255, 255, 255]), 2, 1, THREE.RGBAFormat);
ramp.minFilter = ramp.magFilter = THREE.NearestFilter; ramp.needsUpdate = true;
const mats = {};
const mat = (c) => (mats[c] ??= new THREE.MeshToonMaterial({ color: c, gradientMap: ramp }));
const hullMat = new THREE.MeshBasicMaterial({ color: INK, side: THREE.BackSide });
const lineMat = new THREE.LineBasicMaterial({ color: INK });

function part(geo, color, { edges = true, line = 0.045 } = {}) {
  const g = new THREE.Group();
  const m = new THREE.Mesh(geo, mat(color));
  m.castShadow = m.receiveShadow = true;
  g.add(m);
  geo.computeBoundingSphere();
  const hull = new THREE.Mesh(geo, hullMat);
  hull.scale.setScalar(1 + line / geo.boundingSphere.radius);
  g.add(hull);
  if (edges) g.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, 30), lineMat));
  return g;
}
const put = (obj, x, y, z, rx = 0, ry = 0, rz = 0) => { obj.position.set(x, y, z); obj.rotation.set(rx, ry, rz); return obj; };

// The shapes. Each builder returns a group whose base sits at y = 0.
const BUILD = {
  masar: () => put(part(new THREE.SphereGeometry(1.15, 48, 32), RED), 0, 1.15, 0),
  marsad: () => put(part(new THREE.BoxGeometry(1.7, 1.7, 1.7), BLUE), 0, 0.85, 0, 0, 0.45),
  tabur: () => put(part(new THREE.ConeGeometry(1.3, 2.6, 4), YELLOW), 0, 1.3, 0, 0, Math.PI / 4),
  sijill: () => {
    const g = new THREE.Group();
    g.add(put(part(new THREE.BoxGeometry(2.0, 0.3, 1.3), INK), 0, 0.15, 0));
    // half a cylinder lying on its flat side, like the poster's yellow half circle
    g.add(put(part(new THREE.CylinderGeometry(0.62, 0.62, 1.9, 48, 1, false, 0, Math.PI), YELLOW), 0, 0.3, 0, 0, 0, Math.PI / 2));
    return g;
  },
  reachbook: () => {
    const g = new THREE.Group();
    [0, 1, 2, 3].forEach((i) => g.add(put(part(new THREE.BoxGeometry(0.34, 1.5 + i * 0.35, 0.34), i === 3 ? RED : INK), -0.84 + i * 0.56, (1.5 + i * 0.35) / 2, 0)));
    return put(g, 0, 0, 0, 0, 0.6);
  },
  himma: () => {
    const g = new THREE.Group();
    [BLUE, PAPER, BLUE].forEach((c, i) => g.add(put(part(new THREE.CylinderGeometry(0.85, 0.85, 0.3, 48), c), i * 0.08 - 0.08, 0.15 + i * 0.32, i * 0.06, 0, i * 0.3)));
    return g;
  },
  postpal: () => put(part(new THREE.TorusGeometry(0.85, 0.3, 24, 48, Math.PI), RED), 0, 0, 0, 0, 0.9),
  expiry: () => {
    const g = new THREE.Group();
    g.add(put(part(new THREE.CylinderGeometry(0.95, 0.95, 0.3, 48), YELLOW), 0, 0.95, 0, Math.PI / 2));
    g.add(put(part(new THREE.BoxGeometry(0.09, 0.62, 0.06), INK, { edges: false }), 0, 1.2, 0.18));
    g.add(put(part(new THREE.BoxGeometry(0.42, 0.09, 0.06), INK, { edges: false }), 0.18, 0.95, 0.18));
    return put(g, 0, 0, 0, 0, 0.55);
  },
  chess: () => {
    const g = new THREE.Group(), s = 0.36;
    for (let i = 0; i < 8; i++) {
      const x = i & 1, y = (i >> 1) & 1, z = (i >> 2) & 1;
      g.add(put(part(new THREE.BoxGeometry(s, s, s), (x + y + z) % 2 ? INK : PAPER, { line: 0.02 }), (x - 0.5) * s, s / 2 + y * s, (z - 0.5) * s));
    }
    return put(g, 0, 0, 0, 0, 0.4);
  },
  xo: () => {
    const g = new THREE.Group();
    g.add(put(part(new THREE.TorusGeometry(0.34, 0.11, 16, 40), RED, { line: 0.03 }), -0.38, 0.45, 0));
    g.add(put(part(new THREE.BoxGeometry(0.13, 0.9, 0.13), INK, { line: 0.02 }), 0.42, 0.45, 0, 0, 0, Math.PI / 4));
    g.add(put(part(new THREE.BoxGeometry(0.13, 0.9, 0.13), INK, { line: 0.02 }), 0.42, 0.45, 0, 0, 0, -Math.PI / 4));
    return put(g, 0, 0, 0, 0, 0.75);
  },
  falaj: () => {
    const g = new THREE.Group();
    g.add(put(part(new THREE.BoxGeometry(1.2, 0.22, 1.2), PAPER, { line: 0.03 }), 0, 0.11, 0));
    g.add(put(part(new THREE.BoxGeometry(0.26, 0.12, 0.85), BLUE, { line: 0.02 }), -0.3, 0.28, -0.15));
    g.add(put(part(new THREE.BoxGeometry(0.86, 0.12, 0.26), BLUE, { line: 0.02 }), 0.0, 0.28, 0.3));
    g.add(put(part(new THREE.ConeGeometry(0.16, 0.42, 4), INK, { line: 0.02 }), 0.33, 0.45, -0.32));
    return g;
  },
};

// The table they stand on
const TOP = 0.3;
const table = part(new THREE.CylinderGeometry(5.6, 5.6, TOP, 96), PAPER, { line: 0.06 });
table.position.y = TOP / 2;
table.children[0].castShadow = false;
scene.add(table);
const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({ opacity: 0.12 }));
floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true;
scene.add(floor);

// Build every project, its label button, and what it needs for picking
const items = PROJECTS.map((p, i) => {
  const shape = BUILD[p.id]();
  const g = new THREE.Group();
  g.add(shape);
  g.position.set(p.at[0], TOP, p.at[1]);
  g.traverse((o) => { o.userData.item = i; });
  scene.add(g);
  const box = new THREE.Box3().setFromObject(g);
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'lbl' + (p.game ? ' game' : '');
  btn.innerHTML = p.game ? p.name : `${p.name}<small>${p.kind}</small>`;
  btn.setAttribute('aria-label', `${p.name}, ${p.kind}`);
  btn.addEventListener('click', () => select(i));
  btn.addEventListener('pointerenter', () => { hover = i; });
  btn.addEventListener('pointerleave', () => { if (hover === i) hover = -1; });
  labelsEl.append(btn);
  return { p, g, btn, top: box.max.y - TOP, lift: 0, drop: reduce ? 1 : 0 };
});
const pickables = [];
items.forEach((it) => it.g.traverse((o) => { if (o.isMesh && o.material !== hullMat) pickables.push(o); }));

const controls = new OrbitControls(camera, canvas);
Object.assign(controls, { enableDamping: true, dampingFactor: 0.08, enablePan: false, minPolarAngle: 0.35, maxPolarAngle: 1.32, minDistance: 6, maxDistance: 34, autoRotate: !reduce, autoRotateSpeed: 0.55 });
controls.addEventListener('start', () => { controls.autoRotate = false; tween = null; });

const HOME_TARGET = new THREE.Vector3(0, 0.9, 0);
const homeDir = () => new THREE.Vector3(9, phone() ? 12 : 7.2, 11).normalize();
function homeDistance() {
  const a = camera.aspect, v = THREE.MathUtils.degToRad(camera.fov) / 2;
  const h = Math.atan(Math.tan(v) * a);
  return Math.max(5.8 / Math.tan(v), (phone() ? 5.3 : 7.4) / Math.tan(h));
}
let sel = -1, hover = -1, tween = null, viewOff = { x: 0, y: 0 }, viewGoal = { x: 0, y: 0 };

function resize() {
  const w = stage.clientWidth, h = stage.clientHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  setViewGoal();
  camera.updateProjectionMatrix();
  if (sel < 0 && !tween && controls) {
    // keep the whole table in view after a resize or a phone turning sideways
    const dir = camera.position.clone().sub(controls.target).normalize();
    camera.position.copy(controls.target).add(dir.multiplyScalar(homeDistance()));
  }
}
function setViewGoal() {
  const w = stage.clientWidth, h = stage.clientHeight;
  if (sel < 0) viewGoal = phone() ? { x: 0, y: -h * 0.06 } : { x: -w * 0.09, y: -h * 0.04 };
  else if (phone()) viewGoal = { x: 0, y: card.offsetHeight * 0.5 };
  else viewGoal = { x: (card.offsetWidth + 40) * 0.5, y: 0 };
  viewGoal.w = w; viewGoal.h = h;
}
addEventListener('resize', resize);

function flyTo(target, dist) {
  const dir = camera.position.clone().sub(controls.target).normalize();
  if (dir.y < 0.35) { dir.y = 0.45; dir.normalize(); }
  tween = { t: 0, fromPos: camera.position.clone(), fromTarget: controls.target.clone(), toTarget: target.clone(), toPos: target.clone().add(dir.multiplyScalar(dist)) };
  if (reduce) tween.t = 1;
}

function select(i) {
  sel = i;
  const it = items[i], p = it.p;
  items.forEach((x, k) => x.btn.classList.toggle('on', k === i));
  card.style.setProperty('--c', CSS[p.color]);
  card.style.setProperty('--on', p.color === YELLOW ? 'var(--ink)' : '#fff');
  $('cardShot').src = `../assets/shot-${p.shot}.png`;
  $('cardName').textContent = p.name;
  $('cardText').textContent = p.text;
  $('cardOpen').textContent = p.open;
  $('cardOpen').href = p.href;
  card.hidden = false;
  document.body.classList.add('has-card');
  controls.autoRotate = false;
  setViewGoal();
  flyTo(new THREE.Vector3(p.at[0], TOP + it.top * 0.45, p.at[1]), homeDistance() * (p.game ? 0.45 : 0.62));
  $('cardName').focus({ preventScroll: true });
}
function closeCard() {
  if (sel < 0) return;
  const was = sel;
  sel = -1;
  items.forEach((x) => x.btn.classList.remove('on'));
  card.hidden = true;
  document.body.classList.remove('has-card');
  setViewGoal();
  flyTo(HOME_TARGET, homeDistance());
  items[was].btn.focus({ preventScroll: true });
}
$('cardClose').addEventListener('click', closeCard);
addEventListener('keydown', (e) => { if (e.key === 'Escape') closeCard(); });

// Tap a shape (a short press that did not turn the table)
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
let down = null;
function pick(e) {
  const r = canvas.getBoundingClientRect();
  ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(ndc, camera);
  const hit = ray.intersectObjects(pickables, false)[0];
  return hit ? hit.object.userData.item : -1;
}
canvas.addEventListener('pointerdown', (e) => { down = { x: e.clientX, y: e.clientY }; });
canvas.addEventListener('pointerup', (e) => {
  if (!down || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 6) { down = null; return; }
  down = null;
  const i = pick(e);
  if (i >= 0) select(i); else closeCard();
});
canvas.addEventListener('pointermove', (e) => {
  if (e.pointerType !== 'mouse' || e.buttons) return;
  hover = pick(e);
  canvas.classList.toggle('over', hover >= 0);
});
canvas.addEventListener('pointerleave', () => { hover = -1; canvas.classList.remove('over'); });

// Start: the camera at home, the shapes drop onto the table one after another
resize();
viewOff = { x: viewGoal.x, y: viewGoal.y };
camera.position.copy(homeDir()).multiplyScalar(homeDistance()).add(HOME_TARGET);
controls.target.copy(HOME_TARGET);
controls.update();
$('loading').hidden = true;
window.__3dOk = true;

const bounce = (k) => {
  const n = 7.5625, d = 2.75;
  if (k < 1 / d) return n * k * k;
  if (k < 2 / d) return n * (k -= 1.5 / d) * k + 0.75;
  if (k < 2.5 / d) return n * (k -= 2.25 / d) * k + 0.9375;
  return n * (k -= 2.625 / d) * k + 0.984375;
};
const ease = (k) => (k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2);
const v = new THREE.Vector3();
let last = performance.now(), start = last, slow = 0, frames = 0, lowered = false;

function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;

  items.forEach((it, i) => {
    if (it.drop < 1) it.drop = Math.min(1, Math.max(0, (now - start - 250 - i * 110) / 750));
    const goal = i === sel || i === hover ? 0.22 : 0;
    it.lift += (goal - it.lift) * Math.min(1, dt * 12);
    it.g.position.y = TOP + (1 - bounce(it.drop)) * 7 + it.lift;
    it.g.visible = it.drop > 0;
  });

  if (tween) {
    tween.t = Math.min(1, tween.t + dt / 0.85);
    const k = ease(tween.t);
    camera.position.lerpVectors(tween.fromPos, tween.toPos, k);
    controls.target.lerpVectors(tween.fromTarget, tween.toTarget, k);
    if (tween.t >= 1) tween = null;
  }
  const f = reduce ? 1 : Math.min(1, dt * 8);
  viewOff.x += (viewGoal.x - viewOff.x) * f;
  viewOff.y += (viewGoal.y - viewOff.y) * f;
  if (Math.abs(viewOff.x) + Math.abs(viewOff.y) > 0.5) camera.setViewOffset(viewGoal.w, viewGoal.h, viewOff.x, viewOff.y, viewGoal.w, viewGoal.h);
  else camera.clearViewOffset();

  controls.update();
  renderer.render(scene, camera);

  // keep each label just above its shape
  const w = stage.clientWidth, h = stage.clientHeight;
  items.forEach((it) => {
    v.set(it.p.at[0], it.g.position.y + it.top + 0.3, it.p.at[1]).project(camera);
    const off = v.z > 1 || it.drop === 0;
    it.btn.classList.toggle('hide', off);
    if (!off) it.btn.style.transform = `translate(${((v.x + 1) / 2) * w}px, ${((1 - v.y) / 2) * h}px) translate(-50%, -100%)`;
  });

  // a slow device: drop the shadows and the extra pixels once, after the intro
  if (!lowered && now - start > 3000) {
    frames++; slow += dt;
    if (frames === 90) {
      if (slow / frames > 0.04) {
        renderer.shadowMap.enabled = false; sun.castShadow = false; renderer.setPixelRatio(1);
        Object.values(mats).forEach((m) => { m.needsUpdate = true; });
        resize();
      }
      lowered = true;
    }
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
