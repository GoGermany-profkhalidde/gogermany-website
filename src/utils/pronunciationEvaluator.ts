import type {
  PhoneticSoundKey,
  PronunciationEvaluationResult,
  PronunciationExercise,
  PronunciationProgressMap,
  PronunciationScoreTier,
  WordDiffItem,
} from '../types/pronunciationTrainer';

export const PRONUNCIATION_STORAGE_PREFIX = 'gogermany-pronunciation-scores-v1';

const GERMAN_NUMBER_WORDS: Record<string, string> = {
  '0': 'null',
  '1': 'eins',
  '2': 'zwei',
  '3': 'drei',
  '4': 'vier',
  '5': 'fünf',
  '6': 'sechs',
  '7': 'sieben',
  '8': 'acht',
  '9': 'neun',
  '10': 'zehn',
  '11': 'elf',
  '12': 'zwölf',
  '13': 'dreizehn',
  '14': 'vierzehn',
  '15': 'fünfzehn',
  '16': 'sechzehn',
  '17': 'siebzehn',
  '18': 'achtzehn',
  '19': 'neunzehn',
  '20': 'zwanzig',
  '24': 'vierundzwanzig',
  '30': 'dreißig',
  '40': 'vierzig',
  '50': 'fünfzig',
  '60': 'sechzig',
  '70': 'siebzig',
  '80': 'achtzig',
  '90': 'neunzig',
  '100': 'hundert',
};

/**
 * Splits display words while stripping surrounding punctuation for clean diffing.
 */
export function tokenizeDisplayWords(text: string): string[] {
  return text
    .replace(/[–—]/g, ' ')
    .split(/\s+/)
    .map((w) => w.replace(/^[.,!?;:„“"'()[\]«»-]+|[.,!?;:„“"'()[\]«»-]+$/g, ''))
    .filter(Boolean);
}

/**
 * Normalizes a German word for phonetic/textual comparison while preserving umlauts
 * so missing umlauts are accurately caught in phonetic feedback.
 */
export function normalizeGermanWord(word: string): string {
  const cleaned = word
    .toLowerCase()
    .trim()
    .replace(/^[.,!?;:„“"'()[\]«»-]+|[.,!?;:„“"'()[\]«»-]+$/g, '')
    .replace(/ß/g, 'ss');

  if (GERMAN_NUMBER_WORDS[cleaned]) {
    return GERMAN_NUMBER_WORDS[cleaned].replace(/ß/g, 'ss');
  }
  return cleaned;
}

export function levenshteinDistance(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;

  const prev = new Array<number>(n + 1);
  const curr = new Array<number>(n + 1);

  for (let j = 0; j <= n; j++) prev[j] = j;

  for (let i = 1; i <= m; i++) {
    curr[0] = i;
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= n; j++) prev[j] = curr[j];
  }
  return prev[n];
}

export function computeWordSimilarity(targetRaw: string, spokenRaw: string): number {
  const a = normalizeGermanWord(targetRaw);
  const b = normalizeGermanWord(spokenRaw);
  if (!a && !b) return 1;
  if (!a || !b) return 0;
  if (a === b) return 1;
  const maxLen = Math.max(a.length, b.length);
  const dist = levenshteinDistance(a, b);
  return Math.max(0, 1 - dist / maxLen);
}

/**
 * Detects German phonetic sound categories contained in a word.
 */
export function detectWordPhoneticSounds(word: string): PhoneticSoundKey[] {
  const lower = word.toLowerCase();
  const detected = new Set<PhoneticSoundKey>();

  if (/[äöü]/.test(lower)) {
    detected.add('umlaute');
  }
  if (/(a|o|u|au)ch/.test(lower)) {
    detected.add('ch-ach');
  }
  if (/(i|e|ä|ö|ü|ei|eu|äu|l|n|r)ch/.test(lower) || /ig$/.test(lower)) {
    detected.add('ch-ich');
  }
  if (/sch/.test(lower) || /^(sp|st)/.test(lower) || /(ent|ver|vor|be)(sp|st)/.test(lower)) {
    detected.add('sch-sp-st');
  }
  if (/[z]/.test(lower) || /tient/.test(lower)) {
    detected.add('z-ts');
  }
  if (/(ei|ie|eu|äu)/.test(lower)) {
    detected.add('ei-eu-au');
  }
  if (/r/.test(lower)) {
    detected.add('r-laut');
  }
  if (lower.length >= 14) {
    detected.add('komposita');
  }

  return Array.from(detected);
}

export function classifyPronunciationTier(score: number): PronunciationScoreTier {
  if (score >= 85) return 'excellent';
  if (score >= 60) return 'good';
  return 'practice';
}

/**
 * Aligns target sentence words against spoken transcript words using dynamic programming
 * so skipped or inserted words do not cascade into false errors across the rest of the sentence.
 */
export function evaluatePronunciation(
  targetText: string,
  spokenTranscript: string,
  exerciseFocusSounds: PhoneticSoundKey[] = []
): PronunciationEvaluationResult {
  const targetDisplay = tokenizeDisplayWords(targetText);
  const spokenDisplay = tokenizeDisplayWords(spokenTranscript);

  const m = targetDisplay.length;
  const n = spokenDisplay.length;

  if (m === 0) {
    return {
      score: 0,
      tier: 'practice',
      spokenTranscript: spokenTranscript.trim(),
      targetText,
      wordDiffs: [],
      matchedCount: 0,
      totalTargetWords: 0,
      triggeredSoundKeys: exerciseFocusSounds.slice(0, 3),
      feedbackDe: 'Kein Zielsatz vorhanden.',
      feedbackAr: 'لا توجد جملة مستهدفة.',
      feedbackFr: 'Aucune phrase cible disponible.',
    };
  }

  if (n === 0) {
    const missingDiffs: WordDiffItem[] = targetDisplay.map((tw) => ({
      targetWord: tw,
      status: 'missing',
      similarity: 0,
    }));
    return {
      score: 0,
      tier: 'practice',
      spokenTranscript: '',
      targetText,
      wordDiffs: missingDiffs,
      matchedCount: 0,
      totalTargetWords: m,
      triggeredSoundKeys: exerciseFocusSounds.slice(0, 3),
      feedbackDe:
        'Es wurde kein gesprochener Text erkannt. Sprich bitte klar und nah am Mikrofon und versuche es erneut.',
      feedbackAr:
        'لم يتم التقاط كلام واضح. يرجى التحدث بوضوح وبالقرب من الميكروفون ثم المحاولة مرة أخرى.',
      feedbackFr:
        'Aucune parole reconnue. Parlez clairement près du microphone et réessayez.',
    };
  }

  // Needleman-Wunsch alignment maximizing total word similarity
  const GAP_PENALTY = -0.35;
  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array<number>(n + 1).fill(0));
  const trace: ('diag' | 'up' | 'left')[][] = Array.from({ length: m + 1 }, () =>
    new Array<'diag' | 'up' | 'left'>(n + 1).fill('diag')
  );

  for (let i = 1; i <= m; i++) {
    dp[i][0] = i * GAP_PENALTY;
    trace[i][0] = 'up';
  }
  for (let j = 1; j <= n; j++) {
    dp[0][j] = j * GAP_PENALTY;
    trace[0][j] = 'left';
  }

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const sim = computeWordSimilarity(targetDisplay[i - 1], spokenDisplay[j - 1]);
      // Reward matches, penalize poor substitutions less than double gaps
      const matchReward = sim >= 0.8 ? 1 + sim : sim >= 0.45 ? sim : -0.45;
      const diag = dp[i - 1][j - 1] + matchReward;
      const up = dp[i - 1][j] + GAP_PENALTY;
      const left = dp[i][j - 1] + GAP_PENALTY;

      if (diag >= up && diag >= left) {
        dp[i][j] = diag;
        trace[i][j] = 'diag';
      } else if (up >= left) {
        dp[i][j] = up;
        trace[i][j] = 'up';
      } else {
        dp[i][j] = left;
        trace[i][j] = 'left';
      }
    }
  }

  // Backtrack to build per-target-word diffs
  const reversedDiffs: WordDiffItem[] = [];
  let i = m;
  let j = n;

  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && trace[i][j] === 'diag') {
      const targetWord = targetDisplay[i - 1];
      const spokenWord = spokenDisplay[j - 1];
      const sim = computeWordSimilarity(targetWord, spokenWord);
      const isCorrect =
        normalizeGermanWord(targetWord) === normalizeGermanWord(spokenWord) ||
        (targetWord.length >= 6 && sim >= 0.85);

      reversedDiffs.push({
        targetWord,
        spokenWord,
        status: isCorrect ? 'correct' : 'wrong',
        similarity: sim,
      });
      i--;
      j--;
    } else if (i > 0 && (j === 0 || trace[i][j] === 'up')) {
      reversedDiffs.push({
        targetWord: targetDisplay[i - 1],
        status: 'missing',
        similarity: 0,
      });
      i--;
    } else {
      // Extra spoken word: skip without breaking target alignment
      j--;
    }
  }

  const wordDiffs = reversedDiffs.reverse();
  const matchedCount = wordDiffs.filter((d) => d.status === 'correct').length;

  // Score combines exact word accuracy (75%) + partial phonetic similarity on near-misses (25%)
  let weightedSum = 0;
  for (const item of wordDiffs) {
    if (item.status === 'correct') {
      weightedSum += 1;
    } else if (item.status === 'wrong') {
      weightedSum += item.similarity * 0.45;
    }
  }

  // Slight penalty if user spoke way more unrelated extra words
  const extraWordCount = Math.max(0, n - m);
  const extraPenalty = extraWordCount > 2 ? Math.min(0.15, (extraWordCount - 2) * 0.04) : 0;

  const rawRatio = Math.max(0, Math.min(1, weightedSum / m - extraPenalty));
  const score = Math.round(rawRatio * 100);
  const tier = classifyPronunciationTier(score);

  // Collect phonetic sound keys from problematic words first, then fall back to exercise focus
  const soundCounts = new Map<PhoneticSoundKey, number>();
  for (const item of wordDiffs) {
    if (item.status !== 'correct') {
      for (const sound of detectWordPhoneticSounds(item.targetWord)) {
        soundCounts.set(sound, (soundCounts.get(sound) ?? 0) + 1);
      }
    }
  }

  const prioritizedSounds = Array.from(soundCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([key]) => key);

  const triggeredSoundKeys: PhoneticSoundKey[] = [];
  for (const k of [...prioritizedSounds, ...exerciseFocusSounds]) {
    if (!triggeredSoundKeys.includes(k) && triggeredSoundKeys.length < 3) {
      triggeredSoundKeys.push(k);
    }
  }

  let feedbackDe = '';
  let feedbackAr = '';
  let feedbackFr = '';

  if (tier === 'excellent') {
    feedbackDe =
      score === 100
        ? 'Hervorragend! Alle Wörter wurden klar und präzise ausgesprochen.'
        : 'Sehr starke Aussprache! Fast jedes Wort stimmt – vergleiche noch kurz die Melodie mit dem Muster.';
    feedbackAr =
      score === 100
        ? 'ممتاز جداً! تم نطق جميع الكلمات بوضوح ودقة عالية.'
        : 'نطق قوي جداً! معظم الكلمات صحيحة، قارن النبرة مع النطق النموذجي للتثبيت.';
    feedbackFr =
      score === 100
        ? 'Excellent ! Tous les mots ont été prononcés avec clarté et précision.'
        : 'Très bonne prononciation ! Presque tous les mots sont justes.';
  } else if (tier === 'good') {
    feedbackDe =
      'Guter Versuch! Achte auf die rot markierten Wörter, höre dir das Muster langsam (0,75x) an und sprich noch einmal nach.';
    feedbackAr =
      'محاولة جيدة! ركّز على الكلمات المحددة بالأحمر، استمع للنطق البطيء (0.75x) ثم أعد المحاولة.';
    feedbackFr =
      'Bon essai ! Travaillez les mots en rouge, écoutez le modèle lentement (0,75x) puis réessayez.';
  } else {
    feedbackDe =
      'Noch etwas Übung nötig – kein Problem! Höre zuerst die langsame Muster-Aussprache (0,75x) und sprich den Satz in Ruhe Wort für Wort.';
    feedbackAr =
      'تحتاج إلى مزيد من التدريب – لا تقلق! استمع أولاً للنطق البطيء (0.75x) وكرر الجملة بهدوء كلمة بكلمة.';
    feedbackFr =
      'Encore un peu d’entraînement ! Écoutez d’abord le modèle lentement (0,75x) puis répétez posément.';
  }

  return {
    score,
    tier,
    spokenTranscript: spokenTranscript.trim(),
    targetText,
    wordDiffs,
    matchedCount,
    totalTargetWords: m,
    triggeredSoundKeys,
    feedbackDe,
    feedbackAr,
    feedbackFr,
  };
}

export function getPronunciationStorageKey(userId?: string | null): string {
  const cleaned = (userId ?? '').trim();
  return cleaned ? `${PRONUNCIATION_STORAGE_PREFIX}:${cleaned}` : PRONUNCIATION_STORAGE_PREFIX;
}

export function loadPronunciationProgress(userId?: string | null): PronunciationProgressMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(getPronunciationStorageKey(userId));
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    if (!parsed || typeof parsed !== 'object') return {};

    const clean: PronunciationProgressMap = {};
    for (const [key, val] of Object.entries(parsed)) {
      if (val && typeof val === 'object') {
        const rec = val as Record<string, unknown>;
        const bestScore =
          typeof rec.bestScore === 'number'
            ? Math.max(0, Math.min(100, Math.round(rec.bestScore)))
            : 0;
        const attempts =
          typeof rec.attempts === 'number' && rec.attempts > 0 ? Math.round(rec.attempts) : 1;
        const lastPracticedAt =
          typeof rec.lastPracticedAt === 'string' ? rec.lastPracticedAt : new Date().toISOString();
        clean[key] = { bestScore, attempts, lastPracticedAt };
      }
    }
    return clean;
  } catch {
    return {};
  }
}

export function mergePronunciationScore(
  current: PronunciationProgressMap,
  exerciseId: string,
  score: number,
  nowIso: string = new Date().toISOString()
): { next: PronunciationProgressMap; isNewBest: boolean } {
  const boundedScore = Math.max(0, Math.min(100, Math.round(score)));
  const existing = current[exerciseId];
  const prevBest = existing?.bestScore ?? -1;
  const isNewBest = boundedScore > prevBest && boundedScore > 0;

  const next: PronunciationProgressMap = {
    ...current,
    [exerciseId]: {
      bestScore: Math.max(existing?.bestScore ?? 0, boundedScore),
      attempts: (existing?.attempts ?? 0) + 1,
      lastPracticedAt: nowIso,
    },
  };
  return { next, isNewBest };
}

export function savePronunciationProgress(
  progress: PronunciationProgressMap,
  userId?: string | null
): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(getPronunciationStorageKey(userId), JSON.stringify(progress));
  } catch {
    // Ignore storage quota restrictions
  }
}

export function computePronunciationSummary(
  exercises: PronunciationExercise[],
  progress: PronunciationProgressMap
): {
  totalExercises: number;
  practicedCount: number;
  masteredCount: number;
  averageBestScore: number;
} {
  let practicedCount = 0;
  let masteredCount = 0;
  let sumBest = 0;

  for (const ex of exercises) {
    const rec = progress[ex.id];
    if (rec && rec.attempts > 0) {
      practicedCount++;
      sumBest += rec.bestScore;
      if (rec.bestScore >= 85) {
        masteredCount++;
      }
    }
  }

  return {
    totalExercises: exercises.length,
    practicedCount,
    masteredCount,
    averageBestScore: practicedCount > 0 ? Math.round(sumBest / practicedCount) : 0,
  };
}

export function formatRecordingTimer(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
