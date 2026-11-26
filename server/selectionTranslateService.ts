import { GoogleGenAI, Type } from '@google/genai';
import { AssistantApiError } from './aiAssistant.ts';

export interface ServerSelectionTranslationResponse {
  original: string;
  arabic: string;
  french: string;
  isSingleWord: boolean;
  wordType?: string;
  article?: string;
  grammarNoteDe?: string;
  grammarNoteAr?: string;
  provider?: 'gemini' | 'mymemory';
}

const SELECTION_CACHE = new Map<
  string,
  { value: ServerSelectionTranslationResponse; expiresAt: number }
>();
const CACHE_TTL_MS = 1000 * 60 * 30;
const MAX_CACHE_SIZE = 500;

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function inferBasicGermanGrammar(word: string): {
  wordType?: string;
  article?: string;
  grammarNoteDe?: string;
  grammarNoteAr?: string;
} {
  const isCapitalized = /^[A-ZÄÖÜ]/.test(word);
  const lower = word.toLowerCase();

  if (isCapitalized) {
    if (/(ung|heit|keit|schaft|tion|tät|ik)$/.test(lower)) {
      return {
        wordType: 'Nomen',
        article: 'die',
        grammarNoteDe: `Nomen (feminin · die ${word})`,
        grammarNoteAr: 'اسم مؤنث (die)',
      };
    }
    if (/(chen|lein|ment|tum)$/.test(lower)) {
      return {
        wordType: 'Nomen',
        article: 'das',
        grammarNoteDe: `Nomen (neutrum · das ${word})`,
        grammarNoteAr: 'اسم محايد (das)',
      };
    }
    if (/(ismus|ling)$/.test(lower)) {
      return {
        wordType: 'Nomen',
        article: 'der',
        grammarNoteDe: `Nomen (maskulin · der ${word})`,
        grammarNoteAr: 'اسم مذكر (der)',
      };
    }
    return { wordType: 'Nomen' };
  }

  if (/(en|ern|eln)$/.test(lower) && lower.length >= 4) {
    return {
      wordType: 'Verb',
      grammarNoteDe: 'Verb (Infinitiv / Pluralform)',
      grammarNoteAr: 'فعل (صيغة المصدر أو الجمع)',
    };
  }

  return {};
}

async function fetchMyMemoryPair(
  text: string,
  langpair: 'de|ar' | 'de|fr'
): Promise<string> {
  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
    text
  )}&langpair=${encodeURIComponent(langpair)}`;
  const resp = await fetch(url, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(8_000),
  });
  if (!resp.ok) return '';
  const data = (await resp.json().catch(() => null)) as {
    responseData?: { translatedText?: unknown };
    responseStatus?: number | string;
  } | null;
  const translated =
    typeof data?.responseData?.translatedText === 'string'
      ? data.responseData.translatedText.trim()
      : '';
  if (!translated || /MYMEMORY WARNING|QUERY LENGTH LIMIT/i.test(translated)) {
    return '';
  }
  return translated;
}

async function translateViaMyMemoryFallback(
  cleanText: string,
  isSingleWord: boolean
): Promise<ServerSelectionTranslationResponse | null> {
  try {
    const [arabic, french] = await Promise.all([
      fetchMyMemoryPair(cleanText, 'de|ar'),
      fetchMyMemoryPair(cleanText, 'de|fr').catch(() => ''),
    ]);
    if (!arabic) return null;
    const grammar = isSingleWord ? inferBasicGermanGrammar(cleanText) : {};
    return {
      original: cleanText,
      arabic,
      french: french || cleanText,
      isSingleWord,
      wordType: grammar.wordType,
      article: grammar.article,
      grammarNoteDe: grammar.grammarNoteDe,
      grammarNoteAr: grammar.grammarNoteAr,
      provider: 'mymemory',
    };
  } catch {
    return null;
  }
}

export async function translateGermanSelectionWithAi(input: {
  text: string;
  context?: string;
}): Promise<ServerSelectionTranslationResponse> {
  const cleanText = input.text
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 360);
  const cleanContext = (input.context || '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 240);

  const isSingleWord = /^[A-Za-zÄÖÜäöüß]+(?:-[A-Za-zÄÖÜäöüß]+)?$/.test(cleanText);
  const cacheKey = cleanText.toLowerCase();
  const cached = SELECTION_CACHE.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.value;
  }

  const ai = getGeminiClient();

  if (ai) {
    try {
      const prompt = isSingleWord
        ? `Übersetze das deutsche Wort "${cleanText}" präzise ins Hocharabische (العربية الفصحى) und ins Französische.${
            cleanContext ? ` Kontextsatz: "${cleanContext}".` : ''
          } Gib zusätzlich die Wortart (z. B. Nomen, Verb, Adjektiv), bei Nomen den bestimmten Artikel (der/die/das) und eine knappe Grammatiknotiz (Plural bei Nomen bzw. Konjugation/Perfekt bei Verben) auf Deutsch und Arabisch an.`
        : `Übersetze den folgenden deutschen Satz oder Ausdruck kontextgerecht und natürlich ins Hocharabische (العربية الفصحى) sowie ins Französische: "${cleanText}".${
            cleanContext && cleanContext !== cleanText
              ? ` Umgebender Kontext: "${cleanContext}".`
              : ''
          } Gib optional eine sehr kurze Grammatik- oder Bedeutungsnotiz auf Deutsch und Arabisch an (maximal 1 kurzer Satz).`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          systemInstruction:
            'Du bist ein präziser DaF-Wörterbuch- und Übersetzungsdienst für GoGermany (Deutsch -> Hocharabisch & Französisch). Antworte kompakt, didaktisch korrekt und ausschließlich im vorgegebenen JSON-Schema.',
          abortSignal: AbortSignal.timeout(10_000),
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              arabic: {
                type: Type.STRING,
                description: 'Präzise, natürliche Übersetzung ins Hocharabische (العربية).',
              },
              french: {
                type: Type.STRING,
                description: 'Präzise, natürliche Übersetzung ins Französische.',
              },
              wordType: {
                type: Type.STRING,
                description: 'Wortart bei Einzelwörtern (z. B. Nomen, Verb, Adjektiv) oder Ausdruck/Satz.',
              },
              article: {
                type: Type.STRING,
                description: 'Bei deutschen Nomen der Artikel (der, die oder das), sonst leerer String.',
              },
              grammarNoteDe: {
                type: Type.STRING,
                description: 'Kurze deutsche Grammatiknotiz (z. B. Plural, Perfektform oder Satzstruktur).',
              },
              grammarNoteAr: {
                type: Type.STRING,
                description: 'Kurze arabische Erklärung zur Grammatik oder Bedeutung.',
              },
            },
            required: ['arabic', 'french'],
          },
        },
      });

      const rawJson = (response.text || '').trim();
      const parsed = JSON.parse(rawJson) as Partial<ServerSelectionTranslationResponse>;
      const arabic = typeof parsed.arabic === 'string' ? parsed.arabic.trim() : '';
      const french = typeof parsed.french === 'string' ? parsed.french.trim() : '';

      if (arabic) {
        const result: ServerSelectionTranslationResponse = {
          original: cleanText,
          arabic,
          french: french || cleanText,
          isSingleWord,
          wordType:
            typeof parsed.wordType === 'string' && parsed.wordType.trim()
              ? parsed.wordType.trim()
              : undefined,
          article:
            typeof parsed.article === 'string' && /^(der|die|das)$/i.test(parsed.article.trim())
              ? parsed.article.trim().toLowerCase()
              : undefined,
          grammarNoteDe:
            typeof parsed.grammarNoteDe === 'string' && parsed.grammarNoteDe.trim()
              ? parsed.grammarNoteDe.trim()
              : undefined,
          grammarNoteAr:
            typeof parsed.grammarNoteAr === 'string' && parsed.grammarNoteAr.trim()
              ? parsed.grammarNoteAr.trim()
              : undefined,
          provider: 'gemini',
        };

        if (SELECTION_CACHE.size >= MAX_CACHE_SIZE) {
          const oldestKey = SELECTION_CACHE.keys().next().value;
          if (oldestKey) SELECTION_CACHE.delete(oldestKey);
        }
        SELECTION_CACHE.set(cacheKey, { value: result, expiresAt: Date.now() + CACHE_TTL_MS });
        return result;
      }
    } catch (err) {
      console.warn(
        '[GoGermany-Translate] Gemini-2.5-Flash unavailable, switching to MyMemory fallback:',
        err instanceof Error ? err.message.slice(0, 180) : String(err)
      );
    }
  }

  // Automatic fallback via MyMemory API so translation never fails on Gemini quota exhaustion
  const fallbackResult = await translateViaMyMemoryFallback(cleanText, isSingleWord);
  if (fallbackResult) {
    if (SELECTION_CACHE.size >= MAX_CACHE_SIZE) {
      const oldestKey = SELECTION_CACHE.keys().next().value;
      if (oldestKey) SELECTION_CACHE.delete(oldestKey);
    }
    SELECTION_CACHE.set(cacheKey, {
      value: fallbackResult,
      expiresAt: Date.now() + CACHE_TTL_MS,
    });
    return fallbackResult;
  }

  throw new AssistantApiError(
    502,
    'Übersetzung konnte momentan nicht abgerufen werden. Bitte versuche es in einem Moment erneut.'
  );
}
