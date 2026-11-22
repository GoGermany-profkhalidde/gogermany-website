import { getExamProviderSpec } from '../data/examProviders';
import { getGrammarCourseByLevel } from '../data/grammarCourseData';
import {
  EXTENDED_LISTENING_LESSONS,
  EXTENDED_READING_LESSONS,
  SPEAKING_TASKS,
  WRITING_TASKS,
} from '../data/prepModulesData';
import { getVocabByLevelAndTopic } from '../data/vocabData';
import type {
  BilingualText,
  ExamProvider,
  ExamSimulationRecord,
  Exercise,
  ExerciseProgress,
  PrepLevel,
  SimulationModuleResult,
  SkillDomain,
  SpeakingAiFeedback,
  StudentAssignment,
  VocabMasteryRecord,
  WritingAiEvaluation,
} from '../types/exam';

export interface SkillProgressSummary {
  skill: SkillDomain;
  label: BilingualText;
  completed: number;
  total: number;
  percentage: number;
  averageScore: number | null;
  availableForProvider: boolean;
}

export interface StudentDashboardAnalytics {
  level: PrepLevel;
  provider: ExamProvider;
  overallCompletionPct: number;
  overallAverageScore: number;
  completedLessonsCount: number;
  openTasksCount: number;
  skills: SkillProgressSummary[];
  strengths: SkillProgressSummary[];
  weaknesses: SkillProgressSummary[];
  recommendations: BilingualText[];
}

const SKILL_LABELS: Record<SkillDomain, BilingualText> = {
  lesen: { de: 'Lesen', ar: 'القراءة' },
  hoeren: { de: 'Hören', ar: 'الاستماع' },
  schreiben: { de: 'Schreiben', ar: 'الكتابة' },
  sprechen: { de: 'Sprechen', ar: 'التحدث' },
  grammatik: { de: 'Grammatik', ar: 'القواعد' },
  wortschatz: { de: 'Wortschatz', ar: 'المفردات' },
  sprachbausteine: { de: 'Sprachbausteine', ar: 'تركيب اللغة' },
};

function computeScoreStats(
  ids: string[],
  progressMap: Record<string, ExerciseProgress>
): { completed: number; avgScore: number | null } {
  let completed = 0;
  let scoreSum = 0;
  let scoredCount = 0;

  for (const id of ids) {
    const p = progressMap[id];
    if (p?.completed) {
      completed += 1;
      if (p.maxScore > 0) {
        scoreSum += Math.round((p.score / p.maxScore) * 100);
        scoredCount += 1;
      }
    }
  }
  return {
    completed,
    avgScore: scoredCount > 0 ? Math.round(scoreSum / scoredCount) : null,
  };
}

export function computePrepDashboardAnalytics(input: {
  level: PrepLevel;
  provider: ExamProvider;
  allExercises: Exercise[];
  progressMap: Record<string, ExerciseProgress>;
  vocabMastery: Record<string, VocabMasteryRecord>;
  writingEvaluations: WritingAiEvaluation[];
  speakingEvaluations: SpeakingAiFeedback[];
  simulationHistory: ExamSimulationRecord[];
  assignments: StudentAssignment[];
}): StudentDashboardAnalytics {
  const {
    level,
    provider,
    allExercises,
    progressMap,
    vocabMastery,
    writingEvaluations,
    speakingEvaluations,
    assignments,
  } = input;

  const spec = getExamProviderSpec(provider, level);
  const levelExercises = allExercises.filter((e) => e.level === level);

  // Reading pool = classic lesen-1/2/3 + extended provider reading
  const lesenIds = [
    ...levelExercises
      .filter((e) => e.category.startsWith('lesen-'))
      .map((e) => e.id),
    ...EXTENDED_READING_LESSONS.filter(
      (r) => r.level === level && r.providers.includes(provider)
    ).map((r) => r.id),
  ];

  // Listening pool = classic hoeren + extended listening
  const hoerenIds = [
    ...levelExercises.filter((e) => e.category === 'hoeren').map((e) => e.id),
    ...EXTENDED_LISTENING_LESSONS.filter(
      (l) => l.level === level && l.providers.includes(provider)
    ).map((l) => l.id),
  ];

  // Writing pool = classic schreiben + extended writing tasks
  const schreibenIds = [
    ...levelExercises.filter((e) => e.category === 'schreiben').map((e) => e.id),
    ...WRITING_TASKS.filter(
      (w) => w.level === level && w.providers.includes(provider)
    ).map((w) => w.id),
  ];

  // Speaking pool = classic sprechen + multi-phase speaking tasks
  const sprechenIds = [
    ...levelExercises.filter((e) => e.category === 'sprechen').map((e) => e.id),
    ...SPEAKING_TASKS.filter(
      (s) => s.level === level && s.providers.includes(provider)
    ).map((s) => s.id),
  ];

  // Grammar pool = classic grammatik + 10-step grammar course
  const grammatikIds = [
    ...levelExercises.filter((e) => e.category === 'grammatik').map((e) => e.id),
    ...getGrammarCourseByLevel(level).map((g) => g.id),
  ];

  // Sprachbausteine pool
  const sbIds = levelExercises
    .filter((e) => e.category.startsWith('sprachbausteine-'))
    .map((e) => e.id);

  // Vocab pool
  const vocabList = getVocabByLevelAndTopic(level);
  const masteredVocab = vocabList.filter(
    (v) => vocabMastery[v.id]?.status === 'mastered'
  ).length;
  const learningVocab = vocabList.filter(
    (v) => vocabMastery[v.id]?.status === 'learning'
  ).length;

  const lesenStats = computeScoreStats(lesenIds, progressMap);
  const hoerenStats = computeScoreStats(hoerenIds, progressMap);
  const schreibenStats = computeScoreStats(schreibenIds, progressMap);
  const sprechenStats = computeScoreStats(sprechenIds, progressMap);
  const grammatikStats = computeScoreStats(grammatikIds, progressMap);
  const sbStats = computeScoreStats(sbIds, progressMap);

  // Fold AI writing & speaking evaluations into averages when present
  const levelWritingAi = writingEvaluations.filter((w) => w.level === level);
  const writingAiAvg =
    levelWritingAi.length > 0
      ? Math.round(
          levelWritingAi.reduce((a, b) => a + b.estimatedPercentage, 0) /
            levelWritingAi.length
        )
      : schreibenStats.avgScore;

  const levelSpeakingAi = speakingEvaluations.filter((s) => s.level === level);
  const speakingAiAvg =
    levelSpeakingAi.length > 0
      ? Math.round(
          levelSpeakingAi.reduce((a, b) => a + b.estimatedPercentage, 0) /
            levelSpeakingAi.length
        )
      : sprechenStats.avgScore;

  const skills: SkillProgressSummary[] = [
    {
      skill: 'lesen',
      label: SKILL_LABELS.lesen,
      completed: lesenStats.completed,
      total: lesenIds.length,
      percentage:
        lesenIds.length > 0
          ? Math.round((lesenStats.completed / lesenIds.length) * 100)
          : 0,
      averageScore: lesenStats.avgScore,
      availableForProvider: true,
    },
    {
      skill: 'hoeren',
      label: SKILL_LABELS.hoeren,
      completed: hoerenStats.completed,
      total: hoerenIds.length,
      percentage:
        hoerenIds.length > 0
          ? Math.round((hoerenStats.completed / hoerenIds.length) * 100)
          : 0,
      averageScore: hoerenStats.avgScore,
      availableForProvider: true,
    },
    {
      skill: 'schreiben',
      label: SKILL_LABELS.schreiben,
      completed: Math.max(schreibenStats.completed, levelWritingAi.length),
      total: schreibenIds.length,
      percentage:
        schreibenIds.length > 0
          ? Math.min(
              100,
              Math.round(
                (Math.max(schreibenStats.completed, levelWritingAi.length) /
                  schreibenIds.length) *
                  100
              )
            )
          : 0,
      averageScore: writingAiAvg,
      availableForProvider: true,
    },
    {
      skill: 'sprechen',
      label: SKILL_LABELS.sprechen,
      completed: Math.max(sprechenStats.completed, levelSpeakingAi.length),
      total: sprechenIds.length,
      percentage:
        sprechenIds.length > 0
          ? Math.min(
              100,
              Math.round(
                (Math.max(sprechenStats.completed, levelSpeakingAi.length) /
                  sprechenIds.length) *
                  100
              )
            )
          : 0,
      averageScore: speakingAiAvg,
      availableForProvider: true,
    },
    {
      skill: 'grammatik',
      label: SKILL_LABELS.grammatik,
      completed: grammatikStats.completed,
      total: grammatikIds.length,
      percentage:
        grammatikIds.length > 0
          ? Math.round((grammatikStats.completed / grammatikIds.length) * 100)
          : 0,
      averageScore: grammatikStats.avgScore,
      availableForProvider: true,
    },
    {
      skill: 'wortschatz',
      label: SKILL_LABELS.wortschatz,
      completed: masteredVocab,
      total: vocabList.length,
      percentage:
        vocabList.length > 0
          ? Math.round((masteredVocab / vocabList.length) * 100)
          : 0,
      averageScore:
        masteredVocab + learningVocab > 0
          ? Math.round((masteredVocab / (masteredVocab + learningVocab)) * 100)
          : null,
      availableForProvider: true,
    },
    {
      skill: 'sprachbausteine',
      label: SKILL_LABELS.sprachbausteine,
      completed: sbStats.completed,
      total: sbIds.length,
      percentage:
        sbIds.length > 0
          ? Math.round((sbStats.completed / sbIds.length) * 100)
          : 0,
      averageScore: sbStats.avgScore,
      availableForProvider: spec.includesSprachbausteine,
    },
  ];

  const activeSkills = skills.filter((s) => s.availableForProvider);
  const completedLessonsCount = activeSkills.reduce(
    (sum, s) => sum + s.completed,
    0
  );
  const totalItems = activeSkills.reduce((sum, s) => sum + s.total, 0);
  const overallCompletionPct =
    totalItems > 0 ? Math.round((completedLessonsCount / totalItems) * 100) : 0;

  const scoredSkills = activeSkills.filter((s) => s.averageScore !== null);
  const overallAverageScore =
    scoredSkills.length > 0
      ? Math.round(
          scoredSkills.reduce((sum, s) => sum + (s.averageScore ?? 0), 0) /
            scoredSkills.length
        )
      : 0;

  const strengths = scoredSkills
    .filter((s) => (s.averageScore ?? 0) >= 70)
    .sort((a, b) => (b.averageScore ?? 0) - (a.averageScore ?? 0))
    .slice(0, 3);

  const weaknesses = activeSkills
    .filter(
      (s) =>
        (s.averageScore !== null && s.averageScore < 70) ||
        (s.completed === 0 && ['lesen', 'hoeren', 'schreiben', 'sprechen'].includes(s.skill))
    )
    .sort((a, b) => (a.averageScore ?? -1) - (b.averageScore ?? -1))
    .slice(0, 3);

  const recommendations: BilingualText[] = [];
  if (weaknesses.length > 0) {
    const first = weaknesses[0];
    recommendations.push({
      de: `Fokus für ${spec.shortName}: Trainiere heute gezielt „${first.label.de}“ — dort kannst du am schnellsten Punkte gewinnen.`,
      ar: `أولوية اليوم لامتحان ${spec.shortName}: ركّز على وحدة «${first.label.ar}» لرفع نتيجتك بسرعة.`,
    });
  }
  if (spec.includesSprachbausteine && sbStats.completed < 2) {
    recommendations.push({
      de: `${spec.shortName} beinhaltet Sprachbausteine (Lückentexte): Löse 1–2 Durchläufe auf Zeit (max. 20 Min.).`,
      ar: `يتضمن امتحان ${spec.shortName} قسم Sprachbausteine: تدرّب على اختبارين بحد أقصى 20 دقيقة.`,
    });
  }
  if (levelWritingAi.length === 0) {
    recommendations.push({
      de: `Schreibe einen ${level}-Übungstext und nutze die 8-Kriterien-KI-Korrektur für direktes Feedback.`,
      ar: `اكتب نصاً تدريبياً لمستوى ${level} واستفد من التصحيح الذكي وفق 8 معايير.`,
    });
  }
  if (levelSpeakingAi.length === 0) {
    recommendations.push({
      de: `Übe 5 Minuten mit dem KI-Prüfer im Modul Sprechen, um Sicherheit für Rückfragen zu gewinnen.`,
      ar: `تدرّب 5 دقائق مع الممتحن الذكي في وحدة التحدث لاكتساب الثقة في الرد على الأسئلة.`,
    });
  }

  const openAssignmentsCount = assignments.filter(
    (a) => a.level === level && a.status !== 'completed'
  ).length;

  return {
    level,
    provider,
    overallCompletionPct,
    overallAverageScore,
    completedLessonsCount,
    openTasksCount: openAssignmentsCount + Math.max(0, 4 - Math.min(4, completedLessonsCount)),
    skills,
    strengths,
    weaknesses,
    recommendations: recommendations.slice(0, 3),
  };
}

/**
 * Evaluates an exam simulation strictly according to the selected provider's
 * passing logic (Goethe modular 60% per module, telc 60% Schriftlich + Mündlich,
 * ÖSD ZB1 modular 60% / ZB2 60% Schriftlich & Mündlich).
 */
export function evaluateProviderSimulation(input: {
  provider: ExamProvider;
  level: PrepLevel;
  modules: SimulationModuleResult[];
}): {
  totalPercentage: number;
  passed: boolean;
  summaryDe: string;
  summaryAr: string;
} {
  const { provider, level, modules } = input;
  if (modules.length === 0) {
    return {
      totalPercentage: 0,
      passed: false,
      summaryDe: 'Noch keine Module ausgewertet.',
      summaryAr: 'لم يتم تقييم أي وحدة بعد.',
    };
  }

  const avgPct = Math.round(
    modules.reduce((acc, m) => acc + m.percentage, 0) / modules.length
  );

  if (provider === 'goethe' || (provider === 'oesd' && level === 'B1')) {
    const allModulesPassed = modules.every((m) => m.percentage >= 60);
    return {
      totalPercentage: avgPct,
      passed: allModulesPassed,
      summaryDe: allModulesPassed
        ? `Alle bearbeiteten Module erreichen mindestens 60 % (Übungseinschätzung nach ${provider === 'goethe' ? 'Goethe' : 'ÖSD'}-${level}-Kriterien).`
        : 'Mindestens ein Modul liegt noch unter 60 %. Modulare Prüfungen erlauben das gezielte Wiederholen einzelner Module.',
      summaryAr: allModulesPassed
        ? 'جميع الوحدات المنجزة حققت 60% على الأقل (تقدير تدريبي وفق نظام الوحدات).'
        : 'هناك وحدة واحدة على الأقل أقل من 60%. يمكنك التركيز على إعادة التدريب عليها.',
    };
  }

  // telc B1/B2 & ÖSD B2: separate Schriftlich vs. Mündlich check (each >= 60%)
  const written = modules.filter((m) => m.moduleId !== 'sprechen');
  const oral = modules.filter((m) => m.moduleId === 'sprechen');
  const writtenPct =
    written.length > 0
      ? Math.round(written.reduce((a, b) => a + b.percentage, 0) / written.length)
      : 100;
  const oralPct =
    oral.length > 0
      ? Math.round(oral.reduce((a, b) => a + b.percentage, 0) / oral.length)
      : 100;

  const passed = writtenPct >= 60 && oralPct >= 60;
  return {
    totalPercentage: avgPct,
    passed,
    summaryDe: passed
      ? `Bestanden (Übungseinschätzung): Schriftlich ${written.length > 0 ? `${writtenPct}%` : '—'}${oral.length > 0 ? ` · Mündlich ${oralPct}%` : ''}.`
      : `Noch unter der 60-%-Grenze (${written.length > 0 ? `Schriftlich ${writtenPct}%` : ''}${oral.length > 0 ? ` · Mündlich ${oralPct}%` : ''}).`,
    summaryAr: passed
      ? `ناجح (تقدير تدريبي): الكتابي ${written.length > 0 ? `${writtenPct}%` : '—'}${oral.length > 0 ? ` · الشفوي ${oralPct}%` : ''}.`
      : `لا يزال دون عتبة 60% (${written.length > 0 ? `الكتابي ${writtenPct}%` : ''}${oral.length > 0 ? ` · الشفوي ${oralPct}%` : ''}).`,
  };
}

export function buildAssistantStudentSummary(
  analytics: StudentDashboardAnalytics
): string {
  const strong = analytics.strengths.map((s) => `${s.label.de} (${s.averageScore}%)`).join(', ');
  const weak = analytics.weaknesses
    .map((w) => `${w.label.de}${w.averageScore !== null ? ` (${w.averageScore}%)` : ' (noch offen)'}`)
    .join(', ');
  return [
    `Zielniveau: ${analytics.level}`,
    `Prüfungsformat: ${analytics.provider.toUpperCase()}`,
    `Fortschritt: ${analytics.completedLessonsCount} erledigt (${analytics.overallCompletionPct}%)`,
    analytics.overallAverageScore > 0 ? `Durchschnitt: ${analytics.overallAverageScore}%` : '',
    strong ? `Stärken: ${strong}` : '',
    weak ? `Fokus/Schwächen: ${weak}` : '',
  ]
    .filter(Boolean)
    .join(' · ');
}
