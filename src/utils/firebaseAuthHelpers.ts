import type {
  AccountStatus,
  LanguageLevelCode,
  StudentRecord,
  StudentSummary,
  UserProfile,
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
import type { VipStatus } from '../types/vip';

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
  if (!trimmed || /[\r\n]/.test(trimmed)) return '';
  if (/^https:\/\/.+/i.test(trimmed) && trimmed.length <= 1024) {
    return trimmed.replace(/^https:\/\//i, 'https://');
  }
  return '';
}

export interface RegistrationPreferences {
  displayName?: string;
  targetLevel?: LanguageLevelCode;
  preferredProvider?: ExamProvider;
  uiLanguage?: UiLanguage;
  loginIdentifier?: string;
  studentPin?: string;
  phone?: string;
  authMethod?: 'password' | 'google';
}

export interface NormalizedRegistrationPreferences {
  displayName: string;
  targetLevel: LanguageLevelCode;
  preferredProvider: ExamProvider;
  uiLanguage: UiLanguage;
  loginIdentifier: string;
  studentPin: string;
  phone: string;
  authMethod: 'password' | 'google';
}

const VALID_TARGET_LEVELS: readonly LanguageLevelCode[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const VALID_PROVIDERS: readonly ExamProvider[] = ['telc', 'goethe', 'oesd'];

/**
 * Validates and bounds registration form inputs to match `firebase-blueprint.json`
 * (`User.name` maxLength 120, `loginIdentifier` maxLength 120, `phone` maxLength 40,
 * `targetLevel` A1–C2, `preferredProvider`, `uiLanguage` enums).
 */
export function normalizeRegistrationPreferences(
  input?: RegistrationPreferences | null
): NormalizedRegistrationPreferences {
  const rawName = typeof input?.displayName === 'string' ? input.displayName : '';
  const displayName = rawName.trim().replace(/\s+/g, ' ').slice(0, 120);
  const targetLevel: LanguageLevelCode =
    input?.targetLevel && VALID_TARGET_LEVELS.includes(input.targetLevel)
      ? input.targetLevel
      : 'A1';
  const preferredProvider: ExamProvider =
    input?.preferredProvider && VALID_PROVIDERS.includes(input.preferredProvider)
      ? input.preferredProvider
      : 'telc';
  const uiLanguage: UiLanguage = input?.uiLanguage === 'ar' ? 'ar' : 'de';
  const loginIdentifier =
    typeof input?.loginIdentifier === 'string'
      ? input.loginIdentifier.trim().replace(/\s+/g, ' ').slice(0, 120)
      : '';
  const rawPin = typeof input?.studentPin === 'string' ? input.studentPin.trim() : '';
  const studentPin = /^[0-9]{6}$/.test(rawPin) ? rawPin : '';
  const phone =
    typeof input?.phone === 'string'
      ? input.phone.trim().replace(/\s+/g, ' ').slice(0, 40)
      : '';
  const authMethod: 'password' | 'google' =
    input?.authMethod === 'password' ? 'password' : 'google';

  return {
    displayName,
    targetLevel,
    preferredProvider,
    uiLanguage,
    loginIdentifier,
    studentPin,
    phone,
    authMethod,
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
  canOfferManualRedirect: boolean;
  unauthorizedDomain?: string;
}

function extractFirebaseAuthErrorCode(error: unknown): string {
  if (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    typeof (error as { code?: unknown }).code === 'string' &&
    (error as { code: string }).code.trim().length > 0
  ) {
    return (error as { code: string }).code.trim();
  }
  const rawMessage =
    error instanceof Error
      ? error.message
      : typeof error === 'string'
        ? error
        : '';
  const match = rawMessage.match(/auth\/[a-z0-9-]+/i);
  if (match) {
    return match[0].toLowerCase();
  }
  return 'auth/unknown';
}

export function mapFirebaseAuthError(
  error: unknown,
  currentHostname?: string
): MappedAuthError {
  const code = extractFirebaseAuthErrorCode(error);

  switch (code) {
    case 'auth/popup-closed-by-user':
      return {
        code,
        message: 'Anmeldung abgebrochen – das Google-Fenster wurde geschlossen.',
        shouldFallbackToRedirect: false,
        canOfferManualRedirect: true,
      };
    case 'auth/cancelled-popup-request':
      return {
        code,
        message: 'Anmeldung abgebrochen – ein vorheriges Google-Popup war noch offen.',
        shouldFallbackToRedirect: false,
        canOfferManualRedirect: true,
      };
    case 'auth/popup-blocked':
      return {
        code,
        message:
          'Popup wurde vom Browser blockiert. Du wirst direkt zur Google-Anmeldung weitergeleitet...',
        shouldFallbackToRedirect: true,
        canOfferManualRedirect: true,
      };
    case 'auth/operation-not-supported-in-this-environment':
    case 'auth/web-storage-unsupported':
      return {
        code,
        message:
          'Dein Browser unterstützt das Google-Popup hier nicht direkt. Weiterleitung zur Google-Anmeldung wird gestartet...',
        shouldFallbackToRedirect: true,
        canOfferManualRedirect: true,
      };
    case 'auth/internal-error':
      return {
        code,
        message:
          'Das Google-Popup wurde vom Browser eingeschränkt. Weiterleitung zur Google-Anmeldung wird versucht...',
        shouldFallbackToRedirect: true,
        canOfferManualRedirect: true,
      };
    case 'auth/network-request-failed':
      return {
        code,
        message:
          'Netzwerkfehler bei der Google-Anmeldung. Bitte prüfe deine Internetverbindung.',
        shouldFallbackToRedirect: false,
        canOfferManualRedirect: true,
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
          : 'Diese Domain (z. B. gogermany.club) ist in Firebase Authentication noch nicht als autorisierte Domain freigegeben.',
        shouldFallbackToRedirect: false,
        canOfferManualRedirect: false,
        unauthorizedDomain: resolvedHostname || undefined,
      };
    }
    case 'auth/operation-not-allowed':
      return {
        code,
        message:
          'Google-Anmeldung ist in der Firebase Console noch nicht aktiviert.',
        shouldFallbackToRedirect: false,
        canOfferManualRedirect: false,
      };
    case 'auth/account-exists-with-different-credential':
      return {
        code,
        message:
          'Für diese E-Mail-Adresse existiert bereits ein Konto mit einer anderen Anmeldemethode.',
        shouldFallbackToRedirect: false,
        canOfferManualRedirect: false,
      };
    case 'auth/user-disabled':
      return {
        code,
        message:
          'Dieses Konto wurde deaktiviert. Bitte wende dich an Prof. Khalid.',
        shouldFallbackToRedirect: false,
        canOfferManualRedirect: false,
      };
    case 'auth/too-many-requests':
      return {
        code,
        message:
          'Zu viele Anmeldeversuche in kurzer Zeit. Bitte warte kurz und versuche es erneut.',
        shouldFallbackToRedirect: false,
        canOfferManualRedirect: false,
      };
    case 'auth/invalid-api-key':
    case 'auth/app-not-authorized':
    case 'auth/auth-domain-config-required':
      return {
        code,
        message:
          'Die Firebase-Konfiguration für Google-Login ist unvollständig oder ungültig.',
        shouldFallbackToRedirect: false,
        canOfferManualRedirect: false,
      };
    default:
      return {
        code,
        message:
          'Die Anmeldung mit Google konnte nicht abgeschlossen werden. Bitte versuche es erneut oder nutze die direkte Weiterleitung.',
        shouldFallbackToRedirect: false,
        canOfferManualRedirect: true,
      };
  }
}

export type AuthFlowMode = 'register' | 'login' | 'session-restore';

export type AccountAccessDecision =
  | 'allow'
  | 'create_dozent_active'
  | 'create_pending'
  | 'pending_approval'
  | 'not_registered'
  | 'paused'
  | 'rejected'
  | 'deleted';

export type BlockedAuthReason =
  | 'pending_new'
  | 'pending_existing'
  | 'not_registered'
  | 'paused'
  | 'rejected'
  | 'deleted';

export const ALL_CEFR_LEVELS: readonly LanguageLevelCode[] = [
  'A1',
  'A2',
  'B1',
  'B2',
  'C1',
  'C2',
];

export function sanitizeAllowedLevels(levels: unknown): LanguageLevelCode[] {
  if (!Array.isArray(levels)) return [];
  const validSet = new Set<LanguageLevelCode>();
  for (const item of levels) {
    if (
      typeof item === 'string' &&
      (ALL_CEFR_LEVELS as readonly string[]).includes(item)
    ) {
      validSet.add(item as LanguageLevelCode);
    }
  }
  return ALL_CEFR_LEVELS.filter((lvl) => validSet.has(lvl));
}

export interface RestorableStudentCandidate {
  uid: string;
  fullName: string;
  email: string;
  targetLevel: LanguageLevelCode;
  notes: string;
}

const VALID_UID_REGEX = /^[a-zA-Z0-9_-]{1,128}$/;

/**
 * Parses an exported GoGermany student backup JSON (either `{ students: [...] }`
 * or a plain JSON array) into validated candidates ready to restore with `status: 'pending'`.
 */
export function parseRestorableStudentsFromJson(rawJson: string): RestorableStudentCandidate[] {
  const parsed: unknown = JSON.parse(rawJson);
  const items: unknown[] = Array.isArray(parsed)
    ? parsed
    : typeof parsed === 'object' &&
        parsed !== null &&
        'students' in parsed &&
        Array.isArray((parsed as { students?: unknown }).students)
      ? ((parsed as { students: unknown[] }).students)
      : [];

  const seenUids = new Set<string>();
  const results: RestorableStudentCandidate[] = [];

  for (const item of items) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Record<string, unknown>;
    const rawUid =
      typeof obj.uid === 'string'
        ? obj.uid.trim()
        : typeof obj.id === 'string'
          ? obj.id.trim()
          : '';
    const email = normalizeAuthEmail(typeof obj.email === 'string' ? obj.email : '');
    if (!rawUid || !VALID_UID_REGEX.test(rawUid) || !email || !email.includes('@')) {
      continue;
    }
    if (isDozentEmail(email) || seenUids.has(rawUid)) {
      continue;
    }
    seenUids.add(rawUid);

    const rawName =
      typeof obj.fullName === 'string'
        ? obj.fullName
        : typeof obj.name === 'string'
          ? obj.name
          : '';
    const rawLevel = typeof obj.targetLevel === 'string' ? obj.targetLevel : 'A1';
    const targetLevel: LanguageLevelCode = VALID_TARGET_LEVELS.includes(
      rawLevel as LanguageLevelCode
    )
      ? (rawLevel as LanguageLevelCode)
      : 'A1';
    const notes = typeof obj.notes === 'string' ? obj.notes.slice(0, 4000) : '';

    results.push({
      uid: rawUid,
      fullName: sanitizeUserName(rawName, email),
      email: email.slice(0, 254),
      targetLevel,
      notes,
    });
  }

  return results;
}

export interface FirestoreUserDocumentData {
  uid: string;
  name: string;
  email: string;
  loginIdentifier?: string;
  studentPin?: string;
  phone?: string;
  authMethod?: 'password' | 'google';
  photoURL: string;
  role: FirebaseUserRole;
  createdAt?: { toDate?: () => Date } | string | null;
  updatedAt?: { toDate?: () => Date } | string | null;
  lastLoginAt?: { toDate?: () => Date } | string | null;
  loginCount?: number;
  targetLevel?: LanguageLevelCode;
  preferredProvider?: ExamProvider;
  uiLanguage?: UiLanguage;
  status?: AccountStatus;
  allowedLevels?: LanguageLevelCode[];
  allowLearningCenter?: boolean;
  allowExamCenter?: boolean;
  allowGrammarVocab?: boolean;
  allowCareerStudio?: boolean;
  notes?: string;
  progressMap?: Record<string, ExerciseProgress>;
  writingDrafts?: Record<string, { exerciseId: string; text: string; updatedAt: string }>;
  vocabMastery?: Record<string, VocabMasteryRecord>;
  writingEvaluations?: WritingAiEvaluation[];
  speakingEvaluations?: SpeakingAiFeedback[];
  simulationHistory?: ExamSimulationRecord[];
  assignments?: StudentAssignment[];
  vipStatus?: VipStatus;
  isApproved?: boolean;
  approvalNotificationUnread?: boolean;
  approvedAt?: { toDate?: () => Date } | string | null;
  welcomeSeen?: boolean;
}

export function normalizeAccountStatus(
  status: unknown,
  isDozent: boolean
): AccountStatus {
  if (isDozent) return 'active';
  if (
    status === 'active' ||
    status === 'paused' ||
    status === 'rejected' ||
    status === 'pending' ||
    status === 'deleted'
  ) {
    return status;
  }
  return 'pending';
}

/**
 * Pure state machine enforcing:
 * 1. General login & session restoration are ALWAYS allowed for both `pending` and `active` learners
 *    so personal admin approval never blocks logging into an account.
 *    (Protected modules like Grammatik & Wortschatz A1–C2 and Bewerbungs-Studio check approval separately.)
 * 2. If a Firebase Auth account has no Firestore user profile yet (e.g. brand-new registration or
 *    auto-heal after a prior interrupted signup), create a `status: 'pending'` learner document and sign in.
 * 3. Only explicitly `paused`, `rejected`, or `deleted` accounts are blocked from signing in.
 * 4. Allowlisted Admins (`isDozent`) always have direct active Dozent access.
 */
export function evaluateAccountLoginAccess(params: {
  exists: boolean;
  status?: AccountStatus | null;
  isDozent: boolean;
  mode: AuthFlowMode;
}): AccountAccessDecision {
  const { exists, status, isDozent } = params;

  if (isDozent) {
    return exists ? 'allow' : 'create_dozent_active';
  }

  if (!exists) {
    return 'create_pending';
  }

  const normalizedStatus = normalizeAccountStatus(status, false);
  switch (normalizedStatus) {
    case 'active':
    case 'pending':
      return 'allow';
    case 'paused':
      return 'paused';
    case 'rejected':
      return 'rejected';
    case 'deleted':
      return 'deleted';
    default:
      return 'allow';
  }
}

export function getAccountAccessMessage(
  reason: BlockedAuthReason,
  lang: UiLanguage = 'de'
): { title: string; body: string } {
  const isAr = lang === 'ar';
  switch (reason) {
    case 'pending_new':
      return isAr
        ? {
            title: 'تم إرسال طلب التسجيل بنجاح!',
            body: 'تم حفظ تسجيلك بنجاح، وهو الآن بانتظار تأكيد وموافقة المشرف (الأستاذ خالد). بمجرد تفعيل حسابك وفتح المستويات يمكنك تسجيل الدخول هنا من تبويب «تسجيل الدخول».',
          }
        : {
            title: 'Registrierung erfolgreich übermittelt!',
            body: 'Dein Benutzerkonto wurde erstellt und wartet nun auf die Bestätigung durch den Admin (Prof. Khalid). Sobald dein Konto freigeschaltet ist, kannst du dich im Tab „Anmelden“ einloggen.',
          };
    case 'pending_existing':
      return isAr
        ? {
            title: 'حسابك بانتظار تأكيد المشرف',
            body: 'طلب تسجيلك مسجّل بالفعل، ولكنه لا يزال بانتظار موافقة المشرف (الأستاذ خالد). سيُفتح تسجيل الدخول والمستويات فور تأكيد الحساب.',
          }
        : {
            title: 'Wartet noch auf Admin-Bestätigung',
            body: 'Deine Registrierung wurde bereits gespeichert, wartet aber noch auf die Bestätigung durch den Admin (Prof. Khalid). Nach der Freigabe kannst du dich hier anmelden.',
          };
    case 'not_registered':
      return isAr
        ? {
            title: 'لم يتم التسجيل بعد',
            body: 'لا يوجد تسجيل مسبق لهذا الحساب (أو تم حذفه سابقاً). يُرجى التسجيل أولاً في تبويب «حساب جديد» ليتم وضع حسابك في قائمة الانتظار لموافقة المشرف.',
          }
        : {
            title: 'Noch keine Registrierung vorhanden',
            body: 'Für dieses Konto liegt aktuell keine aktive Registrierung vor. Bitte registriere dich zuerst im Tab „Registrieren“ – dein Konto wird dann auf „Wartend“ gesetzt und vom Admin bestätigt.',
          };
    case 'rejected':
      return isAr
        ? {
            title: 'لم تتم الموافقة على الحساب',
            body: 'لم تتم الموافقة على طلب تسجيلك حالياً. للاستفسار يُرجى التواصل مباشرة مع الأستاذ خالد عبر قسم التواصل.',
          }
        : {
            title: 'Registrierung nicht freigegeben',
            body: 'Deine Registrierung wurde aktuell nicht freigegeben. Bei Fragen wende dich bitte direkt an Prof. Khalid über den Kontaktbereich.',
          };
    case 'paused':
      return isAr
        ? {
            title: 'الحساب موقوف مؤقتاً',
            body: 'حسابك موقوف مؤقتاً حالياً. يُرجى التواصل مع الأستاذ خالد لإعادة التفعيل.',
          }
        : {
            title: 'Konto vorübergehend pausiert',
            body: 'Dein Benutzerkonto ist derzeit pausiert. Bitte wende dich an Prof. Khalid für eine erneute Freischaltung.',
          };
    case 'deleted':
      return isAr
        ? {
            title: 'الحساب في الأرشيف',
            body: 'تم حذف هذا الحساب سابقاً. يمكن للأستاذ خالد استعادته ووضعه في قائمة الانتظار ثم إعادة تفعيله.',
          }
        : {
            title: 'Konto archiviert / gelöscht',
            body: 'Dieses Benutzerkonto wurde archiviert. Prof. Khalid kann es im Admin-Bereich wiederherstellen und auf „Wartend“ setzen.',
          };
  }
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
  const isDozent = firebaseRole === 'dozent';
  const normalizedStatus = normalizeAccountStatus(docData.status, isDozent);
  const allowedLevels: LanguageLevelCode[] | undefined = isDozent
    ? [...ALL_CEFR_LEVELS]
    : Array.isArray(docData.allowedLevels)
      ? sanitizeAllowedLevels(docData.allowedLevels)
      : normalizedStatus === 'active'
        ? undefined
        : [];
  const allowLearningCenter: boolean | undefined = isDozent
    ? true
    : typeof docData.allowLearningCenter === 'boolean'
      ? docData.allowLearningCenter
      : normalizedStatus === 'active'
        ? undefined
        : false;
  const allowExamCenter: boolean | undefined = isDozent
    ? true
    : typeof docData.allowExamCenter === 'boolean'
      ? docData.allowExamCenter
      : normalizedStatus === 'active'
        ? undefined
        : false;
  const allowGrammarVocab: boolean = isDozent
    ? true
    : docData.allowGrammarVocab === true && normalizedStatus === 'active';
  const allowCareerStudio: boolean = isDozent
    ? true
    : docData.allowCareerStudio === true && normalizedStatus === 'active';
  const vipStatus: VipStatus = isDozent
    ? 'approved'
    : docData.vipStatus === 'pending' ||
        docData.vipStatus === 'approved' ||
        docData.vipStatus === 'rejected' ||
        docData.vipStatus === 'none'
      ? docData.vipStatus
      : 'none';
  return {
    id: docData.uid,
    fullName: sanitizeUserName(docData.name, docData.email),
    email: normalizeAuthEmail(docData.email),
    loginIdentifier:
      typeof docData.loginIdentifier === 'string' && docData.loginIdentifier.trim().length > 0
        ? docData.loginIdentifier.trim().slice(0, 120)
        : undefined,
    studentPin:
      typeof docData.studentPin === 'string' && /^[0-9]{6}$/.test(docData.studentPin.trim())
        ? docData.studentPin.trim()
        : undefined,
    phone:
      typeof docData.phone === 'string' && docData.phone.trim().length > 0
        ? docData.phone.trim().slice(0, 40)
        : undefined,
    authMethod:
      docData.authMethod === 'password' || docData.authMethod === 'google'
        ? docData.authMethod
        : undefined,
    photoURL: sanitizePhotoUrl(docData.photoURL),
    firebaseRole,
    role: isDozent ? 'admin' : 'student',
    targetLevel: docData.targetLevel || (isDozent ? 'C1' : 'A1'),
    preferredProvider: docData.preferredProvider || 'telc',
    uiLanguage: docData.uiLanguage || 'de',
    status: normalizedStatus,
    allowedLevels,
    allowLearningCenter,
    allowExamCenter,
    allowGrammarVocab,
    allowCareerStudio,
    vipStatus,
    isApproved:
      typeof docData.isApproved === 'boolean'
        ? docData.isApproved
        : normalizedStatus === 'active',
    approvalNotificationUnread:
      typeof docData.approvalNotificationUnread === 'boolean'
        ? docData.approvalNotificationUnread
        : undefined,
    approvedAt: docData.approvedAt ? timestampToIso(docData.approvedAt, nowIso) : undefined,
    welcomeSeen: typeof docData.welcomeSeen === 'boolean' ? docData.welcomeSeen : undefined,
    createdAt: timestampToIso(docData.createdAt, nowIso),
    updatedAt: timestampToIso(docData.updatedAt, nowIso),
    lastLoginAt: docData.lastLoginAt
      ? timestampToIso(docData.lastLoginAt, nowIso)
      : undefined,
    loginCount: typeof docData.loginCount === 'number' ? docData.loginCount : 0,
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
    loginIdentifier: record.loginIdentifier,
    studentPin: record.studentPin,
    phone: record.phone,
    authMethod: record.authMethod,
    photoURL: record.photoURL,
    firebaseRole: record.firebaseRole,
    targetLevel: record.targetLevel,
    preferredProvider: record.preferredProvider ?? 'telc',
    uiLanguage: record.uiLanguage ?? 'de',
    role: 'student',
    status: record.status,
    allowedLevels: record.allowedLevels,
    allowLearningCenter: record.allowLearningCenter,
    allowExamCenter: record.allowExamCenter,
    allowGrammarVocab: record.allowGrammarVocab,
    allowCareerStudio: record.allowCareerStudio,
    isApproved: record.isApproved,
    approvalNotificationUnread: record.approvalNotificationUnread,
    approvedAt: record.approvedAt,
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
