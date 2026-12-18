import assert from 'node:assert/strict';
import test from 'node:test';
import {
  ALL_TOPIC_GENERATORS,
  generateWorksheetExercise,
} from './worksheetGrammarGenerator';
import { formatTaskAsMultipleChoiceABC } from './worksheetGrammarValidator';
import {
  auditSingleTaskZeroError,
  buildMorphologicallyValidVerbDistractors,
  detectBrokenDistractors,
  detectCapitalizationError,
  detectDefectiveExplanation,
  detectDoubleTimeExpression,
  detectFutur1Violation,
  detectGenericOrBoilerplateExplanation,
  detectRepeatedInstructionOrQuotes,
  detectSeparableOrErsatzinfinitivError,
  recheckAndCleanWorksheetTasks,
  repairGermanCapitalization,
  runTwoStageZeroErrorPipeline,
  stripRepeatedTaskInstructionAndQuotes,
} from './worksheetZeroErrorGate';
import { buildWorksheetPagePlan } from './worksheetPrintEngine';

const ARABIC_SCRIPT_REGEX = /[\u0600-\u06FF]/;

test('Rule 1: Rejects double time expressions while allowing natural single-anchor phrases', () => {
  assert.ok(detectDoubleTimeExpression('Morgen wirst du sicher bald eine Wohnung finden.'));
  assert.ok(detectDoubleTimeExpression('Nächste Woche fahren wir im Sommer an die Nordsee.'));
  assert.ok(detectDoubleTimeExpression('Morgen lege ich nächsten Monat die Prüfung ab.'));
  assert.ok(detectDoubleTimeExpression('Bald besuchen wir am Wochenende unsere Freunde.'));
  assert.ok(detectDoubleTimeExpression('Gestern habe ich heute viel gearbeitet.'));

  // Valid natural German single-anchor phrases must NOT be falsely rejected
  assert.equal(detectDoubleTimeExpression('Plan: Ich werde morgen früh das Paket abholen.'), null);
  assert.equal(detectDoubleTimeExpression('Plan: Wir treffen uns am Freitag um 18 Uhr.'), null);
  assert.equal(detectDoubleTimeExpression('Plan: Er wird im Herbst eine Ausbildung beginnen.'), null);
  assert.equal(detectDoubleTimeExpression('Vermutung: Es ist heute sehr kalt draußen – er wird wohl eine Jacke tragen.'), null);
});

test('Rule 2 & 3: Blocks invented/broken verb distractors (anbiett, findt, seine) and generates only valid German forms', () => {
  assert.ok(
    detectBrokenDistractors(
      'Die Firma _______________ einen Kurs _______________. [ A) wird ... anbieten · B) wird ... anbiett · C) wird ... anbiete ]',
      'A) wird ... anbieten'
    )
  );
  assert.ok(
    detectBrokenDistractors(
      'Er _______________ eine Wohnung. [ A) findet · B) findt · C) finde ]',
      'A) findet'
    )
  );
  assert.ok(
    detectBrokenDistractors(
      'Sie _______________ im Urlaub _______________. [ A) werden ... sein · B) werden ... seine · C) wird ... sein ]',
      'A) werden ... sein'
    )
  );

  // Verify buildMorphologicallyValidVerbDistractors & formatTaskAsMultipleChoiceABC never invent broken forms
  const verbCases = [
    { prompt: 'Die Schule _______________ einen Kurs _______________. (anbieten)', solution: 'wird ... anbieten' },
    { prompt: 'Du _______________ bald eine Wohnung _______________. (finden)', solution: 'wirst ... finden' },
    { prompt: 'Die Nachbarn _______________ im Urlaub _______________. (sein)', solution: 'werden ... sein' },
    { prompt: 'Er _______________ pünktlich. (arbeiten)', solution: 'arbeitet' },
    { prompt: 'Du _______________ mir. (antworten)', solution: 'antwortest' },
    { prompt: 'Er _______________ im Büro. (sein)', solution: 'ist' },
  ];

  for (let i = 0; i < verbCases.length; i += 1) {
    const mc = formatTaskAsMultipleChoiceABC(verbCases[i], 'general', i);
    assert.equal(
      detectBrokenDistractors(mc.prompt, mc.solution),
      null,
      `MC formatter generated broken distractor: ${mc.prompt}`
    );
    assert.equal(/\b(?:anbiett|findt|seine|arbeitett|antwortt)\b/i.test(mc.prompt), false);
  }

  const distAnbieten = buildMorphologicallyValidVerbDistractors('wird ... anbieten');
  assert.ok(distAnbieten);
  assert.ok(distAnbieten[0].endsWith('anbieten') && distAnbieten[1].endsWith('anbieten'));
});

test('Rule 4: Detects and repairs German capitalization errors', () => {
  assert.ok(detectCapitalizationError('ich gehe morgen ins büro.'));
  assert.ok(detectCapitalizationError('Bitte antworten sie mir bald.'));
  assert.ok(detectCapitalizationError('Wir fahren nach deutschland.'));
  assert.ok(detectCapitalizationError('Ich habe den termin vergessen.'));

  assert.equal(repairGermanCapitalization('ich besuche den termin in berlin.'), 'Ich besuche den Termin in Berlin.');
  assert.equal(repairGermanCapitalization('Bitte antworten sie mir.'), 'Bitte antworten Sie mir.');
});

test('Rule 5 & 6: Futur I strict quality (Plan/Zukunft vs. Vermutung, no "es wird frieren") + Separable Verbs & Ersatzinfinitiv', () => {
  assert.ok(
    detectFutur1Violation(
      'Vermutung: Es ist sehr kalt – es _______________ heute Nacht bestimmt _______________. (frieren)',
      'wird ... frieren',
      'futur-1'
    )
  );

  // Audit ALL 55 Futur I generator tasks across all 4 formats!
  const rawFutur = ALL_TOPIC_GENERATORS['futur-1']();
  assert.ok(rawFutur.length >= 50, `Expected >= 50 Futur I tasks, got ${rawFutur.length}`);
  const hasPlanOrFuture = rawFutur.some((t) => /^(?:Plan|Zukunft|Versprechen):/i.test(t.prompt));
  const hasVermutung = rawFutur.some((t) => /^Vermutung:/i.test(t.prompt));
  assert.equal(hasPlanOrFuture, true, 'Futur I must include Zukunft/Plan/Versprechen');
  assert.equal(hasVermutung, true, 'Futur I must include Vermutung');

  for (let i = 0; i < rawFutur.length; i += 1) {
    const issues = auditSingleTaskZeroError(
      { number: i + 1, prompt: rawFutur[i].prompt, solution: rawFutur[i].solution },
      { topicId: 'futur-1' }
    );
    assert.equal(
      issues.length,
      0,
      `Futur I task #${i + 1} failed Zero-Error Gate: "${rawFutur[i].prompt}" -> ${issues.map((x) => x.message).join('; ')}`
    );
  }

  // Separable verb in Nebensatz & Ersatzinfinitiv rules
  assert.ok(
    detectSeparableOrErsatzinfinitivError(
      'Ich bin müde, weil ich früh _______________ _______________. (aufstehen)',
      'stehe ... auf'
    )
  );
  assert.ok(
    detectSeparableOrErsatzinfinitivError(
      'Er hat gestern lange arbeiten gemusst.',
      'hat arbeiten gemusst'
    )
  );
  assert.equal(
    detectSeparableOrErsatzinfinitivError(
      'Nebensatz: Ich stelle den Wecker, weil ich morgen sehr früh _______________. (aufstehen)',
      'aufstehe'
    ),
    null
  );
  assert.equal(
    detectSeparableOrErsatzinfinitivError(
      'Perfekt (Ersatzinfinitiv): Ich _______________ gestern bis acht Uhr im Büro arbeiten _______________. (müssen)',
      'habe ... müssen'
    ),
    null
  );

  // Verify trennbare-verben includes Nebensatz tasks and modalverben includes Ersatzinfinitiv tasks
  const sepTasks = ALL_TOPIC_GENERATORS['trennbare-verben']();
  assert.ok(sepTasks.some((t) => /^Nebensatz:/i.test(t.prompt)));
  const modTasks = ALL_TOPIC_GENERATORS['modalverben']();
  assert.ok(modTasks.some((t) => /Ersatzinfinitiv/i.test(t.prompt)));
});

test('Global Rule: Strips repeated per-item instructions & outer quote wraps and rejects boilerplate explanations', () => {
  assert.ok(detectRepeatedInstructionOrQuotes('Korrigiere den Fehler: „Er wird bald kommen.“ → _______________'));
  assert.ok(detectRepeatedInstructionOrQuotes('Ordne die Satzteile: morgen / ich / komme → _______________'));
  assert.ok(detectRepeatedInstructionOrQuotes('Ergänze „es“ oder „kein es“: Heute regnet ___ stark.'));
  assert.ok(detectRepeatedInstructionOrQuotes('„Er wird morgen anrufen.“ → _______________'));

  assert.equal(
    stripRepeatedTaskInstructionAndQuotes('Korrigiere den Fehler: „Er werden morgen kommen.“ → _______________'),
    'Er werden morgen kommen. → _______________'
  );
  assert.equal(
    stripRepeatedTaskInstructionAndQuotes('Ordne die Satzteile (Fragesatz): du / kommst / morgen → _______________'),
    'du / kommst / morgen → _______________'
  );
  assert.equal(
    stripRepeatedTaskInstructionAndQuotes('Ergänze „es“ oder „kein es“: Heute regnet ___ stark.'),
    'Heute regnet ___ stark.'
  );

  assert.ok(
    detectGenericOrBoilerplateExplanation(
      'Futur I (Zukunft/Plan): passende Personalform von „werden“ + Infinitiv am Satzende.'
    )
  );
  assert.ok(
    detectGenericOrBoilerplateExplanation(
      'Grammatikalisch korrigierte Form nach Standard-Schulgrammatik.'
    )
  );
  assert.equal(
    detectGenericOrBoilerplateExplanation(
      'Falsch: „werden“ passt nicht zu „er“. Richtig: „wird“ (3. Person Singular + Infinitiv „kommen“).'
    ),
    null
  );
});

test('Two-Stage Pipeline enforces single top instruction, zero repeated prefixes/quotes, unique individualized DE+AR reasons, and verified badge across all 4 formats & key topics', () => {
  const formats = ['cloze', 'multiple-choice', 'sentence-order', 'error-correction'] as const;
  const counts = [10, 15, 25] as const;

  for (const format of formats) {
    for (const count of counts) {
      const res = generateWorksheetExercise({
        level: 'B1',
        topicId: 'futur-1',
        count,
        exerciseFormat: format,
        seed: 2026,
      });

      assert.equal(res.exercise.tasks.length, count);
      assert.equal(
        res.exercise.qualitySummary?.badgeLabel,
        `Geprüft: ${count}/${count} Aufgaben & Begründungen fehlerfrei`
      );
      assert.equal(res.exercise.qualitySummary?.remainingIssues.length, 0);
      assert.ok(res.exercise.instruction && res.exercise.instruction.length >= 12);
      assert.ok(res.exercise.bilingualRule?.germanSummary.length);
      assert.ok(res.exercise.bilingualRule?.arabicDarijaSummary.length);
      assert.ok((res.exercise.bilingualRule?.table.rows.length ?? 0) >= 3);

      const seenExplanations = new Set<string>();
      for (const task of res.exercise.tasks) {
        assert.equal(
          detectRepeatedInstructionOrQuotes(task.prompt),
          null,
          `Repeated instruction or outer quote leaked on ${format} #${task.number}: ${task.prompt}`
        );
        assert.equal(
          ARABIC_SCRIPT_REGEX.test(task.prompt) || ARABIC_SCRIPT_REGEX.test(task.solution),
          false,
          `Student prompt/solution must remain pure German on #${task.number}`
        );
        assert.equal(
          detectGenericOrBoilerplateExplanation(task.explanation),
          null,
          `Generic boilerplate explanation on ${format} #${task.number}: ${task.explanation}`
        );
        assert.ok(
          task.explanationAr && ARABIC_SCRIPT_REGEX.test(task.explanationAr),
          `Missing Arabic/Darija help on ${format} #${task.number}`
        );
        const normExp = (task.explanation ?? '').toLowerCase().trim();
        assert.equal(
          seenExplanations.has(normExp),
          false,
          `Duplicate explanation detected on ${format} #${task.number}: "${task.explanation}"`
        );
        seenExplanations.add(normExp);

        if (format === 'error-correction') {
          assert.ok(
            /(?:Falsch|Falsche|Falscher)/i.test(task.explanation ?? '') &&
              /Richtig/i.test(task.explanation ?? ''),
            `Error-correction explanation must state what was wrong AND what is right (#${task.number}): ${task.explanation}`
          );
        }

        assert.equal(
          detectDoubleTimeExpression(task.prompt),
          null,
          `Double time leaked into ${format} task #${task.number}: ${task.prompt}`
        );
        assert.equal(
          detectBrokenDistractors(task.prompt, task.solution),
          null,
          `Broken distractor leaked into ${format} task #${task.number}: ${task.prompt}`
        );
      }

      // Verify print plan carries the single instruction & bilingual solution explanations cleanly
      const pagePlan = buildWorksheetPagePlan(res.exercise);
      assert.equal(pagePlan.instruction, res.exercise.instruction);
      assert.equal(pagePlan.solutionPages[0].tasks.length, count);
      assert.ok(pagePlan.solutionPages[0].tasks[0].explanationAr);
    }
  }

  // Also verify individualized unique explanations across trennbare-verben, modalverben, akkusativ, dativ, futur-2, es-als-platzhalter
  for (const topicId of ['trennbare-verben', 'modalverben', 'akkusativ', 'dativ', 'futur-2', 'es-als-platzhalter']) {
    const res = generateWorksheetExercise({
      level: 'B1',
      topicId,
      count: 25,
      exerciseFormat: 'cloze',
      seed: 99,
    });
    assert.equal(res.exercise.tasks.length, 25, `Expected 25 tasks for ${topicId}`);
    const uniqueSet = new Set(res.exercise.tasks.map((t) => (t.explanation ?? '').toLowerCase().trim()));
    assert.equal(
      uniqueSet.size,
      25,
      `Expected 25 unique explanations for ${topicId}, got ${uniqueSet.size}`
    );
    for (const t of res.exercise.tasks) {
      assert.equal(detectRepeatedInstructionOrQuotes(t.prompt), null, `Leaked instruction on ${topicId}: ${t.prompt}`);
      assert.ok(t.explanationAr && t.explanationAr.length > 6, `Missing AR help on ${topicId}`);
    }
  }
});

test('Two-Stage Pipeline rejects injected defective tasks and replaces them cleanly from backup candidates', () => {
  const pool = [
    { prompt: 'Morgen wirst du sicher bald eine Wohnung finden.', solution: 'wirst ... finden' }, // REJECT: double time
    { prompt: 'Vermutung: Es ist sehr kalt – es _______________ heute Nacht bestimmt _______________. (frieren)', solution: 'wird ... frieren' }, // REJECT: unidiomatic
    { prompt: 'Plan: Ich _______________ nächsten Monat die Prüfung _______________. (ablegen)', solution: 'werde ... ablegen' }, // KEEP 1
    { prompt: 'Plan: Ich _______________ nächsten Monat die Prüfung _______________. (ablegen)', solution: 'werde ... ablegen' }, // REJECT: duplicate
    { prompt: 'versprechen: Wir _______________ Ihnen heute eine Antwort _______________. (senden)', solution: 'werden ... senden' }, // AUTO-FIX cap -> KEEP 2
    { prompt: 'Vermutung: Nadia antwortet nicht – sie _______________ gerade im Unterricht _______________. (sitzen)', solution: 'wird ... sitzen' }, // KEEP 3
  ];

  const out = runTwoStageZeroErrorPipeline(pool, {
    targetCount: 3,
    topicId: 'futur-1',
    topicTitle: 'Futur I',
    format: 'cloze',
  });

  assert.equal(out.tasks.length, 3);
  assert.equal(out.summary.badgeLabel, 'Geprüft: 3/3 Aufgaben & Begründungen fehlerfrei');
  assert.equal(out.summary.rejectedAndReplacedCount, 3);
  assert.equal(out.summary.autoFixedCount, 1);
  assert.ok(out.tasks[1].prompt.startsWith('Versprechen:'));
});

test('Recheck & Clean ("Nochmal prüfen & bereinigen") auto-fixes repeated instructions, quotes, generic reasons, capitalization, duplicates and flags remaining defects', () => {
  const dirtyTasks = [
    {
      number: 1,
      prompt: '1. Korrigiere den Fehler: „plan: ich _______________ nächsten Monat die Prüfung _______________. (ablegen)“',
      solution: 'werde ... ablegen',
      explanation: 'Grammatikalisch korrigierte Form nach Standard-Schulgrammatik.',
    },
    {
      number: 2,
      prompt: '1. plan: ich _______________ nächsten Monat die Prüfung _______________. (ablegen)',
      solution: 'werde ... ablegen',
    }, // exact duplicate after cleanup -> auto-removed
    {
      number: 3,
      prompt: 'Morgen _______________ du sicher bald eine Wohnung _______________. (finden)',
      solution: 'wirst ... finden',
    }, // double time -> flagged for manual edit
  ];

  const result = recheckAndCleanWorksheetTasks(dirtyTasks, {
    topicId: 'futur-1',
    topicTitle: 'Futur I',
    format: 'cloze',
  });

  assert.equal(result.tasks.length, 2);
  assert.ok(result.tasks[0].prompt.startsWith('Plan:'));
  assert.equal(detectRepeatedInstructionOrQuotes(result.tasks[0].prompt), null);
  assert.equal(detectGenericOrBoilerplateExplanation(result.tasks[0].explanation), null);
  assert.ok(result.tasks[0].explanationAr && ARABIC_SCRIPT_REGEX.test(result.tasks[0].explanationAr));
  assert.equal(result.summary.remainingIssues.length, 1);
  assert.equal(result.summary.remainingIssues[0].code, 'double-time');
  assert.equal(result.summary.remainingIssues[0].taskNumber, 2);
});

test('Begründungs-Check: Rejects truncated sentence fragments, false causal assertions, and incomplete Futur II explanations', () => {
  // 1. Cut-off sentence fragments MUST be rejected
  assert.ok(
    detectDefectiveExplanation(
      'Futur II · abgeschlossene Zukunft: Bei „die Handwerker die“ steht „werden“ + „repariert haben“ – Hilfsverb „haben“.',
      { topicId: 'futur-2', solution: 'werden ... repariert haben' }
    ),
    'Must reject truncated subject fragment "die Handwerker die"'
  );
  assert.ok(
    detectDefectiveExplanation(
      'Futur II · abgeschlossene Zukunft: Bei „Frau Klein alle“ steht „wird“ + „bearbeitet haben“ – Hilfsverb „haben“.',
      { topicId: 'futur-2', solution: 'wird ... bearbeitet haben' }
    ),
    'Must reject truncated subject fragment "Frau Klein alle"'
  );
  assert.ok(
    detectDefectiveExplanation(
      'Futur II · abgeschlossene Zukunft [Satz: „Bis morgen Abend werden die Hand…“].',
      { topicId: 'futur-2' }
    ),
    'Must reject truncated [Satz: ...] fragment'
  );

  // 2. False causal assertions MUST be rejected
  assert.ok(
    detectDefectiveExplanation('„Bis“ verlangt Futur II mit Partizip II und haben.'),
    'Must reject "Bis verlangt Futur II"'
  );
  assert.ok(
    detectDefectiveExplanation('Bis verlangt Futur II bei abgeschlossener Zukunft.'),
    'Must reject unquoted "Bis verlangt Futur II"'
  );
  assert.ok(
    detectDefectiveExplanation('Futur II (Vermutung): „niemand“ verlangt „wird“ + „gegossen haben“.'),
    'Must reject "„niemand“ verlangt „wird“"'
  );
  assert.ok(
    detectDefectiveExplanation('niemand verlangt wird im Singular.'),
    'Must reject unquoted "niemand verlangt wird"'
  );

  // 3. Futur II must cleanly separate (a)/(b) AND match haben vs. sein
  assert.ok(
    detectDefectiveExplanation(
      'Bei „die Gäste“ (3. Pers. Pl.) steht „werden“ + „abgereist sein“ – Hilfsverb „sein“.',
      { topicId: 'futur-2', solution: 'werden ... abgereist sein' }
    ),
    'Must reject Futur II explanation missing (a)/(b) classification'
  );
  assert.ok(
    detectDefectiveExplanation(
      'Futur II · abgeschlossene Zukunft (Zeitmarker „Bis fünf Uhr“): Bei „die Gäste“ steht „werden“ + „abgereist sein“.',
      { topicId: 'futur-2', solution: 'werden ... abgereist sein' }
    ),
    'Must reject Futur II explanation missing haben/sein note'
  );
  assert.ok(
    detectDefectiveExplanation(
      'Futur II · abgeschlossene Zukunft (Zeitmarker „Bis fünf Uhr“): Bei „die Gäste“ steht „werden“ + „abgereist sein“ – Hilfsverb „haben“.',
      { topicId: 'futur-2', solution: 'werden ... abgereist sein' }
    ),
    'Must reject Futur II explanation with mismatched haben vs. sein'
  );

  // 4. Clean, accurate Futur II explanations MUST pass
  assert.equal(
    detectDefectiveExplanation(
      'Futur II · abgeschlossene Zukunft (Zeitmarker „Bis zum Abend“ zeigt den Abschluss in der Zukunft): Bei „die Handwerker“ (3. Pers. Pl.) steht „werden“ (Pos. 2) + „repariert haben“ – Hilfsverb „haben“ (Handlung ohne Orts-/Zustandswechsel bei „reparieren“).',
      { topicId: 'futur-2', solution: 'werden ... repariert haben' }
    ),
    null
  );
  assert.equal(
    detectDefectiveExplanation(
      'Futur II · Vermutung über die Vergangenheit: Bei „niemand“ (3. Pers. Sg.) steht „wird“ (Pos. 2) + „gegossen haben“ – Hilfsverb „haben“ (Handlung ohne Orts-/Zustandswechsel bei „gießen“).',
      { topicId: 'futur-2', solution: 'wird ... gegossen haben' }
    ),
    null
  );
});

test('Begründungs-Check: ALL 50 Futur II tasks across all 4 formats produce fragment-free, causally accurate explanations with clean (a)/(b) + haben/sein', () => {
  const formats = ['cloze', 'multiple-choice', 'sentence-order', 'error-correction'] as const;

  for (const format of formats) {
    const res = generateWorksheetExercise({
      level: 'C1',
      topicId: 'futur-2',
      count: 50,
      exerciseFormat: format,
      seed: 42,
    });

    assert.equal(res.exercise.tasks.length, 50, `Expected all 50 Futur II tasks for ${format}`);
    assert.equal(res.exercise.qualitySummary?.remainingIssues.length, 0);

    let completedFutureCount = 0;
    let vermutungCount = 0;
    let habenCount = 0;
    let seinCount = 0;

    for (const task of res.exercise.tasks) {
      const exp = task.explanation ?? '';
      assert.equal(
        detectDefectiveExplanation(exp, { topicId: 'futur-2', solution: task.solution }),
        null,
        `Defective Futur II explanation on ${format} #${task.number}: "${exp}" (prompt: "${task.prompt}")`
      );
      assert.equal(/die Handwerker die|Frau Klein alle|\[Satz:/i.test(exp), false, `Fragment leaked: ${exp}`);
      assert.equal(/\bverlangt\b/i.test(exp), false, `False causal "verlangt" leaked in Futur II: ${exp}`);
      assert.equal(
        /\b([A-Za-zÄÖÜäöüß]+\s+[A-Za-zÄÖÜäöüß]+)\s+\1\b/i.test(task.prompt) ||
          /\b([A-Za-zÄÖÜäöüß]+\s+[A-Za-zÄÖÜäöüß]+)\s+\1\b/i.test(task.solution),
        false,
        `Duplicated phrase in ${format} #${task.number}: "${task.prompt}" | "${task.solution}"`
      );

      // Verify exact clean subjects for the critical sentences
      if (/Handwerker/i.test(task.prompt)) {
        assert.ok(exp.includes('„die Handwerker“'), `Expected clean subject „die Handwerker“ in: ${exp}`);
      }
      if (/Frau Klein/i.test(task.prompt)) {
        assert.ok(exp.includes('„Frau Klein“'), `Expected clean subject „Frau Klein“ in: ${exp}`);
      }
      if (/niemand/i.test(task.prompt)) {
        assert.ok(exp.includes('„niemand“'), `Expected clean subject „niemand“ in: ${exp}`);
      }

      if (/abgeschlossene Zukunft/i.test(exp)) completedFutureCount += 1;
      if (/Vermutung über die Vergangenheit/i.test(exp)) vermutungCount += 1;
      if (/Hilfsverb „haben“/i.test(exp)) habenCount += 1;
      if (/Hilfsverb „sein“/i.test(exp)) seinCount += 1;
    }

    assert.ok(completedFutureCount >= 25, `Expected >= 25 completed-future tasks in ${format}, got ${completedFutureCount}`);
    assert.ok(vermutungCount >= 14, `Expected >= 14 Vermutung-Vergangenheit tasks in ${format}, got ${vermutungCount}`);
    assert.equal(completedFutureCount + vermutungCount, 50, `Every Futur II task in ${format} must be cleanly classified as (a) or (b)`);
    assert.ok(habenCount >= 30 && seinCount >= 10, `Expected both haben (${habenCount}) and sein (${seinCount}) notes in ${format}`);
  }
});

test('Begründungs-Check: Zero fragments & zero false causal claims across major grammar topics', () => {
  const topics = [
    'futur-1',
    'futur-2',
    'trennbare-verben',
    'modalverben',
    'akkusativ',
    'dativ',
    'perfekt-haben-sein',
    'praeteritum',
    'passiv-zeiten',
  ];

  for (const topicId of topics) {
    const res = generateWorksheetExercise({
      level: 'B2',
      topicId,
      count: 25,
      exerciseFormat: 'cloze',
      seed: 123,
    });
    assert.equal(res.exercise.tasks.length, 25, `Expected 25 tasks for ${topicId}`);
    for (const task of res.exercise.tasks) {
      const err = detectDefectiveExplanation(task.explanation, { topicId, solution: task.solution });
      assert.equal(err, null, `Defective explanation on ${topicId} #${task.number}: ${err} | "${task.explanation}"`);
    }
  }
});

