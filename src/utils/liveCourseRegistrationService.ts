import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import {
  auth,
  db,
  isFirestoreQuotaCircuitOpen,
  isFirestoreQuotaError,
  markFirestoreQuotaExhausted,
} from '../firebase';
import {
  validateLiveCourseRegistration,
  type LiveCourseRegistrationInput,
  type SanitizedLiveCourseRegistration,
} from './liveCourseCatalogLogic';

const LIVE_REGISTRATIONS_COLLECTION = 'live_course_registrations';
const LOCAL_STORAGE_KEY = 'gogermany-live-course-registrations-v1';

export interface SubmittedLiveCourseRegistration
  extends SanitizedLiveCourseRegistration {
  id: string;
  referenceCode: string;
  submittedAtIso: string;
  persistedToCloud: boolean;
}

function generateRegistrationId(): string {
  const rand =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().replace(/-/g, '').slice(0, 10)
      : Math.random().toString(36).slice(2, 12);
  return `lcr_${Date.now()}_${rand}`;
}

function saveLocalFallback(record: SubmittedLiveCourseRegistration): void {
  if (typeof window === 'undefined') return;
  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    const existing: SubmittedLiveCourseRegistration[] = raw
      ? (JSON.parse(raw) as SubmittedLiveCourseRegistration[])
      : [];
    const next = [record, ...existing].slice(0, 20);
    window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore storage quota errors
  }
}

/**
 * Validates and submits a Live-Online-Kurs registration to Firestore `live_course_registrations`.
 * Works seamlessly for both guests and signed-in students, with resilient local fallback if offline.
 */
export async function submitLiveCourseRegistration(
  input: LiveCourseRegistrationInput
): Promise<SubmittedLiveCourseRegistration> {
  const validation = validateLiveCourseRegistration(input);
  if (!validation.ok || !validation.value) {
    const firstError =
      Object.values(validation.errors).find(Boolean) ??
      'Bitte überprüfe deine Angaben im Anmeldeformular.';
    throw new Error(firstError);
  }

  const clean = validation.value;
  const id = generateRegistrationId();
  const referenceCode = `GG-${id.slice(-6).toUpperCase()}`;
  const submittedAtIso = new Date().toISOString();

  let persistedToCloud = false;

  if (
    !isFirestoreQuotaCircuitOpen() &&
    (typeof navigator === 'undefined' || navigator.onLine !== false)
  ) {
    try {
      const uid = auth.currentUser?.uid ?? '';
      await setDoc(doc(db, LIVE_REGISTRATIONS_COLLECTION, id), {
        id,
        uid,
        courseSelection: clean.courseSelection,
        courseId: clean.courseId,
        slotId: clean.slotId,
        fullName: clean.fullName,
        email: clean.email,
        phoneWhatsapp: clean.phoneWhatsapp,
        currentLevel: clean.currentLevel,
        paymentMethod: clean.paymentMethod,
        status: 'pending',
        adminNote: '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      persistedToCloud = true;
    } catch (error) {
      if (isFirestoreQuotaError(error)) {
        markFirestoreQuotaExhausted();
      }
      // Graceful fallback: keep registration confirmation smooth and allow instant WhatsApp confirmation
      persistedToCloud = false;
    }
  }

  const result: SubmittedLiveCourseRegistration = {
    ...clean,
    id,
    referenceCode,
    submittedAtIso,
    persistedToCloud,
  };

  saveLocalFallback(result);
  return result;
}
