import * as THREE from "three";
import {
  createFloorTexture,
  createPosterTexture,
  createRouteMapTexture,
  createStationSignTexture,
  createTunnelTexture,
  createWallTexture,
} from "./textures";

export interface FuseBoxNode {
  id: number;
  group: THREE.Group;
  position: THREE.Vector3;
  beacon: THREE.Mesh;
  beaconMat: THREE.MeshStandardMaterial;
  beaconLight: THREE.PointLight;
  levers: THREE.Mesh[];
  repaired: boolean;
  progress: number;
  requiredTaps: number;
  sparkTimer: number;
}

export type EntityKind = "window" | "aisle" | "platform";

export interface EntityVisual {
  group: THREE.Group;
  eyes: THREE.Mesh[];
  bodyMat: THREE.MeshStandardMaterial;
}

export interface SubwayCarWorld {
  root: THREE.Group;
  straps: THREE.Object3D[];
  ceilingLights: { tubeMat: THREE.MeshStandardMaterial; light: THREE.PointLight; baseIntensity: number }[];
  fuseBoxes: FuseBoxNode[];
  doorLeft: THREE.Mesh;
  doorRight: THREE.Mesh;
  doorLedMat: THREE.MeshStandardMaterial;
  doorLight: THREE.PointLight;
  doorZ: number;
  tunnelGroup: THREE.Group;
  tunnelLamps: THREE.Mesh[];
  platformGroup: THREE.Group;
  entity: EntityVisual;
  sparks: THREE.Points;
  sparkVelocities: Float32Array;
  dispose: () => void;
}

export const STATION_NAMES = [
  "Stasiun Kota Lama",
  "Terowongan 0",
  "Persimpangan Barat",
  "Peron Sunyi",
  "Gudang Rel",
  "Stasiun Terakhir",
];

function createHazardTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 32;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#d9922b";
  ctx.fillRect(0, 0, 128, 32);
  ctx.fillStyle = "#14181c";
  for (let x = -32; x < 160; x += 24) {
    ctx.beginPath();
    ctx.moveTo(x, 32);
    ctx.lineTo(x + 12, 32);
    ctx.lineTo(x + 28, 0);
    ctx.lineTo(x + 16, 0);
    ctx.closePath();
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function buildSubwayCar(carIndex: number, fuseCount: number, tapsPerFuse: number): SubwayCarWorld {
  const root = new THREE.Group();
  const disposables: { dispose: () => void }[] = [];
  const track = <T extends { dispose: () => void }>(x: T): T => {
    disposables.push(x);
    return x;
  };

  const carLen = 24;
  const halfW = 1.65;
  const ceilH = 2.75;

  const floorTex = track(createFloorTexture());
  const wallTex = track(createWallTexture());
  const tunnelTex = track(createTunnelTexture());
  const routeTex = track(createRouteMapTexture(carIndex));
  const stationTex = track(createStationSignTexture(STATION_NAMES[(carIndex - 1) % STATION_NAMES.length]));
  const hazardTex = track(createHazardTexture());

  const floorMat = track(new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.52, metalness: 0.22 }));
  const wallMat = track(new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.48, metalness: 0.38 }));
  const darkMetal = track(new THREE.MeshStandardMaterial({ color: 0x1d2b33, roughness: 0.42, metalness: 0.65 }));
  const chromeMat = track(new THREE.MeshStandardMaterial({ color: 0xb6ccd4, roughness: 0.22, metalness: 0.88 }));
  const seatMat = track(new THREE.MeshStandardMaterial({ color: carIndex % 2 === 0 ? 0x522531 : 0x1d4d54, roughness: 0.78, metalness: 0.08 }));
  const glassMat = track(new THREE.MeshStandardMaterial({ color: 0x132833, roughness: 0.14, metalness: 0.25, transparent: true, opacity: 0.24 }));

  // Floor
  const floor = new THREE.Mesh(track(new THREE.PlaneGeometry(halfW * 2, carLen)), floorMat);
  floor.rotation.x = -Math.PI / 2;
  root.add(floor);

  // Subtle glowing floor aisle guide strips
  const stripMat = track(new THREE.MeshStandardMaterial({ color: 0x59b8a8, emissive: 0x2c786e, emissiveIntensity: 0.65 }));
  [-0.58, 0.58].forEach((sx) => {
    const strip = new THREE.Mesh(track(new THREE.PlaneGeometry(0.035, carLen - 3)), stripMat);
    strip.rotation.x = -Math.PI / 2;
    strip.position.set(sx, 0.004, 0);
    root.add(strip);
  });

  // Ceiling + angled coves
  const ceilMat = track(new THREE.MeshStandardMaterial({ color: 0x24343c, roughness: 0.55, metalness: 0.28 }));
  const ceil = new THREE.Mesh(track(new THREE.PlaneGeometry(halfW * 2, carLen)), ceilMat);
  ceil.rotation.x = Math.PI / 2;
  ceil.position.y = ceilH;
  root.add(ceil);

  // Ceiling structural ribs
  for (let z = -10.5; z <= 10.5; z += 3) {
    const rib = new THREE.Mesh(track(new THREE.BoxGeometry(halfW * 2, 0.09, 0.14)), darkMetal);
    rib.position.set(0, ceilH - 0.04, z);
    root.add(rib);
  }

  // Side walls with framed window cutouts + warm emergency sconces
  const sconceMat = track(new THREE.MeshStandardMaterial({ color: 0xffc170, emissive: 0xff932e, emissiveIntensity: 1.5 }));
  [-1, 1].forEach((side) => {
    const x = side * halfW;
    const lower = new THREE.Mesh(track(new THREE.BoxGeometry(0.12, 1.02, carLen)), wallMat);
    lower.position.set(x, 0.51, 0);
    root.add(lower);

    const upper = new THREE.Mesh(track(new THREE.BoxGeometry(0.12, 0.68, carLen)), wallMat);
    upper.position.set(x, ceilH - 0.34, 0);
    root.add(upper);

    // Chrome window sill trim
    const sill = new THREE.Mesh(track(new THREE.BoxGeometry(0.16, 0.05, carLen - 0.4)), chromeMat);
    sill.position.set(x - side * 0.03, 1.03, 0);
    root.add(sill);

    for (let z = -11.5; z <= 11.5; z += 3.83) {
      const pillar = new THREE.Mesh(track(new THREE.BoxGeometry(0.18, 1.15, 0.62)), darkMetal);
      pillar.position.set(x - side * 0.03, 1.56, z);
      root.add(pillar);

      // Subtle warm amber sconce on alternating pillars
      if (Math.abs(z) < 9) {
        const sconce = new THREE.Mesh(track(new THREE.BoxGeometry(0.05, 0.14, 0.07)), sconceMat);
        sconce.position.set(x - side * 0.12, 2.02, z);
        root.add(sconce);
      }
    }

    const glass = new THREE.Mesh(track(new THREE.PlaneGeometry(carLen - 1, 1.08)), glassMat);
    glass.position.set(x - side * 0.02, 1.56, 0);
    glass.rotation.y = side === 1 ? -Math.PI / 2 : Math.PI / 2;
    root.add(glass);

    // Subway benches
    [-6.6, 0, 6.6].forEach((bz) => {
      const bench = new THREE.Mesh(track(new THREE.BoxGeometry(0.52, 0.44, 4.4)), seatMat);
      bench.position.set(x - side * 0.31, 0.22, bz);
      root.add(bench);
      const back = new THREE.Mesh(track(new THREE.BoxGeometry(0.12, 0.54, 4.4)), seatMat);
      back.position.set(x - side * 0.11, 0.67, bz);
      root.add(back);
      // Chrome armrests
      [-2.15, 2.15].forEach((az) => {
        const arm = new THREE.Mesh(track(new THREE.BoxGeometry(0.46, 0.04, 0.06)), chromeMat);
        arm.position.set(x - side * 0.31, 0.56, bz + az);
        root.add(arm);
      });
    });

    // Overhead handrail
    const rail = new THREE.Mesh(track(new THREE.CylinderGeometry(0.022, 0.022, carLen - 2, 8)), chromeMat);
    rail.rotation.x = Math.PI / 2;
    rail.position.set(side * 0.86, 2.28, 0);
    root.add(rail);
  });

  // Swinging hanging straps
  const straps: THREE.Object3D[] = [];
  const strapMat = track(new THREE.MeshStandardMaterial({ color: 0x2d3f47, roughness: 0.6 }));
  const ringMat = track(new THREE.MeshStandardMaterial({ color: 0xdce8e6, roughness: 0.35, metalness: 0.25 }));
  [-1, 1].forEach((side) => {
    for (let z = -8.5; z <= 8.5; z += 2.35) {
      const pivot = new THREE.Group();
      pivot.position.set(side * 0.86, 2.28, z);
      const cord = new THREE.Mesh(track(new THREE.BoxGeometry(0.032, 0.27, 0.016)), strapMat);
      cord.position.y = -0.135;
      const ring = new THREE.Mesh(track(new THREE.TorusGeometry(0.072, 0.015, 6, 14)), ringMat);
      ring.position.y = -0.31;
      ring.rotation.y = Math.PI / 2;
      pivot.add(cord, ring);
      root.add(pivot);
      straps.push(pivot);
    }
  });

  // Vertical grab poles
  for (let z = -7.5; z <= 7.5; z += 5) {
    [-0.95, 0.95].forEach((px) => {
      const pole = new THREE.Mesh(track(new THREE.CylinderGeometry(0.028, 0.028, ceilH, 10)), chromeMat);
      pole.position.set(px, ceilH / 2, z);
      root.add(pole);
    });
  }

  // Vintage posters
  for (let i = 0; i < 3; i++) {
    const pTex = track(createPosterTexture(i));
    const pMat = track(new THREE.MeshStandardMaterial({ map: pTex, roughness: 0.45, emissive: 0x162426, emissiveMap: pTex, emissiveIntensity: 0.35 }));
    const poster = new THREE.Mesh(track(new THREE.PlaneGeometry(0.46, 0.64)), pMat);
    const side = i % 2 === 0 ? -1 : 1;
    poster.position.set(side * (halfW - 0.13), 1.58, -7.65 + i * 7.66);
    poster.rotation.y = side === 1 ? -Math.PI / 2 : Math.PI / 2;
    root.add(poster);
  }

  // Route map sign above front inter-car door
  const routeMat = track(new THREE.MeshStandardMaterial({ map: routeTex, emissive: 0x52998e, emissiveMap: routeTex, emissiveIntensity: 1.05 }));
  const routeSign = new THREE.Mesh(track(new THREE.PlaneGeometry(1.85, 0.44)), routeMat);
  routeSign.position.set(0, 2.38, -11.71);
  root.add(routeSign);

  // Back bulkhead
  const backWall = new THREE.Mesh(track(new THREE.BoxGeometry(halfW * 2, ceilH, 0.25)), darkMetal);
  backWall.position.set(0, ceilH / 2, 11.85);
  root.add(backWall);

  // Front bulkhead & Inter-car sliding door
  const doorZ = -11.65;
  const frontLeftWall = new THREE.Mesh(track(new THREE.BoxGeometry(1.05, ceilH, 0.25)), darkMetal);
  frontLeftWall.position.set(-1.15, ceilH / 2, -11.85);
  const frontRightWall = new THREE.Mesh(track(new THREE.BoxGeometry(1.05, ceilH, 0.25)), darkMetal);
  frontRightWall.position.set(1.15, ceilH / 2, -11.85);
  const frontHeader = new THREE.Mesh(track(new THREE.BoxGeometry(1.3, 0.65, 0.25)), darkMetal);
  frontHeader.position.set(0, ceilH - 0.32, -11.85);
  root.add(frontLeftWall, frontRightWall, frontHeader);

  const doorPanelMat = track(new THREE.MeshStandardMaterial({ color: 0x2f434d, roughness: 0.38, metalness: 0.62 }));
  const doorLeft = new THREE.Mesh(track(new THREE.BoxGeometry(0.62, 2.1, 0.09)), doorPanelMat);
  doorLeft.position.set(-0.31, 1.05, -11.78);
  const doorRight = new THREE.Mesh(track(new THREE.BoxGeometry(0.62, 2.1, 0.09)), doorPanelMat);
  doorRight.position.set(0.31, 1.05, -11.78);
  root.add(doorLeft, doorRight);

  // Door status LED bar
  const doorLedMat = track(new THREE.MeshStandardMaterial({ color: 0xe84343, emissive: 0xe84343, emissiveIntensity: 1.9 }));
  const doorLed = new THREE.Mesh(track(new THREE.BoxGeometry(0.76, 0.09, 0.08)), doorLedMat);
  doorLed.position.set(0, 2.12, -11.7);
  root.add(doorLed);
  const doorLight = new THREE.PointLight(0xe84343, 1.8, 6.5);
  doorLight.position.set(0, 2.05, -11.2);
  root.add(doorLight);

  // 5 Recessed fluorescent ceiling fixtures
  const ceilingLights: SubwayCarWorld["ceilingLights"] = [];
  for (let i = 0; i < 5; i++) {
    const z = -8.6 + i * 4.3;
    const housing = new THREE.Mesh(track(new THREE.BoxGeometry(0.44, 0.08, 1.7)), darkMetal);
    housing.position.set(0, ceilH - 0.04, z);
    root.add(housing);

    const tubeMat = track(
      new THREE.MeshStandardMaterial({
        color: 0xd9fff6,
        emissive: 0x9ae8da,
        emissiveIntensity: 1.45,
      })
    );
    const tube = new THREE.Mesh(track(new THREE.BoxGeometry(0.24, 0.04, 1.55)), tubeMat);
    tube.position.set(0, ceilH - 0.08, z);
    root.add(tube);

    const light = new THREE.PointLight(0x9eead9, 3.3, 11.5, 1.5);
    light.position.set(0, ceilH - 0.25, z);
    root.add(light);
    ceilingLights.push({ tubeMat, light, baseIntensity: 3.3 });
  }

  // Refined Interactive Fuse Boxes with hazard strip & compact levers
  const hazardMat = track(new THREE.MeshStandardMaterial({ map: hazardTex, roughness: 0.45 }));
  const fuseSlots: [number, number][] = [
    [-1, 3.83],
    [1, -3.83],
    [-1, -7.66],
  ];
  const fuseBoxes: FuseBoxNode[] = [];
  for (let i = 0; i < fuseCount; i++) {
    const [side, fz] = fuseSlots[i % fuseSlots.length];
    const g = new THREE.Group();
    const fx = side * (halfW - 0.13);
    g.position.set(fx, 1.4, fz);
    g.rotation.y = side === 1 ? -Math.PI / 2 : Math.PI / 2;

    const frame = new THREE.Mesh(track(new THREE.BoxGeometry(0.42, 0.54, 0.12)), darkMetal);
    g.add(frame);

    const hazard = new THREE.Mesh(track(new THREE.PlaneGeometry(0.38, 0.065)), hazardMat);
    hazard.position.set(0, 0.21, 0.064);
    g.add(hazard);

    const inner = new THREE.Mesh(
      track(new THREE.BoxGeometry(0.34, 0.34, 0.03)),
      track(new THREE.MeshStandardMaterial({ color: 0x0b1216, roughness: 0.75 }))
    );
    inner.position.set(0, -0.02, 0.055);
    g.add(inner);

    const levers: THREE.Mesh[] = [];
    for (let l = 0; l < 3; l++) {
      const slot = new THREE.Mesh(track(new THREE.BoxGeometry(0.035, 0.14, 0.02)), chromeMat);
      slot.position.set(-0.095 + l * 0.095, -0.03, 0.072);
      g.add(slot);

      const lev = new THREE.Mesh(
        track(new THREE.BoxGeometry(0.044, 0.09, 0.045)),
        track(new THREE.MeshStandardMaterial({ color: 0xf29f38, emissive: 0x8c4a0d, emissiveIntensity: 0.75, metalness: 0.35 }))
      );
      lev.position.set(-0.095 + l * 0.095, -0.04, 0.088);
      lev.rotation.x = 0.5;
      g.add(lev);
      levers.push(lev);
    }

    const beaconMat = track(new THREE.MeshStandardMaterial({ color: 0xff9433, emissive: 0xff701a, emissiveIntensity: 2.1 }));
    const beacon = new THREE.Mesh(track(new THREE.SphereGeometry(0.046, 12, 12)), beaconMat);
    beacon.position.set(0, 0.32, 0.05);
    g.add(beacon);

    const beaconLight = new THREE.PointLight(0xff842b, 2.1, 4.8);
    beaconLight.position.set(0, 0.25, 0.38);
    g.add(beaconLight);

    root.add(g);
    fuseBoxes.push({
      id: i + 1,
      group: g,
      position: new THREE.Vector3(fx, 1.4, fz),
      beacon,
      beaconMat,
      beaconLight,
      levers,
      repaired: false,
      progress: 0,
      requiredTaps: tapsPerFuse,
      sparkTimer: Math.random() * 1.4,
    });
  }

  // Outside rushing 3D tunnel walls & sodium lamps
  const tunnelGroup = new THREE.Group();
  const tunnelMat = track(new THREE.MeshStandardMaterial({ map: tunnelTex, roughness: 0.88, side: THREE.BackSide }));
  const tunnelWall = new THREE.Mesh(track(new THREE.BoxGeometry(9.4, 5.2, 80)), tunnelMat);
  tunnelWall.position.set(0, 1.8, 0);
  tunnelGroup.add(tunnelWall);

  const tunnelLamps: THREE.Mesh[] = [];
  const lampMat = track(new THREE.MeshStandardMaterial({ color: 0xffd082, emissive: 0xff9f33, emissiveIntensity: 2.4 }));
  for (let z = -34; z <= 34; z += 10) {
    [-4.3, 4.3].forEach((lx) => {
      const lm = new THREE.Mesh(track(new THREE.BoxGeometry(0.18, 0.34, 0.72)), lampMat);
      lm.position.set(lx, 2.25, z);
      tunnelGroup.add(lm);
      tunnelLamps.push(lm);
    });
  }
  root.add(tunnelGroup);

  // Abandoned station platform
  const platformGroup = new THREE.Group();
  const platMat = track(new THREE.MeshStandardMaterial({ color: 0x1b2b33, roughness: 0.85 }));
  const platDeck = new THREE.Mesh(track(new THREE.BoxGeometry(3.2, 0.8, 28)), platMat);
  platDeck.position.set(3.45, 0.25, 0);
  platformGroup.add(platDeck);

  const signMat = track(new THREE.MeshStandardMaterial({ map: stationTex, emissive: 0x6b5630, emissiveMap: stationTex, emissiveIntensity: 1.0 }));
  const sign = new THREE.Mesh(track(new THREE.PlaneGeometry(3.2, 0.8)), signMat);
  sign.position.set(4.15, 2.1, -2);
  sign.rotation.y = -Math.PI / 2;
  platformGroup.add(sign);
  platformGroup.visible = false;
  root.add(platformGroup);

  // Horror Entity Visual — tall pale-shadow silhouette with eerie misty face & piercing sunken eyes
  const entityGroup = new THREE.Group();
  const bodyMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x1a1218,
      emissive: 0x3a2430,
      emissiveIntensity: 0.42,
      roughness: 0.85,
      transparent: true,
      opacity: 0.98,
    })
  );
  const faceMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xf0e0cc,
      emissive: 0xc9b49a,
      emissiveIntensity: 0.62,
      roughness: 0.72,
    })
  );
  const cloak = new THREE.Mesh(track(new THREE.CylinderGeometry(0.16, 0.36, 1.62, 12)), bodyMat);
  cloak.position.y = 0.92;
  const shoulders = new THREE.Mesh(track(new THREE.SphereGeometry(0.28, 12, 10)), bodyMat);
  shoulders.scale.set(1.2, 0.55, 0.75);
  shoulders.position.y = 1.65;
  const head = new THREE.Mesh(track(new THREE.SphereGeometry(0.17, 14, 14)), faceMat);
  head.scale.set(0.76, 1.32, 0.85);
  head.position.set(0.02, 1.95, 0.03);
  head.rotation.z = -0.14; // eerie subtle head tilt

  const leftArm = new THREE.Mesh(track(new THREE.CylinderGeometry(0.048, 0.032, 1.12, 8)), bodyMat);
  leftArm.position.set(-0.31, 1.12, 0.08);
  leftArm.rotation.z = 0.16;
  const rightArm = new THREE.Mesh(track(new THREE.CylinderGeometry(0.048, 0.032, 1.12, 8)), bodyMat);
  rightArm.position.set(0.31, 1.12, 0.08);
  rightArm.rotation.z = -0.16;

  // Sunken dark eye sockets + luminous pupils
  const socketMat = track(new THREE.MeshBasicMaterial({ color: 0x05090b }));
  const eyeMat = track(new THREE.MeshBasicMaterial({ color: 0xfff1d0 }));
  const sockL = new THREE.Mesh(track(new THREE.SphereGeometry(0.046, 8, 8)), socketMat);
  sockL.position.set(-0.05, 1.98, 0.15);
  sockL.scale.set(1.1, 1.35, 0.7);
  const sockR = new THREE.Mesh(track(new THREE.SphereGeometry(0.046, 8, 8)), socketMat);
  sockR.position.set(0.06, 1.96, 0.15);
  sockR.scale.set(1.1, 1.35, 0.7);
  const eyeL = new THREE.Mesh(track(new THREE.SphereGeometry(0.016, 8, 8)), eyeMat);
  eyeL.position.set(-0.05, 1.98, 0.185);
  const eyeR = new THREE.Mesh(track(new THREE.SphereGeometry(0.016, 8, 8)), eyeMat);
  eyeR.position.set(0.06, 1.96, 0.185);

  const hairMat = track(new THREE.MeshStandardMaterial({ color: 0x12080c, emissive: 0x2a1018, emissiveIntensity: 0.2, roughness: 0.9 }));
  const hairCap = new THREE.Mesh(track(new THREE.SphereGeometry(0.19, 12, 10)), hairMat);
  hairCap.position.set(0.02, 2.08, -0.01);
  hairCap.scale.set(1.05, 0.8, 1.05);
  const hairStrands: THREE.Mesh[] = [];
  for (let i = 0; i < 8; i++) {
    const strand = new THREE.Mesh(track(new THREE.CylinderGeometry(0.02, 0.008, 0.78, 6)), hairMat);
    strand.position.set(-0.14 + i * 0.04, 1.62, -0.06);
    hairStrands.push(strand);
  }

  const entityGlow = new THREE.PointLight(0xffe2c4, 2.1, 5.2);
  entityGlow.position.set(0, 1.9, 0.45);

  entityGroup.add(cloak, shoulders, head, leftArm, rightArm, sockL, sockR, eyeL, eyeR, hairCap, ...hairStrands, entityGlow);
  entityGroup.visible = false;
  root.add(entityGroup);

  // Spark particle system
  const sparkCount = 36;
  const sparkPos = new Float32Array(sparkCount * 3);
  const sparkVel = new Float32Array(sparkCount * 3);
  for (let i = 0; i < sparkCount; i++) sparkPos[i * 3 + 1] = -99;
  const sparkGeo = track(new THREE.BufferGeometry());
  sparkGeo.setAttribute("position", new THREE.BufferAttribute(sparkPos, 3));
  const sparkMat = track(new THREE.PointsMaterial({ color: 0xffcc70, size: 0.06, transparent: true, opacity: 0.92 }));
  const sparks = new THREE.Points(sparkGeo, sparkMat);
  root.add(sparks);

  return {
    root,
    straps,
    ceilingLights,
    fuseBoxes,
    doorLeft,
    doorRight,
    doorLedMat,
    doorLight,
    doorZ,
    tunnelGroup,
    tunnelLamps,
    platformGroup,
    entity: { group: entityGroup, eyes: [eyeL, eyeR], bodyMat },
    sparks,
    sparkVelocities: sparkVel,
    dispose: () => {
      disposables.forEach((d) => d.dispose());
    },
  };
}
