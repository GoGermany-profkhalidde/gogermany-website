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
const GENERATION_TIMEOUT_MS = 55_000;
const MAX_OUTPUT_TOKENS = 24_576;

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
): Array<{ blockNumber: number; count: number; type: DozentenExerciseType; suggestion: string }> {
  const safeTypes: DozentenExerciseType[] =
    exerciseTypes.length > 0 ? exerciseTypes : ['lueckentext', 'umformung', 'multiple-choice'];

  const pickType = (idx: number, preferred: DozentenExerciseType): DozentenExerciseType => {
    if (exerciseMode === 'selected') {
      return safeTypes[idx % safeTypes.length];
    }
    return safeTypes.includes(preferred) ? preferred : safeTypes[idx % safeTypes.length];
  };

  if (totalCount >= 50) {
    return [
      { blockNumber: 1, count: 20, type: pickType(0, 'lueckentext'), suggestion: 'Lückentexte (20 Sätze)' },
      { blockNumber: 2, count: 15, type: pickType(1, 'umformung'), suggestion: 'Satzbau / Umformung (15 Sätze)' },
      { blockNumber: 3, count: 15, type: pickType(2, 'multiple-choice'), suggestion: 'Kontext- & Bedeutungsübung (15 Sätze)' },
    ];
  }
  if (totalCount >= 45) {
    return [
      { blockNumber: 1, count: 15, type: pickType(0, 'lueckentext'), suggestion: 'Lückentexte (15 Sätze)' },
      { blockNumber: 2, count: 15, type: pickType(1, 'umformung'), suggestion: 'Satzbau / Umformung (15 Sätze)' },
      { blockNumber: 3, count: 15, type: pickType(2, 'fehlerkorrektur'), suggestion: 'Kontext-, Fehler- & Bedeutungsübung (15 Sätze)' },
    ];
  }
  if (totalCount >= 30) {
    return [
      { blockNumber: 1, count: 15, type: pickType(0, 'lueckentext'), suggestion: 'Lückentexte (15 Sätze)' },
      { blockNumber: 2, count: 15, type: pickType(1, 'umformung'), suggestion: 'Satzbau / Umformung / Kontext (15 Sätze)' },
    ];
  }
  return [
    {
      blockNumber: 1,
      count: totalCount,
      type: pickType(0, 'lueckentext'),
      suggestion: `${getExerciseTypeLabel(pickType(0, 'lueckentext'))} (${totalCount} Sätze)`,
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
      ? 'Zweisprachige Hilfesprache: ARABISCH (Hocharabisch / العربية الفصحى المبسطة). Fülle introSupport, explanationSupport, tipSupport und translationSupport bei allen Regeln, Fehlern und Beispielsätzen mit präzisem, leicht verständlichem Arabisch aus. Alle deutschen Felder bleiben 100 % auf reinem Deutsch.'
      : req.supportLang === 'fr'
        ? 'Zweisprachige Hilfesprache: FRANZÖSISCH (Français clair et pédagogique). Fülle introSupport, explanationSupport, tipSupport und translationSupport bei allen Regeln, Fehlern und Beispielsätzen mit präzisem Französisch aus. Alle deutschen Felder bleiben 100 % auf reinem Deutsch.'
        : 'Hilfesprache: NUR DEUTSCH. Lasse introSupport, explanationSupport, tipSupport und translationSupport leer ("").';

  const blockPlan = computeBlockDistribution(req.exerciseCount, req.exerciseMode, req.exerciseTypes);
  const blockPlanText = blockPlan
    .map(
      (b) =>
        `   - Block ${b.blockNumber} (blockNumber: ${b.blockNumber}, type: "${b.type}", typeLabel: "${getExerciseTypeLabel(b.type)}"): EXAKT ${b.count} nummerierte Aufgaben (1 bis ${b.count}) — ${b.suggestion}`
    )
    .join('\n');

  const listFocusBlock =
    req.selectedListItems.length > 0
      ? `\nWICHTIGE VORGABE AUS DER VERB-/STRUKTURLISTE (unbedingt gezielt in Tabellen, Beispielen und Übungsblöcken einbauen):\n- ${req.selectedListItems.join('\n- ')}\n`
      : '';

  const customNotesBlock = req.customNotes
    ? `\nZUSÄTZLICHE DOZENTEN-HINWEISE VON PROF. KHALID:\n${req.customNotes}\n`
    : '';

  return `Du bist ein erfahrener DaF-Dozent (Deutsch als Fremdsprache) für das Dozenten-Studio von GoGermany (gogermany.eu). Erstelle sofort das fertige, druckreife Unterrichtsmaterial für das gewählte Thema und GER-Niveau ${req.level}.

THEMA: ${req.topic}
KATEGORIE: ${req.categoryLabel}
NIVEAU: ${req.level}
${supportInstruction}${listFocusBlock}${customNotesBlock}

STRENGE REGELN FÜR DIE AUSGABE:
1. KEINE EINLEITUNG & KEINE WIEDERHOLUNG:
   - Wiederhole niemals die Anfrage oder das Thema als Einleitungssatz (kein „Hier ist deine Lektion zu...“, kein „Gerne erstelle ich...“).
   - "title" beginnt direkt mit der klaren, professionellen Arbeitsblatt-Überschrift (z. B. „${req.topic} – Niveau ${req.level}“).
   - "introDe" steigt ohne Vorrede direkt in die inhaltliche Erklärung ein.

2. EXTREM DETAILLIERTE LEKTION & GRAMMATIK-ERKLÄRUNG (lessonPart):
${
  req.includeLesson
    ? `   - Erkläre das Thema „${req.topic}“ umfassend, systematisch und tiefgehend für eine volle Unterrichtsstunde auf Niveau ${req.level}.
   - Markiere Schlüsselwörter, Endungen, Verbformen, Präpositionen und Satzklammern gezielt mit doppelten eckigen Klammern: z. B. [[muss ... lernen]], [[weil]], [[auf den]], [[-en]] (keine Verschachtelung).
   - learningGoals: 3–4 präzise Lernziele („Nach dieser Lektion können die Teilnehmenden ...“).
   - rules (4 bis 7 detaillierte, nummerierte Schritte):
     * Gib zu jeder Regel die exakte Bedeutung, feine Bedeutungsnuancen und konkrete Verwendungszwecke an (z. B. bei Modalverben: Fähigkeit, Erlaubnis, Pflicht/Notwendigkeit, Verbot, Wunsch, Empfehlung, subjektive Vermutung ab B1/B2).
     * Erkläre den exakten Satzbau (Position 2 + Satzklammer am Satzende, Nebensatzstellung mit Verb am Ende, Frage- und Negationsstellung) inklusive klarer "formula" und "signalWords".
   - tables (2 bis 4 vollständige, übersichtliche Konjugations- und Strukturtabellen):
     * Vollständige Formen- und Strukturtabellen passend zum Thema (z. B. Präsens, Präteritum, Konjunktiv II / Perfekt mit Doppelinfinitiv oder vollständige Deklinations-/Präpositionstabellen mit 6 bis 14 Zeilen).
   - examples (8 bis 10 klare, alltags- und prüfungsnahe Beispielsätze):
     * Zeigen Satzbau (Position 2 + Satzklammer, Nebensatzstellung) und Bedeutungsnuancen mit [[Markierungen]] und präzisem "grammarNote".
   - merksaetze (4 bis 6 prägnante Merksätze & Besonderheiten für die Tafel).
   - typicalMistakes (4 bis 6 typische Lernerfehler mit wrong, correct, tipDe und Besonderheiten).`
    : '   - lessonPart wird NICHT benötigt (kann weggelassen werden).'
}

3. UMFANGREICHE ÜBUNGEN IN ÜBUNGSBLÖCKEN MIT NUR EINER ARBEITSANWEISUNG PRO BLOCK (exerciseBlocks):
${
  req.includeExercises
    ? `   - Erstelle INSGESAMT ${req.exerciseCount} abwechslungsreiche, didaktisch aufgebaute Aufgaben, aufgeteilt in folgende Übungsblöcke:
${blockPlanText}
   - WICHTIG — GENAU EINE ARBEITSANWEISUNG PRO BLOCK:
     * Jeder Block in "exerciseBlocks" besitzt GENAU EINEN "title" (z. B. „Übung 1: Lückentexte“) und GENAU EINE gemeinsame "instruction" als Überschrift für alle Items dieses Blocks (z. B. „Ergänzen Sie die passenden Modalverben in der richtigen Form.“).
     * Die einzelnen Aufgaben in "items" (nummeriert von 1 bis zur Blockanzahl) enthalten NUR den reinen Satz/Prompt ("prompt"), optional "options" (NUR bei type "multiple-choice": genau 3–4 Optionen), optional "hint" (z. B. Infinitiv/Bedeutung in Klammern), "answer" und "explanation".
     * Wiederhole die Arbeitsanweisung NIEMALS im "prompt" der einzelnen Sätze!
     * Nutze bei Lückentexten „______“ für Lücken; bei Satzbau/Umformung gib die klare Ausgangsform oder Wortbausteine an; bei Fehlerkorrektur gib einen realistischen Satz mit genau einem klaren Fehler vor.`
    : '   - exerciseBlocks: leeres Array [].'
}

4. SEPARATER KOMPAKTER LÖSUNGSSCHLÜSSEL:
   - Fülle in jedem Übungs-Item "answer" mit der exakten, kompakten Musterlösung und "explanation" mit einer kurzen, klaren Begründung (max. 1 Satz), damit der Lösungsschlüssel sauber nach Übungsblöcken getrennt gedruckt werden kann.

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
      maxOutputTokens: 16_384,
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
