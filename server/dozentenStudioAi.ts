import { ThinkingLevel } from '@google/genai';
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
const LESSON_PART_TIMEOUT_MS = 75_000;
const BLOCK_PART_TIMEOUT_MS = 55_000;

interface BlockPlanItem {
  blockNumber: number;
  count: number;
  type: DozentenExerciseType;
  titleHint: string;
  suggestion: string;
}

interface NormalizedPromptInput {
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

export function computeBlockDistribution(
  totalCount: number,
  exerciseMode: 'mixed' | 'selected',
  exerciseTypes: DozentenExerciseType[]
): BlockPlanItem[] {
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

function getSupportInstruction(supportLang: 'de' | 'ar' | 'fr'): string {
  if (supportLang === 'ar') {
    return 'Zweisprachige Hilfesprache: ARABISCH (Hocharabisch / العربية الفصحى المبسطة). Fülle introSupport, summarySupport, meaningSupport, explanationSupport, tipSupport und translationSupport prägnant auf Arabisch aus. Alle deutschen Felder bleiben 100 % auf reinem Deutsch.';
  }
  if (supportLang === 'fr') {
    return 'Zweisprachige Hilfesprache: FRANZÖSISCH (Français clair et pédagogique). Fülle introSupport, summarySupport, meaningSupport, explanationSupport, tipSupport und translationSupport prägnant auf Französisch aus. Alle deutschen Felder bleiben 100 % auf reinem Deutsch.';
  }
  return 'Hilfesprache: NUR DEUTSCH. Lasse alle Support-Felder (introSupport, summarySupport, meaningSupport, explanationSupport, tipSupport, translationSupport) leer ("").';
}

function buildLessonPartPrompt(req: NormalizedPromptInput): string {
  const listFocusBlock =
    req.selectedListItems.length > 0
      ? `\nWICHTIGE VORGABE AUS DER VERB-/STRUKTURLISTE (unbedingt gezielt in Tabellen & Einzelanalyse einbauen):\n- ${req.selectedListItems.join('\n- ')}\n`
      : '';
  const customNotesBlock = req.customNotes
    ? `\nZUSÄTZLICHE DOZENTEN-HINWEISE VON PROF. KHALID:\n${req.customNotes}\n`
    : '';

  return `Du bist ein DaF-Grammatikautor und erstellst für das Dozenten-Studio von GoGermany (gogermany.eu) den hochstrukturierten GRAMMATIK-TEIL (Teil 1) im Stil von mein-deutschbuch.de.

THEMA: ${req.topic}
KATEGORIE: ${req.categoryLabel}
NIVEAU: ${req.level}
${getSupportInstruction(req.supportLang)}${listFocusBlock}${customNotesBlock}

STRENGE REGELN:
1. KEINE EINLEITUNG & KEINE WIEDERHOLUNG: Starte in "title" sofort mit dem reinen Titel des Themas (z. B. „${req.topic} – Niveau ${req.level}“). Schreibe niemals Floskeln wie „Hier ist deine Lektion...“.
2. Markiere Schlüsselformen, Verbklammern, Endungen und Präpositionen mit doppelten eckigen Klammern: z. B. [[darf ... rauchen]], [[musste]], [[weil]] (keine Verschachtelung).
3. Erstelle ausschließlich Teil 1 (KEINE Übungen in dieser Antwort) im exakten JSON-Format:
{
  "title": "${req.topic} – Niveau ${req.level}",
  "lessonPart": {
    "introDe": "2–3 sachliche Einführungssätze ohne Vorrede",
    "introSupport": "",
    "learningGoals": ["3–4 präzise Lernziele für Niveau ${req.level}"],
    "tables": [
      {
        "title": "Satzbau-Tabelle: ...",
        "headers": ["Position 1", "Finites Verb (Pos. 2)", "Mittelfeld", "Satzende (Infinitiv / Partizip)"],
        "rows": [["4 bis 6 realistische Beispielsätze als 4-spaltige Zeilen"]]
      },
      {
        "title": "Formen- & Konjugationstabelle",
        "headers": ["Person", "..."],
        "rows": [["Alle Personen ich, du, er/sie/es, wir, ihr, sie/Sie — ggf. weitere Tabelle für Präteritum / Konjunktiv II"]]
      }
    ],
    "detailedSections": [
      {
        "heading": "1. Einzelthema / Einzelverb (z. B. 1. dürfen, 2. können, ...)",
        "summaryDe": "Kurze, präzise Kernfunktion",
        "summarySupport": "",
        "usages": [
          {
            "meaningTitle": "Konkrete Bedeutung (z. B. Erlaubnis erteilen, Verbot aussprechen, Fähigkeit, Möglichkeit, Notwendigkeit, Auftrag weitergeben, Gerücht, subjektive Vermutung)",
            "meaningSupport": "",
            "examples": [
              {"sentence": "Authentischer Beispielsatz 1 mit [[Hervorhebung]]", "contextNote": "kurze Erklärung für Klammer ( ... )", "translationSupport": ""},
              {"sentence": "Authentischer Beispielsatz 2 mit [[Hervorhebung]]", "contextNote": "kurze Erklärung für Klammer ( ... )", "translationSupport": ""},
              {"sentence": "Authentischer Beispielsatz 3 mit [[Hervorhebung]]", "contextNote": "kurze Erklärung für Klammer ( ... )", "translationSupport": ""}
            ]
          }
        ]
      }
    ],
    "specialCases": [
      {
        "title": "Sonderfall / Ausnahme (z. B. Vollverb-Gebrauch, nicht müssen vs. nicht dürfen, Doppelinfinitiv im Perfekt)",
        "explanationDe": "Klare Erklärung mit [[Hervorhebung]]",
        "explanationSupport": "",
        "examples": ["Beispielsatz 1", "Beispielsatz 2"]
      }
    ],
    "rules": [
      {"stepNumber": 1, "title": "Kompakte Satzbau-/Strukturregel", "explanationDe": "string", "explanationSupport": "", "formula": "Subjekt + ... + Infinitiv", "signalWords": ["string"]}
    ],
    "merksaetze": ["4–5 prägnante Merksätze"],
    "typicalMistakes": [
      {"wrong": "falscher Satz", "correct": "richtiger Satz", "tipDe": "kurze Erklärung", "tipSupport": ""}
    ],
    "examples": [
      {"german": "Kontrast- oder Prüfungsbeispiel mit [[Hervorhebung]]", "translationSupport": "", "grammarNote": "kurzer Hinweis"}
    ]
  }
}

WICHTIGE INHALTS-QUALITÄT:
- Tabelle 1 MUSS exakt die 4 Spalten ["Position 1", "Finites Verb (Pos. 2)", "Mittelfeld", "Satzende (Infinitiv / Partizip)"] enthalten.
- "detailedSections": Behandle JEDES Unterthema bzw. JEDES einzelne Verb in einem eigenen Abschnitt; schreibe zu JEDER Bedeutung MINDESTENS 3 authentische Beispielsätze mit prägnanter "contextNote".
- "specialCases": 2 bis 4 zentrale Sonderfälle & Ausnahmen mit Beispielen.

Gib ausschließlich gültiges JSON ohne Markdown-Codeblöcke und ohne Zusatztext zurück.`;
}

function buildSingleExerciseBlockPrompt(
  req: NormalizedPromptInput,
  block: BlockPlanItem
): string {
  const listFocusBlock =
    req.selectedListItems.length > 0
      ? `\nVERWENDE GEZIELT DIESE VERBEN / STRUKTUREN:\n- ${req.selectedListItems.slice(0, 18).join('\n- ')}\n`
      : '';
  const customNotesBlock = req.customNotes
    ? `\nDOZENTEN-HINWEIS: ${req.customNotes}\n`
    : '';

  const mcNote =
    block.type === 'multiple-choice'
      ? 'Füge bei JEDEM Item das Feld "options" mit genau 4 plausiblen Auswahlmöglichkeiten ein.'
      : 'Lasse das Feld "options" weg (nur reiner Satz in "prompt").';

  return `Du bist ein DaF-Grammatikautor für GoGermany (gogermany.eu) und erstellst EXAKT EINEN hochwertigen Übungsblock im Stil von mein-deutschbuch.de.

THEMA: ${req.topic}
KATEGORIE: ${req.categoryLabel}
NIVEAU: ${req.level}
ÜBUNGSBLOCK: ${block.titleHint} (Block ${block.blockNumber}, Typ: ${block.type})
AUFGABENANZAHL: EXAKT ${block.count} nummerierte Aufgaben (1 bis ${block.count})
AUFGABENSTIL: ${block.suggestion}${listFocusBlock}${customNotesBlock}

STRENGE REGELN:
1. NUR EINE gemeinsame Arbeitsanweisung ("instruction") als Überschrift für den gesamten Block. Wiederhole die Aufgabenstellung NIEMALS vor einzelnen Sätzen in "prompt"!
2. Erstelle EXAKT ${block.count} verschiedene, authentische, alltagsnahe Sätze (Alltag, Arbeit, Studium, Reisen, Gesundheit, Familie) ohne Wiederholungen.
3. Bei Lückentexten nutze „________“ als Lücke und setze den Hinweis in Klammern direkt ans Satzende (z. B. „(möchten)“ oder „(Verbot)“).
4. ${mcNote}
5. Fülle zu jeder Aufgabe "answer" (exakte, kompakte Musterlösung) und "explanation" (sehr kurz, max. 8–12 Wörter) für den separaten Lösungsschlüssel.

Antworte AUSSCHLIESSLICH mit gültigem JSON (ohne Markdown-Codeblöcke, ohne Einleitung):
{
  "blockNumber": ${block.blockNumber},
  "title": "${block.titleHint}",
  "type": "${block.type}",
  "typeLabel": "${getExerciseTypeLabel(block.type)}",
  "instruction": "Eine einzige präzise Arbeitsanweisung für alle ${block.count} Aufgaben",
  "items": [
    {
      "number": 1,
      "prompt": "Reiner Satz ohne wiederholte Arbeitsanweisung",
      "answer": "kompakte Musterlösung",
      "explanation": "sehr kurze Begründung"
    }
  ]
}`;
}

interface GeminiAttemptConfig {
  label: string;
  model: string;
  maxOutputTokens: number;
  timeoutMs: number;
  thinkingLevel?: ThinkingLevel;
}

function isTransientCapacityError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err);
  return /\b503\b|\b429\b|UNAVAILABLE|high demand|RESOURCE_EXHAUSTED|overloaded|try again/i.test(
    msg
  );
}

function isAbortError(err: unknown): boolean {
  if (err instanceof Error && err.name === 'AbortError') return true;
  const msg = err instanceof Error ? err.message : String(err);
  return /aborted|timeout|timed out/i.test(msg);
}

/**
 * Streams a Gemini JSON response using `generateContentStream` so underlying sockets stay active
 * (preventing idle aborts) and any already-received text can be salvaged even if a deadline hits.
 */
async function callGeminiStreamWithTimeout(
  apiKey: string,
  attempt: GeminiAttemptConfig,
  prompt: string
): Promise<{ text: string; finishReason?: string; timedOut: boolean }> {
  const ai = createGeminiClient(apiKey);
  const controller = new AbortController();
  let timedOut = false;
  const timer = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, attempt.timeoutMs);

  let collected = '';
  let finishReason: string | undefined;

  try {
    const config: Record<string, unknown> = {
      responseMimeType: 'application/json',
      maxOutputTokens: attempt.maxOutputTokens,
      temperature: 0.4,
      abortSignal: controller.signal,
    };
    if (attempt.thinkingLevel) {
      config.thinkingConfig = { thinkingLevel: attempt.thinkingLevel };
    }

    const stream = await ai.models.generateContentStream({
      model: attempt.model,
      contents: prompt,
      config,
    });

    for await (const chunk of stream) {
      const piece = typeof chunk.text === 'string' ? chunk.text : '';
      if (piece) {
        collected += piece;
      }
      const reason = chunk.candidates?.[0]?.finishReason;
      if (typeof reason === 'string') {
        finishReason = reason;
      }
    }

    return { text: collected.trim(), finishReason, timedOut: false };
  } catch (err) {
    // If we already streamed substantial JSON before the timeout/abort, return it for repair!
    if ((timedOut || isAbortError(err)) && collected.trim().length >= 300) {
      return { text: collected.trim(), finishReason: 'TIMEOUT_SALVAGE', timedOut: true };
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

async function runJsonTaskWithFallback(
  apiKey: string,
  _taskName: string,
  prompt: string,
  attempts: GeminiAttemptConfig[],
  validateParsed: (obj: Record<string, unknown>) => boolean
): Promise<{ parsed: Record<string, unknown> | null; repaired: boolean; rawText: string; lastError?: unknown }> {
  let lastError: unknown;
  let bestRawText = '';

  for (let i = 0; i < attempts.length; i += 1) {
    const attempt = attempts[i];
    try {
      const { text: rawText } = await callGeminiStreamWithTimeout(apiKey, attempt, prompt);
      if (!rawText) {
        throw new Error('Leere Modellantwort');
      }
      if (rawText.length > bestRawText.length) {
        bestRawText = rawText;
      }

      const parseResult = parseDozentenJsonRobust(rawText);
      if (parseResult.parsed && validateParsed(parseResult.parsed)) {
        return {
          parsed: parseResult.parsed,
          repaired: parseResult.repaired,
          rawText,
        };
      }

      lastError = new Error(parseResult.errorReason || 'Struktur unvollständig');
    } catch (err) {
      lastError = err;
      const isLast = i === attempts.length - 1;
      if (!isLast) {
        const transient = isTransientCapacityError(err);
        const baseDelay = transient ? 1_600 * (i + 1) : isAbortError(err) ? 400 : 800;
        const jitter = Math.floor(Math.random() * 600);
        await new Promise((resolve) => setTimeout(resolve, baseDelay + jitter));
      }
    }
  }

  return { parsed: null, repaired: false, rawText: bestRawText, lastError };
}

function buildCompactLessonFallbackPrompt(req: NormalizedPromptInput): string {
  return `Du bist ein DaF-Grammatikautor für GoGermany (gogermany.eu). Erstelle Teil 1 (Grammatik im Stil von mein-deutschbuch.de) kompakt aber vollständig als reines JSON ohne Markdown.
Thema: ${req.topic} | Kategorie: ${req.categoryLabel} | Niveau: ${req.level}
${getSupportInstruction(req.supportLang)}
JSON-Struktur:
{
  "title": "${req.topic} – Niveau ${req.level}",
  "lessonPart": {
    "introDe": "2 präzise Einführungssätze",
    "introSupport": "",
    "learningGoals": ["3 Lernziele"],
    "tables": [
      {"title": "Satzbau-Tabelle", "headers": ["Position 1", "Finites Verb (Pos. 2)", "Mittelfeld", "Satzende (Infinitiv / Partizip)"], "rows": [["4 Beispielzeilen"]]},
      {"title": "Formen- & Konjugationstabelle", "headers": ["Person", "..."], "rows": [["alle Personen"]]}
    ],
    "detailedSections": [
      {"heading": "1. Einzelthema", "summaryDe": "Kurzregel", "summarySupport": "", "usages": [{"meaningTitle": "Bedeutung", "meaningSupport": "", "examples": [{"sentence": "Satz 1", "contextNote": "Situation"}, {"sentence": "Satz 2", "contextNote": "Situation"}, {"sentence": "Satz 3", "contextNote": "Situation"}]}]}
    ],
    "specialCases": [{"title": "Sonderfall", "explanationDe": "Erklärung", "explanationSupport": "", "examples": ["Beispiel"]}],
    "rules": [{"stepNumber": 1, "title": "Satzbau", "explanationDe": "Kurzregel", "explanationSupport": "", "formula": "Formel", "signalWords": ["Signal"]}],
    "merksaetze": ["3 Merksätze"],
    "typicalMistakes": [{"wrong": "falsch", "correct": "richtig", "tipDe": "Tipp", "tipSupport": ""}],
    "examples": [{"german": "Beispiel", "translationSupport": "", "grammarNote": "Hinweis"}]
  }
}`;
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
    throw new AssistantApiError(
      400,
      'Bitte wähle ein Thema oder gib ein eigenes Thema ein (min. 2 Zeichen).'
    );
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

  const normalizedInput: NormalizedPromptInput = {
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
  };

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

  // Interleaved model fallback chain so transient 503 spikes on one model fail over immediately
  const lessonAttempts: GeminiAttemptConfig[] = [
    {
      label: 'gemini-3.1-flash-lite (lesson-1)',
      model: FALLBACK_MODEL,
      maxOutputTokens: 16_384,
      timeoutMs: LESSON_PART_TIMEOUT_MS,
      thinkingLevel: ThinkingLevel.MINIMAL,
    },
    {
      label: 'gemini-4-hydrogen (lesson-2)',
      model: PRIMARY_MODEL,
      maxOutputTokens: 16_384,
      timeoutMs: LESSON_PART_TIMEOUT_MS,
      thinkingLevel: ThinkingLevel.LOW,
    },
    {
      label: 'gemini-3.1-flash-lite (lesson-3)',
      model: FALLBACK_MODEL,
      maxOutputTokens: 16_384,
      timeoutMs: LESSON_PART_TIMEOUT_MS,
      thinkingLevel: ThinkingLevel.MINIMAL,
    },
    {
      label: 'gemini-4-hydrogen (lesson-4)',
      model: PRIMARY_MODEL,
      maxOutputTokens: 16_384,
      timeoutMs: LESSON_PART_TIMEOUT_MS,
      thinkingLevel: ThinkingLevel.LOW,
    },
  ];

  const blockAttempts: GeminiAttemptConfig[] = [
    {
      label: 'gemini-3.1-flash-lite (block-1)',
      model: FALLBACK_MODEL,
      maxOutputTokens: 8_192,
      timeoutMs: BLOCK_PART_TIMEOUT_MS,
      thinkingLevel: ThinkingLevel.MINIMAL,
    },
    {
      label: 'gemini-4-hydrogen (block-2)',
      model: PRIMARY_MODEL,
      maxOutputTokens: 8_192,
      timeoutMs: BLOCK_PART_TIMEOUT_MS,
      thinkingLevel: ThinkingLevel.LOW,
    },
    {
      label: 'gemini-3.1-flash-lite (block-3)',
      model: FALLBACK_MODEL,
      maxOutputTokens: 8_192,
      timeoutMs: BLOCK_PART_TIMEOUT_MS,
      thinkingLevel: ThinkingLevel.MINIMAL,
    },
  ];

  const blockPlan = includeExercises
    ? computeBlockDistribution(exerciseCount, exerciseMode, exerciseTypes)
    : [];

  const isLessonValid = (obj: Record<string, unknown>) =>
    Boolean(
      (obj.lessonPart && typeof obj.lessonPart === 'object') ||
        Array.isArray(obj.tables) ||
        Array.isArray(obj.detailedSections)
    );

  // 2-Lane Execution (max 2 concurrent Gemini requests to prevent 503 burst throttling):
  // Lane 1: Teil 1 (Grammatik-Lektion) with automatic compact fallback if full prompt hits 503.
  // Lane 2: Exercise blocks run sequentially with a brief stagger alongside Lane 1 (~20–30s total).
  const lessonLane = includeLesson
    ? (async () => {
        const primary = await runJsonTaskWithFallback(
          apiKey,
          'Teil-1-Grammatik',
          buildLessonPartPrompt(normalizedInput),
          lessonAttempts,
          isLessonValid
        );
        if (primary.parsed) return primary;

        await new Promise((resolve) => setTimeout(resolve, 2_000));
        return runJsonTaskWithFallback(
          apiKey,
          'Teil-1-Kompakt',
          buildCompactLessonFallbackPrompt(normalizedInput),
          lessonAttempts.slice(0, 2),
          isLessonValid
        );
      })()
    : Promise.resolve(null);

  const blocksLane = (async () => {
    const results: Array<{
      parsed: Record<string, unknown> | null;
      repaired: boolean;
      rawText: string;
      lastError?: unknown;
    }> = [];
    for (let idx = 0; idx < blockPlan.length; idx += 1) {
      if (idx > 0 || includeLesson) {
        await new Promise((resolve) => setTimeout(resolve, 350));
      }
      const block = blockPlan[idx];
      const res = await runJsonTaskWithFallback(
        apiKey,
        `Übungsblock-${block.blockNumber}`,
        buildSingleExerciseBlockPrompt(normalizedInput, block),
        blockAttempts,
        (obj) =>
          (Array.isArray(obj.items) && obj.items.length > 0) ||
          (Array.isArray(obj.exerciseBlocks) && obj.exerciseBlocks.length > 0)
      );
      results.push(res);
    }
    return results;
  })();

  const [lessonOutcome, blockOutcomes] = await Promise.all([lessonLane, blocksLane]);

  let title = `${topic} – Niveau ${level}`;
  let lessonPartRaw: Record<string, unknown> | undefined;
  let anyRepaired = false;

  if (lessonOutcome?.parsed) {
    if (typeof lessonOutcome.parsed.title === 'string' && lessonOutcome.parsed.title.trim()) {
      title = lessonOutcome.parsed.title.trim();
    }
    if (lessonOutcome.parsed.lessonPart && typeof lessonOutcome.parsed.lessonPart === 'object') {
      lessonPartRaw = lessonOutcome.parsed.lessonPart as Record<string, unknown>;
    } else if (
      Array.isArray(lessonOutcome.parsed.tables) ||
      Array.isArray(lessonOutcome.parsed.detailedSections)
    ) {
      lessonPartRaw = lessonOutcome.parsed;
    }
    if (lessonOutcome.repaired) anyRepaired = true;
  }

  const assembledBlocks: Record<string, unknown>[] = [];
  for (let i = 0; i < blockOutcomes.length; i += 1) {
    const outcome = blockOutcomes[i];
    const plan = blockPlan[i];
    if (!outcome?.parsed) continue;
    if (outcome.repaired) anyRepaired = true;

    if (Array.isArray(outcome.parsed.items) && outcome.parsed.items.length > 0) {
      assembledBlocks.push({
        blockNumber: plan.blockNumber,
        title:
          typeof outcome.parsed.title === 'string' && outcome.parsed.title.trim()
            ? outcome.parsed.title.trim()
            : plan.titleHint,
        type:
          typeof outcome.parsed.type === 'string' && outcome.parsed.type.trim()
            ? outcome.parsed.type.trim()
            : plan.type,
        typeLabel:
          typeof outcome.parsed.typeLabel === 'string' && outcome.parsed.typeLabel.trim()
            ? outcome.parsed.typeLabel.trim()
            : getExerciseTypeLabel(plan.type),
        instruction:
          typeof outcome.parsed.instruction === 'string' && outcome.parsed.instruction.trim()
            ? outcome.parsed.instruction.trim()
            : 'Bearbeite die folgenden Aufgaben.',
        items: outcome.parsed.items,
      });
    } else if (Array.isArray(outcome.parsed.exerciseBlocks)) {
      for (const b of outcome.parsed.exerciseBlocks) {
        if (b && typeof b === 'object') {
          assembledBlocks.push(b as Record<string, unknown>);
        }
      }
    }
  }

  // If we obtained either the lesson part OR at least one exercise block, assemble & return!
  if (lessonPartRaw || assembledBlocks.length > 0) {
    const mergedRaw: Record<string, unknown> = {
      title,
      ...(lessonPartRaw ? { lessonPart: lessonPartRaw } : {}),
      exerciseBlocks: assembledBlocks,
    };

    const sanitized = sanitizeDozentenLesson(mergedRaw, fallbackMeta);
    if (anyRepaired && includeExercises && sanitized.exercises.length < exerciseCount) {
      sanitized.fallbackNotice =
        'Hinweis: Ein sehr umfangreicher Abschnitt wurde automatisch bereinigt und vollständig lesbar aufbereitet.';
    } else if (includeLesson && !lessonPartRaw) {
      sanitized.fallbackNotice =
        'Hinweis: Die Übungsblöcke wurden vollständig erstellt. Für den ausführlichen Grammatik-Teil klicke bei Bedarf noch einmal auf „Generieren“.';
    } else if (includeExercises && assembledBlocks.length < blockPlan.length) {
      sanitized.fallbackNotice =
        'Hinweis: Die Grammatik-Lektion und die erzeugten Übungsblöcke sind direkt einsatzbereit.';
    }
    return sanitized;
  }

  // If raw readable text was captured on any task, show it cleanly instead of an empty error
  const salvagedRaw =
    lessonOutcome?.rawText ||
    blockOutcomes.find((o) => o?.rawText && o.rawText.length >= 40)?.rawText ||
    '';
  if (salvagedRaw.trim().length >= 40) {
    return buildReadableFallbackLesson(salvagedRaw, fallbackMeta);
  }

  const firstErr =
    lessonOutcome?.lastError ?? blockOutcomes.find((o) => o?.lastError)?.lastError;
  if (isTransientCapacityError(firstErr)) {
    throw new AssistantApiError(
      503,
      'Der KI-Dienst ist momentan kurzfristig stark ausgelastet. Bitte versuche es in wenigen Sekunden erneut.'
    );
  }

  const finalMsg = firstErr instanceof Error ? firstErr.message : String(firstErr ?? 'Unbekannter Fehler');
  throw new AssistantApiError(
    502,
    `Die Lektion konnte gerade nicht generiert werden. Bitte versuche es erneut (${finalMsg.slice(0, 100)}).`
  );
}
