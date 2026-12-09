import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SessionService } from '../../shared/session.service';

export type ChecklistItemType = 'theory' | 'practice' | 'writing' | 'test' | 'review';
export type DayTag = 'new' | 'merged' | 'review';
export type DayFilter = 'all' | 'pending' | 'done';

export interface ChecklistItem {
  id: string;
  type: ChecklistItemType;
  text: string;
  remark?: string;
}

export interface ChecklistDay {
  day: number;
  title: string;
  origin: number[];
  tag: DayTag;
  remark?: string;
  items: ChecklistItem[];
}

export interface ChecklistWeek {
  week: number;
  title: string;
  goal: string;
  days: ChecklistDay[];
}

export interface ChecklistData {
  version: number;
  id: string;
  title: string;
  subtitle: string;
  dailyTime: string;
  analysis: { strengths: string[]; gaps: string[]; changes: string[] };
  notes?: StudyNotes;
  weeks: ChecklistWeek[];
}

export interface StudyNotes {
  writingChecklist: { title: string; description: string; items: { id: string; text: string; example?: string }[] };
  extendedTopics: {
    title: string;
    description: string;
    rows: { topic: string; example: string; level: string; day?: number }[];
  };
  wordFamily: {
    title: string;
    description: string;
    footnote?: string;
    rows: { verb: string; noun: string; adjective: string; adverb: string }[];
    suffixTips: string[];
  };
  commonMistakes: { title: string; description: string; rows: { wrong: string; right: string; why: string }[] };
  itVocab: { title: string; description: string; groups: { name: string; items: string[] }[] };
  studyTips: { title: string; items: string[] };
}

export type PageView = 'plan' | 'notes';

/** Tiến độ người dùng — lưu ở localStorage, export/import được ra file JSON. */
interface ChecklistProgress {
  done: Record<string, string>; // itemId -> ISO time hoàn thành
  notes: Record<string, string>; // day number -> ghi chú của người dùng
  start: string | null; // yyyy-mm-dd
  writing: Record<string, boolean>; // Writing Checklist cho câu/bài đang kiểm tra
  checkedSentences: number; // số lần bấm "Kiểm tra câu mới"
}

const DATA_URL = '/data/a1-a2-checklist.json';
const STORAGE_KEY = 'a1a2-checklist-progress-v1';

@Component({
  selector: 'app-a1-a2-page',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './a1-a2-page.component.html',
  styleUrl: './a1-a2-page.component.css',
})
export class A1A2PageComponent implements OnInit {
  readonly typeLabels: Record<ChecklistItemType, string> = {
    theory: 'Lý thuyết',
    practice: 'Bài tập',
    writing: 'Writing',
    test: 'Test',
    review: 'Review',
  };
  readonly tagLabels: Record<DayTag, string> = {
    new: 'Bổ sung mới',
    merged: 'Gộp / sắp xếp lại',
    review: 'Kiểm tra',
  };

  data: ChecklistData | null = null;
  loadError = '';
  filter: DayFilter = 'all';
  showAnalysis = false;
  mobileNavOpen = false;
  openNotes: Record<number, boolean> = {};
  importMessage = '';
  view: PageView = 'plan';
  copyMessage = '';

  private progress: ChecklistProgress = this.emptyProgress();
  private readonly isBrowser: boolean;

  constructor(
    public sessionService: SessionService,
    @Inject(PLATFORM_ID) platformId: object,
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngOnInit(): void {
    if (!this.isBrowser) return;
    this.loadProgress();
    this.loadData();
  }

  // ---------- Data ----------

  private async loadData(): Promise<void> {
    try {
      const res = await fetch(DATA_URL, { cache: 'no-cache' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      this.data = (await res.json()) as ChecklistData;
    } catch (err) {
      this.loadError = `Không tải được ${DATA_URL} (${(err as Error).message}).`;
    }
  }

  private loadProgress(): void {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) this.progress = this.normalizeProgress(JSON.parse(raw));
    } catch {
      this.progress = this.emptyProgress();
    }
  }

  private saveProgress(): void {
    if (!this.isBrowser) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.progress));
  }

  private normalizeProgress(raw: unknown): ChecklistProgress {
    const obj = (raw && typeof raw === 'object' ? raw : {}) as Partial<ChecklistProgress>;
    const done: Record<string, string> = {};
    const notes: Record<string, string> = {};
    if (obj.done && typeof obj.done === 'object') {
      for (const [k, v] of Object.entries(obj.done)) {
        if (v) done[k] = typeof v === 'string' ? v : new Date().toISOString();
      }
    }
    if (obj.notes && typeof obj.notes === 'object') {
      for (const [k, v] of Object.entries(obj.notes)) {
        if (typeof v === 'string' && v.trim()) notes[k] = v;
      }
    }
    const start = typeof obj.start === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(obj.start) ? obj.start : null;
    const writing: Record<string, boolean> = {};
    if (obj.writing && typeof obj.writing === 'object') {
      for (const [k, v] of Object.entries(obj.writing)) if (v) writing[k] = true;
    }
    const checkedSentences = Number.isFinite(obj.checkedSentences) ? Math.max(0, Number(obj.checkedSentences)) : 0;
    return { done, notes, start, writing, checkedSentences };
  }

  private emptyProgress(): ChecklistProgress {
    return { done: {}, notes: {}, start: null, writing: {}, checkedSentences: 0 };
  }

  // ---------- Derived ----------

  get allDays(): ChecklistDay[] {
    return this.data ? this.data.weeks.flatMap((w) => w.days) : [];
  }

  get totalItems(): number {
    return this.allDays.reduce((s, d) => s + d.items.length, 0);
  }

  get doneItems(): number {
    return this.allDays.reduce((s, d) => s + this.dayDoneCount(d), 0);
  }

  get overallPercent(): number {
    return this.totalItems ? Math.round((this.doneItems / this.totalItems) * 100) : 0;
  }

  get doneDays(): number {
    return this.allDays.filter((d) => this.isDayDone(d)).length;
  }

  get startDate(): string {
    return this.progress.start ?? '';
  }

  set startDate(value: string) {
    this.progress.start = value || null;
    this.saveProgress();
  }

  /** Ngày học hiện tại tính theo ngày bắt đầu (1..14), null nếu chưa đặt / ngoài lộ trình. */
  get todayDay(): number | null {
    if (!this.progress.start) return null;
    const [y, m, d] = this.progress.start.split('-').map(Number);
    const start = new Date(y, m - 1, d);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const diff = Math.round((today.getTime() - start.getTime()) / 86_400_000) + 1;
    return diff >= 1 && diff <= this.allDays.length ? diff : null;
  }

  /** Ngày đầu tiên chưa hoàn thành — gợi ý học tiếp. */
  get nextDay(): ChecklistDay | null {
    return this.allDays.find((d) => !this.isDayDone(d)) ?? null;
  }

  visibleDays(week: ChecklistWeek): ChecklistDay[] {
    if (this.filter === 'all') return week.days;
    return week.days.filter((d) => (this.filter === 'done' ? this.isDayDone(d) : !this.isDayDone(d)));
  }

  weekDone(week: ChecklistWeek): number {
    return week.days.reduce((s, d) => s + this.dayDoneCount(d), 0);
  }

  weekTotal(week: ChecklistWeek): number {
    return week.days.reduce((s, d) => s + d.items.length, 0);
  }

  dayDoneCount(day: ChecklistDay): number {
    return day.items.filter((i) => this.progress.done[i.id]).length;
  }

  dayPercent(day: ChecklistDay): number {
    return day.items.length ? Math.round((this.dayDoneCount(day) / day.items.length) * 100) : 0;
  }

  isDayDone(day: ChecklistDay): boolean {
    return day.items.length > 0 && day.items.every((i) => this.progress.done[i.id]);
  }

  isDone(item: ChecklistItem): boolean {
    return !!this.progress.done[item.id];
  }

  doneAt(item: ChecklistItem): string | null {
    return this.progress.done[item.id] ?? null;
  }

  // ---------- Actions ----------

  toggleItem(item: ChecklistItem): void {
    if (this.progress.done[item.id]) delete this.progress.done[item.id];
    else this.progress.done[item.id] = new Date().toISOString();
    this.saveProgress();
  }

  toggleDay(day: ChecklistDay): void {
    const markAll = !this.isDayDone(day);
    const now = new Date().toISOString();
    for (const item of day.items) {
      if (markAll) this.progress.done[item.id] ??= now;
      else delete this.progress.done[item.id];
    }
    this.saveProgress();
  }

  getNote(day: ChecklistDay): string {
    return this.progress.notes[String(day.day)] ?? '';
  }

  setNote(day: ChecklistDay, value: string): void {
    if (value.trim()) this.progress.notes[String(day.day)] = value;
    else delete this.progress.notes[String(day.day)];
    this.saveProgress();
  }

  toggleNote(day: ChecklistDay): void {
    this.openNotes[day.day] = !this.openNotes[day.day];
  }

  isNoteOpen(day: ChecklistDay): boolean {
    return !!this.openNotes[day.day] || !!this.getNote(day);
  }

  scrollToDay(day: number): void {
    this.mobileNavOpen = false;
    if (this.filter !== 'all') this.filter = 'all';
    setTimeout(() => {
      document.getElementById(`day-${day}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  resetProgress(): void {
    if (!confirm('Xoá toàn bộ tiến độ và ghi chú của checklist A1 - A2? (Nên Export JSON trước để backup)')) return;
    this.progress = this.emptyProgress();
    this.openNotes = {};
    this.saveProgress();
  }

  exportProgress(): void {
    const payload = {
      checklist: this.data?.id ?? 'a1-a2',
      version: this.data?.version ?? 1,
      exportedAt: new Date().toISOString(),
      ...this.progress,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `a1-a2-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  importProgress(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (parsed?.checklist && parsed.checklist !== 'a1-a2') throw new Error('File không phải của checklist A1 - A2');
        this.progress = this.normalizeProgress(parsed);
        this.saveProgress();
        this.importMessage = `Đã import ${Object.keys(this.progress.done).length} mục hoàn thành.`;
      } catch (err) {
        this.importMessage = `Import lỗi: ${(err as Error).message}`;
      }
      input.value = '';
      setTimeout(() => (this.importMessage = ''), 4000);
    };
    reader.readAsText(file);
  }

  // ---------- Lưu ý học / Writing Checklist ----------

  setView(view: PageView): void {
    this.view = view;
    if (this.isBrowser) window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  get writingItems(): { id: string; text: string; example?: string }[] {
    return this.data?.notes?.writingChecklist.items ?? [];
  }

  get writingDone(): number {
    return this.writingItems.filter((i) => this.progress.writing[i.id]).length;
  }

  get checkedSentences(): number {
    return this.progress.checkedSentences;
  }

  isWritingChecked(id: string): boolean {
    return !!this.progress.writing[id];
  }

  toggleWriting(id: string): void {
    if (this.progress.writing[id]) delete this.progress.writing[id];
    else this.progress.writing[id] = true;
    this.saveProgress();
  }

  /** Reset checklist để kiểm tra câu / bài tiếp theo. Chỉ tăng bộ đếm nếu đã check đủ. */
  newSentenceCheck(): void {
    if (this.writingItems.length && this.writingDone === this.writingItems.length) {
      this.progress.checkedSentences++;
    }
    this.progress.writing = {};
    this.saveProgress();
  }

  async copyWritingChecklist(): Promise<void> {
    const title = this.data?.notes?.writingChecklist.title ?? 'Writing Checklist';
    const text = [title, ...this.writingItems.map((i) => `[ ] ${i.text}`)].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      this.copyMessage = 'Đã sao chép checklist!';
    } catch {
      this.copyMessage = 'Trình duyệt không cho phép sao chép.';
    }
    setTimeout(() => (this.copyMessage = ''), 2500);
  }

  goToDay(day: number): void {
    this.view = 'plan';
    this.scrollToDay(day);
  }

  originLabel(day: ChecklistDay): string {
    return day.origin.map((n) => `Ngày ${n}`).join(', ');
  }
}
