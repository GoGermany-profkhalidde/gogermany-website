import type {
  DictationEvaluationResult,
  DictationExercise,
  DictationLevel,
  DictationWordDiffItem,
} from '../types/dictation';

export const GERMAN_SPECIAL_CHARS = ['ä', 'ö', 'ü', 'Ä', 'Ö', 'Ü', 'ß'] as const;

export const DICTATION_LEVELS: DictationLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

export const DICTATION_STARTER_LEVELS: Array<'A1' | 'A2' | 'B1' | 'B2'> = ['A1', 'A2', 'B1', 'B2'];

export const DICTATION_NORMAL_RATE = 0.95;
export const DICTATION_SLOW_RATE = 0.75;
export const DICTATION_SENTENCE_PAUSE_MS = 1800;

const VALID_LEVELS = new Set<string>(DICTATION_LEVELS);

/**
 * Splits a German dictation text into clean individual sentences for
 * sentence-by-sentence slow listening and sentence repetition.
 */
export function splitDictationIntoSentences(text: string): string[] {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (!normalized) return [];

  // Protect common German abbreviations so they don't split a sentence prematurely
  const protectedText = normalized
    .replace(/\b(z\.\s*B\.|u\.\s*a\.|d\.\s*h\.|Dr\.|Prof\.|Hr\.|Fr\.|Nr\.|ca\.|bzw\.|usw\.)/gi, (m) =>
      m.replace(/\./g, '__DOT__')
    );

  const rawParts = protectedText.match(/[^.!?]+[.!?]*/g) ?? [protectedText];
  return rawParts
    .map((part) => part.replace(/__DOT__/g, '.').trim())
    .filter((part) => part.length > 0);
}

/**
 * Extracts word tokens from a German text, stripping surrounding punctuation
 * while preserving German umlauts, ß, digits, and internal hyphens (e.g. E-Mail).
 */
export function tokenizeDictationWords(text: string): string[] {
  const cleaned = text.replace(/[„“”"‚‘’()[\]{}:;!?.,…/\\]/g, ' ');
  return cleaned
    .split(/\s+/)
    .map((token) => token.replace(/^[-–—']+|[-–—']+$/g, '').trim())
    .filter((token) => token.length > 0);
}

function charLevenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;

  const prev = new Array<number>(n + 1);
  const curr = new Array<number>(n + 1);
  for (let j = 0; j <= n; j += 1) prev[j] = j;

  for (let i = 1; i <= m; i += 1) {
    curr[0] = i;
    for (let j = 1; j <= n; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= n; j += 1) prev[j] = curr[j];
  }
  return prev[n];
}

function substitutionCost(expected: string, actual: string): number {
  if (expected === actual) return 0;
  const expLow = expected.toLowerCase();
  const actLow = actual.toLowerCase();
  if (expLow === actLow) return 0.35; // Only capitalization differs (e.g. haus -> Haus)

  const maxLen = Math.max(expLow.length, actLow.length);
  const dist = charLevenshtein(expLow, actLow);
  const ratio = maxLen > 0 ? dist / maxLen : 1;
  // Close misspellings strongly prefer substitution over delete+insert
  if (ratio <= 0.5) return 0.7;
  if (ratio <= 0.75) return 1.15;
  return 1.65;
}

/**
 * Word-by-word dynamic programming alignment between the original German dictation
 * and the student's written text. Handles skipped words, extra words, spelling typos,
 * and German noun/sentence capitalization errors without cascading shifts.
 */
export function evaluateDictationAttempt(
  originalText: string,
  studentText: string
): DictationEvaluationResult {
  const expectedWords = tokenizeDictationWords(originalText);
  const actualWords = tokenizeDictationWords(studentText);

  const m = expectedWords.length;
  const n = actualWords.length;

  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array<number>(n + 1).fill(0));
  const trace: Array<Array<'match' | 'sub' | 'del' | 'ins'>> = Array.from({ length: m + 1 }, () =>
    new Array<'match' | 'sub' | 'del' | 'ins'>(n + 1).fill('match')
  );

  for (let i = 1; i <= m; i += 1) {
    dp[i][0] = i;
    trace[i][0] = 'del';
  }
  for (let j = 1; j <= n; j += 1) {
    dp[0][j] = j;
    trace[0][j] = 'ins';
  }

  for (let i = 1; i <= m; i += 1) {
    for (let j = 1; j <= n; j += 1) {
      const subCost = dp[i - 1][j - 1] + substitutionCost(expectedWords[i - 1], actualWords[j - 1]);
      const delCost = dp[i - 1][j] + 1;
      const insCost = dp[i][j - 1] + 1;

      if (subCost <= delCost && subCost <= insCost) {
        dp[i][j] = subCost;
        trace[i][j] = expectedWords[i - 1] === actualWords[j - 1] ? 'match' : 'sub';
      } else if (delCost <= insCost) {
        dp[i][j] = delCost;
        trace[i][j] = 'del';
      } else {
        dp[i][j] = insCost;
        trace[i][j] = 'ins';
      }
    }
  }

  const items: DictationWordDiffItem[] = [];
  let i = m;
  let j = n;

  while (i > 0 || j > 0) {
    const step = trace[i][j];
    if (i > 0 && j > 0 && (step === 'match' || step === 'sub')) {
      const exp = expectedWords[i - 1];
      const act = actualWords[j - 1];
      if (exp === act) {
        items.push({ status: 'correct', expected: exp, actual: act });
      } else if (exp.toLowerCase() === act.toLowerCase()) {
        items.push({ status: 'case-error', expected: exp, actual: act });
      } else {
        items.push({ status: 'spelling-error', expected: exp, actual: act });
      }
      i -= 1;
      j -= 1;
    } else if (i > 0 && (j === 0 || step === 'del')) {
      items.push({ status: 'missing', expected: expectedWords[i - 1] });
      i -= 1;
    } else {
      items.push({ status: 'extra', actual: actualWords[j - 1] });
      j -= 1;
    }
  }

  items.reverse();

  let correctWords = 0;
  let caseErrors = 0;
  let spellingErrors = 0;
  let missingWords = 0;
  let extraWords = 0;

  for (const item of items) {
    if (item.status === 'correct') correctWords += 1;
    else if (item.status === 'case-error') caseErrors += 1;
    else if (item.status === 'spelling-error') spellingErrors += 1;
    else if (item.status === 'missing') missingWords += 1;
    else if (item.status === 'extra') extraWords += 1;
  }

  const denominator = Math.max(1, m + extraWords);
  const percentage = m === 0 ? 0 : Math.min(100, Math.max(0, Math.round((correctWords / denominator) * 100)));

  let feedbackDe = 'Sehr guter Anfang! Höre dir das Diktat noch einmal langsam Satz für Satz an.';
  let feedbackAr = 'بداية جيدة! استمع إلى الإملاء مرة أخرى ببطء جملة بجملة وراجع الأخطاء الملوّنة.';

  if (percentage === 100 && extraWords === 0) {
    feedbackDe = 'Perfekt! 100 % fehlerfrei geschrieben — hervorragende Arbeit!';
    feedbackAr = 'ممتاز! كتبتَ الإملاء بنسبة 100% بدون أي خطأ — عمل رائع جداً!';
  } else if (percentage >= 90) {
    feedbackDe = 'Ausgezeichnet! Fast alle Wörter und Groß-/Kleinschreibungen sind korrekt.';
    feedbackAr = 'رائع جداً! تقريباً كل الكلمات والأحرف الكبيرة والصغيرة صحيحة.';
  } else if (percentage >= 75) {
    feedbackDe = 'Gut gemacht! Achte besonders auf die rot markierten Wörter und die Großschreibung von Nomen.';
    feedbackAr = 'أحسنت! انتبه خاصة للكلمات المحددة بالأحمر ولكتابة الأسماء الألمانية بحرف كبير.';
  } else if (percentage >= 50) {
    feedbackDe = 'Solider Versuch! Nutze die Funktion „Langsam & Satz für Satz“, um jedes Wort genau zu hören.';
    feedbackAr = 'محاولة جيدة! استخدم زر الاستماع البطيء جملة بجملة لكتابة كل كلمة بدقة.';
  }

  return {
    percentage,
    totalExpectedWords: m,
    correctWords,
    caseErrors,
    spellingErrors,
    missingWords,
    extraWords,
    items,
    feedbackDe,
    feedbackAr,
  };
}

/**
 * Inserts a German special character (ä, ö, ü, Ä, Ö, Ü, ß) at the active cursor/selection range.
 */
export function insertCharAtSelection(
  currentValue: string,
  char: string,
  selectionStart: number,
  selectionEnd: number
): { nextValue: string; nextCursor: number } {
  const safeStart = Math.max(0, Math.min(selectionStart, currentValue.length));
  const safeEnd = Math.max(safeStart, Math.min(selectionEnd, currentValue.length));
  const nextValue = currentValue.slice(0, safeStart) + char + currentValue.slice(safeEnd);
  return {
    nextValue,
    nextCursor: safeStart + char.length,
  };
}

export function slugifyDictationId(title: string): string {
  const base = title
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 44);
  const suffix = Math.random().toString(36).slice(2, 6);
  return `diktat-${base || 'uebung'}-${suffix}`;
}

export function sanitizeCustomAudioUrl(val: unknown): string | undefined {
  if (typeof val !== 'string') return undefined;
  const trimmed = val.trim();
  if (!trimmed) return undefined;
  if (/^data:audio\/[a-zA-Z0-9.+-]+(?:;[a-zA-Z0-9=._+-]+)*;base64,[A-Za-z0-9+/=]+$/.test(trimmed)) {
    return trimmed;
  }
  if (/^https?:\/\/.{4,500}$/.test(trimmed)) {
    return trimmed;
  }
  return undefined;
}

export function validateAndNormalizeDictation(
  raw: Record<string, unknown>,
  defaults?: {
    id?: string;
    level?: DictationLevel;
    source?: 'starter' | 'custom';
    published?: boolean;
  }
): DictationExercise {
  const levelStr = typeof raw.level === 'string' ? raw.level.toUpperCase() : '';
  const level: DictationLevel = VALID_LEVELS.has(levelStr)
    ? (levelStr as DictationLevel)
    : (defaults?.level ?? 'A1');

  const titleDe =
    typeof raw.titleDe === 'string' && raw.titleDe.trim().length >= 2
      ? raw.titleDe.trim().slice(0, 160)
      : 'Neues Deutsch-Diktat';

  const titleAr =
    typeof raw.titleAr === 'string' && raw.titleAr.trim().length >= 2
      ? raw.titleAr.trim().slice(0, 180)
      : 'إملاء ألماني جديد';

  const germanText =
    typeof raw.germanText === 'string' && raw.germanText.trim().length >= 5
      ? raw.germanText.trim().slice(0, 4000)
      : 'Guten Tag! Ich lerne jeden Tag Deutsch mit GoGermany.';

  const arabicTranslation =
    typeof raw.arabicTranslation === 'string' && raw.arabicTranslation.trim().length >= 2
      ? raw.arabicTranslation.trim().slice(0, 4000)
      : 'نهارك سعيد! أتعلم اللغة الألمانية كل يوم مع منصة GoGermany.';

  const tipDe =
    typeof raw.tipDe === 'string' && raw.tipDe.trim().length >= 2
      ? raw.tipDe.trim().slice(0, 600)
      : 'Achte im Deutschen immer auf die Großschreibung aller Nomen und Satzanfänge sowie auf Umlaute (ä, ö, ü) und ß.';

  const tipAr =
    typeof raw.tipAr === 'string' && raw.tipAr.trim().length >= 2
      ? raw.tipAr.trim().slice(0, 600)
      : 'انتبه دائماً لكتابة جميع الأسماء وبداية الجمل بحرف كبير، ولا تنسَ أحرف ä و ö و ü و ß.';

  const rawId =
    typeof raw.id === 'string' && /^[a-zA-Z0-9_-]{3,80}$/.test(raw.id.trim())
      ? raw.id.trim()
      : defaults?.id ?? slugifyDictationId(titleDe);

  const customAudioDataUrl = sanitizeCustomAudioUrl(raw.customAudioDataUrl);

  return {
    id: rawId,
    level,
    titleDe,
    titleAr,
    germanText,
    arabicTranslation,
    tipDe,
    tipAr,
    ...(customAudioDataUrl ? { customAudioDataUrl } : {}),
    published: typeof raw.published === 'boolean' ? raw.published : (defaults?.published ?? true),
    source:
      raw.source === 'starter' || raw.source === 'custom'
        ? raw.source
        : (defaults?.source ?? 'custom'),
    createdAt: typeof raw.createdAt === 'string' ? raw.createdAt : undefined,
    updatedAt: typeof raw.updatedAt === 'string' ? raw.updatedAt : undefined,
  };
}
