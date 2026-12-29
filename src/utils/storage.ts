import type { ScrapbookContent } from '../types/content';

const DB_NAME = 'ny2027-scrapbook-db';
const DB_VERSION = 1;
const BLOB_STORE = 'images';
const DRAFT_STORE = 'draft';
const DRAFT_KEY = 'current-draft';
const LOCAL_STORAGE_KEY = 'ny2027-scrapbook-draft-v1';

export interface StoredImageRecord {
  id: string;
  blob: Blob;
  name: string;
  type: string;
  updatedAt: number;
}

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB is unavailable in this browser.'));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(BLOB_STORE)) {
        db.createObjectStore(BLOB_STORE, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(DRAFT_STORE)) {
        db.createObjectStore(DRAFT_STORE);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('Failed to open IndexedDB'));
  });
}

function inferExtension(mime: string, name: string): string {
  const fromName = name.includes('.') ? name.split('.').pop()?.toLowerCase() : '';
  if (fromName && /^[a-z0-9]{2,5}$/.test(fromName)) {
    return fromName === 'jpeg' ? 'jpg' : fromName;
  }
  const map: Record<string, string> = {
    'image/jpeg': 'jpg',
    'image/png': 'png',
    'image/webp': 'webp',
    'image/gif': 'gif',
    'image/svg+xml': 'svg',
    'image/avif': 'avif',
  };
  return map[mime] ?? 'png';
}

export function makeUploadId(fileName: string): string {
  const base = fileName
    .replace(/\.[^.]+$/, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 24) || 'photo';
  const rand = Math.random().toString(36).slice(2, 7);
  return `${base}-${rand}`;
}

export async function saveImageBlob(file: File): Promise<string> {
  const db = await openDB();
  const id = makeUploadId(file.name);
  const ext = inferExtension(file.type, file.name);
  const safeName = `${id}.${ext}`;
  const record: StoredImageRecord = {
    id,
    blob: file,
    name: safeName,
    type: file.type || 'image/png',
    updatedAt: Date.now(),
  };

  return new Promise((resolve, reject) => {
    const tx = db.transaction(BLOB_STORE, 'readwrite');
    tx.objectStore(BLOB_STORE).put(record);
    tx.oncomplete = () => {
      db.close();
      resolve(id);
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error ?? new Error('Failed to save uploaded image'));
    };
  });
}

export async function getImageRecord(id: string): Promise<StoredImageRecord | null> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(BLOB_STORE, 'readonly');
    const req = tx.objectStore(BLOB_STORE).get(id);
    req.onsuccess = () => {
      db.close();
      resolve((req.result as StoredImageRecord | undefined) ?? null);
    };
    req.onerror = () => {
      db.close();
      reject(req.error ?? new Error('Failed to read uploaded image'));
    };
  });
}

export async function getAllImageRecords(): Promise<StoredImageRecord[]> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(BLOB_STORE, 'readonly');
    const req = tx.objectStore(BLOB_STORE).getAll();
    req.onsuccess = () => {
      db.close();
      resolve((req.result as StoredImageRecord[]) ?? []);
    };
    req.onerror = () => {
      db.close();
      reject(req.error ?? new Error('Failed to list uploaded images'));
    };
  });
}

export async function saveDraft(content: ScrapbookContent): Promise<void> {
  const serialized = JSON.stringify(content);
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, serialized);
  } catch {
    // Fallback to IndexedDB alone if localStorage quota is exceeded.
  }

  try {
    const db = await openDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(DRAFT_STORE, 'readwrite');
      tx.objectStore(DRAFT_STORE).put(content, DRAFT_KEY);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        reject(tx.error ?? new Error('Failed to save draft'));
      };
    });
  } catch {
    // localStorage already saved if available
  }
}

export async function loadDraft(): Promise<ScrapbookContent | null> {
  try {
    const db = await openDB();
    const idbDraft = await new Promise<ScrapbookContent | null>((resolve, reject) => {
      const tx = db.transaction(DRAFT_STORE, 'readonly');
      const req = tx.objectStore(DRAFT_STORE).get(DRAFT_KEY);
      req.onsuccess = () => {
        db.close();
        resolve((req.result as ScrapbookContent | undefined) ?? null);
      };
      req.onerror = () => {
        db.close();
        reject(req.error ?? new Error('Failed to read draft'));
      };
    });
    if (idbDraft) return idbDraft;
  } catch {
    // fall through to localStorage
  }

  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw) as ScrapbookContent;
    }
  } catch {
    // ignore corrupt localStorage
  }
  return null;
}

export async function clearDraftAndUploads(): Promise<void> {
  try {
    localStorage.removeItem(LOCAL_STORAGE_KEY);
  } catch {
    // ignore
  }
  try {
    const db = await openDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction([DRAFT_STORE, BLOB_STORE], 'readwrite');
      tx.objectStore(DRAFT_STORE).clear();
      tx.objectStore(BLOB_STORE).clear();
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        reject(tx.error ?? new Error('Failed to clear draft'));
      };
    });
  } catch {
    // ignore
  }
}

export function getExtensionFromRecord(rec: StoredImageRecord): string {
  return inferExtension(rec.type, rec.name);
}
