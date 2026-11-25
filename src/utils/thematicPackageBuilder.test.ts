import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { VOCAB_THEMES } from '../data/learningCenter/vocabData';
import type { LearningCenterCmsTopic, LearningCenterLevel } from '../types/learningCenter';
import {
  ALL_GRAMMAR_TOPICS,
  ALL_SKILL_LESSONS,
  ALL_VOCAB_ENTRIES,
  LEARNING_CENTER_CATEGORIES,
  LEARNING_CENTER_LEVELS,
} from './learningCenterQuiz';
import { searchLearningCenterGlobally } from './learningCenterSearch';
import {
  BUILTIN_THEMATIC_SEEDS,
  addCustomVocabList,
  addWordToCustomList,
  buildThematicPackage,
  checkClozeAnswer,
  cmsTopicToSeed,
  deleteCustomVocabList,
  getAllThematicSeeds,
  getThematicCategoriesByLevel,
  getThematicSeedsByLevel,
  removeWordFromCustomList,
} from './thematicPackageBuilder';

describe('GoGermany Themenbibliothek A1–C2 & 15-Teile-Lernpaket', () => {
  it('enthält über 330 eindeutige Themen über alle 6 Niveaus A1–C2', () => {
    assert.ok(
      BUILTIN_THEMATIC_SEEDS.length >= 330,
      `Erwartet >= 330 Themen, gefunden: ${BUILTIN_THEMATIC_SEEDS.length}`
    );

    const seenIds = new Set<string>();
    for (const seed of BUILTIN_THEMATIC_SEEDS) {
      assert.ok(seed.id.trim().length > 0, 'Themen-ID darf nicht leer sein');
      assert.equal(seenIds.has(seed.id), false, `Doppelte Themen-ID gefunden: ${seed.id}`);
      seenIds.add(seed.id);
    }

    const expectedMinimums: Record<LearningCenterLevel, number> = {
      A1: 40,
      A2: 45,
      B1: 60,
      B2: 70,
      C1: 45,
      C2: 35,
    };

    for (const lvl of LEARNING_CENTER_LEVELS) {
      const seeds = getThematicSeedsByLevel(lvl);
      const cats = getThematicCategoriesByLevel(lvl);
      assert.ok(
        seeds.length >= expectedMinimums[lvl],
        `Niveau ${lvl}: erwartet >= ${expectedMinimums[lvl]} Themen, gefunden ${seeds.length}`
      );
      assert.ok(cats.length >= 6, `Niveau ${lvl}: erwartet >= 6 Kategorien, gefunden ${cats.length}`);
    }
  });

  it('erzeugt für jedes einzelne Thema (alle 334+) ein vollständiges 15-teiliges Lernpaket mit validen Antworten', () => {
    for (const seed of BUILTIN_THEMATIC_SEEDS) {
      const pkg = buildThematicPackage(seed);

      // 1. Beschreibung & Lernziele
      assert.ok(pkg.descriptionDe.length > 10, `${seed.id}: descriptionDe zu kurz`);
      assert.ok(pkg.descriptionAr.length > 8, `${seed.id}: descriptionAr zu kurz`);
      assert.ok(pkg.goalsDe.length >= 3, `${seed.id}: zu wenige Lernziele DE`);
      assert.ok(pkg.goalsAr.length >= 3, `${seed.id}: zu wenige Lernziele AR`);

      // 2. Wortschatz DE/AR
      assert.ok(pkg.vocab.length >= 5, `${seed.id}: mindestens 5 Vokabeln erwartet`);
      for (const v of pkg.vocab) {
        assert.ok(v.word.trim().length > 0 && v.ar.trim().length > 0, `${seed.id}: leere Vokabel`);
      }

      // 3. Beispielsätze & Redemittel
      assert.ok(pkg.examples.length >= 3, `${seed.id}: mindestens 3 Beispielsätze`);
      assert.ok(pkg.redemittel.length >= 2, `${seed.id}: mindestens 2 Redemittel`);

      // 4. Grammatik
      assert.ok(pkg.grammar.titleDe.length > 2 && pkg.grammar.ruleDe.length > 10);

      // 5. Lesetext + Verständnisfragen
      assert.ok(pkg.reading.textDe.length > 25 && pkg.reading.textAr.length > 15);
      assert.ok(pkg.reading.questions.length >= 3);
      for (const q of pkg.reading.questions) {
        assert.ok(
          q.options.includes(q.correctAnswer),
          `${seed.id} reading ${q.id}: correctAnswer fehlt in options`
        );
      }

      // 6. Hörverstehen + Aufgaben
      assert.ok(pkg.listening.scriptDe.length > 25 && pkg.listening.scriptAr.length > 15);
      assert.ok(pkg.listening.questions.length >= 3);
      for (const q of pkg.listening.questions) {
        assert.ok(
          q.options.includes(q.correctAnswer),
          `${seed.id} listening ${q.id}: correctAnswer fehlt in options`
        );
      }

      // 7. Schreibaufgabe + Musterlösung
      assert.ok(pkg.writing.promptDe.length > 15 && pkg.writing.modelSolutionDe.length > 20);
      assert.ok(pkg.writing.checklistDe.length >= 3);

      // 8 & 9. Sprechübungen/Dialoge + Rollenspiel
      assert.ok(pkg.speaking.dialogue.length >= 3);
      assert.ok(pkg.speaking.speakingPromptsDe.length >= 2);
      assert.ok(pkg.roleplay.roleADe.length > 5 && pkg.roleplay.roleBDe.length > 5);

      // 10. Multiple Choice
      assert.ok(pkg.multipleChoice.length >= 4);
      for (const q of pkg.multipleChoice) {
        assert.ok(
          q.options.includes(q.correctAnswer),
          `${seed.id} mc ${q.id}: correctAnswer fehlt in options`
        );
      }

      // 11. Lückentexte
      assert.ok(pkg.clozeExercises.length >= 3);
      for (const c of pkg.clozeExercises) {
        assert.ok(c.answer.trim().length > 0);
        assert.equal(checkClozeAnswer(c.answer, c), true);
      }

      // 12. Zuordnungsübungen
      assert.ok(pkg.matchingPairs.length >= 5);

      // 13. Richtig-oder-Falsch
      assert.ok(pkg.trueFalseExercises.length >= 4);

      // 14 & 15. Abschlusstest + Lösungen mit ausführlichen Erklärungen
      assert.ok(pkg.finalTest.length >= 5);
      for (const q of pkg.finalTest) {
        assert.ok(
          q.options.includes(q.correctAnswer),
          `${seed.id} finalTest ${q.id}: correctAnswer fehlt in options`
        );
        assert.ok(q.explanationDe.length > 5 && q.explanationAr.length > 5);
      }
    }
  });

  it('integriert alle 24 Wortschatzthemen, 30 Lernbereiche und erweiterte Kompetenzzentren ohne Lücken', () => {
    assert.equal(VOCAB_THEMES.length, 24, 'Erwartet genau 24 Wortschatzthemen');
    for (const theme of VOCAB_THEMES) {
      const count = ALL_VOCAB_ENTRIES.filter((v) => v.theme === theme.id).length;
      assert.ok(count > 0, `Wortschatzthema "${theme.id}" darf nicht leer sein`);
    }

    assert.equal(LEARNING_CENTER_CATEGORIES.length, 30, 'Erwartet genau 30 Lernbereiche');
    const numbers = LEARNING_CENTER_CATEGORIES.map((c) => c.number);
    for (let i = 1; i <= 30; i++) {
      assert.equal(numbers[i - 1], i, `Lernbereich #${i} falsch nummeriert (${numbers[i - 1]})`);
    }

    assert.ok(ALL_GRAMMAR_TOPICS.some((g) => g.titleDe.includes('Singular')));
    assert.ok(ALL_SKILL_LESSONS.some((s) => s.titleDe.includes('Bildbeschreibung')));
  });

  it('konvertiert Admin-CMS-Themen sauber in Themenpaket-Seeds und bindet sie in die globale Suche ein', () => {
    const cmsTopic: LearningCenterCmsTopic = {
      id: 'cms-b2-medizin-visite',
      level: 'B2',
      categoryDe: 'Pflege & Medizin',
      categoryAr: 'التمريض والطب',
      titleDe: 'Übergabegespräch auf der Station',
      titleAr: 'محادثة تسليم النوبة في القسم',
      difficulty: 'anspruchsvoll',
      summaryDe: 'Strukturierte Patientenübergabe im Krankenhausalltag.',
      summaryAr: 'تسليم منظم لملف المريض في المستشفى.',
      audioUrl: 'https://example.org/visite.mp3',
      materialUrl: 'https://example.org/visite.pdf',
      targetGroups: ['B1–B2 Beruf & Ausbildung'],
      published: true,
      payloadJson: JSON.stringify({
        vocab: [
          ['die Übergabe', 'تسليم النوبة', 'die Übergaben'],
          ['der Befund', 'التقرير الطبي', 'die Befunde'],
          ['die Station', 'القسم الطبي', 'die Stationen'],
          ['überprüfen', 'يتحقق من'],
        ],
      }),
      createdByUid: 'admin-uid',
    };

    const seed = cmsTopicToSeed(cmsTopic);
    assert.equal(seed.id, 'cms-b2-medizin-visite');
    assert.equal(seed.audioUrl, 'https://example.org/visite.mp3');
    const pkg = buildThematicPackage(seed);
    assert.ok(pkg.vocab.length >= 4);
    assert.equal(pkg.vocab[0].article, 'die');
    assert.equal(pkg.vocab[0].word, 'Übergabe');

    const allSeeds = getAllThematicSeeds([cmsTopic]);
    assert.equal(allSeeds.length, BUILTIN_THEMATIC_SEEDS.length + 1);

    const searchHits = searchLearningCenterGlobally('Übergabegespräch', 10, [cmsTopic]);
    assert.ok(
      searchHits.some((h) => h.itemId === 'cms-b2-medizin-visite' && h.category === 'themenbibliothek'),
      'CMS-Thema sollte über die globale Suche auffindbar sein'
    );
  });

  it('verwaltet eigene Wortschatzlisten deterministisch (erstellen, Wort hinzufügen, entfernen, löschen)', () => {
    const l1 = addCustomVocabList([], 'Prüfung B2', 'B2');
    assert.equal(l1.length, 1);
    const listId = l1[0].id;

    const l2 = addWordToCustomList(l1, listId, {
      word: 'Anerkennung',
      arTranslation: 'الاعتراف بالشهادة',
      article: 'die',
      exampleDe: 'Die Anerkennung meines Abschlusses dauert drei Monate.',
      level: 'B2',
    });
    assert.equal(l2[0].words.length, 1);

    // Doppeltes Wort wird nicht doppelt eingefügt
    const l2Dup = addWordToCustomList(l2, listId, {
      word: 'Anerkennung',
      arTranslation: 'الاعتراف بالشهادة',
      article: 'die',
      level: 'B2',
    });
    assert.equal(l2Dup[0].words.length, 1);

    const wordId = l2[0].words[0].id;
    const l3 = removeWordFromCustomList(l2, listId, wordId);
    assert.equal(l3[0].words.length, 0);

    const l4 = deleteCustomVocabList(l3, listId);
    assert.equal(l4.length, 0);
  });

  it('prüft Lückentext-Antworten tolerant gegenüber Groß-/Kleinschreibung und Satzzeichen', () => {
    const sampleCloze = {
      id: 'c1',
      sentenceBefore: 'Er geht spazieren,',
      sentenceAfter: 'es regnet.',
      answer: 'obwohl',
      acceptedAnswers: ['obgleich'],
      hintAr: 'بالرغم من',
      explanationDe: 'Konzessiver Nebensatz mit obwohl.',
      explanationAr: 'جملة استدراكية باستخدام obwohl.',
    };
    assert.equal(checkClozeAnswer('  Obwohl! ', sampleCloze), true);
    assert.equal(checkClozeAnswer('obgleich', sampleCloze), true);
    assert.equal(checkClozeAnswer('weil', sampleCloze), false);
  });
});
