import { ThinkingLevel } from '@google/genai';
import type {
  DozentenExamGenerateRequest,
  DozentenExamPaper,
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

const PRIMARY_MODEL = 'gemini-4-hydrogen';
const FALLBACK_MODEL = 'gemini-3.1-flash-lite';
const PART_TIMEOUT_MS = 75_000;

interface AttemptCfg {
  label: string;
  model: string;
  thinkingLevel?: ThinkingLevel;
  timeoutMs: number;
}

function isTransientError(err: unknown): boolean {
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

async function callGeminiJsonStream(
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

  let collected = '';
  try {
    // Per gemini-api guidelines: do not pass temperature/topP/topK on gemini-4-hydrogen
    const config: Record<string, unknown> = {
      responseMimeType: 'application/json',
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
      if (piece) collected += piece;
    }
    return collected.trim();
  } catch (err) {
    if ((timedOut || isAbortError(err)) && collected.trim().length >= 300) {
      return collected.trim();
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

async function runPartWithFallback(
  apiKey: string,
  prompt: string,
  attempts: AttemptCfg[],
  validate: (obj: Record<string, unknown>) => boolean
): Promise<{ parsed: Record<string, unknown> | null; lastError?: unknown }> {
  let lastError: unknown;
  for (let i = 0; i < attempts.length; i += 1) {
    const attempt = attempts[i];
    try {
      const rawText = await callGeminiJsonStream(apiKey, attempt, prompt);
      if (!rawText) throw new Error('Leere Modellantwort');
      const res = parseDozentenJsonRobust(rawText);
      if (res.parsed && validate(res.parsed)) {
        return { parsed: res.parsed };
      }
      lastError = new Error(res.errorReason || 'JSON-Prüfungsstruktur unvollständig');
    } catch (err) {
      lastError = err;
      if (i < attempts.length - 1) {
        const delay = isTransientError(err) ? 1_400 * (i + 1) : 600;
        await new Promise((r) => setTimeout(r, delay));
      }
    }
  }
  return { parsed: null, lastError };
}

function buildPartAReadingAndSprachbausteinePrompt(
  institute: ExamInstitute,
  level: DozentenLevel,
  topic: string,
  spec: ExamOfficialSpec
): string {
  return `Du bist ein offizieller DaF-Prüfungsautor (${institute}) für das Dozent-Studio von GoGermany (gogermany.eu).
Erstelle OHNE EINLEITUNG Teil 1 (LESEVERSTEHEN) und Teil 2 (${spec.sprachbausteineTitle.toUpperCase()}) eines prüfungsechten Modelltests im exakten Format von ${spec.examFullName}.

PRÜFUNGSINSTITUT: ${institute}
NIVEAU: ${level} (${spec.examFullName})
THEMA / TITEL: ${topic}

STRENGE ANFORDERUNGEN:
1. Antworte AUSSCHLIESSLICH mit gültigem JSON ohne Markdown-Codeblöcke und ohne Einleitung.
2. Sprachniveau exakt passend zu GER ${level} (authentisches, natürliches Deutsch).
3. LESEVERSTEHEN:
   - teil1 (Globalverstehen): EXAKT 10 Überschriften (keys "a" bis "j", 5 passend + 5 plausible Ablenker) und EXAKT 5 kurze Sachtexte/Meldungen (number 1–5, je ca. 65–95 Wörter) mit eindeutigem "correctHeadline" ("a"–"j", keine Doppelbelegung).
   - teil2 (Detailverstehen): Ein realistischer Zeitungs-/Magazinartikel in 4–5 Absätzen (${spec.articleWordRange}, authentisch wie FAZ / Zeit / Spiegel für Niveau ${level}) + EXAKT 5 komplexe Multiple-Choice-Fragen (number 6–10) mit Optionen a, b, c und eindeutigem "correctKey" ("a"|"b"|"c").
   - teil3 (Selektives Verstehen): EXAKT 12 realistische Anzeigen/Hinweise (keys "a" bis "l" mit "title" und "text") + EXAKT 10 Situationen (number 11–20), davon passen 8 eindeutig zu je einer Anzeige ("a"–"l") und genau 2 Situationen haben "correctAd": "x" (keine passende Anzeige).
4. ${spec.sprachbausteineTitle.toUpperCase()}:
   - teil1 (Grammatik im Kontext): Zusammenhängender Brief / E-Mail mit EXAKT 10 nummerierten Lücken [21] bis [30] im Text ("textWithGaps") + EXAKT 10 Einträge (number 21–30) mit Optionen a, b, c und "correctKey".
   - teil2 (Wortschatz im Kontext): Zusammenhängender Sachtext / Bericht mit EXAKT 10 nummerierten Lücken [31] bis [40] im Text ("textWithGaps") + Wortkasten ("wordBank") mit EXAKT 15 alphabetisch sortierten Wörtern (keys "a" bis "o", 10 passen + 5 Ablenker) + EXAKT 10 Lösungen (number 31–40, "correctKey" "a"–"o", eindeutig).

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
  },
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
  }
}`;
}

function buildPartBListeningPrompt(
  institute: ExamInstitute,
  level: DozentenLevel,
  topic: string,
  spec: ExamOfficialSpec
): string {
  return `Du bist ein offizieller DaF-Prüfungsautor (${institute}) für das Dozent-Studio von GoGermany (gogermany.eu).
Erstelle OHNE EINLEITUNG Teil 3 (HÖRVERSTEHEN inklusive vollständigem Prüfer-Transkript) eines prüfungsechten Modelltests für ${spec.examFullName}.

PRÜFUNGSINSTITUT: ${institute}
NIVEAU: ${level}
THEMA: ${topic}

STRENGE ANFORDERUNGEN:
1. Antworte AUSSCHLIESSLICH mit gültigem JSON ohne Markdown-Codeblöcke.
2. Alle Hörtexte müssen natürlich gesprochenes, vorlesbares Deutsch auf GER-Niveau ${level} sein (perfekt geeignet für Vorlese-Wiedergabe im Unterricht).
3. HÖRVERSTEHEN TEIL 1 (Globalverstehen, Aufgaben 41–45):
   - EXAKT 5 kurze Nachrichten / Radio-Meldungen / Ansagen (je ca. 50–75 Wörter gesprochener Text in "transcript") + je eine präzise Richtig/Falsch-Aussage ("statement") und "isTrue" (boolean, Mischung aus true und false).
4. HÖRVERSTEHEN TEIL 2 (Detailverstehen, Aufgaben 46–55):
   - Ein realistisches, ausführliches Radio-Interview oder Studiogespräch zwischen ZWEI Sprechern (z. B. "Moderatorin" und "Dr. Weber" / "Herr Alami") mit 12–16 lebendigen Gesprächsbeiträgen in "dialogue" (insgesamt ca. 400–550 Wörter) + EXAKT 10 chronologische Richtig/Falsch-Aussagen (number 46–55) mit "isTrue" (boolean, ausgewogene Mischung aus true/false).
5. HÖRVERSTEHEN TEIL 3 (Selektives Verstehen, Aufgaben 56–60):
   - EXAKT 5 kurze Alltags-Durchsagen (Bahnhof, Flughafen, Anrufbeantworter, Kaufhaus, Veranstaltungshinweis – passend zum Themenfeld) mit "label", realistischem "transcript" (ca. 45–65 Wörter), "statement" und "isTrue".

EXAKTES JSON-SCHEMA:
{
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

function buildPartCWritingAndSpeakingPrompt(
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
   - Realistische Aufgabenstellung im Originalformat von ${spec.examFullName} (z. B. Beschwerde, Bitte um Information, halbformelle/formelle E-Mail oder Stellungnahme) mit EXAKT 4 konkreten Inhaltspunkten ("contentPoints").
   - Vollständig ausformulierte, hervorragende Musterlösung auf Niveau ${level} ("modelAnswer": Betreff, Anrede, 3–4 Absätze mit mindestens ${spec.writingMinWords} Wörtern, Grußformel) + 4 konkrete Bewertungskriterien ("gradingCriteria", Summe der maxPoints = ${spec.writingPoints}).
3. SPRECHEN (Kandidat A & B):
   - teil1 (Präsentation / Kontaktaufnahme): Konkrete Themenkarte A, Themenkarte B, 3–4 Leitfragen, zwei ausformulierte Muster-Präsentationen (je ca. 100–150 Wörter) + 5 nützliche Redemittel.
   - teil2 (Diskussion über ein kontroverses Thema): Zugespitzter kurzer Impulstext / Zeitungszitat ("impulseQuote", ca. 50–80 Wörter), Quelle, 2–3 Diskussionsfragen, realistischer Muster-Dialog zwischen "Kandidat A" und "Kandidat B" (6–8 Gesprächszüge) + 5 Diskussions-Redemittel.
   - teil3 (Gemeinsam etwas planen): Konkretes Szenario + 5 konkrete Planungspunkte + realistischer Muster-Planungsdialog zwischen "Kandidat A" und "Kandidat B" (6–8 Gesprächszüge) + 5 Planungs-Redemittel.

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

export async function generateDozentenExamWithAi(
  rawInput: Partial<DozentenExamGenerateRequest>
): Promise<DozentenExamPaper> {
  const apiKey = resolveGeminiApiKey();
  if (!apiKey) {
    throw new AssistantApiError(
      503,
      'Der KI-Prüfungsgenerator ist auf dem Server noch nicht mit einem Gemini-API-Schlüssel konfiguriert.'
    );
  }

  const institute = normalizeExamInstitute(rawInput.institute);
  const level = normalizeDozentenLevel(rawInput.level);
  const topic = typeof rawInput.title === 'string' ? rawInput.title.trim().slice(0, 180) : '';
  if (topic.length < 2) {
    throw new AssistantApiError(
      400,
      'Bitte gib einen Prüfungstitel oder ein Thema ein (mindestens 2 Zeichen).'
    );
  }

  const spec = getOfficialExamSpec(institute, level);

  const attempts: AttemptCfg[] = [
    {
      label: 'gemini-4-hydrogen-1',
      model: PRIMARY_MODEL,
      thinkingLevel: ThinkingLevel.LOW,
      timeoutMs: PART_TIMEOUT_MS,
    },
    {
      label: 'gemini-3.1-flash-lite-2',
      model: FALLBACK_MODEL,
      thinkingLevel: ThinkingLevel.MINIMAL,
      timeoutMs: PART_TIMEOUT_MS,
    },
    {
      label: 'gemini-4-hydrogen-3',
      model: PRIMARY_MODEL,
      thinkingLevel: ThinkingLevel.LOW,
      timeoutMs: PART_TIMEOUT_MS,
    },
  ];

  // Staggered 3-part generation to deliver complete, authentic, rich exams without truncation or 503 burst spikes
  const partAPromise = runPartWithFallback(
    apiKey,
    buildPartAReadingAndSprachbausteinePrompt(institute, level, topic, spec),
    attempts,
    (obj) => Boolean(obj.leseverstehen && obj.sprachbausteine)
  );

  const partBPromise = (async () => {
    await new Promise((r) => setTimeout(r, 350));
    return runPartWithFallback(
      apiKey,
      buildPartBListeningPrompt(institute, level, topic, spec),
      attempts,
      (obj) => Boolean(obj.hoerverstehen)
    );
  })();

  const partCPromise = (async () => {
    await new Promise((r) => setTimeout(r, 700));
    return runPartWithFallback(
      apiKey,
      buildPartCWritingAndSpeakingPrompt(institute, level, topic, spec),
      attempts,
      (obj) => Boolean(obj.schreiben && obj.sprechen)
    );
  })();

  const [resA, resB, resC] = await Promise.all([partAPromise, partBPromise, partCPromise]);

  if (!resA.parsed && !resB.parsed && !resC.parsed) {
    const firstErr = resA.lastError ?? resB.lastError ?? resC.lastError;
    if (isTransientError(firstErr)) {
      throw new AssistantApiError(
        503,
        'Der KI-Dienst ist momentan stark ausgelastet. Bitte versuche es in wenigen Sekunden erneut.'
      );
    }
    const errText = firstErr instanceof Error ? firstErr.message : String(firstErr ?? 'Unbekannter Fehler');
    throw new AssistantApiError(
      502,
      `Die Prüfung konnte gerade nicht generiert werden (${errText.slice(0, 120)}).`
    );
  }

  const missingParts: string[] = [];
  if (!resA.parsed) missingParts.push('Leseverstehen/Sprachbausteine');
  if (!resB.parsed) missingParts.push('Hörverstehen');
  if (!resC.parsed) missingParts.push('Schreiben/Sprechen');

  const mergedRaw: Record<string, unknown> = {
    title:
      (resA.parsed && typeof resA.parsed.title === 'string' && resA.parsed.title.trim()) ||
      `${spec.examFullName} – Modelltest: ${topic}`,
    institute,
    level,
    topic,
    leseverstehen: resA.parsed?.leseverstehen,
    sprachbausteine: resA.parsed?.sprachbausteine,
    hoerverstehen: resB.parsed?.hoerverstehen,
    schreiben: resC.parsed?.schreiben,
    sprechen: resC.parsed?.sprechen,
    ...(missingParts.length > 0
      ? {
          notice: `Hinweis: Teilbereich (${missingParts.join(', ')}) wurde wegen kurzzeitiger API-Auslastung automatisch ergänzt. Bei Bedarf erneut generieren.`,
        }
      : {}),
  };

  return sanitizeDozentenExamPaper(mergedRaw, { institute, level, topic });
}
