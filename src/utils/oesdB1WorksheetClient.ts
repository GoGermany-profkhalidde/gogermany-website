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
import { buildLocalOesdB1Worksheet } from './oesdB1LocalGenerator.ts';
import {
  type OesdB1WorksheetCacheKey,
  readWorksheetFromMemoryOrLocal,
  writeWorksheetToLocalCache,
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

export function getLocalOesdB1WorksheetSync(
  payload: OesdB1WorksheetRequest,
  options?: RequestOesdB1WorksheetOptions
): OesdB1GeneratedWorksheet {
  const forceRefresh = Boolean(options?.forceRefresh);
  const cacheKey = getOesdB1CacheKeyFromRequest(payload);
  if (!forceRefresh) {
    const cached = readWorksheetFromMemoryOrLocal(cacheKey);
    const isFreshHoeren =
      payload.module !== 'hoeren' ||
      (Boolean(cached?.audioSrc) &&
        (!payload.audioSrc || cached?.audioSrc === payload.audioSrc) &&
        cached?.topicTitleDe === payload.topicTitleDe);
    if (cached && isFreshHoeren) {
      return cached;
    }
  }
  const worksheet = buildLocalOesdB1Worksheet(payload);
  writeWorksheetToLocalCache(cacheKey, worksheet);
  return worksheet;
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
  const partMeta = moduleMeta.partFormats[payload.part] ?? moduleMeta.partFormats.teil1;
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

export async function requestOesdB1Worksheet(
  payload: OesdB1WorksheetRequest,
  options?: RequestOesdB1WorksheetOptions
): Promise<OesdB1WorksheetLoadResult> {
  const forceRefresh = Boolean(options?.forceRefresh);
  const cacheKey = getOesdB1CacheKeyFromRequest(payload);

  // Instant 100% local delivery — zero Cloud Run / network requests, zero error banners
  if (!forceRefresh) {
    const localCached = readWorksheetFromMemoryOrLocal(cacheKey);
    const isFreshHoeren =
      payload.module !== 'hoeren' ||
      (Boolean(localCached?.audioSrc) &&
        (!payload.audioSrc || localCached?.audioSrc === payload.audioSrc) &&
        localCached?.topicTitleDe === payload.topicTitleDe);
    if (localCached && isFreshHoeren) {
      return { worksheet: localCached, source: 'local-cache' };
    }
  }

  const worksheet = buildLocalOesdB1Worksheet(payload);
  writeWorksheetToLocalCache(cacheKey, worksheet);
  return {
    worksheet,
    source: 'local-cache',
  };
}
