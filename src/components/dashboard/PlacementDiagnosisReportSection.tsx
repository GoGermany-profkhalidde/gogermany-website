import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  FileDown,
  Target,
} from 'lucide-react';
import type {
  PlacementDiagnosisReport,
  PlacementSelfStudyTarget,
} from '../../utils/placementTestA1B2Logic';

interface PlacementDiagnosisReportSectionProps {
  diagnosis: PlacementDiagnosisReport;
  onOpenSelfStudyModule: (target: PlacementSelfStudyTarget) => void;
  onSaveResultPdf: () => void;
}

export function PlacementDiagnosisReportSection({
  diagnosis,
  onOpenSelfStudyModule,
  onSaveResultPdf,
}: PlacementDiagnosisReportSectionProps) {
  const hasClusters = diagnosis.clusters.length > 0;

  return (
    <section
      data-testid="placement-diagnosis-report"
      aria-label="Diagnosebericht: Wo hängt es?"
      className="rounded-2xl border border-[#F87171]/40 bg-[#1E293B]/95 p-5 sm:p-7 shadow-[0_14px_36px_rgba(0,0,0,0.38)] space-y-5"
    >
      {/* Kopfzeile mit Titel DE/AR + Button "Ergebnis als PDF speichern" */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-white/10 pb-4">
        <div className="flex items-start gap-3.5 min-w-0">
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#F87171]/40 bg-[#EF4444]/15 text-[#FCA5A5]">
            <Target className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="space-y-1 min-w-0">
            <h3 className="font-display text-lg sm:text-xl font-black tracking-tight text-white">
              Diagnosebericht (Wo hängt es?)
            </h3>
            <p
              dir="rtl"
              lang="ar"
              className="text-xs sm:text-sm font-bold text-[#FBBF24] text-left"
            >
              تقرير التشخيص التفصيلي (أين تكمن الصعوبات؟)
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pt-0.5">
              {hasClusters ? (
                <>
                  Automatische Auswertung deiner{' '}
                  <strong className="text-[#FCA5A5] tabular-nums">
                    {diagnosis.totalWrongCount}{' '}
                    {diagnosis.totalWrongCount === 1
                      ? 'falsch beantworteten Frage'
                      : 'falsch beantworteten Fragen'}
                  </strong>{' '}
                  in{' '}
                  <strong className="text-white tabular-nums">
                    {diagnosis.clusters.length}{' '}
                    {diagnosis.clusters.length === 1
                      ? 'Themenbereich'
                      : 'Themenbereichen'}
                  </strong>{' '}
                  — sortiert nach Priorität.
                </>
              ) : diagnosis.answeredCount === 0 ? (
                'Kreuze mindestens eine Frage an und werte erneut aus, damit deine Grammatik- und Wortschatz-Schwachstellen automatisch erkannt werden.'
              ) : (
                `Hervorragend! In deinen ${diagnosis.answeredCount} beantworteten Fragen wurden keine Fehler erkannt.`
              )}
            </p>
          </div>
        </div>

        <button
          type="button"
          data-testid="diagnosis-save-pdf-btn"
          onClick={onSaveResultPdf}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#FBBF24]/60 bg-[#0F172A] hover:bg-[#FBBF24] text-[#FBBF24] hover:text-[#0B1120] px-4 py-2.5 text-xs sm:text-sm font-extrabold transition-colors cursor-pointer shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
        >
          <FileDown className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Ergebnis als PDF speichern</span>
        </button>
      </div>

      {/* Cluster-Liste oder Leer-/Perfekt-Zustand */}
      {hasClusters ? (
        <div
          data-testid="diagnosis-cluster-list"
          className="space-y-3.5"
        >
          {diagnosis.clusters.map((cluster, idx) => (
            <article
              key={cluster.clusterId}
              data-testid={`diagnosis-cluster-${cluster.clusterId}`}
              className="rounded-xl border border-white/12 bg-[#0F172A]/88 p-4 sm:p-5 space-y-3.5"
            >
              {/* Cluster-Kopf: Name DE/AR + Fehleranzahl + Fragenummern */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2.5">
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-display text-xs font-black text-[#FBBF24] tabular-nums">
                      0{idx + 1}
                    </span>
                    <h4 className="font-display text-base sm:text-lg font-extrabold text-white leading-snug">
                      {cluster.titleDe}
                    </h4>
                  </div>
                  <p
                    dir="rtl"
                    lang="ar"
                    className="text-xs sm:text-sm font-bold text-[#FBBF24] text-left"
                  >
                    {cluster.titleAr}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-right shrink-0 tabular-nums">
                  <span
                    data-testid={`diagnosis-error-count-${cluster.clusterId}`}
                    className="inline-flex items-center gap-1 font-extrabold text-[#FCA5A5]"
                  >
                    <AlertTriangle
                      className="h-3.5 w-3.5 shrink-0 text-[#F87171]"
                      aria-hidden="true"
                    />
                    <span>
                      {cluster.errorCount} Fehler
                    </span>
                  </span>
                  <span aria-hidden="true" className="text-slate-600">
                    ·
                  </span>
                  <span
                    data-testid={`diagnosis-questions-${cluster.clusterId}`}
                    className="font-bold text-slate-200"
                  >
                    Fragen:{' '}
                    {cluster.questionNumbers.map((num) => `#${num}`).join(', ')}
                  </span>
                  <span aria-hidden="true" className="text-slate-600">
                    ·
                  </span>
                  <span className="font-semibold text-slate-400">
                    Stufen: {cluster.affectedLevels.join(', ')}
                  </span>
                </div>
              </div>

              {/* Zweisprachige Erklärung DE + AR */}
              <div className="rounded-lg border border-white/8 bg-[#1E293B]/65 p-3.5 space-y-2.5">
                <p className="text-xs sm:text-sm leading-relaxed text-slate-100">
                  {cluster.explanationDe}
                </p>
                <p
                  dir="rtl"
                  lang="ar"
                  className="border-t border-white/10 pt-2.5 text-xs sm:text-sm leading-relaxed font-semibold text-[#FBBF24]/95 text-right"
                >
                  {cluster.explanationAr}
                </p>
              </div>

              {/* Direkter Button zum passenden Modul unter "Deutsch selber lernen" */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-0.5">
                <button
                  type="button"
                  data-testid={`diagnosis-module-btn-${cluster.clusterId}`}
                  onClick={() => onOpenSelfStudyModule(cluster.selfStudyTarget)}
                  className="inline-flex min-h-[42px] items-center justify-center sm:justify-start gap-2 rounded-xl border border-emerald-400/45 bg-emerald-500/15 hover:bg-emerald-500/25 px-4 py-2 text-xs sm:text-sm font-extrabold text-emerald-100 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  <BookOpen
                    className="h-4 w-4 shrink-0 text-emerald-300"
                    aria-hidden="true"
                  />
                  <span>{cluster.moduleLabelDe}</span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-emerald-300"
                    aria-hidden="true"
                  />
                </button>

                <p
                  dir="rtl"
                  lang="ar"
                  className="text-xs font-bold text-emerald-300 sm:text-right"
                >
                  {cluster.moduleLabelAr}
                </p>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div
          data-testid="diagnosis-empty-state"
          className="rounded-xl border border-emerald-400/35 bg-[#0F172A]/85 p-4 sm:p-5 space-y-3"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="space-y-1.5 flex-1">
              <p className="text-sm font-bold text-white">
                {diagnosis.answeredCount === 0
                  ? 'Noch keine Fehler-Diagnose möglich'
                  : 'Keine Schwachstellen in deinen beantworteten Fragen!'}
              </p>
              <p
                dir="rtl"
                lang="ar"
                className="text-xs sm:text-sm font-semibold text-[#FBBF24] text-right"
              >
                {diagnosis.answeredCount === 0
                  ? 'اختر إجاباتك في الأسئلة أولاً ثم اضغط على «تقييم الاختبار» لعرض تقرير التشخيص.'
                  : 'ممتاز! لم تُسجّل أي أخطاء في الأسئلة التي أجبت عليها. يمكنك التدرب أكثر في قسم «تعلم الألمانية ذاتياً».'}
              </p>
            </div>
          </div>

          <button
            type="button"
            data-testid="diagnosis-open-self-study-fallback-btn"
            onClick={() => onOpenSelfStudyModule('self-study')}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-emerald-400/45 bg-emerald-500/15 hover:bg-emerald-500/25 px-4 py-2 text-xs sm:text-sm font-extrabold text-emerald-100 transition-colors cursor-pointer"
          >
            <BookOpen className="h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
            <span>Zu den Modulen „Deutsch selber lernen“</span>
            <ArrowRight className="h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}
