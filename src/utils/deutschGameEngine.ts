import type {
  AnyGameEntry,
  ArtikelEntry,
  DeutschGameId,
  DynamicGameMode,
  GameCefrLevel,
  GeneratedArtikelQuestion,
  GeneratedMemoryPair,
  GeneratedQuizQuestion,
  GeneratedSatzbauQuestion,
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

export const CEFR_LEVEL_ORDER: readonly GameCefrLevel[] = ['A1', 'A2', 'B1', 'B2'];

export const DYNAMIC_MODE_LABELS: Record<DynamicGameMode, { de: string; ar: string }> = {
  quiz: { de: 'Zufalls-Quiz', ar: 'اختبار عشوائي' },
  memory: { de: 'Paare-Memory', ar: 'لعبة الأزواج' },
  artikel: { de: 'Artikel-Schnellrunde', ar: 'جولة أدوات التعريف' },
  satzbau: { de: 'Satzbau-Puzzle', ar: 'تركيب الجملة' },
  hoerverstehen: { de: 'Hör-Quiz', ar: 'استماع وفهم' },
  bilder: { de: 'Bild-Quiz', ar: 'كلمات بالصور' },
};

const FALLBACK_VERB_PREP_DISTRACTORS = [
  'auf (+ Akk.)',
  'an (+ Dat.)',
  'für (+ Akk.)',
  'über (+ Akk.)',
  'von (+ Dat.)',
  'nach (+ Dat.)',
  'mit (+ Dat.)',
  'zu (+ Dat.)',
  'um (+ Akk.)',
  'aus (+ Dat.)',
];

export interface RoundOptions {
  levelFilter?: GameCefrLevel | 'ALL';
  roundSize?: number;
  solvedIds?: ReadonlySet<string>;
  rng?: () => number;
}

export function buildLevelIndex<T extends { level: GameCefrLevel }>(
  entries: readonly T[]
): Map<GameCefrLevel, T[]> {
  const index = new Map<GameCefrLevel, T[]>();
  for (const entry of entries) {
    const list = index.get(entry.level);
    if (list) {
      list.push(entry);
    } else {
      index.set(entry.level, [entry]);
    }
  }
  return index;
}

export function getAvailableLevels<T extends { level: GameCefrLevel }>(
  entries: readonly T[]
): GameCefrLevel[] {
  const present = new Set<GameCefrLevel>();
  for (const entry of entries) {
    present.add(entry.level);
  }
  return CEFR_LEVEL_ORDER.filter((lvl) => present.has(lvl));
}

function getAdjacentLevels(level: GameCefrLevel): GameCefrLevel[] {
  const pos = CEFR_LEVEL_ORDER.indexOf(level);
  return [...CEFR_LEVEL_ORDER]
    .filter((lvl) => lvl !== level)
    .sort((a, b) => Math.abs(CEFR_LEVEL_ORDER.indexOf(a) - pos) - Math.abs(CEFR_LEVEL_ORDER.indexOf(b) - pos));
}

function normalizeLabel(label: string): string {
  return label.trim().toLowerCase();
}

/**
 * Picks up to `count` unique distractor strings prioritizing the exact same CEFR level.
 * Uses bounded O(1) random probes instead of cloning/shuffling the entire pool,
 * keeping round generation instant even with 5,000+ entries per category.
 */
export function pickSameLevelDistractors<T extends { id: string; level: GameCefrLevel }>(
  allEntries: readonly T[],
  levelIndex: Map<GameCefrLevel, T[]>,
  target: T,
  getLabel: (entry: T) => string,
  count = 3,
  rng: () => number = Math.random
): string[] {
  const targetLabelNorm = normalizeLabel(getLabel(target));
  const used = new Set<string>([targetLabelNorm]);
  const picked: string[] = [];

  const sampleFromPool = (pool: readonly T[]) => {
    if (pool.length === 0 || picked.length >= count) return;

    // Fast O(1) random probes for large pools (5,000+ items)
    const maxProbes = Math.min(pool.length * 3, 40);
    for (let probe = 0; probe < maxProbes && picked.length < count; probe += 1) {
      const idx = Math.floor(rng() * pool.length);
      const candidate = pool[idx];
      if (!candidate || candidate.id === target.id) continue;
      const label = getLabel(candidate).trim();
      const norm = normalizeLabel(label);
      if (!label || used.has(norm)) continue;
      used.add(norm);
      picked.push(label);
    }

    // Deterministic scan fallback only if small pool didn't saturate via random probes
    if (picked.length < count && pool.length <= 64) {
      for (const candidate of pool) {
        if (picked.length >= count) break;
        if (candidate.id === target.id) continue;
        const label = getLabel(candidate).trim();
        const norm = normalizeLabel(label);
        if (!label || used.has(norm)) continue;
        used.add(norm);
        picked.push(label);
      }
    }
  };

  // 1) Same CEFR level first
  sampleFromPool(levelIndex.get(target.level) ?? []);

  // 2) Adjacent CEFR levels if fewer than `count` same-level unique distractors exist
  if (picked.length < count) {
    for (const adjLevel of getAdjacentLevels(target.level)) {
      if (picked.length >= count) break;
      sampleFromPool(levelIndex.get(adjLevel) ?? []);
    }
  }

  // 3) Full pool safety net
  if (picked.length < count) {
    sampleFromPool(allEntries);
  }

  return picked;
}

/**
 * Partial Fisher-Yates sampling: picks `k` unique random elements in O(k) swaps
 * without mutating the source array or sorting all 5,000+ entries.
 */
function sampleWithoutReplacement<T>(
  pool: readonly T[],
  k: number,
  rng: () => number
): T[] {
  const n = pool.length;
  if (n === 0 || k <= 0) return [];
  const take = Math.min(n, k);

  // Sparse swap map keeps memory O(k) even when n = 10,000!
  const swaps = new Map<number, T>();
  const getAt = (idx: number): T => (swaps.has(idx) ? (swaps.get(idx) as T) : pool[idx]);

  const result: T[] = [];
  for (let i = 0; i < take; i += 1) {
    const j = i + Math.floor(rng() * (n - i));
    const valI = getAt(i);
    const valJ = getAt(j);
    result.push(valJ);
    swaps.set(j, valI);
  }
  return result;
}

/**
 * Selects a compact playable round (default 10 items) from any pool up to 5,000+ items.
 * Prioritizes unsolved entries first, then mixes in solved entries for review.
 */
export function selectRoundSlice<T extends { id: string; level: GameCefrLevel }>(
  entries: readonly T[],
  options: RoundOptions = {},
  precomputedLevelIndex?: Map<GameCefrLevel, T[]>
): T[] {
  const {
    levelFilter = 'ALL',
    roundSize = 10,
    solvedIds,
    rng = Math.random,
  } = options;

  const pool =
    levelFilter === 'ALL'
      ? entries
      : precomputedLevelIndex?.get(levelFilter) ?? entries.filter((e) => e.level === levelFilter);

  if (pool.length === 0) return [];
  const targetSize = Math.min(roundSize, pool.length);

  if (!solvedIds || solvedIds.size === 0) {
    return sampleWithoutReplacement(pool, targetSize, rng);
  }

  const unsolved: T[] = [];
  const solved: T[] = [];
  for (const item of pool) {
    if (solvedIds.has(item.id)) {
      solved.push(item);
    } else {
      unsolved.push(item);
    }
  }

  if (unsolved.length >= targetSize) {
    return sampleWithoutReplacement(unsolved, targetSize, rng);
  }

  const chosenUnsolved = sampleWithoutReplacement(unsolved, unsolved.length, rng);
  const remaining = targetSize - chosenUnsolved.length;
  const chosenSolved = sampleWithoutReplacement(solved, remaining, rng);
  return [...chosenUnsolved, ...chosenSolved];
}

function buildShuffledOptions(
  correctLabel: string,
  distractors: readonly string[],
  rng: () => number
): { options: string[]; correctIndex: number } {
  const all = [correctLabel, ...distractors];
  const indices = all.map((_, idx) => idx);
  for (let i = indices.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = indices[i];
    indices[i] = indices[j];
    indices[j] = tmp;
  }
  const options = indices.map((idx) => all[idx]);
  const correctIndex = indices.indexOf(0);
  return { options, correctIndex };
}

export function stripLeadingArticle(phrase: string | undefined): string {
  return (phrase ?? '').trim().replace(/^(der|die|das)\s+/i, '').trim();
}

export function scrambleTokens(tokens: readonly string[], rng: () => number = Math.random): string[] {
  const arr = [...tokens];
  if (arr.length <= 1) return arr;
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  const isIdentical = arr.every((tok, idx) => tok === tokens[idx]);
  if (isIdentical) {
    const first = arr.shift();
    if (first !== undefined) arr.push(first);
  }
  return arr;
}

export function checkSatzbauAnswer(builtTokens: readonly string[], solution: string): boolean {
  const normalize = (s: string) => s.replace(/\s+/g, ' ').trim();
  return normalize(builtTokens.join(' ')) === normalize(solution);
}

/**
 * Generates a dynamic Multiple-Choice round (with automatic same-level distractors)
 * for any supported category.
 */
export function generateDynamicQuizRound(
  categoryId: DeutschGameId,
  entries: readonly AnyGameEntry[],
  options: RoundOptions = {},
  precomputedLevelIndex?: Map<GameCefrLevel, AnyGameEntry[]>
): GeneratedQuizQuestion[] {
  const rng = options.rng ?? Math.random;
  const levelIndex = precomputedLevelIndex ?? buildLevelIndex(entries);
  const selected = selectRoundSlice(entries, options, levelIndex);

  return selected.map((raw): GeneratedQuizQuestion => {
    switch (categoryId) {
      case 'wortschatz': {
        const entry = raw as WortschatzEntry;
        const distractors = pickSameLevelDistractors(
          entries as WortschatzEntry[],
          levelIndex as Map<GameCefrLevel, WortschatzEntry[]>,
          entry,
          (e) => e.meaningDe,
          3,
          rng
        );
        const { options: opts, correctIndex } = buildShuffledOptions(entry.meaningDe, distractors, rng);
        return {
          id: entry.id,
          level: entry.level,
          promptDe: `Was bedeutet „${entry.de}“?`,
          contextDe: entry.example ? `Beispiel: „${entry.example}“` : undefined,
          hintAr: entry.ar,
          options: opts,
          correctIndex,
          explanationDe: `${entry.de} (${entry.ar}) = ${entry.meaningDe}.`,
        };
      }

      case 'pflege-ausbildung': {
        const entry = raw as PflegeEntry;
        const distractors = pickSameLevelDistractors(
          entries as PflegeEntry[],
          levelIndex as Map<GameCefrLevel, PflegeEntry[]>,
          entry,
          (e) => e.meaningDe,
          3,
          rng
        );
        const { options: opts, correctIndex } = buildShuffledOptions(entry.meaningDe, distractors, rng);
        return {
          id: entry.id,
          level: entry.level,
          promptDe: `Was bedeutet „${entry.de}“ in der Pflege / Ausbildung?`,
          contextDe: entry.example ? `Praxis: „${entry.example}“` : undefined,
          hintAr: entry.ar,
          options: opts,
          correctIndex,
          explanationDe: `${entry.de} (${entry.ar}): ${entry.meaningDe}.`,
        };
      }

      case 'artikel': {
        const entry = raw as ArtikelEntry;
        const correctLabel = `${entry.article} ${entry.word}`;
        const otherArticles: GermanArticle[] = (['der', 'die', 'das'] as const).filter(
          (a) => a !== entry.article
        );
        const extraFromSameLevel = pickSameLevelDistractors(
          entries as ArtikelEntry[],
          levelIndex as Map<GameCefrLevel, ArtikelEntry[]>,
          entry,
          (e) => `${e.article} ${e.word}`,
          1,
          rng
        );
        const distractors = [
          `${otherArticles[0]} ${entry.word}`,
          `${otherArticles[1]} ${entry.word}`,
          ...extraFromSameLevel,
        ].slice(0, 3);
        const { options: opts, correctIndex } = buildShuffledOptions(correctLabel, distractors, rng);
        return {
          id: entry.id,
          level: entry.level,
          promptDe: `Welche Kombination aus Artikel und Nomen passt zu „${entry.ar}“?`,
          contextDe: entry.plural && entry.plural !== '-' ? `Plural: die ${entry.plural}` : undefined,
          hintAr: entry.ar,
          options: opts,
          correctIndex,
          explanationDe: `Richtig ist „${correctLabel}“. ${entry.tip ?? ''}`.trim(),
        };
      }

      case 'verben-praepositionen': {
        const entry = raw as VerbPrepEntry;
        const formatPrep = (e: VerbPrepEntry) => `${e.prep} (+ ${e.kas})`;
        const correctLabel = formatPrep(entry);
        const distractors = pickSameLevelDistractors(
          entries as VerbPrepEntry[],
          levelIndex as Map<GameCefrLevel, VerbPrepEntry[]>,
          entry,
          formatPrep,
          3,
          rng
        );
        for (const fallback of FALLBACK_VERB_PREP_DISTRACTORS) {
          if (distractors.length >= 3) break;
          if (
            normalizeLabel(fallback) !== normalizeLabel(correctLabel) &&
            !distractors.some((d) => normalizeLabel(d) === normalizeLabel(fallback))
          ) {
            distractors.push(fallback);
          }
        }
        const { options: opts, correctIndex } = buildShuffledOptions(correctLabel, distractors, rng);
        return {
          id: entry.id,
          level: entry.level,
          promptDe: entry.sentence,
          contextDe: `Verb: ${entry.verb}`,
          hintAr: entry.ar,
          options: opts,
          correctIndex,
          explanationDe: entry.tip ?? `${entry.verb} ${entry.prep} (+ ${entry.kas}).`,
        };
      }

      case 'synonyme': {
        const entry = raw as PairEntry;
        const distractors = pickSameLevelDistractors(
          entries as PairEntry[],
          levelIndex as Map<GameCefrLevel, PairEntry[]>,
          entry,
          (e) => e.match,
          3,
          rng
        );
        const { options: opts, correctIndex } = buildShuffledOptions(entry.match, distractors, rng);
        return {
          id: entry.id,
          level: entry.level,
          promptDe: `Welches Wort ist ein Synonym für „${entry.word}“?`,
          contextDe: entry.example,
          hintAr: entry.ar,
          options: opts,
          correctIndex,
          explanationDe: `„${entry.word}“ und „${entry.match}“ haben dieselbe Bedeutung (${entry.ar}).`,
        };
      }

      case 'antonyme': {
        const entry = raw as PairEntry;
        const distractors = pickSameLevelDistractors(
          entries as PairEntry[],
          levelIndex as Map<GameCefrLevel, PairEntry[]>,
          entry,
          (e) => e.match,
          3,
          rng
        );
        const { options: opts, correctIndex } = buildShuffledOptions(entry.match, distractors, rng);
        return {
          id: entry.id,
          level: entry.level,
          promptDe: `Was ist das Gegenteil (Antonym) von „${entry.word}“?`,
          contextDe: entry.example,
          hintAr: entry.ar,
          options: opts,
          correctIndex,
          explanationDe: `Das Gegenteil von „${entry.word}“ ist „${entry.match}“ (${entry.ar}).`,
        };
      }

      case 'paraphrase-memory': {
        const entry = raw as ParaphraseEntry;
        const distractors = pickSameLevelDistractors(
          entries as ParaphraseEntry[],
          levelIndex as Map<GameCefrLevel, ParaphraseEntry[]>,
          entry,
          (e) => e.paraphrase,
          3,
          rng
        );
        const { options: opts, correctIndex } = buildShuffledOptions(entry.paraphrase, distractors, rng);
        return {
          id: entry.id,
          level: entry.level,
          promptDe: `Welche Aussage bedeutet dasselbe wie: „${entry.statement}“?`,
          hintAr: entry.ar,
          options: opts,
          correctIndex,
          explanationDe: `Paraphrase: „${entry.paraphrase}“`,
        };
      }

      case 'redewendungen': {
        const entry = raw as RedewendungEntry;
        const distractors = pickSameLevelDistractors(
          entries as RedewendungEntry[],
          levelIndex as Map<GameCefrLevel, RedewendungEntry[]>,
          entry,
          (e) => e.meaning,
          3,
          rng
        );
        const { options: opts, correctIndex } = buildShuffledOptions(entry.meaning, distractors, rng);
        return {
          id: entry.id,
          level: entry.level,
          promptDe: `Was bedeutet die Redewendung „${entry.idiom}“?`,
          contextDe: entry.example ? `Beispiel: „${entry.example}“` : undefined,
          hintAr: entry.ar,
          options: opts,
          correctIndex,
          explanationDe: `„${entry.idiom}“ bedeutet: ${entry.meaning}.`,
        };
      }

      case 'woerter-bilder': {
        const entry = raw as PictureWordEntry;
        const distractors = pickSameLevelDistractors(
          entries as PictureWordEntry[],
          levelIndex as Map<GameCefrLevel, PictureWordEntry[]>,
          entry,
          (e) => e.de,
          3,
          rng
        );
        const { options: opts, correctIndex } = buildShuffledOptions(entry.de, distractors, rng);
        return {
          id: entry.id,
          level: entry.level,
          promptDe: 'Welches deutsche Wort passt zum Bild?',
          hintAr: entry.ar,
          options: opts,
          correctIndex,
          explanationDe: `${entry.de}${entry.example ? ` — Beispiel: „${entry.example}“` : ''}`,
          svgKey: entry.svgKey,
          emoji: entry.emoji,
        };
      }

      case 'hoerverstehen': {
        const entry = raw as HoerverstehenEntry;
        const distractors =
          entry.distractors && entry.distractors.length >= 3
            ? entry.distractors.slice(0, 3)
            : pickSameLevelDistractors(
                entries as HoerverstehenEntry[],
                levelIndex as Map<GameCefrLevel, HoerverstehenEntry[]>,
                entry,
                (e) => e.answer,
                3,
                rng
              );
        const { options: opts, correctIndex } = buildShuffledOptions(entry.answer, distractors, rng);
        return {
          id: entry.id,
          level: entry.level,
          promptDe: entry.question,
          hintAr: entry.ar,
          options: opts,
          correctIndex,
          explanationDe: entry.explanation ?? `Richtige Antwort: ${entry.answer}.`,
          transcriptDe: entry.transcript,
          audioTitleDe: entry.title,
        };
      }

      default: {
        // Satzbau fallback if ever called in quiz mode
        const entry = raw as SatzbauEntry;
        const distractors = pickSameLevelDistractors(
          entries as SatzbauEntry[],
          levelIndex as Map<GameCefrLevel, SatzbauEntry[]>,
          entry,
          (e) => e.solution,
          3,
          rng
        );
        const { options: opts, correctIndex } = buildShuffledOptions(entry.solution, distractors, rng);
        return {
          id: entry.id,
          level: entry.level,
          promptDe: 'Welcher deutsche Satz passt zur Übersetzung?',
          hintAr: entry.ar,
          options: opts,
          correctIndex,
          explanationDe: entry.solution,
        };
      }
    }
  });
}

/**
 * Generates an interactive Left <-> Right Paare-Memory round (default 4 unambiguous pairs)
 * from any pair-capable category!
 */
export function generateDynamicMemoryRound(
  categoryId: DeutschGameId,
  entries: readonly AnyGameEntry[],
  options: RoundOptions & { pairCount?: number } = {},
  precomputedLevelIndex?: Map<GameCefrLevel, AnyGameEntry[]>
): {
  pairs: GeneratedMemoryPair[];
  rightOptions: GeneratedMemoryPair[];
} {
  const rng = options.rng ?? Math.random;
  const pairCount = options.pairCount ?? 4;
  const levelIndex = precomputedLevelIndex ?? buildLevelIndex(entries);

  // Pull a slightly larger candidate slice so we can guarantee unique right-side labels
  const candidates = selectRoundSlice(
    entries,
    { ...options, roundSize: Math.min(entries.length, pairCount * 3) },
    levelIndex
  );

  const toPair = (raw: AnyGameEntry): GeneratedMemoryPair => {
    switch (categoryId) {
      case 'paraphrase-memory': {
        const e = raw as ParaphraseEntry;
        return { id: e.id, level: e.level, leftDe: e.statement, rightDe: e.paraphrase, hintAr: e.ar };
      }
      case 'wortschatz': {
        const e = raw as WortschatzEntry;
        return { id: e.id, level: e.level, leftDe: e.de, rightDe: e.meaningDe, hintAr: e.ar };
      }
      case 'pflege-ausbildung': {
        const e = raw as PflegeEntry;
        return { id: e.id, level: e.level, leftDe: e.de, rightDe: e.meaningDe, hintAr: e.ar };
      }
      case 'synonyme':
      case 'antonyme': {
        const e = raw as PairEntry;
        return { id: e.id, level: e.level, leftDe: e.word, rightDe: e.match, hintAr: e.ar };
      }
      case 'redewendungen': {
        const e = raw as RedewendungEntry;
        return { id: e.id, level: e.level, leftDe: e.idiom, rightDe: e.meaning, hintAr: e.ar };
      }
      case 'verben-praepositionen': {
        const e = raw as VerbPrepEntry;
        return {
          id: e.id,
          level: e.level,
          leftDe: e.verb,
          rightDe: `${e.prep} (+ ${e.kas})`,
          hintAr: e.ar,
        };
      }
      case 'artikel': {
        const e = raw as ArtikelEntry;
        return {
          id: e.id,
          level: e.level,
          leftDe: `${e.article} ${e.word}`,
          rightDe: e.ar,
          hintAr: e.plural && e.plural !== '-' ? `Plural: die ${e.plural}` : '',
        };
      }
      case 'woerter-bilder': {
        const e = raw as PictureWordEntry;
        return { id: e.id, level: e.level, leftDe: e.de, rightDe: e.ar, hintAr: e.example ?? '' };
      }
      default: {
        const e = raw as SatzbauEntry;
        return { id: e.id, level: e.level, leftDe: e.solution, rightDe: e.ar, hintAr: e.focus ?? '' };
      }
    }
  };

  const pairs: GeneratedMemoryPair[] = [];
  const usedLeft = new Set<string>();
  const usedRight = new Set<string>();

  for (const cand of candidates) {
    if (pairs.length >= pairCount) break;
    const pair = toPair(cand);
    const leftKey = normalizeLabel(pair.leftDe);
    const rightKey = normalizeLabel(pair.rightDe);
    if (!leftKey || !rightKey || usedLeft.has(leftKey) || usedRight.has(rightKey)) continue;
    usedLeft.add(leftKey);
    usedRight.add(rightKey);
    pairs.push(pair);
  }

  const rightOptions = [...pairs];
  if (rightOptions.length > 1) {
    for (let i = rightOptions.length - 1; i > 0; i -= 1) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = rightOptions[i];
      rightOptions[i] = rightOptions[j];
      rightOptions[j] = tmp;
    }
    if (rightOptions.every((p, idx) => p.id === pairs[idx].id)) {
      const first = rightOptions.shift();
      if (first) rightOptions.push(first);
    }
  }

  return { pairs, rightOptions };
}

/**
 * Generates a dynamic Artikel-Schnellrunde (`der / die / das`) from `artikel.json`
 * OR dynamically from noun-carrying entries in `wortschatz`, `pflege-ausbildung`, or `woerter-bilder`.
 */
export function generateDynamicArtikelRound(
  categoryId: DeutschGameId,
  entries: readonly AnyGameEntry[],
  options: RoundOptions = {}
): GeneratedArtikelQuestion[] {
  const artikelCapable = entries.filter((entry) => {
    const art = (entry as { article?: string }).article;
    return art === 'der' || art === 'die' || art === 'das';
  });

  const selected = selectRoundSlice(artikelCapable, options);

  return selected.map((raw): GeneratedArtikelQuestion => {
    if (categoryId === 'artikel') {
      const e = raw as ArtikelEntry;
      return {
        id: e.id,
        level: e.level,
        word: stripLeadingArticle(e.word),
        correctArticle: e.article,
        plural: e.plural,
        ar: e.ar,
        tipDe: e.tip ?? `Merke dir den Artikel immer zusammen mit dem Nomen: ${e.article} ${e.word}.`,
        exampleDe: e.example,
      };
    }

    if (categoryId === 'woerter-bilder') {
      const e = raw as PictureWordEntry;
      const cleanWord = stripLeadingArticle(e.de);
      return {
        id: e.id,
        level: e.level,
        word: cleanWord,
        correctArticle: e.article as GermanArticle,
        ar: e.ar,
        tipDe: `Richtig ist „${e.article} ${cleanWord}“ (${e.ar}).`,
        exampleDe: e.example,
      };
    }

    const e = raw as WortschatzEntry | PflegeEntry;
    const cleanWord = stripLeadingArticle(e.de);
    return {
      id: e.id,
      level: e.level,
      word: cleanWord,
      correctArticle: e.article as GermanArticle,
      plural: 'plural' in e ? e.plural : undefined,
      ar: e.ar,
      tipDe: e.meaningDe,
      exampleDe: e.example,
    };
  });
}

/**
 * Generates a dynamic Satzbau-Puzzle round with scrambled tokens guaranteed != solution order.
 */
export function generateDynamicSatzbauRound(
  entries: readonly SatzbauEntry[],
  options: RoundOptions = {}
): GeneratedSatzbauQuestion[] {
  const rng = options.rng ?? Math.random;
  const selected = selectRoundSlice(entries, options);

  return selected.map((entry) => ({
    id: entry.id,
    level: entry.level,
    tokens: entry.tokens,
    scrambledTokens: scrambleTokens(entry.tokens, rng),
    solution: entry.solution,
    ar: entry.ar,
    focusDe: entry.focus ?? 'Satzstellung im Deutschen',
  }));
}
