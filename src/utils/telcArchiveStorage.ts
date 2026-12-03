import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';
import type { TelcArchiveTopicCard } from '../types/telcArchive';

const LOCAL_ARCHIVE_STORAGE_KEY = 'gogermany_telc_archive_custom_v1';
const COLLECTION_NAME = 'exam_center_exams';
const ADMIN_EMAILS = ['prof.khalid.de@gmail.com', 'khalid@example.com'];

export function loadLocalArchiveTopics(): TelcArchiveTopicCard[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(LOCAL_ARCHIVE_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is TelcArchiveTopicCard =>
        Boolean(item && typeof item.id === 'string' && Array.isArray(item.versions))
    );
  } catch {
    return [];
  }
}

export function saveLocalArchiveTopics(topics: TelcArchiveTopicCard[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LOCAL_ARCHIVE_STORAGE_KEY, JSON.stringify(topics));
  } catch {
    // Ignore storage quota errors
  }
}

function isVerifiedLecturerSession(): boolean {
  const email = auth.currentUser?.email?.toLowerCase() ?? '';
  return Boolean(auth.currentUser && ADMIN_EMAILS.includes(email));
}

export async function fetchCustomArchiveTopics(): Promise<TelcArchiveTopicCard[]> {
  const localTopics = loadLocalArchiveTopics();
  const byId = new Map<string, TelcArchiveTopicCard>();

  for (const topic of localTopics) {
    byId.set(topic.id, topic);
  }

  try {
    const q = query(
      collection(db, COLLECTION_NAME),
      where('published', '==', true)
    );
    const snap = await getDocs(q);
    snap.forEach((docSnap) => {
      const data = docSnap.data();
      if (data?.formatId !== 'telc-archive-b1' && data?.formatId !== 'telc-archive-b2') {
        return;
      }
      if (typeof data.sectionsJson !== 'string') return;
      try {
        const parsed = JSON.parse(data.sectionsJson) as TelcArchiveTopicCard;
        if (parsed && typeof parsed.id === 'string' && Array.isArray(parsed.versions)) {
          byId.set(parsed.id, { ...parsed, isCustom: true });
        }
      } catch {
        // Ignore malformed JSON payloads
      }
    });
  } catch {
    // Graceful fallback to local storage when offline or unauthenticated
  }

  return Array.from(byId.values());
}

export async function publishArchiveTopics(
  newTopics: TelcArchiveTopicCard[]
): Promise<{ savedLocally: number; syncedCloud: number }> {
  const existingLocal = loadLocalArchiveTopics();
  const mergedMap = new Map<string, TelcArchiveTopicCard>();

  for (const item of existingLocal) {
    mergedMap.set(item.id, item);
  }
  for (const topic of newTopics) {
    mergedMap.set(topic.id, { ...topic, isCustom: true });
  }

  saveLocalArchiveTopics(Array.from(mergedMap.values()));

  let syncedCloud = 0;
  if (isVerifiedLecturerSession() && auth.currentUser) {
    for (const topic of newTopics) {
      const safeId = topic.id.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 120);
      const docRef = doc(db, COLLECTION_NAME, safeId);
      const formatId = topic.level === 'B2' ? 'telc-archive-b2' : 'telc-archive-b1';
      const serialized = JSON.stringify({ ...topic, id: safeId, isCustom: true });

      if (serialized.length > 240000) continue;

      try {
        await setDoc(docRef, {
          id: safeId,
          formatId,
          provider: 'telc',
          level: topic.level,
          title: `${topic.titleDe} / ${topic.titleAr}`.slice(0, 158),
          subtitle: (topic.subtitleDe ?? `Prüfungsarchiv ${topic.level}`).slice(0, 235),
          theme: topic.titleDe.slice(0, 118),
          difficulty: 'Standard',
          category: topic.part,
          estimatedMinutes: Math.max(
            5,
            Math.min(400, topic.versions[0]?.estimatedMinutes ?? 15)
          ),
          published: true,
          sectionsJson: serialized,
          createdByUid: auth.currentUser.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        syncedCloud += 1;
      } catch (err) {
        try {
          handleFirestoreError(err, OperationType.WRITE, `${COLLECTION_NAME}/${safeId}`);
        } catch {
          // Local copy is already persisted
        }
      }
    }
  }

  return {
    savedLocally: newTopics.length,
    syncedCloud,
  };
}

export async function deleteCustomArchiveTopic(topicId: string): Promise<void> {
  const existing = loadLocalArchiveTopics().filter((t) => t.id !== topicId);
  saveLocalArchiveTopics(existing);

  if (isVerifiedLecturerSession()) {
    const safeId = topicId.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 120);
    try {
      await deleteDoc(doc(db, COLLECTION_NAME, safeId));
    } catch {
      // Ignore if only stored locally
    }
  }
}
