const VISITOR_KEY = "synckerja_visitor_id";
const SESSION_KEY = "synckerja_session_id";
/** Cross-tab / short reload continuity within inactivity window. */
const SESSION_BACKUP_KEY = "synckerja_session_backup_v1";
const SESSION_TIMEOUT_MS = 30 * 60 * 1000;

type SessionBackup = { id: string; lastActivityMs: number };

let memorySessionId: string | null = null;

function uuid(): string {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

function isValidSessionUuid(id: string | null | undefined): id is string {
  return Boolean(id && /^[0-9a-f-]{36}$/i.test(id));
}

function readSessionBackup(): SessionBackup | null {
  try {
    const raw = localStorage.getItem(SESSION_BACKUP_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SessionBackup;
    if (!isValidSessionUuid(parsed?.id) || typeof parsed.lastActivityMs !== "number") return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeSessionBackup(id: string): void {
  try {
    const payload: SessionBackup = { id, lastActivityMs: Date.now() };
    localStorage.setItem(SESSION_BACKUP_KEY, JSON.stringify(payload));
  } catch {
    /* ignore */
  }
}

function isBackupSessionActive(backup: SessionBackup): boolean {
  return Date.now() - backup.lastActivityMs < SESSION_TIMEOUT_MS;
}

function persistSessionId(id: string): void {
  try {
    sessionStorage.setItem(SESSION_KEY, id);
  } catch {
    /* ignore */
  }
  writeSessionBackup(id);
  memorySessionId = id;
}

export function getVisitorId(): string {
  try {
    const existing = localStorage.getItem(VISITOR_KEY);
    if (existing?.trim()) return existing.trim();
    const created = uuid();
    localStorage.setItem(VISITOR_KEY, created);
    return created;
  } catch {
    return getSessionId();
  }
}

export function getSessionId(): string {
  if (memorySessionId && isValidSessionUuid(memorySessionId)) {
    writeSessionBackup(memorySessionId);
    try {
      if (sessionStorage.getItem(SESSION_KEY) !== memorySessionId) {
        sessionStorage.setItem(SESSION_KEY, memorySessionId);
      }
    } catch {
      /* ignore */
    }
    return memorySessionId;
  }

  try {
    const existing = sessionStorage.getItem(SESSION_KEY);
    if (isValidSessionUuid(existing)) {
      writeSessionBackup(existing);
      memorySessionId = existing;
      return existing;
    }
  } catch {
    /* fall through */
  }

  const backup = readSessionBackup();
  if (backup && isBackupSessionActive(backup)) {
    persistSessionId(backup.id);
    return backup.id;
  }

  const id = uuid();
  persistSessionId(id);
  return id;
}
