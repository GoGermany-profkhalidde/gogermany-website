import {
  ArrowLeft,
  ArrowRight,
  BookA,
  BookOpen,
  Briefcase,
  ChevronRight,
  ClipboardList,
  GraduationCap,
  Headphones,
  Lock,
  Mic,
  PenLine,
  Puzzle,
} from 'lucide-react';
import { useMemo } from 'react';
import type { UserProfile } from '../../types/account';
import type { LiveCefrLevel } from '../../types/liveAiGenerator';
import {
  PUBLIC_ROUTE_PATHS,
  serializePublicRoutePath,
} from '../../utils/publicRouteLogic';
import {
  getSelfStudyLevelAreas,
  getSelfStudyLevelMeta,
  getSelfStudyStage1Tiles,
  type SelfStudyLevelAreaId,
} from '../../utils/selfStudyDrilldownLogic';
import { DirectShareLinkButton } from '../common/DirectShareLinkButton';

interface SelfStudyDrilldownViewProps {
  currentUser: UserProfile | null;
  hasApprovedAccess: boolean;
  selectedLevel: LiveCefrLevel | null;
  onSelectLevel: (level: LiveCefrLevel | null) => void;
  onBackHome: () => void;
  onOpenAusbildungStudio: () => void;
  onSelectLevelArea: (level: LiveCefrLevel, area: SelfStudyLevelAreaId) => void;
}

function renderAreaIcon(areaId: SelfStudyLevelAreaId) {
  switch (areaId) {
    case 'grammatik':
      return <Puzzle className="h-5 w-5" aria-hidden="true" />;
    case 'wortschatz':
      return <BookA className="h-5 w-5" aria-hidden="true" />;
    case 'hoeren':
      return <Headphones className="h-5 w-5" aria-hidden="true" />;
    case 'lesen':
      return <BookOpen className="h-5 w-5" aria-hidden="true" />;
    case 'schreiben':
      return <PenLine className="h-5 w-5" aria-hidden="true" />;
    case 'sprechen':
      return <Mic className="h-5 w-5" aria-hidden="true" />;
    case 'pruefungstraining':
      return <GraduationCap className="h-5 w-5" aria-hidden="true" />;
    case 'uebungsblaetter':
      return <ClipboardList className="h-5 w-5" aria-hidden="true" />;
  }
}

export function SelfStudyDrilldownView({
  currentUser,
  hasApprovedAccess,
  selectedLevel,
  onSelectLevel,
  onBackHome,
  onOpenAusbildungStudio,
  onSelectLevelArea,
}: SelfStudyDrilldownViewProps) {
  const stage1Tiles = useMemo(
    () => getSelfStudyStage1Tiles(currentUser),
    [currentUser]
  );

  const stage2LevelMeta = useMemo(
    () => (selectedLevel ? getSelfStudyLevelMeta(selectedLevel) : null),
    [selectedLevel]
  );

  const stage2Areas = useMemo(
    () => (selectedLevel ? getSelfStudyLevelAreas(selectedLevel) : []),
    [selectedLevel]
  );

  /* =========================================================================
   * STUFE 2: GEWÄHLTES NIVEAU (z. B. A1 – ALLE BEREICHE)
   * ========================================================================= */
  if (selectedLevel && stage2LevelMeta) {
    const levelDirectPath = serializePublicRoutePath({
      kind: 'learn-workspace',
      level: selectedLevel,
    });

    return (
      <section
        data-testid={`self-study-level-detail-${selectedLevel}`}
        aria-label={`${selectedLevel} – Alle Bereiche`}
        className="space-y-6"
      >
        {/* Top Action Bar: Breadcrumb + Zurück zu den Niveaus + Link kopieren */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              data-testid="self-study-back-to-levels-btn"
              onClick={() => {
                onSelectLevel(null);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] hover:bg-white/12 hover:border-[#FBBF24]/60 px-4 py-2 text-xs sm:text-sm font-extrabold text-slate-100 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
            >
              <ArrowLeft className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
              <span>Zurück zu den Niveaus</span>
            </button>

            <nav
              aria-label="Breadcrumb"
              data-testid="self-study-breadcrumb"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-slate-300"
            >
              <button
                type="button"
                onClick={() => {
                  onSelectLevel(null);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="hover:text-[#FBBF24] transition-colors cursor-pointer whitespace-nowrap"
              >
                Deutsch selber lernen
              </button>
              <ChevronRight className="h-3.5 w-3.5 text-slate-500 shrink-0" aria-hidden="true" />
              <span className="font-extrabold text-[#FBBF24] whitespace-nowrap">
                {selectedLevel}
              </span>
            </nav>
          </div>

          <DirectShareLinkButton
            path={levelDirectPath}
            shareTitle={`GoGermany · ${selectedLevel} – Alle Bereiche`}
            variant="dark"
            size="sm"
            showShareButton
            testId={`self-study-level-copy-link-${selectedLevel}`}
          />
        </div>

        {/* Clean Level Header */}
        <div className="rounded-2xl border border-[#FBBF24]/25 bg-[#1E293B]/90 p-5 sm:p-6 shadow-[0_10px_26px_rgba(0,0,0,0.26)] space-y-2">
          <p className="text-xs font-bold text-slate-400">
            Deutsch selber lernen · {stage2LevelMeta.titleDe}
          </p>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h1
              data-testid="self-study-level-heading"
              className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white"
            >
              {selectedLevel} – Alle Bereiche
            </h1>
            <p
              dir="rtl"
              lang="ar"
              className="text-sm sm:text-base font-bold text-[#FBBF24]"
            >
              {stage2LevelMeta.titleAr} · جميع أقسام {selectedLevel}
            </p>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
            Wähle direkt den gewünschten Bereich für Niveau {selectedLevel} aus – alle Übungen und
            Prüfungen hier sind gezielt auf {selectedLevel} abgestimmt.
          </p>
        </div>

        {/* 8 Level-Specific Area Tiles */}
        <div
          data-testid={`self-study-areas-grid-${selectedLevel}`}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {stage2Areas.map((area) => {
            const isExam = area.id === 'pruefungstraining';
            return (
              <button
                key={area.id}
                type="button"
                data-testid={area.testId}
                onClick={() => onSelectLevelArea(selectedLevel, area.id)}
                className={`group h-full flex flex-col justify-between gap-4 rounded-2xl border p-5 text-left transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] hover:-translate-y-0.5 ${
                  isExam
                    ? 'border-[#F87171]/35 bg-[#1E293B]/95 hover:bg-[#243249] hover:border-[#F87171]/75 shadow-[0_10px_26px_rgba(0,0,0,0.28)]'
                    : 'border-white/12 bg-[#1E293B]/95 hover:bg-[#243249] hover:border-[#FBBF24]/65 shadow-[0_10px_26px_rgba(0,0,0,0.26)]'
                }`}
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                        isExam
                          ? 'bg-[#0F172A] text-[#F87171] border-[#F87171]/35'
                          : 'bg-[#0F172A] text-[#FBBF24] border-[#FBBF24]/30'
                      }`}
                    >
                      {renderAreaIcon(area.id)}
                    </span>
                    <span className="text-xs font-extrabold text-slate-400 tabular-nums">
                      {selectedLevel}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h2 className="font-display text-base sm:text-lg font-extrabold text-white leading-snug">
                      {area.titleDe}
                    </h2>
                    <p
                      dir="rtl"
                      lang="ar"
                      className="text-xs sm:text-sm font-bold text-[#FBBF24] text-left leading-snug"
                    >
                      {area.titleAr}
                    </p>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {area.subtitleDe}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2 text-xs font-extrabold">
                  <span
                    className={
                      isExam
                        ? 'text-[#F87171] group-hover:text-white transition-colors'
                        : 'text-[#FBBF24] group-hover:text-white transition-colors'
                    }
                  >
                    {area.ctaDe}
                  </span>
                  <ArrowRight
                    className={`h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 ${
                      isExam ? 'text-[#F87171]' : 'text-[#FBBF24]'
                    }`}
                    aria-hidden="true"
                  />
                </div>
              </button>
            );
          })}
        </div>
      </section>
    );
  }

  /* =========================================================================
   * STUFE 1: NIVEAUS (A1–B2 [+ OPTIONAL C1/C2]) + AUSBILDUNG-STUDIO
   * ========================================================================= */
  return (
    <section
      data-testid="home-self-study-view"
      aria-label="Deutsch selber lernen — Niveaus und Ausbildung-Studio"
      className="space-y-6"
    >
      {/* Top Bar: ← Zurück zur Startseite + Link kopieren */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          data-testid="self-study-back-btn"
          onClick={onBackHome}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] hover:bg-white/12 hover:border-[#FBBF24]/60 px-4 py-2 text-xs sm:text-sm font-extrabold text-slate-100 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
        >
          <ArrowLeft className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
          <span>Zurück zur Startseite</span>
        </button>

        <DirectShareLinkButton
          path={PUBLIC_ROUTE_PATHS.selfStudy}
          shareTitle="GoGermany · Deutsch selber lernen"
          variant="dark"
          size="sm"
          showShareButton
          testId="self-study-copy-link-btn"
        />
      </div>

      {/* Stage 1 Intro Header */}
      <div className="rounded-2xl border border-white/12 bg-[#1E293B]/90 p-5 sm:p-6 shadow-[0_10px_26px_rgba(0,0,0,0.26)] space-y-2">
        <p className="text-xs font-bold text-slate-400">
          Selbststudium · Sprachniveaus &amp; Karriere
        </p>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Deutsch selber lernen
          </h1>
          <p
            dir="rtl"
            lang="ar"
            className="text-sm sm:text-base font-bold text-[#FBBF24]"
          >
            تعلم الألمانية ذاتيًا
          </p>
        </div>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
          Wähle zuerst dein Sprachniveau aus, um gezielt alle Bereiche zu öffnen – oder starte direkt
          im Ausbildung-Studio für deinen Weg nach Deutschland.
        </p>
      </div>

      {/* Equal-Sized Clickable Tiles Grid: A1, A2, B1, B2 (+ optional C1/C2) + Ausbildung-Studio */}
      <div
        data-testid="self-study-stage1-grid"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {stage1Tiles.map((tile) => {
          if (tile.kind === 'ausbildung-studio') {
            return (
              <button
                key={tile.id}
                type="button"
                data-testid={tile.testId}
                onClick={onOpenAusbildungStudio}
                className="group h-full flex flex-col justify-between gap-5 rounded-2xl border border-[#FBBF24]/45 bg-gradient-to-br from-[#1E293B] via-[#1B2538] to-[#172033] p-5 sm:p-6 text-left shadow-[0_10px_28px_rgba(0,0,0,0.3)] hover:border-[#FBBF24] hover:bg-[#243249] hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(251,191,36,0.14)] transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#FBBF24]/45 bg-[#0F172A] text-[#FBBF24]">
                      <Briefcase className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-bold text-[#FBBF24] inline-flex items-center gap-1">
                      {!hasApprovedAccess && (
                        <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>Karriere &amp; Beruf</span>
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h2 className="font-display text-xl font-extrabold tracking-tight text-white leading-snug">
                      {tile.titleDe}
                    </h2>
                    <p
                      dir="rtl"
                      lang="ar"
                      className="text-sm font-bold text-[#FBBF24] text-left leading-snug"
                    >
                      {tile.titleAr}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {tile.subtitleDe}
                  </p>
                </div>

                <div className="pt-3.5 border-t border-white/10 flex items-center justify-between gap-2 text-xs sm:text-sm font-extrabold text-[#FBBF24] group-hover:text-white transition-colors">
                  <span>{tile.ctaDe}</span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </button>
            );
          }

          return (
            <button
              key={tile.id}
              type="button"
              data-testid={tile.testId}
              onClick={() => {
                onSelectLevel(tile.level);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group h-full flex flex-col justify-between gap-5 rounded-2xl border border-white/12 bg-[#1E293B]/95 p-5 sm:p-6 text-left shadow-[0_10px_28px_rgba(0,0,0,0.28)] hover:bg-[#243249] hover:border-[#FBBF24]/70 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(0,0,0,0.38)] transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex h-12 min-w-[48px] px-2.5 shrink-0 items-center justify-center rounded-xl border border-[#FBBF24]/35 bg-[#0F172A] font-display text-lg font-black text-[#FBBF24] tabular-nums">
                    {tile.code}
                  </span>
                  <span className="text-xs font-bold text-slate-400">
                    8 Bereiche
                  </span>
                </div>

                <div className="space-y-1">
                  <h2 className="font-display text-xl font-extrabold tracking-tight text-white leading-snug">
                    {tile.titleDe}
                  </h2>
                  <p
                    dir="rtl"
                    lang="ar"
                    className="text-sm font-bold text-[#FBBF24] text-left leading-snug"
                  >
                    {tile.titleAr}
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {tile.subtitleDe}
                </p>
              </div>

              <div className="pt-3.5 border-t border-white/10 flex items-center justify-between gap-2 text-xs sm:text-sm font-extrabold text-[#FBBF24] group-hover:text-white transition-colors">
                <span>{tile.ctaDe}</span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
