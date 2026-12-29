import type {
  A1ArticleExerciseItem,
  A1BeginnerWorksheetModel,
  A1MatchingOption,
  A1MatchingRow,
  DailyVocabArticle,
  DailyVocabItem,
  DailyVocabLevel,
  DailyVocabPartOfSpeech,
  DailyVocabSet,
  DailyVocabTopicId,
} from '../types/dailyVocab';

export const DAILY_VOCAB_HISTORY_STORAGE_KEY = 'gogermany_dozenten_daily_vocab_history_v1';
export const DAILY_VOCAB_USED_WORDS_STORAGE_KEY = 'gogermany_dozenten_daily_vocab_used_v1';

export const DAILY_VOCAB_LEVELS: readonly DailyVocabLevel[] = [
  'A1',
  'A2',
  'B1',
  'B2',
  'C1',
  'C2',
] as const;

export interface DailyVocabTopicOption {
  id: DailyVocabTopicId;
  label: string;
}

export const DAILY_VOCAB_TOPICS: readonly DailyVocabTopicOption[] = [
  { id: 'zufaellig', label: 'Zufällig (Alltag/Prüfung)' },
  { id: 'alltag-familie', label: 'Alltag & Familie' },
  { id: 'arbeit-ausbildung', label: 'Arbeit & Ausbildung' },
  { id: 'wohnen-stadt', label: 'Wohnen & Stadt' },
  { id: 'gesundheit', label: 'Gesundheit' },
  { id: 'reisen-verkehr', label: 'Reisen & Verkehr' },
  { id: 'einkaufen-geld', label: 'Einkaufen & Geld' },
  { id: 'umwelt-medien', label: 'Umwelt & Medien' },
  { id: 'politik-gesellschaft', label: 'Politik & Gesellschaft' },
  { id: 'eigenes-thema', label: 'Eigenes Thema eingeben...' },
] as const;

export const A1_BEGINNER_TOPICS: readonly DailyVocabTopicOption[] = [
  { id: 'a1-zufaellig', label: 'Zufällig (A1 Alltag)' },
  { id: 'a1-begruessung-vorstellung', label: 'Begrüßung & Vorstellung' },
  { id: 'a1-familie-freunde', label: 'Familie & Freunde' },
  { id: 'a1-alltag-zuhause', label: 'Alltag & Zuhause' },
  { id: 'a1-essen-trinken', label: 'Essen & Trinken' },
  { id: 'a1-einkaufen-preise', label: 'Einkaufen & Preise' },
  { id: 'a1-uhrzeit-tage', label: 'Uhrzeit & Tage' },
  { id: 'a1-unterwegs-orte', label: 'Unterwegs & Orte' },
  { id: 'eigenes-thema', label: 'Eigenes Thema eingeben...' },
] as const;

export function getTopicsForVocabLevel(
  level: DailyVocabLevel
): readonly DailyVocabTopicOption[] {
  return level === 'A1' ? A1_BEGINNER_TOPICS : DAILY_VOCAB_TOPICS;
}

export function getDefaultTopicForVocabLevel(level: DailyVocabLevel): DailyVocabTopicId {
  return level === 'A1' ? 'a1-zufaellig' : 'zufaellig';
}

export function detectGermanNounArticle(
  word: string,
  partOfSpeech?: DailyVocabPartOfSpeech
): DailyVocabArticle {
  if (partOfSpeech && partOfSpeech !== 'Nomen') return null;
  const trimmed = word.trim();
  const match = trimmed.match(/^(der|die|das)\s+/i);
  if (!match) return null;
  const lower = match[1].toLowerCase();
  if (lower === 'der' || lower === 'die' || lower === 'das') {
    return lower;
  }
  return null;
}

export function splitGermanArticlePrefix(
  word: string,
  partOfSpeech?: DailyVocabPartOfSpeech
): { article: DailyVocabArticle; rest: string } {
  const article = detectGermanNounArticle(word, partOfSpeech);
  if (!article) {
    return { article: null, rest: word.trim() };
  }
  const rest = word.trim().replace(/^(der|die|das)\s+/i, '');
  return { article, rest };
}

export function formatGermanDate(date: Date = new Date()): string {
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}.${month}.${year}`;
}

export function formatIsoDate(date: Date = new Date()): string {
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${year}-${month}-${day}`;
}

export function buildDaySetLabel(dayNumber: number, dateLabel: string): string {
  const safeDay = Math.max(1, Math.floor(dayNumber));
  const padded = String(safeDay).padStart(2, '0');
  return `Tag ${padded} · ${dateLabel}`;
}

export function computeNextDayNumber(savedSets: readonly DailyVocabSet[]): number {
  if (savedSets.length === 0) return 1;
  const maxDay = savedSets.reduce((acc, s) => Math.max(acc, s.dayNumber || 0), 0);
  return maxDay + 1;
}

export function resolveDailyVocabTopicLabel(
  topicId: DailyVocabTopicId,
  customTopic: string
): string {
  if (topicId === 'eigenes-thema') {
    const trimmed = customTopic.trim();
    return trimmed || 'Eigenes Thema (Alltag/Prüfung)';
  }
  const allTopics = [...A1_BEGINNER_TOPICS, ...DAILY_VOCAB_TOPICS];
  return (
    allTopics.find((t) => t.id === topicId)?.label ??
    'Zufällig (Alltag/Prüfung)'
  );
}

export function normalizeLemmaKey(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/^(der|die|das)\s+/i, '')
    .replace(/[,–↔·(].*$/, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function mergeUsedVocabWords(
  existingWords: readonly string[],
  newItems: readonly Pick<DailyVocabItem, 'baseLemma' | 'word'>[],
  maxStored = 400
): string[] {
  const seen = new Set<string>();
  const merged: string[] = [];

  // Put newest words first so the exclusion window always protects recent days
  for (const item of newItems) {
    const candidate = (item.baseLemma || item.word || '').trim();
    const key = normalizeLemmaKey(candidate);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    merged.push(candidate);
  }

  for (const word of existingWords) {
    const cleaned = word.trim();
    const key = normalizeLemmaKey(cleaned);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    merged.push(cleaned);
    if (merged.length >= maxStored) break;
  }

  return merged.slice(0, maxStored);
}

function seededShuffle<T>(source: readonly T[], seed: number): T[] {
  const list = [...source];
  let state = (Math.abs(Math.floor(seed)) || 1337) % 2147483647;
  const nextRand = () => {
    state = (state * 48271) % 2147483647;
    return (state - 1) / 2147483646;
  };
  for (let i = list.length - 1; i > 0; i -= 1) {
    const j = Math.floor(nextRand() * (i + 1));
    const tmp = list[i];
    list[i] = list[j];
    list[j] = tmp;
  }
  return list;
}

/** Deterministic seeded Fisher-Yates shuffle for the student worksheet word bank */
export function buildClozeWordBank(
  items: readonly DailyVocabItem[],
  seed: number
): string[] {
  const list = items.map((item) => item.clozeAnswer.trim()).filter(Boolean);
  return seededShuffle(list, seed);
}

/**
 * Builds the easy A1 Beginner Worksheet & separate Teacher Solution Sheet model:
 * - Aufgabe 1: Artikel einsetzen (der / die / das) for all nouns in the 15-word set
 * - Aufgabe 2: Wort zuordnen (1–15 German words matched to shuffled A–O hints + Arabic)
 */
export function buildA1BeginnerWorksheetModel(
  vocabSet: DailyVocabSet
): A1BeginnerWorksheetModel {
  const articleItems: A1ArticleExerciseItem[] = [];
  for (const item of vocabSet.items) {
    const { article, rest } = splitGermanArticlePrefix(item.word, item.partOfSpeech);
    if (article && rest) {
      articleItems.push({
        number: articleItems.length + 1,
        article,
        nounWithoutArticle: rest,
        fullWord: item.word,
        arabic: item.arabic,
      });
    }
  }

  const letters = 'ABCDEFGHIJKLMNO'.split('');
  const indexed = vocabSet.items.map((item, idx) => ({ item, origIdx: idx }));
  const shuffled = seededShuffle(indexed, vocabSet.seed + 7919);

  const origIdxToLetter = new Map<number, string>();
  const matchingOptions: A1MatchingOption[] = shuffled.map((entry, pos) => {
    const letter = letters[pos] ?? String(pos + 1);
    origIdxToLetter.set(entry.origIdx, letter);
    return {
      letter,
      explanationDe: entry.item.explanationDe,
      arabic: entry.item.arabic,
    };
  });

  const matchingRows: A1MatchingRow[] = vocabSet.items.map((item, idx) => {
    const split = splitGermanArticlePrefix(item.word, item.partOfSpeech);
    const worksheetWord =
      split.article && split.rest ? split.rest : item.word;
    return {
      number: item.index,
      word: worksheetWord,
      explanationDe: item.explanationDe,
      correctLetter: origIdxToLetter.get(idx) ?? 'A',
      correctArabic: item.arabic,
    };
  });

  return {
    articleItems,
    matchingRows,
    matchingOptions,
  };
}

export function createRandomVocabSeed(): number {
  return Math.floor(Date.now() % 1_000_000) * 1000 + Math.floor(Math.random() * 999) + 1;
}

export function buildWhatsAppShareText(set: DailyVocabSet): string {
  const title =
    set.level === 'A1'
      ? `📚 GoGermany – A1 · Wortschatz für Anfänger (15 Wörter)`
      : `📚 GoGermany – Täglicher Wortschatz (${set.level})`;
  const header = `${title}\n📅 ${buildDaySetLabel(set.dayNumber, set.dateLabel)} · Thema: ${set.topicLabel}\n`;
  const lines = set.items.map(
    (item) =>
      `${item.index}. *${item.word}* — ${item.arabic}\n   ↳ ${item.explanationDe}\n   💬 ${item.exampleDe}`
  );
  const footer = `\n🎓 Deutsch lernen mit Prof. Khalid · gogermany.club`;
  return `${header}\n${lines.join('\n')}\n${footer}`;
}

export function buildWhatsAppShareUrl(set: DailyVocabSet): string {
  const text = buildWhatsAppShareText(set);
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

export function buildTelegramShareUrl(set: DailyVocabSet): string {
  const text = buildWhatsAppShareText(set);
  return `https://t.me/share/url?url=${encodeURIComponent('https://gogermany.club')}&text=${encodeURIComponent(text)}`;
}

export function loadSavedDailyVocabSets(): DailyVocabSet[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(DAILY_VOCAB_HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (entry): entry is DailyVocabSet =>
        Boolean(entry && typeof entry === 'object' && Array.isArray(entry.items) && entry.items.length > 0)
    );
  } catch {
    return [];
  }
}

export function persistDailyVocabSets(sets: DailyVocabSet[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      DAILY_VOCAB_HISTORY_STORAGE_KEY,
      JSON.stringify(sets.slice(0, 60))
    );
  } catch {
    // Ignore storage quota errors
  }
}

export function upsertDailyVocabSet(
  existing: readonly DailyVocabSet[],
  setToSave: DailyVocabSet
): DailyVocabSet[] {
  const filtered = existing.filter((s) => s.id !== setToSave.id);
  return [setToSave, ...filtered].slice(0, 60);
}

export function removeDailyVocabSet(
  existing: readonly DailyVocabSet[],
  setId: string
): DailyVocabSet[] {
  return existing.filter((s) => s.id !== setId);
}

export function loadUsedVocabWords(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(DAILY_VOCAB_USED_WORDS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((w): w is string => typeof w === 'string' && w.trim().length > 0);
  } catch {
    return [];
  }
}

export function persistUsedVocabWords(words: readonly string[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      DAILY_VOCAB_USED_WORDS_STORAGE_KEY,
      JSON.stringify(words.slice(0, 400))
    );
  } catch {
    // Ignore storage quota errors
  }
}

export function buildStarterA1VocabSet(date: Date = new Date()): DailyVocabSet {
  const dateLabel = formatGermanDate(date);
  const dateIso = formatIsoDate(date);

  const items: DailyVocabItem[] = [
    {
      index: 1,
      word: 'der Tisch, die Tische',
      baseLemma: 'Tisch',
      partOfSpeech: 'Nomen',
      explanationDe: 'Möbel im Zimmer',
      exampleDe: 'Der Tisch steht in der Küche.',
      arabic: 'الطاولة',
      clozeSentence: 'Der neue _____ steht in der Küche.',
      clozeAnswer: 'Tisch',
    },
    {
      index: 2,
      word: 'die Lampe, die Lampen',
      baseLemma: 'Lampe',
      partOfSpeech: 'Nomen',
      explanationDe: 'macht Licht an',
      exampleDe: 'Die Lampe leuchtet sehr hell.',
      arabic: 'المصباح',
      clozeSentence: 'Abends mache ich die _____ an.',
      clozeAnswer: 'Lampe',
    },
    {
      index: 3,
      word: 'das Brot, die Brote',
      baseLemma: 'Brot',
      partOfSpeech: 'Nomen',
      explanationDe: 'Essen am Morgen',
      exampleDe: 'Ich esse morgens gern frisches Brot.',
      arabic: 'الخبز',
      clozeSentence: 'Wir kaufen jeden Morgen frisches _____.',
      clozeAnswer: 'Brot',
    },
    {
      index: 4,
      word: 'kaufen · ich kaufe / er kauft',
      baseLemma: 'kaufen',
      partOfSpeech: 'Verb',
      explanationDe: 'im Laden bezahlen',
      exampleDe: 'Er kauft heute Obst im Supermarkt.',
      arabic: 'يشتري',
      clozeSentence: 'Ich _____ heute Äpfel und Milch.',
      clozeAnswer: 'kaufe',
    },
    {
      index: 5,
      word: 'der Apfel, die Äpfel',
      baseLemma: 'Apfel',
      partOfSpeech: 'Nomen',
      explanationDe: 'süßes Obst',
      exampleDe: 'Der rote Apfel schmeckt sehr gut.',
      arabic: 'التفاحة',
      clozeSentence: 'Am Nachmittag esse ich einen _____.',
      clozeAnswer: 'Apfel',
    },
    {
      index: 6,
      word: 'die Tasche, die Taschen',
      baseLemma: 'Tasche',
      partOfSpeech: 'Nomen',
      explanationDe: 'für Bücher & Geld',
      exampleDe: 'Meine Tasche ist heute sehr schwer.',
      arabic: 'الحقيبة',
      clozeSentence: 'Mein Handy liegt in meiner _____.',
      clozeAnswer: 'Tasche',
    },
    {
      index: 7,
      word: 'das Wasser (nur Sg.)',
      baseLemma: 'Wasser',
      partOfSpeech: 'Nomen',
      explanationDe: 'kaltes Getränk',
      exampleDe: 'Ich trinke jeden Tag viel Wasser.',
      arabic: 'الماء',
      clozeSentence: 'Bitte ein Glas _____ ohne Gas.',
      clozeAnswer: 'Wasser',
    },
    {
      index: 8,
      word: 'wohnen · ich wohne / er wohnt',
      baseLemma: 'wohnen',
      partOfSpeech: 'Verb',
      explanationDe: 'Zuhause leben',
      exampleDe: 'Meine Familie wohnt jetzt in Köln.',
      arabic: 'يسكن',
      clozeSentence: 'Ich _____ in einer kleinen Wohnung.',
      clozeAnswer: 'wohne',
    },
    {
      index: 9,
      word: 'der Freund, die Freunde',
      baseLemma: 'Freund',
      partOfSpeech: 'Nomen',
      explanationDe: 'guter Mensch',
      exampleDe: 'Mein Freund lernt auch Deutsch.',
      arabic: 'الصديق',
      clozeSentence: 'Am Samstag besuche ich meinen _____.',
      clozeAnswer: 'Freund',
    },
    {
      index: 10,
      word: 'die Uhr, die Uhren',
      baseLemma: 'Uhr',
      partOfSpeech: 'Nomen',
      explanationDe: 'zeigt die Zeit',
      exampleDe: 'Die Uhr zeigt genau acht Uhr.',
      arabic: 'الساعة',
      clozeSentence: 'Wie spät ist es auf deiner _____?',
      clozeAnswer: 'Uhr',
    },
    {
      index: 11,
      word: 'das Buch, die Bücher',
      baseLemma: 'Buch',
      partOfSpeech: 'Nomen',
      explanationDe: 'Text zum Lesen',
      exampleDe: 'Ich lese abends ein leichtes Buch.',
      arabic: 'الكتاب',
      clozeSentence: 'Im Kurs brauche ich mein _____.',
      clozeAnswer: 'Buch',
    },
    {
      index: 12,
      word: 'lernen · ich lerne / er lernt',
      baseLemma: 'lernen',
      partOfSpeech: 'Verb',
      explanationDe: 'Neues üben',
      exampleDe: 'Wir lernen jeden Tag fünfzehn Wörter.',
      arabic: 'يتعلم',
      clozeSentence: 'Abends _____ ich neue deutsche Wörter.',
      clozeAnswer: 'lerne',
    },
    {
      index: 13,
      word: 'trinken · ich trinke / er trinkt',
      baseLemma: 'trinken',
      partOfSpeech: 'Verb',
      explanationDe: 'Tee oder Kaffee',
      exampleDe: 'Er trinkt morgens eine Tasse Kaffee.',
      arabic: 'يشرب',
      clozeSentence: 'Morgens _____ ich gern warmen Tee.',
      clozeAnswer: 'trinke',
    },
    {
      index: 14,
      word: 'groß ↔ klein',
      baseLemma: 'groß',
      partOfSpeech: 'Adjektiv',
      explanationDe: 'nicht klein',
      exampleDe: 'Unser Zimmer ist hell und groß.',
      arabic: 'كبير ↔ صغير',
      clozeSentence: 'Die neue Schule ist sehr _____.',
      clozeAnswer: 'groß',
    },
    {
      index: 15,
      word: 'kalt ↔ warm',
      baseLemma: 'kalt',
      partOfSpeech: 'Adjektiv',
      explanationDe: 'wie im Winter',
      exampleDe: 'Heute ist das Wetter sehr kalt.',
      arabic: 'بارد ↔ دافئ',
      clozeSentence: 'Im Winter ist es draußen _____.',
      clozeAnswer: 'kalt',
    },
  ];

  return {
    id: `starter-a1-${dateIso}`,
    dayNumber: 1,
    dateIso,
    dateLabel,
    level: 'A1',
    topicId: 'a1-zufaellig',
    topicLabel: 'Zufällig (A1 Alltag)',
    seed: 10120261,
    source: 'starter',
    createdAt: date.toISOString(),
    items,
  };
}

export function buildStarterDailyVocabSet(date: Date = new Date()): DailyVocabSet {
  const dateLabel = formatGermanDate(date);
  const dateIso = formatIsoDate(date);

  const items: DailyVocabItem[] = [
    {
      index: 1,
      word: 'der Termin, die Termine',
      baseLemma: 'Termin',
      partOfSpeech: 'Nomen',
      explanationDe: 'Ein fest vereinbarter Zeitpunkt für ein Treffen oder einen Besuch.',
      exampleDe: 'Ich muss leider meinen Termin beim Zahnarzt auf nächste Woche verschieben.',
      arabic: 'الموعد',
      clozeSentence: 'Haben Sie am Dienstagvormittag noch einen freien _____ für mich?',
      clozeAnswer: 'Termin',
    },
    {
      index: 2,
      word: 'bewerben – bewarb – hat beworben',
      baseLemma: 'bewerben',
      partOfSpeech: 'Verb',
      explanationDe: 'Offiziell Interesse an einer Arbeitsstelle oder Ausbildung zeigen.',
      exampleDe: 'Nach dem B1-Kurs möchte ich mich um eine Ausbildung als Mechatroniker bewerben.',
      arabic: 'يتقدم بطلب (لوظيفة)',
      clozeSentence: 'Viele junge Menschen _____ sich jedes Jahr um diese beliebte Stelle.',
      clozeAnswer: 'bewerben',
    },
    {
      index: 3,
      word: 'zuverlässig ↔ unzuverlässig',
      baseLemma: 'zuverlässig',
      partOfSpeech: 'Adjektiv',
      explanationDe: 'Man kann sich auf diese Person oder Sache immer verlassen.',
      exampleDe: 'Unsere neue Kollegin ist sehr zuverlässig und erledigt alle Aufgaben pünktlich.',
      arabic: 'موثوق / يُعتمد عليه',
      clozeSentence: 'Für diese Aufgabe suchen wir einen sehr _____ Mitarbeiter.',
      clozeAnswer: 'zuverlässigen',
    },
    {
      index: 4,
      word: 'die Erfahrung, die Erfahrungen',
      baseLemma: 'Erfahrung',
      partOfSpeech: 'Nomen',
      explanationDe: 'Wissen und Können, das man durch Praxis im Alltag oder Beruf gewinnt.',
      exampleDe: 'Ich habe bereits drei Jahre Erfahrung in der Gastronomie gesammelt.',
      arabic: 'الخبرة / التجربة',
      clozeSentence: 'Im Vorstellungsgespräch fragte der Chef nach meiner beruflichen _____.',
      clozeAnswer: 'Erfahrung',
    },
    {
      index: 5,
      word: 'vereinbaren – vereinbarte – hat vereinbart',
      baseLemma: 'vereinbaren',
      partOfSpeech: 'Verb',
      explanationDe: 'Gemeinsam mit jemandem etwas absprechen und festlegen.',
      exampleDe: 'Können wir für morgen Nachmittag ein kurzes Gespräch vereinbaren?',
      arabic: 'يتفق على / يحدد موعداً',
      clozeSentence: 'Bitte rufen Sie in der Praxis an, um einen neuen Termin zu _____.',
      clozeAnswer: 'vereinbaren',
    },
    {
      index: 6,
      word: 'die Rechnung, die Rechnungen',
      baseLemma: 'Rechnung',
      partOfSpeech: 'Nomen',
      explanationDe: 'Ein schriftliches Dokument mit dem Betrag, den man bezahlen muss.',
      exampleDe: 'Bitte überweisen Sie die Rechnung innerhalb von vierzehn Tagen.',
      arabic: 'الفاتورة',
      clozeSentence: 'Nach dem Abendessen im Restaurant bitten wir den Kellner um die _____.',
      clozeAnswer: 'Rechnung',
    },
    {
      index: 7,
      word: 'pünktlich ↔ unpünktlich',
      baseLemma: 'pünktlich',
      partOfSpeech: 'Adjektiv',
      explanationDe: 'Genau zur vereinbarten Zeit ankommen oder fertig sein.',
      exampleDe: 'In Deutschland ist es im Beruf sehr wichtig, immer pünktlich zu erscheinen.',
      arabic: 'دقيق في المواعيد',
      clozeSentence: 'Trotz des starken Regens kam der Zug heute ausnahmsweise _____ an.',
      clozeAnswer: 'pünktlich',
    },
    {
      index: 8,
      word: 'die Verspätung, die Verspätungen',
      baseLemma: 'Verspätung',
      partOfSpeech: 'Nomen',
      explanationDe: 'Wenn jemand oder ein Verkehrsmittel später ankommt als geplant.',
      exampleDe: 'Wegen einer Baustelle hat der Regionalzug zwanzig Minuten Verspätung.',
      arabic: 'التأخير',
      clozeSentence: 'Entschuldigen Sie bitte meine _____, die Autobahn war komplett gesperrt.',
      clozeAnswer: 'Verspätung',
    },
    {
      index: 9,
      word: 'entscheiden – entschied – hat entschieden',
      baseLemma: 'entscheiden',
      partOfSpeech: 'Verb',
      explanationDe: 'Aus mehreren Möglichkeiten eine feste Wahl treffen.',
      exampleDe: 'Wir haben uns schließlich für die kleinere, aber hellere Wohnung entschieden.',
      arabic: 'يقرر',
      clozeSentence: 'Nach langem Überlegen musste er sich für einen Beruf _____.',
      clozeAnswer: 'entscheiden',
    },
    {
      index: 10,
      word: 'die Voraussetzung, die Voraussetzungen',
      baseLemma: 'Voraussetzung',
      partOfSpeech: 'Nomen',
      explanationDe: 'Eine Bedingung, die erfüllt sein muss, damit etwas möglich wird.',
      exampleDe: 'Gute Deutschkenntnisse sind eine wichtige Voraussetzung für das Studium.',
      arabic: 'الشرط الأساسي / المتطلب',
      clozeSentence: 'Ein Führerschein ist eine notwendige _____ für diesen Lieferjob.',
      clozeAnswer: 'Voraussetzung',
    },
    {
      index: 11,
      word: 'geduldig ↔ ungeduldig',
      baseLemma: 'geduldig',
      partOfSpeech: 'Adjektiv',
      explanationDe: 'Ruhig warten können, ohne nervös oder ärgerlich zu werden.',
      exampleDe: 'Die Lehrerin erklärt jede schwierige Grammatikregel sehr geduldig.',
      arabic: 'صبور',
      clozeSentence: 'Im Wartezimmer blieben die Patienten trotz langer Wartezeit ganz _____.',
      clozeAnswer: 'geduldig',
    },
    {
      index: 12,
      word: 'unterstützen – unterstützte – hat unterstützt',
      baseLemma: 'unterstützen',
      partOfSpeech: 'Verb',
      explanationDe: 'Jemandem aktiv helfen, ein Ziel zu erreichen.',
      exampleDe: 'Meine Familie unterstützt mich während meiner gesamten Prüfungsvorbereitung.',
      arabic: 'يدعم / يساند',
      clozeSentence: 'Gute Freunde _____ sich gegenseitig in schwierigen Situationen.',
      clozeAnswer: 'unterstützen',
    },
    {
      index: 13,
      word: 'die Bescheinigung, die Bescheinigungen',
      baseLemma: 'Bescheinigung',
      partOfSpeech: 'Nomen',
      explanationDe: 'Ein offizielles Papier, das eine Tatsache schriftlich bestätigt.',
      exampleDe: 'Für den Arbeitgeber brauche ich eine ärztliche Bescheinigung.',
      arabic: 'الشهادة / الإثبات الرسمي',
      clozeSentence: 'Am Ende des Sprachkurses erhalten alle Teilnehmer eine offizielle _____.',
      clozeAnswer: 'Bescheinigung',
    },
    {
      index: 14,
      word: 'verantwortlich ↔ unverantwortlich',
      baseLemma: 'verantwortlich',
      partOfSpeech: 'Adjektiv',
      explanationDe: 'Für eine Aufgabe oder deren Folgen zuständig sein.',
      exampleDe: 'Frau Becker ist in unserer Firma für die Ausbildung der neuen Mitarbeiter verantwortlich.',
      arabic: 'مسؤول',
      clozeSentence: 'Wer ist in diesem Büro für die Bestellung von Papier _____?',
      clozeAnswer: 'verantwortlich',
    },
    {
      index: 15,
      word: 'teilnehmen – nahm teil – hat teilgenommen',
      baseLemma: 'teilnehmen',
      partOfSpeech: 'Verb',
      explanationDe: 'Bei einer Veranstaltung, einem Kurs oder einer Prüfung aktiv mitmachen.',
      exampleDe: 'Möchtest du nächste Woche am kostenlosen Probeunterricht teilnehmen?',
      arabic: 'يشارك في',
      clozeSentence: 'Fast alle Schüler wollen am gemeinsamen Ausflug nach Berlin _____.',
      clozeAnswer: 'teilnehmen',
    },
  ];

  return {
    id: `starter-${dateIso}`,
    dayNumber: 1,
    dateIso,
    dateLabel,
    level: 'B1',
    topicId: 'zufaellig',
    topicLabel: 'Zufällig (Alltag/Prüfung)',
    seed: 1012026,
    source: 'starter',
    createdAt: date.toISOString(),
    items,
  };
}

/**
 * Normalizes A1 beginner vocabulary fields cleanly:
 * - Lowercases leading German noun articles ("Der Tisch, die Tische" -> "der Tisch, die Tische")
 *   so color-coded article badges & A1 article worksheets always match.
 * - Removes trailing period on short 2–4 word A1 hints ("Möbel im Zimmer." -> "Möbel im Zimmer").
 */
export function normalizeDailyVocabItemFormatting(
  item: {
    word: string;
    partOfSpeech: DailyVocabPartOfSpeech;
    explanationDe: string;
    exampleDe: string;
  },
  level: DailyVocabLevel
): { word: string; explanationDe: string; exampleDe: string } {
  let word = item.word.replace(/\s+/g, ' ').trim();
  let explanationDe = item.explanationDe.replace(/\s+/g, ' ').trim();
  const exampleDe = item.exampleDe.replace(/\s+/g, ' ').trim();

  if (item.partOfSpeech === 'Nomen') {
    word = word.replace(/^(Der|Die|Das)\s+/, (m) => m.toLowerCase());
  }

  if (level === 'A1') {
    const words = explanationDe.split(/\s+/).filter(Boolean);
    if (words.length <= 5 && explanationDe.endsWith('.')) {
      explanationDe = explanationDe.replace(/\.+$/, '').trim();
    }
  }

  return { word, explanationDe, exampleDe };
}

export interface DailyVocabEndpointAttempt {
  url: string;
  httpStatus?: number;
  tag: string;
}

export interface DailyVocabDiagnosticInput {
  httpStatus?: number;
  errorCode?: string;
  rawMessage?: string;
  isHtml?: boolean;
  isTimeout?: boolean;
  isNetwork?: boolean;
  isInvalidJson?: boolean;
  failedUrl?: string;
  attemptedEndpoints?: DailyVocabEndpointAttempt[];
}

/**
 * Strips any query parameters, hash fragments, or embedded credentials from an endpoint URL
 * so debug banners show the exact failed route safely without ever leaking keys or tokens.
 */
export function sanitizeDebugEndpointUrl(rawUrl?: string): string {
  const trimmed = (rawUrl || '').trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) {
    try {
      const parsed = new URL(trimmed);
      return `${parsed.origin}${parsed.pathname}`;
    } catch {
      return trimmed.split(/[?#]/)[0];
    }
  }
  return trimmed.split(/[?#]/)[0];
}

/**
 * Produces a concise, accurate technical diagnostic tag for the amber Offline-Modus banner
 * so Prof. Khalid immediately sees why live AI fell back (e.g. `401 Key fehlt`,
 * `404 Modellname`, `429 Limit`, `503 Modell überlastet`, `Timeout`, `NetworkError / CORS`,
 * `Ungültige KI-Antwort`).
 */
export function formatDailyVocabDiagnosticTag(input: DailyVocabDiagnosticInput): string {
  const code = (input.errorCode || '').toUpperCase();
  const msg = (input.rawMessage || '').trim();
  const status = input.httpStatus;

  if (
    code === 'API_KEY_MISSING' ||
    code === 'MISSING_API_KEY' ||
    code === 'AUTH_ERROR' ||
    /API_KEY|API-Schlüssel|GEMINI_API_KEY|Key fehlt|PERMISSION_DENIED|UNAUTHENTICATED/i.test(msg)
  ) {
    return '401 Key fehlt';
  }
  if (
    code === 'ADMIN_AUTH_REQUIRED' ||
    code === 'ADMIN_FORBIDDEN' ||
    status === 401 ||
    status === 403
  ) {
    return status === 403 ? '403 Zugriff' : '401 Key fehlt';
  }
  if (
    code === 'MODEL_NOT_FOUND' ||
    /Modell|model.*not found|is no longer available|NOT_FOUND/i.test(msg)
  ) {
    return '404 Modellname';
  }
  if (input.isHtml || status === 404 || status === 405) {
    return '404 Endpunkt fehlt';
  }
  if (
    status === 429 ||
    code === 'RATE_LIMITED' ||
    /429|RESOURCE_EXHAUSTED|Kontingent|Limit|quota/i.test(msg)
  ) {
    return '429 Limit';
  }
  if (
    status === 503 ||
    code === 'SERVICE_UNAVAILABLE' ||
    /503|UNAVAILABLE|high demand|überlastet/i.test(msg)
  ) {
    return '503 Modell überlastet';
  }
  if (status === 504) {
    return '504 Timeout';
  }
  if (
    input.isTimeout ||
    code === 'TIMEOUT' ||
    /AbortError|TimeoutError|Zeitüberschreitung|timeout/i.test(msg)
  ) {
    return 'Timeout (Zeitüberschreitung)';
  }
  if (input.isInvalidJson || code === 'INVALID_JSON') {
    return 'Ungültige KI-Antwort (JSON)';
  }
  if (
    input.isNetwork ||
    /NetworkError|Failed to fetch|Load failed|ERR_FAILED|CORS/i.test(msg)
  ) {
    return 'NetworkError / CORS';
  }
  if (status && status >= 500) {
    return `${status} KI-Server`;
  }
  if (status && status >= 400) {
    return `${status} Anfrage`;
  }
  return 'NetworkError / CORS';
}

/**
 * Formats a concise debug detail string exposing the exact failed endpoint URL(s)
 * and HTTP status code(s) so any 404 / routing issue is immediately traceable.
 */
export function formatDailyVocabDebugDetail(input: DailyVocabDiagnosticInput): string {
  const attempts = input.attemptedEndpoints ?? [];
  const seen = new Set<string>();
  const formattedEntries: string[] = [];

  for (const attempt of attempts) {
    const cleanUrl = sanitizeDebugEndpointUrl(attempt.url);
    if (!cleanUrl || seen.has(cleanUrl)) continue;
    seen.add(cleanUrl);
    const statusLabel = attempt.httpStatus
      ? `HTTP ${attempt.httpStatus}`
      : attempt.tag;
    formattedEntries.push(`${cleanUrl} (${statusLabel})`);
    if (formattedEntries.length >= 3) break;
  }

  if (formattedEntries.length === 0) {
    const cleanPrimary = sanitizeDebugEndpointUrl(input.failedUrl);
    if (cleanPrimary) {
      const statusLabel = input.httpStatus
        ? `HTTP ${input.httpStatus}`
        : formatDailyVocabDiagnosticTag(input);
      formattedEntries.push(`${cleanPrimary} (${statusLabel})`);
    }
  }

  if (formattedEntries.length === 0) {
    return '';
  }

  const label = formattedEntries.length === 1 ? 'Fehlgeschlagener Endpunkt' : 'Geprüfte Endpunkte';
  return `${label}: ${formattedEntries.join(' · ')}`;
}

export interface EndpointCandidateOptions {
  origin?: string;
  apiBaseOverride?: string;
  fallbackCloudRunBase?: string;
}

const VALID_VOCAB_POS = new Set<DailyVocabPartOfSpeech>([
  'Nomen',
  'Verb',
  'Adjektiv',
  'Ausdruck',
]);

function isValidHttpBaseUrl(raw?: string): string {
  const cleaned = (raw || '').trim().replace(/\/+$/, '');
  if (
    /^https:\/\/[^/\s]+/i.test(cleaned) ||
    /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(cleaned)
  ) {
    return cleaned;
  }
  return '';
}

function resolveCurrentOriginUrl(originOverride?: string): string {
  if (originOverride !== undefined) {
    return isValidHttpBaseUrl(originOverride);
  }
  if (typeof window !== 'undefined' && /^https?:$/i.test(window.location.protocol)) {
    return isValidHttpBaseUrl(window.location.origin);
  }
  return '';
}

function readOptionalViteEnv(key: string): string {
  try {
    const env = (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env;
    return (env?.[key] || '').trim();
  } catch {
    return '';
  }
}

function isIntegratedBackendOrigin(origin: string): boolean {
  if (!origin) return false;
  try {
    const hostname = new URL(origin).hostname.toLowerCase();
    return (
      hostname === 'localhost' ||
      hostname === '127.0.0.1' ||
      hostname.endsWith('.run.app')
    );
  } catch {
    return false;
  }
}

function isDisallowedConfiguredApiBase(url: string): boolean {
  if (!url) return false;
  try {
    const hostname = new URL(url).hostname.toLowerCase();
    return (
      hostname === 'gogermany.eu' ||
      hostname.endsWith('.gogermany.eu') ||
      hostname === 'gogermany.club' ||
      hostname === 'www.gogermany.club'
    );
  } catch {
    return false;
  }
}

/**
 * Builds an ordered, deduplicated list of full endpoint URLs for Daily Vocabulary generation:
 * - On static hosts (e.g. https://gogermany.club, https://www.gogermany.club, *.github.io),
 *   calls the Cloud Run backend directly (never tests non-existent /api/... on gogermany.club
 *   or the deprecated gogermany.eu domain).
 * - On integrated backend hosts (localhost, 127.0.0.1, *.run.app), tries same-origin first,
 *   then configured VITE_API_BASE_URL / Cloud Run fallback if distinct.
 */
export function buildDailyVocabEndpointCandidates(
  path: string,
  options?: EndpointCandidateOptions
): string[] {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const list: string[] = [];
  const pushUnique = (url: string) => {
    if (url && !list.includes(url)) {
      list.push(url);
    }
  };

  const currentOrigin = resolveCurrentOriginUrl(options?.origin);
  if (currentOrigin && isIntegratedBackendOrigin(currentOrigin)) {
    pushUnique(`${currentOrigin}${normalizedPath}`);
  }

  const rawConfiguredBase = isValidHttpBaseUrl(
    options?.apiBaseOverride !== undefined
      ? options.apiBaseOverride
      : readOptionalViteEnv('VITE_API_BASE_URL')
  );
  const configuredBase = isDisallowedConfiguredApiBase(rawConfiguredBase)
    ? ''
    : rawConfiguredBase;
  if (configuredBase) {
    pushUnique(`${configuredBase}${normalizedPath}`);
  }

  const fallbackBase = isValidHttpBaseUrl(options?.fallbackCloudRunBase);
  if (fallbackBase) {
    pushUnique(`${fallbackBase}${normalizedPath}`);
  }

  if (list.length === 0) {
    pushUnique(currentOrigin ? `${currentOrigin}${normalizedPath}` : normalizedPath);
  }

  return list;
}

function sanitizeVocabField(raw: unknown, maxLen: number): string {
  if (typeof raw !== 'string') return '';
  return raw.replace(/\s+/g, ' ').trim().slice(0, maxLen);
}

function normalizeVocabPos(raw: unknown): DailyVocabPartOfSpeech {
  const s = typeof raw === 'string' ? raw.trim() : '';
  return VALID_VOCAB_POS.has(s as DailyVocabPartOfSpeech)
    ? (s as DailyVocabPartOfSpeech)
    : 'Nomen';
}

function ensureVocabClozeSentence(
  clozeSentence: string,
  clozeAnswer: string,
  fallbackExample: string
): string {
  if (clozeSentence.includes('_____')) return clozeSentence;
  if (clozeAnswer) {
    const escaped = clozeAnswer.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`\\b${escaped}\\b`, 'i');
    if (regex.test(fallbackExample)) {
      return fallbackExample.replace(regex, '_____');
    }
  }
  return clozeSentence ? `${clozeSentence} _____` : 'Bitte ergänzen Sie: _____';
}

/**
 * Extracts and normalizes up to 15 DailyVocabItems from either direct `/daily-vocab` JSON,
 * wrapped `/api/ai-assistant` JSON (`{ reply: "{ \"items\": [...] }" }`),
 * or direct Gemini REST `generateContent` JSON (`{ candidates: [...] }`).
 */
export function extractDailyVocabItemsFromRawText(
  rawText: string,
  level: DailyVocabLevel = 'B1'
): DailyVocabItem[] | null {
  const trimmed = rawText.trim();
  if (!trimmed) return null;

  const tryParseJson = (input: string): unknown => {
    const cleaned = input
      .trim()
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/\s*```$/i, '')
      .trim();
    try {
      return JSON.parse(cleaned);
    } catch {
      const start = cleaned.indexOf('{');
      const end = cleaned.lastIndexOf('}');
      if (start >= 0 && end > start) {
        try {
          return JSON.parse(cleaned.slice(start, end + 1));
        } catch {
          return null;
        }
      }
      return null;
    }
  };

  let parsed = tryParseJson(trimmed);
  if (!parsed || typeof parsed !== 'object') return null;

  const rec = parsed as Record<string, unknown>;
  // Unwrap direct Gemini REST envelope `{ candidates: [{ content: { parts: [{ text }] } }] }`
  if (!Array.isArray(rec.items) && Array.isArray(rec.candidates)) {
    const firstCandidate = rec.candidates[0] as
      | { content?: { parts?: Array<{ text?: string }> } }
      | undefined;
    const partsText = (firstCandidate?.content?.parts ?? [])
      .map((p) => (typeof p?.text === 'string' ? p.text : ''))
      .join('\n')
      .trim();
    if (partsText) {
      parsed = tryParseJson(partsText);
    }
  }

  // Unwrap /api/ai-assistant envelope `{ reply: "..." }` or `{ text: "..." }`
  if (
    parsed &&
    typeof parsed === 'object' &&
    !Array.isArray((parsed as Record<string, unknown>).items)
  ) {
    const obj = parsed as Record<string, unknown>;
    const nested =
      typeof obj.reply === 'string'
        ? obj.reply
        : typeof obj.text === 'string'
          ? obj.text
          : typeof obj.answer === 'string'
            ? obj.answer
            : '';
    if (nested) {
      parsed = tryParseJson(nested);
    }
  }

  if (!parsed || typeof parsed !== 'object') return null;
  const rawItems = (parsed as Record<string, unknown>).items;
  if (!Array.isArray(rawItems) || rawItems.length === 0) return null;

  const seen = new Set<string>();
  const normalized: DailyVocabItem[] = [];

  for (const entry of rawItems) {
    if (!entry || typeof entry !== 'object') continue;
    const obj = entry as Record<string, unknown>;
    const partOfSpeech = normalizeVocabPos(obj.partOfSpeech);
    const formatted = normalizeDailyVocabItemFormatting(
      {
        word: sanitizeVocabField(obj.word, 160),
        partOfSpeech,
        explanationDe: sanitizeVocabField(obj.explanationDe, 240),
        exampleDe: sanitizeVocabField(obj.exampleDe, 280),
      },
      level
    );
    const word = formatted.word;
    const baseLemma =
      sanitizeVocabField(obj.baseLemma, 90) || word.split(/[,–↔·]/)[0].trim();
    const explanationDe = formatted.explanationDe;
    const exampleDe = formatted.exampleDe;
    const arabic = sanitizeVocabField(obj.arabic, 160);
    const clozeAnswer = sanitizeVocabField(obj.clozeAnswer, 80) || baseLemma;
    const clozeSentence = ensureVocabClozeSentence(
      sanitizeVocabField(obj.clozeSentence, 280),
      clozeAnswer,
      exampleDe
    );

    if (!word || !explanationDe || !exampleDe || !arabic) continue;
    const key = baseLemma.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);

    normalized.push({
      index: normalized.length + 1,
      word,
      baseLemma,
      partOfSpeech,
      explanationDe,
      exampleDe,
      arabic,
      clozeSentence,
      clozeAnswer,
    });
    if (normalized.length === 15) break;
  }

  return normalized.length >= 10 ? normalized : null;
}
