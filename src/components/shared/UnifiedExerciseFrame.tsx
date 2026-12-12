import React, { useState } from 'react';
import {
  CheckCircle2,
  GripVertical,
  Home,
  RotateCcw,
  X,
  XCircle,
} from 'lucide-react';
import { LOGO_SRC } from '../BrandLogo';

/* ========================================================================== *
 * 1. FULL-WIDTH ROUNDED COLORED HEADER BANNER                                *
 * ========================================================================== */

export type ExerciseBannerTone = 'navy' | 'spezial' | 'emerald' | 'indigo';

export interface ExerciseHeaderBannerProps {
  /** Small category eyebrow above the main title (e.g. "TELC B2 · Lesen Teil 1") */
  eyebrow?: string;
  /** Main title (e.g. "Lesen Teil 1 – Umwelt") */
  title: string;
  /** Optional short German instruction / subtitle */
  subtitleDe?: string;
  /** Optional Arabic subtitle (rendered RTL) */
  subtitleAr?: string;
  /** Optional visual color tone */
  tone?: ExerciseBannerTone;
  /** Optional right-side slot for timer, font scale, or quick tools */
  rightSlot?: React.ReactNode;
  /** Optional data-testid */
  testId?: string;
}

const BANNER_TONE_CLASSES: Record<ExerciseBannerTone, string> = {
  navy: 'bg-gradient-to-r from-[#162647] via-[#1E3A6D] to-[#25509A] border-[#1E3A6D]',
  spezial:
    'bg-gradient-to-r from-[#0B1426] via-[#162647] to-[#1E3A6D] border-[#FBBF24]/70',
  emerald: 'bg-gradient-to-r from-[#0F3D3E] via-[#145355] to-[#1D6B63] border-[#145355]',
  indigo: 'bg-gradient-to-r from-[#1E2559] via-[#2B377D] to-[#3B4BA0] border-[#2B377D]',
};

export function ExerciseHeaderBanner({
  eyebrow,
  title,
  subtitleDe,
  subtitleAr,
  tone = 'navy',
  rightSlot,
  testId = 'unified-exercise-banner',
}: ExerciseHeaderBannerProps) {
  return (
    <header
      data-testid={testId}
      className={`rounded-2xl border px-5 py-4 sm:px-7 sm:py-5 text-white shadow-sm ${BANNER_TONE_CLASSES[tone]}`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
        <div className="flex items-start sm:items-center gap-3.5 min-w-0 flex-1">
          <img
            src={LOGO_SRC}
            alt="GoGermany – Deutsch lernen mit Prof. Khalid"
            data-testid="exercise-banner-top-logo"
            className="h-11 w-11 sm:h-12 sm:w-12 rounded-full object-cover ring-2 ring-[#FBBF24] shadow-xs shrink-0"
          />
          <div className="min-w-0 flex-1 space-y-1">
          {eyebrow && (
            <p
              className={`text-[11px] font-extrabold uppercase tracking-[0.14em] ${
                tone === 'spezial' ? 'text-[#FBBF24]' : 'text-sky-200'
              }`}
            >
              {eyebrow}
            </p>
          )}
          <h1 className="font-display text-lg sm:text-2xl font-black tracking-tight text-white leading-snug">
            {title}
          </h1>
          {subtitleDe && (
            <p className="text-xs sm:text-sm font-medium text-blue-100/90 leading-relaxed max-w-3xl">
              {subtitleDe}
            </p>
          )}
          {subtitleAr && (
            <p
              dir="rtl"
              lang="ar"
              className={`text-left text-xs sm:text-sm font-semibold leading-relaxed ${
                tone === 'spezial' ? 'text-[#FDE68A]' : 'text-sky-100/90'
              }`}
            >
              {subtitleAr}
            </p>
          )}
          </div>
        </div>

        {rightSlot && (
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {rightSlot}
          </div>
        )}
      </div>
    </header>
  );
}

/* ========================================================================== *
 * 2. DASHED DROPZONE SLOT ("Antwort hier ablegen")                           *
 * ========================================================================== */

export interface DropZoneSlotProps {
  /** Unique slot identifier (e.g. "1", "11", "31") */
  slotKey: string;
  /** Accessible label for screen readers */
  ariaLabel?: string;
  /** Assigned option key (e.g. "a", "b", "x") */
  assignedKey?: string | null;
  /** Assigned option full text */
  assignedLabel?: string | null;
  /** Whether this slot is currently focused waiting for a right-bank click */
  isActiveSlot?: boolean;
  /** Whether the user has tapped an option on the right waiting to drop it */
  hasPendingOption?: boolean;
  /** Label of pending option (e.g. "C") to show an inviting hint */
  pendingOptionHint?: string | null;
  /** Whether the exercise has been evaluated */
  isEvaluated?: boolean;
  /** Post-evaluation correctness */
  isCorrect?: boolean;
  /** Post-evaluation correct option key */
  correctKey?: string;
  /** Post-evaluation correct option label */
  correctLabel?: string;
  /** Dark mode support */
  isDark?: boolean;
  /** Compact mode for inline Sprachbausteine gap cards */
  compact?: boolean;
  /** Optional custom data-testid */
  testId?: string;
  /** Drag-drop payload MIME type (defaults to 'text/plain') */
  dragDataType?: string;
  onDropOption: (optionKey: string) => void;
  onClickSlot: () => void;
  onClearSlot: () => void;
}

export function DropZoneSlot({
  slotKey,
  ariaLabel,
  assignedKey,
  assignedLabel,
  isActiveSlot = false,
  hasPendingOption = false,
  pendingOptionHint,
  isEvaluated = false,
  isCorrect = false,
  correctKey,
  correctLabel,
  isDark = false,
  compact = false,
  testId,
  dragDataType = 'text/plain',
  onDropOption,
  onClickSlot,
  onClearSlot,
}: DropZoneSlotProps) {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    if (isEvaluated) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (!isDragOver) setIsDragOver(true);
  };

  const handleDragLeave = () => {
    if (isDragOver) setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    if (isEvaluated) return;
    e.preventDefault();
    setIsDragOver(false);
    const dropped =
      e.dataTransfer.getData(dragDataType) ||
      e.dataTransfer.getData('text/plain');
    if (dropped && dropped.trim()) {
      onDropOption(dropped.trim());
    }
  };

  // Visual state classes
  let zoneClass = isDark
    ? 'border-2 border-dashed border-slate-600 bg-slate-800/50 text-slate-300 hover:border-sky-400'
    : 'border-2 border-dashed border-slate-300 bg-[#F8FAFC] text-slate-500 hover:border-[#25509A] hover:bg-blue-50/40';

  if (isEvaluated) {
    zoneClass = isCorrect
      ? isDark
        ? 'border-2 border-emerald-500 bg-emerald-950/40 text-emerald-100'
        : 'border-2 border-emerald-500 bg-emerald-50 text-emerald-950'
      : isDark
        ? 'border-2 border-rose-500 bg-rose-950/40 text-rose-100'
        : 'border-2 border-rose-500 bg-rose-50 text-rose-950';
  } else if (isDragOver) {
    zoneClass = isDark
      ? 'border-2 border-dashed border-sky-400 bg-sky-900/40 text-sky-100 ring-2 ring-sky-400/30'
      : 'border-2 border-dashed border-[#25509A] bg-blue-50 text-[#162647] ring-2 ring-[#25509A]/25';
  } else if (assignedKey) {
    zoneClass = isDark
      ? 'border-2 border-sky-500/80 bg-sky-950/40 text-white'
      : 'border-2 border-[#1E3A6D] bg-[#EFF6FF] text-[#162647]';
  } else if (isActiveSlot) {
    zoneClass = isDark
      ? 'border-2 border-dashed border-amber-400 bg-amber-950/30 text-amber-200 ring-2 ring-amber-400/25'
      : 'border-2 border-dashed border-[#1E3A6D] bg-blue-50/70 text-[#162647] ring-2 ring-[#1E3A6D]/20';
  } else if (hasPendingOption) {
    zoneClass = isDark
      ? 'border-2 border-dashed border-amber-400/80 bg-amber-500/10 text-amber-200'
      : 'border-2 border-dashed border-amber-500 bg-amber-50/60 text-amber-950';
  }

  return (
    <div
      data-testid={testId ?? `dropzone-slot-${slotKey}`}
      role="button"
      tabIndex={isEvaluated ? -1 : 0}
      aria-label={ariaLabel ?? `Antwortfeld für Aufgabe ${slotKey}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => {
        if (!isEvaluated) onClickSlot();
      }}
      onKeyDown={(e) => {
        if (!isEvaluated && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onClickSlot();
        }
      }}
      className={`rounded-xl transition-all select-none ${
        compact ? 'px-3 py-2' : 'px-3.5 py-2.5'
      } ${isEvaluated ? 'cursor-default' : 'cursor-pointer'} ${zoneClass}`}
    >
      {assignedKey ? (
        <div className="space-y-1.5">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-start gap-2.5 min-w-0">
              <span
                className={`inline-flex h-6 min-w-[24px] shrink-0 items-center justify-center rounded-md px-1.5 text-xs font-black uppercase ${
                  isEvaluated
                    ? isCorrect
                      ? 'bg-emerald-600 text-white'
                      : 'bg-rose-600 text-white'
                    : isDark
                      ? 'bg-sky-500 text-slate-950'
                      : 'bg-[#1E3A6D] text-white'
                }`}
              >
                {assignedKey}
              </span>
              <span
                className={`${
                  compact ? 'text-xs' : 'text-xs sm:text-sm'
                } font-bold leading-snug break-words`}
              >
                {assignedLabel || assignedKey.toUpperCase()}
              </span>
            </div>

            {!isEvaluated ? (
              <button
                type="button"
                aria-label={`Antwort aus Aufgabe ${slotKey} entfernen`}
                onClick={(e) => {
                  e.stopPropagation();
                  onClearSlot();
                }}
                className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md transition-colors cursor-pointer ${
                  isDark
                    ? 'bg-slate-700 text-slate-200 hover:bg-rose-600 hover:text-white'
                    : 'bg-white/90 text-slate-500 border border-slate-200 hover:bg-rose-600 hover:text-white hover:border-rose-600'
                }`}
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ) : isCorrect ? (
              <CheckCircle2
                className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400"
                aria-hidden="true"
              />
            ) : (
              <XCircle
                className="h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400"
                aria-hidden="true"
              />
            )}
          </div>

          {isEvaluated && !isCorrect && correctKey && (
            <div
              className={`rounded-lg px-2.5 py-1.5 text-xs font-bold flex items-start gap-2 ${
                isDark
                  ? 'bg-emerald-950/70 text-emerald-200 border border-emerald-700/60'
                  : 'bg-emerald-50 text-emerald-900 border border-emerald-300'
              }`}
            >
              <CheckCircle2
                className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400 mt-0.5"
                aria-hidden="true"
              />
              <span>
                Richtige Antwort:{' '}
                <strong className="uppercase">{correctKey})</strong>{' '}
                {correctLabel ?? ''}
              </span>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs sm:text-sm font-bold">
              {isEvaluated
                ? 'Keine Antwort abgelegt'
                : isDragOver
                  ? 'Jetzt loslassen zum Ablegen'
                  : hasPendingOption && pendingOptionHint
                    ? `Antwort hier ablegen (Option ${pendingOptionHint.toUpperCase()} tippen)`
                    : isActiveSlot
                      ? 'Aktiv – jetzt Option rechts anklicken'
                      : 'Antwort hier ablegen'}
            </span>
            {isEvaluated && (
              <XCircle
                className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400"
                aria-hidden="true"
              />
            )}
          </div>

          {isEvaluated && correctKey && (
            <div
              className={`rounded-lg px-2.5 py-1.5 text-xs font-bold flex items-start gap-2 ${
                isDark
                  ? 'bg-emerald-950/70 text-emerald-200 border border-emerald-700/60'
                  : 'bg-emerald-50 text-emerald-900 border border-emerald-300'
              }`}
            >
              <CheckCircle2
                className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400 mt-0.5"
                aria-hidden="true"
              />
              <span>
                Richtige Antwort:{' '}
                <strong className="uppercase">{correctKey})</strong>{' '}
                {correctLabel ?? ''}
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ========================================================================== *
 * 3. DRAGGABLE / CLICKABLE RIGHT-COLUMN BANK OPTION BUTTON                   *
 * ========================================================================== */

export interface DraggableBankOptionProps {
  optionKey: string;
  label: string;
  /** Optional secondary body (e.g. notice text in Lesen Teil 3) */
  subContent?: React.ReactNode;
  /** If already placed into one or more slots, e.g. "Text 1" or "Sit. 11, 14" */
  usedInLabel?: string | null;
  /** Whether this option is currently selected for tap-to-place */
  isPending?: boolean;
  /** Disable dragging & selection after evaluation */
  isEvaluated?: boolean;
  /** Optional dark mode */
  isDark?: boolean;
  /** Optional compact styling (for word-bank tiles a–o) */
  compact?: boolean;
  testId?: string;
  onClick: () => void;
}

export function DraggableBankOption({
  optionKey,
  label,
  subContent,
  usedInLabel,
  isPending = false,
  isEvaluated = false,
  isDark = false,
  compact = false,
  testId,
  onClick,
}: DraggableBankOptionProps) {
  const isUsed = Boolean(usedInLabel);

  const handleDragStart = (e: React.DragEvent<HTMLButtonElement>) => {
    if (isEvaluated) {
      e.preventDefault();
      return;
    }
    e.dataTransfer.setData('text/plain', optionKey);
    e.dataTransfer.effectAllowed = 'move';
  };

  let btnClass = isDark
    ? 'border-slate-700 bg-slate-800/80 text-slate-100 hover:border-sky-400 hover:bg-slate-800'
    : 'border-slate-200 bg-white text-[#162647] hover:border-[#25509A] hover:bg-blue-50/40 shadow-2xs';

  if (isPending && !isEvaluated) {
    btnClass = isDark
      ? 'border-amber-400 bg-sky-900/70 text-white ring-2 ring-amber-400/50 shadow-sm'
      : 'border-[#1E3A6D] bg-[#1E3A6D] text-white ring-2 ring-[#FBBF24]/70 shadow-sm';
  } else if (isUsed && !isEvaluated) {
    btnClass = isDark
      ? 'border-dashed border-slate-600 bg-slate-900/50 text-slate-400 hover:border-sky-500/70'
      : 'border-dashed border-slate-300 bg-slate-50/90 text-slate-500 hover:border-[#25509A] hover:text-slate-700';
  }

  return (
    <button
      type="button"
      data-testid={testId ?? `bank-option-${optionKey}`}
      data-exercise-draggable={!isEvaluated ? 'true' : undefined}
      draggable={!isEvaluated}
      onDragStart={handleDragStart}
      disabled={isEvaluated}
      onClick={onClick}
      className={`w-full rounded-xl border text-left transition-all flex items-start gap-2.5 ${
        compact ? 'px-3 py-2' : 'px-3.5 py-2.5'
      } ${
        isEvaluated ? 'cursor-default opacity-90' : 'cursor-grab active:cursor-grabbing'
      } ${btnClass}`}
    >
      {!isEvaluated && (
        <GripVertical
          className={`h-4 w-4 shrink-0 mt-0.5 ${
            isPending
              ? 'text-[#FBBF24]'
              : isDark
                ? 'text-slate-500'
                : 'text-slate-400'
          }`}
          aria-hidden="true"
        />
      )}

      <span
        className={`inline-flex h-6 min-w-[24px] shrink-0 items-center justify-center rounded-md px-1.5 text-xs font-black uppercase ${
          isPending && !isEvaluated
            ? 'bg-[#FBBF24] text-[#0B1426]'
            : isUsed && !isEvaluated
              ? isDark
                ? 'bg-slate-700 text-slate-300'
                : 'bg-slate-200 text-slate-600'
              : isDark
                ? 'bg-sky-800/80 text-sky-100'
                : 'bg-[#EFF6FF] text-[#1E3A6D]'
        }`}
      >
        {optionKey}
      </span>

      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex items-start justify-between gap-2">
          <span
            className={`${
              compact ? 'text-xs sm:text-sm' : 'text-xs sm:text-sm'
            } font-bold leading-snug ${isUsed && !isPending && !isEvaluated ? 'line-through decoration-slate-400/70' : ''}`}
          >
            {label}
          </span>
          {usedInLabel && !isEvaluated && (
            <span
              className={`shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-extrabold whitespace-nowrap ${
                isPending
                  ? 'bg-white/20 text-[#FBBF24]'
                  : isDark
                    ? 'bg-slate-800 text-sky-300'
                    : 'bg-blue-100/80 text-[#1E3A6D]'
              }`}
            >
              → {usedInLabel}
            </span>
          )}
        </div>
        {subContent}
      </div>
    </button>
  );
}

/* ========================================================================== *
 * 4. THREE CENTERED BOTTOM ACTION BUTTONS                                    *
 *    1) Abschicken  2) Zurücksetzen  3) Zurück zur Startseite                *
 * ========================================================================== */

export interface ExerciseBottomActionsProps {
  isEvaluated?: boolean;
  answeredCount?: number;
  totalCount?: number;
  submitTestId?: string;
  resetTestId?: string;
  homeTestId?: string;
  submitLabel?: string;
  homeLabel?: string;
  isDark?: boolean;
  onSubmit: () => void;
  onReset: () => void;
  onBackToHome: () => void;
  /** Optional extra button (e.g. "Weiter zu Set 2" after evaluation) */
  extraAction?: React.ReactNode;
}

export function ExerciseBottomActions({
  isEvaluated = false,
  answeredCount,
  totalCount,
  submitTestId = 'exercise-submit-btn',
  resetTestId = 'exercise-reset-btn',
  homeTestId = 'exercise-home-btn',
  submitLabel = 'Abschicken',
  homeLabel = 'Zurück zur Startseite',
  isDark = false,
  onSubmit,
  onReset,
  onBackToHome,
  extraAction,
}: ExerciseBottomActionsProps) {
  return (
    <div
      data-testid="unified-bottom-actions"
      className={`rounded-2xl border px-4 py-5 sm:px-6 mb-20 shadow-xs space-y-3 ${
        isDark
          ? 'border-slate-700/80 bg-[#131D31]'
          : 'border-slate-200/90 bg-white'
      }`}
    >
      {typeof answeredCount === 'number' && typeof totalCount === 'number' && totalCount > 0 && (
        <p
          className={`text-center text-xs font-bold tabular-nums ${
            isDark ? 'text-slate-400' : 'text-slate-500'
          }`}
        >
          {answeredCount} von {totalCount} Aufgaben beantwortet
        </p>
      )}

      <div className="flex flex-wrap items-center justify-center gap-3">
        {/* 1) Abschicken */}
        <button
          type="button"
          data-testid={submitTestId}
          disabled={isEvaluated}
          onClick={onSubmit}
          className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-6 py-2.5 text-sm font-extrabold shadow-xs transition-colors ${
            isEvaluated
              ? isDark
                ? 'bg-emerald-900/50 text-emerald-300 border border-emerald-700/60 cursor-default'
                : 'bg-emerald-100 text-emerald-800 border border-emerald-300 cursor-default'
              : 'bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer'
          }`}
        >
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          <span>{isEvaluated ? 'Ausgewertet ✓' : submitLabel}</span>
        </button>

        {/* 2) Zurücksetzen */}
        <button
          type="button"
          data-testid={resetTestId}
          onClick={onReset}
          className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-bold transition-colors cursor-pointer ${
            isDark
              ? 'border-slate-600 bg-slate-800 text-slate-100 hover:bg-slate-700'
              : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
          }`}
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>Zurücksetzen</span>
        </button>

        {/* 3) Zurück zur Startseite */}
        <button
          type="button"
          data-testid={homeTestId}
          onClick={onBackToHome}
          className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-bold transition-colors cursor-pointer ${
            isDark
              ? 'border-slate-600 bg-slate-800/80 text-sky-200 hover:bg-slate-700'
              : 'border-[#1E3A6D]/30 bg-[#F8FAFC] text-[#162647] hover:bg-blue-50 hover:border-[#1E3A6D]'
          }`}
        >
          <Home className="h-4 w-4" aria-hidden="true" />
          <span>{homeLabel}</span>
        </button>

        {extraAction}
      </div>
    </div>
  );
}
