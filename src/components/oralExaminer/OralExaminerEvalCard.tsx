import {
  AlertCircle,
  Award,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import type { OralExamEvaluation, OralExamScenario } from '../../types/oralExaminer';
import { ORAL_EXAM_PARTS } from '../../data/oralExaminerScenarios';
import { ExaminerAvatar } from './ExaminerAvatar';
import { OralExaminerStudyAidPanel } from './OralExaminerStudyAidPanel';

interface OralExaminerEvalCardProps {
  evaluation: OralExamEvaluation;
  practicedScenarios?: OralExamScenario[];
  onStartNewExam: () => void;
  onBackToSetup: () => void;
}

export function OralExaminerEvalCard({
  evaluation,
  practicedScenarios = [],
  onStartNewExam,
  onBackToSetup,
}: OralExaminerEvalCardProps) {
  const scenariosWithStudyAid = practicedScenarios.filter(
    (s) => Array.isArray(s.redemittelGroups) && s.redemittelGroups.length > 0
  );
  const partsLabel = evaluation.partsCovered
    .map((p) => ORAL_EXAM_PARTS[evaluation.level][p].shortTitleDe)
    .join(' · ');

  return (
    <section
      data-testid="oral-examiner-evaluation"
      aria-label="telc-Bewertung und zweisprachiges Feedback"
      className="space-y-6"
    >
      {/* Top GoGermany Schwarz-Rot-Gold Result Banner */}
      <div className="rounded-2xl border border-slate-200 bg-[#0F172A] text-white overflow-hidden shadow-md">
        <div className="h-1.5 w-full flex" aria-hidden="true">
          <span className="flex-1 bg-[#0F172A]" />
          <span className="flex-1 bg-[#C81E1E]" />
          <span className="flex-1 bg-[#FBBF24]" />
        </div>

        <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-start gap-4 min-w-0">
            <ExaminerAvatar size="md" />
            <div className="min-w-0 space-y-1">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#FBBF24]">
                telc {evaluation.level} Mündlich · Orientierende Auswertung
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                {evaluation.passedEstimate
                  ? 'Prüfung voraussichtlich bestanden'
                  : 'Guter Ansatz – weiter gezielt trainieren'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-300">
                {partsLabel} · Einschätzung: <strong className="text-white">{evaluation.cefrEstimate}</strong>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 shrink-0 rounded-xl border border-white/12 bg-white/[0.06] px-4 py-3">
            <div className="text-right">
              <div
                data-testid="oral-eval-score"
                className="font-display text-2xl sm:text-3xl font-black text-[#FBBF24] tabular-nums leading-none"
              >
                {evaluation.overallScore} / {evaluation.maxScore}
              </div>
              <div className="mt-1 text-xs font-bold text-slate-300 tabular-nums">
                {evaluation.percentage} % · Bestehensgrenze 60 %
              </div>
            </div>
            <div
              className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${
                evaluation.passedEstimate
                  ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300'
                  : 'border-amber-400/40 bg-amber-500/15 text-amber-300'
              }`}
              aria-hidden="true"
            >
              {evaluation.passedEstimate ? (
                <Award className="h-6 w-6" />
              ) : (
                <TrendingUp className="h-6 w-6" />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 4 Official telc Criteria */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {evaluation.criteria.map((crit) => {
          const pct = crit.maxScore > 0 ? Math.round((crit.score / crit.maxScore) * 100) : 0;
          const barColor =
            pct >= 75
              ? 'bg-emerald-600'
              : pct >= 60
                ? 'bg-[#FBBF24]'
                : 'bg-[#C81E1E]';

          return (
            <div
              key={crit.id}
              data-testid={`oral-criterion-${crit.id}`}
              className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-2.5"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="font-display text-base font-extrabold text-slate-900">
                    {crit.labelDe}
                  </h3>
                  <p className="text-xs font-medium text-slate-500">{crit.subtitleDe}</p>
                </div>
                <div className="text-right shrink-0">
                  <span className="font-display text-base font-black text-slate-900 tabular-nums">
                    {crit.score} / {crit.maxScore}
                  </span>
                  <div className="text-[11px] font-bold text-slate-600">
                    {crit.ratingLabel}
                  </div>
                </div>
              </div>

              <div
                className="h-2 w-full rounded-full bg-slate-100 overflow-hidden"
                role="progressbar"
                aria-valuenow={pct}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${crit.labelDe}: ${pct} Prozent`}
              >
                <div
                  className={`h-full rounded-full transition-all duration-300 ${barColor}`}
                  style={{ width: `${pct}%` }}
                />
              </div>

              <p className="text-sm leading-relaxed text-slate-700">{crit.commentDe}</p>
            </div>
          );
        })}
      </div>

      {/* Concrete Grammar Corrections & B1/B2 Upgrades */}
      {evaluation.corrections.length > 0 && (
        <div
          data-testid="oral-eval-corrections"
          className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs space-y-3.5"
        >
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-[#C81E1E]" aria-hidden="true" />
            <h3 className="font-display text-base font-extrabold text-slate-900">
              Konkrete Grammatik-Korrekturen &amp; bessere {evaluation.level}-Formulierungen
            </h3>
          </div>

          <div className="divide-y divide-slate-100">
            {evaluation.corrections.map((item, idx) => (
              <div key={`${item.original}-${idx}`} className="py-3 first:pt-1 last:pb-0 space-y-1.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                  <div className="rounded-lg bg-rose-50/75 border border-rose-200/70 px-3 py-2 text-slate-800">
                    <span className="block text-[11px] font-extrabold uppercase tracking-wide text-rose-700 mb-0.5">
                      Ihre Formulierung
                    </span>
                    {item.original}
                  </div>
                  <div className="rounded-lg bg-emerald-50/75 border border-emerald-200/70 px-3 py-2 text-slate-900 font-medium">
                    <span className="block text-[11px] font-extrabold uppercase tracking-wide text-emerald-700 mb-0.5">
                      Besser ({evaluation.level})
                    </span>
                    {item.improved}
                  </div>
                </div>
                {item.explanationDe && (
                  <p className="text-xs text-slate-600 leading-relaxed">{item.explanationDe}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Bilingual Summary: German + Arabic (RTL) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs space-y-3">
          <h3 className="font-display text-base font-extrabold text-slate-900">
            Gesamteinschätzung (Deutsch)
          </h3>
          <p className="text-sm leading-relaxed text-slate-700">{evaluation.summaryDe}</p>

          <div className="pt-2 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="space-y-1">
              <p className="font-extrabold text-emerald-800 flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                Stärken
              </p>
              <ul className="space-y-1 text-slate-700 list-disc pl-4">
                {evaluation.strengthsDe.map((s, idx) => (
                  <li key={idx}>{s}</li>
                ))}
              </ul>
            </div>
            <div className="space-y-1">
              <p className="font-extrabold text-[#C81E1E] flex items-center gap-1.5">
                <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                Nächste Schritte
              </p>
              <ul className="space-y-1 text-slate-700 list-disc pl-4">
                {evaluation.nextStepsDe.map((s, idx) => (
                  <li key={idx}>{s}</li>
                ))}
              </ul>
            </div>
          </div>

          <p className="pt-2 border-t border-slate-100 text-[11px] text-slate-500 tabular-nums">
            Erkannter Sprachtext: {evaluation.fluencyStats.candidateTurns} Beiträge ·{' '}
            {evaluation.fluencyStats.totalWords} Wörter (Ø {evaluation.fluencyStats.avgWordsPerTurn}{' '}
            Wörter/Beitrag)
            {evaluation.fluencyStats.connectorsUsed.length > 0
              ? ` · Redemittel: ${evaluation.fluencyStats.connectorsUsed.slice(0, 6).join(', ')}`
              : ''}
          </p>
        </div>

        {/* Arabic RTL Explanation Card */}
        <div
          dir="rtl"
          lang="ar"
          data-testid="oral-eval-arabic-summary"
          className="rounded-xl border border-amber-300/70 bg-amber-50/50 p-5 shadow-xs space-y-3 text-right"
        >
          <p className="text-xs font-extrabold text-[#92400E]">
            التقييم والشرح باللغة العربية · GoGermany
          </p>
          <h3 className="font-display text-base font-extrabold text-slate-900">
            ملخص النتيجة ونصائح للتحسين ({evaluation.level})
          </h3>
          <p className="text-sm sm:text-[15px] leading-relaxed text-slate-800 font-medium">
            {evaluation.summaryAr}
          </p>
          <p className="pt-2 border-t border-amber-200/80 text-xs text-slate-600 leading-relaxed">
            الدرجة التقديرية: {evaluation.overallScore} من {evaluation.maxScore} نقطة (
            {evaluation.percentage}%) — عتبة النجاح التقديرية في امتحان telc الشفوي هي 60%.
          </p>
        </div>
      </div>

      {/* Musterlösung, Gegenargumente & Redemittel (DE / AR) zum geprüften Thema */}
      {scenariosWithStudyAid.length > 0 && (
        <div
          data-testid="oral-eval-model-solutions"
          className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs space-y-3.5"
        >
          <div>
            <h3 className="font-display text-base font-extrabold text-slate-900">
              Musterlösung &amp; Redemittel zum geprüften Thema (DE / AR)
            </h3>
            <p className="text-xs text-slate-500">
              Vergleichen Sie Ihre Antworten direkt mit Prof. Khalids geprüften Redemitteln und
              Gegenargumenten aus dem GoGermany-Katalog.
            </p>
          </div>
          <div className="space-y-3">
            {scenariosWithStudyAid.map((scenario, index) => (
              <OralExaminerStudyAidPanel
                key={scenario.id}
                scenario={scenario}
                defaultOpen={index === 0}
                toggleLabel={`Teil ${scenario.part}: ${scenario.titleDe} — Musterlösung & Redemittel (DE / AR)`}
                testId={`oral-eval-study-aid-${scenario.part}`}
              />
            ))}
          </div>
        </div>
      )}

      {/* Footer Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <button
          type="button"
          onClick={onBackToSetup}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 px-4 py-2.5 text-sm font-bold text-slate-800 transition-colors cursor-pointer whitespace-nowrap"
        >
          <span>Anderes Niveau / Thema wählen</span>
        </button>

        <button
          type="button"
          onClick={onStartNewExam}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#C81E1E] hover:bg-[#A81818] px-5 py-2.5 text-sm font-extrabold text-white shadow-xs transition-colors cursor-pointer whitespace-nowrap"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>Neue Prüfungsrunde starten</span>
        </button>
      </div>
    </section>
  );
}
