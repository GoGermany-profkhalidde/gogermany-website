import assert from 'node:assert/strict';
import test from 'node:test';
import {
  OESD_B2_DACH_ENTRIES,
  OESD_B2_DACH_QUIZ,
  OESD_B2_GRAMMAR_UNITS,
  OESD_B2_REDEMITTEL,
  OESD_B2_VOCAB_TOPICS,
  getAllOesdB2LernstoffQuizItems,
} from '../data/oesdB2LernstoffData';
import { gradePrepQuestionList } from './oesdB1PrepLogic';
import {
  OESD_OFFICIAL_EXAM_INFO,
  UNIFIED_ENTRY_LEVELS,
  UNIFIED_EXAM_PROVIDERS,
  UNIFIED_LEARNING_TABS,
  isExamProviderLevel,
} from './unifiedLearningStructureLogic';

test('Einheitliche 4 Tabs pro Bereich in exakter Reihenfolge', () => {
  assert.deepEqual(
    UNIFIED_LEARNING_TABS.map((t) => t.id),
    ['lernstoff', 'uebungen', 'modelltests', 'offizielle-infos']
  );
  assert.deepEqual(
    UNIFIED_LEARNING_TABS.map((t) => t.labelDe),
    ['Lernstoff', 'Übungen', 'Modelltests', 'Offizielle Infos']
  );
});

test('Einstiegs-Stufen A1–B2 und Prüfungsarten ÖSD, telc, Goethe für B1 & B2', () => {
  assert.deepEqual(
    UNIFIED_ENTRY_LEVELS.map((l) => l.level),
    ['A1', 'A2', 'B1', 'B2']
  );
  assert.equal(isExamProviderLevel('A1'), false);
  assert.equal(isExamProviderLevel('A2'), false);
  assert.equal(isExamProviderLevel('B1'), true);
  assert.equal(isExamProviderLevel('B2'), true);

  assert.deepEqual(
    UNIFIED_EXAM_PROVIDERS.map((p) => p.id),
    ['oesd', 'telc', 'goethe']
  );
  assert.deepEqual(
    UNIFIED_EXAM_PROVIDERS.map((p) => p.labelDe),
    ['ÖSD', 'telc', 'Goethe']
  );
});

test('Offizielle Infos für ÖSD B1 & B2 sind vollständig und klar von Übungs-PDFs getrennt', () => {
  for (const level of ['B1', 'B2'] as const) {
    const spec = OESD_OFFICIAL_EXAM_INFO[level];
    assert.equal(spec.level, level);
    assert.equal(spec.modules.length, 4);
    assert.ok(spec.keyRulesDe.length >= 3);
    assert.ok(spec.pdfSeparationNoteDe.includes('getrennt'));
    assert.ok(spec.officialLinks.every((link) => link.url.includes('osd.at')));
  }
});

test('ÖSD B2 Lernstoff deckt Grammatik, Wortschatz, Redemittel, D/A/CH und Quiz-Auswertung ab', () => {
  assert.ok(OESD_B2_GRAMMAR_UNITS.length >= 3);
  assert.ok(OESD_B2_VOCAB_TOPICS.length >= 3);
  assert.ok(OESD_B2_REDEMITTEL.length >= 4);
  assert.ok(OESD_B2_DACH_ENTRIES.length >= 10);
  assert.ok(OESD_B2_DACH_QUIZ.length >= 3);

  const allItems = getAllOesdB2LernstoffQuizItems();
  assert.ok(allItems.length >= 10);

  const perfectAnswers: Record<string, string> = {};
  for (const item of allItems) {
    perfectAnswers[item.id] = item.correctKey;
  }
  const result = gradePrepQuestionList(allItems, perfectAnswers);
  assert.equal(result.earned, allItems.length);
  assert.equal(result.percent, 100);
});

test('Keine Verlagsnamen, kein „Mit Erfolg“ und keine alte Domain gogermany.eu in der einheitlichen Struktur', () => {
  const combined = JSON.stringify({
    tabs: UNIFIED_LEARNING_TABS,
    levels: UNIFIED_ENTRY_LEVELS,
    providers: UNIFIED_EXAM_PROVIDERS,
    officialInfo: OESD_OFFICIAL_EXAM_INFO,
    b2Grammar: OESD_B2_GRAMMAR_UNITS,
    b2Vocab: OESD_B2_VOCAB_TOPICS,
    b2Redemittel: OESD_B2_REDEMITTEL,
    b2Dach: OESD_B2_DACH_ENTRIES,
    b2DachQuiz: OESD_B2_DACH_QUIZ,
  });

  const forbidden = [/mit erfolg/i, /\bklett\b/i, /\bhueber\b/i, /\bcornelsen\b/i, /\bschneider\b/i, /gogermany\.eu/i];
  for (const pattern of forbidden) {
    assert.equal(
      pattern.test(combined),
      false,
      `Forbidden pattern matched: ${pattern}`
    );
  }
});
