import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  CloudCheck,
  Eye,
  FileText,
  HardDrive,
  Headphones,
  Mic,
  Pause,
  PenLine,
  Play,
  Printer,
  RotateCcw,
  Square,
  Volume2,
  XCircle,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import type { UserProfile } from '../../types/account';
import type { ExamCenterProvider } from '../../types/examCenter';
import type { LiveCefrLevel } from '../../types/liveAiGenerator';
import {
  buildModelTestCatalog,
  clearModelTestProgress,
  computeModelTestModuleBadges,
  countModelTestWords,
  createEmptyModelTestState,
  evaluateModelTestSimulation,
  formatCountdownSeconds,
  hasSavedModelTestProgress,
  loadModelTestProgress,
  saveModelTestProgress,
  type ModelTestModuleId,
  type ModelTestSavedState,
} from '../../utils/reusableModelTestLogic';
import { ModelTestPrintModal } from './ModelTestPrintModal';

export interface ReusableModelTestSectionProps {
  provider: ExamCenterProvider;
  level: LiveCefrLevel;
  currentUser?: UserProfile | null;
  onRecordResult?: (scorePercent: number, completedUnits: number) => void;
}

function renderModuleIcon(moduleId: ModelTestModuleId, className = 'h-4 w-4') {
  switch (moduleId) {
    case 'lesen':
      return <BookOpen className={className} aria-hidden="true" />;
    case 'hoeren':
      return <Headphones className={className} aria-hidden="true" />;
    case 'schreiben':
      return <PenLine className={className} aria-hidden="true" />;
    case 'sprechen':
      return <Mic className={className} aria-hidden="true" />;
  }
}

export function ReusableModelTestSection({
  provider,
  level,
  currentUser = null,
  onRecordResult,
}: ReusableModelTestSectionProps) {
  const catalog = useMemo(() => buildModelTestCatalog(provider, level), [provider, level]);
  const [selectedTestId, setSelectedTestId] = useState<string>(() => catalog[0].id);

  useEffect(() => {
    setSelectedTestId(catalog[0].id);
  }, [catalog]);

  const activeTest = useMemo(
    () => catalog.find((item) => item.id === selectedTestId) ?? catalog[0],
    [catalog, selectedTestId]
  );

  const moduleBadges = useMemo(() => computeModelTestModuleBadges(activeTest), [activeTest]);

  const [isSimulatorOpen, setIsSimulatorOpen] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('autostart') === '1';
  });
  const [activeModule, setActiveModule] = useState<ModelTestModuleId>('lesen');
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [openTranscripts, setOpenTranscripts] = useState<Record<string, boolean>>({});
  const [openModelAnswers, setOpenModelAnswers] = useState<Record<string, boolean>>({});
  const [speakingPartId, setSpeakingPartId] = useState<string | null>(null);
  const [showPrintModal, setShowPrintModal] = useState(false);

  const [savedState, setSavedState] = useState<ModelTestSavedState>(() =>
    loadModelTestProgress(provider, level, catalog[0].id, catalog[0].totalDurationMinutes)
  );

  // Hydrate persisted state when provider, level, or active model test changes
  useEffect(() => {
    const loaded = loadModelTestProgress(
      provider,
      level,
      activeTest.id,
      activeTest.totalDurationMinutes
    );
    setSavedState(loaded);
    setIsTimerRunning(false);
    setOpenTranscripts({});
    setOpenModelAnswers({});
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setSpeakingPartId(null);
    }
  }, [provider, level, activeTest.id, activeTest.totalDurationMinutes]);

  // Auto-save to localStorage whenever answers/checklists/timer change
  useEffect(() => {
    saveModelTestProgress(provider, level, activeTest.id, savedState);
  }, [provider, level, activeTest.id, savedState]);

  // Countdown Timer (runs only when simulator is open & timer is active)
  useEffect(() => {
    if (!isSimulatorOpen || !isTimerRunning) return;
    const interval = window.setInterval(() => {
      setSavedState((prev) => {
        if (prev.remainingSeconds <= 1) {
          setIsTimerRunning(false);
          return {
            ...prev,
            remainingSeconds: 0,
            updatedAtIso: new Date().toISOString(),
          };
        }
        return {
          ...prev,
          remainingSeconds: prev.remainingSeconds - 1,
        };
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isSimulatorOpen, isTimerRunning]);

  const stopSpeech = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingPartId(null);
  }, []);

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, [stopSpeech]);

  const evaluation = useMemo(
    () => evaluateModelTestSimulation(activeTest, savedState),
    [activeTest, savedState]
  );

  const hasProgress = useMemo(() => hasSavedModelTestProgress(savedState), [savedState]);

  const syncScoreToHost = useCallback(
    (nextState: ModelTestSavedState) => {
      if (!onRecordResult) return;
      const nextEval = evaluateModelTestSimulation(activeTest, nextState);
      onRecordResult(nextEval.overallPercent, Math.max(1, nextEval.passedModulesCount));
    },
    [activeTest, onRecordResult]
  );

  const handleStartTest = () => {
    setIsSimulatorOpen(true);
    setIsTimerRunning(true);
  };

  const handleResetEntireTest = () => {
    stopSpeech();
    clearModelTestProgress(provider, level, activeTest.id);
    const fresh = createEmptyModelTestState(activeTest.totalDurationMinutes);
    setSavedState(fresh);
    setIsTimerRunning(false);
  };

  const handleSelectReading = (questionId: string, optionKey: string) => {
    setSavedState((prev) => ({
      ...prev,
      readingAnswers: { ...prev.readingAnswers, [questionId]: optionKey },
      updatedAtIso: new Date().toISOString(),
    }));
  };

  const handleSelectListening = (questionId: string, optionKey: string) => {
    setSavedState((prev) => ({
      ...prev,
      listeningAnswers: { ...prev.listeningAnswers, [questionId]: optionKey },
      updatedAtIso: new Date().toISOString(),
    }));
  };

  const handleEvaluateReading = () => {
    const nextState: ModelTestSavedState = {
      ...savedState,
      evaluatedReading: true,
      updatedAtIso: new Date().toISOString(),
    };
    setSavedState(nextState);
    syncScoreToHost(nextState);
  };

  const handleEvaluateListening = () => {
    const nextState: ModelTestSavedState = {
      ...savedState,
      evaluatedListening: true,
      updatedAtIso: new Date().toISOString(),
    };
    setSavedState(nextState);
    syncScoreToHost(nextState);
  };

  const handleWritingDraftChange = (taskId: string, text: string) => {
    setSavedState((prev) => ({
      ...prev,
      writingDrafts: { ...prev.writingDrafts, [taskId]: text },
      updatedAtIso: new Date().toISOString(),
    }));
  };

  const handleToggleWritingChecklist = (itemId: string) => {
    const nextState: ModelTestSavedState = {
      ...savedState,
      writingChecklist: {
        ...savedState.writingChecklist,
        [itemId]: !savedState.writingChecklist[itemId],
      },
      updatedAtIso: new Date().toISOString(),
    };
    setSavedState(nextState);
    syncScoreToHost(nextState);
  };

  const handleToggleSpeakingChecklist = (itemId: string) => {
    const nextState: ModelTestSavedState = {
      ...savedState,
      speakingChecklist: {
        ...savedState.speakingChecklist,
        [itemId]: !savedState.speakingChecklist[itemId],
      },
      updatedAtIso: new Date().toISOString(),
    };
    setSavedState(nextState);
    syncScoreToHost(nextState);
  };

  const handleOpenOverallSummary = () => {
    const nextState: ModelTestSavedState = {
      ...savedState,
      evaluatedReading: true,
      evaluatedListening: true,
      showSummary: true,
      updatedAtIso: new Date().toISOString(),
    };
    setSavedState(nextState);
    setIsTimerRunning(false);
    syncScoreToHost(nextState);
  };

  const handleSpeakTranscript = (partId: string, lines: ReadonlyArray<{ speaker: string; text: string }>) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (speakingPartId === partId) {
      stopSpeech();
      return;
    }
    window.speechSynthesis.cancel();
    const spokenText = lines.map((line) => `${line.speaker}: ${line.text}`).join(' ');
    const utterance = new SpeechSynthesisUtterance(spokenText);
    utterance.lang = 'de-DE';
    utterance.rate = 0.95;
    utterance.onend = () => setSpeakingPartId(null);
    utterance.onerror = () => setSpeakingPartId(null);
    setSpeakingPartId(partId);
    window.speechSynthesis.speak(utterance);
  };

  const readingQuestionsTotal = evaluation.modules.lesen.total;
  const listeningQuestionsTotal = evaluation.modules.hoeren.total;

  return (
    <section
      id="modelltest-probetest"
      data-testid="reusable-model-test-section"
      aria-labelledby="reusable-model-test-heading"
      className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden"
    >
      {/* ================================================================= */}
      {/* 1. EINSTIEGSKARTE (EXAKT IM SAUBEREN PROBETEST-STIL)               */}
      {/* ================================================================= */}
      <div className="p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            {/* Top Kicker Row: Small "Probetest" badge + quiet typographic exam metadata */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                data-testid="model-test-probetest-badge"
                className="inline-flex items-center rounded-full bg-[#FEF9C3] border border-[#EAB308]/45 px-3 py-1 text-xs font-extrabold text-[#854D0E] whitespace-nowrap shrink-0"
              >
                {activeTest.badgeDe}
              </span>
              <span className="text-xs font-semibold text-slate-500 tabular-nums">
                {activeTest.officialReferenceDe} · ca. {activeTest.totalDurationMinutes} Min. ·
                60-%-Orientierung
              </span>
            </div>

            {/* Dynamic Heading ("Modelltest B1 ÖSD" / "Modelltest B1 telc" / "Modelltest B1 Goethe") */}
            <div className="space-y-1.5">
              <h2
                id="reusable-model-test-heading"
                data-testid="model-test-title"
                className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F2B5B] text-balance"
              >
                {activeTest.titleDe}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {activeTest.shortDescriptionDe}
              </p>
            </div>
          </div>

          {/* Optional Variant Selector (when provider+level offers multiple complete model tests, e.g. ÖSD B1 Tests 1–4) */}
          {catalog.length > 1 && (
            <div
              role="group"
              aria-label="Modelltest-Variante wählen"
              className="flex flex-wrap items-center gap-1.5 rounded-xl bg-slate-100 p-1 shrink-0 self-start"
            >
              {catalog.map((variant) => {
                const isSelected = variant.id === activeTest.id;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    data-testid={`model-test-variant-${variant.variantNumber}`}
                    onClick={() => setSelectedTestId(variant.id)}
                    className={`min-h-[34px] rounded-lg px-3 py-1.5 text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? 'bg-[#0F2B5B] text-white shadow-2xs'
                        : 'text-slate-600 hover:text-[#0F2B5B]'
                    }`}
                  >
                    Test {variant.variantNumber}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* 4 Pill-Badges mit Icons: Lesen, Hören (inkl. Transkript-Fallback), Schreiben, Sprechen */}
        <div
          data-testid="model-test-module-badges"
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3"
        >
          {moduleBadges.map((badge) => {
            const modEval = evaluation.modules[badge.id];
            const isModuleActive = isSimulatorOpen && activeModule === badge.id;
            return (
              <button
                key={badge.id}
                type="button"
                data-testid={`model-test-badge-${badge.id}`}
                onClick={() => {
                  setActiveModule(badge.id);
                  if (!isSimulatorOpen) {
                    setIsSimulatorOpen(true);
                    setIsTimerRunning(true);
                  }
                }}
                className={`flex items-center gap-3 rounded-full border px-4 py-2.5 text-left transition-colors cursor-pointer ${
                  isModuleActive
                    ? 'border-[#0F2B5B] bg-[#EFF6FF] text-[#0F2B5B]'
                    : 'border-slate-200 bg-[#F8FAFC] hover:border-[#0F2B5B]/45 hover:bg-white text-[#0F2B5B]'
                }`}
              >
                <span
                  className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                    isModuleActive
                      ? 'bg-[#0F2B5B] text-[#FDE68A]'
                      : 'bg-white border border-slate-200 text-[#0F2B5B]'
                  }`}
                >
                  {renderModuleIcon(badge.id, 'h-4 w-4')}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-extrabold text-[#0F2B5B] truncate">
                      {badge.labelDe}
                    </span>
                    <span className="text-[11px] font-bold text-slate-500 tabular-nums shrink-0">
                      {badge.durationMin} Min.
                    </span>
                  </div>
                  <p className="text-xs font-medium text-slate-600 truncate tabular-nums">
                    {badge.countSummaryDe}
                    {modEval.answeredCount > 0 ? ` · ${modEval.percent}%` : ''}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* GoGermany Access / Persistence Notice (Guest-friendly localStorage + optional Account Sync, NO blocking banner) */}
        <div
          data-testid="model-test-access-notice"
          className="rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3.5 flex flex-wrap items-center justify-between gap-3"
        >
          <div className="flex items-start gap-3 min-w-0">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white border border-slate-200 text-[#0F2B5B] mt-0.5">
              {currentUser ? (
                <CloudCheck className="h-4 w-4 text-emerald-700" aria-hidden="true" />
              ) : (
                <HardDrive className="h-4 w-4 text-[#0F2B5B]" aria-hidden="true" />
              )}
            </span>
            <div className="space-y-0.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
              {currentUser ? (
                <p>
                  <strong className="text-[#0F2B5B]">
                    Eingeloggt als {currentUser.fullName || currentUser.email}:
                  </strong>{' '}
                  Dein Fortschritt wird automatisch lokal gespeichert und mit deinem
                  GoGermany-Konto synchronisiert.
                </p>
              ) : (
                <p>
                  <strong className="text-[#0F2B5B]">Gast-Testmodus auf gogermany.club:</strong>{' '}
                  Alle 4 Module sind sofort ohne Anmeldung spielbar. Dein Fortschritt wird lokal im
                  Browser (localStorage) gespeichert — mit einem kostenlosen Konto synchronisierst
                  du deine Ergebnisse optional geräteübergreifend.
                </p>
              )}
              {hasProgress && (
                <p className="text-xs font-bold text-emerald-800 tabular-nums">
                  Gespeicherter Stand vorhanden: Aktuell {evaluation.overallPercent}% Gesamtstand
                  ({evaluation.completedActionsCount} bearbeitete Punkte)
                </p>
              )}
            </div>
          </div>

          {hasProgress && (
            <button
              type="button"
              onClick={handleResetEntireTest}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Stand zurücksetzen</span>
            </button>
          )}
        </div>

        {/* Primary CTA Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              data-testid="model-test-start-btn"
              onClick={handleStartTest}
              className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-xl bg-[#0F2B5B] hover:bg-[#163870] px-6 py-3 text-sm font-extrabold text-white shadow-xs transition-colors cursor-pointer whitespace-nowrap"
            >
              <Play className="h-4 w-4 text-[#FDE68A]" aria-hidden="true" />
              <span>
                {isSimulatorOpen
                  ? 'Simulator aktiv — weiter bearbeiten'
                  : hasProgress
                    ? 'Starten Sie den Test (Fortsetzen)'
                    : 'Starten Sie den Test'}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              data-testid="model-test-print-btn"
              onClick={() => setShowPrintModal(true)}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 px-4 py-2.5 text-xs sm:text-sm font-extrabold text-[#0F2B5B] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Printer className="h-4 w-4 text-[#9A6F00]" aria-hidden="true" />
              <span>SW-Lösungsblatt (PDF)</span>
            </button>
          </div>

          {isSimulatorOpen && (
            <button
              type="button"
              onClick={() => {
                setIsSimulatorOpen(false);
                setIsTimerRunning(false);
              }}
              className="text-xs font-bold text-slate-500 hover:text-[#0F2B5B] underline cursor-pointer whitespace-nowrap"
            >
              Simulator einklappen
            </button>
          )}
        </div>
      </div>

      {/* ================================================================= */}
      {/* 2. INTERAKTIVER 4-MODUL-SIMULATOR MIT TIMER & AUSWERTUNG          */}
      {/* ================================================================= */}
      {isSimulatorOpen && (
        <div
          data-testid="reusable-model-test-simulator"
          className="border-t border-slate-200 bg-[#F8FAFC]/70 p-5 sm:p-7 space-y-6"
        >
          {/* Sticky-style Simulator Control & Timer Bar */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <div
                data-testid="model-test-timer-display"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0F2B5B] text-white px-3.5 py-2 text-sm font-extrabold font-mono tabular-nums"
              >
                <Clock className="h-4 w-4 text-[#FDE68A]" aria-hidden="true" />
                <span>{formatCountdownSeconds(savedState.remainingSeconds)}</span>
              </div>

              <button
                type="button"
                data-testid="model-test-timer-toggle"
                onClick={() => setIsTimerRunning((prev) => !prev)}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 px-3 py-1.5 text-xs font-extrabold text-[#0F2B5B] cursor-pointer whitespace-nowrap"
              >
                {isTimerRunning ? (
                  <>
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Timer starten</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() =>
                  setSavedState((prev) => ({
                    ...prev,
                    remainingSeconds: activeTest.totalDurationMinutes * 60,
                  }))
                }
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700 cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Zeit zurücksetzen</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                data-testid="model-test-overall-eval-btn"
                onClick={handleOpenOverallSummary}
                className="inline-flex min-h-[38px] items-center gap-2 rounded-xl bg-[#EAB308] hover:bg-[#D4AF37] px-4 py-2 text-xs font-extrabold text-[#0F2B5B] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Award className="h-4 w-4" aria-hidden="true" />
                <span>Gesamtergebnis &amp; 60-%-Check</span>
              </button>

              <button
                type="button"
                onClick={() => setShowPrintModal(true)}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 px-3.5 py-2 text-xs font-extrabold text-[#0F2B5B] cursor-pointer whitespace-nowrap"
              >
                <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Lösungsblatt (SW)</span>
              </button>
            </div>
          </div>

          {/* 4 Switchable Module Tabs */}
          <div
            role="tablist"
            aria-label="Module im Modelltest wechseln"
            className="grid grid-cols-2 lg:grid-cols-4 gap-2.5"
          >
            {moduleBadges.map((badge) => {
              const active = activeModule === badge.id;
              const modEval = evaluation.modules[badge.id];
              return (
                <button
                  key={badge.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-testid={`model-test-tab-${badge.id}`}
                  onClick={() => setActiveModule(badge.id)}
                  className={`rounded-xl border px-4 py-3 text-left transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                    active
                      ? 'border-[#0F2B5B] bg-[#0F2B5B] text-white shadow-xs'
                      : 'border-slate-200 bg-white text-[#0F2B5B] hover:border-[#0F2B5B]/45'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                        active ? 'bg-white/15 text-[#FDE68A]' : 'bg-slate-100 text-[#0F2B5B]'
                      }`}
                    >
                      {renderModuleIcon(badge.id)}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-extrabold truncate">{badge.labelDe}</p>
                      <p
                        className={`text-[11px] truncate tabular-nums ${
                          active ? 'text-blue-100' : 'text-slate-500'
                        }`}
                      >
                        {badge.durationMin} Min. · {modEval.answeredCount}/{modEval.total}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`text-xs font-extrabold tabular-nums shrink-0 ${
                      active ? 'text-[#FDE68A]' : 'text-[#0F2B5B]'
                    }`}
                  >
                    {modEval.percent}%
                  </span>
                </button>
              );
            })}
          </div>

          {/* OVERALL EVALUATION SUMMARY CARD (60-%-ORIENTIERUNG) */}
          {savedState.showSummary && (
            <div
              data-testid="model-test-overall-summary"
              className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 shadow-2xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div className="space-y-1">
                  <p className="text-xs font-bold text-slate-500">
                    Gesamtauswertung · {activeTest.titleDe} ({activeTest.variantLabelDe})
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#0F2B5B] tabular-nums">
                    Gesamtergebnis: {evaluation.overallPercent} %
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Orientierungswert: ab 60 % bestanden ({evaluation.passedModulesCount} von 4
                    Modulen aktuell ≥ 60 %).
                  </p>
                </div>

                <div
                  data-testid="model-test-pass-status"
                  className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs sm:text-sm font-extrabold ${
                    evaluation.passedOverall
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                      : 'border-amber-300 bg-amber-50 text-amber-950'
                  }`}
                >
                  {evaluation.passedOverall ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                  ) : (
                    <Award className="h-4 w-4 text-amber-700" aria-hidden="true" />
                  )}
                  <span>
                    {evaluation.passedOverall
                      ? 'Bestanden (≥ 60-%-Orientierung erreicht)'
                      : 'Noch unter 60 % — gezielt nacharbeiten'}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {(['lesen', 'hoeren', 'schreiben', 'sprechen'] as const).map((modId) => {
                  const mod = evaluation.modules[modId];
                  return (
                    <div
                      key={modId}
                      data-testid={`model-test-summary-card-${modId}`}
                      className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-2.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0F2B5B]">
                          {renderModuleIcon(modId, 'h-3.5 w-3.5')}
                          <span>{mod.labelDe}</span>
                        </span>
                        <span className="text-sm font-extrabold text-[#0F2B5B] tabular-nums">
                          {mod.percent} %
                        </span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-200 ${
                            mod.passed ? 'bg-emerald-600' : 'bg-[#0F2B5B]'
                          }`}
                          style={{ width: `${mod.percent}%` }}
                        />
                      </div>
                      <div className="flex items-center justify-between text-[11px] font-semibold text-slate-600 tabular-nums">
                        <span>
                          {mod.isAutoGraded
                            ? `${mod.earned}/${mod.total} richtig`
                            : `${mod.earned}/${mod.total} Checkliste`}
                        </span>
                        <span
                          className={mod.passed ? 'text-emerald-700 font-bold' : 'text-amber-800'}
                        >
                          {mod.passed ? '≥ 60 % ✓' : '< 60 %'}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ================= MODULE 1: LESEN ================= */}
          {activeModule === 'lesen' && (
            <div data-testid="model-test-panel-lesen" className="space-y-5">
              {savedState.evaluatedReading && (
                <div
                  data-testid="model-test-lesen-result-banner"
                  className={`rounded-xl border p-4 flex flex-wrap items-center justify-between gap-3 ${
                    evaluation.modules.lesen.passed
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                      : 'border-amber-300 bg-amber-50 text-amber-950'
                  }`}
                >
                  <div className="space-y-0.5">
                    <p className="text-sm font-extrabold tabular-nums">
                      Auswertung Lesen: {evaluation.modules.lesen.earned} von{' '}
                      {evaluation.modules.lesen.total} Punkten ({evaluation.modules.lesen.percent} %)
                    </p>
                    <p className="text-xs">
                      {evaluation.modules.lesen.passed
                        ? '60-%-Orientierung erreicht — starke Leistung im Leseverstehen.'
                        : 'Noch unter 60 % — prüfe die Erklärungen direkt bei jeder Aufgabe.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveModule('hoeren')}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-[#0F2B5B] text-white px-3.5 py-1.5 text-xs font-extrabold cursor-pointer whitespace-nowrap"
                  >
                    <span>Weiter zu Hören</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              )}

              {activeTest.readingParts.map((part) => (
                <article
                  key={part.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 space-y-4"
                >
                  <div className="space-y-1 border-b border-slate-100 pb-3">
                    <p className="text-xs font-extrabold text-[#9A6F00]">
                      Lesen · {part.title}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600">{part.instruction}</p>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-2.5">
                    <h4 className="font-display text-sm sm:text-base font-extrabold text-[#0F2B5B]">
                      {part.textHeading}
                    </h4>
                    {part.paragraphs.map((para, idx) => (
                      <p key={idx} className="text-sm text-slate-700 leading-relaxed">
                        {para}
                      </p>
                    ))}
                  </div>

                  <div className="space-y-3">
                    {part.questions.map((q) => {
                      const chosen = savedState.readingAnswers[q.id] ?? '';
                      const detail = savedState.evaluatedReading
                        ? evaluation.modules.lesen.questionDetails?.[q.id]
                        : undefined;
                      return (
                        <div
                          key={q.id}
                          className={`rounded-xl border p-4 space-y-2.5 ${
                            detail
                              ? detail.isCorrect
                                ? 'border-emerald-300 bg-emerald-50/40'
                                : 'border-rose-300 bg-rose-50/40'
                              : 'border-slate-200 bg-white'
                          }`}
                        >
                          <p className="text-sm font-bold text-[#0F2B5B]">
                            <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#0F2B5B] text-white text-xs font-extrabold mr-2 tabular-nums">
                              {q.number}
                            </span>
                            {q.prompt}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {q.options.map((opt) => {
                              const isSelected = chosen === opt.key;
                              const isCorrectOpt = detail && opt.key === q.correctKey;
                              return (
                                <button
                                  key={opt.key}
                                  type="button"
                                  data-testid={`mt-lesen-${q.id}-${opt.key}`}
                                  onClick={() => handleSelectReading(q.id, opt.key)}
                                  className={`min-h-[38px] rounded-lg border px-3.5 py-2 text-xs sm:text-sm font-semibold text-left transition-colors cursor-pointer ${
                                    isCorrectOpt
                                      ? 'border-emerald-600 bg-emerald-100 text-emerald-950 font-bold'
                                      : isSelected
                                        ? 'border-[#0F2B5B] bg-[#0F2B5B] text-white'
                                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-[#0F2B5B]/50 hover:bg-white'
                                  }`}
                                >
                                  {opt.label}
                                </button>
                              );
                            })}
                          </div>
                          {detail && (
                            <div className="flex items-start gap-2 pt-1 text-xs text-slate-700">
                              {detail.isCorrect ? (
                                <CheckCircle2
                                  className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5"
                                  aria-hidden="true"
                                />
                              ) : (
                                <XCircle
                                  className="h-4 w-4 text-rose-600 shrink-0 mt-0.5"
                                  aria-hidden="true"
                                />
                              )}
                              <p>
                                <strong className="text-[#0F2B5B]">
                                  {detail.isCorrect ? 'Richtig:' : `Lösung ${q.correctKey}:`}
                                </strong>{' '}
                                {q.explanationDe}
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </article>
              ))}

              <div className="rounded-xl border border-slate-200 bg-white p-4 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs sm:text-sm text-slate-600 tabular-nums">
                  Beantwortet:{' '}
                  <strong className="text-[#0F2B5B]">
                    {evaluation.modules.lesen.answeredCount} / {readingQuestionsTotal}
                  </strong>{' '}
                  Aufgaben
                </p>
                <button
                  type="button"
                  data-testid="model-test-eval-lesen-btn"
                  onClick={handleEvaluateReading}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#0F2B5B] hover:bg-[#163870] px-4 py-2 text-xs sm:text-sm font-extrabold text-white cursor-pointer whitespace-nowrap"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#FDE68A]" aria-hidden="true" />
                  <span>Lesen auswerten &amp; Lösungen zeigen</span>
                </button>
              </div>
            </div>
          )}

          {/* ================= MODULE 2: HÖREN (INKL. TRANSKRIPT-FALLBACK) ================= */}
          {activeModule === 'hoeren' && (
            <div data-testid="model-test-panel-hoeren" className="space-y-5">
              {savedState.evaluatedListening && (
                <div
                  data-testid="model-test-hoeren-result-banner"
                  className={`rounded-xl border p-4 flex flex-wrap items-center justify-between gap-3 ${
                    evaluation.modules.hoeren.passed
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                      : 'border-amber-300 bg-amber-50 text-amber-950'
                  }`}
                >
                  <div className="space-y-0.5">
                    <p className="text-sm font-extrabold tabular-nums">
                      Auswertung Hören: {evaluation.modules.hoeren.earned} von{' '}
                      {evaluation.modules.hoeren.total} Punkten ({evaluation.modules.hoeren.percent}{' '}
                      %)
                    </p>
                    <p className="text-xs">
                      {evaluation.modules.hoeren.passed
                        ? '60-%-Orientierung erreicht — du kannst direkt mit Schreiben weitermachen.'
                        : 'Nutze das aufklappbare Transkript als Hörtext-Kontrolle.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveModule('schreiben')}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-[#0F2B5B] text-white px-3.5 py-1.5 text-xs font-extrabold cursor-pointer whitespace-nowrap"
                  >
                    <span>Weiter zu Schreiben</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              )}

              {activeTest.listeningParts.map((part) => {
                const isOpen = Boolean(openTranscripts[part.id]);
                const isSpeaking = speakingPartId === part.id;
                return (
                  <article
                    key={part.id}
                    className="rounded-xl border border-slate-200 bg-white p-5 space-y-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
                      <div className="space-y-1">
                        <p className="text-xs font-extrabold text-[#9A6F00]">
                          Hören · {part.title}
                        </p>
                        <p className="text-xs sm:text-sm text-slate-600">{part.instruction}</p>
                        <p className="text-xs font-semibold text-[#0F2B5B]">
                          Situation: {part.situation}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleSpeakTranscript(part.id, part.transcriptLines)}
                        className="inline-flex min-h-[38px] items-center gap-2 rounded-xl border border-[#0F2B5B]/25 bg-[#F8FAFC] hover:bg-slate-100 px-3.5 py-2 text-xs font-extrabold text-[#0F2B5B] cursor-pointer whitespace-nowrap shrink-0"
                      >
                        {isSpeaking ? (
                          <>
                            <Square className="h-3.5 w-3.5 text-rose-600" aria-hidden="true" />
                            <span>Vorlesen stoppen</span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="h-4 w-4 text-[#0F2B5B]" aria-hidden="true" />
                            <span>Hörtext abspielen (DE)</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* Offline Transcript Fallback */}
                    <div className="rounded-xl border border-amber-200 bg-amber-50/50 overflow-hidden">
                      <button
                        type="button"
                        data-testid={`mt-transcript-toggle-${part.partNumber}`}
                        aria-expanded={isOpen}
                        onClick={() =>
                          setOpenTranscripts((prev) => ({ ...prev, [part.id]: !prev[part.id] }))
                        }
                        className="w-full px-4 py-3 flex items-center justify-between gap-2 text-left text-xs font-extrabold text-[#854D0E] hover:bg-amber-100/50 transition-colors cursor-pointer"
                      >
                        <span className="inline-flex items-center gap-2">
                          <FileText className="h-4 w-4" aria-hidden="true" />
                          <span>
                            {isOpen
                              ? `Transkript-Fallback ausblenden (Teil ${part.partNumber})`
                              : `Transkript-Fallback anzeigen (Teil ${part.partNumber})`}
                          </span>
                        </span>
                        {isOpen ? (
                          <ChevronUp className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                      {isOpen && (
                        <div
                          data-testid={`mt-transcript-body-${part.partNumber}`}
                          className="border-t border-amber-200/70 bg-white px-4 py-3.5 space-y-2"
                        >
                          <p className="text-xs font-extrabold text-[#0F2B5B]">
                            {part.transcriptTitle}
                          </p>
                          {part.transcriptLines.map((line, idx) => (
                            <p key={idx} className="text-sm text-slate-700 leading-relaxed">
                              <strong className="text-[#0F2B5B]">{line.speaker}:</strong>{' '}
                              {line.text}
                            </p>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="space-y-3">
                      {part.questions.map((q) => {
                        const chosen = savedState.listeningAnswers[q.id] ?? '';
                        const detail = savedState.evaluatedListening
                          ? evaluation.modules.hoeren.questionDetails?.[q.id]
                          : undefined;
                        return (
                          <div
                            key={q.id}
                            className={`rounded-xl border p-4 space-y-2.5 ${
                              detail
                                ? detail.isCorrect
                                  ? 'border-emerald-300 bg-emerald-50/40'
                                  : 'border-rose-300 bg-rose-50/40'
                                : 'border-slate-200 bg-white'
                            }`}
                          >
                            <p className="text-sm font-bold text-[#0F2B5B]">
                              <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#0F2B5B] text-white text-xs font-extrabold mr-2 tabular-nums">
                                {q.number}
                              </span>
                              {q.prompt}
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {q.options.map((opt) => {
                                const isSelected = chosen === opt.key;
                                const isCorrectOpt = detail && opt.key === q.correctKey;
                                return (
                                  <button
                                    key={opt.key}
                                    type="button"
                                    data-testid={`mt-hoeren-${q.id}-${opt.key}`}
                                    onClick={() => handleSelectListening(q.id, opt.key)}
                                    className={`min-h-[38px] rounded-lg border px-3.5 py-2 text-xs sm:text-sm font-semibold text-left transition-colors cursor-pointer ${
                                      isCorrectOpt
                                        ? 'border-emerald-600 bg-emerald-100 text-emerald-950 font-bold'
                                        : isSelected
                                          ? 'border-[#0F2B5B] bg-[#0F2B5B] text-white'
                                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-[#0F2B5B]/50 hover:bg-white'
                                    }`}
                                  >
                                    {opt.label}
                                  </button>
                                );
                              })}
                            </div>
                            {detail && (
                              <div className="flex items-start gap-2 pt-1 text-xs text-slate-700">
                                {detail.isCorrect ? (
                                  <CheckCircle2
                                    className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5"
                                    aria-hidden="true"
                                  />
                                ) : (
                                  <XCircle
                                    className="h-4 w-4 text-rose-600 shrink-0 mt-0.5"
                                    aria-hidden="true"
                                  />
                                )}
                                <p>
                                  <strong className="text-[#0F2B5B]">
                                    {detail.isCorrect ? 'Richtig:' : `Lösung ${q.correctKey}:`}
                                  </strong>{' '}
                                  {q.explanationDe}
                                </p>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </article>
                );
              })}

              <div className="rounded-xl border border-slate-200 bg-white p-4 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs sm:text-sm text-slate-600 tabular-nums">
                  Beantwortet:{' '}
                  <strong className="text-[#0F2B5B]">
                    {evaluation.modules.hoeren.answeredCount} / {listeningQuestionsTotal}
                  </strong>{' '}
                  Aufgaben
                </p>
                <button
                  type="button"
                  data-testid="model-test-eval-hoeren-btn"
                  onClick={handleEvaluateListening}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#0F2B5B] hover:bg-[#163870] px-4 py-2 text-xs sm:text-sm font-extrabold text-white cursor-pointer whitespace-nowrap"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#FDE68A]" aria-hidden="true" />
                  <span>Hören auswerten &amp; Lösungen zeigen</span>
                </button>
              </div>
            </div>
          )}

          {/* ================= MODULE 3: SCHREIBEN ================= */}
          {activeModule === 'schreiben' && (
            <div data-testid="model-test-panel-schreiben" className="space-y-5">
              {activeTest.writingTasks.map((task) => {
                const draft = savedState.writingDrafts[task.id] ?? '';
                const words = countModelTestWords(draft);
                const isModelOpen = Boolean(openModelAnswers[task.id]);
                return (
                  <article
                    key={task.id}
                    className="rounded-xl border border-slate-200 bg-white p-5 space-y-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-100 pb-3">
                      <div className="space-y-1">
                        <p className="text-xs font-extrabold text-[#9A6F00]">
                          Schreiben · {task.durationHint}
                        </p>
                        <h4 className="font-display text-base font-extrabold text-[#0F2B5B]">
                          {task.title}
                        </h4>
                      </div>
                      <span
                        className={`rounded-lg border px-2.5 py-1 text-xs font-extrabold tabular-nums ${
                          words >= task.targetWords
                            ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                            : 'border-slate-200 bg-slate-50 text-slate-700'
                        }`}
                      >
                        Wörter: {words} / Ziel ca. {task.targetWords}
                      </span>
                    </div>

                    <p className="text-sm text-slate-700 leading-relaxed">{task.situation}</p>

                    <ul className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-1.5 text-sm text-slate-700">
                      {task.points.map((pt, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="font-extrabold text-[#9A6F00]">•</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>

                    <label className="block space-y-1.5">
                      <span className="text-xs font-bold text-slate-600">
                        Dein Textentwurf (automatisch im Browser gespeichert):
                      </span>
                      <textarea
                        rows={6}
                        data-testid={`mt-writing-textarea-${task.taskNumber}`}
                        value={draft}
                        onChange={(e) => handleWritingDraftChange(task.id, e.target.value)}
                        placeholder="Schreibe hier deine Antwort zu allen Inhaltspunkten..."
                        className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:border-[#0F2B5B] focus:outline-none focus:ring-2 focus:ring-[#0F2B5B]/15"
                      />
                    </label>

                    {/* Self-Assessment Checklist (feeds Schreiben %) */}
                    <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-2.5">
                      <p className="text-xs font-extrabold text-[#0F2B5B]">
                        Selbstbewertungs-Checkliste (zählt direkt für dein Schreiben-Ergebnis):
                      </p>
                      <div className="space-y-2">
                        {task.checklist.map((item) => (
                          <label
                            key={item.id}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 cursor-pointer"
                          >
                            <input
                              type="checkbox"
                              data-testid={`mt-writing-check-${item.id}`}
                              checked={Boolean(savedState.writingChecklist[item.id])}
                              onChange={() => handleToggleWritingChecklist(item.id)}
                              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#0F2B5B]"
                            />
                            <span>{item.labelDe}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <button
                        type="button"
                        data-testid={`mt-writing-model-btn-${task.taskNumber}`}
                        onClick={() =>
                          setOpenModelAnswers((prev) => ({ ...prev, [task.id]: !prev[task.id] }))
                        }
                        className="inline-flex min-h-[38px] items-center gap-2 rounded-xl border border-[#0F2B5B]/25 bg-[#F8FAFC] hover:bg-slate-100 px-3.5 py-2 text-xs font-extrabold text-[#0F2B5B] cursor-pointer"
                      >
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          {isModelOpen ? 'Musterlösung ausblenden' : 'Musterlösung anzeigen'}
                        </span>
                      </button>

                      {isModelOpen && (
                        <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 space-y-2">
                          <p className="text-xs font-extrabold text-emerald-900">
                            Musterlösung ({task.title})
                          </p>
                          <pre className="whitespace-pre-wrap font-sans text-sm text-slate-800 leading-relaxed">
                            {task.modelAnswer}
                          </pre>
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveModule('sprechen')}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#0F2B5B] hover:bg-[#163870] px-4 py-2 text-xs sm:text-sm font-extrabold text-white cursor-pointer whitespace-nowrap"
                >
                  <span>Weiter zu Sprechen</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {/* ================= MODULE 4: SPRECHEN ================= */}
          {activeModule === 'sprechen' && (
            <div data-testid="model-test-panel-sprechen" className="space-y-5">
              {activeTest.speakingParts.map((part) => (
                <article
                  key={part.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 space-y-4"
                >
                  <div className="space-y-1 border-b border-slate-100 pb-3">
                    <p className="text-xs font-extrabold text-[#9A6F00]">
                      Sprechen · {part.durationHint}
                    </p>
                    <h4 className="font-display text-base font-extrabold text-[#0F2B5B]">
                      {part.title}
                    </h4>
                    <p className="text-sm text-slate-700 leading-relaxed">{part.situation}</p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-2">
                      <p className="text-xs font-extrabold text-[#0F2B5B]">Leitpunkte</p>
                      <ul className="space-y-1.5 text-sm text-slate-700">
                        {part.bulletPoints.map((bp, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="font-extrabold text-[#9A6F00]">•</span>
                            <span>{bp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4 space-y-2">
                      <p className="text-xs font-extrabold text-[#854D0E]">Hilfreiche Redemittel</p>
                      <ul className="space-y-1.5 text-sm text-slate-800">
                        {part.usefulPhrases.map((phrase, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="font-extrabold text-[#0F2B5B]">›</span>
                            <span>„{phrase}“</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2">
                    <p className="text-xs font-extrabold text-emerald-900">
                      Musterbeitrag / Beispieldialog
                    </p>
                    <div className="space-y-1.5 text-sm text-slate-700 leading-relaxed">
                      {part.sampleDialogue.map((line, idx) => (
                        <p key={idx}>
                          <strong className="text-[#0F2B5B]">{line.speaker}:</strong> {line.text}
                        </p>
                      ))}
                    </div>
                  </div>

                  {/* Speaking Self-Assessment Checklist */}
                  <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-2.5">
                    <p className="text-xs font-extrabold text-[#0F2B5B]">
                      Checkliste für dein mündliches Training (zählt für dein Sprechen-Ergebnis):
                    </p>
                    <div className="space-y-2">
                      {part.checklist.map((item) => (
                        <label
                          key={item.id}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            data-testid={`mt-speaking-check-${item.id}`}
                            checked={Boolean(savedState.speakingChecklist[item.id])}
                            onChange={() => handleToggleSpeakingChecklist(item.id)}
                            className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#0F2B5B]"
                          />
                          <span>{item.labelDe}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </article>
              ))}

              <div className="flex justify-end">
                <button
                  type="button"
                  data-testid="model-test-finish-btn"
                  onClick={handleOpenOverallSummary}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0F2B5B] hover:bg-[#163870] px-5 py-2.5 text-xs sm:text-sm font-extrabold text-white cursor-pointer whitespace-nowrap"
                >
                  <Award className="h-4 w-4 text-[#FDE68A]" aria-hidden="true" />
                  <span>Test abschließen &amp; Gesamtergebnis anzeigen</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {showPrintModal && (
        <ModelTestPrintModal
          modelTest={activeTest}
          evaluation={evaluation}
          onClose={() => setShowPrintModal(false)}
        />
      )}
    </section>
  );
}
