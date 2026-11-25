import assert from 'node:assert/strict';
import test from 'node:test';
import {
  PHONETIC_SOUND_GUIDES,
  PRONUNCIATION_CATEGORIES,
  PRONUNCIATION_EXERCISES,
  getPronunciationExercisesByCategory,
} from '../data/pronunciationExercises';
import {
  classifyPronunciationTier,
  computePronunciationSummary,
  evaluatePronunciation,
  formatRecordingTimer,
  mergePronunciationScore,
} from './pronunciationEvaluator';

test('pronunciation dataset has at least 40 complete exercises across all 5 required categories', () => {
  assert.ok(
    PRONUNCIATION_EXERCISES.length >= 40,
    `Expected >= 40 exercises, found ${PRONUNCIATION_EXERCISES.length}`
  );
  assert.equal(PRONUNCIATION_CATEGORIES.length, 5);

  const ids = new Set<string>();
  for (const cat of PRONUNCIATION_CATEGORIES) {
    const list = getPronunciationExercisesByCategory(cat.id);
    assert.ok(list.length >= 8, `Category ${cat.id} should have >= 8 exercises`);
  }

  for (const ex of PRONUNCIATION_EXERCISES) {
    assert.ok(!ids.has(ex.id), `Duplicate exercise id: ${ex.id}`);
    ids.add(ex.id);
    assert.ok(ex.germanText.trim().length > 10, `Missing German text in ${ex.id}`);
    assert.ok(ex.stressMarkedText.includes('**'), `Missing stress marks in ${ex.id}`);
    assert.ok(ex.ipa.startsWith('[') && ex.ipa.endsWith(']'), `Invalid IPA in ${ex.id}`);
    assert.ok(ex.translationAr.trim().length > 4, `Missing AR translation in ${ex.id}`);
    assert.ok(ex.translationFr.trim().length > 4, `Missing FR translation in ${ex.id}`);
    assert.ok(ex.translationDarija.trim().length > 4, `Missing Darija translation in ${ex.id}`);
    assert.ok(ex.focusSounds.length >= 1, `Missing focus sounds in ${ex.id}`);
    for (const s of ex.focusSounds) {
      assert.ok(PHONETIC_SOUND_GUIDES[s], `Missing guide for phonetic sound ${s}`);
    }
  }
});

test('evaluatePronunciation scores exact match at 100% green excellent', () => {
  const res = evaluatePronunciation(
    'Guten Tag, mein Name ist Karim und ich freue mich sehr.',
    'guten tag mein name ist karim und ich freue mich sehr',
    ['ch-ich', 'ei-eu-au']
  );
  assert.equal(res.score, 100);
  assert.equal(res.tier, 'excellent');
  assert.equal(res.matchedCount, res.totalTargetWords);
  assert.ok(res.wordDiffs.every((d) => d.status === 'correct'));
});

test('evaluatePronunciation aligns skipped words without cascading errors and flags phonetic sounds', () => {
  const res = evaluatePronunciation(
    'Fünf müde Schüler üben früh für ihre Prüfung in Zürich.',
    '5 mude schuler üben für ihre Prüfung in Zürich',
    ['umlaute', 'z-ts']
  );
  // "5" matches "Fünf", "üben/für/ihre/Prüfung/in/Zürich" stay aligned despite missing "früh"
  assert.equal(res.wordDiffs[0].status, 'correct');
  assert.equal(res.wordDiffs[1].status, 'wrong'); // mude vs müde
  assert.equal(res.wordDiffs[4].status, 'missing'); // früh skipped
  assert.equal(res.wordDiffs[res.wordDiffs.length - 1].status, 'correct'); // Zürich stays green!
  assert.ok(res.triggeredSoundKeys.includes('umlaute'));
  assert.ok(res.score >= 60 && res.score < 90, `Expected score in 60-89, got ${res.score}`);
});

test('evaluatePronunciation handles empty transcript and low-accuracy attempts cleanly', () => {
  const empty = evaluatePronunciation('Ich komme aus Marokko.', '', ['ch-ich']);
  assert.equal(empty.score, 0);
  assert.equal(empty.tier, 'practice');
  assert.equal(empty.matchedCount, 0);
  assert.ok(empty.wordDiffs.every((d) => d.status === 'missing'));

  assert.equal(classifyPronunciationTier(85), 'excellent');
  assert.equal(classifyPronunciationTier(84), 'good');
  assert.equal(classifyPronunciationTier(60), 'good');
  assert.equal(classifyPronunciationTier(59), 'practice');
});

test('progress merging keeps highest best score and summary computes averages accurately', () => {
  const first = mergePronunciationScore({}, 'a1-01-begruessung', 72, '2026-11-25T10:00:00Z');
  assert.equal(first.isNewBest, true);
  assert.equal(first.next['a1-01-begruessung'].bestScore, 72);
  assert.equal(first.next['a1-01-begruessung'].attempts, 1);

  const lower = mergePronunciationScore(
    first.next,
    'a1-01-begruessung',
    55,
    '2026-11-25T10:05:00Z'
  );
  assert.equal(lower.isNewBest, false);
  assert.equal(lower.next['a1-01-begruessung'].bestScore, 72);
  assert.equal(lower.next['a1-01-begruessung'].attempts, 2);

  const higher = mergePronunciationScore(
    lower.next,
    'a1-01-begruessung',
    94,
    '2026-11-25T10:10:00Z'
  );
  assert.equal(higher.isNewBest, true);
  assert.equal(higher.next['a1-01-begruessung'].bestScore, 94);
  assert.equal(higher.next['a1-01-begruessung'].attempts, 3);

  const summary = computePronunciationSummary(PRONUNCIATION_EXERCISES, higher.next);
  assert.equal(summary.practicedCount, 1);
  assert.equal(summary.masteredCount, 1);
  assert.equal(summary.averageBestScore, 94);
  assert.equal(formatRecordingTimer(65), '01:05');
});
