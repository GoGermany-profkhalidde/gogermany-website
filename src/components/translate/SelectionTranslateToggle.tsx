import { Lock } from 'lucide-react';
import { useSelectionTranslate } from '../../hooks/useSelectionTranslate';

interface SelectionTranslateToggleProps {
  /** 'dark' for navy headers (WelcomeScreen, telc, learning center); 'light' for white toolbars */
  variant?: 'dark' | 'light';
  /** Optional compact label on narrow mobile rows */
  compact?: boolean;
  testId?: string;
}

export function SelectionTranslateToggle({
  variant = 'dark',
  compact = false,
  testId = 'selection-translate-toggle-btn',
}: SelectionTranslateToggleProps) {
  const { userEnabled, examSimulationPaused, toggleEnabled } = useSelectionTranslate();

  if (examSimulationPaused) {
    return (
      <span
        data-testid="selection-translate-exam-paused-badge"
        title="Im Modus 'Echte Prüfungssimulation' ist die Sofort-Übersetzung automatisch pausiert — wie in der echten telc-Prüfung."
        className={
          variant === 'dark'
            ? 'inline-flex h-8 items-center gap-1.5 rounded-lg border border-amber-400/40 bg-amber-500/15 px-2.5 text-[11px] font-bold text-amber-200 whitespace-nowrap shrink-0 select-none'
            : 'inline-flex h-8 items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-2.5 text-[11px] font-bold text-amber-900 whitespace-nowrap shrink-0 select-none'
        }
      >
        <Lock className="h-3 w-3 shrink-0 text-amber-300" aria-hidden="true" />
        <span>🔤 Übersetzung pausiert (Prüfung)</span>
      </span>
    );
  }

  const isDark = variant === 'dark';

  return (
    <button
      type="button"
      role="switch"
      aria-checked={userEnabled}
      data-testid={testId}
      onClick={toggleEnabled}
      title={
        userEnabled
          ? 'Markieren & Sofort-Übersetzen ist AKTIV — Markiere ein beliebiges deutsches Wort oder einen Satz zum Übersetzen. Klicken zum Ausschalten.'
          : 'Markieren & Sofort-Übersetzen ist AUS — Klicken zum Einschalten.'
      }
      className={
        isDark
          ? userEnabled
            ? 'inline-flex h-8 items-center gap-1.5 rounded-lg border border-sky-400/45 bg-sky-500/15 px-2.5 text-[11px] sm:text-xs font-bold text-sky-100 transition-colors hover:border-sky-300 hover:bg-sky-500/25 whitespace-nowrap shrink-0 cursor-pointer'
            : 'inline-flex h-8 items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-2.5 text-[11px] sm:text-xs font-bold text-slate-300 transition-colors hover:border-white/30 hover:text-white whitespace-nowrap shrink-0 cursor-pointer'
          : userEnabled
            ? 'inline-flex h-8 items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-2.5 text-[11px] sm:text-xs font-bold text-sky-900 transition-colors hover:bg-sky-100 whitespace-nowrap shrink-0 cursor-pointer'
            : 'inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-100 px-2.5 text-[11px] sm:text-xs font-bold text-slate-600 transition-colors hover:bg-slate-200 whitespace-nowrap shrink-0 cursor-pointer'
      }
    >
      <span aria-hidden="true">🔤</span>
      <span>{compact ? 'Übersetzen:' : 'Markieren & Übersetzen:'}</span>
      <span
        className={
          userEnabled
            ? 'rounded px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide bg-emerald-500 text-white'
            : isDark
              ? 'rounded px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide bg-slate-600 text-slate-200'
              : 'rounded px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide bg-slate-300 text-slate-700'
        }
      >
        {userEnabled ? 'AN' : 'AUS'}
      </span>
    </button>
  );
}
