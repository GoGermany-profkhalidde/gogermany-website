import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Lock,
  Pause,
  Play,
  RotateCcw,
  Shuffle,
  Square,
  Volume2,
} from 'lucide-react';
import {
  B1_SPRECHEN_TEIL3_TASKS,
  B1_SPRECHEN_TEIL3_TOTAL,
} from '../../data/b1SprechenTeil3Catalog';
import type { B1SprechenTeil3Task } from '../../types/b1SprechenTeil3';
import {
  getB1SprechenTeil3CategoryMeta,
  isB1SprechenTeil3Unlocked,
} from '../../utils/b1SprechenTeil3Logic';
import { formatCountdownMmSs } from '../../utils/b1TelcSpezialLogic';

export interface B1SprechenTeil3RunnerProps {
  task: B1SprechenTeil3Task;
  isPracticed: boolean;
  hasFullAccess: boolean;
  isAdmin?: boolean;
  onBack: () => void;
  onSelectTask: (target: B1SprechenTeil3Task) => void;
  onPickRandom: () => void;
  onTogglePracticed: (taskId: string) => void;
}

const DEFAULT_SECONDS = 6 * 60; // Official telc B1 Sprechen Teil 3 (~6 minutes)

function pickGermanVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return null;
  }
  const voices = window.speechSynthesis.getVoices();
  return (
    voices.find((v) => v.lang.toLowerCase() === 'de-de') ??
    voices.find((v) => v.lang.toLowerCase().startsWith('de')) ??
    null
  );
}

export function B1SprechenTeil3Runner({
  task,
  isPracticed,
  hasFullAccess,
  isAdmin = false,
  onBack,
  onSelectTask,
  onPickRandom,
  onTogglePracticed,
}: B1SprechenTeil3RunnerProps) {
  const [secondsLeft, setSecondsLeft] = useState(DEFAULT_SECONDS);
  const [timerRunning, setTimerRunning] = useState(false);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [speechRate, setSpeechRate] = useState<number>(1.0);
  const [showArabicSummary, setShowArabicSummary] = useState<boolean>(true);
  const [checkedPoints, setCheckedPoints] = useState<Record<number, boolean>>(
    {}
  );

  const categoryMeta = getB1SprechenTeil3CategoryMeta(task.categoryId);

  const currentIdx = B1_SPRECHEN_TEIL3_TASKS.findIndex((t) => t.id === task.id);
  const prevTask =
    currentIdx > 0 ? B1_SPRECHEN_TEIL3_TASKS[currentIdx - 1] : null;
  const nextTask =
    currentIdx >= 0 && currentIdx < B1_SPRECHEN_TEIL3_TASKS.length - 1
      ? B1_SPRECHEN_TEIL3_TASKS[currentIdx + 1]
      : null;

  const stopSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingId(null);
  };

  useEffect(() => {
    stopSpeech();
    setSecondsLeft(DEFAULT_SECONDS);
    setTimerRunning(false);
    setCheckedPoints({});
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [task.id]);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const speakGerman = (id: string, text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }
    if (speakingId === id) {
      stopSpeech();
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'de-DE';
    utterance.rate = speechRate;
    const voice = pickGermanVoice();
    if (voice) utterance.voice = voice;
    utterance.onend = () => setSpeakingId((cur) => (cur === id ? null : cur));
    utterance.onerror = () => setSpeakingId((cur) => (cur === id ? null : cur));
    setSpeakingId(id);
    window.speechSynthesis.speak(utterance);
  };

  const cycleSpeechRate = () => {
    setSpeechRate((prev) => (prev === 1.0 ? 0.85 : prev === 0.85 ? 1.15 : 1.0));
  };

  const togglePoint = (index: number) => {
    setCheckedPoints((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const checkedCount = task.planungspunkte.reduce(
    (sum, _, idx) => sum + (checkedPoints[idx] ? 1 : 0),
    0
  );

  const numPadded = String(task.taskNumber).padStart(2, '0');

  return (
    <div
      data-testid="b1-s3-runner"
      className="mx-auto max-w-6xl space-y-5 pb-10"
    >
      {/* TOP NAVY/GOLD HEADER BAR */}
      <header className="rounded-2xl border-2 border-[#FBBF24]/80 bg-gradient-to-br from-[#0B1426] via-[#0F1B33] to-[#162647] p-4 sm:p-5 text-white shadow-[0_12px_30px_rgba(11,20,38,0.24)] space-y-3.5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            <button
              type="button"
              data-testid="b1-s3-back-btn"
              onClick={onBack}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] hover:bg-white/15 px-3 py-2 text-xs font-extrabold text-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
              <span>Alle {B1_SPRECHEN_TEIL3_TOTAL} Aufgaben</span>
            </button>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-black uppercase tracking-wide text-[#FBBF24]">
                <span>
                  ⭐ B1 telc Spezial · Sprechen Teil 3 · Aufgabe {numPadded} von{' '}
                  {B1_SPRECHEN_TEIL3_TOTAL}
                </span>
                <span className="rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-bold text-slate-200 normal-case">
                  {categoryMeta.labelDe}
                </span>
                {task.isTraining && (
                  <span
                    data-testid="b1-s3-runner-training-badge"
                    className="rounded-md border border-amber-300/60 bg-amber-400/20 px-2 py-0.5 text-[10px] font-black text-[#FDE68A]"
                  >
                    Training
                  </span>
                )}
              </div>
              <h1 className="font-display text-lg sm:text-2xl font-black text-white leading-snug mt-0.5">
                {numPadded} · {task.title}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              data-testid="b1-s3-prev-btn"
              disabled={!prevTask}
              onClick={() => prevTask && onSelectTask(prevTask)}
              className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/[0.06] hover:bg-white/15 disabled:opacity-40 disabled:cursor-not-allowed px-2.5 py-2 text-xs font-bold text-white transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Vorherige</span>
            </button>
            <button
              type="button"
              data-testid="b1-s3-next-btn"
              disabled={!nextTask}
              onClick={() => nextTask && onSelectTask(nextTask)}
              className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/[0.06] hover:bg-white/15 disabled:opacity-40 disabled:cursor-not-allowed px-2.5 py-2 text-xs font-bold text-white transition-colors cursor-pointer"
            >
              <span>Nächste</span>
              {nextTask &&
              !isB1SprechenTeil3Unlocked(
                nextTask.taskNumber,
                hasFullAccess,
                isAdmin
              ) ? (
                <Lock className="h-3 w-3 text-[#FBBF24]" aria-hidden="true" />
              ) : (
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* CONTROLS ROW */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1 border-t border-white/10">
          <div className="flex flex-wrap items-center gap-2">
            {/* Timer */}
            <div className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] px-2.5 py-1.5 text-xs font-bold tabular-nums">
              <Clock className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
              <span>{formatCountdownMmSs(secondsLeft)}</span>
              <button
                type="button"
                aria-label={timerRunning ? 'Timer pausieren' : 'Timer starten'}
                onClick={() => setTimerRunning((r) => !r)}
                className="ml-1 inline-flex h-6 w-6 items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              >
                {timerRunning ? (
                  <Pause className="h-3 w-3" aria-hidden="true" />
                ) : (
                  <Play className="h-3 w-3" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                aria-label="Timer zurücksetzen"
                onClick={() => {
                  setTimerRunning(false);
                  setSecondsLeft(DEFAULT_SECONDS);
                }}
                className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
              </button>
            </div>

            {/* Speech Rate */}
            <button
              type="button"
              data-testid="b1-s3-speed-btn"
              onClick={cycleSpeechRate}
              title="Vorlesegeschwindigkeit ändern"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] hover:bg-white/15 px-3 py-1.5 text-xs font-extrabold text-white transition-colors cursor-pointer tabular-nums"
            >
              <Volume2
                className="h-3.5 w-3.5 text-[#FBBF24]"
                aria-hidden="true"
              />
              <span>
                {speechRate.toFixed(
                  speechRate === 0.85 || speechRate === 1.15 ? 2 : 1
                )}
                ×
              </span>
            </button>

            {/* 🌍 Arabisch (AR) Toggle */}
            <button
              type="button"
              data-testid="b1-s3-arabic-toggle"
              aria-pressed={showArabicSummary}
              onClick={() => setShowArabicSummary((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-extrabold transition-colors cursor-pointer ${
                showArabicSummary
                  ? 'border-[#FBBF24] bg-[#FBBF24]/20 text-[#FDE68A]'
                  : 'border-white/15 bg-white/[0.06] text-slate-200 hover:bg-white/15'
              }`}
            >
              <span>
                🌍 Arabisch (AR){showArabicSummary ? ': AN' : ': AUS'}
              </span>
            </button>

            {/* Random Task */}
            <button
              type="button"
              data-testid="b1-s3-random-btn"
              onClick={onPickRandom}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#FBBF24] hover:bg-amber-300 px-3 py-1.5 text-xs font-black text-[#0B1426] transition-colors cursor-pointer"
            >
              <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>🎲 Zufällige Aufgabe</span>
            </button>
          </div>

          <button
            type="button"
            data-testid="b1-s3-toggle-practiced-btn"
            onClick={() => onTogglePracticed(task.id)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-extrabold transition-colors cursor-pointer ${
              isPracticed
                ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200 hover:bg-emerald-500/30'
                : 'border-white/20 bg-white/[0.06] text-slate-200 hover:bg-white/15'
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isPracticed ? 'Geübt ✓' : 'Als geübt markieren'}</span>
          </button>
        </div>
      </header>

      {/* TOP SECTION: AUFGABENKARTE (ORIGINAL PROMPT + AR/DARIJA SUMMARY + CHECKLIST) */}
      <section
        data-testid="b1-s3-task-card"
        className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden"
      >
        <div className="border-b border-slate-200 bg-slate-50/90 px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            <span className="rounded-md bg-[#0F1B33] px-2.5 py-0.5 text-[11px] font-black uppercase tracking-wide text-[#FBBF24]">
              Aufgabenkarte · {task.code}
            </span>
            <span className="text-xs font-bold text-slate-600">
              {categoryMeta.labelDe} ·{' '}
              <bdi dir="rtl" className="text-slate-500">
                {categoryMeta.labelAr}
              </bdi>
            </span>
            {task.isTraining && (
              <span className="rounded-md border border-amber-300 bg-amber-100 px-2 py-0.5 text-[10px] font-black uppercase tracking-wide text-amber-950">
                Training · Trainingsfassung
              </span>
            )}
          </div>

          <button
            type="button"
            data-testid="b1-s3-speak-prompt-btn"
            onClick={() =>
              speakGerman(
                'task-prompt',
                `Aufgabe: ${task.title}. ${task.aufgabeDe} Planungspunkte: ${task.planungspunkte.join('. ')}`
              )
            }
            className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-extrabold transition-colors cursor-pointer self-start sm:self-center ${
              speakingId === 'task-prompt'
                ? 'border-[#C81E1E] bg-[#C81E1E] text-white'
                : 'border-slate-300 bg-white text-[#0F1B33] hover:border-[#0F1B33]'
            }`}
          >
            {speakingId === 'task-prompt' ? (
              <>
                <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <span>Stopp</span>
              </>
            ) : (
              <>
                <Volume2
                  className="h-3.5 w-3.5 text-[#C81E1E]"
                  aria-hidden="true"
                />
                <span>Aufgabe vorlesen</span>
              </>
            )}
          </button>
        </div>

        <div className="p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* LEFT: ORIGINAL GERMAN PROMPT + ARABIC/DARIJA SUMMARY */}
          <div className="lg:col-span-7 space-y-3.5">
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2">
              <p className="text-[11px] font-black uppercase tracking-wide text-[#0F1B33]">
                {task.isTraining
                  ? 'Aufgabe · Trainingsfassung (Gemeinsam etwas planen)'
                  : 'Original-Aufgabe (Gemeinsam etwas planen)'}
              </p>
              <p
                data-testid="b1-s3-aufgabe-de"
                className="text-sm sm:text-[15px] leading-relaxed text-slate-900 font-medium"
              >
                {task.aufgabeDe}
              </p>
            </div>

            {showArabicSummary && (
              <div
                data-testid="b1-s3-arabic-summary"
                dir="rtl"
                className="rounded-xl border border-amber-200 bg-amber-50/60 px-4 py-3 text-right space-y-1"
              >
                <p className="text-[11px] font-black text-amber-900">
                  ملخص المهمة (العربية / الدارجة):
                </p>
                <p className="text-sm font-bold text-slate-800 leading-relaxed">
                  {task.summaryAr}
                </p>
              </div>
            )}
          </div>

          {/* RIGHT: INTERACTIVE PLANUNGSPUNKTE CHECKLIST */}
          <div
            data-testid="b1-s3-checklist"
            className="lg:col-span-5 rounded-xl border border-emerald-200 bg-emerald-50/35 p-4 flex flex-col justify-between gap-3"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="text-xs sm:text-sm font-black text-emerald-950 uppercase tracking-wide">
                    Planungspunkte (zum Abhaken)
                  </h2>
                  <p className="text-[11px] font-medium text-emerald-900/80">
                    Hake jeden Punkt ab, sobald ihr ihn besprochen habt.
                  </p>
                </div>
                <span
                  data-testid="b1-s3-checklist-counter"
                  className={`shrink-0 rounded-lg px-2 py-1 text-[11px] font-black tabular-nums ${
                    checkedCount === task.planungspunkte.length
                      ? 'bg-emerald-600 text-white'
                      : 'bg-emerald-100 text-emerald-900'
                  }`}
                >
                  {checkedCount}/{task.planungspunkte.length} abgehakt
                </span>
              </div>

              <ul className="space-y-2">
                {task.planungspunkte.map((point, idx) => {
                  const isChecked = Boolean(checkedPoints[idx]);
                  return (
                    <li key={idx}>
                      <button
                        type="button"
                        data-testid={`b1-s3-point-${idx}`}
                        aria-pressed={isChecked}
                        onClick={() => togglePoint(idx)}
                        className={`w-full rounded-xl border px-3 py-2.5 text-left transition-all cursor-pointer flex items-center gap-2.5 ${
                          isChecked
                            ? 'border-emerald-500 bg-emerald-100/80 text-emerald-950'
                            : 'border-emerald-200/90 bg-white text-slate-800 hover:border-emerald-400'
                        }`}
                      >
                        <span
                          className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                            isChecked
                              ? 'border-emerald-600 bg-emerald-600 text-white'
                              : 'border-slate-300 bg-white text-transparent'
                          }`}
                        >
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span
                          className={`text-xs sm:text-sm font-bold leading-snug ${
                            isChecked ? 'line-through text-emerald-900/75' : ''
                          }`}
                        >
                          {point}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {checkedCount > 0 && (
              <div className="pt-1 flex justify-end">
                <button
                  type="button"
                  onClick={() => setCheckedPoints({})}
                  className="text-[11px] font-bold text-emerald-800 hover:text-emerald-950 underline cursor-pointer"
                >
                  Checkliste zurücksetzen
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* BOTTOM SECTION: UNIVERSELLES 2×2-PLANUNGSRÄSTER (DEUTSCH + ARABISCH + AUDIO) */}
      <section
        data-testid="b1-s3-grid-2x2"
        aria-label="Universelles 2×2-Planungsraster für Sprechen Teil 3"
        className="grid grid-cols-1 lg:grid-cols-2 gap-4"
      >
        {/* 1) 💡 VORSCHLÄGE MACHEN — GRÜNER RAHMEN */}
        <article
          data-testid="b1-s3-card-vorschlaege"
          className="rounded-2xl border-2 border-emerald-400 bg-white shadow-xs overflow-hidden flex flex-col"
        >
          <div className="bg-emerald-50 border-b border-emerald-200 px-4 py-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-black text-emerald-950">
              💡 Vorschläge machen
            </h2>
            <span
              dir="rtl"
              className="text-xs font-extrabold text-emerald-800"
            >
              تقديم مقترحات
            </span>
          </div>

          <ul className="p-4 space-y-3 flex-1">
            {task.vorschlaege.map((item, idx) => {
              const audioId = `vorschlag-${idx}`;
              const isActive = speakingId === audioId;
              return (
                <li
                  key={idx}
                  className="rounded-xl border border-emerald-100 bg-emerald-50/35 p-3 space-y-1.5"
                >
                  <div className="flex items-start justify-between gap-2.5">
                    <div className="flex items-start gap-2.5 min-w-0">
                      <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-emerald-600 text-[11px] font-black text-white mt-0.5">
                        {idx + 1}
                      </span>
                      <p className="text-xs sm:text-sm font-semibold text-slate-900 leading-relaxed">
                        „{item.de}“
                      </p>
                    </div>
                    <button
                      type="button"
                      data-testid={`b1-s3-speak-vorschlag-${idx}`}
                      aria-label={`Vorschlag ${idx + 1} auf Deutsch vorlesen`}
                      onClick={() => speakGerman(audioId, item.de)}
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                        isActive
                          ? 'border-emerald-700 bg-emerald-700 text-white'
                          : 'border-emerald-300 bg-white text-emerald-800 hover:bg-emerald-100'
                      }`}
                    >
                      {isActive ? (
                        <Square
                          className="h-3.5 w-3.5 fill-current"
                          aria-hidden="true"
                        />
                      ) : (
                        <Volume2 className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                  <p
                    dir="rtl"
                    className="text-xs font-medium text-slate-600 text-right leading-relaxed pr-1"
                  >
                    {item.ar}
                  </p>
                </li>
              );
            })}
          </ul>
        </article>

        {/* 2) 👍 ZUSTIMMEN & ERGÄNZEN — HELLBLAUER RAHMEN */}
        <article
          data-testid="b1-s3-card-zustimmen"
          className="rounded-2xl border-2 border-sky-400 bg-white shadow-xs overflow-hidden flex flex-col"
        >
          <div className="bg-sky-50 border-b border-sky-200 px-4 py-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-black text-sky-950">
              👍 Zustimmen &amp; Ergänzen
            </h2>
            <span dir="rtl" className="text-xs font-extrabold text-sky-800">
              الموافقة والإضافة
            </span>
          </div>

          <ul className="p-4 space-y-3 flex-1">
            {task.zustimmen.map((item, idx) => {
              const audioId = `zustimmen-${idx}`;
              const isActive = speakingId === audioId;
              return (
                <li
                  key={idx}
                  className="rounded-xl border border-sky-100 bg-sky-50/35 p-3 space-y-1.5"
                >
                  <div className="flex items-start justify-between gap-2.5">
                    <div className="flex items-start gap-2.5 min-w-0">
                      <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-sky-600 text-[11px] font-black text-white mt-0.5">
                        {idx + 1}
                      </span>
                      <p className="text-xs sm:text-sm font-semibold text-slate-900 leading-relaxed">
                        „{item.de}“
                      </p>
                    </div>
                    <button
                      type="button"
                      data-testid={`b1-s3-speak-zustimmen-${idx}`}
                      aria-label={`Zustimmungssatz ${idx + 1} auf Deutsch vorlesen`}
                      onClick={() => speakGerman(audioId, item.de)}
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                        isActive
                          ? 'border-sky-700 bg-sky-700 text-white'
                          : 'border-sky-300 bg-white text-sky-800 hover:bg-sky-100'
                      }`}
                    >
                      {isActive ? (
                        <Square
                          className="h-3.5 w-3.5 fill-current"
                          aria-hidden="true"
                        />
                      ) : (
                        <Volume2 className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                  <p
                    dir="rtl"
                    className="text-xs font-medium text-slate-600 text-right leading-relaxed pr-1"
                  >
                    {item.ar}
                  </p>
                </li>
              );
            })}
          </ul>
        </article>

        {/* 3) 🤔 WIDERSPRECHEN & ALTERNATIVEN NENNEN — ROTER RAHMEN */}
        <article
          data-testid="b1-s3-card-widersprechen"
          className="rounded-2xl border-2 border-rose-400 bg-white shadow-xs overflow-hidden flex flex-col"
        >
          <div className="bg-rose-50 border-b border-rose-200 px-4 py-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-black text-rose-950">
              🤔 Widersprechen &amp; Alternativen nennen
            </h2>
            <span dir="rtl" className="text-xs font-extrabold text-rose-800">
              الاعتراض واقتراح بدائل
            </span>
          </div>

          <ul className="p-4 space-y-3 flex-1">
            {task.widersprechen.map((item, idx) => {
              const audioId = `widersprechen-${idx}`;
              const isActive = speakingId === audioId;
              return (
                <li
                  key={idx}
                  className="rounded-xl border border-rose-100 bg-rose-50/35 p-3 space-y-1.5"
                >
                  <div className="flex items-start justify-between gap-2.5">
                    <div className="flex items-start gap-2.5 min-w-0">
                      <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#C81E1E] text-[11px] font-black text-white mt-0.5">
                        {idx + 1}
                      </span>
                      <p className="text-xs sm:text-sm font-semibold text-slate-900 leading-relaxed">
                        „{item.de}“
                      </p>
                    </div>
                    <button
                      type="button"
                      data-testid={`b1-s3-speak-widersprechen-${idx}`}
                      aria-label={`Alternativvorschlag ${idx + 1} auf Deutsch vorlesen`}
                      onClick={() => speakGerman(audioId, item.de)}
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                        isActive
                          ? 'border-[#C81E1E] bg-[#C81E1E] text-white'
                          : 'border-rose-300 bg-white text-rose-800 hover:bg-rose-100'
                      }`}
                    >
                      {isActive ? (
                        <Square
                          className="h-3.5 w-3.5 fill-current"
                          aria-hidden="true"
                        />
                      ) : (
                        <Volume2 className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                  <p
                    dir="rtl"
                    className="text-xs font-medium text-slate-600 text-right leading-relaxed pr-1"
                  >
                    {item.ar}
                  </p>
                </li>
              );
            })}
          </ul>
        </article>

        {/* 4) 🤝 AUFGABENVERTEILUNG & EINIGUNG — GELBER RAHMEN */}
        <article
          data-testid="b1-s3-card-einigung"
          className="rounded-2xl border-2 border-amber-400 bg-white shadow-xs overflow-hidden flex flex-col"
        >
          <div className="bg-amber-50 border-b border-amber-200 px-4 py-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-black text-amber-950">
              🤝 Aufgabenverteilung &amp; Einigung
            </h2>
            <span dir="rtl" className="text-xs font-extrabold text-amber-900">
              توزيع المهام والاتفاق
            </span>
          </div>

          <ul className="p-4 space-y-3 flex-1">
            {task.einigung.map((item, idx) => {
              const audioId = `einigung-${idx}`;
              const isActive = speakingId === audioId;
              return (
                <li
                  key={idx}
                  className="rounded-xl border border-amber-100 bg-amber-50/40 p-3 space-y-1.5"
                >
                  <div className="flex items-start justify-between gap-2.5">
                    <div className="flex items-start gap-2.5 min-w-0">
                      <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-amber-600 text-[11px] font-black text-white mt-0.5">
                        {idx + 1}
                      </span>
                      <p className="text-xs sm:text-sm font-semibold text-slate-900 leading-relaxed">
                        „{item.de}“
                      </p>
                    </div>
                    <button
                      type="button"
                      data-testid={`b1-s3-speak-einigung-${idx}`}
                      aria-label={`Einigungssatz ${idx + 1} auf Deutsch vorlesen`}
                      onClick={() => speakGerman(audioId, item.de)}
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                        isActive
                          ? 'border-amber-700 bg-amber-700 text-white'
                          : 'border-amber-300 bg-white text-amber-900 hover:bg-amber-100'
                      }`}
                    >
                      {isActive ? (
                        <Square
                          className="h-3.5 w-3.5 fill-current"
                          aria-hidden="true"
                        />
                      ) : (
                        <Volume2 className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                  <p
                    dir="rtl"
                    className="text-xs font-medium text-slate-600 text-right leading-relaxed pr-1"
                  >
                    {item.ar}
                  </p>
                </li>
              );
            })}
          </ul>
        </article>
      </section>
    </div>
  );
}
