import type { User as FirebaseUser } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import type {
  AccountStatus,
  StudentRecord,
  StudentSummary,
  UserProfile,
  WritingDraftEntry,
} from '../types/account';
import type {
  ExamLevel,
  ExamProvider,
  ExamSimulationRecord,
  ExerciseProgress,
  SpeakingAiFeedback,
  StudentAssignment,
  UiLanguage,
  VocabMasteryRecord,
  WritingAiEvaluation,
} from '../types/exam';
import {
  isDozentEmail,
  normalizeAuthEmail,
  resolveFirebaseUserRole,
  sanitizePhotoUrl,
  sanitizeUserName,
  toStudentRecord,
  toStudentSummary,
  toUserProfile,
  type FirestoreUserDocumentData,
} from './firebaseAuthHelpers';

export interface HydratedFirebaseSession {
  user: UserProfile;
  progressMap: Record<string, ExerciseProgress>;
  writingDrafts: Record<string, WritingDraftEntry>;
  vocabMastery: Record<string, VocabMasteryRecord>;
  writingEvaluations: WritingAiEvaluation[];
  speakingEvaluations: SpeakingAiFeedback[];
  simulationHistory: ExamSimulationRecord[];
  assignments: StudentAssignment[];
}

function capRecordEntries<T>(
  input: Record<string, T> | undefined,
  maxEntries: number
): Record<string, T> {
  if (!input || typeof input !== 'object') return {};
  const entries = Object.entries(input).slice(0, maxEntries);
  return Object.fromEntries(entries);
}

/**
 * Ensures `users/{uid}` exists in Firestore upon Google Sign-In.
 * - First login: creates the document with `uid`, `name`, `email`, `photoURL`,
 *   `role` (`"dozent"` for allowlisted emails, otherwise `"teilnehmer"`), and `createdAt`.
 * - Subsequent logins: refreshes profile photo/name & `lastLoginAt` and loads saved progress.
 */
export async function ensureFirestoreUserDocument(
  firebaseUser: FirebaseUser,
  localProgressMap?: Record<string, ExerciseProgress>
): Promise<HydratedFirebaseSession> {
  const uid = firebaseUser.uid;
  const userPath = `users/${uid}`;
  const userRef = doc(db, 'users', uid);

  const email = normalizeAuthEmail(firebaseUser.email);
  const name = sanitizeUserName(firebaseUser.displayName, email);
  const photoURL = sanitizePhotoUrl(firebaseUser.photoURL);
  const computedRole = resolveFirebaseUserRole(email);

  let snap;
  try {
    snap = await getDoc(userRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, userPath);
  }

  if (!snap.exists()) {
    const initialProgress = capRecordEntries(localProgressMap, 600);
    const newDoc = {
      uid,
      name,
      email,
      photoURL,
      role: computedRole,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      lastLoginAt: serverTimestamp(),
      loginCount: 1,
      targetLevel: (computedRole === 'dozent' ? 'C1' : 'A1') as ExamLevel,
      preferredProvider: 'telc' as ExamProvider,
      uiLanguage: 'de' as UiLanguage,
      status: 'active' as AccountStatus,
      notes: '',
      progressMap: initialProgress,
      writingDrafts: {},
      vocabMastery: {},
      writingEvaluations: [],
      speakingEvaluations: [],
      simulationHistory: [],
      assignments: [],
    };

    try {
      await setDoc(userRef, newDoc);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, userPath);
    }

    const nowIso = new Date().toISOString();
    const hydratedData: FirestoreUserDocumentData = {
      ...newDoc,
      createdAt: nowIso,
      updatedAt: nowIso,
      lastLoginAt: nowIso,
    };

    return {
      user: toUserProfile(hydratedData),
      progressMap: initialProgress,
      writingDrafts: {},
      vocabMastery: {},
      writingEvaluations: [],
      speakingEvaluations: [],
      simulationHistory: [],
      assignments: [],
    };
  }

  const existing = snap.data() as FirestoreUserDocumentData;
  const nextLoginCount =
    typeof existing.loginCount === 'number' && existing.loginCount >= 1
      ? Math.min(existing.loginCount + 1, 1000000)
      : 1;

  const shouldPromoteToDozent = isDozentEmail(email) && existing.role !== 'dozent';
  const mergedProgress =
    localProgressMap && Object.keys(localProgressMap).length > 0 && !shouldPromoteToDozent
      ? capRecordEntries({ ...(existing.progressMap ?? {}), ...localProgressMap }, 600)
      : existing.progressMap ?? {};

  const updatePayload: Record<string, unknown> = shouldPromoteToDozent
    ? {
        role: 'dozent',
        name,
        photoURL,
        updatedAt: serverTimestamp(),
        lastLoginAt: serverTimestamp(),
        loginCount: nextLoginCount,
      }
    : {
        name,
        photoURL,
        updatedAt: serverTimestamp(),
        lastLoginAt: serverTimestamp(),
        loginCount: nextLoginCount,
        ...(localProgressMap && Object.keys(localProgressMap).length > 0
          ? { progressMap: mergedProgress }
          : {}),
      };

  try {
    await updateDoc(userRef, updatePayload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, userPath);
  }

  const hydrated: FirestoreUserDocumentData = {
    ...existing,
    uid,
    name,
    email: existing.email || email,
    photoURL,
    role: shouldPromoteToDozent ? 'dozent' : existing.role,
    loginCount: nextLoginCount,
    progressMap: mergedProgress,
  };

  return {
    user: toUserProfile(hydrated),
    progressMap: hydrated.progressMap ?? {},
    writingDrafts: hydrated.writingDrafts ?? {},
    vocabMastery: hydrated.vocabMastery ?? {},
    writingEvaluations: Array.isArray(hydrated.writingEvaluations)
      ? hydrated.writingEvaluations
      : [],
    speakingEvaluations: Array.isArray(hydrated.speakingEvaluations)
      ? hydrated.speakingEvaluations
      : [],
    simulationHistory: Array.isArray(hydrated.simulationHistory)
      ? hydrated.simulationHistory
      : [],
    assignments: Array.isArray(hydrated.assignments) ? hydrated.assignments : [],
  };
}

export async function syncFirestoreUserProgress(
  uid: string,
  patch: {
    progressMap?: Record<string, ExerciseProgress>;
    writingDrafts?: Record<string, WritingDraftEntry>;
    preferredProvider?: ExamProvider;
    uiLanguage?: UiLanguage;
    vocabMastery?: Record<string, VocabMasteryRecord>;
    writingEvaluations?: WritingAiEvaluation[];
    speakingEvaluations?: SpeakingAiFeedback[];
    simulationHistory?: ExamSimulationRecord[];
    assignments?: StudentAssignment[];
  }
): Promise<void> {
  const userPath = `users/${uid}`;
  const userRef = doc(db, 'users', uid);

  const payload: Record<string, unknown> = {
    updatedAt: serverTimestamp(),
  };

  if (patch.progressMap) {
    payload.progressMap = capRecordEntries(patch.progressMap, 600);
  }
  if (patch.writingDrafts) {
    payload.writingDrafts = capRecordEntries(patch.writingDrafts, 200);
  }
  if (patch.preferredProvider) {
    payload.preferredProvider = patch.preferredProvider;
  }
  if (patch.uiLanguage) {
    payload.uiLanguage = patch.uiLanguage;
  }
  if (patch.vocabMastery) {
    payload.vocabMastery = capRecordEntries(patch.vocabMastery, 1000);
  }
  if (patch.writingEvaluations) {
    payload.writingEvaluations = patch.writingEvaluations.slice(0, 30);
  }
  if (patch.speakingEvaluations) {
    payload.speakingEvaluations = patch.speakingEvaluations.slice(0, 30);
  }
  if (patch.simulationHistory) {
    payload.simulationHistory = patch.simulationHistory.slice(0, 40);
  }
  if (patch.assignments) {
    payload.assignments = patch.assignments.slice(0, 50);
  }

  try {
    await updateDoc(userRef, payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, userPath);
  }
}

export async function fetchFirestoreStudentsForDozent(): Promise<StudentSummary[]> {
  const usersPath = 'users';
  try {
    const snapshot = await getDocs(collection(db, usersPath));
    const summaries: StudentSummary[] = [];
    snapshot.forEach((docSnap) => {
      const data = docSnap.data() as FirestoreUserDocumentData;
      if (data.role !== 'dozent' && !isDozentEmail(data.email)) {
        summaries.push(toStudentSummary({ ...data, uid: data.uid || docSnap.id }));
      }
    });
    summaries.sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''));
    return summaries;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, usersPath);
  }
}

export async function fetchFirestoreStudentDetail(uid: string): Promise<StudentRecord | null> {
  const userPath = `users/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'users', uid));
    if (!snap.exists()) return null;
    const data = snap.data() as FirestoreUserDocumentData;
    return toStudentRecord({ ...data, uid: data.uid || snap.id });
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, userPath);
  }
}

export async function updateFirestoreStudentByDozent(
  uid: string,
  patch: {
    fullName?: string;
    targetLevel?: ExamLevel;
    status?: AccountStatus;
    notes?: string;
    progressMap?: Record<string, ExerciseProgress>;
    assignments?: StudentAssignment[];
  }
): Promise<StudentRecord | null> {
  const userPath = `users/${uid}`;
  const userRef = doc(db, 'users', uid);

  const updatePayload: Record<string, unknown> = {
    updatedAt: serverTimestamp(),
  };

  if (typeof patch.fullName === 'string' && patch.fullName.trim().length > 0) {
    updatePayload.name = patch.fullName.trim().slice(0, 120);
  }
  if (patch.targetLevel) {
    updatePayload.targetLevel = patch.targetLevel;
  }
  if (patch.status) {
    updatePayload.status = patch.status;
  }
  if (typeof patch.notes === 'string') {
    updatePayload.notes = patch.notes.slice(0, 4000);
  }
  if (patch.progressMap) {
    updatePayload.progressMap = capRecordEntries(patch.progressMap, 600);
  }
  if (patch.assignments) {
    updatePayload.assignments = patch.assignments.slice(0, 50);
  }

  try {
    await updateDoc(userRef, updatePayload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, userPath);
  }

  return fetchFirestoreStudentDetail(uid);
}

export async function deleteFirestoreStudentByDozent(uid: string): Promise<void> {
  const userPath = `users/${uid}`;
  try {
    await deleteDoc(doc(db, 'users', uid));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, userPath);
  }
}

export async function exportFirestoreStudentsForDozent(): Promise<StudentRecord[]> {
  const usersPath = 'users';
  try {
    const snapshot = await getDocs(collection(db, usersPath));
    const records: StudentRecord[] = [];
    snapshot.forEach((docSnap) => {
      const data = docSnap.data() as FirestoreUserDocumentData;
      if (data.role !== 'dozent' && !isDozentEmail(data.email)) {
        records.push(toStudentRecord({ ...data, uid: data.uid || docSnap.id }));
      }
    });
    return records;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, usersPath);
  }
}
