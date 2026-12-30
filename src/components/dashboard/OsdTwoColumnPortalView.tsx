import {
  ArrowRight,
  BookA,
  BookOpen,
  Briefcase,
  ChevronDown,
  ChevronRight,
  ClipboardList,
  ExternalLink,
  FileDown,
  GraduationCap,
  Headphones,
  Lock,
  Menu,
  Mic,
  PenLine,
  Puzzle,
  Sparkles,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type { UserProfile } from '../../types/account';
import type { ExamCenterProvider } from '../../types/examCenter';
import type { LiveCefrLevel } from '../../types/liveAiGenerator';
import {
  getOsdDetailSpec,
  getOsdSidebarLevelGroups,
  HOME_OFFICIAL_EXAM_CARDS,
  type OsdPortalSelection,
} from '../../utils/osdPortalNavigationLogic';
import {
  getSelfStudyLevelAreas,
  type SelfStudyLevelAreaId,
} from '../../utils/selfStudyDrilldownLogic';
import { getOesdB2LesenHint } from '../../utils/examProviderModuleRules';
import { DirectShareLinkButton } from '../common/DirectShareLinkButton';
import { B1OesdSpezialCard } from '../oesdB1/B1OesdSpezialCard';
import { OesdB1PrepHubSection } from '../oesdB1/OesdB1PrepHubSection';
import { OesdB2ModelTestsSection } from '../oesdB2/OesdB2ModelTestsSection';
import { UnifiedEntryNavigator } from '../navigation/UnifiedEntryNavigator';

interface OsdTwoColumnPortalViewProps {
  currentUser: UserProfile | null;
  hasApprovedAccess: boolean;
  selection: OsdPortalSelection;
  onChangeSelection: (next: OsdPortalSelection) => void;
  onBackHome: () => void;
  onOpenPlacementTest?: () => void;
  onLaunchLevelArea: (level: LiveCefrLevel, area: SelfStudyLevelAreaId) => void;
  onLaunchExamProvider: (
    provider: ExamCenterProvider,
    level: LiveCefrLevel,
    skill?: 'hoeren' | 'lesen' | 'schreiben' | 'sprechen' | null
  ) => void;
  onLaunchAusbildungStudio: () => void;
  onOpenLeseprobe?: () => void;
  onOpenOralExaminer?: () => void;
  onOpenNewsroom?: () => void;
}

const EXAM_PROVIDER_ITEMS: readonly {
  provider: ExamCenterProvider;
  labelDe: string;
  subtitleDe: string;
  accentHex: string;
}[] = [
  {
    provider: 'telc',
    labelDe: 'telc',
    subtitleDe: 'telc Deutsch A1–B2 & Pflege',
    accentHex: '#DC2626',
  },
  {
    provider: 'goethe',
    labelDe: 'Goethe',
    subtitleDe: 'Goethe-Zertifikat A1–B2',
    accentHex: '#15803D',
  },
  {
    provider: 'oesd',
    labelDe: 'ÖSD',
    subtitleDe: 'ZA1 · ZA2 · ZB1 · ZB2 / PMB',
    accentHex: '#0F2B5B',
  },
];

const EXAM_SELECTOR_LEVELS: readonly LiveCefrLevel[] = ['A1', 'A2', 'B1', 'B2'];

function renderAreaIcon(areaId: SelfStudyLevelAreaId) {
  switch (areaId) {
    case 'grammatik':
      return <Puzzle className="h-4 w-4" aria-hidden="true" />;
    case 'wortschatz':
      return <BookA className="h-4 w-4" aria-hidden="true" />;
    case 'hoeren':
      return <Headphones className="h-4 w-4" aria-hidden="true" />;
    case 'lesen':
      return <BookOpen className="h-4 w-4" aria-hidden="true" />;
    case 'schreiben':
      return <PenLine className="h-4 w-4" aria-hidden="true" />;
    case 'sprechen':
      return <Mic className="h-4 w-4" aria-hidden="true" />;
    case 'pruefungstraining':
      return <GraduationCap className="h-4 w-4" aria-hidden="true" />;
    case 'uebungsblaetter':
      return <ClipboardList className="h-4 w-4" aria-hidden="true" />;
  }
}

export function OsdTwoColumnPortalView({
  currentUser,
  hasApprovedAccess,
  selection,
  onChangeSelection,
  onBackHome,
  onOpenPlacementTest,
  onLaunchLevelArea,
  onLaunchExamProvider,
  onLaunchAusbildungStudio,
  onOpenLeseprobe,
  onOpenOralExaminer,
  onOpenNewsroom,
}: OsdTwoColumnPortalViewProps) {
  const sidebarGroups = useMemo(
    () => getOsdSidebarLevelGroups(currentUser),
    [currentUser]
  );

  const detailSpec = useMemo(() => getOsdDetailSpec(selection), [selection]);

  const activeLevelForExpand: LiveCefrLevel | null =
    selection.kind === 'level-overview' || selection.kind === 'level-area'
      ? selection.level
      : null;

  const [expandedLevels, setExpandedLevels] = useState<Record<string, boolean>>(() =>
    activeLevelForExpand ? { [activeLevelForExpand]: true } : {}
  );
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  useEffect(() => {
    if (activeLevelForExpand) {
      setExpandedLevels({ [activeLevelForExpand]: true });
    } else {
      setExpandedLevels({});
    }
  }, [activeLevelForExpand]);

  const handleSelectAndCloseMobile = (next: OsdPortalSelection) => {
    onChangeSelection(next);
    setMobileSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const toggleLevelExpand = (level: LiveCefrLevel) => {
    setExpandedLevels((prev) => ({ ...prev, [level]: !prev[level] }));
  };

  const levelAreas = useMemo(
    () =>
      selection.kind === 'level-overview'
        ? getSelfStudyLevelAreas(selection.level)
        : [],
    [selection]
  );

  const handlePrimaryCtaClick = () => {
    if (selection.kind === 'exam-provider') {
      onLaunchExamProvider(selection.provider, selection.level, null);
      return;
    }
    if (selection.kind === 'exams-overview') {
      onLaunchExamProvider('telc', 'B1', null);
      return;
    }
    if (selection.kind === 'ausbildung-studio') {
      onLaunchAusbildungStudio();
      return;
    }
    if (selection.kind === 'level-area') {
      onLaunchLevelArea(selection.level, selection.area);
      return;
    }
    onLaunchLevelArea(selection.level, 'pruefungstraining');
  };

  const handlePdfWorksheetsClick = () => {
    if (onOpenLeseprobe) {
      onOpenLeseprobe();
      return;
    }
    if (selection.kind === 'level-overview' || selection.kind === 'level-area') {
      onLaunchLevelArea(selection.level, 'uebungsblaetter');
      return;
    }
    onLaunchLevelArea('A1', 'uebungsblaetter');
  };

  return (
    <div
      data-testid="osd-two-column-portal"
      aria-label={detailSpec.heroTitleDe}
      className="w-full"
    >
      {/* 4. HERO-BANNER DER JEWEILIGEN UNTERSEITE (HELLES GRAU-WEISS MIT SANFTEM VERLAUF) */}
      <section
        data-testid="osd-subpage-hero-banner"
        className="w-full border-b border-slate-200 bg-gradient-to-b from-[#EDF2F7] via-[#F4F7FB] to-[#F8FAFC]"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-6 sm:py-8 space-y-3">
          {/* Breadcrumb + Direktlink teilen */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <nav
              aria-label="Breadcrumb"
              data-testid="osd-portal-breadcrumb"
              className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-500"
            >
              <button
                type="button"
                onClick={onBackHome}
                className="hover:text-[#0F2B5B] transition-colors cursor-pointer"
              >
                Start
              </button>
              {detailSpec.breadcrumbSegments.map((seg, idx) => {
                const isLast = idx === detailSpec.breadcrumbSegments.length - 1;
                return (
                  <span
                    key={`${seg.label}-${idx}`}
                    className="inline-flex items-center gap-1.5"
                  >
                    <ChevronRight
                      className="h-3.5 w-3.5 text-slate-400"
                      aria-hidden="true"
                    />
                    {seg.selection && !isLast ? (
                      <button
                        type="button"
                        onClick={() => handleSelectAndCloseMobile(seg.selection!)}
                        className="hover:text-[#0F2B5B] transition-colors cursor-pointer"
                      >
                        {seg.label}
                      </button>
                    ) : (
                      <span
                        className={
                          isLast ? 'font-extrabold text-[#0F2B5B]' : ''
                        }
                      >
                        {seg.label}
                      </span>
                    )}
                  </span>
                );
              })}
            </nav>

            <DirectShareLinkButton
              path={detailSpec.directPath}
              shareTitle={`GoGermany.club · ${detailSpec.heroTitleDe}`}
              variant="light"
              size="sm"
              showShareButton
              testId="osd-portal-copy-link-btn"
            />
          </div>

          <div className="space-y-1.5 max-w-3xl">
            <h1
              data-testid="osd-detail-title"
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#0F2B5B] leading-tight text-balance"
            >
              {detailSpec.heroTitleDe}
            </h1>
            <p
              data-testid="osd-hero-subtitle"
              className="text-sm sm:text-[15px] font-medium text-slate-600 leading-relaxed"
            >
              {detailSpec.heroSubtitleDe}
            </p>
          </div>
        </div>
      </section>

      {/* 5. EINHEITLICHES ZWEI-SPALTEN-LAYOUT DARUNTER */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-7 sm:py-9">
        {/* Mobile Sidebar Drawer Toggle (< lg) */}
        <div className="lg:hidden mb-4">
          <button
            type="button"
            data-testid="osd-mobile-sidebar-toggle"
            aria-expanded={mobileSidebarOpen}
            onClick={() => setMobileSidebarOpen((prev) => !prev)}
            className="w-full min-h-[44px] flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-extrabold text-[#0F2B5B] shadow-xs cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2B5B]"
          >
            <span className="inline-flex items-center gap-2 min-w-0 truncate">
              {mobileSidebarOpen ? (
                <X className="h-4 w-4 text-[#0F2B5B] shrink-0" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4 text-[#0F2B5B] shrink-0" aria-hidden="true" />
              )}
              <span className="truncate">
                Menü: Niveaus, Bereiche &amp; Prüfungen
              </span>
            </span>
            <ChevronDown
              className={`h-4 w-4 text-[#0F2B5B] shrink-0 transition-transform ${
                mobileSidebarOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>
        </div>

        <div className="flex flex-col lg:flex-row items-start gap-6 lg:gap-7">
          {/* LINKE SEITENLEISTE (REINES WEISS MIT FEINEM RAHMEN #E2E8F0) */}
          <aside
            data-testid="osd-portal-sidebar"
            aria-label="Lern- und Prüfungsnavigation"
            className={`${
              mobileSidebarOpen ? 'block' : 'hidden'
            } lg:block w-full lg:w-[290px] xl:w-[305px] shrink-0 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-[0_2px_10px_rgba(15,43,91,0.05)] space-y-5`}
          >
            {/* Gruppe 1: Sprachniveaus A1–B2 (+ C1/C2 wenn freigeschaltet) */}
            <div className="space-y-1.5">
              <p className="px-2.5 text-[11px] font-extrabold tracking-wide text-slate-500">
                Sprachniveaus (A1–B2)
              </p>
              <div className="space-y-1">
                {sidebarGroups.map((group) => {
                  const isLevelOverviewActive =
                    selection.kind === 'level-overview' &&
                    selection.level === group.level;
                  const isLevelChildActive =
                    selection.kind === 'level-area' &&
                    selection.level === group.level;
                  const isExpanded = Boolean(expandedLevels[group.level]);

                  return (
                    <div key={group.level} className="space-y-0.5">
                      <div
                        className={`flex items-center gap-1 rounded-xl pr-1 transition-colors ${
                          isLevelOverviewActive
                            ? 'bg-[#EFF6FF] border-l-[3px] border-l-[#0F2B5B]'
                            : isLevelChildActive
                              ? 'bg-slate-50'
                              : 'hover:bg-slate-50'
                        }`}
                      >
                        <button
                          type="button"
                          data-testid={`osd-sidebar-level-${group.level}`}
                          onClick={() => {
                            setExpandedLevels({ [group.level]: true });
                            handleSelectAndCloseMobile({
                              kind: 'level-overview',
                              level: group.level,
                            });
                          }}
                          className={`flex-1 min-h-[40px] flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-sm transition-colors cursor-pointer ${
                            isLevelOverviewActive
                              ? 'font-extrabold text-[#0F2B5B]'
                              : isLevelChildActive
                                ? 'font-extrabold text-[#0F2B5B]'
                                : 'font-semibold text-slate-700 hover:text-[#0F2B5B]'
                          }`}
                        >
                          <span
                            style={{
                              backgroundColor: group.badgeBgHex,
                              color: group.code === 'A2' ? '#0F2B5B' : '#FFFFFF',
                            }}
                            className="inline-flex h-6 min-w-[30px] items-center justify-center rounded-md px-1.5 text-[11px] font-black tabular-nums shrink-0"
                          >
                            {group.code}
                          </span>
                          <span className="truncate">{group.examCodeLabel}</span>
                        </button>

                        <button
                          type="button"
                          data-testid={`osd-sidebar-expand-${group.level}`}
                          aria-label={`${group.level} Bereiche ${isExpanded ? 'zuklappen' : 'aufklappen'}`}
                          aria-expanded={isExpanded}
                          onClick={() => toggleLevelExpand(group.level)}
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-[#0F2B5B] transition-colors cursor-pointer"
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform ${
                              isExpanded ? 'rotate-180 text-[#0F2B5B]' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      </div>

                      {isExpanded && (
                        <div
                          data-testid={`osd-sidebar-areas-${group.level}`}
                          className="pl-2.5 pr-1 pb-1.5 pt-0.5 space-y-0.5"
                        >
                          {group.areas.map((area) => {
                            const isAreaActive =
                              selection.kind === 'level-area' &&
                              selection.level === group.level &&
                              selection.area === area.id;

                            return (
                              <button
                                key={area.id}
                                type="button"
                                data-testid={`osd-sidebar-area-${group.level}-${area.id}`}
                                onClick={() =>
                                  handleSelectAndCloseMobile({
                                    kind: 'level-area',
                                    level: group.level,
                                    area: area.id,
                                  })
                                }
                                className={`w-full min-h-[36px] flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors cursor-pointer ${
                                  isAreaActive
                                    ? 'bg-[#EFF6FF] border-l-[3px] border-l-[#D4AF37] font-extrabold text-[#0F2B5B]'
                                    : 'font-semibold text-slate-600 hover:bg-slate-50 hover:text-[#0F2B5B]'
                                }`}
                              >
                                <span className="inline-flex items-center gap-2 min-w-0">
                                  <span
                                    className={
                                      isAreaActive
                                        ? 'text-[#0F2B5B]'
                                        : 'text-slate-400'
                                    }
                                  >
                                    {renderAreaIcon(area.id)}
                                  </span>
                                  <span className="truncate">{area.labelDe}</span>
                                </span>
                                <span
                                  dir="rtl"
                                  lang="ar"
                                  className="text-[11px] font-medium text-slate-400 shrink-0"
                                >
                                  {area.labelAr}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Gruppe 2: Ausbildung-Studio */}
            <div className="pt-3.5 border-t border-slate-200 space-y-1.5">
              <p className="px-2.5 text-[11px] font-extrabold tracking-wide text-slate-500">
                Karriere &amp; Beruf
              </p>
              <button
                type="button"
                data-testid="osd-sidebar-ausbildung-studio"
                onClick={() =>
                  handleSelectAndCloseMobile({ kind: 'ausbildung-studio' })
                }
                className={`w-full min-h-[42px] flex items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-sm transition-colors cursor-pointer ${
                  selection.kind === 'ausbildung-studio'
                    ? 'bg-[#EFF6FF] border-l-[3px] border-l-[#D4AF37] font-extrabold text-[#0F2B5B]'
                    : 'font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#0F2B5B]'
                }`}
              >
                <span className="inline-flex items-center gap-2.5 min-w-0">
                  <span className="inline-flex h-6 w-7 shrink-0 items-center justify-center rounded-md bg-[#B45309] text-white">
                    <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="truncate">Ausbildung-Studio</span>
                </span>
                {!hasApprovedAccess && (
                  <Lock className="h-3.5 w-3.5 text-amber-600 shrink-0" aria-hidden="true" />
                )}
              </button>
            </div>

            {/* Gruppe 3: Prüfungen (telc, Goethe, ÖSD) */}
            <div className="pt-3.5 border-t border-slate-200 space-y-1.5">
              <p className="px-2.5 text-[11px] font-extrabold tracking-wide text-slate-500">
                Prüfungen (telc · Goethe · ÖSD)
              </p>
              <div className="space-y-1">
                {EXAM_PROVIDER_ITEMS.map((item) => {
                  const isProviderActive =
                    selection.kind === 'exam-provider' &&
                    selection.provider === item.provider;
                  return (
                    <button
                      key={item.provider}
                      type="button"
                      data-testid={`osd-sidebar-provider-${item.provider}`}
                      onClick={() =>
                        handleSelectAndCloseMobile({
                          kind: 'exam-provider',
                          provider: item.provider,
                          level:
                            selection.kind === 'exam-provider'
                              ? selection.level
                              : selection.kind === 'level-overview' ||
                                  selection.kind === 'level-area'
                                ? selection.level
                                : 'B1',
                        })
                      }
                      className={`w-full min-h-[42px] flex items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left transition-colors cursor-pointer ${
                        isProviderActive
                          ? 'bg-[#EFF6FF] border-l-[3px] border-l-[#0F2B5B] font-extrabold text-[#0F2B5B]'
                          : 'font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#0F2B5B]'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2.5 min-w-0">
                        <span
                          style={{ backgroundColor: item.accentHex }}
                          className="inline-flex h-6 min-w-[48px] items-center justify-center rounded-md px-1.5 text-[11px] font-black text-white shrink-0"
                        >
                          {item.labelDe}
                        </span>
                        <span className="text-xs truncate">{item.subtitleDe}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* RECHTER HAUPTBEREICH (DETAIL-KARTE AUF REINEM WEISS) */}
          <div
            data-testid="osd-portal-main"
            className="flex-1 min-w-0 w-full space-y-5"
          >
            {/* Einheitlicher Schnell-Einstieg (Einstufungstest · Stufen A1–B2 · B1/B2 ÖSD/telc/Goethe) */}
            <UnifiedEntryNavigator
              compact
              activeLevel={
                selection.kind === 'exam-provider' ||
                selection.kind === 'level-overview' ||
                selection.kind === 'level-area'
                  ? selection.level
                  : null
              }
              activeProvider={
                selection.kind === 'exam-provider' ? selection.provider : null
              }
              onStartPlacementTest={() => {
                if (onOpenPlacementTest) {
                  onOpenPlacementTest();
                } else {
                  onBackHome();
                }
              }}
              onSelectLevel={(lvl) =>
                handleSelectAndCloseMobile({ kind: 'level-overview', level: lvl })
              }
              onSelectExamProvider={(provider, lvl) =>
                handleSelectAndCloseMobile({
                  kind: 'exam-provider',
                  provider,
                  level: lvl,
                })
              }
            />

            {/* HAUPT-DETAIL-KARTE (BUCH-/MODUL-COVER + NIVEAU-BADGE + PRÜFUNGSZIEL DE/AR + 3 AKTIONS-BUTTONS) */}
            <article
              data-testid="osd-detail-goal-card"
              className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-[0_2px_12px_rgba(15,43,91,0.05)] space-y-5"
            >
              <div className="flex flex-col sm:flex-row items-start gap-5">
                {/* Kleines Buch-/Modul-Coverbild (editorial gestaltet im GoGermany/ÖSD-Heft-Stil) */}
                <div
                  data-testid="osd-detail-large-badge"
                  aria-hidden="true"
                  className="relative w-24 h-32 sm:w-28 sm:h-36 shrink-0 rounded-xl border border-slate-200 bg-gradient-to-br from-[#0F2B5B] via-[#143773] to-[#0A1F44] p-3 flex flex-col justify-between text-white shadow-sm overflow-hidden"
                >
                  <div
                    style={{ backgroundColor: detailSpec.badgeAccentHex }}
                    className="absolute inset-x-0 top-0 h-1.5"
                  />
                  <div className="space-y-1 pt-1">
                    <span className="block text-[9px] font-extrabold uppercase tracking-wider text-[#EAB308]">
                      GoGermany.club
                    </span>
                    <span className="block font-display text-sm font-black leading-tight text-white">
                      {detailSpec.coverLabelDe}
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <span
                      style={{
                        backgroundColor: detailSpec.badgeAccentHex,
                        color: detailSpec.badgeTextHex,
                      }}
                      className="inline-flex rounded px-1.5 py-0.5 text-[10px] font-black tabular-nums"
                    >
                      {detailSpec.badgeCode}
                    </span>
                    <span className="block text-[10px] font-medium text-slate-200 truncate">
                      {detailSpec.coverSubDe}
                    </span>
                  </div>
                </div>

                {/* Rechts daneben: Farbiges Niveau-Badge + Prüfungsziel/Lernziel + DE/AR Infotext */}
                <div className="flex-1 min-w-0 space-y-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      data-testid="osd-detail-level-badge"
                      style={{
                        backgroundColor: detailSpec.badgeAccentHex,
                        color: detailSpec.badgeTextHex,
                      }}
                      className="inline-flex h-6 items-center rounded-md px-2.5 text-xs font-extrabold tracking-tight tabular-nums"
                    >
                      {detailSpec.badgeCode}
                    </span>
                    <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#0F2B5B]">
                      {detailSpec.goalHeadingDe}
                    </h2>
                    <span
                      dir="rtl"
                      lang="ar"
                      className="text-xs sm:text-sm font-bold text-[#9A6F00]"
                    >
                      {detailSpec.goalHeadingAr}
                    </span>
                  </div>

                  <p className="text-sm sm:text-[15px] leading-relaxed text-slate-700">
                    {detailSpec.goalSummaryDe}
                  </p>

                  <p
                    dir="rtl"
                    lang="ar"
                    className="border-t border-slate-100 pt-3 text-sm sm:text-[15px] leading-relaxed font-semibold text-[#0F2B5B] text-right"
                  >
                    {detailSpec.goalSummaryAr}
                  </p>

                  {/* Unboxed Metadata-Fakten mit · Trenner */}
                  <div className="pt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500">
                    {detailSpec.keyFacts.map((fact, index) => (
                      <span key={fact} className="inline-flex items-center gap-2">
                        {index > 0 && <span aria-hidden="true">·</span>}
                        <span>{fact}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* 3 KLARE AKTIONS-BUTTONS DARUNTER: Gold (Hauptaktion) · Weiß mit Rahmen (Offizielle Infos ↗) · Dezent (Übungsblätter PDF) */}
              <div
                data-testid="osd-detail-action-buttons"
                className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3"
              >
                <button
                  type="button"
                  data-testid="osd-primary-cta-btn"
                  onClick={handlePrimaryCtaClick}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#EAB308] hover:bg-[#D4AF37] px-5 py-2.5 text-sm font-extrabold text-[#0F2B5B] shadow-xs transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2B5B]"
                >
                  <span>{detailSpec.primaryCtaDe}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href={detailSpec.officialInfoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="osd-official-info-btn"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white hover:border-[#0F2B5B] hover:bg-[#F8FAFC] px-4 py-2.5 text-sm font-bold text-[#0F2B5B] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2B5B]"
                >
                  <span>Offizielle Infos ({detailSpec.officialInfoHost})</span>
                  <ExternalLink className="h-4 w-4 text-slate-500" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  data-testid="osd-pdf-worksheets-btn"
                  onClick={handlePdfWorksheetsClick}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] hover:border-[#0F2B5B]/40 hover:bg-slate-100 px-4 py-2.5 text-sm font-bold text-slate-700 hover:text-[#0F2B5B] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2B5B]"
                >
                  <FileDown className="h-4 w-4 text-[#0F2B5B]" aria-hidden="true" />
                  <span>Übungsblätter (PDF)</span>
                </button>
              </div>

              {/* Niveau-Umschalter direkt bei Prüfungsanbietern (telc / Goethe / ÖSD) */}
              {selection.kind === 'exam-provider' && (
                <div
                  role="tablist"
                  aria-label="Prüfungsniveau wählen"
                  className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2"
                >
                  <span className="text-xs font-bold text-slate-500 mr-1">
                    Niveau wählen:
                  </span>
                  {EXAM_SELECTOR_LEVELS.map((lvl) => {
                    const active = selection.level === lvl;
                    const codeLabel =
                      selection.provider === 'oesd'
                        ? lvl === 'B2'
                          ? 'B2 – ZB2 / PMB'
                          : `${lvl} – Z${lvl}`
                        : `${selection.provider === 'telc' ? 'telc' : 'Goethe'} ${lvl}`;
                    return (
                      <button
                        key={lvl}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        data-testid={`osd-exam-level-tab-${lvl}`}
                        onClick={() =>
                          handleSelectAndCloseMobile({
                            kind: 'exam-provider',
                            provider: selection.provider,
                            level: lvl,
                          })
                        }
                        className={`min-h-[36px] rounded-lg border px-3 py-1.5 text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'border-[#0F2B5B] bg-[#0F2B5B] text-white'
                            : 'border-slate-200 bg-[#F8FAFC] text-slate-700 hover:border-[#0F2B5B]/50 hover:text-[#0F2B5B]'
                        }`}
                      >
                        {codeLabel}
                      </button>
                    );
                  })}
                </div>
              )}
            </article>

            {/* UNTERBEREICH: DIE PRÜFUNGEN ÜBERSICHT (TELC · GOETHE · ÖSD) */}
            {selection.kind === 'exams-overview' && (
              <div
                data-testid="osd-exams-overview-grid"
                className="grid grid-cols-1 md:grid-cols-3 gap-4"
              >
                {HOME_OFFICIAL_EXAM_CARDS.map((card) => (
                  <div
                    key={card.provider}
                    className={`rounded-2xl border bg-white p-5 flex flex-col justify-between gap-4 shadow-xs transition-all ${
                      card.highlighted
                        ? 'border-[#D4AF37] ring-1 ring-[#D4AF37]/30'
                        : 'border-slate-200 hover:border-[#0F2B5B]/40'
                    }`}
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          style={{ backgroundColor: card.badgeBgHex }}
                          className="inline-flex h-6 items-center rounded-md px-2 text-xs font-black text-white"
                        >
                          {card.levelBadge}
                        </span>
                        {card.highlightNoteDe && (
                          <span className="text-[11px] font-bold text-[#9A6F00]">
                            {card.highlightNoteDe}
                          </span>
                        )}
                      </div>
                      <h3 className="font-display text-lg font-extrabold text-[#0F2B5B]">
                        {card.titleDe}
                      </h3>
                      <p className="text-xs font-semibold text-slate-500">
                        {card.subtitleCodes}
                      </p>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {card.descriptionDe}
                      </p>
                      <p
                        dir="rtl"
                        lang="ar"
                        className="text-xs font-semibold text-[#0F2B5B] text-right pt-2 border-t border-slate-100"
                      >
                        {card.descriptionAr}
                      </p>
                    </div>
                    <div className="space-y-2 pt-2 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() =>
                          handleSelectAndCloseMobile({
                            kind: 'exam-provider',
                            provider: card.provider,
                            level: 'B1',
                          })
                        }
                        className="w-full min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0F2B5B] hover:bg-[#113264] px-3.5 py-2 text-xs font-extrabold text-white transition-colors cursor-pointer"
                      >
                        <span>{card.titleDe} öffnen</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      {card.provider === 'telc' && onOpenNewsroom && (
                        <button
                          type="button"
                          onClick={onOpenNewsroom}
                          className="w-full text-center text-xs font-bold text-[#B91C1C] hover:underline cursor-pointer py-1"
                        >
                          {card.telcNewsroomLinkLabelDe}
                        </button>
                      )}
                      {card.provider === 'oesd' && (
                        <button
                          type="button"
                          data-testid="osd-overview-oesd-b2-shortcut-btn"
                          onClick={() =>
                            handleSelectAndCloseMobile({
                              kind: 'exam-provider',
                              provider: 'oesd',
                              level: 'B2',
                            })
                          }
                          className="w-full text-center text-xs font-bold text-[#0F2B5B] hover:text-[#9A6F00] hover:underline cursor-pointer py-1"
                        >
                          ÖSD B2 – Test 1, Test 2 &amp; Test 3 öffnen →
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* UNTERBEREICH: NIVEAU-ÜBERSICHT — ALLE 8 BEREICHE */}
            {selection.kind === 'level-overview' && (
              <div className="space-y-3.5">
                <h3 className="font-display text-lg font-extrabold text-[#0F2B5B]">
                  Alle 8 Lern- &amp; Prüfungsbereiche für {selection.level}
                </h3>
                <div
                  data-testid={`osd-level-areas-grid-${selection.level}`}
                  className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5"
                >
                  {levelAreas.map((area) => {
                    const isExam = area.id === 'pruefungstraining';
                    return (
                      <button
                        key={area.id}
                        type="button"
                        data-testid={area.testId}
                        onClick={() =>
                          handleSelectAndCloseMobile({
                            kind: 'level-area',
                            level: selection.level,
                            area: area.id,
                          })
                        }
                        className={`group h-full flex flex-col justify-between gap-3.5 rounded-2xl border bg-white p-4 text-left shadow-xs transition-all cursor-pointer hover:-translate-y-0.5 hover:shadow-md ${
                          isExam
                            ? 'border-red-200 hover:border-[#DC2626]'
                            : 'border-slate-200 hover:border-[#0F2B5B]/50'
                        }`}
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`inline-flex h-9 w-9 items-center justify-center rounded-xl ${
                                isExam
                                  ? 'bg-red-50 text-[#DC2626]'
                                  : 'bg-[#EFF6FF] text-[#0F2B5B]'
                              }`}
                            >
                              {renderAreaIcon(area.id)}
                            </span>
                            <span className="text-xs font-extrabold text-slate-400 tabular-nums">
                              {selection.level}
                            </span>
                          </div>
                          <div>
                            <h4 className="font-display text-sm sm:text-base font-extrabold text-[#0F2B5B] leading-snug">
                              {area.titleDe}
                            </h4>
                            <p
                              dir="rtl"
                              lang="ar"
                              className="text-xs font-semibold text-[#9A6F00] text-left"
                            >
                              {area.titleAr}
                            </p>
                          </div>
                          <p className="text-xs text-slate-600 leading-relaxed">
                            {area.subtitleDe}
                          </p>
                        </div>
                        <span
                          className={`pt-2.5 border-t border-slate-100 inline-flex items-center justify-between text-xs font-extrabold ${
                            isExam
                              ? 'text-[#DC2626]'
                              : 'text-[#0F2B5B] group-hover:text-[#9A6F00]'
                          }`}
                        >
                          <span>Öffnen</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* UNTERBEREICH: NIVEAU-BEREICH (Z.B. A1 – GRAMMATIK) */}
            {selection.kind === 'level-area' && (
              <div
                data-testid={`osd-area-action-grid-${selection.level}-${selection.area}`}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                <button
                  type="button"
                  data-testid="osd-area-exam-shortcut-btn"
                  onClick={() =>
                    handleSelectAndCloseMobile({
                      kind: 'exam-provider',
                      provider: 'telc',
                      level: selection.level,
                    })
                  }
                  className="group rounded-2xl border border-slate-200 bg-white hover:border-[#0F2B5B]/50 p-5 text-left shadow-xs transition-all cursor-pointer flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-[#DC2626]">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-base sm:text-lg font-extrabold text-[#0F2B5B]">
                      Prüfungsformate für {selection.level} (telc · Goethe · ÖSD)
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      Wechsle direkt zu den offiziellen Modelltests und Prüfungsteilen für{' '}
                      {selection.level}.
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold text-[#0F2B5B] group-hover:text-[#9A6F00]">
                    <span>Prüfungen anzeigen</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    handleSelectAndCloseMobile({
                      kind: 'level-overview',
                      level: selection.level,
                    })
                  }
                  className="group rounded-2xl border border-slate-200 bg-white hover:border-[#0F2B5B]/50 p-5 text-left shadow-xs transition-all cursor-pointer flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF6FF] font-display text-sm font-black text-[#0F2B5B]">
                      {selection.level}
                    </span>
                    <h3 className="font-display text-base sm:text-lg font-extrabold text-[#0F2B5B]">
                      Alle 8 Bereiche für {selection.level}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      Zurück zur vollständigen Übersicht aller Lernbereiche für Niveau{' '}
                      {selection.level}.
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold text-[#0F2B5B] group-hover:text-[#9A6F00]">
                    <span>Zur {selection.level}-Übersicht</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>
              </div>
            )}

            {/* UNTERBEREICH: PRÜFUNGSANBIETER — 4 OFFIZIELLE PRÜFUNGSTEILE (LESEN, HÖREN, SCHREIBEN, SPRECHEN) */}
            {selection.kind === 'exam-provider' && (
              <div
                data-testid={`osd-exam-provider-actions-${selection.provider}-${selection.level}`}
                className="space-y-4"
              >
                {selection.provider === 'oesd' && selection.level === 'B1' && (
                  <B1OesdSpezialCard
                    variant="prominent"
                    testId="osd-portal-b1-oesd-spezial-card"
                    onOpen={() => onLaunchExamProvider('oesd', 'B1', null)}
                  />
                )}

                {selection.provider === 'oesd' && selection.level === 'B2' && (
                  <OesdB2ModelTestsSection />
                )}

                <h3 className="font-display text-lg font-extrabold text-[#0F2B5B]">
                  Prüfungsteile trainieren ({detailSpec.heroTitleDe})
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5">
                  {(
                    [
                      {
                        skill: 'lesen' as const,
                        title: 'Lesen',
                        ar: 'القراءة',
                        icon: <BookOpen className="h-4 w-4" aria-hidden="true" />,
                      },
                      {
                        skill: 'hoeren' as const,
                        title: 'Hören',
                        ar: 'الاستماع',
                        icon: <Headphones className="h-4 w-4" aria-hidden="true" />,
                      },
                      {
                        skill: 'schreiben' as const,
                        title: 'Schreiben',
                        ar: 'الكتابة',
                        icon: <PenLine className="h-4 w-4" aria-hidden="true" />,
                      },
                      {
                        skill: 'sprechen' as const,
                        title: 'Sprechen',
                        ar: 'المحادثة',
                        icon: <Mic className="h-4 w-4" aria-hidden="true" />,
                      },
                    ] as const
                  ).map((part) => {
                    const lesenHint = getOesdB2LesenHint(
                      selection.provider,
                      selection.level,
                      part.skill
                    );
                    return (
                      <button
                        key={part.skill}
                        type="button"
                        data-testid={`osd-exam-skill-${selection.provider}-${selection.level}-${part.skill}`}
                        onClick={() => {
                          if (
                            selection.provider !== 'oesd' &&
                            part.skill === 'sprechen' &&
                            (selection.level === 'B1' || selection.level === 'B2') &&
                            currentUser &&
                            onOpenOralExaminer
                          ) {
                            onOpenOralExaminer();
                            return;
                          }
                          onLaunchExamProvider(
                            selection.provider,
                            selection.level,
                            part.skill
                          );
                        }}
                        className="group rounded-2xl border border-slate-200 bg-white hover:border-[#0F2B5B]/55 hover:shadow-md p-4 text-left shadow-xs transition-all cursor-pointer flex flex-col justify-between gap-3"
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#0F2B5B]">
                              {part.icon}
                            </span>
                            <span className="text-xs font-extrabold text-slate-400">
                              {selection.level}
                            </span>
                          </div>
                          <div>
                            <p className="font-display text-base font-extrabold text-[#0F2B5B]">
                              {part.title}
                            </p>
                            <p
                              dir="rtl"
                              lang="ar"
                              className="text-xs font-semibold text-[#9A6F00] text-left"
                            >
                              {part.ar}
                            </p>
                          </div>
                          {lesenHint && (
                            <p
                              data-testid="osd-oesd-b2-lesen-note"
                              className="rounded-xl border border-amber-200/90 bg-amber-50/90 px-2.5 py-2 text-[11px] font-semibold leading-relaxed text-[#78350F]"
                            >
                              {lesenHint}
                            </p>
                          )}
                        </div>
                        <span className="inline-flex items-center justify-between text-xs font-extrabold text-[#0F2B5B] group-hover:text-[#9A6F00] pt-2 border-t border-slate-100">
                          <span>Teil starten</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      </button>
                    );
                  })}
                </div>

                {selection.provider === 'oesd' && selection.level === 'B1' && (
                  <div className="pt-2">
                    <OesdB1PrepHubSection />
                  </div>
                )}
              </div>
            )}

            {/* UNTERBEREICH: AUSBILDUNG-STUDIO */}
            {selection.kind === 'ausbildung-studio' && (
              <div
                data-testid="osd-ausbildung-actions"
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                <button
                  type="button"
                  data-testid="osd-launch-ausbildung-studio-btn"
                  onClick={onLaunchAusbildungStudio}
                  className="group rounded-2xl border border-[#D4AF37]/60 bg-white hover:border-[#D4AF37] hover:shadow-md p-5 text-left shadow-xs transition-all cursor-pointer flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-[#B45309]">
                        <Briefcase className="h-5 w-5" aria-hidden="true" />
                      </span>
                      {!hasApprovedAccess && (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-[#9A6F00]">
                          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Freischaltung</span>
                        </span>
                      )}
                    </div>
                    <h3 className="font-display text-lg font-extrabold text-[#0F2B5B]">
                      Ausbildung-Studio komplett öffnen
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      Berufe &amp; Gehälter, offizielle Portale &amp; Adressen, Bewerbungs- &amp;
                      Lebenslauf-Studio sowie der Interview-Trainer.
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-sm font-extrabold text-[#0F2B5B] group-hover:text-[#9A6F00]">
                    <span>Studio starten</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    handleSelectAndCloseMobile({ kind: 'level-overview', level: 'B2' })
                  }
                  className="group rounded-2xl border border-slate-200 bg-white hover:border-[#0F2B5B]/50 hover:shadow-md p-5 text-left shadow-xs transition-all cursor-pointer flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#0F2B5B]">
                      <Sparkles className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-lg font-extrabold text-[#0F2B5B]">
                      Deutsch B1 / B2 für Ausbildung &amp; Pflege
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      Bereite dich parallel sprachlich mit unserem B2-Training und den offiziellen
                      Prüfungsmodellen vor.
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-sm font-extrabold text-[#0F2B5B] group-hover:text-[#9A6F00]">
                    <span>Zu Niveau B2 wechseln</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>
              </div>
            )}

            {/* OFFIZIELLE MODELLSÄTZE & EXTERNE QUELLEN */}
            {detailSpec.officialResources.length > 0 && (
              <div
                data-testid="osd-official-resources"
                className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-3"
              >
                <p className="text-xs font-extrabold text-slate-500">
                  Offizielle Modellsätze &amp; Originalquellen
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {detailSpec.officialResources.map((res) => (
                    <a
                      key={res.url}
                      href={res.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] items-center gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] hover:border-[#0F2B5B] hover:text-[#0F2B5B] px-3.5 py-2 text-xs font-bold text-slate-700 transition-colors"
                    >
                      <span>{res.labelDe}</span>
                      <ExternalLink
                        className="h-3.5 w-3.5 text-[#0F2B5B]"
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
