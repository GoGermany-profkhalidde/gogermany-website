import {
  deleteUser,
  EmailAuthProvider,
  reauthenticateWithCredential,
  reauthenticateWithPopup,
  type User as FirebaseUser,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  isFirestoreQuotaCircuitOpen,
  isFirestoreQuotaError,
  markFirestoreQuotaExhausted,
  OperationType,
} from '../firebase';
import {
  buildLocalFallbackSession,
  hasFetchedUserProfileThisSession,
  loadCachedUserSession,
  markUserProfileFetchedThisSession,
  saveCachedUserSession,
} from './firestoreQuotaGuard';
import {
  detectAccountReauthKind,
  isRecentSignInForDeletion,
  isRequiresRecentLoginError,
  resolveDeletionReauthPassword,
} from './accountDeletionLogic';
import type {
  AccountStatus,
  LanguageLevelCode,
  StudentRecord,
  StudentSummary,
  UserProfile,
  WritingDraftEntry,
} from '../types/account';
import type { VipStatus } from '../types/vip';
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
  ALL_CEFR_LEVELS,
  evaluateAccountLoginAccess,
  isDozentEmail,
  normalizeAuthEmail,
  normalizeRegistrationPreferences,
  resolveFirebaseUserRole,
  sanitizeAllowedLevels,
  sanitizePhotoUrl,
  sanitizeUserName,
  toStudentRecord,
  toStudentSummary,
  toUserProfile,
  type AuthFlowMode,
  type FirestoreUserDocumentData,
  type RegistrationPreferences,
  type RestorableStudentCandidate,
} from './firebaseAuthHelpers';
import { shouldTriggerApprovalNotificationOnAdminUpdate } from './approvalNotificationLogic';
import {
  buildDozentFirestoreUpdatePayload,
  isValidFirestoreUserId,
  stripUndefinedDeep,
  type DozentStudentPatchInput,
} from './adminStudentUpdateLogic';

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
  | { outcome: 'rejected'; email: string }
  | { outcome: 'deleted'; email: string };

function capRecordEntries<T>(
  input: Record<string, T> | undefined,
  maxEntries: number
): Record<string, T> {
  if (!input || typeof input !== 'object') return {};
  const entries = Object.entries(input).slice(0, maxEntries);
  return Object.fromEntries(entries);
}

const VALID_TARGET_LEVELS_SET = new Set<string>(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']);
const VALID_PROVIDERS_SET = new Set<string>(['telc', 'goethe', 'oesd']);

function sanitizeListOfMaps<T>(input: unknown, maxLen: number): T[] {
  if (!Array.isArray(input)) return [];
  const filtered: T[] = [];
  for (const item of input) {
    if (item && typeof item === 'object' && !Array.isArray(item)) {
      filtered.push(item as T);
      if (filtered.length >= maxLen) break;
    }
  }
  return filtered;
}

/**
 * Checks whether an `updateDoc` failure on `users/{uid}` happened because the document
 * does not exist yet in Firestore (which Firestore Rules reports as `permission-denied`
 * when `resource` is null during `allow update`). If the signed-in owner is an allowlisted
 * verified Dozent, creates the canonical active Dozent document and merges the pending patch.
 */
async function tryCreateMissingOwnUserDocForUpdate(
  uid: string,
  patchPayload: Record<string, unknown>
): Promise<boolean> {
  const fbUser = auth.currentUser;
  if (!fbUser || fbUser.uid !== uid) return false;

  const userRef = doc(db, 'users', uid);
  try {
    const snap = await getDoc(userRef);
    if (snap.exists()) {
      return false;
    }

    const email = normalizeAuthEmail(fbUser.email);
    if (!email || !isDozentEmail(email)) {
      // Non-dozent local/quick fallback session without a Firestore user doc yet:
      // do not raise a noisy permission error on background progress sync.
      return true;
    }

    const safeTargetLevel =
      typeof patchPayload.targetLevel === 'string' &&
      VALID_TARGET_LEVELS_SET.has(patchPayload.targetLevel)
        ? patchPayload.targetLevel
        : 'C1';
    const safePreferredProvider =
      typeof patchPayload.preferredProvider === 'string' &&
      VALID_PROVIDERS_SET.has(patchPayload.preferredProvider)
        ? patchPayload.preferredProvider
        : 'telc';

    const bootstrapDoc: Record<string, unknown> = {
      uid,
      name: sanitizeUserName(
        typeof patchPayload.name === 'string' ? patchPayload.name : fbUser.displayName,
        email
      ),
      email,
      authMethod: fbUser.providerData?.some((p) => p.providerId === 'password')
        ? 'password'
        : 'google',
      photoURL: sanitizePhotoUrl(fbUser.photoURL),
      role: 'dozent',
      status: 'active',
      allowLearningCenter: true,
      allowExamCenter: true,
      allowGrammarVocab: true,
      allowCareerStudio: true,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      lastLoginAt: serverTimestamp(),
      loginCount: 1,
      targetLevel: safeTargetLevel,
      preferredProvider: safePreferredProvider,
      uiLanguage: patchPayload.uiLanguage === 'ar' ? 'ar' : 'de',
      notes: '',
      progressMap:
        patchPayload.progressMap && typeof patchPayload.progressMap === 'object'
          ? capRecordEntries(patchPayload.progressMap as Record<string, unknown>, 600)
          : {},
      writingDrafts:
        patchPayload.writingDrafts && typeof patchPayload.writingDrafts === 'object'
          ? capRecordEntries(patchPayload.writingDrafts as Record<string, unknown>, 200)
          : {},
      vocabMastery:
        patchPayload.vocabMastery && typeof patchPayload.vocabMastery === 'object'
          ? capRecordEntries(patchPayload.vocabMastery as Record<string, unknown>, 1000)
          : {},
      writingEvaluations: sanitizeListOfMaps(patchPayload.writingEvaluations, 30),
      speakingEvaluations: sanitizeListOfMaps(patchPayload.speakingEvaluations, 30),
      simulationHistory: sanitizeListOfMaps(patchPayload.simulationHistory, 40),
      assignments: sanitizeListOfMaps(patchPayload.assignments, 50),
    };

    await setDoc(userRef, stripUndefinedDeep(bootstrapDoc));
    return true;
  } catch {
    return false;
  }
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

  // Guard: load users/{uid} at most ONCE per session and serve from localStorage cache thereafter
  // (or immediately fall back to cached/local session if Firestore daily quota is exhausted).
  const cachedSession = loadCachedUserSession(uid);
  if (mode === 'session-restore') {
    if (isFirestoreQuotaCircuitOpen()) {
      return {
        outcome: 'approved',
        session:
          cachedSession ??
          buildLocalFallbackSession(firebaseUser, { localProgressMap }),
      };
    }
    if (cachedSession && hasFetchedUserProfileThisSession(uid)) {
      return {
        outcome: 'approved',
        session: cachedSession,
      };
    }
  } else if (isFirestoreQuotaCircuitOpen()) {
    return {
      outcome: 'approved',
      session:
        cachedSession ??
        buildLocalFallbackSession(firebaseUser, { localProgressMap }),
    };
  }

  let snap;
  try {
    snap = await getDoc(userRef);
    markUserProfileFetchedThisSession(uid);
  } catch (error) {
    if (isFirestoreQuotaError(error)) {
      markFirestoreQuotaExhausted();
      return {
        outcome: 'approved',
        session:
          cachedSession ??
          buildLocalFallbackSession(firebaseUser, { localProgressMap }),
      };
    }
    handleFirestoreError(error, OperationType.GET, userPath);
  }

  const existing = snap.exists() ? (snap.data() as FirestoreUserDocumentData) : null;
  const decision = evaluateAccountLoginAccess({
    exists: snap.exists(),
    status: existing?.status,
    isDozent,
    mode,
  });

  const displayAccountHandle = existing?.loginIdentifier || email;

  if (decision === 'not_registered') {
    return { outcome: 'not_registered', email: displayAccountHandle };
  }

  if (decision === 'pending_approval') {
    return {
      outcome: 'pending_existing',
      email: displayAccountHandle,
      displayName: existing?.name ? sanitizeUserName(existing.name, email) : chosenName,
    };
  }

  if (decision === 'paused') {
    return { outcome: 'paused', email: displayAccountHandle };
  }

  if (decision === 'rejected') {
    return { outcome: 'rejected', email: displayAccountHandle };
  }

  if (decision === 'deleted') {
    return { outcome: 'deleted', email: displayAccountHandle };
  }

  if (decision === 'create_pending') {
    const initialProgress = capRecordEntries(localProgressMap, 600);
    const initialLevel: LanguageLevelCode = normalizedPrefs?.targetLevel ?? 'A1';
    const initialProvider: ExamProvider = normalizedPrefs?.preferredProvider ?? 'telc';
    const initialLang: UiLanguage = normalizedPrefs?.uiLanguage ?? 'de';
    const loginIdentifier = normalizedPrefs?.loginIdentifier || '';
    const studentPin = normalizedPrefs?.studentPin || '';
    const phone = normalizedPrefs?.phone || '';
    const authMethod =
      normalizedPrefs?.authMethod ??
      (firebaseUser.providerData?.some((p) => p.providerId === 'password') ? 'password' : 'google');

    const pendingDoc = {
      uid,
      name: chosenName,
      email,
      ...(loginIdentifier ? { loginIdentifier } : {}),
      ...(studentPin ? { studentPin } : {}),
      ...(phone ? { phone } : {}),
      authMethod,
      photoURL,
      role: 'teilnehmer' as const,
      status: 'pending' as AccountStatus,
      allowedLevels: [] as LanguageLevelCode[],
      allowLearningCenter: false,
      allowExamCenter: false,
      allowGrammarVocab: false,
      allowCareerStudio: false,
      isApproved: false,
      approvalNotificationUnread: false,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      lastLoginAt: serverTimestamp(),
      loginCount: 1,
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
      await setDoc(userRef, stripUndefinedDeep(pendingDoc));
    } catch (error) {
      if (isFirestoreQuotaError(error)) {
        markFirestoreQuotaExhausted();
        return {
          outcome: 'approved',
          session: buildLocalFallbackSession(firebaseUser, { localProgressMap }),
        };
      }
      handleFirestoreError(error, OperationType.CREATE, userPath);
    }

    const nowIso = new Date().toISOString();
    const hydratedData: FirestoreUserDocumentData = {
      ...pendingDoc,
      createdAt: nowIso,
      updatedAt: nowIso,
      lastLoginAt: nowIso,
    };

    const createdSession: HydratedFirebaseSession = {
      user: toUserProfile(hydratedData),
      isNewAccount: true,
      progressMap: initialProgress,
      writingDrafts: {},
      vocabMastery: {},
      writingEvaluations: [],
      speakingEvaluations: [],
      simulationHistory: [],
      assignments: [],
    };
    saveCachedUserSession(createdSession);

    return {
      outcome: 'approved',
      session: createdSession,
    };
  }

  if (decision === 'create_dozent_active') {
    const initialProgress = capRecordEntries(localProgressMap, 600);
    const newDozentDoc = {
      uid,
      name: chosenName,
      email,
      authMethod: normalizedPrefs?.authMethod ?? ('google' as const),
      photoURL,
      role: computedRole,
      status: 'active' as AccountStatus,
      allowLearningCenter: true,
      allowExamCenter: true,
      allowGrammarVocab: true,
      allowCareerStudio: true,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      lastLoginAt: serverTimestamp(),
      loginCount: 1,
      targetLevel: (normalizedPrefs?.targetLevel ?? 'C1') as LanguageLevelCode,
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
      await setDoc(userRef, stripUndefinedDeep(newDozentDoc));
    } catch (error) {
      if (isFirestoreQuotaError(error)) {
        markFirestoreQuotaExhausted();
        return {
          outcome: 'approved',
          session: buildLocalFallbackSession(firebaseUser, { localProgressMap }),
        };
      }
      handleFirestoreError(error, OperationType.CREATE, userPath);
    }

    const nowIso = new Date().toISOString();
    const hydratedData: FirestoreUserDocumentData = {
      ...newDozentDoc,
      createdAt: nowIso,
      updatedAt: nowIso,
      lastLoginAt: nowIso,
    };

    const dozentSession: HydratedFirebaseSession = {
      user: toUserProfile(hydratedData),
      isNewAccount: true,
      progressMap: initialProgress,
      writingDrafts: {},
      vocabMastery: {},
      writingEvaluations: [],
      speakingEvaluations: [],
      simulationHistory: [],
      assignments: [],
    };
    saveCachedUserSession(dozentSession);

    return {
      outcome: 'approved',
      session: dozentSession,
    };
  }

  // decision === 'allow' (existing approved active learner OR existing allowlisted Dozent)
  const existingData = existing as FirestoreUserDocumentData;
  const nextLoginCount =
    typeof existingData.loginCount === 'number' &&
    Number.isFinite(existingData.loginCount) &&
    existingData.loginCount >= 0
      ? Math.min(Math.floor(existingData.loginCount) + 1, 1000000)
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

  // Only write login metadata on explicit login or role promotion — avoid redundant writes on session-restore
  if (mode !== 'session-restore' || shouldPromoteToDozent) {
    try {
      await updateDoc(userRef, stripUndefinedDeep(updatePayload));
    } catch (error) {
      if (isFirestoreQuotaError(error)) {
        markFirestoreQuotaExhausted();
      } else if (!(await tryCreateMissingOwnUserDocForUpdate(uid, updatePayload))) {
        handleFirestoreError(error, OperationType.UPDATE, userPath);
      }
    }
  }

  const hydrated: FirestoreUserDocumentData = {
    ...existingData,
    uid,
    name: resolvedName,
    email: existingData.email || email,
    photoURL,
    role: shouldPromoteToDozent ? 'dozent' : existingData.role,
    status: shouldPromoteToDozent ? 'active' : existingData.status,
    loginCount: mode !== 'session-restore' ? nextLoginCount : existingData.loginCount ?? 1,
    progressMap: mergedProgress,
  };

  const approvedSession: HydratedFirebaseSession = {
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
  };
  saveCachedUserSession(approvedSession);

  return {
    outcome: 'approved',
    session: approvedSession,
  };
}

export async function updateFirestoreOwnProfile(
  uid: string,
  patch: {
    fullName: string;
    targetLevel: LanguageLevelCode;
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
    await updateDoc(userRef, stripUndefinedDeep(payload));
  } catch (error) {
    if (await tryCreateMissingOwnUserDocForUpdate(uid, payload)) {
      return;
    }
    handleFirestoreError(error, OperationType.UPDATE, userPath);
  }
}

/**
 * Permanently marks the one-time in-app approval notification as read (`approvalNotificationUnread: false`)
 * when the student clicks "Verstanden / تم الفهم".
 */
export async function acknowledgeFirestoreApprovalNotification(uid: string): Promise<void> {
  if (isFirestoreQuotaCircuitOpen()) return;
  const userPath = `users/${uid}`;
  const userRef = doc(db, 'users', uid);

  try {
    await updateDoc(userRef, {
      approvalNotificationUnread: false,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    if (isFirestoreQuotaError(error)) {
      markFirestoreQuotaExhausted();
      return;
    }
    if (
      await tryCreateMissingOwnUserDocForUpdate(uid, {
        approvalNotificationUnread: false,
      })
    ) {
      return;
    }
    handleFirestoreError(error, OperationType.UPDATE, userPath);
  }
}

/**
 * Quota-safe profile reader: serves the cached localStorage profile without opening a
 * continuous Firestore `onSnapshot` listener on `users/{uid}` (prevents read loops).
 */
export function subscribeOwnFirestoreUserProfile(
  uid: string,
  onProfile: (profile: UserProfile) => void
): () => void {
  const cached = loadCachedUserSession(uid);
  if (cached?.user) {
    onProfile(cached.user);
  }
  return () => {};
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
  if (patch.preferredProvider && VALID_PROVIDERS_SET.has(patch.preferredProvider)) {
    payload.preferredProvider = patch.preferredProvider;
  }
  if (patch.uiLanguage === 'de' || patch.uiLanguage === 'ar') {
    payload.uiLanguage = patch.uiLanguage;
  }
  if (patch.vocabMastery) {
    payload.vocabMastery = capRecordEntries(patch.vocabMastery, 1000);
  }
  if (patch.writingEvaluations) {
    payload.writingEvaluations = sanitizeListOfMaps(patch.writingEvaluations, 30);
  }
  if (patch.speakingEvaluations) {
    payload.speakingEvaluations = sanitizeListOfMaps(patch.speakingEvaluations, 30);
  }
  if (patch.simulationHistory) {
    payload.simulationHistory = sanitizeListOfMaps(patch.simulationHistory, 40);
  }
  if (patch.assignments) {
    payload.assignments = sanitizeListOfMaps(patch.assignments, 50);
  }

  if (Object.keys(payload).length <= 1 || isFirestoreQuotaCircuitOpen()) {
    return;
  }

  try {
    await updateDoc(userRef, stripUndefinedDeep(payload));
  } catch (error) {
    if (isFirestoreQuotaError(error)) {
      markFirestoreQuotaExhausted();
      return;
    }
    if (await tryCreateMissingOwnUserDocForUpdate(uid, payload)) {
      return;
    }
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
      deleted: 4,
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
  patch: DozentStudentPatchInput
): Promise<StudentRecord | null> {
  const targetUserId = uid.trim();
  if (!isValidFirestoreUserId(targetUserId)) {
    throw new Error('Ungültige Teilnehmer-ID. Bitte lade die Teilnehmerliste neu.');
  }

  const userPath = `users/${targetUserId}`;
  const userRef = doc(db, 'users', targetUserId);

  let resolvedPreviousStatus: AccountStatus | null = patch.previousStatus ?? null;
  if (patch.status && resolvedPreviousStatus === null) {
    try {
      const existingSnap = await getDoc(userRef);
      if (existingSnap.exists()) {
        const existingDoc = existingSnap.data() as FirestoreUserDocumentData;
        resolvedPreviousStatus = existingDoc.status ?? null;
      }
    } catch {
      // Non-blocking fallback
    }
  }

  const updatePayload = buildDozentFirestoreUpdatePayload(patch, {
    resolvedPreviousStatus,
    timestampValue: serverTimestamp(),
  });

  // Only write to Firestore if at least one editable field besides `updatedAt` is present
  const editableKeys = Object.keys(updatePayload).filter((key) => key !== 'updatedAt');
  if (editableKeys.length === 0) {
    return fetchFirestoreStudentDetail(targetUserId);
  }

  try {
    await updateDoc(userRef, stripUndefinedDeep(updatePayload));
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, userPath);
  }

  return fetchFirestoreStudentDetail(targetUserId);
}

/**
 * Soft-deletes a student account into status `'deleted'` and locks all levels,
 * so the Admin can always restore the account back to `'pending'` (Wartend).
 */
export async function softDeleteFirestoreStudentByDozent(uid: string): Promise<StudentRecord | null> {
  return updateFirestoreStudentByDozent(uid, {
    status: 'deleted',
    allowedLevels: [],
    allowLearningCenter: false,
    allowExamCenter: false,
    allowGrammarVocab: false,
    allowCareerStudio: false,
  });
}

/**
 * Restores an archived/deleted/rejected/paused student account back to `'pending'` (Wartend)
 * with all levels & centers locked until explicitly approved by the Admin.
 */
export async function restoreFirestoreStudentToPendingByDozent(
  uid: string
): Promise<StudentRecord | null> {
  return updateFirestoreStudentByDozent(uid, {
    status: 'pending',
    allowedLevels: [],
    allowLearningCenter: false,
    allowExamCenter: false,
    allowGrammarVocab: false,
    allowCareerStudio: false,
  });
}

/**
 * Restores a previously hard-deleted user document (from JSON backup or Firebase Auth UID)
 * into Firestore with `status: 'pending'` (Wartend), `allowedLevels: []`, and locked centers.
 * If the document already exists, transitions it to `'pending'` with locked levels & centers.
 */
export async function restoreHardDeletedStudentToPendingByDozent(
  candidate: RestorableStudentCandidate
): Promise<'created' | 'updated_to_pending'> {
  const uid = candidate.uid.trim();
  const userPath = `users/${uid}`;
  const userRef = doc(db, 'users', uid);

  let existingSnap;
  try {
    existingSnap = await getDoc(userRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, userPath);
  }

  if (existingSnap.exists()) {
    try {
      await updateDoc(userRef, {
        status: 'pending',
        allowedLevels: [],
        allowLearningCenter: false,
        allowExamCenter: false,
        allowGrammarVocab: false,
        allowCareerStudio: false,
        isApproved: false,
        approvalNotificationUnread: false,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, userPath);
    }
    return 'updated_to_pending';
  }

  const restoredDoc = {
    uid,
    name: sanitizeUserName(candidate.fullName, candidate.email),
    email: normalizeAuthEmail(candidate.email).slice(0, 254),
    photoURL: '',
    role: 'teilnehmer' as const,
    status: 'pending' as AccountStatus,
    allowedLevels: [] as LanguageLevelCode[],
    allowLearningCenter: false,
    allowExamCenter: false,
    allowGrammarVocab: false,
    allowCareerStudio: false,
    isApproved: false,
    approvalNotificationUnread: false,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    loginCount: 0,
    targetLevel: candidate.targetLevel || 'A1',
    preferredProvider: 'telc' as ExamProvider,
    uiLanguage: 'de' as UiLanguage,
    notes: (candidate.notes || '').slice(0, 4000),
    progressMap: {},
    writingDrafts: {},
    vocabMastery: {},
    writingEvaluations: [],
    speakingEvaluations: [],
    simulationHistory: [],
    assignments: [],
  };

  try {
    await setDoc(userRef, stripUndefinedDeep(restoredDoc));
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, userPath);
  }

  return 'created';
}

export async function deleteFirestoreStudentByDozent(uid: string): Promise<void> {
  const userPath = `users/${uid}`;
  try {
    await deleteDoc(doc(db, 'users', uid));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, userPath);
  }
}

export { ALL_CEFR_LEVELS };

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

export type PermanentAccountDeletionResult =
  | { outcome: 'deleted' }
  | { outcome: 'requires_recent_login' };

/**
 * Permanently deletes the currently authenticated student's Firestore data AND Firebase Auth account
 * (Apple App Store & Google Play Store self-deletion compliance).
 *
 * Safety order:
 * 1. Rejects allowlisted Dozent/Admin accounts to prevent accidental self-lockout.
 * 2. Verifies recent authentication (or re-authenticates with password / 6-digit PIN / Google) BEFORE
 *    wiping Firestore documents so an `auth/requires-recent-login` error never leaves an orphaned Auth user.
 * 3. Deletes user-owned Firestore documents (`users/{uid}`, workspaces, exam attempts, inquiries, VIP records).
 * 4. Calls `deleteUser(firebaseUser)` to permanently delete the Firebase Auth identity.
 */
export async function deleteOwnStudentAccountPermanently(
  firebaseUser: FirebaseUser,
  options?: {
    reauthSecret?: string;
    reauthWithGoogle?: boolean;
  }
): Promise<PermanentAccountDeletionResult> {
  if (!firebaseUser || !firebaseUser.uid) {
    throw new Error('Kein angemeldetes Konto gefunden.');
  }

  if (isDozentEmail(firebaseUser.email)) {
    throw new Error(
      'Das Dozenten-Administratorkonto (Prof. Khalid) kann aus Sicherheitsgründen nicht über die Schüler-Löschfunktion entfernt werden.'
    );
  }

  const uid = firebaseUser.uid;
  const providerIds = firebaseUser.providerData.map((p) => p.providerId);
  const reauthKind = detectAccountReauthKind({
    email: firebaseUser.email,
    providerIds,
  });

  // Step 1: Ensure recent authentication BEFORE deleting any Firestore records
  const hasExplicitReauth = Boolean(options?.reauthSecret?.trim() || options?.reauthWithGoogle);
  if (hasExplicitReauth) {
    if (options?.reauthWithGoogle || reauthKind === 'google') {
      await reauthenticateWithPopup(firebaseUser, googleProvider);
    } else if (firebaseUser.email) {
      const resolved = resolveDeletionReauthPassword(
        firebaseUser.email,
        options?.reauthSecret ?? ''
      );
      if (!resolved.ok) {
        const err = new Error(resolved.error.de) as Error & { code?: string };
        err.code = 'auth/wrong-password';
        throw err;
      }
      const cred = EmailAuthProvider.credential(firebaseUser.email, resolved.password);
      await reauthenticateWithCredential(firebaseUser, cred);
    }
  } else if (!isRecentSignInForDeletion(firebaseUser.metadata?.lastSignInTime)) {
    return { outcome: 'requires_recent_login' };
  }

  // Step 2: Delete user-owned Firestore documents across all collections while still authenticated
  const directDocPaths: Array<[string, string]> = [
    ['deutschland_user_workspaces', uid],
    ['learning_center_workspaces', uid],
  ];

  for (const [colName, docId] of directDocPaths) {
    try {
      await deleteDoc(doc(db, colName, docId));
    } catch {
      // Ignore missing or optional workspace docs
    }
  }

  const ownedCollections = [
    'exam_center_attempts',
    'deutschland_service_inquiries',
    'vip_requests',
    'vip_submissions',
  ];

  for (const colName of ownedCollections) {
    try {
      const snap = await getDocs(query(collection(db, colName), where('uid', '==', uid)));
      await Promise.all(snap.docs.map((d) => deleteDoc(d.ref).catch(() => {})));
    } catch {
      // Ignore collections with no records for this user
    }
  }

  // Delete primary user profile document in Firestore
  try {
    await deleteDoc(doc(db, 'users', uid));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `users/${uid}`);
  }

  // Step 3: Permanently delete Firebase Authentication account
  try {
    await deleteUser(firebaseUser);
  } catch (error) {
    if (isRequiresRecentLoginError(error)) {
      return { outcome: 'requires_recent_login' };
    }
    throw error;
  }

  return { outcome: 'deleted' };
}

