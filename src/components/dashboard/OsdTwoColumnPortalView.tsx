import {
  ArrowRight,
  BookA,
  BookOpen,
  Briefcase,
  ChevronDown,
  ChevronRight,
  ClipboardList,
  ExternalLink,
  FileText,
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
  type OsdPortalSelection,
} from '../../utils/osdPortalNavigationLogic';
import {
  getSelfStudyLevelAreas,
  type SelfStudyLevelAreaId,
} from '../../utils/selfStudyDrilldownLogic';
import { DirectShareLinkButton } from '../common/DirectShareLinkButton';

interface OsdTwoColumnPortalViewProps {
  currentUser: UserProfile | null;
  hasApprovedAccess: boolean;
  selection: OsdPortalSelection;
  onChangeSelection: (next: OsdPortalSelection) => void;
  onBackHome: () => void;
  onLaunchLevelArea: (level: LiveCefrLevel, area: SelfStudyLevelAreaId) => void;
  onLaunchExamProvider: (
    provider: ExamCenterProvider,
    level: LiveCefrLevel,
    skill?: 'hoeren' | 'lesen' | 'schreiben' | 'sprechen' | null
  ) => void;
  onLaunchAusbildungStudio: () => void;
  onOpenLeseprobe?: () => void;
  onOpenOralExaminer?: () => void;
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
    subtitleDe: 'telc Deutsch A1–B2 & Spezial',
    accentHex: '#EF4444',
  },
  {
    provider: 'goethe',
    labelDe: 'Goethe',
    subtitleDe: 'Goethe-Zertifikat A1–B2',
    accentHex: '#22C55E',
  },
  {
    provider: 'oesd',
    labelDe: 'ÖSD',
    subtitleDe: 'ZA1 · ZA2 · ZB1 · ZB2 / PMB',
    accentHex: '#3B82F6',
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
  onLaunchLevelArea,
  onLaunchExamProvider,
  onLaunchAusbildungStudio,
  onOpenLeseprobe,
  onOpenOralExaminer,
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
    window.scrollTo({ top: 0, behavior: 'smooth' });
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

  return (
    <section
      data-testid="osd-two-column-portal"
      aria-label={detailSpec.titleDe}
      className="w-full"
    >
      {/* Mobile Sidebar Drawer Toggle (< lg) */}
      <div className="lg:hidden mb-4">
        <button
          type="button"
          data-testid="osd-mobile-sidebar-toggle"
          aria-expanded={mobileSidebarOpen}
          onClick={() => setMobileSidebarOpen((prev) => !prev)}
          className="w-full min-h-[44px] flex items-center justify-between gap-3 rounded-xl border border-[#FBBF24]/45 bg-[#162138] px-4 py-2.5 text-sm font-extrabold text-white shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
        >
          <span className="inline-flex items-center gap-2 min-w-0 truncate">
            {mobileSidebarOpen ? (
              <X className="h-4 w-4 text-[#FBBF24] shrink-0" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4 text-[#FBBF24] shrink-0" aria-hidden="true" />
            )}
            <span className="truncate">
              Menü: Niveaus, Bereiche &amp; Prüfungen
            </span>
          </span>
          <ChevronDown
            className={`h-4 w-4 text-[#FBBF24] shrink-0 transition-transform ${
              mobileSidebarOpen ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* ZWEI-SPALTEN-LAYOUT (LINKS SEITENLEISTE · RECHTS DETAIL-BEREICH) */}
      <div className="flex flex-col lg:flex-row items-start gap-6">
        {/* LINKE SEITENLEISTE */}
        <aside
          data-testid="osd-portal-sidebar"
          aria-label="Lern- und Prüfungsnavigation"
          className={`${
            mobileSidebarOpen ? 'block' : 'hidden'
          } lg:block w-full lg:w-[290px] xl:w-[310px] shrink-0 rounded-2xl border border-white/12 bg-[#131D33]/95 p-3.5 shadow-[0_12px_32px_rgba(0,0,0,0.28)] space-y-5`}
        >
          {/* Gruppe 1: Sprachniveaus (A1, A2, B1, B2 + optional C1/C2) mit allen 8 Unterbereichen */}
          <div className="space-y-1.5">
            <p className="px-2.5 text-xs font-extrabold text-slate-400">
              Sprachniveaus (A1–B2)
            </p>
            <div className="space-y-1">
              {sidebarGroups.map((group) => {
                const isLevelOverviewActive =
                  selection.kind === 'level-overview' && selection.level === group.level;
                const isLevelChildActive =
                  selection.kind === 'level-area' && selection.level === group.level;
                const isExpanded = Boolean(expandedLevels[group.level]);

                return (
                  <div
                    key={group.level}
                    className={`rounded-xl border transition-colors ${
                      isLevelOverviewActive || isLevelChildActive
                        ? 'border-[#FBBF24]/45 bg-[#1B2844]/90'
                        : 'border-transparent bg-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-1 pr-1">
                      <button
                        type="button"
                        data-testid={`osd-sidebar-level-${group.level}`}
                        onClick={() => {
                          setExpandedLevels((prev) => ({
                            ...prev,
                            [group.level]: true,
                          }));
                          handleSelectAndCloseMobile({
                            kind: 'level-overview',
                            level: group.level,
                          });
                        }}
                        className={`flex-1 min-h-[40px] flex items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-sm font-extrabold transition-colors cursor-pointer ${
                          isLevelOverviewActive
                            ? 'text-[#FBBF24]'
                            : 'text-slate-100 hover:text-white hover:bg-white/[0.05]'
                        }`}
                      >
                        <span className="inline-flex items-center gap-2.5 min-w-0">
                          <span
                            className={`inline-flex h-6 min-w-[30px] items-center justify-center rounded-md border px-1.5 text-xs font-black tabular-nums ${
                              isLevelOverviewActive || isLevelChildActive
                                ? 'border-[#FBBF24] bg-[#FBBF24] text-[#0B1120]'
                                : 'border-white/15 bg-[#0B1120] text-[#FBBF24]'
                            }`}
                          >
                            {group.code}
                          </span>
                          <span className="truncate">{group.examCodeLabel}</span>
                        </span>
                      </button>

                      <button
                        type="button"
                        data-testid={`osd-sidebar-expand-${group.level}`}
                        aria-label={`${group.level} Bereiche ${isExpanded ? 'zuklappen' : 'aufklappen'}`}
                        aria-expanded={isExpanded}
                        onClick={() => toggleLevelExpand(group.level)}
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${
                            isExpanded ? 'rotate-180 text-[#FBBF24]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    {isExpanded && (
                      <div
                        data-testid={`osd-sidebar-areas-${group.level}`}
                        className="px-2 pb-2 pt-1 space-y-0.5"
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
                              className={`w-full min-h-[36px] flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs font-bold transition-colors cursor-pointer ${
                                isAreaActive
                                  ? 'bg-[#FBBF24]/18 text-[#FBBF24] border border-[#FBBF24]/45'
                                  : 'text-slate-300 hover:bg-white/[0.06] hover:text-white border border-transparent'
                              }`}
                            >
                              <span className="inline-flex items-center gap-2 min-w-0">
                                <span
                                  className={
                                    isAreaActive ? 'text-[#FBBF24]' : 'text-slate-400'
                                  }
                                >
                                  {renderAreaIcon(area.id)}
                                </span>
                                <span className="truncate">{area.labelDe}</span>
                              </span>
                              <span
                                dir="rtl"
                                lang="ar"
                                className="text-[11px] font-semibold text-slate-400 shrink-0"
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
          <div className="pt-3 border-t border-white/10 space-y-1.5">
            <p className="px-2.5 text-xs font-extrabold text-slate-400">
              Karriere &amp; Beruf
            </p>
            <button
              type="button"
              data-testid="osd-sidebar-ausbildung-studio"
              onClick={() =>
                handleSelectAndCloseMobile({ kind: 'ausbildung-studio' })
              }
              className={`w-full min-h-[42px] flex items-center justify-between gap-2 rounded-xl border px-2.5 py-2 text-left text-sm font-extrabold transition-colors cursor-pointer ${
                selection.kind === 'ausbildung-studio'
                  ? 'border-[#FBBF24] bg-[#FBBF24]/18 text-[#FBBF24]'
                  : 'border-white/10 bg-[#18243E]/70 text-slate-100 hover:border-[#FBBF24]/50 hover:text-white'
              }`}
            >
              <span className="inline-flex items-center gap-2.5 min-w-0">
                <span className="inline-flex h-6 w-7 shrink-0 items-center justify-center rounded-md border border-[#FBBF24]/45 bg-[#0B1120] text-[#FBBF24]">
                  <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="truncate">Ausbildung-Studio</span>
              </span>
              {!hasApprovedAccess && (
                <Lock className="h-3.5 w-3.5 text-[#FBBF24] shrink-0" aria-hidden="true" />
              )}
            </button>
          </div>

          {/* Gruppe 3: Prüfungen (telc, Goethe, ÖSD) */}
          <div className="pt-3 border-t border-white/10 space-y-1.5">
            <p className="px-2.5 text-xs font-extrabold text-slate-400">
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
                    className={`w-full min-h-[42px] flex items-center justify-between gap-2 rounded-xl border px-2.5 py-2 text-left transition-colors cursor-pointer ${
                      isProviderActive
                        ? 'border-[#FBBF24] bg-[#FBBF24]/18 text-white'
                        : 'border-transparent hover:bg-white/[0.06] text-slate-200 hover:text-white'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2.5 min-w-0">
                      <span
                        style={{
                          borderColor: isProviderActive
                            ? '#FBBF24'
                            : `${item.accentHex}70`,
                          color: isProviderActive ? '#0B1120' : item.accentHex,
                          backgroundColor: isProviderActive
                            ? '#FBBF24'
                            : '#0B1120',
                        }}
                        className="inline-flex h-6 min-w-[48px] items-center justify-center rounded-md border px-1.5 text-[11px] font-black"
                      >
                        {item.labelDe}
                      </span>
                      <span className="text-xs font-bold text-slate-300 truncate">
                        {item.subtitleDe}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* RECHTER HAUPTBEREICH (ÖSD-DETAILANSICHT) */}
        <div
          data-testid="osd-portal-main"
          className="flex-1 min-w-0 w-full space-y-5"
        >
          {/* Breadcrumb + Direktlink teilen */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <nav
              aria-label="Breadcrumb"
              data-testid="osd-portal-breadcrumb"
              className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm font-bold text-slate-400"
            >
              <button
                type="button"
                onClick={onBackHome}
                className="hover:text-[#FBBF24] transition-colors cursor-pointer"
              >
                Start
              </button>
              {detailSpec.breadcrumbSegments.map((seg, idx) => {
                const isLast = idx === detailSpec.breadcrumbSegments.length - 1;
                return (
                  <span key={`${seg.label}-${idx}`} className="inline-flex items-center gap-1.5">
                    <ChevronRight className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                    {seg.selection && !isLast ? (
                      <button
                        type="button"
                        onClick={() => handleSelectAndCloseMobile(seg.selection!)}
                        className="hover:text-[#FBBF24] transition-colors cursor-pointer"
                      >
                        {seg.label}
                      </button>
                    ) : (
                      <span className={isLast ? 'font-extrabold text-[#FBBF24]' : ''}>
                        {seg.label}
                      </span>
                    )}
                  </span>
                );
              })}
            </nav>

            <DirectShareLinkButton
              path={detailSpec.directPath}
              shareTitle={`GoGermany · ${detailSpec.titleDe}`}
              variant="dark"
              size="sm"
              showShareButton
              testId="osd-portal-copy-link-btn"
            />
          </div>

          {/* 1. GROSSES BADGE + TITEL (ÖSD-KOPFZEILE) */}
          <div
            data-testid="osd-detail-hero"
            className="rounded-2xl border border-[#FBBF24]/30 bg-[#172238]/95 p-5 sm:p-6 shadow-[0_12px_32px_rgba(0,0,0,0.28)] space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
              {/* Großes Erkennungs-Badge */}
              <div
                data-testid="osd-detail-large-badge"
                style={{
                  borderColor: `${detailSpec.badgeAccentHex}90`,
                  boxShadow: `0 10px 26px ${detailSpec.badgeAccentHex}24`,
                }}
                className="inline-flex h-16 w-16 sm:h-20 sm:w-20 shrink-0 flex-col items-center justify-center rounded-2xl border-2 bg-[#0B1120] text-center"
              >
                {selection.kind === 'ausbildung-studio' ? (
                  <Briefcase
                    className="h-7 w-7 sm:h-8 sm:w-8 text-[#FBBF24]"
                    aria-hidden="true"
                  />
                ) : (
                  <>
                    <span
                      style={{ color: detailSpec.badgeAccentHex }}
                      className="font-display text-lg sm:text-2xl font-black tracking-tight leading-none"
                    >
                      {detailSpec.badgeCode}
                    </span>
                    <span className="mt-1 text-[10px] font-extrabold text-slate-300 leading-none truncate max-w-[68px]">
                      {detailSpec.badgeSubLabel}
                    </span>
                  </>
                )}
              </div>

              <div className="min-w-0 flex-1 space-y-1.5">
                <p className="text-xs font-bold text-slate-400">
                  {detailSpec.kickerDe}
                </p>
                <h1
                  data-testid="osd-detail-title"
                  className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight text-balance"
                >
                  {detailSpec.titleDe}
                </h1>
                <p
                  dir="rtl"
                  lang="ar"
                  className="text-sm sm:text-base font-bold text-[#FBBF24] text-left leading-snug"
                >
                  {detailSpec.titleAr}
                </p>
              </div>
            </div>

            {/* Niveau-Umschalter direkt im Prüfungs-Header (telc / Goethe / ÖSD) */}
            {selection.kind === 'exam-provider' && (
              <div
                role="tablist"
                aria-label="Prüfungsniveau wählen"
                className="pt-3 border-t border-white/10 flex flex-wrap items-center gap-2"
              >
                <span className="text-xs font-bold text-slate-400 mr-1">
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
                          ? 'border-[#FBBF24] bg-[#FBBF24] text-[#0B1120]'
                          : 'border-white/15 bg-[#0F172A] text-slate-200 hover:border-[#FBBF24]/60 hover:text-white'
                      }`}
                    >
                      {codeLabel}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* 2. KLARES FELD „ZIEL & ÜBERBLICK“ (DEUTSCH + ARABISCH/DARIJA) */}
          <div
            data-testid="osd-detail-goal-card"
            className="rounded-2xl border border-white/12 bg-[#162138]/90 p-5 sm:p-6 space-y-3"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-display text-base sm:text-lg font-extrabold text-white">
                Ziel &amp; Überblick
              </h2>
              <span
                dir="rtl"
                lang="ar"
                className="text-xs sm:text-sm font-bold text-[#FBBF24]"
              >
                الهدف والنظرة العامة
              </span>
            </div>

            <p className="text-sm sm:text-[15px] leading-relaxed text-slate-200">
              {detailSpec.goalSummaryDe}
            </p>
            <p
              dir="rtl"
              lang="ar"
              className="border-t border-white/10 pt-3 text-sm sm:text-[15px] leading-relaxed font-semibold text-[#FDE68A] text-right"
            >
              {detailSpec.goalSummaryAr}
            </p>

            {/* Unboxed Metadata-Fakten mit · Trenner */}
            <div className="pt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-slate-400">
              {detailSpec.keyFacts.map((fact, index) => (
                <span key={fact} className="inline-flex items-center gap-2">
                  {index > 0 && <span aria-hidden="true">·</span>}
                  <span>{fact}</span>
                </span>
              ))}
            </div>
          </div>

          {/* 3. ANKLICKBARE MODULE, LÖSUNGSBLÄTTER & INTERAKTIVE ÜBUNGEN */}
          {selection.kind === 'level-overview' && (
            <div className="space-y-5">
              {/* Direktstart-Karten */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <button
                  type="button"
                  data-testid={`osd-launch-learn-${selection.level}`}
                  onClick={() => onLaunchLevelArea(selection.level, 'grammatik')}
                  className="group rounded-xl border border-[#FBBF24]/45 bg-[#1B2844] hover:bg-[#223357] hover:border-[#FBBF24] p-4 text-left transition-all cursor-pointer flex flex-col justify-between gap-3"
                >
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-[#FBBF24]">Interaktives Training</p>
                    <p className="font-display text-base font-extrabold text-white">
                      {selection.level} Lernmodule starten
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#FBBF24] group-hover:text-white">
                    <span>Übungen öffnen</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </button>

                <button
                  type="button"
                  data-testid={`osd-launch-exam-${selection.level}`}
                  onClick={() => onLaunchLevelArea(selection.level, 'pruefungstraining')}
                  className="group rounded-xl border border-[#F87171]/40 bg-[#1B2844] hover:bg-[#223357] hover:border-[#F87171] p-4 text-left transition-all cursor-pointer flex flex-col justify-between gap-3"
                >
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-[#FCA5A5]">telc · Goethe · ÖSD</p>
                    <p className="font-display text-base font-extrabold text-white">
                      {selection.level} Prüfungstraining
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#FCA5A5] group-hover:text-white">
                    <span>Prüfungen öffnen</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </button>

                {onOpenLeseprobe && (
                  <button
                    type="button"
                    data-testid={`osd-launch-lehrbuch-${selection.level}`}
                    onClick={onOpenLeseprobe}
                    className="group rounded-xl border border-white/15 bg-[#1B2844] hover:bg-[#223357] hover:border-[#FBBF24]/60 p-4 text-left transition-all cursor-pointer flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-slate-400">Buch &amp; PDF</p>
                      <p className="font-display text-base font-extrabold text-white">
                        Lehrbuch &amp; Lösungsblätter
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#FBBF24] group-hover:text-white">
                      <span>Leseprobe öffnen</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </button>
                )}
              </div>

              {/* Alle 8 Bereiche für das gewählte Niveau */}
              <div className="space-y-3">
                <h2 className="font-display text-lg font-extrabold text-white">
                  Alle 8 Lern- &amp; Prüfungsbereiche für {selection.level}
                </h2>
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
                        className={`group h-full flex flex-col justify-between gap-3.5 rounded-xl border p-4 text-left transition-all cursor-pointer hover:-translate-y-0.5 ${
                          isExam
                            ? 'border-[#F87171]/35 bg-[#172238] hover:border-[#F87171]/80 hover:bg-[#1E2C47]'
                            : 'border-white/12 bg-[#172238] hover:border-[#FBBF24]/65 hover:bg-[#1E2C47]'
                        }`}
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border bg-[#0B1120] ${
                                isExam
                                  ? 'border-[#F87171]/40 text-[#F87171]'
                                  : 'border-[#FBBF24]/30 text-[#FBBF24]'
                              }`}
                            >
                              {renderAreaIcon(area.id)}
                            </span>
                            <span className="text-xs font-extrabold text-slate-400 tabular-nums">
                              {selection.level}
                            </span>
                          </div>
                          <div>
                            <h3 className="font-display text-sm sm:text-base font-extrabold text-white leading-snug">
                              {area.titleDe}
                            </h3>
                            <p
                              dir="rtl"
                              lang="ar"
                              className="text-xs font-bold text-[#FBBF24] text-left"
                            >
                              {area.titleAr}
                            </p>
                          </div>
                          <p className="text-xs text-slate-300 leading-relaxed">
                            {area.subtitleDe}
                          </p>
                        </div>
                        <span
                          className={`pt-2.5 border-t border-white/10 inline-flex items-center justify-between text-xs font-extrabold ${
                            isExam
                              ? 'text-[#FCA5A5] group-hover:text-white'
                              : 'text-[#FBBF24] group-hover:text-white'
                          }`}
                        >
                          <span>Details &amp; Übungen</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {selection.kind === 'level-area' && (
            <div
              data-testid={`osd-area-action-grid-${selection.level}-${selection.area}`}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {/* Primäre interaktive Übungs-Karte */}
              <button
                type="button"
                data-testid="osd-area-primary-launch-btn"
                onClick={() => onLaunchLevelArea(selection.level, selection.area)}
                className="group rounded-2xl border border-[#FBBF24]/55 bg-gradient-to-br from-[#1C2A47] to-[#152036] hover:border-[#FBBF24] p-5 text-left transition-all cursor-pointer flex flex-col justify-between gap-4 shadow-[0_10px_28px_rgba(0,0,0,0.28)]"
              >
                <div className="space-y-2">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#FBBF24]/45 bg-[#0B1120] text-[#FBBF24]">
                    {renderAreaIcon(selection.area)}
                  </span>
                  <h3 className="font-display text-lg font-extrabold text-white">
                    Interaktive Übungen starten ({detailSpec.titleDe})
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Öffne direkt den interaktiven GoGermany-Arbeitsbereich mit Aufgaben,
                    sofortiger Auswertung und Beispielen für Niveau {selection.level}.
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-extrabold text-[#FBBF24] group-hover:text-white">
                  <span>Jetzt interaktiv trainieren</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>

              {/* Lehrbuch & Lösungsblätter */}
              {onOpenLeseprobe && (
                <button
                  type="button"
                  data-testid="osd-area-lehrbuch-btn"
                  onClick={onOpenLeseprobe}
                  className="group rounded-2xl border border-white/12 bg-[#172238] hover:border-[#FBBF24]/60 hover:bg-[#1E2C47] p-5 text-left transition-all cursor-pointer flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#0B1120] text-[#FBBF24]">
                      <FileText className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-lg font-extrabold text-white">
                      GoGermany Lehrbuch &amp; Lösungsblätter
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      Kapitel, Erklärungen mit arabischer Sprachbrücke, Arbeitsblätter und
                      druckbare Lösungsblätter (A1–C2).
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-sm font-extrabold text-[#FBBF24] group-hover:text-white">
                    <span>Lehrbuch &amp; Lösungen öffnen</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>
              )}

              {/* Passendes Prüfungstraining */}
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
                className="group rounded-2xl border border-[#F87171]/35 bg-[#172238] hover:border-[#F87171]/75 hover:bg-[#1E2C47] p-5 text-left transition-all cursor-pointer flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#F87171]/40 bg-[#0B1120] text-[#F87171]">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-lg font-extrabold text-white">
                    Prüfungsformate für {selection.level} (telc · Goethe · ÖSD)
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Wechsle direkt zu den offiziellen Modelltests und Prüfungsteilen für{' '}
                    {selection.level}.
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-extrabold text-[#FCA5A5] group-hover:text-white">
                  <span>Prüfungen anzeigen</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>

              {/* Zurück zur Niveau-Übersicht */}
              <button
                type="button"
                onClick={() =>
                  handleSelectAndCloseMobile({
                    kind: 'level-overview',
                    level: selection.level,
                  })
                }
                className="group rounded-2xl border border-white/12 bg-[#172238] hover:border-[#FBBF24]/55 hover:bg-[#1E2C47] p-5 text-left transition-all cursor-pointer flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#0B1120] font-display text-sm font-black text-[#FBBF24]">
                    {selection.level}
                  </span>
                  <h3 className="font-display text-lg font-extrabold text-white">
                    Alle 8 Bereiche für {selection.level}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Zurück zur vollständigen Übersicht aller Lernbereiche für Niveau{' '}
                    {selection.level}.
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-extrabold text-slate-200 group-hover:text-[#FBBF24]">
                  <span>Zur {selection.level}-Übersicht</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>
            </div>
          )}

          {selection.kind === 'exam-provider' && (
            <div
              data-testid={`osd-exam-provider-actions-${selection.provider}-${selection.level}`}
              className="space-y-4"
            >
              {/* Hauptkarte: Interaktive Modelltests starten */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  data-testid="osd-exam-launch-full-btn"
                  onClick={() =>
                    onLaunchExamProvider(selection.provider, selection.level, null)
                  }
                  className="group rounded-2xl border border-[#FBBF24]/55 bg-gradient-to-br from-[#1C2A47] to-[#152036] hover:border-[#FBBF24] p-5 text-left transition-all cursor-pointer flex flex-col justify-between gap-4 shadow-[0_10px_28px_rgba(0,0,0,0.28)]"
                >
                  <div className="space-y-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#FBBF24]/45 bg-[#0B1120] text-[#FBBF24]">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-lg font-extrabold text-white">
                      {detailSpec.titleDe} – Modelltests starten
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      Komplettes Prüfungstraining mit Originalformat, Lösungsblättern und
                      Auswertung im GoGermany Prüfungszentrum.
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-sm font-extrabold text-[#FBBF24] group-hover:text-white">
                    <span>Prüfungsbereich öffnen</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>

                {onOpenLeseprobe && (
                  <button
                    type="button"
                    data-testid="osd-exam-lehrbuch-btn"
                    onClick={onOpenLeseprobe}
                    className="group rounded-2xl border border-white/12 bg-[#172238] hover:border-[#FBBF24]/60 hover:bg-[#1E2C47] p-5 text-left transition-all cursor-pointer flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#0B1120] text-[#FBBF24]">
                        <FileText className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="font-display text-lg font-extrabold text-white">
                        Lehrbuch, Lösungsblätter &amp; Prüfungstraining
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        Band 1–6 (A1–C2) mit Musterlösungen, Redemitteln und tonersparender
                        Druckansicht.
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-2 text-sm font-extrabold text-[#FBBF24] group-hover:text-white">
                      <span>Lehrbuch öffnen</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>
                )}
              </div>

              {/* 4 Prüfungsteile: Hören, Lesen, Schreiben, Sprechen */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5">
                {(
                  [
                    {
                      skill: 'hoeren' as const,
                      title: 'Hören',
                      ar: 'الاستماع',
                      icon: <Headphones className="h-4 w-4" aria-hidden="true" />,
                    },
                    {
                      skill: 'lesen' as const,
                      title: 'Lesen',
                      ar: 'القراءة',
                      icon: <BookOpen className="h-4 w-4" aria-hidden="true" />,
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
                ).map((part) => (
                  <button
                    key={part.skill}
                    type="button"
                    data-testid={`osd-exam-skill-${selection.provider}-${selection.level}-${part.skill}`}
                    onClick={() => {
                      if (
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
                    className="group rounded-xl border border-white/12 bg-[#172238] hover:border-[#FBBF24]/65 hover:bg-[#1E2C47] p-4 text-left transition-all cursor-pointer flex flex-col justify-between gap-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#FBBF24]/30 bg-[#0B1120] text-[#FBBF24]">
                        {part.icon}
                      </span>
                      <span className="text-xs font-extrabold text-slate-400">
                        {selection.level}
                      </span>
                    </div>
                    <div>
                      <p className="font-display text-base font-extrabold text-white">
                        {part.title}
                      </p>
                      <p dir="rtl" lang="ar" className="text-xs font-bold text-[#FBBF24] text-left">
                        {part.ar}
                      </p>
                    </div>
                    <span className="inline-flex items-center justify-between text-xs font-extrabold text-[#FBBF24] group-hover:text-white pt-2 border-t border-white/10">
                      <span>Teil starten</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {selection.kind === 'ausbildung-studio' && (
            <div
              data-testid="osd-ausbildung-actions"
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              <button
                type="button"
                data-testid="osd-launch-ausbildung-studio-btn"
                onClick={onLaunchAusbildungStudio}
                className="group rounded-2xl border border-[#FBBF24]/60 bg-gradient-to-br from-[#1C2A47] to-[#152036] hover:border-[#FBBF24] p-5 text-left transition-all cursor-pointer flex flex-col justify-between gap-4 shadow-[0_10px_28px_rgba(0,0,0,0.28)]"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#FBBF24]/45 bg-[#0B1120] text-[#FBBF24]">
                      <Briefcase className="h-5 w-5" aria-hidden="true" />
                    </span>
                    {!hasApprovedAccess && (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#FBBF24]">
                        <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Freischaltung</span>
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-lg font-extrabold text-white">
                    Ausbildung-Studio komplett öffnen
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Berufe &amp; Gehälter, offizielle Portale &amp; Adressen, Bewerbungs- &amp;
                    Lebenslauf-Studio sowie der Interview-Trainer.
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-extrabold text-[#FBBF24] group-hover:text-white">
                  <span>Studio starten</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>

              <button
                type="button"
                onClick={() =>
                  handleSelectAndCloseMobile({ kind: 'level-overview', level: 'B2' })
                }
                className="group rounded-2xl border border-white/12 bg-[#172238] hover:border-[#FBBF24]/60 hover:bg-[#1E2C47] p-5 text-left transition-all cursor-pointer flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#0B1120] text-[#FBBF24]">
                    <Sparkles className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-lg font-extrabold text-white">
                    Deutsch B1 / B2 für Ausbildung &amp; Pflege
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Bereite dich parallel sprachlich mit unserem B2-Training und den offiziellen
                    Prüfungsmodellen vor.
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-extrabold text-[#FBBF24] group-hover:text-white">
                  <span>Zu Niveau B2 wechseln</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>
            </div>
          )}

          {/* 4. OFFIZIELLE MODELLSÄTZE & EXTERNE QUELLEN (osd.at / telc.net / goethe.de) */}
          {detailSpec.officialResources.length > 0 && (
            <div
              data-testid="osd-official-resources"
              className="rounded-2xl border border-white/10 bg-[#131D33]/80 p-4 sm:p-5 space-y-3"
            >
              <p className="text-xs font-extrabold text-slate-400">
                Offizielle Modellsätze &amp; Originalquellen
              </p>
              <div className="flex flex-wrap gap-2.5">
                {detailSpec.officialResources.map((res) => (
                  <a
                    key={res.url}
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-2 rounded-xl border border-white/15 bg-[#0F172A] hover:border-[#FBBF24]/65 hover:text-[#FBBF24] px-3.5 py-2 text-xs font-bold text-slate-200 transition-colors"
                  >
                    <span>{res.labelDe}</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
