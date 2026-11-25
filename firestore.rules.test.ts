import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const RULES_PATH = path.resolve(process.cwd(), 'firestore.rules');
const BLUEPRINT_PATH = path.resolve(process.cwd(), 'firebase-blueprint.json');

test('firestore.rules enforces default-deny, verified email, role RBAC, admin approval gate, and validation blueprint', () => {
  const rules = fs.readFileSync(RULES_PATH, 'utf8');
  assert.match(rules, /rules_version\s*=\s*'2'/);
  assert.match(rules, /match \/\{document=\*\*\}\s*\{\s*allow read, write: if false;/);
  assert.match(rules, /request\.auth\.token\.email_verified\s*==\s*true/);
  assert.match(rules, /'prof\.khalid\.de@gmail\.com'/);
  assert.match(rules, /'khalid@example\.com'/);
  assert.match(rules, /allow get: if isSignedIn\(\) && isValidId\(uid\) && \(isOwner\(uid\) \|\| isDozent\(\)\);/);
  assert.match(rules, /allow list: if isDozent\(\);/);
  assert.match(rules, /incoming\(\)\.createdAt == request\.time/);
  assert.match(rules, /incoming\(\)\.updatedAt == request\.time/);
  assert.match(rules, /incoming\(\)\.role == existing\(\)\.role/);
  assert.match(rules, /data\.photoURL == '' \|\| data\.photoURL\.matches\('\^https:\/\/\.\*'\)/);
  // Admin approval, per-level unlock, and soft-delete/restore gate invariants
  assert.match(rules, /data\.status in \['pending', 'active', 'paused', 'rejected', 'deleted'\]/);
  assert.match(rules, /function isValidAllowedLevels\(data\)/);
  assert.match(rules, /data\.allowedLevels\.hasOnly\(\['A1', 'A2', 'B1', 'B2', 'C1', 'C2'\]\)/);
  assert.match(rules, /incoming\(\)\.role == 'teilnehmer'[\s\S]*incoming\(\)\.status == 'pending'/);
  assert.match(rules, /incoming\(\)\.role == 'dozent'[\s\S]*isDozent\(\)[\s\S]*incoming\(\)\.status == 'active'/);
  assert.match(rules, /existing\(\)\.status == 'active'/);
  assert.match(rules, /incoming\(\)\.status == 'active'/);
  assert.match(rules, /'allowLearningCenter'/);
  assert.match(rules, /'allowExamCenter'/);
  assert.match(rules, /incoming\(\)\.allowLearningCenter == false/);
  assert.match(rules, /incoming\(\)\.allowExamCenter == false/);
});

test('firebase-blueprint.json declares User entity matching /users/{uid} constraints', () => {
  const blueprint = JSON.parse(fs.readFileSync(BLUEPRINT_PATH, 'utf8')) as {
    entities: { User: { required: string[]; properties: Record<string, { maxLength?: number; enum?: string[]; type?: string }> } };
    firestore: Record<string, { schema: { $ref: string } }>;
  };

  assert.ok(blueprint.entities.User);
  assert.deepEqual(blueprint.entities.User.required, [
    'uid',
    'name',
    'email',
    'photoURL',
    'role',
    'status',
    'createdAt',
    'updatedAt',
  ]);
  assert.deepEqual(blueprint.entities.User.properties.role.enum, ['teilnehmer', 'dozent']);
  assert.deepEqual(blueprint.entities.User.properties.status.enum, [
    'pending',
    'active',
    'paused',
    'rejected',
    'deleted',
  ]);
  assert.equal(blueprint.entities.User.properties.allowedLevels.type, 'array');
  assert.equal(blueprint.entities.User.properties.allowLearningCenter.type, 'boolean');
  assert.equal(blueprint.entities.User.properties.allowExamCenter.type, 'boolean');
  assert.equal(blueprint.entities.User.properties.name.maxLength, 120);
  assert.equal(blueprint.entities.User.properties.photoURL.maxLength, 1024);
  assert.equal(blueprint.firestore['/users/{uid}'].schema.$ref, '#/entities/User');
});

test('firestore.rules and firebase-blueprint.json enforce admin-only ContactSettings on /site_settings/contact', () => {
  const rules = fs.readFileSync(RULES_PATH, 'utf8');
  assert.match(rules, /function isValidContactSettings\(data\)/);
  assert.match(rules, /match \/site_settings\/\{docId\}/);
  assert.match(rules, /allow get: if docId == 'contact';/);
  assert.match(rules, /allow list: if false;/);
  assert.match(rules, /allow create: if isDozent\(\)/);
  assert.match(rules, /allow update: if isDozent\(\)/);
  assert.match(rules, /allow delete: if false;/);

  const blueprint = JSON.parse(fs.readFileSync(BLUEPRINT_PATH, 'utf8')) as {
    entities: {
      ContactSettings?: {
        required: string[];
        properties: Record<string, { maxLength?: number }>;
      };
    };
    firestore: Record<string, { schema: { $ref: string } }>;
  };

  assert.ok(blueprint.entities.ContactSettings);
  assert.deepEqual(blueprint.entities.ContactSettings.required, [
    'name',
    'phone',
    'email',
    'whatsapp',
    'telegram',
    'instagram',
    'updatedAt',
  ]);
  assert.equal(blueprint.entities.ContactSettings.properties.name.maxLength, 100);
  assert.equal(blueprint.entities.ContactSettings.properties.phone.maxLength, 32);
  assert.equal(blueprint.entities.ContactSettings.properties.telegram.maxLength, 120);
  assert.equal(
    blueprint.firestore['/site_settings/{docId}'].schema.$ref,
    '#/entities/ContactSettings'
  );
});

test('firestore.rules and firebase-blueprint.json enforce RBAC and validation on chatbot_knowledge and chatbot_faq_logs', () => {
  const rules = fs.readFileSync(RULES_PATH, 'utf8');
  assert.match(rules, /function isValidChatbotKnowledge\(data\)/);
  assert.match(rules, /match \/chatbot_knowledge\/\{entryId\}/);
  assert.match(
    rules,
    /allow get, list: if isDozent\(\) \|\| \(isVerifiedEmail\(\) && resource\.data\.published == true\);/
  );
  assert.match(rules, /allow create: if isDozent\(\)[\s\S]*isValidChatbotKnowledge\(incoming\(\)\)/);
  assert.match(rules, /allow delete: if isDozent\(\) && isValidId\(entryId\);/);

  assert.match(rules, /function isValidChatbotFaqLog\(data\)/);
  assert.match(rules, /match \/chatbot_faq_logs\/\{logId\}/);
  assert.match(rules, /allow get, list: if isDozent\(\);/);
  assert.match(rules, /incoming\(\)\.uid == request\.auth\.uid/);
  assert.match(rules, /allow update: if false;/);
  assert.match(rules, /allow delete: if isDozent\(\) && isValidId\(logId\);/);

  const blueprint = JSON.parse(fs.readFileSync(BLUEPRINT_PATH, 'utf8')) as {
    entities: {
      ChatbotKnowledgeEntry?: { required: string[]; properties: Record<string, { maxLength?: number }> };
      ChatbotFaqLog?: { required: string[]; properties: Record<string, { maxLength?: number }> };
    };
    firestore: Record<string, { schema: { $ref: string } }>;
  };

  assert.ok(blueprint.entities.ChatbotKnowledgeEntry);
  assert.equal(blueprint.entities.ChatbotKnowledgeEntry.properties.title.maxLength, 140);
  assert.equal(blueprint.entities.ChatbotKnowledgeEntry.properties.content.maxLength, 4000);
  assert.equal(
    blueprint.firestore['/chatbot_knowledge/{entryId}'].schema.$ref,
    '#/entities/ChatbotKnowledgeEntry'
  );

  assert.ok(blueprint.entities.ChatbotFaqLog);
  assert.equal(blueprint.entities.ChatbotFaqLog.properties.questionPreview.maxLength, 200);
  assert.equal(
    blueprint.firestore['/chatbot_faq_logs/{logId}'].schema.$ref,
    '#/entities/ChatbotFaqLog'
  );
});

test('firestore.rules and firebase-blueprint.json enforce strict Goethe/telc/ÖSD RBAC on exam_center_exams and exam_center_attempts', () => {
  const rules = fs.readFileSync(RULES_PATH, 'utf8');
  assert.match(rules, /function isValidExamCenterExam\(data, examId\)/);
  assert.match(rules, /data\.provider in \['goethe', 'telc', 'oesd'\]/);
  assert.match(rules, /match \/exam_center_exams\/\{examId\}/);
  assert.match(rules, /allow get, list: if isDozent\(\) \|\| resource\.data\.published == true;/);
  assert.match(rules, /allow create: if isDozent\(\)[\s\S]*isValidExamCenterExam\(incoming\(\), examId\)/);
  assert.match(rules, /allow delete: if isDozent\(\) && isValidId\(examId\);/);

  assert.match(rules, /function isValidExamCenterAttempt\(data\)/);
  assert.match(rules, /match \/exam_center_attempts\/\{attemptId\}/);
  assert.match(rules, /allow get, list: if isDozent\(\) \|\| \(isSignedIn\(\) && resource\.data\.uid == request\.auth\.uid\);/);
  assert.match(rules, /allow create: if isVerifiedEmail\(\)[\s\S]*isValidExamCenterAttempt\(incoming\(\)\)/);
  assert.match(rules, /allow update: if false;/);

  const blueprint = JSON.parse(fs.readFileSync(BLUEPRINT_PATH, 'utf8')) as {
    entities: {
      ExamCenterCustomExam?: { properties: { provider: { enum: string[] } } };
      ExamCenterAttempt?: { properties: { provider: { enum: string[] } } };
    };
    firestore: Record<string, { schema: { $ref: string } }>;
  };
  assert.deepEqual(blueprint.entities.ExamCenterCustomExam?.properties.provider.enum, ['goethe', 'telc', 'oesd']);
  assert.deepEqual(blueprint.entities.ExamCenterAttempt?.properties.provider.enum, ['goethe', 'telc', 'oesd']);
  assert.equal(blueprint.firestore['/exam_center_exams/{examId}'].schema.$ref, '#/entities/ExamCenterCustomExam');
  assert.equal(blueprint.firestore['/exam_center_attempts/{attemptId}'].schema.$ref, '#/entities/ExamCenterAttempt');
});

test('firestore.rules and firebase-blueprint.json enforce RBAC & PII isolation on Deutschland-Zentrum collections', () => {
  const rules = fs.readFileSync(RULES_PATH, 'utf8');
  assert.match(rules, /function isValidDeutschlandCmsItem\(data, itemId\)/);
  assert.match(rules, /match \/deutschland_cms\/\{itemId\}/);
  assert.match(rules, /allow get, list: if isDozent\(\) \|\| resource\.data\.published == true;/);
  assert.match(rules, /data\.sourceUrl\.matches\('\^https\?:\/\/\.\*'\)/);

  assert.match(rules, /function isValidDeutschlandWorkspace\(data, uid\)/);
  assert.match(rules, /match \/deutschland_user_workspaces\/\{uid\}/);
  assert.match(rules, /allow get: if isSignedIn\(\) && isValidId\(uid\) && \(isOwner\(uid\) \|\| isDozent\(\)\);/);

  assert.match(rules, /function isValidDeutschlandServiceInquiry\(data, inquiryId\)/);
  assert.match(rules, /match \/deutschland_service_inquiries\/\{inquiryId\}/);
  assert.match(rules, /data\.privacyAccepted == true/);
  assert.match(rules, /incoming\(\)\.status == 'neu'/);

  const blueprint = JSON.parse(fs.readFileSync(BLUEPRINT_PATH, 'utf8')) as {
    entities: {
      DeutschlandCmsItem?: { required: string[] };
      DeutschlandUserWorkspace?: { required: string[] };
      DeutschlandServiceInquiry?: { required: string[] };
    };
    firestore: Record<string, { schema: { $ref: string } }>;
  };

  assert.ok(blueprint.entities.DeutschlandCmsItem);
  assert.ok(blueprint.entities.DeutschlandUserWorkspace);
  assert.ok(blueprint.entities.DeutschlandServiceInquiry);
  assert.equal(blueprint.firestore['/deutschland_cms/{itemId}'].schema.$ref, '#/entities/DeutschlandCmsItem');
  assert.equal(
    blueprint.firestore['/deutschland_user_workspaces/{uid}'].schema.$ref,
    '#/entities/DeutschlandUserWorkspace'
  );
  assert.equal(
    blueprint.firestore['/deutschland_service_inquiries/{inquiryId}'].schema.$ref,
    '#/entities/DeutschlandServiceInquiry'
  );
});

test('firestore.rules and firebase-blueprint.json enforce RBAC & isolation on Learning Center CMS and Workspaces', () => {
  const rules = fs.readFileSync(RULES_PATH, 'utf8');
  assert.match(rules, /function isValidLearningCenterCmsTopic\(data, topicId\)/);
  assert.match(rules, /match \/learning_center_cms\/\{topicId\}/);
  assert.match(rules, /data\.audioUrl\.matches\('\^https\?:\/\/\.\*'\)/);
  assert.match(rules, /data\.materialUrl\.matches\('\^https\?:\/\/\.\*'\)/);
  assert.match(rules, /data\.targetGroups\.size\(\) <= 15/);
  assert.match(rules, /function isValidLearningCenterWorkspace\(data, uid\)/);
  assert.match(rules, /match \/learning_center_workspaces\/\{uid\}/);

  const blueprint = JSON.parse(fs.readFileSync(BLUEPRINT_PATH, 'utf8')) as {
    entities: {
      LearningCenterCmsTopic?: { required: string[] };
      LearningCenterWorkspace?: { required: string[] };
    };
    firestore: Record<string, { schema: { $ref: string } }>;
  };

  assert.ok(blueprint.entities.LearningCenterCmsTopic);
  assert.ok(blueprint.entities.LearningCenterWorkspace);
  assert.equal(
    blueprint.firestore['/learning_center_cms/{topicId}'].schema.$ref,
    '#/entities/LearningCenterCmsTopic'
  );
  assert.equal(
    blueprint.firestore['/learning_center_workspaces/{uid}'].schema.$ref,
    '#/entities/LearningCenterWorkspace'
  );
});

