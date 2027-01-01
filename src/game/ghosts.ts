import * as THREE from "three";

export type GhostKind =
  | "endFigure"
  | "seated"
  | "windowRunner"
  | "hands"
  | "hanger"
  | "flickerCloser"
  | "crawler"
  | "whisper"
  | "pocong"
  | "kuntilanak";

export interface GhostEncounter {
  id: string;
  kind: GhostKind;
  group: THREE.Group;
  head: THREE.Object3D | null;
  triggerZ: number;
  side: number;
  requiresBreath: boolean;
  movesOnlyInDark: boolean;
  jumpScare: boolean;
  started: boolean;
  done: boolean;
  hitArmed: boolean;
  timer: number;
  duration: number;
  flickerStep: number;
  baseZ: number;
  stingPlayed: boolean;
  twitch: number;
}

const SKIN = 0xc5d0bc;
const SKIN_DARK = 0x6d7868;
const HAIR = 0x070506;
const CLOTH = 0xcfc8b8;
const CLOTH_DIRTY = 0x9a9284;
const SHROUD = 0xd8d2c4;

function skinMat(opacity = 0.86): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: SKIN,
    emissive: 0x4a5a48,
    emissiveIntensity: 0.55,
    roughness: 0.92,
    metalness: 0.02,
    transparent: true,
    opacity,
  });
}

function clothMat(color: number, opacity = 0.84): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color,
    emissive: 0x2a2822,
    emissiveIntensity: 0.12,
    roughness: 0.95,
    transparent: true,
    opacity,
    side: THREE.DoubleSide,
  });
}

function hairMat(): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: HAIR,
    emissive: 0x12080c,
    emissiveIntensity: 0.08,
    roughness: 1,
    transparent: true,
    opacity: 0.94,
  });
}

function addGauntFace(parent: THREE.Object3D, y: number, z: number, scale = 1, hairCover = 0.55): THREE.Group {
  const face = new THREE.Group();
  face.name = "head";
  face.position.set(0, y, z);

  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.17 * scale, 16, 14), skinMat());
  skull.scale.set(0.78, 1.42, 0.82);
  face.add(skull);

  const cheekL = new THREE.Mesh(new THREE.SphereGeometry(0.045 * scale, 8, 8), skinMat(0.7));
  cheekL.position.set(-0.07 * scale, -0.02 * scale, 0.06 * scale);
  cheekL.scale.set(0.7, 1.1, 0.45);
  const cheekR = cheekL.clone();
  cheekR.position.x *= -1;
  face.add(cheekL, cheekR);

  const socketMat = new THREE.MeshBasicMaterial({ color: 0x020303 });
  const pinMat = new THREE.MeshBasicMaterial({ color: 0xb7c8b0 });
  [-1, 1].forEach((s) => {
    const sock = new THREE.Mesh(new THREE.SphereGeometry(0.055 * scale, 10, 8), socketMat);
    sock.position.set(s * 0.052 * scale, 0.04 * scale, 0.11 * scale);
    sock.scale.set(1.05, 1.4, 0.5);
    const pin = new THREE.Mesh(new THREE.SphereGeometry(0.01 * scale, 6, 6), pinMat);
    pin.position.set(s * 0.052 * scale, 0.035 * scale, 0.132 * scale);
    face.add(sock, pin);
  });

  const jaw = new THREE.Mesh(new THREE.SphereGeometry(0.08 * scale, 10, 8), skinMat());
  jaw.position.set(0.01 * scale, -0.18 * scale, 0.06 * scale);
  jaw.scale.set(0.9, 1.7, 0.72);
  face.add(jaw);

  const mouth = new THREE.Mesh(new THREE.SphereGeometry(0.055 * scale, 8, 8), socketMat);
  mouth.position.set(0, -0.15 * scale, 0.12 * scale);
  mouth.scale.set(0.75, 1.7, 0.4);
  face.add(mouth);

  const hair = hairMat();
  const cap = new THREE.Mesh(new THREE.SphereGeometry(0.16 * scale, 12, 10), hair);
  cap.position.set(0.01 * scale, 0.08 * scale, -0.03 * scale);
  cap.scale.set(1.05, 0.9, 1.02);
  face.add(cap);

  const strands = 14;
  for (let i = 0; i < strands; i++) {
    const len = (0.85 + (i % 4) * 0.12) * scale;
    const strand = new THREE.Mesh(new THREE.CylinderGeometry(0.012 * scale, 0.004 * scale, len, 5), hair);
    const x = (-0.14 + i * 0.022) * scale;
    strand.position.set(x, -0.38 * scale - (i % 3) * 0.04 * scale, -0.02 * scale);
    strand.rotation.z = (i - strands / 2) * 0.045;
    strand.rotation.x = 0.08 + (i % 2) * 0.06;
    face.add(strand);
  }

  const veil = new THREE.Mesh(new THREE.BoxGeometry(0.06 * scale, 0.55 * scale, 0.025 * scale), hair);
  veil.position.set(-0.12 * scale, -0.18 * scale, 0.08 * scale);
  veil.rotation.z = 0.12;
  face.add(veil);
  void hairCover;

  parent.add(face);
  return face;
}

function addLongArm(parent: THREE.Object3D, side: number, y: number, len: number, bend = 0.15): THREE.Group {
  const arm = new THREE.Group();
  const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.022, len * 0.55, 6), skinMat());
  upper.position.y = -len * 0.22;
  const lower = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.014, len * 0.62, 6), skinMat());
  lower.position.set(side * 0.02, -len * 0.72, 0.04);
  lower.rotation.z = side * bend;
  arm.add(upper, lower);
  for (let i = 0; i < 4; i++) {
    const finger = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.004, 0.16, 4), skinMat());
    finger.position.set(side * 0.03 + (i - 1.5) * 0.018, -len * 1.05, 0.06);
    finger.rotation.x = 0.35;
    arm.add(finger);
  }
  arm.position.set(side * 0.2, y, 0.02);
  arm.rotation.z = side * 0.12;
  parent.add(arm);
  return arm;
}

function addRim(parent: THREE.Object3D, y: number): void {
  const rim = new THREE.PointLight(0xcfe8dc, 1.15, 3.4);
  rim.position.set(0.15, y, -0.35);
  parent.add(rim);
  const fill = new THREE.PointLight(0x6d7d70, 0.35, 2.2);
  fill.position.set(0, y - 0.2, 0.4);
  parent.add(fill);
}

function markFlicker(group: THREE.Group): void {
  group.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.isMesh && mesh.material && !Array.isArray(mesh.material)) {
      mesh.material.transparent = true;
    }
  });
}

export function createKuntilanak(): THREE.Group {
  const g = new THREE.Group();
  g.name = "kuntilanak";
  const dress = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.38, 1.45, 10), clothMat(CLOTH, 0.8));
  dress.position.y = 0.78;
  g.add(dress);
  const hem = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.42, 0.18, 10), clothMat(CLOTH_DIRTY, 0.72));
  hem.position.y = 0.08;
  g.add(hem);
  addGauntFace(g, 1.62, 0.03, 1.05, 0.85);
  addLongArm(g, -1, 1.38, 0.95, 0.22);
  addLongArm(g, 1, 1.38, 0.98, 0.18);
  addRim(g, 1.55);
  g.scale.setScalar(1.08);
  markFlicker(g);
  return g;
}

export function createPocong(): THREE.Group {
  const g = new THREE.Group();
  g.name = "pocong";
  const wrap = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.28, 1.55, 10), clothMat(SHROUD, 0.9));
  wrap.position.y = 0.82;
  g.add(wrap);
  const knotHead = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), clothMat(CLOTH_DIRTY, 0.95));
  knotHead.position.set(0, 1.68, 0);
  knotHead.scale.set(0.8, 1.3, 0.8);
  g.add(knotHead);
  const knotFoot = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 8), clothMat(CLOTH_DIRTY, 0.95));
  knotFoot.position.set(0, 0.08, 0);
  g.add(knotFoot);
  const face = addGauntFace(g, 1.42, 0.12, 0.92, 0.25);
  face.scale.setScalar(0.92);
  addRim(g, 1.4);
  markFlicker(g);
  return g;
}

export function createCrawlerGhost(): THREE.Group {
  const g = new THREE.Group();
  g.name = "crawler";
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 0.72, 8), clothMat(CLOTH_DIRTY, 0.86));
  torso.rotation.x = Math.PI / 2;
  torso.position.set(0, 0.22, 0);
  g.add(torso);
  const spine = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), skinMat());
  spine.position.set(0, 0.28, -0.05);
  spine.scale.set(1.1, 0.6, 1.4);
  g.add(spine);

  const face = addGauntFace(g, 0.34, 0.42, 0.95, 0.7);
  face.rotation.x = -0.85;
  face.rotation.z = 0.25;

  const limb = (x: number, z: number, back: boolean) => {
    const gLimb = new THREE.Group();
    const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.018, 0.38, 5), skinMat());
    upper.position.y = -0.12;
    upper.rotation.x = back ? 0.9 : -0.7;
    const lower = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.01, 0.4, 5), skinMat());
    lower.position.set(0, -0.28, back ? -0.12 : 0.14);
    lower.rotation.x = back ? -1.15 : 1.05;
    gLimb.add(upper, lower);
    for (let i = 0; i < 3; i++) {
      const finger = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.003, 0.12, 4), skinMat());
      finger.position.set((i - 1) * 0.02, -0.46, back ? -0.16 : 0.2);
      gLimb.add(finger);
    }
    gLimb.position.set(x, 0.28, z);
    g.add(gLimb);
  };
  limb(-0.16, 0.22, false);
  limb(0.16, 0.22, false);
  limb(-0.14, -0.28, true);
  limb(0.14, -0.28, true);

  addRim(g, 0.4);
  g.scale.setScalar(1.2);
  markFlicker(g);
  return g;
}

export function createHandsGhost(): THREE.Group {
  const g = new THREE.Group();
  g.name = "hands";
  [-1, 1].forEach((s) => {
    const palm = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.14, 0.03), skinMat(0.9));
    palm.position.set(s * 0.14, 0, 0);
    g.add(palm);
    for (let i = 0; i < 4; i++) {
      const finger = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.006, 0.28, 5), skinMat(0.9));
      finger.position.set(s * 0.14 - 0.04 + i * 0.026, 0.18, 0.01);
      finger.rotation.x = -0.15;
      g.add(finger);
    }
    const thumb = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.006, 0.14, 5), skinMat(0.9));
    thumb.position.set(s * 0.22, 0.02, 0.02);
    thumb.rotation.z = s * 0.9;
    g.add(thumb);
  });
  const face = addGauntFace(g, -0.08, -0.16, 0.9, 0.8);
  face.position.z = -0.18;
  addRim(g, 0.1);
  g.scale.setScalar(1.25);
  markFlicker(g);
  return g;
}

export function createHangerGhost(): THREE.Group {
  const g = createKuntilanak();
  g.name = "hanger";
  g.position.y = 0.15;
  return g;
}

export function createGhostFor(kind: GhostKind): THREE.Group {
  if (kind === "crawler") return createCrawlerGhost();
  if (kind === "hands") return createHandsGhost();
  if (kind === "pocong" || kind === "flickerCloser" || kind === "windowRunner") return createPocong();
  if (kind === "hanger") return createHangerGhost();
  return createKuntilanak();
}

const KIND_ORDER: GhostKind[] = [
  "kuntilanak",
  "endFigure",
  "seated",
  "pocong",
  "windowRunner",
  "hands",
  "hanger",
  "flickerCloser",
  "crawler",
  "whisper",
];

export function encounterCountForCar(carIndex: number): number {
  return Math.min(10, 4 + carIndex);
}

export function kindsForCar(carIndex: number): GhostKind[] {
  const count = encounterCountForCar(carIndex);
  const kinds: GhostKind[] = [];
  for (let i = 0; i < count; i++) {
    kinds.push(KIND_ORDER[(i + carIndex - 1) % KIND_ORDER.length]);
  }
  if (!kinds.includes("kuntilanak")) kinds[0] = "kuntilanak";
  if (!kinds.includes("endFigure")) kinds[Math.min(1, kinds.length - 1)] = "endFigure";
  if (carIndex >= 2 && !kinds.includes("pocong")) kinds[Math.min(2, kinds.length - 1)] = "pocong";
  if (carIndex >= 3 && !kinds.includes("crawler")) kinds[Math.min(3, kinds.length - 1)] = "crawler";
  if (carIndex >= 2 && !kinds.includes("seated")) kinds[Math.min(4, kinds.length - 1)] = "seated";
  if (carIndex >= 3 && !kinds.includes("hands")) kinds[Math.min(5, kinds.length - 1)] = "hands";
  return kinds;
}

export function warningFor(kind: GhostKind, requiresBreath: boolean): string {
  if (requiresBreath) {
    if (kind === "hands") return "TANGAN DI KACA — TAHAN NAPAS & MATIKAN SENTER!";
    if (kind === "crawler") return "PERAYAP DI BAWAH KURSI — TAHAN NAPAS!";
    if (kind === "flickerCloser" || kind === "pocong") return "POCONG MENDEKAT — TAHAN NAPAS!";
    if (kind === "hanger") return "KUNTILANAK DI PEGANGAN — TAHAN NAPAS!";
    if (kind === "kuntilanak" || kind === "endFigure") return "KUNTILANAK — TAHAN NAPAS!";
    return "SOSOK DEKAT — TAHAN NAPAS!";
  }
  if (kind === "endFigure" || kind === "kuntilanak") return "KUNTILANAK DI UJUNG GERBONG";
  if (kind === "seated") return "SOSOK DUDUK DI KURSI...";
  if (kind === "windowRunner") return "POCONG MELOMPAT DI LUAR JENDELA";
  if (kind === "whisper") return "BISIKAN DI TELINGA";
  if (kind === "hands") return "TANGAN KURUS MENEKAN KACA";
  if (kind === "hanger") return "SOSOK BERGANTUNG DI PEGANGAN";
  if (kind === "crawler") return "GERAKAN DI BAWAH KURSI";
  if (kind === "flickerCloser" || kind === "pocong") return "POCONG MUNCUL SAAT LAMPU PADAM";
  return "ADA YANG MENGINTAI";
}

function placeEncounter(kind: GhostKind, index: number, carIndex: number): GhostEncounter {
  const group = createGhostFor(kind);
  const side = index % 2 === 0 ? -1 : 1;
  const triggerZ = 7.4 - index * (14.2 / Math.max(1, encounterCountForCar(carIndex) - 0.2));
  const requiresBreath =
    kind === "hands" ||
    kind === "crawler" ||
    kind === "flickerCloser" ||
    kind === "hanger" ||
    kind === "pocong" ||
    (carIndex >= 3 && (kind === "seated" || kind === "kuntilanak"));
  const movesOnlyInDark = kind === "pocong" || kind === "flickerCloser" || kind === "whisper" || kind === "crawler";
  const jumpScare = kind === "hands" || kind === "crawler" || kind === "kuntilanak" || kind === "flickerCloser";

  if (kind === "endFigure" || kind === "kuntilanak") {
    group.position.set(0.06, kind === "kuntilanak" ? 0.12 : 0, -8.0);
    group.rotation.y = 0;
  } else if (kind === "seated") {
    group.position.set(side * 0.9, 0.05, triggerZ);
    group.rotation.y = side === 1 ? -1.05 : 1.05;
    group.scale.multiplyScalar(0.92);
  } else if (kind === "windowRunner") {
    group.position.set(side * 1.55, 0.05, triggerZ + 1.2);
    group.rotation.y = side === 1 ? -Math.PI / 2 : Math.PI / 2;
  } else if (kind === "hands") {
    group.position.set(side * 1.38, 1.42, triggerZ);
    group.rotation.y = side === 1 ? -Math.PI / 2 : Math.PI / 2;
  } else if (kind === "hanger") {
    group.position.set(side * 0.22, 0.35, triggerZ);
    group.rotation.y = side > 0 ? -0.2 : 0.2;
  } else if (kind === "crawler") {
    group.position.set(side * 0.62, 0.0, triggerZ);
    group.rotation.y = side === 1 ? -1.15 : 1.15;
  } else if (kind === "flickerCloser" || kind === "pocong") {
    group.position.set(0.05, 0, kind === "flickerCloser" ? triggerZ - 4.8 : triggerZ);
    group.rotation.y = 0;
  } else {
    group.position.set(side * 0.55, 0.1, triggerZ);
    group.rotation.y = side > 0 ? -0.45 : 0.45;
  }

  const head = (group.getObjectByName("head") as THREE.Object3D | null) ?? null;
  group.visible = kind === "endFigure" || kind === "kuntilanak";

  return {
    id: `${carIndex}-${index}-${kind}`,
    kind,
    group,
    head,
    triggerZ,
    side,
    requiresBreath,
    movesOnlyInDark,
    jumpScare,
    started: kind === "endFigure" || kind === "kuntilanak",
    done: false,
    hitArmed: false,
    timer: 0,
    duration: kind === "windowRunner" ? 2.6 : kind === "flickerCloser" || kind === "pocong" ? 4.8 : 3.4,
    flickerStep: 0,
    baseZ: group.position.z,
    stingPlayed: false,
    twitch: 0,
  };
}

export function spawnCarGhosts(root: THREE.Group, carIndex: number): GhostEncounter[] {
  return kindsForCar(carIndex).map((kind, i) => {
    const enc = placeEncounter(kind, i, carIndex);
    root.add(enc.group);
    return enc;
  });
}

function flickerOpacity(group: THREE.Group, t: number): void {
  const pulse = 0.62 + Math.abs(Math.sin(t * 17.0)) * 0.28;
  group.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (!mesh.isMesh || !mesh.material || Array.isArray(mesh.material)) return;
    const mat = mesh.material as THREE.MeshStandardMaterial;
    if (mat.opacity !== undefined && mat.transparent) {
      mat.opacity = Math.min(0.95, pulse);
    }
  });
}

function twitchPose(enc: GhostEncounter, t: number): void {
  const step = Math.floor(t * 7);
  if (step === enc.twitch) return;
  enc.twitch = step;
  const j = ((step * 17) % 9) - 4;
  enc.group.rotation.z = j * 0.025;
  if (enc.head) {
    enc.head.rotation.z = j * 0.04;
    enc.head.rotation.x += (j % 2 === 0 ? 0.08 : -0.05);
  }
}

export function updateGhostEncounter(
  enc: GhostEncounter,
  dt: number,
  playerZ: number,
  holdingBreath: boolean,
  flashlightOn: boolean,
  lookingAt: boolean,
  playerYaw: number
): { justStarted: boolean; shouldHit: boolean; justFinished: boolean; jump: boolean } {
  let justStarted = false;
  let shouldHit = false;
  let justFinished = false;
  let jump = false;

  if (!enc.started && playerZ < enc.triggerZ + 2.4) {
    enc.started = true;
    enc.group.visible = true;
    enc.timer = enc.duration;
    justStarted = true;
    jump = enc.jumpScare;
  }

  if (!enc.started || enc.done) {
    return { justStarted, shouldHit, justFinished, jump };
  }

  enc.timer -= dt;
  const t = enc.duration - enc.timer;
  const canMove = !enc.movesOnlyInDark || !flashlightOn;
  flickerOpacity(enc.group, t);
  twitchPose(enc, t);

  if (enc.head && lookingAt) {
    enc.head.rotation.y += (0 - enc.head.rotation.y) * Math.min(1, dt * 8);
  }

  if (enc.kind === "endFigure" || enc.kind === "kuntilanak") {
    enc.group.position.y = (enc.kind === "kuntilanak" ? 0.16 : 0.02) + Math.sin(t * 1.6) * 0.04;
    if (canMove && flashlightOn && lookingAt && playerZ < enc.group.position.z + 7.2 && t > 1.4) {
      enc.group.visible = false;
      enc.done = true;
      justFinished = true;
    }
  } else if (enc.kind === "seated") {
    if (enc.head) {
      const target = lookingAt ? 0.9 : 0.1;
      enc.head.rotation.y = target * enc.side;
    }
    if (enc.timer <= 0 && playerZ < enc.triggerZ - 2.2) {
      enc.done = true;
      enc.group.visible = false;
      justFinished = true;
    }
  } else if (enc.kind === "windowRunner") {
    if (canMove) {
      const prog = Math.min(1, t / enc.duration);
      enc.group.position.z = enc.triggerZ + 3.4 - prog * 8.2;
      enc.group.position.y = 0.08 + (Math.floor(t * 6) % 2) * 0.12;
    }
    if (enc.timer <= 0) {
      enc.done = true;
      enc.group.visible = false;
      justFinished = true;
    }
  } else if (enc.kind === "hands") {
    enc.group.position.z = playerZ - 1.45;
    const press = 0.03 + (Math.floor(t * 8) % 2) * 0.04;
    enc.group.position.x = enc.side * (1.42 - press);
    if (enc.timer <= 0) {
      enc.done = true;
      enc.group.visible = false;
      justFinished = true;
    }
  } else if (enc.kind === "hanger") {
    enc.group.rotation.z = ((Math.floor(t * 5) % 5) - 2) * 0.05;
    enc.group.position.y = 0.32 + Math.sin(t * 2.2) * 0.05;
    if (enc.timer <= 0) {
      enc.done = true;
      enc.group.visible = false;
      justFinished = true;
    }
  } else if (enc.kind === "crawler") {
    if (canMove) {
      const crawl = Math.min(1, t / 1.6);
      enc.group.position.x = enc.side * (0.95 - crawl * 0.5);
      enc.group.position.z = enc.triggerZ + ((Math.floor(t * 9) % 3) - 1) * 0.05;
      enc.group.rotation.x = (Math.floor(t * 9) % 2) * 0.08;
    }
    if (enc.timer <= 0) {
      enc.done = true;
      enc.group.visible = false;
      justFinished = true;
    }
  } else if (enc.kind === "flickerCloser" || enc.kind === "pocong") {
    if (canMove) {
      const step = Math.min(5, Math.floor(t / 0.7));
      enc.flickerStep = step;
      enc.group.position.z = enc.baseZ + step * 0.85;
      enc.group.position.y = (step % 2) * 0.16;
    }
    enc.group.visible = !flashlightOn || Math.sin(t * 16) > -0.15;
    if (enc.timer <= 0) {
      enc.done = true;
      enc.group.visible = false;
      justFinished = true;
    }
  } else if (enc.kind === "whisper") {
    const behind = Math.abs(playerYaw) > 2.2;
    enc.group.position.z = behind ? playerZ - 1.3 : playerZ + 1.15;
    enc.group.position.x = enc.side * 0.45;
    enc.group.visible = behind || !flashlightOn;
    if (enc.timer <= 0) {
      enc.done = true;
      enc.group.visible = false;
      justFinished = true;
    }
  }

  if (enc.requiresBreath && enc.started && !enc.done && !holdingBreath) {
    enc.hitArmed = true;
    if (t > 0.7) shouldHit = true;
  }

  return { justStarted, shouldHit, justFinished, jump };
}
