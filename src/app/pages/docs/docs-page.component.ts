import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, OnDestroy, OnInit, PLATFORM_ID } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { SessionService } from '../../shared/session.service';
import { VIU_GROUPS, VIU_GROUP_ICONS, VIU_UNITS, ViuUnit, ViuWordItem } from './viu-data';

export type PracticeMode = 'mixed' | 'gap' | 'typing' | 'flashcard' | 'vocab';
export type PracticeScope = 'unit' | 'group' | 'unlearned' | 'review';
export type QuestionKind = 'gap' | 'en_vi' | 'vi_en' | 'pic' | 'typing';

export interface PracticeQuestion {
  kind: QuestionKind;
  prompt: string;
  answer: string;
  options: string[];
  word: ViuWordItem;
  unitNumber: number;
  unitTitle: string;
}

interface ViuStorageState {
  known: Record<string, boolean>;
  learned: Record<string, number>;
  rev: Record<string, boolean>;
  pace: number;
  start: number;
}

const ENGHUB_DONE_KEY = 'enghub_docs_done';
const BOOK_PREF_KEY = 'docs-practice-book';
const MAIN_THEME_KEY = 'work-theme-v1'; // chung với public/conversation (work-phrases.js, main-theme.js)
const MAIN_THEME_COUNT = 10;
/** Lưu tiến độ trên server: local = data/viu-progress.json (server/progress-server.mjs), prod Vercel = Redis (api/progress.mjs). */
const LOCAL_PROGRESS_API = '/api/progress';
/**
 * Prod: lưu thẳng vào 1 document Firestore (Firebase project lấy từ <meta name="progress-firestore"> trong src/index.html),
 * qua REST, không cần server. Rules Firestore chỉ cho đọc/ghi progress/viu với 1 trường chuỗi `json`.
 * Local (localhost): dùng server/progress-server.mjs qua proxy /api (data/viu-progress.json).
 */
function progressEndpoint(): { url: string; firestore: boolean } {
  const local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  const project = document.querySelector('meta[name="progress-firestore"]')?.getAttribute('content')?.trim();
  if (local || !project) return { url: LOCAL_PROGRESS_API, firestore: false };
  return {
    url: `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(project)}/databases/(default)/documents/progress/viu`,
    firestore: true,
  };
}
/** Đánh dấu trình duyệt này đã từng đồng bộ với kho chung (từ lần sau kho chung là dữ liệu chuẩn). Đổi tên khi đổi kho để lần đầu gộp, không ghi đè. */
const SYNCED_FLAG_KEY = 'viu-progress-synced-fs';

export type ViuBook = 1 | 2;
export interface ViuBookMeta {
  id: ViuBook;
  short: string;
  level: string;
  fullTitle: string;
  originalPath: string;
  storageKey: string; // dùng chung với file gốc ViU_x.html
}
export const VIU_BOOKS: Record<ViuBook, ViuBookMeta> = {
  1: { id: 1, short: 'ViU 1', level: 'Elementary', fullTitle: 'English Vocabulary in Use · Elementary', originalPath: '/docs/ViU_1.html', storageKey: 'eviu-elem-60' },
  2: { id: 2, short: 'ViU 2', level: 'Pre-int & Intermediate', fullTitle: 'English Vocabulary in Use · Pre-intermediate & Intermediate', originalPath: '/docs/ViU_2.html', storageKey: 'eviu-preint-100' },
};
const VIU2_DATA_URL = '/data/viu2-units.json';

@Component({
  selector: 'app-docs-page',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './docs-page.component.html',
  styleUrl: './docs-page.component.css',
})
export class DocsPageComponent implements OnInit, OnDestroy {
  readonly books = [VIU_BOOKS[1], VIU_BOOKS[2]];
  book: ViuBookMeta = VIU_BOOKS[1];
  bookLoading = false;
  bookError = '';
  units: ViuUnit[] = VIU_UNITS;
  groups: string[] = VIU_GROUPS;
  groupIcons: Record<string, string> = VIU_GROUP_ICONS;
  originalPath = VIU_BOOKS[1].originalPath;
  originalFileUrl: SafeResourceUrl;
  private viu2Cache: { units: ViuUnit[]; groupIcons: Record<string, string> } | null = null;

  showOriginal = false;
  mobileNavOpen = false;
  openGroup: string = VIU_GROUPS[0];
  searchQuery = '';

  activeUnit: ViuUnit = VIU_UNITS[0];
  scope: PracticeScope = 'unit';
  mode: PracticeMode = 'mixed';
  questionLimit: number = 20;
  autoSpeak = false;
  onlyUnlearned = false;

  hideVi = false;
  hideEn = false;
  showMistakesTip = false;
  revealedWords: Record<string, boolean> = {};

  // Active quiz session state
  questions: PracticeQuestion[] = [];
  currentIndex = 0;
  score = 0;
  streak = 0;
  bestStreak = 0;
  answered = false;
  selectedOption: string | null = null;
  typedInput = '';
  lastCorrect: boolean | null = null;
  showHint = false;
  wrongItems: { unitNumber: number; word: ViuWordItem }[] = [];
  finished = false;

  // Flashcard mode state
  flashCards: { unitNumber: number; word: ViuWordItem }[] = [];
  flashIndex = 0;
  flashFlipped = false;
  flashFrontEn = true;

  private storage: ViuStorageState = {
    known: {},
    learned: {},
    rev: {},
    pace: 1,
    start: this.todayMs(),
  };

  /** Từ bấm "Ôn lại" hoặc trả lời sai — lưu riêng theo sách (key: `${storageKey}-review`). */
  private reviewWords: Record<string, number> = {};

  private voices: SpeechSynthesisVoice[] = [];
  private isSpeakingAll = false;
  private stopSpeakQueue = false;
  private readonly keydownHandler = (e: KeyboardEvent) => this.handleKeydown(e);
  private readonly pagehideHandler = () => this.flushPush();
  /** Toàn màn hình (Fullscreen API) để có thêm chỗ làm bài. */
  isFullscreen = false;
  private readonly fullscreenHandler = () => { this.isFullscreen = !!document.fullscreenElement; };

  /** 'file' = đang lưu lên server (/api/progress); 'local' = chỉ lưu trong trình duyệt này. */
  syncStatus: 'checking' | 'waking' | 'file' | 'saving' | 'local' | 'error' = 'checking';
  private serverReady = false;
  /** Có thay đổi trước khi kết nối được server (vd. server free đang thức dậy) → gộp thay vì ghi đè. */
  private localDirty = false;
  private progressApi = LOCAL_PROGRESS_API;
  private useFirestore = false;
  private pushTimer: ReturnType<typeof setTimeout> | null = null;

  constructor(
    public sessionService: SessionService,
    private sanitizer: DomSanitizer,
    @Inject(PLATFORM_ID) private platformId: object,
    private route: ActivatedRoute,
    private router: Router,
  ) {
    this.originalFileUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.originalPath);
  }

  // ---------- Bộ màu chung phần Chính (giống Mẫu câu đi làm / TOEIC / Luyện từ nối) ----------
  // Dùng chung lựa chọn work-theme-v1: "tự đổi" thì mỗi lần mở trang sang bộ màu kế tiếp, cố định thì giữ bộ đó.
  mainTheme = 1;
  /** true khi URL có ?book=1|2: trang chỉ dành cho 1 cuốn, không hiện nút chuyển ViU 1 ↔ ViU 2. */
  bookLocked = false;
  private prevRootFontSize = '';

  private loadMainTheme(step: boolean): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const t = { pick: 0, now: 0 };
    try {
      const o = JSON.parse(localStorage.getItem(MAIN_THEME_KEY) || 'null');
      if (o) for (const k of ['pick', 'now'] as const) if (Number.isInteger(o[k]) && o[k] >= 0 && o[k] <= MAIN_THEME_COUNT) t[k] = o[k];
    } catch { /* ignore */ }
    t.now = t.pick || (step || !t.now ? (t.now % MAIN_THEME_COUNT) + 1 : t.now);
    try { localStorage.setItem(MAIN_THEME_KEY, JSON.stringify(t)); } catch { /* ignore */ }
    this.mainTheme = t.now;
  }

  /** Nút 🎨: sang bộ màu kế tiếp (nếu đang cố định 1 bộ thì chuyển về chế độ tự đổi). */
  nextMainTheme(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    try {
      const o = JSON.parse(localStorage.getItem(MAIN_THEME_KEY) || 'null') || {};
      localStorage.setItem(MAIN_THEME_KEY, JSON.stringify({ pick: 0, now: Number.isInteger(o.now) ? o.now : this.mainTheme }));
    } catch { /* ignore */ }
    this.loadMainTheme(true);
  }

  ngOnInit(): void {
    this.loadMainTheme(true);
    if (isPlatformBrowser(this.platformId)) {
      // Cỡ chữ gốc 16px như các bài Chính khác (site dùng 15px); trả lại khi rời trang.
      this.prevRootFontSize = document.documentElement.style.fontSize;
      document.documentElement.style.fontSize = '16px';
    }
    this.loadStorageState();
    this.initVoices();
    if (isPlatformBrowser(this.platformId)) {
      window.addEventListener('keydown', this.keydownHandler);
      window.addEventListener('pagehide', this.pagehideHandler);
      document.addEventListener('fullscreenchange', this.fullscreenHandler);
      void this.pullFromServer();
    }
    this.rebuildSession();
    // Chọn sách: ?book=2 trên URL > lựa chọn lần trước > ViU 1
    const q = this.route.snapshot.queryParamMap.get('book');
    // Mở từ thẻ Talk (?book=1 / ?book=2): mỗi cuốn là 1 trang riêng, ẩn nút chuyển sách.
    this.bookLocked = q === '1' || q === '2';
    let pref: string | null = null;
    if (isPlatformBrowser(this.platformId)) {
      try { pref = localStorage.getItem(BOOK_PREF_KEY); } catch { /* ignore */ }
    }
    if ((q ?? pref) === '2') this.switchBook(2, !q);
  }

  // ---------- Book (ViU 1 / ViU 2) ----------

  async switchBook(id: ViuBook, syncUrl = true): Promise<void> {
    if (this.bookLoading || (id === this.book.id && this.units.length)) {
      if (syncUrl) this.syncBookUrl(id);
      return;
    }
    this.bookError = '';
    let units: ViuUnit[] = VIU_UNITS;
    let icons: Record<string, string> = VIU_GROUP_ICONS;
    if (id === 2) {
      if (!this.viu2Cache) {
        if (!isPlatformBrowser(this.platformId)) return;
        this.bookLoading = true;
        try {
          const res = await fetch(VIU2_DATA_URL, { cache: 'no-cache' });
          if (!res.ok) throw new Error('HTTP ' + res.status);
          const j = await res.json();
          this.viu2Cache = { units: j.units as ViuUnit[], groupIcons: j.groupIcons ?? {} };
        } catch (e) {
          this.bookError = 'Không tải được dữ liệu ViU 2 (' + (e instanceof Error ? e.message : String(e)) + ').';
          this.bookLoading = false;
          return;
        }
        this.bookLoading = false;
      }
      units = this.viu2Cache.units;
      icons = this.viu2Cache.groupIcons;
    }
    this.stopSpeech();
    this.book = VIU_BOOKS[id];
    this.units = units;
    this.groups = Array.from(new Set(units.map((u) => u.g)));
    this.groupIcons = icons;
    this.originalPath = this.book.originalPath;
    this.originalFileUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.originalPath);
    this.activeUnit = units[0];
    this.openGroup = this.groups[0];
    this.scope = 'unit';
    this.searchQuery = '';
    this.mobileNavOpen = false;
    this.revealedWords = {};
    this.storage = { known: {}, learned: {}, rev: {}, pace: 1, start: this.todayMs() };
    this.loadStorageState();
    this.rebuildSession();
    if (isPlatformBrowser(this.platformId)) {
      try { localStorage.setItem(BOOK_PREF_KEY, String(id)); } catch { /* ignore */ }
    }
    if (syncUrl) this.syncBookUrl(id);
  }

  private syncBookUrl(id: ViuBook): void {
    this.router.navigate([], { relativeTo: this.route, queryParams: { book: id === 2 ? 2 : null }, queryParamsHandling: 'merge', replaceUrl: true });
  }

  stepUnit(delta: number): void {
    const u = this.units[this.activeUnit.n - 1 + delta];
    if (u) this.selectUnit(u);
  }

  toggleFullscreen(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    if (document.fullscreenElement) void document.exitFullscreen?.();
    else void document.documentElement.requestFullscreen?.().catch(() => undefined);
  }

  ngOnDestroy(): void {
    this.stopSpeech();
    if (isPlatformBrowser(this.platformId)) {
      window.removeEventListener('keydown', this.keydownHandler);
      window.removeEventListener('pagehide', this.pagehideHandler);
      document.removeEventListener('fullscreenchange', this.fullscreenHandler);
      this.flushPush();
      document.documentElement.style.fontSize = this.prevRootFontSize;
    }
  }

  // ---------- Computed metrics & filtered lists ----------

  get totalWordsCount(): number {
    return this.units.reduce((acc, u) => acc + this.wordsOfUnit(u).length, 0);
  }

  get totalKnownCount(): number {
    return Object.values(this.storage.known).filter(Boolean).length;
  }

  get learnedUnitCount(): number {
    return Object.values(this.storage.learned).filter(Boolean).length;
  }

  get filteredUnitsByGroup(): { group: string; items: ViuUnit[] }[] {
    const q = this.searchQuery.trim().toLowerCase();
    return this.groups
      .map((group) => ({
        group,
        items: this.units.filter((u) => {
          if (u.g !== group) return false;
          if (!q) return true;
          return (
            String(u.n).includes(q) ||
            u.t.toLowerCase().includes(q) ||
            u.vi.toLowerCase().includes(q) ||
            this.wordsOfUnit(u).some(
              (w) => w[0].toLowerCase().includes(q) || w[2].toLowerCase().includes(q),
            )
          );
        }),
      }))
      .filter((entry) => entry.items.length > 0);
  }

  get matchingSearchWords(): { unit: ViuUnit; word: ViuWordItem }[] {
    const q = this.searchQuery.trim().toLowerCase();
    if (q.length < 2) return [];
    const results: { unit: ViuUnit; word: ViuWordItem }[] = [];
    for (const u of this.units) {
      for (const w of this.wordsOfUnit(u)) {
        if (w[0].toLowerCase().includes(q) || w[2].toLowerCase().includes(q)) {
          results.push({ unit: u, word: w });
          if (results.length >= 20) return results;
        }
      }
    }
    return results;
  }

  get activeScopeEntries(): { unitNumber: number; unitTitle: string; word: ViuWordItem }[] {
    let targetUnits: ViuUnit[];
    if (this.scope === 'group') {
      targetUnits = this.units.filter((u) => u.g === this.activeUnit.g);
    } else if (this.scope === 'unlearned' || this.scope === 'review') {
      targetUnits = this.units;
    } else {
      targetUnits = [this.activeUnit];
    }

    const entries: { unitNumber: number; unitTitle: string; word: ViuWordItem }[] = [];
    for (const u of targetUnits) {
      for (const w of this.wordsOfUnit(u)) {
        const isKnown = this.isWordKnown(u.n, w[0]);
        if (this.scope === 'review') {
          if (!this.isWordInReview(u.n, w[0])) continue;
        } else if ((this.scope === 'unlearned' || this.onlyUnlearned) && isKnown) continue;
        entries.push({ unitNumber: u.n, unitTitle: u.t, word: w });
      }
    }
    return entries;
  }

  get scopeUnlearnedCount(): number {
    return this.units.reduce(
      (sum, u) => sum + this.wordsOfUnit(u).filter((w) => !this.isWordKnown(u.n, w[0])).length,
      0,
    );
  }

  get reviewCount(): number {
    return Object.keys(this.reviewWords).length;
  }

  isWordInReview(unitNumber: number, wordText: string): boolean {
    return !!this.reviewWords[this.wordKey(unitNumber, wordText)];
  }

  setWordReview(unitNumber: number, wordText: string, on: boolean): void {
    const k = this.wordKey(unitNumber, wordText);
    if (on) this.reviewWords[k] = Date.now();
    else delete this.reviewWords[k];
    this.saveReviewWords();
  }

  toggleReviewScope(): void {
    this.setScope(this.scope === 'review' ? 'unit' : 'review');
  }

  clearReviewWords(): void {
    this.reviewWords = {};
    this.saveReviewWords();
    this.rebuildSession();
  }

  showReviewList = true;
  backupMessage = '';

  /** Danh sách từ cần ôn của sách hiện tại, mới thêm lên đầu. */
  get reviewList(): { unitNumber: number; unitTitle: string; word: ViuWordItem; at: number }[] {
    const list: { unitNumber: number; unitTitle: string; word: ViuWordItem; at: number }[] = [];
    for (const u of this.units) {
      for (const w of this.wordsOfUnit(u)) {
        const at = this.reviewWords[this.wordKey(u.n, w[0])];
        if (at) list.push({ unitNumber: u.n, unitTitle: u.t, word: w, at });
      }
    }
    return list.sort((a, b) => b.at - a.at);
  }

  /** Bỏ 1 từ khỏi danh sách ôn; `known` = đánh dấu luôn là đã thuộc. */
  removeFromReview(unitNumber: number, wordText: string, known: boolean): void {
    const k = this.wordKey(unitNumber, wordText);
    delete this.reviewWords[k];
    this.saveReviewWords();
    if (known) {
      this.storage.known[k] = true;
      this.saveStorageState();
    }
    if (this.scope === 'review') this.rebuildSession();
  }

  // ---------- Đồng bộ tiến độ với server (/api/progress) ----------

  private collectBackupData(): Record<string, unknown> {
    const data: Record<string, unknown> = {};
    for (const key of this.backupKeys()) {
      try {
        const raw = localStorage.getItem(key);
        if (raw) data[key] = JSON.parse(raw);
      } catch { /* bỏ qua key lỗi */ }
    }
    return data;
  }

  /** Mở trang: file trên server là dữ liệu chuẩn → ghi đè localStorage. Chưa có file → đẩy dữ liệu trình duyệt lên. */
  private async pullFromServer(retry = true): Promise<void> {
    const endpoint = progressEndpoint();
    this.progressApi = endpoint.url;
    this.useFirestore = endpoint.firestore;
    // Server local / host chậm: báo đang chờ nếu request đầu lâu.
    const wakeTimer = setTimeout(() => { if (this.syncStatus === 'checking') this.syncStatus = 'waking'; }, 3000);
    try {
      const res = await fetch(this.progressApi, { cache: 'no-store' });
      if (res.status === 404 && res.headers.get('content-type')?.includes('application/json')) {
        // Chưa có file: chỉ trình duyệt đang có dữ liệu mới tạo file,
        // tránh trình duyệt trống tạo file rỗng rồi xoá dữ liệu của trình duyệt khác.
        this.serverReady = true;
        localStorage.setItem(SYNCED_FLAG_KEY, '1');
        if (Object.keys(this.collectBackupData()).length) this.schedulePush(0);
        else this.syncStatus = 'file';
        return;
      }
      if (!res.ok) throw new Error('HTTP ' + res.status);
      let body = await res.json(); // host tĩnh trả index.html → lỗi parse → chỉ lưu local
      if (this.useFirestore) body = JSON.parse(body?.fields?.json?.stringValue ?? 'null');
      const data = body?.data;
      if (!data || typeof data !== 'object') throw new Error('bad data');
      const firstSync = !localStorage.getItem(SYNCED_FLAG_KEY);
      const merge = firstSync || this.localDirty;
      for (const key of this.backupKeys()) {
        const incoming = data[key] && typeof data[key] === 'object' ? data[key] : null;
        if (merge) {
          // Lần đầu trình duyệt này nối với file: gộp, không làm mất dữ liệu đang có ở đây.
          if (incoming) this.mergeIntoLocal(key, incoming);
        } else if (incoming) {
          localStorage.setItem(key, JSON.stringify(incoming));
        } else {
          localStorage.removeItem(key);
        }
      }
      localStorage.setItem(SYNCED_FLAG_KEY, '1');
      this.serverReady = true;
      this.syncStatus = 'file';
      this.loadStorageState();
      this.rebuildSession();
      if (merge) this.schedulePush(0);
      this.localDirty = false;
    } catch {
      this.serverReady = false;
      this.syncStatus = 'local';
      // Server vừa deploy / đang khởi động có thể trả lỗi tạm thời → thử lại một lần.
      if (retry) setTimeout(() => void this.pullFromServer(false), 15000);
    } finally {
      clearTimeout(wakeTimer);
    }
  }

  /** Gộp dữ liệu vào localStorage: giữ từ đã thuộc / cần ôn / unit đã xong của cả hai bên. */
  private mergeIntoLocal(key: string, incoming: Record<string, any>): void {
    const raw = localStorage.getItem(key);
    const current = raw ? JSON.parse(raw) : {};
    let merged: Record<string, unknown>;
    if (key.endsWith('-review') || key === ENGHUB_DONE_KEY) {
      merged = { ...current, ...incoming };
    } else {
      merged = {
        ...current,
        ...incoming,
        known: { ...(current.known ?? {}), ...(incoming['known'] ?? {}) },
        learned: { ...(current.learned ?? {}), ...(incoming['learned'] ?? {}) },
        rev: { ...(current.rev ?? {}), ...(incoming['rev'] ?? {}) },
      };
    }
    localStorage.setItem(key, JSON.stringify(merged));
  }

  /** Ghi toàn bộ tiến độ (cả 2 sách) vào file, gom các thay đổi liên tiếp. */
  private schedulePush(delay = 400): void {
    if (!isPlatformBrowser(this.platformId)) return;
    if (!this.serverReady) { this.localDirty = true; return; }
    if (this.pushTimer) clearTimeout(this.pushTimer);
    this.syncStatus = 'saving';
    this.pushTimer = setTimeout(() => void this.pushToServer(), delay);
  }

  private async pushToServer(keepalive = false): Promise<void> {
    this.pushTimer = null;
    try {
      const data = this.collectBackupData();
      const body = this.useFirestore
        ? JSON.stringify({
            fields: {
              json: { stringValue: JSON.stringify({ app: 'viu-practice', version: 1, updatedAt: new Date().toISOString(), data }) },
            },
          })
        : JSON.stringify({ data });
      const res = await fetch(this.progressApi, {
        method: this.useFirestore ? 'PATCH' : 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body,
        keepalive,
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      if (!this.pushTimer) this.syncStatus = 'file';
    } catch {
      this.syncStatus = 'error';
    }
  }

  private flushPush(): void {
    if (!this.pushTimer) return;
    clearTimeout(this.pushTimer);
    void this.pushToServer(true);
  }

  // ---------- Sao lưu tiến độ ra file JSON ----------

  private backupKeys(): string[] {
    const keys: string[] = [ENGHUB_DONE_KEY];
    for (const b of this.books) keys.push(b.storageKey, b.storageKey + '-review');
    return keys;
  }

  /** Tải file JSON chứa từ đã thuộc, unit đã xong và từ cần ôn của cả 2 sách. */
  exportProgressJson(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const data = this.collectBackupData();
    const payload = { app: 'viu-practice', version: 1, exportedAt: new Date().toISOString(), data };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `viu-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    this.backupMessage = '✓ Đã xuất file JSON';
  }

  /** Nhập file JSON: gộp vào dữ liệu hiện có (không xoá từ đang có). */
  async importProgressJson(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (!file || !isPlatformBrowser(this.platformId)) return;
    try {
      const parsed = JSON.parse(await file.text());
      const data = parsed?.data;
      if (parsed?.app !== 'viu-practice' || !data || typeof data !== 'object') {
        throw new Error('không đúng định dạng');
      }
      let count = 0;
      for (const key of this.backupKeys()) {
        const incoming = data[key];
        if (!incoming || typeof incoming !== 'object') continue;
        this.mergeIntoLocal(key, incoming);
        count++;
      }
      this.loadStorageState();
      this.rebuildSession();
      this.schedulePush();
      this.backupMessage = `✓ Đã nhập ${count} mục từ file`;
    } catch (e) {
      this.backupMessage = '✕ Lỗi nhập file: ' + (e instanceof Error ? e.message : String(e));
    }
  }

  get currentQuestion(): PracticeQuestion | null {
    return this.questions[this.currentIndex] ?? null;
  }

  get currentFlashCard(): { unitNumber: number; word: ViuWordItem } | null {
    return this.flashCards[this.flashIndex] ?? null;
  }

  get resultPct(): number {
    return this.questions.length ? Math.round((this.score / this.questions.length) * 100) : 0;
  }

  get wrongWordsUnique(): { unitNumber: number; word: ViuWordItem }[] {
    const seen = new Set<string>();
    const out: { unitNumber: number; word: ViuWordItem }[] = [];
    for (const item of this.wrongItems) {
      const k = `${item.unitNumber}|${item.word[0]}`;
      if (!seen.has(k)) {
        seen.add(k);
        out.push(item);
      }
    }
    return out;
  }

  get speakingActive(): boolean {
    return this.isSpeakingAll;
  }

  // ---------- Navigation & UI actions ----------

  /** Quay lại trang trước (vd. Study Hub); nếu mở trực tiếp thì về Study Hub · Docs. */
  goBack(event: Event): void {
    if (!isPlatformBrowser(this.platformId)) return;
    let sameOrigin = false;
    try {
      sameOrigin = !!document.referrer && new URL(document.referrer).origin === window.location.origin;
    } catch { /* ignore */ }
    if (sameOrigin && window.history.length > 1) {
      event.preventDefault();
      window.history.back();
    }
    // ngược lại để link href mặc định đưa về Study Hub
  }

  toggleOriginalViewer(): void {
    this.showOriginal = !this.showOriginal;
    this.stopSpeech();
    if (!this.showOriginal) {
      // Refresh localStorage in case the user marked units/words inside the original ViU_1.html iframe
      this.loadStorageState();
      this.schedulePush();
    }
  }

  selectUnit(unit: ViuUnit): void {
    this.activeUnit = unit;
    this.openGroup = unit.g;
    this.mobileNavOpen = false;
    this.showOriginal = false;
    if (this.scope === 'unlearned' || this.scope === 'review') {
      this.scope = 'unit';
    }
    this.rebuildSession();
  }

  setScope(scope: PracticeScope): void {
    this.scope = scope;
    this.showOriginal = false;
    this.rebuildSession();
  }

  setMode(mode: PracticeMode): void {
    this.mode = mode;
    this.showOriginal = false;
    this.rebuildSession();
  }

  setQuestionLimit(limit: number): void {
    this.questionLimit = limit;
    this.rebuildSession();
  }

  toggleOnlyUnlearned(): void {
    this.onlyUnlearned = !this.onlyUnlearned;
    this.rebuildSession();
  }

  jumpToWordFromSearch(unit: ViuUnit, word: ViuWordItem): void {
    this.activeUnit = unit;
    this.openGroup = unit.g;
    this.scope = 'unit';
    this.mode = 'vocab';
    this.mobileNavOpen = false;
    this.showOriginal = false;
    this.revealedWords[this.wordKey(unit.n, word[0])] = true;
    this.speak(`${word[0]}${word[3] ? '. ' + word[3] : ''}`);
  }

  toggleRevealWord(unitNumber: number, wordText: string): void {
    const k = this.wordKey(unitNumber, wordText);
    this.revealedWords[k] = !this.revealedWords[k];
  }

  // ---------- Progress persistence synced with ViU_1 & English Hub ----------

  wordsOfUnit(u: ViuUnit): ViuWordItem[] {
    return u.s.flatMap((sec) => sec.w);
  }

  wordKey(unitNumber: number, wordText: string): string {
    return `${unitNumber}|${wordText}`;
  }

  isWordKnown(unitNumber: number, wordText: string): boolean {
    return !!this.storage.known[this.wordKey(unitNumber, wordText)];
  }

  unitKnownCount(u: ViuUnit): number {
    return this.wordsOfUnit(u).filter((w) => this.isWordKnown(u.n, w[0])).length;
  }

  isUnitLearned(unitNumber: number): boolean {
    return !!this.storage.learned[String(unitNumber)];
  }

  toggleWordKnown(unitNumber: number, wordText: string): void {
    const k = this.wordKey(unitNumber, wordText);
    if (this.storage.known[k]) {
      delete this.storage.known[k];
    } else {
      this.storage.known[k] = true;
      if (this.reviewWords[k]) {
        delete this.reviewWords[k];
        this.saveReviewWords();
      }
    }
    this.saveStorageState();
  }

  toggleUnitLearned(unitNumber: number): void {
    const key = String(unitNumber);
    const nextState = !this.storage.learned[key];
    if (nextState) {
      this.storage.learned[key] = this.todayMs();
    } else {
      delete this.storage.learned[key];
      for (let i = 0; i < 4; i++) {
        delete this.storage.rev[`${unitNumber}-${i}`];
      }
    }
    this.saveStorageState();
    this.syncHubDone(unitNumber, nextState);
  }

  markActiveUnitCompleteAndAdvance(): void {
    if (!this.isUnitLearned(this.activeUnit.n)) {
      this.toggleUnitLearned(this.activeUnit.n);
    }
  }

  // ---------- Speech synthesis ----------

  speak(text: string): void {
    if (!isPlatformBrowser(this.platformId) || !('speechSynthesis' in window)) return;
    try {
      this.stopSpeech();
      const cleaned = text.replace(/\[NOT[^\]]*\]/g, '').trim();
      if (!cleaned) return;
      const utter = new SpeechSynthesisUtterance(cleaned);
      utter.lang = 'en-GB';
      utter.rate = 0.92;
      const voice = this.voices.find((v) => /en-GB/i.test(v.lang)) ?? this.voices.find((v) => /^en/i.test(v.lang));
      if (voice) utter.voice = voice;
      window.speechSynthesis.speak(utter);
    } catch {
      // Ignore speech synthesis errors on unsupported environments
    }
  }

  speakAllActiveUnit(): void {
    if (!isPlatformBrowser(this.platformId) || !('speechSynthesis' in window)) return;
    if (this.isSpeakingAll) {
      this.stopSpeech();
      return;
    }
    const queue = this.wordsOfUnit(this.activeUnit).map((w) => w[0]);
    if (!queue.length) return;
    this.stopSpeakQueue = false;
    this.isSpeakingAll = true;
    window.speechSynthesis.cancel();

    let idx = 0;
    const next = () => {
      if (this.stopSpeakQueue || idx >= queue.length) {
        this.isSpeakingAll = false;
        return;
      }
      const utter = new SpeechSynthesisUtterance(queue[idx++]);
      utter.lang = 'en-GB';
      utter.rate = 0.92;
      const voice = this.voices.find((v) => /en-GB/i.test(v.lang)) ?? this.voices.find((v) => /^en/i.test(v.lang));
      if (voice) utter.voice = voice;
      utter.onend = () => next();
      utter.onerror = () => {
        this.isSpeakingAll = false;
      };
      window.speechSynthesis.speak(utter);
    };
    next();
  }

  stopSpeech(): void {
    this.stopSpeakQueue = true;
    this.isSpeakingAll = false;
    if (isPlatformBrowser(this.platformId) && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore
      }
    }
  }

  // ---------- Quiz & Flashcard engine ----------

  rebuildSession(overrideEntries?: { unitNumber: number; unitTitle: string; word: ViuWordItem }[]): void {
    this.resetQuizCounters();
    const pool = overrideEntries ?? this.activeScopeEntries;

    if (this.mode === 'flashcard') {
      const cards = pool.length || this.scope === 'review'
        ? pool
        : this.wordsOfUnit(this.activeUnit).map((w) => ({
            unitNumber: this.activeUnit.n,
            unitTitle: this.activeUnit.t,
            word: w,
          }));
      this.flashCards = this.shuffle(cards.map((c) => ({ unitNumber: c.unitNumber, word: c.word })));
      this.flashIndex = 0;
      this.flashFlipped = false;
      return;
    }

    if (this.mode === 'vocab') return;

    this.questions = this.generateQuestions(pool);
    if (this.autoSpeak && this.currentQuestion?.kind === 'en_vi') {
      this.speak(this.currentQuestion.word[0]);
    }
  }

  retryWrongWords(): void {
    const entries = this.wrongWordsUnique.map((item) => ({
      unitNumber: item.unitNumber,
      unitTitle: this.units[item.unitNumber - 1]?.t ?? `Unit ${item.unitNumber}`,
      word: item.word,
    }));
    if (!entries.length) return;
    if (this.mode === 'vocab' || this.mode === 'flashcard') {
      this.mode = 'mixed';
    }
    this.rebuildSession(entries);
  }

  selectOption(opt: string): void {
    const q = this.currentQuestion;
    if (!q || this.answered) return;
    this.selectedOption = opt;
    const isOk = opt === q.answer;
    this.recordAnswer(q, isOk);
  }

  submitTyping(): void {
    const q = this.currentQuestion;
    if (!q || this.answered) return;
    const userNorm = this.normalizeText(this.typedInput);
    const accepted = this.acceptedAnswers(q.answer);
    const isOk = userNorm.length > 0 && accepted.includes(userNorm);
    this.recordAnswer(q, isOk);
  }

  revealTypingAnswer(): void {
    const q = this.currentQuestion;
    if (!q || this.answered) return;
    this.recordAnswer(q, false);
  }

  nextQuestion(): void {
    if (this.currentIndex + 1 >= this.questions.length) {
      this.finished = true;
      return;
    }
    this.currentIndex++;
    this.answered = false;
    this.selectedOption = null;
    this.typedInput = '';
    this.lastCorrect = null;
    this.showHint = false;

    if (this.autoSpeak && this.currentQuestion) {
      if (this.currentQuestion.kind === 'en_vi' || this.currentQuestion.kind === 'typing') {
        this.speak(this.currentQuestion.word[0]);
      }
    }
  }

  firstLetterHint(wordText: string): string {
    const base = this.coreWord(wordText);
    return base
      .split(' ')
      .map((part) => (part.length <= 1 ? part : part[0] + '_'.repeat(Math.min(part.length - 1, 5))))
      .join(' ');
  }

  kindLabel(kind: QuestionKind): string {
    switch (kind) {
      case 'gap':
        return 'Điền từ vào câu ví dụ';
      case 'en_vi':
        return 'Anh → Việt';
      case 'vi_en':
        return 'Việt → Anh';
      case 'pic':
        return 'Nhìn biểu tượng đoán từ';
      case 'typing':
        return 'Gõ từ tiếng Anh';
    }
  }

  formatGapSentence(q: PracticeQuestion): { before: string; after: string } {
    const parts = q.prompt.split('@@');
    return {
      before: parts[0] ?? q.prompt,
      after: parts[1] ?? '',
    };
  }

  // Flashcard controls
  flipFlashcard(): void {
    this.flashFlipped = !this.flashFlipped;
    if (this.flashFlipped && this.autoSpeak && this.currentFlashCard) {
      this.speak(this.currentFlashCard.word[0]);
    }
  }

  markFlashCardAndNext(known: boolean): void {
    const card = this.currentFlashCard;
    if (!card) return;
    const key = this.wordKey(card.unitNumber, card.word[0]);
    if (known) {
      this.storage.known[key] = true;
      delete this.reviewWords[key];
    } else {
      delete this.storage.known[key];
      this.reviewWords[key] = Date.now();
    }
    this.saveStorageState();
    this.saveReviewWords();
    this.stepFlashcard(1);
  }

  stepFlashcard(delta: number): void {
    if (!this.flashCards.length) return;
    this.flashIndex = (this.flashIndex + delta + this.flashCards.length) % this.flashCards.length;
    this.flashFlipped = false;
    if (this.autoSpeak && this.flashFrontEn && this.currentFlashCard) {
      this.speak(this.currentFlashCard.word[0]);
    }
  }

  // ---------- Private helpers ----------

  private handleKeydown(e: KeyboardEvent): void {
    if (this.showOriginal) {
      if (e.key === 'Escape') {
        this.toggleOriginalViewer();
      }
      return;
    }

    const target = e.target as HTMLElement | null;
    const isTypingField = target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName);

    if (this.mode === 'flashcard' && !isTypingField && this.currentFlashCard) {
      if (e.code === 'Space') {
        e.preventDefault();
        this.flipFlashcard();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        this.stepFlashcard(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        this.stepFlashcard(-1);
      }
      return;
    }

    if ((this.mode === 'mixed' || this.mode === 'gap' || this.mode === 'typing') && !this.finished) {
      const q = this.currentQuestion;
      if (!q) return;

      if (this.answered && e.key === 'Enter' && !isTypingField) {
        e.preventDefault();
        this.nextQuestion();
        return;
      }

      if (!this.answered && q.kind !== 'typing' && !isTypingField) {
        const num = Number(e.key);
        if (num >= 1 && num <= 4 && q.options[num - 1]) {
          e.preventDefault();
          this.selectOption(q.options[num - 1]);
        }
      }
    }
  }

  private resetQuizCounters(): void {
    this.questions = [];
    this.currentIndex = 0;
    this.score = 0;
    this.streak = 0;
    this.bestStreak = 0;
    this.answered = false;
    this.selectedOption = null;
    this.typedInput = '';
    this.lastCorrect = null;
    this.showHint = false;
    this.wrongItems = [];
    this.finished = false;
  }

  private recordAnswer(q: PracticeQuestion, isOk: boolean): void {
    this.answered = true;
    this.lastCorrect = isOk;
    if (isOk) {
      // Đang luyện riêng từ ôn lại: trả lời đúng thì bỏ khỏi danh sách ôn
      if (this.scope === 'review') this.setWordReview(q.unitNumber, q.word[0], false);
      this.score++;
      this.streak++;
      if (this.streak > this.bestStreak) this.bestStreak = this.streak;
    } else {
      this.streak = 0;
      this.wrongItems.push({ unitNumber: q.unitNumber, word: q.word });
      this.setWordReview(q.unitNumber, q.word[0], true);
    }
    if (this.autoSpeak) {
      this.speak(q.word[0]);
    }
  }

  private generateQuestions(
    entries: { unitNumber: number; unitTitle: string; word: ViuWordItem }[],
  ): PracticeQuestion[] {
    const validEntries = entries.filter((e) => e.word[2]);
    const poolSource =
      validEntries.length >= 4
        ? validEntries
        : this.wordsOfUnit(this.activeUnit).map((w) => ({
            unitNumber: this.activeUnit.n,
            unitTitle: this.activeUnit.t,
            word: w,
          }));

    const distractorPool =
      poolSource.length >= 4
        ? poolSource
        : this.units.slice(0, 5).flatMap((u) =>
            this.wordsOfUnit(u).map((w) => ({ unitNumber: u.n, unitTitle: u.t, word: w })),
          );

    const limit = this.questionLimit === 0 ? poolSource.length : Math.min(this.questionLimit, Math.max(poolSource.length, 10));

    const pick3 = (word: ViuWordItem, project: (w: ViuWordItem) => string): string[] => {
      const targetVal = project(word);
      const seen = new Set<string>([targetVal.toLowerCase()]);
      const out: string[] = [];
      for (const candidate of this.shuffle(distractorPool)) {
        const val = project(candidate.word);
        if (!val || seen.has(val.toLowerCase())) continue;
        seen.add(val.toLowerCase());
        out.push(val);
        if (out.length === 3) break;
      }
      return out;
    };

    const buildBuckets = () => {
      const b: Record<QuestionKind, PracticeQuestion[]> = {
        gap: [],
        en_vi: [],
        vi_en: [],
        pic: [],
        typing: [],
      };
      for (const entry of poolSource) {
        const w = entry.word;
        const c = this.coreWord(w[0]);
        if (c.length > 2 && w[3]) {
          const rx = new RegExp('\\b' + c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i');
          if (rx.test(w[3])) {
            b.gap.push({
              kind: 'gap',
              prompt: w[3].replace(rx, '@@'),
              answer: c,
              options: this.shuffle([c, ...pick3(w, (x) => this.coreWord(x[0]))]),
              word: w,
              unitNumber: entry.unitNumber,
              unitTitle: entry.unitTitle,
            });
          }
        }
        b.en_vi.push({
          kind: 'en_vi',
          prompt: w[0],
          answer: w[2],
          options: this.shuffle([w[2], ...pick3(w, (x) => x[2])]),
          word: w,
          unitNumber: entry.unitNumber,
          unitTitle: entry.unitTitle,
        });
        b.vi_en.push({
          kind: 'vi_en',
          prompt: w[2],
          answer: w[0],
          options: this.shuffle([w[0], ...pick3(w, (x) => x[0])]),
          word: w,
          unitNumber: entry.unitNumber,
          unitTitle: entry.unitTitle,
        });
        if (w[4] && poolSource.filter((x) => x.word[4] === w[4]).length === 1) {
          b.pic.push({
            kind: 'pic',
            prompt: w[4],
            answer: w[0],
            options: this.shuffle([w[0], ...pick3(w, (x) => x[0])]),
            word: w,
            unitNumber: entry.unitNumber,
            unitTitle: entry.unitTitle,
          });
        }
        b.typing.push({
          kind: 'typing',
          prompt: w[2],
          answer: w[0],
          options: [],
          word: w,
          unitNumber: entry.unitNumber,
          unitTitle: entry.unitTitle,
        });
      }
      (Object.keys(b) as QuestionKind[]).forEach((k) => {
        b[k] = this.shuffle(b[k]);
      });
      return b;
    };

    const allowedOrder: QuestionKind[] =
      this.mode === 'gap'
        ? ['gap', 'vi_en']
        : this.mode === 'typing'
          ? ['typing']
          : ['gap', 'en_vi', 'pic', 'vi_en', 'typing'];

    const selected: PracticeQuestion[] = [];
    for (let round = 0; selected.length < limit && round < 4; round++) {
      const b = buildBuckets();
      let added = true;
      while (selected.length < limit && added) {
        added = false;
        for (const kind of allowedOrder) {
          if (selected.length >= limit) break;
          if (b[kind].length) {
            selected.push(b[kind].shift()!);
            added = true;
          }
        }
      }
    }

    const out = this.shuffle(selected);
    for (let i = 1; i < out.length; i++) {
      if (out[i].word[0] === out[i - 1].word[0]) {
        const swapIdx = out.findIndex(
          (cand, k) =>
            k > i &&
            cand.word[0] !== out[i - 1].word[0] &&
            (!out[k - 1] || out[k - 1].word[0] !== out[i].word[0]),
        );
        if (swapIdx > 0) {
          [out[i], out[swapIdx]] = [out[swapIdx], out[i]];
        }
      }
    }
    return out;
  }

  private coreWord(w: string): string {
    return w
      .split(' / ')[0]
      .replace(/\(.*?\)/g, '')
      .replace(/[…!?.]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  private normalizeText(s: string): string {
    return s
      .toLowerCase()
      .replace(/[’']/g, "'")
      .replace(/[^a-z0-9' ]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  private acceptedAnswers(rawAnswer: string): string[] {
    const variants = rawAnswer.split(' / ').flatMap((part) => [
      this.normalizeText(part.replace(/\(.*?\)/g, '')),
      this.normalizeText(part.replace(/[()]/g, '')),
      this.normalizeText(part),
    ]);
    return Array.from(new Set(variants.filter(Boolean)));
  }

  private shuffle<T>(arr: T[]): T[] {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  private todayMs(): number {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d.getTime();
  }

  private initVoices(): void {
    if (!isPlatformBrowser(this.platformId) || !('speechSynthesis' in window)) return;
    try {
      this.voices = window.speechSynthesis.getVoices();
      window.speechSynthesis.onvoiceschanged = () => {
        this.voices = window.speechSynthesis.getVoices();
      };
    } catch {
      // Ignore
    }
  }

  private loadStorageState(): void {
    this.loadReviewWords();
    if (!isPlatformBrowser(this.platformId)) return;
    try {
      const raw = localStorage.getItem(this.book.storageKey);
      const parsed = raw ? (JSON.parse(raw) as Partial<ViuStorageState>) : {};
      const learned = { ...(parsed.learned ?? {}) };

      // Also absorb any completions flagged only in enghub_docs_done
      const docsRaw = localStorage.getItem(ENGHUB_DONE_KEY);
      const docsDone = docsRaw ? (JSON.parse(docsRaw) as Record<string, number>) : {};
      for (const k of Object.keys(docsDone)) {
        const prefix = `viu${this.book.id}/u`;
        if (k.startsWith(prefix) && docsDone[k]) {
          const n = k.slice(prefix.length);
          if (!learned[n]) learned[n] = this.todayMs();
        }
      }

      this.storage = {
        known: parsed.known ?? {},
        learned,
        rev: parsed.rev ?? {},
        pace: parsed.pace ?? 1,
        start: parsed.start ?? this.todayMs(),
      };
    } catch {
      // Ignore parse errors
    }
  }

  private loadReviewWords(): void {
    this.reviewWords = {};
    if (!isPlatformBrowser(this.platformId)) return;
    try {
      const raw = localStorage.getItem(this.book.storageKey + '-review');
      if (raw) this.reviewWords = JSON.parse(raw) as Record<string, number>;
    } catch {
      // Ignore parse errors
    }
  }

  private saveReviewWords(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    try {
      localStorage.setItem(this.book.storageKey + '-review', JSON.stringify(this.reviewWords));
      this.schedulePush();
    } catch {
      // Ignore storage quota errors
    }
  }

  private saveStorageState(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    try {
      localStorage.setItem(this.book.storageKey, JSON.stringify(this.storage));
      this.schedulePush();
    } catch {
      // Ignore storage quota errors
    }
  }

  private syncHubDone(unitNumber: number, isDone: boolean): void {
    if (!isPlatformBrowser(this.platformId)) return;
    try {
      const raw = localStorage.getItem(ENGHUB_DONE_KEY);
      const done = raw ? (JSON.parse(raw) as Record<string, number>) : {};
      const key = `viu${this.book.id}/u${unitNumber}`;
      if (isDone) {
        done[key] = 1;
      } else {
        delete done[key];
      }
      localStorage.setItem(ENGHUB_DONE_KEY, JSON.stringify(done));
      this.schedulePush();
    } catch {
      // Ignore
    }
  }
}
