import { GoogleGenAI } from '@google/genai';
import crypto from 'node:crypto';
import { AssistantApiError, resolveGeminiApiKey } from './aiAssistant.ts';
import type {
  OesdB1GeneratedWorksheet,
  OesdB1ModuleId,
  OesdB1PartKey,
  OesdB1WorksheetRequest,
  OesdB1WorksheetTaskType,
} from '../src/types/oesdB1Library.ts';
import {
  getOesdB1ModuleMeta,
  OESD_B1_PART_LABELS,
} from '../src/utils/oesdB1LibraryLogic.ts';

const WORKSHEET_RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    durationMinutes: { type: 'integer' },
    maxPoints: { type: 'integer' },
    instructionsDe: { type: 'string' },
    instructionsAr: { type: 'string' },
    stimulusHeading: { type: 'string' },
    contextNoteDe: { type: 'string' },
    passages: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          label: { type: 'string' },
          title: { type: 'string' },
          body: { type: 'string' },
        },
        required: ['label', 'title', 'body'],
      },
    },
    guidelinePoints: {
      type: 'array',
      items: { type: 'string' },
    },
    usefulPhrases: {
      type: 'array',
      items: { type: 'string' },
    },
    tasks: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          number: { type: 'integer' },
          prompt: { type: 'string' },
          taskType: {
            type: 'string',
            enum: [
              'richtig_falsch',
              'multiple_choice',
              'zuordnung',
              'ja_nein',
              'schreibauftrag',
              'sprechauftrag',
            ],
          },
          options: {
            type: 'array',
            items: { type: 'string' },
          },
          points: { type: 'integer' },
        },
        required: ['number', 'prompt', 'taskType', 'options', 'points'],
      },
    },
    solutionSheet: {
      type: 'object',
      properties: {
        sheetTitleDe: { type: 'string' },
        answers: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              number: { type: 'integer' },
              correctAnswer: { type: 'string' },
              explanationDe: { type: 'string' },
              explanationAr: { type: 'string' },
              evidenceQuote: { type: 'string' },
            },
            required: ['number', 'correctAnswer', 'explanationDe', 'explanationAr'],
          },
        },
        audioTranscript: { type: 'string' },
        modelAnswerDe: { type: 'string' },
        assessmentCriteriaDe: {
          type: 'array',
          items: { type: 'string' },
        },
        examTipDe: { type: 'string' },
        examTipAr: { type: 'string' },
      },
      required: ['sheetTitleDe', 'answers', 'assessmentCriteriaDe', 'examTipDe', 'examTipAr'],
    },
  },
  required: [
    'durationMinutes',
    'maxPoints',
    'instructionsDe',
    'instructionsAr',
    'stimulusHeading',
    'contextNoteDe',
    'passages',
    'guidelinePoints',
    'usefulPhrases',
    'tasks',
    'solutionSheet',
  ],
} as const;

function buildModuleSpecificBlueprint(module: OesdB1ModuleId, part: OesdB1PartKey): string {
  if (module === 'lesen') {
    switch (part) {
      case 'teil1':
        return `ÖSD Zertifikat B1 · Lesen Teil 1 (Richtig / Falsch — EXAKT 5 Aufgaben):
- Erstelle in passages exakt 5 kurze, realistische B1-Alltagstexte / Kurzmeldungen / Hinweise (Labels "Text 1" bis "Text 5", jeweils ca. 55–80 Wörter), die exakt die im Titel genannten Alltagsthemen abdecken.
- Erstelle exakt 5 Aufgaben (tasks 1–5, je 1 Aufgabe pro Text) im Format taskType "richtig_falsch" mit options ["Richtig", "Falsch"], jeweils 1 Punkt (maxPoints = 5).
- Liefere in solutionSheet.answers für alle 5 Aufgaben als correctAnswer exakt "Richtig" oder "Falsch", dazu eine knappe deutsche Begründung, eine klare arabische Erklärung und ein kurzes Textzitat (evidenceQuote).`;
      case 'teil2':
        return `ÖSD Zertifikat B1 · Lesen Teil 2 (Multiple Choice a / b / c — EXAKT 5 Aufgaben):
- Erstelle in passages[0] einen zusammenhängenden, authentischen B1-Informationstext oder Erlebnisbericht (ca. 280–340 Wörter, in 3–4 Absätze gegliedert) exakt zum angegebenen Thema (mit realistischem D-A-CH-Bezug).
- Erstelle exakt 5 Aufgaben (tasks 1–5) im Format taskType "multiple_choice" mit exakt 3 Optionen ["a) ...", "b) ...", "c) ..."], jeweils 2 Punkte (maxPoints = 10).
- Liefere in solutionSheet.answers für alle 5 Aufgaben als correctAnswer die exakt übereinstimmende Option (z. B. "b) ..."), deutsche Begründung, arabische Erklärung und kurzes Textzitat.`;
      case 'teil3':
        return `ÖSD Zertifikat B1 · Lesen Teil 3 (Zuordnung Situationen ↔ Anzeigen — EXAKT 4 Aufgaben + 2 übrige Anzeigen):
- Erstelle in passages EXAKT 6 realistische, klar unterscheidbare B1-Anzeigen / Angebote (Labels "Anzeige A", "Anzeige B", "Anzeige C", "Anzeige D", "Anzeige E", "Anzeige F", jeweils ca. 45–65 Wörter) rund um das angegebene Thema.
- Erstelle EXAKT 4 Aufgaben (tasks 1–4) mit 4 konkreten alltagsnahen Suchsituationen (z. B. "Lukas möchte ..."), taskType "zuordnung", options ["A", "B", "C", "D", "E", "F"], jeweils 2 Punkte (maxPoints = 8).
- WICHTIG: Jede der 4 Situationen passt eindeutig zu genau einer ANDEREN Anzeige — genau 2 Anzeigen bleiben als Distraktoren übrig ("4 + 2 übrig")!
- Liefere in solutionSheet.answers für alle 4 Aufgaben als correctAnswer den exakten Buchstaben ("A", "B", "C", "D", "E" oder "F"), deutsche Begründung, arabische Erklärung und Schlüsselstelle.`;
      case 'teil4':
        return `ÖSD Zertifikat B1 · Lesen Teil 4 (Meinung Ja / Nein — EXAKT 4 Aussagen):
- Erstelle in passages EXAKT 4 kurze, pointierte Lesermeinungen / Forenbeiträge (Labels "Person 1 (Name, Stadt)" bis "Person 4 (Name, Stadt)", jeweils ca. 60–85 Wörter, realistische Namen & Städte aus Deutschland, Österreich, Schweiz) zum angegebenen Diskussionsthema.
- Erstelle EXAKT 4 Aufgaben (tasks 1–4, eine Aussage pro Person: z. B. "Ist [Name] dafür, dass ...?"), taskType "ja_nein", options ["Ja", "Nein"], jeweils 2 Punkte (maxPoints = 8).
- Liefere in solutionSheet.answers für alle 4 Aufgaben als correctAnswer exakt "Ja" oder "Nein", dazu deutsche Begründung, arabische Erklärung und Textbeleg.`;
    }
  }

  if (module === 'hoeren') {
    switch (part) {
      case 'teil1':
        return `ÖSD Zertifikat B1 · Hören Teil 1 (Richtig / Falsch — EXAKT 5 Aufgaben):
- passages enthält NUR 1 kurzen Situationshinweis für das Aufgabenblatt (KEIN Transkript auf dem Schülerblatt).
- Das vollständige Hörtranskript (5 kurze Durchsagen/Nachrichten, ca. 280 Wörter) steht komplett in solutionSheet.audioTranscript.
- Erstelle exakt 5 Aufgaben (tasks 1–5), taskType "richtig_falsch", options ["Richtig", "Falsch"], je 1 Punkt (maxPoints = 5).`;
      case 'teil2':
        return `ÖSD Zertifikat B1 · Hören Teil 2 (Multiple Choice a / b / c — EXAKT 5 Aufgaben):
- passages enthält NUR 1 kurzen Situationshinweis (KEIN Transkript auf dem Aufgabenblatt).
- Das vollständige B1-Hörtranskript (ca. 320 Wörter) steht in solutionSheet.audioTranscript.
- Erstelle exakt 5 Aufgaben (tasks 1–5), taskType "multiple_choice", options ["a) ...", "b) ...", "c) ..."], je 2 Punkte (maxPoints = 10).`;
      case 'teil3':
        return `ÖSD Zertifikat B1 · Hören Teil 3 (Alltagsgespräch — Richtig / Falsch, EXAKT 5 Aufgaben):
- passages enthält NUR 1 kurzen Kontextkasten (KEIN Transkript).
- Das vollständige B1-Dialogtranskript mit Sprechernamen (ca. 300 Wörter) steht in solutionSheet.audioTranscript.
- Erstelle exakt 5 Aufgaben (tasks 1–5), taskType "richtig_falsch", options ["Richtig", "Falsch"], je 1 Punkt (maxPoints = 5).`;
      case 'teil4':
        return `ÖSD Zertifikat B1 · Hören Teil 4 (Meinungen im Radio — Ja / Nein, EXAKT 4 Aussagen):
- passages enthält NUR 1 kurzen Kontextkasten (KEIN Transkript).
- Das vollständige Diskussionstranskript (ca. 320 Wörter) steht in solutionSheet.audioTranscript.
- Erstelle exakt 4 Aufgaben (tasks 1–4), taskType "ja_nein", options ["Ja", "Nein"], je 2 Punkte (maxPoints = 8).`;
    }
  }

  if (module === 'schreiben') {
    const wordTarget = part === 'teil3' ? 'ca. 40–55 Wörter' : 'ca. 80–100 Wörter';
    return `ÖSD Zertifikat B1 · Schreiben (${OESD_B1_PART_LABELS[part]} · ${wordTarget}):
- passages[0]: realistische B1-Ausgangssituation (60–110 Wörter).
- guidelinePoints: 3–4 klare Leitpunkte.
- usefulPhrases: 5–6 hilfreiche B1-Redemittel.
- tasks: exakt 4 strukturierte Schreibschritte (taskType "schreibauftrag", options: [], maxPoints = 15).
- solutionSheet: vollständige B1-Musterlösung in modelAnswerDe + 4 Lösungshinweise in answers + 4 Bewertungskriterien.`;
  }

  return `ÖSD Zertifikat B1 · Sprechen (${OESD_B1_PART_LABELS[part]} · Paarprüfung):
- passages[0]: authentischer B1-Auftrag für die mündliche Paarprüfung.
- guidelinePoints: 4–5 Leitpunkte / Folienpunkte.
- usefulPhrases: 6 sofort nutzbare B1-Redemittel.
- tasks: exakt 4 Sprech- und Reaktionsschritte (taskType "sprechauftrag", options: [], maxPoints = 16).
- solutionSheet: vollständiger B1-Musterdialog bzw. Musterpräsentation in modelAnswerDe + 4 Lösungshinweise in answers + 4 Bewertungskriterien.`;
}

function extractInteractionText(interaction: unknown): string {
  if (!interaction || typeof interaction !== 'object') return '';
  const obj = interaction as {
    output_text?: unknown;
    outputs?: Array<{ type?: string; text?: string }>;
    steps?: Array<{ content?: Array<{ type?: string; text?: string }>; text?: string }>;
  };

  if (typeof obj.output_text === 'string' && obj.output_text.trim()) {
    return obj.output_text.trim();
  }

  if (Array.isArray(obj.outputs)) {
    const textPart = obj.outputs.find((o) => o?.type === 'text' && typeof o.text === 'string');
    if (textPart?.text?.trim()) return textPart.text.trim();
  }

  if (Array.isArray(obj.steps)) {
    for (let i = obj.steps.length - 1; i >= 0; i -= 1) {
      const step = obj.steps[i];
      if (typeof step?.text === 'string' && step.text.trim()) {
        return step.text.trim();
      }
      if (Array.isArray(step?.content)) {
        const textPart = step.content.find((c) => c?.type === 'text' && typeof c.text === 'string');
        if (textPart?.text?.trim()) return textPart.text.trim();
      }
    }
  }

  return '';
}

const MAX_CACHED_WORKSHEETS = 120;
const initialWorksheetCache = new Map<string, OesdB1GeneratedWorksheet>();
const DEPRECATED_MODEL_RE = /gemini-1\.5|gemini-pro\b|gemini-2\.0/i;

interface OesdB1ModelCandidate {
  model: string;
  thinkingLevel: 'minimal' | 'low';
}

function resolveOesdB1ModelCandidates(): OesdB1ModelCandidate[] {
  const candidates: OesdB1ModelCandidate[] = [];
  const rawCustom = (process.env.GEMINI_MODEL || '').trim();
  const customMatch = rawCustom.match(/^(?:models\/)?(gemini-[a-z0-9][a-z0-9._-]{2,60})$/i);
  if (customMatch && !DEPRECATED_MODEL_RE.test(customMatch[1])) {
    const customModel = customMatch[1];
    const supportsMinimal =
      /gemini-helium|flash-lite/i.test(customModel);
    candidates.push({
      model: customModel,
      thinkingLevel: supportsMinimal ? 'minimal' : 'low',
    });
  }

  const defaults: OesdB1ModelCandidate[] = [
    { model: 'gemini-helium', thinkingLevel: 'minimal' },
    { model: 'gemini-3.5-flash-lite', thinkingLevel: 'minimal' },
    { model: 'gemini-4-hydrogen', thinkingLevel: 'low' },
  ];

  for (const item of defaults) {
    if (!candidates.some((existing) => existing.model === item.model)) {
      candidates.push(item);
    }
  }
  return candidates;
}

export async function generateOesdB1WorksheetWithAi(
  request: OesdB1WorksheetRequest
): Promise<OesdB1GeneratedWorksheet> {
  const isInitialVariant = !request.variantSeed || request.variantSeed === 'initial';
  const cacheKey = `${request.module}:${request.part}:${request.topicId}`;
  if (isInitialVariant) {
    const cached = initialWorksheetCache.get(cacheKey);
    if (cached) {
      return cached;
    }
  }

  const apiKey = resolveGeminiApiKey();
  if (!apiKey) {
    throw new AssistantApiError(
      503,
      'Der KI-Generator ist derzeit nicht konfiguriert (GEMINI_API_KEY fehlt auf dem Server).',
      'MISSING_API_KEY'
    );
  }

  const moduleMeta = getOesdB1ModuleMeta(request.module);
  const partMeta = moduleMeta.partFormats[request.part] ?? moduleMeta.partFormats.teil1;
  const partLabelDe = OESD_B1_PART_LABELS[request.part];
  const variantSeed =
    request.variantSeed?.trim() || `${Date.now().toString(36)}-${crypto.randomBytes(3).toString('hex')}`;

  const systemInstruction = `Du bist ein erfahrener Prüfungsautor für das offizielle „ÖSD Zertifikat B1 (ZB1)“ auf der Lernplattform GoGermany.club.

Deine Aufgabe:
Erstelle eine vollständige, authentische B1-Übung im exakten ÖSD-ZB1-Stil mit einem klar getrennten Lösungsblatt (solutionSheet).

Qualitätsregeln:
1. Striktes GER-Niveau B1 (natürliches, grammatisch korrektes Standarddeutsch mit D-A-CH-Bezug).
2. Kein Modul „Sprachbausteine“ — bleibe exakt im angeforderten offiziellen ÖSD-Modul (${moduleMeta.labelDe}, ${partLabelDe}).
3. Alle Aufgabennummern in tasks (1..N) müssen exakt mit solutionSheet.answers (1..N) übereinstimmen.
4. Arabische Erklärungen (instructionsAr, explanationAr, examTipAr) müssen in klarem, freundlichem Hocharabisch verfasst sein.
5. Liefere ausschließlich gültiges JSON gemäß dem vorgegebenen Schema.`;

  const userPrompt = `Erstelle jetzt eine neue, abwechslungsreiche Übungsvariante (Varianten-ID: ${variantSeed}):
- Prüfung: ÖSD Zertifikat B1 (ZB1)
- Offizielles Modul: ${moduleMeta.labelDe} (${moduleMeta.labelAr})
- Prüfungsteil: ${partMeta.labelDe}
- Thema: ${request.topicTitleDe} (${request.topicTitleAr})
- Themenbereich: ${request.categoryDe}
- Schwerpunkt: ${request.focusDe}

Formatvorgaben für dieses Modul & diesen Teil:
${buildModuleSpecificBlueprint(request.module, request.part)}

Achte darauf, dass alle Texte, Aufgaben und das separate Lösungsblatt direkt interaktiv bearbeitbar UND sauber auf DIN A4 druckbar sind.`;

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  let rawJsonText = '';
  const modelCandidates = resolveOesdB1ModelCandidates();
  let lastError: AssistantApiError | null = null;

  for (let i = 0; i < modelCandidates.length; i += 1) {
    const candidate = modelCandidates[i];
    const hasMoreCandidates = i < modelCandidates.length - 1;
    try {
      const interaction = await ai.interactions.create({
        model: candidate.model,
        system_instruction: systemInstruction,
        input: userPrompt,
        store: false,
        generation_config: {
          thinking_level: candidate.thinkingLevel,
        },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: WORKSHEET_RESPONSE_SCHEMA,
        },
      });

      rawJsonText = extractInteractionText(interaction);
      if (rawJsonText) {
        lastError = null;
        break;
      }
      lastError = new AssistantApiError(
        502,
        'Der KI-Generator hat eine leere Antwort zurückgegeben. Bitte versuche es noch einmal.',
        'EMPTY_RESPONSE'
      );
      if (hasMoreCandidates) {
        continue;
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      const status =
        typeof (err as { status?: unknown })?.status === 'number'
          ? (err as { status: number }).status
          : 502;

      if (status === 429 || /RESOURCE_EXHAUSTED|quota/i.test(message)) {
        throw new AssistantApiError(
          429,
          'Der KI-Generator ist gerade stark ausgelastet. Bitte warte einen kurzen Moment und versuche es erneut.',
          'QUOTA_EXCEEDED'
        );
      }
      if (status === 401 || status === 403 || /API_KEY_INVALID|PERMISSION_DENIED/i.test(message)) {
        throw new AssistantApiError(
          503,
          'Der KI-Dienst konnte serverseitig nicht authentifiziert werden. Bitte prüfe die API-Konfiguration.',
          'AUTH_ERROR'
        );
      }
      if (status === 404 || /NOT_FOUND|is not found/i.test(message)) {
        console.warn(
          `[ÖSD B1 KI-Generator] Modell ${candidate.model} nicht verfügbar (404), wechsle auf Fallback…`
        );
        lastError = new AssistantApiError(
          404,
          `Das konfigurierte KI-Modell (${candidate.model}) wurde nicht gefunden.`,
          'MODEL_NOT_FOUND'
        );
        if (hasMoreCandidates) {
          continue;
        }
        throw lastError;
      }

      console.error(`[ÖSD B1 KI-Generator] Gemini Interactions error (${candidate.model}):`, status, message);
      lastError = new AssistantApiError(
        status >= 500 ? status : 502,
        'Die ÖSD-B1-Übung konnte gerade nicht vom KI-Generator erstellt werden. Bitte versuche es erneut.',
        'UPSTREAM_ERROR'
      );
      if (hasMoreCandidates && (status === 503 || status === 500 || status === 502)) {
        continue;
      }
      throw lastError;
    }
  }

  if (!rawJsonText && lastError) {
    throw lastError;
  }

  if (!rawJsonText) {
    throw new AssistantApiError(
      502,
      'Der KI-Generator hat eine leere Antwort zurückgegeben. Bitte versuche es noch einmal.',
      'EMPTY_RESPONSE'
    );
  }

  let parsed: Record<string, unknown>;
  try {
    const cleaned = rawJsonText
      .replace(/^```json\s*/i, '')
      .replace(/^```\s*/i, '')
      .replace(/\s*```$/i, '')
      .trim();
    parsed = JSON.parse(cleaned) as Record<string, unknown>;
  } catch (parseErr) {
    console.error('[ÖSD B1 KI-Generator] JSON parse failure:', parseErr, rawJsonText.slice(0, 300));
    throw new AssistantApiError(
      502,
      'Die Antwort des KI-Generators war unvollständig. Bitte klicke auf „Erneut versuchen“.',
      'PARSE_ERROR'
    );
  }

  const rawTasks = Array.isArray(parsed.tasks) ? parsed.tasks : [];
  const rawSolution = (parsed.solutionSheet ?? {}) as Record<string, unknown>;
  const rawAnswers = Array.isArray(rawSolution.answers) ? rawSolution.answers : [];
  const rawPassages = Array.isArray(parsed.passages) ? parsed.passages : [];

  if (rawTasks.length === 0 || rawAnswers.length === 0) {
    throw new AssistantApiError(
      502,
      'Die generierte Übung enthält keine vollständigen Aufgaben oder Lösungen. Bitte erneut generieren.',
      'INVALID_PAYLOAD'
    );
  }

  const tasks = rawTasks.map((item, idx) => {
    const row = (item ?? {}) as Record<string, unknown>;
    const taskType = (
      typeof row.taskType === 'string' ? row.taskType : 'richtig_falsch'
    ) as OesdB1WorksheetTaskType;
    return {
      number: typeof row.number === 'number' && row.number > 0 ? row.number : idx + 1,
      prompt: typeof row.prompt === 'string' ? row.prompt.trim() : `Aufgabe ${idx + 1}`,
      taskType,
      options: Array.isArray(row.options)
        ? row.options.map((opt) => String(opt).trim()).filter(Boolean)
        : [],
      points: typeof row.points === 'number' && row.points > 0 ? row.points : 1,
    };
  });

  const computedMaxPoints = tasks.reduce((sum, t) => sum + t.points, 0);

  const worksheet: OesdB1GeneratedWorksheet = {
    worksheetId: `oesd-zb1-${request.module}-${request.part}-${Date.now().toString(36)}`,
    generatedAtIso: new Date().toISOString(),
    examStandard: 'ÖSD Zertifikat B1 (ZB1)',
    module: request.module,
    moduleLabelDe: moduleMeta.labelDe,
    part: request.part,
    partLabelDe,
    topicId: request.topicId,
    topicTitleDe: request.topicTitleDe,
    topicTitleAr: request.topicTitleAr,
    formatLabelDe: partMeta.labelDe,
    durationMinutes:
      typeof parsed.durationMinutes === 'number' && parsed.durationMinutes > 0
        ? parsed.durationMinutes
        : partMeta.durationHintMin,
    maxPoints:
      typeof parsed.maxPoints === 'number' && parsed.maxPoints > 0
        ? parsed.maxPoints
        : computedMaxPoints,
    instructionsDe:
      typeof parsed.instructionsDe === 'string' && parsed.instructionsDe.trim()
        ? parsed.instructionsDe.trim()
        : `Bearbeiten Sie die Aufgaben im Stil des ÖSD Zertifikat B1 (${moduleMeta.labelDe}, ${partLabelDe}).`,
    instructionsAr:
      typeof parsed.instructionsAr === 'string' && parsed.instructionsAr.trim()
        ? parsed.instructionsAr.trim()
        : 'أجب عن التمارين التالية وفق أسلوب امتحان ÖSD Zertifikat B1.',
    stimulusHeading:
      typeof parsed.stimulusHeading === 'string' && parsed.stimulusHeading.trim()
        ? parsed.stimulusHeading.trim()
        : request.topicTitleDe,
    contextNoteDe:
      typeof parsed.contextNoteDe === 'string' ? parsed.contextNoteDe.trim() : '',
    passages: rawPassages
      .map((p, idx) => {
        const row = (p ?? {}) as Record<string, unknown>;
        return {
          label:
            typeof row.label === 'string' && row.label.trim() ? row.label.trim() : `Text ${idx + 1}`,
          title: typeof row.title === 'string' ? row.title.trim() : '',
          body: typeof row.body === 'string' ? row.body.trim() : '',
        };
      })
      .filter((p) => p.body.length > 0 || p.title.length > 0),
    guidelinePoints: Array.isArray(parsed.guidelinePoints)
      ? parsed.guidelinePoints.map((g) => String(g).trim()).filter(Boolean)
      : [],
    usefulPhrases: Array.isArray(parsed.usefulPhrases)
      ? parsed.usefulPhrases.map((u) => String(u).trim()).filter(Boolean)
      : [],
    tasks,
    solutionSheet: {
      sheetTitleDe:
        typeof rawSolution.sheetTitleDe === 'string' && rawSolution.sheetTitleDe.trim()
          ? rawSolution.sheetTitleDe.trim()
          : `Separates Lösungsblatt · ÖSD ZB1 ${moduleMeta.labelDe} ${partLabelDe}`,
      answers: rawAnswers.map((a, idx) => {
        const row = (a ?? {}) as Record<string, unknown>;
        return {
          number: typeof row.number === 'number' && row.number > 0 ? row.number : idx + 1,
          correctAnswer:
            typeof row.correctAnswer === 'string' ? row.correctAnswer.trim() : '—',
          explanationDe:
            typeof row.explanationDe === 'string' ? row.explanationDe.trim() : '',
          explanationAr:
            typeof row.explanationAr === 'string' ? row.explanationAr.trim() : '',
          evidenceQuote:
            typeof row.evidenceQuote === 'string' && row.evidenceQuote.trim()
              ? row.evidenceQuote.trim()
              : undefined,
        };
      }),
      audioTranscript:
        typeof rawSolution.audioTranscript === 'string' && rawSolution.audioTranscript.trim()
          ? rawSolution.audioTranscript.trim()
          : undefined,
      modelAnswerDe:
        typeof rawSolution.modelAnswerDe === 'string' && rawSolution.modelAnswerDe.trim()
          ? rawSolution.modelAnswerDe.trim()
          : undefined,
      assessmentCriteriaDe: Array.isArray(rawSolution.assessmentCriteriaDe)
        ? rawSolution.assessmentCriteriaDe.map((c) => String(c).trim()).filter(Boolean)
        : ['1 Punkt je korrekter Lösung gemäß ÖSD-ZB1-Bewertungsschema'],
      examTipDe:
        typeof rawSolution.examTipDe === 'string' && rawSolution.examTipDe.trim()
          ? rawSolution.examTipDe.trim()
          : 'Lies zuerst alle Aufgaben aufmerksam durch und markiere Schlüsselwörter.',
      examTipAr:
        typeof rawSolution.examTipAr === 'string' && rawSolution.examTipAr.trim()
          ? rawSolution.examTipAr.trim()
          : 'اقرأ الأسئلة جيداً أولاً وحدد الكلمات المفتاحية قبل الإجابة.',
    },
  };

  if (isInitialVariant) {
    if (initialWorksheetCache.size >= MAX_CACHED_WORKSHEETS) {
      const oldestKey = initialWorksheetCache.keys().next().value;
      if (oldestKey) initialWorksheetCache.delete(oldestKey);
    }
    initialWorksheetCache.set(cacheKey, worksheet);
  }

  return worksheet;
}
