import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FileDown,
  Info,
  MessageCircle,
  Sparkles,
  UserCheck,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import {
  buildLiveCoursesAdviceWhatsAppHref,
  LIVE_COURSE_PROGRAMS,
  toggleExpandedProgramId,
  type LiveCourseProgramInfo,
} from '../../utils/liveCourseCatalogLogic';

interface LiveCourseProgramAccordionProps {
  selectedCourseId: string;
  onInquireProgram: (program: LiveCourseProgramInfo) => void;
  onDownloadProgramPdf: (program: LiveCourseProgramInfo) => void;
}

export function LiveCourseProgramAccordion({
  selectedCourseId,
  onInquireProgram,
  onDownloadProgramPdf,
}: LiveCourseProgramAccordionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const renderProgramIcon = (program: LiveCourseProgramInfo) => {
    switch (program.number) {
      case 1:
        return <Users className="h-5 w-5" aria-hidden="true" />;
      case 2:
        return <Award className="h-5 w-5" aria-hidden="true" />;
      case 3:
        return <UserCheck className="h-5 w-5" aria-hidden="true" />;
      case 4:
        return <Sparkles className="h-5 w-5" aria-hidden="true" />;
    }
  };

  return (
    <div
      data-testid="live-four-programs-section"
      className="space-y-3.5"
    >
      <div className="flex flex-wrap items-end justify-between gap-2 px-1">
        <div className="space-y-0.5">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#FBBF24]">
            UNSERE 4 LIVE-KURSE · KLICKE FÜR MEHR INFOS
          </p>
          <h3 className="font-display text-lg sm:text-xl font-extrabold text-white">
            Kursformate im Überblick (DE + AR)
          </h3>
          <p
            dir="rtl"
            lang="ar"
            className="text-xs sm:text-sm font-bold text-[#FBBF24] text-left"
          >
            اضغط على أي دورة أو «مزيد من المعلومات» لعرض التفاصيل الكاملة أو تحميل PDF
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-300">
          <Info className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
          <span>Zeiten &amp; Preise: nach Absprache</span>
        </span>
      </div>

      <div className="space-y-3">
        {LIVE_COURSE_PROGRAMS.map((program) => {
          const isExpanded = expandedId === program.id;
          const isSelected = selectedCourseId === program.id;
          const panelId = `program-panel-${program.id}`;

          const accentStyles =
            program.accent === 'red'
              ? {
                  border: isExpanded || isSelected
                    ? 'border-[#F87171]/80 shadow-[0_0_24px_rgba(248,113,113,0.16)]'
                    : 'border-[#F87171]/35 hover:border-[#F87171]/65',
                  iconBox: 'bg-[#EF4444]/15 text-[#FCA5A5] border-[#F87171]/40',
                  badge: 'border-[#F87171]/40 bg-[#EF4444]/15 text-[#FCA5A5]',
                }
              : program.accent === 'emerald'
                ? {
                    border: isExpanded || isSelected
                      ? 'border-emerald-400/80 shadow-[0_0_24px_rgba(52,211,153,0.16)]'
                      : 'border-emerald-400/35 hover:border-emerald-400/65',
                    iconBox: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/40',
                    badge: 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300',
                  }
                : {
                    border: isExpanded || isSelected
                      ? 'border-[#FBBF24] shadow-[0_0_24px_rgba(251,191,36,0.18)]'
                      : 'border-white/14 hover:border-[#FBBF24]/55',
                    iconBox: 'bg-[#FBBF24]/15 text-[#FBBF24] border-[#FBBF24]/40',
                    badge: 'border-[#FBBF24]/40 bg-[#FBBF24]/15 text-[#FBBF24]',
                  };

          return (
            <article
              key={program.id}
              data-testid={`live-program-card-${program.id}`}
              className={`rounded-2xl border ${accentStyles.border} bg-[#1E293B]/95 transition-all overflow-hidden`}
            >
              {/* Kurs-Kopf: Klickbarer Info-Toggle + direkter Info-PDF-Button */}
              <div className="p-4 sm:p-5 flex flex-col gap-3.5">
                <button
                  type="button"
                  data-testid={`program-toggle-${program.id}`}
                  aria-expanded={isExpanded}
                  aria-controls={panelId}
                  onClick={() =>
                    setExpandedId((prev) => toggleExpandedProgramId(prev, program.id))
                  }
                  className="w-full text-left flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3.5 cursor-pointer rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
                >
                  <div className="flex items-start gap-3.5 min-w-0 flex-1">
                    <span
                      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${accentStyles.iconBox}`}
                    >
                      {renderProgramIcon(program)}
                    </span>

                    <div className="space-y-1 min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`inline-flex items-center rounded-lg border px-2 py-0.5 text-[11px] font-black tracking-wide ${accentStyles.badge}`}
                        >
                          {program.number}. {program.badgeDe}
                        </span>
                        {isSelected && (
                          <span className="inline-flex items-center gap-1 rounded-lg border border-emerald-400/40 bg-emerald-500/15 px-2 py-0.5 text-[11px] font-extrabold text-emerald-300">
                            <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                            <span>Im Formular gewählt</span>
                          </span>
                        )}
                      </div>

                      <h4 className="font-display text-base sm:text-lg font-extrabold text-white leading-snug">
                        {program.titleDe}
                      </h4>
                      <p
                        dir="rtl"
                        lang="ar"
                        className="text-xs sm:text-sm font-bold text-[#FBBF24] text-left leading-snug"
                      >
                        {program.titleAr}
                      </p>
                      <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed pt-0.5">
                        {program.shortTeaserDe}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-extrabold transition-colors whitespace-nowrap self-start sm:self-center ${
                      isExpanded
                        ? 'border-[#FBBF24] bg-[#FBBF24] text-[#0B1120]'
                        : 'border-white/15 bg-[#0F172A]/90 text-slate-100 hover:border-[#FBBF24]/60'
                    }`}
                  >
                    <span>{isExpanded ? 'Schließen' : 'Mehr Infos'}</span>
                    {isExpanded ? (
                      <ChevronUp className="h-4 w-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                    )}
                  </span>
                </button>

                {/* Direkte PDF-Aktion auf jeder Kurskarte */}
                <div className="border-t border-white/10 pt-3 flex flex-wrap items-center justify-between gap-2.5">
                  <span className="text-[11px] font-semibold text-slate-400">
                    Zeiten &amp; Preise: <strong className="text-slate-200">nach Absprache</strong>{' '}
                    <span dir="rtl" lang="ar" className="text-[#FBBF24] font-bold">
                      (حسب الاتفاق)
                    </span>
                  </span>

                  <button
                    type="button"
                    data-testid={`program-card-pdf-btn-${program.id}`}
                    aria-label={`Info-PDF herunterladen für ${program.titleDe}`}
                    onClick={() => onDownloadProgramPdf(program)}
                    className="inline-flex min-h-[38px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#0F172A]/90 hover:border-[#FBBF24]/70 hover:bg-[#17253D] px-3.5 py-2 text-xs font-extrabold text-slate-100 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
                  >
                    <FileDown className="h-4 w-4 text-[#FBBF24] shrink-0" aria-hidden="true" />
                    <span>Info-PDF herunterladen</span>
                    <span
                      dir="rtl"
                      lang="ar"
                      className="text-[11px] font-bold text-[#FBBF24] border-l border-white/15 pl-2"
                    >
                      تحميل معلومات الدورة PDF
                    </span>
                  </button>
                </div>
              </div>

              {/* Aufklappbare Info-Box (DE + AR) */}
              {isExpanded && (
                <div
                  id={panelId}
                  role="region"
                  aria-label={`Kursdetails: ${program.titleDe}`}
                  data-testid={`program-info-box-${program.id}`}
                  className="border-t border-white/10 bg-[#0F172A]/75 px-4 py-4 sm:px-5 sm:py-5 space-y-4"
                >
                  {/* 1. Was im Kurs enthalten ist (DE + AR) */}
                  <div className="rounded-xl border border-white/10 bg-[#1E293B]/80 p-3.5 sm:p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h5 className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-white">
                        <BookOpen className="h-4 w-4 text-[#FBBF24] shrink-0" aria-hidden="true" />
                        <span>Was im Kurs enthalten ist</span>
                      </h5>
                      <span
                        dir="rtl"
                        lang="ar"
                        className="text-xs font-bold text-[#FBBF24]"
                      >
                        ماذا تتضمن الدورة
                      </span>
                    </div>

                    <ul className="space-y-2">
                      {program.includedDe.map((itemDe, idx) => (
                        <li
                          key={itemDe}
                          className="rounded-lg border border-white/8 bg-[#0F172A]/75 p-2.5 sm:p-3 space-y-1.5"
                        >
                          <div className="flex items-start gap-2 text-xs sm:text-sm text-slate-100 font-medium leading-relaxed">
                            <CheckCircle2
                              className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{itemDe}</span>
                          </div>
                          {program.includedAr[idx] && (
                            <p
                              dir="rtl"
                              lang="ar"
                              className="text-xs sm:text-[13px] font-semibold text-[#FBBF24] text-right leading-relaxed pr-1"
                            >
                              {program.includedAr[idx]}
                            </p>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* 2. Für wen geeignet? (DE + AR) */}
                  <div className="rounded-xl border border-white/10 bg-[#1E293B]/80 p-3.5 sm:p-4 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h5 className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-white">
                        <Users className="h-4 w-4 text-[#F87171] shrink-0" aria-hidden="true" />
                        <span>Für wen der Kurs geeignet ist</span>
                      </h5>
                      <span
                        dir="rtl"
                        lang="ar"
                        className="text-xs font-bold text-[#FBBF24]"
                      >
                        لمن هذه الدورة؟
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm leading-relaxed text-slate-200 font-medium">
                      {program.suitableForDe}
                    </p>
                    <p
                      dir="rtl"
                      lang="ar"
                      className="border-t border-white/10 pt-2 text-xs sm:text-sm leading-relaxed font-semibold text-[#FBBF24] text-right"
                    >
                      {program.suitableForAr}
                    </p>
                  </div>

                  {/* 3. Zeiten & Preise: nach Absprache (حسب الاتفاق) */}
                  <div
                    data-testid={`program-price-schedule-${program.id}`}
                    className="rounded-xl border border-[#FBBF24]/30 bg-[#1E293B]/90 px-4 py-3 flex flex-wrap items-center justify-between gap-2"
                  >
                    <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold text-slate-200">
                      <Calendar className="h-4 w-4 text-[#FBBF24] shrink-0" aria-hidden="true" />
                      <span>Zeiten &amp; Preise:</span>
                    </span>
                    <span className="font-display text-sm sm:text-base font-extrabold text-emerald-400">
                      {program.scheduleAndPriceDe}{' '}
                      <span dir="rtl" lang="ar" className="text-[#FBBF24]">
                        ({program.scheduleAndPriceAr})
                      </span>
                    </span>
                  </div>

                  {/* 4. Aktions-Buttons darunter (Anfragen, WhatsApp & Info-PDF) */}
                  <div className="space-y-2.5 pt-1">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
                      <button
                        type="button"
                        data-testid={`program-inquire-btn-${program.id}`}
                        onClick={() => onInquireProgram(program)}
                        className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#FBBF24] hover:bg-[#F59E0B] px-4 py-2.5 text-xs sm:text-sm font-black text-[#0B1120] shadow-[0_8px_20px_rgba(251,191,36,0.26)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
                      >
                        <span>Für diesen Kurs anfragen</span>
                        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </button>

                      <a
                        href={buildLiveCoursesAdviceWhatsAppHref(program.titleDe)}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-testid={`program-whatsapp-btn-${program.id}`}
                        className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] px-4 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-[0_8px_20px_rgba(22,163,74,0.24)] transition-colors"
                      >
                        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Direkt per WhatsApp fragen</span>
                      </a>
                    </div>

                    <button
                      type="button"
                      data-testid={`program-info-pdf-btn-${program.id}`}
                      onClick={() => onDownloadProgramPdf(program)}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2.5 rounded-xl border border-[#FBBF24]/40 bg-[#1E293B] hover:border-[#FBBF24] hover:bg-[#24344D] px-4 py-2.5 text-xs sm:text-sm font-extrabold text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
                    >
                      <FileDown className="h-4 w-4 text-[#FBBF24] shrink-0" aria-hidden="true" />
                      <span>Info-PDF herunterladen</span>
                      <span
                        dir="rtl"
                        lang="ar"
                        className="text-xs font-bold text-[#FBBF24] border-l border-white/15 pl-2.5"
                      >
                        تحميل معلومات الدورة PDF
                      </span>
                    </button>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
