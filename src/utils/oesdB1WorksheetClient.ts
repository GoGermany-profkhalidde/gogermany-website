import { getLocalOesdB1FreeSampleFallback } from '../data/oesdB1FreeSampleFallbacks.ts';
import type {
  OesdB1GeneratedWorksheet,
  OesdB1WorksheetRequest,
} from '../types/oesdB1Library.ts';
import { validateOesdB1WorksheetShape } from './oesdB1LibraryLogic.ts';
import {
  buildOesdB1CacheKey,
  type OesdB1WorksheetCacheKey,
  readWorksheetFromMemoryOrLocal,
  readWorksheetFromOptionalSupabase,
  writeWorksheetToLocalCache,
  writeWorksheetToOptionalSupabase,
} from './oesdB1WorksheetCache.ts';

export type OesdB1WorksheetSource =
  | 'local-cache'
  | 'supabase-cache'
  | 'api'
  | 'local-fallback';

export interface OesdB1WorksheetLoadResult {
  worksheet: OesdB1GeneratedWorksheet;
  source: OesdB1WorksheetSource;
  fallbackDetail?: string;
}

export interface RequestOesdB1WorksheetOptions {
  forceRefresh?: boolean;
}

export function formatOesdB1ErrorDetail(
  status: number,
  errorCode?: string,
  rawReason?: string
): string {
  const normalizedCode = (errorCode || '').trim().toUpperCase();

  if (status === 429 || normalizedCode === 'QUOTA_EXCEEDED' || normalizedCode === 'RATE_LIMITED') {
    return 'HTTP 429 · Rate exceeded';
  }
  if (status === 0 || normalizedCode === 'NETWORK_ERROR') {
    return 'Netzwerkfehler · Server nicht erreichbar';
  }
  if (status === 408 || normalizedCode === 'TIMEOUT') {
    return 'HTTP 408 · Zeitüberschreitung';
  }
  if (status === 503 || normalizedCode === 'MISSING_API_KEY') {
    return 'HTTP 503 · KI-Dienst vorübergehend nicht verfügbar';
  }
  if (status >= 500) {
    const suffix = normalizedCode ? normalizedCode.replace(/_/g, ' ') : 'Serverfehler';
    return `HTTP ${status} · ${suffix}`;
  }
  if (status >= 400) {
    const suffix = normalizedCode
      ? normalizedCode.replace(/_/g, ' ')
      : rawReason && rawReason.length <= 48
        ? rawReason
        : 'Anfragefehler';
    return `HTTP ${status} · ${suffix}`;
  }
  return normalizedCode || 'Unbekannter Fehler';
}

export function shouldUseFreeSampleFallback(status: number, errorCode?: string): boolean {
  const normalizedCode = (errorCode || '').trim().toUpperCase();
  if (status === 429 || status === 0 || status === 408 || status >= 500) {
    return true;
  }
  return (
    normalizedCode === 'QUOTA_EXCEEDED' ||
    normalizedCode === 'RATE_LIMITED' ||
    normalizedCode === 'NETWORK_ERROR' ||
    normalizedCode === 'TIMEOUT' ||
    normalizedCode === 'UPSTREAM_ERROR' ||
    normalizedCode === 'INVALID_PAYLOAD' ||
    normalizedCode === 'MISSING_API_KEY'
  );
}

export class OesdB1WorksheetApiError extends Error {
  readonly status: number;
  readonly errorCode?: string;
  readonly detail: string;

  constructor(status: number, message: string, errorCode?: string) {
    super(message);
    this.name = 'OesdB1WorksheetApiError';
    this.status = status;
    this.errorCode = errorCode;
    this.detail = formatOesdB1ErrorDetail(status, errorCode, message);
  }
}

const REQUEST_TIMEOUT_MS = 55_000;
const inFlightRequests = new Map<string, Promise<OesdB1WorksheetLoadResult>>();

export function getOesdB1CacheKeyFromRequest(
  payload: Pick<OesdB1WorksheetRequest, 'module' | 'part' | 'topicId'>
): OesdB1WorksheetCacheKey {
  return {
    exam: 'oesd',
    level: 'B1',
    module: payload.module,
    part: payload.part,
    topicId: payload.topicId,
  };
}

export function getCachedOesdB1WorksheetSync(
  payload: Pick<OesdB1WorksheetRequest, 'module' | 'part' | 'topicId'>
): OesdB1GeneratedWorksheet | null {
  return readWorksheetFromMemoryOrLocal(getOesdB1CacheKeyFromRequest(payload));
}

export async function requestOesdB1Worksheet(
  payload: OesdB1WorksheetRequest,
  options?: RequestOesdB1WorksheetOptions
): Promise<OesdB1WorksheetLoadResult> {
  const forceRefresh = Boolean(options?.forceRefresh);
  const cacheKey = getOesdB1CacheKeyFromRequest(payload);
  const canonicalKey = buildOesdB1CacheKey(cacheKey);

  // Layer 1 + 2: Instant memory / localStorage hit (0 network calls)
  if (!forceRefresh) {
    const localCached = readWorksheetFromMemoryOrLocal(cacheKey);
    if (localCached) {
      return { worksheet: localCached, source: 'local-cache' };
    }
  }

  const inFlightKey = `${canonicalKey}:${forceRefresh ? (payload.variantSeed ?? 'refresh') : 'default'}`;
  const existingPromise = inFlightRequests.get(inFlightKey);
  if (existingPromise) {
    return existingPromise;
  }

  const promise = (async (): Promise<OesdB1WorksheetLoadResult> => {
    // Layer 3: Optional Supabase remote cache (only active when VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY are set)
    if (!forceRefresh) {
      const supabaseCached = await readWorksheetFromOptionalSupabase(cacheKey);
      if (supabaseCached) {
        return { worksheet: supabaseCached, source: 'supabase-cache' };
      }
    }

    const controller = new AbortController();
    const timeoutId = globalThis.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      let response: Response;
      try {
        response = await fetch('/api/ai/oesd-b1-worksheet', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
          signal: controller.signal,
        });
      } catch (fetchErr) {
        const isAbort =
          fetchErr instanceof Error &&
          (fetchErr.name === 'AbortError' || fetchErr.message.toLowerCase().includes('abort'));
        throw isAbort
          ? new OesdB1WorksheetApiError(
              408,
              'Die Anfrage hat zu lange gedauert. Bitte versuche es in einem Moment erneut.',
              'TIMEOUT'
            )
          : new OesdB1WorksheetApiError(
              0,
              'Keine Verbindung zum GoGermany-Server. Bitte prüfe deine Internetverbindung und versuche es erneut.',
              'NETWORK_ERROR'
            );
      }

      let data: unknown = null;
      try {
        data = await response.json();
      } catch {
        data = null;
      }

      if (!response.ok) {
        const errObj = (data ?? {}) as { error?: string; errorCode?: string };
        const fallbackMsg =
          response.status === 429
            ? 'Das KI-Anfragelimit wurde kurzzeitig erreicht. Bitte warte einen Moment und versuche es erneut.'
            : 'Die ÖSD-B1-Übung konnte nicht erzeugt werden. Bitte versuche es erneut.';
        throw new OesdB1WorksheetApiError(
          response.status,
          errObj.error || fallbackMsg,
          errObj.errorCode || (response.status === 429 ? 'QUOTA_EXCEEDED' : undefined)
        );
      }

      if (!validateOesdB1WorksheetShape(data)) {
        throw new OesdB1WorksheetApiError(
          502,
          'Die erhaltene Übung war unvollständig. Bitte klicke auf „Erneut versuchen“.',
          'INVALID_PAYLOAD'
        );
      }

      writeWorksheetToLocalCache(cacheKey, data);
      void writeWorksheetToOptionalSupabase(cacheKey, data);
      return { worksheet: data, source: 'api' };
    } catch (err) {
      const apiErr =
        err instanceof OesdB1WorksheetApiError
          ? err
          : new OesdB1WorksheetApiError(
              0,
              'Die ÖSD-B1-Übung konnte gerade nicht geladen werden.',
              'NETWORK_ERROR'
            );

      // Automatic local fallback for the 4 free sample exercises (incl. Teil 2 Nr. 1 „Eine Führung durch das Deutsche Museum“)
      if (shouldUseFreeSampleFallback(apiErr.status, apiErr.errorCode)) {
        const localFallback = getLocalOesdB1FreeSampleFallback(
          payload.module,
          payload.part,
          payload.topicId
        );
        if (localFallback) {
          return {
            worksheet: localFallback,
            source: 'local-fallback',
            fallbackDetail: apiErr.detail,
          };
        }
      }

      throw apiErr;
    } finally {
      globalThis.clearTimeout(timeoutId);
    }
  })();

  inFlightRequests.set(inFlightKey, promise);
  try {
    return await promise;
  } finally {
    inFlightRequests.delete(inFlightKey);
  }
}
