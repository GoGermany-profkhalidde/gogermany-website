import type { ExamCenterProvider } from '../types/examCenter';
import type { LiveCefrLevel } from '../types/liveAiGenerator';
import type { SkillSubpageId } from './skillSubpageLogic';
import {
  copyDirectLinkToClipboard,
  PLACEMENT_TEST_DEFAULT_ORIGIN,
  PLACEMENT_TEST_ROUTE_PATH,
} from './placementTestRouteLogic';

export const PUBLIC_DEFAULT_ORIGIN = PLACEMENT_TEST_DEFAULT_ORIGIN;

export const PUBLIC_ROUTE_PATHS = {
  home: '/',
  onlineCourses: '/online-lernen',
  placementTest: PLACEMENT_TEST_ROUTE_PATH,
  selfStudy: '/selber-lernen',
  learnLevel: '/deutsch-lernen',
  examLevel: '/pruefungen',
  telcB1Spezial: '/pruefungen/telc-b1-spezial',
  oesdB1Spezial: '/pruefungen/oesd/b1',
  telcB2Spezial: '/pruefungen/telc-b2-spezial',
  telcB2Schreiben: '/pruefungen/telc-b2-schreiben',
  telcB2Spezial2: '/pruefungen/telc-b2-spezial-2',
  selfStudyCareer: '/selber-lernen/ausbildung-studio',
  selfStudyOralExaminer: '/selber-lernen/muendlicher-pruefer',
  lehrbuch: '/lehrbuch',
  leseprobe: '/leseprobe',
  leseprobeA1: '/leseprobe-a1',
  newsroom: '/newsroom',
  games: '/spiele',
} as const;

export type PublicRouteTarget =
  | { kind: 'home' }
  | { kind: 'online-courses' }
  | { kind: 'placement-test' }
  | { kind: 'self-study' }
  | { kind: 'self-study-career' }
  | { kind: 'self-study-oral-examiner' }
  | { kind: 'learn-level' }
  | { kind: 'learn-workspace'; level: LiveCefrLevel }
  | { kind: 'exam-level' }
  | { kind: 'exam-provider'; level: LiveCefrLevel }
  | {
      kind: 'exam-workspace';
      level: LiveCefrLevel;
      provider: ExamCenterProvider;
      skill: SkillSubpageId | null;
    }
  | { kind: 'telc-b1-spezial' }
  | { kind: 'telc-b2-spezial' }
  | { kind: 'telc-b2-schreiben' }
  | { kind: 'telc-b2-spezial-2' }
  | { kind: 'lehrbuch' }
  | { kind: 'leseprobe' }
  | { kind: 'leseprobe-a1' }
  | { kind: 'newsroom' }
  | { kind: 'games' };

const PROTECTED_VIEW_VALUES = new Set([
  'admin',
  'dozenten-studio',
  'dozent',
  'career-studio',
  'ausbildung-marokko',
  'deutschland-center',
  'grammar-worksheets',
  'oral-examiner',
  'video-studio',
  'dictation-trainer',
  'exam-center',
  'learning-center',
]);

const PROTECTED_PATH_PREFIXES = [
  '/admin',
  '/dozenten-studio',
  '/dozent',
  '/career-studio',
  '/ausbildung-marokko',
  '/deutschland-center',
  '/oral-examiner',
];

const VALID_LEVELS: Record<string, LiveCefrLevel> = {
  a1: 'A1',
  a2: 'A2',
  b1: 'B1',
  b2: 'B2',
  c1: 'C1',
  c2: 'C2',
};

const VALID_PROVIDERS: Record<string, ExamCenterProvider> = {
  telc: 'telc',
  goethe: 'goethe',
  oesd: 'oesd',
  osd: 'oesd',
  ösd: 'oesd',
};

const VALID_SKILLS: Record<string, SkillSubpageId> = {
  hoeren: 'hoeren',
  hören: 'hoeren',
  lesen: 'lesen',
  sprachbausteine: 'sprachbausteine',
  schreiben: 'schreiben',
  sprechen: 'sprechen',
  komplett: 'komplett',
  modelltests: 'komplett',
};

function normalizeRawPath(rawPath: string | null | undefined): string {
  if (!rawPath) return '';
  let decoded = rawPath.trim();
  try {
    decoded = decodeURIComponent(decoded);
  } catch {
    // Keep raw string when malformed percent-encoding appears
  }
  const lower = decoded.toLowerCase();
  if (!lower) return '';
  const withLeadingSlash = lower.startsWith('/') ? lower : `/${lower}`;
  const collapsed = withLeadingSlash.replace(/\/{2,}/g, '/');
  const withoutTrailing = collapsed.replace(/\/+$/, '');
  return withoutTrailing || '/';
}

function parseLevelToken(token: string | null | undefined): LiveCefrLevel | null {
  if (!token) return null;
  return VALID_LEVELS[token.trim().toLowerCase()] ?? null;
}

function parseProviderToken(
  token: string | null | undefined
): ExamCenterProvider | null {
  if (!token) return null;
  return VALID_PROVIDERS[token.trim().toLowerCase()] ?? null;
}

function parseSkillToken(token: string | null | undefined): SkillSubpageId | null {
  if (!token) return null;
  return VALID_SKILLS[token.trim().toLowerCase()] ?? null;
}

function hasProtectedParams(params: URLSearchParams): boolean {
  if (
    params.has('admin') ||
    params.has('dozentenStudio') ||
    params.has('dozenten-studio')
  ) {
    return true;
  }
  const view = (params.get('view') ?? '').trim().toLowerCase();
  if (PROTECTED_VIEW_VALUES.has(view)) {
    return true;
  }
  const devPreview = (params.get('devPreview') ?? '').trim().toLowerCase();
  if (devPreview === 'dozenten-studio') {
    return true;
  }
  return false;
}

function isProtectedPathname(normalizedPath: string): boolean {
  return PROTECTED_PATH_PREFIXES.some(
    (prefix) =>
      normalizedPath === prefix || normalizedPath.startsWith(`${prefix}/`)
  );
}

function parsePublicPathOnly(normalizedPath: string): PublicRouteTarget | null {
  if (!normalizedPath || normalizedPath === '/') {
    return { kind: 'home' };
  }
  if (isProtectedPathname(normalizedPath)) {
    return null;
  }

  // Exact top-level public slugs & aliases
  if (
    normalizedPath === '/online-lernen' ||
    normalizedPath === '/online-kurse' ||
    normalizedPath === '/deutsch-online-lernen' ||
    normalizedPath === '/live-kurse'
  ) {
    return { kind: 'online-courses' };
  }

  if (
    normalizedPath === '/einstufungstest' ||
    normalizedPath === '/placement-test' ||
    normalizedPath === '/einstufungstest-deutsch'
  ) {
    return { kind: 'placement-test' };
  }

  if (
    normalizedPath === '/selber-lernen' ||
    normalizedPath === '/deutsch-selber-lernen' ||
    normalizedPath === '/selbstlernen'
  ) {
    return { kind: 'self-study' };
  }

  if (
    normalizedPath === '/selber-lernen/ausbildung-studio' ||
    normalizedPath === '/ausbildung-studio'
  ) {
    return { kind: 'self-study-career' };
  }

  if (
    normalizedPath === '/selber-lernen/muendlicher-pruefer' ||
    normalizedPath === '/muendlicher-pruefer'
  ) {
    return { kind: 'self-study-oral-examiner' };
  }

  if (
    normalizedPath === '/lehrbuch' ||
    normalizedPath === '/lehrbuch-a1-c2' ||
    normalizedPath === '/lehrbuch-reihe'
  ) {
    return { kind: 'lehrbuch' };
  }

  if (normalizedPath === '/leseprobe' || normalizedPath === '/lehrbuch-leseprobe') {
    return { kind: 'leseprobe' };
  }

  if (normalizedPath === '/leseprobe-a1') {
    return { kind: 'leseprobe-a1' };
  }

  if (
    normalizedPath === '/newsroom' ||
    normalizedPath === '/aktuelles' ||
    normalizedPath === '/nachrichten' ||
    normalizedPath === '/deutschland-news'
  ) {
    return { kind: 'newsroom' };
  }

  if (
    normalizedPath === '/spiele' ||
    normalizedPath === '/deutsch-spiele' ||
    normalizedPath === '/lernspiele'
  ) {
    return { kind: 'games' };
  }

  // Special public TELC & ÖSD workspaces (Set 01 free preview)
  if (
    normalizedPath === '/pruefungen/telc-b1-spezial' ||
    normalizedPath === '/telc-b1-spezial' ||
    normalizedPath === '/b1-telc-spezial'
  ) {
    return { kind: 'telc-b1-spezial' };
  }

  if (
    normalizedPath === '/pruefungen/oesd-b1-spezial' ||
    normalizedPath === '/oesd-b1-spezial' ||
    normalizedPath === '/b1-oesd-spezial'
  ) {
    return { kind: 'exam-workspace', level: 'B1', provider: 'oesd', skill: null };
  }

  if (
    normalizedPath === '/pruefungen/telc-b2-spezial' ||
    normalizedPath === '/telc-b2-spezial' ||
    normalizedPath === '/b2-telc-spezial' ||
    normalizedPath === '/b2-spezial'
  ) {
    return { kind: 'telc-b2-spezial' };
  }

  if (
    normalizedPath === '/pruefungen/telc-b2-schreiben' ||
    normalizedPath === '/telc-b2-schreiben' ||
    normalizedPath === '/b2-telc-schreiben'
  ) {
    return { kind: 'telc-b2-schreiben' };
  }

  if (
    normalizedPath === '/pruefungen/telc-b2-spezial-2' ||
    normalizedPath === '/telc-b2-spezial-2' ||
    normalizedPath === '/b2-telc-spezial-2' ||
    normalizedPath === '/pruefungen/telc-b2-masterclass' ||
    normalizedPath === '/telc-b2-masterclass' ||
    normalizedPath === '/b2-telc-masterclass'
  ) {
    return { kind: 'telc-b2-spezial-2' };
  }

  const segments = normalizedPath.split('/').filter(Boolean);
  if (segments.length === 0) {
    return { kind: 'home' };
  }

  const [first, second, third, fourth] = segments;

  // Deutsch lernen hub & level workspaces: /deutsch-lernen, /deutsch-lernen/a1..c2
  if (first === 'deutsch-lernen' || first === 'lernen' || first === 'niveau') {
    if (!second) {
      return { kind: 'learn-level' };
    }
    const level = parseLevelToken(second);
    if (level) {
      return { kind: 'learn-workspace', level };
    }
    return null;
  }

  // Prüfungsvorbereitung hub, levels, providers, skills:
  // /pruefungen
  // /pruefungen/b2
  // /pruefungen/telc/b2
  // /pruefungen/telc/b2/lesen
  // /pruefungen/b2/telc (swapped order tolerated gracefully)
  if (
    first === 'pruefungen' ||
    first === 'prüfungen' ||
    first === 'pruefungsvorbereitung' ||
    first === 'exams'
  ) {
    if (!second) {
      return { kind: 'exam-level' };
    }
    const secondAsLevel = parseLevelToken(second);
    const secondAsProvider = parseProviderToken(second);

    if (secondAsLevel) {
      if (!third) {
        return { kind: 'exam-provider', level: secondAsLevel };
      }
      const thirdAsProvider = parseProviderToken(third);
      if (thirdAsProvider) {
        const skill = parseSkillToken(fourth);
        return {
          kind: 'exam-workspace',
          level: secondAsLevel,
          provider: thirdAsProvider,
          skill,
        };
      }
      return null;
    }

    if (secondAsProvider) {
      if (!third) {
        // Provider-only path like /pruefungen/telc -> default to exam level selector
        return { kind: 'exam-level' };
      }
      const thirdAsLevel = parseLevelToken(third);
      if (thirdAsLevel) {
        const skill = parseSkillToken(fourth);
        return {
          kind: 'exam-workspace',
          level: thirdAsLevel,
          provider: secondAsProvider,
          skill,
        };
      }
      return null;
    }

    return null;
  }

  // Direct provider-level shortcuts: /telc-b1, /telc-b2, /goethe-b1, /oesd-b2, /telc/b2
  if (segments.length === 1) {
    const shortcutMatch = first.match(/^(telc|goethe|oesd|osd|ösd)[-_](a1|a2|b1|b2|c1|c2)$/);
    if (shortcutMatch) {
      const provider = parseProviderToken(shortcutMatch[1]);
      const level = parseLevelToken(shortcutMatch[2]);
      if (provider && level) {
        return { kind: 'exam-workspace', provider, level, skill: null };
      }
    }
  } else if (segments.length >= 2) {
    const firstAsProvider = parseProviderToken(first);
    const secondAsLevel = parseLevelToken(second);
    if (firstAsProvider && secondAsLevel) {
      const skill = parseSkillToken(third);
      return {
        kind: 'exam-workspace',
        provider: firstAsProvider,
        level: secondAsLevel,
        skill,
      };
    }
  }

  return null;
}

function parsePublicQueryParams(params: URLSearchParams): PublicRouteTarget | null {
  if (hasProtectedParams(params)) {
    return null;
  }

  const view = (params.get('view') ?? '').trim().toLowerCase();
  const level = parseLevelToken(params.get('level') ?? params.get('niveau'));
  const provider = parseProviderToken(params.get('provider') ?? params.get('anbieter'));
  const skill = parseSkillToken(params.get('skill') ?? params.get('bereich'));

  const einstufungFlag = (params.get('einstufungstest') ?? '').trim().toLowerCase();
  if (einstufungFlag === '1' || einstufungFlag === 'true' || einstufungFlag === 'yes') {
    return { kind: 'placement-test' };
  }

  if (!view) {
    return null;
  }

  if (
    view === 'online-lernen' ||
    view === 'online-kurse' ||
    view === 'deutsch-online-lernen' ||
    view === 'live-kurse'
  ) {
    return { kind: 'online-courses' };
  }

  if (view === 'einstufungstest' || view === 'placement-test' || view === 'placement') {
    return { kind: 'placement-test' };
  }

  if (
    view === 'selber-lernen' ||
    view === 'deutsch-selber-lernen' ||
    view === 'self-study'
  ) {
    return { kind: 'self-study' };
  }

  if (view === 'deutsch-lernen' || view === 'learn' || view === 'lernen') {
    if (level) {
      return { kind: 'learn-workspace', level };
    }
    return { kind: 'learn-level' };
  }

  if (
    view === 'pruefungen' ||
    view === 'prüfungen' ||
    view === 'pruefungsvorbereitung' ||
    view === 'exams'
  ) {
    if (level && provider) {
      return { kind: 'exam-workspace', level, provider, skill };
    }
    if (level) {
      return { kind: 'exam-provider', level };
    }
    return { kind: 'exam-level' };
  }

  if (view === 'telc-b1-spezial' || view === 'b1-telc-spezial') {
    return { kind: 'telc-b1-spezial' };
  }
  if (view === 'oesd-b1-spezial' || view === 'b1-oesd-spezial') {
    return { kind: 'exam-workspace', level: 'B1', provider: 'oesd', skill: null };
  }
  if (view === 'telc-b2-spezial' || view === 'b2-telc-spezial') {
    return { kind: 'telc-b2-spezial' };
  }
  if (view === 'telc-b2-schreiben' || view === 'b2-telc-schreiben') {
    return { kind: 'telc-b2-schreiben' };
  }
  if (
    view === 'telc-b2-spezial-2' ||
    view === 'b2-telc-spezial-2' ||
    view === 'telc-b2-masterclass' ||
    view === 'b2-telc-masterclass'
  ) {
    return { kind: 'telc-b2-spezial-2' };
  }

  if (view === 'lehrbuch' || view === 'lehrbuch-a1-c2') {
    return { kind: 'lehrbuch' };
  }
  if (view === 'leseprobe' || view === 'lehrbuch-leseprobe') {
    return { kind: 'leseprobe' };
  }
  if (view === 'leseprobe-a1') {
    return { kind: 'leseprobe-a1' };
  }
  if (
    view === 'newsroom' ||
    view === 'aktuelles' ||
    view === 'nachrichten' ||
    view === 'deutschland-news'
  ) {
    return { kind: 'newsroom' };
  }

  if (view === 'spiele' || view === 'games' || view === 'lernspiele') {
    return { kind: 'games' };
  }

  return null;
}

/**
 * Parses any public GoGermany URL (clean pathname, `?view=...` query, or `#/...` hash)
 * into a strongly typed `PublicRouteTarget`.
 *
 * Protected routes (`/admin`, `?view=dozenten-studio`, `?view=career-studio`, etc.)
 * always return `null` so access guards remain strictly enforced.
 */
export function parsePublicRouteFromLocation(
  pathname: string = '/',
  search: string = '',
  hash: string = ''
): PublicRouteTarget | null {
  const normalizedPath = normalizeRawPath(pathname);
  if (isProtectedPathname(normalizedPath)) {
    return null;
  }

  const rawQuery = (search || '').trim();
  const searchParams = rawQuery
    ? new URLSearchParams(rawQuery.startsWith('?') ? rawQuery : `?${rawQuery}`)
    : new URLSearchParams();

  if (hasProtectedParams(searchParams)) {
    return null;
  }

  // 1. Clean path route (excluding root '/')
  if (normalizedPath && normalizedPath !== '/') {
    const pathTarget = parsePublicPathOnly(normalizedPath);
    if (pathTarget) {
      return pathTarget;
    }
  }

  // 2. Hash route (#/online-lernen, #/pruefungen/telc/b2, #/?view=einstufungstest)
  const rawHash = (hash || '').trim().replace(/^#/, '');
  if (rawHash) {
    const [hashPathRaw, hashQueryRaw] = rawHash.split('?');
    if (hashQueryRaw) {
      const hashParams = new URLSearchParams(hashQueryRaw);
      if (hasProtectedParams(hashParams)) {
        return null;
      }
      const hashQueryTarget = parsePublicQueryParams(hashParams);
      if (hashQueryTarget) {
        return hashQueryTarget;
      }
    }
    const normalizedHashPath = normalizeRawPath(hashPathRaw);
    if (normalizedHashPath && normalizedHashPath !== '/') {
      const hashPathTarget = parsePublicPathOnly(normalizedHashPath);
      if (hashPathTarget) {
        return hashPathTarget;
      }
    }
  }

  // 3. Query parameter route (?view=online-lernen, ?view=einstufungstest, etc.)
  const queryTarget = parsePublicQueryParams(searchParams);
  if (queryTarget) {
    return queryTarget;
  }

  // 4. Plain home page ('/' with no conflicting protected or unknown path)
  if (!normalizedPath || normalizedPath === '/') {
    return { kind: 'home' };
  }

  return null;
}

/**
 * Serializes any `PublicRouteTarget` into its clean canonical URL pathname.
 */
export function serializePublicRoutePath(target: PublicRouteTarget): string {
  switch (target.kind) {
    case 'home':
      return PUBLIC_ROUTE_PATHS.home;
    case 'online-courses':
      return PUBLIC_ROUTE_PATHS.onlineCourses;
    case 'placement-test':
      return PUBLIC_ROUTE_PATHS.placementTest;
    case 'self-study':
      return PUBLIC_ROUTE_PATHS.selfStudy;
    case 'self-study-career':
      return PUBLIC_ROUTE_PATHS.selfStudyCareer;
    case 'self-study-oral-examiner':
      return PUBLIC_ROUTE_PATHS.selfStudyOralExaminer;
    case 'learn-level':
      return PUBLIC_ROUTE_PATHS.learnLevel;
    case 'learn-workspace':
      return `${PUBLIC_ROUTE_PATHS.learnLevel}/${target.level.toLowerCase()}`;
    case 'exam-level':
      return PUBLIC_ROUTE_PATHS.examLevel;
    case 'exam-provider':
      return `${PUBLIC_ROUTE_PATHS.examLevel}/${target.level.toLowerCase()}`;
    case 'exam-workspace': {
      const base = `${PUBLIC_ROUTE_PATHS.examLevel}/${target.provider}/${target.level.toLowerCase()}`;
      return target.skill ? `${base}/${target.skill}` : base;
    }
    case 'telc-b1-spezial':
      return PUBLIC_ROUTE_PATHS.telcB1Spezial;
    case 'telc-b2-spezial':
      return PUBLIC_ROUTE_PATHS.telcB2Spezial;
    case 'telc-b2-schreiben':
      return PUBLIC_ROUTE_PATHS.telcB2Schreiben;
    case 'telc-b2-spezial-2':
      return PUBLIC_ROUTE_PATHS.telcB2Spezial2;
    case 'lehrbuch':
      return PUBLIC_ROUTE_PATHS.lehrbuch;
    case 'leseprobe':
      return PUBLIC_ROUTE_PATHS.leseprobe;
    case 'leseprobe-a1':
      return PUBLIC_ROUTE_PATHS.leseprobeA1;
    case 'newsroom':
      return PUBLIC_ROUTE_PATHS.newsroom;
    case 'games':
      return PUBLIC_ROUTE_PATHS.games;
  }
}

/**
 * Returns true if the URL directly targets any public subpage (i.e. not `/`).
 * Used to bypass blocking intro modals and legacy query fallbacks on deep links.
 */
export function isNonHomePublicDeepLink(
  pathname: string = '/',
  search: string = '',
  hash: string = ''
): boolean {
  const parsed = parsePublicRouteFromLocation(pathname, search, hash);
  return parsed !== null && parsed.kind !== 'home';
}

/**
 * Builds a complete, shareable URL from a relative path and optional origin.
 */
export function buildPublicDirectUrl(
  path: string = '/',
  origin?: string | null
): string {
  const candidateOrigin =
    typeof origin === 'string' && /^https?:\/\/[^/\s]+/i.test(origin.trim())
      ? origin.trim().replace(/\/+$/, '')
      : PUBLIC_DEFAULT_ORIGIN;
  const cleanPath = normalizeRawPath(path) || '/';
  return cleanPath === '/' ? `${candidateOrigin}/` : `${candidateOrigin}${cleanPath}`;
}

/**
 * Returns the live shareable URL in the active browser environment for a given path
 * (or the current browser pathname when omitted).
 */
export function getCurrentPublicDirectUrl(pathOverride?: string | null): string {
  if (typeof window !== 'undefined' && window.location?.origin) {
    const resolvedPath =
      typeof pathOverride === 'string' && pathOverride.trim() !== ''
        ? pathOverride
        : window.location.pathname || '/';
    return buildPublicDirectUrl(resolvedPath, window.location.origin);
  }
  return buildPublicDirectUrl(pathOverride ?? '/', null);
}

export const PUBLIC_ROUTE_CHANGE_EVENT = 'gogermany:public-route-change';

/**
 * Updates the browser address bar URL via History API without triggering page reloads
 * or pushing redundant duplicate entries.
 */
export function syncBrowserPublicPath(
  canonicalPath: string,
  mode: 'push' | 'replace' = 'push'
): void {
  if (typeof window === 'undefined' || !window.history) return;
  const targetPath = normalizeRawPath(canonicalPath) || '/';
  const currentPath = normalizeRawPath(window.location.pathname) || '/';
  const hasExtraQueryOrHash = Boolean(window.location.search || window.location.hash);

  if (currentPath === targetPath && !hasExtraQueryOrHash) {
    return;
  }

  try {
    if (mode === 'replace') {
      window.history.replaceState(null, '', targetPath);
    } else {
      window.history.pushState(null, '', targetPath);
    }
    window.dispatchEvent(new Event(PUBLIC_ROUTE_CHANGE_EVENT));
  } catch {
    // Ignore SecurityError in sandboxed frames
  }
}

export function canUseNativeWebShare(): boolean {
  return (
    typeof navigator !== 'undefined' &&
    typeof navigator.share === 'function'
  );
}

export async function shareOrCopyPublicDirectLink(
  url: string,
  title: string = 'GoGermany · Deutsch lernen & Prüfungen'
): Promise<'shared' | 'copied' | 'cancelled' | 'failed'> {
  if (!url) return 'failed';
  if (canUseNativeWebShare()) {
    try {
      await navigator.share({ title, url });
      return 'shared';
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        return 'cancelled';
      }
      // Fall through to clipboard copy if share failed unexpectedly
    }
  }
  const copied = await copyDirectLinkToClipboard(url);
  return copied ? 'copied' : 'failed';
}

export { copyDirectLinkToClipboard };
