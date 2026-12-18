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
  detectDoubleTimeExpression,
  detectFutur1Violation,
  detectSeparableOrErsatzinfinitivError,
  recheckAndCleanWorksheetTasks,
  repairGermanCapitalization,
  runTwoStageZeroErrorPipeline,
} from './worksheetZeroErrorGate';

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

test('Two-Stage Pipeline supports 10/15/25 tasks across all 4 formats with bilingual rule, explanations, and Geprüft N/N badge', () => {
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
        `Geprüft: ${count}/${count} Aufgaben fehlerfrei`
      );
      assert.equal(res.exercise.qualitySummary?.remainingIssues.length, 0);
      assert.ok(res.exercise.bilingualRule?.germanSummary.length);
      assert.ok(res.exercise.bilingualRule?.arabicDarijaSummary.length);
      assert.ok((res.exercise.bilingualRule?.table.rows.length ?? 0) >= 3);

      for (const task of res.exercise.tasks) {
        assert.ok(
          task.explanation && task.explanation.trim().length >= 10,
          `Missing explanation on ${format} task #${task.number}`
        );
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
  assert.equal(out.summary.badgeLabel, 'Geprüft: 3/3 Aufgaben fehlerfrei');
  assert.equal(out.summary.rejectedAndReplacedCount, 3);
  assert.equal(out.summary.autoFixedCount, 1);
  assert.ok(out.tasks[1].prompt.startsWith('Versprechen:'));
});

test('Recheck & Clean ("Nochmal prüfen & bereinigen") auto-fixes capitalization/duplicates and flags remaining defects', () => {
  const dirtyTasks = [
    { number: 1, prompt: '1. plan: ich _______________ nächsten Monat die Prüfung _______________. (ablegen)', solution: 'werde ... ablegen' },
    { number: 2, prompt: '1. plan: ich _______________ nächsten Monat die Prüfung _______________. (ablegen)', solution: 'werde ... ablegen' }, // exact duplicate -> auto-removed
    { number: 3, prompt: 'Morgen _______________ du sicher bald eine Wohnung _______________. (finden)', solution: 'wirst ... finden' }, // double time -> flagged for manual edit
  ];

  const result = recheckAndCleanWorksheetTasks(dirtyTasks, {
    topicId: 'futur-1',
    topicTitle: 'Futur I',
    format: 'cloze',
  });

  assert.equal(result.tasks.length, 2);
  assert.ok(result.tasks[0].prompt.startsWith('Plan:'));
  assert.equal(result.summary.remainingIssues.length, 1);
  assert.equal(result.summary.remainingIssues[0].code, 'double-time');
  assert.equal(result.summary.remainingIssues[0].taskNumber, 2);
});
