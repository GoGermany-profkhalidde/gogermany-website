import assert from 'node:assert/strict';
import test from 'node:test';
import { ALL_EXERCISES } from '../data/exercises';
import {
  buildExpandedHangmanPool,
  buildLearnLevelGrammarCards,
  buildLearnLevelIdioms,
  buildLearnLevelMixedPracticeCards,
  buildLearnLevelVocabCards,
  buildSkillExerciseCards,
  buildSplitScreenPracticePayload,
  DASHBOARD_PROVIDER_OPTIONS,
  GERMAN_LEVEL_ENTRY_CARDS,
  getSkillHeadingDe,
  splitIntoHighlightableSentences,
  type DashboardProviderFilter,
  type SkillSubpageId,
} from './skillSubpageLogic';

test('GERMAN_LEVEL_ENTRY_CARDS defines exactly 4 core German levels A1-B2 with clear labels', () => {
  assert.equal(GERMAN_LEVEL_ENTRY_CARDS.length, 4);
  assert.deepEqual(
    GERMAN_LEVEL_ENTRY_CARDS.map((c) => c.level),
    ['A1', 'A2', 'B1', 'B2']
  );
  assert.equal(GERMAN_LEVEL_ENTRY_CARDS[0].titleDe, 'A1 · Anfänger');
  assert.equal(GERMAN_LEVEL_ENTRY_CARDS[1].titleDe, 'A2 · Grundstufe');
  assert.equal(GERMAN_LEVEL_ENTRY_CARDS[2].titleDe, 'B1 · Mittelstufe');
  assert.equal(GERMAN_LEVEL_ENTRY_CARDS[3].titleDe, 'B2 · Beruf & Prüfung');
});

test('DASHBOARD_PROVIDER_OPTIONS exposes Alle, TELC (uppercase), Goethe, and ÖSD', () => {
  assert.deepEqual(
    DASHBOARD_PROVIDER_OPTIONS.map((p) => p.id),
    ['all', 'telc', 'goethe', 'oesd']
  );
  assert.equal(DASHBOARD_PROVIDER_OPTIONS[1].labelDe, 'TELC');
  assert.equal(DASHBOARD_PROVIDER_OPTIONS[2].labelDe, 'Goethe');
  assert.equal(DASHBOARD_PROVIDER_OPTIONS[3].labelDe, 'ÖSD');
});

test('Every (A1-B2) x (TELC, Goethe, ÖSD) combination has >= 6 cards in Hoeren, Lesen, Sprachbausteine, Schreiben, Sprechen and >= 3 Modelltests in Komplett', () => {
  const providers: Exclude<DashboardProviderFilter, 'all'>[] = ['telc', 'goethe', 'oesd'];
  const practiceSkills: Exclude<SkillSubpageId, 'komplett'>[] = [
    'hoeren',
    'lesen',
    'sprachbausteine',
    'schreiben',
    'sprechen',
  ];

  for (const level of ['A1', 'A2', 'B1', 'B2'] as const) {
    for (const provider of providers) {
      for (const skill of practiceSkills) {
        const cards = buildSkillExerciseCards(ALL_EXERCISES, level, skill, 'all', provider);
        assert.ok(
          cards.length >= 6,
          `${level} ${provider} ${skill} expected >= 6 cards, got ${cards.length}`
        );
        assert.equal(
          cards[0].isFreePreview,
          true,
          `${level} ${provider} ${skill} Card 1 must be free`
        );
        assert.equal(
          cards[1].isFreePreview,
          false,
          `${level} ${provider} ${skill} Card 2 must require unlock`
        );
        assert.ok(
          cards.every((c) => c.provider === provider),
          `${level} ${provider} ${skill} cards must all match selected provider`
        );
      }

      const fullTests = buildSkillExerciseCards(ALL_EXERCISES, level, 'komplett', 'all', provider);
      assert.ok(
        fullTests.length >= 3,
        `${level} ${provider} komplett expected >= 3 Modelltests, got ${fullTests.length}`
      );
      assert.equal(fullTests[0].isFreePreview, true);
      assert.equal(fullTests[1].isFreePreview, false);
    }
  }
});

test('Path 1 (Deutsch lernen) returns strictly level-filtered Grammatik, Wortschatz, Redewendungen, and Übungen for A1, A2, B1, and B2', () => {
  for (const level of ['A1', 'A2', 'B1', 'B2'] as const) {
    const grammar = buildLearnLevelGrammarCards(ALL_EXERCISES, level);
    assert.ok(grammar.length >= 4, `${level} grammar should have >= 4 cards`);
    assert.equal(grammar[0].isFreePreview, true);
    assert.ok(grammar.every((c) => c.level === level));

    const grammarPayload = buildSplitScreenPracticePayload(grammar[0]);
    assert.ok(grammarPayload && grammarPayload.questions.length >= 3);

    const vocab = buildLearnLevelVocabCards(level);
    assert.ok(vocab.length >= 10, `${level} vocab should have >= 10 entries`);
    assert.ok(vocab.every((v) => v.level === level));

    const idioms = buildLearnLevelIdioms(level);
    assert.ok(idioms.length >= 5, `${level} Redewendungen should have >= 5 entries`);
    assert.ok(idioms.every((i) => i.level === level));

    const mixed = buildLearnLevelMixedPracticeCards(ALL_EXERCISES, level);
    assert.ok(mixed.length >= 6, `${level} mixed exercises should have >= 6 cards`);
    assert.equal(mixed[0].isFreePreview, true);
    assert.ok(mixed.every((m) => m.level === level));
  }
});

test('buildSplitScreenPracticePayload builds interactive payloads for Sprachbausteine, Lesen, Hören, Schreiben, and Sprechen', () => {
  const sbCards = buildSkillExerciseCards(ALL_EXERCISES, 'B2', 'sprachbausteine', 'all', 'telc');
  const sbPayload = buildSplitScreenPracticePayload(sbCards[0]);
  assert.ok(sbPayload);
  assert.equal(sbPayload.mode, 'reading');
  assert.equal(sbPayload.providerLabelDe, 'TELC');
  assert.ok(sbPayload.questions.length >= 3);

  const oesdSb = buildSkillExerciseCards(ALL_EXERCISES, 'A1', 'sprachbausteine', 'all', 'oesd');
  const oesdSbPayload = buildSplitScreenPracticePayload(oesdSb[0]);
  assert.ok(oesdSbPayload && oesdSbPayload.questions.length >= 3);

  const goetheSpeak = buildSkillExerciseCards(ALL_EXERCISES, 'B1', 'sprechen', 'all', 'goethe');
  const speakPayload = buildSplitScreenPracticePayload(goetheSpeak[0]);
  assert.ok(
    speakPayload?.speakingPrompt && speakPayload.speakingPrompt.sampleDialogue.length >= 2
  );
});

test('splitIntoHighlightableSentences and getSkillHeadingDe format headings cleanly with TELC uppercase', () => {
  const sentences = splitIntoHighlightableSentences(
    'Berlin ist groß. Viele Menschen arbeiten dort! Kommst du mit?'
  );
  assert.equal(sentences.length, 3);
  assert.equal(getSkillHeadingDe('B1', 'hoeren', 'telc'), 'TELC B1 Hören');
  assert.equal(
    getSkillHeadingDe('B2', 'sprachbausteine', 'telc'),
    'TELC B2 Lückentexte / Sprachbausteine'
  );
  assert.equal(getSkillHeadingDe('B1', 'lesen', 'goethe'), 'Goethe B1 Lesen');
  assert.equal(getSkillHeadingDe('A1', 'sprechen', 'oesd'), 'ÖSD A1 Sprechen');
});

test('buildExpandedHangmanPool provides a rich multi-level German word bank across A1-B2', () => {
  const b1Pool = buildExpandedHangmanPool('B1');
  assert.ok(b1Pool.levelWords.length >= 10);
  assert.ok(b1Pool.totalWordsAllLevels >= 100);
});
