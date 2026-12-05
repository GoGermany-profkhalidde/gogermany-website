import assert from 'node:assert/strict';
import test from 'node:test';
import {
  ALL_TELC_B2_OFFICIAL_EXAMS,
  getTelcB2OfficialExamById,
  GOGERMANY_TELC_B2_KOMPLETTPAKET_EXAMS,
  GOGERMANY_TELC_B2_KOMPLETTPAKET_META,
  TELC_B2_OFFICIAL_EXAMS,
} from '../data/telcB2OfficialCatalog';
import {
  calculateTelcB2OfficialResult,
  countTelcWords,
} from './telcB2OfficialEngine';
import {
  extractFourLeitpunkte,
  parseNumberedTranscript,
} from './telcB2KomplettpaketAdapter';

test('GoGermany TELC B2 Komplettpaket JSON imports cleanly alongside existing 6 exams', () => {
  assert.equal(GOGERMANY_TELC_B2_KOMPLETTPAKET_META.brand, 'GoGermany');
  assert.equal(GOGERMANY_TELC_B2_KOMPLETTPAKET_META.author, 'Prof. Khalid');
  assert.equal(GOGERMANY_TELC_B2_KOMPLETTPAKET_META.scoring.totalMax, 300);

  assert.equal(GOGERMANY_TELC_B2_KOMPLETTPAKET_EXAMS.length, 4);
  assert.equal(TELC_B2_OFFICIAL_EXAMS.length, 6);
  assert.equal(ALL_TELC_B2_OFFICIAL_EXAMS.length, 10);

  // Prüfung 1 is freePreview, Prüfungen 2–4 require account
  assert.equal(GOGERMANY_TELC_B2_KOMPLETTPAKET_EXAMS[0].id, 'telc-b2-modelltest-1');
  assert.equal(GOGERMANY_TELC_B2_KOMPLETTPAKET_EXAMS[0].isFreeForGuests, true);
  assert.equal(GOGERMANY_TELC_B2_KOMPLETTPAKET_EXAMS[1].isFreeForGuests, false);
  assert.equal(GOGERMANY_TELC_B2_KOMPLETTPAKET_EXAMS[2].isFreeForGuests, false);
  assert.equal(GOGERMANY_TELC_B2_KOMPLETTPAKET_EXAMS[3].isFreeForGuests, false);

  assert.equal(
    getTelcB2OfficialExamById('telc-b2-modelltest-3').themeDe,
    'Pflege, Medizin & Studium in Deutschland'
  );
});

test('Every imported Komplettpaket exam preserves verbatim S10/S30 tasks (1–60) and scores 300/300', () => {
  for (const exam of GOGERMANY_TELC_B2_KOMPLETTPAKET_EXAMS) {
    assert.equal(exam.sourcePackage, 'komplettpaket');
    assert.equal(exam.leseverstehen.teil1.headings.length, 10);
    assert.equal(exam.leseverstehen.teil1.items.length, 5);
    assert.equal(exam.leseverstehen.teil2.articles.length, 2);
    assert.equal(exam.leseverstehen.teil2.questions.length, 5);
    assert.equal(exam.leseverstehen.teil3.ads.length, 12);
    assert.equal(exam.leseverstehen.teil3.situations.length, 10);
    assert.equal(
      exam.leseverstehen.teil3.situations.find((s) => s.number === 15)?.correctKey,
      'x'
    );

    // Sprachbausteine placeholders [21]..[30] and [31]..[40] normalized cleanly without ___
    for (let n = 21; n <= 30; n++) {
      assert.ok(exam.sprachbausteine.teil1.bodyWithGaps.includes(`[${n}]`));
    }
    assert.ok(!exam.sprachbausteine.teil1.bodyWithGaps.includes('___'));
    assert.equal(exam.sprachbausteine.teil2.wordBox.length, 15);
    for (let n = 31; n <= 40; n++) {
      assert.ok(exam.sprachbausteine.teil2.bodyWithGaps.includes(`[${n}]`));
    }

    // Hörverstehen 41..60 + parsed transcripts
    assert.equal(exam.hoerverstehen.teil1.statements.length, 5);
    assert.equal(exam.hoerverstehen.teil1.transcript.length, 5);
    assert.equal(exam.hoerverstehen.teil2.statements.length, 10);
    assert.ok(exam.hoerverstehen.teil2.transcript.length >= 4);
    assert.equal(exam.hoerverstehen.teil3.statements.length, 5);
    assert.equal(exam.hoerverstehen.teil3.transcript.length, 5);

    // Schreiben A & B verbatim sample solutions + 4 Leitpunkte
    assert.equal(exam.schreiben.optionA.leitpunkte.length, 4);
    assert.equal(exam.schreiben.optionB.leitpunkte.length, 4);
    assert.ok(countTelcWords(exam.schreiben.optionA.modelSolution) >= 150);
    assert.ok(countTelcWords(exam.schreiben.optionB.modelSolution) >= 130);

    // Perfect answer key yields exact 225 + 75 = 300 -> Sehr gut
    const perfectAnswers: Record<number, string> = {};
    exam.leseverstehen.teil1.items.forEach((it) => (perfectAnswers[it.number] = it.correctKey));
    exam.leseverstehen.teil2.questions.forEach((q) => (perfectAnswers[q.number] = q.correctKey));
    exam.leseverstehen.teil3.situations.forEach((s) => (perfectAnswers[s.number] = s.correctKey));
    exam.sprachbausteine.teil1.items.forEach((it) => (perfectAnswers[it.number] = it.correctKey));
    exam.sprachbausteine.teil2.items.forEach((it) => (perfectAnswers[it.number] = it.correctKey));
    exam.hoerverstehen.teil1.statements.forEach((s) => (perfectAnswers[s.number] = s.correctKey));
    exam.hoerverstehen.teil2.statements.forEach((s) => (perfectAnswers[s.number] = s.correctKey));
    exam.hoerverstehen.teil3.statements.forEach((s) => (perfectAnswers[s.number] = s.correctKey));

    const res = calculateTelcB2OfficialResult(exam, perfectAnswers, 45, {
      teil1Points: 25,
      teil2Points: 25,
      teil3Points: 25,
      totalPoints: 75,
    });
    assert.equal(res.writtenTotal, 225);
    assert.equal(res.oralTotal, 75);
    assert.equal(res.grandTotal, 300);
    assert.equal(res.grade, 'Sehr gut');
  }
});

test('Transcript and Leitpunkte parsers split numbered messages, interviews, and 4 prompt points cleanly', () => {
  const news = parseNumberedTranscript('41: Erste Meldung. 42: Zweite Meldung.', 'Nachricht');
  assert.equal(news.length, 2);
  assert.equal(news[0].speaker, 'Nachricht 41');
  assert.equal(news[1].text, 'Zweite Meldung.');

  const interview = parseNumberedTranscript(
    'Moderator: Frage eins? – Dr. Weber: Antwort eins. – Moderator: Frage zwei?',
    'Interview'
  );
  assert.equal(interview.length, 3);
  assert.equal(interview[1].speaker, 'Dr. Weber');

  const points = extractFourLeitpunkte(
    'Behandeln Sie drei der folgenden Punkte: 1) Punkt A, 2) Punkt B, 3) Punkt C, 4) Punkt D.'
  );
  assert.deepEqual(points, ['Punkt A', 'Punkt B', 'Punkt C', 'Punkt D']);
});
