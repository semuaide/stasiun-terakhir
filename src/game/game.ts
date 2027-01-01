import * as THREE from "three";
import {
  computeParams,
  loadAdaptive,
  recordCarCleared,
  recordMistake,
  recordStealthSuccess,
  saveAdaptive,
  type AdaptiveParams,
  type AdaptiveState,
  type GameMode,
} from "./adaptive";
import { SubwayAudio } from "./audio";
import { createFusePuzzle, type FuseColorId, type FusePuzzle } from "./fuse";
import { jumpscareDataUrl } from "./faces";
import {
  createGhostFor,
  createKuntilanak,
  spawnCarGhosts,
  updateGhostEncounter,
  warningFor,
  type GhostEncounter,
  type GhostKind,
} from "./ghosts";
import { buildSubwayCar, STATION_NAMES, type EntityKind, type FuseBoxNode, type SubwayCarWorld } from "./train";

export type ScreenState = "title" | "playing" | "won" | "lost";

export interface HudSnapshot {
  screen: ScreenState;
  mode: GameMode;
  carIndex: number;
  totalCars: number;
  stationName: string;
  lives: number;
  maxLives: number;
  fusesDone: number;
  fusesTotal: number;
  breath: number;
  holdingBreath: boolean;
  walking: boolean;
  doorUnlocked: boolean;
  nearFuse: { id: number; progress: number; required: number } | null;
  nearDoor: boolean;
  warningText: string | null;
  warningUrgent: boolean;
  entityPhase: "idle" | "telegraph" | "passing";
  adaptive: AdaptiveState;
  params: AdaptiveParams;
  toast: { text: string; tone: "up" | "down" | "perk" | "info" } | null;
  stealthDodges: number;
  muted: boolean;
  nextFuseHint: string | null;
  fusePuzzle: FusePuzzle | null;
  powerOn: boolean;
  ghostHint: string | null;
}

export class StasiunGame {
  private canvas: HTMLCanvasElement;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private flashlight: THREE.SpotLight;
  private flashTarget: THREE.Object3D;
  private world: SubwayCarWorld | null = null;
  private audio = new SubwayAudio();

  private screen: ScreenState = "title";
  private mode: GameMode = "rute";
  private carIndex = 1;
  private readonly totalCars = 6;
  private lives = 3;
  private readonly maxLives = 3;
  private carHitTaken = false;
  private stealthDodges = 0;

  private adaptive: AdaptiveState = loadAdaptive();
  private params: AdaptiveParams = computeParams(this.adaptive, "rute", 1);

  private playerZ = 9.4;
  private playerX = 0;
  private yaw = 0;
  private pitch = -0.02;
  private walking = false;
  private walkingBack = false;
  private holdingBreath = false;
  private breath = 100;
  private breathExhausted = false;
  private stepAccum = 0;

  private entityPhase: "idle" | "telegraph" | "passing" = "idle";
  private entityKind: EntityKind = "window";
  private entitySide = 1;
  private entityTimer = 9;
  private telegraphStartedAt = 0;
  private reactionCapturedMs: number | null = null;
  private exposedTime = 0;
  private graceTimer = 0;
  private blackoutTimer = 0;
  private shakeTime = 0;
  private doorOpenAnim = 0;
  private transitioning = false;

  private toast: HudSnapshot["toast"] = null;
  private toastTimer = 0;
  private ghosts: GhostEncounter[] = [];
  private fusePuzzle: FusePuzzle | null = null;
  private powerOnTimer = 0;
  private powerGhost: THREE.Group | null = null;
  private fuseBuzzTimer = 0;
  private ghostHint: string | null = null;
  private debugHoldGhost = false;
  private jumpGhost: THREE.Group | null = null;
  private jumpScareTimer = 0;
  private glanceGhost: THREE.Group | null = null;
  private levelJumpDone = false;
  private windowFace: THREE.Group | null = null;
  private windowFaceShown = false;

  private dragging = false;
  private lastPtrX = 0;
  private lastPtrY = 0;
  private activePtrId: number | null = null;

  private clock = new THREE.Clock();
  private elapsed = 0;
  private onHud: (snap: HudSnapshot) => void;
  private onFinish: (won: boolean, carReached: number, mode: GameMode) => void;
  private lastHudPush = 0;

  constructor(
    canvas: HTMLCanvasElement,
    onHud: (snap: HudSnapshot) => void,
    onFinish: (won: boolean, carReached: number, mode: GameMode) => void
  ) {
    this.canvas = canvas;
    this.onHud = onHud;
    this.onFinish = onFinish;

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.3;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x050b10);
    this.scene.fog = new THREE.FogExp2(0x060d13, 0.036);

    this.camera = new THREE.PerspectiveCamera(68, window.innerWidth / window.innerHeight, 0.1, 70);
    this.scene.add(this.camera);

    const amb = new THREE.HemisphereLight(0x6fa6a8, 0x162229, 1.05);
    this.scene.add(amb);

    this.flashlight = new THREE.SpotLight(0xfff1d6, 6.2, 24, Math.PI / 4.8, 0.5, 1.2);
    this.flashTarget = new THREE.Object3D();
    this.scene.add(this.flashlight);
    this.scene.add(this.flashTarget);
    this.flashlight.target = this.flashTarget;

    this.loadCar(1);
    this.bindEvents();
    this.pushHud(true);
    this.loop();
  }

  private loadCar(index: number): void {
    if (this.world) {
      this.scene.remove(this.world.root);
      this.world.dispose();
    }
    this.carIndex = index;
    this.carHitTaken = false;
    this.params = computeParams(this.adaptive, this.mode, index);
    this.world = buildSubwayCar(index, this.params.fusesPerCar, this.params.tapsPerFuse);
    this.scene.add(this.world.root);
    this.ghosts = spawnCarGhosts(this.world.root, index);
    this.fusePuzzle = null;
    this.powerOnTimer = 0;
    this.ghostHint = null;
    this.debugHoldGhost = false;
    if (this.powerGhost) {
      this.scene.remove(this.powerGhost);
      this.powerGhost = null;
    }
    if (this.jumpGhost) {
      this.scene.remove(this.jumpGhost);
      this.jumpGhost = null;
    }
    if (this.glanceGhost) {
      this.scene.remove(this.glanceGhost);
      this.glanceGhost = null;
    }
    this.jumpScareTimer = 0;
    this.levelJumpDone = false;
    this.windowFaceShown = false;
    if (this.windowFace) {
      this.scene.remove(this.windowFace);
      this.windowFace = null;
    }
    const scare = document.getElementById("jumpscare");
    if (scare) scare.hidden = true;

    this.playerZ = 9.4;
    this.playerX = 0;
    this.yaw = 0;
    this.pitch = -0.02;
    this.doorOpenAnim = 0;
    this.entityPhase = "idle";
    this.exposedTime = 0;
    this.graceTimer = 1.2;
    const [lo, hi] = this.params.entityIntervalSec;
    this.entityTimer = lo + Math.random() * (hi - lo) * 0.6;
    if (this.world.platformGroup) {
      this.world.platformGroup.visible = index % 2 === 0;
    }
  }

  startGame(mode: GameMode): void {
    this.audio.init();
    this.mode = mode;
    this.screen = "playing";
    this.lives = this.maxLives;
    this.breath = 100;
    this.breathExhausted = false;
    this.stealthDodges = 0;
    this.holdingBreath = false;
    this.walking = false;
    this.adaptive.runsPlayed += 1;
    saveAdaptive(this.adaptive);
    this.loadCar(1);
    this.showToast(`Gerbong 1 · ${STATION_NAMES[0]}`, "info");
    this.pushHud(true);
  }

  returnToTitle(): void {
    this.screen = "title";
    this.walking = false;
    this.holdingBreath = false;
    this.loadCar(1);
    this.pushHud(true);
  }

  setWalking(v: boolean): void {
    if (this.screen !== "playing" || this.fusePuzzle) return;
    this.audio.init();
    this.walking = v;
    if (v && this.holdingBreath) this.holdingBreath = false;
  }

  setHoldingBreath(v: boolean): void {
    if (this.screen !== "playing") return;
    this.audio.init();
    if (v && this.breathExhausted) return;
    if (v && !this.holdingBreath && this.entityPhase === "telegraph" && this.reactionCapturedMs === null) {
      this.reactionCapturedMs = performance.now() - this.telegraphStartedAt;
    }
    this.holdingBreath = v;
    if (v) this.walking = false;
  }

  toggleMute(): boolean {
    const next = !this.audio.isMuted();
    this.audio.setMuted(next);
    this.pushHud(true);
    return next;
  }

  triggerAction(): void {
    if (this.screen !== "playing" || !this.world || this.transitioning) return;
    this.audio.init();

    if (this.fusePuzzle) return;

    const nearFuse = this.findNearestFuse();
    if (nearFuse && !nearFuse.repaired) {
      this.openFusePuzzle(nearFuse);
      return;
    }

    if (this.isNearDoor() && this.allFusesRepaired()) {
      this.advanceCar();
    }
  }

  private advanceCar(): void {
    if (this.transitioning) return;
    this.transitioning = true;
    this.audio.playDoorSlide();
    const fadeEl = document.getElementById("fade");
    if (fadeEl) fadeEl.classList.add("on");

    const res = recordCarCleared(this.adaptive, !this.carHitTaken);
    this.adaptive = res.state;
    if (res.event === "up") {
      this.showToast(`▲ KETEGANGAN NAIK · LV ${this.adaptive.skillLevel}`, "up");
    } else if (res.perkUnlocked) {
      this.showToast(`⚡ PERK AKTIF: ${res.perkUnlocked}`, "perk");
    }

    window.setTimeout(() => {
      if (this.carIndex >= this.totalCars) {
        this.screen = "won";
        this.adaptive.runsWon += 1;
        saveAdaptive(this.adaptive);
        this.transitioning = false;
        if (fadeEl) fadeEl.classList.remove("on");
        this.pushHud(true);
        this.onFinish(true, this.carIndex, this.mode);
        return;
      }
      this.loadCar(this.carIndex + 1);
      if (!this.toast) {
        this.showToast(`Gerbong ${this.carIndex} · ${STATION_NAMES[(this.carIndex - 1) % STATION_NAMES.length]}`, "info");
      }
      this.transitioning = false;
      if (fadeEl) fadeEl.classList.remove("on");
      this.pushHud(true);
    }, 460);
  }

  private showToast(text: string, tone: NonNullable<HudSnapshot["toast"]>["tone"]): void {
    this.toast = { text, tone };
    this.toastTimer = 3.2;
  }

  private allFusesRepaired(): boolean {
    return !!this.world && this.world.fuseBoxes.every((f) => f.repaired);
  }

  private openFusePuzzle(fuse: FuseBoxNode): void {
    this.walking = false;
    this.ghostHint = null;
    this.fusePuzzle = createFusePuzzle(fuse.id, this.carIndex, fuse.requiredTaps);
    this.audio.playDoorCreak();
    this.audio.playFuseBuzz();
    this.showToast("Panel sekring terbuka — pasang sesuai warna", "info");
    this.pushHud(true);
  }

  selectFuse(color: FuseColorId): void {
    if (!this.fusePuzzle || this.fusePuzzle.status !== "playing") return;
    this.fusePuzzle.selected = this.fusePuzzle.selected === color ? null : color;
    this.pushHud(true);
  }

  placeFuse(slot: number, color?: FuseColorId): void {
    const puzzle = this.fusePuzzle;
    if (!puzzle || puzzle.status !== "playing" || puzzle.interruptActive) return;
    const use = color ?? puzzle.selected;
    if (!use) return;
    if (puzzle.placed[slot]) return;
    if (puzzle.colors[slot] !== use) {
      this.failFuse("Salah warna! Panel menyetrum");
      return;
    }
    puzzle.placed[slot] = use;
    puzzle.tray = puzzle.tray.filter((c) => c !== use);
    puzzle.selected = null;
    this.audio.playFuseClick(slot + 1, puzzle.placed.every(Boolean));
    if (puzzle.placed.every(Boolean)) {
      this.succeedFuse();
      return;
    }
    this.pushHud(true);
  }

  retryFuse(): void {
    if (!this.world || !this.fusePuzzle) return;
    const fuse = this.world.fuseBoxes.find((f) => f.id === this.fusePuzzle!.fuseId);
    if (!fuse) return;
    this.openFusePuzzle(fuse);
  }

  closeFusePuzzle(): void {
    this.fusePuzzle = null;
    this.pushHud(true);
  }

  private succeedFuse(): void {
    if (!this.world || !this.fusePuzzle) return;
    const fuse = this.world.fuseBoxes.find((f) => f.id === this.fusePuzzle!.fuseId);
    if (!fuse) return;
    fuse.repaired = true;
    fuse.progress = fuse.requiredTaps;
    fuse.levers.forEach((lev) => {
      lev.rotation.x = -0.48;
    });
    fuse.beaconMat.color.setHex(0x4de0a8);
    fuse.beaconMat.emissive.setHex(0x28b882);
    fuse.beaconLight.color.setHex(0x3ad99c);
    fuse.beaconLight.intensity = 1.4;
    this.fusePuzzle.status = "success";
    this.powerOnTimer = 2.4;
    this.audio.playPowerClunk();
    this.revealPowerGhost();
    if (this.allFusesRepaired()) {
      this.world.doorLedMat.color.setHex(0x4de0a8);
      this.world.doorLedMat.emissive.setHex(0x3ad99c);
      this.world.doorLight.color.setHex(0x4de0a8);
      this.showToast("Listrik pulih! Sosok tersingkap lalu lenyap", "perk");
    } else {
      this.showToast(`Sekring #${fuse.id} aktif!`, "info");
    }
    window.setTimeout(() => {
      this.fusePuzzle = null;
      this.pushHud(true);
    }, 900);
    this.pushHud(true);
  }

  private failFuse(reason: string): void {
    if (!this.fusePuzzle) return;
    this.fusePuzzle.status = "fail";
    this.fusePuzzle.failReason = reason;
    this.shakeTime = 0.6;
    this.audio.playShockFail();
    this.lives = Math.max(0, this.lives - (this.carIndex >= 4 ? 1 : 0));
    if (this.lives <= 0) {
      this.screen = "lost";
      this.fusePuzzle = null;
      this.onFinish(false, this.carIndex, this.mode);
    }
    this.pushHud(true);
  }

  private revealPowerGhost(): void {
    if (this.powerGhost) this.scene.remove(this.powerGhost);
    const ghost = this.ghosts[0]?.group.clone() ?? this.world?.entity.group.clone();
    if (!ghost) return;
    ghost.visible = true;
    ghost.position.set(0.05, 0, this.playerZ - 2.7);
    ghost.rotation.y = 0;
    ghost.scale.multiplyScalar(1.15);
    this.scene.add(ghost);
    this.powerGhost = ghost;
    this.audio.playGhostSting("endFigure", 0);
  }

  private findNearestFuse(): FuseBoxNode | null {
    if (!this.world) return null;
    let best: FuseBoxNode | null = null;
    let bestDist = 2.65;
    for (const f of this.world.fuseBoxes) {
      if (f.repaired) continue;
      const d = Math.hypot(this.playerX - f.position.x, this.playerZ - f.position.z);
      if (d < bestDist) {
        bestDist = d;
        best = f;
      }
    }
    return best;
  }

  private isNearDoor(): boolean {
    return !!this.world && Math.abs(this.playerZ - this.world.doorZ) < 2.65;
  }

  private bindEvents(): void {
    window.addEventListener("resize", () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    });

    this.canvas.addEventListener("pointerdown", (e) => {
      if (this.screen !== "playing") return;
      this.audio.init();
      this.dragging = true;
      this.activePtrId = e.pointerId;
      this.lastPtrX = e.clientX;
      this.lastPtrY = e.clientY;
    });

    window.addEventListener("pointermove", (e) => {
      if (!this.dragging || e.pointerId !== this.activePtrId) return;
      const dx = e.clientX - this.lastPtrX;
      const dy = e.clientY - this.lastPtrY;
      this.lastPtrX = e.clientX;
      this.lastPtrY = e.clientY;
      this.yaw -= dx * 0.0052;
      this.pitch = Math.max(-0.52, Math.min(0.45, this.pitch - dy * 0.0042));
    });

    const endDrag = (e: PointerEvent) => {
      if (e.pointerId === this.activePtrId) {
        this.dragging = false;
        this.activePtrId = null;
      }
    };
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);

    window.addEventListener("keydown", (e) => {
      if (this.screen !== "playing") return;
      if (e.code === "KeyW" || e.code === "ArrowUp") this.setWalking(true);
      if (e.code === "KeyS" || e.code === "ArrowDown") this.walkingBack = true;
      if (e.code === "Space") { e.preventDefault(); this.setHoldingBreath(true); }
      if (e.code === "KeyE" || e.code === "Enter") this.triggerAction();
      if (e.code === "KeyA" || e.code === "ArrowLeft") this.yaw += 0.14;
      if (e.code === "KeyD" || e.code === "ArrowRight") this.yaw -= 0.14;
    });
    window.addEventListener("keyup", (e) => {
      if (e.code === "KeyW" || e.code === "ArrowUp") this.setWalking(false);
      if (e.code === "KeyS" || e.code === "ArrowDown") this.walkingBack = false;
      if (e.code === "Space") this.setHoldingBreath(false);
    });
  }

  private loop = (): void => {
    requestAnimationFrame(this.loop);
    const dt = Math.min(0.05, this.clock.getDelta());
    this.elapsed += dt;

    this.updateWorld(dt);
    this.renderer.render(this.scene, this.camera);

    if (this.elapsed - this.lastHudPush > 0.09) {
      this.pushHud(false);
    }
  };

  private updateWorld(dt: number): void {
    if (!this.world) return;
    const t = this.elapsed;

    const sway = Math.sin(t * 1.65) * 0.016 + Math.sin(t * 3.9) * 0.004;
    const bounce = Math.sin(t * 7.8) * 0.008;
    this.world.straps.forEach((s, idx) => {
      s.rotation.z = sway * 6.5 + Math.sin(t * 2.4 + idx * 0.6) * 0.09;
    });

    const speed = this.mode === "ekspres" ? 26 : 19;
    this.world.tunnelLamps.forEach((lm) => {
      lm.position.z += speed * dt;
      if (lm.position.z > 36) lm.position.z -= 72;
    });

    this.updateSparks(dt);

    // Cinematic Title Screen framing: looking down the illuminated swaying subway aisle + pale entity standing in the distance!
    if (this.screen === "title") {
      this.camera.position.set(Math.sin(t * 0.35) * 0.18, 1.52 + bounce, 6.4);
      this.camera.rotation.set(0.04, Math.sin(t * 0.24) * 0.08, sway * 0.7, "YXZ");
      this.flashlight.intensity = 5.4;
      this.flashlight.position.copy(this.camera.position);
      this.flashTarget.position.set(Math.sin(t * 0.24) * 1.2, 1.4, -6);

      // Eerie pale silhouette visible down the aisle in the upper 3D showcase area
      this.world.entity.group.visible = true;
      this.world.entity.group.position.set(0.28 + Math.sin(t * 0.7) * 0.08, 0.0, -4.6);
      this.world.entity.group.rotation.y = 0;
      this.updateCeilingLights(dt, 0.12);
      return;
    }

    if (this.screen !== "playing") {
      this.updateCeilingLights(dt, 0.1);
      return;
    }

    if (this.toastTimer > 0) {
      this.toastTimer -= dt;
      if (this.toastTimer <= 0) this.toast = null;
    }
    if (this.graceTimer > 0) this.graceTimer -= dt;
    if (this.shakeTime > 0) this.shakeTime -= dt;
    if (this.blackoutTimer > 0) this.blackoutTimer -= dt;
    if (this.powerOnTimer > 0) {
      this.powerOnTimer -= dt;
      if (this.powerGhost) {
        this.powerGhost.visible = this.powerOnTimer > 0.35;
        if (this.powerOnTimer <= 0) {
          this.scene.remove(this.powerGhost);
          this.powerGhost = null;
        }
      }
    }

    this.updateFusePuzzle(dt);
    this.updateGhosts(dt);

    const moveDir = (this.walking ? 1 : 0) - (this.walkingBack ? 1 : 0);
    if (moveDir !== 0 && !this.holdingBreath && !this.transitioning && !this.fusePuzzle) {
      const moveSpeed = 3.25;
      const fx = -Math.sin(this.yaw) * moveDir;
      const fz = -Math.cos(this.yaw) * moveDir;
      this.playerX = Math.max(-0.88, Math.min(0.88, this.playerX + fx * moveSpeed * dt));
      this.playerZ = Math.max(-10.55, Math.min(10.5, this.playerZ + fz * moveSpeed * dt));
      this.stepAccum += dt * moveSpeed;
      if (this.stepAccum > 1.25) {
        this.stepAccum = 0;
        this.audio.playStep();
      }
    }

    if (this.holdingBreath) {
      this.breath = Math.max(0, this.breath - this.params.breathDrainPerSec * dt);
      if (this.breath <= 1) {
        this.holdingBreath = false;
        this.breathExhausted = true;
        this.showToast("Napas habis! Tarik napas sejenak", "down");
      }
    } else {
      this.breath = Math.min(100, this.breath + this.params.breathRegenPerSec * dt);
      if (this.breathExhausted && this.breath >= 28) {
        this.breathExhausted = false;
      }
    }

    if (!this.fusePuzzle) this.updateEntity(dt);

    if (this.allFusesRepaired()) {
      this.doorOpenAnim = Math.min(1, this.doorOpenAnim + dt * 1.4);
      this.world.doorLeft.position.x = -0.31 - this.doorOpenAnim * 0.42;
      this.world.doorRight.position.x = 0.31 + this.doorOpenAnim * 0.42;
    }

    const duckY = this.holdingBreath ? -0.22 : 0;
    const bob = moveDir !== 0 && !this.holdingBreath ? Math.sin(t * 9.5) * 0.045 : 0;
    const sx = this.shakeTime > 0 ? (Math.random() - 0.5) * 0.14 : 0;
    const sy = this.shakeTime > 0 ? (Math.random() - 0.5) * 0.14 : 0;
    const glance = this.fusePuzzle?.interruptActive ? Math.PI : 0;
    this.camera.position.set(this.playerX + sx, 1.58 + duckY + bounce + bob + sy, this.playerZ);
    this.camera.rotation.set(this.pitch, this.yaw + glance, sway * 0.85, "YXZ");

    const targetFlash = this.holdingBreath
      ? 0.08
      : this.params.perks.bateraiStabil
      ? 7.2
      : 5.8;
    this.flashlight.intensity += (targetFlash - this.flashlight.intensity) * Math.min(1, dt * 12);
    this.flashlight.angle = this.params.perks.bateraiStabil ? Math.PI / 4.2 : Math.PI / 4.8;
    this.flashlight.position.copy(this.camera.position);
    const dir = new THREE.Vector3(0, 0, -1).applyEuler(this.camera.rotation);
    this.flashTarget.position.copy(this.camera.position).add(dir.multiplyScalar(6));

    const ghostTension = this.ghosts.some((g) => g.started && !g.done) ? 0.55 : 0;
    const tension = this.entityPhase === "passing" ? 1 : this.entityPhase === "telegraph" ? 0.65 : ghostTension;
    this.updateCeilingLights(dt, this.fusePuzzle || this.powerOnTimer > 0 ? 0.85 : tension);
    this.audio.update(dt, 1, tension, this.holdingBreath, this.blackoutTimer > 0 ? 1 : tension);

    const frost = document.getElementById("frost");
    if (frost) frost.style.opacity = this.holdingBreath ? "0.75" : tension > 0.5 ? "0.42" : "0";
    const vig = document.getElementById("vignette");
    if (vig) vig.classList.toggle("danger", this.shakeTime > 0 || (this.entityPhase === "passing" && !this.holdingBreath));
  }

  private updateCeilingLights(dt: number, tension: number): void {
    if (!this.world) return;
    const allRepaired = this.allFusesRepaired();
    const t = this.elapsed;
    this.world.ceilingLights.forEach((cl, idx) => {
      let mult = allRepaired ? 1.25 : 0.9;
      if (this.powerOnTimer > 0) {
        const lit = this.powerOnTimer < 2.4 - idx * 0.28;
        mult = lit ? 1.85 : 0.12;
      } else if (this.blackoutTimer > 0) {
        mult = 0.14;
      } else if (tension > 0.3) {
        const flick = Math.sin(t * (26 + idx * 7)) > -0.25 ? 0.72 : 0.22;
        mult *= flick;
      } else if (!allRepaired && idx % 2 === 1) {
        mult *= 0.8 + Math.sin(t * 12 + idx * 2) * 0.18;
      }
      cl.light.intensity = cl.baseIntensity * mult;
      cl.tubeMat.emissiveIntensity = 1.35 * mult;
    });

    this.world.fuseBoxes.forEach((f) => {
      if (!f.repaired) {
        const p = 1.3 + Math.sin(t * 6 + f.id) * 0.75;
        f.beaconMat.emissiveIntensity = p;
        f.beaconLight.intensity = p * 1.1;
      }
    });
    void dt;
  }

  private updateSparks(dt: number): void {
    if (!this.world) return;
    const pos = this.world.sparks.geometry.attributes.position as THREE.BufferAttribute;
    const vel = this.world.sparkVelocities;
    for (let i = 0; i < pos.count; i++) {
      let y = pos.getY(i);
      if (y > -50) {
        pos.setX(i, pos.getX(i) + vel[i * 3] * dt);
        y += vel[i * 3 + 1] * dt;
        vel[i * 3 + 1] -= 4.2 * dt;
        pos.setY(i, y < 0 ? -99 : y);
        pos.setZ(i, pos.getZ(i) + vel[i * 3 + 2] * dt);
      }
    }
    for (const f of this.world.fuseBoxes) {
      if (f.repaired) continue;
      f.sparkTimer -= dt;
      if (f.sparkTimer <= 0) {
        f.sparkTimer = 1.1 + Math.random() * 2.0;
        if (this.screen === "playing" && Math.abs(this.playerZ - f.position.z) < 6) {
          this.audio.playSpark();
        }
        for (let k = 0; k < 6; k++) {
          const idx = Math.floor(Math.random() * pos.count);
          pos.setXYZ(idx, f.position.x * 0.92, f.position.y, f.position.z);
          vel[idx * 3] = (Math.random() - 0.5) * 1.4;
          vel[idx * 3 + 1] = 0.6 + Math.random() * 1.3;
          vel[idx * 3 + 2] = (Math.random() - 0.5) * 1.4;
        }
      }
    }
    pos.needsUpdate = true;
  }

  private updateEntity(dt: number): void {
    if (!this.world) return;
    this.entityTimer -= dt;

    if (this.entityPhase === "idle") {
      this.world.entity.group.visible = false;
      if (this.entityTimer <= 0 && !this.transitioning) {
        this.entityPhase = "telegraph";
        const kinds: EntityKind[] = this.carIndex >= 3 ? ["window", "aisle", "platform"] : ["window", "aisle"];
        this.entityKind = kinds[Math.floor(Math.random() * kinds.length)];
        this.entitySide = Math.random() < 0.5 ? -1 : 1;
        this.entityTimer = this.params.telegraphSec;
        this.telegraphStartedAt = performance.now();
        this.reactionCapturedMs = this.holdingBreath ? 250 : null;
        this.exposedTime = 0;
        this.audio.playWhisperCue();
        if (Math.random() < this.params.blackoutChance) {
          this.blackoutTimer = 1.25;
        }
        this.pushHud(true);
      }
      return;
    }

    if (this.entityPhase === "telegraph") {
      this.world.entity.group.visible = true;
      if (this.entityKind === "aisle") {
        this.world.entity.group.position.set(0, 0, -6.2);
        this.world.entity.group.rotation.y = 0;
      } else {
        this.world.entity.group.position.set(this.entitySide * 1.95, 0.25, this.playerZ - 4.5);
        this.world.entity.group.rotation.y = this.entitySide === 1 ? -Math.PI / 2 : Math.PI / 2;
      }
      if (this.entityTimer <= 0) {
        this.entityPhase = "passing";
        this.entityTimer = this.params.passDurationSec;
        this.pushHud(true);
      }
      return;
    }

    this.world.entity.group.visible = true;
    const prog = 1 - Math.max(0, this.entityTimer) / this.params.passDurationSec;
    if (this.entityKind === "aisle") {
      const z = -6.2 + prog * (this.playerZ + 8.0);
      this.world.entity.group.position.set(Math.sin(prog * 8) * 0.14, 0, z);
      this.world.entity.group.rotation.y = 0;
    } else if (this.entityKind === "platform") {
      this.world.entity.group.position.set(2.0, 0.22, this.playerZ + (prog - 0.5) * 4);
      this.world.entity.group.rotation.y = -Math.PI / 2;
    } else {
      const z = this.playerZ - 5 + prog * 10;
      this.world.entity.group.position.set(this.entitySide * 1.95, 0.26, z);
      this.world.entity.group.rotation.y = this.entitySide === 1 ? -Math.PI / 2 : Math.PI / 2;
    }

    if (!this.holdingBreath && this.graceTimer <= 0) {
      this.exposedTime += dt;
      if (this.exposedTime > 0.45) {
        this.takeHit();
        return;
      }
    }

    if (this.entityTimer <= 0) {
      this.entityPhase = "idle";
      this.world.entity.group.visible = false;
      const [lo, hi] = this.params.entityIntervalSec;
      this.entityTimer = lo + Math.random() * (hi - lo);
      this.stealthDodges += 1;
      const react = this.reactionCapturedMs ?? 1200;
      const res = recordStealthSuccess(this.adaptive, react);
      this.adaptive = res.state;
      this.params = computeParams(this.adaptive, this.mode, this.carIndex);
      this.audio.playReliefChime();
      if (res.event === "up") {
        this.showToast(`▲ KETEGANGAN NAIK · LV ${this.adaptive.skillLevel}`, "up");
      } else if (res.perkUnlocked) {
        this.showToast(`⚡ PERK AKTIF: ${res.perkUnlocked}`, "perk");
      } else {
        this.showToast("Sosok berlalu... Aman.", "info");
      }
      this.pushHud(true);
    }
  }

  private updateFusePuzzle(dt: number): void {
    const puzzle = this.fusePuzzle;
    if (!puzzle || puzzle.status !== "playing") return;

    puzzle.timeLeft -= dt;
    this.fuseBuzzTimer -= dt;
    if (this.fuseBuzzTimer <= 0) {
      this.fuseBuzzTimer = 0.55;
      this.audio.playFuseBuzz();
      this.audio.playSpark();
    }

    if (!puzzle.interruptActive && puzzle.interruptions > 0 && puzzle.timeLeft <= puzzle.nextInterruptAt) {
      puzzle.interruptActive = true;
      puzzle.interruptNeedBreath = true;
      puzzle.interruptionLeft = 2.3;
      puzzle.interruptions -= 1;
      puzzle.nextInterruptAt = puzzle.timeLeft * 0.45;
      this.audio.playBreathBehind(0.7);
      this.audio.playStep();
      this.revealPowerGhost();
      this.showToast("Ada yang mendekat dari belakang!", "down");
      this.pushHud(true);
    }

    if (puzzle.interruptActive) {
      puzzle.interruptionLeft -= dt;
      if (this.holdingBreath) {
        puzzle.interruptActive = false;
        puzzle.interruptionLeft = 0;
        if (this.powerGhost) {
          this.scene.remove(this.powerGhost);
          this.powerGhost = null;
        }
        this.showToast("Sosok berlalu... lanjutkan sekring", "info");
        this.pushHud(true);
      } else if (puzzle.interruptionLeft <= 0) {
        this.failFuse("Sosok menangkapmu saat memperbaiki sekring");
        return;
      }
    }

    if (puzzle.timeLeft <= 0) {
      this.failFuse("Waktu habis! Panel meledak");
    }
  }

  private updateGhosts(dt: number): void {
    if (this.fusePuzzle) return;
    if (this.debugHoldGhost) return;
    this.ghostHint = null;
    const flashlightOn = !this.holdingBreath;
    const lookDir = new THREE.Vector3(0, 0, -1).applyEuler(this.camera.rotation);

    for (const enc of this.ghosts) {
      const toGhost = enc.group.position.clone().sub(this.camera.position).normalize();
      const lookingAt = lookDir.dot(toGhost) > 0.72;
      const result = updateGhostEncounter(enc, dt, this.playerZ, this.holdingBreath, flashlightOn, lookingAt, this.yaw);
      if (result.justStarted) {
        const pan = enc.side * 0.7;
        this.audio.playGhostSting(enc.kind, pan);
        if (enc.kind === "whisper") this.audio.playBreathBehind(pan);
        this.ghostHint = warningFor(enc.kind, enc.requiresBreath);
        if (result.jump || !this.levelJumpDone) this.triggerJumpScare();
        this.pushHud(true);
      } else if (enc.started && !enc.done) {
        this.ghostHint = warningFor(enc.kind, enc.requiresBreath);
      }
      if (result.shouldHit && this.graceTimer <= 0) {
        this.takeHit();
        enc.done = true;
        enc.group.visible = false;
        return;
      }
    }

    this.updateJumpScare(dt);
    this.updateGlanceGhost();
    this.updateWindowFace();
    const near = this.ghosts.some((g) => g.started && !g.done && Math.abs(g.group.position.z - this.playerZ) < 3.2);
    this.canvas.classList.toggle("haunt", near || this.jumpScareTimer > 0);
    document.body.classList.toggle("haunt-shift", near);
    if (near && Math.random() < 0.02) this.audio.playBreathBehind(0.4);
  }

  private updateWindowFace(): void {
    if (this.windowFaceShown || this.playerZ > 6.2) return;
    this.windowFaceShown = true;
    const face = createGhostFor("hands");
    face.position.set(1.42, 1.35, this.playerZ - 0.4);
    face.rotation.y = -Math.PI / 2;
    this.scene.add(face);
    this.windowFace = face;
    this.audio.playGlassKnock(0.8);
    this.audio.playJumpScare();
    window.setTimeout(() => {
      if (this.windowFace) {
        this.scene.remove(this.windowFace);
        this.windowFace = null;
      }
    }, 900);
  }

  private triggerJumpScare(): void {
    if (this.jumpScareTimer > 0) return;
    this.levelJumpDone = true;
    if (this.jumpGhost) this.scene.remove(this.jumpGhost);
    const ghost = createKuntilanak();
    ghost.scale.setScalar(1.7);
    this.scene.add(ghost);
    this.jumpGhost = ghost;
    this.jumpScareTimer = 0.7;
    this.shakeTime = 0.45;
    this.audio.playJumpScare();
    this.audio.playBreathBehind(0);
    const scare = document.getElementById("jumpscare");
    if (scare) {
      scare.hidden = false;
      scare.style.backgroundImage = `url(${jumpscareDataUrl()})`;
    }
  }

  private updateJumpScare(dt: number): void {
    if (!this.jumpGhost) return;
    this.jumpScareTimer -= dt;
    const dir = new THREE.Vector3(0, 0, -1).applyEuler(this.camera.rotation);
    this.jumpGhost.position.copy(this.camera.position).add(dir.multiplyScalar(0.62));
    this.jumpGhost.position.y -= 1.35;
    this.jumpGhost.rotation.y = this.yaw + Math.PI;
    this.jumpGhost.visible = this.jumpScareTimer > 0;
    if (this.jumpScareTimer <= 0) {
      this.scene.remove(this.jumpGhost);
      this.jumpGhost = null;
      const scare = document.getElementById("jumpscare");
      if (scare) scare.hidden = true;
    }
  }

  private updateGlanceGhost(): void {
    const lookingBack = Math.abs(this.yaw) > 2.15;
    if (!lookingBack) {
      if (this.glanceGhost) this.glanceGhost.visible = false;
      return;
    }
    if (!this.glanceGhost) {
      this.glanceGhost = createKuntilanak();
      this.scene.add(this.glanceGhost);
      this.audio.playBreathBehind(0);
    }
    this.glanceGhost.visible = true;
    this.glanceGhost.position.set(this.playerX, 0.1, this.playerZ + 1.35);
    this.glanceGhost.rotation.y = Math.PI;
  }

  private takeHit(): void {
    this.lives -= 1;
    this.carHitTaken = true;
    this.shakeTime = 0.55;
    this.graceTimer = 2.0;
    this.entityPhase = "idle";
    if (this.world) this.world.entity.group.visible = false;
    const [lo, hi] = this.params.entityIntervalSec;
    this.entityTimer = lo + 2.5 + Math.random() * (hi - lo);
    this.audio.playHitShock();

    const earlyLoss = this.lives <= 0 && this.carIndex <= 2;
    const res = recordMistake(this.adaptive, earlyLoss);
    this.adaptive = res.state;
    this.params = computeParams(this.adaptive, this.mode, this.carIndex);

    if (this.lives <= 0) {
      this.screen = "lost";
      this.walking = false;
      this.holdingBreath = false;
      this.pushHud(true);
      this.onFinish(false, this.carIndex, this.mode);
      return;
    }

    if (res.event === "down") {
      this.showToast(`▼ RITME MELAMBAT · LV ${this.adaptive.skillLevel} (Petunjuk diperjelas)`, "down");
    } else {
      this.showToast("Terlihat sosok! Tahan Napas saat lampu berkedip", "down");
    }
    this.pushHud(true);
  }

  getDebugApi() {
    return {
      getSnapshot: () => this.buildSnapshot(),
      triggerEntityNow: (kind: EntityKind = "aisle") => {
        this.entityKind = kind;
        this.entitySide = 1;
        this.entityPhase = "telegraph";
        this.entityTimer = 1.6;
        this.telegraphStartedAt = performance.now();
        this.pushHud(true);
      },
      jumpToCar: (index: number) => {
        this.screen = "playing";
        this.debugHoldGhost = false;
        this.loadCar(Math.max(1, Math.min(6, index)));
        this.pushHud(true);
      },
      showJumpScare: () => {
        this.levelJumpDone = false;
        this.triggerJumpScare();
        this.pushHud(true);
      },
      poseGhost: (kind: GhostKind) => {
        let enc = this.ghosts.find((g) => g.kind === kind);
        if (!enc && this.world) {
          const group = createGhostFor(kind);
          group.position.set(0.05, kind === "crawler" ? 0 : 0.08, this.playerZ - 2.8);
          this.world.root.add(group);
          enc = {
            id: `debug-${kind}`,
            kind,
            group,
            head: group.getObjectByName("head") ?? null,
            triggerZ: group.position.z,
            side: 1,
            requiresBreath: false,
            movesOnlyInDark: false,
            jumpScare: false,
            started: true,
            done: false,
            hitArmed: false,
            timer: 4,
            duration: 4,
            flickerStep: 0,
            baseZ: group.position.z,
            stingPlayed: true,
            twitch: 0,
          };
          this.ghosts.push(enc);
        }
        if (!enc) return { ok: false, kind, car: this.carIndex };
        this.debugHoldGhost = true;
        this.ghosts.forEach((g) => {
          if (g !== enc) g.group.visible = false;
        });
        enc.started = true;
        enc.done = false;
        enc.group.visible = true;
        enc.timer = Math.max(enc.timer, enc.duration);
        this.playerX = 0;
        this.yaw = 0;
        this.pitch = -0.04;
        if (enc.kind === "endFigure" || enc.kind === "flickerCloser") {
          this.playerZ = enc.group.position.z + 2.15;
          this.pitch = 0.08;
        } else if (enc.kind === "hanger") {
          this.playerZ = enc.group.position.z + 1.7;
          this.pitch = 0.18;
        } else if (enc.kind === "crawler") {
          this.playerZ = enc.group.position.z + 1.55;
          this.playerX = enc.side * -0.15;
          this.yaw = enc.side === 1 ? -0.42 : 0.42;
          this.pitch = -0.32;
        } else if (enc.kind === "seated") {
          this.playerZ = enc.group.position.z + 2.2;
          this.yaw = enc.side === 1 ? -0.55 : 0.55;
          this.pitch = -0.08;
        } else if (enc.kind === "hands" || enc.kind === "windowRunner") {
          this.playerZ = enc.group.position.z + 1.15;
          this.playerX = enc.side * -0.25;
          this.yaw = enc.side === 1 ? -1.15 : 1.15;
          this.pitch = enc.kind === "hands" ? 0.02 : -0.02;
        } else if (enc.kind === "pocong" || enc.kind === "kuntilanak" || enc.kind === "whisper") {
          this.playerZ = enc.group.position.z + 2.05;
          this.pitch = 0.12;
        } else {
          this.playerZ = enc.group.position.z + 2.5;
          this.yaw = enc.side === 1 ? -0.35 : 0.35;
        }
        this.ghostHint = warningFor(enc.kind, enc.requiresBreath);
        this.pushHud(true);
        return { ok: true, kind: enc.kind, car: this.carIndex, z: enc.group.position.z };
      },
      selectFuse: (color: FuseColorId) => this.selectFuse(color),
      placeFuse: (slot: number, color?: FuseColorId) => this.placeFuse(slot, color),
      retryFuse: () => this.retryFuse(),
      openFuseNow: () => {
        const f = this.world?.fuseBoxes.find((x) => !x.repaired);
        if (!f) return;
        this.playerZ = f.position.z + 1.4;
        this.playerX = f.position.x * 0.2;
        this.openFusePuzzle(f);
      },
      solveFuseNow: () => {
        if (!this.fusePuzzle) this.getDebugApi().openFuseNow();
        const puzzle = this.fusePuzzle;
        if (!puzzle) return;
        puzzle.interruptActive = false;
        puzzle.colors.forEach((c, i) => {
          puzzle.placed[i] = c;
        });
        puzzle.tray = [];
        this.succeedFuse();
      },
      forcePowerOn: () => {
        this.powerOnTimer = 2.2;
        this.revealPowerGhost();
        this.audio.playPowerClunk();
        this.pushHud(true);
      },
      setPose: (z: number, yaw = 0, pitch = -0.02) => {
        this.playerZ = z;
        this.yaw = yaw;
        this.pitch = pitch;
        this.pushHud(true);
      },
      frameGameplayShowcase: () => {
        const f = this.world?.fuseBoxes.find((x) => !x.repaired);
        if (f) {
          // Stand in the aisle slightly behind the fuse box so both the glowing fuse box on the left AND the eerie entity down the aisle are in full cinematic view!
          this.playerZ = f.position.z + 1.65;
          this.playerX = 0.18;
          this.yaw = 0.22;
          this.pitch = -0.02;
          this.toast = null;
          this.toastTimer = 0;
          this.pushHud(true);
        }
      },
      testAdaptiveUpAndDown: () => {
        const startLv = this.adaptive.skillLevel;
        // Simulate 3 fast stealth dodges -> should step UP
        let cur = { ...this.adaptive, stealthStreak: 0, mistakeStreak: 0 };
        for (let i = 0; i < 3; i++) {
          cur = recordStealthSuccess(cur, 780).state;
        }
        const afterUp = cur.skillLevel;
        // Simulate 2 mistakes -> should step DOWN
        cur = recordMistake(cur, false).state;
        cur = recordMistake(cur, false).state;
        const afterDown = cur.skillLevel;
        // Restore clean state
        saveAdaptive(this.adaptive);
        return { startLv, afterUp, afterDown };
      },
    };
  }

  private buildSnapshot(): HudSnapshot {
    const fuses = this.world?.fuseBoxes || [];
    const nearFuse = this.findNearestFuse();
    let warningText: string | null = null;
    if (this.entityPhase === "telegraph") {
      warningText =
        this.entityKind === "aisle"
          ? "BAYANGAN DI LORONG — TAHAN NAPAS!"
          : this.entityKind === "platform"
          ? "PENJAGA PERON DI LUAR — MATIKAN SENTER!"
          : `SOSOK DI JENDELA ${this.entitySide === 1 ? "KANAN" : "KIRI"} — TAHAN NAPAS!`;
    } else if (this.entityPhase === "passing") {
      warningText = this.holdingBreath ? "DIAM... SOSOK SEDANG MELINTAS" : "BAHAYA! TAHAN NAPAS SEKARANG!";
    } else if (this.fusePuzzle?.interruptActive) {
      warningText = this.holdingBreath ? "DIAM... SOSOK DI BELAKANG" : "LIHAT KE BELAKANG — TAHAN NAPAS!";
    } else if (this.ghostHint) {
      warningText = this.ghostHint;
    }

    let nextFuseHint: string | null = null;
    if (this.params.showExtraHint && !this.allFusesRepaired()) {
      const next = fuses.find((f) => !f.repaired);
      if (next) {
        const sideLbl = next.position.x < 0 ? "dinding kiri" : "dinding kanan";
        nextFuseHint = `Sekring berikutnya di ${sideLbl}`;
      }
    }

    return {
      screen: this.screen,
      mode: this.mode,
      carIndex: this.carIndex,
      totalCars: this.totalCars,
      stationName: STATION_NAMES[(this.carIndex - 1) % STATION_NAMES.length],
      lives: this.lives,
      maxLives: this.maxLives,
      fusesDone: fuses.filter((f) => f.repaired).length,
      fusesTotal: fuses.length,
      breath: Math.round(this.breath),
      holdingBreath: this.holdingBreath,
      walking: this.walking,
      doorUnlocked: this.allFusesRepaired(),
      nearFuse: nearFuse ? { id: nearFuse.id, progress: nearFuse.progress, required: nearFuse.requiredTaps } : null,
      nearDoor: this.isNearDoor() && this.allFusesRepaired(),
      warningText,
      warningUrgent:
        (this.entityPhase === "passing" && !this.holdingBreath) ||
        (!!this.fusePuzzle?.interruptActive && !this.holdingBreath) ||
        this.ghosts.some((g) => g.requiresBreath && g.started && !g.done && !this.holdingBreath),
      entityPhase: this.entityPhase,
      adaptive: this.adaptive,
      params: this.params,
      toast: this.toast,
      stealthDodges: this.stealthDodges,
      muted: this.audio.isMuted(),
      nextFuseHint,
      fusePuzzle: this.fusePuzzle ? { ...this.fusePuzzle, placed: [...this.fusePuzzle.placed], tray: [...this.fusePuzzle.tray], colors: [...this.fusePuzzle.colors] } : null,
      powerOn: this.powerOnTimer > 0,
      ghostHint: this.ghostHint,
    };
  }

  private pushHud(force: boolean): void {
    if (force || this.elapsed - this.lastHudPush > 0.09) {
      this.lastHudPush = this.elapsed;
      this.onHud(this.buildSnapshot());
    }
  }
}
