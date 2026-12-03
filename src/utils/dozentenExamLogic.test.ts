import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildDeterministicExamChunkFallback,
  buildDozentenExamA4PrintHtml,
  buildExamStep1ReadingPrompt,
  buildExamStep2SprachbausteineListeningPrompt,
  buildExamStep3WritingSpeakingPrompt,
  buildListeningSpeechQueue,
  EXAM_INSTITUTES,
  extractExamAnswerKey,
  formatExamDiagnosticError,
  getExamStepDescriptor,
  getOfficialExamSpec,
  isRetryableNetworkError,
  mergeExamChunkIntoPaper,
  parseExamBackupJson,
  pickRandomExamTopic,
  sanitizeDozentenExamPaper,
  serializeExamBackupJson,
} from './dozentenExamLogic';

test('getOfficialExamSpec returns institute-specific titles and realistic totals across levels', () => {
  const telcB2 = getOfficialExamSpec('telc Deutsch', 'B2');
  assert.equal(telcB2.sprachbausteineTitle, 'Sprachbausteine');
  assert.equal(telcB2.totalPoints, 300);
  assert.equal(telcB2.passingPoints, 180);

  const goetheB1 = getOfficialExamSpec('Goethe-Zertifikat', 'B1');
  assert.equal(goetheB1.sprachbausteineTitle, 'Wortschatz & Strukturen');
  assert.ok(goetheB1.totalMinutes > 100);

  const osdC1 = getOfficialExamSpec('ÖSD', 'C1');
  assert.equal(osdC1.sprachbausteineTitle, 'Wortschatz & Strukturen');
  assert.equal(osdC1.level, 'C1');
  assert.equal(EXAM_INSTITUTES.length, 3);
});

test('pickRandomExamTopic avoids repeating current topic', () => {
  for (let i = 0; i < 15; i += 1) {
    const next = pickRandomExamTopic('Arbeit & Beruf');
    assert.notEqual(next.toLowerCase(), 'arbeit & beruf');
    assert.ok(next.length > 3);
  }
});

test('sanitizeDozentenExamPaper guarantees full 60-item structure and extracts complete answer key', () => {
  const exam = sanitizeDozentenExamPaper(
    {
      leseverstehen: {
        teil1: {
          headlines: [{ key: 'a', text: 'Neue Arbeitszeiten im Büro' }],
          texts: [{ number: 1, text: 'Kurztext eins.', correctHeadline: 'f' }],
        },
        teil2: {
          articleTitle: 'Zukunft der Arbeit',
          articleParagraphs: ['Absatz 1.', 'Absatz 2.'],
          questions: [
            {
              number: 6,
              question: 'Was betont der Artikel?',
              options: { a: 'Flexibilität', b: 'Lärm', c: 'Urlaub' },
              correctKey: 'b',
            },
          ],
        },
      },
      hoerverstehen: {
        teil1: {
          items: [
            {
              number: 41,
              label: 'Nachricht 1',
              transcript: 'GEHEIMES_TRANSKRIPT_TEIL1_TEST',
              statement: 'Die Bahn fährt pünktlich.',
              isTrue: false,
            },
          ],
        },
      },
      schreiben: {
        modelAnswer: {
          salutation: 'Sehr geehrte Frau Weber,',
          paragraphs: ['GEHEIME_MUSTERLOESUNG_SCHREIBEN_TEST'],
          closing: 'Mit freundlichen Grüßen',
        },
      },
    },
    {
      institute: 'telc Deutsch',
      level: 'B2',
      topic: 'Arbeit & Beruf',
    }
  );

  assert.equal(exam.leseverstehen.teil1.headlines.length, 10);
  assert.equal(exam.leseverstehen.teil1.texts.length, 5);
  assert.equal(exam.leseverstehen.teil2.questions.length, 5);
  assert.equal(exam.leseverstehen.teil3.ads.length, 12);
  assert.equal(exam.leseverstehen.teil3.situations.length, 10);
  assert.equal(exam.sprachbausteine.teil1.items.length, 10);
  assert.equal(exam.sprachbausteine.teil2.wordBank.length, 15);
  assert.equal(exam.sprachbausteine.teil2.items.length, 10);
  assert.equal(exam.hoerverstehen.teil1.items.length, 5);
  assert.equal(exam.hoerverstehen.teil2.statements.length, 10);
  assert.equal(exam.hoerverstehen.teil3.items.length, 5);
  assert.ok(exam.schreiben.contentPoints.length >= 4);

  const keys = extractExamAnswerKey(exam);
  assert.equal(keys.length, 60);
  assert.equal(keys[0].number, 1);
  assert.equal(keys[0].answer, 'f');
  assert.equal(keys[5].number, 6);
  assert.equal(keys[5].answer, 'b');
  assert.equal(keys[40].number, 41);
  assert.equal(keys[40].answer, 'F');
  assert.equal(keys[59].number, 60);
});

test('buildListeningSpeechQueue generates playable segments for each part and all parts', () => {
  const exam = sanitizeDozentenExamPaper(
    {},
    { institute: 'Goethe-Zertifikat', level: 'B1', topic: 'Umwelt & Klima' }
  );

  const t1 = buildListeningSpeechQueue(exam, 'teil1');
  const t2 = buildListeningSpeechQueue(exam, 'teil2');
  const t3 = buildListeningSpeechQueue(exam, 'teil3');
  const all = buildListeningSpeechQueue(exam, 'all');

  assert.equal(t1.length, 6); // intro + 5 items
  assert.ok(t2.length >= 3); // intro + dialogue lines
  assert.equal(t3.length, 6); // intro + 5 items
  assert.equal(all.length, t1.length + t2.length + t3.length);
});

test('A4 Print HTML strictly separates Student Booklet (no transcripts/solutions) from Teacher Booklet', () => {
  const exam = sanitizeDozentenExamPaper(
    {
      hoerverstehen: {
        teil1: {
          items: [
            {
              number: 41,
              label: 'Radiomeldung 1',
              transcript: 'NUR_FUER_PRUEFER_TRANSKRIPT_999',
              statement: 'Sichtbare Schüleraussage 41',
              isTrue: true,
            },
          ],
        },
      },
      schreiben: {
        modelAnswer: {
          salutation: 'Sehr geehrte Damen und Herren,',
          paragraphs: ['NUR_FUER_DOZENTEN_MUSTERBRIEF_888'],
          closing: 'Mit freundlichen Grüßen',
        },
      },
    },
    { institute: 'telc Deutsch', level: 'B2', topic: 'Digitalisierung' }
  );

  const studentHtml = buildDozentenExamA4PrintHtml(exam, 'student');
  assert.ok(studentHtml.includes('Offizieller Antwortbogen'));
  assert.ok(studentHtml.includes('Sichtbare Schüleraussage 41'));
  assert.ok(!studentHtml.includes('NUR_FUER_PRUEFER_TRANSKRIPT_999'));
  assert.ok(!studentHtml.includes('NUR_FUER_DOZENTEN_MUSTERBRIEF_888'));

  const teacherHtml = buildDozentenExamA4PrintHtml(exam, 'teacher');
  assert.ok(teacherHtml.includes('Lösungsschlüssel'));
  assert.ok(teacherHtml.includes('NUR_FUER_PRUEFER_TRANSKRIPT_999'));
  assert.ok(teacherHtml.includes('NUR_FUER_DOZENTEN_MUSTERBRIEF_888'));
});

test('JSON backup serialization and parsing round-trips saved exams accurately', () => {
  const exam = sanitizeDozentenExamPaper(
    {},
    { id: 'exam-test-1', institute: 'ÖSD', level: 'B1', topic: 'Gesundheit' }
  );
  const json = serializeExamBackupJson([exam]);
  const restored = parseExamBackupJson(json);
  assert.equal(restored.length, 1);
  assert.equal(restored[0].id, 'exam-test-1');
  assert.equal(restored[0].institute, 'ÖSD');
  assert.equal(restored[0].topic, 'Gesundheit');
});

test('mergeExamChunkIntoPaper progressively merges Step 1 -> Step 2 -> Step 3 while preserving exam ID', () => {
  const meta = { institute: 'telc Deutsch' as const, level: 'B2' as const, topic: 'Digitalisierung' };

  const afterStep1 = mergeExamChunkIntoPaper(
    null,
    1,
    {
      title: 'telc Deutsch B2 – Digitalisierung',
      leseverstehen: {
        teil1: {
          texts: [{ number: 1, text: 'Schritt-1-Text Eins.', correctHeadline: 'e' }],
        },
      },
    },
    meta
  );

  assert.equal(afterStep1.loadedParts?.part1, true);
  assert.equal(afterStep1.loadedParts?.part2, false);
  assert.equal(afterStep1.loadedParts?.part3, false);
  assert.equal(afterStep1.leseverstehen.teil1.texts[0].text, 'Schritt-1-Text Eins.');

  const afterStep2 = mergeExamChunkIntoPaper(
    afterStep1,
    2,
    {
      sprachbausteine: {
        teil1: {
          textTitle: 'E-Mail aus Schritt 2',
          items: [{ number: 21, options: { a: 'weil', b: 'obwohl', c: 'damit' }, correctKey: 'c' }],
        },
      },
      hoerverstehen: {
        teil1: {
          items: [
            {
              number: 41,
              label: 'Radiomeldung 1',
              transcript: 'Schritt-2-Hörtext',
              statement: 'Aussage 41',
              isTrue: false,
            },
          ],
        },
      },
    },
    meta
  );

  assert.equal(afterStep2.id, afterStep1.id);
  assert.equal(afterStep2.loadedParts?.part1, true);
  assert.equal(afterStep2.loadedParts?.part2, true);
  assert.equal(afterStep2.loadedParts?.part3, false);
  assert.equal(afterStep2.leseverstehen.teil1.texts[0].text, 'Schritt-1-Text Eins.');
  assert.equal(afterStep2.sprachbausteine.teil1.textTitle, 'E-Mail aus Schritt 2');
  assert.equal(afterStep2.hoerverstehen.teil1.items[0].transcript, 'Schritt-2-Hörtext');

  const afterStep3 = mergeExamChunkIntoPaper(
    afterStep2,
    3,
    {
      schreiben: {
        taskType: 'Beschwerde-E-Mail Schritt 3',
      },
      sprechen: {
        teil2: {
          thesisTitle: 'KI am Arbeitsplatz',
        },
      },
    },
    meta
  );

  assert.equal(afterStep3.id, afterStep1.id);
  assert.equal(afterStep3.loadedParts?.part1, true);
  assert.equal(afterStep3.loadedParts?.part2, true);
  assert.equal(afterStep3.loadedParts?.part3, true);
  assert.equal(afterStep3.schreiben.taskType, 'Beschwerde-E-Mail Schritt 3');
  assert.equal(afterStep3.sprechen.teil2.thesisTitle, 'KI am Arbeitsplatz');
  assert.equal(extractExamAnswerKey(afterStep3).length, 60);
});

test('isRetryableNetworkError, formatExamDiagnosticError, and deterministic chunk fallback never reference VITE_GEMINI_API_KEY', () => {
  assert.equal(
    isRetryableNetworkError(new TypeError('NetworkError when attempting to fetch resource.')),
    true
  );
  assert.equal(isRetryableNetworkError(new Error('Failed to fetch')), true);
  assert.equal(isRetryableNetworkError(null, 503), true);
  assert.equal(isRetryableNetworkError(null, 401), false);

  const missingKeyMsg = formatExamDiagnosticError({
    step: 1,
    errorCode: 'MISSING_API_KEY',
  });
  assert.ok(!missingKeyMsg.includes('VITE_GEMINI_API_KEY'));
  assert.ok(missingKeyMsg.includes('GEMINI_API_KEY'));
  assert.ok(!missingKeyMsg.includes('NetworkError'));

  const invalidKeyMsg = formatExamDiagnosticError({
    step: 1,
    errorCode: 'INVALID_API_KEY',
  });
  assert.ok(!invalidKeyMsg.includes('VITE_GEMINI_API_KEY'));
  assert.ok(invalidKeyMsg.includes('GEMINI_API_KEY'));

  const retryMsg = formatExamDiagnosticError({
    step: 2,
    retriesAttempted: 2,
  });
  assert.ok(retryMsg.includes('Schritt 2/3'));
  assert.ok(!retryMsg.includes('VITE_GEMINI_API_KEY'));

  const req = { institute: 'telc Deutsch' as const, level: 'B2' as const, title: 'Digitalisierung' };
  const c1 = buildDeterministicExamChunkFallback(req, 1);
  const c2 = buildDeterministicExamChunkFallback(req, 2);
  const c3 = buildDeterministicExamChunkFallback(req, 3);
  const p1 = mergeExamChunkIntoPaper(null, 1, c1, {
    institute: req.institute,
    level: req.level,
    topic: req.title,
  });
  const p2 = mergeExamChunkIntoPaper(p1, 2, c2, {
    institute: req.institute,
    level: req.level,
    topic: req.title,
  });
  const p3 = mergeExamChunkIntoPaper(p2, 3, c3, {
    institute: req.institute,
    level: req.level,
    topic: req.title,
  });
  assert.equal(p3.loadedParts?.part1, true);
  assert.equal(p3.loadedParts?.part2, true);
  assert.equal(p3.loadedParts?.part3, true);
  assert.equal(extractExamAnswerKey(p3).length, 60);

  const spec = getOfficialExamSpec('telc Deutsch', 'B2');
  assert.ok(buildExamStep1ReadingPrompt('telc Deutsch', 'B2', 'Arbeit', spec).includes('LESEVERSTEHEN'));
  assert.ok(
    buildExamStep2SprachbausteineListeningPrompt('telc Deutsch', 'B2', 'Arbeit', spec).includes(
      'HÖRVERSTEHEN'
    )
  );
  assert.ok(
    buildExamStep3WritingSpeakingPrompt('telc Deutsch', 'B2', 'Arbeit', spec).includes(
      'SCHRIFTLICHER AUSDRUCK'
    )
  );

  assert.ok(getExamStepDescriptor(1).label.includes('Schritt 1/3'));
  assert.ok(getExamStepDescriptor(2, 'Sprachbausteine').label.includes('Schritt 2/3'));
  assert.ok(getExamStepDescriptor(3).label.includes('Schritt 3/3'));
});

