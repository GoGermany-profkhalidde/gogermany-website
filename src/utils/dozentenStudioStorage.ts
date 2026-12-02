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
import type {
  DozentenGenerateRequest,
  DozentenStudioLesson,
} from '../types/dozentenStudio';
import {
  buildDozentenA4PrintHtml,
  normalizeDozentenExerciseCount,
  normalizeDozentenExerciseTypes,
  normalizeDozentenLevel,
  normalizeDozentenSupportLang,
  sanitizeDozentenLesson,
} from './dozentenStudioLogic';
import { resolveSelectionTranslateApiUrl } from './selectionTranslateLogic';

const COLLECTION_NAME = 'dozenten_studio_lessons';
const LOCAL_STORAGE_KEY = 'gogermany_dozenten_studio_lessons_v1';

function toIsoTimestamp(val: unknown): string {
  if (!val) return new Date().toISOString();
  if (typeof val === 'string') return val;
  if (typeof val === 'object' && val !== null && 'toDate' in val) {
    const fn = (val as { toDate?: () => Date }).toDate;
    if (typeof fn === 'function') return fn().toISOString();
  }
  return new Date().toISOString();
}

/**
 * Recursively strips `undefined` values because Firestore rejects `undefined` in document maps/arrays.
 */
function stripUndefinedDeep<T>(value: T): T {
  if (Array.isArray(value)) {
    return value.map((item) => stripUndefinedDeep(item)) as unknown as T;
  }
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (v !== undefined) {
        out[k] = stripUndefinedDeep(v);
      }
    }
    return out as T;
  }
  return value;
}

function hydrateLessonFromRaw(raw: Record<string, unknown>): DozentenStudioLesson {
  const topic = typeof raw.topic === 'string' && raw.topic.trim() ? raw.topic : 'Deutsch-Lektion';
  const categoryLabel =
    typeof raw.categoryLabel === 'string' && raw.categoryLabel.trim()
      ? raw.categoryLabel
      : 'Dozenten-Studio';
  const level = normalizeDozentenLevel(raw.level);
  const supportLang = normalizeDozentenSupportLang(raw.supportLang);
  const exerciseTypes = normalizeDozentenExerciseTypes(raw.exerciseTypes);

  return sanitizeDozentenLesson(
    {
      ...raw,
      createdAt: toIsoTimestamp(raw.createdAt),
      updatedAt: toIsoTimestamp(raw.updatedAt),
    },
    {
      id: typeof raw.id === 'string' ? raw.id : undefined,
      topic,
      categoryLabel,
      level,
      supportLang,
      includeLesson: raw.includeLesson !== false,
      includeExercises: raw.includeExercises !== false,
      includeSolutions: raw.includeSolutions !== false,
      exerciseCount: normalizeDozentenExerciseCount(raw.exerciseCount),
      exerciseTypes,
    }
  );
}

export function loadLocalDozentenLessons(): DozentenStudioLesson[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
      .map(hydrateLessonFromRaw);
  } catch {
    return [];
  }
}

function saveLocalDozentenLessons(lessons: DozentenStudioLesson[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(lessons.slice(0, 80)));
  } catch {
    // Gracefully ignore storage quota errors
  }
}

function upsertLocalDozentenLesson(lesson: DozentenStudioLesson): void {
  const existing = loadLocalDozentenLessons();
  const next = [lesson, ...existing.filter((item) => item.id !== lesson.id)];
  saveLocalDozentenLessons(next);
}

function removeLocalDozentenLesson(lessonId: string): void {
  const existing = loadLocalDozentenLessons();
  saveLocalDozentenLessons(existing.filter((item) => item.id !== lessonId));
}

function mergeLessons(
  primary: DozentenStudioLesson[],
  fallback: DozentenStudioLesson[]
): DozentenStudioLesson[] {
  const map = new Map<string, DozentenStudioLesson>();
  for (const item of fallback) {
    map.set(item.id, item);
  }
  for (const item of primary) {
    map.set(item.id, item);
  }
  return Array.from(map.values()).sort((a, b) =>
    (b.updatedAt || b.createdAt).localeCompare(a.updatedAt || a.createdAt)
  );
}

export async function listSavedDozentenLessons(): Promise<DozentenStudioLesson[]> {
  const local = loadLocalDozentenLessons();
  if (!auth.currentUser?.uid) {
    return local;
  }
  try {
    const snap = await getDocs(collection(db, COLLECTION_NAME));
    const remote = snap.docs.map((d) =>
      hydrateLessonFromRaw({ ...(d.data() as Record<string, unknown>), id: d.id })
    );
    const merged = mergeLessons(remote, local);
    saveLocalDozentenLessons(merged);
    return merged;
  } catch {
    return local;
  }
}

export async function saveDozentenLesson(
  lesson: DozentenStudioLesson,
  isNew: boolean
): Promise<{ lesson: DozentenStudioLesson; savedToCloud: boolean }> {
  const nowIso = new Date().toISOString();
  const normalized = sanitizeDozentenLesson(lesson as unknown as Record<string, unknown>, {
    id: lesson.id,
    topic: lesson.topic,
    categoryLabel: lesson.categoryLabel,
    level: lesson.level,
    supportLang: lesson.supportLang,
    includeLesson: lesson.includeLesson,
    includeExercises: lesson.includeExercises,
    includeSolutions: lesson.includeSolutions,
    exerciseCount: lesson.exerciseCount,
    exerciseTypes: lesson.exerciseTypes,
  });

  const enriched: DozentenStudioLesson = {
    ...normalized,
    createdAt: lesson.createdAt || nowIso,
    updatedAt: nowIso,
  };

  upsertLocalDozentenLesson(enriched);

  const uid = auth.currentUser?.uid;
  if (!uid) {
    return { lesson: enriched, savedToCloud: false };
  }

  const baseFields: Record<string, unknown> = stripUndefinedDeep({
    title: enriched.title,
    topic: enriched.topic,
    categoryLabel: enriched.categoryLabel,
    level: enriched.level,
    supportLang: enriched.supportLang,
    includeLesson: enriched.includeLesson,
    includeExercises: enriched.includeExercises,
    includeSolutions: enriched.includeSolutions,
    exerciseCount: enriched.exercises.length,
    exerciseTypes: enriched.exerciseTypes.slice(0, 7),
    exercises: enriched.exercises.slice(0, 35),
    ...(enriched.lessonPart ? { lessonPart: enriched.lessonPart } : {}),
  });

  const docRef = doc(db, COLLECTION_NAME, enriched.id);
  try {
    if (isNew) {
      await setDoc(docRef, {
        id: enriched.id,
        ...baseFields,
        createdByUid: uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      try {
        await updateDoc(docRef, {
          ...baseFields,
          updatedAt: serverTimestamp(),
        });
      } catch {
        // Fallback to create if lesson previously existed only in localStorage
        await setDoc(docRef, {
          id: enriched.id,
          ...baseFields,
          createdByUid: uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
    }
    return { lesson: enriched, savedToCloud: true };
  } catch (err) {
    try {
      handleFirestoreError(
        err,
        isNew ? OperationType.CREATE : OperationType.UPDATE,
        `${COLLECTION_NAME}/${enriched.id}`
      );
    } catch {
      return { lesson: enriched, savedToCloud: false };
    }
  }
}

export async function deleteDozentenLesson(lessonId: string): Promise<void> {
  removeLocalDozentenLesson(lessonId);
  if (!auth.currentUser?.uid) return;
  try {
    await deleteDoc(doc(db, COLLECTION_NAME, lessonId));
  } catch {
    // Local deletion already succeeded
  }
}

async function resolveAdminBearerToken(legacyToken?: string | null): Promise<string> {
  if (auth.currentUser) {
    try {
      const idToken = await auth.currentUser.getIdToken();
      if (idToken) return idToken;
    } catch {
      // Fall back to legacy token if provided
    }
  }
  return legacyToken?.trim() || '';
}

export async function requestGenerateDozentenLesson(
  req: DozentenGenerateRequest,
  legacyToken?: string | null
): Promise<DozentenStudioLesson> {
  const token = await resolveAdminBearerToken(legacyToken);
  if (!token) {
    throw new Error('Bitte melde dich zuerst als Prof. Khalid (Admin) an.');
  }

  const endpoint = resolveSelectionTranslateApiUrl('/api/admin/dozenten-studio/generate');
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(req),
  });

  const data = (await response.json().catch(() => null)) as {
    lesson?: Record<string, unknown>;
    error?: string;
  } | null;

  if (!response.ok || !data?.lesson) {
    throw new Error(
      data?.error ||
        `Die Lektion konnte nicht generiert werden (Status ${response.status}).`
    );
  }

  return sanitizeDozentenLesson(data.lesson, {
    topic: req.topic,
    categoryLabel: req.categoryLabel,
    level: req.level,
    supportLang: req.supportLang,
    includeLesson: req.includeLesson,
    includeExercises: req.includeExercises,
    includeSolutions: req.includeSolutions,
    exerciseCount: req.exerciseCount,
    exerciseTypes: req.exerciseTypes,
  });
}

/**
 * Prints an A4-formatted Schüler-Arbeitsblatt or Lösungsblatt via a hidden sandboxed iframe
 * (never uses window.open, cleanly compatible with iframe & desktop/mobile browsers).
 */
export function printDozentenLessonA4(
  lesson: DozentenStudioLesson,
  mode: 'student' | 'solutions'
): void {
  if (typeof document === 'undefined') return;
  const html = buildDozentenA4PrintHtml(lesson, mode);

  const iframe = document.createElement('iframe');
  iframe.style.position = 'fixed';
  iframe.style.right = '0';
  iframe.style.bottom = '0';
  iframe.style.width = '0';
  iframe.style.height = '0';
  iframe.style.border = '0';
  iframe.setAttribute('aria-hidden', 'true');
  iframe.title = mode === 'student' ? 'Schüler-Arbeitsblatt A4' : 'Lösungsblatt A4';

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
