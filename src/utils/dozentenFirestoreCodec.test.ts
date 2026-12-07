import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  decodeFirestoreSafeValue,
  encodeFirestoreSafeValue,
  hasNestedArray,
} from './dozentenFirestoreCodec';
import { sanitizeDozentenLesson } from './dozentenStudioLogic';

describe('dozentenFirestoreCodec', () => {
  it('eliminates nested arrays in DozentenStudioLesson lessonPart.tables[].rows and round-trips losslessly', () => {
    const samplePayload = {
      title: 'Modalverben im Präsens – Niveau A2',
      topic: 'Modalverben',
      level: 'A2',
      lessonPart: {
        introDe: 'Modalverben stehen auf Position 2.',
        introSupport: undefined,
        learningGoals: ['Satzklammer sicher anwenden'],
        tables: [
          {
            title: 'Satzbau-Tabelle',
            headers: ['Position 1', 'Verb 1 (Pos. 2)', 'Mittelfeld', 'Satzende'],
            rows: [
              ['Ich', 'muss', 'heute lange', 'arbeiten.'],
              ['Wir', 'können', 'morgen früh', 'kommen.'],
            ],
          },
          {
            title: 'Konjugation',
            headers: ['Pronomen', 'müssen', 'können'],
            rows: [
              ['ich', 'muss', 'kann'],
              ['du', 'musst', 'kannst'],
            ],
          },
        ],
        rules: [
          {
            stepNumber: 1,
            title: 'Satzklammer',
            explanationDe: 'Das Modalverb steht konjugiert auf Position 2.',
            explanationSupport: undefined,
            signalWords: ['müssen', 'können'],
          },
        ],
        merksaetze: ['Infinitiv immer am Satzende!'],
        typicalMistakes: [],
        examples: [{ german: 'Ich [[muss]] heute [[arbeiten]].', grammarNote: 'Satzklammer' }],
      },
      sheets: [
        {
          sheetNumber: 1,
          totalSheets: 1,
          subtopic: 'Grundlagen',
          title: 'Übung 1',
          rangeLabel: 'Aufgaben 01 – 02',
          instruction: 'Ergänzen Sie die Modalverben.',
          wordBank: ['kann (1×)', 'muss (1×)'],
          questions: [
            { num: '01', text: 'Ich ______________ heute lernen.', answer: 'muss' },
            { num: '02', text: 'Er ______________ gut schwimmen.', answer: 'kann' },
          ],
        },
      ],
    };

    assert.equal(hasNestedArray(samplePayload), true);

    const encoded = encodeFirestoreSafeValue(samplePayload);

    // Must contain ZERO nested arrays anywhere in the encoded Firestore payload
    assert.equal(hasNestedArray(encoded), false);

    // Undefined properties must be stripped
    assert.equal('introSupport' in encoded.lessonPart, false);
    assert.equal('explanationSupport' in encoded.lessonPart.rules[0], false);

    // Decoding must restore the exact string[][] table rows losslessly
    const decoded = decodeFirestoreSafeValue(encoded);
    assert.deepEqual(decoded.lessonPart.tables[0].rows, [
      ['Ich', 'muss', 'heute lange', 'arbeiten.'],
      ['Wir', 'können', 'morgen früh', 'kommen.'],
    ]);
    assert.deepEqual(decoded.lessonPart.tables[1].rows, [
      ['ich', 'muss', 'kann'],
      ['du', 'musst', 'kannst'],
    ]);
    assert.deepEqual(decoded.sheets, samplePayload.sheets);

    // Round-trip through sanitizeDozentenLesson preserves all tables and rows
    const sanitized = sanitizeDozentenLesson(decoded as unknown as Record<string, unknown>, {
      topic: 'Modalverben',
      categoryLabel: 'Grammatik',
      level: 'A2',
      supportLang: 'de',
      includeLesson: true,
      includeExercises: true,
      includeSolutions: true,
      exerciseCount: 25,
      exerciseTypes: ['lueckentext'],
    });
    assert.equal(sanitized.lessonPart?.tables.length, 2);
    assert.deepEqual(sanitized.lessonPart?.tables[0].rows, [
      ['Ich', 'muss', 'heute lange', 'arbeiten.'],
      ['Wir', 'können', 'morgen früh', 'kommen.'],
    ]);
  });

  it('handles deeply nested 3D arrays and strips undefined array items', () => {
    const deep = {
      matrix: [
        [
          ['a', undefined, 'b'],
          ['c', 'd'],
        ],
        undefined,
      ],
    };

    const encoded = encodeFirestoreSafeValue(deep);
    assert.equal(hasNestedArray(encoded), false);

    const decoded = decodeFirestoreSafeValue(encoded);
    assert.deepEqual(decoded, {
      matrix: [
        [
          ['a', 'b'],
          ['c', 'd'],
        ],
      ],
    });
  });

  it('is a lossless no-op when decoding legacy localStorage lessons with plain string[][] rows', () => {
    const legacyLocal = {
      lessonPart: {
        tables: [
          {
            title: 'Artikel',
            headers: ['Maskulin', 'Feminin'],
            rows: [['der', 'die']],
          },
        ],
      },
    };

    const decoded = decodeFirestoreSafeValue(legacyLocal);
    assert.deepEqual(decoded, legacyLocal);
  });

  it('leaves non-plain class instances (such as Date or Firestore FieldValue sentinels) untouched', () => {
    class MockFieldValue {
      readonly _methodName = 'serverTimestamp';
    }
    const sentinel = new MockFieldValue();
    const now = new Date('2026-12-07T12:00:00.000Z');

    const payload = {
      createdAt: sentinel,
      localDate: now,
      rows: [['x', 'y']],
    };

    const encoded = encodeFirestoreSafeValue(payload);
    assert.equal(hasNestedArray(encoded), false);
    assert.strictEqual(encoded.createdAt, sentinel);
    assert.strictEqual(encoded.localDate, now);
  });
});
