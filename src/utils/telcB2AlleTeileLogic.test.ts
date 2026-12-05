import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateTelcB2SectionStats,
  countGermanWords,
  evaluateTelcB2HoerenSubmission,
  evaluateTelcB2LesenTeil2Submission,
  evaluateTelcB2LesenTeil3Submission,
  evaluateTelcB2Sb1Submission,
  evaluateTelcB2Sb2Submission,
  evaluateTelcB2SchreibenSubmission,
  filterTelcB2GridTopics,
  getSchreibenTasksByCategory,
  isTelcB2GridTopicUnlocked,
  isTelcB2SchreibenTaskUnlocked,
  mergeTelcB2AlleTeileProgress,
  pickMixedItem,
  TELC_B2_HV_TEIL1_TOPICS,
  TELC_B2_HV_TEIL2_TOPICS,
  TELC_B2_HV_TEIL3_TOPICS,
  TELC_B2_LESEN_TEIL2_TOPICS,
  TELC_B2_LESEN_TEIL3_TOPICS,
  TELC_B2_SB_TEIL1_TOPICS,
  TELC_B2_SB_TEIL2_TOPICS,
  TELC_B2_SCHREIBEN_TASKS,
} from './telcB2AlleTeileLogic';

test('dataset contains exact topic counts and NEU badges across all 8 sections + Schreiben', () => {
  assert.equal(TELC_B2_LESEN_TEIL2_TOPICS.length, 32);
  assert.equal(TELC_B2_LESEN_TEIL3_TOPICS.length, 33);
  assert.equal(TELC_B2_SB_TEIL1_TOPICS.length, 35);
  assert.equal(TELC_B2_SB_TEIL2_TOPICS.length, 37);
  assert.equal(TELC_B2_HV_TEIL1_TOPICS.length, 12);
  assert.equal(TELC_B2_HV_TEIL2_TOPICS.length, 10);
  assert.equal(TELC_B2_HV_TEIL3_TOPICS.length, 10);
  assert.equal(TELC_B2_SCHREIBEN_TASKS.length, 6);

  assert.equal(
    TELC_B2_LESEN_TEIL2_TOPICS.filter((t) => t.badge === 'NEU').length,
    4
  );
  assert.equal(
    TELC_B2_LESEN_TEIL3_TOPICS.filter((t) => t.badge === 'NEU').length,
    3
  );
  assert.equal(
    TELC_B2_SB_TEIL1_TOPICS.filter((t) => t.badge === 'NEU').length,
    4
  );
  assert.equal(
    TELC_B2_SB_TEIL2_TOPICS.filter((t) => t.badge === 'NEU').length,
    6
  );
  assert.equal(
    TELC_B2_HV_TEIL1_TOPICS.filter((t) => t.badge === 'NEU').length,
    2
  );
  assert.equal(
    TELC_B2_HV_TEIL2_TOPICS.filter((t) => t.badge === 'NEU').length,
    2
  );
  assert.equal(
    TELC_B2_HV_TEIL3_TOPICS.filter((t) => t.badge === 'NEU').length,
    2
  );

  assert.equal(getSchreibenTasksByCategory('Beschwerde').length, 3);
  assert.equal(getSchreibenTasksByCategory('Informationsanfrage').length, 3);
});

test('guest unlock policy unlocks exactly the first 2 exercises per section including Hörverstehen 1-3', () => {
  for (const list of [
    TELC_B2_LESEN_TEIL2_TOPICS,
    TELC_B2_LESEN_TEIL3_TOPICS,
    TELC_B2_SB_TEIL1_TOPICS,
    TELC_B2_SB_TEIL2_TOPICS,
    TELC_B2_HV_TEIL1_TOPICS,
    TELC_B2_HV_TEIL2_TOPICS,
    TELC_B2_HV_TEIL3_TOPICS,
  ]) {
    assert.equal(isTelcB2GridTopicUnlocked(list[0], false, false), true);
    assert.equal(isTelcB2GridTopicUnlocked(list[1], false, false), true);
    assert.equal(isTelcB2GridTopicUnlocked(list[2], false, false), false);
    assert.equal(isTelcB2GridTopicUnlocked(list[2], true, false), true);
    assert.equal(isTelcB2GridTopicUnlocked(list[2], false, true), true);
  }

  const freeSchreiben = TELC_B2_SCHREIBEN_TASKS.filter((t) =>
    isTelcB2SchreibenTaskUnlocked(t, false, false)
  );
  assert.equal(freeSchreiben.length, 2);
  assert.equal(
    freeSchreiben.some((t) => t.category === 'Beschwerde'),
    true
  );
  assert.equal(
    freeSchreiben.some((t) => t.category === 'Informationsanfrage'),
    true
  );
});

test('Hörverstehen Teil 1-3 evaluator scores Richtig (+) / Falsch (-) on 25-point scale', () => {
  const hv1 = TELC_B2_HV_TEIL1_TOPICS[0];
  const perfectHv1 = evaluateTelcB2HoerenSubmission('hoerverstehenTeil1', hv1, {
    41: true,
    42: false,
    43: true,
    44: false,
    45: true,
  });
  assert.equal(perfectHv1.score, 25);
  assert.equal(perfectHv1.maxScore, 25);
  assert.equal(perfectHv1.correctCount, 5);
  assert.equal(perfectHv1.passed, true);

  const hv3 = TELC_B2_HV_TEIL3_TOPICS[0];
  const failHv3 = evaluateTelcB2HoerenSubmission('hoerverstehenTeil3', hv3, {
    56: false,
    57: true,
    58: false,
    59: false,
    60: true,
  });
  assert.equal(failHv3.score, 10);
  assert.equal(failHv3.correctCount, 2);
  assert.equal(failHv3.passed, false);
});

test('Lesen Teil 2 and Lesen Teil 3 evaluators compute scores and 60% pass threshold', () => {
  const lv2 = TELC_B2_LESEN_TEIL2_TOPICS[0];
  const perfectLv2 = evaluateTelcB2LesenTeil2Submission(lv2, {
    6: lv2.questions[0].solution,
    7: lv2.questions[1].solution,
    8: lv2.questions[2].solution,
    9: lv2.questions[3].solution,
    10: lv2.questions[4].solution,
  });
  assert.equal(perfectLv2.score, 5);
  assert.equal(perfectLv2.maxScore, 5);
  assert.equal(perfectLv2.officialPoints, 25);
  assert.equal(perfectLv2.passed, true);

  const lv3 = TELC_B2_LESEN_TEIL3_TOPICS[0];
  const perfectLv3 = evaluateTelcB2LesenTeil3Submission(lv3, {
    11: lv3.situations[0].solution,
    12: lv3.situations[1].solution,
    13: lv3.situations[2].solution,
    14: lv3.situations[3].solution,
    15: lv3.situations[4].solution,
  });
  assert.equal(perfectLv3.score, 5);
  assert.equal(perfectLv3.passed, true);

  const failLv3 = evaluateTelcB2LesenTeil3Submission(lv3, {
    11: lv3.situations[0].solution,
    12: lv3.situations[1].solution,
  });
  assert.equal(failLv3.score, 2);
  assert.equal(failLv3.passed, false);
});

test('Sprachbausteine Teil 1 and Teil 2 evaluators scale to Max. 10 Punkte accurately', () => {
  const sb1 = TELC_B2_SB_TEIL1_TOPICS[0];
  const sb1Answers: Record<string, 'a' | 'b' | 'c'> = {};
  for (const [k, v] of Object.entries(sb1.items)) {
    sb1Answers[k] = v.solution;
  }
  const sb1Res = evaluateTelcB2Sb1Submission(sb1, sb1Answers);
  assert.equal(sb1Res.score, 10);
  assert.equal(sb1Res.maxScore, 10);
  assert.equal(sb1Res.officialPoints, 15);
  assert.equal(sb1Res.passed, true);

  const sb2 = TELC_B2_SB_TEIL2_TOPICS[0];
  const sb2Res = evaluateTelcB2Sb2Submission(sb2, { ...sb2.solutions });
  assert.equal(sb2Res.score, 10);
  assert.equal(sb2Res.maxScore, 10);
  assert.equal(sb2Res.correctCount, 6);
  assert.equal(sb2Res.passed, true);
});

test('Schreiben evaluator checks >=150 words, formal structure, content, and B2 connectors', () => {
  const task = TELC_B2_SCHREIBEN_TASKS[0]; // Beschwerde
  const shortDraft = 'Sehr geehrte Damen und Herren, ich bin unzufrieden. Mit freundlichen Grüßen';
  const shortRes = evaluateTelcB2SchreibenSubmission(task, shortDraft);
  assert.equal(shortRes.passed, false);

  const fullComplaint = `Betreff: Beschwerde über den Sommer-Sprachkurs

Sehr geehrte Damen und Herren,

hiermit möchte ich mich ausdrücklich über den von Ihnen angebotenen Sprachkurs im Sommer beschweren, da die Leistungen leider überhaupt nicht Ihrer Anzeige entsprochen haben. In Ihrer Ausschreibung wurde versprochen, dass kleine Lerngruppen mit maximal zehn Teilnehmenden angeboten werden. Jedoch saßen in unserem Raum täglich über zwanzig Personen, weshalb eine individuelle Betreuung kaum möglich war.

Darüber hinaus funktionierten die technischen Geräte im Unterrichtsraum die ganze erste Woche nicht, und die versprochenen Lehrmaterialien wurden erst sehr spät ausgeteilt. Obwohl ich mich bereits vor Ort an die Kursleitung gewandt habe, wurde leider keine Lösung gefunden. Deshalb konnte ich mich nicht wie geplant auf meine B2-Prüfung vorbereiten, was für mich sehr enttäuschend war.

Aus diesem Grund erwarte ich eine angemessene Rückerstattung von mindestens vierzig Prozent der Kursgebühr bis zum Ende dieses Monats. Falls ich bis dahin keine Rückmeldung erhalte, behalte ich mir vor, weitere Schritte einzuleiten.

Mit freundlichen Grüßen
Amina El Mansouri`;

  assert.equal(countGermanWords(fullComplaint) >= 150, true);
  const fullRes = evaluateTelcB2SchreibenSubmission(task, fullComplaint);
  assert.equal(fullRes.passed, true);
  assert.equal(fullRes.score >= 8, true);
});

test('progress merge, stats, filtering, and mixed picker work deterministically', () => {
  const lv2First = TELC_B2_LESEN_TEIL2_TOPICS[0];
  const perfect = evaluateTelcB2LesenTeil2Submission(lv2First, {
    6: lv2First.questions[0].solution,
    7: lv2First.questions[1].solution,
    8: lv2First.questions[2].solution,
    9: lv2First.questions[3].solution,
    10: lv2First.questions[4].solution,
  });

  const merged = mergeTelcB2AlleTeileProgress({}, lv2First.id, perfect, '2026-12-05T12:00:00Z');
  const stats = calculateTelcB2SectionStats(
    TELC_B2_LESEN_TEIL2_TOPICS.map((t) => t.id),
    merged
  );
  assert.equal(stats.totalCount, 32);
  assert.equal(stats.passedCount, 1);
  assert.equal(stats.percentComplete, 3);

  const passedFiltered = filterTelcB2GridTopics(
    TELC_B2_LESEN_TEIL2_TOPICS,
    merged,
    'passed',
    ''
  );
  assert.equal(passedFiltered.length, 1);
  assert.equal(passedFiltered[0].id, lv2First.id);

  // Guest mixed picker skips passed #1 and picks #2 (unlocked)
  const picked = pickMixedItem(
    TELC_B2_LESEN_TEIL2_TOPICS,
    (t) => isTelcB2GridTopicUnlocked(t, false, false),
    merged,
    undefined,
    () => 0
  );
  assert.equal(picked?.number, 2);
});
