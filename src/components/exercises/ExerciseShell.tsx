import { ArrowLeft, CheckCircle2, RotateCcw, Shuffle, XCircle } from 'lucide-react';
import type { ReactNode } from 'react';
import type { ExamLevel } from '../../types/exam';
import type { GradingResult } from '../../utils/examLogic';
import { BrandLogo } from '../BrandLogo';
import {
  ExerciseBottomActions,
  ExerciseHeaderBanner,
} from '../shared/UnifiedExerciseFrame';

interface ExerciseShellProps {
  level: ExamLevel;
  categoryTitle: string;
  title: string;
  subtitle?: string;
  variantNotice?: string | null;
  onNextVariant?: () => void;
  nextVariantLabel?: string;
  onBackToCatalog: () => void;
  onBackToHome: () => void;
  children: ReactNode;
}

export function ExerciseShell({
  level,
  categoryTitle,
  title,
  subtitle,
  variantNotice,
  onNextVariant,
  nextVariantLabel = 'Neuer Text',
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

          <div className="flex items-center gap-2 shrink-0">
            {onNextVariant && (
              <button
                type="button"
                onClick={onNextVariant}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#C81E1E] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#DC2626] focus-visible:outline-2 focus-visible:outline-[#FBBF24] whitespace-nowrap shrink-0"
              >
                <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{nextVariantLabel}</span>
              </button>
            )}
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
        <div className="mb-6">
          <ExerciseHeaderBanner
            eyebrow={`GOGERMANY · TELC ${level} · ${categoryTitle}`}
            title={title.replace(/\n/g, ' ')}
            subtitleDe={subtitle}
            tone="navy"
            rightSlot={
              <div className="flex flex-wrap items-center gap-2">
                {variantNotice && (
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#FBBF24]/40 bg-[#FBBF24]/15 px-2.5 py-1.5 text-xs font-bold text-[#FDE68A]">
                    <Shuffle className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>{variantNotice}</span>
                  </span>
                )}
                {onNextVariant && (
                  <button
                    type="button"
                    onClick={onNextVariant}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-3.5 py-2 text-xs font-bold text-white transition-colors hover:border-[#FBBF24] hover:bg-white/20 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Shuffle className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                    <span>{nextVariantLabel}</span>
                  </button>
                )}
              </div>
            }
          />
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
  onNextVariant?: () => void;
  nextVariantLabel?: string;
  onBackToCatalog: () => void;
}

export function GradingActions({
  result,
  onCheck,
  onReset,
  onNextVariant,
  nextVariantLabel = 'Neuer Text üben',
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
          <div className="flex flex-wrap items-center gap-2 self-start sm:self-center shrink-0">
            {onNextVariant && (
              <button
                type="button"
                onClick={onNextVariant}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#C81E1E] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#B91C1C] whitespace-nowrap shrink-0"
              >
                <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                {nextVariantLabel}
              </button>
            )}
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              {onNextVariant ? 'Neu mischen' : 'Neu starten'}
            </button>
          </div>
        </div>
      )}

      <ExerciseBottomActions
        isEvaluated={Boolean(result)}
        onSubmit={onCheck}
        onReset={onReset}
        onBackToHome={onBackToCatalog}
        extraAction={
          result && onNextVariant ? (
            <button
              type="button"
              onClick={onNextVariant}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#1E3A6D] px-5 py-2.5 text-sm font-extrabold text-white transition-colors hover:bg-[#162647] cursor-pointer"
            >
              <span>Nächste Aufgabe →</span>
            </button>
          ) : undefined
        }
      />
    </div>
  );
}
