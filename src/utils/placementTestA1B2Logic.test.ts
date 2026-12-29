import assert from 'node:assert/strict';
import test from 'node:test';
import {
  PLACEMENT_A1_B2_BANK,
  PLACEMENT_TEST_TITLE,
  PLACEMENT_TEST_TOTAL_QUESTIONS,
} from '../data/placementTestA1B2Bank';
import {
  buildA1B2PlacementVoiceMessageWhatsAppHref,
  buildA1B2PlacementWhatsAppHref,
  buildPlacementDiagnosisPdfModel,
  buildPlacementDiagnosisReport,
  clearPlacementLevelAnswers,
  computeOverallPlacementProgress,
  computePlacementLevelStats,
  evaluateFullPlacementTest,
  getPlacementQuestionClusterId,
  getQuestionsByLevel,
  PLACEMENT_LEVEL_META,
  PLACEMENT_LEVEL_ORDER,
  PLACEMENT_ORIENTATION_NOTICE,
  PLACEMENT_QUESTION_CLUSTER_MAP,
  PLACEMENT_TOPIC_CLUSTERS,
  type PlacementAnswerMap,
} from './placementTestA1B2Logic';

test('placementQuestions.json loads exactly 40 valid questions (10 per level A1–B2) with verbatim content', () => {
  assert.equal(PLACEMENT_TEST_TITLE, 'GoGermany Einstufungstest Deutsch (A1–B2)');
  assert.equal(PLACEMENT_TEST_TOTAL_QUESTIONS, 40);
  assert.equal(PLACEMENT_A1_B2_BANK.length, 40);

  // Spot-check first and last questions from placementQuestions.json
  assert.equal(PLACEMENT_A1_B2_BANK[0].numericId, 1);
  assert.equal(
    PLACEMENT_A1_B2_BANK[0].sentenceDe,
    'Ich ___ aus Marokko und wohne jetzt in Fès.'
  );
  assert.equal(PLACEMENT_A1_B2_BANK[0].correctIndex, 0);
  assert.equal(PLACEMENT_A1_B2_BANK[39].numericId, 40);
  assert.equal(
    PLACEMENT_A1_B2_BANK[39].sentenceDe,
    'Die Ergebnisse der Studie wurden gestern ___.'
  );
  assert.equal(PLACEMENT_A1_B2_BANK[39].correctIndex, 0);

  const ids = new Set<string>();
  for (const level of PLACEMENT_LEVEL_ORDER) {
    const levelQs = getQuestionsByLevel(level);
    assert.equal(levelQs.length, 10, `Expected 10 questions for ${level}`);
    levelQs.forEach((q, idx) => {
      assert.equal(q.numberInLevel, idx + 1);
      assert.equal(q.options.length, 4);
      assert.ok(q.correctIndex >= 0 && q.correctIndex <= 3);
      assert.ok(q.sentenceDe.includes('___'));
      assert.ok(q.questionAr.trim().length > 0);
      assert.ok(q.explanationDe.trim().length > 0);
      assert.equal(ids.has(q.id), false, `Duplicate question id ${q.id}`);
      ids.add(q.id);
    });
  }

  assert.equal(
    PLACEMENT_LEVEL_META.A1.titleDe,
    'Deutsch Einstufungstest: Niveau A1 (10 Fragen)'
  );
  assert.equal(PLACEMENT_LEVEL_META.A1.labelDe, 'Niveau A1 – Anfänger');
  assert.equal(PLACEMENT_LEVEL_META.A2.labelDe, 'Niveau A2 – Grundlagen');
  assert.equal(PLACEMENT_LEVEL_META.B1.labelDe, 'Niveau B1 – Fortgeschritten');
  assert.equal(PLACEMENT_LEVEL_META.B2.labelDe, 'Niveau B2 – Selbstständig');
});

test('computeOverallPlacementProgress and computePlacementLevelStats track answered percentage and scores accurately', () => {
  const empty = computeOverallPlacementProgress({});
  assert.equal(empty.answeredCount, 0);
  assert.equal(empty.totalQuestions, 40);
  assert.equal(empty.answeredPercent, 0);

  const answers: PlacementAnswerMap = {};
  const a1Qs = getQuestionsByLevel('A1');
  // 8 correct, 2 wrong on A1
  a1Qs.forEach((q, idx) => {
    answers[q.id] = idx < 8 ? q.correctIndex : ((q.correctIndex + 1) % 4);
  });

  const midProgress = computeOverallPlacementProgress(answers);
  assert.equal(midProgress.answeredCount, 10);
  assert.equal(midProgress.answeredPercent, 25);

  const a1Stats = computePlacementLevelStats('A1', answers);
  assert.equal(a1Stats.answeredCount, 10);
  assert.equal(a1Stats.answeredPercent, 100);
  assert.equal(a1Stats.correctCount, 8);
  assert.equal(a1Stats.wrongCount, 2);
  assert.equal(a1Stats.scorePercent, 80);
  assert.equal(a1Stats.mastered, true);
});

test('evaluateFullPlacementTest recommends A1, A2, B1, B2, or C1 according to 70% mastery progression', () => {
  const evalA1 = evaluateFullPlacementTest({});
  assert.equal(evalA1.recommendedLevel, 'A1');
  assert.equal(evalA1.totalCorrect, 0);

  const answers: PlacementAnswerMap = {};
  getQuestionsByLevel('A1').forEach((q, i) => {
    answers[q.id] = i < 7 ? q.correctIndex : ((q.correctIndex + 1) % 4);
  });
  assert.equal(evaluateFullPlacementTest(answers).recommendedLevel, 'A2');

  getQuestionsByLevel('A2').forEach((q, i) => {
    answers[q.id] = i < 8 ? q.correctIndex : ((q.correctIndex + 1) % 4);
  });
  assert.equal(evaluateFullPlacementTest(answers).recommendedLevel, 'B1');

  getQuestionsByLevel('B1').forEach((q, i) => {
    answers[q.id] = i < 9 ? q.correctIndex : ((q.correctIndex + 1) % 4);
  });
  assert.equal(evaluateFullPlacementTest(answers).recommendedLevel, 'B2');

  getQuestionsByLevel('B2').forEach((q) => {
    answers[q.id] = q.correctIndex;
  });
  const evalC1 = evaluateFullPlacementTest(answers);
  assert.equal(evalC1.recommendedLevel, 'C1');
  assert.equal(evalC1.totalCorrect, 34);
  assert.equal(evalC1.overallScorePercent, 85);

  const waHref = buildA1B2PlacementWhatsAppHref(evalC1);
  assert.match(waHref, /^https:\/\/wa\.me\/212607949632\?text=/);
  assert.ok(decodeURIComponent(waHref).includes('34/40'));
  assert.ok(decodeURIComponent(waHref).includes('C1'));
});

test('clearPlacementLevelAnswers resets only the targeted level without touching other levels', () => {
  const answers: PlacementAnswerMap = {
    'a1-01': 0,
    'a1-02': 1,
    'a2-01': 1,
    'b1-05': 1,
  };
  const afterResetA1 = clearPlacementLevelAnswers(answers, 'A1');
  assert.equal(afterResetA1['a1-01'], undefined);
  assert.equal(afterResetA1['a1-02'], undefined);
  assert.equal(afterResetA1['a2-01'], 1);
  assert.equal(afterResetA1['b1-05'], 1);
});

test('PLACEMENT_ORIENTATION_NOTICE and voice-message WhatsApp link provide bilingual first-orientation notice and group allocation CTA', () => {
  assert.ok(PLACEMENT_ORIENTATION_NOTICE.bodyDe.includes('erste Orientierung'));
  assert.ok(PLACEMENT_ORIENTATION_NOTICE.bodyDe.includes('Gruppeneinteilung'));
  assert.ok(PLACEMENT_ORIENTATION_NOTICE.bodyAr.includes('توجيهاً أولياً'));
  assert.ok(PLACEMENT_ORIENTATION_NOTICE.bodyAr.includes('رسالة صوتية'));
  assert.equal(
    PLACEMENT_ORIENTATION_NOTICE.buttonLabelDe,
    'Sprachnachricht an Prof. Khalid (WhatsApp)'
  );

  const evalRes = evaluateFullPlacementTest({});
  const voiceUrl = buildA1B2PlacementVoiceMessageWhatsAppHref(evalRes);
  assert.match(voiceUrl, /^https:\/\/wa\.me\/212607949632\?text=/);
  const decoded = decodeURIComponent(voiceUrl);
  assert.ok(decoded.includes('Sprachnachricht'));
  assert.ok(decoded.includes('Gruppeneinteilung'));
  assert.ok(decoded.includes('A1'));
});

test('All 40 placement questions map via questionToCluster to the 7 JSON clusters and automatically surface the Top-3 weak spots', () => {
  // 7 clusters from questionClusters.json + built-in 'general' ("Allgemein") fallback
  assert.equal(Object.keys(PLACEMENT_TOPIC_CLUSTERS).length, 8);
  assert.equal(Object.keys(PLACEMENT_QUESTION_CLUSTER_MAP).length, 40);
  for (const q of PLACEMENT_A1_B2_BANK) {
    const clusterId = getPlacementQuestionClusterId(q);
    assert.ok(PLACEMENT_TOPIC_CLUSTERS[clusterId], `Valid cluster for Q#${q.globalNumber}`);
  }

  // Simulate wrong answers across 5 different clusters to verify automatic Top-3 ranking:
  // 1. sentence_structure: #10, #12, #16, #22 => 4 errors (exam)
  // 2. cases_prepositions: #3, #13, #29 => 3 errors (learn)
  // 3. passive_konjunktiv: #21, #24 => 2 errors (exam)
  // 4. verb_conjugation: #1 => 1 error (learn)
  // 5. tempus_perfekt: #40 => 1 error (learn)
  // Plus 2 correct answers (#2, #4)
  const answers: PlacementAnswerMap = {};
  const wrongNumbers = new Set([10, 12, 16, 22, 3, 13, 29, 21, 24, 1, 40]);
  const correctNumbers = new Set([2, 4]);
  for (const q of PLACEMENT_A1_B2_BANK) {
    if (wrongNumbers.has(q.globalNumber)) {
      answers[q.id] = (q.correctIndex + 1) % 4;
    } else if (correctNumbers.has(q.globalNumber)) {
      answers[q.id] = q.correctIndex;
    }
  }

  const report = buildPlacementDiagnosisReport(answers);
  assert.equal(report.answeredCount, 13);
  assert.equal(report.totalWrongCount, 11);
  assert.equal(report.allClusters.length, 5);
  assert.equal(report.topClusters.length, 3);
  assert.equal(report.clusters.length, 3);

  // Top 1: sentence_structure (4 errors)
  assert.equal(report.topClusters[0].clusterId, 'sentence_structure');
  assert.equal(report.topClusters[0].titleDe, 'Satzbau, Konnektoren & Nebensätze');
  assert.equal(report.topClusters[0].errorCount, 4);
  assert.deepEqual(report.topClusters[0].questionNumbers, [10, 12, 16, 22]);
  assert.deepEqual(report.topClusters[0].affectedLevels, ['A1', 'A2', 'B1']);
  assert.equal(
    report.topClusters[0].recommendedModule,
    'Deutsch-Prüfungsvorbereitung (Sprachbausteine)'
  );
  assert.equal(report.topClusters[0].selfStudyTarget, 'exam');
  assert.ok(report.topClusters[0].tipDe.includes('Hauptsatz-Konnektoren'));
  assert.ok(report.topClusters[0].tipAr.length > 0);

  // Top 2: cases_prepositions (3 errors)
  assert.equal(report.topClusters[1].clusterId, 'cases_prepositions');
  assert.equal(report.topClusters[1].titleDe, 'Kasus, Artikel & Präpositionen');
  assert.equal(report.topClusters[1].errorCount, 3);
  assert.deepEqual(report.topClusters[1].questionNumbers, [3, 13, 29]);
  assert.equal(
    report.topClusters[1].recommendedModule,
    'Deutsch lernen für alle Niveaus (Kasus & Wechselpräpositionen)'
  );
  assert.equal(report.topClusters[1].selfStudyTarget, 'learn');

  // Top 3: passive_konjunktiv (2 errors)
  assert.equal(report.topClusters[2].clusterId, 'passive_konjunktiv');
  assert.equal(report.topClusters[2].errorCount, 2);
  assert.deepEqual(report.topClusters[2].questionNumbers, [21, 24]);
  assert.equal(report.topClusters[2].selfStudyTarget, 'exam');

  // Verify A4 PDF model carries Top-3 weak spots cleanly
  const evaluation = evaluateFullPlacementTest(answers);
  const pdfModel = buildPlacementDiagnosisPdfModel(evaluation, report, '25.12.2026');
  assert.equal(pdfModel.letterheadTitle, 'GoGermany – Deutsch lernen mit Prof. Khalid');
  assert.equal(pdfModel.watermarkText, 'GoGermany');
  assert.equal(pdfModel.diagnosis.topClusters.length, 3);
  assert.equal(pdfModel.dateLabel, '25.12.2026');
  assert.ok(pdfModel.footerContactLine.includes('WhatsApp'));
  assert.ok(pdfModel.footerContactLine.includes('www.gogermany.club'));
});

test('String(question.id) lookup, skipped questions, and incomplete mappings fall back cleanly to Allgemein without returning empty/null', () => {
  // Direct String(question.id) lookup works for both numeric and string IDs
  assert.equal(getPlacementQuestionClusterId({ id: 3 }), 'cases_prepositions');
  assert.equal(getPlacementQuestionClusterId({ id: '21' }), 'passive_konjunktiv');

  // Unmapped question ID falls back cleanly to 'general' ("Allgemein")
  assert.equal(getPlacementQuestionClusterId({ id: 999 }), 'general');
  assert.equal(PLACEMENT_TOPIC_CLUSTERS.general.titleDe, 'Allgemein');

  // When all questions are skipped (0 answers), Diagnosis Report still produces Top-3 clusters in skipped mode
  const skippedReport = buildPlacementDiagnosisReport({});
  assert.equal(skippedReport.mode, 'skipped');
  assert.equal(skippedReport.skippedCount, 40);
  assert.equal(skippedReport.topClusters.length, 3);

  // Incomplete mapping falls back cleanly to "Allgemein"
  const incompleteMapReport = buildPlacementDiagnosisReport(
    { 'a1-01': 1 }, // wrong answer on #1
    PLACEMENT_A1_B2_BANK,
    3,
    {} // empty mapping forces fallback cluster
  );
  assert.equal(incompleteMapReport.mode, 'wrong');
  assert.equal(incompleteMapReport.usedFallbackCluster, true);
  assert.equal(incompleteMapReport.topClusters.length, 1);
  assert.equal(incompleteMapReport.topClusters[0].clusterId, 'general');
  assert.equal(incompleteMapReport.topClusters[0].titleDe, 'Allgemein');
});
