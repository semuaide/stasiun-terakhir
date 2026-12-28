import { BOOKS, type Book } from "../data/books";

export { BOOKS, type Book };

const STORAGE_KEY = "stasiun-pustaka-v1";

export function loadUnlocked(): number[] {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!Array.isArray(raw)) return [];
    return Array.from(new Set(raw.filter((x) => typeof x === "number" && x >= 1 && x <= BOOKS.length)));
  } catch {
    return [];
  }
}

export function saveUnlocked(ids: number[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(new Set(ids))));
  } catch {
    // ignore storage errors
  }
}

export function unlockNext(current: number[], count: number): Book[] {
  const pool = BOOKS.filter((b) => !current.includes(b.id));
  const picked: Book[] = [];
  while (picked.length < count && pool.length > 0) {
    const idx = Math.floor(Math.random() * pool.length);
    picked.push(pool.splice(idx, 1)[0]);
  }
  return picked;
}

export function esc(s: string): string {
  return s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c] as string));
}

const base = import.meta.env.BASE_URL;

export function coverHTML(b: Book, locked = false): string {
  return `<button class="book-card${locked ? " is-locked" : ""}" ${locked ? "disabled" : `data-open-book="${b.id}"`}>
    <div class="cover${locked ? " locked" : ""}">
      ${locked
        ? `<div class="cover-lock"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg><span>TERKUNCI</span></div>`
        : `<img class="cover-img" src="${base}covers/${String(b.id).padStart(2, "0")}.jpg" alt="Sampul ${esc(b.title)}" decoding="async" draggable="false" />`}
    </div>
    <div class="cover-cap">
      <b>${locked ? "Arsip Terkunci" : esc(b.title)}</b>
      <small>${locked ? "Selesaikan rute untuk membuka" : esc(b.author)}</small>
    </div>
  </button>`;
}

export function readerHTML(b: Book, activeChapter = 0): string {
  const ch = b.chapters[activeChapter] || b.chapters[0];
  return `<div class="reader-wrap" data-close-reader>
    <div class="reader" role="dialog" aria-label="${esc(b.title)}">
      <div class="reader-head">
        <img class="reader-thumb" src="${base}covers/${String(b.id).padStart(2, "0")}.jpg" alt="Sampul ${esc(b.title)}" />
        <div class="reader-meta">
          <div class="reader-genre">${esc(b.genre)} · ${b.year}</div>
          <h3>${esc(b.title)}</h3>
          <div class="reader-author">${esc(b.author)}</div>
        </div>
        <button class="icon-btn" data-close-reader aria-label="Tutup">✕</button>
      </div>
      <div class="reader-summary">${esc(b.summary)}</div>
      <div class="chapter-tabs">
        ${b.chapters
          .map((_, i) => `<button class="ch-tab${i === activeChapter ? " active" : ""}" data-book-ch="${b.id}:${i}">Bab ${i + 1}</button>`)
          .join("")}
      </div>
      <div class="chapter-body">
        <h4>Bab ${activeChapter + 1}: ${esc(ch.title)}</h4>
        <p>${esc(ch.text)}</p>
      </div>
    </div>
  </div>`;
}
