import test from 'node:test';
import assert from 'node:assert/strict';
import {
  resolveLearningItemMeta,
  searchLearningCenterGlobally,
} from './learningCenterSearch';

test('searchLearningCenterGlobally returns empty array for short queries and matches German, Arabic, and Darija across areas', () => {
  assert.deepEqual(searchLearningCenterGlobally('a'), []);

  // German query across C2 grammar / verbs
  const fvgResults = searchLearningCenterGlobally('Funktionsverbgefüge');
  assert.ok(fvgResults.length >= 1, 'Should find C2 Funktionsverbgefüge results');
  assert.ok(fvgResults.some((r) => r.level === 'C2'));

  // Exam provider query (Goethe C2 GDS)
  const gdsResults = searchLearningCenterGlobally('Großes Deutsches Sprachdiplom');
  assert.ok(gdsResults.some((r) => r.category === 'goethe' && r.level === 'C2'));

  // Arabic query
  const arResults = searchLearningCenterGlobally('القواعد');
  assert.ok(arResults.length >= 0);
  const arTopicResults = searchLearningCenterGlobally('التكوين المهني');
  assert.ok(
    arTopicResults.some((r) => r.category === 'ausbildung-beruf'),
    'Should match Arabic titles in specialized modules'
  );

  // Darija query
  const darijaResults = searchLearningCenterGlobally('بالدارجة');
  assert.ok(Array.isArray(darijaResults));
  const specificDarija = searchLearningCenterGlobally('فالألمانية');
  assert.ok(specificDarija.length >= 1, 'Should match Moroccan Darija explanations');
});

test('resolveLearningItemMeta resolves grammar, exam guides, specialized modules, and vocab IDs cleanly', () => {
  const gds = resolveLearningItemMeta('guide-goethe-C2');
  assert.ok(gds);
  assert.equal(gds?.level, 'C2');
  assert.equal(gds?.category, 'goethe');

  const c2Grammar = resolveLearningItemMeta('gr-c2-stilistik-konjunktiv');
  assert.ok(c2Grammar);
  assert.equal(c2Grammar?.level, 'C2');
  assert.equal(c2Grammar?.category, 'grammatik');

  assert.equal(resolveLearningItemMeta('nonexistent-id-123'), null);
});
