export const FUSE_COLORS = [
  { id: "merah", label: "Merah", hex: "#e24b4b" },
  { id: "kuning", label: "Kuning", hex: "#e2b13a" },
  { id: "biru", label: "Biru", hex: "#3aa0e2" },
  { id: "hijau", label: "Hijau", hex: "#3ad48a" },
  { id: "putih", label: "Putih", hex: "#e8eef2" },
] as const;

export type FuseColorId = (typeof FUSE_COLORS)[number]["id"];

export interface FusePuzzle {
  fuseId: number;
  colors: FuseColorId[];
  tray: FuseColorId[];
  placed: (FuseColorId | null)[];
  timeLeft: number;
  timeTotal: number;
  interruptions: number;
  interruptionLeft: number;
  nextInterruptAt: number;
  interruptActive: boolean;
  interruptNeedBreath: boolean;
  status: "playing" | "success" | "fail";
  failReason: string;
  selected: FuseColorId | null;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function fuseCountFor(carIndex: number, tapsPerFuse: number): number {
  return Math.max(2, Math.min(5, tapsPerFuse + (carIndex >= 4 ? 1 : 0)));
}

export function fuseTimeFor(carIndex: number): number {
  return Math.max(10, 20 - carIndex * 1.35);
}

export function interruptCountFor(carIndex: number): number {
  return carIndex <= 2 ? 1 : carIndex <= 4 ? 2 : 3;
}

export function createFusePuzzle(fuseId: number, carIndex: number, tapsPerFuse: number): FusePuzzle {
  const count = fuseCountFor(carIndex, tapsPerFuse);
  const colors = shuffle(FUSE_COLORS.map((c) => c.id)).slice(0, count) as FuseColorId[];
  const timeTotal = fuseTimeFor(carIndex);
  const interruptions = interruptCountFor(carIndex);
  return {
    fuseId,
    colors,
    tray: shuffle(colors),
    placed: Array.from({ length: count }, () => null),
    timeLeft: timeTotal,
    timeTotal,
    interruptions,
    interruptionLeft: 0,
    nextInterruptAt: timeTotal * 0.62,
    interruptActive: false,
    interruptNeedBreath: true,
    status: "playing",
    failReason: "",
    selected: null,
  };
}

export function colorMeta(id: FuseColorId) {
  return FUSE_COLORS.find((c) => c.id === id)!;
}
