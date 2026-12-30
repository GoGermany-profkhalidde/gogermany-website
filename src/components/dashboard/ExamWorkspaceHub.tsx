import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  FileCheck2,
  GraduationCap,
  Headphones,
  Lock,
  MessageCircle,
  PenLine,
  Puzzle,
  Sparkles,
} from 'lucide-react';
import { GOGERMANY_TELC_B2_KOMPLETTPAKET_EXAMS } from '../../data/telcB2OfficialCatalog';
import type { Exercise } from '../../types/exam';
import type { ExamCenterProvider } from '../../types/examCenter';
import type {
  TelcB2AlleTeileProgressMap,
  TelcB2GridSectionKey,
  TelcB2GridTopicSummary,
  TelcB2ModuleTabId,
  TelcB2SchreibenTask,
} from '../../types/telcB2AlleTeile';
import type {
  TelcB2LesenTeil1ProgressMap,
  TelcB2LesenTeil1Topic,
} from '../../types/telcB2LesenTeil1';
import type { TelcB2SubtestTabId } from '../../types/telcB2Official';
import type {
  LiveCefrLevel,
  LiveExamSkill,
} from '../../types/liveAiGenerator';
import type { UnifiedExamTabId } from '../../types/unifiedExamTraining';
import { isEntryHubLevel, type EntryHubLevel } from '../../utils/levelHubCatalog';
import {
  ALL_LIVE_CEFR_LEVELS,
  getLiveExamDurationMinutes,
} from '../../utils/liveAiPromptLogic';
import {
  getProviderShortName,
  type SkillExerciseCard,
  type SkillSubpageId,
} from '../../utils/skillSubpageLogic';
import { OesdB1PrepHubSection } from '../oesdB1/OesdB1PrepHubSection';
import { OesdB1ThemenLibrarySection } from '../oesdB1/OesdB1ThemenLibrarySection';
import { OesdB2ModelTestsSection } from '../oesdB2/OesdB2ModelTestsSection';
import {
  filterSkillItemsForProvider,
  getOesdB2LesenHint,
  getOfficialSkillLabelsDe,
} from '../../utils/examProviderModuleRules';
import {
  pickMixedTelcB2LesenTeil1Topic,
  TELC_B2_LESEN_TEIL1_TOPICS,
} from '../../utils/telcB2LesenTeil1Logic';
import { getTelcJuniorExamsByLevel } from '../../data/telcLevels/telcLevelsCatalog';
import type {
  TelcJuniorExam,
  TelcJuniorLevel,
  TelcLevelProgressMap,
  TelcLevelTabId,
} from '../../types/telcLevels';
import { TelcB2UnifiedWorkspace } from '../telcB2Official/TelcB2UnifiedWorkspace';
import { TelcThemenTrainerPanel } from '../telcB2Official/TelcThemenTrainerPanel';
import { TelcLevelUnifiedWorkspace } from '../telcLevels/TelcLevelUnifiedWorkspace';
import { B1TelcSpezialCard } from '../telcSpezial/B1TelcSpezialCard';
import { B2TelcSpezialCard } from '../telcSpezial/B2TelcSpezialCard';
import { B2TelcSpezial2Card } from '../telcSpezial/B2TelcSpezial2Card';
import { serializePublicRoutePath } from '../../utils/publicRouteLogic';
import { DirectShareLinkButton } from '../common/DirectShareLinkButton';
import { SkillLibraryView } from './SkillLibraryView';

interface ExamWorkspaceHubProps {
  level: LiveCefrLevel;
  provider: ExamCenterProvider;
  activeSkill: SkillSubpageId | null;
  exercises: Exercise[];
  hasFullAccess: boolean;
  isAdmin?: boolean;
  telcB2ActiveTab?: TelcB2ModuleTabId;
  onChangeTelcB2Tab?: (tab: TelcB2ModuleTabId) => void;
  telcB2LesenT1Progress?: TelcB2LesenTeil1ProgressMap;
  telcB2AlleTeileProgress?: TelcB2AlleTeileProgressMap;
  telcJuniorProgress?: TelcLevelProgressMap;
  onSelectSkill: (skill: SkillSubpageId | null) => void;
  onOpenUnifiedTrainer: (tab: UnifiedExamTabId) => void;
  onOpenLiveAiExam?: (skill: LiveExamSkill) => void;
  onOpenTelcB2Official?: (
    examIdOrNumber: string | (1 | 2 | 3 | 4 | 5 | 6),
    initialTab?: TelcB2SubtestTabId
  ) => void;
  onOpenTelcJuniorExam?: (exam: TelcJuniorExam, initialTab: TelcLevelTabId) => void;
  onOpenTelcB2LesenT1Topic?: (
    topic: TelcB2LesenTeil1Topic,
    isMixed?: boolean
  ) => void;
  onUnlockTelcB2LesenT1Topic?: (topic: TelcB2LesenTeil1Topic) => void;
  onOpenTelcB2AlleTeileTopic?: (
    section: TelcB2GridSectionKey,
    topicId: string
  ) => void;
  onStartMixedTelcB2AlleTeile?: (section: TelcB2GridSectionKey) => void;
  onUnlockTelcB2AlleTeileTopic?: (
    section: TelcB2GridSectionKey,
    topic: TelcB2GridTopicSummary
  ) => void;
  onOpenTelcB2SchreibenTask?: (task: TelcB2SchreibenTask) => void;
  onStartMixedTelcB2Schreiben?: () => void;
  onUnlockTelcB2SchreibenTask?: (task: TelcB2SchreibenTask) => void;
  onChangeLevel: (level: LiveCefrLevel) => void;
  onChangeProvider: (provider: ExamCenterProvider) => void;
  onBackToProviders: () => void;
  onBackHome: () => void;
  onStartCard: (card: SkillExerciseCard) => void;
  onUnlockRequest: (card: SkillExerciseCard) => void;
  onUnlockArea?: (areaLabel?: string) => void;
  onOpenFullExamCenter: () => void;
  onOpenB1TelcSpezial?: () => void;
  onOpenB2TelcSpezial?: () => void;
  onOpenB2SchreibenSpezial?: () => void;
  onOpenB2TelcSpezial2?: () => void;
}

const LEVELS: readonly LiveCefrLevel[] = ALL_LIVE_CEFR_LEVELS;
const PROVIDERS: { id: ExamCenterProvider; label: string }[] = [
  { id: 'telc', label: 'TELC' },
  { id: 'goethe', label: 'Goethe' },
  { id: 'oesd', label: 'ÖSD' },
];

const EXAM_SECTIONS: {
  id: SkillSubpageId;
  unifiedTab: UnifiedExamTabId;
  titleDe: string;
  subtitleDe: string;
  subtitleAr: string;
  accentTop: string;
  iconBox: string;
  Icon: typeof Headphones;
  telcOnly?: boolean;
}[] = [
  {
    id: 'lesen',
    unifiedTab: 'lesen',
    titleDe: 'Lesen',
    subtitleDe: 'Split-Screen Texte, Klick-Übersetzung, Merkliste & Timer',
    subtitleAr: 'فهم المقروء مع الترجمة الفورية وقائمة المفردات',
    accentTop: 'bg-[#162647]',
    iconBox: 'bg-[#EFF6FF] text-[#162647] border-blue-200/70',
    Icon: BookOpen,
  },
  {
    id: 'sprachbausteine',
    unifiedTab: 'sprachbausteine',
    titleDe: 'Sprachbausteine',
    subtitleDe: 'Grammatik- & Wortschatzlücken direkt im TELC-Split-Screen',
    subtitleAr: 'ملء الفراغات والقواعد في سياق امتحان TELC',
    accentTop: 'bg-[#4F46E5]',
    iconBox: 'bg-indigo-50 text-indigo-700 border-indigo-200/80',
    Icon: Puzzle,
    telcOnly: true,
  },
  {
    id: 'hoeren',
    unifiedTab: 'hoeren',
    titleDe: 'Hören',
    subtitleDe: 'Audio-Player (0.8x / 1.0x), Zeitleiste & Transkript nach Auswertung',
    subtitleAr: 'فهم المسموع مع مشغل الصوت والنص بعد التصحيح',
    accentTop: 'bg-[#C81E1E]',
    iconBox: 'bg-[#FEF2F2] text-[#C81E1E] border-rose-200/80',
    Icon: Headphones,
  },
  {
    id: 'schreiben',
    unifiedTab: 'schreiben',
    titleDe: 'Schreiben',
    subtitleDe: 'Inhaltspunkte-Checkliste, Wortzähler, Redemittel & KI-Korrektur',
    subtitleAr: 'التعبير الكتابي مع عداد الكلمات والتصحيح الفوري والحل النموذجي',
    accentTop: 'bg-[#D97706]',
    iconBox: 'bg-[#FFFBEB] text-[#B45309] border-amber-200/80',
    Icon: PenLine,
  },
  {
    id: 'sprechen',
    unifiedTab: 'sprechen',
    titleDe: 'Sprechen',
    subtitleDe: 'Teil 1–3 Aufgabenblatt, Leitfragen, Redemittel & Musterdialoge',
    subtitleAr: 'الامتحان الشفوي بالأقسام الثلاثة وعبارات جاهزة وحوارات نموذجية',
    accentTop: 'bg-emerald-600',
    iconBox: 'bg-[#ECFDF5] text-emerald-700 border-emerald-200/80',
    Icon: MessageCircle,
  },
  {
    id: 'komplett',
    unifiedTab: 'lesen',
    titleDe: 'Komplette Prüfungssets (15 Themen)',
    subtitleDe: 'Alle Prüfungsteile vereint mit offiziellem Prüfungs-Timer',
    subtitleAr: '15 مجموعة امتحانات كاملة بجميع الأقسام والمؤقت الرسمي',
    accentTop: 'bg-gradient-to-r from-[#162647] via-[#C81E1E] to-[#D97706]',
    iconBox: 'bg-[#162647] text-[#FBBF24] border-[#162647]',
    Icon: FileCheck2,
  },
];

export function ExamWorkspaceHub({
  level,
  provider,
  activeSkill,
  exercises,
  hasFullAccess,
  isAdmin = false,
  telcB2ActiveTab = 'lesen-t1',
  onChangeTelcB2Tab,
  telcB2LesenT1Progress = {},
  telcB2AlleTeileProgress = {},
  telcJuniorProgress = {},
  onSelectSkill,
  onOpenUnifiedTrainer,
  onOpenLiveAiExam,
  onOpenTelcB2Official,
  onOpenTelcJuniorExam,
  onOpenTelcB2LesenT1Topic,
  onUnlockTelcB2LesenT1Topic,
  onOpenTelcB2AlleTeileTopic,
  onStartMixedTelcB2AlleTeile,
  onUnlockTelcB2AlleTeileTopic,
  onOpenTelcB2SchreibenTask,
  onStartMixedTelcB2Schreiben,
  onUnlockTelcB2SchreibenTask,
  onChangeLevel,
  onChangeProvider,
  onBackToProviders,
  onBackHome,
  onStartCard,
  onUnlockRequest,
  onUnlockArea,
  onOpenFullExamCenter,
  onOpenB1TelcSpezial,
  onOpenB2TelcSpezial,
  onOpenB2TelcSpezial2,
}: ExamWorkspaceHubProps) {
  const providerLabel = getProviderShortName(provider);
  const officialMinutes = getLiveExamDurationMinutes(provider, level);
  const legacyLevel: EntryHubLevel = isEntryHubLevel(level) ? level : 'B2';
  const isOfficialTelcB2 =
    provider === 'telc' && level === 'B2' && Boolean(onOpenTelcB2Official);
  const isOfficialTelcJunior =
    provider === 'telc' &&
    (level === 'A1' || level === 'A2' || level === 'B1') &&
    Boolean(onOpenTelcJuniorExam);
  const telcJuniorLevel: TelcJuniorLevel | null =
    isOfficialTelcJunior && (level === 'A1' || level === 'A2' || level === 'B1')
      ? level
      : null;
  const handleStartMixedLesenT1 = () => {
    if (!onOpenTelcB2LesenT1Topic) return;
    const picked = pickMixedTelcB2LesenTeil1Topic(
      TELC_B2_LESEN_TEIL1_TOPICS,
      telcB2LesenT1Progress,
      hasFullAccess,
      isAdmin
    );
    if (picked) {
      onOpenTelcB2LesenT1Topic(picked, true);
    }
  };
  const visibleSections = filterSkillItemsForProvider(provider, EXAM_SECTIONS);
  const officialSkillSummary = getOfficialSkillLabelsDe(provider)
    .join(', ')
    .replace(/, ([^,]+)$/, ' & $1');

  return (
    <section
      data-testid={`exam-workspace-${provider}-${level}`}
      className="mx-auto max-w-5xl space-y-5"
    >
      {/* PERSISTENT COMPACT CONTEXT BAR: BREADCRUMB + LEVEL & PROVIDER SWITCHERS */}
      <div className="rounded-2xl border border-slate-200/90 bg-white px-4 py-4 sm:px-6 shadow-[0_2px_12px_rgba(15,27,51,0.04)] space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm font-extrabold text-slate-500">
            <button
              type="button"
              data-testid="exam-back-providers-btn"
              onClick={onBackToProviders}
              className="inline-flex items-center gap-1.5 hover:text-[#162647] transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Anbieter ändern</span>
            </button>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <button
              type="button"
              onClick={onBackHome}
              className="hover:text-[#162647] transition-colors cursor-pointer"
            >
              Startseite
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <DirectShareLinkButton
              path={serializePublicRoutePath({
                kind: 'exam-workspace',
                level,
                provider,
                skill: activeSkill,
              })}
              shareTitle={`GoGermany · ${providerLabel} ${level}`}
              variant="light"
              size="sm"
              showShareButton
              testId={`exam-workspace-copy-link-${provider}-${level}`}
            />

            {/* Level switcher */}
            <div
              role="tablist"
              aria-label="Niveau wechseln"
              className="inline-flex items-center gap-1 rounded-xl bg-[#F4F6FA] p-1 border border-slate-200/70"
            >
              {LEVELS.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  role="tab"
                  aria-selected={level === lvl}
                  data-testid={`exam-switch-level-${lvl}`}
                  onClick={() => onChangeLevel(lvl)}
                  className={`h-8 min-w-[40px] px-2 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${
                    level === lvl
                      ? 'bg-[#C81E1E] text-white shadow-xs'
                      : 'text-[#162647] hover:bg-white'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>

            {/* Provider switcher */}
            <div
              role="tablist"
              aria-label="Anbieter wechseln"
              className="inline-flex items-center gap-1 rounded-xl bg-[#F4F6FA] p-1 border border-slate-200/70"
            >
              {PROVIDERS.map((prov) => (
                <button
                  key={prov.id}
                  type="button"
                  role="tab"
                  aria-selected={provider === prov.id}
                  data-testid={`exam-switch-provider-${prov.id}`}
                  onClick={() => onChangeProvider(prov.id)}
                  className={`h-8 px-2.5 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${
                    provider === prov.id
                      ? 'bg-[#162647] text-white shadow-xs'
                      : 'text-[#162647] hover:bg-white'
                  }`}
                >
                  {prov.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {activeSkill === null && (
          <div className="flex flex-wrap items-end justify-between gap-3 pt-1">
            <div className="space-y-1">
              <h1
                data-testid="exam-workspace-heading"
                className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#162647]"
              >
                <span className={provider === 'telc' ? 'text-[#C81E1E] font-black' : ''}>
                  {providerLabel}
                </span>{' '}
                {level} – Prüfungstraining
              </h1>
              <p className="text-xs sm:text-sm font-medium text-slate-500">
                {isOfficialTelcB2
                  ? 'Alle TELC B2 Prüfungsteile komplett + unbegrenzte Live KI-Generierung für neue Prüfungsaufgaben (Lesen, Sprachbausteine, Hören, Schreiben & Sprechen).'
                  : isOfficialTelcJunior && telcJuniorLevel
                    ? `${getTelcJuniorExamsByLevel(telcJuniorLevel).length} komplette offizielle TELC ${level} Modellprüfungen + Einzelteile (${level === 'B1' ? 'Lesen, Sprachbausteine, Hören, Schreiben & Sprechen · 300 Punkte' : 'Hören, Lesen, Schreiben mit Formular & Sprechen · 60 Punkte'}).`
                    : provider === 'oesd'
                      ? `Komplettes ${providerLabel} ${level} Prüfungstraining (${officialSkillSummary}) – sofort lokal startbar · Offizielle Prüfungszeit: ${officialMinutes}:00 Min.`
                      : `100 % dynamische Live KI-Prüfungsaufgaben für ${providerLabel} ${level} (${officialSkillSummary}) · Offizielle Prüfungszeit: ${officialMinutes}:00 Min.`}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {onOpenLiveAiExam && (
                <button
                  type="button"
                  data-testid="exam-start-live-ai-btn"
                  onClick={() => onOpenLiveAiExam('lesen')}
                  className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#C81E1E] hover:bg-[#AE1919] px-4 text-xs font-extrabold text-white shadow-xs transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {provider === 'oesd'
                      ? `${providerLabel} ${level} Training starten`
                      : 'Live KI-Prüfung generieren'}
                  </span>
                </button>
              )}

              {isEntryHubLevel(level) && (
                <button
                  type="button"
                  data-testid="exam-start-unified-btn"
                  onClick={() => {
                    if (isOfficialTelcJunior && telcJuniorLevel && onOpenTelcJuniorExam) {
                      const firstExam = getTelcJuniorExamsByLevel(telcJuniorLevel)[0];
                      if (firstExam) {
                        onOpenTelcJuniorExam(
                          firstExam,
                          telcJuniorLevel === 'B1' ? 'lesen' : 'hoeren'
                        );
                        return;
                      }
                    }
                    if (!hasFullAccess && !isOfficialTelcB2 && provider !== 'oesd') {
                      onUnlockArea?.(`${providerLabel} ${level} Split-Screen`);
                      return;
                    }
                    if (isOfficialTelcB2 && onOpenTelcB2Official) {
                      onOpenTelcB2Official(
                        GOGERMANY_TELC_B2_KOMPLETTPAKET_EXAMS[0]?.id ?? 1,
                        'leseverstehen'
                      );
                    } else {
                      onOpenUnifiedTrainer('lesen');
                    }
                  }}
                  className="inline-flex h-10 items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 text-xs font-extrabold text-white shadow-xs transition-colors cursor-pointer whitespace-nowrap"
                >
                  {!hasFullAccess && !isOfficialTelcB2 && !isOfficialTelcJunior && provider !== 'oesd' ? (
                    <Lock className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>
                    {isOfficialTelcB2 || isOfficialTelcJunior
                      ? hasFullAccess
                        ? `Offizielle ${level} Prüfung 1`
                        : 'Prüfung 1 · Gratis testen'
                      : 'Archiv Split-Screen'}
                  </span>
                </button>
              )}

              <button
                type="button"
                data-testid="exam-open-full-simulator-btn"
                onClick={() => {
                  if (!hasFullAccess && provider !== 'oesd') {
                    onUnlockArea?.(`${providerLabel} ${level} Komplett-Archiv`);
                    return;
                  }
                  onOpenFullExamCenter();
                }}
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] hover:border-[#162647]/40 hover:bg-slate-100 px-4 text-xs font-extrabold text-[#162647] transition-colors cursor-pointer whitespace-nowrap"
              >
                {hasFullAccess || provider === 'oesd' ? (
                  <GraduationCap className="h-4 w-4 text-[#C81E1E]" aria-hidden="true" />
                ) : (
                  <Lock className="h-4 w-4 text-[#D97706]" aria-hidden="true" />
                )}
                <span>Klassisches {providerLabel} {level} Archiv</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* TELC B2 UNIFIED 9-TAB WORKSPACE OR STANDARD LEVEL/PROVIDER VIEW */}
      {isOfficialTelcB2 &&
      onOpenTelcB2Official &&
      onOpenTelcB2LesenT1Topic &&
      onUnlockTelcB2LesenT1Topic &&
      onOpenTelcB2AlleTeileTopic &&
      onStartMixedTelcB2AlleTeile &&
      onUnlockTelcB2AlleTeileTopic &&
      onOpenTelcB2SchreibenTask &&
      onStartMixedTelcB2Schreiben &&
      onUnlockTelcB2SchreibenTask ? (
        <div className="space-y-5">
          {(onOpenB2TelcSpezial2 || onOpenB2TelcSpezial) && (
            <div className="space-y-3">
              {onOpenB2TelcSpezial2 && (
                <B2TelcSpezial2Card
                  variant="compact"
                  testId="telc-b2-workspace-spezial2-card"
                  onOpen={onOpenB2TelcSpezial2}
                />
              )}
              {onOpenB2TelcSpezial && (
                <B2TelcSpezialCard
                  variant="compact"
                  testId="telc-b2-workspace-spezial-card"
                  onOpen={onOpenB2TelcSpezial}
                />
              )}
            </div>
          )}
          <TelcB2UnifiedWorkspace
            activeTab={telcB2ActiveTab}
            onChangeTab={(tab) => {
              onSelectSkill(null);
              onChangeTelcB2Tab?.(tab);
            }}
            hasFullAccess={hasFullAccess}
            isAdmin={isAdmin}
            lesenT1Progress={telcB2LesenT1Progress}
            alleTeileProgress={telcB2AlleTeileProgress}
            onSelectLesenT1Topic={(topic) => onOpenTelcB2LesenT1Topic(topic, false)}
            onStartMixedLesenT1={handleStartMixedLesenT1}
            onUnlockLesenT1Topic={onUnlockTelcB2LesenT1Topic}
            onSelectAlleTeileTopic={onOpenTelcB2AlleTeileTopic}
            onStartMixedAlleTeile={onStartMixedTelcB2AlleTeile}
            onUnlockAlleTeileTopic={onUnlockTelcB2AlleTeileTopic}
            onSelectSchreibenTask={onOpenTelcB2SchreibenTask}
            onStartMixedSchreiben={onStartMixedTelcB2Schreiben}
            onUnlockSchreibenTask={onUnlockTelcB2SchreibenTask}
            onOpenTelcB2Official={onOpenTelcB2Official}
            onOpenFullExamCenter={onOpenFullExamCenter}
            onOpenUnifiedExtraSets={() => onOpenUnifiedTrainer('lesen')}
            onUnlockArea={onUnlockArea}
          />
        </div>
      ) : isOfficialTelcJunior && telcJuniorLevel && onOpenTelcJuniorExam ? (
        <div className="space-y-6">
          {telcJuniorLevel === 'B1' && onOpenB1TelcSpezial && (
            <B1TelcSpezialCard
              variant="compact"
              testId="telc-b1-workspace-spezial-card"
              onOpen={onOpenB1TelcSpezial}
            />
          )}
          <TelcLevelUnifiedWorkspace
            level={telcJuniorLevel}
            hasFullAccess={hasFullAccess}
            isAdmin={isAdmin}
            progressMap={telcJuniorProgress}
            onOpenExam={onOpenTelcJuniorExam}
            onRequestUnlock={(label) => onUnlockArea?.(label)}
            onOpenFullExamCenter={onOpenFullExamCenter}
          />
          {telcJuniorLevel === 'B1' && (
            <TelcThemenTrainerPanel
              defaultLevel="B1"
              compactHeader
              hasFullAccess={hasFullAccess}
              onRequestUnlock={onUnlockArea}
            />
          )}
        </div>
      ) : activeSkill !== null && !(provider === 'oesd' && (level === 'B1' || level === 'B2')) ? (
        <SkillLibraryView
          level={legacyLevel}
          provider={provider}
          skill={activeSkill}
          exercises={exercises}
          hasFullAccess={provider === 'oesd' || hasFullAccess}
          backLabelDe={`Zurück zu ${providerLabel} ${level}`}
          onBackToDashboard={() => onSelectSkill(null)}
          onStartCard={onStartCard}
          onUnlockRequest={onUnlockRequest}
          onOpenFullExamCenter={onOpenFullExamCenter}
        />
      ) : (
        <div className="space-y-6">
          {provider === 'oesd' && level === 'B2' && (
            <OesdB2ModelTestsSection
              initialSkill={
                activeSkill === 'lesen' ||
                activeSkill === 'hoeren' ||
                activeSkill === 'schreiben' ||
                activeSkill === 'sprechen'
                  ? activeSkill
                  : undefined
              }
            />
          )}

          {provider === 'oesd' && level === 'B1' && (
            <>
              <OesdB1PrepHubSection
                initialSkill={
                  activeSkill === 'lesen' ||
                  activeSkill === 'hoeren' ||
                  activeSkill === 'schreiben' ||
                  activeSkill === 'sprechen'
                    ? activeSkill
                    : 'lesen'
                }
              />
              <OesdB1ThemenLibrarySection
                hasFullAccess={true}
                initialModule={
                  activeSkill === 'lesen' ||
                  activeSkill === 'hoeren' ||
                  activeSkill === 'schreiben' ||
                  activeSkill === 'sprechen'
                    ? activeSkill
                    : 'lesen'
                }
                onRequestUnlock={onUnlockArea}
              />
            </>
          )}

          <div
            data-testid="exam-6-tiles-grid"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {visibleSections.map((sec, idx) => {
              const Icon = sec.Icon;
              const isOesd = provider === 'oesd';
              const isPreviewTile = idx === 0 && sec.id === 'lesen';
              const isLocked = isOesd ? false : !hasFullAccess && !isPreviewTile;
              return (
                <button
                  key={sec.id}
                  type="button"
                  data-testid={`exam-tile-${sec.id}`}
                  onClick={() => {
                    if (isLocked) {
                      onUnlockArea?.(`${providerLabel} ${level} · ${sec.titleDe}`);
                      return;
                    }
                    if (onOpenLiveAiExam) {
                      onOpenLiveAiExam(sec.unifiedTab);
                    } else {
                      onOpenUnifiedTrainer(sec.unifiedTab);
                    }
                  }}
                  className={`group relative overflow-hidden flex flex-col justify-between rounded-2xl border p-5 sm:p-6 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E1E] ${
                    isLocked
                      ? 'border-slate-200/85 bg-slate-50/75 hover:border-amber-300 shadow-2xs'
                      : 'border-slate-200/90 bg-white shadow-[0_3px_14px_rgba(15,27,51,0.04)] hover:shadow-[0_10px_28px_rgba(15,27,51,0.09)] hover:-translate-y-0.5 hover:border-[#162647]/40'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-1.5 ${sec.accentTop}`}
                  />

                  <div className="space-y-4 pt-1">
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${sec.iconBox}`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      {isLocked ? (
                        <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#B45309]">
                          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Gesperrt</span>
                        </span>
                      ) : isOesd ? (
                        <span className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-700">
                          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Sofort bereit</span>
                        </span>
                      ) : !hasFullAccess && isPreviewTile ? (
                        <span className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-700">
                          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Gratis testen</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#C81E1E]">
                          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Live KI</span>
                        </span>
                      )}
                    </div>

                    <div className="space-y-1">
                      <h2 className="font-display text-base sm:text-lg font-extrabold text-[#162647] leading-snug">
                        {sec.titleDe}
                      </h2>
                      <p className="text-xs text-slate-600 leading-relaxed">{sec.subtitleDe}</p>
                      <p dir="rtl" className="text-xs font-semibold text-slate-500">
                        {sec.subtitleAr}
                      </p>
                      {getOesdB2LesenHint(provider, level, sec.id) && (
                        <p
                          data-testid="oesd-b2-lesen-note"
                          className="mt-2 rounded-xl border border-amber-200/90 bg-amber-50/90 px-3 py-2 text-[11px] font-semibold leading-relaxed text-[#78350F]"
                        >
                          {getOesdB2LesenHint(provider, level, sec.id)}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-extrabold text-[#162647] group-hover:text-[#C81E1E]">
                    <span>
                      {isLocked
                        ? 'Anmelden & freischalten'
                        : isOesd
                          ? `${providerLabel} ${level} sofort starten`
                          : !hasFullAccess && isPreviewTile
                            ? 'Übung Nr. 1 gratis testen'
                            : `${providerLabel} ${level} live starten`}
                    </span>
                    {isLocked ? (
                      <Lock className="h-4 w-4 text-[#D97706]" aria-hidden="true" />
                    ) : (
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {provider === 'telc' && (level === 'B1' || level === 'C1') && (
            <TelcThemenTrainerPanel
              defaultLevel={level === 'C1' ? 'C1_Hochschule' : 'B1'}
              compactHeader
              hasFullAccess={hasFullAccess}
              onRequestUnlock={onUnlockArea}
            />
          )}
        </div>
      )}
    </section>
  );
}

