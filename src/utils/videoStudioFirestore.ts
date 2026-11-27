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
import { parseJson, resolveApiUrl } from './apiClient';
import { validateAndNormalizeVideoLesson } from './videoStudioLogic';

const VIDEO_STUDIO_COLLECTION = 'video_studio_lessons';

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

export async function listPublishedVideoStudioLessons(): Promise<VideoStudioLesson[]> {
  try {
    const q = query(
      collection(db, VIDEO_STUDIO_COLLECTION),
      where('published', '==', true)
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => parseDocToLesson(d.data() as FirestoreVideoStudioDoc))
      .filter((item): item is VideoStudioLesson => item !== null)
      .sort((a, b) => (b.createdAt ?? '').localeCompare(a.createdAt ?? ''));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, VIDEO_STUDIO_COLLECTION);
  }
}

export async function listAllVideoStudioLessonsAdmin(): Promise<VideoStudioLesson[]> {
  try {
    const snap = await getDocs(collection(db, VIDEO_STUDIO_COLLECTION));
    return snap.docs
      .map((d) => parseDocToLesson(d.data() as FirestoreVideoStudioDoc))
      .filter((item): item is VideoStudioLesson => item !== null)
      .sort((a, b) => (b.createdAt ?? '').localeCompare(a.createdAt ?? ''));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, VIDEO_STUDIO_COLLECTION);
  }
}

export async function saveVideoStudioLessonToFirestore(
  lesson: VideoStudioLesson,
  isNew: boolean
): Promise<VideoStudioLesson> {
  const uid = auth.currentUser?.uid;
  if (!uid) {
    throw new Error('Bitte als Prof. Khalid (Admin) anmelden, um Video-Lektionen zu speichern.');
  }

  const normalized = validateAndNormalizeVideoLesson(
    lesson as unknown as Record<string, unknown>,
    {
      id: lesson.id,
      level: lesson.level,
      source: 'ai-generated',
      published: lesson.published,
    }
  );

  const payloadJson = JSON.stringify({
    intro: normalized.intro,
    grammar: normalized.grammar,
    examples: normalized.examples,
    examTip: normalized.examTip,
    quiz: normalized.quiz,
  });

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
    return {
      ...normalized,
      createdAt: normalized.createdAt ?? new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  } catch (err) {
    handleFirestoreError(
      err,
      isNew ? OperationType.CREATE : OperationType.UPDATE,
      `${VIDEO_STUDIO_COLLECTION}/${normalized.id}`
    );
  }
}

export async function toggleVideoStudioLessonPublished(
  lessonId: string,
  published: boolean
): Promise<void> {
  const docRef = doc(db, VIDEO_STUDIO_COLLECTION, lessonId);
  try {
    await updateDoc(docRef, {
      published,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `${VIDEO_STUDIO_COLLECTION}/${lessonId}`);
  }
}

export async function deleteVideoStudioLessonFromFirestore(lessonId: string): Promise<void> {
  const docRef = doc(db, VIDEO_STUDIO_COLLECTION, lessonId);
  try {
    await deleteDoc(docRef);
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `${VIDEO_STUDIO_COLLECTION}/${lessonId}`);
  }
}

export async function requestGenerateVideoLessonWithAi(
  topic: string,
  level: VideoLessonLevel,
  legacyAdminToken?: string | null
): Promise<VideoStudioLesson> {
  let bearerToken: string | null = legacyAdminToken ?? null;
  if (auth.currentUser) {
    try {
      bearerToken = await auth.currentUser.getIdToken();
    } catch {
      // Keep fallback token if available
    }
  }
  if (!bearerToken) {
    throw new Error('Bitte als Prof. Khalid (Admin) anmelden, um eine Video-Lektion zu generieren.');
  }

  const res = await fetch(resolveApiUrl('/api/admin/video-studio/generate'), {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${bearerToken}`,
    },
    body: JSON.stringify({ topic, level }),
  });

  const data = await parseJson<{ lesson: VideoStudioLesson }>(res);
  return validateAndNormalizeVideoLesson(data.lesson as unknown as Record<string, unknown>, {
    level,
    source: 'ai-generated',
    published: true,
  });
}
