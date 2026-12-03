import { ThinkingLevel } from '@google/genai';
import type {
  DozentenExamChunkRequest,
  DozentenExamGenerateRequest,
  DozentenExamPaper,
  ExamGenerationChunkPart,
  ExamInstitute,
  ExamOfficialSpec,
} from '../src/types/dozentenExam.ts';
import type { DozentenLevel } from '../src/types/dozentenStudio.ts';
import {
  getOfficialExamSpec,
  normalizeExamInstitute,
  sanitizeDozentenExamPaper,
} from '../src/utils/dozentenExamLogic.ts';
import {
  normalizeDozentenLevel,
  parseDozentenJsonRobust,
} from '../src/utils/dozentenStudioLogic.ts';
import {
  AssistantApiError,
  createGeminiClient,
  resolveGeminiApiKey,
} from './aiAssistant.ts';

// Primary fast JSON model requested for low-latency chunked exam generation
const PRIMARY_MODEL = 'gemini-2.5-flash';
const FALLBACK_MODEL_1 = 'gemini-4-hydrogen';
const FALLBACK_MODEL_2 = 'gemini-3.1-flash-lite';
const CHUNK_TIMEOUT_MS = 38_000;

interface AttemptCfg {
  label: string;
  model: string;
  thinkingLevel?: ThinkingLevel;
  timeoutMs: number;
}

function getErrorMessage(err: unknown): string {
  return err instanceof Error ? err.message : String(err ?? '');
}

function isInvalidKeyError(err: unknown): boolean {
  const msg = getErrorMessage(err);
  return /API_KEY_INVALID|API key not valid|PERMISSION_DENIED|\b401\b|\b403\b|invalid api key/i.test(
    msg
  );
}

function isRateLimitError(err: unknown): boolean {
  const msg = getErrorMessage(err);
  return /\b429\b|RESOURCE_EXHAUSTED|quota|rate limit/i.test(msg);
}

function isTransientError(err: unknown): boolean {
  const msg = getErrorMessage(err);
  return /\b503\b|\b429\b|\b502\b|\b504\b|UNAVAILABLE|high demand|RESOURCE_EXHAUSTED|overloaded|try again|fetch failed|ECONNRESET|ETIMEDOUT|socket hang up/i.test(
    msg
  );
}

function isModelNotFoundError(err: unknown): boolean {
  const msg = getErrorMessage(err);
  return /\b404\b|NOT_FOUND|is not found|not supported for generateContent/i.test(msg);
}

function isAbortError(err: unknown): boolean {
  if (err instanceof Error && err.name === 'AbortError') return true;
  const msg = getErrorMessage(err);
  return /aborted|timeout|timed out/i.test(msg);
}

function classifyGeminiFailure(err: unknown, partLabel: string): AssistantApiError {
  if (err instanceof AssistantApiError) return err;
  if (isInvalidKeyError(err)) {
    return new AssistantApiError(
      401,
      'Der auf dem Server hinterlegte Gemini-API-Schlüssel ist ungültig oder hat keine Berechtigung. Bitte prüfe GEMINI_API_KEY in den Server-Einstellungen (Settings > Secrets).',
      'INVALID_API_KEY'
    );
  }
  if (isRateLimitError(err)) {
    return new AssistantApiError(
      429,
      `Das Gemini-API-Kontingent wurde bei ${partLabel} kurzzeitig überschritten (429). Bitte warte wenige Sekunden und starte erneut.`,
      'RATE_LIMITED'
    );
  }
  if (isTransientError(err)) {
    return new AssistantApiError(
      503,
      `Die Gemini-API war bei ${partLabel} kurzzeitig überlastet (503). Bitte versuche es in wenigen Sekunden erneut.`,
      'UPSTREAM_OVERLOADED'
    );
  }
  if (isAbortError(err)) {
    return new AssistantApiError(
      504,
      `Zeitüberschreitung (Timeout) bei ${partLabel}. Bitte versuche es erneut.`,
      'TIMEOUT'
    );
  }
  const snippet = getErrorMessage(err).slice(0, 140);
  return new AssistantApiError(
    502,
    `Fehler bei der KI-Generierung (${partLabel}): ${snippet || 'Unbekannter Serverfehler'}.`,
    'UPSTREAM_ERROR'
  );
}

async function callGeminiJsonChunk(
  apiKey: string,
  attempt: AttemptCfg,
  prompt: string
): Promise<string> {
  const ai = createGeminiClient(apiKey);
  const controller = new AbortController();
  let timedOut = false;
  const timer = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, attempt.timeoutMs);

  try {
    // Only Gemini 3/4 models accept thinkingConfig.thinkingLevel; never pass it to gemini-2.5-flash
    const config: Record<string, unknown> = {
      responseMimeType: 'application/json',
      abortSignal: controller.signal,
    };
    if (attempt.thinkingLevel) {
      config.thinkingConfig = { thinkingLevel: attempt.thinkingLevel };
    }

    const response = await ai.models.generateContent({
      model: attempt.model,
      contents: prompt,
      config,
    });

    const text = typeof response.text === 'string' ? response.text.trim() : '';
    if (!text) {
      throw new Error('Leere Modellantwort');
    }
    return text;
  } catch (err) {
    if (timedOut) {
      throw new Error(`Timeout nach ${Math.round(attempt.timeoutMs / 1000)}s (${attempt.model})`);
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

async function runChunkWithFallback(
  apiKey: string,
  prompt: string,
  partLabel: string,
  validate: (obj: Record<string, unknown>) => boolean
): Promise<{ parsed: Record<string, unknown>; modelUsed: string }> {
  const attempts: AttemptCfg[] = [
    {
      label: 'gemini-2.5-flash-1',
      model: PRIMARY_MODEL,
      timeoutMs: CHUNK_TIMEOUT_MS,
    },
    {
      label: 'gemini-2.5-flash-retry',
      model: PRIMARY_MODEL,
      timeoutMs: CHUNK_TIMEOUT_MS,
    },
    {
      label: 'gemini-4-hydrogen-fallback',
      model: FALLBACK_MODEL_1,
      thinkingLevel: ThinkingLevel.LOW,
      timeoutMs: CHUNK_TIMEOUT_MS,
    },
    {
      label: 'gemini-3.1-flash-lite-fallback',
      model: FALLBACK_MODEL_2,
      thinkingLevel: ThinkingLevel.MINIMAL,
      timeoutMs: CHUNK_TIMEOUT_MS,
    },
  ];

  let lastError: unknown;
  let skipPrimary = false;

  for (let i = 0; i < attempts.length; i += 1) {
    const attempt = attempts[i];
    if (skipPrimary && attempt.model === PRIMARY_MODEL) {
      continue;
    }

    try {
      const rawText = await callGeminiJsonChunk(apiKey, attempt, prompt);
      const res = parseDozentenJsonRobust(rawText);
      if (res.parsed && validate(res.parsed)) {
        return { parsed: res.parsed, modelUsed: attempt.model };
      }
      lastError = new Error(res.errorReason || 'JSON-Prüfungsstruktur unvollständig');
    } catch (err) {
      lastError = err;
      // Immediately surface invalid API key without wasting retries
      if (isInvalidKeyError(err)) {
        throw classifyGeminiFailure(err, partLabel);
      }
      // If primary model returns 404/unsupported, skip duplicate primary retry and jump straight to fallback
      if (attempt.model === PRIMARY_MODEL && isModelNotFoundError(err)) {
        skipPrimary = true;
        continue;
      }
      if (i < attempts.length - 1) {
        const delay = isTransientError(err) ? 900 * (i + 1) : 450;
        await new Promise((r) => setTimeout(r, delay));
      }
    }
  }

  throw classifyGeminiFailure(lastError, partLabel);
}

/**
 * SCHRITT 1/3: Nur Teil 1 (Leseverstehen: Teil 1 Global, Teil 2 Detail, Teil 3 Selektiv)
 */
function buildStep1ReadingPrompt(
  institute: ExamInstitute,
  level: DozentenLevel,
  topic: string,
  spec: ExamOfficialSpec
): string {
  return `Du bist ein offizieller DaF-Prüfungsautor (${institute}) für das Dozent-Studio von GoGermany (gogermany.eu).
Erstelle OHNE EINLEITUNG ausschließlich Teil 1 (LESEVERSTEHEN) eines prüfungsechten Modelltests im exakten Format von ${spec.examFullName}.

PRÜFUNGSINSTITUT: ${institute}
NIVEAU: ${level} (${spec.examFullName})
THEMA / TITEL: ${topic}

STRENGE ANFORDERUNGEN:
1. Antworte AUSSCHLIESSLICH mit gültigem JSON ohne Markdown-Codeblöcke und ohne Einleitung.
2. Sprachniveau exakt passend zu GER ${level} (authentisches, natürliches Deutsch).
3. LESEVERSTEHEN:
   - teil1 (Globalverstehen, Aufgaben 01–05): EXAKT 10 Überschriften (keys "a" bis "j", 5 passend + 5 plausible Ablenker) und EXAKT 5 kurze Sachtexte/Meldungen (number 1–5, je ca. 55–80 Wörter) mit eindeutigem "correctHeadline" ("a"–"j", keine Doppelbelegung).
   - teil2 (Detailverstehen, Aufgaben 06–10): Ein realistischer Zeitungs-/Magazinartikel in 4 Absätzen (${spec.articleWordRange}, authentisch für Niveau ${level}) + EXAKT 5 präzise Multiple-Choice-Fragen (number 6–10) mit Optionen a, b, c und eindeutigem "correctKey" ("a"|"b"|"c").
   - teil3 (Selektives Verstehen, Aufgaben 11–20): EXAKT 12 kurze realistische Anzeigen/Hinweise (keys "a" bis "l" mit "title" und prägnantem "text") + EXAKT 10 Situationen (number 11–20), davon passen 8 eindeutig zu je einer Anzeige ("a"–"l") und genau 2 Situationen haben "correctAd": "x" (keine passende Anzeige).

EXAKTES JSON-SCHEMA:
{
  "title": "${spec.examFullName} – Modelltest: ${topic}",
  "leseverstehen": {
    "teil1": {
      "title": "Leseverstehen Teil 1 – Globalverstehen",
      "instruction": "Lesen Sie zuerst die zehn Überschriften (a–j). Lesen Sie dann die fünf Texte (1–5) und entscheiden Sie, welche Überschrift am besten zu welchem Text passt.",
      "headlines": [{"key": "a", "text": "..."}],
      "texts": [{"number": 1, "text": "...", "correctHeadline": "c"}]
    },
    "teil2": {
      "title": "Leseverstehen Teil 2 – Detailverstehen",
      "instruction": "Lesen Sie den Artikel und lösen Sie die Aufgaben 6 bis 10 (a, b oder c).",
      "articleTitle": "...",
      "articleSubtitle": "...",
      "articleSource": "Magazin / Redaktion",
      "articleParagraphs": ["Absatz 1...", "Absatz 2...", "Absatz 3...", "Absatz 4..."],
      "questions": [
        {"number": 6, "question": "...", "options": {"a": "...", "b": "...", "c": "..."}, "correctKey": "a"}
      ]
    },
    "teil3": {
      "title": "Leseverstehen Teil 3 – Selektives Verstehen",
      "instruction": "Lesen Sie die zehn Situationen (11–20) und die zwölf Anzeigen (a–l). Welche Anzeige passt? Falls keine passt, wählen Sie x.",
      "ads": [{"key": "a", "title": "...", "text": "..."}],
      "situations": [{"number": 11, "text": "...", "correctAd": "a"}]
    }
  }
}`;
}

/**
 * SCHRITT 2/3: Teil 2 (Sprachbausteine / Wortschatz & Strukturen) + Teil 3 (Hörverstehen inkl. Transkript)
 */
function buildStep2SprachbausteineAndListeningPrompt(
  institute: ExamInstitute,
  level: DozentenLevel,
  topic: string,
  spec: ExamOfficialSpec
): string {
  return `Du bist ein offizieller DaF-Prüfungsautor (${institute}) für das Dozent-Studio von GoGermany (gogermany.eu).
Erstelle OHNE EINLEITUNG Teil 2 (${spec.sprachbausteineTitle.toUpperCase()}) und Teil 3 (HÖRVERSTEHEN inklusive vollständigem Transkript) eines prüfungsechten Modelltests für ${spec.examFullName}.

PRÜFUNGSINSTITUT: ${institute}
NIVEAU: ${level}
THEMA: ${topic}

STRENGE ANFORDERUNGEN:
1. Antworte AUSSCHLIESSLICH mit gültigem JSON ohne Markdown-Codeblöcke.
2. ${spec.sprachbausteineTitle.toUpperCase()}:
   - teil1 (Grammatik im Kontext, Aufgaben 21–30): Zusammenhängender Brief / E-Mail mit EXAKT 10 nummerierten Lücken [21] bis [30] in "textWithGaps" + EXAKT 10 Einträge (number 21–30) mit Optionen a, b, c und "correctKey".
   - teil2 (Wortschatz im Kontext, Aufgaben 31–40): Zusammenhängender Sachtext / Bericht mit EXAKT 10 nummerierten Lücken [31] bis [40] in "textWithGaps" + Wortkasten ("wordBank") mit EXAKT 15 alphabetisch sortierten Wörtern (keys "a" bis "o", 10 passen + 5 Ablenker) + EXAKT 10 Lösungen (number 31–40, "correctKey" "a"–"o", eindeutig).
3. HÖRVERSTEHEN (vorlesbares, natürlich gesprochenes Deutsch auf GER-Niveau ${level}):
   - teil1 (Globalverstehen, Aufgaben 41–45): EXAKT 5 kurze Nachrichten / Radio-Meldungen (je ca. 45–65 Wörter in "transcript") + je eine präzise Richtig/Falsch-Aussage ("statement") und "isTrue" (boolean, Mischung true/false).
   - teil2 (Detailverstehen, Aufgaben 46–55): Realistisches Radio-Interview zwischen ZWEI Sprechern (z. B. "Moderatorin" und "Dr. Weber") mit 10–14 lebendigen Gesprächsbeiträgen in "dialogue" (insgesamt ca. 350–450 Wörter) + EXAKT 10 chronologische Richtig/Falsch-Aussagen (number 46–55) mit "isTrue".
   - teil3 (Selektives Verstehen, Aufgaben 56–60): EXAKT 5 kurze Alltags-Durchsagen (Bahnhof, Flughafen, Anrufbeantworter, Kaufhaus, Veranstaltung) mit "label", realistischem "transcript" (ca. 40–60 Wörter), "statement" und "isTrue".

EXAKTES JSON-SCHEMA:
{
  "sprachbausteine": {
    "teil1": {
      "title": "${spec.sprachbausteineTitle} Teil 1 – Grammatik im Kontext",
      "instruction": "Lesen Sie die folgende E-Mail und wählen Sie für jede Lücke (21–30) das richtige Wort (a, b oder c).",
      "textTitle": "...",
      "textWithGaps": "Liebe ..., ... [21] ... [22] ... [30] ...",
      "items": [{"number": 21, "options": {"a": "...", "b": "...", "c": "..."}, "correctKey": "b"}]
    },
    "teil2": {
      "title": "${spec.sprachbausteineTitle} Teil 2 – Wortschatz im Kontext",
      "instruction": "Lesen Sie den Bericht und setzen Sie die passenden Wörter aus dem Wortkasten (a–o) in die Lücken (31–40) ein.",
      "textTitle": "...",
      "textWithGaps": "... [31] ... [32] ... [40] ...",
      "wordBank": [{"key": "a", "word": "..."}],
      "items": [{"number": 31, "correctKey": "d"}]
    }
  },
  "hoerverstehen": {
    "teil1": {
      "title": "Hörverstehen Teil 1 – Globalverstehen",
      "instruction": "Sie hören fünf kurze Nachrichten. Entscheiden Sie, ob die Aussagen 41 bis 45 richtig (R) oder falsch (F) sind.",
      "items": [
        {"number": 41, "label": "Radiomeldung 1", "transcript": "...", "statement": "...", "isTrue": true}
      ]
    },
    "teil2": {
      "title": "Hörverstehen Teil 2 – Detailverstehen",
      "instruction": "Sie hören ein Radio-Interview. Entscheiden Sie beim Hören, ob die Aussagen 46 bis 55 richtig (R) oder falsch (F) sind.",
      "interviewTitle": "...",
      "contextNote": "Radiogespräch im Studio zwischen Moderatorin und Studiogast",
      "dialogue": [
        {"speaker": "Moderatorin", "text": "..."},
        {"speaker": "Studiogast", "text": "..."}
      ],
      "statements": [
        {"number": 46, "statement": "...", "isTrue": false}
      ]
    },
    "teil3": {
      "title": "Hörverstehen Teil 3 – Selektives Verstehen",
      "instruction": "Sie hören fünf kurze Durchsagen (Bahnhof, Flughafen, Anrufbeantworter). Entscheiden Sie, ob die Aussagen 56 bis 60 richtig (R) oder falsch (F) sind.",
      "items": [
        {"number": 56, "label": "Durchsage am Bahnhof", "transcript": "...", "statement": "...", "isTrue": true}
      ]
    }
  }
}`;
}

/**
 * SCHRITT 3/3: Teil 4 (Schreiben & Sprechen) + Bewertung & Prüferhinweise
 */
function buildStep3WritingAndSpeakingPrompt(
  institute: ExamInstitute,
  level: DozentenLevel,
  topic: string,
  spec: ExamOfficialSpec
): string {
  return `Du bist ein offizieller DaF-Prüfungsautor (${institute}) für das Dozent-Studio von GoGermany (gogermany.eu).
Erstelle OHNE EINLEITUNG Teil 4 (SCHRIFTLICHER AUSDRUCK mit Musterlösung & Bewertungskriterien) und Teil 5 (MÜNDLICHE PRÜFUNG – Kandidat A & B mit Musterdialogen & Redemitteln) für ${spec.examFullName}.

PRÜFUNGSINSTITUT: ${institute}
NIVEAU: ${level}
THEMA: ${topic}
MINDESTWORTZAHL SCHREIBEN: ca. ${spec.writingMinWords} Wörter

STRENGE ANFORDERUNGEN:
1. Antworte AUSSCHLIESSLICH mit gültigem JSON ohne Markdown-Codeblöcke.
2. SCHREIBEN:
   - Realistische Aufgabenstellung im Originalformat von ${spec.examFullName} mit EXAKT 4 konkreten Inhaltspunkten ("contentPoints").
   - Vollständig ausformulierte Musterlösung auf Niveau ${level} ("modelAnswer": Betreff, Anrede, 3–4 Absätze mit mindestens ${spec.writingMinWords} Wörtern, Grußformel) + 4 konkrete Bewertungskriterien ("gradingCriteria", Summe der maxPoints = ${spec.writingPoints}).
3. SPRECHEN (Kandidat A & B):
   - teil1 (Präsentation / Kontaktaufnahme): Themenkarte A, Themenkarte B, 3–4 Leitfragen, zwei ausformulierte Muster-Präsentationen (je ca. 90–130 Wörter) + 5 Redemittel.
   - teil2 (Diskussion): Kontroverser Impulstext / Zitat ("impulseQuote", ca. 45–75 Wörter, ohne doppelte Anführungszeichen), Quelle, 2–3 Leitfragen, realistischer Muster-Dialog zwischen "Kandidat A" und "Kandidat B" (6 Gesprächszüge) + 5 Redemittel.
   - teil3 (Gemeinsam planen): Konkretes Szenario + 5 Planungspunkte + realistischer Muster-Planungsdialog zwischen "Kandidat A" und "Kandidat B" (6 Gesprächszüge) + 5 Redemittel.

EXAKTES JSON-SCHEMA:
{
  "schreiben": {
    "title": "Schriftlicher Ausdruck (${spec.examFullName})",
    "minWords": ${spec.writingMinWords},
    "taskType": "Formelle E-Mail / Beschwerde / Stellungnahme",
    "situation": "...",
    "promptText": "...",
    "contentPoints": ["Punkt 1", "Punkt 2", "Punkt 3", "Punkt 4"],
    "writingInstruction": "Schreiben Sie mindestens ${spec.writingMinWords} Wörter und beachten Sie Anrede, Gliederung und Schlussformel.",
    "modelAnswer": {
      "subject": "Betreff: ...",
      "salutation": "Sehr geehrte Damen und Herren,",
      "paragraphs": ["Absatz 1...", "Absatz 2...", "Absatz 3..."],
      "closing": "Mit freundlichen Grüßen\\nKarim Benali",
      "wordCount": ${spec.writingMinWords + 25}
    },
    "gradingCriteria": [
      {"criterion": "Aufgabenbewältigung & Inhaltspunkte", "maxPoints": ${Math.round(spec.writingPoints * 0.35)}, "description": "..."},
      {"criterion": "Kommunikative Gestaltung & Textaufbau", "maxPoints": ${Math.round(spec.writingPoints * 0.25)}, "description": "..."},
      {"criterion": "Formale Richtigkeit (Grammatik & Orthografie)", "maxPoints": ${Math.round(spec.writingPoints * 0.25)}, "description": "..."},
      {"criterion": "Wortschatz & Ausdruck", "maxPoints": ${Math.max(5, spec.writingPoints - Math.round(spec.writingPoints * 0.85))}, "description": "..."}
    ]
  },
  "sprechen": {
    "title": "Mündliche Prüfung (${spec.examFullName})",
    "formatNote": "Paarprüfung (Kandidat A & Kandidat B), Vorbereitungszeit ca. 20 Minuten.",
    "teil1": {
      "title": "Teil 1: Präsentation / Kontaktaufnahme",
      "instruction": "...",
      "topicCardA": "...",
      "topicCardB": "...",
      "guidingQuestions": ["...", "...", "..."],
      "samplePresentationA": "...",
      "samplePresentationB": "...",
      "redemittel": ["...", "...", "...", "...", "..."]
    },
    "teil2": {
      "title": "Teil 2: Diskussion über ein kontroverses Thema",
      "instruction": "...",
      "thesisTitle": "...",
      "impulseQuote": "...",
      "impulseSource": "...",
      "guidingQuestions": ["...", "..."],
      "sampleDialogue": [
        {"speaker": "Kandidat A", "text": "..."},
        {"speaker": "Kandidat B", "text": "..."}
      ],
      "redemittel": ["...", "...", "...", "...", "..."]
    },
    "teil3": {
      "title": "Teil 3: Gemeinsam etwas planen",
      "instruction": "...",
      "scenario": "...",
      "planningPoints": ["...", "...", "...", "...", "..."],
      "sampleDialogue": [
        {"speaker": "Kandidat A", "text": "..."},
        {"speaker": "Kandidat B", "text": "..."}
      ],
      "redemittel": ["...", "...", "...", "...", "..."]
    }
  }
}`;
}

function validateAndNormalizeChunkInput(rawInput: Partial<DozentenExamChunkRequest>) {
  const apiKey = resolveGeminiApiKey();
  if (!apiKey) {
    throw new AssistantApiError(
      503,
      'Kein Gemini-API-Schlüssel auf dem Server konfiguriert (GEMINI_API_KEY fehlt). Bitte hinterlege deinen API-Key in den Server-Einstellungen (Settings > Secrets).',
      'MISSING_API_KEY'
    );
  }

  const institute = normalizeExamInstitute(rawInput.institute);
  const level = normalizeDozentenLevel(rawInput.level);
  const topic = typeof rawInput.title === 'string' ? rawInput.title.trim().slice(0, 180) : '';
  if (topic.length < 2) {
    throw new AssistantApiError(
      400,
      'Bitte gib einen Prüfungstitel oder ein Thema ein (mindestens 2 Zeichen).',
      'INVALID_INPUT'
    );
  }

  const rawPart = Number(rawInput.part);
  const part: ExamGenerationChunkPart =
    rawPart === 1 || rawPart === 2 || rawPart === 3 ? rawPart : 1;

  const spec = getOfficialExamSpec(institute, level);
  return { apiKey, institute, level, topic, part, spec };
}

/**
 * Generates ONE fast chunk of the exam (Step 1/3, Step 2/3, or Step 3/3)
 * to eliminate timeouts and enable instant progressive display in the browser.
 */
export async function generateDozentenExamPart(
  rawInput: Partial<DozentenExamChunkRequest>
): Promise<{
  part: ExamGenerationChunkPart;
  data: Record<string, unknown>;
  modelUsed: string;
}> {
  const { apiKey, institute, level, topic, part, spec } =
    validateAndNormalizeChunkInput(rawInput);

  if (part === 1) {
    const { parsed, modelUsed } = await runChunkWithFallback(
      apiKey,
      buildStep1ReadingPrompt(institute, level, topic, spec),
      'Schritt 1/3 (Leseverstehen)',
      (obj) => Boolean(obj.leseverstehen && typeof obj.leseverstehen === 'object')
    );
    return {
      part: 1,
      modelUsed,
      data: {
        title:
          (typeof parsed.title === 'string' && parsed.title.trim()) ||
          `${spec.examFullName} – Modelltest: ${topic}`,
        leseverstehen: parsed.leseverstehen,
      },
    };
  }

  if (part === 2) {
    const { parsed, modelUsed } = await runChunkWithFallback(
      apiKey,
      buildStep2SprachbausteineAndListeningPrompt(institute, level, topic, spec),
      'Schritt 2/3 (Sprachbausteine & Hörverstehen)',
      (obj) => Boolean(obj.sprachbausteine || obj.hoerverstehen)
    );
    return {
      part: 2,
      modelUsed,
      data: {
        sprachbausteine: parsed.sprachbausteine,
        hoerverstehen: parsed.hoerverstehen,
      },
    };
  }

  const { parsed, modelUsed } = await runChunkWithFallback(
    apiKey,
    buildStep3WritingAndSpeakingPrompt(institute, level, topic, spec),
    'Schritt 3/3 (Schreiben & Sprechen)',
    (obj) => Boolean(obj.schreiben || obj.sprechen)
  );
  return {
    part: 3,
    modelUsed,
    data: {
      schreiben: parsed.schreiben,
      sprechen: parsed.sprechen,
    },
  };
}

/**
 * Legacy single-call wrapper kept for backward compatibility (delegates to the 3 chunked steps).
 */
export async function generateDozentenExamWithAi(
  rawInput: Partial<DozentenExamGenerateRequest>
): Promise<DozentenExamPaper> {
  const { institute, level, topic, spec } = validateAndNormalizeChunkInput({
    ...rawInput,
    part: 1,
  });

  const step1 = await generateDozentenExamPart({ institute, level, title: topic, part: 1 });
  const step2 = await generateDozentenExamPart({ institute, level, title: topic, part: 2 });
  const step3 = await generateDozentenExamPart({ institute, level, title: topic, part: 3 });

  const mergedRaw: Record<string, unknown> = {
    title:
      (typeof step1.data.title === 'string' && step1.data.title.trim()) ||
      `${spec.examFullName} – Modelltest: ${topic}`,
    institute,
    level,
    topic,
    leseverstehen: step1.data.leseverstehen,
    sprachbausteine: step2.data.sprachbausteine,
    hoerverstehen: step2.data.hoerverstehen,
    schreiben: step3.data.schreiben,
    sprechen: step3.data.sprechen,
  };

  return sanitizeDozentenExamPaper(mergedRaw, { institute, level, topic });
}
