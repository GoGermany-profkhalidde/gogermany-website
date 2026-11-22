import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Compass,
  FileText,
  GraduationCap,
  Headphones,
  Layers,
  Mic,
  PenTool,
  Puzzle,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react';
import { getExamProviderSpec, PROVIDER_LIST } from '../../data/examProviders';
import { resolveApiUrl } from '../../utils/apiClient';
import { computePrepDashboardAnalytics } from '../../utils/prepAnalytics';
import { pickText, t } from '../../utils/i18n';
import type {
  CustomLessonRecord,
  ExamProvider,
  ExamSimulationRecord,
  Exercise,
  ExerciseProgress,
  PrepLevel,
  SkillDomain,
  SpeakingAiFeedback,
  StudentAssignment,
  UiLanguage,
  VocabMasteryRecord,
  WritingAiEvaluation,
} from '../../types/exam';

export type PrepWorkspaceTab =
  | 'dashboard'
  | 'lesen'
  | 'hoeren'
  | 'schreiben'
  | 'sprechen'
  | 'grammatik'
  | 'wortschatz'
  | 'sprachbausteine'
  | 'simulation'
  | 'tactics';

interface PrepDashboardScreenProps {
  level: PrepLevel;
  provider: ExamProvider;
  lang: UiLanguage;
  studentName?: string;
  allExercises: Exercise[];
  progressMap: Record<string, ExerciseProgress>;
  vocabMastery: Record<string, VocabMasteryRecord>;
  writingEvaluations: WritingAiEvaluation[];
  speakingEvaluations: SpeakingAiFeedback[];
  simulationHistory: ExamSimulationRecord[];
  assignments: StudentAssignment[];
  customLessons: CustomLessonRecord[];
  onBackToProviders: () => void;
  onChangeProvider: (provider: ExamProvider) => void;
  onOpenModule: (tab: PrepWorkspaceTab) => void;
  onOpenClassicCatalog: (category?: string) => void;
  onUpdateAssignmentStatus: (id: string, status: StudentAssignment['status']) => void;
  onSaveCustomLessonProgress: (lessonId: string, score: number, maxScore: number) => void;
}

const SKILL_ICONS: Record<SkillDomain, React.ReactNode> = {
  lesen: <BookOpen className="w-5 h-5" />,
  hoeren: <Headphones className="w-5 h-5" />,
  schreiben: <PenTool className="w-5 h-5" />,
  sprechen: <Mic className="w-5 h-5" />,
  grammatik: <GraduationCap className="w-5 h-5" />,
  wortschatz: <Layers className="w-5 h-5" />,
  sprachbausteine: <Puzzle className="w-5 h-5" />,
};

export const PrepDashboardScreen: React.FC<PrepDashboardScreenProps> = ({
  level,
  provider,
  lang,
  studentName,
  allExercises,
  progressMap,
  vocabMastery,
  writingEvaluations,
  speakingEvaluations,
  simulationHistory,
  assignments,
  customLessons,
  onBackToProviders,
  onChangeProvider,
  onOpenModule,
  onOpenClassicCatalog,
  onUpdateAssignmentStatus,
  onSaveCustomLessonProgress,
}) => {
  const spec = getExamProviderSpec(provider, level);
  const analytics = useMemo(
    () =>
      computePrepDashboardAnalytics({
        level,
        provider,
        allExercises,
        progressMap,
        vocabMastery,
        writingEvaluations,
        speakingEvaluations,
        simulationHistory,
        assignments,
      }),
    [
      level,
      provider,
      allExercises,
      progressMap,
      vocabMastery,
      writingEvaluations,
      speakingEvaluations,
      simulationHistory,
      assignments,
    ]
  );

  const [activeCustomLesson, setActiveCustomLesson] = useState<CustomLessonRecord | null>(null);
  const [customAnswers, setCustomAnswers] = useState<Record<number, string>>({});
  const [customChecked, setCustomChecked] = useState(false);

  const levelAssignments = useMemo(
    () => assignments.filter((a) => a.level === level),
    [assignments, level]
  );

  const levelCustomLessons = useMemo(
    () =>
      customLessons.filter(
        (l) => l.level === level && (l.providers.includes(provider) || l.providers.length === 0)
      ),
    [customLessons, level, provider]
  );

  const levelSimulations = useMemo(
    () =>
      simulationHistory
        .filter((s) => s.level === level && s.provider === provider)
        .slice(0, 5),
    [simulationHistory, level, provider]
  );

  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  // Inline viewer for a custom lesson published by Prof. Khalid
  if (activeCustomLesson) {
    const score = activeCustomLesson.questions.reduce(
      (sum, q) => sum + (customAnswers[q.number] === q.correct ? 1 : 0),
      0
    );
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <button
          type="button"
          onClick={() => {
            setActiveCustomLesson(null);
            setCustomAnswers({});
            setCustomChecked(false);
          }}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#162647] hover:text-[#C81E1E] mb-6 whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" />
          {t(lang, 'backToDashboard')}
        </button>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#C81E1E] mb-2">
            {activeCustomLesson.level} · {activeCustomLesson.module.toUpperCase()} ·{' '}
            {activeCustomLesson.durationMinutes} min
          </div>
          <h2 className="text-2xl font-bold text-slate-900">{activeCustomLesson.title}</h2>
          {activeCustomLesson.subtitle && (
            <p className="text-slate-600 mt-1">{activeCustomLesson.subtitle}</p>
          )}

          {activeCustomLesson.audioId && (
            <div className="mt-6 p-4 bg-slate-50 border border-slate-200 rounded-xl">
              <div className="text-xs font-semibold text-slate-700 mb-2">
                {lang === 'ar' ? 'الملف الصوتي للدرس' : 'Hördatei zur Lektion'}
              </div>
              <audio
                controls
                src={resolveApiUrl(`/api/audio/${activeCustomLesson.audioId}`)}
                className="w-full"
              />
            </div>
          )}

          {activeCustomLesson.bodyText && (
            <div className="mt-6 text-slate-800 leading-relaxed whitespace-pre-line text-[15px] bg-slate-50/70 border border-slate-200 rounded-xl p-5">
              {activeCustomLesson.bodyText}
            </div>
          )}

          {activeCustomLesson.arabicSupport && (
            <div
              dir="rtl"
              className="mt-4 p-4 bg-[#162647]/[0.04] border border-[#162647]/20 rounded-xl text-sm text-slate-800 leading-relaxed"
            >
              {activeCustomLesson.arabicSupport}
            </div>
          )}

          {activeCustomLesson.questions.length > 0 && (
            <div className="mt-8 space-y-5">
              <h3 className="text-lg font-bold text-slate-900">
                {lang === 'ar' ? 'الأسئلة التفاعلية' : 'Aufgaben zur Lektion'}
              </h3>
              {activeCustomLesson.questions.map((q) => {
                const chosen = customAnswers[q.number];
                return (
                  <div
                    key={q.number}
                    className="p-4 border border-slate-200 rounded-xl bg-white"
                  >
                    <p className="font-semibold text-slate-900 mb-3">
                      {q.number}. {q.prompt}
                    </p>
                    <div className="space-y-2">
                      {q.options.map((opt) => {
                        const isSelected = chosen === opt.key;
                        const isRight = customChecked && opt.key === q.correct;
                        const isWrong = customChecked && isSelected && opt.key !== q.correct;
                        return (
                          <button
                            key={opt.key}
                            type="button"
                            disabled={customChecked}
                            onClick={() =>
                              setCustomAnswers((prev) => ({ ...prev, [q.number]: opt.key }))
                            }
                            className={`w-full text-start px-3.5 py-2.5 rounded-lg border text-sm transition ${
                              isRight
                                ? 'bg-emerald-50 border-emerald-500 text-[#162647] font-semibold'
                                : isWrong
                                  ? 'bg-rose-50 border-rose-400 text-rose-900'
                                  : isSelected
                                    ? 'bg-[#162647]/5 border-[#162647] text-[#162647] font-medium'
                                    : 'bg-white border-slate-200 hover:border-[#162647]/35 text-slate-700'
                            }`}
                          >
                            <span className="font-bold uppercase me-2">{opt.key})</span>
                            {opt.text}
                          </button>
                        );
                      })}
                    </div>
                    {customChecked && q.explanation && (
                      <p className="mt-3 text-xs text-slate-600 bg-slate-50 p-2.5 rounded-lg">
                        {q.explanation}
                      </p>
                    )}
                  </div>
                );
              })}

              <div className="flex flex-wrap items-center gap-3 pt-2">
                {!customChecked ? (
                  <button
                    type="button"
                    onClick={() => {
                      setCustomChecked(true);
                      onSaveCustomLessonProgress(
                        activeCustomLesson.id,
                        score,
                        activeCustomLesson.questions.length
                      );
                    }}
                    className="px-5 py-2.5 rounded-xl bg-[#C81E1E] text-white font-semibold text-sm hover:bg-[#A81818] transition whitespace-nowrap"
                  >
                    {t(lang, 'checkAnswers')}
                  </button>
                ) : (
                  <>
                    <div className="text-sm font-bold text-emerald-700">
                      {score} / {activeCustomLesson.questions.length}{' '}
                      {lang === 'ar' ? 'إجابات صحيحة' : 'richtig'}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setCustomAnswers({});
                        setCustomChecked(false);
                      }}
                      className="px-4 py-2 rounded-xl border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-50 whitespace-nowrap"
                    >
                      {t(lang, 'reset')}
                    </button>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Dark Navy Hero & Level / Provider Selector (Unified with CatalogScreen & Reference) */}
      <section className="bg-gradient-to-br from-[#0F1B33] via-[#162647] to-[#1A2D54] border border-white/10 rounded-2xl p-6 sm:p-8 shadow-sm text-white">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FBBF24]">
              <GraduationCap className="w-4 h-4" />
              <span>
                {lang === 'ar'
                  ? `مسار التحضير الرسمي لمستوى ${level}`
                  : `GoGermany Prüfungsvorbereitung · Niveau ${level}`}
              </span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-2 tracking-tight">
              {studentName
                ? lang === 'ar'
                  ? `أهلاً ${studentName} — ${spec.officialName}`
                  : `Willkommen, ${studentName} — ${spec.officialName}`
                : spec.officialName}
            </h1>
            <p className="text-sm text-slate-300 mt-1.5 max-w-2xl">
              {pickText(lang, spec.passingRule)}
            </p>
          </div>

          {/* Strictly Separated Level Badge + Back to Step 2 Provider Selection */}
          <div className="flex flex-wrap items-center gap-2 self-start lg:self-center">
            <span className="inline-flex items-center rounded-xl border border-[#FBBF24]/40 bg-[#FBBF24]/15 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#FBBF24]">
              {lang === 'ar' ? `مسار ${level} مستقل` : `Eigener Bereich ${level}`}
            </span>
            <button
              type="button"
              onClick={onBackToProviders}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/[0.08] px-4 py-2 text-xs font-semibold text-white transition hover:border-[#FBBF24]/60 hover:text-[#FBBF24] whitespace-nowrap"
            >
              <span>{t(lang, 'changeProvider')}</span>
            </button>
          </div>
        </div>

        {/* Provider Tabs: Goethe / telc / ÖSD */}
        <div className="mt-6 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#FBBF24]/90 block mb-2">
              {t(lang, 'chooseProvider')}
            </span>
            <div className="flex flex-wrap gap-2">
              {PROVIDER_LIST.map((p) => {
                const active = provider === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => onChangeProvider(p.id)}
                    className={`px-4 py-2.5 rounded-xl border text-sm font-semibold transition whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#C81E1E] text-white border-[#C81E1E] shadow-sm'
                        : 'bg-white/[0.06] text-slate-100 border-white/15 hover:border-[#FBBF24]/60 hover:text-[#FBBF24]'
                    }`}
                  >
                    {p.label} {level}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onOpenModule('simulation')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C81E1E] text-white text-sm font-semibold hover:bg-[#A81818] transition shadow-sm whitespace-nowrap shrink-0"
            >
              <Clock className="w-4 h-4" />
              {t(lang, 'simulations')}
            </button>
            <button
              type="button"
              onClick={() => onOpenClassicCatalog()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/20 bg-white/[0.08] text-white text-sm font-semibold hover:border-[#FBBF24]/60 hover:text-[#FBBF24] transition whitespace-nowrap shrink-0"
            >
              <FileText className="w-4 h-4" />
              {t(lang, 'classicCatalog')}
            </button>
          </div>
        </div>
      </section>

      {/* KPI Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <div className="text-xs font-semibold text-slate-500">
            {t(lang, 'completedLessons')}
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-bold text-[#162647] tabular-nums">
              {analytics.completedLessonsCount}
            </span>
            <span className="text-xs font-bold text-[#C81E1E] tabular-nums">
              ({analytics.overallCompletionPct}%)
            </span>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <div className="text-xs font-semibold text-slate-500">
            {t(lang, 'averageScore')}
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-bold text-slate-900">
              {analytics.overallAverageScore > 0 ? `${analytics.overallAverageScore}%` : '—'}
            </span>
            <span className="text-xs text-slate-500">
              {lang === 'ar' ? 'عتبة النجاح 60%' : 'Bestehen ab 60 %'}
            </span>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <div className="text-xs font-semibold text-slate-500">
            {t(lang, 'openTasks')}
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-bold text-slate-900">
              {analytics.openTasksCount}
            </span>
            <span className="text-xs text-slate-500">
              {spec.shortName}
            </span>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <div className="text-xs font-semibold text-slate-500">
            {lang === 'ar' ? 'مدة الامتحان الكامل' : 'Offizielle Prüfungsdauer'}
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-bold text-slate-900">
              {spec.totalDurationMinutes}
            </span>
            <span className="text-xs text-slate-500">
              {lang === 'ar' ? 'دقيقة' : 'Minuten'}
            </span>
          </div>
        </div>
      </section>

      {/* Main 7-Skill Modules Grid */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              {t(lang, 'skillProgressTitle')}
            </h2>
            <p className="text-sm text-slate-500 mt-0.5">
              {t(lang, 'trainingMaterialNotice')}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenModule('tactics')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C81E1E] hover:text-[#A81818] whitespace-nowrap self-start sm:self-auto"
          >
            <Compass className="w-4 h-4" />
            {t(lang, 'tactics')}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {analytics.skills.map((skill) => {
            const disabled = !skill.availableForProvider;
            return (
              <button
                key={skill.skill}
                type="button"
                disabled={disabled}
                onClick={() => {
                  if (skill.skill === 'sprachbausteine') {
                    onOpenClassicCatalog('sprachbausteine-1');
                  } else {
                    onOpenModule(skill.skill);
                  }
                }}
                className={`text-start p-5 rounded-2xl border transition flex flex-col justify-between gap-4 ${
                  disabled
                    ? 'bg-slate-50 border-slate-200 opacity-65 cursor-not-allowed'
                    : 'bg-white border-slate-200 hover:border-[#162647]/40 hover:shadow-md'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        disabled
                          ? 'bg-slate-200 text-slate-500'
                          : 'bg-[#162647]/10 text-[#C81E1E]'
                      }`}
                    >
                      {SKILL_ICONS[skill.skill]}
                    </div>
                    <div>
                      <h3 className="font-bold text-[#162647] text-base">
                        {level} {pickText(lang, skill.label)}
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {disabled
                          ? lang === 'ar'
                            ? `غير مطلوب في ${spec.shortName}`
                            : `Bei ${spec.shortName} nicht geprüft`
                          : `${skill.completed} / ${skill.total} ${
                              lang === 'ar' ? 'مكتمل' : 'erledigt'
                            }`}
                      </p>
                    </div>
                  </div>
                  {!disabled && (
                    <ArrowIcon className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
                  )}
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="text-slate-500">
                      {lang === 'ar' ? 'التقدم' : 'Fortschritt'}
                    </span>
                    <span className="font-semibold text-slate-800">
                      {disabled
                        ? '—'
                        : skill.averageScore !== null
                          ? `${skill.percentage}% · Ø ${skill.averageScore}%`
                          : `${skill.percentage}%`}
                    </span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#C81E1E] rounded-full transition-all duration-300"
                      style={{ width: `${disabled ? 0 : Math.min(100, skill.percentage)}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Two-column Insights: Recommendations + Strengths/Weaknesses & Teacher Assignments */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recommendations & Strengths/Weaknesses */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-[#C81E1E]" />
            <h2 className="text-lg font-bold text-[#162647]">
              {t(lang, 'recommendations')}
            </h2>
          </div>

          <ul className="space-y-3">
            {analytics.recommendations.map((rec, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 leading-relaxed"
              >
                <Sparkles className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
                <span>{pickText(lang, rec)}</span>
              </li>
            ))}
          </ul>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#C81E1E] mb-2">
                {t(lang, 'strengths')}
              </div>
              {analytics.strengths.length === 0 ? (
                <p className="text-xs text-slate-500">
                  {lang === 'ar'
                    ? 'أنجز أول تمرينين لتظهر نقاط قوتك هنا.'
                    : 'Löse erste Übungen, um deine Stärken sichtbar zu machen.'}
                </p>
              ) : (
                <ul className="space-y-1.5">
                  {analytics.strengths.map((s) => (
                    <li
                      key={s.skill}
                      className="flex items-center justify-between text-sm text-slate-800"
                    >
                      <span className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#C81E1E]" />
                        {pickText(lang, s.label)}
                      </span>
                      <span className="font-semibold text-[#162647]">{s.averageScore}%</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-amber-700 mb-2">
                {t(lang, 'weaknesses')}
              </div>
              {analytics.weaknesses.length === 0 ? (
                <p className="text-xs text-slate-500">
                  {lang === 'ar'
                    ? 'ممتاز! جميع المهارات المنجزة في مستوى جيد.'
                    : 'Alle bearbeiteten Fertigkeiten liegen im guten Bereich.'}
                </p>
              ) : (
                <ul className="space-y-1.5">
                  {analytics.weaknesses.map((w) => (
                    <li
                      key={w.skill}
                      className="flex items-center justify-between text-sm text-slate-800"
                    >
                      <span className="flex items-center gap-1.5">
                        <Target className="w-3.5 h-3.5 text-amber-600" />
                        {pickText(lang, w.label)}
                      </span>
                      <span className="font-semibold text-slate-600">
                        {w.averageScore !== null
                          ? `${w.averageScore}%`
                          : lang === 'ar'
                            ? 'مفتوح'
                            : 'offen'}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        {/* Teacher Assignments & Recent Simulations */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-[#C81E1E]" />
              <h2 className="text-lg font-bold text-[#162647]">
                {t(lang, 'assignedByTeacher')}
              </h2>
            </div>
            <span className="text-xs font-semibold text-slate-500">
              {levelAssignments.filter((a) => a.status !== 'completed').length}{' '}
              {lang === 'ar' ? 'مفتوحة' : 'offen'}
            </span>
          </div>

          {levelAssignments.length === 0 ? (
            <p className="text-sm text-slate-500 bg-slate-50 border border-slate-200 rounded-xl p-4">
              {t(lang, 'noAssignments')}
            </p>
          ) : (
            <div className="space-y-3">
              {levelAssignments.map((asg) => (
                <div
                  key={asg.id}
                  className="p-3.5 rounded-xl border border-slate-200 flex items-start justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-slate-900">{asg.title}</div>
                    {asg.instructions && (
                      <p className="text-xs text-slate-600 mt-1">{asg.instructions}</p>
                    )}
                    <div className="text-xs text-slate-400 mt-1.5">
                      {asg.provider.toUpperCase()} {asg.level} · {asg.module}
                      {asg.dueDate ? ` · Frist: ${asg.dueDate}` : ''}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateAssignmentStatus(
                          asg.id,
                          asg.status === 'completed' ? 'open' : 'completed'
                        )
                      }
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition whitespace-nowrap ${
                        asg.status === 'completed'
                          ? 'bg-emerald-50 border-emerald-300 text-[#162647]'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-[#162647]/40'
                      }`}
                    >
                      {asg.status === 'completed'
                        ? lang === 'ar'
                          ? 'منجزة'
                          : 'Erledigt'
                        : lang === 'ar'
                          ? 'تحديد كمنجزة'
                          : 'Abhaken'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Recent Exam Simulations */}
          <div className="pt-4 border-t border-slate-100">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-slate-900">
                {lang === 'ar' ? 'آخر محاكاة للامتحان' : 'Letzte Prüfungssimulationen'}
              </h3>
              <button
                type="button"
                onClick={() => onOpenModule('simulation')}
                className="text-xs font-semibold text-[#C81E1E] hover:underline whitespace-nowrap"
              >
                {lang === 'ar' ? 'بدء محاكاة جديدة' : 'Neue Simulation'}
              </button>
            </div>
            {levelSimulations.length === 0 ? (
              <p className="text-xs text-slate-500">
                {lang === 'ar'
                  ? 'لم تقم بأي محاكاة بعد في هذا المستوى.'
                  : 'Noch keine Simulation auf diesem Niveau absolviert.'}
              </p>
            ) : (
              <div className="space-y-2">
                {levelSimulations.map((sim) => (
                  <div
                    key={sim.id}
                    className="flex items-center justify-between text-xs p-2.5 rounded-lg bg-slate-50 border border-slate-100"
                  >
                    <span className="font-semibold text-slate-800">
                      {sim.provider.toUpperCase()} {sim.level} ·{' '}
                      {sim.mode === 'complete'
                        ? lang === 'ar'
                          ? 'امتحان كامل'
                          : 'Komplett'
                        : sim.mode}
                    </span>
                    <span
                      className={`font-bold ${
                        sim.passed ? 'text-emerald-700' : 'text-amber-700'
                      }`}
                    >
                      {sim.totalPercentage}% ·{' '}
                      {sim.passed
                        ? lang === 'ar'
                          ? 'ناجح'
                          : 'Bestanden'
                        : lang === 'ar'
                          ? 'يحتاج تدريب'
                          : 'Weiter üben'}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Published Custom Lessons from Prof. Khalid */}
      {levelCustomLessons.length > 0 && (
        <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <h2 className="text-lg font-bold text-slate-900">
            {t(lang, 'customLessonsTitle')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {levelCustomLessons.map((lesson) => {
              const prog = progressMap[lesson.id];
              return (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => {
                    setActiveCustomLesson(lesson);
                    setCustomAnswers({});
                    setCustomChecked(false);
                  }}
                  className="text-start p-4 rounded-xl border border-slate-200 hover:border-[#162647]/40 hover:bg-slate-50 transition"
                >
                  <div className="text-xs font-semibold uppercase text-[#C81E1E]">
                    {lesson.module} · {lesson.durationMinutes} min
                  </div>
                  <div className="font-bold text-slate-900 mt-1">{lesson.title}</div>
                  {lesson.subtitle && (
                    <div className="text-xs text-slate-500 mt-1 line-clamp-2">
                      {lesson.subtitle}
                    </div>
                  )}
                  {prog?.completed && (
                    <div className="text-xs font-semibold text-[#C81E1E] mt-2">
                      {lang === 'ar' ? 'مكتمل' : 'Erledigt'}: {prog.score}/{prog.maxScore}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Official Provider Structure Overview */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              {lang === 'ar'
                ? `هيكل امتحان ${spec.officialName}`
                : `Prüfungsstruktur: ${spec.officialName}`}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {lang === 'ar'
                ? 'مرجع تدريبي مبني على الأوصاف الرسمية للامتحان'
                : 'Orientiert an den offiziellen Prüfungsbeschreibungen'}
            </p>
          </div>
          <span className="text-xs font-semibold text-[#C81E1E]">
            {spec.isModular
              ? lang === 'ar'
                ? 'نظام وحدات مستقلة'
                : 'Modulares Format'
              : lang === 'ar'
                ? 'كتابي + شفوي'
                : 'Schriftlich + Mündlich'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {spec.modules.map((m) => (
            <div
              key={m.id}
              className="p-4 rounded-xl bg-slate-50/70 border border-slate-200 flex flex-col justify-between gap-2"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-slate-900 text-sm">
                    {pickText(lang, m.label)}
                  </span>
                  <span className="text-xs font-semibold text-[#C81E1E] whitespace-nowrap">
                    {m.durationMinutes} min
                  </span>
                </div>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                  {pickText(lang, m.description)}
                </p>
              </div>
              <div className="text-xs text-slate-500 pt-2 border-t border-slate-200/70 flex items-center justify-between">
                <span>
                  {m.partsCount} {lang === 'ar' ? 'أجزاء' : 'Teile'}
                </span>
                <span>
                  {m.maxPoints} {lang === 'ar' ? 'نقطة' : 'Pkt.'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
