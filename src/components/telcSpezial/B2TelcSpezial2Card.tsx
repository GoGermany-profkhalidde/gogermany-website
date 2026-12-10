import { ArrowRight, BookOpenCheck, Sparkles } from 'lucide-react';
import { B2_TELC_SPEZIAL2_ALL_TOPICS } from '../../data/b2TelcSpezial2Data';
import {
  B2_TELC_SPEZIAL2_HOEREN_ALL_TOPICS,
  B2_TELC_SPEZIAL2_HOEREN_COMPLETE_ALL_TOPICS,
  B2_TELC_SPEZIAL2_HOEREN_TEIL2_ALL_TOPICS,
  B2_TELC_SPEZIAL2_HOEREN_TEIL3_ALL_TOPICS,
} from '../../data/b2TelcSpezial2HoerenData';
import { TELC_B2_MUENDLICH_T23_ALL_TOPICS } from '../../data/telcB2MuendlichT23Data';
import { getB2TelcSpezial2Summary } from '../../utils/b2TelcSpezial2Logic';

export interface B2TelcSpezial2CardProps {
  onOpen: () => void;
  variant?: 'prominent' | 'compact';
  testId?: string;
}

export function B2TelcSpezial2Card({
  onOpen,
  variant = 'prominent',
  testId = 'b2-telc-spezial2-card',
}: B2TelcSpezial2CardProps) {
  const summary = getB2TelcSpezial2Summary(B2_TELC_SPEZIAL2_ALL_TOPICS);
  const hoerenCount = B2_TELC_SPEZIAL2_HOEREN_ALL_TOPICS.length;
  const hoeren2Count = B2_TELC_SPEZIAL2_HOEREN_TEIL2_ALL_TOPICS.length;
  const hoeren3Count = B2_TELC_SPEZIAL2_HOEREN_TEIL3_ALL_TOPICS.length;
  const totalHoerenCount = B2_TELC_SPEZIAL2_HOEREN_COMPLETE_ALL_TOPICS.length;
  const muendlichCount = TELC_B2_MUENDLICH_T23_ALL_TOPICS.length;
  const firstTopicTitle = B2_TELC_SPEZIAL2_ALL_TOPICS[0]?.title ?? '01 Batata';
  const lastTopicTitle =
    B2_TELC_SPEZIAL2_ALL_TOPICS[B2_TELC_SPEZIAL2_ALL_TOPICS.length - 1]?.title ??
    firstTopicTitle;
  const batchRange =
    summary.importedBatches.length <= 1
      ? `${summary.importedBatches[0] ?? 1}`
      : `${summary.importedBatches[0]}–${summary.importedBatches[summary.importedBatches.length - 1]}`;
  const isComplete = summary.importedBatches.length >= 6;
  const batchLabel = isComplete ? 'Komplett' : `Teil ${batchRange} von 6`;

  if (variant === 'compact') {
    return (
      <button
        type="button"
        data-testid={testId}
        onClick={onOpen}
        className="group relative w-full overflow-hidden rounded-2xl border-2 border-[#FBBF24]/75 bg-gradient-to-r from-[#0B1426] via-[#0F1B33] to-[#162647] p-4 sm:p-5 text-left text-white shadow-[0_8px_24px_rgba(11,20,38,0.22)] hover:border-[#FBBF24] hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(11,20,38,0.32)] transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
          <div className="flex items-start gap-3.5 min-w-0">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#FBBF24]/50 bg-[#FBBF24]/15 text-[#FBBF24]">
              <BookOpenCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0 space-y-0.5">
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                <h2 className="font-display text-lg sm:text-xl font-black tracking-tight text-white">
                  ⭐ B2 telc Spezial 2
                </h2>
                <span className="text-xs font-extrabold text-[#FBBF24]">
                  · {summary.totalTopics} Lese-/SB + {totalHoerenCount} Hören + {muendlichCount} Mündlich · {batchLabel}
                </span>
              </div>
              <p dir="rtl" className="text-sm font-bold text-[#FDE68A] text-left">
                تحضير خاص 2 لامتحان <bdi dir="ltr">telc B2</bdi> ·{' '}
                <bdi dir="ltr">{summary.totalTopics}</bdi> قراءة وقواعد +{' '}
                <bdi dir="ltr">{totalHoerenCount}</bdi> استماع +{' '}
                <bdi dir="ltr">{muendlichCount}</bdi> موضوع محادثة (الجزء 2 و3)
              </p>
              <p className="text-xs text-slate-300 leading-relaxed">
                Lesen 1–3 &amp; Sprachbausteine 1–2 ({firstTopicTitle} – {lastTopicTitle}) + Hören Teil 1 ({hoerenCount}, inkl. 29 MP3s), Teil 2 ({hoeren2Count}) &amp; Teil 3 ({hoeren3Count}) + Mündlich T2 &amp; T3 ({muendlichCount})
              </p>
            </div>
          </div>

          <span className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#FBBF24] px-4 py-2.5 text-xs sm:text-sm font-black text-[#0B1426] group-hover:bg-amber-300 transition-colors whitespace-nowrap self-start sm:self-center">
            <span>Jetzt öffnen</span>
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
      className="group relative w-full overflow-hidden rounded-2xl border-2 border-[#FBBF24]/80 bg-gradient-to-br from-[#0B1426] via-[#0F1B33] to-[#162647] p-5 sm:p-6 text-left text-white shadow-[0_12px_30px_rgba(11,20,38,0.28)] hover:border-[#FBBF24] hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(11,20,38,0.38)] transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#FBBF24] via-amber-300 to-[#F59E0B]"
      />

      <div className="flex items-start justify-between gap-4 pt-1">
        <div className="flex items-start gap-4 min-w-0">
          <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#FBBF24]/45 bg-[#FBBF24]/15 text-[#FBBF24]">
            <BookOpenCheck className="h-6 w-6" aria-hidden="true" />
          </span>

          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span className="font-display text-xl sm:text-2xl font-black tracking-tight text-white">
                ⭐ B2 telc Spezial 2
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#FBBF24]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {summary.totalTopics} Lese-/SB + {totalHoerenCount} Hören + {muendlichCount} Mündlich · {batchLabel}
                </span>
              </span>
            </div>
            <p
              dir="rtl"
              className="text-sm sm:text-base font-bold text-[#FDE68A] leading-snug text-left"
            >
              تحضير خاص 2 لامتحان <bdi dir="ltr">telc B2</bdi> · القراءة والقواعد ({summary.totalTopics}) + الاستماع ({totalHoerenCount}: الجزء 1–3) + المحادثة ({muendlichCount}: الجزء 2 و3) مع الشرح بالعربية
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Lesen Teil 1–3 &amp; Sprachbausteine 1–2 ({firstTopicTitle} bis {lastTopicTitle}), Hören Teil 1
              (01–{hoerenCount} mit 29 Original-MP3s), Teil 2 (01–{hoeren2Count}) &amp; Teil 3 (01–{hoeren3Count}) sowie Mündlich Teil 2 &amp; Teil 3 (01–{muendlichCount}) inkl. DE/AR-Hilfe.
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

      <div className="mt-4 pt-3.5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
        <span className="font-semibold text-slate-300">
          Lesen &amp; SB ({summary.totalTopics}) · Hören T1 ({hoerenCount}) · T2 ({hoeren2Count}) · T3 ({hoeren3Count}) · Mündlich T2 &amp; T3 ({muendlichCount}) · Thema 01 kostenlos
        </span>
        <span className="inline-flex items-center gap-1.5 font-extrabold text-[#FBBF24] group-hover:text-white transition-colors whitespace-nowrap">
          <span>B2 telc Spezial 2 öffnen</span>
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </button>
  );
}
