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
const GENERATION_TIMEOUT_MS = 95_000;
const MAX_OUTPUT_TOKENS = 32_768;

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
        detailedSections: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              heading: { type: Type.STRING },
              summaryDe: { type: Type.STRING },
              summarySupport: { type: Type.STRING },
              usages: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    meaningTitle: { type: Type.STRING },
                    meaningSupport: { type: Type.STRING },
                    examples: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          sentence: { type: Type.STRING },
                          contextNote: { type: Type.STRING },
                          translationSupport: { type: Type.STRING },
                        },
                        required: ['sentence', 'contextNote'],
                      },
                    },
                  },
                  required: ['meaningTitle', 'examples'],
                },
              },
            },
            required: ['heading', 'usages'],
          },
        },
        specialCases: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              explanationDe: { type: Type.STRING },
              explanationSupport: { type: Type.STRING },
              examples: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
            },
            required: ['title', 'explanationDe', 'examples'],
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
      required: ['introDe', 'learningGoals', 'tables', 'detailedSections', 'specialCases', 'rules', 'merksaetze', 'typicalMistakes', 'examples'],
    },
    exerciseBlocks: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          blockNumber: { type: Type.INTEGER },
          title: { type: Type.STRING },
          type: { type: Type.STRING },
          typeLabel: { type: Type.STRING },
          instruction: { type: Type.STRING },
          items: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                number: { type: Type.INTEGER },
                prompt: { type: Type.STRING },
                options: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
                hint: { type: Type.STRING },
                answer: { type: Type.STRING },
                explanation: { type: Type.STRING },
              },
              required: ['number', 'prompt', 'answer', 'explanation'],
            },
          },
        },
        required: ['blockNumber', 'title', 'type', 'typeLabel', 'instruction', 'items'],
      },
    },
  },
  required: ['title'],
};

function computeBlockDistribution(
  totalCount: number,
  exerciseMode: 'mixed' | 'selected',
  exerciseTypes: DozentenExerciseType[]
): Array<{
  blockNumber: number;
  count: number;
  type: DozentenExerciseType;
  titleHint: string;
  suggestion: string;
}> {
  const safeTypes: DozentenExerciseType[] =
    exerciseTypes.length > 0 ? exerciseTypes : ['lueckentext', 'umformung'];

  const pickType = (idx: number, preferred: DozentenExerciseType): DozentenExerciseType => {
    if (exerciseMode === 'selected') {
      return safeTypes[idx % safeTypes.length];
    }
    return safeTypes.includes(preferred) ? preferred : safeTypes[idx % safeTypes.length];
  };

  if (totalCount >= 65) {
    return [
      {
        blockNumber: 1,
        count: 25,
        type: pickType(0, 'lueckentext'),
        titleHint: 'Übung 1: Formen & Konjugation',
        suggestion:
          '25 nummerierte Lückensätze mit „________“ und dem Infinitiv bzw. Signalwort in Klammern am Satzende, z. B.: „Monika ________ am Wochenende mit ihrem Mann nach Berlin fahren. (möchten)“',
      },
      {
        blockNumber: 2,
        count: 20,
        type: pickType(1, 'lueckentext'),
        titleHint: 'Übung 2: Bedeutung & Kontext',
        suggestion:
          '20 nummerierte Lückensätze mit „________“ und der geforderten Bedeutung/Situation in Klammern am Satzende, z. B.: „Im Museum ________ man nicht fotografieren. (Verbot)“',
      },
      {
        blockNumber: 3,
        count: 20,
        type: pickType(2, 'umformung'),
        titleHint: 'Übung 3: Satzbau & Umformung',
        suggestion:
          '20 nummerierte Ausgangssätze zum Umformen (z. B. ins Präteritum/Perfekt setzen oder mit passendem Modalverb/passender Zielstruktur neu formulieren)',
      },
    ];
  }
  if (totalCount >= 60) {
    return [
      {
        blockNumber: 1,
        count: 20,
        type: pickType(0, 'lueckentext'),
        titleHint: 'Übung 1: Formen & Konjugation',
        suggestion:
          '20 nummerierte Lückensätze mit „________“ und dem Infinitiv bzw. Signalwort in Klammern am Satzende, z. B.: „Monika ________ am Wochenende mit ihrem Mann nach Berlin fahren. (möchten)“',
      },
      {
        blockNumber: 2,
        count: 20,
        type: pickType(1, 'lueckentext'),
        titleHint: 'Übung 2: Bedeutung & Kontext',
        suggestion:
          '20 nummerierte Lückensätze mit „________“ und der geforderten Bedeutung/Situation in Klammern am Satzende, z. B.: „Im Museum ________ man nicht fotografieren. (Verbot)“',
      },
      {
        blockNumber: 3,
        count: 20,
        type: pickType(2, 'umformung'),
        titleHint: 'Übung 3: Satzbau & Umformung',
        suggestion:
          '20 nummerierte Ausgangssätze zum Umformen (z. B. ins Präteritum/Perfekt setzen oder mit passender Zielstruktur umformulieren)',
      },
    ];
  }
  if (totalCount >= 45) {
    return [
      {
        blockNumber: 1,
        count: 15,
        type: pickType(0, 'lueckentext'),
        titleHint: 'Übung 1: Formen & Konjugation',
        suggestion:
          '15 nummerierte Lückensätze mit „________“ und Infinitiv/Hinweis in Klammern am Satzende',
      },
      {
        blockNumber: 2,
        count: 15,
        type: pickType(1, 'lueckentext'),
        titleHint: 'Übung 2: Bedeutung & Kontext',
        suggestion:
          '15 nummerierte Lückensätze mit „________“ und Bedeutung/Kontext in Klammern am Satzende',
      },
      {
        blockNumber: 3,
        count: 15,
        type: pickType(2, 'umformung'),
        titleHint: 'Übung 3: Satzbau & Umformung',
        suggestion:
          '15 nummerierte Ausgangssätze zum Umformen (Präteritum / Satzklammer / Umformulierung)',
      },
    ];
  }
  if (totalCount >= 30) {
    return [
      {
        blockNumber: 1,
        count: 15,
        type: pickType(0, 'lueckentext'),
        titleHint: 'Übung 1: Formen & Konjugation',
        suggestion:
          '15 nummerierte Lückensätze mit „________“ und Infinitiv/Hinweis in Klammern am Satzende',
      },
      {
        blockNumber: 2,
        count: 15,
        type: pickType(1, 'umformung'),
        titleHint: 'Übung 2: Bedeutung, Kontext & Umformung',
        suggestion:
          '15 nummerierte Aufgaben zu Bedeutung, Kontext oder Satzumformung',
      },
    ];
  }
  return [
    {
      blockNumber: 1,
      count: totalCount,
      type: pickType(0, 'lueckentext'),
      titleHint: `Übung 1: ${getExerciseTypeLabel(pickType(0, 'lueckentext'))}`,
      suggestion: `${totalCount} nummerierte Sätze im Stil von mein-deutschbuch.de mit „________“ und Hinweis in Klammern am Satzende`,
    },
  ];
}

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
      ? 'Zweisprachige Hilfesprache: ARABISCH (Hocharabisch / العربية الفصحى المبسطة). Fülle introSupport, summarySupport, meaningSupport, explanationSupport, tipSupport und translationSupport prägnant auf Arabisch aus. Alle deutschen Felder bleiben 100 % auf reinem Deutsch.'
      : req.supportLang === 'fr'
        ? 'Zweisprachige Hilfesprache: FRANZÖSISCH (Français clair et pédagogique). Fülle introSupport, summarySupport, meaningSupport, explanationSupport, tipSupport und translationSupport prägnant auf Französisch aus. Alle deutschen Felder bleiben 100 % auf reinem Deutsch.'
        : 'Hilfesprache: NUR DEUTSCH. Lasse alle Support-Felder (introSupport, summarySupport, meaningSupport, explanationSupport, tipSupport, translationSupport) leer ("").';

  const blockPlan = computeBlockDistribution(req.exerciseCount, req.exerciseMode, req.exerciseTypes);
  const blockPlanText = blockPlan
    .map(
      (b) =>
        `   - Block ${b.blockNumber} (blockNumber: ${b.blockNumber}, title: "${b.titleHint}", type: "${b.type}", typeLabel: "${getExerciseTypeLabel(b.type)}"): EXAKT ${b.count} nummerierte Aufgaben (1 bis ${b.count}) — ${b.suggestion}`
    )
    .join('\n');

  const listFocusBlock =
    req.selectedListItems.length > 0
      ? `\nWICHTIGE VORGABE AUS DER VERB-/STRUKTURLISTE (unbedingt gezielt in Tabellen, Einzelanalyse und Übungsblöcken einbauen):\n- ${req.selectedListItems.join('\n- ')}\n`
      : '';

  const customNotesBlock = req.customNotes
    ? `\nZUSÄTZLICHE DOZENTEN-HINWEISE VON PROF. KHALID:\n${req.customNotes}\n`
    : '';

  return `Du bist ein DaF-Grammatikautor und erstellst für das Dozenten-Studio von GoGermany (gogermany.eu) hochstrukturierte Grammatik-Lektionen und umfangreiche Übungsblätter im Stil von mein-deutschbuch.de.

THEMA: ${req.topic}
KATEGORIE: ${req.categoryLabel}
NIVEAU: ${req.level}
${supportInstruction}${listFocusBlock}${customNotesBlock}

STRENGE REGELN FÜR DIE AUSGABE:
1. KEINE EINLEITUNG & KEINE WIEDERHOLUNG:
   - Starte in "title" sofort mit dem reinen Titel des Themas (z. B. „${req.topic} – Niveau ${req.level}“).
   - Schreibe NIEMALS einleitende Floskeln oder Wiederholungen der Anfrage (kein „Hier ist deine Lektion...“, kein „Gerne erstelle ich...“).
   - "introDe" gibt in 2–3 präzisen Sätzen die direkte sachliche Einführung ohne Vorrede.

2. DETAILLIERTER GRAMMATIK-TEIL IM STIL VON MEIN-DEUTSCHBUCH.DE (lessonPart):
${
  req.includeLesson
    ? `   - Markiere Schlüsselformen, Verbklammern, Endungen und Präpositionen mit doppelten eckigen Klammern: z. B. [[darf ... rauchen]], [[musste]], [[weil]] (keine Verschachtelung).
   - learningGoals: 3–4 präzise Lernziele für Niveau ${req.level}.
   - tables (Zwingend ganz oben im Grammatik-Teil — 2 bis 4 vollständige Tabellen):
     * TABELLE 1 (Satzbau-Tabelle): Zeige sofort die exakte Satzstellung mit GENAU diesen 4 Spalten:
       headers: ["Position 1", "Finites Verb (Pos. 2)", "Mittelfeld", "Satzende (Infinitiv / Partizip)"]
       und 4 bis 6 klaren, realistischen Beispielsätzen als Zeilen (Aussagesatz, Zeitangabe auf Pos. 1, Negation, Frage/Nebensatz).
     * TABELLE 2 (und ggf. 3–4 — Formen- & Konjugationstabellen): Vollständige Übersichtstabelle aller Formen (alle Personen ich, du, er/sie/es, wir, ihr, sie/Sie — passend zum Thema Präsens, Präteritum, Konjunktiv II bzw. vollständige Deklination/Kasus).
   - detailedSections (HERZSTÜCK — Detaillierte Einzelanalyse wie bei mein-deutschbuch.de):
     * Behandle JEDES Unterthema bzw. JEDES einzelne Verb (z. B. bei Modalverben: dürfen, können, mögen/möchten, müssen, sollen, wollen jeweils in einem eigenen Objekt; bei Kasus/Präpositionen/Nebensätzen jede Einzelstruktur einzeln) in einem eigenen Abschnitt mit "heading" (z. B. „1. dürfen“, „2. können“, ...).
     * Liste in "usages" JEDE einzelne Verwendungsbedeutung als eigenen Unterpunkt auf (z. B. „Erlaubnis erteilen“, „Verbot aussprechen (mit Negation)“, „Fähigkeit“, „Möglichkeit“, „Notwendigkeit / Pflicht“, „Auftrag weitergeben“, „Gerücht“, „subjektive Vermutung“).
     * Schreibe zu JEDER Bedeutung in "examples" MINDESTENS 3 authentische, alltagsnahe Beispielsätze!
     * Fülle zu JEDEM Beispielsatz "contextNote" mit einer kurzen, präzisen Erklärung der Bedeutung/Situation (wird in Klammern „( ... )“ direkt hinter dem Satz angezeigt, z. B. „Erlaubnis der Eltern“, „gesetzliches Verbot im Museum“, „höfliche Frage nach Erlaubnis“).
   - specialCases (Sonderfälle & Ausnahmen — 2 bis 5 Einträge):
     * Erkläre wichtige Sonderregeln und Ausnahmen klar mit Beispielen (z. B. bei Modalverben: „Modalverben als Vollverben ohne zweites Verb“, „Unterschied: nicht müssen (keine Pflicht) vs. nicht dürfen (Verbot)“, „Perfekt mit Doppelinfinitiv“, oder entsprechende Ausnahmen des gewählten Themas).
   - rules (2 bis 4 kompakte Struktur-/Satzbauregeln mit "formula" und "signalWords" für schnelle Tafel-Übersicht).
   - merksaetze (4 bis 6 prägnante Merksätze).
   - typicalMistakes (4 bis 6 typische Lernerfehler mit wrong, correct, tipDe).
   - examples (4 bis 6 zusammenfassende Prüfungs- oder Kontrastbeispiele).`
    : '   - lessonPart weglassen.'
}

3. UMFANGREICHER ÜBUNGSTEIL IM STIL VON MEIN-DEUTSCHBUCH.DE (exerciseBlocks):
${
  req.includeExercises
    ? `   - Erstelle INSGESAMT ${req.exerciseCount} hochwertige, nummerierte Aufgaben, aufgeteilt in folgende Übungsblöcke:
${blockPlanText}
   - STRENGE BLOCK-REGELN:
     * NUR EINE gemeinsame Arbeitsanweisung ("instruction") als Überschrift pro Übungsblock (z. B. „Setzen Sie das in Klammern angegebene Modalverb in der richtigen Form ein.“).
     * Wiederhole die Aufgabenstellung NIEMALS vor einzelnen Sätzen!
     * Nummeriere die Aufgaben innerhalb jedes Blocks sauber ab 1 (1, 2, 3, ... bis zur Blockanzahl).
     * Verwende bei Lückentexten „________“ als deutliche Schreiblücke und setze bei Übung 1 den Infinitiv/das Stichwort in Klammern ans Satzende (z. B. „Monika ________ am Wochenende nach Berlin fahren. (möchten)“) und bei Übung 2 die Bedeutung/Situation in Klammern ans Satzende (z. B. „Im Museum ________ man nicht fotografieren. (Verbot)“).
     * Verwende authentische, alltagsnahe deutsche Sätze (Alltag, Arbeit, Studium, Reisen, Gesundheit, Gesellschaft) ohne Wiederholungen.`
    : '   - exerciseBlocks: leeres Array [].'
}

4. SEPARATER KOMPAKTER LÖSUNGSSCHLÜSSEL:
   - Fülle in jedem Item "answer" mit der exakten, kompakten Musterlösung und "explanation" mit einer sehr kurzen, präzisen Begründung (max. 8–12 Wörter), damit der Lösungsschlüssel sauber nach Übung 1, Übung 2, Übung 3 getrennt auf A4 gedruckt werden kann.

Gib ausschließlich gültiges, vollständiges JSON ohne Markdown-Codeblöcke und ohne Zusatztext außerhalb des JSON-Objekts zurück.`;
}

interface GeminiAttemptConfig {
  label: string;
  model: string;
  useSchema: boolean;
  maxOutputTokens: number;
  thinkingLevel?: ThinkingLevel;
}

function isTransientCapacityError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err);
  return /\b503\b|\b429\b|UNAVAILABLE|high demand|RESOURCE_EXHAUSTED|overloaded|try again/i.test(
    msg
  );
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
      maxOutputTokens: attempt.maxOutputTokens,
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
      label: 'gemini-4-hydrogen (fast-json)',
      model: PRIMARY_MODEL,
      useSchema: false,
      maxOutputTokens: MAX_OUTPUT_TOKENS,
      thinkingLevel: ThinkingLevel.LOW,
    },
    {
      label: 'gemini-3.1-flash-lite (fast-json)',
      model: FALLBACK_MODEL,
      useSchema: false,
      maxOutputTokens: 24_576,
      thinkingLevel: ThinkingLevel.MINIMAL,
    },
    {
      label: 'gemini-4-hydrogen (schema)',
      model: PRIMARY_MODEL,
      useSchema: true,
      maxOutputTokens: MAX_OUTPUT_TOKENS,
      thinkingLevel: ThinkingLevel.LOW,
    },
  ];

  let lastError: unknown;
  let lastNonEmptyRawText = '';
  let lastParseReason = '';

  for (const attempt of attempts) {
    const maxTries = 2;
    for (let tryNum = 1; tryNum <= maxTries; tryNum += 1) {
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
        console.warn(
          `[dozentenStudioAi] ${attempt.label} JSON parse failed: ${lastParseReason} | finishReason=${finishReason ?? 'unknown'} | length=${rawText.length}`
        );
        lastError = new Error(lastParseReason);
        break; // Switch to next attempt config rather than retrying identical non-JSON
      } catch (err) {
        lastError = err;
        const msg = err instanceof Error ? err.message : String(err);
        const transient = isTransientCapacityError(err);
        console.warn(
          `[dozentenStudioAi] ${attempt.label} try ${tryNum}/${maxTries} failed: ${msg.slice(0, 180)}`
        );
        if (transient && tryNum < maxTries) {
          await new Promise((resolve) => setTimeout(resolve, 1_600 * tryNum));
          continue;
        }
        break;
      }
    }
  }

  // If Gemini did return readable text that could not be parsed into strict JSON,
  // deliver it cleanly as a readable fallback lesson instead of an empty error!
  if (lastNonEmptyRawText.trim().length >= 40) {
    console.warn(
      `[dozentenStudioAi] Delivering readable text fallback after JSON parse failure: ${lastParseReason}`
    );
    return buildReadableFallbackLesson(lastNonEmptyRawText, fallbackMeta);
  }

  if (isTransientCapacityError(lastError)) {
    throw new AssistantApiError(
      503,
      'Der KI-Dienst ist momentan kurzfristig stark ausgelastet. Bitte versuche es in wenigen Sekunden erneut.'
    );
  }

  const finalMsg = lastError instanceof Error ? lastError.message : String(lastError);
  throw new AssistantApiError(
    502,
    `Die Lektion konnte gerade nicht generiert werden. Bitte versuche es erneut (${finalMsg.slice(0, 100)}).`
  );
}
