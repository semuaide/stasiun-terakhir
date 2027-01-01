import * as THREE from "three";

export type GhostKind =
  | "endFigure"
  | "seated"
  | "windowRunner"
  | "hands"
  | "hanger"
  | "flickerCloser"
  | "crawler"
  | "whisper";

export interface GhostEncounter {
  id: string;
  kind: GhostKind;
  group: THREE.Group;
  head: THREE.Object3D | null;
  triggerZ: number;
  side: number;
  requiresBreath: boolean;
  started: boolean;
  done: boolean;
  hitArmed: boolean;
  timer: number;
  duration: number;
  flickerStep: number;
  baseZ: number;
  stingPlayed: boolean;
}

const PALE = 0xf3e6d4;
const HAIR = 0x12080c;
const DRESS = 0x1a1218;
const SOCKET = 0x050308;

function mat(color: number, emissive: number, intensity: number, extras: THREE.MeshStandardMaterialParameters = {}): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color,
    emissive,
    emissiveIntensity: intensity,
    roughness: 0.78,
    metalness: 0.04,
    ...extras,
  });
}

function addFace(parent: THREE.Object3D, y: number, z: number, scale = 1): THREE.Group {
  const face = new THREE.Group();
  face.position.set(0, y, z);

  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.18 * scale, 14, 12), mat(PALE, 0xffe2c4, 0.95));
  skull.scale.set(0.9, 1.22, 0.86);
  face.add(skull);

  const socketMat = new THREE.MeshBasicMaterial({ color: SOCKET });
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0xfff8e8 });
  [-1, 1].forEach((s) => {
    const sock = new THREE.Mesh(new THREE.SphereGeometry(0.052 * scale, 8, 8), socketMat);
    sock.position.set(s * 0.06 * scale, 0.02 * scale, 0.12 * scale);
    sock.scale.set(1.2, 1.45, 0.7);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.018 * scale, 8, 8), eyeMat);
    eye.position.set(s * 0.06 * scale, 0.018 * scale, 0.16 * scale);
    face.add(sock, eye);
  });

  const mouth = new THREE.Mesh(new THREE.SphereGeometry(0.028 * scale, 8, 8), socketMat);
  mouth.position.set(0, -0.07 * scale, 0.12 * scale);
  mouth.scale.set(1.4, 0.7, 0.5);
  face.add(mouth);

  const hairMat = mat(HAIR, 0x2a1018, 0.18);
  const cap = new THREE.Mesh(new THREE.SphereGeometry(0.175 * scale, 12, 10), hairMat);
  cap.position.set(0, 0.06 * scale, -0.02 * scale);
  cap.scale.set(1.05, 0.85, 1.05);
  face.add(cap);

  for (let i = 0; i < 9; i++) {
    const strand = new THREE.Mesh(new THREE.CylinderGeometry(0.02 * scale, 0.008 * scale, 0.92 * scale, 6), hairMat);
    const x = -0.16 * scale + i * 0.04 * scale;
    strand.position.set(x, -0.42 * scale, -0.05 * scale + (i % 2) * 0.02);
    strand.rotation.z = (i - 4) * 0.06;
    face.add(strand);
  }
  [-1, 1].forEach((s) => {
    const curtain = new THREE.Mesh(new THREE.BoxGeometry(0.07 * scale, 0.85 * scale, 0.05 * scale), hairMat);
    curtain.position.set(s * 0.16 * scale, -0.38 * scale, 0.02 * scale);
    face.add(curtain);
  });

  parent.add(face);
  return face;
}

function addBody(parent: THREE.Object3D, tall = 1): void {
  const dress = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.34, 1.15 * tall, 10), mat(DRESS, 0x3a2430, 0.28));
  dress.position.y = 0.62 * tall;
  parent.add(dress);
  const shoulders = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), mat(DRESS, 0x3a2430, 0.22));
  shoulders.scale.set(1.25, 0.5, 0.7);
  shoulders.position.y = 1.18 * tall;
  parent.add(shoulders);
  [-1, 1].forEach((s) => {
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.028, 0.72, 7), mat(PALE, 0xbba890, 0.35));
    arm.position.set(s * 0.26, 0.82 * tall, 0.04);
    arm.rotation.z = s * 0.18;
    parent.add(arm);
  });
}

export function createStandingGhost(): THREE.Group {
  const g = new THREE.Group();
  addBody(g, 1.08);
  addFace(g, 1.52, 0.04, 1.08);
  const glow = new THREE.PointLight(0xffe6c8, 2.6, 5.4);
  glow.position.set(0, 1.55, 0.35);
  g.add(glow);
  g.scale.setScalar(1.22);
  return g;
}

export function createSeatedGhost(): THREE.Group {
  const g = new THREE.Group();
  const dress = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.3, 0.62, 10), mat(DRESS, 0x3a2430, 0.3));
  dress.position.y = 0.52;
  g.add(dress);
  const lap = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.12, 0.38), mat(DRESS, 0x2a1820, 0.2));
  lap.position.set(0, 0.28, 0.12);
  g.add(lap);
  const head = addFace(g, 1.08, 0.06, 1.05);
  head.name = "head";
  const glow = new THREE.PointLight(0xffe0c0, 2.4, 4.6);
  glow.position.set(0, 1.1, 0.3);
  g.add(glow);
  g.scale.setScalar(1.18);
  return g;
}

export function createHangerGhost(): THREE.Group {
  const g = new THREE.Group();
  addBody(g, 0.95);
  addFace(g, 1.42, 0.02, 1.12);
  [-1, 1].forEach((s) => {
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.026, 0.55, 7), mat(PALE, 0xcbb79a, 0.4));
    arm.position.set(s * 0.12, 1.72, 0);
    arm.rotation.z = s * 0.15;
    g.add(arm);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), mat(PALE, 0xd8c4a8, 0.45));
    hand.position.set(s * 0.16, 1.98, 0);
    g.add(hand);
  });
  const glow = new THREE.PointLight(0xffd8b0, 2.5, 4.8);
  glow.position.set(0, 1.5, 0.3);
  g.add(glow);
  g.scale.setScalar(1.16);
  return g;
}

export function createCrawlerGhost(): THREE.Group {
  const g = new THREE.Group();
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.7, 8), mat(DRESS, 0x3a2430, 0.3));
  torso.rotation.z = Math.PI / 2;
  torso.position.set(0, 0.16, 0);
  g.add(torso);
  const head = addFace(g, 0.2, 0.38, 0.95);
  head.rotation.x = -0.4;
  [-1, 1].forEach((s) => {
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.024, 0.42, 6), mat(PALE, 0xcbb79a, 0.4));
    arm.rotation.z = Math.PI / 2;
    arm.position.set(s * 0.28, 0.1, 0.22);
    g.add(arm);
  });
  const glow = new THREE.PointLight(0xffd0a8, 2.3, 4.2);
  glow.position.set(0, 0.35, 0.4);
  g.add(glow);
  g.scale.setScalar(1.28);
  return g;
}

export function createHandsGhost(): THREE.Group {
  const g = new THREE.Group();
  const skin = mat(PALE, 0xd8c2a4, 0.7);
  [-1, 1].forEach((s) => {
    const palm = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.2, 0.04), skin);
    palm.position.set(s * 0.16, 0, 0);
    g.add(palm);
    for (let i = 0; i < 4; i++) {
      const finger = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.012, 0.16, 6), skin);
      finger.position.set(s * 0.16 - 0.05 + i * 0.034, 0.16, 0.01);
      g.add(finger);
    }
  });
  const face = addFace(g, -0.02, -0.08, 0.85);
  face.position.z = -0.12;
  const glow = new THREE.PointLight(0xffe8cc, 2.2, 3.6);
  glow.position.set(0, 0, 0.25);
  g.add(glow);
  g.scale.setScalar(1.35);
  return g;
}

export function createRunnerGhost(): THREE.Group {
  const g = createStandingGhost();
  g.scale.setScalar(0.92);
  return g;
}

export function createGhostFor(kind: GhostKind): THREE.Group {
  if (kind === "seated") return createSeatedGhost();
  if (kind === "hanger") return createHangerGhost();
  if (kind === "crawler") return createCrawlerGhost();
  if (kind === "hands") return createHandsGhost();
  if (kind === "windowRunner") return createRunnerGhost();
  return createStandingGhost();
}

const KIND_ORDER: GhostKind[] = [
  "endFigure",
  "seated",
  "windowRunner",
  "hands",
  "hanger",
  "flickerCloser",
  "crawler",
  "whisper",
];

export function encounterCountForCar(carIndex: number): number {
  return Math.min(9, 3 + carIndex);
}

export function kindsForCar(carIndex: number): GhostKind[] {
  const count = encounterCountForCar(carIndex);
  const kinds: GhostKind[] = [];
  for (let i = 0; i < count; i++) {
    kinds.push(KIND_ORDER[(i + carIndex - 1) % KIND_ORDER.length]);
  }
  if (!kinds.includes("endFigure")) kinds[0] = "endFigure";
  if (carIndex >= 2 && !kinds.includes("seated")) kinds[1] = "seated";
  if (carIndex >= 3 && !kinds.includes("hands")) kinds[2] = "hands";
  if (carIndex >= 4 && !kinds.includes("hanger")) kinds[3] = "hanger";
  if (carIndex >= 5 && !kinds.includes("crawler")) kinds[4] = "crawler";
  if (carIndex >= 6 && !kinds.includes("flickerCloser")) kinds[5] = "flickerCloser";
  return kinds;
}

export function warningFor(kind: GhostKind, requiresBreath: boolean): string {
  if (requiresBreath) {
    if (kind === "hands") return "TANGAN DI KACA — TAHAN NAPAS & MATIKAN SENTER!";
    if (kind === "crawler") return "SESUATU MERAYAP DI BAWAH KURSI — TAHAN NAPAS!";
    if (kind === "flickerCloser") return "SOSOK MAKIN DEKAT — TAHAN NAPAS!";
    if (kind === "hanger") return "SOSOK DI PEGANGAN — TAHAN NAPAS!";
    return "SOSOK DEKAT — TAHAN NAPAS!";
  }
  if (kind === "endFigure") return "SOSOK DI UJUNG GERBONG";
  if (kind === "seated") return "PENUMPANG DI KURSI...";
  if (kind === "windowRunner") return "BAYANGAN LARI DI LUAR JENDELA";
  if (kind === "whisper") return "BISIKAN DI TELINGA";
  if (kind === "hands") return "TANGAN MENEKAN KACA";
  if (kind === "hanger") return "SOSOK BERGANTUNG DI PEGANGAN";
  if (kind === "crawler") return "GERAKAN DI BAWAH KURSI";
  if (kind === "flickerCloser") return "LAMPU BERKEDIP — SOSOK MAJU";
  return "ADA YANG MENGINTAI";
}

function placeEncounter(kind: GhostKind, index: number, carIndex: number): GhostEncounter {
  const group = createGhostFor(kind);
  const side = index % 2 === 0 ? -1 : 1;
  const triggerZ = 7.4 - index * (14.2 / Math.max(1, encounterCountForCar(carIndex) - 0.2));
  const requiresBreath = kind === "hands" || kind === "crawler" || kind === "flickerCloser" || kind === "hanger" || (carIndex >= 4 && kind === "seated");

  if (kind === "endFigure") {
    group.position.set(0.08, 0, -8.2);
    group.rotation.y = 0;
  } else if (kind === "seated") {
    group.position.set(side * 0.92, 0.2, triggerZ);
    group.rotation.y = side === 1 ? -1.15 : 1.15;
  } else if (kind === "windowRunner") {
    group.position.set(side * 1.85, 0.15, triggerZ + 3);
    group.rotation.y = side === 1 ? -Math.PI / 2 : Math.PI / 2;
  } else if (kind === "hands") {
    group.position.set(side * 1.42, 1.48, triggerZ);
    group.rotation.y = side === 1 ? -Math.PI / 2 : Math.PI / 2;
  } else if (kind === "hanger") {
    group.position.set(side * 0.28, 0.18, triggerZ);
    group.rotation.y = side > 0 ? -0.25 : 0.25;
  } else if (kind === "crawler") {
    group.position.set(side * 0.72, 0.02, triggerZ);
    group.rotation.y = side === 1 ? -1.2 : 1.2;
  } else if (kind === "flickerCloser") {
    group.position.set(0.08, 0, triggerZ - 5.2);
    group.rotation.y = 0;
  } else {
    group.position.set(side * 0.72, 0, triggerZ);
    group.rotation.y = side > 0 ? -0.6 : 0.6;
  }

  group.visible = kind === "endFigure";
  const head = group.getObjectByName("head") ?? group.children.find((c) => c instanceof THREE.Group) ?? null;

  return {
    id: `${carIndex}-${index}-${kind}`,
    kind,
    group,
    head,
    triggerZ,
    side,
    requiresBreath,
    started: kind === "endFigure",
    done: false,
    hitArmed: false,
    timer: 0,
    duration: kind === "windowRunner" ? 2.4 : kind === "flickerCloser" ? 4.6 : 3.2,
    flickerStep: 0,
    baseZ: group.position.z,
    stingPlayed: false,
  };
}

export function spawnCarGhosts(root: THREE.Group, carIndex: number): GhostEncounter[] {
  const kinds = kindsForCar(carIndex);
  return kinds.map((kind, i) => {
    const enc = placeEncounter(kind, i, carIndex);
    root.add(enc.group);
    return enc;
  });
}

export function updateGhostEncounter(
  enc: GhostEncounter,
  dt: number,
  playerZ: number,
  holdingBreath: boolean,
  flashlightOn: boolean,
  lookingAt: boolean
): { justStarted: boolean; shouldHit: boolean; justFinished: boolean } {
  let justStarted = false;
  let shouldHit = false;
  let justFinished = false;

  if (!enc.started && playerZ < enc.triggerZ + 2.4) {
    enc.started = true;
    enc.group.visible = true;
    enc.timer = enc.duration;
    justStarted = true;
  }

  if (!enc.started || enc.done) {
    return { justStarted, shouldHit, justFinished };
  }

  enc.timer -= dt;
  const t = enc.duration - enc.timer;

  if (enc.kind === "endFigure") {
    enc.group.position.y = Math.sin(t * 2.2) * 0.02;
    if (flashlightOn && lookingAt && playerZ < enc.group.position.z + 8.5 && t > 1.1) {
      enc.group.visible = false;
      enc.done = true;
      justFinished = true;
    }
  } else if (enc.kind === "seated") {
    if (enc.head) {
      const target = lookingAt ? 0.85 : 0.15;
      enc.head.rotation.y += (target * enc.side - enc.head.rotation.y) * Math.min(1, dt * 3.2);
    }
    if (enc.timer <= 0 && playerZ < enc.triggerZ - 2.2) {
      enc.done = true;
      enc.group.visible = false;
      justFinished = true;
    }
  } else if (enc.kind === "windowRunner") {
    const prog = Math.min(1, t / enc.duration);
    enc.group.position.z = enc.triggerZ + 3.4 - prog * 8.2;
    enc.group.position.y = 0.2 + Math.abs(Math.sin(t * 10)) * 0.05;
    if (prog >= 1) {
      enc.done = true;
      enc.group.visible = false;
      justFinished = true;
    }
  } else if (enc.kind === "hands") {
    enc.group.position.z = playerZ - 1.6;
    const press = 0.04 + Math.sin(t * 8) * 0.03;
    enc.group.position.x = enc.side * (1.5 - press);
    if (enc.timer <= 0) {
      enc.done = true;
      enc.group.visible = false;
      justFinished = true;
    }
  } else if (enc.kind === "hanger") {
    enc.group.rotation.z = Math.sin(t * 3.4) * 0.18;
    enc.group.position.y = 0.22 + Math.sin(t * 2.6) * 0.04;
    if (enc.timer <= 0) {
      enc.done = true;
      enc.group.visible = false;
      justFinished = true;
    }
  } else if (enc.kind === "crawler") {
    const crawl = Math.min(1, t / 1.4);
    enc.group.position.x = enc.side * (1.15 - crawl * 0.55);
    enc.group.position.z = enc.triggerZ + Math.sin(t * 6) * 0.08;
    if (enc.timer <= 0) {
      enc.done = true;
      enc.group.visible = false;
      justFinished = true;
    }
  } else if (enc.kind === "flickerCloser") {
    const step = Math.min(4, Math.floor(t / 0.9));
    enc.flickerStep = step;
    enc.group.position.z = enc.baseZ + step * 1.15;
    enc.group.visible = Math.sin(t * 18) > -0.35;
    if (enc.timer <= 0) {
      enc.done = true;
      enc.group.visible = false;
      justFinished = true;
    }
  } else if (enc.kind === "whisper") {
    enc.group.position.z = playerZ - 1.1;
    enc.group.position.x = enc.side * 0.7;
    enc.group.visible = true;
    if (enc.timer <= 0) {
      enc.done = true;
      enc.group.visible = false;
      justFinished = true;
    }
  }

  if (enc.requiresBreath && enc.started && !enc.done && !holdingBreath) {
    enc.hitArmed = true;
    if (t > 0.55) shouldHit = true;
  }

  return { justStarted, shouldHit, justFinished };
}
