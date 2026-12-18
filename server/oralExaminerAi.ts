import type {
  OralExamEvaluateRequest,
  OralExamEvaluation,
  OralExamTurnRequest,
  OralExamTurnResponse,
} from '../src/types/oralExaminer.ts';
import { ORAL_EXAM_PARTS } from '../src/data/oralExaminerScenarios.ts';
import {
  getDailyQuotaDateKey,
  MAX_DAILY_ORAL_EXAM_ROUNDS,
  normalizeOralExamEvaluation,
  normalizeQuotaUserKey,
  ORAL_EXAM_LIMIT_MESSAGE_AR,
  ORAL_EXAM_LIMIT_MESSAGE_DE,
  shouldSuggestPartTransition,
} from '../src/utils/oralExaminerLogic.ts';
import {
  AssistantApiError,
  createGeminiClient,
  resolveGeminiApiKey,
} from './aiAssistant.ts';

/**
 * Free-tier Gemini Flash model chain (0 € operating cost).
 * Primary: gemini-3.5-flash-lite (fast low-latency free tier), Fallback: gemini-4-hydrogen.
 */
const FREE_FLASH_MODELS = ['gemini-3.5-flash-lite', 'gemini-4-hydrogen'] as const;

const TURN_RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    replyDe: {
      type: 'string',
      description:
        'Authentische Prüfer-Antwort auf Deutsch in der Sie-Form (2 bis 4 natürliche Sätze). Keine Bewertungen, kein Rollenbruch.',
    },
    readyForNextPart: {
      type: 'boolean',
      description:
        'true, wenn der aktuelle Prüfungsteil inhaltlich ausreichend abgedeckt wurde und zum nächsten Teil oder zur Auswertung übergegangen werden kann.',
    },
    examinerTipDe: {
      type: 'string',
      description:
        'Optionaler ganz kurzer stummer Hinweis (max. 12 Wörter) für das UI, z. B. "Tipp: Vergleichen Sie jetzt mit Ihrem Heimatland."',
    },
  },
  required: ['replyDe', 'readyForNextPart'],
};

const EVALUATION_RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    cefrEstimate: {
      type: 'string',
      description: 'z. B. "B1 (sicher)", "B1+ (stark)", "B2 (bestanden)" oder "B2 (noch festigen)"',
    },
    criteria: {
      type: 'object',
      properties: {
        ausdrucksfaehigkeit: {
          type: 'object',
          properties: {
            percent: { type: 'integer', description: '0 bis 100' },
            commentDe: {
              type: 'string',
              description: 'Konkreter Kommentar zu Wortschatz und Redemitteln auf Deutsch',
            },
          },
          required: ['percent', 'commentDe'],
        },
        aufgabenbewaeltigung: {
          type: 'object',
          properties: {
            percent: { type: 'integer', description: '0 bis 100' },
            commentDe: {
              type: 'string',
              description: 'Wurden alle Punkte abgedeckt? Aktiv reagiert und diskutiert?',
            },
          },
          required: ['percent', 'commentDe'],
        },
        formaleRichtigkeit: {
          type: 'object',
          properties: {
            percent: { type: 'integer', description: '0 bis 100' },
            commentDe: {
              type: 'string',
              description: 'Einschätzung zu Grammatik, Kasus, Verbposition und Satzbau',
            },
          },
          required: ['percent', 'commentDe'],
        },
        ausspracheFluessigkeit: {
          type: 'object',
          properties: {
            percent: { type: 'integer', description: '0 bis 100' },
            commentDe: {
              type: 'string',
              description: 'Hinweis zu Flüssigkeit & Ausdruck basierend auf dem erkannten Sprachtext',
            },
          },
          required: ['percent', 'commentDe'],
        },
      },
      required: [
        'ausdrucksfaehigkeit',
        'aufgabenbewaeltigung',
        'formaleRichtigkeit',
        'ausspracheFluessigkeit',
      ],
    },
    corrections: {
      type: 'array',
      description: '3 bis 5 konkrete Grammatik-/Ausdruckskorrekturen aus den Sätzen des Prüflings',
      items: {
        type: 'object',
        properties: {
          original: { type: 'string' },
          improved: { type: 'string' },
          explanationDe: { type: 'string' },
        },
        required: ['original', 'improved', 'explanationDe'],
      },
    },
    strengthsDe: {
      type: 'array',
      items: { type: 'string' },
    },
    nextStepsDe: {
      type: 'array',
      items: { type: 'string' },
    },
    summaryDe: {
      type: 'string',
      description: 'Motivierende, klare Gesamteinschätzung nach telc-Kriterien auf Deutsch (2–4 Sätze).',
    },
    summaryAr: {
      type: 'string',
      description:
        'Kurze, sehr verständliche Erklärung des Ergebnisses und konkrete Tipps auf Hocharabisch (العربية الفصحى, 3–5 Sätze).',
    },
  },
  required: [
    'cefrEstimate',
    'criteria',
    'corrections',
    'strengthsDe',
    'nextStepsDe',
    'summaryDe',
    'summaryAr',
  ],
};

/**
 * Lightweight in-memory server-side daily round tracker (5 rounds/user/day).
 * Keyed by `${normalizedUserKey}:${YYYY-MM-DD}`.
 */
export class ServerOralExamQuotaTracker {
  private readonly counts = new Map<string, number>();

  private key(userKey: string, date: Date = new Date()): string {
    return `${normalizeQuotaUserKey(userKey)}:${getDailyQuotaDateKey(date)}`;
  }

  private pruneOldDays(todayKey: string): void {
    if (this.counts.size < 200) return;
    for (const k of this.counts.keys()) {
      if (!k.endsWith(`:${todayKey}`)) {
        this.counts.delete(k);
      }
    }
  }

  getStatus(userKey: string, date: Date = new Date()) {
    const normalized = normalizeQuotaUserKey(userKey);
    const dateKey = getDailyQuotaDateKey(date);
    const usedToday = Math.min(
      MAX_DAILY_ORAL_EXAM_ROUNDS,
      this.counts.get(`${normalized}:${dateKey}`) ?? 0
    );
    const remainingToday = Math.max(0, MAX_DAILY_ORAL_EXAM_ROUNDS - usedToday);
    return {
      userKey: normalized,
      dateKey,
      usedToday,
      maxPerDay: MAX_DAILY_ORAL_EXAM_ROUNDS,
      remainingToday,
      limitReached: usedToday >= MAX_DAILY_ORAL_EXAM_ROUNDS,
      limitMessageDe: ORAL_EXAM_LIMIT_MESSAGE_DE,
      limitMessageAr: ORAL_EXAM_LIMIT_MESSAGE_AR,
    };
  }

  consumeRound(userKey: string, date: Date = new Date()) {
    const dateKey = getDailyQuotaDateKey(date);
    this.pruneOldDays(dateKey);
    const current = this.getStatus(userKey, date);
    if (current.limitReached) {
      return { allowed: false, status: current };
    }
    const nextUsed = current.usedToday + 1;
    this.counts.set(this.key(userKey, date), nextUsed);
    const remainingToday = Math.max(0, MAX_DAILY_ORAL_EXAM_ROUNDS - nextUsed);
    return {
      allowed: true,
      status: {
        ...current,
        usedToday: nextUsed,
        remainingToday,
        limitReached: nextUsed >= MAX_DAILY_ORAL_EXAM_ROUNDS,
      },
    };
  }
}

function getErrorStatus(err: unknown): number | undefined {
  if (!err || typeof err !== 'object') return undefined;
  const obj = err as Record<string, unknown>;
  if (typeof obj.status === 'number') return obj.status;
  if (typeof obj.code === 'number') return obj.code;
  return undefined;
}

function extractInteractionText(interaction: unknown): string {
  if (!interaction || typeof interaction !== 'object') return '';
  const rec = interaction as {
    output_text?: unknown;
    outputs?: Array<{ type?: string; text?: string }>;
  };
  if (typeof rec.output_text === 'string' && rec.output_text.trim()) {
    return rec.output_text.trim();
  }
  if (Array.isArray(rec.outputs)) {
    const joined = rec.outputs
      .filter((o) => o && typeof o.text === 'string')
      .map((o) => o.text!.trim())
      .filter(Boolean)
      .join('\n');
    if (joined) return joined;
  }
  return '';
}

function parseJsonObjectSafe(rawText: string): Record<string, unknown> | null {
  const cleaned = rawText
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  try {
    const parsed = JSON.parse(cleaned);
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : null;
  } catch {
    const start = cleaned.indexOf('{');
    const end = cleaned.lastIndexOf('}');
    if (start >= 0 && end > start) {
      try {
        const parsed = JSON.parse(cleaned.slice(start, end + 1));
        return parsed && typeof parsed === 'object'
          ? (parsed as Record<string, unknown>)
          : null;
      } catch {
        return null;
      }
    }
    return null;
  }
}

async function runFreeFlashStructuredInteraction(params: {
  systemInstruction: string;
  userPrompt: string;
  schema: Record<string, unknown>;
  thinkingLevel?: 'minimal' | 'low';
  timeoutMs?: number;
}): Promise<{ data: Record<string, unknown>; modelUsed: string }> {
  const apiKey = resolveGeminiApiKey();
  if (!apiKey) {
    throw new AssistantApiError(
      503,
      'Der KI-Prüfer ist auf diesem Server noch nicht konfiguriert (GEMINI_API_KEY fehlt).',
      'MISSING_API_KEY'
    );
  }

  const ai = createGeminiClient(apiKey);
  let lastErr: unknown;

  for (const model of FREE_FLASH_MODELS) {
    try {
      const interaction = await ai.interactions.create(
        {
          model,
          store: false,
          system_instruction: params.systemInstruction,
          input: params.userPrompt,
          generation_config: {
            thinking_level:
              model === 'gemini-3.5-flash-lite'
                ? params.thinkingLevel ?? 'minimal'
                : 'low',
            temperature: 0.45,
          },
          response_format: {
            type: 'text',
            mime_type: 'application/json',
            schema: params.schema,
          },
        },
        { signal: AbortSignal.timeout(params.timeoutMs ?? 15_000) }
      );

      const rawText = extractInteractionText(interaction);
      const parsed = parseJsonObjectSafe(rawText);
      if (parsed) {
        return { data: parsed, modelUsed: model };
      }

      throw new AssistantApiError(
        502,
        'Die Antwort des KI-Prüfers hatte ein unerwartetes Format. Bitte versuchen Sie es erneut.',
        'INVALID_JSON'
      );
    } catch (err) {
      if (err instanceof AssistantApiError) {
        throw err;
      }
      lastErr = err;
      const status = getErrorStatus(err);
      const msg = err instanceof Error ? err.message : String(err);

      if (
        status === 401 ||
        status === 403 ||
        /API_KEY_INVALID|API key not valid|PERMISSION_DENIED|UNAUTHENTICATED/i.test(msg)
      ) {
        throw new AssistantApiError(
          503,
          'Der KI-Prüfer konnte nicht authentifiziert werden (API-Schlüssel ungültig).',
          'AUTH_ERROR'
        );
      }

      // On 404 / 429 / 503 / model mismatch, try the next free Flash model in our chain
      if (
        status === 404 ||
        status === 429 ||
        status === 503 ||
        /model|not found|not supported|RESOURCE_EXHAUSTED|UNAVAILABLE/i.test(msg)
      ) {
        console.warn(`[OralExaminerAI] Model ${model} fallback triggered (${status ?? 'err'}): ${msg.slice(0, 160)}`);
        continue;
      }

      // Otherwise still try fallback model once before bubbling up
      console.warn(`[OralExaminerAI] Model ${model} error, trying next:`, msg.slice(0, 160));
    }
  }

  const lastStatus = getErrorStatus(lastErr);
  if (lastStatus === 429) {
    throw new AssistantApiError(
      429,
      'Der kostenlose KI-Prüfer ist gerade kurzzeitig stark ausgelastet. Bitte warten Sie 10 Sekunden und senden Sie Ihre Antwort erneut.',
      'UPSTREAM_RATE_LIMIT'
    );
  }

  console.error('[OralExaminerAI] All free Flash models failed:', lastErr);
  throw new AssistantApiError(
    502,
    'Der KI-Prüfer konnte gerade nicht erreicht werden. Bitte versuchen Sie es gleich noch einmal.',
    'UPSTREAM_ERROR'
  );
}

export async function runTelcOralExaminerTurn(
  req: OralExamTurnRequest
): Promise<OralExamTurnResponse> {
  const partMeta = ORAL_EXAM_PARTS[req.level][req.part];
  const suggestEnd = shouldSuggestPartTransition(
    req.level,
    req.part,
    req.candidateTurnIndex
  );

  const systemInstruction = [
    `Du bist Prof. Khalid als offizieller, freundlicher und realistischer telc-${req.level}-Prüfer im mündlichen GoGermany-Prüfungsstudio.`,
    'STRIKTE PRÜFUNGSREGELN:',
    '1. Bleibe während der laufenden Prüfung ZU 100 % in der Rolle des Prüfers/Gesprächspartners auf DEUTSCH in der höflichen SIE-FORM.',
    '2. Gib während des Gesprächs KEINE Grammatikkorrekturen, KEINE Punkte und KEIN Arabisch aus (das kommt erst in der Auswertung am Ende!).',
    '3. Reagiere direkt, authentisch und konkret auf das, was der Prüfling gerade gesagt hat.',
    '4. Halte deine Antwort realistisch kurz (2 bis 4 natürliche deutsche Sätze) und beende sie mit genau einer klaren Frage, einem Gegenargument oder einem konkreten Planungs-Impuls.',
    `5. Aktueller Prüfungsteil: telc ${req.level} — ${partMeta.titleDe} (ca. ${partMeta.durationMinutes} Min.).`,
    `6. Spezifische Rollenanweisung: ${req.examinerDirective}`,
    suggestEnd
      ? '7. Der Prüfling hat in diesem Teil bereits mehrere Beiträge geleistet. Schließe den Gedanken rund ab (z. B. kurzes Fazit oder Bestätigung der Einigung) und setze readyForNextPart auf true.'
      : '7. Führe das Gespräch aktiv weiter und setze readyForNextPart auf false, es sei denn, alle Leitpunkte wurden bereits vollständig und eindeutig geklärt.',
  ].join('\n');

  const historyLines = req.history
    .slice(-12)
    .map((m) => `${m.role === 'examiner' ? 'Prüfer' : 'Prüfling'}: ${m.text}`)
    .join('\n');

  const counterArgsBlock =
    Array.isArray(req.examinerCounterArguments) && req.examinerCounterArguments.length > 0
      ? [
          'Themenspezifische Gegenargumente / Einwände, die du als Prüfer gezielt einsetzen kannst:',
          ...req.examinerCounterArguments.map((arg, idx) => `- (${idx + 1}) ${arg}`),
        ].join('\n')
      : '';

  const userPrompt = [
    `Thema: ${req.scenarioTitle}`,
    `Impuls/Situation/Text:\n${req.scenarioImpulse}`,
    `Leitpunkte: ${req.guidingPoints.join(' | ')}`,
    counterArgsBlock,
    '',
    'Bisheriger Gesprächsverlauf:',
    historyLines || '(Beginn des Prüfungsteils)',
    '',
    `Aktueller Beitrag des Prüflings (Beitrag Nr. ${req.candidateTurnIndex}):`,
    req.candidateMessage,
    '',
    'Antworte jetzt strikt als JSON gemäß Schema.',
  ]
    .filter(Boolean)
    .join('\n');

  const { data, modelUsed } = await runFreeFlashStructuredInteraction({
    systemInstruction,
    userPrompt,
    schema: TURN_RESPONSE_SCHEMA,
    thinkingLevel: 'minimal',
    timeoutMs: 14_000,
  });

  const replyDe =
    typeof data.replyDe === 'string' && data.replyDe.trim().length > 0
      ? data.replyDe.trim()
      : 'Vielen Dank für Ihre Ausführung. Könnten Sie diesen Punkt noch etwas genauer begründen und ein Beispiel nennen?';

  const readyForNextPart =
    typeof data.readyForNextPart === 'boolean'
      ? data.readyForNextPart || suggestEnd
      : suggestEnd;

  const examinerTipDe =
    typeof data.examinerTipDe === 'string' && data.examinerTipDe.trim()
      ? data.examinerTipDe.trim().slice(0, 120)
      : undefined;

  return {
    replyDe,
    readyForNextPart,
    examinerTipDe,
    modelUsed,
  };
}

export async function evaluateTelcOralExamSession(
  req: OralExamEvaluateRequest
): Promise<OralExamEvaluation> {
  const partsSummary = req.partsCovered
    .map((p) => ORAL_EXAM_PARTS[req.level][p].titleDe)
    .join(', ');

  const transcriptText = req.transcript
    .slice(-36)
    .map(
      (entry) =>
        `[Teil ${entry.part}] ${entry.role === 'examiner' ? 'Prüfer' : 'Prüfling'}: ${entry.text}`
    )
    .join('\n');

  const systemInstruction = [
    `Du bist ein erfahrener, fairer telc-${req.level}-Prüfer und Deutsch-Dozent (GoGermany · Prof. Khalid).`,
    `Bewerte das folgende mündliche Prüfungsgespräch streng, aber ermutigend nach den offiziellen telc-${req.level}-Kriterien:`,
    '1. Ausdrucksfähigkeit (Wortschatz, Redemittel, Differenzierung)',
    '2. Aufgabenbewältigung (Alle Leitpunkte abgedeckt? Reagiert? Diskutiert / geeinigt?)',
    '3. Formale Richtigkeit (Grammatik, Kasus, Verbposition, Satzbau)',
    '4. Aussprache & Flüssigkeit (ehrliche Einschätzung anhand des erkannten Sprachtexts & Redeflusses)',
    '',
    'WICHTIG:',
    '- Zitiere in "corrections" ECHTE fehlerhafte oder ausbaufähige Sätze aus den Beiträgen des Prüflings und gib jeweils eine verbesserte B1/B2-Musterformulierung + kurze deutsche Erklärung an.',
    '- Erfinde keine Beiträge, die nicht im Transkript stehen.',
    '- Schreibe "summaryDe" klar auf Deutsch und "summaryAr" klar, warmherzig und didaktisch hilfreich auf Hocharabisch (العربية الفصحى).',
  ].join('\n');

  const scenarioDetailLines = req.scenarioSummaries
    .map((s) => {
      const gp =
        Array.isArray(s.guidingPoints) && s.guidingPoints.length > 0
          ? ` [Leitpunkte: ${s.guidingPoints.join('; ')}]`
          : '';
      return `Teil ${s.part}: ${s.title}${gp}`;
    })
    .join(' · ');

  const userPrompt = [
    `Prüfungsniveau: telc ${req.level}`,
    `Modus: ${req.mode === 'full' ? 'Komplette Prüfung (Teil 1–3)' : 'Einzelner Teil'}`,
    `Absolvierte Teile: ${partsSummary}`,
    `Behandelte Themen: ${scenarioDetailLines}`,
    `Sprachfluss-Statistik aus dem erkannten Text: ${req.fluencyStats.candidateTurns} Beiträge, ${req.fluencyStats.totalWords} Wörter gesamt (Ø ${req.fluencyStats.avgWordsPerTurn} Wörter/Beitrag), ${req.fluencyStats.voiceTurns} per Mikrofon, erkannte Konnektoren: ${req.fluencyStats.connectorsUsed.join(', ') || 'keine'}.`,
    '',
    'Prüfungs-Transkript:',
    transcriptText || '(Kein Transkript vorhanden)',
    '',
    'Erstelle jetzt die vollständige telc-Auswertung strikt als JSON gemäß Schema.',
  ].join('\n');

  const { data } = await runFreeFlashStructuredInteraction({
    systemInstruction,
    userPrompt,
    schema: EVALUATION_RESPONSE_SCHEMA,
    thinkingLevel: 'low',
    timeoutMs: 22_000,
  });

  return normalizeOralExamEvaluation(
    data,
    req.level,
    req.mode,
    req.partsCovered,
    req.fluencyStats
  );
}
