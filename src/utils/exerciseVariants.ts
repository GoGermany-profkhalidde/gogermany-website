import type {
  ExamLevel,
  Exercise,
  ExerciseCategory,
  Lesen1Exercise,
  Lesen2Exercise,
  Lesen3Exercise,
  ModelltestExercise,
  Sprachbausteine1Exercise,
  Sprachbausteine2Exercise,
} from '../types/exam';

export type DynamicTextCategory =
  | 'lesen-1'
  | 'lesen-2'
  | 'lesen-3'
  | 'sprachbausteine-1'
  | 'sprachbausteine-2';

export const DYNAMIC_TEXT_CATEGORIES: readonly DynamicTextCategory[] = [
  'lesen-1',
  'lesen-2',
  'lesen-3',
  'sprachbausteine-1',
  'sprachbausteine-2',
] as const;

export function isDynamicTextCategory(
  category: ExerciseCategory
): category is DynamicTextCategory {
  return (
    category === 'lesen-1' ||
    category === 'lesen-2' ||
    category === 'lesen-3' ||
    category === 'sprachbausteine-1' ||
    category === 'sprachbausteine-2'
  );
}

const UPPER_LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const ABC_KEYS: readonly ('a' | 'b' | 'c')[] = ['a', 'b', 'c'];

export function shuffleArray<T>(
  items: readonly T[],
  rng: () => number = Math.random
): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function shuffleDifferent<T>(
  items: readonly T[],
  keyFn: (item: T) => string,
  rng: () => number = Math.random
): T[] {
  if (items.length <= 1) return [...items];
  const originalSig = items.map(keyFn).join('||');
  for (let attempt = 0; attempt < 8; attempt += 1) {
    const candidate = shuffleArray(items, rng);
    if (candidate.map(keyFn).join('||') !== originalSig) {
      return candidate;
    }
  }
  // Deterministic rotation fallback if RNG repeatedly returned identity
  return [...items.slice(1), items[0]];
}

export function randomizeLesen1(
  exercise: Lesen1Exercise,
  rng: () => number = Math.random
): Lesen1Exercise {
  const shuffledHeadlines = shuffleDifferent(
    exercise.headlines,
    (h) => `${h.key}:${h.text}`,
    rng
  );
  const headlineKeyMap = new Map<string, string>();
  const remappedHeadlines = shuffledHeadlines.map((h, idx) => {
    const newKey = UPPER_LETTERS[idx] ?? h.key;
    headlineKeyMap.set(h.key, newKey);
    return {
      key: newKey,
      text: h.text,
    };
  });

  const shuffledTexts = shuffleDifferent(
    exercise.texts,
    (t) => `${t.number}:${t.content.slice(0, 32)}`,
    rng
  );
  const textNumberMap = new Map<number, number>();
  shuffledTexts.forEach((t, idx) => {
    textNumberMap.set(t.number, idx + 1);
  });

  const remappedTexts = shuffledTexts.map((t, idx) => {
    const newNumber = idx + 1;
    const remappedExplanation = t.explanation.replace(
      /\b(Text)\s+(\d+)\b/g,
      (match, prefix: string, numStr: string) => {
        const mapped = textNumberMap.get(Number(numStr));
        return mapped !== undefined ? `${prefix} ${mapped}` : match;
      }
    );
    return {
      ...t,
      number: newNumber,
      correctHeadline: headlineKeyMap.get(t.correctHeadline) ?? t.correctHeadline,
      explanation: remappedExplanation,
    };
  });

  return {
    ...exercise,
    headlines: remappedHeadlines,
    texts: remappedTexts,
  };
}

export function randomizeLesen2(
  exercise: Lesen2Exercise,
  rng: () => number = Math.random
): Lesen2Exercise {
  const shuffledQuestions = shuffleDifferent(
    exercise.questions,
    (q) => `${q.number}:${q.prompt}`,
    rng
  );

  const remappedQuestions = shuffledQuestions.map((q, idx) => {
    const shuffledOptions = shuffleDifferent(
      q.options,
      (o) => `${o.key}:${o.text}`,
      rng
    );
    let newCorrect: 'a' | 'b' | 'c' = q.correct;
    const remappedOptions = shuffledOptions.map((opt, optIdx) => {
      const newKey = ABC_KEYS[optIdx] ?? opt.key;
      if (opt.key === q.correct) {
        newCorrect = newKey;
      }
      return {
        key: newKey,
        text: opt.text,
      };
    });

    return {
      ...q,
      number: idx + 1,
      options: remappedOptions,
      correct: newCorrect,
    };
  });

  return {
    ...exercise,
    questions: remappedQuestions,
  };
}

function remapLesen3Explanation(
  explanation: string,
  adKeyMap: Map<string, string>
): string {
  return explanation.replace(
    /\b(Anzeige)\s+([A-L])\b/g,
    (_full, prefix: string, oldKey: string) => {
      const mapped = adKeyMap.get(oldKey);
      return mapped ? `${prefix} ${mapped}` : `${prefix} ${oldKey}`;
    }
  );
}

export function randomizeLesen3(
  exercise: Lesen3Exercise,
  rng: () => number = Math.random
): Lesen3Exercise {
  const shuffledAds = shuffleDifferent(
    exercise.ads,
    (a) => `${a.key}:${a.headline}`,
    rng
  );
  const adKeyMap = new Map<string, string>();
  const remappedAds = shuffledAds.map((ad, idx) => {
    const newKey = UPPER_LETTERS[idx] ?? ad.key;
    adKeyMap.set(ad.key, newKey);
    return {
      ...ad,
      key: newKey,
    };
  });

  const shuffledSituations = shuffleDifferent(
    exercise.situations,
    (s) => `${s.number}:${s.text.slice(0, 32)}`,
    rng
  );

  const remappedSituations = shuffledSituations.map((sit, idx) => ({
    ...sit,
    number: idx + 1,
    correctAd:
      sit.correctAd === 'X'
        ? 'X'
        : adKeyMap.get(sit.correctAd) ?? sit.correctAd,
    explanation: remapLesen3Explanation(sit.explanation, adKeyMap),
  }));

  return {
    ...exercise,
    ads: remappedAds,
    situations: remappedSituations,
  };
}

export function randomizeSprachbausteine1(
  exercise: Sprachbausteine1Exercise,
  rng: () => number = Math.random
): Sprachbausteine1Exercise {
  const remappedGaps = exercise.gaps.map((gap) => {
    const shuffledOptions = shuffleDifferent(
      gap.options,
      (o) => `${o.key}:${o.text}`,
      rng
    );
    let newCorrect: 'a' | 'b' | 'c' = gap.correct;
    const remappedOptions = shuffledOptions.map((opt, optIdx) => {
      const newKey = ABC_KEYS[optIdx] ?? opt.key;
      if (opt.key === gap.correct) {
        newCorrect = newKey;
      }
      return {
        key: newKey,
        text: opt.text,
      };
    });

    return {
      ...gap,
      options: remappedOptions,
      correct: newCorrect,
    };
  });

  return {
    ...exercise,
    gaps: remappedGaps,
  };
}

export function randomizeSprachbausteine2(
  exercise: Sprachbausteine2Exercise,
  rng: () => number = Math.random
): Sprachbausteine2Exercise {
  return {
    ...exercise,
    wordBank: shuffleDifferent(exercise.wordBank, (w) => w, rng),
  };
}

export function randomizeDynamicExercise<T extends Exercise>(
  exercise: T,
  rng: () => number = Math.random
): T {
  switch (exercise.category) {
    case 'lesen-1':
      return randomizeLesen1(exercise, rng) as T;
    case 'lesen-2':
      return randomizeLesen2(exercise, rng) as T;
    case 'lesen-3':
      return randomizeLesen3(exercise, rng) as T;
    case 'sprachbausteine-1':
      return randomizeSprachbausteine1(exercise, rng) as T;
    case 'sprachbausteine-2':
      return randomizeSprachbausteine2(exercise, rng) as T;
    default:
      return exercise;
  }
}

export function pickNextExerciseInPool<T extends Exercise>(
  pool: readonly T[],
  options: {
    currentId?: string;
    seenIds?: readonly string[];
    completedIds?: readonly string[];
    rng?: () => number;
  } = {}
): T | undefined {
  if (pool.length === 0) return undefined;
  if (pool.length === 1) return pool[0];

  const rng = options.rng ?? Math.random;
  const currentId = options.currentId;
  const seenSet = new Set(options.seenIds ?? []);
  const completedSet = new Set(options.completedIds ?? []);

  // Tier 1: Never seen in recent cycle AND not completed AND not current
  const freshUnpracticed = pool.filter(
    (ex) =>
      ex.id !== currentId && !seenSet.has(ex.id) && !completedSet.has(ex.id)
  );
  if (freshUnpracticed.length > 0) {
    return freshUnpracticed[Math.floor(rng() * freshUnpracticed.length)];
  }

  // Tier 2: Not seen in current cycle AND not current
  const unseen = pool.filter(
    (ex) => ex.id !== currentId && !seenSet.has(ex.id)
  );
  if (unseen.length > 0) {
    return unseen[Math.floor(rng() * unseen.length)];
  }

  // Tier 3: Reset cycle — any exercise different from currentId
  const different = pool.filter((ex) => ex.id !== currentId);
  if (different.length > 0) {
    return different[Math.floor(rng() * different.length)];
  }

  return pool[0];
}

export interface DynamicModelltestParts {
  lesen1?: Lesen1Exercise;
  lesen2?: Lesen2Exercise;
  lesen3?: Lesen3Exercise;
  sb1?: Sprachbausteine1Exercise;
  sb2?: Sprachbausteine2Exercise;
}

export interface ModelltestPartIds {
  lesen1Id?: string;
  lesen2Id?: string;
  lesen3Id?: string;
  sb1Id?: string;
  sb2Id?: string;
}

export function pickDynamicModelltestParts(
  exercise: ModelltestExercise,
  allExercises: readonly Exercise[],
  options: {
    rotateTexts: boolean;
    previousIds?: ModelltestPartIds;
    seenIds?: readonly string[];
    rng?: () => number;
  }
): DynamicModelltestParts {
  const rng = options.rng ?? Math.random;
  const byId = new Map(allExercises.map((e) => [e.id, e]));
  const level: ExamLevel = exercise.level;

  const pickPart = <T extends Exercise>(
    category: DynamicTextCategory,
    defaultId: string,
    prevId?: string
  ): T | undefined => {
    const pool = allExercises.filter(
      (e): e is T => e.level === level && e.category === category
    );
    const chosen = options.rotateTexts
      ? pickNextExerciseInPool(pool, {
          currentId: prevId ?? defaultId,
          seenIds: options.seenIds,
          rng,
        }) ?? (byId.get(defaultId) as T | undefined)
      : (byId.get(defaultId) as T | undefined);
    return chosen ? randomizeDynamicExercise(chosen, rng) : undefined;
  };

  return {
    lesen1: pickPart<Lesen1Exercise>(
      'lesen-1',
      exercise.lesen1Id,
      options.previousIds?.lesen1Id
    ),
    lesen2: pickPart<Lesen2Exercise>(
      'lesen-2',
      exercise.lesen2Id,
      options.previousIds?.lesen2Id
    ),
    lesen3: pickPart<Lesen3Exercise>(
      'lesen-3',
      exercise.lesen3Id,
      options.previousIds?.lesen3Id
    ),
    sb1: pickPart<Sprachbausteine1Exercise>(
      'sprachbausteine-1',
      exercise.sb1Id,
      options.previousIds?.sb1Id
    ),
    sb2: pickPart<Sprachbausteine2Exercise>(
      'sprachbausteine-2',
      exercise.sb2Id,
      options.previousIds?.sb2Id
    ),
  };
}
