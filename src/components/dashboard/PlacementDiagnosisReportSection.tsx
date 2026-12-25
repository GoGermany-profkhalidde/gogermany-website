import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FileDown,
  Info,
  Target,
} from 'lucide-react';
import { useState } from 'react';
import type {
  PlacementDiagnosisClusterItem,
  PlacementDiagnosisMode,
  PlacementDiagnosisReport,
  PlacementSelfStudyTarget,
} from '../../utils/placementTestA1B2Logic';

interface PlacementDiagnosisReportSectionProps {
  diagnosis: PlacementDiagnosisReport | null;
  errorMessage?: string | null;
  onOpenSelfStudyModule: (target: PlacementSelfStudyTarget) => void;
  onSaveResultPdf: () => void;
}

function DiagnosisClusterCard({
  cluster,
  rank,
  mode,
  onOpenSelfStudyModule,
}: {
  cluster: PlacementDiagnosisClusterItem;
  rank: number;
  mode: PlacementDiagnosisMode;
  onOpenSelfStudyModule: (target: PlacementSelfStudyTarget) => void;
}) {
  const countLabel =
    mode === 'skipped'
      ? `${cluster.errorCount} offen / übersprungen`
      : `${cluster.errorCount} Fehler`;

  return (
    <article
      data-testid={`diagnosis-cluster-${cluster.clusterId}`}
      className="rounded-xl border border-white/12 bg-[#0F172A]/88 p-4 sm:p-5 space-y-3.5"
    >
      {/* Cluster-Kopf: Rang, Name DE/AR + Fehler-/Offen-Anzahl */}
      <div className="space-y-1.5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="space-y-0.5 min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="font-display text-xs font-black text-[#FBBF24] tabular-nums">
                {String(rank).padStart(2, '0')}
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

          <span
            data-testid={`diagnosis-error-count-${cluster.clusterId}`}
            className="inline-flex items-center gap-1 text-xs font-extrabold text-[#FCA5A5] shrink-0 tabular-nums pt-0.5"
          >
            <AlertTriangle
              className="h-3.5 w-3.5 shrink-0 text-[#F87171]"
              aria-hidden="true"
            />
            <span>{countLabel}</span>
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs tabular-nums">
          <span
            data-testid={`diagnosis-questions-${cluster.clusterId}`}
            className="font-bold text-slate-200"
          >
            Fragen: {cluster.questionNumbers.map((num) => `#${num}`).join(', ')}
          </span>
          <span aria-hidden="true" className="text-slate-600">
            ·
          </span>
          <span className="font-semibold text-slate-400">
            Stufen: {cluster.affectedLevels.join(', ')}
          </span>
        </div>
      </div>

      {/* Zweisprachiger Lern-Tipp (tipDe + tipAr) */}
      <div className="rounded-lg border border-white/8 bg-[#1E293B]/65 p-3.5 space-y-2.5">
        <p className="text-xs sm:text-sm leading-relaxed text-slate-100">
          <strong className="text-[#FBBF24]">Tipp:</strong> {cluster.tipDe}
        </p>
        <p
          dir="rtl"
          lang="ar"
          className="border-t border-white/10 pt-2.5 text-xs sm:text-sm leading-relaxed font-semibold text-[#FBBF24]/95 text-right"
        >
          {cluster.tipAr}
        </p>
      </div>

      {/* Direkter Button zum passenden Modul unter "Deutsch selber lernen" */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-0.5">
        <button
          type="button"
          data-testid={`diagnosis-module-btn-${cluster.clusterId}`}
          onClick={() => onOpenSelfStudyModule(cluster.selfStudyTarget)}
          className="inline-flex min-h-[42px] items-center justify-center sm:justify-start gap-2 rounded-xl border border-emerald-400/45 bg-emerald-500/15 hover:bg-emerald-500/25 px-4 py-2 text-xs sm:text-sm font-extrabold text-emerald-100 transition-colors cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
        >
          <BookOpen
            className="h-4 w-4 shrink-0 text-emerald-300"
            aria-hidden="true"
          />
          <span>{cluster.recommendedModule}</span>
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
  );
}

export function PlacementDiagnosisReportSection({
  diagnosis,
  errorMessage,
  onOpenSelfStudyModule,
  onSaveResultPdf,
}: PlacementDiagnosisReportSectionProps) {
  const [showRemainingClusters, setShowRemainingClusters] = useState(false);

  // Fehler-/Fallback-Anzeige: Niemals `null` zurückgeben!
  if (errorMessage || !diagnosis) {
    return (
      <section
        id="placement-diagnosis-section"
        data-testid="placement-diagnosis-report"
        aria-label="Diagnosebericht: Fallback-Hinweis"
        className="scroll-mt-40 rounded-2xl border border-[#FBBF24]/55 bg-[#1E293B]/95 p-5 sm:p-7 shadow-[0_14px_36px_rgba(0,0,0,0.38)] space-y-4"
      >
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-white/10 pb-4">
          <div className="flex items-start gap-3.5 min-w-0">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#FBBF24]/45 bg-[#FBBF24]/15 text-[#FBBF24]">
              <Info className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="space-y-1 min-w-0">
              <h3 className="font-display text-lg sm:text-xl font-black tracking-tight text-white">
                Diagnosebericht (Wo hängt es?) · Allgemein
              </h3>
              <p
                dir="rtl"
                lang="ar"
                className="text-xs sm:text-sm font-bold text-[#FBBF24] text-left"
              >
                تقرير التشخيص التفصيلي · تنبيه عام
              </p>
            </div>
          </div>

          <button
            type="button"
            data-testid="diagnosis-save-pdf-btn"
            onClick={onSaveResultPdf}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#FBBF24]/60 bg-[#0F172A] hover:bg-[#FBBF24] text-[#FBBF24] hover:text-[#0B1120] px-4 py-2.5 text-xs sm:text-sm font-extrabold transition-colors cursor-pointer shrink-0 whitespace-nowrap"
          >
            <FileDown className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Ergebnis als PDF speichern</span>
          </button>
        </div>

        <div
          data-testid="diagnosis-error-fallback"
          className="rounded-xl border border-[#FBBF24]/40 bg-[#0F172A]/90 p-4 space-y-2.5"
        >
          <p className="text-sm font-bold text-white">
            Die automatische Themen-Auswertung konnte gerade nicht vollständig geladen werden. Nutze bitte die Stufen-Übersicht oben und übe direkt im Bereich „Deutsch selber lernen“.
          </p>
          <p
            dir="rtl"
            lang="ar"
            className="border-t border-white/10 pt-2.5 text-xs sm:text-sm font-semibold text-[#FBBF24] text-right"
          >
            تعذّر تحميل التحليل التفصيلي للمواضيع مؤقتاً. يمكنك الاعتماد على نتائج المستويات أعلاه والتدرب مباشرة في قسم «تعلم الألمانية ذاتياً».
          </p>
          {errorMessage && (
            <p className="text-xs font-mono text-amber-200/80 pt-1">
              Hinweis: {errorMessage}
            </p>
          )}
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
      </section>
    );
  }

  const topClusters = diagnosis.topClusters;
  const remainingClusters = diagnosis.allClusters.slice(topClusters.length);
  const hasClusters = topClusters.length > 0;

  return (
    <section
      id="placement-diagnosis-section"
      data-testid="placement-diagnosis-report"
      data-diagnosis-mode={diagnosis.mode}
      aria-label="Diagnosebericht: Top-3-Schwachstellen"
      className="scroll-mt-40 rounded-2xl border border-[#F87171]/45 bg-[#1E293B]/95 p-5 sm:p-7 shadow-[0_14px_36px_rgba(0,0,0,0.38)] space-y-5"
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
              {hasClusters
                ? ` · Top-${Math.min(3, topClusters.length)} ${
                    diagnosis.mode === 'skipped'
                      ? 'Übungsbereiche'
                      : 'Schwachstellen'
                  }`
                : ''}
            </h3>
            <p
              dir="rtl"
              lang="ar"
              className="text-xs sm:text-sm font-bold text-[#FBBF24] text-left"
            >
              تقرير التشخيص التفصيلي (أين تكمن الصعوبات؟) · أبرز نقاط الضعف
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pt-0.5">
              {diagnosis.mode === 'wrong' ? (
                <>
                  Automatische Auswertung deiner{' '}
                  <strong className="text-[#FCA5A5] tabular-nums">
                    {diagnosis.totalWrongCount}{' '}
                    {diagnosis.totalWrongCount === 1
                      ? 'falsch beantworteten Frage'
                      : 'falsch beantworteten Fragen'}
                  </strong>
                  : Hier sind deine{' '}
                  <strong className="text-white tabular-nums">
                    Top-{topClusters.length}{' '}
                    {topClusters.length === 1
                      ? 'Schwachstelle'
                      : 'Schwachstellen'}
                  </strong>{' '}
                  mit DE/AR-Tipp und direktem Link unter „Deutsch selber lernen“.
                  {diagnosis.skippedCount > 0 && (
                    <span className="block text-xs text-slate-400 mt-1">
                      Hinweis: Zusätzlich wurden {diagnosis.skippedCount}{' '}
                      {diagnosis.skippedCount === 1 ? 'Frage' : 'Fragen'}{' '}
                      übersprungen (offen).
                    </span>
                  )}
                </>
              ) : diagnosis.mode === 'skipped' ? (
                <>
                  Du hast{' '}
                  <strong className="text-[#FBBF24] tabular-nums">
                    {diagnosis.skippedCount}{' '}
                    {diagnosis.skippedCount === 1 ? 'Frage' : 'Fragen'}
                  </strong>{' '}
                  übersprungen (keine falschen Antworten bei den angekreuzten
                  Aufgaben). Hier sind die{' '}
                  <strong className="text-white tabular-nums">
                    Top-{topClusters.length} offenen Themenbereiche
                  </strong>{' '}
                  zum gezielten Nachholen:
                </>
              ) : (
                `Hervorragend! Alle ${diagnosis.answeredCount} Fragen wurden fehlerfrei beantwortet — keine Schwachstellen erkannt.`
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

      {/* Top-3-Schwachstellen + optional weitere Cluster */}
      {hasClusters ? (
        <div className="space-y-3.5">
          <div
            data-testid="diagnosis-top3-cluster-list"
            className="space-y-3.5"
          >
            {topClusters.map((cluster, idx) => (
              <DiagnosisClusterCard
                key={cluster.clusterId}
                cluster={cluster}
                rank={idx + 1}
                mode={diagnosis.mode}
                onOpenSelfStudyModule={onOpenSelfStudyModule}
              />
            ))}
          </div>

          {remainingClusters.length > 0 && (
            <div className="pt-1 space-y-3">
              <button
                type="button"
                data-testid="diagnosis-toggle-more-clusters-btn"
                aria-expanded={showRemainingClusters}
                onClick={() => setShowRemainingClusters((prev) => !prev)}
                className="flex w-full items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0F172A]/80 hover:border-[#FBBF24]/45 px-4 py-3 text-left text-xs sm:text-sm font-extrabold text-slate-200 transition-colors cursor-pointer"
              >
                <span>
                  {showRemainingClusters
                    ? 'Weitere Themenbereiche ausblenden'
                    : `Weitere ${remainingClusters.length} betroffene Themenbereiche anzeigen`}
                  <span className="ml-2 text-[#FBBF24] font-bold">
                    · عرض بقية المواضيع ({remainingClusters.length})
                  </span>
                </span>
                {showRemainingClusters ? (
                  <ChevronUp className="h-4 w-4 text-[#FBBF24] shrink-0" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-[#FBBF24] shrink-0" aria-hidden="true" />
                )}
              </button>

              {showRemainingClusters && (
                <div
                  data-testid="diagnosis-more-clusters-list"
                  className="space-y-3"
                >
                  {remainingClusters.map((cluster, idx) => (
                    <DiagnosisClusterCard
                      key={cluster.clusterId}
                      cluster={cluster}
                      rank={topClusters.length + idx + 1}
                      mode={diagnosis.mode}
                      onOpenSelfStudyModule={onOpenSelfStudyModule}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      ) : (
        <div
          data-testid="diagnosis-perfect-state"
          className="rounded-xl border border-emerald-400/35 bg-[#0F172A]/85 p-4 sm:p-5 space-y-3"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="space-y-1.5 flex-1">
              <p className="text-sm font-bold text-white">
                Perfekt! Keine Schwachstellen in allen {diagnosis.answeredCount}{' '}
                Fragen erkannt.
              </p>
              <p
                dir="rtl"
                lang="ar"
                className="text-xs sm:text-sm font-semibold text-[#FBBF24] text-right"
              >
                ممتاز جداً! لم تُسجّل أي أخطاء في جميع الأسئلة. يمكنك الانتقال
                مباشرة إلى تدريبات B2 و C1 في قسم «تعلم الألمانية ذاتياً».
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
