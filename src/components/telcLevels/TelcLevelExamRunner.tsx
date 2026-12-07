import {
  ArrowLeft,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  FileCheck2,
  Headphones,
  MessageCircle,
  Pause,
  PenLine,
  Play,
  Puzzle,
  RotateCcw,
  Square,
  Volume2,
  XCircle,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type {
  TelcA1OfficialExam,
  TelcA2OfficialExam,
  TelcB1OfficialExam,
  TelcFormGap,
  TelcJuniorExam,
  TelcLevelScoreResult,
  TelcLevelTabId,
  TelcMcItem,
  TelcRfItem,
  TelcTranscriptLine,
} from '../../types/telcLevels';
import {
  evaluateTelcWritingDraft,
  isFormGapAnswerCorrect,
  scoreAnyTelcJuniorExam,
  TELC_LEVEL_FORMAT_META,
} from '../../utils/telcLevelEngine';

export interface TelcLevelExamRunnerProps {
  exam: TelcJuniorExam;
  initialTab?: TelcLevelTabId;
  onBack: () => void;
  onSaveProgress?: (examId: string, level: TelcJuniorExam['level'], percent: number, passed: boolean, partId: string) => void;
}

type RunnerSectionId =
  | 'lesen'
  | 'sprachbausteine'
  | 'hoeren'
  | 'schreiben'
  | 'sprechen'
  | 'ergebnis';

function formatClock(totalSeconds: number): string {
  const mins = Math.floor(Math.max(0, totalSeconds) / 60);
  const secs = Math.max(0, totalSeconds) % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/* ============================================================================
 * REUSABLE WEB SPEECH TTS AUDIO PLAYER FOR HÖREN (0.8x / 1.0x + TRANSCRIPT)
 * ========================================================================== */
function TelcTtsAudioBlock({
  blockId,
  title,
  transcript,
}: {
  blockId: string;
  title: string;
  transcript: TelcTranscriptLine[];
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeLineIdx, setActiveLineIdx] = useState<number>(-1);
  const [rate, setRate] = useState<0.8 | 1.0>(1.0);
  const [showTranscript, setShowTranscript] = useState(false);

  const stopSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
    setActiveLineIdx(-1);
  };

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [blockId]);

  const startSpeech = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setShowTranscript(true);
      return;
    }
    window.speechSynthesis.cancel();
    setIsPlaying(true);

    let idx = 0;
    const speakNext = () => {
      if (idx >= transcript.length) {
        setIsPlaying(false);
        setActiveLineIdx(-1);
        return;
      }
      setActiveLineIdx(idx);
      const line = transcript[idx];
      const utter = new SpeechSynthesisUtterance(`${line.speaker}: ${line.text}`);
      utter.lang = 'de-DE';
      utter.rate = rate;
      utter.onend = () => {
        idx += 1;
        speakNext();
      };
      utter.onerror = () => {
        setIsPlaying(false);
        setActiveLineIdx(-1);
      };
      window.speechSynthesis.speak(utter);
    };
    speakNext();
  };

  return (
    <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#C81E1E] text-white">
            <Volume2 className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-black uppercase tracking-wide text-[#C81E1E]">
              Audio-Wiedergabe (Deutsch)
            </p>
            <p className="text-sm font-extrabold text-[#162647]">{title}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg border border-rose-200 bg-white p-0.5">
            {([0.8, 1.0] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRate(r)}
                className={`px-2 py-1 rounded-md text-[11px] font-extrabold cursor-pointer ${
                  rate === r ? 'bg-[#162647] text-white' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {r === 0.8 ? '0.8x Langsam' : '1.0x Normal'}
              </button>
            ))}
          </div>

          {!isPlaying ? (
            <button
              type="button"
              data-testid={`audio-play-${blockId}`}
              onClick={startSpeech}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#C81E1E] hover:bg-[#AE1919] px-3.5 text-xs font-extrabold text-white cursor-pointer"
            >
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Abspielen</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={stopSpeech}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#162647] hover:bg-slate-800 px-3.5 text-xs font-extrabold text-white cursor-pointer"
            >
              <Square className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Stoppen</span>
            </button>
          )}

          <button
            type="button"
            data-testid={`audio-transcript-toggle-${blockId}`}
            onClick={() => setShowTranscript((v) => !v)}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 px-3 text-xs font-extrabold text-[#162647] cursor-pointer"
          >
            {showTranscript ? (
              <>
                <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Transkript ausblenden</span>
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Transkript anzeigen</span>
              </>
            )}
          </button>
        </div>
      </div>

      {showTranscript && (
        <div className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-2 max-h-72 overflow-y-auto">
          {transcript.map((line, i) => (
            <p
              key={`${blockId}-line-${i}`}
              className={`text-xs sm:text-sm leading-relaxed rounded-lg px-2.5 py-1.5 transition-colors ${
                activeLineIdx === i
                  ? 'bg-amber-100 text-[#162647] font-semibold'
                  : 'text-slate-700'
              }`}
            >
              <strong className="text-[#162647]">{line.speaker}:</strong> {line.text}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * MC & R/F QUESTION RENDERERS
 * ========================================================================== */
function McQuestionList({
  items,
  answers,
  onSelect,
  showSolutions,
}: {
  items: TelcMcItem[];
  answers: Record<number, string>;
  onSelect: (num: number, key: string) => void;
  showSolutions: boolean;
}) {
  return (
    <div className="space-y-3">
      {items.map((item) => {
        const chosen = answers[item.number];
        const isCorrect = chosen === item.correctKey;
        return (
          <div
            key={item.number}
            className="rounded-xl border border-slate-200 bg-white p-4 space-y-2.5"
          >
            <div className="flex items-start justify-between gap-2">
              <p className="text-sm font-extrabold text-[#162647]">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#162647] text-white text-xs font-black mr-2">
                  {item.number}
                </span>
                {item.prompt}
              </p>
              {showSolutions && (
                <span
                  className={`shrink-0 inline-flex items-center gap-1 text-xs font-black ${
                    isCorrect ? 'text-emerald-700' : 'text-rose-700'
                  }`}
                >
                  {isCorrect ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                  Lösung: {item.correctKey.toUpperCase()}
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {(['a', 'b', 'c'] as const).map((k) => {
                const selected = chosen === k;
                let btnStyle = 'border-slate-200 bg-slate-50/70 text-slate-700 hover:border-[#162647]/40';
                if (showSolutions && k === item.correctKey) {
                  btnStyle = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-bold';
                } else if (showSolutions && selected && k !== item.correctKey) {
                  btnStyle = 'border-rose-400 bg-rose-50 text-rose-900';
                } else if (selected) {
                  btnStyle = 'border-[#162647] bg-[#162647] text-white font-bold';
                }
                return (
                  <button
                    key={k}
                    type="button"
                    onClick={() => onSelect(item.number, k)}
                    className={`rounded-xl border px-3 py-2.5 text-left text-xs sm:text-sm transition-colors cursor-pointer ${btnStyle}`}
                  >
                    <span className="font-black uppercase mr-1.5">{k})</span>
                    {item.options[k]}
                  </button>
                );
              })}
            </div>

            {showSolutions && (
              <p className="text-xs text-slate-600 bg-slate-50 rounded-lg px-3 py-2 border border-slate-100">
                <strong className="text-[#162647]">Erklärung:</strong> {item.explanationDe}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}

function RfQuestionList({
  items,
  answers,
  onSelect,
  showSolutions,
  plusMinusLabels = false,
}: {
  items: TelcRfItem[];
  answers: Record<number, string>;
  onSelect: (num: number, key: string) => void;
  showSolutions: boolean;
  plusMinusLabels?: boolean;
}) {
  return (
    <div className="space-y-3">
      {items.map((item) => {
        const chosen = answers[item.number];
        const isCorrect = chosen === item.correctKey;
        return (
          <div
            key={item.number}
            className="rounded-xl border border-slate-200 bg-white p-4 space-y-2.5"
          >
            {item.contextText && (
              <div className="rounded-lg border-2 border-dashed border-amber-300 bg-amber-50/70 px-3.5 py-2.5">
                {item.contextTitle && (
                  <p className="text-[11px] font-black uppercase tracking-wide text-amber-900">
                    {item.contextTitle}
                  </p>
                )}
                <p className="text-sm font-bold text-[#162647] mt-0.5">{item.contextText}</p>
              </div>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-sm font-bold text-[#162647]">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#162647] text-white text-xs font-black mr-2">
                  {item.number}
                </span>
                {item.statement}
              </p>

              <div className="flex items-center gap-2 shrink-0">
                {(['richtig', 'falsch'] as const).map((k) => {
                  const selected = chosen === k;
                  let style = 'border-slate-200 bg-slate-50 text-slate-700 hover:border-[#162647]/40';
                  if (showSolutions && k === item.correctKey) {
                    style = 'border-emerald-500 bg-emerald-100 text-emerald-900 font-black';
                  } else if (showSolutions && selected && k !== item.correctKey) {
                    style = 'border-rose-400 bg-rose-100 text-rose-900 font-black';
                  } else if (selected) {
                    style = 'border-[#162647] bg-[#162647] text-white font-black';
                  }
                  return (
                    <button
                      key={k}
                      type="button"
                      onClick={() => onSelect(item.number, k)}
                      className={`h-9 px-3.5 rounded-lg border text-xs transition-colors cursor-pointer ${style}`}
                    >
                      {k === 'richtig'
                        ? plusMinusLabels
                          ? 'Richtig (+)'
                          : 'Richtig'
                        : plusMinusLabels
                          ? 'Falsch (−)'
                          : 'Falsch'}
                    </button>
                  );
                })}
              </div>
            </div>

            {showSolutions && (
              <p
                className={`text-xs rounded-lg px-3 py-2 border ${
                  isCorrect
                    ? 'bg-emerald-50/70 border-emerald-200 text-emerald-900'
                    : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}
              >
                <strong>Lösung ({item.correctKey === 'richtig' ? 'Richtig' : 'Falsch'}):</strong>{' '}
                {item.explanationDe}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ============================================================================
 * FORMULAR (A1 / A2 SCHREIBEN TEIL 1)
 * ========================================================================== */
function FormularSection({
  title,
  instruction,
  contextText,
  gaps,
  formAnswers,
  onChangeGap,
  showSolutions,
}: {
  title: string;
  instruction: string;
  contextText: string;
  gaps: TelcFormGap[];
  formAnswers: Record<number, string>;
  onChangeGap: (num: number, val: string) => void;
  showSolutions: boolean;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
      <div>
        <span className="inline-block rounded-md bg-amber-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-amber-900">
          Schreiben Teil 1 · Formular (5 Punkte)
        </span>
        <h3 className="font-display text-lg font-extrabold text-[#162647] mt-1">{title}</h3>
        <p className="text-xs text-slate-500 mt-0.5">{instruction}</p>
      </div>

      <div className="rounded-xl border border-blue-200/80 bg-blue-50/50 p-4 text-sm text-[#162647] leading-relaxed">
        {contextText}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {gaps.map((gap) => {
          const val = formAnswers[gap.number] ?? '';
          const ok = isFormGapAnswerCorrect(gap, val);
          return (
            <div key={gap.number} className="space-y-1">
              <label className="block text-xs font-extrabold text-[#162647]">
                ({gap.number}) {gap.label}
              </label>
              <input
                type="text"
                data-testid={`form-gap-${gap.number}`}
                value={val}
                onChange={(e) => onChangeGap(gap.number, e.target.value)}
                placeholder={gap.placeholder ?? 'Hier eintragen...'}
                className={`w-full h-10 rounded-xl border px-3 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#162647] ${
                  showSolutions
                    ? ok
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                      : 'border-rose-400 bg-rose-50 text-rose-900'
                    : 'border-slate-300 bg-white text-[#162647]'
                }`}
              />
              {showSolutions && (
                <p className="text-[11px] font-bold text-emerald-800">
                  Musterlösung: {gap.displayAnswer}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================================
 * MAIN RUNNER COMPONENT
 * ========================================================================== */
export function TelcLevelExamRunner({
  exam,
  initialTab,
  onBack,
  onSaveProgress,
}: TelcLevelExamRunnerProps) {
  const meta = TELC_LEVEL_FORMAT_META[exam.level];
  const defaultSection: RunnerSectionId =
    initialTab && initialTab !== 'komplett'
      ? initialTab
      : exam.level === 'B1'
        ? 'lesen'
        : 'hoeren';

  const [section, setSection] = useState<RunnerSectionId>(defaultSection);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [formAnswers, setFormAnswers] = useState<Record<number, string>>({});
  const [writingDraft, setWritingDraft] = useState('');
  const [showModelWriting, setShowModelWriting] = useState(false);
  const [speakingPoints, setSpeakingPoints] = useState<number>(
    exam.level === 'B1' ? 54 : 11
  );
  const [showSolutions, setShowSolutions] = useState(false);
  const [result, setResult] = useState<TelcLevelScoreResult | null>(null);

  const [secondsLeft, setSecondsLeft] = useState(meta.writtenMinutes * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const setAnswer = (num: number, key: string) => {
    setAnswers((prev) => ({ ...prev, [num]: key }));
  };

  const writingMeta = useMemo(() => {
    if (exam.level === 'B1') {
      return {
        minWords: exam.schreiben.minWords,
        maxPoints: 45,
        leitpunkteCount: exam.schreiben.leitpunkte.length,
      };
    }
    return {
      minWords: exam.schreiben.teil2.minWords,
      maxPoints: 10,
      leitpunkteCount: exam.schreiben.teil2.leitpunkte.length,
    };
  }, [exam]);

  const writingEval = useMemo(
    () =>
      evaluateTelcWritingDraft(
        writingDraft,
        writingMeta.minWords,
        writingMeta.maxPoints,
        writingMeta.leitpunkteCount
      ),
    [writingDraft, writingMeta]
  );

  const handleEvaluate = () => {
    const computed = scoreAnyTelcJuniorExam(
      exam,
      answers,
      formAnswers,
      writingEval.estimatedPoints,
      speakingPoints
    );
    setResult(computed);
    setShowSolutions(true);
    setSection('ergebnis');
    onSaveProgress?.(exam.id, exam.level, computed.percentage, computed.passed, 'full');
  };

  const runnerTabs: { id: RunnerSectionId; label: string; Icon: typeof BookOpen }[] =
    exam.level === 'B1'
      ? [
          { id: 'lesen', label: 'Leseverstehen', Icon: BookOpen },
          { id: 'sprachbausteine', label: 'Sprachbausteine', Icon: Puzzle },
          { id: 'hoeren', label: 'Hörverstehen', Icon: Headphones },
          { id: 'schreiben', label: 'Schreiben', Icon: PenLine },
          { id: 'sprechen', label: 'Sprechen', Icon: MessageCircle },
          { id: 'ergebnis', label: 'Ergebnis', Icon: FileCheck2 },
        ]
      : [
          { id: 'hoeren', label: 'Hören', Icon: Headphones },
          { id: 'lesen', label: 'Lesen', Icon: BookOpen },
          { id: 'schreiben', label: 'Schreiben', Icon: PenLine },
          { id: 'sprechen', label: 'Sprechen', Icon: MessageCircle },
          { id: 'ergebnis', label: 'Ergebnis', Icon: FileCheck2 },
        ];

  return (
    <div
      data-testid={`telc-level-exam-runner-${exam.id}`}
      className="mx-auto max-w-5xl space-y-5 pb-12"
    >
      {/* TOP BAR */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              data-testid="telc-runner-back-btn"
              onClick={onBack}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 px-3 text-xs font-extrabold text-[#162647] cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Zurück</span>
            </button>
            <div>
              <span className="text-[11px] font-black uppercase tracking-wide text-[#C81E1E]">
                {exam.label} · {meta.officialName}
              </span>
              <h1 className="font-display text-lg sm:text-xl font-extrabold text-[#162647]">
                {exam.themeDe}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* TIMER */}
            <div className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 h-9 text-xs font-black text-[#162647] tabular-nums">
              <Clock className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
              <span>{formatClock(secondsLeft)}</span>
              <button
                type="button"
                aria-label={timerRunning ? 'Timer pausieren' : 'Timer starten'}
                onClick={() => setTimerRunning((v) => !v)}
                className="ml-1 text-[#162647] hover:text-[#C81E1E] cursor-pointer"
              >
                {timerRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              </button>
              <button
                type="button"
                aria-label="Timer zurücksetzen"
                onClick={() => {
                  setTimerRunning(false);
                  setSecondsLeft(meta.writtenMinutes * 60);
                }}
                className="text-slate-400 hover:text-[#162647] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowSolutions((v) => !v)}
              className={`inline-flex h-9 items-center gap-1.5 rounded-xl border px-3 text-xs font-extrabold cursor-pointer ${
                showSolutions
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                  : 'border-slate-200 bg-white text-[#162647] hover:bg-slate-50'
              }`}
            >
              {showSolutions ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              <span>{showSolutions ? 'Lösungen aktiv' : 'Lösungen zeigen'}</span>
            </button>

            <button
              type="button"
              data-testid="telc-runner-evaluate-btn"
              onClick={handleEvaluate}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 text-xs font-extrabold text-white cursor-pointer"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>Auswerten</span>
            </button>
          </div>
        </div>

        {/* SECTION TABS */}
        <div role="tablist" className="flex items-center gap-1.5 overflow-x-auto pt-1">
          {runnerTabs.map((t) => {
            const Icon = t.Icon;
            const active = section === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                data-testid={`runner-tab-${t.id}`}
                onClick={() => setSection(t.id)}
                className={`inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl px-3.5 text-xs font-extrabold cursor-pointer transition-colors ${
                  active
                    ? 'bg-[#162647] text-white'
                    : 'bg-[#F4F6FA] text-[#162647] hover:bg-slate-200/70'
                }`}
              >
                <Icon className={`h-3.5 w-3.5 ${active ? 'text-[#FBBF24]' : 'text-[#C81E1E]'}`} />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ====================================================================
       * B1 SECTIONS
       * ================================================================== */}
      {exam.level === 'B1' && (
        <B1SectionRenderer
          exam={exam}
          section={section}
          answers={answers}
          onSelect={setAnswer}
          showSolutions={showSolutions}
          writingDraft={writingDraft}
          onChangeWriting={setWritingDraft}
          writingEval={writingEval}
          showModelWriting={showModelWriting}
          onToggleModelWriting={() => setShowModelWriting((v) => !v)}
          speakingPoints={speakingPoints}
          onChangeSpeakingPoints={setSpeakingPoints}
        />
      )}

      {/* ====================================================================
       * A2 SECTIONS
       * ================================================================== */}
      {exam.level === 'A2' && (
        <A2SectionRenderer
          exam={exam}
          section={section}
          answers={answers}
          onSelect={setAnswer}
          formAnswers={formAnswers}
          onChangeFormGap={(n, v) => setFormAnswers((p) => ({ ...p, [n]: v }))}
          showSolutions={showSolutions}
          writingDraft={writingDraft}
          onChangeWriting={setWritingDraft}
          writingEval={writingEval}
          showModelWriting={showModelWriting}
          onToggleModelWriting={() => setShowModelWriting((v) => !v)}
          speakingPoints={speakingPoints}
          onChangeSpeakingPoints={setSpeakingPoints}
        />
      )}

      {/* ====================================================================
       * A1 SECTIONS
       * ================================================================== */}
      {exam.level === 'A1' && (
        <A1SectionRenderer
          exam={exam}
          section={section}
          answers={answers}
          onSelect={setAnswer}
          formAnswers={formAnswers}
          onChangeFormGap={(n, v) => setFormAnswers((p) => ({ ...p, [n]: v }))}
          showSolutions={showSolutions}
          writingDraft={writingDraft}
          onChangeWriting={setWritingDraft}
          writingEval={writingEval}
          showModelWriting={showModelWriting}
          onToggleModelWriting={() => setShowModelWriting((v) => !v)}
          speakingPoints={speakingPoints}
          onChangeSpeakingPoints={setSpeakingPoints}
        />
      )}

      {/* ====================================================================
       * RESULTS SUMMARY TAB
       * ================================================================== */}
      {section === 'ergebnis' && (
        <div
          data-testid="telc-runner-result-panel"
          className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5"
        >
          {(() => {
            const currentResult =
              result ??
              scoreAnyTelcJuniorExam(
                exam,
                answers,
                formAnswers,
                writingEval.estimatedPoints,
                speakingPoints
              );
            return (
              <>
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
                  <div className="space-y-1">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-black uppercase ${
                        currentResult.passed
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      <Award className="h-4 w-4" />
                      {currentResult.passed
                        ? `Bestanden · Note: ${currentResult.gradeDe}`
                        : 'Noch nicht bestanden (unter 60 %)'}
                    </span>
                    <h2 className="font-display text-2xl font-extrabold text-[#162647]">
                      {currentResult.totalPoints} / {currentResult.maxPoints} Punkte ({currentResult.percentage} %)
                    </h2>
                    <p className="text-xs text-slate-600">{meta.passSummaryDe}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setShowSolutions(true);
                      setSection(exam.level === 'B1' ? 'lesen' : 'hoeren');
                    }}
                    className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#162647] hover:bg-slate-800 px-4 text-xs font-extrabold text-white cursor-pointer"
                  >
                    <Eye className="h-4 w-4" />
                    <span>Alle Lösungen ansehen</span>
                  </button>
                </div>

                {exam.level === 'B1' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div
                      className={`rounded-xl border p-4 ${
                        currentResult.writtenPassed
                          ? 'border-emerald-200 bg-emerald-50/70'
                          : 'border-rose-200 bg-rose-50/70'
                      }`}
                    >
                      <p className="text-xs font-black uppercase text-slate-600">
                        Schriftliche Prüfung (mind. 135 / 225)
                      </p>
                      <p className="text-xl font-extrabold text-[#162647] mt-1">
                        {currentResult.writtenPoints} / {currentResult.writtenMax} Pkt.
                      </p>
                    </div>
                    <div
                      className={`rounded-xl border p-4 ${
                        currentResult.oralPassed
                          ? 'border-emerald-200 bg-emerald-50/70'
                          : 'border-rose-200 bg-rose-50/70'
                      }`}
                    >
                      <p className="text-xs font-black uppercase text-slate-600">
                        Mündliche Prüfung (mind. 45 / 75)
                      </p>
                      <p className="text-xl font-extrabold text-[#162647] mt-1">
                        {currentResult.oralPoints} / {currentResult.oralMax} Pkt.
                      </p>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {currentResult.breakdown.map((b) => (
                    <div
                      key={b.label}
                      className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5"
                    >
                      <p className="text-xs font-bold text-slate-500">{b.label}</p>
                      <p className="text-lg font-black text-[#162647] mt-0.5">
                        {b.earned} / {b.max} Pkt.
                      </p>
                    </div>
                  ))}
                </div>
              </>
            );
          })()}
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * B1 SECTION RENDERER
 * ========================================================================== */
function B1SectionRenderer({
  exam,
  section,
  answers,
  onSelect,
  showSolutions,
  writingDraft,
  onChangeWriting,
  writingEval,
  showModelWriting,
  onToggleModelWriting,
  speakingPoints,
  onChangeSpeakingPoints,
}: {
  exam: TelcB1OfficialExam;
  section: RunnerSectionId;
  answers: Record<number, string>;
  onSelect: (num: number, key: string) => void;
  showSolutions: boolean;
  writingDraft: string;
  onChangeWriting: (v: string) => void;
  writingEval: ReturnType<typeof evaluateTelcWritingDraft>;
  showModelWriting: boolean;
  onToggleModelWriting: () => void;
  speakingPoints: number;
  onChangeSpeakingPoints: (v: number) => void;
}) {
  if (section === 'lesen') {
    return (
      <div className="space-y-6">
        {/* LESEN TEIL 1 */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <div>
            <span className="rounded-md bg-blue-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-[#162647]">
              Leseverstehen Teil 1 · Globalverstehen (25 Punkte)
            </span>
            <p className="text-xs text-slate-600 mt-1.5">{exam.leseverstehen.teil1.instructionDe}</p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-1.5">
            <p className="text-xs font-black uppercase text-[#162647]">Überschriften (a–j)</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs sm:text-sm text-slate-700">
              {exam.leseverstehen.teil1.headings.map((h) => (
                <div key={h.key} className="flex gap-2">
                  <span className="font-black uppercase text-[#C81E1E]">{h.key})</span>
                  <span>{h.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {exam.leseverstehen.teil1.texts.map((t) => {
              const chosen = answers[t.number] ?? '';
              const ok = chosen === t.correctKey;
              return (
                <div key={t.number} className="rounded-xl border border-slate-200 p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-black uppercase text-[#162647]">Text {t.number}</span>
                    <div className="flex items-center gap-2">
                      <select
                        aria-label={`Überschrift für Text ${t.number}`}
                        value={chosen}
                        onChange={(e) => onSelect(t.number, e.target.value)}
                        className="h-9 rounded-lg border border-slate-300 bg-white px-3 text-xs font-extrabold text-[#162647]"
                      >
                        <option value="">Überschrift wählen…</option>
                        {exam.leseverstehen.teil1.headings.map((h) => (
                          <option key={h.key} value={h.key}>
                            {h.key.toUpperCase()}) {h.text}
                          </option>
                        ))}
                      </select>
                      {showSolutions && (
                        <span className={`text-xs font-black ${ok ? 'text-emerald-700' : 'text-rose-700'}`}>
                          Lösung: {t.correctKey.toUpperCase()}
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">{t.text}</p>
                  {showSolutions && (
                    <p className="text-xs text-slate-600 bg-slate-50 rounded-lg px-3 py-2">
                      <strong>Erklärung:</strong> {t.explanationDe}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* LESEN TEIL 2 */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <div>
            <span className="rounded-md bg-blue-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-[#162647]">
              Leseverstehen Teil 2 · Detailverstehen (25 Punkte · Aufgaben 6–10)
            </span>
            <h2 className="font-display text-lg font-extrabold text-[#162647] mt-1.5">
              {exam.leseverstehen.teil2.articleTitle}
            </h2>
            <p className="text-xs font-semibold text-slate-500">
              {exam.leseverstehen.teil2.articleSubtitle}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-3 text-sm text-slate-700 leading-relaxed">
            {exam.leseverstehen.teil2.articleParagraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
          <McQuestionList
            items={exam.leseverstehen.teil2.questions}
            answers={answers}
            onSelect={onSelect}
            showSolutions={showSolutions}
          />
        </div>

        {/* LESEN TEIL 3 */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <div>
            <span className="rounded-md bg-blue-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-[#162647]">
              Leseverstehen Teil 3 · Selektives Verstehen (25 Punkte · Aufgaben 11–20)
            </span>
            <p className="text-xs text-slate-600 mt-1">{exam.leseverstehen.teil3.instructionDe}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {exam.leseverstehen.teil3.ads.map((ad) => (
              <div key={ad.key} className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3 space-y-1">
                <p className="text-xs font-black text-[#C81E1E] uppercase">
                  Anzeige {ad.key} · {ad.title}
                </p>
                <p className="text-xs text-slate-700 leading-relaxed">{ad.body}</p>
              </div>
            ))}
          </div>

          <div className="space-y-2.5">
            {exam.leseverstehen.teil3.situations.map((sit) => {
              const chosen = answers[sit.number] ?? '';
              const ok = chosen === sit.correctKey;
              return (
                <div key={sit.number} className="rounded-xl border border-slate-200 p-3.5 space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-[#162647]">
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#162647] text-white text-xs font-black mr-2">
                        {sit.number}
                      </span>
                      {sit.text}
                    </p>
                    <div className="flex items-center gap-2 shrink-0">
                      <select
                        aria-label={`Anzeige für Situation ${sit.number}`}
                        value={chosen}
                        onChange={(e) => onSelect(sit.number, e.target.value)}
                        className="h-9 rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-extrabold text-[#162647]"
                      >
                        <option value="">Wählen…</option>
                        {exam.leseverstehen.teil3.ads.map((ad) => (
                          <option key={ad.key} value={ad.key}>
                            {ad.key.toUpperCase()} – {ad.title}
                          </option>
                        ))}
                        <option value="x">X – Keine Anzeige passt</option>
                      </select>
                      {showSolutions && (
                        <span className={`text-xs font-black ${ok ? 'text-emerald-700' : 'text-rose-700'}`}>
                          Lösung: {sit.correctKey.toUpperCase()}
                        </span>
                      )}
                    </div>
                  </div>
                  {showSolutions && (
                    <p className="text-xs text-slate-600 bg-slate-50 rounded-lg px-3 py-1.5">
                      {sit.explanationDe}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  if (section === 'sprachbausteine') {
    return (
      <div className="space-y-6">
        {/* SB TEIL 1 */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <div>
            <span className="rounded-md bg-indigo-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-indigo-900">
              Sprachbausteine Teil 1 (15 Punkte · Lücken 21–30)
            </span>
            <h2 className="font-display text-lg font-extrabold text-[#162647] mt-1">
              {exam.sprachbausteine.teil1.title}
            </h2>
          </div>

          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 whitespace-pre-line text-sm text-slate-800 leading-relaxed">
            {exam.sprachbausteine.teil1.bodyWithGaps}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {exam.sprachbausteine.teil1.items.map((item) => {
              const chosen = answers[item.number];
              return (
                <div key={item.number} className="rounded-xl border border-slate-200 p-3 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-[#162647]">Lücke [{item.number}]</span>
                    {showSolutions && (
                      <span className="text-xs font-black text-emerald-700">
                        Lösung: {item.correctKey.toUpperCase()}) {item.options[item.correctKey]}
                      </span>
                    )}
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(['a', 'b', 'c'] as const).map((k) => {
                      const active = chosen === k;
                      let cls = 'border-slate-200 bg-slate-50 text-slate-700 hover:border-indigo-400';
                      if (showSolutions && k === item.correctKey) {
                        cls = 'border-emerald-500 bg-emerald-100 text-emerald-900 font-black';
                      } else if (showSolutions && active && k !== item.correctKey) {
                        cls = 'border-rose-400 bg-rose-100 text-rose-900';
                      } else if (active) {
                        cls = 'border-[#162647] bg-[#162647] text-white font-bold';
                      }
                      return (
                        <button
                          key={k}
                          type="button"
                          onClick={() => onSelect(item.number, k)}
                          className={`rounded-lg border px-2 py-1.5 text-xs cursor-pointer ${cls}`}
                        >
                          {k}) {item.options[k]}
                        </button>
                      );
                    })}
                  </div>
                  {showSolutions && (
                    <p className="text-[11px] text-slate-600">{item.explanationDe}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* SB TEIL 2 */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <div>
            <span className="rounded-md bg-indigo-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-indigo-900">
              Sprachbausteine Teil 2 (15 Punkte · Lücken 31–40 · Wortkasten a–o)
            </span>
            <h2 className="font-display text-lg font-extrabold text-[#162647] mt-1">
              {exam.sprachbausteine.teil2.title}
            </h2>
          </div>

          <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-3.5">
            <p className="text-xs font-black uppercase text-indigo-900 mb-2">Wortkasten (a–o)</p>
            <div className="flex flex-wrap gap-2">
              {exam.sprachbausteine.teil2.wordBank.map((w) => (
                <span
                  key={w.key}
                  className="rounded-lg border border-indigo-200 bg-white px-2.5 py-1 text-xs font-bold text-[#162647]"
                >
                  <strong className="text-[#C81E1E] uppercase">{w.key})</strong> {w.word}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 whitespace-pre-line text-sm text-slate-800 leading-relaxed">
            {exam.sprachbausteine.teil2.bodyWithGaps}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            {exam.sprachbausteine.teil2.items.map((item) => {
              const chosen = answers[item.number] ?? '';
              const ok = chosen === item.correctKey;
              const rightWord = exam.sprachbausteine.teil2.wordBank.find(
                (w) => w.key === item.correctKey
              )?.word;
              return (
                <div key={item.number} className="rounded-xl border border-slate-200 p-2.5 space-y-1">
                  <label className="block text-xs font-black text-[#162647]">
                    Lücke [{item.number}]
                  </label>
                  <select
                    value={chosen}
                    onChange={(e) => onSelect(item.number, e.target.value)}
                    className={`w-full h-9 rounded-lg border px-2 text-xs font-bold ${
                      showSolutions
                        ? ok
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                          : 'border-rose-400 bg-rose-50 text-rose-900'
                        : 'border-slate-300 bg-white text-[#162647]'
                    }`}
                  >
                    <option value="">Wählen…</option>
                    {exam.sprachbausteine.teil2.wordBank.map((w) => (
                      <option key={w.key} value={w.key}>
                        {w.key.toUpperCase()}) {w.word}
                      </option>
                    ))}
                  </select>
                  {showSolutions && (
                    <p className="text-[11px] font-bold text-emerald-800">
                      {item.correctKey.toUpperCase()}) {rightWord}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  if (section === 'hoeren') {
    const parts = [
      { key: 't1', badge: 'Hörverstehen Teil 1 · Globalverstehen (25 Pkt. · 41–45)', data: exam.hoerverstehen.teil1 },
      { key: 't2', badge: 'Hörverstehen Teil 2 · Detailverstehen (25 Pkt. · 46–55)', data: exam.hoerverstehen.teil2 },
      { key: 't3', badge: 'Hörverstehen Teil 3 · Selektives Verstehen (25 Pkt. · 56–60)', data: exam.hoerverstehen.teil3 },
    ];
    return (
      <div className="space-y-6">
        {parts.map((part) => (
          <div key={part.key} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
            <div>
              <span className="rounded-md bg-rose-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-[#C81E1E]">
                {part.badge}
              </span>
              <p className="text-xs text-slate-600 mt-1">{part.data.instructionDe}</p>
            </div>
            <TelcTtsAudioBlock
              blockId={`${exam.id}-${part.key}`}
              title={part.data.title}
              transcript={part.data.transcript}
            />
            <RfQuestionList
              items={part.data.statements}
              answers={answers}
              onSelect={onSelect}
              showSolutions={showSolutions}
              plusMinusLabels
            />
          </div>
        ))}
      </div>
    );
  }

  if (section === 'schreiben') {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
        <div>
          <span className="rounded-md bg-amber-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-amber-900">
            Schriftlicher Ausdruck · 30 Min. · 45 Punkte
          </span>
          <h2 className="font-display text-lg font-extrabold text-[#162647] mt-1">
            {exam.schreiben.title}
          </h2>
          <p className="text-xs text-slate-600 mt-0.5">{exam.schreiben.instructionDe}</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-1.5">
          <p className="text-xs font-black text-slate-500">Von: {exam.schreiben.incomingSender}</p>
          <p className="whitespace-pre-line text-sm text-[#162647] leading-relaxed">
            {exam.schreiben.incomingText}
          </p>
        </div>

        <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4 space-y-2">
          <p className="text-xs font-black uppercase text-amber-900">4 Pflicht-Leitpunkte</p>
          <ul className="list-disc pl-5 text-xs sm:text-sm text-[#162647] space-y-1">
            {exam.schreiben.leitpunkte.map((pt, i) => (
              <li key={i}>{pt}</li>
            ))}
          </ul>
          <div className="pt-2 border-t border-amber-200/70">
            <p className="text-[11px] font-black uppercase text-slate-500 mb-1">Nützliche B1-Redemittel</p>
            <div className="flex flex-wrap gap-1.5">
              {exam.schreiben.redemittel.map((r, i) => (
                <span key={i} className="rounded-lg bg-white border border-amber-200 px-2.5 py-1 text-xs text-slate-700">
                  {r}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-extrabold">
            <span className="text-[#162647]">Deine E-Mail / Antwort</span>
            <span className={writingEval.meetsLength ? 'text-emerald-700' : 'text-amber-700'}>
              {writingEval.wordCount} Wörter (Ziel: mind. {exam.schreiben.minWords} Wörter) · Schätzung: {writingEval.estimatedPoints}/45 Pkt.
            </span>
          </div>
          <textarea
            data-testid="telc-writing-textarea"
            rows={10}
            value={writingDraft}
            onChange={(e) => onChangeWriting(e.target.value)}
            placeholder="Schreibe hier deine vollständige B1-E-Mail mit Anrede, allen vier Punkten und Gruß..."
            className="w-full rounded-xl border border-slate-300 bg-white p-3.5 text-sm text-[#162647] focus:outline-none focus:ring-2 focus:ring-[#162647]"
          />
          <p className="text-xs text-slate-600">{writingEval.feedbackDe}</p>
        </div>

        <button
          type="button"
          data-testid="telc-writing-model-btn"
          onClick={onToggleModelWriting}
          className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 px-4 text-xs font-extrabold text-emerald-900 cursor-pointer"
        >
          {showModelWriting ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
          <span>{showModelWriting ? 'B1-Musterlösung ausblenden' : 'B1-Musterlösung anzeigen'}</span>
        </button>

        {showModelWriting && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 whitespace-pre-line text-sm text-[#162647] leading-relaxed">
            {exam.schreiben.modelSolution}
          </div>
        )}
      </div>
    );
  }

  if (section === 'sprechen') {
    const sp = exam.sprechen;
    return (
      <div className="space-y-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
          <span className="rounded-md bg-emerald-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-emerald-900">
            {sp.teil1.title}
          </span>
          <p className="text-xs text-slate-600">{sp.teil1.instructionDe}</p>
          <div className="flex flex-wrap gap-2">
            {sp.teil1.prompts.map((p, i) => (
              <span key={i} className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-[#162647]">
                {p}
              </span>
            ))}
          </div>
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 space-y-1.5">
            <p className="text-[11px] font-black uppercase text-slate-500">Musterdialog</p>
            {sp.teil1.sampleDialogue.map((d, i) => (
              <p key={i} className="text-xs sm:text-sm text-slate-700">
                <strong className="text-[#162647]">{d.speaker}:</strong> {d.text}
              </p>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
          <span className="rounded-md bg-emerald-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-emerald-900">
            {sp.teil2.title}
          </span>
          <h3 className="font-display text-base font-extrabold text-[#162647]">{sp.teil2.topicTitle}</h3>
          <blockquote className="rounded-xl border-l-4 border-[#C81E1E] bg-rose-50/50 px-4 py-3 text-sm font-semibold italic text-[#162647]">
            {sp.teil2.impulseStatement}
          </blockquote>
          <ul className="list-disc pl-5 text-xs sm:text-sm text-slate-700 space-y-1">
            {sp.teil2.partnerQuestions.map((q, i) => (
              <li key={i}>{q}</li>
            ))}
          </ul>
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
            <strong className="text-[#162647] block mb-1">Musterbeitrag (B1):</strong>
            {sp.teil2.sampleAnswer}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
          <span className="rounded-md bg-emerald-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-emerald-900">
            {sp.teil3.title}
          </span>
          <p className="text-sm font-bold text-[#162647]">{sp.teil3.scenario}</p>
          <ul className="list-disc pl-5 text-xs sm:text-sm text-slate-700 space-y-1">
            {sp.teil3.planningPoints.map((pt, i) => (
              <li key={i}>{pt}</li>
            ))}
          </ul>
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 space-y-1.5">
            <p className="text-[11px] font-black uppercase text-slate-500">Musterdialog Planung</p>
            {sp.teil3.sampleDialogue.map((d, i) => (
              <p key={i} className="text-xs sm:text-sm text-slate-700">
                <strong className="text-[#162647]">{d.speaker}:</strong> {d.text}
              </p>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <label className="text-xs font-extrabold text-[#162647]">
              Selbsteinschätzung Mündlicher Ausdruck (0–75 Pkt., mind. 45 für Bestanden):{' '}
              <span className="text-[#C81E1E]">{speakingPoints} Pkt.</span>
            </label>
            <input
              type="range"
              min={0}
              max={75}
              value={speakingPoints}
              onChange={(e) => onChangeSpeakingPoints(Number(e.target.value))}
              className="w-52 accent-[#162647]"
            />
          </div>
        </div>
      </div>
    );
  }

  return null;
}

/* ============================================================================
 * A2 SECTION RENDERER
 * ========================================================================== */
function A2SectionRenderer({
  exam,
  section,
  answers,
  onSelect,
  formAnswers,
  onChangeFormGap,
  showSolutions,
  writingDraft,
  onChangeWriting,
  writingEval,
  showModelWriting,
  onToggleModelWriting,
  speakingPoints,
  onChangeSpeakingPoints,
}: {
  exam: TelcA2OfficialExam;
  section: RunnerSectionId;
  answers: Record<number, string>;
  onSelect: (num: number, key: string) => void;
  formAnswers: Record<number, string>;
  onChangeFormGap: (num: number, val: string) => void;
  showSolutions: boolean;
  writingDraft: string;
  onChangeWriting: (v: string) => void;
  writingEval: ReturnType<typeof evaluateTelcWritingDraft>;
  showModelWriting: boolean;
  onToggleModelWriting: () => void;
  speakingPoints: number;
  onChangeSpeakingPoints: (v: number) => void;
}) {
  if (section === 'hoeren') {
    return (
      <div className="space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <span className="rounded-md bg-rose-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-[#C81E1E]">
            Hören Teil 1 · 5 Alltagsansagen (5 Punkte · Aufgaben 1–5)
          </span>
          <p className="text-xs text-slate-600">{exam.hoeren.teil1.instructionDe}</p>
          <TelcTtsAudioBlock
            blockId={`${exam.id}-h1`}
            title="Hören Teil 1 – Durchsagen & Nachrichten"
            transcript={exam.hoeren.teil1.transcript}
          />
          <McQuestionList
            items={exam.hoeren.teil1.items}
            answers={answers}
            onSelect={onSelect}
            showSolutions={showSolutions}
          />
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <span className="rounded-md bg-rose-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-[#C81E1E]">
            Hören Teil 2 · Alltagsgespräch Zuordnung (5 Punkte · Aufgaben 6–10)
          </span>
          <p className="text-xs text-slate-600">{exam.hoeren.teil2.instructionDe}</p>
          <TelcTtsAudioBlock
            blockId={`${exam.id}-h2`}
            title={exam.hoeren.teil2.conversationTitle}
            transcript={exam.hoeren.teil2.transcript}
          />
          <div className="flex flex-wrap gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3">
            {exam.hoeren.teil2.options.map((opt) => (
              <span key={opt.key} className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-bold text-[#162647]">
                <strong className="text-[#C81E1E] uppercase">{opt.key})</strong> {opt.label}
              </span>
            ))}
          </div>
          <div className="space-y-2.5">
            {exam.hoeren.teil2.items.map((item) => {
              const chosen = answers[item.number] ?? '';
              const ok = chosen === item.correctKey;
              return (
                <div key={item.number} className="rounded-xl border border-slate-200 p-3.5 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-extrabold text-[#162647]">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#162647] text-white text-xs font-black mr-2">
                      {item.number}
                    </span>
                    {item.prompt}
                  </span>
                  <div className="flex items-center gap-2">
                    <select
                      value={chosen}
                      onChange={(e) => onSelect(item.number, e.target.value)}
                      className="h-9 rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-bold text-[#162647]"
                    >
                      <option value="">Zuordnen…</option>
                      {exam.hoeren.teil2.options.map((o) => (
                        <option key={o.key} value={o.key}>
                          {o.key.toUpperCase()}) {o.label}
                        </option>
                      ))}
                    </select>
                    {showSolutions && (
                      <span className={`text-xs font-black ${ok ? 'text-emerald-700' : 'text-rose-700'}`}>
                        Lösung: {item.correctKey.toUpperCase()}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <span className="rounded-md bg-rose-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-[#C81E1E]">
            Hören Teil 3 · 5 kurze Gespräche (5 Punkte · Aufgaben 11–15)
          </span>
          <p className="text-xs text-slate-600">{exam.hoeren.teil3.instructionDe}</p>
          <TelcTtsAudioBlock
            blockId={`${exam.id}-h3`}
            title="Hören Teil 3 – Kurze Alltagsgespräche"
            transcript={exam.hoeren.teil3.transcript}
          />
          <McQuestionList
            items={exam.hoeren.teil3.items}
            answers={answers}
            onSelect={onSelect}
            showSolutions={showSolutions}
          />
        </div>
      </div>
    );
  }

  if (section === 'lesen') {
    return (
      <div className="space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <span className="rounded-md bg-blue-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-[#162647]">
            Lesen Teil 1 · Informationstafel (5 Punkte · Aufgaben 16–20)
          </span>
          <p className="text-xs text-slate-600">{exam.lesen.teil1.instructionDe}</p>
          <div className="rounded-xl border-2 border-[#162647]/20 bg-[#162647] text-white p-4 space-y-2.5">
            <p className="text-xs font-black uppercase tracking-wider text-[#FBBF24]">
              {exam.lesen.teil1.boardTitle}
            </p>
            <div className="divide-y divide-white/15">
              {exam.lesen.teil1.boardFloors.map((f) => (
                <div key={f.levelLabel} className="py-2 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-xs sm:text-sm">
                  <span className="font-black text-[#FBBF24] sm:w-44 shrink-0">{f.levelLabel}</span>
                  <span className="text-slate-100">{f.departments}</span>
                </div>
              ))}
            </div>
          </div>
          <McQuestionList
            items={exam.lesen.teil1.items}
            answers={answers}
            onSelect={onSelect}
            showSolutions={showSolutions}
          />
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <span className="rounded-md bg-blue-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-[#162647]">
            Lesen Teil 2 · Zeitungstext (5 Punkte · Aufgaben 21–25)
          </span>
          <h3 className="font-display text-lg font-extrabold text-[#162647]">
            {exam.lesen.teil2.articleTitle}
          </h3>
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-2.5 text-sm text-slate-700 leading-relaxed">
            {exam.lesen.teil2.articleParagraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <RfQuestionList
            items={exam.lesen.teil2.items}
            answers={answers}
            onSelect={onSelect}
            showSolutions={showSolutions}
          />
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <span className="rounded-md bg-blue-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-[#162647]">
            Lesen Teil 3 · Anzeigen a–h (5 Punkte · Aufgaben 26–30)
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {exam.lesen.teil3.ads.map((ad) => (
              <div key={ad.key} className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3 space-y-1">
                <p className="text-xs font-black uppercase text-[#C81E1E]">
                  {ad.key}) {ad.title}
                </p>
                <p className="text-xs text-slate-700">{ad.body}</p>
              </div>
            ))}
          </div>
          <div className="space-y-2.5">
            {exam.lesen.teil3.situations.map((s) => {
              const chosen = answers[s.number] ?? '';
              const ok = chosen === s.correctKey;
              return (
                <div key={s.number} className="rounded-xl border border-slate-200 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-[#162647]">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#162647] text-white text-xs font-black mr-2">
                      {s.number}
                    </span>
                    {s.text}
                  </p>
                  <div className="flex items-center gap-2 shrink-0">
                    <select
                      value={chosen}
                      onChange={(e) => onSelect(s.number, e.target.value)}
                      className="h-9 rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-bold text-[#162647]"
                    >
                      <option value="">Anzeige…</option>
                      {exam.lesen.teil3.ads.map((ad) => (
                        <option key={ad.key} value={ad.key}>
                          {ad.key.toUpperCase()}) {ad.title}
                        </option>
                      ))}
                    </select>
                    {showSolutions && (
                      <span className={`text-xs font-black ${ok ? 'text-emerald-700' : 'text-rose-700'}`}>
                        {s.correctKey.toUpperCase()}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  if (section === 'schreiben') {
    return (
      <div className="space-y-6">
        <FormularSection
          title={exam.schreiben.teil1.formTitle}
          instruction={exam.schreiben.teil1.instructionDe}
          contextText={exam.schreiben.teil1.contextText}
          gaps={exam.schreiben.teil1.gaps}
          formAnswers={formAnswers}
          onChangeGap={onChangeFormGap}
          showSolutions={showSolutions}
        />

        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <div>
            <span className="rounded-md bg-amber-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-amber-900">
              Schreiben Teil 2 · Kurze Mitteilung / E-Mail (10 Punkte)
            </span>
            <p className="text-sm font-bold text-[#162647] mt-1.5">{exam.schreiben.teil2.situation}</p>
            <p className="text-xs text-slate-500">{exam.schreiben.teil2.instructionDe}</p>
          </div>
          <ul className="list-disc pl-5 text-xs sm:text-sm text-[#162647] space-y-1 rounded-xl border border-amber-200 bg-amber-50/50 p-3.5">
            {exam.schreiben.teil2.leitpunkte.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </ul>
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-extrabold">
              <span className="text-[#162647]">Deine Nachricht</span>
              <span className={writingEval.meetsLength ? 'text-emerald-700' : 'text-amber-700'}>
                {writingEval.wordCount} Wörter (Ziel: mind. {exam.schreiben.teil2.minWords}) · {writingEval.estimatedPoints}/10 Pkt.
              </span>
            </div>
            <textarea
              data-testid="telc-writing-textarea"
              rows={7}
              value={writingDraft}
              onChange={(e) => onChangeWriting(e.target.value)}
              placeholder="Schreibe hier deine E-Mail zu allen drei Punkten..."
              className="w-full rounded-xl border border-slate-300 bg-white p-3.5 text-sm text-[#162647]"
            />
          </div>
          <button
            type="button"
            onClick={onToggleModelWriting}
            className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 px-4 text-xs font-extrabold text-emerald-900 cursor-pointer"
          >
            {showModelWriting ? 'Musterlösung ausblenden' : 'A2-Musterlösung anzeigen'}
          </button>
          {showModelWriting && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 whitespace-pre-line text-sm text-[#162647]">
              {exam.schreiben.teil2.modelSolution}
            </div>
          )}
        </div>
      </div>
    );
  }

  if (section === 'sprechen') {
    const sp = exam.sprechen;
    return (
      <div className="space-y-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
          <span className="rounded-md bg-emerald-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-emerald-900">
            {sp.teil1.title}
          </span>
          <p className="text-xs text-slate-600">{sp.teil1.instructionDe}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {sp.teil1.keywordCards.map((c) => (
              <div key={c.keyword} className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-3.5 space-y-1">
                <span className="inline-block rounded-md bg-[#162647] px-2 py-0.5 text-xs font-black text-[#FBBF24]">
                  {c.keyword}
                </span>
                <p className="text-xs font-bold text-[#162647] pt-1">Frage: {c.sampleQuestion}</p>
                <p className="text-xs text-slate-600">Antwort: {c.sampleAnswer}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
          <span className="rounded-md bg-emerald-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-emerald-900">
            {sp.teil2.title}
          </span>
          <h3 className="font-display text-base font-extrabold text-[#162647]">{sp.teil2.topicCardTitle}</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {sp.teil2.guidingPoints.map((pt, i) => (
              <div key={i} className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-2.5 text-xs font-bold text-[#162647] text-center">
                {pt}
              </div>
            ))}
          </div>
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
            <strong className="text-[#162647] block mb-1">Musterantwort (A2):</strong>
            {sp.teil2.sampleMonologue}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
          <span className="rounded-md bg-emerald-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-emerald-900">
            {sp.teil3.title}
          </span>
          <p className="text-sm font-bold text-[#162647]">{sp.teil3.scenario}</p>
          <p className="text-xs text-slate-600">Termin-Hinweis: {sp.teil3.scheduleHint}</p>
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 space-y-1.5">
            {sp.teil3.sampleDialogue.map((d, i) => (
              <p key={i} className="text-xs sm:text-sm text-slate-700">
                <strong className="text-[#162647]">{d.speaker}:</strong> {d.text}
              </p>
            ))}
          </div>
          <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <label className="text-xs font-extrabold text-[#162647]">
              Selbsteinschätzung Sprechen (0–15 Pkt.): <span className="text-[#C81E1E]">{speakingPoints} Pkt.</span>
            </label>
            <input
              type="range"
              min={0}
              max={15}
              value={speakingPoints}
              onChange={(e) => onChangeSpeakingPoints(Number(e.target.value))}
              className="w-48 accent-[#162647]"
            />
          </div>
        </div>
      </div>
    );
  }

  return null;
}

/* ============================================================================
 * A1 SECTION RENDERER
 * ========================================================================== */
function A1SectionRenderer({
  exam,
  section,
  answers,
  onSelect,
  formAnswers,
  onChangeFormGap,
  showSolutions,
  writingDraft,
  onChangeWriting,
  writingEval,
  showModelWriting,
  onToggleModelWriting,
  speakingPoints,
  onChangeSpeakingPoints,
}: {
  exam: TelcA1OfficialExam;
  section: RunnerSectionId;
  answers: Record<number, string>;
  onSelect: (num: number, key: string) => void;
  formAnswers: Record<number, string>;
  onChangeFormGap: (num: number, val: string) => void;
  showSolutions: boolean;
  writingDraft: string;
  onChangeWriting: (v: string) => void;
  writingEval: ReturnType<typeof evaluateTelcWritingDraft>;
  showModelWriting: boolean;
  onToggleModelWriting: () => void;
  speakingPoints: number;
  onChangeSpeakingPoints: (v: number) => void;
}) {
  if (section === 'hoeren') {
    return (
      <div className="space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <span className="rounded-md bg-rose-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-[#C81E1E]">
            Hören Teil 1 · 6 kurze Alltagsgespräche (6 Punkte · Aufgaben 1–6)
          </span>
          <TelcTtsAudioBlock
            blockId={`${exam.id}-a1-h1`}
            title="Hören Teil 1 – Alltagsgespräche"
            transcript={exam.hoeren.teil1.transcript}
          />
          <McQuestionList
            items={exam.hoeren.teil1.items}
            answers={answers}
            onSelect={onSelect}
            showSolutions={showSolutions}
          />
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <span className="rounded-md bg-rose-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-[#C81E1E]">
            Hören Teil 2 · 4 Durchsagen (4 Punkte · Aufgaben 7–10)
          </span>
          <TelcTtsAudioBlock
            blockId={`${exam.id}-a1-h2`}
            title="Hören Teil 2 – Bahnhof, Flughafen & Supermarkt"
            transcript={exam.hoeren.teil2.transcript}
          />
          <RfQuestionList
            items={exam.hoeren.teil2.items}
            answers={answers}
            onSelect={onSelect}
            showSolutions={showSolutions}
          />
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <span className="rounded-md bg-rose-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-[#C81E1E]">
            Hören Teil 3 · 5 Telefonnachrichten (5 Punkte · Aufgaben 11–15)
          </span>
          <TelcTtsAudioBlock
            blockId={`${exam.id}-a1-h3`}
            title="Hören Teil 3 – Anrufbeantworter"
            transcript={exam.hoeren.teil3.transcript}
          />
          <McQuestionList
            items={exam.hoeren.teil3.items}
            answers={answers}
            onSelect={onSelect}
            showSolutions={showSolutions}
          />
        </div>
      </div>
    );
  }

  if (section === 'lesen') {
    return (
      <div className="space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <span className="rounded-md bg-blue-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-[#162647]">
            Lesen Teil 1 · 2 kurze Nachrichten (5 Punkte · Aufgaben 16–20)
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {exam.lesen.teil1.texts.map((t) => (
              <div key={t.id} className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-1.5">
                <p className="text-xs font-black uppercase text-[#C81E1E]">{t.title}</p>
                <p className="whitespace-pre-line text-sm text-[#162647] leading-relaxed">{t.body}</p>
              </div>
            ))}
          </div>
          <RfQuestionList
            items={exam.lesen.teil1.items}
            answers={answers}
            onSelect={onSelect}
            showSolutions={showSolutions}
          />
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <span className="rounded-md bg-blue-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-[#162647]">
            Lesen Teil 2 · Internetanzeigen a oder b (5 Punkte · Aufgaben 21–25)
          </span>
          <div className="space-y-4">
            {exam.lesen.teil2.items.map((item) => {
              const chosen = answers[item.number];
              return (
                <div key={item.number} className="rounded-xl border border-slate-200 p-4 space-y-3">
                  <p className="text-sm font-extrabold text-[#162647]">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#162647] text-white text-xs font-black mr-2">
                      {item.number}
                    </span>
                    {item.situation}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {(
                      [
                        { key: 'a' as const, ad: item.adA },
                        { key: 'b' as const, ad: item.adB },
                      ]
                    ).map(({ key, ad }) => {
                      const active = chosen === key;
                      let cls = 'border-slate-200 bg-[#F8FAFC] hover:border-[#162647]/50';
                      if (showSolutions && key === item.correctKey) {
                        cls = 'border-emerald-500 bg-emerald-50';
                      } else if (showSolutions && active && key !== item.correctKey) {
                        cls = 'border-rose-400 bg-rose-50';
                      } else if (active) {
                        cls = 'border-[#162647] bg-blue-50/70 ring-1 ring-[#162647]';
                      }
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => onSelect(item.number, key)}
                          className={`rounded-xl border p-3.5 text-left space-y-1 cursor-pointer transition-all ${cls}`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-black uppercase text-[#C81E1E]">
                              Anzeige {key}
                            </span>
                            <span className="text-[11px] font-mono text-slate-500">{ad.url}</span>
                          </div>
                          <p className="text-sm font-extrabold text-[#162647]">{ad.title}</p>
                          <p className="text-xs text-slate-600">{ad.body}</p>
                        </button>
                      );
                    })}
                  </div>
                  {showSolutions && (
                    <p className="text-xs text-slate-600 bg-slate-50 rounded-lg px-3 py-1.5">
                      <strong>Lösung ({item.correctKey.toUpperCase()}):</strong> {item.explanationDe}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <span className="rounded-md bg-blue-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-[#162647]">
            Lesen Teil 3 · 5 Schilder & Hinweise (5 Punkte · Aufgaben 26–30)
          </span>
          <RfQuestionList
            items={exam.lesen.teil3.items}
            answers={answers}
            onSelect={onSelect}
            showSolutions={showSolutions}
          />
        </div>
      </div>
    );
  }

  if (section === 'schreiben') {
    return (
      <div className="space-y-6">
        <FormularSection
          title={exam.schreiben.teil1.formTitle}
          instruction={exam.schreiben.teil1.instructionDe}
          contextText={exam.schreiben.teil1.contextText}
          gaps={exam.schreiben.teil1.gaps}
          formAnswers={formAnswers}
          onChangeGap={onChangeFormGap}
          showSolutions={showSolutions}
        />

        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <div>
            <span className="rounded-md bg-amber-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-amber-900">
              Schreiben Teil 2 · Kurze E-Mail / Postkarte (~30 Wörter · 10 Punkte)
            </span>
            <p className="text-sm font-bold text-[#162647] mt-1.5">{exam.schreiben.teil2.situation}</p>
            <p className="text-xs text-slate-500">{exam.schreiben.teil2.instructionDe}</p>
          </div>
          <ul className="list-disc pl-5 text-xs sm:text-sm text-[#162647] space-y-1 rounded-xl border border-amber-200 bg-amber-50/50 p-3.5">
            {exam.schreiben.teil2.leitpunkte.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </ul>
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-extrabold">
              <span className="text-[#162647]">Deine Nachricht</span>
              <span className={writingEval.meetsLength ? 'text-emerald-700' : 'text-amber-700'}>
                {writingEval.wordCount} Wörter (Ziel: ca. {exam.schreiben.teil2.minWords} Wörter) · {writingEval.estimatedPoints}/10 Pkt.
              </span>
            </div>
            <textarea
              data-testid="telc-writing-textarea"
              rows={6}
              value={writingDraft}
              onChange={(e) => onChangeWriting(e.target.value)}
              placeholder="Schreibe hier eine kurze E-Mail (ca. 30 Wörter) zu allen drei Punkten..."
              className="w-full rounded-xl border border-slate-300 bg-white p-3.5 text-sm text-[#162647]"
            />
          </div>
          <button
            type="button"
            onClick={onToggleModelWriting}
            className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 px-4 text-xs font-extrabold text-emerald-900 cursor-pointer"
          >
            {showModelWriting ? 'Musterlösung ausblenden' : 'A1-Musterlösung anzeigen'}
          </button>
          {showModelWriting && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 whitespace-pre-line text-sm text-[#162647]">
              {exam.schreiben.teil2.modelSolution}
            </div>
          )}
        </div>
      </div>
    );
  }

  if (section === 'sprechen') {
    const sp = exam.sprechen;
    return (
      <div className="space-y-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
          <span className="rounded-md bg-emerald-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-emerald-900">
            {sp.teil1.title}
          </span>
          <p className="text-xs text-slate-600">{sp.teil1.instructionDe}</p>
          <div className="flex flex-wrap gap-2">
            {sp.teil1.keywords.map((k) => (
              <span key={k} className="rounded-lg bg-[#162647] px-3 py-1 text-xs font-extrabold text-[#FBBF24]">
                {k}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3">
              <strong className="text-[#162647]">Buchstabieren:</strong> {sp.teil1.spellWord}
            </div>
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3">
              <strong className="text-[#162647]">Zahlen / Telefonnummer:</strong> {sp.teil1.phoneNumber}
            </div>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-3.5 text-xs sm:text-sm text-[#162647]">
            <strong className="block mb-1">Muster-Vorstellung (A1):</strong>
            {sp.teil1.sampleIntro}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
          <span className="rounded-md bg-emerald-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-emerald-900">
            {sp.teil2.title} · {sp.teil2.themeLabel}
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {sp.teil2.wordCards.map((c) => (
              <div key={c.word} className="rounded-xl border-2 border-slate-200 bg-[#F8FAFC] p-3.5 space-y-1">
                <span className="inline-block rounded-md bg-[#C81E1E] px-2.5 py-0.5 text-xs font-black text-white">
                  {c.word}
                </span>
                <p className="text-xs font-bold text-[#162647] pt-1">Frage: {c.sampleQuestion}</p>
                <p className="text-xs text-slate-600">Antwort: {c.sampleAnswer}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
          <span className="rounded-md bg-emerald-100 px-2.5 py-0.5 text-[11px] font-black uppercase text-emerald-900">
            {sp.teil3.title}
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {sp.teil3.pictureCards.map((c) => (
              <div key={c.cardLabel} className="rounded-xl border-2 border-amber-200 bg-amber-50/40 p-3.5 space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-2xl" aria-hidden="true">{c.iconCue}</span>
                  <span className="text-xs font-black text-[#162647] uppercase">{c.cardLabel}</span>
                </div>
                <p className="text-xs font-bold text-[#162647]">Bitte: {c.sampleRequest}</p>
                <p className="text-xs text-slate-600">Reaktion: {c.sampleReaction}</p>
              </div>
            ))}
          </div>
          <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <label className="text-xs font-extrabold text-[#162647]">
              Selbsteinschätzung Sprechen (0–15 Pkt.): <span className="text-[#C81E1E]">{speakingPoints} Pkt.</span>
            </label>
            <input
              type="range"
              min={0}
              max={15}
              value={speakingPoints}
              onChange={(e) => onChangeSpeakingPoints(Number(e.target.value))}
              className="w-48 accent-[#162647]"
            />
          </div>
        </div>
      </div>
    );
  }

  return null;
}
