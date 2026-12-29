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
  countFillGaps,
  escapeHtmlStrict,
  evaluateClassroomAnswer,
  extractJsonBlock,
  filterReferenceEntries,
  filterTopicGroups,
  formatExerciseNumber,
  formatWorksheetHeader,
  groupDozentenExercisesIntoBlocks,
  normalizeDozentenExerciseCount,
  normalizeDozentenExerciseTypes,
  normalizeDozentenLevel,
  normalizeDozentenSheetCount,
  normalizeDozentenSupportLang,
  normalizeGapUnderscores,
  parseDozentenBackupJson,
  parseDozentenJsonRobust,
  parseHighlightedTokens,
  parseWordBankInput,
  resolveDozentenWorksheetSheets,
  sanitizeDozentenLesson,
  serializeDozentenBackupJson,
  splitBlankSegments,
  updateLessonHeaderAndIntro,
  updateLessonSheetMeta,
  updateLessonSheetQuestion,
} from './dozentenStudioLogic';
import { computeSheetPlan } from '../../server/dozentenStudioAi';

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
  assert.equal(normalizeDozentenExerciseCount(25), 25);
  assert.equal(normalizeDozentenExerciseCount(50), 50);
  assert.equal(normalizeDozentenExerciseCount(75), 75);
  assert.equal(normalizeDozentenExerciseCount(100), 100);
  assert.equal(normalizeDozentenExerciseCount(99), 25);
  assert.equal(normalizeDozentenSheetCount(1), 1);
  assert.equal(normalizeDozentenSheetCount(4), 4);
  assert.equal(normalizeDozentenSheetCount(9, 75), 3);
  assert.equal(normalizeDozentenSheetCount(undefined, undefined), 2);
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

  // Student A4 worksheet includes GoGermany header, German flag, Name/Kurs/Datum fields, rules & exercises, and ZERO solutions
  assert.ok(studentHtml.includes('GoGermany'));
  assert.ok(studentHtml.includes('Dozent-Studio · Deutsch als Fremdsprache (gogermany.club)'));
  assert.ok(studentHtml.includes('Name:'));
  assert.ok(studentHtml.includes('Kurs / Gruppe:'));
  assert.ok(studentHtml.includes('Datum:'));
  assert.ok(studentHtml.includes('Teil 1: Strukturierte Erklärung'));
  assert.ok(studentHtml.includes('class="blank-line"'));
  assert.ok(!studentHtml.includes('SECRETLÖSUNG_HÄTTE'));
  assert.ok(!studentHtml.includes('SECRETLÖSUNG_MC'));

  // Teacher solution sheet includes numbered answers cleanly
  assert.ok(solutionHtml.includes('GoGermany Lösungsblatt'));
  assert.ok(solutionHtml.includes('Aufgaben 01 – 02'));
  assert.ok(solutionHtml.includes('SECRETLÖSUNG_HÄTTE'));
  assert.ok(solutionHtml.includes('SECRETLÖSUNG_MC'));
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

test('sanitizeDozentenLesson strips intro chatter and renders exerciseBlocks with ONLY ONE shared instruction per block', () => {
  const lesson = sanitizeDozentenLesson(
    {
      title: 'Hier ist deine Lektion zu Modalverben: Modalverben im Präsens & Präteritum (B1)',
      lessonPart: {
        introDe: 'Gerne erstelle ich dir das Arbeitsblatt. Modalverben modifizieren die Aussage des Vollverbs.',
        learningGoals: ['Modalverben im Präsens und Präteritum sicher anwenden'],
        rules: [
          {
            stepNumber: 1,
            title: 'Bedeutungsnuancen',
            explanationDe: '[[können]] (Fähigkeit/Erlaubnis), [[müssen]] (Pflicht), [[dürfen]] (Erlaubnis/Verbot).',
            formula: 'Subjekt + Modalverb (Pos. 2) + ... + Infinitiv (Ende)',
          },
        ],
        tables: [],
        merksaetze: ['Im Hauptsatz steht der Infinitiv immer am Satzende.'],
        typicalMistakes: [],
        examples: [],
      },
      exerciseBlocks: [
        {
          blockNumber: 1,
          title: 'Übung 1: Lückentexte',
          type: 'lueckentext',
          typeLabel: 'Lückentext',
          instruction: 'Ergänzen Sie die passenden Modalverben in der richtigen Form.',
          items: [
            {
              number: 1,
              prompt: 'Ich ______ morgen früh aufstehen. (Pflicht)',
              answer: 'muss',
              explanation: 'müssen drückt Notwendigkeit/Pflicht aus.',
            },
            {
              number: 2,
              prompt: 'Hier ______ man nicht rauchen. (Verbot)',
              answer: 'darf',
              explanation: 'nicht dürfen drückt ein Verbot aus.',
            },
            {
              number: 3,
              prompt: 'Sie ______ sehr gut Deutsch sprechen. (Fähigkeit)',
              answer: 'kann',
              explanation: 'können drückt Fähigkeit aus.',
            },
          ],
        },
        {
          blockNumber: 2,
          title: 'Übung 2: Satzbau & Umformung',
          type: 'umformung',
          typeLabel: 'Umformungsübung',
          instruction: 'Setzen Sie die Sätze ins Präteritum.',
          items: [
            {
              number: 1,
              prompt: 'Wir müssen lange warten.',
              answer: 'Wir mussten lange warten.',
              explanation: 'Präteritum von müssen ohne Umlaut.',
            },
            {
              number: 2,
              prompt: 'Er will Arzt werden.',
              answer: 'Er wollte Arzt werden.',
              explanation: 'Präteritum von wollen.',
            },
          ],
        },
      ],
    },
    {
      topic: 'Modalverben',
      categoryLabel: 'Grammatik · Verben',
      level: 'B1',
      supportLang: 'de',
      includeLesson: true,
      includeExercises: true,
      includeSolutions: true,
      exerciseCount: 50,
      exerciseTypes: ['lueckentext', 'umformung'],
    }
  );

  // Intro chatter stripped from title and introDe
  assert.equal(lesson.title, 'Modalverben im Präsens & Präteritum (B1)');
  assert.equal(lesson.lessonPart?.introDe, 'Modalverben modifizieren die Aussage des Vollverbs.');
  assert.equal(lesson.exercises.length, 5);

  const blocks = groupDozentenExercisesIntoBlocks(lesson.exercises);
  assert.equal(blocks.length, 2);
  assert.equal(blocks[0].items.length, 3);
  assert.equal(blocks[1].items.length, 2);

  // Student A4 HTML prints each block's shared instruction EXACTLY ONCE (never repeated per sentence!)
  const studentHtml = buildDozentenA4PrintHtml(lesson, 'student');
  const block1InstrMatches = studentHtml.match(
    /Ergänzen Sie die passenden Modalverben in der richtigen Form\./g
  );
  const block2InstrMatches = studentHtml.match(/Setzen Sie die Sätze ins Präteritum\./g);
  assert.equal(block1InstrMatches?.length, 1);
  assert.equal(block2InstrMatches?.length, 1);
  assert.ok(!studentHtml.includes('Wir mussten lange warten.'));

  // Solution A4 HTML groups solutions by block cleanly
  const solutionHtml = buildDozentenA4PrintHtml(lesson, 'solutions');
  assert.ok(solutionHtml.includes('Übung 1: Lückentexte'));
  assert.ok(solutionHtml.includes('Übung 2: Satzbau &amp; Umformung'));
  assert.ok(solutionHtml.includes('Wir mussten lange warten.'));
});

test('mein-deutschbuch.de lesson structure (Satzbau table, detailedSections, specialCases, 60/65 counts) sanitizes & prints cleanly', () => {
  assert.equal(normalizeDozentenExerciseCount(60), 60);
  assert.equal(normalizeDozentenExerciseCount(65), 65);

  const blockItems = (prefix: string, count: number) =>
    Array.from({ length: count }, (_, idx) => ({
      number: idx + 1,
      prompt: `${prefix} Satz ${idx + 1}: Monika ________ nach Berlin fahren. (möchten)`,
      answer: `LÖSUNG_${prefix}_${idx + 1}`,
      explanation: `Kurzbegründung ${idx + 1}`,
    }));

  const lesson = sanitizeDozentenLesson(
    {
      title: 'Modalverben im Deutschen – Niveau B1',
      lessonPart: {
        introDe: 'Modalverben stehen im Hauptsatz auf Position 2 und bilden eine Satzklammer.',
        learningGoals: ['Alle 6 Modalverben nach Bedeutung sicher unterscheiden'],
        tables: [
          {
            title: 'Satzbau-Tabelle: Satzklammer im Hauptsatz',
            headers: [
              'Position 1',
              'Finites Verb (Pos. 2)',
              'Mittelfeld',
              'Satzende (Infinitiv / Partizip)',
            ],
            rows: [['Ich', '[[muss]]', 'heute pünktlich', '[[aufstehen]].']],
          },
          {
            title: 'Konjugationstabelle im Präsens',
            headers: ['Person', 'dürfen', 'können'],
            rows: [['ich', 'darf', 'kann']],
          },
        ],
        detailedSections: [
          {
            heading: '1. dürfen',
            summaryDe: 'Drückt Erlaubnis oder mit Negation ein striktes Verbot aus.',
            usages: [
              {
                meaningTitle: 'Erlaubnis erteilen',
                examples: [
                  {
                    sentence: 'Du [[darfst]] heute länger aufbleiben.',
                    contextNote: 'Erlaubnis der Eltern',
                  },
                  {
                    sentence: 'Hier [[darf]] man kostenlos parken.',
                    contextNote: 'behördliche Erlaubnis',
                  },
                  {
                    sentence: '[[Darf]] ich das Fenster öffnen? <img src=x onerror=alert(1)>',
                    contextNote: 'höfliche Bitte um Erlaubnis',
                  },
                ],
              },
            ],
          },
        ],
        specialCases: [
          {
            title: 'Unterschied: nicht müssen vs. nicht dürfen',
            explanationDe: '[[nicht müssen]] bedeutet keine Pflicht; [[nicht dürfen]] bedeutet Verbot.',
            examples: ['Du musst heute nicht kochen. (keine Pflicht)', 'Hier darf man nicht rauchen. (Verbot)'],
          },
        ],
        rules: [],
        merksaetze: ['Bei Modalverben sind ich und er/sie/es im Präsens endungslos.'],
        typicalMistakes: [],
        examples: [],
      },
      exerciseBlocks: [
        {
          blockNumber: 1,
          title: 'Übung 1: Formen & Konjugation',
          type: 'lueckentext',
          typeLabel: 'Lückentext',
          instruction: 'Setzen Sie das angegebene Modalverb in der richtigen Form ein.',
          items: blockItems('B1', 25),
        },
        {
          blockNumber: 2,
          title: 'Übung 2: Bedeutung & Kontext',
          type: 'lueckentext',
          typeLabel: 'Lückentext',
          instruction: 'Ergänzen Sie das passende Modalverb gemäß dem Hinweis in Klammern.',
          items: blockItems('B2', 20),
        },
        {
          blockNumber: 3,
          title: 'Übung 3: Satzbau & Umformung',
          type: 'umformung',
          typeLabel: 'Umformungsübung',
          instruction: 'Formen Sie die Sätze ins Präteritum um.',
          items: blockItems('B3', 20),
        },
      ],
    },
    {
      topic: 'Modalverben',
      categoryLabel: 'Grammatik · Verben',
      level: 'B1',
      supportLang: 'de',
      includeLesson: true,
      includeExercises: true,
      includeSolutions: true,
      exerciseCount: 65,
      exerciseTypes: ['lueckentext', 'umformung'],
    }
  );

  assert.equal(lesson.exercises.length, 65);
  assert.equal(lesson.lessonPart?.detailedSections?.length, 1);
  assert.equal(lesson.lessonPart?.detailedSections?.[0].usages[0].examples.length, 3);
  assert.equal(lesson.lessonPart?.specialCases?.length, 1);

  const studentHtml = buildDozentenA4PrintHtml(lesson, 'student');
  const solutionHtml = buildDozentenA4PrintHtml(lesson, 'solutions');

  // Tables appear BEFORE detailedSections, which appear BEFORE specialCases
  const idxTable = studentHtml.indexOf('Satzbau-Tabelle: Satzklammer im Hauptsatz');
  const idxDetailed = studentHtml.indexOf('Detaillierte Einzelanalyse');
  const idxSpecial = studentHtml.indexOf('Sonderfälle &amp; Ausnahmen');
  assert.ok(idxTable > 0 && idxDetailed > idxTable && idxSpecial > idxDetailed);

  // Parenthetical context notes & XSS escaping work cleanly
  assert.ok(studentHtml.includes('(Erlaubnis der Eltern)'));
  assert.ok(studentHtml.includes('(höfliche Bitte um Erlaubnis)'));
  assert.ok(!studentHtml.includes('<img src=x onerror=alert(1)>'));
  assert.ok(studentHtml.includes('&lt;img src=x onerror=alert(1)&gt;'));

  // Zero answers leaked into student sheet; all 65 answers present in solution sheet
  assert.ok(!studentHtml.includes('LÖSUNG_B1_1'));
  assert.ok(!studentHtml.includes('LÖSUNG_B3_20'));
  assert.ok(solutionHtml.includes('LÖSUNG_B1_1'));
  assert.ok(solutionHtml.includes('LÖSUNG_B3_20'));
  assert.ok(solutionHtml.includes('Übung 3: Satzbau &amp; Umformung'));
});

test('mein-deutschbuch.de A/B/C 30-item worksheet format enforces Kopfzeile, alphabetical Wortkasten, Bsp. tables, continuous 01.–30. numbering, and zero leaked answers', () => {
  assert.equal(formatExerciseNumber(1), '01');
  assert.equal(formatExerciseNumber(9), '09');
  assert.equal(formatExerciseNumber(10), '10');
  assert.equal(formatExerciseNumber(30), '30');
  assert.equal(formatWorksheetHeader('B1', 'Modalverben', 1), 'Niveau B1 | Modalverben – Übung 1');

  const partAItems = Array.from({ length: 10 }, (_, idx) => ({
    number: idx + 1,
    prompt: `Aufgabe A${idx + 1}: Morgen ____________ ich früh aufstehen.`,
    answer: `LÖSUNG_A_${idx + 1}`,
    explanation: `Begründung A${idx + 1}`,
  }));

  const partBItems = Array.from({ length: 10 }, (_, idx) => ({
    number: idx + 11,
    prompt: `Er muss morgen arbeiten. (Satz ${idx + 11})`,
    answer: `LÖSUNG_B_${idx + 11}`,
    answerColumns: ['Wann', 'muss', 'er', `arbeiten?_${idx + 11}`],
    explanation: `Begründung B${idx + 11}`,
  }));

  const partCItems = Array.from({ length: 10 }, (_, idx) => ({
    number: idx + 21,
    prompt: `wir / morgen / früh aufstehen / müssen (Satz ${idx + 21})`,
    answer: `LÖSUNG_C_${idx + 21}`,
    answerColumns: ['Wir', 'müssen', 'morgen früh', `aufstehen._${idx + 21}`],
    explanation: `Begründung C${idx + 21}`,
  }));

  const lesson = sanitizeDozentenLesson(
    {
      title: 'Modalverben im Präsens – Niveau B1',
      lessonPart: {
        introDe: 'Modalverben bilden eine Satzklammer.',
        learningGoals: ['Modalverben sicher im Satz anwenden'],
        tables: [],
        rules: [],
        merksaetze: [],
        typicalMistakes: [],
        examples: [],
      },
      exerciseBlocks: [
        {
          blockNumber: 1,
          partLabel: 'A',
          layout: 'wordbank',
          title: 'A) Passende Modalverben einsetzen.',
          type: 'lueckentext',
          typeLabel: 'Lückentext',
          instruction: 'Setzen Sie die passenden Modalverben in der richtigen Form ein.',
          wordBank: ['wollen', 'dürfen', 'können', 'sollen', 'müssen', 'mögen', 'dürfen', '<b>xss</b>'],
          items: partAItems,
        },
        {
          blockNumber: 2,
          partLabel: 'B',
          layout: 'table-transform',
          title: 'B) Ergänzungsfragen stellen.',
          type: 'umformung',
          typeLabel: 'Umformungsübung',
          instruction: 'Bilden Sie passende W-Fragen im Präsens.',
          tableColumns: ['Ausgangssatz', 'W-Frage', 'Verb 1', 'Mittelfeld', 'Verb 2'],
          exampleRow: ['Anna kann gut singen.', 'Was', 'kann', 'Anna gut', 'singen?'],
          items: partBItems,
        },
        {
          blockNumber: 3,
          partLabel: 'C',
          layout: 'table-build',
          title: 'C) Sätze bauen.',
          type: 'satzbau',
          typeLabel: 'Satzbau',
          instruction: 'Ordnen Sie die Satzglieder. Deklinieren Sie die Artikel. Konjugieren Sie die Verben.',
          tableColumns: [
            'Satzbausteine',
            'Position 1 (Subjekt)',
            'Verb 1 (Pos. 2)',
            'Mittelfeld',
            'Satzende (Verb 2)',
          ],
          exampleRow: [
            'der Junge / ein Bleistift / suchen / müssen',
            'Der Junge',
            'muss',
            'einen Bleistift',
            'suchen.',
          ],
          items: partCItems,
        },
      ],
    },
    {
      topic: 'Modalverben',
      categoryLabel: 'Grammatik · Verben',
      level: 'B1',
      supportLang: 'de',
      includeLesson: true,
      includeExercises: true,
      includeSolutions: true,
      exerciseCount: 30,
      exerciseTypes: ['lueckentext', 'umformung', 'satzbau'],
    }
  );

  assert.equal(lesson.exercises.length, 30);
  const blocks = groupDozentenExercisesIntoBlocks(lesson.exercises);
  assert.equal(blocks.length, 3);
  assert.equal(blocks[0].partLabel, 'A');
  assert.equal(blocks[1].partLabel, 'B');
  assert.equal(blocks[2].partLabel, 'C');

  // Wortkasten is deduplicated & sorted alphabetically (de locale)
  assert.deepEqual(blocks[0].wordBank, [
    '<b>xss</b>',
    'dürfen',
    'können',
    'mögen',
    'müssen',
    'sollen',
    'wollen',
  ]);
  assert.equal(blocks[1].tableColumns?.length, 5);
  assert.equal(blocks[1].exampleRow?.[0], 'Anna kann gut singen.');
  assert.equal(blocks[2].exampleRow?.[1], 'Der Junge');

  const studentHtml = buildDozentenA4PrintHtml(lesson, 'student');
  const solutionHtml = buildDozentenA4PrintHtml(lesson, 'solutions');

  // Legacy table layout still renders safely with escaped XSS, Bsp. rows, dotted cells, and continuous 01.–30.
  assert.ok(studentHtml.includes('GoGermany'));
  assert.ok(studentHtml.includes('&lt;b&gt;xss&lt;/b&gt; · dürfen · können · mögen · müssen · sollen · wollen'));
  assert.ok(studentHtml.includes('Bsp.'));
  assert.ok(studentHtml.includes('Anna kann gut singen.'));
  assert.ok(studentHtml.includes('Der Junge'));
  assert.ok(studentHtml.includes('................'));
  assert.ok(studentHtml.includes('01.'));
  assert.ok(studentHtml.includes('11.'));
  assert.ok(studentHtml.includes('21.'));
  assert.ok(studentHtml.includes('30.'));

  // Zero leaked solutions or answerColumns on student sheet
  assert.ok(!studentHtml.includes('LÖSUNG_A_1'));
  assert.ok(!studentHtml.includes('LÖSUNG_B_11'));
  assert.ok(!studentHtml.includes('LÖSUNG_C_30'));
  assert.ok(!studentHtml.includes('arbeiten?_11'));
  assert.ok(!studentHtml.includes('aufstehen._30'));

  // Separate GoGermany Lösungsblatt has all 3 parts & answers
  assert.ok(solutionHtml.includes('GoGermany Lösungsblatt'));
  assert.ok(solutionHtml.includes('Aufgaben 01 – 30'));
  assert.ok(solutionHtml.includes('A) Passende Modalverben einsetzen.'));
  assert.ok(solutionHtml.includes('B) Ergänzungsfragen stellen.'));
  assert.ok(solutionHtml.includes('C) Sätze bauen.'));
  assert.ok(solutionHtml.includes('LÖSUNG_A_1'));
  assert.ok(solutionHtml.includes('LÖSUNG_B_11'));
  assert.ok(solutionHtml.includes('LÖSUNG_C_30'));
});

test('official GoGermany A4 sheets format (1–4 sheets × 25 tasks = 01–100) plans, sanitizes, and prints with German flag, red banner, wordBank, blank lines, and separate compact Lösungsblatt', () => {
  assert.equal(normalizeGapUnderscores('Ich ____ heute ______ kommen.'), 'Ich ______________ heute ______________ kommen.');
  assert.deepEqual(
    splitBlankSegments('Im Lesesaal ______________ man nicht sprechen.'),
    ['Im Lesesaal ', ' man nicht sprechen.']
  );
  assert.equal(countFillGaps('Ich ______________ früh aufstehen.'), 1);
  assert.equal(countFillGaps('Morgen ______________ wir früh ______________ .'), 2);
  assert.equal(evaluateClassroomAnswer('muss / aufstehen', 'muss / aufstehen', 2), true);
  assert.equal(evaluateClassroomAnswer('muss aufstehen', 'muss / aufstehen', 2), true);
  assert.equal(evaluateClassroomAnswer('muss', 'muss / aufstehen', 2), false);

  const plan4 = computeSheetPlan(4, 'Modalverben');
  assert.equal(plan4.length, 4);
  assert.deepEqual(
    plan4.map((p) => [p.sheetNumber, p.startNum, p.endNum, p.rangeLabel, p.needsWordBank]),
    [
      [1, 1, 25, 'Aufgaben 01 – 25', true],
      [2, 26, 50, 'Aufgaben 26 – 50', true],
      [3, 51, 75, 'Aufgaben 51 – 75', true],
      [4, 76, 100, 'Aufgaben 76 – 100', false],
    ]
  );

  const make25Questions = (start: number, prefix: string, doubleGap = false) =>
    Array.from({ length: 25 }, (_, idx) => {
      const n = start + idx;
      return {
        num: formatExerciseNumber(n),
        text: doubleGap
          ? `Satz ${prefix}${n}: Morgen ______ wir früh ______ .`
          : `Satz ${prefix}${n}: Im Lesesaal der Bibliothek ____ man nicht laut sprechen.`,
        answer: doubleGap ? `ANTW_${n}_A / ANTW_${n}_B` : `ANTW_${n}`,
      };
    });

  const lesson = sanitizeDozentenLesson(
    {
      topic: 'Modalverben',
      level: 'A2',
      subtopic: 'Präsens Grundlagen',
      sheets: [
        {
          sheetNumber: 1,
          totalSheets: 4,
          subtopic: 'Präsens Grundlagen',
          title: 'Übung 1: Passende Modalverben im Präsens einsetzen',
          rangeLabel: 'Aufgaben 01 – 25',
          instruction: 'Ergänzen Sie die passenden Modalverben in der richtigen Präsensform.',
          wordBank: ['wollen (3×)', 'dürfen (4×)', 'können (5×)', 'müssen (5×)', 'sollen (3×)', 'möchten (3×)', 'mögen (2×)'],
          questions: make25Questions(1, 'S1_'),
        },
        {
          sheetNumber: 2,
          totalSheets: 4,
          subtopic: 'Satzklammer (2 Lücken)',
          title: 'Übung 2: Modalverb und Vollverb im Satz (2 Lücken)',
          rangeLabel: 'Aufgaben 26 – 50',
          instruction: 'Ergänzen Sie das Modalverb auf Position 2 und den Infinitiv am Satzende.',
          wordBank: ['können (6×)', 'müssen (6×)', 'dürfen (5×)', 'wollen (4×)', 'sollen (4×)'],
          questions: make25Questions(26, 'S2_', true),
        },
        {
          sheetNumber: 3,
          totalSheets: 4,
          subtopic: 'Präteritum & Verneinung',
          title: 'Übung 3: Modalverben im Präteritum und mit Verneinung',
          rangeLabel: 'Aufgaben 51 – 75',
          instruction: 'Ergänzen Sie die passende Präteritumform.',
          wordBank: ['durfte (6×)', 'konnte (7×)', 'musste (6×)', 'wollte (6×)'],
          questions: make25Questions(51, 'S3_'),
        },
        {
          sheetNumber: 4,
          totalSheets: 4,
          subtopic: 'Freies Ergänzen nach Kontext',
          title: 'Übung 4: Freies Ergänzen nach Bedeutung und Kontext',
          rangeLabel: 'Aufgaben 76 – 100',
          instruction: 'Ergänzen Sie das passende Modalverb frei nach dem Kontext.',
          wordBank: [],
          questions: make25Questions(76, 'S4_'),
        },
      ],
    },
    {
      topic: 'Modalverben',
      categoryLabel: 'Grammatik · Verben',
      level: 'A2',
      supportLang: 'de',
      includeLesson: false,
      includeExercises: true,
      includeSolutions: true,
      exerciseCount: 100,
      exerciseTypes: ['lueckentext'],
    }
  );

  assert.equal(lesson.sheets?.length, 4);
  assert.equal(lesson.exercises.length, 100);
  const resolved = resolveDozentenWorksheetSheets(lesson);
  assert.equal(resolved.length, 4);
  assert.equal(resolved[0].questions.length, 25);
  assert.equal(resolved[3].questions.length, 25);
  // Word bank sorted alphabetically preserving frequency counts
  assert.deepEqual(resolved[0].wordBank, [
    'dürfen (4×)',
    'können (5×)',
    'möchten (3×)',
    'mögen (2×)',
    'müssen (5×)',
    'sollen (3×)',
    'wollen (3×)',
  ]);
  // Sheet 4 has empty wordBank for free completion
  assert.deepEqual(resolved[3].wordBank, []);
  // Gaps normalized uniformly to 14 underscores
  assert.ok(resolved[0].questions[0].text.includes('______________'));

  const studentHtml = buildDozentenA4PrintHtml(lesson, 'student');
  const solutionHtml = buildDozentenA4PrintHtml(lesson, 'solutions');
  const completeHtml = buildDozentenA4PrintHtml(lesson, 'complete');

  // Official GoGermany A4 worksheet markers: flag SVG, branding, red banner, 3-col student row, wordBank on 3 sheets only, blank-line spans, page breaks
  assert.ok(studentHtml.includes('<svg class="gg-flag"'));
  assert.ok(studentHtml.includes('GoGermany'));
  assert.ok(studentHtml.includes('Dozent-Studio · Deutsch als Fremdsprache (gogermany.club)'));
  assert.ok(studentHtml.includes('Blatt 1 von 4:'));
  assert.ok(studentHtml.includes('Blatt 4 von 4:'));
  assert.ok(studentHtml.includes('Aufgaben 01 – 25'));
  assert.ok(studentHtml.includes('Aufgaben 76 – 100'));
  assert.ok(studentHtml.includes('Kurs / Gruppe:'));
  assert.ok(studentHtml.includes('dürfen (4×) · können (5×)'));
  assert.equal((studentHtml.match(/class="gg-wordbank"/g) || []).length, 3);
  assert.equal((studentHtml.match(/class="gg-a4-sheet/g) || []).length, 4);
  assert.ok(studentHtml.includes('class="blank-line"'));
  assert.ok(studentHtml.includes('Seite 1 von 4'));
  assert.ok(studentHtml.includes('Seite 4 von 4'));

  // Zero leaked answers in student mode
  assert.ok(!studentHtml.includes('ANTW_1'));
  assert.ok(!studentHtml.includes('ANTW_100'));
  assert.ok(!studentHtml.includes('GoGermany Lösungsblatt'));

  // Solutions mode contains all 100 answers grouped by sheet
  assert.ok(solutionHtml.includes('GoGermany Lösungsblatt'));
  assert.ok(solutionHtml.includes('Aufgaben 01 – 100'));
  assert.ok(solutionHtml.includes('ANTW_1'));
  assert.ok(solutionHtml.includes('ANTW_26_A / ANTW_26_B'));
  assert.ok(solutionHtml.includes('ANTW_100'));

  // Complete mode contains all 4 A4 student sheets + separate Lösungsblatt with page break
  assert.equal((completeHtml.match(/class="gg-a4-sheet/g) || []).length, 4);
  assert.ok(completeHtml.includes('class="gg-solutions-page with-break-before"'));
  assert.ok(completeHtml.includes('GoGermany Lösungsblatt'));
  assert.ok(completeHtml.includes('ANTW_100'));
});

test('all 4 print modes (complete, student, worksheets, solutions) strictly separate Teil 1, Worksheets, and Lösungsblatt', () => {
  const lesson = sanitizeDozentenLesson(
    {
      topic: 'Modalverben',
      level: 'A2',
      subtopic: 'Präsens & Präteritum',
      title: 'Modalverben – Niveau A2',
      lessonPart: {
        introDe: 'EINZIGARTIGER_LEKTIONSTEXT_TEIL_1',
        learningGoals: ['Modalverben im Präsens und Präteritum nutzen'],
        tables: [
          {
            title: 'Satzbau-Tabelle: Exakte Wortstellung',
            headers: [
              'Position 1',
              'Verb 1 (Position 2)',
              'Mittelfeld',
              'Satzende (Verb 2 / Infinitiv / Partizip)',
            ],
            rows: [['Ich', 'muss', 'heute pünktlich', 'kommen.']],
          },
        ],
        rules: [],
        merksaetze: ['Infinitiv immer am Satzende.'],
        typicalMistakes: [],
        examples: [],
      },
      sheets: [
        {
          sheetNumber: 1,
          totalSheets: 1,
          subtopic: 'Präsens & Präteritum',
          title: 'Übung 1: Modalverben einsetzen',
          rangeLabel: 'Aufgaben 01 – 25',
          instruction: 'Ergänzen Sie die passenden Modalverben.',
          wordBank: ['dürfen (5×)', 'können (5×)'],
          questions: [
            {
              num: '01',
              text: 'Im Lesesaal ______________ man nicht laut sprechen.',
              answer: 'GEHEIME_ANTWORT_01',
            },
          ],
        },
      ],
    },
    {
      topic: 'Modalverben',
      categoryLabel: 'Grammatik · Verben',
      level: 'A2',
      supportLang: 'de',
      includeLesson: true,
      includeExercises: true,
      includeSolutions: true,
      exerciseCount: 25,
      exerciseTypes: ['lueckentext'],
    }
  );

  const completeHtml = buildDozentenA4PrintHtml(lesson, 'complete');
  const studentHtml = buildDozentenA4PrintHtml(lesson, 'student');
  const worksheetsHtml = buildDozentenA4PrintHtml(lesson, 'worksheets');
  const solutionsHtml = buildDozentenA4PrintHtml(lesson, 'solutions');

  // 1. Komplettes Paket: Lektion + Übungsblätter + Lösungsblatt
  assert.ok(completeHtml.includes('EINZIGARTIGER_LEKTIONSTEXT_TEIL_1'));
  assert.ok(completeHtml.includes('Übung 1: Modalverben einsetzen'));
  assert.ok(completeHtml.includes('GEHEIME_ANTWORT_01'));

  // 2. Schüler-Material: Lektion + Übungsblätter, OHNE Lösungsblatt
  assert.ok(studentHtml.includes('EINZIGARTIGER_LEKTIONSTEXT_TEIL_1'));
  assert.ok(studentHtml.includes('Übung 1: Modalverben einsetzen'));
  assert.ok(!studentHtml.includes('GEHEIME_ANTWORT_01'));
  assert.ok(!studentHtml.includes('GoGermany Lösungsblatt'));

  // 3. Nur Übungsblätter: NUR Blatt 1–4, OHNE Teil 1 Lektion UND OHNE Lösungsblatt
  assert.ok(!worksheetsHtml.includes('EINZIGARTIGER_LEKTIONSTEXT_TEIL_1'));
  assert.ok(!worksheetsHtml.includes('Teil 1: Strukturierte Erklärung'));
  assert.ok(worksheetsHtml.includes('Übung 1: Modalverben einsetzen'));
  assert.ok(worksheetsHtml.includes('class="gg-a4-sheet last-page"'));
  assert.ok(!worksheetsHtml.includes('GEHEIME_ANTWORT_01'));
  assert.ok(!worksheetsHtml.includes('GoGermany Lösungsblatt'));

  // 4. Nur Lösungsblatt: NUR Lösungsschlüssel
  assert.ok(!solutionsHtml.includes('EINZIGARTIGER_LEKTIONSTEXT_TEIL_1'));
  assert.ok(!solutionsHtml.includes('class="gg-a4-sheet'));
  assert.ok(solutionsHtml.includes('GoGermany Lösungsblatt'));
  assert.ok(solutionsHtml.includes('GEHEIME_ANTWORT_01'));
});

test('Live-Editor helpers update lesson intro, wordBank, question gaps, and answers while keeping sheets & exercises synced', () => {
  assert.deepEqual(
    parseWordBankInput('dürfen (4×) · können (5×), müssen (5×); dürfen (4×)'),
    ['dürfen (4×)', 'können (5×)', 'müssen (5×)']
  );

  const initial = sanitizeDozentenLesson(
    {
      topic: 'Modalverben',
      level: 'A2',
      title: 'Modalverben A2',
      lessonPart: {
        introDe: 'Alte Einführung',
        learningGoals: [],
        rules: [],
        tables: [],
        merksaetze: ['Merksatz 1'],
        typicalMistakes: [],
        examples: [],
      },
      sheets: [
        {
          sheetNumber: 1,
          totalSheets: 1,
          subtopic: 'Präsens',
          title: 'Übung 1',
          rangeLabel: 'Aufgaben 01 – 25',
          instruction: 'Alte Anweisung',
          wordBank: ['dürfen (2×)'],
          questions: [
            { num: '01', text: 'Ich ____ heute arbeiten.', answer: 'muss' },
            { num: '02', text: 'Du ____ hier nicht parken.', answer: 'darfst' },
          ],
        },
      ],
    },
    {
      topic: 'Modalverben',
      categoryLabel: 'Grammatik · Verben',
      level: 'A2',
      supportLang: 'de',
      includeLesson: true,
      includeExercises: true,
      includeSolutions: true,
      exerciseCount: 25,
      exerciseTypes: ['lueckentext'],
    }
  );

  let edited = updateLessonHeaderAndIntro(initial, {
    title: 'Modalverben Intensiv A2',
    introDe: 'Neue bearbeitete Einführung.',
    merksaetze: ['Neuer Merksatz A', 'Neuer Merksatz B'],
  });
  edited = updateLessonSheetMeta(edited, 1, {
    title: 'Übung 1: Aktualisiert',
    instruction: 'Neue gemeinsame Arbeitsanweisung.',
    wordBank: parseWordBankInput('können (3×) · müssen (4×)'),
  });
  edited = updateLessonSheetQuestion(edited, 1, '01', {
    text: 'Wir ____ morgen früh ____ .',
    answer: 'müssen / abfahren',
    explanation: 'Satzklammer mit Infinitiv am Ende.',
  });

  assert.equal(edited.title, 'Modalverben Intensiv A2');
  assert.equal(edited.lessonPart?.introDe, 'Neue bearbeitete Einführung.');
  assert.deepEqual(edited.lessonPart?.merksaetze, ['Neuer Merksatz A', 'Neuer Merksatz B']);
  assert.equal(edited.sheets?.[0].title, 'Übung 1: Aktualisiert');
  assert.deepEqual(edited.sheets?.[0].wordBank, ['können (3×)', 'müssen (4×)']);
  assert.equal(edited.sheets?.[0].questions[0].text, 'Wir ______________ morgen früh ______________ .');
  assert.equal(edited.sheets?.[0].questions[0].answer, 'müssen / abfahren');

  // Exercises stay 100% synchronized for interactive mode and Firestore storage
  assert.equal(edited.exercises[0].prompt, 'Wir ______________ morgen früh ______________ .');
  assert.equal(edited.exercises[0].answer, 'müssen / abfahren');
  assert.equal(edited.exercises[0].blockTitle, 'Übung 1: Aktualisiert');
  assert.deepEqual(edited.exercises[0].blockWordBank, ['können (3×)', 'müssen (4×)']);

  // Print output immediately reflects live edits
  const wsHtml = buildDozentenA4PrintHtml(edited, 'worksheets');
  assert.ok(wsHtml.includes('Übung 1: Aktualisiert'));
  assert.ok(wsHtml.includes('können (3×) · müssen (4×)'));
  assert.ok(wsHtml.includes('Neue gemeinsame Arbeitsanweisung.'));
});

test('JSON backup export & import round-trips saved courses safely and rejects malformed files', () => {
  const sample = sanitizeDozentenLesson(
    {
      id: 'course_modal_01',
      topic: 'Modalverben',
      level: 'B1',
      subtopic: 'Präsens & Präteritum',
      title: 'Modalverben B1 <script>evil()</script>',
      sheets: [
        {
          sheetNumber: 1,
          totalSheets: 1,
          subtopic: 'Präsens',
          title: 'Übung 1',
          rangeLabel: 'Aufgaben 01 – 25',
          instruction: 'Ergänzen Sie.',
          wordBank: ['müssen (1×)'],
          questions: [{ num: '01', text: 'Ich ______________ gehen.', answer: 'muss' }],
        },
      ],
    },
    {
      id: 'course_modal_01',
      topic: 'Modalverben',
      categoryLabel: 'Grammatik · Verben',
      level: 'B1',
      supportLang: 'de',
      includeLesson: false,
      includeExercises: true,
      includeSolutions: true,
      exerciseCount: 25,
      exerciseTypes: ['lueckentext'],
    }
  );

  const json = serializeDozentenBackupJson([sample]);
  const restored = parseDozentenBackupJson(json);
  assert.equal(restored.length, 1);
  assert.equal(restored[0].id, 'course_modal_01');
  assert.equal(restored[0].topic, 'Modalverben');
  assert.equal(restored[0].subtopic, 'Präsens & Präteritum');
  assert.equal(restored[0].sheets?.[0].questions[0].answer, 'muss');

  // Single-lesson JSON import also works
  const singleRestored = parseDozentenBackupJson(JSON.stringify(sample));
  assert.equal(singleRestored.length, 1);
  assert.equal(singleRestored[0].topic, 'Modalverben');

  // Invalid JSON throws a clean German error
  assert.throws(() => parseDozentenBackupJson('{broken'), /kein gültiges JSON/);
  assert.throws(() => parseDozentenBackupJson('{"lessons": []}'), /keine gültigen GoGermany-Kurse/);
});






