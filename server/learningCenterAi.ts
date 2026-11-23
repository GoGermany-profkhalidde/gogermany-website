import { ThinkingLevel, Type } from '@google/genai';
import { AssistantApiError, createGeminiClient, resolveGeminiApiKey } from './aiAssistant.ts';
import type { ExamLevel } from '../src/types/exam.ts';
import type {
  AiTutorExplainResponse,
  AiTutorGeneratedExercise,
} from '../src/types/learningCenter.ts';

function requireGeminiKey(): string {
  const key = resolveGeminiApiKey();
  if (!key) {
    throw new AssistantApiError(
      503,
      'Der KI-Lerntrainer ist momentan nicht verbunden. Bitte prüfe den GEMINI_API_KEY in den Server-Einstellungen.'
    );
  }
  return key;
}

function mapTutorError(err: unknown): AssistantApiError {
  if (err instanceof AssistantApiError) return err;
  const e = err as Record<string, unknown> | null;
  const status =
    typeof e?.status === 'number'
      ? e.status
      : typeof e?.code === 'number'
        ? e.code
        : undefined;
  const msg = err instanceof Error ? err.message : String(err);
  if (status === 400 || status === 403 || /API_KEY_INVALID|PERMISSION_DENIED/i.test(msg)) {
    return new AssistantApiError(
      503,
      'Der KI-Lerntrainer konnte nicht authentifiziert werden. Bitte prüfe den Server-API-Schlüssel.'
    );
  }
  if (status === 429 || /RESOURCE_EXHAUSTED/i.test(msg)) {
    return new AssistantApiError(
      429,
      'Gerade sind viele KI-Anfragen aktiv. Bitte warte einen kurzen Moment und versuche es erneut.'
    );
  }
  return new AssistantApiError(
    502,
    'Der KI-Lerntrainer konnte gerade keine Antwort erzeugen. Bitte versuche es erneut.'
  );
}

export async function generateBilingualExplanation(input: {
  level: ExamLevel;
  topic: string;
}): Promise<AiTutorExplainResponse> {
  const apiKey = requireGeminiKey();
  const ai = createGeminiClient(apiKey);

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Erkläre das deutsche Sprachthema „${input.topic}“ für Lernende auf dem Niveau ${input.level} zweisprachig auf Deutsch und in korrektem, klarem Hocharabisch (الفصحى). Gib eine verständliche Erklärung, 3 präzise Kernregeln, 3 alltagsnahe Beispielsätze mit arabischer Übersetzung und 1 typischen Fehler mit Korrektur.`,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            titleDe: { type: Type.STRING },
            titleAr: { type: Type.STRING },
            explanationDe: { type: Type.STRING },
            explanationAr: { type: Type.STRING },
            rules: {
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
            examples: {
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
            commonMistake: {
              type: Type.OBJECT,
              properties: {
                wrong: { type: Type.STRING },
                correct: { type: Type.STRING },
                explanationDe: { type: Type.STRING },
                explanationAr: { type: Type.STRING },
              },
              required: ['wrong', 'correct', 'explanationDe', 'explanationAr'],
            },
          },
          required: [
            'titleDe',
            'titleAr',
            'explanationDe',
            'explanationAr',
            'rules',
            'examples',
            'commonMistake',
          ],
        },
      },
    });

    const parsed = JSON.parse(response.text || '{}') as AiTutorExplainResponse;
    if (!parsed.explanationDe || !parsed.explanationAr) {
      throw new AssistantApiError(502, 'Die KI-Erklärung war unvollständig.');
    }
    return parsed;
  } catch (err) {
    throw mapTutorError(err);
  }
}

export async function generateExtraBilingualExercises(input: {
  level: ExamLevel;
  topic: string;
  count: number;
}): Promise<AiTutorGeneratedExercise[]> {
  const apiKey = requireGeminiKey();
  const ai = createGeminiClient(apiKey);
  const safeCount = Math.max(2, Math.min(6, Math.round(input.count)));

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Erstelle genau ${safeCount} abwechslungsreiche Multiple-Choice-Übungen zum deutschen Sprachthema „${input.topic}“ auf Niveau ${input.level}. Jede Aufgabe hat genau 4 Antwortoptionen, exakt eine richtige Antwort (correctAnswer muss exakt einem Eintrag in options entsprechen), eine deutsche Aufgabenstellung, eine hocharabische Übersetzung/Anweisung sowie eine klare Begründung auf Deutsch und auf Hocharabisch.`,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            exercises: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  promptDe: { type: Type.STRING },
                  promptAr: { type: Type.STRING },
                  options: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                  },
                  correctAnswer: { type: Type.STRING },
                  explanationDe: { type: Type.STRING },
                  explanationAr: { type: Type.STRING },
                },
                required: [
                  'promptDe',
                  'promptAr',
                  'options',
                  'correctAnswer',
                  'explanationDe',
                  'explanationAr',
                ],
              },
            },
          },
          required: ['exercises'],
        },
      },
    });

    const parsed = JSON.parse(response.text || '{}') as {
      exercises?: Omit<AiTutorGeneratedExercise, 'id'>[];
    };
    const items = Array.isArray(parsed.exercises) ? parsed.exercises : [];
    const normalized: AiTutorGeneratedExercise[] = items
      .filter(
        (ex) =>
          typeof ex.promptDe === 'string' &&
          Array.isArray(ex.options) &&
          ex.options.length >= 2 &&
          ex.options.includes(ex.correctAnswer)
      )
      .map((ex, idx) => ({
        id: `ai-ex-${Date.now()}-${idx}`,
        promptDe: ex.promptDe,
        promptAr: ex.promptAr || '',
        options: ex.options,
        correctAnswer: ex.correctAnswer,
        explanationDe: ex.explanationDe || '',
        explanationAr: ex.explanationAr || '',
      }));

    if (normalized.length === 0) {
      throw new AssistantApiError(502, 'Es konnten keine gültigen KI-Übungen erzeugt werden.');
    }
    return normalized;
  } catch (err) {
    throw mapTutorError(err);
  }
}
