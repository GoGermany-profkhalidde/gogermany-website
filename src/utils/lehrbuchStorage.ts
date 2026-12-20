import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';
import type { LehrbuchChapter } from '../types/lehrbuch';

const COLLECTION_NAME = 'lehrbuch_chapters';
const LOCAL_STORAGE_KEY = 'gogermany_lehrbuch_overrides_v1';

export function loadLocalLehrbuchOverrides(): Record<string, LehrbuchChapter> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    return parsed as Record<string, LehrbuchChapter>;
  } catch {
    return {};
  }
}

function saveLocalLehrbuchOverrides(map: Record<string, LehrbuchChapter>): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Gracefully ignore storage quota errors
  }
}

export async function listLehrbuchOverrides(): Promise<Record<string, LehrbuchChapter>> {
  const local = loadLocalLehrbuchOverrides();
  if (!auth.currentUser?.uid) {
    return local;
  }
  try {
    const snap = await getDocs(collection(db, COLLECTION_NAME));
    const merged: Record<string, LehrbuchChapter> = { ...local };
    for (const d of snap.docs) {
      const data = d.data() as { payloadJson?: string; updatedAt?: unknown };
      if (typeof data.payloadJson === 'string' && data.payloadJson.trim()) {
        try {
          const parsed = JSON.parse(data.payloadJson) as LehrbuchChapter;
          if (parsed && typeof parsed === 'object' && parsed.id) {
            merged[parsed.id] = parsed;
          }
        } catch {
          // Ignore malformed cloud entry
        }
      }
    }
    saveLocalLehrbuchOverrides(merged);
    return merged;
  } catch {
    return local;
  }
}

export async function saveLehrbuchChapterOverride(
  chapter: LehrbuchChapter
): Promise<{ chapter: LehrbuchChapter; savedToCloud: boolean }> {
  const enriched: LehrbuchChapter = {
    ...chapter,
    updatedAt: new Date().toISOString(),
  };

  const local = loadLocalLehrbuchOverrides();
  local[enriched.id] = enriched;
  saveLocalLehrbuchOverrides(local);

  const uid = auth.currentUser?.uid;
  if (!uid) {
    return { chapter: enriched, savedToCloud: false };
  }

  const payloadJson = JSON.stringify(enriched);
  if (payloadJson.length > 78000) {
    return { chapter: enriched, savedToCloud: false };
  }

  const docRef = doc(db, COLLECTION_NAME, enriched.id);
  const mutableFields = {
    level: enriched.level,
    bandNumber: enriched.bandNumber,
    chapterNumber: enriched.chapterNumber,
    title: enriched.title.slice(0, 180),
    payloadJson,
    updatedByUid: uid,
    updatedAt: serverTimestamp(),
  };

  try {
    try {
      await updateDoc(docRef, mutableFields);
    } catch {
      await setDoc(docRef, {
        id: enriched.id,
        ...mutableFields,
        createdAt: serverTimestamp(),
      });
    }
    return { chapter: enriched, savedToCloud: true };
  } catch (err) {
    try {
      handleFirestoreError(err, OperationType.WRITE, `${COLLECTION_NAME}/${enriched.id}`);
    } catch {
      return { chapter: enriched, savedToCloud: false };
    }
  }
}

export async function resetLehrbuchChapterOverride(chapterId: string): Promise<void> {
  const local = loadLocalLehrbuchOverrides();
  if (chapterId in local) {
    delete local[chapterId];
    saveLocalLehrbuchOverrides(local);
  }
  if (!auth.currentUser?.uid) return;
  try {
    await deleteDoc(doc(db, COLLECTION_NAME, chapterId));
  } catch {
    // Local reset already succeeded
  }
}

export function exportLehrbuchOverridesToFile(
  overrides: Record<string, LehrbuchChapter>
): void {
  if (typeof document === 'undefined') return;
  const payload = {
    schema: 'gogermany-lehrbuch-overrides-v1',
    exportedAt: new Date().toISOString(),
    chapters: Object.values(overrides),
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: 'application/json;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `gogermany-lehrbuch-a1-c2-backup-${new Date().toISOString().slice(0, 10)}.json`;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function parseLehrbuchOverridesJson(rawText: string): LehrbuchChapter[] {
  const parsed: unknown = JSON.parse(rawText);
  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Ungültige Lehrbuch-JSON-Datei.');
  }
  const obj = parsed as { chapters?: unknown };
  const list = Array.isArray(obj.chapters) ? obj.chapters : Array.isArray(parsed) ? parsed : [];
  const valid = list.filter(
    (item): item is LehrbuchChapter =>
      Boolean(
        item &&
          typeof item === 'object' &&
          typeof (item as LehrbuchChapter).id === 'string' &&
          typeof (item as LehrbuchChapter).title === 'string' &&
          Array.isArray((item as LehrbuchChapter).exerciseBlocks)
      )
  );
  if (valid.length === 0) {
    throw new Error('Keine gültigen Lehrbuch-Kapitel in der Datei gefunden.');
  }
  return valid;
}

/**
 * Prints GoGermany Lehrbuch A4 HTML via a hidden sandboxed iframe (never uses window.open).
 */
export function printLehrbuchHtmlA4(html: string, title: string): void {
  if (typeof document === 'undefined') return;
  const iframe = document.createElement('iframe');
  iframe.style.position = 'fixed';
  iframe.style.right = '0';
  iframe.style.bottom = '0';
  iframe.style.width = '0';
  iframe.style.height = '0';
  iframe.style.border = '0';
  iframe.setAttribute('aria-hidden', 'true');
  iframe.title = title;

  const cleanup = () => {
    window.setTimeout(() => {
      if (iframe.parentNode) {
        iframe.parentNode.removeChild(iframe);
      }
    }, 1200);
  };

  iframe.onload = () => {
    try {
      const win = iframe.contentWindow;
      if (win) {
        win.focus();
        win.print();
      }
    } finally {
      cleanup();
    }
  };

  iframe.srcdoc = html;
  document.body.appendChild(iframe);
}
