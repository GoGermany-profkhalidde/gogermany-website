import { ThinkingLevel, Type, type Schema } from '@google/genai';
import {
  AssistantApiError,
  createGeminiClient,
  resolveGeminiApiKey,
} from './aiAssistant.ts';

export type ServerDailyVocabLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
export type ServerDailyVocabPartOfSpeech = 'Nomen' | 'Verb' | 'Adjektiv' | 'Ausdruck';

export interface ServerDailyVocabItem {
  index: number;
  word: string;
  baseLemma: string;
  partOfSpeech: ServerDailyVocabPartOfSpeech;
  explanationDe: string;
  exampleDe: string;
  arabic: string;
  clozeSentence: string;
  clozeAnswer: string;
}

export interface ServerDailyVocabResult {
  level: ServerDailyVocabLevel;
  topicLabel: string;
  seed: number;
  items: ServerDailyVocabItem[];
}

const VALID_LEVELS = new Set<ServerDailyVocabLevel>(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']);
const VALID_POS = new Set<ServerDailyVocabPartOfSpeech>([
  'Nomen',
  'Verb',
  'Adjektiv',
  'Ausdruck',
]);

interface DailyVocabModelCandidate {
  model: string;
  thinkingLevel?: ThinkingLevel;
}

const DEPRECATED_MODEL_RE = /gemini-1\.5|gemini-pro\b|gemini-2\.0/i;

function getDailyVocabModelCandidates(): DailyVocabModelCandidate[] {
  const list: DailyVocabModelCandidate[] = [];
  const rawCustom = (process.env.GEMINI_MODEL || '').trim();
  const customMatch = rawCustom.match(/^(?:models\/)?(gemini-[a-z0-9][a-z0-9._-]{2,60})$/i);
  if (customMatch?.[1] && !DEPRECATED_MODEL_RE.test(customMatch[1])) {
    list.push({ model: customMatch[1] });
  }
  const defaults: DailyVocabModelCandidate[] = [
    { model: 'gemini-3.5-flash-lite', thinkingLevel: ThinkingLevel.MINIMAL },
    { model: 'gemini-helium', thinkingLevel: ThinkingLevel.MINIMAL },
    { model: 'gemini-4-hydrogen', thinkingLevel: ThinkingLevel.MINIMAL },
  ];
  for (const spec of defaults) {
    if (!list.some((existing) => existing.model === spec.model)) {
      list.push(spec);
    }
  }
  return list;
}

function extractGeminiErrorStatus(err: unknown): number | undefined {
  if (!err || typeof err !== 'object') return undefined;
  const e = err as Record<string, unknown>;
  if (typeof e.status === 'number') return e.status;
  if (typeof e.code === 'number') return e.code;
  return undefined;
}

const DAILY_VOCAB_A1_RESPONSE_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    items: {
      type: Type.ARRAY,
      description: 'Genau 15 ganz leichte A1-Anfänger-Alltagswörter auf Deutsch.',
      items: {
        type: Type.OBJECT,
        properties: {
          word: {
            type: Type.STRING,
            description:
              'Exaktes A1-Format: bei Nomen IMMER Artikel (der/die/das kleingeschrieben) + Plural (z. B. "der Tisch, die Tische"), bei Verben IMMER Infinitiv + Präsens "ich ... / er ..." (z. B. "kaufen · ich kaufe / er kauft"), bei Adjektiven mit Gegenteil (z. B. "groß ↔ klein").',
          },
          baseLemma: {
            type: Type.STRING,
            description: 'Grundform des Wortes ohne Artikel oder Zusatz (z. B. "Tisch", "kaufen", "groß").',
          },
          partOfSpeech: {
            type: Type.STRING,
            enum: ['Nomen', 'Verb', 'Adjektiv', 'Ausdruck'],
          },
          explanationDe: {
            type: Type.STRING,
            description: 'Einfache deutsche Hilfe aus NUR 2 bis 4 ganz leichten Wörtern (z. B. "Möbel im Zimmer" oder "Essen am Morgen").',
          },
          exampleDe: {
            type: Type.STRING,
            description: 'Kurzer A1-Beispielsatz im Präsens mit ca. 5 bis 8 einfachen Wörtern (ohne verschachtelte Nebensätze).',
          },
          arabic: {
            type: Type.STRING,
            description: 'Klare, präzise arabische Übersetzung auf modernem Hocharabisch.',
          },
          clozeSentence: {
            type: Type.STRING,
            description: 'Kurzer, leichter A1-Lückensatz im Präsens (5–8 Wörter) mit genau einer Lücke "_____".',
          },
          clozeAnswer: {
            type: Type.STRING,
            description: 'Exaktes leichtes Wort für die Lücke "_____" im clozeSentence.',
          },
        },
        required: [
          'word',
          'baseLemma',
          'partOfSpeech',
          'explanationDe',
          'exampleDe',
          'arabic',
          'clozeSentence',
          'clozeAnswer',
        ],
      },
    },
  },
  required: ['items'],
};

const DAILY_VOCAB_RESPONSE_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    items: {
      type: Type.ARRAY,
      description: 'Genau 15 einzigartige deutsche Vokabeln für das gewählte GER-Niveau.',
      items: {
        type: Type.OBJECT,
        properties: {
          word: {
            type: Type.STRING,
            description:
              'Das deutsche Wort im exakten Format: bei Nomen mit Artikel und Plural (z. B. "der Termin, die Termine"), bei Verben mit Infinitiv – Präteritum – Perfekt (z. B. "bewerben – bewarb – hat beworben"), bei Adjektiven mit Gegenteil (z. B. "zuverlässig ↔ unzuverlässig").',
          },
          baseLemma: {
            type: Type.STRING,
            description: 'Grundform des Wortes ohne Zusatz (z. B. "Termin", "bewerben", "zuverlässig").',
          },
          partOfSpeech: {
            type: Type.STRING,
            enum: ['Nomen', 'Verb', 'Adjektiv', 'Ausdruck'],
          },
          explanationDe: {
            type: Type.STRING,
            description: 'Kurze, klare deutsche Erklärung passend zum gewählten GER-Niveau (1 kurzer Satz).',
          },
          exampleDe: {
            type: Type.STRING,
            description: 'Natürlicher, alltags- bzw. telc/Goethe-prüfungsrelevanter Beispielsatz auf Deutsch.',
          },
          arabic: {
            type: Type.STRING,
            description: 'Präzise, saubere arabische Übersetzung des Wortes (auf Hocharabisch).',
          },
          clozeSentence: {
            type: Type.STRING,
            description:
              'Ein kurzer deutscher Lückensatz mit genau einer Lücke "_____" für das Schüler-Übungsblatt, in dem das Zielwort eindeutig passt.',
          },
          clozeAnswer: {
            type: Type.STRING,
            description: 'Exakte korrekte Form für die Lücke "_____" im clozeSentence (ohne Artikel-Duplikate, falls der Artikel schon davor steht).',
          },
        },
        required: [
          'word',
          'baseLemma',
          'partOfSpeech',
          'explanationDe',
          'exampleDe',
          'arabic',
          'clozeSentence',
          'clozeAnswer',
        ],
      },
    },
  },
  required: ['items'],
};

function sanitizeText(raw: unknown, maxLen: number): string {
  if (typeof raw !== 'string') return '';
  return raw.replace(/\s+/g, ' ').trim().slice(0, maxLen);
}

function normalizeLevel(raw: unknown): ServerDailyVocabLevel {
  const upper = typeof raw === 'string' ? raw.trim().toUpperCase() : '';
  if (VALID_LEVELS.has(upper as ServerDailyVocabLevel)) {
    return upper as ServerDailyVocabLevel;
  }
  return 'B1';
}

function normalizePartOfSpeech(raw: unknown): ServerDailyVocabPartOfSpeech {
  const s = typeof raw === 'string' ? raw.trim() : '';
  if (VALID_POS.has(s as ServerDailyVocabPartOfSpeech)) {
    return s as ServerDailyVocabPartOfSpeech;
  }
  return 'Nomen';
}

function sanitizeExcludeWords(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const cleaned: string[] = [];
  for (const item of raw) {
    if (typeof item !== 'string') continue;
    const text = item.replace(/\s+/g, ' ').trim().slice(0, 80);
    if (!text) continue;
    const key = text.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    cleaned.push(text);
    if (cleaned.length >= 250) break;
  }
  return cleaned;
}

function parseJsonPayload(rawText: string): { items?: unknown[] } {
  const trimmed = rawText.trim();
  const fenced = trimmed.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
  try {
    const parsed = JSON.parse(fenced);
    if (parsed && typeof parsed === 'object') {
      return parsed as { items?: unknown[] };
    }
  } catch {
    const start = fenced.indexOf('{');
    const end = fenced.lastIndexOf('}');
    if (start >= 0 && end > start) {
      const parsed = JSON.parse(fenced.slice(start, end + 1));
      if (parsed && typeof parsed === 'object') {
        return parsed as { items?: unknown[] };
      }
    }
  }
  throw new Error('Antwort der KI enthielt kein gültiges JSON-Objekt.');
}

function ensureClozeBlank(clozeSentence: string, clozeAnswer: string, fallbackExample: string): string {
  if (clozeSentence.includes('_____')) {
    return clozeSentence;
  }
  if (clozeAnswer) {
    const escaped = clozeAnswer.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`\\b${escaped}\\b`, 'i');
    if (regex.test(fallbackExample)) {
      return fallbackExample.replace(regex, '_____');
    }
  }
  return clozeSentence ? `${clozeSentence} _____` : `Bitte ergänzen Sie: _____`;
}

export async function generateDailyVocabWithAi(rawBody: unknown): Promise<ServerDailyVocabResult> {
  const apiKey = resolveGeminiApiKey();
  if (!apiKey) {
    throw new AssistantApiError(
      401,
      'Der Gemini API-Schlüssel ist auf dem Server nicht konfiguriert (GEMINI_API_KEY fehlt).',
      'API_KEY_MISSING'
    );
  }

  const body = rawBody && typeof rawBody === 'object' ? (rawBody as Record<string, unknown>) : {};
  const level = normalizeLevel(body.level);
  const topicLabel =
    sanitizeText(body.customTopic, 120) ||
    sanitizeText(body.topicLabel, 120) ||
    'Zufällig (Alltag/Prüfung)';
  const excludeWords = sanitizeExcludeWords(body.excludeWords);
  const rawSeed = typeof body.seed === 'number' && Number.isFinite(body.seed)
    ? Math.abs(Math.floor(body.seed)) % 2147483647
    : Math.floor(Math.random() * 2147483646) + 1;

  const levelGuidance: Record<ServerDailyVocabLevel, string> = {
    A1: 'Anfänger-Wortschatz (Goethe/telc A1): sehr einfache, konkrete Alltagswörter, kurze klare Erklärungen im Präsens.',
    A2: 'Grundlagen-Wortschatz (Goethe/telc A2): Alltag, Termine, Einkaufen, Familie, Arbeit; einfache Erklärungen und klare Sätze.',
    B1: 'Zertifikat Deutsch / telc B1: typische Prüfungs- und Alltagswörter (Meinung, Beruf, Gesundheit, Wohnen, Beschwerde, Planung).',
    B2: 'telc B2 / Goethe B2: gehobener Alltags-, Berufs- und Prüfungswortschatz, präzise Verben, Nomen-Verb-Nahe Ausdrücke und Adjektive.',
    C1: 'telc C1 Hochschule / Goethe C1: anspruchsvoller akademischer, gesellschaftlicher und beruflicher Wortschatz mit feinen Nuancen.',
    C2: 'Goethe C2 / GDS: idiomatischer, bildungssprachlicher und hochpräziser Wortschatz auf muttersprachlichem Niveau.',
  };

  const excludeSection =
    excludeWords.length > 0
      ? `\nVERBOTENE / BEREITS GENUTZTE WÖRTER (KEINES davon darf heute vorkommen oder wiederholt werden!):\n${excludeWords.join(', ')}\n`
      : '';

  const prompt =
    level === 'A1'
      ? `Du bist Prof. Khalids erfahrener DaF-Lehrer für absolute Anfänger (A1) bei GoGermany (gogermany.club).
Erstelle für den speziellen „A1-Anfänger-Modus“ ein ganz leichtes, freundliches Tages-Set mit GENAU 15 einzigartigen deutschen Alltagswörtern.

STRENGE A1-ANFÄNGER-REGELN:
- GER-Niveau: A1 (Anfänger – nur ganz einfache, konkrete Alltagswörter, KEINE schwierigen Grammatikbegriffe, KEINE Fachsprache!).
- Themenbereich: ${topicLabel}
- Zufalls-Seed für Abwechslung: ${rawSeed}
- Wortarten-Mischung innerhalb der 15 Wörter: GENAU 8–9 konkrete Nomen (ausgewogen mit "der", "die" und "das", damit Artikel geübt werden können!), 4–5 einfache Alltagsverben und 2–3 ganz leichte Adjektive.
- FORMATPFLICHT für das Feld "word":
  * Nomen: IMMER mit bestimmtem Artikel (der / die / das) + Plural, z. B. "der Tisch, die Tische", "die Lampe, die Lampen", "das Brot, die Brote".
  * Verben: KEIN Präteritum und KEIN Perfekt! IMMER Infinitiv + einfache Präsensform "ich ... / er ...", z. B. "kaufen · ich kaufe / er kauft" oder "essen · ich esse / er isst".
  * Adjektive: ganz leicht mit einfachem Gegenteil, z. B. "groß ↔ klein" oder "kalt ↔ warm".
- "explanationDe" (Einfache Hilfe auf Deutsch): NUR 2 bis 4 ganz leichte Wörter (KEIN langer Satz!), z. B. "Gegenstand im Zimmer", "Essen am Morgen", "etwas kaufen".
- "exampleDe" (Kurzer A1-Beispielsatz): NUR im Präsens, kurz (ca. 5–8 Wörter), KEINE verschachtelten Nebensätze! Z. B. "Ich kaufe heute frisches Brot."
- "arabic": klare, präzise arabische Übersetzung auf modernem Hocharabisch (ohne lateinische Zeichen).
- "clozeSentence": ganz leichter, kurzer A1-Präsens-Satz (5–8 Wörter) mit genau einer Lücke "_____".
- "clozeAnswer": das exakte leichte Wort für die Lücke "_____".
- Keine Duplikate innerhalb der 15 Wörter!${excludeSection}
Gib ausschließlich das JSON-Objekt gemäß Schema mit genau 15 Einträgen in "items" zurück.`
      : `Du bist Prof. Khalids erfahrener DaF-Prüfungsautor für GoGermany (gogermany.club).
Erstelle für das tägliche Wortschatz-Training ein frisches, abwechslungsreiches Set mit GENAU 15 einzigartigen deutschen Wörtern.

VORGABEN:
- GER-Niveau: ${level} (${levelGuidance[level]})
- Themenbereich: ${topicLabel}
- Zufalls-Seed für maximale Abwechslung: ${rawSeed}
- Mischung der Wortarten innerhalb der 15 Wörter: ca. 6–7 Nomen, 4–5 Verben, 3–4 Adjektive (optional 1 wichtiger Ausdruck).
- FORMATPFLICHT für das Feld "word":
  * Nomen: IMMER mit bestimmtem Artikel + Plural, z. B. "der Termin, die Termine" (bei Singularetantum z. B. "die Geduld (nur Sg.)").
  * Verben: IMMER Infinitiv – Präteritum – Perfekt mit Hilfsverb, z. B. "bewerben – bewarb – hat beworben" oder "ankommen – kam an – ist angekommen".
  * Adjektive: IMMER mit Gegenteil (Antonym), z. B. "zuverlässig ↔ unzuverlässig".
- "explanationDe": kurz, verständlich und exakt auf Niveau ${level} formuliert.
- "exampleDe": natürlicher, prüfungsrelevanter Beispielsatz auf Deutsch (telc / Goethe).
- "arabic": präzise, korrekte arabische Übersetzung auf modernem Hocharabisch (ohne lateinische Zeichen).
- "clozeSentence": ein eigenständiger, klarer Lückensatz auf Deutsch mit GENAU EINER Lücke "_____" (5 Unterstriche), in die "clozeAnswer" grammatikalisch 100 % eindeutig passt.
- "clozeAnswer": das exakte Wort, das in die Lücke "_____" eingesetzt wird.
- Keine Duplikate innerhalb der 15 Wörter!${excludeSection}
Gib ausschließlich das JSON-Objekt gemäß Schema mit genau 15 Einträgen in "items" zurück.`;

  const ai = createGeminiClient(apiKey);
  const candidates = getDailyVocabModelCandidates();
  let lastError: unknown;
  let lastStatus: number | undefined;
  let lastModel = candidates[0]?.model || 'gemini-3.5-flash-lite';

  for (const candidate of candidates) {
    lastModel = candidate.model;
    try {
      const config: {
        seed: number;
        responseMimeType: string;
        responseSchema: Schema;
        abortSignal: AbortSignal;
        thinkingConfig?: { thinkingLevel: ThinkingLevel };
      } = {
        seed: rawSeed,
        responseMimeType: 'application/json',
        responseSchema:
          level === 'A1' ? DAILY_VOCAB_A1_RESPONSE_SCHEMA : DAILY_VOCAB_RESPONSE_SCHEMA,
        abortSignal: AbortSignal.timeout(18_000),
      };
      if (candidate.thinkingLevel) {
        config.thinkingConfig = { thinkingLevel: candidate.thinkingLevel };
      }

      let response;
      try {
        response = await ai.models.generateContent({
          model: candidate.model,
          contents: prompt,
          config,
        });
      } catch (firstErr) {
        const firstStatus = extractGeminiErrorStatus(firstErr);
        const firstMsg = firstErr instanceof Error ? firstErr.message : String(firstErr ?? '');
        if (
          config.thinkingConfig &&
          (firstStatus === 400 || /thinking/i.test(firstMsg))
        ) {
          const { thinkingConfig: _ignored, ...configWithoutThinking } = config;
          response = await ai.models.generateContent({
            model: candidate.model,
            contents: prompt,
            config: configWithoutThinking,
          });
        } else {
          throw firstErr;
        }
      }

      const rawText = response.text || '';
      if (!rawText.trim()) {
        lastError = new Error(`Leere Antwort von Modell ${candidate.model}`);
        continue;
      }

      const parsed = parseJsonPayload(rawText);
      const rawItems = Array.isArray(parsed.items) ? parsed.items : [];
      const seenKeys = new Set<string>();
      const items: ServerDailyVocabItem[] = [];

      for (const entry of rawItems) {
        if (!entry || typeof entry !== 'object') continue;
        const rec = entry as Record<string, unknown>;
        const partOfSpeech = normalizePartOfSpeech(rec.partOfSpeech);
        let word = sanitizeText(rec.word, 160);
        if (partOfSpeech === 'Nomen') {
          word = word.replace(/^(Der|Die|Das)\s+/, (m) => m.toLowerCase());
        }
        const baseLemma = sanitizeText(rec.baseLemma, 90) || word.split(/[,–↔·]/)[0].trim();
        let explanationDe = sanitizeText(rec.explanationDe, 240);
        if (level === 'A1') {
          const hintWords = explanationDe.split(/\s+/).filter(Boolean);
          if (hintWords.length <= 5 && explanationDe.endsWith('.')) {
            explanationDe = explanationDe.replace(/\.+$/, '').trim();
          }
        }
        const exampleDe = sanitizeText(rec.exampleDe, 280);
        const arabic = sanitizeText(rec.arabic, 160);
        const clozeAnswer = sanitizeText(rec.clozeAnswer, 80) || baseLemma;
        const clozeSentence = ensureClozeBlank(
          sanitizeText(rec.clozeSentence, 280),
          clozeAnswer,
          exampleDe
        );

        if (!word || !explanationDe || !exampleDe || !arabic) continue;
        const dedupeKey = baseLemma.toLowerCase();
        if (seenKeys.has(dedupeKey)) continue;
        seenKeys.add(dedupeKey);

        items.push({
          index: items.length + 1,
          word,
          baseLemma,
          partOfSpeech,
          explanationDe,
          exampleDe,
          arabic,
          clozeSentence,
          clozeAnswer,
        });

        if (items.length === 15) break;
      }

      if (items.length >= 10) {
        return {
          level,
          topicLabel,
          seed: rawSeed,
          items,
        };
      }

      lastError = new Error(
        `Modell ${candidate.model} lieferte nur ${items.length} gültige Wörter.`
      );
    } catch (err) {
      if (err instanceof AssistantApiError) {
        throw err;
      }
      lastError = err;
      const status = extractGeminiErrorStatus(err);
      lastStatus = status;
      const msg = err instanceof Error ? err.message : String(err ?? 'Unbekannter Fehler');

      // Immediate fail on invalid API key (no point trying other models with bad key)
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

      // Immediate fail on quota exhaustion (429)
      if (status === 429 || /RESOURCE_EXHAUSTED|quota/i.test(msg)) {
        throw new AssistantApiError(
          429,
          'Das KI-Kontingent ist kurzzeitig ausgelastet (429).',
          'RATE_LIMITED'
        );
      }

      // On 404 (model unavailable), 503 (high demand), 400 (thinking config), or timeout: try next model!
      console.warn(
        `[GoGermany DailyVocab] Model ${candidate.model} failed (${status ?? 'err'}), trying next fallback:`,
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
    throw new AssistantApiError(
      504,
      'KI-Zeitüberschreitung (Timeout).',
      'TIMEOUT'
    );
  }
  throw new AssistantApiError(
    502,
    `Täglicher Wortschatz konnte nicht generiert werden (${finalMsg.slice(0, 140)}).`,
    'UPSTREAM_ERROR'
  );
}
