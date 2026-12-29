export const PLACEMENT_TEST_ROUTE_PATH = '/einstufungstest';
export const PLACEMENT_TEST_DEFAULT_ORIGIN = 'https://www.gogermany.club';

const PLACEMENT_PATH_SLUGS = new Set([
  '/einstufungstest',
  '/placement-test',
  '/einstufungstest-deutsch',
]);

const PLACEMENT_VIEW_VALUES = new Set([
  'einstufungstest',
  'placement-test',
  'placement',
]);

function normalizePath(rawPath: string | null | undefined): string {
  if (!rawPath) return '';
  const trimmed = rawPath.trim().toLowerCase();
  if (!trimmed) return '';
  const withLeadingSlash = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  const withoutTrailing = withLeadingSlash.replace(/\/+$/, '');
  return withoutTrailing || '/';
}

function normalizeHashRoute(rawHash: string | null | undefined): string {
  if (!rawHash) return '';
  const cleaned = rawHash.trim().replace(/^#/, '');
  if (!cleaned) return '';
  const pathOnly = cleaned.split('?')[0] ?? '';
  return normalizePath(pathOnly);
}

/**
 * Checks whether the current URL targets the public GoGermany Einstufungstest Deutsch (A1–B2).
 *
 * Supported direct links (all publicly accessible without login):
 * - Path route: `/einstufungstest` (also `/einstufungstest/`, `/placement-test`)
 * - Query param: `?view=einstufungstest` (also `?view=placement-test`, `?einstufungstest=1`)
 * - Hash route: `#/einstufungstest` (also `#einstufungstest`, `#/placement-test`)
 */
export function isPlacementTestRouteTarget(
  pathname: string = '',
  search: string = '',
  hash: string = ''
): boolean {
  const normalizedPath = normalizePath(pathname);
  if (PLACEMENT_PATH_SLUGS.has(normalizedPath)) {
    return true;
  }

  const normalizedHash = normalizeHashRoute(hash);
  if (PLACEMENT_PATH_SLUGS.has(normalizedHash)) {
    return true;
  }

  const rawQuery = (search || '').trim();
  if (rawQuery) {
    const params = new URLSearchParams(rawQuery.startsWith('?') ? rawQuery : `?${rawQuery}`);
    const viewParam = (params.get('view') ?? '').trim().toLowerCase();
    if (PLACEMENT_VIEW_VALUES.has(viewParam)) {
      return true;
    }
    const flagParam = (params.get('einstufungstest') ?? '').trim().toLowerCase();
    if (flagParam === '1' || flagParam === 'true' || flagParam === 'yes') {
      return true;
    }
  }

  // Also support query parameters nested inside hash routes (e.g. #/?view=einstufungstest)
  const hashQueryIdx = (hash || '').indexOf('?');
  if (hashQueryIdx !== -1) {
    const hashParams = new URLSearchParams(hash.slice(hashQueryIdx + 1));
    const hashView = (hashParams.get('view') ?? '').trim().toLowerCase();
    if (PLACEMENT_VIEW_VALUES.has(hashView)) {
      return true;
    }
  }

  return false;
}

/**
 * Builds the canonical, directly shareable URL for the GoGermany Einstufungstest (A1–B2).
 * Uses the active browser origin when available (e.g. https://gogermany.club/einstufungstest),
 * falling back to https://www.gogermany.club/einstufungstest.
 */
export function buildPlacementTestDirectUrl(origin?: string | null): string {
  const candidate =
    typeof origin === 'string' && /^https?:\/\/[^/\s]+/i.test(origin.trim())
      ? origin.trim().replace(/\/+$/, '')
      : PLACEMENT_TEST_DEFAULT_ORIGIN;
  return `${candidate}${PLACEMENT_TEST_ROUTE_PATH}`;
}

/**
 * Returns the live shareable placement test URL for the current browser environment.
 */
export function getCurrentPlacementTestDirectUrl(): string {
  if (typeof window !== 'undefined' && window.location?.origin) {
    return buildPlacementTestDirectUrl(window.location.origin);
  }
  return buildPlacementTestDirectUrl(null);
}

/**
 * Copies text to clipboard using the modern Clipboard API with a reliable
 * DOM textarea fallback for iframe / restricted browser contexts.
 */
export async function copyDirectLinkToClipboard(url: string): Promise<boolean> {
  if (!url) return false;
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(url);
      return true;
    } catch {
      // Fall through to execCommand fallback
    }
  }
  if (typeof document !== 'undefined') {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = url;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      textarea.style.pointerEvents = 'none';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      const ok = document.execCommand('copy');
      textarea.remove();
      return ok;
    } catch {
      return false;
    }
  }
  return false;
}
