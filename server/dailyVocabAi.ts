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

const DAILY_VOCAB_MODEL = 'gemini-4-hydrogen';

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
  const parsed = JSON.parse(fenced);
  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Antwort der KI enthielt kein gültiges JSON-Objekt.');
  }
  return parsed as { items?: unknown[] };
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
      503,
      'Der Gemini API-Schlüssel ist auf dem Server nicht konfiguriert.',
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
      ? `Du bist Prof. Khalids erfahrener DaF-Lehrer für absolute Anfänger (A1) bei GoGermany (gogermany.eu).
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
      : `Du bist Prof. Khalids erfahrener DaF-Prüfungsautor für GoGermany (gogermany.eu).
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

  try {
    const response = await ai.models.generateContent({
      model: DAILY_VOCAB_MODEL,
      contents: prompt,
      config: {
        seed: rawSeed,
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseMimeType: 'application/json',
        responseSchema: DAILY_VOCAB_RESPONSE_SCHEMA,
      },
    });

    const rawText = response.text || '';
    if (!rawText.trim()) {
      throw new AssistantApiError(
        502,
        'Die KI hat eine leere Antwort zurückgegeben. Bitte erneut versuchen.',
        'EMPTY_RESPONSE'
      );
    }

    const parsed = parseJsonPayload(rawText);
    const rawItems = Array.isArray(parsed.items) ? parsed.items : [];
    const seenKeys = new Set<string>();
    const items: ServerDailyVocabItem[] = [];

    for (const entry of rawItems) {
      if (!entry || typeof entry !== 'object') continue;
      const rec = entry as Record<string, unknown>;
      const word = sanitizeText(rec.word, 160);
      const baseLemma = sanitizeText(rec.baseLemma, 90) || word.split(/[,–↔]/)[0].trim();
      const explanationDe = sanitizeText(rec.explanationDe, 240);
      const exampleDe = sanitizeText(rec.exampleDe, 280);
      const arabic = sanitizeText(rec.arabic, 160);
      const clozeAnswer = sanitizeText(rec.clozeAnswer, 80) || baseLemma;
      const clozeSentence = ensureClozeBlank(
        sanitizeText(rec.clozeSentence, 280),
        clozeAnswer,
        exampleDe
      );
      const partOfSpeech = normalizePartOfSpeech(rec.partOfSpeech);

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

    if (items.length < 10) {
      throw new AssistantApiError(
        502,
        `Die KI hat nur ${items.length} gültige Wörter geliefert. Bitte klicke erneut auf „15 neue Wörter generieren“.`,
        'INCOMPLETE_SET'
      );
    }

    return {
      level,
      topicLabel,
      seed: rawSeed,
      items,
    };
  } catch (err) {
    if (err instanceof AssistantApiError) {
      throw err;
    }
    const msg = err instanceof Error ? err.message : String(err ?? 'Unbekannter Fehler');
    if (/429|RESOURCE_EXHAUSTED|quota/i.test(msg)) {
      throw new AssistantApiError(
        429,
        'Das KI-Kontingent ist kurzzeitig ausgelastet (429). Bitte in wenigen Sekunden erneut versuchen.',
        'RATE_LIMITED'
      );
    }
    if (/API_KEY|PERMISSION_DENIED|401|403/i.test(msg)) {
      throw new AssistantApiError(
        502,
        'Gemini API-Zugriff fehlgeschlagen. Bitte prüfe den Server-API-Schlüssel.',
        'AUTH_ERROR'
      );
    }
    throw new AssistantApiError(
      502,
      `Täglicher Wortschatz konnte nicht generiert werden (${msg}).`,
      'UPSTREAM_ERROR'
    );
  }
}
