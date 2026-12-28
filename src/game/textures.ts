import * as THREE from "three";

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d")!;
  return [c, ctx];
}

function toTex(c: HTMLCanvasElement, repeatX = 1, repeatY = 1): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  return tex;
}

export function createFloorTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512, 512);
  ctx.fillStyle = "#182026";
  ctx.fillRect(0, 0, 512, 512);

  // Ribbed rubber subway tiles
  for (let y = 0; y < 512; y += 32) {
    ctx.fillStyle = y % 64 === 0 ? "#1b252c" : "#151c22";
    ctx.fillRect(0, y, 512, 30);
    ctx.fillStyle = "rgba(0,0,0,0.35)";
    ctx.fillRect(0, y + 30, 512, 2);
  }
  // Studs
  ctx.fillStyle = "rgba(180,210,220,0.06)";
  for (let x = 16; x < 512; x += 32) {
    for (let y = 16; y < 512; y += 32) {
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // Subtle grime & wet sheen patches
  for (let i = 0; i < 60; i++) {
    ctx.fillStyle = i % 2 === 0 ? "rgba(5,10,14,0.18)" : "rgba(120,185,180,0.04)";
    ctx.beginPath();
    ctx.ellipse(Math.random() * 512, Math.random() * 512, 18 + Math.random() * 44, 10 + Math.random() * 28, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // Yellow safety edges left & right
  ctx.fillStyle = "#c9952b";
  ctx.fillRect(8, 0, 14, 512);
  ctx.fillRect(490, 0, 14, 512);
  ctx.fillStyle = "#182026";
  for (let y = 0; y < 512; y += 32) {
    ctx.fillRect(8, y, 14, 8);
    ctx.fillRect(490, y, 14, 8);
  }
  return toTex(c, 1, 7);
}

export function createWallTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512, 512);
  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, "#24333b");
  g.addColorStop(0.55, "#1b272e");
  g.addColorStop(1, "#131b20");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  // Brushed horizontal metal grain
  for (let y = 0; y < 512; y += 2) {
    ctx.fillStyle = y % 4 === 0 ? "rgba(255,255,255,0.025)" : "rgba(0,0,0,0.04)";
    ctx.fillRect(0, y, 512, 1);
  }
  // Panel seams & rivets
  ctx.strokeStyle = "rgba(0,0,0,0.45)";
  ctx.lineWidth = 3;
  ctx.strokeRect(4, 4, 248, 504);
  ctx.strokeRect(260, 4, 248, 504);

  // Subtle teal transit stripe
  ctx.fillStyle = "#2b5e63";
  ctx.fillRect(0, 295, 512, 18);
  ctx.fillStyle = "#d9923b";
  ctx.fillRect(0, 315, 512, 6);

  // Rust / condensation streaks
  for (let i = 0; i < 14; i++) {
    const x = Math.random() * 512;
    const h = 40 + Math.random() * 140;
    const rg = ctx.createLinearGradient(x, 0, x, h);
    rg.addColorStop(0, "rgba(85,48,26,0.22)");
    rg.addColorStop(1, "rgba(85,48,26,0)");
    ctx.fillStyle = rg;
    ctx.fillRect(x, 30 + Math.random() * 260, 4 + Math.random() * 8, h);
  }
  return toTex(c, 5, 1);
}

export function createTunnelTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512, 512);
  ctx.fillStyle = "#0a0e12";
  ctx.fillRect(0, 0, 512, 512);
  // Concrete ribs & pipes
  for (let x = 0; x < 512; x += 64) {
    ctx.fillStyle = "#151d24";
    ctx.fillRect(x, 0, 14, 512);
    ctx.fillStyle = "#070a0d";
    ctx.fillRect(x + 14, 0, 6, 512);
  }
  // Horizontal cables
  ctx.fillStyle = "#1d2730";
  ctx.fillRect(0, 180, 512, 10);
  ctx.fillRect(0, 205, 512, 6);
  ctx.fillRect(0, 340, 512, 12);
  return toTex(c, 10, 1);
}

export function createRouteMapTexture(activeCar: number): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512, 128);
  ctx.fillStyle = "#0a1116";
  ctx.fillRect(0, 0, 512, 128);
  ctx.strokeStyle = "#48747a";
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, 504, 120);

  ctx.fillStyle = "#88d9c8";
  ctx.font = "bold 18px monospace";
  ctx.fillText("JALUR TENGAH MALAM · 00:00", 22, 32);

  const stops = ["KOTA LAMA", "TEROWONGAN 0", "BARAT", "PERON SUNYI", "GUDANG REL", "TERAKHIR"];
  ctx.strokeStyle = "#35585e";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(42, 74);
  ctx.lineTo(470, 74);
  ctx.stroke();

  stops.forEach((name, idx) => {
    const x = 42 + idx * 85.6;
    const done = idx + 1 < activeCar;
    const cur = idx + 1 === activeCar;
    ctx.beginPath();
    ctx.arc(x, 74, cur ? 10 : 7, 0, Math.PI * 2);
    ctx.fillStyle = cur ? "#ff9d3b" : done ? "#52c49b" : "#22363d";
    ctx.fill();
    ctx.strokeStyle = "#d9f2ec";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = cur ? "#ffd28a" : "#9db8bc";
    ctx.font = "bold 10px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(name, x, 105);
  });
  ctx.textAlign = "left";
  return toTex(c, 1, 1);
}

export function createPosterTexture(variant: number): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256, 360);
  const bg = variant === 0 ? "#18242a" : variant === 1 ? "#241918" : "#16201f";
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 256, 360);
  ctx.strokeStyle = variant === 1 ? "#d46348" : "#7ec4b4";
  ctx.lineWidth = 6;
  ctx.strokeRect(10, 10, 236, 340);

  ctx.textAlign = "center";
  ctx.fillStyle = variant === 1 ? "#ff9d3b" : "#9de3d2";
  ctx.font = "bold 20px monospace";
  const heads = ["PERINGATAN", "KERETA 00:00", "PROTOKOL REL"];
  ctx.fillText(heads[variant % 3], 128, 58);

  // Graphic icon
  ctx.strokeStyle = "#e8f0ec";
  ctx.lineWidth = 3;
  if (variant === 0) {
    ctx.beginPath();
    ctx.ellipse(128, 155, 62, 34, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(128, 155, 16, 0, Math.PI * 2);
    ctx.fillStyle = "#ff9d3b";
    ctx.fill();
  } else if (variant === 1) {
    ctx.strokeRect(72, 112, 112, 82);
    ctx.fillStyle = "#c8453a";
    ctx.fillRect(88, 128, 34, 34);
    ctx.fillRect(134, 128, 34, 34);
  } else {
    ctx.beginPath();
    ctx.moveTo(128, 105);
    ctx.lineTo(175, 195);
    ctx.lineTo(81, 195);
    ctx.closePath();
    ctx.stroke();
    ctx.fillStyle = "#ff9d3b";
    ctx.font = "bold 44px sans-serif";
    ctx.fillText("!", 128, 182);
  }

  ctx.fillStyle = "#d9e4e2";
  ctx.font = "bold 16px sans-serif";
  const lines =
    variant === 0
      ? ["JANGAN TATAP", "JENDELA SAAT", "LAMPU BERKEDIP"]
      : variant === 1
      ? ["MATIKAN SENTER", "& TAHAN NAPAS", "SAAT SOSOK LEWAT"]
      : ["PERBAIKI SEKRING", "UNTUK MEMBUKA", "PINTU GERBONG"];
  lines.forEach((ln, i) => ctx.fillText(ln, 128, 245 + i * 26));
  return toTex(c, 1, 1);
}

export function createStationSignTexture(stationName: string): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512, 128);
  ctx.fillStyle = "#0e1920";
  ctx.fillRect(0, 0, 512, 128);
  ctx.fillStyle = "#d48a2e";
  ctx.fillRect(0, 0, 512, 14);
  ctx.fillRect(0, 114, 512, 14);
  ctx.fillStyle = "#e8f2ef";
  ctx.font = "bold 36px monospace";
  ctx.textAlign = "center";
  ctx.fillText(stationName.toUpperCase(), 256, 76);
  return toTex(c, 1, 1);
}
