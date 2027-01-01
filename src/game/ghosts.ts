import * as THREE from "three";
import { dressTexture, faceMaps, hairCardTexture, shroudTexture, type FaceStyle } from "./faces";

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

const SKIN = 0x1e2622;
const HAIR = 0x070506;

function skinMat(opacity = 0.92): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: SKIN,
    emissive: 0x080a09,
    emissiveIntensity: 0.02,
    roughness: 0.94,
    metalness: 0.02,
    transparent: true,
    opacity,
  });
}

function handMat(): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: 0x141a18,
    emissive: 0x050706,
    emissiveIntensity: 0.01,
    roughness: 0.96,
    metalness: 0.01,
    transparent: true,
    opacity: 0.96,
  });
}

function clothMat(color: number, map: THREE.Texture | null, opacity = 0.94): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color,
    map: map ?? undefined,
    emissive: 0x080706,
    emissiveIntensity: 0.015,
    roughness: 0.96,
    transparent: true,
    opacity,
    side: THREE.DoubleSide,
  });
}

function faceMaterial(style: FaceStyle): THREE.MeshStandardMaterial {
  const maps = faceMaps(style);
  return new THREE.MeshStandardMaterial({
    map: maps.map,
    bumpMap: maps.bump,
    bumpScale: 0.045,
    color: 0x6a726c,
    emissive: 0x070908,
    emissiveIntensity: 0.015,
    roughness: 0.9,
    metalness: 0.03,
  });
}

function addHairCards(face: THREE.Group, scale: number, coverMost: boolean): void {
  const tex = hairCardTexture();
  const mat = new THREE.MeshStandardMaterial({
    map: tex,
    transparent: true,
    alphaTest: 0.2,
    color: 0x0a0809,
    roughness: 0.45,
    metalness: 0.15,
    side: THREE.DoubleSide,
    emissive: 0x050406,
    emissiveIntensity: 0.04,
  });
  const count = coverMost ? 22 : 10;
  for (let i = 0; i < count; i++) {
    const card = new THREE.Mesh(new THREE.PlaneGeometry(0.045 * scale, (0.95 + (i % 5) * 0.08) * scale), mat);
    const x = coverMost ? -0.16 * scale + i * 0.015 * scale : -0.15 * scale + (i % 5) * 0.07 * scale;
    const z = coverMost ? 0.15 * scale : -0.02 * scale;
    const gap = coverMost && i >= 11 && i <= 15;
    card.position.set(gap ? x + 0.11 * scale : x, -0.38 * scale, gap ? z - 0.05 * scale : z);
    if (gap) card.visible = i !== 13;
    card.rotation.y = (i - count / 2) * 0.04;
    card.rotation.z = (i - count / 2) * 0.02;
    if (coverMost && i === 16) card.position.x += 0.05 * scale;
    face.add(card);
  }
  const cap = new THREE.Mesh(
    new THREE.SphereGeometry(0.175 * scale, 14, 10),
    new THREE.MeshStandardMaterial({ color: HAIR, roughness: 0.4, metalness: 0.12 })
  );
  cap.position.set(0, 0.08 * scale, -0.03 * scale);
  cap.scale.set(1.02, 0.78, 1.0);
  face.add(cap);
}

function addGauntFace(parent: THREE.Object3D, y: number, z: number, scale = 1, style: FaceStyle = "kuntilanak", hair = true): THREE.Group {
  const face = new THREE.Group();
  face.name = "head";
  face.position.set(0, y, z);

  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.17 * scale, 28, 22), faceMaterial(style));
  skull.scale.set(0.82, 1.28, 0.9);
  skull.rotation.y = -Math.PI / 2;
  face.add(skull);

  const jaw = new THREE.Mesh(new THREE.SphereGeometry(0.09 * scale, 16, 12), faceMaterial(style));
  jaw.position.set(0, -0.2 * scale, 0.03 * scale);
  jaw.scale.set(0.78, 1.15, 0.7);
  jaw.rotation.y = -Math.PI / 2;
  face.add(jaw);

  if (hair) addHairCards(face, scale, style === "kuntilanak");
  parent.add(face);
  return face;
}

function addLongArm(parent: THREE.Object3D, side: number, y: number, len: number, bend = 0.15): THREE.Group {
  const arm = new THREE.Group();
  const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.016, len * 0.55, 6), skinMat());
  upper.position.y = -len * 0.22;
  const lower = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.01, len * 0.62, 6), skinMat());
  lower.position.set(side * 0.02, -len * 0.72, 0.04);
  lower.rotation.z = side * bend;
  arm.add(upper, lower);
  const nailMat = new THREE.MeshStandardMaterial({ color: 0x2a2420, roughness: 0.4 });
  for (let i = 0; i < 4; i++) {
    const finger = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.0035, 0.2, 4), skinMat());
    finger.position.set(side * 0.03 + (i - 1.5) * 0.016, -len * 1.08, 0.06);
    finger.rotation.x = 0.4;
    const nail = new THREE.Mesh(new THREE.ConeGeometry(0.005, 0.035, 4), nailMat);
    nail.position.set(side * 0.03 + (i - 1.5) * 0.016, -len * 1.2, 0.1);
    nail.rotation.x = 0.8;
    arm.add(finger, nail);
  }
  arm.position.set(side * 0.18, y, 0.02);
  arm.rotation.z = side * 0.08;
  parent.add(arm);
  return arm;
}

function addRim(parent: THREE.Object3D, y: number): void {
  const rim = new THREE.PointLight(0x8aa098, 0.7, 2.4);
  rim.position.set(0.22, y + 0.15, -0.42);
  parent.add(rim);
  const fill = new THREE.PointLight(0x2a322e, 0.06, 1.4);
  fill.position.set(0, y - 0.15, 0.35);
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
  const dress = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.34, 1.48, 12), clothMat(0x1a1416, dressTexture(), 0.96));
  dress.position.y = 0.78;
  g.add(dress);
  const hem = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.38, 0.16, 12), clothMat(0x120e10, dressTexture(), 0.94));
  hem.position.y = 0.08;
  g.add(hem);
  addGauntFace(g, 1.62, 0.03, 1.08, "kuntilanak", true);
  addLongArm(g, -1, 1.4, 1.05, 0.28);
  addLongArm(g, 1, 1.4, 1.08, 0.22);
  addRim(g, 1.55);
  g.scale.setScalar(1.08);
  markFlicker(g);
  return g;
}

export function createPocong(): THREE.Group {
  const g = new THREE.Group();
  g.name = "pocong";
  const wrap = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.27, 1.52, 14), clothMat(0x4e402c, shroudTexture(), 0.97));
  wrap.position.y = 0.8;
  g.add(wrap);
  const knotHead = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 8), clothMat(0x3e3222, shroudTexture(), 0.98));
  knotHead.position.set(0.01, 1.66, -0.01);
  knotHead.scale.set(0.75, 1.35, 0.7);
  g.add(knotHead);
  const knotFoot = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), clothMat(0x342a1c, shroudTexture(), 0.98));
  knotFoot.position.set(0, 0.07, 0);
  g.add(knotFoot);
  const face = addGauntFace(g, 1.4, 0.13, 0.86, "pocong", false);
  face.scale.setScalar(0.9);
  addRim(g, 1.4);
  markFlicker(g);
  return g;
}

export function createCrawlerGhost(): THREE.Group {
  const g = new THREE.Group();
  g.name = "crawler";
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 0.72, 8), clothMat(0x2a2420, dressTexture(), 0.94));
  torso.rotation.x = Math.PI / 2;
  torso.position.set(0, 0.22, 0);
  g.add(torso);
  const spine = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), skinMat());
  spine.position.set(0, 0.28, -0.05);
  spine.scale.set(1.1, 0.6, 1.4);
  g.add(spine);

  const face = addGauntFace(g, 0.34, 0.42, 0.95, "crawler", false);
  face.rotation.x = -0.95;
  face.rotation.z = 0.08;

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
    const palm = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.14, 0.03), handMat());
    palm.position.set(s * 0.14, 0, 0);
    g.add(palm);
    for (let i = 0; i < 4; i++) {
      const finger = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.006, 0.28, 5), handMat());
      finger.position.set(s * 0.14 - 0.04 + i * 0.026, 0.18, 0.01);
      finger.rotation.x = -0.15;
      g.add(finger);
    }
    const thumb = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.006, 0.14, 5), handMat());
    thumb.position.set(s * 0.22, 0.02, 0.02);
    thumb.rotation.z = s * 0.9;
    g.add(thumb);
  });
  const face = addGauntFace(g, -0.08, -0.16, 0.95, "kuntilanak", true);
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
  const watched = lookingAt && flashlightOn;
  const canMove = !watched && (!enc.movesOnlyInDark || !flashlightOn);
  flickerOpacity(enc.group, t);
  twitchPose(enc, t);

  if (enc.head && lookingAt) {
    const snap = Math.floor(t * 6) % 2 === 0 ? 0.55 : -0.15;
    enc.head.rotation.z = snap;
    enc.head.rotation.y = enc.side * 0.2;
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
