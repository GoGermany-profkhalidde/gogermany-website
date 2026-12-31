import {
  parsePublicRouteFromLocation,
  serializePublicRoutePath,
  type PublicRouteTarget,
} from './publicRouteLogic';

export const GUEST_DIRECT_LINK_GATE_DE =
  'Willkommen bei GoGermany! 👋 Alle Übungen, Prüfungstrainings und Materialien hier sind komplett kostenlos. Registriere dich kurz gratis, um sofort loszulegen.';

export const GUEST_DIRECT_LINK_GATE_AR =
  'مرحباً بك في GoGermany! 👋 جميع التمارين والتدريبات والمواد التعليمية هنا مجانية بالكامل. سجّل حسابك مجاناً في ثوانٍ وابدأ فوراً.';

export const PLACEMENT_RESULT_REGISTER_CTA_DE =
  'Möchtest du deinen Lernfortschritt speichern und alle kostenlosen Übungen nutzen? Registriere dich jetzt gratis bei GoGermany!';

export const PLACEMENT_RESULT_REGISTER_CTA_AR =
  'هل تريد حفظ تقدمك التعليمي والاستفادة من جميع التمارين المجانية؟ سجّل حسابك مجاناً الآن في GoGermany!';

export const GUEST_DIRECT_LINK_REGISTER_BTN_DE = 'Kostenlos registrieren';
export const GUEST_DIRECT_LINK_LOGIN_BTN_DE = 'Anmelden';

export const PENDING_DIRECT_LINK_REDIRECT_STORAGE_KEY =
  'gogermany-pending-direct-link-redirect-v1';

const PENDING_REDIRECT_TTL_MS = 15 * 60 * 1000;

/**
 * Freemium access model for GoGermany's three main tiles:
 * - `/` (home): open without login
 * - `/einstufungstest` (placement-test): 100% open without login (with friendly registration CTA at end)
 * - `/online-lernen` (online-courses): 100% open without login
 * - `/selber-lernen` (self-study overview): 100% open without login so shared links show all 4 areas
 *
 * Opening any concrete self-study content/exercise area beneath `/selber-lernen`
 * (`/deutsch-lernen*`, `/pruefungen*`, `/selber-lernen/ausbildung-studio`,
 * `/selber-lernen/muendlicher-pruefer`, `/leseprobe*`) requires a free account
 * when logged out, and automatically redirects right back to that exact area after login.
 */
const OPEN_WITHOUT_LOGIN_ROUTE_KINDS = new Set<PublicRouteTarget['kind']>([
  'home',
  'placement-test',
  'online-courses',
  'self-study',
  'lehrbuch',
  'leseprobe',
  'leseprobe-a1',
  'newsroom',
  'games',
]);

export interface GuestDirectLinkGateContext {
  isLoggedIn: boolean;
  pathname: string;
  search?: string;
  hash?: string;
}

export interface DirectLinkAreaLabel {
  de: string;
  ar: string;
}

interface StoredPendingRedirectPayload {
  path: string;
  savedAt: number;
}

const SKILL_LABELS_DE: Record<string, string> = {
  hoeren: 'Hören',
  lesen: 'Lesen',
  sprachbausteine: 'Sprachbausteine',
  schreiben: 'Schreiben',
  sprechen: 'Sprechen',
  komplett: 'Modelltests',
};

const PROVIDER_LABELS: Record<'telc' | 'goethe' | 'oesd', string> = {
  telc: 'telc',
  goethe: 'Goethe-Zertifikat',
  oesd: 'ÖSD',
};

/**
 * Returns true ONLY when an unauthenticated visitor attempts to open a concrete
 * self-study content or exercise area (e.g. `/deutsch-lernen`, `/deutsch-lernen/b1`,
 * `/pruefungen`, `/pruefungen/telc/b2`, `/pruefungen/telc-b1-spezial`,
 * `/selber-lernen/ausbildung-studio`, `/selber-lernen/muendlicher-pruefer`,
 * `/leseprobe`, `/leseprobe-a1`).
 *
 * Returns false for:
 * - Logged-in users
 * - Home start page (`/`)
 * - Einstufungstest gratis (`/einstufungstest`) — 100% open without login
 * - Deutsch online lernen (`/online-lernen`) — 100% open without login
 * - Deutsch selber lernen overview (`/selber-lernen`) — overview open without login
 * - Protected admin/dozent routes (handled by admin/auth guards)
 */
function isOpenGuestTarget(parsed: PublicRouteTarget): boolean {
  if (OPEN_WITHOUT_LOGIN_ROUTE_KINDS.has(parsed.kind)) {
    return true;
  }
  if (parsed.kind === 'exam-workspace' && parsed.provider === 'oesd') {
    return true;
  }
  return false;
}

export function shouldGateDirectLinkForGuest(
  ctx: GuestDirectLinkGateContext
): boolean {
  if (ctx.isLoggedIn) {
    return false;
  }
  const parsed = parsePublicRouteFromLocation(
    ctx.pathname,
    ctx.search ?? '',
    ctx.hash ?? ''
  );
  if (!parsed) {
    return false;
  }
  return !isOpenGuestTarget(parsed);
}

/**
 * Resolves a gated self-study content direct link (clean path, `?view=...`, `#/...`)
 * into its canonical pathname to redirect to right after login/registration.
 * Returns `null` for open pages (`/`, `/einstufungstest`, `/online-lernen`, `/selber-lernen`,
 * `/pruefungen/oesd/b1`, `/pruefungen/oesd/b2`) or protected/unknown routes.
 */
export function resolveCanonicalDirectLinkRedirect(
  pathname: string = '/',
  search: string = '',
  hash: string = ''
): string | null {
  const parsed = parsePublicRouteFromLocation(pathname, search, hash);
  if (!parsed || isOpenGuestTarget(parsed)) {
    return null;
  }
  return serializePublicRoutePath(parsed);
}

/**
 * Human-friendly bilingual label for the requested self-study content area shown
 * cleanly as context on the welcoming registration card.
 */
export function getDirectLinkAreaLabel(
  pathname: string = '/',
  search: string = '',
  hash: string = ''
): DirectLinkAreaLabel {
  const parsed = parsePublicRouteFromLocation(pathname, search, hash);
  if (!parsed) {
    return {
      de: 'GoGermany Lernbereich',
      ar: 'منصة GoGermany التعليمية',
    };
  }
  return formatAreaLabelFromTarget(parsed);
}

function formatAreaLabelFromTarget(target: PublicRouteTarget): DirectLinkAreaLabel {
  switch (target.kind) {
    case 'placement-test':
      return {
        de: 'Einstufungstest Deutsch (A1–B2)',
        ar: 'اختبار تحديد المستوى (A1–B2)',
      };
    case 'online-courses':
      return {
        de: 'Deutsch online lernen · Live-Kurse',
        ar: 'تعلم الألمانية أونلاين · دورات مباشرة',
      };
    case 'games':
      return {
        de: 'Spiele zum Deutschlernen',
        ar: 'ألعاب لتعلم اللغة الألمانية',
      };
    case 'self-study':
      return {
        de: 'Deutsch selber lernen',
        ar: 'التعلم الذاتي للغة الألمانية',
      };
    case 'self-study-career':
      return {
        de: 'Ausbildung & Bewerbungs-Studio',
        ar: 'التكوين المهني واستوديو السيرة الذاتية',
      };
    case 'self-study-oral-examiner':
      return {
        de: 'KI-Prüfer (Mündlich telc)',
        ar: 'الممتحن الشفوي الذكي telc',
      };
    case 'learn-level':
      return {
        de: 'Deutsch lernen · Niveaustufen (A1–C2)',
        ar: 'تعلم الألمانية · المستويات (A1–C2)',
      };
    case 'learn-workspace':
      return {
        de: `Deutsch lernen · Niveau ${target.level}`,
        ar: `تعلم الألمانية · المستوى ${target.level}`,
      };
    case 'exam-level':
      return {
        de: 'Prüfungsvorbereitung (telc · Goethe · ÖSD)',
        ar: 'التحضير للامتحانات (telc · Goethe · ÖSD)',
      };
    case 'exam-provider':
      return {
        de: `Prüfungsvorbereitung · Niveau ${target.level}`,
        ar: `التحضير للامتحانات · المستوى ${target.level}`,
      };
    case 'exam-workspace': {
      const providerLabel = PROVIDER_LABELS[target.provider];
      const skillSuffix = target.skill
        ? ` · ${SKILL_LABELS_DE[target.skill] ?? target.skill}`
        : '';
      return {
        de: `${providerLabel} ${target.level}${skillSuffix}`,
        ar: `امتحان ${providerLabel} · ${target.level}`,
      };
    }
    case 'telc-b1-spezial':
      return {
        de: 'B1 telc Spezial · Teil 1–4',
        ar: 'تحضير telc B1 الخاص',
      };
    case 'telc-b2-spezial':
      return {
        de: 'B2 telc Spezial · Teil 1–4',
        ar: 'تحضير telc B2 الخاص',
      };
    case 'telc-b2-schreiben':
      return {
        de: 'B2 telc Schreiben · Training',
        ar: 'تدريب الكتابة telc B2',
      };
    case 'telc-b2-spezial-2':
      return {
        de: 'B2 telc Masterclass · 71 Themen-Sets',
        ar: 'ماستركلاس telc B2 · 71 موضوعاً',
      };
    case 'lehrbuch':
      return {
        de: 'GoGermany Lehrbuch (A1–C2) & Leseprobe',
        ar: 'سلسلة كتب GoGermany (A1–C2) وعينة القراءة',
      };
    case 'leseprobe':
      return {
        de: 'GoGermany Lehrbuch · Leseprobe',
        ar: 'عينة القراءة من كتاب GoGermany',
      };
    case 'leseprobe-a1':
      return {
        de: 'GoGermany Lehrbuch A1 · Leseprobe',
        ar: 'عينة القراءة من كتاب GoGermany A1',
      };
    case 'newsroom':
      return {
        de: 'Newsroom – Aktuelles aus Deutschland',
        ar: 'غرفة الأخبار – مستجدات ألمانيا',
      };
    case 'home':
    default:
      return {
        de: 'GoGermany Lernbereich',
        ar: 'منصة GoGermany التعليمية',
      };
  }
}

export interface KeyValueStorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

function getDefaultStorages(): KeyValueStorageLike[] {
  const list: KeyValueStorageLike[] = [];
  if (typeof window === 'undefined') return list;
  try {
    if (window.sessionStorage) list.push(window.sessionStorage);
  } catch {
    // ignore restricted storage
  }
  try {
    if (window.localStorage) list.push(window.localStorage);
  } catch {
    // ignore restricted storage
  }
  return list;
}

/**
 * Persists the canonical self-study destination so both same-page auth
 * and full-page OAuth redirects return the user to their exact requested URL.
 */
export function savePendingDirectLinkRedirect(
  canonicalPath: string | null | undefined,
  storages?: KeyValueStorageLike[],
  nowMs: number = Date.now()
): string | null {
  if (!canonicalPath) return null;
  const validated = resolveCanonicalDirectLinkRedirect(canonicalPath);
  if (!validated) return null;

  const payload: StoredPendingRedirectPayload = {
    path: validated,
    savedAt: nowMs,
  };
  const serialized = JSON.stringify(payload);
  const targets = storages ?? getDefaultStorages();
  for (const store of targets) {
    try {
      store.setItem(PENDING_DIRECT_LINK_REDIRECT_STORAGE_KEY, serialized);
    } catch {
      // ignore storage quota/privacy failures
    }
  }
  return validated;
}

/**
 * Reads a non-expired pending direct-link redirect path without clearing it.
 */
export function loadPendingDirectLinkRedirect(
  storages?: KeyValueStorageLike[],
  nowMs: number = Date.now()
): string | null {
  const targets = storages ?? getDefaultStorages();
  for (const store of targets) {
    try {
      const raw = store.getItem(PENDING_DIRECT_LINK_REDIRECT_STORAGE_KEY);
      if (!raw) continue;
      const parsed = JSON.parse(raw) as Partial<StoredPendingRedirectPayload>;
      if (typeof parsed.path !== 'string') continue;
      if (
        typeof parsed.savedAt === 'number' &&
        nowMs - parsed.savedAt > PENDING_REDIRECT_TTL_MS
      ) {
        continue;
      }
      const validated = resolveCanonicalDirectLinkRedirect(parsed.path);
      if (validated) {
        return validated;
      }
    } catch {
      // ignore malformed storage values
    }
  }
  return null;
}

/**
 * Clears any pending direct-link redirect from storage.
 */
export function clearPendingDirectLinkRedirect(
  storages?: KeyValueStorageLike[]
): void {
  const targets = storages ?? getDefaultStorages();
  for (const store of targets) {
    try {
      store.removeItem(PENDING_DIRECT_LINK_REDIRECT_STORAGE_KEY);
    } catch {
      // ignore storage failures
    }
  }
}

/**
 * Reads and clears the pending direct-link redirect path in one atomic step.
 */
export function consumePendingDirectLinkRedirect(
  storages?: KeyValueStorageLike[],
  nowMs: number = Date.now()
): string | null {
  const targets = storages ?? getDefaultStorages();
  const path = loadPendingDirectLinkRedirect(targets, nowMs);
  clearPendingDirectLinkRedirect(targets);
  return path;
}
