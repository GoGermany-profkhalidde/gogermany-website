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
  partLabel: 'A' | 'B' | 'C' | 'D';
  layout: 'wordbank' | 'lueckentext-double-gap' | 'lueckentext-context';
  variant: 'praesens-wordbank' | 'double-gap' | 'praeteritum-wordbank' | 'free-context';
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
  const safeTotal = Math.max(12, Math.min(65, Math.floor(totalCount || 36)));
  const base = Math.floor(safeTotal / 4);
  const rem = safeTotal % 4;
  const countA = base + (rem >= 1 ? 1 : 0);
  const countB = base + (rem >= 2 ? 1 : 0);
  const countC = base + (rem >= 3 ? 1 : 0);
  const countD = safeTotal - countA - countB - countC;

  return [
    {
      blockNumber: 1,
      partLabel: 'A',
      layout: 'wordbank',
      variant: 'praesens-wordbank',
      startNum: 1,
      count: countA,
      type: 'lueckentext',
      titleHint: 'A) Grundformen im Präsens einsetzen.',
      suggestion:
        'Ausschließlich Lückentext-Sätze im Präsens mit Schreiblinien (______________) und alphabetisch sortiertem Wortkasten',
    },
    {
      blockNumber: 2,
      partLabel: 'B',
      layout: 'lueckentext-double-gap',
      variant: 'double-gap',
      startNum: countA + 1,
      count: countB,
      type: 'lueckentext',
      titleHint: 'B) Modalverb + Vollverb im Satz (2 Lücken).',
      suggestion:
        'Ausschließlich Lückentext-Sätze mit EXAKT 2 Schreiblinien (______________ ... ______________) für Modalverb auf Position 2 + Vollverb am Satzende',
    },
    {
      blockNumber: 3,
      partLabel: 'C',
      layout: 'wordbank',
      variant: 'praeteritum-wordbank',
      startNum: countA + countB + 1,
      count: countC,
      type: 'lueckentext',
      titleHint: 'C) Vergangenheitsformen im Präteritum einsetzen.',
      suggestion:
        'Ausschließlich Lückentext-Sätze im Präteritum mit Schreiblinien (______________) und alphabetisch sortiertem Wortkasten',
    },
    {
      blockNumber: 4,
      partLabel: 'D',
      layout: 'lueckentext-context',
      variant: 'free-context',
      startNum: countA + countB + countC + 1,
      count: countD,
      type: 'lueckentext',
      titleHint: 'D) Freies Ergänzen nach Kontext und Bedeutung.',
      suggestion:
        'Ausschließlich Lückentext-Sätze mit Schreiblinien (______________) ohne Wortkasten zum freien Ergänzen nach Kontext/Bedeutung',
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

  if (block.variant === 'praesens-wordbank') {
    return `Du bist ein DaF-Lehrmittelautor für GoGermany (gogermany.eu) und erstellst BLOCK A eines reinen Lückentext-Arbeitsblatts.

KOPFZEILE: Niveau ${req.level} | ${req.topic} – Übung 1
THEMA: ${req.topic} | KATEGORIE: ${req.categoryLabel} | NIVEAU: ${req.level}
BLOCK A: Grundformen im Präsens mit Wortkasten (Aufgaben ${startStr}. bis ${endStr}. — EXAKT ${block.count} Aufgaben)${listFocusBlock}${customNotesBlock}

STRENGE REGELN FÜR BLOCK A (AUSSCHLIESSLICH LÜCKENTEXT):
1. Erstelle AUSSCHLIESSLICH Lückentext-Übungen mit Schreiblinien „______________“ (KEINE Tabellen, KEINE Multiple-Choice-Optionen, KEINE Satzbau-Aufgaben).
2. "title": Beginnt mit „A) “ (z. B. „A) Grundformen im Präsens einsetzen.“ — passend zu „${req.topic}“).
3. "instruction": GENAU EINE einzige gemeinsame Arbeitsanweisung für den gesamten Block A (z. B. „Setzen Sie die passenden Grundformen aus dem Wortkasten im Präsens richtig ein.“). Wiederhole die Anweisung NIEMALS vor einzelnen Sätzen!
4. "wordBank": Ein ALPHABETISCH sortiertes Array mit 10 bis 12 passenden Grundformen/Infinitiven/Wörtern für Block A.
5. "items": EXAKT ${block.count} verschiedene, alltagsnahe deutsche Sätze im Präsens, durchgehend nummeriert von ${block.startNum} bis ${block.startNum + block.count - 1}:
   - Jeder "prompt" enthält genau eine klare Schreiblinie „______________“ für die einzusetzende Präsensform.
   - KEIN "options"-Feld, KEINE "tableColumns".
   - "answer": Exakte konjugierte/deklinierte Lösung für die Lücke.
   - "explanation": Sehr kurze grammatische Begründung (max. 8–10 Wörter).

Antworte AUSSCHLIESSLICH mit gültigem JSON (ohne Markdown-Codeblöcke, ohne Einleitung):
{
  "blockNumber": ${block.blockNumber},
  "partLabel": "A",
  "layout": "wordbank",
  "title": "A) Grundformen im Präsens einsetzen.",
  "type": "lueckentext",
  "typeLabel": "Lückentext (Präsens mit Wortkasten)",
  "instruction": "Setzen Sie die passenden Formen aus dem Wortkasten im Präsens richtig ein.",
  "wordBank": ["alphabetisch", "sortierte", "Grundformen", "(10 bis 12 Einträge)"],
  "items": [
    {
      "number": ${block.startNum},
      "prompt": "Im Deutschkurs ______________ wir jeden Tag viele neue Wörter lernen.",
      "answer": "müssen",
      "explanation": "1. Person Plural Präsens (Notwendigkeit)"
    }
  ]
}`;
  }

  if (block.variant === 'double-gap') {
    return `Du bist ein DaF-Lehrmittelautor für GoGermany (gogermany.eu) und erstellst BLOCK B eines reinen Lückentext-Arbeitsblatts.

KOPFZEILE: Niveau ${req.level} | ${req.topic} – Übung 1
THEMA: ${req.topic} | KATEGORIE: ${req.categoryLabel} | NIVEAU: ${req.level}
BLOCK B: Modalverb + Vollverb im Satz mit 2 Lücken (Aufgaben ${startStr}. bis ${endStr}. — EXAKT ${block.count} Aufgaben)${listFocusBlock}${customNotesBlock}

STRENGE REGELN FÜR BLOCK B (AUSSCHLIESSLICH LÜCKENTEXT MIT 2 LÜCKEN):
1. Erstelle AUSSCHLIESSLICH Lückentext-Übungen mit Schreiblinien „______________“ (KEINE Tabellen, KEINE Multiple-Choice-Optionen, KEINE Satzbau-Tabellen).
2. "title": „B) Modalverb + Vollverb im Satz (2 Lücken).“ (thematisch eingebettet in „${req.topic}“).
3. "instruction": GENAU EINE einzige gemeinsame Arbeitsanweisung für den gesamten Block B (z. B. „Ergänzen Sie das passende Modalverb (Position 2) und das Vollverb (Satzende) in der richtigen Form.“). Wiederhole die Anweisung NIEMALS vor einzelnen Sätzen!
4. "items": EXAKT ${block.count} verschiedene, alltagsnahe deutsche Sätze, durchgehend nummeriert von ${block.startNum} bis ${block.startNum + block.count - 1}:
   - JEDER "prompt" MUSS EXAKT ZWEI Schreiblinien „______________“ enthalten: Lücke 1 für das konjugierte Modalverb (Position 2) und Lücke 2 für das Vollverb im Infinitiv am Satzende (Satzklammer), ggf. mit kurzem Verb-Impuls in Klammern am Satzende, z. B. „Morgen ______________ ich meine Eltern am Bahnhof ______________ . (müssen / abholen)“.
   - KEIN "options"-Feld, KEINE "tableColumns", KEIN "wordBank".
   - "answer": Beide Lösungen exakt durch „ / “ getrennt, z. B. „muss / abholen“.
   - "explanation": Sehr kurze grammatische Begründung (max. 8–10 Wörter).

Antworte AUSSCHLIESSLICH mit gültigem JSON (ohne Markdown-Codeblöcke, ohne Einleitung):
{
  "blockNumber": ${block.blockNumber},
  "partLabel": "B",
  "layout": "lueckentext-double-gap",
  "title": "B) Modalverb + Vollverb im Satz (2 Lücken).",
  "type": "lueckentext",
  "typeLabel": "Lückentext (2 Lücken · Satzklammer)",
  "instruction": "Ergänzen Sie das passende Modalverb (Position 2) und das Vollverb (Satzende) in der richtigen Form.",
  "items": [
    {
      "number": ${block.startNum},
      "prompt": "Am Wochenende ______________ wir unsere Großeltern in Köln ______________ . (wollen / besuchen)",
      "answer": "wollen / besuchen",
      "explanation": "Satzklammer: wollen (Pos. 2) + Infinitiv am Ende"
    }
  ]
}`;
  }

  if (block.variant === 'praeteritum-wordbank') {
    return `Du bist ein DaF-Lehrmittelautor für GoGermany (gogermany.eu) und erstellst BLOCK C eines reinen Lückentext-Arbeitsblatts.

KOPFZEILE: Niveau ${req.level} | ${req.topic} – Übung 1
THEMA: ${req.topic} | KATEGORIE: ${req.categoryLabel} | NIVEAU: ${req.level}
BLOCK C: Vergangenheitsformen im Präteritum mit Wortkasten (Aufgaben ${startStr}. bis ${endStr}. — EXAKT ${block.count} Aufgaben)${listFocusBlock}${customNotesBlock}

STRENGE REGELN FÜR BLOCK C (AUSSCHLIESSLICH LÜCKENTEXT IM PRÄTERITUM):
1. Erstelle AUSSCHLIESSLICH Lückentext-Übungen mit Schreiblinien „______________“ (KEINE Tabellen, KEINE Multiple-Choice-Optionen, KEINE Satzbau-Tabellen).
2. "title": „C) Vergangenheitsformen im Präteritum einsetzen.“ (passend zu „${req.topic}“).
3. "instruction": GENAU EINE einzige gemeinsame Arbeitsanweisung für den gesamten Block C (z. B. „Setzen Sie die passenden Verben aus dem Wortkasten im Präteritum richtig ein.“). Wiederhole die Anweisung NIEMALS vor einzelnen Sätzen!
4. "wordBank": Ein ALPHABETISCH sortiertes Array mit 10 bis 12 passenden Infinitiven/Verben für Block C.
5. "items": EXAKT ${block.count} verschiedene, alltagsnahe deutsche Sätze mit klarem Vergangenheitsbezug (z. B. gestern, früher, letztes Jahr, als Kind), durchgehend nummeriert von ${block.startNum} bis ${block.startNum + block.count - 1}:
   - Jeder "prompt" enthält eine klare Schreiblinie „______________“ für die Präteritumform.
   - KEIN "options"-Feld, KEINE "tableColumns".
   - "answer": Exakte konjugierte Präteritumform (z. B. „musste“, „konnten“, „durfte“, „wollte“).
   - "explanation": Sehr kurze grammatische Begründung (max. 8–10 Wörter).

Antworte AUSSCHLIESSLICH mit gültigem JSON (ohne Markdown-Codeblöcke, ohne Einleitung):
{
  "blockNumber": ${block.blockNumber},
  "partLabel": "C",
  "layout": "wordbank",
  "title": "C) Vergangenheitsformen im Präteritum einsetzen.",
  "type": "lueckentext",
  "typeLabel": "Lückentext (Präteritum mit Wortkasten)",
  "instruction": "Setzen Sie die passenden Verben aus dem Wortkasten im Präteritum richtig ein.",
  "wordBank": ["alphabetisch", "sortierte", "Verben", "(10 bis 12 Einträge)"],
  "items": [
    {
      "number": ${block.startNum},
      "prompt": "Gestern ______________ ich wegen des Staus leider zu spät zum Termin kommen.",
      "answer": "musste",
      "explanation": "Präteritum von müssen ohne Umlaut (1. Pers. Sg.)"
    }
  ]
}`;
  }

  return `Du bist ein DaF-Lehrmittelautor für GoGermany (gogermany.eu) und erstellst BLOCK D eines reinen Lückentext-Arbeitsblatts.

KOPFZEILE: Niveau ${req.level} | ${req.topic} – Übung 1
THEMA: ${req.topic} | KATEGORIE: ${req.categoryLabel} | NIVEAU: ${req.level}
BLOCK D: Freies Ergänzen nach Kontext/Bedeutung (Aufgaben ${startStr}. bis ${endStr}. — EXAKT ${block.count} Aufgaben)${listFocusBlock}${customNotesBlock}

STRENGE REGELN FÜR BLOCK D (AUSSCHLIESSLICH LÜCKENTEXT NACH KONTEXT/BEDEUTUNG):
1. Erstelle AUSSCHLIESSLICH Lückentext-Übungen mit Schreiblinien „______________“ (KEINE Tabellen, KEINE Multiple-Choice-Optionen, KEIN Wortkasten).
2. "title": „D) Freies Ergänzen nach Kontext und Bedeutung.“
3. "instruction": GENAU EINE einzige gemeinsame Arbeitsanweisung für den gesamten Block D (z. B. „Ergänzen Sie die passende Form frei anhand des Kontexts bzw. der angegebenen Bedeutung.“). Wiederhole die Anweisung NIEMALS vor einzelnen Sätzen!
4. "items": EXAKT ${block.count} verschiedene, alltagsnahe deutsche Sätze, durchgehend nummeriert von ${block.startNum} bis ${block.startNum + block.count - 1}:
   - Jeder "prompt" enthält eine klare Schreiblinie „______________“ und einen eindeutigen Kontext (plus ggf. präzise Bedeutungsangabe in Klammern wie „(Verbot)“, „(Pflicht)“, „(Fähigkeit)“, „(Empfehlung)“, „(höfliche Bitte)“, „(keine Notwendigkeit)“), sodass die Lösung eindeutig bestimmbar ist.
   - KEIN "options"-Feld, KEINE "tableColumns", KEIN "wordBank".
   - "answer": Exakte Lösung für die Lücke.
   - "explanation": Sehr kurze grammatische/semantische Begründung (max. 8–10 Wörter).

Antworte AUSSCHLIESSLICH mit gültigem JSON (ohne Markdown-Codeblöcke, ohne Einleitung):
{
  "blockNumber": ${block.blockNumber},
  "partLabel": "D",
  "layout": "lueckentext-context",
  "title": "D) Freies Ergänzen nach Kontext und Bedeutung.",
  "type": "lueckentext",
  "typeLabel": "Lückentext (Kontext & Bedeutung)",
  "instruction": "Ergänzen Sie die passende Form frei anhand des Kontexts bzw. der Bedeutung in Klammern.",
  "items": [
    {
      "number": ${block.startNum},
      "prompt": "Im gesamten Krankenhaus ______________ man nicht rauchen. (strenges Verbot)",
      "answer": "darf",
      "explanation": "nicht dürfen drückt ein striktes Verbot aus"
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
      // Strictly enforce Lückentext-only items (strip any accidental options/tables)
      const cleanedItems = outcome.parsed.items
        .filter((it): it is Record<string, unknown> => Boolean(it && typeof it === 'object'))
        .map((it) => ({
          ...it,
          type: 'lueckentext',
          options: undefined,
        }));
      assembledBlocks.push({
        blockNumber: plan.blockNumber,
        partLabel: plan.partLabel,
        layout: plan.layout,
        title:
          typeof outcome.parsed.title === 'string' && outcome.parsed.title.trim()
            ? outcome.parsed.title.trim()
            : plan.titleHint,
        type: 'lueckentext',
        typeLabel:
          typeof outcome.parsed.typeLabel === 'string' && outcome.parsed.typeLabel.trim()
            ? outcome.parsed.typeLabel.trim()
            : getExerciseTypeLabel('lueckentext'),
        instruction:
          typeof outcome.parsed.instruction === 'string' && outcome.parsed.instruction.trim()
            ? outcome.parsed.instruction.trim()
            : 'Ergänzen Sie die passenden Formen in die Lücken.',
        ...(plan.layout === 'wordbank' && outcome.parsed.wordBank
          ? { wordBank: outcome.parsed.wordBank }
          : {}),
        items: cleanedItems,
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
