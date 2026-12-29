import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Clock,
  CheckCircle2,
  XCircle,
  Bookmark,
  BookmarkCheck,
  RotateCcw,
  Sparkles,
  Loader2,
  Type,
  Award,
  BookOpen,
  Headphones,
  PenTool,
  Mic,
  Puzzle,
  AlertTriangle,
} from 'lucide-react';
import type {
  ExamCenterAttemptRecord,
  ExamCenterMode,
  ExamCenterModelExam,
  ExamCenterQuestion,
  ExamCenterSkill,
  ExamEvaluationVerdict,
  ExamFormatDefinition,
  FontSizeScale,
  SavedExamQuestionBookmark,
  TextHighlight,
} from '../../types/examCenter';
import { PROVIDER_META } from '../../data/examCenter/formatsCatalog';
import { evaluateExamSubmission } from '../../utils/examCenterEngine';
import {
  getFontScaleClasses,
  loadExamHighlights,
  saveExamHighlights,
} from '../../utils/examCenterStorage';
import { BUILT_IN_EXAMS } from '../../data/examCenter/examsLibrary';
import { HighlightableReadingPassage } from './HighlightableReadingPassage';
import { PedagogicalExplanationCard } from './PedagogicalExplanationCard';
import { ExamListeningAudioPlayer } from './ExamListeningAudioPlayer';
import { ExamWritingPanel } from './ExamWritingPanel';
import { ExamSpeakingPanel } from './ExamSpeakingPanel';
import { usePauseSelectionTranslateInExam } from '../../hooks/useSelectionTranslate';
import {
  ExerciseBottomActions,
  ExerciseHeaderBanner,
} from '../shared/UnifiedExerciseFrame';
import {
  filterSkillItemsForProvider,
  getOesdB2LesenHint,
  resolveInitialExamSkillForProvider,
} from '../../utils/examProviderModuleRules';

interface ExamRunnerViewProps {
  exam: ExamCenterModelExam;
  format: ExamFormatDefinition;
  mode: ExamCenterMode;
  initialSkill?: ExamCenterSkill;
  fontSizeScale: FontSizeScale;
  onFontSizeChange: (scale: FontSizeScale) => void;
  bookmarks: SavedExamQuestionBookmark[];
  onToggleBookmark: (bm: SavedExamQuestionBookmark) => void;
  studentUid?: string;
  studentName?: string;
  onAttemptSaved: (attempt: ExamCenterAttemptRecord) => void;
  onBack: () => void;
}

const SKILL_META: Record<ExamCenterSkill, { label: string; icon: React.ReactNode }> = {
  lesen: { label: 'Lesen', icon: <BookOpen className="w-4 h-4" /> },
  sprachbausteine: { label: 'Sprachbausteine', icon: <Puzzle className="w-4 h-4" /> },
  hoeren: { label: 'Hören', icon: <Headphones className="w-4 h-4" /> },
  schreiben: { label: 'Schreiben', icon: <PenTool className="w-4 h-4" /> },
  sprechen: { label: 'Sprechen', icon: <Mic className="w-4 h-4" /> },
};

const FONT_SCALES: { value: FontSizeScale; label: string }[] = [
  { value: 'normal', label: 'Normal' },
  { value: 'large', label: 'Groß' },
  { value: 'xlarge', label: 'Sehr groß' },
  { value: 'xxlarge', label: 'Extra groß' },
];

export const ExamRunnerView: React.FC<ExamRunnerViewProps> = ({
  exam,
  format,
  mode,
  initialSkill,
  fontSizeScale,
  onFontSizeChange,
  bookmarks,
  onToggleBookmark,
  studentUid,
  studentName,
  onAttemptSaved,
  onBack,
}) => {
  const visibleSections = useMemo(
    () => filterSkillItemsForProvider(exam.provider, exam.sections),
    [exam.provider, exam.sections]
  );

  const [activeSkill, setActiveSkill] = useState<ExamCenterSkill>(() =>
    resolveInitialExamSkillForProvider(
      exam.provider,
      initialSkill,
      visibleSections.map((s) => s.skill)
    )
  );
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [writingDrafts, setWritingDrafts] = useState<Record<string, string>>({});
  const [writingAiScorePct, setWritingAiScorePct] = useState<number | null>(null);
  const [speakingAiScorePct, setSpeakingAiScorePct] = useState<number | null>(null);
  const [highlights, setHighlights] = useState<TextHighlight[]>(() =>
    loadExamHighlights(exam.id)
  );
  const [isSubmitted, setIsSubmitted] = useState(false);
  // Automatischer Prüfungsschutz während laufender Echtzeit-Prüfungssimulation
  usePauseSelectionTranslateInExam(mode === 'exam' && !isSubmitted, 'exam-center-simulation');
  const [verdict, setVerdict] = useState<ExamEvaluationVerdict | null>(null);
  const [retryQuestionIds, setRetryQuestionIds] = useState<string[] | null>(null);
  const [autoSubmittedOnTimeout, setAutoSubmittedOnTimeout] = useState(false);
  const timeoutSubmittedRef = useRef(false);
  const [startedAtMs] = useState<number>(() => Date.now());
  const [remainingSeconds, setRemainingSeconds] = useState<number>(
    Math.max(10, exam.estimatedMinutes) * 60
  );

  // Training mode: AI extra exercises state
  const [generatingExtra, setGeneratingExtra] = useState(false);
  const [extraError, setExtraError] = useState<string | null>(null);
  const [extraBlock, setExtraBlock] = useState<{
    passageTitle: string;
    passageText: string;
    questions: ExamCenterQuestion[];
  } | null>(null);
  const [extraAnswers, setExtraAnswers] = useState<Record<string, string>>({});

  const providerMeta = PROVIDER_META[exam.provider];
  const fontClasses = getFontScaleClasses(fontSizeScale);
  const activeSection =
    visibleSections.find((s) => s.skill === activeSkill) || visibleSections[0];

  // Persist student text highlights across task switches & post-submission
  const handleHighlightsChange = (next: TextHighlight[]) => {
    setHighlights(next);
    saveExamHighlights(exam.id, next);
  };

  // Countdown timer strictly in Modus A (Realistische Prüfung)
  useEffect(() => {
    if (mode !== 'exam' || isSubmitted) return;
    const timer = window.setInterval(() => {
      setRemainingSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [mode, isSubmitted]);

  const formatTimer = (sec: number) => {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    const pad = (n: number) => String(n).padStart(2, '0');
    return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
  };

  const allQuestions = useMemo(
    () => visibleSections.flatMap((s) => s.questions || []),
    [visibleSections]
  );

  const answeredCount = useMemo(
    () => allQuestions.filter((q) => Boolean(answers[q.id])).length,
    [allQuestions, answers]
  );

  const handleSelectAnswer = (questionId: string, optionKey: string) => {
    if (mode === 'exam' && isSubmitted) return;
    setAnswers((prev) => ({ ...prev, [questionId]: optionKey }));
  };

  const handleSubmitExam = () => {
    const evaluated = evaluateExamSubmission({
      exam,
      format,
      answers,
      writingScorePercent: writingAiScorePct,
      speakingScorePercent: speakingAiScorePct,
    });
    setVerdict(evaluated);
    setIsSubmitted(true);
    setRetryQuestionIds(null);

    const sectionScores: Record<ExamCenterSkill, number | null> = {
      lesen: null,
      sprachbausteine: null,
      hoeren: null,
      schreiben: null,
      sprechen: null,
    };
    const weakSkills: ExamCenterSkill[] = [];
    for (const s of evaluated.sectionSummaries) {
      sectionScores[s.skill] = s.percentage;
      if (s.percentage < 60) weakSkills.push(s.skill);
    }

    const attempt: ExamCenterAttemptRecord = {
      id: `att_${exam.id}_${Date.now()}`,
      uid: studentUid,
      studentName,
      examId: exam.id,
      examTitle: exam.title,
      formatId: exam.formatId,
      provider: exam.provider,
      level: exam.level,
      mode,
      completedAt: new Date().toISOString(),
      durationSeconds: Math.max(10, Math.round((Date.now() - startedAtMs) / 1000)),
      totalEarned: evaluated.totalEarned,
      totalMax: evaluated.totalMax,
      overallPercentage: evaluated.overallPercentage,
      passed: evaluated.passed,
      correctCount: evaluated.correctCount,
      wrongCount: evaluated.wrongCount,
      sectionScores,
      weakSkills,
      wrongQuestionIds: evaluated.wrongQuestionIds,
      savedHighlights: highlights,
    };
    onAttemptSaved(attempt);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const submitHandlerRef = useRef(handleSubmitExam);
  submitHandlerRef.current = handleSubmitExam;

  // Auto-submit once when exam timer reaches 00:00
  useEffect(() => {
    if (
      mode === 'exam' &&
      !isSubmitted &&
      remainingSeconds === 0 &&
      !timeoutSubmittedRef.current
    ) {
      timeoutSubmittedRef.current = true;
      setAutoSubmittedOnTimeout(true);
      submitHandlerRef.current();
    }
  }, [mode, isSubmitted, remainingSeconds]);

  const handleRetryWrongAnswers = () => {
    if (!verdict || verdict.wrongQuestionIds.length === 0) return;
    const wrongIds = [...verdict.wrongQuestionIds];
    const nextAnswers = { ...answers };
    for (const qId of wrongIds) {
      delete nextAnswers[qId];
    }
    setAnswers(nextAnswers);
    setRetryQuestionIds(wrongIds);
    setIsSubmitted(false);
    setVerdict(null);
    setAutoSubmittedOnTimeout(false);
    timeoutSubmittedRef.current = false;

    const firstSectionWithWrong = visibleSections.find((sec) =>
      (sec.questions || []).some((q) => wrongIds.includes(q.id))
    );
    if (firstSectionWithWrong) {
      setActiveSkill(firstSectionWithWrong.skill);
    }
  };

  const handleGenerateExtra = async () => {
    setExtraError(null);
    setGeneratingExtra(true);
    try {
      const targetSkill =
        activeSkill === 'schreiben' || activeSkill === 'sprechen' ? 'lesen' : activeSkill;
      const sameLevelCandidates = BUILT_IN_EXAMS.filter(
        (candidate) =>
          candidate.id !== exam.id &&
          candidate.level === exam.level &&
          candidate.sections.some(
            (s) =>
              (s.skill === targetSkill || s.skill === 'lesen') &&
              (s.passages?.length || 0) > 0 &&
              (s.questions?.length || 0) > 0
          )
      );
      const pool = sameLevelCandidates.length > 0 ? sameLevelCandidates : BUILT_IN_EXAMS.filter((c) => c.id !== exam.id);
      const pickedExam = pool[Math.floor(Math.random() * pool.length)] || exam;
      const pickedSection =
        pickedExam.sections.find(
          (s) =>
            s.skill === targetSkill &&
            (s.passages?.length || 0) > 0 &&
            (s.questions?.length || 0) > 0
        ) ||
        pickedExam.sections.find(
          (s) => (s.passages?.length || 0) > 0 && (s.questions?.length || 0) > 0
        );

      if (pickedSection && pickedSection.passages && pickedSection.questions) {
        const passage = pickedSection.passages[0];
        const matchingQs = pickedSection.questions
          .filter((q) => q.passageId === passage.id)
          .slice(0, 3)
          .map((q, idx) => ({ ...q, id: `extra-${pickedExam.id}-${q.id}-${Date.now()}`, number: idx + 1 }));
        setExtraBlock({
          passageTitle: `${passage.title} (${pickedExam.title})`,
          passageText: passage.paragraphs.join('\n\n'),
          questions: matchingQs.length > 0 ? matchingQs : pickedSection.questions.slice(0, 3),
        });
        setExtraAnswers({});
      } else {
        setExtraError('Für dieses Niveau wurden alle verfügbaren Zusatzaufgaben bereits geladen.');
      }
    } finally {
      setGeneratingExtra(false);
    }
  };

  const showExplanationsForQuestion = (q: ExamCenterQuestion): boolean => {
    if (isSubmitted) return true;
    if (mode === 'training' && Boolean(answers[q.id])) return true;
    return false;
  };

  const sectionQuestions = useMemo(() => {
    const list = activeSection?.questions || [];
    if (!retryQuestionIds) return list;
    const retrySet = new Set(retryQuestionIds);
    return list.filter((q) => retrySet.has(q.id));
  }, [activeSection, retryQuestionIds]);

  const retrySections = useMemo(() => {
    if (!retryQuestionIds) return [];
    const retrySet = new Set(retryQuestionIds);
    return visibleSections.filter((sec) =>
      (sec.questions || []).some((q) => retrySet.has(q.id))
    );
  }, [visibleSections, retryQuestionIds]);

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-16">
      {/* Sticky Provider-Authentic Exam Top Bar */}
      <div className="sticky top-0 z-30 bg-[#0B1426] text-white border-b border-white/10 shadow-md">
        <div
          className="h-1.5 w-full"
          style={{ backgroundColor: providerMeta.accentHex }}
        />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs sm:text-sm font-bold transition cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              Übersicht
            </button>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-white/15 text-amber-300">
                  {providerMeta.shortName} · {exam.level}
                </span>
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                  {mode === 'exam'
                    ? 'Komplette Prüfungssimulation'
                    : 'Einzeltraining · Ohne Zeitdruck'}
                </span>
              </div>
              <h1 className="text-sm sm:text-base font-bold truncate mt-0.5">
                {exam.title}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Font Size Switcher */}
            <div
              className="inline-flex items-center gap-1 bg-white/10 rounded-xl p-1 border border-white/15"
              role="group"
              aria-label="Schriftgröße anpassen"
            >
              <Type className="w-3.5 h-3.5 text-amber-300 ml-1.5 mr-0.5 hidden sm:block" />
              {FONT_SCALES.map((fs) => (
                <button
                  key={fs.value}
                  type="button"
                  onClick={() => onFontSizeChange(fs.value)}
                  className={`px-2 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer whitespace-nowrap shrink-0 ${
                    fontSizeScale === fs.value
                      ? 'bg-amber-400 text-[#0B1426]'
                      : 'text-slate-200 hover:bg-white/10'
                  }`}
                >
                  {fs.label}
                </button>
              ))}
            </div>

            {/* Countdown Timer in Exam Mode */}
            {mode === 'exam' && (
              <div
                data-testid="exam-countdown-timer"
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono tabular-nums text-sm font-bold border whitespace-nowrap shrink-0 ${
                  remainingSeconds < 300
                    ? 'bg-rose-600/30 border-rose-400 text-rose-100'
                    : 'bg-white/10 border-white/20 text-white'
                }`}
              >
                <Clock className="w-4 h-4 text-amber-300" />
                {formatTimer(remainingSeconds)}
              </div>
            )}

            {/* Submit Button */}
            {!isSubmitted && (
              <button
                type="button"
                data-testid="exam-submit-top-btn"
                onClick={handleSubmitExam}
                className="px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold bg-[#C81E1E] hover:bg-red-700 text-white transition cursor-pointer whitespace-nowrap shrink-0"
              >
                Prüfung abgeben & auswerten
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
        {/* Post-Submission Verdict Dashboard */}
        {isSubmitted && verdict && (
          <section
            data-testid="exam-verdict-dashboard"
            className={`rounded-2xl border-2 overflow-hidden shadow-sm ${
              verdict.passed
                ? 'border-emerald-400 bg-white'
                : 'border-rose-300 bg-white'
            }`}
          >
            {autoSubmittedOnTimeout && (
              <div className="px-6 py-2.5 bg-amber-100 border-b border-amber-300 text-amber-950 text-xs font-bold flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 text-amber-700" />
                <span>
                  Zeit abgelaufen (00:00) – Ihre Prüfung wurde automatisch abgegeben und ausgewertet.
                </span>
              </div>
            )}

            <div
              className={`px-6 py-5 flex flex-wrap items-center justify-between gap-4 ${
                verdict.passed ? 'bg-emerald-900 text-white' : 'bg-rose-900 text-white'
              }`}
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-300">
                    Offizielle Auswertung nach {format.officialName}
                  </p>
                  <span
                    data-testid="exam-grade-badge"
                    className="text-xs font-extrabold px-2.5 py-0.5 rounded-md bg-amber-400 text-[#0B1426]"
                  >
                    Note: {verdict.gradeLabelDe}
                  </span>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-white/15 text-white">
                    Bestanden ab 60 %
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold flex items-center gap-2.5 tabular-nums">
                  <Award className="w-7 h-7 text-amber-300 shrink-0" />
                  {verdict.verdictLabelDe} ({verdict.overallPercentage} %)
                </h2>
                <p dir="rtl" className="text-sm text-white/90">
                  {verdict.verdictLabelAr} · التقدير: {verdict.gradeLabelAr}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 text-center tabular-nums">
                <div className="px-4 py-2.5 rounded-xl bg-white/10 border border-white/20">
                  <p className="text-xs text-white/80">Punkte</p>
                  <p className="text-xl font-extrabold">
                    {verdict.totalEarned} / {verdict.totalMax}
                  </p>
                </div>
                <div className="px-4 py-2.5 rounded-xl bg-emerald-500/20 border border-emerald-300/30">
                  <p className="text-xs text-emerald-100">Richtig</p>
                  <p className="text-xl font-extrabold">{verdict.correctCount}</p>
                </div>
                <div className="px-4 py-2.5 rounded-xl bg-rose-500/20 border border-rose-300/30">
                  <p className="text-xs text-rose-100">Falsch</p>
                  <p className="text-xl font-extrabold">{verdict.wrongCount}</p>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-5">
              {/* Visual Pass Threshold Bar (60%) */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-slate-700 tabular-nums">
                  <span>Gesamtleistung: {verdict.overallPercentage} % ({verdict.gradeLabelDe})</span>
                  <span className={verdict.passed ? 'text-emerald-700' : 'text-rose-700'}>
                    Bestehensgrenze: 60 %
                  </span>
                </div>
                <div className="relative h-3 rounded-full bg-slate-200 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      verdict.passed ? 'bg-emerald-600' : 'bg-rose-600'
                    }`}
                    style={{ width: `${Math.min(100, Math.max(0, verdict.overallPercentage))}%` }}
                  />
                  <div
                    className="absolute top-0 bottom-0 w-0.5 bg-[#0B1426]"
                    style={{ left: '60%' }}
                    title="Bestehensgrenze 60 %"
                  />
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 space-y-1">
                <p>
                  <strong>Angewendete Bestehensregel:</strong> {verdict.ruleAppliedDe}
                </p>
                <p dir="rtl" className="text-slate-600">
                  {verdict.ruleAppliedAr}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {verdict.sectionSummaries.map((s) => (
                  <div
                    key={s.skill}
                    className={`p-4 rounded-xl border ${
                      s.passed
                        ? 'bg-emerald-50/60 border-emerald-200'
                        : 'bg-rose-50/60 border-rose-200'
                    }`}
                  >
                    <p className="text-xs font-bold uppercase text-slate-600">
                      {SKILL_META[s.skill].label}
                    </p>
                    <p className="text-2xl font-extrabold text-[#0B1426] mt-1 tabular-nums">
                      {s.percentage} %
                    </p>
                    <p className="text-xs text-slate-600 mt-0.5 tabular-nums">
                      {s.earnedPoints}/{s.maxPoints} Pkt. · {s.passed ? 'Bestanden' : 'Unter 60 %'}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                {verdict.wrongQuestionIds.length > 0 && (
                  <button
                    type="button"
                    data-testid="exam-retry-wrong-btn"
                    onClick={handleRetryWrongAnswers}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold bg-[#0B1426] text-white hover:bg-slate-800 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="w-4 h-4 text-amber-300" />
                    Falsche Antworten wiederholen ({verdict.wrongQuestionIds.length})
                  </button>
                )}

                <button
                  type="button"
                  disabled={generatingExtra}
                  onClick={handleGenerateExtra}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold bg-amber-400 text-[#0B1426] hover:bg-amber-300 disabled:opacity-50 cursor-pointer whitespace-nowrap shrink-0"
                >
                  {generatingExtra ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Sparkles className="w-4 h-4" />
                  )}
                  KI-Zusatzübungen zu diesem Thema generieren
                </button>
              </div>
            </div>
          </section>
        )}

        {/* Active Wrong-Only Retry Banner */}
        {retryQuestionIds && !isSubmitted && (
          <div
            data-testid="exam-retry-banner"
            className="rounded-2xl border-2 border-amber-400 bg-amber-50 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3"
          >
            <div className="text-sm text-amber-950">
              <p className="font-extrabold">
                Wiederholungsmodus aktiv · {retryQuestionIds.length} falsche Aufgaben gezielt neu lösen
              </p>
              <p className="text-xs text-amber-900 mt-0.5">
                Deine ausgewählten Antworten bleiben sichtbar, bis du die Prüfung erneut abgibst und auswertest.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setRetryQuestionIds(null)}
              className="px-3.5 py-2 rounded-xl text-xs font-extrabold bg-white border border-amber-400 text-amber-950 hover:bg-amber-100 transition cursor-pointer whitespace-nowrap shrink-0"
            >
              Alle Aufgaben zeigen
            </button>
          </div>
        )}

        {/* Section Tabs */}
        <div className="bg-white border border-slate-200 rounded-2xl p-2.5 shadow-xs flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {visibleSections.map((sec) => {
              const isActive = sec.skill === activeSection.skill;
              const secQCount = sec.questions?.length || 0;
              const secDone =
                secQCount > 0
                  ? (sec.questions || []).filter((q) => Boolean(answers[q.id])).length
                  : 0;
              return (
                <button
                  key={sec.id}
                  type="button"
                  data-testid={`exam-section-tab-${sec.skill}`}
                  onClick={() => setActiveSkill(sec.skill)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#0B1426] text-white shadow-xs'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {SKILL_META[sec.skill].icon}
                  <span>{SKILL_META[sec.skill].label}</span>
                  {secQCount > 0 && (
                    <span
                      className={`text-xs px-1.5 py-0.5 rounded-md tabular-nums ${
                        isActive ? 'bg-white/20 text-amber-200' : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {secDone}/{secQCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="text-xs font-semibold text-slate-600 px-2 tabular-nums">
            Beantwortete Aufgaben: <strong className="text-[#0B1426]">{answeredCount}/{allQuestions.length}</strong>
          </div>
        </div>

        {/* Full-Width Rounded Colored Section Banner */}
        <ExerciseHeaderBanner
          eyebrow={`${providerMeta.shortName} · ${exam.level} · Richtzeit: ${activeSection.durationMinutes} Min. · max. ${activeSection.maxPoints} Pkt.`}
          title={activeSection.title}
          subtitleDe={activeSection.subtitle}
          tone="navy"
        />

        {getOesdB2LesenHint(exam.provider, exam.level, activeSection.skill) && (
          <div
            data-testid="runner-oesd-b2-lesen-note"
            className="rounded-2xl border border-amber-200 bg-amber-50/90 px-4 py-3 text-xs sm:text-sm font-semibold text-[#78350F]"
          >
            {getOesdB2LesenHint(exam.provider, exam.level, activeSection.skill)}
          </div>
        )}

        {/* Active Section Body: LESEN / SPRACHBAUSTEINE / HÖREN */}
        {(activeSection.skill === 'lesen' ||
          activeSection.skill === 'sprachbausteine' ||
          activeSection.skill === 'hoeren') && (
          <div className="space-y-8">
            {retryQuestionIds && sectionQuestions.length === 0 && (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center space-y-3">
                <p className="text-sm font-bold text-[#0B1426]">
                  In diesem Prüfungsteil ({SKILL_META[activeSection.skill].label}) waren alle Aufgaben richtig.
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {retrySections.map((rs) => (
                    <button
                      key={rs.id}
                      type="button"
                      onClick={() => setActiveSkill(rs.skill)}
                      className="px-4 py-2 rounded-xl text-xs font-extrabold bg-[#0B1426] text-white hover:bg-slate-800 transition cursor-pointer"
                    >
                      Zu {SKILL_META[rs.skill].label} wechseln
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setRetryQuestionIds(null)}
                    className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 text-slate-800 hover:bg-slate-200 transition cursor-pointer"
                  >
                    Alle Aufgaben anzeigen
                  </button>
                </div>
              </div>
            )}

            {(activeSection.passages || []).map((passage) => {
              const passageQuestions = sectionQuestions.filter(
                (q) => q.passageId === passage.id
              );
              if (retryQuestionIds && passageQuestions.length === 0) {
                return null;
              }
              const evidenceQuotes = passageQuestions
                .filter((q) => showExplanationsForQuestion(q) && q.explanation.evidenceQuote)
                .map((q) => ({
                  questionNumber: q.number,
                  quote: q.explanation.evidenceQuote,
                }));

              return (
                <div key={passage.id} className="space-y-5">
                  {activeSection.skill === 'hoeren' ? (
                    <ExamListeningAudioPlayer
                      passage={passage}
                      mode={mode}
                      isSubmitted={isSubmitted}
                      fontSizeScale={fontSizeScale}
                    />
                  ) : (
                    <HighlightableReadingPassage
                      passage={passage}
                      highlights={highlights}
                      onHighlightsChange={handleHighlightsChange}
                      fontSizeScale={fontSizeScale}
                      evidenceQuotes={evidenceQuotes}
                    />
                  )}

                  {/* Questions linked to this passage */}
                  <div className="space-y-5">
                    {passageQuestions.map((q) => {
                      const chosen = answers[q.id];
                      const revealed = showExplanationsForQuestion(q);
                      const isCorrect =
                        Boolean(chosen) &&
                        chosen.toLowerCase() === q.correctKey.toLowerCase();
                      const bookmarkId = `${exam.id}:${q.id}`;
                      const isBookmarked = bookmarks.some((b) => b.id === bookmarkId);
                      const correctOpt = q.options.find(
                        (o) => o.key.toLowerCase() === q.correctKey.toLowerCase()
                      );

                      return (
                        <div
                          key={q.id}
                          className={`bg-white border border-slate-200/90 border-l-4 rounded-2xl p-5 sm:p-7 shadow-xs transition-colors ${
                            revealed
                              ? isCorrect
                                ? 'border-l-emerald-500'
                                : 'border-l-rose-500'
                              : 'border-l-[#25509A]'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3 mb-4">
                            <div className="space-y-1">
                              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                                Aufgabe {q.number} · {q.points} Punkte
                              </span>
                              <h4
                                className={`font-bold text-[#0B1426] ${fontClasses.questionPrompt}`}
                              >
                                {q.prompt}
                              </h4>
                            </div>

                            <button
                              type="button"
                              onClick={() =>
                                onToggleBookmark({
                                  id: bookmarkId,
                                  examId: exam.id,
                                  examTitle: exam.title,
                                  provider: exam.provider,
                                  level: exam.level,
                                  questionId: q.id,
                                  prompt: q.prompt,
                                  correctAnswerLabel: correctOpt
                                    ? `${correctOpt.key.toUpperCase()}) ${correctOpt.label}`
                                    : q.correctKey,
                                  savedAt: new Date().toISOString(),
                                })
                              }
                              aria-label="Aufgabe speichern"
                              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition shrink-0 cursor-pointer ${
                                isBookmarked
                                  ? 'bg-amber-50 border-amber-400 text-amber-900'
                                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                              }`}
                            >
                              {isBookmarked ? (
                                <BookmarkCheck className="w-4 h-4 text-amber-600" />
                              ) : (
                                <Bookmark className="w-4 h-4" />
                              )}
                              {isBookmarked ? 'Gespeichert' : 'Merken'}
                            </button>
                          </div>

                          <div className="space-y-2.5">
                            {q.options.map((opt) => {
                              const isSelected = chosen === opt.key;
                              const isOptCorrect =
                                opt.key.toLowerCase() === q.correctKey.toLowerCase();

                              let styleClass =
                                'border-slate-200 bg-white hover:bg-slate-50 text-slate-900';
                              if (revealed) {
                                if (isOptCorrect) {
                                  styleClass =
                                    'border-emerald-500 bg-emerald-50 text-emerald-950 ring-1 ring-emerald-500';
                                } else if (isSelected && !isOptCorrect) {
                                  styleClass =
                                    'border-rose-500 bg-rose-50 text-rose-950 ring-1 ring-rose-500';
                                }
                              } else if (isSelected) {
                                styleClass =
                                  'border-[#0B1426] bg-[#0B1426]/5 text-[#0B1426] ring-1 ring-[#0B1426]';
                              }

                              return (
                                <button
                                  key={opt.key}
                                  type="button"
                                  onClick={() => handleSelectAnswer(q.id, opt.key)}
                                  className={`w-full min-h-[48px] text-left px-4 py-3.5 rounded-xl border-2 transition flex items-center justify-between gap-3 cursor-pointer text-[16px] leading-relaxed ${styleClass} ${fontClasses.optionText}`}
                                >
                                  <span className="flex items-start gap-3">
                                    <span className="w-7 h-7 rounded-lg bg-slate-100 border border-slate-300 text-slate-900 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 uppercase">
                                      {opt.key}
                                    </span>
                                    <span className="font-medium">{opt.label}</span>
                                  </span>

                                  {revealed && isOptCorrect && (
                                    <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                                  )}
                                  {revealed && isSelected && !isOptCorrect && (
                                    <XCircle className="w-5 h-5 text-rose-700 shrink-0" />
                                  )}
                                </button>
                              );
                            })}
                          </div>

                          {/* 10-Point Pedagogical Explanation + Arabic Toggle */}
                          {revealed && (
                            <PedagogicalExplanationCard
                              question={q}
                              studentAnswerKey={chosen}
                              fontSizeScale={fontSizeScale}
                            />
                          )}

                          {revealed && !isCorrect && mode === 'training' && (
                            <p className="text-xs text-slate-500 mt-2">
                              Tipp: Schauen Sie oben im Lesetext auf die grün hervorgehobene Textstelle („Beleg #{q.number}“).
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Active Section Body: SCHREIBEN */}
        {activeSection.skill === 'schreiben' && (
          <div className="space-y-6">
            {(activeSection.writingTasks || []).map((wt) => (
              <ExamWritingPanel
                key={wt.id}
                task={wt}
                level={exam.level}
                provider={exam.provider}
                formatName={format.officialName}
                mode={mode}
                isSubmitted={isSubmitted}
                fontSizeScale={fontSizeScale}
                value={writingDrafts[wt.id] || ''}
                onChange={(txt) =>
                  setWritingDrafts((prev) => ({ ...prev, [wt.id]: txt }))
                }
                onScoreUpdate={(pct) => setWritingAiScorePct(pct)}
              />
            ))}
          </div>
        )}

        {/* Active Section Body: SPRECHEN */}
        {activeSection.skill === 'sprechen' && activeSection.speakingTask && (
          <ExamSpeakingPanel
            task={activeSection.speakingTask}
            level={exam.level}
            provider={exam.provider}
            formatName={format.officialName}
            mode={mode}
            isSubmitted={isSubmitted}
            fontSizeScale={fontSizeScale}
            onScoreUpdate={(pct) => setSpeakingAiScorePct(pct)}
          />
        )}

        {/* Training Mode Local Bonus Exercises Loader */}
        {(mode === 'training' || isSubmitted) && (
          <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-bold text-lg text-[#0B1426]">
                  Zusätzliche Trainingsaufgaben ({format.shortName})
                </h3>
                <p className="text-sm text-slate-600">
                  Laden Sie sofort weitere passende Prüfungsaufgaben für Niveau {exam.level} mit 10-Punkte-Erklärungen – 100 % lokal im Browser.
                </p>
              </div>
              <button
                type="button"
                disabled={generatingExtra}
                onClick={handleGenerateExtra}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm bg-[#0B1426] text-white hover:bg-slate-800 disabled:opacity-50 cursor-pointer"
              >
                {generatingExtra ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Sparkles className="w-4 h-4 text-amber-300" />
                )}
                {generatingExtra ? 'Aufgaben werden geladen…' : 'Weitere Trainingsaufgaben laden'}
              </button>
            </div>

            {extraError && (
              <p className="text-sm text-rose-700 bg-rose-50 border border-rose-200 rounded-xl p-3">
                {extraError}
              </p>
            )}

            {extraBlock && (
              <div className="space-y-5 pt-2 border-t border-slate-200">
                <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <p className="text-xs font-bold uppercase text-amber-700">
                    Bonus-Trainingspassage · {format.shortName}
                  </p>
                  <h4 className="font-bold text-xl text-[#0B1426]">{extraBlock.passageTitle}</h4>
                  <p className={`whitespace-pre-line text-slate-900 ${fontClasses.readingBody}`}>
                    {extraBlock.passageText}
                  </p>
                </div>

                {extraBlock.questions.map((eq) => {
                  const chosen = extraAnswers[eq.id];
                  return (
                    <div key={eq.id} className="p-5 rounded-xl border border-slate-200 bg-white space-y-3">
                      <h5 className={`font-bold text-[#0B1426] ${fontClasses.questionPrompt}`}>
                        Zusatzaufgabe {eq.number}: {eq.prompt}
                      </h5>
                      <div className="space-y-2">
                        {eq.options.map((opt) => (
                          <button
                            key={opt.key}
                            type="button"
                            onClick={() =>
                              setExtraAnswers((prev) => ({ ...prev, [eq.id]: opt.key }))
                            }
                            className={`w-full text-left px-4 py-3 rounded-xl border-2 transition cursor-pointer ${
                              chosen
                                ? opt.key === eq.correctKey
                                  ? 'border-emerald-500 bg-emerald-50 text-emerald-950'
                                  : chosen === opt.key
                                    ? 'border-rose-500 bg-rose-50 text-rose-950'
                                    : 'border-slate-200 bg-white text-slate-700'
                                : 'border-slate-200 hover:bg-slate-50 text-slate-900'
                            } ${fontClasses.optionText}`}
                          >
                            <strong className="uppercase mr-2">{opt.key})</strong> {opt.label}
                          </button>
                        ))}
                      </div>
                      {chosen && (
                        <PedagogicalExplanationCard
                          question={eq}
                          studentAnswerKey={chosen}
                          fontSizeScale={fontSizeScale}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* Three Centered Bottom Action Buttons */}
        <ExerciseBottomActions
          isEvaluated={isSubmitted}
          answeredCount={answeredCount}
          totalCount={allQuestions.length}
          submitTestId="exam-submit-bottom-btn"
          onSubmit={handleSubmitExam}
          onReset={() => {
            setAnswers({});
            setIsSubmitted(false);
            setVerdict(null);
            setRetryQuestionIds(null);
            setAutoSubmittedOnTimeout(false);
            timeoutSubmittedRef.current = false;
            setRemainingSeconds(Math.max(10, exam.estimatedMinutes) * 60);
          }}
          onBackToHome={onBack}
        />
      </div>
    </div>
  );
};
