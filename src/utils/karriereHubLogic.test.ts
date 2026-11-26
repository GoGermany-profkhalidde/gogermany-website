import assert from 'node:assert/strict';
import test from 'node:test';
import {
  APPLICATION_CHECKLIST_ITEMS,
  BERUF_CARDS,
  BILATERAL_MOROCCO_PROGRAMS,
  DIRECT_EMPLOYERS,
  INTERVIEW_QUESTIONS,
  MOROCCO_GOLDEN_TIPS,
  OFFICIAL_ADDRESSES,
  STUDY_CHECKLIST_ITEMS,
  STUDY_ROADMAP_STEPS,
  VERIFIED_PORTALS,
  VIDEO_INTERVIEW_CHECKLIST,
} from '../data/deutschland/karriereHubData';
import {
  buildGoogleMapsSearchUrl,
  evaluateInterviewDraft,
  recommendGermanyPath,
  selectInterviewSimulationQuestions,
} from './karriereHubLogic';

test('karriereHubData contains all required bilingual items with German and Arabic text', () => {
  assert.ok(BERUF_CARDS.length >= 14, 'At least 14 occupations across 5 sectors');
  assert.equal(BILATERAL_MOROCCO_PROGRAMS.length, 4, '4 official bilateral Morocco programs');
  assert.equal(DIRECT_EMPLOYERS.length, 15, '15 verified direct employers across 4 sectors');
  assert.equal(MOROCCO_GOLDEN_TIPS.length, 5, '5 golden tips for Moroccan applicants');
  assert.ok(VERIFIED_PORTALS.length >= 22, 'All verified portals across 5 categories');
  assert.equal(OFFICIAL_ADDRESSES.length, 9, 'All 9 official addresses');
  assert.equal(INTERVIEW_QUESTIONS.length, 15, 'Exactly 15 core interview questions');
  assert.ok(STUDY_ROADMAP_STEPS.length >= 4);
  assert.ok(STUDY_CHECKLIST_ITEMS.length >= 6);
  assert.ok(APPLICATION_CHECKLIST_ITEMS.length >= 7);
  assert.ok(VIDEO_INTERVIEW_CHECKLIST.length >= 5);

  for (const item of BERUF_CARDS) {
    assert.ok(item.title.de.length > 2 && item.title.ar.length > 2);
    assert.ok(item.applyLinks.length >= 1);
  }
  for (const q of INTERVIEW_QUESTIONS) {
    assert.ok(q.questionDe.length > 5 && q.questionAr.length > 5);
    assert.ok(q.arabicExplanation.length > 10);
    assert.ok(q.vocabHelp.length >= 2);
    assert.ok(q.keywords.length >= 3);
  }
  for (const portal of VERIFIED_PORTALS) {
    assert.ok(portal.url.startsWith('https://') || portal.url.startsWith('http://'));
  }
});

test('recommendGermanyPath routes applicants accurately to Ausbildung, Duales Studium, Studienkolleg, or Direktstudium', () => {
  const ausbildung = recommendGermanyPath({
    school: 'bac',
    germanLevel: 'B1',
    goal: 'ausbildung',
  });
  assert.equal(ausbildung.pathId, 'ausbildung');
  assert.equal(ausbildung.suggestedTab, 'marokko');
  assert.equal(ausbildung.steps.length, 4);

  const dual = recommendGermanyPath({
    school: 'bac',
    germanLevel: 'C1',
    goal: 'beides',
  });
  assert.equal(dual.pathId, 'duales-studium');

  const studienkolleg = recommendGermanyPath({
    school: 'bac',
    germanLevel: 'B2',
    goal: 'studium',
  });
  assert.equal(studienkolleg.pathId, 'studienkolleg');

  const direkt = recommendGermanyPath({
    school: 'bac-plus-uni',
    germanLevel: 'C1',
    goal: 'studium',
  });
  assert.equal(direkt.pathId, 'direktstudium');
});

test('selectInterviewSimulationQuestions picks 5 unique questions matching the selected sector', () => {
  const pflegeSet = selectInterviewSimulationQuestions(INTERVIEW_QUESTIONS, 'pflege', 5, () => 0.2);
  assert.equal(pflegeSet.length, 5);
  assert.equal(new Set(pflegeSet.map((q) => q.id)).size, 5);
  for (const q of pflegeSet) {
    assert.ok(q.sectors.includes('pflege'));
  }

  const allSet = selectInterviewSimulationQuestions(INTERVIEW_QUESTIONS, 'alle', 5, () => 0.7);
  assert.equal(allSet.length, 5);
});

test('evaluateInterviewDraft detects matching keywords and scores length cleanly', () => {
  const empty = evaluateInterviewDraft('', ['Name', 'Marokko', 'Ausbildung']);
  assert.equal(empty.scorePercent, 0);
  assert.equal(empty.matchedKeywords.length, 0);
  assert.equal(empty.missingKeywords.length, 3);

  const strong = evaluateInterviewDraft(
    'Mein Name ist Sara, ich komme aus Marokko, habe mein B2-Zertifikat auf Deutsch gemacht und möchte sehr gern meine Ausbildung im Team nach meinem Praktikum starten.',
    ['Name', 'Marokko', 'Deutsch', 'B2', 'Ausbildung', 'Team', 'Praktikum']
  );
  assert.ok(strong.scorePercent >= 85, `Expected high score, got ${strong.scorePercent}`);
  assert.equal(strong.missingKeywords.length, 0);
});

test('buildGoogleMapsSearchUrl encodes official addresses safely over HTTPS', () => {
  const url = buildGoogleMapsSearchUrl('7, Zankat Madnine, B.P. 235, 10000 Rabat, Marokko');
  assert.ok(url.startsWith('https://www.google.com/maps/search/?api=1&query='));
  assert.ok(url.includes('Rabat'));
});
