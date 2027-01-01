import {
  ArrowRight,
  BookA,
  BookOpen,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  Headphones,
  Lightbulb,
  Mic,
  PenLine,
  Printer,
  Puzzle,
} from 'lucide-react';
import { type ReactNode, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { UserProfile } from '../../types/account';
import type { ExamCenterProvider } from '../../types/examCenter';
import type { LiveCefrLevel } from '../../types/liveAiGenerator';
import type { OesdB1PrepSkillId } from '../../types/oesdB1Prep';
import type { OesdB2SkillId } from '../../types/oesdB2ModelTests';
import { PASTEL_CARD_THEMES, type PastelCardThemeId } from '../../utils/deutschGamesLogic';
import {
  buildExamCourseBlueprint,
  type ExamCourseCardId,
  type ExamCourseCardSpec,
} from '../../utils/examCourseInteriorLogic';
import {
  applyExamCourseCardResult,
  computeExamCourseCardProgressMap,
  loadLocalExamCourseProgress,
  readLegacyModuleSignalsFromStorage,
  saveLocalExamCourseProgress,
  type ExamCourseProgressStore,
} from '../../utils/examCourseProgressLogic';
import { syncFirestoreUserProgress } from '../../utils/firebaseUserService';
import type { UnifiedLearningTabId } from '../../utils/unifiedLearningStructureLogic';
import { DirectShareLinkButton } from '../common/DirectShareLinkButton';
import { DeutschLearningGamesSection } from '../games/DeutschLearningGamesSection';
import { B1OesdSpezialCard } from '../oesdB1/B1OesdSpezialCard';
import { OesdB1PrepHubSection } from '../oesdB1/OesdB1PrepHubSection';
import { OesdB2ModelTestsSection } from '../oesdB2/OesdB2ModelTestsSection';
import { B1TelcSpezialCard } from '../telcSpezial/B1TelcSpezialCard';
import { B2TelcSpezialCard } from '../telcSpezial/B2TelcSpezialCard';
import { assignUniqueExerciseImages } from '../../utils/exerciseImageLogic';
import { ExercisePreviewImage } from '../shared/ExercisePreviewImage';
import { ExamCourseLocalTrainerPanel } from './ExamCourseLocalTrainerPanel';
import { ExamCoursePrintModal } from './ExamCoursePrintModal';
import { ReusableModelTestSection } from '../modelTest/ReusableModelTestSection';

export interface ExamCourseInteriorViewProps {
  provider: ExamCenterProvider;
  level: LiveCefrLevel;
  currentUser?: UserProfile | null;
  includeC1?: boolean;
  initialCard?: ExamCourseCardId | null;
  /** Optional provider-specific rich workspace slot (e.g., telc B2/Junior workspace when inside ExamWorkspaceHub) */
  embeddedWorkspaceSlot?: ReactNode;
  onNavigateHome?: () => void;
  onNavigateExamsOverview?: () => void;
  onSelectProvider?: (provider: ExamCenterProvider) => void;
  onSelectLevel?: (level: LiveCefrLevel) => void;
  onLaunchExamProvider?: (
    provider: ExamCenterProvider,
    level: LiveCefrLevel,
    skill?: 'hoeren' | 'lesen' | 'schreiben' | 'sprechen' | null
  ) => void;
  onOpenB1TelcSpezial?: () => void;
  onOpenB2TelcSpezial?: () => void;
  onOpenB1OesdSpezial?: () => void;
}

const ALL_PROVIDERS: readonly { id: ExamCenterProvider; label: string }[] = [
  { id: 'oesd', label: 'ÖSD' },
  { id: 'telc', label: 'telc' },
  { id: 'goethe', label: 'Goethe' },
];

function renderCardIcon(cardId: ExamCourseCardId) {
  switch (cardId) {
    case 'lesen':
      return <BookOpen className="h-5 w-5" aria-hidden="true" />;
    case 'hoeren':
      return <Headphones className="h-5 w-5" aria-hidden="true" />;
    case 'schreiben':
      return <PenLine className="h-5 w-5" aria-hidden="true" />;
    case 'sprechen':
      return <Mic className="h-5 w-5" aria-hidden="true" />;
    case 'modelltests':
      return <ClipboardCheck className="h-5 w-5" aria-hidden="true" />;
    case 'tipps-schemata':
      return <Lightbulb className="h-5 w-5" aria-hidden="true" />;
    case 'wortschatz-dach':
      return <BookA className="h-5 w-5" aria-hidden="true" />;
    case 'grammatik-strukturen':
      return <Puzzle className="h-5 w-5" aria-hidden="true" />;
  }
}

function getCardPastelThemeId(cardId: ExamCourseCardId): PastelCardThemeId {
  switch (cardId) {
    case 'lesen':
      return 'purple';
    case 'hoeren':
      return 'mint';
    case 'schreiben':
      return 'sky';
    case 'sprechen':
      return 'amber';
    case 'modelltests':
      return 'peach';
    case 'tipps-schemata':
      return 'amber';
    case 'wortschatz-dach':
      return 'mint';
    case 'grammatik-strukturen':
      return 'purple';
  }
}

function getShortCardCountPill(card: ExamCourseCardSpec): string {
  switch (card.id) {
    case 'lesen':
    case 'hoeren':
      return `${card.totalUnits} Sets`;
    case 'schreiben':
      return `${card.totalUnits} Aufgaben`;
    case 'sprechen':
      return `${card.totalUnits} Teile`;
    case 'modelltests':
      return `${card.totalUnits} Modelltests`;
    case 'tipps-schemata':
      return `${card.totalUnits} Module`;
    case 'wortschatz-dach':
      return `${card.totalUnits} Themen`;
    case 'grammatik-strukturen':
      return `${card.totalUnits} Übungen`;
  }
}

function mapCardToOesdTab(
  cardId: ExamCourseCardId,
  preferUebungenForSkills = false
): UnifiedLearningTabId {
  if (cardId === 'tipps-schemata' || cardId === 'wortschatz-dach' || cardId === 'grammatik-strukturen') {
    return 'lernstoff';
  }
  if (
    preferUebungenForSkills &&
    (cardId === 'lesen' || cardId === 'hoeren' || cardId === 'schreiben' || cardId === 'sprechen')
  ) {
    return 'uebungen';
  }
  return 'modelltests';
}

function mapCardToSkill(cardId: ExamCourseCardId): OesdB1PrepSkillId & OesdB2SkillId {
  if (cardId === 'hoeren') return 'hoeren';
  if (cardId === 'schreiben') return 'schreiben';
  if (cardId === 'sprechen') return 'sprechen';
  return 'lesen';
}

export function ExamCourseInteriorView({
  provider,
  level,
  currentUser = null,
  includeC1 = false,
  initialCard = null,
  embeddedWorkspaceSlot,
  onNavigateHome,
  onNavigateExamsOverview,
  onSelectProvider,
  onSelectLevel,
  onLaunchExamProvider,
  onOpenB1TelcSpezial,
  onOpenB2TelcSpezial,
  onOpenB1OesdSpezial,
}: ExamCourseInteriorViewProps) {
  const blueprint = useMemo(
    () => buildExamCourseBlueprint(provider, level, includeC1 || level === 'C1'),
    [provider, level, includeC1]
  );

  const defaultCardForCourse: ExamCourseCardId =
    provider === 'oesd' && level === 'B1' ? 'lesen' : 'modelltests';

  const [activeCard, setActiveCard] = useState<ExamCourseCardId>(
    initialCard ?? defaultCardForCourse
  );
  const [localStore, setLocalStore] = useState<ExamCourseProgressStore>(() =>
    loadLocalExamCourseProgress()
  );
  const [openAccordionId, setOpenAccordionId] = useState<string | null>('aufbau');
  const [showPrintModal, setShowPrintModal] = useState(false);

  const workspaceAnchorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (initialCard) {
      setActiveCard(initialCard);
    } else {
      setActiveCard(provider === 'oesd' && level === 'B1' ? 'lesen' : 'modelltests');
    }
  }, [provider, level, initialCard]);

  const legacySignals = useMemo(
    () => readLegacyModuleSignalsFromStorage(blueprint.provider, blueprint.level),
    [blueprint.provider, blueprint.level, localStore]
  );

  const userProgressMap =
    currentUser && 'progressMap' in currentUser
      ? ((currentUser as { progressMap?: Record<string, import('../../types/exam').ExerciseProgress> })
          .progressMap ?? null)
      : null;

  const cardProgressMap = useMemo(
    () =>
      computeExamCourseCardProgressMap(
        blueprint,
        localStore,
        userProgressMap,
        legacySignals
      ),
    [blueprint, localStore, userProgressMap, legacySignals]
  );

  const handleRecordCardResult = useCallback(
    (cardId: ExamCourseCardId, scorePercent: number, completedUnits: number) => {
      const { nextStore, firestorePatchEntry } = applyExamCourseCardResult(
        localStore,
        blueprint.provider,
        blueprint.level,
        cardId,
        scorePercent,
        completedUnits
      );
      setLocalStore(nextStore);
      saveLocalExamCourseProgress(nextStore);

      if (currentUser?.id) {
        const mergedProgressMap = {
          ...(userProgressMap ?? {}),
          [firestorePatchEntry.key]: firestorePatchEntry.entry,
        };
        void syncFirestoreUserProgress(currentUser.id, {
          progressMap: mergedProgressMap,
        });
      }
    },
    [localStore, blueprint.provider, blueprint.level, currentUser, userProgressMap]
  );

  const handleSelectCard = (cardId: ExamCourseCardId) => {
    setActiveCard(cardId);
    if (workspaceAnchorRef.current) {
      workspaceAnchorRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  const sharePath = `/pruefungen/${blueprint.provider}/${blueprint.level.toLowerCase()}`;

  const uniqueCardImages = useMemo(
    () =>
      assignUniqueExerciseImages(
        blueprint.allCards.map((card) => {
          const cardSkillHint =
            card.id === 'lesen' ||
            card.id === 'hoeren' ||
            card.id === 'schreiben' ||
            card.id === 'sprechen'
              ? card.id
              : card.id === 'modelltests'
                ? 'goethe'
                : card.id === 'tipps-schemata'
                  ? 'tipps'
                  : card.id === 'grammatik-strukturen'
                    ? 'grammatik'
                    : 'wortschatz';

          const cardTitleHint =
            card.id === 'modelltests'
              ? `${blueprint.providerDisplayDe} ${blueprint.level} Modelltests`
              : card.id === 'tipps-schemata'
                ? 'Studium Bibliothek Tipps'
                : card.id === 'wortschatz-dach'
                  ? 'Stadt Rathaus D/A/CH Österreich Schweiz'
                  : card.id === 'grammatik-strukturen'
                    ? 'Arbeit Büro Strukturen'
                    : `${blueprint.providerDisplayDe} ${blueprint.level}`;

          return {
            id: card.id,
            title: cardTitleHint,
            skill: cardSkillHint,
          };
        })
      ),
    [blueprint]
  );

  const renderCard = (card: ExamCourseCardSpec) => {
    const progress = cardProgressMap[card.id];
    const isActive = activeCard === card.id;
    const theme = PASTEL_CARD_THEMES[getCardPastelThemeId(card.id)];
    const cardSkillHint =
      card.id === 'lesen' || card.id === 'hoeren' || card.id === 'schreiben' || card.id === 'sprechen'
        ? card.id
        : card.id === 'modelltests'
          ? blueprint.provider === 'goethe'
            ? 'goethe'
            : 'modelltest'
          : card.id === 'tipps-schemata'
            ? 'tipps'
            : card.id === 'grammatik-strukturen'
              ? 'grammatik'
              : 'wortschatz';

    return (
      <button
        key={card.id}
        type="button"
        aria-pressed={isActive}
        data-testid={`exam-course-card-${card.id}`}
        onClick={() => handleSelectCard(card.id)}
        className={`group flex h-full flex-col justify-between overflow-hidden rounded-2xl border-2 bg-white text-left transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2B5B] ${
          isActive
            ? `${theme.activeRingClass} shadow-md`
            : `${theme.borderClass} hover:-translate-y-0.5 hover:shadow-md`
        }`}
      >
        {/* Top: 16:9 Unique Topic Preview Image with subtle Kostenlos badge */}
        <ExercisePreviewImage
          title={card.titleDe}
          skill={card.id === 'modelltests' ? 'goethe' : cardSkillHint}
          resolvedImage={uniqueCardImages[card.id]}
          accessBadge="free"
          isCompleted={progress.completedUnits > 0 && progress.progressPercent >= 100}
          completedPercent={progress.averageScorePercent > 0 ? progress.averageScorePercent : null}
          roundedClass="rounded-none"
        />

        {/* Body */}
        <div className="flex flex-1 flex-col justify-between gap-3.5 p-4">
          {/* Meta row: Icon + level badge · count pill */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2 min-w-0">
              <div className="flex items-center gap-1.5 shrink-0">
                <span
                  className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${theme.iconBgClass} ${theme.iconTextClass}`}
                >
                  {renderCardIcon(card.id)}
                </span>
                <span
                  className={`inline-flex items-center rounded-md px-1.5 py-0.5 text-[11px] font-extrabold tabular-nums ${theme.levelBadgeClass}`}
                >
                  {blueprint.level}
                </span>
              </div>

              <span
                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold whitespace-nowrap tabular-nums max-w-[120px] truncate ${theme.countPillClass}`}
              >
                {getShortCardCountPill(card)}
              </span>
            </div>

            {/* Bold Title */}
            <h3 className="font-display text-[15px] sm:text-base font-extrabold text-[#0F2B5B] leading-snug">
              {card.titleDe}
            </h3>
          </div>

          {/* Progress + Full-width CTA */}
          <div className="space-y-2.5 pt-2.5 border-t border-slate-100">
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500">
                <span>Ø Ergebnis</span>
                <span
                  data-testid={`exam-course-best-${card.id}`}
                  className="font-extrabold text-[#0F2B5B] tabular-nums"
                >
                  {progress.averageScorePercent}%
                </span>
              </div>
              <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500">
                <span>Richtig gelöst</span>
                <span
                  data-testid={`exam-course-solved-${card.id}`}
                  className="font-extrabold text-[#0F2B5B] tabular-nums"
                >
                  {progress.completedUnits} / {progress.totalUnits}
                </span>
              </div>
              <div
                aria-hidden="true"
                className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 mt-1"
              >
                <div
                  className={`h-full rounded-full transition-all duration-200 ${theme.barFillClass}`}
                  style={{ width: `${progress.progressPercent}%` }}
                />
              </div>
            </div>

            <span
              className={`w-full min-h-[36px] inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-extrabold transition-colors ${
                isActive
                  ? 'bg-[#0F2B5B] text-white'
                  : 'bg-[#F1F5F9] text-[#0F2B5B] group-hover:bg-[#0F2B5B] group-hover:text-white'
              }`}
            >
              <span>{isActive ? 'Aktiv geöffnet' : 'Übung starten'}</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </div>
        </div>
      </button>
    );
  };

  const isOesdB1 = blueprint.provider === 'oesd' && blueprint.level === 'B1';
  const isOesdB2 = blueprint.provider === 'oesd' && blueprint.level === 'B2';
  const isTelcB1 = blueprint.provider === 'telc' && blueprint.level === 'B1';
  const isTelcB2 = blueprint.provider === 'telc' && blueprint.level === 'B2';

  const isRow2Card =
    activeCard === 'tipps-schemata' ||
    activeCard === 'wortschatz-dach' ||
    activeCard === 'grammatik-strukturen';

  return (
    <section
      data-testid={`exam-course-interior-${blueprint.provider}-${blueprint.level}`}
      className="space-y-8"
    >
      {/* 1. CLEAN BREADCRUMB + CENTERED EXAM TITLE + COMPACT PROVIDER/LEVEL SWITCHER */}
      <div className="space-y-5">
        {/* Top utility row: Breadcrumb (left) · SW-Druck & Link kopieren (right) */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav
            aria-label="Brotkrümelnavigation"
            data-testid="exam-course-breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-500"
          >
            <button
              type="button"
              onClick={() => onNavigateHome?.()}
              className="hover:text-[#0F2B5B] hover:underline cursor-pointer"
            >
              Start
            </button>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            <button
              type="button"
              onClick={() => onNavigateExamsOverview?.()}
              className="hover:text-[#0F2B5B] hover:underline cursor-pointer"
            >
              Prüfungen
            </button>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            <span className="font-bold text-[#0F2B5B]">{blueprint.providerDisplayDe}</span>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            <span className="font-extrabold text-[#0F2B5B]">{blueprint.level}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-testid="exam-course-print-btn"
              onClick={() => setShowPrintModal(true)}
              className="inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-xl bg-[#0F2B5B] hover:bg-[#163870] px-3.5 py-1.5 text-xs font-extrabold text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              <Printer className="h-3.5 w-3.5 text-[#FDE68A]" aria-hidden="true" />
              <span>Druck- &amp; Lösungsblatt (SW)</span>
            </button>
            <DirectShareLinkButton
              path={sharePath}
              label="Link kopieren"
              variant="light"
              size="sm"
            />
          </div>
        </div>

        {/* Centered Title Block */}
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <h1
            data-testid="exam-course-title"
            className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#0F2B5B] text-balance"
          >
            {blueprint.titleDe}
          </h1>
          <p dir="rtl" lang="ar" className="text-sm sm:text-base font-bold text-[#9A6F00]">
            {blueprint.titleAr}
          </p>
        </div>

        {/* Centered Compact Provider & Level Switcher */}
        {(onSelectProvider || onSelectLevel) && (
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5">
            {onSelectProvider && (
              <div
                role="group"
                aria-label="Prüfungsanbieter wählen"
                className="flex flex-wrap items-center justify-center gap-1.5"
              >
                {ALL_PROVIDERS.map((p) => {
                  const active = p.id === blueprint.provider;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      data-testid={`exam-course-provider-${p.id}`}
                      onClick={() => onSelectProvider(p.id)}
                      className={`min-h-[34px] rounded-xl px-3.5 py-1.5 text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[#0F2B5B] text-white shadow-xs'
                          : 'bg-white border border-slate-200 text-slate-700 hover:border-[#0F2B5B]/40 hover:text-[#0F2B5B]'
                      }`}
                    >
                      {p.label}
                    </button>
                  );
                })}
              </div>
            )}

            {onSelectLevel && (
              <div
                role="tablist"
                aria-label={`Verfügbare Stufen für ${blueprint.providerDisplayDe}`}
                className="flex flex-wrap items-center justify-center gap-1.5"
              >
                {blueprint.availableLevels.map((lvl) => {
                  const active = lvl === blueprint.level;
                  return (
                    <button
                      key={lvl}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      data-testid={`osd-exam-level-tab-${lvl}`}
                      onClick={() => onSelectLevel(lvl)}
                      className={`min-h-[34px] rounded-xl border px-3 py-1.5 text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'border-[#0F2B5B] bg-[#EAB308] text-[#0F2B5B]'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-[#0F2B5B]/50 hover:text-[#0F2B5B]'
                      }`}
                    >
                      {lvl}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* 2. UNIFIED 4-COLUMN EXERCISE CARD GRID (Desktop: 4 · Tablet: 2 · Mobile: 1) */}
      <div
        data-testid="exam-course-row-1"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {blueprint.allCards.map(renderCard)}
      </div>

      {/* 2B. WIEDERVERWENDBARER MODELLTEST-PROBETEST (ÖSD · telc · Goethe) */}
      <ReusableModelTestSection
        provider={blueprint.provider}
        level={blueprint.level}
        currentUser={currentUser}
        onRecordResult={(scorePercent, completedUnits) =>
          handleRecordCardResult('modelltests', scorePercent, completedUnits)
        }
      />

      {/* 3. ACTIVE MODULE WORKSPACE (100% LOCAL · ZERO SERVER ERROR BANNERS) */}
      <div ref={workspaceAnchorRef} className="space-y-4">
        {/* ÖSD B1: Full integrated Modelltests 1–4 + Übungsbuch + B1 ÖSD Spezial Card */}
        {isOesdB1 && (
          <div className="space-y-4">
            {onOpenB1OesdSpezial && (
              <B1OesdSpezialCard
                variant="prominent"
                testId="osd-portal-b1-oesd-spezial-card"
                onOpen={onOpenB1OesdSpezial}
              />
            )}
            <OesdB1PrepHubSection
              initialTab={mapCardToOesdTab(activeCard, true)}
              initialSkill={mapCardToSkill(activeCard)}
              isDozent={Boolean(
                currentUser &&
                  (currentUser.firebaseRole === 'dozent' || currentUser.role === 'admin')
              )}
            />
          </div>
        )}

        {/* ÖSD B2: Full integrated Test 1–3 + B2 Lernstoff + SW-Druck */}
        {isOesdB2 && (
          <OesdB2ModelTestsSection
            initialTab={mapCardToOesdTab(activeCard)}
            initialSkill={mapCardToSkill(activeCard)}
          />
        )}

        {/* telc B1: Existing B1 telc Spezial + embedded workspace slot or instant local trainer */}
        {isTelcB1 && (
          <div className="space-y-4">
            {!isRow2Card && onOpenB1TelcSpezial && (
              <B1TelcSpezialCard onOpen={onOpenB1TelcSpezial} />
            )}
            {!isRow2Card && embeddedWorkspaceSlot ? (
              embeddedWorkspaceSlot
            ) : (
              <ExamCourseLocalTrainerPanel
                blueprint={blueprint}
                activeCard={activeCard}
                onRecordResult={handleRecordCardResult}
                onOpenPrintModal={() => setShowPrintModal(true)}
                onLaunchFullProviderWorkspace={
                  onLaunchExamProvider
                    ? (skill) => onLaunchExamProvider(blueprint.provider, blueprint.level, skill)
                    : undefined
                }
              />
            )}
          </div>
        )}

        {/* telc B2: Existing B2 telc Spezial + embedded workspace slot or instant local trainer */}
        {isTelcB2 && (
          <div className="space-y-4">
            {!isRow2Card && onOpenB2TelcSpezial && (
              <B2TelcSpezialCard onOpen={onOpenB2TelcSpezial} />
            )}
            {!isRow2Card && embeddedWorkspaceSlot ? (
              embeddedWorkspaceSlot
            ) : (
              <ExamCourseLocalTrainerPanel
                blueprint={blueprint}
                activeCard={activeCard}
                onRecordResult={handleRecordCardResult}
                onOpenPrintModal={() => setShowPrintModal(true)}
                onLaunchFullProviderWorkspace={
                  onLaunchExamProvider
                    ? (skill) => onLaunchExamProvider(blueprint.provider, blueprint.level, skill)
                    : undefined
                }
              />
            )}
          </div>
        )}

        {/* Goethe (A1–B2), ÖSD (A1/A2), telc (A1/A2/C1): Instant local trainer + optional workspace slot */}
        {!isOesdB1 && !isOesdB2 && !isTelcB1 && !isTelcB2 && (
          <div className="space-y-4">
            <ExamCourseLocalTrainerPanel
              blueprint={blueprint}
              activeCard={activeCard}
              onRecordResult={handleRecordCardResult}
              onOpenPrintModal={() => setShowPrintModal(true)}
              onLaunchFullProviderWorkspace={
                onLaunchExamProvider
                  ? (skill) => onLaunchExamProvider(blueprint.provider, blueprint.level, skill)
                  : undefined
              }
            />
            {!isRow2Card && embeddedWorkspaceSlot}
          </div>
        )}
      </div>

      {/* 4. SPIELE ZUM DEUTSCHLERNEN (11 INTERAKTIVE LERNSPIELE IM GLEICHEN PASTELL-KARTENSTIL) */}
      <DeutschLearningGamesSection currentUser={currentUser} />

      {/* 5. COLLAPSIBLE BILINGUAL EXAM INFO ACCORDIONS (DE + AR-RTL) */}
      <div
        data-testid="exam-course-accordions"
        className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-4"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="font-display text-lg font-extrabold text-[#0F2B5B]">
              Prüfungs-Leitfaden ({blueprint.providerDisplayDe} {blueprint.level})
            </h2>
            <p className="text-xs text-slate-500">
              Alle wichtigen Infos kompakt zum Aufklappen – Deutsch &amp; Arabisch
            </p>
          </div>
          <p dir="rtl" lang="ar" className="text-xs sm:text-sm font-bold text-[#9A6F00]">
            دليل الامتحان المختصر (ألماني / عربي)
          </p>
        </div>

        <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 overflow-hidden">
          {blueprint.accordions.map((item) => {
            const isOpen = openAccordionId === item.id;
            return (
              <div key={item.id} className="bg-white">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  data-testid={`exam-course-accordion-${item.id}`}
                  onClick={() => setOpenAccordionId(isOpen ? null : item.id)}
                  className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left hover:bg-[#F8FAFC] transition-colors cursor-pointer"
                >
                  <div className="space-y-0.5 min-w-0">
                    <p className="font-display text-sm sm:text-base font-extrabold text-[#0F2B5B]">
                      {item.titleDe}
                    </p>
                    <p className="text-xs text-slate-500">{item.summaryDe}</p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span
                      dir="rtl"
                      lang="ar"
                      className="hidden md:inline text-xs font-semibold text-[#9A6F00]"
                    >
                      {item.titleAr}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-[#0F2B5B] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                </button>

                {isOpen && (
                  <div
                    data-testid={`exam-course-accordion-body-${item.id}`}
                    className="border-t border-slate-100 bg-[#F8FAFC]/70 px-4 py-4 grid grid-cols-1 lg:grid-cols-2 gap-4"
                  >
                    <ul className="space-y-2 text-xs sm:text-sm text-slate-700 list-disc pl-4 leading-relaxed">
                      {item.pointsDe.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                    <ul
                      dir="rtl"
                      lang="ar"
                      className="space-y-2 text-xs sm:text-sm font-semibold text-[#0F2B5B] list-disc pr-4 text-right leading-relaxed border-t lg:border-t-0 lg:border-r border-slate-200 pt-3 lg:pt-0 lg:pr-5"
                    >
                      {item.pointsAr.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Monochrome SW Print Modal */}
      {showPrintModal && (
        <ExamCoursePrintModal
          blueprint={blueprint}
          onClose={() => setShowPrintModal(false)}
        />
      )}
    </section>
  );
}
