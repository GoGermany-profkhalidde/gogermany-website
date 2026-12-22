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
import { parseLehrbuchImportJson } from './lehrbuchLogic';

const COLLECTION_NAME = 'lehrbuch_chapters';
const LOCAL_STORAGE_KEY = 'gogermany_lehrbuch_overrides_v1';
const DISMISSED_BUNDLED_LEHRBUCH_KEY = 'gogermany_dismissed_bundled_lehrbuch_v1';

const BUNDLED_LEHRBUCH_IMPORTS: ReadonlyArray<{
  assetUrl: string;
  label: string;
  chapterIds: readonly string[];
  idPrefix?: string;
}> = [
  {
    assetUrl: '/assets/aistudio/band1-a1-kap1-3_1a2afe7e.json',
    label: 'band1-a1-kap1-3.json · Band 1 (A1)',
    chapterIds: ['a1-k01', 'a1-k02', 'a1-k03'],
  },
  {
    assetUrl: '/assets/aistudio/band1-a1-kap4-6_62dc2a82.json',
    label: 'band1-a1-kap4-6.json · Band 1 (A1)',
    chapterIds: ['a1-k04', 'a1-k05', 'a1-k06'],
  },
  {
    assetUrl: '/assets/aistudio/band2-a2-kap1-5_0b644ae5.json',
    label: 'band2-a2-kap1-5.json · Band 2 (A2)',
    chapterIds: ['a2-k01', 'a2-k02', 'a2-k03', 'a2-k04', 'a2-k05'],
  },
  {
    assetUrl: '/assets/aistudio/band3-b1-export_df78468e.json',
    label: 'band3-b1-export.json · Band 3 (B1)',
    chapterIds: ['imp-b1-k05'],
  },
  {
    assetUrl: '/assets/aistudio/band4-b2-export_00aa3480.json',
    label: 'band4-b2-export.json · Band 4 (B2)',
    chapterIds: ['imp-b2-k03'],
  },
  {
    assetUrl: '/assets/aistudio/band3-b1-kap1-10_55bc3e4b.json',
    label: 'band3-b1-kap1-10.json · Band 3 (B1)',
    chapterIds: [
      'imp-b1-k01',
      'imp-b1-k02',
      'imp-b1-k03',
      'imp-b1-k04',
      'imp-b1-k05',
      'imp-b1-k06',
      'imp-b1-k07',
      'imp-b1-k08',
      'imp-b1-k09',
      'imp-b1-k10',
    ],
  },
  {
    assetUrl: '/assets/aistudio/band4-b2-kap1-8_8c511b05.json',
    label: 'band4-b2-kap1-8.json · Band 4 (B2)',
    chapterIds: [
      'imp-b2-k01',
      'imp-b2-k02',
      'imp-b2-k03',
      'imp-b2-k04',
      'imp-b2-k05',
      'imp-b2-k06',
      'imp-b2-k07',
      'imp-b2-k08',
    ],
  },
  {
    assetUrl: '/assets/aistudio/band5-c1-kap1-6_4e5edcd2.json',
    label: 'band5-c1-kap1-6.json · Band 5 (C1)',
    chapterIds: [
      'imp-c1-k01',
      'imp-c1-k02',
      'imp-c1-k03',
      'imp-c1-k04',
      'imp-c1-k05',
      'imp-c1-k06',
    ],
  },
  {
    assetUrl: '/assets/aistudio/band6-c2-kap1-5_c7f011e5.json',
    label: 'band6-c2-kap1-5.json · Band 6 (C2)',
    chapterIds: [
      'imp-c2-k01',
      'imp-c2-k02',
      'imp-c2-k03',
      'imp-c2-k04',
      'imp-c2-k05',
    ],
  },
  {
    assetUrl: '/assets/aistudio/band3-b1-erweitert-60-aufgaben_dc672ec3.json',
    label: 'band3-b1-erweitert-60-aufgaben.json · Band 3 (B1 Master · 60 Aufgaben)',
    idPrefix: 'imp-erw-',
    chapterIds: ['imp-erw-b1-k01', 'imp-erw-b1-k02', 'imp-erw-b1-k03'],
  },
];

function loadDismissedBundledLehrbuchIds(): Set<string> {
  if (typeof window === 'undefined') return new Set();
  try {
    const raw = window.localStorage.getItem(DISMISSED_BUNDLED_LEHRBUCH_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? new Set(parsed.filter((v): v is string => typeof v === 'string'))
      : new Set();
  } catch {
    return new Set();
  }
}

function markBundledLehrbuchIdDismissed(chapterId: string): void {
  if (typeof window === 'undefined') return;
  const isBundled = BUNDLED_LEHRBUCH_IMPORTS.some((entry) =>
    entry.chapterIds.includes(chapterId)
  );
  if (!isBundled) return;
  try {
    const set = loadDismissedBundledLehrbuchIds();
    set.add(chapterId);
    window.localStorage.setItem(DISMISSED_BUNDLED_LEHRBUCH_KEY, JSON.stringify(Array.from(set)));
  } catch {
    // Ignore storage quota errors
  }
}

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
  markBundledLehrbuchIdDismissed(chapterId);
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

/**
 * Ensures bundled Lehrbuch JSON attachments (e.g. `/assets/aistudio/gemini-code-1797849439289_05dc9588.json`)
 * are imported once into Lehrbuch (A1–C2) without overwriting existing default chapters, edits, or intentional removals.
 */
export async function ensureBundledLehrbuchImports(
  existingOverrides: Record<string, LehrbuchChapter>
): Promise<{
  overrides: Record<string, LehrbuchChapter>;
  newlyImported: LehrbuchChapter[];
}> {
  if (typeof fetch === 'undefined') {
    return { overrides: existingOverrides, newlyImported: [] };
  }

  const dismissed = loadDismissedBundledLehrbuchIds();
  const merged: Record<string, LehrbuchChapter> = { ...existingOverrides };
  const newlyImported: LehrbuchChapter[] = [];

  for (const bundle of BUNDLED_LEHRBUCH_IMPORTS) {
    const needsImport = bundle.chapterIds.some((id) => !merged[id] && !dismissed.has(id));
    if (!needsImport) continue;

    try {
      const response = await fetch(bundle.assetUrl, { cache: 'no-cache' });
      if (!response.ok) continue;
      const rawText = await response.text();
      const parsedChapters = parseLehrbuchImportJson(
        rawText,
        bundle.label,
        bundle.idPrefix ? { idPrefix: bundle.idPrefix } : undefined
      );
      for (const ch of parsedChapters) {
        if (merged[ch.id] || dismissed.has(ch.id)) continue;
        const saved = await saveLehrbuchChapterOverride(ch);
        merged[saved.chapter.id] = saved.chapter;
        newlyImported.push(saved.chapter);
      }
    } catch {
      // Non-fatal: keep existing chapters untouched
    }
  }

  return { overrides: merged, newlyImported };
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

export function parseLehrbuchOverridesJson(
  rawText: string,
  sourceLabel: string = 'JSON-Import'
): LehrbuchChapter[] {
  return parseLehrbuchImportJson(rawText, sourceLabel);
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
