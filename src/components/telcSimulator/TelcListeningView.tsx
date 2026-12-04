import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  FileText,
  Headphones,
  Lock,
  Pause,
  Play,
  RotateCcw,
  Square,
  Volume2,
  XCircle,
} from 'lucide-react';
import { TELC_LISTENING_TASKS } from '../../data/telcSimulator/telcListeningData';
import {
  TelcListeningPart,
  TelcListeningTask,
  TelcSimLevel,
} from '../../types/telcSimulator';
import {
  PREFERRED_VOICE_STORAGE_KEY,
  SPEECH_CANCEL_DELAY_MS,
  pickBestGermanVoice,
} from '../../utils/germanVoiceSelection';
import { evaluateTelcListening, formatPointsDE } from '../../utils/telcSimulatorEngine';

type PlaybackRate = 0.85 | 1.0;

interface TelcListeningViewProps {
  initialLevel?: TelcSimLevel;
}

export const TelcListeningView: React.FC<TelcListeningViewProps> = ({
  initialLevel,
}) => {
  const [levelFilter, setLevelFilter] = useState<'all' | TelcSimLevel>(initialLevel ?? 'all');
  const [partFilter, setPartFilter] = useState<'all' | TelcListeningPart>('all');
  const [playbackRate, setPlaybackRate] = useState<PlaybackRate>(1.0);

  // Answers & evaluation state
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [evaluatedIds, setEvaluatedIds] = useState<Record<string, boolean>>({});
  const [openTranscripts, setOpenTranscripts] = useState<Record<string, boolean>>({});
  const [playCounts, setPlayCounts] = useState<Record<string, number>>({});

  // Single-voice clean TTS playback state
  const [activeTaskId, setActiveTaskId] = useState<string | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [speechNotice, setSpeechNotice] = useState<string | null>(null);

  const timeoutRef = useRef<number | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const stopAudio = useCallback(() => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    utteranceRef.current = null;
    setActiveTaskId(null);
    setIsPaused(false);
  }, []);

  useEffect(() => {
    return () => {
      stopAudio();
    };
  }, [stopAudio]);

  const speakTask = useCallback(
    (task: TelcListeningTask, rateOverride?: PlaybackRate) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        setSpeechNotice(
          'Ihr Browser unterstützt leider keine lokale Sprachausgabe (Web Speech API). Bitte nutzen Sie Chrome, Edge oder Safari.'
        );
        return;
      }

      setSpeechNotice(null);
      const effectiveRate = rateOverride ?? playbackRate;

      // Resume if currently paused on the exact same task and speed wasn't changed
      if (
        !rateOverride &&
        activeTaskId === task.id &&
        isPaused &&
        window.speechSynthesis.paused
      ) {
        window.speechSynthesis.resume();
        setIsPaused(false);
        return;
      }

      // Strict single-voice discipline: cancel any previous utterance before starting
      stopAudio();

      timeoutRef.current = window.setTimeout(() => {
        const voices = window.speechSynthesis.getVoices();
        let preferredUri: string | null = null;
        try {
          preferredUri = window.localStorage.getItem(PREFERRED_VOICE_STORAGE_KEY);
        } catch {
          preferredUri = null;
        }
        const selectedVoice = pickBestGermanVoice(voices, preferredUri);

        const utterance = new SpeechSynthesisUtterance(task.audioScript);
        utterance.lang = selectedVoice?.lang || 'de-DE';
        if (selectedVoice) {
          utterance.voice = selectedVoice;
        }
        utterance.rate = effectiveRate;
        utterance.pitch = 1.0;

        utterance.onstart = () => {
          setActiveTaskId(task.id);
          setIsPaused(false);
          setPlayCounts((prev) => ({ ...prev, [task.id]: (prev[task.id] ?? 0) + 1 }));
        };
        utterance.onend = () => {
          if (utteranceRef.current === utterance) {
            utteranceRef.current = null;
            setActiveTaskId(null);
            setIsPaused(false);
          }
        };
        utterance.onerror = () => {
          if (utteranceRef.current === utterance) {
            utteranceRef.current = null;
            setActiveTaskId(null);
            setIsPaused(false);
          }
        };

        utteranceRef.current = utterance;
        window.speechSynthesis.speak(utterance);
      }, SPEECH_CANCEL_DELAY_MS);
    },
    [activeTaskId, isPaused, playbackRate, stopAudio]
  );

  const handlePauseAudio = useCallback(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
      window.speechSynthesis.pause();
      setIsPaused(true);
    }
  }, []);

  const handleRateChange = (nextRate: PlaybackRate) => {
    setPlaybackRate(nextRate);
    if (activeTaskId) {
      const current = TELC_LISTENING_TASKS.find((t) => t.id === activeTaskId);
      if (current) {
        speakTask(current, nextRate);
      }
    }
  };

  const visibleTasks = useMemo(() => {
    return TELC_LISTENING_TASKS.filter((task) => {
      if (levelFilter !== 'all' && task.level !== levelFilter) return false;
      if (partFilter !== 'all' && task.part !== partFilter) return false;
      return true;
    });
  }, [levelFilter, partFilter]);

  const evaluatedVisibleTasks = useMemo(
    () => visibleTasks.filter((t) => Boolean(evaluatedIds[t.id])),
    [visibleTasks, evaluatedIds]
  );

  const overallEvaluation = useMemo(() => {
    if (evaluatedVisibleTasks.length === 0) return null;
    return evaluateTelcListening(evaluatedVisibleTasks, answers);
  }, [evaluatedVisibleTasks, answers]);

  const handleSelectOption = (taskId: string, optionKey: string) => {
    setAnswers((prev) => ({ ...prev, [taskId]: optionKey }));
  };

  const handleEvaluateSingle = (taskId: string) => {
    setEvaluatedIds((prev) => ({ ...prev, [taskId]: true }));
  };

  const handleEvaluateAllVisible = () => {
    setEvaluatedIds((prev) => {
      const next = { ...prev };
      visibleTasks.forEach((t) => {
        next[t.id] = true;
      });
      return next;
    });
  };

  const handleResetAll = () => {
    stopAudio();
    setAnswers({});
    setEvaluatedIds({});
    setOpenTranscripts({});
  };

  return (
    <div className="space-y-5" data-testid="telc-listening-view">
      {/* Audio Controls & Filter Header */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4 shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#C81E1E]">
              <Headphones className="w-4 h-4" />
              telc Hörverstehen · 100 % lokal im Browser (de-DE)
            </div>
            <h3 className="text-lg sm:text-xl font-extrabold text-[#0B1426]">
              Hörverstehen-Training (Teil 1, Teil 2 &amp; Teil 3 · B1 &amp; B2)
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Hören Sie die prüfungsauthentischen Kurznachrichten, Interviews und Durchsagen per Vorlesefunktion.
              Das <strong className="text-[#0B1426]">Transkript bleibt bis zur Auswertung gesperrt</strong>, genau wie in der echten telc-Prüfung.
            </p>
          </div>

          {/* Speed Selector */}
          <div className="flex flex-col items-start sm:items-end gap-1.5">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
              Abspielgeschwindigkeit
            </span>
            <div
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-[#F8FAFC] p-1"
              role="group"
              aria-label="Abspielgeschwindigkeit wählen"
            >
              {([0.85, 1.0] as PlaybackRate[]).map((rate) => (
                <button
                  key={rate}
                  type="button"
                  data-testid={`telc-listening-rate-${rate}`}
                  onClick={() => handleRateChange(rate)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-extrabold transition cursor-pointer ${
                    playbackRate === rate
                      ? 'bg-[#0B1426] text-amber-300'
                      : 'text-slate-700 hover:bg-slate-200/70'
                  }`}
                >
                  {rate === 0.85 ? '0,85x (Langsamer)' : '1,0x (Normal)'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Filter Bar + Batch Evaluate */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <div className="flex flex-wrap items-center gap-2">
            {/* Level Filter */}
            <div className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-[#F8FAFC] p-1">
              {[
                { id: 'all', label: `Alle (${TELC_LISTENING_TASKS.length})` },
                { id: 'B2', label: 'B2' },
                { id: 'B1', label: 'B1' },
              ].map((lvl) => (
                <button
                  key={lvl.id}
                  type="button"
                  data-testid={`telc-hv-level-${lvl.id}`}
                  onClick={() => setLevelFilter(lvl.id as typeof levelFilter)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-extrabold transition cursor-pointer ${
                    levelFilter === lvl.id
                      ? 'bg-[#0B1426] text-white'
                      : 'text-slate-700 hover:bg-white'
                  }`}
                >
                  {lvl.label}
                </button>
              ))}
            </div>

            {/* Part Filter */}
            <div className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-[#F8FAFC] p-1">
              {[
                { id: 'all', label: 'Alle Teile' },
                { id: 1, label: 'Teil 1: Global' },
                { id: 2, label: 'Teil 2: Detail' },
                { id: 3, label: 'Teil 3: Selektiv' },
              ].map((part) => (
                <button
                  key={String(part.id)}
                  type="button"
                  data-testid={`telc-hv-part-${part.id}`}
                  onClick={() => setPartFilter(part.id as typeof partFilter)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-extrabold transition cursor-pointer ${
                    partFilter === part.id
                      ? 'bg-[#C81E1E] text-white'
                      : 'text-slate-700 hover:bg-white'
                  }`}
                >
                  {part.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-testid="telc-hv-evaluate-all"
              onClick={handleEvaluateAllVisible}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B1426] px-4 py-2 text-xs font-extrabold text-amber-300 hover:bg-slate-800 transition cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              Alle sichtbaren auswerten
            </button>
            <button
              type="button"
              onClick={handleResetAll}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Zurücksetzen
            </button>
          </div>
        </div>

        {speechNotice && (
          <div className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs font-bold text-amber-900">
            {speechNotice}
          </div>
        )}

        {/* Overall Evaluated Score Banner */}
        {overallEvaluation && (
          <div
            data-testid="telc-hv-score-banner"
            className={`rounded-xl border px-4 py-3 flex flex-wrap items-center justify-between gap-3 ${
              overallEvaluation.passed
                ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                : 'border-amber-300 bg-amber-50 text-amber-950'
            }`}
          >
            <div className="text-sm font-extrabold">
              Zwischenstand ({overallEvaluation.totalCount}{' '}
              {overallEvaluation.totalCount === 1 ? 'ausgewertete Aufgabe' : 'ausgewertete Aufgaben'}
              ):{' '}
              <span>
                {formatPointsDE(overallEvaluation.earnedPoints)} /{' '}
                {formatPointsDE(overallEvaluation.maxPoints)} Punkte (
                {overallEvaluation.percentage.toFixed(1).replace('.', ',')} %)
              </span>
            </div>
            <span
              className={`rounded-lg px-2.5 py-1 text-xs font-extrabold ${
                overallEvaluation.passed
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[#C81E1E] text-white'
              }`}
            >
              {overallEvaluation.passed ? 'Bestanden (≥ 60 %)' : 'Noch unter 60 %'}
            </span>
          </div>
        )}
      </section>

      {/* Listening Tasks List */}
      <div className="space-y-4">
        {visibleTasks.map((task) => {
          const isThisActive = activeTaskId === task.id;
          const isThisPlaying = isThisActive && !isPaused;
          const chosenKey = answers[task.id] ?? null;
          const isEvaluated = Boolean(evaluatedIds[task.id]);
          const isCorrect =
            isEvaluated &&
            chosenKey !== null &&
            chosenKey.toLowerCase() === task.correctKey.toLowerCase();
          const showTranscript = isEvaluated && Boolean(openTranscripts[task.id]);

          return (
            <article
              key={task.id}
              data-testid={`telc-hv-card-${task.id}`}
              className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs"
            >
              {/* Card Header + Audio Player Bar */}
              <div className="border-b border-slate-200 bg-[#F8FAFC] px-4 sm:px-5 py-4 flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-[#0B1426] px-2 py-0.5 text-[11px] font-extrabold text-amber-300">
                      {task.numberLabel}
                    </span>
                    <span
                      className={`rounded-md px-2 py-0.5 text-[11px] font-extrabold text-white ${
                        task.level === 'B2' ? 'bg-slate-800' : 'bg-[#C81E1E]'
                      }`}
                    >
                      telc {task.level}
                    </span>
                    <span className="rounded-md bg-white border border-slate-200 px-2 py-0.5 text-[11px] font-bold text-slate-700">
                      {task.partLabel}
                    </span>
                    <span className="text-xs font-medium text-slate-500">
                      · {task.contextLabel}
                    </span>
                  </div>
                  <h4 className="text-base font-extrabold text-[#0B1426]">{task.title}</h4>
                </div>

                {/* Audio Control Buttons */}
                <div className="flex flex-wrap items-center gap-2">
                  {!isThisPlaying ? (
                    <button
                      type="button"
                      data-testid={`telc-hv-play-${task.id}`}
                      onClick={() => speakTask(task)}
                      className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-[#0B1426] px-4 py-2 text-xs font-extrabold text-white hover:bg-slate-800 transition cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 text-amber-300" />
                      {isThisActive && isPaused ? 'Fortsetzen' : 'Hörtext abspielen'}
                    </button>
                  ) : (
                    <button
                      type="button"
                      data-testid={`telc-hv-pause-${task.id}`}
                      onClick={handlePauseAudio}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-3.5 py-2 text-xs font-extrabold text-[#0B1426] hover:bg-amber-300 transition cursor-pointer"
                    >
                      <Pause className="w-3.5 h-3.5" />
                      Pause
                    </button>
                  )}

                  {isThisActive && (
                    <button
                      type="button"
                      data-testid={`telc-hv-stop-${task.id}`}
                      onClick={stopAudio}
                      className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 transition cursor-pointer"
                    >
                      <Square className="w-3.5 h-3.5 text-[#C81E1E]" />
                      Stopp
                    </button>
                  )}

                  <span className="inline-flex items-center gap-1 rounded-lg bg-white border border-slate-200 px-2.5 py-1.5 text-[11px] font-bold text-slate-600">
                    <Volume2
                      className={`w-3.5 h-3.5 ${
                        isThisPlaying ? 'text-emerald-600 animate-pulse' : 'text-slate-400'
                      }`}
                    />
                    {isThisPlaying
                      ? `Läuft (${playbackRate === 0.85 ? '0,85x' : '1,0x'})`
                      : isThisActive && isPaused
                        ? 'Pausiert'
                        : `Gehört: ${playCounts[task.id] ?? 0}×`}
                  </span>
                </div>
              </div>

              {/* Question & Options */}
              <div className="p-4 sm:p-5 space-y-4">
                <p className="text-[16px] sm:text-[17px] font-bold text-[#0B1426] leading-relaxed">
                  {task.statementOrQuestion}
                </p>

                <div
                  className={
                    task.questionType === 'rf'
                      ? 'grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-w-md'
                      : 'space-y-2.5'
                  }
                >
                  {task.options.map((opt) => {
                    const isSelected = chosenKey === opt.key;
                    const isCorrectOpt =
                      opt.key.toLowerCase() === task.correctKey.toLowerCase();

                    let buttonStyle =
                      'border-slate-200 bg-white text-slate-800 hover:border-[#0B1426] hover:bg-slate-50';
                    if (isEvaluated) {
                      if (isCorrectOpt) {
                        buttonStyle =
                          'border-emerald-500 bg-emerald-50 text-emerald-950 font-bold';
                      } else if (isSelected && !isCorrectOpt) {
                        buttonStyle = 'border-[#C81E1E] bg-red-50 text-red-950';
                      } else {
                        buttonStyle = 'border-slate-200 bg-slate-50/70 text-slate-500';
                      }
                    } else if (isSelected) {
                      buttonStyle = 'border-[#0B1426] bg-[#0B1426] text-white font-bold';
                    }

                    return (
                      <button
                        key={opt.key}
                        type="button"
                        data-testid={`telc-hv-opt-${task.id}-${opt.key}`}
                        onClick={() => handleSelectOption(task.id, opt.key)}
                        className={`w-full min-h-[48px] text-left rounded-xl border-2 px-4 py-3 text-[16px] transition flex items-center justify-between gap-3 cursor-pointer ${buttonStyle}`}
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold ${
                              isSelected && !isEvaluated
                                ? 'bg-amber-300 text-[#0B1426]'
                                : isEvaluated && isCorrectOpt
                                  ? 'bg-emerald-600 text-white'
                                  : isEvaluated && isSelected
                                    ? 'bg-[#C81E1E] text-white'
                                    : 'bg-slate-100 text-slate-700'
                            }`}
                          >
                            {opt.key}
                          </span>
                          <span className="leading-snug">{opt.label}</span>
                        </span>
                        {isEvaluated && isCorrectOpt && (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                        )}
                        {isEvaluated && isSelected && !isCorrectOpt && (
                          <XCircle className="w-5 h-5 text-[#C81E1E] shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Action Footer: Evaluate + Locked/Unlocked Transcript */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  {!isEvaluated ? (
                    <>
                      <div
                        data-testid={`telc-hv-transcript-locked-${task.id}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500"
                      >
                        <Lock className="w-3.5 h-3.5 text-slate-400" />
                        Transkript wird erst nach der Auswertung freigeschaltet
                      </div>

                      <button
                        type="button"
                        data-testid={`telc-hv-eval-${task.id}`}
                        onClick={() => handleEvaluateSingle(task.id)}
                        disabled={!chosenKey}
                        className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold transition ${
                          chosenKey
                            ? 'bg-[#0B1426] text-amber-300 hover:bg-slate-800 cursor-pointer'
                            : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        Aufgabe auswerten
                      </button>
                    </>
                  ) : (
                    <div className="w-full space-y-3">
                      <div
                        data-testid={`telc-hv-result-${task.id}`}
                        className={`rounded-xl border p-3.5 flex flex-wrap items-start justify-between gap-3 ${
                          isCorrect
                            ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                            : 'border-red-300 bg-red-50 text-red-950'
                        }`}
                      >
                        <div className="flex items-start gap-2.5 max-w-3xl">
                          {isCorrect ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                          ) : (
                            <XCircle className="w-5 h-5 text-[#C81E1E] shrink-0 mt-0.5" />
                          )}
                          <div className="space-y-1 text-xs sm:text-sm">
                            <p className="font-extrabold">
                              {isCorrect
                                ? `Richtig! (+${task.points} Punkte)`
                                : `Leider nicht richtig. Richtige Lösung: ${task.correctKey}`}
                            </p>
                            <p className="leading-relaxed opacity-90">{task.explanation}</p>
                          </div>
                        </div>

                        <button
                          type="button"
                          data-testid={`telc-hv-transcript-toggle-${task.id}`}
                          onClick={() =>
                            setOpenTranscripts((prev) => ({
                              ...prev,
                              [task.id]: !prev[task.id],
                            }))
                          }
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-extrabold text-[#0B1426] hover:bg-slate-50 transition cursor-pointer shrink-0"
                        >
                          {showTranscript ? (
                            <>
                              <EyeOff className="w-3.5 h-3.5" />
                              Transkript ausblenden
                            </>
                          ) : (
                            <>
                              <Eye className="w-3.5 h-3.5" />
                              Transkript anzeigen
                            </>
                          )}
                        </button>
                      </div>

                      {showTranscript && (
                        <div
                          data-testid={`telc-hv-transcript-box-${task.id}`}
                          className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-1.5"
                        >
                          <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-600">
                            <FileText className="w-3.5 h-3.5 text-[#0B1426]" />
                            Offizielles Hörtext-Transkript ({task.numberLabel})
                          </div>
                          <p className="text-sm text-slate-800 leading-relaxed whitespace-pre-line">
                            {task.audioScript}
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
