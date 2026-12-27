import { ArrowRight, Award, Sparkles } from 'lucide-react';
import { B1_TELC_SPEZIAL_TARGET_TOTAL } from '../../data/b1TelcSpezialCatalog';
import { PUBLIC_ROUTE_PATHS } from '../../utils/publicRouteLogic';
import { DirectShareLinkButton } from '../common/DirectShareLinkButton';

export interface B1TelcSpezialCardProps {
  onOpen: () => void;
  variant?: 'prominent' | 'compact';
  testId?: string;
}

export function B1TelcSpezialCard({
  onOpen,
  variant = 'prominent',
  testId = 'b1-telc-spezial-card',
}: B1TelcSpezialCardProps) {
  const targetSets = B1_TELC_SPEZIAL_TARGET_TOTAL;

  if (variant === 'compact') {
    return (
      <div className="group relative w-full overflow-hidden rounded-2xl border-2 border-[#FBBF24]/75 bg-gradient-to-r from-[#0B1426] via-[#0F1B33] to-[#162647] text-left text-white shadow-[0_8px_24px_rgba(11,20,38,0.22)] hover:border-[#FBBF24] hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(11,20,38,0.32)] transition-all duration-150">
        <button
          type="button"
          data-testid={testId}
          onClick={onOpen}
          className="w-full p-4 sm:p-5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FBBF24]"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
            <div className="flex items-start gap-3.5 min-w-0">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#FBBF24]/50 bg-[#FBBF24]/15 text-[#FBBF24]">
                <Award className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0 space-y-0.5">
                <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                  <h2 className="font-display text-lg sm:text-xl font-black tracking-tight text-white">
                    ⭐ B1 telc Spezial
                  </h2>
                  <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#FBBF24]">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Teil 1–4 · {targetSets} Prüfungssets</span>
                  </span>
                </div>
                <p dir="rtl" className="text-sm font-bold text-[#FDE68A] text-left">
                  تحضير خاص لامتحان telc B1 · الأجزاء 1–4 كاملة مع التصحيح الفوري والصوت
                </p>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Lesen Teil 1–3 · Sprachbausteine Teil 1–2 · Hören Teil 1–3 · Set 1 frei testbar
                </p>
              </div>
            </div>

            <span className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#FBBF24] px-4 py-2.5 text-xs sm:text-sm font-black text-[#0B1426] group-hover:bg-amber-300 transition-colors whitespace-nowrap self-start sm:self-center">
              <span>B1 telc Spezial starten</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </div>
        </button>
        <div className="px-4 sm:px-5 py-2.5 border-t border-white/10 bg-[#0B1426]/45 flex items-center justify-end">
          <DirectShareLinkButton
            path={PUBLIC_ROUTE_PATHS.telcB1Spezial}
            shareTitle="GoGermany · B1 telc Spezial"
            variant="dark"
            size="xs"
            showShareButton
            testId={`${testId}-copy-link`}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="group relative w-full overflow-hidden rounded-2xl border-2 border-[#FBBF24]/80 bg-gradient-to-br from-[#0B1426] via-[#0F1B33] to-[#162647] text-left text-white shadow-[0_12px_30px_rgba(11,20,38,0.28)] hover:border-[#FBBF24] hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(11,20,38,0.38)] transition-all duration-150">
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#FBBF24] via-amber-300 to-[#F59E0B]"
      />

      <button
        type="button"
        data-testid={testId}
        onClick={onOpen}
        className="w-full p-5 sm:p-6 pb-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FBBF24]"
      >
        <div className="flex items-start justify-between gap-4 pt-1">
          <div className="flex items-start gap-4 min-w-0">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#FBBF24]/45 bg-[#FBBF24]/15 text-[#FBBF24]">
              <Award className="h-6 w-6" aria-hidden="true" />
            </span>

            <div className="space-y-1.5 min-w-0">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <span className="font-display text-xl sm:text-2xl font-black tracking-tight text-white">
                  ⭐ B1 telc Spezial
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#FBBF24]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Teil 1–4 · {targetSets} Prüfungssets</span>
                </span>
              </div>
              <p
                dir="rtl"
                className="text-sm sm:text-base font-bold text-[#FDE68A] leading-snug text-left"
              >
                تحضير خاص لامتحان telc B1 · الأجزاء 1–4 كاملة مع التصحيح الفوري والصوت
              </p>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Offizielles telc-B1-Format im Split-Screen mit Absatznummern [1], [2], [3],
                Wort-Markieren, Timer, grüner Auswertung, Zufalls-Set &amp; deutschem Hörverstehen-Audio.
              </p>
            </div>
          </div>

          <span
            aria-hidden="true"
            className="hidden sm:inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FBBF24] text-[#0B1426] group-hover:bg-amber-300 transition-colors"
          >
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>

        <p className="mt-3 text-xs font-semibold text-slate-300">
          Lesen Teil 1 (24) · Lesen Teil 2 (23) · Lesen Teil 3 (21) · Sprechen Teil 2 (62) · Sprechen Teil 3 (55) · Set 1 frei testbar
        </p>
      </button>

      <div className="px-5 sm:px-6 py-3 border-t border-white/10 bg-[#0B1426]/45 flex flex-wrap items-center justify-between gap-2 text-xs">
        <DirectShareLinkButton
          path={PUBLIC_ROUTE_PATHS.telcB1Spezial}
          shareTitle="GoGermany · B1 telc Spezial"
          variant="dark"
          size="xs"
          showShareButton
          testId={`${testId}-copy-link`}
        />
        <button
          type="button"
          onClick={onOpen}
          className="inline-flex items-center gap-1.5 font-extrabold text-[#FBBF24] hover:text-white transition-colors whitespace-nowrap cursor-pointer"
        >
          <span>B1 telc Spezial starten</span>
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </button>
      </div>
    </div>
  );
}
