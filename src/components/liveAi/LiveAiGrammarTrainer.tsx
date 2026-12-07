import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Lock,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { LiveCefrLevel, LiveGrammarPayload } from '../../types/liveAiGenerator';
import { fetchLiveGrammarExercise } from '../../utils/liveAiClient';
import {
  getDiagnosticLabelDe,
  LiveAiDiagnosticError,
  type LiveAiErrorCode,
} from '../../utils/liveAiErrorDiagnosis';
import {
  ALL_LIVE_CEFR_LEVELS,
  getGrammarTopicsForLevel,
} from '../../utils/liveAiPromptLogic';

interface LiveAiGrammarTrainerProps {
  level: LiveCefrLevel;
  onChangeLevel?: (level: LiveCefrLevel) => void;
  initialTopicId?: string;
  hasFullAccess?: boolean;
  onRequestUnlock?: (areaLabel?: string) => void;
}

function speakGermanSentence(sentence: string, answer: string) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const full = sentence.replace(/_{2,}/g, answer);
  const utter = new SpeechSynthesisUtterance(full);
  utter.lang = 'de-DE';
  utter.rate = 0.94;
  window.speechSynthesis.speak(utter);
}

export function LiveAiGrammarTrainer({
  level,
  onChangeLevel,
  initialTopicId = 'gemischt',
  hasFullAccess = true,
  onRequestUnlock,
}: LiveAiGrammarTrainerProps) {
  const topics = useMemo(() => getGrammarTopicsForLevel(level), [level]);
  const [selectedTopicId, setSelectedTopicId] = useState<string>(initialTopicId);
  const [payload, setPayload] = useState<LiveGrammarPayload | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorState, setErrorState] = useState<{
    message: string;
    code?: LiveAiErrorCode;
  } | null>(null);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [checkedAll, setCheckedAll] = useState<boolean>(false);
  const lastThemeRef = useRef<string | undefined>(undefined);
  const abortRef = useRef<AbortController | null>(null);

  // Ensure selectedTopicId stays valid when level changes
  const effectiveTopicId = useMemo(() => {
    if (topics.some((t) => t.id === selectedTopicId)) return selectedTopicId;
    return topics[0]?.id ?? 'gemischt';
  }, [topics, selectedTopicId]);

  const generateSession = useCallback(
    async (targetLevel: LiveCefrLevel, targetTopicId: string) => {
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      setIsLoading(true);
      setErrorState(null);
      setSelectedAnswers({});
      setCheckedAll(false);

      try {
        const result = await fetchLiveGrammarExercise({
          level: targetLevel,
          topicId: targetTopicId,
          excludeTheme: lastThemeRef.current,
          itemCount: 13,
          signal: controller.signal,
        });
        if (controller.signal.aborted) return;
        lastThemeRef.current = result.meta.theme;
        setPayload(result);
      } catch (err) {
        if (controller.signal.aborted) return;
        if (err instanceof LiveAiDiagnosticError) {
          setErrorState({ message: err.message, code: err.code });
        } else {
          const msg =
            err instanceof Error
              ? err.message
              : 'Die KI-Aufgabe konnte nicht geladen werden. Bitte versuche es erneut.';
          setErrorState({ message: msg });
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    },
    []
  );

  useEffect(() => {
    void generateSession(level, effectiveTopicId);
    return () => {
      abortRef.current?.abort();
    };
  }, [level, effectiveTopicId, generateSession]);

  const totalItems = payload?.items.length ?? 0;
  const answeredCount = payload
    ? payload.items.filter((item) => Boolean(selectedAnswers[item.id])).length
    : 0;
  const correctCount = payload
    ? payload.items.filter((item) => selectedAnswers[item.id] === item.correctAnswer)
        .length
    : 0;

  return (
    <div
      data-testid="live-ai-grammar-trainer"
      className="space-y-5"
    >
      {/* CONTROL BAR: TOPIC + LEVEL + REGENERATE */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-[0_2px_12px_rgba(15,27,51,0.04)] space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#C81E1E]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Live KI-Grammatik-Trainer · Niveau {level}</span>
            </div>
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#162647]">
              Jede Sitzung generiert 13 brandneue Sätze mit Erklärung (DE + AR)
            </h2>
            <p dir="rtl" className="text-xs font-semibold text-slate-500 text-left">
              تمارين قواعد حية متجددة باستمرار مع التصحيح الفوري والشرح بالعربية والألمانية
            </p>
          </div>

          <button
            type="button"
            data-testid="live-grammar-regenerate-btn"
            disabled={isLoading}
            onClick={() => {
              if (!hasFullAccess) {
                onRequestUnlock?.(`Grammatik-Trainer ${level} (weitere Übungen)`);
                return;
              }
              void generateSession(level, effectiveTopicId);
            }}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#C81E1E] hover:bg-[#AE1919] disabled:opacity-60 disabled:cursor-not-allowed px-4 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-xs transition-colors cursor-pointer"
          >
            {isLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : !hasFullAccess ? (
              <Lock className="h-4 w-4" aria-hidden="true" />
            ) : (
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
            )}
            <span>
              {hasFullAccess
                ? 'Neue Übung / Neuen Test generieren'
                : 'Weitere Übungen freischalten'}
            </span>
          </button>
        </div>

        {/* LEVEL + TOPIC CONTROLS */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-2 border-t border-slate-100">
          {onChangeLevel && (
            <div className="md:col-span-5 space-y-1.5">
              <span className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                Sprachniveau (A1–C2)
              </span>
              <div className="flex flex-wrap gap-1.5">
                {ALL_LIVE_CEFR_LEVELS.map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    disabled={isLoading}
                    data-testid={`live-grammar-level-${lvl}`}
                    onClick={() => onChangeLevel(lvl)}
                    className={`h-9 min-w-[44px] px-2.5 rounded-lg text-xs font-extrabold border transition-colors cursor-pointer disabled:opacity-60 ${
                      level === lvl
                        ? 'bg-[#162647] border-[#162647] text-white'
                        : 'bg-[#F8FAFC] border-slate-200 text-[#162647] hover:bg-slate-100'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className={onChangeLevel ? 'md:col-span-7 space-y-1.5' : 'md:col-span-12 space-y-1.5'}>
            <label
              htmlFor="live-grammar-topic-select"
              className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500"
            >
              Grammatik-Themenbereich
            </label>
            <select
              id="live-grammar-topic-select"
              data-testid="live-grammar-topic-select"
              disabled={isLoading}
              value={effectiveTopicId}
              onChange={(e) => {
                const nextId = e.target.value;
                if (!hasFullAccess && nextId !== (topics[0]?.id ?? 'gemischt')) {
                  onRequestUnlock?.(`Grammatik-Themenbereich (${level})`);
                  return;
                }
                setSelectedTopicId(nextId);
              }}
              className="w-full h-10 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-xs sm:text-sm font-bold text-[#162647] focus:outline-none focus:ring-2 focus:ring-[#162647] disabled:opacity-60"
            >
              {topics.map((topic, idx) => (
                <option key={topic.id} value={topic.id}>
                  {!hasFullAccess && idx > 0 ? `🔒 ${topic.labelDe}` : topic.labelDe}
                </option>
              ))}
            </select>
            {topics.find((t) => t.id === effectiveTopicId)?.labelAr && (
              <p dir="rtl" className="text-xs font-semibold text-[#92400E] text-left">
                {topics.find((t) => t.id === effectiveTopicId)?.labelAr}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* LOADING STATE */}
      {isLoading && (
        <div
          data-testid="live-grammar-loading"
          className="rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center shadow-[0_2px_12px_rgba(15,27,51,0.04)] space-y-3"
        >
          <Loader2
            className="mx-auto h-9 w-9 animate-spin text-[#C81E1E]"
            aria-hidden="true"
          />
          <p className="font-display text-base sm:text-lg font-extrabold text-[#162647]">
            Neue KI-Aufgabe wird erstellt...
          </p>
          <p className="text-xs sm:text-sm text-slate-500">
            Frische {level}-Grammatiksätze mit deutscher &amp; arabischer Erklärung werden live generiert.
          </p>
        </div>
      )}

      {/* ERROR STATE */}
      {!isLoading && errorState && (
        <div
          role="alert"
          data-testid="live-grammar-error"
          className="rounded-2xl border border-rose-200 bg-[#FEF2F2] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-[#C81E1E] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-sm font-extrabold text-[#162647]">
                  {getDiagnosticLabelDe(errorState.code)}
                </p>
                {errorState.code && (
                  <span
                    data-testid="live-grammar-error-code"
                    className="rounded-md bg-rose-100 border border-rose-200 px-2 py-0.5 text-[11px] font-mono font-bold text-[#991B1B]"
                  >
                    {errorState.code}
                  </span>
                )}
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {errorState.message}
              </p>
            </div>
          </div>
          <button
            type="button"
            data-testid="live-grammar-retry-btn"
            onClick={() => void generateSession(level, effectiveTopicId)}
            className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#162647] hover:bg-[#1E335C] px-4 py-2 text-xs font-extrabold text-white cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Erneut versuchen</span>
          </button>
        </div>
      )}

      {/* GENERATED LIVE EXERCISES */}
      {!isLoading && !errorState && payload && (
        <div className="space-y-4">
          {/* SESSION HEADER + PROGRESS */}
          <div className="rounded-2xl border border-slate-200/90 bg-white px-5 py-4 flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-0.5">
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-slate-500">
                <span>Thema: {payload.meta.theme}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{totalItems} Aufgaben</span>
              </div>
              <h3 className="font-display text-base sm:text-lg font-extrabold text-[#162647]">
                {payload.title}
              </h3>
              <p className="text-xs text-slate-600">{payload.introDe}</p>
            </div>

            <div className="flex items-center gap-3">
              <div className="text-right tabular-nums">
                <p className="text-xs font-bold text-slate-500">Fortschritt</p>
                <p className="text-sm font-extrabold text-[#162647]">
                  {answeredCount} / {totalItems} beantwortet
                  {answeredCount > 0 ? ` · ${correctCount} richtig` : ''}
                </p>
              </div>
            </div>
          </div>

          {/* SENTENCE CARDS */}
          <div className="space-y-3.5">
            {payload.items.map((item) => {
              const chosen = selectedAnswers[item.id];
              const isAnswered = Boolean(chosen) || checkedAll;
              const isCorrect = chosen === item.correctAnswer;

              return (
                <article
                  key={item.id}
                  data-testid={`live-grammar-item-${item.number}`}
                  className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-[0_2px_10px_rgba(15,27,51,0.03)] space-y-3.5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <span className="text-[11px] font-extrabold text-slate-400 tabular-nums">
                        Aufgabe {item.number} / {totalItems} · {item.grammarHintDe}
                      </span>
                      <p className="text-sm sm:text-base font-bold text-[#162647] leading-relaxed">
                        {item.sentenceWithGap}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        speakGermanSentence(item.sentenceWithGap, item.correctAnswer)
                      }
                      aria-label={`Satz ${item.number} anhören`}
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-[#F8FAFC] text-[#162647] hover:bg-[#162647] hover:text-white transition-colors cursor-pointer"
                    >
                      <Volume2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  {/* 4 ANSWER OPTIONS */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {item.options.map((opt, idx) => {
                      const letter = String.fromCharCode(65 + idx);
                      const isSelected = chosen === opt;
                      const isRightOpt = opt === item.correctAnswer;

                      let btnClasses =
                        'border-slate-200 bg-[#F8FAFC] text-[#162647] hover:border-[#162647]/45 hover:bg-white';
                      if (isAnswered) {
                        if (isRightOpt) {
                          btnClasses =
                            'border-emerald-500 bg-[#ECFDF5] text-emerald-900';
                        } else if (isSelected && !isRightOpt) {
                          btnClasses = 'border-rose-400 bg-[#FEF2F2] text-rose-900';
                        } else {
                          btnClasses = 'border-slate-200 bg-slate-50 text-slate-500';
                        }
                      }

                      return (
                        <button
                          key={`${item.id}-${idx}`}
                          type="button"
                          onClick={() =>
                            setSelectedAnswers((prev) => ({
                              ...prev,
                              [item.id]: opt,
                            }))
                          }
                          className={`min-h-[44px] flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-sm font-bold transition-colors cursor-pointer ${btnClasses}`}
                        >
                          <span className="flex items-center gap-2.5">
                            <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white/80 border border-current/15 text-[11px] font-black">
                              {letter}
                            </span>
                            <span>{opt}</span>
                          </span>
                          {isAnswered && isRightOpt && (
                            <CheckCircle2
                              className="h-4 w-4 text-emerald-600 shrink-0"
                              aria-hidden="true"
                            />
                          )}
                          {isAnswered && isSelected && !isRightOpt && (
                            <XCircle
                              className="h-4 w-4 text-[#C81E1E] shrink-0"
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* IMMEDIATE BILINGUAL EXPLANATION (DE + AR) */}
                  {isAnswered && (
                    <div
                      data-testid={`live-grammar-explanation-${item.number}`}
                      className={`rounded-xl border p-3.5 space-y-1.5 ${
                        isCorrect
                          ? 'border-emerald-200 bg-[#ECFDF5]/70'
                          : 'border-amber-200 bg-[#FFFBEB]/80'
                      }`}
                    >
                      <p className="text-xs font-extrabold text-[#162647]">
                        {isCorrect
                          ? 'Richtig gelöst!'
                          : `Richtige Lösung: „${item.correctAnswer}“`}
                      </p>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                        {item.explanationDe}
                      </p>
                      <p
                        dir="rtl"
                        className="text-xs sm:text-sm font-semibold text-[#92400E] leading-relaxed text-right"
                      >
                        {item.explanationAr}
                      </p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          {/* BOTTOM SUMMARY & REGENERATE BAR */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-sm font-extrabold text-[#162647] tabular-nums">
                Ergebnis: {correctCount} von {totalItems} richtig (
                {totalItems > 0 ? Math.round((correctCount / totalItems) * 100) : 0} %)
              </p>
              <p className="text-xs text-slate-500">
                Bereit für die nächste Runde? Generiere sofort 13 völlig neue Sätze.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              {!checkedAll && (
                <button
                  type="button"
                  onClick={() => setCheckedAll(true)}
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] hover:bg-slate-100 px-4 py-2 text-xs font-extrabold text-[#162647] cursor-pointer"
                >
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  <span>Alle Lösungen anzeigen</span>
                </button>
              )}
              <button
                type="button"
                disabled={isLoading}
                onClick={() => void generateSession(level, effectiveTopicId)}
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-[#C81E1E] hover:bg-[#AE1919] px-4 py-2 text-xs sm:text-sm font-extrabold text-white shadow-xs cursor-pointer"
              >
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
                <span>Neue Übung / Neuen Test generieren</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
