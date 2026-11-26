import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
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
}

const SELECTION_CACHE = new Map<string, { value: ServerSelectionTranslationResponse; expiresAt: number }>();
const CACHE_TTL_MS = 1000 * 60 * 30;
const MAX_CACHE_SIZE = 400;

function getGeminiClient(): GoogleGenAI {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey) {
    throw new AssistantApiError(
      503,
      'KI-Übersetzung ist aktuell nicht konfiguriert (API-Schlüssel fehlt).'
    );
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

export async function translateGermanSelectionWithAi(input: {
  text: string;
  context?: string;
}): Promise<ServerSelectionTranslationResponse> {
  const cleanText = input.text.replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 360);
  const cleanContext = (input.context || '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 240);

  const isSingleWord = /^[A-Za-zÄÖÜäöüß]+(?:-[A-Za-zÄÖÜäöüß]+)?$/.test(cleanText);
  const cacheKey = `${cleanText.toLowerCase()}||${cleanContext.slice(0, 80).toLowerCase()}`;
  const cached = SELECTION_CACHE.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.value;
  }

  const ai = getGeminiClient();

  const prompt = isSingleWord
    ? `Übersetze das deutsche Wort "${cleanText}" präzise ins Hocharabische (العربية الفصحى) und ins Französische.${
        cleanContext ? ` Kontextsatz: "${cleanContext}".` : ''
      } Gib zusätzlich die Wortart (z. B. Nomen, Verb, Adjektiv), bei Nomen den bestimmten Artikel (der/die/das) und eine knappe Grammatiknotiz (Plural bei Nomen bzw. Konjugation/Perfekt bei Verben) auf Deutsch und Arabisch an.`
    : `Übersetze den folgenden deutschen Satz oder Ausdruck kontextgerecht und natürlich ins Hocharabische (العربية الفصحى) sowie ins Französische: "${cleanText}".${
        cleanContext && cleanContext !== cleanText ? ` Umgebender Kontext: "${cleanContext}".` : ''
      } Gib optional eine sehr kurze Grammatik- oder Bedeutungsnotiz auf Deutsch und Arabisch an (maximal 1 kurzer Satz).`;

  const response = await ai.models.generateContent({
    model: 'gemini-4-hydrogen',
    contents: prompt,
    config: {
      systemInstruction:
        'Du bist ein präziser DaF-Wörterbuch- und Übersetzungsdienst für GoGermany (Deutsch -> Hocharabisch & Französisch). Antworte kompakt, didaktisch korrekt und ausschließlich im vorgegebenen JSON-Schema.',
      thinkingConfig: {
        thinkingLevel: ThinkingLevel.LOW,
      },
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
  let parsed: Partial<ServerSelectionTranslationResponse> = {};
  try {
    parsed = JSON.parse(rawJson) as Partial<ServerSelectionTranslationResponse>;
  } catch {
    throw new AssistantApiError(502, 'Übersetzungsantwort konnte nicht verarbeitet werden.');
  }

  const arabic = typeof parsed.arabic === 'string' ? parsed.arabic.trim() : '';
  const french = typeof parsed.french === 'string' ? parsed.french.trim() : '';
  if (!arabic) {
    throw new AssistantApiError(502, 'Keine Übersetzung erhalten.');
  }

  const result: ServerSelectionTranslationResponse = {
    original: cleanText,
    arabic,
    french: french || cleanText,
    isSingleWord,
    wordType: typeof parsed.wordType === 'string' && parsed.wordType.trim() ? parsed.wordType.trim() : undefined,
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
  };

  if (SELECTION_CACHE.size >= MAX_CACHE_SIZE) {
    const oldestKey = SELECTION_CACHE.keys().next().value;
    if (oldestKey) SELECTION_CACHE.delete(oldestKey);
  }
  SELECTION_CACHE.set(cacheKey, { value: result, expiresAt: Date.now() + CACHE_TTL_MS });

  return result;
}
