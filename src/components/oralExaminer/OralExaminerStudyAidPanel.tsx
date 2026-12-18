import { BookOpen, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import type { OralExamRedemittelGroup, OralExamScenario } from '../../types/oralExaminer';

interface OralExaminerStudyAidPanelProps {
  scenario: OralExamScenario;
  defaultOpen?: boolean;
  compact?: boolean;
  toggleLabel?: string;
  testId?: string;
}

function getToneClasses(tone: OralExamRedemittelGroup['tone']): {
  border: string;
  bg: string;
  heading: string;
} {
  switch (tone) {
    case 'pro':
      return {
        border: 'border-emerald-200',
        bg: 'bg-emerald-50/55',
        heading: 'text-emerald-900',
      };
    case 'contra':
      return {
        border: 'border-rose-200',
        bg: 'bg-rose-50/55',
        heading: 'text-rose-900',
      };
    case 'solution':
      return {
        border: 'border-amber-200',
        bg: 'bg-amber-50/55',
        heading: 'text-amber-950',
      };
    case 'agreement':
      return {
        border: 'border-sky-200',
        bg: 'bg-sky-50/55',
        heading: 'text-sky-900',
      };
    default:
      return {
        border: 'border-slate-200',
        bg: 'bg-slate-50/70',
        heading: 'text-slate-900',
      };
  }
}

/**
 * Collapsible bilingual (DE + AR) study aid rendering authentic Musterantworten,
 * Redemittel, and Prüfer-Gegenargumente from B1 telc Spezial & B2 telc MASTERCLASS.
 */
export function OralExaminerStudyAidPanel({
  scenario,
  defaultOpen = false,
  compact = false,
  toggleLabel,
  testId = 'oral-study-aid-panel',
}: OralExaminerStudyAidPanelProps) {
  const [open, setOpen] = useState(defaultOpen);
  const groups = scenario.redemittelGroups ?? [];
  if (groups.length === 0) return null;

  const buttonLabel =
    toggleLabel ??
    (scenario.level === 'B2'
      ? 'Musterlösung & Redemittel (DE / AR)'
      : 'Musterantwort & Redemittel (DE / AR)');

  return (
    <div
      data-testid={testId}
      className="rounded-xl border border-amber-300/75 bg-amber-50/40 overflow-hidden"
    >
      <button
        type="button"
        data-testid={`${testId}-toggle`}
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="w-full flex items-center justify-between gap-2 px-3.5 py-2.5 text-left text-xs font-extrabold text-slate-900 hover:bg-amber-100/50 transition-colors cursor-pointer"
      >
        <span className="inline-flex items-center gap-2 min-w-0">
          <BookOpen className="h-3.5 w-3.5 text-[#C81E1E] shrink-0" aria-hidden="true" />
          <span className="truncate">{buttonLabel}</span>
        </span>
        {open ? (
          <ChevronUp className="h-4 w-4 text-slate-600 shrink-0" aria-hidden="true" />
        ) : (
          <ChevronDown className="h-4 w-4 text-slate-600 shrink-0" aria-hidden="true" />
        )}
      </button>

      {open && (
        <div
          data-testid={`${testId}-body`}
          className={`border-t border-amber-200/80 bg-white ${
            compact ? 'p-3 space-y-2.5 max-h-[340px] overflow-y-auto' : 'p-4 space-y-3.5'
          }`}
        >
          {groups.map((group) => {
            const tone = getToneClasses(group.tone);
            return (
              <div
                key={group.id}
                className={`rounded-lg border ${tone.border} ${tone.bg} p-3 space-y-2`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-1.5">
                  <h4 className={`text-xs font-extrabold ${tone.heading}`}>
                    {group.titleDe}
                  </h4>
                  {group.titleAr && (
                    <span
                      dir="rtl"
                      lang="ar"
                      className="text-[11px] font-bold text-slate-600"
                    >
                      {group.titleAr}
                    </span>
                  )}
                </div>

                <ul className="space-y-2">
                  {group.items.map((item, idx) => (
                    <li
                      key={`${group.id}-${idx}`}
                      className="rounded-md bg-white/90 border border-slate-200/70 px-2.5 py-2 space-y-1"
                    >
                      <div className="text-xs leading-relaxed text-slate-900 font-medium">
                        {item.tagDe && (
                          <span className="mr-1.5 inline-block rounded bg-slate-900 px-1.5 py-0.5 text-[10px] font-extrabold text-[#FBBF24] align-middle">
                            {item.tagDe}
                          </span>
                        )}
                        <span>{item.de}</span>
                      </div>
                      <p
                        dir="rtl"
                        lang="ar"
                        className="text-xs leading-relaxed text-amber-900 font-semibold text-right"
                      >
                        {item.ar}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
