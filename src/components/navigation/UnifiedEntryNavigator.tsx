import { ArrowRight, CheckCircle2, ClipboardCheck, GraduationCap } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ExamCenterProvider } from '../../types/examCenter';
import type { LiveCefrLevel } from '../../types/liveAiGenerator';
import {
  UNIFIED_ENTRY_LEVELS,
  UNIFIED_EXAM_PROVIDERS,
} from '../../utils/unifiedLearningStructureLogic';

interface UnifiedEntryNavigatorProps {
  activeLevel?: LiveCefrLevel | null;
  activeProvider?: ExamCenterProvider | null;
  onStartPlacementTest: () => void;
  onSelectLevel: (level: 'A1' | 'A2' | 'B1' | 'B2') => void;
  onSelectExamProvider: (provider: ExamCenterProvider, level: 'B1' | 'B2') => void;
  compact?: boolean;
}

export function UnifiedEntryNavigator({
  activeLevel = null,
  activeProvider = null,
  onStartPlacementTest,
  onSelectLevel,
  onSelectExamProvider,
  compact = false,
}: UnifiedEntryNavigatorProps) {
  const [examTier, setExamTier] = useState<'B1' | 'B2'>(
    activeLevel === 'B2' ? 'B2' : 'B1'
  );

  useEffect(() => {
    if (activeLevel === 'B1' || activeLevel === 'B2') {
      setExamTier(activeLevel);
    }
  }, [activeLevel]);

  const selectedExamLevel: 'B1' | 'B2' = examTier;

  return (
    <section
      data-testid={compact ? 'unified-entry-navigator-compact' : 'unified-entry-navigator'}
      aria-label="Schnelleinstieg: Deutsch Einstufungstest, Stufen A1 bis B2 und Prüfungsarten"
      className="rounded-2xl border border-slate-200 bg-white shadow-[0_3px_16px_rgba(15,43,91,0.06)] overflow-hidden"
    >
      {/* 1. OBEN: KLARER ZUGANG ZU „DEUTSCH EINSTUFUNGSTEST“ (EIN TEST, A1–B2) */}
      <div className="bg-gradient-to-r from-[#0F2B5B] via-[#13356E] to-[#0F2B5B] px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#D4AF37]/40">
        <div className="flex items-start sm:items-center gap-3 min-w-0">
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/60 bg-[#D4AF37]/15 text-[#FDE68A]">
            <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
              <h2 className="font-display text-base sm:text-lg font-extrabold text-white tracking-tight">
                Deutsch Einstufungstest
              </h2>
              <span className="inline-flex items-center rounded bg-[#D4AF37]/20 border border-[#D4AF37]/50 px-2 py-0.5 text-[11px] font-extrabold text-[#FDE68A]">
                A1–B2 · Ein Test · Kostenlos
              </span>
            </div>
            <p className="text-xs text-blue-100 mt-0.5">
              Finde in wenigen Minuten dein genaues Sprachniveau heraus.
            </p>
            <p dir="rtl" lang="ar" className="text-xs font-bold text-[#FDE68A] text-left mt-0.5">
              اختبار تحديد المستوى في اللغة الألمانية (A1–B2)
            </p>
          </div>
        </div>

        <button
          type="button"
          data-testid="unified-entry-placement-btn"
          onClick={onStartPlacementTest}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#EAB308] hover:bg-[#D4AF37] px-4 py-2.5 text-xs sm:text-sm font-extrabold text-[#0F2B5B] shadow-xs transition-colors cursor-pointer whitespace-nowrap"
        >
          <span>Deutsch Einstufungstest starten</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* 2. DARUNTER: STUFEN (A1, A2, B1, B2) UND BEI B1/B2 DIE PRÜFUNGSARTEN (ÖSD, telc, Goethe) */}
      <div className="p-4 sm:p-5 bg-[#F8FAFC] space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Links: Stufen A1, A2, B1, B2 */}
          <div className="lg:col-span-6 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                1. Sprachstufe wählen (A1–B2)
              </p>
              <span dir="rtl" lang="ar" className="text-[11px] font-bold text-[#9A6F00]">
                اختر مستواك
              </span>
            </div>
            <div
              data-testid="unified-entry-levels"
              className="grid grid-cols-2 sm:grid-cols-4 gap-2"
            >
              {UNIFIED_ENTRY_LEVELS.map((item) => {
                const isActive = activeLevel === item.level;
                return (
                  <button
                    key={item.level}
                    type="button"
                    data-testid={`unified-entry-level-${item.level}`}
                    aria-pressed={isActive}
                    onClick={() => {
                      if (item.level === 'B1' || item.level === 'B2') {
                        setExamTier(item.level);
                      }
                      onSelectLevel(item.level);
                    }}
                    className={`rounded-xl border p-2.5 sm:p-3 text-left transition-all cursor-pointer flex flex-col justify-between gap-1.5 ${
                      isActive
                        ? 'border-[#0F2B5B] bg-white ring-2 ring-[#D4AF37]/60 shadow-xs'
                        : 'border-slate-200 bg-white hover:border-[#0F2B5B]/50 hover:shadow-2xs'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span
                        style={{
                          backgroundColor: item.badgeBgHex,
                          color: item.badgeTextHex,
                        }}
                        className="inline-flex h-6 min-w-[30px] items-center justify-center rounded-md px-1.5 text-xs font-black tabular-nums"
                      >
                        {item.level}
                      </span>
                      {isActive && (
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#0F2B5B]" aria-hidden="true" />
                      )}
                    </div>
                    <span className="text-[11px] font-bold text-[#0F2B5B] leading-snug">
                      {item.labelDe}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Rechts: Prüfungsarten bei B1 / B2 (ÖSD · telc · Goethe) */}
          <div className="lg:col-span-6 space-y-2 lg:border-l lg:border-slate-200 lg:pl-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                <GraduationCap className="h-3.5 w-3.5 text-[#0F2B5B]" aria-hidden="true" />
                <span>2. Prüfungsart für B1 / B2</span>
              </p>

              {/* Kompakter B1 / B2 Umschalter direkt bei den Prüfungsarten */}
              <div
                role="group"
                aria-label="Prüfungsstufe wählen"
                className="inline-flex items-center rounded-lg border border-slate-200 bg-white p-0.5 text-[11px] font-extrabold"
              >
                {(['B1', 'B2'] as const).map((tier) => {
                  const active = selectedExamLevel === tier;
                  return (
                    <button
                      key={tier}
                      type="button"
                      data-testid={`unified-entry-exam-tier-${tier}`}
                      aria-pressed={active}
                      onClick={() => setExamTier(tier)}
                      className={`rounded-md px-2.5 py-0.5 transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#0F2B5B] text-white'
                          : 'text-slate-600 hover:text-[#0F2B5B]'
                      }`}
                    >
                      {tier}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              data-testid="unified-entry-exam-providers"
              className="grid grid-cols-3 gap-2"
            >
              {UNIFIED_EXAM_PROVIDERS.map((prov) => {
                const isActive =
                  activeProvider === prov.id && activeLevel === selectedExamLevel;
                return (
                  <button
                    key={prov.id}
                    type="button"
                    data-testid={`unified-entry-provider-${prov.id}`}
                    aria-pressed={isActive}
                    onClick={() => onSelectExamProvider(prov.id, selectedExamLevel)}
                    className={`rounded-xl border p-2.5 sm:p-3 text-left transition-all cursor-pointer flex flex-col justify-between gap-1.5 ${
                      isActive
                        ? 'border-[#0F2B5B] bg-white ring-2 ring-[#D4AF37]/60 shadow-xs'
                        : 'border-slate-200 bg-white hover:border-[#0F2B5B]/50 hover:shadow-2xs'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span
                        style={{ backgroundColor: prov.badgeBgHex }}
                        className="inline-flex h-6 items-center rounded-md px-2 text-xs font-black text-white"
                      >
                        {prov.labelDe}
                      </span>
                      <span className="text-[11px] font-extrabold text-[#9A6F00]">
                        {selectedExamLevel}
                      </span>
                    </div>
                    <span className="text-[11px] font-bold text-slate-600 leading-tight whitespace-nowrap">
                      Öffnen →
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
