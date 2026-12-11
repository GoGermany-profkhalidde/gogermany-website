import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Headphones,
  Lock,
  MessageSquare,
  PenTool,
  Puzzle,
  Shuffle,
  Sparkles,
  Star,
} from 'lucide-react';
import {
  B1_TELC_SPEZIAL_SETS,
  B1_TELC_SPEZIAL_TARGET_TOTAL,
} from '../../data/b1TelcSpezialCatalog';
import type {
  B1SpezialFullEval,
  B1SpezialProgressMap,
  B1SpezialTabId,
  B1TelcSpezialSet,
} from '../../types/b1TelcSpezial';
import {
  isB1TelcSpezialSetUnlocked,
  loadB1SpezialProgress,
  pickRandomB1TelcSpezialSet,
  saveB1SpezialProgress,
} from '../../utils/b1TelcSpezialLogic';
import { B1TelcSpezialRunner } from './B1TelcSpezialRunner';

export interface B1TelcSpezialWorkspaceProps {
  hasFullAccess: boolean;
  isAdmin?: boolean;
  onBack: () => void;
  onRequestUnlock: (areaLabel: string) => void;
}

export function B1TelcSpezialWorkspace({
  hasFullAccess,
  isAdmin = false,
  onBack,
  onRequestUnlock,
}: B1TelcSpezialWorkspaceProps) {
  const [activeSet, setActiveSet] = useState<B1TelcSpezialSet | null>(null);
  const [initialTab, setInitialTab] = useState<B1SpezialTabId>('lesen-1');
  const [lastRandomId, setLastRandomId] = useState<string | null>(null);
  const [progressMap, setProgressMap] = useState<B1SpezialProgressMap>(() =>
    loadB1SpezialProgress()
  );

  const availableCount = B1_TELC_SPEZIAL_SETS.length;
  const remainingCount = Math.max(0, B1_TELC_SPEZIAL_TARGET_TOTAL - availableCount);

  const completedCount = useMemo(
    () => B1_TELC_SPEZIAL_SETS.filter((s) => progressMap[s.id]?.passed).length,
    [progressMap]
  );

  const handleOpenSet = (
    setItem: B1TelcSpezialSet,
    startTab: B1SpezialTabId = 'lesen-1'
  ) => {
    const unlocked = isB1TelcSpezialSetUnlocked(
      setItem.setNumber,
      hasFullAccess,
      isAdmin
    );
    if (!unlocked) {
      onRequestUnlock(
        `⭐ B1 telc Spezial · ${setItem.titleDe} (Freigabe nach Bestätigung)`
      );
      return;
    }
    setInitialTab(startTab);
    setActiveSet(setItem);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePickRandomSet = () => {
    const picked = pickRandomB1TelcSpezialSet(
      B1_TELC_SPEZIAL_SETS,
      activeSet?.id ?? lastRandomId
    );
    if (!picked) return;
    setLastRandomId(picked.id);
    handleOpenSet(picked, 'lesen-1');
  };

  const handleEvaluated = (setId: string, result: B1SpezialFullEval) => {
    const next = saveB1SpezialProgress(setId, result);
    setProgressMap(next);
  };

  if (activeSet) {
    return (
      <B1TelcSpezialRunner
        examSet={activeSet}
        initialTab={initialTab}
        hasFullAccess={hasFullAccess}
        isAdmin={isAdmin}
        onBack={() => {
          setActiveSet(null);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onSelectSet={(targetSet) => handleOpenSet(targetSet, 'lesen-1')}
        onPickRandomSet={handlePickRandomSet}
        onEvaluated={(result) => handleEvaluated(activeSet.id, result)}
      />
    );
  }

  return (
    <section
      data-testid="b1-telc-spezial-workspace"
      className="mx-auto max-w-5xl space-y-6"
    >
      {/* DARK NAVY / GOLD BRAND HERO */}
      <header className="relative overflow-hidden rounded-2xl border-2 border-[#FBBF24]/80 bg-gradient-to-br from-[#0B1426] via-[#0F1B33] to-[#162647] p-5 sm:p-6 text-white shadow-[0_12px_32px_rgba(11,20,38,0.26)] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            data-testid="b1-spezial-back-btn"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] hover:bg-white/15 px-3 py-2 text-xs font-extrabold text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
            <span>Zurück zur Prüfungsauswahl</span>
          </button>

          <div
            data-testid="b1-spezial-total-counter"
            className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-bold text-slate-300 tabular-nums"
          >
            <span className="text-white font-extrabold">
              {availableCount} von {B1_TELC_SPEZIAL_TARGET_TOTAL} Prüfungssets aktiv (Set 01–
              {String(availableCount).padStart(2, '0')})
            </span>
            <span aria-hidden="true" className="text-slate-500">
              ·
            </span>
            <span className="text-[#FBBF24]">
              {completedCount}/{availableCount} bestanden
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
                B1 telc Spezial · Teil 1–4
              </h1>
              <span className="inline-flex items-center gap-1 rounded-lg border border-[#FBBF24]/40 bg-[#FBBF24]/15 px-2.5 py-1 text-[11px] font-black text-[#FBBF24]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Zertifikat Deutsch B1</span>
              </span>
            </div>
            <p
              dir="rtl"
              className="text-sm sm:text-base font-bold text-[#FDE68A] text-left"
            >
              تحضير خاص لامتحان telc B1 · الأجزاء 1–4 كاملة مع التصحيح الفوري والصوت
            </p>
            <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
              Offizielles telc-B1-Format im Split-Screen mit Absatznummern [1], [2], [3],
              Wort-Markieren, Timer (90 Min.), grüner Sofort-Auswertung mit Belegstellen,
              DE/AR-Erklärungen, deutschem Hörverstehen-Audio, Schreiben &amp; Sprechen.
            </p>
          </div>

          <button
            type="button"
            data-testid="b1-spezial-random-set-btn"
            onClick={handlePickRandomSet}
            className="inline-flex shrink-0 items-center justify-center gap-2.5 rounded-xl bg-[#FBBF24] hover:bg-amber-300 px-4 py-3 text-left text-[#0B1426] shadow-sm transition-colors cursor-pointer self-start lg:self-end focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Shuffle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="flex flex-col leading-tight">
              <span className="text-xs sm:text-sm font-black whitespace-nowrap">
                🎲 Zufälliges Set
              </span>
              <span className="text-[11px] font-bold text-[#0B1426]/80 whitespace-nowrap">
                Set 01–{String(availableCount).padStart(2, '0')} ·{' '}
                <bdi dir="rtl">اختبار عشوائي</bdi>
              </span>
            </span>
          </button>
        </div>

        {/* OFFICIAL STRUCTURE STRIP */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-1 text-[11px]">
          <div className="rounded-xl border border-white/10 bg-white/[0.05] px-3 py-2 flex items-center gap-2">
            <BookOpen className="h-3.5 w-3.5 text-[#FBBF24] shrink-0" aria-hidden="true" />
            <span>
              <strong className="text-white">Lesen T1–3</strong> · 1–20
            </span>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.05] px-3 py-2 flex items-center gap-2">
            <Puzzle className="h-3.5 w-3.5 text-[#FBBF24] shrink-0" aria-hidden="true" />
            <span>
              <strong className="text-white">SB T1–2</strong> · 21–40
            </span>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.05] px-3 py-2 flex items-center gap-2">
            <Headphones className="h-3.5 w-3.5 text-[#FBBF24] shrink-0" aria-hidden="true" />
            <span>
              <strong className="text-white">Hören T1–3</strong> · de-DE
            </span>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.05] px-3 py-2 flex items-center gap-2">
            <PenTool className="h-3.5 w-3.5 text-[#FBBF24] shrink-0" aria-hidden="true" />
            <span>
              <strong className="text-white">Schreiben</strong> · 4 Punkte
            </span>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.05] px-3 py-2 flex items-center gap-2 col-span-2 sm:col-span-1">
            <MessageSquare className="h-3.5 w-3.5 text-[#FBBF24] shrink-0" aria-hidden="true" />
            <span>
              <strong className="text-white">Sprechen</strong> · T1–3
            </span>
          </div>
        </div>

        {!hasFullAccess && !isAdmin && (
          <div
            data-testid="b1-spezial-guest-gate-notice"
            className="rounded-xl border border-[#FBBF24]/40 bg-[#FBBF24]/10 px-4 py-3 text-xs sm:text-sm text-[#FEF3C7] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
          >
            <span>
              <strong>Set 01</strong> ist komplett kostenlos für Gäste testbar.{' '}
              <strong>Ab Set 02</strong> greift die Freischaltung nach Anmeldung &amp; Bestätigung
              durch Prof. Khalid.
            </span>
            <button
              type="button"
              onClick={() => onRequestUnlock('⭐ B1 telc Spezial · Vollzugang (Set 02–20)')}
              className="shrink-0 rounded-lg bg-[#FBBF24] hover:bg-amber-300 px-3.5 py-1.5 text-xs font-black text-[#0B1426] transition-colors cursor-pointer"
            >
              Vollzugang freischalten
            </button>
          </div>
        )}
      </header>

      {/* ACTIVE COMPLETE SETS GRID */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#162647]">
              Vollständige B1-Prüfungssets (Set 01–{String(availableCount).padStart(2, '0')})
            </h2>
            <p className="text-xs text-slate-600">
              Jedes Set enthält alle 4 offiziellen Prüfungsteile: Lesen (1–3), Sprachbausteine
              (1–2), Hören (1–3 inkl. Audio &amp; Transkript), Schreiben &amp; Sprechen (1–3).
            </p>
          </div>
          {remainingCount > 0 && (
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-600">
              <Award className="h-3.5 w-3.5 text-[#B45309]" aria-hidden="true" />
              <span>
                Ausbaustufe 1/4 · Set 06–{B1_TELC_SPEZIAL_TARGET_TOTAL} folgen schrittweise
              </span>
            </span>
          )}
        </div>

        <div
          data-testid="b1-spezial-sets-grid"
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {B1_TELC_SPEZIAL_SETS.map((setItem) => {
            const unlocked = isB1TelcSpezialSetUnlocked(
              setItem.setNumber,
              hasFullAccess,
              isAdmin
            );
            const prog = progressMap[setItem.id];

            return (
              <div
                key={setItem.id}
                data-testid={`b1-spezial-card-${setItem.setNumber}`}
                className={`relative overflow-hidden rounded-2xl border p-5 flex flex-col justify-between gap-4 transition-all ${
                  unlocked
                    ? 'border-slate-200 bg-white shadow-xs hover:border-[#0F1B33]/50 hover:shadow-md'
                    : 'border-slate-200 bg-slate-50/90 hover:border-amber-300'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-1.5 ${
                    setItem.isFreeForGuests
                      ? 'bg-emerald-600'
                      : unlocked
                        ? 'bg-[#0F1B33]'
                        : 'bg-amber-400'
                  }`}
                />

                <div className="space-y-2.5 pt-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-black uppercase tracking-wide text-[#C81E1E]">
                      {setItem.code} · {setItem.themeTag}
                    </span>

                    <div className="flex items-center gap-1.5">
                      {prog && (
                        <span
                          className={`inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-[10px] font-black ${
                            prog.passed
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-amber-100 text-amber-900'
                          }`}
                        >
                          <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                          <span>{prog.bestPercent}%</span>
                        </span>
                      )}

                      {setItem.isFreeForGuests ? (
                        <span className="rounded-lg bg-emerald-100 px-2 py-0.5 text-[10px] font-black uppercase text-emerald-800">
                          Gratis für Gäste
                        </span>
                      ) : !unlocked ? (
                        <span className="inline-flex items-center gap-1 rounded-lg bg-amber-100 px-2 py-0.5 text-[10px] font-black text-amber-900">
                          <Lock className="h-3 w-3" aria-hidden="true" />
                          <span>Freigabe nach Bestätigung</span>
                        </span>
                      ) : (
                        <span className="rounded-lg bg-blue-100 px-2 py-0.5 text-[10px] font-black uppercase text-[#162647]">
                          Freigeschaltet
                        </span>
                      )}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-display text-base sm:text-lg font-extrabold text-[#162647] leading-snug">
                      {setItem.titleDe}
                    </h3>
                    <p dir="rtl" className="text-xs font-semibold text-slate-500 mt-0.5">
                      {setItem.titleAr}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-0.5 text-[10px] font-bold text-slate-700">
                    <span className="rounded-md bg-slate-100 border border-slate-200/80 px-2 py-0.5">
                      Lesen 1–3 (75 Pkt.)
                    </span>
                    <span className="rounded-md bg-slate-100 border border-slate-200/80 px-2 py-0.5">
                      SB 1–2 (30 Pkt.)
                    </span>
                    <span className="rounded-md bg-slate-100 border border-slate-200/80 px-2 py-0.5">
                      Hören 1–3 (75 Pkt.)
                    </span>
                    <span className="rounded-md bg-slate-100 border border-slate-200/80 px-2 py-0.5">
                      Schreiben &amp; Sprechen
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  data-testid={`b1-spezial-open-btn-${setItem.setNumber}`}
                  onClick={() => handleOpenSet(setItem, 'lesen-1')}
                  className={`w-full h-10 inline-flex items-center justify-center gap-2 rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${
                    unlocked
                      ? 'bg-[#0F1B33] hover:bg-[#C81E1E] text-white'
                      : 'bg-white border border-amber-300 text-amber-900 hover:bg-amber-50'
                  }`}
                >
                  {unlocked ? (
                    <>
                      <span>Komplettes B1-Set starten</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Anmelden &amp; freischalten</span>
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
