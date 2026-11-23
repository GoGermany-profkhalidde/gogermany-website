import type { StudentRecord, StudentSummary, UserProfile } from '../types/account';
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

export type FirebaseUserRole = 'teilnehmer' | 'dozent';

/**
 * Liste erlaubter Dozenten-E-Mail-Adressen.
 * WICHTIG: Muss mit `isDozent()` in `firestore.rules` synchron gehalten werden!
 * Ersetze oder ergänze hier (und in `firestore.rules`) weitere Dozenten-Adressen.
 */
export const ALLOWED_DOZENT_EMAILS: readonly string[] = [
  'prof.khalid.de@gmail.com',
  'khalid@example.com',
];

export function normalizeAuthEmail(email?: string | null): string {
  return (email || '').trim().toLowerCase();
}

export function isDozentEmail(email?: string | null): boolean {
  const normalized = normalizeAuthEmail(email);
  if (!normalized) return false;
  return ALLOWED_DOZENT_EMAILS.includes(normalized);
}

export function resolveFirebaseUserRole(email?: string | null): FirebaseUserRole {
  return isDozentEmail(email) ? 'dozent' : 'teilnehmer';
}

export function sanitizeUserName(name?: string | null, email?: string | null): string {
  const cleaned = (name || '').trim().replace(/\s+/g, ' ');
  if (cleaned.length >= 1) {
    return cleaned.slice(0, 120);
  }
  const emailPrefix = normalizeAuthEmail(email).split('@')[0] || 'GoGermany Teilnehmer';
  return emailPrefix.slice(0, 120);
}

export function sanitizePhotoUrl(photoURL?: string | null): string {
  const trimmed = (photoURL || '').trim();
  if (!trimmed) return '';
  if (/^https:\/\/.+/i.test(trimmed) && trimmed.length <= 1024) {
    return trimmed;
  }
  return '';
}

export interface RegistrationPreferences {
  displayName?: string;
  targetLevel?: ExamLevel;
  preferredProvider?: ExamProvider;
  uiLanguage?: UiLanguage;
}

export interface NormalizedRegistrationPreferences {
  displayName: string;
  targetLevel: ExamLevel;
  preferredProvider: ExamProvider;
  uiLanguage: UiLanguage;
}

const VALID_TARGET_LEVELS: readonly ExamLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1'];
const VALID_PROVIDERS: readonly ExamProvider[] = ['telc', 'goethe', 'oesd'];

/**
 * Validates and bounds registration form inputs to match `firebase-blueprint.json`
 * (`User.name` maxLength 120, `targetLevel`, `preferredProvider`, `uiLanguage` enums).
 */
export function normalizeRegistrationPreferences(
  input?: RegistrationPreferences | null
): NormalizedRegistrationPreferences {
  const rawName = typeof input?.displayName === 'string' ? input.displayName : '';
  const displayName = rawName.trim().replace(/\s+/g, ' ').slice(0, 120);
  const targetLevel: ExamLevel =
    input?.targetLevel && VALID_TARGET_LEVELS.includes(input.targetLevel)
      ? input.targetLevel
      : 'A1';
  const preferredProvider: ExamProvider =
    input?.preferredProvider && VALID_PROVIDERS.includes(input.preferredProvider)
      ? input.preferredProvider
      : 'telc';
  const uiLanguage: UiLanguage = input?.uiLanguage === 'ar' ? 'ar' : 'de';

  return {
    displayName,
    targetLevel,
    preferredProvider,
    uiLanguage,
  };
}

export function getUserInitials(name?: string | null): string {
  const parts = (name || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'GG';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export interface MappedAuthError {
  code: string;
  message: string;
  shouldFallbackToRedirect: boolean;
  unauthorizedDomain?: string;
}

export function mapFirebaseAuthError(
  error: unknown,
  currentHostname?: string
): MappedAuthError {
  const code =
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    typeof (error as { code?: unknown }).code === 'string'
      ? (error as { code: string }).code
      : 'auth/unknown';

  switch (code) {
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return {
        code,
        message: 'Anmeldung abgebrochen.',
        shouldFallbackToRedirect: false,
      };
    case 'auth/popup-blocked':
      return {
        code,
        message:
          'Popup wurde blockiert, bitte erlaube Popups. Du wirst direkt zur Google-Anmeldung weitergeleitet...',
        shouldFallbackToRedirect: true,
      };
    case 'auth/network-request-failed':
      return {
        code,
        message:
          'Netzwerkfehler bei der Google-Anmeldung. Bitte prüfe deine Internetverbindung.',
        shouldFallbackToRedirect: false,
      };
    case 'auth/unauthorized-domain': {
      const resolvedHostname = (
        currentHostname ??
        (typeof window !== 'undefined' ? window.location.hostname : '')
      ).trim();
      return {
        code,
        message: resolvedHostname
          ? `Die Domain „${resolvedHostname}“ ist in Firebase Authentication noch nicht als autorisierte Domain freigegeben.`
          : 'Diese Domain ist in Firebase Authentication noch nicht als autorisierte Domain freigegeben.',
        shouldFallbackToRedirect: false,
        unauthorizedDomain: resolvedHostname || undefined,
      };
    }
    case 'auth/operation-not-allowed':
      return {
        code,
        message:
          'Google-Anmeldung ist in der Firebase Console noch nicht aktiviert.',
        shouldFallbackToRedirect: false,
      };
    case 'auth/account-exists-with-different-credential':
      return {
        code,
        message:
          'Für diese E-Mail-Adresse existiert bereits ein Konto mit einer anderen Anmeldemethode.',
        shouldFallbackToRedirect: false,
      };
    case 'auth/user-disabled':
      return {
        code,
        message:
          'Dieses Konto wurde deaktiviert. Bitte wende dich an Prof. Khalid.',
        shouldFallbackToRedirect: false,
      };
    default:
      return {
        code,
        message:
          'Die Anmeldung mit Google konnte nicht abgeschlossen werden. Bitte versuche es erneut.',
        shouldFallbackToRedirect: false,
      };
  }
}

export interface FirestoreUserDocumentData {
  uid: string;
  name: string;
  email: string;
  photoURL: string;
  role: FirebaseUserRole;
  createdAt?: { toDate?: () => Date } | string | null;
  updatedAt?: { toDate?: () => Date } | string | null;
  lastLoginAt?: { toDate?: () => Date } | string | null;
  loginCount?: number;
  targetLevel?: ExamLevel;
  preferredProvider?: ExamProvider;
  uiLanguage?: UiLanguage;
  status?: 'active' | 'paused';
  notes?: string;
  progressMap?: Record<string, ExerciseProgress>;
  writingDrafts?: Record<string, { exerciseId: string; text: string; updatedAt: string }>;
  vocabMastery?: Record<string, VocabMasteryRecord>;
  writingEvaluations?: WritingAiEvaluation[];
  speakingEvaluations?: SpeakingAiFeedback[];
  simulationHistory?: ExamSimulationRecord[];
  assignments?: StudentAssignment[];
}

export function timestampToIso(value: unknown, fallbackIso = new Date().toISOString()): string {
  if (typeof value === 'string' && value.length > 0) {
    return value;
  }
  if (
    typeof value === 'object' &&
    value !== null &&
    'toDate' in value &&
    typeof (value as { toDate?: unknown }).toDate === 'function'
  ) {
    try {
      return (value as { toDate: () => Date }).toDate().toISOString();
    } catch {
      return fallbackIso;
    }
  }
  return fallbackIso;
}

export function toUserProfile(docData: FirestoreUserDocumentData): UserProfile {
  const firebaseRole: FirebaseUserRole =
    docData.role === 'dozent' || isDozentEmail(docData.email) ? 'dozent' : 'teilnehmer';
  const nowIso = new Date().toISOString();
  return {
    id: docData.uid,
    fullName: sanitizeUserName(docData.name, docData.email),
    email: normalizeAuthEmail(docData.email),
    photoURL: sanitizePhotoUrl(docData.photoURL),
    firebaseRole,
    role: firebaseRole === 'dozent' ? 'admin' : 'student',
    targetLevel: docData.targetLevel || (firebaseRole === 'dozent' ? 'C1' : 'A1'),
    preferredProvider: docData.preferredProvider || 'telc',
    uiLanguage: docData.uiLanguage || 'de',
    status: docData.status === 'paused' ? 'paused' : 'active',
    createdAt: timestampToIso(docData.createdAt, nowIso),
    updatedAt: timestampToIso(docData.updatedAt, nowIso),
    lastLoginAt: docData.lastLoginAt
      ? timestampToIso(docData.lastLoginAt, nowIso)
      : undefined,
    loginCount: typeof docData.loginCount === 'number' ? docData.loginCount : 1,
  };
}

export function toStudentRecord(docData: FirestoreUserDocumentData): StudentRecord {
  const profile = toUserProfile(docData);
  return {
    ...profile,
    role: 'student',
    notes: typeof docData.notes === 'string' ? docData.notes : '',
    progressMap:
      docData.progressMap && typeof docData.progressMap === 'object'
        ? docData.progressMap
        : {},
    writingDrafts:
      docData.writingDrafts && typeof docData.writingDrafts === 'object'
        ? docData.writingDrafts
        : {},
    vocabMastery:
      docData.vocabMastery && typeof docData.vocabMastery === 'object'
        ? docData.vocabMastery
        : {},
    writingEvaluations: Array.isArray(docData.writingEvaluations)
      ? docData.writingEvaluations
      : [],
    speakingEvaluations: Array.isArray(docData.speakingEvaluations)
      ? docData.speakingEvaluations
      : [],
    simulationHistory: Array.isArray(docData.simulationHistory)
      ? docData.simulationHistory
      : [],
    assignments: Array.isArray(docData.assignments) ? docData.assignments : [],
  };
}

export function toStudentSummary(docData: FirestoreUserDocumentData): StudentSummary {
  const record = toStudentRecord(docData);
  const entries = Object.values(record.progressMap);
  const completed = entries.filter((p) => p.completed);
  const percentages = completed
    .filter((p) => p.maxScore > 0)
    .map((p) => Math.round((p.score / p.maxScore) * 100));
  const averagePercentage =
    percentages.length > 0
      ? Math.round(percentages.reduce((a, b) => a + b, 0) / percentages.length)
      : 0;

  return {
    id: record.id,
    fullName: record.fullName,
    email: record.email,
    photoURL: record.photoURL,
    firebaseRole: record.firebaseRole,
    targetLevel: record.targetLevel,
    preferredProvider: record.preferredProvider ?? 'telc',
    uiLanguage: record.uiLanguage ?? 'de',
    role: 'student',
    status: record.status,
    notes: record.notes,
    createdAt: record.createdAt,
    updatedAt: record.updatedAt,
    lastLoginAt: record.lastLoginAt,
    loginCount: record.loginCount ?? 1,
    completedCount: completed.length,
    averagePercentage,
    draftCount: Object.keys(record.writingDrafts).length,
    simulationCount: (record.simulationHistory ?? []).length,
    openAssignmentsCount: (record.assignments ?? []).filter((a) => a.status !== 'completed')
      .length,
  };
}
