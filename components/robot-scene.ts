import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

/** The waving robot from the first screen. It is the same model the still pictures were made from. */

type Vec3 = [number, number, number];

const PI = Math.PI;
const ORANGE = "#DE4600";
const INK = "#1B1E29";

const glossy = (color: string, extra: THREE.MeshPhysicalMaterialParameters = {}) =>
  new THREE.MeshPhysicalMaterial({ color, roughness: 0.34, clearcoat: 0.7, clearcoatRoughness: 0.18, ...extra });

function mesh(
  geometry: THREE.BufferGeometry,
  material: THREE.Material,
  position: Vec3 = [0, 0, 0],
  rotation: Vec3 = [0, 0, 0],
  scale: Vec3 = [1, 1, 1],
) {
  const m = new THREE.Mesh(geometry, material);
  m.position.set(...position);
  m.rotation.set(...rotation);
  m.scale.set(...scale);
  m.castShadow = m.receiveShadow = true;
  return m;
}

function group(position: Vec3 = [0, 0, 0], rotation: Vec3 = [0, 0, 0], ...children: THREE.Object3D[]) {
  const g = new THREE.Group();
  g.position.set(...position);
  g.rotation.set(...rotation);
  if (children.length) g.add(...children);
  return g;
}

/** A flat plate with round corners and soft edges */
function plate(w: number, h: number, r: number, depth: number, bevel = 0.04) {
  const s = new THREE.Shape();
  const W = w - 2 * bevel,
    H = h - 2 * bevel,
    R = Math.max(r - bevel, 0.005),
    x = -W / 2,
    y = -H / 2;
  s.moveTo(x + R, y);
  s.lineTo(x + W - R, y);
  s.absarc(x + W - R, y + R, R, -PI / 2, 0);
  s.lineTo(x + W, y + H - R);
  s.absarc(x + W - R, y + H - R, R, 0, PI / 2);
  s.lineTo(x + R, y + H);
  s.absarc(x + R, y + H - R, R, PI / 2, PI);
  s.lineTo(x, y + R);
  s.absarc(x + R, y + R, R, PI, PI * 1.5);
  return new THREE.ExtrudeGeometry(s, {
    depth: depth - bevel,
    bevelEnabled: true,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 5,
    curveSegments: 18,
  });
}

/** Joins all parts that move together and have the same material, so there is much less to draw */
function* join(anchor: THREE.Object3D, moving: Set<THREE.Object3D>) {
  anchor.updateWorldMatrix(true, true);
  const back = anchor.matrixWorld.clone().invert();
  const same = new Map<THREE.Material, THREE.BufferGeometry[]>();
  const used: THREE.Mesh[] = [];
  const collect = (o: THREE.Object3D) => {
    for (const c of o.children) {
      if (moving.has(c)) continue;
      if (c instanceof THREE.Mesh) {
        const g = (c.geometry as THREE.BufferGeometry).index ? c.geometry.toNonIndexed() : c.geometry.clone();
        g.deleteAttribute("uv");
        g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(back, c.matrixWorld));
        same.set(c.material, [...(same.get(c.material) ?? []), g]);
        used.push(c);
      }
      collect(c);
    }
  };
  collect(anchor);
  for (const m of used) m.removeFromParent();
  for (const [material, parts] of same) {
    yield;
    const whole = mergeGeometries(parts);
    whole.computeBoundingSphere();
    anchor.add(mesh(whole, material));
  }
}

/** Builds the robot part by part. Every `yield` is a point where the page may do something else first. */
function* buildRobot() {
  const shell = glossy("#ECEBF3", { roughness: 0.32 });
  const ink = glossy(INK, { roughness: 0.22, clearcoat: 1 });
  const joint = glossy("#2B2F3A", { roughness: 0.45 });
  const orange = glossy(ORANGE);
  const rib = glossy(ORANGE, { roughness: 0.3, clearcoat: 1 });
  const mark = glossy("#E04A00", { emissive: "#E04A00", emissiveIntensity: 0.25 });
  const glow = new THREE.MeshBasicMaterial({ color: "#fff", toneMapped: false });
  const cheek = new THREE.MeshBasicMaterial({ color: "#FF6A42", toneMapped: false });

  function gear(radius: number, depth: number, hole: number) {
    const teeth = 12,
      step = (PI * 2) / teeth,
      s = new THREE.Shape();
    const at = (r: number, t: number): [number, number] => [Math.cos(t) * r * radius, Math.sin(t) * r * radius];
    s.moveTo(...at(0.8, 0));
    for (let i = 0; i < teeth; i++) {
      const b = i * step;
      s.lineTo(...at(0.8, b + step * 0.2));
      s.lineTo(...at(1, b + step * 0.32));
      s.lineTo(...at(1, b + step * 0.68));
      s.lineTo(...at(0.8, b + step * 0.8));
      s.lineTo(...at(0.8, b + step));
    }
    const h = new THREE.Path();
    h.absarc(0, 0, hole * radius, 0, PI * 2, true);
    s.holes.push(h);
    const g = new THREE.ExtrudeGeometry(s, {
      depth,
      bevelEnabled: true,
      bevelSize: 0.02 * radius,
      bevelThickness: 0.03 * radius,
      bevelSegments: 3,
      curveSegments: 28,
    });
    return mesh(g, orange, [0, 0, -depth / 2]);
  }

  function finger(x: number, y: number, z: number, tilt: number, bend: number, length: number) {
    return group(
      [x, y, z],
      [bend, 0, tilt],
      mesh(new THREE.CapsuleGeometry(0.088, length, 8, 18), ink, [0, -length / 2, 0]),
    );
  }
  function hand(open: boolean) {
    const g = group(
      [0, 0, 0],
      [0, 0, 0],
      mesh(new THREE.SphereGeometry(0.27, 32, 24), ink, [0, -0.18, 0], [0, 0, 0], [1, 1, 0.74]),
    );
    if (open)
      g.add(
        finger(-0.19, -0.33, 0, -0.34, 0, 0.26),
        finger(0, -0.38, 0, 0, 0, 0.3),
        finger(0.19, -0.33, 0, 0.34, 0, 0.26),
        finger(-0.22, -0.12, 0.02, -1.15, 0, 0.22),
      );
    else
      g.add(
        finger(-0.16, -0.33, 0.06, 0, -1.1, 0.16),
        finger(0, -0.36, 0.06, 0, -1.1, 0.18),
        finger(0.16, -0.33, 0.06, 0, -1.1, 0.16),
        finger(-0.2, -0.14, 0.1, -0.5, -1, 0.16),
      );
    return g;
  }
  function arm(side: 1 | -1, upper: Vec3, lower: Vec3, open: boolean, wrist: Vec3) {
    const shoulder = group([side * 1.13, 0.42, 0], upper);
    const elbow = group([0, -0.92, 0], lower);
    const palm = group([0, -0.86, 0], wrist, hand(open));
    if (side > 0) palm.scale.x = -1;
    shoulder.add(
      mesh(new THREE.SphereGeometry(0.33, 36, 28), joint),
      mesh(new THREE.CapsuleGeometry(0.215, 0.5, 12, 28), shell, [0, -0.46, 0]),
      elbow,
    );
    elbow.add(
      mesh(new THREE.SphereGeometry(0.235, 36, 28), joint),
      mesh(new THREE.CapsuleGeometry(0.235, 0.42, 12, 28), shell, [0, -0.42, 0]),
      mesh(new THREE.TorusGeometry(0.2, 0.075, 18, 44), orange, [0, -0.74, 0], [PI / 2, 0, 0]),
      palm,
    );
    return { shoulder, elbow, palm };
  }

  const body = new THREE.Group();
  body.add(
    mesh(new RoundedBoxGeometry(2.02, 2.1, 1.3, 10, 0.55), shell, [0, -0.2, 0]),
    mesh(new THREE.CylinderGeometry(0.36, 0.42, 0.5, 40), joint, [0, 0.94, 0]),
    mesh(new THREE.TorusGeometry(0.4, 0.07, 18, 52), joint, [0, 0.92, 0], [PI / 2, 0, 0]),
    mesh(new THREE.CylinderGeometry(0.8, 0.7, 0.5, 56), joint, [0, -1.38, 0], [0, 0, 0], [1, 1, 0.72]),
  );

  // The logo on the chest
  const unit = 0.098;
  const bar = (x: number, y: number, length: number) =>
    mesh(
      new THREE.CapsuleGeometry(unit * 0.95, Math.max(length * unit - 1.9 * unit, 0.001), 10, 24),
      mark,
      [x * unit, y * unit, 0.16],
      [0, 0, PI / 2],
      [1, 1, 0.6],
    );
  body.add(
    group(
      [0, -0.08, 0.58],
      [0, 0, 0],
      mesh(plate(1.12, 1.12, 0.3, 0.12), ink),
      bar(0, 2.7, 7.2),
      bar(-0.95, 0, 5.3),
      bar(-2.65, -2.7, 1.9),
      bar(-0.1, -2.7, 1.9),
    ),
  );

  yield;

  // Head
  const head = group([0, 1.98, 0]);
  head.add(
    mesh(new RoundedBoxGeometry(2.42, 1.78, 1.75, 12, 0.62), shell),
    mesh(plate(1.98, 1.22, 0.5, 0.32, 0.06), ink, [0, -0.12, 0.62]),
  );
  const eyes: THREE.Mesh[] = [];
  for (const x of [-0.43, 0.43]) {
    const eye = mesh(new THREE.CapsuleGeometry(0.135, 0.17, 12, 28), glow, [x, -0.02, 0.95], [0, 0, 0], [1, 1, 0.35]);
    eyes.push(eye);
    head.add(
      eye,
      mesh(new THREE.CapsuleGeometry(0.05, 0.1, 8, 18), cheek, [x * 1.62, -0.34, 0.95], [0, 0, PI / 2], [1, 1, 0.4]),
    );
  }
  head.add(mesh(new THREE.TorusGeometry(0.15, 0.043, 16, 40, PI), glow, [0, -0.3, 0.975], [0, 0, PI]));
  const gears: THREE.Mesh[] = [];
  for (const x of [-1, 1]) {
    const g = gear(0.52, 0.16, 0.4);
    gears.push(g);
    head.add(
      mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.2, 48), joint, [x * 1.25, -0.06, 0], [0, 0, PI / 2]),
      group([x * 1.42, -0.06, 0], [0, PI / 2, 0], g),
      mesh(new THREE.SphereGeometry(0.17, 28, 20), ink, [x * 1.42, -0.06, 0]),
    );
  }

  yield;

  // Hard hat
  const hat = group([0, 0.42, -0.02], [-0.07, 0, 0]);
  const hatInk = glossy(INK, { roughness: 0.28, clearcoat: 1 });
  hat.add(
    mesh(
      new THREE.SphereGeometry(1.24, 64, 36, 0, PI * 2, 0, PI / 2),
      hatInk,
      [0, 0.06, 0],
      [0, 0, 0],
      [1, 0.86, 0.88],
    ),
    mesh(new THREE.CylinderGeometry(1.36, 1.42, 0.13, 80), hatInk, [0, 0.05, 0.1], [0, 0, 0], [1, 1, 0.95]),
    mesh(new THREE.TorusGeometry(1.385, 0.066, 18, 100), hatInk, [0, 0.045, 0.1], [PI / 2, 0, 0], [1, 0.95, 1]),
  );
  for (const x of [-0.34, 0, 0.34])
    hat.add(
      mesh(
        new THREE.TorusGeometry(1.24 * Math.cos(Math.asin(x / 1.24)), x ? 0.07 : 0.1, 16, 72, PI),
        rib,
        [x, 0.075, 0],
        [0, PI / 2, 0],
        [0.89, 0.875, 1],
      ),
    );
  const emblem = gear(0.27, 0.06, 0.38);
  gears.push(emblem);
  hat.add(
    group(
      [0, 0.52, 1.03],
      [-0.42, 0, 0],
      mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.1, 56), shell, [0, 0, 0], [PI / 2, 0, 0]),
      group([0, 0, 0.08], [0, 0, 0], emblem),
    ),
  );
  head.add(hat);
  yield;

  const resting = arm(-1, [0.1, 0, -0.98], [-0.35, 0, 1.86], false, [0, 0, 0]);
  const waving = arm(1, [0.05, 0, 2.02], [0.1, 0, 0.86], true, [0, 0.2, 0.1]);
  body.add(head, resting.shoulder, waving.shoulder);

  const root = group([0, 0, 0], [0, -0.16, 0], body);
  const moving = new Set<THREE.Object3D>([head, waving.elbow, waving.palm, ...eyes, ...gears]);
  for (const part of [waving.palm, waving.elbow, head, body]) {
    yield;
    yield* join(part, moving);
  }
  return { root, body, head, eyes, gears, waving };
}

const LOOK: Vec3 = [0.02, -0.12, -0.09];

/**
 * Draws the robot on the canvas. Returns a function that stops it and frees the memory.
 * The light version is for phones: fewer frames, and it holds still while the page scrolls.
 */
export function startRobot(canvas: HTMLCanvasElement, light: boolean, onReady: () => void) {
  let ended = false;
  const undo: (() => void)[] = [];
  const stop = () => {
    ended = true;
    while (undo.length) undo.pop()!();
  };
  let scrolled = -1000;
  const onScroll = () => (scrolled = performance.now());
  window.addEventListener("scroll", onScroll, { passive: true });
  undo.push(() => window.removeEventListener("scroll", onScroll));
  const busy = () => document.documentElement.dataset.menu || (light && performance.now() - scrolled < 250);
  /** A short pause between heavy steps, so the page can answer a tap. Waits longer while a phone scrolls or shows its menu. */
  const breathe = async () => {
    do await new Promise((next) => setTimeout(next, light ? 16 : 0));
    while (!ended && busy());
    return !ended;
  };
  // If 3D fails on this device, everything is cleared and the still picture stays
  build(canvas, light, onReady, breathe, undo).catch(stop);
  return stop;
}

async function build(
  canvas: HTMLCanvasElement,
  light: boolean,
  onReady: () => void,
  breathe: () => Promise<boolean>,
  undo: (() => void)[],
) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  // Asking for errors makes the page wait for the graphics chip
  renderer.debug.checkShaderErrors = process.env.NODE_ENV !== "production";
  undo.push(() => renderer.dispose());
  if (!(await breathe())) return;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, 0.03, 0.1, 100, { size: light ? 128 : 256 });
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.62;
  undo.push(() => {
    environment.dispose();
    room.dispose();
    pmrem.dispose();
  });
  if (!(await breathe())) return;

  const key = new THREE.DirectionalLight("#fff", 2.3);
  key.position.set(-4, 7, 7);
  key.castShadow = true;
  key.shadow.mapSize.setScalar(light ? 1024 : 2048);
  Object.assign(key.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5 });
  key.shadow.radius = 5;
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.02;
  const warm = new THREE.DirectionalLight("#FFE8DA", 3);
  warm.position.set(6, 4, -4);
  const cool = new THREE.DirectionalLight("#fff", 2.6);
  cool.position.set(-6, 5, -3);
  scene.add(key, warm, cool);

  const camera = new THREE.PerspectiveCamera(24, 1040 / 900, 0.1, 100);
  camera.position.set(0, 1.25, 12.4);
  camera.lookAt(0, 1.1, 0);

  const work = buildRobot();
  let step = work.next();
  while (!step.done) {
    if (!(await breathe())) return;
    step = work.next();
  }
  const robot = step.value;
  scene.add(robot.root);
  undo.push(() =>
    scene.traverse((o) => {
      if (o instanceof THREE.Mesh) {
        o.geometry.dispose();
        (o.material as THREE.Material).dispose();
      }
    }),
  );
  if (!(await breathe())) return;

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, light ? 1.6 : 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();
  // The graphics chip prepares the materials on its own while the page stays free
  await renderer.compileAsync(scene, camera);
  if (!(await breathe())) return;
  const sizes = new ResizeObserver(resize);
  sizes.observe(canvas);
  undo.push(() => sizes.disconnect());

  // Where the visitor's pointer is, from -1 to 1 around the robot's face
  const aim = { x: 0, y: 0 },
    now = { x: 0, y: 0 };
  const onPointer = (e: PointerEvent) => {
    if (e.pointerType === "touch") return;
    const box = canvas.getBoundingClientRect();
    aim.x = THREE.MathUtils.clamp((e.clientX - (box.left + box.width * 0.5)) / (window.innerWidth * 0.5), -1, 1);
    aim.y = THREE.MathUtils.clamp((e.clientY - (box.top + box.height * 0.35)) / (window.innerHeight * 0.6), -1, 1);
  };
  window.addEventListener("pointermove", onPointer, { passive: true });
  undo.push(() => window.removeEventListener("pointermove", onPointer));

  let t = 0,
    last = 0,
    ready = false;
  const frame = (ms: number) => {
    const dt = Math.min((ms - last) / 1000, 0.05);
    last = ms;
    t += dt;
    const ease = 1 - Math.exp(-dt * 6);
    now.x += (aim.x - now.x) * ease;
    now.y += (aim.y - now.y) * ease;

    const leave = light ? 0 : Math.min(window.scrollY / 650, 1);
    robot.head.rotation.set(
      LOOK[0] + leave * 0.3 + now.y * 0.24 + Math.sin(t * 1.1) * 0.012,
      LOOK[1] + now.x * 0.5,
      LOOK[2] + Math.sin(t * 0.9) * 0.018,
    );
    robot.body.position.y = Math.sin(t * 1.7) * 0.025;
    robot.body.rotation.y = now.x * 0.08 - leave * 0.55;

    // Waves for about two seconds, then rests for a while
    const cycle = t % 7;
    const wave = cycle < 2.4 ? Math.sin(cycle * 8) * Math.sin((cycle / 2.4) * PI) : 0;
    robot.waving.elbow.rotation.z = 0.86 + wave * 0.22;
    robot.waving.palm.rotation.z = 0.1 + wave * 0.18;

    const blink = t % 4.3;
    const open = blink > 4.12 ? Math.max(0.12, Math.abs((blink - 4.21) / 0.09)) : 1;
    for (const eye of robot.eyes) eye.scale.y = open;
    for (const g of robot.gears) g.rotation.z = t * 0.5;

    renderer.render(scene, camera);
    if (!ready) {
      ready = true;
      onReady();
    }
  };

  // Only draws while the robot is on screen
  let id = 0,
    timer = 0,
    onScreen = false;
  const loop = (ms: number) => {
    // Hidden behind the open phone menu, so there is nothing to draw
    if (!document.documentElement.dataset.menu) frame(ms);
    if (light) timer = window.setTimeout(() => (id = requestAnimationFrame(loop)), 24);
    else id = requestAnimationFrame(loop);
  };
  const rest = () => {
    cancelAnimationFrame(id);
    window.clearTimeout(timer);
  };
  const play = () => {
    rest();
    if (onScreen) id = requestAnimationFrame(loop);
  };
  const seen = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    play();
  });
  seen.observe(canvas);
  const onScroll = () => {
    rest();
    timer = window.setTimeout(play, 180);
  };
  if (light) window.addEventListener("scroll", onScroll, { passive: true });

  undo.push(() => {
    onScreen = false;
    rest();
    window.removeEventListener("scroll", onScroll);
    seen.disconnect();
  });
}
