import type {
  LiveCareerStudioPayload,
  LiveCefrLevel,
  LiveExamHoerenPayload,
  LiveExamLesenPayload,
  LiveExamPayload,
  LiveExamProvider,
  LiveExamSchreibenPayload,
  LiveExamSkill,
  LiveExamSprachbausteinePayload,
  LiveExamSprechenPayload,
  LiveGrammarPayload,
  LiveHoerenPart,
  LiveLesenPart,
  LiveSprachbausteinePart,
} from '../types/liveAiGenerator';
import { hasConfiguredApiBackend, resolveApiUrl } from './apiClient';
import {
  buildDirectGeminiRestUrl,
  classifyGeminiHttpError,
  cleanOptionalApiKey,
  decideLiveAiTransportMode,
  isNonJsonStatic404,
  isValidLiveAiErrorCode,
  LIVE_AI_ACTIVE_MODELS,
  LiveAiDiagnosticError,
} from './liveAiErrorDiagnosis';
import {
  buildCareerGenerationPrompt,
  buildExamGenerationPrompt,
  buildGrammarGenerationPrompt,
  createAntiRepeatSeed,
  getGrammarTopicsForLevel,
  normalizeLiveGrammarItems,
  pickRandomEverydayTheme,
} from './liveAiPromptLogic';

const DIRECT_SYSTEM_INSTRUCTION = `Du bist ein erfahrener, offiziell zertifizierter DaF-Prüfungsautor (telc, Goethe-Zertifikat, ÖSD) und Bewerbungscoach für die Plattform GoGermany.
Deine Aufgaben:
- Erstelle immer 100% neue, sprachlich einwandfreie, realistische deutsche Inhalte exakt auf dem angeforderten GER-Niveau (A1, A2, B1, B2, C1 oder C2).
- Nutze den mitgelieferten Seed und das Zufallsthema aktiv, damit keine zwei Durchläufe jemals identisch sind.
- Achte auf eindeutige, zweifelsfreie richtige Lösungen und realistische Ablenker.
- Alle arabischen Erklärungen und Tipps müssen klares, korrektes Hocharabisch (العربية الفصحى المبسطة) sein.
- Halte dich strikt an das vorgegebene JSON-Schema. Schreibe niemals Kommentare, Markdown-Codeblöcke oder Denkprozesse in JSON-Werte.`;

const directUnavailableModels = new Set<string>();

function readOptionalDirectGeminiKey(): string {
  const env = (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env;
  return cleanOptionalApiKey(env?.VITE_GEMINI_API_KEY);
}

function sanitizeJsonStrings<T>(value: T): T {
  if (typeof value === 'string') {
    return value
      .replace(/```[\s\S]*$/g, '')
      .replace(/\s*—\s*WAIT!.*$/i, '')
      .trim() as T;
  }
  if (Array.isArray(value)) {
    return value.map((item) => sanitizeJsonStrings(item)) as T;
  }
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      out[k] = sanitizeJsonStrings(v);
    }
    return out as T;
  }
  return value;
}

function extractGeminiRestText(payload: Record<string, unknown>): string {
  const candidates = Array.isArray(payload.candidates) ? payload.candidates : [];
  const first = candidates[0] as Record<string, unknown> | undefined;
  const content = first?.content as Record<string, unknown> | undefined;
  const parts = Array.isArray(content?.parts) ? content.parts : [];
  return parts
    .map((p) => (p && typeof (p as { text?: unknown }).text === 'string' ? (p as { text: string }).text : ''))
    .join('')
    .trim();
}

function extractGeminiRestErrorMessage(payload: Record<string, unknown>, fallbackText: string): string {
  const errObj = payload.error as Record<string, unknown> | undefined;
  if (errObj && typeof errObj.message === 'string' && errObj.message.trim()) {
    return errObj.message.trim();
  }
  if (typeof payload.error === 'string' && payload.error.trim()) {
    return payload.error.trim();
  }
  return fallbackText.slice(0, 240);
}

async function callDirectGeminiRest<T>(
  prompt: string,
  responseSchema: Record<string, unknown>,
  signal?: AbortSignal
): Promise<{ data: T; modelUsed: string }> {
  const apiKey = readOptionalDirectGeminiKey();
  if (!apiKey) {
    throw new LiveAiDiagnosticError({
      code: 'MISSING_API_KEY',
      message:
        'Fehlender Gemini API-Key: Für den direkten Browser-Aufruf auf statischem Hosting muss VITE_GEMINI_API_KEY gesetzt sein (oder ein Backend über VITE_API_BASE_URL verbunden werden).',
    });
  }

  const candidates = LIVE_AI_ACTIVE_MODELS.filter((m) => !directUnavailableModels.has(m));
  const modelsToTry = candidates.length > 0 ? candidates : [...LIVE_AI_ACTIVE_MODELS];
  let lastError: LiveAiDiagnosticError | null = null;

  for (const model of modelsToTry) {
    const url = buildDirectGeminiRestUrl(model);
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: DIRECT_SYSTEM_INSTRUCTION }],
          },
          contents: [
            {
              role: 'user',
              parts: [{ text: prompt }],
            },
          ],
          generationConfig: {
            responseMimeType: 'application/json',
            responseSchema,
            temperature: 0.85,
          },
        }),
        signal,
      });

      const rawText = await res.text();
      let parsedBody: Record<string, unknown> = {};
      try {
        parsedBody = rawText ? (JSON.parse(rawText) as Record<string, unknown>) : {};
      } catch {
        parsedBody = {};
      }

      if (!res.ok) {
        const rawMsg = extractGeminiRestErrorMessage(parsedBody, rawText);
        const classified = classifyGeminiHttpError({
          status: res.status,
          rawMessage: rawMsg,
          model,
        });
        lastError = new LiveAiDiagnosticError({
          code: classified.code,
          httpStatus: res.status,
          model,
          detail: classified.detail,
          message: classified.userMessageDe,
        });

        if (classified.code === 'MODEL_NOT_FOUND') {
          directUnavailableModels.add(model);
          continue; // Try next active model immediately
        }
        if (
          classified.code === 'INVALID_API_KEY' ||
          classified.code === 'MISSING_API_KEY'
        ) {
          throw lastError;
        }
        continue;
      }

      const jsonText = extractGeminiRestText(parsedBody);
      if (!jsonText) {
        throw new LiveAiDiagnosticError({
          code: 'JSON_PARSE_ERROR',
          model,
          message: `Das KI-Modell „${model}“ hat eine leere Antwort geliefert. Bitte klicke auf „Erneut versuchen“.`,
        });
      }

      const cleanedJson = jsonText.replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/i, '').trim();
      const data = sanitizeJsonStrings(JSON.parse(cleanedJson) as T);
      return { data, modelUsed: model };
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        throw err;
      }
      if (err instanceof LiveAiDiagnosticError) {
        lastError = err;
        if (err.code === 'INVALID_API_KEY' || err.code === 'MISSING_API_KEY') {
          throw err;
        }
        continue;
      }
      const msg = err instanceof Error ? err.message : String(err);
      const classified = classifyGeminiHttpError({
        rawMessage: msg,
        model,
      });
      lastError = new LiveAiDiagnosticError({
        code: classified.code,
        model,
        detail: classified.detail,
        message: classified.userMessageDe,
      });
    }
  }

  throw (
    lastError ??
    new LiveAiDiagnosticError({
      code: 'UPSTREAM_ERROR',
      message: 'Die Gemini API konnte keine gültige Aufgabe liefern. Bitte versuche es erneut.',
    })
  );
}

/* ============================================================================
 * REST JSON SCHEMAS FOR DIRECT STATIC-HOST FALLBACK
 * ============================================================================ */

const REST_GRAMMAR_SCHEMA = {
  type: 'OBJECT',
  properties: {
    title: { type: 'STRING' },
    introDe: { type: 'STRING' },
    introAr: { type: 'STRING' },
    items: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: {
          sentenceWithGap: { type: 'STRING' },
          options: { type: 'ARRAY', items: { type: 'STRING' } },
          correctAnswer: { type: 'STRING' },
          explanationDe: { type: 'STRING' },
          explanationAr: { type: 'STRING' },
          grammarHintDe: { type: 'STRING' },
        },
        required: [
          'sentenceWithGap',
          'options',
          'correctAnswer',
          'explanationDe',
          'explanationAr',
          'grammarHintDe',
        ],
      },
    },
  },
  required: ['title', 'introDe', 'introAr', 'items'],
};

const REST_QUESTION_SCHEMA = {
  type: 'OBJECT',
  properties: {
    number: { type: 'INTEGER' },
    prompt: { type: 'STRING' },
    targetTextLabel: { type: 'STRING' },
    options: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: {
          key: { type: 'STRING' },
          label: { type: 'STRING' },
        },
        required: ['key', 'label'],
      },
    },
    correctKey: { type: 'STRING' },
    explanationDe: { type: 'STRING' },
    explanationAr: { type: 'STRING' },
  },
  required: ['number', 'prompt', 'options', 'correctKey', 'explanationDe', 'explanationAr'],
};

const REST_LESEN_SCHEMA = {
  type: 'OBJECT',
  properties: {
    partTitleDe: { type: 'STRING' },
    title: { type: 'STRING' },
    instructionsDe: { type: 'STRING' },
    instructionsAr: { type: 'STRING' },
    referenceList: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: { key: { type: 'STRING' }, text: { type: 'STRING' } },
        required: ['key', 'text'],
      },
    },
    texts: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: {
          label: { type: 'STRING' },
          title: { type: 'STRING' },
          body: { type: 'STRING' },
        },
        required: ['label', 'title', 'body'],
      },
    },
    questions: { type: 'ARRAY', items: REST_QUESTION_SCHEMA },
  },
  required: ['partTitleDe', 'title', 'instructionsDe', 'instructionsAr', 'texts', 'questions'],
};

const REST_SPRACHBAUSTEINE_SCHEMA = {
  type: 'OBJECT',
  properties: {
    partTitleDe: { type: 'STRING' },
    title: { type: 'STRING' },
    instructionsDe: { type: 'STRING' },
    instructionsAr: { type: 'STRING' },
    textTitle: { type: 'STRING' },
    clozeText: { type: 'STRING' },
    wordBank: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: { key: { type: 'STRING' }, word: { type: 'STRING' } },
        required: ['key', 'word'],
      },
    },
    questions: { type: 'ARRAY', items: REST_QUESTION_SCHEMA },
  },
  required: [
    'partTitleDe',
    'title',
    'instructionsDe',
    'instructionsAr',
    'textTitle',
    'clozeText',
    'questions',
  ],
};

const REST_HOEREN_SCHEMA = {
  type: 'OBJECT',
  properties: {
    partTitleDe: { type: 'STRING' },
    title: { type: 'STRING' },
    audioContextDe: { type: 'STRING' },
    instructionsDe: { type: 'STRING' },
    instructionsAr: { type: 'STRING' },
    transcript: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: { speaker: { type: 'STRING' }, text: { type: 'STRING' } },
        required: ['speaker', 'text'],
      },
    },
    questions: { type: 'ARRAY', items: REST_QUESTION_SCHEMA },
  },
  required: [
    'partTitleDe',
    'title',
    'audioContextDe',
    'instructionsDe',
    'instructionsAr',
    'transcript',
    'questions',
  ],
};

const REST_SCHREIBEN_SCHEMA = {
  type: 'OBJECT',
  properties: {
    taskType: { type: 'STRING' },
    title: { type: 'STRING' },
    situationDe: { type: 'STRING' },
    situationAr: { type: 'STRING' },
    instructionsDe: { type: 'STRING' },
    register: { type: 'STRING' },
    minWords: { type: 'INTEGER' },
    contentPoints: { type: 'ARRAY', items: { type: 'STRING' } },
    redemittel: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: {
          category: { type: 'STRING' },
          phrases: { type: 'ARRAY', items: { type: 'STRING' } },
        },
        required: ['category', 'phrases'],
      },
    },
    modelSolution: { type: 'STRING' },
    modelSolutionNotesDe: { type: 'STRING' },
  },
  required: [
    'taskType',
    'title',
    'situationDe',
    'situationAr',
    'instructionsDe',
    'register',
    'minWords',
    'contentPoints',
    'redemittel',
    'modelSolution',
    'modelSolutionNotesDe',
  ],
};

const REST_SPRECHEN_SCHEMA = {
  type: 'OBJECT',
  properties: {
    title: { type: 'STRING' },
    topicSummaryDe: { type: 'STRING' },
    parts: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: {
          partNumber: { type: 'INTEGER' },
          title: { type: 'STRING' },
          taskDescriptionDe: { type: 'STRING' },
          taskDescriptionAr: { type: 'STRING' },
          guidingQuestions: { type: 'ARRAY', items: { type: 'STRING' } },
          redemittel: {
            type: 'ARRAY',
            items: {
              type: 'OBJECT',
              properties: { de: { type: 'STRING' }, ar: { type: 'STRING' } },
              required: ['de', 'ar'],
            },
          },
          sampleDialogue: {
            type: 'ARRAY',
            items: {
              type: 'OBJECT',
              properties: { speaker: { type: 'STRING' }, text: { type: 'STRING' } },
              required: ['speaker', 'text'],
            },
          },
        },
        required: [
          'partNumber',
          'title',
          'taskDescriptionDe',
          'taskDescriptionAr',
          'guidingQuestions',
          'redemittel',
          'sampleDialogue',
        ],
      },
    },
  },
  required: ['title', 'topicSummaryDe', 'parts'],
};

const REST_CAREER_SCHEMA = {
  type: 'OBJECT',
  properties: {
    applicantName: { type: 'STRING' },
    companyName: { type: 'STRING' },
    city: { type: 'STRING' },
    anschreibenSubject: { type: 'STRING' },
    anschreibenBody: { type: 'STRING' },
    anschreibenTipsAr: { type: 'STRING' },
    lebenslaufProfileDe: { type: 'STRING' },
    lebenslaufSections: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: {
          headingDe: { type: 'STRING' },
          entries: { type: 'ARRAY', items: { type: 'STRING' } },
        },
        required: ['headingDe', 'entries'],
      },
    },
    interviewQuestions: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: {
          questionDe: { type: 'STRING' },
          tipAr: { type: 'STRING' },
          sampleAnswerDe: { type: 'STRING' },
          followUpDe: { type: 'STRING' },
        },
        required: ['questionDe', 'tipAr', 'sampleAnswerDe', 'followUpDe'],
      },
    },
  },
  required: [
    'applicantName',
    'companyName',
    'city',
    'anschreibenSubject',
    'anschreibenBody',
    'anschreibenTipsAr',
    'lebenslaufProfileDe',
    'lebenslaufSections',
    'interviewQuestions',
  ],
};

function sanitizeDirectQuestions(
  raw: {
    prompt?: string;
    targetTextLabel?: string;
    options?: { key?: string; label?: string }[];
    correctKey?: string;
    explanationDe?: string;
    explanationAr?: string;
  }[]
) {
  return (Array.isArray(raw) ? raw : [])
    .filter((q) => q && typeof q.prompt === 'string' && Array.isArray(q.options) && q.options.length >= 2)
    .map((q, idx) => {
      const options = (q.options ?? [])
        .map((opt, optIdx) => ({
          key: String(opt?.key ?? String.fromCharCode(97 + optIdx)).trim(),
          label: String(opt?.label ?? '').trim(),
        }))
        .filter((o) => o.key && o.label);
      const rawKey = String(q.correctKey ?? '').trim();
      const matched = options.find((o) => o.key.toLowerCase() === rawKey.toLowerCase());
      return {
        id: `q-${idx + 1}`,
        number: idx + 1,
        prompt: String(q.prompt).trim(),
        targetTextLabel: q.targetTextLabel?.trim() || undefined,
        options,
        correctKey: matched?.key ?? options[0]?.key ?? 'a',
        explanationDe: String(q.explanationDe ?? '').trim() || 'Siehe Textbeleg.',
        explanationAr: String(q.explanationAr ?? '').trim() || 'راجع النص للتحقق من الإجابة.',
      };
    });
}

/* ============================================================================
 * BACKEND + DIRECT-REST TRANSPORT ROUTER
 * ============================================================================ */

async function postLiveGeneratorWithFallback<T>(
  endpoint: string,
  body: Record<string, unknown>,
  directGenerator: () => Promise<T>,
  signal?: AbortSignal
): Promise<T> {
  const directApiKey = readOptionalDirectGeminiKey();
  const mode = decideLiveAiTransportMode({
    hasApiBackend: hasConfiguredApiBackend(),
    directApiKey,
  });

  if (mode === 'direct') {
    return directGenerator();
  }

  if (mode === 'unconfigured') {
    const classified = classifyGeminiHttpError({
      status: 404,
      isStaticHtml404: true,
      endpoint,
    });
    throw new LiveAiDiagnosticError({
      code: classified.code,
      httpStatus: 404,
      detail: classified.detail,
      message: classified.userMessageDe,
    });
  }

  // Primary mode: Express server-side proxy (/api/ai/live-generate/*)
  let res: Response;
  try {
    res = await fetch(resolveApiUrl(endpoint), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal,
    });
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw err;
    }
    if (directApiKey) {
      return directGenerator();
    }
    const msg = err instanceof Error ? err.message : String(err);
    const classified = classifyGeminiHttpError({ rawMessage: msg });
    throw new LiveAiDiagnosticError({
      code: classified.code,
      detail: classified.detail,
      message: classified.userMessageDe,
    });
  }

  const text = await res.text();
  const contentType = res.headers.get('content-type') || '';

  if (isNonJsonStatic404({ status: res.status, contentType, bodyText: text })) {
    if (directApiKey) {
      return directGenerator();
    }
    const classified = classifyGeminiHttpError({
      status: res.status,
      isStaticHtml404: true,
      endpoint,
    });
    throw new LiveAiDiagnosticError({
      code: classified.code,
      httpStatus: res.status,
      detail: classified.detail,
      message: classified.userMessageDe,
    });
  }

  let parsed: Record<string, unknown> = {};
  try {
    parsed = text ? (JSON.parse(text) as Record<string, unknown>) : {};
  } catch {
    parsed = {};
  }

  if (!res.ok) {
    const serverMsg =
      typeof parsed.error === 'string' && parsed.error.trim()
        ? parsed.error.trim()
        : '';
    const serverCode = isValidLiveAiErrorCode(parsed.errorCode)
      ? parsed.errorCode
      : undefined;

    if (serverCode) {
      throw new LiveAiDiagnosticError({
        code: serverCode,
        httpStatus: res.status,
        message:
          serverMsg ||
          `Die KI-Anfrage wurde abgelehnt (${serverCode}, HTTP ${res.status}).`,
      });
    }

    const classified = classifyGeminiHttpError({
      status: res.status,
      rawMessage: serverMsg || text.slice(0, 200),
      endpoint,
    });
    throw new LiveAiDiagnosticError({
      code: classified.code,
      httpStatus: res.status,
      detail: classified.detail,
      message: serverMsg || classified.userMessageDe,
    });
  }

  return parsed as unknown as T;
}

/* ============================================================================
 * PUBLIC LIVE GENERATOR FUNCTIONS (GRAMMAR, EXAM, CAREER STUDIO)
 * ============================================================================ */

async function generateGrammarDirect(params: {
  level: LiveCefrLevel;
  topicId: string;
  excludeTheme?: string;
  itemCount?: number;
  signal?: AbortSignal;
}): Promise<LiveGrammarPayload> {
  const topics = getGrammarTopicsForLevel(params.level);
  const chosenTopic = topics.find((t) => t.id === params.topicId) ?? topics[0];
  const seed = createAntiRepeatSeed();
  const theme = pickRandomEverydayTheme(params.excludeTheme);
  const itemCount = Math.max(12, Math.min(15, params.itemCount ?? 13));

  const prompt = buildGrammarGenerationPrompt({
    level: params.level,
    topicLabel: chosenTopic.labelDe,
    seed,
    theme,
    itemCount,
  });

  const { data, modelUsed } = await callDirectGeminiRest<{
    title: string;
    introDe: string;
    introAr: string;
    items: {
      sentenceWithGap: string;
      options: [string, string, string, string];
      correctAnswer: string;
      explanationDe: string;
      explanationAr: string;
      grammarHintDe: string;
    }[];
  }>(prompt, REST_GRAMMAR_SCHEMA, params.signal);

  const items = normalizeLiveGrammarItems(data.items ?? []);
  if (items.length < 8) {
    throw new LiveAiDiagnosticError({
      code: 'JSON_PARSE_ERROR',
      model: modelUsed,
      message: 'Die generierte Grammatik-Übung war unvollständig. Bitte klicke auf „Erneut versuchen“.',
    });
  }

  return {
    level: params.level,
    topicId: chosenTopic.id,
    topicLabel: chosenTopic.labelDe,
    title: data.title?.trim() || `${chosenTopic.labelDe} (${params.level})`,
    introDe:
      data.introDe?.trim() ||
      `Löse die ${items.length} neuen Grammatik-Aufgaben zum Thema „${theme}“.`,
    introAr:
      data.introAr?.trim() ||
      `أكمل الجمل التالية باختيار الإجابة الصحيحة لمستوى ${params.level}.`,
    items,
    meta: { seed, theme, generatedAt: new Date().toISOString(), model: modelUsed },
  };
}

async function generateExamDirect(params: {
  provider: LiveExamProvider;
  level: LiveCefrLevel;
  skill: LiveExamSkill;
  part?: LiveLesenPart | LiveSprachbausteinePart | LiveHoerenPart;
  excludeTheme?: string;
  signal?: AbortSignal;
}): Promise<LiveExamPayload> {
  const seed = createAntiRepeatSeed();
  const theme = pickRandomEverydayTheme(params.excludeTheme);
  const prompt = buildExamGenerationPrompt({
    provider: params.provider,
    level: params.level,
    skill: params.skill,
    part: params.part,
    seed,
    theme,
  });

  if (params.skill === 'lesen') {
    const part: LiveLesenPart =
      params.part === 'teil2' || params.part === 'teil3' ? params.part : 'teil1';
    const { data, modelUsed } = await callDirectGeminiRest<
      Omit<LiveExamLesenPayload, 'skill' | 'provider' | 'level' | 'part' | 'meta' | 'texts'> & {
        texts: { label: string; title: string; body: string }[];
      }
    >(prompt, REST_LESEN_SCHEMA, params.signal);

    return {
      skill: 'lesen',
      provider: params.provider,
      level: params.level,
      part,
      partTitleDe: data.partTitleDe?.trim() || `Lesen · ${part.toUpperCase()}`,
      title: data.title?.trim() || `Lesen ${params.level} – ${theme}`,
      instructionsDe: data.instructionsDe?.trim() || 'Lies die Texte sorgfältig und löse die Aufgaben.',
      instructionsAr: data.instructionsAr?.trim() || 'اقرأ النصوص بعناية وأجب عن الأسئلة.',
      referenceList: Array.isArray(data.referenceList) ? data.referenceList : undefined,
      texts: (data.texts ?? []).map((t, i) => ({
        id: `text-${i + 1}`,
        label: t.label?.trim() || `Text ${i + 1}`,
        title: t.title?.trim() || `Abschnitt ${i + 1}`,
        body: t.body?.trim() || '',
      })),
      questions: sanitizeDirectQuestions(data.questions ?? []),
      meta: { seed, theme, generatedAt: new Date().toISOString(), model: modelUsed },
    };
  }

  if (params.skill === 'sprachbausteine') {
    const part: LiveSprachbausteinePart = params.part === 'teil2' ? 'teil2' : 'teil1';
    const { data, modelUsed } = await callDirectGeminiRest<
      Omit<LiveExamSprachbausteinePayload, 'skill' | 'provider' | 'level' | 'part' | 'meta'>
    >(prompt, REST_SPRACHBAUSTEINE_SCHEMA, params.signal);

    return {
      skill: 'sprachbausteine',
      provider: params.provider,
      level: params.level,
      part,
      partTitleDe: data.partTitleDe?.trim() || `Sprachbausteine · ${part.toUpperCase()}`,
      title: data.title?.trim() || `Sprachbausteine ${params.level} – ${theme}`,
      instructionsDe: data.instructionsDe?.trim() || 'Ergänze die fehlenden Wörter in den Lücken.',
      instructionsAr: data.instructionsAr?.trim() || 'املأ الفراغات بالكلمات الصحيحة.',
      textTitle: data.textTitle?.trim() || theme,
      clozeText: data.clozeText?.trim() || '',
      wordBank: Array.isArray(data.wordBank) ? data.wordBank : undefined,
      questions: sanitizeDirectQuestions(data.questions ?? []),
      meta: { seed, theme, generatedAt: new Date().toISOString(), model: modelUsed },
    };
  }

  if (params.skill === 'hoeren') {
    const part: LiveHoerenPart =
      params.part === 'teil2' || params.part === 'teil3' ? params.part : 'teil1';
    const { data, modelUsed } = await callDirectGeminiRest<
      Omit<LiveExamHoerenPayload, 'skill' | 'provider' | 'level' | 'part' | 'meta'>
    >(prompt, REST_HOEREN_SCHEMA, params.signal);

    return {
      skill: 'hoeren',
      provider: params.provider,
      level: params.level,
      part,
      partTitleDe: data.partTitleDe?.trim() || `Hören · ${part.toUpperCase()}`,
      title: data.title?.trim() || `Hören ${params.level} – ${theme}`,
      audioContextDe: data.audioContextDe?.trim() || theme,
      instructionsDe: data.instructionsDe?.trim() || 'Höre den Beitrag an und löse die Aufgaben.',
      instructionsAr: data.instructionsAr?.trim() || 'استمع جيداً للتسجيل ثم أجب عن الأسئلة.',
      transcript: (data.transcript ?? []).filter(
        (line) => line && typeof line.text === 'string' && line.text.trim().length > 0
      ),
      questions: sanitizeDirectQuestions(data.questions ?? []),
      meta: { seed, theme, generatedAt: new Date().toISOString(), model: modelUsed },
    };
  }

  if (params.skill === 'schreiben') {
    const { data, modelUsed } = await callDirectGeminiRest<
      Omit<LiveExamSchreibenPayload, 'skill' | 'provider' | 'level' | 'meta'>
    >(prompt, REST_SCHREIBEN_SCHEMA, params.signal);

    const register =
      data.register === 'informell' || data.register === 'halbformell'
        ? data.register
        : 'formell';
    return {
      skill: 'schreiben',
      provider: params.provider,
      level: params.level,
      taskType: data.taskType?.trim() || 'Formelle E-Mail',
      title: data.title?.trim() || `Schreiben ${params.level} – ${theme}`,
      situationDe: data.situationDe?.trim() || '',
      situationAr: data.situationAr?.trim() || '',
      instructionsDe: data.instructionsDe?.trim() || 'Schreibe einen klar strukturierten Text.',
      register,
      minWords: Math.max(40, Math.min(350, Number(data.minWords) || 120)),
      contentPoints: Array.isArray(data.contentPoints) ? data.contentPoints : [],
      redemittel: Array.isArray(data.redemittel) ? data.redemittel : [],
      modelSolution: data.modelSolution?.trim() || '',
      modelSolutionNotesDe: data.modelSolutionNotesDe?.trim() || '',
      meta: { seed, theme, generatedAt: new Date().toISOString(), model: modelUsed },
    };
  }

  const { data, modelUsed } = await callDirectGeminiRest<
    Omit<LiveExamSprechenPayload, 'skill' | 'provider' | 'level' | 'meta'>
  >(prompt, REST_SPRECHEN_SCHEMA, params.signal);

  return {
    skill: 'sprechen',
    provider: params.provider,
    level: params.level,
    title: data.title?.trim() || `Sprechen ${params.level} – ${theme}`,
    topicSummaryDe: data.topicSummaryDe?.trim() || theme,
    parts: (data.parts ?? []).slice(0, 3).map((part, idx) => ({
      partNumber: (idx + 1) as 1 | 2 | 3,
      title: part.title?.trim() || `Teil ${idx + 1}`,
      taskDescriptionDe: part.taskDescriptionDe?.trim() || '',
      taskDescriptionAr: part.taskDescriptionAr?.trim() || '',
      guidingQuestions: Array.isArray(part.guidingQuestions) ? part.guidingQuestions : [],
      redemittel: Array.isArray(part.redemittel) ? part.redemittel : [],
      sampleDialogue: Array.isArray(part.sampleDialogue) ? part.sampleDialogue : [],
    })),
    meta: { seed, theme, generatedAt: new Date().toISOString(), model: modelUsed },
  };
}

async function generateCareerDirect(params: {
  profession: string;
  targetLevel: LiveCefrLevel;
  signal?: AbortSignal;
}): Promise<LiveCareerStudioPayload> {
  const profession = params.profession.trim().slice(0, 120) || 'Pflegefachkraft';
  const seed = createAntiRepeatSeed();
  const prompt = buildCareerGenerationPrompt({
    profession,
    targetLevel: params.targetLevel,
    seed,
  });

  const { data, modelUsed } = await callDirectGeminiRest<{
    applicantName: string;
    companyName: string;
    city: string;
    anschreibenSubject: string;
    anschreibenBody: string;
    anschreibenTipsAr: string;
    lebenslaufProfileDe: string;
    lebenslaufSections: { headingDe: string; entries: string[] }[];
    interviewQuestions: {
      questionDe: string;
      tipAr: string;
      sampleAnswerDe: string;
      followUpDe: string;
    }[];
  }>(prompt, REST_CAREER_SCHEMA, params.signal);

  return {
    profession,
    targetLevel: params.targetLevel,
    applicantName: data.applicantName?.trim() || 'Youssef Benali',
    companyName: data.companyName?.trim() || 'Musterbetrieb GmbH',
    city: data.city?.trim() || 'München',
    anschreibenSubject:
      data.anschreibenSubject?.trim() || `Bewerbung um einen Ausbildungsplatz als ${profession}`,
    anschreibenBody: data.anschreibenBody?.trim() || '',
    anschreibenTipsAr: data.anschreibenTipsAr?.trim() || '',
    lebenslaufProfileDe: data.lebenslaufProfileDe?.trim() || '',
    lebenslaufSections: Array.isArray(data.lebenslaufSections) ? data.lebenslaufSections : [],
    interviewQuestions: (data.interviewQuestions ?? []).map((q, idx) => ({
      id: `iq-${idx + 1}`,
      questionDe: q.questionDe?.trim() || '',
      tipAr: q.tipAr?.trim() || '',
      sampleAnswerDe: q.sampleAnswerDe?.trim() || '',
      followUpDe: q.followUpDe?.trim() || '',
    })),
    meta: {
      seed,
      theme: profession,
      generatedAt: new Date().toISOString(),
      model: modelUsed,
    },
  };
}

export function fetchLiveGrammarExercise(params: {
  level: LiveCefrLevel;
  topicId: string;
  excludeTheme?: string;
  itemCount?: number;
  signal?: AbortSignal;
}): Promise<LiveGrammarPayload> {
  return postLiveGeneratorWithFallback<LiveGrammarPayload>(
    '/api/ai/live-generate/grammar',
    {
      level: params.level,
      topicId: params.topicId,
      excludeTheme: params.excludeTheme,
      itemCount: params.itemCount ?? 13,
    },
    () => generateGrammarDirect(params),
    params.signal
  );
}

export function fetchLiveExamExercise(params: {
  provider: LiveExamProvider;
  level: LiveCefrLevel;
  skill: LiveExamSkill;
  part?: LiveLesenPart | LiveSprachbausteinePart | LiveHoerenPart;
  excludeTheme?: string;
  signal?: AbortSignal;
}): Promise<LiveExamPayload> {
  return postLiveGeneratorWithFallback<LiveExamPayload>(
    '/api/ai/live-generate/exam',
    {
      provider: params.provider,
      level: params.level,
      skill: params.skill,
      part: params.part,
      excludeTheme: params.excludeTheme,
    },
    () => generateExamDirect(params),
    params.signal
  );
}

export function fetchLiveCareerStudioPack(params: {
  profession: string;
  targetLevel: LiveCefrLevel;
  signal?: AbortSignal;
}): Promise<LiveCareerStudioPayload> {
  return postLiveGeneratorWithFallback<LiveCareerStudioPayload>(
    '/api/ai/live-generate/career',
    {
      profession: params.profession,
      targetLevel: params.targetLevel,
    },
    () => generateCareerDirect(params),
    params.signal
  );
}
