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
  fr: 'French (Français, clear and natural)',
  en: 'English (clear and natural)',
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
  return value === 'ar' || value === 'fr' || value === 'en';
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

    const systemInstruction = `You are a fast German-as-a-Foreign-Language (DaF) dictionary and translator for GoGermany (Prof. Khalid).
Translate the highlighted German text into ${langLabel}.
Return strictly valid JSON matching the schema. Keep "translation" natural and concise.
${
  isShort
    ? 'For a single German word or short phrase: set "wordType" in German (Nomen, Verb, Adjektiv, Adverb, Präposition, Ausdruck), set "article" to "der", "die", "das", or "die (Pl.)" ONLY for German nouns (else ""), set "baseForm" to the dictionary lemma (e.g. "der Vertrag (Pl. die Verträge)" or "sprechen (sprach, hat gesprochen)"), and optionally a brief "grammarHint" (max 14 words) in the target language.'
    : 'For a clause or sentence: set "wordType" to "Satz", "article" to "", "baseForm" to "", and optionally a brief "grammarHint" (max 14 words) in the target language.'
}`;

    const modelCandidates: Array<{
      model: string;
      thinkingLevel: ThinkingLevel;
      timeoutMs: number;
    }> = [
      {
        model: 'gemini-3.1-flash-lite',
        thinkingLevel: ThinkingLevel.MINIMAL,
        timeoutMs: 22_000,
      },
      {
        model: 'gemini-4-hydrogen',
        thinkingLevel: ThinkingLevel.LOW,
        timeoutMs: 30_000,
      },
    ];

    let lastError: unknown;

    for (const candidate of modelCandidates) {
      for (let attempt = 1; attempt <= 2; attempt += 1) {
        try {
          const response = await ai.models.generateContent({
            model: candidate.model,
            contents: `Translate this German text:\n"""\n${cleanedText}\n"""`,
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
                  wordType: {
                    type: Type.STRING,
                    description: 'German part of speech (Nomen, Verb, Adjektiv, Ausdruck, Satz, etc.).',
                  },
                  article: {
                    type: Type.STRING,
                    description: 'German noun article: der, die, das, die (Pl.), or empty string.',
                  },
                  baseForm: {
                    type: Type.STRING,
                    description: 'German dictionary base form / Grundform / Infinitiv, or empty string.',
                  },
                  grammarHint: {
                    type: Type.STRING,
                    description: 'Optional concise learner tip (max 14 words) or empty string.',
                  },
                },
                required: ['translation', 'wordType', 'article', 'baseForm', 'grammarHint'],
              },
              thinkingConfig: { thinkingLevel: candidate.thinkingLevel },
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
            wordType?: string;
            article?: string;
            baseForm?: string;
            grammarHint?: string;
          };

          const translation = (parsed.translation || '').trim();
          if (!translation) {
            throw new Error('Missing translation field');
          }

          const result: SelectionTranslationResult = {
            sourceText: cleanedText,
            targetLang: params.targetLang,
            translation,
            wordType: (parsed.wordType || '').trim() || undefined,
            article: (parsed.article || '').trim() || undefined,
            baseForm: (parsed.baseForm || '').trim() || undefined,
            grammarHint: (parsed.grammarHint || '').trim() || undefined,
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
            // Move directly to next candidate on timeout/abort or unavailable model
            break;
          }
          if (attempt < 2) {
            await new Promise((resolve) => setTimeout(resolve, 350));
          }
        }
      }
    }

    console.error('[selectionTranslate] All candidates failed:', lastError);
    throw new AssistantApiError(
      502,
      'Die Sofort-Übersetzung konnte gerade nicht geladen werden. Bitte erneut versuchen.'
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
