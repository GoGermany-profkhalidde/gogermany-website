import type {
  AccountStatus,
  LanguageLevelCode,
  StudentRecord,
} from '../types/account';
import type { ExerciseProgress, StudentAssignment } from '../types/exam';
import type { VipStatus } from '../types/vip';
import { shouldTriggerApprovalNotificationOnAdminUpdate } from './approvalNotificationLogic';
import {
  ALL_CEFR_LEVELS,
  isDozentEmail,
  sanitizeAllowedLevels,
} from './firebaseAuthHelpers';
import {
  LIVE_MONITORING_PAUSED_MESSAGE,
  isFirestoreQuotaError,
} from './firestoreQuotaGuard';

/**
 * Strictly allowlisted Firestore `users/{uid}` fields that Prof. Khalid (Dozent)
 * is permitted to update via `updateDoc`.
 * Must stay strictly aligned with `firestore.rules` Action 3 (`isDozent()`).
 * Protected / immutable fields (`uid`, `email`, `role`, `createdAt`, `photoURL`,
 * `lastLoginAt`, `loginCount`, `authMethod`, `welcomeSeen`) are intentionally excluded.
 */
export const DOZENT_EDITABLE_USER_FIELDS = [
  'name',
  'phone',
  'loginIdentifier',
  'studentPin',
  'targetLevel',
  'status',
  'allowedLevels',
  'allowLearningCenter',
  'allowExamCenter',
  'allowGrammarVocab',
  'allowCareerStudio',
  'vipStatus',
  'isApproved',
  'approvalNotificationUnread',
  'approvedAt',
  'notes',
  'progressMap',
  'assignments',
  'updatedAt',
] as const;

export type DozentEditableUserField = (typeof DOZENT_EDITABLE_USER_FIELDS)[number];

const DOZENT_EDITABLE_FIELD_SET = new Set<string>(DOZENT_EDITABLE_USER_FIELDS);

const VALID_ACCOUNT_STATUSES: readonly AccountStatus[] = [
  'pending',
  'active',
  'paused',
  'rejected',
  'deleted',
];

const VALID_VIP_STATUSES: readonly VipStatus[] = [
  'none',
  'pending',
  'approved',
  'rejected',
];

const VALID_UID_REGEX = /^[a-zA-Z0-9_-]{1,128}$/;
const VALID_STUDENT_PIN_REGEX = /^[0-9]{6}$/;

export function isValidFirestoreUserId(uid: unknown): uid is string {
  return typeof uid === 'string' && VALID_UID_REGEX.test(uid.trim());
}

export function normalizeStudentPinInput(raw: string): string {
  return raw.replace(/\D/g, '').slice(0, 6);
}

export function validateStudentPinDraft(raw: string): {
  valid: boolean;
  normalized: string;
  error?: string;
} {
  const trimmed = raw.trim();
  if (trimmed === '') {
    return { valid: true, normalized: '' };
  }
  if (!VALID_STUDENT_PIN_REGEX.test(trimmed)) {
    return {
      valid: false,
      normalized: trimmed,
      error: 'Der Geheimcode (PIN) muss aus genau 6 Ziffern bestehen (z. B. 482910).',
    };
  }
  return { valid: true, normalized: trimmed };
}

export interface DozentStudentPatchInput {
  fullName?: string;
  phone?: string;
  loginIdentifier?: string;
  studentPin?: string;
  targetLevel?: LanguageLevelCode;
  status?: AccountStatus;
  previousStatus?: AccountStatus;
  allowedLevels?: LanguageLevelCode[];
  allowLearningCenter?: boolean;
  allowExamCenter?: boolean;
  allowGrammarVocab?: boolean;
  allowCareerStudio?: boolean;
  vipStatus?: VipStatus;
  approvalNotificationUnread?: boolean;
  notes?: string;
  progressMap?: Record<string, ExerciseProgress>;
  assignments?: StudentAssignment[];
}

export interface AdminStudentEditDraft {
  fullName: string;
  studentPin: string;
  targetLevel: LanguageLevelCode;
  status: AccountStatus;
  allowedLevels: LanguageLevelCode[];
  allowLearningCenter: boolean;
  allowExamCenter: boolean;
  allowGrammarVocab: boolean;
  allowCareerStudio: boolean;
  approvalNotificationUnread: boolean;
  notes: string;
  progressMap: Record<string, ExerciseProgress>;
}

export interface AdminStudentDiffResult {
  patch: DozentStudentPatchInput;
  changedFields: string[];
  hasChanges: boolean;
  validationError?: string;
}

function areLevelsEqual(a: readonly LanguageLevelCode[], b: readonly LanguageLevelCode[]): boolean {
  const normA = sanitizeAllowedLevels(a);
  const normB = sanitizeAllowedLevels(b);
  if (normA.length !== normB.length) return false;
  return normA.every((lvl, idx) => lvl === normB[idx]);
}

function areProgressMapsEqual(
  a: Record<string, ExerciseProgress>,
  b: Record<string, ExerciseProgress>
): boolean {
  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  for (const key of keysA) {
    if (!Object.prototype.hasOwnProperty.call(b, key)) return false;
    const itemA = a[key];
    const itemB = b[key];
    if (!itemA || !itemB) return false;
    if (
      itemA.exerciseId !== itemB.exerciseId ||
      itemA.completed !== itemB.completed ||
      itemA.score !== itemB.score ||
      itemA.maxScore !== itemB.maxScore ||
      itemA.lastUpdated !== itemB.lastUpdated
    ) {
      return false;
    }
  }
  return true;
}

/**
 * Computes a minimal, safe diff patch comparing the lecturer's form draft against
 * the current `StudentRecord`. Only actually edited fields are emitted so untouched
 * or protected fields (`uid`, `email`, `role`, `createdAt`, `progressMap`, etc.)
 * are never needlessly overwritten.
 */
export function buildAdminStudentDiffPatch(
  current: StudentRecord,
  draft: AdminStudentEditDraft
): AdminStudentDiffResult {
  const patch: DozentStudentPatchInput = {};
  const changedFields: string[] = [];

  const cleanDraftName = draft.fullName.trim().replace(/\s+/g, ' ').slice(0, 120);
  const cleanCurrentName = (current.fullName || '').trim().replace(/\s+/g, ' ').slice(0, 120);
  if (cleanDraftName.length === 0) {
    return {
      patch: {},
      changedFields: [],
      hasChanges: false,
      validationError: 'Bitte gib einen gültigen Namen für die Teilnehmerakte ein.',
    };
  }
  if (cleanDraftName !== cleanCurrentName) {
    patch.fullName = cleanDraftName;
    changedFields.push('name');
  }

  const currentPin = current.studentPin ?? '';
  const pinValidation = validateStudentPinDraft(draft.studentPin);
  if (!pinValidation.valid) {
    return {
      patch: {},
      changedFields: [],
      hasChanges: false,
      validationError: pinValidation.error,
    };
  }
  if (pinValidation.normalized && pinValidation.normalized !== currentPin) {
    patch.studentPin = pinValidation.normalized;
    changedFields.push('studentPin');
  }

  if (
    (ALL_CEFR_LEVELS as readonly string[]).includes(draft.targetLevel) &&
    draft.targetLevel !== current.targetLevel
  ) {
    patch.targetLevel = draft.targetLevel;
    changedFields.push('targetLevel');
  }

  const statusChanged = draft.status !== current.status;
  if (statusChanged && VALID_ACCOUNT_STATUSES.includes(draft.status)) {
    patch.status = draft.status;
    patch.previousStatus = current.status;
    changedFields.push('status');
  }

  const isActivating = draft.status === 'active';
  const nextAllowedLevels = isActivating ? sanitizeAllowedLevels(draft.allowedLevels) : [];
  const currentAllowedLevels = sanitizeAllowedLevels(current.allowedLevels ?? []);
  if (!areLevelsEqual(nextAllowedLevels, currentAllowedLevels)) {
    patch.allowedLevels = nextAllowedLevels;
    changedFields.push('allowedLevels');
  }

  const nextLearningCenter = isActivating ? Boolean(draft.allowLearningCenter) : false;
  const currentLearningCenter =
    typeof current.allowLearningCenter === 'boolean'
      ? current.allowLearningCenter
      : current.status === 'active';
  if (nextLearningCenter !== currentLearningCenter) {
    patch.allowLearningCenter = nextLearningCenter;
    changedFields.push('allowLearningCenter');
  }

  const nextExamCenter = isActivating ? Boolean(draft.allowExamCenter) : false;
  const currentExamCenter =
    typeof current.allowExamCenter === 'boolean'
      ? current.allowExamCenter
      : current.status === 'active';
  if (nextExamCenter !== currentExamCenter) {
    patch.allowExamCenter = nextExamCenter;
    changedFields.push('allowExamCenter');
  }

  const nextGrammarVocab = isActivating ? Boolean(draft.allowGrammarVocab) : false;
  const currentGrammarVocab =
    current.allowGrammarVocab === true && current.status === 'active';
  if (nextGrammarVocab !== currentGrammarVocab) {
    patch.allowGrammarVocab = nextGrammarVocab;
    changedFields.push('allowGrammarVocab');
  }

  const nextCareerStudio = isActivating ? Boolean(draft.allowCareerStudio) : false;
  const currentCareerStudio =
    current.allowCareerStudio === true && current.status === 'active';
  if (nextCareerStudio !== currentCareerStudio) {
    patch.allowCareerStudio = nextCareerStudio;
    changedFields.push('allowCareerStudio');
  }

  const currentNotifUnread = current.approvalNotificationUnread === true;
  if (!statusChanged && draft.approvalNotificationUnread !== currentNotifUnread) {
    patch.approvalNotificationUnread = draft.approvalNotificationUnread;
    changedFields.push('approvalNotificationUnread');
  }

  const nextNotes = draft.notes.slice(0, 4000);
  const currentNotes = (current.notes || '').slice(0, 4000);
  if (nextNotes !== currentNotes) {
    patch.notes = nextNotes;
    changedFields.push('notes');
  }

  if (!areProgressMapsEqual(draft.progressMap, current.progressMap ?? {})) {
    patch.progressMap = draft.progressMap;
    changedFields.push('progressMap');
  }

  return {
    patch,
    changedFields,
    hasChanges: changedFields.length > 0,
  };
}

function capRecordEntries<T>(
  input: Record<string, T> | undefined,
  maxEntries: number
): Record<string, T> {
  if (!input || typeof input !== 'object') return {};
  return Object.fromEntries(Object.entries(input).slice(0, maxEntries));
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  if (typeof value !== 'object' || value === null) return false;
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

/**
 * Recursively strips `undefined` (and `NaN`) values from plain objects and arrays
 * before passing payloads to Firestore `setDoc` / `updateDoc`.
 * Preserves non-plain instances such as Firestore `FieldValue` sentinels
 * (`serverTimestamp()`, `deleteField()`, etc.) and `Date` objects untouched.
 */
export function stripUndefinedDeep<T>(value: T): T {
  if (value === null || value === undefined) {
    return value;
  }
  if (Array.isArray(value)) {
    let changed = false;
    const cleaned: unknown[] = [];
    for (const item of value) {
      if (item === undefined || (typeof item === 'number' && Number.isNaN(item))) {
        changed = true;
        continue;
      }
      const nextItem = stripUndefinedDeep(item);
      if (nextItem !== item) changed = true;
      cleaned.push(nextItem);
    }
    return (changed ? cleaned : value) as unknown as T;
  }
  if (isPlainObject(value)) {
    let changed = false;
    const cleaned: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      if (v === undefined || (typeof v === 'number' && Number.isNaN(v))) {
        changed = true;
        continue;
      }
      const nextVal = stripUndefinedDeep(v);
      if (nextVal !== v) changed = true;
      cleaned[k] = nextVal;
    }
    return (changed ? cleaned : value) as T;
  }
  return value;
}

/**
 * Builds the exact Firestore `updateDoc` payload for a lecturer update on `users/{uid}`.
 * Enforces a strict field allowlist so protected or unknown keys (`uid`, `email`, `role`,
 * `createdAt`, `photoURL`, etc.) can never leak into Firestore writes.
 */
export function buildDozentFirestoreUpdatePayload(
  patch: DozentStudentPatchInput,
  options: {
    resolvedPreviousStatus: AccountStatus | null;
    timestampValue: unknown;
  }
): Record<string, unknown> {
  const rawPayload: Record<string, unknown> = {
    updatedAt: options.timestampValue,
  };

  if (typeof patch.fullName === 'string') {
    const cleanName = patch.fullName.trim().replace(/\s+/g, ' ').slice(0, 120);
    if (cleanName.length >= 1) {
      rawPayload.name = cleanName;
    }
  }

  if (typeof patch.phone === 'string') {
    rawPayload.phone = patch.phone.trim().slice(0, 40);
  }

  if (typeof patch.loginIdentifier === 'string') {
    rawPayload.loginIdentifier = patch.loginIdentifier.trim().slice(0, 120);
  }

  if (typeof patch.studentPin === 'string') {
    const cleanPin = patch.studentPin.trim();
    if (VALID_STUDENT_PIN_REGEX.test(cleanPin)) {
      rawPayload.studentPin = cleanPin;
    }
  }

  if (
    typeof patch.targetLevel === 'string' &&
    (ALL_CEFR_LEVELS as readonly string[]).includes(patch.targetLevel)
  ) {
    rawPayload.targetLevel = patch.targetLevel;
  }

  if (
    typeof patch.status === 'string' &&
    VALID_ACCOUNT_STATUSES.includes(patch.status)
  ) {
    rawPayload.status = patch.status;
    if (patch.status === 'active') {
      rawPayload.isApproved = true;
      if (
        shouldTriggerApprovalNotificationOnAdminUpdate({
          previousStatus: options.resolvedPreviousStatus,
          nextStatus: patch.status,
        })
      ) {
        rawPayload.approvalNotificationUnread = true;
        rawPayload.approvedAt = options.timestampValue;
      }
    } else {
      rawPayload.isApproved = false;
      rawPayload.approvalNotificationUnread = false;
    }
  }

  if (typeof patch.approvalNotificationUnread === 'boolean') {
    rawPayload.approvalNotificationUnread = patch.approvalNotificationUnread;
  }

  if (Array.isArray(patch.allowedLevels)) {
    rawPayload.allowedLevels = sanitizeAllowedLevels(patch.allowedLevels);
  }

  if (typeof patch.allowLearningCenter === 'boolean') {
    rawPayload.allowLearningCenter = patch.allowLearningCenter;
  }

  if (typeof patch.allowExamCenter === 'boolean') {
    rawPayload.allowExamCenter = patch.allowExamCenter;
  }

  if (typeof patch.allowGrammarVocab === 'boolean') {
    rawPayload.allowGrammarVocab = patch.allowGrammarVocab;
  }

  if (typeof patch.allowCareerStudio === 'boolean') {
    rawPayload.allowCareerStudio = patch.allowCareerStudio;
  }

  if (
    typeof patch.vipStatus === 'string' &&
    VALID_VIP_STATUSES.includes(patch.vipStatus)
  ) {
    rawPayload.vipStatus = patch.vipStatus;
  }

  if (typeof patch.notes === 'string') {
    rawPayload.notes = patch.notes.slice(0, 4000);
  }

  if (patch.progressMap && typeof patch.progressMap === 'object') {
    rawPayload.progressMap = capRecordEntries(patch.progressMap, 600);
  }

  if (Array.isArray(patch.assignments)) {
    rawPayload.assignments = patch.assignments.slice(0, 50);
  }

  // Final strict allowlist + deep undefined strip — guarantees no protected key or
  // nested `undefined` value (e.g. optional assignment fields) can ever reach Firestore
  const safePayload: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(rawPayload)) {
    if (DOZENT_EDITABLE_FIELD_SET.has(key) && value !== undefined) {
      safePayload[key] = stripUndefinedDeep(value);
    }
  }
  return safePayload;
}

interface ParsedStructuredFirestoreError {
  error?: string;
  operationType?: string;
  path?: string | null;
  authInfo?: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
  };
}

function tryParseStructuredFirestoreError(rawMessage: string): ParsedStructuredFirestoreError | null {
  const trimmed = rawMessage.trim();
  if (!trimmed.startsWith('{') || !trimmed.endsWith('}')) return null;
  try {
    const parsed = JSON.parse(trimmed) as ParsedStructuredFirestoreError;
    if (parsed && typeof parsed === 'object' && ('operationType' in parsed || 'error' in parsed)) {
      return parsed;
    }
  } catch {
    return null;
  }
  return null;
}

/**
 * Formats Firestore and admin errors into clear, understandable German UI messages.
 * Never exposes raw JSON payloads (e.g. `{"error":"Missing or insufficient permissions.",...}`)
 * to Prof. Khalid in the UI.
 */
export function formatAdminFirestoreError(
  error: unknown,
  fallbackMessage = 'Aktion in Firestore konnte nicht gespeichert werden. Bitte versuche es erneut.'
): string {
  if (isFirestoreQuotaError(error)) {
    return LIVE_MONITORING_PAUSED_MESSAGE;
  }

  const rawCode =
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    typeof (error as { code?: unknown }).code === 'string'
      ? (error as { code: string }).code
      : '';

  const rawMessage =
    error instanceof Error
      ? error.message
      : typeof error === 'string'
        ? error
        : '';

  const structured = tryParseStructuredFirestoreError(rawMessage);
  const innerErrorText = structured?.error || rawMessage;
  const combined = `${rawCode} ${innerErrorText}`.toLowerCase();

  if (
    combined.includes('permission-denied') ||
    combined.includes('missing or insufficient permissions') ||
    combined.includes('insufficient permissions')
  ) {
    const email = (structured?.authInfo?.email || '').trim();
    const emailVerified = structured?.authInfo?.emailVerified;

    if (structured?.authInfo && !email) {
      return 'Fehlende Berechtigung: Es ist aktuell keine aktive Admin-Anmeldung vorhanden. Bitte melde dich erneut über Google als prof.khalid.de@gmail.com an.';
    }
    if (email && !isDozentEmail(email)) {
      return `Fehlende Berechtigung: Du bist aktuell als „${email}“ angemeldet. Bitte melde dich mit deinem Dozentenkonto (prof.khalid.de@gmail.com) an.`;
    }
    if (email && emailVerified === false) {
      return 'Fehlende Berechtigung: Deine Admin-E-Mail ist in Firebase nicht verifiziert. Bitte melde dich über „Mit Google anmelden“ als prof.khalid.de@gmail.com neu an.';
    }
    return 'Fehlende Firestore-Berechtigung beim Speichern der Teilnehmerakte. Bitte lade die Seite kurz neu oder melde dich einmal frisch mit prof.khalid.de@gmail.com an. Sollte es bei dieser Akte weiterhin auftreten, prüfe bitte die Firestore-Regeln für Teilnehmer-Updates.';
  }

  if (
    combined.includes('unauthenticated') ||
    combined.includes('auth/user-token-expired') ||
    combined.includes('auth/id-token-expired')
  ) {
    return 'Deine Admin-Sitzung ist abgelaufen. Bitte melde dich erneut als Dozent (prof.khalid.de@gmail.com) an.';
  }

  if (
    combined.includes('unavailable') ||
    combined.includes('offline') ||
    combined.includes('network') ||
    combined.includes('failed to fetch') ||
    combined.includes('deadline-exceeded')
  ) {
    return 'Keine stabile Verbindung zu Cloud Firestore. Bitte prüfe deine Internetverbindung und versuche es erneut.';
  }

  if (combined.includes('not-found') || combined.includes('no document to update')) {
    return 'Diese Teilnehmerakte wurde in Firestore nicht mehr gefunden. Bitte aktualisiere die Teilnehmerliste.';
  }

  if (
    combined.includes('invalid-argument') ||
    combined.includes('unsupported field value') ||
    combined.includes('called with invalid data')
  ) {
    return 'Einige Felder der Teilnehmerakte enthielten ungültige oder unvollständige Werte und konnten nicht gespeichert werden. Bitte prüfe die Eingaben und versuche es erneut.';
  }

  if (structured || rawMessage.trim().startsWith('{')) {
    return fallbackMessage;
  }

  const trimmed = rawMessage.trim();
  if (trimmed.length > 0 && trimmed.length <= 240 && !trimmed.includes('operationType')) {
    return trimmed;
  }

  return fallbackMessage;
}
