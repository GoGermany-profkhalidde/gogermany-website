import { ThinkingLevel, Type } from '@google/genai';
import { AssistantApiError, createGeminiClient, resolveGeminiApiKey } from './aiAssistant.ts';
import type {
  AiTutorAskResponse,
  AiTutorCorrectionResponse,
  AiTutorDialogueResponse,
  AiTutorDialogueTurn,
  AiTutorExplainResponse,
  AiTutorGeneratedExercise,
  LearningCenterLevel,
} from '../src/types/learningCenter.ts';

function requireGeminiKey(): string {
  const key = resolveGeminiApiKey();
  if (!key) {
    throw new AssistantApiError(
      503,
      'Der KI-Deutschassistent ist momentan nicht verbunden. Bitte prüfe den GEMINI_API_KEY in den Server-Einstellungen.'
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
      'Der KI-Deutschassistent konnte nicht authentifiziert werden. Bitte prüfe den Server-API-Schlüssel.'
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
    'Der KI-Deutschassistent konnte gerade keine Antwort erzeugen. Bitte versuche es erneut.'
  );
}

export async function generateBilingualExplanation(input: {
  level: LearningCenterLevel;
  topic: string;
}): Promise<AiTutorExplainResponse> {
  const apiKey = requireGeminiKey();
  const ai = createGeminiClient(apiKey);

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Du bist der GoGermany KI-Deutschassistent (Deutsch lernen mit Prof. Khalid). Erkläre das deutsche Sprachthema „${input.topic}“ für Lernende auf dem Niveau ${input.level} (A1–C2) klar und didaktisch auf:
1) einfachem, präzisem Deutsch,
2) korrektem Hocharabisch (الفصحى),
3) verständlicher marokkanischer Darija (الدارجة المغربية).
Gib zusätzlich 3 Kernregeln, 3 alltagsnahe Beispielsätze mit arabischer Übersetzung, 2 nützliche Redemittel und 1 typischen Fehler mit Korrektur.`,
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
            explanationDarija: { type: Type.STRING },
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
            'explanationDarija',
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
  level: LearningCenterLevel;
  topic: string;
  count: number;
}): Promise<AiTutorGeneratedExercise[]> {
  const apiKey = requireGeminiKey();
  const ai = createGeminiClient(apiKey);
  const safeCount = Math.max(2, Math.min(6, Math.round(input.count)));

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Erstelle genau ${safeCount} abwechslungsreiche Multiple-Choice-Übungen zum deutschen Sprachthema „${input.topic}“ auf Niveau ${input.level} (A1–C2). Jede Aufgabe hat genau 4 Antwortoptionen, exakt eine richtige Antwort (correctAnswer muss exakt einem Eintrag in options entsprechen), eine deutsche Aufgabenstellung, eine hocharabische Übersetzung/Anweisung sowie eine klare Begründung auf Deutsch und auf Hocharabisch.`,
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

export async function answerGermanTutorQuestion(input: {
  level: LearningCenterLevel;
  question: string;
}): Promise<AiTutorAskResponse> {
  const apiKey = requireGeminiKey();
  const ai = createGeminiClient(apiKey);

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Du bist der GoGermany KI-Deutschassistent für Lernende auf Niveau ${input.level} (A1–C2). Beantworte die folgende Schülerfrage klar, präzise und motivierend auf Deutsch, Hocharabisch (الفصحى) und marokkanischer Darija. Gib 2–3 konkrete deutsche Beispielsätze mit arabischer Übersetzung, 2 passende Redemittel sowie einen konkreten Lerntipp.\n\nSchülerfrage: „${input.question}“`,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            headlineDe: { type: Type.STRING },
            headlineAr: { type: Type.STRING },
            answerDe: { type: Type.STRING },
            answerAr: { type: Type.STRING },
            answerDarija: { type: Type.STRING },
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
            studyTipDe: { type: Type.STRING },
            studyTipAr: { type: Type.STRING },
          },
          required: [
            'headlineDe',
            'headlineAr',
            'answerDe',
            'answerAr',
            'answerDarija',
            'examples',
            'redemittel',
            'studyTipDe',
            'studyTipAr',
          ],
        },
      },
    });

    const parsed = JSON.parse(response.text || '{}') as AiTutorAskResponse;
    if (!parsed.answerDe || !parsed.answerAr) {
      throw new AssistantApiError(502, 'Die KI-Antwort war unvollständig.');
    }
    return parsed;
  } catch (err) {
    throw mapTutorError(err);
  }
}

export async function correctGermanTextWithAi(input: {
  level: LearningCenterLevel;
  text: string;
}): Promise<AiTutorCorrectionResponse> {
  const apiKey = requireGeminiKey();
  const ai = createGeminiClient(apiKey);

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Du bist der GoGermany KI-Deutschkorrektor für Niveau ${input.level} (A1–C2). Analysiere den folgenden deutschen Schülertext oder -satz, korrigiere alle Grammatik-, Kasus-, Verbstellungs-, Artikel- und Rechtschreibfehler, liefere eine stilistisch verbesserte Version passend zum Niveau ${input.level}, erkläre jeden Fehler klar auf Deutsch, Hocharabisch und marokkanischer Darija und schlage 2 passende Redemittel vor.\n\nText des Schülers:\n${input.text}`,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            correctedText: { type: Type.STRING },
            improvedVersion: { type: Type.STRING },
            summaryDe: { type: Type.STRING },
            summaryAr: { type: Type.STRING },
            summaryDarija: { type: Type.STRING },
            errors: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  wrong: { type: Type.STRING },
                  correct: { type: Type.STRING },
                  explanationDe: { type: Type.STRING },
                  explanationAr: { type: Type.STRING },
                  explanationDarija: { type: Type.STRING },
                },
                required: ['wrong', 'correct', 'explanationDe', 'explanationAr', 'explanationDarija'],
              },
            },
            suggestedRedemittel: {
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
          },
          required: [
            'correctedText',
            'improvedVersion',
            'summaryDe',
            'summaryAr',
            'summaryDarija',
            'errors',
            'suggestedRedemittel',
          ],
        },
      },
    });

    const parsed = JSON.parse(response.text || '{}') as Omit<
      AiTutorCorrectionResponse,
      'originalText'
    >;
    if (!parsed.correctedText) {
      throw new AssistantApiError(502, 'Die KI-Korrektur war unvollständig.');
    }
    return {
      originalText: input.text,
      ...parsed,
      errors: Array.isArray(parsed.errors) ? parsed.errors : [],
      suggestedRedemittel: Array.isArray(parsed.suggestedRedemittel)
        ? parsed.suggestedRedemittel
        : [],
    };
  } catch (err) {
    throw mapTutorError(err);
  }
}

export async function simulateTopicDialogueWithAi(input: {
  level: LearningCenterLevel;
  topic: string;
  studentMessage: string;
  history: AiTutorDialogueTurn[];
}): Promise<AiTutorDialogueResponse> {
  const apiKey = requireGeminiKey();
  const ai = createGeminiClient(apiKey);

  const historyText = input.history
    .slice(-8)
    .map((h) => `${h.speaker === 'student' ? 'Schüler' : 'Gesprächspartner'}: ${h.textDe}`)
    .join('\n');

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Du bist ein freundlicher, realistischer Gesprächspartner und Deutschlehrer im GoGermany Lernzentrum (Deutsch lernen mit Prof. Khalid).
Führe einen natürlichen Dialog zum Thema „${input.topic}“ exakt auf Niveau ${input.level} (GER A1–C2).
WICHTIG: Erfinde niemals falsche Grammatikregeln oder nicht existierende Prüfungsanforderungen. Bleibe sprachlich klar, höflich und passend zum Niveau ${input.level}.

Bisheriger Dialogverlauf:
${historyText || '(Gesprächsbeginn)'}

Neue Antwort des Schülers:
„${input.studentMessage}“

Aufgabe:
1. replyDe: Antworte natürlich auf Deutsch im Dialog (2–3 Sätze, mit einer weiterführenden Frage passend zum Niveau ${input.level}).
2. replyAr: Korrekte hocharabische Übersetzung deiner Antwort.
3. feedbackDe: Kurzes, ermutigendes Feedback zur Schülerantwort (korrigiere eventuelle Fehler freundlich auf Deutsch).
4. feedbackAr: Kurzes Feedback auf Hocharabisch.
5. betterExpressionDe: Optional eine noch natürlichere Formulierung auf ${input.level}-Niveau.
6. suggestedRepliesDe: 2–3 kurze mögliche nächste Antworten auf Deutsch als Formulierungshilfe für den Schüler.`,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            replyDe: { type: Type.STRING },
            replyAr: { type: Type.STRING },
            feedbackDe: { type: Type.STRING },
            feedbackAr: { type: Type.STRING },
            betterExpressionDe: { type: Type.STRING },
            suggestedRepliesDe: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
          },
          required: ['replyDe', 'replyAr', 'feedbackDe', 'feedbackAr', 'suggestedRepliesDe'],
        },
      },
    });

    const parsed = JSON.parse(response.text || '{}') as AiTutorDialogueResponse;
    if (!parsed.replyDe) {
      throw new AssistantApiError(502, 'Die Dialog-Antwort war unvollständig.');
    }
    return {
      replyDe: parsed.replyDe,
      replyAr: parsed.replyAr || '',
      feedbackDe: parsed.feedbackDe || '',
      feedbackAr: parsed.feedbackAr || '',
      betterExpressionDe: parsed.betterExpressionDe || undefined,
      suggestedRepliesDe: Array.isArray(parsed.suggestedRepliesDe)
        ? parsed.suggestedRepliesDe.slice(0, 3)
        : [],
    };
  } catch (err) {
    throw mapTutorError(err);
  }
}
