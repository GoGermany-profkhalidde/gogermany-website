import { ThinkingLevel } from '@google/genai';
import type {
  DozentenExamChunkRequest,
  DozentenExamGenerateRequest,
  DozentenExamPaper,
  ExamGenerationChunkPart,
} from '../src/types/dozentenExam.ts';
import type { DozentenLevel } from '../src/types/dozentenStudio.ts';
import {
  buildExamStep1ReadingPrompt,
  buildExamStep2SprachbausteineListeningPrompt,
  buildExamStep3WritingSpeakingPrompt,
  getOfficialExamSpec,
  normalizeExamInstitute,
  sanitizeDozentenExamPaper,
  validateExamChunkRealContent,
} from '../src/utils/dozentenExamLogic.ts';
import { normalizeDozentenLevel } from '../src/utils/dozentenStudioLogic.ts';
import { AssistantApiError, resolveGeminiApiKey } from './aiAssistant.ts';
import {
  FALLBACK_MODEL,
  PRIMARY_MODEL,
  runJsonTaskWithFallback,
  type GeminiAttemptConfig,
} from './dozentenStudioAi.ts';

const CHUNK_TIMEOUT_MS = 65_000;

function getErrorMessage(err: unknown): string {
  return err instanceof Error ? err.message : String(err ?? '');
}

function isInvalidKeyError(err: unknown): boolean {
  const msg = getErrorMessage(err);
  return /API_KEY_INVALID|API key not valid|PERMISSION_DENIED|\b401\b|\b403\b|invalid api key/i.test(
    msg
  );
}

function isRateLimitError(err: unknown): boolean {
  const msg = getErrorMessage(err);
  return /\b429\b|RESOURCE_EXHAUSTED|quota|rate limit/i.test(msg);
}

function isTransientError(err: unknown): boolean {
  const msg = getErrorMessage(err);
  return /\b503\b|\b429\b|\b502\b|\b504\b|UNAVAILABLE|high demand|RESOURCE_EXHAUSTED|overloaded|try again|fetch failed|ECONNRESET|ETIMEDOUT|socket hang up/i.test(
    msg
  );
}

function isAbortError(err: unknown): boolean {
  if (err instanceof Error && err.name === 'AbortError') return true;
  const msg = getErrorMessage(err);
  return /aborted|timeout|timed out/i.test(msg);
}

function classifyGeminiFailure(err: unknown, partLabel: string): AssistantApiError {
  if (err instanceof AssistantApiError) return err;
  const rawDetail = getErrorMessage(err).trim().slice(0, 260);

  if (isInvalidKeyError(err)) {
    return new AssistantApiError(
      401,
      `Gemini-API-Schlüssel ungültig oder ohne Berechtigung (${partLabel}): ${rawDetail}`,
      'INVALID_API_KEY'
    );
  }
  if (isRateLimitError(err)) {
    return new AssistantApiError(
      429,
      `Gemini-API-Kontingent bei ${partLabel} überschritten (429): ${rawDetail}`,
      'RATE_LIMITED'
    );
  }
  if (isTransientError(err)) {
    return new AssistantApiError(
      503,
      `Gemini-API bei ${partLabel} kurzzeitig überlastet (503): ${rawDetail}`,
      'UPSTREAM_OVERLOADED'
    );
  }
  if (isAbortError(err)) {
    return new AssistantApiError(
      504,
      `Zeitüberschreitung (Timeout) bei ${partLabel}: ${rawDetail}`,
      'TIMEOUT'
    );
  }
  return new AssistantApiError(
    502,
    `Fehler bei ${partLabel}: ${rawDetail || 'Unbekannter Fehler der Gemini-API'}`,
    'UPSTREAM_ERROR'
  );
}

/**
 * Reuses the EXACT same working @google/genai streaming helper (runJsonTaskWithFallback)
 * and interleaved model chain as Tab A ("Grammatik & Übungen") — zero separate API setup.
 */
async function runExamChunkViaStudioHelper(
  apiKey: string,
  part: ExamGenerationChunkPart,
  level: DozentenLevel,
  prompt: string,
  partLabel: string,
  sourceText?: string
): Promise<{ parsed: Record<string, unknown>; modelUsed: string }> {
  const attempts: GeminiAttemptConfig[] = [
    {
      label: `${FALLBACK_MODEL} (exam-${part}-1)`,
      model: FALLBACK_MODEL,
      maxOutputTokens: 16_384,
      timeoutMs: CHUNK_TIMEOUT_MS,
      thinkingLevel: ThinkingLevel.MINIMAL,
    },
    {
      label: `${PRIMARY_MODEL} (exam-${part}-2)`,
      model: PRIMARY_MODEL,
      maxOutputTokens: 16_384,
      timeoutMs: CHUNK_TIMEOUT_MS,
      thinkingLevel: ThinkingLevel.LOW,
    },
    {
      label: `${FALLBACK_MODEL} (exam-${part}-3)`,
      model: FALLBACK_MODEL,
      maxOutputTokens: 16_384,
      timeoutMs: CHUNK_TIMEOUT_MS,
      thinkingLevel: ThinkingLevel.MINIMAL,
    },
    {
      label: `${PRIMARY_MODEL} (exam-${part}-4)`,
      model: PRIMARY_MODEL,
      maxOutputTokens: 16_384,
      timeoutMs: CHUNK_TIMEOUT_MS,
      thinkingLevel: ThinkingLevel.LOW,
    },
  ];

  const outcome = await runJsonTaskWithFallback(
    apiKey,
    partLabel,
    prompt,
    attempts,
    (candidate) => validateExamChunkRealContent(part, candidate, level, sourceText)
  );

  if (outcome.parsed) {
    return {
      parsed: outcome.parsed,
      modelUsed: outcome.modelUsed || PRIMARY_MODEL,
    };
  }

  throw classifyGeminiFailure(outcome.lastError, partLabel);
}

function validateAndNormalizeChunkInput(rawInput: Partial<DozentenExamChunkRequest>) {
  const apiKey = resolveGeminiApiKey();
  if (!apiKey) {
    throw new AssistantApiError(
      503,
      'Kein Gemini-API-Schlüssel auf dem Server konfiguriert (GEMINI_API_KEY fehlt). Bitte hinterlege deinen API-Key in den Server-Einstellungen (Settings > Secrets).',
      'MISSING_API_KEY'
    );
  }

  const institute = normalizeExamInstitute(rawInput.institute);
  const level = normalizeDozentenLevel(rawInput.level);
  const sourceText =
    typeof rawInput.sourceText === 'string' ? rawInput.sourceText.trim().slice(0, 8000) : '';
  const rawTopic = typeof rawInput.title === 'string' ? rawInput.title.trim().slice(0, 180) : '';
  const topic = rawTopic.length >= 2 ? rawTopic : sourceText.length >= 20 ? 'Eigener Prüfungstext' : '';

  if (topic.length < 2) {
    throw new AssistantApiError(
      400,
      'Bitte gib einen Prüfungstitel / ein Thema (min. 2 Zeichen) oder einen eigenen Ausgangstext ein.',
      'INVALID_INPUT'
    );
  }

  const rawPart = Number(rawInput.part);
  const part: ExamGenerationChunkPart =
    rawPart === 1 || rawPart === 2 || rawPart === 3 ? rawPart : 1;

  const spec = getOfficialExamSpec(institute, level);
  return { apiKey, institute, level, topic, sourceText: sourceText || undefined, part, spec };
}

/**
 * Generates ONE fast, authentic chunk of the exam (Step 1/3, Step 2/3, or Step 3/3)
 * exclusively via Tab A's proven Google Gemini helper (process.env.GEMINI_API_KEY, strict anti-placeholder validation).
 */
export async function generateDozentenExamPart(
  rawInput: Partial<DozentenExamChunkRequest>
): Promise<{
  part: ExamGenerationChunkPart;
  data: Record<string, unknown>;
  modelUsed: string;
}> {
  const { apiKey, institute, level, topic, sourceText, part, spec } =
    validateAndNormalizeChunkInput(rawInput);

  if (part === 1) {
    const { parsed, modelUsed } = await runExamChunkViaStudioHelper(
      apiKey,
      1,
      level,
      buildExamStep1ReadingPrompt(institute, level, topic, spec, sourceText),
      'Schritt 1/3 (Leseverstehen)',
      sourceText
    );
    return {
      part: 1,
      modelUsed,
      data: {
        title:
          (typeof parsed.title === 'string' && parsed.title.trim()) ||
          `${spec.examFullName} – Modelltest: ${topic}`,
        leseverstehen: parsed.leseverstehen,
      },
    };
  }

  if (part === 2) {
    const { parsed, modelUsed } = await runExamChunkViaStudioHelper(
      apiKey,
      2,
      level,
      buildExamStep2SprachbausteineListeningPrompt(institute, level, topic, spec, sourceText),
      'Schritt 2/3 (Sprachbausteine & Hörverstehen)',
      sourceText
    );
    return {
      part: 2,
      modelUsed,
      data: {
        sprachbausteine: parsed.sprachbausteine,
        hoerverstehen: parsed.hoerverstehen,
      },
    };
  }

  const { parsed, modelUsed } = await runExamChunkViaStudioHelper(
    apiKey,
    3,
    level,
    buildExamStep3WritingSpeakingPrompt(institute, level, topic, spec, sourceText),
    'Schritt 3/3 (Schreiben & Sprechen)',
    sourceText
  );
  return {
    part: 3,
    modelUsed,
    data: {
      schreiben: parsed.schreiben,
      sprechen: parsed.sprechen,
    },
  };
}

/**
 * Full-exam convenience wrapper executing all 3 chunks sequentially via Tab A's real Gemini helper.
 */
export async function generateDozentenExamWithAi(
  rawInput: Partial<DozentenExamGenerateRequest>
): Promise<DozentenExamPaper> {
  const step1 = await generateDozentenExamPart({ ...rawInput, part: 1 });
  const step2 = await generateDozentenExamPart({ ...rawInput, part: 2 });
  const step3 = await generateDozentenExamPart({ ...rawInput, part: 3 });

  const institute = normalizeExamInstitute(rawInput.institute);
  const level = normalizeDozentenLevel(rawInput.level);
  const rawTopic = typeof rawInput.title === 'string' ? rawInput.title.trim().slice(0, 180) : '';
  const topic = rawTopic.length >= 2 ? rawTopic : 'Eigener Prüfungstext';

  const merged: Record<string, unknown> = {
    title: step1.data.title,
    leseverstehen: step1.data.leseverstehen,
    sprachbausteine: step2.data.sprachbausteine,
    hoerverstehen: step2.data.hoerverstehen,
    schreiben: step3.data.schreiben,
    sprechen: step3.data.sprechen,
    loadedParts: { part1: true, part2: true, part3: true },
  };

  return sanitizeDozentenExamPaper(merged, {
    institute,
    level,
    topic,
  });
}
