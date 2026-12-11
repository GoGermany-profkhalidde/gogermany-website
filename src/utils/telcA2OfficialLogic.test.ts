import assert from 'node:assert/strict';
import test from 'node:test';
import { TELC_A2_OFFICIAL_SETS } from '../data/telcA2OfficialCatalog';
import {
  canOpenTelcA2OfficialSet,
  canPlayAudioTrack,
  countTelcA2Words,
  createEmptyTelcA2AnswerState,
  evaluateTelcA2WritingPart2,
  isAcceptedA2GapAnswer,
  pickRandomTelcA2OfficialSet,
  scoreTelcA2OfficialSet,
  splitParagraphWithEvidenceHighlights,
} from './telcA2OfficialLogic';

test('all 20 official telc Deutsch A2 sets follow exact official format (60 pts, 70+15 min, exact Wegweiser themes)', () => {
  assert.equal(TELC_A2_OFFICIAL_SETS.length, 20);

  const expectedThemes = [
    'Kulturzentrum',
    'Einkaufszentrum',
    'Bahnhof & Reisezentrum',
    'Volkshochschule',
    'Rathaus & Bürgerbüro',
    'Krankenhaus & Ärztehaus',
    'Sport- & Freizeitbad',
    'Hotel & Wellness-Resort',
    'Universität & Campus-Zentrum',
    'Flughafen & Terminal 1',
    'Stadtbibliothek & Medienhaus',
    'Möbelhaus & Wohnwelt',
    'Museum & Kunsthalle',
    'Arbeitsagentur & Berufszentrum',
    'Naturpark & Umweltzentrum',
    'Technik- & Elektronikmarkt',
    'Bank & Sparkasse',
    'Familien- & Jugendzentrum',
    'Markthalle & Genusszentrum',
    'Musik- & Theaterhaus',
  ];

  TELC_A2_OFFICIAL_SETS.forEach((set, idx) => {
    assert.equal(set.setNumber, idx + 1);
    assert.equal(set.wegweiserTheme, expectedThemes[idx]);
    assert.equal(set.writtenMinutes, 70);
    assert.equal(set.oralMinutes, 15);
    assert.equal(set.maxPoints, 60);
    assert.equal(set.passPoints, 36);
    assert.equal(set.isFreeForGuests, idx === 0);

    // 1. Hören: 15 items (T1 5x 2-play gaps, T2 5x 1-play MC a-c, T3 5x 2-play match a-i)
    assert.equal(set.hoeren.maxPoints, 15);
    assert.equal(set.hoeren.teil1.maxPlays, 2);
    assert.equal(set.hoeren.teil1.items.length, 5);
    assert.equal(set.hoeren.teil2.maxPlays, 1);
    assert.equal(set.hoeren.teil2.items.length, 5);
    assert.equal(set.hoeren.teil3.maxPlays, 2);
    assert.equal(set.hoeren.teil3.options.length, 9, `Set ${set.setNumber} Hören T3 must have 9 options (a–i)`);
    assert.equal(set.hoeren.teil3.items.length, 5);
    for (const item of set.hoeren.teil1.items) {
      assert.ok(item.explanationDe.length > 5 && item.explanationAr.length > 5);
      assert.ok(item.transcript.length > 0);
    }
    for (const item of set.hoeren.teil2.items) {
      assert.ok(item.explanationDe.length > 5 && item.explanationAr.length > 5);
      assert.ok(item.transcript.length > 0);
    }
    for (const item of set.hoeren.teil3.items) {
      assert.ok(item.explanationDe.length > 5 && item.explanationAr.length > 5);
    }

    // 2. Lesen: T1 Wegweiser (5 items, includes 'c' option), T2 150-220w article with verbatim evidenceQuote, T3 8 ads + exactly 1 'x'
    assert.equal(set.lesen.maxPoints, 15);
    assert.equal(set.lesen.teil1.items.length, 5);
    assert.ok(set.lesen.teil1.floors.length >= 4);
    assert.ok(
      set.lesen.teil1.items.some((i) => i.correctKey === 'c'),
      `Set ${set.setNumber} Lesen T1 should include at least one 'c' (anderes Stockwerk / anderer Ort) answer`
    );

    const articleFullText = set.lesen.teil2.articleParagraphs.join(' ');
    const articleWordCount = countTelcA2Words(articleFullText);
    assert.ok(
      articleWordCount >= 145 && articleWordCount <= 220,
      `Set ${set.setNumber} Lesen T2 article word count should be ~160-200 words, got ${articleWordCount}`
    );
    assert.equal(set.lesen.teil2.items.length, 5);
    for (const rf of set.lesen.teil2.items) {
      assert.ok(
        articleFullText.toLowerCase().includes(rf.evidenceQuote.toLowerCase()),
        `Set ${set.setNumber} Lesen T2 item ${rf.number} evidenceQuote must appear verbatim in article text`
      );
      assert.ok(rf.explanationDe.length > 5 && rf.explanationAr.length > 5);
    }

    assert.equal(set.lesen.teil3.ads.length, 8);
    assert.equal(set.lesen.teil3.items.length, 5);
    const xAnswers = set.lesen.teil3.items.filter((i) => i.correctKey === 'x');
    assert.equal(
      xAnswers.length,
      1,
      `Set ${set.setNumber} Lesen T3 must have exactly 1 'x' (no matching ad) answer`
    );

    // 3. Schreiben: T1 form with 5 gaps (16-20), T2 email with 3 content points & DE+AR model solution
    assert.equal(set.schreiben.maxPoints, 15);
    assert.deepEqual(
      set.schreiben.teil1.gaps.map((g) => g.number),
      [16, 17, 18, 19, 20]
    );
    assert.equal(set.schreiben.teil2.contentPoints.length, 3);
    assert.ok(set.schreiben.teil2.modelSolutionDe.length > 40);
    assert.ok(set.schreiben.teil2.modelSolutionAr.length > 40);

    // 4. Sprechen: T1 7 keyword cards + spelling & numbers, T2 2x4 cards, T3 calendars + bilingual Redemittel
    assert.equal(set.sprechen.maxPoints, 15);
    assert.equal(set.sprechen.teil1.keywordCards.length, 7);
    assert.equal(set.sprechen.teil2.themeA.cards.length, 4);
    assert.equal(set.sprechen.teil2.themeB.cards.length, 4);
    assert.ok(set.sprechen.teil3.calendarA.some((slot) => !slot.busy));
    assert.ok(set.sprechen.teil3.calendarB.some((slot) => !slot.busy));
    assert.ok(set.sprechen.teil3.redemittel.length >= 4);
  });
});

test('access gating allows Set 01 free for guests and locks Set 02–20 until approved login; random picker covers all 20 sets', () => {
  assert.equal(canOpenTelcA2OfficialSet(1, false, false), true);
  for (let n = 2; n <= 20; n++) {
    assert.equal(canOpenTelcA2OfficialSet(n, false, false), false, `Set ${n} must be locked for guests`);
  }

  assert.equal(canOpenTelcA2OfficialSet(2, true, false), true);
  assert.equal(canOpenTelcA2OfficialSet(16, true, false), true);
  assert.equal(canOpenTelcA2OfficialSet(20, false, true), true);

  // Random set picker reaches Set 20 and avoids repeating excluded active set
  const pickFirst = pickRandomTelcA2OfficialSet(TELC_A2_OFFICIAL_SETS, null, () => 0);
  const pickLast = pickRandomTelcA2OfficialSet(TELC_A2_OFFICIAL_SETS, null, () => 0.99);
  assert.equal(pickFirst?.code, 'A2-SET-01');
  assert.equal(pickLast?.code, 'A2-SET-20');

  const pickExcluding1 = pickRandomTelcA2OfficialSet(
    TELC_A2_OFFICIAL_SETS,
    TELC_A2_OFFICIAL_SETS[0].id,
    () => 0
  );
  assert.equal(pickExcluding1?.code, 'A2-SET-02');
});

test('replay counter, gap normalization, evidence highlighting, and 60-point scoring work accurately', () => {
  assert.equal(canPlayAudioTrack(0, 2), true);
  assert.equal(canPlayAudioTrack(1, 2), true);
  assert.equal(canPlayAudioTrack(2, 2), false);
  assert.equal(canPlayAudioTrack(0, 1), true);
  assert.equal(canPlayAudioTrack(1, 1), false);

  assert.equal(isAcceptedA2GapAnswer(['48', '48 Euro'], ' 48 € '), true);
  assert.equal(isAcceptedA2GapAnswer(['15:30'], '15:30 Uhr'), true);
  assert.equal(isAcceptedA2GapAnswer(['Blumenstraße 18'], 'blumenstraße 18.'), true);
  assert.equal(isAcceptedA2GapAnswer(['Blumenstraße 18'], 'Parkstraße 9'), false);

  const set1 = TELC_A2_OFFICIAL_SETS[0];
  const segments = splitParagraphWithEvidenceHighlights(
    set1.lesen.teil2.articleParagraphs[1],
    set1.lesen.teil2.items.map((it) => ({ number: it.number, quote: it.evidenceQuote }))
  );
  const highlightedSegs = segments.filter((s) => s.highlighted);
  assert.ok(highlightedSegs.length >= 2, 'Paragraph 2 of Set 01 should contain highlighted evidence spans');
  assert.equal(
    segments.map((s) => s.text).join(''),
    set1.lesen.teil2.articleParagraphs[1],
    'Reconstructed paragraph text must match original verbatim'
  );

  // Perfect exam state -> 60 / 60 (100%, Sehr gut, passed)
  const perfect = createEmptyTelcA2AnswerState();
  set1.hoeren.teil1.items.forEach((it) => {
    perfect.hoerenT1[it.number] = it.displayAnswer;
  });
  set1.hoeren.teil2.items.forEach((it) => {
    perfect.hoerenT2[it.number] = it.correctKey;
  });
  set1.hoeren.teil3.items.forEach((it) => {
    perfect.hoerenT3[it.number] = it.correctKey;
  });
  set1.lesen.teil1.items.forEach((it) => {
    perfect.lesenT1[it.number] = it.correctKey;
  });
  set1.lesen.teil2.items.forEach((it) => {
    perfect.lesenT2[it.number] = it.correctKey;
  });
  set1.lesen.teil3.items.forEach((it) => {
    perfect.lesenT3[it.number] = it.correctKey;
  });
  set1.schreiben.teil1.gaps.forEach((g) => {
    perfect.schreibenT1[g.number] = g.displayAnswer;
  });
  perfect.schreibenT2Draft = set1.schreiben.teil2.modelSolutionDe;
  perfect.schreibenT2Checklist = [true, true, true];
  perfect.sprechenSelfScore = 15;

  const summary = scoreTelcA2OfficialSet(set1, perfect);
  assert.equal(summary.hoeren.earned, 15);
  assert.equal(summary.lesen.earned, 15);
  assert.equal(summary.schreiben.earned, 15);
  assert.equal(summary.sprechen.earned, 15);
  assert.equal(summary.totalPoints, 60);
  assert.equal(summary.percentage, 100);
  assert.equal(summary.passed, true);
  assert.equal(summary.gradeDe, 'Sehr gut');

  // Verify perfect 60/60 scoring across ALL 20 official sets (Set 01–20)
  for (const examSet of TELC_A2_OFFICIAL_SETS) {
    const perfectSet = createEmptyTelcA2AnswerState();
    examSet.hoeren.teil1.items.forEach((it) => {
      perfectSet.hoerenT1[it.number] = it.displayAnswer;
    });
    examSet.hoeren.teil2.items.forEach((it) => {
      perfectSet.hoerenT2[it.number] = it.correctKey;
    });
    examSet.hoeren.teil3.items.forEach((it) => {
      perfectSet.hoerenT3[it.number] = it.correctKey;
    });
    examSet.lesen.teil1.items.forEach((it) => {
      perfectSet.lesenT1[it.number] = it.correctKey;
    });
    examSet.lesen.teil2.items.forEach((it) => {
      perfectSet.lesenT2[it.number] = it.correctKey;
    });
    examSet.lesen.teil3.items.forEach((it) => {
      perfectSet.lesenT3[it.number] = it.correctKey;
    });
    examSet.schreiben.teil1.gaps.forEach((g) => {
      perfectSet.schreibenT1[g.number] = g.displayAnswer;
    });
    perfectSet.schreibenT2Draft = examSet.schreiben.teil2.modelSolutionDe;
    perfectSet.schreibenT2Checklist = [true, true, true];
    perfectSet.sprechenSelfScore = 15;

    const sum = scoreTelcA2OfficialSet(examSet, perfectSet);
    assert.equal(sum.totalPoints, 60, `Set ${examSet.setNumber} perfect answers must yield 60/60`);
    assert.equal(sum.passed, true);
    assert.equal(sum.gradeDe, 'Sehr gut');
  }

  const draftEval = evaluateTelcA2WritingPart2(
    'Hallo Lena, hast du Zeit?',
    [false, false, false],
    [30, 40]
  );
  assert.ok(draftEval.wordCount < 30);
  assert.ok(draftEval.estimatedPoints < 10);
});
