import assert from 'node:assert/strict';
import test from 'node:test';
import {
  getUnifiedExamJsonTemplate,
  validateUnifiedExamSetJson,
} from './unifiedExamCustomStorage';
import {
  buildUnifiedExamSetsFor,
  countGermanWords,
  evaluateObjectiveSection,
  evaluateWritingRubricFallback,
  formatCountdownSeconds,
  getOfficialExamDurationMinutes,
  getProviderBadgeLabel,
  getTabsForProvider,
  lookupWordTranslation,
  UNIFIED_EXAM_LEVELS,
  UNIFIED_EXAM_PROVIDERS,
} from './unifiedExamTrainingLogic';

test('Every (provider, level) combination provides 15 distinct thematic sets spanning all 6 domains', () => {
  const expectedDomains = new Set([
    'gesundheit',
    'arbeit',
    'wohnen',
    'umwelt',
    'digitalisierung',
    'bildung',
  ]);

  for (const provider of UNIFIED_EXAM_PROVIDERS) {
    for (const level of UNIFIED_EXAM_LEVELS) {
      const sets = buildUnifiedExamSetsFor(provider, level);
      assert.equal(
        sets.length,
        15,
        `${provider} ${level} should have 15 distinct thematic sets`
      );

      const ids = new Set(sets.map((s) => s.id));
      const titles = new Set(sets.map((s) => s.title));
      const domains = new Set(sets.map((s) => s.domain));

      assert.equal(ids.size, 15, `${provider} ${level} set IDs must be unique`);
      assert.equal(titles.size, 15, `${provider} ${level} titles must be unique`);
      for (const dom of expectedDomains) {
        assert.ok(
          domains.has(dom as never),
          `${provider} ${level} must cover domain ${dom}`
        );
      }

      for (const s of sets) {
        // Verify Lesen texts & questions integrity
        assert.equal(s.lesen.texts.length, 3);
        assert.ok(s.lesen.questions.length >= 5);
        const textIds = new Set(s.lesen.texts.map((t) => t.id));
        for (const q of s.lesen.questions) {
          assert.ok(
            q.targetTextId && textIds.has(q.targetTextId),
            `Reading question ${q.id} must reference a valid text card`
          );
          assert.ok(
            q.options.some((opt) => opt.key === q.correctKey),
            `Reading question ${q.id} correctKey must exist in options`
          );
        }

        // Verify Sprachbausteine presence for telc only
        if (provider === 'telc') {
          assert.ok(s.sprachbausteine, `TELC ${level} set ${s.setNumber} must include Sprachbausteine`);
          assert.ok(s.sprachbausteine.questions.length >= 5);
          for (const q of s.sprachbausteine.questions) {
            assert.ok(q.options.some((opt) => opt.key === q.correctKey));
          }
        } else {
          assert.equal(
            s.sprachbausteine,
            undefined,
            `${provider} ${level} default set should not include Sprachbausteine`
          );
        }

        // Verify Hören, Schreiben, Sprechen
        assert.ok(s.hoeren.transcript.length >= 3);
        assert.ok(s.hoeren.questions.length >= 4);
        for (const hq of s.hoeren.questions) {
          assert.ok(hq.options.some((opt) => opt.key === hq.correctKey));
        }
        assert.ok(s.schreiben.contentPoints.length >= 3);
        assert.ok(s.schreiben.modelSolution.length > 50);
        assert.equal(s.sprechen.parts.length, 3);
      }
    }
  }
});

test('Provider tabs, badges, and official exam durations follow exam regulations', () => {
  assert.equal(getProviderBadgeLabel('telc', 'B2'), 'TELC B2');
  assert.equal(getProviderBadgeLabel('goethe', 'B1'), 'GOETHE B1');
  assert.equal(getProviderBadgeLabel('oesd', 'A2'), 'ÖSD A2');

  assert.equal(getOfficialExamDurationMinutes('telc', 'B2'), 90);
  assert.equal(getOfficialExamDurationMinutes('goethe', 'B1'), 65);
  assert.equal(getOfficialExamDurationMinutes('oesd', 'B2'), 90);
  assert.equal(getOfficialExamDurationMinutes('telc', 'A1'), 45);

  assert.deepEqual(getTabsForProvider('telc'), [
    'lesen',
    'sprachbausteine',
    'hoeren',
    'schreiben',
    'sprechen',
  ]);
  assert.deepEqual(getTabsForProvider('goethe'), [
    'lesen',
    'hoeren',
    'schreiben',
    'sprechen',
  ]);
  assert.deepEqual(getTabsForProvider('oesd'), [
    'lesen',
    'hoeren',
    'schreiben',
    'sprechen',
  ]);

  assert.equal(formatCountdownSeconds(5400), '90:00');
  assert.equal(formatCountdownSeconds(65), '01:05');
});

test('Word lookup resolves exact, punctuated, inflected, and compound German exam words', () => {
  const exact = lookupWordTranslation('Pflegefachkraft.');
  assert.equal(exact.found, true);
  assert.equal(exact.word, 'Pflegefachkraft');
  assert.ok(exact.translationAr.length > 0);

  const inflected = lookupWordTranslation('Untersuchungen,');
  assert.equal(inflected.found, true);

  const compound = lookupWordTranslation('Krankenhauspflegefachkraft');
  assert.equal(compound.found, true);

  const unknown = lookupWordTranslation('XyzAbcTest');
  assert.equal(unknown.found, false);
  assert.equal(unknown.word, 'XyzAbcTest');
});

test('Objective section evaluation calculates exact scores and pass threshold', () => {
  const sets = buildUnifiedExamSetsFor('telc', 'B2');
  const questions = sets[0].lesen.questions;

  const allCorrect: Record<string, string> = {};
  for (const q of questions) allCorrect[q.id] = q.correctKey;
  const resFull = evaluateObjectiveSection(questions, allCorrect);
  assert.equal(resFull.correctCount, questions.length);
  assert.equal(resFull.percent, 100);
  assert.equal(resFull.passed, true);

  const resEmpty = evaluateObjectiveSection(questions, {});
  assert.equal(resEmpty.correctCount, 0);
  assert.equal(resEmpty.percent, 0);
  assert.equal(resEmpty.passed, false);
});

test('Writing rubric fallback evaluates short drafts vs. complete model solutions accurately', () => {
  const b2Set = buildUnifiedExamSetsFor('goethe', 'B2')[0];
  const shortEval = evaluateWritingRubricFallback(
    b2Set.schreiben,
    'B2',
    'Hallo, ich schreibe kurz.'
  );
  assert.equal(shortEval.passed, false);
  assert.ok(shortEval.scorePercent < 40);

  const modelEval = evaluateWritingRubricFallback(
    b2Set.schreiben,
    'B2',
    b2Set.schreiben.modelSolution
  );
  assert.ok(countGermanWords(b2Set.schreiben.modelSolution) > 80);
  assert.ok(modelEval.scorePercent >= 70);
  assert.equal(modelEval.criteria.length, 4);
});

test('Admin JSON theme set validation and dynamic append work seamlessly', () => {
  const validTemplate = getUnifiedExamJsonTemplate('goethe', 'B1');
  const validation = validateUnifiedExamSetJson(validTemplate);
  assert.equal(validation.valid, true);
  assert.ok(validation.parsed);

  const setsWithCustom = buildUnifiedExamSetsFor('goethe', 'B1', [
    validation.parsed!,
  ]);
  assert.equal(setsWithCustom.length, 16);
  assert.equal(setsWithCustom[15].setNumber, 16);
  assert.equal(setsWithCustom[15].isCustomAdmin, true);

  const badValidation = validateUnifiedExamSetJson('{"provider":"unknown"}');
  assert.equal(badValidation.valid, false);
  assert.ok(badValidation.errors.length >= 2);
});
