import {
  GENERATOR_TOPIC_BANKS,
  getGeneratorLevelDefinition,
} from '../data/grammarWorksheets/generatorCatalog';
import {
  GeneratorConfig,
  GeneratorExerciseFormat,
  GeneratorTopicBank,
  GrammarCompactTable,
  GrammarExerciseItem,
  GrammarWorksheetLevel,
  GrammarWorksheetTopic,
} from '../types/grammarWorksheets';

export function getTopicsForLevel(level: GrammarWorksheetLevel): GeneratorTopicBank[] {
  return GENERATOR_TOPIC_BANKS.filter((topic) => topic.level === level);
}

/** Deterministic PRNG (Mulberry32) so generation is reproducible in tests & fresh on every seed bump */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function deterministicShuffle<T>(items: T[], seed: number): T[] {
  const copy = [...items];
  const rng = mulberry32(seed);
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function matchesFormat(item: GrammarExerciseItem, format: GeneratorExerciseFormat): boolean {
  if (format === 'mixed') return true;
  return item.type === format;
}

function cloneItemWithNumber(
  item: GrammarExerciseItem,
  newId: number,
  topicTag: string | undefined,
  seed: number
): GrammarExerciseItem {
  if (item.type === 'fill') {
    return {
      ...item,
      id: newId,
      topicTag,
      gaps: item.gaps.map((g, idx) => ({
        ...g,
        id: `gen-${seed}-${newId}-${idx}-${g.id}`,
      })),
    };
  }
  return {
    ...item,
    id: newId,
    topicTag,
  };
}

/**
 * Generates an interactive & DIN A4 printable GrammarWorksheetTopic tailored to
 * the chosen CEFR level (A1–C2), selected topics, sublevel filter, format, and exercise count.
 */
export function generateCustomWorksheet(config: GeneratorConfig): GrammarWorksheetTopic {
  const levelDef = getGeneratorLevelDefinition(config.level);
  const allLevelTopics = getTopicsForLevel(config.level);

  const selectedTopics =
    config.selectedTopicIds.length > 0
      ? allLevelTopics.filter((t) => config.selectedTopicIds.includes(t.id))
      : allLevelTopics;

  const activeTopics = selectedTopics.length > 0 ? selectedTopics : allLevelTopics;
  const isMultiTopic = activeTopics.length > 1;

  // Step 1: Collect candidate items from selected topics, honoring sublevel & format
  type TaggedItem = { item: GrammarExerciseItem; topic: GeneratorTopicBank };
  const collectFromTopics = (
    topics: GeneratorTopicBank[],
    enforceSublevel: boolean,
    enforceFormat: boolean
  ): TaggedItem[] => {
    const out: TaggedItem[] = [];
    for (const topic of topics) {
      for (const item of topic.items) {
        if (
          enforceSublevel &&
          config.sublevelFilter !== 'ALL' &&
          item.sublevelTag &&
          item.sublevelTag !== config.sublevelFilter
        ) {
          continue;
        }
        if (enforceFormat && !matchesFormat(item, config.format)) {
          continue;
        }
        out.push({ item, topic });
      }
    }
    return out;
  };

  // Primary pool: selected topics with sublevel + format filters
  let primaryPool = collectFromTopics(activeTopics, true, true);
  // Fallback 1: relax sublevel filter within selected topics if pool is too small
  if (primaryPool.length < config.count && config.sublevelFilter !== 'ALL') {
    const relaxed = collectFromTopics(activeTopics, false, true);
    const seen = new Set(primaryPool.map((p) => `${p.topic.id}-${p.item.id}`));
    for (const entry of relaxed) {
      const k = `${entry.topic.id}-${entry.item.id}`;
      if (!seen.has(k)) {
        primaryPool.push(entry);
        seen.add(k);
      }
    }
  }

  // Shuffle primary pool deterministically (preserving fair round-robin balance when multi-topic)
  let chosen: TaggedItem[] = [];
  if (isMultiTopic) {
    // Round-robin across selected topics after shuffling each topic's items
    const perTopicQueues = activeTopics.map((topic, idx) => {
      const topicItems = primaryPool.filter((entry) => entry.topic.id === topic.id);
      return deterministicShuffle(topicItems, config.seed + idx * 97 + 13);
    });
    let added = true;
    while (chosen.length < config.count && added) {
      added = false;
      for (const queue of perTopicQueues) {
        if (chosen.length >= config.count) break;
        const next = queue.shift();
        if (next) {
          chosen.push(next);
          added = true;
        }
      }
    }
  } else {
    chosen = deterministicShuffle(primaryPool, config.seed + 31).slice(0, config.count);
  }

  // Fallback 2: if user asked for more items than available in the single topic (e.g. 10/12),
  // enrich from remaining topics of the SAME CEFR level (and same format first, then mixed)
  const usedKeys = new Set(chosen.map((c) => `${c.topic.id}-${c.item.id}`));
  if (chosen.length < config.count) {
    const levelSameFormat = deterministicShuffle(
      collectFromTopics(allLevelTopics, false, true).filter(
        (e) => !usedKeys.has(`${e.topic.id}-${e.item.id}`)
      ),
      config.seed + 71
    );
    for (const entry of levelSameFormat) {
      if (chosen.length >= config.count) break;
      chosen.push(entry);
      usedKeys.add(`${entry.topic.id}-${entry.item.id}`);
    }
  }
  if (chosen.length < config.count) {
    const levelAnyFormat = deterministicShuffle(
      collectFromTopics(allLevelTopics, false, false).filter(
        (e) => !usedKeys.has(`${e.topic.id}-${e.item.id}`)
      ),
      config.seed + 113
    );
    for (const entry of levelAnyFormat) {
      if (chosen.length >= config.count) break;
      chosen.push(entry);
      usedKeys.add(`${entry.topic.id}-${entry.item.id}`);
    }
  }

  // Show topic badges on items whenever items come from more than one topic
  const uniqueTopicIdsInResult = new Set(chosen.map((c) => c.topic.id));
  const showTopicTags = uniqueTopicIdsInResult.size > 1;

  const finalItems: GrammarExerciseItem[] = chosen.map((entry, index) =>
    cloneItemWithNumber(
      entry.item,
      index + 1,
      showTopicTags ? entry.topic.shortTitle : undefined,
      config.seed
    )
  );

  // Include compact grammar tables for up to 2 selected topics (clean DIN A4 fit)
  const tables: GrammarCompactTable[] = activeTopics.slice(0, 2).map((t) => t.table);

  const title =
    activeTopics.length === 1
      ? activeTopics[0].title
      : activeTopics.length === allLevelTopics.length
        ? `Gemischtes ${config.level}-Trainingsblatt (Alle Themen)`
        : `Individuelles ${config.level}-Übungsblatt (${activeTopics.length} Themen)`;

  const sublevelNote =
    config.sublevelFilter !== 'ALL' ? ` · Schwerpunkt ${config.sublevelFilter}` : '';

  const subtitle =
    activeTopics.length === 1
      ? `${activeTopics[0].summary}${sublevelNote}`
      : `Kombiniert aus: ${activeTopics.map((t) => t.shortTitle).join(' · ')}${sublevelNote}`;

  const formatInstruction =
    config.format === 'fill'
      ? 'Ergänzen Sie die passenden grammatischen Formen oder Begriffe in den Lücken.'
      : config.format === 'mc'
        ? 'Wählen Sie bei jeder Aufgabe die grammatisch und stilistisch zutreffende Lösung (a, b oder c).'
        : 'Lösen Sie die Lückentext- und Auswahlaufgaben passend zum gewählten Sprachniveau.';

  return {
    id: `generated-${config.level.toLowerCase()}-${config.seed}`,
    topicNumber: config.seed,
    level: config.level,
    levelLabel: levelDef.label,
    title,
    subtitle,
    tables,
    exerciseTitle: `Generiertes ${config.level}-Arbeitsblatt (${finalItems.length} Aufgaben)`,
    exerciseInstruction: formatInstruction,
    items: finalItems,
    registerBadge: levelDef.registerLabel,
  };
}
