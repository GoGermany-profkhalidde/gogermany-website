import {
  AssistantApiError,
  createGeminiClient,
  resolveGeminiApiKey,
} from './aiAssistant.ts';

export type ServerInfographicLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';

export interface ServerInfographicEntry {
  term: string;
  explanation: string;
}

export interface ServerInfographicCardResult {
  level: ServerInfographicLevel;
  topicLabel: string;
  title: string;
  subtitle: string;
  leftColumn: {
    title: string;
    items: ServerInfographicEntry[];
  };
  rightColumn: {
    title: string;
    items: ServerInfographicEntry[];
  };
  examples: string[];
  seed: number;
}

const VALID_LEVELS = new Set<ServerInfographicLevel>(['A1', 'A2', 'B1', 'B2', 'C1']);
const DEPRECATED_MODEL_RE = /gemini-1\.5|gemini-pro\b|gemini-2\.0|gemini-2\.5-flash$/i;

interface InfographicModelCandidate {
  model: string;
  thinkingLevel?: 'minimal' | 'low';
}

function getInfographicModelCandidates(): InfographicModelCandidate[] {
  const list: InfographicModelCandidate[] = [];
  const rawCustom = (process.env.GEMINI_MODEL || '').trim();
  const customMatch = rawCustom.match(/^(?:models\/)?(gemini-[a-z0-9][a-z0-9._-]{2,60})$/i);
  if (customMatch?.[1] && !DEPRECATED_MODEL_RE.test(customMatch[1])) {
    list.push({ model: customMatch[1] });
  }
  const defaults: InfographicModelCandidate[] = [
    { model: 'gemini-3.5-flash-lite', thinkingLevel: 'minimal' },
    { model: 'gemini-4-hydrogen', thinkingLevel: 'low' },
    { model: 'gemini-3.1-flash-lite', thinkingLevel: 'minimal' },
  ];
  for (const spec of defaults) {
    if (!list.some((existing) => existing.model === spec.model)) {
      list.push(spec);
    }
  }
  return list;
}

const INFOGRAPHIC_JSON_SCHEMA = {
  type: 'object',
  properties: {
    title: {
      type: 'string',
      description: 'Große, prägnante Hauptüberschrift der Infografik-Lernkarte auf Deutsch (max. 48 Zeichen).',
    },
    subtitle: {
      type: 'string',
      description: 'Kurzer erklärender Untertitel mit dem GER-Niveau in Klammern, z. B. "Häufige Ausdrücke für Alltag & Prüfung (B2)".',
    },
    leftColumn: {
      type: 'object',
      properties: {
        title: {
          type: 'string',
          description: 'Klarer Titel der linken (blauen) Spalte (max. 34 Zeichen).',
        },
        items: {
          type: 'array',
          description: 'Genau 5 kompakte Lern-Einträge für die linke Spalte.',
          items: {
            type: 'object',
            properties: {
              term: {
                type: 'string',
                description: 'Schlüsselbegriff, Ausdruck, Präposition oder Regel (kurz & fett darstellbar).',
              },
              explanation: {
                type: 'string',
                description: 'Knappe, sofort verständliche Erklärung ohne führenden Pfeil (der Pfeil → wird im Layout automatisch ergänzt).',
              },
            },
            required: ['term', 'explanation'],
          },
        },
      },
      required: ['title', 'items'],
    },
    rightColumn: {
      type: 'object',
      properties: {
        title: {
          type: 'string',
          description: 'Klarer Titel der rechten (roten) Spalte als sinnvolles Gegenstück zur linken Spalte (max. 34 Zeichen).',
        },
        items: {
          type: 'array',
          description: 'Genau 5 kompakte Lern-Einträge für die rechte Spalte.',
          items: {
            type: 'object',
            properties: {
              term: {
                type: 'string',
                description: 'Schlüsselbegriff, Ausdruck, Präposition oder Regel (kurz & fett darstellbar).',
              },
              explanation: {
                type: 'string',
                description: 'Knappe, sofort verständliche Erklärung ohne führenden Pfeil.',
              },
            },
            required: ['term', 'explanation'],
          },
        },
      },
      required: ['title', 'items'],
    },
    examples: {
      type: 'array',
      description: 'Genau 3 klare, natürliche deutsche Beispielsätze im Kontext. Markiere den wichtigsten Kernbegriff pro Satz mit **...** (Markdown-Fettung).',
      items: {
        type: 'string',
      },
    },
  },
  required: ['title', 'subtitle', 'leftColumn', 'rightColumn', 'examples'],
};

function sanitizeText(raw: unknown, maxLen: number): string {
  if (typeof raw !== 'string') return '';
  return raw.replace(/\s+/g, ' ').trim().slice(0, maxLen);
}

function normalizeLevel(raw: unknown): ServerInfographicLevel {
  const upper = typeof raw === 'string' ? raw.trim().toUpperCase() : '';
  if (VALID_LEVELS.has(upper as ServerInfographicLevel)) {
    return upper as ServerInfographicLevel;
  }
  return 'B1';
}

function extractGeminiErrorStatus(err: unknown): number | undefined {
  if (!err || typeof err !== 'object') return undefined;
  const e = err as Record<string, unknown>;
  if (typeof e.status === 'number') return e.status;
  if (typeof e.code === 'number') return e.code;
  return undefined;
}

function extractTextFromInteraction(interaction: unknown): string {
  if (!interaction || typeof interaction !== 'object') return '';
  const obj = interaction as {
    outputs?: Array<{ type?: string; text?: string }>;
    steps?: Array<{
      type?: string;
      text?: string;
      content?: Array<{ type?: string; text?: string }>;
    }>;
    text?: string;
  };

  if (Array.isArray(obj.steps) && obj.steps.length > 0) {
    const parts: string[] = [];
    for (const step of obj.steps) {
      if (!step || typeof step !== 'object') continue;
      if (step.type === 'thought') continue;
      if (Array.isArray(step.content)) {
        for (const chunk of step.content) {
          if (chunk && chunk.type === 'text' && typeof chunk.text === 'string') {
            parts.push(chunk.text);
          }
        }
      } else if (typeof step.text === 'string') {
        parts.push(step.text);
      }
    }
    const joined = parts.join('\n').trim();
    if (joined) return joined;
  }

  if (Array.isArray(obj.outputs)) {
    const textOutputs = obj.outputs
      .filter((o) => o && o.type === 'text' && typeof o.text === 'string')
      .map((o) => o.text || '');
    const joined = textOutputs.join('\n').trim();
    if (joined) return joined;
  }

  return typeof obj.text === 'string' ? obj.text.trim() : '';
}

function parseJsonObject(rawText: string): Record<string, unknown> {
  const trimmed = rawText.trim();
  const fenced = trimmed.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
  try {
    const parsed = JSON.parse(fenced);
    if (parsed && typeof parsed === 'object') {
      return parsed as Record<string, unknown>;
    }
  } catch {
    const start = fenced.indexOf('{');
    const end = fenced.lastIndexOf('}');
    if (start >= 0 && end > start) {
      const parsed = JSON.parse(fenced.slice(start, end + 1));
      if (parsed && typeof parsed === 'object') {
        return parsed as Record<string, unknown>;
      }
    }
  }
  throw new Error('KI-Antwort enthielt kein gültiges JSON-Objekt.');
}

function cleanColumnItems(rawItems: unknown): ServerInfographicEntry[] {
  if (!Array.isArray(rawItems)) return [];
  const cleaned: ServerInfographicEntry[] = [];
  for (const entry of rawItems) {
    if (!entry || typeof entry !== 'object') continue;
    const rec = entry as Record<string, unknown>;
    const term = sanitizeText(rec.term, 88);
    const explanation = sanitizeText(rec.explanation, 140)
      .replace(/^[→\-–•:]+\s*/, '')
      .trim();
    if (!term || !explanation) continue;
    cleaned.push({ term, explanation });
    if (cleaned.length === 5) break;
  }
  return cleaned;
}

export async function generateInfographicCardWithAi(
  rawBody: unknown
): Promise<ServerInfographicCardResult> {
  const apiKey = resolveGeminiApiKey();
  if (!apiKey) {
    throw new AssistantApiError(
      401,
      'Der Gemini API-Schlüssel ist auf dem Server nicht konfiguriert (GEMINI_API_KEY fehlt).',
      'API_KEY_MISSING'
    );
  }

  const body =
    rawBody && typeof rawBody === 'object' ? (rawBody as Record<string, unknown>) : {};
  const level = normalizeLevel(body.level);
  const topicLabel =
    sanitizeText(body.customTopic, 110) ||
    sanitizeText(body.topicLabel, 110) ||
    'Redewendungen & Umgangssprache';
  const rawSeed =
    typeof body.seed === 'number' && Number.isFinite(body.seed)
      ? Math.abs(Math.floor(body.seed)) % 2147483647
      : Math.floor(Math.random() * 2147483646) + 1;

  const levelInstructions: Record<ServerInfographicLevel, string> = {
    A1: 'Absolute Anfänger (A1): sehr einfache Alltagswörter, kurze klare Hauptsätze im Präsens (5–8 Wörter), keine Fachbegriffe.',
    A2: 'Grundlagen (A2): einfache, alltagsnahe Erklärungen, klare kurze Beispielsätze aus Alltag, Schule, Einkaufen und Freizeit.',
    B1: 'Mittelstufe (telc/Goethe B1): prüfungsrelevante Alltagssprache, klare Strukturierung, natürliche Beispielsätze.',
    B2: 'Fortgeschrittene (telc/Goethe B2): präzise Berufs-, Alltags- und Prüfungsausdrücke, idiomatische Wendungen und klare Kontraste.',
    C1: 'Hochschule & Profi (telc C1 / Goethe C1): gehobener, präziser, differenzierter Sprachgebrauch mit klaren stilistischen Nuancen.',
  };

  const prompt = `Du bist Prof. Khalids DaF-Didaktik-Redakteur bei GoGermany (www.gogermany.club).
Erstelle den Inhalt für eine hochwertige, sofort verständliche vertikale Infografik-Lernkarte (Social-Media- & Unterrichtsposter im Stil eines übersichtlichen Zwei-Spalten-Lernposters).

VORGABEN:
- GER-Niveau: ${level} (${levelInstructions[level]})
- Lernthema: ${topicLabel}
- Variations-Seed: ${rawSeed} (erzeuge bei jedem Seed frische, abwechslungsreiche und praxisnahe Beispiele!)

STRUKTUR & QUALITÄTSREGELN:
1. "title": Kurze, starke Überschrift zum Thema (max. 45 Zeichen, ohne Niveau-Klammer).
2. "subtitle": Kurzer erklärender Untertitel mit "(${level})" am Ende (max. 75 Zeichen).
3. "leftColumn" & "rightColumn": Zwei didaktisch klar getrennte Spalten (z. B. Gruppe A vs. Gruppe B, Akkusativ vs. Dativ, Alltag vs. Beruf, Hauptsatz vs. Nebensatz, Bedeutung 1 vs. Bedeutung 2).
   - Jede Spalte hat einen kurzen, klaren Titel (max. 32 Zeichen).
   - Jede Spalte enthält GENAU 5 präzise Einträge mit "term" (kurzer fetter Begriff, max. 38 Zeichen) und "explanation" (sehr knappe, klare Erklärung, max. 68 Zeichen, OHNE Pfeil am Anfang).
   - Keine Duplikate zwischen linker und rechter Spalte!
4. "examples": GENAU 3 natürliche, korrekte deutsche Beispielsätze im Kontext, die Begriffe aus beiden Spalten aufgreifen. Markiere den jeweiligen Schlüsselbegriff in jedem Satz mit **...** (z. B. "Ich **drücke dir fest die Daumen** für die Prüfung!").
5. Schreibe 100 % korrektes, idiomatisches Deutsch mit korrekter Rechtschreibung (Umlaute ä/ö/ü/ß).

Gib ausschließlich das reine JSON-Objekt gemäß Schema zurück.`;

  const ai = createGeminiClient(apiKey);
  const candidates = getInfographicModelCandidates();
  let lastError: unknown;
  let lastStatus: number | undefined;
  let lastModel = candidates[0]?.model || 'gemini-3.5-flash-lite';

  for (const candidate of candidates) {
    lastModel = candidate.model;
    try {
      const interaction = await ai.interactions.create(
        {
          model: candidate.model,
          input: prompt,
          store: false,
          response_format: {
            type: 'text',
            mime_type: 'application/json',
            schema: INFOGRAPHIC_JSON_SCHEMA,
          },
          generation_config: {
            ...(candidate.thinkingLevel
              ? { thinking_level: candidate.thinkingLevel }
              : {}),
            temperature: 0.85,
          },
        },
        { signal: AbortSignal.timeout(18_000) }
      );

      const rawText = extractTextFromInteraction(interaction);
      if (!rawText) {
        lastError = new Error(`Leere Antwort von Modell ${candidate.model}`);
        continue;
      }

      const parsed = parseJsonObject(rawText);
      const title = sanitizeText(parsed.title, 100);
      const rawSubtitle = sanitizeText(parsed.subtitle, 140);
      const leftRec =
        parsed.leftColumn && typeof parsed.leftColumn === 'object'
          ? (parsed.leftColumn as Record<string, unknown>)
          : null;
      const rightRec =
        parsed.rightColumn && typeof parsed.rightColumn === 'object'
          ? (parsed.rightColumn as Record<string, unknown>)
          : null;

      const leftTitle = sanitizeText(leftRec?.title, 60);
      const rightTitle = sanitizeText(rightRec?.title, 60);
      const leftItems = cleanColumnItems(leftRec?.items);
      const rightItems = cleanColumnItems(rightRec?.items);
      const examples = Array.isArray(parsed.examples)
        ? parsed.examples
            .map((e) => sanitizeText(e, 220))
            .filter(Boolean)
            .slice(0, 3)
        : [];

      if (
        title &&
        leftTitle &&
        rightTitle &&
        leftItems.length >= 4 &&
        rightItems.length >= 4 &&
        examples.length >= 2
      ) {
        const subtitle = new RegExp(`\\(${level}\\)`, 'i').test(rawSubtitle)
          ? rawSubtitle
          : `${rawSubtitle || 'Kompakte Übersicht für den Unterricht'} (${level})`;

        return {
          level,
          topicLabel,
          title,
          subtitle,
          leftColumn: { title: leftTitle, items: leftItems },
          rightColumn: { title: rightTitle, items: rightItems },
          examples,
          seed: rawSeed,
        };
      }

      lastError = new Error(`Unvollständige Karten-Struktur von Modell ${candidate.model}.`);
    } catch (err) {
      if (err instanceof AssistantApiError) {
        throw err;
      }
      lastError = err;
      const status = extractGeminiErrorStatus(err);
      lastStatus = status;
      const msg = err instanceof Error ? err.message : String(err ?? 'Unbekannter Fehler');

      if (
        status === 401 ||
        status === 403 ||
        /API_KEY_INVALID|API key not valid|PERMISSION_DENIED|UNAUTHENTICATED/i.test(msg)
      ) {
        throw new AssistantApiError(
          401,
          'Gemini API-Schlüssel ungültig oder nicht autorisiert (401).',
          'AUTH_ERROR'
        );
      }

      if (status === 429 || /RESOURCE_EXHAUSTED|quota/i.test(msg)) {
        throw new AssistantApiError(
          429,
          'Das KI-Kontingent ist kurzzeitig ausgelastet (429).',
          'RATE_LIMITED'
        );
      }

      console.warn(
        `[GoGermany InfographicCard] Model ${candidate.model} failed (${status ?? 'err'}), trying next fallback:`,
        msg.slice(0, 180)
      );
    }
  }

  const finalMsg =
    lastError instanceof Error ? lastError.message : String(lastError ?? 'Unbekannter Fehler');
  if (lastStatus === 404 || /NOT_FOUND|not found|is no longer available/i.test(finalMsg)) {
    throw new AssistantApiError(
      404,
      `KI-Modell ${lastModel} nicht verfügbar (404).`,
      'MODEL_NOT_FOUND'
    );
  }
  if (lastStatus === 503 || /UNAVAILABLE|high demand|overloaded/i.test(finalMsg)) {
    throw new AssistantApiError(
      503,
      'KI-Modell kurzzeitig überlastet (503).',
      'SERVICE_UNAVAILABLE'
    );
  }
  if (/AbortError|TimeoutError|timed out|timeout/i.test(finalMsg)) {
    throw new AssistantApiError(504, 'KI-Zeitüberschreitung (Timeout).', 'TIMEOUT');
  }
  throw new AssistantApiError(
    502,
    `Infografik-Karte konnte nicht generiert werden (${finalMsg.slice(0, 140)}).`,
    'UPSTREAM_ERROR'
  );
}
