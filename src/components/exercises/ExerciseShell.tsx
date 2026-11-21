import { ArrowLeft, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import type { ReactNode } from 'react';
import type { ExamLevel } from '../../types/exam';
import type { GradingResult } from '../../utils/examLogic';
import { BrandLogo } from '../BrandLogo';

interface ExerciseShellProps {
  level: ExamLevel;
  categoryTitle: string;
  title: string;
  subtitle?: string;
  onBackToCatalog: () => void;
  onBackToHome: () => void;
  children: ReactNode;
}

export function ExerciseShell({
  level,
  categoryTitle,
  title,
  subtitle,
  onBackToCatalog,
  onBackToHome,
  children,
}: ExerciseShellProps) {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#111E36] text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-3 sm:px-6">
          <button
            type="button"
            onClick={onBackToHome}
            className="rounded-lg focus-visible:outline-2 focus-visible:outline-[#FBBF24] shrink-0"
          >
            <BrandLogo variant="dark" size="sm" />
          </button>

          <div className="hidden items-center gap-2 text-sm text-slate-300 md:flex">
            <span>{level}</span>
            <span aria-hidden="true">·</span>
            <span>{categoryTitle}</span>
            <span aria-hidden="true">·</span>
            <span className="max-w-xs truncate font-medium text-[#FBBF24]">
              {title.replace(/\n/g, ' ')}
            </span>
          </div>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onBackToCatalog}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-[#FBBF24] whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Zurück zu {level}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="mb-6 rounded-xl bg-gradient-to-r from-[#111F38] via-[#162647] to-[#1F3560] px-6 py-5 text-white">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#FBBF24]">
            GOGERMANY · TELC {level} · {categoryTitle}
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {title.replace(/\n/g, ' ')}
          </h1>
          {subtitle && <p className="mt-1.5 text-sm text-slate-300">{subtitle}</p>}
        </div>

        {children}
      </main>
    </div>
  );
}

interface GradingBannerProps {
  result: GradingResult | null;
  onCheck: () => void;
  onReset: () => void;
  onBackToCatalog: () => void;
}

export function GradingActions({
  result,
  onCheck,
  onReset,
  onBackToCatalog,
}: GradingBannerProps) {
  return (
    <div className="mt-8 space-y-4">
      {result && (
        <div
          role="status"
          aria-live="polite"
          data-testid="grading-result"
          className={`flex flex-col gap-3 rounded-xl border p-5 sm:flex-row sm:items-center sm:justify-between ${
            result.passed
              ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
              : 'border-amber-200 bg-amber-50 text-amber-950'
          }`}
        >
          <div className="flex items-start gap-3">
            {result.passed ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
            ) : (
              <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
            )}
            <div>
              <p className="font-display text-base font-bold tabular-nums">
                Ergebnis: {result.score} von {result.maxScore} Punkten ({result.percentage}%)
              </p>
              <p className="mt-0.5 text-sm">
                {result.passed
                  ? 'Bestanden (mindestens 60% erreicht). Alle Erklärungen sind unten eingeblendet.'
                  : 'Noch unter 60%. Prüfen Sie die korrigierten Antworten und versuchen Sie es gern erneut.'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 self-start rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 sm:self-center whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Neu starten
          </button>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={onCheck}
          className="inline-flex items-center gap-2 rounded-xl bg-[#162647] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1E345E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#162647] whitespace-nowrap shrink-0"
        >
          Antworten prüfen
        </button>
        <button
          type="button"
          onClick={onBackToCatalog}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-[#162647] whitespace-nowrap shrink-0"
        >
          Zurück zur Übersicht
        </button>
      </div>
    </div>
  );
}
