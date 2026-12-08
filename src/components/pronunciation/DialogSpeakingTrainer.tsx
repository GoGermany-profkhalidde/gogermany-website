import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Pause,
  Play,
  RotateCcw,
  Square,
  Timer,
  Volume2,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  DIALOG_SPEAKING_LEVELS,
  DIALOG_SPEAKING_SCENARIOS,
  getDialogScenariosByLevel,
  type DialogSpeakingLevel,
  type DialogSpeakingScenario,
} from '../../data/dialogSpeakingScenarios';
import {
  createSpeakingTimerState,
  formatSpeakingCountdown,
  getSpeakingTimerProgress,
  pauseSpeakingTimer,
  resetSpeakingTimer,
  startSpeakingTimer,
  tickSpeakingTimer,
  type SpeakingTimerState,
} from '../../utils/dialogSpeakingTimer';
import {
  isGermanSpeechSupported,
  speakGermanText,
  stopGermanSpeech,
  useGermanVoices,
} from '../learningCenter/LearningCenterSpeech';

type ActiveAudioSlot = 'partner' | 'model' | `phrase-${number}` | null;

interface DialogSpeakingTrainerProps {
  compact?: boolean;
}

export function DialogSpeakingTrainer({ compact = false }: DialogSpeakingTrainerProps) {
  const [selectedLevel, setSelectedLevel] = useState<DialogSpeakingLevel>('A1');
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>(
    DIALOG_SPEAKING_SCENARIOS[0].id
  );
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [completedStepIds, setCompletedStepIds] = useState<Record<string, boolean>>({});
  const [scenarioFinished, setScenarioFinished] = useState<boolean>(false);

  // Bilingual & study visibility toggles
  const [showArabic, setShowArabic] = useState<boolean>(true);
  const [showModelAnswer, setShowModelAnswer] = useState<boolean>(true);
  const [speechRate, setSpeechRate] = useState<number>(0.95);
  const [activeAudioSlot, setActiveAudioSlot] = useState<ActiveAudioSlot>(null);
  const [speechNotice, setSpeechNotice] = useState<string | null>(null);

  // 60-second self-check speaking timer
  const [timer, setTimer] = useState<SpeakingTimerState>(() => createSpeakingTimerState(60));

  const { germanVoices, selectedVoiceURI, selectVoiceURI, formatVoiceLabel } = useGermanVoices();
  const speechSupported = useMemo(() => isGermanSpeechSupported(), []);

  const levelScenarios = useMemo(
    () => getDialogScenariosByLevel(selectedLevel),
    [selectedLevel]
  );

  const activeScenario: DialogSpeakingScenario = useMemo(() => {
    return (
      levelScenarios.find((s) => s.id === selectedScenarioId) ??
      levelScenarios[0] ??
      DIALOG_SPEAKING_SCENARIOS[0]
    );
  }, [levelScenarios, selectedScenarioId]);

  const safeStepIdx = Math.min(stepIdx, Math.max(0, activeScenario.turns.length - 1));
  const currentTurn = activeScenario.turns[safeStepIdx] ?? activeScenario.turns[0];

  // Clean up speech on unmount
  useEffect(() => {
    return () => {
      stopGermanSpeech();
    };
  }, []);

  // 1-second interval tick when timer is running
  useEffect(() => {
    if (timer.status !== 'running') return;
    const intervalId = window.setInterval(() => {
      setTimer((prev) => tickSpeakingTimer(prev));
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, [timer.status]);

  const stopAudioAndResetTimer = () => {
    stopGermanSpeech();
    setActiveAudioSlot(null);
    setSpeechNotice(null);
    setTimer((prev) => resetSpeakingTimer(prev));
  };

  const handleSelectLevel = (level: DialogSpeakingLevel) => {
    stopAudioAndResetTimer();
    setSelectedLevel(level);
    const nextScenarios = getDialogScenariosByLevel(level);
    if (nextScenarios[0]) {
      setSelectedScenarioId(nextScenarios[0].id);
    }
    setStepIdx(0);
    setScenarioFinished(false);
  };

  const handleSelectScenario = (scenarioId: string) => {
    stopAudioAndResetTimer();
    setSelectedScenarioId(scenarioId);
    setStepIdx(0);
    setScenarioFinished(false);
  };

  const handleGoToStep = (nextIndex: number) => {
    stopAudioAndResetTimer();
    const clamped = Math.max(0, Math.min(activeScenario.turns.length - 1, nextIndex));
    setStepIdx(clamped);
    setScenarioFinished(false);
  };

  const handleNextStep = () => {
    stopAudioAndResetTimer();
    setCompletedStepIds((prev) => ({ ...prev, [currentTurn.id]: true }));
    if (safeStepIdx < activeScenario.turns.length - 1) {
      setStepIdx(safeStepIdx + 1);
      setScenarioFinished(false);
    } else {
      setScenarioFinished(true);
    }
  };

  const handlePrevStep = () => {
    if (safeStepIdx <= 0) return;
    handleGoToStep(safeStepIdx - 1);
  };

  const handleOpenNextScenario = () => {
    const currentIdx = levelScenarios.findIndex((s) => s.id === activeScenario.id);
    const nextScenario = levelScenarios[(currentIdx + 1) % levelScenarios.length];
    if (nextScenario) {
      handleSelectScenario(nextScenario.id);
    }
  };

  const handlePlayGerman = (slot: Exclude<ActiveAudioSlot, null>, text: string) => {
    if (activeAudioSlot === slot) {
      stopGermanSpeech();
      setActiveAudioSlot(null);
      return;
    }

    setSpeechNotice(null);
    // Explicitly cancel any running browser utterance immediately before playing
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore browser cancellation error
      }
    }

    setActiveAudioSlot(slot);
    const started = speakGermanText(text, {
      rate: speechRate,
      voiceURI: selectedVoiceURI || null,
      onStart: () => setActiveAudioSlot(slot),
      onEnd: ({ errored }) => {
        setActiveAudioSlot((curr) => (curr === slot ? null : curr));
        if (errored && !speechSupported) {
          setSpeechNotice(
            'Die Browser-Sprachausgabe (de-DE) wird in diesem Browser leider nicht unterstützt.'
          );
        }
      },
    });

    if (!started) {
      setActiveAudioSlot(null);
      setSpeechNotice(
        'Die Browser-Sprachausgabe (de-DE) ist in diesem Browser leider nicht verfügbar.'
      );
    }
  };

  const timerProgress = getSpeakingTimerProgress(timer);
  const completedInScenarioCount = activeScenario.turns.filter(
    (t) => completedStepIds[t.id]
  ).length;

  return (
    <div data-testid="dialog-speaking-trainer" className="space-y-6">
      {/* Top Dark GoGermany Level & Scenario Control Deck */}
      <section className="rounded-2xl border border-slate-200 bg-[#0B1426] p-5 sm:p-6 text-white space-y-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-1.5">
            <p className="text-xs font-bold tracking-wide text-[#FBBF24]">
              GoGermany Dialog- &amp; Prüfungs-Sprechtrainer · A1 · A2 · B1 · B2
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Interaktiver Dialog- &amp; Prüfungs-Sprechtrainer (A1–B2)
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              Trainiere echte Alltags- und telc-/Goethe-Prüfungsgespräche Schritt für Schritt:
              Höre die Frage deines Gesprächspartners auf Deutsch, nutze die 3 Redemittel-Bausteine
              und sprich 1 Minute frei mit dem Selbst-Check-Timer.
            </p>
            {showArabic && (
              <p dir="rtl" lang="ar" className="text-xs sm:text-sm text-[#FBBF24]/90">
                تدرّب على محادثات الحياة اليومية وامتحانات telc و Goethe خطوة بخطوة: استمع للسؤال بالألمانية، استخدم قوالب التعبير الثلاثة، وتحدّث بحرية لمدة دقيقة مع المؤقت.
              </p>
            )}
          </div>

          {/* Speech Controls (Speed + Arabic toggle) */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div
              role="group"
              aria-label="Sprechgeschwindigkeit"
              className="inline-flex items-center rounded-xl bg-white/10 p-1"
            >
              <button
                type="button"
                data-testid="dialog-rate-normal"
                aria-pressed={speechRate === 0.95}
                onClick={() => setSpeechRate(0.95)}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                  speechRate === 0.95
                    ? 'bg-[#FBBF24] text-[#0B1426]'
                    : 'text-slate-200 hover:text-white'
                }`}
              >
                Normal
              </button>
              <button
                type="button"
                data-testid="dialog-rate-slow"
                aria-pressed={speechRate === 0.75}
                onClick={() => setSpeechRate(0.75)}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                  speechRate === 0.75
                    ? 'bg-[#FBBF24] text-[#0B1426]'
                    : 'text-slate-200 hover:text-white'
                }`}
              >
                Langsam (0,75×)
              </button>
            </div>

            <button
              type="button"
              data-testid="dialog-toggle-arabic-btn"
              onClick={() => setShowArabic((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs font-bold text-slate-100 hover:border-[#FBBF24]/60 hover:text-[#FBBF24] transition-colors whitespace-nowrap cursor-pointer"
            >
              {showArabic ? (
                <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{showArabic ? 'Arabisch aus' : 'Arabisch ein'}</span>
            </button>
          </div>
        </div>

        {/* 1. Niveau-Auswahl (A1, A2, B1, B2) */}
        <div
          role="tablist"
          aria-label="Niveau-Auswahl Sprechtrainer"
          className="grid grid-cols-2 gap-2 border-t border-white/10 pt-4 sm:grid-cols-4"
        >
          {DIALOG_SPEAKING_LEVELS.map((item) => {
            const active = selectedLevel === item.level;
            const scenarioCount = getDialogScenariosByLevel(item.level).length;
            return (
              <button
                key={item.level}
                type="button"
                role="tab"
                aria-selected={active}
                data-testid={`dialog-level-${item.level}`}
                onClick={() => handleSelectLevel(item.level)}
                className={`rounded-xl px-4 py-3 text-left transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#FBBF24] text-[#0B1426] shadow-sm'
                    : 'bg-white/10 text-slate-100 hover:bg-white/15'
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-display text-base font-extrabold">{item.level}</span>
                  <span
                    className={`font-mono text-[11px] font-bold tabular-nums ${
                      active ? 'text-[#0B1426]/80' : 'text-slate-300'
                    }`}
                  >
                    {scenarioCount} Szenarien
                  </span>
                </div>
                <span
                  className={`mt-0.5 block text-xs font-semibold truncate ${
                    active ? 'text-[#0B1426]/90' : 'text-slate-300'
                  }`}
                >
                  {item.subtitleDe}
                </span>
              </button>
            );
          })}
        </div>

        {/* Szenario-Auswahl für das gewählte Niveau */}
        <div
          data-testid="dialog-scenario-list"
          className={`grid grid-cols-1 gap-2.5 ${
            levelScenarios.length === 4 ? 'sm:grid-cols-2 xl:grid-cols-4' : 'sm:grid-cols-3'
          }`}
        >
          {levelScenarios.map((scenario) => {
            const isSelected = scenario.id === activeScenario.id;
            return (
              <button
                key={scenario.id}
                type="button"
                data-testid={`dialog-scenario-${scenario.id}`}
                aria-pressed={isSelected}
                onClick={() => handleSelectScenario(scenario.id)}
                className={`rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-[#FBBF24] bg-white text-[#0B1426] shadow-sm'
                    : 'border-white/15 bg-white/[0.06] text-white hover:border-white/30 hover:bg-white/10'
                }`}
              >
                <p
                  className={`text-[11px] font-bold ${
                    isSelected ? 'text-[#b45309]' : 'text-[#FBBF24]/90'
                  }`}
                >
                  {scenario.examTag ?? `Niveau ${scenario.level}`} · {scenario.turns.length} Schritte
                </p>
                <p className="mt-1 text-sm font-extrabold leading-snug">{scenario.titleDe}</p>
                {showArabic && (
                  <p
                    dir="rtl"
                    lang="ar"
                    className={`mt-1 text-xs leading-snug ${
                      isSelected ? 'text-slate-600' : 'text-slate-300'
                    }`}
                  >
                    {scenario.titleAr}
                  </p>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {speechNotice && (
        <div
          role="status"
          className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs font-semibold text-amber-950"
        >
          {speechNotice}
        </div>
      )}

      {/* Main Two-Zone Interactive Roleplay Stage */}
      <div
        className={`grid grid-cols-1 gap-6 ${compact ? 'xl:grid-cols-12' : 'lg:grid-cols-12'} items-start`}
      >
        {/* LEFT / PRIMARY STAGE (8 cols): Step-by-Step Dialog */}
        <div className={`${compact ? 'xl:col-span-8' : 'lg:col-span-8'} space-y-5`}>
          {/* Scenario Context & Step Header */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-extrabold text-[#C81E1E]">
                    Niveau {activeScenario.level}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeScenario.examTag ?? 'Rollenspiel'}</span>
                  <span aria-hidden="true">·</span>
                  <span
                    data-testid="dialog-step-counter"
                    className="font-mono font-bold text-slate-900 tabular-nums"
                  >
                    Schritt {safeStepIdx + 1} / {activeScenario.turns.length}
                  </span>
                </div>
                <h3 className="font-display text-xl font-extrabold text-slate-900">
                  {activeScenario.titleDe}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {activeScenario.situationDe}
                </p>
                {showArabic && (
                  <p dir="rtl" lang="ar" className="text-xs sm:text-sm text-slate-500">
                    {activeScenario.situationAr}
                  </p>
                )}
              </div>
            </div>

            {scenarioFinished ? (
              <div
                data-testid="dialog-scenario-complete"
                className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-6 text-center space-y-4"
              >
                <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" aria-hidden="true" />
                <div className="space-y-1">
                  <h4 className="font-display text-lg font-extrabold text-slate-900">
                    Szenario erfolgreich abgeschlossen!
                  </h4>
                  <p className="text-sm text-slate-700">
                    Du hast alle {activeScenario.turns.length} Dialog-Schritte in „
                    {activeScenario.titleDe}“ durchgearbeitet.
                  </p>
                  {showArabic && (
                    <p dir="rtl" lang="ar" className="text-sm font-semibold text-emerald-900">
                      أحسنت! لقد أنهيت جميع خطوات الحوار في هذا السيناريو بنجاح.
                    </p>
                  )}
                </div>
                <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => handleGoToStep(0)}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 px-4 py-2.5 text-xs font-extrabold text-slate-900 cursor-pointer whitespace-nowrap"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    <span>Noch einmal üben</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleOpenNextScenario}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#0B1426] hover:bg-slate-800 px-4 py-2.5 text-xs font-extrabold text-white cursor-pointer whitespace-nowrap"
                  >
                    <span>Nächstes Szenario starten</span>
                    <ChevronRight className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {/* ========================================================= */}
                {/* PERSON A: PRÜFER / GESPRÄCHSPARTNER */}
                {/* ========================================================= */}
                <div
                  data-testid="dialog-partner-box"
                  className="rounded-xl border border-slate-200 bg-slate-50/80 p-5 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-extrabold text-[#0B1426]">
                        Person A · {currentTurn.partnerRoleDe}
                      </span>
                      {showArabic && (
                        <>
                          <span aria-hidden="true" className="text-slate-400">
                            ·
                          </span>
                          <span dir="rtl" lang="ar" className="font-bold text-slate-600">
                            {currentTurn.partnerRoleAr}
                          </span>
                        </>
                      )}
                      <span aria-hidden="true" className="text-slate-400">
                        ·
                      </span>
                      <span className="text-slate-500">{currentTurn.stepTitleDe}</span>
                    </div>

                    <button
                      type="button"
                      data-testid="dialog-listen-partner-btn"
                      onClick={() => handlePlayGerman('partner', currentTurn.partnerPromptDe)}
                      className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-extrabold shadow-xs transition-colors whitespace-nowrap cursor-pointer ${
                        activeAudioSlot === 'partner'
                          ? 'bg-[#C81E1E] text-white'
                          : 'bg-[#0B1426] hover:bg-slate-800 text-white'
                      }`}
                    >
                      {activeAudioSlot === 'partner' ? (
                        <>
                          <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                          <span>Stoppen</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
                          <span>Anhören</span>
                        </>
                      )}
                    </button>
                  </div>

                  <p
                    data-testid="dialog-partner-prompt-de"
                    className="font-display text-lg sm:text-xl font-extrabold leading-relaxed text-slate-900"
                  >
                    „{currentTurn.partnerPromptDe}“
                  </p>

                  {showArabic && (
                    <p
                      dir="rtl"
                      lang="ar"
                      className="text-sm font-medium leading-relaxed text-slate-600"
                    >
                      {currentTurn.partnerPromptAr}
                    </p>
                  )}
                </div>

                {/* ========================================================= */}
                {/* HILFE-KASTEN FÜR DEN SCHÜLER (3 REDEMITTEL + MUSTERANTWORT) */}
                {/* ========================================================= */}
                <div
                  data-testid="dialog-student-help-box"
                  className="space-y-5 border-t border-slate-100 pt-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h4 className="font-display text-base font-extrabold text-slate-900">
                        Hilfe-Kasten für deine Antwort (Person B)
                      </h4>
                      <p className="text-xs text-slate-500">
                        Wähle passende Redemittel-Bausteine und antworte laut – oder höre die
                        Musterantwort zum Nachsprechen.
                      </p>
                    </div>
                  </div>

                  {/* 3 Redemittel-Bausteine (Deutsch + Arabisch) */}
                  <div className="space-y-2.5">
                    <p className="text-xs font-extrabold text-[#b45309]">
                      3 passende Redemittel-Bausteine (Deutsch &amp; Arabisch)
                    </p>
                    <ol data-testid="dialog-redemittel-list" className="space-y-2">
                      {currentTurn.redemittel.map((phrase, idx) => {
                        const slotKey: ActiveAudioSlot = `phrase-${idx}`;
                        const isSpeaking = activeAudioSlot === slotKey;
                        return (
                          <li
                            key={idx}
                            className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3"
                          >
                            <div className="min-w-0 flex-1 space-y-1">
                              <p className="text-sm font-bold text-slate-900 leading-snug">
                                <span className="mr-2 font-mono text-xs font-extrabold text-[#b45309] tabular-nums">
                                  0{idx + 1}.
                                </span>
                                {phrase.de}
                              </p>
                              {showArabic && (
                                <p
                                  dir="rtl"
                                  lang="ar"
                                  className="text-xs text-slate-600 leading-snug"
                                >
                                  {phrase.ar}
                                </p>
                              )}
                            </div>

                            <button
                              type="button"
                              aria-label={`Redemittel ${idx + 1} anhören`}
                              onClick={() => handlePlayGerman(slotKey, phrase.de.replace(/…/g, ''))}
                              className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                                isSpeaking
                                  ? 'border-[#C81E1E] bg-[#C81E1E] text-white'
                                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100'
                              }`}
                            >
                              {isSpeaking ? (
                                <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                              ) : (
                                <Volume2 className="h-4 w-4" aria-hidden="true" />
                              )}
                            </button>
                          </li>
                        );
                      })}
                    </ol>
                  </div>

                  {/* Musterantwort zum Anhören & Nachsprechen */}
                  <div className="rounded-xl border border-amber-200/90 bg-amber-50/45 p-4 sm:p-5 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-extrabold text-[#0B1426]">
                          Musterantwort zum Anhören &amp; Nachsprechen
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          data-testid="dialog-toggle-model-btn"
                          onClick={() => setShowModelAnswer((v) => !v)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 whitespace-nowrap cursor-pointer"
                        >
                          {showModelAnswer ? (
                            <>
                              <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Verbergen</span>
                            </>
                          ) : (
                            <>
                              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Anzeigen</span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          data-testid="dialog-listen-model-btn"
                          onClick={() => handlePlayGerman('model', currentTurn.modelAnswerDe)}
                          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-extrabold shadow-xs transition-colors whitespace-nowrap cursor-pointer ${
                            activeAudioSlot === 'model'
                              ? 'bg-[#0B1426] text-[#FBBF24]'
                              : 'bg-[#C81E1E] hover:bg-[#AE1919] text-white'
                          }`}
                        >
                          {activeAudioSlot === 'model' ? (
                            <>
                              <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                              <span>Stoppen</span>
                            </>
                          ) : (
                            <>
                              <Volume2 className="h-4 w-4 text-white" aria-hidden="true" />
                              <span>Musterantwort anhören</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    {showModelAnswer ? (
                      <div className="space-y-1.5 pt-1">
                        <p
                          data-testid="dialog-model-answer-de"
                          className="text-sm sm:text-base font-bold leading-relaxed text-slate-900"
                        >
                          „{currentTurn.modelAnswerDe}“
                        </p>
                        {showArabic && (
                          <p
                            dir="rtl"
                            lang="ar"
                            className="text-xs sm:text-sm leading-relaxed text-slate-600"
                          >
                            {currentTurn.modelAnswerAr}
                          </p>
                        )}
                      </div>
                    ) : (
                      <p className="text-xs text-slate-600 italic">
                        Prüfungsmodus aktiv: Formuliere zuerst deine eigene Antwort mit dem
                        60-Sekunden-Timer und blende danach die Musterantwort zum Vergleichen ein.
                      </p>
                    )}
                  </div>
                </div>

                {/* Bottom Step Navigation Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    data-testid="dialog-prev-step-btn"
                    disabled={safeStepIdx === 0}
                    onClick={handlePrevStep}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-extrabold text-slate-800 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Vorherige Frage</span>
                  </button>

                  <span className="text-xs font-semibold text-slate-500 tabular-nums">
                    Frage {safeStepIdx + 1} von {activeScenario.turns.length}
                  </span>

                  <button
                    type="button"
                    data-testid="dialog-next-step-btn"
                    onClick={handleNextStep}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B1426] hover:bg-slate-800 px-5 py-2.5 text-xs font-extrabold text-white shadow-xs transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>
                      {safeStepIdx < activeScenario.turns.length - 1
                        ? 'Nächste Frage'
                        : 'Dialog abschließen'}
                    </span>
                    <ChevronRight className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>

        {/* RIGHT / CONTROL DECK (4 cols): 60-Second Self-Check Timer & Steps Overview */}
        <aside className={`${compact ? 'xl:col-span-4' : 'lg:col-span-4'} space-y-5`}>
          {/* 60-Sekunden Selbst-Check-Timer */}
          <section
            data-testid="dialog-self-check-timer"
            aria-label="Selbst-Check-Timer 60 Sekunden"
            className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4"
          >
            <div className="space-y-1">
              <p className="text-xs font-extrabold text-[#b45309]">Selbst-Check-Timer</p>
              <h4 className="flex items-center gap-2 font-display text-lg font-extrabold text-slate-900">
                <Timer className="h-5 w-5 text-[#C81E1E] shrink-0" aria-hidden="true" />
                <span>1 Minute frei sprechen</span>
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Starte den 60-Sekunden-Timer und sprich deine eigene Antwort laut, bevor du zur
                nächsten Frage wechselst.
              </p>
            </div>

            {/* Countdown Display + Smooth Compositor Progress Bar */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 text-center space-y-3">
              <p
                data-testid="dialog-timer-display"
                className={`font-mono text-4xl font-extrabold tracking-tight tabular-nums ${
                  timer.status === 'finished'
                    ? 'text-emerald-700'
                    : timer.remainingSeconds <= 10 && timer.status === 'running'
                      ? 'text-[#C81E1E]'
                      : 'text-[#0B1426]'
                }`}
              >
                {formatSpeakingCountdown(timer.remainingSeconds)}
              </p>

              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  className={`h-full w-full origin-left transition-transform duration-300 ${
                    timer.status === 'finished' ? 'bg-emerald-600' : 'bg-[#C81E1E]'
                  }`}
                  style={{ transform: `scaleX(${timerProgress})` }}
                />
              </div>

              <p data-testid="dialog-timer-status" className="text-xs font-bold text-slate-700">
                {timer.status === 'idle' && 'Bereit zum freien Sprechen (60 Sekunden)'}
                {timer.status === 'running' && 'Aktiv · Sprich deine Antwort laut auf Deutsch!'}
                {timer.status === 'paused' && 'Pausiert · Klicke auf Weiter zum Fortsetzen'}
                {timer.status === 'finished' &&
                  'Zeit abgelaufen – super gemacht! Bereit für die nächste Frage.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {timer.status === 'running' ? (
                <button
                  type="button"
                  data-testid="dialog-timer-pause-btn"
                  onClick={() => setTimer((prev) => pauseSpeakingTimer(prev))}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-600 px-4 py-2.5 text-xs font-extrabold text-[#0B1426] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Pause className="h-4 w-4" aria-hidden="true" />
                  <span>Pause</span>
                </button>
              ) : (
                <button
                  type="button"
                  data-testid="dialog-timer-start-btn"
                  onClick={() => setTimer((prev) => startSpeakingTimer(prev))}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B1426] hover:bg-slate-800 px-4 py-2.5 text-xs font-extrabold text-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Play className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
                  <span>
                    {timer.status === 'paused'
                      ? 'Weiter sprechen'
                      : timer.status === 'finished'
                        ? 'Nochmals 1 Minute'
                        : '1 Minute starten'}
                  </span>
                </button>
              )}

              <button
                type="button"
                data-testid="dialog-timer-reset-btn"
                onClick={() => setTimer((prev) => resetSpeakingTimer(prev))}
                aria-label="Timer zurücksetzen"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 px-3.5 py-2.5 text-xs font-bold text-slate-700 transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>
          </section>

          {/* Dialog-Schritte Übersicht */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-display text-sm font-extrabold text-slate-900">
                Dialog-Verlauf
              </h4>
              <span className="font-mono text-xs font-bold text-slate-500 tabular-nums">
                {completedInScenarioCount}/{activeScenario.turns.length} geübt
              </span>
            </div>

            <ol className="space-y-1.5">
              {activeScenario.turns.map((turn, idx) => {
                const isCurrent = !scenarioFinished && idx === safeStepIdx;
                const isDone = Boolean(completedStepIds[turn.id]);
                return (
                  <li key={turn.id}>
                    <button
                      type="button"
                      onClick={() => handleGoToStep(idx)}
                      className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left text-xs transition-colors cursor-pointer ${
                        isCurrent
                          ? 'border-[#0B1426] bg-[#0B1426] text-white font-extrabold'
                          : isDone
                            ? 'border-emerald-200 bg-emerald-50/60 text-emerald-950 font-semibold hover:bg-emerald-50'
                            : 'border-slate-200 bg-slate-50/70 text-slate-700 font-semibold hover:bg-slate-100'
                      }`}
                    >
                      <span className="truncate">
                        <span className="mr-1.5 font-mono tabular-nums">{idx + 1}.</span>
                        {turn.stepTitleDe}
                      </span>
                      {isDone && (
                        <CheckCircle2
                          className={`h-4 w-4 shrink-0 ${
                            isCurrent ? 'text-[#FBBF24]' : 'text-emerald-600'
                          }`}
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  </li>
                );
              })}
            </ol>

            {/* Optional German Voice selector when multiple de-DE voices are available */}
            {germanVoices.length > 1 && (
              <div className="border-t border-slate-100 pt-3 space-y-1.5">
                <label
                  htmlFor="dialog-german-voice-select"
                  className="block text-[11px] font-bold text-slate-600"
                >
                  Deutsche Stimme (de-DE)
                </label>
                <select
                  id="dialog-german-voice-select"
                  value={selectedVoiceURI}
                  onChange={(e) => selectVoiceURI(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-2 text-xs font-semibold text-slate-900 focus:border-[#0B1426] focus:outline-none"
                >
                  {germanVoices.map((voice) => (
                    <option key={voice.voiceURI} value={voice.voiceURI}>
                      {formatVoiceLabel(voice)}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </section>
        </aside>
      </div>
    </div>
  );
}
