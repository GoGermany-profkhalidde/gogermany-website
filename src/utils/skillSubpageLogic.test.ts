import assert from 'node:assert/strict';
import test from 'node:test';
import { ALL_EXERCISES } from '../data/exercises';
import {
  buildExpandedHangmanPool,
  buildSkillExerciseCards,
  buildSplitScreenPracticePayload,
  GERMAN_LEVEL_ENTRY_CARDS,
  getSkillHeadingDe,
  splitIntoHighlightableSentences,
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

test('buildSkillExerciseCards marks Card 1 free and Card 2+ non-free across all skills and levels', () => {
  const skills: SkillSubpageId[] = ['hoeren', 'lesen', 'schreiben', 'sprechen'];
  for (const level of ['A1', 'A2', 'B1', 'B2'] as const) {
    for (const skill of skills) {
      const cards = buildSkillExerciseCards(ALL_EXERCISES, level, skill, 'all');
      assert.ok(cards.length >= 3, `${level} ${skill} should have at least 3 exercise cards`);
      assert.equal(cards[0].isFreePreview, true, `${level} ${skill} Card 1 must be free`);
      assert.equal(cards[1].isFreePreview, false, `${level} ${skill} Card 2 must require unlock`);

      const simCards = buildSkillExerciseCards(ALL_EXERCISES, level, skill, 'simulation');
      assert.ok(simCards.length >= 1, `${level} ${skill} should include simulation cards`);
    }
  }
});

test('buildSplitScreenPracticePayload converts reading and listening exercises with highlightable sentences and meanings', () => {
  const readingCards = buildSkillExerciseCards(ALL_EXERCISES, 'B1', 'lesen', 'teil-2');
  const readingPayload = buildSplitScreenPracticePayload(readingCards[0]);
  assert.ok(readingPayload);
  assert.equal(readingPayload.mode, 'reading');
  assert.ok(readingPayload.sections.length >= 1);
  assert.ok(readingPayload.sections[0].sentences.length >= 1);
  assert.ok(readingPayload.questions.length >= 3);
  assert.ok(readingPayload.meanings.length >= 4);

  const listeningCards = buildSkillExerciseCards(ALL_EXERCISES, 'B2', 'hoeren', 'teil-1');
  const listeningPayload = buildSplitScreenPracticePayload(listeningCards[0]);
  assert.ok(listeningPayload);
  assert.equal(listeningPayload.mode, 'listening');
  assert.ok(listeningPayload.audioTranscript && listeningPayload.audioTranscript.length >= 1);
  assert.ok(listeningPayload.questions.length >= 3);
});

test('splitIntoHighlightableSentences and getSkillHeadingDe format German text and level headings cleanly', () => {
  const sentences = splitIntoHighlightableSentences(
    'Berlin ist groß. Viele Menschen arbeiten dort! Kommst du mit?'
  );
  assert.equal(sentences.length, 3);
  assert.equal(getSkillHeadingDe('B1', 'hoeren'), 'telc B1 Hören');
  assert.equal(getSkillHeadingDe('B2', 'lesen'), 'Deutsch B2 Lesen');
});

test('buildExpandedHangmanPool provides a rich multi-level German word bank across A1-B2', () => {
  const b1Pool = buildExpandedHangmanPool('B1');
  assert.ok(b1Pool.levelWords.length >= 10);
  assert.ok(b1Pool.totalWordsAllLevels >= 100);
});
