import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Headphones,
  Lock,
  Puzzle,
  Shuffle,
  Star,
} from 'lucide-react';
import {
  B2_TELC_SPEZIAL_ALL_SETS,
  getB2TelcSpezialSetsByPart,
} from '../../data/b2TelcSpezialTeil1';
import type {
  B2TelcSpezialEvalResult,
  B2TelcSpezialHoerenSubpart,
  B2TelcSpezialPartId,
  B2TelcSpezialProgressMap,
  B2TelcSpezialSet,
} from '../../types/b2TelcSpezial';
import {
  B2_TELC_SPEZIAL_PARTS,
  formatPointsGerman,
  getB2TelcSpezialCollectionSummary,
  getB2TelcSpezialCollectionTag,
  getB2TelcSpezialPartMeta,
  isB2TelcSpezialSetUnlocked,
  loadB2TelcSpezialProgress,
  pickRandomB2TelcSpezialSet,
  saveB2TelcSpezialProgress,
} from '../../utils/b2TelcSpezialLogic';
import { B2TelcSpezialRunner } from './B2TelcSpezialRunner';

export interface B2TelcSpezialWorkspaceProps {
  hasFullAccess: boolean;
  isAdmin?: boolean;
  initialPart?: B2TelcSpezialPartId;
  onBack: () => void;
  onRequestUnlock: (areaLabel: string) => void;
}

const PART_ICONS: Record<B2TelcSpezialPartId, typeof BookOpen> = {
  'lesen-1': BookOpen,
  'lesen-2': BookOpen,
  'lesen-3': BookOpen,
  'sprachbausteine-1': Puzzle,
  'sprachbausteine-2': Puzzle,
  hoeren: Headphones,
};

export function B2TelcSpezialWorkspace({
  hasFullAccess,
  isAdmin = false,
  initialPart = 'lesen-1',
  onBack,
  onRequestUnlock,
}: B2TelcSpezialWorkspaceProps) {
  const [selectedPart, setSelectedPart] = useState<B2TelcSpezialPartId>(initialPart);
  const [hoerenSubpartFilter, setHoerenSubpartFilter] = useState<
    'all' | B2TelcSpezialHoerenSubpart
  >('all');
  const [activeSet, setActiveSet] = useState<B2TelcSpezialSet | null>(null);
  const [lastRandomSetId, setLastRandomSetId] = useState<string | null>(null);
  const [progressMap, setProgressMap] = useState<B2TelcSpezialProgressMap>(() =>
    loadB2TelcSpezialProgress()
  );

  const partMeta = getB2TelcSpezialPartMeta(selectedPart);

  const collectionSummary = useMemo(
    () => getB2TelcSpezialCollectionSummary(B2_TELC_SPEZIAL_ALL_SETS),
    []
  );

  const visibleSets = useMemo(() => {
    const sets = getB2TelcSpezialSetsByPart(selectedPart);
    if (selectedPart === 'hoeren' && hoerenSubpartFilter !== 'all') {
      return sets.filter(
        (s) => s.part === 'hoeren' && s.subpart === hoerenSubpartFilter
      );
    }
    return sets;
  }, [selectedPart, hoerenSubpartFilter]);

  const completedCount = useMemo(
    () =>
      B2_TELC_SPEZIAL_ALL_SETS.filter((s) => progressMap[s.id]?.passed).length,
    [progressMap]
  );

  const handleOpenSet = (setItem: B2TelcSpezialSet) => {
    const targetPartMeta = getB2TelcSpezialPartMeta(setItem.part);
    const unlocked = isB2TelcSpezialSetUnlocked(
      setItem.setNumber,
      hasFullAccess,
      isAdmin
    );
    if (!unlocked) {
      onRequestUnlock(
        `${setItem.collectionLabel} · ${targetPartMeta.labelDe} · Set ${setItem.setNumber}`
      );
      return;
    }
    setActiveSet(setItem);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePickRandomSet = () => {
    const picked = pickRandomB2TelcSpezialSet(B2_TELC_SPEZIAL_ALL_SETS, {
      excludeId: lastRandomSetId,
      progressMap,
    });
    if (!picked) return;

    setLastRandomSetId(picked.id);
    setSelectedPart(picked.part);
    if (picked.part !== 'hoeren') {
      setHoerenSubpartFilter('all');
    }
    handleOpenSet(picked);
  };

  const handleEvaluated = (result: B2TelcSpezialEvalResult) => {
    const updated = saveB2TelcSpezialProgress(result);
    setProgressMap(updated);
  };

  if (activeSet) {
    const samePartSets = getB2TelcSpezialSetsByPart(activeSet.part);
    const currentIdx = samePartSets.findIndex((s) => s.id === activeSet.id);
    const nextSet =
      currentIdx >= 0 && currentIdx + 1 < samePartSets.length
        ? samePartSets[currentIdx + 1]
        : null;

    return (
      <B2TelcSpezialRunner
        examSet={activeSet}
        hasFullAccess={hasFullAccess}
        isAdmin={isAdmin}
        nextSet={nextSet}
        onBack={() => {
          setActiveSet(null);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onBackToHome={onBack}
        onOpenNextSet={(target) => handleOpenSet(target)}
        onEvaluated={handleEvaluated}
      />
    );
  }

  return (
    <section
      data-testid="b2-telc-spezial-workspace"
      className="mx-auto max-w-5xl space-y-5"
    >
      {/* DARK GOGERMANY BRAND HEADER WITH GOLD BORDER */}
      <header className="relative overflow-hidden rounded-2xl border-2 border-[#FBBF24]/75 bg-gradient-to-br from-[#0B1426] via-[#0F1B33] to-[#162647] p-5 sm:p-6 text-white shadow-[0_12px_32px_rgba(11,20,38,0.24)] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            data-testid="b2-spezial-back-btn"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] hover:bg-white/15 px-3 py-2 text-xs font-extrabold text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
            <span>Zurück zur Prüfungsauswahl</span>
          </button>

          <div
            data-testid="b2-spezial-total-counter"
            className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-bold text-slate-300 tabular-nums"
          >
            <span className="text-white font-extrabold">
              {collectionSummary.total} Sets · Teil 1–4 (Komplett)
            </span>
            <span aria-hidden="true" className="text-slate-500">
              ·
            </span>
            <span>
              T1: {collectionSummary.teil1} · T2: {collectionSummary.teil2} · T3:{' '}
              {collectionSummary.teil3} · T4: {collectionSummary.teil4}
            </span>
            <span aria-hidden="true" className="text-slate-500">
              ·
            </span>
            <span className="text-[#FBBF24]">
              {completedCount}/{collectionSummary.total} bestanden
            </span>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#FBBF24]/45 bg-[#FBBF24]/15 text-[#FBBF24]">
                <Star className="h-5 w-5 fill-[#FBBF24]" aria-hidden="true" />
              </span>
              <h1 className="font-display text-2xl sm:text-3xl font-black tracking-tight text-white">
                B2 telc Spezial – Teil 1–4
              </h1>
            </div>
            <p
              dir="rtl"
              className="text-sm sm:text-base font-bold text-[#FDE68A] text-left"
            >
              تحضير خاص لامتحان telc B2 · الأجزاء 1–4 كاملة ({collectionSummary.total} مجموعة) — قراءة، قواعد ومفردات، واستماع بالتنسيق الرسمي
            </p>
            <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
              Trainiere alle offiziellen telc-B2-Prüfungsteile aus der kompletten 4-teiligen Sammlung
              im übersichtlichen Split-Screen mit nummerierten Absätzen [1], [2], [3], Wort-Markieren,
              Countdown-Timer, grüner Sofort-Auswertung und deutschem Hörverstehen-Audio.
            </p>
          </div>

          <button
            type="button"
            data-testid="b2-spezial-random-set-btn"
            onClick={handlePickRandomSet}
            className="inline-flex shrink-0 items-center justify-center gap-2.5 rounded-xl bg-[#FBBF24] hover:bg-amber-300 px-4 py-3 text-left text-[#0B1426] shadow-sm transition-colors cursor-pointer self-start lg:self-end focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Shuffle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="flex flex-col leading-tight">
              <span className="text-xs sm:text-sm font-black whitespace-nowrap">
                🎲 Zufälliges Set / Gemischte Aufgabe
              </span>
              <span className="text-[11px] font-bold text-[#0B1426]/80 whitespace-nowrap">
                Alle {collectionSummary.total} Sets (Teil 1–4) · تمرين عشوائي مختلط
              </span>
            </span>
          </button>
        </div>

        {!hasFullAccess && !isAdmin && (
          <div
            data-testid="b2-spezial-guest-gate-notice"
            className="rounded-xl border border-[#FBBF24]/40 bg-[#FBBF24]/10 px-4 py-3 text-xs sm:text-sm text-[#FEF3C7] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
          >
            <span>
              <strong>Set 1</strong> ist in jedem Prüfungsteil kostenlos für Gäste testbar.{' '}
              <strong>Ab Set 2</strong> wird der Vollzugang für alle {collectionSummary.total} Sets
              (Teil 1–4) nach Anmeldung &amp; Bestätigung durch Prof. Khalid freigeschaltet.
            </span>
            <button
              type="button"
              onClick={() => onRequestUnlock('B2 telc Spezial – Teil 1–4 (Vollzugang ab Set 2)')}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#FBBF24] hover:bg-amber-300 px-3 py-1.5 text-xs font-black text-[#0B1426] transition-colors cursor-pointer self-start sm:self-auto"
            >
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Vollzugang anfragen</span>
            </button>
          </div>
        )}
      </header>

      {/* 6 OFFICIAL TELC B2 PART TABS */}
      <nav
        aria-label="B2 telc Spezial Prüfungsteile"
        className="rounded-2xl border border-slate-200/90 bg-white p-2.5 shadow-2xs"
      >
        <div
          role="tablist"
          aria-label="Prüfungsteil auswählen"
          className="grid grid-cols-2 md:grid-cols-3 gap-2"
        >
          {B2_TELC_SPEZIAL_PARTS.map((part) => {
            const Icon = PART_ICONS[part.id];
            const active = selectedPart === part.id;
            const partCount = getB2TelcSpezialSetsByPart(part.id).length;
            return (
              <button
                key={part.id}
                type="button"
                role="tab"
                aria-selected={active}
                data-testid={`b2-spezial-part-tab-${part.id}`}
                onClick={() => {
                  setSelectedPart(part.id);
                  if (part.id !== 'hoeren') setHoerenSubpartFilter('all');
                }}
                className={`flex items-start gap-2.5 rounded-xl border p-3 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] ${
                  active
                    ? 'border-[#0B1426] bg-[#0B1426] text-white shadow-xs'
                    : 'border-slate-200 bg-[#F8FAFC] text-[#0B1426] hover:border-slate-300 hover:bg-slate-100/80'
                }`}
              >
                <span
                  className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                    active
                      ? 'bg-[#FBBF24] text-[#0B1426]'
                      : 'bg-white border border-slate-200 text-[#C81E1E]'
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-xs sm:text-sm font-extrabold truncate">
                      {part.labelDe}
                    </span>
                    <span
                      className={`text-[11px] font-black tabular-nums shrink-0 ${
                        active ? 'text-[#FBBF24]' : 'text-slate-500'
                      }`}
                    >
                      {partCount}
                    </span>
                  </div>
                  <p
                    className={`text-[11px] truncate ${
                      active ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    {part.subtitleDe}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </nav>

      {/* ACTIVE PART CONTEXT & HÖREN SUBPART FILTER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-1">
        <div className="space-y-0.5">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#0B1426]">
              {partMeta.labelDe} · {partMeta.subtitleDe}
            </h2>
            <span className="text-xs font-bold text-slate-500 tabular-nums">
              ({visibleSets.length} Sets · max. {partMeta.maxPointsPerSet} Pkt.)
            </span>
          </div>
          <p dir="rtl" className="text-xs sm:text-sm font-bold text-[#B45309] text-left">
            {partMeta.labelAr}
          </p>
        </div>

        {selectedPart === 'hoeren' && (
          <div
            role="group"
            aria-label="Hören Teil filtern"
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 self-start sm:self-auto"
          >
            {(
              [
                { id: 'all', label: 'Alle (1–3)' },
                { id: 1, label: 'Teil 1' },
                { id: 2, label: 'Teil 2' },
                { id: 3, label: 'Teil 3' },
              ] as const
            ).map((opt) => (
              <button
                key={String(opt.id)}
                type="button"
                data-testid={`b2-spezial-hoeren-filter-${opt.id}`}
                aria-pressed={hoerenSubpartFilter === opt.id}
                onClick={() => setHoerenSubpartFilter(opt.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-extrabold transition-colors cursor-pointer ${
                  hoerenSubpartFilter === opt.id
                    ? 'bg-[#0B1426] text-[#FBBF24]'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* SET CARDS GRID (SET 1 FREE, SET 2+ LOCKED FOR GUESTS) */}
      <div
        data-testid="b2-spezial-sets-grid"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {visibleSets.map((setItem) => {
          const unlocked = isB2TelcSpezialSetUnlocked(
            setItem.setNumber,
            hasFullAccess,
            isAdmin
          );
          const progress = progressMap[setItem.id];

          return (
            <article
              key={setItem.id}
              data-testid={`b2-spezial-set-card-${setItem.part}-set-${setItem.setNumber}`}
              className={`flex flex-col justify-between rounded-2xl border bg-white p-5 shadow-2xs transition-all ${
                unlocked
                  ? 'border-slate-200/90 hover:border-[#0B1426]/40 hover:shadow-sm'
                  : 'border-amber-200/90 bg-slate-50/70'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-black text-[#0B1426] tabular-nums truncate">
                    Set {setItem.setNumber} ·{' '}
                    {getB2TelcSpezialCollectionTag(setItem.collectionLabel)} ·{' '}
                    {setItem.themeTag}
                  </span>
                  {unlocked ? (
                    setItem.setNumber === 1 && !hasFullAccess && !isAdmin ? (
                      <span className="font-extrabold text-emerald-700">
                        Gratis testen
                      </span>
                    ) : progress?.passed ? (
                      <span className="inline-flex items-center gap-1 font-extrabold text-emerald-700 tabular-nums">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        {progress.bestPercentage} %
                      </span>
                    ) : null
                  ) : (
                    <span className="inline-flex items-center gap-1 font-extrabold text-amber-700">
                      <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                      Gesperrt
                    </span>
                  )}
                </div>

                <div className="space-y-1">
                  <h3 className="text-base font-extrabold text-[#0B1426] leading-snug">
                    {setItem.titleDe}
                  </h3>
                  <p
                    dir="rtl"
                    className="text-xs sm:text-sm font-semibold text-slate-600 text-right leading-snug"
                  >
                    {setItem.titleAr}
                  </p>
                </div>

                <div className="flex items-center gap-3 text-xs font-semibold text-slate-500 tabular-nums pt-1">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    {setItem.durationMinutes} Min.
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Max. {formatPointsGerman(setItem.maxPoints)} Pkt.</span>
                </div>
              </div>

              <div className="mt-5 pt-3.5 border-t border-slate-100">
                <button
                  type="button"
                  data-testid={`b2-spezial-open-${setItem.part}-set-${setItem.setNumber}`}
                  onClick={() => handleOpenSet(setItem)}
                  className={`w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-extrabold transition-colors cursor-pointer ${
                    unlocked
                      ? 'bg-[#0B1426] text-white hover:bg-[#162647]'
                      : 'border border-amber-300 bg-amber-50 text-amber-950 hover:bg-amber-100'
                  }`}
                >
                  {unlocked ? (
                    <>
                      <span>Set {setItem.setNumber} starten</span>
                      <ArrowRight className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      <Lock className="h-4 w-4 text-amber-700" aria-hidden="true" />
                      <span>Freigabe nach Bestätigung</span>
                    </>
                  )}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
