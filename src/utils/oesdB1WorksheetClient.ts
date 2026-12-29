import { getLocalOesdB1FreeSampleFallback } from '../data/oesdB1FreeSampleFallbacks.ts';
import type {
  OesdB1GeneratedWorksheet,
  OesdB1WorksheetRequest,
  OesdB1WorksheetTaskType,
} from '../types/oesdB1Library.ts';
import {
  buildDailyVocabEndpointCandidates,
  type EndpointCandidateOptions,
} from './dailyVocabLogic.ts';
import {
  getOesdB1ModuleMeta,
  OESD_B1_PART_LABELS,
  validateOesdB1WorksheetShape,
} from './oesdB1LibraryLogic.ts';
import {
  buildOesdB1CacheKey,
  type OesdB1WorksheetCacheKey,
  readWorksheetFromMemoryOrLocal,
  readWorksheetFromOptionalSupabase,
  writeWorksheetToLocalCache,
  writeWorksheetToOptionalSupabase,
} from './oesdB1WorksheetCache.ts';
import { DEFAULT_CLOUD_RUN_API_BASE } from './selectionTranslateLogic.ts';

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

export function buildOesdB1EndpointCandidates(
  path: string,
  options?: EndpointCandidateOptions
): string[] {
  return buildDailyVocabEndpointCandidates(path, {
    ...options,
    fallbackCloudRunBase:
      options?.fallbackCloudRunBase !== undefined
        ? options.fallbackCloudRunBase
        : DEFAULT_CLOUD_RUN_API_BASE,
  });
}

function isHtmlPayload(raw: string, contentType: string): boolean {
  if (/text\/html/i.test(contentType)) return true;
  const trimmed = raw.trim().slice(0, 64).toLowerCase();
  return trimmed.startsWith('<!doctype') || trimmed.startsWith('<html');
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
  if (status === 404 || normalizedCode === 'NOT_FOUND' || normalizedCode === 'HTML_RESPONSE') {
    return normalizedCode === 'MODEL_NOT_FOUND'
      ? 'HTTP 404 · Modell nicht gefunden'
      : 'HTTP 404 · Endpunkt nicht gefunden';
  }
  if (status === 503 || normalizedCode === 'MISSING_API_KEY' || normalizedCode === 'AUTH_ERROR') {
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
  if (
    status === 404 ||
    status === 429 ||
    status === 0 ||
    status === 408 ||
    status === 401 ||
    status === 403 ||
    status >= 500
  ) {
    return true;
  }
  return (
    normalizedCode === 'NOT_FOUND' ||
    normalizedCode === 'MODEL_NOT_FOUND' ||
    normalizedCode === 'HTML_RESPONSE' ||
    normalizedCode === 'QUOTA_EXCEEDED' ||
    normalizedCode === 'RATE_LIMITED' ||
    normalizedCode === 'NETWORK_ERROR' ||
    normalizedCode === 'TIMEOUT' ||
    normalizedCode === 'UPSTREAM_ERROR' ||
    normalizedCode === 'INVALID_PAYLOAD' ||
    normalizedCode === 'MISSING_API_KEY' ||
    normalizedCode === 'AUTH_ERROR'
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
const ASSISTANT_FALLBACK_TIMEOUT_MS = 45_000;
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

function buildAssistantFallbackWorksheetPrompt(payload: OesdB1WorksheetRequest): string {
  const moduleMeta = getOesdB1ModuleMeta(payload.module);
  const partMeta = moduleMeta.partFormats[payload.part];
  const partLabelDe = OESD_B1_PART_LABELS[payload.part];

  let taskSpec = '5 Aufgaben (Richtig/Falsch)';
  if (payload.module === 'lesen') {
    if (payload.part === 'teil1') {
      taskSpec =
        '5 kurze Alltagstexte in passages ("Text 1".."Text 5") und exakt 5 Aufgaben (taskType "richtig_falsch", options ["Richtig","Falsch"], je 1 Punkt)';
    } else if (payload.part === 'teil2') {
      taskSpec =
        '1 Informationstext in passages[0] (ca. 280 Wörter) und exakt 5 Aufgaben (taskType "multiple_choice", options ["a) ...","b) ...","c) ..."], je 2 Punkte)';
    } else if (payload.part === 'teil3') {
      taskSpec =
        '6 Anzeigen in passages ("Anzeige A".."Anzeige F") und exakt 4 Aufgaben (taskType "zuordnung", options ["A","B","C","D","E","F"], je 2 Punkte, 2 Anzeigen bleiben übrig)';
    } else {
      taskSpec =
        '4 Lesermeinungen in passages ("Person 1".."Person 4") und exakt 4 Aufgaben (taskType "ja_nein", options ["Ja","Nein"], je 2 Punkte)';
    }
  } else if (payload.module === 'hoeren') {
    taskSpec =
      '1 Situationshinweis in passages[0], vollständiges Hörtranskript in solutionSheet.audioTranscript und 4–5 Aufgaben passend zum Prüfungsteil';
  } else if (payload.module === 'schreiben') {
    taskSpec =
      '1 Ausgangssituation in passages[0], 3–4 guidelinePoints, 5 usefulPhrases, 4 Schreibschritte (taskType "schreibauftrag", options []) und eine B1-Musterlösung in solutionSheet.modelAnswerDe';
  } else {
    taskSpec =
      '1 Gesprächsauftrag in passages[0], 4 guidelinePoints, 5 usefulPhrases, 4 Sprechschritte (taskType "sprechauftrag", options []) und ein B1-Musterdialog in solutionSheet.modelAnswerDe';
  }

  return [
    `Erstelle eine vollständige ÖSD Zertifikat B1 (ZB1) Übung für ${moduleMeta.labelDe} (${partLabelDe}) zum Thema "${payload.topicTitleDe}" (${payload.topicTitleAr}).`,
    `Format (${partMeta.labelDe}): ${taskSpec}.`,
    'Antworte AUSSCHLIESSLICH mit gültigem JSON ohne Markdown oder Zusatztext im folgenden Schema:',
    '{"durationMinutes":15,"maxPoints":10,"instructionsDe":"...","instructionsAr":"...","stimulusHeading":"...","contextNoteDe":"ÖSD ZB1","passages":[{"label":"...","title":"...","body":"..."}],"guidelinePoints":[],"usefulPhrases":[],"tasks":[{"number":1,"prompt":"...","taskType":"richtig_falsch|multiple_choice|zuordnung|ja_nein|schreibauftrag|sprechauftrag","options":["..."],"points":2}],"solutionSheet":{"sheetTitleDe":"Separates Lösungsblatt","answers":[{"number":1,"correctAnswer":"...","explanationDe":"...","explanationAr":"...","evidenceQuote":"..."}],"audioTranscript":"","modelAnswerDe":"","assessmentCriteriaDe":["..."],"examTipDe":"...","examTipAr":"..."}}',
  ].join('\n');
}

export function parseOesdB1AssistantFallbackJson(
  rawText: string,
  payload: OesdB1WorksheetRequest
): OesdB1GeneratedWorksheet | null {
  if (!rawText || typeof rawText !== 'string') return null;

  const stripped = rawText
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();

  const jsonCandidates: string[] = [stripped];
  const firstBrace = stripped.indexOf('{');
  const lastBrace = stripped.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    jsonCandidates.push(stripped.slice(firstBrace, lastBrace + 1));
  }

  let parsed: Record<string, unknown> | null = null;
  for (const candidate of jsonCandidates) {
    try {
      const obj = JSON.parse(candidate) as unknown;
      if (obj && typeof obj === 'object' && !Array.isArray(obj)) {
        parsed = obj as Record<string, unknown>;
        break;
      }
    } catch {
      // Try next JSON candidate
    }
  }

  if (!parsed) return null;

  const rawTasks = Array.isArray(parsed.tasks) ? parsed.tasks : [];
  const rawSolution =
    parsed.solutionSheet && typeof parsed.solutionSheet === 'object'
      ? (parsed.solutionSheet as Record<string, unknown>)
      : {};
  const rawAnswers = Array.isArray(rawSolution.answers) ? rawSolution.answers : [];
  const rawPassages = Array.isArray(parsed.passages) ? parsed.passages : [];

  if (rawTasks.length === 0 || rawAnswers.length === 0) {
    return null;
  }

  const moduleMeta = getOesdB1ModuleMeta(payload.module);
  const partMeta = moduleMeta.partFormats[payload.part];
  const partLabelDe = OESD_B1_PART_LABELS[payload.part];

  const tasks = rawTasks.map((item, idx) => {
    const row = (item ?? {}) as Record<string, unknown>;
    const taskType = (
      typeof row.taskType === 'string' ? row.taskType : 'richtig_falsch'
    ) as OesdB1WorksheetTaskType;
    return {
      number: typeof row.number === 'number' && row.number > 0 ? row.number : idx + 1,
      prompt: typeof row.prompt === 'string' ? row.prompt.trim() : `Aufgabe ${idx + 1}`,
      taskType,
      options: Array.isArray(row.options)
        ? row.options.map((opt) => String(opt).trim()).filter(Boolean)
        : [],
      points: typeof row.points === 'number' && row.points > 0 ? row.points : 1,
    };
  });

  const computedMaxPoints = tasks.reduce((sum, t) => sum + t.points, 0);

  const worksheet: OesdB1GeneratedWorksheet = {
    worksheetId: `oesd-zb1-${payload.module}-${payload.part}-${Date.now().toString(36)}`,
    generatedAtIso: new Date().toISOString(),
    examStandard: 'ÖSD Zertifikat B1 (ZB1)',
    module: payload.module,
    moduleLabelDe: moduleMeta.labelDe,
    part: payload.part,
    partLabelDe,
    topicId: payload.topicId,
    topicTitleDe: payload.topicTitleDe,
    topicTitleAr: payload.topicTitleAr,
    formatLabelDe: partMeta.labelDe,
    durationMinutes:
      typeof parsed.durationMinutes === 'number' && parsed.durationMinutes > 0
        ? parsed.durationMinutes
        : partMeta.durationHintMin,
    maxPoints:
      typeof parsed.maxPoints === 'number' && parsed.maxPoints > 0
        ? parsed.maxPoints
        : computedMaxPoints,
    instructionsDe:
      typeof parsed.instructionsDe === 'string' && parsed.instructionsDe.trim()
        ? parsed.instructionsDe.trim()
        : `Bearbeiten Sie die Aufgaben im Stil des ÖSD Zertifikat B1 (${moduleMeta.labelDe}, ${partLabelDe}).`,
    instructionsAr:
      typeof parsed.instructionsAr === 'string' && parsed.instructionsAr.trim()
        ? parsed.instructionsAr.trim()
        : 'أجب عن التمارين التالية وفق أسلوب امتحان ÖSD Zertifikat B1.',
    stimulusHeading:
      typeof parsed.stimulusHeading === 'string' && parsed.stimulusHeading.trim()
        ? parsed.stimulusHeading.trim()
        : payload.topicTitleDe,
    contextNoteDe:
      typeof parsed.contextNoteDe === 'string' ? parsed.contextNoteDe.trim() : 'ÖSD ZB1',
    passages: rawPassages
      .map((p, idx) => {
        const row = (p ?? {}) as Record<string, unknown>;
        return {
          label:
            typeof row.label === 'string' && row.label.trim() ? row.label.trim() : `Text ${idx + 1}`,
          title: typeof row.title === 'string' ? row.title.trim() : '',
          body: typeof row.body === 'string' ? row.body.trim() : '',
        };
      })
      .filter((p) => p.body.length > 0 || p.title.length > 0),
    guidelinePoints: Array.isArray(parsed.guidelinePoints)
      ? parsed.guidelinePoints.map((g) => String(g).trim()).filter(Boolean)
      : [],
    usefulPhrases: Array.isArray(parsed.usefulPhrases)
      ? parsed.usefulPhrases.map((u) => String(u).trim()).filter(Boolean)
      : [],
    tasks,
    solutionSheet: {
      sheetTitleDe:
        typeof rawSolution.sheetTitleDe === 'string' && rawSolution.sheetTitleDe.trim()
          ? rawSolution.sheetTitleDe.trim()
          : `Separates Lösungsblatt · ÖSD ZB1 ${moduleMeta.labelDe} ${partLabelDe}`,
      answers: rawAnswers.map((a, idx) => {
        const row = (a ?? {}) as Record<string, unknown>;
        return {
          number: typeof row.number === 'number' && row.number > 0 ? row.number : idx + 1,
          correctAnswer:
            typeof row.correctAnswer === 'string' ? row.correctAnswer.trim() : '—',
          explanationDe:
            typeof row.explanationDe === 'string' ? row.explanationDe.trim() : '',
          explanationAr:
            typeof row.explanationAr === 'string' ? row.explanationAr.trim() : '',
          evidenceQuote:
            typeof row.evidenceQuote === 'string' && row.evidenceQuote.trim()
              ? row.evidenceQuote.trim()
              : undefined,
        };
      }),
      audioTranscript:
        typeof rawSolution.audioTranscript === 'string' && rawSolution.audioTranscript.trim()
          ? rawSolution.audioTranscript.trim()
          : undefined,
      modelAnswerDe:
        typeof rawSolution.modelAnswerDe === 'string' && rawSolution.modelAnswerDe.trim()
          ? rawSolution.modelAnswerDe.trim()
          : undefined,
      assessmentCriteriaDe: Array.isArray(rawSolution.assessmentCriteriaDe)
        ? rawSolution.assessmentCriteriaDe.map((c) => String(c).trim()).filter(Boolean)
        : ['1 Punkt je korrekter Lösung gemäß ÖSD-ZB1-Bewertungsschema'],
      examTipDe:
        typeof rawSolution.examTipDe === 'string' && rawSolution.examTipDe.trim()
          ? rawSolution.examTipDe.trim()
          : 'Lies zuerst alle Aufgaben aufmerksam durch und markiere Schlüsselwörter.',
      examTipAr:
        typeof rawSolution.examTipAr === 'string' && rawSolution.examTipAr.trim()
          ? rawSolution.examTipAr.trim()
          : 'اقرأ الأسئلة جيداً أولاً وحدد الكلمات المفتاحية قبل الإجابة.',
    },
  };

  return validateOesdB1WorksheetShape(worksheet) ? worksheet : null;
}

async function fetchJsonWithTimeout(
  url: string,
  body: unknown,
  timeoutMs: number
): Promise<{ ok: boolean; status: number; isHtml: boolean; data: unknown; rawText: string }> {
  const controller = new AbortController();
  const timeoutId = globalThis.setTimeout(() => controller.abort(), timeoutMs);
  try {
    let response: Response;
    const isCrossOrigin =
      /^https?:\/\//i.test(url) &&
      (typeof window === 'undefined' || !url.startsWith(window.location.origin));
    try {
      response = await fetch(url, {
        method: 'POST',
        mode: 'cors',
        credentials: isCrossOrigin ? 'omit' : 'same-origin',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(body),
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

    const contentType = response.headers.get('content-type') || '';
    const rawText = await response.text().catch(() => '');
    const isHtml = isHtmlPayload(rawText, contentType);
    let data: unknown = null;
    if (!isHtml && rawText.trim()) {
      try {
        data = JSON.parse(rawText);
      } catch {
        data = null;
      }
    }

    return {
      ok: response.ok && !isHtml,
      status: response.status,
      isHtml,
      data,
      rawText,
    };
  } finally {
    globalThis.clearTimeout(timeoutId);
  }
}

async function tryDeutschlandAssistantWorksheetFallback(
  payload: OesdB1WorksheetRequest
): Promise<OesdB1GeneratedWorksheet | null> {
  const assistantUrls = buildOesdB1EndpointCandidates('/api/deutschland/assistant');
  const prompt = buildAssistantFallbackWorksheetPrompt(payload);

  for (const url of assistantUrls) {
    try {
      const res = await fetchJsonWithTimeout(
        url,
        {
          question: prompt,
          history: [],
          userContext: { germanLevel: 'B1' },
          lang: 'de',
        },
        ASSISTANT_FALLBACK_TIMEOUT_MS
      );
      if (!res.ok || !res.data || typeof res.data !== 'object') {
        continue;
      }
      const answer = (res.data as { answer?: unknown }).answer;
      if (typeof answer !== 'string' || !answer.trim()) {
        continue;
      }
      const parsed = parseOesdB1AssistantFallbackJson(answer, payload);
      if (parsed) {
        return parsed;
      }
    } catch {
      // Try next candidate
    }
  }
  return null;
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

    const endpointUrls = buildOesdB1EndpointCandidates('/api/ai/oesd-b1-worksheet');
    let lastError: OesdB1WorksheetApiError | null = null;
    let sawNotFound = false;

    try {
      // Tier 1: Dedicated /api/ai/oesd-b1-worksheet on integrated or Cloud Run backend
      for (const url of endpointUrls) {
        try {
          const res = await fetchJsonWithTimeout(url, payload, REQUEST_TIMEOUT_MS);

          if (res.ok && validateOesdB1WorksheetShape(res.data)) {
            writeWorksheetToLocalCache(cacheKey, res.data);
            void writeWorksheetToOptionalSupabase(cacheKey, res.data);
            return { worksheet: res.data, source: 'api' };
          }

          if (res.isHtml || res.status === 404) {
            sawNotFound = true;
            const errObj = (res.data && typeof res.data === 'object' ? res.data : {}) as {
              error?: string;
              errorCode?: string;
            };
            lastError = new OesdB1WorksheetApiError(
              res.status === 200 ? 404 : res.status,
              errObj.error || 'Der KI-Übungsendpunkt ist auf diesem Server noch nicht erreichbar.',
              errObj.errorCode || (res.isHtml ? 'HTML_RESPONSE' : 'NOT_FOUND')
            );
            continue;
          }

          if (!res.ok) {
            const errObj = (res.data && typeof res.data === 'object' ? res.data : {}) as {
              error?: string;
              errorCode?: string;
            };
            const fallbackMsg =
              res.status === 429
                ? 'Das KI-Anfragelimit wurde kurzzeitig erreicht. Bitte warte einen Moment und versuche es erneut.'
                : 'Die ÖSD-B1-Übung konnte nicht erzeugt werden. Bitte versuche es erneut.';
            lastError = new OesdB1WorksheetApiError(
              res.status,
              errObj.error || fallbackMsg,
              errObj.errorCode || (res.status === 429 ? 'QUOTA_EXCEEDED' : undefined)
            );
            // Stop immediately on deterministic 4xx (except 404) or 429 rate limit
            if (res.status === 429 || (res.status >= 400 && res.status < 500)) {
              break;
            }
            continue;
          }

          lastError = new OesdB1WorksheetApiError(
            502,
            'Die erhaltene Übung war unvollständig. Bitte klicke auf „Erneut versuchen“.',
            'INVALID_PAYLOAD'
          );
        } catch (err) {
          lastError =
            err instanceof OesdB1WorksheetApiError
              ? err
              : new OesdB1WorksheetApiError(
                  0,
                  'Keine Verbindung zum GoGermany-Server. Bitte prüfe deine Internetverbindung und versuche es erneut.',
                  'NETWORK_ERROR'
                );
        }
      }

      // Tier 2: If /api/ai/oesd-b1-worksheet returned 404 (e.g. Cloud Run container still running prior build),
      // use the live /api/deutschland/assistant Gemini route to generate the structured ÖSD B1 worksheet.
      if (sawNotFound) {
        const assistantWorksheet = await tryDeutschlandAssistantWorksheetFallback(payload);
        if (assistantWorksheet) {
          writeWorksheetToLocalCache(cacheKey, assistantWorksheet);
          void writeWorksheetToOptionalSupabase(cacheKey, assistantWorksheet);
          return { worksheet: assistantWorksheet, source: 'api' };
        }
      }

      throw (
        lastError ??
        new OesdB1WorksheetApiError(
          0,
          'Die ÖSD-B1-Übung konnte gerade nicht geladen werden.',
          'NETWORK_ERROR'
        )
      );
    } catch (err) {
      const apiErr =
        err instanceof OesdB1WorksheetApiError
          ? err
          : new OesdB1WorksheetApiError(
              0,
              'Die ÖSD-B1-Übung konnte gerade nicht geladen werden.',
              'NETWORK_ERROR'
            );

      // Tier 3: Guaranteed local fallback for ALL 4 free sample exercises
      // (including ZB1 Teil 2 Nr. 1 „Eine Führung durch das Deutsche Museum“) on 404 / 429 / network / timeout / 5xx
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
    }
  })();

  inFlightRequests.set(inFlightKey, promise);
  try {
    return await promise;
  } finally {
    inFlightRequests.delete(inFlightKey);
  }
}
