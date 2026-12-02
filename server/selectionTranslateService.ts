import { ThinkingLevel, Type } from '@google/genai';
import {
  AssistantApiError,
  createGeminiClient,
  resolveGeminiApiKey,
} from './aiAssistant.ts';
import {
  buildTranslationCacheKey,
  isSingleWordOrShortPhrase,
  normalizeSelectedText,
  type SelectionTranslationResult,
  type TranslationTargetLang,
} from '../src/utils/selectionTranslateLogic.ts';

const TARGET_LANGUAGE_LABELS: Record<TranslationTargetLang, string> = {
  ar: 'Modern Standard Arabic (العربية الفصحى, clear and natural for German learners)',
  fr: 'French (Français, clear and natural for German learners)',
};

const MAX_CACHE_ENTRIES = 400;
const translationCache = new Map<string, SelectionTranslationResult>();
const inFlightTranslations = new Map<string, Promise<SelectionTranslationResult>>();

function setCacheEntry(key: string, value: SelectionTranslationResult): void {
  if (translationCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = translationCache.keys().next().value;
    if (oldestKey) {
      translationCache.delete(oldestKey);
    }
  }
  translationCache.set(key, value);
}

export function isValidTranslationTargetLang(value: unknown): value is TranslationTargetLang {
  return value === 'ar' || value === 'fr';
}

export async function translateSelectedGermanText(params: {
  text: string;
  targetLang: TranslationTargetLang;
}): Promise<SelectionTranslationResult> {
  const cleanedText = normalizeSelectedText(params.text);
  if (!cleanedText) {
    throw new AssistantApiError(400, 'Bitte markieren Sie mindestens ein Wort zum Übersetzen.');
  }

  const cacheKey = buildTranslationCacheKey(cleanedText, params.targetLang);
  const cached = translationCache.get(cacheKey);
  if (cached) {
    return { ...cached, sourceText: cleanedText, cached: true };
  }

  const existingInFlight = inFlightTranslations.get(cacheKey);
  if (existingInFlight) {
    const sharedResult = await existingInFlight;
    return { ...sharedResult, sourceText: cleanedText, cached: true };
  }

  const apiKey = resolveGeminiApiKey();
  if (!apiKey) {
    throw new AssistantApiError(
      503,
      'Der Übersetzungsdienst ist auf diesem Server noch nicht konfiguriert (GEMINI_API_KEY fehlt).'
    );
  }

  const runTranslation = async (): Promise<SelectionTranslationResult> => {
    const ai = createGeminiClient(apiKey);
    const isShort = isSingleWordOrShortPhrase(cleanedText);
    const langLabel = TARGET_LANGUAGE_LABELS[params.targetLang];

    const systemInstruction = `You are a fast, pedagogical German-as-a-Foreign-Language (DaF) dictionary & tutor for GoGermany (Prof. Khalid).
Analyze and translate the highlighted German text into ${langLabel}.
Return strictly valid JSON matching the schema.
Rules:
- "translation": Natural, accurate, concise translation in ${langLabel}.
- "meaning": Clear, easy-to-understand explanation (1–2 short sentences, max 35 words) combining concise German grammar info (e.g. Artikel der/die/das, Plural or Verbform) + clear explanation in ${langLabel} of the exact meaning and usage in everyday/exam German.
- ${
      isShort
        ? 'For a single German word or short phrase: set "wordType" in German (e.g. Nomen, Verb, Adjektiv, Adverb, Präposition, Redewendung); set "article" to "der", "die", "das", or "die (Pl.)" ONLY if it is a German noun (otherwise ""); set "forms" to the Plural or key Verbformen in German (e.g. "Pl. die Prüfungszentren" for nouns, "bewerben · bewarb · hat beworben" for verbs, or "" if not applicable).'
        : 'For a full sentence or clause: set "wordType" to "Satz", "article" to "", "forms" to "", and explain the meaning, context, or key grammatical structure simply in "meaning".'
    }`;

    const modelCandidates: Array<{
      model: string;
      thinkingLevel?: ThinkingLevel;
      timeoutMs: number;
    }> = [
      {
        model: 'gemini-2.5-flash',
        timeoutMs: 14_000,
      },
      {
        model: 'gemini-3.1-flash-lite',
        thinkingLevel: ThinkingLevel.MINIMAL,
        timeoutMs: 16_000,
      },
      {
        model: 'gemini-4-hydrogen',
        thinkingLevel: ThinkingLevel.LOW,
        timeoutMs: 20_000,
      },
    ];

    let lastError: unknown;

    for (const candidate of modelCandidates) {
      for (let attempt = 1; attempt <= 2; attempt += 1) {
        try {
          const response = await ai.models.generateContent({
            model: candidate.model,
            contents: `Translate and explain this German text:\n"""\n${cleanedText}\n"""`,
            config: {
              systemInstruction,
              responseMimeType: 'application/json',
              responseSchema: {
                type: Type.OBJECT,
                properties: {
                  translation: {
                    type: Type.STRING,
                    description: 'Natural translation in the requested target language.',
                  },
                  meaning: {
                    type: Type.STRING,
                    description:
                      'Short explanation of meaning, German article (der/die/das) or verb form, and practical usage in German + target language.',
                  },
                  wordType: {
                    type: Type.STRING,
                    description:
                      'German part of speech (Nomen, Verb, Adjektiv, Redewendung, Satz, etc.).',
                  },
                  article: {
                    type: Type.STRING,
                    description:
                      'German noun article: der, die, das, die (Pl.), or empty string.',
                  },
                  forms: {
                    type: Type.STRING,
                    description:
                      'German plural form for nouns (e.g. Pl. die Verträge) or verb forms (e.g. sprechen · sprach · hat gesprochen), or empty string.',
                  },
                },
                required: [
                  'translation',
                  'meaning',
                  'wordType',
                  'article',
                  'forms',
                ],
              },
              ...(candidate.thinkingLevel
                ? { thinkingConfig: { thinkingLevel: candidate.thinkingLevel } }
                : {}),
              abortSignal: AbortSignal.timeout(candidate.timeoutMs),
            },
          });

          const rawJson = (response.text ?? '')
            .trim()
            .replace(/^```(?:json)?\s*/i, '')
            .replace(/\s*```$/i, '')
            .trim();
          if (!rawJson) {
            throw new Error('Empty model response');
          }

          const parsed = JSON.parse(rawJson) as {
            translation?: string;
            meaning?: string;
            meaningExplanation?: string;
            wordType?: string;
            article?: string;
            forms?: string;
          };

          const translation = (parsed.translation || '').trim();
          if (!translation) {
            throw new Error('Missing translation field');
          }

          const meaningText = (parsed.meaning || parsed.meaningExplanation || '').trim();

          const result: SelectionTranslationResult = {
            sourceText: cleanedText,
            targetLang: params.targetLang,
            translation,
            meaning: meaningText,
            meaningExplanation: meaningText,
            wordType: (parsed.wordType || '').trim() || undefined,
            article: (parsed.article || '').trim() || undefined,
            forms: (parsed.forms || '').trim() || undefined,
            provider: 'gemini',
            cached: false,
          };

          setCacheEntry(cacheKey, result);
          return result;
        } catch (err) {
          lastError = err;
          const msg = err instanceof Error ? err.message : String(err);
          if (/429|RESOURCE_EXHAUSTED/i.test(msg)) {
            throw new AssistantApiError(
              429,
              'Der Übersetzungsdienst ist kurzzeitig ausgelastet. Bitte versuchen Sie es gleich erneut.'
            );
          }
          if (/404|not found|not supported|aborted|timeout/i.test(msg)) {
            break;
          }
          if (attempt < 2) {
            await new Promise((resolve) => setTimeout(resolve, 300));
          }
        }
      }
    }

    console.error('[selectionTranslate] All candidates failed:', lastError);
    throw new AssistantApiError(
      502,
      'Die Übersetzung & Bedeutung konnte gerade nicht geladen werden. Bitte erneut versuchen.'
    );
  };

  const promise = runTranslation();
  inFlightTranslations.set(cacheKey, promise);
  try {
    return await promise;
  } finally {
    inFlightTranslations.delete(cacheKey);
  }
}
