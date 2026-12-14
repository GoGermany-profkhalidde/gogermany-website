import type {
  DailyVocabGenerateRequest,
  DailyVocabItem,
  DailyVocabPartOfSpeech,
  DailyVocabSet,
} from '../types/dailyVocab';
import { buildOfflineFallbackDailyVocabSet } from '../data/dailyVocabOfflineSets';
import {
  formatDailyVocabDiagnosticTag,
  formatGermanDate,
  formatIsoDate,
  type DailyVocabDiagnosticInput,
} from './dailyVocabLogic';
import { resolveApiUrl } from './apiClient';
import { resolveAdminBearerToken } from './dozentenStudioStorage';
import { resolveSelectionTranslateApiUrl } from './selectionTranslateLogic';

export { formatDailyVocabDiagnosticTag, type DailyVocabDiagnosticInput };

export const DAILY_VOCAB_FETCH_TIMEOUT_MS = 28_000;

export interface DailyVocabRequestOutcome {
  vocabSet: DailyVocabSet;
  isOfflineFallback: boolean;
  notice?: string;
  diagnosticTag?: string;
}

const VALID_POS = new Set<DailyVocabPartOfSpeech>([
  'Nomen',
  'Verb',
  'Adjektiv',
  'Ausdruck',
]);

function isHtmlPayload(raw: string, contentType: string): boolean {
  if (/text\/html/i.test(contentType)) return true;
  const trimmed = raw.trim().slice(0, 60).toLowerCase();
  return trimmed.startsWith('<!doctype') || trimmed.startsWith('<html');
}

function sanitizeField(raw: unknown, maxLen: number): string {
  if (typeof raw !== 'string') return '';
  return raw.replace(/\s+/g, ' ').trim().slice(0, maxLen);
}

function normalizePos(raw: unknown): DailyVocabPartOfSpeech {
  const s = typeof raw === 'string' ? raw.trim() : '';
  return VALID_POS.has(s as DailyVocabPartOfSpeech)
    ? (s as DailyVocabPartOfSpeech)
    : 'Nomen';
}

function ensureClozeSentence(
  clozeSentence: string,
  clozeAnswer: string,
  fallbackExample: string
): string {
  if (clozeSentence.includes('_____')) return clozeSentence;
  if (clozeAnswer) {
    const escaped = clozeAnswer.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`\\b${escaped}\\b`, 'i');
    if (regex.test(fallbackExample)) {
      return fallbackExample.replace(regex, '_____');
    }
  }
  return clozeSentence ? `${clozeSentence} _____` : 'Bitte ergänzen Sie: _____';
}

/**
 * Extracts and normalizes up to 15 DailyVocabItems from either direct `/daily-vocab` JSON
 * or wrapped `/api/ai-assistant` JSON (`{ reply: "{ \"items\": [...] }" }`).
 */
export function extractDailyVocabItemsFromRawText(rawText: string): DailyVocabItem[] | null {
  const trimmed = rawText.trim();
  if (!trimmed) return null;

  const tryParseJson = (input: string): unknown => {
    const cleaned = input
      .trim()
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/\s*```$/i, '')
      .trim();
    try {
      return JSON.parse(cleaned);
    } catch {
      const start = cleaned.indexOf('{');
      const end = cleaned.lastIndexOf('}');
      if (start >= 0 && end > start) {
        try {
          return JSON.parse(cleaned.slice(start, end + 1));
        } catch {
          return null;
        }
      }
      return null;
    }
  };

  let parsed = tryParseJson(trimmed);
  if (!parsed || typeof parsed !== 'object') return null;

  const rec = parsed as Record<string, unknown>;
  // Unwrap /api/ai-assistant envelope `{ reply: "..." }` or `{ text: "..." }`
  if (!Array.isArray(rec.items)) {
    const nested =
      typeof rec.reply === 'string'
        ? rec.reply
        : typeof rec.text === 'string'
          ? rec.text
          : typeof rec.answer === 'string'
            ? rec.answer
            : '';
    if (nested) {
      parsed = tryParseJson(nested);
    }
  }

  if (!parsed || typeof parsed !== 'object') return null;
  const rawItems = (parsed as Record<string, unknown>).items;
  if (!Array.isArray(rawItems) || rawItems.length === 0) return null;

  const seen = new Set<string>();
  const normalized: DailyVocabItem[] = [];

  for (const entry of rawItems) {
    if (!entry || typeof entry !== 'object') continue;
    const obj = entry as Record<string, unknown>;
    const word = sanitizeField(obj.word, 160);
    const baseLemma =
      sanitizeField(obj.baseLemma, 90) || word.split(/[,–↔·]/)[0].trim();
    const explanationDe = sanitizeField(obj.explanationDe, 240);
    const exampleDe = sanitizeField(obj.exampleDe, 280);
    const arabic = sanitizeField(obj.arabic, 160);
    const clozeAnswer = sanitizeField(obj.clozeAnswer, 80) || baseLemma;
    const clozeSentence = ensureClozeSentence(
      sanitizeField(obj.clozeSentence, 280),
      clozeAnswer,
      exampleDe
    );
    const partOfSpeech = normalizePos(obj.partOfSpeech);

    if (!word || !explanationDe || !exampleDe || !arabic) continue;
    const key = baseLemma.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);

    normalized.push({
      index: normalized.length + 1,
      word,
      baseLemma,
      partOfSpeech,
      explanationDe,
      exampleDe,
      arabic,
      clozeSentence,
      clozeAnswer,
    });
    if (normalized.length === 15) break;
  }

  return normalized.length >= 10 ? normalized : null;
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

function buildOrderedEndpointCandidates(path: string): string[] {
  const local = resolveApiUrl(path);
  const remote = resolveSelectionTranslateApiUrl(path);
  const list: string[] = [];
  for (const url of [local, remote]) {
    if (url && !list.includes(url)) {
      list.push(url);
    }
  }
  return list;
}

function parseServerErrorDiagnostic(
  httpStatus: number,
  rawText: string,
  contentType: string
): DailyVocabDiagnosticInput {
  if (isHtmlPayload(rawText, contentType)) {
    return { httpStatus, isHtml: true };
  }
  try {
    const parsed = JSON.parse(rawText.trim()) as Record<string, unknown>;
    const reportedStatus =
      typeof parsed.httpStatus === 'number' ? parsed.httpStatus : httpStatus;
    const errorCode =
      typeof parsed.errorCode === 'string' ? parsed.errorCode : undefined;
    const rawMessage = [
      typeof parsed.error === 'string' ? parsed.error : '',
      typeof parsed.technicalError === 'string' ? parsed.technicalError : '',
    ]
      .filter(Boolean)
      .join(' ');
    return {
      httpStatus: reportedStatus,
      errorCode,
      rawMessage,
    };
  } catch {
    return {
      httpStatus,
      rawMessage: rawText.slice(0, 160),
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

/**
 * Failsafe Multi-Tier Daily Vocabulary Generator:
 * 1. Direct `/api/ai/daily-vocab` (identical pattern to working KI-Korrektur `/api/ai/evaluate-b2-schreiben`)
 * 2. Admin-authenticated `/api/admin/dozenten-studio/daily-vocab` (if Bearer token exists)
 * 3. Existing GoGermany Gemini Assistant endpoint (`/api/ai-assistant`)
 * 4. Curated 15-word Offline Fallback Set (A1 Anfänger-Modus through C2) with clear technical diagnosis tag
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
  const recordDiagnostic = (diag: DailyVocabDiagnosticInput) => {
    // Prefer specific API diagnostics (401/404 model/429/503) over generic fallback 404/HTML
    if (!primaryDiagnostic) {
      primaryDiagnostic = diag;
      return;
    }
    const existingTag = formatDailyVocabDiagnosticTag(primaryDiagnostic);
    const nextTag = formatDailyVocabDiagnosticTag(diag);
    const isSpecific = (tag: string) =>
      tag === '401 Key fehlt' ||
      tag === '404 Modellname' ||
      tag === '429 Limit' ||
      tag === '503 Modell überlastet';
    if (!isSpecific(existingTag) && isSpecific(nextTag)) {
      primaryDiagnostic = diag;
    }
  };

  const buildHeaders = (withAuth: boolean): Record<string, string> => {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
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

  // TIER 1: Direct /api/ai/daily-vocab (same fast pattern as working KI-Korrektur)
  const tier1Urls = buildOrderedEndpointCandidates('/api/ai/daily-vocab');
  for (const url of tier1Urls) {
    try {
      const response = await fetchWithTimeout(
        url,
        {
          method: 'POST',
          credentials: 'same-origin',
          headers: buildHeaders(Boolean(token)),
          body: JSON.stringify(req),
        },
        DAILY_VOCAB_FETCH_TIMEOUT_MS
      );
      const contentType = response.headers.get('content-type') || '';
      const rawText = await response.text();
      if (response.ok && !isHtmlPayload(rawText, contentType)) {
        const items = extractDailyVocabItemsFromRawText(rawText);
        if (items) {
          return makeSuccess(items);
        }
      }
      recordDiagnostic(parseServerErrorDiagnostic(response.status, rawText, contentType));
      // If server returned definitive auth/quota error on primary host, no need to spam other tiers
      if (response.status === 401 || response.status === 429) {
        break;
      }
    } catch (err) {
      const rawMsg = err instanceof Error ? err.message : String(err ?? '');
      recordDiagnostic({
        isTimeout: /AbortError|Timeout/i.test(rawMsg),
        isNetwork: true,
        rawMessage: rawMsg,
      });
    }
  }

  // TIER 2: Admin route /api/admin/dozenten-studio/daily-vocab (only if Bearer token present)
  if (token) {
    const tier2Urls = buildOrderedEndpointCandidates(
      '/api/admin/dozenten-studio/daily-vocab'
    );
    for (const url of tier2Urls) {
      try {
        const response = await fetchWithTimeout(
          url,
          {
            method: 'POST',
            credentials: 'same-origin',
            headers: buildHeaders(true),
            body: JSON.stringify(req),
          },
          DAILY_VOCAB_FETCH_TIMEOUT_MS
        );
        const contentType = response.headers.get('content-type') || '';
        const rawText = await response.text();
        if (response.ok && !isHtmlPayload(rawText, contentType)) {
          const items = extractDailyVocabItemsFromRawText(rawText);
          if (items) {
            return makeSuccess(items);
          }
        }
        recordDiagnostic(parseServerErrorDiagnostic(response.status, rawText, contentType));
      } catch (err) {
        const rawMsg = err instanceof Error ? err.message : String(err ?? '');
        recordDiagnostic({
          isTimeout: /AbortError|Timeout/i.test(rawMsg),
          isNetwork: true,
          rawMessage: rawMsg,
        });
      }
    }
  }

  // TIER 3: Existing working GoGermany Gemini Assistant endpoint (/api/ai-assistant)
  if (token) {
    const tier3Urls = buildOrderedEndpointCandidates('/api/ai-assistant');
    const compactPrompt = buildAssistantFallbackVocabPrompt(req);
    for (const url of tier3Urls) {
      try {
        const response = await fetchWithTimeout(
          url,
          {
            method: 'POST',
            credentials: 'same-origin',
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
          const items = extractDailyVocabItemsFromRawText(rawText);
          if (items) {
            return makeSuccess(items);
          }
        }
        recordDiagnostic(parseServerErrorDiagnostic(response.status, rawText, contentType));
      } catch (err) {
        const rawMsg = err instanceof Error ? err.message : String(err ?? '');
        recordDiagnostic({
          isTimeout: /AbortError|Timeout/i.test(rawMsg),
          isNetwork: true,
          rawMessage: rawMsg,
        });
      }
    }
  }

  // TIER 4: Curated 15-word Offline Fallback Set (A1 Anfänger-Modus through C2)
  const offlineSet = buildOfflineFallbackDailyVocabSet({
    level: req.level,
    topicId: req.topicId,
    topicLabel: req.topicLabel,
    dayNumber: req.dayNumber,
    seed: req.seed,
    usedWords: req.excludeWords,
    date: now,
  });

  const diagnosticTag = primaryDiagnostic
    ? formatDailyVocabDiagnosticTag(primaryDiagnostic)
    : 'CORS/Timeout';

  return {
    vocabSet: offlineSet,
    isOfflineFallback: true,
    diagnosticTag,
    notice: `Offline-Modus aktiv – vorgefertigtes Set geladen (${diagnosticTag}).`,
  };
}
