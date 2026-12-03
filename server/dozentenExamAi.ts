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
import {
  normalizeDozentenLevel,
  parseDozentenJsonRobust,
} from '../src/utils/dozentenStudioLogic.ts';
import {
  AssistantApiError,
  createGeminiClient,
  resolveGeminiApiKey,
} from './aiAssistant.ts';

// Primary fast JSON model requested for authentic full-text chunked exam generation
const PRIMARY_MODEL = 'gemini-2.5-flash';
const FALLBACK_MODEL_1 = 'gemini-4-hydrogen';
const FALLBACK_MODEL_2 = 'gemini-3.1-flash-lite';
const CHUNK_TIMEOUT_MS = 65_000;

interface AttemptCfg {
  label: string;
  model: string;
  thinkingLevel?: ThinkingLevel;
  thinkingBudget?: number;
  timeoutMs: number;
}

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

function isModelNotFoundError(err: unknown): boolean {
  const msg = getErrorMessage(err);
  return /\b404\b|NOT_FOUND|is not found|not supported for generateContent/i.test(msg);
}

function isAbortError(err: unknown): boolean {
  if (err instanceof Error && err.name === 'AbortError') return true;
  const msg = getErrorMessage(err);
  return /aborted|timeout|timed out/i.test(msg);
}

function classifyGeminiFailure(err: unknown, partLabel: string): AssistantApiError {
  if (err instanceof AssistantApiError) return err;
  if (isInvalidKeyError(err)) {
    return new AssistantApiError(
      401,
      'Der auf dem Server hinterlegte Gemini-API-Schlüssel ist ungültig oder hat keine Berechtigung. Bitte prüfe GEMINI_API_KEY in den Server-Einstellungen (Settings > Secrets).',
      'INVALID_API_KEY'
    );
  }
  if (isRateLimitError(err)) {
    return new AssistantApiError(
      429,
      `Das Gemini-API-Kontingent wurde bei ${partLabel} kurzzeitig überschritten (429). Bitte warte wenige Sekunden und starte erneut.`,
      'RATE_LIMITED'
    );
  }
  if (isTransientError(err)) {
    return new AssistantApiError(
      503,
      `Die Gemini-API war bei ${partLabel} kurzzeitig überlastet (503). Bitte versuche es in wenigen Sekunden erneut.`,
      'UPSTREAM_OVERLOADED'
    );
  }
  if (isAbortError(err)) {
    return new AssistantApiError(
      504,
      `Zeitüberschreitung (Timeout) bei ${partLabel}. Bitte versuche es erneut.`,
      'TIMEOUT'
    );
  }
  const snippet = getErrorMessage(err).slice(0, 180);
  return new AssistantApiError(
    502,
    `Fehler bei der KI-Generierung (${partLabel}): ${snippet || 'Unbekannter Serverfehler'}.`,
    'UPSTREAM_ERROR'
  );
}

async function callGeminiJsonChunk(
  apiKey: string,
  attempt: AttemptCfg,
  prompt: string
): Promise<string> {
  const ai = createGeminiClient(apiKey);
  const controller = new AbortController();
  let timedOut = false;
  const timer = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, attempt.timeoutMs);

  try {
    const config: Record<string, unknown> = {
      responseMimeType: 'application/json',
      maxOutputTokens: 8192,
      temperature: 0.7,
      abortSignal: controller.signal,
    };
    if (typeof attempt.thinkingBudget === 'number') {
      config.thinkingConfig = { thinkingBudget: attempt.thinkingBudget };
    } else if (attempt.thinkingLevel) {
      config.thinkingConfig = { thinkingLevel: attempt.thinkingLevel };
    }

    const response = await ai.models.generateContent({
      model: attempt.model,
      contents: prompt,
      config,
    });

    const text = typeof response.text === 'string' ? response.text.trim() : '';
    if (!text) {
      throw new Error('Leere Modellantwort von Google Gemini');
    }
    return text;
  } catch (err) {
    if (timedOut) {
      throw new Error(`Timeout nach ${Math.round(attempt.timeoutMs / 1000)}s (${attempt.model})`);
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

async function runChunkWithFallback(
  apiKey: string,
  part: ExamGenerationChunkPart,
  level: DozentenLevel,
  prompt: string,
  partLabel: string
): Promise<{ parsed: Record<string, unknown>; modelUsed: string }> {
  const attempts: AttemptCfg[] = [
    {
      label: 'gemini-2.5-flash-1',
      model: PRIMARY_MODEL,
      thinkingBudget: 0,
      timeoutMs: CHUNK_TIMEOUT_MS,
    },
    {
      label: 'gemini-2.5-flash-retry',
      model: PRIMARY_MODEL,
      thinkingBudget: 0,
      timeoutMs: CHUNK_TIMEOUT_MS,
    },
    {
      label: 'gemini-4-hydrogen-fallback',
      model: FALLBACK_MODEL_1,
      thinkingLevel: ThinkingLevel.LOW,
      timeoutMs: CHUNK_TIMEOUT_MS,
    },
    {
      label: 'gemini-3.1-flash-lite-fallback',
      model: FALLBACK_MODEL_2,
      thinkingLevel: ThinkingLevel.MINIMAL,
      timeoutMs: CHUNK_TIMEOUT_MS,
    },
  ];

  let lastError: unknown;
  let skipPrimary = false;

  for (let i = 0; i < attempts.length; i += 1) {
    const attempt = attempts[i];
    if (skipPrimary && attempt.model === PRIMARY_MODEL) {
      continue;
    }

    try {
      const rawText = await callGeminiJsonChunk(apiKey, attempt, prompt);
      const res = parseDozentenJsonRobust(rawText);
      if (res.parsed) {
        const quality = validateExamChunkRealContent(part, res.parsed, level);
        if (quality.valid) {
          return { parsed: res.parsed, modelUsed: attempt.model };
        }
        lastError = new Error(quality.reason || 'KI-Antwort enthielt unvollständige Prüfungsdaten.');
      } else {
        lastError = new Error(res.errorReason || 'JSON-Prüfungsstruktur unvollständig');
      }
    } catch (err) {
      lastError = err;
      if (isInvalidKeyError(err)) {
        throw classifyGeminiFailure(err, partLabel);
      }
      if (attempt.model === PRIMARY_MODEL && isModelNotFoundError(err)) {
        skipPrimary = true;
        continue;
      }
      if (i < attempts.length - 1) {
        const delay = isTransientError(err) ? 900 * (i + 1) : 450;
        await new Promise((r) => setTimeout(r, delay));
      }
    }
  }

  throw classifyGeminiFailure(lastError, partLabel);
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
  const topic = typeof rawInput.title === 'string' ? rawInput.title.trim().slice(0, 180) : '';
  if (topic.length < 2) {
    throw new AssistantApiError(
      400,
      'Bitte gib einen Prüfungstitel oder ein Thema ein (mindestens 2 Zeichen).',
      'INVALID_INPUT'
    );
  }

  const rawPart = Number(rawInput.part);
  const part: ExamGenerationChunkPart =
    rawPart === 1 || rawPart === 2 || rawPart === 3 ? rawPart : 1;

  const spec = getOfficialExamSpec(institute, level);
  return { apiKey, institute, level, topic, part, spec };
}

/**
 * Generates ONE fast, authentic chunk of the exam (Step 1/3, Step 2/3, or Step 3/3)
 * exclusively via the real Google Gemini API (gemini-2.5-flash primary, strict anti-placeholder validation).
 */
export async function generateDozentenExamPart(
  rawInput: Partial<DozentenExamChunkRequest>
): Promise<{
  part: ExamGenerationChunkPart;
  data: Record<string, unknown>;
  modelUsed: string;
}> {
  const { apiKey, institute, level, topic, part, spec } =
    validateAndNormalizeChunkInput(rawInput);

  if (part === 1) {
    const { parsed, modelUsed } = await runChunkWithFallback(
      apiKey,
      1,
      level,
      buildExamStep1ReadingPrompt(institute, level, topic, spec),
      'Schritt 1/3 (Leseverstehen)'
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
    const { parsed, modelUsed } = await runChunkWithFallback(
      apiKey,
      2,
      level,
      buildExamStep2SprachbausteineListeningPrompt(institute, level, topic, spec),
      'Schritt 2/3 (Sprachbausteine & Hörverstehen)'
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

  const { parsed, modelUsed } = await runChunkWithFallback(
    apiKey,
    3,
    level,
    buildExamStep3WritingSpeakingPrompt(institute, level, topic, spec),
    'Schritt 3/3 (Schreiben & Sprechen)'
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
 * Backward-compatible single-call wrapper (delegates strictly to the 3 real Gemini chunked steps).
 */
export async function generateDozentenExamWithAi(
  rawInput: Partial<DozentenExamGenerateRequest>
): Promise<DozentenExamPaper> {
  const { institute, level, topic, spec } = validateAndNormalizeChunkInput({
    ...rawInput,
    part: 1,
  });

  const step1 = await generateDozentenExamPart({ institute, level, title: topic, part: 1 });
  const step2 = await generateDozentenExamPart({ institute, level, title: topic, part: 2 });
  const step3 = await generateDozentenExamPart({ institute, level, title: topic, part: 3 });

  const mergedRaw: Record<string, unknown> = {
    title:
      (typeof step1.data.title === 'string' && step1.data.title.trim()) ||
      `${spec.examFullName} – Modelltest: ${topic}`,
    institute,
    level,
    topic,
    leseverstehen: step1.data.leseverstehen,
    sprachbausteine: step2.data.sprachbausteine,
    hoerverstehen: step2.data.hoerverstehen,
    schreiben: step3.data.schreiben,
    sprechen: step3.data.sprechen,
  };

  return sanitizeDozentenExamPaper(mergedRaw, { institute, level, topic });
}
