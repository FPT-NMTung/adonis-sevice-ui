// ─── Types ───────────────────────────────────────────────────────────────────

export type DiaryEntry = {
  id: string;
  userId: string;
  title: string;
  date: string;        // 'YYYY-MM-DD'
  mood?: string;       // emoji or short text
  tags?: string[];
  isPrivate: boolean;
  content: string;     // plain HTML (public) | encrypted base64 (private)
  contentIv?: string;  // AES-GCM IV base64, only for private entries
  createdAt: string;
  updatedAt: string;
};

export type CreateDiaryRequest = Omit<DiaryEntry, 'id' | 'userId' | 'createdAt' | 'updatedAt'>;

// ─── Helpers ─────────────────────────────────────────────────────────────────

function storageKey(): string {
  const username = localStorage.getItem('username') ?? 'guest';
  return `diary_entries_${username}`;
}

function readAll(): DiaryEntry[] {
  try {
    const raw = localStorage.getItem(storageKey());
    if (!raw) return [];
    return JSON.parse(raw) as DiaryEntry[];
  } catch {
    return [];
  }
}

function writeAll(entries: DiaryEntry[]): void {
  localStorage.setItem(storageKey(), JSON.stringify(entries));
}

function nanoid(): string {
  return crypto.randomUUID();
}

// ─── CRUD ────────────────────────────────────────────────────────────────────

export function getEntries(): DiaryEntry[] {
  return readAll().sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
}

export function getEntry(id: string): DiaryEntry | null {
  return readAll().find((e) => e.id === id) ?? null;
}

export function createEntry(data: CreateDiaryRequest): DiaryEntry {
  const now = new Date().toISOString();
  const entry: DiaryEntry = {
    ...data,
    id: nanoid(),
    userId: localStorage.getItem('username') ?? 'guest',
    createdAt: now,
    updatedAt: now,
  };
  const entries = readAll();
  entries.push(entry);
  writeAll(entries);
  return entry;
}

export function updateEntry(id: string, data: Partial<CreateDiaryRequest>): DiaryEntry | null {
  const entries = readAll();
  const idx = entries.findIndex((e) => e.id === id);
  if (idx === -1) return null;
  entries[idx] = { ...entries[idx], ...data, updatedAt: new Date().toISOString() };
  writeAll(entries);
  return entries[idx];
}

export function deleteEntry(id: string): void {
  writeAll(readAll().filter((e) => e.id !== id));
}
