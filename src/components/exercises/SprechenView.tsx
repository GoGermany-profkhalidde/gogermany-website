import { Check, CheckCircle2, Clock, Copy, Pause, Play, RotateCcw } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { SprechenExercise } from '../../types/exam';
import { formatTimerSeconds } from '../../utils/examLogic';
import { ExerciseShell } from './ExerciseShell';

interface SprechenViewProps {
  exercise: SprechenExercise;
  isCompleted: boolean;
  onMarkCompleted: () => void;
  onBackToCatalog: () => void;
  onBackToHome: () => void;
}

export function SprechenView({
  exercise,
  isCompleted,
  onMarkCompleted,
  onBackToCatalog,
  onBackToHome,
}: SprechenViewProps) {
  const [secondsLeft, setSecondsLeft] = useState(exercise.durationMinutes * 60);
  const [running, setRunning] = useState(false);
  const [copiedPhrase, setCopiedPhrase] = useState<string | null>(null);

  useEffect(() => {
    if (!running) return;
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [running]);

  const handleCopy = async (phrase: string) => {
    try {
      await navigator.clipboard.writeText(phrase);
      setCopiedPhrase(phrase);
      window.setTimeout(() => setCopiedPhrase(null), 1600);
    } catch {
      setCopiedPhrase(phrase);
    }
  };

  return (
    <ExerciseShell
      level={exercise.level}
      categoryTitle={exercise.partLabel}
      title={exercise.title}
      subtitle={exercise.overview}
      onBackToCatalog={onBackToCatalog}
      onBackToHome={onBackToHome}
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Exam Parts & Prompts */}
        <section aria-label="Prüfungsteile" className="space-y-4 lg:col-span-7">
          {exercise.tasks.map((task, idx) => (
            <article
              key={idx}
              className="rounded-2xl border border-slate-200 bg-white p-6"
            >
              <h2 className="font-display text-lg font-bold text-slate-900">
                {task.heading}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {task.description}
              </p>
              <ul className="mt-4 space-y-2 border-t border-slate-100 pt-3 text-sm text-slate-800">
                {task.prompts.map((p, pIdx) => (
                  <li key={pIdx} className="flex items-start gap-2.5">
                    <span className="font-mono text-xs font-bold text-[#C81E1E]">
                      0{pIdx + 1}.
                    </span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        {/* Right: Practice Timer + Redemittel */}
        <aside className="space-y-5 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-bold text-slate-900">
                Übungs-Timer
              </h2>
              <Clock className="h-4 w-4 text-[#C81E1E]" aria-hidden="true" />
            </div>
            <p className="mt-2 font-mono text-3xl font-bold text-slate-900 tabular-nums">
              {formatTimerSeconds(secondsLeft)}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setRunning((r) => !r)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#162647] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E345E]"
              >
                {running ? (
                  <>
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Starten</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setRunning(false);
                  setSecondsLeft(exercise.durationMinutes * 60);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Zurücksetzen</span>
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="font-display text-base font-bold text-slate-900">
              Wichtige Redemittel
            </h2>
            <div className="mt-4 space-y-4">
              {exercise.redemittel.map((group, gIdx) => (
                <div key={gIdx}>
                  <h3 className="text-xs font-semibold text-[#162647]">
                    {group.category}
                  </h3>
                  <ul className="mt-2 space-y-2">
                    {group.phrases.map((phrase, idx) => (
                      <li
                        key={idx}
                        className="flex items-center justify-between gap-2 rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 text-xs text-slate-800"
                      >
                        <span>{phrase}</span>
                        <button
                          type="button"
                          onClick={() => handleCopy(phrase)}
                          aria-label={`Redemittel kopieren: ${phrase}`}
                          className="shrink-0 rounded p-1 text-slate-500 hover:bg-slate-200 hover:text-slate-900"
                        >
                          {copiedPhrase === phrase ? (
                            <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-6 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={onMarkCompleted}
                className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors ${
                  isCompleted
                    ? 'border border-emerald-200 bg-emerald-50 text-emerald-800'
                    : 'bg-slate-900 text-white hover:bg-slate-800'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>
                  {isCompleted
                    ? 'Als geübt markiert'
                    : 'Als geübt markieren'}
                </span>
              </button>
            </div>
          </div>
        </aside>
      </div>
    </ExerciseShell>
  );
}
