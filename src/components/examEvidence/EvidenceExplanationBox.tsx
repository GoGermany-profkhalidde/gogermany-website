import { BookOpen, Search } from 'lucide-react';
import type { ResolvedExamExplanation } from '../../utils/examEvidenceEngine';

export interface EvidenceExplanationBoxProps {
  feedback: ResolvedExamExplanation;
  isCorrect: boolean;
  /** Dark-mode theme flag used by split-screen exam runners */
  isDark?: boolean;
  /** Invoked when the learner clicks "🔍 Stelle im Text zeigen" */
  onShowInText?: (anchorId: string) => void;
  /** Optional override label for the jump button (e.g. "Stelle im Hörtext zeigen") */
  showInTextLabel?: string;
}

/**
 * Standardized bilingual (Deutsch + Arabisch) explanation panel rendered under
 * every evaluated task in the right pane of all split-screen exam runners.
 *
 * Displays:
 *  - ✅ Richtige Lösung: [...]
 *  - Optional 📘 Grammatikregel (for Sprachbausteine Teil 1 & 2, DE + AR)
 *  - 🇩🇪 Begründung (Deutsch)
 *  - 🇲🇦 الشرح بالعربية (RTL)
 *  - 🔍 Stelle im Text zeigen (scrolls & flashes the exact evidence span on the left)
 */
export function EvidenceExplanationBox({
  feedback,
  isCorrect,
  isDark = false,
  onShowInText,
  showInTextLabel = 'Stelle im Text zeigen',
}: EvidenceExplanationBoxProps) {
  const canShowInText = Boolean(feedback.anchorId && onShowInText);

  const containerCls = isDark
    ? isCorrect
      ? 'border-emerald-500/40 bg-emerald-950/35 text-slate-100'
      : 'border-amber-400/40 bg-slate-900/90 text-slate-100'
    : isCorrect
      ? 'border-emerald-200 bg-emerald-50/75 text-slate-800'
      : 'border-amber-200 bg-amber-50/60 text-slate-800';

  const headerBorderCls = isDark ? 'border-slate-700/70' : 'border-slate-200/80';
  const deTextCls = isDark ? 'text-slate-200' : 'text-slate-700';
  const arBoxCls = isDark
    ? 'border-slate-700/70 bg-slate-800/70 text-amber-100'
    : 'border-slate-200/80 bg-white/85 text-slate-800';
  const grammarBoxCls = isDark
    ? 'border-indigo-500/35 bg-indigo-950/40 text-indigo-100'
    : 'border-indigo-200 bg-indigo-50/80 text-indigo-950';

  return (
    <div
      data-testid={`evidence-explanation-${feedback.taskNumber}`}
      className={`mt-3 rounded-xl border p-3 sm:p-3.5 text-xs space-y-2.5 transition-colors ${containerCls}`}
    >
      {/* Top row: Correct answer + "🔍 Stelle im Text zeigen" button */}
      <div
        className={`flex flex-wrap items-center justify-between gap-2 pb-2 border-b ${headerBorderCls}`}
      >
        <div className="flex items-start gap-1.5 min-w-0">
          <span aria-hidden="true" className="shrink-0">
            ✅
          </span>
          <div className="leading-snug">
            <span
              className={`font-black ${
                isDark ? 'text-emerald-300' : 'text-emerald-800'
              }`}
            >
              Richtige Lösung:{' '}
            </span>
            <span
              className={`font-extrabold ${
                isDark ? 'text-white' : 'text-[#162647]'
              }`}
            >
              {feedback.correctAnswerLabel}
            </span>
          </div>
        </div>

        {canShowInText && feedback.anchorId && (
          <button
            type="button"
            data-testid={`show-evidence-btn-${feedback.taskNumber}`}
            onClick={() => onShowInText?.(feedback.anchorId!)}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-extrabold transition-all cursor-pointer ${
              isDark
                ? 'border-amber-400/50 bg-amber-400/15 text-amber-200 hover:bg-amber-400/25'
                : 'border-amber-300 bg-white text-[#162647] hover:bg-amber-100 hover:border-amber-400 shadow-2xs'
            }`}
          >
            <Search className="h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-300" aria-hidden="true" />
            <span>{showInTextLabel}</span>
          </button>
        )}
      </div>

      {/* Optional Grammar Rule (Sprachbausteine Teil 1 & 2) */}
      {feedback.grammarRuleDe && (
        <div className={`rounded-lg border px-2.5 py-2 space-y-1 ${grammarBoxCls}`}>
          <div className="flex items-center gap-1.5 font-extrabold">
            <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Grammatikregel: {feedback.grammarRuleDe}</span>
          </div>
          {feedback.grammarRuleAr && (
            <p
              dir="rtl"
              className="text-[11px] font-bold leading-relaxed opacity-90"
            >
              القاعدة النحوية: {feedback.grammarRuleAr}
            </p>
          )}
        </div>
      )}

      {/* German explanation */}
      <div className="space-y-0.5 leading-relaxed">
        <p className={`font-black ${isDark ? 'text-white' : 'text-[#162647]'}`}>
          🇩🇪 Begründung (Deutsch):
        </p>
        <p className={deTextCls}>{feedback.explanationDe}</p>
      </div>

      {/* Arabic explanation (RTL) */}
      <div
        dir="rtl"
        className={`rounded-lg border px-3 py-2 space-y-0.5 leading-relaxed ${arBoxCls}`}
      >
        <p className={`font-black ${isDark ? 'text-amber-300' : 'text-[#162647]'}`}>
          🇲🇦 الشرح بالعربية:
        </p>
        <p className="text-[12px] leading-relaxed">{feedback.explanationAr}</p>
      </div>
    </div>
  );
}
