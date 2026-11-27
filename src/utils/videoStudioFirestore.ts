import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';
import type { VideoLessonLevel, VideoStudioLesson } from '../types/videoStudio';
import {
  deleteLessonSceneAudioMap,
  saveLessonSceneAudioMap,
} from './videoSceneAudioStore';
import { validateAndNormalizeVideoLesson } from './videoStudioLogic';

const VIDEO_STUDIO_COLLECTION = 'video_studio_lessons';
const LOCAL_CUSTOM_VIDEOS_KEY = 'gogermany_custom_video_lessons_v1';

interface FirestoreVideoStudioDoc {
  id: string;
  level: VideoLessonLevel;
  titleDe: string;
  titleAr: string;
  subtitleDe: string;
  subtitleAr: string;
  durationLabel: string;
  published: boolean;
  payloadJson: string;
  createdByUid: string;
  createdAt?: { toDate?: () => Date } | string;
  updatedAt?: { toDate?: () => Date } | string;
}

function toIsoTimestamp(val: unknown): string {
  if (!val) return new Date().toISOString();
  if (typeof val === 'string') return val;
  if (typeof val === 'object' && val !== null && 'toDate' in val) {
    const fn = (val as { toDate?: () => Date }).toDate;
    if (typeof fn === 'function') return fn().toISOString();
  }
  return new Date().toISOString();
}

function parseDocToLesson(raw: FirestoreVideoStudioDoc): VideoStudioLesson | null {
  try {
    const parsed = JSON.parse(raw.payloadJson) as Record<string, unknown>;
    return validateAndNormalizeVideoLesson(
      {
        ...parsed,
        id: raw.id,
        level: raw.level,
        titleDe: raw.titleDe,
        titleAr: raw.titleAr,
        subtitleDe: raw.subtitleDe,
        subtitleAr: raw.subtitleAr,
        durationLabel: raw.durationLabel,
        published: Boolean(raw.published),
        source: 'ai-generated',
        createdAt: toIsoTimestamp(raw.createdAt),
        updatedAt: toIsoTimestamp(raw.updatedAt),
      },
      {
        id: raw.id,
        level: raw.level,
        source: 'ai-generated',
        published: Boolean(raw.published),
      }
    );
  } catch {
    return null;
  }
}

export function loadLocalCustomVideoLessons(): VideoStudioLesson[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(LOCAL_CUSTOM_VIDEOS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
      .map((item) =>
        validateAndNormalizeVideoLesson(item, {
          source: 'ai-generated',
          published: true,
        })
      );
  } catch {
    return [];
  }
}

function saveLocalCustomVideoLessons(lessons: VideoStudioLesson[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LOCAL_CUSTOM_VIDEOS_KEY, JSON.stringify(lessons.slice(0, 60)));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

function stripLargeAudioForLocalStorage(lesson: VideoStudioLesson): VideoStudioLesson {
  if (!lesson.sceneAudio) return lesson;
  const compact: NonNullable<VideoStudioLesson['sceneAudio']> = {};
  let hasAny = false;
  for (const [k, v] of Object.entries(lesson.sceneAudio)) {
    if (typeof v === 'string' && v.length <= 24000) {
      compact[k as keyof typeof compact] = v;
      hasAny = true;
    }
  }
  return { ...lesson, sceneAudio: hasAny ? compact : undefined };
}

export function upsertLocalCustomVideoLesson(lesson: VideoStudioLesson): void {
  const existing = loadLocalCustomVideoLessons();
  const next = [
    stripLargeAudioForLocalStorage(lesson),
    ...existing.filter((item) => item.id !== lesson.id),
  ];
  saveLocalCustomVideoLessons(next);
}

export function removeLocalCustomVideoLesson(lessonId: string): void {
  const existing = loadLocalCustomVideoLessons();
  saveLocalCustomVideoLessons(existing.filter((item) => item.id !== lessonId));
}

function mergeVideoLessonLists(
  primary: VideoStudioLesson[],
  fallback: VideoStudioLesson[]
): VideoStudioLesson[] {
  const map = new Map<string, VideoStudioLesson>();
  for (const item of fallback) {
    map.set(item.id, item);
  }
  for (const item of primary) {
    map.set(item.id, item);
  }
  return Array.from(map.values()).sort((a, b) =>
    (b.updatedAt ?? b.createdAt ?? '').localeCompare(a.updatedAt ?? a.createdAt ?? '')
  );
}

export async function listPublishedVideoStudioLessons(): Promise<VideoStudioLesson[]> {
  const localPublished = loadLocalCustomVideoLessons().filter((l) => l.published);
  try {
    const q = query(
      collection(db, VIDEO_STUDIO_COLLECTION),
      where('published', '==', true)
    );
    const snap = await getDocs(q);
    const remote = snap.docs
      .map((d) => parseDocToLesson(d.data() as FirestoreVideoStudioDoc))
      .filter((item): item is VideoStudioLesson => item !== null);
    return mergeVideoLessonLists(remote, localPublished);
  } catch {
    // Gracefully fall back to locally saved custom lessons + starter videos when offline
    return localPublished;
  }
}

export async function listAllVideoStudioLessonsAdmin(): Promise<VideoStudioLesson[]> {
  const localAll = loadLocalCustomVideoLessons();
  try {
    const snap = await getDocs(collection(db, VIDEO_STUDIO_COLLECTION));
    const remote = snap.docs
      .map((d) => parseDocToLesson(d.data() as FirestoreVideoStudioDoc))
      .filter((item): item is VideoStudioLesson => item !== null);
    return mergeVideoLessonLists(remote, localAll);
  } catch {
    return localAll;
  }
}

export async function saveVideoStudioLessonToFirestore(
  lesson: VideoStudioLesson,
  isNew: boolean
): Promise<{ lesson: VideoStudioLesson; savedToCloud: boolean }> {
  const normalized = validateAndNormalizeVideoLesson(
    lesson as unknown as Record<string, unknown>,
    {
      id: lesson.id,
      level: lesson.level,
      source: 'ai-generated',
      published: lesson.published,
    }
  );

  const nowIso = new Date().toISOString();
  const enriched: VideoStudioLesson = {
    ...normalized,
    createdAt: normalized.createdAt ?? nowIso,
    updatedAt: nowIso,
  };

  // Persist full custom Prof. Khalid scene audio in IndexedDB (supports multi-MB .mp3/.wav/mic clips)
  await saveLessonSceneAudioMap(enriched.id, enriched.sceneAudio ?? {});

  // Always save locally immediately so the video is playable right away without any external server
  upsertLocalCustomVideoLesson(enriched);

  const uid = auth.currentUser?.uid;
  if (!uid) {
    return { lesson: enriched, savedToCloud: false };
  }

  const basePayload = {
    intro: normalized.intro,
    grammar: normalized.grammar,
    examples: normalized.examples,
    examTip: normalized.examTip,
    quiz: normalized.quiz,
  };
  const payloadWithAudio = normalized.sceneAudio
    ? JSON.stringify({ ...basePayload, sceneAudio: normalized.sceneAudio })
    : JSON.stringify(basePayload);
  // Respect Firestore rule limit (120,000 bytes) cleanly; large recordings stay in IndexedDB
  const payloadJson =
    payloadWithAudio.length <= 112000 ? payloadWithAudio : JSON.stringify(basePayload);

  const docRef = doc(db, VIDEO_STUDIO_COLLECTION, normalized.id);
  try {
    if (isNew) {
      await setDoc(docRef, {
        id: normalized.id,
        level: normalized.level,
        titleDe: normalized.titleDe,
        titleAr: normalized.titleAr,
        subtitleDe: normalized.subtitleDe,
        subtitleAr: normalized.subtitleAr,
        durationLabel: normalized.durationLabel,
        published: normalized.published,
        payloadJson,
        createdByUid: uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(docRef, {
        level: normalized.level,
        titleDe: normalized.titleDe,
        titleAr: normalized.titleAr,
        subtitleDe: normalized.subtitleDe,
        subtitleAr: normalized.subtitleAr,
        durationLabel: normalized.durationLabel,
        published: normalized.published,
        payloadJson,
        updatedAt: serverTimestamp(),
      });
    }
    return { lesson: enriched, savedToCloud: true };
  } catch (err) {
    // Log permission details if unexpected, but keep local save functional
    try {
      handleFirestoreError(
        err,
        isNew ? OperationType.CREATE : OperationType.UPDATE,
        `${VIDEO_STUDIO_COLLECTION}/${normalized.id}`
      );
    } catch {
      return { lesson: enriched, savedToCloud: false };
    }
  }
}

export async function toggleVideoStudioLessonPublished(
  lessonId: string,
  published: boolean
): Promise<void> {
  const local = loadLocalCustomVideoLessons();
  const target = local.find((l) => l.id === lessonId);
  if (target) {
    upsertLocalCustomVideoLesson({ ...target, published, updatedAt: new Date().toISOString() });
  }
  if (!auth.currentUser?.uid) return;
  const docRef = doc(db, VIDEO_STUDIO_COLLECTION, lessonId);
  try {
    await updateDoc(docRef, {
      published,
      updatedAt: serverTimestamp(),
    });
  } catch {
    // Local toggle already applied cleanly
  }
}

export async function deleteVideoStudioLessonFromFirestore(lessonId: string): Promise<void> {
  removeLocalCustomVideoLesson(lessonId);
  await deleteLessonSceneAudioMap(lessonId);
  if (!auth.currentUser?.uid) return;
  const docRef = doc(db, VIDEO_STUDIO_COLLECTION, lessonId);
  try {
    await deleteDoc(docRef);
  } catch {
    // Local removal already applied cleanly
  }
}
