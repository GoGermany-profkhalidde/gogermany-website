import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import {
  auth,
  db,
  handleFirestoreError,
  isFirestoreQuotaCircuitOpen,
  isFirestoreQuotaError,
  markFirestoreQuotaExhausted,
  OperationType,
} from '../firebase';
import type { UserProfile } from '../types/account';
import {
  getDefaultLiveCourseMeetRooms,
  hasApprovedLiveCourseMeetAccess,
  isKnownLiveCourseId,
  sanitizeStoredMeetRoom,
  validateLiveCourseMeetDraft,
  type LiveCourseMeetRoomConfig,
  type LiveCourseMeetRoomDraft,
} from './liveCourseMeetLogic';
import { resolvePlatformAccessState } from './platformAuthGuard';

const LIVE_MEET_ROOMS_COLLECTION = 'live_course_meet_rooms';
const LOCAL_CACHE_KEY = 'gogermany_live_course_meet_rooms_v1';
export const LIVE_COURSE_MEET_UPDATED_EVENT =
  'gogermany:live-course-meet-rooms-updated';

function readLocalMeetRoomsCache(): Record<string, LiveCourseMeetRoomConfig> {
  if (typeof window === 'undefined' || !window.localStorage) return {};
  try {
    const raw = window.localStorage.getItem(LOCAL_CACHE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<
      string,
      Partial<LiveCourseMeetRoomConfig>
    >;
    if (!parsed || typeof parsed !== 'object') return {};

    const clean: Record<string, LiveCourseMeetRoomConfig> = {};
    for (const [courseId, entry] of Object.entries(parsed)) {
      if (!isKnownLiveCourseId(courseId)) continue;
      clean[courseId] = sanitizeStoredMeetRoom(courseId, entry);
    }
    return clean;
  } catch {
    return {};
  }
}

function writeLocalMeetRoomsCache(
  rooms: Record<string, LiveCourseMeetRoomConfig>
): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(LOCAL_CACHE_KEY, JSON.stringify(rooms));
    window.dispatchEvent(
      new CustomEvent(LIVE_COURSE_MEET_UPDATED_EVENT, { detail: { rooms } })
    );
  } catch {
    // ignore storage failures
  }
}

/**
 * Loads Google Meet room links per course/group strictly for approved participants and Prof. Khalid.
 * For guests, pending, or blocked visitors, returns an empty map immediately without querying Firestore
 * or reading cached links.
 */
export async function fetchLiveCourseMeetRooms(
  user: UserProfile | null | undefined
): Promise<Record<string, LiveCourseMeetRoomConfig>> {
  if (!hasApprovedLiveCourseMeetAccess(user)) {
    return {};
  }

  const baseRooms: Record<string, LiveCourseMeetRoomConfig> = {
    ...getDefaultLiveCourseMeetRooms(),
    ...readLocalMeetRoomsCache(),
  };

  if (
    isFirestoreQuotaCircuitOpen() ||
    (typeof navigator !== 'undefined' && navigator.onLine === false)
  ) {
    return baseRooms;
  }

  try {
    const roomsQuery = query(
      collection(db, LIVE_MEET_ROOMS_COLLECTION),
      limit(30)
    );
    const snap = await getDocs(roomsQuery);
    const fromCloud: Record<string, LiveCourseMeetRoomConfig> = { ...baseRooms };

    snap.forEach((docSnap) => {
      const courseId = docSnap.id;
      if (!isKnownLiveCourseId(courseId)) return;
      const data = docSnap.data();
      const updatedAtIso =
        typeof data?.updatedAt?.toDate === 'function'
          ? (data.updatedAt.toDate() as Date).toISOString()
          : undefined;

      fromCloud[courseId] = sanitizeStoredMeetRoom(courseId, {
        courseId,
        meetUrl: typeof data?.meetUrl === 'string' ? data.meetUrl : '',
        nextSessionLabel:
          typeof data?.nextSessionLabel === 'string'
            ? data.nextSessionLabel
            : '',
        groupNote: typeof data?.groupNote === 'string' ? data.groupNote : '',
        updatedAtIso,
      });
    });

    writeLocalMeetRoomsCache(fromCloud);
    return fromCloud;
  } catch (error) {
    if (isFirestoreQuotaError(error)) {
      markFirestoreQuotaExhausted();
      return baseRooms;
    }
    return baseRooms;
  }
}

/**
 * Saves `meetUrl`, `nextSessionLabel`, and `groupNote` for a specific live course/group.
 * Restricted strictly to Admin/Dozent (Prof. Khalid).
 */
export async function saveLiveCourseMeetRoom(
  courseId: string,
  draft: LiveCourseMeetRoomDraft,
  adminUser: UserProfile | null | undefined
): Promise<{
  room: LiveCourseMeetRoomConfig;
  savedToCloud: boolean;
}> {
  if (resolvePlatformAccessState(adminUser) !== 'admin') {
    throw new Error(
      'Nur Prof. Khalid (Admin/Dozent) darf Google-Meet-Links für Kurse speichern.'
    );
  }

  if (!isKnownLiveCourseId(courseId)) {
    throw new Error('Unbekannte Kurs-ID für den Google-Meet-Raum.');
  }

  const validation = validateLiveCourseMeetDraft(draft);
  if (!validation.ok || !validation.value) {
    const firstError =
      Object.values(validation.errors).find(Boolean) ??
      'Bitte überprüfe den Google-Meet-Link und die Angaben.';
    throw new Error(firstError);
  }

  const clean = validation.value;
  const nowIso = new Date().toISOString();
  const room: LiveCourseMeetRoomConfig = {
    courseId,
    meetUrl: clean.meetUrl,
    nextSessionLabel: clean.nextSessionLabel,
    groupNote: clean.groupNote,
    updatedAtIso: nowIso,
  };

  const nextCache = {
    ...readLocalMeetRoomsCache(),
    [courseId]: room,
  };
  writeLocalMeetRoomsCache(nextCache);

  const firebaseUid = auth.currentUser?.uid;
  if (
    !firebaseUid ||
    isFirestoreQuotaCircuitOpen() ||
    (typeof navigator !== 'undefined' && navigator.onLine === false)
  ) {
    return { room, savedToCloud: false };
  }

  const docPath = `${LIVE_MEET_ROOMS_COLLECTION}/${courseId}`;
  const ref = doc(db, LIVE_MEET_ROOMS_COLLECTION, courseId);

  try {
    const existingSnap = await getDoc(ref);
    if (existingSnap.exists()) {
      await updateDoc(ref, {
        meetUrl: clean.meetUrl,
        nextSessionLabel: clean.nextSessionLabel,
        groupNote: clean.groupNote,
        updatedByUid: firebaseUid,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        id: courseId,
        meetUrl: clean.meetUrl,
        nextSessionLabel: clean.nextSessionLabel,
        groupNote: clean.groupNote,
        updatedByUid: firebaseUid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return { room, savedToCloud: true };
  } catch (error) {
    if (isFirestoreQuotaError(error)) {
      markFirestoreQuotaExhausted();
      return { room, savedToCloud: false };
    }
    handleFirestoreError(error, OperationType.WRITE, docPath);
  }
}
