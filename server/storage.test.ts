import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { FolderStorage, sanitizeVocabMasteryMap } from './storage.ts';

const tmpBase = fs.mkdtempSync(path.join(os.tmpdir(), 'gogermany-storage-test-'));
const storage = new FolderStorage(tmpBase);

after(() => {
  fs.rmSync(tmpBase, { recursive: true, force: true });
});

test('sanitizeVocabMasteryMap strips prototype-pollution keys and invalid statuses', () => {
  const cleaned = sanitizeVocabMasteryMap({
    '__proto__': { status: 'mastered', reviewCount: 5 },
    constructor: { status: 'mastered', reviewCount: 5 },
    'b1-w-1': { status: 'mastered', reviewCount: 3, lastReviewedAt: '2026-01-01T00:00:00Z' },
    'b1-w-bad': { status: 'hacked', reviewCount: 1 },
  });

  assert.equal(Object.prototype.hasOwnProperty.call(cleaned, '__proto__'), false);
  assert.equal(Object.prototype.hasOwnProperty.call(cleaned, 'constructor'), false);
  assert.equal(cleaned['b1-w-bad'], undefined);
  assert.equal(cleaned['b1-w-1']?.status, 'mastered');
  assert.equal(cleaned['b1-w-1']?.reviewCount, 3);
});

test('FolderStorage persists B1/B2 student progress, assignments, and evaluations', () => {
  const created = storage.createStudent({
    fullName: 'Amina Test',
    email: 'amina@example.com',
    passwordHash: 'hash_placeholder',
    targetLevel: 'B1',
  });

  assert.equal(created.preferredProvider, 'telc');
  assert.equal(created.uiLanguage, 'de');

  const updated = storage.updateOwnProgress(created.id, {
    preferredProvider: 'goethe',
    uiLanguage: 'ar',
    vocabMastery: {
      'b1-v1': {
        wordId: 'b1-v1',
        status: 'mastered',
        reviewCount: 2,
        lastReviewedAt: new Date().toISOString(),
      },
    },
    simulationRecord: {
      id: 'sim_test_1',
      provider: 'goethe',
      level: 'B1',
      mode: 'lesen',
      modules: [
        { moduleId: 'lesen', label: 'Lesen', score: 8, maxScore: 10, percentage: 80, passed: true },
      ],
      totalPercentage: 80,
      passed: true,
      durationUsedSeconds: 300,
      completedAt: new Date().toISOString(),
    },
  });

  assert.equal(updated?.preferredProvider, 'goethe');
  assert.equal(updated?.uiLanguage, 'ar');
  assert.equal(updated?.vocabMastery?.['b1-v1']?.status, 'mastered');
  assert.equal(updated?.simulationHistory?.length, 1);

  const withAssignment = storage.assignTaskToStudent(created.id, {
    title: 'Goethe B1 Schreiben üben',
    level: 'B1',
    provider: 'goethe',
    module: 'schreiben',
    instructions: 'Mindestens 80 Wörter schreiben.',
  });

  assert.equal(withAssignment?.assignments?.length, 1);
  const asgId = withAssignment!.assignments![0].id;

  const afterStatus = storage.updateOwnProgress(created.id, {
    assignmentStatus: { id: asgId, status: 'completed' },
  });
  assert.equal(afterStatus?.assignments?.[0]?.status, 'completed');

  const afterDelete = storage.deleteStudentAssignment(created.id, asgId);
  assert.equal(afterDelete?.assignments?.length, 0);
});

test('FolderStorage manages custom lessons with published/draft filtering', () => {
  const pub = storage.upsertCustomLesson({
    level: 'B2',
    providers: ['telc', 'oesd'],
    module: 'lesen',
    title: 'Homeoffice in Deutschland',
    subtitle: 'Sachtext',
    bodyText: 'Immer mehr Unternehmen ermöglichen mobiles Arbeiten.',
    durationMinutes: 20,
    published: true,
    questions: [
      {
        number: 1,
        prompt: 'Worum geht es?',
        options: [
          { key: 'a', text: 'Mobiles Arbeiten' },
          { key: 'b', text: 'Sport' },
          { key: 'c', text: 'Urlaub' },
        ],
        correct: 'a',
        explanation: 'Steht im ersten Satz.',
      },
    ],
  });

  const draft = storage.upsertCustomLesson({
    level: 'B1',
    providers: ['goethe'],
    module: 'hoeren',
    title: 'Entwurf Hörtext',
    subtitle: 'Noch nicht fertig',
    bodyText: 'Transkript',
    durationMinutes: 15,
    published: false,
    questions: [],
  });

  assert.equal(storage.listCustomLessons(false).length, 2);
  assert.equal(storage.listCustomLessons(true).length, 1);
  assert.equal(storage.listCustomLessons(true)[0].id, pub.id);

  assert.equal(storage.deleteCustomLesson(draft.id), true);
  assert.equal(storage.listCustomLessons(false).length, 1);
});

test('FolderStorage validates audio uploads (MIME, empty, size, traversal) and retrieves/deletes cleanly', () => {
  assert.throws(
    () =>
      storage.saveUploadedAudio({
        title: 'Bad MIME',
        originalName: 'evil.exe',
        level: 'B1',
        mimeType: 'application/octet-stream',
        dataBase64: Buffer.from('hello').toString('base64'),
      }),
    /UNSUPPORTED_AUDIO_MIME/
  );

  assert.throws(
    () =>
      storage.saveUploadedAudio({
        title: 'Empty',
        originalName: 'empty.mp3',
        level: 'B1',
        mimeType: 'audio/mpeg',
        dataBase64: '',
      }),
    /EMPTY_AUDIO/
  );

  const sampleMp3 = Buffer.from('ID3-fake-mp3-bytes-for-test');
  const saved = storage.saveUploadedAudio({
    title: 'B1 Durchsage Bahnhof',
    originalName: '../../weird path/bahnhof.mp3',
    level: 'B1',
    mimeType: 'audio/mpeg',
    dataBase64: sampleMp3.toString('base64'),
  });

  assert.match(saved.id, /^aud_/);
  assert.equal(saved.url, `/api/audio/${saved.id}`);
  assert.equal(saved.originalName, 'bahnhof.mp3');

  const fetched = storage.getUploadedAudioFile(saved.id);
  assert.ok(fetched);
  assert.equal(fs.readFileSync(fetched.filePath).toString(), sampleMp3.toString());

  // Path traversal attempt via ID must return null
  assert.equal(storage.getUploadedAudioFile('../admin'), null);

  assert.equal(storage.deleteUploadedAudio(saved.id), true);
  assert.equal(storage.getUploadedAudioFile(saved.id), null);
});
