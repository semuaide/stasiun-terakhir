import * as THREE from "three";

export type FaceStyle = "kuntilanak" | "pocong" | "crawler";

interface FaceMaps {
  map: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
}

const cache = new Map<FaceStyle, FaceMaps>();

function canvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return [c, c.getContext("2d")!];
}

function paintFace(style: FaceStyle): FaceMaps {
  const [c, ctx] = canvas(512, 512);
  const [b, bctx] = canvas(512, 512);

  const skin = style === "pocong" ? "#3a424c" : style === "crawler" ? "#343c36" : "#3a443c";
  const bruise = style === "kuntilanak" ? "#2a3340" : "#2c2824";
  ctx.fillStyle = skin;
  ctx.fillRect(0, 0, 512, 512);

  const shade = ctx.createRadialGradient(256, 230, 40, 256, 260, 250);
  shade.addColorStop(0, "rgba(58,68,62,0.12)");
  shade.addColorStop(0.55, "rgba(22,26,24,0.42)");
  shade.addColorStop(1, "rgba(8,9,8,0.82)");
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, 512, 512);

  // Bruised hollows
  ctx.fillStyle = bruise;
  ctx.globalAlpha = 0.7;
  ctx.beginPath();
  ctx.ellipse(168, 214, 62, 48, -0.2, 0, Math.PI * 2);
  ctx.ellipse(344, 214, 62, 48, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;

  // Deep sockets
  const socket = (x: number) => {
    const g = ctx.createRadialGradient(x, 208, 6, x, 214, 46);
    g.addColorStop(0, "#020303");
    g.addColorStop(0.55, "#070908");
    g.addColorStop(1, "rgba(20,24,22,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(x, 214, 40, 50, 0, 0, Math.PI * 2);
    ctx.fill();
  };
  socket(176);
  socket(336);

  // Tiny pale pupils, almost lost in the sockets
  ctx.fillStyle = "#5c6658";
  ctx.beginPath();
  ctx.arc(178, 216, 3.2, 0, Math.PI * 2);
  ctx.arc(334, 216, 3.2, 0, Math.PI * 2);
  ctx.fill();

  // Nose bridge and dark nostrils; pocong gets cotton plugs
  ctx.fillStyle = "#2c342e";
  ctx.beginPath();
  ctx.moveTo(256, 230);
  ctx.lineTo(238, 292);
  ctx.lineTo(274, 292);
  ctx.closePath();
  ctx.fill();
  if (style === "pocong") {
    ctx.fillStyle = "#6a624c";
    ctx.beginPath();
    ctx.ellipse(244, 300, 9, 7, 0, 0, Math.PI * 2);
    ctx.ellipse(268, 300, 9, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#3e3a30";
    ctx.fillRect(240, 296, 8, 3);
    ctx.fillRect(264, 296, 8, 3);
  } else {
    ctx.fillStyle = "#0a0c0b";
    ctx.beginPath();
    ctx.ellipse(244, 300, 8, 6, 0.2, 0, Math.PI * 2);
    ctx.ellipse(268, 300, 8, 6, -0.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Jaw stretched too wide
  ctx.fillStyle = "#120c0c";
  ctx.beginPath();
  ctx.ellipse(256, 392, 58, 78, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#2a1214";
  ctx.beginPath();
  ctx.ellipse(256, 400, 40, 58, 0, 0, Math.PI * 2);
  ctx.fill();

  // Cracked lips
  ctx.strokeStyle = "#4a2428";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.ellipse(256, 368, 62, 28, 0, Math.PI * 1.05, Math.PI * 1.95);
  ctx.stroke();
  ctx.strokeStyle = "#6a3034";
  ctx.lineWidth = 2;
  for (let i = 0; i < 7; i++) {
    const x = 210 + i * 14;
    ctx.beginPath();
    ctx.moveTo(x, 352);
    ctx.lineTo(x + 4, 366);
    ctx.stroke();
  }

  // Veins
  ctx.strokeStyle = "rgba(48, 42, 62, 0.7)";
  ctx.lineWidth = 1.4;
  const veins = [
    [150, 160, 190, 250, 170, 310],
    [360, 150, 330, 240, 350, 320],
    [256, 140, 248, 190, 262, 230],
    [200, 330, 180, 380, 210, 430],
    [310, 330, 340, 390, 300, 440],
  ];
  veins.forEach(([x1, y1, x2, y2, x3, y3]) => {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo(x2, y2, x3, y3);
    ctx.stroke();
  });

  // Grime and dried-blood streaks
  for (let i = 0; i < 18; i++) {
    const x = 120 + Math.random() * 270;
    const y = 150 + Math.random() * 280;
    ctx.strokeStyle = i % 3 === 0 ? "rgba(78, 28, 30, 0.55)" : "rgba(28, 26, 22, 0.4)";
    ctx.lineWidth = 1 + Math.random() * 2.5;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (Math.random() - 0.5) * 16, y + 18 + Math.random() * 40);
    ctx.stroke();
  }

  // Bump: sockets and mouth recessed, brow raised
  bctx.fillStyle = "#808080";
  bctx.fillRect(0, 0, 512, 512);
  bctx.fillStyle = "#202020";
  bctx.beginPath();
  bctx.ellipse(176, 214, 38, 48, 0, 0, Math.PI * 2);
  bctx.ellipse(336, 214, 38, 48, 0, 0, Math.PI * 2);
  bctx.ellipse(256, 392, 54, 74, 0, 0, Math.PI * 2);
  bctx.fill();
  bctx.fillStyle = "#b0b0b0";
  bctx.beginPath();
  bctx.ellipse(176, 168, 48, 16, 0, 0, Math.PI * 2);
  bctx.ellipse(336, 168, 48, 16, 0, 0, Math.PI * 2);
  bctx.fill();

  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  const bump = new THREE.CanvasTexture(b);
  return { map, bump };
}

export function faceMaps(style: FaceStyle): FaceMaps {
  const hit = cache.get(style);
  if (hit) return hit;
  const made = paintFace(style);
  cache.set(style, made);
  return made;
}

export function shroudTexture(): THREE.CanvasTexture {
  const [c, ctx] = canvas(256, 512);
  ctx.fillStyle = "#4a3c28";
  ctx.fillRect(0, 0, 256, 512);
  for (let i = 0; i < 48; i++) {
    ctx.fillStyle = i % 3 === 0 ? "rgba(28, 20, 12, 0.5)" : i % 3 === 1 ? "rgba(72, 52, 28, 0.32)" : "rgba(58, 28, 22, 0.28)";
    ctx.beginPath();
    ctx.ellipse(Math.random() * 256, Math.random() * 512, 18 + Math.random() * 40, 10 + Math.random() * 24, Math.random(), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = "rgba(70, 28, 24, 0.45)";
  ctx.lineWidth = 3;
  for (let i = 0; i < 8; i++) {
    ctx.beginPath();
    ctx.moveTo(20 + i * 28, 40);
    ctx.lineTo(10 + i * 30, 480);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

export function dressTexture(): THREE.CanvasTexture {
  const [c, ctx] = canvas(256, 512);
  ctx.fillStyle = "#121014";
  ctx.fillRect(0, 0, 256, 512);
  for (let i = 0; i < 36; i++) {
    ctx.fillStyle = i % 2 ? "rgba(42, 22, 24, 0.34)" : "rgba(18, 16, 14, 0.4)";
    ctx.fillRect(Math.random() * 256, Math.random() * 512, 20 + Math.random() * 50, 8 + Math.random() * 30);
  }
  ctx.fillStyle = "rgba(20, 18, 16, 0.5)";
  for (let y = 0; y < 512; y += 7) ctx.fillRect(0, y, 256, 1);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function hairCardTexture(): THREE.CanvasTexture {
  const [c, ctx] = canvas(64, 256);
  ctx.clearRect(0, 0, 64, 256);
  for (let i = 0; i < 9; i++) {
    const x = 6 + i * 6;
    ctx.strokeStyle = i % 2 ? "rgba(8,6,7,0.95)" : "rgba(18,12,14,0.8)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.bezierCurveTo(x + 4, 80, x - 5, 160, x + 2, 256);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function jumpscareDataUrl(): string {
  const [c, ctx] = canvas(720, 1280);
  ctx.fillStyle = "#070605";
  ctx.fillRect(0, 0, 720, 1280);

  const skin = ctx.createRadialGradient(360, 560, 40, 360, 640, 420);
  skin.addColorStop(0, "#4a554c");
  skin.addColorStop(0.45, "#343e38");
  skin.addColorStop(1, "#161a18");
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.ellipse(360, 620, 250, 340, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#1c2430";
  ctx.globalAlpha = 0.55;
  ctx.beginPath();
  ctx.ellipse(250, 500, 90, 70, -0.15, 0, Math.PI * 2);
  ctx.ellipse(470, 500, 90, 70, 0.15, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;

  const socket = (x: number) => {
    const g = ctx.createRadialGradient(x, 510, 8, x, 518, 78);
    g.addColorStop(0, "#010202");
    g.addColorStop(0.6, "#070808");
    g.addColorStop(1, "rgba(18,20,18,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(x, 518, 62, 78, 0, 0, Math.PI * 2);
    ctx.fill();
  };
  socket(248);
  socket(472);

  ctx.fillStyle = "#4a5448";
  ctx.beginPath();
  ctx.arc(252, 522, 4, 0, Math.PI * 2);
  ctx.arc(468, 522, 4, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#1a201c";
  ctx.beginPath();
  ctx.moveTo(360, 540);
  ctx.lineTo(328, 650);
  ctx.lineTo(392, 650);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#050606";
  ctx.beginPath();
  ctx.ellipse(342, 662, 12, 9, 0.2, 0, Math.PI * 2);
  ctx.ellipse(378, 662, 12, 9, -0.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#0c0808";
  ctx.beginPath();
  ctx.ellipse(360, 860, 92, 130, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#2a1014";
  ctx.beginPath();
  ctx.ellipse(360, 878, 64, 96, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "#4a2428";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.ellipse(360, 800, 98, 42, 0, Math.PI * 1.05, Math.PI * 1.95);
  ctx.stroke();

  ctx.strokeStyle = "rgba(36, 32, 52, 0.75)";
  ctx.lineWidth = 2;
  [
    [210, 400, 250, 560, 230, 700],
    [510, 390, 470, 540, 500, 690],
    [360, 360, 348, 460, 372, 530],
  ].forEach(([x1, y1, x2, y2, x3, y3]) => {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo(x2, y2, x3, y3);
    ctx.stroke();
  });

  for (let i = 0; i < 28; i++) {
    const x = 180 + Math.random() * 360;
    const y = 380 + Math.random() * 520;
    ctx.strokeStyle = i % 3 === 0 ? "rgba(72, 22, 24, 0.6)" : "rgba(16, 14, 12, 0.45)";
    ctx.lineWidth = 1.5 + Math.random() * 3;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (Math.random() - 0.5) * 18, y + 24 + Math.random() * 50);
    ctx.stroke();
  }

  ctx.strokeStyle = "rgba(8,6,7,0.92)";
  ctx.lineWidth = 3;
  for (let i = 0; i < 26; i++) {
    const x = 90 + i * 22;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.bezierCurveTo(x + 18, 280, x - 24, 620, x + 8, 1280);
    ctx.stroke();
  }

  const vignette = ctx.createRadialGradient(360, 640, 180, 360, 640, 620);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(0,0,0,0.55)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 720, 1280);

  return c.toDataURL("image/png");
}
