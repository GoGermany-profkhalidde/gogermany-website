import type {
  AnyGameEntry,
  ArtikelEntry,
  DeutschGameId,
  GameCefrLevel,
  GameEntryTypeMap,
  GermanArticle,
  HoerverstehenEntry,
  PairEntry,
  ParaphraseEntry,
  PflegeEntry,
  PictureWordEntry,
  RedewendungEntry,
  SatzbauEntry,
  VerbPrepEntry,
  WortschatzEntry,
} from '../data/games/types';

export const DEUTSCH_GAMES_CUSTOM_POOLS_STORAGE_KEY = 'gg_deutsch_games_custom_pools_v1';

export type CustomGamePoolsStore = Partial<{ [K in DeutschGameId]: GameEntryTypeMap[K][] }>;

const VALID_LEVELS = new Set<GameCefrLevel>(['A1', 'A2', 'B1', 'B2']);
const VALID_ARTICLES = new Set<GermanArticle>(['der', 'die', 'das']);
let importBatchSeq = 0;

export function normalizeCefrLevel(raw: unknown, fallback: GameCefrLevel = 'B1'): GameCefrLevel {
  const cleaned = String(raw ?? '')
    .trim()
    .toUpperCase() as GameCefrLevel;
  return VALID_LEVELS.has(cleaned) ? cleaned : fallback;
}

export function normalizeGermanArticle(raw: unknown): GermanArticle | undefined {
  const cleaned = String(raw ?? '')
    .trim()
    .toLowerCase() as GermanArticle;
  return VALID_ARTICLES.has(cleaned) ? cleaned : undefined;
}

/**
 * Splits a single CSV line respecting quoted fields and escaped quotes.
 */
function splitCsvLine(line: string, delimiter: string): string[] {
  const out: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === delimiter && !inQuotes) {
      out.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  out.push(current.trim());
  return out;
}

export function detectCsvDelimiter(headerLine: string): string {
  const candidates = [';', ',', '\t'];
  let best = ';';
  let bestCount = -1;
  for (const delim of candidates) {
    const count = headerLine.split(delim).length - 1;
    if (count > bestCount) {
      bestCount = count;
      best = delim;
    }
  }
  return bestCount > 0 ? best : ';';
}

export function parseCsvToRecords(csvText: string, explicitDelimiter?: string): Record<string, string>[] {
  const cleaned = csvText.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  const lines = cleaned
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0 && !line.startsWith('#'));

  if (lines.length < 2) return [];

  const delimiter = explicitDelimiter ?? detectCsvDelimiter(lines[0]);
  const headers = splitCsvLine(lines[0], delimiter).map((h) => h.trim().toLowerCase());
  const rows: Record<string, string>[] = [];

  for (let i = 1; i < lines.length; i += 1) {
    const cols = splitCsvLine(lines[i], delimiter);
    const row: Record<string, string> = {};
    for (let c = 0; c < headers.length; c += 1) {
      const key = headers[c];
      if (key) {
        row[key] = (cols[c] ?? '').trim();
      }
    }
    rows.push(row);
  }
  return rows;
}

function pickField(rec: Record<string, unknown>, keys: readonly string[]): string {
  for (const key of keys) {
    const direct = rec[key];
    if (typeof direct === 'string' && direct.trim().length > 0) return direct.trim();
    const lower = rec[key.toLowerCase()];
    if (typeof lower === 'string' && lower.trim().length > 0) return lower.trim();
  }
  return '';
}

function normalizeRecordKeys(raw: unknown): Record<string, unknown> | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const src = raw as Record<string, unknown>;
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(src)) {
    out[k] = v;
    out[k.toLowerCase()] = v;
  }
  return out;
}

/**
 * Returns a deterministic deduplication key for any category entry so
 * re-importing overlapping lists never inflates the tile count.
 */
export function getEntryDedupeKey(gameId: DeutschGameId, entry: AnyGameEntry): string {
  switch (gameId) {
    case 'wortschatz':
      return `de:${(entry as WortschatzEntry).de.trim().toLowerCase()}`;
    case 'artikel':
      return `word:${(entry as ArtikelEntry).word.trim().toLowerCase()}`;
    case 'verben-praepositionen': {
      const e = entry as VerbPrepEntry;
      return `vp:${e.verb.trim().toLowerCase()}|${e.prep.trim().toLowerCase()}|${e.kas}`;
    }
    case 'synonyme':
    case 'antonyme': {
      const e = entry as PairEntry;
      return `pair:${e.word.trim().toLowerCase()}|${e.match.trim().toLowerCase()}`;
    }
    case 'satzbau':
      return `sb:${(entry as SatzbauEntry).solution.trim().toLowerCase()}`;
    case 'paraphrase-memory':
      return `pm:${(entry as ParaphraseEntry).statement.trim().toLowerCase()}`;
    case 'hoerverstehen':
      return `hv:${(entry as HoerverstehenEntry).question.trim().toLowerCase()}`;
    case 'woerter-bilder':
      return `pic:${(entry as PictureWordEntry).de.trim().toLowerCase()}`;
    case 'redewendungen':
      return `rw:${(entry as RedewendungEntry).idiom.trim().toLowerCase()}`;
    case 'pflege-ausbildung':
      return `pf:${(entry as PflegeEntry).de.trim().toLowerCase()}`;
  }
}

function mapRawToEntry<K extends DeutschGameId>(
  gameId: K,
  raw: unknown,
  fallbackId: string
): GameEntryTypeMap[K] | null {
  const rec = normalizeRecordKeys(raw);
  if (!rec) return null;

  const id = pickField(rec, ['id']) || fallbackId;
  const level = normalizeCefrLevel(pickField(rec, ['level', 'niveau', 'stufe']), 'B1');
  const ar = pickField(rec, ['ar', 'arabisch', 'arabic']) || '—';

  switch (gameId) {
    case 'wortschatz': {
      const de = pickField(rec, ['de', 'wort', 'word', 'begriff']);
      const meaningDe = pickField(rec, ['meaningDe', 'meaning', 'bedeutung', 'erklaerung', 'erklärung']);
      if (!de || !meaningDe) return null;
      const entry: WortschatzEntry = {
        id,
        level,
        de,
        meaningDe,
        ar,
        article: normalizeGermanArticle(pickField(rec, ['article', 'artikel'])),
        plural: pickField(rec, ['plural']) || undefined,
        example: pickField(rec, ['example', 'beispiel', 'satz']) || undefined,
        topic: pickField(rec, ['topic', 'thema']) || undefined,
      };
      return entry as GameEntryTypeMap[K];
    }

    case 'artikel': {
      const word = pickField(rec, ['word', 'nomen', 'wort', 'de']).replace(/^(der|die|das)\s+/i, '');
      const article = normalizeGermanArticle(pickField(rec, ['article', 'artikel']));
      if (!word || !article) return null;
      const entry: ArtikelEntry = {
        id,
        level,
        word,
        article,
        ar,
        plural: pickField(rec, ['plural']) || undefined,
        tip: pickField(rec, ['tip', 'tipp', 'regel']) || undefined,
        example: pickField(rec, ['example', 'beispiel', 'satz']) || undefined,
      };
      return entry as GameEntryTypeMap[K];
    }

    case 'verben-praepositionen': {
      const verb = pickField(rec, ['verb']);
      const prep = pickField(rec, ['prep', 'praeposition', 'präposition']);
      const rawKas = pickField(rec, ['kas', 'kasus']).toLowerCase();
      const kas: 'Akk.' | 'Dat.' = rawKas.startsWith('dat') ? 'Dat.' : 'Akk.';
      const sentence = pickField(rec, ['sentence', 'satz', 'lueckensatz', 'lückensatz']);
      if (!verb || !prep || !sentence) return null;
      const entry: VerbPrepEntry = {
        id,
        level,
        verb,
        prep,
        kas,
        sentence: sentence.includes('___') ? sentence : `${sentence} (___)`,
        ar,
        tip: pickField(rec, ['tip', 'tipp', 'hinweis']) || `${verb} + ${prep} (+ ${kas})`,
      };
      return entry as GameEntryTypeMap[K];
    }

    case 'synonyme':
    case 'antonyme': {
      const word = pickField(rec, ['word', 'wort', 'de']);
      const match = pickField(rec, ['match', 'synonym', 'antonym', 'gegenteil', 'partner']);
      if (!word || !match) return null;
      const entry: PairEntry = {
        id,
        level,
        word,
        match,
        ar,
        example: pickField(rec, ['example', 'beispiel', 'satz']) || undefined,
      };
      return entry as GameEntryTypeMap[K];
    }

    case 'satzbau': {
      const solution = pickField(rec, ['solution', 'loesung', 'lösung', 'satz']);
      const rawTokens = rec.tokens;
      let tokens: string[] = [];
      if (Array.isArray(rawTokens)) {
        tokens = rawTokens.map((t) => String(t).trim()).filter(Boolean);
      } else {
        const tokenStr = pickField(rec, ['tokens', 'woerter', 'wörter']);
        if (tokenStr) {
          tokens = tokenStr
            .split(tokenStr.includes('|') ? '|' : /\s+/)
            .map((t) => t.trim())
            .filter(Boolean);
        } else if (solution) {
          tokens = solution.split(/\s+/).filter(Boolean);
        }
      }
      if (!solution || tokens.length < 2) return null;
      const entry: SatzbauEntry = {
        id,
        level,
        tokens,
        solution,
        ar,
        focus: pickField(rec, ['focus', 'fokus', 'grammatik']) || undefined,
      };
      return entry as GameEntryTypeMap[K];
    }

    case 'paraphrase-memory': {
      const statement = pickField(rec, ['statement', 'aussage', 'satz']);
      const paraphrase = pickField(rec, ['paraphrase', 'umschreibung', 'match']);
      if (!statement || !paraphrase) return null;
      const entry: ParaphraseEntry = {
        id,
        level,
        statement,
        paraphrase,
        ar,
      };
      return entry as GameEntryTypeMap[K];
    }

    case 'hoerverstehen': {
      const title = pickField(rec, ['title', 'titel']) || 'Hörtext';
      const transcript = pickField(rec, ['transcript', 'transkript', 'text']);
      const question = pickField(rec, ['question', 'frage']);
      const answer = pickField(rec, ['answer', 'antwort', 'loesung', 'lösung']);
      if (!transcript || !question || !answer) return null;
      const rawDistractors = rec.distractors;
      let distractors: string[] | undefined;
      if (Array.isArray(rawDistractors)) {
        distractors = rawDistractors.map((d) => String(d).trim()).filter(Boolean);
      } else {
        const distStr = pickField(rec, ['distractors', 'ablenker']);
        if (distStr) {
          distractors = distStr
            .split('|')
            .map((d) => d.trim())
            .filter(Boolean);
        }
      }
      const entry: HoerverstehenEntry = {
        id,
        level,
        title,
        transcript,
        question,
        answer,
        distractors,
        ar,
        explanation: pickField(rec, ['explanation', 'erklaerung', 'erklärung']) || undefined,
      };
      return entry as GameEntryTypeMap[K];
    }

    case 'woerter-bilder': {
      const de = pickField(rec, ['de', 'wort', 'word']);
      const emoji = pickField(rec, ['emoji', 'icon']);
      const svgKey = pickField(rec, ['svgKey', 'svg']) as PictureWordEntry['svgKey'] | '';
      if (!de || (!emoji && !svgKey)) return null;
      const entry: PictureWordEntry = {
        id,
        level,
        de,
        emoji: emoji || undefined,
        svgKey: svgKey || undefined,
        article: normalizeGermanArticle(pickField(rec, ['article', 'artikel'])),
        ar,
        example: pickField(rec, ['example', 'beispiel']) || undefined,
      };
      return entry as GameEntryTypeMap[K];
    }

    case 'redewendungen': {
      const idiom = pickField(rec, ['idiom', 'redewendung', 'ausdruck', 'de']);
      const meaning = pickField(rec, ['meaning', 'meaningDe', 'bedeutung']);
      if (!idiom || !meaning) return null;
      const entry: RedewendungEntry = {
        id,
        level,
        idiom,
        meaning,
        ar,
        example: pickField(rec, ['example', 'beispiel']) || undefined,
      };
      return entry as GameEntryTypeMap[K];
    }

    case 'pflege-ausbildung': {
      const de = pickField(rec, ['de', 'begriff', 'wort']);
      const meaningDe = pickField(rec, ['meaningDe', 'meaning', 'bedeutung']);
      if (!de || !meaningDe) return null;
      const entry: PflegeEntry = {
        id,
        level,
        de,
        meaningDe,
        ar,
        article: normalizeGermanArticle(pickField(rec, ['article', 'artikel'])),
        example: pickField(rec, ['example', 'beispiel']) || undefined,
        area: pickField(rec, ['area', 'bereich']) || undefined,
      };
      return entry as GameEntryTypeMap[K];
    }
  }
}

export interface ParsedGamePoolResult<K extends DeutschGameId> {
  entries: GameEntryTypeMap[K][];
  skippedRows: number;
  format: 'json' | 'csv';
}

/**
 * Parses a compact JSON array (or multi-category JSON object) or CSV text
 * into validated, deduplicated entries for the target category.
 */
export function parseGamePoolInput<K extends DeutschGameId>(
  gameId: K,
  rawText: string,
  existingEntries: readonly GameEntryTypeMap[K][] = []
): ParsedGamePoolResult<K> {
  const trimmed = rawText.replace(/^\uFEFF/, '').trim();
  if (!trimmed) {
    return { entries: [], skippedRows: 0, format: 'csv' };
  }

  const isJson = trimmed.startsWith('[') || trimmed.startsWith('{');
  let rawItems: unknown[] = [];

  if (isJson) {
    let parsed: unknown;
    try {
      parsed = JSON.parse(trimmed);
    } catch {
      return { entries: [], skippedRows: 1, format: 'json' };
    }
    if (Array.isArray(parsed)) {
      rawItems = parsed;
    } else if (parsed && typeof parsed === 'object') {
      const obj = parsed as Record<string, unknown>;
      if (Array.isArray(obj[gameId])) {
        rawItems = obj[gameId] as unknown[];
      } else if (Array.isArray(obj.items)) {
        rawItems = obj.items as unknown[];
      }
    }
  } else {
    rawItems = parseCsvToRecords(trimmed);
  }

  const existingIds = new Set(existingEntries.map((e) => e.id));
  const existingKeys = new Set(existingEntries.map((e) => getEntryDedupeKey(gameId, e)));

  const accepted: GameEntryTypeMap[K][] = [];
  let skippedRows = 0;
  importBatchSeq += 1;
  const stamp = `${Date.now().toString(36)}-${importBatchSeq.toString(36)}`;

  for (let i = 0; i < rawItems.length; i += 1) {
    const mapped = mapRawToEntry(gameId, rawItems[i], `imp-${gameId}-${stamp}-${i + 1}`);
    if (!mapped) {
      skippedRows += 1;
      continue;
    }
    const dedupeKey = getEntryDedupeKey(gameId, mapped);
    if (existingIds.has(mapped.id) || existingKeys.has(dedupeKey)) {
      skippedRows += 1;
      continue;
    }
    existingIds.add(mapped.id);
    existingKeys.add(dedupeKey);
    accepted.push(mapped);
  }

  return {
    entries: accepted,
    skippedRows,
    format: isJson ? 'json' : 'csv',
  };
}

export function mergeUniqueGameEntries<K extends DeutschGameId>(
  gameId: K,
  baseEntries: readonly GameEntryTypeMap[K][],
  customEntries: readonly GameEntryTypeMap[K][] | undefined
): GameEntryTypeMap[K][] {
  if (!customEntries || customEntries.length === 0) {
    return baseEntries as GameEntryTypeMap[K][];
  }
  const seenIds = new Set<string>();
  const seenKeys = new Set<string>();
  const merged: GameEntryTypeMap[K][] = [];

  for (const item of baseEntries) {
    seenIds.add(item.id);
    seenKeys.add(getEntryDedupeKey(gameId, item));
    merged.push(item);
  }

  for (const item of customEntries) {
    const key = getEntryDedupeKey(gameId, item);
    if (seenIds.has(item.id) || seenKeys.has(key)) continue;
    seenIds.add(item.id);
    seenKeys.add(key);
    merged.push(item);
  }

  return merged;
}

export function loadLocalCustomGamePools(): CustomGamePoolsStore {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(DEUTSCH_GAMES_CUSTOM_POOLS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    return parsed as CustomGamePoolsStore;
  } catch {
    return {};
  }
}

export function saveLocalCustomGamePools(store: CustomGamePoolsStore): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(DEUTSCH_GAMES_CUSTOM_POOLS_STORAGE_KEY, JSON.stringify(store));
  } catch {
    // ignore storage quota / private-mode issues
  }
}

export function getCsvTemplateHint(gameId: DeutschGameId): string {
  switch (gameId) {
    case 'wortschatz':
      return 'level;de;article;plural;meaningDe;ar;example\nB1;die Einigung;die;Einigungen;gemeinsame Lösung nach Gesprächen;اتفاق;Wir haben eine faire Einigung erzielt.';
    case 'artikel':
      return 'level;article;word;plural;ar;tip;example\nB1;die;Bedeutung;Bedeutungen;معنى;Endung -ung = immer die.;Die Bedeutung ist klar.';
    case 'verben-praepositionen':
      return 'level;verb;prep;kas;sentence;ar;tip\nB1;achten;auf;Akk.;Bitte achte ___ die Zeit.;ينتبه إلى;achten auf + Akkusativ.';
    case 'synonyme':
      return 'level;word;match;ar;example\nB1;erklären;erläutern;يشرح;Die Lehrerin erläutert die Aufgabe.';
    case 'antonyme':
      return 'level;word;match;ar;example\nB1;häufig;selten;كثيراً ≠ نادراً;Er fährt selten mit dem Auto.';
    case 'satzbau':
      return 'level;solution;ar;focus\nB1;Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.;أتعلم الألمانية لأنني أريد العمل في ألمانيا.;Nebensatz mit weil';
    case 'paraphrase-memory':
      return 'level;statement;paraphrase;ar\nB1;Der Eintritt ist kostenlos.;Man muss nichts bezahlen.;الدخول مجاني.';
    case 'hoerverstehen':
      return 'level;title;transcript;question;answer;distractors;ar\nB1;Ansage;Der Zug fährt heute von Gleis 5 ab.;Von welchem Gleis fährt der Zug?;Von Gleis 5;Von Gleis 2|Von Gleis 9|Fällt aus;من أي رصيف ينطلق القطار؟';
    case 'woerter-bilder':
      return 'level;emoji;article;de;ar;example\nA1;🚲;das;das Fahrrad;دراجة هوائية;Das Fahrrad steht vor dem Haus.';
    case 'redewendungen':
      return 'level;idiom;meaning;ar;example\nB2;ins Schwarze treffen;genau das Richtige sagen oder tun;يصيب الهدف بدقة;Dein Tipp traf ins Schwarze.';
    case 'pflege-ausbildung':
      return 'level;de;article;meaningDe;ar;example;area\nB1;der Puls;der;spürbarer Herzschlag an einer Arterie;النبض;Ich messe jetzt Ihren Puls.;Vitalzeichen';
  }
}
