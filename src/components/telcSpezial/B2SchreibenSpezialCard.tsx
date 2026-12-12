import { ArrowRight, PenLine, Sparkles } from 'lucide-react';
import { B2_SCHREIBEN_TOTAL } from '../../data/b2SchreibenCatalog';

export interface B2SchreibenSpezialCardProps {
  onOpen: () => void;
  variant?: 'prominent' | 'compact';
  testId?: string;
}

export function B2SchreibenSpezialCard({
  onOpen,
  variant = 'prominent',
  testId = 'b2-schreiben-spezial-card',
}: B2SchreibenSpezialCardProps) {
  if (variant === 'compact') {
    return (
      <button
        type="button"
        data-testid={testId}
        onClick={onOpen}
        className="group relative w-full overflow-hidden rounded-2xl border-2 border-emerald-500/75 bg-gradient-to-r from-[#062822] via-[#0A362E] to-[#0F493E] p-4 sm:p-5 text-left text-white shadow-[0_8px_24px_rgba(6,40,34,0.22)] hover:border-emerald-400 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(6,40,34,0.32)] transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
          <div className="flex items-start gap-3.5 min-w-0">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-400/50 bg-emerald-400/15 text-emerald-300">
              <PenLine className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0 space-y-0.5">
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                <h2 className="font-display text-lg sm:text-xl font-black tracking-tight text-white">
                  ✍️ Schreiben · Schriftlicher Ausdruck ({B2_SCHREIBEN_TOTAL})
                </h2>
                <span className="text-xs font-extrabold text-emerald-300">
                  · B2 Beschwerdebriefe · Split-Screen
                </span>
              </div>
              <p dir="rtl" lang="ar" className="text-sm font-bold text-emerald-200 text-left">
                التعبير الكتابي <bdi dir="ltr">telc B2</bdi> ·{' '}
                <bdi dir="ltr">{B2_SCHREIBEN_TOTAL}</bdi> موضوع شكوى مع تصحيح AI والحل الجاهز
              </p>
              <p className="text-xs text-emerald-100/80 leading-relaxed">
                SITUATION &amp; AUFGABE · Übersetzung · Umlaut-Leiste (ä ö ü ß) · Wortzähler (150–180) · KI-Korrektur &amp; Musterbriefe · Thema 01 frei testbar
              </p>
            </div>
          </div>

          <span className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-emerald-400 px-4 py-2.5 text-xs sm:text-sm font-black text-[#062822] group-hover:bg-emerald-300 transition-colors whitespace-nowrap self-start sm:self-center">
            <span>Jetzt schreiben</span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </button>
    );
  }

  return (
    <button
      type="button"
      data-testid={testId}
      onClick={onOpen}
      className="group relative w-full overflow-hidden rounded-2xl border-2 border-emerald-500/80 bg-gradient-to-br from-[#062822] via-[#0A362E] to-[#0F493E] p-5 sm:p-6 text-left text-white shadow-[0_12px_30px_rgba(6,40,34,0.26)] hover:border-emerald-400 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(6,40,34,0.36)] transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-500"
      />

      <div className="flex items-start justify-between gap-4 pt-1">
        <div className="flex items-start gap-4 min-w-0">
          <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-emerald-400/45 bg-emerald-400/15 text-emerald-300">
            <PenLine className="h-6 w-6" aria-hidden="true" />
          </span>

          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span className="font-display text-xl sm:text-2xl font-black tracking-tight text-white">
                ✍️ Schreiben · Schriftlicher Ausdruck ({B2_SCHREIBEN_TOTAL})
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-300">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>telc B2 · Split-Screen · KI-Korrektur</span>
              </span>
            </div>
            <p
              dir="rtl"
              lang="ar"
              className="text-sm sm:text-base font-bold text-emerald-200 leading-snug text-left"
            >
              التعبير الكتابي <bdi dir="ltr">telc B2</bdi> · جميع موضوعات الشكاوى الـ{' '}
              <bdi dir="ltr">{B2_SCHREIBEN_TOTAL}</bdi> مع الترجمة العربية، شريط الحروف الألمانية، التصحيح الفوري AI والحلول الجاهزة
            </p>
            <p className="text-xs sm:text-sm text-emerald-100/85 leading-relaxed">
              Offizielle telc-B2-Beschwerdebriefe im Split-Screen: links SITUATION &amp; AUFGABE
              mit Übersetzung &amp; 14 Satzbausteinen, rechts Umlaut-Leiste (ä ö ü ß), 30-Min.-Timer,
              Wortzähler (150–180), KI-Korrektur &amp; Musterbrief mit Audio.
            </p>
          </div>
        </div>

        <span
          aria-hidden="true"
          className="hidden sm:inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-400 text-[#062822] group-hover:bg-emerald-300 transition-colors"
        >
          <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>

      <div className="mt-4 pt-3.5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
        <span className="font-semibold text-emerald-100/85">
          Thema 01 („Abenteuer TIKKI TAKKA“) frei testbar · 02–{B2_SCHREIBEN_TOTAL} Vollzugang · Schreibwerkstatt inklusive
        </span>
        <span className="inline-flex items-center gap-1.5 font-extrabold text-emerald-300 group-hover:text-white transition-colors whitespace-nowrap">
          <span>Schreibwerkbank sofort starten</span>
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </button>
  );
}
