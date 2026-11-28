import test from 'node:test';
import assert from 'node:assert/strict';
import {
  EXAM_CENTER_LEVELS,
  EXAM_FORMAT_CATALOG,
  getFormatById,
  getFormatsForLevel,
} from '../data/examCenter/formatsCatalog';
import {
  addTextHighlight,
  buildAnnotatedTextSegments,
  computeExamGrade,
  computeStudentExamDashboard,
  evaluateExamSubmission,
  findQuoteRangeInText,
  removeTextHighlight,
  resolveMultilingualTrapNote,
  resolveTenPointExplanation,
} from './examCenterEngine';
import type { ExamCenterAttemptRecord, ExamCenterModelExam } from '../types/examCenter';

test('EXAM_FORMAT_CATALOG exclusively contains Goethe, telc, and ÖSD across A1-C2 with verified variants', () => {
  const providers = new Set(EXAM_FORMAT_CATALOG.map((f) => f.provider));
  assert.deepEqual(Array.from(providers).sort(), ['goethe', 'oesd', 'telc']);

  // Every level A1-C2 must have at least Goethe, telc, and ÖSD
  for (const level of EXAM_CENTER_LEVELS) {
    const levelFormats = getFormatsForLevel(level);
    const levelProviders = new Set(levelFormats.map((f) => f.provider));
    assert.ok(levelProviders.has('goethe'), `Missing Goethe format for ${level}`);
    assert.ok(levelProviders.has('telc'), `Missing telc format for ${level}`);
    assert.ok(levelProviders.has('oesd'), `Missing ÖSD format for ${level}`);
  }

  // Verify specialized variants exist
  assert.ok(getFormatById('telc-c1-hochschule'));
  assert.ok(getFormatById('telc-b1-b2-beruf'));
  assert.ok(getFormatById('telc-b2-c1-medizin'));
  assert.ok(getFormatById('oesd-b1-zdoe'));
  assert.ok(getFormatById('goethe-c2'));

  // Provider differences preserved: Goethe never has separate Sprachbausteine; telc B1-C2 always does
  assert.equal(getFormatById('goethe-b2')?.includesSprachbausteine, false);
  assert.equal(getFormatById('telc-b2')?.includesSprachbausteine, true);
  assert.equal(getFormatById('telc-c1-hochschule')?.includesSprachbausteine, true);
});

test('interactive text highlighting & post-grading evidence quote overlays work accurately', () => {
  const paragraph =
    'Die Stadtbibliothek öffnet ab Montag bereits um 8 Uhr, bleibt jedoch am Mittwochvormittag wegen Wartungsarbeiten geschlossen.';
  let highlights = addTextHighlight([], {
    passageId: 'p1',
    start: 4,
    end: 19,
    text: 'Stadtbibliothek',
    color: 'yellow',
  });
  assert.equal(highlights.length, 1);

  const mwStart = paragraph.indexOf('Mittwochvormittag');
  highlights = addTextHighlight(highlights, {
    passageId: 'p1',
    start: mwStart,
    end: mwStart + 'Mittwochvormittag'.length,
    text: 'Mittwochvormittag',
    color: 'blue',
  });
  assert.equal(highlights.length, 2);

  const quoteRange = findQuoteRangeInText(
    paragraph,
    'bleibt jedoch am Mittwochvormittag wegen Wartungsarbeiten geschlossen'
  );
  assert.ok(quoteRange && quoteRange.end > quoteRange.start);

  const segments = buildAnnotatedTextSegments(paragraph, 0, highlights, [
    {
      questionNumber: 2,
      quote: 'bleibt jedoch am Mittwochvormittag wegen Wartungsarbeiten geschlossen',
    },
  ]);

  // Reconstructed text matches original paragraph verbatim
  assert.equal(segments.map((s) => s.text).join(''), paragraph);
  // Student yellow highlight preserved
  assert.ok(segments.some((s) => s.text === 'Stadtbibliothek' && s.highlightColor === 'yellow'));
  // Overlapping student blue highlight + evidence Q2 both preserved!
  assert.ok(
    segments.some(
      (s) =>
        s.text === 'Mittwochvormittag' &&
        s.highlightColor === 'blue' &&
        s.evidenceQuestionNumbers.includes(2)
    )
  );

  const afterRemove = removeTextHighlight(highlights, highlights[0].id);
  assert.equal(afterRemove.length, 1);
});

test('evaluateExamSubmission enforces Goethe modular 60% per-module rule vs telc dual Schriftlich/Mündlich rule', () => {
  const goetheFmt = getFormatById('goethe-b2')!;
  const telcFmt = getFormatById('telc-b2')!;

  const dummyExpl = {
    reasonCorrectDe: 'Begründung',
    reasonCorrectAr: 'السبب',
    whyOthersWrongDe: 'Andere falsch',
    whyOthersWrongAr: 'الخيارات الأخرى خطأ',
    evidenceQuote: 'Textstelle',
    difficultWords: [],
    grammarRuleDe: 'Regel',
    grammarRuleAr: 'قاعدة',
    typicalMistakeDe: 'Fehler',
    typicalMistakeAr: 'خطأ شائع',
    studyTipDe: 'Tipp',
    studyTipAr: 'نصيحة',
  };

  const makeExam = (formatId: string, provider: 'goethe' | 'telc'): ExamCenterModelExam => ({
    id: `test-${formatId}`,
    formatId,
    provider,
    level: 'B2',
    title: 'Test',
    subtitle: 'Test',
    theme: 'Alltag',
    difficulty: 'Standard',
    category: 'Modellprüfung',
    estimatedMinutes: 60,
    published: true,
    sections: [
      {
        id: 'sec-lesen',
        skill: 'lesen',
        title: 'Lesen',
        subtitle: '',
        durationMinutes: 65,
        maxPoints: 100,
        passingPoints: 60,
        questions: [
          {
            id: 'q1',
            number: 1,
            type: 'multiple-choice',
            prompt: 'Q1',
            passageId: 'p1',
            options: [
              { key: 'a', label: 'A' },
              { key: 'b', label: 'B' },
            ],
            correctKey: 'a',
            points: 1,
            explanation: dummyExpl,
          },
          {
            id: 'q2',
            number: 2,
            type: 'multiple-choice',
            prompt: 'Q2',
            passageId: 'p1',
            options: [
              { key: 'a', label: 'A' },
              { key: 'b', label: 'B' },
            ],
            correctKey: 'b',
            points: 1,
            explanation: dummyExpl,
          },
        ],
      },
      {
        id: 'sec-hoeren',
        skill: 'hoeren',
        title: 'Hören',
        subtitle: '',
        durationMinutes: 40,
        maxPoints: 100,
        passingPoints: 60,
        questions: [
          {
            id: 'q3',
            number: 3,
            type: 'richtig-falsch',
            prompt: 'Q3',
            passageId: 'p2',
            options: [
              { key: 'richtig', label: 'Richtig' },
              { key: 'falsch', label: 'Falsch' },
            ],
            correctKey: 'richtig',
            points: 1,
            explanation: dummyExpl,
          },
          {
            id: 'q4',
            number: 4,
            type: 'richtig-falsch',
            prompt: 'Q4',
            passageId: 'p2',
            options: [
              { key: 'richtig', label: 'Richtig' },
              { key: 'falsch', label: 'Falsch' },
            ],
            correctKey: 'falsch',
            points: 1,
            explanation: dummyExpl,
          },
        ],
      },
    ],
  });

  // Lesen 100% (2/2), Hören 50% (1/2) -> overall 75%
  // Goethe modular: MUST FAIL because Hören < 60%
  const goetheVerdict = evaluateExamSubmission({
    exam: makeExam('goethe-b2', 'goethe'),
    format: goetheFmt,
    answers: { q1: 'a', q2: 'b', q3: 'richtig', q4: 'richtig' },
  });
  assert.equal(goetheVerdict.overallPercentage, 75);
  assert.equal(goetheVerdict.passed, false);
  assert.deepEqual(goetheVerdict.wrongQuestionIds, ['q4']);

  // telc dual Schriftlich/Mündlich: Lesen+Hören combined Schriftlich = 75% >= 60% -> PASSES Schriftlich
  const telcVerdict = evaluateExamSubmission({
    exam: makeExam('telc-b2', 'telc'),
    format: telcFmt,
    answers: { q1: 'a', q2: 'b', q3: 'richtig', q4: 'richtig' },
  });
  assert.equal(telcVerdict.overallPercentage, 75);
  assert.equal(telcVerdict.passed, true);
});

test('computeStudentExamDashboard calculates averages, weak skills, repeats, and study plan accurately', () => {
  const attempts: ExamCenterAttemptRecord[] = [
    {
      id: 'att1',
      examId: 'ex-b1-1',
      examTitle: 'Goethe B1 Modellprüfung 1',
      formatId: 'goethe-b1',
      provider: 'goethe',
      level: 'B1',
      mode: 'exam',
      completedAt: '2026-11-20T10:00:00Z',
      durationSeconds: 1800,
      totalEarned: 150,
      totalMax: 200,
      overallPercentage: 75,
      passed: true,
      correctCount: 9,
      wrongCount: 3,
      sectionScores: {
        lesen: 85,
        sprachbausteine: null,
        hoeren: 50,
        schreiben: 78,
        sprechen: null,
      },
      weakSkills: ['hoeren'],
      wrongQuestionIds: ['q1', 'q2', 'q3'],
    },
    {
      id: 'att2',
      examId: 'ex-b1-1',
      examTitle: 'Goethe B1 Modellprüfung 1',
      formatId: 'goethe-b1',
      provider: 'goethe',
      level: 'B1',
      mode: 'training',
      completedAt: '2026-11-22T12:00:00Z',
      durationSeconds: 1200,
      totalEarned: 170,
      totalMax: 200,
      overallPercentage: 85,
      passed: true,
      correctCount: 11,
      wrongCount: 1,
      sectionScores: {
        lesen: 95,
        sprachbausteine: null,
        hoeren: 60,
        schreiben: 82,
        sprechen: null,
      },
      weakSkills: [],
      wrongQuestionIds: ['q2'],
    },
  ];

  const stats = computeStudentExamDashboard(attempts);
  assert.equal(stats.totalAttempts, 2);
  assert.equal(stats.passRatePercent, 100);
  assert.equal(stats.repeatedExamsCount, 1);
  assert.equal(stats.skillAverages.lesen, 90);
  assert.equal(stats.skillAverages.hoeren, 55);
  assert.equal(stats.weakestSkills[0].skill, 'hoeren');
  assert.equal(stats.studyPlanSteps[0].priority, 'Hoch');
});

test('BUILT_IN_EXAMS covers all 18 official formats (A1-C2, Goethe/telc/ÖSD) with verbatim evidence quotes and full 10-point DE+AR explanations', async () => {
  const { BUILT_IN_EXAMS } = await import('../data/examCenter/examsLibrary');
  assert.ok(BUILT_IN_EXAMS.length >= 20, `Expected at least 20 built-in exams, got ${BUILT_IN_EXAMS.length}`);

  const coveredFormats = new Set(BUILT_IN_EXAMS.map((e) => e.formatId));
  for (const fmt of EXAM_FORMAT_CATALOG) {
    assert.ok(coveredFormats.has(fmt.id), `Missing built-in exam for official format ${fmt.id}`);
  }

  for (const exam of BUILT_IN_EXAMS) {
    const fmt = getFormatById(exam.formatId);
    assert.ok(fmt, `Unknown formatId ${exam.formatId} in exam ${exam.id}`);
    assert.equal(exam.provider, fmt.provider, `Provider mismatch in ${exam.id}`);

    for (const sec of exam.sections) {
      const passageById = new Map((sec.passages || []).map((p) => [p.id, p]));
      for (const q of sec.questions || []) {
        const passage = passageById.get(q.passageId);
        assert.ok(passage, `Question ${q.id} in ${exam.id} references missing passage ${q.passageId}`);
        const fullText = passage.paragraphs.join('\n');
        const quoteRange = findQuoteRangeInText(fullText, q.explanation.evidenceQuote);
        assert.ok(
          quoteRange !== null,
          `evidenceQuote not found verbatim in ${exam.id}/${q.id}: "${q.explanation.evidenceQuote}"`
        );
        assert.ok(q.explanation.reasonCorrectDe.length > 5, `Missing reasonCorrectDe in ${q.id}`);
        assert.ok(q.explanation.reasonCorrectAr.length > 5, `Missing reasonCorrectAr in ${q.id}`);
        assert.ok(q.explanation.whyOthersWrongDe.length > 5, `Missing whyOthersWrongDe in ${q.id}`);
        assert.ok(q.explanation.whyOthersWrongAr.length > 5, `Missing whyOthersWrongAr in ${q.id}`);
        assert.ok(q.explanation.grammarRuleDe.length > 5, `Missing grammarRuleDe in ${q.id}`);
        assert.ok(q.explanation.grammarRuleAr.length > 5, `Missing grammarRuleAr in ${q.id}`);
        assert.ok(q.explanation.typicalMistakeDe.length > 5, `Missing typicalMistakeDe in ${q.id}`);
        assert.ok(q.explanation.typicalMistakeAr.length > 5, `Missing typicalMistakeAr in ${q.id}`);
        assert.ok(q.explanation.studyTipDe.length > 5, `Missing studyTipDe in ${q.id}`);
        assert.ok(q.explanation.studyTipAr.length > 5, `Missing studyTipAr in ${q.id}`);
      }
    }
  }
});

test('FLAGSHIP_FULL_SIMULATIONS includes 6 complete A1-C2 exams across Goethe, telc, and ÖSD with all 5 sections', async () => {
  const { FLAGSHIP_FULL_SIMULATIONS } = await import('../data/examCenter/examsLibrary');
  assert.equal(FLAGSHIP_FULL_SIMULATIONS.length, 6);

  const levels = FLAGSHIP_FULL_SIMULATIONS.map((e) => e.level);
  assert.deepEqual(levels, ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']);

  const providers = new Set(FLAGSHIP_FULL_SIMULATIONS.map((e) => e.provider));
  assert.deepEqual(Array.from(providers).sort(), ['goethe', 'oesd', 'telc']);

  for (const sim of FLAGSHIP_FULL_SIMULATIONS) {
    assert.equal(sim.isFullSimulation, true, `Expected isFullSimulation=true on ${sim.id}`);
    const skills = sim.sections.map((s) => s.skill);
    assert.deepEqual(
      skills,
      ['lesen', 'sprachbausteine', 'hoeren', 'schreiben', 'sprechen'],
      `Expected all 5 sections in ${sim.id}`
    );

    const lesen = sim.sections.find((s) => s.skill === 'lesen')!;
    assert.equal(lesen.passages?.length, 3, `Expected 3 Lesen passages in ${sim.id}`);

    const hoeren = sim.sections.find((s) => s.skill === 'hoeren')!;
    assert.equal(hoeren.passages?.length, 3, `Expected 3 Hören passages in ${sim.id}`);
    for (const p of hoeren.passages || []) {
      assert.ok((p.transcript?.length || 0) >= 1, `Missing structured transcript in ${sim.id}/${p.id}`);
    }

    const schreiben = sim.sections.find((s) => s.skill === 'schreiben')!;
    const wt = schreiben.writingTasks?.[0];
    assert.ok(wt, `Missing writing task in ${sim.id}`);
    assert.ok((wt.checklistItems?.length || 0) >= 3, `Missing checklistItems in ${sim.id}`);
    assert.ok((wt.redemittel?.length || 0) >= 3, `Missing redemittel in ${sim.id}`);
    assert.ok(wt.modelSolution.length > 40, `Missing modelSolution in ${sim.id}`);

    const sprechen = sim.sections.find((s) => s.skill === 'sprechen')!;
    const st = sprechen.speakingTask;
    assert.ok(st, `Missing speaking task in ${sim.id}`);
    assert.equal(st.phases.length, 3, `Expected 3 speaking phases in ${sim.id}`);
    for (const ph of st.phases) {
      assert.ok(
        (ph.sampleDialogue?.length || 0) >= 3,
        `Missing sampleDialogue in ${sim.id} phase ${ph.phaseNumber}`
      );
      assert.ok(
        (ph.redemittel?.length || 0) >= 3,
        `Missing redemittel in ${sim.id} phase ${ph.phaseNumber}`
      );
    }
  }
});

test('computeExamGrade returns official CEFR grade tiers and respects failed status', () => {
  assert.equal(computeExamGrade(true, 95).gradeLabelDe, 'Sehr gut');
  assert.equal(computeExamGrade(true, 90).gradeLabelDe, 'Sehr gut');
  assert.equal(computeExamGrade(true, 85).gradeLabelDe, 'Gut');
  assert.equal(computeExamGrade(true, 74).gradeLabelDe, 'Befriedigend');
  assert.equal(computeExamGrade(true, 60).gradeLabelDe, 'Ausreichend');
  assert.equal(computeExamGrade(true, 59).gradeLabelDe, 'Nicht bestanden');
  assert.equal(computeExamGrade(false, 78).gradeLabelDe, 'Nicht bestanden');
});

test('resolveMultilingualTrapNote provides FR and Darija trap explanations', async () => {
  const { FLAGSHIP_FULL_SIMULATIONS } = await import('../data/examCenter/examsLibrary');
  const sampleQ = FLAGSHIP_FULL_SIMULATIONS[2].sections[0].questions![0];
  const notes = resolveMultilingualTrapNote(sampleQ);
  assert.ok(notes.fr.length > 5);
  assert.ok(notes.darija.length > 5);
});

test('ALL_FULL_SIMULATIONS contains all 17 complete 5-section exams including all 11 new A1-B2 model tests', async () => {
  const { ALL_FULL_SIMULATIONS } = await import('../data/examCenter/examsLibrary');
  assert.equal(ALL_FULL_SIMULATIONS.length, 17);

  const ids = new Set(ALL_FULL_SIMULATIONS.map((e) => e.id));
  const expectedNewIds = [
    'telc-b2-sim-pflege',
    'telc-b2-sim-studium',
    'telc-b2-sim-beruf',
    'telc-b1-sim-ausbildung',
    'telc-b1-sim-wohnen',
    'goethe-b1-sim-alltag',
    'goethe-b2-sim-karriere',
    'goethe-a1-sim-familie',
    'telc-a1-sim-start',
    'telc-a2-sim-alltag',
    'goethe-a2-sim-start',
  ];
  for (const id of expectedNewIds) {
    assert.ok(ids.has(id), `Missing expected full simulation ${id}`);
  }

  for (const sim of ALL_FULL_SIMULATIONS) {
    assert.equal(sim.isFullSimulation, true, `Expected isFullSimulation=true on ${sim.id}`);
    assert.deepEqual(
      sim.sections.map((s) => s.skill),
      ['lesen', 'sprachbausteine', 'hoeren', 'schreiben', 'sprechen'],
      `Expected all 5 sections in ${sim.id}`
    );

    const lesen = sim.sections.find((s) => s.skill === 'lesen')!;
    assert.equal(lesen.passages?.length, 3, `Expected 3 Lesen passages in ${sim.id}`);

    const hoeren = sim.sections.find((s) => s.skill === 'hoeren')!;
    assert.equal(hoeren.passages?.length, 3, `Expected 3 Hören passages in ${sim.id}`);
    for (const p of hoeren.passages || []) {
      assert.ok((p.transcript?.length || 0) >= 1, `Missing transcript in ${sim.id}/${p.id}`);
    }

    const schreiben = sim.sections.find((s) => s.skill === 'schreiben')!;
    const wt = schreiben.writingTasks?.[0];
    assert.ok(wt, `Missing writing task in ${sim.id}`);
    assert.ok((wt.checklistItems?.length || 0) >= 3, `Missing checklistItems in ${sim.id}`);
    assert.ok((wt.redemittel?.length || 0) >= 3, `Missing redemittel in ${sim.id}`);
    assert.ok(wt.modelSolution.length > 40, `Missing modelSolution in ${sim.id}`);

    const sprechen = sim.sections.find((s) => s.skill === 'sprechen')!;
    const st = sprechen.speakingTask;
    assert.ok(st, `Missing speaking task in ${sim.id}`);
    assert.equal(st.phases.length, 3, `Expected 3 speaking phases in ${sim.id}`);
    for (const ph of st.phases) {
      assert.ok(
        (ph.sampleDialogue?.length || 0) >= 3,
        `Missing sampleDialogue in ${sim.id} phase ${ph.phaseNumber}`
      );
      for (const turn of ph.sampleDialogue || []) {
        assert.ok(turn.speaker.length > 0, `Empty speaker in ${sim.id} phase ${ph.phaseNumber}`);
        assert.ok(turn.text.length > 5, `Empty text in ${sim.id} phase ${ph.phaseNumber}`);
      }
      assert.ok(
        (ph.redemittel?.length || 0) >= 3,
        `Missing redemittel in ${sim.id} phase ${ph.phaseNumber}`
      );
    }
  }
});

test('Exam Center expansion provides 90+ complete model tests across A1-C2 including new official telc Beruf/DTZ/Pflege formats', async () => {
  const { BUILT_IN_EXAMS } = await import('../data/examCenter/examsLibrary');
  assert.ok(
    BUILT_IN_EXAMS.length >= 90,
    `Expected at least 90 built-in model tests, got ${BUILT_IN_EXAMS.length}`
  );

  const idSet = new Set(BUILT_IN_EXAMS.map((e) => e.id));
  assert.equal(idSet.size, BUILT_IN_EXAMS.length, 'Duplicate exam IDs detected in BUILT_IN_EXAMS');

  const countByLevel = (lvl: string) => BUILT_IN_EXAMS.filter((e) => e.level === lvl).length;
  assert.ok(countByLevel('A1') >= 12, `Expected A1 >= 12, got ${countByLevel('A1')}`);
  assert.ok(countByLevel('A2') >= 12, `Expected A2 >= 12, got ${countByLevel('A2')}`);
  assert.ok(countByLevel('B1') >= 24, `Expected B1 >= 24, got ${countByLevel('B1')}`);
  assert.ok(countByLevel('B2') >= 24, `Expected B2 >= 24, got ${countByLevel('B2')}`);
  assert.ok(countByLevel('C1') >= 12, `Expected C1 >= 12, got ${countByLevel('C1')}`);
  assert.ok(countByLevel('C2') >= 8, `Expected C2 >= 8, got ${countByLevel('C2')}`);

  const countByFormat = (fid: string) => BUILT_IN_EXAMS.filter((e) => e.formatId === fid).length;
  assert.ok(countByFormat('telc-b1-plus-beruf') >= 4, `Expected telc-b1-plus-beruf >= 4`);
  assert.ok(countByFormat('telc-dtz') >= 5, `Expected telc-dtz >= 5`);
  assert.ok(countByFormat('telc-b2-plus-beruf') >= 4, `Expected telc-b2-plus-beruf >= 4`);
  assert.ok(countByFormat('telc-b1-b2-pflege') >= 5, `Expected telc-b1-b2-pflege >= 5`);
});

test('resolveTenPointExplanation produces complete DE + AR explanations for all 10 points', async () => {
  const { BUILT_IN_EXAMS } = await import('../data/examCenter/examsLibrary');
  const pflegeExam = BUILT_IN_EXAMS.find((e) => e.formatId === 'telc-b1-b2-pflege');
  assert.ok(pflegeExam, 'Expected at least one telc-b1-b2-pflege exam');

  const sampleQuestion = pflegeExam.sections[0].questions![0];
  const tenPoint = resolveTenPointExplanation(sampleQuestion);

  assert.ok(tenPoint.correctAnswerLabel.length > 0);
  assert.ok(tenPoint.reasonCorrectDe.length > 5);
  assert.ok(tenPoint.reasonCorrectAr.length > 5);
  assert.ok(tenPoint.evidenceQuote.length > 5);
  assert.ok(tenPoint.whyOthersWrongDe.length > 5);
  assert.ok(tenPoint.whyOthersWrongAr.length > 5);
  assert.ok(tenPoint.grammarRuleDe.length > 5);
  assert.ok(tenPoint.grammarRuleAr.length > 5);
  assert.ok(tenPoint.synonymsDe.length > 5);
  assert.ok(tenPoint.synonymsAr.length > 5);
  assert.ok(tenPoint.typicalMistakeDe.length > 5);
  assert.ok(tenPoint.typicalMistakeAr.length > 5);
  assert.ok(tenPoint.studyTipDe.length > 5);
  assert.ok(tenPoint.studyTipAr.length > 5);
  assert.ok(tenPoint.timeTipDe.length > 5);
  assert.ok(tenPoint.timeTipAr.length > 5);
});

test('Redemittel-Tresor covers all 6 requested categories and bilingual provider comparison has 5+ rows', async () => {
  const { EXAM_REDEMITTEL_GROUPS, PROVIDER_COMPARISON_BILINGUAL_ROWS } = await import(
    '../data/examCenter/examMasteryData'
  );
  const groupIds = new Set(EXAM_REDEMITTEL_GROUPS.map((g) => g.id));
  for (const requiredId of [
    'rm-einleitung-all',
    'rm-meinung-aeussern-all',
    'rm-vor-und-nachteile-all',
    'rm-vorschlaege-machen-all',
    'rm-hoeflich-ablehnen-all',
    'rm-schlussformeln-all',
  ]) {
    assert.ok(groupIds.has(requiredId), `Missing required Redemittel group ${requiredId}`);
  }

  assert.ok(PROVIDER_COMPARISON_BILINGUAL_ROWS.length >= 5);
  for (const row of PROVIDER_COMPARISON_BILINGUAL_ROWS) {
    assert.ok(row.criterionDe.length > 3 && row.criterionAr.length > 3);
    assert.ok(row.goetheDe.length > 5 && row.goetheAr.length > 5);
    assert.ok(row.telcDe.length > 5 && row.telcAr.length > 5);
    assert.ok(row.oesdDe.length > 5 && row.oesdAr.length > 5);
  }
});



