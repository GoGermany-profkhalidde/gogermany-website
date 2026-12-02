import { ThinkingLevel, Type } from '@google/genai';
import type {
  DozentenExerciseType,
  DozentenGenerateRequest,
  DozentenStudioLesson,
} from '../src/types/dozentenStudio.ts';
import {
  buildReadableFallbackLesson,
  getExerciseTypeLabel,
  normalizeDozentenExerciseCount,
  normalizeDozentenExerciseTypes,
  normalizeDozentenLevel,
  normalizeDozentenSupportLang,
  parseDozentenJsonRobust,
  sanitizeDozentenLesson,
  type DozentenFallbackMeta,
} from '../src/utils/dozentenStudioLogic.ts';
import {
  AssistantApiError,
  createGeminiClient,
  resolveGeminiApiKey,
} from './aiAssistant.ts';

const PRIMARY_MODEL = 'gemini-4-hydrogen';
const FALLBACK_MODEL = 'gemini-3.1-flash-lite';
const GENERATION_TIMEOUT_MS = 65_000;
const MAX_OUTPUT_TOKENS = 16_384;

const DOZENTEN_LESSON_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING },
    lessonPart: {
      type: Type.OBJECT,
      properties: {
        introDe: { type: Type.STRING },
        introSupport: { type: Type.STRING },
        learningGoals: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
        },
        rules: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              stepNumber: { type: Type.INTEGER },
              title: { type: Type.STRING },
              explanationDe: { type: Type.STRING },
              explanationSupport: { type: Type.STRING },
              formula: { type: Type.STRING },
              signalWords: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
            },
            required: ['stepNumber', 'title', 'explanationDe'],
          },
        },
        tables: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              headers: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              rows: {
                type: Type.ARRAY,
                items: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
              },
            },
            required: ['title', 'headers', 'rows'],
          },
        },
        merksaetze: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
        },
        typicalMistakes: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              wrong: { type: Type.STRING },
              correct: { type: Type.STRING },
              tipDe: { type: Type.STRING },
              tipSupport: { type: Type.STRING },
            },
            required: ['wrong', 'correct', 'tipDe'],
          },
        },
        examples: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              german: { type: Type.STRING },
              highlight: { type: Type.STRING },
              translationSupport: { type: Type.STRING },
              grammarNote: { type: Type.STRING },
            },
            required: ['german'],
          },
        },
      },
      required: ['introDe', 'learningGoals', 'rules', 'tables', 'merksaetze', 'typicalMistakes', 'examples'],
    },
    exercises: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          number: { type: Type.INTEGER },
          type: { type: Type.STRING },
          typeLabel: { type: Type.STRING },
          instruction: { type: Type.STRING },
          prompt: { type: Type.STRING },
          options: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
          hint: { type: Type.STRING },
          answer: { type: Type.STRING },
          explanation: { type: Type.STRING },
        },
        required: ['number', 'type', 'typeLabel', 'instruction', 'prompt', 'answer', 'explanation'],
      },
    },
  },
  required: ['title'],
};

function buildPrompt(
  req: {
    topic: string;
    categoryLabel: string;
    level: string;
    supportLang: 'de' | 'ar' | 'fr';
    includeLesson: boolean;
    includeExercises: boolean;
    includeSolutions: boolean;
    exerciseCount: number;
    exerciseMode: 'mixed' | 'selected';
    exerciseTypes: DozentenExerciseType[];
    customNotes: string;
    selectedListItems: string[];
  }
): string {
  const supportInstruction =
    req.supportLang === 'ar'
      ? 'Zweisprachige Hilfesprache: ARABISCH (Hocharabisch / العربية الفصحى المبسطة). Fülle introSupport, explanationSupport, tipSupport und translationSupport bei allen Beispielsätzen mit präzisem, klarem Arabisch aus. Alle deutschen Felder bleiben 100 % auf reinem Deutsch.'
      : req.supportLang === 'fr'
        ? 'Zweisprachige Hilfesprache: FRANZÖSISCH (Français clair et pédagogique). Fülle introSupport, explanationSupport, tipSupport und translationSupport bei allen Beispielsätzen mit präzisem Französisch aus. Alle deutschen Felder bleiben 100 % auf reinem Deutsch.'
        : 'Hilfesprache: NUR DEUTSCH. Lasse introSupport, explanationSupport, tipSupport und translationSupport leer ("").';

  const typeListText = req.exerciseTypes
    .map((t) => `"${t}" (${getExerciseTypeLabel(t)})`)
    .join(', ');

  const listFocusBlock =
    req.selectedListItems.length > 0
      ? `\nWICHTIGE VORGABE AUS DER VERB-/STRUKTURLISTE (unbedingt gezielt in Beispielen, Tabellen und Übungen verwenden):\n- ${req.selectedListItems.join('\n- ')}\n`
      : '';

  const customNotesBlock = req.customNotes
    ? `\nZUSÄTZLICHE DOZENTEN-HINWEISE VON PROF. KHALID:\n${req.customNotes}\n`
    : '';

  return `Du bist Prof. Khalid, ein erfahrener, präziser DaF-Dozent (Deutsch als Fremdsprache) der Plattform „GoGermany (gogermany.eu)“.
Erstelle ein sofort im Unterricht einsetzbares, druckfertiges Unterrichtspaket auf GER-Niveau ${req.level}.

THEMA: ${req.topic}
KATEGORIE: ${req.categoryLabel}
NIVEAU: ${req.level}
${supportInstruction}${listFocusBlock}${customNotesBlock}

FORMATIERUNGS-KONVENTION:
- Markiere wichtige Signalwörter, Endungen, Präpositionen oder Schlüsselformen innerhalb deutscher Texte mit doppelten eckigen Klammern: z. B. [[wäre]], [[auf den]], [[weil]], [[-en]]. Nutze dies gezielt und sauber (keine Verschachtelung).

ANFORDERUNGEN AN DIE TEILE:
${
  req.includeLesson
    ? `1. TEIL 1 (lessonPart) — STRUKTURIERTE UNTERRICHTS-LEKTION:
   - introDe: Klare, schülergerechte Einführung (2–3 Sätze) auf Niveau ${req.level}.
   - learningGoals: 3 konkrete Lernziele („Nach dieser Lektion kannst du ...“).
   - rules: 3 bis 5 logische Schritt-für-Schritt-Erklärungen (stepNumber 1..n, title, explanationDe mit [[Markierungen]], klare formula z. B. „Subjekt + Verb + ...“, signalWords Array).
   - tables: 1 bis 2 übersichtliche Grammatik-/Konjugations-/Strukturtabellen mit klaren headers und 4 bis 10 rows.
   - merksaetze: 3 prägnante Merksätze für den Unterricht.
   - typicalMistakes: 3 typische Lernerfehler (wrong, correct, tipDe).
   - examples: 6 bis 8 realistische, alltagsnahe Beispielsätze auf Niveau ${req.level} mit [[Hervorhebung]] und kurzem grammarNote.`
    : '1. TEIL 1 (lessonPart): NICHT benötigt (kann weggelassen werden).'
}

${
  req.includeExercises
    ? `2. TEIL 2 (exercises) + TEIL 3 (Lösungsblatt-Daten in jedem Exercise):
   - Erstelle EXAKT ${req.exerciseCount} abwechslungsreiche, didaktisch ansteigende Übungsaufgaben auf Niveau ${req.level}!
   - ${
     req.exerciseMode === 'mixed'
       ? `Verteile die ${req.exerciseCount} Aufgaben ausgewogen über verschiedene passende Aufgabentypen aus: ${typeListText}.`
       : `Verwende AUSSCHLIESSLICH diese ausgewählten Aufgabentypen: ${typeListText}.`
   }
   - Jede Aufgabe hat:
     * number: fortlaufend von 1 bis ${req.exerciseCount}
     * type: exakt einer der erlaubten Typ-IDs (${req.exerciseTypes.join(', ')})
     * typeLabel: deutscher Name des Typs
     * instruction: klare Arbeitsanweisung (z. B. „Ergänzen Sie die passende Präposition und den Artikel.“)
     * prompt: Aufgabenstellung (bei Lückentexten nutze „______“ für Lücken; bei Satzbau nenne die Wortbausteine oder zwei Sätze zum Verbinden; bei Fehlerkorrektur gib einen Satz mit einem klaren Fehler vor; bei Dialog gib Sprecher A:/B: mit Lücke an)
     * options: NUR bei type "multiple-choice" genau 3 oder 4 Antwortmöglichkeiten (sonst weglassen oder leeres Array)
     * hint: optionaler kurzer Hilfshinweis (z. B. Infinitiv in Klammern), sonst ""
     * answer: die eindeutige, korrekte Musterlösung (bei offenen Schreib-/Sprechimpulsen eine klare Musterantwort)
     * explanation: kurze, präzise Begründung für das Dozenten-Lösungsblatt (1 Satz).`
    : '2. TEIL 2 (exercises): NICHT benötigt (leeres Array []).'
}

Gib ausschließlich gültiges, vollständiges JSON ohne Markdown-Codeblöcke und ohne Zusatztext außerhalb des JSON-Objekts zurück.`;
}

interface GeminiAttemptConfig {
  label: string;
  model: string;
  useSchema: boolean;
  thinkingLevel?: ThinkingLevel;
}

async function callGeminiWithTimeout(
  apiKey: string,
  attempt: GeminiAttemptConfig,
  prompt: string
): Promise<{ text: string; finishReason?: string }> {
  const ai = createGeminiClient(apiKey);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), GENERATION_TIMEOUT_MS);

  try {
    const config: Record<string, unknown> = {
      responseMimeType: 'application/json',
      maxOutputTokens: MAX_OUTPUT_TOKENS,
      temperature: 0.4,
      abortSignal: controller.signal,
    };
    if (attempt.useSchema) {
      config.responseSchema = DOZENTEN_LESSON_SCHEMA;
    }
    if (attempt.thinkingLevel) {
      config.thinkingConfig = { thinkingLevel: attempt.thinkingLevel };
    }

    const response = await ai.models.generateContent({
      model: attempt.model,
      contents: prompt,
      config,
    });
    const finishReason = response.candidates?.[0]?.finishReason;
    return {
      text: (response.text ?? '').trim(),
      finishReason: typeof finishReason === 'string' ? finishReason : undefined,
    };
  } finally {
    clearTimeout(timer);
  }
}

export async function generateDozentenStudioLessonWithAi(
  rawInput: Partial<DozentenGenerateRequest>
): Promise<DozentenStudioLesson> {
  const apiKey = resolveGeminiApiKey();
  if (!apiKey) {
    throw new AssistantApiError(
      503,
      'Der KI-Lektionsgenerator ist auf dem Server noch nicht mit einem Gemini-API-Schlüssel konfiguriert.'
    );
  }

  const topic = typeof rawInput.topic === 'string' ? rawInput.topic.trim().slice(0, 220) : '';
  if (topic.length < 2) {
    throw new AssistantApiError(400, 'Bitte wähle ein Thema oder gib ein eigenes Thema ein (min. 2 Zeichen).');
  }

  const categoryLabel =
    typeof rawInput.categoryLabel === 'string' && rawInput.categoryLabel.trim()
      ? rawInput.categoryLabel.trim().slice(0, 120)
      : 'Dozenten-Studio';
  const level = normalizeDozentenLevel(rawInput.level);
  const supportLang = normalizeDozentenSupportLang(rawInput.supportLang);
  const includeLesson = rawInput.includeLesson !== false;
  const includeExercises = rawInput.includeExercises !== false;
  const includeSolutions = rawInput.includeSolutions !== false;

  if (!includeLesson && !includeExercises) {
    throw new AssistantApiError(
      400,
      'Bitte wähle mindestens Teil 1 (Unterrichts-Lektion) oder Teil 2 (Übungen) aus.'
    );
  }

  const exerciseCount = normalizeDozentenExerciseCount(rawInput.exerciseCount);
  const exerciseMode: 'mixed' | 'selected' =
    rawInput.exerciseMode === 'selected' ? 'selected' : 'mixed';
  const exerciseTypes = normalizeDozentenExerciseTypes(rawInput.exerciseTypes);
  const customNotes =
    typeof rawInput.customNotes === 'string' ? rawInput.customNotes.trim().slice(0, 600) : '';
  const selectedListItems = Array.isArray(rawInput.selectedListItems)
    ? rawInput.selectedListItems
        .filter((x): x is string => typeof x === 'string' && x.trim().length > 0)
        .slice(0, 25)
        .map((x) => x.trim().slice(0, 140))
    : [];

  const fallbackMeta: DozentenFallbackMeta = {
    topic,
    categoryLabel,
    level,
    supportLang,
    includeLesson,
    includeExercises,
    includeSolutions,
    exerciseCount,
    exerciseTypes,
  };

  const prompt = buildPrompt({
    topic,
    categoryLabel,
    level,
    supportLang,
    includeLesson,
    includeExercises,
    includeSolutions,
    exerciseCount,
    exerciseMode,
    exerciseTypes,
    customNotes,
    selectedListItems,
  });

  const attempts: GeminiAttemptConfig[] = [
    {
      label: 'gemini-4-hydrogen (schema)',
      model: PRIMARY_MODEL,
      useSchema: true,
      thinkingLevel: ThinkingLevel.LOW,
    },
    {
      label: 'gemini-4-hydrogen (json)',
      model: PRIMARY_MODEL,
      useSchema: false,
      thinkingLevel: ThinkingLevel.LOW,
    },
    {
      label: 'gemini-3.1-flash-lite (json)',
      model: FALLBACK_MODEL,
      useSchema: false,
      thinkingLevel: ThinkingLevel.MINIMAL,
    },
  ];

  let lastError: unknown;
  let lastNonEmptyRawText = '';
  let lastParseReason = '';

  for (const attempt of attempts) {
    try {
      const { text: rawText, finishReason } = await callGeminiWithTimeout(apiKey, attempt, prompt);
      if (!rawText) {
        throw new Error(`Leere Modellantwort (finishReason=${finishReason ?? 'unknown'})`);
      }

      lastNonEmptyRawText = rawText;
      const parseResult = parseDozentenJsonRobust(rawText);

      if (parseResult.parsed) {
        const sanitized = sanitizeDozentenLesson(parseResult.parsed, fallbackMeta);
        if (parseResult.repaired) {
          console.warn(
            `[dozentenStudioAi] ${attempt.label} returned truncated/dirty JSON (finishReason=${finishReason ?? 'unknown'}), automatically repaired.`
          );
          if (includeExercises && sanitized.exercises.length < exerciseCount) {
            sanitized.fallbackNotice =
              'Hinweis: Die sehr umfangreiche KI-Antwort wurde automatisch bereinigt und vollständig lesbar aufbereitet.';
          }
        }
        return sanitized;
      }

      lastParseReason = parseResult.errorReason || 'Ungültiges JSON';
      console.error(
        `[dozentenStudioAi] ${attempt.label} JSON parse failed: ${lastParseReason} | finishReason=${finishReason ?? 'unknown'} | length=${rawText.length} | preview=${rawText.slice(0, 220)}`
      );
      lastError = new Error(lastParseReason);
    } catch (err) {
      lastError = err;
      const msg = err instanceof Error ? err.message : String(err);
      console.error(`[dozentenStudioAi] ${attempt.label} failed: ${msg.slice(0, 240)}`);
    }
  }

  // If Gemini did return readable text that could not be parsed into strict JSON,
  // deliver it cleanly as a readable fallback lesson instead of an empty error!
  if (lastNonEmptyRawText.trim().length >= 40) {
    console.error(
      `[dozentenStudioAi] Delivering readable text fallback after JSON parse failure: ${lastParseReason}`
    );
    return buildReadableFallbackLesson(lastNonEmptyRawText, fallbackMeta);
  }

  const finalMsg = lastError instanceof Error ? lastError.message : String(lastError);
  throw new AssistantApiError(
    502,
    `Die Lektion konnte gerade nicht generiert werden. Bitte versuche es erneut (${finalMsg.slice(0, 120)}).`
  );
}
