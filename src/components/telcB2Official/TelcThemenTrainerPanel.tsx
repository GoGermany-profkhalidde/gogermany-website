import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  GraduationCap,
  Lock,
  MessageCircle,
  Pause,
  PenLine,
  Play,
  RotateCcw,
  Shuffle,
  Volume2,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  countGermanWords,
  evaluateTelcThemenWritingDraft,
  getTelcThemenByLevel,
  loadTelcThemenProgress,
  mergeTelcThemenProgress,
  pickRandomTelcThema,
  saveTelcThemenProgress,
  TELC_THEMEN_CATALOG,
  TELC_THEMEN_LEVEL_META,
  type TelcThemenItem,
  type TelcThemenLevelKey,
  type TelcThemenProgressMap,
  type TelcThemenSkill,
  type TelcThemenWritingEvalResult,
} from '../../utils/telcThemenLogic';
import { formatCountdownSeconds } from '../../utils/unifiedExamTrainingLogic';

export interface TelcThemenTrainerPanelProps {
  defaultLevel?: TelcThemenLevelKey;
  defaultSkill?: 'all' | TelcThemenSkill;
  userId?: string | null;
  compactHeader?: boolean;
  hasFullAccess?: boolean;
  onRequestUnlock?: (areaLabel?: string) => void;
}

const LEVEL_ORDER: TelcThemenLevelKey[] = ['B1', 'B2', 'C1_Hochschule'];
const UMLAUTS = ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'] as const;

export function TelcThemenTrainerPanel({
  defaultLevel = 'B2',
  defaultSkill = 'all',
  userId,
  compactHeader = false,
  hasFullAccess = true,
  onRequestUnlock,
}: TelcThemenTrainerPanelProps) {
  const [selectedLevel, setSelectedLevel] = useState<TelcThemenLevelKey>(defaultLevel);
  const [selectedSkill, setSelectedSkill] = useState<'all' | TelcThemenSkill>(defaultSkill);
  const [activeTopic, setActiveTopic] = useState<TelcThemenItem | null>(null);
  const [progress, setProgress] = useState<TelcThemenProgressMap>(() =>
    loadTelcThemenProgress(userId)
  );

  // Interactive runner states
  const [checkedPoints, setCheckedPoints] = useState<Record<number, boolean>>({});
  const [notes, setNotes] = useState<string>('');
  const [writingDraft, setWritingDraft] = useState<string>('');
  const [writingEval, setWritingEval] = useState<TelcThemenWritingEvalResult | null>(null);
  const [secondsLeft, setSecondsLeft] = useState<number>(180);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);
  const [speakingPhraseIdx, setSpeakingPhraseIdx] = useState<number | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    setSelectedLevel(defaultLevel);
  }, [defaultLevel]);

  useEffect(() => {
    setProgress(loadTelcThemenProgress(userId));
  }, [userId]);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  useEffect(() => {
    if (!timerRunning || !activeTopic) return;
    const handle = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(handle);
  }, [timerRunning, activeTopic]);

  const visibleTopics = useMemo(
    () => getTelcThemenByLevel(selectedLevel, selectedSkill),
    [selectedLevel, selectedSkill]
  );

  const levelCounts = useMemo(
    () => ({
      B1: getTelcThemenByLevel('B1').length,
      B2: getTelcThemenByLevel('B2').length,
      C1_Hochschule: getTelcThemenByLevel('C1_Hochschule').length,
    }),
    []
  );

  const completedTotal = useMemo(
    () => TELC_THEMEN_CATALOG.filter((item) => progress[item.id]?.completed).length,
    [progress]
  );
  const completedPercent = Math.round(
    (completedTotal / Math.max(1, TELC_THEMEN_CATALOG.length)) * 100
  );

  const stopSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingPhraseIdx(null);
  };

  const speakPhrase = (phrase: string, idx: number) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(phrase.replace(/\.\.\./g, ''));
    utter.lang = 'de-DE';
    utter.rate = 0.95;
    const deVoice = window.speechSynthesis
      .getVoices()
      .find((v) => v.lang.toLowerCase().startsWith('de'));
    if (deVoice) utter.voice = deVoice;
    utter.onend = () => setSpeakingPhraseIdx(null);
    utter.onerror = () => setSpeakingPhraseIdx(null);
    setSpeakingPhraseIdx(idx);
    window.speechSynthesis.speak(utter);
  };

  const openTopic = (topic: TelcThemenItem) => {
    stopSpeech();
    setActiveTopic(topic);
    setCheckedPoints({});
    const savedNotes = progress[topic.id]?.notes ?? '';
    setNotes(savedNotes);
    setWritingDraft(topic.skill === 'schreiben' ? savedNotes : '');
    setWritingEval(null);
    setSecondsLeft(topic.suggestedSeconds);
    setTimerRunning(false);
  };

  const handleStartRandom = () => {
    const picked = pickRandomTelcThema(selectedLevel, selectedSkill, activeTopic?.id);
    if (picked) openTopic(picked);
  };

  const persistProgress = (
    itemId: string,
    update: { completed: boolean; score?: number; maxScore?: number; notes?: string }
  ) => {
    const next = mergeTelcThemenProgress(progress, itemId, update);
    setProgress(next);
    saveTelcThemenProgress(userId, next);
  };

  const handleMarkSpeakingDone = () => {
    if (!activeTopic) return;
    persistProgress(activeTopic.id, {
      completed: true,
      notes: notes.trim(),
    });
  };

  const handleEvaluateWriting = () => {
    if (!activeTopic || activeTopic.skill !== 'schreiben') return;
    const result = evaluateTelcThemenWritingDraft(activeTopic, writingDraft);
    setWritingEval(result);
    persistProgress(activeTopic.id, {
      completed: result.passed,
      score: result.score,
      maxScore: result.maxScore,
      notes: writingDraft,
    });
  };

  const insertAtCursor = (snippet: string) => {
    const el = textareaRef.current;
    if (!el) {
      setWritingDraft((prev) => `${prev}${snippet}`);
      return;
    }
    const start = el.selectionStart ?? writingDraft.length;
    const end = el.selectionEnd ?? writingDraft.length;
    const next = `${writingDraft.slice(0, start)}${snippet}${writingDraft.slice(end)}`;
    setWritingDraft(next);
    window.requestAnimationFrame(() => {
      el.focus();
      const pos = start + snippet.length;
      el.setSelectionRange(pos, pos);
    });
  };

  const levelMeta = TELC_THEMEN_LEVEL_META[selectedLevel];
  const wordCount = activeTopic?.skill === 'schreiben' ? countGermanWords(writingDraft) : 0;

  return (
    <section
      data-testid="telc-themen-trainer-panel"
      aria-label="TELC Themen-Trainer B1, B2 und C1 Hochschule"
      className="space-y-5 pb-8"
    >
      {/* HEADER & LEVEL / SKILL FILTER CARD */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-6 shadow-[0_3px_14px_rgba(15,27,51,0.04)] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#162647] text-[#FBBF24]">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="space-y-0.5">
              <h2
                data-testid="telc-themen-heading"
                className={`font-display font-extrabold text-[#162647] tracking-tight ${
                  compactHeader ? 'text-lg sm:text-xl' : 'text-xl sm:text-2xl'
                }`}
              >
                TELC Themen-Trainer · {levelMeta.labelDe}
              </h2>
              <p className="text-xs sm:text-sm font-medium text-slate-500">
                {levelMeta.subtitleDe}
              </p>
              <p dir="rtl" className="text-xs font-semibold text-slate-400">
                {levelMeta.subtitleAr}
              </p>
            </div>
          </div>

          <button
            type="button"
            data-testid="telc-themen-random-btn"
            onClick={() => {
              if (!hasFullAccess) {
                onRequestUnlock?.(`TELC Themen-Trainer ${levelMeta.shortLabel}`);
                return;
              }
              handleStartRandom();
            }}
            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-[#C81E1E] hover:bg-[#AE1919] px-4 py-2 text-xs sm:text-sm font-extrabold text-white shadow-xs transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {hasFullAccess ? (
              <Shuffle className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Lock className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{hasFullAccess ? 'Zufälliges Thema' : 'Alle Themen freischalten'}</span>
          </button>
        </div>

        {/* LEVEL SWITCHER (B1 | B2 | C1 Hochschule) + SKILL FILTER */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-3 border-t border-slate-100">
          <div
            role="tablist"
            aria-label="TELC Niveau wählen"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-[#F4F6FA] p-1 border border-slate-200/75"
          >
            {LEVEL_ORDER.map((lvl) => {
              const active = selectedLevel === lvl;
              return (
                <button
                  key={lvl}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-testid={`telc-themen-level-${lvl}`}
                  onClick={() => {
                    stopSpeech();
                    setSelectedLevel(lvl);
                    setActiveTopic(null);
                  }}
                  className={`h-9 px-3.5 rounded-lg text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                    active
                      ? 'bg-[#162647] text-white shadow-xs'
                      : 'text-[#162647] hover:bg-white'
                  }`}
                >
                  {TELC_THEMEN_LEVEL_META[lvl].shortLabel} ({levelCounts[lvl]})
                </button>
              );
            })}
          </div>

          <div
            role="tablist"
            aria-label="Prüfungsteil filtern"
            className="inline-flex items-center gap-1 rounded-xl bg-[#F4F6FA] p-1 border border-slate-200/75 self-start md:self-auto"
          >
            {(
              [
                { id: 'all', label: 'Alle' },
                { id: 'sprechen', label: 'Sprechen' },
                { id: 'schreiben', label: 'Schreiben' },
              ] as const
            ).map((sk) => {
              const active = selectedSkill === sk.id;
              return (
                <button
                  key={sk.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-testid={`telc-themen-skill-${sk.id}`}
                  onClick={() => {
                    stopSpeech();
                    setSelectedSkill(sk.id);
                    setActiveTopic(null);
                  }}
                  className={`h-9 px-3 rounded-lg text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-white text-[#162647] shadow-xs'
                      : 'text-slate-600 hover:text-[#162647]'
                  }`}
                >
                  {sk.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* PROGRESS BAR */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-bold text-slate-600 tabular-nums">
            <span>Gesamtfortschritt (B1 · B2 · C1 Hochschule)</span>
            <span data-testid="telc-themen-progress-label" className="text-[#162647] font-extrabold">
              {completedTotal} / {TELC_THEMEN_CATALOG.length} · {completedPercent} %
            </span>
          </div>
          <div
            role="progressbar"
            aria-label="Fortschritt TELC Themen-Trainer"
            aria-valuenow={completedTotal}
            aria-valuemin={0}
            aria-valuemax={TELC_THEMEN_CATALOG.length}
            className="h-2 w-full overflow-hidden rounded-full bg-slate-100 border border-slate-200/70"
          >
            <div
              className="h-full rounded-full bg-emerald-600 transition-all duration-300"
              style={{ width: `${Math.max(completedPercent, completedTotal > 0 ? 4 : 0)}%` }}
            />
          </div>
        </div>
      </div>

      {/* ACTIVE TOPIC INTERACTIVE RUNNER OR TOPIC GRID */}
      {activeTopic ? (
        <div
          data-testid="telc-themen-active-runner"
          data-topic-id={activeTopic.id}
          className="space-y-4"
        >
          {/* Runner Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white px-4 py-3 shadow-xs">
            <button
              type="button"
              data-testid="telc-themen-back-list-btn"
              onClick={() => {
                stopSpeech();
                setActiveTopic(null);
              }}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 bg-[#F8FAFC] hover:bg-slate-100 px-3 text-xs font-extrabold text-[#162647] cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Zur Themenübersicht</span>
            </button>

            <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
              <span>{TELC_THEMEN_LEVEL_META[activeTopic.level].shortLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{activeTopic.partLabelDe}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{activeTopic.pointsLabelDe}</span>
            </div>

            {/* Preparation / Speaking Timer */}
            <div className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-xs font-extrabold tabular-nums text-[#162647]">
              <Clock className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
              <span data-testid="telc-themen-timer">
                {formatCountdownSeconds(secondsLeft)}
              </span>
              <button
                type="button"
                data-testid="telc-themen-timer-toggle"
                aria-label={timerRunning ? 'Timer pausieren' : 'Timer starten'}
                onClick={() => setTimerRunning((prev) => !prev)}
                className="ml-1 rounded p-1 text-slate-600 hover:bg-slate-200/70 cursor-pointer"
              >
                {timerRunning ? (
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                aria-label="Timer zurücksetzen"
                onClick={() => {
                  setTimerRunning(false);
                  setSecondsLeft(activeTopic.suggestedSeconds);
                }}
                className="rounded p-1 text-slate-500 hover:bg-slate-200/70 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {activeTopic.skill === 'sprechen' ? (
            /* SPRECHEN INTERACTIVE SPLIT WORKSPACE */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              {/* Left: Topic & Interactive Leitfragen / Aspekte / Schwerpunkte Checklist */}
              <div className="lg:col-span-6 rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-xs space-y-4">
                <div className="space-y-1">
                  <p className="text-xs font-bold text-slate-500">
                    {activeTopic.partLabelDe}
                    <span className="mx-1.5" aria-hidden="true">
                      ·
                    </span>
                    <span dir="rtl">{activeTopic.partLabelAr}</span>
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#162647] leading-snug">
                    {activeTopic.title}
                  </h3>
                </div>

                <div className="space-y-2.5 pt-2 border-t border-slate-100">
                  <h4 className="text-xs font-extrabold text-slate-500">
                    {activeTopic.pointsHeadingDe} (zum Abhaken beim Sprechen)
                  </h4>
                  <div className="space-y-2">
                    {activeTopic.points.map((point, idx) => {
                      const checked = Boolean(checkedPoints[idx]);
                      return (
                        <button
                          key={idx}
                          type="button"
                          data-testid={`telc-themen-point-${idx}`}
                          aria-pressed={checked}
                          onClick={() =>
                            setCheckedPoints((prev) => ({ ...prev, [idx]: !prev[idx] }))
                          }
                          className={`w-full flex items-start gap-3 rounded-xl border p-3.5 text-left text-sm font-semibold transition-colors cursor-pointer ${
                            checked
                              ? 'border-emerald-300 bg-emerald-50/70 text-emerald-950'
                              : 'border-slate-200/85 bg-[#F8FAFC] hover:bg-white text-[#162647]'
                          }`}
                        >
                          <span
                            className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                              checked
                                ? 'border-emerald-600 bg-emerald-600 text-white'
                                : 'border-slate-300 bg-white'
                            }`}
                          >
                            {checked && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                          </span>
                          <span className="leading-snug">{point}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right: Redemittel with German Audio + Stichpunkte Notes */}
              <div className="lg:col-span-6 space-y-4">
                <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-display text-sm font-extrabold text-[#162647]">
                      Nützliche Redemittel ({TELC_THEMEN_LEVEL_META[activeTopic.level].shortLabel})
                    </h4>
                    <span className="text-xs font-medium text-slate-400">
                      Klicke auf Anhören für Aussprache
                    </span>
                  </div>
                  <div className="space-y-2">
                    {activeTopic.redemittel.map((phrase, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-[#F8FAFC] px-3.5 py-2.5"
                      >
                        <p className="text-xs sm:text-sm font-medium text-[#162647] leading-relaxed">
                          {phrase}
                        </p>
                        <button
                          type="button"
                          data-testid={`telc-themen-speak-phrase-${idx}`}
                          onClick={() => speakPhrase(phrase, idx)}
                          aria-label={`Redemittel ${idx + 1} anhören`}
                          className={`inline-flex h-8 shrink-0 items-center gap-1 rounded-lg border px-2.5 text-xs font-extrabold transition-colors cursor-pointer ${
                            speakingPhraseIdx === idx
                              ? 'border-[#C81E1E] bg-[#C81E1E] text-white'
                              : 'border-slate-200 bg-white text-[#162647] hover:border-[#162647]/40'
                          }`}
                        >
                          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Anhören</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs space-y-3">
                  <label
                    htmlFor="telc-themen-speaking-notes"
                    className="block font-display text-sm font-extrabold text-[#162647]"
                  >
                    Deine Stichpunkte für die Prüfung
                  </label>
                  <textarea
                    id="telc-themen-speaking-notes"
                    data-testid="telc-themen-speaking-notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={4}
                    placeholder="Schreibe hier kurze Stichpunkte, Pro-/Contra-Argumente oder Beispiele..."
                    className="w-full rounded-xl border border-slate-300 bg-[#F8FAFC] p-3.5 text-sm text-[#162647] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#162647]/20"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    {progress[activeTopic.id]?.completed ? (
                      <span
                        data-testid="telc-themen-completed-badge"
                        className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-700"
                      >
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        <span>Thema als geübt gespeichert</span>
                      </span>
                    ) : (
                      <span className="text-xs text-slate-500">
                        Speichere deinen Fortschritt nach dem freien Sprechen.
                      </span>
                    )}
                    <button
                      type="button"
                      data-testid="telc-themen-mark-done-btn"
                      onClick={handleMarkSpeakingDone}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-2 text-xs sm:text-sm font-extrabold text-white transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      <span>Als geübt markieren</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* SCHREIBEN INTERACTIVE SPLIT WORKSPACE */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              {/* Left: Briefing, Structure Checklist & Click-to-insert Redemittel */}
              <div className="lg:col-span-5 space-y-4">
                <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs space-y-3">
                  <p className="text-xs font-bold text-slate-500">
                    {activeTopic.partLabelDe} · Mind. {activeTopic.minWords ?? 150} Wörter
                  </p>
                  <h3 className="font-display text-xl font-extrabold text-[#162647] leading-snug">
                    {activeTopic.title}
                  </h3>
                  <div className="space-y-2 pt-2 border-t border-slate-100">
                    <h4 className="text-xs font-extrabold text-slate-500">
                      {activeTopic.pointsHeadingDe}
                    </h4>
                    {activeTopic.points.map((pt, idx) => {
                      const checked = Boolean(checkedPoints[idx]);
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() =>
                            setCheckedPoints((prev) => ({ ...prev, [idx]: !prev[idx] }))
                          }
                          className={`w-full flex items-start gap-2.5 rounded-xl border p-3 text-left text-xs font-semibold transition-colors cursor-pointer ${
                            checked
                              ? 'border-emerald-300 bg-emerald-50/70 text-emerald-900'
                              : 'border-slate-200/80 bg-[#F8FAFC] text-slate-700'
                          }`}
                        >
                          <span
                            className={`mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                              checked
                                ? 'border-emerald-600 bg-emerald-600 text-white'
                                : 'border-slate-300 bg-white'
                            }`}
                          >
                            {checked && <Check className="h-3 w-3 stroke-[3]" />}
                          </span>
                          <span>{pt}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-display text-sm font-extrabold text-[#162647]">
                      Redemittel zum Einfügen
                    </h4>
                    {activeTopic.sampleOpening && (
                      <button
                        type="button"
                        data-testid="telc-themen-insert-opening-btn"
                        onClick={() =>
                          setWritingDraft((prev) =>
                            prev.trim() ? prev : activeTopic.sampleOpening ?? ''
                          )
                        }
                        className="text-xs font-extrabold text-[#C81E1E] hover:underline cursor-pointer"
                      >
                        + Einstieg einfügen
                      </button>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    {activeTopic.redemittel.map((phrase, idx) => (
                      <button
                        key={idx}
                        type="button"
                        data-testid={`telc-themen-insert-redemittel-${idx}`}
                        onClick={() => insertAtCursor(`${phrase} `)}
                        className="w-full rounded-lg border border-slate-200/80 bg-[#F8FAFC] hover:border-[#162647]/40 px-3 py-2 text-left text-xs font-medium text-slate-700 cursor-pointer transition-colors"
                      >
                        + {phrase}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: German Editor + Word Counter + Rubric Evaluation */}
              <div className="lg:col-span-7 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-xs font-bold text-slate-500 mr-1">
                      Sonderzeichen:
                    </span>
                    {UMLAUTS.map((ch) => (
                      <button
                        key={ch}
                        type="button"
                        onClick={() => insertAtCursor(ch)}
                        className="h-8 w-8 rounded-lg border border-slate-200 bg-[#F8FAFC] hover:bg-slate-100 text-xs font-extrabold text-[#162647] cursor-pointer"
                      >
                        {ch}
                      </button>
                    ))}
                  </div>

                  <span
                    data-testid="telc-themen-word-count"
                    className={`text-xs font-extrabold tabular-nums ${
                      wordCount >= (activeTopic.minWords ?? 150)
                        ? 'text-emerald-700'
                        : 'text-[#162647]'
                    }`}
                  >
                    {wordCount} / {activeTopic.minWords ?? 150} Wörter
                  </span>
                </div>

                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      wordCount >= (activeTopic.minWords ?? 150)
                        ? 'bg-emerald-600'
                        : 'bg-[#C81E1E]'
                    }`}
                    style={{
                      width: `${Math.min(
                        100,
                        Math.round((wordCount / (activeTopic.minWords ?? 150)) * 100)
                      )}%`,
                    }}
                  />
                </div>

                <textarea
                  ref={textareaRef}
                  data-testid="telc-themen-writing-textarea"
                  value={writingDraft}
                  onChange={(e) => setWritingDraft(e.target.value)}
                  rows={12}
                  aria-label="Dein deutscher Text"
                  placeholder="Schreibe hier deinen Text oder klicke links auf ein Redemittel..."
                  className="w-full rounded-xl border border-slate-300 bg-[#F8FAFC] p-4 text-sm leading-relaxed text-[#162647] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#162647]/20 resize-y"
                />

                {writingEval && (
                  <div
                    data-testid="telc-themen-writing-feedback"
                    className={`rounded-xl border p-4 space-y-3 ${
                      writingEval.passed
                        ? 'border-emerald-200 bg-emerald-50/50'
                        : 'border-amber-200 bg-amber-50/50'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-display text-sm sm:text-base font-extrabold text-[#162647]">
                        {writingEval.passed
                          ? 'Bestanden — Solide Textleistung!'
                          : 'Noch ausbaufähig — Prüfe die Kriterien unten'}
                      </p>
                      <span className="text-sm font-black tabular-nums text-[#162647]">
                        {writingEval.score} / {writingEval.maxScore} Punkte
                      </span>
                    </div>
                    <div className="space-y-2">
                      {writingEval.criteria.map((c) => (
                        <div
                          key={c.id}
                          className="flex items-start justify-between gap-3 rounded-lg border border-slate-200/80 bg-white p-3"
                        >
                          <div className="space-y-0.5">
                            <p className="text-xs font-extrabold text-[#162647]">
                              {c.labelDe}
                            </p>
                            <p className="text-xs text-slate-600">{c.tipDe}</p>
                          </div>
                          <span
                            className={`shrink-0 text-xs font-black tabular-nums ${
                              c.met ? 'text-emerald-700' : 'text-amber-800'
                            }`}
                          >
                            {c.points} / {c.maxPoints}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    data-testid="telc-themen-evaluate-writing-btn"
                    onClick={handleEvaluateWriting}
                    className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#C81E1E] hover:bg-[#AE1919] px-4 py-2.5 text-sm font-extrabold text-white shadow-xs transition-colors cursor-pointer"
                  >
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>Text auswerten</span>
                  </button>
                  <button
                    type="button"
                    aria-label="Entwurf zurücksetzen"
                    onClick={() => {
                      setWritingDraft('');
                      setWritingEval(null);
                    }}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-[#F8FAFC] hover:bg-slate-100 text-slate-600 cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* TOPIC CARDS GRID FOR SELECTED LEVEL & SKILL */
        <div
          data-testid={`telc-themen-grid-${selectedLevel}`}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {visibleTopics.map((topic, index) => {
            const entry = progress[topic.id];
            const done = Boolean(entry?.completed);
            const isSpeaking = topic.skill === 'sprechen';
            const Icon = isSpeaking ? MessageCircle : PenLine;
            const isUnlocked = hasFullAccess || index === 0;

            return (
              <button
                key={topic.id}
                type="button"
                data-testid={`telc-themen-card-${topic.id}`}
                onClick={() => {
                  if (!isUnlocked) {
                    onRequestUnlock?.(`TELC Themen-Trainer · ${topic.title}`);
                    return;
                  }
                  openTopic(topic);
                }}
                className={`group flex flex-col justify-between rounded-2xl border bg-white p-5 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E1E] ${
                  done
                    ? 'border-emerald-300 bg-emerald-50/20 hover:shadow-[0_8px_24px_rgba(15,27,51,0.08)]'
                    : !isUnlocked
                      ? 'border-slate-200/80 bg-slate-50/60 hover:border-amber-300 hover:shadow-[0_6px_18px_rgba(15,27,51,0.06)]'
                      : 'border-slate-200/90 hover:border-[#162647]/45 hover:shadow-[0_8px_24px_rgba(15,27,51,0.08)]'
                }`}
              >
                <div className="space-y-3">
                  {/* Clean unboxed metadata kicker */}
                  <div className="flex items-center justify-between gap-2 text-xs font-bold text-slate-500">
                    <span className="inline-flex items-center gap-1.5">
                      <Icon
                        className={`h-3.5 w-3.5 shrink-0 ${
                          isSpeaking ? 'text-emerald-700' : 'text-[#C81E1E]'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{topic.partLabelDe}</span>
                    </span>
                    {done ? (
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-extrabold">
                        <Check className="h-3.5 w-3.5 stroke-[3]" aria-hidden="true" />
                        <span>Geübt</span>
                      </span>
                    ) : !hasFullAccess && index === 0 ? (
                      <span className="text-[11px] font-extrabold text-emerald-700">
                        Gratis testen
                      </span>
                    ) : !isUnlocked ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-[#B45309]">
                        <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Gesperrt</span>
                      </span>
                    ) : null}
                  </div>

                  <h3 className="font-display text-base font-extrabold text-[#162647] leading-snug group-hover:text-[#C81E1E] transition-colors">
                    {topic.title}
                  </h3>

                  {/* Compact Leitfragen / Aspekte / Schwerpunkte preview */}
                  <ul className="space-y-1.5 pt-1 text-xs text-slate-600">
                    {topic.points.slice(0, 3).map((pt, idx) => (
                      <li key={idx} className="flex items-start gap-2 leading-relaxed">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-300"
                        />
                        <span className="line-clamp-2">{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-extrabold text-[#162647] group-hover:text-[#C81E1E]">
                  <span className="text-slate-500 font-semibold tabular-nums">
                    {topic.pointsLabelDe}
                  </span>
                  {isUnlocked ? (
                    <span className="inline-flex items-center gap-1">
                      <span>Trainieren</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[#B45309]">
                      <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Freischalten</span>
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}
