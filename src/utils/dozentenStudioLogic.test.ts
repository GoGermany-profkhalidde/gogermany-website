import assert from 'node:assert/strict';
import test from 'node:test';
import {
  CATEGORY_A_GRAMMAR_GROUPS,
  CATEGORY_C_PRACTICAL_GROUPS,
} from '../data/dozentenStudioCatalog';
import {
  ADJ_PREP_LIST,
  STRONG_VERBS_LIST,
  VERB_CASE_LIST,
  VERB_PREP_LIST,
} from '../data/dozentenStudioLists';
import type { UserProfile } from '../types/account';
import {
  buildDozentenA4PrintHtml,
  buildReadableFallbackLesson,
  canAccessDozentenStudio,
  escapeHtmlStrict,
  evaluateClassroomAnswer,
  extractJsonBlock,
  filterReferenceEntries,
  filterTopicGroups,
  normalizeDozentenExerciseCount,
  normalizeDozentenExerciseTypes,
  normalizeDozentenLevel,
  normalizeDozentenSupportLang,
  parseDozentenJsonRobust,
  parseHighlightedTokens,
  sanitizeDozentenLesson,
} from './dozentenStudioLogic';

function makeUser(overrides: Partial<UserProfile>): UserProfile {
  return {
    id: 'u-1',
    fullName: 'Test User',
    email: 'test@example.com',
    role: 'student',
    status: 'active',
    targetLevel: 'B1',
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
    ...overrides,
  };
}

test('canAccessDozentenStudio strictly allows only Prof. Khalid Admin / dozent', () => {
  assert.equal(canAccessDozentenStudio(null), false);
  assert.equal(canAccessDozentenStudio(undefined), false);
  assert.equal(canAccessDozentenStudio(makeUser({ role: 'student', status: 'pending' })), false);
  assert.equal(canAccessDozentenStudio(makeUser({ role: 'student', status: 'active' })), false);
  assert.equal(
    canAccessDozentenStudio(makeUser({ role: 'student', firebaseRole: 'teilnehmer' })),
    false
  );
  assert.equal(canAccessDozentenStudio(makeUser({ role: 'admin' })), true);
  assert.equal(
    canAccessDozentenStudio(makeUser({ role: 'student', firebaseRole: 'dozent' })),
    true
  );
});

test('Category A grammar catalog covers all 11 chapters and key requested sub-topics', () => {
  assert.equal(CATEGORY_A_GRAMMAR_GROUPS.length, 11);

  const allLabels = CATEGORY_A_GRAMMAR_GROUPS.flatMap((g) => g.topics.map((t) => t.label));
  const mustInclude = [
    "Verb 'sein'",
    "Verb 'haben'",
    'Plusquamperfekt',
    'Futur II',
    'Vorgangspassiv',
    'Nicht passivfähige Verben',
    'Passiversatz',
    'Konjunktiv I',
    'Irreale Vergleichssätze',
    'Dativ und Akkusativ',
    'dass-Sätze als Präpositional-Ergänzung',
    'n-Deklination',
    'Nominalisierung',
    'Nullartikel',
    'Adjektivdeklination Typ 3',
    'Partizipien als Adjektive',
    'Relativpronomen',
    'Wechselpräpositionen',
    'Modalpartikeln',
    'Temporalsätze: wenn und als',
    'Temporalsätze: solange',
    'Konsekutivsätze',
    'Adversativsätze',
  ];

  for (const label of mustInclude) {
    assert.ok(
      allLabels.some((l) => l.includes(label)),
      `Missing expected Category A topic: ${label}`
    );
  }
});

test('Category B verb/structure lists and Category C practical domains are populated & filterable', () => {
  assert.ok(STRONG_VERBS_LIST.length >= 50);
  assert.ok(VERB_CASE_LIST.length >= 30);
  assert.ok(VERB_PREP_LIST.length >= 35);
  assert.ok(ADJ_PREP_LIST.length >= 30);
  assert.equal(CATEGORY_C_PRACTICAL_GROUPS.length, 5);

  const filteredStrong = filterReferenceEntries(
    STRONG_VERBS_LIST,
    'gehen',
    'ALL',
    (e) => `${e.infinitiv} ${e.praeteritum} ${e.perfekt}`
  );
  assert.ok(filteredStrong.some((e) => e.infinitiv === 'gehen' && e.hilfsverb === 'sein'));

  const filteredGrammar = filterTopicGroups(CATEGORY_A_GRAMMAR_GROUPS, 'Konjunktiv II', 'B2');
  assert.ok(filteredGrammar.length >= 1);
  assert.ok(filteredGrammar[0].topics.some((t) => t.label.includes('Konjunktiv II')));
});

test('input normalizers enforce safe defaults and allowlists', () => {
  assert.equal(normalizeDozentenLevel('c1'), 'C1');
  assert.equal(normalizeDozentenLevel('INVALID'), 'B1');
  assert.equal(normalizeDozentenSupportLang('ar'), 'ar');
  assert.equal(normalizeDozentenSupportLang('fr'), 'fr');
  assert.equal(normalizeDozentenSupportLang('es'), 'de');
  assert.equal(normalizeDozentenExerciseCount(30), 30);
  assert.equal(normalizeDozentenExerciseCount(99), 15);
  assert.deepEqual(normalizeDozentenExerciseTypes(['lueckentext', 'bad', 'lueckentext']), [
    'lueckentext',
  ]);
});

test('parseHighlightedTokens and evaluateClassroomAnswer handle classroom formatting cleanly', () => {
  const segs = parseHighlightedTokens('Ich warte [[auf]] [[den]] Bus.');
  assert.equal(segs.length, 5);
  assert.deepEqual(segs[1], { text: 'auf', highlighted: true });
  assert.deepEqual(segs[3], { text: 'den', highlighted: true });

  assert.equal(evaluateClassroomAnswer('  auf den  ', 'auf den'), true);
  assert.equal(evaluateClassroomAnswer('Wäre ich reich.', 'wäre ich reich'), true);
  assert.equal(evaluateClassroomAnswer('weil er krank ist', 'da er krank ist / weil er krank ist'), true);
  assert.equal(evaluateClassroomAnswer('falsch', 'richtig'), false);
});

test('sanitizeDozentenLesson and buildDozentenA4PrintHtml separate student sheet from teacher solutions safely', () => {
  const lesson = sanitizeDozentenLesson(
    {
      title: 'Konjunktiv II <script>alert(1)</script>',
      lessonPart: {
        introDe: 'Wir nutzen [[würde]] + Infinitiv für Höflichkeit.',
        introSupport: 'نستخدم الصيغة المهذبة',
        learningGoals: ['Höfliche Bitten formulieren'],
        rules: [
          {
            stepNumber: 1,
            title: 'Bildung',
            explanationDe: 'Man nutzt [[hätte]], [[wäre]] oder [[könnte]].',
            formula: 'Subjekt + würde + ... + Infinitiv',
            signalWords: ['wenn', 'hätte', 'wäre'],
          },
        ],
        tables: [
          {
            title: 'Wichtige Formen',
            headers: ['Verb', 'ich', 'du'],
            rows: [['sein', 'wäre', 'wärst']],
          },
        ],
        merksaetze: ['Bei sein und haben direkte Formen nutzen!'],
        typicalMistakes: [
          {
            wrong: 'Ich würde Zeit haben.',
            correct: 'Ich hätte Zeit.',
            tipDe: 'Direkte Form bevorzugen.',
          },
        ],
        examples: [
          {
            german: '[[Könnten]] Sie mir bitte helfen?',
            translationSupport: 'هل يمكنك مساعدتي من فضلك؟',
          },
        ],
      },
      exercises: [
        {
          number: 1,
          type: 'lueckentext',
          instruction: 'Ergänzen Sie die richtige Form.',
          prompt: 'Ich ____ (haben) gern einen Kaffee.',
          answer: 'SECRETLÖSUNG_HÄTTE',
          explanation: 'Direkte Konjunktiv-II-Form von haben.',
        },
        {
          number: 2,
          type: 'multiple-choice',
          instruction: 'Wählen Sie die richtige Option.',
          prompt: 'Wenn ich Zeit ____, käme ich mit.',
          options: ['habe', 'hätte', 'hatte'],
          answer: 'SECRETLÖSUNG_MC',
          explanation: 'Irrealer Bedingungssatz verlangt Konjunktiv II.',
        },
      ],
    },
    {
      topic: 'Konjunktiv II',
      categoryLabel: 'Kategorie A: Grammatik',
      level: 'B1',
      supportLang: 'ar',
      includeLesson: true,
      includeExercises: true,
      includeSolutions: true,
      exerciseCount: 10,
      exerciseTypes: ['lueckentext', 'multiple-choice'],
    }
  );

  const studentHtml = buildDozentenA4PrintHtml(lesson, 'student');
  const solutionHtml = buildDozentenA4PrintHtml(lesson, 'solutions');

  // Strict XSS escaping
  assert.equal(escapeHtmlStrict('<img onerror=alert(1)>'), '&lt;img onerror=alert(1)&gt;');
  assert.ok(!studentHtml.includes('<script>alert(1)</script>'));
  assert.ok(studentHtml.includes('&lt;script&gt;alert(1)&lt;/script&gt;'));

  // Student A4 worksheet includes GoGermany header, Name/Datum fields, rules & exercises, and ZERO solutions
  assert.ok(studentHtml.includes('Name:'));
  assert.ok(studentHtml.includes('Datum:'));
  assert.ok(studentHtml.includes('Teil 1: Strukturierte Erklärung'));
  assert.ok(studentHtml.includes('Teil 2: Übungen'));
  assert.ok(!studentHtml.includes('SECRETLÖSUNG_HÄTTE'));
  assert.ok(!studentHtml.includes('SECRETLÖSUNG_MC'));

  // Teacher solution sheet includes numbered answers and explanations
  assert.ok(solutionHtml.includes('Teil 3: Lösungsblatt'));
  assert.ok(solutionHtml.includes('SECRETLÖSUNG_HÄTTE'));
  assert.ok(solutionHtml.includes('SECRETLÖSUNG_MC'));
  assert.ok(solutionHtml.includes('Irrealer Bedingungssatz verlangt Konjunktiv II.'));
});

test('extractJsonBlock and parseDozentenJsonRobust strip markdown fences, prose, and trailing commas', () => {
  const dirty = `Hier ist die gewünschte Lektion als JSON:
\`\`\`json
{
  "title": "Passiv im Präsens",
  "exercises": [
    {
      "number": 1,
      "type": "lueckentext",
      "prompt": "Das Auto ______ repariert.",
      "answer": "wird",
      "explanation": "Vorgangspassiv Präsens mit werden.",
    },
  ],
}
\`\`\`
Viel Erfolg im Unterricht!`;

  const extracted = extractJsonBlock(dirty);
  assert.ok(extracted.startsWith('{'));
  assert.ok(extracted.endsWith('}'));

  const result = parseDozentenJsonRobust(dirty);
  assert.ok(result.parsed);
  assert.equal(result.parsed?.title, 'Passiv im Präsens');
  assert.equal((result.parsed?.exercises as unknown[]).length, 1);
});

test('parseDozentenJsonRobust salvages truncated JSON responses mid-exercise without throwing', () => {
  const truncated = `\`\`\`json
{
  "title": "Verben mit Präpositionen",
  "lessonPart": {
    "introDe": "Viele Verben brauchen eine feste Präposition.",
    "learningGoals": ["Feste Präpositionen sicher anwenden"],
    "rules": [],
    "tables": [],
    "merksaetze": ["Präposition + Kasus zusammen lernen!"],
    "typicalMistakes": [],
    "examples": []
  },
  "exercises": [
    {
      "number": 1,
      "type": "lueckentext",
      "typeLabel": "Lückentext",
      "instruction": "Ergänzen Sie.",
      "prompt": "Ich warte ______ den Bus.",
      "answer": "auf",
      "explanation": "warten auf + Akkusativ"
    },
    {
      "number": 2,
      "type": "lueckentext",
      "typeLabel": "Lückentext",
      "instruction": "Ergänzen Sie.",
      "prompt": "Wir freuen uns ______ das Wochen`;

  const result = parseDozentenJsonRobust(truncated);
  assert.ok(result.parsed, 'Expected truncated JSON to be salvaged');
  assert.equal(result.repaired, true);
  assert.equal(result.parsed?.title, 'Verben mit Präpositionen');
  assert.ok(Array.isArray(result.parsed?.exercises));
  assert.ok((result.parsed?.exercises as unknown[]).length >= 1);
});

test('buildReadableFallbackLesson converts non-JSON prose into a clean readable & A4-printable lesson', () => {
  const prose = [
    '```markdown',
    '1. Erklärung: Der Konjunktiv II drückt Wünsche und höfliche Bitten aus.',
    '2. Beispiel: Ich hätte gern einen Kaffee.',
    '```<script>alert(1)</script>',
  ].join('\n');

  const lesson = buildReadableFallbackLesson(prose, {
    topic: 'Konjunktiv II',
    categoryLabel: 'Kategorie A: Grammatik',
    level: 'B1',
    supportLang: 'de',
    includeLesson: true,
    includeExercises: true,
    includeSolutions: true,
    exerciseCount: 15,
    exerciseTypes: ['lueckentext'],
  });

  assert.equal(lesson.title, 'B1: Konjunktiv II');
  assert.ok(lesson.rawFallbackText?.includes('Konjunktiv II drückt Wünsche'));
  assert.ok(!lesson.rawFallbackText?.includes('```'));
  assert.ok(lesson.fallbackNotice?.includes('lesbarer Volltext'));

  const printHtml = buildDozentenA4PrintHtml(lesson, 'student');
  assert.ok(printHtml.includes('Konjunktiv II drückt Wünsche'));
  assert.ok(!printHtml.includes('<script>alert(1)</script>'));
});

