import test from 'node:test';
import assert from 'node:assert/strict';
import {
  VIP_PROF_KHALID_GREETINGS,
  VIP_PROVIDER_GUIDANCE,
  VIP_TOPICS,
} from '../data/vipExamLibrary';
import {
  buildVipWhatsAppUrl,
  canAccessVipLibrary,
  evaluateVipWritingDraft,
  resolveEffectiveVipStatus,
  sanitizeAndValidateVipRequest,
} from './vipHelpers';
import type { UserProfile } from '../types/account';
import type { VipRequestRecord } from '../types/vip';

const BASE_STUDENT: UserProfile = {
  id: 'student_123',
  fullName: 'Sara Mansouri',
  email: 'sara@example.com',
  targetLevel: 'B2',
  role: 'student',
  status: 'active',
  vipStatus: 'none',
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
};

const BASE_ADMIN: UserProfile = {
  ...BASE_STUDENT,
  id: 'admin_khalid',
  fullName: 'Prof. Khalid',
  email: 'prof.khalid.de@gmail.com',
  role: 'admin',
  firebaseRole: 'dozent',
  vipStatus: 'approved',
};

test('VIP library contains all 10 required exam topics with complete B1 & B2 content', () => {
  assert.equal(VIP_TOPICS.length, 10);
  const expectedIds = [
    'arbeit',
    'gesundheit',
    'wohnen',
    'umwelt',
    'digitalisierung',
    'bildung',
    'reisen',
    'konsum',
    'gesellschaft',
    'freizeit',
  ];
  assert.deepEqual(
    VIP_TOPICS.map((t) => t.id),
    expectedIds
  );

  for (const topic of VIP_TOPICS) {
    assert.ok(topic.titleDe.length > 5);
    assert.ok(topic.keyVocab.length >= 6);
    assert.ok(topic.providerFocusNote.telc.length > 10);
    assert.ok(topic.providerFocusNote.goethe.length > 10);
    assert.ok(topic.providerFocusNote.oesd.length > 10);

    for (const lvl of ['B1', 'B2'] as const) {
      const content = topic.levels[lvl];
      assert.ok(content.readingPassage.length >= 250, `${topic.id} ${lvl} reading passage too short`);
      assert.ok(content.readingQuestions.length >= 2, `${topic.id} ${lvl} missing reading questions`);
      for (const q of content.readingQuestions) {
        assert.equal(q.options.length, 3);
        assert.ok(q.correctIndex >= 0 && q.correctIndex <= 2);
        assert.ok(q.explanation.length >= 15);
      }

      assert.ok(content.sprachbausteine.length >= 3, `${topic.id} ${lvl} missing Sprachbausteine`);
      for (const s of content.sprachbausteine) {
        assert.equal(s.options.length, 3);
        assert.ok(s.correctIndex >= 0 && s.correctIndex <= 2);
        assert.ok(s.explanation.length >= 15);
      }

      assert.ok(content.writing.points.length >= 4);
      assert.ok(content.writing.modelSolution.length >= 150);
      assert.ok(content.writing.redemittel.length >= 4);

      assert.ok(content.speaking.teil1.samplePresentation.length >= 100);
      assert.ok(content.speaking.teil2.proArguments.length >= 2);
      assert.ok(content.speaking.teil2.contraArguments.length >= 2);
      assert.ok(content.speaking.teil3.dialogueTemplate.length >= 3);

      assert.ok(content.listening.transcript.length >= 150);
      assert.ok(content.listening.questions.length >= 2);
      for (const hq of content.listening.questions) {
        assert.equal(hq.options.length, 3);
        assert.ok(hq.correctIndex >= 0 && hq.correctIndex <= 2);
        assert.ok(hq.explanation.length >= 15);
      }
    }
  }
});

test('Provider guidance and multilingual Prof. Khalid greetings exist for all options', () => {
  assert.ok(VIP_PROVIDER_GUIDANCE.telc.b2FormatName.includes('telc'));
  assert.ok(VIP_PROVIDER_GUIDANCE.goethe.b2FormatName.includes('Goethe'));
  assert.ok(VIP_PROVIDER_GUIDANCE.oesd.b2FormatName.includes('ÖSD'));

  assert.equal(VIP_PROF_KHALID_GREETINGS.de.dir, 'ltr');
  assert.equal(VIP_PROF_KHALID_GREETINGS.ar.dir, 'rtl');
  assert.equal(VIP_PROF_KHALID_GREETINGS.fr.dir, 'ltr');
});

test('VIP access gating blocks guests and unapproved users, unlocks for Admin and approved VIPs', () => {
  assert.equal(canAccessVipLibrary(null, []), false);
  assert.equal(canAccessVipLibrary(BASE_STUDENT, []), false);
  assert.equal(resolveEffectiveVipStatus(BASE_STUDENT, []), 'none');

  assert.equal(canAccessVipLibrary(BASE_ADMIN, []), true);
  assert.equal(resolveEffectiveVipStatus(BASE_ADMIN, []), 'approved');

  const approvedUser: UserProfile = { ...BASE_STUDENT, vipStatus: 'approved' };
  assert.equal(canAccessVipLibrary(approvedUser, []), true);

  const pendingReq: VipRequestRecord = {
    id: 'req_1',
    uid: BASE_STUDENT.id,
    fullName: BASE_STUDENT.fullName,
    email: BASE_STUDENT.email,
    whatsapp: '+49 176 1234567',
    targetLevel: 'B2',
    targetProvider: 'telc',
    plannedExamDate: '2026-09-15',
    message: 'Ich möchte B2 bestehen.',
    status: 'pending',
    adminNote: '',
    createdAt: '2026-05-01T10:00:00.000Z',
    updatedAt: '2026-05-01T10:00:00.000Z',
  };
  assert.equal(canAccessVipLibrary(BASE_STUDENT, [pendingReq]), false);
  assert.equal(resolveEffectiveVipStatus(BASE_STUDENT, [pendingReq]), 'pending');

  const approvedReq: VipRequestRecord = { ...pendingReq, status: 'approved' };
  assert.equal(canAccessVipLibrary(BASE_STUDENT, [approvedReq]), true);
  assert.equal(resolveEffectiveVipStatus(BASE_STUDENT, [approvedReq]), 'approved');
});

test('VIP request validation rejects invalid inputs and sanitizes valid inputs', () => {
  const invalidEmail = sanitizeAndValidateVipRequest({
    fullName: 'Ali',
    email: 'invalid-email',
    whatsapp: '+49176123456',
    targetLevel: 'B2',
    targetProvider: 'telc',
    plannedExamDate: '2026-10-01',
    message: 'Hilfe für B2.',
  });
  assert.equal(invalidEmail.ok, false);

  const shortPhone = sanitizeAndValidateVipRequest({
    fullName: 'Ali Ben',
    email: 'ali@example.com',
    whatsapp: '123',
    targetLevel: 'B1',
    targetProvider: 'goethe',
    plannedExamDate: '',
    message: 'Bitte Beratung.',
  });
  assert.equal(shortPhone.ok, false);

  const valid = sanitizeAndValidateVipRequest({
    uid: 'user_abc',
    fullName: '  Amina   Tazi  ',
    email: '  AMINA@Example.com ',
    whatsapp: ' +49 176 98765432 ',
    targetLevel: 'B1+B2',
    targetProvider: 'oesd',
    plannedExamDate: '2026-11-20',
    message: '  Ich bereite mich auf ÖSD B2 vor und brauche Korrektur. ',
  });
  assert.equal(valid.ok, true);
  assert.equal(valid.value?.fullName, 'Amina Tazi');
  assert.equal(valid.value?.email, 'amina@example.com');
  assert.equal(valid.value?.uid, 'user_abc');
});

test('VIP writing evaluator scores model solutions highly and penalizes empty/short drafts', () => {
  const arbeitB2Task = VIP_TOPICS[0].levels.B2.writing;
  const modelEval = evaluateVipWritingDraft(arbeitB2Task.modelSolution, arbeitB2Task, 'B2');
  assert.ok(modelEval.score >= 80, `Expected model solution score >= 80, got ${modelEval.score}`);
  assert.equal(modelEval.hasSalutation, true);
  assert.equal(modelEval.hasClosing, true);
  assert.equal(modelEval.gradeLabel, 'Sehr stark (Prüfungsreif)');

  const weakEval = evaluateVipWritingDraft('Hallo, der Kurs war schlecht.', arbeitB2Task, 'B2');
  assert.ok(weakEval.score < 50, `Expected weak draft score < 50, got ${weakEval.score}`);
  assert.equal(weakEval.wordCountOk, false);
});

test('WhatsApp URL builder strips non-digits and encodes German greeting', () => {
  const url = buildVipWhatsAppUrl({
    whatsapp: '+49 (176) 555-0199',
    fullName: 'Karim',
    targetLevel: 'B2',
    targetProvider: 'oesd',
  });
  assert.ok(url.startsWith('https://wa.me/491765550199?text='));
  assert.ok(decodeURIComponent(url).includes('Prof. Khalid'));
  assert.ok(decodeURIComponent(url).includes('ÖSD'));
});
