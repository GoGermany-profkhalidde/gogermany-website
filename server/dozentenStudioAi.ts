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
  partLabel: 'A' | 'B' | 'C';
  layout: 'wordbank' | 'table-transform' | 'table-build';
  startNum: number;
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
  _exerciseMode: 'mixed' | 'selected',
  _exerciseTypes: DozentenExerciseType[]
): BlockPlanItem[] {
  const safeTotal = Math.max(12, Math.min(65, Math.floor(totalCount || 30)));
  const countA = Math.floor(safeTotal / 3) + (safeTotal % 3 >= 1 ? 1 : 0);
  const countB = Math.floor(safeTotal / 3) + (safeTotal % 3 >= 2 ? 1 : 0);
  const countC = safeTotal - countA - countB;

  return [
    {
      blockNumber: 1,
      partLabel: 'A',
      layout: 'wordbank',
      startNum: 1,
      count: countA,
      type: 'lueckentext',
      titleHint: 'A) Passende Wörter / Formen einsetzen.',
      suggestion:
        'Lückensätze mit klaren Schreiblinien („____________“) und einem alphabetisch sortierten Wortkasten (10–12 Wörter/Infinitive) über den Sätzen',
    },
    {
      blockNumber: 2,
      partLabel: 'B',
      layout: 'table-transform',
      startNum: countA + 1,
      count: countB,
      type: 'umformung',
      titleHint: 'B) Tabellen-Übung: Fragen stellen / Sätze umformen.',
      suggestion:
        'Tabellen-Übung mit Ausgangssatz links, grammatischen Satzglied-Spalten rechts und einer vollständig ausgefüllten ersten Musterzeile (Bsp.)',
    },
    {
      blockNumber: 3,
      partLabel: 'C',
      layout: 'table-build',
      startNum: countA + countB + 1,
      count: countC,
      type: 'satzbau',
      titleHint: 'C) Sätze bauen.',
      suggestion:
        'Tabellen-Übung mit ungeordneten/unflektierten Satzbausteinen getrennt durch „ / “ links, Satzbau-Raster rechts und einer vollständig ausgefüllten ersten Musterzeile (Bsp.)',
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

  const startStr = String(block.startNum).padStart(2, '0');
  const endStr = String(block.startNum + block.count - 1).padStart(2, '0');

  if (block.layout === 'wordbank') {
    return `Du bist ein DaF-Lehrmittelautor für GoGermany (gogermany.eu) und erstellst TEIL A eines druckfertigen Arbeitsblatts exakt im Layout von mein-deutschbuch.de.

KOPFZEILE: Niveau ${req.level} | ${req.topic} – Übung 1
THEMA: ${req.topic} | KATEGORIE: ${req.categoryLabel} | NIVEAU: ${req.level}
TEILÜBUNG: Teil A (Aufgaben ${startStr}. bis ${endStr}. — EXAKT ${block.count} Aufgaben)${listFocusBlock}${customNotesBlock}

STRENGE REGELN FÜR TEIL A (MEIN-DEUTSCHBUCH.DE):
1. "title": Beginnt mit „A) “ + kurzer, themenpassender Titel (z. B. „A) Passende Modalverben und Vollverben einsetzen.“ oder passend zu „${req.topic}“).
2. "instruction": NUR EINE EINZIGE präzise Arbeitsanweisung (z. B. „Setzen Sie die passenden Wörter / Verben in der richtigen Form ein.“). Wiederhole die Arbeitsanweisung NIEMALS vor einzelnen Sätzen!
3. "wordBank": Ein ALPHABETISCH sortiertes Array mit EXAKT 10 bis 12 passenden Wörtern/Infinitiven/Formen, die in den Sätzen eingesetzt werden.
4. "items": EXAKT ${block.count} verschiedene, alltagsnahe deutsche Sätze, durchgehend nummeriert von ${block.startNum} bis ${block.startNum + block.count - 1}.
   - Verwende klare Schreiblinien „____________“ für die Lücken in "prompt".
   - Fülle "answer" mit der exakten Lösung (bei mehreren Lücken mit „ / “ getrennt) und "explanation" mit einer kurzen Begründung (max. 8–10 Wörter).

Antworte AUSSCHLIESSLICH mit gültigem JSON (ohne Markdown-Codeblöcke, ohne Einleitung):
{
  "blockNumber": ${block.blockNumber},
  "partLabel": "A",
  "layout": "wordbank",
  "title": "A) Passende Wörter / Formen einsetzen.",
  "type": "lueckentext",
  "typeLabel": "Lückentext mit Wortkasten",
  "instruction": "Setzen Sie die passenden Wörter in der richtigen Form ein.",
  "wordBank": ["alphabetisch", "sortierte", "Wörter", "(10 bis 12 Einträge)"],
  "items": [
    {
      "number": ${block.startNum},
      "prompt": "Satz mit klarer Schreiblinie ____________ im Alltagskontext.",
      "answer": "richtige Form",
      "explanation": "kurze Begründung"
    }
  ]
}`;
  }

  if (block.layout === 'table-transform') {
    return `Du bist ein DaF-Lehrmittelautor für GoGermany (gogermany.eu) und erstellst TEIL B (Tabellen-Übung) eines druckfertigen Arbeitsblatts exakt im Layout von mein-deutschbuch.de.

KOPFZEILE: Niveau ${req.level} | ${req.topic} – Übung 1
THEMA: ${req.topic} | KATEGORIE: ${req.categoryLabel} | NIVEAU: ${req.level}
TEILÜBUNG: Teil B (Aufgaben ${startStr}. bis ${endStr}. — EXAKT ${block.count} Aufgaben)${listFocusBlock}${customNotesBlock}

STRENGE REGELN FÜR TEIL B (TABELLEN-ÜBUNG IM MEIN-DEUTSCHBUCH.DE-STIL):
1. "title": Beginnt mit „B) “ + kurzer, themenpassender Titel (z. B. „B) Ergänzungsfragen stellen.“ oder „B) Sätze ins Präteritum / Passiv / Konjunktiv II umformen.“ — exakt passend zu „${req.topic}“).
2. "instruction": NUR EINE EINZIGE präzise Arbeitsanweisung für die gesamte Tabelle. Wiederhole die Anweisung NIEMALS in den Zeilen!
3. "tableColumns": Array aus 4 bis 5 Spaltenüberschriften: Spalte 0 = Ausgangsspalte (z. B. „Ausgangssatz“), Spalten 1..n = grammatische Satzglied-Spalten (z. B. ["Ausgangssatz", "W-Frage / Pos. 1", "Verb 1", "Mittelfeld", "Verb 2"]).
4. "exampleRow" (SEHR WICHTIG!): Array mit EXAKT derselben Spaltenanzahl wie "tableColumns" — ein VOLLSTÄNDIG AUSGEFÜLLTES Musterbeispiel („Bsp.“) als allererste Tabellenzeile!
5. "items": EXAKT ${block.count} verschiedene, alltagsnahe Aufgaben, durchgehend nummeriert von ${block.startNum} bis ${block.startNum + block.count - 1}:
   - "prompt": Der vorgegebene Ausgangssatz (linke Spalte).
   - "answer": Der vollständige, korrekt umgeformte Ziel-Satz für das Lösungsblatt.
   - "answerColumns": Array mit den Antwort-Zellen für Spalten 1..n (exakt tableColumns.length - 1 Einträge).
   - "explanation": Sehr kurze grammatische Begründung (max. 8–10 Wörter).

Antworte AUSSCHLIESSLICH mit gültigem JSON (ohne Markdown-Codeblöcke, ohne Einleitung):
{
  "blockNumber": ${block.blockNumber},
  "partLabel": "B",
  "layout": "table-transform",
  "title": "B) Sätze umformen / Fragen stellen.",
  "type": "umformung",
  "typeLabel": "Tabellen-Übung",
  "instruction": "Eine einzige klare Arbeitsanweisung für alle Aufgaben in Teil B.",
  "tableColumns": ["Ausgangssatz", "Pos. 1 / W-Frage", "Verb 1", "Mittelfeld", "Verb 2"],
  "exampleRow": ["Vollständiger Ausgangssatz", "Wann", "fährt", "der Zug nach München", "ab?"],
  "items": [
    {
      "number": ${block.startNum},
      "prompt": "Vorgegebener Ausgangssatz für die linke Spalte.",
      "answer": "Vollständiger umgeformter Satz.",
      "answerColumns": ["Pos. 1", "Verb 1", "Mittelfeld", "Verb 2"],
      "explanation": "kurze Begründung"
    }
  ]
}`;
  }

  return `Du bist ein DaF-Lehrmittelautor für GoGermany (gogermany.eu) und erstellst TEIL C (Sätze bauen — Tabellen-Übung) eines druckfertigen Arbeitsblatts exakt im Layout von mein-deutschbuch.de.

KOPFZEILE: Niveau ${req.level} | ${req.topic} – Übung 1
THEMA: ${req.topic} | KATEGORIE: ${req.categoryLabel} | NIVEAU: ${req.level}
TEILÜBUNG: Teil C (Aufgaben ${startStr}. bis ${endStr}. — EXAKT ${block.count} Aufgaben)${listFocusBlock}${customNotesBlock}

STRENGE REGELN FÜR TEIL C (SÄTZE BAUEN IM MEIN-DEUTSCHBUCH.DE-STIL):
1. "title": „C) Sätze bauen.“
2. "instruction": NUR EINE EINZIGE präzise Arbeitsanweisung (z. B. „Ordnen Sie die Satzglieder. Deklinieren Sie die Artikel. Konjugieren Sie die Verben.“ — passend zu „${req.topic}“).
3. "tableColumns": Array aus 4 bis 5 Spaltenüberschriften: Spalte 0 = „Satzbausteine“, Spalten 1..n = Satzbau-Raster passend zum Thema (z. B. ["Satzbausteine", "Position 1 (Subjekt)", "Verb 1 (Pos. 2)", "Mittelfeld", "Satzende (Verb 2)"]).
4. "exampleRow" (SEHR WICHTIG!): Array mit EXAKT derselben Spaltenanzahl wie "tableColumns" — ein VOLLSTÄNDIG AUSGEFÜLLTES Musterbeispiel („Bsp.“) mit Schrägstrich-Bausteinen links (z. B. „wir / morgen / früh aufstehen / müssen“) und den fertig deklinierten/konjugierten Satzgliedern rechts!
5. "items": EXAKT ${block.count} verschiedene, alltagsnahe Aufgaben, durchgehend nummeriert von ${block.startNum} bis ${block.startNum + block.count - 1}:
   - "prompt": Ungeordnete bzw. unflektierte Satzbausteine getrennt durch „ / “ (z. B. „Der Junge / ein Bleistift / stehlen“ oder „meine Schwester / am Samstag / ein Kuchen / backen / wollen“).
   - "answer": Der vollständige, grammatikalisch korrekte fertige deutsche Satz für das Lösungsblatt.
   - "answerColumns": Array mit den fertig geordneten/flektierten Zellen für Spalten 1..n (exakt tableColumns.length - 1 Einträge).
   - "explanation": Sehr kurze grammatische Begründung (max. 8–10 Wörter).

Antworte AUSSCHLIESSLICH mit gültigem JSON (ohne Markdown-Codeblöcke, ohne Einleitung):
{
  "blockNumber": ${block.blockNumber},
  "partLabel": "C",
  "layout": "table-build",
  "title": "C) Sätze bauen.",
  "type": "satzbau",
  "typeLabel": "Sätze bauen",
  "instruction": "Ordnen Sie die Satzglieder. Deklinieren Sie die Artikel. Konjugieren Sie die Verben.",
  "tableColumns": ["Satzbausteine", "Position 1 (Subjekt)", "Verb 1 (Pos. 2)", "Mittelfeld", "Satzende (Verb 2)"],
  "exampleRow": ["wir / morgen / früh aufstehen / müssen", "Wir", "müssen", "morgen früh", "aufstehen."],
  "items": [
    {
      "number": ${block.startNum},
      "prompt": "Der Junge / ein Bleistift / mitbringen / sollen",
      "answer": "Der Junge soll einen Bleistift mitbringen.",
      "answerColumns": ["Der Junge", "soll", "einen Bleistift", "mitbringen."],
      "explanation": "Akkusativ maskulin + Satzklammer"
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
        partLabel: plan.partLabel,
        layout: plan.layout,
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
        ...(outcome.parsed.wordBank ? { wordBank: outcome.parsed.wordBank } : {}),
        ...(Array.isArray(outcome.parsed.tableColumns)
          ? { tableColumns: outcome.parsed.tableColumns }
          : {}),
        ...(Array.isArray(outcome.parsed.exampleRow)
          ? { exampleRow: outcome.parsed.exampleRow }
          : {}),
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
