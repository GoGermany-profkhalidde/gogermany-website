import { ThinkingLevel, Type, type Schema } from '@google/genai';
import {
  AssistantApiError,
  createGeminiClient,
  resolveGeminiApiKey,
} from './aiAssistant.ts';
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
} from '../src/types/liveAiGenerator.ts';
import {
  buildCareerGenerationPrompt,
  buildExamGenerationPrompt,
  buildGrammarGenerationPrompt,
  createAntiRepeatSeed,
  getGrammarTopicsForLevel,
  normalizeLiveGrammarItems,
  pickRandomEverydayTheme,
} from '../src/utils/liveAiPromptLogic.ts';
import {
  assertActiveGeminiModel,
  classifyGeminiHttpError,
  LIVE_AI_ACTIVE_MODELS,
} from '../src/utils/liveAiErrorDiagnosis.ts';

const MODEL_CANDIDATES: {
  model: string;
  thinkingConfig?: { thinkingBudget?: number; thinkingLevel?: ThinkingLevel };
}[] = [
  {
    model: assertActiveGeminiModel(LIVE_AI_ACTIVE_MODELS[0]),
    thinkingConfig: { thinkingBudget: 0 },
  },
  {
    model: assertActiveGeminiModel(LIVE_AI_ACTIVE_MODELS[1]),
    thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL },
  },
  {
    model: assertActiveGeminiModel(LIVE_AI_ACTIVE_MODELS[2]),
    thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
  },
];

const unavailableModels = new Set<string>();

const SYSTEM_INSTRUCTION = `Du bist ein erfahrener, offiziell zertifizierter DaF-Prüfungsautor (telc, Goethe-Zertifikat, ÖSD) und Bewerbungscoach für die Plattform GoGermany.
Deine Aufgaben:
- Erstelle immer 100% neue, sprachlich einwandfreie, realistische deutsche Inhalte exakt auf dem angeforderten GER-Niveau (A1, A2, B1, B2, C1 oder C2).
- Nutze den mitgelieferten Seed und das Zufallsthema aktiv, damit keine zwei Durchläufe jemals identisch sind.
- Achte auf eindeutige, zweifelsfreie richtige Lösungen und realistische Ablenker.
- Alle arabischen Erklärungen und Tipps müssen klares, korrektes Hocharabisch (العربية الفصحى المبسطة) sein.
- Halte dich strikt an das vorgegebene JSON-Schema. Schreibe niemals Kommentare, Markdown-Codeblöcke oder Denkprozesse in JSON-Werte.`;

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

function requireGeminiKey(): string {
  const apiKey = resolveGeminiApiKey();
  if (!apiKey) {
    throw new AssistantApiError(
      503,
      'Fehlender Gemini API-Key (GEMINI_API_KEY ist auf dem Server nicht konfiguriert).',
      'MISSING_API_KEY'
    );
  }
  return apiKey;
}

function getStatusCode(err: unknown): number | undefined {
  if (!err || typeof err !== 'object') return undefined;
  const e = err as Record<string, unknown>;
  if (typeof e.status === 'number') return e.status;
  if (typeof e.code === 'number') return e.code;
  return undefined;
}

function mapGeminiError(
  err: unknown,
  fallbackDe: string,
  attemptedModel?: string
): AssistantApiError {
  if (err instanceof AssistantApiError) return err;
  const status = getStatusCode(err);
  const msg = err instanceof Error ? err.message : String(err);
  const classified = classifyGeminiHttpError({
    status,
    rawMessage: msg,
    model: attemptedModel,
  });

  if (classified.code === 'INVALID_API_KEY') {
    return new AssistantApiError(503, classified.userMessageDe, classified.code);
  }
  if (classified.code === 'MODEL_NOT_FOUND') {
    return new AssistantApiError(404, classified.userMessageDe, classified.code);
  }
  if (classified.code === 'QUOTA_EXCEEDED') {
    return new AssistantApiError(429, classified.userMessageDe, classified.code);
  }
  if (classified.code === 'MISSING_API_KEY') {
    return new AssistantApiError(503, classified.userMessageDe, classified.code);
  }
  return new AssistantApiError(
    502,
    classified.userMessageDe || fallbackDe,
    classified.code
  );
}

async function generateStructuredJson<T>(
  prompt: string,
  responseSchema: Schema,
  fallbackErrorDe: string
): Promise<{ data: T; modelUsed: string }> {
  const apiKey = requireGeminiKey();
  const ai = createGeminiClient(apiKey);
  const candidates = MODEL_CANDIDATES.filter((c) => !unavailableModels.has(c.model));
  const modelsToTry = candidates.length > 0 ? candidates : MODEL_CANDIDATES;
  let lastError: unknown = null;
  let lastAttemptedModel = modelsToTry[0]?.model;

  for (const candidate of modelsToTry) {
    lastAttemptedModel = candidate.model;
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const response = await ai.models.generateContent({
          model: candidate.model,
          contents: prompt,
          config: {
            systemInstruction: SYSTEM_INSTRUCTION,
            responseMimeType: 'application/json',
            responseSchema,
            temperature: 0.85,
            ...(candidate.thinkingConfig
              ? { thinkingConfig: candidate.thinkingConfig }
              : {}),
          },
        });
        const rawText = (response.text ?? '').trim();
        if (!rawText) {
          throw new Error('Leere Antwort vom KI-Modell.');
        }
        const parsed = sanitizeJsonStrings(JSON.parse(rawText) as T);
        return { data: parsed, modelUsed: candidate.model };
      } catch (err) {
        lastError = err;
        const status = getStatusCode(err);
        const msg = err instanceof Error ? err.message : String(err);
        const isNotFound =
          status === 404 || /NOT_FOUND|not found|not supported|invalid model/i.test(msg);
        if (isNotFound) {
          unavailableModels.add(candidate.model);
          break; // try next model immediately and cache skip
        }
        const isTransient = status === 429 || (status !== undefined && status >= 500);
        if (isTransient && attempt === 0) {
          await new Promise((r) => setTimeout(r, 600));
          continue;
        }
        if (candidate !== modelsToTry[modelsToTry.length - 1]) {
          break; // try next model candidate before failing
        }
        throw mapGeminiError(err, fallbackErrorDe, candidate.model);
      }
    }
  }

  throw mapGeminiError(lastError, fallbackErrorDe, lastAttemptedModel);
}

/* ============================================================================
 * 1. LIVE GRAMMAR GENERATOR (A1–C2, 12–15 BRAND-NEW SENTENCES)
 * ============================================================================ */

const GRAMMAR_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING },
    introDe: { type: Type.STRING },
    introAr: { type: Type.STRING },
    items: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          sentenceWithGap: { type: Type.STRING },
          options: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
          correctAnswer: { type: Type.STRING },
          explanationDe: { type: Type.STRING },
          explanationAr: { type: Type.STRING },
          grammarHintDe: { type: Type.STRING },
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

export async function generateLiveGrammarWithAi(input: {
  level: LiveCefrLevel;
  topicId?: string;
  excludeTheme?: string;
  itemCount?: number;
}): Promise<LiveGrammarPayload> {
  const topics = getGrammarTopicsForLevel(input.level);
  const chosenTopic =
    topics.find((t) => t.id === input.topicId) ?? topics[0];
  const seed = createAntiRepeatSeed();
  const theme = pickRandomEverydayTheme(input.excludeTheme);
  const itemCount = Math.max(12, Math.min(15, input.itemCount ?? 13));

  const prompt = buildGrammarGenerationPrompt({
    level: input.level,
    topicLabel: chosenTopic.labelDe,
    seed,
    theme,
    itemCount,
  });

  const { data, modelUsed } = await generateStructuredJson<{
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
  }>(
    prompt,
    GRAMMAR_SCHEMA,
    'Die neue Grammatik-Übung konnte gerade nicht erstellt werden. Bitte klicke auf „Erneut versuchen“.'
  );

  const items = normalizeLiveGrammarItems(data.items ?? []);
  if (items.length < 8) {
    throw new AssistantApiError(
      502,
      'Die generierte Grammatik-Übung war unvollständig. Bitte klicke auf „Erneut versuchen“.'
    );
  }

  return {
    level: input.level,
    topicId: chosenTopic.id,
    topicLabel: chosenTopic.labelDe,
    title: data.title?.trim() || `${chosenTopic.labelDe} (${input.level})`,
    introDe:
      data.introDe?.trim() ||
      `Löse die ${items.length} neuen Grammatik-Aufgaben zum Thema „${theme}“.`,
    introAr:
      data.introAr?.trim() ||
      `أكمل الجمل التالية باختيار الإجابة الصحيحة لمستوى ${input.level}.`,
    items,
    meta: {
      seed,
      theme,
      generatedAt: new Date().toISOString(),
      model: modelUsed,
    },
  };
}

/* ============================================================================
 * 2. LIVE EXAM GENERATOR (A1–C2 · telc / Goethe / ÖSD · ALL 5 SKILLS)
 * ============================================================================ */

const QUESTION_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    number: { type: Type.INTEGER },
    prompt: { type: Type.STRING },
    targetTextLabel: { type: Type.STRING },
    options: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          key: { type: Type.STRING },
          label: { type: Type.STRING },
        },
        required: ['key', 'label'],
      },
    },
    correctKey: { type: Type.STRING },
    explanationDe: { type: Type.STRING },
    explanationAr: { type: Type.STRING },
  },
  required: ['number', 'prompt', 'options', 'correctKey', 'explanationDe', 'explanationAr'],
};

const LESEN_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    partTitleDe: { type: Type.STRING },
    title: { type: Type.STRING },
    instructionsDe: { type: Type.STRING },
    instructionsAr: { type: Type.STRING },
    referenceList: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          key: { type: Type.STRING },
          text: { type: Type.STRING },
        },
        required: ['key', 'text'],
      },
    },
    texts: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          label: { type: Type.STRING },
          title: { type: Type.STRING },
          body: { type: Type.STRING },
        },
        required: ['label', 'title', 'body'],
      },
    },
    questions: {
      type: Type.ARRAY,
      items: QUESTION_SCHEMA,
    },
  },
  required: ['partTitleDe', 'title', 'instructionsDe', 'instructionsAr', 'texts', 'questions'],
};

const SPRACHBAUSTEINE_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    partTitleDe: { type: Type.STRING },
    title: { type: Type.STRING },
    instructionsDe: { type: Type.STRING },
    instructionsAr: { type: Type.STRING },
    textTitle: { type: Type.STRING },
    clozeText: { type: Type.STRING },
    wordBank: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          key: { type: Type.STRING },
          word: { type: Type.STRING },
        },
        required: ['key', 'word'],
      },
    },
    questions: {
      type: Type.ARRAY,
      items: QUESTION_SCHEMA,
    },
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

const HOEREN_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    partTitleDe: { type: Type.STRING },
    title: { type: Type.STRING },
    audioContextDe: { type: Type.STRING },
    instructionsDe: { type: Type.STRING },
    instructionsAr: { type: Type.STRING },
    transcript: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          speaker: { type: Type.STRING },
          text: { type: Type.STRING },
        },
        required: ['speaker', 'text'],
      },
    },
    questions: {
      type: Type.ARRAY,
      items: QUESTION_SCHEMA,
    },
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

const SCHREIBEN_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    taskType: { type: Type.STRING },
    title: { type: Type.STRING },
    situationDe: { type: Type.STRING },
    situationAr: { type: Type.STRING },
    instructionsDe: { type: Type.STRING },
    register: { type: Type.STRING },
    minWords: { type: Type.INTEGER },
    contentPoints: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
    redemittel: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          category: { type: Type.STRING },
          phrases: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
        },
        required: ['category', 'phrases'],
      },
    },
    modelSolution: { type: Type.STRING },
    modelSolutionNotesDe: { type: Type.STRING },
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

const SPRECHEN_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING },
    topicSummaryDe: { type: Type.STRING },
    parts: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          partNumber: { type: Type.INTEGER },
          title: { type: Type.STRING },
          taskDescriptionDe: { type: Type.STRING },
          taskDescriptionAr: { type: Type.STRING },
          guidingQuestions: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
          redemittel: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                de: { type: Type.STRING },
                ar: { type: Type.STRING },
              },
              required: ['de', 'ar'],
            },
          },
          sampleDialogue: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                speaker: { type: Type.STRING },
                text: { type: Type.STRING },
              },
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

function sanitizeQuestions(
  raw: {
    number?: number;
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
      const matched = options.find(
        (o) => o.key.toLowerCase() === rawKey.toLowerCase()
      );
      return {
        id: `q-${idx + 1}`,
        number: idx + 1,
        prompt: String(q.prompt).trim(),
        targetTextLabel: q.targetTextLabel?.trim() || undefined,
        options,
        correctKey: matched?.key ?? options[0]?.key ?? 'a',
        explanationDe:
          String(q.explanationDe ?? '').trim() || 'Siehe Textbeleg.',
        explanationAr:
          String(q.explanationAr ?? '').trim() || 'راجع النص للتحقق من الإجابة.',
      };
    });
}

export async function generateLiveExamWithAi(input: {
  provider: LiveExamProvider;
  level: LiveCefrLevel;
  skill: LiveExamSkill;
  part?: LiveLesenPart | LiveSprachbausteinePart | LiveHoerenPart;
  excludeTheme?: string;
}): Promise<LiveExamPayload> {
  const seed = createAntiRepeatSeed();
  const theme = pickRandomEverydayTheme(input.excludeTheme);
  const prompt = buildExamGenerationPrompt({
    provider: input.provider,
    level: input.level,
    skill: input.skill,
    part: input.part,
    seed,
    theme,
  });

  const fallbackError =
    'Die neue Prüfungsaufgabe konnte gerade nicht generiert werden. Bitte klicke auf „Erneut versuchen“.';

  if (input.skill === 'lesen') {
    const part: LiveLesenPart =
      input.part === 'teil2' || input.part === 'teil3' ? input.part : 'teil1';
    const { data, modelUsed } = await generateStructuredJson<
      Omit<LiveExamLesenPayload, 'skill' | 'provider' | 'level' | 'part' | 'meta' | 'texts'> & {
        texts: { label: string; title: string; body: string }[];
      }
    >(prompt, LESEN_SCHEMA, fallbackError);

    const texts = (data.texts ?? []).map((t, i) => ({
      id: `text-${i + 1}`,
      label: t.label?.trim() || `Text ${i + 1}`,
      title: t.title?.trim() || `Abschnitt ${i + 1}`,
      body: t.body?.trim() || '',
    }));
    const questions = sanitizeQuestions(data.questions ?? []);
    if (texts.length === 0 || questions.length === 0) {
      throw new AssistantApiError(502, fallbackError);
    }

    return {
      skill: 'lesen',
      provider: input.provider,
      level: input.level,
      part,
      partTitleDe: data.partTitleDe?.trim() || `Lesen · ${part.toUpperCase()}`,
      title: data.title?.trim() || `Lesen ${input.level} – ${theme}`,
      instructionsDe: data.instructionsDe?.trim() || 'Lies die Texte sorgfältig und löse die Aufgaben.',
      instructionsAr: data.instructionsAr?.trim() || 'اقرأ النصوص بعناية وأجب عن الأسئلة.',
      referenceList: Array.isArray(data.referenceList) ? data.referenceList : undefined,
      texts,
      questions,
      meta: { seed, theme, generatedAt: new Date().toISOString(), model: modelUsed },
    };
  }

  if (input.skill === 'sprachbausteine') {
    const part: LiveSprachbausteinePart = input.part === 'teil2' ? 'teil2' : 'teil1';
    const { data, modelUsed } = await generateStructuredJson<
      Omit<LiveExamSprachbausteinePayload, 'skill' | 'provider' | 'level' | 'part' | 'meta'>
    >(prompt, SPRACHBAUSTEINE_SCHEMA, fallbackError);

    const questions = sanitizeQuestions(data.questions ?? []);
    if (!data.clozeText?.trim() || questions.length === 0) {
      throw new AssistantApiError(502, fallbackError);
    }

    return {
      skill: 'sprachbausteine',
      provider: input.provider,
      level: input.level,
      part,
      partTitleDe: data.partTitleDe?.trim() || `Sprachbausteine · ${part.toUpperCase()}`,
      title: data.title?.trim() || `Sprachbausteine ${input.level} – ${theme}`,
      instructionsDe:
        data.instructionsDe?.trim() || 'Ergänze die fehlenden Wörter in den nummerierten Lücken.',
      instructionsAr:
        data.instructionsAr?.trim() || 'املأ الفراغات بالكلمات أو الصيغ النحوية الصحيحة.',
      textTitle: data.textTitle?.trim() || theme,
      clozeText: data.clozeText.trim(),
      wordBank: Array.isArray(data.wordBank) ? data.wordBank : undefined,
      questions,
      meta: { seed, theme, generatedAt: new Date().toISOString(), model: modelUsed },
    };
  }

  if (input.skill === 'hoeren') {
    const part: LiveHoerenPart =
      input.part === 'teil2' || input.part === 'teil3' ? input.part : 'teil1';
    const { data, modelUsed } = await generateStructuredJson<
      Omit<LiveExamHoerenPayload, 'skill' | 'provider' | 'level' | 'part' | 'meta'>
    >(prompt, HOEREN_SCHEMA, fallbackError);

    const questions = sanitizeQuestions(data.questions ?? []);
    const transcript = (data.transcript ?? []).filter(
      (line) => line && typeof line.text === 'string' && line.text.trim().length > 0
    );
    if (transcript.length === 0 || questions.length === 0) {
      throw new AssistantApiError(502, fallbackError);
    }

    return {
      skill: 'hoeren',
      provider: input.provider,
      level: input.level,
      part,
      partTitleDe: data.partTitleDe?.trim() || `Hören · ${part.toUpperCase()}`,
      title: data.title?.trim() || `Hören ${input.level} – ${theme}`,
      audioContextDe: data.audioContextDe?.trim() || theme,
      instructionsDe:
        data.instructionsDe?.trim() || 'Höre den Beitrag aufmerksam an und entscheide für jede Aussage.',
      instructionsAr:
        data.instructionsAr?.trim() || 'استمع جيداً للتسجيل الصوتي ثم أجب عن الأسئلة.',
      transcript,
      questions,
      meta: { seed, theme, generatedAt: new Date().toISOString(), model: modelUsed },
    };
  }

  if (input.skill === 'schreiben') {
    const { data, modelUsed } = await generateStructuredJson<
      Omit<LiveExamSchreibenPayload, 'skill' | 'provider' | 'level' | 'meta'>
    >(prompt, SCHREIBEN_SCHEMA, fallbackError);

    const register =
      data.register === 'informell' || data.register === 'halbformell'
        ? data.register
        : 'formell';

    return {
      skill: 'schreiben',
      provider: input.provider,
      level: input.level,
      taskType: data.taskType?.trim() || 'Formelle E-Mail',
      title: data.title?.trim() || `Schreiben ${input.level} – ${theme}`,
      situationDe: data.situationDe?.trim() || '',
      situationAr: data.situationAr?.trim() || '',
      instructionsDe:
        data.instructionsDe?.trim() ||
        'Schreibe einen klar strukturierten Text und gehe auf alle Leitpunkte ein.',
      register,
      minWords: Math.max(40, Math.min(350, Number(data.minWords) || 120)),
      contentPoints: Array.isArray(data.contentPoints) ? data.contentPoints : [],
      redemittel: Array.isArray(data.redemittel) ? data.redemittel : [],
      modelSolution: data.modelSolution?.trim() || '',
      modelSolutionNotesDe: data.modelSolutionNotesDe?.trim() || '',
      meta: { seed, theme, generatedAt: new Date().toISOString(), model: modelUsed },
    };
  }

  const { data, modelUsed } = await generateStructuredJson<
    Omit<LiveExamSprechenPayload, 'skill' | 'provider' | 'level' | 'meta'>
  >(prompt, SPRECHEN_SCHEMA, fallbackError);

  const parts = (data.parts ?? []).slice(0, 3).map((part, idx) => ({
    partNumber: ((idx + 1) as 1 | 2 | 3),
    title: part.title?.trim() || `Teil ${idx + 1}`,
    taskDescriptionDe: part.taskDescriptionDe?.trim() || '',
    taskDescriptionAr: part.taskDescriptionAr?.trim() || '',
    guidingQuestions: Array.isArray(part.guidingQuestions) ? part.guidingQuestions : [],
    redemittel: Array.isArray(part.redemittel) ? part.redemittel : [],
    sampleDialogue: Array.isArray(part.sampleDialogue) ? part.sampleDialogue : [],
  }));

  if (parts.length === 0) {
    throw new AssistantApiError(502, fallbackError);
  }

  return {
    skill: 'sprechen',
    provider: input.provider,
    level: input.level,
    title: data.title?.trim() || `Sprechen ${input.level} – ${theme}`,
    topicSummaryDe: data.topicSummaryDe?.trim() || theme,
    parts,
    meta: { seed, theme, generatedAt: new Date().toISOString(), model: modelUsed },
  };
}

/* ============================================================================
 * 3. LIVE AUSBILDUNG & BEWERBUNGS-STUDIO GENERATOR
 * ============================================================================ */

const CAREER_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    applicantName: { type: Type.STRING },
    companyName: { type: Type.STRING },
    city: { type: Type.STRING },
    anschreibenSubject: { type: Type.STRING },
    anschreibenBody: { type: Type.STRING },
    anschreibenTipsAr: { type: Type.STRING },
    lebenslaufProfileDe: { type: Type.STRING },
    lebenslaufSections: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          headingDe: { type: Type.STRING },
          entries: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
        },
        required: ['headingDe', 'entries'],
      },
    },
    interviewQuestions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          questionDe: { type: Type.STRING },
          tipAr: { type: Type.STRING },
          sampleAnswerDe: { type: Type.STRING },
          followUpDe: { type: Type.STRING },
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

export async function generateLiveCareerStudioWithAi(input: {
  profession: string;
  targetLevel: LiveCefrLevel;
}): Promise<LiveCareerStudioPayload> {
  const profession = input.profession.trim().slice(0, 120) || 'Pflegefachkraft';
  const seed = createAntiRepeatSeed();
  const prompt = buildCareerGenerationPrompt({
    profession,
    targetLevel: input.targetLevel,
    seed,
  });

  const { data, modelUsed } = await generateStructuredJson<{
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
  }>(
    prompt,
    CAREER_SCHEMA,
    'Die Bewerbungsunterlagen und Interviewfragen konnten gerade nicht generiert werden. Bitte klicke auf „Erneut versuchen“.'
  );

  return {
    profession,
    targetLevel: input.targetLevel,
    applicantName: data.applicantName?.trim() || 'Youssef Benali',
    companyName: data.companyName?.trim() || 'Musterbetrieb GmbH',
    city: data.city?.trim() || 'München',
    anschreibenSubject:
      data.anschreibenSubject?.trim() || `Bewerbung um einen Ausbildungsplatz als ${profession}`,
    anschreibenBody: data.anschreibenBody?.trim() || '',
    anschreibenTipsAr: data.anschreibenTipsAr?.trim() || '',
    lebenslaufProfileDe: data.lebenslaufProfileDe?.trim() || '',
    lebenslaufSections: Array.isArray(data.lebenslaufSections)
      ? data.lebenslaufSections
      : [],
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
