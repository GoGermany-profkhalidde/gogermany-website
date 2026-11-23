import test from 'node:test';
import assert from 'node:assert/strict';
import {
  canAccessLevel,
  computeLevelStats,
  countGermanWords,
  evaluateFormalLetter,
  evaluateModelltestGrade,
  filterExercises,
  formatTimerSeconds,
  gradeAnswerMap,
  isLevelReleased,
  RELEASED_LEVELS,
} from './examLogic';
import type { Exercise, ExerciseProgress } from '../types/exam';

test('gradeAnswerMap grades partial and complete answers accurately', () => {
  const correct = { 1: 'sondern', 2: 'seit', 3: 'wegen', 4: 'ab', 5: 'am' };
  const userPartial = { 1: 'sondern', 2: 'seit', 3: 'trotz', 4: 'ab', 5: undefined };

  const res = gradeAnswerMap(userPartial, correct);
  assert.equal(res.score, 3);
  assert.equal(res.maxScore, 5);
  assert.equal(res.percentage, 60);
  assert.equal(res.passed, true);
  assert.deepEqual(res.details, {
    1: true,
    2: true,
    3: false,
    4: true,
    5: false,
  });
});

test('countGermanWords counts whitespace-separated words cleanly', () => {
  assert.equal(countGermanWords(''), 0);
  assert.equal(countGermanWords('   \n  '), 0);
  assert.equal(countGermanWords('Sehr geehrte Damen und Herren,'), 5);
});

test('evaluateFormalLetter validates formal TELC letter structure and minimum length', () => {
  const sample = [
    'Max Mustermann',
    'Hauptstraße 12, 10115 Berlin',
    '14.05.2026',
    'Betreff: Beschwerde über die Fahrradtour',
    'Sehr geehrte Damen und Herren,',
    ...Array.from({ length: 145 }, (_, i) => (i % 10 === 0 ? 'Fahrradtour' : 'Problem')),
    'Trainer Erstattung Entschädigung.',
    'Mit freundlichen Grüßen',
    'Max Mustermann',
  ].join('\n');

  const result = evaluateFormalLetter(sample, {
    minWords: 150,
    expectedKeywords: ['Fahrradtour', 'Trainer', 'Problem'],
  });

  assert.equal(result.meetsLength, true);
  assert.equal(result.passedCount, result.totalCriteria);
});

test('evaluateFormalLetter flags missing elements in short draft', () => {
  const shortDraft = 'Hallo, die Tour war nicht gut.';
  const result = evaluateFormalLetter(shortDraft, {
    minWords: 150,
    expectedKeywords: ['Fahrradtour', 'Trainer', 'Problem'],
  });

  assert.equal(result.meetsLength, false);
  assert.ok(result.passedCount < result.totalCriteria);
  assert.equal(
    result.criteria.find((c) => c.id === 'closing')?.passed,
    false
  );
});

test('filterExercises filters by level, category, and German query', () => {
  const mockExercises = [
    { id: '1', level: 'B2', category: 'lesen-1', title: 'Umwelt' },
    { id: '2', level: 'B2', category: 'sprachbausteine-2', title: 'Theater für Kinder' },
    { id: '3', level: 'B1', category: 'sprachbausteine-1', title: 'Liebe Eva' },
  ] as Exercise[];

  assert.equal(
    filterExercises(mockExercises, { level: 'B2', category: 'alle', query: '' }).length,
    2
  );
  assert.equal(
    filterExercises(mockExercises, {
      level: 'B2',
      category: 'sprachbausteine-2',
      query: 'theater',
    }).length,
    1
  );
  assert.equal(
    filterExercises(mockExercises, { level: 'B2', category: 'lesen-alle', query: '' }).length,
    1
  );
  assert.equal(
    filterExercises(mockExercises, { level: 'B1', category: 'lesen-1', query: '' }).length,
    0
  );
  assert.equal(
    filterExercises(
      [
        ...mockExercises,
        { id: '4', level: 'A1', category: 'lesen-1', title: 'Wohnen', isExtra: true } as Exercise,
      ],
      { level: 'A1', category: 'alle', query: '', onlyExtra: true }
    ).length,
    1
  );
});

test('computeLevelStats aggregates completion, extraCount, and average percentage', () => {
  const mockExercises = [
    { id: 'a', level: 'B2' },
    { id: 'b', level: 'B2', isExtra: true },
    { id: 'c', level: 'B1' },
  ] as Exercise[];

  const progress: Record<string, ExerciseProgress> = {
    a: {
      exerciseId: 'a',
      completed: true,
      score: 8,
      maxScore: 10,
      lastUpdated: '2026-11-20',
    },
  };

  const stats = computeLevelStats(mockExercises, progress, 'B2');
  assert.equal(stats.totalExercises, 2);
  assert.equal(stats.extraCount, 1);
  assert.equal(stats.completedCount, 1);
  assert.equal(stats.completionRate, 50);
  assert.equal(stats.averagePercentage, 80);
});

test('formatTimerSeconds formats mm:ss cleanly', () => {
  assert.equal(formatTimerSeconds(1800), '30:00');
  assert.equal(formatTimerSeconds(65), '01:05');
  assert.equal(formatTimerSeconds(-5), '00:00');
});

import { ALL_EXERCISES } from '../data/exercises';

test('evaluateModelltestGrade classifies TELC grades and 60% pass threshold', () => {
  assert.equal(evaluateModelltestGrade(46, 50).passed, true);
  assert.equal(evaluateModelltestGrade(46, 50).gradeLabel, 'Sehr gut (1)');
  assert.equal(evaluateModelltestGrade(42, 50).gradeLabel, 'Gut (2)');
  assert.equal(evaluateModelltestGrade(36, 50).gradeLabel, 'Befriedigend (3)');
  assert.equal(evaluateModelltestGrade(30, 50).passed, true);
  assert.equal(evaluateModelltestGrade(30, 50).gradeLabel, 'Ausreichend / Bestanden (4)');
  assert.equal(evaluateModelltestGrade(29, 50).passed, false);
  assert.equal(evaluateModelltestGrade(29, 50).gradeLabel, 'Noch nicht bestanden');
});

test('ALL_EXERCISES has unique IDs and complete A1–C1 + Extraübungen + TELC Modelltest/Grammatik/Tipps coverage', () => {
  const seen = new Set<string>();
  const byId = new Map<string, Exercise>();
  for (const ex of ALL_EXERCISES) {
    assert.ok(ex.id.trim().length > 0, 'Exercise id must be non-empty');
    assert.ok(!seen.has(ex.id), `Duplicate exercise id: ${ex.id}`);
    seen.add(ex.id);
    byId.set(ex.id, ex);
    assert.ok(ex.title.trim().length > 0, `Missing title for ${ex.id}`);
  }

  for (const lvl of ['A1', 'A2', 'B1', 'B2', 'C1'] as const) {
    const items = ALL_EXERCISES.filter((ex) => ex.level === lvl);
    const extras = items.filter((ex) => ex.isExtra === true);
    assert.ok(items.length >= 45, `Expected >=45 modules for ${lvl}, got ${items.length}`);
    assert.ok(extras.length >= 9, `Expected >=9 Extraübungen for ${lvl}, got ${extras.length}`);

    for (const cat of [
      'lesen-1',
      'lesen-2',
      'lesen-3',
      'sprachbausteine-1',
      'sprachbausteine-2',
      'hoeren',
      'schreiben',
      'sprechen',
    ] as const) {
      const catCount = items.filter((e) => e.category === cat).length;
      assert.ok(catCount >= 3, `${lvl} ${cat} should have at least 3 exercises, got ${catCount}`);
    }

    assert.ok(
      items.filter((e) => e.category === 'modelltest').length >= 4,
      `${lvl} should have at least 4 Modelltests`
    );
    assert.ok(
      items.filter((e) => e.category === 'grammatik').length >= 6,
      `${lvl} should have at least 6 Grammatik tests`
    );
    assert.ok(
      items.filter((e) => e.category === 'tipps').length >= 2,
      `${lvl} should have at least 2 Tipps guides`
    );

    const hoerenForLvl = items.filter(
      (e): e is Extract<Exercise, { category: 'hoeren' }> => e.category === 'hoeren'
    );
    for (const part of [1, 2, 3] as const) {
      const matches = hoerenForLvl.filter((h) => h.part === part);
      assert.ok(
        matches.length >= 3,
        `${lvl} Hören Teil ${part} should have at least 3 exercises, got ${matches.length}`
      );
      for (const h of matches) {
        assert.ok(h.transcript.length >= 4, `${h.id} must have audio transcript segments`);
        const expectedStatements = part === 2 ? 10 : 5;
        assert.equal(
          h.statements.length,
          expectedStatements,
          `${h.id} (Teil ${part}) should have ${expectedStatements} statements`
        );
      }
    }
  }

  // Referential integrity for all Modelltests
  for (const ex of ALL_EXERCISES) {
    if (ex.category === 'modelltest') {
      const refs = [
        { id: ex.lesen1Id, cat: 'lesen-1' },
        { id: ex.lesen2Id, cat: 'lesen-2' },
        { id: ex.lesen3Id, cat: 'lesen-3' },
        { id: ex.sb1Id, cat: 'sprachbausteine-1' },
        { id: ex.sb2Id, cat: 'sprachbausteine-2' },
        { id: ex.hoeren1Id, cat: 'hoeren' },
        { id: ex.hoeren2Id, cat: 'hoeren' },
        { id: ex.hoeren3Id, cat: 'hoeren' },
        { id: ex.schreibenId, cat: 'schreiben' },
        { id: ex.sprechenId, cat: 'sprechen' },
      ];
      for (const r of refs) {
        const target = byId.get(r.id);
        assert.ok(target, `${ex.id} references missing id ${r.id}`);
        assert.equal(target.category, r.cat, `${ex.id} ref ${r.id} wrong category`);
        assert.equal(target.level, ex.level, `${ex.id} ref ${r.id} level mismatch`);
      }
    }
  }
});

import {
  estimateSegmentDurationMs,
  getSpeakerPitch,
  pickBestGermanVoice,
} from './audioPlayer';

test('audioPlayer helpers select German voice and differentiate speaker pitches', () => {
  const voices = [
    { name: 'English US', lang: 'en-US' },
    { name: 'Anna Standard', lang: 'de-AT' },
    { name: 'Google Deutsch', lang: 'de-DE' },
  ];
  assert.equal(pickBestGermanVoice(voices)?.name, 'Google Deutsch');
  assert.equal(pickBestGermanVoice(voices, 'Anna Standard')?.name, 'Anna Standard');
  assert.equal(pickBestGermanVoice([{ name: 'English', lang: 'en-US' }]), undefined);

  assert.ok(getSpeakerPitch('Moderatorin') > 1.0);
  assert.ok(getSpeakerPitch('Prof. Krüger') < 1.0);
  assert.equal(getSpeakerPitch('Ansage 1'), 1.0);
  assert.ok(estimateSegmentDurationMs('Hallo Welt', 1.0) >= 2800);
});

test('All exercises have valid answer keys, gap placeholders, and word bank entries', () => {
  for (const ex of ALL_EXERCISES) {
    if (ex.category === 'lesen-1') {
      const headlineKeys = new Set(ex.headlines.map((h) => h.key));
      for (const t of ex.texts) {
        assert.ok(
          headlineKeys.has(t.correctHeadline),
          `${ex.id} text ${t.number} invalid headline ${t.correctHeadline}`
        );
      }
    } else if (ex.category === 'lesen-2') {
      for (const q of ex.questions) {
        const optionKeys = new Set(q.options.map((o) => o.key));
        assert.ok(
          optionKeys.has(q.correct),
          `${ex.id} question ${q.number} invalid option ${q.correct}`
        );
      }
    } else if (ex.category === 'lesen-3') {
      const adKeys = new Set(ex.ads.map((a) => a.key));
      for (const s of ex.situations) {
        assert.ok(
          s.correctAd === 'X' || adKeys.has(s.correctAd),
          `${ex.id} situation ${s.number} invalid ad ${s.correctAd}`
        );
      }
    } else if (ex.category === 'sprachbausteine-1') {
      const joined = ex.paragraphs.join('\n');
      for (const g of ex.gaps) {
        assert.ok(
          joined.includes(`{{${g.number}}}`),
          `${ex.id} missing placeholder {{${g.number}}}`
        );
        const optionKeys = new Set(g.options.map((o) => o.key));
        assert.ok(
          optionKeys.has(g.correct),
          `${ex.id} gap ${g.number} invalid option ${g.correct}`
        );
      }
    } else if (ex.category === 'sprachbausteine-2') {
      const joined = ex.paragraphs.join('\n');
      const bank = new Set(ex.wordBank);
      for (const [gapStr, word] of Object.entries(ex.solutions)) {
        assert.ok(
          joined.includes(`{{${gapStr}}}`),
          `${ex.id} missing placeholder {{${gapStr}}}`
        );
        assert.ok(
          bank.has(word),
          `${ex.id} gap ${gapStr} word "${word}" missing from wordBank`
        );
      }
    } else if (ex.category === 'hoeren') {
      assert.ok(ex.transcript.length > 0, `${ex.id} missing transcript`);
      for (const st of ex.statements) {
        assert.ok(
          st.correct === 'richtig' || st.correct === 'falsch',
          `${ex.id} invalid statement answer`
        );
        if (typeof st.segmentIndex === 'number') {
          assert.ok(
            st.segmentIndex >= 0 && st.segmentIndex < ex.transcript.length,
            `${ex.id} statement ${st.number} segmentIndex out of bounds`
          );
        }
      }
    } else if (ex.category === 'grammatik') {
      assert.ok(ex.questions.length >= 8, `${ex.id} should have >= 8 grammar questions`);
      for (const q of ex.questions) {
        const optionKeys = new Set(q.options.map((o) => o.key));
        assert.ok(
          optionKeys.has(q.correct),
          `${ex.id} question ${q.number} invalid option ${q.correct}`
        );
      }
    } else if (ex.category === 'tipps') {
      assert.ok(ex.examStructure.length >= 2, `${ex.id} should have examStructure rows`);
      assert.ok(ex.strategies.length >= 2, `${ex.id} should have strategy blocks`);
      assert.ok(ex.checklist.length >= 3, `${ex.id} should have checklist items`);
    }
  }
});

test('RELEASED_LEVELS & canAccessLevel lock A1–C2 by default and unlock only after Admin approval', () => {
  for (const lvl of ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const) {
    assert.equal(RELEASED_LEVELS[lvl], false);
    assert.equal(isLevelReleased(lvl), false);
    // Unauthenticated visitors are locked out of all A1–C2 levels
    assert.equal(canAccessLevel(lvl, false), false);
    // Pending / rejected / paused / deleted learners are locked out
    assert.equal(canAccessLevel(lvl, true, 'student', { status: 'pending', allowedLevels: [] }), false);
    assert.equal(canAccessLevel(lvl, true, 'student', { status: 'deleted', allowedLevels: [] }), false);
    assert.equal(canAccessLevel(lvl, true, 'student', { status: 'active', allowedLevels: [] }), false);
    // Admin always has full access
    assert.equal(canAccessLevel(lvl, true, 'admin'), true);
  }

  // Selective per-level unlock by Admin
  assert.equal(
    canAccessLevel('A1', true, 'student', { status: 'active', allowedLevels: ['A1', 'B1'] }),
    true
  );
  assert.equal(
    canAccessLevel('B1', true, 'student', { status: 'active', allowedLevels: ['A1', 'B1'] }),
    true
  );
  assert.equal(
    canAccessLevel('B2', true, 'student', { status: 'active', allowedLevels: ['A1', 'B1'] }),
    false
  );
  assert.equal(
    canAccessLevel('C2', true, 'student', { status: 'active', allowedLevels: ['A1', 'B1'] }),
    false
  );
  assert.equal(
    canAccessLevel('C2', true, 'student', {
      status: 'active',
      allowedLevels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    }),
    true
  );
});

import {
  EXAM_PROVIDERS_LIST,
  getExamProviderSpec,
} from '../data/examProviders';
import {
  A1_PROVIDER_TRACKS,
  getA1ProviderExerciseIds,
} from '../data/a1ProviderTracks';

test('All 15 (provider, level) specs exist with accurate official Sprachbausteine flags', () => {
  const levels = ['A1', 'A2', 'B1', 'B2', 'C1'] as const;
  const providers = ['telc', 'goethe', 'oesd'] as const;

  assert.deepEqual(
    EXAM_PROVIDERS_LIST.map((p) => p.id),
    ['telc', 'goethe', 'oesd']
  );

  for (const provider of providers) {
    for (const level of levels) {
      const spec = getExamProviderSpec(provider, level);
      assert.equal(spec.provider, provider);
      assert.equal(spec.level, level);
      assert.ok(spec.modules.length >= 4, `${provider} ${level} must define >= 4 modules`);
      assert.ok(spec.totalDurationMinutes > 40, `${provider} ${level} duration must be positive`);
    }
  }

  // Official Sprachbausteine matrix:
  // Goethe never has Sprachbausteine; telc A1 & ÖSD A1–B1 do not; telc A2–C1 & ÖSD B2–C1 do
  for (const level of levels) {
    assert.equal(getExamProviderSpec('goethe', level).includesSprachbausteine, false);
  }
  assert.equal(getExamProviderSpec('telc', 'A1').includesSprachbausteine, false);
  for (const level of ['A2', 'B1', 'B2', 'C1'] as const) {
    assert.equal(getExamProviderSpec('telc', level).includesSprachbausteine, true);
  }
  for (const level of ['A1', 'A2', 'B1'] as const) {
    assert.equal(getExamProviderSpec('oesd', level).includesSprachbausteine, false);
  }
  for (const level of ['B2', 'C1'] as const) {
    assert.equal(getExamProviderSpec('oesd', level).includesSprachbausteine, true);
  }
});

test('telc A1, Goethe A1, and ÖSD A1 have completely separate, non-overlapping exercise IDs and full skill coverage', () => {
  const telcA1Ids = new Set(ALL_EXERCISES.filter((e) => e.level === 'A1').map((e) => e.id));
  const goetheA1Ids = getA1ProviderExerciseIds('goethe');
  const oesdA1Ids = getA1ProviderExerciseIds('oesd');

  assert.ok(telcA1Ids.size >= 45, 'telc A1 must preserve all existing A1 exercises');
  assert.ok(goetheA1Ids.length >= 7, 'Goethe A1 must provide complete Lesen/Hören/Schreiben/Sprechen/Simulation');
  assert.ok(oesdA1Ids.length >= 7, 'ÖSD A1 must provide complete Lesen/Hören/Schreiben/Sprechen/Simulation');

  const goetheSet = new Set(goetheA1Ids);
  const oesdSet = new Set(oesdA1Ids);
  assert.equal(goetheSet.size, goetheA1Ids.length, 'Goethe A1 IDs must be unique');
  assert.equal(oesdSet.size, oesdA1Ids.length, 'ÖSD A1 IDs must be unique');

  for (const id of goetheA1Ids) {
    assert.ok(id.startsWith('goethe-a1-'), `Goethe A1 id ${id} must use goethe-a1- prefix`);
    assert.ok(!telcA1Ids.has(id), `Goethe A1 id ${id} overlaps with telc A1`);
    assert.ok(!oesdSet.has(id), `Goethe A1 id ${id} overlaps with ÖSD A1`);
  }
  for (const id of oesdA1Ids) {
    assert.ok(id.startsWith('oesd-a1-'), `ÖSD A1 id ${id} must use oesd-a1- prefix`);
    assert.ok(!telcA1Ids.has(id), `ÖSD A1 id ${id} overlaps with telc A1`);
  }

  // Verify Goethe and ÖSD datasets have distinct content
  assert.notEqual(
    A1_PROVIDER_TRACKS.goethe.readingUnits[0].title,
    A1_PROVIDER_TRACKS.oesd.readingUnits[0].title
  );
  assert.notEqual(
    A1_PROVIDER_TRACKS.goethe.writingUnits[0].formTitle,
    A1_PROVIDER_TRACKS.oesd.writingUnits[0].formTitle
  );
});

