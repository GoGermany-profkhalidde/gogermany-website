import assert from 'node:assert/strict';
import test from 'node:test';
import {
  LEARNING_PATH_STEPS,
  getNextLessonInfo,
  resolveActiveLearningStep,
  splitBidiMixedText,
} from './learningPathLogic';

test('LEARNING_PATH_STEPS exposes the 4 required bilingual steps in order', () => {
  assert.equal(LEARNING_PATH_STEPS.length, 4);
  assert.deepEqual(
    LEARNING_PATH_STEPS.map((s) => s.step),
    [1, 2, 3, 4]
  );
  assert.equal(LEARNING_PATH_STEPS[0].labelDe, 'Themen & Grammatik');
  assert.equal(LEARNING_PATH_STEPS[0].labelAr, 'المواضيع والقواعد');
  assert.equal(LEARNING_PATH_STEPS[1].labelDe, 'Wortschatz & Verben');
  assert.equal(LEARNING_PATH_STEPS[1].labelAr, 'المفردات والأفعال');
  assert.equal(LEARNING_PATH_STEPS[2].labelDe, 'Video & Diktat');
  assert.equal(LEARNING_PATH_STEPS[2].labelAr, 'الفيديو والإملاء');
  assert.equal(LEARNING_PATH_STEPS[3].labelDe, 'Niveau-Test');
  assert.equal(LEARNING_PATH_STEPS[3].labelAr, 'اختبار المستوى');
});

test('resolveActiveLearningStep maps active panels to the matching step', () => {
  assert.equal(resolveActiveLearningStep('themenbibliothek'), 1);
  assert.equal(resolveActiveLearningStep('grammatik'), 1);
  assert.equal(resolveActiveLearningStep('wortschatz'), 2);
  assert.equal(resolveActiveLearningStep('verben'), 2);
  assert.equal(resolveActiveLearningStep('video-studio'), 3);
  assert.equal(resolveActiveLearningStep('dictation'), 3);
  assert.equal(resolveActiveLearningStep('quiz'), 4);
  assert.equal(resolveActiveLearningStep('progress'), null);
});

test('getNextLessonInfo resolves first, middle, last, and empty lists cleanly', () => {
  const ids = ['g-1', 'g-2', 'g-3'];

  const first = getNextLessonInfo(ids, 'g-1');
  assert.equal(first.currentIndex, 0);
  assert.equal(first.nextId, 'g-2');
  assert.equal(first.prevId, null);
  assert.equal(first.isLast, false);

  const middle = getNextLessonInfo(ids, 'g-2');
  assert.equal(middle.currentIndex, 1);
  assert.equal(middle.nextId, 'g-3');
  assert.equal(middle.prevId, 'g-1');
  assert.equal(middle.isLast, false);

  const last = getNextLessonInfo(ids, 'g-3');
  assert.equal(last.currentIndex, 2);
  assert.equal(last.nextId, null);
  assert.equal(last.prevId, 'g-2');
  assert.equal(last.isLast, true);

  const empty = getNextLessonInfo([], null);
  assert.equal(empty.nextId, null);
  assert.equal(empty.total, 0);
});

test('splitBidiMixedText isolates parenthesized German terms inside Arabic subtitles', () => {
  const input = 'حالة الجر (Dativ) وحروف الجر المتغيرة (Wechselpräpositionen)';
  const segments = splitBidiMixedText(input);
  assert.equal(
    segments.map((s) => s.text).join(''),
    input
  );
  assert.deepEqual(segments, [
    { text: 'حالة الجر ', dir: 'rtl' },
    { text: '(Dativ)', dir: 'ltr' },
    { text: ' وحروف الجر المتغيرة ', dir: 'rtl' },
    { text: '(Wechselpräpositionen)', dir: 'ltr' },
  ]);
});

test('splitBidiMixedText handles both German-first and Arabic-first Reflexive Verben strings', () => {
  const arFirst = 'الأفعال الانعكاسية (Reflexive Verben)';
  assert.deepEqual(splitBidiMixedText(arFirst), [
    { text: 'الأفعال الانعكاسية ', dir: 'rtl' },
    { text: '(Reflexive Verben)', dir: 'ltr' },
  ]);

  const deFirst = 'Reflexive Verben (الأفعال الانعكاسية)';
  const deFirstSegments = splitBidiMixedText(deFirst);
  assert.equal(
    deFirstSegments.map((s) => s.text).join(''),
    deFirst
  );
  assert.deepEqual(deFirstSegments, [
    { text: 'Reflexive Verben', dir: 'ltr' },
    { text: ' (الأفعال الانعكاسية)', dir: 'rtl' },
  ]);
});

test('splitBidiMixedText handles inline German terms and pure-script strings cleanly', () => {
  const inline = 'للمكان الثابت Dativ وللاتجاه والحركة Akkusativ.';
  const segs = splitBidiMixedText(inline);
  assert.equal(segs.map((s) => s.text).join(''), inline);
  assert.deepEqual(segs, [
    { text: 'للمكان الثابت ', dir: 'rtl' },
    { text: 'Dativ', dir: 'ltr' },
    { text: ' وللاتجاه والحركة ', dir: 'rtl' },
    { text: 'Akkusativ', dir: 'ltr' },
    { text: '.', dir: 'rtl' },
  ]);

  assert.deepEqual(splitBidiMixedText('التحية والتعارف'), [
    { text: 'التحية والتعارف', dir: 'rtl' },
  ]);
  assert.deepEqual(splitBidiMixedText('Dativ und Wechselpräpositionen'), [
    { text: 'Dativ und Wechselpräpositionen', dir: 'ltr' },
  ]);
});
