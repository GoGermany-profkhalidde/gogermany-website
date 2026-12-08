import assert from 'node:assert/strict';
import test from 'node:test';
import {
  detectGermanGrammarRule,
  findBestEvidenceSentence,
  findGapEvidenceSentence,
  resolveExamTaskFeedback,
  splitIntoGermanSentences,
  splitTextByEvidenceAnchors,
} from './examEvidenceEngine';

test('splitIntoGermanSentences preserves German abbreviations like z. B. and ordinals', () => {
  const text =
    'Viele Studierende arbeiten z. B. im Café. Am 15. Mai beginnt der neue Kurs! Haben Sie noch Fragen?';
  const sentences = splitIntoGermanSentences(text);
  assert.equal(sentences.length, 3);
  assert.equal(sentences[0], 'Viele Studierende arbeiten z. B. im Café.');
  assert.equal(sentences[1], 'Am 15. Mai beginnt der neue Kurs!');
  assert.equal(sentences[2], 'Haben Sie noch Fragen?');
});

test('findBestEvidenceSentence selects exact authored quote first and falls back to token overlap', () => {
  const article =
    'In Berlin nutzen immer mehr Pendler das Fahrrad. Seit 2024 wurden über 120 Kilometer neue Radwege gebaut. Außerdem bietet die Stadt günstige Leihräder für Berufstätige an.';

  const authored = findBestEvidenceSentence(article, {
    authoredEvidenceQuote: 'über 120 Kilometer neue Radwege gebaut',
    promptText: 'Was gilt für Berlin?',
  });
  assert.equal(authored, 'über 120 Kilometer neue Radwege gebaut');

  const inferred = findBestEvidenceSentence(article, {
    promptText: 'Was bietet die Stadt speziell für Berufstätige?',
    correctAnswerText: 'günstige Leihräder',
  });
  assert.equal(
    inferred,
    'Außerdem bietet die Stadt günstige Leihräder für Berufstätige an.'
  );
});

test('findGapEvidenceSentence locates Sprachbausteine gap sentence for [21] and (31)', () => {
  const cloze =
    'Sehr geehrte Damen und Herren,\nich interessiere mich sehr [21] Ihren Deutschkurs. Außerdem möchte ich wissen, [22] noch Plätze frei sind.';
  const s21 = findGapEvidenceSentence(cloze, 21);
  assert.equal(s21, 'ich interessiere mich sehr [21] Ihren Deutschkurs.');

  const s22 = findGapEvidenceSentence(cloze, 22);
  assert.equal(s22, 'Außerdem möchte ich wissen, [22] noch Plätze frei sind.');
});

test('splitTextByEvidenceAnchors preserves every character and separates non-overlapping highlights', () => {
  const text =
    'Der Kurs startet am Montag. Die Teilnahme kostet 90 Euro. Eine Anmeldung ist online möglich.';
  const segments = splitTextByEvidenceAnchors(text, [
    {
      taskNumber: 6,
      badgeLabel: 'Aufgabe 6',
      quote: 'Die Teilnahme kostet 90 Euro.',
      anchorId: 'ev-6',
      isCorrect: true,
    },
    {
      taskNumber: 7,
      badgeLabel: 'Aufgabe 7',
      quote: 'Eine Anmeldung ist online möglich.',
      anchorId: 'ev-7',
      isCorrect: false,
    },
  ]);

  // Rejoined text must match original character-for-character
  const rejoined = segments.map((s) => s.text).join('');
  assert.equal(rejoined, text);

  const evidenceSegs = segments.filter((s) => s.type === 'evidence');
  assert.equal(evidenceSegs.length, 2);
  assert.equal(evidenceSegs[0].anchor?.taskNumber, 6);
  assert.equal(evidenceSegs[1].anchor?.taskNumber, 7);
});

test('detectGermanGrammarRule recognizes subjunctions, Konjunktiv II, Genitive prepositions, and Pronominaladverbien', () => {
  const rObwohl = detectGermanGrammarRule('obwohl');
  assert.match(rObwohl.ruleDe, /Nebensatzkonjunktion/i);
  assert.ok(rObwohl.ruleAr.length > 5);

  const rWegen = detectGermanGrammarRule('wegen');
  assert.match(rWegen.ruleDe, /Genitiv/i);

  const rDafuer = detectGermanGrammarRule('dafür');
  assert.match(rDafuer.ruleDe, /Pronominaladverb/i);

  const rWuerde = detectGermanGrammarRule('würde');
  assert.match(rWuerde.ruleDe, /Konjunktiv II/i);
});

test('resolveExamTaskFeedback synthesizes bilingual DE + AR explanations and evidence quote when missing', () => {
  const fb = resolveExamTaskFeedback({
    kind: 'hoeren',
    taskNumber: 41,
    correctAnswerLabel: 'Falsch (−)',
    isTrueFalse: true,
    expectedBoolean: false,
    promptText: 'Der Zug nach München fährt heute von Gleis 4 ab.',
    sourceText:
      'Achtung am Bahnsteig: Der ICE nach München fährt heute nicht von Gleis 4, sondern ausnahmsweise von Gleis 9 ab. Bitte beachten Sie die geänderte Wagenreihung.',
  });

  assert.equal(fb.badgeLabel, 'Aufgabe 41');
  assert.equal(fb.anchorId, 'evidence-task-41');
  assert.ok(fb.evidenceQuote?.includes('Gleis 9'));
  assert.match(fb.explanationDe, /Falsch/);
  assert.match(fb.explanationAr, /خطأ/);
});

test('resolveExamTaskFeedback omits anchor for Lesen Teil 3 no-match X and gives clear DE/AR reason', () => {
  const fb = resolveExamTaskFeedback({
    kind: 'lesen-3',
    taskNumber: 14,
    correctAnswerLabel: 'X – Keine Anzeige passt',
    isNoMatchX: true,
    sourceText: 'Anzeige a: Sprachkurs in Bonn.',
  });

  assert.equal(fb.anchorId, null);
  assert.equal(fb.evidenceQuote, null);
  assert.match(fb.explanationDe, /keine/i);
  assert.match(fb.explanationAr, /X/);
});

test('resolveExamTaskFeedback preserves authored DE/AR explanations while adding Sprachbausteine grammar rule', () => {
  const fb = resolveExamTaskFeedback({
    kind: 'sprachbausteine-1',
    taskNumber: 23,
    gapNumber: 23,
    correctAnswerLabel: 'B) obwohl',
    correctAnswerText: 'obwohl',
    sourceText: 'Er kam pünktlich zur Arbeit, [23] die Bahn Verspätung hatte.',
    authoredExplanationDe: 'Konzessiver Gegensatz: Er war trotz Verspätung pünktlich.',
    authoredExplanationAr: 'تعبير عن التناقض: وصل في الموعد رغم تأخر القطار.',
  });

  assert.equal(fb.explanationDe, 'Konzessiver Gegensatz: Er war trotz Verspätung pünktlich.');
  assert.equal(fb.explanationAr, 'تعبير عن التناقض: وصل في الموعد رغم تأخر القطار.');
  assert.ok(fb.grammarRuleDe);
  assert.ok(fb.grammarRuleAr);
  assert.equal(fb.evidenceQuote, 'Er kam pünktlich zur Arbeit, [23] die Bahn Verspätung hatte.');
});
