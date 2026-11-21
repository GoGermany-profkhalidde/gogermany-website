import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  FileText,
  Pause,
  Play,
  RotateCcw,
  SearchCheck,
  XCircle,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { SchreibenExercise } from '../../types/exam';
import { BrandLogo } from '../BrandLogo';
import {
  countGermanWords,
  evaluateFormalLetter,
  formatTimerSeconds,
  type LetterEvaluation,
} from '../../utils/examLogic';

interface SchreibenViewProps {
  exercise: SchreibenExercise;
  serverDraftText?: string;
  onSaveDraft?: (exerciseId: string, text: string) => void;
  onComplete: (score: number, maxScore: number) => void;
  onBackToCatalog: () => void;
  onBackToHome: () => void;
}

export function SchreibenView({
  exercise,
  serverDraftText,
  onSaveDraft,
  onComplete,
  onBackToCatalog,
  onBackToHome,
}: SchreibenViewProps) {
  const storageKey = `telc-draft-${exercise.id}`;
  const [draft, setDraft] = useState<string>(() => {
    if (serverDraftText && serverDraftText.trim().length > 0) {
      return serverDraftText;
    }
    try {
      return localStorage.getItem(storageKey) ?? '';
    } catch {
      return '';
    }
  });
  const [secondsLeft, setSecondsLeft] = useState(exercise.durationMinutes * 60);
  const [timerRunning, setTimerRunning] = useState(true);
  const [evaluation, setEvaluation] = useState<LetterEvaluation | null>(null);
  const [showSample, setShowSample] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, draft);
    } catch {
      // ignore storage errors
    }
  }, [draft, storageKey]);

  useEffect(() => {
    if (!timerRunning) return;
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [timerRunning]);

  const wordCount = countGermanWords(draft);
  const charCount = draft.length;

  const handleAnalyze = () => {
    const res = evaluateFormalLetter(draft, exercise);
    setEvaluation(res);
    onSaveDraft?.(exercise.id, draft);
    onComplete(res.passedCount, res.totalCriteria);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#111E36] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-3 sm:gap-4 sm:px-6">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <button
              type="button"
              onClick={onBackToHome}
              aria-label="Zur GOGERMANY Startseite"
              className="rounded-lg text-left transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-[#FBBF24] whitespace-nowrap shrink-0"
            >
              <BrandLogo variant="dark" size="sm" />
            </button>
            <span className="hidden text-sm text-white/25 md:inline" aria-hidden="true">
              /
            </span>
            <span className="hidden font-display text-sm font-semibold text-[#FBBF24] md:inline truncate">
              {exercise.taskType}
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.08] px-2.5 py-1.5 text-xs font-medium text-white sm:gap-2 sm:px-3">
              <Clock className="h-3.5 w-3.5 text-[#FBBF24] shrink-0" aria-hidden="true" />
              <span className="font-mono font-semibold tabular-nums">
                <span className="hidden sm:inline">Restzeit: </span>
                {formatTimerSeconds(secondsLeft)}
                <span className="hidden sm:inline"> Min</span>
              </span>
              <button
                type="button"
                onClick={() => setTimerRunning((r) => !r)}
                aria-label={timerRunning ? 'Timer pausieren' : 'Timer fortsetzen'}
                className="ml-0.5 rounded p-0.5 text-slate-300 hover:bg-white/15 hover:text-white"
              >
                {timerRunning ? (
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={() => setSecondsLeft(exercise.durationMinutes * 60)}
                aria-label="Timer zurücksetzen"
                className="rounded p-0.5 text-slate-300 hover:bg-white/15 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={onBackToCatalog}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-[#FBBF24] whitespace-nowrap shrink-0 sm:px-3.5"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Speichern &amp; Zurück</span>
              <span className="sm:hidden">Zurück</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <div className="mb-6 rounded-xl bg-gradient-to-r from-[#111F38] via-[#162647] to-[#1F3560] px-6 py-5 text-white">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#FBBF24] tabular-nums">
            GOGERMANY · Deutsch {exercise.level} · Zeit: {exercise.durationMinutes} Minuten · Mindestens{' '}
            {exercise.minWords} Wörter
          </p>
          <h1 className="mt-1 font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
            {exercise.title}
          </h1>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Pane: Task Flyer & Instructions */}
          <section
            aria-label="Aufgabenstellung"
            className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C81E1E]">
              {exercise.taskType}
            </p>
            <h2 className="mt-1 font-display text-lg font-bold text-[#162647]">
              Aufgabenstellung
            </h2>

            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <h3 className="font-display text-base font-bold text-slate-900">
                {exercise.flyerTitle}
              </h3>
            <div className="mt-2.5 space-y-2.5 text-sm leading-relaxed text-slate-700">
              {exercise.flyerParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
            <p className="mt-3 border-t border-slate-200 pt-2.5 text-xs font-medium text-slate-600">
              {exercise.flyerContact}
            </p>
          </div>

          <div className="mt-5 space-y-3 text-sm text-slate-800">
            <p className="font-medium">{exercise.promptIntro}</p>
            <p className="text-slate-600">{exercise.bulletInstruction}</p>
            <ul className="list-disc space-y-1.5 pl-5 text-slate-800">
              {exercise.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
            <p className="rounded-lg bg-amber-50 p-3 text-xs font-medium text-amber-950">
              {exercise.closingReminder}
            </p>
          </div>
        </section>

        {/* Right Pane: Writing Editor & Checker */}
        <section
          aria-label="Texteditor und Auswertung"
          className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-4 text-xs font-semibold">
              <span
                className={`font-mono tabular-nums ${
                  wordCount >= exercise.minWords ? 'text-emerald-700' : 'text-slate-700'
                }`}
              >
                Wörter: {wordCount} / {exercise.minWords}
              </span>
              <span className="font-mono text-slate-500 tabular-nums">
                Zeichen: {charCount}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowSample((s) => !s)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 whitespace-nowrap shrink-0"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{showSample ? 'Musterlösung ausblenden' : 'Musterlösung'}</span>
              </button>
              <button
                type="button"
                onClick={handleAnalyze}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#162647] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E345E] whitespace-nowrap shrink-0"
              >
                <SearchCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Text überprüfen</span>
              </button>
            </div>
          </div>

          <label htmlFor="schreiben-editor" className="sr-only">
            Ihr Textentwurf
          </label>
          <textarea
            id="schreiben-editor"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Fangen Sie hier an zu schreiben..."
            rows={12}
            className="mt-4 w-full flex-1 resize-y rounded-xl border border-slate-200 bg-slate-50/50 p-4 text-[15px] leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-[#162647] focus:bg-white focus:outline-none"
          />

          {/* Structural Rubric Feedback */}
          {evaluation && (
            <div
              role="status"
              aria-live="polite"
              className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-sm font-bold text-slate-900">
                  Struktur- &amp; Kriterienprüfung
                </h2>
                <span className="font-mono text-xs font-bold text-[#162647] tabular-nums">
                  {evaluation.passedCount} / {evaluation.totalCriteria} Kriterien erfüllt
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-600">{evaluation.summaryText}</p>

              <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {evaluation.criteria.map((c) => (
                  <li
                    key={c.id}
                    className={`flex items-start gap-2 rounded-lg border p-2.5 text-xs ${
                      c.passed
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                        : 'border-amber-200 bg-amber-50 text-amber-950'
                    }`}
                  >
                    {c.passed ? (
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                        aria-hidden="true"
                      />
                    ) : (
                      <XCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-amber-700"
                        aria-hidden="true"
                      />
                    )}
                    <div>
                      <p className="font-semibold">{c.label}</p>
                      <p className="mt-0.5 opacity-90">{c.hint}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Optional Model Solution */}
          {showSample && (
            <div className="mt-5 rounded-xl border border-amber-300/80 bg-amber-50/50 p-5">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-sm font-bold text-[#162647]">
                  Musterlösung (Orientierung)
                </h2>
                <span className="font-mono text-xs text-[#162647] tabular-nums">
                  {countGermanWords(exercise.sampleLetter)} Wörter
                </span>
              </div>
              <pre className="mt-3 whitespace-pre-wrap font-sans text-sm leading-relaxed text-slate-800">
                {exercise.sampleLetter}
              </pre>
            </div>
          )}
        </section>
        </div>
      </main>
    </div>
  );
}
