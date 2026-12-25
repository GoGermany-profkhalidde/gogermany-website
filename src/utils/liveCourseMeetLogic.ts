import liveCoursesConfigRaw from '../data/liveCoursesConfig.json';
import type { UserProfile } from '../types/account';
import {
  LIVE_COURSE_BY_ARRANGEMENT,
  LIVE_COURSE_MATRIX,
} from './liveCourseCatalogLogic';
import {
  hasFullApprovedPlatformAccess,
  resolvePlatformAccessState,
  type PlatformAccessState,
} from './platformAuthGuard';

export const LIVE_COURSE_MEET_LIMITS = {
  meetUrlMax: 300,
  nextSessionLabelMax: 140,
  groupNoteMax: 600,
} as const;

export const DEFAULT_NEXT_SESSION_LABEL = `${LIVE_COURSE_BY_ARRANGEMENT.scheduleDe} / ${LIVE_COURSE_BY_ARRANGEMENT.scheduleAr}`;

/**
 * Matches verbatim the regex enforced in `firebase-blueprint.json` and `firestore.rules`.
 * Allows only HTTPS Google Meet links (e.g. https://meet.google.com/abc-defg-hij or /lookup/...).
 */
export const GOOGLE_MEET_URL_PATTERN =
  /^https:\/\/meet\.google\.com\/[a-zA-Z0-9_/?=&.\-%#+]+$/;

export const LIVE_MEET_LOCKED_NOTICE = {
  badgeDe: 'Google Meet · Freigabe nach Bestätigung',
  titleDe: 'Google-Meet-Link geschützt',
  bodyDe:
    'Der Google-Meet-Link wird nach deiner Anmeldung und Freischaltung durch Prof. Khalid hier sichtbar.',
  bodyAr:
    'سيظهر رابط Google Meet هنا تلقائياً بعد تسجيلك وتفعيل حسابك من طرف الأستاذ خالد.',
} as const;

export const LIVE_MEET_APPROVED_EMPTY_NOTICE = {
  bodyDe:
    'Dein Zugang ist freigeschaltet. Prof. Khalid hinterlegt den Google-Meet-Link für diese Gruppe kurz vor Kursbeginn.',
  bodyAr:
    'حسابك مفعّل. سيقوم الأستاذ خالد بإضافة رابط Google Meet لهذه المجموعة قبل بداية الحصة.',
} as const;

export interface LiveCourseConfigEntry {
  id: string;
  levelCode: string;
  titleDe: string;
  titleAr: string;
  meetUrl: string;
  nextSessionLabel: string;
  groupNote: string;
}

export interface LiveCourseMeetRoomConfig {
  courseId: string;
  meetUrl: string;
  nextSessionLabel: string;
  groupNote: string;
  updatedAtIso?: string;
}

export interface LiveCourseMeetRoomDraft {
  meetUrl: string;
  nextSessionLabel: string;
  groupNote: string;
}

export interface GoogleMeetUrlValidationResult {
  valid: boolean;
  normalizedUrl: string;
  errorDe?: string;
}

export interface LiveCourseMeetDraftValidationResult {
  ok: boolean;
  errors: Partial<Record<keyof LiveCourseMeetRoomDraft, string>>;
  value?: {
    meetUrl: string;
    nextSessionLabel: string;
    groupNote: string;
  };
}

export interface ResolvedCourseMeetAccessView {
  accessState: PlatformAccessState;
  canViewMeetLink: boolean;
  canEditMeetRoom: boolean;
  hasConfiguredLink: boolean;
  /** Strictly null for unapproved visitors so links can never leak into the DOM. */
  meetUrl: string | null;
  nextSessionLabel: string;
  groupNote: string;
  lockedNoticeDe: string;
  lockedNoticeAr: string;
}

function stripControlChars(value: string | null | undefined): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u001F\u007F]/g, '').trim();
}

export function isKnownLiveCourseId(courseId: string): boolean {
  return LIVE_COURSE_MATRIX.some((item) => item.id === courseId);
}

/**
 * True only for Prof. Khalid (Admin/Dozent) or students explicitly approved
 * (`status === 'active'` or `isApproved === true` without being paused/rejected/deleted).
 */
export function hasApprovedLiveCourseMeetAccess(
  user: UserProfile | null | undefined
): boolean {
  if (!user) return false;
  if (hasFullApprovedPlatformAccess(user)) return true;
  const state = resolvePlatformAccessState(user);
  return state !== 'blocked' && user.isApproved === true;
}

/**
 * Returns default Meet room configurations loaded from the editable `liveCoursesConfig.json` fallback file.
 */
export function getDefaultLiveCourseMeetRooms(): Record<
  string,
  LiveCourseMeetRoomConfig
> {
  const result: Record<string, LiveCourseMeetRoomConfig> = {};
  const entries = Array.isArray(liveCoursesConfigRaw)
    ? (liveCoursesConfigRaw as Partial<LiveCourseConfigEntry>[])
    : [];

  for (const item of entries) {
    if (!item?.id || !isKnownLiveCourseId(item.id)) continue;
    result[item.id] = sanitizeStoredMeetRoom(item.id, {
      courseId: item.id,
      meetUrl: item.meetUrl,
      nextSessionLabel: item.nextSessionLabel,
      groupNote: item.groupNote,
    });
  }
  return result;
}

/**
 * Validates an optional Google Meet URL.
 * Accepts empty string (clears link) or strictly HTTPS `https://meet.google.com/...` URLs.
 * Blocks javascript:, data:, http:, and non-Meet hosts.
 */
export function validateGoogleMeetUrl(
  rawUrl: string | null | undefined
): GoogleMeetUrlValidationResult {
  const cleaned = stripControlChars(rawUrl);
  if (!cleaned) {
    return { valid: true, normalizedUrl: '' };
  }

  if (cleaned.length > LIVE_COURSE_MEET_LIMITS.meetUrlMax) {
    return {
      valid: false,
      normalizedUrl: cleaned,
      errorDe: `Der Google-Meet-Link darf maximal ${LIVE_COURSE_MEET_LIMITS.meetUrlMax} Zeichen lang sein.`,
    };
  }

  if (!GOOGLE_MEET_URL_PATTERN.test(cleaned)) {
    return {
      valid: false,
      normalizedUrl: cleaned,
      errorDe:
        'Bitte gib einen gültigen Google-Meet-Link ein (z. B. https://meet.google.com/abc-defg-hij).',
    };
  }

  try {
    const parsed = new URL(cleaned);
    if (
      parsed.protocol !== 'https:' ||
      parsed.hostname.toLowerCase() !== 'meet.google.com' ||
      parsed.pathname.length <= 1
    ) {
      return {
        valid: false,
        normalizedUrl: cleaned,
        errorDe:
          'Es sind nur sichere HTTPS-Links von meet.google.com erlaubt.',
      };
    }
  } catch {
    return {
      valid: false,
      normalizedUrl: cleaned,
      errorDe:
        'Bitte gib eine gültige Google-Meet-URL ein (z. B. https://meet.google.com/abc-defg-hij).',
    };
  }

  return {
    valid: true,
    normalizedUrl: cleaned,
  };
}

/**
 * Defense-in-depth helper before passing any Meet URL to an `<a href>` attribute.
 */
export function getSafeExternalMeetHref(
  rawUrl: string | null | undefined
): string | null {
  const check = validateGoogleMeetUrl(rawUrl);
  if (!check.valid || !check.normalizedUrl) return null;
  return check.normalizedUrl;
}

export function validateLiveCourseMeetDraft(
  draft: LiveCourseMeetRoomDraft
): LiveCourseMeetDraftValidationResult {
  const errors: Partial<Record<keyof LiveCourseMeetRoomDraft, string>> = {};

  const urlCheck = validateGoogleMeetUrl(draft.meetUrl);
  if (!urlCheck.valid) {
    errors.meetUrl = urlCheck.errorDe;
  }

  const rawSession = stripControlChars(draft.nextSessionLabel);
  if (rawSession.length > LIVE_COURSE_MEET_LIMITS.nextSessionLabelMax) {
    errors.nextSessionLabel = `Die Terminangabe darf maximal ${LIVE_COURSE_MEET_LIMITS.nextSessionLabelMax} Zeichen lang sein.`;
  }

  const rawNote = stripControlChars(draft.groupNote);
  if (rawNote.length > LIVE_COURSE_MEET_LIMITS.groupNoteMax) {
    errors.groupNote = `Der Gruppen-Hinweis darf maximal ${LIVE_COURSE_MEET_LIMITS.groupNoteMax} Zeichen lang sein.`;
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    errors: {},
    value: {
      meetUrl: urlCheck.normalizedUrl,
      nextSessionLabel: rawSession || DEFAULT_NEXT_SESSION_LABEL,
      groupNote: rawNote,
    },
  };
}

export function sanitizeStoredMeetRoom(
  courseId: string,
  raw: Partial<LiveCourseMeetRoomConfig> | null | undefined
): LiveCourseMeetRoomConfig {
  const safeHref = getSafeExternalMeetHref(raw?.meetUrl) ?? '';
  const session =
    stripControlChars(raw?.nextSessionLabel).slice(
      0,
      LIVE_COURSE_MEET_LIMITS.nextSessionLabelMax
    ) || DEFAULT_NEXT_SESSION_LABEL;
  const note = stripControlChars(raw?.groupNote).slice(
    0,
    LIVE_COURSE_MEET_LIMITS.groupNoteMax
  );

  return {
    courseId,
    meetUrl: safeHref,
    nextSessionLabel: session,
    groupNote: note,
    updatedAtIso:
      typeof raw?.updatedAtIso === 'string' ? raw.updatedAtIso : undefined,
  };
}

/**
 * Resolves the exact Google Meet access view for a given course & user.
 * Enforces strict hiding of `meetUrl` and `groupNote` for unapproved visitors
 * (guests, pending, paused/blocked accounts).
 */
export function resolveCourseMeetAccessView(
  user: UserProfile | null | undefined,
  room: LiveCourseMeetRoomConfig | null | undefined
): ResolvedCourseMeetAccessView {
  const accessState = resolvePlatformAccessState(user);
  const canViewMeetLink = hasApprovedLiveCourseMeetAccess(user);
  const canEditMeetRoom = accessState === 'admin';

  if (!canViewMeetLink) {
    return {
      accessState,
      canViewMeetLink: false,
      canEditMeetRoom: false,
      hasConfiguredLink: false,
      meetUrl: null,
      nextSessionLabel: DEFAULT_NEXT_SESSION_LABEL,
      groupNote: '',
      lockedNoticeDe: LIVE_MEET_LOCKED_NOTICE.bodyDe,
      lockedNoticeAr: LIVE_MEET_LOCKED_NOTICE.bodyAr,
    };
  }

  const safeHref = getSafeExternalMeetHref(room?.meetUrl);
  const nextSessionLabel =
    stripControlChars(room?.nextSessionLabel).slice(
      0,
      LIVE_COURSE_MEET_LIMITS.nextSessionLabelMax
    ) || DEFAULT_NEXT_SESSION_LABEL;
  const groupNote = stripControlChars(room?.groupNote).slice(
    0,
    LIVE_COURSE_MEET_LIMITS.groupNoteMax
  );

  return {
    accessState,
    canViewMeetLink: true,
    canEditMeetRoom,
    hasConfiguredLink: Boolean(safeHref),
    meetUrl: safeHref,
    nextSessionLabel,
    groupNote,
    lockedNoticeDe: LIVE_MEET_LOCKED_NOTICE.bodyDe,
    lockedNoticeAr: LIVE_MEET_LOCKED_NOTICE.bodyAr,
  };
}

export function countConfiguredMeetRooms(
  rooms: Record<string, LiveCourseMeetRoomConfig>
): number {
  return Object.values(rooms).filter((room) =>
    Boolean(getSafeExternalMeetHref(room.meetUrl))
  ).length;
}
