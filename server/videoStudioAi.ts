import { ThinkingLevel, Type } from '@google/genai';
import type { VideoLessonLevel, VideoStudioLesson } from '../src/types/videoStudio.ts';
import {
  slugifyVideoLessonId,
  validateAndNormalizeVideoLesson,
  VALID_VIDEO_LEVELS,
} from '../src/utils/videoStudioLogic.ts';
import {
  AssistantApiError,
  createGeminiClient,
  resolveGeminiApiKey,
} from './aiAssistant.ts';

const VIDEO_STUDIO_MODEL = 'gemini-4-hydrogen';

const VIDEO_LESSON_RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    titleDe: { type: Type.STRING },
    titleAr: { type: Type.STRING },
    subtitleDe: { type: Type.STRING },
    subtitleAr: { type: Type.STRING },
    durationLabel: { type: Type.STRING },
    intro: {
      type: Type.OBJECT,
      properties: {
        headlineDe: { type: Type.STRING },
        taglineDe: { type: Type.STRING },
        narrationDe: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
        },
        explanationAr: { type: Type.STRING },
      },
      required: ['headlineDe', 'taglineDe', 'narrationDe', 'explanationAr'],
    },
    grammar: {
      type: Type.OBJECT,
      properties: {
        headingDe: { type: Type.STRING },
        formulaDe: { type: Type.STRING },
        rulePointsDe: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
        },
        narrationDe: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
        },
        explanationAr: { type: Type.STRING },
      },
      required: ['headingDe', 'formulaDe', 'rulePointsDe', 'narrationDe', 'explanationAr'],
    },
    examples: {
      type: Type.OBJECT,
      properties: {
        headingDe: { type: Type.STRING },
        sentences: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              prefixDe: { type: Type.STRING },
              highlightDe: { type: Type.STRING },
              suffixDe: { type: Type.STRING },
              fullDe: { type: Type.STRING },
              highlightColor: { type: Type.STRING },
              noteDe: { type: Type.STRING },
              ar: { type: Type.STRING },
            },
            required: ['prefixDe', 'highlightDe', 'suffixDe', 'fullDe', 'highlightColor', 'ar'],
          },
        },
        explanationAr: { type: Type.STRING },
      },
      required: ['headingDe', 'sentences', 'explanationAr'],
    },
    examTip: {
      type: Type.OBJECT,
      properties: {
        examBadgeDe: { type: Type.STRING },
        tipTitleDe: { type: Type.STRING },
        tipBodyDe: { type: Type.STRING },
        mistakeDe: { type: Type.STRING },
        correctDe: { type: Type.STRING },
        narrationDe: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
        },
        explanationAr: { type: Type.STRING },
      },
      required: [
        'examBadgeDe',
        'tipTitleDe',
        'tipBodyDe',
        'mistakeDe',
        'correctDe',
        'narrationDe',
        'explanationAr',
      ],
    },
    quiz: {
      type: Type.OBJECT,
      properties: {
        questionDe: { type: Type.STRING },
        questionAr: { type: Type.STRING },
        options: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
        },
        correctIndex: { type: Type.INTEGER },
        explanationDe: { type: Type.STRING },
        explanationAr: { type: Type.STRING },
      },
      required: [
        'questionDe',
        'questionAr',
        'options',
        'correctIndex',
        'explanationDe',
        'explanationAr',
      ],
    },
  },
  required: [
    'titleDe',
    'titleAr',
    'subtitleDe',
    'subtitleAr',
    'durationLabel',
    'intro',
    'grammar',
    'examples',
    'examTip',
    'quiz',
  ],
};

function sanitizeLevel(raw: unknown): VideoLessonLevel {
  const upper = typeof raw === 'string' ? raw.trim().toUpperCase() : '';
  return VALID_VIDEO_LEVELS.includes(upper as VideoLessonLevel)
    ? (upper as VideoLessonLevel)
    : 'B1';
}

export async function generateVideoLessonWithAi(input: {
  topic: string;
  level: string;
}): Promise<VideoStudioLesson> {
  const apiKey = resolveGeminiApiKey();
  if (!apiKey) {
    throw new AssistantApiError(
      503,
      'Der KI-Videogenerator ist auf dem Server noch nicht mit einem Gemini-API-Schlüssel konfiguriert.'
    );
  }

  const topic = input.topic.trim().slice(0, 140);
  if (topic.length < 2) {
    throw new AssistantApiError(400, 'Bitte gib ein konkretes Thema für die Video-Lektion ein.');
  }
  const level = sanitizeLevel(input.level);

  const ai = createGeminiClient(apiKey);
  const prompt = `Du bist Prof. Khalid, erfahrener DaF-Dozent der Plattform „GoGermany – Deutsch lernen mit Prof. Khalid“ (gogermany.club) für arabischsprachige Lernende (Marokko & international).
Erstelle eine vollständige, didaktisch exzellente, animierte 5-Szenen-Video-Lektion auf dem GER-Niveau ${level} zum Thema:
„${topic}“

STRENGE REGELN FÜR DIE AUSGABE (JSON):
1. Alle deutschen Felder (*De, narrationDe, options) enthalten AUSSCHLIESSLICH klares, natürliches Deutsch (keine arabischen Wörter in deutschen Sätzen!).
2. Alle arabischen Felder (*Ar, ar) enthalten klares, didaktisches Hocharabisch (العربية الفصحى المبسطة) als eigene Erklärung unter der deutschen Tafel.
3. Szene 1 (intro): Kurze, motivierende Begrüßung (2 gesprochene Sätze in narrationDe für de-DE Sprachausgabe).
4. Szene 2 (grammar): Klare Grammatik- oder Kommunikationsregel mit kompakter Formel (formulaDe), genau 3 merkfähigen Punkten (rulePointsDe) und 2–3 gesprochenen Sätzen (narrationDe).
5. Szene 3 (examples): Genau 4 authentische Beispielsätze auf Niveau ${level}. Jeder Satz wird sauber in prefixDe + highlightDe + suffixDe zerlegt, wobei highlightDe genau den wichtigsten grammatischen/sprachlichen Fokus enthält (und fullDe = vollständiger deutscher Satz). highlightColor abwechselnd aus ["gold", "emerald", "sky", "rose"].
6. Szene 4 (examTip): Konkreter Prüfungs-Tipp (Goethe / telc / ÖSD ${level}) mit genau einem realistischen typischen Fehler (mistakeDe: „Falsch: ...“) und der korrekten Version (correctDe: „Richtig: ...“) sowie 2–3 gesprochenen Sätzen (narrationDe).
7. Szene 5 (quiz): Eine interaktive Abschluss-Quizfrage mit genau 3 deutschen Antwortoptionen (options), genau einer eindeutig richtigen Antwort (correctIndex: 0, 1 oder 2) sowie deutscher und arabischer Begründung.
8. durationLabel: Realistische Dauer wie „02:00“ oder „02:15“.`;

  try {
    const response = await ai.models.generateContent({
      model: VIDEO_STUDIO_MODEL,
      contents: prompt,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseMimeType: 'application/json',
        responseSchema: VIDEO_LESSON_RESPONSE_SCHEMA,
      },
    });

    const rawText = (response.text ?? '').trim();
    if (!rawText) {
      throw new AssistantApiError(502, 'Die KI hat eine leere Antwort zurückgegeben.');
    }

    const parsed = JSON.parse(rawText) as Record<string, unknown>;
    const titleForSlug = typeof parsed.titleDe === 'string' ? parsed.titleDe : topic;
    const id = slugifyVideoLessonId(titleForSlug, level);

    return validateAndNormalizeVideoLesson(parsed, {
      id,
      level,
      source: 'ai-generated',
      published: true,
    });
  } catch (err) {
    if (err instanceof AssistantApiError) {
      throw err;
    }
    const msg = err instanceof Error ? err.message : String(err);
    throw new AssistantApiError(
      502,
      `Video-Lektion konnte nicht mit der KI generiert werden: ${msg.slice(0, 180)}`
    );
  }
}
