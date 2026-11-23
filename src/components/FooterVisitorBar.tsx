import { Eye, FolderLock, Users } from 'lucide-react';
import type { PublicVisitorSummary } from '../types/account';

interface FooterVisitorBarProps {
  variant?: 'dark' | 'light';
  visitorSummary: PublicVisitorSummary;
  isAdmin: boolean;
  onOpenVisitorDetails: () => void;
}

export function FooterVisitorBar({
  variant = 'light',
  visitorSummary,
  isAdmin,
  onOpenVisitorDetails,
}: FooterVisitorBarProps) {
  const isDark = variant === 'dark';

  return (
    <footer
      aria-label="Website-Fußzeile und Besucherzähler"
      className={
        isDark
          ? 'mt-8 border-t border-white/10 bg-[#0B1426]/80 text-slate-300'
          : 'mt-12 border-t border-slate-200 bg-white text-slate-600'
      }
    >
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 pb-24 pt-5 sm:flex-row sm:items-center sm:px-6">
        <div className="text-xs leading-relaxed">
          <p className={isDark ? 'font-semibold text-white' : 'font-semibold text-[#162647]'}>
            GOGERMANY · Deutsch lernen mit Prof. Khalid
          </p>
          <p className={isDark ? 'text-slate-400' : 'text-slate-500'}>
            TELC Prüfungsvorbereitung A1, A2, B1, B2 &amp; C1
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Besucherzähler mit Eye + Users Icons */}
          <div
            data-testid="visitor-counter-widget"
            aria-label="Besucherzähler"
            className={
              isDark
                ? 'inline-flex items-center gap-3 rounded-xl border border-white/15 bg-white/[0.07] px-3.5 py-2 text-xs'
                : 'inline-flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs'
            }
          >
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <span
                className={
                  isDark
                    ? 'inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#C81E1E]/20 text-[#F87171]'
                    : 'inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#C81E1E]/10 text-[#C81E1E]'
                }
              >
                <Eye className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className={isDark ? 'text-slate-300' : 'text-slate-600'}>
                Besucher:
              </span>
              <strong
                data-testid="visitor-total-count"
                className={
                  isDark
                    ? 'font-mono text-sm font-bold text-[#FBBF24] tabular-nums'
                    : 'font-mono text-sm font-bold text-[#162647] tabular-nums'
                }
              >
                {visitorSummary.totalVisits.toLocaleString('de-DE')}
              </strong>
            </span>

            <span
              aria-hidden="true"
              className={isDark ? 'h-4 w-px bg-white/15' : 'h-4 w-px bg-slate-200'}
            />

            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <Users
                className={
                  isDark ? 'h-3.5 w-3.5 text-[#FBBF24]' : 'h-3.5 w-3.5 text-[#162647]'
                }
                aria-hidden="true"
              />
              <span className={isDark ? 'text-slate-300' : 'text-slate-600'}>
                Heute:{' '}
                <strong className={isDark ? 'font-mono text-white' : 'font-mono text-slate-900'}>
                  {visitorSummary.todayVisits}
                </strong>
              </span>
              <span className={isDark ? 'text-slate-500' : 'text-slate-300'} aria-hidden="true">
                ·
              </span>
              <span className={isDark ? 'text-slate-300' : 'text-slate-600'}>
                Eindeutig:{' '}
                <strong className={isDark ? 'font-mono text-white' : 'font-mono text-slate-900'}>
                  {visitorSummary.uniqueVisitors}
                </strong>
              </span>
            </span>
          </div>

          {/* Dozenten-Button ausschließlich für angemeldete Dozenten sichtbar */}
          {isAdmin && (
            <button
              type="button"
              onClick={onOpenVisitorDetails}
              title="Teilnehmer- und Dozentenbereich öffnen"
              className={
                isDark
                  ? 'inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs font-semibold text-white transition-colors hover:border-[#FBBF24] hover:bg-white/15'
                  : 'inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-[#162647] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1F3560]'
              }
            >
              <FolderLock className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
              <span>Dozentenbereich</span>
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}
