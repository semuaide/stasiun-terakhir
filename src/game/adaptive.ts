export type GameMode = "rute" | "ekspres" | "pengamat";

export interface AdaptiveState {
  skillLevel: number; // 1..10
  stealthStreak: number;
  carStreak: number;
  mistakeStreak: number;
  avgReactionMs: number;
  reactionSamples: number;
  carsClearedTotal: number;
  runsPlayed: number;
  runsWon: number;
  bestLevel: number;
  lastAdjustment: "up" | "down" | "steady";
}

export interface AdaptiveParams {
  effectiveLevel: number;
  entityIntervalSec: [number, number];
  telegraphSec: number;
  passDurationSec: number;
  fusesPerCar: number;
  tapsPerFuse: number;
  blackoutChance: number;
  breathDrainPerSec: number;
  breathRegenPerSec: number;
  showExtraHint: boolean;
  perks: {
    bateraiStabil: boolean;
    napasPanjang: boolean;
    indraRel: boolean;
  };
}

const KEY = "stasiun-adaptive-v1";

const DEFAULT_STATE: AdaptiveState = {
  skillLevel: 3,
  stealthStreak: 0,
  carStreak: 0,
  mistakeStreak: 0,
  avgReactionMs: 1450,
  reactionSamples: 0,
  carsClearedTotal: 0,
  runsPlayed: 0,
  runsWon: 0,
  bestLevel: 3,
  lastAdjustment: "steady",
};

export function loadAdaptive(): AdaptiveState {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || "null");
    if (!raw || typeof raw !== "object") return { ...DEFAULT_STATE };
    return {
      ...DEFAULT_STATE,
      ...raw,
      skillLevel: clamp(Number(raw.skillLevel) || 3, 1, 10),
    };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

export function saveAdaptive(s: AdaptiveState): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    // ignore
  }
}

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

export function computeParams(state: AdaptiveState, mode: GameMode, carIndex: number): AdaptiveParams {
  let lv = state.skillLevel;
  if (mode === "ekspres") lv = clamp(lv + 2, 4, 10);
  if (mode === "pengamat") lv = clamp(lv - 2, 1, 5);

  const carBoost = Math.min(2, Math.floor((carIndex - 1) / 2));
  const eff = clamp(lv + carBoost * 0.45, 1, 10);

  const perks = {
    bateraiStabil: state.carStreak >= 2,
    napasPanjang: state.stealthStreak >= 3,
    indraRel: state.carStreak >= 4 || state.stealthStreak >= 5,
  };

  // Smooth reaction window: 2.9s at Lv1 down to 1.35s at Lv10, +0.55s with Indra Rel perk
  const baseTelegraph = 2.95 - (eff - 1) * 0.17;
  const telegraphSec = Number((baseTelegraph + (perks.indraRel ? 0.55 : 0) + (mode === "pengamat" ? 0.65 : 0)).toFixed(2));

  // Interval between entities
  const minInt = Math.max(6.2, 14.5 - eff * 0.78);
  const maxInt = Math.max(minInt + 3.5, 20.5 - eff * 0.95);

  // Pass duration: shorter at low level, suspenseful at mid/high
  const passDurationSec = Number((2.6 + eff * 0.14).toFixed(2));

  // Fuses per car: 1 in car 1, 2 in cars 2..4, 2-3 in cars 5..6
  const fusesPerCar = carIndex === 1 ? 1 : carIndex <= 4 ? 2 : eff >= 6 ? 3 : 2;
  const tapsPerFuse = eff >= 7 ? 4 : eff >= 4 ? 3 : 2;

  const blackoutChance = mode === "pengamat" ? 0.08 : clamp(0.1 + (eff - 2) * 0.06, 0.08, 0.55);

  const breathDrainPerSec = (perks.napasPanjang ? 14 : 19) + (eff - 1) * 0.6;
  const breathRegenPerSec = perks.napasPanjang ? 28 : 21;

  return {
    effectiveLevel: Math.round(eff),
    entityIntervalSec: [minInt, maxInt],
    telegraphSec,
    passDurationSec,
    fusesPerCar,
    tapsPerFuse,
    blackoutChance,
    breathDrainPerSec,
    breathRegenPerSec,
    showExtraHint: state.skillLevel <= 3 || state.mistakeStreak >= 1 || mode === "pengamat",
    perks,
  };
}

export function recordStealthSuccess(state: AdaptiveState, reactionMs: number): { state: AdaptiveState; event: "up" | null; perkUnlocked: string | null } {
  const prevPerks = {
    napasPanjang: state.stealthStreak >= 3,
    indraRel: state.carStreak >= 4 || state.stealthStreak >= 5,
  };

  const samples = Math.min(20, state.reactionSamples + 1);
  const avg = Math.round((state.avgReactionMs * state.reactionSamples + clamp(reactionMs, 200, 4000)) / samples);
  const next: AdaptiveState = {
    ...state,
    stealthStreak: state.stealthStreak + 1,
    mistakeStreak: 0,
    avgReactionMs: avg,
    reactionSamples: samples,
    lastAdjustment: "steady",
  };

  let event: "up" | null = null;
  if (next.stealthStreak >= 3 && next.stealthStreak % 3 === 0 && reactionMs < 1550 && next.skillLevel < 10) {
    next.skillLevel += 1;
    next.bestLevel = Math.max(next.bestLevel, next.skillLevel);
    next.lastAdjustment = "up";
    event = "up";
  }

  let perkUnlocked: string | null = null;
  if (!prevPerks.napasPanjang && next.stealthStreak >= 3) perkUnlocked = "Napas Panjang (+35% Tahan Napas)";
  else if (!prevPerks.indraRel && next.stealthStreak >= 5) perkUnlocked = "Indra Rel (Peringatan Lebih Awal)";

  saveAdaptive(next);
  return { state: next, event, perkUnlocked };
}

export function recordCarCleared(state: AdaptiveState, cleanCar: boolean): { state: AdaptiveState; event: "up" | null; perkUnlocked: string | null } {
  const prevBat = state.carStreak >= 2;
  const prevIndra = state.carStreak >= 4 || state.stealthStreak >= 5;
  const next: AdaptiveState = {
    ...state,
    carsClearedTotal: state.carsClearedTotal + 1,
    carStreak: cleanCar ? state.carStreak + 1 : 0,
    mistakeStreak: cleanCar ? 0 : state.mistakeStreak,
    lastAdjustment: "steady",
  };

  let event: "up" | null = null;
  if (cleanCar && next.carStreak >= 2 && next.carStreak % 2 === 0 && next.skillLevel < 10) {
    next.skillLevel += 1;
    next.bestLevel = Math.max(next.bestLevel, next.skillLevel);
    next.lastAdjustment = "up";
    event = "up";
  }

  let perkUnlocked: string | null = null;
  if (!prevBat && next.carStreak >= 2) perkUnlocked = "Baterai Stabil (Senter Lebih Terang)";
  else if (!prevIndra && next.carStreak >= 4) perkUnlocked = "Indra Rel (Peringatan Lebih Awal)";

  saveAdaptive(next);
  return { state: next, event, perkUnlocked };
}

export function recordMistake(state: AdaptiveState, earlyLoss = false): { state: AdaptiveState; event: "down" | null } {
  const next: AdaptiveState = {
    ...state,
    stealthStreak: 0,
    carStreak: 0,
    mistakeStreak: state.mistakeStreak + 1,
    lastAdjustment: "steady",
  };

  let event: "down" | null = null;
  if ((next.mistakeStreak >= 2 || earlyLoss) && next.skillLevel > 1) {
    next.skillLevel -= 1;
    next.mistakeStreak = 0;
    next.lastAdjustment = "down";
    event = "down";
  }

  saveAdaptive(next);
  return { state: next, event };
}
