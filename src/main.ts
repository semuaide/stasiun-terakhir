import "./style.css";
import { StasiunGame, type HudSnapshot } from "./game/game";
import type { GameMode } from "./game/adaptive";
import { BOOKS, coverHTML, esc, loadUnlocked, readerHTML, saveUnlocked, unlockNext, type Book } from "./ui/books";

const ui = document.getElementById("ui")!;
const canvas = document.getElementById("gl") as HTMLCanvasElement;

let unlockedIds = loadUnlocked();
let showShelf = false;
let readingBook: { book: Book; chapter: number } | null = null;
let lastEarned: Book[] = [];
let lastOutcome: { won: boolean; carReached: number; mode: GameMode } | null = null;
let latestSnap: HudSnapshot | null = null;
let renderedViewKey = "";

const game = new StasiunGame(
  canvas,
  (snap) => {
    latestSnap = snap;
    if (!showShelf && !readingBook) syncView();
  },
  (won, carReached, mode) => {
    lastOutcome = { won, carReached, mode };
    const count = won ? (mode === "ekspres" ? 3 : mode === "pengamat" ? 1 : 2) : 1; // 1 consolation book on loss!
    const earned = unlockNext(unlockedIds, count);
    if (earned.length > 0) {
      unlockedIds = [...unlockedIds, ...earned.map((b) => b.id)];
      saveUnlocked(unlockedIds);
    }
    lastEarned = earned;
    renderedViewKey = "";
    syncView();
  }
);

(window as unknown as { __stasiun?: unknown }).__stasiun = {
  ...game.getDebugApi(),
  openShelf: () => { showShelf = true; renderedViewKey = ""; syncView(); },
  closeShelf: () => { showShelf = false; renderedViewKey = ""; syncView(); },
  unlockSample: (n: number) => {
    const added = unlockNext(unlockedIds, n);
    unlockedIds = [...unlockedIds, ...added.map((b) => b.id)];
    saveUnlocked(unlockedIds);
    renderedViewKey = "";
    syncView();
  },
};

function badgeHTML(): string {
  return `<a class="brand-badge" href="https://github.com/halkenbox" target="_blank" rel="noopener noreferrer">SEMUAIDE GITHUB</a>`;
}

function renderTitle(s: HudSnapshot): string {
  return `<div class="title-wrap">
    <div class="top-row">
      ${badgeHTML()}
      <button class="pill-btn" data-open-shelf>📚 Arsip (${unlockedIds.length}/${BOOKS.length})</button>
    </div>

    <div class="hero-card">
      <div class="eyebrow">JALUR BAWAH TANAH · 00:00</div>
      <h1>STASIUN<br/>TERAKHIR</h1>
      <p class="subtitle">Susuri 6 gerbong kereta hantu tengah malam. Perbaiki sekring yang padam, dan <b>Tahan Napas</b> saat sosok melintas di jendela.</p>

      <div class="adaptive-pill">
        <span>Mesin Adaptif</span>
        <b>Level ${s.adaptive.skillLevel}/10</b>
        <small>${s.adaptive.lastAdjustment === "up" ? "▲ Naik" : s.adaptive.lastAdjustment === "down" ? "▼ Melambat" : "● Seimbang"}</small>
      </div>

      <div class="mode-list">
        <button class="mode-btn primary" data-start="rute">
          <div><b>Rute 6 Gerbong</b><small>Bertahan hidup &amp; buka pintu antar-gerbong</small></div>
          <span>MULAI →</span>
        </button>
        <button class="mode-btn" data-start="ekspres">
          <div><b>Ekspres Tengah Malam</b><small>Ketegangan tinggi · blackout lebih sering · +3 buku</small></div>
          <span>EKSPRES</span>
        </button>
        <button class="mode-btn" data-start="pengamat">
          <div><b>Mode Pengamat</b><small>Ketegangan ringan · eksplorasi atmosfer kereta</small></div>
          <span>SANTAI</span>
        </button>
      </div>
    </div>

    <div class="rule-strip">Geser layar untuk menoleh · Tahan <b>JALAN</b> untuk maju · Tahan <b>NAPAS</b> saat sosok lewat</div>
  </div>`;
}

function renderHudShell(): string {
  return `<div class="hud">
    <div class="hud-top">
      <div class="hud-chip">
        <b id="h-car">G1/6</b>
        <span id="h-fuses">⚡ 0/1</span>
        <span class="lv-tag" id="h-lv">LV 3</span>
      </div>
      <div class="hud-right">
        <div class="lives" id="h-lives" aria-label="Ketenangan"></div>
        <button class="icon-mini" id="h-mute" data-toggle-mute aria-label="Suara">🔊</button>
        <button class="icon-mini" data-to-title aria-label="Menu">☰</button>
      </div>
    </div>

    <div class="obj-bar">
      <span id="h-obj"></span>
      <div class="perk-row" id="h-perks"></div>
    </div>

    <div class="warn-banner" id="h-warn" hidden></div>
    <div class="toast" id="h-toast" hidden></div>

    <div class="hud-bottom">
      <button class="act-btn" id="h-act" data-action hidden></button>
      <div class="breath-meter">
        <span id="h-breath-label">NAPAS &amp; SENTER (TERANG)</span>
        <div class="breath-track"><div class="breath-fill" id="h-breath-fill" style="width:100%"></div></div>
      </div>
      <div class="ctrl-row">
        <button class="ctrl-btn walk" id="h-walk" data-hold-walk>
          <b>JALAN</b>
          <small>Tahan untuk maju</small>
        </button>
        <button class="ctrl-btn breath" id="h-breath" data-hold-breath>
          <b>TAHAN NAPAS</b>
          <small>Matikan senter &amp; diam</small>
        </button>
      </div>
    </div>
  </div>`;
}

function updateHudInPlace(s: HudSnapshot): void {
  const carEl = document.getElementById("h-car");
  if (!carEl) return;
  carEl.textContent = `G${s.carIndex}/${s.totalCars}`;
  const fuseEl = document.getElementById("h-fuses");
  if (fuseEl) fuseEl.textContent = `⚡ ${s.fusesDone}/${s.fusesTotal}`;
  const lvEl = document.getElementById("h-lv");
  if (lvEl) lvEl.textContent = `LV ${s.adaptive.skillLevel}`;

  const livesEl = document.getElementById("h-lives");
  if (livesEl) {
    livesEl.innerHTML = Array.from({ length: s.maxLives }, (_, i) =>
      `<span class="life-dot${i < s.lives ? " on" : ""}"></span>`
    ).join("");
  }

  const muteEl = document.getElementById("h-mute");
  if (muteEl) muteEl.textContent = s.muted ? "🔇" : "🔊";

  const objEl = document.getElementById("h-obj");
  if (objEl) {
    objEl.textContent = s.doorUnlocked
      ? "Pintu terbuka — jalan ke ujung depan gerbong"
      : `Perbaiki sekring (${s.fusesDone}/${s.fusesTotal}) · ${s.stationName}`;
  }

  const perksEl = document.getElementById("h-perks");
  if (perksEl) {
    const perks: string[] = [];
    if (s.params.perks.bateraiStabil) perks.push("🔦 Baterai");
    if (s.params.perks.napasPanjang) perks.push("🫁 Napas+");
    if (s.params.perks.indraRel) perks.push("👁 Indra");
    perksEl.innerHTML = perks.map((p) => `<span>${p}</span>`).join("");
    perksEl.hidden = perks.length === 0;
  }

  const warnEl = document.getElementById("h-warn");
  if (warnEl) {
    if (s.warningText) {
      warnEl.hidden = false;
      warnEl.textContent = s.warningText;
      warnEl.classList.toggle("urgent", s.warningUrgent);
    } else {
      warnEl.hidden = true;
    }
  }

  const toastEl = document.getElementById("h-toast");
  if (toastEl) {
    if (s.toast && !s.warningText) {
      toastEl.hidden = false;
      toastEl.textContent = s.toast.text;
      toastEl.className = `toast ${s.toast.tone}`;
    } else {
      toastEl.hidden = true;
    }
  }

  const actEl = document.getElementById("h-act");
  if (actEl) {
    if (s.nearFuse) {
      actEl.hidden = false;
      actEl.className = "act-btn fuse";
      actEl.textContent = `⚡ PERBAIKI SEKRING (${s.nearFuse.progress}/${s.nearFuse.required})`;
    } else if (s.nearDoor) {
      actEl.hidden = false;
      actEl.className = "act-btn door";
      actEl.textContent = `🚪 BUKA PINTU → GERBONG ${s.carIndex < s.totalCars ? s.carIndex + 1 : "AKHIR"}`;
    } else {
      actEl.hidden = true;
    }
  }

  const bLabel = document.getElementById("h-breath-label");
  if (bLabel) bLabel.textContent = `NAPAS & SENTER ${s.holdingBreath ? "(TERSEMBUNYI)" : "(TERANG)"}`;
  const bFill = document.getElementById("h-breath-fill");
  if (bFill) {
    bFill.style.width = `${s.breath}%`;
    bFill.classList.toggle("holding", s.holdingBreath);
  }

  document.getElementById("h-walk")?.classList.toggle("active", s.walking);
  document.getElementById("h-breath")?.classList.toggle("active", s.holdingBreath);
}

function renderFinish(s: HudSnapshot): string {
  const won = s.screen === "won";
  const carReached = lastOutcome?.carReached ?? s.carIndex;
  const rewardTitle = won
    ? `Hadiah Arsip Baru (+${lastEarned.length})`
    : lastEarned.length > 0
    ? "Hadiah Penghibur Arsip (+1)"
    : "Semua 18 Buku Arsip Sudah Terbuka!";

  return `<div class="end-wrap">
    <div class="end-card">
      <div class="end-badge ${won ? "win" : "loss"}">${won ? "SELAMAT SAMPAI STASIUN TERAKHIR" : `TERHENTI DI GERBONG ${carReached}`}</div>
      <h2>${won ? "Kereta Berhenti di Fajar" : "Lampu Gerbong Padam"}</h2>
      <p class="end-sub">${won
        ? `Kamu melewati 6 gerbong dengan ${s.stealthDodges} penghindaran sunyi. Mesin adaptif kini di Level ${s.adaptive.skillLevel}/10.`
        : `Jangan menyerah—mesin adaptif menyesuaikan ritme ke Level ${s.adaptive.skillLevel}/10 agar percobaan berikutnya lebih seimbang.`}</p>

      <div class="reward-box">
        <div class="reward-head">${rewardTitle}</div>
        ${lastEarned.length > 0
          ? `<div class="reward-grid">${lastEarned.map((b) => coverHTML(b, false)).join("")}</div>`
          : `<div class="reward-empty">Buka Rak Arsip untuk membaca 18 koleksi buku horor &amp; thriller.</div>`}
      </div>

      <div class="end-actions">
        <button class="mode-btn primary" data-start="${s.mode}"><span>MAIN LAGI →</span></button>
        <div class="end-row">
          <button class="pill-btn" data-open-shelf>📚 Rak Arsip (${unlockedIds.length}/${BOOKS.length})</button>
          <button class="pill-btn" data-to-title>Menu Utama</button>
        </div>
      </div>
    </div>
  </div>`;
}

function renderShelf(): string {
  return `<div class="shelf-wrap">
    <div class="shelf-head">
      <div>
        <div class="eyebrow">PUSTAKA STASIUN TERAKHIR</div>
        <h2>Arsip Horor &amp; Thriller (${unlockedIds.length}/${BOOKS.length})</h2>
      </div>
      <button class="icon-btn" data-close-shelf aria-label="Tutup">✕</button>
    </div>
    <div class="shelf-grid">
      ${[...BOOKS].sort((a, b) => Number(unlockedIds.includes(b.id)) - Number(unlockedIds.includes(a.id))).map((b) => coverHTML(b, !unlockedIds.includes(b.id))).join("")}
    </div>
  </div>`;
}

function syncView(): void {
  if (!latestSnap) return;
  const viewKey = readingBook
    ? `reader:${readingBook.book.id}:${readingBook.chapter}:${showShelf}`
    : showShelf
    ? `shelf:${unlockedIds.length}`
    : latestSnap.screen === "playing"
    ? "playing"
    : `${latestSnap.screen}:${unlockedIds.length}:${latestSnap.adaptive.skillLevel}`;

  if (viewKey === "playing" && renderedViewKey === "playing") {
    updateHudInPlace(latestSnap);
    return;
  }

  if (viewKey !== renderedViewKey) {
    renderedViewKey = viewKey;
    let html = "";
    if (showShelf) {
      html = renderShelf();
    } else if (latestSnap.screen === "title") {
      html = renderTitle(latestSnap);
    } else if (latestSnap.screen === "playing") {
      html = renderHudShell();
    } else {
      html = renderFinish(latestSnap);
    }
    if (readingBook) {
      html += readerHTML(readingBook.book, readingBook.chapter);
    }
    ui.innerHTML = html;
    if (latestSnap.screen === "playing" && !showShelf && !readingBook) {
      bindHoldButtons();
      updateHudInPlace(latestSnap);
    }
  }
}

function bindHoldButtons(): void {
  const walkBtn = ui.querySelector<HTMLButtonElement>("[data-hold-walk]");
  if (walkBtn) {
    const start = (e: Event) => { e.preventDefault(); game.setWalking(true); };
    const stop = (e: Event) => { e.preventDefault(); game.setWalking(false); };
    walkBtn.addEventListener("pointerdown", start);
    walkBtn.addEventListener("pointerup", stop);
    walkBtn.addEventListener("pointerleave", stop);
    walkBtn.addEventListener("pointercancel", stop);
  }
  const breathBtn = ui.querySelector<HTMLButtonElement>("[data-hold-breath]");
  if (breathBtn) {
    const start = (e: Event) => { e.preventDefault(); game.setHoldingBreath(true); };
    const stop = (e: Event) => { e.preventDefault(); game.setHoldingBreath(false); };
    breathBtn.addEventListener("pointerdown", start);
    breathBtn.addEventListener("pointerup", stop);
    breathBtn.addEventListener("pointerleave", stop);
    breathBtn.addEventListener("pointercancel", stop);
  }
}

ui.addEventListener("click", (e) => {
  const target = e.target as HTMLElement;

  const chBtn = target.closest<HTMLElement>("[data-book-ch]");
  if (chBtn) {
    const [bid, cid] = (chBtn.dataset.bookCh || "").split(":").map(Number);
    const bk = BOOKS.find((b) => b.id === bid);
    if (bk) {
      readingBook = { book: bk, chapter: cid || 0 };
      renderedViewKey = "";
      syncView();
    }
    return;
  }

  if (target.closest("[data-close-reader]") && (target.hasAttribute("data-close-reader") || target.closest(".icon-btn"))) {
    readingBook = null;
    renderedViewKey = "";
    syncView();
    return;
  }

  const bookBtn = target.closest<HTMLElement>("[data-open-book]");
  if (bookBtn) {
    const id = Number(bookBtn.dataset.openBook);
    const bk = BOOKS.find((b) => b.id === id);
    if (bk) {
      readingBook = { book: bk, chapter: 0 };
      renderedViewKey = "";
      syncView();
    }
    return;
  }

  const startBtn = target.closest<HTMLElement>("[data-start]");
  if (startBtn) {
    showShelf = false;
    readingBook = null;
    renderedViewKey = "";
    game.startGame((startBtn.dataset.start as GameMode) || "rute");
    return;
  }

  if (target.closest("[data-open-shelf]")) {
    showShelf = true;
    renderedViewKey = "";
    syncView();
    return;
  }
  if (target.closest("[data-close-shelf]")) {
    showShelf = false;
    renderedViewKey = "";
    syncView();
    return;
  }
  if (target.closest("[data-to-title]")) {
    showShelf = false;
    readingBook = null;
    renderedViewKey = "";
    game.returnToTitle();
    return;
  }
  if (target.closest("[data-toggle-mute]")) {
    game.toggleMute();
    return;
  }
  if (target.closest("[data-action]")) {
    game.triggerAction();
  }
});
