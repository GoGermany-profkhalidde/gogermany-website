export type OesdB1AudioProbeStatus =
  | 'ok'
  | 'wrong_base_path'
  | 'missing_file'
  | 'network_error';

export interface OesdB1AudioProbeAttempt {
  path: string;
  method: 'HEAD' | 'GET';
  httpStatus: number | null;
  contentType: string | null;
  isSpaHtmlFallback: boolean;
  isValidAudio: boolean;
  networkError?: string;
}

export interface OesdB1AudioProbeResult {
  status: OesdB1AudioProbeStatus;
  checkedPath: string;
  resolvedSrc: string;
  httpStatus: number | null;
  contentType: string | null;
  isSpaHtmlFallback: boolean;
  attempts: OesdB1AudioProbeAttempt[];
  diagnosisDe: string;
}

export interface ProbeOesdB1AudioOptions {
  fetchImpl?: typeof fetch;
  baseUrl?: string;
  signal?: AbortSignal;
}

const EXTERNAL_PROTOCOL_RE = /^(https?:|blob:|data:)/i;

/**
 * Normalizes a local B1 ÖSD Hören MP3 path so it always starts with a single `/`
 * and never contains an accidental `/public/` prefix (Vite serves `public/` at `/`).
 */
export function normalizeOesdB1AudioPath(audioSrc: string): string {
  const trimmed = audioSrc.trim();
  if (!trimmed) return '';
  if (EXTERNAL_PROTOCOL_RE.test(trimmed)) return trimmed;

  let cleaned = trimmed.replace(/\\/g, '/').replace(/^\.\//, '');
  cleaned = cleaned.replace(/^\/+/, '');
  if (cleaned.startsWith('public/')) {
    cleaned = cleaned.slice('public/'.length);
  }
  cleaned = cleaned.replace(/\/{2,}/g, '/');
  return `/${cleaned}`;
}

/**
 * Builds the ordered list of candidate URLs to probe:
 * 1. Canonical root-relative path (`/audio/osd-b1-hoeren/<file>.mp3`)
 * 2. Subpath-prefixed path if Vite `BASE_URL` is non-root
 * 3. Diagnostic alternate paths (`/public/audio/...`, `/assets/audio/...`)
 *    to distinguish a wrong base path from a genuinely missing file.
 */
export function buildOesdB1AudioCandidatePaths(audioSrc: string, baseUrl = '/'): string[] {
  const primary = normalizeOesdB1AudioPath(audioSrc);
  if (!primary) return [];
  if (EXTERNAL_PROTOCOL_RE.test(primary)) return [primary];

  const candidates: string[] = [primary];

  const normalizedBase = baseUrl.trim().replace(/\/+$/, '');
  if (normalizedBase && normalizedBase !== '/') {
    const prefixed = `${normalizedBase.startsWith('/') ? normalizedBase : `/${normalizedBase}`}${primary}`;
    if (!candidates.includes(prefixed)) {
      candidates.push(prefixed);
    }
  }

  if (primary.startsWith('/audio/')) {
    const withPublicPrefix = `/public${primary}`;
    const withAssetsPrefix = `/assets${primary}`;
    if (!candidates.includes(withPublicPrefix)) {
      candidates.push(withPublicPrefix);
    }
    if (!candidates.includes(withAssetsPrefix)) {
      candidates.push(withAssetsPrefix);
    }
  }

  return candidates;
}

/**
 * Validates whether an HTTP response is actually an audio asset and NOT an SPA
 * `index.html` fallback (Vite dev / Express SPA return HTTP 200 + `text/html`
 * for missing static paths).
 */
export function isValidAudioHttpResponse(status: number, contentType: string | null): boolean {
  if (status < 200 || status >= 300) return false;
  const normalizedType = (contentType ?? '').split(';')[0].trim().toLowerCase();
  if (!normalizedType) return false;
  return normalizedType.startsWith('audio/') || normalizedType === 'application/octet-stream';
}

export function isSpaHtmlFallbackResponse(status: number, contentType: string | null): boolean {
  if (status < 200 || status >= 300) return false;
  const normalizedType = (contentType ?? '').split(';')[0].trim().toLowerCase();
  return normalizedType === 'text/html' || normalizedType === 'application/xhtml+xml';
}

export function formatMediaErrorCodeDe(code: number | null | undefined): string {
  switch (code) {
    case 1:
      return 'MEDIA_ERR_ABORTED (1)';
    case 2:
      return 'MEDIA_ERR_NETWORK (2)';
    case 3:
      return 'MEDIA_ERR_DECODE (3)';
    case 4:
      return 'MEDIA_ERR_SRC_NOT_SUPPORTED (4)';
    default:
      return 'Audio-Element konnte Quelle nicht laden';
  }
}

async function probeSinglePath(
  path: string,
  fetchImpl: typeof fetch,
  signal?: AbortSignal
): Promise<OesdB1AudioProbeAttempt> {
  try {
    let method: 'HEAD' | 'GET' = 'HEAD';
    let response = await fetchImpl(path, {
      method: 'HEAD',
      cache: 'no-store',
      signal,
    });

    if (response.status === 405 || response.status === 501) {
      method = 'GET';
      response = await fetchImpl(path, {
        method: 'GET',
        headers: { Range: 'bytes=0-0' },
        cache: 'no-store',
        signal,
      });
    }

    const contentType = response.headers.get('content-type');
    const valid = isValidAudioHttpResponse(response.status, contentType);
    const htmlFallback = isSpaHtmlFallbackResponse(response.status, contentType);

    return {
      path,
      method,
      httpStatus: response.status,
      contentType,
      isSpaHtmlFallback: htmlFallback,
      isValidAudio: valid,
    };
  } catch (err) {
    return {
      path,
      method: 'HEAD',
      httpStatus: null,
      contentType: null,
      isSpaHtmlFallback: false,
      isValidAudio: false,
      networkError: err instanceof Error ? err.message : String(err),
    };
  }
}

/**
 * Probes the exercise's MP3 path via `fetch` (HEAD with GET-Range fallback)
 * and checks Content-Type so SPA HTML fallbacks are never mistaken for real audio.
 * If the primary path fails, probes alternate base paths to diagnose whether
 * the file is genuinely missing or located under a different base path.
 */
export async function probeOesdB1AudioFile(
  audioSrc: string,
  options: ProbeOesdB1AudioOptions = {}
): Promise<OesdB1AudioProbeResult> {
  const fetchImpl = options.fetchImpl ?? globalThis.fetch;
  const baseUrl = options.baseUrl ?? '/';
  const candidates = buildOesdB1AudioCandidatePaths(audioSrc, baseUrl);
  const primaryPath = candidates[0] ?? normalizeOesdB1AudioPath(audioSrc);

  if (!primaryPath || typeof fetchImpl !== 'function') {
    return {
      status: 'missing_file',
      checkedPath: primaryPath,
      resolvedSrc: primaryPath,
      httpStatus: null,
      contentType: null,
      isSpaHtmlFallback: false,
      attempts: [],
      diagnosisDe: 'Kein gültiger Audio-Pfad zum Prüfen vorhanden.',
    };
  }

  const attempts: OesdB1AudioProbeAttempt[] = [];
  const primaryAttempt = await probeSinglePath(primaryPath, fetchImpl, options.signal);
  attempts.push(primaryAttempt);

  if (primaryAttempt.isValidAudio) {
    return {
      status: 'ok',
      checkedPath: primaryPath,
      resolvedSrc: primaryPath,
      httpStatus: primaryAttempt.httpStatus,
      contentType: primaryAttempt.contentType,
      isSpaHtmlFallback: false,
      attempts,
      diagnosisDe: 'MP3 über Basis-Pfad erfolgreich erreichbar.',
    };
  }

  // Primary failed or returned SPA HTML fallback — test alternate base paths
  for (const altPath of candidates.slice(1)) {
    if (options.signal?.aborted) break;
    const altAttempt = await probeSinglePath(altPath, fetchImpl, options.signal);
    attempts.push(altAttempt);

    if (altAttempt.isValidAudio) {
      return {
        status: 'wrong_base_path',
        checkedPath: primaryPath,
        resolvedSrc: altPath,
        httpStatus: altAttempt.httpStatus,
        contentType: altAttempt.contentType,
        isSpaHtmlFallback: false,
        attempts,
        diagnosisDe: `Basis-Pfad wich ab — MP3 unter ${altPath} gefunden und automatisch geladen.`,
      };
    }
  }

  const allNetworkErrors = attempts.every((a) => a.httpStatus === null && Boolean(a.networkError));
  if (allNetworkErrors) {
    return {
      status: 'network_error',
      checkedPath: primaryPath,
      resolvedSrc: primaryPath,
      httpStatus: null,
      contentType: null,
      isSpaHtmlFallback: false,
      attempts,
      diagnosisDe: 'Audio-Pfad konnte wegen Netzwerk-/Abruf-Fehler nicht geprüft werden.',
    };
  }

  const diagnosisDe = primaryAttempt.isSpaHtmlFallback
    ? 'Datei fehlt im Projekt (public/audio/osd-b1-hoeren/): Server liefert HTTP 200 text/html (SPA-Fallback statt audio/mpeg). Basis-Pfad ist korrekt.'
    : primaryAttempt.httpStatus === 404
      ? 'Datei fehlt im Projekt (public/audio/osd-b1-hoeren/): HTTP 404 Not Found. Basis-Pfad ist korrekt.'
      : `Datei nicht als Audio verfügbar (HTTP ${primaryAttempt.httpStatus ?? '—'} · ${primaryAttempt.contentType ?? 'kein Content-Type'}).`;

  return {
    status: 'missing_file',
    checkedPath: primaryPath,
    resolvedSrc: primaryPath,
    httpStatus: primaryAttempt.httpStatus,
    contentType: primaryAttempt.contentType,
    isSpaHtmlFallback: primaryAttempt.isSpaHtmlFallback,
    attempts,
    diagnosisDe,
  };
}
