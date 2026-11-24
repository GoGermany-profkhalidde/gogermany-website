import assert from 'node:assert/strict';
import test from 'node:test';
import {
  classifyFaqTopic,
  computePersonalizedProfileSnapshot,
  decodeFirestoreDocument,
  decodeFirestoreValue,
  detectFaqLanguage,
  formatKnowledgeBaseForPrompt,
  formatPersonalizedProfileForPrompt,
  sanitizeFaqPreview,
  validateFirebaseTokenClaims,
  type ExerciseMetadataLite,
  type ServerStudentProfileDoc,
} from './firebaseServerAuth';

const SAMPLE_EXERCISES: ExerciseMetadataLite[] = [
  { id: 'b2-lesen-1', level: 'B2', category: 'lesen-1', title: 'Lesen Teil 1: Arbeitswelt' },
  { id: 'b2-gram-1', level: 'B2', category: 'grammatik', title: 'Konjunktiv II Vertiefung' },
  { id: 'b2-schreiben-1', level: 'B2', category: 'schreiben', title: 'Beschwerdebrief B2' },
  { id: 'a1-lesen-1', level: 'A1', category: 'lesen-1', title: 'Alltag in der Stadt' },
];

test('validateFirebaseTokenClaims enforces aud, iss, exp, iat, sub, and email_verified', () => {
  const now = 1_700_000_000;
  const projectId = 'ferrous-storm-lv0ns';
  const validPayload = {
    aud: projectId,
    iss: `https://securetoken.google.com/${projectId}`,
    sub: 'uid_student_123',
    exp: now + 3600,
    iat: now - 10,
    email: 'Student@Example.com',
    email_verified: true,
    name: 'Amina Benali',
  };

  const ok = validateFirebaseTokenClaims(validPayload, projectId, now);
  assert.ok(ok);
  assert.equal(ok.uid, 'uid_student_123');
  assert.equal(ok.email, 'student@example.com');
  assert.equal(ok.isDozentEmail, false);

  // Dozent allowlist detection
  const dozent = validateFirebaseTokenClaims(
    { ...validPayload, email: 'Prof.Khalid.de@gmail.com' },
    projectId,
    now
  );
  assert.ok(dozent);
  assert.equal(dozent.isDozentEmail, true);

  // Reject unverified email, wrong project, expired token, future iat, invalid sub
  assert.equal(
    validateFirebaseTokenClaims({ ...validPayload, email_verified: false }, projectId, now),
    null
  );
  assert.equal(
    validateFirebaseTokenClaims({ ...validPayload, aud: 'other-project' }, projectId, now),
    null
  );
  assert.equal(
    validateFirebaseTokenClaims({ ...validPayload, exp: now - 1 }, projectId, now),
    null
  );
  assert.equal(
    validateFirebaseTokenClaims({ ...validPayload, iat: now + 600 }, projectId, now),
    null
  );
  assert.equal(
    validateFirebaseTokenClaims({ ...validPayload, sub: '../admin' }, projectId, now),
    null
  );
});

test('decodeFirestoreValue and decodeFirestoreDocument accurately decode nested REST API documents', () => {
  assert.equal(decodeFirestoreValue({ stringValue: 'Hallo' }), 'Hallo');
  assert.equal(decodeFirestoreValue({ integerValue: '42' }), 42);
  assert.equal(decodeFirestoreValue({ booleanValue: true }), true);
  assert.equal(decodeFirestoreValue({ nullValue: null }), null);

  const doc = decodeFirestoreDocument({
    name: 'projects/p/databases/d/documents/users/uid_1',
    fields: {
      name: { stringValue: 'Karim' },
      allowedLevels: {
        arrayValue: { values: [{ stringValue: 'A1' }, { stringValue: 'B1' }] },
      },
      progressMap: {
        mapValue: {
          fields: {
            'b2-lesen-1': {
              mapValue: {
                fields: {
                  completed: { booleanValue: true },
                  score: { integerValue: '8' },
                  maxScore: { integerValue: '10' },
                },
              },
            },
          },
        },
      },
    },
  });

  assert.ok(doc);
  assert.equal(doc.__id, 'uid_1');
  assert.equal(doc.name, 'Karim');
  assert.deepEqual(doc.allowedLevels, ['A1', 'B1']);
  assert.deepEqual(doc.progressMap, {
    'b2-lesen-1': { completed: true, score: 8, maxScore: 10 },
  });
});

test('computePersonalizedProfileSnapshot and formatPersonalizedProfileForPrompt build accurate strengths, weaknesses, and homework without hallucination', () => {
  const studentDoc: ServerStudentProfileDoc = {
    uid: 'uid_amina',
    name: 'Amina',
    email: 'amina@example.com',
    role: 'teilnehmer',
    status: 'active',
    targetLevel: 'B2',
    allowedLevels: ['A1', 'A2', 'B1', 'B2'],
    preferredProvider: 'telc',
    uiLanguage: 'de',
    progressMap: {
      'b2-lesen-1': { completed: true, score: 9, maxScore: 10, lastUpdated: '2026-05-01T10:00:00Z' },
      'b2-gram-1': { completed: true, score: 4, maxScore: 10, lastUpdated: '2026-05-02T10:00:00Z' },
    },
    vocabMastery: {
      w1: { status: 'known' },
      w2: { status: 'review' },
    },
    writingEvaluations: [
      {
        taskTitle: 'Beschwerdebrief',
        level: 'B2',
        estimatedPercentage: 78,
        strengths: ['Gute Struktur'],
        weaknesses: ['Konjunktiv II'],
      },
    ],
    speakingEvaluations: [],
    simulationHistory: [
      {
        title: 'telc B2 Modelltest 1',
        level: 'B2',
        provider: 'telc',
        percentage: 72,
        passed: true,
      },
    ],
    assignments: [
      {
        id: 'hw-1',
        title: 'B2 Beschwerde schreiben',
        level: 'B2',
        module: 'schreiben',
        dueDate: '2026-05-15',
        status: 'assigned',
      },
      {
        id: 'hw-2',
        title: 'B2 Lesen erledigt',
        level: 'B2',
        module: 'lesen',
        status: 'completed',
      },
    ],
  };

  const snapshot = computePersonalizedProfileSnapshot(studentDoc, SAMPLE_EXERCISES);
  assert.equal(snapshot.studentName, 'Amina');
  assert.equal(snapshot.level, 'B2');
  assert.equal(snapshot.completedCount, 2);
  assert.equal(snapshot.progressPercent, 67);
  assert.equal(snapshot.openLessonTitles.length, 1);
  assert.match(snapshot.openLessonTitles[0], /Beschwerdebrief B2/);
  assert.ok(snapshot.strengths.some((s) => s.includes('Lesen Teil 1')));
  assert.ok(snapshot.weaknesses.some((w) => w.includes('Grammatik')));
  assert.equal(snapshot.openAssignments.length, 1);
  assert.equal(snapshot.completedAssignmentsCount, 1);

  const prompt = formatPersonalizedProfileForPrompt(snapshot);
  assert.match(prompt, /NIEMALS ERGEBNISSE ODER FORTSCHRITTE ERFINDEN/);
  assert.match(prompt, /Name: Amina/);
  assert.match(prompt, /B2 Beschwerde schreiben/);
  assert.match(prompt, /telc B2 Modelltest 1/);
  assert.match(prompt, /B2-Anpassung/);

  const kbText = formatKnowledgeBaseForPrompt([
    {
      id: 'kb1',
      title: 'Kurszeiten Fès',
      category: 'kurse',
      level: 'ALL',
      content: 'Präsenzkurse finden nach Anmeldung in Fès statt.',
      published: true,
    },
  ]);
  assert.match(kbText, /WISSENSDATENBANK VON PROF\. KHALID/);
  assert.match(kbText, /Kurszeiten Fès/);
});

test('FAQ topic classifier, language detector, and PII scrubber work accurately', () => {
  assert.equal(classifyFaqTopic('Erkläre mir bitte den Dativ und Akkusativ'), 'grammatik');
  assert.equal(classifyFaqTopic('Erstelle meinen individuellen Lernplan und zeige meine Schwächen'), 'lernplan');
  assert.equal(classifyFaqTopic('Wie bereite ich mich auf telc B2 vor?'), 'pruefung');
  assert.equal(classifyFaqTopic('Tipps für die Ausbildung in Deutschland'), 'ausbildung');

  assert.equal(detectFaqLanguage('سلام، بغيت نتعلم الألمانية عافاك'), 'darija');
  assert.equal(detectFaqLanguage('مرحباً أريد تعلم قواعد اللغة الألمانية'), 'ar');
  assert.equal(detectFaqLanguage('Bonjour, comment apprendre la grammaire ?'), 'fr');
  assert.equal(detectFaqLanguage('Hello, please explain German cases'), 'en');
  assert.equal(detectFaqLanguage('Was ist der Unterschied zwischen als und wenn?'), 'de');

  assert.equal(
    sanitizeFaqPreview('Schreib mir an test@mail.com oder +212 607 949 632 bitte\nDanke'),
    'Schreib mir an [E-Mail] oder [Telefon] bitte Danke'
  );
});
