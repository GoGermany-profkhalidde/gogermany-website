import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Puzzle,
  Star,
} from 'lucide-react';
import type {
  B2TelcSpezialEvalResult,
  B2TelcSpezialProgressMap,
} from '../../types/b2TelcSpezial';
import type {
  B2TelcSpezial2SubPartKey,
  B2TelcSpezial2Topic,
} from '../../types/b2TelcSpezial2';
import {
  B2_TELC_SPEZIAL2_SUBPARTS,
  getAvailableB2TelcSpezial2SubParts,
  getB2TelcSpezial2SubPartSet,
} from '../../utils/b2TelcSpezial2Logic';
import { B2TelcSpezialRunner } from './B2TelcSpezialRunner';

export interface B2TelcSpezial2TopicRunnerProps {
  topic: B2TelcSpezial2Topic;
  hasFullAccess: boolean;
  isAdmin?: boolean;
  progressMap: B2TelcSpezialProgressMap;
  onBack: () => void;
  onEvaluated: (result: B2TelcSpezialEvalResult) => void;
}

export function B2TelcSpezial2TopicRunner({
  topic,
  hasFullAccess,
  isAdmin = false,
  progressMap,
  onBack,
  onEvaluated,
}: B2TelcSpezial2TopicRunnerProps) {
  const availableKeys = useMemo(
    () => getAvailableB2TelcSpezial2SubParts(topic),
    [topic]
  );

  const [activeSubKey, setActiveSubKey] = useState<B2TelcSpezial2SubPartKey>(
    () => availableKeys[0] ?? 'lesen1'
  );

  useEffect(() => {
    setActiveSubKey(availableKeys[0] ?? 'lesen1');
  }, [topic.id, availableKeys]);

  const activeSet = getB2TelcSpezial2SubPartSet(topic, activeSubKey);
  const currentIdx = availableKeys.indexOf(activeSubKey);
  const nextSubKey =
    currentIdx >= 0 && currentIdx + 1 < availableKeys.length
      ? availableKeys[currentIdx + 1]
      : null;
  const nextSet = nextSubKey
    ? getB2TelcSpezial2SubPartSet(topic, nextSubKey) ?? null
    : null;
  const nextMeta = nextSubKey
    ? B2_TELC_SPEZIAL2_SUBPARTS.find((m) => m.key === nextSubKey)
    : null;

  return (
    <div data-testid="b2-spezial2-topic-runner" className="space-y-4">
      {/* DARK-BLUE & GOLD TOPIC HEADER + TOP SUB-TABS */}
      <section className="rounded-2xl border-2 border-[#FBBF24]/70 bg-gradient-to-br from-[#0B1426] via-[#0F1B33] to-[#162647] p-4 sm:p-5 text-white shadow-md space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              data-testid="b2-spezial2-topic-back-btn"
              onClick={onBack}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.08] hover:bg-white/15 px-3 text-xs font-extrabold text-white transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
              <span>Alle Themen</span>
            </button>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <Star
                  className="h-4 w-4 text-[#FBBF24] fill-[#FBBF24] shrink-0"
                  aria-hidden="true"
                />
                <span className="text-[11px] font-extrabold text-[#FBBF24] uppercase tracking-wider">
                  B2 telc Spezial 2 · Teil {topic.partBatch}
                </span>
              </div>
              <h1
                data-testid="b2-spezial2-active-topic-title"
                className="font-display text-xl sm:text-2xl font-black tracking-tight text-white truncate"
              >
                {topic.title}
              </h1>
            </div>
          </div>

          <p
            dir="rtl"
            className="text-xs sm:text-sm font-bold text-[#FDE68A] text-right"
          >
            {topic.subtitleAr}
          </p>
        </div>

        {/* TOP SUB-TABS: Lesen Teil 1 | Lesen Teil 2 | Lesen Teil 3 | Sprachbausteine 1 | Sprachbausteine 2 */}
        <nav
          aria-label={`Prüfungsteile für ${topic.title}`}
          role="tablist"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2"
        >
          {B2_TELC_SPEZIAL2_SUBPARTS.map((meta) => {
            const subSet = getB2TelcSpezial2SubPartSet(topic, meta.key);
            const isAvailable = Boolean(subSet);
            const isActive = activeSubKey === meta.key;
            const isPassed = Boolean(subSet && progressMap[subSet.id]?.passed);
            const Icon = meta.key.startsWith('lesen') ? BookOpen : Puzzle;

            return (
              <button
                key={meta.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                disabled={!isAvailable}
                data-testid={`b2-spezial2-subtab-${meta.key}`}
                onClick={() => {
                  if (!isAvailable) return;
                  setActiveSubKey(meta.key);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`flex items-start gap-2 rounded-xl border p-2.5 text-left transition-all ${
                  !isAvailable
                    ? 'border-white/10 bg-white/[0.03] text-slate-400 cursor-not-allowed opacity-60'
                    : isActive
                      ? 'border-[#FBBF24] bg-[#FBBF24] text-[#0B1426] shadow-sm cursor-pointer'
                      : 'border-white/15 bg-white/[0.07] text-white hover:border-[#FBBF24]/60 hover:bg-white/[0.13] cursor-pointer'
                }`}
              >
                <span
                  className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg mt-0.5 ${
                    isActive
                      ? 'bg-[#0B1426] text-[#FBBF24]'
                      : 'bg-white/10 text-[#FBBF24]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-xs font-black truncate">
                      {meta.tabLabelDe}
                    </span>
                    {isPassed && (
                      <CheckCircle2
                        className={`h-3.5 w-3.5 shrink-0 ${
                          isActive ? 'text-emerald-900' : 'text-emerald-400'
                        }`}
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <p
                    className={`text-[11px] font-semibold truncate ${
                      isActive ? 'text-[#0B1426]/80' : 'text-slate-300'
                    }`}
                  >
                    {subSet
                      ? subSet.themeTag
                      : topic.code === '31' || topic.code === '32'
                        ? 'Nicht im Original-Heft'
                        : `Folgt in Teil ${topic.partBatch + 1}`}
                  </p>
                </div>
              </button>
            );
          })}
        </nav>
      </section>

      {/* OFFICIAL SPLIT-SCREEN RUNNER WITH EVIDENCE HIGHLIGHTING & DE/AR EXPLANATIONS */}
      {activeSet && (
        <B2TelcSpezialRunner
          key={activeSet.id}
          examSet={activeSet}
          hasFullAccess={hasFullAccess}
          isAdmin={isAdmin}
          nextSet={nextSet}
          hideBackButton
          nextButtonUnlockedOverride
          nextButtonLabel={
            nextMeta ? `Weiter zu ${nextMeta.tabLabelDe}` : undefined
          }
          onBack={onBack}
          onOpenNextSet={() => {
            if (nextSubKey) {
              setActiveSubKey(nextSubKey);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          onEvaluated={onEvaluated}
        />
      )}
    </div>
  );
}
