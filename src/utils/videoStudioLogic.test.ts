import assert from 'node:assert/strict';
import test from 'node:test';
import { STARTER_VIDEO_LESSONS } from '../data/starterVideoLessons';
import {
  buildSceneNarrationSteps,
  computeVideoProgressPercent,
  estimateGermanSpeechMs,
  evaluateVideoQuizAnswer,
  getArabicExplanationForScene,
  slugifyVideoLessonId,
  validateAndNormalizeVideoLesson,
  VIDEO_SCENE_META,
} from './videoStudioLogic';

test('STARTER_VIDEO_LESSONS contains all 4 required starter videos (A1, A2, B1, B2) with full 5-scene data', () => {
  assert.equal(STARTER_VIDEO_LESSONS.length, 4);
  assert.deepEqual(
    STARTER_VIDEO_LESSONS.map((l) => l.level),
    ['A1', 'A2', 'B1', 'B2']
  );

  for (const lesson of STARTER_VIDEO_LESSONS) {
    assert.ok(lesson.titleDe.length >= 10, `titleDe present for ${lesson.id}`);
    assert.ok(lesson.titleAr.length >= 5, `titleAr present for ${lesson.id}`);
    assert.ok(lesson.intro.narrationDe.length >= 1);
    assert.ok(lesson.grammar.rulePointsDe.length >= 2);
    assert.ok(
      lesson.examples.sentences.length >= 3 && lesson.examples.sentences.length <= 4,
      `${lesson.id} has 3-4 example sentences`
    );
    for (const s of lesson.examples.sentences) {
      assert.ok(s.highlightDe.length >= 2, 'example has highlighted segment');
      assert.ok(s.fullDe.includes(s.highlightDe), 'fullDe contains highlightDe');
      assert.ok(s.ar.length >= 5, 'example has separate Arabic translation');
    }
    assert.ok(lesson.examTip.mistakeDe.length >= 5);
    assert.ok(lesson.examTip.correctDe.length >= 5);
    assert.ok(lesson.quiz.options.length >= 3);
    assert.ok(lesson.quiz.correctIndex >= 0 && lesson.quiz.correctIndex < lesson.quiz.options.length);

    // Every scene has a non-empty separate Arabic explanation
    for (let sceneIdx = 0; sceneIdx < VIDEO_SCENE_META.length; sceneIdx += 1) {
      assert.ok(getArabicExplanationForScene(lesson, sceneIdx).length >= 10);
    }
  }
});

test('buildSceneNarrationSteps produces ordered German utterances and example indices', () => {
  const a2Lesson = STARTER_VIDEO_LESSONS[1];
  const exampleSteps = buildSceneNarrationSteps(a2Lesson, 2, 1.0);
  assert.equal(exampleSteps.length, a2Lesson.examples.sentences.length);
  assert.equal(exampleSteps[0].exampleIndex, 0);
  assert.equal(exampleSteps[0].textDe, a2Lesson.examples.sentences[0].fullDe);

  const slowSteps = buildSceneNarrationSteps(a2Lesson, 2, 0.75);
  assert.ok(
    slowSteps[0].fallbackDurationMs > exampleSteps[0].fallbackDurationMs,
    '0.75x slow speech increases fallback duration'
  );
  assert.ok(estimateGermanSpeechMs('Guten Tag!', 0.75) > estimateGermanSpeechMs('Guten Tag!', 1.0));
});

test('computeVideoProgressPercent progresses monotonically from scene 0 to scene 4', () => {
  const start = computeVideoProgressPercent(0, 0, 2);
  const mid = computeVideoProgressPercent(2, 1, 4);
  const end = computeVideoProgressPercent(4, 0, 1);
  assert.ok(start > 0 && start < mid);
  assert.ok(mid < end);
  assert.equal(end, 100);
});

test('evaluateVideoQuizAnswer scores correct and wrong options accurately', () => {
  const quiz = STARTER_VIDEO_LESSONS[0].quiz;
  assert.deepEqual(evaluateVideoQuizAnswer(quiz, quiz.correctIndex), {
    isCorrect: true,
    correctIndex: quiz.correctIndex,
  });
  const wrongIdx = (quiz.correctIndex + 1) % quiz.options.length;
  assert.deepEqual(evaluateVideoQuizAnswer(quiz, wrongIdx), {
    isCorrect: false,
    correctIndex: quiz.correctIndex,
  });
});

test('slugifyVideoLessonId generates Firestore-safe IDs with German umlaut normalization', () => {
  const id = slugifyVideoLessonId('Nebensätze mit „weil“ & Übungen', 'A2', 'abc123');
  assert.match(id, /^[a-zA-Z0-9_-]{3,80}$/);
  assert.ok(id.startsWith('vid-a2-nebensaetze'));
  assert.ok(id.endsWith('-abc123'));
});

test('validateAndNormalizeVideoLesson sanitizes partial AI payloads safely', () => {
  const normalized = validateAndNormalizeVideoLesson(
    {
      level: 'B1',
      titleDe: 'Dativ und Akkusativ sicher unterscheiden',
      titleAr: 'التمييز بين حالتي الجر والنصب',
      examples: {
        sentences: [
          {
            prefixDe: 'Ich gebe ',
            highlightDe: 'dem Lehrer',
            suffixDe: ' das Buch.',
            fullDe: 'Ich gebe dem Lehrer das Buch.',
            ar: 'أعطي المعلم الكتاب.',
          },
        ],
      },
      quiz: {
        questionDe: 'Welcher Kasus steht nach „mit“?',
        questionAr: 'ما الحالة الإعرابية بعد «mit»؟',
        options: ['Dativ', 'Akkusativ', 'Genitiv'],
        correctIndex: 0,
      },
    },
    { source: 'ai-generated', published: true }
  );

  assert.equal(normalized.level, 'B1');
  assert.equal(normalized.source, 'ai-generated');
  assert.equal(normalized.published, true);
  assert.equal(normalized.examples.sentences.length, 1);
  assert.equal(normalized.examples.sentences[0].highlightColor, 'gold');
  assert.equal(normalized.quiz.correctIndex, 0);
  assert.match(normalized.id, /^[a-zA-Z0-9_-]{3,80}$/);
});
