import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import {
  TELC_A1_OFFICIAL_EXAMS,
  TELC_A2_OFFICIAL_EXAMS,
  TELC_B1_OFFICIAL_EXAMS,
  getTelcJuniorExamsByLevel,
} from '../data/telcLevels/telcLevelsCatalog';
import { TELC_A1_A2_B1_EXAM_CENTER_SIMULATIONS } from '../data/telcLevels/telcLevelsToExamCenterAdapter';
import {
  evaluateTelcWritingDraft,
  isFormGapAnswerCorrect,
  isTelcJuniorExamUnlocked,
  scoreTelcA1Exam,
  scoreTelcA2Exam,
  scoreTelcB1Exam,
} from './telcLevelEngine';

function loadJson<T>(relativePath: string): T {
  const fullPath = resolve(process.cwd(), relativePath);
  return JSON.parse(readFileSync(fullPath, 'utf-8')) as T;
}

function prefixKey(text: string, len = 50): string {
  return text.replace(/\s+/g, ' ').trim().toLowerCase().slice(0, len);
}

test('TELC B2 JSON datasets contain zero duplicate boilerplate opening templates', () => {
  // 1) Komplettpaket (4 full exams)
  const komplett = loadJson<{
    exams: Array<{
      id: string;
      leseverstehen: {
        teil1: { texts: Array<{ text: string }> };
        teil2: { articles: Array<{ title: string; content: string }> };
        teil3: { ads: Array<{ text?: string; body?: string }> };
      };
      sprachbausteine: {
        teil1: { text: string };
        teil2: { text: string };
      };
    }>;
  }>('src/data/gogermany_telc_b2_komplettpaket.json');

  assert.equal(komplett.exams.length, 4, 'Expected 4 TELC B2 Komplettpaket exams');
  const komplettPrefixes = new Set<string>();
  for (const exam of komplett.exams) {
    for (const t of exam.leseverstehen.teil1.texts) {
      const p = prefixKey(t.text, 55);
      assert.ok(p.length >= 40 && !komplettPrefixes.has(p), `Duplicate Komplettpaket LV1 opening: ${p}`);
      komplettPrefixes.add(p);
    }
    assert.ok(exam.leseverstehen.teil2.articles.length >= 2);
    for (const art of exam.leseverstehen.teil2.articles) {
      const artP = prefixKey(art.content, 55);
      assert.ok(artP.length >= 40 && !komplettPrefixes.has(artP), `Duplicate Komplettpaket LV2 opening: ${artP}`);
      komplettPrefixes.add(artP);
    }

    const sb1P = prefixKey(exam.sprachbausteine.teil1.text, 55);
    const sb2P = prefixKey(exam.sprachbausteine.teil2.text, 55);
    assert.ok(!komplettPrefixes.has(sb1P), `Duplicate Komplettpaket SB1 opening: ${sb1P}`);
    assert.ok(!komplettPrefixes.has(sb2P), `Duplicate Komplettpaket SB2 opening: ${sb2P}`);
    komplettPrefixes.add(sb1P);
    komplettPrefixes.add(sb2P);
  }

  // 2) Lesen Teil 1 (46 Themen × 5 texts = 230 unique texts)
  const lv1Pack = loadJson<{
    topics: Array<{
      id: string;
      texts: Array<{ text: string }>;
      headings: Record<string, string>;
    }>;
  }>('src/data/gogermany_telc_b2_lesen_teil1_46_themen.json');

  assert.equal(lv1Pack.topics.length, 46, 'Expected 46 TELC B2 LV1 topics');
  const lv1TextPrefixes = new Set<string>();
  let totalLv1Texts = 0;
  for (const thema of lv1Pack.topics) {
    assert.equal(thema.texts.length, 5);
    assert.equal(Object.keys(thema.headings).length, 10);
    for (const item of thema.texts) {
      totalLv1Texts++;
      const p = prefixKey(item.text, 48);
      assert.ok(p.length >= 30 && !lv1TextPrefixes.has(p), `Duplicate B2 LV1 46-Themen opening in ${thema.id}: ${p}`);
      lv1TextPrefixes.add(p);
    }
  }
  assert.equal(totalLv1Texts, 230);

  // 3) Alle Teile Komplett (LV2, LV3, SB1, SB2)
  const alleTeile = loadJson<{
    lesenTeil2: Array<{ id: string; articles: Array<{ title: string; content: string }> }>;
    lesenTeil3: Array<{ id: string; ads: Array<{ text?: string; body?: string }> }>;
    sprachbausteineTeil1: Array<{ id: string; text: string }>;
    sprachbausteineTeil2: Array<{ id: string; text: string }>;
  }>('src/data/gogermany_telc_b2_alle_teile_komplett.json');

  assert.ok(alleTeile.lesenTeil2.length >= 30);
  assert.ok(alleTeile.lesenTeil3.length >= 30);
  assert.ok(alleTeile.sprachbausteineTeil1.length >= 30);
  assert.ok(alleTeile.sprachbausteineTeil2.length >= 30);

  const lv2Prefixes = new Set<string>();
  for (const item of alleTeile.lesenTeil2) {
    assert.ok(item.articles.length >= 1);
    for (const art of item.articles) {
      const p = prefixKey(art.content, 52);
      assert.ok(p.length >= 35 && !lv2Prefixes.has(p), `Duplicate B2 LV2 opening in ${item.id}: ${p}`);
      lv2Prefixes.add(p);
    }
  }

  for (const [label, list] of [
    ['SB1', alleTeile.sprachbausteineTeil1],
    ['SB2', alleTeile.sprachbausteineTeil2],
  ] as const) {
    const seen = new Set<string>();
    for (const item of list) {
      const p = prefixKey(item.text, 52);
      assert.ok(p.length >= 35 && !seen.has(p), `Duplicate B2 ${label} opening in ${item.id}: ${p}`);
      seen.add(p);
    }
  }

  // 4) Hörverstehen Paket (HV1, HV2, HV3)
  const hvPack = loadJson<{
    hoerverstehenTeil1: Array<{ id: string; transcript: string }>;
    hoerverstehenTeil2: Array<{ id: string; transcript: string }>;
    hoerverstehenTeil3: Array<{ id: string; transcript: string }>;
  }>('src/data/gogermany_telc_b2_hoerverstehen_paket.json');

  assert.ok(hvPack.hoerverstehenTeil1.length >= 10);
  assert.ok(hvPack.hoerverstehenTeil2.length >= 10);
  assert.ok(hvPack.hoerverstehenTeil3.length >= 10);
  for (const [partName, list] of [
    ['HV1', hvPack.hoerverstehenTeil1],
    ['HV2', hvPack.hoerverstehenTeil2],
    ['HV3', hvPack.hoerverstehenTeil3],
  ] as const) {
    const seen = new Set<string>();
    for (const item of list) {
      assert.ok(item.transcript.length > 80, `Short transcript in ${partName} ${item.id}`);
      const p = prefixKey(item.transcript, 52);
      assert.ok(!seen.has(p), `Duplicate B2 ${partName} transcript opening in ${item.id}: ${p}`);
      seen.add(p);
    }
  }
});

test('TELC B1 (Zertifikat Deutsch): 27 official exams (Nr. 1 from uploaded JSON + 26 more) with exact structure and 300-point dual 60% scoring', () => {
  assert.equal(TELC_B1_OFFICIAL_EXAMS.length, 27);
  assert.equal(getTelcJuniorExamsByLevel('B1').length, 27);

  // Verify Nr. 1 preserves uploaded gogermany_telc_a1_a2_b1_komplett.json verbatim content
  const b1Uploaded = TELC_B1_OFFICIAL_EXAMS[0];
  assert.equal(b1Uploaded.id, 'telc-b1-modelltest-1');
  assert.equal(b1Uploaded.sourceBadge, 'Offizielles JSON-Paket');
  assert.ok(b1Uploaded.leseverstehen.teil1.texts[0].text.includes('Repair-Cafés'));
  assert.ok(b1Uploaded.leseverstehen.teil2.articleTitle.includes('Handwerk'));
  assert.ok(b1Uploaded.sprachbausteine.teil1.bodyWithGaps.includes('Geburtstagsparty'));
  assert.ok(b1Uploaded.sprachbausteine.teil2.bodyWithGaps.includes('Layla Mansouri'));
  assert.ok(b1Uploaded.schreiben.incomingText.includes('Lena'));

  const seenIds = new Set<string>();
  const seenThemes = new Set<string>();
  const seenLv1Starts = new Set<string>();

  for (let idx = 0; idx < TELC_B1_OFFICIAL_EXAMS.length; idx++) {
    const exam = TELC_B1_OFFICIAL_EXAMS[idx];
    assert.equal(exam.level, 'B1');
    assert.equal(exam.examNumber, idx + 1);
    assert.equal(exam.isFreeForGuests, idx === 0);
    assert.ok(!seenIds.has(exam.id), `Duplicate B1 ID: ${exam.id}`);
    seenIds.add(exam.id);

    assert.ok(!seenThemes.has(exam.themeDe), `Duplicate B1 theme: ${exam.themeDe}`);
    seenThemes.add(exam.themeDe);

    // LV1: 10 headings (a-j), 5 texts (1-5)
    assert.equal(exam.leseverstehen.teil1.headings.length, 10);
    assert.equal(exam.leseverstehen.teil1.texts.length, 5);
    const headingKeys = new Set(exam.leseverstehen.teil1.headings.map((h) => h.key));
    for (const t of exam.leseverstehen.teil1.texts) {
      assert.ok(headingKeys.has(t.correctKey), `B1 Exam ${exam.examNumber} LV1 invalid key ${t.correctKey}`);
      const p = prefixKey(t.text, 45);
      assert.ok(!seenLv1Starts.has(p), `Duplicate B1 LV1 text opening in Exam ${exam.examNumber}: ${p}`);
      seenLv1Starts.add(p);
    }

    // LV2: 5 MC (6-10)
    assert.ok(exam.leseverstehen.teil2.articleParagraphs.length >= 2);
    assert.equal(exam.leseverstehen.teil2.questions.length, 5);

    // LV3: 12 ads (a-l), 10 situations (11-20) incl. at least one 'x'
    assert.equal(exam.leseverstehen.teil3.ads.length, 12);
    assert.equal(exam.leseverstehen.teil3.situations.length, 10);
    const adKeys = new Set<string>([...exam.leseverstehen.teil3.ads.map((a) => a.key), 'x']);
    let hasX = false;
    for (const s of exam.leseverstehen.teil3.situations) {
      assert.ok(adKeys.has(s.correctKey), `B1 Exam ${exam.examNumber} LV3 invalid key ${s.correctKey}`);
      if (s.correctKey === 'x') hasX = true;
    }
    assert.ok(hasX, `B1 Exam ${exam.examNumber} LV3 should contain at least one 'x' situation`);

    // SB1: 10 items (21-30) and gaps [21]..[30]
    assert.equal(exam.sprachbausteine.teil1.items.length, 10);
    for (const item of exam.sprachbausteine.teil1.items) {
      assert.ok(
        exam.sprachbausteine.teil1.bodyWithGaps.includes(`[${item.number}]`),
        `B1 Exam ${exam.examNumber} SB1 missing gap [${item.number}]`
      );
    }

    // SB2: 15-word bank (a-o), 10 items (31-40) and gaps [31]..[40]
    assert.equal(exam.sprachbausteine.teil2.wordBank.length, 15);
    assert.equal(exam.sprachbausteine.teil2.items.length, 10);
    const wbKeys = new Set(exam.sprachbausteine.teil2.wordBank.map((w) => w.key));
    for (const item of exam.sprachbausteine.teil2.items) {
      assert.ok(wbKeys.has(item.correctKey), `B1 Exam ${exam.examNumber} SB2 invalid word key ${item.correctKey}`);
      assert.ok(
        exam.sprachbausteine.teil2.bodyWithGaps.includes(`[${item.number}]`),
        `B1 Exam ${exam.examNumber} SB2 missing gap [${item.number}]`
      );
    }

    // HV: Teil 1 (5), Teil 2 (10), Teil 3 (5) with transcripts
    assert.equal(exam.hoerverstehen.teil1.statements.length, 5);
    assert.equal(exam.hoerverstehen.teil2.statements.length, 10);
    assert.equal(exam.hoerverstehen.teil3.statements.length, 5);
    assert.ok(exam.hoerverstehen.teil1.transcript.length >= 5);
    assert.ok(exam.hoerverstehen.teil2.transcript.length >= 4);
    assert.ok(exam.hoerverstehen.teil3.transcript.length >= 5);

    // Schreiben: 4 Leitpunkte + model solution
    assert.equal(exam.schreiben.leitpunkte.length, 4);
    assert.ok(exam.schreiben.modelSolution.length >= 120);

    // Sprechen: T1–T3
    assert.ok(exam.sprechen.teil1.prompts.length >= 4);
    assert.ok(exam.sprechen.teil2.sampleAnswer.length >= 80);
    assert.ok(exam.sprechen.teil3.planningPoints.length >= 3);

    // Perfect score test = 300/300
    const perfectAnswers: Record<number, string> = {};
    exam.leseverstehen.teil1.texts.forEach((t) => (perfectAnswers[t.number] = t.correctKey));
    exam.leseverstehen.teil2.questions.forEach((q) => (perfectAnswers[q.number] = q.correctKey));
    exam.leseverstehen.teil3.situations.forEach((s) => (perfectAnswers[s.number] = s.correctKey));
    exam.sprachbausteine.teil1.items.forEach((i) => (perfectAnswers[i.number] = i.correctKey));
    exam.sprachbausteine.teil2.items.forEach((i) => (perfectAnswers[i.number] = i.correctKey));
    exam.hoerverstehen.teil1.statements.forEach((s) => (perfectAnswers[s.number] = s.correctKey));
    exam.hoerverstehen.teil2.statements.forEach((s) => (perfectAnswers[s.number] = s.correctKey));
    exam.hoerverstehen.teil3.statements.forEach((s) => (perfectAnswers[s.number] = s.correctKey));

    const perfect = scoreTelcB1Exam(exam, perfectAnswers, 45, 75);
    assert.equal(perfect.totalPoints, 300);
    assert.equal(perfect.writtenPoints, 225);
    assert.equal(perfect.oralPoints, 75);
    assert.equal(perfect.passed, true);
    assert.equal(perfect.gradeDe, 'Sehr gut');

    // Dual 60% rule: high written (225) + failing oral (44) => NOT passed
    const failedOral = scoreTelcB1Exam(exam, perfectAnswers, 45, 44);
    assert.equal(failedOral.writtenPassed, true);
    assert.equal(failedOral.oralPassed, false);
    assert.equal(failedOral.passed, false);
    assert.equal(failedOral.gradeDe, 'Nicht bestanden');
  }
});

test('TELC A2 (Start Deutsch 2): 27 official exams (Nr. 1 from uploaded JSON + 26 more) with exact structure and 60-point scoring', () => {
  assert.equal(TELC_A2_OFFICIAL_EXAMS.length, 27);
  assert.equal(getTelcJuniorExamsByLevel('A2').length, 27);

  // Verify Nr. 1 preserves uploaded JSON content verbatim
  const a2Uploaded = TELC_A2_OFFICIAL_EXAMS[0];
  assert.equal(a2Uploaded.id, 'telc-a2-modelltest-1');
  assert.equal(a2Uploaded.sourceBadge, 'Offizielles JSON-Paket');
  assert.ok(a2Uploaded.lesen.teil1.boardTitle.includes('Sonnenschein'));
  assert.ok(a2Uploaded.schreiben.teil1.contextText.includes('Amina Tazi'));

  const seenIds = new Set<string>();
  const seenThemes = new Set<string>();
  for (let idx = 0; idx < TELC_A2_OFFICIAL_EXAMS.length; idx++) {
    const exam = TELC_A2_OFFICIAL_EXAMS[idx];
    assert.equal(exam.level, 'A2');
    assert.equal(exam.examNumber, idx + 1);
    assert.equal(exam.isFreeForGuests, idx === 0);
    assert.ok(!seenIds.has(exam.id), `Duplicate A2 ID: ${exam.id}`);
    seenIds.add(exam.id);
    assert.ok(!seenThemes.has(exam.themeDe), `Duplicate A2 theme: ${exam.themeDe}`);
    seenThemes.add(exam.themeDe);

    assert.equal(exam.hoeren.teil1.items.length, 5);
    assert.equal(exam.hoeren.teil2.options.length, 7);
    assert.equal(exam.hoeren.teil2.items.length, 5);
    assert.equal(exam.hoeren.teil3.items.length, 5);

    assert.ok(exam.lesen.teil1.boardFloors.length >= 3);
    assert.equal(exam.lesen.teil1.items.length, 5);
    assert.equal(exam.lesen.teil2.items.length, 5);
    assert.equal(exam.lesen.teil3.ads.length, 8);
    assert.equal(exam.lesen.teil3.situations.length, 5);

    assert.equal(exam.schreiben.teil1.gaps.length, 5);
    assert.equal(exam.schreiben.teil2.leitpunkte.length, 3);
    assert.ok(exam.schreiben.teil2.modelSolution.length >= 80);

    assert.ok(exam.sprechen.teil1.keywordCards.length >= 4);
    assert.equal(exam.sprechen.teil2.guidingPoints.length, 4);
    assert.ok(exam.sprechen.teil3.sampleDialogue.length >= 2);

    // Perfect score = 60/60
    const answers: Record<number, string> = {};
    exam.hoeren.teil1.items.forEach((i) => (answers[i.number] = i.correctKey));
    exam.hoeren.teil2.items.forEach((i) => (answers[i.number] = i.correctKey));
    exam.hoeren.teil3.items.forEach((i) => (answers[i.number] = i.correctKey));
    exam.lesen.teil1.items.forEach((i) => (answers[i.number] = i.correctKey));
    exam.lesen.teil2.items.forEach((i) => (answers[i.number] = i.correctKey));
    exam.lesen.teil3.situations.forEach((s) => (answers[s.number] = s.correctKey));

    const formAnswers: Record<number, string> = {};
    exam.schreiben.teil1.gaps.forEach((g) => {
      formAnswers[g.number] = g.displayAnswer;
      assert.equal(isFormGapAnswerCorrect(g, g.displayAnswer), true);
    });

    const perfect = scoreTelcA2Exam(exam, answers, formAnswers, 10, 15);
    assert.equal(perfect.totalPoints, 60);
    assert.equal(perfect.percentage, 100);
    assert.equal(perfect.passed, true);
    assert.equal(perfect.gradeDe, 'Sehr gut');

    // Boundary 36 passed vs 35 failed
    const passBoundary = scoreTelcA2Exam(exam, answers, {}, 0, 6); // 30 + 6 = 36
    assert.equal(passBoundary.totalPoints, 36);
    assert.equal(passBoundary.passed, true);

    const failBoundary = scoreTelcA2Exam(exam, answers, {}, 0, 5); // 30 + 5 = 35
    assert.equal(failBoundary.totalPoints, 35);
    assert.equal(failBoundary.passed, false);
  }
});

test('TELC A1 (Start Deutsch 1): 27 official exams (Nr. 1 from uploaded JSON + 26 more) with exact structure and 60-point scoring', () => {
  assert.equal(TELC_A1_OFFICIAL_EXAMS.length, 27);
  assert.equal(getTelcJuniorExamsByLevel('A1').length, 27);

  // Verify Nr. 1 preserves uploaded JSON content verbatim
  const a1Uploaded = TELC_A1_OFFICIAL_EXAMS[0];
  assert.equal(a1Uploaded.id, 'telc-a1-modelltest-1');
  assert.equal(a1Uploaded.sourceBadge, 'Offizielles JSON-Paket');
  assert.ok(a1Uploaded.lesen.teil1.texts[0].body.includes('Lukas'));
  assert.ok(a1Uploaded.schreiben.teil1.contextText.includes('Youssef Benali'));

  const seenIds = new Set<string>();
  const seenThemes = new Set<string>();
  for (let idx = 0; idx < TELC_A1_OFFICIAL_EXAMS.length; idx++) {
    const exam = TELC_A1_OFFICIAL_EXAMS[idx];
    assert.equal(exam.level, 'A1');
    assert.equal(exam.examNumber, idx + 1);
    assert.equal(exam.isFreeForGuests, idx === 0);
    assert.ok(!seenIds.has(exam.id), `Duplicate A1 ID: ${exam.id}`);
    seenIds.add(exam.id);
    assert.ok(!seenThemes.has(exam.themeDe), `Duplicate A1 theme: ${exam.themeDe}`);
    seenThemes.add(exam.themeDe);

    assert.equal(exam.hoeren.teil1.items.length, 6);
    assert.equal(exam.hoeren.teil2.items.length, 4);
    assert.equal(exam.hoeren.teil3.items.length, 5);

    assert.equal(exam.lesen.teil1.texts.length, 2);
    assert.equal(exam.lesen.teil1.items.length, 5);
    assert.equal(exam.lesen.teil2.items.length, 5);
    assert.equal(exam.lesen.teil3.items.length, 5);

    assert.equal(exam.schreiben.teil1.gaps.length, 5);
    assert.equal(exam.schreiben.teil2.leitpunkte.length, 3);
    assert.ok(exam.schreiben.teil2.modelSolution.length >= 60);

    assert.ok(exam.sprechen.teil1.keywords.length >= 5);
    assert.ok(exam.sprechen.teil2.wordCards.length >= 4);
    assert.ok(exam.sprechen.teil3.pictureCards.length >= 4);

    // Perfect score = 60/60
    const answers: Record<number, string> = {};
    exam.hoeren.teil1.items.forEach((i) => (answers[i.number] = i.correctKey));
    exam.hoeren.teil2.items.forEach((i) => (answers[i.number] = i.correctKey));
    exam.hoeren.teil3.items.forEach((i) => (answers[i.number] = i.correctKey));
    exam.lesen.teil1.items.forEach((i) => (answers[i.number] = i.correctKey));
    exam.lesen.teil2.items.forEach((i) => (answers[i.number] = i.correctKey));
    exam.lesen.teil3.items.forEach((i) => (answers[i.number] = i.correctKey));

    const formAnswers: Record<number, string> = {};
    exam.schreiben.teil1.gaps.forEach((g) => {
      formAnswers[g.number] = g.displayAnswer;
      assert.equal(isFormGapAnswerCorrect(g, g.displayAnswer), true);
    });

    const perfect = scoreTelcA1Exam(exam, answers, formAnswers, 10, 15);
    assert.equal(perfect.totalPoints, 60);
    assert.equal(perfect.percentage, 100);
    assert.equal(perfect.passed, true);
    assert.equal(perfect.gradeDe, 'Sehr gut');
  }
});

test('Guest access guard: Exam Nr. 1 is free, Nr. 2-27 require approval/admin; ExamCenter adapter exposes all 81', () => {
  assert.equal(isTelcJuniorExamUnlocked(1, false, false), true);
  for (let n = 2; n <= 27; n++) {
    assert.equal(isTelcJuniorExamUnlocked(n, false, false), false);
    assert.equal(isTelcJuniorExamUnlocked(n, true, false), true);
    assert.equal(isTelcJuniorExamUnlocked(n, false, true), true);
  }

  // Writing draft evaluation
  const emptyEval = evaluateTelcWritingDraft('', 30, 10, 3);
  assert.equal(emptyEval.wordCount, 0);
  assert.equal(emptyEval.estimatedPoints, 0);

  const solidEval = evaluateTelcWritingDraft(
    'Hallo Anna, vielen Dank für deine Einladung zur Geburtstagsparty am Samstagabend! Ich komme sehr gerne um 19 Uhr vorbei und bringe einen selbstgemachten Schokoladenkuchen mit. Viele Grüße, Samir',
    30,
    10,
    3
  );
  assert.ok(solidEval.meetsLength === false || solidEval.wordCount >= 25);
  assert.ok(solidEval.estimatedPoints >= 7);

  // ExamCenter adapter exposes 81 simulations (27 A1, 27 A2, 27 B1)
  assert.equal(TELC_A1_A2_B1_EXAM_CENTER_SIMULATIONS.length, 81);
  assert.equal(TELC_A1_A2_B1_EXAM_CENTER_SIMULATIONS.filter((e) => e.level === 'A1').length, 27);
  assert.equal(TELC_A1_A2_B1_EXAM_CENTER_SIMULATIONS.filter((e) => e.level === 'A2').length, 27);
  assert.equal(TELC_A1_A2_B1_EXAM_CENTER_SIMULATIONS.filter((e) => e.level === 'B1').length, 27);
});
