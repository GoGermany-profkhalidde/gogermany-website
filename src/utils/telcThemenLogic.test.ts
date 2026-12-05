import assert from 'node:assert/strict';
import test from 'node:test';
import {
  evaluateTelcThemenWritingDraft,
  getTelcThemenByLevel,
  mergeTelcThemenProgress,
  pickRandomTelcThema,
  TELC_THEMEN_CATALOG,
} from './telcThemenLogic';

test('TELC Themen catalog preserves every B1, B2, and C1_Hochschule topic verbatim', () => {
  const b1All = getTelcThemenByLevel('B1');
  const b1Sprechen = getTelcThemenByLevel('B1', 'sprechen');
  const b1Schreiben = getTelcThemenByLevel('B1', 'schreiben');
  assert.equal(b1Sprechen.length, 3);
  assert.equal(b1Schreiben.length, 3);
  assert.equal(b1All.length, 6);
  assert.equal(b1Sprechen[0].id, 'b1_01');
  assert.equal(b1Sprechen[0].title, 'Umweltschutz im Alltag');
  assert.equal(b1Sprechen[0].points.length, 3);

  const b2Sprechen = getTelcThemenByLevel('B2', 'sprechen');
  const b2Schreiben = getTelcThemenByLevel('B2', 'schreiben');
  assert.equal(b2Sprechen.length, 7); // 4 Präsentation + 3 Diskussion
  assert.equal(b2Schreiben.length, 2);
  assert.equal(
    b2Sprechen.find((t) => t.id === 'b2_01')?.title,
    'Homeoffice vs. Arbeit im Büro'
  );
  assert.equal(b2Sprechen.find((t) => t.id === 'b2_01')?.points.length, 3);

  const c1Sprechen = getTelcThemenByLevel('C1_Hochschule', 'sprechen');
  const c1Schreiben = getTelcThemenByLevel('C1_Hochschule', 'schreiben');
  assert.equal(c1Sprechen.length, 3);
  assert.equal(c1Schreiben.length, 3);
  assert.equal(c1Sprechen[0].id, 'c1_01');
  assert.equal(
    c1Sprechen[0].title,
    'Künstliche Intelligenz in der Bildung und Arbeitswelt'
  );
  assert.equal(c1Sprechen[0].points.length, 3);
  assert.equal(
    c1Schreiben[0].title,
    'Sollten Studiengebühren wieder eingeführt werden?'
  );

  assert.equal(TELC_THEMEN_CATALOG.length, 21);
});

test('writing evaluator enforces level-specific word counts and rubric checks', () => {
  const b1Email = getTelcThemenByLevel('B1', 'schreiben')[0];
  const emptyRes = evaluateTelcThemenWritingDraft(b1Email, '');
  assert.equal(emptyRes.passed, false);
  assert.equal(emptyRes.score, 0);

  const goodB1Draft = `Sehr geehrte Damen und Herren,

ich schreibe Ihnen, weil ich mit dem letzten Sprachkurs leider nicht zufrieden war. Obwohl im Prospekt kleine Gruppen versprochen wurden, waren wir fast zwanzig Teilnehmende im Raum. Außerdem fehlte das versprochene Lehrbuch in der ersten Woche komplett, weshalb wir wertvolle Zeit verloren haben.

Ich bitte Sie deshalb um eine teilweise Rückerstattung der Kursgebühr und eine schriftliche Rückmeldung bis Ende der Woche. Ich habe mich sehr auf diesen Kurs gefreut und hoffe auf eine faire Lösung für alle Beteiligten.

Mit freundlichen Grüßen
Nadia Benali`;

  const b1Pass = evaluateTelcThemenWritingDraft(b1Email, goodB1Draft);
  assert.equal(b1Pass.minWords, 80);
  assert.equal(b1Pass.passed, true);
  assert.ok(b1Pass.score >= 30);

  const c1Essay = getTelcThemenByLevel('C1_Hochschule', 'schreiben')[0];
  const c1Short = evaluateTelcThemenWritingDraft(c1Essay, goodB1Draft);
  assert.equal(c1Short.minWords, 350);
  assert.equal(c1Short.passed, false);
});

test('progress merge and random picker work deterministically', () => {
  const first = mergeTelcThemenProgress({}, 'b2_01', {
    completed: true,
    notes: 'Pro: Flexibilität',
  });
  assert.equal(first.b2_01.completed, true);
  assert.equal(first.b2_01.notes, 'Pro: Flexibilität');

  const second = mergeTelcThemenProgress(first, 'c1_schreiben_01', {
    completed: true,
    score: 38,
    maxScore: 45,
  });
  assert.equal(second.c1_schreiben_01.bestScore, 38);

  const picked = pickRandomTelcThema('C1_Hochschule', 'sprechen', 'c1_01');
  assert.ok(picked);
  assert.notEqual(picked?.id, 'c1_01');
});
