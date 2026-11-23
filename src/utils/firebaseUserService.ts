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
  evaluateAccountLoginAccess,
  isDozentEmail,
  normalizeAuthEmail,
  normalizeRegistrationPreferences,
  resolveFirebaseUserRole,
  sanitizePhotoUrl,
  sanitizeUserName,
  toStudentRecord,
  toStudentSummary,
  toUserProfile,
  type AuthFlowMode,
  type FirestoreUserDocumentData,
  type RegistrationPreferences,
} from './firebaseAuthHelpers';

export interface HydratedFirebaseSession {
  user: UserProfile;
  isNewAccount: boolean;
  progressMap: Record<string, ExerciseProgress>;
  writingDrafts: Record<string, WritingDraftEntry>;
  vocabMastery: Record<string, VocabMasteryRecord>;
  writingEvaluations: WritingAiEvaluation[];
  speakingEvaluations: SpeakingAiFeedback[];
  simulationHistory: ExamSimulationRecord[];
  assignments: StudentAssignment[];
}

export type AuthApprovalResult =
  | { outcome: 'approved'; session: HydratedFirebaseSession }
  | { outcome: 'pending_new'; email: string; displayName: string }
  | { outcome: 'pending_existing'; email: string; displayName: string }
  | { outcome: 'not_registered'; email: string }
  | { outcome: 'paused'; email: string }
  | { outcome: 'rejected'; email: string };

function capRecordEntries<T>(
  input: Record<string, T> | undefined,
  maxEntries: number
): Record<string, T> {
  if (!input || typeof input !== 'object') return {};
  const entries = Object.entries(input).slice(0, maxEntries);
  return Object.fromEntries(entries);
}

/**
 * Enforces the two-step GoGermany registration & admin confirmation workflow:
 * - `mode: 'register'`: creates a new learner document with `status: 'pending'` (requires Admin approval before login).
 * - `mode: 'login'` / `'session-restore'`: rejects unregistered users (`not_registered`) and unapproved users
 *   (`pending_existing`, `paused`, `rejected`). Only `status: 'active'` (or allowlisted Dozent) may sign in.
 */
export async function authenticateFirestoreUserWithApproval(
  firebaseUser: FirebaseUser,
  options: {
    mode: AuthFlowMode;
    localProgressMap?: Record<string, ExerciseProgress>;
    registrationPrefs?: RegistrationPreferences | null;
  }
): Promise<AuthApprovalResult> {
  const { mode, localProgressMap, registrationPrefs } = options;
  const uid = firebaseUser.uid;
  const userPath = `users/${uid}`;
  const userRef = doc(db, 'users', uid);

  const normalizedPrefs = registrationPrefs
    ? normalizeRegistrationPreferences(registrationPrefs)
    : null;

  const email = normalizeAuthEmail(firebaseUser.email);
  const googleName = sanitizeUserName(firebaseUser.displayName, email);
  const chosenName =
    normalizedPrefs && normalizedPrefs.displayName.length > 0
      ? normalizedPrefs.displayName
      : googleName;
  const photoURL = sanitizePhotoUrl(firebaseUser.photoURL);
  const isDozent = isDozentEmail(email);
  const computedRole = resolveFirebaseUserRole(email);

  let snap;
  try {
    snap = await getDoc(userRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, userPath);
  }

  const existing = snap.exists() ? (snap.data() as FirestoreUserDocumentData) : null;
  const decision = evaluateAccountLoginAccess({
    exists: snap.exists(),
    status: existing?.status,
    isDozent,
    mode,
  });

  if (decision === 'not_registered') {
    return { outcome: 'not_registered', email };
  }

  if (decision === 'pending_approval') {
    return {
      outcome: 'pending_existing',
      email,
      displayName: existing?.name ? sanitizeUserName(existing.name, email) : chosenName,
    };
  }

  if (decision === 'paused') {
    return { outcome: 'paused', email };
  }

  if (decision === 'rejected') {
    return { outcome: 'rejected', email };
  }

  if (decision === 'create_pending') {
    const initialProgress = capRecordEntries(localProgressMap, 600);
    const initialLevel: ExamLevel = normalizedPrefs?.targetLevel ?? 'A1';
    const initialProvider: ExamProvider = normalizedPrefs?.preferredProvider ?? 'telc';
    const initialLang: UiLanguage = normalizedPrefs?.uiLanguage ?? 'de';

    const pendingDoc = {
      uid,
      name: chosenName,
      email,
      photoURL,
      role: 'teilnehmer' as const,
      status: 'pending' as AccountStatus,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      loginCount: 0,
      targetLevel: initialLevel,
      preferredProvider: initialProvider,
      uiLanguage: initialLang,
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
      await setDoc(userRef, pendingDoc);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, userPath);
    }

    return {
      outcome: 'pending_new',
      email,
      displayName: chosenName,
    };
  }

  if (decision === 'create_dozent_active') {
    const initialProgress = capRecordEntries(localProgressMap, 600);
    const newDozentDoc = {
      uid,
      name: chosenName,
      email,
      photoURL,
      role: computedRole,
      status: 'active' as AccountStatus,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      lastLoginAt: serverTimestamp(),
      loginCount: 1,
      targetLevel: (normalizedPrefs?.targetLevel ?? 'C1') as ExamLevel,
      preferredProvider: (normalizedPrefs?.preferredProvider ?? 'telc') as ExamProvider,
      uiLanguage: (normalizedPrefs?.uiLanguage ?? 'de') as UiLanguage,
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
      await setDoc(userRef, newDozentDoc);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, userPath);
    }

    const nowIso = new Date().toISOString();
    const hydratedData: FirestoreUserDocumentData = {
      ...newDozentDoc,
      createdAt: nowIso,
      updatedAt: nowIso,
      lastLoginAt: nowIso,
    };

    return {
      outcome: 'approved',
      session: {
        user: toUserProfile(hydratedData),
        isNewAccount: true,
        progressMap: initialProgress,
        writingDrafts: {},
        vocabMastery: {},
        writingEvaluations: [],
        speakingEvaluations: [],
        simulationHistory: [],
        assignments: [],
      },
    };
  }

  // decision === 'allow' (existing approved active learner OR existing allowlisted Dozent)
  const existingData = existing as FirestoreUserDocumentData;
  const nextLoginCount =
    typeof existingData.loginCount === 'number' && existingData.loginCount >= 0
      ? Math.min(existingData.loginCount + 1, 1000000)
      : 1;

  const resolvedName =
    normalizedPrefs && normalizedPrefs.displayName.length > 0
      ? normalizedPrefs.displayName
      : existingData.name && existingData.name.trim().length > 0
        ? sanitizeUserName(existingData.name, email)
        : googleName;

  const shouldPromoteToDozent =
    isDozent && (existingData.role !== 'dozent' || existingData.status !== 'active');
  const mergedProgress =
    localProgressMap && Object.keys(localProgressMap).length > 0 && !shouldPromoteToDozent
      ? capRecordEntries({ ...(existingData.progressMap ?? {}), ...localProgressMap }, 600)
      : existingData.progressMap ?? {};

  const updatePayload: Record<string, unknown> = shouldPromoteToDozent
    ? {
        role: 'dozent',
        status: 'active',
        name: resolvedName,
        photoURL,
        updatedAt: serverTimestamp(),
        lastLoginAt: serverTimestamp(),
        loginCount: nextLoginCount,
      }
    : {
        name: resolvedName,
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
    ...existingData,
    uid,
    name: resolvedName,
    email: existingData.email || email,
    photoURL,
    role: shouldPromoteToDozent ? 'dozent' : existingData.role,
    status: shouldPromoteToDozent ? 'active' : existingData.status,
    loginCount: nextLoginCount,
    progressMap: mergedProgress,
  };

  return {
    outcome: 'approved',
    session: {
      user: toUserProfile(hydrated),
      isNewAccount: false,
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
    },
  };
}

export async function updateFirestoreOwnProfile(
  uid: string,
  patch: {
    fullName: string;
    targetLevel: ExamLevel;
    preferredProvider: ExamProvider;
    uiLanguage: UiLanguage;
  }
): Promise<void> {
  const userPath = `users/${uid}`;
  const userRef = doc(db, 'users', uid);
  const normalized = normalizeRegistrationPreferences({
    displayName: patch.fullName,
    targetLevel: patch.targetLevel,
    preferredProvider: patch.preferredProvider,
    uiLanguage: patch.uiLanguage,
  });

  const payload: Record<string, unknown> = {
    targetLevel: normalized.targetLevel,
    preferredProvider: normalized.preferredProvider,
    uiLanguage: normalized.uiLanguage,
    updatedAt: serverTimestamp(),
  };
  if (normalized.displayName.length > 0) {
    payload.name = normalized.displayName;
  }

  try {
    await updateDoc(userRef, payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, userPath);
  }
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
    const statusRank: Record<AccountStatus, number> = {
      pending: 0,
      active: 1,
      paused: 2,
      rejected: 3,
    };
    summaries.sort((a, b) => {
      const rankDiff = (statusRank[a.status] ?? 9) - (statusRank[b.status] ?? 9);
      if (rankDiff !== 0) return rankDiff;
      return (b.updatedAt || b.createdAt || '').localeCompare(a.updatedAt || a.createdAt || '');
    });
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
