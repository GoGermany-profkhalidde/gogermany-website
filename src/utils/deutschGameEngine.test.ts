import assert from 'node:assert/strict';
import test from 'node:test';
import {
  clearGameDatasetCache,
  GAME_CATEGORIES_META,
  loadAllGameCounts,
  loadGameDataset,
  parseDelimitedCsvToObjects,
} from '../data/games/registry';
import type { GameCefrLevel, WortschatzEntry } from '../data/games/types';
import {
  buildLevelIndex,
  checkSatzbauAnswer,
  generateDynamicArtikelRound,
  generateDynamicMemoryRound,
  generateDynamicQuizRound,
  generateDynamicSatzbauRound,
  pickSameLevelDistractors,
} from './deutschGameEngine';

function createSeededRng(seed = 42): () => number {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 0x100000000;
  };
}

test('all 11 modular JSON files load lazily with real DE+AR entries, valid CEFR levels, and zero banned strings', async () => {
  clearGameDatasetCache();
  const counts = await loadAllGameCounts();
  assert.equal(GAME_CATEGORIES_META.length, 11);

  const bannedPattern = /gogermany\.eu|mit erfolg|hueber|klett|cornelsen|schneider/i;
  const validLevels = new Set<GameCefrLevel>(['A1', 'A2', 'B1', 'B2']);

  let totalEntries = 0;
  for (const meta of GAME_CATEGORIES_META) {
    const entries = await loadGameDataset(meta.id);
    assert.equal(counts[meta.id], entries.length, `live count matches array length for ${meta.id}`);
    assert.ok(entries.length >= 8, `${meta.id} has at least 8 playable starter items`);
    assert.equal(
      meta.starterCount,
      entries.length,
      `${meta.id} starterCount stays synchronized with JSON length`
    );
    totalEntries += entries.length;

    const seenIds = new Set<string>();
    for (const entry of entries) {
      assert.ok(entry.id && !seenIds.has(entry.id), `${meta.id} has unique id ${entry.id}`);
      seenIds.add(entry.id);
      assert.ok(validLevels.has(entry.level), `${meta.id}:${entry.id} has valid CEFR level`);
      assert.ok(entry.ar.trim().length > 0, `${meta.id}:${entry.id} has Arabic translation`);
    }

    const serialized = JSON.stringify(entries);
    assert.equal(
      bannedPattern.test(serialized),
      false,
      `${meta.id} contains zero banned publisher or gogermany.eu strings`
    );
  }

  assert.ok(totalEntries >= 160, `starter pack totals ${totalEntries} entries across 11 categories`);
});

test('pickSameLevelDistractors prioritizes exact CEFR level and never duplicates answers', async () => {
  const wortschatz = await loadGameDataset('wortschatz');
  const levelIndex = buildLevelIndex(wortschatz);
  const b1Entries = levelIndex.get('B1') ?? [];
  assert.ok(b1Entries.length >= 4, 'wortschatz has enough B1 entries for same-level distractors');

  const target = b1Entries[0];
  const b1Meanings = new Set(b1Entries.map((e) => e.meaningDe));

  const distractors = pickSameLevelDistractors(
    wortschatz,
    levelIndex,
    target,
    (e) => e.meaningDe,
    3,
    createSeededRng(101)
  );

  assert.equal(distractors.length, 3);
  assert.equal(new Set(distractors).size, 3, 'all 3 distractors are unique');
  assert.equal(distractors.includes(target.meaningDe), false, 'correct answer excluded from distractors');
  for (const d of distractors) {
    assert.equal(b1Meanings.has(d), true, `distractor "${d}" comes from the same B1 level`);
  }
});

test('same dataset dynamically powers Quiz, Paare-Memory, and Artikel-Schnellrunde', async () => {
  const wortschatz = await loadGameDataset('wortschatz');
  const rng = createSeededRng(7);

  const quiz = generateDynamicQuizRound('wortschatz', wortschatz, { roundSize: 8, rng });
  assert.equal(quiz.length, 8);
  for (const q of quiz) {
    assert.equal(q.options.length, 4);
    assert.equal(new Set(q.options).size, 4, 'no duplicate options');
    assert.ok(q.correctIndex >= 0 && q.correctIndex < 4);
  }

  const memory = generateDynamicMemoryRound('wortschatz', wortschatz, { pairCount: 4, rng });
  assert.equal(memory.pairs.length, 4);
  assert.equal(memory.rightOptions.length, 4);
  assert.equal(new Set(memory.pairs.map((p) => p.rightDe)).size, 4);

  const artikel = generateDynamicArtikelRound('wortschatz', wortschatz, { roundSize: 6, rng });
  assert.equal(artikel.length, 6);
  for (const a of artikel) {
    assert.ok(['der', 'die', 'das'].includes(a.correctArticle));
    assert.equal(/^(der|die|das)\s+/i.test(a.word), false, 'leading article stripped cleanly');
  }
});

test('Satzbau generator scrambles tokens and validates exact sentence assembly', async () => {
  const satzbau = await loadGameDataset('satzbau');
  const round = generateDynamicSatzbauRound(satzbau, { roundSize: 6, rng: createSeededRng(19) });
  assert.equal(round.length, 6);
  for (const item of round) {
    assert.equal(item.scrambledTokens.length, item.tokens.length);
    assert.notDeepEqual(item.scrambledTokens, item.tokens, 'tokens are genuinely scrambled');
    assert.equal(checkSatzbauAnswer(item.tokens, item.solution), true);
    assert.equal(checkSatzbauAnswer(item.scrambledTokens, item.solution), false);
  }
});

test('5,500-entry stress benchmark: indexing and generating 50 dynamic rounds stays instant (<150ms)', () => {
  const levels: GameCefrLevel[] = ['A1', 'A2', 'B1', 'B2'];
  const articles = ['der', 'die', 'das'] as const;
  const syntheticPool: WortschatzEntry[] = Array.from({ length: 5500 }, (_, i) => {
    const level = levels[i % levels.length];
    const article = articles[i % articles.length];
    return {
      id: `bulk-${i + 1}`,
      level,
      de: `${article} Begriff${i + 1}`,
      article,
      meaningDe: `Bedeutung Nummer ${i + 1} auf Stufe ${level}`,
      ar: `معنى رقم ${i + 1}`,
      example: `Das ist ein Beispielsatz für Begriff${i + 1}.`,
    };
  });

  const rng = createSeededRng(2026);
  const start = performance.now();
  const levelIndex = buildLevelIndex(syntheticPool);

  for (let r = 0; r < 25; r += 1) {
    const quiz = generateDynamicQuizRound(
      'wortschatz',
      syntheticPool,
      { levelFilter: levels[r % levels.length], roundSize: 10, rng },
      levelIndex
    );
    assert.equal(quiz.length, 10);
    assert.equal(quiz[0].options.length, 4);
    assert.equal(new Set(quiz[0].options).size, 4);
  }

  for (let r = 0; r < 25; r += 1) {
    const mem = generateDynamicMemoryRound(
      'wortschatz',
      syntheticPool,
      { pairCount: 4, rng },
      levelIndex
    );
    assert.equal(mem.pairs.length, 4);
  }

  const elapsedMs = performance.now() - start;
  assert.ok(elapsedMs < 150, `expected <150ms for 5,500 entries / 50 rounds, got ${elapsedMs.toFixed(1)}ms`);
});

test('parseDelimitedCsvToObjects converts semicolon-delimited wordlists cleanly', () => {
  const csv = [
    'id;level;de;article;meaningDe;ar',
    'ws-501;B1;der Bescheid;der;amtliche schriftliche Mitteilung;قرار رسمي',
    'ws-502;B2;die Frist;die;festgelegter Zeitraum bis zu einem Termin;مهلة زمنية',
  ].join('\n');

  const rows = parseDelimitedCsvToObjects(csv, ';');
  assert.equal(rows.length, 2);
  assert.equal(rows[0].de, 'der Bescheid');
  assert.equal(rows[1].level, 'B2');
  assert.equal(rows[1].ar, 'مهلة زمنية');
});
