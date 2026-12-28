import { STITCH_RATE } from "./sound";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

const LOOP = 7;
const NEEDLE_S = 1.7;
const STEP = 0.075;
const BED_Y = 0.42;
const FRONT_Z = 1.35;
const CLOTH_W = 3.1;

export type MachineHandle = {
  setSpeed: (v: number) => void;
  setThread: (hex: string) => void;
  setPointer: (x: number, y: number) => void;
  pace: () => { speed: number; turn: number };
  setRunning: (v: boolean) => void;
  dispose: () => void;
};

const seamX = (t: number) => Math.sin(t * 1.5) * 0.42 + Math.sin(t * 0.67) * 0.16;

function decal(text: string) {
  const c = document.createElement("canvas");
  c.width = 1400;
  c.height = 400;
  const g = c.getContext("2d")!;
  const gold = g.createLinearGradient(0, 0, 1400, 400);
  gold.addColorStop(0, "#f6d27a");
  gold.addColorStop(0.5, "#fff0b8");
  gold.addColorStop(1, "#d99a2b");
  g.strokeStyle = g.fillStyle = gold;
  g.lineCap = "round";
  g.font = `190px ${getComputedStyle(document.documentElement).getPropertyValue("--font-rozha") || "serif"}`;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(text, 700, 205);
  const vine = (dir: number) => {
    g.save();
    g.translate(700, 200);
    g.scale(dir, 1);
    g.lineWidth = 7;
    g.beginPath();
    g.moveTo(300, 0);
    g.bezierCurveTo(400, -130, 470, 130, 620, 0);
    g.stroke();
    for (const [x, y, r] of [[360, -52, -0.6], [430, 8, 0.7], [500, 58, 0.5], [570, 34, -0.7], [636, -8, 0]] as const) {
      g.save();
      g.translate(x, y);
      g.rotate(r);
      g.beginPath();
      g.moveTo(0, 0);
      g.bezierCurveTo(16, -48, 62, -44, 56, -6);
      g.bezierCurveTo(50, 22, 14, 18, 0, 0);
      g.fill();
      g.restore();
    }
    g.restore();
  };
  vine(1);
  vine(-1);
  g.lineWidth = 5;
  for (const y of [28, 372]) {
    g.beginPath();
    g.moveTo(60, y);
    g.lineTo(1340, y);
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function wood() {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 256;
  const g = c.getContext("2d")!;
  g.fillStyle = "#7d3417";
  g.fillRect(0, 0, 1024, 256);
  for (let i = 0; i < 90; i++) {
    g.strokeStyle = i % 3 ? "rgba(40,10,6,.22)" : "rgba(255,170,90,.16)";
    g.lineWidth = 1 + (i % 4);
    g.beginPath();
    const y = i * 3;
    g.moveTo(0, y);
    for (let x = 0; x <= 1024; x += 32) g.lineTo(x, y + Math.sin(x / 130 + i * 0.35) * 7);
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function createMachine(canvas: HTMLCanvasElement, opts: { text: string; thread: string; still: boolean; onStitch: () => void; onReady: () => void }): MachineHandle {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 0.84;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer);
  const env = pm.fromScene(new RoomEnvironment(), 0.03).texture;
  scene.environment = env;
  scene.environmentIntensity = 0.72;
  const camera = new THREE.PerspectiveCamera(27, 1, 0.1, 80);

  const sun = new THREE.DirectionalLight("#fff1dc", 2.7);
  sun.position.set(-4.5, 8, 6);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -6, right: 7, top: 6, bottom: -6 });
  sun.shadow.bias = -0.0008;
  sun.shadow.normalBias = 0.03;
  scene.add(sun);
  const rim = new THREE.DirectionalLight("#b98bff", 2.2);
  rim.position.set(6, 4, -6);
  scene.add(rim);

  const enamel = new THREE.MeshPhysicalMaterial({ color: "#2a0826", roughness: 0.28, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.06 });
  const steel = new THREE.MeshStandardMaterial({ color: "#e6e3ea", roughness: 0.2, metalness: 1 });
  const brass = new THREE.MeshStandardMaterial({ color: "#eab04a", roughness: 0.24, metalness: 1 });
  const timber = new THREE.MeshPhysicalMaterial({ map: wood(), roughness: 0.45, clearcoat: 0.6, clearcoatRoughness: 0.25 });
  const threadMat = new THREE.MeshStandardMaterial({ color: opts.thread, roughness: 0.55 });

  const root = new THREE.Group();
  scene.add(root);
  const add = (geo: THREE.BufferGeometry, mat: THREE.Material, x = 0, y = 0, z = 0, parent: THREE.Object3D = root) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = m.receiveShadow = true;
    parent.add(m);
    return m;
  };
  const cyl = (r1: number, r2: number, h: number, seg = 32) => new THREE.CylinderGeometry(r1, r2, h, seg);

  add(new RoundedBoxGeometry(7.1, 0.72, 2.75, 5, 0.12), timber, 1.75, -0.38, 0);
  add(new RoundedBoxGeometry(6.4, 0.42, 2.1, 5, 0.12), enamel, 1.75, 0.18, 0);
  const trim = add(new RoundedBoxGeometry(6.44, 0.05, 2.14, 3, 0.02), brass, 1.75, 0.03, 0);
  trim.castShadow = false;

  const s = new THREE.Shape();
  s.moveTo(3.05, 0.3);
  s.bezierCurveTo(3.12, 1.1, 3.35, 2.05, 2.7, 2.22);
  s.bezierCurveTo(2.0, 2.34, 1.2, 2.2, 0.72, 2.32);
  s.bezierCurveTo(0.48, 2.36, 0.5, 2.02, 0.44, 1.72);
  s.lineTo(-0.36, 1.72);
  s.bezierCurveTo(-0.52, 2.2, -0.56, 2.9, -0.36, 3.2);
  s.bezierCurveTo(-0.1, 3.58, 0.6, 3.46, 1.2, 3.38);
  s.bezierCurveTo(2.2, 3.26, 3.0, 3.3, 3.7, 3.46);
  s.bezierCurveTo(4.5, 3.6, 4.72, 3.1, 4.55, 2.5);
  s.bezierCurveTo(4.42, 1.9, 4.62, 1.0, 4.85, 0.3);
  s.closePath();
  let bodyGeo: THREE.BufferGeometry = new THREE.ExtrudeGeometry(s, { depth: 0.52, bevelEnabled: true, bevelThickness: 0.24, bevelSize: 0.2, bevelSegments: 12, curveSegments: 48 });
  bodyGeo.deleteAttribute("uv");
  bodyGeo.deleteAttribute("normal");
  bodyGeo = mergeVertices(bodyGeo, 0.0008);
  bodyGeo.computeVertexNormals();
  bodyGeo.translate(0, 0, -0.26);
  add(bodyGeo, enamel);

  const dec = decal(opts.text);
  const decMat = new THREE.MeshStandardMaterial({ map: dec, transparent: true, metalness: 0.75, roughness: 0.3, polygonOffset: true, polygonOffsetFactor: -2 });
  const d1 = add(new THREE.PlaneGeometry(2.85, 0.82), decMat, 2.02, 2.8, 0.505);
  d1.castShadow = false;
  d1.rotation.z = 0.01;
  const ring = add(new THREE.TorusGeometry(0.36, 0.028, 12, 60), brass, 3.86, 1.5, 0.5);
  ring.castShadow = false;
  add(new THREE.CircleGeometry(0.22, 40), brass, 3.86, 1.5, 0.503).castShadow = false;
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    add(new THREE.SphereGeometry(0.035, 12, 12), brass, 3.86 + Math.cos(a) * 0.29, 1.5 + Math.sin(a) * 0.29, 0.5).castShadow = false;
  }

  const wheel = new THREE.Group();
  wheel.position.set(5.1, 2.92, 0);
  wheel.rotation.y = Math.PI / 2;
  root.add(wheel);
  add(new THREE.TorusGeometry(0.86, 0.13, 20, 72), enamel, 0, 0, 0, wheel);
  add(new THREE.TorusGeometry(0.86, 0.05, 12, 72), brass, 0, 0, 0.115, wheel);
  const hub = add(cyl(0.24, 0.24, 0.5), brass, 0, 0, -0.1, wheel);
  hub.rotation.x = Math.PI / 2;
  for (let i = 0; i < 6; i++) {
    const sp = add(cyl(0.05, 0.075, 0.8, 14), enamel, 0, 0, 0, wheel);
    const a = (i / 6) * Math.PI * 2;
    sp.position.set(Math.cos(a) * 0.45, Math.sin(a) * 0.45, 0);
    sp.rotation.z = a + Math.PI / 2;
  }
  const knob = add(new THREE.CapsuleGeometry(0.11, 0.34, 8, 20), timber, 0.64, 0, 0.4, wheel);
  knob.rotation.x = Math.PI / 2;
  const axle = add(cyl(0.15, 0.15, 0.6), steel, 4.75, 2.92, 0);
  axle.rotation.z = Math.PI / 2;

  const spool = new THREE.Group();
  spool.position.set(2.65, 3.52, 0);
  root.add(spool);
  add(cyl(0.035, 0.035, 1.05), steel, 0, 0.42, 0, spool);
  add(cyl(0.3, 0.32, 0.08), timber, 0, 0.1, 0, spool);
  add(cyl(0.32, 0.3, 0.08), timber, 0, 0.78, 0, spool);
  const cone = add(cyl(0.25, 0.25, 0.6, 40), threadMat, 0, 0.44, 0, spool);
  for (let i = 0; i < 9; i++) {
    const r = add(new THREE.TorusGeometry(0.25, 0.024, 8, 40), threadMat, 0, 0.17 + i * 0.066, 0, spool);
    r.rotation.x = Math.PI / 2 + 0.04;
  }
  cone.castShadow = true;

  const face = add(new RoundedBoxGeometry(0.62, 1.2, 0.05, 4, 0.02), steel, 0.03, 2.55, 0.5);
  face.castShadow = false;
  const tension = add(cyl(0.17, 0.17, 0.09), brass, 0.03, 2.28, 0.58);
  tension.rotation.x = Math.PI / 2;
  const tk = add(cyl(0.09, 0.09, 0.16), steel, 0.03, 2.28, 0.64);
  tk.rotation.x = Math.PI / 2;
  const lever = add(new RoundedBoxGeometry(0.07, 0.5, 0.06, 3, 0.02), steel, 0.03, 2.9, 0.58);
  add(cyl(0.05, 0.05, 0.5), steel, 0.6, 3.62, 0);

  const bar = new THREE.Group();
  root.add(bar);
  add(cyl(0.075, 0.075, 1.3), steel, 0, 1.65, 0.12, bar);
  add(cyl(0.11, 0.11, 0.2), brass, 0, 1.06, 0.12, bar);
  add(cyl(0.022, 0.006, 0.62, 12), steel, 0, 0.72, 0.12, bar);
  add(cyl(0.06, 0.06, 1.25), steel, 0, 1.25, -0.16);
  const foot = add(new RoundedBoxGeometry(0.4, 0.05, 0.5, 3, 0.02), steel, 0, BED_Y + 0.09, 0.0);
  foot.scale.set(1, 1, 1);
  for (const x of [-0.13, 0.13]) add(new RoundedBoxGeometry(0.12, 0.045, 0.34, 3, 0.02), steel, x, BED_Y + 0.085, 0.36);

  const segs = Array.from({ length: 6 }, () => {
    const m = add(cyl(0.014, 0.014, 1, 6), threadMat);
    m.castShadow = false;
    return m;
  });
  const up = new THREE.Vector3(0, 1, 0);
  const va = new THREE.Vector3();
  const link = (m: THREE.Mesh, a: THREE.Vector3, b: THREE.Vector3) => {
    va.subVectors(b, a);
    const len = va.length();
    m.position.copy(a).addScaledVector(va, 0.5);
    m.scale.set(1, len, 1);
    m.quaternion.setFromUnitVectors(up, va.normalize());
  };

  const W = 768;
  const H = Math.round((W * LOOP) / CLOTH_W / 2) * 2;
  const base = document.createElement("canvas");
  const work = document.createElement("canvas");
  base.width = work.width = W;
  base.height = work.height = H;
  const bg = base.getContext("2d")!;
  const wg = work.getContext("2d")!;
  bg.fillStyle = "#ee3c00";
  bg.fillRect(0, 0, W, H);
  for (let y = 0; y < H; y += 2) {
    bg.fillStyle = y % 4 ? "rgba(255,160,70,.13)" : "rgba(130,20,0,.10)";
    bg.fillRect(0, y, W, 1);
  }
  bg.fillStyle = "#ffc95a";
  const rows = 14;
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < 7; c++) {
      const x = ((c + (r % 2) / 2) * W) / 6.5 + 6;
      const y = ((r + 0.5) * H) / rows;
      for (let p = 0; p < 6; p++) {
        const a = (p / 6) * Math.PI * 2;
        bg.beginPath();
        bg.ellipse(x + Math.cos(a) * 7, y + Math.sin(a) * 7, 6, 3, a, 0, 7);
        bg.fill();
      }
    }
  wg.drawImage(base, 0, 0);
  const tex = new THREE.CanvasTexture(work);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  tex.generateMipmaps = false;
  tex.minFilter = THREE.LinearFilter;

  const NX = 26;
  const NS = 84;
  const LEN = 6.6;
  const cloth = new THREE.PlaneGeometry(1, 1, NX, NS);
  const pos = cloth.attributes.position as THREE.BufferAttribute;
  const uv = cloth.attributes.uv as THREE.BufferAttribute;
  for (let j = 0; j <= NS; j++) for (let i = 0; i <= NX; i++) uv.setXY(j * (NX + 1) + i, i / NX, (j / NS) * (LEN / LOOP));
  const clothMat = new THREE.MeshPhysicalMaterial({ map: tex, side: THREE.DoubleSide, roughness: 0.62, sheen: 0.35, sheenColor: new THREE.Color("#ff9a4d"), sheenRoughness: 0.5, envMapIntensity: 0.55 });
  const clothMesh = new THREE.Mesh(cloth, clothMat);
  clothMesh.castShadow = clothMesh.receiveShadow = true;
  clothMesh.frustumCulled = false;
  root.add(clothMesh);

  const flat = NEEDLE_S + FRONT_Z - 0.12;
  const shape = (t: number, shift: number) => {
    for (let j = 0; j <= NS; j++) {
      const len = (j / NS) * LEN;
      let y = BED_Y + 0.045;
      let z = len - NEEDLE_S + 0.12;
      const o = len - flat;
      let hang = 0;
      if (o > 0) {
        const R = 0.34;
        const arc = (Math.PI / 2) * R;
        if (o < arc) {
          const a = o / R;
          z = FRONT_Z + Math.sin(a) * R;
          y = BED_Y + 0.045 - (1 - Math.cos(a)) * R;
        } else {
          hang = o - arc;
          z = FRONT_Z + R + hang * 0.12;
          y = BED_Y + 0.045 - R - hang;
        }
      }
      const h = Math.min(1, hang / 1.6);
      for (let i = 0; i <= NX; i++) {
        const u = i / NX - 0.5;
        const fold = Math.sin(u * 17 + t * 0.7 + hang * 0.5) * 0.17 * h + Math.sin(u * 7 - t * 0.5) * 0.1 * h;
        const edge = Math.max(0, Math.abs(u) - 0.3) * 0.12 * Math.sin(len * 4 + u * 9);
        pos.setXYZ(j * (NX + 1) + i, u * CLOTH_W * (1 - 0.1 * h) + shift, y + (o > 0 ? 0 : edge), z + fold);
      }
    }
    pos.needsUpdate = true;
    cloth.computeVertexNormals();
  };

  let thread = opts.thread;
  let fed = 0;
  let shown = 0;
  let count = 0;
  const px = (m: number) => (0.5 + seamX(m) / CLOTH_W) * W;
  const py = (m: number) => ((((m % LOOP) + LOOP) % LOOP) / LOOP) * H;
  const stitch = (m: number, notify = true) => {
    const y0 = py(m);
    const y1 = y0 + (STEP / LOOP) * H * 0.6;
    const aheadY = py(m + NEEDLE_S + 0.1);
    const band = (STEP / LOOP) * H + 3;
    wg.drawImage(base, 0, aheadY, W, band, 0, aheadY, W, band);
    if (aheadY + band > H) wg.drawImage(base, 0, 0, W, band, 0, 0, W, band);
    const line = (x0: number, ya: number, x1: number, yb: number, w: number, col: string) => {
      wg.strokeStyle = "rgba(60,0,10,.45)";
      wg.lineWidth = w;
      wg.beginPath();
      wg.moveTo(x0 + 2, ya + 3);
      wg.lineTo(x1 + 2, yb + 3);
      wg.stroke();
      wg.strokeStyle = col;
      wg.beginPath();
      wg.moveTo(x0, ya);
      wg.lineTo(x1, yb);
      wg.stroke();
    };
    wg.lineCap = "round";
    const x0 = px(m);
    const x1 = px(m + STEP * 0.6);
    line(x0, y0, x1, y1, 11, thread);
    const k = count % 10;
    if (k === 0 && y0 > 70 && y0 < H - 70) {
      const side = (count / 10) % 2 ? 1 : -1;
      for (let i = 0; i < 9; i++) {
        const f = i / 8;
        const cx = x0 + side * (16 + f * 62);
        const cy = y0 - f * 34;
        const hw = Math.sin(f * Math.PI) * 17 + 2;
        line(cx - side * 4, cy - hw, cx + side * 5, cy + hw, 7, thread);
      }
      const ox = x0 - side * 38;
      for (let p = 0; p < 8; p++) {
        const a = (p / 8) * Math.PI * 2;
        line(ox + Math.cos(a) * 5, y0 + Math.sin(a) * 5, ox + Math.cos(a) * 17, y0 + Math.sin(a) * 18, 6.5, "#fff2d8");
      }
    }
    count++;
    tex.needsUpdate = true;
    if (notify) opts.onStitch();
  };

  let speed = 0;
  let target = 0.1;
  let phase = 0;
  for (let i = 0; i < 64; i++) {
    stitch(fed, false);
    fed += STEP;
  }
  count = 0;
  shown = fed;

  const ptr = new THREE.Vector2();
  const cam = new THREE.Vector2();
  const look = new THREE.Vector3();
  let w = 0;
  let h = 0;
  const size = () => {
    const r = canvas.getBoundingClientRect();
    if (!r.width || (r.width === w && r.height === h)) return;
    w = r.width;
    h = r.height;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(size);
  ro.observe(canvas);
  size();

  const pts = Array.from({ length: 7 }, () => new THREE.Vector3());
  const draw = (t: number) => {
    const ny = Math.cos(phase) * 0.2;
    bar.position.y = ny;
    lever.position.y = 2.95 - Math.cos(phase + 0.7) * 0.17;
    wheel.rotation.z = -phase;
    spool.rotation.y = phase * 0.3;
    const cur = shown;
    shape(t, -seamX(cur));
    tex.offset.y = -((cur / LOOP) % 1);
    const jit = Math.sin(phase * 2) * 0.012 * speed;
    root.position.y = jit;
    pts[0].set(2.42, 4.0, 0.05);
    pts[1].set(0.6, 3.88, 0);
    pts[2].set(0.16, 3.2, 0.5);
    pts[3].set(0.06, 2.12, 0.62);
    pts[4].set(0.03, lever.position.y + 0.22, 0.62);
    pts[5].set(0.03, 1.12 + ny, 0.24);
    pts[6].set(0, 0.62 + ny, 0.13);
    segs.forEach((m, i) => link(m, pts[i], pts[i + 1]));
    cam.lerp(ptr, 0.05);
    const tall = camera.aspect < 0.95;
    const mid = camera.aspect < 1.35;
    const dist = tall ? 8.05 / (0.48 * camera.aspect) : mid ? 19 : 15.6;
    const az = -0.42 + cam.x * 0.26;
    look.set(tall ? 1.95 : mid ? 0.45 : Math.max(-2.2, Math.min(0.1, 5.6 - 3.745 * camera.aspect)), tall ? 4.75 - 8.05 / camera.aspect / 2 + 8.05 * 0.5 : 1.42, 0.2);
    camera.position.set(look.x + Math.sin(az) * dist, (tall ? look.y + 3.6 : 4.6) - cam.y * 1.1, Math.cos(az) * dist);
    camera.lookAt(look);
    renderer.render(scene, camera);
  };

  let raf = 0;
  let on = true;
  let last = performance.now();
  const tick = (now: number) => {
    raf = 0;
    if (!on) return;
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    speed += (target - speed) * Math.min(1, dt * 4);
    const dp = speed * dt * Math.PI * 2 * STITCH_RATE;
    const before = Math.floor(phase / (Math.PI * 2));
    phase += dp;
    const after = Math.floor(phase / (Math.PI * 2));
    for (let i = before; i < after; i++) {
      stitch(fed);
      fed += STEP;
    }
    shown = fed + ((phase / (Math.PI * 2)) % 1) * STEP - STEP;
    draw(now / 1000);
    if (!opts.still || speed > 0.01) raf = requestAnimationFrame(tick);
  };
  const wake = () => {
    if (!raf && on) {
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }
  };
  if (opts.still) target = 0;
  draw(0);
  opts.onReady();
  wake();

  return {
    setSpeed: (v) => {
      target = v;
      wake();
    },
    setThread: (hex) => {
      thread = hex;
      threadMat.color.set(hex);
      wake();
    },
    setPointer: (x, y) => ptr.set(x, y),
    pace: () => ({ speed, turn: (phase / (Math.PI * 2)) % 1 }),
    setRunning: (v) => {
      on = v;
      if (v) wake();
      else {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    },
    dispose: () => {
      on = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
      });
      [enamel, steel, brass, timber, threadMat, clothMat, decMat].forEach((m) => m.dispose());
      tex.dispose();
      dec.dispose();
      env.dispose();
      pm.dispose();
      renderer.dispose();
    },
  };
}
