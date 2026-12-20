import type {
  DailyVocabGenerateRequest,
  DailyVocabItem,
  DailyVocabSet,
} from '../types/dailyVocab';
import { buildOfflineFallbackDailyVocabSet } from '../data/dailyVocabOfflineSets';
import {
  buildDailyVocabEndpointCandidates as buildDailyVocabEndpointCandidatesPure,
  extractDailyVocabItemsFromRawText,
  formatDailyVocabDebugDetail,
  formatDailyVocabDiagnosticTag,
  formatGermanDate,
  formatIsoDate,
  sanitizeDebugEndpointUrl,
  type DailyVocabDiagnosticInput,
  type DailyVocabEndpointAttempt,
  type EndpointCandidateOptions,
} from './dailyVocabLogic';
import { resolveAdminBearerToken } from './dozentenStudioStorage';
import { cleanOptionalApiKey } from './liveAiErrorDiagnosis';
import { DEFAULT_CLOUD_RUN_API_BASE } from './selectionTranslateLogic';

export {
  extractDailyVocabItemsFromRawText,
  formatDailyVocabDebugDetail,
  formatDailyVocabDiagnosticTag,
  sanitizeDebugEndpointUrl,
  type DailyVocabDiagnosticInput,
  type DailyVocabEndpointAttempt,
  type EndpointCandidateOptions,
};

export const DAILY_VOCAB_FETCH_TIMEOUT_MS = 28_000;

const DIRECT_GEMINI_MODELS = [
  'gemini-3.5-flash-lite',
  'gemini-helium',
  'gemini-4-hydrogen',
] as const;

export interface DailyVocabRequestOutcome {
  vocabSet: DailyVocabSet;
  isOfflineFallback: boolean;
  notice?: string;
  diagnosticTag?: string;
  failedUrl?: string;
  debugDetail?: string;
  attemptedEndpoints?: DailyVocabEndpointAttempt[];
}

function isHtmlPayload(raw: string, contentType: string): boolean {
  if (/text\/html/i.test(contentType)) return true;
  const trimmed = raw.trim().slice(0, 60).toLowerCase();
  return trimmed.startsWith('<!doctype') || trimmed.startsWith('<html');
}

function isValidHttpBase(raw?: string): string {
  const cleaned = (raw || '').trim().replace(/\/+$/, '');
  if (
    /^https:\/\/[^/\s]+/i.test(cleaned) ||
    /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(cleaned)
  ) {
    return cleaned;
  }
  return '';
}

function resolveCurrentHttpOrigin(originOverride?: string): string {
  if (originOverride !== undefined) {
    return isValidHttpBase(originOverride);
  }
  if (typeof window !== 'undefined' && /^https?:$/i.test(window.location.protocol)) {
    return isValidHttpBase(window.location.origin);
  }
  return '';
}

function readViteEnvVar(key: string): string {
  const env = (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env;
  return (env?.[key] || '').trim();
}

export function buildDailyVocabEndpointCandidates(
  path: string,
  options?: EndpointCandidateOptions
): string[] {
  return buildDailyVocabEndpointCandidatesPure(path, {
    ...options,
    fallbackCloudRunBase:
      options?.fallbackCloudRunBase !== undefined
        ? options.fallbackCloudRunBase
        : DEFAULT_CLOUD_RUN_API_BASE,
  });
}

export function buildAssistantFallbackVocabPrompt(req: DailyVocabGenerateRequest): string {
  const excluded =
    req.excludeWords.length > 0
      ? `Nutze KEINES dieser bereits bekannten Wörter: ${req.excludeWords.slice(0, 80).join(', ')}.`
      : '';

  if (req.level === 'A1') {
    return [
      `Erstelle GENAU 15 ganz leichte A1-Anfänger-Alltagswörter zum Thema "${req.topicLabel}" (Seed ${req.seed}).`,
      '8–9 Nomen mit Artikel (der/die/das ausgewogen) + Plural (z. B. "der Tisch, die Tische"), 4–5 Verben als "Infinitiv · ich ... / er ..." (z. B. "kaufen · ich kaufe / er kauft"), 2–3 Adjektive mit Gegenteil.',
      'explanationDe: NUR 2–4 leichte deutsche Wörter. exampleDe: kurzer A1-Präsens-Satz (5–8 Wörter). arabic: klares Hocharabisch.',
      excluded,
      'Antworte AUSSCHLIESSLICH mit gültigem JSON ohne Markdown:',
      '{"items":[{"word":"...","baseLemma":"...","partOfSpeech":"Nomen|Verb|Adjektiv|Ausdruck","explanationDe":"...","exampleDe":"...","arabic":"...","clozeSentence":"... _____ ...","clozeAnswer":"..."}]}',
    ]
      .filter(Boolean)
      .join('\n');
  }

  return [
    `Erstelle GENAU 15 einzigartige deutsche Wörter auf GER-Niveau ${req.level} zum Thema "${req.topicLabel}" (Seed ${req.seed}).`,
    'Nomen mit Artikel + Plural, Verben als "Infinitiv – Präteritum – Perfekt", Adjektive mit Gegenteil (↔).',
    'explanationDe: kurze deutsche Erklärung auf Niveau ' + req.level + '. exampleDe: natürlicher Beispielsatz (telc/Goethe). arabic: präzises Hocharabisch. clozeSentence: Satz mit genau einer Lücke "_____".',
    excluded,
    'Antworte AUSSCHLIESSLICH mit gültigem JSON ohne Markdown:',
    '{"items":[{"word":"...","baseLemma":"...","partOfSpeech":"Nomen|Verb|Adjektiv|Ausdruck","explanationDe":"...","exampleDe":"...","arabic":"...","clozeSentence":"... _____ ...","clozeAnswer":"..."}]}',
  ]
    .filter(Boolean)
    .join('\n');
}

export async function fetchWithTimeout(
  url: string,
  init: RequestInit,
  timeoutMs = DAILY_VOCAB_FETCH_TIMEOUT_MS
): Promise<Response> {
  const controller = new AbortController();
  const timer = globalThis.setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      ...init,
      signal: controller.signal,
    });
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw new Error(`Timeout nach ${Math.round(timeoutMs / 1000)}s`);
    }
    throw err;
  } finally {
    globalThis.clearTimeout(timer);
  }
}

function parseServerErrorDiagnostic(
  httpStatus: number,
  rawText: string,
  contentType: string,
  failedUrl: string
): DailyVocabDiagnosticInput {
  const cleanUrl = sanitizeDebugEndpointUrl(failedUrl);
  if (isHtmlPayload(rawText, contentType)) {
    return { httpStatus, isHtml: true, failedUrl: cleanUrl };
  }
  try {
    const parsed = JSON.parse(rawText.trim()) as Record<string, unknown>;
    const nestedError =
      parsed.error && typeof parsed.error === 'object'
        ? (parsed.error as Record<string, unknown>)
        : null;
    const reportedStatus =
      typeof parsed.httpStatus === 'number'
        ? parsed.httpStatus
        : typeof nestedError?.code === 'number'
          ? nestedError.code
          : httpStatus;
    const errorCode =
      typeof parsed.errorCode === 'string'
        ? parsed.errorCode
        : typeof nestedError?.status === 'string'
          ? nestedError.status
          : undefined;
    const rawMessage = [
      typeof parsed.error === 'string' ? parsed.error : '',
      typeof nestedError?.message === 'string' ? nestedError.message : '',
      typeof parsed.technicalError === 'string' ? parsed.technicalError : '',
    ]
      .filter(Boolean)
      .join(' ');
    return {
      httpStatus: reportedStatus,
      errorCode,
      rawMessage,
      failedUrl: cleanUrl,
    };
  } catch {
    return {
      httpStatus,
      isInvalidJson: httpStatus >= 200 && httpStatus < 300,
      rawMessage: rawText.slice(0, 160),
      failedUrl: cleanUrl,
    };
  }
}

export function classifyVocabFetchError(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err ?? '');
  return formatDailyVocabDiagnosticTag({
    isTimeout: /AbortError|Timeout|Zeitüberschreitung/i.test(raw),
    isNetwork: /NetworkError|Failed to fetch|Load failed|fetch/i.test(raw),
    rawMessage: raw,
  });
}

function isDefinitiveGeminiErrorTag(tag: string): boolean {
  return (
    tag === '401 Key fehlt' ||
    tag === '404 Modellname' ||
    tag === '429 Limit' ||
    tag === '503 Modell überlastet'
  );
}

function resolveFetchCredentials(url: string): RequestCredentials {
  const currentOrigin = resolveCurrentHttpOrigin();
  if (!url.startsWith('http://') && !url.startsWith('https://')) {
    return 'same-origin';
  }
  if (currentOrigin && url.startsWith(currentOrigin)) {
    return 'same-origin';
  }
  return 'omit';
}

/**
 * Failsafe Multi-Tier Daily Vocabulary Generator:
 * 1. Active same-origin + configured backend `/api/ai/daily-vocab`
 * 2. Admin-authenticated `/api/admin/dozenten-studio/daily-vocab` (if Bearer token exists)
 * 3. Existing GoGermany Gemini Assistant endpoint (`/api/ai-assistant`)
 * 4. Optional direct Gemini REST call (only on static hosts with `VITE_GEMINI_API_KEY`)
 * 5. Curated 15-word Offline Fallback Set (A1–C2) with exact failed endpoint URL in debug notice
 */
export async function requestGenerateDailyVocab(
  req: DailyVocabGenerateRequest,
  legacyAdminToken?: string | null
): Promise<DailyVocabRequestOutcome> {
  const now = new Date();
  const dateLabel = req.dateLabel || formatGermanDate(now);
  const dateIso = formatIsoDate(now);

  let token = '';
  try {
    token = await resolveAdminBearerToken(legacyAdminToken);
  } catch {
    token = '';
  }

  let primaryDiagnostic: DailyVocabDiagnosticInput | null = null;
  let definitiveStop = false;
  const attemptedEndpoints: DailyVocabEndpointAttempt[] = [];

  const recordDiagnostic = (diag: DailyVocabDiagnosticInput) => {
    const nextTag = formatDailyVocabDiagnosticTag(diag);
    const cleanUrl = sanitizeDebugEndpointUrl(diag.failedUrl);
    if (cleanUrl) {
      attemptedEndpoints.push({
        url: cleanUrl,
        httpStatus: diag.httpStatus,
        tag: nextTag,
      });
    }
    if (isDefinitiveGeminiErrorTag(nextTag)) {
      primaryDiagnostic = { ...diag, failedUrl: cleanUrl || diag.failedUrl };
      definitiveStop = true;
      return;
    }
    if (!primaryDiagnostic) {
      primaryDiagnostic = { ...diag, failedUrl: cleanUrl || diag.failedUrl };
      return;
    }
    const existingTag = formatDailyVocabDiagnosticTag(primaryDiagnostic);
    const isSpecific = (tag: string) =>
      isDefinitiveGeminiErrorTag(tag) ||
      tag === 'Ungültige KI-Antwort (JSON)' ||
      tag === '504 Timeout' ||
      tag === 'Timeout (Zeitüberschreitung)' ||
      tag.endsWith('KI-Server');
    if (!isSpecific(existingTag) && isSpecific(nextTag)) {
      primaryDiagnostic = { ...diag, failedUrl: cleanUrl || diag.failedUrl };
    }
  };

  const buildHeaders = (withAuth: boolean): Record<string, string> => {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    if (withAuth && token) {
      headers.Authorization = `Bearer ${token}`;
    }
    return headers;
  };

  const makeSuccess = (items: DailyVocabItem[]): DailyVocabRequestOutcome => ({
    vocabSet: {
      id: `dv-${dateIso}-${req.seed}`,
      dayNumber: req.dayNumber,
      dateIso,
      dateLabel,
      level: req.level,
      topicId: req.topicId,
      topicLabel: req.topicLabel,
      seed: req.seed,
      source: 'gemini',
      createdAt: now.toISOString(),
      items,
    },
    isOfflineFallback: false,
  });

  // TIER 1: Direct /api/ai/daily-vocab (same-origin Express backend first, then configured/Cloud Run fallback)
  const tier1Urls = buildDailyVocabEndpointCandidates('/api/ai/daily-vocab');
  for (const url of tier1Urls) {
    try {
      const response = await fetchWithTimeout(
        url,
        {
          method: 'POST',
          credentials: resolveFetchCredentials(url),
          headers: buildHeaders(false),
          body: JSON.stringify(req),
        },
        DAILY_VOCAB_FETCH_TIMEOUT_MS
      );
      const contentType = response.headers.get('content-type') || '';
      const rawText = await response.text();
      if (response.ok && !isHtmlPayload(rawText, contentType)) {
        const items = extractDailyVocabItemsFromRawText(rawText, req.level);
        if (items) {
          return makeSuccess(items);
        }
        recordDiagnostic({
          httpStatus: response.status,
          errorCode: 'INVALID_JSON',
          isInvalidJson: true,
          failedUrl: url,
        });
        continue;
      }
      recordDiagnostic(parseServerErrorDiagnostic(response.status, rawText, contentType, url));
      if (definitiveStop) {
        break;
      }
    } catch (err) {
      const rawMsg = err instanceof Error ? err.message : String(err ?? '');
      const isTimeout = /AbortError|Timeout/i.test(rawMsg);
      recordDiagnostic({
        isTimeout,
        isNetwork: !isTimeout,
        rawMessage: rawMsg,
        failedUrl: url,
      });
    }
  }

  // TIER 2: Admin route /api/admin/dozenten-studio/daily-vocab (only if Bearer token present & no definitive Gemini error)
  if (token && !definitiveStop) {
    const tier2Urls = buildDailyVocabEndpointCandidates(
      '/api/admin/dozenten-studio/daily-vocab'
    );
    for (const url of tier2Urls) {
      try {
        const response = await fetchWithTimeout(
          url,
          {
            method: 'POST',
            credentials: resolveFetchCredentials(url),
            headers: buildHeaders(true),
            body: JSON.stringify(req),
          },
          DAILY_VOCAB_FETCH_TIMEOUT_MS
        );
        const contentType = response.headers.get('content-type') || '';
        const rawText = await response.text();
        if (response.ok && !isHtmlPayload(rawText, contentType)) {
          const items = extractDailyVocabItemsFromRawText(rawText, req.level);
          if (items) {
            return makeSuccess(items);
          }
          recordDiagnostic({
            httpStatus: response.status,
            errorCode: 'INVALID_JSON',
            isInvalidJson: true,
            failedUrl: url,
          });
          continue;
        }
        recordDiagnostic(parseServerErrorDiagnostic(response.status, rawText, contentType, url));
        if (definitiveStop) {
          break;
        }
      } catch (err) {
        const rawMsg = err instanceof Error ? err.message : String(err ?? '');
        const isTimeout = /AbortError|Timeout/i.test(rawMsg);
        recordDiagnostic({
          isTimeout,
          isNetwork: !isTimeout,
          rawMessage: rawMsg,
          failedUrl: url,
        });
      }
    }
  }

  // TIER 3: Existing working GoGermany Gemini Assistant endpoint (/api/ai-assistant)
  if (token && !definitiveStop) {
    const tier3Urls = buildDailyVocabEndpointCandidates('/api/ai-assistant');
    const compactPrompt = buildAssistantFallbackVocabPrompt(req);
    for (const url of tier3Urls) {
      try {
        const response = await fetchWithTimeout(
          url,
          {
            method: 'POST',
            credentials: resolveFetchCredentials(url),
            headers: buildHeaders(true),
            body: JSON.stringify({
              messages: [{ role: 'user', text: compactPrompt }],
              context: {
                level: req.level,
                category: 'dozenten-studio',
                exerciseTitle: `Täglicher Wortschatz ${req.level}: ${req.topicLabel}`,
              },
            }),
          },
          DAILY_VOCAB_FETCH_TIMEOUT_MS
        );
        const contentType = response.headers.get('content-type') || '';
        const rawText = await response.text();
        if (response.ok && !isHtmlPayload(rawText, contentType)) {
          const items = extractDailyVocabItemsFromRawText(rawText, req.level);
          if (items) {
            return makeSuccess(items);
          }
          recordDiagnostic({
            httpStatus: response.status,
            errorCode: 'INVALID_JSON',
            isInvalidJson: true,
            failedUrl: url,
          });
          continue;
        }
        recordDiagnostic(parseServerErrorDiagnostic(response.status, rawText, contentType, url));
        if (definitiveStop) {
          break;
        }
      } catch (err) {
        const rawMsg = err instanceof Error ? err.message : String(err ?? '');
        const isTimeout = /AbortError|Timeout/i.test(rawMsg);
        recordDiagnostic({
          isTimeout,
          isNetwork: !isTimeout,
          rawMessage: rawMsg,
          failedUrl: url,
        });
      }
    }
  }

  // TIER 4: Optional direct Gemini REST fallback (only for static-only hosting when VITE_GEMINI_API_KEY is configured)
  const directGeminiKey = cleanOptionalApiKey(readViteEnvVar('VITE_GEMINI_API_KEY'));
  if (directGeminiKey && !definitiveStop) {
    const compactPrompt = buildAssistantFallbackVocabPrompt(req);
    for (const model of DIRECT_GEMINI_MODELS) {
      const directUrl = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
      try {
        const response = await fetchWithTimeout(
          directUrl,
          {
            method: 'POST',
            credentials: 'omit',
            headers: {
              'Content-Type': 'application/json',
              'x-goog-api-key': directGeminiKey,
            },
            body: JSON.stringify({
              contents: [{ role: 'user', parts: [{ text: compactPrompt }] }],
              generationConfig: {
                responseMimeType: 'application/json',
              },
            }),
          },
          DAILY_VOCAB_FETCH_TIMEOUT_MS
        );
        const contentType = response.headers.get('content-type') || '';
        const rawText = await response.text();
        if (response.ok && !isHtmlPayload(rawText, contentType)) {
          const items = extractDailyVocabItemsFromRawText(rawText, req.level);
          if (items) {
            return makeSuccess(items);
          }
          recordDiagnostic({
            httpStatus: response.status,
            errorCode: 'INVALID_JSON',
            isInvalidJson: true,
            failedUrl: directUrl,
          });
          continue;
        }
        recordDiagnostic(
          parseServerErrorDiagnostic(response.status, rawText, contentType, directUrl)
        );
        if (definitiveStop) {
          break;
        }
      } catch (err) {
        const rawMsg = err instanceof Error ? err.message : String(err ?? '');
        const isTimeout = /AbortError|Timeout/i.test(rawMsg);
        recordDiagnostic({
          isTimeout,
          isNetwork: !isTimeout,
          rawMessage: rawMsg,
          failedUrl: directUrl,
        });
      }
    }
  }

  // TIER 5: Curated 15-word Offline Fallback Set (A1 Anfänger-Modus through C2)
  const offlineSet = buildOfflineFallbackDailyVocabSet({
    level: req.level,
    topicId: req.topicId,
    topicLabel: req.topicLabel,
    dayNumber: req.dayNumber,
    seed: req.seed,
    usedWords: req.excludeWords,
    date: now,
  });

  const mergedDiagnostic: DailyVocabDiagnosticInput = {
    ...(primaryDiagnostic ?? { isNetwork: true }),
    attemptedEndpoints,
  };
  const diagnosticTag = formatDailyVocabDiagnosticTag(mergedDiagnostic);
  const failedUrl = sanitizeDebugEndpointUrl(
    mergedDiagnostic.failedUrl || attemptedEndpoints[0]?.url
  );
  const debugDetail = formatDailyVocabDebugDetail(mergedDiagnostic);

  return {
    vocabSet: offlineSet,
    isOfflineFallback: true,
    diagnosticTag,
    failedUrl: failedUrl || undefined,
    debugDetail: debugDetail || undefined,
    attemptedEndpoints,
    notice: `Offline-Modus aktiv – vorgefertigtes Set geladen (${diagnosticTag}).`,
  };
}
