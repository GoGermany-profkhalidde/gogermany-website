import { CheckCircle2, Clock, ExternalLink, Info, ShieldCheck, Trophy } from 'lucide-react';
import { OESD_OFFICIAL_EXAM_INFO } from '../../utils/unifiedLearningStructureLogic';

interface OesdOfficialInfoTabViewProps {
  level: 'B1' | 'B2';
  onGoToLernstoff?: () => void;
  onGoToModelltests?: () => void;
}

export function OesdOfficialInfoTabView({
  level,
  onGoToLernstoff,
  onGoToModelltests,
}: OesdOfficialInfoTabViewProps) {
  const info = OESD_OFFICIAL_EXAM_INFO[level];

  return (
    <div
      data-testid={`oesd-${level.toLowerCase()}-official-info-view`}
      className="space-y-5"
    >
      {/* Header Summary Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 rounded-md bg-[#0F2B5B] px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#FDE68A]">
              <Info className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Offizielle Prüfungsinformationen · ÖSD {level}</span>
            </span>
            <h3 className="text-lg sm:text-xl font-extrabold text-[#0F2B5B] pt-1">
              {info.examTitleDe}
            </h3>
            <p dir="rtl" lang="ar" className="text-xs sm:text-sm font-bold text-[#9A6F00] text-left">
              {info.examTitleAr}
            </p>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
          {info.structureSummaryDe}
        </p>

        {/* 3 Clear KPI Facts */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 space-y-1">
            <p className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
              <Clock className="h-3.5 w-3.5 text-[#0F2B5B]" aria-hidden="true" />
              <span>Prüfungszeit</span>
            </p>
            <p className="text-xs sm:text-sm font-extrabold text-[#0F2B5B]">
              {info.totalDurationDe}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 space-y-1">
            <p className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
              <Trophy className="h-3.5 w-3.5 text-[#9A6F00]" aria-hidden="true" />
              <span>Punktewertung</span>
            </p>
            <p className="text-xs sm:text-sm font-extrabold text-[#0F2B5B]">
              {info.totalPointsDe}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 space-y-1">
            <p className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
              <span>Bestehensgrenze</span>
            </p>
            <p className="text-xs sm:text-sm font-bold text-slate-700 leading-snug">
              {info.passingSummaryDe}
            </p>
          </div>
        </div>
      </div>

      {/* Official Module Breakdown Table */}
      <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
        <div className="px-5 py-3.5 bg-[#F8FAFC] border-b border-slate-200">
          <h4 className="text-sm font-extrabold text-[#0F2B5B]">
            Prüfungsteile im Überblick (Zeit, Punkte &amp; Aufgaben)
          </h4>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500">
                <th className="py-3 px-4 font-extrabold">Prüfungsteil</th>
                <th className="py-3 px-4 font-extrabold whitespace-nowrap">Zeit</th>
                <th className="py-3 px-4 font-extrabold whitespace-nowrap">Punkte</th>
                <th className="py-3 px-4 font-extrabold whitespace-nowrap">Bestehen</th>
                <th className="py-3 px-4 font-extrabold">Aufbau &amp; Aufgaben</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {info.modules.map((row) => (
                <tr key={row.moduleNameDe} className="hover:bg-[#F8FAFC]/80">
                  <td className="py-3 px-4 font-extrabold text-[#0F2B5B] whitespace-nowrap">
                    {row.moduleNameDe}
                  </td>
                  <td className="py-3 px-4 font-semibold text-slate-700 whitespace-nowrap tabular-nums">
                    {row.durationDe}
                  </td>
                  <td className="py-3 px-4 font-semibold text-slate-700 whitespace-nowrap tabular-nums">
                    {row.maxPointsDe}
                  </td>
                  <td className="py-3 px-4 font-bold text-emerald-700 whitespace-nowrap tabular-nums">
                    {row.passingScoreDe}
                  </td>
                  <td className="py-3 px-4 text-slate-600 leading-relaxed">
                    {row.tasksSummaryDe}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Important Rules & Hints */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-3">
        <h4 className="text-sm font-extrabold text-[#0F2B5B]">
          Wichtige Hinweise für den Prüfungstag
        </h4>
        <ul className="space-y-2">
          {info.keyRulesDe.map((rule) => (
            <li key={rule} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
              <CheckCircle2 className="h-4 w-4 text-[#D4AF37] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{rule}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Separation Notice (Official Info vs. Übungs-PDFs) + Official External Links */}
      <div className="rounded-2xl border border-amber-200/90 bg-amber-50/70 p-4 sm:p-5 space-y-3">
        <p className="text-xs sm:text-sm font-semibold text-[#78350F] leading-relaxed">
          {info.pdfSeparationNoteDe}
        </p>

        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          {info.officialLinks.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[#0F2B5B]/25 bg-white hover:border-[#0F2B5B] px-3.5 py-2 text-xs font-extrabold text-[#0F2B5B] transition-colors"
            >
              <span>{link.labelDe}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ))}

          {onGoToLernstoff && (
            <button
              type="button"
              onClick={onGoToLernstoff}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F2B5B] hover:bg-[#163A75] px-3.5 py-2 text-xs font-extrabold text-white transition-colors cursor-pointer"
            >
              <span>Zum SW-Druck im Lernstoff →</span>
            </button>
          )}
          {onGoToModelltests && (
            <button
              type="button"
              onClick={onGoToModelltests}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#EAB308] hover:bg-[#D4AF37] px-3.5 py-2 text-xs font-extrabold text-[#0F2B5B] transition-colors cursor-pointer"
            >
              <span>Zu den Modelltests &amp; Lösungsblättern →</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
