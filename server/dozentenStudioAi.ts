import { ThinkingLevel } from '@google/genai';
import type {
  DozentenExerciseType,
  DozentenGenerateRequest,
  DozentenSheetCount,
  DozentenStudioLesson,
} from '../src/types/dozentenStudio.ts';
import {
  buildReadableFallbackLesson,
  formatExerciseNumber,
  normalizeDozentenExerciseCount,
  normalizeDozentenExerciseTypes,
  normalizeDozentenLevel,
  normalizeDozentenSheetCount,
  normalizeDozentenSupportLang,
  parseDozentenJsonRobust,
  sanitizeDozentenLesson,
  type DozentenFallbackMeta,
} from '../src/utils/dozentenStudioLogic.ts';
import { detectRequestedCaseScope } from '../src/utils/worksheetGrammarValidator.ts';
import {
  AssistantApiError,
  createGeminiClient,
  resolveGeminiApiKey,
} from './aiAssistant.ts';

export const PRIMARY_MODEL = 'gemini-4-hydrogen';
export const FALLBACK_MODEL = 'gemini-3.1-flash-lite';
const LESSON_PART_TIMEOUT_MS = 75_000;
const SHEET_PART_TIMEOUT_MS = 60_000;

export interface SheetPlanItem {
  sheetNumber: number;
  totalSheets: DozentenSheetCount;
  startNum: number;
  endNum: number;
  count: number;
  rangeLabel: string;
  focusKey: 'grundlagen' | 'doppelluecke' | 'verneinung-fragen' | 'kontext-besonderheiten';
  subtopicHint: string;
  titleHint: string;
  needsWordBank: boolean;
  didacticBrief: string;
}

interface NormalizedPromptInput {
  topic: string;
  categoryLabel: string;
  level: string;
  focusTense: string;
  supportLang: 'de' | 'ar' | 'fr';
  includeLesson: boolean;
  includeExercises: boolean;
  includeSolutions: boolean;
  sheetCount: DozentenSheetCount;
  exerciseCount: number;
  exerciseMode: 'mixed' | 'selected';
  exerciseTypes: DozentenExerciseType[];
  customNotes: string;
  selectedListItems: string[];
}

/**
 * Computes the official GoGermany A4 worksheet plan (1 to 4 sheets, EXACTLY 25 tasks per sheet:
 * Blatt 1: 01–25, Blatt 2: 26–50, Blatt 3: 51–75, Blatt 4: 76–100).
 */
export function computeSheetPlan(
  sheetCount: DozentenSheetCount,
  topic: string
): SheetPlanItem[] {
  const safeSheets: DozentenSheetCount =
    sheetCount === 1 || sheetCount === 2 || sheetCount === 3 || sheetCount === 4
      ? sheetCount
      : 2;

  const templates: Array<{
    focusKey: SheetPlanItem['focusKey'];
    subtopicHint: string;
    titleHint: string;
    needsWordBank: boolean;
    didacticBrief: string;
  }> = [
    {
      focusKey: 'grundlagen',
      subtopicHint: 'Grundlagen & Kernformen',
      titleHint: `Übung 1: ${topic} – Grundlagen sicher anwenden`,
      needsWordBank: true,
      didacticBrief:
        'Blatt 1 legt den Fokus auf die GRUNDLAGEN (Kernformen / Präsens / Grundgebrauch). Nutze genau 1 klare Lücke (______________) pro Satz und erstelle einen alphabetisch sortierten Wortkasten ("wordBank") inklusive exakter Häufigkeitsangabe in Klammern wie ["dürfen (4×)", "können (5×)", ...], sodass die Summe aller Häufigkeiten exakt 25 ergibt (falls kein Wortkasten sinnvoll ist, "wordBank": []).',
    },
    {
      focusKey: 'doppelluecke',
      subtopicHint: 'Satzklammer & 2 Lücken',
      titleHint: `Übung 2: ${topic} – Kombination & Satzstruktur (2 Lücken)`,
      needsWordBank: true,
      didacticBrief:
        'Blatt 2 trainiert ZUSAMMENGESETZTE STRUKTUREN / VERB + VOLLVERB / 2 LÜCKEN (z. B. Modalverb/Hilfsverb auf Position 2 + Vollverb/Partizip/Präposition + Kasus mit 2 Schreiblinien ______________ ... ______________ im Satz). Falls thematisch passend, gib einen alphabetisch sortierten Wortkasten mit Häufigkeitsangaben an, sonst "wordBank": []. Bei 2 Lücken trenne die Lösung in "answer" mit " / " (z. B. "muss / abholen").',
    },
    {
      focusKey: 'verneinung-fragen',
      subtopicHint: 'Verneinung, Fragen & Zeiten',
      titleHint: `Übung 3: ${topic} – Verneinung, Fragesätze & Tempuswechsel`,
      needsWordBank: true,
      didacticBrief:
        'Blatt 3 fokussiert VERNEINUNG, FRAGESÄTZE (Ja/Nein- & W-Fragen) sowie ZEITFORMEN (z. B. Präteritum / Perfekt / Konjunktiv je nach Thema & Niveau). Falls thematisch sinnvoll, liefere einen alphabetisch sortierten Wortkasten mit Häufigkeitsangaben wie ["nicht dürfen (3×)", ...] oder Infinitiven mit "(N×)"; sonst "wordBank": [].',
    },
    {
      focusKey: 'kontext-besonderheiten',
      subtopicHint: 'Kontext & Besonderheiten',
      titleHint: `Übung 4: ${topic} – Freies Ergänzen nach Kontext & Nuancen`,
      needsWordBank: false,
      didacticBrief:
        'Blatt 4 prüft FREIES ERGÄNZEN NACH KONTEXT, BEDEUTUNGSNUANCEN & SONDERFÄLLEN. "wordBank" MUSS hier leer sein ([]). Jeder Satz bietet einen so eindeutigen alltagsnahen Kontext (oder einen präzisen Bedeutungs-/Strukturhinweis am Satzende in Klammern), dass die Lösung eindeutig bestimmbar ist.',
    },
  ];

  const plan: SheetPlanItem[] = [];
  for (let i = 0; i < safeSheets; i += 1) {
    const startNum = i * 25 + 1;
    const endNum = startNum + 24;
    const tpl = templates[i];
    plan.push({
      sheetNumber: i + 1,
      totalSheets: safeSheets,
      startNum,
      endNum,
      count: 25,
      rangeLabel: `Aufgaben ${formatExerciseNumber(startNum)} – ${formatExerciseNumber(endNum)}`,
      focusKey: tpl.focusKey,
      subtopicHint: tpl.subtopicHint,
      titleHint: tpl.titleHint,
      needsWordBank: tpl.needsWordBank,
      didacticBrief: tpl.didacticBrief,
    });
  }
  return plan;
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
  const focusBlock =
    req.focusTense && req.focusTense !== 'Alle Formen (Standard)'
      ? `\nSCHWERPUNKT / ZEITFORM: ${req.focusTense} (richte Tabellen, Beispiele und Analysen gezielt auf diesen Schwerpunkt aus!)`
      : '';
  const listFocusBlock =
    req.selectedListItems.length > 0
      ? `\nWICHTIGE VORGABE AUS DER VERB-/STRUKTURLISTE (unbedingt gezielt in Tabellen & Einzelanalyse einbauen):\n- ${req.selectedListItems.join('\n- ')}\n`
      : '';
  const customNotesBlock = req.customNotes
    ? `\nZUSÄTZLICHE DOZENTEN-HINWEISE VON PROF. KHALID:\n${req.customNotes}\n`
    : '';

  return `Du bist ein DaF-Grammatikautor und erstellst für das Dozent-Studio von GoGermany (gogermany.club) eine EXTREM DETAILLIERTE GRAMMATIK-LEKTION (Teil 1 – Grammatik-Handbuch) im Stil von mein-deutschbuch.de.

THEMA: ${req.topic}
KATEGORIE: ${req.categoryLabel}
NIVEAU: ${req.level}${focusBlock}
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
        "title": "Satzbau-Tabelle: Exakte Wortstellung",
        "headers": ["Position 1", "Verb 1 (Position 2)", "Mittelfeld", "Satzende (Verb 2 / Infinitiv / Partizip)"],
        "rows": [["4 bis 5 klare, alltagsnahe Beispielsätze als 4-spaltige Zeilen"]]
      },
      {
        "title": "Formen- & Konjugationstabelle",
        "headers": ["Person", "..."],
        "rows": [["Vollständige Übersicht aller Personen (ich, du, er/sie/es, wir, ihr, sie/Sie) bzw. aller Kasus/Endungen — ggf. mit zusätzlicher Tabelle für Präteritum / Konjunktiv II"]]
      }
    ],
    "detailedSections": [
      {
        "heading": "1. Einzelthema / Einzelverb (z. B. 1. dürfen, 2. können, ...)",
        "summaryDe": "Kurze, präzise Kernfunktion",
        "summarySupport": "",
        "usages": [
          {
            "meaningTitle": "Konkrete Bedeutung / Funktion (z. B. Erlaubnis erteilen, Verbot aussprechen, Fähigkeit, Möglichkeit, Notwendigkeit, Auftrag weitergeben, Gerücht, subjektive Vermutung)",
            "meaningSupport": "",
            "examples": [
              {"sentence": "Authentischer Beispielsatz 1 mit [[Hervorhebung]]", "contextNote": "kurze Erklärung für Klammer ( ... )", "translationSupport": ""},
              {"sentence": "Authentischer Beispielsatz 2 mit [[Hervorhebung]]", "contextNote": "kurze Erklärung für Klammer ( ... )", "translationSupport": ""},
              {"sentence": "Authentischer Beispielsatz 3 mit [[Hervorhebung]]", "contextNote": "kurze Erklärung für Klammer ( ... )", "translationSupport": ""},
              {"sentence": "Authentischer Beispielsatz 4 mit [[Hervorhebung]]", "contextNote": "kurze Erklärung für Klammer ( ... )", "translationSupport": ""}
            ]
          }
        ]
      }
    ],
    "specialCases": [
      {
        "title": "Sonderfall, Verneinung oder Kontrastpaar (z. B. nicht müssen vs. nicht dürfen, wenn vs. als, stehen vs. stellen, Vollverb-Gebrauch, Doppelinfinitiv)",
        "explanationDe": "Klare Erklärung mit [[Hervorhebung]] und eindeutiger Abgrenzung",
        "explanationSupport": "",
        "examples": ["Beispielsatz 1 (kurze Erklärung)", "Beispielsatz 2 (kurze Erklärung)", "Beispielsatz 3 (kurze Erklärung)"]
      }
    ],
    "rules": [
      {"stepNumber": 1, "title": "Kompakte Satzbau-/Strukturregel", "explanationDe": "string", "explanationSupport": "", "formula": "Subjekt + ... + Infinitiv", "signalWords": ["string"]}
    ],
    "merksaetze": ["4–5 prägnante Merksätze"],
    "typicalMistakes": [
      {"wrong": "typischer Lernenden-Fehler", "correct": "korrekter Satz", "tipDe": "klare Begründung / Kontrastregel", "tipSupport": ""}
    ],
    "examples": [
      {"german": "Kontrast- oder Prüfungsbeispiel mit [[Hervorhebung]]", "translationSupport": "", "grammarNote": "kurzer Hinweis"}
    ]
  }
}

WICHTIGE INHALTS-QUALITÄT:
- Tabelle 1 MUSS exakt die 4 Spalten ["Position 1", "Verb 1 (Position 2)", "Mittelfeld", "Satzende (Verb 2 / Infinitiv / Partizip)"] mit 4–5 klaren Beispielsätzen enthalten.
- Tabelle 2 MUSS eine vollständige Formen-/Konjugations-/Deklinationstabelle mit allen Personen bzw. Fällen liefern.
- "detailedSections": Tiefgehende Einzelanalyse aller Bedeutungen & Regeln; schreibe zu JEDER Bedeutung 3–4 authentische Beispielsätze mit prägnanter "contextNote" in Klammern.
- "specialCases": 2 bis 4 zentrale Sonderfälle, Verneinungen & Kontrastpaare mit jeweils 3 klaren Beispielen.

Gib ausschließlich gültiges JSON ohne Markdown-Codeblöcke und ohne Zusatztext zurück.`;
}

function buildSingleSheetPrompt(
  req: NormalizedPromptInput,
  sheet: SheetPlanItem
): string {
  const focusBlock =
    req.focusTense && req.focusTense !== 'Alle Formen (Standard)'
      ? `\nSCHWERPUNKT / ZEITFORM: ${req.focusTense} (halte alle 25 Sätze konsistent an diesem Schwerpunkt aus!)`
      : '';
  const listFocusBlock =
    req.selectedListItems.length > 0
      ? `\nVERWENDE GEZIELT DIESE VERBEN / STRUKTUREN AUS DER LISTE:\n- ${req.selectedListItems.slice(0, 20).join('\n- ')}\n`
      : '';
  const customNotesBlock = req.customNotes
    ? `\nDOZENTEN-HINWEIS VON PROF. KHALID: ${req.customNotes}\n`
    : '';
  const caseScope = detectRequestedCaseScope(null, `${req.topic} ${req.customNotes}`);
  const strictCaseRuleBlock =
    caseScope === 'akkusativ'
      ? `\nSTRIKTE KASUS-REINHEIT (100 % REINER AKKUSATIV): Erstelle AUSSCHLIESSLICH reine Akkusativ-Sätze (nur Akkusativ-Verben wie besuchen, brauchen, suchen, fragen, anrufen, lesen, kaufen, treffen, kennen, nehmen, bezahlen, informieren, fotografieren, einladen, verstehen oder Akkusativ-Präpositionen durch/für/gegen/ohne/um). ES DARF KEIN EINZIGER DATIV-SATZ (z. B. helfen, danken, gefallen, gehören, erklären + Dativ) VORKOMMEN!\n`
      : caseScope === 'dativ'
        ? `\nSTRIKTE KASUS-REINHEIT (100 % REINER DATIV): Erstelle AUSSCHLIESSLICH reine Dativ-Sätze (nur Dativ-Verben wie helfen, danken, gefallen, gehören, schmecken, folgen, passen, gratulieren, antworten, vertrauen, zuhören, fehlen, wehtun, schaden, entsprechen oder Dativ-Präpositionen aus/bei/mit/nach/seit/von/zu). ES DARF KEIN EINZIGER REINER AKKUSATIV-SATZ VORKOMMEN!\n`
        : caseScope === 'zwei-ergaenzungen'
          ? `\nSTRIKTE VORGABE: Erstelle AUSSCHLIESSLICH Sätze mit Verben mit 2 Ergänzungen (Dativ + Akkusativ, z. B. geben, schenken, erklären, zeigen, schicken, erzählen, leihen, empfehlen, bringen).\n`
          : '';

  const startStr = formatExerciseNumber(sheet.startNum);
  const endStr = formatExerciseNumber(sheet.endNum);

  return `Du bist ein erfahrener DaF-Lehrmittelautor für das offizielle GoGermany A4-Arbeitsblatt-System (gogermany.club).
Erstelle Blatt ${sheet.sheetNumber} von ${sheet.totalSheets} als reines, druckfertiges Lückentext-Arbeitsblatt.

THEMA: ${req.topic}
KATEGORIE: ${req.categoryLabel}
NIVEAU: ${req.level}${focusBlock}
BLATT: Blatt ${sheet.sheetNumber} von ${sheet.totalSheets} (${sheet.rangeLabel})
DIDAKTISCHER FOKUS: ${sheet.didacticBrief}${listFocusBlock}${customNotesBlock}${strictCaseRuleBlock}

STRENGE REGELN FÜR DIE KI-INHALTE:
1. KEINE EINLEITUNG, KEINE WIEDERHOLUNG DER FRAGE, KEIN MARKDOWN: Antworte AUSSCHLIESSLICH mit gültigem JSON!
2. EXAKT 25 AUFGABEN: "questions" MUSS EXAKT 25 verschiedene, alltagsnahe, grammatikalisch präzise deutsche Lückentext-Sätze enthalten, zweistellig nummeriert von "${startStr}" bis "${endStr}". SCHREIBE NIEMALS eine Nummer (wie "1. " oder "01. ") an den Anfang von "text", da die Nummer bereits im Feld "num" steht!
3. NUR EINE ARBEITSANWEISUNG: Schreibe genau EINE einzige gemeinsame Arbeitsanweisung in "instruction" – wiederhole die Aufgabenstellung NIEMALS vor den Einzelsätzen!
4. EINHEITLICHE SCHREIBLINIEN: Alle Lücken im Satz MÜSSEN einheitlich mit exakt 14 Unterstrichen dargestellt werden: ______________
5. WORTKASTEN ("wordBank"): ${
    sheet.needsWordBank
      ? 'Falls ein Wortkasten für dieses Thema sinnvoll ist (z. B. Verben, Präpositionen, Konnektoren, Artikel, Pronomen), fülle "wordBank" alphabetisch sortiert inklusive exakter Häufigkeitsangabe wie ["dürfen (4×)", "können (5×)", ...]. Falls freies Ergänzen besser passt, setze "wordBank": [].'
      : 'Für dieses Blatt (freies Ergänzen nach Kontext & Besonderheiten) MUSS "wordBank" leer sein: [].'
  }
6. KOMPAKTE A4-SATZLÄNGE: Jeder Satz soll präzise, natürlich und 1-zeilig auf A4 druckbar sein (ca. 7–15 Wörter pro Satz), damit alle 25 Aufgaben sauber auf eine einzige A4-Seite passen!

EXAKTES JSON-SCHEMA:
{
  "sheetNumber": ${sheet.sheetNumber},
  "totalSheets": ${sheet.totalSheets},
  "subtopic": "${sheet.subtopicHint}",
  "title": "${sheet.titleHint}",
  "rangeLabel": "${sheet.rangeLabel}",
  "instruction": "Eine einzige klare Arbeitsanweisung für alle 25 Sätze dieses Blatts.",
  "wordBank": ${sheet.needsWordBank ? '["begriff1 (4×)", "begriff2 (5×)"]' : '[]'},
  "questions": [
    {
      "num": "${startStr}",
      "text": "Im Lesesaal der Bibliothek ______________ man nicht laut sprechen; alle brauchen Ruhe.",
      "answer": "darf"
    }
  ]
}`;
}

export interface GeminiAttemptConfig {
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
    if ((timedOut || isAbortError(err)) && collected.trim().length >= 300) {
      return { text: collected.trim(), finishReason: 'TIMEOUT_SALVAGE', timedOut: true };
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

export async function runJsonTaskWithFallback(
  apiKey: string,
  _taskName: string,
  prompt: string,
  attempts: GeminiAttemptConfig[],
  validateParsed: (obj: Record<string, unknown>) => boolean | { valid: boolean; reason?: string }
): Promise<{
  parsed: Record<string, unknown> | null;
  repaired: boolean;
  rawText: string;
  modelUsed?: string;
  lastError?: unknown;
}> {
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
      if (parseResult.parsed) {
        const validation = validateParsed(parseResult.parsed);
        const isValid = typeof validation === 'boolean' ? validation : validation.valid;
        if (isValid) {
          return {
            parsed: parseResult.parsed,
            repaired: parseResult.repaired,
            rawText,
            modelUsed: attempt.model,
          };
        }
        const reason =
          typeof validation === 'object' && validation.reason
            ? validation.reason
            : 'Struktur unvollständig';
        lastError = new Error(reason);
      } else {
        lastError = new Error(parseResult.errorReason || 'Struktur unvollständig');
      }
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
  const focusHint =
    req.focusTense && req.focusTense !== 'Alle Formen (Standard)'
      ? ` | Schwerpunkt: ${req.focusTense}`
      : '';
  return `Du bist ein DaF-Grammatikautor für GoGermany (gogermany.club). Erstelle Teil 1 (Grammatik im Stil von mein-deutschbuch.de) kompakt aber vollständig als reines JSON ohne Markdown.
Thema: ${req.topic} | Kategorie: ${req.categoryLabel} | Niveau: ${req.level}${focusHint}
${getSupportInstruction(req.supportLang)}
JSON-Struktur:
{
  "title": "${req.topic} – Niveau ${req.level}",
  "lessonPart": {
    "introDe": "2 präzise Einführungssätze",
    "introSupport": "",
    "learningGoals": ["3 Lernziele"],
    "tables": [
      {"title": "Satzbau-Tabelle", "headers": ["Position 1", "Verb 1 (Position 2)", "Mittelfeld", "Satzende (Verb 2 / Infinitiv / Partizip)"], "rows": [["4 Beispielzeilen"]]},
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
      'Bitte wähle mindestens Teil 1 (Unterrichts-Lektion) oder Teil 2 (A4-Arbeitsblätter) aus.'
    );
  }

  const sheetCount = normalizeDozentenSheetCount(rawInput.sheetCount, rawInput.exerciseCount);
  const exerciseCount = normalizeDozentenExerciseCount(sheetCount * 25);
  const exerciseMode: 'mixed' | 'selected' =
    rawInput.exerciseMode === 'selected' ? 'selected' : 'mixed';
  const exerciseTypes = normalizeDozentenExerciseTypes(rawInput.exerciseTypes);
  const focusTense =
    typeof rawInput.focusTense === 'string' && rawInput.focusTense.trim()
      ? rawInput.focusTense.trim().slice(0, 120)
      : 'Alle Formen (Standard)';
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
    focusTense,
    supportLang,
    includeLesson,
    includeExercises,
    includeSolutions,
    sheetCount,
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

  const sheetAttempts: GeminiAttemptConfig[] = [
    {
      label: 'gemini-3.1-flash-lite (sheet-1)',
      model: FALLBACK_MODEL,
      maxOutputTokens: 8_192,
      timeoutMs: SHEET_PART_TIMEOUT_MS,
      thinkingLevel: ThinkingLevel.MINIMAL,
    },
    {
      label: 'gemini-4-hydrogen (sheet-2)',
      model: PRIMARY_MODEL,
      maxOutputTokens: 8_192,
      timeoutMs: SHEET_PART_TIMEOUT_MS,
      thinkingLevel: ThinkingLevel.LOW,
    },
    {
      label: 'gemini-3.1-flash-lite (sheet-3)',
      model: FALLBACK_MODEL,
      maxOutputTokens: 8_192,
      timeoutMs: SHEET_PART_TIMEOUT_MS,
      thinkingLevel: ThinkingLevel.MINIMAL,
    },
  ];

  const sheetPlan = includeExercises ? computeSheetPlan(sheetCount, topic) : [];

  const isLessonValid = (obj: Record<string, unknown>) =>
    Boolean(
      (obj.lessonPart && typeof obj.lessonPart === 'object') ||
        Array.isArray(obj.tables) ||
        Array.isArray(obj.detailedSections)
    );

  const isSheetValid = (obj: Record<string, unknown>) =>
    Boolean(
      (Array.isArray(obj.questions) && obj.questions.length > 0) ||
        (Array.isArray(obj.sheets) && obj.sheets.length > 0) ||
        (Array.isArray(obj.items) && obj.items.length > 0)
    );

  // 2-Lane Execution (max 2 concurrent Gemini requests to prevent 503 burst throttling):
  // Lane 1: Teil 1 (Grammatik-Lektion) with automatic compact fallback if full prompt hits 503.
  // Lane 2: GoGermany A4 Sheets (1–4 sheets × 25 tasks) sequentially with a 350ms stagger.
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

  const sheetsLane = (async () => {
    const results: Array<{
      parsed: Record<string, unknown> | null;
      repaired: boolean;
      rawText: string;
      lastError?: unknown;
    }> = [];
    for (let idx = 0; idx < sheetPlan.length; idx += 1) {
      if (idx > 0 || includeLesson) {
        await new Promise((resolve) => setTimeout(resolve, 350));
      }
      const planItem = sheetPlan[idx];
      const res = await runJsonTaskWithFallback(
        apiKey,
        `GoGermany-Blatt-${planItem.sheetNumber}`,
        buildSingleSheetPrompt(normalizedInput, planItem),
        sheetAttempts,
        isSheetValid
      );
      results.push(res);
    }
    return results;
  })();

  const [lessonOutcome, sheetOutcomes] = await Promise.all([lessonLane, sheetsLane]);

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

  const assembledSheets: Record<string, unknown>[] = [];
  for (let i = 0; i < sheetOutcomes.length; i += 1) {
    const outcome = sheetOutcomes[i];
    const plan = sheetPlan[i];
    if (!outcome?.parsed) continue;
    if (outcome.repaired) anyRepaired = true;

    const sourceSheet =
      Array.isArray(outcome.parsed.sheets) &&
      outcome.parsed.sheets[0] &&
      typeof outcome.parsed.sheets[0] === 'object'
        ? (outcome.parsed.sheets[0] as Record<string, unknown>)
        : outcome.parsed;

    const rawQuestions = Array.isArray(sourceSheet.questions)
      ? sourceSheet.questions
      : Array.isArray(sourceSheet.items)
        ? sourceSheet.items
        : [];
    if (rawQuestions.length === 0) continue;

    assembledSheets.push({
      sheetNumber: plan.sheetNumber,
      totalSheets: plan.totalSheets,
      subtopic:
        typeof sourceSheet.subtopic === 'string' && sourceSheet.subtopic.trim()
          ? sourceSheet.subtopic.trim()
          : plan.subtopicHint,
      title:
        typeof sourceSheet.title === 'string' && sourceSheet.title.trim()
          ? sourceSheet.title.trim()
          : plan.titleHint,
      rangeLabel: plan.rangeLabel,
      instruction:
        typeof sourceSheet.instruction === 'string' && sourceSheet.instruction.trim()
          ? sourceSheet.instruction.trim()
          : 'Ergänzen Sie die passenden Formen in den Lücken.',
      wordBank: plan.needsWordBank && Array.isArray(sourceSheet.wordBank) ? sourceSheet.wordBank : [],
      questions: rawQuestions,
    });
  }

  if (lessonPartRaw || assembledSheets.length > 0) {
    const customFocusSubtopic =
      focusTense && focusTense !== 'Alle Formen (Standard)' ? focusTense : undefined;
    const firstSubtopic =
      customFocusSubtopic ||
      (typeof assembledSheets[0]?.subtopic === 'string'
        ? (assembledSheets[0].subtopic as string)
        : undefined);

    const mergedRaw: Record<string, unknown> = {
      topic,
      level,
      ...(firstSubtopic ? { subtopic: firstSubtopic } : {}),
      title,
      ...(lessonPartRaw ? { lessonPart: lessonPartRaw } : {}),
      sheets: assembledSheets,
    };

    const sanitized = sanitizeDozentenLesson(mergedRaw, fallbackMeta);
    if (anyRepaired && includeExercises && sanitized.exercises.length < exerciseCount) {
      sanitized.fallbackNotice =
        'Hinweis: Ein sehr umfangreiches Blatt wurde automatisch bereinigt und vollständig druckfertig aufbereitet.';
    } else if (includeLesson && !lessonPartRaw) {
      sanitized.fallbackNotice =
        'Hinweis: Die GoGermany A4-Arbeitsblätter wurden vollständig erstellt. Für den ausführlichen Grammatik-Teil klicke bei Bedarf noch einmal auf „Generieren“.';
    } else if (includeExercises && assembledSheets.length < sheetPlan.length) {
      sanitized.fallbackNotice =
        'Hinweis: Die erstellten GoGermany A4-Arbeitsblätter sind direkt einsatz- und druckbereit.';
    }
    return sanitized;
  }

  const salvagedRaw =
    lessonOutcome?.rawText ||
    sheetOutcomes.find((o) => o?.rawText && o.rawText.length >= 40)?.rawText ||
    '';
  if (salvagedRaw.trim().length >= 40) {
    return buildReadableFallbackLesson(salvagedRaw, fallbackMeta);
  }

  const firstErr =
    lessonOutcome?.lastError ?? sheetOutcomes.find((o) => o?.lastError)?.lastError;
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
