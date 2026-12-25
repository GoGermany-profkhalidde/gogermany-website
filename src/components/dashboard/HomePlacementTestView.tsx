import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  MessageCircle,
  RotateCcw,
  Video,
  XCircle,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { PLACEMENT_TEST_QUESTIONS } from '../../data/learningCenter/proExpansionData';
import {
  buildPlacementWhatsAppHref,
  evaluateA1ToB2Placement,
  getA1ToB2PlacementQuestions,
} from '../../utils/homeLandingHubLogic';

interface HomePlacementTestViewProps {
  onBack: () => void;
  onOpenLiveCourses: () => void;
  onOpenSelfStudy: () => void;
}

export function HomePlacementTestView({
  onBack,
  onOpenLiveCourses,
  onOpenSelfStudy,
}: HomePlacementTestViewProps) {
  const questions = useMemo(
    () => getA1ToB2PlacementQuestions(PLACEMENT_TEST_QUESTIONS),
    []
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answersById, setAnswersById] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [showReview, setShowReview] = useState(false);

  const currentQuestion = questions[currentIndex];
  const answeredCount = Object.keys(answersById).length;
  const progressPercent =
    questions.length > 0
      ? Math.round((answeredCount / questions.length) * 100)
      : 0;

  const outcome = useMemo(
    () => (submitted ? evaluateA1ToB2Placement(questions, answersById) : null),
    [submitted, questions, answersById]
  );

  const handleSelectOption = (option: string) => {
    if (!currentQuestion || submitted) return;
    setAnswersById((prev) => ({
      ...prev,
      [currentQuestion.id]: option,
    }));
  };

  const handleRestart = () => {
    setAnswersById({});
    setCurrentIndex(0);
    setSubmitted(false);
    setShowReview(false);
  };

  const handleFinish = () => {
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section
      data-testid="home-placement-test-view"
      aria-label="Einstufungstest gratis (A1–B2)"
      className="space-y-6"
    >
      {/* Klarer Zurück-Button oben */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          data-testid="placement-test-back-btn"
          onClick={onBack}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] hover:bg-white/12 hover:border-[#FBBF24]/55 px-4 py-2 text-xs sm:text-sm font-extrabold text-slate-100 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
        >
          <span>← Zurück</span>
        </button>

        {!submitted && (
          <span className="text-xs font-extrabold text-slate-300 tabular-nums">
            Frage {currentIndex + 1} / {questions.length} · ~5 Min.
          </span>
        )}
      </div>

      {/* Kopfbereich */}
      <div className="rounded-2xl border border-[#F87171]/35 bg-[#1E293B]/95 p-5 sm:p-6 shadow-[0_12px_32px_rgba(0,0,0,0.32)] space-y-3">
        <div className="flex items-start gap-3.5">
          <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0F172A] text-[#F87171] border border-[#F87171]/35">
            <ClipboardCheck className="h-6 w-6" aria-hidden="true" />
          </span>
          <div className="space-y-1 min-w-0">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#FBBF24]">
              KOSTENLOS · A1 BIS B2 · SOFORTIGE AUSWERTUNG
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-white">
              Einstufungstest gratis
            </h2>
            <p
              dir="rtl"
              lang="ar"
              className="text-sm sm:text-base font-bold text-[#FBBF24] text-left"
            >
              اختبار تحديد المستوى مجانًا (A1–B2) في 5 دقائق مع التوصية الفورية
            </p>
          </div>
        </div>

        {/* Fortschrittsbalken */}
        {!submitted && (
          <div className="space-y-1.5 pt-1">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
              <span>Beantwortet: {answeredCount} von {questions.length}</span>
              <span className="text-[#FBBF24] tabular-nums">{progressPercent} %</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-[#0F172A] border border-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#EF4444] to-[#FBBF24] transition-all duration-200"
                style={{ width: `${Math.max(4, progressPercent)}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* INTERAKTIVER TEST */}
      {!submitted && currentQuestion && (
        <div
          data-testid="placement-question-card"
          className="rounded-2xl border border-white/12 bg-[#1E293B]/95 p-5 sm:p-6 shadow-[0_12px_32px_rgba(0,0,0,0.32)] space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center rounded-lg border border-[#FBBF24]/35 bg-[#FBBF24]/15 px-2.5 py-0.5 text-xs font-extrabold text-[#FBBF24]">
                Stufe {currentQuestion.level}
              </span>
              <span className="inline-flex items-center rounded-lg border border-white/12 bg-[#0F172A] px-2.5 py-0.5 text-xs font-bold text-slate-300">
                {currentQuestion.skill}
              </span>
            </div>
            <span className="text-xs font-bold text-slate-400">
              Aufgabe {currentIndex + 1} von {questions.length}
            </span>
          </div>

          <div className="space-y-2">
            <h3 className="font-display text-lg sm:text-xl font-extrabold text-white leading-relaxed">
              {currentQuestion.promptDe}
            </h3>
            <p
              dir="rtl"
              lang="ar"
              className="text-sm font-semibold text-[#FBBF24]/95 text-left"
            >
              {currentQuestion.promptAr}
            </p>
          </div>

          {/* Antwortoptionen */}
          <div
            role="radiogroup"
            aria-label={`Antwortoptionen für Aufgabe ${currentIndex + 1}`}
            className="grid grid-cols-1 sm:grid-cols-2 gap-3"
          >
            {currentQuestion.options.map((option, optionIdx) => {
              const isSelected = answersById[currentQuestion.id] === option;
              const letter = String.fromCharCode(65 + optionIdx);
              return (
                <button
                  key={option}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  data-testid={`placement-option-${optionIdx}`}
                  onClick={() => handleSelectOption(option)}
                  className={`flex items-center gap-3 rounded-xl border p-3.5 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] ${
                    isSelected
                      ? 'border-[#FBBF24] bg-[#FBBF24]/15 text-white shadow-[0_0_20px_rgba(251,191,36,0.18)]'
                      : 'border-white/12 bg-[#0F172A]/80 text-slate-200 hover:border-[#FBBF24]/50 hover:bg-[#162137]'
                  }`}
                >
                  <span
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-black ${
                      isSelected
                        ? 'bg-[#FBBF24] text-[#0B1120]'
                        : 'bg-white/10 text-slate-300'
                    }`}
                  >
                    {letter}
                  </span>
                  <span className="text-sm sm:text-base font-bold">{option}</span>
                </button>
              );
            })}
          </div>

          {/* Navigation Weiter / Zurück / Auswerten */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
            <button
              type="button"
              onClick={() => setCurrentIndex((idx) => Math.max(0, idx - 1))}
              disabled={currentIndex === 0}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] hover:bg-white/12 disabled:opacity-40 disabled:cursor-not-allowed px-4 py-2 text-xs sm:text-sm font-extrabold text-slate-200 transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Vorherige</span>
            </button>

            <div className="flex items-center gap-2.5">
              {currentIndex < questions.length - 1 ? (
                <button
                  type="button"
                  data-testid="placement-next-btn"
                  onClick={() =>
                    setCurrentIndex((idx) => Math.min(questions.length - 1, idx + 1))
                  }
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-[#FBBF24] hover:bg-[#F59E0B] px-5 py-2 text-xs sm:text-sm font-extrabold text-[#0B1120] transition-colors cursor-pointer"
                >
                  <span>Weiter</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  data-testid="placement-submit-btn"
                  onClick={handleFinish}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] px-5 py-2 text-xs sm:text-sm font-extrabold text-white shadow-[0_6px_18px_rgba(22,163,74,0.3)] transition-colors cursor-pointer"
                >
                  <Award className="h-4 w-4" aria-hidden="true" />
                  <span>Ergebnis auswerten</span>
                </button>
              )}

              {currentIndex < questions.length - 1 && answeredCount >= 4 && (
                <button
                  type="button"
                  data-testid="placement-early-submit-btn"
                  onClick={handleFinish}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-emerald-400/35 bg-emerald-500/15 hover:bg-emerald-500/25 px-3.5 py-2 text-xs font-extrabold text-emerald-200 transition-colors cursor-pointer"
                >
                  <span>Jetzt auswerten</span>
                </button>
              )}
            </div>
          </div>

          {/* Fragen-Schnellnavigation */}
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            {questions.map((q, idx) => {
              const isAnswered = Boolean(answersById[q.id]);
              const isCurrent = idx === currentIndex;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Zu Aufgabe ${idx + 1} (${q.level}) springen`}
                  className={`h-8 w-8 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${
                    isCurrent
                      ? 'bg-[#FBBF24] text-[#0B1120]'
                      : isAnswered
                        ? 'bg-emerald-500/25 text-emerald-200 border border-emerald-400/40'
                        : 'bg-[#0F172A] text-slate-400 border border-white/10 hover:border-white/30'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ERGEBNIS-ANSICHT */}
      {submitted && outcome && (
        <div
          data-testid="placement-result-card"
          className="space-y-5"
        >
          <div className="rounded-2xl border border-[#FBBF24]/45 bg-[#1E293B]/95 p-5 sm:p-6 shadow-[0_14px_36px_rgba(0,0,0,0.38)] space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-1.5">
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#FBBF24]/40 bg-[#FBBF24]/15 px-3 py-1 text-xs font-extrabold text-[#FBBF24]">
                  <Award className="h-4 w-4" aria-hidden="true" />
                  <span>Dein GoGermany Einstufungsergebnis</span>
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-black text-white">
                  {outcome.displayLevelLabelDe}
                </h3>
                <p
                  dir="rtl"
                  lang="ar"
                  className="text-sm sm:text-base font-bold text-[#FBBF24] text-left"
                >
                  {outcome.displayLevelLabelAr}
                </p>
              </div>

              <div className="rounded-2xl border border-white/15 bg-[#0F172A] px-5 py-3 text-center">
                <p className="text-2xl sm:text-3xl font-black text-[#FBBF24] tabular-nums">
                  {outcome.totalCorrect} / {outcome.totalQuestions}
                </p>
                <p className="text-xs font-bold text-slate-300 tabular-nums">
                  {outcome.overallPercentage} % richtig
                </p>
              </div>
            </div>

            {/* Detail-Auswertung pro GER-Stufe A1–B2 */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {outcome.levelBreakdown.map((stat) => (
                <div
                  key={stat.level}
                  className="rounded-xl border border-white/10 bg-[#0F172A]/85 p-3 space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-sm font-black text-white">
                      {stat.level}
                    </span>
                    <span
                      className={`text-xs font-extrabold tabular-nums ${
                        stat.percentage >= 67 ? 'text-emerald-400' : 'text-[#FBBF24]'
                      }`}
                    >
                      {stat.correct}/{stat.total}
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      className={`h-full rounded-full ${
                        stat.percentage >= 67 ? 'bg-emerald-400' : 'bg-[#FBBF24]'
                      }`}
                      style={{ width: `${stat.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Zweisprachiges Feedback */}
            <div className="rounded-xl border border-white/10 bg-[#0F172A]/75 p-4 space-y-2.5">
              <p className="text-sm leading-relaxed text-slate-100 font-medium">
                {outcome.summaryDe}
              </p>
              <p
                dir="rtl"
                lang="ar"
                className="border-t border-white/10 pt-2.5 text-sm leading-relaxed font-semibold text-[#FBBF24] text-right"
              >
                {outcome.summaryAr}
              </p>
              <p className="text-xs font-bold text-slate-300 pt-1">
                Passendes Prüfungsziel:{' '}
                <span className="text-white">{outcome.recommendedExamDe}</span>
              </p>
              <p className="text-xs font-bold text-slate-300">
                Passender Live-Kurs:{' '}
                <span className="text-[#FBBF24]">{outcome.recommendedCourse.titleDe}</span>
              </p>
            </div>

            {/* Aktionen nach dem Test */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={buildPlacementWhatsAppHref(outcome)}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="placement-whatsapp-result-btn"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] px-4 py-2 text-xs sm:text-sm font-extrabold text-white transition-colors"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Ergebnis an Prof. Khalid (WhatsApp)</span>
              </a>

              <button
                type="button"
                onClick={onOpenLiveCourses}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#FBBF24] hover:bg-[#F59E0B] px-4 py-2 text-xs sm:text-sm font-extrabold text-[#0B1120] transition-colors cursor-pointer"
              >
                <Video className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Passenden Live-Kurs ansehen</span>
              </button>

              <button
                type="button"
                onClick={onOpenSelfStudy}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] hover:bg-white/12 px-4 py-2 text-xs sm:text-sm font-extrabold text-slate-100 transition-colors cursor-pointer"
              >
                <BookOpen className="h-4 w-4 shrink-0 text-[#FBBF24]" aria-hidden="true" />
                <span>Selbstständig weiterüben</span>
              </button>

              <button
                type="button"
                data-testid="placement-restart-btn"
                onClick={handleRestart}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-white/15 bg-transparent hover:bg-white/10 px-3.5 py-2 text-xs font-extrabold text-slate-300 hover:text-white transition-colors cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Test wiederholen</span>
              </button>
            </div>
          </div>

          {/* Aufklappbare Lösungsübersicht */}
          <div className="rounded-2xl border border-white/12 bg-[#1E293B]/90 p-4 sm:p-5 space-y-3">
            <button
              type="button"
              onClick={() => setShowReview((prev) => !prev)}
              aria-expanded={showReview}
              className="flex w-full items-center justify-between text-left text-sm font-extrabold text-white cursor-pointer"
            >
              <span>Alle 12 Antworten &amp; Erklärungen anzeigen</span>
              <span className="text-xs text-[#FBBF24]">
                {showReview ? 'Ausblenden' : 'Aufklappen'}
              </span>
            </button>

            {showReview && (
              <div className="space-y-3 border-t border-white/10 pt-3">
                {questions.map((q, idx) => {
                  const chosen = answersById[q.id];
                  const isCorrect = chosen === q.correctAnswer;
                  return (
                    <div
                      key={q.id}
                      className="rounded-xl border border-white/10 bg-[#0F172A]/85 p-3.5 space-y-1.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-xs sm:text-sm font-bold text-white">
                          {idx + 1}. ({q.level}) {q.promptDe}
                        </p>
                        {isCorrect ? (
                          <CheckCircle2
                            className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                        ) : (
                          <XCircle
                            className="h-4 w-4 text-[#F87171] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                      <p className="text-xs text-slate-300">
                        Deine Antwort:{' '}
                        <span
                          className={
                            isCorrect ? 'font-bold text-emerald-300' : 'font-bold text-[#FCA5A5]'
                          }
                        >
                          {chosen ?? 'Keine Auswahl'}
                        </span>
                        {!isCorrect && (
                          <>
                            {' '}
                            · Richtig:{' '}
                            <span className="font-bold text-emerald-300">
                              {q.correctAnswer}
                            </span>
                          </>
                        )}
                      </p>
                      <p className="text-xs text-slate-300">{q.explanationDe}</p>
                      <p dir="rtl" lang="ar" className="text-xs text-[#FBBF24] text-right">
                        {q.explanationAr}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
